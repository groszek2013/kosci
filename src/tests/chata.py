from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('chata')");pg.wait_for_timeout(500)
    pg.evaluate("document.querySelector('.emf').open=true");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/chata.png",full_page=True)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('poczta')");pg.wait_for_timeout(500);pg.screenshot(path="/tmp/poczta.png")
    print("errs",errs);b.close()
