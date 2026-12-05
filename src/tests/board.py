from playwright.sync_api import sync_playwright
import os,sys
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
L=sys.argv[1] if len(sys.argv)>1 else 'pl'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html","en.html":"/home/claude/en.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script(f"try{{localStorage.setItem('lang','{L}')}}catch(e){{}}")
    pg.goto("https://kosci.test/"+("en.html" if L=='en' else "index.html"));pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(2500)
    pg.screenshot(path=f"/tmp/bd_vil_{L}.png");print("herald shown:",pg.evaluate("document.querySelector('#herald').classList.contains('show')"),pg.inner_text('#heraldT')[:80])
    pg.evaluate("openBuilding('tablica')");pg.wait_for_timeout(800);pg.screenshot(path=f"/tmp/bd_{L}.png")
    pg.click('.bd-note[data-k="rew"]');pg.wait_for_timeout(500);pg.screenshot(path=f"/tmp/bd_rew_{L}.png");print("questOv sec:",pg.evaluate("document.querySelector('#questOv').dataset.sec"))
    pg.click('#closeQuest');pg.wait_for_timeout(300);pg.click('.bd-note[data-k="duel"]');pg.wait_for_timeout(500);pg.screenshot(path=f"/tmp/bd_duel_{L}.png")
    pg.click('#closeQuest');pg.wait_for_timeout(300);pg.click('.bd-note[data-k="tourn"]');pg.wait_for_timeout(500);print("tourn open:",pg.is_visible('#tournOv'))
    pg.click('#closeTourn');pg.wait_for_timeout(300);pg.click('#bdBack');pg.wait_for_timeout(300);print("board hidden:",pg.evaluate("document.querySelector('#boardOv').hidden"))
    print("errs",errs);b.close()
