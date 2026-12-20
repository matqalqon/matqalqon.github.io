import fs from 'fs';
import * as THREE from '../../node_modules/three/build/three.module.js';
import { GLTFLoader } from '../../node_modules/three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../../node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
const SRC=(process.argv[2]||'/tmp/human-body').replace(/\/?$/,'/');
const s=fs.readFileSync(SRC+'data/anatomia.js','utf8'); const D=JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1));
const EN={}; D.parts.forEach(p=>EN[p.id]=p.en);
const idx={}; fs.mkdirSync('raw',{recursive:true});
await MeshoptDecoder.ready;
for (const f of ['esq','mus','ner','dig','car','res','uri','rep','end','lin','teg']) {
  const js=fs.readFileSync(SRC+'models/'+f+'.js','utf8'); const b64=js.slice(js.indexOf("='")+2, js.lastIndexOf("'"));
  const buf=Buffer.from(b64,'base64'); const ab=buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length);
  const L=new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
  const g=await new Promise((r,j)=>L.parse(ab,'',r,j));
  g.scene.updateMatrixWorld(true);
  g.scene.traverse(o=>{ if(!o.isMesh) return;
    let n=o.name; let p=o; while(p && !EN[p.name]) p=p.parent; if(p) n=p.name;
    const src=o.geometry.attributes.position; const P=new Float32Array(src.count*3); const v=new THREE.Vector3();
    for(let i=0;i<src.count;i++){v.fromBufferAttribute(src,i).applyMatrix4(o.matrixWorld);P[3*i]=v.x;P[3*i+1]=v.y;P[3*i+2]=v.z;}
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(P,3)); geo.setIndex(o.geometry.index); const pos=geo.attributes.position;
    const I=new Uint32Array(geo.index.array);
    fs.writeFileSync('raw/'+n+'.bin', Buffer.concat([Buffer.from(new Uint32Array([pos.count,I.length]).buffer),Buffer.from(P.buffer),Buffer.from(I.buffer)]));
    geo.computeBoundingBox(); const b=geo.boundingBox;
    idx[n]={en:EN[n],f,min:b.min.toArray().map(x=>+x.toFixed(4)),max:b.max.toArray().map(x=>+x.toFixed(4)),tris:I.length/3};
  });
}
fs.writeFileSync('boxes.json',JSON.stringify(idx,null,0)); console.log(Object.keys(idx).length);
