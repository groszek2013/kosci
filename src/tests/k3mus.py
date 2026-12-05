from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
    pg=b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    print("camp visible:",pg.is_visible("#campBtn"))
    pg.mouse.click(5,5);pg.wait_for_timeout(300)
    pg.evaluate("sfxFarkle();sfxBank(true);sfxHot();sfxWin();sfxLose();sfxTick(true);sfxUI()")
    # jump through tunes quickly: check mus.ti advances
    lv=[]
    for i in range(6):pg.wait_for_timeout(500);lv.append(round(pg.evaluate("__audio.level()"),3))
    print("levels",lv,pg.evaluate("__audio.state()"))
    for t in range(4):
        n=pg.evaluate(f"__audio.tune({t})");v=[]
        for i in range(5):pg.wait_for_timeout(400);v.append(round(pg.evaluate("__audio.level()"),3))
        print(n,v)
    print("errs",errs);b.close()
