from playwright.sync_api import sync_playwright
import os
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
def site(r):
    u=r.request.url.split("kosci.test/")[1].split("?")[0];f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
    return r.fulfill(path=f) if os.path.exists(f) else r.fulfill(status=404,body="")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("localStorage.setItem('kosci-save',JSON.stringify({gr:5000,stats:{},ach:{}}))")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(3000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    pg.evaluate("openBuilding('bazar')");pg.wait_for_timeout(400);print("T:",pg.inner_text("#shopT"),"|",pg.inner_text("#shopHint"))
    pg.click("#shopList [data-buy] >> nth=0");pg.wait_for_timeout(300);print("note:",pg.inner_text("#shopNote"));pg.screenshot(path="/tmp/ch1.png")
    pg.click("#closeShop");pg.evaluate("openBuilding('chata')");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/ch0.png");pg.click("#chestBtn");pg.wait_for_timeout(300)
    print("chest:",pg.inner_text("#shopT"),"items",pg.locator("#shopList .item").count());pg.click("#shopList [data-eq] >> nth=0");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/ch2.png")
    print("labels:",pg.evaluate("[...document.querySelectorAll('#vLabels .vl b')].map(b=>b.firstChild.textContent)"))
    print("errs",errs);b.close()
