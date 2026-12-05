from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2)
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("localStorage.setItem('kosci-save',JSON.stringify({gr:1000}))")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500)
    pg.click("#shopBtn");pg.wait_for_timeout(400)
    items=pg.query_selector_all("#shopList .item")
    items[0].screenshot(path="/tmp/sk0.png");items[1].screenshot(path="/tmp/sk1.png")
    pg.click('#shopList [data-buy="bone"]');pg.wait_for_timeout(300);pg.click("#closeShop");pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prepGo");pg.wait_for_timeout(200);pg.click("#rollBtn")
    for i in range(30):
        pg.wait_for_timeout(500)
        if "Stuknij" in pg.inner_text("#msg") or "Pud" in pg.inner_text("#msg"):break
    pg.wait_for_timeout(400);pg.screenshot(path="/tmp/sk_game.png",clip={"x":40,"y":180,"width":332,"height":360});b.close()
