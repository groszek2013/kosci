from playwright.sync_api import sync_playwright
import sys;sys.path.insert(0,'/tmp')
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("localStorage.setItem('kosci-save',JSON.stringify({gr:1200,stats:{aiWins:5,games:10,str16:1,hot:3,wins_hard:1},owned:{skin:{ivory:1,ebony:1,gold:1},spec:{szczesc:1}}}))")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1700);pg.screenshot(path="/tmp/toast.png",clip={"x":0,"y":0,"width":412,"height":120})
    sv=pg.evaluate("JSON.parse(localStorage.getItem('kosci-save'))");print("ach:",list(sv['ach'].keys()),"gr:",sv['gr'])
    pg.click("#achBtn");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/ach.png");print(pg.inner_text("#achSum"));pg.click("#closeAch")
    pg.click("#statBtn");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/stat.png")
    print("errs",errs);b.close()
