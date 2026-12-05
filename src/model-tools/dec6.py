import sys,os,numpy as np
from PIL import Image
from glb import load
f,cell,out=sys.argv[1],float(sys.argv[2]),sys.argv[3];tb=int(sys.argv[4]);tn=int(sys.argv[5])
m=load(f);P=m['pos'].astype(np.float64);UV=m['uv'].astype(np.float32);I=m['idx']
Pr=np.stack([P[:,0],-P[:,2],P[:,1]],1);fine=(Pr[:,0]>.27)&(Pr[:,0]<.52)&(Pr[:,2]>-.18)&(Pr[:,2]<.07)&(Pr[:,1]>-.07)
q=np.floor((P-P.min(0))/cell).astype(np.int64);qf=np.floor((P-P.min(0))/(cell*.38)).astype(np.int64);q[fine]=qf[fine];q=np.concatenate([q,fine[:,None].astype(np.int64)],1)
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
nV=len(P);e=np.concatenate([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]]);A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(nV,nV))
nc,isl=connected_components(A,directed=False);print('islands',nc);uq=isl[:,None].astype(np.int64)
_,cl=np.unique(np.concatenate([q,uq],1),axis=0,return_inverse=True);cl=cl.ravel();n=cl.max()+1
cnt=np.bincount(cl,minlength=n)[:,None];_,pcl=np.unique(q,axis=0,return_inverse=True);pcl=pcl.ravel();pc=np.bincount(pcl)[:,None];PP=np.zeros((pcl.max()+1,3));np.add.at(PP,pcl,P);PP/=pc
CP=np.zeros((n,3));CP[cl]=PP[pcl]
CU=np.zeros((n,2));np.add.at(CU,cl,UV.astype(np.float64));CU/=cnt
T=cl[I];ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]);I2=I[ok];T=T[ok]
s=np.sort(T,1);_,ui=np.unique(s,axis=0,return_index=True);ui=np.sort(ui);I2=I2[ui];T=T[ui]
# vertices = unique original vertex ids used; position = cluster mean, uv = original
used,inv=np.unique(T.ravel(),return_inverse=True);F=inv.reshape(-1,3).astype(np.uint32)
VP=CP[used];VU=CU[used].astype(np.float32)
VP=np.stack([VP[:,0],-VP[:,2],VP[:,1]],1)  # node rot
# normals from collapsed geometry, accumulated per cluster (smooth across uv seams)
fn=np.cross(VP[F[:,1]]-VP[F[:,0]],VP[F[:,2]]-VP[F[:,0]]);pk=np.floor((CP[used]-CP.min(0))/cell).astype(np.int64);_,cv=np.unique(pk,axis=0,return_inverse=True);cv=cv.ravel();CN=np.zeros((cv.max()+1,3))
for k in range(3):np.add.at(CN,cv[F[:,k]],fn)
VN=CN[cv];VN/=np.linalg.norm(VN,axis=1,keepdims=True)+1e-12

hm=(VP[:,0]>.352)&(VP[:,0]<.398)&(VP[:,2]>-.094)&(VP[:,2]<-.044)&(VP[:,1]<.0712)&(VP[:,1]>.03);F=F[~hm[F].any(1)];print('hole verts',hm.sum())
# crop: keep triangles with centroid x > XMIN
XMIN=float(sys.argv[7]);c=VP[F].mean(1);F=F[c[:,0]>XMIN]
mn=VP.min(0);mx=VP.max(0)
chunks=[];cur=[];vmap={};
# chunking
order=np.argsort(F.min(1),kind='stable');F=F[order]
start=0;out_chunks=[]
lv={};tris=[]
for t in F:
    new=[v for v in t if v not in lv]
    if len(lv)+len(new)>65535:
        out_chunks.append((np.array(list(lv.keys()),np.int64),np.array(tris,np.uint16)));lv={};tris=[]
    tr=[]
    for v in t:
        if v not in lv:lv[v]=len(lv)
        tr.append(lv[v])
    tris.append(tr)
out_chunks.append((np.array(list(lv.keys()),np.int64),np.array(tris,np.uint16)))
os.makedirs(out,exist_ok=True);tot_v=0;tot_t=0
with open(out+'/mesh.bin','wb') as fh:
    fh.write(np.array([len(out_chunks)],np.uint32).tobytes());fh.write(np.concatenate([mn,mx]).astype(np.float32).tobytes())
    for vids,tr in out_chunks:
        Q=np.round((VP[vids]-mn)/(mx-mn)*65535).astype(np.uint16);U=np.round(np.clip(VU[vids],0,1)*65535).astype(np.uint16)
        fh.write(np.array([len(vids),len(tr)],np.uint32).tobytes());fh.write(Q.tobytes());fh.write(U.tobytes());b=tr.tobytes();fh.write(b);fh.write(b'\0'*((4-fh.tell()%4)%4))
        tot_v+=len(vids);tot_t+=len(tr)
m['imgs']['base'].convert('RGB').resize((tb,tb),Image.LANCZOS).save(out+'/base.jpg',quality=88)
m['imgs']['normal'].convert('RGB').resize((tn,tn),Image.LANCZOS).save(out+'/normal.jpg',quality=88)
print(len(out_chunks),'chunks',tot_v,'verts',tot_t,'tris',os.path.getsize(out+'/mesh.bin')//1024,'KB')
