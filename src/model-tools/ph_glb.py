"""Zmniejsza modele Poly Haven (CC0) do minigry stolarza: tekstury 512 px JPEG, jeden bufor.
Użycie: python3 ph_glb.py wejscie.glb wyjscie.glb "Nazwa modelu"
"""
import sys,json,struct,io
from PIL import Image
src,dst,name=sys.argv[1],sys.argv[2],sys.argv[3]
b=open(src,'rb').read();jl=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+jl]);bin0=b[20+jl+8:]
views=j['bufferViews'];out=bytearray();newv=[]
imgv={im['bufferView']:i for i,im in enumerate(j.get('images',[])) if 'bufferView' in im}
for vi,v in enumerate(views):
    data=bin0[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]
    if vi in imgv:
        im=Image.open(io.BytesIO(data));im=im.convert('RGB').resize((512,512),Image.LANCZOS);o=io.BytesIO();im.save(o,'JPEG',quality=82,optimize=True);data=o.getvalue();j['images'][imgv[vi]]['mimeType']='image/jpeg'
    while len(out)%4:out.append(0)
    nv=dict(v);nv['byteOffset']=len(out);nv['byteLength']=len(data);nv['buffer']=0;out.extend(data);newv.append(nv)
j['bufferViews']=newv
while len(out)%4:out.append(0)
j['buffers']=[{'byteLength':len(out)}]
j['asset']['copyright']=f'{name} - Poly Haven (polyhaven.com), CC0 1.0'
js=json.dumps(j,separators=(',',':')).encode();js+=b' '*((-len(js))%4)
open(dst,'wb').write(struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(out))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(out),0x004E4942)+out)
print(dst,len(js)+len(out))
