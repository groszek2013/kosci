from playwright.sync_api import sync_playwright
import os,json
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)+" @ "+str(e.stack)[:300]))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(9000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(800)
    pg.screenshot(path="/tmp/trv.png");print("btn visible:",pg.is_visible("#trailBtn"),pg.evaluate("!!document.getElementById('trailBtn')"),errs[:3])
    pg.evaluate("document.querySelector('#trailBtn').click()");pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/tr_map.png")
    pg.evaluate("document.querySelector('#trail .tv-labels .vl[data-k=las]').click()");pg.wait_for_timeout(500);pg.screenshot(path="/tmp/tr_las.png")
    pg.evaluate("document.querySelector('#trOv [data-a=go]').click()");pg.wait_for_timeout(500);print("st:",pg.inner_text('#trOv .tr-st'))
    pg.evaluate("document.querySelector('#trOv').classList.remove('show')");pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/tr_timer_map.png");pg.evaluate("trHide()");pg.wait_for_timeout(1200);pg.screenshot(path="/tmp/tr_timer_v.png");pg.evaluate("trOpen();window.__trShift=31*60000;trSheet('las')");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#trOv [data-a=claim]').click()");pg.wait_for_timeout(500);print("toast:",pg.inner_text('#toast'))
    pg.evaluate("document.querySelector('#trOv').classList.remove('show')");print("label:",pg.inner_text('#trail .tv-labels .vl[data-k=las]'),"| sil:",pg.inner_text('#trSil'))
    pg.evaluate("trFood()");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/tr_food.png")
    pg.evaluate("document.querySelector('#trOv').classList.remove('show');trHide();document.querySelector('#chestBtn').click();document.querySelector('#shopTabs [data-t=inv]').click()");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/tr_inv.png")
    pg.evaluate("document.querySelector('#shop').classList.remove('show');document.querySelector('#shopBtn').click();document.querySelector('#shopTabs [data-t=tool]').click()");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/tr_tool.png")
    print("chest tabs vs buy:",pg.evaluate("[...document.querySelectorAll('#shopTabs button')].map(b=>b.textContent)"))
    pg.evaluate("document.querySelector('#shop').classList.remove('show');openBuilding('karczma')");pg.wait_for_timeout(2000);pg.screenshot(path="/tmp/tr_tav.png")
    print("errs",errs);b.close()
