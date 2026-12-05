from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
    ctx=b.new_context(viewport={"width":412,"height":750},device_scale_factor=2)
    pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2500)
    print("before gesture:",pg.evaluate("__audio.state()"))
    pg.click("#setBtnStart");pg.wait_for_timeout(500)
    print("after gesture:",pg.evaluate("__audio.state()"),"| sfx label:",pg.inner_text("#v_sfx_t"),"| acct2:",pg.inner_text("#acct2").replace("\n"," / "))
    pg.screenshot(path="/tmp/set1.png")
    pg.fill("#v_mus","0");pg.dispatch_event("#v_mus","input");pg.wait_for_timeout(200);print("mus 0:",pg.evaluate("__audio.state()"),pg.inner_text("#v_mus_t"))
    pg.fill("#v_mus","70");pg.dispatch_event("#v_mus","input");pg.fill("#v_sfx","40");pg.dispatch_event("#v_sfx","input");pg.wait_for_timeout(200);print("mus 70:",pg.evaluate("__audio.state()"))
    pg.click("#acct2 button");pg.wait_for_timeout(400);print("after login in settings:",pg.inner_text("#acct2").replace("\n"," / "))
    pg.click("#closeSettings");pg.wait_for_timeout(200)
    pg.fill("#nickIn","Groszek");pg.click("#nickForm button[type=submit]");pg.wait_for_timeout(300)
    pg.click("#playAi");pg.wait_for_timeout(300);pg.click("#menuBtn");pg.click("#setBtnMenu");pg.wait_for_timeout(300)
    print("in-game settings acct:",pg.inner_text("#acct2").replace("\n"," / "));pg.screenshot(path="/tmp/set2.png")
    pg.click("#acct2 button");pg.wait_for_timeout(300);print("after logout:",pg.inner_text("#acct2").replace("\n"," / "))
    pg.click("#closeSettings")
    pg.reload();pg.wait_for_timeout(2500);pg.click("#setBtnStart");pg.wait_for_timeout(300);print("persisted:",pg.inner_text("#v_sfx_t"),pg.inner_text("#v_mus_t"))
    print("errs",errs);b.close()
