from playwright.sync_api import sync_playwright
import os,json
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
    pg.goto("https://kosci.test/index.html?mikolaj=podglad");pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('tablica')");pg.wait_for_timeout(800);pg.screenshot(path="/tmp/xt_board.png")
    pg.click('.bd-note[data-k="gift"]');pg.wait_for_timeout(600);pg.click('.gf-box');pg.wait_for_timeout(2000);pg.screenshot(path="/tmp/xt_card.png")
    pg.click('.gf-try');pg.wait_for_timeout(2500);pg.click('#rollBtn');pg.wait_for_timeout(5000);pg.screenshot(path="/tmp/xt_game.png")
    print("save skin:",json.loads(pg.evaluate("localStorage.getItem('kosci-save')")).get('skin'),"owned:",json.loads(pg.evaluate("localStorage.getItem('kosci-save')")).get('owned',{}).get('skin'))
    print("errs",errs);b.close()
