"""Plays the whole game in a phone-sized browser: every part in the garage, all ten streets,
the dump, the party and the next trash day. Stops with an error if anything is wrong.
Needs: pip install playwright && playwright install chromium"""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright

GAME = os.path.join(os.path.dirname(__file__), "..", "game")
SHOTS = os.environ.get("SHOTS", "shots")
os.makedirs(SHOTS, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=GAME))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{server.server_port}/index.html"
STATE = """() => ({...(cur.dbg ? cur.dbg() : {}), scale, W, H, wipe: !!wipe, garage: !cur.up, map: !!cur.up && !cur.dbg,
  load: load(), counts: ST.slice(0, NS).map((_, e) => count(e)), loose: day().loose, n: day().n, finds: save.finds.length, saved: localStorage.getItem('trash-day')})"""


def check(ok, what):
    if not ok:
        print("FAIL:", what); sys.exit(1)


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 393, "height": 852})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" and "favicon" not in m.text else None)
    page.on("requestfailed", lambda r: errors.append("failed: " + r.url))
    page.route("**/favicon.ico", lambda r: r.fulfill(status=204, body=""))
    mouse, wait = page.mouse, page.wait_for_timeout
    state = lambda: page.evaluate(STATE)
    snap = lambda n: page.screenshot(path=f"{SHOTS}/{n}.png")

    def tap(x, y):
        k = state()["scale"]; mouse.click(x * k, y * k)

    def until(f, what, seconds=25):
        for _ in range(seconds * 20):
            s = state()
            if f(s): return s
            wait(50)
        snap("stuck"); check(False, f"waited too long: {what}; {s}")

    page.goto(URL); wait(1500); snap("1-garage")
    check(state()["garage"], "the first screen is the garage")

    # every part can be put on the truck, and is remembered
    tried = 0
    for i, key in enumerate(["type", "cab", "color", "cabc", "pat", "wheel", "top", "face", "bump", "puff", "horn"]):
        s = state(); W, H = s["W"], s["H"]; py = H - H * .47; w = W - 20
        tap(10 + (i % 6 + .5) * w / 6, py + 10 + (i // 6) * 56 + 26)
        options = page.evaluate("k => OPT[k]", key); n = {6: 3, 8: 4}.get(len(options), 5)
        rows = -(-len(options) // n); top = py + 128; h = (H - 10 - top) / rows
        for q, v in enumerate(options):
            tap(10 + (q % n + .5) * w / n, top + (q // n + .5) * h - 3); wait(20)
            check(page.evaluate("k => mine[k]", key) == v, f"tapping {key} {v} puts it on the truck"); tried += 1
        wait(150); snap(f"2-garage-{key}")
    print("parts tried:", tried)
    until(lambda s: page.evaluate("Object.keys(buf).length === SND.length"), "all sounds load")
    print("sounds:", page.evaluate("SND.length"))
    page.reload(); wait(1200)
    check(page.evaluate("mine.puff") == "can", "the truck is remembered")
    page.evaluate("Object.assign(mine, {type: 'claw', cab: 1, color: '#e8432e', pat: 'flames', wheel: 5, top: 'lightbar', face: 'shark', bump: 'bar', puff: 'fire'})")

    go = lambda: tap(page.evaluate("Math.min(W - 48, W / 2 + 230)"), state()["H"] * .53 - 44)
    go(); until(lambda s: s["map"] and not s["wipe"], "the garage opens onto the map"); wait(700); snap("3-map")

    def dump():
        tap(*page.evaluate("on(DUMP, 1)")); until(lambda s: s.get("e") == 11 and not s["wipe"] and not s["k"], "driving to the dump")
        s = state(); tap(s["x"] - s["cam"], s["H"] * .7 - 70); until(lambda s: s.get("k") == "dump", "backing up to the dump")
        wait(2200); snap("5-dump"); s = until(lambda s: s["map"] and not s["wipe"], "leaving the dump"); check(s["load"] == 0, "the dump empties the truck")

    dumps = 0
    for e in range(10):
        if state()["load"] >= 8: dump(); dumps += 1
        tap(*page.evaluate("e => on(e, .5)", e)); until(lambda s: s.get("e") == e and not s["wipe"] and not s["k"], f"driving to street {e}")
        while True:
            s = state()
            if s.get("e") != e or not s["bins"]: break
            if s["loose"] > 2.5:
                tap(s["x"] - s["cam"] - s["dir"] * 40, s["H"] * .7 - 70); wait(150); until(lambda s: not s.get("k"), "crushing"); continue
            bx = min(s["bins"], key=lambda b: abs(b - s["x"])); sx = bx - s["cam"]
            if 20 < sx < s["W"] - 20:
                before = len(s["bins"]); tap(sx, s["H"] * .7 + 40); wait(100); until(lambda s: not s.get("k"), "lifting a bin")
                check(len(state()["bins"]) == before - 1, "a lifted bin is empty")
            else:
                mouse.move((s["W"] - 40 if sx > 0 else 40) * s["scale"], s["H"] * .92 * s["scale"]); mouse.down()
                until(lambda s: 20 < bx - s["cam"] < s["W"] - 20, "driving to the next bin"); mouse.up(); wait(250)
        snap(f"4-street-{e}"); s = until(lambda s: s["map"] and not s["wipe"], "the map opens after a street")
        check(s["counts"][e] == page.evaluate("e => ST[e].n", e), f"street {e} is finished")
    wait(1700); snap("6-map-done"); dump(); dumps += 1
    wait(3500); snap("7-party"); s = state()
    print("bins:", sum(s["counts"]), "dump trips:", dumps, "toys:", s["finds"])
    check(sum(s["counts"]) == 45, "all 45 bins are empty")
    tap(s["W"] / 2, s["H"] / 2); s = until(lambda s: s["garage"] and not s["wipe"], "a new day starts in the garage")
    check(sum(s["counts"]) == 0 and s["n"] == 1 and s["finds"] > 0, "a new day keeps the toys"); snap("8-new-day")

    # leaving in the middle of a street and coming back later
    go(); until(lambda s: s["map"] and not s["wipe"], "the map")
    tap(*page.evaluate("on(1, .5)")); until(lambda s: s.get("e") == 1 and not s["wipe"] and not s["k"], "street 1")
    s = state(); k = s["scale"]; way = s["dir"]; mouse.move((s["W"] - 15 if way > 0 else 15) * k, s["H"] * .92 * k); mouse.down()
    s = until(lambda s: s.get("e") not in (1, None) and not s["wipe"], "driving off the end leads to the next street"); mouse.up()
    page.click("#back"); until(lambda s: s["map"] and not s["wipe"], "the map button")
    page.reload(); wait(1200); check(state()["map"], "an unfinished day opens on the map")

    # sideways, and on a phone with a notch
    page.set_viewport_size({"width": 852, "height": 393}); wait(500); snap("9-map-sideways")
    page.add_style_tag(content="#safe{padding:59px 0 34px!important}#back{top:71px!important}")
    page.set_viewport_size({"width": 393, "height": 852}); wait(500); snap("9-map-notch")
    tap(*page.evaluate("on(0, .5)")); until(lambda s: s.get("e") == 0 and not s["wipe"] and not s["k"], "street 0"); snap("9-street-notch")
    page.evaluate("cur = garage(), btn(0)"); wait(900); snap("9-garage-notch")
    check(not errors, errors[:5])
    browser.close()
print("PASS")
