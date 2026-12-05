from playwright.sync_api import sync_playwright
import os
W,H=int(os.environ.get("VW",390)),int(os.environ.get("VH",844))
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
shots=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":W,"height":H});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    def S(n):pg.wait_for_timeout(450);f=f"/tmp/cp_{n}.png";pg.screenshot(path=f);shots.append(f)
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    pg.click("#campBtn");S("01pro1");pg.click("#comicNext");S("02pro2");pg.click("#comicNext");S("03map")
    pg.click("#campPlay");S("04c1p1");pg.click("#comicNext");S("05c1p2");pg.click("#comicNext");pg.wait_for_timeout(800);S("06game")
    print("hud",pg.inner_text("#c1 h3"),pg.inner_text("#d1"),"target",pg.evaluate("__kosci.state().target"))
    pg.evaluate("__kosci.state().scores[0]=1480")
    for i in range(60):
        if pg.is_visible("#end"):break
        st=pg.evaluate("()=>{const s=__kosci.state();return {cur:s.cur,phase:s.phase,busy:s.busy}}")
        if st['cur']!=0 or st['busy']:pg.wait_for_timeout(500);continue
        if st['phase']=='pick':
            d=[x for x in pg.evaluate("__kosci.dice()") if not x['kept'] and not x['parked'] and x['v'] in (1,5)]
            for x in d[:1]:pg.mouse.click(x['x'],x['y']);pg.wait_for_timeout(100)
            if pg.is_enabled("#bankBtn"):pg.click("#bankBtn")
        elif pg.is_enabled("#rollBtn"):pg.click("#rollBtn")
        pg.wait_for_timeout(700)
    pg.wait_for_timeout(1200);S("07end");print("end:",pg.inner_text("#endT"),"|",pg.inner_text("#endP"),"|",pg.inner_text("#endMenu"))
    pg.click("#endMenu");S("08map2")
    # preview all chapters' panels
    for i in range(7):
        pg.evaluate(f"()=>{{comicShow(CAMP_DEF[{i}].pre,'x',null)}}") if False else None
    print("errs",errs);b.close()
