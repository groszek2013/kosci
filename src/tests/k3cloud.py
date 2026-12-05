from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock2.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
CLOUD=json.dumps({"nicks":{"groszek":"u1"},"users":{"u1":{"nick":"Groszek","key":"groszek"}},"profiles":{"u1":{"save":json.dumps({"gr":454,"stats":{"games":7,"aiWins":4},"ach":{"aiWins_1":1},"owned":{"skin":{"ivory":1,"ebony":1}},"skin":"ebony","t":1}),"t":1}}})
def run(b,label,local,cloud,action=None):
    pg=b.new_page(viewport={"width":412,"height":750});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    init="localStorage.clear();"+(f"localStorage.setItem('kosci-save',{json.dumps(local)});" if local else "")+(f"localStorage.setItem('__mockdb',{json.dumps(cloud)});" if cloud else "")
    pg.add_init_script("if(!sessionStorage.getItem('init')){sessionStorage.setItem('init','1');"+init+"}")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500)
    pg.click("#loginBtn");pg.wait_for_timeout(800)
    merge=pg.is_visible("#merge")
    if merge:
        print(label,"merge dialog: konto=",pg.inner_text("#mergeCloud"),"| urządzenie=",pg.inner_text("#mergeLocal"))
        pg.click(action);pg.wait_for_timeout(1800)
    else: pg.wait_for_timeout(1500)
    db=pg.evaluate("JSON.parse(localStorage.getItem('__mockdb')||'{}')")
    cl=json.loads(db.get('profiles',{}).get('u1',{}).get('save','{}')) if db.get('profiles') else {}
    print(label,"| wallet:",pg.inner_text("#wallet"),"| cloud gr:",cl.get('gr'),"| skin:",pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).skin"),"| errs",errs)
    pg.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    run(b,"A świeże urządzenie + konto 454:",None,CLOUD)
    run(b,"B urządzenie 300 + konto 454 → wybór konta:",json.dumps({"gr":300,"stats":{"games":2}}),CLOUD,"#useCloud")
    run(b,"C urządzenie 300 + konto 454 → wybór urządzenia:",json.dumps({"gr":300,"stats":{"games":2}}),CLOUD,"#useLocal")
    run(b,"D urządzenie 300 + puste konto:",json.dumps({"gr":300,"stats":{"games":2}}),json.dumps({"nicks":{"groszek":"u1"},"users":{"u1":{"nick":"Groszek","key":"groszek"}}}))
    b.close()
