"""Print HeroIvan's latest episode and two Shorts as JSON. No API key required."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from http.client import HTTPException
import json
from pathlib import Path
import re
import sys
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

CHANNEL = "UCeKaSelBHV14MsK1-nlOj4g"
PLAYLISTS = {"long": "UULF" + CHANNEL[2:], "short": "UUSH" + CHANNEL[2:]}
ATOM = "{http://www.w3.org/2005/Atom}"
YT = "{http://www.youtube.com/xml/schemas/2015}"
LIMIT = 512 * 1024


def read_feed(kind, fixtures):
    if fixtures:
        return (fixtures / f"hi-yt-{kind}.xml").read_bytes()
    query = "channel_id=" + CHANNEL if kind == "feed" else "playlist_id=" + PLAYLISTS[kind]
    request = Request("https://www.youtube.com/feeds/videos.xml?" + query,
                      headers={"User-Agent": "HeroIvan.com/1.0", "Accept-Language": "en"})
    with urlopen(request, timeout=6) as response:
        return response.read(LIMIT + 1)


def parse_feed(data, kind):
    if len(data) > LIMIT or b"<!DOCTYPE" in data:
        raise ValueError("Invalid feed")
    root = ET.fromstring(data)
    if root.tag != ATOM + "feed" or root.findtext(YT + "channelId") not in (CHANNEL, CHANNEL[2:]):
        raise ValueError("Unexpected YouTube channel")
    if kind in PLAYLISTS and root.findtext(YT + "playlistId") != PLAYLISTS[kind]:
        raise ValueError("Unexpected YouTube playlist")

    groups = {"long": {}, "short": {}}
    for entry in root.findall(ATOM + "entry"):
        if entry.findtext(YT + "channelId") != CHANNEL:
            raise ValueError("Video does not belong to HeroIvan")
        key = entry.findtext(YT + "videoId", "")
        if key == "Uh_3maeHjKg":  # Legacy live stream in the mixed channel feed.
            continue
        title = " ".join(entry.findtext(ATOM + "title", "").split())
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", key) or not 1 <= len(title) <= 150:
            raise ValueError("Invalid video ID or title")
        date = datetime.fromisoformat(entry.findtext(ATOM + "published", "").replace("Z", "+00:00"))
        if date.tzinfo is None:
            raise ValueError("Missing publication timezone")
        published = date.astimezone(timezone.utc).isoformat()
        # The mixed feed truncates after recent uploads. Use it only as a fallback.
        slot = kind
        if kind == "feed":
            link = entry.find(ATOM + "link[@rel='alternate']")
            href = link.get("href", "") if link is not None else ""
            if href == "https://www.youtube.com/shorts/" + key:
                slot = "short"
            elif href == "https://www.youtube.com/watch?v=" + key:
                slot = "long"
            else:
                continue
        groups[slot][key] = {"id": key, "title": title, "published": published}
    return {k: sorted(group.values(), key=lambda item: item["published"], reverse=True)
            for k, group in groups.items()}


def latest(fixtures=None):
    def load(kind):
        try:
            return parse_feed(read_feed(kind, fixtures), kind)
        except (OSError, HTTPException, ValueError, ET.ParseError) as error:
            print(f"YouTube {kind} feed unavailable: {error}", file=sys.stderr)
            return {"long": [], "short": []}

    with ThreadPoolExecutor(max_workers=2) as pool:
        episodes, clips = pool.map(load, ("long", "short"))
    videos, shorts = episodes["long"], clips["short"]
    if not videos or len(shorts) < 2:
        backup = load("feed")
        videos = videos or backup["long"]
        if len(shorts) < 2:
            shorts = backup["short"]
    if not videos or len(shorts) < 2 or videos[0]["id"] in {s["id"] for s in shorts[:2]}:
        raise ValueError("Incomplete YouTube selection, keeping the previous release")
    return {"episode": videos[0], "shorts": shorts[:2]}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixtures", type=Path, help="Read hi-yt-{long,short,feed}.xml locally")
    try:
        print(json.dumps(latest(parser.parse_args().fixtures), ensure_ascii=False, indent=2))
    except ValueError as error:
        sys.exit(str(error))
