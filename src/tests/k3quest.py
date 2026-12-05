from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":360,"height":640});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("if(!sessionStorage.getItem('x')){sessionStorage.setItem('x',1);localStorage.setItem('kosci-save',JSON.stringify({gr:300,stats:{},ach:{},daily:{last:new Date(Date.now()-864e5).toISOString().slice(0,10),streak:3}}))}")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2500)
    print("auto open:",pg.is_visible("#questOv"),pg.inner_text("#dClaim"),"|",pg.inner_text("#dInfo"))
    pg.screenshot(path="/tmp/q1.png")
    pg.click("#dClaim");pg.wait_for_timeout(300);print("after:",pg.inner_text("#dClaim"),"| gr",pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).gr"))
    # simulate progress
    pg.evaluate("()=>{const Q=JSON.parse(localStorage.getItem('kosci-save')).quest;return Q}")
    print(pg.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('kosci-save')).quest.tasks.map(q=>q.st+':'+q.g))"))
    pg.click("#closeQuest");pg.click("#playAi");pg.click("#prepGo");pg.wait_for_timeout(500)
    for i in range(40):
        st=pg.evaluate("()=>{const s=__kosci.state();return {cur:s.cur,phase:s.phase,busy:s.busy}}")
        if pg.is_visible("#end"):break
        if st['cur']!=0 or st['busy']:pg.wait_for_timeout(500);continue
        if st['phase'] in('start','banked','farkle'):
            if pg.is_enabled("#rollBtn"):pg.click("#rollBtn")
            pg.wait_for_timeout(800);continue
        if st['phase']=='pick':
            d=[x for x in pg.evaluate("__kosci.dice()") if not x['kept'] and not x['parked'] and x['v'] in (1,5)]
            for x in d[:1]:pg.mouse.click(x['x'],x['y']);pg.wait_for_timeout(100)
            if pg.is_enabled("#bankBtn"):pg.click("#bankBtn")
            pg.wait_for_timeout(800)
    sv=pg.evaluate("JSON.parse(localStorage.getItem('kosci-save'))")
    print("banks stat",sv['stats'].get('banks'),"tasks",[(q['st'],q['p'],q['g']) for q in sv['quest']['tasks']],[(q['st'],q['p'],q['g']) for q in sv['quest']['wtasks']])
    pg.evaluate("()=>{const sv=JSON.parse(localStorage.getItem('kosci-save'))}")
    pg.click("#menuBtn");pg.click("#toStart");pg.wait_for_timeout(400)
    if pg.is_visible("#toStart"):pg.click("#toStart");pg.wait_for_timeout(400)
    print("badge",pg.inner_text("#qBadge"),pg.is_visible("#qBadge"))
    pg.evaluate("document.querySelector('#start .sheet').scrollTop=9999");pg.click("#questBtn");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/q2.png")
    pg.evaluate("document.querySelector('#questOv .sheet').scrollTop=9999");pg.wait_for_timeout(200);pg.screenshot(path="/tmp/q3.png")
    print("errs",errs);b.close()
