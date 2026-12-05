from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
    pg=b.new_page(viewport={"width":360,"height":640});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:m.type=="error" and errs.append(m.text))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2000)
    pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    pg.mouse.click(5,5);pg.wait_for_timeout(500);print(pg.evaluate("__audio.state()"))
    pg.evaluate("shake(.34);coinSfx(4)")
    pg.click("#setBtnStart");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/set1.png")
    pg.click("#lowChk",force=True);pg.wait_for_timeout(300);print("low:",pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).lowgfx"),pg.inner_text("#lowState"))
    pg.click("#settings .xclose");pg.click("#playAi");pg.click("#prepGo");pg.wait_for_timeout(400);pg.click("#rollBtn");pg.wait_for_timeout(3500);pg.screenshot(path="/tmp/low.png")
    print("phase",pg.evaluate("__kosci.state().phase"),"errs",errs);b.close()
