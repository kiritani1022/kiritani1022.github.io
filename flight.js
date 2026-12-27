(()=>{function Dp(r,e,t){let n=r.parentElement;function i(u){let h=document.createElement("span");return h.className=u,r.append(h),h}function s(u,h){let f=new Image;f.alt="",f.draggable=!1,f.decoding="async";let d=["paper-0-window.webp","paper-1-ribbon.webp","paper-2-prop.webp","paper-3-prop.webp","paper-4-cord.webp","v2-5-prop.webp","paper-6-prop.webp"],g=e===0?"crib.webp":e===1?"runner.webp":(e===2||e===5?"paper-":"v2-")+e+"-scene.webp";f.src="assets/cut-"+(h==="friend"?"friend.webp":h==="prop"?d[e]:g),u.append(f)}e===1&&s(i("far-runner"),"friend"),e>1&&i("contact");let o=i("scene-cut");s(o,"scene"),e===5&&o.append(document.createElement("i"));let a=i("prop-cut");if(s(a,"prop"),e===4){let u=document.createElement("b");u.textContent="\u4EBA\u85AC",a.append(u);for(let h=0;h<6;h++)a.append(document.createElement("i"))}if(e===2)for(let u=0;u<2;u++)a.append(document.createElement("i"));let l=u=>{if(u.pointerType==="touch"||t)return;let h=n.getBoundingClientRect();r.style.setProperty("--shift",((u.clientX-h.left)/h.width-.5).toFixed(3))},c=()=>r.style.removeProperty("--shift");return t||(n.addEventListener("pointermove",l),n.addEventListener("pointerleave",c)),()=>{n.removeEventListener("pointermove",l),n.removeEventListener("pointerleave",c),c(),r.replaceChildren()}}function Np(r,e){r.className="binding",r.dataset.volume=["\u2460","\u2461","\u2462","\u2463","\u2464","\u2465","\u2466"][e];let t=document.createElement("i");t.setAttribute("aria-hidden","true"),t.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4">'+['<circle cx="16" cy="16" r="7"/><path d="M16 2v5m0 18v5M2 16h5m18 0h5M6 6l4 4m12 12 4 4M6 26l4-4m12-12 4-4"/>','<path d="M2 23a14 14 0 0 1 28 0M6 23a10 10 0 0 1 20 0M10 23a6 6 0 0 1 12 0"/>','<path d="M3 20h26M7 24h18M12 28h8M7 18a9 9 0 0 1 18 0M16 2v4M4 7l4 4M28 7l-4 4"/>','<path d="M16 2Q-4 27 16 29Q36 27 16 2ZM10 19q0 5 5 6"/>','<path d="M22 4A13 13 0 1 0 28 22A13 13 0 0 1 22 4ZM24 8v8m-4-4h8"/>','<path d="M8 23a6 6 0 0 1 0-12 9 9 0 0 1 17 3 5 5 0 0 1 0 10Z M8 27h13"/>','<path d="M2 27a14 14 0 0 1 28 0M6 27a10 10 0 0 1 20 0M16 1v8M12 5h8M5 6l3 4M27 6l-3 4"/>'][e]+"</svg>",r.append(t)}function Up(r,e,t){let n=r.getBoundingClientRect(),i=e.querySelector("#spread").getBoundingClientRect(),s=r.cloneNode(!0);s.disabled=!0,s.setAttribute("aria-hidden","true");let o=getComputedStyle(r);Object.assign(s.style,{width:n.width+"px",height:n.height+"px",fontSize:o.fontSize,gap:o.gap}),s.querySelector("span").style.fontSize=getComputedStyle(r.querySelector("span")).fontSize,e.querySelector("#spread").append(s),r.style.visibility="hidden";let a=n.left+n.width/2-i.left-i.width/2,l=n.top+n.height/2-i.top-i.height/2,c=(f,d,g,_,p=1)=>({transform:"translate(-50%,-50%) translate("+f+"px,"+d+"px) scale("+g+") rotateY("+_+"deg)",opacity:p}),u=s.animate([c(a,l,1,0),{...c(a*.97,l-18,1.06,a>0?-11:11),offset:.23,easing:"cubic-bezier(.27,.04,.23,1)"},{...c(0,0,i.height/n.height,0),offset:.71,easing:"ease-in"},c(0,0,i.height/n.height,87,0)],{duration:t?0:740,easing:"cubic-bezier(.22,.62,.36,1)",fill:"both"}),h=i.height/n.height;return{anim:u,spine:s,async returnToShelf(f){let d=getComputedStyle(s),g={transform:d.transform,opacity:d.opacity};u.cancel();let _=f?[g,c(a,l,1,0)]:[c(0,0,h,87,.85),{...c(0,0,h,0),offset:.22,easing:"cubic-bezier(.28,.04,.27,1)"},{...c(a*.78,l*.78-18,1.07,a>0?-10:10),offset:.71},{...c(a,l-7,1,0),offset:.91},c(a,l,1,0)];await s.animate(_,{duration:f?420:760,easing:"cubic-bezier(.42,0,.26,1)",fill:"both"}).finished}}}function Op(r,e){let t=r.querySelector("#spread"),n=[],i=[],s=[];for(let a of[-1,1]){let l=t.children[a===1?1:0];for(let c=0;c<5;c++){let u=c===4?l:document.createElement("i");c!==4&&(u.className=c?"leaf":"leaf cover",t.append(u),n.push(u)),u.style.zIndex=c;let h=(d,g)=>"translateZ("+g+"px) scaleX("+a+") rotateY("+d+"deg)",f=u.animate([{transform:h(-90,0),opacity:0},{transform:h(-78,0),opacity:1,offset:.13,easing:"cubic-bezier(.21,.57,.32,1)"},{transform:h(-24-c*1.2,0),opacity:1,offset:.61,easing:"cubic-bezier(.22,.61,.35,1)"},{transform:h(-.5-c*1.3,c*1.3),opacity:1,offset:.9},{transform:h(-1-c*1.3,c*1.3),opacity:1}],{duration:e?0:720-c*10,delay:e?0:c*61+(a===1?0:44),easing:"linear",fill:"both"});i.push(f),s.push({leaf:u,side:a,i:c,pose:h,opening:f})}}let o=()=>{i.forEach(a=>a.cancel()),n.forEach(a=>a.remove())};return{clear:o,async fold(){if(e)return o();let a=s.map(({leaf:l,side:c,i:u,pose:h,opening:f})=>{let d=getComputedStyle(l),g={transform:d.transform,opacity:d.opacity};f.cancel();let _=l.animate([g,{transform:h(-17-u*1.2,2.5+u*.7),opacity:1,offset:.24,easing:"cubic-bezier(.36,.06,.64,.96)"},{transform:h(-63,1.3+u*.35),opacity:1,offset:.69},{transform:h(-83,1.3+u*.35),opacity:1,offset:.9},{transform:h(-90,0),opacity:0}],{duration:540,delay:(4-u)*55+(c===1?0:65),easing:"cubic-bezier(.32,.06,.25,1)",fill:"both"});return i.push(_),_.finished});await Promise.all(a),o()}}}var Ex=0,Fp=1,Rx=2;var Xo=1,Cx=2,vr=3,sr=0,ci=1,Jn=2;var Jr=0,$r=1,cc=2,Bp=3,kp=4,Px=5,Cs=100,Lx=101,Ix=102,zp=103,Vp=104,Dx=200,Nx=201,Ux=202,Ox=203,Dh=204,Nh=205,Fx=206,Bx=207,kx=208,zx=209,Vx=210,Hx=211,Gx=212,Wx=213,Xx=214,qx=0,Yx=1,Zx=2,uc=3,Kx=4,Jx=5,$x=6,jx=7,Hc=0,Qx=1,ey=2,jr=0,ty=1,ny=2,iy=3,ry=4,sy=5,oy=6,Hp="attached",ay="detached",Sg=300,Po=301,Lo=302,Uh=303,Oh=304,Gc=306,Ns=1e3,vi=1001,Na=1002,mn=1003,hc=1004;var Ca=1005;var An=1006,_f=1007;var es=1008;var Qr=1009,ly=1010,cy=1011,xf=1012,Tg=1013,Zr=1014,Mr=1015,Ua=1016,wg=1017,Ag=1018,Ls=1020,uy=1021,Di=1023,hy=1024,fy=1025,Is=1026,Io=1027,dy=1028,Eg=1029,py=1030,Rg=1031,Cg=1033,$u=33776,ju=33777,Qu=33778,eh=33779,Gp=35840,Wp=35841,Xp=35842,qp=35843,Pg=36196,Yp=37492,Zp=37496,Kp=37808,Jp=37809,$p=37810,jp=37811,Qp=37812,em=37813,tm=37814,nm=37815,im=37816,rm=37817,sm=37818,om=37819,am=37820,lm=37821,th=36492,cm=36494,um=36495,my=36283,hm=36284,fm=36285,dm=36286;var Do=2300,Us=2301,nh=2302,pm=2400,mm=2401,gm=2402,gy=2500;var Lg=0,Wc=1,Ya=2,Ig=3e3,Ds=3001,_y=3200,xy=3201,Xc=0,yy=1,Ni="",Tt="srgb",gn="srgb-linear",yf="display-p3",qc="display-p3-linear",fc="linear",zt="srgb",dc="rec709",pc="p3";var ao=7680;var _m=519,vy=512,by=513,My=514,Dg=515,Sy=516,Ty=517,wy=518,Ay=519,Fh=35044;var xm="300 es",Bh=1035,Sr=2e3,mc=2001,ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ym=1234567,Pa=Math.PI/180,No=180/Math.PI;function ji(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function En(r,e,t){return Math.max(e,Math.min(t,r))}function vf(r,e){return(r%e+e)%e}function Ey(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ry(r,e,t){return r!==e?(t-r)/(e-r):0}function La(r,e,t){return(1-t)*r+t*e}function Cy(r,e,t,n){return La(r,e,1-Math.exp(-t*n))}function Py(r,e=1){return e-Math.abs(vf(r,e*2)-e)}function Ly(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Iy(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Dy(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ny(r,e){return r+Math.random()*(e-r)}function Uy(r){return r*(.5-Math.random())}function Oy(r){r!==void 0&&(ym=r);let e=ym+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fy(r){return r*Pa}function By(r){return r*No}function kh(r){return(r&r-1)===0&&r!==0}function ky(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function gc(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function zy(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function It(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ng={DEG2RAD:Pa,RAD2DEG:No,generateUUID:ji,clamp:En,euclideanModulo:vf,mapLinear:Ey,inverseLerp:Ry,lerp:La,damp:Cy,pingpong:Py,smoothstep:Ly,smootherstep:Iy,randInt:Dy,randFloat:Ny,randFloatSpread:Uy,seededRandom:Oy,degToRad:Fy,radToDeg:By,isPowerOfTwo:kh,ceilPowerOfTwo:ky,floorPowerOfTwo:gc,setQuaternionFromProperEuler:zy,normalize:It,denormalize:rr},ot=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],b=i[1],y=i[4],v=i[7],A=i[2],T=i[5],S=i[8];return s[0]=o*_+a*b+l*A,s[3]=o*p+a*y+l*T,s[6]=o*m+a*v+l*S,s[1]=c*_+u*b+h*A,s[4]=c*p+u*y+h*T,s[7]=c*m+u*v+h*S,s[2]=f*_+d*b+g*A,s[5]=f*p+d*y+g*T,s[8]=f*m+d*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new ut;function Ug(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Oa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vy(){let r=Oa("canvas");return r.style.display="block",r}var vm={};function Ia(r){r in vm||(vm[r]=!0,console.warn(r))}var bm=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Mm=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nl={[gn]:{transfer:fc,primaries:dc,toReference:r=>r,fromReference:r=>r},[Tt]:{transfer:zt,primaries:dc,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[qc]:{transfer:fc,primaries:pc,toReference:r=>r.applyMatrix3(Mm),fromReference:r=>r.applyMatrix3(bm)},[yf]:{transfer:zt,primaries:pc,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Mm),fromReference:r=>r.applyMatrix3(bm).convertLinearToSRGB()}},Hy=new Set([gn,qc]),At={enabled:!0,_workingColorSpace:gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Hy.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Nl[e].toReference,i=Nl[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Nl[r].primaries},getTransfer:function(r){return r===Ni?fc:Nl[r].transfer}};function Ro(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function rh(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var lo,_c=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lo===void 0&&(lo=Oa("canvas")),lo.width=e.width,lo.height=e.height;let n=lo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=lo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ro(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ro(t[n]/255)*255):t[n]=Ro(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gy=0,xc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=ji(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(sh(i[o].image)):s.push(sh(i[o]))}else s=sh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function sh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_c.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wy=0,_n=class r extends ts{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=vi,i=vi,s=An,o=es,a=Di,l=Qr,c=r.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=ji(),this.name="",this.source=new xc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ia("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ds?Tt:Ni),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ns:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ns:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ia("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Tt?Ds:Ig}set encoding(e){Ia("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ds?Tt:Ni}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Sg;_n.DEFAULT_ANISOTROPY=1;var Dt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,A=(m+1)/2,T=(u+f)/4,S=(h+_)/4,O=(g+p)/4;return y>v&&y>A?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=S/n):v>A?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=O/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=S/s,i=O/s),this.set(n,i,s,t),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zh=class extends ts{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ia("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ds?Tt:Ni),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tr=class extends zh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yc=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vh=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=mn,this.minFilter=mn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*_,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,m*b);p=Math.sin(p*T)/A,a=Math.sin(a*T)/A}let v=a*b;if(l=l*p+f*v,c=c*p+d*v,u=u*p+g*v,h=h*p+_*v,p===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new H,Sm=new In,Oi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(s,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),Ol.subVectors(this.max,Ma),co.subVectors(e.a,Ma),uo.subVectors(e.b,Ma),ho.subVectors(e.c,Ma),Gr.subVectors(uo,co),Wr.subVectors(ho,uo),Ts.subVectors(co,ho);let t=[0,-Gr.z,Gr.y,0,-Wr.z,Wr.y,0,-Ts.z,Ts.y,Gr.z,0,-Gr.x,Wr.z,0,-Wr.x,Ts.z,0,-Ts.x,-Gr.y,Gr.x,0,-Wr.y,Wr.x,0,-Ts.y,Ts.x,0];return!ah(t,co,uo,ho,Ol)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,co,uo,ho,Ol))?!1:(Fl.crossVectors(Gr,Wr),t=[Fl.x,Fl.y,Fl.z],ah(t,co,uo,ho,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pr=[new H,new H,new H,new H,new H,new H,new H,new H],Ki=new H,Ul=new Oi,co=new H,uo=new H,ho=new H,Gr=new H,Wr=new H,Ts=new H,Ma=new H,Ol=new H,Fl=new H,ws=new H;function ah(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ws.fromArray(r,s);let a=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xy=new Oi,Sa=new H,lh=new H,bi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xy.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Sa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(lh)),this.expandByPoint(Sa.copy(e.center).sub(lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mr=new H,ch=new H,Bl=new H,Xr=new H,uh=new H,kl=new H,hh=new H,Os=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ch.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(ch);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=Xr.dot(this.direction),l=-Xr.dot(Bl),c=Xr.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ch).addScaledVector(Bl,f),d}intersectSphere(e,t){mr.subVectors(e.center,this.origin);let n=mr.dot(this.direction),i=mr.dot(mr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,n,i,s){uh.subVectors(t,e),kl.subVectors(n,e),hh.crossVectors(uh,kl);let o=this.direction.dot(hh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xr.subVectors(this.origin,e);let l=a*this.direction.dot(kl.crossVectors(Xr,kl));if(l<0)return null;let c=a*this.direction.dot(uh.cross(Xr));if(c<0||l+c>o)return null;let u=-a*Xr.dot(hh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class r{constructor(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p)}set(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/fo.setFromMatrixColumn(e,0).length(),s=1/fo.setFromMatrixColumn(e,1).length(),o=1/fo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qy,e,Yy)}lookAt(e,t,n){let i=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),qr.crossVectors(n,xi),qr.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),qr.crossVectors(n,xi)),qr.normalize(),zl.crossVectors(xi,qr),i[0]=qr.x,i[4]=zl.x,i[8]=xi.x,i[1]=qr.y,i[5]=zl.y,i[9]=xi.y,i[2]=qr.z,i[6]=zl.z,i[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],b=n[3],y=n[7],v=n[11],A=n[15],T=i[0],S=i[4],O=i[8],x=i[12],M=i[1],P=i[5],L=i[9],k=i[13],D=i[2],N=i[6],B=i[10],G=i[14],Q=i[3],ee=i[7],U=i[11],re=i[15];return s[0]=o*T+a*M+l*D+c*Q,s[4]=o*S+a*P+l*N+c*ee,s[8]=o*O+a*L+l*B+c*U,s[12]=o*x+a*k+l*G+c*re,s[1]=u*T+h*M+f*D+d*Q,s[5]=u*S+h*P+f*N+d*ee,s[9]=u*O+h*L+f*B+d*U,s[13]=u*x+h*k+f*G+d*re,s[2]=g*T+_*M+p*D+m*Q,s[6]=g*S+_*P+p*N+m*ee,s[10]=g*O+_*L+p*B+m*U,s[14]=g*x+_*k+p*G+m*re,s[3]=b*T+y*M+v*D+A*Q,s[7]=b*S+y*P+v*N+A*ee,s[11]=b*O+y*L+v*B+A*U,s[15]=b*x+y*k+v*G+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+s*l*h-i*c*h-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],b=h*p*c-_*f*c+_*l*d-a*p*d-h*l*m+a*f*m,y=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,v=u*_*c-g*h*c+g*a*d-o*_*d-u*a*m+o*h*m,A=g*h*l-u*_*l-g*a*f+o*_*f+u*a*p-o*h*p,T=t*b+n*y+i*v+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=b*S,e[1]=(_*f*s-h*p*s-_*i*d+n*p*d+h*i*m-n*f*m)*S,e[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*S,e[3]=(h*l*s-a*f*s-h*i*c+n*f*c+a*i*d-n*l*d)*S,e[4]=y*S,e[5]=(u*p*s-g*f*s+g*i*d-t*p*d-u*i*m+t*f*m)*S,e[6]=(g*l*s-o*p*s-g*i*c+t*p*c+o*i*m-t*l*m)*S,e[7]=(o*f*s-u*l*s+u*i*c-t*f*c-o*i*d+t*l*d)*S,e[8]=v*S,e[9]=(g*h*s-u*_*s-g*n*d+t*_*d+u*n*m-t*h*m)*S,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*m+t*a*m)*S,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*S,e[12]=A*S,e[13]=(u*_*i-g*h*i+g*n*f-t*_*f-u*n*p+t*h*p)*S,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*S,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,_=o*u,p=o*h,m=a*h,b=l*c,y=l*u,v=l*h,A=n.x,T=n.y,S=n.z;return i[0]=(1-(_+m))*A,i[1]=(d+v)*A,i[2]=(g-y)*A,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(f+m))*T,i[6]=(p+b)*T,i[7]=0,i[8]=(g+y)*S,i[9]=(p-b)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=fo.set(i[0],i[1],i[2]).length(),o=fo.set(i[4],i[5],i[6]).length(),a=fo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ji.copy(this);let c=1/s,u=1/o,h=1/a;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,t.setFromRotationMatrix(Ji),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Sr){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Sr)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===mc)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Sr){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),f=(t+e)*c,d=(n+i)*u,g,_;if(a===Sr)g=(o+s)*h,_=-2*h;else if(a===mc)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fo=new H,Ji=new at,qy=new H(0,0,0),Yy=new H(1,1,1),qr=new H,zl=new H,xi=new H,Tm=new at,wm=new In,wr=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(En(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wm.setFromEuler(this),this.setFromQuaternion(wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zy=0,Am=new H,po=new In,gr=new at,Vl=new H,Ta=new H,Ky=new H,Jy=new In,Em=new H(1,0,0),Rm=new H(0,1,0),Cm=new H(0,0,1),$y={type:"added"},jy={type:"removed"},Vt=class r extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new H,t=new wr,n=new In,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new ut}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(Em,e)}rotateY(e){return this.rotateOnAxis(Rm,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Am.copy(e).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Em,e)}translateY(e){return this.translateOnAxis(Rm,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vl.copy(e):Vl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(Ta,Vl,this.up):gr.lookAt(Vl,Ta,this.up),this.quaternion.setFromRotationMatrix(gr),i&&(gr.extractRotation(i.matrixWorld),po.setFromRotationMatrix(gr),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($y)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jy)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Ky),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Jy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Vt.DEFAULT_UP=new H(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new H,_r=new H,fh=new H,xr=new H,mo=new H,go=new H,Pm=new H,dh=new H,ph=new H,mh=new H,Hl=!1,wo=class r{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$i.subVectors(e,t),i.cross($i);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){$i.subVectors(i,t),_r.subVectors(n,t),fh.subVectors(e,t);let o=$i.dot($i),a=$i.dot(_r),l=$i.dot(fh),c=_r.dot(_r),u=_r.dot(fh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getUV(e,t,n,i,s,o,a,l){return Hl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hl=!0),this.getInterpolation(e,t,n,i,s,o,a,l)}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xr.x),l.addScaledVector(o,xr.y),l.addScaledVector(a,xr.z),l)}static isFrontFacing(e,t,n,i){return $i.subVectors(n,t),_r.subVectors(e,t),$i.cross(_r).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),$i.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Hl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hl=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;mo.subVectors(i,n),go.subVectors(s,n),dh.subVectors(e,n);let l=mo.dot(dh),c=go.dot(dh);if(l<=0&&c<=0)return t.copy(n);ph.subVectors(e,i);let u=mo.dot(ph),h=go.dot(ph);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(mo,o);mh.subVectors(e,s);let d=mo.dot(mh),g=go.dot(mh);if(g>=0&&d<=g)return t.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(go,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Pm.subVectors(s,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Pm,a);let m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yr={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function gh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=At.workingColorSpace){if(e=vf(e,1),t=En(t,0,1),n=En(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=gh(o,s,e+1/3),this.g=gh(o,s,e),this.b=gh(o,s,e-1/3)}return At.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Og[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}copyLinearToSRGB(e){return this.r=rh(e.r),this.g=rh(e.g),this.b=rh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return At.fromWorkingColorSpace(zn.copy(this),e),Math.round(En(zn.r*255,0,255))*65536+Math.round(En(zn.g*255,0,255))*256+Math.round(En(zn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(zn.copy(this),t);let n=zn.r,i=zn.g,s=zn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Tt){At.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,i=zn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yr),this.setHSL(Yr.h+e,Yr.s+t,Yr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yr),e.getHSL(Gl);let n=La(Yr.h,Gl.h,t),i=La(Yr.s,Gl.s,t),s=La(Yr.l,Gl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Ze;Ze.NAMES=Og;var Qy=0,$n=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=$r,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=uc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(n.blending=this.blending),this.side!==sr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dh&&(n.blendSrc=this.blendSrc),this.blendDst!==Nh&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==uc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_m&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ao&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ao&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ao&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rn=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new H,Wl=new ot,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fh&&(e.usage=this.usage),e}};var vc=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bc=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var ev=0,Ii=new at,_h=new Vt,_o=new H,yi=new Oi,wa=new Oi,wn=new H,Cn=class r extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ug(e)?bc:vc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ht(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(yi.min,wa.min),yi.expandByPoint(wn),wn.addVectors(yi.max,wa.max),yi.expandByPoint(wn)):(yi.expandByPoint(wa.min),yi.expandByPoint(wa.max))}yi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wn.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(e,c),wn.add(_o)),i=Math.max(i,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<a;M++)c[M]=new H,u[M]=new H;let h=new H,f=new H,d=new H,g=new ot,_=new ot,p=new ot,m=new H,b=new H;function y(M,P,L){h.fromArray(i,M*3),f.fromArray(i,P*3),d.fromArray(i,L*3),g.fromArray(o,M*2),_.fromArray(o,P*2),p.fromArray(o,L*2),f.sub(h),d.sub(h),_.sub(g),p.sub(g);let k=1/(_.x*p.y-p.x*_.y);isFinite(k)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(k),b.copy(d).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(k),c[M].add(m),c[P].add(m),c[L].add(m),u[M].add(b),u[P].add(b),u[L].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let M=0,P=v.length;M<P;++M){let L=v[M],k=L.start,D=L.count;for(let N=k,B=k+D;N<B;N+=3)y(n[N+0],n[N+1],n[N+2])}let A=new H,T=new H,S=new H,O=new H;function x(M){S.fromArray(s,M*3),O.copy(S);let P=c[M];A.copy(P),A.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(O,P);let k=T.dot(u[M])<0?-1:1;l[M*4]=A.x,l[M*4+1]=A.y,l[M*4+2]=A.z,l[M*4+3]=k}for(let M=0,P=v.length;M<P;++M){let L=v[M],k=L.start,D=L.count;for(let N=k,B=k+D;N<B;N+=3)x(n[N+0]),x(n[N+1]),x(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lm=new at,As=new Os,Xl=new bi,Im=new H,xo=new H,yo=new H,vo=new H,xh=new H,ql=new H,Yl=new ot,Zl=new ot,Kl=new ot,Dm=new H,Nm=new H,Um=new H,Jl=new H,$l=new H,Bt=class extends Vt{constructor(e=new Cn,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ql.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(xh.fromBufferAttribute(h,e),o?ql.addScaledVector(xh,u):ql.addScaledVector(xh.sub(t),u))}t.add(ql)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),As.copy(e.ray).recast(e.near),!(Xl.containsPoint(As.origin)===!1&&(As.intersectSphere(Xl,Im)===null||As.origin.distanceToSquared(Im)>(e.far-e.near)**2))&&(Lm.copy(s).invert(),As.copy(e.ray).applyMatrix4(Lm),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,A=y;v<A;v+=3){let T=a.getX(v),S=a.getX(v+1),O=a.getX(v+2);i=jl(this,m,e,n,c,u,h,T,S,O),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let b=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);i=jl(this,o,e,n,c,u,h,b,y,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,A=y;v<A;v+=3){let T=v,S=v+1,O=v+2;i=jl(this,m,e,n,c,u,h,T,S,O),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let b=p,y=p+1,v=p+2;i=jl(this,o,e,n,c,u,h,b,y,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function tv(r,e,t,n,i,s,o,a){let l;if(e.side===ci?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===sr,a),l===null)return null;$l.copy(a),$l.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo($l);return c<t.near||c>t.far?null:{distance:c,point:$l.clone(),object:r}}function jl(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,xo),r.getVertexPosition(l,yo),r.getVertexPosition(c,vo);let u=tv(r,e,t,n,xo,yo,vo,Jl);if(u){i&&(Yl.fromBufferAttribute(i,a),Zl.fromBufferAttribute(i,l),Kl.fromBufferAttribute(i,c),u.uv=wo.getInterpolation(Jl,xo,yo,vo,Yl,Zl,Kl,new ot)),s&&(Yl.fromBufferAttribute(s,a),Zl.fromBufferAttribute(s,l),Kl.fromBufferAttribute(s,c),u.uv1=wo.getInterpolation(Jl,xo,yo,vo,Yl,Zl,Kl,new ot),u.uv2=u.uv1),o&&(Dm.fromBufferAttribute(o,a),Nm.fromBufferAttribute(o,l),Um.fromBufferAttribute(o,c),u.normal=wo.getInterpolation(Jl,xo,yo,vo,Dm,Nm,Um,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};wo.getNormal(xo,yo,vo,h.normal),u.face=h}return u}var or=class r extends Cn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function g(_,p,m,b,y,v,A,T,S,O,x){let M=v/S,P=A/O,L=v/2,k=A/2,D=T/2,N=S+1,B=O+1,G=0,Q=0,ee=new H;for(let U=0;U<B;U++){let re=U*P-k;for(let ge=0;ge<N;ge++){let te=ge*M-L;ee[_]=te*b,ee[p]=re*y,ee[m]=D,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[p]=0,ee[m]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(ge/S),h.push(1-U/O),G+=1}}for(let U=0;U<O;U++)for(let re=0;re<S;re++){let ge=f+re+N*U,te=f+re+N*(U+1),F=f+(re+1)+N*(U+1),ue=f+(re+1)+N*U;l.push(ge,te,ue),l.push(te,F,ue),Q+=6}a.addGroup(d,Q,x),d+=Q,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Uo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kn(r){let e={};for(let t=0;t<r.length;t++){let n=Uo(r[t]);for(let i in n)e[i]=n[i]}return e}function nv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Fg(r){return r.getRenderTarget()===null?r.outputColorSpace:At.workingColorSpace}var iv={clone:Uo,merge:Kn},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ar=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mc=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jt=class extends Mc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bo=-90,Mo=1,Hh=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(bo,Mo,e,t);i.layers=this.layers,this.add(i);let s=new jt(bo,Mo,e,t);s.layers=this.layers,this.add(s);let o=new jt(bo,Mo,e,t);o.layers=this.layers,this.add(o);let a=new jt(bo,Mo,e,t);a.layers=this.layers,this.add(a);let l=new jt(bo,Mo,e,t);l.layers=this.layers,this.add(l);let c=new jt(bo,Mo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Sr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sc=class extends _n{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Po,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gh=class extends Tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ia("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ds?Tt:Ni),this.texture=new Sc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new or(5,5,5),s=new Ar({name:"CubemapFromEquirect",uniforms:Uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ci,blending:Jr});s.uniforms.tEquirect.value=t;let o=new Bt(i,s),a=t.minFilter;return t.minFilter===es&&(t.minFilter=An),new Hh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},yh=new H,ov=new H,av=new ut,br=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yh.subVectors(n,t).cross(ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||av.getNormalMatrix(e),i=this.coplanarPoint(yh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new bi,Ql=new H,Ba=class{constructor(e=new br,t=new br,n=new br,i=new br,s=new br,o=new br){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sr){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],d=i[8],g=i[9],_=i[10],p=i[11],m=i[12],b=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-s,f-c,p-d,v-m).normalize(),n[1].setComponents(l+s,f+c,p+d,v+m).normalize(),n[2].setComponents(l+o,f+u,p+g,v+b).normalize(),n[3].setComponents(l-o,f-u,p-g,v-b).normalize(),n[4].setComponents(l-a,f-h,p-_,v-y).normalize(),t===Sr)n[5].setComponents(l+a,f+h,p+_,v+y).normalize();else if(t===mc)n[5].setComponents(a,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ql.x=i.normal.x>0?e.max.x:e.min.x,Ql.y=i.normal.y>0?e.max.y:e.min.y,Ql.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bg(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function lv(r,e){let t=e.isWebGL2,n=new WeakMap;function i(c,u){let h=c.array,f=c.usage,d=h.byteLength,g=r.createBuffer();r.bindBuffer(u,g),r.bufferData(u,h,f),c.onUploadCallback();let _;if(h instanceof Float32Array)_=r.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=r.SHORT;else if(h instanceof Uint32Array)_=r.UNSIGNED_INT;else if(h instanceof Int32Array)_=r.INT;else if(h instanceof Int8Array)_=r.BYTE;else if(h instanceof Uint8Array)_=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function s(c,u,h){let f=u.array,d=u._updateRange,g=u.updateRanges;if(r.bindBuffer(h,c),d.count===-1&&g.length===0&&r.bufferSubData(h,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];t?r.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):r.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):r.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(r.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,i(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Er=class r extends Cn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let b=m*f-o;for(let y=0;y<c;y++){let v=y*h-s;g.push(v,-b,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let y=b+c*m,v=b+c*(m+1),A=b+1+c*(m+1),T=b+1+c*m;d.push(y,v,T),d.push(v,A,T)}this.setIndex(d),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_v=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Iv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Dv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",zv=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$v=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,n1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,l1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,c1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,T1=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Y1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ib=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,gb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_b=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Eb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ib=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Db=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ob=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:cv,alphahash_pars_fragment:uv,alphamap_fragment:hv,alphamap_pars_fragment:fv,alphatest_fragment:dv,alphatest_pars_fragment:pv,aomap_fragment:mv,aomap_pars_fragment:gv,batching_pars_vertex:_v,batching_vertex:xv,begin_vertex:yv,beginnormal_vertex:vv,bsdfs:bv,iridescence_fragment:Mv,bumpmap_pars_fragment:Sv,clipping_planes_fragment:Tv,clipping_planes_pars_fragment:wv,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Ev,color_fragment:Rv,color_pars_fragment:Cv,color_pars_vertex:Pv,color_vertex:Lv,common:Iv,cube_uv_reflection_fragment:Dv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Uv,displacementmap_vertex:Ov,emissivemap_fragment:Fv,emissivemap_pars_fragment:Bv,colorspace_fragment:kv,colorspace_pars_fragment:zv,envmap_fragment:Vv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Gv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:n1,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:Zv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Jv,lightmap_fragment:$v,lightmap_pars_fragment:jv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:r1,lights_phong_fragment:s1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:u1,lights_fragment_end:h1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:_1,map_particle_fragment:x1,map_particle_pars_fragment:y1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:b1,morphcolor_vertex:M1,morphnormal_vertex:S1,morphtarget_pars_vertex:T1,morphtarget_vertex:w1,normal_fragment_begin:A1,normal_fragment_maps:E1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:U1,opaque_fragment:O1,packing:F1,premultiplied_alpha_fragment:B1,project_vertex:k1,dithering_fragment:z1,dithering_pars_fragment:V1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:X1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:Z1,skinning_pars_vertex:K1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:j1,specularmap_pars_fragment:Q1,tonemapping_fragment:eb,tonemapping_pars_fragment:tb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:rb,uv_pars_vertex:sb,uv_vertex:ob,worldpos_vertex:ab,background_vert:lb,background_frag:cb,backgroundCube_vert:ub,backgroundCube_frag:hb,cube_vert:fb,cube_frag:db,depth_vert:pb,depth_frag:mb,distanceRGBA_vert:gb,distanceRGBA_frag:_b,equirect_vert:xb,equirect_frag:yb,linedashed_vert:vb,linedashed_frag:bb,meshbasic_vert:Mb,meshbasic_frag:Sb,meshlambert_vert:Tb,meshlambert_frag:wb,meshmatcap_vert:Ab,meshmatcap_frag:Eb,meshnormal_vert:Rb,meshnormal_frag:Cb,meshphong_vert:Pb,meshphong_frag:Lb,meshphysical_vert:Ib,meshphysical_frag:Db,meshtoon_vert:Nb,meshtoon_frag:Ub,points_vert:Ob,points_frag:Fb,shadow_vert:Bb,shadow_frag:kb,sprite_vert:zb,sprite_frag:Vb},Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ir={basic:{uniforms:Kn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Kn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Kn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Kn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Kn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Kn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Kn([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Kn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Kn([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Kn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Kn([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Kn([Te.common,Te.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Kn([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ir.physical={uniforms:Kn([ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var ec={r:0,b:0,g:0};function Hb(r,e,t,n,i,s,o){let a=new Ze(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(p,m){let b=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?_(a,l):y&&y.isColor&&(_(y,1),b=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Gc)?(u===void 0&&(u=new Bt(new or(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:Uo(ir.backgroundCube.uniforms),vertexShader:ir.backgroundCube.vertexShader,fragmentShader:ir.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=At.getTransfer(y.colorSpace)!==zt,(h!==y||f!==y.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=r.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Bt(new Er(2,2),new Ar({name:"BackgroundMaterial",uniforms:Uo(ir.background.uniforms),vertexShader:ir.background.vertexShader,fragmentShader:ir.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=At.getTransfer(y.colorSpace)!==zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=r.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,m){p.getRGB(ec,Fg(r)),n.buffers.color.setClear(ec.r,ec.g,ec.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function Gb(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null),c=l,u=!1;function h(D,N,B,G,Q){let ee=!1;if(o){let U=_(G,B,N);c!==U&&(c=U,d(c.object)),ee=m(D,G,B,Q),ee&&b(D,G,B,Q)}else{let U=N.wireframe===!0;(c.geometry!==G.id||c.program!==B.id||c.wireframe!==U)&&(c.geometry=G.id,c.program=B.id,c.wireframe=U,ee=!0)}Q!==null&&t.update(Q,r.ELEMENT_ARRAY_BUFFER),(ee||u)&&(u=!1,O(D,N,B,G),Q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function f(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function d(D){return n.isWebGL2?r.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?r.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function _(D,N,B){let G=B.wireframe===!0,Q=a[D.id];Q===void 0&&(Q={},a[D.id]=Q);let ee=Q[N.id];ee===void 0&&(ee={},Q[N.id]=ee);let U=ee[G];return U===void 0&&(U=p(f()),ee[G]=U),U}function p(D){let N=[],B=[],G=[];for(let Q=0;Q<i;Q++)N[Q]=0,B[Q]=0,G[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:G,object:D,attributes:{},index:null}}function m(D,N,B,G){let Q=c.attributes,ee=N.attributes,U=0,re=B.getAttributes();for(let ge in re)if(re[ge].location>=0){let F=Q[ge],ue=ee[ge];if(ue===void 0&&(ge==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),ge==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor)),F===void 0||F.attribute!==ue||ue&&F.data!==ue.data)return!0;U++}return c.attributesNum!==U||c.index!==G}function b(D,N,B,G){let Q={},ee=N.attributes,U=0,re=B.getAttributes();for(let ge in re)if(re[ge].location>=0){let F=ee[ge];F===void 0&&(ge==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),ge==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let ue={};ue.attribute=F,F&&F.data&&(ue.data=F.data),Q[ge]=ue,U++}c.attributes=Q,c.attributesNum=U,c.index=G}function y(){let D=c.newAttributes;for(let N=0,B=D.length;N<B;N++)D[N]=0}function v(D){A(D,0)}function A(D,N){let B=c.newAttributes,G=c.enabledAttributes,Q=c.attributeDivisors;B[D]=1,G[D]===0&&(r.enableVertexAttribArray(D),G[D]=1),Q[D]!==N&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,N),Q[D]=N)}function T(){let D=c.newAttributes,N=c.enabledAttributes;for(let B=0,G=N.length;B<G;B++)N[B]!==D[B]&&(r.disableVertexAttribArray(B),N[B]=0)}function S(D,N,B,G,Q,ee,U){U===!0?r.vertexAttribIPointer(D,N,B,Q,ee):r.vertexAttribPointer(D,N,B,G,Q,ee)}function O(D,N,B,G){if(n.isWebGL2===!1&&(D.isInstancedMesh||G.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let Q=G.attributes,ee=B.getAttributes(),U=N.defaultAttributeValues;for(let re in ee){let ge=ee[re];if(ge.location>=0){let te=Q[re];if(te===void 0&&(re==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),re==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),te!==void 0){let F=te.normalized,ue=te.itemSize,we=t.get(te);if(we===void 0)continue;let ve=we.buffer,Ce=we.type,Oe=we.bytesPerElement,ke=n.isWebGL2===!0&&(Ce===r.INT||Ce===r.UNSIGNED_INT||te.gpuType===Tg);if(te.isInterleavedBufferAttribute){let qe=te.data,K=qe.stride,Ke=te.offset;if(qe.isInstancedInterleavedBuffer){for(let be=0;be<ge.locationSize;be++)A(ge.location+be,qe.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=qe.meshPerAttribute*qe.count)}else for(let be=0;be<ge.locationSize;be++)v(ge.location+be);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let be=0;be<ge.locationSize;be++)S(ge.location+be,ue/ge.locationSize,Ce,F,K*Oe,(Ke+ue/ge.locationSize*be)*Oe,ke)}else{if(te.isInstancedBufferAttribute){for(let qe=0;qe<ge.locationSize;qe++)A(ge.location+qe,te.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let qe=0;qe<ge.locationSize;qe++)v(ge.location+qe);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let qe=0;qe<ge.locationSize;qe++)S(ge.location+qe,ue/ge.locationSize,Ce,F,ue*Oe,ue/ge.locationSize*qe*Oe,ke)}}else if(U!==void 0){let F=U[re];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv(ge.location,F);break;case 3:r.vertexAttrib3fv(ge.location,F);break;case 4:r.vertexAttrib4fv(ge.location,F);break;default:r.vertexAttrib1fv(ge.location,F)}}}}T()}function x(){L();for(let D in a){let N=a[D];for(let B in N){let G=N[B];for(let Q in G)g(G[Q].object),delete G[Q];delete N[B]}delete a[D]}}function M(D){if(a[D.id]===void 0)return;let N=a[D.id];for(let B in N){let G=N[B];for(let Q in G)g(G[Q].object),delete G[Q];delete N[B]}delete a[D.id]}function P(D){for(let N in a){let B=a[N];if(B[D.id]===void 0)continue;let G=B[D.id];for(let Q in G)g(G[Q].object),delete G[Q];delete B[D.id]}}function L(){k(),u=!0,c!==l&&(c=l,d(c.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:L,resetDefaultState:k,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:v,disableUnusedAttributes:T}}function Wb(r,e,t,n){let i=n.isWebGL2,s;function o(u){s=u}function a(u,h){r.drawArrays(s,u,h),t.update(h,s,1)}function l(u,h,f){if(f===0)return;let d,g;if(i)d=r,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](s,u,h,f),t.update(h,s,f)}function c(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{d.multiDrawArraysWEBGL(s,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Xb(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),p=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,v=o||e.has("OES_texture_float"),A=y&&v,T=o?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:A,maxSamples:T}}function qb(r){let e=this,t=null,n=0,i=!1,s=!1,o=new br,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let b=s?0:n,y=b*4,v=m.clippingState||null;l.value=v,v=u(g,f,y,d);for(let A=0;A!==y;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(h[y]).applyMatrix4(b,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Yb(r){let e=new WeakMap;function t(o,a){return a===Uh?o.mapping=Po:a===Oh&&(o.mapping=Lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uh||a===Oh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gh(l.height/2);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Oo=class extends Mc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ao=4,Om=[.125,.215,.35,.446,.526,.582],Ps=20,vh=new Oo,Fm=new Ze,bh=null,Mh=0,Sh=0,Rs=(1+Math.sqrt(5))/2,So=1/Rs,Bm=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Rs,So),new H(0,Rs,-So),new H(So,0,Rs),new H(-So,0,Rs),new H(Rs,So,0),new H(-Rs,So,0)],Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Mh,Sh),e.scissorTest=!1,tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Po||e.mapping===Lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Ua,format:Di,colorSpace:gn,depthBuffer:!1},i=km(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=km(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zb(s)),this._blurMaterial=Kb(s,e,t)}return i}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,i){let a=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Fm),u.toneMapping=jr,u.autoClear=!1;let d=new Rn({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),g=new Bt(new or,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(Fm),_=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;tc(i,b*y,m>2?y:0,y,y),u.setRenderTarget(i),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Po||e.mapping===Lo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;tc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Bm[(i-1)%Bm.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Bt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Ps;p>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ps}`);let m=[],b=0;for(let S=0;S<Ps;++S){let O=S/_,x=Math.exp(-O*O/2);m.push(x),S===0?b+=x:S<p&&(b+=2*x)}for(let S=0;S<m.length;S++)m[S]=m[S]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[i],A=3*v*(i>y-Ao?i-y+Ao:0),T=4*(this._cubeSize-v);tc(t,A,T,3*v,2*v),l.setRenderTarget(t),l.render(h,vh)}};function Zb(r){let e=[],t=[],n=[],i=r,s=r-Ao+1+Om.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Ao?l=Om[o-r+Ao-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,m=1,b=new Float32Array(_*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,O=T>2?0:-1,x=[S,O,0,S+2/3,O,0,S+2/3,O+1,0,S,O,0,S+2/3,O+1,0,S,O+1,0];b.set(x,_*g*T),y.set(f,p*g*T);let M=[T,T,T,T,T,T];v.set(M,m*g*T)}let A=new Cn;A.setAttribute("position",new Qt(b,_)),A.setAttribute("uv",new Qt(y,p)),A.setAttribute("faceIndex",new Qt(v,m)),e.push(A),i>Ao&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function km(r,e,t){let n=new Tr(r,e,t);return n.texture.mapping=Gc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Kb(r,e,t){let n=new Float32Array(Ps),i=new H(0,1,0);return new Ar({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function zm(){return new Ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function Vm(){return new Ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function bf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jb(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uh||l===Oh,u=l===Po||l===Lo;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Tc(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Tc(r));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $b(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jb(r,e,t,n){let i={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],r.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let _=d[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],r.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let y=0,v=b.length;y<v;y+=3){let A=b[y+0],T=b[y+1],S=b[y+2];f.push(A,T,T,S,S,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let A=y+0,T=y+1,S=y+2;f.push(A,T,T,S,S,A)}}else return;let p=new(Ug(f)?bc:vc)(f,1);p.version=_;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Qb(r,e,t,n){let i=n.isWebGL2,s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,g){r.drawElements(s,g,a,d*l),t.update(g,s,1)}function h(d,g,_){if(_===0)return;let p,m;if(i)p=r,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](s,g,a,d*l,_),t.update(g,s,_)}function f(d,g,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(s,g,0,a,d,0,_);let m=0;for(let b=0;b<_;b++)m+=g[b];t.update(m,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function eM(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tM(r,e){return r[0]-e[0]}function nM(r,e){return Math.abs(e[1])-Math.abs(r[1])}function iM(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,o=new Dt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0,_=s.get(u);if(_===void 0||_.count!==g){let D=function(){L.dispose(),s.delete(u),u.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let b=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,v=u.morphAttributes.color!==void 0,A=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],S=u.morphAttributes.color||[],O=0;b===!0&&(O=1),y===!0&&(O=2),v===!0&&(O=3);let x=u.attributes.position.count*O,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let P=new Float32Array(x*M*4*g),L=new yc(P,x,M,g);L.type=Mr,L.needsUpdate=!0;let k=O*4;for(let N=0;N<g;N++){let B=A[N],G=T[N],Q=S[N],ee=x*M*4*N;for(let U=0;U<B.count;U++){let re=U*k;b===!0&&(o.fromBufferAttribute(B,U),P[ee+re+0]=o.x,P[ee+re+1]=o.y,P[ee+re+2]=o.z,P[ee+re+3]=0),y===!0&&(o.fromBufferAttribute(G,U),P[ee+re+4]=o.x,P[ee+re+5]=o.y,P[ee+re+6]=o.z,P[ee+re+7]=0),v===!0&&(o.fromBufferAttribute(Q,U),P[ee+re+8]=o.x,P[ee+re+9]=o.y,P[ee+re+10]=o.z,P[ee+re+11]=Q.itemSize===4?o.w:1)}}_={count:g,texture:L,size:new ot(x,M)},s.set(u,_),u.addEventListener("dispose",D)}let p=0;for(let b=0;b<f.length;b++)p+=f[b];let m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",f),h.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[u.id]=g}for(let y=0;y<d;y++){let v=g[y];v[0]=y,v[1]=f[y]}g.sort(nM);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(tM);let _=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=a[y],A=v[0],T=v[1];A!==Number.MAX_SAFE_INTEGER&&T?(_&&u.getAttribute("morphTarget"+y)!==_[A]&&u.setAttribute("morphTarget"+y,_[A]),p&&u.getAttribute("morphNormal"+y)!==p[A]&&u.setAttribute("morphNormal"+y,p[A]),i[y]=T,m+=T):(_&&u.hasAttribute("morphTarget"+y)===!0&&u.deleteAttribute("morphTarget"+y),p&&u.hasAttribute("morphNormal"+y)===!0&&u.deleteAttribute("morphNormal"+y),i[y]=0)}let b=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",b),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function rM(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var wc=class extends _n{constructor(e,t,n,i,s,o,a,l,c,u){if(u=u!==void 0?u:Is,u!==Is&&u!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Is&&(n=Zr),n===void 0&&u===Io&&(n=Ls),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kg=new _n,zg=new wc(1,1);zg.compareFunction=Dg;var Vg=new yc,Hg=new Vh,Gg=new Sc,Hm=[],Gm=[],Wm=new Float32Array(16),Xm=new Float32Array(9),qm=new Float32Array(4);function qo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Hm[i];if(s===void 0&&(s=new Float32Array(i),Hm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function xn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function yn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Yc(r,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function sM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function oM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2fv(this.addr,e),yn(t,e)}}function aM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;r.uniform3fv(this.addr,e),yn(t,e)}}function lM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4fv(this.addr,e),yn(t,e)}}function cM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;qm.set(n),r.uniformMatrix2fv(this.addr,!1,qm),yn(t,n)}}function uM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;Xm.set(n),r.uniformMatrix3fv(this.addr,!1,Xm),yn(t,n)}}function hM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;Wm.set(n),r.uniformMatrix4fv(this.addr,!1,Wm),yn(t,n)}}function fM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function dM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2iv(this.addr,e),yn(t,e)}}function pM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;r.uniform3iv(this.addr,e),yn(t,e)}}function mM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4iv(this.addr,e),yn(t,e)}}function gM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function _M(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2uiv(this.addr,e),yn(t,e)}}function xM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;r.uniform3uiv(this.addr,e),yn(t,e)}}function yM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4uiv(this.addr,e),yn(t,e)}}function vM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?zg:kg;t.setTexture2D(e||s,i)}function bM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hg,i)}function MM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gg,i)}function SM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vg,i)}function TM(r){switch(r){case 5126:return sM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return uM;case 35676:return hM;case 5124:case 35670:return fM;case 35667:case 35671:return dM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return _M;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function wM(r,e){r.uniform1fv(this.addr,e)}function AM(r,e){let t=qo(e,this.size,2);r.uniform2fv(this.addr,t)}function EM(r,e){let t=qo(e,this.size,3);r.uniform3fv(this.addr,t)}function RM(r,e){let t=qo(e,this.size,4);r.uniform4fv(this.addr,t)}function CM(r,e){let t=qo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function PM(r,e){let t=qo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function LM(r,e){let t=qo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function IM(r,e){r.uniform1iv(this.addr,e)}function DM(r,e){r.uniform2iv(this.addr,e)}function NM(r,e){r.uniform3iv(this.addr,e)}function UM(r,e){r.uniform4iv(this.addr,e)}function OM(r,e){r.uniform1uiv(this.addr,e)}function FM(r,e){r.uniform2uiv(this.addr,e)}function BM(r,e){r.uniform3uiv(this.addr,e)}function kM(r,e){r.uniform4uiv(this.addr,e)}function zM(r,e,t){let n=this.cache,i=e.length,s=Yc(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kg,s[o])}function VM(r,e,t){let n=this.cache,i=e.length,s=Yc(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hg,s[o])}function HM(r,e,t){let n=this.cache,i=e.length,s=Yc(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gg,s[o])}function GM(r,e,t){let n=this.cache,i=e.length,s=Yc(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Vg,s[o])}function WM(r){switch(r){case 5126:return wM;case 35664:return AM;case 35665:return EM;case 35666:return RM;case 35674:return CM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return IM;case 35667:case 35671:return DM;case 35668:case 35672:return NM;case 35669:case 35673:return UM;case 5125:return OM;case 36294:return FM;case 36295:return BM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}var Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}},Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WM(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Ym(r,e){r.seq.push(e),r.map[e.id]=e}function XM(r,e,t){let n=r.name,i=n.length;for(Th.lastIndex=0;;){let s=Th.exec(n),o=Th.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ym(t,c===void 0?new Wh(a,r,e):new Xh(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new qh(a),Ym(t,h)),t=h}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);XM(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Zm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var qM=37297,YM=0;function ZM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function KM(r){let e=At.getPrimaries(At.workingColorSpace),t=At.getPrimaries(r),n;switch(e===t?n="":e===pc&&t===dc?n="LinearDisplayP3ToLinearSRGB":e===dc&&t===pc&&(n="LinearSRGBToLinearDisplayP3"),r){case gn:case qc:return[n,"LinearTransferOETF"];case Tt:case yf:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Km(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+ZM(r.getShaderSource(e),o)}else return i}function JM(r,e){let t=KM(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $M(r,e){let t;switch(e){case ty:t="Linear";break;case ny:t="Reinhard";break;case iy:t="OptimizedCineon";break;case ry:t="ACESFilmic";break;case oy:t="AgX";break;case sy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function jM(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Eo).join(`
`)}function QM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Eo).join(`
`)}function eS(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tS(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Eo(r){return r!==""}function Jm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $m(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(r){return r.replace(nS,rS)}var iS=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function rS(r,e){let t=st[e];if(t===void 0){let n=iS.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}var sS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jm(r){return r.replace(sS,oS)}function oS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qm(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aS(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Cx?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===vr&&(e="SHADOWMAP_TYPE_VSM"),e}function lS(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Po:case Lo:e="ENVMAP_TYPE_CUBE";break;case Gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cS(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Lo:e="ENVMAP_MODE_REFRACTION";break}return e}function uS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Hc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qx:e="ENVMAP_BLENDING_MIX";break;case ey:e="ENVMAP_BLENDING_ADD";break}return e}function hS(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fS(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=aS(t),c=lS(t),u=cS(t),h=uS(t),f=hS(t),d=t.isWebGL2?"":jM(t),g=QM(t),_=eS(s),p=i.createProgram(),m,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Eo).join(`
`),m.length>0&&(m+=`
`),b=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Eo).join(`
`),b.length>0&&(b+=`
`)):(m=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),b=[d,Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jr?"#define TONE_MAPPING":"",t.toneMapping!==jr?st.tonemapping_pars_fragment:"",t.toneMapping!==jr?$M("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,JM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Yh(o),o=Jm(o,t),o=$m(o,t),a=Yh(a),a=Jm(a,t),a=$m(a,t),o=jm(o),a=jm(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=y+m+o,A=y+b+a,T=Zm(i,i.VERTEX_SHADER,v),S=Zm(i,i.FRAGMENT_SHADER,A);i.attachShader(p,T),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function O(L){if(r.debug.checkShaderErrors){let k=i.getProgramInfoLog(p).trim(),D=i.getShaderInfoLog(T).trim(),N=i.getShaderInfoLog(S).trim(),B=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,T,S);else{let Q=Km(i,T,"vertex"),ee=Km(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+Q+`
`+ee)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||N==="")&&(G=!1);G&&(L.diagnostics={runnable:B,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:b}})}i.deleteShader(T),i.deleteShader(S),x=new Co(i,p),M=tS(i,p)}let x;this.getUniforms=function(){return x===void 0&&O(this),x};let M;this.getAttributes=function(){return M===void 0&&O(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,qM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=S,this}var dS=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kh(e),t.set(e,n)),n}},Kh=class{constructor(e){this.id=dS++,this.code=e,this.usedTimes=0}};function pS(r,e,t,n,i,s,o){let a=new Fa,l=new Zh,c=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function p(x,M,P,L,k){let D=L.fog,N=k.geometry,B=x.isMeshStandardMaterial?L.environment:null,G=(x.isMeshStandardMaterial?t:e).get(x.envMap||B),Q=G&&G.mapping===Gc?G.image.height:null,ee=g[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let U=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,re=U!==void 0?U.length:0,ge=0;N.morphAttributes.position!==void 0&&(ge=1),N.morphAttributes.normal!==void 0&&(ge=2),N.morphAttributes.color!==void 0&&(ge=3);let te,F,ue,we;if(ee){let Pe=ir[ee];te=Pe.vertexShader,F=Pe.fragmentShader}else te=x.vertexShader,F=x.fragmentShader,l.update(x),ue=l.getVertexShaderID(x),we=l.getFragmentShaderID(x);let ve=r.getRenderTarget(),Ce=k.isInstancedMesh===!0,Oe=k.isBatchedMesh===!0,ke=!!x.map,qe=!!x.matcap,K=!!G,Ke=!!x.aoMap,be=!!x.lightMap,Ie=!!x.bumpMap,Ae=!!x.normalMap,j=!!x.displacementMap,Ve=!!x.emissiveMap,I=!!x.metalnessMap,w=!!x.roughnessMap,q=x.anisotropy>0,le=x.clearcoat>0,se=x.iridescence>0,ae=x.sheen>0,Me=x.transmission>0,_e=q&&!!x.anisotropyMap,me=le&&!!x.clearcoatMap,Fe=le&&!!x.clearcoatNormalMap,Ye=le&&!!x.clearcoatRoughnessMap,oe=se&&!!x.iridescenceMap,Je=se&&!!x.iridescenceThicknessMap,Be=ae&&!!x.sheenColorMap,je=ae&&!!x.sheenRoughnessMap,Ne=!!x.specularMap,Ee=!!x.specularColorMap,$e=!!x.specularIntensityMap,ie=Me&&!!x.transmissionMap,_t=Me&&!!x.thicknessMap,Se=!!x.gradientMap,he=!!x.alphaMap,z=x.alphaTest>0,de=!!x.alphaHash,pe=!!x.extensions,He=!!N.attributes.uv1,ce=!!N.attributes.uv2,rt=!!N.attributes.uv3,xt=jr;return x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(xt=r.toneMapping),{isWebGL2:u,shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:F,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Oe,instancing:Ce,instancingColor:Ce&&k.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ve===null?r.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:gn,map:ke,matcap:qe,envMap:K,envMapMode:K&&G.mapping,envMapCubeUVHeight:Q,aoMap:Ke,lightMap:be,bumpMap:Ie,normalMap:Ae,displacementMap:f&&j,emissiveMap:Ve,normalMapObjectSpace:Ae&&x.normalMapType===yy,normalMapTangentSpace:Ae&&x.normalMapType===Xc,metalnessMap:I,roughnessMap:w,anisotropy:q,anisotropyMap:_e,clearcoat:le,clearcoatMap:me,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Ye,iridescence:se,iridescenceMap:oe,iridescenceThicknessMap:Je,sheen:ae,sheenColorMap:Be,sheenRoughnessMap:je,specularMap:Ne,specularColorMap:Ee,specularIntensityMap:$e,transmission:Me,transmissionMap:ie,thicknessMap:_t,gradientMap:Se,opaque:x.transparent===!1&&x.blending===$r,alphaMap:he,alphaTest:z,alphaHash:de,combine:x.combine,mapUv:ke&&_(x.map.channel),aoMapUv:Ke&&_(x.aoMap.channel),lightMapUv:be&&_(x.lightMap.channel),bumpMapUv:Ie&&_(x.bumpMap.channel),normalMapUv:Ae&&_(x.normalMap.channel),displacementMapUv:j&&_(x.displacementMap.channel),emissiveMapUv:Ve&&_(x.emissiveMap.channel),metalnessMapUv:I&&_(x.metalnessMap.channel),roughnessMapUv:w&&_(x.roughnessMap.channel),anisotropyMapUv:_e&&_(x.anisotropyMap.channel),clearcoatMapUv:me&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:je&&_(x.sheenRoughnessMap.channel),specularMapUv:Ne&&_(x.specularMap.channel),specularColorMapUv:Ee&&_(x.specularColorMap.channel),specularIntensityMapUv:$e&&_(x.specularIntensityMap.channel),transmissionMapUv:ie&&_(x.transmissionMap.channel),thicknessMapUv:_t&&_(x.thicknessMap.channel),alphaMapUv:he&&_(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ae||q),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:ce,vertexUv3s:rt,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(ke||he),fog:!!D,useFog:x.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:k.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:xt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===ci,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:pe&&x.extensions.derivatives===!0,extensionFragDepth:pe&&x.extensions.fragDepth===!0,extensionDrawBuffers:pe&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function m(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(b(M,x),y(M,x),M.push(r.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function b(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function y(x,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function v(x){let M=g[x.type],P;if(M){let L=ir[M];P=iv.clone(L.uniforms)}else P=x.uniforms;return P}function A(x,M){let P;for(let L=0,k=c.length;L<k;L++){let D=c[L];if(D.cacheKey===M){P=D,++P.usedTimes;break}}return P===void 0&&(P=new fS(r,M,x,s),c.push(P)),P}function T(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),x.destroy()}}function S(x){l.remove(x)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:O}}function mS(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function gS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function eg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function tg(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,p){let m=r[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},r[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),e++,m}function a(h,f,d,g,_,p){let m=o(h,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(h,f,d,g,_,p){let m=o(h,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||gS),n.length>1&&n.sort(f||eg),i.length>1&&i.sort(f||eg)}function u(){for(let h=e,f=r.length;h<f;h++){let d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function _S(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new tg,r.set(n,[o])):i>=s.length?(o=new tg,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function xS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ze};break;case"SpotLight":t={position:new H,direction:new H,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new H,halfWidth:new H,halfHeight:new H};break}return r[e.id]=t,t}}}function yS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var vS=0;function bS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function MS(r,e){let t=new xS,n=yS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new H);let s=new H,o=new at,a=new at;function l(u,h){let f=0,d=0,g=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let _=0,p=0,m=0,b=0,y=0,v=0,A=0,T=0,S=0,O=0,x=0;u.sort(bS);let M=h===!0?Math.PI:1;for(let L=0,k=u.length;L<k;L++){let D=u[L],N=D.color,B=D.intensity,G=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=N.r*B*M,d+=N.g*B*M,g+=N.b*B*M;else if(D.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(D.sh.coefficients[ee],B);x++}else if(D.isDirectionalLight){let ee=t.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity*M),D.castShadow){let U=D.shadow,re=n.get(D);re.shadowBias=U.bias,re.shadowNormalBias=U.normalBias,re.shadowRadius=U.radius,re.shadowMapSize=U.mapSize,i.directionalShadow[_]=re,i.directionalShadowMap[_]=Q,i.directionalShadowMatrix[_]=D.shadow.matrix,v++}i.directional[_]=ee,_++}else if(D.isSpotLight){let ee=t.get(D);ee.position.setFromMatrixPosition(D.matrixWorld),ee.color.copy(N).multiplyScalar(B*M),ee.distance=G,ee.coneCos=Math.cos(D.angle),ee.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ee.decay=D.decay,i.spot[m]=ee;let U=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,U.updateMatrices(D),D.castShadow&&O++),i.spotLightMatrix[m]=U.matrix,D.castShadow){let re=n.get(D);re.shadowBias=U.bias,re.shadowNormalBias=U.normalBias,re.shadowRadius=U.radius,re.shadowMapSize=U.mapSize,i.spotShadow[m]=re,i.spotShadowMap[m]=Q,T++}m++}else if(D.isRectAreaLight){let ee=t.get(D);ee.color.copy(N).multiplyScalar(B),ee.halfWidth.set(D.width*.5,0,0),ee.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=ee,b++}else if(D.isPointLight){let ee=t.get(D);if(ee.color.copy(D.color).multiplyScalar(D.intensity*M),ee.distance=D.distance,ee.decay=D.decay,D.castShadow){let U=D.shadow,re=n.get(D);re.shadowBias=U.bias,re.shadowNormalBias=U.normalBias,re.shadowRadius=U.radius,re.shadowMapSize=U.mapSize,re.shadowCameraNear=U.camera.near,re.shadowCameraFar=U.camera.far,i.pointShadow[p]=re,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=D.shadow.matrix,A++}i.point[p]=ee,p++}else if(D.isHemisphereLight){let ee=t.get(D);ee.skyColor.copy(D.color).multiplyScalar(B*M),ee.groundColor.copy(D.groundColor).multiplyScalar(B*M),i.hemi[y]=ee,y++}}b>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let P=i.hash;(P.directionalLength!==_||P.pointLength!==p||P.spotLength!==m||P.rectAreaLength!==b||P.hemiLength!==y||P.numDirectionalShadows!==v||P.numPointShadows!==A||P.numSpotShadows!==T||P.numSpotMaps!==S||P.numLightProbes!==x)&&(i.directional.length=_,i.spot.length=m,i.rectArea.length=b,i.point.length=p,i.hemi.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+S-O,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=x,P.directionalLength=_,P.pointLength=p,P.spotLength=m,P.rectAreaLength=b,P.hemiLength=y,P.numDirectionalShadows=v,P.numPointShadows=A,P.numSpotShadows=T,P.numSpotMaps=S,P.numLightProbes=x,i.version=vS++)}function c(u,h){let f=0,d=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let b=0,y=u.length;b<y;b++){let v=u[b];if(v.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(v.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function ng(r,e){let t=new MS(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function SS(r,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new ng(r,e),t.set(s,[l])):o>=a.length?(l=new ng(r,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Jh=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_y,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$h=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},TS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function AS(r,e,t){let n=new Ba,i=new ot,s=new ot,o=new Dt,a=new Jh({depthPacking:xy}),l=new $h,c={},u=t.maxTextureSize,h={[sr]:ci,[ci]:sr,[Jn]:Jn},f=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:TS,fragmentShader:wS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let m=this.type;this.render=function(T,S,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let x=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Jr),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=m!==vr&&this.type===vr,D=m===vr&&this.type!==vr;for(let N=0,B=T.length;N<B;N++){let G=T[N],Q=G.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let ee=Q.getFrameExtents();if(i.multiply(ee),s.copy(Q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ee.x),i.x=s.x*ee.x,Q.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ee.y),i.y=s.y*ee.y,Q.mapSize.y=s.y)),Q.map===null||k===!0||D===!0){let re=this.type!==vr?{minFilter:mn,magFilter:mn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Tr(i.x,i.y,re),Q.map.texture.name=G.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();let U=Q.getViewportCount();for(let re=0;re<U;re++){let ge=Q.getViewport(re);o.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),L.viewport(o),Q.updateMatrices(G,re),n=Q.getFrustum(),v(S,O,Q.camera,G,this.type)}Q.isPointLightShadow!==!0&&this.type===vr&&b(Q,O),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(x,M,P)};function b(T,S){let O=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tr(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,O,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,O,d,_,null)}function y(T,S,O,x){let M=null,P=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=O.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=M.uuid,k=S.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let N=D[k];N===void 0&&(N=M.clone(),D[k]=N,S.addEventListener("dispose",A)),M=N}if(M.visible=S.visible,M.wireframe=S.wireframe,x===vr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=r.properties.get(M);L.light=O}return M}function v(T,S,O,x,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===vr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let k=e.update(T),D=T.material;if(Array.isArray(D)){let N=k.groups;for(let B=0,G=N.length;B<G;B++){let Q=N[B],ee=D[Q.materialIndex];if(ee&&ee.visible){let U=y(T,ee,x,M);T.onBeforeShadow(r,T,S,O,k,U,Q),r.renderBufferDirect(O,null,k,U,T,Q),T.onAfterShadow(r,T,S,O,k,U,Q)}}}else if(D.visible){let N=y(T,D,x,M);T.onBeforeShadow(r,T,S,O,k,N,null),r.renderBufferDirect(O,null,k,N,T,null),T.onAfterShadow(r,T,S,O,k,N,null)}}let L=T.children;for(let k=0,D=L.length;k<D;k++)v(L[k],S,O,x,M)}function A(T){T.target.removeEventListener("dispose",A);for(let O in c){let x=c[O],M=T.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}function ES(r,e,t){let n=t.isWebGL2;function i(){let z=!1,de=new Dt,pe=null,He=new Dt(0,0,0,0);return{setMask:function(ce){pe!==ce&&!z&&(r.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){z=ce},setClear:function(ce,rt,xt,Ue,Pe){Pe===!0&&(ce*=Ue,rt*=Ue,xt*=Ue),de.set(ce,rt,xt,Ue),He.equals(de)===!1&&(r.clearColor(ce,rt,xt,Ue),He.copy(de))},reset:function(){z=!1,pe=null,He.set(-1,0,0,0)}}}function s(){let z=!1,de=null,pe=null,He=null;return{setTest:function(ce){ce?Oe(r.DEPTH_TEST):ke(r.DEPTH_TEST)},setMask:function(ce){de!==ce&&!z&&(r.depthMask(ce),de=ce)},setFunc:function(ce){if(pe!==ce){switch(ce){case qx:r.depthFunc(r.NEVER);break;case Yx:r.depthFunc(r.ALWAYS);break;case Zx:r.depthFunc(r.LESS);break;case uc:r.depthFunc(r.LEQUAL);break;case Kx:r.depthFunc(r.EQUAL);break;case Jx:r.depthFunc(r.GEQUAL);break;case $x:r.depthFunc(r.GREATER);break;case jx:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=ce}},setLocked:function(ce){z=ce},setClear:function(ce){He!==ce&&(r.clearDepth(ce),He=ce)},reset:function(){z=!1,de=null,pe=null,He=null}}}function o(){let z=!1,de=null,pe=null,He=null,ce=null,rt=null,xt=null,Ue=null,Pe=null;return{setTest:function(ze){z||(ze?Oe(r.STENCIL_TEST):ke(r.STENCIL_TEST))},setMask:function(ze){de!==ze&&!z&&(r.stencilMask(ze),de=ze)},setFunc:function(ze,fe,Xe){(pe!==ze||He!==fe||ce!==Xe)&&(r.stencilFunc(ze,fe,Xe),pe=ze,He=fe,ce=Xe)},setOp:function(ze,fe,Xe){(rt!==ze||xt!==fe||Ue!==Xe)&&(r.stencilOp(ze,fe,Xe),rt=ze,xt=fe,Ue=Xe)},setLocked:function(ze){z=ze},setClear:function(ze){Pe!==ze&&(r.clearStencil(ze),Pe=ze)},reset:function(){z=!1,de=null,pe=null,He=null,ce=null,rt=null,xt=null,Ue=null,Pe=null}}}let a=new i,l=new s,c=new o,u=new WeakMap,h=new WeakMap,f={},d={},g=new WeakMap,_=[],p=null,m=!1,b=null,y=null,v=null,A=null,T=null,S=null,O=null,x=new Ze(0,0,0),M=0,P=!1,L=null,k=null,D=null,N=null,B=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ee=0,U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(U)[1]),Q=ee>=1):U.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),Q=ee>=2);let re=null,ge={},te=r.getParameter(r.SCISSOR_BOX),F=r.getParameter(r.VIEWPORT),ue=new Dt().fromArray(te),we=new Dt().fromArray(F);function ve(z,de,pe,He){let ce=new Uint8Array(4),rt=r.createTexture();r.bindTexture(z,rt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let xt=0;xt<pe;xt++)n&&(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)?r.texImage3D(de,0,r.RGBA,1,1,He,0,r.RGBA,r.UNSIGNED_BYTE,ce):r.texImage2D(de+xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ce);return rt}let Ce={};Ce[r.TEXTURE_2D]=ve(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ce[r.TEXTURE_2D_ARRAY]=ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Oe(r.DEPTH_TEST),l.setFunc(uc),Ve(!1),I(Fp),Oe(r.CULL_FACE),Ae(Jr);function Oe(z){f[z]!==!0&&(r.enable(z),f[z]=!0)}function ke(z){f[z]!==!1&&(r.disable(z),f[z]=!1)}function qe(z,de){return d[z]!==de?(r.bindFramebuffer(z,de),d[z]=de,n&&(z===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=de),z===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=de)),!0):!1}function K(z,de){let pe=_,He=!1;if(z)if(pe=g.get(de),pe===void 0&&(pe=[],g.set(de,pe)),z.isWebGLMultipleRenderTargets){let ce=z.texture;if(pe.length!==ce.length||pe[0]!==r.COLOR_ATTACHMENT0){for(let rt=0,xt=ce.length;rt<xt;rt++)pe[rt]=r.COLOR_ATTACHMENT0+rt;pe.length=ce.length,He=!0}}else pe[0]!==r.COLOR_ATTACHMENT0&&(pe[0]=r.COLOR_ATTACHMENT0,He=!0);else pe[0]!==r.BACK&&(pe[0]=r.BACK,He=!0);He&&(t.isWebGL2?r.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function Ke(z){return p!==z?(r.useProgram(z),p=z,!0):!1}let be={[Cs]:r.FUNC_ADD,[Lx]:r.FUNC_SUBTRACT,[Ix]:r.FUNC_REVERSE_SUBTRACT};if(n)be[zp]=r.MIN,be[Vp]=r.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(be[zp]=z.MIN_EXT,be[Vp]=z.MAX_EXT)}let Ie={[Dx]:r.ZERO,[Nx]:r.ONE,[Ux]:r.SRC_COLOR,[Dh]:r.SRC_ALPHA,[Vx]:r.SRC_ALPHA_SATURATE,[kx]:r.DST_COLOR,[Fx]:r.DST_ALPHA,[Ox]:r.ONE_MINUS_SRC_COLOR,[Nh]:r.ONE_MINUS_SRC_ALPHA,[zx]:r.ONE_MINUS_DST_COLOR,[Bx]:r.ONE_MINUS_DST_ALPHA,[Hx]:r.CONSTANT_COLOR,[Gx]:r.ONE_MINUS_CONSTANT_COLOR,[Wx]:r.CONSTANT_ALPHA,[Xx]:r.ONE_MINUS_CONSTANT_ALPHA};function Ae(z,de,pe,He,ce,rt,xt,Ue,Pe,ze){if(z===Jr){m===!0&&(ke(r.BLEND),m=!1);return}if(m===!1&&(Oe(r.BLEND),m=!0),z!==Px){if(z!==b||ze!==P){if((y!==Cs||T!==Cs)&&(r.blendEquation(r.FUNC_ADD),y=Cs,T=Cs),ze)switch(z){case $r:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cc:r.blendFunc(r.ONE,r.ONE);break;case Bp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kp:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case $r:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kp:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,A=null,S=null,O=null,x.set(0,0,0),M=0,b=z,P=ze}return}ce=ce||de,rt=rt||pe,xt=xt||He,(de!==y||ce!==T)&&(r.blendEquationSeparate(be[de],be[ce]),y=de,T=ce),(pe!==v||He!==A||rt!==S||xt!==O)&&(r.blendFuncSeparate(Ie[pe],Ie[He],Ie[rt],Ie[xt]),v=pe,A=He,S=rt,O=xt),(Ue.equals(x)===!1||Pe!==M)&&(r.blendColor(Ue.r,Ue.g,Ue.b,Pe),x.copy(Ue),M=Pe),b=z,P=!1}function j(z,de){z.side===Jn?ke(r.CULL_FACE):Oe(r.CULL_FACE);let pe=z.side===ci;de&&(pe=!pe),Ve(pe),z.blending===$r&&z.transparent===!1?Ae(Jr):Ae(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let He=z.stencilWrite;c.setTest(He),He&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),q(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Oe(r.SAMPLE_ALPHA_TO_COVERAGE):ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(z){L!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),L=z)}function I(z){z!==Ex?(Oe(r.CULL_FACE),z!==k&&(z===Fp?r.cullFace(r.BACK):z===Rx?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ke(r.CULL_FACE),k=z}function w(z){z!==D&&(Q&&r.lineWidth(z),D=z)}function q(z,de,pe){z?(Oe(r.POLYGON_OFFSET_FILL),(N!==de||B!==pe)&&(r.polygonOffset(de,pe),N=de,B=pe)):ke(r.POLYGON_OFFSET_FILL)}function le(z){z?Oe(r.SCISSOR_TEST):ke(r.SCISSOR_TEST)}function se(z){z===void 0&&(z=r.TEXTURE0+G-1),re!==z&&(r.activeTexture(z),re=z)}function ae(z,de,pe){pe===void 0&&(re===null?pe=r.TEXTURE0+G-1:pe=re);let He=ge[pe];He===void 0&&(He={type:void 0,texture:void 0},ge[pe]=He),(He.type!==z||He.texture!==de)&&(re!==pe&&(r.activeTexture(pe),re=pe),r.bindTexture(z,de||Ce[z]),He.type=z,He.texture=de)}function Me(){let z=ge[re];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _e(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ye(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Je(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function je(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $e(z){ue.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function ie(z){we.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),we.copy(z))}function _t(z,de){let pe=h.get(de);pe===void 0&&(pe=new WeakMap,h.set(de,pe));let He=pe.get(z);He===void 0&&(He=r.getUniformBlockIndex(de,z.name),pe.set(z,He))}function Se(z,de){let He=h.get(de).get(z);u.get(de)!==He&&(r.uniformBlockBinding(de,He,z.__bindingPointIndex),u.set(de,He))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},re=null,ge={},d={},g=new WeakMap,_=[],p=null,m=!1,b=null,y=null,v=null,A=null,T=null,S=null,O=null,x=new Ze(0,0,0),M=0,P=!1,L=null,k=null,D=null,N=null,B=null,ue.set(0,0,r.canvas.width,r.canvas.height),we.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Oe,disable:ke,bindFramebuffer:qe,drawBuffers:K,useProgram:Ke,setBlending:Ae,setMaterial:j,setFlipSided:Ve,setCullFace:I,setLineWidth:w,setPolygonOffset:q,setScissorTest:le,activeTexture:se,bindTexture:ae,unbindTexture:Me,compressedTexImage2D:_e,compressedTexImage3D:me,texImage2D:Ne,texImage3D:Ee,updateUBOMapping:_t,uniformBlockBinding:Se,texStorage2D:Be,texStorage3D:je,texSubImage2D:Fe,texSubImage3D:Ye,compressedTexSubImage2D:oe,compressedTexSubImage3D:Je,scissor:$e,viewport:ie,reset:he}}function RS(r,e,t,n,i,s,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return d?new OffscreenCanvas(I,w):Oa("canvas")}function _(I,w,q,le){let se=1;if((I.width>le||I.height>le)&&(se=le/Math.max(I.width,I.height)),se<1||w===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let ae=w?gc:Math.floor,Me=ae(se*I.width),_e=ae(se*I.height);h===void 0&&(h=g(Me,_e));let me=q?g(Me,_e):h;return me.width=Me,me.height=_e,me.getContext("2d").drawImage(I,0,0,Me,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Me+"x"+_e+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function p(I){return kh(I.width)&&kh(I.height)}function m(I){return a?!1:I.wrapS!==vi||I.wrapT!==vi||I.minFilter!==mn&&I.minFilter!==An}function b(I,w){return I.generateMipmaps&&w&&I.minFilter!==mn&&I.minFilter!==An}function y(I){r.generateMipmap(I)}function v(I,w,q,le,se=!1){if(a===!1)return w;if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=w;if(w===r.RED&&(q===r.FLOAT&&(ae=r.R32F),q===r.HALF_FLOAT&&(ae=r.R16F),q===r.UNSIGNED_BYTE&&(ae=r.R8)),w===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(ae=r.R8UI),q===r.UNSIGNED_SHORT&&(ae=r.R16UI),q===r.UNSIGNED_INT&&(ae=r.R32UI),q===r.BYTE&&(ae=r.R8I),q===r.SHORT&&(ae=r.R16I),q===r.INT&&(ae=r.R32I)),w===r.RG&&(q===r.FLOAT&&(ae=r.RG32F),q===r.HALF_FLOAT&&(ae=r.RG16F),q===r.UNSIGNED_BYTE&&(ae=r.RG8)),w===r.RGBA){let Me=se?fc:At.getTransfer(le);q===r.FLOAT&&(ae=r.RGBA32F),q===r.HALF_FLOAT&&(ae=r.RGBA16F),q===r.UNSIGNED_BYTE&&(ae=Me===zt?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(ae=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(ae=r.RGB5_A1)}return(ae===r.R16F||ae===r.R32F||ae===r.RG16F||ae===r.RG32F||ae===r.RGBA16F||ae===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function A(I,w,q){return b(I,q)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){return I===mn||I===hc||I===Ca?r.NEAREST:r.LINEAR}function S(I){let w=I.target;w.removeEventListener("dispose",S),x(w),w.isVideoTexture&&u.delete(w)}function O(I){let w=I.target;w.removeEventListener("dispose",O),P(w)}function x(I){let w=n.get(I);if(w.__webglInit===void 0)return;let q=I.source,le=f.get(q);if(le){let se=le[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(I),Object.keys(le).length===0&&f.delete(q)}n.remove(I)}function M(I){let w=n.get(I);r.deleteTexture(w.__webglTexture);let q=I.source,le=f.get(q);delete le[w.__cacheKey],o.memory.textures--}function P(I){let w=I.texture,q=n.get(I),le=n.get(w);if(le.__webglTexture!==void 0&&(r.deleteTexture(le.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(q.__webglFramebuffer[se]))for(let ae=0;ae<q.__webglFramebuffer[se].length;ae++)r.deleteFramebuffer(q.__webglFramebuffer[se][ae]);else r.deleteFramebuffer(q.__webglFramebuffer[se]);q.__webglDepthbuffer&&r.deleteRenderbuffer(q.__webglDepthbuffer[se])}else{if(Array.isArray(q.__webglFramebuffer))for(let se=0;se<q.__webglFramebuffer.length;se++)r.deleteFramebuffer(q.__webglFramebuffer[se]);else r.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&r.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&r.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let se=0;se<q.__webglColorRenderbuffer.length;se++)q.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(q.__webglColorRenderbuffer[se]);q.__webglDepthRenderbuffer&&r.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let se=0,ae=w.length;se<ae;se++){let Me=n.get(w[se]);Me.__webglTexture&&(r.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(w[se])}n.remove(w),n.remove(I)}let L=0;function k(){L=0}function D(){let I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function N(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function B(I,w){let q=n.get(I);if(I.isVideoTexture&&j(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(q,I,w);return}}t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+w)}function G(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){ue(q,I,w);return}t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+w)}function Q(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){ue(q,I,w);return}t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+w)}function ee(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){we(q,I,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+w)}let U={[Ns]:r.REPEAT,[vi]:r.CLAMP_TO_EDGE,[Na]:r.MIRRORED_REPEAT},re={[mn]:r.NEAREST,[hc]:r.NEAREST_MIPMAP_NEAREST,[Ca]:r.NEAREST_MIPMAP_LINEAR,[An]:r.LINEAR,[_f]:r.LINEAR_MIPMAP_NEAREST,[es]:r.LINEAR_MIPMAP_LINEAR},ge={[vy]:r.NEVER,[Ay]:r.ALWAYS,[by]:r.LESS,[Dg]:r.LEQUAL,[My]:r.EQUAL,[wy]:r.GEQUAL,[Sy]:r.GREATER,[Ty]:r.NOTEQUAL};function te(I,w,q){if(q?(r.texParameteri(I,r.TEXTURE_WRAP_S,U[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,U[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,U[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,re[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,re[w.minFilter])):(r.texParameteri(I,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(I,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(w.wrapS!==vi||w.wrapT!==vi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(I,r.TEXTURE_MAG_FILTER,T(w.magFilter)),r.texParameteri(I,r.TEXTURE_MIN_FILTER,T(w.minFilter)),w.minFilter!==mn&&w.minFilter!==An&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===mn||w.minFilter!==Ca&&w.minFilter!==es||w.type===Mr&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===Ua&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(r.texParameterf(I,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function F(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let le=w.source,se=f.get(le);se===void 0&&(se={},f.set(le,se));let ae=N(w);if(ae!==I.__cacheKey){se[ae]===void 0&&(se[ae]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),se[ae].usedTimes++;let Me=se[I.__cacheKey];Me!==void 0&&(se[I.__cacheKey].usedTimes--,Me.usedTimes===0&&M(w)),I.__cacheKey=ae,I.__webglTexture=se[ae].texture}return q}function ue(I,w,q){let le=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=r.TEXTURE_3D);let se=F(I,w),ae=w.source;t.bindTexture(le,I.__webglTexture,r.TEXTURE0+q);let Me=n.get(ae);if(ae.version!==Me.__version||se===!0){t.activeTexture(r.TEXTURE0+q);let _e=At.getPrimaries(At.workingColorSpace),me=w.colorSpace===Ni?null:At.getPrimaries(w.colorSpace),Fe=w.colorSpace===Ni||_e===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ye=m(w)&&p(w.image)===!1,oe=_(w.image,Ye,!1,i.maxTextureSize);oe=Ve(w,oe);let Je=p(oe)||a,Be=s.convert(w.format,w.colorSpace),je=s.convert(w.type),Ne=v(w.internalFormat,Be,je,w.colorSpace,w.isVideoTexture);te(le,w,Je);let Ee,$e=w.mipmaps,ie=a&&w.isVideoTexture!==!0&&Ne!==Pg,_t=Me.__version===void 0||se===!0,Se=A(w,oe,Je);if(w.isDepthTexture)Ne=r.DEPTH_COMPONENT,a?w.type===Mr?Ne=r.DEPTH_COMPONENT32F:w.type===Zr?Ne=r.DEPTH_COMPONENT24:w.type===Ls?Ne=r.DEPTH24_STENCIL8:Ne=r.DEPTH_COMPONENT16:w.type===Mr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Is&&Ne===r.DEPTH_COMPONENT&&w.type!==xf&&w.type!==Zr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Zr,je=s.convert(w.type)),w.format===Io&&Ne===r.DEPTH_COMPONENT&&(Ne=r.DEPTH_STENCIL,w.type!==Ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Ls,je=s.convert(w.type))),_t&&(ie?t.texStorage2D(r.TEXTURE_2D,1,Ne,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,Ne,oe.width,oe.height,0,Be,je,null));else if(w.isDataTexture)if($e.length>0&&Je){ie&&_t&&t.texStorage2D(r.TEXTURE_2D,Se,Ne,$e[0].width,$e[0].height);for(let he=0,z=$e.length;he<z;he++)Ee=$e[he],ie?t.texSubImage2D(r.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Be,je,Ee.data):t.texImage2D(r.TEXTURE_2D,he,Ne,Ee.width,Ee.height,0,Be,je,Ee.data);w.generateMipmaps=!1}else ie?(_t&&t.texStorage2D(r.TEXTURE_2D,Se,Ne,oe.width,oe.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe.width,oe.height,Be,je,oe.data)):t.texImage2D(r.TEXTURE_2D,0,Ne,oe.width,oe.height,0,Be,je,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&_t&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,Ne,$e[0].width,$e[0].height,oe.depth);for(let he=0,z=$e.length;he<z;he++)Ee=$e[he],w.format!==Di?Be!==null?ie?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,oe.depth,Be,Ee.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,he,Ne,Ee.width,Ee.height,oe.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?t.texSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,oe.depth,Be,je,Ee.data):t.texImage3D(r.TEXTURE_2D_ARRAY,he,Ne,Ee.width,Ee.height,oe.depth,0,Be,je,Ee.data)}else{ie&&_t&&t.texStorage2D(r.TEXTURE_2D,Se,Ne,$e[0].width,$e[0].height);for(let he=0,z=$e.length;he<z;he++)Ee=$e[he],w.format!==Di?Be!==null?ie?t.compressedTexSubImage2D(r.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Be,Ee.data):t.compressedTexImage2D(r.TEXTURE_2D,he,Ne,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?t.texSubImage2D(r.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Be,je,Ee.data):t.texImage2D(r.TEXTURE_2D,he,Ne,Ee.width,Ee.height,0,Be,je,Ee.data)}else if(w.isDataArrayTexture)ie?(_t&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Se,Ne,oe.width,oe.height,oe.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Be,je,oe.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ne,oe.width,oe.height,oe.depth,0,Be,je,oe.data);else if(w.isData3DTexture)ie?(_t&&t.texStorage3D(r.TEXTURE_3D,Se,Ne,oe.width,oe.height,oe.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Be,je,oe.data)):t.texImage3D(r.TEXTURE_3D,0,Ne,oe.width,oe.height,oe.depth,0,Be,je,oe.data);else if(w.isFramebufferTexture){if(_t)if(ie)t.texStorage2D(r.TEXTURE_2D,Se,Ne,oe.width,oe.height);else{let he=oe.width,z=oe.height;for(let de=0;de<Se;de++)t.texImage2D(r.TEXTURE_2D,de,Ne,he,z,0,Be,je,null),he>>=1,z>>=1}}else if($e.length>0&&Je){ie&&_t&&t.texStorage2D(r.TEXTURE_2D,Se,Ne,$e[0].width,$e[0].height);for(let he=0,z=$e.length;he<z;he++)Ee=$e[he],ie?t.texSubImage2D(r.TEXTURE_2D,he,0,0,Be,je,Ee):t.texImage2D(r.TEXTURE_2D,he,Ne,Be,je,Ee);w.generateMipmaps=!1}else ie?(_t&&t.texStorage2D(r.TEXTURE_2D,Se,Ne,oe.width,oe.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Be,je,oe)):t.texImage2D(r.TEXTURE_2D,0,Ne,Be,je,oe);b(w,Je)&&y(le),Me.__version=ae.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function we(I,w,q){if(w.image.length!==6)return;let le=F(I,w),se=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+q);let ae=n.get(se);if(se.version!==ae.__version||le===!0){t.activeTexture(r.TEXTURE0+q);let Me=At.getPrimaries(At.workingColorSpace),_e=w.colorSpace===Ni?null:At.getPrimaries(w.colorSpace),me=w.colorSpace===Ni||Me===_e?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ye=w.image[0]&&w.image[0].isDataTexture,oe=[];for(let he=0;he<6;he++)!Fe&&!Ye?oe[he]=_(w.image[he],!1,!0,i.maxCubemapSize):oe[he]=Ye?w.image[he].image:w.image[he],oe[he]=Ve(w,oe[he]);let Je=oe[0],Be=p(Je)||a,je=s.convert(w.format,w.colorSpace),Ne=s.convert(w.type),Ee=v(w.internalFormat,je,Ne,w.colorSpace),$e=a&&w.isVideoTexture!==!0,ie=ae.__version===void 0||le===!0,_t=A(w,Je,Be);te(r.TEXTURE_CUBE_MAP,w,Be);let Se;if(Fe){$e&&ie&&t.texStorage2D(r.TEXTURE_CUBE_MAP,_t,Ee,Je.width,Je.height);for(let he=0;he<6;he++){Se=oe[he].mipmaps;for(let z=0;z<Se.length;z++){let de=Se[z];w.format!==Di?je!==null?$e?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z,0,0,de.width,de.height,je,de.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z,Ee,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z,0,0,de.width,de.height,je,Ne,de.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z,Ee,de.width,de.height,0,je,Ne,de.data)}}}else{Se=w.mipmaps,$e&&ie&&(Se.length>0&&_t++,t.texStorage2D(r.TEXTURE_CUBE_MAP,_t,Ee,oe[0].width,oe[0].height));for(let he=0;he<6;he++)if(Ye){$e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,oe[he].width,oe[he].height,je,Ne,oe[he].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ee,oe[he].width,oe[he].height,0,je,Ne,oe[he].data);for(let z=0;z<Se.length;z++){let pe=Se[z].image[he].image;$e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z+1,0,0,pe.width,pe.height,je,Ne,pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z+1,Ee,pe.width,pe.height,0,je,Ne,pe.data)}}else{$e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je,Ne,oe[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ee,je,Ne,oe[he]);for(let z=0;z<Se.length;z++){let de=Se[z];$e?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z+1,0,0,je,Ne,de.image[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,z+1,Ee,je,Ne,de.image[he])}}}b(w,Be)&&y(r.TEXTURE_CUBE_MAP),ae.__version=se.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ve(I,w,q,le,se,ae){let Me=s.convert(q.format,q.colorSpace),_e=s.convert(q.type),me=v(q.internalFormat,Me,_e,q.colorSpace);if(!n.get(w).__hasExternalTextures){let Ye=Math.max(1,w.width>>ae),oe=Math.max(1,w.height>>ae);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,ae,me,Ye,oe,w.depth,0,Me,_e,null):t.texImage2D(se,ae,me,Ye,oe,0,Me,_e,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),Ae(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,se,n.get(q).__webglTexture,0,Ie(w)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,se,n.get(q).__webglTexture,ae),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(I,w,q){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer&&!w.stencilBuffer){let le=a===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(q||Ae(w)){let se=w.depthTexture;se&&se.isDepthTexture&&(se.type===Mr?le=r.DEPTH_COMPONENT32F:se.type===Zr&&(le=r.DEPTH_COMPONENT24));let ae=Ie(w);Ae(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,le,w.width,w.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,le,w.width,w.height)}else r.renderbufferStorage(r.RENDERBUFFER,le,w.width,w.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,I)}else if(w.depthBuffer&&w.stencilBuffer){let le=Ie(w);q&&Ae(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,r.DEPTH24_STENCIL8,w.width,w.height):Ae(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,r.DEPTH24_STENCIL8,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,I)}else{let le=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let se=0;se<le.length;se++){let ae=le[se],Me=s.convert(ae.format,ae.colorSpace),_e=s.convert(ae.type),me=v(ae.internalFormat,Me,_e,ae.colorSpace),Fe=Ie(w);q&&Ae(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Fe,me,w.width,w.height):Ae(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Fe,me,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,me,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Oe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let le=n.get(w.depthTexture).__webglTexture,se=Ie(w);if(w.depthTexture.format===Is)Ae(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,le,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,le,0);else if(w.depthTexture.format===Io)Ae(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,le,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ke(I){let w=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Oe(w.__webglFramebuffer,I)}else if(q){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]=r.createRenderbuffer(),Ce(w.__webglDepthbuffer[le],I,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=r.createRenderbuffer(),Ce(w.__webglDepthbuffer,I,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function qe(I,w,q){let le=n.get(I);w!==void 0&&ve(le.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&ke(I)}function K(I){let w=I.texture,q=n.get(I),le=n.get(w);I.addEventListener("dispose",O),I.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=w.version,o.memory.textures++);let se=I.isWebGLCubeRenderTarget===!0,ae=I.isWebGLMultipleRenderTargets===!0,Me=p(I)||a;if(se){q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(a&&w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[_e]=[];for(let me=0;me<w.mipmaps.length;me++)q.__webglFramebuffer[_e][me]=r.createFramebuffer()}else q.__webglFramebuffer[_e]=r.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)q.__webglFramebuffer[_e]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(ae)if(i.drawBuffers){let _e=I.texture;for(let me=0,Fe=_e.length;me<Fe;me++){let Ye=n.get(_e[me]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&Ae(I)===!1){let _e=ae?w:[w];q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let me=0;me<_e.length;me++){let Fe=_e[me];q.__webglColorRenderbuffer[me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let Ye=s.convert(Fe.format,Fe.colorSpace),oe=s.convert(Fe.type),Je=v(Fe.internalFormat,Ye,oe,Fe.colorSpace,I.isXRRenderTarget===!0),Be=Ie(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,Je,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,q.__webglColorRenderbuffer[me])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Ce(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(se){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),te(r.TEXTURE_CUBE_MAP,w,Me);for(let _e=0;_e<6;_e++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ve(q.__webglFramebuffer[_e][me],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,me);else ve(q.__webglFramebuffer[_e],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);b(w,Me)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let _e=I.texture;for(let me=0,Fe=_e.length;me<Fe;me++){let Ye=_e[me],oe=n.get(Ye);t.bindTexture(r.TEXTURE_2D,oe.__webglTexture),te(r.TEXTURE_2D,Ye,Me),ve(q.__webglFramebuffer,I,Ye,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,0),b(Ye,Me)&&y(r.TEXTURE_2D)}t.unbindTexture()}else{let _e=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?_e=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(_e,le.__webglTexture),te(_e,w,Me),a&&w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ve(q.__webglFramebuffer[me],I,w,r.COLOR_ATTACHMENT0,_e,me);else ve(q.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,_e,0);b(w,Me)&&y(_e),t.unbindTexture()}I.depthBuffer&&ke(I)}function Ke(I){let w=p(I)||a,q=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let le=0,se=q.length;le<se;le++){let ae=q[le];if(b(ae,w)){let Me=I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,_e=n.get(ae).__webglTexture;t.bindTexture(Me,_e),y(Me),t.unbindTexture()}}}function be(I){if(a&&I.samples>0&&Ae(I)===!1){let w=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],q=I.width,le=I.height,se=r.COLOR_BUFFER_BIT,ae=[],Me=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=n.get(I),me=I.isWebGLMultipleRenderTargets===!0;if(me)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){ae.push(r.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&ae.push(Me);let Ye=_e.__ignoreDepthValues!==void 0?_e.__ignoreDepthValues:!1;if(Ye===!1&&(I.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),me&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_e.__webglColorRenderbuffer[Fe]),Ye===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[Me]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[Me])),me){let oe=n.get(w[Fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,q,le,0,0,q,le,se,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,_e.__webglColorRenderbuffer[Fe]);let Ye=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.TEXTURE_2D,Ye,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}}function Ie(I){return Math.min(i.maxSamples,I.samples)}function Ae(I){let w=n.get(I);return a&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function j(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ve(I,w){let q=I.colorSpace,le=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Bh||q!==gn&&q!==Ni&&(At.getTransfer(q)===zt?a===!1?e.has("EXT_sRGB")===!0&&le===Di?(I.format=Bh,I.minFilter=An,I.generateMipmaps=!1):w=_c.sRGBToLinear(w):(le!==Di||se!==Qr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=ee,this.rebindTextures=qe,this.setupRenderTarget=K,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ae}function CS(r,e,t){let n=t.isWebGL2;function i(s,o=Ni){let a,l=At.getTransfer(o);if(s===Qr)return r.UNSIGNED_BYTE;if(s===wg)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Ag)return r.UNSIGNED_SHORT_5_5_5_1;if(s===ly)return r.BYTE;if(s===cy)return r.SHORT;if(s===xf)return r.UNSIGNED_SHORT;if(s===Tg)return r.INT;if(s===Zr)return r.UNSIGNED_INT;if(s===Mr)return r.FLOAT;if(s===Ua)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===uy)return r.ALPHA;if(s===Di)return r.RGBA;if(s===hy)return r.LUMINANCE;if(s===fy)return r.LUMINANCE_ALPHA;if(s===Is)return r.DEPTH_COMPONENT;if(s===Io)return r.DEPTH_STENCIL;if(s===Bh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===dy)return r.RED;if(s===Eg)return r.RED_INTEGER;if(s===py)return r.RG;if(s===Rg)return r.RG_INTEGER;if(s===Cg)return r.RGBA_INTEGER;if(s===$u||s===ju||s===Qu||s===eh)if(l===zt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===$u)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ju)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Qu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===eh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===$u)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ju)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Qu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===eh)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Gp||s===Wp||s===Xp||s===qp)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Gp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Xp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pg)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Yp||s===Zp)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Yp)return l===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Zp)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Kp||s===Jp||s===$p||s===jp||s===Qp||s===em||s===tm||s===nm||s===im||s===rm||s===sm||s===om||s===am||s===lm)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Kp)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Jp)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===$p)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===jp)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Qp)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===em)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===tm)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===nm)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===im)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===rm)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sm)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===om)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===am)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===lm)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===th||s===cm||s===um)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===th)return l===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===cm)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===um)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===my||s===hm||s===fm||s===dm)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===th)return a.COMPRESSED_RED_RGTC1_EXT;if(s===hm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===fm)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===dm)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ls?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var jh=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ui=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},PS={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qh=class extends ts{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=t.getContextAttributes(),p=null,m=null,b=[],y=[],v=new ot,A=null,T=new jt;T.layers.enable(1),T.viewport=new Dt;let S=new jt;S.layers.enable(2),S.viewport=new Dt;let O=[T,S],x=new jh;x.layers.enable(1),x.layers.enable(2);let M=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let F=b[te];return F===void 0&&(F=new Da,b[te]=F),F.getTargetRaySpace()},this.getControllerGrip=function(te){let F=b[te];return F===void 0&&(F=new Da,b[te]=F),F.getGripSpace()},this.getHand=function(te){let F=b[te];return F===void 0&&(F=new Da,b[te]=F),F.getHandSpace()};function L(te){let F=y.indexOf(te.inputSource);if(F===-1)return;let ue=b[F];ue!==void 0&&(ue.update(te.inputSource,te.frame,c||o),ue.dispatchEvent({type:te.type,data:te.inputSource}))}function k(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",D);for(let te=0;te<b.length;te++){let F=y[te];F!==null&&(y[te]=null,b[te].disconnect(F))}M=null,P=null,e.setRenderTarget(p),d=null,f=null,h=null,i=null,m=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",k),i.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let F={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,F),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Tr(d.framebufferWidth,d.framebufferHeight,{format:Di,type:Qr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let F=null,ue=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=_.stencil?Io:Is,ue=_.stencil?Ls:Zr);let ve={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(ve),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new Tr(f.textureWidth,f.textureHeight,{format:Di,type:Qr,depthTexture:new wc(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Ce=e.properties.get(m);Ce.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function D(te){for(let F=0;F<te.removed.length;F++){let ue=te.removed[F],we=y.indexOf(ue);we>=0&&(y[we]=null,b[we].disconnect(ue))}for(let F=0;F<te.added.length;F++){let ue=te.added[F],we=y.indexOf(ue);if(we===-1){for(let Ce=0;Ce<b.length;Ce++)if(Ce>=y.length){y.push(ue),we=Ce;break}else if(y[Ce]===null){y[Ce]=ue,we=Ce;break}if(we===-1)break}let ve=b[we];ve&&ve.connect(ue)}}let N=new H,B=new H;function G(te,F,ue){N.setFromMatrixPosition(F.matrixWorld),B.setFromMatrixPosition(ue.matrixWorld);let we=N.distanceTo(B),ve=F.projectionMatrix.elements,Ce=ue.projectionMatrix.elements,Oe=ve[14]/(ve[10]-1),ke=ve[14]/(ve[10]+1),qe=(ve[9]+1)/ve[5],K=(ve[9]-1)/ve[5],Ke=(ve[8]-1)/ve[0],be=(Ce[8]+1)/Ce[0],Ie=Oe*Ke,Ae=Oe*be,j=we/(-Ke+be),Ve=j*-Ke;F.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ve),te.translateZ(j),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert();let I=Oe+j,w=ke+j,q=Ie-Ve,le=Ae+(we-Ve),se=qe*ke/w*I,ae=K*ke/w*I;te.projectionMatrix.makePerspective(q,le,se,ae,I,w),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}function Q(te,F){F===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(F.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;x.near=S.near=T.near=te.near,x.far=S.far=T.far=te.far,(M!==x.near||P!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),M=x.near,P=x.far);let F=te.parent,ue=x.cameras;Q(x,F);for(let we=0;we<ue.length;we++)Q(ue[we],F);ue.length===2?G(x,T,S):x.projectionMatrix.copy(T.projectionMatrix),ee(te,x,F)};function ee(te,F,ue){ue===null?te.matrix.copy(F.matrixWorld):(te.matrix.copy(ue.matrixWorld),te.matrix.invert(),te.matrix.multiply(F.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(F.projectionMatrix),te.projectionMatrixInverse.copy(F.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=No*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)};let U=null;function re(te,F){if(u=F.getViewerPose(c||o),g=F,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let we=!1;ue.length!==x.cameras.length&&(x.cameras.length=0,we=!0);for(let ve=0;ve<ue.length;ve++){let Ce=ue[ve],Oe=null;if(d!==null)Oe=d.getViewport(Ce);else{let qe=h.getViewSubImage(f,Ce);Oe=qe.viewport,ve===0&&(e.setRenderTargetTextures(m,qe.colorTexture,f.ignoreDepthValues?void 0:qe.depthStencilTexture),e.setRenderTarget(m))}let ke=O[ve];ke===void 0&&(ke=new jt,ke.layers.enable(ve),ke.viewport=new Dt,O[ve]=ke),ke.matrix.fromArray(Ce.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ce.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),ve===0&&(x.matrix.copy(ke.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),we===!0&&x.cameras.push(ke)}}for(let ue=0;ue<b.length;ue++){let we=y[ue],ve=b[ue];we!==null&&ve!==void 0&&ve.update(we,F,c||o)}U&&U(te,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let ge=new Bg;ge.setAnimationLoop(re),this.setAnimationLoop=function(te){U=te},this.dispose=function(){}}};function LS(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fg(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ci&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ci&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=r._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ci&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function IS(r,e,t,n){let i={},s={},o=[],a=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,y){let v=y.program;n.uniformBlockBinding(b,v)}function c(b,y){let v=i[b.id];v===void 0&&(g(b),v=u(b),i[b.id]=v,b.addEventListener("dispose",p));let A=y.program;n.updateUBOMapping(b,A);let T=e.render.frame;s[b.id]!==T&&(f(b),s[b.id]=T)}function u(b){let y=h();b.__bindingPointIndex=y;let v=r.createBuffer(),A=b.__size,T=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,A,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=i[b.id],v=b.uniforms,A=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,S=v.length;T<S;T++){let O=Array.isArray(v[T])?v[T]:[v[T]];for(let x=0,M=O.length;x<M;x++){let P=O[x];if(d(P,T,x,A)===!0){let L=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],D=0;for(let N=0;N<k.length;N++){let B=k[N],G=_(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,L+D,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,y,v,A){let T=b.value,S=y+"_"+v;if(A[S]===void 0)return typeof T=="number"||typeof T=="boolean"?A[S]=T:A[S]=T.clone(),!0;{let O=A[S];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return A[S]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(b){let y=b.uniforms,v=0,A=16;for(let S=0,O=y.length;S<O;S++){let x=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,P=x.length;M<P;M++){let L=x[M],k=Array.isArray(L.value)?L.value:[L.value];for(let D=0,N=k.length;D<N;D++){let B=k[D],G=_(B),Q=v%A;Q!==0&&A-Q<G.boundary&&(v+=A-Q),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=G.storage}}}let T=v%A;return T>0&&(v+=A-T),b.__size=v,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Fo=class{constructor(e={}){let{canvas:t=Vy(),context:n=null,depth:i=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this._useLegacyLights=!1,this.toneMapping=jr,this.toneMappingExposure=1;let y=this,v=!1,A=0,T=0,S=null,O=-1,x=null,M=new Dt,P=new Dt,L=null,k=new Ze(0),D=0,N=t.width,B=t.height,G=1,Q=null,ee=null,U=new Dt(0,0,N,B),re=new Dt(0,0,N,B),ge=!1,te=new Ba,F=!1,ue=!1,we=null,ve=new at,Ce=new ot,Oe=new H,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qe(){return S===null?G:1}let K=n;function Ke(R,X){for(let $=0;$<R.length;$++){let Z=R[$],J=t.getContext(Z,X);if(J!==null)return J}return null}try{let R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",de,!1),K===null){let X=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&X.shift(),K=Ke(X,R),K===null)throw Ke(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let be,Ie,Ae,j,Ve,I,w,q,le,se,ae,Me,_e,me,Fe,Ye,oe,Je,Be,je,Ne,Ee,$e,ie;function _t(){be=new $b(K),Ie=new Xb(K,be,e),be.init(Ie),Ee=new CS(K,be,Ie),Ae=new ES(K,be,Ie),j=new eM(K),Ve=new mS,I=new RS(K,be,Ae,Ve,Ie,Ee,j),w=new Yb(y),q=new Jb(y),le=new lv(K,Ie),$e=new Gb(K,be,le,Ie),se=new jb(K,le,j,$e),ae=new rM(K,se,le,j),Be=new iM(K,Ie,I),Ye=new qb(Ve),Me=new pS(y,w,q,be,Ie,$e,Ye),_e=new LS(y,Ve),me=new _S,Fe=new SS(be,Ie),Je=new Hb(y,w,q,Ae,ae,f,l),oe=new AS(y,ae,Ie),ie=new IS(K,j,Ie,Ae),je=new Wb(K,be,j,Ie),Ne=new Qb(K,be,j,Ie),j.programs=Me.programs,y.capabilities=Ie,y.extensions=be,y.properties=Ve,y.renderLists=me,y.shadowMap=oe,y.state=Ae,y.info=j}_t();let Se=new Qh(y,K);this.xr=Se,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(N,B,!1))},this.getSize=function(R){return R.set(N,B)},this.setSize=function(R,X,$=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,B=X,t.width=Math.floor(R*G),t.height=Math.floor(X*G),$===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(N*G,B*G).floor()},this.setDrawingBufferSize=function(R,X,$){N=R,B=X,G=$,t.width=Math.floor(R*$),t.height=Math.floor(X*$),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(M)},this.getViewport=function(R){return R.copy(U)},this.setViewport=function(R,X,$,Z){R.isVector4?U.set(R.x,R.y,R.z,R.w):U.set(R,X,$,Z),Ae.viewport(M.copy(U).multiplyScalar(G).floor())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,X,$,Z){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,X,$,Z),Ae.scissor(P.copy(re).multiplyScalar(G).floor())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){Ae.setScissorTest(ge=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,X=!0,$=!0){let Z=0;if(R){let J=!1;if(S!==null){let xe=S.texture.format;J=xe===Cg||xe===Rg||xe===Eg}if(J){let xe=S.texture.type,C=xe===Qr||xe===Zr||xe===xf||xe===Ls||xe===wg||xe===Ag,E=Je.getClearColor(),V=Je.getClearAlpha(),W=E.r,Y=E.g,ne=E.b;C?(d[0]=W,d[1]=Y,d[2]=ne,d[3]=V,K.clearBufferuiv(K.COLOR,0,d)):(g[0]=W,g[1]=Y,g[2]=ne,g[3]=V,K.clearBufferiv(K.COLOR,0,g))}else Z|=K.COLOR_BUFFER_BIT}X&&(Z|=K.DEPTH_BUFFER_BIT),$&&(Z|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",de,!1),me.dispose(),Fe.dispose(),Ve.dispose(),w.dispose(),q.dispose(),ae.dispose(),$e.dispose(),ie.dispose(),Me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Pe),Se.removeEventListener("sessionend",ze),we&&(we.dispose(),we=null),fe.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=j.autoReset,X=oe.enabled,$=oe.autoUpdate,Z=oe.needsUpdate,J=oe.type;_t(),j.autoReset=R,oe.enabled=X,oe.autoUpdate=$,oe.needsUpdate=Z,oe.type=J}function de(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let X=R.target;X.removeEventListener("dispose",pe),He(X)}function He(R){ce(R),Ve.remove(R)}function ce(R){let X=Ve.get(R).programs;X!==void 0&&(X.forEach(function($){Me.releaseProgram($)}),R.isShaderMaterial&&Me.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,$,Z,J,xe){X===null&&(X=ke);let C=J.isMesh&&J.matrixWorld.determinant()<0,E=Et(R,X,$,Z,J);Ae.setMaterial(Z,C);let V=$.index,W=1;if(Z.wireframe===!0){if(V=se.getWireframeAttribute($),V===void 0)return;W=2}let Y=$.drawRange,ne=$.attributes.position,ye=Y.start*W,Le=(Y.start+Y.count)*W;xe!==null&&(ye=Math.max(ye,xe.start*W),Le=Math.min(Le,(xe.start+xe.count)*W)),V!==null?(ye=Math.max(ye,0),Le=Math.min(Le,V.count)):ne!=null&&(ye=Math.max(ye,0),Le=Math.min(Le,ne.count));let Re=Le-ye;if(Re<0||Re===1/0)return;$e.setup(J,Z,E,$,V);let Qe,tt=je;if(V!==null&&(Qe=le.get(V),tt=Ne,tt.setIndex(Qe)),J.isMesh)Z.wireframe===!0?(Ae.setLineWidth(Z.wireframeLinewidth*qe()),tt.setMode(K.LINES)):tt.setMode(K.TRIANGLES);else if(J.isLine){let We=Z.linewidth;We===void 0&&(We=1),Ae.setLineWidth(We*qe()),J.isLineSegments?tt.setMode(K.LINES):J.isLineLoop?tt.setMode(K.LINE_LOOP):tt.setMode(K.LINE_STRIP)}else J.isPoints?tt.setMode(K.POINTS):J.isSprite&&tt.setMode(K.TRIANGLES);if(J.isBatchedMesh)tt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)tt.renderInstances(ye,Re,J.count);else if($.isInstancedBufferGeometry){let We=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tn=Math.min($.instanceCount,We);tt.renderInstances(ye,Re,Tn)}else tt.render(ye,Re)};function rt(R,X,$){R.transparent===!0&&R.side===Jn&&R.forceSinglePass===!1?(R.side=ci,R.needsUpdate=!0,nt(R,X,$),R.side=sr,R.needsUpdate=!0,nt(R,X,$),R.side=Jn):nt(R,X,$)}this.compile=function(R,X,$=null){$===null&&($=R),p=Fe.get($),p.init(),b.push(p),$.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),R!==$&&R.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights(y._useLegacyLights);let Z=new Set;return R.traverse(function(J){let xe=J.material;if(xe)if(Array.isArray(xe))for(let C=0;C<xe.length;C++){let E=xe[C];rt(E,$,J),Z.add(E)}else rt(xe,$,J),Z.add(xe)}),b.pop(),p=null,Z},this.compileAsync=function(R,X,$=null){let Z=this.compile(R,X,$);return new Promise(J=>{function xe(){if(Z.forEach(function(C){Ve.get(C).currentProgram.isReady()&&Z.delete(C)}),Z.size===0){J(R);return}setTimeout(xe,10)}be.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let xt=null;function Ue(R){xt&&xt(R)}function Pe(){fe.stop()}function ze(){fe.start()}let fe=new Bg;fe.setAnimationLoop(Ue),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(R){xt=R,Se.setAnimationLoop(R),R===null?fe.stop():fe.start()},Se.addEventListener("sessionstart",Pe),Se.addEventListener("sessionend",ze),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(X),X=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,X,S),p=Fe.get(R,b.length),p.init(),b.push(p),ve.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),te.setFromProjectionMatrix(ve),ue=this.localClippingEnabled,F=Ye.init(this.clippingPlanes,ue),_=me.get(R,m.length),_.init(),m.push(_),Xe(R,X,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(Q,ee),this.info.render.frame++,F===!0&&Ye.beginShadows();let $=p.state.shadowsArray;if(oe.render($,R,X),F===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),Je.render(_,R),p.setupLights(y._useLegacyLights),X.isArrayCamera){let Z=X.cameras;for(let J=0,xe=Z.length;J<xe;J++){let C=Z[J];Ge(_,R,C,C.viewport)}}else Ge(_,R,X);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(y,R,X),$e.resetDefaultState(),O=-1,x=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Xe(R,X,$,Z){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||te.intersectsSprite(R)){Z&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);let C=ae.update(R),E=R.material;E.visible&&_.push(R,C,E,$,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||te.intersectsObject(R))){let C=ae.update(R),E=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(E)){let V=C.groups;for(let W=0,Y=V.length;W<Y;W++){let ne=V[W],ye=E[ne.materialIndex];ye&&ye.visible&&_.push(R,C,ye,$,Oe.z,ne)}}else E.visible&&_.push(R,C,E,$,Oe.z,null)}}let xe=R.children;for(let C=0,E=xe.length;C<E;C++)Xe(xe[C],X,$,Z)}function Ge(R,X,$,Z){let J=R.opaque,xe=R.transmissive,C=R.transparent;p.setupLightsView($),F===!0&&Ye.setGlobalState(y.clippingPlanes,$),xe.length>0&&et(J,xe,X,$),Z&&Ae.viewport(M.copy(Z)),J.length>0&&pt(J,X,$),xe.length>0&&pt(xe,X,$),C.length>0&&pt(C,X,$),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function et(R,X,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let xe=Ie.isWebGL2;we===null&&(we=new Tr(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Ua:Qr,minFilter:es,samples:xe?4:0})),y.getDrawingBufferSize(Ce),xe?we.setSize(Ce.x,Ce.y):we.setSize(gc(Ce.x),gc(Ce.y));let C=y.getRenderTarget();y.setRenderTarget(we),y.getClearColor(k),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear();let E=y.toneMapping;y.toneMapping=jr,pt(R,$,Z),I.updateMultisampleRenderTarget(we),I.updateRenderTargetMipmap(we);let V=!1;for(let W=0,Y=X.length;W<Y;W++){let ne=X[W],ye=ne.object,Le=ne.geometry,Re=ne.material,Qe=ne.group;if(Re.side===Jn&&ye.layers.test(Z.layers)){let tt=Re.side;Re.side=ci,Re.needsUpdate=!0,it(ye,$,Z,Le,Re,Qe),Re.side=tt,Re.needsUpdate=!0,V=!0}}V===!0&&(I.updateMultisampleRenderTarget(we),I.updateRenderTargetMipmap(we)),y.setRenderTarget(C),y.setClearColor(k,D),y.toneMapping=E}function pt(R,X,$){let Z=X.isScene===!0?X.overrideMaterial:null;for(let J=0,xe=R.length;J<xe;J++){let C=R[J],E=C.object,V=C.geometry,W=Z===null?C.material:Z,Y=C.group;E.layers.test($.layers)&&it(E,X,$,V,W,Y)}}function it(R,X,$,Z,J,xe){R.onBeforeRender(y,X,$,Z,J,xe),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(y,X,$,Z,R,xe),J.transparent===!0&&J.side===Jn&&J.forceSinglePass===!1?(J.side=ci,J.needsUpdate=!0,y.renderBufferDirect($,X,Z,J,R,xe),J.side=sr,J.needsUpdate=!0,y.renderBufferDirect($,X,Z,J,R,xe),J.side=Jn):y.renderBufferDirect($,X,Z,J,R,xe),R.onAfterRender(y,X,$,Z,J,xe)}function nt(R,X,$){X.isScene!==!0&&(X=ke);let Z=Ve.get(R),J=p.state.lights,xe=p.state.shadowsArray,C=J.state.version,E=Me.getParameters(R,J.state,xe,X,$),V=Me.getProgramCacheKey(E),W=Z.programs;Z.environment=R.isMeshStandardMaterial?X.environment:null,Z.fog=X.fog,Z.envMap=(R.isMeshStandardMaterial?q:w).get(R.envMap||Z.environment),W===void 0&&(R.addEventListener("dispose",pe),W=new Map,Z.programs=W);let Y=W.get(V);if(Y!==void 0){if(Z.currentProgram===Y&&Z.lightsStateVersion===C)return Pt(R,E),Y}else E.uniforms=Me.getUniforms(R),R.onBuild($,E,y),R.onBeforeCompile(E,y),Y=Me.acquireProgram(E,V),W.set(V,Y),Z.uniforms=E.uniforms;let ne=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ne.clippingPlanes=Ye.uniform),Pt(R,E),Z.needsLights=Yn(R),Z.lightsStateVersion=C,Z.needsLights&&(ne.ambientLightColor.value=J.state.ambient,ne.lightProbe.value=J.state.probe,ne.directionalLights.value=J.state.directional,ne.directionalLightShadows.value=J.state.directionalShadow,ne.spotLights.value=J.state.spot,ne.spotLightShadows.value=J.state.spotShadow,ne.rectAreaLights.value=J.state.rectArea,ne.ltc_1.value=J.state.rectAreaLTC1,ne.ltc_2.value=J.state.rectAreaLTC2,ne.pointLights.value=J.state.point,ne.pointLightShadows.value=J.state.pointShadow,ne.hemisphereLights.value=J.state.hemi,ne.directionalShadowMap.value=J.state.directionalShadowMap,ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ne.spotShadowMap.value=J.state.spotShadowMap,ne.spotLightMatrix.value=J.state.spotLightMatrix,ne.spotLightMap.value=J.state.spotLightMap,ne.pointShadowMap.value=J.state.pointShadowMap,ne.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.currentProgram=Y,Z.uniformsList=null,Y}function yt(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Co.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Pt(R,X){let $=Ve.get(R);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function Et(R,X,$,Z,J){X.isScene!==!0&&(X=ke),I.resetTextureUnits();let xe=X.fog,C=Z.isMeshStandardMaterial?X.environment:null,E=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:gn,V=(Z.isMeshStandardMaterial?q:w).get(Z.envMap||C),W=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Y=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ne=!!$.morphAttributes.position,ye=!!$.morphAttributes.normal,Le=!!$.morphAttributes.color,Re=jr;Z.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Re=y.toneMapping);let Qe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,tt=Qe!==void 0?Qe.length:0,We=Ve.get(Z),Tn=p.state.lights;if(F===!0&&(ue===!0||R!==x)){let sn=R===x&&Z.id===O;Ye.setState(Z,R,sn)}let bt=!1;Z.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Tn.state.version||We.outputColorSpace!==E||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||We.envMap!==V||Z.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ye.numPlanes||We.numIntersection!==Ye.numIntersection)||We.vertexAlphas!==W||We.vertexTangents!==Y||We.morphTargets!==ne||We.morphNormals!==ye||We.morphColors!==Le||We.toneMapping!==Re||Ie.isWebGL2===!0&&We.morphTargetsCount!==tt)&&(bt=!0):(bt=!0,We.__version=Z.version);let tn=We.currentProgram;bt===!0&&(tn=nt(Z,X,J));let Rt=!1,nn=!1,pn=!1,Mt=tn.getUniforms(),rn=We.uniforms;if(Ae.useProgram(tn.program)&&(Rt=!0,nn=!0,pn=!0),Z.id!==O&&(O=Z.id,nn=!0),Rt||x!==R){Mt.setValue(K,"projectionMatrix",R.projectionMatrix),Mt.setValue(K,"viewMatrix",R.matrixWorldInverse);let sn=Mt.map.cameraPosition;sn!==void 0&&sn.setValue(K,Oe.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&Mt.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Mt.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),x!==R&&(x=R,nn=!0,pn=!0)}if(J.isSkinnedMesh){Mt.setOptional(K,J,"bindMatrix"),Mt.setOptional(K,J,"bindMatrixInverse");let sn=J.skeleton;sn&&(Ie.floatVertexTextures?(sn.boneTexture===null&&sn.computeBoneTexture(),Mt.setValue(K,"boneTexture",sn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(Mt.setOptional(K,J,"batchingTexture"),Mt.setValue(K,"batchingTexture",J._matricesTexture,I));let mt=$.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0&&Ie.isWebGL2===!0)&&Be.update(J,$,tn),(nn||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Mt.setValue(K,"receiveShadow",J.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(rn.envMap.value=V,rn.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1),nn&&(Mt.setValue(K,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&vt(rn,pn),xe&&Z.fog===!0&&_e.refreshFogUniforms(rn,xe),_e.refreshMaterialUniforms(rn,Z,G,B,we),Co.upload(K,yt(We),rn,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Co.upload(K,yt(We),rn,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Mt.setValue(K,"center",J.center),Mt.setValue(K,"modelViewMatrix",J.modelViewMatrix),Mt.setValue(K,"normalMatrix",J.normalMatrix),Mt.setValue(K,"modelMatrix",J.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let sn=Z.uniformsGroups;for(let Ss=0,Ju=sn.length;Ss<Ju;Ss++)if(Ie.isWebGL2){let Ip=sn[Ss];ie.update(Ip,tn),ie.bind(Ip,tn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return tn}function vt(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Yn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,X,$){Ve.get(R.texture).__webglTexture=X,Ve.get(R.depthTexture).__webglTexture=$;let Z=Ve.get(R);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,X){let $=Ve.get(R);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,$=0){S=R,A=X,T=$;let Z=!0,J=null,xe=!1,C=!1;if(R){let V=Ve.get(R);V.__useDefaultFramebuffer!==void 0?(Ae.bindFramebuffer(K.FRAMEBUFFER,null),Z=!1):V.__webglFramebuffer===void 0?I.setupRenderTarget(R):V.__hasExternalTextures&&I.rebindTextures(R,Ve.get(R.texture).__webglTexture,Ve.get(R.depthTexture).__webglTexture);let W=R.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(C=!0);let Y=Ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Y[X])?J=Y[X][$]:J=Y[X],xe=!0):Ie.isWebGL2&&R.samples>0&&I.useMultisampledRTT(R)===!1?J=Ve.get(R).__webglMultisampledFramebuffer:Array.isArray(Y)?J=Y[$]:J=Y,M.copy(R.viewport),P.copy(R.scissor),L=R.scissorTest}else M.copy(U).multiplyScalar(G).floor(),P.copy(re).multiplyScalar(G).floor(),L=ge;if(Ae.bindFramebuffer(K.FRAMEBUFFER,J)&&Ie.drawBuffers&&Z&&Ae.drawBuffers(R,J),Ae.viewport(M),Ae.scissor(P),Ae.setScissorTest(L),xe){let V=Ve.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+X,V.__webglTexture,$)}else if(C){let V=Ve.get(R.texture),W=X||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,V.__webglTexture,$||0,W)}O=-1},this.readRenderTargetPixels=function(R,X,$,Z,J,xe,C){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let E=Ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&C!==void 0&&(E=E[C]),E){Ae.bindFramebuffer(K.FRAMEBUFFER,E);try{let V=R.texture,W=V.format,Y=V.type;if(W!==Di&&Ee.convert(W)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ne=Y===Ua&&(be.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&be.has("EXT_color_buffer_float"));if(Y!==Qr&&Ee.convert(Y)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Y===Mr&&(Ie.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-Z&&$>=0&&$<=R.height-J&&K.readPixels(X,$,Z,J,Ee.convert(W),Ee.convert(Y),xe)}finally{let V=S!==null?Ve.get(S).__webglFramebuffer:null;Ae.bindFramebuffer(K.FRAMEBUFFER,V)}}},this.copyFramebufferToTexture=function(R,X,$=0){let Z=Math.pow(2,-$),J=Math.floor(X.image.width*Z),xe=Math.floor(X.image.height*Z);I.setTexture2D(X,0),K.copyTexSubImage2D(K.TEXTURE_2D,$,0,0,R.x,R.y,J,xe),Ae.unbindTexture()},this.copyTextureToTexture=function(R,X,$,Z=0){let J=X.image.width,xe=X.image.height,C=Ee.convert($.format),E=Ee.convert($.type);I.setTexture2D($,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,$.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,$.unpackAlignment),X.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Z,R.x,R.y,J,xe,C,E,X.image.data):X.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Z,R.x,R.y,X.mipmaps[0].width,X.mipmaps[0].height,C,X.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,Z,R.x,R.y,C,E,X.image),Z===0&&$.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),Ae.unbindTexture()},this.copyTextureToTexture3D=function(R,X,$,Z,J=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xe=R.max.x-R.min.x+1,C=R.max.y-R.min.y+1,E=R.max.z-R.min.z+1,V=Ee.convert(Z.format),W=Ee.convert(Z.type),Y;if(Z.isData3DTexture)I.setTexture3D(Z,0),Y=K.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)I.setTexture2DArray(Z,0),Y=K.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Z.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,Z.unpackAlignment);let ne=K.getParameter(K.UNPACK_ROW_LENGTH),ye=K.getParameter(K.UNPACK_IMAGE_HEIGHT),Le=K.getParameter(K.UNPACK_SKIP_PIXELS),Re=K.getParameter(K.UNPACK_SKIP_ROWS),Qe=K.getParameter(K.UNPACK_SKIP_IMAGES),tt=$.isCompressedTexture?$.mipmaps[J]:$.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,tt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,tt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,R.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,R.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,R.min.z),$.isDataTexture||$.isData3DTexture?K.texSubImage3D(Y,J,X.x,X.y,X.z,xe,C,E,V,W,tt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(Y,J,X.x,X.y,X.z,xe,C,E,V,tt.data)):K.texSubImage3D(Y,J,X.x,X.y,X.z,xe,C,E,V,W,tt),K.pixelStorei(K.UNPACK_ROW_LENGTH,ne),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ye),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Le),K.pixelStorei(K.UNPACK_SKIP_ROWS,Re),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Qe),J===0&&Z.generateMipmaps&&K.generateMipmap(Y),Ae.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){A=0,T=0,S=null,Ae.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===yf?"display-p3":"srgb",t.unpackColorSpace=At.workingColorSpace===qc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Tt?Ds:Ig}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ds?Tt:gn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ef=class extends Fo{};ef.prototype.isWebGL1Renderer=!0;var Ac=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bo=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zn=new H,za=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ig=new H,rg=new Dt,sg=new Dt,DS=new H,og=new at,nc=new H,wh=new bi,ag=new at,Ah=new Os,Ec=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hp,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(i),e.ray.intersectsSphere(wh)!==!1&&(ag.copy(i).invert(),Ah.copy(e.ray).applyMatrix4(ag),!(this.boundingBox!==null&&Ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ay?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;rg.fromBufferAttribute(i.attributes.skinIndex,e),sg.fromBufferAttribute(i.attributes.skinWeight,e),ig.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=sg.getComponent(s);if(o!==0){let a=rg.getComponent(s);og.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(DS.copy(ig).applyMatrix4(og),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Va=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},tf=class extends _n{constructor(e=null,t=1,n=1,i,s,o,a,l,c=mn,u=mn,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lg=new at,NS=new at,Rc=class r{constructor(e=[],t=[]){this.uuid=ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:NS;lg.multiplyMatrices(a,t[s]),lg.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tf(t,e,e,Di,Mr);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Va),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Fs=class extends Qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},To=new at,cg=new at,ic=[],ug=new Oi,US=new at,Aa=new Bt,Ea=new bi,Cc=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,US)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,To),ug.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(ug)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,To),Ea.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),e.ray.intersectsSphere(Ea)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,To),cg.multiplyMatrices(n,To),Aa.matrixWorld=cg,Aa.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=s,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ha=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hg=new H,fg=new H,dg=new at,Eh=new Os,rc=new bi,ko=class extends Vt{constructor(e=new Cn,t=new Ha){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)hg.fromBufferAttribute(t,i-1),fg.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hg.distanceTo(fg);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(i),rc.radius+=s,e.ray.intersectsSphere(rc)===!1)return;dg.copy(i).invert(),Eh.copy(e.ray).applyMatrix4(dg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new H,u=new H,h=new H,f=new H,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),b=Math.min(g.count,o.start+o.count);for(let y=m,v=b-1;y<v;y+=d){let A=g.getX(y),T=g.getX(y+1);if(c.fromBufferAttribute(p,A),u.fromBufferAttribute(p,T),Eh.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let O=e.ray.origin.distanceTo(f);O<e.near||O>e.far||t.push({distance:O,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),b=Math.min(p.count,o.start+o.count);for(let y=m,v=b-1;y<v;y+=d){if(c.fromBufferAttribute(p,y),u.fromBufferAttribute(p,y+1),Eh.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(f);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},pg=new H,mg=new H,Pc=class extends ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)pg.fromBufferAttribute(t,i),mg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pg.distanceTo(mg);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lc=class extends ko{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ga=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gg=new at,nf=new Os,sc=new bi,oc=new H,Ic=class extends Vt{constructor(e=new Cn,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(i),sc.radius+=s,e.ray.intersectsSphere(sc)===!1)return;gg.copy(i).invert(),nf.copy(e.ray).applyMatrix4(gg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let p=c.getX(g);oc.fromBufferAttribute(h,p),_g(oc,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)oc.fromBufferAttribute(h,g),_g(oc,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _g(r,e,t,n,i,s,o){let a=nf.distanceSqToPoint(r);if(a<t){let l=new H;nf.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var jn=class extends _n{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rf=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ot:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,i=[],s=[],o=[],a=new H,l=new at;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(En(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(En(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Mf(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var ac=new H,Rh=new Mf,Ch=new Mf,Ph=new Mf,Dc=class extends rf{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(ac.subVectors(i[0],i[1]).add(i[0]),c=ac);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(ac.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Rh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),Ch.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),Ph.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ch.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ph.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Rh.calc(l),Ch.calc(l),Ph.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Wa=class r extends Cn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,_=[],p=n/2,m=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function b(){let v=new H,A=new H,T=0,S=(t-e)/n;for(let O=0;O<=s;O++){let x=[],M=O/s,P=M*(t-e)+e;for(let L=0;L<=i;L++){let k=L/i,D=k*l+a,N=Math.sin(D),B=Math.cos(D);A.x=P*N,A.y=-M*n+p,A.z=P*B,h.push(A.x,A.y,A.z),v.set(N,S,B).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-M),x.push(g++)}_.push(x)}for(let O=0;O<i;O++)for(let x=0;x<s;x++){let M=_[x][O],P=_[x+1][O],L=_[x+1][O+1],k=_[x][O+1];u.push(M,P,k),u.push(P,L,k),T+=6}c.addGroup(m,T,0),m+=T}function y(v){let A=g,T=new ot,S=new H,O=0,x=v===!0?e:t,M=v===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let L=0;L<=i;L++){let D=L/i*l+a,N=Math.cos(D),B=Math.sin(D);S.x=x*B,S.y=p*M,S.z=x*N,h.push(S.x,S.y,S.z),f.push(0,M,0),T.x=N*.5+.5,T.y=B*.5*M+.5,d.push(T.x,T.y),g++}for(let L=0;L<i;L++){let k=A+L,D=P+L;v===!0?u.push(D,D+1,k):u.push(D+1,D,k),O+=3}c.addGroup(m,O,v===!0?1:2),m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zo=class r extends Cn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new H,f=new H,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let b=[],y=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let T=A/t;h.x=-e*Math.cos(i+T*s)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+T*s)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(T+v,1-y),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=u[m][b+1],v=u[m][b],A=u[m+1][b],T=u[m+1][b+1];(m!==0||o>0)&&d.push(y,v,T),(m!==n-1||l<Math.PI)&&d.push(v,A,T)}this.setIndex(d),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vo=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends Vo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ho=class extends $n{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Nc=class extends $n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function lc(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function OS(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function FS(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xg(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Wg(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var ns=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sf=class extends ns{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pm,endingEnd:pm}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case mm:s=e,a=2*t-n;break;case gm:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mm:o=e,l=2*n-t;break;case gm:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,b=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*_+.5*g,v=d*p-d*_;for(let A=0;A!==a;++A)s[A]=m*o[u+A]+b*o[c+A]+y*o[l+A]+v*o[h+A];return s}},of=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},af=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lc(t,this.TimeBufferType),this.values=lc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lc(e.times,Array),values:lc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case nh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&OS(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Us;var is=class extends Bi{};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Do;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Bi{};Uc.prototype.ValueTypeName="color";var Rr=class extends Bi{};Rr.prototype.ValueTypeName="number";var lf=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)In.slerpFlat(s,0,o,c-a,o,c,l);return s}},ar=class extends Bi{InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.DefaultInterpolation=Us;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Bi{};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Do;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Bi{};Cr.prototype.ValueTypeName="vector";var Oc=class{constructor(e,t=-1,n,i=gy){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ji(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(kS(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Bi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=FS(l);l=xg(l,1,u),c=xg(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Rr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,_){if(d.length!==0){let p=[],m=[];Wg(d,p,m,g),p.length!==0&&_.push(new h(f,p,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let p=[],m=[];for(let b=0;b!==f[g].morphTargets.length;++b){let y=f[g];p.push(y.time),m.push(y.morphTarget===_?1:0)}i.push(new Rr(".morphTargetInfluence["+_+"]",p,m))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Cr,d+".position",f,"pos",i),n(ar,d+".quaternion",f,"rot",i),n(Cr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function BS(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rr;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return Uc;case"quaternion":return ar;case"bool":case"boolean":return is;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function kS(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=BS(r.type);if(r.times===void 0){let t=[],n=[];Wg(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Kr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},cf=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},zS=new cf,Pr=class{constructor(e){this.manager=e!==void 0?e:zS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr={},uf=class extends Error{constructor(e,t){super(e),this.response=t}},Xa=class extends Pr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Kr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yr[e]!==void 0){yr[e].push({onLoad:t,onProgress:n,onError:i});return}yr[e]=[],yr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=yr[e],h=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,_=0,p=new ReadableStream({start(m){b();function b(){h.read().then(({done:y,value:v})=>{if(y)m.close();else{_+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,S=u.length;T<S;T++){let O=u[T];O.onProgress&&O.onProgress(A)}m.enqueue(v),b()}})}}});return new Response(p)}else throw new uf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kr.add(e,c);let u=yr[e];delete yr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=yr[e];if(u===void 0)throw this.manager.itemError(e),c;delete yr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var hf=class extends Pr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Kr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Oa("img");function l(){u(),Kr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Fc=class extends Pr{constructor(e){super(e)}load(e,t,n,i){let s=new _n,o=new hf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Go=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Wo=class extends Go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new at,yg=new H,vg=new H,qa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vg),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ff=class extends qa{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=No*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bc=class extends Go{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bg=new at,Ra=new H,Ih=new H,df=class extends qa{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ra),Ih.copy(n.position),Ih.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ih),n.updateMatrixWorld(),i.makeTranslation(-Ra.x,-Ra.y,-Ra.z),bg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bg)}},kc=class extends Go{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pf=class extends qa{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new pf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zc=class extends Pr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Kr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Kr.add(e,l),s.manager.itemStart(e)}};var Sf="\\[\\]\\.:\\/",VS=new RegExp("["+Sf+"]","g"),Tf="[^"+Sf+"]",HS="[^"+Sf.replace("\\.","")+"]",GS=/((?:WC+[\/:])*)/.source.replace("WC",Tf),WS=/(WCOD+)?/.source.replace("WCOD",HS),XS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tf),qS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tf),YS=new RegExp("^"+GS+WS+XS+qS+"$"),ZS=["material","materials","bones","map"],mf=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(VS,"")}static parseTrackName(e){let t=YS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ZS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=mf;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RA=new Float32Array(1);var Vc=class{constructor(e,t,n=0,i=1/0){this.ray=new Os(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return gf(e,this,n,t),n.sort(Mg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)gf(e[i],this,n,t);return n.sort(Mg),n}};function Mg(r,e){return r.distance-e.distance}function gf(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,o=i.length;s<o;s++)gf(i[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Dn=Math.PI,an=Dn/2,Xg=r=>Math.min(1,Math.max(r,0)),Qn=(r,e,t)=>{let n=Xg((t-r)/(e-r));return n*n*(3-2*n)},ei=[.505,.505,.997,.995],wf=[.004,.507,.493,.991];var KS=[.506,.005,.997,.494];function qg({quad:r,box:e,emit:t,block:n,shadow:i,maps:s,scene:o,flat:a}){let u=(P,L,...k)=>r("reading",P,L,...k),h=(P,L,k,D,N,B,G=16769981)=>t(n,"reading",G,P,L,k,D,N,B,0,0,0,ei),f=document.createElement("canvas");f.width=f.height=128;let d=f.getContext("2d"),g=d.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#ffe5a5ef"),g.addColorStop(.2,"#ffcb7355"),g.addColorStop(.62,"#ffac421c"),g.addColorStop(1,"#ff9b3100"),d.fillStyle=g,d.fillRect(0,0,128,128),s.glow=new jn(f);let _=(P,L,k,D,N,B=0)=>r("glow",[0,0,1,1],16766865,P,L,k,D,N,0,B),p=new Wa(1,1,1,24),m=new Wa(.43,1,1,20),b=new zo(1,12,8),y=(P,L,...k)=>t(P,"decor",L,...k),v=(P,L,k,D,N,B)=>y(p,P,L,k,D,N,B,N),A=(P,L,k,D,N,B,G)=>y(b,P,L,k,D,N,B,G);function T(P,L,k){v(14132053,P,L+.04,k,.21,.08),v(12815440,P,L+.32,k,.033,.6),A(16769963,P,L+.56,k,.123,.149,.123),y(m,2974024,P,L+.73,k,.335,.295,.335),v(15714432,P,L+.585,k,.34,.024),A(14132053,P,L+.91,k,.042,.072,.042),_(P,L+.49,k-.19,1.52,1.42)}let S;for(let P=0;P<5;P++){let L=-6+P*3;u(ei,13938311,L,.009,68.52,3.008,11.31,0,-an),u(ei,9989973,L,7.61,68.52,3.008,11.31,0,an),h(L,7.39,68.52,.23,.46,11.45),u(ei,16439467,L,3.8,74.11,3.02,7.65)}u(KS,16770494,-.45,.03,68.2,5.16,8.67,0,-an);for(let P of[63,66.45,70.13,73.72]){h(0,7.12,P,15,.55,.43),h(0,6.84,P,15,.08,.55);for(let L of[-1,1]){h(L*6.94,3.42,P,.44,6.88,.52);for(let k=0;k<4;k++)h(L*6.94,6.35+k*.14,P,.55+k*.2,.15,.6+k*.09)}}for(let P of[-1,1])for(let L=0;L<3;L++){let k=64.72+L*3.66;if(P<0&&L===2){h(-7.26,.47,k,.27,.94,3.72),h(-7.26,6.27,k,.27,2.76,3.72),h(-7,.94,k,.74,.15,3.55),h(-6.83,.83,k,.24,.09,3.6);for(let G of[-1,1]){h(-7.09,2.97,k+G*1.56,.57,4.14,.15),h(-6.78,2.97,k+G*1.5,.09,4.14,.055);for(let Q of[1.35,2.9,4.56])v(14132053,-6.75,Q,k+G*1.55,.046,.23);for(let Q=0;Q<2;Q++)h(-6.7+Q*.42,2.9,k+G*1.54,.06,3.82,.09);for(let Q=0;Q<6;Q++)h(-6.49,1.03+Q*.75,k+G*1.54,.5,.065,.1)}h(-7.1,4.91,k,.45,.2,3.56);let D=new Er(31.2,11.8,4,4),N=D.attributes.uv;for(let G=0;G<N.count;G++)N.setXY(G,[.5,0,.5,1,.5][G%5],[1,.86,.66,.25,0][Math.floor(G/5)]);let B=new Bt(D,new Rn({map:s.vista,fog:!1}));B.rotation.y=an,B.position.set(-12.35,2.87,-k+.34),o.add(B),S=B,_(-4.72,.048,k,4.68,3.84,-an);continue}if(u(ei,15912603,P*7.35,3.8,k,3.74,7.65,-P*an),P<0){let D=L===0?.15:.37;r("vista",[D,0,D+.4,1],16777215,-7.11,3.93,k,3.4,5.12,an);for(let N of[-1,1])u(ei,16767140,-7.08,3.93,k+N*1.63,.14,5.12,an);for(let N of[1.38,3.08,4.78,6.48])u(ei,16767140,-7.075,N,k,3.45,.13,an);u(ei,16767140,-7.07,3.93,k,.1,5.12,an),h(-7.02,1.35,k,.42,.18,3.58),_(-4.72,.048,k,4.68,3.84,-an)}else{for(let D=0;D<2;D++)u(wf,14793110,6.82,1.82+D*3.25,k,3.42,3.25,-an);for(let D=0;D<=10;D++){let N=.19+D*.65;D<6?h(6.8,N,k,.26,.07,3.47):(u(ei,16769981,6.67,N,k,3.47,.07,-an),u(ei,13807754,6.8,N-.035,k,.26,3.47,0,an))}}}for(let P of[-4.98,-1.54,5.34]){for(let L=0;L<2;L++)u(wf,16769980,P,1.925+L*3.25,73.56,3.28,3.25);for(let L=0;L<=10;L++){let k=.29+L*.65;L<6?h(P,k,73.48,3.34,.075,.31):(u(ei,16769981,P,k,73.325,3.34,.075),u(ei,13807754,P,k-.0375,73.48,3.34,.31,0,an)),r("solid",[0,0,1,1],14132053,P,k+.018,73.313,3.33,.009)}for(let L of[-1,1])h(P+L*1.64,3.47,73.46,.15,6.86,.39);h(P,6.79,73.44,3.54,.25,.5),h(P,.21,73.44,3.52,.4,.52)}let O=document.createElement("canvas");O.width=O.height=512;let x=O.getContext("2d");x.filter="blur(5px)";for(let P=0;P<4;P++)for(let L=0;L<4;L++)x.fillStyle="rgba(255,191,106,"+(.27-L*.034)+")",x.fillRect(12+P*125,14+L*121,108,106);s.sunpatch=new jn(O);for(let P=0;P<3;P++)r("sunpatch",[0,0,1,1],16772542,-3.3,.065,65+P*3.3,6.4,2.75,-.22,-an);let M=1.9;u(ei,16768947,M,3.44,73.98,3.44,6.88);for(let P of[-1,1])h(M+1.5*P,2.47,73.82,.105,3.85,.21),e(14132053,M+P*1.407,2.48,73.74,.022,3.72,.03);for(let P of[.55,4.37])h(M,P,73.8,3.13,.15,.23),e(14132053,M,P+(P<2?.095:-.095),73.71,2.89,.022,.035);u(wf,15778966,M,5.64,73.62,3.26,2.34);for(let P=0;P<6;P++){let L=4.45+P*.47;u(ei,16769981,M,L,73.37,3.3,.066),u(ei,13807754,M,L-.033,73.53,3.3,.32,0,an)}for(let P=0;P<2;P++){let L=M+(P?1:-1)*.68;v(14132053,L,4.32,73.35,.045,.27),y(m,11960631,L,4.13,73.37,.194,.195,.194),v(16772540,L,4.025,73.37,.178,.031),_(L,3.97,73.12,1.08,1.16)}for(let[P,L]of[[-3.32,65.85],[3.55,66.14],[-2.95,70.05],[4.77,70.56]]){i(P,0,L,4.39,2.87),h(P,.96,L,2.74,.143,1.58);for(let k of[-1,1])for(let D of[-1,1])h(P+k*1.13,.49,L+D*.59,.114,.95,.114);if(P<0){T(P-.67,1.031,L);for(let k=0;k<4;k++){let D=.03+k*.092;e([6168599,2111024,9589026,2373954][k],P+.68,1.08+k*.112,L,.62,.11,.42,D),e(15521198,P+.68,1.08+k*.112,L-.015,.6,.067,.43,D)}}else{for(let k of[0,an])r("decorflat",a.lamp,16777215,P-.67,1.49,L,.7,.92,k),r("decorflat",a.books,16777215,P+.68,1.25,L,k?.48:.66,.49,k);_(P-.67,1.521,L-.19,1.52,1.42)}h(P,.55,L+1.1,.78,.1,.63),h(P,1,L+1.39,.74,.9,.087);for(let k of[-1,1])h(P+k*.28,.26,L+1.14,.075,.55,.42)}for(let P of[-2.9,2.9])for(let L of[65.83,69.9])v(3745299,P,6.25,L,.022,1.94),v(14132053,P,5.33,L,.12,.15),y(m,9982763,P,5.08,L,.54,.41,.54),v(15903060,P,4.88,L,.56,.056),A(16771e3,P,4.84,L,.32,.18,.32),_(P,4.81,L-.38,2.33,1.9);for(let P of[-1,1])e(11168577,-1.42+P*.42,2.29,72.48,.092,4.76,.126,0,-.29);for(let P=0;P<11;P++)h(-1.42,.35+P*.392,71.91+P*.117,.86,.059,.136);return i(-1.42,0,71.82,1.92,.77),{...$S(o),outlook:S}}function JS(){let r=document.createElement("canvas");r.width=1280,r.height=1810;let e=r.getContext("2d"),t=e.createLinearGradient(0,0,1040,1760);t.addColorStop(0,"#fff6da"),t.addColorStop(.54,"#fffae9"),t.addColorStop(1,"#efdcb3"),e.fillStyle=t,e.fillRect(0,0,1280,1810),e.strokeStyle="#a47537",e.lineWidth=3,e.strokeRect(27,27,1226,1756),e.lineWidth=1,e.strokeRect(36,36,1208,1738),e.fillStyle="#895932",e.textAlign="center",e.font="bold 24px Georgia",e.fillText("T A I Y O    K I R I T A N I     /     A C T I V I T I E S",640,100),e.fillStyle="#352218",e.font='bold 74px "Yu Mincho",serif',e.fillText("\u7D4C\u6B74\u30FB\u6D3B\u52D5",640,197),e.textAlign="left";let n=258,i=content.events.map(([a,l])=>{e.font='30px "Yu Gothic",sans-serif';let c=[""];for(let u of l)e.measureText(c.at(-1)+u).width>874&&c.push(""),c[c.length-1]+=u;return{date:a,lines:c}}),s=(1472-i.reduce((a,l)=>a+l.lines.length*42,0))/i.length;for(let{date:a,lines:l}of i){e.fillStyle="#cbb996",e.fillRect(77,n,1126,1),n+=s/2+32,e.fillStyle="#85441f",e.font='bold 27px "Yu Gothic",sans-serif',e.fillText(a,80,n,226),e.fillStyle="#30251f",e.font='30px "Yu Gothic",sans-serif';for(let c of l)e.fillText(c,324,n),n+=42;n+=s/2-32}e.lineWidth=2,e.strokeStyle="#9b783127",e.beginPath(),e.moveTo(640,0),e.lineTo(640,1810);for(let a of[-1,1])for(let l of[1,2.414,.414])e.moveTo(640,0),e.lineTo(640+a*640,640*l);e.stroke();let o=new jn(r);return o.colorSpace=Tt,o.anisotropy=4,o}function $S(r){let e=new Cn,t=[],n=[],i=1.104,s=3.12,o=[0,.109,Math.atan(i/s),Dn/8,Dn/4,3*Dn/8,an],a=O=>{let x=Math.min(i/Math.sin(O),s/Math.cos(O));return[Math.sin(O)*x,Math.cos(O)*x]};for(let O of[-1,1])for(let x=1;x<o.length;x++){let M=(o[x-1]+o[x])/2;for(let[P,L]of[[0,0],a(o[x-1]),a(o[x])])t.push({x:P,z:L,mid:M,side:O}),n.push(.5+O*P/(i*2),1-L/s)}let l=new Ht(new Float32Array(3*t.length),3),c=new Ht(new Float32Array(3*t.length),3);e.setAttribute("position",l),e.setAttribute("color",c),e.setAttribute("uv",new Ht(n,2));let u={value:0},h=new Rn({map:JS(),vertexColors:!0,side:Jn});h.onBeforeCompile=O=>{O.uniforms.ink=u,O.fragmentShader=`uniform float ink;
`+O.fragmentShader.replace("#include <map_fragment>","diffuseColor *= mix(vec4(1.,.952,.84,1.), texture2D(map,vMapUv), ink);")};let f=new Bt(e,h);f.frustumCulled=!1,r.add(f);let d=document.createElement("canvas");d.width=384,d.height=540;let g=d.getContext("2d");g.filter="blur(10px)",g.fillRect(28,36,328,468);let _=new Bt(new Er(2.19,3.06),new Rn({map:new jn(d),transparent:!0,depthWrite:!1,color:2757382}));_.position.set(1.945,2.352,-73.93),r.add(_);let p=new H,m=new H(Math.sin(Dn/4),0,Math.cos(Dn/4)),b=new H(Math.sin(Dn/8),0,Math.cos(Dn/8)),y=new In().setFromEuler(new wr(an,0,0)),v=new In,A=new In,T=-1;function S(O,x,M,P){if(f.visible=O>=1.31,x.visible=!1,_.visible=O>4.932,!f.visible)return;let L=Qn(4.83,4.995,O),k=Qn(4.84,4.95,O),D=1-Qn(4.862,4.912,O),N=1-Qn(4.89,4.953,O),B=1-Qn(4.942,4.98,O),G=Qn(4.96,4.995,O);u.value=Qn(4.925,4.982,O),_.material.opacity=.79*Qn(4.924,4.991,O),_.position.set(1.93+.22*(1-G),2.372-.31*(1-G),-73.93),_.scale.setScalar(.79+.21*G),(O<5||T<5)&&(t.forEach(({x:we,z:ve,mid:Ce,side:Oe},ke)=>{p.set(we,0,ve),Ce>Dn/4&&p.applyAxisAngle(m,-Dn*B),Ce>Dn/8&&Ce<3*Dn/8&&p.applyAxisAngle(b,(Dn-.014)*N);let qe=p.z*.109;p.y+=D*(Math.min(qe,p.x)*1.31-.12*p.z);let K=Qn(4.945,4.979,O)*(1-Qn(4.969+.018*ve/s,4.984+.015*ve/s,O)),Ke=(1-G)*k*.083*Math.sin(3*p.z+5*L)+K*.28*(ve/s)**2;l.setXYZ(ke,Oe*p.x,p.y+Ke,p.z-s*.5);let be=Ce<.109?.48:Ce<Dn/8?Oe>0?1:.84:Ce<Dn/4?.73:Ce<3*Dn/8?.86:.65,Ie=be+(1-be)*(1-B);c.setXYZ(ke,Ie,Ie,Ie)}),l.needsUpdate=!0,c.needsUpdate=!0),T=O;let Q=P?0:1,ee=Qn(4.78,4.935,O);f.position.copy(x.position);let U=Math.sin(ee*Dn);f.position.x+=U*.42*Q,f.position.y+=U*.34,v.copy(x.quaternion),A.setFromEuler(new wr(.22*U,.24*U,-.38*U,"YXZ")),P||v.multiply(A),f.quaternion.copy(v).slerp(y,k);let re=Qn(4.9,4.982,O);f.position.x+=(1.9-f.position.x)*re,f.position.y+=(2.4-f.position.y)*re,f.position.z+=(-73.89-f.position.z)*re;let ge=M.aspect,te=Xg((.8-ge)*1.6),F=.836;f.scale.setScalar(x.scale.x+(.53-.238*te-x.scale.x)*Qn(4.825,4.926,O)),f.scale.lerp(new H(F,F,F),Qn(4.929,4.997,O));let ue=1-Qn(4.7,4.865,O);f.scale.x*=1+ue*.15,f.position.y+=ue*.019,f.position.z-=ue*.04}return{page:f,update:S}}function Yg(r){let e=Object.entries(r.attributes),t=r.attributes.position.count;if(r.index||t<300||e.some(([,l])=>l.isInterleavedBufferAttribute||l.count!==t))return r;let n=r.attributes.position.array,i=new Uint32Array(t),s=0;for(let l=0;l<t;l+=6){let c=Math.min(l+6,t);for(let u=l;u<c;u++){let h=-1,f=u*3;for(let d=l;d<u;d++){let g=d*3;if(n[f]!==n[g]||n[f+1]!==n[g+1]||n[f+2]!==n[g+2])continue;let _=!0;for(let[,p]of e){for(let m=0;m<p.itemSize;m++)if(p.array[u*p.itemSize+m]!==p.array[d*p.itemSize+m]){_=!1;break}if(!_)break}if(_){h=d;break}}h!==-1?i[u]=i[h]:i[u]=s++}}let o=s<=65536?2:4,a=e.reduce((l,[,c])=>l+c.array.BYTES_PER_ELEMENT*c.itemSize,0);if((t-s)*a<=t*o)return r;for(let[l,c]of e){let u=new c.array.constructor(s*c.itemSize),h=0;for(let f=0;f<t;f++)if(i[f]===h){for(let d=0;d<c.itemSize;d++)u[h*c.itemSize+d]=c.array[f*c.itemSize+d];h++}r.setAttribute(l,new c.constructor(u,c.itemSize,c.normalized))}return r.setIndex(new Qt(o===2?Uint16Array.from(i):i,1)),r}function Zg(){let r=document.createElement("canvas");r.width=512,r.height=256;let e=r.getContext("2d"),t=512,n=256,i=(x,M,P,L)=>[(x+.5)/t,1-(M+L-.5)/n,(x+P-.5)/t,1-(M+.5)/n],s=["#255849","#bb4432","#367278","#9a5d31"],o=[];for(let x=0;x<4;x++){let M=132+x*8;for(let P=0;P<21;P++)e.fillStyle=P%2?"#ffe6c1":s[x],e.fillRect(2+Math.floor(P*252/21),M,Math.ceil(252/21),8);o.push([2.5/t,1-(M+4)/n,253.5/t,1-(M+4)/n])}for(let x=0;x<7;x++){let M=18+x*20,P=185,L=15;e.beginPath();for(let k=0;k<7;k++){let D=k*Math.PI*2/7-.24+x%3*.09,N=M+Math.cos(D)*L,B=P+Math.sin(D)*L*.91;k?e.lineTo(N,B):e.moveTo(N,B)}e.closePath(),e.fillStyle=x%2?"#c33631":"#557135",e.fill(),e.fillStyle=x%2?"#e35c4b":"#789252",e.beginPath(),e.moveTo(M-L*.65,P-L*.55),e.lineTo(M+L*.25,P-L*.8),e.lineTo(M+L*.55,P-L*.15),e.lineTo(M-L*.35,P-L*.02),e.closePath(),e.fill()}let a=i(2,168,156,34),l=[[2,207],[160,167],[160,193],[160,219]],c=["#d83213","#a61d14","#ef9136","#ce2614"],u=["#f1633c","#ce3b2c","#ffc262","#e74c37"],h=["#9c2215","#72130e","#c66a18","#932214"],f=[];for(let x=0;x<4;x++){let[M,P]=l[x];for(let L=0;L<5;L++){let k=M+16+L*29,D=P+14+L%2*.75,N=(L+x)%4,B=12.5;e.fillStyle="#3a2517",e.fillRect(k-1,D-15,2,6);let G=e.createRadialGradient(k-4,D-6,1,k,D,B*1.17);G.addColorStop(0,u[N]),G.addColorStop(.48,c[N]),G.addColorStop(1,h[N]),e.fillStyle=G,e.beginPath(),e.ellipse(k,D,B,B*.87,0,0,Math.PI*2),e.fill()}f.push(i(M,P,156,25))}let d=365,g=132;e.fillStyle="#ad7438",e.beginPath(),e.ellipse(d,g+116,26,4.3,0,0,Math.PI*2),e.fill(),e.fillStyle="#d7a355",e.fillRect(d-3.5,g+32,7,83),e.fillStyle="#ffe3ab",e.beginPath(),e.ellipse(d,g+59,12,16,0,0,Math.PI*2),e.fill();let _=e.createLinearGradient(d-35,g+35,d+35,g+35);_.addColorStop(0,"#244c3b"),_.addColorStop(.48,"#457c5b"),_.addColorStop(1,"#17382c"),e.fillStyle=_,e.beginPath(),e.moveTo(d-15,g+21),e.lineTo(d+15,g+21),e.lineTo(d+34,g+60),e.lineTo(d-34,g+60),e.closePath(),e.fill(),e.fillStyle="#efc880",e.fillRect(d-34,g+58,68,3),e.beginPath(),e.ellipse(d,g+19,4,5,0,0,Math.PI*2),e.fill();let p=i(320,132,94,121),m=Array.from({length:4},(x,M)=>i(4+M*29,207,28,25));for(let x=0;x<4;x++){let M=224-x*13,P=424+x%2*3;e.fillStyle=["#5e2017","#203630","#925122","#243942"][x],e.fillRect(P,M,78,12),e.fillStyle="#ecd5ae",e.fillRect(P+3,M+3,70,6),e.fillStyle="#beaa87",e.fillRect(P+3,M+6,70,1)}let b=i(416,178,94,62);e.fillStyle="#252321",e.beginPath(),e.arc(44,44,37,0,Math.PI*2),e.fill();let y=i(4,4,80,80);function v(x,M,P,L,k){e.fillStyle="#603318",e.fillRect(x,M,P,L);for(let D=0;D<3;D++){let N=M+D*L/3,B=L/3-4;e.fillStyle=k[2-D],e.fillRect(x,N+2,P,B),e.fillStyle="#e1a966",e.fillRect(x,N+2,P,1),e.fillStyle="#704226",e.fillRect(x,N+B,P,2),e.fillStyle="#68472c";for(let G of[x+8,x+P-11])e.fillRect(G,N+B*.5,3,3)}return i(x,M,P,L)}let A=v(90,4,132,116,["#cf8747","#b57535","#c08749"]),T=v(230,4,132,116,["#b78142","#c99251","#ab6531"]);e.fillStyle="#603318",e.fillRect(370,4,138,116),e.fillStyle="#8e5e39",e.fillRect(375,9,128,106);for(let x=0;x<5;x++)for(let M=0;M<4;M++){let P=385+x*24.5+M%2*2,L=22+M*27,k=(x+M)%4,D=12.4,N=e.createRadialGradient(P-3,L-4,1,P,L,D*1.25);N.addColorStop(0,u[k]),N.addColorStop(.48,c[k]),N.addColorStop(1,h[k]),e.fillStyle=N,e.beginPath(),e.ellipse(P,L,D,D*.94,0,0,Math.PI*2),e.fill(),e.fillStyle="#56311e",e.beginPath(),e.ellipse(P,L,2.2,1.6,0,0,Math.PI*2),e.fill()}let S=i(370,4,138,116),O=new jn(r);return O.colorSpace=Tt,O.generateMipmaps=!1,O.minFilter=An,O.magFilter=An,{texture:O,stripeUV:o,flower:a,apples:f,appleCells:m,lamp:p,books:b,pit:y,crateFront:A,crateSide:T,crateTop:S}}var{sin:Mi,cos:as,PI:Wt}=Math,wt=Wt/2,ls=H,St=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)},vn=(r,e,t)=>r+(e-r)*t,Kg=r=>St(3.63,3.94,r)*(1-St(4.25,4.76,r)),Zc,Yo=new Map;function jS(r,e){if(Yo.has(r))return Yo.get(r);let t=new Promise((n,i)=>{let s=document.createElement("script"),o=window.flightAssetVersions?.[r];s.src=r+(o?"?v="+o:"")+(e?(o?"&":"?")+"retry="+e:"");let a=c=>{clearTimeout(l),s.onload=s.onerror=null,s.remove(),c?i(c):n()},l=setTimeout(()=>a(new Error("Texture load timed out: "+r)),12e3);s.onload=()=>a(),s.onerror=()=>a(new Error("Texture load failed: "+r)),document.head.append(s)}).catch(n=>{throw Yo.delete(r),n});return Yo.set(r,t),t}function Jg(r=0){return Zc||(Zc=Promise.all(["street-textures.js","reading-texture.js","hall-textures.js"].map(e=>jS(e,r))).then(()=>{let e={...window.streetMaps,reading:window.readingMap,...window.hallMaps};for(let t of["facades","library","figures","tiles","sky","reading","stairs","vista","river"])if(typeof e[t]!="string"||!e[t].startsWith("data:image/"))throw Yo.clear(),new Error("Missing street texture: "+t);return e}).then(async e=>{let t={};return await Promise.all(Object.entries(e).map(async([n,i])=>{let s=new Image;s.src=i,await s.decode();let o=new _n(s);o.colorSpace=Tt,o.anisotropy=4,o.needsUpdate=!0,t[n]=o})).catch(n=>{throw Yo.clear(),n}),t}).catch(e=>{throw Zc=null,e})),Zc}function $g(r,e){let t=new Bo,n=new jt(57,1,.07,170);t.fog=new Ac(16771541,.011);let i=new ss(16773581,2.28);i.position.set(17,36,-43),i.target.position.set(0,0,-22),i.castShadow=!0,i.shadow.mapSize.set(1536,1536),Object.assign(i.shadow.camera,{left:-33,right:33,bottom:-29,top:29,near:1,far:86}),i.shadow.normalBias=.018,i.shadow.bias=-21e-5,t.add(new Wo(16775409,14799838,1.92),i,i.target);let s=!0,o=451,a=()=>(o=o*16807%2147483647)/2147483647,l=new Map,c={},u=new Ze,h=new ls,f=new ls,d=new Vt,g=new Er,_=new or,p=Zg();r.decorflat=p.texture;let m=_.clone(),b=m.attributes.position,y=m.attributes.uv;for(let C=0;C<b.count;C++)y.setXY(C,b.getZ(C)+.5,.5);let v=[0,0,1,1],A=[.01,.51,.49,.99],T=[.01,.01,.49,.49],S=[.51,.51,.99,.99],O=16774623,x=12959440,M=6304536,P=14459742,L=0,k=!1;function D(C,E,V,W,Y,ne,ye,Le,Re,Qe=0,tt=0,We=0,Tn=v){if(k)return;let bt=E+L;l.has(bt)||l.set(bt,{key:E,p:[],u:[],c:[]});let tn=l.get(bt),Rt=C.attributes;u.set(V),d.position.set(W,Y,-ne),d.scale.set(ye,Le,Re),d.rotation.set(tt,Qe,We,"ZXY"),d.updateMatrix();for(let nn=0;nn<(C.index||Rt.position).count;nn++){let pn=C.index?C.index.getX(nn):nn;f.fromBufferAttribute(Rt.position,pn).applyMatrix4(d.matrix),h.fromBufferAttribute(Rt.normal,pn).applyQuaternion(d.quaternion);let Mt=C===g?1:.85+.19*Math.max(0,h.y*.9+h.z*.2-h.x*.51);tn.p.push(f.x,f.y,f.z);let rn=E==="sky"?1.12+.38*St(.42,.98,vn(Tn[1],Tn[3],Rt.uv.getY(pn))):1;tn.c.push(u.r*Mt*rn,u.g*Mt*rn,u.b*Mt*rn),tn.u.push(vn(Tn[0],Tn[2],Rt.uv.getX(pn)),vn(Tn[1],Tn[3],Rt.uv.getY(pn)))}}function N(C,E,V,W,Y,ne,ye,Le,Re=0,Qe=0){D(g,C,V,W,Y,ne,ye,Le,1,Re,Qe,0,E)}function B(C,E,V,W,Y,ne,ye,Le=0,Re=0,Qe=0){D(_,"solid",C,E,V,W,Y,ne,ye,Le,Re,Qe)}function G(C,E,V,W,Y,ne,ye){N("tiles",C,E,V,W,Y,ne,ye,0,-wt)}function Q(C,E,V,W,Y){N("shadow",v,16777215,C,E+.014,V,W,Y,0,-wt)}let ee=document.createElement("canvas");ee.width=ee.height=128;let U=ee.getContext("2d"),re=U.createRadialGradient(64,64,0,64,64,64);re.addColorStop(0,"rgba(0,0,0,.68)"),re.addColorStop(.58,"rgba(0,0,0,.42)"),re.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=re,U.fillRect(0,0,128,128),r.shadow=new jn(ee);let ge=["LIBRAIRIE","MARCH\xC9","CAF\xC9","BOUTIQUE","\u6850 \u8C37 \u592A \u967D","PROFILE   \u2197","SKILLS   \u2197","BIBLIOTH\xC8QUE"],te=document.createElement("canvas");te.width=1024,te.height=1024;let F=te.getContext("2d");F.textAlign="center",F.textBaseline="middle",ge.forEach((C,E)=>{F.fillStyle=["#204139","#883028","#264645","#633f2b","#194336","#194336","#814326","#513522"][E],F.fillRect(0,128*E,1024,128),F.fillStyle="#fff1bb",F.font="bold 84px Georgia,serif",F.fillText(C,512,128*E+68)}),F.save(),F.translate(8,512);let ue=F.createLinearGradient(0,0,216,256);ue.addColorStop(0,"#285347"),ue.addColorStop(.5,"#173f35"),ue.addColorStop(1,"#102c28"),F.fillStyle=ue,F.fillRect(0,0,216,256),F.strokeStyle="#b89153",F.lineWidth=2,F.strokeRect(6,6,204,244),F.strokeStyle="#d7bd84",F.lineWidth=.75,F.strokeRect(10,10,196,236);for(let C of[16,200])for(let E of[16,240])F.beginPath(),F.arc(C,E,2.4,0,2*Wt),F.fillStyle="#d6b477",F.fill();F.strokeStyle="#d8b56d",F.lineWidth=1.8,F.beginPath(),F.arc(108,48,13,0,2*Wt),F.stroke();for(let C=0;C<12;C++){let E=C*Wt/6;F.beginPath(),F.moveTo(108+17*as(E),48+17*Mi(E)),F.lineTo(108+23*as(E),48+23*Mi(E)),F.stroke()}F.fillStyle="#e7cc89",F.font="bold 28px Georgia,serif",F.fillText("PROFILE",108,91,192),F.strokeStyle="#b89153",F.lineWidth=.8,F.beginPath(),F.moveTo(35,110),F.lineTo(181,110),F.stroke(),F.save(),F.strokeStyle="#e7cc89",F.lineWidth=2.45,F.lineCap="round",F.lineJoin="round",F.beginPath(),F.ellipse(76,158,44,12,0,0,2*Wt),F.stroke(),F.beginPath(),F.moveTo(32,158),F.lineTo(32,202),F.bezierCurveTo(32,219,120,219,120,202),F.lineTo(120,158),F.stroke(),F.beginPath(),F.moveTo(32,177);for(let C=0;C<6;C++){let E=32+C*88/6;F.quadraticCurveTo(E+88/12,185+(C===2||C===3?4:1),E+88/6,177)}F.stroke(),F.beginPath(),F.moveTo(32,191),F.bezierCurveTo(47,201,105,201,120,191),F.stroke(),F.beginPath(),F.moveTo(32,200),F.bezierCurveTo(17,204,21,218,38,222),F.bezierCurveTo(61,230,112,229,130,217),F.quadraticCurveTo(135,209,120,205),F.stroke(),F.beginPath(),F.moveTo(75,126),F.bezierCurveTo(52,119,54,140,72,155),F.bezierCurveTo(88,147,96,126,75,126),F.closePath(),F.stroke(),F.beginPath(),F.moveTo(75,126),F.lineTo(67,118),F.lineTo(76,121),F.lineTo(82,116),F.lineTo(82,125),F.lineTo(91,123),F.lineTo(83,130),F.stroke(),F.lineWidth=1.4;for(let[C,E]of[[64,134],[74,132],[84,136],[69,142],[78,143],[73,149]])F.beginPath(),F.moveTo(C,E),F.lineTo(C+.8,E+1.8),F.stroke();F.lineWidth=2.45,F.beginPath(),F.moveTo(139,178),F.lineTo(145,211),F.quadraticCurveTo(162,216,179,211),F.lineTo(185,178),F.closePath(),F.stroke(),F.beginPath(),F.moveTo(137,178),F.bezierCurveTo(129,174,133,166,143,164),F.bezierCurveTo(138,158,147,151,153,151),F.bezierCurveTo(148,143,157,138,161,130),F.bezierCurveTo(164,142,176,144,175,151),F.bezierCurveTo(185,153,185,161,180,164),F.bezierCurveTo(190,168,193,175,185,178),F.closePath(),F.stroke(),F.lineWidth=1.6,F.beginPath(),F.moveTo(143,164),F.bezierCurveTo(155,169,168,168,180,164),F.moveTo(153,151),F.quadraticCurveTo(164,155,175,151),F.moveTo(146,183),F.lineTo(151,207),F.moveTo(155,182),F.lineTo(158,210),F.moveTo(164,182),F.lineTo(164,210),F.moveTo(175,182),F.lineTo(171,208),F.stroke(),F.restore(),F.restore(),F.save(),F.translate(8,768);let we=F.createLinearGradient(0,0,0,128);we.addColorStop(0,"#98623b"),we.addColorStop(1,"#6e3d22"),F.fillStyle=we,F.fillRect(0,0,416,128),F.strokeStyle="#e1b67b",F.lineWidth=3,F.strokeRect(5,5,406,118),F.fillStyle="#fff2bd",F.font="bold 92px Georgia,serif",F.fillText("SKILLS",208,66,392),F.restore(),r.labels=new jn(te),r.labels.colorSpace=Tt;let ve=[9/1024,1-767/1024,223/1024,1-513/1024],Ce=[9/1024,1-895/1024,423/1024,1-769/1024],Oe=(C,E,V,W,Y,ne,ye=0)=>N("labels",[.004,1-(C+1)/8+.002,.996,1-C/8-.002],16777215,E,V,W,Y,ne,ye);function ke(C,E,V){N("decorflat",p.pit,16777215,C,V+.018,E,.87,.87,0,-wt)}function qe(C,E,V,W=0,Y=0,ne=!1){ne&&ke(C,E,Y);let ye=W?[.383,.015,.64,.995]:[.002,.008,.352,.995],Le=V*(W?.41:.7);N("figures",ye,16775135,C,Y+V/2,E,Le,V),N("figures",ye,15918797,C,Y+V/2,E,Le*.83,V,wt)}function K(C,E,V=0){B(2635319,C,V+1.58,E,.084,3.16,.084),B(2635319,C,V+.24,E,.22,.48,.22),B(2766129,C,V+3.05,E,.41,.12,.41),B(16768395,C,V+3.41,E,.36,.62,.36);for(let W of[-1,1])for(let Y of[-1,1])B(3945508,C+W*.18,V+3.41,E+Y*.18,.035,.62,.035);for(let W=0;W<4;W++)B(2701107,C,V+3.76+W*.075,E,.54-W*.12,.09,.54-W*.12);B(P,C,V+4.1,E,.09,.18,.09)}function Ke(C,E,V,W=5.65,Y=10.6,ne=8.6,ye=!0){let Le=-C*wt,Re=C*(W+3.5),Qe=C*W,tt=V%2*.5+.005,We=V<2?.505:.005,Tn=[tt,We,tt+.49,We+.49];N("facades",Tn,C===1?16774109:14342624,Qe,Y/2,E,ne,Y,Le);for(let Rt of[-1,1])N("facades",Tn,O,Re,Y/2,E+Rt*ne/2,7,Y,Rt<0?0:Wt),B(14794641,Qe,Y/2,E+Rt*(ne*.5-.09),.25,Y,.18),D(g,"tiles",C<0?14205359:O,Re+Rt*1.86,Y+1.36,E,4.64,ne+.45,1,0,-wt,-Rt*.56,S),B(10309940,Re+Rt*1.86,Y+1.16,E,4.54,.28,ne+.34,0,0,-Rt*.56);B(11957325,Re,Y+2.39,E,.32,.28,ne+.44),B(13013608,Re-.85,Y+2,E+2,.65,3.5,.65),B(M,Re-.85,Y+3.75,E+2,.87,.19,.86);for(let Rt of[.397,.684,.99])B(15125930,Qe,Y*Rt,E,.35,.17,ne+.11);for(let Rt of[.46,.755])for(let nn of[-1,0,1]){let pn=E+nn*ne*.315,Mt=Qe-C*.19,rn=Y*Rt,mt=ne*.195;N("solid",v,9990228,Mt-C*.225,rn,pn,mt,.19,Le),N("solid",v,7886136,Mt,rn-.095,pn,.45,mt,0,wt),N("solid",v,11305051,Mt,rn+.095,pn,.45,mt,0,-wt),N("solid",v,9728079,Mt,rn,pn-mt/2,.45,.19);for(let sn=0;sn<7;sn++)a()}let tn=[2447433,12272690,3568248,10116401][V];ye&&(D(m,"decorflat",16777215,Qe-C*.88,3.22,E,1.98,.085,ne*.9242,0,0,C*.36,p.stripeUV[V]),D(m,"decorflat",16777215,Qe-C*1.79,2.79,E,.075,.25,ne*.9242,0,0,0,p.stripeUV[V]),Q(Qe-C*.52,.12,E,4.4,ne*1.26)),B(tn,Qe-C*.12,3.95,E,.15,.56,4.43),Oe(V,Qe-C*.22,3.95,E,4.4,.55,Le)}for(let C=0;C<6;C++){let E=-14+C*8.6;L=C<3?0:1;for(let V of[-1,1])G(A,16771788,0,0,E+V*2.15,5.4,4.31);for(let V of[-1,1]){G(A,V===1?16440240:12039617,V*4.3,.12,E,3.5,8.62);for(let W=0;W<8;W++)B(15127478,V*2.63,.061,E+(W-3.5)*1.075,.24,.154,1.06);Ke(V,E,(C+(V===1?1:2))%4,5.65,10.3+(C+V+1)%3*.55),C>0&&C<6&&K(V*3.05,E-3.67,.12),(C===1||C===4||C===5)&&qe(V*(C===5?3.08:3.44),E+3.13,C===5?4.3:5.3,C===4||C===5?1:0,.12,!0)}}L=1;let be=Wt/12,Ie=-3.12,Ae=5.3,j=(C,E)=>[Ie+(C-Ie)*as(be)-(E-Ae)*Mi(be),Ae+(C-Ie)*Mi(be)+(E-Ae)*as(be)],Ve=(C,E,V,W,Y,ne,ye)=>{let[Le,Re]=j(E,W);B(C,Le,V,Re,Y,ne,ye,be)};for(let C of[-3.88,-2.36])Ve(M,C,1.17,5.3,.115,2.11,.12);Ve(M,-3.12,1.39,5.34,1.67,1.93,.15),Ve(2180151,-3.12,1.4,5.23,1.43,1.7,.075);let[I,w]=j(-3.12,5.165);N("labels",ve,16777215,I,1.4,w,1.39,1.65,be),Ve(10052154,-3.12,2.385,5.28,1.79,.095,.21),Ve(10052154,-3.12,.43,5.28,1.76,.08,.19),Q(-3.4,.12,5.3,2.8,1.55);for(let C=0;C<8;C++){if(C===2||C===4)continue;let E=C%2?4.21:3.06,V=20.9+Math.floor(C/2)*1.22,W=C%2?.84:.52,Y=C===0?.52:0;if(Q(E,.12,V,1.7,1.6),C===3||C===5){N("decorflat",p.crateFront,16777215,E,.12+W/2,V-.495,1.09,W),N("decorflat",p.crateSide,16777215,E-.568,.12+W/2,V,.99,W,-wt),N("decorflat",p.crateSide,12165507,E+.516,.12+W/2,V,.99,W,wt),N("decorflat",p.crateTop,16777215,E,.12+W+.006,V,1.04,.91,0,-wt),N("decorflat",p.apples[C%4],16777215,E,.12+W+.11,V-.33,.91,.24),N("decorflat",p.apples[(C+1)%4],15918799,E-.37,.12+W+.11,V,.84,.24,-wt);for(let ne=0;ne<20;ne++)a(),a();continue}if(Y){for(let ne=0;ne<3;ne++){let ye=.12+W*(ne+.5)/3;N("solid",v,[13600583,11892021,12617545][ne],E,ye,V-.47,1.09,W/3-.013),N("solid",v,[12026178,13210193,11232561][ne],E-.545,ye,V,.94,W/3-.013,-wt);for(let Le of[-1,1])N("solid",v,7226665,E+.44*Le,ye,V-.474,.025,.025),N("solid",v,7488807,E-.549,ye,V+.37*Le,.025,.025,-wt)}N("solid",v,M,E,.12+W/2,V-.461,1.08,W),N("solid",v,M,E-.536,.12+W/2,V,.94,W,-wt),N("solid",v,7356966,E,.12+W,V-.475,1.09,.029),N("solid",v,7356966,E-.55,.12+W,V,.94,.029,-wt)}Y?N("solid",v,9330233,E,.204+Y,V,1.04,.91,0,-wt):B(9330233,E,.162,V,1.04,.084,.91);for(let ne of[-1,1])B(M,E+ne*.485,W/2+.12+Y,V,.07,W,.91),B(M,E,W/2+.12+Y,V+ne*.42,.9,W,.07);for(let ne=0;ne<3;ne++){let ye=.12+Y+W*(ne+.5)/3;B([13600583,11892021,12617545][ne],E,ye,V-.47,1.09,W/3-.032,.05);for(let Le of[-1,1])N("solid",v,7226665,E+.44*Le,ye,V-.515,.025,.025),N("solid",v,7488807,E-.585,ye,V+.37*Le,.026,.026,-wt);B([12026178,13210193,11232561][ne],E-.54,ye,V,.055,W/3-.032,.99)}for(let ne=0;ne<5;ne++)for(let ye=0;ye<4;ye++){let Le=W+Y+.115+a()*.052;a();let Re=E+(ne-2)*.17,Qe=V+(ye-1.5)*.174,tt=p.appleCells[(ye+ne)%4];N("decorflat",tt,16777215,Re,Le,Qe,.26,.26,-.57),N("decorflat",tt,16777215,Re,Le,Qe,.26,.26,wt-.57)}}N("labels",Ce,16777215,3.06,.905,20.392,1.02,.35),N("labels",Ce,16777215,2.485,.905,20.9,.88,.35,-wt),N("figures",[.704,.005,.956,.999],16777215,3.08,1.24,22.16,1.14,2.25,-.38),Q(2.88,.12,21.8,1.8,1.29);for(let C=0;C<3;C++){let E=10.5+C*2.9;B(11105357,-3.95,.89,E,1.02,.11,1.02),B(3746592,-3.95,.5,E,.14,.8,.14),Q(-3.97,.12,E,1.87,1.69);for(let V of[-1,1]){B(9720881,-3.95,.55,E+V*.83,.58,.14,.52),B(7751725,-3.95,.84,E+V*1.07,.58,.74,.08);for(let W of[-1,1])B(M,-3.95+W*.22,.33,E+V*.81,.08,.46,.1)}}L=2;for(let C=0;C<8;C++)N("river",C%2?[1,0,0,1]:v,16777215,(C-3.5)*21.25,-1,39.8,21.25,14.6,0,-wt);for(let C=0;C<500;C++){let E=(a()-.5)*62;Math.abs(E)>3&&(a(),a(),a())}for(let C of[32.99,46.5])for(let E=-7;E<=7;E++){let V=E*7;if(k=Math.abs(E)>=6,G(A,16375735,V,-.01,C+(C<40?-4:4),7.01,8.01),N("tiles",T,11966329,V,-.85,C,7,1.67),Math.abs(V)>3){B(14730405,V,.4,C,7,.82,.52);let W=5+a()*4;C<40&&Math.abs(V)>=14&&qe(V,C-1.3,W,E%2===0?1:0,0,!0)}}k=!1;for(let C=0;C<4;C++)G(A,O,0,.011,34.7+C*3.4,5.67,3.42);for(let C of[-1,1]){for(let E=0;E<17;E++)B(E%3?13346940:14334599,C*2.76,.41,33.38+E*.8,.51,.82,.786),N("tiles",T,O,C*2.493,.44,33.38+E*.8,.785,.76,-C*wt),B(16768942,C*2.76,.86,33.38+E*.8,.65,.15,.79);for(let E of[33.45,39.76,46])K(C*2.76,E,.96);for(let E=0;E<5;E++)k=E>=3,Ke(C,53.3+E%2*2,E%4,10+E*7.04,9+a()*4,7.6,E!==0);for(let E=0;E<10;E++){let V=C*(10+a()*34),W=7+a()*7;k=Math.abs(V)>34,Math.abs(V)>16.5&&qe(V,27,W,E%2)}k=!1}for(let C of[-1,1]){for(let E=0;E<3;E++){let V=(E+(C===1?1:2))%4,W=V%2*.5+.005,Y=V<2?.505:.005,ne=11.4+E*.55;N("facades",[W,Y,W+.49,Y+.49],C>0?14931133:13156801,C*(11.1+E*7.1),ne/2,58.7,7.12,ne)}G(A,C>0?14994345:14010553,C*18.6,-.015,55.1,22.4,9.3)}N("sky",[0,.44,1,1],16777215,0,43,79,244,72);for(let C of[-1,1])N("sky",[0,.36,1,.455],O,C*60,-1,79,104,16);for(let C of[-1,1])N("sky",[0,.425,1,1],O,65*C,16,38,132,47,-C*wt);L=3;let q=56,le=17,se=15,ae=1.83,Me=5.19,_e=5.4,me=4.3,Fe=46.59,Ye=56;for(let C=-2;C<=2;C++){let E=C*_e-_e/2,V=E+_e,W=Math.max(-10.5,E),Y=Math.min(10.5,V);if(!(Y<=W))for(let ne=Fe;ne<Ye-.001;ne+=me){let ye=Math.min(Ye,ne+me),Le=[vn(A[0],A[2],(W-E)/_e),A[1],vn(A[0],A[2],(Y-E)/_e),vn(A[1],A[3],(ye-ne)/me)];G(Le,16771788,(W+Y)/2,.006,(ne+ye)/2,Y-W,ye-ne+.009)}}function oe(C,E,V,W){let Y=[.5+C/le,V/se,.5+E/le,W/se];N("library",Y,16777215,(C+E)/2,(V+W)/2,q,E-C,W-V)}oe(-8.5,-ae,0,Me),oe(ae,8.5,0,Me),oe(-8.5,8.5,Me,se),B(14859657,0,se+.2,56.2,17.9,.51,1.44),B(5328449,0,se+.83,56.6,17.6,.83,1.6);for(let C of[-1,1]){for(let E of[2.16,7.99])B(13346161,C*E,6.9,55.85,.29,13.8,.36),B(13741699,C*E,.63,55.74,.63,1.26,.56),B(15318919,C*E,13.6,55.74,.74,.52,.56);N("stairs",C===1?[1,0,0,1]:v,16777215,C*2.12,2.63,59.5,7.04,5.26,-C*wt)}let Je=[.505,.505,.997,.995],Be=68.52-11.31/2,je=55.99,Ne=Be-je;for(let C=-1;C<=1;C++){let E=C*3.008-1.504,V=E+3.008,W=Math.max(-2.24,E),Y=Math.min(2.24,V);if(Y<=W)continue;let ne=[vn(Je[0],Je[2],(W-E)/3.008),vn(Je[3],Je[1],Ne/11.31),vn(Je[0],Je[2],(Y-E)/3.008),Je[3]];N("reading",ne,13938311,(W+Y)/2,.009,(je+Be)/2,Y-W,Ne+.008,0,-wt)}for(let C=-1;C<=1;C++){let E=C*3.008-1.504,V=E+3.008,W=Math.max(-2.21,E),Y=Math.min(2.21,V);if(Y<=W)continue;let ne=[vn(Je[0],Je[2],(W-E)/3.008),Je[1],vn(Je[0],Je[2],(Y-E)/3.008),Je[3]];N("reading",ne,9989973,(W+Y)/2,5.195,59.55,Y-W,7.1,0,wt)}for(let C of[56.14,58.46,60.78,62.94])N("reading",Je,6505259,0,5.192,C,4.42,.69,0,wt),N("reading",Je,13738872,0,5.189,C,4.42,.55,0,wt),N("reading",Je,16769981,0,5.186,C,4.42,.43,0,wt),N("reading",Je,8410936,0,5.183,C+.204,4.42,.053,0,wt);let Ee=[],$e=document.createElement("canvas");$e.width=384,$e.height=1024;let ie=$e.getContext("2d"),_t=r.reading.image;function Se(C,E,V,W,Y,ne=0,ye=.2){let Le=_t.width,Re=_t.height;C.drawImage(_t,Le*(.51+ne),Re*.012,Le*(.47-ne),Re*.478,E,V,W,Y),C.fillStyle="rgba(41,19,10,"+ye+")",C.fillRect(E,V,W,Y)}Se(ie,0,0,384,1024,0,.24);let he=ie.createLinearGradient(0,0,384,0);he.addColorStop(0,"#28130c90"),he.addColorStop(.15,"#d9ab6b15"),he.addColorStop(.48,"#4a23152a"),he.addColorStop(.82,"#d9ab6b19"),he.addColorStop(1,"#24100995"),ie.fillStyle=he,ie.fillRect(0,0,384,1024);function z(C,E,V,W,Y=!1){ie.beginPath(),ie.moveTo(C,E+W),ie.lineTo(C,E+(Y?W*.34:0)),Y?ie.quadraticCurveTo(C+V/2,E-W*.25,C+V,E+W*.34):ie.lineTo(C+V,E),ie.lineTo(C+V,E+W),ie.closePath()}function de(C,E,V,W,Y){let ne=ie.createLinearGradient(C,E,C+V,E+W);ne.addColorStop(0,"#29120888"),ne.addColorStop(.45,"#25100921"),ne.addColorStop(1,"#170b0880"),ie.save(),z(C,E,V,W,Y),ie.clip(),Se(ie,C,E,V,W,.07,.34),ie.fillStyle=ne,ie.fillRect(C,E,V,W),ie.restore();for(let[ye,Le,Re]of[[0,15,"#321b12"],[4,6,"#b27c47"],[10,5,"#784522"],[15,3,"#e2ad6b"],[20,7,"#52301a"],[26,3,"#bd8144"],[31,4,"#2a1712"],[36,1.6,"#b67d4d"]])z(C+ye,E+ye,V-2*ye,W-2*ye,Y),ie.strokeStyle=Re,ie.lineWidth=Le,ie.stroke()}de(35,66,314,326,!0),de(35,433,314,252,!1),de(35,726,314,251,!1);function pe(C,E,V){ie.save(),ie.translate(C,E),ie.scale(V,V),ie.lineCap="round",ie.lineJoin="round";function W(Y){ie.save(),ie.translate(1.8,2.8),Y(),ie.strokeStyle="#29160f",ie.lineWidth=6.4,ie.stroke(),ie.restore(),Y(),ie.strokeStyle="#aa7440",ie.lineWidth=4.1,ie.stroke(),ie.save(),ie.translate(-.75,-.85),Y(),ie.strokeStyle="#e6bc7caa",ie.lineWidth=1.3,ie.stroke(),ie.restore()}for(let Y of[-1,1])W(()=>{ie.beginPath(),ie.moveTo(0,56),ie.bezierCurveTo(36*Y,37,65*Y,4,54*Y,-23),ie.bezierCurveTo(47*Y,-42,22*Y,-38,25*Y,-15),ie.bezierCurveTo(27*Y,-3,43*Y,-8,40*Y,-19)}),W(()=>{ie.beginPath(),ie.moveTo(0,28),ie.bezierCurveTo(16*Y,6,38*Y,-4,72*Y,12),ie.bezierCurveTo(62*Y,27,47*Y,26,35*Y,13),ie.moveTo(0,9),ie.bezierCurveTo(29*Y,-11,17*Y,-38,0,-57)}),W(()=>{ie.beginPath(),ie.moveTo(16*Y,43),ie.quadraticCurveTo(48*Y,37,58*Y,53),ie.quadraticCurveTo(38*Y,58,16*Y,43)});W(()=>{ie.beginPath(),ie.moveTo(0,-80),ie.quadraticCurveTo(24,-48,0,-34),ie.quadraticCurveTo(-24,-48,0,-80),ie.closePath(),ie.moveTo(0,-34),ie.lineTo(0,54)});for(let Y=0;Y<8;Y++){let ne=Y*Wt/4;ie.beginPath(),ie.ellipse(11*as(ne),11*Mi(ne)+3,4.5,8,ne+wt,0,2*Wt),ie.fillStyle="#b47b45",ie.fill(),ie.strokeStyle="#54321e",ie.lineWidth=1.4,ie.stroke()}ie.beginPath(),ie.arc(0,3,5.5,0,2*Wt),ie.fillStyle="#e0b375",ie.fill(),ie.restore()}pe(192,253,1.02),pe(192,554,.66),pe(192,846,.7);for(let C of[28,409,701,997]){let E=ie.createLinearGradient(0,C,0,C+12);E.addColorStop(0,"#2c160f"),E.addColorStop(.26,"#8c552c"),E.addColorStop(.42,"#d8a164"),E.addColorStop(.72,"#81512b"),E.addColorStop(1,"#30190e"),ie.fillStyle=E,ie.fillRect(15,C,354,12)}for(let C of[15,369])ie.strokeStyle="#c9a07070",ie.lineWidth=2,ie.beginPath(),ie.moveTo(C,13),ie.lineTo(C,1011),ie.stroke();let He=document.createElement("canvas");He.width=512,He.height=336;let ce=He.getContext("2d");ce.beginPath(),ce.moveTo(0,336),ce.lineTo(0,236),ce.ellipse(256,236,256,231,0,Wt,2*Wt),ce.lineTo(512,336),ce.closePath(),ce.clip(),Se(ce,0,0,512,336,.03,.25);for(let C=0;C<=8;C++){let E=Wt+C*Wt/8,V=256+195*as(E),W=236+176*Mi(E);ce.beginPath(),ce.moveTo(256,236),ce.lineTo(V,W),ce.strokeStyle="#3a2114",ce.lineWidth=8,ce.stroke(),ce.strokeStyle="#b37c49",ce.lineWidth=2.4,ce.stroke()}ce.beginPath(),ce.ellipse(256,236,65,59,0,Wt,2*Wt),ce.strokeStyle="#352015",ce.lineWidth=12,ce.stroke(),ce.strokeStyle="#c1955f",ce.lineWidth=3,ce.stroke();for(let[C,E,V]of[[248,16,"#362014"],[237,5,"#b88051"],[221,23,"#57321f"],[209,4,"#ce9862"],[202,5,"#331b11"]])ce.beginPath(),ce.ellipse(256,236,C,C*.905,0,Wt,2*Wt),ce.strokeStyle=V,ce.lineWidth=E,ce.stroke();for(let C of[0,256])ce.fillStyle="#48291c",ce.fillRect(C+21,248,214,54),ce.strokeStyle="#b27b4d",ce.lineWidth=4,ce.strokeRect(C+24,251,208,48),ce.strokeStyle="#341d13",ce.strokeRect(C+31,258,194,34);for(let[C,E,V]of[[228,9,"#422619"],[237,4,"#d59a60"],[311,14,"#331c12"],[325,4,"#bd8758"],[329,7,"#503022"]])ce.fillStyle=V,ce.fillRect(0,C,512,E);ce.fillStyle="#341d13",ce.fillRect(252,0,8,312),ce.fillStyle="#b87d4c",ce.fillRect(260,0,2,312),r.transom=new jn(He),r.transom.colorSpace=Tt,N("transom",v,16777215,0,Me+1.173,55.89,ae*2,2.37);let rt=new jn($e);rt.colorSpace=Tt,rt.anisotropy=2;let xt=new Rn({map:rt}),Ue=new Ho({color:13210696,specular:16770225,shininess:52}),Pe=new Ho({color:7753770,specular:13212505,shininess:23}),ze=new or(.047,.35,.055),fe=new zo(.045,8,6),Xe=new or(.12,.49,.022);for(let C of[-1,1]){let E=new Ui;E.position.set(C*ae,0,-q+.03);let V=new Bt(new or(ae,Me,.14),xt);V.position.set(-C*ae/2,Me/2,0);let W=-C*.7,Y=-.49,ne=new Bt(Xe,Pe);ne.position.set(W,Y,.085),V.add(ne);let ye=new Bt(ze,Ue);ye.position.set(W,Y,.149),V.add(ye);for(let Le of[-.18,.18]){let Re=new Bt(fe,Ue);Re.position.set(W,Y+Le,.12),V.add(Re)}E.add(V),t.add(E),Ee.push(E)}L=4;let Ge=qg({quad:N,box:B,emit:D,block:_,shadow:Q,maps:r,scene:t,flat:p}),et=[];for(let[C,E]of l){let V=new Cn;for(let[ye,Le,Re]of[["position",E.p,3],["uv",E.u,2],["color",E.c,3]])V.setAttribute(ye,new Ht(Le,Re));let W=["solid","tiles","facades","library","apple","decorflat","river"].includes(E.key),Y=E.key==="apple"?Ho:W?Nc:Rn;if(W&&V.computeVertexNormals(),E.key==="apple"){let ye=V.attributes.normal,Le=new ls;for(let Re=0;Re<ye.count;Re+=240){Le.set(0,0,0);for(let Qe=Re;Qe<Re+240;Qe++)Le.add(f.fromBufferAttribute(V.attributes.position,Qe));Le.divideScalar(240);for(let Qe=Re;Qe<Re+240;Qe++)f.fromBufferAttribute(V.attributes.position,Qe).sub(Le).normalize(),ye.setXYZ(Qe,f.x,f.y,f.z)}}c[E.key]||(c[E.key]=new Y({map:r[E.key]||null,vertexColors:!0,side:Jn,alphaTest:["figures","transom","decorflat"].includes(E.key)?.49:0,transparent:["shadow","glow","sunpatch"].includes(E.key),depthWrite:!["shadow","glow","sunpatch"].includes(E.key),fog:E.key!=="sky"&&E.key!=="vista",blending:E.key==="glow"||E.key==="sunpatch"?cc:$r})),Yg(V);let ne=new Bt(V,c[E.key]);ne.matrixAutoUpdate=!1,ne.receiveShadow=W,ne.castShadow=W&&E.key!=="river"||E.key==="figures",t.add(ne),et.push({mesh:ne,inside:E.key==="vestibule",sky:E.key==="sky",zone:Number(C.slice(-1))})}l.clear();let pt=[[1.26,1.7,14,-13,0,1,6],[1.58,1.3,6.3,-7,.2,1.65,7],[1.82,-.25,2.77,-2.7,-1.25,1.97,6],[2,-.92,1.88,.96,-2.11,1.69,5.95],[2.24,-1.08,1.77,4.48,-.29,1.65,10],[2.55,.12,2.17,10.33,.74,1.8,18],[2.8,.97,2,15.52,1.62,1.4,21.67],[3,1.05,1.45,18.43,2.36,1.34,21.89],[3.2,.61,1.73,21.18,.27,1.62,27],[3.54,-.22,2.64,26.9,.16,2.36,36],[3.86,-1.56,5.32,32.6,.28,2.7,46.8],[4,-1.78,5.42,36.4,.44,5.9,53],[4.28,1.08,2.47,43.1,0,4.89,56],[4.53,.42,1.93,49.22,0,3.34,56],[4.78,0,1.88,56,0,1.86,61],[4.806,.06,1.95,59.7,-.12,2.17,64.7],[4.833,-.18,2.15,62.9,-.43,2.39,68],[4.865,-.85,2.48,65.31,-.56,2.78,70.1],[4.895,-.53,2.26,66.82,.86,2.48,71.4],[4.93,.35,2.19,68.31,1.87,2.53,73.42],[4.963,1.05,2.42,69.26,1.9,2.39,73.89],[5,1.52,2.4,70.24,1.83,2.4,73.88],[5.17,1.62,2.4,70.28,1.84,2.4,73.88],[5.58,.07,2.63,70.04,-1.16,2.55,73.41],[6,-1.91,2.21,70.53,-2.34,2.15,73.48],[6.13,-2.12,2.02,70.99,-3.65,1.98,73.32],[6.32,-2.94,1.78,71.97,-6.61,1.69,72.87],[6.52,-4.31,1.76,72.08,-7.2,1.77,72.02],[6.74,-5.1,1.76,72.04,-7.2,1.97,72.04],[6.91,-5.42,1.76,72.04,-7.2,2,72.04],[7,-5.48,1.76,72.04,-7.2,2.04,72.04]],it=[1,4].map(C=>new Dc(pt.map(E=>new ls(E[C],E[C+1],-E[C+2])),!1,"catmullrom",.46)),nt=new ls,yt=e.clone(),Pt=new ls,Et=new ls,vt=new ls,Yn=new In,R=new wr;yt.traverse(C=>{C.isMesh&&(C.material=C.material.clone(),C.material.emissive.set(4800823))}),t.add(yt);let X=document.createElement("canvas");X.width=X.height=128;let $=X.getContext("2d");$.filter="blur(4px)",$.fillStyle="#000000",$.beginPath(),$.moveTo(64,10),$.lineTo(115,104),$.lineTo(61,95),$.lineTo(13,104),$.closePath(),$.fill();let Z=new Bt(new Er(1,1),new Rn({map:new jn(X),transparent:!0,depthWrite:!1}));Z.rotation.order="YXZ",Z.rotation.x=-wt,t.add(Z);function J(C,E,V){let{x:W,size:Y,t:ne,alpha:ye}=V,Le=Kg(C),Re=vn(V.y,.5,Le);n.updateMatrixWorld();let Qe=3.26-.69*St(2.59,2.95,C)+.86*St(3.12,3.76,C)-1.06*St(4.26,4.72,C);Pt.set(2*W-1,1-2*Re,.5).unproject(n).sub(n.position).normalize(),n.getWorldDirection(Et);let tt=(Qe+3.6*Le)/Math.max(.62,Pt.dot(Et));yt.position.copy(n.position).addScaledVector(Pt,tt);let We=St(1.67,1.99,C)*(1-St(2.06,2.37,C)),Tn=St(2.65,2.99,C)*(1-St(3.02,3.2,C));vt.set(-2.02,2.36,-4.65-(C-2)*3.8),yt.position.lerp(vt,We*.94),vt.set(2.24-.45*St(3.02,3.2,C),1.58+.38*St(3.03,3.15,C),-20.12-(C-3)*6.6),yt.position.lerp(vt,Tn*.94);let bt=Math.tan(n.fov*Wt/360),tn=(innerWidth<680?1.45:1.05)*(Qe+1.4*Le)*bt/Math.tan(41*Wt/360)*Y/8.45;yt.scale.setScalar(tn);let Rt=E?0:1,nn=Rt*(.31*Mi(5.5*C-2.7)+.105*Mi(C*8.71)+.033*Mi(ne*1.3)-.31*We+.31*Tn)*(1-St(4.45,4.84,C)),pn=vn(.43,Math.asin(Math.min(1,Math.max(0,-Et.y)))+.035,Le);R.set(pn+.055*Mi(6.12*C)*Rt+.035*Mi(ne*1.65)*Rt,nn,-nn*.65+.055*as(2.12*ne)*Rt,"YXZ"),yt.quaternion.copy(n.quaternion).multiply(Yn.setFromEuler(R)),yt.traverse(mt=>{mt.isMesh&&(mt.material.transparent=!0,mt.material.opacity=ye)}),Ge.update(C,yt,n,E);let Mt=yt.position.y,rn=-yt.position.z>33&&-yt.position.z<46.5?.014:0;Z.position.set(yt.position.x-.42*Mt,rn+.032,yt.position.z+.48*Mt),Z.rotation.y=nn,Z.scale.setScalar(tn*3.35),Z.material.opacity=.41*St(.1,.7,Mt)*(1-St(2.15,5,Mt))*(1-St(4.59,4.84,C)),Z.visible=Math.abs(Z.position.x)<2.53&&Mt>.05}function xe(C,E,V,W){let Y=Math.max(0,pt.findLastIndex(mt=>mt[0]<=E)),ne=Math.min(Y,pt.length-2),ye=QS(pt[ne][0],pt[ne+1][0],E),Le=pt[ne+1][0]-pt[ne][0],Re=mt=>mt<1||mt===pt.length-1?1:2*Le/(pt[mt+1][0]-pt[mt-1][0]),Qe=(ne+ye*ye*(3-2*ye)+ye*(1-ye)*((1-ye)*Re(ne)-ye*Re(ne+1)))/(pt.length-1);it[0].getPoint(Qe,n.position),it[1].getPoint(Qe,nt);let tt=innerWidth<680;n.aspect=innerWidth/innerHeight,n.fov=tt?78:57;let We=St(4.86,4.999,E)*(1-St(5.26,5.64,E)),Tn=Math.max(51,Math.atan(1.205/(3.45*n.aspect))*360/Wt);n.fov=vn(n.fov,Tn,We),tt&&(nt.x+=.07*We,n.position.x+=.24*We);let bt=St(6,6.28,E)*(1-St(6.69,6.91,E));if(!V&&bt){let mt=(E-6)*Wt*9;n.position.y+=.029*bt*Mi(mt*2),n.position.z+=.044*bt*as(mt)}n.fov=vn(n.fov,Math.min(72,Math.atan(1.13/n.aspect)*360/Wt),St(6.43,6.92,E)),tt&&(nt.x-=.82*Math.exp(-((E-2)**2)/.033),nt.x+=.31*Math.exp(-((E-3)**2)/.017),nt.y+=1.68*Math.exp(-((E-4.13)**2)/.105));let tn=St(1.7,1.98,E)*(1-St(2.07,2.43,E)),Rt=St(2.65,2.98,E)*(1-St(3.06,3.42,E)),nn=1-St(.9,1.35,n.aspect);n.fov=vn(n.fov,tt?63:46+10*nn,tn),n.fov=vn(n.fov,tt?65:47+10*nn,Rt),nt.x-=(tt?.28:.65)*tn,nt.y-=.22*tn,nt.x+=(tt?.73:.69+.12*nn)*Rt,nt.y-=.17*Rt;let pn=St(3.63,3.94,E)*(1-St(4.53,4.79,E));n.position.y+=5*pn,nt.y=vn(nt.y,Math.min(nt.y,Math.max(1.75,n.position.y-2.75)),pn);let Mt=Kg(E),rn=Math.hypot(nt.x-n.position.x,nt.z-n.position.z);if(nt.y=vn(nt.y,n.position.y-rn,Mt),E>=5.17){let mt=St(5.58,6.95,E),sn=2.4+.23*St(5.17,5.58,E)+.93*mt,Ss=sn-n.position.y;n.position.y=sn,nt.y+=Ss*(1-.1944444444*St(6.38,6.95,E))}n.updateProjectionMatrix(),n.lookAt(nt),V||n.rotateZ(.023*Mi(6*E)*(1-St(4.83,4.98,E))),Ge.outlook.visible=E>4.7,Ee.forEach((mt,sn)=>{let Ss=mt.children[0];for(let Ju of Ss.children)Ju.visible=E>3.54;mt.rotation.y=(sn?-1:1)*St(4.34,4.75,E)*1.55}),J(E,V,W),s&&(C.shadowMap.enabled=!0,C.shadowMap.type=Xo,C.shadowMap.autoUpdate=!1,C.shadowMap.needsUpdate=!0);for(let mt of et)mt.mesh.visible=s||(mt.inside?E>4.32&&E<4.85:mt.zone===4?E>4.12:mt.sky?E<4.36:mt.zone===0?E<2.43:mt.zone===1?E<3.9:mt.zone===2?E<4.81:E<4.876);C.setClearColor(0,0),C.render(t,n),s=!1}return{render:xe,camera:n,scene:t,page:Ge.page,resetBake:()=>{s=!0}}}function QS(r,e,t){return Math.max(0,Math.min(1,(t-r)/(e-r)))}var Ef=r=>Math.min(1,Math.max(0,r)),ln=(r,e,t)=>{let n=Ef((t-r)/(e-r));return n*n*(3-2*n)},Bs=(r,e,t)=>r+(e-r)*t,{sin:Xt,cos:jg,atan2:e0,hypot:eT}=Math,cs=2*Math.PI;function Af(r,e){let t=r*cs;return e.set(6.3*Xt(1.18*t-.2)+1.4*Xt(2.17*t+.59),24-20*ln(-.06,1.03,r)+.54*Xt(2*t+.2),-83*r)}var Zo=new H,Ko=new H,Kc=new H,Qg=new H;function Jc(r){return Af(r-.012,Zo),Af(r+.012,Ko),e0(Ko.x-Zo.x,Zo.z-Ko.z)}var t0=[],Ka,Ja;function n0(){let r=document.querySelector("#stage"),e=document.querySelector("#flight");Ja=document.createElement("div"),Ja.className="valley-cloud-bank",r.insertBefore(Ja,r.querySelector("#road")||e),Ka=document.createElement("div"),Ka.className="sun-haze",r.insertBefore(Ka,e);for(let[t,n,i,s,o]of[[.12,.17,.73,-1,0],[.18,.79,.58,1,0],[.27,.45,.64,-1,1],[.34,.68,.33,1,0],[.43,.14,.45,-1,1],[.5,.94,.36,1,0]]){let a=document.createElement("div");a.className="mist",r.insertBefore(a,o?r.querySelector(".veil"):e),t0.push({at:t,x:n,y:i,side:s,near:o,layer:a})}}function i0(r,e,t){let n=Ef(r/2),i=t?0:1,s=Xt(cs*n*1.24),o=Xt(cs*n*1.36-.82),a=e[0],l=e[1],c=e[2],u=1+i*.98*ln(0,.52,n);a.style.transformOrigin="50% 70%",a.style.transform="translate3d("+-3*s*i+"%,0,0) rotate("+-3.4*o*i+"deg) scale("+(u+.09)+")",a.style.visibility=n>.53?"hidden":"visible",l.style.visibility=n>.13&&n<.91?"visible":"hidden",l.style.opacity=ln(.175,.37,n);let h=ln(.16,.32,n)*(1-ln(.59,.72,n));Ja.style.visibility=h>.001?"visible":"hidden",Ja.style.opacity=h*.73,l.style.transform="translate3d("+-5*i*s+"%,"+-5*i*o+"%,0) rotate("+-5*i*o+"deg) scale("+(1.28+.87*i*ln(.18,.9,n))+")",c.style.visibility=n>.52?"visible":"hidden",c.style.opacity=ln(.665,.753,n);let f=(1-ln(0,.115,Math.abs(n-.71)))*i;Ka.style.visibility=f>0?"visible":"hidden",Ka.style.opacity=f*.83,c.style.transformOrigin="70% 52%",c.style.transform="translate3d("+4*i*Xt(n*cs*2)*(1-ln(.72,1,n))+"%,0,0) rotate("+-2.6*i*o*(1-ln(.72,1,n))+"deg) scale("+(1.09-.054*i*(1-ln(.72,1,n)))+")";for(let d of t0){let g=(n-d.at)/.135,_=d.layer;if(t||Math.abs(g)>=1){_.style.visibility="hidden";continue}let p=(g+1)*.5,m=p*p,b=.36+m*1.5;_.style.visibility="visible",_.style.opacity=(d.near?.78:.96)*Xt(p*Math.PI)**2*(1-.5*h),_.style.transform="translate3d("+(d.x+d.side*m*.49)*innerWidth+"px,"+(d.y+m*.31)*innerHeight+"px,0) translate(-50%,-50%) scale("+b*d.side+","+b+")"}}function r0(r,e,t,n,i){let s=Ef(r/2),o=innerWidth<680,a=ln(.04,.92,s),l=i?0:1,c=Jc(s),u=Jc(s-.049),h=Jc(s+.061)-Jc(s-.028),f=e0(Ko.y-Zo.y,eT(Ko.x-Zo.x,Ko.z-Zo.z)),d=ln(.72,.98,s),g=Math.max(0,r-2),_=l*(c+.22*Xt(g*2.8)),p=l*(-.79*h*(1-d)+.19*Xt(g*3.4)+.044*Xt(e*1.52+s*15)+.017*Xt(2.59*e));Af(s,Kc);let m=Bs(6.15,8.45,a)+.22*Xt(s*cs),b=(i?.63:Bs(1.08,.305,a))+.025*l*Xt(cs*s)+.12*l*ln(.4,1.8,g),y=l*(Bs(u,c,d)-.66*(1-a)+.13*Xt(g*2.65)),v=m*jg(b);Qg.set(-v*Xt(y),m*Xt(b),v*jg(y)),t.position.copy(Kc).add(Qg),t.lookAt(Kc),t.rotateZ(-p*.11),n&&(n.position.copy(Kc),n.rotation.set(f*(1-d)+.03*l*Xt(e*1.8+s*23),-_-.026*l*Xt(e*1.36),p,"YXZ"));let A=ln(1.46,1.91,r),T=Math.max(0,r-2),S=l*(.095*Xt(1.2*cs*s-.12)+.054*(c-u)),O=Bs(o?.5:.68,.5,ln(.06,.54,s))+S;O=Bs(O,o?.51+.12*Xt(T*3):.687-.375*ln(0,1,T)+.23*ln(1,2,T)+.12*ln(2,3,T),A);let x=Bs(Bs(o?.61:.54,.56,a)+.055*l*Xt(cs*s*1.77),.54-(o?.26:0)*(1-ln(.48,1,T))-.12*Xt(T*2),A),M=(o?1.05:.93)-.13*Xt(Math.PI*s)-A*.12;return{x:O,y:x,size:M,bank:p,elevation:b,azimuth:y,yaw:_,pitch:f}}function s0(){let r=document.querySelector("#journey-bgm"),e=[...document.querySelectorAll("[data-bgm]")],t="assets/paper-plane-bgm.mp3",n=window.flightAssetVersions?.[t],i=!1,s=0;r.volume=.38,r.loop=!0,r.preload="none";function o(l){for(let c of e)c.setAttribute("aria-pressed",String(i)),c.setAttribute("aria-label",i?"\u97F3\u697D\u3092\u505C\u6B62\u3059\u308B":"\u97F3\u697D\u3092\u518D\u751F\u3059\u308B"),c.textContent=l||(c.classList.contains("bgm-header")?"\u266B ":"\u266B \u97F3\u697D ")+(i?"ON":"OFF")}async function a(){let l=++s;r.hasAttribute("src")||(r.src=t+(n?"?v="+n:"")),o("\u266B \u8AAD\u8FBC\u4E2D");try{if(await r.play(),l!==s)return;if(!i||document.hidden){r.pause(),o();return}o()}catch{if(l!==s)return;i=!1,r.pause(),o("\u266B \u518D\u8A66\u884C"),r.removeAttribute("src"),r.load()}}for(let l of e)l.addEventListener("click",()=>{i=!i,i?a():(++s,r.pause(),o())});document.addEventListener("visibilitychange",()=>{document.hidden?(++s,r.pause(),o()):i&&a()}),addEventListener("pagehide",()=>{++s,r.pause()}),r.addEventListener("error",()=>{i&&(i=!1,++s,r.pause(),r.removeAttribute("src"),r.load(),o("\u266B \u518D\u8A66\u884C"))}),o()}function Rf(r,e){if(e===Lg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ya||e===Wc){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Ya)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var $c=class extends Pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Zf(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);o=os.resolveURL(c,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Xa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===u0){try{o[dt.KHR_BINARY_GLTF]=new Kf(e)}catch(h){i&&i(h);return}s=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new Df;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Jf(s,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new $f;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new jf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function tT(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},If=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],gn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ss(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new kc(u),c.distance=h;break;case"spot":c=new Bc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,hs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Df=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){let i=[];e.color=new Ze(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ot(a,a)}return Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(a[0],a[1],a[2],gn),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Xf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Yf=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Zf=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ki.TRIANGLES&&c.mode!==ki.TRIANGLE_STRIP&&c.mode!==ki.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new at,p=new H,m=new In,b=new H(1,1,1),y=new Cc(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,_.compose(p,m,b));for(let v in l)if(v==="_COLOR_0"){let A=l[v];y.instanceColor=new Fs(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Vt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},u0="glTF",$a=12,o0={JSON:1313821514,BIN:5130562},Kf=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==u0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-$a,s=new DataView(e,$a),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===o0.JSON){let c=new Uint8Array(e,$a+o,a);this.content=n.decode(c)}else if(l===o0.BIN){let c=$a+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=ed[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ed[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Jo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}h(d)},a,c,gn,f)})})}},$f=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},jc=class extends ns{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,p=-2*d+3*f,m=d-f,b=1-p,y=m-f+h;for(let v=0;v!==a;v++){let A=o[_+v+a],T=o[_+v+l]*u,S=o[g+v+a],O=o[g+v]*u;s[v]=b*A+y*T+p*S+m*O}return s}},nT=new In,Qf=class extends jc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return nT.fromArray(s).normalize().toArray(s),s}},ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},a0={9728:mn,9729:An,9984:hc,9985:_f,9986:Ca,9987:es},l0={33071:vi,33648:Na,10497:Ns},Cf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ed={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iT={CUBICSPLINE:void 0,LINEAR:Us,STEP:Do},Pf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rT(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Vo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sr})),r.DefaultMaterial}function ks(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hs(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sT(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function oT(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aT(r){let e,t=r.extensions&&r.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lf(t.attributes):e=r.indices+":"+Lf(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Lf(r.targets[n]);return e}function Lf(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function td(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lT(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var cT=new at,nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Fc(this.options.manager):this.textureLoader=new zc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ks(s,a,i),hs(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(os.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Cf[i.type],a=Jo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Qt(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Cf[i.type],c=Jo[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,p;if(d&&d!==h){let m=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(b);y||(_=new c(a,m*d,i.count*d/u),y=new ka(_,d/u),t.cache.add(b,y)),p=new za(y,l,f%d/u,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),p=new Qt(_,l,g);if(i.sparse!==void 0){let m=Cf.SCALAR,b=Jo[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new b(o[1],y,i.sparse.count*m),T=new c(o[2],v,i.sparse.count*l);a!==null&&(p=new Qt(p.array.slice(),p.itemSize,p.normalized));for(let S=0,O=A.length;S<O;S++){let x=A[S];if(p.setX(x,T[S*l]),l>=2&&p.setY(x,T[S*l+1]),l>=3&&p.setZ(x,T[S*l+2]),l>=4&&p.setW(x,T[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=a0[f.magFilter]||An,u.minFilter=a0[f.minFilter]||es,u.wrapS=l0[f.wrapS]||Ns,u.wrapT=l0[f.wrapT]||Ns,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let p=new _n(_);p.needsUpdate=!0,f(p)}),t.load(os.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||lT(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ga,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ha,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Vo}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=i[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ze(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Jn);let u=s.alphaMode||Pf.OPAQUE;if(u===Pf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Pf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Rn&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ot(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Rn&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Rn){let h=s.emissiveFactor;a.emissive=new Ze().setRGB(h[0],h[1],h[2],gn)}return s.emissiveTexture!==void 0&&o!==Rn&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),hs(h,s),t.associations.set(h,{materials:e}),s.extensions&&ks(i,h,s),h})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return c0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=aT(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=c0(new Cn,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?rT(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],p=o[d],m,b=c[d];if(p.mode===ki.TRIANGLES||p.mode===ki.TRIANGLE_STRIP||p.mode===ki.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Ec(_,b):new Bt(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ki.TRIANGLE_STRIP?m.geometry=Rf(m.geometry,Wc):p.mode===ki.TRIANGLE_FAN&&(m.geometry=Rf(m.geometry,Ya));else if(p.mode===ki.LINES)m=new Pc(_,b);else if(p.mode===ki.LINE_STRIP)m=new ko(_,b);else if(p.mode===ki.LINE_LOOP)m=new Lc(_,b);else if(p.mode===ki.POINTS)m=new Ic(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&oT(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),hs(m,s),p.extensions&&ks(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&ks(i,h[0],s),h[0];let f=new Ui;s.extensions&&ks(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Ng.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Oo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new at;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Rc(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],_=d.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],p=h[4],m=[];for(let b=0,y=f.length;b<y;b++){let v=f[b],A=d[b],T=g[b],S=_[b],O=p[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let x=n._createAnimationTracks(v,A,T,S,O);if(x)for(let M=0;M<x.length;M++)m.push(x[M])}return new Oc(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,cT)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Va:c.length>1?u=new Ui:c.length===1?u=c[0]:u=new Vt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),hs(u,s),s.extensions&&ks(n,u,s),s.matrix!==void 0){let h=new at;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ui;n.name&&(s.name=i.createUniqueName(n.name)),hs(s,n),n.extensions&&ks(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof $n||f instanceof _n)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];us[s.path]===us.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(us[s.path]){case us.weights:c=Rr;break;case us.rotation:c=ar;break;case us.position:case us.scale:c=Cr;break;default:switch(n.itemSize){case 1:c=Rr;break;case 2:case 3:default:c=Cr;break}break}let u=i.interpolation!==void 0?iT[i.interpolation]:Us,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+us[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=td(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ar?Qf:jc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function uT(r,e,t){let n=e.attributes,i=new Oi;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let u=td(Jo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new H,l=new H;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=td(Jo[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new bi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function c0(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=ed[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return At.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),hs(r,e),uT(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?sT(r,e.targets,t):r})}function Lr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function x0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var di={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},jo={duration:.5,overwrite:!1,delay:0},bd,Un,Gt,Vi=1e8,Ut=1/Vi,ud=Math.PI*2,hT=ud/4,fT=0,y0=Math.sqrt,dT=Math.cos,pT=Math.sin,bn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},Dr=function(e){return typeof e=="number"},lu=function(e){return typeof e>"u"},ur=function(e){return typeof e=="object"},fi=function(e){return e!==!1},Md=function(){return typeof window<"u"},Qc=function(e){return Kt(e)||bn(e)},v0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Vn=Array.isArray,hd=/(?:-?\.?\d|\.)+/gi,Sd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,id=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Td=/[+-]=-?[.\d]+/,b0=/[^,'"\[\]\s]+/gi,mT=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,qt,lr,fd,wd,Ti={},iu={},M0,S0=function(e){return(iu=Qo(e,Ti))&&Hn},cu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},il=function(e,t){return!t&&console.warn(e)},T0=function(e,t){return e&&(Ti[e]=t)&&iu&&(iu[e]=t)||Ti},rl=function(){return 0},gT={suppressEvents:!0,isStart:!0,kill:!1},eu={suppressEvents:!0,kill:!1},_T={suppressEvents:!0},Ad={},ds=[],dd={},w0,ui={},rd={},h0=30,tu=[],Ed="",Rd=function(e){var t=e[0],n,i;if(ur(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=tu.length;i--&&!tu[i].targetTest(t););n=tu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Id(e[i],n)))||e.splice(i,1);return e},ps=function(e){return e._gsap||Rd(Hi(e))[0]._gsap},Cd=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():lu(n)&&e.getAttribute&&e.getAttribute(t)||n},ti=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},cn=function(e){return Math.round(e*1e7)/1e7||0},Ws=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},xT=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ru=function(){var e=ds.length,t=ds.slice(0),n,i;for(dd={},ds.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Pd=function(e){return!!(e._initted||e._startAt||e.add)},A0=function(e,t,n,i){ds.length&&!Un&&ru(),e.render(t,n,i||!!(Un&&t<0&&Pd(e))),ds.length&&!Un&&ru()},E0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(b0).length<2?t:bn(e)?e.trim():e},R0=function(e){return e},wi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yT=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Qo=function(e,t){for(var n in t)e[n]=t[n];return e},f0=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ur(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},su=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},el=function(e){var t=e.parent||qt,n=e.keyframes?yT(Vn(e.keyframes)):wi;if(fi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},vT=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},C0=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},uu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},ms=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},zs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},bT=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},pd=function(e,t,n,i){return e._startAt&&(Un?e._startAt.revert(eu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},MT=function r(e){return!e||e._ts&&r(e.parent)},d0=function(e){return e._repeat?ea(e._tTime,e=e.duration()+e._rDelay)*e:0},ea=function(e,t){var n=Math.floor(e=cn(e/t));return e&&n===e?n-1:n},ou=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},hu=function(e){return e._end=cn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ut)||0))},fu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=cn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),hu(e),n._dirty||zs(n,e)),e},P0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ou(e.rawTime(),t),(!t._dur||al(0,t.totalDuration(),n)-t._tTime>Ut)&&t.render(n,!0)),zs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ut}},cr=function(e,t,n,i){return t.parent&&ms(t),t._start=cn((Dr(n)?n:n||e!==qt?zi(e,n,t):e._time)+t._delay),t._end=cn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),C0(e,t,"_first","_last",e._sort?"_start":0),md(t)||(e._recent=t),i||P0(e,t),e._ts<0&&fu(e,e._tTime),e},L0=function(e,t){return(Ti.ScrollTrigger||cu("scrollTrigger",t))&&Ti.ScrollTrigger.create(t,e)},I0=function(e,t,n,i,s){if(Ud(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Un&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&w0!==hi.frame)return ds.push(e),e._lazy=[s,i],1},ST=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},md=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},TT=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&ST(e)&&!(!e._initted&&md(e))||(e._ts<0||e._dp._ts<0)&&!md(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=al(0,e._tDur,t),u=ea(l,a),e._yoyo&&u&1&&(o=1-o),u!==ea(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Un||i||e._zTime===Ut||!t&&e._zTime){if(!e._initted&&I0(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Ut:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&pd(e,t,n,!0),e._onUpdate&&!n&&Si(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Si(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ms(e,1),!n&&!Un&&(Si(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},wT=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ta=function(e,t,n,i){var s=e._repeat,o=cn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:cn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&fu(e,e._tTime=e._tDur*a),e.parent&&hu(e),n||zs(e.parent,e),e},p0=function(e){return e instanceof Nn?zs(e):ta(e,e._dur)},AT={_start:0,endTime:rl,totalDuration:rl},zi=function r(e,t,n){var i=e.labels,s=e._recent||AT,o=e.duration()>=Vi?s.endTime(!1):e._dur,a,l,c;return bn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Vn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},tl=function(e,t,n){var i=Dr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=fi(l.vars.inherit)&&l.parent;o.immediateRender=fi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new en(t[0],o,t[s+1])},gs=function(e,t){return e||e===0?t(e):t},al=function(e,t,n){return n<e?e:n>t?t:n},On=function(e,t){return!bn(e)||!(t=mT.exec(e))?"":t[1]},ET=function(e,t,n){return gs(n,function(i){return al(e,t,i)})},gd=[].slice,D0=function(e,t){return e&&ur(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ur(e[0]))&&!e.nodeType&&e!==lr},RT=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return bn(i)&&!t||D0(i,1)?(s=n).push.apply(s,Hi(i)):n.push(i)})||n},Hi=function(e,t,n){return Gt&&!t&&Gt.selector?Gt.selector(e):bn(e)&&!n&&(fd||!na())?gd.call((t||wd).querySelectorAll(e),0):Vn(e)?RT(e,n):D0(e)?gd.call(e,0):e?[e]:[]},_d=function(e){return e=Hi(e)[0]||il("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Hi(t,n.querySelectorAll?n:n===e?il("Invalid scope")||wd.createElement("div"):e)}},N0=function(e){return e.sort(function(){return .5-Math.random()})},U0=function(e){if(Kt(e))return e;var t=ur(e)?e:{each:e},n=Vs(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return bn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,g){var _=(g||t).length,p=o[_],m,b,y,v,A,T,S,O,x;if(!p){if(x=t.grid==="auto"?0:(t.grid||[1,Vi])[1],!x){for(S=-Vi;S<(S=g[x++].getBoundingClientRect().left)&&x<_;);x<_&&x--}for(p=o[_]=[],m=l?Math.min(x,_)*u-.5:i%x,b=x===Vi?0:l?_*h/x-.5:i/x|0,S=0,O=Vi,T=0;T<_;T++)y=T%x-m,v=b-(T/x|0),p[T]=A=c?Math.abs(c==="y"?v:y):y0(y*y+v*v),A>S&&(S=A),A<O&&(O=A);i==="random"&&N0(p),p.max=S-O,p.min=O,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(x>_?_-1:c?c==="y"?_/x:x:Math.max(x,_/x))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=On(t.amount||t.each)||0,n=n&&_<0?W0(n):n}return _=(p[f]-p.min)/p.max||0,cn(p.b+(n?n(_):_)*p.v)+p.u}},xd=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=cn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Dr(n)?0:On(n))}},O0=function(e,t){var n=Vn(e),i,s;return!n&&ur(e)&&(i=n=e.radius||Vi,e.values?(e=Hi(e.values),(s=!Dr(e[0]))&&(i*=i)):e=xd(e.increment)),gs(t,n?Kt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Vi,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:o,s||u===o||Dr(o)?u:u+On(o)}:xd(e))},F0=function(e,t,n,i){return gs(Vn(e)?!t:n===!0?!!(n=0):!i,function(){return Vn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},CT=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},PT=function(e,t){return function(n){return e(parseFloat(n))+(t||On(n))}},LT=function(e,t,n){return k0(e,t,0,1,n)},B0=function(e,t,n){return gs(n,function(i){return e[~~t(i)]})},IT=function r(e,t,n){var i=t-e;return Vn(e)?B0(e,r(0,e.length),t):gs(n,function(s){return(i+(s-e)%i)%i+e})},DT=function r(e,t,n){var i=t-e,s=i*2;return Vn(e)?B0(e,r(0,e.length-1),t):gs(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},ia=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?b0:hd),n+=e.substr(t,i-t)+F0(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},k0=function(e,t,n,i,s){var o=t-e,a=i-n;return gs(s,function(l){return n+((l-e)/o*a||0)})},NT=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=bn(e),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Vn(e)&&!Vn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(g){g*=h;var _=Math.min(f,~~g);return u[_](g-_)},n=t}else i||(e=Qo(Vn(e)?[]:{},e));if(!u){for(l in t)Dd.call(a,e,l,"get",t[l]);s=function(g){return Bd(g,a)||(o?e.p:e)}}}return gs(n,s)},m0=function(e,t,n){var i=e.labels,s=Vi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Si=function(e,t,n){var i=e.vars,s=i[t],o=Gt,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&ds.length&&ru(),a&&(Gt=a),u=l?s.apply(c,l):s.call(c),Gt=o,u},ja=function(e){return ms(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Un),e.progress()<1&&Si(e,"onInterrupt"),e},$o,z0=[],V0=function(e){if(e)if(e=!e.name&&e.default||e,Md()||e.headless){var t=e.name,n=Kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:rl,render:Bd,add:Dd,kill:JT,modifier:KT,rawVars:0},o={targetTest:0,get:0,getSetter:du,aliases:{},register:0};if(na(),e!==i){if(ui[t])return;wi(i,wi(su(e,s),o)),Qo(i.prototype,Qo(s,su(e,o))),ui[i.prop=t]=i,e.targetTest&&(tu.push(i),Ad[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}T0(t,i),e.register&&e.register(Hn,i,ni)}else z0.push(e)},Nt=255,Qa={aqua:[0,Nt,Nt],lime:[0,Nt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Nt],navy:[0,0,128],white:[Nt,Nt,Nt],olive:[128,128,0],yellow:[Nt,Nt,0],orange:[Nt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Nt,0,0],pink:[Nt,192,203],cyan:[0,Nt,Nt],transparent:[Nt,Nt,Nt,0]},sd=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Nt+.5|0},H0=function(e,t,n){var i=e?Dr(e)?[e>>16,e>>8&Nt,e&Nt]:0:Qa.black,s,o,a,l,c,u,h,f,d,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Qa[e])i=Qa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Nt,i&Nt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Nt,e&Nt]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(hd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=sd(l+1/3,s,o),i[1]=sd(l,s,o),i[2]=sd(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Sd),n&&i.length<4&&(i[3]=1),i}else i=e.match(hd)||Qa.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/Nt,o=i[1]/Nt,a=i[2]/Nt,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},G0=function(e){var t=[],n=[],i=-1;return e.split(Ir).forEach(function(s){var o=s.match(Gs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},g0=function(e,t,n){var i="",s=(e+i).match(Ir),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=H0(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=G0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Ir,"1").split(Gs),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Ir),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},Ir=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Qa)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),UT=/hsl[a]?\(/,Ld=function(e){var t=e.join(" "),n;if(Ir.lastIndex=0,Ir.test(t))return n=UT.test(t),e[1]=g0(e[1],n),e[0]=g0(e[0],n,G0(e[1])),!0},sl,hi=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,g=function _(p){var m=r()-i,b=p===!0,y,v,A,T;if((m>e||m<0)&&(n+=m-t),i+=m,A=i-n,y=A-o,(y>0||b)&&(T=++h.frame,f=A-h.time*1e3,h.time=A=A/1e3,o+=y+(y>=s?4:s-y),v=1),b||(l=c(_)),v)for(d=0;d<a.length;d++)a[d](A,f,T,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){M0&&(!fd&&Md()&&(lr=fd=window,wd=lr.document||{},Ti.gsap=Hn,(lr.gsapVersions||(lr.gsapVersions=[])).push(Hn.version),S0(iu||lr.GreenSockGlobals||!lr.gsap&&lr||{}),z0.forEach(V0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},sl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),sl=0,c=rl},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,b){var y=m?function(v,A,T,S){p(v,A,T,S),h.remove(y)}:p;return h.remove(p),a[b?"unshift":"push"](y),na(),y},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),na=function(){return!sl&&hi.wake()},gt={},OT=/^[\d.\-M][\d.\-,\s]/,FT=/["']/g,BT=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(FT,"").trim():+c,i=l.substr(a+1).trim();return t},kT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},zT=function(e){var t=(e+"").split("("),n=gt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[BT(t[1])]:kT(e).split(",").map(E0)):gt._CE&&OT.test(e)?gt._CE("",e):n},W0=function(e){return function(t){return 1-e(1-t)}},X0=function r(e,t){for(var n=e._first,i;n;)n instanceof Nn?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Vs=function(e,t){return e&&(Kt(e)?e:gt[e]||zT(e))||t},Xs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return ti(e,function(a){gt[a]=Ti[a]=s,gt[o=a.toLowerCase()]=n;for(var l in s)gt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=gt[a+"."+l]=s[l]}),s},q0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},od=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/ud*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*pT((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:q0(a);return s=ud/s,l.config=function(c,u){return r(e,c,u)},l},ad=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:q0(n);return i.config=function(s){return r(e,s)},i};ti("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Xs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});gt.Linear.easeNone=gt.none=gt.Linear.easeIn;Xs("Elastic",od("in"),od("out"),od());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Xs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Xs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Xs("Circ",function(r){return-(y0(1-r*r)-1)});Xs("Sine",function(r){return r===1?1:-dT(r*hT)+1});Xs("Back",ad("in"),ad("out"),ad());gt.SteppedEase=gt.steps=Ti.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Ut;return function(a){return((i*al(0,o,a)|0)+s)*n}}};jo.ease=gt["quad.out"];ti("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ed+=r+","+r+"Params,"});var Id=function(e,t){this.id=fT++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Cd,this.set=t?t.getSetter:du},ol=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ta(this,+t.duration,1,1),this.data=t.data,Gt&&(this._ctx=Gt,Gt.data.push(this)),sl||hi.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ta(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(na(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(fu(this,n),!s._dp||s.parent||P0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&cr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ut||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),A0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+d0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+d0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ea(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ut?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?ou(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ut?0:this._rts,this.totalTime(al(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),hu(this),bT(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(na(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ut&&(this._tTime-=Ut)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&cr(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(fi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ou(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=_T);var i=Un;return Un=n,Pd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Un=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,p0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,p0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(zi(this,n),fi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,fi(i)),this._dur||(this._zTime=-Ut),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ut:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ut,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ut)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=Kt(n)?n:R0,a=function(){var c=i.then;i.then=null,Kt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){ja(this)},r})();wi(ol.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ut,_prom:0,_ps:!1,_rts:1});var Nn=(function(r){x0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=fi(n.sortChildren),qt&&cr(n.parent||qt,Lr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&L0(Lr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return tl(0,arguments,this),this},t.from=function(i,s,o){return tl(1,arguments,this),this},t.fromTo=function(i,s,o,a){return tl(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,el(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new en(i,s,zi(this,o),1),this},t.call=function(i,s,o){return cr(this,en.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new en(i,o,zi(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,el(o).immediateRender=fi(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,el(a).immediateRender=fi(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:cn(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,_,p,m,b,y,v,A,T,S;if(this!==qt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,v=this._start,y=this._ts,m=!y,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=cn(u%p),u===l?(_=this._repeat,f=c):(A=cn(u/p),_=~~A,_&&_===A&&(f=c,_--),f>c&&(f=c)),A=ea(this._tTime,p),!a&&this._tTime&&A!==_&&this._tTime-A*p-this._dur<=0&&(A=_),T&&_&1&&(f=c-f,S=1),_!==A&&!this._lock){var O=T&&A&1,x=O===(T&&_&1);if(_<A&&(O=!O),a=O?0:u%c?c:u,this._lock=1,this.render(a||(S?0:cn(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Si(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,x&&(this._lock=2,a=O?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;X0(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=wT(this,cn(a),cn(f)),b&&(u-=f-(f=b._start))),this._tTime=u,this._time=f,this._act=!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!s&&!A&&(Si(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=-Ut);break}}d=g}else{d=this._last;for(var M=i<0?i:f;d;){if(g=d._prev,(d._act||M<=d._end)&&d._ts&&b!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(M-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(M-d._start)*d._ts,s,o||Un&&Pd(d)),f!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=M?-Ut:Ut);break}}d=g}}if(b&&!s&&(this.pause(),b.render(f>=a?0:-Ut)._zTime=f>=a?1:-1,this._ts))return this._start=v,hu(this),this.render(i,s,o);this._onUpdate&&!s&&Si(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ms(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(Si(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Dr(s)||(s=zi(this,s,i)),!(i instanceof ol)){if(Vn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(bn(i))return this.addLabel(i,s);if(Kt(i))i=en.delayedCall(0,i);else return this}return this!==i?cr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Vi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof en?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return bn(i)?this.removeLabel(i):Kt(i)?this.killTweensOf(i):(i.parent===this&&uu(this,i),i===this._recent&&(this._recent=this._last),zs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=cn(hi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=zi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=en.delayedCall(0,s||rl,o);return a.data="isPause",this._hasPause=1,cr(this,a,zi(this,i))},t.removePause=function(i){var s=this._first;for(i=zi(this,i);s;)s._start===i&&s.data==="isPause"&&ms(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)fs!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Hi(i),l=this._first,c=Dr(s),u;l;)l instanceof en?xT(l._targets,a)&&(c?(!fs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=zi(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=en.to(o,wi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ut,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&ta(g,p,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,h||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,wi({startAt:{time:zi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),m0(this,zi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),m0(this,zi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ut)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return zs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),zs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Vi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,cr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ta(o,o===qt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(qt._ts&&(A0(qt,ou(i,qt)),w0=hi.frame),hi.frame>=h0){h0+=di.autoSleep||120;var s=qt._first;if((!s||!s._ts)&&di.autoSleep&&hi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||hi.sleep()}}},e})(ol);wi(Nn.prototype,{_lock:0,_hasPause:0,_forcing:0});var VT=function(e,t,n,i,s,o,a){var l=new ni(this._pt,e,t,0,1,Fd,null,s),c=0,u=0,h,f,d,g,_,p,m,b;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ia(i)),o&&(b=[n,i],o(b,e,t),n=b[0],i=b[1]),f=n.match(id)||[];h=id.exec(i);)g=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?Ws(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=id.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Td.test(i)||m)&&(l.e=0),this._pt=l,l},Dd=function(e,t,n,i,s,o,a,l,c,u){Kt(i)&&(i=i(s||0,e,o));var h=e[t],f=n!=="get"?n:Kt(h)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=Kt(h)?c?qT:K0:Od,g;if(bn(i)&&(~i.indexOf("random(")&&(i=ia(i)),i.charAt(1)==="="&&(g=Ws(f,i)+(On(f)||0),(g||g===0)&&(i=g))),!u||f!==i||yd)return!isNaN(f*i)&&i!==""?(g=new ni(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?ZT:J0,0,d),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!h&&!(t in e)&&cu(t,i),VT.call(this,e,t,f,i,d,l||di.stringFilter,c))},HT=function(e,t,n,i,s){if(Kt(e)&&(e=nl(e,s,t,n,i)),!ur(e)||e.style&&e.nodeType||Vn(e)||v0(e))return bn(e)?nl(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=nl(e[a],s,t,n,i);return o},Nd=function(e,t,n,i,s,o){var a,l,c,u;if(ui[e]&&(a=new ui[e]).init(s,a.rawVars?t[e]:HT(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new ni(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==$o))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},fs,yd,Ud=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,b=m&&m.data==="nested"?m.vars.targets:p,y=e._overwrite==="auto"&&!bd,v=e.timeline,A,T,S,O,x,M,P,L,k,D,N,B,G;if(v&&(!f||!s)&&(s="none"),e._ease=Vs(s,jo.ease),e._yEase=h?W0(Vs(h===!0?s:h,jo.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!v&&!!i.runBackwards,!v||f&&!i.stagger){if(L=p[0]?ps(p[0]).harness:0,B=L&&i[L.prop],A=su(i,Ad),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&g?eu:gT),_._lazy=0),o){if(ms(e._startAt=en.set(p,wi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&fi(l),startAt:null,delay:0,onUpdate:c&&function(){return Si(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Un||!a&&!d)&&e._startAt.revert(eu),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),S=wi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&fi(l),immediateRender:a,stagger:0,parent:m},A),B&&(S[L.prop]=B),ms(e._startAt=en.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Un?e._startAt.revert(eu):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Ut,Ut);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&fi(l)||l&&!g,T=0;T<p.length;T++){if(x=p[T],P=x._gsap||Rd(p)[T]._gsap,e._ptLookup[T]=D={},dd[P.id]&&ds.length&&ru(),N=b===p?T:b.indexOf(x),L&&(k=new L).init(x,B||A,e,N,b)!==!1&&(e._pt=O=new ni(e._pt,x,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(Q){D[Q]=O}),k.priority&&(M=1)),!L||B)for(S in A)ui[S]&&(k=Nd(S,A,e,N,x,b))?k.priority&&(M=1):D[S]=O=Dd.call(e,x,S,"get",A[S],N,b,0,i.stringFilter);e._op&&e._op[T]&&e.kill(x,e._op[T]),y&&e._pt&&(fs=e,qt.killTweensOf(x,D,e.globalTime(t)),G=!e.parent,fs=0),e._pt&&l&&(dd[P.id]=1)}M&&kd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!G,f&&t<=0&&v.render(Vi,!0,!0)},GT=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return yd=1,e.vars[t]="+=0",Ud(e,a),yd=0,l?il(t+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Jt(n)+On(h.e)),h.b&&(h.b=u.s+On(h.b))},WT=function(e,t){var n=e[0]?ps(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Qo({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},XT=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Vn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},nl=function(e,t,n,i,s){return Kt(e)?e.call(t,n,i,s):bn(e)&&~e.indexOf("random(")?ia(e):e},Y0=Ed+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Z0={};ti(Y0+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Z0[r]=1});var en=(function(r){x0(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:el(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,b=i.parent||qt,y=(Vn(n)||v0(n)?Dr(n[0]):"length"in i)?[n]:Hi(n),v,A,T,S,O,x,M,P;if(a._targets=y.length?Rd(y):il("GSAP target "+n+" not found. https://gsap.com",!di.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||Qc(c)||Qc(u)){if(i=a.vars,v=a.timeline=new Nn({data:"nested",defaults:_||{},targets:b&&b.data==="nested"?b.vars.targets:y}),v.kill(),v.parent=v._dp=Lr(a),v._start=0,f||Qc(c)||Qc(u)){if(S=y.length,M=f&&U0(f),ur(f))for(O in f)~Y0.indexOf(O)&&(P||(P={}),P[O]=f[O]);for(A=0;A<S;A++)T=su(i,Z0),T.stagger=0,m&&(T.yoyoEase=m),P&&Qo(T,P),x=y[A],T.duration=+nl(c,Lr(a),A,x,y),T.delay=(+nl(u,Lr(a),A,x,y)||0)-a._delay,!f&&S===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),v.to(x,T,M?M(A,x,y):0),v._ease=gt.none;v.duration()?c=u=0:a.timeline=0}else if(g){el(wi(v.vars.defaults,{ease:"none"})),v._ease=Vs(g.ease||i.ease||"none");var L=0,k,D,N;if(Vn(g))g.forEach(function(B){return v.to(y,B,">")}),v.duration();else{T={};for(O in g)O==="ease"||O==="easeEach"||XT(O,g[O],T,g.easeEach);for(O in T)for(k=T[O].sort(function(B,G){return B.t-G.t}),L=0,A=0;A<k.length;A++)D=k[A],N={ease:D.e,duration:(D.t-(A?k[A-1].t:0))/100*c},N[O]=D.v,v.to(y,N,L),L+=N.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return d===!0&&!bd&&(fs=Lr(a),qt.killTweensOf(y),fs=0),cr(b,Lr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!g&&a._start===cn(b._time)&&fi(h)&&MT(Lr(a))&&b.data!=="nested")&&(a._tTime=-Ut,a.render(Math.max(0,-u)||0)),p&&L0(Lr(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Ut&&!u?l:i<Ut?0:i,f,d,g,_,p,m,b,y,v;if(!c)TT(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=cn(h%_),h===l?(g=this._repeat,f=c):(p=cn(h/_),g=~~p,g&&g===p?(f=c,g--):f>c&&(f=c)),m=this._yoyo&&g&1,m&&(v=this._yEase,f=c-f),p=ea(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=h,this;g!==p&&(y&&this._yEase&&X0(y,m),this.vars.repeatRefresh&&!m&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(cn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(I0(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=b=(v||this._ease)(f/c),this._from&&(this.ratio=b=1-b),!a&&h&&!s&&!p&&(Si(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(b,d.d),d=d._next;y&&y.render(i<0?i:y._dur*y._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&pd(this,i,s,o),Si(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&Si(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&pd(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&ms(this,1),!s&&!(u&&!a)&&(h||a||m)&&(Si(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){sl||hi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Ud(this,c),u=this._ease(c/this._dur),GT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(fu(this,0),this.parent||C0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ja(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Un),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,fs&&fs.vars.overwrite!==!0)._first||ja(this),this.parent&&o!==this.timeline.totalDuration()&&ta(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Hi(i):a,c=this._ptLookup,u=this._pt,h,f,d,g,_,p,m;if((!s||s==="all")&&vT(a,l))return s==="all"&&(this._pt=0),ja(this);for(h=this._op=this._op||[],s!=="all"&&(bn(s)&&(_={},ti(s,function(b){return _[b]=1}),s=_),s=WT(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,g=f,d={}):(d=h[m]=h[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&uu(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&ja(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return tl(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return tl(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return qt.killTweensOf(i,s,o)},e})(ol);wi(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ti("staggerTo,staggerFrom,staggerFromTo",function(r){en[r]=function(){var e=new Nn,t=gd.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Od=function(e,t,n){return e[t]=n},K0=function(e,t,n){return e[t](n)},qT=function(e,t,n,i){return e[t](i.fp,n)},YT=function(e,t,n){return e.setAttribute(t,n)},du=function(e,t){return Kt(e[t])?K0:lu(e[t])&&e.setAttribute?YT:Od},J0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ZT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Fd=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Bd=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},KT=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},JT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?uu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},$T=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},kd=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},ni=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||J0,this.d=l||this,this.set=c||Od,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=$T,this.m=n,this.mt=s,this.tween=i},r})();ti(Ed+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return Ad[r]=1});Ti.TweenMax=Ti.TweenLite=en;Ti.TimelineLite=Ti.TimelineMax=Nn;qt=new Nn({sortChildren:!1,defaults:jo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});di.stringFilter=Ld;var Hs=[],nu={},jT=[],_0=0,QT=0,ld=function(e){return(nu[e]||jT).map(function(t){return t()})},vd=function(){var e=Date.now(),t=[];e-_0>2&&(ld("matchMediaInit"),Hs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=lr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),ld("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),_0=e,ld("matchMedia"))},$0=(function(){function r(t,n){this.selector=n&&_d(n),this.data=[],this._r=[],this.isReverted=!1,this.id=QT++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Kt(n)&&(s=i,i=n,n=Kt);var o=this,a=function(){var c=Gt,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=_d(s)),Gt=o,h=i.apply(o,arguments),Kt(h)&&o._r.push(h),Gt=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Kt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Gt;Gt=null,n(this),Gt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof en&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Nn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof en)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Hs.length;o--;)Hs[o].id===this.id&&Hs.splice(o,1)},e.revert=function(n){this.kill(n||{})},r})(),ew=(function(){function r(t){this.contexts=[],this.scope=t,Gt&&Gt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){ur(n)||(n={matches:n});var o=new $0(0,s||this.scope),a=o.conditions={},l,c,u;Gt&&!o.selector&&(o.selector=Gt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=lr.matchMedia(n[c]),l&&(Hs.indexOf(o)<0&&Hs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(vd):l.addEventListener("change",vd)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),au={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return V0(i)})},timeline:function(e){return new Nn(e)},getTweensOf:function(e,t){return qt.getTweensOf(e,t)},getProperty:function(e,t,n,i){bn(e)&&(e=Hi(e)[0]);var s=ps(e||{}).get,o=n?R0:E0;return n==="native"&&(n=""),e&&(t?o((ui[t]&&ui[t].get||s)(e,t,n,i)):function(a,l,c){return o((ui[a]&&ui[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Hi(e),e.length>1){var i=e.map(function(u){return Hn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=ui[t],a=ps(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;$o._pt=0,h.init(e,n?u+n:u,$o,0,[e]),h.render(1,h),$o._pt&&Bd(1,$o)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Hn.to(e,wi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return qt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Vs(e.ease,jo.ease)),f0(jo,e||{})},config:function(e){return f0(di,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ui[a]&&!Ti[a]&&il(t+" effect requires "+a+" plugin.")}),rd[t]=function(a,l,c){return n(Hi(a),wi(l||{},s),c)},o&&(Nn.prototype[t]=function(a,l,c){return this.add(rd[t](a,ur(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){gt[e]=Vs(t)},parseEase:function(e,t){return arguments.length?Vs(e,t):gt},getById:function(e){return qt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Nn(e),i,s;for(n.smoothChildTiming=fi(e.smoothChildTiming),qt.remove(n),n._dp=0,n._time=n._tTime=qt._time,i=qt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof en&&i.vars.onComplete===i._targets[0]))&&cr(n,i,i._start-i._delay),i=s;return cr(qt,n,0),n},context:function(e,t){return e?new $0(e,t):Gt},matchMedia:function(e){return new ew(e)},matchMediaRefresh:function(){return Hs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||vd()},addEventListener:function(e,t){var n=nu[e]||(nu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=nu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:IT,wrapYoyo:DT,distribute:U0,random:F0,snap:O0,normalize:LT,getUnit:On,clamp:ET,splitColor:H0,toArray:Hi,selector:_d,mapRange:k0,pipe:CT,unitize:PT,interpolate:NT,shuffle:N0},install:S0,effects:rd,ticker:hi,updateRoot:Nn.updateRoot,plugins:ui,globalTimeline:qt,core:{PropTween:ni,globals:T0,Tween:en,Timeline:Nn,Animation:ol,getCache:ps,_removeLinkedListItem:uu,reverting:function(){return Un},context:function(e){return e&&Gt&&(Gt.data.push(e),e._ctx=Gt),Gt},suppressOverwrites:function(e){return bd=e}}};ti("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return au[r]=en[r]});hi.add(Nn.updateRoot);$o=au.to({},{duration:0});var tw=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},nw=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=tw(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},cd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(bn(s)&&(l={},ti(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}nw(a,s)}}}},Hn=au.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Un?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},cd("roundProps",xd),cd("modifiers"),cd("snap",O0))||au;en.version=Nn.version=Hn.version="3.13.0";M0=1;Md()&&na();var iw=gt.Power0,rw=gt.Power1,sw=gt.Power2,ow=gt.Power3,aw=gt.Power4,lw=gt.Linear,cw=gt.Quad,uw=gt.Cubic,hw=gt.Quart,fw=gt.Quint,dw=gt.Strong,pw=gt.Elastic,mw=gt.Back,gw=gt.SteppedEase,_w=gt.Bounce,xw=gt.Sine,yw=gt.Expo,vw=gt.Circ;var j0,_s,sa,Xd,Ks,bw,Q0,qd,Mw=function(){return typeof window<"u"},Ur={},Zs=180/Math.PI,oa=Math.PI/180,ra=Math.atan2,e_=1e8,Yd=/([A-Z])/g,Sw=/(left|right|width|margin|padding|x)/i,Tw=/[\s,\(]\S/,hr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Vd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ww=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Aw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ew=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},l_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},c_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Rw=function(e,t,n){return e.style[t]=n},Cw=function(e,t,n){return e.style.setProperty(t,n)},Pw=function(e,t,n){return e._gsap[t]=n},Lw=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Iw=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Dw=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Yt="transform",pi=Yt+"Origin",Nw=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Ur&&s){if(this.tfm=this.tfm||{},e!=="transform")e=hr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Nr(i,a)}):this.tfm[e]=o.x?o[e]:Nr(i,e),e===pi&&(this.tfm.zOrigin=o.zOrigin);else return hr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Yt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(pi,t,"")),e=Yt}(s||t)&&this.props.push(e,t,s[e])},u_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Uw=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Yd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=qd(),(!s||!s.isStart)&&!n[Yt]&&(u_(n),i.zOrigin&&n[pi]&&(n[pi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},h_=function(e,t){var n={target:e,props:[],revert:Uw,save:Nw};return e._gsap||Hn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},f_,Hd=function(e,t){var n=_s.createElementNS?_s.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):_s.createElement(e);return n&&n.style?n:_s.createElement(e)},Gi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Yd,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,aa(t)||t,1)||""},t_="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,t,n){var i=t||Ks,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(t_[o]+e in s););return o<0?null:(o===3?"ms":o>=0?t_[o]:"")+e},Gd=function(){Mw()&&window.document&&(j0=window,_s=j0.document,sa=_s.documentElement,Ks=Hd("div")||{style:{}},bw=Hd("div"),Yt=aa(Yt),pi=Yt+"Origin",Ks.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",f_=!!aa("perspective"),qd=Hn.core.reverting,Xd=1)},n_=function(e){var t=e.ownerSVGElement,n=Hd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),sa.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),sa.removeChild(n),s},i_=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},d_=function(e){var t,n;try{t=e.getBBox()}catch{t=n_(e),n=1}return t&&(t.width||t.height)||n||(t=n_(e)),t&&!t.width&&!t.x&&!t.y?{x:+i_(e,["x","cx","x1"])||0,y:+i_(e,["y","cy","y1"])||0,width:0,height:0}:t},p_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&d_(e))},Js=function(e,t){if(t){var n=e.style,i;t in Ur&&t!==pi&&(t=Yt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Yd,"-$1").toLowerCase())):n.removeAttribute(t)}},xs=function(e,t,n,i,s,o){var a=new ni(e._pt,t,n,0,1,o?c_:l_);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},r_={deg:1,rad:1,turn:1},Ow={grid:1,flex:1},ys=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ks.style,l=Sw.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",g,_,p,m;if(i===o||!s||r_[i]||r_[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&p_(e),(d||o==="%")&&(Ur[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],Jt(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===_s||!_.appendChild)&&(_=_s.body),p=_._gsap,p&&d&&p.width&&l&&p.time===hi.time&&!p.uncache)return Jt(s/p.width*h);if(d&&(t==="height"||t==="width")){var b=e.style[t];e.style[t]=h+i,g=e[u],b?e.style[t]=b:Js(e,t)}else(d||o==="%")&&!Ow[Gi(_,"display")]&&(a.position=Gi(e,"position")),_===e&&(a.position="static"),_.appendChild(Ks),g=Ks[u],_.removeChild(Ks),a.position="absolute";return l&&d&&(p=ps(_),p.time=hi.time,p.width=_[u]),Jt(f?g*s/h:g&&s?h/g*s:0)},Nr=function(e,t,n,i){var s;return Xd||Gd(),t in hr&&t!=="transform"&&(t=hr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ur[t]&&t!=="transform"?(s=ul(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:mu(Gi(e,pi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=pu[t]&&pu[t](e,t,n)||Gi(e,t)||Cd(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ys(e,t,s,n)+n:s},Fw=function(e,t,n,i){if(!n||n==="none"){var s=aa(t,e,1),o=s&&Gi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Gi(e,"borderTopColor"))}var a=new ni(this._pt,e.style,t,0,1,Fd),l=0,c=0,u,h,f,d,g,_,p,m,b,y,v,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Gi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Gi(e,t)||i,_?e.style[t]=_:Js(e,t)),u=[n,i],Ld(u),n=u[0],i=u[1],f=n.match(Gs)||[],A=i.match(Gs)||[],A.length){for(;h=Gs.exec(i);)p=h[0],b=i.substring(l,h.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,v=_.substr((d+"").length),p.charAt(1)==="="&&(p=Ws(d,p)+v),m=parseFloat(p),y=p.substr((m+"").length),l=Gs.lastIndex-y.length,y||(y=y||di.units[t]||v,l===i.length&&(i+=y,a.e+=y)),v!==y&&(d=ys(e,t,_,y)||0),a._pt={_next:a._pt,p:b||c===1?b:",",s:d,c:m-d,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?c_:l_;return Td.test(i)&&(a.e=0),this._pt=a,a},s_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Bw=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=s_[n]||n,t[1]=s_[i]||i,t.join(" ")},kw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ur[a]&&(l=1,a=a==="transformOrigin"?pi:Yt),Js(n,a);l&&(Js(n,Yt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ul(n,1),o.uncache=1,u_(i)))}},pu={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new ni(e._pt,t,n,0,0,kw);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},cl=[1,0,0,1,0,0],m_={},g_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},o_=function(e){var t=Gi(e,Yt);return g_(t)?cl:t.substr(7).match(Sd).map(Jt)},Zd=function(e,t){var n=e._gsap||ps(e),i=e.style,s=o_(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?cl:s):(s===cl&&!e.offsetParent&&e!==sa&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,sa.appendChild(e)),s=o_(e),l?i.display=l:Js(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):sa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Wd=function(e,t,n,i,s,o){var a=e._gsap,l=s||Zd(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],b=l[5],y=t.split(" "),v=parseFloat(y[0])||0,A=parseFloat(y[1])||0,T,S,O,x;n?l!==cl&&(S=d*p-g*_)&&(O=v*(p/S)+A*(-_/S)+(_*b-p*m)/S,x=v*(-g/S)+A*(d/S)-(d*b-g*m)/S,v=O,A=x):(T=d_(e),v=T.x+(~y[0].indexOf("%")?v/100*T.width:v),A=T.y+(~(y[1]||y[0]).indexOf("%")?A/100*T.height:A)),i||i!==!1&&a.smooth?(m=v-c,b=A-u,a.xOffset=h+(m*d+b*_)-m,a.yOffset=f+(m*g+b*p)-b):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=A,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[pi]="0px 0px",o&&(xs(o,a,"xOrigin",c,v),xs(o,a,"yOrigin",u,A),xs(o,a,"xOffset",h,a.xOffset),xs(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+A)},ul=function(e,t){var n=e._gsap||new Id(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Gi(e,pi)||"0",u,h,f,d,g,_,p,m,b,y,v,A,T,S,O,x,M,P,L,k,D,N,B,G,Q,ee,U,re,ge,te,F,ue;return u=h=f=_=p=m=b=y=v=0,d=g=1,n.svg=!!(e.getCTM&&p_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Yt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Yt]!=="none"?l[Yt]:"")),i.scale=i.rotate=i.translate="none"),S=Zd(e,n.svg),n.svg&&(n.uncache?(Q=e.getBBox(),c=n.xOrigin-Q.x+"px "+(n.yOrigin-Q.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),Wd(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,S)),A=n.xOrigin||0,T=n.yOrigin||0,S!==cl&&(P=S[0],L=S[1],k=S[2],D=S[3],u=N=S[4],h=B=S[5],S.length===6?(d=Math.sqrt(P*P+L*L),g=Math.sqrt(D*D+k*k),_=P||L?ra(L,P)*Zs:0,b=k||D?ra(k,D)*Zs+_:0,b&&(g*=Math.abs(Math.cos(b*oa))),n.svg&&(u-=A-(A*P+T*k),h-=T-(A*L+T*D))):(ue=S[6],te=S[7],U=S[8],re=S[9],ge=S[10],F=S[11],u=S[12],h=S[13],f=S[14],O=ra(ue,ge),p=O*Zs,O&&(x=Math.cos(-O),M=Math.sin(-O),G=N*x+U*M,Q=B*x+re*M,ee=ue*x+ge*M,U=N*-M+U*x,re=B*-M+re*x,ge=ue*-M+ge*x,F=te*-M+F*x,N=G,B=Q,ue=ee),O=ra(-k,ge),m=O*Zs,O&&(x=Math.cos(-O),M=Math.sin(-O),G=P*x-U*M,Q=L*x-re*M,ee=k*x-ge*M,F=D*M+F*x,P=G,L=Q,k=ee),O=ra(L,P),_=O*Zs,O&&(x=Math.cos(O),M=Math.sin(O),G=P*x+L*M,Q=N*x+B*M,L=L*x-P*M,B=B*x-N*M,P=G,N=Q),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=Jt(Math.sqrt(P*P+L*L+k*k)),g=Jt(Math.sqrt(B*B+ue*ue)),O=ra(N,B),b=Math.abs(O)>2e-4?O*Zs:0,v=F?1/(F<0?-F:F):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!g_(Gi(e,Yt)),G&&e.setAttribute("transform",G))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(d*=-1,b+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Jt(d),n.scaleY=Jt(g),n.rotation=Jt(_)+a,n.rotationX=Jt(p)+a,n.rotationY=Jt(m)+a,n.skewX=b+a,n.skewY=y+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[pi]=mu(c)),n.xOffset=n.yOffset=0,n.force3D=di.force3D,n.renderTransform=n.svg?Vw:f_?__:zw,n.uncache=0,n},mu=function(e){return(e=e.split(" "))[0]+" "+e[1]},zd=function(e,t,n){var i=On(t);return Jt(parseFloat(t)+parseFloat(ys(e,"x",n+"px",i)))+i},zw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,__(e,t)},qs="0deg",ll="0px",Ys=") ",__=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,b=n.target,y=n.zOrigin,v="",A=m==="auto"&&e&&e!==1||m===!0;if(y&&(h!==qs||u!==qs)){var T=parseFloat(u)*oa,S=Math.sin(T),O=Math.cos(T),x;T=parseFloat(h)*oa,x=Math.cos(T),o=zd(b,o,S*x*-y),a=zd(b,a,-Math.sin(T)*-y),l=zd(b,l,O*x*-y+y)}p!==ll&&(v+="perspective("+p+Ys),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(A||o!==ll||a!==ll||l!==ll)&&(v+=l!==ll||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ys),c!==qs&&(v+="rotate("+c+Ys),u!==qs&&(v+="rotateY("+u+Ys),h!==qs&&(v+="rotateX("+h+Ys),(f!==qs||d!==qs)&&(v+="skew("+f+", "+d+Ys),(g!==1||_!==1)&&(v+="scale("+g+", "+_+Ys),b.style[Yt]=v||"translate(0, 0)"},Vw=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,b=n.forceCSS,y=parseFloat(o),v=parseFloat(a),A,T,S,O,x;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=oa,c*=oa,A=Math.cos(l)*h,T=Math.sin(l)*h,S=Math.sin(l-c)*-f,O=Math.cos(l-c)*f,c&&(u*=oa,x=Math.tan(c-u),x=Math.sqrt(1+x*x),S*=x,O*=x,u&&(x=Math.tan(u),x=Math.sqrt(1+x*x),A*=x,T*=x)),A=Jt(A),T=Jt(T),S=Jt(S),O=Jt(O)):(A=h,O=f,T=S=0),(y&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(y=ys(d,"x",o,"px"),v=ys(d,"y",a,"px")),(g||_||p||m)&&(y=Jt(y+g-(g*A+_*S)+p),v=Jt(v+_-(g*T+_*O)+m)),(i||s)&&(x=d.getBBox(),y=Jt(y+i/100*x.width),v=Jt(v+s/100*x.height)),x="matrix("+A+","+T+","+S+","+O+","+y+","+v+")",d.setAttribute("transform",x),b&&(d.style[Yt]=x)},Hw=function(e,t,n,i,s){var o=360,a=bn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Zs:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*e_)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*e_)%o-~~(c/o)*o)),e._pt=f=new ni(e._pt,t,n,i,c,ww),f.e=u,f.u="deg",e._props.push(n),f},a_=function(e,t){for(var n in t)e[n]=t[n];return e},Gw=function(e,t,n){var i=a_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Yt]=t,a=ul(n,1),Js(n,Yt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Yt],o[Yt]=t,a=ul(n,1),o[Yt]=c);for(l in Ur)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=On(c),g=On(u),h=d!==g?ys(n,l,c,g):parseFloat(c),f=parseFloat(u),e._pt=new ni(e._pt,a,l,h,f-h,Vd),e._pt.u=g||0,e._props.push(l));a_(a,i)};ti("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});pu[e>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return Nr(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,h)}});var Kd={name:"css",register:Gd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,g,_,p,m,b,y,v,A,T,S,O;Xd||Gd(),this.styles=this.styles||h_(e),O=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ui[_]&&Nd(_,t,n,i,e,s)))){if(d=typeof u,g=pu[_],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ia(u)),g)g(this,e,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Ir.lastIndex=0,Ir.test(c)||(p=On(c),m=On(u)),m?p!==m&&(c=ys(e,_,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),O.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],bn(c)&&~c.indexOf("random(")&&(c=ia(c)),On(c+"")||c==="auto"||(c+=di.units[_]||On(Nr(e,_))||""),(c+"").charAt(1)==="="&&(c=Nr(e,_))):c=Nr(e,_),f=parseFloat(c),b=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),b&&(u=u.substr(2)),h=parseFloat(u),_ in hr&&(_==="autoAlpha"&&(f===1&&Nr(e,"visibility")==="hidden"&&h&&(f=0),O.push("visibility",0,a.visibility),xs(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=hr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in Ur,y){if(this.styles.save(_),d==="string"&&u.substring(0,6)==="var(--"&&(u=Gi(e,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),v||(A=e._gsap,A.renderTransform&&!t.parseTransform||ul(e,t.parseTransform),T=t.smoothOrigin!==!1&&A.smooth,v=this._pt=new ni(this._pt,a,Yt,0,1,A.renderTransform,A,0,-1),v.dep=1),_==="scale")this._pt=new ni(this._pt,A,"scaleY",A.scaleY,(b?Ws(A.scaleY,b+h):h)-A.scaleY||0,Vd),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){O.push(pi,0,a[pi]),u=Bw(u),A.svg?Wd(e,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==A.zOrigin&&xs(this,A,"zOrigin",A.zOrigin,m),xs(this,a,_,mu(c),mu(u)));continue}else if(_==="svgOrigin"){Wd(e,u,1,T,0,this);continue}else if(_ in m_){Hw(this,A,_,f,b?Ws(f,b+u):u);continue}else if(_==="smoothOrigin"){xs(this,A,"smooth",A.smooth,u);continue}else if(_==="force3D"){A[_]=u;continue}else if(_==="transform"){Gw(this,u,e);continue}}else _ in a||(_=aa(_)||_);if(y||(h||h===0)&&(f||f===0)&&!Tw.test(u)&&_ in a)p=(c+"").substr((f+"").length),h||(h=0),m=On(u)||(_ in di.units?di.units[_]:p),p!==m&&(f=ys(e,_,c,m)),this._pt=new ni(this._pt,y?A:a,_,f,(b?Ws(f,b+h):h)-f,!y&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?Ew:Vd),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=Aw);else if(_ in a)Fw.call(this,e,_,c,b?b+u:u);else if(_ in e)this.add(e,_,c||e[_],b?b+u:u,i,s);else if(_!=="parseTransform"){cu(_,u);continue}y||(_ in a?O.push(_,0,a[_]):typeof e[_]=="function"?O.push(_,2,e[_]()):O.push(_,1,c||e[_])),o.push(_)}}S&&kd(this)},render:function(e,t){if(t.tween._time||!qd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Nr,aliases:hr,getSetter:function(e,t,n){var i=hr[t];return i&&i.indexOf(",")<0&&(t=i),t in Ur&&t!==pi&&(e._gsap.x||Nr(e,"x"))?n&&Q0===n?t==="scale"?Lw:Pw:(Q0=n||{})&&(t==="scale"?Iw:Dw):e.style&&!lu(e.style[t])?Rw:~t.indexOf("-")?Cw:du(e,t)},core:{_removeProperty:Js,_getMatrix:Zd}};Hn.utils.checkPrefix=aa;Hn.core.getStyleSaver=h_;(function(r,e,t,n){var i=ti(r+","+e+","+t,function(s){Ur[s]=1});ti(e,function(s){di.units[s]="deg",m_[s]=1}),hr[i[13]]=r+","+e,ti(n,function(s){var o=s.split(":");hr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ti("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){di.units[r]="px"});Hn.registerPlugin(Kd);var la=Hn.registerPlugin(Kd)||Hn,$A=la.core.Tween;function x_(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Ww(r,e,t){return e&&x_(r.prototype,e),t&&x_(r,t),r}var Fn,xu,Xw,Ai,vs,bs,ua,v_,$s,fl,b_,Or,Qi,M_,S_=function(){return Fn||typeof window<"u"&&(Fn=window.gsap)&&Fn.registerPlugin&&Fn},T_=1,ca=[],lt=[],er=[],dl=Date.now,Jd=function(e,t){return t},qw=function(){var e=fl.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,lt),i.push.apply(i,er),lt=n,er=i,Jd=function(o,a){return t[o](a)}},Br=function(e,t){return~er.indexOf(e)&&er[er.indexOf(e)+1][t]},pl=function(e){return!!~b_.indexOf(e)},ri=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},ii=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},gu="scrollLeft",_u="scrollTop",$d=function(){return Or&&Or.isPressed||lt.cache++},yu=function(e,t){var n=function i(s){if(s||s===0){T_&&(Ai.history.scrollRestoration="manual");var o=Or&&Or.isPressed;s=i.v=Math.round(s)||(Or&&Or.iOS?1:0),e(s),i.cacheID=lt.cache,o&&Jd("ss",s)}else(t||lt.cache!==i.cacheID||Jd("ref"))&&(i.cacheID=lt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Gn={s:gu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:yu(function(r){return arguments.length?Ai.scrollTo(r,un.sc()):Ai.pageXOffset||vs[gu]||bs[gu]||ua[gu]||0})},un={s:_u,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Gn,sc:yu(function(r){return arguments.length?Ai.scrollTo(Gn.sc(),r):Ai.pageYOffset||vs[_u]||bs[_u]||ua[_u]||0})},si=function(e,t){return(t&&t._ctx&&t._ctx.selector||Fn.utils.toArray)(e)[0]||(typeof e=="string"&&Fn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Yw=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Fr=function(e,t){var n=t.s,i=t.sc;pl(e)&&(e=vs.scrollingElement||bs);var s=lt.indexOf(e),o=i===un.sc?1:2;!~s&&(s=lt.push(e)-1),lt[s+o]||ri(e,"scroll",$d);var a=lt[s+o],l=a||(lt[s+o]=yu(Br(e,n),!0)||(pl(e)?i:yu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Fn.getProperty(e,"scrollBehavior")==="smooth"),l},vu=function(e,t,n){var i=e,s=e,o=dl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(g,_){var p=dl();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=dl();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:h,getVelocity:f}},hl=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},y_=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},w_=function(){fl=Fn.core.globals().ScrollTrigger,fl&&fl.core&&qw()},A_=function(e){return Fn=e||S_(),!xu&&Fn&&typeof document<"u"&&document.body&&(Ai=window,vs=document,bs=vs.documentElement,ua=vs.body,b_=[Ai,vs,bs,ua],Xw=Fn.utils.clamp,M_=Fn.core.context||function(){},$s="onpointerenter"in ua?"pointer":"mouse",v_=$t.isTouch=Ai.matchMedia&&Ai.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ai||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Qi=$t.eventTypes=("ontouchstart"in bs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in bs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return T_=0},500),w_(),xu=1),xu};Gn.op=un;lt.cache=0;var $t=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){xu||A_(Fn)||console.warn("Please gsap.registerPlugin(Observer)"),fl||w_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,b=n.onDrag,y=n.onPress,v=n.onRelease,A=n.onRight,T=n.onLeft,S=n.onUp,O=n.onDown,x=n.onChangeX,M=n.onChangeY,P=n.onChange,L=n.onToggleX,k=n.onToggleY,D=n.onHover,N=n.onHoverEnd,B=n.onMove,G=n.ignoreCheck,Q=n.isNormalizer,ee=n.onGestureStart,U=n.onGestureEnd,re=n.onWheel,ge=n.onEnable,te=n.onDisable,F=n.onClick,ue=n.scrollSpeed,we=n.capture,ve=n.allowClicks,Ce=n.lockAxis,Oe=n.onLockAxis;this.target=a=si(a)||bs,this.vars=n,d&&(d=Fn.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,ue=ue||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Ai.getComputedStyle(ua).lineHeight)||22);var ke,qe,K,Ke,be,Ie,Ae,j=this,Ve=0,I=0,w=n.passive||!u&&n.passive!==!1,q=Fr(a,Gn),le=Fr(a,un),se=q(),ae=le(),Me=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Qi[0]==="pointerdown",_e=pl(a),me=a.ownerDocument||vs,Fe=[0,0,0],Ye=[0,0,0],oe=0,Je=function(){return oe=dl()},Be=function(Pe,ze){return(j.event=Pe)&&d&&Yw(Pe.target,d)||ze&&Me&&Pe.pointerType!=="touch"||G&&G(Pe,ze)},je=function(){j._vx.reset(),j._vy.reset(),qe.pause(),h&&h(j)},Ne=function(){var Pe=j.deltaX=y_(Fe),ze=j.deltaY=y_(Ye),fe=Math.abs(Pe)>=i,Xe=Math.abs(ze)>=i;P&&(fe||Xe)&&P(j,Pe,ze,Fe,Ye),fe&&(A&&j.deltaX>0&&A(j),T&&j.deltaX<0&&T(j),x&&x(j),L&&j.deltaX<0!=Ve<0&&L(j),Ve=j.deltaX,Fe[0]=Fe[1]=Fe[2]=0),Xe&&(O&&j.deltaY>0&&O(j),S&&j.deltaY<0&&S(j),M&&M(j),k&&j.deltaY<0!=I<0&&k(j),I=j.deltaY,Ye[0]=Ye[1]=Ye[2]=0),(Ke||K)&&(B&&B(j),K&&(p&&K===1&&p(j),b&&b(j),K=0),Ke=!1),Ie&&!(Ie=!1)&&Oe&&Oe(j),be&&(re(j),be=!1),ke=0},Ee=function(Pe,ze,fe){Fe[fe]+=Pe,Ye[fe]+=ze,j._vx.update(Pe),j._vy.update(ze),c?ke||(ke=requestAnimationFrame(Ne)):Ne()},$e=function(Pe,ze){Ce&&!Ae&&(j.axis=Ae=Math.abs(Pe)>Math.abs(ze)?"x":"y",Ie=!0),Ae!=="y"&&(Fe[2]+=Pe,j._vx.update(Pe,!0)),Ae!=="x"&&(Ye[2]+=ze,j._vy.update(ze,!0)),c?ke||(ke=requestAnimationFrame(Ne)):Ne()},ie=function(Pe){if(!Be(Pe,1)){Pe=hl(Pe,u);var ze=Pe.clientX,fe=Pe.clientY,Xe=ze-j.x,Ge=fe-j.y,et=j.isDragging;j.x=ze,j.y=fe,(et||(Xe||Ge)&&(Math.abs(j.startX-ze)>=s||Math.abs(j.startY-fe)>=s))&&(K=et?2:1,et||(j.isDragging=!0),$e(Xe,Ge))}},_t=j.onPress=function(Ue){Be(Ue,1)||Ue&&Ue.button||(j.axis=Ae=null,qe.pause(),j.isPressed=!0,Ue=hl(Ue),Ve=I=0,j.startX=j.x=Ue.clientX,j.startY=j.y=Ue.clientY,j._vx.reset(),j._vy.reset(),ri(Q?a:me,Qi[1],ie,w,!0),j.deltaX=j.deltaY=0,y&&y(j))},Se=j.onRelease=function(Ue){if(!Be(Ue,1)){ii(Q?a:me,Qi[1],ie,!0);var Pe=!isNaN(j.y-j.startY),ze=j.isDragging,fe=ze&&(Math.abs(j.x-j.startX)>3||Math.abs(j.y-j.startY)>3),Xe=hl(Ue);!fe&&Pe&&(j._vx.reset(),j._vy.reset(),u&&ve&&Fn.delayedCall(.08,function(){if(dl()-oe>300&&!Ue.defaultPrevented){if(Ue.target.click)Ue.target.click();else if(me.createEvent){var Ge=me.createEvent("MouseEvents");Ge.initMouseEvent("click",!0,!0,Ai,1,Xe.screenX,Xe.screenY,Xe.clientX,Xe.clientY,!1,!1,!1,!1,0,null),Ue.target.dispatchEvent(Ge)}}})),j.isDragging=j.isGesturing=j.isPressed=!1,h&&ze&&!Q&&qe.restart(!0),K&&Ne(),m&&ze&&m(j),v&&v(j,fe)}},he=function(Pe){return Pe.touches&&Pe.touches.length>1&&(j.isGesturing=!0)&&ee(Pe,j.isDragging)},z=function(){return(j.isGesturing=!1)||U(j)},de=function(Pe){if(!Be(Pe)){var ze=q(),fe=le();Ee((ze-se)*ue,(fe-ae)*ue,1),se=ze,ae=fe,h&&qe.restart(!0)}},pe=function(Pe){if(!Be(Pe)){Pe=hl(Pe,u),re&&(be=!0);var ze=(Pe.deltaMode===1?l:Pe.deltaMode===2?Ai.innerHeight:1)*g;Ee(Pe.deltaX*ze,Pe.deltaY*ze,0),h&&!Q&&qe.restart(!0)}},He=function(Pe){if(!Be(Pe)){var ze=Pe.clientX,fe=Pe.clientY,Xe=ze-j.x,Ge=fe-j.y;j.x=ze,j.y=fe,Ke=!0,h&&qe.restart(!0),(Xe||Ge)&&$e(Xe,Ge)}},ce=function(Pe){j.event=Pe,D(j)},rt=function(Pe){j.event=Pe,N(j)},xt=function(Pe){return Be(Pe)||hl(Pe,u)&&F(j)};qe=j._dc=Fn.delayedCall(f||.25,je).pause(),j.deltaX=j.deltaY=0,j._vx=vu(0,50,!0),j._vy=vu(0,50,!0),j.scrollX=q,j.scrollY=le,j.isDragging=j.isGesturing=j.isPressed=!1,M_(this),j.enable=function(Ue){return j.isEnabled||(ri(_e?me:a,"scroll",$d),o.indexOf("scroll")>=0&&ri(_e?me:a,"scroll",de,w,we),o.indexOf("wheel")>=0&&ri(a,"wheel",pe,w,we),(o.indexOf("touch")>=0&&v_||o.indexOf("pointer")>=0)&&(ri(a,Qi[0],_t,w,we),ri(me,Qi[2],Se),ri(me,Qi[3],Se),ve&&ri(a,"click",Je,!0,!0),F&&ri(a,"click",xt),ee&&ri(me,"gesturestart",he),U&&ri(me,"gestureend",z),D&&ri(a,$s+"enter",ce),N&&ri(a,$s+"leave",rt),B&&ri(a,$s+"move",He)),j.isEnabled=!0,j.isDragging=j.isGesturing=j.isPressed=Ke=K=!1,j._vx.reset(),j._vy.reset(),se=q(),ae=le(),Ue&&Ue.type&&_t(Ue),ge&&ge(j)),j},j.disable=function(){j.isEnabled&&(ca.filter(function(Ue){return Ue!==j&&pl(Ue.target)}).length||ii(_e?me:a,"scroll",$d),j.isPressed&&(j._vx.reset(),j._vy.reset(),ii(Q?a:me,Qi[1],ie,!0)),ii(_e?me:a,"scroll",de,we),ii(a,"wheel",pe,we),ii(a,Qi[0],_t,we),ii(me,Qi[2],Se),ii(me,Qi[3],Se),ii(a,"click",Je,!0),ii(a,"click",xt),ii(me,"gesturestart",he),ii(me,"gestureend",z),ii(a,$s+"enter",ce),ii(a,$s+"leave",rt),ii(a,$s+"move",He),j.isEnabled=j.isPressed=j.isDragging=!1,te&&te(j))},j.kill=j.revert=function(){j.disable();var Ue=ca.indexOf(j);Ue>=0&&ca.splice(Ue,1),Or===j&&(Or=0)},ca.push(j),Q&&pl(a)&&(Or=j),j.enable(_)},Ww(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();$t.version="3.13.0";$t.create=function(r){return new $t(r)};$t.register=A_;$t.getAll=function(){return ca.slice()};$t.getById=function(r){return ca.filter(function(e){return e.vars.id===r})[0]};S_()&&Fn.registerPlugin($t);var De,da,ht,kt,Ci,Ct,fp,Ou,El,bl,gl,bu,Wn,zu,sp,ai,E_,R_,pa,W_,jd,X_,oi,op,q_,Y_,Ms,ap,dp,ma,pp,Fu,lp,Qd,Mu=1,Xn=Date.now,ep=Xn(),qi=0,_l=0,C_=function(e,t,n){var i=Ri(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},P_=function(e,t){return t&&(!Ri(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Zw=function r(){return _l&&requestAnimationFrame(r)},L_=function(){return zu=1},I_=function(){return zu=0},fr=function(e){return e},xl=function(e){return Math.round(e*1e5)/1e5||0},Z_=function(){return typeof window<"u"},K_=function(){return De||Z_()&&(De=window.gsap)&&De.registerPlugin&&De},io=function(e){return!!~fp.indexOf(e)},J_=function(e){return(e==="Height"?pp:ht["inner"+e])||Ci["client"+e]||Ct["client"+e]},$_=function(e){return Br(e,"getBoundingClientRect")||(io(e)?function(){return Uu.width=ht.innerWidth,Uu.height=pp,Uu}:function(){return kr(e)})},Kw=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Br(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?J_(s):e["client"+s])||0}},Jw=function(e,t){return!t||~er.indexOf(e)?$_(e):function(){return Uu}},dr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Br(e,n))?o()-$_(e)()[s]:io(e)?(Ci[n]||Ct[n])-J_(i):e[n]-e["offset"+i])},Su=function(e,t){for(var n=0;n<pa.length;n+=3)(!t||~t.indexOf(pa[n+1]))&&e(pa[n],pa[n+1],pa[n+2])},Ri=function(e){return typeof e=="string"},qn=function(e){return typeof e=="function"},yl=function(e){return typeof e=="number"},js=function(e){return typeof e=="object"},ml=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},tp=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},ha=Math.abs,j_="left",Q_="top",mp="right",gp="bottom",eo="width",to="height",Ml="Right",Sl="Left",Tl="Top",wl="Bottom",hn="padding",Wi="margin",_a="Width",_p="Height",Mn="px",Xi=function(e){return ht.getComputedStyle(e)},$w=function(e){var t=Xi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},D_=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},kr=function(e,t){var n=t&&Xi(e)[sp]!=="matrix(1, 0, 0, 1, 0, 0)"&&De.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},Bu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},ex=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},jw=function(e){return function(t){return De.utils.snap(ex(e),t)}},xp=function(e){var t=De.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Qw=function(e){return function(t,n){return xp(ex(e))(t,n.direction)}},Tu=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},Ln=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},Pn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},wu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},N_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Au={toggleActions:"play",anticipatePin:0},ku={top:0,left:0,center:.5,bottom:1,right:1},Lu=function(e,t){if(Ri(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in ku?ku[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Eu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=kt.createElement("div"),_=io(n)||Br(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?Ct:n,b=e.indexOf("start")!==-1,y=b?c:u,v="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(v+=(i===un?mp:gp)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=b,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=v,g.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Iu(g,0,i,b),g},Iu=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+_a]=1,s["border"+a+_a]=0,s[n.p]=t+"px",De.set(e,s)},ct=[],cp={},Rl,U_=function(){return Xn()-qi>34&&(Rl||(Rl=requestAnimationFrame(zr)))},fa=function(){(!oi||!oi.isPressed||oi.startX>Ct.clientWidth)&&(lt.cache++,oi?Rl||(Rl=requestAnimationFrame(zr)):zr(),qi||so("scrollStart"),qi=Xn())},np=function(){Y_=ht.innerWidth,q_=ht.innerHeight},vl=function(e){lt.cache++,(e===!0||!Wn&&!X_&&!kt.fullscreenElement&&!kt.webkitFullscreenElement&&(!op||Y_!==ht.innerWidth||Math.abs(ht.innerHeight-q_)>ht.innerHeight*.25))&&Ou.restart(!0)},ro={},eA=[],tx=function r(){return Pn(ft,"scrollEnd",r)||Qs(!0)},so=function(e){return ro[e]&&ro[e].map(function(t){return t()})||eA},Ei=[],nx=function(e){for(var t=0;t<Ei.length;t+=5)(!e||Ei[t+4]&&Ei[t+4].query===e)&&(Ei[t].style.cssText=Ei[t+1],Ei[t].getBBox&&Ei[t].setAttribute("transform",Ei[t+2]||""),Ei[t+3].uncache=1)},yp=function(e,t){var n;for(ai=0;ai<ct.length;ai++)n=ct[ai],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Fu=!0,t&&nx(t),t||so("revert")},ix=function(e,t){lt.cache++,(t||!li)&&lt.forEach(function(n){return qn(n)&&n.cacheID++&&(n.rec=0)}),Ri(e)&&(ht.history.scrollRestoration=dp=e)},li,no=0,O_,tA=function(){if(O_!==no){var e=O_=no;requestAnimationFrame(function(){return e===no&&Qs(!0)})}},rx=function(){Ct.appendChild(ma),pp=!oi&&ma.offsetHeight||ht.innerHeight,Ct.removeChild(ma)},F_=function(e){return El(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Qs=function(e,t){if(Ci=kt.documentElement,Ct=kt.body,fp=[ht,kt,Ci,Ct],qi&&!e&&!Fu){Ln(ft,"scrollEnd",tx);return}rx(),li=ft.isRefreshing=!0,lt.forEach(function(i){return qn(i)&&++i.cacheID&&(i.rec=i())});var n=so("refreshInit");W_&&ft.sort(),t||yp(),lt.forEach(function(i){qn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ct.slice(0).forEach(function(i){return i.refresh()}),Fu=!1,ct.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),lp=1,F_(!0),ct.forEach(function(i){var s=dr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),F_(!1),lp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),lt.forEach(function(i){qn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),ix(dp,1),Ou.pause(),no++,li=2,zr(2),ct.forEach(function(i){return qn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),li=ft.isRefreshing=!1,so("refresh")},up=0,Du=1,Al,zr=function(e){if(e===2||!li&&!Fu){ft.isUpdating=!0,Al&&Al.update(0);var t=ct.length,n=Xn(),i=n-ep>=50,s=t&&ct[0].scroll();if(Du=up>s?-1:1,li||(up=s),i&&(qi&&!zu&&n-qi>200&&(qi=0,so("scrollEnd")),gl=ep,ep=n),Du<0){for(ai=t;ai-- >0;)ct[ai]&&ct[ai].update(0,i);Du=1}else for(ai=0;ai<t;ai++)ct[ai]&&ct[ai].update(0,i);ft.isUpdating=!1}Rl=0},hp=[j_,Q_,gp,mp,Wi+wl,Wi+Ml,Wi+Tl,Wi+Sl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nu=hp.concat([eo,to,"boxSizing","max"+_a,"max"+_p,"position",Wi,hn,hn+Tl,hn+Ml,hn+wl,hn+Sl]),nA=function(e,t,n){ga(n);var i=e._gsap;if(i.spacerIsNative)ga(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},ip=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=hp.length,o=t.style,a=e.style,l;s--;)l=hp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[gp]=a[mp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[eo]=Bu(e,Gn)+Mn,o[to]=Bu(e,un)+Mn,o[hn]=a[Wi]=a[Q_]=a[j_]="0",ga(i),a[eo]=a["max"+_a]=n[eo],a[to]=a["max"+_p]=n[to],a[hn]=n[hn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},iA=/([A-Z])/g,ga=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||De.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(iA,"-$1").toLowerCase())}},Ru=function(e){for(var t=Nu.length,n=e.style,i=[],s=0;s<t;s++)i.push(Nu[s],n[Nu[s]]);return i.t=e,i},rA=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Uu={left:0,top:0},B_=function(e,t,n,i,s,o,a,l,c,u,h,f,d,g){qn(e)&&(e=e(l)),Ri(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Lu("0"+e.substr(3),n):0));var _=d?d.time():0,p,m,b;if(d&&d.seek(0),isNaN(e)||(e=+e),yl(e))d&&(e=De.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&Iu(a,n,i,!0);else{qn(t)&&(t=t(l));var y=(e||"0").split(" "),v,A,T,S;b=si(t,l)||Ct,v=kr(b)||{},(!v||!v.left&&!v.top)&&Xi(b).display==="none"&&(S=b.style.display,b.style.display="block",v=kr(b),S?b.style.display=S:b.style.removeProperty("display")),A=Lu(y[0],v[i.d]),T=Lu(y[1]||"0",n),e=v[i.p]-c[i.p]-u+A+s-T,a&&Iu(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var O=e+n,x=o._isStart;p="scroll"+i.d2,Iu(o,O,i,x&&O>20||!x&&(h?Math.max(Ct[p],Ci[p]):o.parentNode[p])<=O+1),h&&(c=kr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Mn))}return d&&b&&(p=kr(b),d.seek(f),m=kr(b),d._caScrollDist=p[i.p]-m[i.p],e=e/d._caScrollDist*f),d&&d.seek(_),d?e:Math.round(e)},sA=/(webkit|moz|length|cssText|inset)/i,k_=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Ct){e._stOrig=s.cssText,a=Xi(e);for(o in a)!+o&&!sA.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;De.core.getCache(e).uncache=1,t.appendChild(e)}},sx=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Cu=function(e,t,n){var i={};i[t.p]="+="+n,De.set(e,i)},z_=function(e,t){var n=Fr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,g={};c=c||n();var _=sx(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){lt.cache++,o.tween&&zr()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=De.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Ln(e,"wheel",n.wheelHandler),ft.isTouch&&Ln(e,"touchmove",n.wheelHandler),s},ft=(function(){function r(t,n){da||r.register(De)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ap(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!_l){this.update=this.refresh=this.kill=fr;return}n=D_(Ri(n)||yl(n)||n.nodeType?{trigger:n}:n,Au);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,b=s.onSnapComplete,y=s.once,v=s.snap,A=s.pinReparent,T=s.pinSpacer,S=s.containerAnimation,O=s.fastScrollEnd,x=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Gn:un,P=!h&&h!==0,L=si(n.scroller||ht),k=De.core.getCache(L),D=io(L),N=("pinType"in n?n.pinType:Br(L,"pinType")||D&&"fixed")==="fixed",B=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=P&&n.toggleActions.split(" "),Q="markers"in n?n.markers:Au.markers,ee=D?0:parseFloat(Xi(L)["border"+M.p2+_a])||0,U=this,re=n.onRefreshInit&&function(){return n.onRefreshInit(U)},ge=Kw(L,D,M),te=Jw(L,D),F=0,ue=0,we=0,ve=Fr(L,M),Ce,Oe,ke,qe,K,Ke,be,Ie,Ae,j,Ve,I,w,q,le,se,ae,Me,_e,me,Fe,Ye,oe,Je,Be,je,Ne,Ee,$e,ie,_t,Se,he,z,de,pe,He,ce,rt;if(U._startClamp=U._endClamp=!1,U._dir=M,p*=45,U.scroller=L,U.scroll=S?S.time.bind(S):ve,qe=ve(),U.vars=n,i=i||n.animation,"refreshPriority"in n&&(W_=1,n.refreshPriority===-9999&&(Al=U)),k.tweenScroll=k.tweenScroll||{top:z_(L,un),left:z_(L,Gn)},U.tweenTo=Ce=k.tweenScroll[M.p],U.scrubDuration=function(fe){he=yl(fe)&&fe,he?Se?Se.duration(fe):Se=De.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:he,paused:!0,onComplete:function(){return m&&m(U)}}):(Se&&Se.progress(1).kill(),Se=0)},i&&(i.vars.lazy=!1,i._initted&&!U.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),U.animation=i.pause(),i.scrollTrigger=U,U.scrubDuration(h),ie=0,l||(l=i.vars.id)),v&&((!js(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Ct.style&&De.set(D?[Ct,Ci]:L,{scrollBehavior:"auto"}),lt.forEach(function(fe){return qn(fe)&&fe.target===(D?kt.scrollingElement||Ci:L)&&(fe.smooth=!1)}),ke=qn(v.snapTo)?v.snapTo:v.snapTo==="labels"?jw(i):v.snapTo==="labelsDirectional"?Qw(i):v.directional!==!1?function(fe,Xe){return xp(v.snapTo)(fe,Xn()-ue<500?0:Xe.direction)}:De.utils.snap(v.snapTo),z=v.duration||{min:.1,max:2},z=js(z)?bl(z.min,z.max):bl(z,z),de=De.delayedCall(v.delay||he/2||.1,function(){var fe=ve(),Xe=Xn()-ue<500,Ge=Ce.tween;if((Xe||Math.abs(U.getVelocity())<10)&&!Ge&&!zu&&F!==fe){var et=(fe-Ke)/q,pt=i&&!P?i.totalProgress():et,it=Xe?0:(pt-_t)/(Xn()-gl)*1e3||0,nt=De.utils.clamp(-et,1-et,ha(it/2)*it/.185),yt=et+(v.inertia===!1?0:nt),Pt,Et,vt=v,Yn=vt.onStart,R=vt.onInterrupt,X=vt.onComplete;if(Pt=ke(yt,U),yl(Pt)||(Pt=yt),Et=Math.max(0,Math.round(Ke+Pt*q)),fe<=be&&fe>=Ke&&Et!==fe){if(Ge&&!Ge._initted&&Ge.data<=ha(Et-fe))return;v.inertia===!1&&(nt=Pt-et),Ce(Et,{duration:z(ha(Math.max(ha(yt-pt),ha(Pt-pt))*.185/it/.05||0)),ease:v.ease||"power3",data:ha(Et-fe),onInterrupt:function(){return de.restart(!0)&&R&&R(U)},onComplete:function(){U.update(),F=ve(),i&&!P&&(Se?Se.resetTo("totalProgress",Pt,i._tTime/i._tDur):i.progress(Pt)),ie=_t=i&&!P?i.totalProgress():U.progress,b&&b(U),X&&X(U)}},fe,nt*q,Et-fe-nt*q),Yn&&Yn(U,Ce.tween)}}else U.isActive&&F!==fe&&de.restart(!0)}).pause()),l&&(cp[l]=U),f=U.trigger=si(f||d!==!0&&d),rt=f&&f._gsap&&f._gsap.stRevert,rt&&(rt=rt(U)),d=d===!0?f:si(d),Ri(a)&&(a={targets:f,className:a}),d&&(g===!1||g===Wi||(g=!g&&d.parentNode&&d.parentNode.style&&Xi(d.parentNode).display==="flex"?!1:hn),U.pin=d,Oe=De.core.getCache(d),Oe.spacer?le=Oe.pinState:(T&&(T=si(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Oe.spacerIsNative=!!T,T&&(Oe.spacerState=Ru(T))),Oe.spacer=Me=T||kt.createElement("div"),Me.classList.add("pin-spacer"),l&&Me.classList.add("pin-spacer-"+l),Oe.pinState=le=Ru(d)),n.force3D!==!1&&De.set(d,{force3D:!0}),U.spacer=Me=Oe.spacer,$e=Xi(d),Je=$e[g+M.os2],me=De.getProperty(d),Fe=De.quickSetter(d,M.a,Mn),ip(d,Me,$e),ae=Ru(d)),Q){I=js(Q)?D_(Q,N_):N_,j=Eu("scroller-start",l,L,M,I,0),Ve=Eu("scroller-end",l,L,M,I,0,j),_e=j["offset"+M.op.d2];var xt=si(Br(L,"content")||L);Ie=this.markerStart=Eu("start",l,xt,M,I,_e,0,S),Ae=this.markerEnd=Eu("end",l,xt,M,I,_e,0,S),S&&(ce=De.quickSetter([Ie,Ae],M.a,Mn)),!N&&!(er.length&&Br(L,"fixedMarkers")===!0)&&($w(D?Ct:L),De.set([j,Ve],{force3D:!0}),je=De.quickSetter(j,M.a,Mn),Ee=De.quickSetter(Ve,M.a,Mn))}if(S){var Ue=S.vars.onUpdate,Pe=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){U.update(0,0,1),Ue&&Ue.apply(S,Pe||[])})}if(U.previous=function(){return ct[ct.indexOf(U)-1]},U.next=function(){return ct[ct.indexOf(U)+1]},U.revert=function(fe,Xe){if(!Xe)return U.kill(!0);var Ge=fe!==!1||!U.enabled,et=Wn;Ge!==U.isReverted&&(Ge&&(pe=Math.max(ve(),U.scroll.rec||0),we=U.progress,He=i&&i.progress()),Ie&&[Ie,Ae,j,Ve].forEach(function(pt){return pt.style.display=Ge?"none":"block"}),Ge&&(Wn=U,U.update(Ge)),d&&(!A||!U.isActive)&&(Ge?nA(d,Me,le):ip(d,Me,Xi(d),Be)),Ge||U.update(Ge),Wn=et,U.isReverted=Ge)},U.refresh=function(fe,Xe,Ge,et){if(!((Wn||!U.enabled)&&!Xe)){if(d&&fe&&qi){Ln(r,"scrollEnd",tx);return}!li&&re&&re(U),Wn=U,Ce.tween&&!Ge&&(Ce.tween.kill(),Ce.tween=0),Se&&Se.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren&&i.getChildren(!0,!0,!1).forEach(function(We){return We.vars.immediateRender&&We.render(0,!0,!0)})),U.isReverted||U.revert(!0,!0),U._subPinOffset=!1;var pt=ge(),it=te(),nt=S?S.duration():dr(L,M),yt=q<=.01||!q,Pt=0,Et=et||0,vt=js(Ge)?Ge.end:n.end,Yn=n.endTrigger||f,R=js(Ge)?Ge.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),X=U.pinnedContainer=n.pinnedContainer&&si(n.pinnedContainer,U),$=f&&Math.max(0,ct.indexOf(U))||0,Z=$,J,xe,C,E,V,W,Y,ne,ye,Le,Re,Qe,tt;for(Q&&js(Ge)&&(Qe=De.getProperty(j,M.p),tt=De.getProperty(Ve,M.p));Z-- >0;)W=ct[Z],W.end||W.refresh(0,1)||(Wn=U),Y=W.pin,Y&&(Y===f||Y===d||Y===X)&&!W.isReverted&&(Le||(Le=[]),Le.unshift(W),W.revert(!0,!0)),W!==ct[Z]&&($--,Z--);for(qn(R)&&(R=R(U)),R=C_(R,"start",U),Ke=B_(R,f,pt,M,ve(),Ie,j,U,it,ee,N,nt,S,U._startClamp&&"_startClamp")||(d?-.001:0),qn(vt)&&(vt=vt(U)),Ri(vt)&&!vt.indexOf("+=")&&(~vt.indexOf(" ")?vt=(Ri(R)?R.split(" ")[0]:"")+vt:(Pt=Lu(vt.substr(2),pt),vt=Ri(R)?R:(S?De.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,Ke):Ke)+Pt,Yn=f)),vt=C_(vt,"end",U),be=Math.max(Ke,B_(vt||(Yn?"100% 0":nt),Yn,pt,M,ve()+Pt,Ae,Ve,U,it,ee,N,nt,S,U._endClamp&&"_endClamp"))||-.001,Pt=0,Z=$;Z--;)W=ct[Z],Y=W.pin,Y&&W.start-W._pinPush<=Ke&&!S&&W.end>0&&(J=W.end-(U._startClamp?Math.max(0,W.start):W.start),(Y===f&&W.start-W._pinPush<Ke||Y===X)&&isNaN(R)&&(Pt+=J*(1-W.progress)),Y===d&&(Et+=J));if(Ke+=Pt,be+=Pt,U._startClamp&&(U._startClamp+=Pt),U._endClamp&&!li&&(U._endClamp=be||-.001,be=Math.min(be,dr(L,M))),q=be-Ke||(Ke-=.01)&&.001,yt&&(we=De.utils.clamp(0,1,De.utils.normalize(Ke,be,pe))),U._pinPush=Et,Ie&&Pt&&(J={},J[M.a]="+="+Pt,X&&(J[M.p]="-="+ve()),De.set([Ie,Ae],J)),d&&!(lp&&U.end>=dr(L,M)))J=Xi(d),E=M===un,C=ve(),Ye=parseFloat(me(M.a))+Et,!nt&&be>1&&(Re=(D?kt.scrollingElement||Ci:L).style,Re={style:Re,value:Re["overflow"+M.a.toUpperCase()]},D&&Xi(Ct)["overflow"+M.a.toUpperCase()]!=="scroll"&&(Re.style["overflow"+M.a.toUpperCase()]="scroll")),ip(d,Me,J),ae=Ru(d),xe=kr(d,!0),ne=N&&Fr(L,E?Gn:un)(),g?(Be=[g+M.os2,q+Et+Mn],Be.t=Me,Z=g===hn?Bu(d,M)+q+Et:0,Z&&(Be.push(M.d,Z+Mn),Me.style.flexBasis!=="auto"&&(Me.style.flexBasis=Z+Mn)),ga(Be),X&&ct.forEach(function(We){We.pin===X&&We.vars.pinSpacing!==!1&&(We._subPinOffset=!0)}),N&&ve(pe)):(Z=Bu(d,M),Z&&Me.style.flexBasis!=="auto"&&(Me.style.flexBasis=Z+Mn)),N&&(V={top:xe.top+(E?C-Ke:ne)+Mn,left:xe.left+(E?ne:C-Ke)+Mn,boxSizing:"border-box",position:"fixed"},V[eo]=V["max"+_a]=Math.ceil(xe.width)+Mn,V[to]=V["max"+_p]=Math.ceil(xe.height)+Mn,V[Wi]=V[Wi+Tl]=V[Wi+Ml]=V[Wi+wl]=V[Wi+Sl]="0",V[hn]=J[hn],V[hn+Tl]=J[hn+Tl],V[hn+Ml]=J[hn+Ml],V[hn+wl]=J[hn+wl],V[hn+Sl]=J[hn+Sl],se=rA(le,V,A),li&&ve(0)),i?(ye=i._initted,jd(1),i.render(i.duration(),!0,!0),oe=me(M.a)-Ye+q+Et,Ne=Math.abs(q-oe)>1,N&&Ne&&se.splice(se.length-2,2),i.render(0,!0,!0),ye||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),jd(0)):oe=q,Re&&(Re.value?Re.style["overflow"+M.a.toUpperCase()]=Re.value:Re.style.removeProperty("overflow-"+M.a));else if(f&&ve()&&!S)for(xe=f.parentNode;xe&&xe!==Ct;)xe._pinOffset&&(Ke-=xe._pinOffset,be-=xe._pinOffset),xe=xe.parentNode;Le&&Le.forEach(function(We){return We.revert(!1,!0)}),U.start=Ke,U.end=be,qe=K=li?pe:ve(),!S&&!li&&(qe<pe&&ve(pe),U.scroll.rec=0),U.revert(!1,!0),ue=Xn(),de&&(F=-1,de.restart(!0)),Wn=0,i&&P&&(i._initted||He)&&i.progress()!==He&&i.progress(He||0,!0).render(i.time(),!0,!0),(yt||we!==U.progress||S||_||i&&!i._initted)&&(i&&!P&&(i._initted||we||i.vars.immediateRender!==!1)&&i.totalProgress(S&&Ke<-.001&&!we?De.utils.normalize(Ke,be,0):we,!0),U.progress=yt||(qe-Ke)/q===we?0:we),d&&g&&(Me._pinOffset=Math.round(U.progress*oe)),Se&&Se.invalidate(),isNaN(Qe)||(Qe-=De.getProperty(j,M.p),tt-=De.getProperty(Ve,M.p),Cu(j,M,Qe),Cu(Ie,M,Qe-(et||0)),Cu(Ve,M,tt),Cu(Ae,M,tt-(et||0))),yt&&!li&&U.update(),u&&!li&&!w&&(w=!0,u(U),w=!1)}},U.getVelocity=function(){return(ve()-K)/(Xn()-gl)*1e3||0},U.endAnimation=function(){ml(U.callbackAnimation),i&&(Se?Se.progress(1):i.paused()?P||ml(i,U.direction<0,1):ml(i,i.reversed()))},U.labelToScroll=function(fe){return i&&i.labels&&(Ke||U.refresh()||Ke)+i.labels[fe]/i.duration()*q||0},U.getTrailing=function(fe){var Xe=ct.indexOf(U),Ge=U.direction>0?ct.slice(0,Xe).reverse():ct.slice(Xe+1);return(Ri(fe)?Ge.filter(function(et){return et.vars.preventOverlaps===fe}):Ge).filter(function(et){return U.direction>0?et.end<=Ke:et.start>=be})},U.update=function(fe,Xe,Ge){if(!(S&&!Ge&&!fe)){var et=li===!0?pe:U.scroll(),pt=fe?0:(et-Ke)/q,it=pt<0?0:pt>1?1:pt||0,nt=U.progress,yt,Pt,Et,vt,Yn,R,X,$;if(Xe&&(K=qe,qe=S?ve():et,v&&(_t=ie,ie=i&&!P?i.totalProgress():it)),p&&d&&!Wn&&!Mu&&qi&&(!it&&Ke<et+(et-K)/(Xn()-gl)*p?it=1e-4:it===1&&be>et+(et-K)/(Xn()-gl)*p&&(it=.9999)),it!==nt&&U.enabled){if(yt=U.isActive=!!it&&it<1,Pt=!!nt&&nt<1,R=yt!==Pt,Yn=R||!!it!=!!nt,U.direction=it>nt?1:-1,U.progress=it,Yn&&!Wn&&(Et=it&&!nt?0:it===1?1:nt===1?2:3,P&&(vt=!R&&G[Et+1]!=="none"&&G[Et+1]||G[Et],$=i&&(vt==="complete"||vt==="reset"||vt in i))),x&&(R||$)&&($||h||!i)&&(qn(x)?x(U):U.getTrailing(x).forEach(function(C){return C.endAnimation()})),P||(Se&&!Wn&&!Mu?(Se._dp._time-Se._start!==Se._time&&Se.render(Se._dp._time-Se._start),Se.resetTo?Se.resetTo("totalProgress",it,i._tTime/i._tDur):(Se.vars.totalProgress=it,Se.invalidate().restart())):i&&i.totalProgress(it,!!(Wn&&(ue||fe)))),d){if(fe&&g&&(Me.style[g+M.os2]=Je),!N)Fe(xl(Ye+oe*it));else if(Yn){if(X=!fe&&it>nt&&be+1>et&&et+1>=dr(L,M),A)if(!fe&&(yt||X)){var Z=kr(d,!0),J=et-Ke;k_(d,Ct,Z.top+(M===un?J:0)+Mn,Z.left+(M===un?0:J)+Mn)}else k_(d,Me);ga(yt||X?se:ae),Ne&&it<1&&yt||Fe(Ye+(it===1&&!X?oe:0))}}v&&!Ce.tween&&!Wn&&!Mu&&de.restart(!0),a&&(R||y&&it&&(it<1||!Qd))&&El(a.targets).forEach(function(C){return C.classList[yt||y?"add":"remove"](a.className)}),o&&!P&&!fe&&o(U),Yn&&!Wn?(P&&($&&(vt==="complete"?i.pause().totalProgress(1):vt==="reset"?i.restart(!0).pause():vt==="restart"?i.restart(!0):i[vt]()),o&&o(U)),(R||!Qd)&&(c&&R&&tp(U,c),B[Et]&&tp(U,B[Et]),y&&(it===1?U.kill(!1,1):B[Et]=0),R||(Et=it===1?1:3,B[Et]&&tp(U,B[Et]))),O&&!yt&&Math.abs(U.getVelocity())>(yl(O)?O:2500)&&(ml(U.callbackAnimation),Se?Se.progress(1):ml(i,vt==="reverse"?1:!it,1))):P&&o&&!Wn&&o(U)}if(Ee){var xe=S?et/S.duration()*(S._caScrollDist||0):et;je(xe+(j._isFlipped?1:0)),Ee(xe)}ce&&ce(-et/S.duration()*(S._caScrollDist||0))}},U.enable=function(fe,Xe){U.enabled||(U.enabled=!0,Ln(L,"resize",vl),D||Ln(L,"scroll",fa),re&&Ln(r,"refreshInit",re),fe!==!1&&(U.progress=we=0,qe=K=F=ve()),Xe!==!1&&U.refresh())},U.getTween=function(fe){return fe&&Ce?Ce.tween:Se},U.setPositions=function(fe,Xe,Ge,et){if(S){var pt=S.scrollTrigger,it=S.duration(),nt=pt.end-pt.start;fe=pt.start+nt*fe/it,Xe=pt.start+nt*Xe/it}U.refresh(!1,!1,{start:P_(fe,Ge&&!!U._startClamp),end:P_(Xe,Ge&&!!U._endClamp)},et),U.update()},U.adjustPinSpacing=function(fe){if(Be&&fe){var Xe=Be.indexOf(M.d)+1;Be[Xe]=parseFloat(Be[Xe])+fe+Mn,Be[1]=parseFloat(Be[1])+fe+Mn,ga(Be)}},U.disable=function(fe,Xe){if(U.enabled&&(fe!==!1&&U.revert(!0,!0),U.enabled=U.isActive=!1,Xe||Se&&Se.pause(),pe=0,Oe&&(Oe.uncache=1),re&&Pn(r,"refreshInit",re),de&&(de.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!D)){for(var Ge=ct.length;Ge--;)if(ct[Ge].scroller===L&&ct[Ge]!==U)return;Pn(L,"resize",vl),D||Pn(L,"scroll",fa)}},U.kill=function(fe,Xe){U.disable(fe,Xe),Se&&!Xe&&Se.kill(),l&&delete cp[l];var Ge=ct.indexOf(U);Ge>=0&&ct.splice(Ge,1),Ge===ai&&Du>0&&ai--,Ge=0,ct.forEach(function(et){return et.scroller===U.scroller&&(Ge=1)}),Ge||li||(U.scroll.rec=0),i&&(i.scrollTrigger=null,fe&&i.revert({kill:!1}),Xe||i.kill()),Ie&&[Ie,Ae,j,Ve].forEach(function(et){return et.parentNode&&et.parentNode.removeChild(et)}),Al===U&&(Al=0),d&&(Oe&&(Oe.uncache=1),Ge=0,ct.forEach(function(et){return et.pin===d&&Ge++}),Ge||(Oe.spacer=0)),n.onKill&&n.onKill(U)},ct.push(U),U.enable(!1,!1),rt&&rt(U),i&&i.add&&!q){var ze=U.update;U.update=function(){U.update=ze,lt.cache++,Ke||be||U.refresh()},De.delayedCall(.01,U.update),q=.01,Ke=be=0}else U.refresh();d&&tA()},r.register=function(n){return da||(De=n||K_(),Z_()&&window.document&&r.enable(),da=_l),da},r.defaults=function(n){if(n)for(var i in n)Au[i]=n[i];return Au},r.disable=function(n,i){_l=0,ct.forEach(function(o){return o[i?"kill":"disable"](n)}),Pn(ht,"wheel",fa),Pn(kt,"scroll",fa),clearInterval(bu),Pn(kt,"touchcancel",fr),Pn(Ct,"touchstart",fr),Tu(Pn,kt,"pointerdown,touchstart,mousedown",L_),Tu(Pn,kt,"pointerup,touchend,mouseup",I_),Ou.kill(),Su(Pn);for(var s=0;s<lt.length;s+=3)wu(Pn,lt[s],lt[s+1]),wu(Pn,lt[s],lt[s+2])},r.enable=function(){if(ht=window,kt=document,Ci=kt.documentElement,Ct=kt.body,De&&(El=De.utils.toArray,bl=De.utils.clamp,ap=De.core.context||fr,jd=De.core.suppressOverwrites||fr,dp=ht.history.scrollRestoration||"auto",up=ht.pageYOffset||0,De.core.globals("ScrollTrigger",r),Ct)){_l=1,ma=document.createElement("div"),ma.style.height="100vh",ma.style.position="absolute",rx(),Zw(),$t.register(De),r.isTouch=$t.isTouch,Ms=$t.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),op=$t.isTouch===1,Ln(ht,"wheel",fa),fp=[ht,kt,Ci,Ct],De.matchMedia?(r.matchMedia=function(c){var u=De.matchMedia(),h;for(h in c)u.add(h,c[h]);return u},De.addEventListener("matchMediaInit",function(){return yp()}),De.addEventListener("matchMediaRevert",function(){return nx()}),De.addEventListener("matchMedia",function(){Qs(0,1),so("matchMedia")}),De.matchMedia().add("(orientation: portrait)",function(){return np(),np})):console.warn("Requires GSAP 3.11.0 or later"),np(),Ln(kt,"scroll",fa);var n=Ct.hasAttribute("style"),i=Ct.style,s=i.borderTopStyle,o=De.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=kr(Ct),un.m=Math.round(a.top+un.sc())||0,Gn.m=Math.round(a.left+Gn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Ct.setAttribute("style",""),Ct.removeAttribute("style")),bu=setInterval(U_,250),De.delayedCall(.5,function(){return Mu=0}),Ln(kt,"touchcancel",fr),Ln(Ct,"touchstart",fr),Tu(Ln,kt,"pointerdown,touchstart,mousedown",L_),Tu(Ln,kt,"pointerup,touchend,mouseup",I_),sp=De.utils.checkPrefix("transform"),Nu.push(sp),da=Xn(),Ou=De.delayedCall(.2,Qs).pause(),pa=[kt,"visibilitychange",function(){var c=ht.innerWidth,u=ht.innerHeight;kt.hidden?(E_=c,R_=u):(E_!==c||R_!==u)&&vl()},kt,"DOMContentLoaded",Qs,ht,"load",Qs,ht,"resize",vl],Su(Ln),ct.forEach(function(c){return c.enable(0,1)}),l=0;l<lt.length;l+=3)wu(Pn,lt[l],lt[l+1]),wu(Pn,lt[l],lt[l+2])}},r.config=function(n){"limitCallbacks"in n&&(Qd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(bu)||(bu=i)&&setInterval(U_,i),"ignoreMobileResize"in n&&(op=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Su(Pn)||Su(Ln,n.autoRefreshEvents||"none"),X_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=si(n),o=lt.indexOf(s),a=io(s);~o&&lt.splice(o,a?6:2),i&&(a?er.unshift(ht,i,Ct,i,Ci,i):er.unshift(s,i))},r.clearMatchMedia=function(n){ct.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Ri(n)?si(n):n).getBoundingClientRect(),a=o[s?eo:to]*i||0;return s?o.right-a>0&&o.left+a<ht.innerWidth:o.bottom-a>0&&o.top+a<ht.innerHeight},r.positionInViewport=function(n,i,s){Ri(n)&&(n=si(n));var o=n.getBoundingClientRect(),a=o[s?eo:to],l=i==null?a/2:i in ku?ku[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ht.innerWidth:(o.top+l)/ht.innerHeight},r.killAll=function(n){if(ct.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ro.killAll||[];ro={},i.forEach(function(s){return s()})}},r})();ft.version="3.13.0";ft.saveStyles=function(r){return r?El(r).forEach(function(e){if(e&&e.style){var t=Ei.indexOf(e);t>=0&&Ei.splice(t,5),Ei.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),De.core.getCache(e),ap())}}):Ei};ft.revert=function(r,e){return yp(!r,e)};ft.create=function(r,e){return new ft(r,e)};ft.refresh=function(r){return r?vl(!0):(da||ft.register())&&Qs(!0)};ft.update=function(r){return++lt.cache&&zr(r===!0?2:0)};ft.clearScrollMemory=ix;ft.maxScroll=function(r,e){return dr(r,e?Gn:un)};ft.getScrollFunc=function(r,e){return Fr(si(r),e?Gn:un)};ft.getById=function(r){return cp[r]};ft.getAll=function(){return ct.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ft.isScrolling=function(){return!!qi};ft.snapDirectional=xp;ft.addEventListener=function(r,e){var t=ro[r]||(ro[r]=[]);~t.indexOf(e)||t.push(e)};ft.removeEventListener=function(r,e){var t=ro[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ft.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],f=[],d=De.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&qn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return qn(s)&&(s=s(),Ln(ft,"refresh",function(){return s=e.batchMax()})),El(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ft.create(c))}),t};var V_=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},rp=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+($t.isTouch?" pinch-zoom":""):"none",e===Ci&&r(Ct,t)},Pu={auto:1,scroll:1},oA=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||De.core.getCache(s),a=Xn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ct&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Pu[(l=Xi(s)).overflowY]||Pu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!io(s)&&(Pu[(l=Xi(s)).overflowY]||Pu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},ox=function(e,t,n,i){return $t.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&oA,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Ln(kt,$t.eventTypes[0],G_,!1,!0)},onDisable:function(){return Pn(kt,$t.eventTypes[0],G_,!0)}})},aA=/(input|label|select|textarea)/i,H_,G_=function(e){var t=aA.test(e.target.tagName);(t||H_)&&(e._gsapAllow=!0,H_=t)},lA=function(e){js(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=si(e.target)||Ci,u=De.core.globals().ScrollSmoother,h=u&&u.get(),f=Ms&&(e.content&&si(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=Fr(c,un),g=Fr(c,Gn),_=1,p=($t.isTouch&&ht.visualViewport?ht.visualViewport.scale*ht.visualViewport.width:ht.outerWidth)/ht.innerWidth,m=0,b=qn(i)?function(){return i(a)}:function(){return i||2.8},y,v,A=ox(c,e.type,!0,s),T=function(){return v=!1},S=fr,O=fr,x=function(){l=dr(c,un),O=bl(Ms?1:0,l),n&&(S=bl(0,dr(c,Gn))),y=no},M=function(){f._gsap.y=xl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},P=function(){if(v){requestAnimationFrame(T);var Q=xl(a.deltaY/2),ee=O(d.v-Q);if(f&&ee!==d.v+d.offset){d.offset=ee-d.v;var U=xl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+U+", 0, 1)",f._gsap.y=U+"px",d.cacheID=lt.cache,zr()}return!0}d.offset&&M(),v=!0},L,k,D,N,B=function(){x(),L.isActive()&&L.vars.scrollY>l&&(d()>l?L.progress(1)&&d(l):L.resetTo("scrollY",l))};return f&&De.set(f,{y:"+=0"}),e.ignoreCheck=function(G){return Ms&&G.type==="touchmove"&&P(G)||_>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){v=!1;var G=_;_=xl((ht.visualViewport&&ht.visualViewport.scale||1)/p),L.pause(),G!==_&&rp(c,_>1.01?!0:n?!1:"x"),k=g(),D=d(),x(),y=no},e.onRelease=e.onGestureStart=function(G,Q){if(d.offset&&M(),!Q)N.restart(!0);else{lt.cache++;var ee=b(),U,re;n&&(U=g(),re=U+ee*.05*-G.velocityX/.227,ee*=V_(g,U,re,dr(c,Gn)),L.vars.scrollX=S(re)),U=d(),re=U+ee*.05*-G.velocityY/.227,ee*=V_(d,U,re,dr(c,un)),L.vars.scrollY=O(re),L.invalidate().duration(ee).play(.01),(Ms&&L.vars.scrollY>=l||U>=l-1)&&De.to({},{onUpdate:B,duration:ee})}o&&o(G)},e.onWheel=function(){L._ts&&L.pause(),Xn()-m>1e3&&(y=0,m=Xn())},e.onChange=function(G,Q,ee,U,re){if(no!==y&&x(),Q&&n&&g(S(U[2]===Q?k+(G.startX-G.x):g()+Q-U[1])),ee){d.offset&&M();var ge=re[2]===ee,te=ge?D+G.startY-G.y:d()+ee-re[1],F=O(te);ge&&te!==F&&(D+=F-te),d(F)}(ee||Q)&&zr()},e.onEnable=function(){rp(c,n?!1:"x"),ft.addEventListener("refresh",B),Ln(ht,"resize",B),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),A.enable()},e.onDisable=function(){rp(c,!0),Pn(ht,"resize",B),ft.removeEventListener("refresh",B),A.kill()},e.lockAxis=e.lockAxis!==!1,a=new $t(e),a.iOS=Ms,Ms&&!d()&&d(1),Ms&&De.ticker.add(fr),N=a._dc,L=De.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:sx(d,d(),function(){return L.pause()})},onUpdate:zr,onComplete:N.vars.onComplete}),a};ft.sort=function(r){if(qn(r))return ct.sort(r);var e=ht.pageYOffset||0;return ft.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ht.innerHeight}),ct.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ft.observe=function(r){return new $t(r)};ft.normalizeScroll=function(r){if(typeof r>"u")return oi;if(r===!0&&oi)return oi.enable();if(r===!1){oi&&oi.kill(),oi=r;return}var e=r instanceof $t?r:lA(r);return oi&&oi.target===e.target&&oi.kill(),io(e.target)&&(oi=e),e};ft.core={_getVelocityProp:vu,_inputObserver:ox,_scrollers:lt,_proxies:er,bridge:{ss:function(){qi||so("scrollStart"),qi=Xn()},ref:function(){return Wn}}};K_()&&De.registerPlugin(ft);la.registerPlugin(ft);s0();var Yu=r=>Math.min(1,Math.max(0,r)),cA=la.parseEase("power1.inOut"),fn=r=>cA(Yu(r)),tr=document.querySelector("#flight"),Mp=new Bo,Sp=new jt(41,1,.05,40),_i,Pi,ba=innerWidth<680||navigator.deviceMemory<=4,Vu=0,Xu="loading";function uA(r){let e=new Fo({canvas:r,alpha:!0,antialias:!0,powerPreference:"low-power"});return e.setPixelRatio(ba?.75:Math.min(devicePixelRatio,1.3)),e}function Tp(){if(!_i)return;let r=Math.ceil(Math.min(innerWidth*.62,innerHeight*.62,500));_i.setPixelRatio(ba?.75:Math.min(devicePixelRatio,1.3)),_i.setSize(r,r)}function vp(){_i=null,tr.hidden=!0,Xu="failed",dn=-1,Sn()}async function hA(){try{if(!window.WebGLRenderingContext||!(tr.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})||tr.getContext("webgl",{alpha:!0,antialias:!0})))return vp();_i=uA(tr);let r=Uint8Array.from(atob("Z2xURgIAAACsAwAAcAIAAEpTT057ImFzc2V0Ijp7InZlcnNpb24iOiIyLjAifSwic2NlbmUiOjAsInNjZW5lcyI6W3sibm9kZXMiOlswXX1dLCJub2RlcyI6W3sibWVzaCI6MH1dLCJtZXNoZXMiOlt7InByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjAsIkNPTE9SXzAiOjF9LCJtYXRlcmlhbCI6MH1dfV0sIm1hdGVyaWFscyI6W3siZG91YmxlU2lkZWQiOnRydWUsInBick1ldGFsbGljUm91Z2huZXNzIjp7Im1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjF9fV0sImJ1ZmZlcnMiOlt7ImJ5dGVMZW5ndGgiOjI4OH1dLCJidWZmZXJWaWV3cyI6W3siYnVmZmVyIjowLCJieXRlT2Zmc2V0IjowLCJieXRlTGVuZ3RoIjoxNDQsInRhcmdldCI6MzQ5NjJ9LHsiYnVmZmVyIjowLCJieXRlT2Zmc2V0IjoxNDQsImJ5dGVMZW5ndGgiOjE0NCwidGFyZ2V0IjozNDk2Mn1dLCJhY2Nlc3NvcnMiOlt7ImJ1ZmZlclZpZXciOjAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMiwidHlwZSI6IlZFQzMiLCJtaW4iOlstMS4zNSwtMC40MywtMS43OF0sIm1heCI6WzEuMzUsMC4yNSwxLjNdfSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMiwidHlwZSI6IlZFQzMifV19ICAgAQAAQklOAAAAAAAAAAAAXI/ivwrXI77sUTg9KVyPPx+Fq7+PwnU+uB6lPwAAAAAAAAAAXI/ivwAAAAA9Cte+cT2KPwrXI77sUTg9KVyPPwAAAAAAAAAAXI/ivwrXIz7sUTg9KVyPPx+Fqz+PwnU+uB6lPwAAAAAAAAAAXI/ivwAAAAA9Cte+cT2KPwrXIz7sUTg9KVyPPylcTz9SuF4/H4VrPylcTz9SuF4/H4VrPylcTz9SuF4/H4VrP4XrET+PwvU+pHC9PoXrET+PwvU+pHC9PoXrET+PwvU+pHC9PgAAgD9I4Xo/w/VoPwAAgD9I4Xo/w/VoPwAAgD9I4Xo/w/VoP4XrET+PwvU+pHC9PoXrET+PwvU+pHC9PoXrET+PwvU+pHC9Pg=="),n=>n.charCodeAt(0));Pi=(await new $c().parseAsync(r.buffer,"")).scene,Pi.traverse(n=>{n.isMesh&&(n.geometry.computeVertexNormals(),n.material.emissive.set(3485992))}),Mp.add(Pi,new Wo(16775403,11584985,1.65));let e=new ss(16774622,1.85);e.position.set(4,7,-4),Mp.add(e),Sp.position.z=6,Tp(),Xu="ready";let t=_i;tr.addEventListener("webglcontextlost",n=>{n.preventDefault(),vp()}),tr.addEventListener("webglcontextrestored",()=>{_i=t,tr.hidden=!1,Xu="ready",Tp(),dn=-1,Sn()})}catch(r){console.warn(r),vp()}dn=-1,Sn()}var Li=document.createElement("canvas");Li.id="road";Li.hidden=!0;tr.before(Li);var gi,mi,Hu=!1,oo=-1,ax=0,Yi=!1,nr="waiting",xa=0,Ll=0,Gu;Li.addEventListener("webglcontextlost",r=>{r.preventDefault(),Gu=gi,gi=null,nr="lost",oo=-1,dn=-1,Sn()});Li.addEventListener("webglcontextrestored",()=>{Gu&&(gi=Gu,Gu=null,gi.resetBake(),nr="ready",oo=-1,dn=-1,Sn())});var fA=[[-3.085,1.36,-5.17,1.72,2.15,"profile",Math.PI/12],[3.03,.97,-21.44,1.94,2.48,"skills",0]],dA=new H;function _x(r){if(!Yi||r.target.closest("button,dialog,nav,a,aside"))return;if(dn>=4.98&&dn<5.47){let h=new Vc;if(h.setFromCamera({x:2*r.clientX/innerWidth-1,y:1-2*r.clientY/innerHeight},gi.camera),h.intersectObject(gi.page).length)return document.querySelector("#notice button")}let e=fA[Vr-2];if(!e)return;let[t,n,i,s,o,a,l]=e,c=[-1,1].flatMap(h=>[-1,1].map(f=>dA.set(t+h*s/2*Math.cos(l),n+f*o/2,i-h*s/2*Math.sin(l)).project(gi.camera).clone())),u=(h,f)=>f>=Math.min(...c.map(d=>d[h]))&&f<=Math.max(...c.map(d=>d[h]));if(u("x",2*r.clientX/innerWidth-1)&&u("y",1-2*r.clientY/innerHeight))return document.querySelector("#"+a+" button")}document.addEventListener("click",r=>_x(r)?.click());document.addEventListener("pointermove",r=>{Li.style.cursor=_x(r)?"pointer":""});function Il(){Hu||!_i||!Pi||Ll||nr==="failed"||nr==="lost"||(Hu=!0,nr="loading",Jg(xa).then(async r=>{let e=()=>new Promise(i=>{window.requestIdleCallback?requestIdleCallback(i,{timeout:180}):setTimeout(i,0)});await e(),mi=new Fo({canvas:Li,alpha:!0,antialias:!1,powerPreference:"low-power"}),gi=$g(r,Pi),nr="ready";let t=gi,n=()=>gi===t&&Zu()<1.31&&oo<0&&!document.hidden;try{if(n()){mi.setSize(24,24,!1),mi.shadowMap.enabled=!0,mi.shadowMap.type=Xo,mi.shadowMap.autoUpdate=!1,mi.shadowMap.needsUpdate=!0;for(let i of Object.values(r)){if(await e(),!n())break;mi.initTexture(i)}n()&&mi.compileAsync&&await mi.compileAsync(t.scene,t.camera).catch(()=>{}),await e(),n()&&t.render(mi,1.31,!0,{x:.5,y:.5,size:.44,t:0,alpha:1})}}catch(i){console.warn("Street preparation skipped",i)}dn=-1,Sn()}).catch(r=>{console.warn("Street load retry",r),gi=null,mi?.dispose(),mi=null,Hu=!1,xa++,nr=xa<3?"retrying":"failed",xa<3&&(Ll=setTimeout(()=>{Ll=0,Il()},xa*650)),dn=-1,Sn()}))}function pA(r){if(_i&&Pi&&r>.16&&r<=7&&Il(),Yi=!!gi&&r>1.31&&r<=7,Li.hidden=!Yi,document.body.classList.toggle("in-town",Yi),TA(r),!Yi){oo=-1;return}let e=Math.min(devicePixelRatio,Math.sqrt((ba?495e3:104e4)/(innerWidth*innerHeight)),1.5),t=Math.round(innerWidth*e),n=Math.round(innerHeight*e),i=Li.width!==t||Li.height!==n;i&&mi.setSize(t,n,!1),i&&(oo=-1),Li.style.opacity=fn((r-1.31)/.18)}n0();var lx;function mA(r,e){if(!Pp.hidden)return;let t=tr;lx=r0(r,e,Sp,Pi,Bn);let{x:n,y:i,size:s,bank:o,azimuth:a,yaw:l,elevation:c}=lx;if(Yi){let u=innerWidth<680,h=fn((r-1.45)/.36),f=Math.exp(-((r-2.1)**2)/.12)-Math.exp(-((r-3.03)**2)/.105);n+=(.5+(u?.149:.193)*f+.036*Math.sin(r*5)-n)*h,i+=((u?.41:.55)+.056*Math.cos(r*5)-i)*h,s+=(.575+.08*Math.sin(r*4)-s)*h,Pi&&(Pi.rotation.z+=h*(.16*Math.sin(r*6)+.05*Math.cos(e*2)),Pi.rotation.x+=h*.135)}if(Yi){let u=fn((r-1.31)/.18),f={x:n,y:i,size:s*tr.clientHeight/innerHeight,t:e,alpha:1};if((oo!==r||e-ax>=.049||u<1)&&(gi.render(mi,r,Bn,f),oo=r,ax=e),u===1){tr.style.opacity="0";return}}t.style.transform="translate3d("+n*innerWidth+"px,"+(i*innerHeight+(Bn?0:Math.sin(e*1.6)*4))+"px,0) translate(-50%,-50%) scale("+s+")",t.style.opacity=(1-Yu((r-4.74)/.25))*(Yi?1-fn((r-1.31)/.18):1),!(!_i||!Pi)&&_i.render(Mp,Sp)}var bp=document.querySelector("#popup"),wp,Lt=r=>document.querySelector(r),va=r=>[...document.querySelectorAll(r)],Zt=(r,e)=>{let t=document.createElement(r);return t.textContent=e,t},gA=["\u96F2\u306E\u4E0A","\u8857\u306E\u4E0A\u7A7A","\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB","\u30B9\u30AD\u30EB","\u5DDD\u3068\u6A4B","\u7D4C\u6B74\u30FB\u6D3B\u52D5","\u81EA\u5206\u53F2","\u4ECA\u5F8C\u306E\u76EE\u6A19"],qu=[[0,"\u96F2\u306E\u4E0A\uFF08\u540D\u524D\u3001\u4E00\u8A00\uFF09"],[2,"\u770B\u677F\uFF08\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\uFF09"],[3,"\u30EA\u30F3\u30B4\u306E\u7BB1\uFF08\u30B9\u30AD\u30EB\uFF09"],[5,"\u5F35\u308A\u7D19\uFF08\u7D4C\u6B74\u30FB\u6D3B\u52D5\uFF09"],[6,"\u672C\u68DA\uFF08\u81EA\u5206\u53F2\uFF09"],[7,"\u7A93\u8FBA\u306E\u666F\u8272\uFF08\u4ECA\u5F8C\u306E\u76EE\u6A19\uFF09"]],Bn=matchMedia("(prefers-reduced-motion: reduce)").matches,_A=va("section"),uE=va(".plate"),Zi=Lt("#reader"),Ot=Lt("#book"),Ap=Lt("#reader article"),Vr=0,ya=!1,xx,Dl=0,Cl=0;function yx(){return(document.documentElement.scrollHeight-innerHeight)/21}var Hr=[[0,0],[4,10],[4.64,11.6],[4.78,12.18],[4.84,13.19],[4.96,15.49],[5,16],[5.22,16.58],[6,18],[7,21]];function cx(r){if(r===0)return 2.5;if(r===Hr.length-1)return 3;let e=t=>(Hr[t+1][1]-Hr[t][1])/(Hr[t+1][0]-Hr[t][0]);return 2/(1/e(r-1)+1/e(r))}function vx(r){let e=Math.min(Hr.length-2,Math.max(0,Hr.findLastIndex(a=>r>=a[0]))),[t,n]=Hr[e],[i,s]=Hr[e+1],o=Yu((r-t)/(i-t));return n+(s-n)*o*o*(3-2*o)+(i-t)*o*(1-o)*((1-o)*cx(e)-o*cx(e+1))}function xA(r){return yx()*vx(r)}var ux=-1,hx=0;function Zu(){let r=Yu(scrollY/(21*yx()))*21;if(r===ux)return hx;if(r<=0||r>=21)return r?7:0;let e=0,t=7;for(let n=0;n<21;n++){let i=(e+t)/2;vx(i)<r?e=i:t=i}return ux=r,hx=(e+t)/2}function Ku(r){Zi.open&&Zi.close(),window.scrollTo({top:Math.round(xA(Math.max(0,Math.min(r,7)))),behavior:Bn?"instant":"smooth"})}for(let r=0;r<16;r++)Lt("#rays").insertAdjacentHTML("beforeend",'<path transform="rotate('+r*22.5+' 30 30)" d="M30 13V'+(r%2?7:2)+'"/>');va("[data-go]").forEach(r=>r.onclick=()=>Ku(+r.dataset.go));function Rp(r,e,t="menu"){Zi.dataset.sheet=t;let n=Zt("div","");n.className="reader-mast";let i=Zt("small",{profile:"PROFILE",skills:"SKILLS",events:"ACTIVITIES",menu:"JOURNEY INDEX"}[t]);i.className="reader-kicker",n.append(i,Zt("h2",r)),Ap.replaceChildren(n);for(let[s,o]of e){let a=Zt("div","");a.className="reader-entry",a.append(Zt("h3",s),Zt("p",o)),Ap.append(a)}Zi.showModal(),Zi.scrollTop=0}Lt("#menu").onclick=()=>{Rp("\u65C5\u306E\u76EE\u6B21",[]);let r=Zt("div","");r.className="reader-route";let e=qu.findLast(([t])=>t<=Math.round(Zu()))?.[0];qu.forEach(([t,n],i)=>{let s=Zt("button","");s.className="reader-stop",s.type="button";let o=Zt("span",String(i+1).padStart(2,"0"));o.className="stop-number";let a=Zt("span",n);s.append(o,a),s.onclick=()=>Ku(t),t===e&&s.setAttribute("aria-current","step"),r.append(s)}),Ap.append(r)};function bx(r,e,t,n,i){let s=Lt(r+" button"),o=Zt("b",i);o.className="read-more",s.append(Zt("small",e),Zt("strong",r==="#skills"?t[0][0]:t[0][1]),Zt("span",n),o),s.onclick=()=>Rp(gA[r==="#skills"?3:2],t,r==="#skills"?"skills":"profile")}bx("#profile","PROFILE",content.info,content.info[1][1],"\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u8AAD\u3080");bx("#skills","SKILLS",content.skills,content.skills[1][0],"\u30B9\u30AD\u30EB\u3092\u8AAD\u3080");Lt("#notice span").textContent=content.events.slice(0,2).map(r=>r.join("\u3000")).join("\u3000");Lt("#notice button").onclick=()=>Rp("\u7D4C\u6B74\u30FB\u6D3B\u52D5",content.events,"events");Lt("#future p").textContent=content.end;for(let[r,e]of content.links){let t=Zt("a",r+" \u2197");t.href=e,t.rel="noopener noreferrer",t.target="_blank",Lt("#papers").append(t)}var Mx=["#a4552e","#406858","#294361","#80403b","#385865","#69503a","#59622d"],yA=["\u967D\u306E\u5DEE\u3059\u7A93\u8FBA\u3067\u3001\u30D9\u30D3\u30FC\u30D9\u30C3\u30C9\u3092\u56F2\u3080\u5927\u4EBA3\u4EBA\u3068\u8D64\u3061\u3083\u3093\u3092\u659C\u3081\u4E0A\u304B\u3089\u898B\u308B","\u30B4\u30FC\u30EB\u30C6\u30FC\u30D7\u306E\u3059\u3050\u5148\u306B\u8D64\u5E3D\u306E\u81EA\u5206\u306E\u80CC\u4E2D\u3002\u305D\u306E\u5965\u3067\u8EE2\u3093\u3060\u9752\u5E3D\u306E\u53CB\u9054\u306B\u624B\u3092\u4F38\u3070\u3057\u3066\u3044\u308B","\u53CB\u9054\u3068\u7528\u6C34\u8DEF\u3067\u4E00\u679A\u305A\u3064\u8449\u3063\u3071\u3092\u6D41\u3059","\u80CC\u756A\u53F723\u306E\u30AA\u30EC\u30F3\u30B8\u306E\u30E6\u30CB\u30D5\u30A9\u30FC\u30E0\u3067\u819D\u3092\u3064\u304F\u59FF\u3068\u6559\u5BA4\u306E\u673A\u3067\u3046\u3064\u3080\u304F\u59FF","\u53E3\u306B\u4EBA\u85AC\u306E\u672D\u3092\u7D50\u3093\u3060\u74F6\u306B\u624B\u3092\u53D6\u308A\u5408\u3046\u4E8C\u4EBA\u306E\u30B7\u30EB\u30A8\u30C3\u30C8\u3068\u30CF\u30FC\u30C8\u3002\u5B66\u30E9\u30F3\u59FF\u306E\u81EA\u5206\u306B\u8A9E\u308A\u304B\u3051\u308B\u7537\u5973\u306E\u5148\u8F29","\u5186\u67F1\u306E\u53F0\u3092\u898B\u4E0A\u3052\u308B\u5B66\u30E9\u30F3\u59FF\u306E\u81EA\u5206\u3002\u53F0\u4E0A\u306E\u4EBA\u305F\u3061\u306E\u80A9\u304B\u3089\u4E0A\u306B\u306F\u3082\u3084\u304C\u304B\u304B\u308B","\u624B\u524D\u306E\u5B66\u30E9\u30F3\u59FF\u306E\u81EA\u5206\u3068\u5965\u306E\u4EF2\u9593\u305F\u3061\u304C\u540C\u3058\u9AD8\u3055\u3067\u8F2A\u306B\u306A\u3063\u3066\u5EA7\u308A\u3001\u8A71\u3057\u3066\u3044\u308B"],Sx="\u2460\u2461\u2462\u2463\u2464\u2465\u2466";content.books.forEach((r,e)=>{let[t,n]=r.name.split("\uFF5E"),i=Zt("button",t);i.append(Zt("span",n)),Np(i,e),i.setAttribute("aria-label",Sx[e]+r.name),i.style.setProperty("--leather",Mx[e]),i.onclick=()=>vA(e,i),Lt("#books").append(i)});var Ep,Pl,Tx,Wu=0;async function vA(r,e){if(Ot.open||ya)return;let t=++Wu,n=content.books[r],i=Lt("#book article"),s=Lt("#weather");xx=e,i.replaceChildren(Zt("small",Sx[r]),Zt("h2",n.name)),n.body.forEach(o=>i.append(Zt("p",o)));for(let o of n.media){let a=Zt(o.type==="video"?"video":"img","");a.src=o.src,a.setAttribute("aria-label",o.alt),a.alt=o.alt,a.controls=!0,a.playsInline=!0,i.append(a)}bp.setAttribute("role","img"),bp.setAttribute("aria-label",yA[r]),Ot.style.setProperty("--light",["#97d5f4","#b7dfe8","#ef8749","#647681","#202958","#a09e98","#8fcdeb"][r]),s.className="sky"+r,s.textContent="",Ot.style.setProperty("--tint",["#ad80184a","#6b8da744","#e0662566","#141f36aa","#141946aa","#55585799","#beb37655"][r]),Ot.dataset.chapter=r,Ot.style.setProperty("--cloth",Mx[r]),Ot.style.setProperty("--paper-scene",r===0?"none":'url("assets/stage-'+(r===1?"lanes":r)+'.webp")'),Ot.setAttribute("aria-label",n.name),i.tabIndex=0,Ot.showModal(),i.scrollTop=0,Ep=Up(e,Ot,Bn),wp=Dp(bp,r,Bn),Bn||await new Promise(o=>setTimeout(o,500)),!(!Ot.open||ya||t!==Wu)&&(Pl=Op(Ot,Bn),Ot.classList.add("open"),Bn?Ot.classList.add("settled"):Tx=setTimeout(()=>{Ot.open&&!ya&&t===Wu&&Ot.classList.add("settled")},1550),Sn())}async function Cp(){if(ya)return;ya=!0,++Wu,clearTimeout(Tx),Ot.classList.remove("settled");let r=Ot.classList.contains("open"),e=xx;va("video").forEach(t=>t.pause());try{r&&(Ot.classList.add("folding"),Sn(),Bn||await new Promise(t=>setTimeout(t,425)),Pl&&await Pl.fold()),Ot.classList.remove("open","folding"),Bn||await Ep.returnToShelf(!r)}finally{Ep?.spine.remove(),Pl?.clear(),Pl=null,Ot.classList.remove("open","folding","settled"),Ot.open&&Ot.close(),wp?.(),wp=null,e&&(e.style.visibility="",e.focus({preventScroll:!0})),ya=!1,Sn()}}Ot.oncancel=r=>{r.preventDefault(),Cp()};Lt("#book .close").onclick=Cp;Lt("#reader .close").onclick=()=>Zi.close();for(let r of[Zi,Ot])r.onclick=e=>{if(e.target===r){let t=r.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&(r===Zi?r.close():Cp())}};Lt("#scroll").onclick=()=>Ku(Vr===7?0:Vr+1);addEventListener("keydown",r=>{Ot.open||Zi.open||["ArrowLeft","ArrowRight","PageUp","PageDown"].includes(r.key)&&(r.preventDefault(),Ku(Math.round(Zu())+(["ArrowLeft","PageUp"].includes(r.key)?-1:1)))});var fx=-1;function bA(r){if(pA(r),!Pp.hidden)return;let e=(s,o)=>1-fn(Math.abs(r-s)/o);Vr=Math.round(r),_A.forEach((s,o)=>{let a=1-fn((Math.abs(o-r)-.27)/.32);o===5&&r<5&&(a*=fn((r-4.83)/.17)),o===0&&(a=1-fn((r-.12)/.36)),o===1&&(a=1-fn((Math.abs(r-1)-.09)/.28)),o===2&&r<2&&(a=fn((r-1.72)/.23)),o===6&&r>6&&(a=1-fn((r-6)/.165)),o===7&&(a=fn((r-6.72)/.19),s.style.transform="translate(-50%,"+(-50+(Bn?0:12*(1-a)))+"%)",s.querySelector("p").style.opacity=fn((r-6.8)/.16)),s.style.opacity=a,s.classList.toggle("on",Vr===o),s.inert=Vr!==o||a<.15});let t=Math.max(0,qu.findLastIndex(([s])=>s<=Vr));fx!==t&&(fx=t,Lt("#where").replaceChildren(Zt("em",String(t+1).padStart(2,"0")),Zt("span",qu[t][1]))),Lt("#scroll").style.display=Vr===0?"":"none";let n=va(".plate"),i=["sky","valley","shop","apple","bridge","library","vista"];if(n.forEach((s,o)=>{let a=o===5?Math.max(0,5-r,r-6):Math.abs(r-(o===6?7:o));if(Yi&&o===6){s.style.visibility="hidden";return}if(gi&&o>=2&&o<=4){s.style.visibility="hidden";return}if(a<1.23||o===2&&r>.86&&r<2){let c=i[o]+(ba&&["bridge","valley"].includes(i[o])?"-lite":"");s.dataset.asset!==c&&(s.style.backgroundImage="url(assets/"+c+".webp)",s.dataset.asset=c)}if(r<=2&&o<3||(s.style.visibility=a>=1?"hidden":"visible",a>=1))return;let l=r-(o===6?7:o);s.style.opacity=o===0?1:fn((l+.96)/.82),s.style.transform="scale("+(1.09+.082*l)+") translateX("+(o===1?-3*l:0)+"%)"}),r<=2?i0(r,n,Bn):dn<=2&&va(".mist,.sun-haze,.valley-cloud-bank").forEach(s=>s.style.visibility="hidden"),Yi){for(let s=2;s<=4;s++)n[s].style.visibility="hidden";r>4.2&&r<=6.13&&(n[5].style.opacity=1,n[5].style.visibility="visible");for(let[s,o]of[["#profile",2],["#skills",3]]){let a=Lt(s),l=Math.abs(r-o);a.style.opacity=1-fn((l-.105)/.135),a.style.visibility=l<.24?"visible":"hidden"}}else for(let s of[Lt("#profile"),Lt("#skills")])s.style.removeProperty("visibility");if(document.body.dataset.scene=Vr,Yi){let s=Lt("#notice");s.style.transform="translate(-50%,-50%)",s.style.opacity=fn((r-4.98)/.02)*(1-fn((r-5.19)/.17)),s.inert=r<4.985||r>5.32,s.style.pointerEvents=s.inert?"none":"auto",Li.style.filter="brightness("+(1-.64*fn((r-5.34)/.41)*(1-fn((r-6)/.23)))+")"}else Lt("#notice").style.pointerEvents="",Li.style.filter="",Lt("#notice").style.transform="translate(-50%,-50%) rotate(-3deg) scaleX("+(.012+.988*fn((r-4.66)/.34))+")";Lt("#flight").style.visibility=r>=5.08?"hidden":"visible"}var dx=0,px=0,dn=-1,mx=0,Pp=Lt("#load-state"),MA=Lt("#load-title"),SA=Lt("#load-detail"),wx=Lt("#load-retry"),gx="";wx.onclick=()=>{if(!_i||nr==="lost"){location.reload();return}clearTimeout(Ll),Ll=0,xa=0,Hu=!1,nr="waiting",Il(),dn=-1,Sn()};function TA(r){let e=r>1.31,t=e?!Yi:!(_i&&Pi),n=t&&(Xu==="failed"||nr==="failed"||nr==="lost"),i=t?n?"failed":"loading":"ready";i!==gx&&(gx=i,Pp.hidden=!t,wx.hidden=!n,MA.textContent=n?"3D\u306E\u666F\u8272\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F":"\u7D19\u98DB\u884C\u6A5F\u306E\u65C5\u3092\u6E96\u5099\u4E2D",SA.textContent=n?"\u3082\u3046\u4E00\u5EA6\u8AAD\u307F\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u30023D\u306B\u5BFE\u5FDC\u3057\u305F\u30D6\u30E9\u30A6\u30B6\u3067\u3054\u89A7\u3044\u305F\u3060\u3051\u307E\u3059\u3002":"3D\u306E\u666F\u8272\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059\u3002",document.querySelector("main").inert=t)}function Sn(){!Dl&&!document.hidden&&(Dl=requestAnimationFrame(wA))}function Ax(){ba=innerWidth<680||navigator.deviceMemory<=4||Vu>16,Tp(),dn=-1,Sn()}function wA(r){if(Dl=0,document.hidden)return;let e=Math.min(.067,Math.max(.001,(r-px)/1e3));px=r;let t=Zu(),i=!Bn&&dn>=0&&Math.abs(t-dn)<.9&&t<=7?dn+(t-dn)*(1-Math.exp(-e*12)):t,s=Math.abs(i-t)<15e-5?t:i,o=s!==dn;Bn||(dx+=e),o&&(bA(s),dn=s,mx=r);let a=r-mx<1400;!Ot.open&&!Zi.open&&s<=7&&(o||a&&s<4.998&&r-Cl>31)&&(mA(s,dx),Cl&&r-Cl<140&&(Vu=Math.max(0,Vu+(r-Cl>52?1:-1)),!ba&&Vu>16&&Ax()),Cl=r),(s!==t||!Bn&&!Zi.open&&!Ot.open&&a&&s<4.998)&&Sn()}var Lp=document.createElement("div");Lp.id="progress";document.body.append(Lp);la.to(Lp,{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:!0,onUpdate:Sn}});Bn||la.from("#hero h1",{y:20,opacity:0,duration:1.15,ease:"power2.out"});Zi.onclose=()=>{dn=-1,Sn()};addEventListener("scroll",Sn,{passive:!0});addEventListener("resize",Ax);document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(Dl),Dl=0):(dn=-1,Sn())});hA().then(()=>{Sn(),_i&&Pi&&requestAnimationFrame(()=>{window.requestIdleCallback?requestIdleCallback(Il,{timeout:180}):setTimeout(Il,0)})});Sn();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.13.0
   * https://gsap.com
   *
   * Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.13.0
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
