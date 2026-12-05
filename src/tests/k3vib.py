from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2,user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36");errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.add_init_script("window.__vib=[];navigator.vibrate=function(p){window.__vib.push(p);return true}")
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500)
    pg.click("#setBtnStart");pg.wait_for_timeout(300);pg.click("#vibeTest");pg.wait_for_timeout(100)
    pg.screenshot(path="/tmp/vib.png",clip={"x":0,"y":0,"width":412,"height":750})
    print("state:",pg.inner_text("#vibeState"),"| calls:",pg.evaluate("__vib"),"| diag:",pg.inner_text("#vibeDiag"))
    pg.click(".sw");pg.wait_for_timeout(100);print("after toggle:",pg.inner_text("#vibeState"),pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).vibe"))
    pg.click(".sw");pg.wait_for_timeout(100);print("after toggle2:",pg.inner_text("#vibeState"),"| calls:",pg.evaluate("__vib"))
    pg.click("#closeSettings");pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prepGo");pg.wait_for_timeout(200);pg.click("#rollBtn")
    for i in range(30):
        pg.wait_for_timeout(400)
        if "Stuknij" in pg.inner_text("#msg") or "Pud" in pg.inner_text("#msg"):break
    print("after roll calls:",pg.evaluate("__vib"),"errs",errs);b.close()
