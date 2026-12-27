"""Checks the phone screenshots: garage, map, street, a bin picked up, and the day still there after reopening."""
import os, sys
from PIL import Image
D = sys.argv[1] if len(sys.argv) > 1 else "shots"
NAMES = ["1-garage", "2-map", "3-street", "4-bin", "5-resumed", "6-reopened"]
bad, share = [], {}
near = lambda p, q, d=26: all(abs(a - b) < d for a, b in zip(p, q))
for n in NAMES:
    f = f"{D}/{n}.png"
    if not os.path.exists(f): bad.append(n + " is missing"); continue
    i = Image.open(f).convert("RGB"); w, h = i.size; s = i.resize((120, 260)); px = list(s.getdata()); top = px[:120 * 44]
    part = lambda q, c: sum(near(p, c) for p in q) / len(q)
    share[n] = dict(wall=part(top, (255, 165, 141)), meadow=sum(near(p, (134, 207, 96), 16) for p in px) / len(px),
                    road=part(px, (109, 102, 134)), tick=sum(near(p, (79, 174, 59), 12) for p in i.crop((w // 4, 0, w, h * 16 // 100)).resize((300, 130)).getdata()) / 39000,
                    colours=len(set((r // 16, g // 16, b // 16) for r, g, b in px)))
    print(n, f"{w}x{h}", {k: round(v, 4) for k, v in share[n].items()})
    if share[n]["colours"] < 40: bad.append(n + " looks empty")
ok = lambda n, k, least: n in share and share[n][k] >= least
if not ok("1-garage", "wall", .3): bad.append("the garage did not open")
if not ok("2-map", "meadow", .2): bad.append("the green arrow did not open the map")
if not ok("3-street", "road", .02) or ok("3-street", "meadow", .2): bad.append("touching a street did not go there")
if not ok("4-bin", "tick", .003) or ok("3-street", "tick", .003): bad.append("the bin was not picked up")
if not ok("5-resumed", "road", .02): bad.append("coming back to the game lost the street")
if not ok("6-reopened", "meadow", .2): bad.append("the day was not saved")
print("FAIL: " + "; ".join(bad) if bad else "PASS"); sys.exit(bool(bad))
