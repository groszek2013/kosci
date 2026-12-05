from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=3);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('poczta')");pg.wait_for_timeout(1700)
    pg.add_style_tag(content=".in-p b,.in-p i{font-family:\"Liberation Sans Narrow\"!important}");pg.wait_for_timeout(2500);pg.evaluate("INN_TOP.t=Date.now();INN_TOP.rows=[{u:'a',nick:'Siemowit',w:8,g:10},{u:'b',nick:'WhoHe',w:2,g:5},{u:'e',nick:'Młotkowa Baba',w:1,g:9},{u:'c',nick:'Emilka',w:8,g:40},{u:'d',nick:'Waszyl',w:8,g:49}];innTopDraw()");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/inn1.png");print("greet:",pg.inner_text('#inn .tv-say'))
    pg.click('#inn .tv-labels .vl[data-k="rank"]');pg.wait_for_timeout(600);pg.screenshot(path="/tmp/inn2.png");print("rank open:",pg.is_visible('#rankOv'))
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.click('#inn .tv-labels .vl[data-k="door"]');pg.wait_for_timeout(400);print("market hidden:",pg.evaluate("document.querySelector('#inn').hidden"))
    print("errs",errs);b.close()
