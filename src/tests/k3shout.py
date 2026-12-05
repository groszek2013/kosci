from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("Math.random=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return (s%1000)/1000*0.5}})()")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500)
    pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prepGo");pg.wait_for_timeout(800)
    pg.click("#shoutBtn");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/sh1.png")
    pg.click("#shoutList button[data-i='6']");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/sh15.png");print("cls",pg.evaluate("[document.querySelector('#bub0').className,getComputedStyle(document.querySelector('#bub0')).opacity,JSON.stringify(document.querySelector('#bub0').getBoundingClientRect())]"));pg.wait_for_timeout(1300);pg.screenshot(path="/tmp/sh2.png")
    print("bub0:",pg.inner_text("#bub0"),"| bub1:",pg.inner_text("#bub1"),"| errs",errs);b.close()
