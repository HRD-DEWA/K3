// Layout 3D – modul menu "Peta K3 › Layout 3D" untuk aplikasi K3 Dewasutratex.
// Dimuat hanya saat menu dibuka. Memakai data yang sudah ada: layout peta 2D (S.peta) beserta titiknya,
// Master APAR (S.apar) dan kotak P3K (S.kotak). Pengaturan 3D disimpan di dokumen "pengaturan/peta3d".
(function(){
"use strict";
// ---------- geometri tapak Dewasutratex 2 (koordinat piksel lembar denah 2296 × 1624; 2,735 px = 1 m) ----------
const S_PX=2.735, CX=1180, CY=720, BOX=[200,140,2160,1300], SHEET_W=2296, H1=5.5, LT2_OFF=[-34,6];
const GEDUNG=[["G7","Gedung 7",[[507,157],[612,180],[612,493],[507,493]],10,1],
["G6","Gedung 6 – Gudang Grey",[[612,180],[717,202.5],[717,493],[612,493]],10,1],
["G5","Gedung 5 – Gudang Grey",[[717,202.5],[820,224.5],[820,493],[717,493]],10,1],
["G4","Gedung 4 – Gudang Grey",[[820,224.5],[925,247],[925,493],[820,493]],10,1],
["G3B","Gedung 3 – Gudang Grey (belakang)",[[925,247],[1028,269],[1028,384],[925,384]],10,1],
["G3A","Gedung 3 – Gudang Bahan Kimia (depan)",[[925,384],[1028,384],[1028,493],[925,493]],10,1],
["G2","Gedung 2",[[1028,269],[1133,291],[1133,493],[1028,493]],9,1],
["G1","Gedung 1 (GED. I)",[[1133,296],[1237,296],[1237,493],[1133,493]],14,0],
["U1","Area Utilitas / Tangki",[[1255,345],[1405,345],[1405,493],[1255,493]],5,0],
["U2","Bangunan Utilitas 1",[[1405,360],[1488,360],[1488,493],[1405,493]],8,0],
["U3","Bangunan Utilitas 2",[[1490,392],[1590,392],[1590,493],[1490,493]],8,0],
["U4","Area Mesin Utilitas",[[1592,410],[1735,410],[1735,493],[1592,493]],5,0],
["U5","Bangunan Utara Timur",[[1748,458],[1902,458],[1902,500],[1748,500]],6,0],
["GS","Rumah Mesin Barat",[[415,360],[470,360],[470,545],[415,545]],6,0],
["D","Gedung Genset",[[715,520],[820,520],[820,630],[715,630]],7,0],
["E","Gedung E",[[925,518],[1030,518],[1030,850],[925,850]],10,1],
["F","Gedung F",[[1057,515],[1265,515],[1265,1002],[1160,1002],[1160,915],[1057,915]],12,1],
["G","Gedung G",[[1265,515],[1368,515],[1368,1002],[1265,1002]],10,1],
["H","Gedung H + Packing",[[1410,512],[1615,512],[1615,1002],[1410,1002]],11,1],
["I","Gedung I",[[1617,517],[1722,517],[1722,1002],[1617,1002]],10,0],
["J","Gedung J (TFO)",[[1748,517],[2112,517],[2086,1002],[1748,1002]],11,1],
["K","Gedung Selatan K",[[1497,1030],[1735,1030],[1735,1105],[1497,1105]],7,0],
["L","Gedung Selatan L",[[1635,1105],[1765,1105],[1765,1180],[1635,1180]],6,0],
["M","Bangunan Timur Selatan",[[1945,1113],[2002,1113],[2002,1145],[1945,1145]],4,0],
["POS","Pos Satpam",[[1862,1205],[1890,1205],[1890,1222],[1862,1222]],3.5,0]];
const AIR=[[[1300,1030],[1485,1070],[1475,1150],[1300,1075]],[[1492,1108],[1560,1108],[1558,1190],[1490,1180]]];
const BATAS=[[500,155],[2130,505],[2058,1140],[1905,1170],[1905,1215],[1872,1220],[1640,1160],[1600,1180],[1480,1195],[1290,1180],[1270,1170],[1095,980],[1075,930],[850,870],[830,720],[740,700],[720,640],[580,615],[570,700],[620,705],[600,820],[235,765],[345,575],[400,470]];

const MOB=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||window.innerWidth<900;
const wx=x=>(x-CX)/S_PX, wz=y=>(y-CY)/S_PX;
const e=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const luas=p=>{let a=0;for(let i=0;i<p.length;i++){const[q,r]=p[i],[u,v]=p[(i+1)%p.length];a+=q*v-u*r}return Math.abs(a/2)/(S_PX*S_PX)};
function inside(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const app=n=>{ const a=window.K3APP; return a&&typeof a[n]==="function"?a[n]:null; };
const call=(n,...a)=>{try{const f=app(n);return f?f(...a):null}catch(er){return null}};
const st=()=>(window.K3APP&&window.K3APP.S)||{};
const msg=t=>{const f=app("toast");if(f)f(t)};

const CSS=`
.p3d-top{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:baseline;justify-content:space-between;margin-bottom:10px}
.p3d-top h1{margin:0}
.p3d-wrap{display:grid;grid-template-columns:minmax(0,1fr) 320px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface)}
.p3d-stage{position:relative;height:min(76vh,800px);min-height:420px;background:var(--gray-bg);overflow:hidden;touch-action:none}
.p3d-stage canvas{display:block;width:100%;height:100%}
.p3d-lbls{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.p3d-lb{position:absolute;transform:translate(-50%,-100%);font-size:12px;font-weight:600;white-space:nowrap;padding:2px 6px;border-radius:4px;background:color-mix(in srgb,var(--surface) 88%,transparent);color:var(--text);border:1px solid var(--line)}
.p3d-lb.on{background:#ffe600;color:#141414;border-color:#141414}
.p3d-bar{position:absolute;left:10px;right:80px;top:10px;display:flex;flex-wrap:wrap;gap:6px 10px}
.p3d-seg{display:flex;border:1px solid var(--line-strong);border-radius:7px;overflow:hidden;background:var(--surface)}
.p3d-seg button{min-height:38px;padding:0 12px;border:0;border-right:1px solid var(--line);background:none;cursor:pointer;font-size:13.5px;font-weight:550;color:var(--text)}
.p3d-seg button:last-child{border-right:0}
.p3d-seg button.on{background:var(--accent);color:var(--accent-text)}
.p3d-cmp{position:absolute;right:10px;bottom:10px;width:54px;height:54px;border-radius:50%;background:var(--surface);border:1px solid var(--line);display:grid;place-items:center;font-size:11px;font-weight:700}
.p3d-cmp i{position:absolute;inset:6px;display:block}
.p3d-hint{position:absolute;left:10px;bottom:10px;font-size:12.5px;color:var(--muted);background:var(--surface);padding:4px 8px;border-radius:6px;border:1px solid var(--line)}
.p3d-add{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:#ffe600;color:#141414;font-weight:600;font-size:13.5px;padding:8px 14px;border-radius:6px;display:none;max-width:calc(100% - 140px);text-align:center}
.p3d-add.on{display:block}
.p3d-load{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);font-size:14px;text-align:center;padding:20px}
.p3d-side{padding:14px;border-left:1px solid var(--line);display:flex;flex-direction:column;gap:16px;max-height:min(76vh,800px);overflow:auto}
.p3d-side h2{font-size:13px;font-weight:700;margin:0 0 6px;color:var(--muted)}
.p3d-ly{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px}
.p3d-ly label{display:flex;gap:7px;align-items:center;min-height:30px;font-size:13.5px;cursor:pointer}
.p3d-ly input{width:17px;height:17px}
.p3d-sw{width:11px;height:11px;border-radius:50%;flex:none;border:1px solid #0003}
.p3d-rg{display:flex;gap:8px;align-items:center;font-size:13.5px}.p3d-rg input{flex:1}
.p3d-info{background:var(--gray-bg);border-radius:8px;padding:11px 13px;font-size:13.5px}
.p3d-info b.t{display:block;font-size:16px;margin-bottom:2px}
.p3d-info dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:8px 0 0}
.p3d-info dt{color:var(--muted)}.p3d-info dd{margin:0}
.p3d-f{display:grid;gap:3px;font-size:12.5px;color:var(--muted)}
.p3d-f input,.p3d-f select{min-height:38px;border:1px solid var(--line-strong);border-radius:6px;background:var(--surface);padding:0 9px;font-size:16px;color:var(--text)}
.p3d-ed{display:grid;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.p3d-g2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.p3d-g2 input{width:100%;min-width:0}.p3d-f,.p3d-cal{min-width:0}
.p3d-cal{border:1px solid var(--line);border-radius:8px;padding:10px;display:grid;gap:8px;margin-bottom:8px}
.p3d-cal b{font-size:14px}
.p3d-row{display:flex;gap:6px;flex-wrap:wrap}
.p3d-ck{display:flex;gap:7px;align-items:center;font-size:13.5px;color:var(--text)}
.p3d-pick{position:absolute;inset:0;background:var(--surface);z-index:5;display:flex;flex-direction:column}
.p3d-pick .bar{padding:8px 12px;font-size:13.5px;font-weight:600;background:#ffe600;color:#141414;display:flex;gap:10px;align-items:center;justify-content:space-between}
.p3d-pick .im{position:relative;flex:1;overflow:hidden;cursor:crosshair;background:#fff}.p3d-pick img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}
.p3d-dot{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#c62828;border:2px solid #fff;box-shadow:0 0 0 1px #000;pointer-events:none;font-size:10px;color:#fff;display:grid;place-items:center;font-weight:700}
.p3d-sim{font-size:12.5px;color:var(--muted)}
@media(max-width:900px){.p3d-wrap{grid-template-columns:1fr}.p3d-side{border-left:0;border-top:1px solid var(--line);max-height:none}.p3d-stage{height:64vh}.p3d-hint{display:none}.p3d-seg button{padding:0 9px;font-size:12.5px}.p3d-bar{right:10px}.p3d-lb{font-size:11px;padding:1px 4px}}
`;

let K=null; // instance aktif

function cfgGet(){ const c=st().p3d||{}; return {gedung:Object.assign({},c.gedung||{}),layout:Object.assign({},c.layout||{})}; }
async function cfgSave(c){ const s=st(); if(!s.db||!s.canWrite){ msg("Anda hanya memiliki akses lihat."); return false; }
  try{ await s.db.doc("pengaturan/peta3d").set({gedung:c.gedung,layout:c.layout,diubah:new Date().toISOString()}); return true; }
  catch(er){ const w=app("writeErr"); if(w) w(er); else msg("Gagal menyimpan."); return false; } }
function petaU2(){ const s=st(); const all=s.peta?[...s.peta.values()]:[]; return all.filter(m=>m&&m.img&&((m.unit||"U2")==="U2")).sort((a,b)=>(a.urut||99)-(b.urut||99)||String(a.nama||"").localeCompare(String(b.nama||""))); }
function guessLt(m,list){ const n=String(m.nama||"").toLowerCase(); if(/(lt|lantai)\s*\.?\s*(2|ii\b|dua)|loteng/.test(n)) return 2; if(/(lt|lantai)\s*\.?\s*(1|i\b|satu)|dasar/.test(n)) return 1; return list.length===1?1:0; }
function calOf(m,cfg,list,draft){ const d=draft&&draft[m._id]; if(d) return d; const c=cfg.layout[m._id]; if(c) return {lt:+c.lt||0,ox:+c.ox||0,oy:+c.oy||0,sc:+c.sc||100,sim:c.sim||null}; return {lt:guessLt(m,list),ox:0,oy:0,sc:100,sim:null}; }
// pecahan (0..1) pada gambar layout 2D -> koordinat lembar denah, dan sebaliknya
// pencocokan 2 titik: sim = transformasi kemiripan (skala + putar + geser) dari piksel gambar 2D ke koordinat lembar denah
function toSheet(m,c,fx,fy){ if(c.sim){ const q=c.sim, u=fx*(m.w||1), v=fy*(m.h||1); return [q.ar*u-q.ai*v+q.br, q.ai*u+q.ar*v+q.bi]; } const W=SHEET_W*c.sc/100, H=W*(m.h||1)/(m.w||1), b=c.lt===2?LT2_OFF:[0,0]; return [b[0]+c.ox*S_PX+fx*W, b[1]+c.oy*S_PX+fy*H]; }
function fromSheet(m,c,x,y){ if(c.sim){ const q=c.sim, dx=x-q.br, dy=y-q.bi, d=q.ar*q.ar+q.ai*q.ai||1; return [(q.ar*dx+q.ai*dy)/d/(m.w||1),(q.ar*dy-q.ai*dx)/d/(m.h||1)]; } const W=SHEET_W*c.sc/100, H=W*(m.h||1)/(m.w||1), b=c.lt===2?LT2_OFF:[0,0]; return [(x-b[0]-c.ox*S_PX)/W,(y-b[1]-c.oy*S_PX)/H]; }

function mount(root){
  if(K) dispose();
  const T=window.THREE; if(!T||!T.OrbitControls){ root.innerHTML=`<div class="panel">Pustaka 3D tidak termuat. Periksa koneksi lalu buka ulang menu ini.</div>`; return; }
  if(!document.getElementById("p3dCss")){ const s=document.createElement("style"); s.id="p3dCss"; s.textContent=CSS; document.head.appendChild(s); }
  const s=st(), cw=!!s.canWrite;
  root.innerHTML=`<div class="p3d-top"><h1>Layout 3D</h1><span class="muted" id="p3dStat"></span></div>
  <div class="p3d-wrap"><div class="p3d-stage" id="p3dStage"><div class="p3d-load" id="p3dLoad">Menyiapkan tampilan 3D…</div><div class="p3d-lbls" id="p3dLbls"></div>
   <div class="p3d-bar"><div class="p3d-seg" id="p3dViews" role="group" aria-label="Sudut pandang"><button data-v="iso">Miring</button><button data-v="top">Atas</button><button data-v="gate">Gerbang</button></div>
   <div class="p3d-seg" id="p3dFloors" role="group" aria-label="Lantai"><button data-f="0" class="on">Gedung utuh</button><button data-f="1">Lantai 1</button><button data-f="2">Lantai 2</button></div></div>
   <div class="p3d-add" id="p3dAdd"></div><div class="p3d-cmp" aria-label="Arah utara"><i id="p3dNeedle"></i><span>U</span></div>
   <div class="p3d-hint">Seret untuk memutar · cubit/scroll untuk zoom · klik gedung atau titik</div></div>
  <aside class="p3d-side">
   <section><h2>Tampilkan</h2><div class="p3d-ly" id="p3dLy"></div>
    <div class="p3d-rg" style="margin-top:8px"><span>Gedung</span><input type="range" id="p3dOp" min="0.15" max="1" step="0.05" value="0.9" aria-label="Transparansi gedung"><span id="p3dOpv">90%</span></div></section>
   <section><h2>Detail</h2><div class="p3d-info" id="p3dInfo">Klik gedung atau titik pada model.</div></section>
   ${cw?`<section><h2>Tambah titik</h2><button class="btn" id="p3dAddBtn" style="width:100%">Taruh titik di 3D</button><p class="hint" style="margin:6px 0 0">Pilih Lantai 1 atau Lantai 2, lalu ketuk lokasinya. Formnya sama dengan peta 2D (bisa dihubungkan ke barcode APAR atau kotak P3K).</p></section>`:""}
   <section><h2>Layout 2D yang dipakai</h2><div id="p3dCal"></div></section>
   <section><h2>Data gedung</h2><p class="hint" style="margin:0 0 6px">Nama, tinggi dan lantai 2 disinkronkan ke semua perangkat.</p><div class="p3d-row"><button class="btn small" id="p3dCopyB">Salin data gedung</button>${cw?`<button class="btn small" id="p3dResetB">Kembalikan awal</button>`:""}</div></section>
  </aside></div>`;
  const $=id=>root.querySelector("#"+id);
  const stage=$("p3dStage"), info=$("p3dInfo"), lbls=$("p3dLbls"), addEl=$("p3dAdd"), loadEl=$("p3dLoad");
  const k={root,mode:0,sel:null,adding:false,draft:{},overlay:null,raf:0,dirty:true,anim:null,disposed:false,sig:"",calSig:"",gSig:"",hide:new Set()};
  K=k;

  // ---- renderer & scene
  const R=new T.WebGLRenderer({antialias:!MOB,powerPreference:"low-power"}); k.R=R;
  R.setPixelRatio(Math.min(window.devicePixelRatio||1,MOB?1.5:2)); R.outputEncoding=T.sRGBEncoding;
  R.shadowMap.enabled=!MOB; R.shadowMap.type=T.PCFSoftShadowMap;
  stage.prepend(R.domElement);
  const scene=new T.Scene(); k.scene=scene;
  const cam=new T.PerspectiveCamera(42,1,1,4000); k.cam=cam;
  const ctl=new T.OrbitControls(cam,R.domElement); k.ctl=ctl;
  ctl.enableDamping=true; ctl.maxPolarAngle=Math.PI*0.48; ctl.minDistance=25; ctl.maxDistance=1400; ctl.screenSpacePanning=false;
  const req=()=>{k.dirty=true}; ctl.addEventListener("change",req);
  scene.add(new T.HemisphereLight(0xffffff,0x8a8a80,0.75));
  const sun=new T.DirectionalLight(0xffffff,0.75); sun.position.set(-250,420,300); sun.castShadow=!MOB;
  Object.assign(sun.shadow.camera,{left:-450,right:450,top:300,bottom:-300,far:1200}); sun.shadow.mapSize.set(2048,2048); scene.add(sun);
  const G={}; const grp=n=>{const g=new T.Group();scene.add(g);G[n]=g;return g}; k.G=G;

  // ---- alas, denah lantai 1, pelat lantai 2
  const pw=(BOX[2]-BOX[0])/S_PX, ph=(BOX[3]-BOX[1])/S_PX, pcx=wx((BOX[0]+BOX[2])/2), pcz=wz((BOX[1]+BOX[3])/2);
  const base=new T.Mesh(new T.PlaneGeometry(2600,2000),new T.MeshStandardMaterial({color:0xd8d8d4,roughness:1}));
  base.rotation.x=-Math.PI/2; base.position.y=-0.3; base.receiveShadow=true; scene.add(base);
  const floorMat=new T.MeshStandardMaterial({color:0xffffff,roughness:1});
  const floor=new T.Mesh(new T.PlaneGeometry(pw,ph),floorMat); floor.rotation.x=-Math.PI/2; floor.position.set(pcx,0,pcz); floor.receiveShadow=true; grp("denah").add(floor);
  const slabMat=new T.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,alphaTest:0.5,side:T.DoubleSide});
  const slab=new T.Mesh(new T.PlaneGeometry(pw,ph),slabMat); slab.rotation.x=-Math.PI/2; slab.position.set(pcx,H1+0.06,pcz); slab.visible=false; scene.add(slab);
  const TW=MOB?2048:4096, TH=Math.round(TW*1212/2048); const cv=document.createElement("canvas"); cv.width=TW; cv.height=TH; const cx2=cv.getContext("2d");
  const slabTex=new T.CanvasTexture(cv); slabTex.encoding=T.sRGBEncoding; slabMat.map=slabTex; k.cv=cv;
  let img2=null;
  const sfx=MOB?"-hp":"", aniso=Math.min(8,R.capabilities.getMaxAnisotropy());
  let pend=2; const done=()=>{ if(--pend<=0&&loadEl.parentNode) loadEl.remove(); req(); };
  new T.TextureLoader().load("3d/denah-lt1"+sfx+".png",tx=>{ if(k.disposed){tx.dispose();return} tx.encoding=T.sRGBEncoding; tx.anisotropy=aniso; floorMat.map=tx; floorMat.needsUpdate=true; done(); },undefined,()=>{ loadEl.textContent="Denah lantai 1 gagal dimuat. Model gedung tetap bisa dipakai."; });
  const im2=new Image(); im2.onload=()=>{ if(k.disposed) return; img2=im2; mask(); slabTex.anisotropy=aniso; done(); }; im2.onerror=done; im2.src="3d/denah-lt2"+sfx+".png";

  // ---- gedung
  const B=GEDUNG.map(([id,n,p,h,l2])=>({id,n0:n,h0:h,l0:!!l2,p,n,h,l2:!!l2})); k.B=B;
  function applyCfg(){ const c=cfgGet().gedung; B.forEach(b=>{ const o=c[b.id]||{}; b.n=o.n||b.n0; b.h=+o.h||b.h0; b.l2=o.l2!=null?!!o.l2:b.l0; }); }
  applyCfg();
  B.forEach((b,i)=>{ const sh=new T.Shape(b.p.map(([x,y])=>new T.Vector2(wx(x),-wz(y))));
    const geo=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}); geo.rotateX(-Math.PI/2);
    b.mat=new T.MeshStandardMaterial({color:0xdedcd4,roughness:0.85,transparent:true,opacity:0.9});
    b.mesh=new T.Mesh(geo,b.mat); b.mesh.castShadow=!MOB; b.mesh.receiveShadow=!MOB; b.mesh.userData={kind:"b",i};
    b.edge=new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0x2a2a28,transparent:true}));
    b.g=new T.Group(); b.g.add(b.mesh,b.edge); grp("gedung").add(b.g);
    b.cx=b.p.reduce((a,q)=>a+q[0],0)/b.p.length; b.cy=b.p.reduce((a,q)=>a+q[1],0)/b.p.length; b.top=new T.Vector3(wx(b.cx),0,wz(b.cy)); });
  const gAt=(x,y)=>B.find(b=>inside(b.p,x,y));
  function mask(){ if(!img2) return; cx2.globalCompositeOperation="source-over"; cx2.clearRect(0,0,TW,TH); cx2.drawImage(img2,0,0,TW,TH);
    cx2.globalCompositeOperation="destination-in"; cx2.beginPath();
    B.filter(b=>b.l2).forEach(b=>{ b.p.forEach(([x,y],i)=>{ const u=(x-BOX[0])/(BOX[2]-BOX[0])*TW, v=(y-BOX[1])/(BOX[3]-BOX[1])*TH; i?cx2.lineTo(u,v):cx2.moveTo(u,v); }); cx2.closePath(); });
    cx2.fill(); slabTex.needsUpdate=true; req(); }
  // air & batas
  AIR.forEach(w=>{ const sh=new T.Shape(w.map(([x,y])=>new T.Vector2(wx(x),-wz(y)))); const g=new T.ShapeGeometry(sh); g.rotateX(-Math.PI/2); const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x4f8fb8,transparent:true,opacity:0.55})); m.position.y=0.15; grp("air").add(m); });
  { const pts=[...BATAS,BATAS[0]].map(([x,y])=>new T.Vector3(wx(x),0.4,wz(y))); const l=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineDashedMaterial({color:0xd32f2f,dashSize:4,gapSize:3})); l.computeLineDistances(); grp("batas").add(l); }

  // ---- titik K3 dari peta 2D
  const gM=grp("titik"); k.M=[]; const pick=[];
  const ringCol={red:0xc62828,amber:0xffb020};
  const geoC={};const gc=(k2,f)=>geoC[k2]||(geoC[k2]=f());
  function marker(t,w,type){ const g=new T.Group(); g.scale.setScalar(1.5); const col=new T.Color(t.warna||"#64748b"); let body;
    if(["apar","apab","thermatic"].includes(type)){ body=new T.Mesh(gc("cyl",()=>new T.CylinderGeometry(1.3,1.3,5,14)),new T.MeshStandardMaterial({color:col,roughness:0.4})); body.position.y=2.5; }
    else if(type==="p3k"){ body=new T.Mesh(gc("box",()=>new T.BoxGeometry(3.6,3.6,3.6)),new T.MeshStandardMaterial({color:col})); body.position.y=4;
      const wm=new T.MeshBasicMaterial({color:0xffffff}); const a=new T.Mesh(gc("cr1",()=>new T.BoxGeometry(3.7,0.8,2.4)),wm), b=new T.Mesh(gc("cr2",()=>new T.BoxGeometry(3.7,2.4,0.8)),wm); a.position.y=b.position.y=4; g.add(a,b);
      const pole=new T.Mesh(gc("pole",()=>new T.CylinderGeometry(0.25,0.25,2.2)),new T.MeshStandardMaterial({color:0x777777})); pole.position.y=1.1; g.add(pole); }
    else if(type==="kumpul"){ body=new T.Mesh(gc("kp",()=>new T.CylinderGeometry(0.35,0.35,12)),new T.MeshStandardMaterial({color:0x555555})); body.position.y=6;
      const sg=new T.Mesh(gc("ks",()=>new T.BoxGeometry(7,5,0.4)),new T.MeshStandardMaterial({color:col})); sg.position.y=12; g.add(sg);
      const pad=new T.Mesh(gc("kd",()=>new T.CircleGeometry(9,32)),new T.MeshBasicMaterial({color:col,transparent:true,opacity:0.25})); pad.rotation.x=-Math.PI/2; pad.position.y=0.3; g.add(pad); }
    else { body=new T.Mesh(gc("pin",()=>new T.SphereGeometry(1.7,16,12)),new T.MeshStandardMaterial({color:col,roughness:0.4})); body.position.y=5.2;
      const pole=new T.Mesh(gc("pp",()=>new T.CylinderGeometry(0.3,0.3,4)),new T.MeshStandardMaterial({color:col})); pole.position.y=2; g.add(pole); }
    body.castShadow=!MOB; g.add(body);
    if(w&&ringCol[w.c]){ const ring=new T.Mesh(gc("ring",()=>new T.RingGeometry(2.4,3.4,28)),new T.MeshBasicMaterial({color:ringCol[w.c],side:T.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.y=0.35; g.add(ring); }
    return g; }
  function buildMarkers(){
    const s=st(), cfg=cfgGet(), list=petaU2(), types=new Map(((call("ptTypes"))||[]).map(t=>[t.key,t]));
    gM.children.slice().forEach(c=>{ gM.remove(c); c.traverse(o=>{ if(o.material&&o.material.dispose) o.material.dispose(); }); });
    k.M=[]; pick.length=0;
    list.forEach(m=>{ const c=calOf(m,cfg,list,k.draft); if(!c.lt) return;
      (m.markers||[]).forEach(mk=>{ if(typeof mk.x!=="number") return; const [x,y]=toSheet(m,c,mk.x,mk.y); const t=types.get(mk.type)||{key:mk.type,nama:mk.type,warna:"#64748b"}; const w=call("ptWarn",mk);
        const g=marker(t,w,mk.type); g.position.set(wx(x),c.lt===2?H1+0.1:0,wz(y)); gM.add(g);
        const rec={m,mk,t,w,lt:c.lt,x,y,g}; const idx=k.M.push(rec)-1; g.traverse(o=>{ if(o.isMesh){ o.userData={kind:"m",i:idx}; pick.push(o); } }); }); });
    visMarkers(); stat(); renderLayers(); req();
  }
  function visMarkers(){ k.M.forEach(r=>{ r.g.visible=!k.hide.has(r.mk.type)&&(k.mode===0||r.lt===k.mode); }); req(); }
  function stat(){ const n=k.M.length, w=k.M.filter(r=>r.w).length, el=$("p3dStat"); if(el) el.textContent=n?`${n} titik dari layout 2D${w?` · ${w} perlu perhatian`:""}`:"Belum ada titik. Tandai sarana K3 di Peta K3 › Layout sarana K3, atau taruh titik di sini."; }

  // ---- mode lantai
  const op=$("p3dOp");
  function applyMode(){ const o=+op.value;
    B.forEach(b=>{ let h=b.h,a=o,gh=false; if(k.mode===1){a=0.12;gh=true} else if(k.mode===2){ if(b.l2){h=H1;a=1} else {a=0.12;gh=true} }
      b.g.scale.y=h; b.mat.opacity=a; b.mat.depthWrite=!gh&&a>0.6; b.mesh.castShadow=!gh&&!MOB; b.edge.material.opacity=gh?0.35:1; b.visH=h; b.ghost=gh; });
    slab.visible=k.mode===2; root.querySelectorAll("#p3dFloors button").forEach(x=>x.classList.toggle("on",+x.dataset.f===k.mode));
    if(k.overlay) placeOverlay(); visMarkers(); addText(); req(); }
  $("p3dFloors").addEventListener("click",ev=>{ const f=ev.target.dataset&&ev.target.dataset.f; if(f==null) return; k.mode=+f; applyMode(); });
  op.addEventListener("input",()=>{ $("p3dOpv").textContent=Math.round(op.value*100)+"%"; applyMode(); });

  // ---- lapisan
  let showLbl=true;
  function renderLayers(){ const types=(call("ptTypes"))||[]; const used=new Set(k.M.map(r=>r.mk.type)); const cnt=t=>k.M.filter(r=>r.mk.type===t).length;
    const fixed=[["gedung","Gedung","#dedcd4"],["label","Label gedung","#ffe600"],["denah","Denah lantai 1","#ffffff"],["batas","Batas lahan","#d32f2f"]];
    const sig=types.map(t=>t.key+cnt(t.key)).join()+[...k.hide].join(); if(sig===k.lySig) return; k.lySig=sig;
    $("p3dLy").innerHTML=fixed.map(([kk,n,c])=>`<label><input type="checkbox" data-ly="${kk}" ${(kk==="label"?showLbl:G[kk].visible)?"checked":""}><span class="p3d-sw" style="background:${c};border-radius:2px"></span>${n}</label>`).join("")+
      types.filter(t=>used.has(t.key)).map(t=>`<label><input type="checkbox" data-lt="${e(t.key)}" ${k.hide.has(t.key)?"":"checked"}><span class="p3d-sw" style="background:${e(t.warna)}"></span>${e(t.nama)} (${cnt(t.key)})</label>`).join(""); }
  $("p3dLy").addEventListener("change",ev=>{ const t=ev.target; if(t.dataset.ly){ if(t.dataset.ly==="label"){ showLbl=t.checked; lbls.style.display=showLbl?"":"none"; } else G[t.dataset.ly].visible=t.checked; req(); }
    else if(t.dataset.lt){ if(t.checked) k.hide.delete(t.dataset.lt); else k.hide.add(t.dataset.lt); visMarkers(); } });

  // ---- label gedung
  let lbEls=[]; function renderLabels(){ lbls.innerHTML=B.map((b,i)=>`<div class="p3d-lb${k.sel&&k.sel.kind==="b"&&k.sel.i===i?" on":""}">${e(b.n)}</div>`).join(""); lbEls=[...lbls.children]; req(); }
  renderLabels(); const ordBase=B.map((b,i)=>i).sort((a,c)=>luas(B[c].p)-luas(B[a].p));

  // ---- detail
  const fmt=d=>call("fmt",d)||d;
  function select(kind,i){ B.forEach(b=>b.mat.color.set(0xdedcd4)); k.sel={kind,i};
    if(kind==="b"){ const b=B[i]; b.mat.color.set(0xffe600); const xs=b.p.map(p=>p[0]),ys=b.p.map(p=>p[1]);
      const inM=k.M.filter(r=>inside(b.p,r.x,r.y)); const by=lt=>{ const m=new Map(); inM.filter(r=>r.lt===lt).forEach(r=>m.set(r.t.nama,(m.get(r.t.nama)||0)+1)); return [...m].map(([n,c])=>c+" "+n).join(", ")||"–"; };
      info.innerHTML=`<b class="t">${e(b.n)}</b><dl><dt>Ukuran luar</dt><dd>±${Math.round((Math.max(...xs)-Math.min(...xs))/S_PX)} × ${Math.round((Math.max(...ys)-Math.min(...ys))/S_PX)} m</dd><dt>Luas tapak</dt><dd>±${Math.round(luas(b.p)).toLocaleString("id-ID")} m²</dd><dt>Tinggi</dt><dd>${b.h} m</dd><dt>Lantai 2</dt><dd>${b.l2?"Ada":"Tidak ada"}</dd><dt>Sarana lt 1</dt><dd>${e(by(1))}</dd>${b.l2?`<dt>Sarana lt 2</dt><dd>${e(by(2))}</dd>`:""}</dl>
      ${st().canWrite?`<form class="p3d-ed" id="p3dEd"><label class="p3d-f">Nama gedung<input type="text" name="n" maxlength="60"></label><label class="p3d-f">Tinggi (m)<input type="number" name="h" min="2" max="40" step="0.5"></label><label class="p3d-ck"><input type="checkbox" name="l2"> Ada lantai 2 / loteng</label><button class="btn primary" type="submit">Simpan</button></form>`:""}`;
      const f=root.querySelector("#p3dEd"); if(f){ f.n.value=b.n; f.h.value=b.h; f.l2.checked=b.l2;
        f.addEventListener("submit",async ev=>{ ev.preventDefault(); const c=cfgGet(); const n=f.n.value.trim()||b.n0, h=parseFloat(f.h.value), l2=f.l2.checked;
          const o={}; if(n!==b.n0) o.n=n; if(h>=2&&h<=40&&h!==b.h0) o.h=h; if(l2!==b.l0) o.l2=l2; if(Object.keys(o).length) c.gedung[b.id]=o; else delete c.gedung[b.id];
          if(await cfgSave(c)){ msg("Data gedung disimpan."); b.n=n; if(h>=2&&h<=40) b.h=h; const ch=b.l2!==l2; b.l2=l2; if(ch) mask(); applyMode(); renderLabels(); select("b",i); } }); }
    } else { const r=k.M[i]; if(!r){ info.textContent="Titik tidak ditemukan."; return; } const mk=r.mk, gd=gAt(r.x,r.y), ap=call("ptApar",mk), bx=mk.type==="p3k"&&mk.kotak&&st().kotak?st().kotak.get(mk.kotak):null;
      const row=(l,v)=>v?`<dt>${l}</dt><dd>${v}</dd>`:"";
      let extra=""; if(ap){ const lp=call("apLast",ap); extra=row("Barcode",e(ap.bc))+row("Isi",e([ap.bahan,ap.kap,ap.sat].filter(Boolean).join(" ")))+row("Penempatan",e(ap.penempatan))+row("Periksa terakhir",lp?e(fmt(lp.tgl)):"belum pernah"); }
      if(bx){ extra+=row("Bagian",e([bx.bagian,bx.penempatan].filter(Boolean).join(" · "))); }
      info.innerHTML=`<b class="t">${e(call("ptTitle",mk)||r.t.nama)}</b><span class="muted">${e(r.t.nama)}</span>${r.w?`<p class="chip ${e(r.w.c)}" style="margin:8px 0 0;display:inline-block">${e(r.w.t)}</p>`:""}
       <dl>${row("Lantai",r.lt)}${row("Gedung",e(gd?gd.n:"Area luar gedung"))}${row("Kode",e(mk.kode))}${row("Area",e(mk.area))}${row("Spesifikasi",e(mk.spes))}${extra}${row("Layout 2D",e(r.m.nama))}</dl>
       <div class="p3d-row" style="margin-top:10px">${ap&&st().canWrite?`<button class="btn small primary" data-apcek="${e(mk.apar)}">Periksa APAR</button><button class="btn small" data-apopen="${e(mk.apar)}">Data APAR</button>`:""}${bx?`<button class="btn small primary" data-gobox="${e(bx.kode)}">Buka kotak ${e(bx.kode)}</button>`:""}<button class="btn small" data-p3d2d="${i}">Lihat di peta 2D</button></div>`; }
    renderLabels(); req(); }
  info.addEventListener("click",ev=>{ const b=ev.target.closest&&ev.target.closest("[data-p3d2d]"); if(!b) return; const r=k.M[+b.dataset.p3d2d]; if(!r) return; const s=st(); if(s.pt){ s.pt.id=r.m._id; s.pt.sel=r.mk.id; s.pt.z=0; } const go=app("go"); if(go) go("peta"); });

  // ---- tambah titik
  const addBtn=root.querySelector("#p3dAddBtn");
  function addText(){ if(k.calib&&k.calib.b.length<k.calib.a.length) return; if(!k.adding){ addEl.classList.remove("on"); return; } addEl.classList.add("on"); addEl.textContent=k.mode===2?"Ketuk pelat lantai 2 untuk menaruh titik":"Ketuk lantai 1 untuk menaruh titik"; }
  if(addBtn) addBtn.addEventListener("click",()=>{ k.adding=!k.adding; if(k.adding&&k.mode===0){ k.mode=1; applyMode(); } addBtn.classList.toggle("primary",k.adding); addBtn.textContent=k.adding?"Batal":"Taruh titik di 3D"; addText(); });
  function tryAdd(pt){ const x=pt.x*S_PX+CX, y=pt.z*S_PX+CY, lt=k.mode===2?2:1;
    if(lt===2){ const b=gAt(x,y); if(!b||!b.l2){ addEl.textContent="Di titik itu tidak ada lantai 2. Ketuk di area pelat."; return; } }
    const cfg=cfgGet(), list=petaU2(); const m=list.find(mm=>calOf(mm,cfg,list,k.draft).lt===lt);
    if(!m){ msg(`Belum ada layout 2D untuk Lantai ${lt}. Atur di bagian "Layout 2D yang dipakai".`); return; }
    const [fx,fy]=fromSheet(m,calOf(m,cfg,list,k.draft),x,y); if(fx<0||fx>1||fy<0||fy>1){ msg("Lokasi itu di luar gambar layout "+(m.nama||"")+"."); return; }
    const dlg=app("dlgPtMarker"); if(!dlg){ msg("Form titik tidak tersedia."); return; }
    k.adding=false; if(addBtn){ addBtn.classList.remove("primary"); addBtn.textContent="Taruh titik di 3D"; } addText();
    dlg(m,null,{x:fx,y:fy}); }

  // ---- kalibrasi layout 2D
  const calEl=$("p3dCal");
  function renderCal(force){ const cfg=cfgGet(), list=petaU2(); const sig=JSON.stringify([list.map(m=>[m._id,m.nama,m.w,m.h]),cfg.layout]); if(!force&&sig===k.calSig) return; k.calSig=sig;
    if(!list.length){ calEl.innerHTML=`<p class="hint" style="margin:0">Belum ada layout 2D untuk Unit 2. Unggah gambar layout di Peta K3 › Layout sarana K3, lalu kembali ke sini.</p>`; return; }
    const cw=st().canWrite;
    calEl.innerHTML=list.map(m=>{ const c=calOf(m,cfg,list,k.draft); return `<form class="p3d-cal" data-cal="${e(m._id)}"><b>${e(m.nama||"Layout")}</b>
      <label class="p3d-f">Dipakai untuk<select name="lt" ${cw?"":"disabled"}><option value="0" ${c.lt===0?"selected":""}>Tidak dipakai</option><option value="1" ${c.lt===1?"selected":""}>Lantai 1</option><option value="2" ${c.lt===2?"selected":""}>Lantai 2</option></select></label>
      ${cw?`<div class="p3d-row"><button type="button" class="btn small" data-calib="${e(m._id)}">📍 Cocokkan dengan 2 titik</button>${c.sim?`<button type="button" class="btn small" data-calclr="${e(m._id)}">Hapus pencocokan</button>`:""}</div>
      ${c.sim?`<div class="p3d-sim">Sudah dicocokkan dengan 2 titik · skala ${(Math.hypot(c.sim.ar,c.sim.ai)*100).toFixed(1)}% · putar ${(Math.atan2(c.sim.ai,c.sim.ar)*180/Math.PI).toFixed(1)}°${k.draft[m._id]?" · <b>belum disimpan</b>":""}</div>`:""}
      <details ${c.sim?"hidden":""}><summary class="muted" style="cursor:pointer;font-size:13px">Cocokkan posisi manual (geser & skala)</summary><div class="p3d-g2" style="margin-top:8px"><label class="p3d-f">Geser X (m)<input type="number" name="ox" step="0.5" value="${c.ox}"></label><label class="p3d-f">Geser Y (m)<input type="number" name="oy" step="0.5" value="${c.oy}"></label><label class="p3d-f">Skala %<input type="number" name="sc" step="0.2" min="50" max="200" value="${c.sc}"></label></div>
      <p class="hint" style="margin:4px 0 0">Geser X menggeser ke arah Utara, Geser Y ke arah Timur.</p></details>
      <label class="p3d-ck" style="margin-top:6px"><input type="checkbox" name="ov" ${k.overlay&&k.overlay.id===m._id?"checked":""}> Tampilkan gambar layout ini di 3D (untuk mengecek)</label>
      <div class="p3d-row"><button class="btn small primary" type="submit">Simpan</button></div>`:""}</form>`; }).join(""); }
  function readCal(f){ const id=f.dataset.cal, prev=k.draft[id]||cfgGet().layout[id]||{}; return {lt:+f.lt.value||0,ox:f.ox?+f.ox.value||0:0,oy:f.oy?+f.oy.value||0:0,sc:f.sc?Math.min(200,Math.max(50,+f.sc.value||100)):100,sim:prev.sim||null}; }
  calEl.addEventListener("input",ev=>{ const f=ev.target.closest("form[data-cal]"); if(!f) return; const id=f.dataset.cal; k.draft[id]=readCal(f); if(f.ov&&f.ov.checked) showOverlay(id); else if(k.overlay&&k.overlay.id===id) hideOverlay(); buildMarkers(); });
  calEl.addEventListener("change",ev=>{ const f=ev.target.closest("form[data-cal]"); if(!f) return; if(ev.target.name==="ov"){ if(ev.target.checked){ calEl.querySelectorAll("input[name=ov]").forEach(x=>{ if(x!==ev.target) x.checked=false; }); k.draft[f.dataset.cal]=readCal(f); showOverlay(f.dataset.cal); } else hideOverlay(); } });
  calEl.addEventListener("submit",async ev=>{ ev.preventDefault(); const f=ev.target, id=f.dataset.cal, c=cfgGet(); c.layout[id]=readCal(f); if(await cfgSave(c)){ delete k.draft[id]; msg("Pengaturan layout disimpan."); renderCal(true); } });
  calEl.addEventListener("click",ev=>{ const a=ev.target.closest("[data-calib]"), z=ev.target.closest("[data-calclr]");
    if(a) startCalib(a.dataset.calib); else if(z){ const f=calEl.querySelector(`form[data-cal="${z.dataset.calclr}"]`); const d=readCal(f); d.sim=null; k.draft[z.dataset.calclr]=d; buildMarkers(); if(k.overlay) placeOverlay(); renderCal(true); msg("Pencocokan dihapus. Klik Simpan untuk menyimpan."); } });
  function showOverlay(id){ const m=petaU2().find(x=>x._id===id); if(!m) return; if(!k.overlay||k.overlay.id!==id){ hideOverlay();
      const tex=new T.Texture(); const im=new Image(); im.onload=()=>{ if(k.disposed) return; tex.image=im; tex.encoding=T.sRGBEncoding; tex.needsUpdate=true; req(); }; im.src=m.img;
      const mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,transparent:true,opacity:0.55,depthWrite:false,side:T.DoubleSide})); mesh.rotation.x=-Math.PI/2; mesh.renderOrder=5; scene.add(mesh); k.overlay={id,mesh,m}; }
    placeOverlay(); }
  function placeOverlay(){ const o=k.overlay; if(!o) return; const cfg=cfgGet(), list=petaU2(), c=calOf(o.m,cfg,list,k.draft); const p0=toSheet(o.m,c,0,0), px=toSheet(o.m,c,1,0), py=toSheet(o.m,c,0,1), pc=toSheet(o.m,c,.5,.5);
    o.mesh.scale.set(Math.hypot(px[0]-p0[0],px[1]-p0[1])/S_PX,Math.hypot(py[0]-p0[0],py[1]-p0[1])/S_PX,1); o.mesh.rotation.set(-Math.PI/2,0,-Math.atan2(px[1]-p0[1],px[0]-p0[0])); o.mesh.position.set(wx(pc[0]),c.lt===2?H1+0.3:0.25,wz(pc[1])); req(); }
  // ---- pencocokan 2 titik: ketuk titik di gambar 2D, lalu titik yang sama di denah 3D (2 kali)
  const calMk=[]; function calMarkClear(){ calMk.forEach(o=>{ scene.remove(o); o.geometry.dispose(); o.material.dispose(); }); calMk.length=0; req(); }
  function calMark(x,y,lt){ const o=new T.Mesh(new T.CylinderGeometry(2.2,2.2,14,16),new T.MeshBasicMaterial({color:0xc62828})); o.position.set(wx(x),(lt===2?H1:0)+7,wz(y)); scene.add(o); calMk.push(o); req(); }
  function startCalib(id){ const m=petaU2().find(x=>x._id===id); if(!m) return; const f=calEl.querySelector(`form[data-cal="${id}"]`); let lt=f?+f.lt.value||0:0; if(!lt){ lt=1; if(f) f.lt.value="1"; }
    k.adding=false; calMarkClear(); k.calib={id,m,lt,a:[],b:[]}; if(k.overlay) hideOverlay(); k.mode=lt; applyMode(); const asp=stage.clientWidth/Math.max(1,stage.clientHeight), t21=Math.tan(21*Math.PI/180), dist=Math.max(pw*0.53/(t21*asp),ph*0.53/t21);
    fly(new T.Vector3(pcx,dist,pcz+1),new T.Vector3(pcx,0,pcz)); calPick2d(); }
  function calStop(t){ k.calib=null; const p=stage.querySelector(".p3d-pick"); if(p) p.remove(); addText(); if(t) msg(t); }
  function calPick2d(){ const C=k.calib, n=C.a.length+1; const old=stage.querySelector(".p3d-pick"); if(old) old.remove();
    const d=document.createElement("div"); d.className="p3d-pick"; d.innerHTML=`<div class="bar"><span>Titik ${n} dari 2 · ketuk lokasi yang mudah dikenali di gambar 2D (mis. sudut gedung/pagar)${n===2?" – usahakan jauh dari titik 1":""}</span><button type="button" class="btn small">Batal</button></div><div class="im"><img alt="Layout 2D" src="${e(C.m.img)}"></div>`;
    stage.appendChild(d); const im=d.querySelector("img"), box=d.querySelector(".im");
    const place=()=>{ box.querySelectorAll(".p3d-dot").forEach(x=>x.remove()); const r=box.getBoundingClientRect(), nw=im.naturalWidth||1, nh=im.naturalHeight||1, s=Math.min(r.width/nw,r.height/nh), ox=(r.width-nw*s)/2, oy=(r.height-nh*s)/2;
      C.a.forEach((q,i)=>{ const dot=document.createElement("div"); dot.className="p3d-dot"; dot.textContent=i+1; dot.style.left=(ox+q[0]*nw*s)+"px"; dot.style.top=(oy+q[1]*nh*s)+"px"; box.appendChild(dot); }); return {r,nw,nh,s,ox,oy}; };
    im.onload=place; if(im.complete) place();
    d.querySelector(".bar button").addEventListener("click",()=>calStop("Pencocokan dibatalkan."));
    box.addEventListener("click",ev=>{ const g=place(), fx=(ev.clientX-g.r.left-g.ox)/(g.nw*g.s), fy=(ev.clientY-g.r.top-g.oy)/(g.nh*g.s); if(fx<0||fx>1||fy<0||fy>1) return;
      C.a.push([fx,fy]); d.remove(); addEl.classList.add("on"); addEl.textContent=`Titik ${C.a.length}: ketuk lokasi yang sama pada denah ${C.lt===2?"lantai 2":"lantai 1"} di 3D`; }); }
  function calPick3d(pt){ const C=k.calib, x=pt.x*S_PX+CX, y=pt.z*S_PX+CY; C.b.push([x,y]); calMark(x,y,C.lt);
    if(C.b.length<2){ calPick2d(); return; }
    const m=C.m, z=q=>[q[0]*(m.w||1),q[1]*(m.h||1)], [u1,v1]=z(C.a[0]), [u2,v2]=z(C.a[1]), [X1,Y1]=C.b[0], [X2,Y2]=C.b[1];
    const du=u2-u1, dv=v2-v1, dd=du*du+dv*dv; if(dd<1||Math.hypot(X2-X1,Y2-Y1)<5){ calMarkClear(); calStop("Kedua titik terlalu berdekatan. Ulangi dengan dua titik yang berjauhan."); return; }
    const dX=X2-X1, dY=Y2-Y1, ar=(dX*du+dY*dv)/dd, ai=(dY*du-dX*dv)/dd, br=X1-(ar*u1-ai*v1), bi=Y1-(ai*u1+ar*v1);
    const f=calEl.querySelector(`form[data-cal="${C.id}"]`), base=f?readCal(f):calOf(m,cfgGet(),petaU2(),k.draft); k.draft[C.id]=Object.assign({},base,{lt:C.lt,sim:{ar,ai,br,bi}});
    const id=C.id; calStop(); buildMarkers(); renderCal(true); showOverlay(id); const cb=calEl.querySelector(`form[data-cal="${id}"] input[name=ov]`); if(cb) cb.checked=true;
    setTimeout(()=>calMarkClear(),4000); msg("Titik sudah dicocokkan. Periksa posisinya, lalu klik Simpan pada layout tersebut."); }
  function hideOverlay(){ const o=k.overlay; if(!o) return; scene.remove(o.mesh); o.mesh.geometry.dispose(); if(o.mesh.material.map) o.mesh.material.map.dispose(); o.mesh.material.dispose(); k.overlay=null; req(); }

  // ---- data gedung
  const copyTxt=async(btn,txt)=>{ const l=btn.textContent; try{ await navigator.clipboard.writeText(txt); btn.textContent="Tersalin ✓"; }catch(er){ btn.textContent="Gagal menyalin"; } setTimeout(()=>btn.textContent=l,1500); };
  $("p3dCopyB").addEventListener("click",ev=>copyTxt(ev.target,B.map(b=>[b.id,b.n,b.h+" m",b.l2?"ada lantai 2":"",Math.round(luas(b.p))+" m2"].join("\t")).join("\n")));
  const rb=root.querySelector("#p3dResetB"); let armed=false;
  if(rb) rb.addEventListener("click",async()=>{ if(!armed){ armed=true; rb.textContent="Yakin? Klik lagi"; setTimeout(()=>{ armed=false; rb.textContent="Kembalikan awal"; },3000); return; }
    armed=false; rb.textContent="Kembalikan awal"; const c=cfgGet(); c.gedung={}; if(await cfgSave(c)){ applyCfg(); mask(); applyMode(); renderLabels(); msg("Nama & tinggi gedung dikembalikan."); } });

  // ---- klik / ketuk
  const ray=new T.Raycaster(), mv=new T.Vector2(); let down=null;
  R.domElement.addEventListener("pointerdown",ev=>{ down=[ev.clientX,ev.clientY]; });
  R.domElement.addEventListener("pointerup",ev=>{ if(!down||Math.hypot(ev.clientX-down[0],ev.clientY-down[1])>6) return; down=null;
    const r=R.domElement.getBoundingClientRect(); mv.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1); ray.setFromCamera(mv,cam);
    if(k.calib&&k.calib.b.length<k.calib.a.length){ const h=ray.intersectObjects(k.calib.lt===2?[slab]:[floor,base])[0]; if(h) calPick3d(h.point); return; }
    if(k.adding){ const h=ray.intersectObjects(k.mode===2?[slab]:[floor,base])[0]; if(h) tryAdd(h.point); return; }
    const vm=pick.filter(o=>{ let p=o; while(p){ if(!p.visible) return false; p=p.parent; } return true; });
    let h=ray.intersectObjects(vm)[0]; if(!h&&G.gedung.visible) h=ray.intersectObjects(B.filter(b=>!b.ghost).map(b=>b.mesh))[0]||ray.intersectObjects(B.map(b=>b.mesh))[0];
    if(h) select(h.object.userData.kind,h.object.userData.i); });

  // ---- kamera
  const V={iso:[new T.Vector3(60,360,470),new T.Vector3(60,0,20)],top:[new T.Vector3(30,560,1),new T.Vector3(30,0,0)],gate:[new T.Vector3(wx(1950),70,wz(1330)),new T.Vector3(wx(1500),0,wz(800))]};
  const fit=v=>{ const[p,t]=V[v]; const a=stage.clientWidth/Math.max(1,stage.clientHeight), f=Math.max(1,1.2/a); return [t.clone().add(p.clone().sub(t).multiplyScalar(f)),t.clone()]; };
  function fly(pos,tgt){ const p0=cam.position.clone(),t0=ctl.target.clone(),s0=performance.now(),dur=matchMedia("(prefers-reduced-motion: reduce)").matches?1:650;
    k.anim=now=>{ const q=Math.min(1,(now-s0)/dur),ee=q<.5?2*q*q:1-(-2*q+2)**2/2; cam.position.lerpVectors(p0,pos,ee); ctl.target.lerpVectors(t0,tgt,ee); if(q>=1) k.anim=null; }; req(); }
  $("p3dViews").addEventListener("click",ev=>{ const v=ev.target.dataset&&ev.target.dataset.v; if(v) fly(...fit(v)); });

  // ---- tema & ukuran
  const isDark=()=>{ const t=document.documentElement.dataset.theme; return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches; };
  const setBg=()=>{ scene.background=new T.Color(isDark()?0x1b1f3a:0xeef0f5); base.material.color.set(isDark()?0x2c3256:0xd8d8d4); req(); }; setBg();
  k.mo=new MutationObserver(setBg); k.mo.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  const resize=()=>{ const w=stage.clientWidth,h=stage.clientHeight; if(!w||!h) return; R.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); req(); };
  k.ro=new ResizeObserver(resize); k.ro.observe(stage); resize();
  { const[p,t]=fit("iso"); cam.position.copy(p); ctl.target.copy(t); }

  // ---- kompas & loop (gambar ulang hanya bila ada perubahan)
  const needle=$("p3dNeedle"); needle.innerHTML='<svg viewBox="0 0 46 46" width="100%" height="100%"><polygon points="23,2 28,23 23,20 18,23" fill="#c62828"/><polygon points="23,44 28,23 23,26 18,23" fill="currentColor" opacity=".5"/></svg>';
  const v3=new T.Vector3();
  function frame(now){ if(k.disposed) return; k.raf=requestAnimationFrame(frame); if(document.hidden) return;
    if(k.anim){ k.anim(now); k.dirty=true; } if(ctl.update()) k.dirty=true; if(!k.dirty) return; k.dirty=false;
    const az=Math.atan2(cam.position.x-ctl.target.x,cam.position.z-ctl.target.z); needle.style.transform=`rotate(${Math.atan2(Math.cos(az),-Math.sin(az))}rad)`;
    R.render(scene,cam);
    if(showLbl){ const w=stage.clientWidth,h=stage.clientHeight,dist=cam.position.distanceTo(ctl.target),boxes=[];
      const ord=k.sel&&k.sel.kind==="b"?[k.sel.i,...ordBase.filter(i=>i!==k.sel.i)]:ordBase;
      ord.forEach(i=>{ const b=B[i],el=lbEls[i]; if(!el) return; v3.copy(b.top); v3.y=(b.visH||b.h)+1; v3.project(cam); const on=k.sel&&k.sel.kind==="b"&&k.sel.i===i;
        if(v3.z>1||(b.h<7&&dist>330&&!on)||!G.gedung.visible){ el.style.display="none"; return; }
        const x=(v3.x+1)/2*w,y=(1-v3.y)/2*h; if(el.offsetWidth) el._w=el.offsetWidth; const bw=el._w||80, rr=[x-bw/2-2,y-22,x+bw/2+2,y];
        if(!on&&boxes.some(q=>rr[0]<q[2]&&rr[2]>q[0]&&rr[1]<q[3]&&rr[3]>q[1])){ el.style.display="none"; return; }
        boxes.push(rr); el.style.display=""; el.style.left=x+"px"; el.style.top=y+"px"; }); } }
  k.raf=requestAnimationFrame(frame);

  // ---- pembaruan dari data aplikasi (dipanggil tiap kali aplikasi render ulang)
  k.update=()=>{ const cfg=cfgGet(), list=petaU2();
    const gs=JSON.stringify(cfg.gedung); if(gs!==k.gSig){ k.gSig=gs; const l2b=B.map(b=>b.l2).join(); applyCfg(); if(B.map(b=>b.l2).join()!==l2b) mask(); applyMode(); renderLabels(); }
    const sig=JSON.stringify([cfg.layout,list.map(m=>[m._id,m.w,m.h,(m.markers||[]).map(x=>[x.id,x.type,x.x,x.y,x.apar,x.kotak,x.nama,x.kode,x.tglExp,(call("ptWarn",x)||{}).t])])]);
    if(sig!==k.sig){ k.sig=sig; buildMarkers(); if(k.sel&&k.sel.kind==="m") info.textContent="Data titik diperbarui. Klik titik lagi untuk melihat detail."; }
    renderCal(false); };
  applyMode(); k.update();
}

function dispose(){ const k=K; if(!k) return; K=null; k.disposed=true; cancelAnimationFrame(k.raf);
  try{ k.ro&&k.ro.disconnect(); k.mo&&k.mo.disconnect(); k.ctl&&k.ctl.dispose(); }catch(er){}
  try{ k.scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[]; ms.forEach(m=>{ if(m.map) m.map.dispose(); m.dispose(); }); }); }catch(er){}
  try{ k.R.dispose(); k.R.forceContextLoss(); if(k.R.domElement.parentNode) k.R.domElement.remove(); }catch(er){}
  if(k.cv){ k.cv.width=k.cv.height=1; } }

window.K3D={ mount, dispose, update(){ if(K&&K.update) K.update(); }, active(){ return !!K&&document.body.contains(K.root); }, _k(){ return K; } };
})();
