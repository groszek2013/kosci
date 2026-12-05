from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
import sys
L=sys.argv[1] if len(sys.argv)>1 else 'pl'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html","en.html":"/home/claude/en.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script(f"try{{localStorage.setItem('lang','{L}')}}catch(e){{}}")
    pg.goto("https://kosci.test/"+("en.html" if L=='en' else "index.html"));pg.wait_for_timeout(9000);print("early",errs)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(300)
    pg.evaluate("openBuilding('karczma')");pg.wait_for_timeout(2500);pg.screenshot(path=f"/tmp/tav_{L}.png");print("gl:",pg.evaluate("document.querySelector('#tavern').classList.contains('glon')"));pg.wait_for_timeout(700);pg.screenshot(path="/tmp/tav_b.png")
    pg.click('.tv-labels .vl[data-k="ai"]');pg.wait_for_timeout(600);print("prep visible:",pg.is_visible("#prep"))
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))")
    pg.click('.tv-labels .vl[data-k="local"]');pg.wait_for_timeout(600);print("local form:",pg.is_visible("#localForm"))
    pg.evaluate("document.querySelector('#start').classList.remove('show')")
    pg.click('.tv-labels .vl[data-k="door"]');pg.wait_for_timeout(400);print("tavern hidden:",pg.evaluate("document.querySelector('#tavern').hidden"))
    pg.evaluate("openBuilding('karczma')");pg.wait_for_timeout(300);pg.click('.tv-labels .vl[data-k="tut"]');pg.wait_for_timeout(2500);print("tut started, tavern hidden:",pg.evaluate("document.querySelector('#tavern').hidden"),pg.inner_text('#msg')[:60])
    pg.set_viewport_size({"width":1280,"height":800});pg.evaluate("showStart();openBuilding('karczma')");pg.wait_for_timeout(800);pg.screenshot(path=f"/tmp/tav_wide.png")
    print("errs",errs);b.close()
