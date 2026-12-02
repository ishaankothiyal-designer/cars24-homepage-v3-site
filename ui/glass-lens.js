/* Glassy UI lens optics adapted for the existing DOM components.
 * Copyright (c) 2026 Glassy UI contributors. MIT; see ../GLASSYUI-LICENSE.
 * Source: github.com/alexburlis/glassyui, lib/refraction-map.ts and use-refraction-filter.tsx.
 * Frost mixes a configurable share of softened backdrop into the clear source before refraction.
 */
const NS='http://www.w3.org/2000/svg';
const cache=new Map();
let definitions,sequence=0;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

function slabOffset(s,bevel,thickness,ior){
 const u=s/bevel,v=1-Math.max(u,.002),v4=v**4;
 const rise=u<1?(1-v4)**.25:1;
 const steepness=u<1?v**3*Math.max(1-v4,1e-6)**-.75:0;
 const slope=Math.min(.7*thickness/bevel*steepness,12);
 const height=thickness*(.3+.7*rise),tilt=Math.hypot(slope,1);
 const sin=slope/tilt,cos=1/tilt,eta=1/ior;
 const bend=eta*cos-Math.sqrt(Math.max(1-eta*eta*sin*sin,0));
 const along=bend*sin,down=Math.max(eta-bend*cos,.05);
 const sinOut=ior*Math.abs(along),cosOut=Math.sqrt(Math.max(1-sinOut*sinOut,0));
 return -(along*height/down+ior*along/Math.max(sinOut,1)*8/Math.max(cosOut,.1));
}

export function lensProfile(bevel,thickness=22,ior=1.5,depth=1){
 const cap=.7*bevel,step=bevel/512,offsets=new Float32Array(513);
 for(let i=0;i<512;i++)offsets[i]=cap*Math.tanh(depth*slabOffset(i*step,bevel,thickness,ior)/cap);
 // Keep the sample order monotonic: a thick rim compresses the view, never folds it.
 for(let i=511;i>=0;i--)offsets[i]=Math.min(offsets[i],offsets[i+1]+.75*step);
 return {offsets,reach:Math.max(...offsets,.01)};
}

function lensMap(width,height,radius){
 const bevel=Math.min(16,Math.min(width,height)*.28),{offsets,reach}=lensProfile(bevel);
 const ratio=Math.min(devicePixelRatio||1,2),w=Math.round(width*ratio),h=Math.round(height*ratio);
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(w,h),data=pixels.data;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=(i+.5)*width/w-width/2,y=(j+.5)*height/h-height/2;
  const qx=Math.abs(x)-(width/2-radius),qy=Math.abs(y)-(height/2-radius);
  let distance,nx,ny;
  if(qx>0&&qy>0){const len=Math.hypot(qx,qy);distance=len-radius;nx=Math.sign(x)*qx/len;ny=Math.sign(y)*qy/len;}
  else if(qx>qy){distance=qx-radius;nx=Math.sign(x);ny=0;}
  else{distance=qy-radius;nx=0;ny=Math.sign(y);}
  const inset=Math.max(-distance,0),position=clamp(inset/bevel*512,0,512),lo=Math.min(511,Math.floor(position)),fraction=position-lo;
  const offset=inset<bevel?offsets[lo]*(1-fraction)+offsets[lo+1]*fraction:0;
  const k=(j*w+i)*4;
  data[k]=Math.round(clamp(.5-offset*nx/(2*reach),0,1)*255);
  data[k+1]=Math.round(clamp(.5-offset*ny/(2*reach),0,1)*255);
  data[k+2]=0;data[k+3]=255;
 }
 ctx.putImageData(pixels,0,0);
 return {href:canvas.toDataURL(),reach};
}

function svgElement(name,attributes){
 const node=document.createElementNS(NS,name);
 for(const [key,value]of Object.entries(attributes))node.setAttribute(key,value);
 return node;
}

function filterFor(width,height,radius,frost){
 const key=[width,height,radius,frost,Math.min(devicePixelRatio||1,2)].join(':');
 if(cache.has(key))return cache.get(key);
 if(!definitions){
  const svg=svgElement('svg',{'aria-hidden':'true',width:0,height:0});
  svg.style.cssText='position:absolute;pointer-events:none;overflow:hidden';
  definitions=svgElement('defs',{});svg.append(definitions);document.body.append(svg);
 }
 const {href,reach}=lensMap(width,height,radius),id=`c24-glass-lens-${++sequence}`;
 const filter=svgElement('filter',{id,x:-24,y:-24,width:width+48,height:height+48,filterUnits:'userSpaceOnUse',primitiveUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'});
 filter.append(svgElement('feImage',{href,x:0,y:0,width,height,preserveAspectRatio:'none',result:'lens'}));
 // Blend the configured share of Glassy UI's 6px control frost with
 // the remaining sharp image, then bend the mixed live backdrop.
 if(frost>0){
  filter.append(svgElement('feGaussianBlur',{in:'SourceGraphic',stdDeviation:6,result:'soft'}));
  filter.append(svgElement('feComposite',{in:'soft',in2:'SourceGraphic',operator:'arithmetic',k1:0,k2:frost,k3:1-frost,k4:0,result:'frosted'}));
 }
 filter.append(svgElement('feDisplacementMap',{in:frost>0?'frosted':'SourceGraphic',in2:'lens',scale:reach*2,xChannelSelector:'R',yChannelSelector:'G',result:'bent'}));
 filter.append(svgElement('feColorMatrix',{in:'bent',type:'saturate',values:1.1}));
 definitions.append(filter);
 const entry={id,filter,reach};cache.set(key,entry);
 // Geometry is shared across mounts, so changing routes does not reload the map.
 if(cache.size>32){const [oldKey,old]=cache.entries().next().value;old.filter.remove();cache.delete(oldKey);}
 return entry;
}

export function mountGlassLens(surface){
 const reduced=matchMedia('(prefers-reduced-transparency: reduce)'),contrast=matchMedia('(prefers-contrast: more)');
 // Like Glassy UI, live backdrop SVG refraction is a Chromium enhancement.
 const supported=/Chrome|Chromium|Edg\//.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url("#lens")');
 let observer;
 const update=()=>{
  if(!supported||reduced.matches||contrast.matches){surface.style.removeProperty('--bottom-nav-glass-filter');surface.dataset.glassLens='fallback';return;}
  const width=surface.clientWidth,height=surface.clientHeight;
  if(!width||!height||width*height>720000)return;
  const style=getComputedStyle(surface);
  const radius=Math.min(parseFloat(style.borderTopLeftRadius)||0,width/2,height/2);
  const frost=clamp(parseFloat(style.getPropertyValue('--bottom-nav-glass-frost'))||0,0,1);
  let lens;
  try{lens=filterFor(width,height,radius,frost);}catch{surface.style.removeProperty('--bottom-nav-glass-filter');surface.dataset.glassLens='fallback';return;}
  const {id,reach}=lens;
  surface.style.setProperty('--bottom-nav-glass-filter',`url("#${id}")`);
  surface.dataset.glassLens='active';surface.dataset.glassReach=reach.toFixed(2);
 };
 update();observer=new ResizeObserver(update);observer.observe(surface);
 reduced.addEventListener('change',update);contrast.addEventListener('change',update);
 return()=>{observer.disconnect();reduced.removeEventListener('change',update);contrast.removeEventListener('change',update);surface.style.removeProperty('--bottom-nav-glass-filter');delete surface.dataset.glassLens;delete surface.dataset.glassReach;};
}
