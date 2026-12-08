#!/usr/bin/env python3
"""Builds the map and spots for RiftGuessr.

Downloads the Summoner's Rift map art (the sharpest of several official sources), saves it as
rift/map.jpg, and picks spots worth guessing: places with recognisable detail (walls, bushes,
turrets, pits), not empty or dark areas, spread out across the map. Writes rift/spots.json.
Needs internet access, so it runs in .github/workflows/rift.yml.

  python3 tools/build_rift.py
"""
import io, json, math, random, sys, urllib.request
from pathlib import Path
from PIL import Image, ImageStat, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "rift"
SIZE = 1024          # the saved map is SIZE x SIZE
CROP = 0.14          # spot quality is judged on a crop this fraction of the map wide

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "LaneLock map builder (lanelock.net)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

version = json.loads(get("https://ddragon.leagueoflegends.com/api/versions.json"))[0]
CANDIDATES = [
    # the in-game minimap art, from the game files (via CommunityDragon); usually the sharpest
    "https://raw.communitydragon.org/latest/game/assets/maps/info/map11/2dlevelminimap.png",
    "https://raw.communitydragon.org/latest/game/levels/map11/info/2dlevelminimap.png",
    "https://raw.communitydragon.org/latest/game/assets/maps/info/map11/2dlevelminimap_base_baron1.png",
    # Riot's official image server
    f"https://ddragon.leagueoflegends.com/cdn/{version}/img/map/map11.png",
]
if "--review" in sys.argv:   # list the map art in the game files, to find sharper sources
    for d in ["game/assets/maps/info/map11/", "game/levels/map11/info/", "game/assets/maps/particles/sr/",
              "plugins/rcp-be-lol-game-data/global/default/assets/maps/", "plugins/rcp-fe-lol-static-assets/global/default/images/"]:
        try:
            items = json.loads(get("https://raw.communitydragon.org/json/latest/" + d))
            names = [f"{i['name']} ({i.get('size', '?')})" for i in items if i.get("type") == "file" and any(k in i["name"].lower() for k in ("map", "minimap", "rift", "sr"))]
            print(f"  [{d}] " + (", ".join(names[:40]) or "(no map files)"))
        except Exception as e:
            print(f"  [{d}] listing failed: {e}")
best = None
for url in CANDIDATES:
    try:
        img = Image.open(io.BytesIO(get(url))).convert("RGB")
        print(f"  {img.width}x{img.height}  {url}")
        if "--review" in sys.argv:   # keep every source for a side-by-side look
            (ROOT / "rift" / "review").mkdir(parents=True, exist_ok=True)
            img.save(ROOT / "rift" / "review" / (url.rstrip("/").split("/")[-1].rsplit(".", 1)[0] + ".jpg"), quality=90)
        if best is None or img.width > best[0].width:
            best = (img, url)
    except Exception as e:
        print(f"  failed ({e.__class__.__name__}: {e})  {url}")
if not best:
    sys.exit("No map image could be downloaded")
img, source = best
img = img.resize((SIZE, SIZE), Image.LANCZOS) if img.width != SIZE else img
OUT.mkdir(exist_ok=True)
img.save(OUT / "map.jpg", quality=86, optimize=True, progressive=True)

# ---- spots: score every point on a grid by how much there is to see around it ----
gray = ImageOps.grayscale(img)
half = int(SIZE * CROP / 2)
cands = []
step = SIZE // 48
for y in range(half, SIZE - half, step):
    for x in range(half, SIZE - half, step):
        box = gray.crop((x - half, y - half, x + half, y + half))
        st = ImageStat.Stat(box)
        hist = box.histogram()
        dark = sum(hist[:28]) / (box.width * box.height)          # void outside the map, fog
        if dark > 0.30:
            continue
        cands.append((st.stddev[0], x / SIZE, y / SIZE))
cands.sort(reverse=True)
# keep the most detailed third, then spread them out so no two spots are near each other
keep = cands[: max(120, len(cands) // 3)]
spots, min_gap = [], 0.045
for score, x, y in keep:
    if all(math.hypot(x - sx, y - sy) >= min_gap for sx, sy, _ in spots):
        spots.append((round(x, 4), round(y, 4), round(score, 1)))
(OUT / "spots.json").write_text(json.dumps({
    "source": source, "version": version, "size": SIZE, "built": __import__("datetime").date.today().isoformat(),
    "spots": [[x, y] for x, y, _ in spots]
}))
print(f"RiftGuessr: map {SIZE}x{SIZE} from {source}; {len(spots)} spots from {len(cands)} candidates")
