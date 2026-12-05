from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('bazar')");pg.wait_for_timeout(1700)
    pg.screenshot(path="/tmp/mkt1.png");print("greet:",pg.inner_text('#market .tv-say'))
    pg.click('#market .tv-labels .vl[data-k="spec"]');pg.wait_for_timeout(600);pg.screenshot(path="/tmp/mkt2.png");print("shop tab:",pg.evaluate("document.querySelector('#shopTabs [aria-pressed=true],#shopTabs .on')&&document.querySelector('#shopTabs [aria-pressed=true],#shopTabs .on').textContent"),pg.inner_text('#shopT'))
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.click('#market .tv-labels .vl[data-k="door"]');pg.wait_for_timeout(400);print("market hidden:",pg.evaluate("document.querySelector('#market').hidden"))
    print("errs",errs);b.close()
