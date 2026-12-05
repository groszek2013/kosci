from playwright.sync_api import sync_playwright
import json,os,time
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
def site(r):
    u=r.request.url.split("kosci.test/")[1].split("?")[0];f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
    return r.fulfill(path=f) if os.path.exists(f) else r.fulfill(status=404,body="")
now=int(time.time()*1000)
DB={"nicks":{"groszek":"u1","waszal":"u2","ola":"u3"},"users":{"u1":{"nick":"Groszek","key":"groszek"}},"friends":{"u1":{"u2":{"nick":"Waszal"},"u3":{"nick":"Ola"}}},"status":{"u2":{"nick":"Waszal","t":now-53*60000,"off":True},"u3":{"nick":"Ola","t":now}}}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":360,"height":740});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script(f"sessionStorage.setItem('__uid','u1');localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(3000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    pg.evaluate("openBuilding('chata')");pg.click("#loginBtn");pg.wait_for_timeout(1000);pg.click("#bBack");pg.evaluate("openBuilding('poczta')");pg.wait_for_timeout(300);pg.click("#friendsBtn");pg.wait_for_timeout(800)
    print(pg.inner_text("#frList").replace("\n"," | "));pg.screenshot(path="/tmp/seen.png");print("errs",errs);b.close()
