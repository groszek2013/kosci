from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"])
    pg=b.new_page();pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2500);pg.click("#setBtnStart");pg.wait_for_timeout(100)
    data=pg.evaluate("""()=>new Promise(res=>{const st=__audio.tap();const r=new MediaRecorder(st,{mimeType:'audio/webm;codecs=opus'});const ch=[];r.ondataavailable=e=>ch.push(e.data);r.onstop=async()=>{const bl=new Blob(ch);const fr=new FileReader();fr.onload=()=>res(fr.result.split(',')[1]);fr.readAsDataURL(bl)};r.start();setTimeout(()=>r.stop(),21000)})""")
    import base64;open('/tmp/melodia.webm','wb').write(base64.b64decode(data));print("bytes",len(data));b.close()
