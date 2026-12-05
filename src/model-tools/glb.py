import json,struct,numpy as np,io
from PIL import Image
CT={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def load(path):
    b=open(path,'rb').read();l=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+l]);o=20+l;bl=struct.unpack('<I',b[o:o+4])[0];bin_=b[o+8:o+8+bl]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];off=v.get('byteOffset',0)+a.get('byteOffset',0);n=NC[a['type']]
        arr=np.frombuffer(bin_,dtype=CT[a['componentType']],count=a['count']*n,offset=off)
        return arr.reshape(-1,n) if n>1 else arr
    p=j['meshes'][0]['primitives'][0];A=p['attributes']
    pos=acc(A['POSITION']);uv=acc(A['TEXCOORD_0']) if 'TEXCOORD_0' in A else None;nor=acc(A['NORMAL']) if 'NORMAL' in A else None
    idx=acc(p['indices']).astype(np.int64).reshape(-1,3)
    mat=j['materials'][p.get('material',0)];imgs={}
    def img(tex):
        ii=j['textures'][tex['index']]['source'];v=j['bufferViews'][j['images'][ii]['bufferView']];return Image.open(io.BytesIO(bin_[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
    pbr=mat.get('pbrMetallicRoughness',{})
    if 'baseColorTexture' in pbr:imgs['base']=img(pbr['baseColorTexture'])
    if 'metallicRoughnessTexture' in pbr:imgs['mr']=img(pbr['metallicRoughnessTexture'])
    if 'normalTexture' in mat:imgs['normal']=img(mat['normalTexture'])
    node=j['nodes'][0]
    return dict(pos=pos,uv=uv,nor=nor,idx=idx,imgs=imgs,mat=mat,node=node)
