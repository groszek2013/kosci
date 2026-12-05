from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock2.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
DB=json.dumps({"nicks":{"groszek":"u1"},"users":{"u1":{"nick":"Groszek","key":"groszek"}}})
def open_dev(b,local,db,login=True):
    ctx=b.new_context(viewport={"width":412,"height":750});pg=ctx.new_page()
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    init="localStorage.setItem('__mockdb',"+json.dumps(db)+");"+(("localStorage.setItem('kosci-save',"+json.dumps(json.dumps(local) if isinstance(local,dict) else local)+");") if local else "")
    pg.add_init_script("if(!sessionStorage.getItem('i')){sessionStorage.setItem('i',1);"+init+"}")
    pg.on("console",lambda m:print("   console:",m.text) if "DBG" in m.text else None)
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1200)
    print("   before login local:",pg.evaluate("localStorage.getItem('kosci-save')")[:90])
    if login and pg.is_visible("#loginBtn"):pg.click("#loginBtn")
    pg.wait_for_timeout(1500);return ctx,pg
def cloud(pg):
    d=json.loads(pg.evaluate("localStorage.getItem('__mockdb')"));pr=d.get('profiles',{}).get('u1');return (json.loads(pr['save'])['gr'] if pr else None),json.dumps(d)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    # 1: app (B) first, fresh
    cB,B=open_dev(b,None,DB);g,db=cloud(B);print("1 app login → cloud:",g,"wallet B:",B.inner_text("#wallet"))
    # 2: B "plays" — simulate earning via loan-like change: set gr 220 through UI-less save
    B.evaluate("()=>{}");  # use shop purchase to change state? simpler: localStorage edit + saveGame not exposed; use loan button path not available. use playing prep with stake 20 then abandon
    B.click("#playAi");B.wait_for_timeout(200);B.click("#prepGo");B.wait_for_timeout(2500);g,db=cloud(B);print("2 app bets 20 → cloud:",g,"local:",B.evaluate("JSON.parse(localStorage.getItem('kosci-save')).gr"))
    Blocal=B.evaluate("localStorage.getItem('kosci-save')");cB.close()
    # 3: Opera (A) with 454 logs in → dialog → keep local
    cA,A=open_dev(b,{"gr":454,"stats":{"games":5}},db)
    print("3 opera dialog:",A.is_visible("#merge"),"wallet",A.inner_text("#wallet"),"local",A.evaluate("localStorage.getItem('kosci-save')")[:160],"acct",A.inner_text("#acct")[:60])
    if A.is_visible("#merge"):A.click("#useLocal");A.wait_for_timeout(1500)
    g,db=cloud(A);print("  → cloud:",g);Alocal=A.evaluate("localStorage.getItem('kosci-save')");cA.close()
    # 4: app reopens with its old local (180, owner u1, synced) → should take 454
    cB2,B2=open_dev(b,Blocal,db)
    print("4 app reopen: dialog",B2.is_visible("#merge"),"wallet",B2.inner_text("#wallet"));g,db=cloud(B2);print("  → cloud:",g)
    # 5: app plays more (bet 10) → pushes; then opera reopens with its old state → should take app's newer cloud
    B2.click("#playAi");B2.wait_for_timeout(200);B2.fill("#stakeIn","10");B2.dispatch_event("#stakeIn","input");B2.click("#prepGo");B2.wait_for_timeout(2500);g,db=cloud(B2);print("5 app bets 10 → cloud:",g);cB2.close()
    cA2,A2=open_dev(b,Alocal,db);print("6 opera reopen: dialog",A2.is_visible("#merge"),"wallet",A2.inner_text("#wallet"));cA2.close()
    b.close()
