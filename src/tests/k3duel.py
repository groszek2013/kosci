from playwright.sync_api import sync_playwright
import json,os
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
def site(r):
    u=r.request.url.split("kosci.test/")[1].split("?")[0];f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
    return r.fulfill(path=f) if os.path.exists(f) else r.fulfill(status=404,body="")
DB={"nicks":{"groszek":"u1","kola":"u2"},"users":{"u1":{"nick":"Groszek","key":"groszek"},"u2":{"nick":"Kola","key":"kola"}},"friends":{"u1":{"u2":{"nick":"Kola"}}},"pub":{"u2":{"nick":"Kola","onWins":5,"onGames":8},"u9":{"nick":"Obcy","onWins":12,"onGames":20}}}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script(f"sessionStorage.setItem('__uid','u1');localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(3000)
    pg.evaluate("document.querySelector('#questOv').classList.remove('show')");pg.click("#vAcct");pg.wait_for_timeout(300);pg.click("#loginBtn");pg.wait_for_timeout(800);pg.click("#bBack")
    pg.evaluate("openBuilding('tablica')");pg.wait_for_timeout(800);pg.screenshot(path="/tmp/du_q.png");print("card:",pg.inner_text("#duelTxt")[:60])
    pg.click("#duelGo");pg.wait_for_timeout(800)
    for i in range(80):
        if pg.is_visible("#end"):break
        st=pg.evaluate("()=>{const s=__kosci.state();return {phase:s.phase,busy:s.busy,d:s.dturn}}")
        if st['busy']:pg.wait_for_timeout(400);continue
        if st['phase']=='pick':
            d=[x for x in pg.evaluate("__kosci.dice()") if not x['kept'] and not x['parked'] and x['v'] in (1,5)]
            for x in d[:2]:pg.mouse.click(x['x'],x['y']);pg.wait_for_timeout(100)
            if pg.is_enabled("#bankBtn"):pg.click("#bankBtn")
        elif pg.is_enabled("#rollBtn"):pg.click("#rollBtn")
        pg.wait_for_timeout(600)
    pg.wait_for_timeout(1200);pg.screenshot(path="/tmp/du_end.png");print("end:",pg.inner_text("#endP"),"|",pg.inner_text("#again"))
    print("db daily:",json.loads(pg.evaluate("localStorage.getItem('__mockdb')")).get('daily'))
    pg.click("#endMenu");pg.wait_for_timeout(500);pg.evaluate("openBuilding('tablica')");pg.wait_for_timeout(500);pg.click("#duelRank");pg.wait_for_timeout(800);pg.screenshot(path="/tmp/du_rank.png");print("rank:",pg.inner_text("#rankList").replace("\n"," | "))
    pg.click("#closeRank");pg.click("#closeQuest");pg.evaluate("openBuilding('poczta')");pg.wait_for_timeout(500);pg.click("#rankBtn");pg.wait_for_timeout(800);pg.screenshot(path="/tmp/du_fr.png");print("fr:",pg.inner_text("#rankList").replace("\n"," | "))
    print("errs",errs);b.close()
