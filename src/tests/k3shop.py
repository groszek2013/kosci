from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("if(!localStorage.getItem('kosci-save'))localStorage.setItem('kosci-save',JSON.stringify({gr:6000}))")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2500)
    pg.click("#shopBtn");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/shop_skin.png")
    pg.click('#shopList [data-buy="ebony"]');pg.wait_for_timeout(200);print("note:",pg.inner_text("#shopNote"),"wallet",pg.inner_text("#shopWallet"))
    pg.click('#shopTabs [data-t="spec"]');pg.wait_for_timeout(300)
    for sid in ["szczesc","krol","kupiec","diabel"]:
        btn=pg.query_selector(f'#shopList [data-buy="{sid}"]')
        if btn: btn.click();pg.wait_for_timeout(150)
    print("spec note:",pg.inner_text("#shopNote"),"| hint:",pg.inner_text("#shopHint"))
    pg.screenshot(path="/tmp/shop_spec.png")
    pg.click('#shopTabs [data-t="board"]');pg.wait_for_timeout(300);pg.click('#shopList [data-buy="royal"]');pg.wait_for_timeout(600);pg.screenshot(path="/tmp/shop_board.png")
    pg.click('#shopTabs [data-t="table"]');pg.wait_for_timeout(300);pg.click('#shopList [data-buy="cloth"]');pg.wait_for_timeout(600)
    print("wallet:",pg.inner_text("#shopWallet"))
    sv=pg.evaluate("JSON.parse(localStorage.getItem('kosci-save'))");print("save:",json.dumps({k:sv[k] for k in ['gr','skin','set','board','table','owned']}))
    pg.click("#closeShop");pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prepGo");pg.wait_for_timeout(300)
    pg.click("#rollBtn")
    for i in range(30):
        pg.wait_for_timeout(500)
        if "Stuknij" in pg.inner_text("#msg") or "Pud" in pg.inner_text("#msg"):break
    pg.wait_for_timeout(500);pg.screenshot(path="/tmp/shop_game.png")
    print("styles:",pg.evaluate("__kosci.state().dice.map(d=>d.style).join(',')"))
    print("errs",errs);b.close()
