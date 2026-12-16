/*! Spore, Jaume Sanchez — MIT. See LICENSE.txt. */
(async()=>{
var _f=(i,e)=>()=>(i&&(e=i(i=0)),e);function Dv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=ia("canvas");return i.style.display="block",i}function ou(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function Ap(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Ap(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Ap(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kr(...i){let e=i.join(" ");e in bf||(bf[e]=!0,Ke(...i))}function Cp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]+"-"+Si[e&255]+Si[e>>8&255]+"-"+Si[e>>16&15|64]+Si[e>>24&255]+"-"+Si[t&63|128]+Si[t>>8&255]+"-"+Si[t>>16&255]+Si[t>>24&255]+Si[n&255]+Si[n>>8&255]+Si[n>>16&255]+Si[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function lu(i,e){return(i%e+e)%e}function Nv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fv(i,e,t){return i!==e?(t-i)/(e-i):0}function Qr(i,e,t){return(1-t)*i+t*e}function Uv(i,e,t,n){return Qr(i,e,1-Math.exp(-t*n))}function Ov(i,e=1){return e-Math.abs(lu(i,e*2)-e)}function zv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vv(i,e){return i+Math.random()*(e-i)}function Gv(i){return i*(.5-Math.random())}function Hv(i){i!==void 0&&(Mf=i);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wv(i){return i*Jr}function qv(i){return i*Cs}function Xv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jv(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,e){if(e.constructor===Float32Array)return i;let t=hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ip(i,e){if(e.constructor===Float32Array)return i;let t=hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function $v(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:Sf,fromXYZ:Tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Sf,fromXYZ:Tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),i}function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}function gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function rx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ax(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),zn.floatView[0]=i;let e=zn.uint32View[0],t=e>>23&511;return zn.baseTable[t]+((e&8388607)>>zn.shiftTable[t])}function ox(i){let e=i>>10;return zn.uint32View[0]=zn.mantissaTable[zn.offsetTable[e]+(i&1023)]+zn.exponentTable[e],zn.floatView[0]}function px(i,e,t,n,s,r,a,o){let l;if(e.side===xi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wn,o),l===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,uo),i.getVertexPosition(l,fo),i.getVertexPosition(c,po);let h=px(i,e,t,n,uo,fo,po,Uf);if(h){let u=new I;ns.getBarycoord(Uf,uo,fo,po,u),s&&(h.uv=ns.getInterpolatedAttribute(s,o,l,c,u,new he)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,l,c,u,new he)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};ns.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}function Bf(i,e,t,n,s,r,a){let o=Fh.distanceSqToPoint(i);if(o<t){let l=new I;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kf(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ei(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}function tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _x(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Lp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function bx(){this._document.hidden===!1&&this.reset()}function jf(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],e,t,!0)}}function mu(i,e,t,n){let s=Px(n);switch(t){case iu:return i*e;case Ls:return i*e/s.components*s.byteLength;case Mr:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case nu:return i*e*3/s.components*s.byteLength;case pt:return i*e*4/s.components*s.byteLength;case cl:return i*e*4/s.components*s.byteLength;case wa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:case vl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case Aa:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Fl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Px(i){switch(i){case di:case Jh:return{byteLength:1,components:1};case br:case Qh:case ze:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case $i:case rl:case ft:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Di,Li,$f,kh,Zf,_a,Kf,xr,wn,xi,Ni,yi,yr,Vh,Gh,Hh,Wn,Fi,Jf,Qf,ep,tp,ip,Ui,np,sp,Wh,qh,rp,ap,op,lp,cp,hp,up,dp,fp,Eo,Ao,Co,rr,Ro,Po,Io,Do,el,pp,mp,nn,Xh,Yh,jh,ba,$h,Zh,Kh,tl,Is,_r,il,nl,Lo,Ft,No,Ge,gp,Ma,nt,sl,ji,di,Jh,Qh,br,rl,$i,ft,ze,al,ol,Ds,eu,tu,iu,nu,pt,kn,qn,Ls,Mr,Zi,ll,cl,wa,Sa,Ta,Ea,hl,ul,dl,fl,pl,ml,gl,vl,xl,Aa,yl,_l,bl,Ml,wl,Sl,Tl,El,Al,Cl,Rl,Pl,Il,Dl,Ll,Nl,Fl,Ul,Ol,zl,Ca,Bl,ea,Fo,So,Ih,Dh,Lh,Nh,vp,kl,xp,_i,Ri,ar,ta,It,To,yp,_p,bp,Mp,Ra,wp,Sp,su,ru,Tp,au,Ot,tn,or,bf,lr,Rp,dn,Si,Mf,Jr,Cs,Pa,he,Ut,I,uh,wf,ke,dh,Sf,Tf,wt,qs,Uo,Zv,Rs,Kv,ph,Ii,Tt,Oo,st,na,zo,Xe,Xs,cn,Jv,Qv,Jn,to,Hi,Ef,Af,Vn,cr,ex,Cf,Ys,Ln,io,Yr,tx,ix,Rf,Pf,If,Df,nx,js,mh,vi,As,sx,hr,Dp,Qn,no,Se,Ti,Xt,hn,Nn,vh,Fn,$s,Zs,Lf,xh,yh,_h,bh,Mh,wh,ns,fn,Un,un,so,Ks,Js,Qs,es,ts,ws,jr,ro,ao,Ss,zn,ur,ei,oo,lx,gi,sa,ra,ct,cx,$r,Th,qi,hx,en,Eh,er,Wi,Zr,hi,Ct,Ah,ux,dx,Pi,fx,Gn,On,Ch,lo,co,Mn,pn,Nf,Ts,ho,Ff,uo,fo,po,Rh,mo,Uf,go,mt,$t,aa,Es,mx,xo,ss,Of,Bo,ko,zf,Fh,yo,_o,Hn,dr,oa,Xi,la,ca,fr,ha,zi,ua,du,vx,xx,Zt,Yt,da,Vo,Go,rs,Ho,Wo,qo,Xo,Yi,as,Yo,jo,$o,fa,os,Zo,Ko,Np,pa,ma,ga,Ph,Hf,Wf,Jo,Mo,wo,bn,va,is,qf,Xf,ui,Uh,xa,Dt,pr,ir,nr,mr,Qo,gr,fu,Mx,pu,wx,Sx,Tx,Ex,Ax,Cx,Rx,Oh,Wt,gT,Yf,ya,vr,Bh,Ps,gu=_f(()=>{Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$f=0,kh=1,Zf=2,_a=1,Kf=2,xr=3,wn=0,xi=1,Ni=2,yi=0,yr=1,Vh=2,Gh=3,Hh=4,Wn=5,Fi=100,Jf=101,Qf=102,ep=103,tp=104,ip=200,Ui=201,np=202,sp=203,Wh=204,qh=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,Eo=0,Ao=1,Co=2,rr=3,Ro=4,Po=5,Io=6,Do=7,el=0,pp=1,mp=2,nn=0,Xh=1,Yh=2,jh=3,ba=4,$h=5,Zh=6,Kh=7,tl=300,Is=301,_r=302,il=303,nl=304,Lo=1e3,Ft=1001,No=1002,Ge=1003,gp=1004,Ma=1005,nt=1006,sl=1007,ji=1008,di=1009,Jh=1010,Qh=1011,br=1012,rl=1013,$i=1014,ft=1015,ze=1016,al=1017,ol=1018,Ds=1020,eu=35902,tu=35899,iu=1021,nu=1022,pt=1023,kn=1026,qn=1027,Ls=1028,Mr=1029,Zi=1030,ll=1031,cl=1033,wa=33776,Sa=33777,Ta=33778,Ea=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,vl=37488,xl=37489,Aa=37490,yl=37491,_l=37808,bl=37809,Ml=37810,wl=37811,Sl=37812,Tl=37813,El=37814,Al=37815,Cl=37816,Rl=37817,Pl=37818,Il=37819,Dl=37820,Ll=37821,Nl=36492,Fl=36494,Ul=36495,Ol=36283,zl=36284,Ca=36285,Bl=36286,ea=2300,Fo=2301,So=2302,Ih=2303,Dh=2400,Lh=2401,Nh=2402,vp=3200,kl=0,xp=1,_i="",Ri="srgb",ar="srgb-linear",ta="linear",It="srgb",To=7680,yp=519,_p=512,bp=513,Mp=514,Ra=515,wp=516,Sp=517,su=518,ru=519,Tp=35044,au=35048,Ot="300 es",tn=2e3,or=2001;bf={},lr=null;Rp={[Eo]:Eo,[Co]:Io,[Ro]:Ro,[rr]:Po,[Ao]:Ao,[Io]:Co,[Do]:Do,[Po]:rr},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,Jr=Math.PI/180,Cs=180/Math.PI;Pa={DEG2RAD:Jr,RAD2DEG:Cs,generateUUID:wr,clamp:dt,euclideanModulo:lu,mapLinear:Nv,inverseLerp:Fv,lerp:Qr,damp:Uv,pingpong:Ov,smoothstep:zv,smootherstep:Bv,randInt:kv,randFloat:Vv,randFloatSpread:Gv,seededRandom:Hv,degToRad:Wv,radToDeg:qv,isPowerOfTwo:Xv,ceilPowerOfTwo:Yv,floorPowerOfTwo:cu,setQuaternionFromProperEuler:jv,normalize:Ip,denormalize:Pp},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),S=Math.sin(b);m=Math.sin(m*b)/S,o=Math.sin(o*b)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new I,wf=new Ut,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],S=s[4],w=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*x+o*b+l*E,r[3]=a*g+o*S+l*T,r[6]=a*m+o*w+l*v,r[1]=c*x+h*b+u*E,r[4]=c*g+h*S+u*T,r[7]=c*m+h*w+u*v,r[2]=d*x+f*b+p*E,r[5]=d*g+f*S+p*T,r[8]=d*m+f*w+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new ke,Sf=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt=$v();Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=ia("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zv=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fh(s[a].image)):r.push(fh(s[a]))}else r=fh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Kv=0,ph=new I,Ii=class i extends dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ft,s=Ft,r=nt,a=ji,o=pt,l=di,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=wr(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lo:e.x=e.x-Math.floor(e.x);break;case Ft:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lo:e.y=e.y-Math.floor(e.y);break;case Ft:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=tl;Ii.DEFAULT_ANISOTROPY=1;Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,w=(f+1)/2,E=(m+1)/2,T=(h+d)/4,v=(u+x)/4,y=(p+g)/4;return S>w&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=v/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ii({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},st=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends Ii{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},zo=class extends Ii{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jv,e,Qv)}lookAt(e,t,n){let s=this.elements;return Hi.subVectors(e,t),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),Jn.crossVectors(n,Hi),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),Jn.crossVectors(n,Hi)),Jn.normalize(),to.crossVectors(Hi,Jn),s[0]=Jn.x,s[4]=to.x,s[8]=Hi.x,s[1]=Jn.y,s[5]=to.y,s[9]=Hi.y,s[2]=Jn.z,s[6]=to.z,s[10]=Hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],S=n[7],w=n[11],E=n[15],T=s[0],v=s[4],y=s[8],R=s[12],P=s[1],A=s[5],L=s[9],N=s[13],D=s[2],k=s[6],V=s[10],O=s[14],j=s[3],G=s[7],W=s[11],Z=s[15];return r[0]=a*T+o*P+l*D+c*j,r[4]=a*v+o*A+l*k+c*G,r[8]=a*y+o*L+l*V+c*W,r[12]=a*R+o*N+l*O+c*Z,r[1]=h*T+u*P+d*D+f*j,r[5]=h*v+u*A+d*k+f*G,r[9]=h*y+u*L+d*V+f*W,r[13]=h*R+u*N+d*O+f*Z,r[2]=p*T+x*P+g*D+m*j,r[6]=p*v+x*A+g*k+m*G,r[10]=p*y+x*L+g*V+m*W,r[14]=p*R+x*N+g*O+m*Z,r[3]=b*T+S*P+w*D+E*j,r[7]=b*v+S*A+w*k+E*G,r[11]=b*y+S*L+w*V+E*W,r[15]=b*R+S*N+w*O+E*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*f-c*d,S=o*f-c*u,w=o*d-l*u,E=a*f-c*h,T=a*d-l*h,v=a*u-o*h;return t*(x*b-g*S+m*w)-n*(p*b-g*E+m*T)+s*(p*S-x*E+m*v)-r*(p*w-x*T+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-n*a,S=t*l-s*a,w=t*c-r*a,E=n*l-s*o,T=n*c-r*o,v=s*c-r*l,y=h*x-u*p,R=h*g-d*p,P=h*m-f*p,A=u*g-d*x,L=u*m-f*x,N=d*m-f*g,D=b*N-S*L+w*A+E*P-T*R+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(o*N-l*L+c*A)*k,e[1]=(s*L-n*N-r*A)*k,e[2]=(x*v-g*T+m*E)*k,e[3]=(d*T-u*v-f*E)*k,e[4]=(l*P-a*N-c*R)*k,e[5]=(t*N-s*P+r*R)*k,e[6]=(g*w-p*v-m*S)*k,e[7]=(h*v-d*w+f*S)*k,e[8]=(a*L-o*P+c*y)*k,e[9]=(n*P-t*L-r*y)*k,e[10]=(p*T-x*w+m*b)*k,e[11]=(u*w-h*T-f*b)*k,e[12]=(o*R-a*A-l*y)*k,e[13]=(t*A-n*R+s*y)*k,e[14]=(x*S-p*E-g*b)*k,e[15]=(h*E-u*S+d*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,b=l*c,S=l*h,w=l*u,E=n.x,T=n.y,v=n.z;return s[0]=(1-(x+m))*E,s[1]=(f+w)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(f-w)*T,s[5]=(1-(d+m))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(p+S)*v,s[9]=(g-b)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,h=1/o,u=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=tn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===tn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===or)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===tn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===or)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new I,cn=new Xe,Jv=new I(0,0,0),Qv=new I(1,1,1),Jn=new I,to=new I,Hi=new I,Ef=new Xe,Af=new Ut,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ex=0,Cf=new I,Ys=new Ut,Ln=new Xe,io=new I,Yr=new I,tx=new I,ix=new Ut,Rf=new I(1,0,0),Pf=new I(0,1,0),If=new I(0,0,1),Df={type:"added"},nx={type:"removed"},js={type:"childadded",child:null},mh={type:"childremoved",child:null},vi=class i extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Vn,n=new Ut,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Yr,io,this.up):Ln.lookAt(io,Yr,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),js.child=e,this.dispatchEvent(js),js.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,ix,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vi.DEFAULT_UP=new I(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;As=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},sx={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new As;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},no={h:0,s:0,l:0};Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=lu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gh(a,r,e+1/3),this.g=gh(a,r,e),this.b=gh(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ri){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ri){let n=Dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return wt.workingToColorSpace(Ti.copy(this),e),Math.round(dt(Ti.r*255,0,255))*65536+Math.round(dt(Ti.g*255,0,255))*256+Math.round(dt(Ti.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,s=Ti.g,r=Ti.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=Ri){wt.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,s=Ti.b;return e!==Ri?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(no);let n=Qr(Qn.h,no.h,t),s=Qr(Qn.s,no.s,t),r=Qr(Qn.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new Se;Se.NAMES=Dp;Xt=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new I,Nn=new I,vh=new I,Fn=new I,$s=new I,Zs=new I,Lf=new I,xh=new I,yh=new I,_h=new I,bh=new Tt,Mh=new Tt,wh=new Tt,ns=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Nn.subVectors(n,t),vh.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(Nn),l=hn.dot(vh),c=Nn.dot(Nn),h=Nn.dot(vh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bh.setScalar(0),Mh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Nn.subVectors(e,t),hn.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),hn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Zs.subVectors(r,n),xh.subVectors(e,n);let l=$s.dot(xh),c=Zs.dot(xh);if(l<=0&&c<=0)return t.copy(n);yh.subVectors(e,s);let h=$s.dot(yh),u=Zs.dot(yh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector($s,a);_h.subVectors(e,r);let f=$s.dot(_h),p=Zs.dot(_h);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Zs,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Lf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Lf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector($s,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),ro.subVectors(this.max,jr),Ks.subVectors(e.a,jr),Js.subVectors(e.b,jr),Qs.subVectors(e.c,jr),es.subVectors(Js,Ks),ts.subVectors(Qs,Js),ws.subVectors(Ks,Qs);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ws.z,ws.y,es.z,0,-es.x,ts.z,0,-ts.x,ws.z,0,-ws.x,-es.y,es.x,0,-ts.y,ts.x,0,-ws.y,ws.x,0];return!Sh(t,Ks,Js,Qs,ro)||(t=[1,0,0,0,1,0,0,0,1],!Sh(t,Ks,Js,Qs,ro))?!1:(ao.crossVectors(es,ts),t=[ao.x,ao.y,ao.z],Sh(t,Ks,Js,Qs,ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,so=new fn,Ks=new I,Js=new I,Qs=new I,es=new I,ts=new I,ws=new I,jr=new I,ro=new I,ao=new I,Ss=new I;zn=rx();ur=class{static toHalfFloat(e){return ax(e)}static fromHalfFloat(e){return ox(e)}},ei=new I,oo=new he,lx=0,gi=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tp,this.updateRanges=[],this.gpuType=ft,this.version=0,this._normalizationScale=e!==void 0?hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ip(e,this.array)}},sa=class extends gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ra=class extends gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ct=class extends gi{constructor(e,t,n){super(new Float32Array(e),t,n)}},cx=new fn,$r=new I,Th=new I,qi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Th)),this.expandByPoint($r.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hx=0,en=new Xe,Eh=new vi,er=new I,Wi=new fn,Zr=new fn,hi=new I,Ct=class i extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dv(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(hi.addVectors(Wi.min,Zr.min),Wi.expandByPoint(hi),hi.addVectors(Wi.max,Zr.max),Wi.expandByPoint(hi)):(Wi.expandByPoint(Zr.min),Wi.expandByPoint(Zr.max))}Wi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),hi.add(er)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let h=new I,u=new I,d=new I,f=new he,p=new he,x=new he,g=new I,m=new I;function b(R,P,A){c[R]=c[P]=c[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),o[R].add(g),o[P].add(g),o[A].add(g),l[R].add(m),l[P].add(m),l[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,P=S.length;R<P;++R){let A=S[R],L=A.start,N=A.count;for(let D=L,k=L+N;D<k;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new I,E=new I,T=new I,v=new I;function y(R){T.fromBufferAttribute(s,R),v.copy(T);let P=o[R];w.copy(P),w.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(v,P);let L=E.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,L)}for(let R=0,P=n.count;R<P;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new gi(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new I,ux=new I,dx=new ke,Pi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ah.subVectors(n,t).cross(ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dx.getNormalMatrix(e),s=this.coplanarPoint(Ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fx=0,Gn=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=yr,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=qh,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=new I,Ch=new I,lo=new I,co=new I,Mn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ch.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ch).addScaledVector(lo,d),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,S=n.z-a.z,w=Math.abs(l),E=Math.abs(c),T=Math.abs(h),v,y,R,P,A,L,N,D,k,V,O,j;if(w>=E&&w>=T?(R=l,L=u,k=p,j=m,l>=0?(v=c,y=h,P=d,A=f,N=x,D=g,V=b,O=S):(v=h,y=c,P=f,A=d,N=g,D=x,V=S,O=b)):E>=T?(R=c,L=d,k=x,j=b,c>=0?(v=h,y=l,P=f,A=u,N=g,D=p,V=S,O=m):(v=l,y=h,P=u,A=f,N=p,D=g,V=m,O=S)):(R=h,L=f,k=g,j=S,h>=0?(v=l,y=c,P=u,A=d,N=p,D=x,V=m,O=b):(v=c,y=l,P=d,A=u,N=x,D=p,V=b,O=m)),R===0)return null;let G=v/R,W=y/R,Z=1/R,le=P-G*L,ce=A-W*L,Y=N-G*k,B=D-W*k,re=V-G*j,de=O-W*j,se=re*B-de*Y,te=le*de-ce*re,Pe=Y*ce-B*le;if(s){if(se<0||te<0||Pe<0)return null}else if((se<0||te<0||Pe<0)&&(se>0||te>0||Pe>0))return null;let pe=se+te+Pe;if(pe===0)return null;let Ie=Z*(se*L+te*k+Pe*j);return(pe>0?Ie<0:Ie>0)?null:this.at(Ie/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nf=new Xe,Ts=new Mn,ho=new qi,Ff=new I,uo=new I,fo=new I,po=new I,Rh=new I,mo=new I,Uf=new I,go=new I,mt=class extends vi{constructor(e=new Ct,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rh.fromBufferAttribute(u,e),a?mo.addScaledVector(Rh,h):mo.addScaledVector(Rh.sub(t),h))}t.add(mo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(ho.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ho,Ff)===null||Ts.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Nf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,E=S;w<E;w+=3){let T=o.getX(w),v=o.getX(w+1),y=o.getX(w+2);s=vo(this,m,e,n,c,h,u,T,v,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),S=o.getX(g+1),w=o.getX(g+2);s=vo(this,a,e,n,c,h,u,b,S,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,E=S;w<E;w+=3){let T=w,v=w+1,y=w+2;s=vo(this,m,e,n,c,h,u,T,v,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,S=g+1,w=g+2;s=vo(this,a,e,n,c,h,u,b,S,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};$t=class extends Ii{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ge,h=Ge,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},aa=class extends gi{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new qi,mx=new he(.5,.5),xo=new I,ss=class{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],S=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-p,E-b).normalize(),s[1].setComponents(c+a,f+h,m+p,E+b).normalize(),s[2].setComponents(c+o,f+u,m+x,E+S).normalize(),s[3].setComponents(c-o,f-u,m-x,E-S).normalize(),n)s[4].setComponents(l,d,g,w).normalize(),s[5].setComponents(c-l,f-d,m-g,E-w).normalize();else if(s[4].setComponents(c-l,f-d,m-g,E-w).normalize(),t===tn)s[5].setComponents(c+l,f+d,m+g,E+w).normalize();else if(t===or)s[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=mx.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Of=new Xe,Bo=class i{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Of,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},ko=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new Xe,Fh=new Mn,yo=new qi,_o=new I,Hn=class extends vi{constructor(e=new Ct,t=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,e.ray.intersectsSphere(yo)===!1)return;zf.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);_o.fromBufferAttribute(u,g),Bf(_o,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)_o.fromBufferAttribute(u,p),Bf(_o,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};dr=class extends Ii{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ge,this.minFilter=Ge,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this}},oa=class extends Ii{constructor(e=[],t=Is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends Ii{constructor(e,t,n=$i,s,r,a,o=Ge,l=Ge,c,h=kn,u=1){if(h!==kn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Xi{constructor(e,t=$i,n=Is,s,r,a=Ge,o=Ge,l,c=kn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fr=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(x,g,m,b,S,w,E,T,v,y,R){let P=w/v,A=E/y,L=w/2,N=E/2,D=T/2,k=v+1,V=y+1,O=0,j=0,G=new I;for(let W=0;W<V;W++){let Z=W*A-N;for(let le=0;le<k;le++){let ce=le*P-L;G[x]=ce*b,G[g]=Z*S,G[m]=D,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(le/v),u.push(1-W/y),O+=1}}for(let W=0;W<y;W++)for(let Z=0;Z<v;Z++){let le=d+Z+k*W,ce=d+Z+k*(W+1),Y=d+(Z+1)+k*(W+1),B=d+(Z+1)+k*W;l.push(le,ce,B),l.push(ce,Y,B),j+=6}o.addGroup(f,j,R),f+=j,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ha=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let S=0;S<c;S++){let w=S*u-r;p.push(w,-b,0),x.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let S=b+c*m,w=b+c*(m+1),E=b+1+c*(m+1),T=b+1+c*m;f.push(S,w,T),f.push(w,E,T)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ua=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],S=m/n,w=a+S*o,E=e*Math.cos(w),T=Math.sqrt(e*e-E*E),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){let R=y/t,P=s+R*r;u.x=-T*Math.cos(P),u.y=E,u.z=T*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(R+v,1-S),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let S=h[m][b+1],w=h[m][b],E=h[m+1][b],T=h[m+1][b+1];(m!==0||a>0)&&f.push(S,w,T),(m!==n-1||l<Math.PI)&&f.push(w,E,T)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};du={clone:Ns,merge:Ei},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yt=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},da=class extends Gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vo=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=e,o=2*t-n;break;case Nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=e,l=2*n-t;break;case Nh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*x+.5*p,w=f*g-f*x;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+b*a[c+E]+S*a[l+E]+w*a[u+E];return r}},Wo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},qo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,b=u[m],S=u[m+1],w=e*d+p*2,E=h[w],T=h[w+1],v=_x(n,t,b,E,s);r[p]=Lp(v,x,S,T,g)}return r}};Yi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bo(e.settings)&&(n.settings={inTangents:tr(e.settings.inTangents,Array),outTangents:tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break;case Ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bo(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bo(this.settings)&&(Gf(this.settings.inTangents,e),Gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=Fo;as=class extends Yi{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ea;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;Yo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="color";jo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="number";$o=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;os=class extends Yi{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ea;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;Zo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="vector";Ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Ko,pa=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";ma=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ph=new Xe,Hf=new I,Wf=new I,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mo=new I,wo=new Ut,bn=new I,va=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,wo,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,wo,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Mo,wo,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,wo,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new I,qf=new he,Xf=new he,ui=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,qf,Xf),t.subVectors(Xf,qf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uh=class extends Jo{constructor(){super(new ui(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xa=class extends ma{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dt=class extends va{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pr=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ir=-90,nr=1,mr=class extends vi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(ir,nr,e,t);s.layers=this.layers,this.add(s);let r=new ui(ir,nr,e,t);r.layers=this.layers,this.add(r);let a=new ui(ir,nr,e,t);a.layers=this.layers,this.add(a);let o=new ui(ir,nr,e,t);o.layers=this.layers,this.add(o);let l=new ui(ir,nr,e,t);l.layers=this.layers,this.add(l);let c=new ui(ir,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};fu="\\[\\]\\.:\\/",Mx=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",wx="[^"+fu.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",pu),Tx=/(WCOD+)?/.source.replace("WCOD",wx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Cx=new RegExp("^"+Sx+Tx+Ex+Ax+"$"),Rx=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(e){let t=Cx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Oh;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];gT=new Float32Array(1),Yf=new Xe,ya=class{constructor(e,t,n=0,s=1/0){this.ray=new Mn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(jf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(jf),n}};vr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Ps=class extends dn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function im(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function mb(i,e,t,n,s,r){let a=new Se(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let w=b.backgroundBlurriness>0;S=e.get(S,w)}return S}function p(b){let S=!1,w=f(b);w===null?g(a,o):w&&w.isColor&&(g(w,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,S){let w=f(S);w&&w.isCubeTexture?(c===void 0&&(c=new mt(new fr(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ns(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pb.makeRotationFromEuler(S.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nm),c.material.toneMapped=wt.getTransfer(w.colorSpace)!==It,(h!==w||u!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new mt(new zi(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ns(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=wt.getTransfer(w.colorSpace)!==It,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,S){b.getRGB(Vl,uu(i)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function gb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,L,N,D,k){let V=!1,O=u(A,D,N,L);r!==O&&(r=O,c(r.object)),V=f(A,D,N,k),V&&p(A,D,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(A,L,N,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,L,N,D){let k=D.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let O=A.isInstancedMesh===!0?A.id:0,j=V[O];j===void 0&&(j={},V[O]=j);let G=j[N.id];G===void 0&&(G={},j[N.id]=G);let W=G[k];return W===void 0&&(W=d(l()),G[k]=W),W}function d(A){let L=[],N=[],D=[];for(let k=0;k<t;k++)L[k]=0,N[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:D,object:A,attributes:{},index:null}}function f(A,L,N,D){let k=r.attributes,V=L.attributes,O=0,j=N.getAttributes();for(let G in j)if(j[G].location>=0){let Z=k[G],le=V[G];if(le===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(le=A.instanceColor)),Z===void 0||Z.attribute!==le||le&&Z.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function p(A,L,N,D){let k={},V=L.attributes,O=0,j=N.getAttributes();for(let G in j)if(j[G].location>=0){let Z=V[G];Z===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let le={};le.attribute=Z,Z&&Z.data&&(le.data=Z.data),k[G]=le,O++}r.attributes=k,r.attributesNum=O,r.index=D}function x(){let A=r.newAttributes;for(let L=0,N=A.length;L<N;L++)A[L]=0}function g(A){m(A,0)}function m(A,L){let N=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;N[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),k[A]!==L&&(i.vertexAttribDivisor(A,L),k[A]=L)}function b(){let A=r.newAttributes,L=r.enabledAttributes;for(let N=0,D=L.length;N<D;N++)L[N]!==A[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function S(A,L,N,D,k,V,O){O===!0?i.vertexAttribIPointer(A,L,N,k,V):i.vertexAttribPointer(A,L,N,D,k,V)}function w(A,L,N,D){x();let k=D.attributes,V=N.getAttributes(),O=L.defaultAttributeValues;for(let j in V){let G=V[j];if(G.location>=0){let W=k[j];if(W===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let Z=W.normalized,le=W.itemSize,ce=e.get(W);if(ce===void 0)continue;let Y=ce.buffer,B=ce.type,re=ce.bytesPerElement,de=B===i.INT||B===i.UNSIGNED_INT||W.gpuType===rl;if(W.isInterleavedBufferAttribute){let se=W.data,te=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Pe=W.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)m(G.location+pe,se.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<G.locationSize;pe++)g(G.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pe=0;pe<G.locationSize;pe++)S(G.location+pe,le/G.locationSize,B,Z,te*re,(Pe+le/G.locationSize*pe)*re,de)}else{if(W.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)m(G.location+se,W.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let se=0;se<G.locationSize;se++)g(G.location+se);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let se=0;se<G.locationSize;se++)S(G.location+se,le/G.locationSize,B,Z,le*re,le/G.locationSize*se*re,de)}}else if(O!==void 0){let Z=O[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(G.location,Z);break;case 3:i.vertexAttrib3fv(G.location,Z);break;case 4:i.vertexAttrib4fv(G.location,Z);break;default:i.vertexAttrib1fv(G.location,Z)}}}}b()}function E(){R();for(let A in n){let L=n[A];for(let N in L){let D=L[N];for(let k in D){let V=D[k];for(let O in V)h(V[O].object),delete V[O];delete D[k]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let N in L){let D=L[N];for(let k in D){let V=D[k];for(let O in V)h(V[O].object),delete V[O];delete D[k]}}delete n[A.id]}function v(A){for(let L in n){let N=n[L];for(let D in N){let k=N[D];if(k[A.id]===void 0)continue;let V=k[A.id];for(let O in V)h(V[O].object),delete V[O];delete k[A.id]}}}function y(A){for(let L in n){let N=n[L],D=A.isInstancedMesh===!0?A.id:0,k=N[D];if(k!==void 0){for(let V in k){let O=k[V];for(let j in O)h(O[j].object),delete O[j];delete k[V]}delete N[D],Object.keys(N).length===0&&delete n[L]}}}function R(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function vb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==pt&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===ze&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==di&&v!==ft&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:w,maxSamples:E,samples:T}}function yb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,S=b*4,w=m.clippingState||null;l.value=w,w=h(p,d,S,f);for(let E=0;E!==S;++E)w[E]=t[E];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,w=f;S!==x;++S,w+=4)a.copy(u[S]).applyMatrix4(b,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Up(i,e,t){return new La(i,{minFilter:ji,generateMipmaps:e,type:ze,colorSpace:ar,depthBuffer:t})}function Na(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:xi,blending:yi,depthTest:!1,depthWrite:!1})}function Tb(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eb(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ab(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Op(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zp(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===il||f===nl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new La(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===il||f===nl,x=f===Is||f===_r;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Tr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Tr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===il?d.mapping=Is:f===nl&&(d.mapping=_r),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Rb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("WebGLRenderer: "+n+" extension not supported."),s}}}function Pb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?ra:sa,w=new S(Math.ceil(b/3)*6,1),E=w.array;if(x!==null){let v=x.array;m=x.version;for(let y=0,R=0;y<b;y+=3){let P=v[y+0],A=v[y+1],L=v[y+2];E[R++]=P,E[R++]=A,E[R++]=A,E[R++]=L,E[R++]=L,E[R++]=P}}else{m=g.version;for(let v=0,y=0;v<b;v+=3){let R=v+0,P=v+1,A=v+2;E[y++]=R,E[y++]=P,E[y++]=P,E[y++]=A,E[y++]=A,E[y++]=R}}w.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,w)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ib(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Db(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lb(i,e,t){let n=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let w=o.attributes.position.count*S,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*E*4*u),v=new na(T,w,E,u);v.type=ft,v.needsUpdate=!0;let y=S*4;for(let P=0;P<u;P++){let A=g[P],L=m[P],N=b[P],D=w*E*4*P;for(let k=0;k<A.count;k++){let V=k*y;f===!0&&(s.fromBufferAttribute(A,k),T[D+V+0]=s.x,T[D+V+1]=s.y,T[D+V+2]=s.z,T[D+V+3]=0),p===!0&&(s.fromBufferAttribute(L,k),T[D+V+4]=s.x,T[D+V+5]=s.y,T[D+V+6]=s.z,T[D+V+7]=0),x===!0&&(s.fromBufferAttribute(N,k),T[D+V+8]=s.x,T[D+V+9]=s.y,T[D+V+10]=s.z,T[D+V+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new he(w,E)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Nb(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Ub(i,e,t,n,s,r){let a=new st(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ct;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new Yt({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new mt(h,u),f=new Dt(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,S=[],w=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<S.length;v++){let y=S[v];y.setSize&&y.setSize(E,T)}},this.setEffects=function(E){S=E,w=S.length>0&&S[0].isRenderPass===!0;let T=a.width,v=a.height;S.length>0&&o===null&&(o=new st(T,v,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new st(T,v,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(R=>R.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Xi(T,v),r===!0&&(c.format=qn,c.type=Ds)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let R=0;R<S.length;R++){let P=S[R];P.setSize&&P.setSize(T,v),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,T){if(g||E.toneMapping===nn&&S.length===0)return!1;if(b=T,T!==null){let v=T.width,y=T.height;(a.width!==v||a.height!==y)&&this.setSize(v,y)}return w===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=nn,!0},this.hasRenderPass=function(){return w},this.end=function(E,T){E.toneMapping=m,g=!0;let v=a,y=o;for(let R=0;R<S.length;R++){let P=S[R];P.enabled!==!1&&(P.render(E,y,v,T),P.needsSwap!==!1&&(v=y,y=y===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},wt.getTransfer(p)===It&&(u.defines.SRGB_TRANSFER="");let R=Fb[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(b),E.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bp[s];if(r===void 0&&(r=new Float32Array(s),Bp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ni(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function si(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=kp[e];t===void 0&&(t=new Int32Array(e),kp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ob(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ni(t,e))return;i.uniform2fv(this.addr,e),si(t,e)}}function Bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ni(t,e))return;i.uniform3fv(this.addr,e),si(t,e)}}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ni(t,e))return;i.uniform4fv(this.addr,e),si(t,e)}}function Vb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ni(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),si(t,e)}else{if(ni(t,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),si(t,n)}}function Gb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ni(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),si(t,e)}else{if(ni(t,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),si(t,n)}}function Hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ni(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),si(t,e)}else{if(ni(t,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),si(t,n)}}function Wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ni(t,e))return;i.uniform2iv(this.addr,e),si(t,e)}}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ni(t,e))return;i.uniform3iv(this.addr,e),si(t,e)}}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ni(t,e))return;i.uniform4iv(this.addr,e),si(t,e)}}function jb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ni(t,e))return;i.uniform2uiv(this.addr,e),si(t,e)}}function Zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ni(t,e))return;i.uniform3uiv(this.addr,e),si(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ni(t,e))return;i.uniform4uiv(this.addr,e),si(t,e)}}function ql(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function Jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(om):r=am,t.setTexture2D(e||r,s)}function Qb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hm,s)}function eM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(lm):r=um,t.setTextureCube(e||r,s)}function tM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cm,s)}function iM(i){switch(i){case 5126:return Ob;case 35664:return zb;case 35665:return Bb;case 35666:return kb;case 35674:return Vb;case 35675:return Gb;case 35676:return Hb;case 5124:case 35670:return Wb;case 35667:case 35671:return qb;case 35668:case 35672:return Xb;case 35669:case 35673:return Yb;case 5125:return jb;case 36294:return $b;case 36295:return Zb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Jb;case 35679:case 36299:case 36307:return Qb;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return tM}}function nM(i,e){i.uniform1fv(this.addr,e)}function sM(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function rM(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function aM(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function oM(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lM(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cM(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hM(i,e){i.uniform1iv(this.addr,e)}function uM(i,e){i.uniform2iv(this.addr,e)}function dM(i,e){i.uniform3iv(this.addr,e)}function fM(i,e){i.uniform4iv(this.addr,e)}function pM(i,e){i.uniform1uiv(this.addr,e)}function mM(i,e){i.uniform2uiv(this.addr,e)}function gM(i,e){i.uniform3uiv(this.addr,e)}function vM(i,e){i.uniform4uiv(this.addr,e)}function xM(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);ni(n,r)||(i.uniform1iv(this.addr,r),si(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(om):a=am;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yM(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);ni(n,r)||(i.uniform1iv(this.addr,r),si(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hm,r[a])}function _M(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);ni(n,r)||(i.uniform1iv(this.addr,r),si(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(lm):a=um;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bM(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);ni(n,r)||(i.uniform1iv(this.addr,r),si(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cm,r[a])}function MM(i){switch(i){case 5126:return nM;case 35664:return sM;case 35665:return rM;case 35666:return aM;case 35674:return oM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return hM;case 35667:case 35671:return uM;case 35668:case 35672:return dM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return bM}}function Wp(i,e){i.seq.push(e),i.map[e.id]=e}function wM(i,e,t){let n=i.name,s=n.length;for(vu.lastIndex=0;;){let r=vu.exec(n),a=vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wp(t,c===void 0?new yu(o,i,e):new _u(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bu(o),Wp(t,u)),t=u}}}function qp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function EM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function AM(i){wt._getMatrix(Xp,wt.workingColorSpace,i);let e=`mat3( ${Xp.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+EM(i.getShaderSource(e),o)}else return r}function CM(i,e){let t=AM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function PM(i,e){let t=RM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function IM(){wt.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function LM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function NM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Da(i){return i!==""}function jp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $p(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Mu(i){return i.replace(FM,UM)}function UM(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}function Zp(i){return i.replace(OM,zM)}function zM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kM(i){return BM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function GM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function WM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":HM[i.combine]||"ENVMAP_BLENDING_NONE"}function qM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=kM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=GM(t),u=WM(t),d=DM(t),f=LM(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Da).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Da).join(`
`),g.length>0&&(g+=`
`)):(x=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),g=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nn?"#define TONE_MAPPING":"",t.toneMapping!==nn?ht.tonemapping_pars_fragment:"",t.toneMapping!==nn?PM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,CM("linearToOutputTexel",t.outputColorSpace),IM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=Mu(a),a=jp(a,t),a=$p(a,t),o=Mu(o),o=jp(o,t),o=$p(o,t),a=Zp(a),o=Zp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ot?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ot?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,S=m+g+o,w=qp(s,s.VERTEX_SHADER,b),E=qp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(P){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(E)||"",D=A.trim(),k=L.trim(),V=N.trim(),O=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,E);else{let G=Yp(s,w,"vertex"),W=Yp(s,E,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+G+`
`+W)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(k===""||V==="")&&(j=!1);j&&(P.diagnostics={runnable:O,programLog:D,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(w),s.deleteShader(E),v=new Sr(s,p),y=NM(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,SM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=TM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}function YM(i){return i===Zi||i===Aa||i===Ca}function jM(i,e,t,n,s,r){let a=new cr,o=new wu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,R,P,A,L){let N=P.fog,D=A.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||k,V),j=d[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=W!==void 0?W.length:0,le=0;D.morphAttributes.position!==void 0&&(le=1),D.morphAttributes.normal!==void 0&&(le=2),D.morphAttributes.color!==void 0&&(le=3);let ce,Y,B,re;if(j){let Ae=Tn[j];ce=Ae.vertexShader,Y=Ae.fragmentShader}else{ce=v.vertexShader,Y=v.fragmentShader;let Ae=o.getVertexShaderStage(v),Nt=o.getFragmentShaderStage(v);o.update(v,Ae,Nt),B=Ae.id,re=Nt.id}let de=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),te=A.isInstancedMesh===!0,Pe=A.isBatchedMesh===!0,pe=!!v.map,Ie=!!v.matcap,oe=!!O,fe=oe&&O.isPMREMTexture===!0,Oe=!!v.aoMap,Le=!!v.lightMap,Ze=!!v.bumpMap&&v.wireframe===!1,He=!!v.normalMap,ot=!!v.displacementMap,_t=!!v.emissiveMap,qt=!!v.metalnessMap,Qe=!!v.roughnessMap,We=v.anisotropy>0,U=v.clearcoat>0,vt=v.diffuseRoughness>0,xt=v.dispersion>0,tt=v.retroreflectivity>0,ue=v.iridescence>0,De=v.sheen>0,Ee=v.transmission>0,qe=We&&!!v.anisotropyMap,C=U&&!!v.clearcoatMap,_=U&&!!v.clearcoatNormalMap,H=U&&!!v.clearcoatRoughnessMap,ae=vt&&!!v.diffuseRoughnessMap,ee=ue&&!!v.iridescenceMap,ve=ue&&!!v.iridescenceThicknessMap,Me=De&&!!v.sheenColorMap,J=De&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ye=!!v.specularColorMap,F=!!v.specularIntensityMap,ie=Ee&&!!v.transmissionMap,K=Ee&&!!v.thicknessMap,_e=!!v.gradientMap,ge=!!v.alphaMap,xe=v.alphaTest>0,Ve=!!v.alphaHash,lt=!!v.extensions,me=nn;v.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(me=i.toneMapping);let je=fe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,rt={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:Y,defines:v.defines,customVertexShaderID:B,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Pe,batchingColor:Pe&&A._colorsTexture!==null,instancing:te,instancingColor:te&&A.instanceColor!==null,instancingMorph:te&&A.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:pe,matcap:Ie,envMap:oe,envMapMode:oe&&O.mapping,envMapPMREM:fe,envMapMaxLod:fe?je.length-1:null,envMapSize:fe?je[0].width:null,aoMap:Oe,lightMap:Le,bumpMap:Ze,normalMap:He,displacementMap:ot,emissiveMap:_t,normalMapObjectSpace:He&&v.normalMapType===xp,normalMapTangentSpace:He&&v.normalMapType===kl,packedNormalMap:He&&v.normalMapType===kl&&YM(v.normalMap.format),metalnessMap:qt,roughnessMap:Qe,anisotropy:We,anisotropyMap:qe,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:H,diffuseRoughness:vt,diffuseRoughnessMap:ae,dispersion:xt,retroreflection:tt,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:ve,sheen:De,sheenColorMap:Me,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ye,specularIntensityMap:F,transmission:Ee,transmissionMap:ie,thicknessMap:K,gradientMap:_e,opaque:v.transparent===!1&&v.blending===yr&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:Ve,combine:v.combine,mapUv:pe&&f(v.map.channel),aoMapUv:Oe&&f(v.aoMap.channel),lightMapUv:Le&&f(v.lightMap.channel),bumpMapUv:Ze&&f(v.bumpMap.channel),normalMapUv:He&&f(v.normalMap.channel),displacementMapUv:ot&&f(v.displacementMap.channel),emissiveMapUv:_t&&f(v.emissiveMap.channel),metalnessMapUv:qt&&f(v.metalnessMap.channel),roughnessMapUv:Qe&&f(v.roughnessMap.channel),anisotropyMapUv:qe&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:ye&&f(v.specularColorMap.channel),specularIntensityMapUv:F&&f(v.specularIntensityMap.channel),transmissionMapUv:ie&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:ge&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(He||We),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(pe||ge),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&He===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:pe&&v.map.isVideoTexture===!0&&wt.getTransfer(v.map.colorSpace)===It,decodeVideoTextureEmissive:_t&&v.emissiveMap.isVideoTexture===!0&&wt.getTransfer(v.emissiveMap.colorSpace)===It,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ni,flipSided:v.side===xi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:lt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&v.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(y,v),m(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let y=d[v.type],R;if(y){let P=Tn[y];R=du.clone(P.uniforms)}else R=v.uniforms;return R}function S(v,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new qM(i,y,v,s),c.push(R),h.set(y,R)),R}function w(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:T}}function $M(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ZM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let S=o(d,f,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,f,p,x,g,m){let b=o(d,f,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||ZM),n.length>1&&n.sort(f||Jp),s.length>1&&s.sort(f||Jp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function KM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qp,i.set(n,[a])):s>=r.length?(a=new Qp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function JM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Se};break;case"SpotLight":t={position:new I,direction:new I,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function QM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function tw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iw(i){let e=new JM,t=QM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Xe,a=new Xe;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,S=0,w=0,E=0,T=0,v=0,y=0,R=0,P=0;c.sort(tw);for(let L=0,N=c.length;L<N;L++){let D=c[L],k=D.color,V=D.intensity,O=D.distance,j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zi?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],V);P++}else if(D.isSunLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=j;let le=W.getViewportCount();for(let ce=0;ce<le;ce++)n.sunShadowMatrix[x+ce]=W.getMatrix(ce),n.sunShadowCascade[x+ce]=W._cascadeData[ce];x+=le,p++}n.sun[f]=G,f++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=G,g++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(k).multiplyScalar(V),G.distance=O,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[b]=G;let W=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,W.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[b]=W.matrix,D.castShadow){let Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[b]=Z,n.spotShadowMap[b]=j,v++}b++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(k).multiplyScalar(V),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=G,S++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let W=D.shadow,Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=G,m++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(V),G.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[w]=G,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==b||A.rectAreaLength!==S||A.hemiLength!==w||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==T||A.numSpotShadows!==v||A.numSpotMaps!==y||A.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=S,n.point.length=m,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=b,A.rectAreaLength=S,A.hemiLength=w,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=T,A.numSpotShadows=v,A.numSpotMaps=y,A.numLightProbes=P,n.version=ew++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let w=c[b];if(w.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(w.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function em(i){let e=new iw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new em(i),e.set(s,[o])):r>=a.length?(o=new em(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function lw(i,e,t){let n=new ss,s=new he,r=new he,a=new Tt,o=new Vo,l=new Go,c={},h=t.maxTextureSize,u={[wn]:xi,[xi]:wn,[Ni]:Ni},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:sw,fragmentShader:rw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;this.render=function(T,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Kf&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let R=i.getRenderTarget(),P=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=T.length;D<k;D++){let V=T[D],O=V.shadow;if(O===void 0){Ke("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===xr){if(V.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new st(s.x,s.y,{format:Zi,type:ze,minFilter:nt,magFilter:nt,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Xi(s.x,s.y,ft),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=kn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ge,O.map.depthTexture.magFilter=Ge}else V.isPointLight?(O.map=new La(s.x),O.map.depthTexture=new la(s.x,$i)):(O.map=new st(s.x,s.y),O.map.depthTexture=new Xi(s.x,s.y,$i)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=kn,this.type===_a?(O.map.depthTexture.compareFunction=G?su:Ra,O.map.depthTexture.minFilter=nt,O.map.depthTexture.magFilter=nt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ge,O.map.depthTexture.magFilter=Ge);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,y);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let le=0;le<W;le++){let ce=O.getCamera(le);if(V.isPointLight){let Y=O.camera,B=O.matrix,re=V.distance||Y.far;re!==Y.far&&(Y.far=re,Y.updateProjectionMatrix()),Ia.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Ia),xu.copy(Y.position),xu.add(aw[le]),Y.up.copy(ow[le]),Y.lookAt(xu),Y.updateMatrixWorld(),B.makeTranslation(-Ia.x,-Ia.y,-Ia.z),tm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(tm,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,le),i.clear();else{le===0&&(i.setRenderTarget(O.map),i.clear());let Y=O.getViewport(le);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(a)}n=O.getFrustum(le),w(v,y,ce,V,Z,this.type)}O.isPointLightShadow!==!0&&this.type===xr&&b(O,y),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,P,A)};function b(T,v){let y=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new st(s.x,s.y,{format:Zi,type:ze}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,y,f,x,null)}function S(T,v,y,R){let P=null,A=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)P=A;else if(P=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=P.uuid,N=v.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let k=D[N];k===void 0&&(k=P.clone(),D[N]=k,v.addEventListener("dispose",E)),P=k}if(P.visible=v.visible,P.wireframe=v.wireframe,R===xr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let L=i.properties.get(P);L.light=y}return P}function w(T,v,y,R,P,A){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===xr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let D=e.update(T),k=T.material;if(Array.isArray(k)){let V=D.groups;for(let O=0,j=V.length;O<j;O++){let G=V[O],W=k[G.materialIndex];if(W&&W.visible){let Z=S(T,W,R,A);T.onBeforeShadow(i,T,v,y,D,Z,G),i.renderBufferDirect(y,null,D,Z,T,G),T.onAfterShadow(i,T,v,y,D,Z,G)}}}else if(k.visible){let V=S(T,k,R,A);T.onBeforeShadow(i,T,v,y,D,V,null),i.renderBufferDirect(y,null,D,V,T,null),T.onAfterShadow(i,T,v,y,D,V,null)}}let N=T.children;for(let D=0,k=N.length;D<k;D++)w(N[D],v,y,R,P,A)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let R=c[y],P=T.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function cw(i,e){function t(){let F=!1,ie=new Tt,K=null,_e=new Tt(0,0,0,0);return{setMask:function(ge){K!==ge&&!F&&(i.colorMask(ge,ge,ge,ge),K=ge)},setLocked:function(ge){F=ge},setClear:function(ge,xe,Ve,lt,me){me===!0&&(ge*=lt,xe*=lt,Ve*=lt),ie.set(ge,xe,Ve,lt),_e.equals(ie)===!1&&(i.clearColor(ge,xe,Ve,lt),_e.copy(ie))},reset:function(){F=!1,K=null,_e.set(-1,0,0,0)}}}function n(){let F=!1,ie=!1,K=null,_e=null,ge=null;return{setReversed:function(xe){if(ie!==xe){let Ve=e.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ie=xe;let lt=ge;ge=null,this.setClear(lt)}},getReversed:function(){return ie},setTest:function(xe){xe?se(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(xe){K!==xe&&!F&&(i.depthMask(xe),K=xe)},setFunc:function(xe){if(ie&&(xe=Rp[xe]),_e!==xe){switch(xe){case Eo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=xe}},setLocked:function(xe){F=xe},setClear:function(xe){ge!==xe&&(ge=xe,ie&&(xe=1-xe),i.clearDepth(xe))},reset:function(){F=!1,K=null,_e=null,ge=null,ie=!1}}}function s(){let F=!1,ie=null,K=null,_e=null,ge=null,xe=null,Ve=null,lt=null,me=null;return{setTest:function(je){F||(je?se(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(je){ie!==je&&!F&&(i.stencilMask(je),ie=je)},setFunc:function(je,rt,Ae){(K!==je||_e!==rt||ge!==Ae)&&(i.stencilFunc(je,rt,Ae),K=je,_e=rt,ge=Ae)},setOp:function(je,rt,Ae){(xe!==je||Ve!==rt||lt!==Ae)&&(i.stencilOp(je,rt,Ae),xe=je,Ve=rt,lt=Ae)},setLocked:function(je){F=je},setClear:function(je){me!==je&&(i.clearStencil(je),me=je)},reset:function(){F=!1,ie=null,K=null,_e=null,ge=null,xe=null,Ve=null,lt=null,me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,S=null,w=null,E=null,T=null,v=null,y=new Se(0,0,0),R=0,P=!1,A=null,L=null,N=null,D=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=j>=2);let W=null,Z={},le=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Y=new Tt().fromArray(le),B=new Tt().fromArray(ce);function re(F,ie,K,_e){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(F,xe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<K;Ve++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ie+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let de={};de[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(rr),Ze(!1),He(kh),se(i.CULL_FACE),Oe(yi);function se(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function te(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Pe(F,ie){return d[F]!==ie?(i.bindFramebuffer(F,ie),d[F]=ie,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ie),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function pe(F,ie){let K=p,_e=!1;if(F){K=f.get(ie),K===void 0&&(K=[],f.set(ie,K));let ge=F.textures;if(K.length!==ge.length||K[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ve=ge.length;xe<Ve;xe++)K[xe]=i.COLOR_ATTACHMENT0+xe;K.length=ge.length,_e=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,_e=!0);_e&&i.drawBuffers(K)}function Ie(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let oe={[Fi]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};oe[ep]=i.MIN,oe[tp]=i.MAX;let fe={[ip]:i.ZERO,[Ui]:i.ONE,[np]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(F,ie,K,_e,ge,xe,Ve,lt,me,je){if(F===yi){g===!0&&(te(i.BLEND),g=!1);return}if(g===!1&&(se(i.BLEND),g=!0),F!==Wn){if(F!==m||je!==P){if((b!==Fi||E!==Fi)&&(i.blendEquation(i.FUNC_ADD),b=Fi,E=Fi),je)switch(F){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",F);break}else switch(F){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",F);break}S=null,w=null,T=null,v=null,y.set(0,0,0),R=0,m=F,P=je}return}ge=ge||ie,xe=xe||K,Ve=Ve||_e,(ie!==b||ge!==E)&&(i.blendEquationSeparate(oe[ie],oe[ge]),b=ie,E=ge),(K!==S||_e!==w||xe!==T||Ve!==v)&&(i.blendFuncSeparate(fe[K],fe[_e],fe[xe],fe[Ve]),S=K,w=_e,T=xe,v=Ve),(lt.equals(y)===!1||me!==R)&&(i.blendColor(lt.r,lt.g,lt.b,me),y.copy(lt),R=me),m=F,P=!1}function Le(F,ie){F.side===Ni?te(i.CULL_FACE):se(i.CULL_FACE);let K=F.side===xi;ie&&(K=!K),Ze(K),F.blending===yr&&F.transparent===!1?Oe(yi):Oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _e=F.stencilWrite;o.setTest(_e),_e&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(F){A!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),A=F)}function He(F){F!==$f?(se(i.CULL_FACE),F!==L&&(F===kh?i.cullFace(i.BACK):F===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),L=F}function ot(F){F!==N&&(O&&i.lineWidth(F),N=F)}function _t(F,ie,K){F?(se(i.POLYGON_OFFSET_FILL),(D!==ie||k!==K)&&(D=ie,k=K,a.getReversed()&&(ie=-ie,K=-K),i.polygonOffset(ie,K))):te(i.POLYGON_OFFSET_FILL)}function qt(F){F?se(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=i.TEXTURE0+V-1),W!==F&&(i.activeTexture(F),W=F)}function We(F,ie,K){K===void 0&&(W===null?K=i.TEXTURE0+V-1:K=W);let _e=Z[K];_e===void 0&&(_e={type:void 0,texture:void 0},Z[K]=_e),(_e.type!==F||_e.texture!==ie)&&(W!==K&&(i.activeTexture(K),W=K),i.bindTexture(F,ie||de[F]),_e.type=F,_e.texture=ie)}function U(){let F=Z[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function tt(){try{i.texSubImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function ue(){try{i.texSubImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function qe(){try{i.texStorage2D(...arguments)}catch(F){et("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){et("WebGLState:",F)}}function _(){try{i.texImage2D(...arguments)}catch(F){et("WebGLState:",F)}}function H(){try{i.texImage3D(...arguments)}catch(F){et("WebGLState:",F)}}function ae(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ee(F,ie){u[F]!==ie&&(i.pixelStorei(F,ie),u[F]=ie)}function ve(F){Y.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function Me(F){B.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function J(F,ie){let K=c.get(ie);K===void 0&&(K=new WeakMap,c.set(ie,K));let _e=K.get(F);_e===void 0&&(_e=i.getUniformBlockIndex(ie,F.name),i.uniformBlockBinding(ie,_e,_e),K.set(F,_e))}function Q(F,ie,K){let ge=c.get(ie).get(F);l[ge]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,K),l[ge]=K)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,Z={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,S=null,w=null,E=null,T=null,v=null,y=new Se(0,0,0),R=0,P=!1,A=null,L=null,N=null,D=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:te,bindFramebuffer:Pe,drawBuffers:pe,useProgram:Ie,setBlending:Oe,setMaterial:Le,setFlipSided:Ze,setCullFace:He,setLineWidth:ot,setPolygonOffset:_t,setScissorTest:qt,activeTexture:Qe,bindTexture:We,unbindTexture:U,compressedTexImage2D:vt,compressedTexImage3D:xt,texImage2D:_,texImage3D:H,pixelStorei:ee,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:qe,texStorage3D:C,texSubImage2D:tt,texSubImage3D:ue,compressedTexSubImage2D:De,compressedTexSubImage3D:Ee,scissor:ve,viewport:Me,reset:ye}}function hw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,_){return g?new OffscreenCanvas(C,_):ia("canvas")}function b(C,_,H){let ae=1,ee=qe(C);if((ee.width>H||ee.height>H)&&(ae=H/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ve=Math.floor(ae*ee.width),Me=Math.floor(ae*ee.height);d===void 0&&(d=m(ve,Me));let J=_?m(ve,Me):d;return J.width=ve,J.height=Me,J.getContext("2d").drawImage(C,0,0,ve,Me),Ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ve+"x"+Me+")."),J}else return"data"in C&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function S(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,_,H,ae,ee,ve=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;ae&&(Me=e.get("EXT_texture_norm16"),Me||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&Me&&(J=Me.R16_EXT),H===i.SHORT&&Me&&(J=Me.R16_SNORM_EXT)),_===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),_===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&Me&&(J=Me.RG16_EXT),H===i.SHORT&&Me&&(J=Me.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(H===i.UNSIGNED_SHORT&&Me&&(J=Me.RGB16_EXT),H===i.SHORT&&Me&&(J=Me.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){let Q=ve?ta:wt.getTransfer(ee);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=Q===It?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Me&&(J=Me.RGBA16_EXT),H===i.SHORT&&Me&&(J=Me.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(C,_){let H;return C?_===null||_===$i||_===Ds?H=i.DEPTH24_STENCIL8:_===ft?H=i.DEPTH32F_STENCIL8:_===br&&(H=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$i||_===Ds?H=i.DEPTH_COMPONENT24:_===ft?H=i.DEPTH_COMPONENT32F:_===br&&(H=i.DEPTH_COMPONENT16),H}function y(C,_){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==nt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function R(C){let _=new WeakRef(C);n.get(C).__ref=_,p.add(_),x.register(C,_,_)}function P(C){let _=n.get(C).__ref;_!==void 0&&(p.delete(_),x.unregister(_))}function A(C){N(C.target)}function L(C){D(C.target)}function N(C){C.removeEventListener("dispose",A),P(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",L),P(C),j(C)}function k(){for(let C of p){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?D(_):N(_))}p.clear(),u.clear()}function V(C){let _=n.get(C);if(_.__webglInit===void 0)return;let H=C.source,ae=f.get(H);if(ae){let ee=ae[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(C),Object.keys(ae).length===0&&f.delete(H)}n.remove(C)}function O(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let H=C.source,ae=f.get(H);delete ae[_.__cacheKey],a.memory.textures--}function j(C){let _=n.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&N(H),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let ve=0;ve<_.__webglFramebuffer[ee].length;ve++)i.deleteFramebuffer(_.__webglFramebuffer[ee][ve]);else i.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[ee]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ae=C.textures;for(let ee=0,ve=ae.length;ee<ve;ee++){let Me=n.get(ae[ee]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(ae[ee])}n.remove(C)}let G=0;function W(){G=0}function Z(){return G}function le(C){G=C}function ce(){let C=G;return C>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Y(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function B(C,_){let H=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ae=C.image;if(ae===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(H,C,_);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+_)}function re(C,_){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Le(H,C,_);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+_)}function de(C,_){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Le(H,C,_);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+_)}function se(C,_){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Ze(H,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+_)}let te={[Lo]:i.REPEAT,[Ft]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Pe={[Ge]:i.NEAREST,[gp]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[nt]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},pe={[_p]:i.NEVER,[ru]:i.ALWAYS,[bp]:i.LESS,[Ra]:i.LEQUAL,[Mp]:i.EQUAL,[su]:i.GEQUAL,[wp]:i.GREATER,[Sp]:i.NOTEQUAL};function Ie(C,_){if(_.type===ft&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===nt||_.magFilter===sl||_.magFilter===Ma||_.magFilter===ji||_.minFilter===nt||_.minFilter===sl||_.minFilter===Ma||_.minFilter===ji)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,te[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,te[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,te[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Pe[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Pe[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ge||_.minFilter!==Ma&&_.minFilter!==ji||_.type===ft&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function oe(C,_){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",A),R(_));let ae=_.source,ee=f.get(ae);ee===void 0&&(ee={},f.set(ae,ee));let ve=Y(_);if(ve!==C.__cacheKey){ee[ve]===void 0&&(ee[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[ve].usedTimes++;let Me=ee[C.__cacheKey];Me!==void 0&&(ee[C.__cacheKey].usedTimes--,Me.usedTimes===0&&O(_)),C.__cacheKey=ve,C.__webglTexture=ee[ve].texture}return H}function fe(C,_,H){return Math.floor(Math.floor(C/H)/_)}function Oe(C,_,H,ae){let ve=C.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,H,ae,_.data);else{ve.sort((F,ie)=>F.start-ie.start);let Me=0;for(let F=1;F<ve.length;F++){let ie=ve[Me],K=ve[F],_e=ie.start+ie.count,ge=fe(K.start,_.width,4),xe=fe(ie.start,_.width,4);K.start<=_e+1&&ge===xe&&fe(K.start+K.count-1,_.width,4)===ge?ie.count=Math.max(ie.count,K.start+K.count-ie.start):(++Me,ve[Me]=K)}ve.length=Me+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let F=0,ie=ve.length;F<ie;F++){let K=ve[F],_e=Math.floor(K.start/4),ge=Math.ceil(K.count/4),xe=_e%_.width,Ve=Math.floor(_e/_.width),lt=ge,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,Ve,lt,me,H,ae,_.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Le(C,_,H){let ae=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ae=i.TEXTURE_3D);let ee=oe(C,_),ve=_.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+H);let Me=n.get(ve);if(ve.version!==Me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let me=wt.getPrimaries(wt.workingColorSpace),je=_.colorSpace===_i?null:wt.getPrimaries(_.colorSpace),rt=_.colorSpace===_i||me===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Q=b(_.image,!1,s.maxTextureSize);Q=Ee(_,Q);let ye=r.convert(_.format,_.colorSpace),F=r.convert(_.type),ie=T(_.internalFormat,ye,F,_.normalized,_.colorSpace,_.isVideoTexture);Ie(ae,_);let K,_e=_.mipmaps,ge=_.isVideoTexture!==!0,xe=Me.__version===void 0||ee===!0,Ve=ve.dataReady,lt=y(_,Q);if(_.isDepthTexture)ie=v(_.format===qn,_.type),xe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ie,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ie,Q.width,Q.height,0,ye,F,null));else if(_.isDataTexture)if(_e.length>0){ge&&xe&&t.texStorage2D(i.TEXTURE_2D,lt,ie,_e[0].width,_e[0].height);for(let me=0,je=_e.length;me<je;me++)K=_e[me],ge?Ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,K.width,K.height,ye,F,K.data):t.texImage2D(i.TEXTURE_2D,me,ie,K.width,K.height,0,ye,F,K.data);_.generateMipmaps=!1}else ge?(xe&&t.texStorage2D(i.TEXTURE_2D,lt,ie,Q.width,Q.height),Ve&&Oe(_,Q,ye,F)):t.texImage2D(i.TEXTURE_2D,0,ie,Q.width,Q.height,0,ye,F,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ge&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ie,_e[0].width,_e[0].height,Q.depth);for(let me=0,je=_e.length;me<je;me++)if(K=_e[me],_.format!==pt)if(ye!==null)if(ge){if(Ve)if(_.layerUpdates.size>0){let rt=mu(K.width,K.height,_.format,_.type);for(let Ae of _.layerUpdates){let Nt=K.data.subarray(Ae*rt/K.data.BYTES_PER_ELEMENT,(Ae+1)*rt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ae,K.width,K.height,1,ye,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,K.width,K.height,Q.depth,ye,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ie,K.width,K.height,Q.depth,0,K.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,K.width,K.height,Q.depth,ye,F,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ie,K.width,K.height,Q.depth,0,ye,F,K.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ge&&xe&&t.texStorage2D(i.TEXTURE_2D,lt,ie,_e[0].width,_e[0].height);for(let me=0,je=_e.length;me<je;me++)K=_e[me],_.format!==pt?ye!==null?ge?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,K.width,K.height,ye,K.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ie,K.width,K.height,0,K.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,K.width,K.height,ye,F,K.data):t.texImage2D(i.TEXTURE_2D,me,ie,K.width,K.height,0,ye,F,K.data)}else if(_.isDataArrayTexture)if(ge){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ie,Q.width,Q.height,Q.depth),Ve)if(_.layerUpdates.size>0){let me=mu(Q.width,Q.height,_.format,_.type);for(let je of _.layerUpdates){let rt=Q.data.subarray(je*me/Q.data.BYTES_PER_ELEMENT,(je+1)*me/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,Q.width,Q.height,1,ye,F,rt)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ye,F,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,Q.width,Q.height,Q.depth,0,ye,F,Q.data);else if(_.isData3DTexture)ge?(xe&&t.texStorage3D(i.TEXTURE_3D,lt,ie,Q.width,Q.height,Q.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ye,F,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ie,Q.width,Q.height,Q.depth,0,ye,F,Q.data);else if(_.isFramebufferTexture){if(xe)if(ge)t.texStorage2D(i.TEXTURE_2D,lt,ie,Q.width,Q.height);else{let me=Q.width,je=Q.height;for(let rt=0;rt<lt;rt++)t.texImage2D(i.TEXTURE_2D,rt,ie,me,je,0,ye,F,null),me>>=1,je>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),Q.parentNode!==me){me.appendChild(Q),u.add(_),me.onpaint=je=>{let rt=je.changedElements;for(let Ae of u)rt.includes(Ae.image)&&(Ae.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let rt=i.RGBA,Ae=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Ae,Nt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ge&&xe){let me=qe(_e[0]);t.texStorage2D(i.TEXTURE_2D,lt,ie,me.width,me.height)}for(let me=0,je=_e.length;me<je;me++)K=_e[me],ge?Ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ye,F,K):t.texImage2D(i.TEXTURE_2D,me,ie,ye,F,K);_.generateMipmaps=!1}else if(ge){if(xe){let me=qe(Q);t.texStorage2D(i.TEXTURE_2D,lt,ie,me.width,me.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,F,Q)}else t.texImage2D(i.TEXTURE_2D,0,ie,ye,F,Q);S(_)&&_.mipmapsAutoUpdate===!0&&w(ae),Me.__version=ve.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Ze(C,_,H){if(_.image.length!==6)return;let ae=oe(C,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ve=n.get(ee);if(ee.version!==ve.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);let Me=wt.getPrimaries(wt.workingColorSpace),J=_.colorSpace===_i?null:wt.getPrimaries(_.colorSpace),Q=_.colorSpace===_i||Me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ye=_.isCompressedTexture||_.image[0].isCompressedTexture,F=_.image[0]&&_.image[0].isDataTexture,ie=[];for(let Ae=0;Ae<6;Ae++)!ye&&!F?ie[Ae]=b(_.image[Ae],!0,s.maxCubemapSize):ie[Ae]=F?_.image[Ae].image:_.image[Ae],ie[Ae]=Ee(_,ie[Ae]);let K=ie[0],_e=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),xe=T(_.internalFormat,_e,ge,_.normalized,_.colorSpace),Ve=_.isVideoTexture!==!0,lt=ve.__version===void 0||ae===!0,me=ee.dataReady,je=y(_,K);Ie(i.TEXTURE_CUBE_MAP,_);let rt;if(_.isDepthTexture){if(xe=v(_.format===qn,_.type),lt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,K.width,K.height,0,_e,ge,null)}else if(ye){Ve&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,xe,K.width,K.height);for(let Ae=0;Ae<6;Ae++){rt=ie[Ae].mipmaps;for(let Nt=0;Nt<rt.length;Nt++){let li=rt[Nt];_.format!==pt?_e!==null?Ve?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt,0,0,li.width,li.height,_e,li.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt,xe,li.width,li.height,0,li.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt,0,0,li.width,li.height,_e,ge,li.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt,xe,li.width,li.height,0,_e,ge,li.data)}}}else{if(rt=_.mipmaps,Ve&&lt){rt.length>0&&je++;let Ae=qe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,xe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(F){Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie[Ae].width,ie[Ae].height,_e,ge,ie[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,ie[Ae].width,ie[Ae].height,0,_e,ge,ie[Ae].data);for(let Nt=0;Nt<rt.length;Nt++){let Zn=rt[Nt].image[Ae].image;Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt+1,0,0,Zn.width,Zn.height,_e,ge,Zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt+1,xe,Zn.width,Zn.height,0,_e,ge,Zn.data)}}else{Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,_e,ge,ie[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,_e,ge,ie[Ae]);for(let Nt=0;Nt<rt.length;Nt++){let li=rt[Nt];Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt+1,0,0,_e,ge,li.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Nt+1,xe,_e,ge,li.image[Ae])}}}S(_)&&_.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ve.__version=ee.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function He(C,_,H,ae,ee,ve){let Me=r.convert(H.format,H.colorSpace),J=r.convert(H.type),Q=T(H.internalFormat,Me,J,H.normalized,H.colorSpace),ye=n.get(_),F=n.get(H);if(F.__renderTarget=_,!ye.__hasExternalTextures){let ie=Math.max(1,_.width>>ve),K=Math.max(1,_.height>>ve);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ve,Q,ie,K,_.depth,0,Me,J,null):t.texImage2D(ee,ve,Q,ie,K,0,Me,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,F.__webglTexture,0,tt(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,F.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,_,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let ae=_.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,ve=v(_.stencilBuffer,ee),Me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(_),ve,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(_),ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{let ae=_.textures;for(let ee=0;ee<ae.length;ee++){let ve=ae[ee],Me=r.convert(ve.format,ve.colorSpace),J=r.convert(ve.type),Q=T(ve.internalFormat,Me,J,ve.normalized,ve.colorSpace);ue(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(_),Q,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(_),Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(C,_,H){let ae=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(_.depthTexture);ee.__renderTarget=_;let ve=ae?_.depthTexture.image[0]:_.depthTexture.image;(!ee.__webglTexture||ve.width!==_.width||ve.height!==_.height)&&(ve.width=_.width,ve.height=_.height,_.depthTexture.needsUpdate=!0),ae?se(_.depthTexture,0):B(_.depthTexture,0);let Me=ee.__webglTexture,J=tt(_),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ye=_.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===kn)ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,Q,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,Q,Me,0);else if(_.depthTexture.format===qn)ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,Q,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(C){let _=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ae){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=ae}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)_t(_.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?_t(_.__webglFramebuffer[0],C,0):_t(_.__webglFramebuffer,C,0);else if(H){_.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ae]),_.__webglDepthbuffer[ae]===void 0)_.__webglDepthbuffer[ae]=i.createRenderbuffer(),ot(_.__webglDepthbuffer[ae],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=_.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ot(_.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,_,H){let ae=n.get(C);_!==void 0&&He(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&qt(C)}function We(C){let _=C.texture,H=n.get(C),ae=n.get(_);C.addEventListener("dispose",L),R(C);let ee=C.textures,ve=C.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=_.version,a.memory.textures++),ve){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let Q=0;Q<_.mipmaps.length;Q++)H.__webglFramebuffer[J][Q]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Me)for(let J=0,Q=ee.length;J<Q;J++){let ye=n.get(ee[J]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Q=ee[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let ye=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),ie=T(Q.internalFormat,ye,F,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)He(H.__webglFramebuffer[J][Q],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else He(H.__webglFramebuffer[J],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(_)?w(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let J=0,Q=ee.length;J<Q;J++){let ye=ee[J],F=n.get(ye),ie=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,F.__webglTexture),Ie(ie,ye),He(H.__webglFramebuffer,C,ye,i.COLOR_ATTACHMENT0+J,ie,0),S(ye)&&w(ie)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),Ie(J,_),_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)He(H.__webglFramebuffer[Q],C,_,i.COLOR_ATTACHMENT0,J,Q);else He(H.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,J,0);S(_)?w(J):_.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&qt(C)}function U(C){let _=C.textures;for(let H=0,ae=_.length;H<ae;H++){let ee=_[H];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let ve=E(C),Me=n.get(ee).__webglTexture;t.bindTexture(ve,Me),w(ve),t.unbindTexture()}}}let vt=[];function xt(C){if(C.samples>0){if(ue(C)===!1){let _=C.textures,H=C.width,ae=C.height,ee=i.COLOR_BUFFER_BIT,ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),J=_.length>1;if(J)for(let ye=0;ye<_.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<_.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let F=n.get(_[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,ee,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&vt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ye=0;ye<_.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let F=n.get(_[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function tt(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function De(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Ee(C,_){let H=C.colorSpace,ae=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ar&&H!==_i&&(wt.getTransfer(H)===It?(ae!==pt||ee!==di)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",H)),_}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=le,this.setTexture2D=B,this.setTexture2DArray=re,this.setTexture3D=de,this.setTextureCube=se,this.rebindTextures=Qe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=ue,this.dispose=k}function uw(i,e){function t(n,s=_i){let r,a=wt.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===ft)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===nu)return i.RGB;if(n===pt)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Ls)return i.RED;if(n===Mr)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===wa||n===Sa||n===Ta||n===Ea)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===vl||n===xl||n===Aa||n===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===bl||n===Ml||n===wl||n===Sl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Dl||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Fl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===zl||n===Ca||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function mw(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,uu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,S,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),S=b.envMap,w=b.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(pw.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gw(i,e,t,n){let s={},r={};function a(b,S){let w=S.program;n.uniformBlockBinding(b,w,s[b.id])}function o(b,S){let w=s[b.id];w===void 0&&(p(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(b,E);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let S=i.createBuffer(),w=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],w=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,v=w.length;T<v;T++){let y=w[T];if(Array.isArray(y))for(let R=0,P=y.length;R<P;R++)h(y[R],T,R,E);else h(y,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,w,E){if(d(b,S,w,E)===!0){let T=b.__offset,v=b.value;if(Array.isArray(v)){let y=0;for(let R=0;R<v.length;R++){let P=v[R],A=x(P,!0);u(P,b.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function u(b,S,w){typeof b=="number"||typeof b=="boolean"?S[w]=b:b.isMatrix3?(S[w]=b.elements[0],S[w+1]=b.elements[1],S[w+2]=b.elements[2],S[w+3]=0,S[w+4]=b.elements[3],S[w+5]=b.elements[4],S[w+6]=b.elements[5],S[w+7]=0,S[w+8]=b.elements[6],S[w+9]=b.elements[7],S[w+10]=b.elements[8],S[w+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-w),w):b.toArray(S,w)}function d(b,S,w,E){let T=b.value,v=S+"_"+w;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let y=E[v],R=!1;for(let P=0;P<T.length;P++)f(T[P],y,P)===!0&&(R=!0);return R}return f(T,E,v)}function f(b,S,w){if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:ArrayBuffer.isView(b)?S[w]=b.slice():S[w]=b.clone(),!0;{let E=S[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return S[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let S=b.uniforms,w=0,E=16;for(let v=0,y=S.length;v<y;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let P=0,A=R.length;P<A;P++){let L=R[P],N=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(S[v])||Array.isArray(L.value),k=w;for(let O=0,j=N.length;O<j;O++){let G=N[O],W=x(G,D),Z=w%E,le=Z%W.boundary,ce=Z+le;w+=le,ce!==0&&E-ce<W.storage&&(w+=E-ce),O===0&&(k=w),w+=W.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((w-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let T=w%E;return T>0&&(w+=E-T),b.__size=w,b.__cache={},this}function x(b,S){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(b){let S=b.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}function xw(){return Sn===null&&(Sn=new $t(vw,16,16,Zi,ze),Sn.name="DFG_LUT",Sn.minFilter=nt,Sn.magFilter=nt,Sn.wrapS=Ft,Sn.wrapT=Ft,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Fx,Ux,Ox,zx,Bx,kx,Vx,Gx,Hx,Wx,qx,Xx,Yx,jx,$x,Zx,Kx,Jx,Qx,ey,ty,iy,ny,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,vy,xy,yy,_y,by,My,wy,Sy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Dy,Ly,Ny,Fy,Uy,Oy,zy,By,ky,Vy,Gy,Hy,Wy,qy,Xy,Yy,jy,$y,Zy,Ky,Jy,Qy,e_,t_,i_,n_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,v_,x_,y_,__,b_,M_,w_,S_,T_,E_,A_,C_,R_,P_,I_,D_,L_,N_,F_,U_,O_,z_,B_,k_,V_,G_,H_,W_,q_,X_,Y_,j_,$_,Z_,K_,J_,Q_,eb,tb,ib,nb,sb,rb,ab,ob,lb,cb,hb,ub,db,fb,ht,Ce,Tn,Vl,pb,nm,La,Fp,_b,bb,sm,rm,Mb,wb,Sb,Tr,Fb,am,om,lm,cm,hm,um,Bp,kp,Vp,Gp,Hp,yu,_u,bu,vu,Sr,SM,TM,Xp,RM,Gl,FM,OM,BM,VM,HM,XM,wu,Su,ew,sw,rw,aw,ow,tm,Ia,xu,dw,fw,Tu,Eu,pw,dm,vw,Sn,Hl,Bt=_f(()=>{gu();gu();Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ux=`#ifdef USE_ALPHAHASH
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
#endif`,Ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jx=`#ifdef USE_IRIDESCENCE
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
#endif`,$x=`#ifdef USE_BUMPMAP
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sy=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ey=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Dy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ly=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,y_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R_=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G_=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,H_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j_=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,$_=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Z_=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,K_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,J_=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Q_=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,eb=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,tb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ib=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,nb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,sb=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,rb=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ab=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,ob=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,lb=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,cb=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,hb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,ub=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,db=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,fb=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ht={alphahash_fragment:Fx,alphahash_pars_fragment:Ux,alphamap_fragment:Ox,alphamap_pars_fragment:zx,alphatest_fragment:Bx,alphatest_pars_fragment:kx,aomap_fragment:Vx,aomap_pars_fragment:Gx,batching_pars_vertex:Hx,batching_vertex:Wx,begin_vertex:qx,beginnormal_vertex:Xx,bsdfs:Yx,iridescence_fragment:jx,bumpmap_pars_fragment:$x,clipping_planes_fragment:Zx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Jx,clipping_planes_vertex:Qx,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:iy,color_vertex:ny,common:sy,defaultnormal_vertex:ry,displacementmap_pars_vertex:ay,displacementmap_vertex:oy,emissivemap_fragment:ly,emissivemap_pars_fragment:cy,colorspace_fragment:hy,colorspace_pars_fragment:uy,envmap_fragment:dy,envmap_common_pars_fragment:fy,envmap_pars_fragment:py,envmap_pars_vertex:my,envmap_physical_pars_fragment:Ey,envmap_vertex:gy,fog_vertex:vy,fog_pars_vertex:xy,fog_fragment:yy,fog_pars_fragment:_y,gradientmap_pars_fragment:by,lightmap_pars_fragment:My,lights_lambert_fragment:wy,lights_lambert_pars_fragment:Sy,lights_pars_begin:Ty,lights_toon_fragment:Ay,lights_toon_pars_fragment:Cy,lights_phong_fragment:Ry,lights_phong_pars_fragment:Py,lights_physical_fragment:Iy,lights_physical_pars_fragment:Dy,lights_fragment_begin:Ly,lights_fragment_maps:Ny,lights_fragment_end:Fy,lightprobes_pars_fragment:Uy,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:zy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:ky,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:Hy,map_particle_pars_fragment:Wy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Xy,morphinstance_vertex:Yy,morphcolor_vertex:jy,morphnormal_vertex:$y,morphtarget_pars_vertex:Zy,morphtarget_vertex:Ky,normal_fragment_begin:Jy,normal_fragment_maps:Qy,normal_pars_fragment:e_,normal_pars_vertex:t_,normal_vertex:i_,normalmap_pars_fragment:n_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:o_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:h_,project_vertex:u_,dithering_fragment:d_,dithering_pars_fragment:f_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:v_,shadowmap_vertex:x_,shadowmask_pars_fragment:y_,skinbase_vertex:__,skinning_pars_vertex:b_,skinning_vertex:M_,skinnormal_vertex:w_,specularmap_fragment:S_,specularmap_pars_fragment:T_,tonemapping_fragment:E_,tonemapping_pars_fragment:A_,transmission_fragment:C_,transmission_pars_fragment:R_,uv_pars_fragment:P_,uv_pars_vertex:I_,uv_vertex:D_,worldpos_vertex:L_,background_vert:N_,background_frag:F_,backgroundCube_vert:U_,backgroundCube_frag:O_,cube_vert:z_,cube_frag:B_,depth_vert:k_,depth_frag:V_,distance_vert:G_,distance_frag:H_,equirect_vert:W_,equirect_frag:q_,linedashed_vert:X_,linedashed_frag:Y_,meshbasic_vert:j_,meshbasic_frag:$_,meshlambert_vert:Z_,meshlambert_frag:K_,meshmatcap_vert:J_,meshmatcap_frag:Q_,meshnormal_vert:eb,meshnormal_frag:tb,meshphong_vert:ib,meshphong_frag:nb,meshphysical_vert:sb,meshphysical_frag:rb,meshtoon_vert:ab,meshtoon_frag:ob,points_vert:lb,points_frag:cb,shadow_vert:hb,shadow_frag:ub,sprite_vert:db,sprite_frag:fb},Ce={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Tn={basic:{uniforms:Ei([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Ei([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Ei([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Ei([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Ei([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Ei([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Ei([Ce.points,Ce.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Ei([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Ei([Ce.common,Ce.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Ei([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Ei([Ce.sprite,Ce.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Ei([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Ei([Ce.lights,Ce.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Tn.physical={uniforms:Ei([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};Vl={r:0,b:0,g:0},pb=new Xe,nm=new ke;nm.set(-1,0,0,0,1,0,0,0,1);La=class extends st{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xi,blending:yi});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=nt),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fp=256,_b=3,bb=20,sm=256,rm=16,Mb=3,wb=new I,Sb=new Se,Tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mr(1,10,null),this._boxMesh=new mt(new fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Sb));let g=new mr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fp,cu(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===_r?this._setSize(e.image.length===0?Fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Up(e,!1,!1),n=Math.log2(e)-_b;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Up(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Op()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tb(),this._integrationMaterial=Eb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ab());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};Fb={[Xh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};am=new Ii,om=new Xi(1,1),lm=new la(1),cm=new na,hm=new zo,um=new oa,Bp=[],kp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),Hp=new Float32Array(4);yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iM(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MM(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vu=/(\w+)(\])?(\[|\.)?/g;Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};SM=37297,TM=0;Xp=new ke;RM={[Xh]:"Linear",[Yh]:"Reinhard",[jh]:"Cineon",[ba]:"ACESFilmic",[Zh]:"AgX",[Kh]:"Neutral",[$h]:"Custom"};Gl=new I;FM=/^[ \t]*#include +<([\w\d./]+)>/gm;OM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;BM={[_a]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};VM={[_r]:"ENVMAP_MODE_REFRACTION"};HM={[el]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};XM=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=XM++,this.code=e,this.usedTimes=0}};ew=0;sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,aw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ow=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],tm=new Xe,Ia=new I,xu=new I;dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:dw,fragmentShader:fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends dn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Tu,m={},b=t.getContextAttributes(),S=null,w=null,E=[],T=[],v=new he,y=null,R=null,P=new ui;P.viewport=new Tt;let A=new ui;A.viewport=new Tt;let L=[P,A],N=new Qo,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let B=E[Y];return B===void 0&&(B=new hr,E[Y]=B),B.getTargetRaySpace()},this.getControllerGrip=function(Y){let B=E[Y];return B===void 0&&(B=new hr,E[Y]=B),B.getGripSpace()},this.getHand=function(Y){let B=E[Y];return B===void 0&&(B=new hr,E[Y]=B),B.getHandSpace()};function V(Y){let B=T.indexOf(Y.inputSource);if(B===-1)return;let re=E[B];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||a),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<E.length;Y++){let B=T[Y];B!==null&&(T[Y]=null,E[Y].disconnect(B))}D=null,k=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,w=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,de=null,se=null;b.depth&&(se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?qn:kn,de=b.stencil?Ds:$i);let te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new st(d.textureWidth,d.textureHeight,{format:pt,type:di,depthTexture:new Xi(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new st(f.framebufferWidth,f.framebufferHeight,{format:pt,type:di,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Y){for(let B=0;B<Y.removed.length;B++){let re=Y.removed[B],de=T.indexOf(re);de>=0&&(T[de]=null,E[de].disconnect(re))}for(let B=0;B<Y.added.length;B++){let re=Y.added[B],de=T.indexOf(re);if(de===-1){for(let te=0;te<E.length;te++)if(te>=T.length){T.push(re),de=te;break}else if(T[te]===null){T[te]=re,de=te;break}if(de===-1)break}let se=E[de];se&&se.connect(re)}}function G(Y,B){B===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(B.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let B=Y.near,re=Y.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(re=g.depthFar)),N.near=A.near=P.near=B,N.far=A.far=P.far=re,(D!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,k=N.far),N.layers.mask=Y.layers.mask|6,P.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let de=Y.parent,se=N.cameras;G(N,de);for(let te=0;te<se.length;te++)G(se[te],de);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,N,de)};function W(Y,B,re){re===null?Y.matrix.copy(B.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(B.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return m[Y]};let Z=null;function le(Y,B){if(h=B.getViewerPose(c||a),p=B,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let de=!1;re.length!==N.cameras.length&&(N.cameras.length=0,de=!0);for(let pe=0;pe<re.length;pe++){let Ie=re[pe],oe=null;if(f!==null)oe=f.getViewport(Ie);else{let Oe=u.getViewSubImage(d,Ie);oe=Oe.viewport,pe===0&&(e.setRenderTargetTextures(w,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(w))}let fe=L[pe];fe===void 0&&(fe=new ui,fe.layers.enable(pe),fe.viewport=new Tt,L[pe]=fe),fe.matrix.fromArray(Ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(oe.x,oe.y,oe.width,oe.height),pe===0&&(N.matrix.copy(fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),de===!0&&N.cameras.push(fe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let pe=u.getDepthInformation(re[0]);pe&&pe.isValid&&pe.texture&&g.init(pe,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let pe=0;pe<re.length;pe++){let Ie=re[pe].camera;if(Ie){let oe=m[Ie];oe||(oe=new ca,m[Ie]=oe);let fe=u.getCameraImage(Ie);oe.sourceTexture=fe}}}}for(let re=0;re<E.length;re++){let de=T[re],se=E[re];de!==null&&se!==void 0&&se.update(de,B,c||a)}Z&&Z(Y,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let ce=new im;ce.setAnimationLoop(le),this.setAnimationLoop=function(Y){Z=Y},this.dispose=function(){}}},pw=new Xe,dm=new ke;dm.set(-1,0,0,0,1,0,0,0,1);vw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;Hl=class{constructor(e={}){let{canvas:t=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=di}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([cl,ll,Mr]),m=new Set([di,$i,br,Ds,al,ol]),b=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,A=!1,L=null,N=null,D=null,k=null;this._outputColorSpace=Ri;let V=0,O=0,j=null,G=-1,W=null,Z=new Tt,le=new Tt,ce=null,Y=new Se(0),B=0,re=t.width,de=t.height,se=1,te=null,Pe=null,pe=new Tt(0,0,re,de),Ie=new Tt(0,0,re,de),oe=!1,fe=new ss,Oe=new Bo,Le=!1,Ze=!1,He=new Xe,ot=new I,_t=new Tt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function We(){return j===null?se:1}let U=n;function vt(M,z){return t.getContext(M,z)}let xt,tt,ue,De,Ee,qe,C,_,H,ae,ee,ve,Me,J,Q,ye,F,ie,K,_e,ge,xe,Ve;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){let z="webgl2";if(U=vt(z,M),U===null)throw vt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(M){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),et("WebGLRenderer: "+M.message),M}function lt(){xt=new Rb(U),xt.init(),ge=new uw(U,xt),tt=new xb(U,xt,e,ge),ue=new cw(U,xt),tt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),N=U.createFramebuffer(),D=U.createFramebuffer(),k=U.createFramebuffer(),De=new Db(U),Ee=new $M,qe=new hw(U,xt,ue,Ee,tt,ge,De),C=new Cb(P),_=new Nx(U),xe=new gb(U,_),H=new Pb(U,_,De,xe),ae=new Nb(U,H,_,xe,De),ie=new Lb(U,tt,qe),Q=new yb(Ee),ee=new jM(P,C,xt,tt,xe,Q),ve=new mw(P,Ee),Me=new KM,J=new nw(xt),F=new mb(P,C,ue,ae,p,l),ye=new lw(P,ae,tt),Ve=new gw(U,De,tt,ue),K=new vb(U,xt,De),_e=new Ib(U,xt,De),De.programs=ee.programs,P.capabilities=tt,P.extensions=xt,P.properties=Ee,P.renderLists=Me,P.shadowMap=ye,P.state=ue,P.info=De}x!==di&&(R=new Ub(x,t.width,t.height,o,s,r));let me=new Eu(P,U);this.xr=me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=xt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=xt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(M){M!==void 0&&(se=M,this.setSize(re,de,!1))},this.getSize=function(M){return M.set(re,de)},this.setSize=function(M,z,$=!0){if(me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}re=M,de=z,t.width=Math.floor(M*se),t.height=Math.floor(z*se),$===!0&&(t.style.width=M+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(re*se,de*se).floor()},this.setDrawingBufferSize=function(M,z,$){re=M,de=z,se=$,t.width=Math.floor(M*$),t.height=Math.floor(z*$),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(x===di){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Z)},this.getViewport=function(M){return M.copy(pe)},this.setViewport=function(M,z,$,q){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,z,$,q),ue.viewport(Z.copy(pe).multiplyScalar(We()).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,z,$,q){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,z,$,q),ue.scissor(le.copy(Ie).multiplyScalar(We()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(M){ue.setScissorTest(oe=M)},this.setOpaqueSort=function(M){te=M},this.setTransparentSort=function(M){Pe=M},this.getClearColor=function(M){return M.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,$=!0){let q=0;if(M){let X=!1;if(j!==null){let we=j.texture.format;X=g.has(we)}if(X){let we=j.texture.type,Ne=m.has(we),be=F.getClearColor(),Re=F.getClearAlpha(),Be=be.r,it=be.g,bt=be.b;Ne?(b[0]=Be,b[1]=it,b[2]=bt,b[3]=Re,U.clearBufferuiv(U.COLOR,0,b)):(S[0]=Be,S[1]=it,S[2]=bt,S[3]=Re,U.clearBufferiv(U.COLOR,0,S))}else q|=U.COLOR_BUFFER_BIT}z&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F.dispose(),Me.dispose(),J.dispose(),qe.dispose(),Ee.dispose(),C.dispose(),ae.dispose(),H.dispose(),xe.dispose(),Ve.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",hf),me.removeEventListener("sessionend",uf),_s.stop()};function je(M){M.preventDefault(),ou("WebGLRenderer: Context Lost."),A=!0}function rt(){ou("WebGLRenderer: Context Restored."),A=!1;let M=De.autoReset,z=ye.enabled,$=ye.autoUpdate,q=ye.needsUpdate,X=ye.type;lt(),De.autoReset=M,ye.enabled=z,ye.autoUpdate=$,ye.needsUpdate=q,ye.type=X}function Ae(M){et("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Nt(M){let z=M.target;z.removeEventListener("dispose",Nt),li(z)}function li(M){Zn(M),Ee.remove(M)}function Zn(M){let z=Ee.get(M).programs;z!==void 0&&(z.forEach(function($){ee.releaseProgram($)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,$,q,X,we){z===null&&(z=qt);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=Rv(M,z,$,q,X);ue.setMaterial(q,Ne);let Re=$.index,Be=1;if(q.wireframe===!0){if(Re=H.getWireframeAttribute($),Re===void 0)return;Be=2}let it=$.drawRange,bt=$.attributes.position,Fe=it.start*Be,Mt=(it.start+it.count)*Be;we!==null&&(Fe=Math.max(Fe,we.start*Be),Mt=Math.min(Mt,(we.start+we.count)*Be)),Re!==null?(Fe=Math.max(Fe,0),Mt=Math.min(Mt,Re.count)):bt!=null&&(Fe=Math.max(Fe,0),Mt=Math.min(Mt,bt.count));let Qt=Mt-Fe;if(Qt<0||Qt===1/0)return;xe.setup(X,q,be,$,Re);let Gt,zt=K;if(Re!==null&&(Gt=_.get(Re),zt=_e,zt.setIndex(Gt)),X.isMesh)q.wireframe===!0?(ue.setLineWidth(q.wireframeLinewidth*We()),zt.setMode(U.LINES)):zt.setMode(U.TRIANGLES);else if(X.isLine){let Mi=q.linewidth;Mi===void 0&&(Mi=1),ue.setLineWidth(Mi*We()),X.isLineSegments?zt.setMode(U.LINES):X.isLineLoop?zt.setMode(U.LINE_LOOP):zt.setMode(U.LINE_STRIP)}else X.isPoints?zt.setMode(U.POINTS):X.isSprite&&zt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))zt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Mi=X._multiDrawStarts,Ue=X._multiDrawCounts,Ci=X._multiDrawCount,Rt=Re?_.get(Re).bytesPerElement:1,bs=Ee.get(q).currentProgram.getUniforms();for(let wi=0;wi<Ci;wi++)bs.setValue(U,"_gl_DrawID",wi),zt.render(Mi[wi]/Rt,Ue[wi])}else if(X.isInstancedMesh)zt.renderInstances(Fe,Qt,X.count);else if($.isInstancedBufferGeometry){let Mi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,Mi);zt.renderInstances(Fe,Qt,Ue)}else zt.render(Fe,Qt)};function cf(M,z,$,q){L!==null&&M.isNodeMaterial&&L.setObject(q,M),Le===!0&&Q.setState(M,$,!1),M.transparent===!0&&M.side===Ni&&M.forceSinglePass===!1?(M.side=xi,M.needsUpdate=!0,Xr(M,z,q),M.side=wn,M.needsUpdate=!0,Xr(M,z,q),M.side=Ni):Xr(M,z,q)}this.compile=function(M,z,$=null){$===null&&($=M),L!==null&&L.renderStart(M,z,$),T=J.get($),T.init(z),y.push(T),$.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),M!==$&&M.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),Ze=this.localClippingEnabled,Le=Q.init(this.clippingPlanes,Ze),Le===!0&&Q.setGlobalState(this.clippingPlanes,z),L!==null&&ye.render(T.state.shadowsArray,$,z);let q=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let be=we[Ne];cf(be,$,z,X),q.add(be)}else cf(we,$,z,X),q.add(we)}),T=y.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(M,z,$=null){let q=this.compile(M,z,$);return new Promise(X=>{function we(){if(q.forEach(function(Ne){let Re=Ee.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Ne)}),q.size===0){X(M);return}setTimeout(we,10)}xt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ch=null;function Av(M){ch&&ch(M)}function hf(){_s.stop()}function uf(){_s.start()}let _s=new im;_s.setAnimationLoop(Av),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(M){ch=M,me.setAnimationLoop(M),M===null?_s.stop():_s.start()},me.addEventListener("sessionstart",hf),me.addEventListener("sessionend",uf),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(M,z);let $=me.enabled===!0&&me.isPresenting===!0,q=R!==null&&(j===null||$)&&R.begin(P,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,z,j),T=J.get(M,y.length),T.init(z),T.state.textureUnits=qe.getTextureUnits(),y.push(T),He.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Oe.setFromArrayCamera(z):fe.setFromProjectionMatrix(He,tn,z.reversedDepth),Ze=this.localClippingEnabled,Le=Q.init(this.clippingPlanes,Ze),E=Me.get(M,v.length),E.init(),v.push(E),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&hh(Ne,z,-1/0,P.sortObjects)}hh(M,z,0,P.sortObjects),E.finish(),L!==null&&L.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(te,Pe),Qe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Qe&&F.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Le===!0&&Q.beginShadows();let X=T.state.shadowsArray;if(ye.render(X,M,z),Le===!0&&Q.endShadows(),(q&&R.hasRenderPass())===!1){let Ne=E.opaque,be=E.transmissive;if(T.setupLights(),z.isArrayCamera){let Re=z.cameras;if(be.length>0)for(let Be=0,it=Re.length;Be<it;Be++){let bt=Re[Be];ff(Ne,be,M,bt)}Qe&&F.render(M);for(let Be=0,it=Re.length;Be<it;Be++){let bt=Re[Be];df(E,M,bt,bt.viewport)}}else be.length>0&&ff(Ne,be,M,z),Qe&&F.render(M),df(E,M,z)}j!==null&&O===0&&(qe.updateMultisampleRenderTarget(j),qe.updateRenderTargetMipmap(j)),q&&R.end(P),M.isScene===!0&&M.onAfterRender(P,M,z),xe.resetDefaultState(),G=-1,W=null,y.pop(),y.length>0?(T=y[y.length-1],qe.setTextureUnits(T.state.textureUnits),Le===!0&&Q.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function hh(M,z,$,q){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Ne=z.isArrayCamera?Oe:fe;if(!M.frustumCulled||M.intersectsFrustum(Ne)){q&&_t.setFromMatrixPosition(M.matrixWorld).applyMatrix4(He);let be=ae.update(M),Re=M.material;Re.visible&&E.push(M,be,Re,$,_t.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Ne=z.isArrayCamera?Oe:fe;if(!M.frustumCulled||M.intersectsFrustum(Ne)){let be=ae.update(M),Re=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),_t.copy(M.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),_t.copy(be.boundingSphere.center)),_t.applyMatrix4(M.matrixWorld).applyMatrix4(He)),Array.isArray(Re)){let Be=be.groups;for(let it=0,bt=Be.length;it<bt;it++){let Fe=Be[it],Mt=Re[Fe.materialIndex];Mt&&Mt.visible&&E.push(M,be,Mt,$,_t.z,Fe,z)}}else Re.visible&&E.push(M,be,Re,$,_t.z,null,z)}}}let we=M.children;for(let Ne=0,be=we.length;Ne<be;Ne++)hh(we[Ne],z,$,q)}function df(M,z,$,q){let{opaque:X,transmissive:we,transparent:Ne}=M;T.setupLightsView($),Le===!0&&Q.setGlobalState(P.clippingPlanes,$),q&&ue.viewport(Z.copy(q)),X.length>0&&Qa(X,z,$),we.length>0&&Qa(we,z,$),Ne.length>0&&Qa(Ne,z,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ff(M,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Fe=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new st(1,1,{generateMipmaps:!0,type:Fe?ze:di,minFilter:ji,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let we=T.state.transmissionRenderTarget[q.id],Ne=q.viewport||Z;we.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let be=P.getRenderTarget(),Re=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(we),P.getClearColor(Y),B=P.getClearAlpha(),B<1&&P.setClearColor(16777215,.5),P.clear(),Qe&&F.render($);let it=P.toneMapping;P.toneMapping=nn;let bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),Le===!0&&Q.setGlobalState(P.clippingPlanes,q),Qa(M,$,q),qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Mt=0,Qt=z.length;Mt<Qt;Mt++){let Gt=z[Mt],{object:zt,geometry:Mi,material:Ue,group:Ci}=Gt;if(Ue.side===Ni&&zt.layers.test(q.layers)){let Rt=Ue.side;Ue.side=xi,Ue.needsUpdate=!0,pf(zt,$,q,Mi,Ue,Ci),Ue.side=Rt,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we))}P.setRenderTarget(be,Re,Be),P.setClearColor(Y,B),bt!==void 0&&(q.viewport=bt),P.toneMapping=it}function Qa(M,z,$){let q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,we=M.length;X<we;X++){let Ne=M[X],{object:be,geometry:Re,group:Be}=Ne,it=Ne.material;it.allowOverride===!0&&q!==null&&(it=q),be.layers.test($.layers)&&pf(be,z,$,Re,it,Be)}}function pf(M,z,$,q,X,we){L!==null&&X.isNodeMaterial&&L.setObject(M,X),M.onBeforeRender(P,z,$,q,X,we),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(P,z,$,q,M,we),X.transparent===!0&&X.side===Ni&&X.forceSinglePass===!1?(X.side=xi,X.needsUpdate=!0,P.renderBufferDirect($,z,q,X,M,we),X.side=wn,X.needsUpdate=!0,P.renderBufferDirect($,z,q,X,M,we),X.side=Ni):P.renderBufferDirect($,z,q,X,M,we),M.onAfterRender(P,z,$,q,X,we)}function mf(M){let z=0;for(let $ of M)$.texture!==null&&z++;return z}function Xr(M,z,$){z.isScene!==!0&&(z=qt);let q=Ee.get(M),X=T.state.lights,we=T.state.shadowsArray,Ne=X.state.version,be=ee.getParameters(M,X.state,we,z,$,T.state.lightProbeGridArray),Re=ee.getProgramCacheKey(be),Be=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let it=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=C.get(M.envMap||q.environment,it),q.envMapRotation=q.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Be===void 0&&(M.addEventListener("dispose",Nt),Be=new Map,q.programs=Be,q.programVariants=new Map);let bt=Be.get(Re);if(bt!==void 0){if(q.currentProgram===bt&&q.lightsStateVersion===Ne)return vf(M,be),bt}else be.uniforms=ee.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,$,be),M.onBeforeCompile(be,P),bt=ee.acquireProgram(be,Re),Be.set(Re,bt),q.uniforms=be.uniforms;let Fe=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Fe.clippingPlanes=Q.uniform),vf(M,be),q.needsLights=Iv(M),q.lightsStateVersion=Ne,q.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.lightProbe.value=X.state.probe,Fe.sunLights.value=X.state.sun,Fe.sunLightShadows.value=X.state.sunShadow,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.sunShadowMatrix.value=X.state.sunShadowMatrix,Fe.sunShadowCascade.value=X.state.sunShadowCascade,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=mf(T.state.lightProbeGridArray),q.currentProgram=bt,q.uniformsList=null,bt}function Cv(M,z,$,q,X){let we=Ee.get(M),Ne=we.currentProgram.id+","+q+","+X,be=we.programVariants.get(Ne);return be===void 0?(be=Xr(M,z,$),we.programVariants.set(Ne,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=q,we.toneMapping=X),be}function gf(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Sr.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function vf(M,z){let $=Ee.get(M);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Rv(M,z,$,q,X){z.isScene!==!0&&(z=qt),qe.resetTextureUnits();let we=z.fog,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,be=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wt.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Be=C.get(q.envMap||Ne,Re),it=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,bt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Fe=!!$.morphAttributes.position,Mt=!!$.morphAttributes.normal,Qt=!!$.morphAttributes.color,Gt=nn;q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Gt=P.toneMapping);let zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mi=zt!==void 0?zt.length:0,Ue=Ee.get(q),Ci=T.state.lights;if(Le===!0&&(Ze===!0||M!==W)){let jt=M===W&&q.id===G;Q.setState(q,M,jt)}let Rt=!1,bs=!1;q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Ci.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Be||q.fog===!0&&Ue.fog!==we||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Q.numPlanes||Ue.numIntersection!==Q.numIntersection)||Ue.vertexAlphas!==it||Ue.vertexTangents!==bt||Ue.morphTargets!==Fe||Ue.morphNormals!==Mt||Ue.morphColors!==Qt||Ue.morphTargetsCount!==Mi||Ue.numLightProbeGrids!==mf(T.state.lightProbeGridArray)?Rt=!0:(Ue.outputColorSpace!==be||Ue.toneMapping!==Gt)&&(bs=!0):(Rt=!0,Ue.__version=q.version);let wi=Ue.currentProgram;(Rt===!0||bs===!0)&&(wi=bs===!0?Cv(q,z,X,be,Gt):Xr(q,z,X),L&&q.isNodeMaterial&&L.onUpdateProgram(q,wi,Ue));let eo=!1,Kn=!1,Ms=!1,At=wi.getUniforms(),mi=Ue.uniforms;if(ue.useProgram(wi.program)&&(eo=!0,Kn=!0,Ms=!0),q.id!==G&&(G=q.id,Kn=!0),eo||W!==M){ue.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),At.setValue(U,"projectionMatrix",M.projectionMatrix),At.setValue(U,"viewMatrix",M.matrixWorldInverse);let ci=At.map.cameraPosition;ci!==void 0&&ci.setValue(U,ot.setFromMatrixPosition(M.matrixWorld)),tt.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,Kn=!0,Ms=!0)}if(Ue.needsLights&&(Ci.state.sunShadowMap.length>0&&At.setValue(U,"sunShadowMap",Ci.state.sunShadowMap,qe),Ci.state.directionalShadowMap.length>0&&At.setValue(U,"directionalShadowMap",Ci.state.directionalShadowMap,qe),Ci.state.spotShadowMap.length>0&&At.setValue(U,"spotShadowMap",Ci.state.spotShadowMap,qe),Ci.state.pointShadowMap.length>0&&At.setValue(U,"pointShadowMap",Ci.state.pointShadowMap,qe)),X.isSkinnedMesh){At.setOptional(U,X,"bindMatrix"),At.setOptional(U,X,"bindMatrixInverse");let jt=X.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),At.setValue(U,"boneTexture",jt.boneTexture,qe))}X.isBatchedMesh&&(At.setOptional(U,X,"batchingTexture"),At.setValue(U,"batchingTexture",X._matricesTexture,qe),At.setOptional(U,X,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",X._indirectTexture,qe),At.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",X._colorsTexture,qe));let ln=$.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ie.update(X,$,wi),(Kn||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,At.setValue(U,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(mi.envMapIntensity.value=z.environmentIntensity),mi.dfgLUT!==void 0&&(mi.dfgLUT.value=xw()),Kn){if(At.setValue(U,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&Pv(mi,Ms),we&&q.fog===!0&&ve.refreshFogUniforms(mi,we),ve.refreshMaterialUniforms(mi,q,se,de,T.state.transmissionRenderTarget[M.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let jt=w,ci=0;for(let Dn of T.state.lightProbeGridArray)Dn.texture!==null&&(jt.textures[ci]=Dn.texture,jt.min[ci]=Dn.boundingBox.min,jt.max[ci]=Dn.boundingBox.max,jt.resolution[ci]=Dn.resolution,ci++);for(let Dn in jt)jt[Dn].length=ci;mi.probesSH.value=jt.textures,mi.probesMin.value=jt.min,mi.probesMax.value=jt.max,mi.probesResolution.value=jt.resolution}Sr.upload(U,gf(Ue),mi,qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Sr.upload(U,gf(Ue),mi,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(U,"center",X.center),At.setValue(U,"modelViewMatrix",X.modelViewMatrix),At.setValue(U,"normalMatrix",X.normalMatrix),At.setValue(U,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let jt=q.uniformsGroups;for(let ci=0,Dn=jt.length;ci<Dn;ci++){let yf=jt[ci];Ve.update(yf,wi),Ve.bind(yf,wi)}}return wi}function Pv(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Iv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,z,$){let q=Ee.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ee.get(M.texture).__webglTexture=z,Ee.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let $=Ee.get(M);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,$=0){j=M,V=z,O=$;let q=null,X=!1,we=!1;if(M){let be=Ee.get(M);if(be.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,be.__webglFramebuffer),Z.copy(M.viewport),le.copy(M.scissor),ce=M.scissorTest,ue.viewport(Z),ue.scissor(le),ue.setScissorTest(ce),G=-1;return}else if(be.__webglFramebuffer===void 0)qe.setupRenderTarget(M);else if(be.__hasExternalTextures)qe.rebindTextures(M,Ee.get(M.texture).__webglTexture,Ee.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let it=M.depthTexture;if(be.__boundDepthTexture!==it){if(it!==null&&Ee.has(it)&&(M.width!==it.image.width||M.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(M)}}let Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);let Be=Ee.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Be[z])?q=Be[z][$]:q=Be[z],X=!0):M.samples>0&&qe.useMultisampledRTT(M)===!1?q=Ee.get(M).__webglMultisampledFramebuffer:Array.isArray(Be)?q=Be[$]:q=Be,Z.copy(M.viewport),le.copy(M.scissor),ce=M.scissorTest}else Z.copy(pe).multiplyScalar(se).floor(),le.copy(Ie).multiplyScalar(se).floor(),ce=oe;if($!==0&&(q=N),ue.bindFramebuffer(U.FRAMEBUFFER,q)&&ue.drawBuffers(M,q),ue.viewport(Z),ue.scissor(le),ue.setScissorTest(ce),X){let be=Ee.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,$)}else if(we){let be=z;for(let Re=0;Re<M.textures.length;Re++){let Be=Ee.get(M.textures[Re]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Re,Be.__webglTexture,$,be)}}else if(M!==null&&$!==0){let be=Ee.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,$)}G=-1};function xf(M){let z=Ee.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=tt.textureFormatReadable(M.format),z.__typeReadable=tt.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,$,q,X,we,Ne,be=0){if(!(M&&M.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re){ue.bindFramebuffer(U.FRAMEBUFFER,Re);try{let Be=M.textures[be],it=Be.format,bt=Be.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be);let Fe=xf(Be);if(Fe.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-q&&$>=0&&$<=M.height-X&&U.readPixels(z,$,q,X,ge.convert(it),ge.convert(bt),we)}finally{let Be=j!==null?Ee.get(j).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(M,z,$,q,X,we,Ne,be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re)if(z>=0&&z<=M.width-q&&$>=0&&$<=M.height-X){ue.bindFramebuffer(U.FRAMEBUFFER,Re);let Be=M.textures[be],it=Be.format,bt=Be.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be);let Fe=xf(Be);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.bufferData(U.PIXEL_PACK_BUFFER,we.byteLength,U.STREAM_READ),U.readPixels(z,$,q,X,ge.convert(it),ge.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Qt=j!==null?Ee.get(j).__webglFramebuffer:null;ue.bindFramebuffer(U.FRAMEBUFFER,Qt);let Gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Cp(U,Gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,we),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Mt),U.deleteSync(Gt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,$=0){let q=Math.pow(2,-$),X=Math.floor(M.image.width*q),we=Math.floor(M.image.height*q),Ne=z!==null?z.x:0,be=z!==null?z.y:0;qe.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ne,be,X,we),ue.unbindTexture()},this.copyTextureToTexture=function(M,z,$=null,q=null,X=0,we=0){let Ne,be,Re,Be,it,bt,Fe,Mt,Qt,Gt=M.isCompressedTexture?M.mipmaps[we]:M.image;if($!==null)Ne=$.max.x-$.min.x,be=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,it=$.min.y,bt=$.isBox3?$.min.z:0;else{let At=Math.pow(2,-X);Ne=Math.floor(Gt.width*At),be=Math.floor(Gt.height*At),M.isDataArrayTexture?Re=Gt.depth:M.isData3DTexture?Re=Math.floor(Gt.depth*At):Re=1,Be=0,it=0,bt=0}q!==null?(Fe=q.x,Mt=q.y,Qt=q.z):(Fe=0,Mt=0,Qt=0);let zt=ge.convert(z.format),Mi=ge.convert(z.type),Ue;z.isData3DTexture?(qe.setTexture3D(z,0),Ue=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),Ue=U.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),Ue=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Ci=ue.getParameter(U.UNPACK_ROW_LENGTH),Rt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),bs=ue.getParameter(U.UNPACK_SKIP_PIXELS),wi=ue.getParameter(U.UNPACK_SKIP_ROWS),eo=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Gt.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gt.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),ue.pixelStorei(U.UNPACK_SKIP_ROWS,it),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,bt);let Kn=M.isDataArrayTexture||M.isData3DTexture,Ms=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let At=Ee.get(M),mi=Ee.get(z),ln=Ee.get(At.__renderTarget),jt=Ee.get(mi.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let ci=0;ci<Re;ci++)Kn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(M).__webglTexture,X,bt+ci),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(z).__webglTexture,we,Qt+ci)),U.blitFramebuffer(Be,it,Be+Ne,it+be,Fe,Mt,Fe+Ne,Mt+be,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ee.has(M)){let At=Ee.get(M),mi=Ee.get(z);ue.bindFramebuffer(U.READ_FRAMEBUFFER,D),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let ln=0;ln<Re;ln++)Kn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,X,bt+ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,X),Ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mi.__webglTexture,we,Qt+ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mi.__webglTexture,we),X!==0?U.blitFramebuffer(Be,it,Be+Ne,it+be,Fe,Mt,Fe+Ne,Mt+be,U.COLOR_BUFFER_BIT,U.NEAREST):Ms?U.copyTexSubImage3D(Ue,we,Fe,Mt,Qt+ln,Be,it,Ne,be):U.copyTexSubImage2D(Ue,we,Fe,Mt,Be,it,Ne,be);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ms?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ue,we,Fe,Mt,Qt,Ne,be,Re,zt,Mi,Gt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,we,Fe,Mt,Qt,Ne,be,Re,zt,Gt.data):U.texSubImage3D(Ue,we,Fe,Mt,Qt,Ne,be,Re,zt,Mi,Gt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,we,Fe,Mt,Ne,be,zt,Mi,Gt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,we,Fe,Mt,Gt.width,Gt.height,zt,Gt.data):U.texSubImage2D(U.TEXTURE_2D,we,Fe,Mt,Ne,be,zt,Mi,Gt);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Ci),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,bs),ue.pixelStorei(U.UNPACK_SKIP_ROWS,wi),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,eo),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Ue),ue.unbindTexture()},this.initRenderTarget=function(M){Ee.get(M).__webglFramebuffer===void 0&&qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qe.setTextureCube(M,0):M.isData3DTexture?qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qe.setTexture2DArray(M,0):qe.setTexture2D(M,0),ue.unbindTexture()},this.resetState=function(){V=0,O=0,j=null,ue.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}});Bt();function fm(){let e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=(s+.5)*2/64-1,a=(n+.5)*2/64-1,o=Math.exp(-1.7*(r*r+a*a)),l=r*o*1.65,c=a*o*1.65,h=(s+n*64)*4;e[h]=128+127*l,e[h+1]=128+127*c,e[h+2]=128+127*Math.sqrt(1-l*l-c*c),e[h+3]=255*(.76-.21*o)}let t=new $t(e,64,64);return t.magFilter=nt,t.minFilter=ji,t.generateMipmaps=!0,t.needsUpdate=!0,t}var pm=`
  uniform sampler2D grainNormals;
  vec3 shadeSplat(vec3 captured,vec2 uv){
    vec4 texel=texture(grainNormals,uv);
    vec3 n=normalize(texel.rgb*2.-1.);
    const vec3 l=vec3(-.48,.60,.64);
    vec3 h=normalize(l+vec3(0.,0.,1.));
    float nl=max(dot(n,l),0.),nv=max(n.z,.01),nh=max(dot(n,h),0.);
    float a=texel.a*texel.a,a2=a*a;
    float denom=nh*nh*(a2-1.)+1.;
    float D=a2/(3.141593*denom*denom);
    float V=.5/max(.001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
    float F=.04+.96*pow(1.-h.z,5.);
    vec3 linear=captured*captured;
    vec3 shaded=linear*(.65+.56*nl*(1.-F))+vec3(nl*D*V*F);
    return sqrt(mix(linear,shaded,.15));
  }
`;Bt();async function mm(i,e){if(e.throwIfAborted(),location.protocol!=="file:"){let n=await fetch(i,{signal:e,cache:"no-cache"});if(!n.ok)throw Error("SOG HTTP "+n.status);return n.arrayBuffer()}let t=i.split("/").pop().replace(/\.sog$/,"");return new Promise((n,s)=>{let r=document.createElement("script"),a=()=>{r.remove(),e.removeEventListener("abort",o)},o=()=>{a(),s(e.reason)};function l(c,h){if(!(c!==t||document.currentScript!==r)){a();try{if(Uint8Array.fromBase64){n(Uint8Array.fromBase64(h).buffer);return}let u=atob(h),d=new Uint8Array(u.length);for(let f=0;f<u.length;++f)d[f]=u.charCodeAt(f);n(d.buffer)}catch(u){s(u)}}}r.receive=l,window.receiveLocalSog=(c,h)=>document.currentScript?.receive?.(c,h),e.addEventListener("abort",o,{once:!0}),r.onload=r.onerror=()=>{a(),s(Error("\u8BFB\u53D6\u6A21\u578B\u5931\u8D25"))},r.src=i.replace(/\.sog$/,".local.js"),document.head.append(r)})}Bt();function gm(i,e){let t=new he,n=new he,s=new he,r=new he,a=e.portraitBrush.value,o=e.portraitPull.value,l=e.portraitHover.value,c=e.portraitScreen.value,h=i.getAttribute("aria-label"),u=!1,d=!1,f=null,p="",x=!1,g=0,m=!1,b=!1,S=[],w=null,E=!1;function T(A){let L=i.getBoundingClientRect(),N=Math.max(1,Math.min(L.width,L.height));c.set(L.width/N,L.height/N),t.set(2*(A.clientX-L.left)/L.width-1,1-2*(A.clientY-L.top)/L.height)}function v(A){if(!(!u||!A.isPrimary||f!==null&&f!==A.pointerId)){if(n.copy(t),T(A),E=A.pointerType!=="touch"&&!A.buttons,b&&(r.set(0,0),b=!1),d){r.set(0,0),x=!0}d=!0,f!==null&&Math.hypot(t.x-s.x,t.y-s.y)>.013&&(m=!0)}}function y(A){
    if(u && A.pointerType==="mouse" && (A.button!==0 || A.shiftKey || A.ctrlKey || A.metaKey || !A.isPrimary || f!==null)){
      A.stopImmediatePropagation();
      A.preventDefault();
      return;
    }
    !u||!A.isPrimary||f!==null||A.button!==0&&A.button!==2||(T(A),s.copy(t),d=!0,f=A.pointerId,m=!1,p=A.button===2?"gather":A.shiftKey?"grab":"orbit",r.set(0,0),g=0,b=!1,p!=="orbit"&&(i.setPointerCapture(A.pointerId),A.stopImmediatePropagation(),A.preventDefault()))}function R(A){if(f!==A.pointerId)return;let L=p!=="orbit",N=p;f=null,p="",b=N==="grab",A.type==="pointerup"&&(T(A),N==="gather"&&(g=.1),N==="orbit"&&!m&&t.distanceToSquared(s)<2e-4&&(w=t.clone().multiply(c).multiplyScalar(.5)),x=!0),L&&i.hasPointerCapture(A.pointerId)&&i.releasePointerCapture(A.pointerId)}function P(){let A=f,L=p==="grab"||p==="gather";f=null,p="",d=!1,x=!1,g=0,b=!1,S.length=0,w=null,E=!1,l.set(0,0,0,0),L&&A!==null&&i.hasPointerCapture(A)&&i.releasePointerCapture(A),a.set(0,0,0,0),o.set(0,0),r.set(0,0)}return i.addEventListener("pointerdown",y,!0),i.addEventListener("pointermove",v),i.addEventListener("pointerleave",()=>{E=!1,f===null&&(d=!1)}),i.addEventListener("pointerup",R,!0),i.addEventListener("pointercancel",R,!0),i.addEventListener("lostpointercapture",R),window.addEventListener("blur",P),{enable(){P(),u=!0},disable(){u=!1,P()},strokes:S,takeTap(){let A=w;return w=null,A},update(A){let L=E&&f===null,N=1-Math.exp(-24*A);if(L){let O=l.z<.01?1:N;l.x+=(t.x-l.x)*O,l.y+=(t.y-l.y)*O}l.z+=((L?1:0)-l.z)*(1-Math.exp(-9*A)),l.w+=A;let D=Math.exp(-10*Math.max(0,A));x||(p!=="grab"&&r.multiplyScalar(D),g*=D),x=!1;let k=p==="grab"||b?s:t;o.copy(r);let V=p==="gather"||g>.001?.096:.065;a.set(k.x,k.y,V,p==="gather"?-.07:g),o.lengthSq()<1e-9&&Math.abs(a.w)<1e-4&&(a.z=0)}}}Bt();var Fs=.039,Ar=128;function xm(i){let e=Math.imul(i+1,2246822507);return e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}var vm=Array.from({length:32},(i,e)=>{let t=xm(e+3271),n=e%3-1;return{omega:3.05+1.08*(t&255)/255,turn:n*2.45+(t>>>9&255)/510-.25}});function ym(i){let e=i.count,t=i.positions,n=1024,s=Math.ceil(e/n),r=new Float32Array(n*s*4),a=new Float32Array(e*3),o=new $t(r,n,s,pt,ft);o.needsUpdate=!0;let l=[],c=new Uint8Array(e),h=new Float32Array(e),u=new Uint8Array(e),d=new Float32Array(e),f=new Float32Array(3),p=new Float32Array(e*3),x=new Float32Array(Math.ceil(e/Ar)*4),g=new Xe,m=new Xe,b=new Xe,S=new ke,w=0,E=0;function T(A,L,N){g.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse).multiply(L.matrixWorld),m.setFromMatrix3(N.portraitBasis.value).setPosition(N.portraitOrigin.value).premultiply(g);let D=N.portraitScreen.value;if(b.equals(m)&&w===D.x&&E===D.y)return;b.copy(m),w=D.x,E=D.y,S.setFromMatrix4(L.matrixWorld).invert().multiply(new ke().setFromMatrix4(A.matrixWorld));let k=m.elements;for(let V=0;V<e;V+=Ar){let O=1/0,j=-1/0,G=1/0,W=-1/0;for(let le=V;le<Math.min(e,V+Ar);le++){let ce=le*16,Y=le*3,B=t[ce],re=t[ce+1],de=t[ce+2];if(i.visible&&!t[ce+15]){p[Y+2]=0;continue}let se=k[3]*B+k[7]*re+k[11]*de+k[15];if(p[Y+2]=se,se<=0)continue;let te=.5*w*(k[0]*B+k[4]*re+k[8]*de+k[12])/se,Pe=.5*E*(k[1]*B+k[5]*re+k[9]*de+k[13])/se;p[Y]=te,p[Y+1]=Pe,O=Math.min(O,te),j=Math.max(j,te),G=Math.min(G,Pe),W=Math.max(W,Pe)}let Z=V/Ar*4;x[Z]=O,x[Z+1]=j,x[Z+2]=G,x[Z+3]=W}}function v(A,L,N,D,k){T(L,N,D);let V=1/0,O=-1,j=L.position.distanceTo(N.localToWorld(D.portraitOrigin.value.clone()));for(let G=0;G<e;G++){let W=G*3,Z=G*16,le=p[W]-A.x,ce=p[W+1]-A.y,Y=p[W+2],B=le*le+ce*ce;if(Y<=0||B>.0016||!i.update&&t[Z+15]<.08)continue;let re=B+.001*Y/j-15e-6*t[Z+15];re<V&&(V=re,O=Z)}return O<0?!1:(k.set(t[O],t[O+1],t[O+2],0),!0)}function y(A,L){let[N,D,k,V]=A,O=k-N,j=V-D,G=O*O+j*j;if(G<1e-10)return;let W=Math.sqrt(G),Z=Math.min(1,W/Fs),le=S.elements,ce=g.elements;function Y(te,Pe,pe,Ie){let oe=Math.max(0,Math.min(1,((Pe-N)*O+(pe-D)*j)/G)),fe=Pe-N-O*oe,Oe=pe-D-j*oe,Le=(fe*fe+Oe*Oe)/(Fs*Fs);if(Le>=1||Ie<=0)return;let Ze=xm(te);if(!c[te]){if((Ze&255)/256>.31-.27*Le)return;if(!l.length)for(let De=0;De<3;De++)f[De]=.6*le[De+3]+.8*le[De+6];l.push(te),c[te]=1,u[te]=Ze>>>8&31,h[te]=.078*(Ze>>>13&255)/255}let He=2*Math.PI*(Ze>>>21&2047)/2048,ot=(Ze>>>12&511)/255.5-1,_t=Ie*2/Math.abs(L.projectionMatrix.elements[5])*Math.min(1,L.aspect);d[te]=1/_t;let qt=Z*(1-Le)*(1-Le),Qe=u[te]%3-1,We=.21*Math.sin(27*Pe+18*pe+Qe*2.1)+.19*Qe,U=.58+.17*ot,vt=_t*(.205*Math.cos(He)+(U*O-We*j)/W),xt=_t*(.32+.21*Math.sin(He)+(U*j+We*O)/W),tt=_t*(.32+.24*ot+.11*Qe),ue=te*3;for(let De=0;De<3;De++){let Ee=le[De]*vt+le[De+3]*xt+le[De+6]*tt;a[ue+De]+=(Ee-a[ue+De])*qt}}for(let te of l){let Pe=te*3,pe=te*4,Ie=p[Pe+2],oe=r[pe],fe=r[pe+1],Oe=r[pe+2];if(Ie<=0)continue;let Le=Ie+ce[3]*oe+ce[7]*fe+ce[11]*Oe;Le<=0||Y(te,(p[Pe]*Ie+.5*w*(ce[0]*oe+ce[4]*fe+ce[8]*Oe))/Le,(p[Pe+1]*Ie+.5*E*(ce[1]*oe+ce[5]*fe+ce[9]*Oe))/Le,Le)}let B=Math.min(N,k)-Fs,re=Math.max(N,k)+Fs,de=Math.min(D,V)-Fs,se=Math.max(D,V)+Fs;for(let te=0;te<x.length;te+=4){if(x[te]>re||x[te+1]<B||x[te+2]>se||x[te+3]<de)continue;let Pe=te/4*Ar;for(let pe=Pe;pe<Math.min(e,Pe+Ar);pe++)c[pe]||Y(pe,p[pe*3],p[pe*3+1],p[pe*3+2])}}function R(A){if(A<=0)return;let L=vm.map(({omega:O,turn:j})=>[Math.exp(-O*A),Math.cos(j*A),Math.sin(j*A)]),[N,D,k]=f;for(let O=l.length-1;O>=0;O--){let j=l[O],G=j*4,W=j*3,Z=Math.min(h[j],A);h[j]-=Z;let le=A-Z;if(le<=0)continue;let ce=u[j],{omega:Y,turn:B}=vm[ce],re=Z?Math.exp(-Y*le):L[ce][0],de=Z?Math.cos(B*le):L[ce][1],se=Z?Math.sin(B*le):L[ce][2],te=0,Pe=0;for(let Ie=0;Ie<3;Ie++){let oe=r[G+Ie],fe=a[W+Ie],Oe=fe+Y*oe,Le=(oe+Oe*le)*re,Ze=(fe-Y*Oe*le)*re;r[G+Ie]=Le,a[W+Ie]=Ze,te+=Ze*Ze,Pe+=Le*Le}V(r,G,de,se),V(a,W,de,se);let pe=r[G]*a[W]+r[G+1]*a[W+1]+r[G+2]*a[W+2]<0;r[G+3]=Math.min(1,Math.sqrt(Pe)*d[j]*8)*(pe?-1:1),Pe+te/(Y*Y)<1e-8&&(r.fill(0,G,G+4),a.fill(0,W,W+3),c[j]=0,l[O]=l[l.length-1],l.pop())}function V(O,j,G,W){let Z=O[j],le=O[j+1],ce=O[j+2],Y=(1-G)*(N*Z+D*le+k*ce);O[j]=G*Z+W*(D*ce-k*le)+N*Y,O[j+1]=G*le+W*(k*Z-N*ce)+D*Y,O[j+2]=G*ce+W*(N*le-D*Z)+k*Y}}function P(A,L,N,D,k){let V=l.length>0,O=L.length?Math.min(Math.max(A,0),1/60):0;if(V&&R(Math.max(0,A-O)),L.length){T(N,D,k);for(let j of L)y(j,N);R(O)}return!V&&!l.length?!1:(o.needsUpdate=!0,!0)}return{texture:o,offsets:r,update:P,pick:v,live:c,movingIds:l,invalidate(){w=0},get moving(){return l.length}}}Bt();function _m(i){let e=new he,t=new Dt(-1,1,1,-1,0,2),n={previous:{value:null},weight:{value:1}},s=new mt(new zi(2,2),new Zt({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
      uniform sampler2D previous;
      uniform float weight;
      void main(){gl_FragColor=vec4(texture2D(previous,coord).rgb,weight);}`}));s.frustumCulled=!1;let r=matchMedia("(prefers-reduced-motion: reduce)"),a;function o(){n.previous.value?.dispose(),n.previous.value=null}function l(){if(o(),r.matches)return;i.getDrawingBufferSize(e);let h=new dr(e.x,e.y);h.minFilter=h.magFilter=nt,i.copyFramebufferToTexture(h),n.previous.value=h,a=performance.now()}function c(){if(!n.previous.value)return!1;let h=(performance.now()-a)/460;if(h>=1)return o(),!1;n.weight.value=1-h*h*(3-2*h);let u=i.autoClear;i.autoClear=!1;try{i.render(s,t)}finally{i.autoClear=u}return!0}return{capture:l,draw:c,reset:o}}function bm(i){let e=new he,t=new I,n=new I,s,r,a=new Dt(-1,1,1,-1,0,2),o={sky:{value:null},pan:{value:new he},age:{value:0},dim:{value:0}},l=new mt(new zi(2,2),new Zt({uniforms:o,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 coord;
      void main(){ coord=uv;gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 coord;
      uniform sampler2D sky;
      uniform vec2 pan;
      uniform float age,dim;
      void main(){
        vec2 drift=.005*vec2(sin(age*.43),sin(age*.35));
        vec2 uv=coord+(drift+pan)*4.*coord*(1.-coord);
        vec3 c=texture2D(sky,uv).rgb;
        gl_FragColor=vec4(c*(1.-.56*dim),1.);
      }`}));l.frustumCulled=!1;function c(){s?.dispose(),s=o.sky.value=null}function h(u,d,f){i.getDrawingBufferSize(e);let p=performance.now();(!s||s.image.width!==e.x||s.image.height!==e.y)&&(c(),f(),s=new dr(e.x,e.y),s.minFilter=s.magFilter=nt,i.copyFramebufferToTexture(s),o.sky.value=s,t.copy(u).normalize(),r=p,!d)||(n.copy(u).normalize(),o.pan.value.set(.07*(n.x*t.z-n.z*t.x),.06*(n.y-t.y)),o.age.value=(p-r)/1e3,o.dim.value=d,i.render(l,a))}return{draw:h,reset:c}}Bt();function Mm(){let e=new Float32Array(147456),t=new $t(e,192,192,pt,ft);t.needsUpdate=!0;let n=-1/0;function s([r,a,o,l],c,h){let u=o-r,d=l-a,f=Math.hypot(u,d),p=.042;if(f<1e-6)return;let x=c.x/192,g=c.y/192,m=Math.max(0,Math.floor((Math.min(r,o)-p)/x+192/2)),b=Math.max(0,Math.floor((Math.min(a,l)-p)/g+192/2)),S=Math.min(192,Math.ceil((Math.max(r,o)+p)/x+192/2)),w=Math.min(192,Math.ceil((Math.max(a,l)+p)/g+192/2));for(let E=b;E<w;E++)for(let T=m;T<S;T++){let v=(T+.5-96)*x-r,y=(E+.5-192/2)*g-a,R=Math.max(0,Math.min(1,(v*u+y*d)/(f*f))),P=1-((v-R*u)**2+(y-R*d)**2)/(p*p);if(P<=0)continue;let A=4*(T+E*192),L=P*P*Math.min(1,f/.024);e[A+3]>L&&h-e[A]<.09||(e[A]=h,e[A+1]=u/f,e[A+2]=d/f,e[A+3]=L)}}return{texture:t,update(r,a,o){if(r.length){for(let l of r)s(l,a,o);n=o,t.needsUpdate=!0}return o-n<1.85}}}var cs=Math.random;function wm(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sm(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}var Xl;function ls(i){return Xl=String(i),Math.random=wm(Sm(Xl)),Xl}function mn(){return Xl}function Tm(){let i=Math.floor(cs()*4294967295).toString(36),e=new URL(window.location.href);return e.searchParams.set("seed",i),location.protocol!=="file:"&&history.replaceState(null,"",e),ls(i)}var Us=new URLSearchParams(location.search.slice(1)+"&seed=tiuzzd&translucency=0.84&speed=2&halo=0&autoTime=52").get("seed");ls(Us||Math.floor(cs()*4294967295).toString(36));function Au(i){return wm(Sm(String(i)))}Bt();Bt();var Em={type:"change"},Ru={type:"start"},Cm={type:"end"},Yl=new Mn,Am=new Pi,yw=Math.cos(70*Pa.DEG2RAD),ri=new I,Bi=2*Math.PI,Pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cu=1e-6,jl=class extends Ps{constructor(e,t=null){super(e,t),this.state=Pt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Ut,this._lastTargetPosition=new I,this._quat=new Ut().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new I,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new I,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bw.bind(this),this._onPointerDown=_w.bind(this),this._onPointerUp=Mw.bind(this),this._onContextMenu=Rw.bind(this),this._onMouseWheel=Tw.bind(this),this._onKeyDown=Ew.bind(this),this._onTouchStart=Aw.bind(this),this._onTouchMove=Cw.bind(this),this._onMouseDown=ww.bind(this),this._onMouseMove=Sw.bind(this),this._interceptControlDown=Pw.bind(this),this._interceptControlUp=Iw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Em),this.update(),this.state=Pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ri.copy(t).sub(this.target),ri.applyQuaternion(this._quat),this._spherical.setFromVector3(ri),this.autoRotate&&this.state===Pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Bi:n>Math.PI&&(n-=Bi),s<-Math.PI?s+=Bi:s>Math.PI&&(s-=Bi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ri.setFromSpherical(this._spherical),ri.applyQuaternion(this._quatInverse),t.copy(this.target).add(ri),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ri.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ri.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yl.origin.copy(this.object.position),Yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yl.direction))<yw?this.object.lookAt(this.target):(Am.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yl.intersectPlane(Am,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cu||this._lastTargetPosition.distanceToSquared(this.target)>Cu?(this.dispatchEvent(Em),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bi/60*this.autoRotateSpeed*e:Bi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ri.setFromMatrixColumn(t,0),ri.multiplyScalar(-e),this._panOffset.add(ri)}_panUp(e,t){this.screenSpacePanning===!0?ri.setFromMatrixColumn(t,1):(ri.setFromMatrixColumn(t,0),ri.crossVectors(this.object.up,ri)),ri.multiplyScalar(e),this._panOffset.add(ri)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ri.copy(s).sub(this.target);let r=ri.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function _w(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function bw(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Mw(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cm),this.state=Pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ww(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pt.DOLLY;break;case Di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pt.ROTATE}break;case Di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pt.PAN}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Ru)}function Sw(i){switch(this.state){case Pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tw(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pt.NONE||(i.preventDefault(),this.dispatchEvent(Ru),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Cm))}function Ew(i){this.enabled!==!1&&this._handleKeyDown(i)}function Aw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Li.ROTATE:if(this.enableRotate===!1){this.state=Pt.NONE;break}this._handleTouchStartRotate(i),this.state=Pt.TOUCH_ROTATE;break;case Li.PAN:if(this.enablePan===!1){this.state=Pt.NONE;break}this._handleTouchStartPan(i),this.state=Pt.TOUCH_PAN;break;default:this.state=Pt.NONE}break;case 2:switch(this.touches.TWO){case Li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pt.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pt.TOUCH_DOLLY_ROTATE;break;default:this.state=Pt.NONE}break;default:this.state=Pt.NONE}this.state!==Pt.NONE&&this.dispatchEvent(Ru)}function Cw(i){switch(this._trackPointer(i),this.state){case Pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pt.NONE}}function Rw(i){this.enabled!==!1&&i.preventDefault()}function Pw(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}Bt();Bt();Bt();var eC=new Dt(-1,1,1,-1,0,1),Pu=class extends Ct{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},tC=new Pu;var km=typeof requestAnimationFrame=="function",Vm=()=>typeof performance<"u"&&performance.now?performance.now():Date.now(),Vu=km?i=>requestAnimationFrame(i):i=>setTimeout(()=>i(Vm()),16),Gm=km?i=>cancelAnimationFrame(i):i=>clearTimeout(i),rn=null,hs=0,Jl=new Set,Ql=[],Gu=0,Hu=[],Iu=0,Lw=1e5,Nw=class{constructor(i,e){this.fn=i,this.scheduler=e,this.deps=new Set,this.active=!0,this.paused=!1,this.dirty=!1,this.cleanupFn=null,this.children=null,this.downstream=null,this.stale=!1,this.unschedule=null,this.pass=0,this.passRuns=0,rn&&(rn.children??=[]).push(this)}notify(){if(this.active){if(this.paused){this.dirty=!0;return}this.scheduler?this.scheduler(this):this.run()}}pause(){this.paused=!0,this.unschedule&&this.unschedule(this)&&(this.dirty=!0)}runQueued(){this.paused?this.dirty=!0:this.run()}resume(){this.paused&&(this.paused=!1,this.dirty&&(this.dirty=!1,this.run()))}run(){if(!this.active)return;this.stopChildren(),this.runCleanup(),this.cleanup();let i=rn;rn=this;try{let e=this.fn();return typeof e=="function"&&(this.cleanupFn=e),e}finally{rn=i,this.active||this.dispose()}}runCleanup(){if(!this.cleanupFn)return;let i=this.cleanupFn;this.cleanupFn=null,rc(i)}cleanup(){this.deps.forEach(i=>i.delete(this)),this.deps.clear()}stopChildren(){if(!this.children)return;let i=this.children;this.children=null,i.forEach(e=>e.stop())}dispose(){this.stopChildren(),this.runCleanup(),this.cleanup()}stop(){this.active&&(this.active=!1,this.unschedule&&this.unschedule(this),this.dispose())}};function Fw(i){rn&&rn.active&&(i.add(rn),rn.deps.add(i))}function Zu(i,e="effect threw"){typeof console<"u"&&console.error(`[guspira] ${e}:`,i)}function Hm(){hs++,Iu++;try{for(;Gu<Ql.length;){let i=Ql[Gu++];if(Jl.delete(i),!(i.downstream&&!i.stale)){if(i.pass!==Iu&&(i.pass=Iu,i.passRuns=0),++i.passRuns>Lw)throw Rm(),new Error("[guspira] reactive update never settled \u2014 an effect is very likely writing a signal it also reads. Use peek() to read without subscribing, or untrack().");try{i.notify()}catch(e){Zu(e)}}}Rm()}finally{hs--}}function Rm(){Jl.clear(),Ql.length=0,Gu=0;for(let i of Hu)i.stale=!1;Hu.length=0}function Uw(i){let e=[i];for(;e.length;){let t=e.pop();t.stale||(t.stale=!0,Hu.push(t),t.downstream.forEach(n=>{n.downstream&&!n.stale&&e.push(n)}))}}function Ow(i){if(i.size!==0){hs++;try{i.forEach(e=>{e.downstream&&Uw(e),!Jl.has(e)&&(Jl.add(e),Ql.push(e))})}finally{hs--,hs===0&&Hm()}}}function zw(i,e){return Object.is(i,e)?!0:Array.isArray(i)&&Array.isArray(e)&&i.length===e.length?i.every((t,n)=>Object.is(t,e[n])):!1}function Bw(i){let e=i,t=new Set,n=()=>(Fw(t),e);return n.set=s=>{zw(e,s)||(e=s,Ow(t))},n.update=s=>n.set(s(e)),n.peek=()=>e,n.isSignal=!0,n.target=n,{sig:n,subscribers:t}}function fi(i){return Bw(i).sig}function Wm(i=null){let e=new Set,t=null,n=!1,s=()=>{if(t=null,n)return 0;let a=[...e];e.clear();for(let o of a)try{o.runQueued()}catch(l){Zu(l)}return a.length};return{schedule:a=>{e.add(a),i&&!t&&!n&&(t=i(s))},unschedule:a=>e.delete(a),flush:s,get size(){return e.size},clear(){e.clear(),t&&t(),t=null},pause(){n=!0,t&&t(),t=null},resume(){n&&(n=!1,e.size&&s())},get paused(){return n}}}var xC=Wm(i=>{let e=Vu(i);return()=>Gm(e)}),yC=Wm(i=>{let e=!1;return queueMicrotask(()=>{e||i()}),()=>{e=!0}});function ec(i,e={}){let{scheduler:t,lazy:n=!1}=e,s=t?typeof t=="function"?t:o=>t.schedule(o):void 0,r=new Nw(i,s);t&&typeof t.unschedule=="function"&&(r.unschedule=o=>t.unschedule(o)),n||r.run();let a=()=>r.stop();return a.stop=()=>r.stop(),a.run=()=>r.run(),a.pause=()=>r.pause(),a.resume=()=>r.resume(),a}function Wu(i){hs++;try{return i()}finally{hs--,hs===0&&Hm()}}function rc(i){let e=rn;rn=null;try{return i()}finally{rn=e}}var Pm=(i,e,t)=>i+(e-i)*t;function $l(i,e=400,t=s=>s,n=Pm){let s=fi(i),r=fi(i),a=i,o=i,l=null,c=null,h=()=>{c!==null&&Gm(c),c=null,l=null},u=p=>{l===null&&(l=p);let x=Math.min(Math.max(0,p-l)/e,1);s.set(x<1?n(a,o,t(x)):o),x<1?c=Vu(u):h()},d=()=>s();d.peek=s.peek,d.isSignal=!0;let f=()=>r();return f.peek=r.peek,f.isSignal=!0,f.set=p=>d.set(p),f.update=p=>d.update(p),d.target=f,d.set=p=>{if(n===Pm&&(typeof p!="number"||!isFinite(p))){Zu(new Error(`tweened() interpolates numbers; got ${String(p)}`),"write refused");return}p!==o&&(h(),a=s.peek(),o=p,r.set(p),e===0?s.set(o):(l=Vm(),c=Vu(u)))},d.update=p=>d.set(p(r.peek())),d.reset=p=>{h(),a=p,o=p,r.set(p),s.set(p)},Object.defineProperties(d,{duration:{get:()=>e,set:p=>{e=Math.max(0,p)}},easing:{get:()=>t,set:p=>{t=typeof p=="function"?p:x=>x}}}),d}var kw=i=>typeof i=="function"&&i.isSignal===!0,Ki=i=>kw(i)?i:fi(i);function Im(i){if(!isFinite(i))return 0;let e=1,t=0;for(;Math.round(i*e)/e!==i&&(e*=10,t++,!(t>10)););return t}var qm=(i,e)=>Math.max(Im(i),isFinite(e)?Im(e):0);function Oa(i,e,t=0){return parseFloat(i).toFixed(qm(e,t))}function sn(i,e,t,n){let s=isFinite(t)?t:0,r=s+Math.round((i-s)/e)*e;return Math.max(t,Math.min(n,parseFloat(r.toFixed(qm(e,s)))))}function tc(i){if(i==null||i==="")return 1;if(i==="log")return"log";let e=typeof i=="string"?parseFloat(i):Number(i);if(!Number.isFinite(e)||e<=0)throw new TypeError(`[guspira] curve must be a positive number or "log", not ${JSON.stringify(i)}`);return e}function qu(i,e,t){return i!=="log"||e!==0&&t!==0&&Math.sign(e)===Math.sign(t)}function Dm(i,e,t,n="range-slider"){if(!qu(i,e,t))throw new RangeError(`[guspira] ${n}: curve "log" needs min and max to be non-zero and the same sign (given ${e} to ${t}) \u2014 0 has no logarithm. Use a number like curve: 2 for a low-end bias on a range that includes zero.`)}function Zl(i,e,t,n=1){if(n==="log")return e*Math.pow(t/e,i);let s=n===1?i:Math.pow(Math.max(0,i),n);return e+s*(t-e)}function Vw(i,e,t,n=1){if(n==="log"){let a=t/e;return a<=0||a===1?0:Math.log(i/e)/Math.log(a)}let s=t-e;if(!s)return 0;let r=(i-e)/s;return n===1?r:Math.pow(Math.max(0,r),1/n)}var Gw=class extends HTMLElement{static formAssociated=!0;constructor(){super(),this.internals_=this.attachInternals(),this.attachShadow({mode:"open"}),this.isDragging=!1,this.currentHandle="max",this._min=0,this._max=100,this._step=1,this._curve=1,this._valMin=0,this._valMax=50,this._syncingAttribute=!1,this._listening=!1,this._dragRect=null,this._valueSet=!1,this._wasDual=!1,this._pointerId=null,this._curveChecked=!0,this._onPointerMove=i=>this.handleDragMove(i),this._onPointerUp=i=>this.handleDragEnd(i)}static get observedAttributes(){return["min","max","step","value","dual","disabled","curve"]}get template(){return`
      <style>
        :host {
          display: inline-block;
          width: 100%;
          height: var(--gui-row-height, 24px);
          user-select: none;
          touch-action: none;
          vertical-align: middle;
          --track-height: var(--gui-track-height, 4px);
          --track-color: var(--gui-track, #333);
          --fill-color: var(--gui-fill, #e0e0e0);
          --thumb-size: 8px;
          --thumb-color: var(--gui-thumb, #fff);
          --thumb-border: 2px solid var(--gui-track, #333);
          --thumb-hover: var(--gui-thumb-hover, #f0f0f0);
          cursor: pointer;
          border-radius: var(--gui-radius, 4px);
        }

        :host([disabled]) {
          opacity: 0.5;
          pointer-events: none;
        }

        :host(:focus-visible) {
          outline: 2px solid var(--gui-focus, #888);
          outline-offset: 2px;
        }

        .container:hover {
          --thumb-size: 16px;
        }

        .container {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
        }

        .track {
          position: absolute;
          width: 100%;
          height: var(--track-height);
          background-color: var(--track-color);
          border-radius: 4px;
        }

        /* Dragging must not lag behind the pointer, so the eased transitions that make
           programmatic changes look smooth are switched off for the duration. */
        .container.immediate .thumb,
        .container.immediate .fill {
          transition: none;
        }

        .fill {
          position: absolute;
          height: var(--track-height);
          background-color: var(--fill-color);
          border-radius: 4px;
          pointer-events: none;
          transition: width .1s ease-in, left .1s ease-in;
        }

        .thumb {
          position: absolute;
          width: var(--thumb-size);
          height: var(--thumb-size);
          background-color: var(--thumb-color);
          border: var(--thumb-border);
          border-radius: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0.5px 1.5px rgba(0, 0, 0, 0.2);
          transition: left .1s ease-in, transform .1s ease-in, width .1s ease-in, height .1s ease-in;
          z-index: 2;
          box-sizing: border-box;
        }

        .thumb:hover {
          background-color: var(--thumb-hover);
          transform: translateX(-50%) scale(1.1);
        }

        .thumb:active {
          transform: translateX(-50%) scale(0.95);
        }

        :host(:not([dual])) .thumb-min {
          display: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .thumb, .fill { transition: none; }
        }
      </style>

      <div class="container" id="container">
        <div class="track"></div>
        <div class="fill" id="fill"></div>
        <div class="thumb thumb-min" id="thumbMin"></div>
        <div class="thumb thumb-max" id="thumbMax"></div>
      </div>
    `}connectedCallback(){this.elements||(this.shadowRoot.innerHTML=this.template,this.elements={container:this.shadowRoot.getElementById("container"),fill:this.shadowRoot.getElementById("fill"),thumbMin:this.shadowRoot.getElementById("thumbMin"),thumbMax:this.shadowRoot.getElementById("thumbMax")}),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0"),this.hasAttribute("role")||this.setAttribute("role","slider"),this._checkCurveSoon(),this.updateUI(),this.addEventListeners()}disconnectedCallback(){this._stopTracking(),this.isDragging=!1,this._dragRect=null,this.elements&&this.elements.container.classList.remove("immediate")}_stopTracking(){window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("pointercancel",this._onPointerUp),this._pointerId=null}_track(){return qu(this._curve,this._min,this._max)?this._curve:1}_checkCurveSoon(){this._curveChecked&&(this._curveChecked=!1,queueMicrotask(()=>{this._curveChecked=!0,this.isConnected&&!qu(this._curve,this._min,this._max)&&console.warn(`[guspira] range-slider: curve "log" needs min and max to be non-zero and the same sign (given ${this._min} to ${this._max}) \u2014 using a linear track instead`)}))}_setStep(i){let e=parseFloat(i);Number.isFinite(e)&&e>0&&(this._step=e)}_defaultValue(){this._valueSet||(this.hasAttribute("dual")?(this._valMin=this._min,this._valMax=this._max):this._valMax=sn((this._min+this._max)/2,this._step,this._min,this._max))}attributeChangedCallback(i,e,t){if(!(e===t||this._syncingAttribute)){switch(i){case"min":this._min=parseFloat(t),this._checkCurveSoon();break;case"max":this._max=parseFloat(t),this._checkCurveSoon();break;case"step":this._setStep(t);break;case"curve":this._curve=tc(t),this._checkCurveSoon();break;case"value":if(t===null)break;if(this._valueSet=!0,t.includes(",")){let n=t.split(",");this._valMin=parseFloat(n[0]),this._valMax=parseFloat(n[1])}else this._valMax=parseFloat(t),this.hasAttribute("dual")||(this._valMin=this._min);break}this.updateUI()}}addEventListeners(){this._listening||(this._listening=!0,this.elements.container.addEventListener("pointerdown",i=>this.handleDragStart(i)),this.addEventListener("keydown",i=>this.handleKeyDown(i)))}handleDragStart(i){if(this.hasAttribute("disabled")||i.button!==0)return;this.elements.container.classList.add("immediate"),this.isDragging=!0,this._pointerId=i.pointerId,window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("pointercancel",this._onPointerUp),this.focus({preventScroll:!0}),this._dragRect=this.getBoundingClientRect(),this.elements.thumbMin.style.zIndex=2,this.elements.thumbMax.style.zIndex=2;let e=this._dragRect,t=i.clientX-e.left,n=Math.max(0,Math.min(1,t/e.width)),s=this.percentageToValue(n);if(this.hasAttribute("dual")){let r=Math.abs(s-this._valMin),a=Math.abs(s-this._valMax);this._valMin===this._valMax?this._valMin===this._max?this.currentHandle="min":this._valMin===this._min?this.currentHandle="max":this.currentHandle=s<this._valMin?"min":"max":this.currentHandle=r<a?"min":"max";let o=this.currentHandle==="min"?this.elements.thumbMin:this.elements.thumbMax;o.style.zIndex=3}else this.currentHandle="max";this.updateValueFromPointer(i)}handleDragMove(i){!this.isDragging||i.pointerId!==this._pointerId||this.updateValueFromPointer(i)}handleDragEnd(i){!this.isDragging||i&&i.pointerId!==this._pointerId||(this._stopTracking(),this.isDragging=!1,this._dragRect=null,this.dispatchEvent(new Event("change",{bubbles:!0})),this.updateFormValue(),this.elements.container.classList.remove("immediate"))}handleKeyDown(i){if(this.hasAttribute("disabled"))return;let e=this.hasAttribute("dual"),t=this._step*10,n=0,s=null;switch(i.key){case"ArrowRight":case"ArrowUp":n=this._step;break;case"ArrowLeft":case"ArrowDown":n=-this._step;break;case"PageUp":n=t;break;case"PageDown":n=-t;break;case"Home":s=this._min;break;case"End":s=this._max;break;default:return}i.preventDefault();let r=e&&i.shiftKey?"min":"max",a=r==="min"?this._valMin:this._valMax;this.currentHandle=r,this.applyValue(s!==null?s:a+n),this.dispatchEvent(new Event("input",{bubbles:!0})),this.dispatchEvent(new Event("change",{bubbles:!0}))}updateValueFromPointer(i){let e=this._dragRect||this.getBoundingClientRect(),t=Math.max(0,Math.min(1,(i.clientX-e.left)/e.width));this.applyValue(this.percentageToValue(t)),this.dispatchEvent(new Event("input",{bubbles:!0}))}applyValue(i){this._valueSet=!0;let e=sn(i,this._step,this._min,this._max);this.currentHandle==="min"?(e>this._valMax&&(e=this._valMax),this._valMin=e):(this.hasAttribute("dual")&&e<this._valMin&&(e=this._valMin),this._valMax=e),this.updateUI()}percentageToValue(i){return Zl(i,this._min,this._max,this._track())}valueToPercentage(i){return Vw(i,this._min,this._max,this._track())*100}updateUI(){if(this._defaultValue(),!this.elements)return;let i=this.hasAttribute("dual"),e=s=>Math.max(0,Math.min(100,s)),t=e(this.valueToPercentage(i?this._valMin:this._min)),n=e(this.valueToPercentage(this._valMax));i&&(this.elements.thumbMin.style.left=`${t}%`),this.elements.thumbMax.style.left=`${n}%`,this.elements.fill.style.left=`${t}%`,this.elements.fill.style.width=`${n-t}%`,this._ariaBounds!==`${this._min}/${this._max}`&&(this._ariaBounds=`${this._min}/${this._max}`,this.setAttribute("aria-valuemin",this._min),this.setAttribute("aria-valuemax",this._max)),this.setAttribute("aria-valuenow",this._valMax),i?this.setAttribute("aria-valuetext",`${this._valMin} to ${this._valMax}`):this._wasDual&&this.removeAttribute("aria-valuetext"),this._wasDual=i,this.updateFormValue()}updateFormValue(){let i=this.hasAttribute("dual")?`${this._valMin},${this._valMax}`:`${this._valMax}`;this.internals_.setFormValue(i),this._syncingAttribute=!0,this.setAttribute("value",i),this._syncingAttribute=!1}get value(){return this.hasAttribute("dual")?[this._valMin,this._valMax]:this._valMax}set value(i){let e=this._valueSet;if(this._valueSet=!0,Array.isArray(i)){if(e&&i[0]===this._valMin&&i[1]===this._valMax)return;this._valMin=i[0],this._valMax=i[1]}else{if(e&&i===this._valMax)return;this._valMax=i}this.updateUI()}get min(){return this._min}set min(i){this._min=parseFloat(i),this._checkCurveSoon(),this.updateUI()}get max(){return this._max}set max(i){this._max=parseFloat(i),this._checkCurveSoon(),this.updateUI()}get step(){return this._step}set step(i){this._setStep(i),this.updateUI()}get curve(){return this._curve}set curve(i){this._curve=tc(i),this._checkCurveSoon(),this.updateUI()}};customElements.get("range-slider")||customElements.define("range-slider",Gw);var Fa=["--gui-series-1, #4c7c0c","--gui-series-2, #fcb300","--gui-series-3, #c74900","--gui-series-4, #850700","--gui-series-5, #284280"],Hw=137.5,Ww=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._min=0,this._max=void 0,this._over=void 0,this._below=void 0,this._samples=96,this._history=[],this._source=null,this._series=null,this._legendAt=0,this._formatValue=i=>Math.abs(i)>=100?i.toFixed(0):i.toFixed(1),this._visible=!0,this._dirty=!1,this._frame=null,this._observers=[]}static get observedAttributes(){return["min","max","over","below","samples","stacked"]}attributeChangedCallback(i,e,t){e!==t&&(i==="samples"?this._samples=Math.max(2,parseInt(t,10)||96):i!=="stacked"&&(this[`_${i}`]=t===null?void 0:parseFloat(t)),this.draw())}connectedCallback(){if(this.canvas||(this.shadowRoot.innerHTML=`
        <style>
          :host { display: block; width: 100%; }
          .plot {
            height: var(--gui-graph-height, 38px);
            background: var(--gui-field-bg, #3e3e3e);
            border: 1px solid var(--gui-border, #555);
            border-radius: var(--gui-radius, 4px);
            overflow: hidden;
          }
          canvas { display: block; width: 100%; height: 100%; }
          /* Wraps, because a panel row is narrow and four series will not sit on one line. */
          .legend {
            display: flex;
            flex-wrap: wrap;
            gap: 1px 9px;
            margin-top: 3px;
            font-size: calc(var(--gui-font-size, 13px) - 3px);
            line-height: 1.5;
            color: var(--gui-muted, #888);
          }
          .legend:empty { display: none; }
          .legend span { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
          .legend i {
            width: 7px;
            height: 7px;
            border-radius: 2px;
            flex: 0 0 auto;
          }
          .legend b {
            font-weight: 600;
            color: var(--gui-fg, #e0e0e0);
            font-variant-numeric: tabular-nums;
          }
        </style>
        <div class="plot"><canvas></canvas></div>
        <div class="legend"></div>`,this.canvas=this.shadowRoot.querySelector("canvas"),this.legendEl=this.shadowRoot.querySelector(".legend"),this.ctx=this.canvas.getContext("2d"),this._buildLegend()),typeof IntersectionObserver=="function"){let i=new IntersectionObserver(([e])=>{e.isIntersecting&&!this._visible&&(this._dirty=!0),this._visible=e.isIntersecting});i.observe(this),this._observers.push(i)}if(typeof ResizeObserver=="function"){let i=new ResizeObserver(()=>{this._dirty=!0});i.observe(this),this._observers.push(i)}this._loop()}disconnectedCallback(){this._frame!==null&&cancelAnimationFrame(this._frame),this._frame=null,this._observers.forEach(i=>i.disconnect()),this._observers.length=0}_loop(){let i=()=>{if(this._visible){let e=this._source?this._source():void 0;e!==void 0?this.push(e):this._dirty&&this.draw(),this._dirty=!1}this._frame=requestAnimationFrame(i)};this._frame=requestAnimationFrame(i)}set series(i){this._series=Array.isArray(i)&&i.length?i.slice():null,this._buildLegend()}get series(){return this._series?this._series.slice():null}set formatValue(i){typeof i=="function"&&(this._formatValue=i)}get formatValue(){return this._formatValue}_buildLegend(){this.legendEl&&(this.legendEl.textContent="",this._legendValues=null,this._series&&(this._legendValues=this._series.map((i,e)=>{let t=document.createElement("span"),n=document.createElement("i");n.style.background=this._swatch(e);let s=document.createElement("b");return t.append(n,document.createTextNode(i),s),this.legendEl.append(t),s}),this._legendAt=0))}_updateLegend(i){if(!this._legendValues||i-this._legendAt<100)return;this._legendAt=i;let e=this._history[this._history.length-1],t=Array.isArray(e)?e:[e];this._legendValues.forEach((n,s)=>{let r=t[s];n.textContent=r===void 0?"":` ${this._formatValue(r)}`})}push(i){for(this._history.push(i);this._history.length>this._samples;)this._history.shift();return this._visible&&this.draw(),this}clear(){return this._history.length=0,this.draw(),this}get history(){return this._history.slice()}get current(){let i=this._history[this._history.length-1];return i===void 0?0:Array.isArray(i)?i.reduce((e,t)=>e+t,0):i}_colour(i,e=getComputedStyle(this)){if(i>=Fa.length)return`hsl(${(i-Fa.length+1)*Hw%360} 62% 52%)`;let[t,n]=Fa[i].split(", ");return e.getPropertyValue(t).trim()||n}_swatch(i){return i<Fa.length?`var(${Fa[i]})`:this._colour(i)}draw(){if(!this.ctx)return;let i=Math.min(window.devicePixelRatio||1,2),e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=Math.round(e*i),s=Math.round(t*i);(this.canvas.width!==n||this.canvas.height!==s)&&(this.canvas.width=n,this.canvas.height=s);let r=this.ctx;if(r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,e,t),!this._history.length)return;let a=x=>Array.isArray(x)?x.reduce((g,m)=>g+m,0):x,o=this._min??0,c=(this._max??Math.max(...this._history.map(a),this._over??0,o+1))-o||1,h=x=>t-Math.max(0,Math.min(1,(x-o)/c))*t,u=e/this._samples,d=this.hasAttribute("stacked"),f=getComputedStyle(this),p=f.getPropertyValue("--gui-warn").trim()||"#c74900";if(this._updateLegend(performance.now()),d){let x=[];this._history.forEach((g,m)=>{let b=Array.isArray(g)?g:[g],S=o;b.forEach((w,E)=>{r.fillStyle=x[E]??=this._colour(E,f);let T=h(S+w);r.fillRect(m*u,T,Math.max(1,u-.5),h(S)-T),S+=w})})}else{let x=f.getPropertyValue("--gui-fill").trim()||"#e0e0e0";r.beginPath(),r.moveTo(0,t),this._history.forEach((g,m)=>r.lineTo(m*u,h(a(g)))),r.lineTo((this._history.length-1)*u,t),r.closePath(),r.globalAlpha=.22,r.fillStyle=x,r.fill(),r.globalAlpha=1,r.beginPath(),this._history.forEach((g,m)=>{let b=[m*u,h(a(g))];m?r.lineTo(...b):r.moveTo(...b)}),r.strokeStyle=this._breached(a(this._history[this._history.length-1]))?p:x,r.lineWidth=1.5,r.stroke()}for(let x of[this._over,this._below])x==null||Number.isNaN(x)||(r.strokeStyle=p,r.globalAlpha=.6,r.setLineDash([3,3]),r.beginPath(),r.moveTo(0,h(x)),r.lineTo(e,h(x)),r.stroke(),r.setLineDash([]),r.globalAlpha=1)}_breached(i){return this._over!==void 0&&!Number.isNaN(this._over)&&i>this._over||this._below!==void 0&&!Number.isNaN(this._below)&&i<this._below}get breached(){return this._breached(this.current)}set source(i){this._source=typeof i=="function"?i:null}get source(){return this._source}set samples(i){this._samples=Math.max(2,i|0)}get samples(){return this._samples}set min(i){this._min=i==null?void 0:parseFloat(i),this.draw()}get min(){return this._min}set max(i){this._max=i==null?void 0:parseFloat(i),this.draw()}get max(){return this._max}set over(i){this._over=i==null?void 0:parseFloat(i),this.draw()}get over(){return this._over}set below(i){this._below=i==null?void 0:parseFloat(i),this.draw()}get below(){return this._below}};customElements.get("stats-graph")||customElements.define("stats-graph",Ww);var Kl=i=>i<0?0:i>1?1:i,Du=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Lu=i=>i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055,ic=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i);function nc(i){return[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255]}function Xu(i){return`#${i.map(e=>Math.round(Kl(e)*255).toString(16).padStart(2,"0")).join("")}`}function Lm([i,e,t]){let n=Du(i),s=Du(e),r=Du(t),a=Math.cbrt(.4122214708*n+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*n+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*n+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*l,1.9779984951*a-2.428592205*o+.4505937099*l,.0259040371*a+.7827717662*o-.808675766*l]}function qw([i,e,t]){let n=(i+.3963377774*e+.2158037573*t)**3,s=(i-.1055613458*e-.0638541728*t)**3,r=(i-.0894841775*e-1.291485548*t)**3;return[Lu(Kl(4.0767416621*n-3.3077115913*s+.2309699292*r)),Lu(Kl(-1.2684380046*n+2.6097574011*s-.3413193965*r)),Lu(Kl(-.0041960863*n-.7034186147*s+1.707614701*r))]}function Xw(i,e,t){if(t<=0)return i;if(t>=1)return e;let n=Lm(i),s=Lm(e);return qw([n[0]+(s[0]-n[0])*t,n[1]+(s[1]-n[1])*t,n[2]+(s[2]-n[2])*t])}function Yw(i,e,t){return t<=0?i:t>=1?e:Xu(Xw(nc(i),nc(e),t))}var jw={hex:{toHex:i=>ic(i)?i:"#000000",fromHex:i=>i},rgb:{toHex:i=>Xu(i),fromHex:i=>nc(i)},rgb255:{toHex:i=>Xu(i.map(e=>e/255)),fromHex:i=>nc(i).map(e=>Math.round(e*255))}};function $w(i="hex"){if(i==null||typeof i=="string"){let e=jw[i||"hex"];if(!e)throw new TypeError(`[guspira] unknown colour format ${JSON.stringify(i)} \u2014 use "hex", "rgb", "rgb255", or a { toHex, fromHex } pair of your own`);return e}if(typeof i.toHex=="function"&&typeof i.fromHex=="function")return i;throw new TypeError("[guspira] a custom colour format needs both { toHex, fromHex } \u2014 fromHex is also handed the value it is replacing, for the components hex cannot carry")}var Cr=Math.random;function Xm(i){Cr=i}var Nu=()=>Cr(),Fu=(i,e)=>i+Cr()*(e-i),Nm=i=>i[Math.floor(Cr()*i.length)],Zw=(i=.5)=>Cr()<i;function Kw(){let i=()=>Math.floor(Cr()*256).toString(16).padStart(2,"0");return`#${i()}${i()}${i()}`}var Jw=new Set(["INPUT","SELECT","TEXTAREA"]),Qw=new Set(["Space","Enter","NumpadEnter"]),e1=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"]),t1="button, summary, a[href], [role=button], [role=tab], [role=radio]",i1="range-slider, [role=slider], [role=application], [role=radiogroup], [role=tablist]";function n1(i,e){return!i||typeof i.closest!="function"?!1:Jw.has(i.tagName)||i.isContentEditable===!0?!0:Qw.has(e)?i.closest(t1)!==null:e1.has(e)?i.closest(i1)!==null:!1}function Ku(i,e,t={}){let{ctrl:n=!1,shift:s=!1,alt:r=!1,meta:a=!1,allowWhileTyping:o=!1,repeat:l=!1,target:c=window,preventDefault:h=!1}=t,u=d=>{d.code===i&&(d.ctrlKey!==n||d.shiftKey!==s||d.altKey!==r||d.metaKey===a&&(d.repeat&&!l||!o&&n1(d.target,i)||(h&&d.preventDefault(),e(d))))};return c.addEventListener("keydown",u),()=>c.removeEventListener("keydown",u)}var Fm='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';function s1(i,e,t,n){return`${Oa(i,t,n)}\u2013${Oa(e,t,n)}`}function bi(i){return typeof i=="function"&&console.warn("[guspira] a function was passed where options go \u2014 use { onChange: fn }"),i&&typeof i=="object"?i:{}}function Ua(...i){for(let e of i)if(e!=null)return typeof e=="function"?e:()=>e;return null}var r1=3;function Um(i,{step:e,onScrub:t,enabled:n}){let s=null,r=!1;i.classList.add("gui-scrubbable");let a=c=>{if(!(c.button!==0||!n()||document.activeElement===i)){c.preventDefault(),s={x:c.clientX,value:parseFloat(i.value)||0},r=!1;try{i.setPointerCapture(c.pointerId)}catch{}}},o=c=>{if(!s)return;if(!(c.buttons&1))return l(c);let h=c.clientX-s.x;if(!r){if(Math.abs(h)<r1)return;r=!0,document.body.classList.add("gui-scrubbing")}t(s.value+h*e()*(c.shiftKey?10:1))},l=c=>{if(s){try{i.hasPointerCapture(c.pointerId)&&i.releasePointerCapture(c.pointerId)}catch{}!r&&c.type==="pointerup"&&(i.focus(),i.select()),s=null,r=!1,document.body.classList.remove("gui-scrubbing")}};return i.addEventListener("pointerdown",a),i.addEventListener("pointermove",o),i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),()=>{i.removeEventListener("pointerdown",a),i.removeEventListener("pointermove",o),i.removeEventListener("pointerup",l),i.removeEventListener("pointercancel",l),document.body.classList.remove("gui-scrubbing")}}function Uu(i,e,t){return i!==void 0?i:e!==void 0&&t!==void 0?(t-e)/200:1}var Et=i=>i.target||i,Om="button, input, select, textarea";function Yu(i){for(let e of i.querySelectorAll(`${Om}, [tabindex]`)){let t=e.closest(".gui-row.disabled, .gui-section.disabled")!==null;e.matches(Om)?t&&!e.disabled?(e.disabled=!0,e.dataset.guiOff=""):!t&&"guiOff"in e.dataset&&(e.disabled=!1,delete e.dataset.guiOff):t&&e.tabIndex>=0&&!("guiTabindex"in e.dataset)?(e.dataset.guiTabindex=e.getAttribute("tabindex"),e.tabIndex=-1):!t&&"guiTabindex"in e.dataset&&(e.setAttribute("tabindex",e.dataset.guiTabindex),delete e.dataset.guiTabindex)}}function ju(i,e){i.classList.toggle("disabled",e),e?i.setAttribute("aria-disabled","true"):i.removeAttribute("aria-disabled"),Yu(i),queueMicrotask(()=>Yu(i))}var Ou=i=>i.row.closest(".gui-row.disabled, .gui-section.disabled")!==null;function zm(i,e,t,n){if(i===void 0){let s=Math.abs(t-e);return s>0&&Number.isFinite(s)?10**Math.floor(Math.log10(s/100)):1}if(typeof i!="number"||!(i>0)||!Number.isFinite(i))throw new TypeError(`[guspira] ${n}: step must be a positive number, not ${JSON.stringify(i)} \u2014 options go after it, or leave it out for a hundredth of the range`);return i}var Bm="Click, or press Alt+R with the control focused, to randomize",a1=0,o1=0,Xn=i=>Array.isArray(i)?i[0]:i,zu=i=>Array.isArray(i)?i[1]:i,sc=class{constructor(i,e){this.gui=i,this.row=e,this.el=null,this.labelEl=null,this._randomize=null,this._stops=[],this._destroyed=!1}get randomize(){return this._randomize}set randomize(i){this._randomize=typeof i=="function"?i:null;let e=this.labelEl;e&&(e.classList.toggle("gui-randomizable",!!this._randomize),this._randomize&&!e.title?e.title=Bm:!this._randomize&&e.title===Bm&&(e.title=""))}bind(i){return this._stops.push(rc(()=>ec(i))),this}labelled(i){return this.labelEl&&(this.labelEl.id||(this.labelEl.id=`gui-label-${++o1}`),i.setAttribute("aria-labelledby",this.labelEl.id)),i}onDestroy(i){return this._stops.push(i),this}setVisible(i){return this.row.classList.toggle("gui-hidden",!i),this}setDisabled(i){return ju(this.row,!!i),this}destroy(){this._destroyed||(this._destroyed=!0,this._stops.forEach(i=>i()),this._stops.length=0,this.row.remove(),this.gui._forget(this))}};function Ym(i,e){[...i.gui._controllers].forEach(t=>{t!==i&&e.contains(t.row)&&t.destroy()})}var Bu=class extends sc{constructor(i,e,t,n){super(i,e),this.body=t,this.open=n}destroy(){this._destroyed||(Ym(this,this.body),super.destroy())}setOpen(i){return this.open.set(!!i),this}toggle(){return this.setOpen(!this.open())}},ku=class extends sc{constructor(i,e,t,n,s){super(i,e),this.panel=t,this.button=n,this.index=s}select(){return this.gui.selectTab(this.index),this}destroy(){this._destroyed||(Ym(this,this.panel),this.button.remove(),super.destroy())}},l1=class{constructor(i="Settings",e=document.body,t={}){this.options=t,this._storageKey=t.storageKey||null,this._controllers=[],this._unbinds=[],this.container=document.createElement("div"),this.container.className="gui",t.className&&this.container.classList.add(t.className);let n=document.createElement("button");n.type="button",n.className="gui-title",n.textContent=i,this.titleEl=n;let s=document.createElement("span");s.className="gui-chevron",s.innerHTML=Fm,n.append(s),this.container.append(n),this.scroller=document.createElement("div"),this.scroller.className="gui-scroller",this.container.append(this.scroller),this.rows=document.createElement("div"),this.rows.className="gui-rows",this.scroller.append(this.rows),this._current=this.rows,this._currentTab=this.rows,this._tabBar=null,this._tabs=[],this._activeTab=fi(0);let r=window.innerWidth>950;this.rowsExpanded=fi(this._readUIState("expanded",t.expanded??r)),n.addEventListener("click",()=>{this.rowsExpanded.set(!this.rowsExpanded.peek()),this._writeUIState("expanded",this.rowsExpanded.peek())}),this._stops=rc(()=>[ec(()=>{let a=this.rowsExpanded();this.rows.classList.toggle("visible",a),this.rows.inert=!a,this.container.classList.toggle("collapsed",!a),n.setAttribute("aria-expanded",String(a))}),ec(()=>this._syncTabs(this._activeTab()))]),e.append(this.container),t.visible!==!1&&this.show()}show(){return this.container.classList.add("visible"),this}hide(){return this.container.classList.remove("visible"),this}destroy(){[...this._controllers].forEach(i=>i.destroy()),this._unbinds.forEach(i=>i()),this._unbinds.length=0,this._stops.forEach(i=>i()),this._stops.length=0,this.container.remove()}_syncTabs(i=this._activeTab.peek()){this._tabs.forEach((e,t)=>{let n=t===i;e.panel.classList.toggle("active",n),e.button.classList.toggle("active",n),e.button.setAttribute("aria-selected",String(n)),e.button.tabIndex=n?0:-1})}_forget(i){let e=this._controllers.indexOf(i);e!==-1&&this._controllers.splice(e,1);let t=this._tabs.indexOf(i);if(t!==-1){this._tabs.splice(t,1),this._tabs.forEach((a,o)=>a.index=o);let s=this._activeTab.peek(),r=Math.min(t<s?s-1:s,this._tabs.length-1);this._activeTab.set(Math.max(0,r)),this._syncTabs()}let n=s=>s===i.row||i.row.contains(s);n(this._currentTab)&&(this._currentTab=this._tabs.length?this._tabs[this._tabs.length-1].panel:this.rows),n(this._current)&&(this._current=this._currentTab)}_readUIState(i,e){if(!this._storageKey)return e;try{let t=localStorage.getItem(`${this._storageKey}:ui:${i}`);return t===null?e:JSON.parse(t)}catch{return e}}_writeUIState(i,e){if(this._storageKey)try{localStorage.setItem(`${this._storageKey}:ui:${i}`,JSON.stringify(e))}catch{}}addTab(i){this._tabBar||(this._tabBar=document.createElement("div"),this._tabBar.className="gui-tabbar",this._tabBar.setAttribute("role","tablist"),this._tabBar.addEventListener("keydown",r=>{let a=this._tabs.length-1,o=this._activeTab.peek(),l=null;r.key==="ArrowRight"?l=o>=a?0:o+1:r.key==="ArrowLeft"?l=o<=0?a:o-1:r.key==="Home"?l=0:r.key==="End"&&(l=a),l!==null&&(r.preventDefault(),this.selectTab(l),this._tabs[l].button.focus())}),this.rows.append(this._tabBar));let e=this._tabs.length,t=document.createElement("div");t.className="gui-tab-panel",t.setAttribute("role","tabpanel"),this.rows.append(t);let n=document.createElement("button");n.className="gui-tab-btn",n.type="button",n.setAttribute("role","tab"),n.textContent=i,this._tabBar.append(n);let s=new ku(this,t,t,n,e);return n.onclick=()=>this.selectTab(s.index),this._tabs.push(s),this._controllers.push(s),this._currentTab=t,this._current=t,this._readUIState("tab",null)===i?this._activeTab.set(e):this._syncTabs(),s}selectTab(i){let e=this._tabs[i];return e?(this._activeTab.set(i),this._writeUIState("tab",e.button.textContent),this):this}addSection(i,e={}){let{collapsible:t=!0}=e,n=Ua(e.visibleWhen,e.visible),s=Ua(e.disabledWhen,e.disabled),r=document.createElement("div");r.className="gui-section";let a=document.createElement(t?"button":"div");t&&(a.type="button"),a.className="gui-section-title",a.textContent=i,a.id=`gui-section-${++a1}`;let o=document.createElement("div");o.className="gui-section-body",o.setAttribute("role","group"),o.setAttribute("aria-labelledby",a.id),r.append(a,o),this._currentTab.append(r),this._current=o;let l=this._tabs.find(f=>f.panel===this._currentTab),h=`section:${l?l.button.textContent:""}/${i}`,u=fi(t?this._readUIState(h,e.open??!0):!0),d=new Bu(this,r,o,u);if(t){let f=document.createElement("span");f.className="gui-chevron",f.innerHTML=Fm,a.append(f),a.classList.add("gui-collapsible"),a.addEventListener("click",()=>{d.toggle(),this._writeUIState(h,u.peek())}),d.bind(()=>{let p=u();r.classList.toggle("open",p),o.inert=!p,a.setAttribute("aria-expanded",String(p))})}else r.classList.add("open");return n&&d.bind(()=>r.classList.toggle("gui-hidden",!n())),s&&d.bind(()=>ju(r,!!s())),this._controllers.push(d),d}endSection(){return this._current=this._currentTab,this}into(i,e){let t=i instanceof Bu?i.body:i instanceof ku?i.panel:i,n=this._current,s=this._currentTab;if(this._current=t,i instanceof ku&&(this._currentTab=i.panel),i instanceof Bu){let r=this._tabs.find(a=>a.panel.contains(i.row));this._currentTab=r?r.panel:this.rows}if(!e)return this;try{return e()}finally{this._current=n,this._currentTab=s}}createRow(i,e={}){let t=document.createElement("div");t.className="gui-row";let n=new sc(this,t);if(i){let o=document.createElement("span");o.className="gui-label",o.textContent=i,e.title&&(o.title=e.title),t.append(o),n.labelEl=o}let s=Ua(e.disabledWhen,e.disabled);s&&n.bind(()=>ju(t,!!s()));let r=Ua(e.visibleWhen,e.visible);r&&n.bind(()=>t.classList.toggle("gui-hidden",!r()));let a=()=>{!n.randomize||Ou(n)||(this._beforeRandomize(),n.randomize())};return t.addEventListener("keydown",o=>{(/^[a-z]$/i.test(o.key)?o.key.toLowerCase()!=="r":o.code!=="KeyR")||!o.altKey||o.ctrlKey||o.metaKey||!n.randomize||(o.preventDefault(),a())}),n.labelEl&&n.labelEl.addEventListener("click",a),this._current.append(t),queueMicrotask(()=>{Ou(n)&&Yu(t)}),this._controllers.push(n),n}_randomizable(i,e,t){t.randomizable!==!1&&(i.randomize=e)}_beforeRandomize(){this.options.onBeforeRandomize&&this.options.onBeforeRandomize()}randomizeAll(i=0){let e=i;if(i instanceof sc){let t=this._controllers.indexOf(i);if(t===-1)return this;e=t+1}return this._beforeRandomize(),Wu(()=>{this._controllers.slice(Math.max(0,e)).forEach(t=>{!t.randomize||Ou(t)||t.randomize()})}),this}addButton(i,e,t){let n=bi(t),s=this.createRow(null,n),r=document.createElement("button");return r.className="gui-btn",r.type="button",r.textContent=i,r.onclick=e,s.row.append(r),s.el=r,s.setLabel=a=>(r.textContent=a,s),s}addRandomizeButton(i="Randomize",e=()=>{},t){let n=bi(t),s=null,r=()=>{this.randomizeAll(n.scope==="following"?s:0),e()};if(s=this.addButton(i,r,n),n.key!==null){let a=Ku(n.key||"KeyR",r,{repeat:!0});this._unbinds.push(a),s.onDestroy(a)}return s}addButtons(i,e,t){let n=bi(t),s=this.createRow(i,n),r=document.createElement("div");return r.className=i?"gui-control gui-btn-group":"gui-btn-group",s.buttons=e.map(({label:a,onClick:o,title:l})=>{let c=document.createElement("button");return c.className="gui-btn",c.type="button",c.textContent=a,l&&(c.title=l),c.onclick=o,r.append(c),c}),s.row.append(r),s.el=r,s}addCheckbox(i,e,t){let n=bi(t),s=Ki(e),r=this.createRow(i,n);this._randomizable(r,()=>{s.set(Zw()),n.onChange&&n.onChange(Et(s).peek())},n);let a=document.createElement("input");return a.type="checkbox",a.className="gui-checkbox",a.onchange=()=>{s.set(a.checked),n.onChange&&n.onChange(a.checked)},r.bind(()=>a.checked=Et(s)()),r.row.append(r.labelled(a)),r.el=a,r.signal=s,r}addSelect(i,e,t,n){let s=bi(n),r=Ki(e),a=this.createRow(i,s);this._randomizable(a,()=>{r.set(Xn(Nm(a.options))),s.onChange&&s.onChange(Et(r).peek())},s);let o=document.createElement("select");o.className="gui-select",o.onchange=()=>{let c=a.options.find(u=>String(Xn(u))===o.value),h=c===void 0?o.value:Xn(c);r.set(h),s.onChange&&s.onChange(h)};let l=new Set;return a.setOptions=c=>(a.options=c,l=new Set(c.map(h=>String(Xn(h)))),o.innerHTML="",c.forEach(h=>{let u=document.createElement("option");u.value=Xn(h),u.textContent=zu(h),o.append(u)}),o.value=String(r.peek()),a),a.setOptions(t),a.bind(()=>{let c=String(Et(r)());l.has(c)&&(o.value=c)}),a.row.append(a.labelled(o)),a.el=o,a.signal=r,a}addSlider(i,e,t,n,s,r){let a=bi(r);s=zm(s,t,n,"addSlider");let o=Ki(e),l=tc(a.curve);Dm(l,t,n,"addSlider");let c=this.createRow(i,a);this._randomizable(c,()=>{o.set(sn(Zl(Nu(),t,n,l),s,t,n)),a.onChange&&a.onChange(Et(o).peek())},a);let h=document.createElement("div");h.className="gui-slider-container";let u=document.createElement("range-slider");u.className="gui-slider",u.min=t,u.max=n,u.step=s,l!==1&&(u.curve=l),u.oninput=()=>{let p=parseFloat(u.value);o.set(p),a.onChange&&a.onChange(p)};let d=document.createElement("span");d.className="gui-slider-val",d.title="Click to type a value";let f=()=>{if(c.row.classList.contains("disabled")||d.dataset.editing)return;d.dataset.editing="1";let p=document.createElement("input");p.type="text",p.className="gui-slider-edit",p.value=Oa(Et(o).peek(),s,t),d.replaceWith(p),p.focus(),p.select();let x=!1,g=(m,b)=>{if(!x){if(x=!0,p.onblur=null,m){let S=parseFloat(p.value);if(isFinite(S)){let w=sn(S,s,t,n);o.set(w),a.onChange&&a.onChange(w)}}p.replaceWith(d),delete d.dataset.editing,b&&u.focus()}};p.onblur=()=>g(!0,!1),p.onkeydown=m=>{m.key==="Enter"?g(!0,!0):m.key==="Escape"&&g(!1,!0)}};return d.addEventListener("click",f),u.addEventListener("keydown",p=>{p.key!=="Enter"&&p.key!=="F2"||(p.preventDefault(),f())}),c.bind(()=>{let p=Et(o)();u.value=p,d.textContent=Oa(p,s,t)}),h.append(c.labelled(u),d),c.row.append(h),c.el=u,c.signal=o,c}addRangeSlider(i,e,t,n,s,r){let a=bi(r);s=zm(s,t,n,"addRangeSlider");let o=Ki(e),l=tc(a.curve);Dm(l,t,n,"addRangeSlider");let c=this.createRow(i,a);this._randomizable(c,()=>{let f=Nu(),p=Nu(),x=sn(Zl(Math.min(f,p),t,n,l),s,t,n),g=sn(Zl(Math.max(f,p),t,n,l),s,t,n);o.set([x,g]),a.onChange&&a.onChange(Et(o).peek())},a);let h=document.createElement("div");h.className="gui-slider-container";let u=document.createElement("range-slider");u.setAttribute("dual",""),u.className="gui-slider",u.min=t,u.max=n,u.step=s,l!==1&&(u.curve=l),u.oninput=()=>{let[f,p]=u.value;o.set([parseFloat(f),parseFloat(p)]),a.onChange&&a.onChange(Et(o).peek())};let d=document.createElement("span");return d.className="gui-slider-val gui-range-val",c.bind(()=>{let[f,p]=Et(o)();u.value=[f,p],d.textContent=s1(f,p,s,t)}),h.append(c.labelled(u),d),c.row.append(h),c.el=u,c.signal=o,c}addColor(i,e,t){let n=bi(t),s=Ki(e),r=$w(n.format),a=this.createRow(i,n);this._randomizable(a,()=>{s.set(r.fromHex(Kw(),Et(s).peek())),n.onChange&&n.onChange(Et(s).peek())},n);let o=document.createElement("input");return o.type="color",o.className="gui-color",o.oninput=()=>{let l=r.fromHex(o.value,Et(s).peek());s.set(l),n.onChange&&n.onChange(l)},a.bind(()=>o.value=r.toHex(Et(s)())),a.row.append(a.labelled(o)),a.el=o,a.signal=s,a}addTextInput(i,e,t){let n=bi(t),s=Ki(e),r=this.createRow(i,n),a=document.createElement("input");a.type="text",a.className="gui-input-text",n.placeholder&&(a.placeholder=n.placeholder),a.oninput=()=>{s.set(a.value),n.onChange&&n.onChange(a.value)};let o=()=>a.value=Et(s).peek()??"";return r.bind(()=>{Et(s)(),document.activeElement!==a&&o()}),a.addEventListener("blur",o),r.row.append(r.labelled(a)),r.el=a,r.signal=s,r}addNumber(i,e,t){let n=bi(t),s=Ki(e),r=this.createRow(i,n),a=document.createElement("input");a.type="number",a.className="gui-input-number",n.min!==void 0&&(a.min=n.min),n.max!==void 0&&(a.max=n.max),n.step!==void 0&&(a.step=n.step);let o=h=>{s.set(h),n.onChange&&n.onChange(h)},l=h=>n.step===void 0?Math.min(n.max??1/0,Math.max(n.min??-1/0,h)):sn(h,n.step,n.min??-1/0,n.max??1/0);a.oninput=()=>{let h=parseFloat(a.value);isFinite(h)&&o(l(h))},n.scrub!==!1&&r.onDestroy(Um(a,{step:()=>Uu(n.step,n.min,n.max),enabled:()=>!r.row.classList.contains("disabled"),onScrub:h=>o(sn(h,Uu(n.step,n.min,n.max),n.min??-1/0,n.max??1/0))}));let c=()=>a.value=Et(s).peek();return r.bind(()=>{Et(s)(),document.activeElement!==a&&c()}),a.addEventListener("blur",c),r.row.append(r.labelled(a)),r.el=a,r.signal=s,r}addVector(i,e,t){let n=bi(t),s=Ki(e),r=Et(s).peek();if(!Array.isArray(r))throw new TypeError("[guspira] addVector needs a signal holding an array \u2014 signal([0, 0, 0]) for a vec3");let a=n.axes||["x","y","z","w"].slice(0,r.length),o=(f,p)=>Array.isArray(f)?f[p]:f,l=this.createRow(i,n),c=document.createElement("div");c.className="gui-control gui-vector";let h=(f,p)=>{let x=o(n.step,f),g=o(n.min,f),m=o(n.max,f),b=x===void 0?Math.min(m??1/0,Math.max(g??-1/0,p)):sn(p,x,g??-1/0,m??1/0),S=[...Et(s).peek()];S[f]=b,s.set(S),n.onChange&&n.onChange(S)},u=a.map((f,p)=>{let x=document.createElement("input");x.type="number",x.className="gui-input-number gui-vector-axis",x.title=f,x.setAttribute("aria-label",i?`${i} ${f}`:f);let g=o(n.step,p),m=o(n.min,p),b=o(n.max,p);return g!==void 0&&(x.step=g),m!==void 0&&(x.min=m),b!==void 0&&(x.max=b),x.oninput=()=>{let S=parseFloat(x.value);isFinite(S)&&h(p,S)},n.scrub!==!1&&l.onDestroy(Um(x,{step:()=>Uu(g,m,b),enabled:()=>!l.row.classList.contains("disabled"),onScrub:S=>h(p,S)})),c.append(x),x}),d=(f,p)=>{let x=Et(s).peek(),g=o(n.step,p);f.value=g===void 0?x[p]:Oa(x[p],g,o(n.min,p))};return l.bind(()=>{Et(s)(),u.forEach((f,p)=>{document.activeElement!==f&&d(f,p)})}),u.forEach((f,p)=>f.addEventListener("blur",()=>d(f,p))),this._randomizable(l,()=>{let f=a.map((p,x)=>{let g=o(n.min,x)??-1,m=o(n.max,x)??1;return sn(Fu(g,m),o(n.step,x)??.01,g,m)});s.set(f),n.onChange&&n.onChange(f)},n),l.row.append(c),l.el=c,l.inputs=u,l.signal=s,l}addPad(i,e,t){let n=bi(t),s=Ki(e),r=Et(s).peek();if(!Array.isArray(r))throw new TypeError("[guspira] addPad needs a signal holding an [x, y] array");let a=this.createRow(i,n),o=(y,R,P)=>{let A=Array.isArray(y)?y[R]:y;return A===void 0?P:A},l=o(n.min,0,0),c=o(n.max,0,1),h=o(n.min,1,0),u=o(n.max,1,1),d=o(n.step,0,(c-l)/100),f=o(n.step,1,(u-h)/100),p=!!n.invertY,x=document.createElement("div");x.className="gui-control gui-pad",x.tabIndex=0,x.setAttribute("role","application"),x.setAttribute("aria-label",`${i||"Pad"} \u2014 arrow keys to move, shift for bigger steps`),n.height!==void 0&&x.style.setProperty("--gui-pad-height",typeof n.height=="number"?`${n.height}px`:n.height);let g=document.createElement("div");g.className="gui-pad-dot",x.append(g);let m=y=>Math.min(1,Math.max(0,y)),b=(y,R,P)=>P===R?0:(y-R)/(P-R),S=(y,R)=>{let P=[sn(y,d,l,c),sn(R,f,h,u)];s.set(P),n.onChange&&n.onChange(P)},w=y=>{let R=x.getBoundingClientRect(),P=m((y.clientX-R.left)/R.width),A=m((y.clientY-R.top)/R.height);S(l+P*(c-l),h+(p?1-A:A)*(u-h))},E=()=>!a.row.classList.contains("disabled");x.addEventListener("pointerdown",y=>{if(!(y.button!==0||!E())){try{x.setPointerCapture(y.pointerId)}catch{}x.focus({preventScroll:!0}),w(y)}}),x.addEventListener("pointermove",y=>{x.hasPointerCapture(y.pointerId)&&w(y)});let T=y=>{x.hasPointerCapture(y.pointerId)&&x.releasePointerCapture(y.pointerId)};x.addEventListener("pointerup",T),x.addEventListener("pointercancel",T);let v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};return x.addEventListener("keydown",y=>{let R=v[y.key];if(!R||!E())return;y.preventDefault();let P=y.shiftKey?10:1,[A,L]=Et(s).peek();S(A+R[0]*d*P,L+(p?-R[1]:R[1])*f*P)}),a.bind(()=>{let[y,R]=Et(s)(),P=m(b(y,l,c)),A=m(b(R,h,u));g.style.left=`${P*100}%`,g.style.top=`${(p?1-A:A)*100}%`}),this._randomizable(a,()=>S(Fu(l,c),Fu(h,u)),n),a.row.append(x),a.el=x,a.signal=s,a}addSegmented(i,e,t,n){let s=bi(n),r=Ki(e),a=this.createRow(i,s),o=document.createElement("div");o.className="gui-control gui-segmented",o.setAttribute("role","radiogroup"),i&&o.setAttribute("aria-label",i);let l=t.map(c=>{let h=document.createElement("button");return h.type="button",h.className="gui-segment",h.textContent=zu(c),h.title=String(zu(c)),h.setAttribute("role","radio"),h.onclick=()=>{Xn(c)!==Et(r).peek()&&(r.set(Xn(c)),s.onChange&&s.onChange(Et(r).peek()))},o.append(h),{button:h,value:Xn(c)}});return o.addEventListener("keydown",c=>{let h={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[c.key];if(!h||a.row.classList.contains("disabled"))return;c.preventDefault();let u=l.findIndex(p=>p.value===Et(r).peek()),d=u===-1&&h<0?0:u,f=l[(d+h+l.length)%l.length];f.value!==Et(r).peek()&&(r.set(f.value),s.onChange&&s.onChange(Et(r).peek()),f.button.focus())}),a.bind(()=>{let c=Et(r)();l.forEach(({button:h,value:u})=>{let d=u===c;h.classList.toggle("active",d),h.setAttribute("aria-checked",String(d)),h.tabIndex=d?0:-1}),!l.some(({button:h})=>h.tabIndex===0)&&l.length&&(l[0].button.tabIndex=0)}),this._randomizable(a,()=>{r.set(Xn(Nm(t))),s.onChange&&s.onChange(Et(r).peek())},s),a.row.append(o),a.el=o,a.options=t,a.signal=r,a}addTextArea(i,e,t){let n=bi(t),s=Ki(e),r=this.createRow(i,n);r.row.classList.add("gui-row-block");let a=document.createElement("div");a.className="gui-block-head",r.labelEl&&a.append(r.labelEl);let o=document.createElement("textarea");o.className="gui-textarea",o.rows=n.rows??3,n.placeholder&&(o.placeholder=n.placeholder),n.spellcheck!==void 0&&(o.spellcheck=n.spellcheck),o.oninput=()=>{s.set(o.value),n.onChange&&n.onChange(o.value)};let l=()=>o.value=Et(s).peek()??"";return r.bind(()=>{Et(s)(),document.activeElement!==o&&l()}),o.addEventListener("blur",l),r.row.append(a,r.labelled(o)),r.el=o,r.signal=s,r}addGraph(i,e,t){let n=bi(t),s=(Array.isArray(e)?e:[e]).map(Ki),r=this.createRow(i,n);r.row.classList.add("gui-row-block");let a=document.createElement("div");a.className="gui-block-head",r.labelEl&&a.append(r.labelEl);let o=document.createElement("div");o.className="gui-control gui-graph";let l=document.createElement("stats-graph");(n.stacked||s.length>1)&&l.setAttribute("stacked",""),n.min!==void 0&&(l.min=n.min),n.max!==void 0&&(l.max=n.max),n.over!==void 0&&(l.over=n.over),n.below!==void 0&&(l.below=n.below),n.samples!==void 0&&(l.samples=n.samples);let c=s.length>1?()=>s.map(p=>p.peek()):()=>s[0].peek(),h=Ua(n.pausedWhen,n.paused);if(l.source=h?()=>h()?void 0:c():c,h&&r.bind(()=>o.classList.toggle("gui-graph-paused",!!h())),l.hasAttribute("stacked")&&s.length>1){let p=n.series||s.map(x=>x.counterName).filter(Boolean);p.length===s.length&&(l.series=p)}let u=document.createElement("span");u.className="gui-monitor gui-graph-val";let d=n.format||(p=>Math.abs(p)>=100?p.toFixed(0):p.toFixed(1));l.formatValue=d;let f=setInterval(()=>{l.isConnected&&(u.textContent=d(l.current),u.classList.toggle("gui-over",l.breached))},n.interval??100);return r.onDestroy(()=>clearInterval(f)),a.append(u),o.append(l),r.row.append(a,o),r.el=l,r.signal=s[0],r.signals=s,r}addMonitor(i,e,t){let n=bi(t),s=Ki(e),r=this.createRow(i,n),a=document.createElement("span");a.className="gui-monitor";let o=n.format||(c=>String(c)),l=c=>n.over!==void 0&&c>n.over||n.below!==void 0&&c<n.below;return r.bind(()=>{let c=s();a.textContent=o(c),a.classList.toggle("gui-over",typeof c=="number"&&l(c))}),r.row.append(a),r.el=a,r.signal=s,r}addFileButton(i,e,t){let n=bi(t),s=this.addButton(i,()=>r.click(),n),r=document.createElement("input");return r.type="file",r.hidden=!0,n.accept&&(r.accept=n.accept),r.addEventListener("change",()=>{let a=r.files&&r.files[0];a&&e(a),r.value=""}),s.row.append(r),s.fileInput=r,s}addLabel(i,e={}){return this.createRow(i,e)}addText(i,e={}){let t=this.createRow(null,e),n=document.createElement("div");return n.className="gui-text",n.innerHTML=i,t.row.append(n),t.el=n,t}addSeparator(i={}){let e=this.createRow(null,i),t=document.createElement("div");return t.className="gui-separator",e.row.append(t),e.el=t,e}addElement(i,e={}){let t=this.createRow(e.label,e);return t.row.append(i),t.el=i,t}addPresets(i,e={}){let t={};if(e.builtin!==!1&&i.builtinNames().length>1){let c=i.builtinNames(),h=fi(c.includes(i.current.peek())?i.current.peek():c[0]);t.builtin=this.addSelect(e.label||"Preset",h,c,{randomizable:!1,onChange:u=>i.apply(u)}),t.builtin.bind(()=>h.set(c.includes(i.current())?i.current():c[0]))}let n=(c,h,u,d)=>{c.row.classList.add("gui-compact");let f=document.createElement("button");return f.className="gui-btn gui-btn-mini",f.type="button",f.textContent=h,f.title=u,f.onclick=d,c.row.append(f),f},s=fi("");t.saved=this.addSelect("Saved",s,[],{randomizable:!1});let r=c=>{let h=i.userNames();t.saved.setOptions(h.length?h:[["","(none saved)"]]);let u=c&&h.includes(c)?c:h[0]||"";s.set(u),t.saved.el.value=u};r(),t.load=n(t.saved,"Load","Load the selected preset",()=>{s()&&i.load(s())}),t.remove=n(t.saved,"\u2715","Delete the selected preset",()=>{s()&&(i.remove(s()),r())});let a=fi("");t.name=this.addTextInput("Name",a,{placeholder:"name this look"}),t.save=n(t.name,e.saveLabel||"Save","Save the current values",()=>{let c=a().trim();c&&(i.save(c),r(c))});let o=c=>i.importFile(c).then(()=>r(i.current.peek())).catch(h=>{console.warn("[guspira] could not import preset:",h),e.onImportError&&e.onImportError(h)}),l=document.createElement("input");return l.type="file",l.hidden=!0,l.accept="application/json,.json",l.addEventListener("change",()=>{let c=l.files&&l.files[0];c&&o(c),l.value=""}),t.files=this.addButtons(null,[{label:"Export",title:"Download the current values as JSON",onClick:()=>{let c=i.current.peek(),h=i.userNames().includes(c)?c:"preset";i.exportFile(a().trim()||h,i.snapshot())}},{label:"Import",title:"Load values from a JSON file",onClick:()=>l.click()}]),t.files.row.append(l),t.refresh=r,t}},jm=l1,$u=(i,e)=>Array.isArray(e)?Array.isArray(i)&&i.length===e.length&&i.every((t,n)=>$u(t,e[n])):Array.isArray(i)?!1:typeof e=="number"?typeof i=="number"&&(Number.isFinite(i)||!Number.isFinite(e)):ic(e)?ic(i):typeof i==typeof e;function c1(i,e){if(typeof e=="number"){let t=parseFloat(i);return isFinite(t)?t:void 0}if(typeof e=="boolean")return i==="true"||i==="1"?!0:i==="false"||i==="0"?!1:void 0;if(Array.isArray(e)){let t=i.split(",").map(n=>parseFloat(n));return t.length!==e.length||t.some(n=>!isFinite(n))?void 0:t}return i}function h1(i){try{let e=JSON.parse(localStorage.getItem(i));return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}}function u1(i,e){try{return localStorage.setItem(i,JSON.stringify(e)),!0}catch{return!1}}function $m(i,e={}){let{storageKey:t=null,exclude:n=[],url:s=!1,migrate:r=null,delay:a=250,ease:o=null}=e,l=typeof o=="number"?{duration:o}:o,c=Object.keys(i),h=c.filter(y=>!n.includes(y)),u=t?h1(t):{};if(r&&(u=r(u)||u),s&&typeof location<"u"){let y=Array.isArray(s)?s:c,R=new URLSearchParams(location.search);for(let P of y){if(!R.has(P))continue;let A=c1(R.get(P),i[P]);A!==void 0&&(u[P]=A)}}let d=(y,R,P)=>y.map((A,L)=>A+(R[L]-A)*P),f=y=>Array.isArray(y)&&y.length>0&&y.every(R=>typeof R=="number"),p=(y,R)=>{if(!l)return fi(R);let{duration:P=400,easing:A,only:L=null,skip:N=[],interpolate:D={}}=l;if(!((L?L.includes(y):!0)&&!N.includes(y)))return fi(R);let V=D[y],O=i[y];return V?$l(R,P,A,V):typeof O=="number"?$l(R,P,A):ic(O)?$l(R,P,A,Yw):f(O)?$l(R,P,A,d):fi(R)},x={};for(let y of c){let R=y in u&&$u(u[y],i[y])?u[y]:i[y];x[y]=p(y,R)}let g=(y=h)=>{let R={};for(let P of y)R[P]=x[P].target();return R},m=y=>{if(!y||typeof y!="object")return[];let R=[];return Wu(()=>{for(let[P,A]of Object.entries(y))!(P in x)||!$u(A,i[P])||(x[P].set(A),R.push(P))}),R},b=(y=c)=>{Wu(()=>y.forEach(R=>x[R].set(i[R])))},S=y=>String(x[y].target())===String(i[y]),w=null,E=()=>{},T=()=>{};if(t){E=()=>{clearTimeout(w),w=null,u1(t,g(h.filter(N=>!S(N))))};let y=()=>{clearTimeout(w),w=setTimeout(E,a)},R=!1,P=rc(()=>h.map(N=>ec(()=>{x[N].target(),R&&y()})));R=!0;let A=()=>{w!==null&&E()},L=typeof addEventListener=="function";L&&addEventListener("pagehide",A),T=()=>{clearTimeout(w),w=null,P.forEach(N=>N()),L&&removeEventListener("pagehide",A)}}let v={$defaults:i,$keys:c,$persisted:h,$snapshot:g,$apply:m,$reset:b,$flush:E,$stop:T,$ease:y=>{for(let R of c)x[R].target!==x[R]&&(x[R].duration=y)},$clear:()=>{if(clearTimeout(w),w=null,t)try{localStorage.removeItem(t)}catch{}},$toQuery:()=>{let y=new URLSearchParams;for(let R of h){if(S(R))continue;let P=x[R].target();y.set(R,Array.isArray(P)?P.join(","):String(P))}return y.toString()}};for(let[y,R]of Object.entries(v))Object.defineProperty(x,y,{value:R,enumerable:!1});return x}var _C=typeof performance<"u"&&performance.now?()=>performance.now():()=>Date.now();(function(){var i=typeof self=="object"&&self.self===self&&self||typeof global=="object"&&global.global===global&&global||this,e=function(t){if(t instanceof e)return t;if(!(this instanceof e))return new e(t);this._wrapped=t};typeof exports<"u"&&!exports.nodeType?(typeof module<"u"&&!module.nodeType&&module.exports&&(exports=module.exports=e),exports.Maf=e):i.Maf=e,e.VERSION="1.0.0",e.PI=Math.PI,e.TAU=2*e.PI,e.clamp=function(t,n,s){return Math.min(s,Math.max(n,t))},e.step=function(t,n){return n<t?0:1},e.smoothStep=function(t,n,s){var r=e.clamp((s-t)/(n-t),0,1);return r*r*(3-2*r)},e.deg2Rad=function(t){return t*Math.PI/180},e.toRadians=e.deg2Rad,e.rad2Deg=function(t){return t*180/Math.PI},e.toDegrees=e.rad2Deg,e.clamp01=function(t){return e.clamp(t,0,1)},e.mix=function(t,n,s){return s<=0?t:s>=1?n:t+s*(n-t)},e.lerp=e.mix,e.inverseMix=function(t,n,s){return(s-t)/(n-t)},e.inverseLerp=e.inverseMix,e.mixUnclamped=function(t,n,s){return t+s*(n-t)},e.lerpUnclamped=e.mixUnclamped,e.fract=function(t){return t-Math.floor(t)},e.frac=e.fract,e.isPowerOfTwo=function(t){return(t-1&t)==0},e.closestPowerOfTwo=function(t){return Math.pow(2,Math.round(Math.log(t)/Math.log(2)))},e.nextPowerOfTwo=function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.log(2)))},e.mod=function(t,n){return(t%n+n)%n},e.deltaAngle=function(t,n){var s=e.mod(n-t,360);return s>180&&(s-=360),s},e.deltaAngleDeg=e.deltaAngle,e.deltaAngleRad=function(t,n){return e.toRadians(e.deltaAngle(e.toDegrees(t),e.toDegrees(n)))},e.lerpAngle=function(t,n,s){var r=e.deltaAngle(t,n);return e.mod(t+e.lerp(0,r,s),360)},e.lerpAngleDeg=e.lerpAngle,e.lerpAngleRad=function(t,n,s){return e.toRadians(e.lerpAngleDeg(e.toDegrees(t),e.toDegrees(n),s))},e.gammaToLinearSpace=function(t){return Math.pow(t,2.2)},e.linearToGammaSpace=function(t){return Math.pow(t,1/2.2)},e.map=function(t,n,s,r,a){return t===n?s:s+(a-t)*(r-s)/(n-t)},e.scale=e.map,e.almostIdentity=function(t,n,s){if(t>n)return t;var r=2*s-n,a=2*n-3*s,o=t/n;return(r*o+a)*o*o+s},e.impulse=function(t,n){var s=t*n;return s*Math.exp(1-s)},e.cubicPulse=function(t,n,s){return s=Math.abs(s-t),s>n?0:(s/=n,1-s*s*(3-2*s))},e.expStep=function(t,n,s){return Math.exp(-n*Math.pow(t,s))},e.parabola=function(t,n){return Math.pow(4*t*(1-t),n)},e.powerCurve=function(t,n,s){var r=Math.pow(n+s,n+s)/(Math.pow(n,n)*Math.pow(s,s));return r*Math.pow(t,n)*Math.pow(1-t,s)},e.latLonToCartesian=function(t,n){n+=180,t=e.clamp(t,-85,85);var s=e.toRadians(90-t),r=e.toRadians(180-n),a=Math.sin(s)*Math.cos(r),o=Math.cos(s),l=Math.sin(s)*Math.sin(r);return{x:a,y:o,z:l}},e.cartesianToLatLon=function(t,n,s){var r=Math.sqrt(t*t+n*n+s*s),a=90-e.toDegrees(Math.acos(n/r)),o=-e.toDegrees(Math.atan2(s,t));return{lat:a,lon:o}},e.randomInRange=function(t,n){return t+Math.random()*(n-t)},e.intRandomInRange=(t,n)=>Math.floor(e.randomInRange(t,n)),e.randomElement=function(t){return t[e.intRandomInRange(0,t.length)]},e.norm=function(t,n,s){return(t-n)/(s-n)},e.hash=function(t){return e.fract((1+Math.cos(t))*415.92653)},e.noise2d=function(t,n){var s=e.hash(t*37),r=e.hash(n*57);return e.fract(s+r)},e.smoothMin=function(t,n,s){var r=Math.exp(-s*t)+Math.exp(-s*n);return-Math.log(r)/s},e.smoothMax=function(t,n,s){return Math.log(Math.exp(s*t)+Math.exp(s*n))/s},e.almost=function(t,n){return Math.abs(t-n)<1e-4}})();var ac=window.Maf;var d1=["Fold","Shatter","Melt","Tangle","Moss","Orrery","Hollow","Tesseract","Membrane","Caustic","Rust","Feather","Labyrinth","Tension","Mirage","Spore","Kelp","Pendulum","Erosion","Cocoon","Bolt","Echo","Magma","Nest","Veil","Anamorph","Burrow","Hive","Portal","Dissolve"],f1=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],p1=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],Ju=d1.map((i,e)=>({day:e+1,prompt:i,title:f1.includes(e+1)?i:"",explainer:p1.includes(e+1)})),Zm=2026,Km="Codevember";var an=new URLSearchParams(location.search.slice(1)+"&seed=tiuzzd&translucency=0.84&speed=2&halo=0&autoTime=52");{let i=new Set,e=new Set,t=window.AudioContext??window.webkitAudioContext;t&&(window.AudioContext=class extends t{constructor(...r){super(...r),i.add(this)}});let n=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(...r){return e.add(this),n.apply(this,r)};let s=new Set;document.addEventListener("visibilitychange",()=>{if(document.hidden){for(let r of i)r.state==="running"&&s.add(r)&&r.suspend().catch(()=>{});for(let r of e)r.paused||s.add(r)&&r.pause()}else{for(let r of s)r instanceof HTMLMediaElement?r.play().catch(()=>{}):r.resume().catch(()=>{});s.clear()}})}var ka=[],ld=new Map,Qu=new Map;function s0(i,e){let t=$m(i,e);return ka.push(t),ld.set(t,{...i}),t}var m1=new Set(["seed","size","w","h","dpr","capture","quality"]),cc=i=>m1.has(i)?`_${i}`:i,r0=(i,e)=>String(i)===String(e);function g1(i,e){if(typeof e=="number"){let t=parseFloat(i);return Number.isFinite(t)?t:void 0}if(typeof e=="boolean")return i==="true"||i==="1";if(Array.isArray(e)){let t=i.split(",").map(Number);return t.every(Number.isFinite)?t:void 0}return i}function cd(i){let e=ka.map(t=>t.$snapshot(t.$keys));for(let t of x0)t(i);ka.forEach((t,n)=>{let s=t.$snapshot(t.$keys);Qu.has(t)||Qu.set(t,new Set);let r=Qu.get(t),a={};for(let o of t.$keys)r0(s[o],e[n][o])||r.add(o),a[o]=r.has(o)?s[o]:t.$defaults[o];ld.set(t,a)})}function v1(){for(let i of ka){let e={};for(let t of i.$keys){if(!an.has(cc(t)))continue;let n=g1(an.get(cc(t)),i.$defaults[t]);n!==void 0&&(e[t]=n)}i.$apply(e)}}var hd=!!Us,Jm="";function ud(){if(location.protocol==="file:")return;let i=new URL(window.location.href);hd&&i.searchParams.set("seed",mn());for(let t of ka){let n=ld.get(t);for(let s of t.$keys){let r=t[s].target();r0(r,n[s])?i.searchParams.delete(cc(s)):i.searchParams.set(cc(s),Array.isArray(r)?r.join(","):String(r))}}let e=i.toString();e!==Jm&&(Jm=e,e!==window.location.href&&history.replaceState(null,"",e))}Xm(()=>Math.random());var x1=35,y1=parseFloat(an.get("dpr"))||2,a0=[],o0=[],sd=null,_1=1,Qm=document.documentElement.dataset.canvas==="pipeline",St=new Hl({canvas:document.querySelector("#field"),antialias:!Qm,depth:!Qm,alpha:!0,preserveDrawingBuffer:an.has("capture")});St.outputColorSpace=Ri;St.toneMapping=ba;St.toneMappingExposure=1;var ed=null,hc=parseInt(an.get("size"))||0,b1=an.has("capture")||an.has("quality"),l0=St.getContext(),rd=l0.getExtension("WEBGL_debug_renderer_info"),M1=rd?l0.getParameter(rd.UNMASKED_RENDERER_WEBGL):"",Os=!rd||/Intel|Iris|UHD|SwiftShader|Mali|Adreno|Radeon.*Graphics/i.test(M1)||matchMedia("(pointer:coarse)").matches,c0=!hc&&!an.has("dpr")&&!b1,Rr=Os?64e4:18e5,za=0,oc=0,td=30;function h0(i){if(!c0||document.hidden||i>180||i<=0)return;if(td>0){td--;return}za=i>38?za+1:Math.max(0,za-2),oc=i<21?oc+1:0;let e=za>=18?Math.max(43e4,Math.round(Rr*.74)):oc>=150?Math.min(Os?94e4:22e5,Math.round(Rr*1.15)):Rr;if(e!==Rr){let t=uc();Rr=e,za=oc=0,td=75,Math.abs(t-uc())>.015&&Ir()}}function uc(){if(c0){let{w:i,h:e}=dc();return Math.min(window.devicePixelRatio,1.5,Math.sqrt(Rr/Math.max(1,i*e)))}return hc?1:Math.min(window.devicePixelRatio,y1)}function u0(){return sd??uc()*_1}function dc(){let i=hc||parseInt(an.get("w"))||window.innerWidth,e=hc||parseInt(an.get("h"))||window.innerHeight;return{w:i,h:e}}function d0(i,e,t){let n=e/t;if(i.isPerspectiveCamera){let s=i.userData.baseFov;if(i.aspect=n,n<1){let r=Math.tan(ac.toRadians(s)/2);i.fov=ac.toDegrees(2*Math.atan(r/n))}else i.fov=s}if(i.isOrthographicCamera){let s=i.userData.frustumHeight;i.top=s/2,i.bottom=-s/2,i.left=-s*n/2,i.right=s*n/2}i.updateProjectionMatrix()}function Ir(){let{w:i,h:e}=dc(),t=u0();St.setPixelRatio(t),St.setSize(i,e),ed&&(ed.setPixelRatio(t),ed.setSize(i,e));for(let n of a0)d0(n,i,e);for(let n of o0)n(i,e,t)}window.addEventListener("resize",Ir);function f0(){matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change",()=>{Ir(),f0()},{once:!0})}f0();function p0(i){o0.push(i);let{w:e,h:t}=dc();i(e,t,u0())}function w1(i=x1,e=.1,t=100){let n=new ui(i,1,e,t);n.userData.baseFov=i,a0.push(n);let{w:s,h:r}=dc();return d0(n,s,r),n}Ir();var yt=w1(),m0=new jl(yt,St.domElement),us=!0,g0=[];function on(){return us}function dd(i){us=i,document.body.classList.toggle("paused",!us);let e=document.querySelector("#pause-button"),t=e?.querySelector("img");e&&(e.title=us?"Pause":"Play"),t&&(t.src=t.src.replace(/(pause|play)\.svg/,us?"pause.svg":"play.svg"),t.alt=e.title);for(let n of g0)n(us)}function v0(){dd(!us)}function fc(i){g0.push(i)}var x0=[];function pc(i){x0.push(i)}function Dr(){Tm(),hd=!0,cd(mn()),ud()}function fd(i){ls(i),hd=!0,cd(mn()),ud()}function S1(){let i=document.documentElement;document.fullscreenElement||document.webkitFullscreenElement?(document.exitFullscreen??document.webkitExitFullscreen)?.call(document):(i.requestFullscreen??i.webkitRequestFullscreen)?.call(i)?.catch?.(()=>{})}var y0=[];function ds(i,e,t,n){return y0.push({code:i,description:e}),Ku(i,t,{preventDefault:!0,...n})}function _0(){let i={Space:"Space",Tab:"Tab"};return y0.filter(e=>e.description).map(e=>`<p>Press ${i[e.code]??e.code.replace(/^Key|^Digit/,"")} to ${e.description}.</p>`).join("")}ds("Space","toggle animation",v0);ds("KeyR","randomize",Dr);ds("KeyF","toggle fullscreen",S1);ds("Tab","toggle this GUI",()=>document.body.classList.toggle("hide-ui"));ds("KeyP","save a screenshot (Shift+P for 2x)",()=>S0(1));ds("KeyP",null,()=>S0(2),{shift:!0});an.has("capture")&&document.body.classList.add("hide-ui");var Ai=document.querySelector("#loading");an.has("capture")&&Ai?.remove();var lc=null;function b0(i,e=i){lc=matchMedia("(pointer: coarse)").matches?e:i}var T1=null;var Ba=[],id=0;function Va(i=1,e=null){let t={weight:i,label:e,value:0,set(n){t.value=Math.max(t.value,Math.min(1,n)),e0()},done(){t.set(1)},track(n,s=0){let r=performance.now(),a=s>0&&setInterval(()=>t.set(.9*(1-Math.exp((r-performance.now())/1e3/s))),100),o=()=>{clearInterval(a),t.done()};return n.then(o,o),n}};return Ba.push(t),e0(),t}function e0(){let i=Ai?.querySelector("span");if(!i||Ai.classList.contains("hint"))return;let e=Ba.reduce((n,s)=>n+s.weight,0),t=Ba.reduce((n,s)=>n+s.weight*s.value,0);if(id=Math.max(id,e>0?t/e:0),Ai.classList.add("progress"),i.style.setProperty("--progress",id),Ba.some(n=>n.label)){Ai.dataset.text??=i.textContent;let n=Ba.find(s=>s.label&&s.value<1);i.textContent=n?n.label:Ai.dataset.text}}function t0(){!Ai.isConnected||Ai.classList.contains("done")||(Ai.classList.add("done"),setTimeout(()=>Ai.remove(),700))}function E1(){if(!Ai?.isConnected||Ai.classList.contains("done"))return;let i=Ai.querySelector("span");if(!lc||!i)return t0();if(T1?.()&&!navigator.userActivation?.hasBeenActive){let r=document.createElement("span");r.className="sound-hint";let a=document.createElement("img");a.src="../assets/sound.svg",a.alt="",r.append(a,matchMedia("(pointer: coarse)").matches?"Tap anywhere for sound":"Click anywhere for sound"),Ai.append(r)}let e=i.getBoundingClientRect().width;i.style.width=`${e}px`,Ai.classList.add("hint");let t=["pointerdown","wheel","keydown","touchstart"],n=()=>{t.forEach(r=>removeEventListener(r,n,!0)),t0()};t.forEach(r=>addEventListener(r,n,{capture:!0,passive:!0})),setTimeout(()=>{i.replaceChildren(...lc.split(/\{(\w+)\}/).map((a,o)=>{if(o%2===0)return a;let l=document.createElement("img");return l.src=`../assets/${a}.svg`,l.alt=a,l})),i.style.width="";let r=i.getBoundingClientRect().width;i.style.width=`${e}px`,i.getBoundingClientRect(),i.style.width=`${r}px`,setTimeout(()=>Ai.classList.add("shown"),350)},250);let s=lc.split(/\s+/).filter(r=>/\w/.test(r)).length;setTimeout(n,1e3*Math.min(16,Math.max(6,2+.3*s)))}var i0=["compact","no-arrows","no-explainer","no-home"];function A1(){let i=document.querySelector("#info");if(!i)return;i.classList.remove(...i0);let e=[...document.querySelectorAll("#main-gui > .button")].map(n=>n.getBoundingClientRect()).filter(n=>n.width);if(!e.length)return;let t=Math.min(...e.map(n=>n.left))-6;for(let n of i0){if(i.getBoundingClientRect().right<=t)return;i.classList.add(n)}}var nd=!1;function C1(){nd||(nd=!0,requestAnimationFrame(()=>{nd=!1,A1()}))}addEventListener("resize",C1);document.querySelector("#randomize-button")?.addEventListener("click",Dr);document.querySelector("#pause-button")?.addEventListener("click",v0);function R1(){return parseInt(window.location.pathname.split("/").at(-2))}var ad=new gr;ad.connect(document);var od=0,Pr=0,M0=null,n0=!1;function pd(){n0||(n0=!0,Us&&(ls(Us),cd(Us)),v1())}function w0(i){return Pr===0&&pd(),M0=i,St.setAnimationLoop(e=>{ad.update(e);let t=us?ac.clamp(ad.getDelta(),0,.1):0;od+=t,i({time:od,dt:t,frame:Pr}),Pr===0&&E1(),Pr%30===0&&ud(),Pr++}),()=>St.setAnimationLoop(null)}function S0(i=1){sd=uc()*i,Ir(),M0?.({time:od,dt:0,frame:Pr}),St.domElement.toBlob(t=>{let n=document.createElement("a"),s=URL.createObjectURL(t);n.href=s;let r=R1()||"template";n.download=`${Km.toLowerCase()}-${Zm}-${r}-${mn()}.png`,n.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3)},"image/png"),sd=null,Ir()}function T0(i){let e=new Map;self.onmessage=({data:s})=>{s.header?n(s).catch(r=>postMessage({error:r.message})):(e.get(s.index)(s.encoded),e.delete(s.index))};async function t(s,r){if(!s)return new Promise(c=>{e.set(r,c),postMessage({index:r})});let a=await fetch(s+"-"+r+".js");if(!a.ok)throw Error("4CGS cache HTTP "+a.status);let o=await a.text(),l="document.currentScript.chunk("+r+',"';if(!o.startsWith(l))throw Error("Invalid 4CGS cache part");return o.slice(l.length,o.lastIndexOf('"'))}async function n({header:s,width:r,height:a,base:o,layout:l}){let{count:c,parts:h,columns:u}=s,d=new Uint16Array(r*a*4),f=new Uint16Array(512*Math.ceil(c/64)*4),p=0,x=0;async function g(){for(;p<h;){let m=p++,b=await t(o,m),S=new Blob([i(b)]).stream().pipeThrough(new DecompressionStream("gzip")),w=new Uint8Array(await new Response(S).arrayBuffer()),E=m*s.partSize,T=w.length/2;if(T!==Math.min(s.partSize,u-E)*c)throw Error("Invalid FP16 column size");for(let v=0;v<T/c;v++){let[y,R]=l[E+v],P=R===4?d:f;for(let A=v*c,L=A+c,N=y;A<L;A++,N+=R)P[N]=w[A]|w[A+T]<<8}postMessage({ratio:++x/h})}}await Promise.all([g(),g(),g()]),postMessage({packed:d,sh:f},[d.buffer,f.buffer])}}Bt();var E0={hash:"3d4a2277aecf4ef9456543aa8cce983c1a75041cb2cfcba40b646cf307027c2c",count:158162,totalFrames:150,keys:{position:[0,3,6,9,12,15,18,21,24,27,30,33,36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,84,87,90,93,96,99,102,105,108,111,114,117,120,123,126,129,132,135,138,141,144,147,149],rotation:[0,15,30,45,60,75,90,105,120,135,149],colorDc:[0,30,60,90,120,149],scale:[0,149],opacity:[0,149]},partSize:20,parts:13,columns:249};var A0="editor/assets/fourcgs-decoder.worker-a5ZUCbZS.js";function md(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}async function I1(i,e,t){if(location.protocol!=="file:"){let n=await fetch(i.file,{signal:e});if(!n.ok)throw Error("4CGS HTTP "+n.status);return{blob:await n.blob(),url:A0}}return new Promise((n,s)=>{let r=document.createElement("script"),a=()=>{r.remove(),e.removeEventListener("abort",o)},o=()=>{a(),s(e.reason)};e.addEventListener("abort",o,{once:!0}),r.onerror=()=>{a(),s(Error("4CGS local bundle missing"))},r.receiveMotion=(l,c)=>{if(a(),!e.aborted)try{let h=function(d){let f={},p=l[d].replaceAll("type:`module`","type:`classic`").replace(/new URL\(`([\w.-]+)`,self.location.href\)/g,(x,g)=>{let m=g.endsWith(".wasm");return f[g]=m?l[g]:h(g),"localResource("+JSON.stringify(g)+")"});return"const deps="+JSON.stringify(f)+';function localResource(name){const bin=name.endsWith(".wasm");const content=bin?('+md.toString()+`)(deps[name]):deps[name];return new URL(URL.createObjectURL(new Blob([content],{type:bin?"application/wasm":"text/javascript"})))}
`+p},u=URL.createObjectURL(new Blob([h(A0.split("/").pop())],{type:"text/javascript"}));t.set("decoder",u),n({blob:new Blob([md(c)]),url:u})}catch(h){s(h)}},r.src=i.local,document.head.append(r)})}function D1(i,e,t){return new Promise((n,s)=>{let r=document.createElement("script");function a(l,c){t.removeEventListener("abort",o),r.remove(),l(c)}let o=()=>a(s,t.reason);t.addEventListener("abort",o,{once:!0}),r.chunk=(l,c)=>{l===e?a(n,c):a(s,Error("Unexpected 4CGS cache part"))},r.onload=r.onerror=()=>a(s,Error("Missing 4CGS cache part")),r.src=i+"-"+e+".js",document.head.append(r)})}async function L1(i,e,t,n,s,r,a){let o="("+T0.toString()+")("+md.toString()+")",l=URL.createObjectURL(new Blob([o],{type:"text/javascript"})),c=location.protocol==="file:"?null:new URL(e,location.href).href,h,u;try{return h=new Worker(l),await new Promise((d,f)=>{u=()=>f(t.reason),t.addEventListener("abort",u,{once:!0}),h.onerror=p=>f(Error(p.message||"4CGS worker unavailable")),h.onmessage=({data:p})=>{if(p.error)f(Error(p.error));else if(p.packed)d(p);else if(p.index!=null){let x=p.index;D1(e,x,t).then(g=>h.postMessage({index:x,encoded:g}),f)}else n(p.ratio)},h.postMessage({base:c,header:i,width:s,height:r,layout:a})})}finally{t.removeEventListener("abort",u),h?.terminate(),URL.revokeObjectURL(l)}}async function N1(i,e,t){let n=new Map,s,r=0;try{let l=function(u,d){return new Promise((f,p)=>{let x=()=>g(p,e.reason);function g(m,b){e.removeEventListener("abort",x),m(b)}e.addEventListener("abort",x,{once:!0}),s.onerror=m=>g(p,Error(m.message||"4CGS decoder unavailable")),s.onmessage=({data:m})=>{m.type==="progress"&&t(m.ratio),m.type==="result"&&g(f,m.value),m.type==="error"&&g(p,Error(m.message))},s.postMessage({type:u,requestId:++r,...d})})},{blob:a,url:o}=await I1(i,e,n);if(e.throwIfAborted(),s=new Worker(o,{type:location.protocol==="file:"?"classic":"module"}),(await l("open",{file:new File([a],i.file.split("/").pop()),background:!0})).segments.length!==1)throw Error("Expected a single 4CGS segment");let{asset:h}=await l("asset",{segmentIndex:0,consume:!0,preferGpu:!1});return h}finally{s?.terminate();for(let a of n.values())URL.revokeObjectURL(a)}}var F1=`
  uniform highp sampler2D tracks;
  uniform int count, atlasWidth, lastBank, bankStride;
  uniform float frame, parents;
  uniform vec4 centerScale;
  uniform vec3 xyz, rotation, dc, scaleKeys, opacity;
  vec4 readKey(int id,int bank){
    int index=id+bankStride*bank;
    return texelFetch(tracks,ivec2(index%atlasWidth,index/atlasWidth),0);
  }
  vec4 sampleKey(int id,vec3 keys){
    vec4 a=readKey(id,int(keys.x));
    if(keys.z<=0.)return a;
    return mix(a,readKey(id,int(keys.y)),keys.z);
  }
  vec4 slerp(int id){
    vec4 a=normalize(readKey(id,int(rotation.x)));
    vec4 b=normalize(readKey(id,int(rotation.y)));
    float d=dot(a,b);
    if(d<0.)b=-b;
    float theta=acos(clamp(abs(d),0.,1.));
    float t=rotation.z;
    return theta<.001?normalize(mix(a,b,t)):normalize(sin((1.-t)*theta)*a+sin(t*theta)*b);
  }
  void main(){
    int idx=int(gl_FragCoord.x)+1024*int(gl_FragCoord.y);
    int id=idx/4;
    if(id>=count){gl_FragColor=vec4(0.);return;}
    // A half-float cannot represent every splat or parent index. Negative
    // labels tell the vertex pass to derive both IDs from the instance.
    #ifdef WINDOWED_TRACKS
    float label=-1.,parent=-1.;
    #else
    float label=float(id),parent=min(parents-1.,floor((float(id)+.5)*parents/float(count)));
    #endif
    if(idx%4==0)gl_FragColor=vec4((sampleKey(id,xyz).xyz-centerScale.xyz)*centerScale.w,label);
    else if(idx%4==1)gl_FragColor=vec4(exp(sampleKey(id,scaleKeys).xyz)*centerScale.w,
        parent);
    else if(idx%4==2)gl_FragColor=slerp(id);
    else{
      vec2 life=readKey(id,lastBank).xy;
      vec2 gate=1./(1.+exp(-10.*vec2(frame-life.x+life.y,life.x+life.y-frame)));
      float alpha=gate.x*gate.y/(1.+exp(-sampleKey(id,opacity).x));
      gl_FragColor=vec4(.5+.2820947918*sampleKey(id,dc).xyz,alpha);
    }
  }
`;async function gd(i,e,t,n,s=!0){let r=s&&i.id==="music01"&&window.DecompressionStream?E0:null,a=r?{splatCount:r.count,totalFrames:r.totalFrames,frameRate:r.frameRate,sourceEncoding:"float16"}:await N1(i,e,n);e.throwIfAborted();let o=a.splatCount,l=t.capabilities.maxTextureSize,c=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||l<4096||!t.extensions.has("EXT_color_buffer_float"),h=Math.min(c?1024:4096,l),u=Math.ceil(o/h),d=c?u*h:o;if(a.positionTiming||a.opacityTiming==="baked"||a.sourceEncoding!=="float16")throw Error("Expected canonical FP16 tracks and lifetime gating");let f=[],p=[],x=[],g=0;function m(oe,fe,Oe=4){p.push([fe,Oe]),r||x.push(oe)}function b(oe,fe){let Oe=r?r.keys[oe]:a[oe].keyframes,Le=new I;f.push({keys:Oe,offset:g,span:Le});for(let Ze=0;Ze<Oe.length;Ze++,g++)for(let He=0;He<fe.length;He++)m(a[oe]?.values[Ze*fe.length+He],g*d*4+fe[He]);return{value:Le}}let[S,w,E]=i.view.target,T=1/i.view.halfHeight,v={xyz:b("position",[0,1,2]),rotation:b("rotation",[3,0,1,2]),dc:b("colorDc",[0,1,2]),scaleKeys:b("scale",[0,1,2]),opacity:b("opacity",[0]),lastBank:{value:g},bankStride:{value:d},centerScale:{value:new Tt(S,w,E,T)},count:{value:o},frame:{value:0},parents:{value:1}};m(a.lifetimeMu,g*d*4),m(a.lifetimeW,g*d*4+1);let y=r?8:a.shRest.length/3;for(let oe=0;oe<3;oe++)for(let fe=0;fe<Math.min(8,y);fe++)m(a.shRest?.[oe*y+fe],fe*4+oe,32);let R=Math.ceil(d*(g+1)/h),P=f.length*2,A=c?(P+1)*u:R;if(A>l||Math.ceil(o/64)>l)throw Error("4CGS exceeds GPU texture size");let L,N;if(r)try{({packed:L,sh:N}=await L1(r,"gaussian/cache/music01",e,n,h,R,p))}catch(oe){return e.throwIfAborted(),console.warn("Using source 4CGS decoder",oe),gd(i,e,t,n,!1)}else{L=new Uint16Array(h*R*4),N=new Uint16Array(512*Math.ceil(o/64)*4);for(let oe=0;oe<x.length;oe++){let[fe,Oe]=p[oe],Le=Oe===4?L:N;for(let Ze=0,He=fe;Ze<o;Ze++,He+=Oe)Le[He]=x[oe][Ze];oe%12===11&&(await new Promise(requestAnimationFrame),e.throwIfAborted())}}e.throwIfAborted();let D=new $t(c?null:L,h,A,pt,ze);D.source.dataReady=!1,D.needsUpdate=!0,t.initTexture(D),D.source.dataReady=!0;function k(oe,fe,Oe=oe){let Le=L.subarray(4*h*oe,4*h*fe),Ze=new $t(Le,h,fe-oe,pt,ze);t.copyTextureToTexture(Ze,D,null,new he(0,Oe))}let V=new Int32Array(P+1).fill(-1);function O(oe,fe){return V[fe]!==oe&&(k(oe*u,(oe+1)*u,fe*u),V[fe]=oe),fe}v.tracks={value:D},v.atlasWidth={value:h};let j=new $t(N,512,Math.ceil(o/64),pt,ze);j.needsUpdate=!0;let G=new st(1024,Math.ceil(o/256),{type:c?ze:ft,depthBuffer:!1,minFilter:Ge,magFilter:Ge}),W=new Dt(-1,1,1,-1,0,1),Z=new mt(new zi(2,2),new Zt({uniforms:v,defines:c?{WINDOWED_TRACKS:1}:{},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:F1}));Z.frustumCulled=!1;let le=Float32Array.from({length:65536},(oe,fe)=>ur.fromHalfFloat(fe)),ce=new Float32Array(o*16),Y=c?{ids:new Uint32Array(o),count:0}:null,B=c?new Float32Array(o*2):null;if(c)for(let oe=0,fe=g*d*4;oe<o;oe++,fe+=4){let Oe=le[L[fe]],Le=le[L[fe+1]];B[2*oe]=Oe-Le-1,B[2*oe+1]=Oe+Le+1}let re=-1,de=0,se=a.frameRate||i.fps||30,te=a.totalFrames;function Pe(){de=0}function pe(oe,fe){de+=oe;let Oe=Math.floor(de*se)%te;if(re===Oe&&v.parents.value===fe)return!1;re=Oe,v.frame.value=Oe,v.parents.value=fe;let Le,Ze;for(let[We,{keys:U,offset:vt,span:xt}]of f.entries()){let tt=0;for(;tt<U.length-1&&U[tt]<Oe;)tt++;let ue=U[tt]===Oe?tt:Math.max(0,tt-1);We===0&&(Le=ue,Ze=tt);let De=c?O(vt+ue,2*We+(ue&1)):vt+ue,Ee=c?O(vt+tt,2*We+(tt&1)):vt+tt;xt.set(De,Ee,ue===tt?0:(Oe-U[ue])/(U[tt]-U[ue]))}let He=t.getRenderTarget();t.setRenderTarget(G);try{if(fe===1){let We=t.getContext();if(We.checkFramebufferStatus(We.FRAMEBUFFER)!==We.FRAMEBUFFER_COMPLETE)throw Error("4CGS framebuffer unavailable")}t.render(Z,W)}finally{t.setRenderTarget(He)}let ot=v.xyz.value.z,_t=0,qt=4*d*Le,Qe=4*d*Ze;for(let We=0;We<o;We++){if(Y){let Ee=Oe>=B[2*We]&&Oe<=B[2*We+1];if(ce[16*We+15]=+Ee,!Ee)continue;Y.ids[_t++]=We}let U=qt+4*We,vt=Qe+4*We,xt=16*We,tt=le[L[U]],ue=le[L[U+1]],De=le[L[U+2]];ce[xt]=(tt+(le[L[vt]]-tt)*ot-S)*T,ce[xt+1]=(ue+(le[L[vt+1]]-ue)*ot-w)*T,ce[xt+2]=(De+(le[L[vt+2]]-De)*ot-E)*T}return Y&&(Y.count=_t),!0}function Ie(){D.dispose(),G.dispose(),Z.material.dispose(),Z.geometry.dispose()}try{t.compile(Z,W),c&&(v.lastBank.value=O(g,P));for(let fe=0;!c&&fe<R;fe+=192)await new Promise(requestAnimationFrame),e.throwIfAborted(),k(fe,Math.min(R,fe+192));await new Promise(requestAnimationFrame),t.initTexture(j),await new Promise(requestAnimationFrame);let oe=t.getContext();if(pe(0,1),oe.isContextLost()||oe.getError()!==oe.NO_ERROR)throw Error("4CGS first frame failed");return{texture:G.texture,positions:ce,count:o,visible:Y,shTexture:j,item:i,update:pe,rewind:Pe,dispose:Ie}}catch(oe){throw Ie(),j.dispose(),oe}}function U1(i){let e=new DataView(i),t=o=>e.getUint16(o,!0),n=o=>e.getUint32(o,!0),s=i.byteLength-22;if(n(s)!==101010256)throw Error("\u65E0\u6548\u7684 SOG \u76EE\u5F55");let r=new Map,a=n(s+16);for(let o=0;o<t(s+10);o++){if(n(a)!==33639248||t(a+10)!==0)throw Error("\u4E0D\u652F\u6301\u7684 SOG \u538B\u7F29\u683C\u5F0F");let l=t(a+28),c=n(a+42),h=c+30+t(c+26)+t(c+28),u=new TextDecoder().decode(new Uint8Array(i,a+46,l));r.set(u,new Uint8Array(i,h,n(a+20))),a+=46+l+t(a+30)+t(a+32)}return r}async function O1(i,e){let t=await createImageBitmap(new Blob([i],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"none"}),n=e.createTexture(),s=e.createFramebuffer(),r=e.getParameter(e.TEXTURE_BINDING_2D),a=e.getParameter(e.READ_FRAMEBUFFER_BINDING);try{e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,t),e.bindFramebuffer(e.READ_FRAMEBUFFER,s),e.framebufferTexture2D(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let o=new Uint8Array(t.width*t.height*4);return e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,o),o}finally{e.bindFramebuffer(e.READ_FRAMEBUFFER,a),e.bindTexture(e.TEXTURE_2D,r),e.deleteFramebuffer(s),e.deleteTexture(n),t.close()}}function yieldForPortrait(){return globalThis.scheduler?.yield?.() ?? new Promise(resolve=>setTimeout(resolve,0))}
async function z1(i,e,t,n){let s=JSON.parse(new TextDecoder().decode(n.get("meta.json")));if(s.version!==3)throw Error("\u6B64\u9884\u89C8\u4F7F\u7528 SOG v3");if(s.shN.bands!==2)throw Error("\u9700\u8981\u4E8C\u9636\u7403\u8C10 SOG");let r=[...s.means.files,...s.scales.files,...s.quats.files,...s.sh0.files,...s.shN.files],[a,o,l,c,h,u,d]=await Promise.all(r.map(V=>O1(n.get(V),t)));e.throwIfAborted();let f=1024,p=Math.ceil(s.count*4/f),x=new Float32Array(f*p*4),g=s.means.mins,m=s.means.maxs,b=V=>Math.sign(V)*Math.expm1(Math.abs(V)),S=g.map(b),w=m.map(b),E=i.view.target||S.map((V,O)=>(V+w[O])/2),T=Math.hypot(...S.map((V,O)=>(w[O]-V)/2)),v=i.view.up,y=(i.view.fov||50)*Math.PI/360,R=i.view.distance?i.view.distance*Math.tan(y):T*(i.view.framing||.74)/Math.cos(y),P=new I(...i.view.back).normalize(),A=new I(...v).addScaledVector(P,-P.dot(new I(...v))).normalize().toArray(),L=T*(i.view.targetHeight||0);for(let V=0;V<s.count;V++){if(V && !(V%24576))await yieldForPortrait();let O=V*4,j=V*16,G=0;for(let ce=0;ce<3;ce++){let Y=(o[O+ce]*256+a[O+ce])/65535;x[j+ce]=(b(g[ce]+Y*(m[ce]-g[ce]))-E[ce]-L*A[ce])/R,x[j+4+ce]=Math.exp(s.scales.codebook[l[O+ce]])/R;let B=(c[O+ce]-128)/127;x[j+8+ce]=B,G+=B*B,x[j+12+ce]=.5+.28209479*s.sh0.codebook[h[O+ce]]}let W=Math.sqrt(G),Z=W*Math.PI/2,le=W?Math.sin(Z)/W:0;for(let ce=0;ce<3;ce++)x[j+8+ce]*=le;x[j+11]=Math.cos(Z),x[j+3]=d[O]+d[O+1]*256+d[O+2]*65536,x[j+15]=(1.25*h[O+3]/255)**2}let N=new $t(x,f,p,pt,ft);N.needsUpdate=!0;let D=new Float32Array(u.length);for(let V=0;V<D.length;V++){if(V && !(V%524288))await yieldForPortrait();D[V]=s.shN.codebook[u[V]];}let k=new $t(D,512,D.length/(512*4),pt,ft);
  let visibility=null;
  const bytes=n.get('visibility16.bin');
  if(bytes){
    if(bytes.byteLength!==16*s.count)throw Error('Visibility table length mismatch');
    const coeff=new Uint8Array(p*f*4);
    coeff.set(bytes);
    visibility=new $t(coeff,f,p,pt,di);
    visibility.needsUpdate=true;
  }
  let luma=null;
  if(n.has('luma32.bin')){
    const values=n.get('luma32.bin');
    if(values.byteLength!==32*s.count)throw Error('Radiance table length mismatch');
    const table=new Uint8Array(p*f*8);
    table.set(values);
    luma=new $t(table,2*f,p,pt,di);
    luma.needsUpdate=true;
  }
  let grid=null,config=null;
  if(n.has('lattice.bin')){
    config=JSON.parse(new TextDecoder().decode(n.get('lattice.json')));
    const data=n.get('lattice.bin'),size=config.res.reduce((a,b)=>a*b,config.bins);
    if(data.byteLength!==size*4)throw Error('Lattice length mismatch');
    const rows=Math.ceil(size/1024),buffer=new Uint8Array(rows*4096);
    buffer.set(data);
    grid=new $t(buffer,1024,rows,pt,di);
    grid.needsUpdate=true;
    config.origin=config.lo.map((a,j)=>(a-E[j])/R);
    config.scale=config.inv.map(a=>a*R);
    config.amplitude/=R;
  }
  let support=null;
  if(n.has('support.bin')){
    const widths=n.get('support.bin');
    if(widths.byteLength!==s.count)throw Error('Inconsistent surface channels');
    const rows=Math.ceil(s.count/4096),buffer=new Uint8Array(rows*4096);
    buffer.set(widths);
    support=new $t(buffer,1024,rows,pt,di);
    support.needsUpdate=true;
  }
  return k.needsUpdate=!0,{item:i,texture:N,shTexture:k,positions:x,count:s.count,visibility,grid,config,support,luma}}// Display only. The upstream radix sorter takes a scalar depth for each
// splat. Project each grid anchor once, then use the cached eight neighbours.
function orbitDepth(model,eye,dx,dy,dz){
  if(!model.grid)return null;
  const {origin,scale,res,bins,amplitude,front}=model.config;
  const row=res[2],plane=res[1]*row,count=res[0]*plane;
  if(!model.stencil){
    const table=new Float32Array(model.count*4);
    for(let i=0;i<model.count;i++){
      let start=0;
      for(let j=0;j<3;j++){
        const q=Math.min(res[j]-1,Math.max(0,(model.positions[16*i+j]-origin[j])*scale[j]));
        const cell=Math.min(q|0,res[j]-2);
        start=start*res[j]+cell;
        table[4*i+j+1]=q-cell;
      }
      table[4*i]=start;
    }
    model.stencil={table,depth:new Float32Array(count)};
  }
  const {table,depth}=model.stencil;
  const turn=(front-Math.atan2(eye.x,eye.z))/(2*Math.PI);
  const k=(turn-Math.floor(turn))*bins;
  const a=Math.floor(k)%bins,b=(a+1)%bins,t=k-Math.floor(k);
  const data=model.grid.image.data;
  for(let j=0;j<count;j++){
    const i=(a*count+j)*4,h=(b*count+j)*4;
    depth[j]=amplitude/127*(
      dx*(data[i]-128+t*(data[h]-data[i]))+
      dy*(data[i+1]-128+t*(data[h+1]-data[i+1]))+
      dz*(data[i+2]-128+t*(data[h+2]-data[i+2])));
  }
  function face(j,y,z){
    const a=depth[j]+z*(depth[j+1]-depth[j]);
    const b=depth[j+row]+z*(depth[j+row+1]-depth[j+row]);
    return a+y*(b-a);
  }
  return index=>{
    const offset=index*4;
    const j=table[offset],x=table[offset+1],y=table[offset+2],z=table[offset+3];
    const left=face(j,y,z);
    return left+x*(face(j+plane,y,z)-left);
  };
}

function C0(i,e,t,n,s){let r=i.uniforms,a=gm(s.domElement,r),o=bm(s),handoff={value:0},sharedGrains={value:0},c=0,h=null,u=null,d=null,f=null,p=0,x=performance.now(),g=new Se,m=new Se,b=new Se,S=i.mesh,w=S.material,E=new Zt({uniforms:{...w.uniforms,handoff,sharedGrains,visibilityTable:{value:null},useVisibility:{value:null},radianceTable:{value:null},useRadiance:{value:null},surfaceSupport:{value:null},useSurface:{value:null},orbitGrid:{value:null},gridOrigin:{value:null},gridScale:{value:null},gridDims:{value:null},gridAmplitude:{value:null},frontYaw:{value:null},gridBins:{value:null},portraitOrder:{value:null}},glslVersion:Ot,defines:{PIPELINE_DISPLACE:"",FULL_PORTRAIT:""},vertexShader:`uniform sampler2D visibilityTable,orbitGrid,surfaceSupport;
uniform bool useVisibility,useSurface;
uniform sampler2D radianceTable;
uniform bool useRadiance;
uniform vec3 gridOrigin,gridScale,gridDims;
uniform float gridAmplitude,frontYaw,gridBins;
vec3 gridPoint(int index,int stride,ivec2 pair,float t){
  int a=index+stride*pair.x,b=index+stride*pair.y;
  vec3 va=texelFetch(orbitGrid,ivec2(a%1024,a/1024),0).xyz;
  vec3 vb=texelFetch(orbitGrid,ivec2(b%1024,b/1024),0).xyz;
  return (mix(va,vb,t)*255.-128.)*(gridAmplitude/127.);
}
void transport(inout vec3 point,out mat3 J,float turn){
  J=mat3(1.);
  if(gridBins<1.)return;
  float k=turn*gridBins;
  int a=int(floor(k))%int(gridBins);
  ivec2 pair=ivec2(a,(a+1)%int(gridBins));
  vec3 raw=(point-gridOrigin)*gridScale;
  vec3 q=clamp(raw,vec3(0.),gridDims-1.);
  vec3 base=min(floor(q),gridDims-2.);
  vec3 local=q-base;
  ivec3 dims=ivec3(gridDims);
  int stride=dims.x*dims.y*dims.z;
  vec3 delta=vec3(0.);
  vec3 scale=gridScale*step(vec3(0.),raw)*step(raw,gridDims-1.);
  for(int i=0;i<8;i++){
    ivec3 corner=ivec3(i>>2,(i>>1)&1,i&1);
    ivec3 cell=ivec3(base)+corner;
    int offset=(cell.x*dims.y+cell.y)*dims.z+cell.z;
    vec3 value=gridPoint(offset,stride,pair,fract(k));
    vec3 w=mix(1.-local,local,vec3(corner));
    delta+=value*(w.x*w.y*w.z);
    vec3 gradient=(2.*vec3(corner)-1.)*scale*w.yzx*w.zxy;
    J+=outerProduct(value,gradient);
  }
  point+=delta;
}

uniform float handoff,sharedGrains; uniform highp usampler2D portraitOrder; uniform vec4 portraitPulses[2],portraitHover; uniform sampler2D wakeMap; uniform float wakeActive; out vec3 vReveal;
`+w.vertexShader.replaceAll("gl_InstanceID","sourceID").replace("ivec2 c = ivec2(sourceID",`int portraitID=int(texelFetch(portraitOrder,ivec2(gl_InstanceID%1024,gl_InstanceID/1024),0).r);
        vec3 parent=vec3(0.),parentOffset=vec3(0.);
        if(portraitMix<1.){
        int sourceID=int(texelFetch(portraitData,ivec2((portraitID*4)%1024+1,portraitID/256),0).w);
        if(sourceID<0)sourceID=min(int(fieldCount)-1,int((float(portraitID)+.5)*fieldCount/targetCount));
        ivec2 c = ivec2(sourceID`).replace("if(!pipelinePrevPose)vPortrait=vec4(0.,0.,0.,1.);",`
          parent=centre; parentOffset=fieldOffset;
        }
        // Once formed, the portrait no longer samples the live particle field.
        vec3 centre=parent,fieldOffset=parentOffset;
        mat3 frame=transpose(mat3(viewMatrix*modelMatrix));
        vec3 right=frame[0],up=frame[1],back=frame[2];
        if(!pipelinePrevPose)vQuad=p.xy;`),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fragmentShader:`
      ${pm}
      in vec4 vPortrait; in vec2 vQuad; in vec3 vReveal; uniform float portraitMix;
      out vec4 color;
      void main(){
        float r2=dot(vQuad,vQuad);
        if(r2>1.)discard;
        float peak=vPortrait.a;
        if(peak>1.){
          float core=sqrt(.28986718+.62504992*clamp(peak-1.,0.,.5625))-.53839315;
          float radial=max(0.,sqrt(r2)-core)/(1.-core);
          r2=radial*radial;peak=1.;
        }
        float kernel=(exp(-4.*r2)-exp(-4.))/(1.-exp(-4.));
        if(vReveal.x>0.){
          float width=clamp(fwidth(r2),.026,.18);
          float rim=1.-smoothstep(.015,.03+width,abs(r2-.53));
          kernel=mix(kernel,.08*kernel+.94*rim,vReveal.x);
        }
        kernel=mix(kernel,exp(-3.1*r2),vReveal.y);
        if(vReveal.z>0.){
          float luminous=.74*exp(-10.*r2)+.26*exp(-3.*r2);
          kernel=mix(kernel,luminous,vReveal.z);
        }
        float alpha=peak*kernel*smoothstep(.70,1.,portraitMix);
        if(alpha<1./255.)discard;
        color=vec4(shadeSplat(max(vPortrait.rgb,vec3(0.)),vQuad*.5+.5),alpha);
      }`}),T=new I,v=new I,y=new ke,R=new Xe,P=new ke,A=new ke,L=-1,N=r.portraitPulses.value;function D(B){R.multiplyMatrices(e.matrixWorldInverse,S.matrixWorld);let re=R.elements;v.set(re[2],re[6],re[10]);let de=r.portraitMix.value,se=de===L&&v.distanceToSquared(T)<1e-14,te=B.flight?.moving||0;if(se&&!te&&!B.wasMoving)return;if(!B.update&&se&&de===1&&!te){B.order.image.data.set(B.stillOrder),B.order.needsUpdate=!0,B.wasMoving=!1;return}T.copy(v),L=de;let Pe=r.portraitBasis.value.elements,pe=B.positions,Ie=v.x*Pe[0]+v.y*Pe[1]+v.z*Pe[2],oe=v.x*Pe[3]+v.y*Pe[4]+v.z*Pe[5],fe=v.x*Pe[6]+v.y*Pe[7]+v.z*Pe[8],Oe=v.dot(r.portraitOrigin.value),{depths:Le,keys:Ze,temp:He,bins:ot,source:_t}=B,qt=B.order.image.data,Qe=te?B.flight.offsets:null;const projected=orbitDepth(B,r.portraitEye.value,Ie,oe,fe);B.wasMoving=!!te;let We=!B.update&&de===1&&se,U=We?B.flight.movingIds:B.visible?.ids,vt=We?te:B.visible?.count??B.count;ot.fill(0);for(let De=0;De<vt;De++){let Ee=U?U[De]:De,qe=Ee*16,C=Oe+Ie*pe[qe]+oe*pe[qe+1]+fe*pe[qe+2]+(projected?projected(Ee):0);if(Qe&&(We||de!==1||B.update)){let ae=Ee*4;C+=v.x*Qe[ae]+v.y*Qe[ae+1]+v.z*Qe[ae+2]}if(de!==1){let ae=pe[qe+7]*4,ee=v.x*_t[ae]+v.y*_t[ae+1]+v.z*_t[ae+2];C=ee+(C-ee)*de}Le[Ee]=C;let _=Ze[Ee],H=Ze[Ee]=_^(_>>>31?4294967295:2147483648);ot[H&65535]++,ot[65536+(H>>>16)]++}let xt=0,tt=0;for(let De=0;De<65536;De++){let Ee=ot[De],qe=ot[De+65536];ot[De]=xt,ot[De+65536]=tt,xt+=Ee,tt+=qe}for(let De=0;De<vt;De++){let Ee=U?U[De]:De;He[ot[Ze[Ee]&65535]++]=Ee}let ue=We?B.flyingOrder:qt;for(let De=0;De<vt;De++){let Ee=He[De];ue[ot[65536+(Ze[Ee]>>>16)]++]=Ee}if(We){let{stillOrder:De,stillKeys:Ee}=B,qe=B.flight.live,C=0,_=0;for(let H=0;H<B.count;H++){let ae=De[H];if(qe[ae])continue;let ee=Ee[ae];for(;C<vt&&(Ze[ue[C]]<ee||Ze[ue[C]]===ee&&ue[C]<ae);)qt[_++]=ue[C++];qt[_++]=ae}for(;C<vt;)qt[_++]=ue[C++]}else if(de===1&&!B.update&&(B.stillOrder.set(qt.subarray(0,B.count)),B.stillKeys.set(Ze),te))return D(B);B.order.needsUpdate=!0}// Inside C0: s is the renderer. Fetch in parallel with other portraits, but
// unpack just one at a time so a burst of responses cannot swamp WebGL.
let decodeTail = Promise.resolve();
async function preloadSog(item) {
  const request = new AbortController();
  const timeout = setTimeout(() => request.abort(), 60000);
  let archive;
  try {
    archive = U1(await mm('gaussian/sog/'+item.id+'.sog', request.signal));
  } finally {
    clearTimeout(timeout);
  }
  const decoded = decodeTail.then(async () => {
    const gl = s.getContext();
    const model = await z1(item, request.signal, gl, archive);
    if (gl.isContextLost()) throw new Error('WebGL context lost');
    for (const texture of [model.texture,model.shTexture,model.visibility,model.luma,model.grid,model.support]) {
      if (texture) s.initTexture(texture);
    }
    return model;
  });
  // Failed entries are removed from the main cache by prepare(). A broken
  // archive must not prevent subsequent models from completing.
  decodeTail = decoded.then(() => {}, () => {});
  return decoded;
}

let k=new Map,V=!1;function O(B,re=()=>{}){if(k.has(B.id))return k.get(B.id);if(!V){S.material=E;try{s.compile(S,e),V=!0}finally{S.material=w}}let de=new AbortController().signal,se=B.file?gd(B,de,s,re):preloadSog(B);return k.set(B.id,se),se.catch(()=>k.delete(B.id)),se}function j(B){if(B&&(B.flight?.texture.dispose(),B.wake?.texture.dispose(),B.flight=B.wake=null,B.wasMoving=!1,B.update||B.order.dispose(),B===h)){o.reset(),t.setPortraitOrbit(!1),a.disable();for(let re of N)re.w=-1;r.portraitFlight.value=null,r.flightEnabled.value=0,r.wakeMap.value=null,r.wakeActive.value=0,r.portraitData.value=null,r.portraitSH.value=null,E.uniforms.portraitOrder.value=null}}function G(){f=null,d=null,u&&(x=performance.now()),u!==h&&j(u),u=null}async function W(B,re,de=()=>{}){if(re.throwIfAborted(),f=B.id,u!==h&&j(u),u=h,h?.item.id===B.id)return;let se=await O(B,de);re.throwIfAborted();let te=B.file?se:{...se};te.rewind?.();let Pe=Math.ceil(te.count/1024);te.order??=new $t(new Uint32Array(1024*Pe),1024,Pe,Mr,$i),re.aborted&&(j(te),re.throwIfAborted()),u=te}function Z(B,re){
    window.dispatchEvent(new CustomEvent('portraitbound',{detail:B.item.id}));
    t.reset();aiStudio.frame(Kd,0,0,B.item.framing);let{up:de,back:se,palette:te}=B.item.view,Pe=new I(...se).normalize(),pe=new I(...de).cross(Pe).normalize(),Ie=Pe.clone().cross(pe),oe=new Xe().makeBasis(pe,Ie,Pe).transpose();e.updateMatrixWorld(),i.mesh.updateMatrixWorld(),t.setPortraitOrbit(!0,B.item.framing),a.enable();let fe=i.mesh.matrixWorld.clone().invert().multiply(e.matrixWorld),Oe=e.position.distanceTo(t.target)*Math.tan(e.fov*Math.PI/360);P.setFromMatrix4(fe.multiply(oe)).multiplyScalar(Oe*Math.min(1,e.aspect)),e.up.set(...de).applyMatrix3(P).transformDirection(i.mesh.matrixWorld),B.lensDepth=Math.tan((B.item.view.fov||50)*Math.PI/360)/Math.tan(e.fov*Math.PI/360),r.portraitOrigin.value.copy(i.mesh.worldToLocal(t.target.clone())),r.portraitData.value=B.texture,r.targetCount.value=B.count,r.portraitSH.value=B.shTexture,E.uniforms.portraitOrder.value=B.order;
  {
    const {config:q,grid,visibility}=B;
    const assign={
      visibilityTable:visibility,useVisibility:!!visibility,orbitGrid:grid,
      radianceTable:B.luma,useRadiance:!!B.luma,
      surfaceSupport:B.support,useSurface:!!B.support,
      gridOrigin:q?.origin||[0,0,0],gridScale:q?.scale||[0,0,0],gridDims:q?.res||[0,0,0],
      gridAmplitude:q?.amplitude||0,gridBins:q?.bins||0,frontYaw:q?.front||0
    };
    for(const [key,value] of Object.entries(assign))E.uniforms[key].value=value;
  }
  E.uniformsNeedUpdate=true,L=-1;let Le=i.displayedTarget,Ze=Math.ceil(i.count/Le.width);if(!re){let ot=new Float32Array(Le.width*Ze*4),_t={data:ot,reading:!0};re=_t,s.readRenderTargetPixelsAsync(Le,0,0,Le.width,Ze,ot).catch(()=>{h?.fieldSource===_t&&s.readRenderTargetPixels(Le,0,0,Le.width,Ze,ot)}).finally(()=>{_t.reading=!1})}B.fieldSource=re,B.source=re.data;let He=B.positions;for(let ot=0;ot<B.count;ot++)He[ot*16+7]=Math.min(i.count-1,Math.floor((ot+.5)*i.count/B.count));B.update||(B.texture.needsUpdate=!0),B.depths??=new Float32Array(B.count),B.keys??=new Uint32Array(B.depths.buffer),B.temp??=new Uint32Array(B.count),B.update||(B.stillOrder??=new Uint32Array(B.count),B.stillKeys??=new Uint32Array(B.count),B.flyingOrder??=new Uint32Array(B.count)),B.bins??=new Uint32Array(131072),g.set(te[1]).lerp(new Se(16777215),.24),r.flightTint.value.copy(g).convertLinearToSRGB(),m.set(te[0])}function le(B){let re=performance.now(),de=(re-x)/1e3;if(x=re,h!==u&&(!h||!u)&&(p=Math.max(0,p-de/.85),p===0&&(j(h),h=u,h?(Z(h),de=0):(r.portraitData.value=null,
    window.dispatchEvent(new CustomEvent('portraitbound',{detail:null}))))),h&&u){let te=h.fieldSource.reading?Math.max(p,.55):1;p=Math.min(te,p+de/1.5)}
  const travelStep=Math.min(de,.075)/(dT.matches?1.45:2.65);
  if(!h || p===0) handoff.value=0;
  else if(handoff.value<0) handoff.value=Math.min(0,handoff.value+travelStep);
  else if(u && h!==u && p===1){
    d=null;
    sharedGrains.value=Math.min(h.count,u.count);
    handoff.value+=travelStep;
    if(handoff.value>=.5){
      // Once every splat is in flight both sides evaluate identical waypoints.
      const fieldSource=h.fieldSource;
      j(h);
      h=u;
      Z(h,fieldSource);
      handoff.value-=1;
    }
  }else handoff.value=Math.max(0,handoff.value-travelStep);
  let se=p*p*(3-2*p);if(r.portraitMix.value=se,r.fieldCount.value=i.count,h){h.update?.(p===1?de:0,i.count)&&(L=-1,h.flight?.invalidate()),a.update(de),S.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1);let te=R.multiplyMatrices(e.matrixWorldInverse,S.matrixWorld).elements,Pe=te[2],pe=te[6],Ie=te[10],oe=(h.lensDepth-1)/(Pe*Pe+pe*pe+Ie*Ie);A.set(1+oe*Pe*Pe,oe*Pe*pe,oe*Pe*Ie,oe*pe*Pe,1+oe*pe*pe,oe*pe*Ie,oe*Ie*Pe,oe*Ie*pe,1+oe*Ie*Ie),r.portraitBasis.value.multiplyMatrices(A,P);let fe=a.strokes,Oe=a.takeTap();for(let He of N)He.w>=0&&(He.w+=de),He.w>4.3&&(He.w=-1);if(se<.98&&(fe.length=0),(Os||h.update)&&(fe.length||h.wake)&&(h.wake??=Mm(),r.wakeMap.value=h.wake.texture,r.wakeActive.value=+h.wake.update(fe,r.portraitScreen.value,r.portraitHover.value.w),fe.length=0),(fe.length||Oe)&&!h.flight&&(h.flight=ym(h)),Oe&&h===u){let He=N.find(ot=>ot.w<0)||(N[0].w>N[1].w?N[0]:N[1]);h.flight.pick(Oe,e,S,r,He)}h.flight&&(h.flight.update(de,fe,e,S,r)&&se!==1&&(L=-1),r.portraitFlight.value=h.flight.texture,r.flightEnabled.value=h.flight.moving?1:0),fe.length=0,S.worldToLocal(e.getWorldPosition(r.portraitEye.value)).sub(r.portraitOrigin.value).applyMatrix3(y.copy(r.portraitBasis.value).invert()),n.background.lerp(m,se),B?.color.lerp(g,se);let Le=0;for(let He of N)He.w>=0&&(Le=Math.max(Le,Math.min(1,He.w/.95,Math.max(0,(3.5-He.w)/1.4))));c=Le*se,se<1&&(n.background.multiplyScalar(1-.83*c),B?.color.multiplyScalar(1-.8*c)),n.dof.aperture*=1-se,n.saturation+=(1-n.saturation)*se;let Ze=document.documentElement.style.getPropertyValue("--field-accent")||"#8fe5d4";document.body.style.setProperty("--morph-accent","#"+b.set(Ze).lerp(g,se).getHexString())}else document.body.style.removeProperty("--morph-accent")}function ce(B,re,de,se){le(se);let te=r.portraitMix.value;aiStudio.draw();if(te>.7)aiStudio.drawPortrait(Y,handoff.value);handoff.value===0&&p===1&&u===h&&f===h.item.id&&d!==f&&(d=h.item.id,window.dispatchEvent(new CustomEvent("portraitready",{detail:d})))}function Y(){D(h);let B=S.geometry.instanceCount;S.geometry.instanceCount=h.visible?.count??h.count;let re=s.autoClear;s.autoClear=!1,S.material=E;try{s.render(S,e)}finally{S.geometry.instanceCount=B,S.material=w,s.autoClear=re}}return{prepare:O,select:W,clear:G,render:ce,get presented(){return d},get engaged(){return!!(h||u)}}}function R0(i,e){let t=document.querySelector(".render-stats"),n=t.querySelector("#stat-fps"),s=t.querySelector("#stat-tris"),r=t.querySelector("#stat-count"),a=t.querySelector("#stat-kind"),o=t.querySelector("path"),l=[],c=d=>d>=1e6?(d/1e6).toFixed(2)+"M":d>=1e3?(d/1e3).toFixed(1)+"K":String(d),h=0,u=0;return i.info.autoReset=!1,document.addEventListener("visibilitychange",()=>{h=u=0,l.length=0}),function(){let f=performance.now();if(!h){h=f;return}if(u++,f-h<500)return;let p=1e3*u/(f-h);h=f,u=0;let x=e.uniforms.portraitMix.value>.7,g=x?e.uniforms.targetCount.value:e.count;n.textContent=String(Math.round(p)),s.textContent=c(i.info.render.triangles),r.textContent=c(g),a.textContent=x?"SPLATS":"POINTS",l.push(p),l.length>19&&l.shift();let m=Math.max(60,...l);o.setAttribute("d",l.map((b,S)=>(S?"L":"M")+(55-3*(l.length-1-S))+","+(20-18*b/m).toFixed(1)).join("")),t.hidden=!1}}var B1=.5,k1=4,oR=B1/k1;var lR=Float32Array.from({length:128},(i,e)=>.5-.5*Math.cos(2*Math.PI*e/127));var cR=matchMedia("(pointer: coarse)").matches;Bt();Bt();Bt();var Te={resolution:{value:new he},cameraNear:{value:.1},cameraFar:{value:100},projectionMatrixInverse:{value:new Xe},viewMatrixInverse:{value:new Xe},prevViewProjection:{value:new Xe},jitter:{value:new he},frame:{value:0},time:{value:0},prevTime:{value:0},motionPass:{value:0},envMap:{value:null},envMapMaxLod:{value:0},envIntensity:{value:1},envRotation:{value:new ke},shIrradiance:{value:Array.from({length:9},()=>new I)},lightDirection:{value:new I(.5,1,.3).normalize()},lightColor:{value:new Se(1,1,1)},lightSpecular:{value:1},lightAngularSize:{value:0},lightSheen:{value:1},specularShadow:{value:0},shadowMap:{value:null},shadowMapCmp:{value:null},shadowMatrix:{value:new Xe},shadowMapSize:{value:new he(2048,2048)},shadowLightSize:{value:.05},shadowSoftness:{value:1},shadowBias:{value:5e-4},shadowNormalBias:{value:.02},shadowEnabled:{value:0},shadowMaxRadius:{value:.12},shadowTwoSided:{value:0},shadowTranslucency:{value:0},shadowLayerT:{value:.33},shadowLayerSpacing:{value:.02},shadowMinTexels:{value:0},shadowMask:{value:null},shadowMaskEnabled:{value:0},giMap:{value:null},giEnabled:{value:0},aoIntensity:{value:1},giIntensity:{value:1},aoColor:{value:new Se(0,0,0)},aoPower:{value:1},aoDirect:{value:0},aoMin:{value:0},aoMultiBounce:{value:0},depthTexture:{value:null},giGeoMap:{value:null},occluders:{value:Array.from({length:16},()=>new Tt)},occluderCount:{value:0},occluderStrength:{value:1},occluderReach:{value:4},ssrColor:{value:null},ssrColorValid:{value:0},ssrColorMaxLod:{value:0},ssrEnabled:{value:1},ssrMaxDistance:{value:4},ssrThickness:{value:.03},ssrRoughnessCutoff:{value:.5},ssrEdgeFade:{value:.08},pipelineDebug:{value:0}};Bt();var P0=new pn({visible:!1});function mc(i,e){return!i?.isPipelineMaterial||e==="prepass"&&i.transparent?null:i.getVariant(e)}var Lr=[];function Nr(i,e,t,n,s,r){Lr.length=0,e.traverseVisible(l=>{let c=l.material;if(!c)return;let h=null;if(!r||r(l))if(Array.isArray(c)){let u=c.map(d=>mc(d,n));h=u.some(Boolean)?u.map(d=>d??P0):null}else h=mc(c,n);Lr.push(l,c),l.material=h??P0});let a=e.background,o=e.overrideMaterial;e.background=null,e.overrideMaterial=null;try{s!==void 0&&i.setRenderTarget(s),i.render(e,t)}finally{e.background=a,e.overrideMaterial=o;for(let l=0;l<Lr.length;l+=2)Lr[l].material=Lr[l+1];Lr.length=0}}function gc(i,e,t,n,s){let r=[];e.traverse(a=>{let o=a.material;if(!o)return;let l=null;if(!s||s(a))if(Array.isArray(o)){let c=o.map(h=>mc(h,n)).filter(Boolean);l=c.length?c:null}else l=mc(o,n);r.push(a,o),a.material=l});try{return i.compileAsync(e,t)}finally{for(let a=0;a<r.length;a+=2)r[a].material=r[a+1]}}Bt();Bt();Bt();var V1=new Float64Array(1024);for(let i=0;i<1024;i++)V1[i]=Math.pow(i*.003717127+.0521327014,2.4);var xc=-2,vd=-6,vc=5,G1=22,I0=44,D0=44,H1=46,L0=.035,W1=.82,yc=7,Ga=new I;function q1(i,e){let t=[];for(let p=0;p<=24;p++){let x=p/24;t.push([D0+(vd-D0)*x,xc,1])}let s=24;for(let p=1;p<=s;p++){let x=p/s*Math.PI*.5;t.push([vd-vc*Math.sin(x),xc+vc*(1-Math.cos(x)),1-p/s])}let r=vd-vc,a=xc+vc,o=12;for(let p=1;p<=o;p++)t.push([r,a+(G1-a)*p/o,0]);let l=16,c=[],h=[],u=[];for(let p=0;p<=l;p++){let x=-I0+2*I0*p/l;for(let[g,m,b]of t){c.push(x,m,g);let S=e+(i-e)*b;h.push(S,S,S)}}let d=t.length;for(let p=0;p<l;p++)for(let x=0;x<d-1;x++){let g=p*d+x,m=g+d;u.push(g,m,g+1,m,m+1,g+1)}let f=new Ct;return f.setAttribute("position",new ct(c,3)),f.setAttribute("color",new ct(h,3)),f.setIndex(u),f.computeVertexNormals(),f}function N0(i,e,t,n=1){let s=yc*Math.tan(e),r=2*s*Math.sqrt(n),a=2*s/Math.sqrt(n),o=new zi(r,a,32,32),l=o.attributes.position,c=[],h=0;for(let d=0;d<l.count;d++){let f=2*l.getX(d)/r,p=2*l.getY(d)/a,x=Math.pow(f**4+p**4,.25),g=1-X1(.82,1,x),m=t*(1.15-.3*x*x)*g;c.push(m,m,m),h+=m}o.setAttribute("color",new ct(c,3));let u=new mt(o,null);return u.position.copy(i).multiplyScalar(yc),Math.abs(i.y)>.99&&u.up.set(0,0,-1),u.lookAt(0,0,0),u.updateMatrixWorld(),{mesh:u,power:h/l.count*r*a}}function X1(i,e,t){let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)}function F0(i,e){let t=new xa(e,i.power,0,Math.PI/2,1,2);return t.position.copy(i.mesh.position),t.target.position.set(0,0,0),t.updateMatrixWorld(),t.target.updateMatrixWorld(),t}function U0(i,e){Ga.set(0,xc,0).sub(i);let t=Ga.lengthSq();Ga.normalize();let n=Math.max(-Ga.dot(i.clone().normalize()),0),s=Math.max(-Ga.y,0);return e*n*s/t}function Y1(i){let e=Te;e.envMap.value=i.envMap,e.envMapMaxLod.value=Math.max(i.envMap.mipmaps.length-1,0);for(let t=0;t<9;t++)e.shIrradiance.value[t].copy(i.sh[t]);e.lightDirection.value.copy(i.lightDirection),i.lightColor&&e.lightColor.value.copy(i.lightColor),i.shadowLightSize!==void 0&&(e.shadowLightSize.value=i.shadowLightSize)}async function O0(i,e={}){let t=j1(e),n=new st(1,1,{type:ze}),s=i.getRenderTarget();i.setRenderTarget(n);let r=i.compileAsync(t.scene,new ui);return i.setRenderTarget(s),await r,n.dispose(),$1(i,t,e)}function j1({keyDirection:i=new I(-.55,.72,.45),keyIntensity:e=8,keySize:t=.4,fill:n=.6,fillColor:s=16777215,floor:r=.9,tint:a=16777215,ceiling:o=0,wall:l=W1}){let c=new Se(a),h=i.clone().normalize(),u=new I(-h.x||1,.15,Math.abs(h.z)+.4).normalize(),d=new Xt;d.background=new Se(0,0,0);let f=new pn({color:c,vertexColors:!0,side:Ni}),p=new da({color:c,vertexColors:!0,side:Ni}),x=new pn({color:c.clone().multiplyScalar(L0),side:xi}),g=new mt(new ua(H1,32,16),x),m=new mt(q1(r,l),p),b=N0(h,t,e,.8),S=N0(u,t*1.6,n,.7),w=c.clone().multiply(new Se(s)),E=new pn({color:w,vertexColors:!0,side:Ni});b.mesh.material=f,S.mesh.material=E,d.add(g,m,b.mesh,S.mesh);let T=new pn({color:c.clone().multiplyScalar(o),side:Ni});if(o>0){let A=new mt(new ha(24,48),T);A.position.y=18,A.rotation.x=Math.PI/2,d.add(A)}d.add(F0(b,c),F0(S,w));let v=U0(b.mesh.position,b.power)+U0(S.mesh.position,S.power),y=c.clone().multiplyScalar(r*v*.6),R=c.clone().multiplyScalar(Math.PI*L0+.15*v+1.5*o);return d.add(new ga(R,y,1)),{scene:d,key:b,tintColor:c,keyDir:h,keySize:t,materials:[f,E,p,x,T]}}function $1(i,{scene:e,key:t,tintColor:n,keyDir:s,keySize:r,materials:a},{apply:o=!0,size:l=256}){let c=new Tr(i),h=c.fromScene(e,0,.1,100,{size:l});t.mesh.visible=!1;let u=c.fromScene(e,0,.1,100,{size:l});t.mesh.visible=!0,c.dispose();let d=J1(i,u.texture);u.dispose(),e.traverse(x=>x.geometry?.dispose());for(let x of a)x.dispose();let p={envMap:h.texture,renderTarget:h,sh:d,lightDirection:s,lightColor:n.clone().multiplyScalar(t.power/(yc*yc)),shadowLightSize:Math.tan(r)*.8};return o&&Y1(p),p}var fs=128,zs=64,Z1=()=>new Zt({glslVersion:Ot,depthTest:!1,depthWrite:!1,uniforms:{envMap:{value:null},flip:{value:1},lod:{value:0},size:{value:[fs,zs]}},vertexShader:`
      void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,fragmentShader:`
      uniform samplerCube envMap;
      uniform float flip;
      uniform float lod;
      uniform vec2 size;
      out vec4 fragColor;
      void main() {
        vec2 uv = gl_FragCoord.xy / size;
        float theta = uv.y * 3.141592653589793;
        float phi = uv.x * 6.283185307179586;
        vec3 d = vec3(sin(theta) * cos(phi), cos(theta), sin(theta) * sin(phi));
        fragColor = vec4(textureLod(envMap, vec3(flip * d.x, d.yz), lod).rgb, 1.0);
      }
    `}),K1=[1,2/3,2/3,2/3,1/4,1/4,1/4,1/4,1/4];function J1(i,e){let t=new st(fs,zs,{type:ft,format:pt,minFilter:Ge,magFilter:Ge,depthBuffer:!1,generateMipmaps:!1}),n=Z1();n.uniforms.envMap.value=e,n.uniforms.flip.value=e.isRenderTargetTexture?1:-1,n.uniforms.lod.value=Math.max((e.mipmaps?.length??1)-3,0);let s=new Ct;s.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));let r=new mt(s,n);r.frustumCulled=!1;let a=new Dt,o=i.getRenderTarget();i.setRenderTarget(t),i.render(r,a);let l=new Float32Array(fs*zs*4);i.readRenderTargetPixels(t,0,0,fs,zs,l),i.setRenderTarget(o),t.dispose(),n.dispose(),s.dispose();let c=Array.from({length:9},()=>new I),h=Math.PI/zs,u=2*Math.PI/fs,d=new Array(9);for(let f=0;f<zs;f++){let p=(f+.5)/zs*Math.PI,x=Math.sin(p),g=Math.cos(p),m=x*h*u;for(let b=0;b<fs;b++){let S=(b+.5)/fs*2*Math.PI,w=x*Math.cos(S),E=x*Math.sin(S);Q1(w,g,E,d);let T=(f*fs+b)*4,v=l[T]*m,y=l[T+1]*m,R=l[T+2]*m;for(let P=0;P<9;P++)c[P].x+=v*d[P],c[P].y+=y*d[P],c[P].z+=R*d[P]}}for(let f=0;f<9;f++)c[f].multiplyScalar(K1[f]);return c}function Q1(i,e,t,n){return n[0]=.282095,n[1]=.488603*e,n[2]=.488603*t,n[3]=.488603*i,n[4]=1.092548*i*e,n[5]=1.092548*e*t,n[6]=.315392*(3*t*t-1),n[7]=1.092548*i*t,n[8]=.546274*(i*i-e*e),n}var z0=`
vec3 evalSH(vec3 n) {
  return shIrradiance[0] * 0.282095
    + shIrradiance[1] * (0.488603 * n.y)
    + shIrradiance[2] * (0.488603 * n.z)
    + shIrradiance[3] * (0.488603 * n.x)
    + shIrradiance[4] * (1.092548 * n.x * n.y)
    + shIrradiance[5] * (1.092548 * n.y * n.z)
    + shIrradiance[6] * (0.315392 * (3.0 * n.z * n.z - 1.0))
    + shIrradiance[7] * (1.092548 * n.x * n.z)
    + shIrradiance[8] * (0.546274 * (n.x * n.x - n.y * n.y));
}
`;var _c=`
#ifndef SHADOW_UNIFORMS_DECLARED
#define SHADOW_UNIFORMS_DECLARED
uniform highp sampler2D shadowMap;
uniform highp sampler2DShadow shadowMapCmp;
uniform mat4 shadowMatrix;
uniform vec2 shadowMapSize;
uniform float shadowLightSize;
uniform float shadowSoftness;
uniform float shadowBias;
uniform float shadowNormalBias;
uniform float shadowEnabled;
uniform float shadowMaxRadius;
uniform float shadowTwoSided;
uniform float shadowTranslucency;
uniform float shadowLayerT;
uniform float shadowLayerSpacing;
uniform float shadowMinTexels;
#endif

#ifndef SHADOW_FRAME
#define SHADOW_FRAME frame
#endif
#ifndef SHADOW_BLOCKER_SAMPLES
#define SHADOW_BLOCKER_SAMPLES 24
#endif
#ifndef SHADOW_PCF_SAMPLES
#define SHADOW_PCF_SAMPLES 20
#endif

// Per-pixel white noise: without temporal accumulation it reads as grain, where IGN shows diagonal hatching.
vec2 shadowNoise(vec2 p) {
  uvec3 v = uvec3(ivec3(ivec2(p), int(mod(float(SHADOW_FRAME), 1024.0))));
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x;
  return vec2(v.xy) * (1.0 / 4294967296.0);
}

// getShadow's PCF kernel radius in shadow uv (0 when it returned early), for the mask's blur.
float shadowKernelRadius = 0.0;

vec2 shadowVogel(int i, int n, float phi, float jitter) {
  float r = sqrt((float(i) + jitter) / float(n));
  float a = float(i) * 2.399963229728653 + phi;
  return r * vec2(cos(a), sin(a));
}

// Depth change per shadow uv across the receiver's plane (depth grows away from the light), length capped.
vec2 shadowPlaneGradient(vec3 N, float ndl, float worldPerUV, float worldPerDepth) {
  vec3 X = normalize(vec3(shadowMatrix[0][0], shadowMatrix[1][0], shadowMatrix[2][0]));
  vec3 Y = normalize(vec3(shadowMatrix[0][1], shadowMatrix[1][1], shadowMatrix[2][1]));
  vec2 g = vec2(dot(N, X), dot(N, Y)) / max(ndl, 0.125) * (worldPerUV / worldPerDepth);
  return g;
}

// Compare reference at offset o: follows the plane where it rises toward the light (so wide kernels
// don't self-shadow tilted receivers) but never moves past the receiver where it falls away.
float shadowRef(float zR, vec2 grad, vec2 o, float texel) {
  return zR - shadowBias + min(dot(grad, o), 0.0) - length(grad) * texel;
}

float getShadow(vec3 worldPos, vec3 worldNormal) {
  shadowKernelRadius = 0.0;
  if (shadowEnabled < 0.5) return 1.0;

  // The shadow camera is orthographic with near = 0, so its scale and axis come out of the matrix.
  vec3 row0 = vec3(shadowMatrix[0][0], shadowMatrix[1][0], shadowMatrix[2][0]);
  vec3 row2 = vec3(shadowMatrix[0][2], shadowMatrix[1][2], shadowMatrix[2][2]);
  vec3 L = -normalize(row2);
  float worldPerUV = 2.0 / length(row0);
  float worldPerDepth = 2.0 / length(row2);

  vec3 N = normalize(worldNormal);
  float ndl = dot(N, L);
  if (shadowTwoSided > 0.5 && ndl < 0.0) {
    N = -N;
    ndl = -ndl;
  }
  if (ndl <= 0.0) return 1.0;
  // Normal offset grows with texel size and toward grazing, where acne starts.
  float texelWorld = worldPerUV / shadowMapSize.x;
  vec3 offset = N * (shadowNormalBias + texelWorld * (1.5 + 3.0 * (1.0 - ndl)));
  vec4 sc = shadowMatrix * vec4(worldPos + offset, 1.0);
  vec3 c = sc.xyz / sc.w * 0.5 + 0.5;

  vec2 edge = min(c.xy, 1.0 - c.xy);
  float fade = smoothstep(0.0, 0.02, min(edge.x, edge.y)) * step(0.0, c.z);
  if (fade <= 0.0) return 1.0;

  // Receivers past the far plane compare at it (every caster is nearer); distances use the real depth.
  float zR = min(c.z, 1.0);
  vec2 grad = shadowPlaneGradient(N, ndl, worldPerUV, worldPerDepth);
  vec2 noise = shadowNoise(gl_FragCoord.xy);
  float phi = noise.x * 6.283185307179586;

  // shadowLightSize is tan(angular radius of the light); penumbra grows with the world-space gap.
  // The search covers the widest kernel softness can ask for.
  float texel = 1.0 / shadowMapSize.x;
  float searchRadius = clamp(shadowLightSize * max(shadowSoftness, 1.0) * c.z * worldPerDepth / worldPerUV, texel, shadowMaxRadius);
  searchRadius = max(searchRadius, shadowMinTexels * texel);
  // The receiver's own texel always counts, so a wide search cannot miss a contact blocker.
  float dC = textureLod(shadowMap, c.xy, 0.0).r;
  float blockers = dC < shadowRef(zR, grad, vec2(0.0), texel) ? 1.0 : 0.0;
  float blockerSum = dC * blockers;
  for (int i = 0; i < SHADOW_BLOCKER_SAMPLES; i++) {
    // Radius linear in i (not sqrt): denser near the centre, where small and contact blockers are.
    vec2 o = shadowVogel(i, SHADOW_BLOCKER_SAMPLES, phi, noise.y);
    o *= length(o) * searchRadius;
    float d = textureLod(shadowMap, c.xy + o, 0.0).r;
    if (d < shadowRef(zR, grad, o, texel)) {
      blockerSum += d;
      blockers += 1.0;
    }
  }
  if (blockers == 0.0) return 1.0;
  float zB = blockerSum / blockers;

  float penumbra = (c.z - zB) * worldPerDepth * shadowLightSize / worldPerUV;
  float radius = clamp(penumbra * shadowSoftness, texel, shadowMaxRadius);
  radius = max(radius, shadowMinTexels * texel);
  shadowKernelRadius = radius;

  // Hardware comparison: each tap is a bilinear 2x2 PCF. Zero gradients (not textureLod) keep
  // ANGLE/D3D from emitting a gradient sample inside divergent flow.
  float lit = 0.0;
  for (int i = 0; i < SHADOW_PCF_SAMPLES; i++) {
    vec2 o = shadowVogel(i, SHADOW_PCF_SAMPLES, phi, noise.y) * radius;
    lit += textureGrad(shadowMapCmp, vec3(c.xy + o, shadowRef(zR, grad, o, texel)), vec2(0.0), vec2(0.0));
  }
  float result = mix(1.0, lit / float(SHADOW_PCF_SAMPLES), fade);
  if (shadowTranslucency > 0.0) {
    // Thin layers close above pass some light: one layer per shadowLayerSpacing of gap to the blockers.
    vec4 s0 = shadowMatrix * vec4(worldPos, 1.0);
    float layers = max(1.0, (s0.z / s0.w * 0.5 + 0.5 - zB) * worldPerDepth / shadowLayerSpacing);
    result = mix(result, result + (1.0 - result) * pow(shadowLayerT, layers), shadowTranslucency * fade);
  }
  // Near the terminator direct light is ~0 anyway, and fading hides acne; only for blockers a few
  // texels away (self-shadowing), so shadows cast on receivers under a low light keep their strength.
  float selfShadow = 1.0 - smoothstep(2.0, 6.0, (c.z - zB) * worldPerDepth / texelWorld);
  return mix(1.0, result, mix(1.0, smoothstep(0.0, 0.12, ndl), selfShadow));
}

// Noise-free fixed-radius PCF (12 taps), for soft secondary terms that are never denoised.
float getShadowFixed(vec3 worldPos, vec3 worldNormal, float radiusTexels) {
  if (shadowEnabled < 0.5) return 1.0;
  vec3 row0 = vec3(shadowMatrix[0][0], shadowMatrix[1][0], shadowMatrix[2][0]);
  vec3 row2 = vec3(shadowMatrix[0][2], shadowMatrix[1][2], shadowMatrix[2][2]);
  vec3 L = -normalize(row2);
  float worldPerUV = 2.0 / length(row0);
  float worldPerDepth = 2.0 / length(row2);
  vec3 N = normalize(worldNormal);
  float ndl = dot(N, L);
  if (ndl <= 0.0) return 1.0;
  float texelWorld = worldPerUV / shadowMapSize.x;
  vec3 offset = N * (shadowNormalBias + texelWorld * (1.5 + 3.0 * (1.0 - ndl)));
  vec4 sc = shadowMatrix * vec4(worldPos + offset, 1.0);
  vec3 c = sc.xyz / sc.w * 0.5 + 0.5;
  vec2 edge = min(c.xy, 1.0 - c.xy);
  float fade = smoothstep(0.0, 0.02, min(edge.x, edge.y)) * step(0.0, c.z);
  if (fade <= 0.0) return 1.0;
  float zR = min(c.z, 1.0);
  vec2 grad = shadowPlaneGradient(N, ndl, worldPerUV, worldPerDepth);
  float radius = radiusTexels / shadowMapSize.x;
  float lit = 0.0;
  for (int i = 0; i < 12; i++) {
    vec2 o = shadowVogel(i, 12, 0.0, 0.5) * radius;
    lit += textureGrad(shadowMapCmp, vec3(c.xy + o, shadowRef(zR, grad, o, 1.0 / shadowMapSize.x)), vec2(0.0), vec2(0.0));
  }
  return mix(1.0, lit / 12.0, fade * smoothstep(0.0, 0.12, ndl));
}
`;var Yn=`
precision highp float;
precision highp int;
precision highp sampler2D;

#define GI_PI 3.14159265358979
#define GI_HALF_PI 1.57079632679490

uniform vec2 fullRes;
uniform vec2 halfRes;
uniform vec4 projInfo;  // P00, P11, P20 - P30, P21 - P31
uniform vec2 depthInfo; // P22, P32
uniform float isOrtho;

// Ortho depth is measured from the near plane (+1e-3) so it stays > 0; 0 marks background.
float linearDepth(float d) {
  float ndc = d * 2.0 - 1.0;
  return isOrtho > 0.5 ? (-1.0 - ndc) / depthInfo.x + 1e-3 : depthInfo.y / (ndc + depthInfo.x);
}

vec3 viewPosition(vec2 uv, float z) {
  vec2 xy = (uv * 2.0 - 1.0 + projInfo.zw) / projInfo.xy * (isOrtho > 0.5 ? 1.0 : z);
  return vec3(xy, -z);
}

vec2 halfToUv(ivec2 h) {
  return (vec2(h * 2) + 0.5) / fullRes;
}

ivec2 halfToFull(ivec2 h) {
  return min(h * 2, ivec2(fullRes) - 1);
}

vec2 octEncode(vec3 n) {
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  if (n.z < 0.0) {
    vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
    n.xy = (1.0 - abs(n.yx)) * s;
  }
  return n.xy;
}

vec3 octDecode(vec2 e) {
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  float t = max(-n.z, 0.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.y += n.y >= 0.0 ? -t : t;
  return normalize(n);
}

// The half-res geometry is x = linear depth, y = oct normal as two exact 12-bit integers.
float packNormal(vec3 n) {
  vec2 q = round(clamp(octEncode(n) * 0.5 + 0.5, 0.0, 1.0) * 4095.0);
  return q.x * 4096.0 + q.y;
}

vec3 unpackNormal(float v) {
  float a = floor(v / 4096.0);
  return octDecode(vec2(a, v - a * 4096.0) / 4095.0 * 2.0 - 1.0);
}

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
`,bc=`
in vec3 position;
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,B0=`${Yn}
uniform sampler2D tDepth;
uniform sampler2D tNormalVelocity;
uniform mat4 uViewInverse;

layout(location = 0) out vec4 outGeo;

void main() {
  ivec2 p = halfToFull(ivec2(gl_FragCoord.xy));
  float d = texelFetch(tDepth, p, 0).r;
  if (d >= 1.0) {
    outGeo = vec4(0.0);
    return;
  }
  vec3 nv = octDecode(texelFetch(tNormalVelocity, p, 0).xy);
  vec3 nw = normalize(mat3(uViewInverse) * nv);
  outGeo = vec4(linearDepth(d), packNormal(nw), 0.0, 0.0);
}
`,k0=`${Yn}
uniform sampler2D tGeo;
uniform sampler2D tNormalVelocity;
uniform sampler2D tPrevColor;
uniform mat4 uView;
uniform float radius;
uniform float thickness;
uniform float thicknessScale;
uniform vec2 depthFade;
uniform float maxRadiusPixels;
uniform float radianceClamp;
uniform float prevColorValid;
uniform float noiseFrame;
uniform int slices;
uniform int steps;
#ifdef GI_SKIP
uniform sampler2D tSkip;
#endif

layout(location = 0) out vec4 outGI;

uint popCount(uint v) {
  v = v - ((v >> 1u) & 0x55555555u);
  v = (v & 0x33333333u) + ((v >> 2u) & 0x33333333u);
  return (((v + (v >> 4u)) & 0x0F0F0F0Fu) * 0x01010101u) >> 24u;
}

// acos to ~7e-5 rad (Abramowitz & Stegun 4.4.45), far cheaper than the built-in.
float fastAcos(float x) {
  float a = abs(x);
  float r = (((-0.0187293 * a + 0.0742610) * a - 0.2121144) * a + 1.5707288) * sqrt(1.0 - a);
  return x < 0.0 ? GI_PI - r : r;
}
vec2 fastAcos(vec2 x) { return vec2(fastAcos(x.x), fastAcos(x.y)); }

// Cosine-weighted slice measure (GTAO arc integral) from the view vector to angle x.
float arc(float x, float n, float cn, float sn) {
  return sign(x) * (cn - cos(2.0 * x - n) + 2.0 * x * sn) * 0.25;
}

void main() {
  ivec2 h = ivec2(gl_FragCoord.xy);
  vec4 g = texelFetch(tGeo, h, 0);
  if (g.x <= 0.0) {
    outGI = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

#ifdef GI_SKIP
  if (texelFetch(tSkip, h / 8, 0).r > 0.5) {
    outGI = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
#endif
  vec3 P = viewPosition(halfToUv(h), g.x);
  vec3 N = normalize(mat3(uView) * unpackNormal(g.y));
  vec3 V = isOrtho > 0.5 ? vec3(0.0, 0.0, 1.0) : normalize(-P);

  float screenR = radius * projInfo.y * 0.5 * halfRes.y / (isOrtho > 0.5 ? 1.0 : g.x);
  // Where the march is cut short on screen, the cut is jittered per pixel and frame, so it accumulates into a ramp.
  float cut = ign(gl_FragCoord.xy + 5.588238 * mod(noiseFrame, 64.0) + vec2(13.0, 71.0));
  screenR = min(screenR, maxRadiusPixels * mix(0.35, 1.0, cut));
  // Far away the march covers too few texels to resolve depth; fade to neutral.
  float fade = (1.0 - smoothstep(depthFade.x, depthFade.y, g.x)) * smoothstep(1.0, 3.0, screenR);
  if (fade <= 0.0) {
    outGI = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  float thick = thickness * (1.0 + thicknessScale * g.x);

  vec2 noiseCoord = gl_FragCoord.xy + 5.588238 * mod(noiseFrame, 64.0);
  float n0 = ign(noiseCoord);
  float n1 = ign(noiseCoord + vec2(47.0, 17.0));

  vec3 gi = vec3(0.0);
  float vis = 0.0;
  float wsum = 0.0;

  for (int i = 0; i < slices; i++) {
    float phi = (float(i) + n0) * GI_PI / float(slices);
    vec3 dir = vec3(cos(phi), sin(phi), 0.0);
    vec3 orthoDir = dir - dot(dir, V) * V;
    vec3 axis = normalize(cross(orthoDir, V));
    vec3 projN = N - axis * dot(N, axis);
    float projLen = length(projN);
    if (projLen < 1e-4) continue;

    float n = sign(dot(orthoDir, projN)) * fastAcos(clamp(dot(projN, V) / projLen, 0.0, 1.0));
    float cn = cos(n);
    float sn = sin(n);
    float lo = arc(n - GI_HALF_PI, n, cn, sn);
    float total = max(cn + n * sn, 1e-4);

    uint occluded = 0u;
    vec3 sliceGI = vec3(0.0);

    for (int side = 0; side < 2; side++) {
      float sd = side == 0 ? 1.0 : -1.0;
      for (int s = 0; s < steps; s++) {
        float t = (float(s) + n1) / float(steps);
        float off = 1.0 + t * t * (screenR - 1.0);
        ivec2 sh = ivec2(floor(gl_FragCoord.xy + dir.xy * sd * off));
        if (any(lessThan(sh, ivec2(0))) || any(greaterThanEqual(sh, ivec2(halfRes)))) break;
        if (sh == h) continue;

        vec4 sg = texelFetch(tGeo, sh, 0);
        if (sg.x <= 0.0) continue;

        vec2 suv = halfToUv(sh);
        vec3 delta = viewPosition(suv, sg.x) - P;
        float dist = length(delta);
        if (dist < 1e-5) continue;

        // Stochastic falloff over the outer half of the radius; temporal accumulation smooths it.
        float rnd = fract(n1 * 7.13 + float(s) * 0.618034 + float(side) * 0.5 + float(i) * 0.31);
        if (dist > radius * mix(0.5, 1.0, rnd)) continue;

        vec3 deltaDir = delta / dist;
        vec2 fb = vec2(dot(deltaDir, V), dot(normalize(delta - V * thick), V));
        fb = sd * fastAcos(clamp(fb, -1.0, 1.0));
        fb = clamp(fb, n - GI_HALF_PI, n + GI_HALF_PI);
        vec2 u = vec2(arc(fb.x, n, cn, sn), arc(fb.y, n, cn, sn));
        u = clamp((u - lo) / total, 0.0, 1.0);

        uint start = uint(round(min(u.x, u.y) * 32.0));
        uint end = uint(round(max(u.x, u.y) * 32.0));
        uint count = end - start;
        uint mask = count > 0u ? (0xFFFFFFFFu >> (32u - count)) << start : 0u;

        uint fresh = popCount(mask & ~occluded);
        if (fresh > 0u && prevColorValid > 0.5) {
          vec2 vel = texelFetch(tNormalVelocity, halfToFull(sh), 0).zw;
          vec2 puv = suv - 0.5 * vel;
          if (all(greaterThanEqual(puv, vec2(0.0))) && all(lessThanEqual(puv, vec2(1.0)))) {
            vec3 L = max(textureLod(tPrevColor, puv, 0.0).rgb, vec3(0.0));
            float peak = max(max(L.r, L.g), L.b);
            L *= min(1.0, radianceClamp / max(peak, 1e-4));
            vec3 Ns = mat3(uView) * unpackNormal(sg.y);
            float facing = clamp(dot(Ns, -deltaDir), 0.0, 1.0);
            sliceGI += L * facing * float(fresh) / 32.0;
          }
        }
        occluded |= mask;
      }
    }

    float w = projLen * total;
    vis += w * (1.0 - float(popCount(occluded)) / 32.0);
    gi += w * sliceGI;
    wsum += w;
  }

  vec4 r = wsum > 0.0 ? vec4(gi / wsum, vis / wsum) : vec4(0.0, 0.0, 0.0, 1.0);
  outGI = mix(vec4(0.0, 0.0, 0.0, 1.0), r, fade);
}
`,V0=`${Yn}
uniform sampler2D tGeo;
uniform mat4 uView;

layout(location = 0) out vec4 outTile;

void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * 8;
  ivec2 hs = ivec2(halfRes) - 1;
  ivec2 rt = min(base + 4, hs);
  vec4 ref = texelFetch(tGeo, rt, 0);
  if (ref.x <= 0.0) {
    for (int i = 0; i < 64; i++) {
      ivec2 t = min(base + ivec2(i & 7, i >> 3), hs);
      vec4 g = texelFetch(tGeo, t, 0);
      if (g.x > 0.0) {
        ref = g;
        rt = t;
        break;
      }
    }
    if (ref.x <= 0.0) {
      outTile = vec4(0.0);
      return;
    }
  }
  vec3 P0 = viewPosition(halfToUv(rt), ref.x);
  vec3 N0 = mat3(uView) * unpackNormal(ref.y);
  for (int i = 0; i < 64; i++) {
    ivec2 t = min(base + ivec2(i & 7, i >> 3), hs);
    vec4 g = texelFetch(tGeo, t, 0);
    if (g.x <= 0.0) continue;
    vec3 P = viewPosition(halfToUv(t), g.x);
    vec3 N = mat3(uView) * unpackNormal(g.y);
    if (dot(N, N0) < 0.998 || abs(dot(N0, P - P0)) > 0.02 * length(P - P0) + 1e-4 * g.x) {
      outTile = vec4(0.0, 0.0, 0.0, -1.0);
      return;
    }
  }
  outTile = vec4(P0, ref.y);
}
`,G0=`${Yn}
uniform sampler2D tTile;
uniform mat4 uView;
uniform float radius;
uniform float maxRadiusPixels;

layout(location = 0) out vec4 outSkip;

void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec2 ts = textureSize(tTile, 0) - 1;
  vec4 own = texelFetch(tTile, c, 0);
  if (own.w < 0.0) {
    outSkip = vec4(0.0);
    return;
  }
  if (own.z == 0.0) {
    outSkip = vec4(1.0);
    return;
  }
  vec3 P0 = own.xyz;
  vec3 N0 = mat3(uView) * unpackNormal(own.w);
  float z = isOrtho > 0.5 ? 1.0 : -P0.z;
  // Trace radius in half-res texels, with margin for depth across the tile.
  float screenR = min(radius * projInfo.y * 0.5 * halfRes.y / (z * 0.8), maxRadiusPixels);
  int R = int(ceil(screenR / 8.0)) + 1;
  for (int y = -R; y <= R; y++) {
    for (int x = -R; x <= R; x++) {
      vec4 t = texelFetch(tTile, clamp(c + ivec2(x, y), ivec2(0), ts), 0);
      if (t.w < 0.0) {
        outSkip = vec4(0.0);
        return;
      }
      if (t.z == 0.0) continue;
      vec3 d = t.xyz - P0;
      vec3 N = mat3(uView) * unpackNormal(t.w);
      // Neighbouring planes must match and rise no more than ~3 degrees above this one.
      if (dot(N, N0) < 0.998 || dot(N0, d) > 0.05 * length(d) + 1e-4 * z) {
        outSkip = vec4(0.0);
        return;
      }
    }
  }
  outSkip = vec4(1.0);
}
`,Mc=`${Yn}
uniform sampler2D tCurrent;
uniform sampler2D tGeo;
uniform sampler2D tHistory;
uniform sampler2D tHistoryGeo;
uniform sampler2D tNormalVelocity;
uniform mat4 uView;
uniform mat4 uViewInverse;
uniform mat4 uPrevViewProjection;
uniform float historyValid;
uniform float maxHistory;
uniform float depthTolerance;
uniform float normalThreshold;
uniform float historyClamp;

layout(location = 0) out vec4 outAccum;
layout(location = 1) out vec4 outGeo;

void main() {
  ivec2 h = ivec2(gl_FragCoord.xy);
  vec4 g = texelFetch(tGeo, h, 0);
  vec4 cur = texelFetch(tCurrent, h, 0);
  if (g.x <= 0.0) {
    outAccum = vec4(0.0, 0.0, 0.0, 1.0);
    outGeo = vec4(0.0);
    return;
  }

  vec4 hist = vec4(0.0);
  float len = 0.0;

  if (historyValid > 0.5) {
    vec2 uv = halfToUv(h);
    vec2 vel = texelFetch(tNormalVelocity, halfToFull(h), 0).zw;
    vec2 puv = uv - 0.5 * vel;

    vec3 P = viewPosition(uv, g.x);
    vec3 nw = unpackNormal(g.y);
    vec3 V = isOrtho > 0.5 ? vec3(0.0, 0.0, 1.0) : normalize(-P);
    float expectZ = g.x;
    vec4 pc = uPrevViewProjection * (uViewInverse * vec4(P, 1.0));
    if (isOrtho > 0.5) expectZ = max((-1.0 - pc.z / pc.w) / depthInfo.x + 1e-3, 1e-3);
    else if (pc.w > 0.0) expectZ = pc.w;
    // Grazing surfaces change depth fast across a texel, so widen the tolerance there.
    float grazing = max(abs(dot(mat3(uView) * nw, V)), 0.05);
    float tol = depthTolerance / grazing;

    vec2 f = (puv * fullRes - 0.5) * 0.5;
    ivec2 b = ivec2(floor(f));
    vec2 fr = f - vec2(b);
    float wsum = 0.0;
    for (int i = 0; i < 4; i++) {
      ivec2 o = ivec2(i & 1, i >> 1);
      ivec2 t = b + o;
      if (any(lessThan(t, ivec2(0))) || any(greaterThanEqual(t, ivec2(halfRes)))) continue;
      vec4 hg = texelFetch(tHistoryGeo, t, 0);
      if (hg.x <= 0.0) continue;
      vec2 bw2 = mix(1.0 - fr, fr, vec2(o));
      float dz = abs(hg.x - expectZ) / expectZ;
      float wd = clamp(1.0 - dz / tol, 0.0, 1.0);
      float wn = step(normalThreshold, dot(unpackNormal(hg.y), nw));
      float w = bw2.x * bw2.y * wd * wn;
      hist += texelFetch(tHistory, t, 0) * w;
      len += hg.w * w;
      wsum += w;
    }
    if (wsum > 1e-3) {
      hist /= wsum;
      len = len / wsum * clamp(wsum * 2.0, 0.0, 1.0);
    } else {
      len = 0.0;
    }
    // Variance clipping against this frame's 3x3 neighbourhood, so history from moving casters can't trail.
    if (historyClamp > 0.0 && len > 0.0) {
      vec4 m1 = vec4(0.0);
      vec4 m2 = vec4(0.0);
      float n = 0.0;
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          ivec2 t = clamp(h + ivec2(x, y), ivec2(0), ivec2(halfRes) - 1);
          if (texelFetch(tGeo, t, 0).x <= 0.0) continue;
          vec4 c = texelFetch(tCurrent, t, 0);
          m1 += c;
          m2 += c * c;
          n += 1.0;
        }
      }
      m1 /= n;
      vec4 sigma = sqrt(max(m2 / n - m1 * m1, 0.0));
      hist = clamp(hist, m1 - historyClamp * sigma, m1 + historyClamp * sigma);
    }
  }

  len = min(len + 1.0, maxHistory);
  outAccum = mix(hist, cur, 1.0 / len);
  outGeo = vec4(g.xy, 0.0, len);
}
`,wc=`${Yn}
uniform sampler2D tInput;
uniform sampler2D tGeo;
uniform mat4 uView;
uniform float stepSize;
uniform float planeSigma;
uniform float normalPower;
#ifdef GI_SKIP
uniform sampler2D tSkip;
uniform int skipReach;
#endif

layout(location = 0) out vec4 outGI;

void main() {
  ivec2 h = ivec2(gl_FragCoord.xy);
  vec4 g = texelFetch(tGeo, h, 0);
  if (g.x <= 0.0) {
    outGI = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

#ifdef GI_SKIP
  // Skipped tiles as far as this and the earlier passes reach: every tap is vec4(0, 0, 0, 1) already.
  ivec2 tc = h / 8;
  ivec2 ts = textureSize(tSkip, 0) - 1;
  float skip = skipReach > 0 ? 1.0 : 0.0;
  for (int y = -skipReach; y <= skipReach; y++)
    for (int x = -skipReach; x <= skipReach; x++) skip = min(skip, texelFetch(tSkip, clamp(tc + ivec2(x, y), ivec2(0), ts), 0).r);
  if (skip > 0.5) {
    outGI = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
#endif
  vec3 P = viewPosition(halfToUv(h), g.x);
  vec3 nw = unpackNormal(g.y);
  vec3 nv = mat3(uView) * nw;
  float k[3] = float[3](0.375, 0.25, 0.0625);
  int st = int(stepSize);
  float sigma = max(planeSigma * stepSize * g.x, 1e-6);
#ifdef PENUMBRA_LIMIT
  // Shadow mask: taps stay within the PCF kernel radius (.g), so hard and contact edges aren't smeared.
  float reach = max(texelFetch(tInput, h, 0).g, 0.5);
#endif

  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      ivec2 t = h + ivec2(x, y) * st;
      if (any(lessThan(t, ivec2(0))) || any(greaterThanEqual(t, ivec2(halfRes)))) continue;
#ifdef PENUMBRA_LIMIT
      if (float(max(abs(x), abs(y)) * st) > reach) continue;
#endif
      vec4 tg = texelFetch(tGeo, t, 0);
      if (tg.x <= 0.0) continue;
      vec3 Pt = viewPosition(halfToUv(t), tg.x);
      float plane = abs(dot(nv, Pt - P));
      float wd = exp(-plane / sigma);
      float wn = pow(max(dot(nw, unpackNormal(tg.y)), 0.0), normalPower);
      float w = k[abs(x)] * k[abs(y)] * wd * wn;
      sum += texelFetch(tInput, t, 0) * w;
      wsum += w;
    }
  }
  outGI = wsum > 1e-6 ? sum / wsum : texelFetch(tInput, h, 0);
}
`,H0=`${Yn}
uniform sampler2D tInput;
uniform sampler2D tMask;
uniform sampler2D tGeo;
uniform mat4 uView;
uniform float stepSize;
uniform float planeSigma;
uniform float normalPower;
#ifdef GI_SKIP
uniform sampler2D tSkip;
uniform int skipReach;
#endif

layout(location = 0) out vec4 outGI;
layout(location = 1) out vec4 outMask;

void main() {
  ivec2 h = ivec2(gl_FragCoord.xy);
  vec4 g = texelFetch(tGeo, h, 0);
  if (g.x <= 0.0) {
    outGI = vec4(0.0, 0.0, 0.0, 1.0);
    outMask = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  bool giSkip = false;
#ifdef GI_SKIP
  ivec2 tc = h / 8;
  ivec2 ts = textureSize(tSkip, 0) - 1;
  float skip = skipReach > 0 ? 1.0 : 0.0;
  for (int y = -skipReach; y <= skipReach; y++)
    for (int x = -skipReach; x <= skipReach; x++) skip = min(skip, texelFetch(tSkip, clamp(tc + ivec2(x, y), ivec2(0), ts), 0).r);
  giSkip = skip > 0.5;
#endif
  vec3 P = viewPosition(halfToUv(h), g.x);
  vec3 nw = unpackNormal(g.y);
  vec3 nv = mat3(uView) * nw;
  float k[3] = float[3](0.375, 0.25, 0.0625);
  int st = int(stepSize);
  float sigma = max(planeSigma * stepSize * g.x, 1e-6);
  float reach = max(texelFetch(tMask, h, 0).g, 0.5);

  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  vec4 msum = vec4(0.0);
  float mwsum = 0.0;
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      ivec2 t = h + ivec2(x, y) * st;
      if (any(lessThan(t, ivec2(0))) || any(greaterThanEqual(t, ivec2(halfRes)))) continue;
      bool inMask = !(float(max(abs(x), abs(y)) * st) > reach);
      if (giSkip && !inMask) continue;
      vec4 tg = texelFetch(tGeo, t, 0);
      if (tg.x <= 0.0) continue;
      vec3 Pt = viewPosition(halfToUv(t), tg.x);
      float plane = abs(dot(nv, Pt - P));
      float wd = exp(-plane / sigma);
      float wn = pow(max(dot(nw, unpackNormal(tg.y)), 0.0), normalPower);
      float w = k[abs(x)] * k[abs(y)] * wd * wn;
      if (!giSkip) {
        sum += texelFetch(tInput, t, 0) * w;
        wsum += w;
      }
      if (inMask) {
        msum += texelFetch(tMask, t, 0) * w;
        mwsum += w;
      }
    }
  }
  outGI = giSkip ? vec4(0.0, 0.0, 0.0, 1.0) : wsum > 1e-6 ? sum / wsum : texelFetch(tInput, h, 0);
  outMask = mwsum > 1e-6 ? msum / mwsum : texelFetch(tMask, h, 0);
}
`,W0=`
#ifndef GI_CHUNK
#define GI_CHUNK
#ifndef PIPELINE_FRAG_Z
#define PIPELINE_FRAG_Z gl_FragCoord.z
#endif
uniform sampler2D giMap;
uniform float giEnabled;
uniform sampler2D depthTexture;
uniform highp sampler2D giGeoMap;
#ifndef PIPELINE_CAMERA_UNIFORMS
#define PIPELINE_CAMERA_UNIFORMS
uniform float cameraNear;
uniform float cameraFar;
#endif

float giLinearDepth(float d) {
  return isOrthographic
    ? d * (cameraFar - cameraNear) + 1e-3
    : cameraNear * cameraFar / (cameraFar - d * (cameraFar - cameraNear));
}

vec3 giOctDecode(vec2 e) {
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  float t = max(-n.z, 0.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.y += n.y >= 0.0 ? -t : t;
  return normalize(n);
}

vec3 giUnpackNormal(float v) {
  float a = floor(v / 4096.0);
  return giOctDecode(vec2(a, v - a * 4096.0) / 4095.0 * 2.0 - 1.0);
}

// Depth tolerance for giUpsample; widens with the pixel's own depth slope (half-res texels are 2 px
// apart). Call it in uniform control flow (it uses derivatives).
float giDepthTolerance() {
  float z = giLinearDepth(PIPELINE_FRAG_Z);
  return 0.02 * z + 2.0 * fwidth(z);
}

// Upsampling weights for half-res buffers laid out like giGeoMap, so several maps can share them:
// bilinear over the four texels around this pixel, weighted by depth and normal similarity; when
// none match, the best texel of the 3x3. match is 1 when a texel matched this pixel, else the
// fallback's weight (thin geometry missing from the half-res buffer gets a low match).
struct GIUpsample {
  ivec2 t0, t1, t2, t3;
  vec4 w;
  float match;
};

GIUpsample giUpsampleWeights(vec3 worldNormal, float zTol) {
  GIUpsample u = GIUpsample(ivec2(0), ivec2(0), ivec2(0), ivec2(0), vec4(0.0), 1.0);
  ivec2 hs = textureSize(giGeoMap, 0);
  float z = giLinearDepth(PIPELINE_FRAG_Z);
  // A zero normal (the no-argument overload) disables the normal weight.
  bool useN = dot(worldNormal, worldNormal) > 0.0;
  vec3 n = useN ? normalize(worldNormal) : vec3(0.0);
  vec2 f = (gl_FragCoord.xy - 0.5) * 0.5;
  ivec2 b = ivec2(floor(f));
  vec2 fr = f - vec2(b);
  u.t0 = clamp(b, ivec2(0), hs - 1);
  u.t1 = clamp(b + ivec2(1, 0), ivec2(0), hs - 1);
  u.t2 = clamp(b + ivec2(0, 1), ivec2(0), hs - 1);
  u.t3 = clamp(b + ivec2(1, 1), ivec2(0), hs - 1);
  ivec2 ts[4] = ivec2[4](u.t0, u.t1, u.t2, u.t3);
  float ws[4] = float[4](0.0, 0.0, 0.0, 0.0);
  for (int i = 0; i < 4; i++) {
    ivec2 o = ivec2(i & 1, i >> 1);
    vec4 g = texelFetch(giGeoMap, ts[i], 0);
    float dz = abs(g.x - z) / zTol;
    float wn = useN ? pow(max(dot(n, giUnpackNormal(g.y)), 0.0), 8.0) : 1.0;
    vec2 bw = mix(1.0 - fr, fr, vec2(o));
    ws[i] = bw.x * bw.y * exp(-dz) * wn;
  }
  u.w = vec4(ws[0], ws[1], ws[2], ws[3]);
  float wsum = ws[0] + ws[1] + ws[2] + ws[3];
  if (wsum > 0.02) {
    u.w /= wsum;
  } else {
    float bestW = 0.0;
    ivec2 best = u.t0;
    ivec2 c = ivec2(round(f));
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        ivec2 t = clamp(c + ivec2(x, y), ivec2(0), hs - 1);
        vec4 g = texelFetch(giGeoMap, t, 0);
        float dz = abs(g.x - z) / zTol;
        float wn = useN ? pow(max(dot(n, giUnpackNormal(g.y)), 0.0), 8.0) : 1.0;
        float w = exp(-dz) * (0.05 + wn);
        if (w > bestW) {
          bestW = w;
          best = t;
        }
      }
    }
    u.t0 = best;
    u.t1 = best;
    u.t2 = best;
    u.t3 = best;
    u.w = vec4(bestW > 0.0 ? 1.0 : 0.0, 0.0, 0.0, 0.0);
    u.match = bestW;
  }
  return u;
}

vec4 giUpsampleApply(sampler2D map, GIUpsample u) {
  vec4 r = vec4(0.0, 0.0, 0.0, 1.0);
  if (u.w.y + u.w.z + u.w.w > 0.0) r = texelFetch(map, u.t0, 0) * u.w.x + texelFetch(map, u.t1, 0) * u.w.y + texelFetch(map, u.t2, 0) * u.w.z + texelFetch(map, u.t3, 0) * u.w.w;
  else if (u.w.x > 0.0) r = texelFetch(map, u.t0, 0);
  return r;
}

vec4 giUpsample(sampler2D map, vec3 worldNormal, float zTol, out float match) {
  GIUpsample u = giUpsampleWeights(worldNormal, zTol);
  match = u.match;
  return giUpsampleApply(map, u);
}

vec4 giUpsample(sampler2D map, vec3 worldNormal, float zTol) {
  float match;
  return giUpsample(map, worldNormal, zTol, match);
}

vec4 giUpsample(sampler2D map, vec3 worldNormal) {
  return giUpsample(map, worldNormal, giDepthTolerance());
}

vec4 sampleGI(vec3 worldNormal, float zTol) {
  if (giEnabled < 0.5) return vec4(0.0, 0.0, 0.0, 1.0);
  return giUpsample(giMap, worldNormal, zTol);
}

vec4 sampleGI(GIUpsample u) {
  if (giEnabled < 0.5) return vec4(0.0, 0.0, 0.0, 1.0);
  return giUpsampleApply(giMap, u);
}

vec4 sampleGI(vec3 worldNormal) {
  return sampleGI(worldNormal, giDepthTolerance());
}

vec4 sampleGI() {
  return sampleGI(vec3(0.0));
}
#endif
`;var q0=`
#ifndef SSR_CHUNK
#define SSR_CHUNK
#define SSR_PROBES 24
#define SSR_ITERATIONS 5
#define SSR_BIG 1e20
#ifndef PIPELINE_PROJECTION_MATRIX
#define PIPELINE_PROJECTION_MATRIX
uniform mat4 projectionMatrix;
#endif
uniform sampler2D ssrColor;
uniform float ssrColorValid;
uniform float ssrColorMaxLod;
uniform float ssrEnabled;
uniform float ssrMaxDistance;
uniform float ssrThickness;
uniform float ssrRoughnessCutoff;
uniform float ssrEdgeFade;

// View-space depth (-z) of a giGeoMap texel; 0 is the background.
float ssrTexelDepth(float g) {
  return g <= 0.0 ? 0.0 : isOrthographic ? g + cameraNear - 1e-3 : g;
}

vec3 ssrViewFromUv(vec2 uv, float d) {
  vec2 ndc = uv * 2.0 - 1.0;
  float p00 = projectionMatrix[0][0], p11 = projectionMatrix[1][1];
  if (isOrthographic) return vec3((ndc.x - projectionMatrix[3][0]) / p00, (ndc.y - projectionMatrix[3][1]) / p11, -d);
  return vec3((ndc.x + projectionMatrix[2][0]) * d / p00, (ndc.y + projectionMatrix[2][1]) * d / p11, -d);
}

vec2 ssrUvFromView(vec3 p) {
  vec4 c = projectionMatrix * vec4(p, 1.0);
  return c.xy / c.w * 0.5 + 0.5;
}

// A depth-buffer facet: the plane through a texel's centre point with its normal, turned to face the camera.
struct SSRFacet {
  vec3 n;
  vec3 p;
  float d;
  ivec2 tx;
};

SSRFacet ssrFacet(ivec2 tx) {
  vec4 g = texelFetch(giGeoMap, tx, 0);
  SSRFacet f;
  f.tx = tx;
  f.d = ssrTexelDepth(g.x);
  vec2 uv = (vec2(tx * 2) + 0.5) / resolution;
  f.p = ssrViewFromUv(uv, f.d);
  f.n = normalize(mat3(viewMatrix) * giUnpackNormal(g.y));
  bool away = isOrthographic ? f.n.z < 0.0 : dot(f.n, f.p) > 0.0;
  f.n = away ? -f.n : f.n;
  return f;
}

ivec2 ssrTexel(vec2 uv) {
  ivec2 hs = textureSize(giGeoMap, 0);
  return clamp(ivec2(floor(uv * resolution * 0.5)), ivec2(0), hs - 1);
}

// Depth where the view ray through uv meets the facet's plane.
float ssrFacetDepth(vec2 uv, SSRFacet f) {
  if (isOrthographic) {
    vec3 o = ssrViewFromUv(uv, 0.0);
    float dn = -f.n.z;
    return abs(dn) > 1e-4 ? dot(f.n, f.p - o) / dn : f.d;
  }
  float dn = dot(f.n, ssrViewFromUv(uv, 1.0));
  return abs(dn) > 1e-4 ? dot(f.n, f.p) / dn : f.d;
}

// Tangent of the half-angle of a roughness's specular cone (Phong-equivalent lobe).
float ssrConeTangent(float rough) {
  float a = rough * rough;
  float n = 2.0 / max(a * a, 1e-8) - 2.0;
  float c = pow(0.244, 1.0 / (n + 1.0));
  return sqrt(max(1.0 - c * c, 0.0)) / c;
}

// rgb: last frame's colour where the world-space ray P + R s meets the depth buffer, a: confidence.
vec4 pipelineSSR(vec3 P, vec3 R, float rough) {
  if (ssrEnabled < 0.5 || ssrColorValid < 0.5 || rough >= ssrRoughnessCutoff) return vec4(0.0);
  vec3 O = (viewMatrix * vec4(P, 1.0)).xyz;
  vec3 D = normalize(mat3(viewMatrix) * R);
  float d0 = -O.z;
  vec2 fullPx = resolution;
  vec2 halfPx = vec2(textureSize(giGeoMap, 0));

  // The segment, clipped to the near plane, the far plane and the screen; t is screen-linear, s the ray length.
  float sEnd = ssrMaxDistance;
  if (D.z > 1e-6) sEnd = min(sEnd, (-cameraNear * 1.001 - O.z) / D.z);
  if (D.z < -1e-6) sEnd = min(sEnd, (-cameraFar - O.z) / D.z);
  vec3 E = O + D * sEnd;
  vec2 uvO = ssrUvFromView(O);
  vec2 dUv = ssrUvFromView(E) - uvO;
  vec4 cO = projectionMatrix * vec4(O, 1.0);
  vec4 cE = projectionMatrix * vec4(E, 1.0);
  float k0 = 1.0 / cO.w, kE = 1.0 / cE.w;
  vec2 lo = 0.5 / halfPx, hi = 1.0 - lo;
  float tIn = 0.0, tOut = 1.0;
  for (int a = 0; a < 2; a++) {
    float dd = dUv[a];
    if (abs(dd) <= 1e-9) {
      if (uvO[a] < lo[a] || uvO[a] > hi[a]) tOut = -1.0;
      continue;
    }
    float t0 = (lo[a] - uvO[a]) / dd, t1 = (hi[a] - uvO[a]) / dd;
    tIn = max(tIn, min(t0, t1));
    tOut = min(tOut, max(t0, t1));
  }
  float lenPx = max(length(dUv * halfPx), 1e-6);
  // Start a texel and a half out, so the ray leaves its own facet.
  float tLo = max(tIn, 1.5 / lenPx);
  float tHi = tOut;
  if (tHi <= tLo) return vec4(0.0);

  #define SSR_S(t) (sEnd * (t) * kE / mix(k0, kE, (t)))
  #define SSR_T(s) ((s) * k0 / max(sEnd * kE - (s) * (kE - k0), 1e-30))
  #define SSR_UV(s) ssrUvFromView(O + D * (s))

  // Probes, denser near the origin, until the ray first passes behind a surface by no more than the thickness; failing
  // that, the first time it passes behind one at all (a probe deep inside a thick object).
  float eps = 2e-4;
  float count = clamp(ceil(2.0 * sqrt((tHi - tLo) * lenPx)), 2.0, float(SSR_PROBES));
  float xi = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(frame, 64.0), vec2(0.06711056, 0.00583715))));
  float sa = SSR_S(tLo), ga = -eps * d0, sb = 0.0, gb = 0.0;
  vec4 first = vec4(0.0);
  float prevRayD = d0;
  bool found = false, haveFirst = false, inFront = true;
  for (int i = 0; i < SSR_PROBES; i++) {
    if (float(i) >= count) break;
    float v = (float(i) + xi) / count;
    float t = tLo + (tHi - tLo) * v * v;
    float s = SSR_S(t);
    float rayD = -(O.z + D.z * s);
    float sceneD = ssrTexelDepth(texelFetch(giGeoMap, ssrTexel(mix(uvO, uvO + dUv, t)), 0).x);
    float g = sceneD > 0.0 ? rayD - sceneD : -SSR_BIG;
    if (g <= eps * rayD) {
      sa = s;
      ga = g;
      inFront = true;
    } else if (inFront) {
      if (!haveFirst) first = vec4(sa, ga, s, g);
      haveFirst = true;
      if (g <= ssrThickness * rayD + 2.0 * abs(rayD - prevRayD)) {
        sb = s;
        gb = g;
        found = true;
        break;
      }
      inFront = false;
    }
    prevRayD = rayD;
  }
  if (!found && !haveFirst) return vec4(0.0);
  if (!found) {
    sa = first.x;
    ga = first.y;
    sb = first.z;
    gb = first.w;
  }

  // Newton on the facet under the current point, regula falsi when its root leaves the bracket.
  float sC = sb;
  SSRFacet f = ssrFacet(ssrTexel(SSR_UV(sb)));
  float tA = SSR_T(sa), tB = SSR_T(sb), tC = tB;
  int side = 0;
  for (int i = 0; i < SSR_ITERATIONS; i++) {
    float den = dot(f.n, D);
    float sN = dot(f.n, f.p - O) / (abs(den) > 1e-20 ? den : 1e-20);
    bool usable = abs(den) > 0.02 && f.d > 0.0;
    float newtonPx = abs(SSR_T(sN) - tC) * lenPx;
    // The current point is already its facet's root: settle on it if it lies on that facet's texel.
    if (usable && newtonPx < 0.25) {
      if (ssrTexel(SSR_UV(sN)) == f.tx && sN > sa && sN < sb) sC = sN;
      break;
    }
    float w = clamp(ga / min(ga - gb, -1e-20), 0.1, 0.9);
    float sNext = usable && sN > sa && sN < sb ? sN : sa + (sb - sa) * w;
    vec2 uvN = SSR_UV(sNext);
    ivec2 txN = ssrTexel(uvN);
    if (txN != f.tx) f = ssrFacet(txN);
    float rayD = -(O.z + D.z * sNext);
    float g = f.d > 0.0 ? rayD - ssrFacetDepth(uvN, f) : -SSR_BIG;
    float tN = SSR_T(sNext);
    float stepPx = abs(tN - tC) * lenPx;
    if (g > eps * rayD) {
      sb = sNext;
      gb = g;
      tB = tN;
      if (side == 1) ga *= 0.5;
      side = 1;
    } else {
      sa = sNext;
      ga = g;
      tA = tN;
      if (side == -1) gb *= 0.5;
      side = -1;
    }
    sC = sNext;
    tC = tN;
    if (stepPx < 0.25 || abs(tB - tA) * lenPx < 1.0) break;
  }

  // Accept a front-facing facet within the thickness of the ray, on screen and not the background.
  vec3 X = O + D * sC;
  vec2 uvX = ssrUvFromView(X);
  float rayD = -X.z;
  f = ssrFacet(ssrTexel(uvX));
  float gap = abs(rayD - ssrFacetDepth(uvX, f));
  bool hit = f.d > 0.0 && dot(f.n, D) < 0.0 && gap <= ssrThickness * rayD + 2.0 / halfPx.y * rayD
    && all(greaterThanEqual(uvX, vec2(0.0))) && all(lessThanEqual(uvX, vec2(1.0)));
  if (!hit) return vec4(0.0);

  // Last frame's colour at the hit, blurred by the cone the roughness spreads over the ray's length.
  vec4 prevClip = prevViewProjection * vec4(P + R * sC, 1.0);
  vec2 uvPrev = prevClip.xy / prevClip.w * 0.5 + 0.5;
  if (prevClip.w <= 0.0 || any(lessThan(uvPrev, vec2(0.0))) || any(greaterThan(uvPrev, vec2(1.0)))) return vec4(0.0);
  float pxAngle = 2.0 / (projectionMatrix[1][1] * fullPx.y);
  float footPx = 2.0 * sC * ssrConeTangent(max(rough, 0.02)) / (pxAngle * (isOrthographic ? 1.0 : max(rayD, 1e-6)));
  float lod = clamp(log2(max(footPx, 1.0)) - 1.0, 0.0, ssrColorMaxLod);
  vec3 color = textureLod(ssrColor, uvPrev, lod).rgb;

  vec2 edge = min(uvPrev, 1.0 - uvPrev);
  float conf = smoothstep(0.0, ssrEdgeFade, min(edge.x, edge.y));
  conf *= 1.0 - smoothstep(0.6 * ssrMaxDistance, ssrMaxDistance, sC);
  conf *= 1.0 - smoothstep(0.75 * ssrRoughnessCutoff, ssrRoughnessCutoff, rough);
  // Rays heading at the camera hit what the buffer can't see behind.
  conf *= 1.0 - smoothstep(0.6, 0.95, D.z);
  #undef SSR_S
  #undef SSR_T
  #undef SSR_UV
  return vec4(color, conf);
}
#endif
`;var X0=`
#ifndef BRDF_CHUNK
#define BRDF_CHUNK
#define PIPELINE_PI 3.141592653589793
#define PIPELINE_INV_PI 0.3183098861837907

float pipelineMax3(vec3 v) { return max(v.x, max(v.y, v.z)); }

vec3 F_Schlick(float u, vec3 f0) {
  float f = pow(1.0 - u, 5.0);
  return f0 + (1.0 - f0) * f;
}

float D_GGX(float NdotH, float alpha) {
  float a2 = alpha * alpha;
  float f = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / (PIPELINE_PI * f * f);
}

// Height-correlated Smith, already divided by 4 NdotL NdotV.
float V_SmithGGXCorrelated(float alpha, float NdotV, float NdotL) {
  float a2 = alpha * alpha;
  float gv = NdotL * sqrt(NdotV * NdotV * (1.0 - a2) + a2);
  float gl = NdotV * sqrt(NdotL * NdotL * (1.0 - a2) + a2);
  return 0.5 / max(gv + gl, 1e-6);
}

float D_Charlie(float roughness, float NdotH) {
  float alpha = roughness * roughness;
  float invAlpha = 1.0 / alpha;
  float sin2h = max(1.0 - NdotH * NdotH, 0.0078125);
  return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PIPELINE_PI);
}

float V_Neubelt(float NdotV, float NdotL) {
  return clamp(1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV)), 0.0, 1.0);
}

// Karis' analytic fit of the split-sum DFG.
vec2 EnvBRDFApprox(float roughness, float NdotV) {
  const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
  const vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
  vec4 r = roughness * c0 + c1;
  float a004 = min(r.x * r.x, exp2(-9.28 * NdotV)) * r.x + r.y;
  return vec2(-1.04, 1.04) * a004 + r.zw;
}

// three.js' fit of the directional albedo of the Charlie sheen lobe.
float IBLSheenBRDF(float NdotV, float roughness) {
  float r2 = roughness * roughness;
  float rInv = 1.0 / (roughness + 0.1);
  float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
  float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
  return clamp(exp(a * NdotV + b), 0.0, 1.0);
}

// Lagarde's specular occlusion from ambient occlusion.
float specularOcclusion(float NdotV, float ao, float roughness) {
  return clamp(pow(NdotV + ao, exp2(-16.0 * roughness - 1.0)) - 1.0 + ao, 0.0, 1.0);
}
#endif
`;var Sc=`
#ifndef OCTAHEDRAL_CHUNK
#define OCTAHEDRAL_CHUNK
vec2 octEncode(vec3 n) {
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  if (n.z < 0.0) {
    vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
    n.xy = (1.0 - abs(n.yx)) * s;
  }
  return n.xy;
}

vec3 octDecode(vec2 e) {
  vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y));
  float t = max(-n.z, 0.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.y += n.y >= 0.0 ? -t : t;
  return normalize(n);
}
#endif
`;var Ec={key:"prevMatrixWorld"},eS={color:"PIPELINE_COLOR",prepass:"PIPELINE_PREPASS",shadow:"PIPELINE_SHADOW",depth:"PIPELINE_DEPTH"};function Y0(i,e){return Object.entries(i).map(([t,n])=>`${e} ${n} ${t};`).join(`
`)}function tS({vertexPars:i,vertex:e,vertexMain:t,varyings:n}){return`
#ifdef PIPELINE_INVARIANT
invariant gl_Position;
#endif
uniform mat4 prevModelMatrix;
uniform mat4 prevViewProjection;
uniform float time;
#ifdef PIPELINE_PREPASS
uniform float prevTime;
#if defined(USE_INSTANCING) && defined(PIPELINE_PREV_INSTANCING)
in mat4 prevInstanceMatrix;
#endif
#endif

out vec3 vObjectPosition;
out vec3 vObjectNormal;
out vec3 vWorldPosition;
out vec3 vWorldNormal;
out vec2 vUv;
out vec3 vColor;
#ifdef PIPELINE_PREPASS
out vec4 vCurrClip;
out vec4 vPrevClip;
#endif
${Y0(n,"out")}

// True while displace() computes the previous pose for velocity (prepass only).
bool pipelinePrevPose = false;

#if defined(PIPELINE_PREPASS) && defined(PIPELINE_DISPLACE)
// Lets the prepass re-run displace() at prevTime for velocity.
float pipelineCurrentTime() { return time; }
float pipelineTime;
#define time pipelineTime
#endif

${i}
${e}

void main() {
#if defined(PIPELINE_PREPASS) && defined(PIPELINE_DISPLACE)
  pipelineTime = pipelineCurrentTime();
#endif
  vec3 p = position;
  vec3 n = normal;
#ifdef PIPELINE_DISPLACE
  p = displace(p, n);
#endif
  vObjectPosition = p;
  vObjectNormal = n;
  vUv = uv;
#ifdef USE_COLOR
  vColor = color.rgb;
#else
  vColor = vec3(1.0);
#endif
#ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
#endif

  vec4 local = vec4(p, 1.0);
#ifdef USE_INSTANCING
  local = instanceMatrix * local;
  mat3 im = mat3(instanceMatrix);
  n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vec4 world = modelMatrix * local;
  vWorldPosition = world.xyz;
  // normalMatrix is the inverse transpose of modelView; the view rotation cancels out.
  vWorldNormal = normalize(transpose(mat3(viewMatrix)) * (normalMatrix * n));
  gl_Position = projectionMatrix * viewMatrix * world;
#ifdef PIPELINE_PREPASS
  vCurrClip = gl_Position;
  vec4 prevLocal = vec4(position, 1.0);
  #ifdef PIPELINE_DISPLACE
  vec3 prevNormal = normal;
  pipelineTime = prevTime;
  pipelinePrevPose = true;
  prevLocal.xyz = displace(prevLocal.xyz, prevNormal);
  pipelinePrevPose = false;
  pipelineTime = pipelineCurrentTime();
  #endif
  #if defined(USE_INSTANCING) && defined(PIPELINE_PREV_INSTANCING)
  prevLocal = prevInstanceMatrix * prevLocal;
  #elif defined(USE_INSTANCING)
  prevLocal = instanceMatrix * prevLocal;
  #endif
  vPrevClip = prevViewProjection * prevModelMatrix * prevLocal;
#endif
  ${t}
}
`}function iS({fragmentPars:i,surface:e,varyings:t,fragmentPrelude:n=""}){return`
uniform vec2 resolution;
uniform mat4 projectionMatrixInverse;
uniform mat4 viewMatrixInverse;
uniform mat4 prevViewProjection;
uniform vec2 jitter;
uniform float time;
uniform float frame;
uniform samplerCube envMap;
uniform float envMapMaxLod;
uniform float envIntensity;
uniform mat3 envRotation;
uniform vec3 shIrradiance[9];
uniform vec3 lightDirection;
uniform vec3 lightColor;
uniform float lightSpecular;
uniform float lightAngularSize;
uniform float lightSheen;
uniform float specularShadow;
uniform float aoIntensity;
uniform float giIntensity;
uniform vec3 aoColor;
uniform float aoPower;
uniform float aoDirect;
uniform float aoMin;
uniform float aoMultiBounce;
uniform vec4 occluders[16];
uniform int occluderCount;
uniform float occluderStrength;
uniform float occluderReach;
uniform sampler2D shadowMask;
uniform float shadowMaskEnabled;
uniform float pipelineDebug;

uniform vec3 baseColor;
uniform float roughness;
uniform float metalness;
uniform float sheen;
uniform vec3 sheenColor;
uniform float sheenRoughness;
uniform vec3 emissive;
uniform float opacity;
uniform vec3 transmission;
#ifdef PIPELINE_CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif

in vec3 vObjectPosition;
in vec3 vObjectNormal;
in vec3 vWorldPosition;
in vec3 vWorldNormal;
in vec2 vUv;
in vec3 vColor;
#ifdef PIPELINE_PREPASS
in vec4 vCurrClip;
in vec4 vPrevClip;
#endif
${Y0(t,"in")}

layout(location = 0) out vec4 outColor;
${n}

struct Surface {
  vec3 albedo;
  float alpha;
  float roughness;
  float metalness;
  vec3 normal;
  vec3 emissive;
  vec3 sheenColor;
  float sheenRoughness;
  float occlusion;
  vec3 transmission; // thin-sheet diffuse transmission (light through the back face)
  float specular; // scales the dielectric F0 (1 = 0.04)
  float transmissionOcclusion; // thinSheet only: how open the far side is to the environment
  float transmissionForward; // thinSheet only: Henyey-Greenstein g of the key light through the sheet (0 = diffuse)
  float anisotropy; // anisotropy only: -1..1, stretches the highlight along anisotropyDirection (> 0) or across it
  vec3 anisotropyDirection; // anisotropy only: world-space direction in the surface plane
  float fiber; // thinSheet only: 0..1, how much the key lights the sheet as round fibres along fiberAxis (edge-on vanes)
  vec3 fiberAxis; // thinSheet only: world-space fibre direction
  float shadow; // opt-in key visibility, 0..1, used instead of the per-pixel shadow lookup (< 0: look it up, the default)
  float clearcoat; // clearcoat only: 0..1, strength of a glossy dielectric layer over the surface (lacquer, glaze)
  float clearcoatRoughness; // clearcoat only
  vec3 clearcoatNormal; // clearcoat only: world space, the geometric normal by default (smooth over a bumpy base)
};

#ifdef PIPELINE_FRAG_HIT
// Opt-in (fragmentHit: true): the material finds its own surface in pipelineFragHit() and every pass takes its depth.
#ifndef PIPELINE_PROJECTION_MATRIX
#define PIPELINE_PROJECTION_MATRIX
uniform mat4 projectionMatrix;
#endif
uniform mat4 modelMatrix;
uniform mat4 prevModelMatrix;
float pipelineFragZ = 0.0;
#define PIPELINE_FRAG_Z pipelineFragZ
#endif

#if defined(PIPELINE_DENOISED_SHADOWS) && (defined(OPAQUE) || defined(ALPHA_TO_COVERAGE))
// With the denoised mask, getShadow only fills the mask's rare gaps; a small kernel keeps the main shader light.
#define SHADOW_BLOCKER_SAMPLES 8
#define SHADOW_PCF_SAMPLES 8
#endif
${_c}
${W0}
#ifdef PIPELINE_SSR
${q0}
#endif
${X0}
${Sc}
${z0}

// Visibility from the analytic sphere occluders (Quilez sphere AO), faded out by occluderReach * r.
float sphereOcclusion(vec3 p, vec3 n) {
  float vis = 1.0;
  for (int i = 0; i < 16; i++) {
    if (i >= occluderCount) break;
    vec4 o = occluders[i];
    vec3 D = o.xyz - p;
    float d = length(D);
    float r = max(o.w, 1e-6);
    // Points deep inside the sphere (the occluder's own surface) are left alone; contact at d ~ r is not.
    float outside = smoothstep(0.3 * r, 0.6 * r, d);
    float occ = (r * r) / max(d * d, r * r) * clamp(dot(n, D / max(d, 1e-4)), 0.0, 1.0);
    occ *= outside * (1.0 - smoothstep(0.5 * occluderReach * r, occluderReach * r, d));
    vis *= o.w > 0.0 ? exp(-occ * occluderStrength) : 1.0;
  }
  return vis;
}

${i}
${e}

void main() {
#ifdef PIPELINE_FRAG_HIT
  // World and object-space hit and world normal; the material discards a miss.
  vec3 hitWorld, hitLocal, hitNormal;
  pipelineFragHit(hitWorld, hitLocal, hitNormal);
  vec4 hitClip = projectionMatrix * viewMatrix * vec4(hitWorld, 1.0);
  pipelineFragZ = clamp(hitClip.z / hitClip.w * 0.5 + 0.5, 0.0, 1.0);
  gl_FragDepth = pipelineFragZ;
#endif
#ifdef FLAT_SHADED
  vec3 N = normalize(cross(dFdx(vWorldPosition), dFdy(vWorldPosition)));
#else
  vec3 N = normalize(vWorldNormal);
  #ifdef FLIP_SIDED
  N = -N;
  #endif
  #ifdef DOUBLE_SIDED
  N *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
#endif
#ifdef PIPELINE_FRAG_HIT
  N = hitNormal;
#endif

  Surface s;
  s.albedo = baseColor * vColor;
  s.alpha = opacity;
  s.roughness = roughness;
  s.metalness = metalness;
  s.normal = N;
  s.emissive = emissive;
  s.sheenColor = sheenColor * sheen;
  s.sheenRoughness = sheenRoughness;
  s.occlusion = 1.0;
  s.transmission = transmission;
  s.specular = 1.0;
  s.transmissionOcclusion = 1.0;
  s.transmissionForward = 0.0;
  s.anisotropy = 0.0;
  s.anisotropyDirection = vec3(1.0, 0.0, 0.0);
  s.fiber = 0.0;
  s.fiberAxis = vec3(1.0, 0.0, 0.0);
  s.shadow = -1.0;
#ifdef PIPELINE_CLEARCOAT
  s.clearcoat = clearcoat;
  s.clearcoatRoughness = clearcoatRoughness;
#else
  s.clearcoat = 0.0;
  s.clearcoatRoughness = 0.0;
#endif
  s.clearcoatNormal = N;
#ifdef PIPELINE_SURFACE
  surface(s);
#endif

#if defined(PIPELINE_SHADOW)
  #ifdef PIPELINE_STOCHASTIC_SHADOW
  // Opt-in: alpha is the chance of blocking the light, drawn afresh every frame (interleaved gradient noise), so
  // the filtered, denoised shadow converges to partial shadows that multiply through stacked layers.
  vec2 shadowNoiseP = gl_FragCoord.xy + 5.588238 * mod(frame, 64.0);
  if (s.alpha <= fract(52.9829189 * fract(dot(shadowNoiseP, vec2(0.06711056, 0.00583715))))) discard;
  #else
  if (s.alpha < 0.5) discard;
  #endif
  // The shadow map's raw depth (ShadowPass).
  #ifdef PIPELINE_FRAG_HIT
  outColor = vec4(pipelineFragZ);
  #else
  outColor = vec4(gl_FragCoord.z);
  #endif
#elif defined(PIPELINE_DEPTH)
  // Pipeline depthPrepass: depth only, with the main pass's own cutout.
  if (s.alpha < 0.5) discard;
  outColor = vec4(0.0);
#elif defined(PIPELINE_PREPASS)
  if (s.alpha < 0.5) discard;
  vec3 nv = normalize(mat3(viewMatrix) * normalize(s.normal));
  #ifdef PIPELINE_FRAG_HIT
  vec4 hitPrevClip = prevViewProjection * prevModelMatrix * vec4(hitLocal, 1.0);
  vec2 velocity = (hitClip.xy / hitClip.w - jitter) - hitPrevClip.xy / hitPrevClip.w;
  #else
  vec2 velocity = (vCurrClip.xy / vCurrClip.w - jitter) - vPrevClip.xy / vPrevClip.w;
  #endif
  outColor = vec4(octEncode(nv), velocity);
#else
  #ifdef OPAQUE
  if (s.alpha < 0.5) discard;
  #endif
  #ifdef ALPHA_TO_COVERAGE
  // Opt-in (alphaToCoverage: true): alpha becomes MSAA coverage; opaque otherwise.
  if (s.alpha < 0.02) discard;
  #endif
  #ifdef PIPELINE_FRAG_HIT
  vec3 P = hitWorld;
  #else
  vec3 P = vWorldPosition;
  #endif
  vec3 n = normalize(s.normal);
  vec3 V = isOrthographic
    ? normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))
    : normalize(cameraPosition - P);
  float rough = clamp(s.roughness, 0.03, 1.0);
  float alpha = rough * rough;
  float metal = clamp(s.metalness, 0.0, 1.0);
  vec3 diffuseColor = s.albedo * (1.0 - metal);
  vec3 f0 = mix(vec3(0.04 * s.specular), s.albedo, metal);
  float NdotV = clamp(dot(n, V), 1e-4, 1.0);
  float sheenScale = 1.0 - 0.157 * pipelineMax3(s.sheenColor);
  float sheenRough = clamp(s.sheenRoughness, 0.07, 1.0);

  // Direct key light; lightColor is irradiance, so diffuse = lightColor * NdotL * albedo / pi.
  vec3 L = normalize(lightDirection);
  vec3 H = normalize(L + V);
  // A geometric back face gets no key beyond a short fade, even where the shading normal tilts toward it.
  #if defined(PIPELINE_THIN_SHEET)
  // Thin sheets: near the terminator the lighting follows the geometric normal, so the front and back terms meet.
  vec3 nl = normalize(mix(N, n, smoothstep(0.0, 0.25, abs(dot(N, L)))));
  float NdotL = max(dot(nl, L), 0.0) * step(0.0, dot(N, L));
  if (s.fiber > 0.0) {
    // A sheet of round fibres seen edge-on is still lit: each fibre's visible half faces the key by how close the key
    // and the eye are round the fibre (Kajiya-Kay diffuse, the lit fraction of the visible side).
    vec3 A = normalize(s.fiberAxis);
    vec3 Lp = L - dot(L, A) * A, Vp = V - dot(V, A) * A;
    float fl = length(Lp) * (0.5 + 0.5 * dot(Lp, Vp) / max(length(Lp) * length(Vp), 1e-4));
    NdotL = mix(NdotL, fl, clamp(s.fiber, 0.0, 1.0));
  }
  #elif defined(PIPELINE_SOFT_TERMINATOR)
  // Opt-in: fades it over the terminator instead, for strong per-pixel relief.
  float NdotL = clamp(dot(n, L), 0.0, 1.0) * smoothstep(-0.25, 0.15, dot(N, L));
  #else
  // Fades over a short band past the geometric terminator instead of cutting there: identical wherever the
  // shading normal is the geometric one, and no hard line where a normal map tilts toward the key past it.
  float NdotL = clamp(dot(n, L), 0.0, 1.0) * smoothstep(-0.2, 0.0, dot(N, L));
  #endif
  float NdotH = clamp(dot(n, H), 0.0, 1.0);
  float VdotH = clamp(dot(V, H), 0.0, 1.0);
  #if defined(OPAQUE) || defined(ALPHA_TO_COVERAGE)
  // The shadow mask and GI share one set of upsampling weights.
  float zTol = giDepthTolerance();
  GIUpsample giU = GIUpsample(ivec2(0), ivec2(0), ivec2(0), ivec2(0), vec4(0.0), 0.0);
  if (shadowMaskEnabled > 0.5 || giEnabled > 0.5) giU = giUpsampleWeights(N, zTol);
  // Pixels the half-res mask has no match for (thin geometry) trace their own shadow.
  float shadow = s.shadow;
  if (s.shadow < 0.0) {
    float maskMatch = 0.0;
    shadow = 1.0;
    if (shadowMaskEnabled > 0.5) {
      shadow = giUpsampleApply(shadowMask, giU).a;
      maskMatch = giU.match;
    }
    #ifdef PIPELINE_THIN_SHEET
    // Thin sheets seen edge-on rarely match the half-res mask: their fallback is the noise-free kernel (the noisy
    // PCSS read shows as grain without the mask's denoising), from the side the light reaches.
    if (maskMatch < 0.05) {
      vec3 nf = shadowTwoSided > 0.5 && dot(n, L) < 0.0 ? -n : n;
      shadow = getShadowFixed(P, nf, max(4.0, shadowMinTexels));
    }
    #else
    if (maskMatch < 0.05) shadow = getShadow(P, N);
    #endif
  }
  #else
  float shadow = s.shadow >= 0.0 ? s.shadow : getShadow(P, N);
  #endif
  vec3 E = lightColor * NdotL * shadow;
  #ifdef PIPELINE_ANISOTROPY
  // Opt-in anisotropic GGX (Burley / Filament): roughness grows along the anisotropy direction.
  vec3 aT = normalize(s.anisotropyDirection - dot(s.anisotropyDirection, n) * n);
  vec3 aB = cross(n, aT);
  float at = max(alpha * (1.0 + s.anisotropy), 0.002);
  float ab = max(alpha * (1.0 - s.anisotropy), 0.002);
  float ToH = dot(aT, H), BoH = dot(aB, H), ToV = dot(aT, V), BoV = dot(aB, V), ToL = dot(aT, L), BoL = dot(aB, L);
  float aD = ToH * ToH / (at * at) + BoH * BoH / (ab * ab) + NdotH * NdotH;
  float D_a = 1.0 / (PIPELINE_PI * at * ab * aD * aD);
  float V_a = 0.5 / max(NdotL * length(vec3(at * ToV, ab * BoV, NdotV)) + NdotV * length(vec3(at * ToL, ab * BoL, NdotL)), 1e-5);
  vec3 directSpecular = E * F_Schlick(VdotH, f0) * D_a * V_a * lightSpecular;
  #else
  // Opt-in area key: the lobe widened by the softbox's angular size (GGX stays normalised, so the energy holds).
  float aKey = lightAngularSize > 0.0 ? clamp(alpha + 0.5 * lightAngularSize, 0.0, 1.0) : alpha;
  vec3 directSpecular = E * F_Schlick(VdotH, f0) * D_GGX(NdotH, aKey) * V_SmithGGXCorrelated(alpha, NdotV, NdotL) * lightSpecular;
  #endif
  vec3 directDiffuse = E * diffuseColor * PIPELINE_INV_PI;
  bool hasSheen = pipelineMax3(s.sheenColor) > 0.0;
  vec3 directSheen = vec3(0.0);
  if (hasSheen) directSheen = E * s.sheenColor * D_Charlie(sheenRough, NdotH) * V_Neubelt(NdotV, NdotL) * lightSheen;
  // Thin sheet: the key lighting the back side, shadowed from there.
  vec3 directTransmission = vec3(0.0);
  if (pipelineMax3(s.transmission) > 0.0) {
    #ifdef PIPELINE_THIN_SHEET
    // Lit through the sheet only when the key is geometrically behind it; with two-sided shadows the (denoised)
    // shadow above is already the back side's.
    float backNdotL = max(-dot(nl, L), 0.0) * step(0.0, -dot(N, L));
    float backShadow = shadowTwoSided > 0.5 || s.shadow >= 0.0 ? shadow : getShadowFixed(P, -N, 3.0);
    #else
    float backNdotL = clamp(-dot(n, L), 0.0, 1.0);
    float backShadow = backNdotL > 0.0 ? (s.shadow >= 0.0 ? s.shadow : getShadowFixed(P, -N, 3.0)) : 0.0;
    #endif
    if (backNdotL > 0.0) directTransmission = lightColor * backNdotL * backShadow * s.transmission * diffuseColor * PIPELINE_INV_PI;
    #ifdef PIPELINE_THIN_SHEET
    // Forward scattering (Henyey-Greenstein, normalized to keep the transmitted energy): edges glow toward the light.
    float g = s.transmissionForward;
    float hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * dot(V, -L), 1.5);
    directTransmission *= min(hg / (1.0 + 2.6 * g), 6.0);
    #endif
  }

  // Indirect: SH env irradiance with AO, screen-space GI, prefiltered env specular.
  #if defined(OPAQUE) || defined(ALPHA_TO_COVERAGE)
  vec4 gi = sampleGI(giU);
  #else
  vec4 gi = vec4(0.0, 0.0, 0.0, 1.0);
  #endif
  gi.a = pow(clamp(gi.a, 0.0, 1.0), aoPower);
  if (aoMultiBounce > 0.0) {
    // Bright surfaces fill their own crevices with interreflections (Jimenez et al. 2016).
    float rho = clamp(dot(diffuseColor * (1.0 + s.transmission), vec3(0.2126, 0.7152, 0.0722)), 0.0, 0.95);
    float ma = 2.0404 * rho - 0.3324, mb = -4.7951 * rho + 0.6417, mc = 2.7552 * rho + 0.6903, x = gi.a;
    gi.a = mix(x, max(x, ((x * ma + mb) * x + mc) * x), aoMultiBounce);
  }
  float sphereVis = occluderCount > 0 ? sphereOcclusion(P, n) : 1.0;
  float ao = max(mix(1.0, gi.a, aoIntensity) * s.occlusion * sphereVis, aoMin);
  vec3 aoTint = max(mix(vec3(1.0), mix(aoColor, vec3(1.0), gi.a), aoIntensity) * s.occlusion * sphereVis, vec3(aoMin));
  directDiffuse *= mix(1.0, ao, aoDirect) * mix(1.0, sphereVis, 0.5);
  vec3 irradiance = max(evalSH(envRotation * n), vec3(0.0)) * envIntensity;

  vec2 dfg = EnvBRDFApprox(rough, NdotV);
  vec3 FssEss = f0 * dfg.x + dfg.y;
  float Ems = 1.0 - (dfg.x + dfg.y);
  vec3 Favg = f0 + (1.0 - f0) * 0.047619;
  vec3 multiScatter = FssEss * Favg / (1.0 - Ems * Favg) * Ems;
  vec3 kD = diffuseColor * (1.0 - pipelineMax3(FssEss + multiScatter));
  #ifdef PIPELINE_THIN_SHEET
  // What the surface reflects specularly doesn't enter the sheet.
  float enterE = 1.0 - pipelineMax3(FssEss + multiScatter);
  directDiffuse *= enterE;
  directTransmission *= enterE;
  #endif

  #ifdef PIPELINE_ANISOTROPY
  // Bent reflection normal for the environment (Filament's approximation).
  vec3 aDir = s.anisotropy >= 0.0 ? aB : aT;
  vec3 aTangent = cross(aDir, V);
  vec3 aNormal = cross(aTangent, aDir);
  float bend = abs(s.anisotropy) * clamp(5.0 * rough, 0.0, 1.0);
  vec3 R = reflect(-V, normalize(mix(n, aNormal, bend)));
  #else
  vec3 R = reflect(-V, n);
  #endif
  R = normalize(mix(R, n, alpha * alpha));
  vec3 radiance = textureLod(envMap, envRotation * R, envMapMaxLod * rough * (2.0 - rough)).rgb * envIntensity;
  #ifdef PIPELINE_SSR
  vec4 ssr = pipelineSSR(P, R, rough);
  radiance = mix(radiance, ssr.rgb, ssr.a);
  #endif
  #ifdef PIPELINE_REFLECTIONS
  // The material's own tracer (fragmentPars) replaces the environment where its reflection ray hits something.
  vec4 traced = traceReflection(P, R, rough);
  radiance = mix(radiance, traced.rgb, clamp(traced.a, 0.0, 1.0));
  #endif
  float so = specularOcclusion(NdotV, ao, alpha);

  vec3 indirectDiffuse = kD * (irradiance * aoTint + gi.rgb * giIntensity);
  vec3 indirectSpecular = (radiance * FssEss + multiScatter * irradiance) * so;
  vec3 indirectSheen = vec3(0.0);
  if (hasSheen) indirectSheen = s.sheenColor * IBLSheenBRDF(NdotV, sheenRough) * irradiance * ao;
  float specShadow = mix(1.0, shadow, specularShadow);
  indirectSpecular *= specShadow;
  indirectSheen *= specShadow;

  #ifdef PIPELINE_THIN_SHEET
  // Environment light from the far side through the sheet; screen-space AO is this side's, so the surface says
  // how open the far side is.
  directTransmission += s.transmission * diffuseColor * max(evalSH(envRotation * -n), vec3(0.0)) * envIntensity * s.transmissionOcclusion;
  #endif
  #ifdef PIPELINE_CLEARCOAT
  // Opt-in clearcoat (Filament's model): a dielectric GGX layer (F0 0.04) over everything below, which loses what the
  // coat reflects.
  vec3 coatLight = vec3(0.0);
  float cc = clamp(s.clearcoat, 0.0, 1.0);
  if (cc > 0.0) {
    vec3 Nc = normalize(s.clearcoatNormal);
    float ccRough = clamp(s.clearcoatRoughness, 0.045, 1.0);
    float ccAlpha = ccRough * ccRough;
    float NcV = clamp(dot(Nc, V), 1e-4, 1.0);
    float NcL = clamp(dot(Nc, L), 0.0, 1.0) * smoothstep(-0.2, 0.0, dot(N, L));
    float NcH = clamp(dot(Nc, H), 0.0, 1.0);
    float Fc = F_Schlick(VdotH, vec3(0.04)).x * cc;
    vec2 dfgC = EnvBRDFApprox(ccRough, NcV);
    float FcEnv = (0.04 * dfgC.x + dfgC.y) * cc;
    vec3 Rc = reflect(-V, Nc);
    Rc = normalize(mix(Rc, Nc, ccAlpha * ccAlpha));
    vec3 coatEnv = textureLod(envMap, envRotation * Rc, envMapMaxLod * ccRough * (2.0 - ccRough)).rgb * envIntensity;
    coatLight = lightColor * NcL * shadow * D_GGX(NcH, ccAlpha) * V_SmithGGXCorrelated(ccAlpha, NcV, NcL) * Fc * lightSpecular
      + coatEnv * FcEnv * specularOcclusion(NcV, ao, ccAlpha) * mix(1.0, shadow, specularShadow);
    directDiffuse *= 1.0 - Fc;
    directSpecular *= 1.0 - Fc;
    directTransmission *= 1.0 - Fc;
    directSheen *= 1.0 - Fc;
    indirectDiffuse *= 1.0 - FcEnv;
    indirectSpecular *= 1.0 - FcEnv;
    indirectSheen *= 1.0 - FcEnv;
  }
  #endif
  vec3 color = (directDiffuse + directSpecular + indirectDiffuse + indirectSpecular + directTransmission) * sheenScale
    + directSheen + indirectSheen + s.emissive;
  #ifdef PIPELINE_CLEARCOAT
  color += coatLight;
  #endif

  if (pipelineDebug > 0.5) {
    int d = int(pipelineDebug + 0.5);
    color = d == 1 ? vec3(shadow) : d == 2 ? vec3(ao) : d == 3 ? gi.rgb : s.albedo;
    #ifdef PIPELINE_SSR
    if (d == 5) color = ssr.rgb * ssr.a;
    #else
    if (d == 5) color = vec3(0.0);
    #endif
  }

  #ifdef OPAQUE
  outColor = vec4(color, 1.0);
  #elif defined(ALPHA_TO_COVERAGE)
  outColor = vec4(color, clamp(s.alpha, 0.0, 1.0));
  #else
  float a = clamp(s.alpha, 0.0, 1.0);
  outColor = vec4(color * a, a);
  #endif
#endif
}
`}var Tc=class extends Zt{constructor(e={}){let{color:t=16052198,roughness:n=.8,metalness:s=0,sheen:r=0,sheenColor:a=16777215,sheenRoughness:o=.5,emissive:l=0,transmission:c=0,transmissionColor:h=16777215,opacity:u=1,transparent:d=!1,side:f=wn,flatShading:p=!1,uniforms:x={},vertexPars:g="",vertex:m="",vertexMain:b="",varyings:S={},fragmentPars:w="",fragmentPrelude:E="",surface:T="",defines:v={},instanceMotion:y=!1,thinSheet:R=!1,anisotropy:P=!1,stochasticShadows:A=!1,reflections:L=!1,ssr:N=!1,fragmentHit:D=!1,clearcoat:k,clearcoatRoughness:V=.05,...O}=e,j={baseColor:{value:new Se(t)},roughness:{value:n},metalness:{value:s},sheen:{value:r},sheenColor:{value:new Se(a)},sheenRoughness:{value:o},emissive:{value:new Se(l)},opacity:{value:u},transmission:{value:new Se(h).multiplyScalar(c)},clearcoat:{value:k??0},clearcoatRoughness:{value:V},prevModelMatrix:{value:new Xe}},G={vertexPars:g,vertex:m,vertexMain:b,varyings:S,fragmentPars:w,fragmentPrelude:E,surface:T},W={...v};m.trim()&&(W.PIPELINE_DISPLACE=""),T.trim()&&(W.PIPELINE_SURFACE=""),y&&(W.PIPELINE_PREV_INSTANCING=""),R&&(W.PIPELINE_THIN_SHEET=""),P&&(W.PIPELINE_ANISOTROPY=""),A&&(W.PIPELINE_STOCHASTIC_SHADOW=""),L&&(W.PIPELINE_REFLECTIONS=""),N&&(W.PIPELINE_SSR=""),k!==void 0&&(W.PIPELINE_CLEARCOAT=""),D&&(W.PIPELINE_FRAG_HIT=""),super({...O,glslVersion:Ot,uniforms:{...Te,...j,...x},defines:{...W,PIPELINE_COLOR:""},vertexShader:tS(G),fragmentShader:iS(G),transparent:d,side:f}),this.flatShading=p,this.isPipelineMaterial=!0,this.type="PipelineMaterial",this.toneMapped=!1,this.premultipliedAlpha=!0,this.lights=!1,this.fog=!1,this.instanceMotion=y,this.ssr=N,this._source=G,this._baseDefines=W,this._variants={}}copy(e){let t=e.uniforms,n={};for(let a in t)t[a]!==Te[a]&&!t[a].value?.isRenderTargetTexture&&(n[a]=t[a]);e.uniforms=n;try{super.copy(e)}finally{e.uniforms=t}let s=this.uniforms,r={};for(let a in t)a in s?r[a]=s[a]:r[a]=t[a]===Te[a]?Te[a]:{value:t[a].value};return this.uniforms=r,this.flatShading=e.flatShading,this.isPipelineMaterial=!0,this.type="PipelineMaterial",this.toneMapped=!1,this.premultipliedAlpha=e.premultipliedAlpha,this.lights=!1,this.fog=!1,this.instanceMotion=e.instanceMotion,this.ssr=e.ssr,this._source=e._source,this._baseDefines={...e._baseDefines},this._variants={},this}get color(){return this.uniforms.baseColor.value}set color(e){this.uniforms.baseColor.value.set(e)}get roughness(){return this.uniforms.roughness.value}set roughness(e){this.uniforms.roughness.value=e}get metalness(){return this.uniforms.metalness.value}set metalness(e){this.uniforms.metalness.value=e}get sheen(){return this.uniforms.sheen.value}set sheen(e){this.uniforms.sheen.value=e}get sheenColor(){return this.uniforms.sheenColor.value}set sheenColor(e){this.uniforms.sheenColor.value.set(e)}get sheenRoughness(){return this.uniforms.sheenRoughness.value}set sheenRoughness(e){this.uniforms.sheenRoughness.value=e}get clearcoat(){return this.uniforms.clearcoat.value}set clearcoat(e){this.uniforms.clearcoat.value=e}get clearcoatRoughness(){return this.uniforms.clearcoatRoughness.value}set clearcoatRoughness(e){this.uniforms.clearcoatRoughness.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value.set(e)}get opacity(){return this.uniforms?.opacity?.value??this._opacity??1}set opacity(e){this.uniforms?.opacity?this.uniforms.opacity.value=e:this._opacity=e}customProgramCacheKey(){return"pipeline-color"}get variants(){return{prepass:this.getVariant("prepass"),shadow:this.getVariant("shadow")}}getVariant(e){if(e==="color")return this;let t=this._variants[e];return t||(t=new Zt({glslVersion:Ot,uniforms:this.uniforms,vertexShader:this.vertexShader,fragmentShader:this.fragmentShader}),t.isPipelineVariant=!0,t.toneMapped=!1,t.lights=!1,t.fog=!1,t.customProgramCacheKey=()=>`pipeline-${e}`,e==="prepass"&&(t.onBeforeRender=(n,s,r,a,o)=>{this.uniforms.prevModelMatrix.value.copy(o.userData[Ec.key]??o.matrixWorld),t.uniformsNeedUpdate=!0}),t.userData.sourceVersion=-1,this._variants[e]=t),this._syncVariant(t,e),t}_syncVariant(e,t){if(e.side=t==="shadow"?this.shadowSide??this.side:this.side,e.flatShading=this.flatShading,e.vertexColors=this.vertexColors,e.wireframe=this.wireframe,e.clippingPlanes=this.clippingPlanes,e.clipShadows=this.clipShadows,e.depthTest=!0,e.depthWrite=!0,e.transparent=!1,e.colorWrite=!0,e.userData.sourceVersion!==this.version){let n={...this.defines};delete n.PIPELINE_COLOR,n[eS[t]]="",e.defines=n,e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.needsUpdate=!0,e.userData.sourceVersion=this.version}}dispose(){for(let e of Object.values(this._variants))e.dispose();super.dispose()}};Bt();var j0=new Xe,Ac=new Ut,$0=new Ut,Bs=new I,xd=new I,nS=new I,Z0=new Se,sS=i=>!i.userData.noShadow,Cc=class{constructor({mapSize:e=2048}={}){this.mapSize=e,this.compareTexture=new Xi(e,e,ft),this.compareTexture.minFilter=nt,this.compareTexture.magFilter=nt,this.compareTexture.wrapS=Ft,this.compareTexture.wrapT=Ft,this.compareTexture.compareFunction=Ra,this.target=new st(e,e,{format:Ls,type:ft,minFilter:Ge,magFilter:Ge,wrapS:Ft,wrapT:Ft,depthBuffer:!0,depthTexture:this.compareTexture,generateMipmaps:!1}),this.depthTexture=this.target.texture,this.camera=new Dt(-1,1,1,-1,0,3),this.bounds=new qi(new I,5),this.filter=sS}fit(e){e.isBox3?e.getBoundingSphere(this.bounds):this.bounds.copy(e),this.updateCamera()}updateCamera(){let e=Te.lightDirection.value,t=Math.pow(2,Math.ceil(Math.log2(Math.max(this.bounds.radius,.001))*8)/8),n=2*t/this.mapSize;xd.set(0,1,0),Math.abs(e.y)>.99&&xd.set(0,0,1),j0.lookAt(e,nS,xd),Ac.setFromRotationMatrix(j0),$0.copy(Ac).invert(),Bs.copy(this.bounds.center).applyQuaternion($0),Bs.x=Math.round(Bs.x/n)*n,Bs.y=Math.round(Bs.y/n)*n,Bs.applyQuaternion(Ac);let s=this.camera;s.quaternion.copy(Ac),s.position.copy(Bs).addScaledVector(e,2*t),s.left=-t,s.right=t,s.top=t,s.bottom=-t,s.near=0,s.far=3*t+n,s.updateProjectionMatrix(),s.updateMatrixWorld(!0)}render(e,t){this.updateCamera();let n=this.camera,s=e.getRenderTarget(),r=e.autoClear;e.getClearColor(Z0);let a=e.getClearAlpha();e.setRenderTarget(this.target),e.setClearColor(16777215,1),e.clear(!0,!0,!1),e.setClearColor(Z0,a),e.autoClear=!1,Nr(e,t,n,"shadow",this.target,this.filter),e.autoClear=r,e.setRenderTarget(s);let o=Te;o.shadowMap.value=this.depthTexture,o.shadowMapCmp.value=this.compareTexture,o.shadowMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),o.shadowMapSize.value.set(this.mapSize,this.mapSize),o.shadowEnabled.value=1}dispose(){this.target.dispose(),this.compareTexture.dispose(),Te.shadowMap.value===this.depthTexture&&(Te.shadowMap.value=null,Te.shadowMapCmp.value=null,Te.shadowEnabled.value=0)}};Bt();function ps(i,e=Ge,t=1,n=pt){return new st(1,1,{type:i,format:n,minFilter:e,magFilter:e,wrapS:Ft,wrapT:Ft,colorSpace:_i,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,count:t})}var yd=new $t(new Float32Array([0,0,0,0]),1,1,pt,ft);yd.needsUpdate=!0;var Rc=class{constructor({slices:e=2,steps:t=8,radius:n=1,thickness:s=.5,thicknessScale:r=.05,fadeStart:a=null,fadeEnd:o=null,temporal:l=!0,maxHistory:c=32,maxRadiusPixels:h=128,radianceClamp:u=8,blurPasses:d=2,depthTolerance:f=.03,normalThreshold:p=.8,historyClamp:x=2.5,planeSigma:g=.01,normalPower:m=16,skipFlat:b=!1}={}){Object.assign(this,{slices:e,steps:t,radius:n,thickness:s,thicknessScale:r,fadeStart:a,fadeEnd:o,temporal:l,maxHistory:c,maxRadiusPixels:h,radianceClamp:u,blurPasses:d,depthTolerance:f,normalThreshold:p,planeSigma:g,normalPower:m,historyClamp:x}),this.fullRes=new he(1,1),this.halfRes=new he(1,1);let S={fullRes:{value:this.fullRes},halfRes:{value:this.halfRes},projInfo:{value:new Tt},depthInfo:{value:new he},isOrtho:{value:0},uView:{value:new Xe},uViewInverse:{value:new Xe}};this.shared=S;let w=(T,v,y={})=>new Yt({glslVersion:Ot,vertexShader:bc,fragmentShader:T,defines:y,uniforms:{...S,...v},depthTest:!1,depthWrite:!1});this.geometryMaterial=w(B0,{tDepth:{value:null},tNormalVelocity:{value:null}}),this.traceMaterial=w(k0,{tGeo:{value:null},tNormalVelocity:{value:null},tPrevColor:{value:yd},radius:{value:n},thickness:{value:s},thicknessScale:{value:r},depthFade:{value:new he},maxRadiusPixels:{value:h},radianceClamp:{value:u},prevColorValid:{value:0},noiseFrame:{value:0},slices:{value:e},steps:{value:t},tSkip:{value:null}}),this.tileMaterial=w(V0,{tGeo:{value:null}}),this.skipMaterial=w(G0,{tTile:{value:null},radius:{value:n},maxRadiusPixels:{value:h}}),this.temporalMaterial=w(Mc,{tCurrent:{value:null},tGeo:{value:null},tHistory:{value:null},tHistoryGeo:{value:null},tNormalVelocity:{value:null},uPrevViewProjection:{value:Te.prevViewProjection.value},historyValid:{value:0},maxHistory:{value:c},depthTolerance:{value:f},normalThreshold:{value:p},historyClamp:{value:x}}),this.blurMaterial=w(wc,{tInput:{value:null},tGeo:{value:null},stepSize:{value:1},planeSigma:{value:g},normalPower:{value:m},tSkip:{value:null},skipReach:{value:0}}),this.blurPairMaterial=w(H0,{tInput:{value:null},tMask:{value:null},tGeo:{value:null},stepSize:{value:1},planeSigma:{value:g},normalPower:{value:m},tSkip:{value:null},skipReach:{value:0}}),this.skipFlat=b,this.geometryTarget=ps(ft,Ge,1,Zi),this.traceTarget=ps(ze),this.history=[0,1].map(()=>{let T=ps(ze,Ge,2);return T.textures[1].type=ft,T}),this.blurTargets=[ps(ze,nt),ps(ze,nt)],this.blurPairTargets=[0,1].map(()=>{let T=ps(ze,nt,2);return T.textures[1].minFilter=T.textures[1].magFilter=Ge,T}),this.tileTarget=ps(ft),this.skipTarget=ps(di),this.historyIndex=0,this.historyValid=!1,this.lastTemporal=l,this.output=this.blurTargets[1];let E=new Ct;E.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new mt(E,this.geometryMaterial),this.quad.frustumCulled=!1,this.scene=new Xt,this.scene.add(this.quad),this.quadCamera=new Dt(-1,1,1,-1,0,1)}setSize(e,t){let n=Math.max(1,Math.ceil(e/2)),s=Math.max(1,Math.ceil(t/2));if(this.fullRes.set(e,t),!(n===this.halfRes.x&&s===this.halfRes.y)){this.halfRes.set(n,s);for(let r of[this.geometryTarget,this.traceTarget,...this.history,...this.blurTargets,...this.blurPairTargets])r.setSize(n,s);for(let r of[this.tileTarget,this.skipTarget])r.setSize(Math.ceil(n/8),Math.ceil(s/8));this.historyValid=!1}}get skipFlat(){return this._skipFlat}set skipFlat(e){if(e=!!e,e!==this._skipFlat){this._skipFlat=e;for(let t of[this.traceMaterial,this.blurMaterial,this.blurPairMaterial])e?t.defines.GI_SKIP="":delete t.defines.GI_SKIP,t.needsUpdate=!0}}get texture(){return this.output.texture}resetHistory(){this.historyValid=!1}_pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.quadCamera)}_updateCamera(e){let t=e.projectionMatrix.elements,n=e.isOrthographicCamera?1:0,s=this.shared;s.projInfo.value.set(t[0],t[5],t[8]-t[12],t[9]-t[13]),s.depthInfo.value.set(t[10],t[14]),s.isOrtho.value=n,s.uView.value.copy(e.matrixWorldInverse),s.uViewInverse.value.copy(e.matrixWorld)}renderGeometry(e,{depthTexture:t,normalVelocity:n,camera:s}){let r=e.getRenderTarget();this._updateCamera(s);let a=this.geometryMaterial.uniforms;a.tDepth.value=t,a.tNormalVelocity.value=n,this._pass(e,this.geometryMaterial,this.geometryTarget),e.setRenderTarget(r),Te.giGeoMap.value=this.geometryTarget.texture}render(e,{depthTexture:t,normalVelocity:n,prevColor:s,camera:r,blur:a=!0}){let o=e.getRenderTarget(),l=e.autoClear;if(e.autoClear=!1,this.temporal!==this.lastTemporal&&(this.historyValid=!1),this.lastTemporal=this.temporal,this.renderGeometry(e,{depthTexture:t,normalVelocity:n,camera:r}),this.skipFlat){this.tileMaterial.uniforms.tGeo.value=this.geometryTarget.texture,this._pass(e,this.tileMaterial,this.tileTarget);let d=this.skipMaterial.uniforms;d.tTile.value=this.tileTarget.texture,d.radius.value=this.radius,d.maxRadiusPixels.value=this.maxRadiusPixels/2,this._pass(e,this.skipMaterial,this.skipTarget),this.traceMaterial.uniforms.tSkip.value=this.skipTarget.texture,this.blurMaterial.uniforms.tSkip.value=this.skipTarget.texture}let c=Te.frame.value,h=this.traceMaterial.uniforms;h.tGeo.value=this.geometryTarget.texture,h.tNormalVelocity.value=n,h.tPrevColor.value=s||yd,h.prevColorValid.value=s&&this.historyValid?1:0,h.radius.value=this.radius,h.thickness.value=this.thickness,h.thicknessScale.value=this.thicknessScale,h.depthFade.value.set(this.fadeStart??r.far*.3,this.fadeEnd??r.far*.5),h.maxRadiusPixels.value=this.maxRadiusPixels/2,h.radianceClamp.value=this.radianceClamp,h.slices.value=Math.max(1,Math.round(this.slices)),h.steps.value=Math.max(1,Math.round(this.steps)),h.noiseFrame.value=this.temporal?c:0,this._pass(e,this.traceMaterial,this.traceTarget);let u=this.traceTarget.texture;if(this.temporal){let d=this.history[this.historyIndex],f=this.history[1-this.historyIndex],p=this.temporalMaterial.uniforms;p.tCurrent.value=this.traceTarget.texture,p.tGeo.value=this.geometryTarget.texture,p.tHistory.value=d.textures[0],p.tHistoryGeo.value=d.textures[1],p.tNormalVelocity.value=n,p.uPrevViewProjection.value=Te.prevViewProjection.value,p.historyValid.value=this.historyValid?1:0,p.maxHistory.value=Math.max(1,this.maxHistory),p.depthTolerance.value=this.depthTolerance,p.normalThreshold.value=this.normalThreshold,p.historyClamp.value=this.historyClamp,this._pass(e,this.temporalMaterial,f),this.historyIndex=1-this.historyIndex,u=f.textures[0]}this.historyValid=!0,this.blurSource=u,a&&this._blur(e,u,0),e.setRenderTarget(o),e.autoClear=l,a&&(Te.giMap.value=this.output.texture),Te.depthTexture.value=t,Te.giEnabled.value=1}get blurPassCount(){return Math.max(0,Math.round(this.blurPasses))}_blur(e,t,n){let s=e.getRenderTarget(),r=this.blurMaterial.uniforms;r.tGeo.value=this.geometryTarget.texture,r.planeSigma.value=this.planeSigma,r.normalPower.value=this.normalPower;let a=this.blurPassCount;for(let o=n;o<Math.max(a,1);o++){let l=this.blurTargets[(Math.max(a,1)-1-o)%2===0?1:0];r.tInput.value=t,r.stepSize.value=a===0?0:1<<o,r.skipReach.value=this._skipReach(o),this._pass(e,this.blurMaterial,l),t=l.texture}this.output={texture:t},e.setRenderTarget(s)}_skipReach(e){return!this.temporal||this.historyClamp>0?Math.ceil((2*((1<<e+1)-1)+1)/8):0}blurWith(e,t){let n=e.getRenderTarget(),s=this.blurPassCount,r=t.blurPassCount,a=t.blurMaterial.uniforms.planeSigma.value===this.planeSigma&&t.blurMaterial.uniforms.normalPower.value===this.normalPower,o=s>0&&r>0&&a?Math.min(s,r):0,l=this.blurSource,c=t.blurSource,h=this.blurPairMaterial.uniforms;h.tGeo.value=this.geometryTarget.texture,h.planeSigma.value=this.planeSigma,h.normalPower.value=this.normalPower;for(let u=0;u<o;u++){let d=this.blurPairTargets[u%2];h.tInput.value=l,h.tMask.value=c,h.stepSize.value=1<<u,h.skipReach.value=this._skipReach(u),this._pass(e,this.blurPairMaterial,d),l=d.textures[0],c=d.textures[1]}e.setRenderTarget(n),this._blur(e,l,o),t._blur(e,c,o),Te.giMap.value=this.output.texture}dispose(){for(let e of[this.geometryTarget,this.traceTarget,...this.history,...this.blurTargets,...this.blurPairTargets,this.tileTarget,this.skipTarget])e.dispose();for(let e of[this.geometryMaterial,this.traceMaterial,this.temporalMaterial,this.blurMaterial,this.blurPairMaterial,this.tileMaterial,this.skipMaterial])e.dispose();this.quad.geometry.dispose(),Te.giMap.value===this.output.texture&&(Te.giMap.value=null,Te.giEnabled.value=0)}};Bt();var K0=`${Yn}
uniform sampler2D tGeo;
uniform mat4 uView;
uniform mat4 uViewInverse;
uniform float noiseFrame;

#define SHADOW_FRAME noiseFrame
${_c}

layout(location = 0) out vec4 outShadow;

void main() {
  ivec2 h = ivec2(gl_FragCoord.xy);
  vec4 g = texelFetch(tGeo, h, 0);
  if (g.x <= 0.0) {
    outShadow = vec4(1.0);
    return;
  }
  vec3 P = (uViewInverse * vec4(viewPosition(halfToUv(h), g.x), 1.0)).xyz;
  float s = getShadow(P, unpackNormal(g.y));
  // Kernel radius in world, then in half-res texels at this depth.
  vec3 row0 = vec3(shadowMatrix[0][0], shadowMatrix[1][0], shadowMatrix[2][0]);
  float radiusWorld = shadowKernelRadius * 2.0 / length(row0);
  vec3 Pv = viewPosition(halfToUv(h), g.x);
  float texelWorld = length(viewPosition(halfToUv(h + ivec2(0, 1)), g.x) - Pv);
  outShadow = vec4(s, radiusWorld / max(texelWorld, 1e-6), s, s);
}
`;function Pc(i,e=1){return new st(1,1,{type:i,format:pt,minFilter:Ge,magFilter:Ge,wrapS:Ft,wrapT:Ft,colorSpace:_i,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,count:e})}var Fr=class{constructor(e,{maxHistory:t=8,historyClamp:n=2,blurPasses:s=2,pcfSamples:r=16,blockerSamples:a=16}={}){this.gi=e,this.maxHistory=t,this.historyClamp=n,this.blurPasses=s;let o=(h,u,d={})=>new Yt({glslVersion:Ot,vertexShader:bc,fragmentShader:h,uniforms:{...e.shared,...u},defines:d,depthTest:!1,depthWrite:!1}),l=Te;this.traceMaterial=o(K0,{tGeo:{value:null},noiseFrame:{value:0},shadowMap:l.shadowMap,shadowMapCmp:l.shadowMapCmp,shadowMatrix:l.shadowMatrix,shadowMapSize:l.shadowMapSize,shadowLightSize:l.shadowLightSize,shadowSoftness:l.shadowSoftness,shadowBias:l.shadowBias,shadowNormalBias:l.shadowNormalBias,shadowEnabled:l.shadowEnabled,shadowMaxRadius:l.shadowMaxRadius,shadowTwoSided:l.shadowTwoSided,shadowTranslucency:l.shadowTranslucency,shadowLayerT:l.shadowLayerT,shadowLayerSpacing:l.shadowLayerSpacing,shadowMinTexels:l.shadowMinTexels},{SHADOW_PCF_SAMPLES:r,SHADOW_BLOCKER_SAMPLES:a}),this.temporalMaterial=o(Mc,{tCurrent:{value:null},tGeo:{value:null},tHistory:{value:null},tHistoryGeo:{value:null},tNormalVelocity:{value:null},uPrevViewProjection:{value:l.prevViewProjection.value},historyValid:{value:0},maxHistory:{value:t},depthTolerance:{value:e.depthTolerance},normalThreshold:{value:e.normalThreshold},historyClamp:{value:n}}),this.blurMaterial=o(wc,{tInput:{value:null},tGeo:{value:null},stepSize:{value:1},planeSigma:{value:e.planeSigma},normalPower:{value:e.normalPower}},{PENUMBRA_LIMIT:""}),this.traceTarget=Pc(ze),this.history=[0,1].map(()=>{let h=Pc(ze,2);return h.textures[1].type=ft,h}),this.blurTargets=[Pc(ze),Pc(ze)],this.historyIndex=0,this.historyValid=!1,this.output=this.blurTargets[1];let c=new Ct;c.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new mt(c,this.traceMaterial),this.quad.frustumCulled=!1,this.scene=new Xt,this.scene.add(this.quad),this.quadCamera=new Dt(-1,1,1,-1,0,1),this.width=0,this.height=0}get texture(){return this.output.texture}_pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.quadCamera)}_syncSize(){let{x:e,y:t}=this.gi.halfRes;if(!(e===this.width&&t===this.height)){this.width=e,this.height=t;for(let n of[this.traceTarget,...this.history,...this.blurTargets])n.setSize(e,t);this.historyValid=!1}}render(e,{normalVelocity:t,blur:n=!0}){this._syncSize();let s=e.getRenderTarget(),r=this.gi.geometryTarget.texture,a=this.traceMaterial.uniforms;a.tGeo.value=r,a.noiseFrame.value=Te.frame.value,this._pass(e,this.traceMaterial,this.traceTarget);let o=this.history[this.historyIndex],l=this.history[1-this.historyIndex],c=this.temporalMaterial.uniforms;c.tCurrent.value=this.traceTarget.texture,c.tGeo.value=r,c.tHistory.value=o.textures[0],c.tHistoryGeo.value=o.textures[1],c.tNormalVelocity.value=t,c.uPrevViewProjection.value=Te.prevViewProjection.value,c.historyValid.value=this.historyValid?1:0,c.maxHistory.value=Math.max(1,this.maxHistory),c.historyClamp.value=this.historyClamp,this._pass(e,this.temporalMaterial,l),this.historyIndex=1-this.historyIndex,this.historyValid=!0,this.blurSource=l.textures[0],e.setRenderTarget(s),n&&this._blur(e,this.blurSource,0),Te.shadowMaskEnabled.value=1}get blurPassCount(){return Math.max(0,Math.round(this.blurPasses))}_blur(e,t,n){let s=e.getRenderTarget(),r=this.blurMaterial.uniforms;r.tGeo.value=this.gi.geometryTarget.texture;let a=this.blurPassCount;for(let o=n;o<Math.max(a,1);o++){let l=this.blurTargets[(Math.max(a,1)-1-o)%2===0?1:0];r.tInput.value=t,r.stepSize.value=a===0?0:1<<o,this._pass(e,this.blurMaterial,l),t=l.texture}this.output={texture:t},e.setRenderTarget(s),Te.shadowMask.value=t}resetHistory(){this.historyValid=!1}dispose(){for(let e of[this.traceTarget,...this.history,...this.blurTargets])e.dispose();for(let e of[this.traceMaterial,this.temporalMaterial,this.blurMaterial])e.dispose();this.quad.geometry.dispose(),Te.shadowMask.value===this.output.texture&&(Te.shadowMask.value=null,Te.shadowMaskEnabled.value=0)}};Bt();var Ic=`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,_d=`
precision highp float;
uniform sampler2D tInput;
uniform float weight;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
void main() {
  outColor = textureLod(tInput, vUv, 0.0) * weight;
}
`;var J0=`
precision highp float;
uniform float cameraNear;
uniform float cameraFar;
uniform float focus;
uniform float aperture;
uniform float maxCoc;

float linearDepth(float d) {
  return cameraNear * cameraFar / (cameraFar - d * (cameraFar - cameraNear));
}

float cocAt(float d) {
  return clamp(aperture * (1.0 - focus / linearDepth(d)), -maxCoc, maxCoc);
}
`,Q0=`
${J0}
uniform sampler2D tColor;
uniform sampler2D tDepth;
layout(location = 0) out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) * 2;
  ivec2 size = textureSize(tColor, 0) - 1;
  vec3 color = vec3(0.0);
  float near = 1.0;
  for (int i = 0; i < 4; i++) {
    ivec2 q = min(p + ivec2(i & 1, i >> 1), size);
    color += texelFetch(tColor, q, 0).rgb;
    near = min(near, texelFetch(tDepth, q, 0).r);
  }
  outColor = vec4(color * 0.25, cocAt(near));
}
`,eg=`
precision highp float;
uniform sampler2D tHalf;
uniform int tile;
layout(location = 0) out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy) * tile;
  ivec2 size = textureSize(tHalf, 0) - 1;
  float maxAbs = 0.0, maxNear = 0.0;
  for (int y = 0; y < 32; y++) {
    if (y >= tile) break;
    for (int x = 0; x < 32; x++) {
      if (x >= tile) break;
      float c = texelFetch(tHalf, min(p + ivec2(x, y), size), 0).a;
      maxAbs = max(maxAbs, abs(c));
      maxNear = max(maxNear, -c);
    }
  }
  outColor = vec4(maxAbs, maxNear, 0.0, 1.0);
}
`,tg=`
precision highp float;
uniform sampler2D tTiles;
uniform int reach;
layout(location = 0) out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 size = textureSize(tTiles, 0) - 1;
  float r = texelFetch(tTiles, p, 0).r;
  for (int y = -4; y <= 4; y++) {
    if (abs(y) > reach) continue;
    for (int x = -4; x <= 4; x++) {
      if (abs(x) > reach) continue;
      r = max(r, texelFetch(tTiles, clamp(p + ivec2(x, y), ivec2(0), size), 0).g);
    }
  }
  outColor = vec4(r, 0.0, 0.0, 1.0);
}
`,ig=`
precision highp float;
uniform sampler2D tHalf;
uniform sampler2D tReach;
uniform vec2 resolution;
uniform int tile;
uniform int maxSamples;
uniform float density;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 center = texelFetch(tHalf, p, 0);
  float c0 = center.a;
  float reach = texelFetch(tReach, p / tile, 0).r;
  if (reach < 0.5) {
    outColor = vec4(center.rgb, 0.0);
    return;
  }
  int n = clamp(int(reach * reach * density), 8, maxSamples);
  float rotation = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  vec3 sum = center.rgb;
  float total = 1.0, front = 0.0;
  for (int i = 0; i < 128; i++) {
    if (i >= n) break;
    float r = sqrt((float(i) + 0.5) / float(n)) * reach;
    float a = float(i) * 2.399963229728653 + rotation;
    vec2 uv = vUv + vec2(cos(a), sin(a)) * r / resolution;
    vec4 s = textureLod(tHalf, uv, 0.0);
    float spread = s.a < c0 ? abs(s.a) : min(abs(s.a), abs(c0));
    float w = clamp((spread - r) * 0.5 + 0.5, 0.0, 1.0) * step(0.5, spread);
    sum += s.rgb * w;
    total += w;
    if (s.a < c0 - 0.5 && abs(s.a) > abs(c0)) front += w;
  }
  outColor = vec4(sum / total, clamp(front / total * 4.0, 0.0, 1.0));
}
`,ng=`
${J0}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tBlur;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

void main() {
  vec4 sharp = texelFetch(tColor, ivec2(gl_FragCoord.xy), 0);
  float c0 = cocAt(texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r);
  vec4 blur = textureLod(tBlur, vUv, 0.0);
  float amount = max(smoothstep(0.5, 1.5, abs(c0)), blur.a);
  outColor = vec4(mix(sharp.rgb, blur.rgb, amount), sharp.a);
}
`,sg=`
precision highp float;
uniform sampler2D tPrev;
uniform sampler2D tCurrent;
uniform float weight;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

void main() {
  outColor = mix(textureLod(tPrev, vUv, 0.0), textureLod(tCurrent, vUv, 0.0), weight);
}
`;function ms(i=Ge){return new st(1,1,{type:ze,format:pt,minFilter:i,magFilter:i,wrapS:Ft,wrapT:Ft,colorSpace:_i,depthBuffer:!1,generateMipmaps:!1})}function Ur(i,e){return new Yt({glslVersion:Ot,vertexShader:Ic,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1})}var ks=8,Ha=class{constructor({focus:e=5,aperture:t=0,maxBlur:n=.04,density:s=.6,maxSamples:r=64}={}){this.focus=e,this.aperture=t,this.maxBlur=n,this.density=s,this.maxSamples=r,this.width=0,this.height=0,this.halfTarget=ms(nt),this.tileTarget=ms(),this.reachTarget=ms(),this.gatherTarget=ms(nt),this.outputTarget=ms(nt),this.blendTarget=ms(nt),this.lensTargets=[ms(nt),ms(nt)],this.lensIndex=0;let a=()=>({cameraNear:{value:.1},cameraFar:{value:100},focus:{value:5},aperture:{value:0},maxCoc:{value:1}});this.lensUniforms=[];let o=c=>{let h=a();return this.lensUniforms.push(h),{...h,...c}};this.prefilterMaterial=Ur(Q0,o({tColor:{value:null},tDepth:{value:null}})),this.tileMaterial=Ur(eg,{tHalf:{value:this.halfTarget.texture},tile:{value:ks}}),this.dilateMaterial=Ur(tg,{tTiles:{value:this.tileTarget.texture},reach:{value:1}}),this.gatherMaterial=Ur(ig,{tHalf:{value:this.halfTarget.texture},tReach:{value:this.reachTarget.texture},resolution:{value:new he},tile:{value:ks},maxSamples:{value:r},density:{value:s}}),this.compositeMaterial=Ur(ng,o({tColor:{value:null},tDepth:{value:null},tBlur:{value:this.gatherTarget.texture}})),this.accumulateMaterial=Ur(sg,{tPrev:{value:null},tCurrent:{value:null},weight:{value:1}});let l=new Ct;l.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new mt(l),this.quad.frustumCulled=!1,this.scene=new Xt,this.scene.add(this.quad),this.camera=new Dt(-1,1,1,-1,0,1)}get materials(){return[this.prefilterMaterial,this.tileMaterial,this.dilateMaterial,this.gatherMaterial,this.compositeMaterial,this.accumulateMaterial]}get active(){return this.aperture>0}setSize(e,t){if(e===this.width&&t===this.height)return;this.width=e,this.height=t;let n=Math.ceil(e/2),s=Math.ceil(t/2);this.halfTarget.setSize(n,s),this.gatherTarget.setSize(n,s),this.tileTarget.setSize(Math.ceil(n/ks),Math.ceil(s/ks)),this.reachTarget.setSize(Math.ceil(n/ks),Math.ceil(s/ks)),this.outputTarget.setSize(e,t),this.blendTarget.setSize(e,t);for(let r of this.lensTargets)r.setSize(e,t);this.gatherMaterial.uniforms.resolution.value.set(e,t)}_pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}_apertureInPixels(){return this.aperture*this.height}gather(e,t,n,s){let r=this._apertureInPixels(),a=Math.max(1,Math.min(r,this.maxBlur*this.height));for(let c of this.lensUniforms)c.cameraNear.value=s.near,c.cameraFar.value=s.far,c.focus.value=this.focus,c.aperture.value=r,c.maxCoc.value=a;this.dilateMaterial.uniforms.reach.value=Math.min(4,Math.ceil(a/(ks*2))),this.gatherMaterial.uniforms.maxSamples.value=this.maxSamples,this.gatherMaterial.uniforms.density.value=this.density;let o=this.prefilterMaterial.uniforms;o.tColor.value=t,o.tDepth.value=n,this._pass(e,this.prefilterMaterial,this.halfTarget),this._pass(e,this.tileMaterial,this.tileTarget),this._pass(e,this.dilateMaterial,this.reachTarget),this._pass(e,this.gatherMaterial,this.gatherTarget);let l=this.compositeMaterial.uniforms;return l.tColor.value=t,l.tDepth.value=n,this._pass(e,this.compositeMaterial,this.outputTarget),this.outputTarget.texture}lensSample(e,t,n){let s=2*Math.PI*Dc(e,3),r=Math.sqrt(Dc(e,2)),a=t.projectionMatrix.elements,o=a[5]*this.height/2,l=this._apertureInPixels()*this.focus/o;return n.x=Math.cos(s)*r*l,n.y=Math.sin(s)*r*l,n.jx=a[0]*n.x/this.focus+(Dc(e,5)-.5)*2/this.width,n.jy=a[5]*n.y/this.focus+(Dc(e,7)-.5)*2/this.height,n}accumulate(e,t,n){let s=this.lensTargets[this.lensIndex];this.lensIndex=1-this.lensIndex;let r=this.lensTargets[this.lensIndex],a=this.accumulateMaterial.uniforms;return a.tPrev.value=s.texture,a.tCurrent.value=t,a.weight.value=1/n,this._pass(e,this.accumulateMaterial,r),r.texture}get lensResult(){return this.lensTargets[this.lensIndex].texture}blend(e,t,n,s){let r=this.accumulateMaterial.uniforms;return r.tPrev.value=t,r.tCurrent.value=n,r.weight.value=s,this._pass(e,this.accumulateMaterial,this.blendTarget),this.blendTarget.texture}dispose(){for(let e of[this.halfTarget,this.tileTarget,this.reachTarget,this.gatherTarget,this.outputTarget,this.blendTarget,...this.lensTargets])e.dispose();for(let e of this.materials)e.dispose();this.quad.geometry.dispose()}};function Dc(i,e){let t=1,n=0;for(;i>0;)t/=e,n+=t*(i%e),i=Math.floor(i/e);return n}var rg=`
precision highp float;
uniform sampler2D tInput;
uniform vec2 texel;
uniform float karis;
uniform float clampMax;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

vec3 tap(vec2 o) {
  vec3 c = textureLod(tInput, vUv + o * texel, 0.0).rgb;
  c = max(c, vec3(0.0));
  return min(c, vec3(clampMax));
}

float karisWeight(vec3 c) {
  return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722)));
}

void main() {
  vec3 a = tap(vec2(-2.0, 2.0)), b = tap(vec2(0.0, 2.0)), c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0)), e = tap(vec2(0.0)), f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0)), h = tap(vec2(0.0, -2.0)), i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0)), k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0)), m = tap(vec2(1.0, -1.0));

  vec3 g0 = (j + k + l + m) * 0.25;
  vec3 g1 = (a + b + d + e) * 0.25;
  vec3 g2 = (b + c + e + f) * 0.25;
  vec3 g3 = (d + e + g + h) * 0.25;
  vec3 g4 = (e + f + h + i) * 0.25;
  if (karis > 0.5) {
    float k0 = karisWeight(g0), k1 = karisWeight(g1), k2 = karisWeight(g2), k3 = karisWeight(g3), k4 = karisWeight(g4);
    vec3 sum = g0 * k0 * 0.5 + (g1 * k1 + g2 * k2 + g3 * k3 + g4 * k4) * 0.125;
    float wsum = k0 * 0.5 + (k1 + k2 + k3 + k4) * 0.125;
    outColor = vec4(sum / wsum, 1.0);
  } else {
    outColor = vec4(g0 * 0.5 + (g1 + g2 + g3 + g4) * 0.125, 1.0);
  }
}
`,ag=`
precision highp float;
uniform sampler2D tLow;
uniform sampler2D tHigh;
uniform vec2 texel;
uniform float radius;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

void main() {
  vec3 s = textureLod(tLow, vUv + vec2(-1.0, -1.0) * texel, 0.0).rgb;
  s += textureLod(tLow, vUv + vec2(0.0, -1.0) * texel, 0.0).rgb * 2.0;
  s += textureLod(tLow, vUv + vec2(1.0, -1.0) * texel, 0.0).rgb;
  s += textureLod(tLow, vUv + vec2(-1.0, 0.0) * texel, 0.0).rgb * 2.0;
  s += textureLod(tLow, vUv, 0.0).rgb * 4.0;
  s += textureLod(tLow, vUv + vec2(1.0, 0.0) * texel, 0.0).rgb * 2.0;
  s += textureLod(tLow, vUv + vec2(-1.0, 1.0) * texel, 0.0).rgb;
  s += textureLod(tLow, vUv + vec2(0.0, 1.0) * texel, 0.0).rgb * 2.0;
  s += textureLod(tLow, vUv + vec2(1.0, 1.0) * texel, 0.0).rgb;
  outColor = vec4(textureLod(tHigh, vUv, 0.0).rgb + s / 16.0 * radius, 1.0);
}
`;var rS=`
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
  vec3(0.6274, 0.0691, 0.0164),
  vec3(0.3293, 0.9195, 0.0880),
  vec3(0.0433, 0.0113, 0.8956)
);
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
  vec3(1.6605, -0.1246, -0.0182),
  vec3(-0.5876, 1.1329, -0.1006),
  vec3(-0.0728, -0.0083, 1.1187)
);

vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

// Display P3 output (opt-in): linear Rec.2020 and linear sRGB to linear P3, all D65.
const mat3 LINEAR_REC2020_TO_LINEAR_P3 = mat3(
  vec3(1.3435783, -0.0652975, 0.0028218),
  vec3(-0.2821797, 1.0757879, -0.0195985),
  vec3(-0.0613986, -0.0104905, 1.0167767)
);
const mat3 LINEAR_SRGB_TO_LINEAR_P3 = mat3(
  vec3(0.8224621, 0.0331941, 0.0170827),
  vec3(0.1775380, 0.9668058, 0.0723974),
  vec3(0.0, 0.0, 0.9105199)
);

// AgX up to its display-linear Rec.2020 result, before the gamut it is shown in.
vec3 agxRec2020(vec3 color) {
  const mat3 inset = mat3(
    vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859)
  );
  const mat3 outset = mat3(
    vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405)
  );
  const float minEv = -12.47393;
  const float maxEv = 4.026069;
  color = inset * (LINEAR_SRGB_TO_LINEAR_REC2020 * color);
  color = clamp((log2(max(color, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
  color = outset * agxContrast(color);
  return pow(max(color, 0.0), vec3(2.2));
}

vec3 agx(vec3 color) {
  return clamp(LINEAR_REC2020_TO_LINEAR_SRGB * agxRec2020(color), 0.0, 1.0);
}

vec3 aces(vec3 color) {
  const mat3 inputMat = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  const mat3 outputMat = mat3(
    vec3(1.60475, -0.10208, -0.00327),
    vec3(-0.53108, 1.10813, -0.07276),
    vec3(-0.07367, -0.00605, 1.07602)
  );
  color = inputMat * (color / 0.6);
  vec3 a = color * (color + 0.0245786) - 0.000090537;
  vec3 b = color * (0.983729 * color + 0.4329510) + 0.238081;
  return clamp(outputMat * (a / b), 0.0, 1.0);
}

vec3 neutral(vec3 color) {
  const float start = 0.76;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < start) return color;
  float d = 1.0 - start;
  float newPeak = 1.0 - d * d / (peak + d - start);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}

vec3 linearToSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(pow(c, vec3(1.0 / 2.4)) * 1.055 - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308))));
}
`,og=`
precision highp float;
uniform sampler2D tColor;
uniform sampler2D tBloom;
uniform sampler2D tNormalVelocity;
uniform sampler2D tDepth;
uniform float bloomStrength;
uniform float bloomScale;
uniform float exposure;
uniform float vignette;
uniform float grain;
uniform float aberration;
uniform float saturation;
uniform float contrast;
uniform int tonemapper;
uniform float displayP3;
uniform float frame;
uniform int debugView;
uniform float clipWarning;
uniform float cameraNear;
uniform float cameraFar;
uniform float isOrtho;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

${rS}
${Sc}

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float linearDepth(float d) {
  return isOrtho > 0.5
    ? cameraNear + d * (cameraFar - cameraNear)
    : cameraNear * cameraFar / (cameraFar - d * (cameraFar - cameraNear));
}

void main() {
  if (debugView == 1) {
    vec4 nv = textureLod(tNormalVelocity, vUv, 0.0);
    float bg = step(1.0, textureLod(tDepth, vUv, 0.0).r);
    outColor = vec4(mix(octDecode(nv.xy) * 0.5 + 0.5, vec3(0.0), bg), 1.0);
    return;
  }
  if (debugView == 2) {
    float z = linearDepth(textureLod(tDepth, vUv, 0.0).r);
    float t = log2(z / cameraNear) / log2(cameraFar / cameraNear);
    outColor = vec4(vec3(1.0 - t), 1.0);
    return;
  }
  if (debugView == 3) {
    vec2 v = textureLod(tNormalVelocity, vUv, 0.0).zw;
    outColor = vec4(abs(v) * 50.0, 0.0, 1.0);
    return;
  }
  if (debugView == 4) {
    outColor = vec4(linearToSRGB(textureLod(tColor, vUv, 0.0).rgb), 1.0);
    return;
  }

  vec2 centred = vUv - 0.5;
  vec3 color;
  if (aberration > 0.0) {
    vec2 o = centred * dot(centred, centred) * aberration * 0.05;
    color = vec3(
      textureLod(tColor, vUv - o, 0.0).r,
      textureLod(tColor, vUv, 0.0).g,
      textureLod(tColor, vUv + o, 0.0).b);
  } else {
    color = textureLod(tColor, vUv, 0.0).rgb;
  }
  color = max(color, vec3(0.0));
  if (bloomStrength > 0.0) color = mix(color, textureLod(tBloom, vUv, 0.0).rgb * bloomScale, bloomStrength);

  color *= exposure;
  if (vignette > 0.0) {
    float edge = length(centred) * 2.0;
    color *= mix(1.0, smoothstep(1.6, 0.3, edge), vignette);
  }

  if (displayP3 > 0.5 && tonemapper == 0) color = clamp(LINEAR_REC2020_TO_LINEAR_P3 * agxRec2020(color), 0.0, 1.0);
  else if (tonemapper == 0) color = agx(color);
  else if (tonemapper == 1) color = aces(color);
  else if (tonemapper == 2) color = neutral(color);
  else color = clamp(color, 0.0, 1.0);
  // The other tonemappers give sRGB colours: the same colours on a P3 canvas.
  if (displayP3 > 0.5 && tonemapper != 0) color = LINEAR_SRGB_TO_LINEAR_P3 * color;

  vec3 c = linearToSRGB(color);
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(luma), c, saturation);
  c = (c - 0.5) * contrast + 0.5;

  // Exposure check: red at clipping, yellow in the 0.90-0.96 target band for paper whites.
  if (debugView == 5) {
    float m = max(c.r, max(c.g, c.b));
    vec3 v = vec3(luma);
    if (m >= 0.96) v = vec3(1.0, 0.0, 0.0);
    else if (m >= 0.9) v = vec3(1.0, 0.85, 0.0);
    outColor = vec4(v, 1.0);
    return;
  }
  // Overlay on the beauty image: tints displayed luminance above 0.97 yellow.
  if (clipWarning > 0.5 && dot(clamp(c, 0.0, 1.0), vec3(0.2126, 0.7152, 0.0722)) > 0.97) {
    outColor = vec4(1.0, 0.85, 0.0, 1.0);
    return;
  }
  if (grain > 0.0) {
    float n = hash12(gl_FragCoord.xy + vec2(mod(frame, 512.0) * 17.31, mod(frame, 509.0) * 7.77)) - 0.5;
    c += n * grain * (1.0 - 0.6 * abs(luma * 2.0 - 1.0));
  }
  c += (ign(gl_FragCoord.xy + 5.588238 * mod(frame, 64.0)) - 0.5) / 255.0;
  outColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`;var lg=`
precision highp float;
uniform sampler2D tInput;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const float SPAN_MAX = 8.0;
const float REDUCE_MUL = 0.125;
const float REDUCE_MIN = 0.0078125;
const float EDGE_THRESHOLD = 0.166;
const float EDGE_THRESHOLD_MIN = 0.0833;

void main() {
  vec2 texel = 1.0 / vec2(textureSize(tInput, 0));
  vec3 middle = textureLod(tInput, vUv, 0.0).rgb;
  vec3 nw = textureLod(tInput, vUv + vec2(-1.0, -1.0) * texel, 0.0).rgb;
  vec3 ne = textureLod(tInput, vUv + vec2(1.0, -1.0) * texel, 0.0).rgb;
  vec3 sw = textureLod(tInput, vUv + vec2(-1.0, 1.0) * texel, 0.0).rgb;
  vec3 se = textureLod(tInput, vUv + vec2(1.0, 1.0) * texel, 0.0).rgb;

  float lNW = dot(nw, LUMA), lNE = dot(ne, LUMA), lSW = dot(sw, LUMA), lSE = dot(se, LUMA);
  float lM = dot(middle, LUMA);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(EDGE_THRESHOLD_MIN, lMax * EDGE_THRESHOLD)) {
    outColor = vec4(middle, 1.0);
    return;
  }

  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * REDUCE_MUL, REDUCE_MIN);
  float scale = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
  dir = clamp(dir * scale, -SPAN_MAX, SPAN_MAX) * texel;

  vec3 inner = 0.5 * (
    textureLod(tInput, vUv + dir * (1.0 / 3.0 - 0.5), 0.0).rgb +
    textureLod(tInput, vUv + dir * (2.0 / 3.0 - 0.5), 0.0).rgb);
  vec3 outer = inner * 0.5 + 0.25 * (
    textureLod(tInput, vUv - dir * 0.5, 0.0).rgb +
    textureLod(tInput, vUv + dir * 0.5, 0.0).rgb);
  float lOuter = dot(outer, LUMA);
  outColor = vec4((lOuter < lMin || lOuter > lMax) ? inner : outer, 1.0);
}
`;var cg=`
precision highp float;
uniform sampler2D tCurrent;
uniform sampler2D tHistory;
uniform sampler2D tNormalVelocity;
uniform sampler2D tDepth;
uniform vec2 resolution;
uniform float feedback;
uniform float hasHistory;
uniform float clampGamma;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

vec3 toYCoCg(vec3 c) { return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); }
vec3 fromYCoCg(vec3 c) { return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }
// Tonemapped weights, so a few very bright samples don't dominate the blend.
vec3 compress(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 expand(vec3 c) { return c / max(1.0 - max(c.r, max(c.g, c.b)), 1e-4); }
// History through a Catmull-Rom filter (five bilinear taps), so resampling it every frame doesn't blur.
vec3 sampleHistory(vec2 uv) {
  vec2 pos = uv * resolution;
  vec2 c = floor(pos - 0.5) + 0.5;
  vec2 f = pos - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / resolution, t3 = (c + 2.0) / resolution, t12 = (c + w2 / w12) / resolution;
  vec3 r = textureLod(tHistory, vec2(t12.x, t0.y), 0.0).rgb * w12.x * w0.y
    + textureLod(tHistory, vec2(t0.x, t12.y), 0.0).rgb * w0.x * w12.y
    + textureLod(tHistory, t12, 0.0).rgb * w12.x * w12.y
    + textureLod(tHistory, vec2(t3.x, t12.y), 0.0).rgb * w3.x * w12.y
    + textureLod(tHistory, vec2(t12.x, t3.y), 0.0).rgb * w12.x * w3.y;
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return max(r / w, vec3(0.0));
}

void main() {
  vec2 texel = 1.0 / resolution;
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 size = ivec2(resolution) - 1;
  vec3 cur = compress(texelFetch(tCurrent, p, 0).rgb);
  // Neighbourhood statistics, and the nearest depth's velocity.
  vec3 m1 = vec3(0.0), m2 = vec3(0.0);
  float nearest = 1.0;
  ivec2 nearestP = p;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 q = clamp(p + ivec2(x, y), ivec2(0), size);
    vec3 c = toYCoCg(compress(texelFetch(tCurrent, q, 0).rgb));
    m1 += c;
    m2 += c * c;
    float d = texelFetch(tDepth, q, 0).r;
    if (d < nearest) {
      nearest = d;
      nearestP = q;
    }
  }
  m1 /= 9.0;
  vec3 sigma = sqrt(max(m2 / 9.0 - m1 * m1, 0.0));
  vec2 velocity = texelFetch(tNormalVelocity, nearestP, 0).zw;
  vec2 prevUv = vUv - 0.5 * velocity;
  if (hasHistory < 0.5 || any(lessThan(prevUv, vec2(0.0))) || any(greaterThan(prevUv, vec2(1.0)))) {
    outColor = vec4(expand(cur), 1.0);
    return;
  }
  vec3 hist = toYCoCg(compress(sampleHistory(prevUv)));
  // A non-finite history (a degenerate frame) would stick: start over from this frame.
  if (any(isnan(hist)) || any(isinf(hist))) hist = toYCoCg(cur);
  // Clip the history toward the neighbourhood's mean, into its box.
  vec3 lo = m1 - clampGamma * sigma, hi = m1 + clampGamma * sigma;
  vec3 center = 0.5 * (lo + hi), extent = max(0.5 * (hi - lo), vec3(1e-5));
  vec3 off = hist - center;
  vec3 ts = abs(off / extent);
  float t = max(ts.x, max(ts.y, ts.z));
  if (t > 1.0) hist = center + off / t;
  // Less history where things move fast (sub-pixel resampling blurs).
  float speed = length(velocity * resolution * 0.5);
  float alpha = mix(1.0 - feedback, 0.5, clamp(speed / 16.0, 0.0, 1.0));
  vec3 result = mix(fromYCoCg(hist), cur, alpha);
  outColor = vec4(expand(result), 1.0);
}
`;var hg=`
precision highp float;
uniform sampler2D tCurrent;
uniform sampler2D tHistory;
uniform sampler2D tNormalVelocity;
uniform sampler2D tDepth;
uniform sampler2D tPrevDepth;
uniform vec2 renderRes;
uniform vec2 outRes;
uniform vec2 jitter;
uniform float hasHistory;
uniform float hasPrevDepth;
uniform float maxAccumulation;
uniform float historyCap;
uniform float clampGamma;
uniform float depthTolerance;
uniform float cameraNear;
uniform float cameraFar;
uniform float isOrtho;
in vec2 vUv;
layout(location = 0) out vec4 outColor;

vec3 toYCoCg(vec3 c) { return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); }
vec3 fromYCoCg(vec3 c) { return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }
vec3 compress(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 expand(vec3 c) { return c / max(1.0 - max(c.r, max(c.g, c.b)), 1e-4); }

float linearDepth(float d) {
  return isOrtho > 0.5 ? cameraNear + d * (cameraFar - cameraNear) : cameraNear * cameraFar / (cameraFar - d * (cameraFar - cameraNear));
}

// History through a Catmull-Rom filter (five bilinear taps), so resampling it every frame doesn't blur.
vec3 sampleHistory(vec2 uv) {
  vec2 pos = uv * outRes;
  vec2 c = floor(pos - 0.5) + 0.5;
  vec2 f = pos - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / outRes, t3 = (c + 2.0) / outRes, t12 = (c + w2 / w12) / outRes;
  vec3 r = textureLod(tHistory, vec2(t12.x, t0.y), 0.0).rgb * w12.x * w0.y
    + textureLod(tHistory, vec2(t0.x, t12.y), 0.0).rgb * w0.x * w12.y
    + textureLod(tHistory, t12, 0.0).rgb * w12.x * w12.y
    + textureLod(tHistory, vec2(t3.x, t12.y), 0.0).rgb * w3.x * w12.y
    + textureLod(tHistory, vec2(t12.x, t3.y), 0.0).rgb * w12.x * w3.y;
  float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return max(r / w, vec3(0.0));
}

void main() {
  vec2 uv = gl_FragCoord.xy / outRes;
  // Render pixel i saw the scene at uv (i + 0.5) / renderRes - jitter / 2.
  vec2 pr = (uv + 0.5 * jitter) * renderRes - 0.5;
  ivec2 base = ivec2(floor(pr + 0.5));
  ivec2 last = ivec2(renderRes) - 1;
  float scale2 = (renderRes.x / outRes.x) * (renderRes.x / outRes.x);

  vec3 sum = vec3(0.0), m1 = vec3(0.0), m2 = vec3(0.0);
  float wsum = 0.0, wmax = 0.0, nearest = 1.0;
  ivec2 nearestP = base;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 q = clamp(base + ivec2(x, y), ivec2(0), last);
    vec3 c = compress(texelFetch(tCurrent, q, 0).rgb);
    vec2 d = vec2(q) - pr;
    float w = exp(-2.29 * dot(d, d) / scale2);
    sum += c * w;
    wsum += w;
    wmax = max(wmax, w);
    vec3 yc = toYCoCg(c);
    m1 += yc;
    m2 += yc * yc;
    float z = texelFetch(tDepth, q, 0).r;
    if (z < nearest) {
      nearest = z;
      nearestP = q;
    }
  }
  vec3 cur = toYCoCg(sum / max(wsum, 1e-20));
  m1 /= 9.0;
  vec3 sigma = sqrt(max(m2 / 9.0 - m1 * m1, 0.0));

  vec2 velocity = texelFetch(tNormalVelocity, nearestP, 0).zw;
  vec2 prevUv = uv - 0.5 * velocity;
  float len = 0.0;
  vec3 hist = cur;
  if (hasHistory > 0.5 && all(greaterThanEqual(prevUv, vec2(0.0))) && all(lessThanEqual(prevUv, vec2(1.0)))) {
    len = textureLod(tHistory, prevUv, 0.0).a;
    hist = toYCoCg(compress(sampleHistory(prevUv)));
    if (any(isnan(hist)) || any(isinf(hist))) {
      hist = cur;
      len = 0.0;
    }
    // Something nearer covered this surface last frame: what the history holds there is that, not this.
    float zPrev = linearDepth(texelFetch(tPrevDepth, clamp(ivec2(prevUv * renderRes), ivec2(0), last), 0).r);
    float zCur = linearDepth(nearest);
    if (hasPrevDepth > 0.5 && zPrev < zCur * (1.0 - depthTolerance)) len = 0.0;
    vec3 lo = m1 - clampGamma * sigma, hi = m1 + clampGamma * sigma;
    vec3 center = 0.5 * (lo + hi), extent = max(0.5 * (hi - lo), vec3(1e-5));
    vec3 off = hist - center;
    vec3 ts = abs(off / extent);
    float t = max(ts.x, max(ts.y, ts.z));
    if (t > 1.0) {
      hist = center + off / t;
      len = min(len, 4.0);
    }
    // Resampling a moving history blurs it, so keep less of it the faster it moves.
    float speed = length(velocity * outRes * 0.5);
    len = min(len, mix(maxAccumulation, 6.0, clamp(speed / 8.0, 0.0, 1.0)));
    len = min(len, historyCap);
  }
  float alpha = len + wmax > 1e-20 ? wmax / (len + wmax) : 1.0;
  vec3 result = mix(hist, cur, alpha);
  outColor = vec4(expand(fromYCoCg(result)), min(len + wmax, maxAccumulation));
}
`;var ug=`
uniform sampler2D tVelocity;
uniform vec2 resolution;
uniform float maxRadius;

vec2 pixelVelocity(ivec2 p) {
  vec2 v = texelFetch(tVelocity, p, 0).zw * 0.5 * resolution;
  float l = length(v);
  return l > maxRadius ? v * (maxRadius / l) : v;
}
`,dg=`
precision highp float;
${ug}
uniform int tile;
layout(location = 0) out vec4 outColor;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * tile;
  ivec2 last = ivec2(resolution) - 1;
  vec2 best = vec2(0.0);
  float bestLength = 0.0;
  for (int y = 0; y < tile; y++) {
    for (int x = 0; x < tile; x++) {
      vec2 v = pixelVelocity(min(base + ivec2(x, y), last));
      float l = dot(v, v);
      if (l > bestLength) {
        bestLength = l;
        best = v;
      }
    }
  }
  outColor = vec4(best, 0.0, 1.0);
}
`,fg=`
precision highp float;
uniform sampler2D tTiles;
uniform int reach;
layout(location = 0) out vec4 outColor;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 last = textureSize(tTiles, 0) - 1;
  vec2 best = vec2(0.0);
  float bestLength = 0.0;
  for (int y = -reach; y <= reach; y++) {
    for (int x = -reach; x <= reach; x++) {
      vec2 v = texelFetch(tTiles, clamp(p + ivec2(x, y), ivec2(0), last), 0).xy;
      float l = dot(v, v);
      if (l > bestLength) {
        bestLength = l;
        best = v;
      }
    }
  }
  outColor = vec4(best, 0.0, 1.0);
}
`,pg=`
precision highp float;
${ug}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tNeighbor;
uniform float tile;
uniform int samples;
uniform float softZ;
uniform float cameraNear;
uniform float cameraFar;
uniform float isOrtho;
uniform float frame;
layout(location = 0) out vec4 outColor;

float linearDepth(float d) {
  return isOrtho > 0.5
    ? cameraNear + d * (cameraFar - cameraNear)
    : cameraNear * cameraFar / (cameraFar - d * (cameraFar - cameraNear));
}

float cone(float d, float l) {
  return clamp(1.0 - d / l, 0.0, 1.0);
}

float cylinder(float d, float l) {
  return 1.0 - smoothstep(0.95 * l, 1.05 * l, d);
}

// 4x4 ordered dither: a fine regular pattern reads smoother than white noise without temporal accumulation.
float bayer4(ivec2 p) {
  int i = (p.x & 3) + 4 * (p.y & 3);
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[i]) + 0.5) / 16.0;
}

void main() {
  ivec2 X = ivec2(gl_FragCoord.xy);
  vec4 colorX = texelFetch(tColor, X, 0);
  float jitter = bayer4(X) - 0.5;
  vec2 vN = texelFetch(tNeighbor, X / int(tile), 0).xy;
  float lN = length(vN);
  if (lN < 0.5) {
    outColor = colorX;
    return;
  }
  vec2 vX = pixelVelocity(X);
  float lX = max(length(vX), 0.5);
  // Half the samples follow the pixel's own motion, so spinning pieces blur along their real path.
  vec2 vC = length(vX) > 0.5 ? vX : vN;
  float zX = linearDepth(texelFetch(tDepth, X, 0).r);
  float weight = 1.0 / lX;
  vec3 sum = colorX.rgb * weight;
  float total = weight;
  ivec2 last = ivec2(resolution) - 1;
  for (int i = 0; i < samples; i++) {
    float t = mix(-1.0, 1.0, (float(i) + 0.5 + jitter) / float(samples));
    vec2 dir = (i & 1) == 0 ? vN : vC;
    ivec2 Y = ivec2(gl_FragCoord.xy + dir * t);
    if (Y == X || any(lessThan(Y, ivec2(0))) || any(greaterThan(Y, last))) continue;
    float lY = max(length(pixelVelocity(Y)), 0.5);
    float zY = linearDepth(texelFetch(tDepth, Y, 0).r);
    float d = abs(t) * length(dir);
    // Y in front smears over X along Y's motion; X in front reveals what is behind along X's.
    float front = clamp(1.0 - (zY - zX) / softZ, 0.0, 1.0);
    float back = clamp(1.0 - (zX - zY) / softZ, 0.0, 1.0);
    float w = front * cone(d, lY) + back * cone(d, lX) + cylinder(d, lY) * cylinder(d, lX) * 2.0;
    sum += texelFetch(tColor, Y, 0).rgb * w;
    total += w;
  }
  outColor = vec4(sum / total, colorX.a);
}
`;var wd={low:{msaa:0,shadowMapSize:1024,gi:{slices:1,steps:8,blurPasses:3,maxHistory:48},samples:1},medium:{msaa:2,shadowMapSize:2048,gi:{slices:1,steps:8},samples:1},high:{msaa:4,shadowMapSize:2048,gi:{slices:2,steps:8},samples:1},capture:{msaa:4,shadowMapSize:4096,gi:{slices:3,steps:12},samples:16}},mg=["agx","aces","neutral","none"],gg=["none","normals","depth","velocity","shadow","ao","gi","albedo","reflections","clipping"],vg={shadow:1,ao:2,gi:3,albedo:4,reflections:5},aS={normals:1,depth:2,velocity:3,clipping:5};function xg(i,e=!0){let t=new URLSearchParams(window.location.search);return e&&wd[t.get("quality")]?t.get("quality"):e&&t.has("capture")?"capture":wd[i]?i:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||matchMedia("(pointer: coarse)").matches?"medium":"high"}function oS(i){return Array.isArray(i)?i.some(e=>e.instanceMotion):!!i.instanceMotion}function Or(i,e){let t=1,n=0;for(;i>0;)t/=e,n+=t*(i%e),i=Math.floor(i/e);return n}function ti(i=ze,e={}){return new st(1,1,{type:i,format:pt,minFilter:nt,magFilter:nt,wrapS:Ft,wrapT:Ft,colorSpace:_i,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,...e})}function gn(i,e,t={}){return new Yt({glslVersion:Ot,vertexShader:Ic,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,...t})}var zr=new he,Lc=new fn,bd=new fn,Nc=new qi,En=new Xe,Md=new Xe,Fc=new Xe,Uc=new I,Oc=new I,yg=new I,_g=new Ut,zc=new Ut,ki=new Ut,bg=new I,Wa={x:0,y:0,jx:0,jy:0},Mg=new I,wg=new I,Bc=class{constructor(e,t={}){this.renderer=e,this.quality=xg(t.quality??"auto"),this.autoQuality=xg(t.quality??"auto",!1);let n=wd[this.quality],s=new URLSearchParams(window.location.search),r=parseFloat(s.get("upscale")),a=parseFloat(s.get("upscaleDpr")),o=t.upscale;Number.isFinite(r)?o={...t.upscale,scale:r,maxDpr:void 0}:Number.isFinite(a)&&(o={...t.upscale,maxDpr:a});let l=o?.scale??.5;o?.maxDpr&&(l=o.maxDpr/e.getPixelRatio()),l>=.999&&(o=void 0),this.upscale=o?Math.min(1,Math.max(.25,l)):0,this.upscaleAccumulation=o?.maxAccumulation??16,this.upscaleClamp=o?.clamp??1.25,this.temporal=!!t.temporal||this.upscale>0,this.temporalFeedback=t.temporal?.feedback??.9,this.temporalClamp=t.temporal?.clamp??1.25,this.msaa=Math.min(t.msaa??(this.temporal?0:n.msaa),e.capabilities.maxSamples),this.samples=t.samples??n.samples,this.shadows=t.shadows??!0,this.giEnabled=t.gi??!0,this.bloom=t.bloom??!0,this.background=new Se(t.background??15921129),this.exposure=t.exposure??1,this.bloomStrength=t.bloomStrength??.04,this.bloomRadius=t.bloomRadius??.6,this.vignette=t.vignette??.25,this.grain=t.grain??.03,this.aberration=t.aberration??0,this.saturation=t.saturation??1,this.contrast=t.contrast??1,this.tonemapper=t.tonemapper??"agx";let c=parseFloat(new URLSearchParams(window.location.search).get("keySpread"));this.keySpreadTest=Number.isFinite(c),this.keySpreadTest&&(Te.lightAngularSize.value=c);let h=e.getContext();this.displayP3Available="drawingBufferColorSpace"in h&&matchMedia("(color-gamut: p3)").matches;let u=new URLSearchParams(window.location.search).get("p3");this.displayP3=u!==null?u!=="0":!!t.displayP3,this.debug="none",this.clipWarning=t.clipWarning??!1,this._wireframe=t.wireframe??!1,this._wired=new Map;let d={mapSize:n.shadowMapSize,autoFit:!0,...t.shadow};this.shadowAutoFit=d.autoFit,this.shadowDenoise=d.denoise??!1,this.shadowMaskOptions=d.mask??{},this.shadowMask=null;let f=t.motionBlur;this.motionBlurAvailable=!!f,this.motionBlur=f?f.enabled??!0:!1,this.shutter=f?.shutter??1/30,this.motionSamples=f?.samples??(this.quality==="capture"?32:24),this.motionMaxBlur=f?.maxBlur??.03,this.motionSoftZ=f?.softZ??.1,this.motionReusePrepass=f?.reusePrepass??!1,this.composite=t.composite??null,this.afterFocus=t.afterFocus??null;let p=t.depthOfField;this.dof=p?new Ha(p):null,this.dofRequested=!!p,this.dofEnabled=!!p&&(p.enabled??!0),this.lensSamples=p?.lensSamples??256,this.dofHoldLive=!!p?.holdLive,this.stillSamples=t.stillSamples??0,this.stillSamples>0&&!this.dof&&(this.dof=new Ha({aperture:0})),this.lensCount=0,this._stillKey=[];let x=t.ssr??{};this.ssrRequested=!!t.ssr,this.ssr=x.enabled??!0;let g={maxDistance:"ssrMaxDistance",thickness:"ssrThickness",roughnessCutoff:"ssrRoughnessCutoff",edgeFade:"ssrEdgeFade"};for(let[b,S]of Object.entries(g))x[b]!==void 0&&(Te[S].value=x[b]);if(this._ssrUsed=!1,this.ssrColorTarget=null,this.shadow=new Cc({mapSize:d.mapSize}),this.gi=new Rc({...n.gi,...t.giOptions}),this.width=0,this.height=0,this.outWidth=0,this.outHeight=0,this.frame=0,this.hasPrevColor=!1,this.hasPrevFrame=!1,this.meshes=[],this.instanceMotion=[],this.depthTexture=new Xi(1,1,ft),this.prepassTarget=ti(ze,{minFilter:Ge,magFilter:Ge,depthBuffer:!0,depthTexture:this.depthTexture}),this.reuseDepth=this.temporal&&this.msaa===0&&(t.temporal?.reuseDepth??o?.reuseDepth??!this.upscale),this.depthPrepass=t.depthPrepass??!1,this.mainTarget=this.reuseDepth?ti(ze,{depthBuffer:!0,depthTexture:this.depthTexture}):ti(ze,{depthBuffer:!0,samples:this.msaa,resolveDepthBuffer:!1,storeMultisampledDepthBuffer:!1}),this.prevColorTarget=ti(ze),this.accumTarget=ti(ze),this.ldrTarget=ti(di),this.motionBlurAvailable){let b={minFilter:Ge,magFilter:Ge};this.motionTarget=ti(ze,{...b,depthBuffer:!0}),this.tileTarget=ti(ze,b),this.neighborTarget=ti(ze,b),this.blurTarget=ti(ze);let S={tVelocity:{value:this.motionTarget.texture},resolution:{value:new he},maxRadius:{value:32}};this.tileMaxMaterial=gn(dg,{...S,tile:{value:32}}),this.neighborMaxMaterial=gn(fg,{tTiles:{value:this.tileTarget.texture},reach:{value:4}}),this.reconstructMaterial=gn(pg,{...S,tColor:{value:null},tDepth:{value:this.depthTexture},tNeighbor:{value:this.neighborTarget.texture},tile:{value:32},samples:{value:16},softZ:{value:.1},cameraNear:Te.cameraNear,cameraFar:Te.cameraFar,isOrtho:{value:0},frame:{value:0}})}this.bloomLevels=[],this.bloomNorm=1;let m=new Ct;m.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new mt(m),this.quad.frustumCulled=!1,this.quadScene=new Xt,this.quadScene.add(this.quad),this.quadCamera=new Dt(-1,1,1,-1,0,1),this.copyMaterial=gn(_d,{tInput:{value:null},weight:{value:1}},{blending:yi}),this.accumMaterial=gn(_d,{tInput:{value:null},weight:{value:1}},{blending:Wn,blendEquation:Fi,blendSrc:Ui,blendDst:Ui,blendEquationAlpha:Fi,blendSrcAlpha:Ui,blendDstAlpha:Ui}),this.downMaterial=gn(rg,{tInput:{value:null},texel:{value:new he},karis:{value:1},clampMax:{value:64}}),this.upMaterial=gn(ag,{tLow:{value:null},tHigh:{value:null},texel:{value:new he},radius:{value:1}}),this.finalMaterial=gn(og,{tColor:{value:null},tBloom:{value:null},tNormalVelocity:{value:this.prepassTarget.texture},tDepth:{value:this.depthTexture},bloomStrength:{value:0},bloomScale:{value:1},exposure:{value:1},vignette:{value:0},grain:{value:0},aberration:{value:0},saturation:{value:1},contrast:{value:1},tonemapper:{value:0},displayP3:{value:0},frame:{value:0},debugView:{value:0},clipWarning:{value:0},cameraNear:Te.cameraNear,cameraFar:Te.cameraFar,isOrtho:{value:0}}),this.fxaaMaterial=gn(lg,{tInput:{value:this.ldrTarget.texture}}),this.taaTargets=this.temporal&&!this.upscale?[ti(ze),ti(ze)]:[],this.taaIndex=0,this.taaHistory=!1,this.upscale&&(this.taauTargets=[ti(ze),ti(ze)],this.taauIndex=0,this.prevDepthTarget=ti(ft,{format:Ls,minFilter:Ge,magFilter:Ge}),this.taauMaterial=gn(hg,{tCurrent:{value:null},tHistory:{value:null},tNormalVelocity:{value:this.prepassTarget.texture},tDepth:{value:this.depthTexture},tPrevDepth:{value:this.prevDepthTarget.texture},renderRes:{value:new he},outRes:{value:new he},jitter:{value:new he},hasHistory:{value:0},hasPrevDepth:{value:0},maxAccumulation:{value:this.upscaleAccumulation},historyCap:{value:1e6},clampGamma:{value:this.upscaleClamp},depthTolerance:{value:.05},cameraNear:Te.cameraNear,cameraFar:Te.cameraFar,isOrtho:{value:0}},{blending:yi})),this.taaMaterial=gn(cg,{tCurrent:{value:null},tHistory:{value:null},tNormalVelocity:{value:this.prepassTarget.texture},tDepth:{value:this.depthTexture},resolution:{value:new he},feedback:{value:this.temporalFeedback},hasHistory:{value:0},clampGamma:{value:this.temporalClamp}},{blending:yi}),e.getDrawingBufferSize(zr),this._resize(zr.x,zr.y),this.shadows&&this.shadowDenoise&&(this.shadowMask=new Fr(this.gi,this.shadowMaskOptions)),this._passesCompiled=this._compilePasses()}setSize(e,t,n=this.renderer.getPixelRatio()){this._resize(Math.floor(e*n),Math.floor(t*n))}_resize(e,t){e=Math.max(1,e),t=Math.max(1,t);let n=this.upscale&&this.taauHistory?this.upscale:1,s=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n));if(!(e===this.outWidth&&t===this.outHeight&&s===this.width&&r===this.height)){if(e!==this.outWidth||t!==this.outHeight){this.outWidth=e,this.outHeight=t,this.ldrTarget.setSize(e,t);for(let a of this.taauTargets??[])a.setSize(e,t);this.taauHistory=!1,this._buildBloom(e,t)}this.prevDepthTarget?.setSize(s,r),this._prevDepthValid=!1,e=s,t=r,this.width=e,this.height=t;for(let a of[this.prepassTarget,this.mainTarget,this.prevColorTarget,this.accumTarget,...this.taaTargets])a.setSize(e,t);if(this.taaHistory=!1,this.gi.setSize(e,t),this.dof?.setSize(e,t),this.lensCount=0,this.motionBlurAvailable){this.motionTarget.setSize(e,t),this.blurTarget.setSize(e,t);let a=8,o=Math.max(a,Math.ceil(this.motionMaxBlur*t));this.tileTarget.setSize(Math.ceil(e/a),Math.ceil(t/a)),this.neighborTarget.setSize(Math.ceil(e/a),Math.ceil(t/a)),this.neighborMaxMaterial.uniforms.reach.value=Math.ceil(o/a);for(let l of[this.tileMaxMaterial,this.reconstructMaterial])l.uniforms.tile.value=a,l.uniforms.maxRadius.value=o,l.uniforms.resolution.value.set(e,t)}Te.resolution.value.set(e,t),this.hasPrevColor=!1,this.ssrColorTarget?.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),Te.ssrColorValid.value=0}}_buildBloom(e,t){for(let r of this.bloomLevels)r.down.dispose(),r.up.dispose();this.bloomLevels=[],this._bloomCache=null;let n=e,s=t;for(let r=0;r<7;r++){n=Math.max(1,Math.floor(n/2)),s=Math.max(1,Math.floor(s/2));let a=ti(),o=ti();if(a.setSize(n,s),o.setSize(n,s),this.bloomLevels.push({down:a,up:o,width:n,height:s}),Math.min(n,s)<=8)break}}_pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.quadCamera)}_updateShutter(e,t){let n=e.userData;if(n.shutterManual)return;if(n.shutterMatrixWorld??=e.matrixWorld.clone(),n.motionLinear??=new I,n.motionAngular??=new I,e.matrixWorld.decompose(Oc,zc,yg),t>1e-6){n.prevMatrixWorld.decompose(Uc,_g,bg),n.motionLinear.subVectors(Oc,Uc).divideScalar(t),ki.copy(zc).multiply(_g.invert()),ki.w<0&&ki.set(-ki.x,-ki.y,-ki.z,-ki.w);let a=2*Math.acos(Math.min(ki.w,1)),o=Math.sqrt(Math.max(1-ki.w*ki.w,0));o>1e-6?n.motionAngular.set(ki.x/o,ki.y/o,ki.z/o).multiplyScalar(a/t):n.motionAngular.set(0,0,0)}let s=this.shutter/2;Oc.addScaledVector(n.motionLinear,-s);let r=n.motionAngular.length();r>1e-6&&zc.premultiply(ki.setFromAxisAngle(bg.copy(n.motionAngular).divideScalar(r),-r*s)),n.shutterMatrixWorld.compose(Oc,zc,yg)}_cameraUnmoved(e){Fc.multiplyMatrices(this._unjitteredProjection??e.projectionMatrix,e.matrixWorldInverse);let t=Fc.elements,n=Te.prevViewProjection.value.elements;for(let s=0;s<16;s++)if(Math.abs(t[s]-n[s])>1e-6*(1+Math.abs(n[s])))return!1;return!0}_renderMotion(e,t){let n=Te;Fc.copy(n.prevViewProjection.value);let s=n.prevTime.value;n.prevViewProjection.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.prevTime.value=n.time.value-this.shutter/2,Ec.key="shutterMatrixWorld",n.motionPass.value=1;try{this.renderer.setRenderTarget(this.motionTarget),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!0),Nr(this.renderer,e,t,"prepass",this.motionTarget)}finally{Ec.key="prevMatrixWorld",n.motionPass.value=0,n.prevViewProjection.value.copy(Fc),n.prevTime.value=s}}_renderMotionBlur(e){this._pass(this.tileMaxMaterial,this.tileTarget),this._pass(this.neighborMaxMaterial,this.neighborTarget);let t=this.reconstructMaterial.uniforms;return t.tColor.value=e,t.samples.value=Math.max(2,Math.round(this.motionSamples)),t.softZ.value=this.motionSoftZ,t.isOrtho.value=this.finalMaterial.uniforms.isOrtho.value,t.frame.value=this.frame,this._pass(this.reconstructMaterial,this.blurTarget),this.blurTarget.texture}_gatherScene(e,t=Te.time.value){let n=this.motionBlur&&this.motionBlurAvailable,s=t-Te.prevTime.value,r=this.meshes;r.length=0,this.instanceMotion.length=0,Lc.makeEmpty();let a=0,o=!1;e.traverseVisible(l=>{if(!l.material||(r.push(l),o||(o=Array.isArray(l.material)?l.material.some(u=>u?.ssr):!!l.material.ssr),this._syncDefines(l),l.userData.prevMatrixWorld?l.matrixWorld.equals(l.userData.prevMatrixWorld)||(a+=1e9):l.userData.prevMatrixWorld=l.matrixWorld.clone(),a+=l.id*31+(l.geometry?.id??0)*7+(l.instanceMatrix?.version??0)+(l.count??0),n&&this._updateShutter(l,s),l.isInstancedMesh&&oS(l.material)&&this._trackInstances(l),!this.shadowAutoFit||l.userData.noShadow||!l.geometry))return;let c=l.material;(Array.isArray(c)?c.some(u=>u.isPipelineMaterial):c.isPipelineMaterial)&&(l.isInstancedMesh?(l.boundingSphere||l.computeBoundingSphere(),Nc.copy(l.boundingSphere).applyMatrix4(l.matrixWorld),Nc.getBoundingBox(bd)):(l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),Nc.copy(l.geometry.boundingSphere).applyMatrix4(l.matrixWorld),Nc.getBoundingBox(bd)),Lc.union(bd))}),this.sceneSignature=a+r.length,this._ssrUsed=o}_syncDefines(e){let t={PIPELINE_DENOISED_SHADOWS:this.shadows&&this.shadowDenoise,PIPELINE_INVARIANT:this.depthPrepass};for(let n of Array.isArray(e.material)?e.material:[e.material])if(n?.isPipelineMaterial)for(let[s,r]of Object.entries(t))s in n.defines!==r&&(r?n.defines[s]="":delete n.defines[s],n.needsUpdate=!0)}_isStill(e,t){let n=[...e.matrixWorld.elements,...e.projectionMatrix.elements,t,this.sceneSignature,this.dof?.focus??0,this.dof?.aperture??0,this.width,this.height],s=this._stillKey,r=n.length===s.length;for(let a=0;r&&a<n.length;a++)r=Math.abs(n[a]-s[a])<=1e-6*Math.max(1,Math.abs(n[a]));return this._stillKey=n,r}markMoving(){this._moving=!0}restartAccumulation(e=!0){if(e||(this._settleShown=null,this._settleFade=!1),this.stillSamples>0&&this._settleShown){this._settleFrom??=ti(ze),(this._settleFrom.width!==this.width||this._settleFrom.height!==this.height)&&this._settleFrom.setSize(this.width,this.height);let t=this.renderer.getRenderTarget();this.copyMaterial.uniforms.tInput.value=this._settleShown,this.copyMaterial.uniforms.weight.value=1,this._pass(this.copyMaterial,this._settleFrom),this.renderer.setRenderTarget(t),this._settleFade=!0}this.lensCount=0,this._upscaleRestart=!0,this._upscaleStill=0}_resolveUpscale(e,t,n,s){let r=this.taauMaterial.uniforms;r.tCurrent.value=e,r.tHistory.value=this.taauTargets[this.taauIndex].texture,r.renderRes.value.set(this.width,this.height),r.outRes.value.set(this.outWidth,this.outHeight),r.jitter.value.set(t,n),r.hasHistory.value=this.taauHistory?1:0,r.hasPrevDepth.value=this._prevDepthValid?1:0,r.maxAccumulation.value=this.upscaleAccumulation,r.historyCap.value=this._upscaleRestart?2:1e6,r.clampGamma.value=this.upscaleClamp,r.isOrtho.value=s.isOrthographicCamera?1:0,this._upscaleRestart=!1,this.taauIndex=1-this.taauIndex;let a=this.taauTargets[this.taauIndex];return this._pass(this.taauMaterial,a),this.copyMaterial.uniforms.tInput.value=this.depthTexture,this.copyMaterial.uniforms.weight.value=1,this._pass(this.copyMaterial,this.prevDepthTarget),this.taauHistory=!0,this._prevDepthValid=!0,a.texture}_renderLens(e,t,n=this.lensSamples,s=!0){let r=this.dof;if(this.lensCount>=n)return this._lensDone=!0,s?r.lensResult:this._settleShown=r.lensResult;let a=++this.lensCount;r.lensSample(a,t,Wa),Uc.copy(t.position),Mg.setFromMatrixColumn(t.matrixWorld,0).multiplyScalar(Wa.x),wg.setFromMatrixColumn(t.matrixWorld,1).multiplyScalar(Wa.y),t.position.add(Mg).add(wg),t.updateMatrixWorld(),En.copy(t.projectionMatrix),this._setJitter(t,Wa.jx,Wa.jy);let o;try{this._renderFrame(e,t,a===1),o=this.mainTarget.texture,this.motionBlur&&this.motionBlurAvailable&&(this._renderMotion(e,t),o=this._renderMotionBlur(o)),this.composite&&(o=this.composite(o,{depthTexture:this.depthTexture,camera:t,width:this.width,height:this.height})??o),this._storePrevious(t)}finally{t.projectionMatrix.copy(En),Te.jitter.value.set(0,0),t.position.copy(Uc),t.updateMatrixWorld(),this._updateCameraUniforms(t)}let l=r.accumulate(this.renderer,o,a);if(!s){let u=this._settleFade?Math.min(1,a/24):1;return u>=1&&(this._settleFade=!1),this._settleShown=u<1?r.blend(this.renderer,this._settleFrom.texture,l,u*u*(3-2*u)):l}a===1&&(this._holdReady=!1),a===1&&this.dofHoldLive&&this._lastGather&&(this._holdFrom??=ti(ze),(this._holdFrom.width!==this.width||this._holdFrom.height!==this.height)&&this._holdFrom.setSize(this.width,this.height),this.copyMaterial.uniforms.tInput.value=this._lastGather,this.copyMaterial.uniforms.weight.value=1,this._pass(this.copyMaterial,this._holdFrom),this._holdReady=!0);let c=Math.min(1,Math.max(0,(a-8)/24));if(c>=1)return l;let h=this._holdReady?this._holdFrom.texture:r.gather(this.renderer,o,this.depthTexture,t);return r.blend(this.renderer,h,l,this._holdReady?c*c*(3-2*c):c)}_trackInstances(e){let t=e.instanceMatrix.array,n=e.geometry.getAttribute("prevInstanceMatrix");if(!n||n.array.length!==t.length){let s=new aa(new Float32Array(t),16);s.setUsage(au),e.geometry.setAttribute("prevInstanceMatrix",s)}this.instanceMotion.push(e)}_updateCameraUniforms(e){let t=Te,n=e.projectionMatrix.elements;e.isOrthographicCamera?(t.cameraNear.value=(n[14]+1)/n[10],t.cameraFar.value=(n[14]-1)/n[10]):(t.cameraNear.value=n[14]/(n[10]-1),t.cameraFar.value=n[14]/(n[10]+1)),t.projectionMatrixInverse.value.copy(e.projectionMatrix).invert(),t.viewMatrixInverse.value.copy(e.matrixWorld),this.finalMaterial.uniforms.isOrtho.value=e.isOrthographicCamera?1:0}_storePrevious(e){Te.prevViewProjection.value.multiplyMatrices(this._unjitteredProjection??e.projectionMatrix,e.matrixWorldInverse);for(let t of this.meshes)t.userData.prevMatrixWorld.copy(t.matrixWorld);for(let t of this.instanceMotion){let n=t.geometry.getAttribute("prevInstanceMatrix");n.array.set(t.instanceMatrix.array),n.needsUpdate=!0}Te.prevTime.value=Te.time.value}_setJitter(e,t,n){Te.jitter.value.set(t,n);let s=e.projectionMatrix.elements;e.isOrthographicCamera?(s[12]+=t,s[13]+=n):(s[8]-=t,s[9]-=n)}_renderFrame(e,t,n=!0){let s=this.renderer,r=Te;r.frame.value=this.frame,this._updateCameraUniforms(t),this.shadows?n&&(this.shadowAutoFit&&!Lc.isEmpty()&&this.shadow.fit(Lc),this.shadow.render(s,e)):r.shadowEnabled.value=0,s.setRenderTarget(this.prepassTarget),s.setClearColor(0,0),s.clear(!0,!0,!0),Nr(s,e,t,"prepass",this.prepassTarget),r.depthTexture.value=this.depthTexture,this.giEnabled&&!this._giWasEnabled&&this.gi.resetHistory(),this._giWasEnabled=this.giEnabled;let a=this.shadows&&this.shadowDenoise;a&&!this._denoiseWasEnabled&&this.shadowMask?.resetHistory(),this._denoiseWasEnabled=a;let o=this.giEnabled&&a;this.giEnabled?this.gi.render(s,{depthTexture:this.depthTexture,normalVelocity:this.prepassTarget.texture,prevColor:this.hasPrevColor?this._prevColor:null,camera:t,blur:!o}):r.giEnabled.value=0,a?(this.giEnabled||this.gi.renderGeometry(s,{depthTexture:this.depthTexture,normalVelocity:this.prepassTarget.texture,camera:t}),this.shadowMask??=new Fr(this.gi,this.shadowMaskOptions),this.shadowMask.render(s,{normalVelocity:this.prepassTarget.texture,blur:!o}),o&&this.gi.blurWith(s,this.shadowMask)):r.shadowMaskEnabled.value=0;let l=this._ssrUsed&&this.ssr;r.ssrEnabled.value=l?1:0,l||(r.ssrColorValid.value=0),l&&!this.giEnabled&&!a&&this.gi.renderGeometry(s,{depthTexture:this.depthTexture,normalVelocity:this.prepassTarget.texture,camera:t});let c=r.pipelineDebug.value;r.pipelineDebug.value=0,this._renderMain(e,t),l&&this._storeReflectionColor(),this._prevColor=this.mainTarget.texture,c>0&&(this.copyMaterial.uniforms.tInput.value=this.mainTarget.texture,this.copyMaterial.uniforms.weight.value=1,this._pass(this.copyMaterial,this.prevColorTarget),this._prevColor=this.prevColorTarget.texture),this.hasPrevColor=!0,r.pipelineDebug.value=c,c>0&&this._renderMain(e,t),this.frame++}_storeReflectionColor(){this.ssrColorTarget||(this.ssrColorTarget=ti(ze,{generateMipmaps:!0,minFilter:ji}),this.ssrColorTarget.setSize(Math.max(1,this.width>>1),Math.max(1,this.height>>1)));let e=this.ssrColorTarget;this.copyMaterial.uniforms.tInput.value=this.mainTarget.texture,this.copyMaterial.uniforms.weight.value=1,this._pass(this.copyMaterial,e);let t=Te;t.ssrColor.value=e.texture,t.ssrColorMaxLod.value=Math.floor(Math.log2(Math.max(e.width,e.height))),t.ssrColorValid.value=1}_renderMain(e,t){let n=this.renderer;n.setRenderTarget(this.mainTarget),n.setClearColor(this.background,1);let s=this.depthPrepass&&!this.reuseDepth;if(!this.reuseDepth&&!s){n.clear(!0,!0,!0),n.render(e,t);return}let r=o=>o?.isPipelineMaterial&&!o.transparent&&o.depthWrite&&o.depthTest&&o.colorWrite&&!o.alphaToCoverage;if(s){n.clear(!0,!0,!0);let o=n.state.buffers.color;o.setMask(!1),o.setLocked(!0);try{Nr(n,e,t,"depth",void 0,l=>r(l.material))}finally{o.setLocked(!1),o.setMask(!0)}}else n.clear(!0,!1,!1);let a=[];e.traverseVisible(o=>{let l=o.material;(s?!r(l):!l?.isPipelineMaterial||l.transparent)||(a.push(l,l.depthWrite,l.polygonOffset,l.polygonOffsetFactor,l.polygonOffsetUnits),l.depthWrite=!1,!s&&(l.polygonOffset=!0,l.polygonOffsetFactor=-1,l.polygonOffsetUnits=-4))});try{n.render(e,t)}finally{for(let o=0;o<a.length;o+=5){let l=a[o];l.depthWrite=a[o+1],l.polygonOffset=a[o+2],l.polygonOffsetFactor=a[o+3],l.polygonOffsetUnits=a[o+4]}}}_renderBloom(e){let t=this.bloomLevels,n=this.downMaterial.uniforms,s=e,r=this.upscale?e.image?.width||this.outWidth:this.width,a=this.upscale?e.image?.height||this.outHeight:this.height;t.forEach((u,d)=>{n.tInput.value=s,n.texel.value.set(1/r,1/a),n.karis.value=d===0?1:0,this._pass(this.downMaterial,u.down),s=u.down.texture,r=u.width,a=u.height});let o=this.upMaterial.uniforms,l=this.bloomRadius,c=t[t.length-1].down,h=1;for(let u=t.length-2;u>=0;u--){let d=t[u+1];o.tLow.value=c.texture,o.tHigh.value=t[u].down.texture,o.texel.value.set(1/d.width,1/d.height),o.radius.value=l,this._pass(this.upMaterial,t[u].up),c=t[u].up,h=1+l*h}return this.bloomNorm=h,c.texture}render(e,t,n=performance.now()/1e3){let s=this.renderer;(this.wireframe||this._wired.size)&&this._applyWireframe(e),s.getDrawingBufferSize(zr),this._resize(zr.x,zr.y);let r=s.getRenderTarget(),a=s.autoClear,o=s.toneMapping,l=s.getClearColor(new Se),c=s.getClearAlpha();s.autoClear=!1,s.toneMapping=nn;try{e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),this._gatherScene(e,this.hasPrevFrame?n:Te.prevTime.value),this.hasPrevFrame||(Te.time.value=n,this._storePrevious(t),this.hasPrevFrame=!0);let h=gg.includes(this.debug)?this.debug:"none";Te.pipelineDebug.value=vg[h]??0,Te.time.value=n;let u,d=null,f=Math.max(1,Math.round(this.samples)),p=this.dof&&this.dofEnabled&&this.dof.active&&t.isPerspectiveCamera&&h==="none"?this.dof:null,x=!p&&this.stillSamples>0&&this.dof&&t.isPerspectiveCamera&&h==="none"&&f===1,g=this.upscale>0&&h==="none"&&f===1,m=(p||x||g?this._isStill(t,n):!1)&&!this._moving;m||(this._upscaleStill=0);let b=g&&m&&(this.stillSamples>0||this.dofRequested)&&this._upscaleLast&&this._upscaleStill>=2*this.upscaleAccumulation;this._moving=!1,m||(this.lensCount=0),m||(this._settleShown=null,this._settleFade=!1);let S=!this.upscale&&m&&(p&&this.lensSamples>0||x);if(this._lensDone=!1,S&&(this.taaHistory=!1),b)u=this._upscaleLast,this._lensDone=!0;else if(S)u=this._renderLens(e,t,x?this.stillSamples:this.lensSamples,!x);else if(f>1){En.copy(t.projectionMatrix);let A=this.accumMaterial.uniforms;s.setRenderTarget(this.accumTarget),s.setClearColor(0,0),s.clear(!0,!1,!1);for(let L=0;L<f;L++){let N=(Or(L+1,2)-.5)*2/this.width,D=(Or(L+1,3)-.5)*2/this.height;this._setJitter(t,N,D),this._renderFrame(e,t,L===0),t.projectionMatrix.copy(En),Te.jitter.value.set(0,0),L===0&&this._storePrevious(t),A.tInput.value=this.mainTarget.texture,A.weight.value=1/f,this._pass(this.accumMaterial,this.accumTarget)}this._updateCameraUniforms(t),u=this.accumTarget.texture}else if(this.upscale&&h==="none"){En.copy(t.projectionMatrix);let A=this.frame%32+1;d=[(Or(A,2)-.5)*2/this.width,(Or(A,3)-.5)*2/this.height],Md.copy(t.projectionMatrixInverse),this._setJitter(t,d[0],d[1]),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this._unjitteredProjection=En,this._renderFrame(e,t),u=this.mainTarget.texture}else if(this.temporal&&h==="none"){En.copy(t.projectionMatrix);let A=this.frame%16+1;this._setJitter(t,(Or(A,2)-.5)*2/this.width,(Or(A,3)-.5)*2/this.height),this._renderFrame(e,t),t.projectionMatrix.copy(En),Te.jitter.value.set(0,0),this._updateCameraUniforms(t);let L=this.taaMaterial.uniforms;L.tCurrent.value=this.mainTarget.texture,L.tHistory.value=this.taaTargets[this.taaIndex].texture,L.resolution.value.set(this.width,this.height),L.feedback.value=this.temporalFeedback,L.clampGamma.value=this.temporalClamp,L.hasHistory.value=this.taaHistory?1:0,this.taaIndex=1-this.taaIndex,this._pass(this.taaMaterial,this.taaTargets[this.taaIndex]),this.taaHistory=!0,u=this.taaTargets[this.taaIndex].texture}else Te.jitter.value.set(0,0),this._renderFrame(e,t),u=this.mainTarget.texture;if(!S&&!b){let A=this.motionBlur&&this.motionBlurAvailable&&h==="none",L=A&&this.motionReusePrepass&&f===1&&this._cameraUnmoved(t);A&&(this.tileMaxMaterial.uniforms.tVelocity.value=L?this.prepassTarget.texture:this.motionTarget.texture),A&&!L&&this._renderMotion(e,t),this._storePrevious(t),A&&(u=this._renderMotionBlur(u)),d&&Te.jitter.value.set(0,0),this.composite&&h==="none"&&(u=this.composite(u,{depthTexture:this.depthTexture,camera:t,width:this.width,height:this.height})??u),p&&(u=this._lastGather=p.gather(s,u,this.depthTexture,t))}this.afterFocus&&h==="none"&&!b&&(u=this.afterFocus(u,{depthTexture:this.depthTexture,camera:t,width:this.width,height:this.height})??u),d?(t.projectionMatrix.copy(En),t.projectionMatrixInverse.copy(Md),this._unjitteredProjection=null,Te.jitter.value.set(0,0),this._updateCameraUniforms(t),u=this._upscaleLast=this._resolveUpscale(u,d[0],d[1],t),this._upscaleStill=m?(this._upscaleStill??0)+1:0):b||(this.taauHistory=!1,this._upscaleLast=null);let w=this.bloom&&this.bloomStrength>0&&(h==="none"||h==="clipping"),E=this.finalMaterial.uniforms;E.tColor.value=u;let T=this._bloomCache,v=w&&this._lensDone&&T&&T.source===u&&T.radius===this.bloomRadius;w&&!v&&(this._bloomCache={source:u,radius:this.bloomRadius,texture:this._renderBloom(u)}),w||(this._bloomCache=null),E.tBloom.value=w?this._bloomCache.texture:null,E.bloomStrength.value=w?this.bloomStrength:0,E.exposure.value=this.exposure,E.vignette.value=this.vignette,E.grain.value=this.grain,E.aberration.value=this.aberration,E.saturation.value=this.saturation,E.contrast.value=this.contrast,E.tonemapper.value=Math.max(0,mg.indexOf(this.tonemapper));let y=this.displayP3&&this.displayP3Available;E.displayP3.value=y?1:0;let R=y?"display-p3":"srgb",P=s.getContext();this.displayP3Available&&P.drawingBufferColorSpace!==R&&(P.drawingBufferColorSpace=R),E.frame.value=this.frame,E.debugView.value=aS[h]??(vg[h]?4:0),E.clipWarning.value=this.clipWarning&&h==="none"?1:0,E.bloomScale.value=1/this.bloomNorm,this.msaa===0&&!this.temporal?(this._pass(this.finalMaterial,this.ldrTarget),this._pass(this.fxaaMaterial,null)):this._pass(this.finalMaterial,null)}finally{this._unjitteredProjection&&(t.projectionMatrix.copy(En),t.projectionMatrixInverse.copy(Md),this._unjitteredProjection=null,Te.jitter.value.set(0,0)),s.setRenderTarget(r),s.autoClear=a,s.toneMapping=o,s.setClearColor(l,c)}}_compilePasses(){let e=this.gi,t=[this.copyMaterial,this.accumMaterial,this.downMaterial,this.upMaterial,this.finalMaterial,this.fxaaMaterial,this.taaMaterial];this.taauMaterial&&t.push(this.taauMaterial),this.motionBlurAvailable&&t.push(this.tileMaxMaterial,this.neighborMaxMaterial,this.reconstructMaterial),this.dof&&t.push(...this.dof.materials),t.push(e.geometryMaterial,e.traceMaterial,e.temporalMaterial,e.blurMaterial,e.blurPairMaterial,e.tileMaterial,e.skipMaterial);let n=this.shadowMask;n&&t.push(n.traceMaterial,n.temporalMaterial,n.blurMaterial);let s=new Xt;for(let r of t){let a=new mt(this.quad.geometry,r);a.frustumCulled=!1,s.add(a)}return this.renderer.compileAsync(s,this.quadCamera)}async compileAsync(e,t){let n=this.renderer,s=n.getRenderTarget(),r=[this._passesCompiled];try{n.setRenderTarget(this.mainTarget),e.traverse(a=>a.material&&this._syncDefines(a)),r.push(n.compileAsync(e,t)),r.push(gc(n,e,t,"prepass")),this.depthPrepass&&r.push(gc(n,e,t,"depth")),r.push(gc(n,e,this.shadow.camera,"shadow",this.shadow.filter)),this.shadows&&this.shadowDenoise&&!this.shadowMask&&(this.shadowMask=new Fr(this.gi,this.shadowMaskOptions),this._passesCompiled=this._compilePasses(),r.push(this._passesCompiled))}finally{n.setRenderTarget(s)}await Promise.all(r)}get wireframe(){return this._wireframe}set wireframe(e){this._wireframe=e,this._wireframeControl?.signal.set(e)}_applyWireframe(e){if(!this.wireframe){for(let[t,n]of this._wired)t.wireframe=n;this._wired.clear();return}e.traverse(t=>{let n=t.material;!t.isMesh||!n?.isPipelineMaterial||t.userData.noWireframe||this._wired.has(n)||(this._wired.set(n,n.wireframe),n.wireframe=!0)})}addGUI(e,{title:t="Rendering",open:n=!1}={}){let s=Te,r=h=>({randomizable:!1,onChange:u=>{h(u),this.lensCount=0}}),a=e.addSection(t,{open:n}),o=new URLSearchParams(location.search).get("quality"),l=["high","medium","low"];e.addSelect("Quality (reloads)",l.includes(o)?o:"auto",[["auto",`auto (${this.autoQuality})`],...l],{randomizable:!1,onChange:h=>{let u=new URL(location.href);h==="auto"?u.searchParams.delete("quality"):u.searchParams.set("quality",h),location.replace(u)}});let c=(h,u,d,f,p,x)=>e.addSlider(h,u(),f,p,x,r(d));return this.upscale&&c("Render scale",()=>this.upscale,h=>(this.upscale=h,this._resize(this.outWidth,this.outHeight)),.25,1,.05),c("Exposure",()=>this.exposure,h=>this.exposure=h,.1,4,.01),e.addSelect("Tonemapper",this.tonemapper,mg,r(h=>this.tonemapper=h)),this.displayP3Available&&e.addCheckbox("Display P3",this.displayP3,r(h=>this.displayP3=h)),c("Environment",()=>s.envIntensity.value,h=>s.envIntensity.value=h,0,3,.01),this.keySpreadTest&&c("Key spread",()=>s.lightAngularSize.value,h=>s.lightAngularSize.value=h,0,.6,.01),c("Bloom",()=>this.bloomStrength,h=>this.bloomStrength=h,0,.3,.001),c("Bloom radius",()=>this.bloomRadius,h=>this.bloomRadius=h,0,1,.01),c("Vignette",()=>this.vignette,h=>this.vignette=h,0,1,.01),c("Grain",()=>this.grain,h=>this.grain=h,0,.15,.001),c("Aberration",()=>this.aberration,h=>this.aberration=h,0,1,.01),c("Saturation",()=>this.saturation,h=>this.saturation=h,0,2,.01),c("Contrast",()=>this.contrast,h=>this.contrast=h,.5,1.5,.01),e.addCheckbox("Shadows",this.shadows,r(h=>this.shadows=h)),e.addCheckbox("Shadow denoise",this.shadowDenoise,r(h=>this.shadowDenoise=h)),c("Shadow softness",()=>s.shadowSoftness.value,h=>s.shadowSoftness.value=h,0,4,.01),c("Light size",()=>s.shadowLightSize.value,h=>s.shadowLightSize.value=h,0,.6,.001),e.addCheckbox("AO + GI",this.giEnabled,r(h=>this.giEnabled=h)),e.addCheckbox("Depth pre-pass",this.depthPrepass,r(h=>this.depthPrepass=h)),c("AO",()=>s.aoIntensity.value,h=>s.aoIntensity.value=h,0,2,.01),c("AO power",()=>s.aoPower.value,h=>s.aoPower.value=h,.5,4,.01),c("GI",()=>s.giIntensity.value,h=>s.giIntensity.value=h,0,4,.01),c("GI radius",()=>this.gi.radius,h=>this.gi.radius=h,.05,4,.01),this.ssrRequested&&(e.addCheckbox("Reflections",this.ssr,r(h=>this.ssr=h)),c("Reflection distance",()=>s.ssrMaxDistance.value,h=>s.ssrMaxDistance.value=h,.1,20,.01),c("Reflection roughness",()=>s.ssrRoughnessCutoff.value,h=>s.ssrRoughnessCutoff.value=h,.05,1,.01)),this.motionBlurAvailable&&(e.addCheckbox("Motion blur",this.motionBlur,r(h=>this.motionBlur=h)),c("Shutter",()=>this.shutter,h=>this.shutter=h,0,.2,.001),c("Blur samples",()=>this.motionSamples,h=>this.motionSamples=h,2,64,1)),this.dof&&this.dofRequested&&(e.addCheckbox("Depth of field",this.dofEnabled,r(h=>this.dofEnabled=h)),c("Lens samples",()=>this.lensSamples,h=>this.lensSamples=h,0,1024,1)),e.addSelect("Debug",this.debug,gg,r(h=>this.debug=h)),e.addCheckbox("Clip warning",this.clipWarning,r(h=>this.clipWarning=h)),this._wireframeControl=e.addCheckbox("Wireframe",this.wireframe,r(h=>this.wireframe=h)),e.endSection(),a}dispose(){for(let e of[this.prepassTarget,this.mainTarget,this.prevColorTarget,this.accumTarget,this.ldrTarget])e.dispose();if(this.motionBlurAvailable){for(let e of[this.motionTarget,this.tileTarget,this.neighborTarget,this.blurTarget])e.dispose();for(let e of[this.tileMaxMaterial,this.neighborMaxMaterial,this.reconstructMaterial])e.dispose()}for(let e of this.bloomLevels)e.down.dispose(),e.up.dispose();this.depthTexture.dispose();for(let e of[this.copyMaterial,this.accumMaterial,this.downMaterial,this.upMaterial,this.finalMaterial,this.fxaaMaterial,this.taaMaterial])e.dispose();for(let e of this.taaTargets)e.dispose();for(let e of this.taauTargets??[])e.dispose();this.prevDepthTarget?.dispose(),this.taauMaterial?.dispose(),this.quad.geometry.dispose(),this.shadow.dispose(),this.shadowMask?.dispose(),this.dof?.dispose(),this._settleFrom?.dispose(),this._holdFrom?.dispose(),this.ssrColorTarget?.dispose(),this.gi.dispose()}};var Sg=new URLSearchParams(location.search).has("capture");function Tg({enabled:i,every:e,gui:t,min:n=5,max:s=60,ready:r=()=>!0,onChange:a=Dr}){let o=0,l=!1,c=fi(""),h=()=>i()&&!Sg,u=()=>o=0;pc(u),fc(u);let d={capture:!0,passive:!0};addEventListener("pointerdown",()=>(l=!0,u()),d);for(let g of["pointerup","pointercancel"])addEventListener(g,()=>(l=!1,u()),d);for(let g of["wheel","keydown"])addEventListener(g,u,d);let f=Sg?null:lS();t&&(t.addCheckbox("Auto change",i,{randomizable:!1}),t.addSlider("Change every",e,n,s,1,{randomizable:!1}),t.addMonitor("Next change",c));function p(){return h()?on()?l||!r()?"waiting":`in ${Math.max(1,Math.ceil(e()-o))} s`:"paused":"off"}function x(g){o=h()&&!l&&r()?o+g:0,o>=e()&&(o=0,a());let m=p();if(m!==c.peek()&&c.set(m),f){let b=h()&&on();f.root.classList.toggle("shown",b),f.root.classList.toggle("waiting",l||!r()),b&&(f.set(l?"Waiting\u2026":r()?`${f.prefix} ${Math.max(1,Math.ceil(e()-o))} s`:"Randomizing\u2026"),f.root.style.setProperty("--left",Math.min(1,Math.max(0,1-o/e()))))}}return{update:x,restart:u,hold:g=>o=Math.min(o,e()-g),get remaining(){return h()?Math.max(0,e()-o):1/0}}}function lS(){let i=document.createElement("div");i.id="auto-change";let e=document.createElement("span");i.append(e),document.body.append(i);let t=parseInt(location.pathname.split("/").at(-2)),n=Ju.find(r=>r.day===t)?.prompt,s=!1;return{root:i,prefix:n?`New ${n.toLowerCase()} in`:"Next change in",set(r){if(e.textContent===r&&s)return;e.textContent=r;let a=e.offsetWidth;s=a>0,s&&(i.style.width=`${a}px`)}}}Bt();var Eg={type:"change"},Sd={type:"start"},Ag={type:"end"},Td=new Mn,Cg=new Pi,An=new I,vn=new I,Ed=new Ut,Rg=new Ut,Pg=new Ut,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jn=1e-6,Cn=2*Math.PI,cS=Math.log(.95),kc=class extends Ps{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.enableDamping=!0,this.dampingFactor=.05,this.enableZoomDamping=!0,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=.05,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.up0=this.object.up.clone(),this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Ut,this._lastTargetPosition=new I,this._orbitDelta=new he,this._panOffset=new I,this._zoomScale=1,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new I,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=this.onPointerMove.bind(this),this._onPointerDown=this.onPointerDown.bind(this),this._onPointerUp=this.onPointerUp.bind(this),this._onContextMenu=this.onContextMenu.bind(this),this._onMouseWheel=this.onMouseWheel.bind(this),this._onKeyDown=this.onKeyDown.bind(this),this._onTouchStart=this.onTouchStart.bind(this),this._onTouchMove=this.onTouchMove.bind(this),this._onMouseDown=this.onMouseDown.bind(this),this._onMouseMove=this.onMouseMove.bind(this),this._interceptControlDown=this.interceptControlDown.bind(this),this._interceptControlUp=this.interceptControlUp.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e);let t=this.domElement;t.addEventListener("pointerdown",this._onPointerDown),t.addEventListener("pointercancel",this._onPointerUp),t.addEventListener("contextmenu",this._onContextMenu),t.addEventListener("wheel",this._onMouseWheel,{passive:!1}),t.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),t.style.touchAction="none"}disconnect(){let e=this.domElement;e.removeEventListener("pointerdown",this._onPointerDown),e.removeEventListener("pointermove",this._onPointerMove),e.removeEventListener("pointerup",this._onPointerUp),e.removeEventListener("pointercancel",this._onPointerUp),e.removeEventListener("wheel",this._onMouseWheel),e.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),e.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.style.touchAction="auto"}dispose(){this.disconnect()}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom,this.up0.copy(this.object.up)}
  setPortraitOrbit(e,framing){
    this.framing=e?framing:null;
    this.orbitRange=this.framing?.orbitDegrees.map(d=>d*Math.PI/180);
    this.orbitYaw=0;
    this.portraitOrbit=e,this._orbitDelta.set(0,0),this.object.up.setFromMatrixColumn(this.object.matrixWorld,1).normalize()}reset(){this.orbitYaw=0;this._orbitDelta.set(0,0),this._panOffset.set(0,0,0),this._zoomScale=1,this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.up.copy(this.up0),this.object.updateProjectionMatrix(),this.dispatchEvent(Eg),this.update(),this.state=kt.NONE}update(e=null){let t=this.object.position;if(vn.copy(t).sub(this.target),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.portraitOrbit&&(this._orbitDelta.y=0),this.enableDamping&&(this._orbitDelta.multiplyScalar(1-this.dampingFactor),Math.abs(this._orbitDelta.x)<jn&&(this._orbitDelta.x=0),Math.abs(this._orbitDelta.y)<jn&&(this._orbitDelta.y=0)),Math.abs(this._orbitDelta.x)>0||Math.abs(this._orbitDelta.y)>0){
  let step=this._orbitDelta.x;
  if(this.orbitRange){
    const [low,high]=this.orbitRange;
    const yaw=this.orbitYaw+step;
    if(high-low>=2*Math.PI-1e-6){
      this.orbitYaw=Math.atan2(Math.sin(yaw),Math.cos(yaw));
    }else{
      const next=Math.max(low,Math.min(high,yaw));
      step=next-this.orbitYaw;
      this.orbitYaw=next;
      if(next===low||next===high)this._orbitDelta.x=0;
    }
  }
  Rg.setFromAxisAngle(this.object.up,step);let o=An.copy(this.object.up).cross(vn).normalize();Pg.setFromAxisAngle(o,this._orbitDelta.y),Ed.multiplyQuaternions(Rg,Pg),vn.applyQuaternion(Ed),this.object.up.applyQuaternion(Ed),this.enableDamping||this._orbitDelta.set(0,0)}this.enableDamping?(this.target.addScaledVector(this._panOffset,this.dampingFactor),this._panOffset.multiplyScalar(1-this.dampingFactor),this._panOffset.lengthSq()<jn&&this._panOffset.set(0,0,0)):(this.target.add(this._panOffset),this._panOffset.set(0,0,0)),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=1;if(this.enableDamping&&this.enableZoomDamping){let o=this._zoomScale-1;Math.abs(o)>jn?(n=1+o*this.dampingFactor,this._zoomScale/=n):this._zoomScale=1}else n=this._zoomScale,this._zoomScale=1;let s=!1,r=this.object.isOrthographicCamera,a=Math.abs(n-1)>jn;if(a)if(this.zoomToCursor&&this._performCursorZoom||r){let o=vn.length(),l=this._clampDistance(o/n);vn.setLength(l)}else{let o=vn.length(),l=this._clampDistance(o/n);vn.setLength(l),s=o!==l}if(t.copy(this.target).add(vn),this.object.lookAt(this.target),a){if(this.zoomToCursor&&this._performCursorZoom){if(this.object.isPerspectiveCamera){let o=vn.length(),l=o-o/n,c=o*(1-1/n);if(Math.abs(c)>jn)if(this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!0,this.screenSpacePanning){let h=this.object.position.distanceTo(this.target);An.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h),this.target.copy(this.object.position).add(An)}else Td.origin.copy(this.object.position),Td.direction.set(0,0,-1).transformDirection(this.object.matrix),Cg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Td.intersectPlane(Cg,this.target)}else if(r){let o=new I(this._mouse.x,this._mouse.y,0).unproject(this.object),l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom*n)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0).unproject(this.object);this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),vn.copy(this.object.position).sub(this.target)}}else if(r){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom*n)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}}return this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>jn||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jn||this._lastTargetPosition.distanceToSquared(this.target)>jn?(this.dispatchEvent(Eg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/3600*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.exp(cS*this.zoomSpeed*t)}_rotateLeft(e){this._orbitDelta.x-=e}_rotateUp(e){this._orbitDelta.y-=e}_panLeft(e,t){An.setFromMatrixColumn(t,0).multiplyScalar(-e),this._panOffset.add(An)}_panUp(e,t){this.screenSpacePanning===!0?An.setFromMatrixColumn(t,1):An.setFromMatrixColumn(t,0).crossVectors(this.object.up,An),An.multiplyScalar(e),this._panOffset.add(An)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=vn.copy(this.object.position).sub(this.target).length()*Math.tan(this.object.fov/2*Pa.DEG2RAD);this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("OrbitControls: Unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._zoomScale*=e:this.enableZoom=!1}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._zoomScale/=e:this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=n.width,r=n.height;this._mouse.x=(e-n.left)/s*2-1,this._mouse.y=-((t-n.top)/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}onPointerDown(e){this.enabled&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}onPointerMove(e){this.enabled&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}onPointerUp(e){if(this._removePointer(e),this._pointers.length===0)this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ag),this.state=kt.NONE;else if(this._pointers.length===1){let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}onMouseDown(e){let t=-1;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break}if(t===Di.DOLLY){if(!this.enableZoom)return;this._handleMouseDownDolly(e),this.state=kt.DOLLY}else if(t===Di.ROTATE)if(e.ctrlKey||e.metaKey||e.shiftKey){if(!this.enablePan)return;this._handleMouseDownPan(e),this.state=kt.PAN}else{if(!this.enableRotate)return;this._handleMouseDownRotate(e),this.state=kt.ROTATE}else if(t===Di.PAN)if(e.ctrlKey||e.metaKey||e.shiftKey){if(!this.enableRotate)return;this._handleMouseDownRotate(e),this.state=kt.ROTATE}else{if(!this.enablePan)return;this._handleMouseDownPan(e),this.state=kt.PAN}else this.state=kt.NONE;this.state!==kt.NONE&&this.dispatchEvent(Sd)}onMouseMove(e){this.state===kt.ROTATE?this.enableRotate&&this._handleMouseMoveRotate(e):this.state===kt.DOLLY?this.enableZoom&&this._handleMouseMoveDolly(e):this.state===kt.PAN&&this.enablePan&&this._handleMouseMovePan(e)}onMouseWheel(e){!this.enabled||!this.enableZoom||this.state!==kt.NONE||(e.preventDefault(),this.dispatchEvent(Sd),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ag))}onKeyDown(e){this.enabled&&this._handleKeyDown(e)}onTouchStart(e){if(this._trackPointer(e),this._pointers.length===1)switch(this.touches.ONE){case Li.ROTATE:if(!this.enableRotate)return;this._handleTouchStartRotate(e),this.state=kt.TOUCH_ROTATE;break;case Li.PAN:if(!this.enablePan)return;this._handleTouchStartPan(e),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}else if(this._pointers.length===2)switch(this.touches.TWO){case Li.DOLLY_PAN:if(!this.enableZoom&&!this.enablePan)return;this._handleTouchStartDollyPan(e),this.state=kt.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(!this.enableZoom&&!this.enableRotate)return;this._handleTouchStartDollyRotate(e),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}else this.state=kt.NONE;this.state!==kt.NONE&&this.dispatchEvent(Sd)}onTouchMove(e){this._trackPointer(e),this.state===kt.TOUCH_ROTATE?this.enableRotate&&(this._handleTouchMoveRotate(e),this.update()):this.state===kt.TOUCH_PAN?this.enablePan&&(this._handleTouchMovePan(e),this.update()):this.state===kt.TOUCH_DOLLY_PAN?(this.enableZoom||this.enablePan)&&(this._handleTouchMoveDollyPan(e),this.update()):this.state===kt.TOUCH_DOLLY_ROTATE&&(this.enableZoom||this.enableRotate)&&(this._handleTouchMoveDollyRotate(e),this.update())}onContextMenu(e){this.enabled&&e.preventDefault()}interceptControlDown(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}interceptControlUp(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1,n=e.ctrlKey||e.metaKey||e.shiftKey;switch(e.code){case this.keys.UP:n&&this.enableRotate?this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n&&this.enableRotate?this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n&&this.enableRotate?this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n&&this.enableRotate?this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};return t===1?n.deltaY*=16:t===2&&(n.deltaY*=100),e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};Bt();var Kt=512,hS=Math.max(1,Math.round(Number(new URLSearchParams(location.search).get("substeps"))||1)),uS=.875,$n=Kt*Kt,Rd=64,Lg=8,Cd=Rd*Lg,Pd=2.2,Vc=2*Pd/Rd,dS=4/3*Math.PI,fS=4,Gc=128,Ng=16,Hc=8,Fg=1.7,Ug=2*Fg/Gc,pS=`
precision highp float;
precision highp sampler2DShadow;
uniform sampler2D tPos;
uniform sampler2D tPrev;
uniform mat4 colonyMatrix;
uniform vec3 lightDirection;
uniform highp sampler2D shadowMap;
uniform sampler2DShadow shadowMapCmp;
uniform mat4 shadowMatrix;
uniform vec2 shadowMapSize;
uniform float shadowEnabled;
uniform float radius;
uniform float translucency;
uniform float blend;
out vec4 outColor;
float sporeLit(vec3 centre) {
  vec4 sc = shadowMatrix * vec4(centre + normalize(lightDirection) * radius * 1.5, 1.0);
  vec3 q = sc.xyz / sc.w * 0.5 + 0.5;
  if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return 1.0;
  vec2 texel = 0.75 / shadowMapSize;
  return 0.25 * (texture(shadowMapCmp, vec3(q.xy + vec2(-texel.x, -texel.y), q.z - 0.0015))
    + texture(shadowMapCmp, vec3(q.xy + vec2(texel.x, -texel.y), q.z - 0.0015))
    + texture(shadowMapCmp, vec3(q.xy + vec2(-texel.x, texel.y), q.z - 0.0015))
    + texture(shadowMapCmp, vec3(q.xy + vec2(texel.x, texel.y), q.z - 0.0015)));
}
float sporeThrough(vec3 centre, float mfp) {
  vec4 sc = shadowMatrix * vec4(centre, 1.0);
  vec3 q = sc.xyz / sc.w * 0.5 + 0.5;
  if (any(lessThan(q.xy, vec2(0.0))) || any(greaterThan(q.xy, vec2(1.0)))) return 1.0;
  float uvPerWorld = 0.5 * length(vec3(shadowMatrix[0][0], shadowMatrix[1][0], shadowMatrix[2][0]));
  float worldPerDepth = 2.0 / length(vec3(shadowMatrix[0][2], shadowMatrix[1][2], shadowMatrix[2][2]));
  float spread = 1.5 * mfp * uvPerWorld;
  float t = 0.0;
  for (int i = 0; i < 5; i++) {
    float a = float(i) * 1.5707963 + 0.4;
    vec2 o = i == 0 ? vec2(0.0) : vec2(cos(a), sin(a)) * spread;
    float thick = max(min(q.z, 1.0) - textureLod(shadowMap, q.xy + o, 0.0).r, 0.0) * worldPerDepth;
    t += exp(-thick / mfp);
  }
  return t * 0.2;
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 light = vec2(1.0, translucency > 0.0 ? 1.0 : 0.0);
  if (shadowEnabled > 0.5) {
    vec3 centre = (colonyMatrix * vec4(texelFetch(tPos, c, 0).xyz, 1.0)).xyz;
    light.r = sporeLit(centre);
    light.g = translucency > 0.0 ? sporeThrough(centre, mix(0.01, 0.08, translucency)) : 0.0;
  }
  outColor = vec4(mix(texelFetch(tPrev, c, 0).rg, light, blend), 0.0, 1.0);
}
`,Br=`
#define SIZE ${Kt}
#define G ${Rd}.0
#define TILES ${Lg}.0
#define ATLAS ${Cd}.0
#define BOX ${Pd}
#define CELL ${Vc}
#define GF ${Gc}.0
#define TFX ${Ng}.0
#define BOXF ${Fg}
#define CELLF ${Ug}
ivec2 texelOf(int i) { return ivec2(i % SIZE, i / SIZE); }
vec2 tileOf(float z) { return vec2(mod(z, TILES), floor(z / TILES)); }
vec2 fineTileOf(float z) { return vec2(mod(z, TFX), floor(z / TFX)); }
// Which colony a spore belongs to (by its clump, so clumps never straddle two).
float colonyHash(float clumpStart) { return fract(sin(mod(clumpStart, 977.0) * 0.1271 + 1.7) * 43758.5453); }
int colonyOf(float clumpStart, float colonies) { return int(min(floor(colonyHash(clumpStart) * colonies), colonies - 1.0)); }
// A spore's patch value (every colony has the same mix of dark and crust; colonies differ in their crust colour).
float baseDye(vec4 meta, float colonies) { return meta.z; }
// Dark (0) or crust (1): a spore's own class, from its patch and colony, never changing.
float sporeClass(vec4 meta, float colonies, float crust) {
  return smoothstep(-0.08, 0.08, baseDye(meta, colonies) - mix(1.05, -0.05, crust));
}
`,mS=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
vec4 snoiseD(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  vec3 ns = 0.142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  vec4 m2 = m * m;
  vec4 m4 = m2 * m2;
  vec4 pdotx = vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3));
  vec4 temp = m2 * m * pdotx;
  vec3 grad = -8.0 * (temp.x * x0 + temp.y * x1 + temp.z * x2 + temp.w * x3);
  grad += m4.x * p0 + m4.y * p1 + m4.z * p2 + m4.w * p3;
  return 105.0 * vec4(grad, dot(m4, pdotx));
}
vec3 curl(vec3 p) {
  vec4 a = snoiseD(p);
  vec4 b = snoiseD(p + vec3(31.416, 17.32, -9.17));
  vec4 c = snoiseD(p + vec3(-23.71, 41.13, 7.77));
  return vec3(c.y - b.z, a.z - c.x, b.x - a.y);
}
`,gS=`
in vec3 position;
void main() { gl_Position = vec4(position, 1.0); }
`,vS=`
precision highp float;
${Br}
// A mirror pair of cubic arcs with finite derivatives at the cleft and tip.
// Each spring follows a strand in 3D. No surface geometry is generated.
const float TAU_AI = 6.28318530718;
mat2 turnAi(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec2 halfHeart(float v) {
  vec2 a,b,c,d;
  if(v<.46) {
    a=vec2(0.,.49); b=vec2(.40,1.11); c=vec2(1.02,.86); d=vec2(1.,.34);
    v/=.46;
  } else {
    a=vec2(1.,.34); b=vec2(.99,-.13); c=vec2(.36,-.51); d=vec2(0.,-.97);
    v=(v-.46)/.54;
  }
  float w=1.-v;
  return a*w*w*w+3.*b*v*w*w+3.*c*v*v*w+d*v*v*v;
}
vec2 heart2(float t) {
  float phase=fract(t);
  vec2 p=halfHeart(1.-abs(2.*phase-1.));
  p.x*=phase>.5 ? -1. : 1.;
  return p+vec2(0.,.055);
}
vec3 bendHeart(vec3 p, float layer, float t) {
  float direction=1.-2.*layer;
  p.z+=.085*sin(3.1*p.x+2.2*p.y+.6*t)*direction;
  p.xy=turnAi(direction*.113+.034*sin(t*.73+layer))*p.xy;
  p.xz=turnAi(direction*(.285+.19*sin(t*.66+layer*1.85)))*p.xz;
  p.yz=turnAi(.14*cos(t*.81+layer*1.6))*p.yz;
  p*=mix(1.21,.757,layer)*(1.+.014*sin(1.42*t+layer));
  p.y+=.085;
  return p;
}
vec3 strand(float u,float layer,float t,vec2 shift) {
  vec2 p=heart2(u);
  vec2 n=normalize(vec2(p.x,p.y+0.08));
  return bendHeart(vec3(p+n*shift.x,shift.y),layer,t);
}
vec3 heartHome(int index, float t) {
  // Low-discrepancy placement with sparse, luminous outliers around the strands.
  uint id=uint(index);
  vec3 r=vec3((id*uvec3(2654435769u,2246822519u,3266489917u))>>8u)/16777216.;
  if(r.z>.86) {
    float radius=sqrt(fract(r.z*39.+r.y*3.));
    vec3 p=vec3(heart2(r.x)*radius,.59*(2.*r.y-1.)*sqrt(1.-radius*radius));
    p.xz=turnAi(-.18+.22*sin(.62*t))*p.xz;
    p.yz=turnAi(.14*cos(.57*t))*p.yz;
    return vec3(0.,.073,.042)+p*(.322+.012*sin(1.32*t));
  }
  float layer=step(.524,r.z);
  float u=r.x+(.004+.006*r.y)*t*(1.-2.*layer);
  float phi=r.y*TAU_AI+.82*t+12.56637*u;
  float dist=fract(r.z*29.+r.x*4.);
  float halo=pow(dist,15.);
  float radius=(.004+.075*dist+.255*halo)*(.91+.14*sin(u*TAU_AI*4.+t));
  vec2 offset=turnAi(3.*TAU_AI*u+.63*t)*vec2(radius*cos(phi),.60*radius*sin(phi));
  offset.y+=.029*sin(5.*TAU_AI*u+phi+t);
  return strand(u,layer,t,offset);
}

uniform sampler2D tInitPos;
uniform sampler2D tMeta;
uniform float colonies;
layout(location = 0) out vec4 outPos;
layout(location = 1) out vec4 outVel;
layout(location = 2) out vec4 outBond;
layout(location = 3) out vec4 outState;
void main() {
  outPos = texelFetch(tInitPos, ivec2(gl_FragCoord.xy), 0);
  outPos.xyz=heartHome(int(gl_FragCoord.x)+int(gl_FragCoord.y)*SIZE,0.);
  outVel = vec4(0.0);
  outBond = vec4(1.0);
  // Sporulation age (0 attached, > 0 ripening then released, < 0 regrowing), render scale, bud flag.
  outState = vec4(0.0, 1.0, 0.0, 0.5);
}
`,xS=`
precision highp float;
${Br}
uniform sampler2D tPos;
uniform sampler2D tVel;
uniform float sliceOffset;
uniform float weight;
out float vWeight;
out vec3 vVel;
void main() {
  vec3 p = texelFetch(tPos, texelOf(gl_VertexID), 0).xyz;
  vVel = texelFetch(tVel, texelOf(gl_VertexID), 0).xyz;
  vec3 g = (p + BOX) / (2.0 * BOX) * G - 0.5;
  float z0 = floor(g.z);
  float fz = g.z - z0;
  float z = z0 + sliceOffset;
  vec2 xy = floor(g.xy + 0.5);
  vWeight = weight * (sliceOffset < 0.5 ? 1.0 - fz : fz);
  gl_PointSize = 1.0;
  if (min(min(xy.x, xy.y), z) < 0.0 || max(max(xy.x, xy.y), z) > G - 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  vec2 px = tileOf(z) * G + xy + 0.5;
  gl_Position = vec4(px / ATLAS * 2.0 - 1.0, 0.0, 1.0);
}
`,yS=`
precision highp float;
in float vWeight;
in vec3 vVel;
out vec4 outColor;
void main() { outColor = vec4(vWeight, vWeight * vVel); }
`,_S=`
precision highp float;
${Br}
uniform sampler2D tPos;
uniform sampler2D tState;
uniform float grainVolume;
uniform sampler2D tMeta;
uniform float colonies;
uniform float crust;
out float vWeight;
out float vDye;
out vec2 vFrac;
flat out vec2 vBase;
void main() {
  vec3 p = texelFetch(tPos, texelOf(gl_InstanceID), 0).xyz;
  vec4 st = texelFetch(tState, texelOf(gl_InstanceID), 0);
  float scl = st.y;
  vDye = sporeClass(texelFetch(tMeta, texelOf(gl_InstanceID), 0), colonies, crust);
  vec3 g = (p + BOXF) / (2.0 * BOXF) * GF - 0.5;
  vec3 base = floor(g);
  vec3 f = g - base;
  float cz = float(gl_VertexID);
  float z = base.z + cz;
  vWeight = grainVolume * scl * scl * scl * mix(1.0 - f.z, f.z, cz);
  vFrac = f.xy;
  vBase = base.xy;
  gl_PointSize = 2.0;
  if (z < 0.0 || z > GF - 1.0 || min(base.x, base.y) < -1.0 || max(base.x, base.y) > GF - 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  // The point's centre on the corner shared by its four cells.
  vec2 px = fineTileOf(z) * GF + base.xy + 1.0;
  gl_Position = vec4(px / vec2(GF * TFX, GF * ${Hc}.0) * 2.0 - 1.0, 0.0, 1.0);
}
`,bS=`
precision highp float;
${Br}
in float vWeight;
in float vDye;
in vec2 vFrac;
flat in vec2 vBase;
out vec4 outColor;
void main() {
  vec2 c = vec2(gl_PointCoord.x > 0.5 ? 1.0 : 0.0, gl_PointCoord.y > 0.5 ? 0.0 : 1.0);
  vec2 cell = vBase + c;
  if (min(cell.x, cell.y) < 0.0 || max(cell.x, cell.y) > GF - 1.0) discard;
  vec2 w = mix(1.0 - vFrac, vFrac, c);
  float weight = vWeight * w.x * w.y;
  outColor = vec4(weight, weight * vDye, 0.0, 0.0);
}
`,MS=`
precision highp float;
${Br}
uniform sampler2D tDensity;
uniform sampler2D tMomentum;
uniform vec3 axis;
uniform float first;
layout(location = 0) out vec4 outDensity;
layout(location = 1) out vec4 outMomentum;
void cellValue(vec3 c, out vec2 rho, out vec3 mom) {
  rho = vec2(0.0);
  mom = vec3(0.0);
  if (min(min(c.x, c.y), c.z) < 0.0 || max(max(c.x, c.y), c.z) > G - 1.0) return;
  ivec2 t = ivec2(tileOf(c.z) * G + c.xy);
  vec4 a = texelFetch(tDensity, t, 0);
  if (first > 0.5) {
    rho = a.rr;
    mom = a.gba;
  } else {
    rho = a.rg;
    mom = texelFetch(tMomentum, t, 0).rgb;
  }
}
void main() {
  vec2 px = floor(gl_FragCoord.xy);
  vec2 tile = floor(px / G);
  vec3 c = vec3(px - tile * G, tile.x + tile.y * TILES);
  vec2 sum = vec2(0.0);
  vec3 msum = vec3(0.0);
  vec2 norm = vec2(0.0);
  for (int k = -6; k <= 6; k++) {
    vec2 rho;
    vec3 mom;
    cellValue(c + axis * float(k), rho, mom);
    float fk = float(k);
    vec2 w = vec2(abs(k) <= 3 ? exp(-fk * fk / 2.0) : 0.0, exp(-fk * fk / 12.5));
    sum += rho * w;
    msum += mom * w.x;
    norm += w;
  }
  outDensity = vec4(sum / norm, 0.0, 0.0);
  outMomentum = vec4(msum / norm.x, 0.0);
}
`,wS=`
precision highp float;
${Br}
uniform sampler2D tPos;
uniform sampler2D tVel;
uniform sampler2D tField;
uniform sampler2D tMomentum;
uniform float viscosity;
uniform sampler2D tMeta;
uniform sampler2D tRest;
uniform float dt;
uniform float time;
uniform float flowTime;
uniform vec3 offset;
uniform float turbulence;
uniform float scale;
uniform float pressure;
uniform float cohesion;
uniform float bond;
uniform float drag;
// Drag's scale for the number of update passes a step (see ONE_PASS_DRAG).
uniform float dragScale;
uniform float centering;
uniform sampler2D tBond;
uniform float tear;
uniform float heal;
uniform float restDensity;
uniform float pulseAmp;
uniform vec3 pulseDir;
uniform float pulseFocus;
uniform float pulseRate;
uniform vec3 burstOrigin;
uniform vec3 burstDir;
uniform vec3 burstCentre;
uniform float burstStrength;
uniform float burstRadius;
uniform vec3 rayOrigin;
uniform vec3 rayDir;
uniform vec3 rayVel;
uniform float pointerRadius;
uniform float pointerForce;
uniform sampler2D tFine;
uniform float finePressure;
uniform float fineRest;
uniform sampler2D tState;
uniform float crust;
uniform vec3 sporeDir;
uniform float sporeCone;
uniform float sporeChance;
uniform float stepId;
uniform vec3 budDir;
uniform vec3 budCentre;
uniform float budNeck;
uniform float budGrow;
uniform float budPinch;
uniform float budPull;
uniform float budMark;
uniform float budClear;
uniform float recall;
uniform float sorting;
uniform float colonies;
uniform vec3 centres[3];
uniform vec3 grabOrigin;
uniform vec3 grabDir;
uniform float grabRadius;
uniform float grabMark;
uniform float grabClear;
uniform vec3 grabTarget;
uniform float grabPull;
uniform vec3 attractPoint;
uniform float attract;
uniform float fling;
layout(location = 0) out vec4 outPos;
layout(location = 1) out vec4 outVel;
layout(location = 2) out vec4 outBond;
layout(location = 3) out vec4 outState;
${mS}
float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
// Integer hash (PCG) for rare per-step events: the sin hash collapses to a few values for large arguments on GPUs.
uint pcg(uint v) {
  uint state = v * 747796405u + 2891336453u;
  uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return (word >> 22u) ^ word;
}
float random01(int index, float step) { return float(pcg(uint(index) ^ pcg(uint(step)))) * (1.0 / 4294967296.0); }

vec4 sampleAtlas(sampler2D t, vec3 p) {
  vec3 g = (p + BOX) / (2.0 * BOX) * G - 0.5;
  if (min(min(g.x, g.y), g.z) < -0.5 || max(max(g.x, g.y), g.z) > G - 0.5) return vec4(0.0);
  float z0 = clamp(floor(g.z), 0.0, G - 1.0);
  float z1 = min(z0 + 1.0, G - 1.0);
  float fz = clamp(g.z - z0, 0.0, 1.0);
  vec2 xy = clamp(g.xy, 0.0, G - 1.0) + 0.5;
  vec4 a = texture(t, (tileOf(z0) * G + xy) / ATLAS);
  vec4 b = texture(t, (tileOf(z1) * G + xy) / ATLAS);
  return mix(a, b, fz);
}
vec2 field(vec3 p) { return sampleAtlas(tField, p).rg; }
// Packing over the fine grid's rest packing (zero outside its box).
float packing(vec3 p) {
  vec3 g = (p + BOXF) / (2.0 * BOXF) * GF - 0.5;
  if (min(min(g.x, g.y), g.z) < -0.5 || max(max(g.x, g.y), g.z) > GF - 0.5) return 0.0;
  float z0 = clamp(floor(g.z), 0.0, GF - 1.0);
  float z1 = min(z0 + 1.0, GF - 1.0);
  float fz = clamp(g.z - z0, 0.0, 1.0);
  vec2 xy = clamp(g.xy, 0.0, GF - 1.0) + 0.5;
  vec2 size = vec2(GF * TFX, GF * ${Hc}.0);
  float a = texture(tFine, (fineTileOf(z0) * GF + xy) / size).r;
  float b = texture(tFine, (fineTileOf(z1) * GF + xy) / size).r;
  return max(mix(a, b, fz) - fineRest, 0.0);
}
// The dye of the spores round p (packing-weighted), or -1 where there are none.
float dyeAround(vec3 p) {
  vec3 g = (p + BOXF) / (2.0 * BOXF) * GF - 0.5;
  if (min(min(g.x, g.y), g.z) < -0.5 || max(max(g.x, g.y), g.z) > GF - 0.5) return -1.0;
  float z0 = clamp(floor(g.z), 0.0, GF - 1.0);
  float z1 = min(z0 + 1.0, GF - 1.0);
  float fz = clamp(g.z - z0, 0.0, 1.0);
  vec2 xy = clamp(g.xy, 0.0, GF - 1.0) + 0.5;
  vec2 size = vec2(GF * TFX, GF * ${Hc}.0);
  vec2 v = mix(texture(tFine, (fineTileOf(z0) * GF + xy) / size).rg, texture(tFine, (fineTileOf(z1) * GF + xy) / size).rg, fz);
  return v.x > 1e-3 ? v.y / v.x : -1.0;
}
// Pressure only where the grid is over-packed; the wide density as it is.
// Engorgement: the density the mass settles to drops for a moment (it swells), more on the pulse's side of the
// colony when the pulse is lopsided.

    // A mirror pair of cubic arcs with finite derivatives at the cleft and tip.
// Each spring follows a strand in 3D. No surface geometry is generated.
const float TAU_AI = 6.28318530718;
mat2 turnAi(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec2 halfHeart(float v) {
  vec2 a,b,c,d;
  if(v<.46) {
    a=vec2(0.,.49); b=vec2(.40,1.11); c=vec2(1.02,.86); d=vec2(1.,.34);
    v/=.46;
  } else {
    a=vec2(1.,.34); b=vec2(.99,-.13); c=vec2(.36,-.51); d=vec2(0.,-.97);
    v=(v-.46)/.54;
  }
  float w=1.-v;
  return a*w*w*w+3.*b*v*w*w+3.*c*v*v*w+d*v*v*v;
}
vec2 heart2(float t) {
  float phase=fract(t);
  vec2 p=halfHeart(1.-abs(2.*phase-1.));
  p.x*=phase>.5 ? -1. : 1.;
  return p+vec2(0.,.055);
}
vec3 bendHeart(vec3 p, float layer, float t) {
  float direction=1.-2.*layer;
  p.z+=.085*sin(3.1*p.x+2.2*p.y+.6*t)*direction;
  p.xy=turnAi(direction*.113+.034*sin(t*.73+layer))*p.xy;
  p.xz=turnAi(direction*(.285+.19*sin(t*.66+layer*1.85)))*p.xz;
  p.yz=turnAi(.14*cos(t*.81+layer*1.6))*p.yz;
  p*=mix(1.21,.757,layer)*(1.+.014*sin(1.42*t+layer));
  p.y+=.085;
  return p;
}
vec3 strand(float u,float layer,float t,vec2 shift) {
  vec2 p=heart2(u);
  vec2 n=normalize(vec2(p.x,p.y+0.08));
  return bendHeart(vec3(p+n*shift.x,shift.y),layer,t);
}
vec3 heartHome(int index, float t) {
  // Low-discrepancy placement with sparse, luminous outliers around the strands.
  uint id=uint(index);
  vec3 r=vec3((id*uvec3(2654435769u,2246822519u,3266489917u))>>8u)/16777216.;
  if(r.z>.86) {
    float radius=sqrt(fract(r.z*39.+r.y*3.));
    vec3 p=vec3(heart2(r.x)*radius,.59*(2.*r.y-1.)*sqrt(1.-radius*radius));
    p.xz=turnAi(-.18+.22*sin(.62*t))*p.xz;
    p.yz=turnAi(.14*cos(.57*t))*p.yz;
    return vec3(0.,.073,.042)+p*(.322+.012*sin(1.32*t));
  }
  float layer=step(.524,r.z);
  float u=r.x+(.004+.006*r.y)*t*(1.-2.*layer);
  float phi=r.y*TAU_AI+.82*t+12.56637*u;
  float dist=fract(r.z*29.+r.x*4.);
  float halo=pow(dist,15.);
  float radius=(.004+.075*dist+.255*halo)*(.91+.14*sin(u*TAU_AI*4.+t));
  vec2 offset=turnAi(3.*TAU_AI*u+.63*t)*vec2(radius*cos(phi),.60*radius*sin(phi));
  offset.y+=.029*sin(5.*TAU_AI*u+phi+t);
  return strand(u,layer,t,offset);
}

vec3 gCentre;
float restAt(vec3 p) {
  vec3 q = p - gCentre;
  float side = smoothstep(-0.4, 0.9, dot(q, pulseDir) / max(length(q), 1e-4));
  return restDensity / (1.0 + pulseAmp * mix(1.0, side, pulseFocus));
}
float pulseSide(vec3 p) {
  vec3 q = p - gCentre;
  return mix(1.0, smoothstep(-0.4, 0.9, dot(q, pulseDir) / max(length(q), 1e-4)), pulseFocus);
}
vec2 state(vec3 p) {
  vec2 f = field(p);
  return vec2(max(f.x - restAt(p), 0.0), f.y);
}

void main() {
  ivec2 texel = ivec2(gl_FragCoord.xy);
  int index = texel.x + texel.y * SIZE;
  vec4 P = texelFetch(tPos, texel, 0);
  vec4 V = texelFetch(tVel, texel, 0);
  vec3 p = P.xyz;
  vec3 v = V.xyz;
  vec4 meta = texelFetch(tMeta, texel, 0);
  gCentre = centres[colonyOf(meta.x, colonies)];


  vec4 st = texelFetch(tState,texel,0);
  float grab=floor(st.z/2.);
  float sd=P.w;
  vec3 colonyCentre=vec3(0.);
  // Grabbing: the spores near the pointer's ray, on the near side, when the drag starts.
  if (grabMark > 0.5) {
    vec3 tg = p - grabOrigin;
    float ag = dot(tg, grabDir);
    vec3 rg = tg - ag * grabDir;
    float alongG = ag - dot(colonyCentre - grabOrigin, grabDir);
    grab = (dot(rg, rg) < grabRadius * grabRadius && alongG < 0.1) ? 1.0 : 0.0;
  }
  if (grabClear > 0.5) grab = 0.0;


  vec3 anchor=heartHome(index,time);
  vec3 force=grab>.5 ? 42.*(grabTarget-p) : 48.*(anchor-p);
  force+=.56*curl(p*1.87+vec3(0.,.25*time,.35*time));
  // The attractor: spores within reach are drawn in, swirling round the pointer's ray.
  if (attract > 0.0) {
    vec3 ta = attractPoint - p;
    float la = length(ta);
    float wa = exp(-la * la / 0.8);
    force += attract * wa * (ta / max(la, 1e-3) + 0.6 * cross(rayDir, ta) / max(la, 1e-3));
  }

  // The pointer: a soft tube along its ray drags spores along with its motion and parts them round it.
  vec3 toP = p - rayOrigin;
  vec3 radial = toP - dot(toP, rayDir) * rayDir;
  float dr = length(radial);
  // Only the near side of the colony (the part the pointer is over), not everything down the ray.
  float alongP = dot(toP, rayDir) - dot(-rayOrigin, rayDir);
  float w = exp(-dr * dr / (pointerRadius * pointerRadius)) * (1.0 - smoothstep(-0.3, 0.2, alongP));
  vec3 push = pointerForce * w * (rayVel * 3.0 + radial / max(dr, 1e-4));

    force+=push;
  float fl = length(force);
  if (fl > 30.0) force *= 30.0 / fl;
  v += force * dt;

  // A puff: spores round the clicked spot, on the near side, are blown outward in a spray (an impulse, one substep).
  if (burstStrength > 0.0) {
    vec3 tb = p - burstOrigin;
    float alongB = dot(tb, burstDir);
    vec3 rb = tb - alongB * burstDir;
    float front = 1.0 - smoothstep(-0.15, 0.25, alongB - dot(burstCentre - burstOrigin, burstDir) + 0.07);
    float wb = exp(-dot(rb, rb) / (burstRadius * burstRadius)) * front;
    vec3 jitter = vec3(hash1(sd), hash1(sd + 1.7), hash1(sd + 3.1)) - 0.5;
    vec3 dirB = normalize(normalize(p - burstCentre) - 1.2 * burstDir + 1.1 * jitter);
    v += dirB * burstStrength * wb * (0.5 + hash1(sd + 5.3));
  }

  // Fling: releasing the attractor throws what it gathered back out.
  if (fling > 0.0) {
    vec3 tf = p - attractPoint;
    float lf = length(tf);
    v += fling * exp(-lf * lf / 0.5) * normalize(tf + 0.3 * (vec3(hash1(sd + 12.1), hash1(sd + 13.3), hash1(sd + 14.7)) - 0.5));
  }


  v*=exp(-8.6*dt);
  p+=v*dt;
  outPos = vec4(p, P.w);

  outVel=vec4(v,1.);
  outBond=vec4(0.);
  outState=vec4(0.,1.,2.*grab,0.5);
}
`;function Ig(i,e,t){let n=[];for(let s=0;s<e;s++){let r=new I(i()-.5,i()-.5,i()-.5).normalize().multiplyScalar(t*(.7+.6*i()));n.push([r.x,r.y,r.z,i()*Math.PI*2])}return(s,r,a)=>{let o=0;for(let[l,c,h,u]of n)o+=Math.sin(l*s+c*r+h*a+u);return o/Math.sqrt(e)}}function SS(i,e){let t=new Float32Array($n*4),n=new Float32Array($n*4),s=new Float32Array($n*4),r=Ig(i,10,2.8),a=Ig(i,8,6),o=0;for(;o<$n;){let c=Math.min($n-o,Math.round(4+36*Math.pow(i(),2))),h=o%2?1:-1,u=i()*Math.PI*2,d=.86+(i()-.5)*.35,f=.12+h*.72,p=.18*Math.sin(2*u+h)+.065*(i()-.5),x=h*.31+d*Math.cos(u),g=p*Math.cos(f)-d*Math.sin(u)*Math.sin(f),m=p*Math.sin(f)+d*Math.sin(u)*Math.cos(f),b=e*1.9*Math.cbrt(c),S=.5+.5*(.85*r(x,g,m)+.35*a(x,g,m));for(let E=0;E<c;E++){let T,v,y;do T=i()*2-1,v=i()*2-1,y=i()*2-1;while(T*T+v*v+y*y>1);let R=(o+E)*4;t[R]=x+T*b,t[R+1]=g+v*b,t[R+2]=m+y*b,t[R+3]=i()*1e3,n[R]=o,n[R+1]=c,n[R+2]=S+(i()-.5)*.06,n[R+3]=i()}let w=[1,c-1,2,c-2];for(let E=0;E<c;E++){let T=(o+E)*4;for(let v=0;v<fS;v++){let y=(o+(E+w[v])%c)*4;s[T+v]=Math.hypot(t[y]-t[T],t[y+1]-t[T+1],t[y+2]-t[T+2])}}o+=c}let l=c=>{let h=new $t(c,Kt,Kt,pt,ft);return h.minFilter=h.magFilter=Ge,h.needsUpdate=!0,h};return{pos:l(t),meta:l(n),rest:l(s)}}function Dg(){return new st(Kt,Kt,{count:4,type:ft,format:pt,minFilter:Ge,magFilter:Ge,depthBuffer:!1})}function TS(){return new st(Gc*Ng,Gc*Hc,{type:ze,format:Zi,minFilter:nt,magFilter:nt,depthBuffer:!1})}function Ad(i=1){return new st(Cd,Cd,{count:i,type:ze,format:pt,minFilter:nt,magFilter:nt,depthBuffer:!1})}function Og(i,e){let n=SS(e,.011),s=[Dg(),Dg()],r=Ad(),a=[Ad(2),Ad(2)],o=TS(),l=0,c=new Ct;c.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));let h=new mt(c);h.frustumCulled=!1;let u=new Xt;u.add(h);let d=new Dt(-1,1,1,-1,0,1),f=(Qe,We)=>{h.material=Qe,i.setRenderTarget(We),i.render(u,d)},p=(Qe,We,U={})=>new Yt({glslVersion:Ot,vertexShader:gS,fragmentShader:Qe,uniforms:We,depthTest:!1,depthWrite:!1,blending:yi,...U}),x={value:1},g=()=>new st(Kt,Kt,{type:ft,format:pt,minFilter:Ge,magFilter:Ge,depthBuffer:!1}),m=g(),b=[g(),g()],S=0,w=!0,E=0,T=0,v=b[1],y=[0,1].map(()=>new st(Kt,Kt,{type:ze,format:Zi,minFilter:Ge,magFilter:Ge,depthBuffer:!1})),R=0,P=!0,A=0,L=Te,N=p(pS,{tPos:{value:null},tPrev:{value:null},colonyMatrix:{value:null},lightDirection:L.lightDirection,shadowMap:L.shadowMap,shadowMapCmp:L.shadowMapCmp,shadowMatrix:L.shadowMatrix,shadowMapSize:L.shadowMapSize,shadowEnabled:L.shadowEnabled,radius:{value:.01},translucency:{value:.5},blend:{value:1}}),D=p("precision highp float; uniform sampler2D tA; uniform sampler2D tB; uniform float alpha; out vec4 outColor; void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec4 b = texelFetch(tB, c, 0); outColor = vec4(mix(texelFetch(tA, c, 0).xyz, b.xyz, alpha), b.w); }",{tA:{value:null},tB:{value:null},alpha:{value:1}}),k=p("precision highp float; uniform sampler2D tSource; out vec4 outColor; void main() { outColor = texelFetch(tSource, ivec2(gl_FragCoord.xy), 0); }",{tSource:{value:null}}),V=p(vS,{tInitPos:{value:n.pos},tMeta:{value:n.meta},colonies:x}),O={tPos:{value:null},tVel:{value:null},sliceOffset:{value:0},weight:{value:1}},j=new Yt({glslVersion:Ot,vertexShader:xS,fragmentShader:yS,uniforms:O,depthTest:!1,depthWrite:!1,blending:Wn,blendEquation:Fi,blendSrc:Ui,blendDst:Ui}),G=new Ct;G.setAttribute("position",new gi(new Float32Array($n*3),3));let W=new Hn(G,j);W.frustumCulled=!1;let Z=new Xt;Z.add(W);let le={tPos:{value:null},tState:{value:null},grainVolume:{value:0},tMeta:{value:n.meta},colonies:x,crust:{value:.5}},ce=new Yt({glslVersion:Ot,vertexShader:_S,fragmentShader:bS,uniforms:le,depthTest:!1,depthWrite:!1,blending:Wn,blendEquation:Fi,blendSrc:Ui,blendDst:Ui}),Y=new pr;Y.setAttribute("position",new gi(new Float32Array(6),3));let B=new Hn(Y,ce);B.frustumCulled=!1;let re=new Xt;re.add(B);let de={tDensity:{value:null},tMomentum:{value:null},axis:{value:new I},first:{value:0}},se=p(MS,de),te={tPos:{value:null},tVel:{value:null},tField:{value:null},tMomentum:{value:null},viscosity:{value:12},tMeta:{value:n.meta},tRest:{value:n.rest},dt:{value:0},ribbonTransition:{value:new I(0,1,0)},time:{value:0},flowTime:{value:0},offset:{value:new I},turbulence:{value:1.1},scale:{value:1},pressure:{value:8},cohesion:{value:6},bond:{value:60},drag:{value:1.5},dragScale:{value:1},centering:{value:1.5},rayOrigin:{value:new I(0,0,100)},rayDir:{value:new I(0,0,-1)},rayVel:{value:new I},pointerRadius:{value:.25},pointerForce:{value:0},tBond:{value:null},tear:{value:.04},heal:{value:.5},restDensity:{value:1},pulseAmp:{value:0},pulseDir:{value:new I(0,1,0)},pulseFocus:{value:0},pulseRate:{value:0},burstOrigin:{value:new I},burstDir:{value:new I(0,0,-1)},burstCentre:{value:new I},burstStrength:{value:0},burstRadius:{value:.3},tFine:{value:o.texture},finePressure:{value:1.5},fineRest:{value:.35},tState:{value:null},crust:{value:.5},sporeDir:{value:new I(0,1,0)},sporeCone:{value:.98},sporeChance:{value:0},stepId:{value:0},budDir:{value:new I(1,0,0)},budCentre:{value:new I},budNeck:{value:.6},budGrow:{value:0},budPinch:{value:0},budPull:{value:3},budMark:{value:0},budClear:{value:0},recall:{value:12},sorting:{value:.6},colonies:x,centres:{value:[new I,new I,new I]},grabOrigin:{value:new I},grabDir:{value:new I(0,0,-1)},grabRadius:{value:.22},grabMark:{value:0},grabClear:{value:0},grabTarget:{value:new I},grabPull:{value:0},attractPoint:{value:new I},attract:{value:0},fling:{value:0}};le.crust=te.crust;let Pe=p(wS,te),pe=new zi(2,2),Ie=new pr;Ie.index=pe.index;for(let Qe of["position","normal","uv"])Ie.setAttribute(Qe,pe.getAttribute(Qe));Ie.instanceCount=1,Ie.boundingSphere=new qi(new I,Pd*Math.SQRT2);let oe={tPos:{value:null},tVel:{value:null},tMeta:{value:n.meta},tState:{value:null},grainNormals:{value:fm()},portraitMix:{value:0},portraitData:{value:null},portraitSH:{value:null},portraitEye:{value:new I},portraitBasis:{value:new ke},portraitBrush:{value:new Tt(0,0,0,0)},portraitPull:{value:new he},portraitScreen:{value:new he(1,1)},portraitFlight:{value:null},flightEnabled:{value:0},flightTint:{value:new Se},portraitHover:{value:new Tt(0,0,0,0)},wakeMap:{value:null},wakeActive:{value:0},portraitPulses:{value:[new Tt(0,0,0,-1),new Tt(0,0,0,-1)]},portraitOrigin:{value:new I},targetCount:{value:1},fieldCount:{value:1},sporeSize:{value:.011},microscope:{value:0},tLastFrame:{value:null},tLight:{value:y[0].texture},moved:{value:0},shutter:{value:.5},ornament:{value:1},detail:{value:.6},translucency:{value:.5},colonies:x,crust:{value:.5},crustColor:{value:new Se("#f2b10c")},crustColor2:{value:new Se("#e8780a")},coreColor:{value:new Se("#0d0c0b")},prevCrustColor:{value:new Se("#f2b10c")},prevCrustColor2:{value:new Se("#e8780a")},prevCoreColor:{value:new Se("#0d0c0b")},prevCrust:{value:.5},prevSize:{value:.011},prevColonies:{value:1},colonyAge:{value:100},changeAge:{value:100},crustRough:{value:.68},coreRough:{value:.55}},fe=new Tc({uniforms:oe,varyings:{vBand:"float",vPortrait:"vec4",vSpore:"vec4",vQuad:"vec2",vAxis:"vec3",vPix:"float",vColony:"float",vLit:"float",vThrough:"float",vChange:"float",vColonyPrev:"float",vColonyChange:"float"},vertexPars:`
      uniform vec4 portraitBrush; uniform vec2 portraitPull,portraitScreen; uniform float flightEnabled; uniform vec3 flightTint; uniform sampler2D portraitFlight,portraitData,portraitSH; uniform float portraitMix,fieldCount,targetCount; uniform mat3 portraitBasis; uniform vec3 portraitOrigin,portraitEye;
      uniform sampler2D tPos;
      uniform sampler2D tVel;
      uniform sampler2D tMeta;
      uniform sampler2D tState;
      uniform float sporeSize;
      // Per grain: (key light at its lit side, light scattered through the mass to it), from the light pass.
      uniform sampler2D tLight;
      uniform float crust;
      // The look before the last change, and seconds since it.
      uniform float prevCrust;
      uniform float prevSize;
      uniform float prevColonies;
      uniform float colonyAge;
      uniform float changeAge;
      uniform float colonies;
      uniform float microscope;
      uniform float detail;
      uniform float translucency;
      uniform vec2 resolution;
      // Last frame's positions (moved = 0: nothing stepped this frame), and the fraction of the frame the shutter is
      // open (0.5 = 180 degrees).
      uniform sampler2D tLastFrame;
      uniform float moved;
      uniform float shutter;
      uniform float motionPass;
      float sporeHash(float n) { return fract(sin(n * 78.233) * 43758.5453); }
    `,vertex:`
      vec3 displace(vec3 p, inout vec3 n) {
        ivec2 c = ivec2(gl_InstanceID % ${Kt}, gl_InstanceID / ${Kt});
        vec4 d = texelFetch(tPos, c, 0);
        vec4 meta = texelFetch(tMeta, c, 0);
        float h = sporeHash(float(gl_InstanceID) * 0.618);
        // A new colony's look reaches each spore on its own schedule: a start shared loosely by its clump, its own
        // offset and its own pace, so the change spreads through the mass in patches instead of all at once.
        float delay = 0.8 * fract(sin(mod(meta.x, 911.0) * 0.731 + 0.4) * 43758.5453) + 0.9 * fract(h * 13.7 + 0.3);
        float change = smoothstep(delay, delay + 0.5 + 0.9 * fract(h * 7.9 + 0.6), changeAge);
        float th = mix(1.05, -0.05, mix(prevCrust, crust, change));
        // A spore's class (dark or crust) is its own and never changes: its patch, shifted by its colony (as in the
        // simulation's baseDye). Colours mix by grains moving among each other; the mixed dye only tints the crust.
        float colony = min(floor(fract(sin(mod(meta.x, 977.0) * 0.1271 + 1.7) * 43758.5453) * colonies), colonies - 1.0);
        float base = meta.z;
        float yellow = smoothstep(-0.08, 0.08, base - th);
        float share = texelFetch(tState, c, 0).w;
        // Crust grains a little larger than the dark ones under them; every spore its own size.
        float scl = texelFetch(tState, c, 0).y;
        float s = mix(prevSize, sporeSize, change) * (0.7 + 0.6 * h) * mix(0.95, 1.05, yellow) * scl;
        // Previous pose: last frame's for the velocity that reprojects AO/GI; for motion blur, the last move scaled by
        // the shutter and capped near a grain's length so fast grains soften instead of drawing hairs (halved: the
        // blur smears from -v to +v).
        if (pipelinePrevPose) {
          vec3 m = texelFetch(tLastFrame, c, 0).xyz - d.xyz;
          if (motionPass > 0.5) {
            m *= clamp(shutter, 0.0, 1.0);
            d.xyz += m * min(1.0, 2.0 * s / max(length(m), 1e-6)) * 0.5;
          } else d.xyz += m * moved;
        }
        if (!pipelinePrevPose) {
          float shallowness = texelFetch(tVel, c, 0).w;
          // Crust shade: the spore's own, deepened where it sits among dark grains.
          vSpore = vec4(yellow, clamp(0.6 * meta.w + 0.8 * (1.0 - share) - 0.15, 0.0, 1.0), h, shallowness);
          vQuad = p.xy; vBand = smoothstep(-1.2,1.0, .85*d.x-.65*d.y+.36*sin(3.2*d.z+1.2*d.y));
        }
        // Spores are a little oval, each along its own axis (seen in the view plane, which is enough at this size); more
        // so under the microscope.
        
        float phi = 6.2831853 * fract(h * 7.31 + meta.w);
        float z = 2.0 * fract(h * 19.17) - 1.0;
        vec3 axis = vec3(sqrt(max(0.0, 1.0-z*z))*vec2(cos(phi),sin(phi)), z);
        mat3 toObject = transpose(mat3(modelMatrix));
        vec3 right = toObject * vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = toObject * vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 back = toObject * vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        vec2 projected = vec2(dot(axis,right), dot(axis,up));
        float axis2 = dot(projected,projected);
        vec2 ax = axis2 > 1e-6 ? projected * inversesqrt(axis2) : vec2(1,0);
        float aspect = 1.5 + 1.4*h;
        float elong = sqrt(1.0 + (aspect*aspect-1.0)*axis2);
        vec2 qs = 1.65*(p.xy + (elong-1.0)*ax*dot(p.xy,ax));
        // Geometric normal bulged like the sphere: PipelineMaterial gates the key by step(dot(N, L)) on it.
        n = normalize(right * p.x + up * p.y + back * 0.5);
        vec3 centre = d.xyz;
        vec4 viewPos = viewMatrix * modelMatrix * vec4(d.xyz, 1.0);
        float pix = s * projectionMatrix[1][1] * resolution.y * 0.5 / max(-viewPos.z, 1e-3);
      #ifndef PIPELINE_SHADOW
        // Seen by the camera, the quad sits on the sphere's front, so neighbours overlap in the right order and the
        // shadow lookup lands near the surface. The light's view keeps it through the centre, so each grain shadows
        // its own far side only.
        
      #endif
        if (!pipelinePrevPose) {
          vAxis = vec3(ax, elong);
          vColony = colonies < 1.5 ? -1.0 : colony;
          // Its colony under the count before the last change, for its colour to change from.
          float colonyPrev = min(floor(fract(sin(mod(meta.x, 977.0) * 0.1271 + 1.7) * 43758.5453) * prevColonies), prevColonies - 1.0);
          vColonyPrev = prevColonies < 1.5 ? -1.0 : colonyPrev;
          vColonyChange = smoothstep(delay, delay + 0.5 + 0.9 * fract(h * 7.9 + 0.6), colonyAge);
        #ifndef PIPELINE_SHADOW
          vec2 light = texelFetch(tLight, c, 0).rg;
          vLit = light.r;
          vThrough = light.g;
        #endif
          // The grain's radius in pixels, to fade out surface detail it is too small to show.
          vPix = pix;
          vChange = change;
        }
        
        vec3 fieldOffset=(right*qs.x + up*qs.y)*s;
        if(!pipelinePrevPose)vPortrait=vec4(0.,0.,0.,1.);
        if(portraitMix<=0.)return centre+fieldOffset;
        #ifdef FULL_PORTRAIT
        int idx=portraitID*4;
        #else
        int idx=min(int(targetCount)-1,int((float(gl_InstanceID)+.5)*targetCount/fieldCount))*4;
        #endif
        ivec2 uv=ivec2(idx%1024,idx/1024);
        vec4 centerLabel=texelFetch(portraitData,uv,0);
        
        vec3 aligned=centerLabel.xyz;
        mat3 J=mat3(1.);
        #ifdef FULL_PORTRAIT
          vec3 observe=normalize(portraitEye);
          float turn=fract((frontYaw-atan(observe.x,observe.z))/6.28318530718);
          transport(aligned,J,turn);
        #endif
        vec3 pos=portraitOrigin+portraitBasis*aligned;
        
        vec3 sig=texelFetch(portraitData,uv+ivec2(1,0),0).xyz;
        #ifdef FULL_PORTRAIT
          if(useSurface){
            int texel=portraitID/4;
            float widthCode=texelFetch(surfaceSupport,ivec2(texel%1024,texel/1024),0)[portraitID%4];
            sig*=exp((widthCode*255.-100.)/144.);
          }
        #endif
        float air=0.;
        float drift=0.;
        vec3 trail=vec3(0.);
        if(flightEnabled>.5){
          int id=idx/4;
          vec4 flight=texelFetch(portraitFlight,ivec2(id%1024,id/1024),0);
          pos+=flight.xyz;
          drift=flight.w;
          trail=flight.xyz;
          air=smoothstep(.018,.30,abs(drift));
        }
        vec4 q=texelFetch(portraitData,uv+ivec2(2,0),0);
        if(!pipelinePrevPose){
          vPortrait=texelFetch(portraitData,uv+ivec2(3,0),0);
          #ifdef FULL_PORTRAIT
          
          if(useVisibility){
            vec3 look=normalize(portraitEye);
            float knot=turn*16.;
            int a=int(floor(knot))%16,b=(a+1)%16;
            float ca=texelFetch(visibilityTable,uv+ivec2(a/4,0),0)[a%4];
            float cb=texelFetch(visibilityTable,uv+ivec2(b/4,0),0)[b%4];
            float delta=(mix(ca,cb,fract(knot))*255.-128.)/16.;
            // Fade towards the canonical solution outside captured elevations.
            float gain=exp(delta*(1.-smoothstep(.20,.64,abs(look.y))));
            float opacity=clamp(vPortrait.a,.0001,.9999);
            vPortrait.a=opacity*gain/(1.-opacity+opacity*gain);
          }
          if(useRadiance){
            float k=turn*32.;
            int a=int(floor(k))%32,b=(a+1)%32;
            ivec2 base=ivec2(uv.x*2,uv.y);
            float left=texelFetch(radianceTable,base+ivec2(a/4,0),0)[a%4];
            float right=texelFetch(radianceTable,base+ivec2(b/4,0),0)[b%4];
            vPortrait.rgb+=vec3((mix(left,right,fract(k))*255.-128.)/160.);
          }
          int label=centerLabel.w<0.?portraitID:int(centerLabel.w);
          ivec2 shUV=ivec2((label%64)*8,label/64);
          vec3 dir=normalize(aligned-portraitEye);
          float x=dir.x,y=dir.y,z=dir.z;
          float basis[8]=float[8](-.48860251*y,.48860251*z,-.48860251*x,1.09254843*x*y,
            -1.09254843*y*z,.315391565*(2.*z*z-x*x-y*y),-1.09254843*x*z,.546274215*(x*x-y*y));
          for(int j=0;j<8;j++)vPortrait.rgb+=texelFetch(portraitSH,shUV+ivec2(j,0),0).rgb*basis[j];
          #else
          vPortrait.rgb=pow(max(vPortrait.rgb,vec3(0.)),vec3(2.2));
          #endif
        }
        mat3 rotation=mat3(
          1.-2.*(q.y*q.y+q.z*q.z),2.*(q.x*q.y+q.w*q.z),2.*(q.x*q.z-q.w*q.y),
          2.*(q.x*q.y-q.w*q.z),1.-2.*(q.x*q.x+q.z*q.z),2.*(q.y*q.z+q.w*q.x),
          2.*(q.x*q.z+q.w*q.y),2.*(q.y*q.z-q.w*q.x),1.-2.*(q.x*q.x+q.y*q.y));
        mat3 axes=portraitBasis*J*rotation;
        vec4 eye=viewMatrix*modelMatrix*vec4(pos,1.);
        vec2 slope=eye.xy/max(.001,-eye.z);
        vec3 rx=((right+back*slope.x)*axes)*sig;
        vec3 ry=((up+back*slope.y)*axes)*sig;
        float pixel=max(.0001,-eye.z/(projectionMatrix[1][1]*resolution.y*.5));
        float vx=dot(rx,rx),xy=dot(rx,ry),vy=dot(ry,ry);
        float xx=vx+.10*pixel*pixel,yy=vy+.10*pixel*pixel;
        if(!pipelinePrevPose)vPortrait.a*=sqrt(clamp((vx*vy-xy*xy)/max(1e-24,xx*yy-xy*xy),0.,1.));
        float a=sqrt(xx), b=xy/a, c0=sqrt(max(1e-12,yy-b*b));
        float footprint=sqrt(8.);
        vec3 targetOffset=footprint*(right*a*p.x+up*(b*p.x+c0*p.y));
        vec3 drawn=mix(centre,pos,portraitMix);
        #ifdef FULL_PORTRAIT
          // Keep the original projected ellipse at each front, then contract it
          // to a luminous grain. Camera-plane lift preserves sorted eye depth.
          float warm=0., cool=0.;
          float dust=0., rise=0.;
          // Project motion onto the camera plane on compact GPUs. The depth
          // of each actual Gaussian is invariant, including during the return.
          if(wakeActive>.5){
            vec2 ndc=slope*vec2(projectionMatrix[0][0],projectionMatrix[1][1])-projectionMatrix[2].xy;
            vec4 wake=textureLod(wakeMap,.5+.5*ndc,0.);
            if(wake.w>.002 && all(lessThan(abs(ndc),vec2(1.)))){
              uint hash=uint(portraitID)*2654435761u;
              hash=(hash^(hash>>16u))*2246822519u;
              vec3 jitter=vec3(hash&255u,(hash>>8u)&255u,(hash>>16u)&255u)/255.;
              float age=portraitHover.w-wake.x-.10*jitter.y;
              if(jitter.x<.34 && age>0. && age<1.85){
                float rate=3.75+1.6*jitter.z;
                float phase=(jitter.y-.5)*(1.45+age*6.);
                float spread=age*exp(-rate*age)*wake.w*(1.-smoothstep(1.5,1.85,age));
                vec2 dir=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*wake.yz;
                vec2 shift=spread*(dir*(.54+.40*jitter.z)+vec2(0.,.44));
                vec2 offset=shift*2.*(-eye.z)/(portraitScreen*vec2(projectionMatrix[0][0],projectionMatrix[1][1]));
                trail=right*offset.x+up*offset.y;
                drawn+=trail;
                drift=length(shift)*9.*(age*rate<1.?1.:-1.);
                air=smoothstep(.01,.24,abs(drift));
              }
            }
          }
          // A soft highlight follows the pointer even when it pauses. It
          // illuminates the surface only, with no screen-space cursor sprite.
          if(portraitHover.z>.001){
            vec2 delta=(slope*vec2(projectionMatrix[0][0],projectionMatrix[1][1])-projectionMatrix[2].xy-portraitHover.xy)*portraitScreen;
            float dist=dot(delta,delta);
            if(dist<.037){
              float falloff=1.-dist/.037;
              float sheen=falloff*falloff*portraitHover.z*smoothstep(.88,1.,portraitMix);
              float glint=pow(abs(dot(normalize(rx+vec3(.000001)),normalize(ry+vec3(.000001)))),4.);
              vec3 opal=mix(vec3(1.,.52,.77),vec3(1.,.86,.56),smoothstep(-.10,.10,delta.x));
              vPortrait.rgb+=sheen*(.065+.23*glint)*opal*(1.-.6*vPortrait.rgb);
            }
          }
          if(portraitPulses[0].w>=0. || portraitPulses[1].w>=0. || drift!=0.){
            uint seed=uint(portraitID)*2654435761u;
            seed=(seed^(seed>>16u))*2246822519u;
            vec3 rand3=vec3(seed&1023u,(seed>>10u)&1023u,(seed>>20u)&1023u)/1023.;
            for(int n=0;n<2;n++){
              vec4 pulse=portraitPulses[n];
              if(pulse.w<0.)continue;
              float d=length(centerLabel.xyz-pulse.xyz);
              float travel=min(2.1,d*(.48+.16*d))+.095*rand3.x;
              float front=pulse.w-travel;
              float home=pulse.w-1.9-.87*travel;
              float scattered=smoothstep(.09,.35,front)*(1.-smoothstep(-.25,.11,home));
              float edge=smoothstep(0.,.076,front)*(1.-smoothstep(.09,.23,front));
              warm=max(warm,edge);
              cool=max(cool,smoothstep(-.10,.045,home)*(1.-smoothstep(.065,.22,home)));

            }
            float light=.18*max(warm,cool)*smoothstep(.78,.99,portraitMix);
            vec3 ember=mix(vec3(1.,.24,.5),vec3(1.,.86,.53),rand3.y);
            vec3 crystal=mix(vec3(.82,.50,1.),vec3(1.,.91,.97),rand3.z);
            vec3 rim=mix(ember,crystal,cool/max(warm+cool,.001));
            vPortrait.rgb=mix(vPortrait.rgb,rim,light);
            vReveal=vec3(0.);
          }else vReveal=vec3(0.);
// Signed time. The old SOG owns [0, .5), the new one [-.5, 0].
// Both render the same 3D path and tangent through the middle of the flight.
if (handoff != 0.) {
  float distanceFromHome=2.*abs(handoff);
  float phase=handoff>0. ? handoff : 1.+handoff;
  uint key=uint(portraitID)+1u;
  key=(key^(key>>16u))*2246822519u;
  key=(key^(key>>13u))*3266489917u;
  key^=key>>16u;
  vec3 seed=vec3(key&1023u,(key>>10u)&1023u,(key>>20u)&1023u)/1023.;

  // The eyes leave last on departure and reappear first on arrival. Fully
  // contract the local ellipse before moving it, so no skin patch is dragged.
  vec2 screenPos=slope*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  float sweep=clamp(.48+.44*screenPos.y-.31*screenPos.x,0.,1.);
  float delay=.40*sweep+.12*seed.x;
  float bead=smoothstep(delay,delay+.125,distanceFromHome);
  float fly=smoothstep(delay+.125,.955,distanceFromHome);

  // The waypoints move around a twisting column. Express them in the camera
  // frame so switching to a newly calibrated view cannot flip the trajectory.
  float height=seed.y*2.-1.;
  float theta=6.2831853*seed.x+3.8*height+phase*4.8;
  float radius=(.13+.53*seed.z)*sqrt(1.-.64*height*height);
  float twist=height*4.1-4.5*phase;
  vec3 path=vec3(.23*sin(twist)+radius*cos(theta),
                 .81*height+.14*sin(theta+twist)+.20*(phase-.5),
                 .90*radius*sin(theta));
  mat4 objectToEye=viewMatrix*modelMatrix;
  float extent=4.75/max(projectionMatrix[0][0],projectionMatrix[1][1]);
  // A full-length crop changes both lens scale and principal point. Define
  // the common trajectory in screen coordinates and unproject at its depth.
  // Neither the camera reset nor a different subject scale can move the
  // column across the screen at the exact frame of the handoff.
  vec2 lens=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  float aspectRatio=lens.y/lens.x;
  vec2 centre=aspectRatio<=.95 ? vec2(.232,.35) : vec2(.28,-.096);
  vec2 ndcPath=centre+path.xy*lens/max(lens.x,lens.y)/(1.-.22*path.z);
  float waypointDepth=4.75*(1.-.22*path.z);
  vec3 eyePoint=vec3((ndcPath+projectionMatrix[2].xy)*waypointDepth/lens,-waypointDepth);
  vec3 waypoint=frame*(eyePoint-objectToEye[3].xyz);
  drawn=mix(drawn,waypoint,fly);
  float arc=4.*fly*(1.-fly);
  drawn+=extent*arc*(right*.18*cos(theta)+up*(.08+.16*seed.z)+back*.23*sin(theta));

  float bright=smoothstep(.82,1.,fract(37.51*seed.z+23.04*seed.y));
  float depth=max(.01,-(objectToEye*vec4(drawn,1.)).z);
  float px=2.*depth/(projectionMatrix[1][1]*resolution.y);
  float size=(.34+.62*seed.z+3.08*bright)*clamp(min(resolution.x,resolution.y)/860.,.65,1.65);
  targetOffset=mix(targetOffset,(right*p.x+up*p.y)*px*size,bead);
  vec3 pearl=mix(vec3(.69,.16,.30),vec3(1.,.76,.54),seed.y);
  pearl=mix(pearl,vec3(1.,.99,.92),bright*smoothstep(.18,.82,seed.z));
  vPortrait=mix(vPortrait,vec4(pearl,.33+.46*seed.z+.14*bright),bead);
  // Only waypoints present on both sides cross the midpoint. The remaining
  // light fades along the arc, well after contraction into a grain.
  float extra=step(sharedGrains,float(portraitID));
  vPortrait.a*=1.-extra*smoothstep(.71,.95,distanceFromHome);
  vReveal=mix(vReveal,vec3(0.,1.,0.),bead);
}

        #endif
        #ifndef PIPELINE_SHADOW
        if(portraitBrush.z>0.){
          vec4 clip=projectionMatrix*viewMatrix*modelMatrix*vec4(drawn,1.);
          vec2 delta=.5*(clip.xy/max(clip.w,1e-5)-portraitBrush.xy)*portraitScreen/portraitBrush.z;
          float r2=dot(delta,delta);
          float weight=exp(-2.*r2)*(1.-smoothstep(.5,1.,r2))*portraitMix;
          vec2 ndc=2.*(portraitPull+delta*portraitBrush.w)*weight/portraitScreen;
          // Displace parallel to the image plane: projected depth and sorted order are preserved.
          drawn+=clip.w*(right*ndc.x/projectionMatrix[0][0]+up*ndc.y/projectionMatrix[1][1]);
        }
        #endif
        return drawn+mix(fieldOffset,targetOffset,portraitMix);
    
      }
    `,fragmentPars:`
      uniform sampler2D grainNormals; uniform float portraitMix; uniform vec3 crustColor;
      uniform vec3 crustColor2;
      uniform vec3 coreColor;
      uniform vec3 prevCrustColor;
      uniform vec3 prevCrustColor2;
      uniform vec3 prevCoreColor;
      uniform float crustRough;
      uniform float coreRough;
      uniform float microscope;
      uniform float ornament;
      uniform float detail;
      uniform float translucency;
      // A crust grain's colour by its colony (-1: one colony, shading between the palette's two crust colours).
      vec3 colonyCrust(float colony, vec3 c1, vec3 c2, float shade) {
        if (colony < -0.5) return mix(c1, c2, shade);
        // The third colony: halfway between the two crust colours, pushed more saturated (never toward white).
        vec3 mid = mix(c1, c2, 0.5);
        vec3 own = colony < 0.5 ? c1 : colony < 1.5 ? c2 : mix(vec3(dot(mid, vec3(0.2126, 0.7152, 0.0722))), mid, 1.5);
        return mix(own, own * 0.6, shade);
      }
      vec3 sporeHash33(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.xxy + p.yxx) * p.zyx);
      }
      // Cellular distances (F1, F2) over the grain's surface: ridges along cell borders make a reticulate net, small
      // domes at cell centres make spines.
      vec2 sporeCells(vec3 p) {
        vec3 i = floor(p);
        vec3 f = p - i;
        float f1 = 9.0, f2 = 9.0;
        for (int z = -1; z <= 1; z++)
        for (int y = -1; y <= 1; y++)
        for (int x = -1; x <= 1; x++) {
          vec3 o = vec3(x, y, z);
          vec3 r = o + sporeHash33(i + o) - f;
          float d = dot(r, r);
          if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
        }
        return sqrt(vec2(f1, f2));
      }
    `,surface:`
      void surface(inout Surface s) {
        float r2 = dot(vQuad, vQuad);
        
        float opacity = exp(-4.5*r2)*mix(1.,vPortrait.a,portraitMix)*(1.-smoothstep(.70,1.,portraitMix));
        float noise = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy),
          vec2(0.06711056,0.00583715)) + vSpore.z));
        if (r2 > 1.0 || opacity < noise) discard;
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 back = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        // The sphere's normal, squashed along the grain's long axis (an ellipsoid).
        vec2 ax = vAxis.xy;
        vec2 perp = vec2(-ax.y, ax.x);
        vec2 n2 = ax * (dot(vQuad, ax) / vAxis.z) + perp * dot(vQuad, perp);
        float nz = sqrt(1.0 - r2);
        s.normal = normalize(right * n2.x + up * n2.y + back * nz);
        
        vec4 grain=texture(grainNormals,vQuad*.5+.5);
        vec2 slopeMap=grain.xy*2.-1.;
        s.normal=normalize(s.normal+.38*(right*slopeMap.x+up*slopeMap.y));
        float c=vSpore.x;
        // The grain's surface ornament (a net on crust grains, spines on the dark ones, and a furrow along the crust
        // grain's length), as a bump where the grain is big enough to show it; strongest under the microscope.
        float relief = 0.0;
        float furrow = 0.0;
        float bump = 0.0;
        // Only where a grain is big enough on screen to show it (it's the costliest part of the shading).
        if (bump > 0.02) {
          float a = 6.2831853 * vSpore.z;
          vec3 local = vec3(n2.x * cos(a) - n2.y * sin(a), n2.x * sin(a) + n2.y * cos(a), nz);
          vec2 cells = sporeCells(local * 3.2 + vSpore.zyx * 17.0);
          float net = 1.0 - smoothstep(0.02, 0.12, cells.y - cells.x);
          float spines = 1.0 - smoothstep(0.0, 0.22, cells.x);
          relief = vSpore.y > 0.5 ? net : spines;
          furrow = c * (1.0 - smoothstep(0.03, 0.14, abs(dot(n2, perp)))) * smoothstep(0.0, 0.3, nz);
          float h = relief - 1.5 * furrow;
          vec2 dh = vec2(dFdx(h), dFdy(h));
          s.normal = normalize(s.normal - (right * dh.x + up * dh.y) * 0.5 * bump);
        }
        // Crust grains range from the light colour to the deep one.
        // One colony: its crust shades between the palette's two crust colours. Several: each colony's crust is its own
        // colour (main, deep, pale), shading toward a deeper version of it; the dark grains are the same in all.
        vec3 cCrust = mix(prevCrustColor, crustColor, vChange);
        vec3 cCrust2 = mix(prevCrustColor2, crustColor2, vChange);
        vec3 cCore = mix(prevCoreColor, coreColor, vChange);
        float shade = vSpore.y * vSpore.y;
        vec3 crustAlbedo = mix(colonyCrust(vColonyPrev, cCrust, cCrust2, shade), colonyCrust(vColony, cCrust, cCrust2, shade), vColonyChange);
        // The shade variation leans a little more saturated as it deepens.
        crustAlbedo=mix(crustAlbedo,cCrust2,.76*vBand); float luma = dot(crustAlbedo, vec3(0.2126, 0.7152, 0.0722));
        crustAlbedo = max(mix(vec3(luma), crustAlbedo, 1.0 + 0.35 * shade), 0.0);
        s.albedo = mix(cCore * (0.7 + 0.6 * vSpore.y), crustAlbedo, c);
        s.roughness = clamp(mix(coreRough, crustRough, c)+.32*(grain.a-.65),.12,1.);
        s.specular = mix(0.35, 0.6, c);
        // Ambient occlusion from depth in the mass: grains under others see little of the surroundings.
        s.occlusion = mix(0.3, 1.0, vSpore.w);
        // Grains are packed: toward a grain's edge (seen edge-on) its reflection and skylight come from its neighbours,
        // not the bright surroundings, so the edge is occluded. Without this every small sphere gets a bright Fresnel
        // ring and the dark grains look outlined in white.
        s.occlusion *= mix(0.15, 1.0, smoothstep(0.05, 0.6, dot(s.normal, back)));
        s.occlusion *= 1.0 - 0.5 * furrow * bump;
        // Translucency, mostly in the waxy crust grains: the key comes through grains lit from behind (the material's
        // transmission), wraps a little past each grain's terminator, and scatters on through the mass (vThrough),
        // glowing deep and saturated, most when the view looks toward the light.
        float tr = translucency * mix(0.15, 1.0, c);
        s.transmission = vec3(0.7 * tr);
      #if !defined(PIPELINE_SHADOW) && !defined(PIPELINE_PREPASS)
        float ndl = dot(s.normal, lightDirection);
        float wrap = max((ndl + 0.5) / 1.5, 0.0) - max(ndl, 0.0);
        float rim = 1.0 - max(dot(s.normal, back), 0.0);
        // Light scattered on through the mass: some in every direction, much more looking toward the light.
        float forward = pow(max(dot(-back, lightDirection), 0.0), 2.0) * (0.5 + 0.5 * rim);
        vec3 deep = s.albedo * s.albedo * 2.2;
        s.emissive += lightColor * tr * deep * (0.5 * wrap * vLit + vThrough * (0.08 * (1.0 - 0.85 * vLit) + 2.5 * forward)) / 3.14159;
      #endif
      #ifndef PIPELINE_SHADOW
        s.shadow = vLit;
      #endif
        // Electron microscope: grey, matte, and bright where the beam grazes (edges and ridges give off the most
        // electrons), so form reads from edges rather than from the light.
        if (microscope > 0.0) {
          float m = microscope;
          float edge = pow(1.0 - max(dot(s.normal, back), 0.0), 2.0);
          s.albedo = mix(s.albedo, vec3(mix(0.12, 0.18, c)), m);
          s.roughness = mix(s.roughness, 0.9, m);
          s.specular = mix(s.specular, 0.3, m);
          s.emissive = mix(s.emissive, vec3(0.45 * edge + 0.12 * relief * bump), m);
        }
        s.albedo*=1.-portraitMix;
        s.specular*=1.-portraitMix;
        s.transmission*=1.-portraitMix;
        s.emissive=mix(s.emissive,vPortrait.rgb,portraitMix);
      }
    `}),Oe=new mt(Ie,fe);Oe.frustumCulled=!1;let Le=!1;function Ze(){for(let Qe of s)Qe.scissorTest=!1,f(V,Qe);Le=!0}let He=(Qe,We,U)=>{k.uniforms.tSource.value=Qe,We.scissor.set(0,0,Kt,U),We.scissorTest=!0,f(k,We)};function ot(Qe,We){if(!Le)return;let U=Math.min(Kt,Math.ceil(Ie.instanceCount/Kt)),vt=i.getRenderTarget();U>E&&(He(s[l].textures[0],m,U),E=U),U>T&&(w=!0),T=U,(We||w)&&(D.uniforms.tA.value=m.texture,D.uniforms.tB.value=s[l].textures[0],D.uniforms.alpha.value=Math.min(1,Math.max(0,Qe)),S=1-S,b[S].scissor.set(0,0,Kt,U),b[S].scissorTest=!0,f(D,b[S]),w&&He(b[S].texture,b[1-S],U),w=!1),i.setRenderTarget(vt),oe.moved.value=We?1:0,oe.tPos.value=b[S].texture,oe.tLastFrame.value=b[1-S].texture}function _t(){if(!Le)return;let Qe=N.uniforms;Oe.updateMatrixWorld(),Qe.tPos.value=oe.tPos.value,Qe.tPrev.value=y[R].texture,Qe.colonyMatrix.value=Oe.matrixWorld,Qe.radius.value=oe.sporeSize.value,Qe.translucency.value=oe.translucency.value;let We=Math.min(Kt,Math.ceil(Ie.instanceCount/Kt));Qe.blend.value=P||We>A||!L.shadowMap.value?1:.35,P=!1,A=We,R=1-R;let U=y[R];U.scissor.set(0,0,Kt,We),U.scissorTest=!0;let vt=i.getRenderTarget();f(N,U),i.setRenderTarget(vt),oe.tLight.value=U.texture}function qt(Qe,We,U,vt=hS){let xt=oe.sporeSize.value,tt=i.getRenderTarget(),ue=i.autoClear;i.autoClear=!1,Le||Ze();let De=Ie.instanceCount,Ee=Math.min(Kt,Math.ceil(De/Kt));if(Qe>0){He(s[l].textures[0],m,Ee),E=Ee;let C=Math.min(Qe,1/30)/vt;te.dragScale.value=vt===1?uS:1,te.dt.value=C,te.time.value=We,te.flowTime.value=U;for(let _=0;_<vt;_++)te.tPos.value=s[l].textures[0],te.tVel.value=s[l].textures[1],te.tBond.value=s[l].textures[2],te.tState.value=s[l].textures[3],te.stepId.value=(te.stepId.value+1)%4096,l=1-l,s[l].scissor.set(0,0,Kt,Ee),s[l].scissorTest=!0,f(Pe,s[l]),te.burstStrength.value=0,te.budMark.value=0,te.sporeChance.value=0,te.grabMark.value=0,te.grabClear.value=0,te.fling.value=0,te.budClear.value=0}i.setRenderTarget(tt),i.autoClear=ue,oe.tVel.value=s[l].textures[1],oe.tState.value=s[l].textures[3]}return{mesh:Oe,material:fe,uniforms:oe,simUniforms:te,step:qt,interpolate:ot,updateLight:_t,reset:()=>Le=!1,get displayedTarget(){return b[S]},get simTarget(){return s[l]},fields:a,splatTarget:r,lastFrame:v,fine:o,set count(Qe){Ie.instanceCount=Math.max(1,Math.min($n,Math.round(Qe)))},get count(){return Ie.instanceCount}}}Bt();var ES=3e4,zg=4,AS=1400,Bg=7,Gg=`
uniform highp sampler2DShadow shadowMapCmp;
uniform mat4 shadowMatrix;
uniform float shadowEnabled;
// 1 lit, 0 in the key light's shadow. Past the map's far plane (downstream of everything) depth clamps to it, so shadow
// volumes run on to infinity; outside the map nothing casts.
float keyLight(vec3 p) {
  if (shadowEnabled < 0.5) return 1.0;
  vec4 sc = shadowMatrix * vec4(p, 1.0);
  vec3 c = sc.xyz / sc.w * 0.5 + 0.5;
  if (c.z < 0.0 || any(lessThan(c.xy, vec2(0.0))) || any(greaterThan(c.xy, vec2(1.0)))) return 1.0;
  return texture(shadowMapCmp, vec3(c.xy, min(c.z, 1.0) - 0.002));
}
`,Hg=`
uniform vec3 beamCentre;
float beamWeight(vec3 q, vec3 L, float radius) {
  float along = dot(q, L);
  vec3 across = q - along * L;
  float d2 = dot(across, across) / (radius * radius);
  vec3 e1 = normalize(cross(L, abs(L.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 e2 = cross(L, e1);
  float u = dot(across, e1), v = dot(across, e2);
  float streaks = 0.75 + 0.25 * sin(u * 3.7 + 1.3) * sin(v * 2.9 + 0.4) + 0.12 * sin(u * 9.1 + v * 4.3);
  // Brighter toward the source (upstream), dimming as it travels on past the colony.
  return exp(-d2 * 1.6) * (0.08 + 0.92 * smoothstep(-3.5, 3.0, along)) * streaks;
}
`,CS=`
precision highp float;
uniform sampler2D tDepth;
uniform mat4 projectionInverse;
uniform mat4 cameraWorld;
uniform vec3 cameraPos;
uniform vec3 lightDir;
uniform vec3 centre;
uniform float beamRadius;
uniform float beam;
uniform float haze;
uniform int steps;
${Gg}
${Hg}
in vec2 vUv;
out vec4 outColor;

vec3 worldAt(vec2 uv, float depth) {
  vec4 v = projectionInverse * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  return (cameraWorld * vec4(v.xyz / v.w, 1.0)).xyz;
}

void main() {
  float depth = texture(tDepth, vUv).r;
  vec3 far = worldAt(vUv, min(depth, 0.9999));
  vec3 rd = normalize(far - cameraPos);
  float sceneDist = distance(far, cameraPos);
  // Through the air round the colony: from the camera (or 9 short of the colony) to the surface, or 9 past it.
  float tc = dot(centre - cameraPos, rd);
  float t0 = max(0.0, tc - 9.0);
  float t1 = min(sceneDist, max(tc, 0.0) + 9.0);
  float dt = max(t1 - t0, 0.0) / float(steps);
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec2 lit = vec2(0.0);
  for (int i = 0; i < 64; i++) {
    if (i >= steps) break;
    vec3 p = cameraPos + rd * (t0 + (float(i) + jitter) * dt);
    vec3 q = p - centre;
    // Haze thins out away from the colony, so the far backdrop stays dark.
    vec2 density = vec2(beam * beamWeight(p - beamCentre, lightDir, beamRadius), haze * exp(-dot(q, q) / 30.0));
    if (density.x + density.y > 0.002) lit += density * keyLight(p);
  }
  lit *= dt;
  // Forward scattering: much brighter looking toward the light (god rays); the thin haze less so, so looking into the
  // light doesn't wash the view.
  float g = 0.75;
  float mu = dot(rd, lightDir);
  float hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) / (4.0 * 3.14159);
  outColor = vec4(lit.x * (0.08 + 0.45 * hg) + lit.y * (0.08 + 0.12 * hg), min(sceneDist, 100.0), 0.0, 1.0);
}
`,RS=`
precision highp float;
uniform sampler2D tDepth;
uniform vec2 sunUv;
uniform float aspect;
in vec2 vUv;
out vec4 outColor;
float source(vec2 uv) {
  if (texture(tDepth, uv).r < 0.9999) return 0.0;
  vec2 d = (uv - sunUv) * vec2(aspect, 1.0);
  return exp(-dot(d, d) * 3.0);
}
void main() {
  const int N = 40;
  vec2 delta = (sunUv - vUv) * 0.85 / float(N);
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec2 uv = vUv + delta * jitter;
  float sum = 0.0, decay = 1.0;
  for (int i = 0; i < N; i++) {
    sum += source(clamp(uv, 0.0, 1.0)) * decay;
    decay *= 0.96;
    uv += delta;
  }
  outColor = vec4(sum / float(N), 0.0, 0.0, 1.0);
}
`,PS=`
precision highp float;
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tScatter;
uniform mat4 projectionInverse;
uniform mat4 cameraWorld;
uniform vec3 cameraPos;
uniform vec3 lightDir;
uniform vec3 beamColor;
uniform float sun;
uniform sampler2D tRays;
uniform float rays;
in vec2 vUv;
out vec4 outColor;

vec3 worldAt(vec2 uv, float depth) {
  vec4 v = projectionInverse * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  return (cameraWorld * vec4(v.xyz / v.w, 1.0)).xyz;
}

void main() {
  vec4 c = texture(tColor, vUv);
  float depth = texture(tDepth, vUv).r;
  vec3 far = worldAt(vUv, min(depth, 0.9999));
  float d = min(distance(far, cameraPos), 100.0);
  vec2 size = vec2(textureSize(tScatter, 0));
  vec2 st = vUv * size - 0.5;
  vec2 base = floor(vUv * size);
  float sum = 0.0, wsum = 0.0;
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(x, y);
      vec2 r = st - base - o;
      vec2 s = texelFetch(tScatter, ivec2(clamp(base + o, vec2(0.0), size - 1.0)), 0).rg;
      float w = exp(-dot(r, r) * 0.9) * exp(-abs(s.g - d) / (0.02 * d + 0.01));
      sum += s.r * w;
      wsum += w;
    }
  float scatter = wsum > 1e-5 ? sum / wsum : texture(tScatter, vUv).r;
  // The light itself, low in the haze, where the view reaches the backdrop near it.
  vec3 rd = normalize(far - cameraPos);
  float glow = depth >= 0.9999 ? sun * (pow(max(dot(rd, lightDir), 0.0), 80.0) * 1.2 + pow(max(dot(rd, lightDir), 0.0), 8.0) * 0.04) : 0.0;

      // A continuous world-space horizon, visible through gaps in the mesh.
      if(depth>=.99999){
        float az=atan(rd.z,rd.x);
        float h=rd.y+.17*cos(2.*az)+.09*sin(5.*az+.6);
        float veil=exp(-9.*abs(h+.17));
        float filament=exp(-50.*abs(h+.19+.018*sin(8.*az)));
        float bank=exp(-5.*abs(h-.16-.12*cos(3.*az)));
        c.rgb+=beamColor*(.072*veil+.040*filament+.035*bank);
      }
      outColor = vec4(c.rgb + beamColor * (scatter + glow + rays * texture(tRays, vUv).r), c.a);
}
`,IS=`
precision highp float;
in vec4 seed;
uniform mat4 viewProjection;
uniform vec3 cameraPos;
uniform vec3 lightDir;
uniform vec3 centre;
uniform float beamRadius;
uniform float time;
uniform float pixelScale;
uniform float focus;
uniform float box;
// The pipeline's lens, when its depth of field is on: blur radius at infinity in pixels, and the focus distance.
uniform float lensBlur;
uniform float lensFocus;
${Gg}
${Hg}
out vec2 vFlakeAxis;
out float vGlow;
out float vSoft;
out vec4 vClip;
void main() {
  // Each speck drifts on a slow breeze and bobs a little; the box wraps round the colony.
  vec3 p = seed.xyz + vec3(0.035, 0.012, -0.02) * time;
  p += 0.12 * vec3(sin(time * 0.31 + seed.w * 6.3), sin(time * 0.23 + seed.w * 9.1), sin(time * 0.27 + seed.w * 4.7));

      // Slowly turning glass slivers travel on separate helical paths.
      float spin=seed.w*6.283+time*(.14+.10*seed.w);
      vFlakeAxis=vec2(cos(spin),sin(spin));
      p.xz+=.23*vec2(cos(spin+seed.y),sin(spin+seed.y));
      p = mod(p + box, 2.0 * box) - box + centre;
  float inBeam = beamWeight(p - beamCentre, lightDir, beamRadius);
  float lit = keyLight(p);
  // Glinting: specks catch the light now and then as they turn.
  float glint = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(time * (1.5 + seed.w * 3.0) + seed.w * 40.0), 6.0);
  vGlow = (0.012 + inBeam * lit * glint) * (0.4 + 0.6 * fract(seed.w * 13.7));
  vClip = viewProjection * vec4(p, 1.0);
  gl_Position = vClip;
  float dist = distance(p, cameraPos);
  // Out of focus specks grow into soft discs and dim to keep their light.
  float coc = abs(dist - focus) / dist * 2.0;
  float lensCoc = 2.0 * lensBlur * abs(1.0 - lensFocus / dist);
#ifdef BOKEH
  // Bigger motes, well out of focus: soft discs, dimmer the bigger they spread (not fully energy-kept, so they read).
  float size = (2.8 + 3.0 * fract(seed.w * 7.1)) * pixelScale / dist + coc * pixelScale * 0.09 + lensCoc;
  gl_PointSize = clamp(size, 2.0, 140.0);
  vSoft = 1.0;
  vGlow *= 2.5 / max(1.0, size * 0.25);
#else
  float size = (0.6 + 0.8 * fract(seed.w * 7.1)) * pixelScale / dist + coc * pixelScale * 0.02 + lensCoc;
  gl_PointSize = clamp(size, 1.0, 64.0);
  vSoft = clamp(size / 3.0, 0.0, 1.0);
  vGlow /= max(1.0, size * size / 4.0);
#endif
}
`,DS=`
precision highp float;
uniform sampler2D tDepth;
uniform vec2 resolution;
uniform vec3 beamColor;
uniform float dust;
in vec2 vFlakeAxis;
in float vGlow;
in float vSoft;
in vec4 vClip;
out vec4 outColor;
void main() {
  // Hidden behind the colony.
  float scene = texture(tDepth, gl_FragCoord.xy / resolution).r;
  if (gl_FragCoord.z > scene) discard;
  vec2 d = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(d, d);
  if (r2 > 1.0) discard;
#ifdef BOKEH
  // A lens's out-of-focus disc: flat, a touch brighter toward a soft rim.
  
      vec2 local=vec2(dot(d,vFlakeAxis),dot(d,vec2(-vFlakeAxis.y,vFlakeAxis.x)));
      float r=abs(local.x)+2.5*abs(local.y);
      if(r>1.)discard;
  float a = (1.0 - smoothstep(0.82, 1.0, r)) * (0.75 + 0.25 * smoothstep(0.4, 0.92, r));
#else
  float a = mix(1.0 - smoothstep(0.3, 1.0, r2), 1.0 - r2, vSoft);
#endif
  
      vec3 tint=mix(beamColor,vec3(1.),.10+.07*vFlakeAxis.y);
      outColor=vec4(tint*vGlow*a*dust,0.);
}
`,qa=new I,kg=new I,Vg=(i,e,t)=>Math.min(1,Math.max(0,(t-i)/(e-i)))**2*(3-2*Math.min(1,Math.max(0,(t-i)/(e-i))));function Wg(i,{steps:e=48}={}){let t=new st(1,1,{type:ze,depthBuffer:!1}),n=new st(1,1,{type:ze,depthBuffer:!1,minFilter:Ge,magFilter:Ge}),s=new st(1,1,{type:ze,depthBuffer:!1}),r={shadowMapCmp:Te.shadowMapCmp,shadowMatrix:Te.shadowMatrix,shadowEnabled:Te.shadowEnabled,lightDir:{value:new I(0,1,0)},centre:{value:new I},beamRadius:{value:1.4},beamCentre:{value:new I},beamColor:{value:new Se(1,.9,.75)},cameraPos:{value:new I},tDepth:{value:null},projectionInverse:{value:new Xe},cameraWorld:{value:new Xe}},o={glslVersion:Ot,vertexShader:"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position, 1.0); }",depthTest:!1,depthWrite:!1,blending:yi},l=new Yt({...o,fragmentShader:CS,uniforms:{...r,beam:{value:1},haze:{value:1},steps:{value:e}}}),c=new Yt({...o,fragmentShader:PS,uniforms:{...r,tColor:{value:null},tScatter:{value:n.texture},sun:{value:1},tRays:{value:s.texture},rays:{value:0}}}),h=new Yt({...o,fragmentShader:RS,uniforms:{tDepth:r.tDepth,sunUv:{value:new he},aspect:{value:1}}}),u=new Ct;u.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));let d=new mt(u,l);d.frustumCulled=!1;let f=new Xt;f.add(d);let p=new Dt(-1,1,1,-1,0,1),x=(P,A)=>{let L=new Float32Array(P*4);for(let D=0;D<P;D++)L[D*4]=(Math.random()*2-1)*A,L[D*4+1]=(Math.random()*2-1)*A,L[D*4+2]=(Math.random()*2-1)*A,L[D*4+3]=Math.random();let N=new Ct;return N.setAttribute("seed",new gi(L,4)),N.setAttribute("position",new gi(new Float32Array(P*3),3)),N},g=x(ES,zg),m=new Yt({glslVersion:Ot,vertexShader:IS,fragmentShader:DS,uniforms:{...r,viewProjection:{value:new Xe},time:{value:0},pixelScale:{value:1},focus:{value:5},resolution:{value:new Float32Array(2)},dust:{value:1},box:{value:zg},lensBlur:{value:0},lensFocus:{value:5}},depthTest:!1,depthWrite:!1,blending:Wn,blendEquation:Fi,blendSrc:Ui,blendDst:Ui}),b=new Hn(g,m);b.frustumCulled=!1;let S=m.clone();S.uniforms={...m.uniforms,box:{value:Bg}},S.defines={BOKEH:""};let w=new Hn(x(AS,Bg),S);w.frustumCulled=!1;let E=new Xt;E.add(b,w);function T(P,A,L){if(R.dust<=0)return;let N=m.uniforms;N.viewProjection.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),N.time.value=R.time,N.pixelScale.value=L*.004/Math.tan(P.fov*Math.PI/360),N.focus.value=P.position.distanceTo(R.centre),N.resolution.value[0]=A,N.resolution.value[1]=L,N.dust.value=2.5*R.dust,N.lensBlur.value=R.dustAfterFocus?R.lens.aperture*L:0,N.lensFocus.value=R.lens.focus,i.render(E,p)}let v=new Yt({glslVersion:Ot,vertexShader:"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position, 1.0); }",fragmentShader:"precision highp float; uniform sampler2D tSource; in vec2 vUv; out vec4 outColor; void main() { outColor = texture(tSource, vUv); }",uniforms:{tSource:{value:null}},depthTest:!1,depthWrite:!1,blending:yi}),y=new st(1,1,{type:ze,depthBuffer:!1}),R={beam:1,haze:1,dust:1,time:0,centre:new I,rays:1.5,dustAfterFocus:!1,lens:{aperture:0,focus:5},beamOffset:new I(0,0,0),color:new Se(1,.9,.75),render(P,{depthTexture:A,camera:L,width:N,height:D}){if(R.beam<=0&&R.haze<=0&&R.dust<=0)return P;(t.width!==N||t.height!==D)&&(t.setSize(N,D),n.setSize(Math.max(1,N>>1),Math.max(1,D>>1)),s.setSize(Math.max(1,N>>1),Math.max(1,D>>1))),r.lightDir.value.copy(Te.lightDirection.value).normalize(),r.centre.value.copy(R.centre),r.beamCentre.value.copy(R.centre).add(R.beamOffset),r.cameraPos.value.setFromMatrixPosition(L.matrixWorld),r.tDepth.value=A,r.beamColor.value.copy(R.color),r.projectionInverse.value.copy(L.projectionMatrixInverse),r.cameraWorld.value.copy(L.matrixWorld);let k=l.uniforms;k.beam.value=1.1*R.beam,k.haze.value=.01*R.haze,c.uniforms.tColor.value=P,c.uniforms.sun.value=R.beam;let V=i.getRenderTarget(),O=i.autoClear;i.autoClear=!1,d.material=l,i.setRenderTarget(n),i.render(f,p),qa.copy(r.lightDir.value).multiplyScalar(1e3).add(r.cameraPos.value).project(L),L.getWorldDirection(kg);let j=kg.dot(r.lightDir.value),G=Math.max(Math.abs(qa.x),Math.abs(qa.y)),W=R.rays*R.beam*Vg(.1,.5,j)*(1-Vg(1.5,3,G));return c.uniforms.rays.value=W,W>0&&(h.uniforms.sunUv.value.set(qa.x*.5+.5,qa.y*.5+.5),h.uniforms.aspect.value=N/D,d.material=h,i.setRenderTarget(s),i.render(f,p)),d.material=c,i.setRenderTarget(t),i.render(f,p),R.dustAfterFocus||T(L,N,D),i.setRenderTarget(V),i.autoClear=O,t.texture},renderDust(P,{depthTexture:A,camera:L,width:N,height:D}){if(!R.dustAfterFocus||R.dust<=0)return P;(y.width!==N||y.height!==D)&&y.setSize(N,D),r.tDepth.value=A,r.cameraPos.value.setFromMatrixPosition(L.matrixWorld);let k=i.getRenderTarget(),V=i.autoClear;return i.autoClear=!1,i.setRenderTarget(y),v.uniforms.tSource.value=P,d.material=v,i.render(f,p),T(L,N,D),i.setRenderTarget(k),i.autoClear=V,y.texture}};return R}var fv="#101830",_n=new URLSearchParams(location.search.slice(1)+"&seed=tiuzzd&translucency=0.84&speed=2&halo=0&autoTime=52"),LS=["step","ev","cam","turn","paused","build"],pv=36e3,qg=new MessageChannel,NS=()=>new Promise(i=>{qg.port1.onmessage=()=>i(),qg.port2.postMessage(0)}),Za=Math.min(pv,Math.max(0,Math.round(Number(_n.get("step"))||0))),tf=_n.get("seed")?mn():_n.get("origin")??mn();ls(tf);var Jt=Au(`sim:${tf}`),Ws={pollen:["#91eaff","#7062e8","#111833"],saffron:["#9aeaff","#8473ef","#13162f"],rust:["#ffc6a0","#bf674e","#35202a"],lichen:["#d8ef9a","#71965b","#1e3024"],coral:["#ffaec0","#b45886","#392136"],frost:["#d2eaff","#518ade","#192c4d"],ultraviolet:["#d8baff","#856ac6","#292044"],verdigris:["#ffe5a9","#b59a55","#332e20"]},Xg=new URLSearchParams(location.search.slice(1)+"&seed=tiuzzd&translucency=0.84&speed=2&halo=0&autoTime=52"),Id=Os&&!Xg.has("quality")&&!Xg.has("capture"),pi=new Bc(St,{quality:Os?"low":"medium",gi:!Id,bloom:!Id,upscale:{maxDpr:1.25},background:fv,exposure:.95,bloomStrength:.025,bloomRadius:.85,vignette:.35,grain:.025,saturation:1.45,contrast:1.08,shadow:{autoFit:!0,denoise:!Id},depthPrepass:!0,motionBlur:{enabled:!1,shutter:1/60,samples:16,maxBlur:.015,reusePrepass:!0},composite:(i,e)=>Qi.render(Yd.render(i,e),e),depthOfField:{aperture:0,maxBlur:.02,lensSamples:128,holdLive:!0},afterFocus:(i,e)=>Qi.renderDust(i,e)});pi.lensSamples={capture:256,high:128,medium:64,low:48}[pi.quality]??128;var FS={capture:24e4,high:36e3,medium:26e3,low:14e3},th={spores:FS[pi.quality]??12e4,size:1,palette:"pollen",crust:.45,flow:.7,turbulence:1,scale:1,cohesion:1,bonds:1,pressure:1,drag:1,disrupt:1,tear:.5,puff:1,breathe:.5,collisions:1,sporulation:1,budding:1,halo:.3,translucency:.5,detail:.6,look:"studio",beam:1,haze:.5,dust:1,blur:0,focusBlur:.5,focus:-.35,cameraSpeed:1,spin:.12,speed:1,pace:.5,colonies:1,wildness:.5,sorting:.6,auto:!0,autoTime:10},ne=s0(th),rh=Object.keys(th).filter(i=>i!=="auto"&&i!=="autoTime"),Wr=(()=>{try{let i=JSON.parse(_n.get("ev")??"[]");return Array.isArray(i)?i.filter(e=>Array.isArray(e)&&e.length===3&&e[0]<=Za):[]}catch{return[]}})(),In=!1,ys=1,ih=!1,qd={};function mv(){for(let i of rh)qd[i]=ne[i]()}function US(i,e){Wr.push([Ja,i,e]),mv()}function gv(){for(let i of rh)ne[i]()!==qd[i]&&Wr.push([Ja,i,qd[i]=ne[i]()])}var Ka={studio:Va(1,"Lighting the studio\u2026"),compile:Va(4,"Compiling shaders\u2026"),sound:Va(2,"Loading sound\u2026"),...Za?{replay:Va(4,"Replaying the colony\u2026")}:{}},OS=Ka.studio.track(O0(St,{keyDirection:new I(-.68,.7,.1),keyIntensity:12,keySize:.55,fill:.4,fillColor:15265535,tint:16774636,floor:.03,wall:.025})),$e=new jm("Spore",document.querySelector("#gui-container"),{expanded:!1});$e.addSection("Look");$e.addSelect("Palette",ne.palette,Object.keys(Ws)).randomize=()=>{let i={pollen:4,saffron:2,rust:2,lichen:1.5,coral:1.5,frost:1,ultraviolet:1,verdigris:1},e=Math.random()*Object.values(i).reduce((t,n)=>t+n);for(let[t,n]of Object.entries(i))if((e-=n)<0)return ne.palette.set(t)};$e.addSlider("Crust",ne.crust,0,1,.01).randomize=()=>ne.crust.set(ah(.4+.3*Math.random()));$e.addSlider("Translucency",ne.translucency,0,1,.01,{randomizable:!1});$e.addSlider("Detail",ne.detail,0,1,.01,{randomizable:!1});$e.addSection("Colony");var Wc={calm:{turbulence:.6,scale:1.3,cohesion:1.4,pressure:1.2,bonds:1,tear:.6,flow:.45,breathe:.2,sporulation:.4,budding:.4},usual:{turbulence:1.3,scale:.95,cohesion:.9,pressure:.9,bonds:1.2,tear:.4,flow:.75,breathe:.45,sporulation:1,budding:1},wild:{turbulence:2.05,scale:.76,cohesion:.6,pressure:.68,bonds:1.55,tear:.25,flow:1,breathe:.56,sporulation:1.45,budding:1.4}};function nf(i,e){let[t,n,s]=i<.5?[Wc.calm,Wc.usual,i*2]:[Wc.usual,Wc.wild,i*2-1];for(let r of Object.keys(t)){let a=t[r]+(n[r]-t[r])*s;ne[r].set(ah(e?a*(1+(Math.random()*2-1)*.08):a))}}function zS(){let i=Math.random()<.5,e=.1+.4*Math.pow(Math.random(),2);return ah(i?.5+e:.5-e)}$e.addSlider("Wildness",ne.wildness,0,1,.01,{onChange:i=>nf(i,!1)}).randomize=()=>ne.wildness.set(zS());$e.addSlider("Colonies",ne.colonies,1,3,1).randomize=()=>ne.colonies.set(Math.random()<.45?1:Math.random()<.6?2:3);$e.addSlider("Sorting",ne.sorting,0,2,.01).randomize=()=>ne.sorting.set(ah(.3+.7*Math.random()));$e.addSlider("Spores",ne.spores,1e4,$n,1e3,{randomizable:!1});$e.addSlider("Size",ne.size,.5,2,.01,{randomizable:!1});$e.addSection("Motion");$e.addSlider("Speed",ne.speed,.1,2,.01,{randomizable:!1});$e.addSlider("Pace",ne.pace,.05,1,.01,{randomizable:!1});$e.addSlider("Flow",ne.flow,0,2,.01,{randomizable:!1});$e.addSlider("Turbulence",ne.turbulence,0,3,.01,{randomizable:!1});$e.addSlider("Scale",ne.scale,.4,2.5,.01,{randomizable:!1});$e.addSection("Body");$e.addSlider("Cohesion",ne.cohesion,0,3,.01,{randomizable:!1});$e.addSlider("Bonds",ne.bonds,0,3,.01,{randomizable:!1});$e.addSlider("Tear",ne.tear,0,1,.01,{randomizable:!1});$e.addSlider("Pressure",ne.pressure,.2,3,.01,{randomizable:!1});$e.addSlider("Collisions",ne.collisions,0,3,.01,{randomizable:!1});$e.addSlider("Drag",ne.drag,.1,3,.01,{randomizable:!1});$e.addSection("Life");$e.addSlider("Pulse",ne.breathe,0,1,.01,{randomizable:!1});$e.addSlider("Sporulation",ne.sporulation,0,4,.01,{randomizable:!1});$e.addSlider("Budding",ne.budding,0,3,.01,{randomizable:!1});$e.addSection("Touch");$e.addSlider("Disrupt",ne.disrupt,0,3,.01,{randomizable:!1});$e.addSlider("Puff",ne.puff,0,3,.01,{randomizable:!1});$e.addSection("Light & air");$e.addSlider("Halo",ne.halo,0,3,.01,{randomizable:!1});$e.addSlider("Beam",ne.beam,0,3,.01,{randomizable:!1});$e.addSlider("Haze",ne.haze,0,2,.01,{randomizable:!1});$e.addSlider("Dust",ne.dust,0,3,.01,{randomizable:!1});$e.addSection("Camera");$e.addSlider("Depth of field",ne.focusBlur,0,1,.01,{randomizable:!1});$e.addSlider("Focus",ne.focus,-1,1,.01,{randomizable:!1});$e.addSlider("Camera speed",ne.cameraSpeed,.2,3,.01,{randomizable:!1});$e.addSlider("Motion blur",ne.blur,0,1,.01,{randomizable:!1});$e.addSlider("Spin",ne.spin,0,1,.01,{randomizable:!1});$e.addSection("Auto change");var BS=Tg({enabled:ne.auto,every:ne.autoTime,gui:$e,ready:()=>kS()});function kS(){if(ne.colonies()!==Vt.shown)return!1;for(let i of wv)if(Math.abs(ne[i]()-Lt[i])>.12*Math.max(.3,Math.abs(ne[i]())))return!1;return Je.simUniforms.offset.value.distanceTo(lh)<.5}$e.addSection("Performance",{open:!1});var nh={fps:fi(0),spores:fi(0)};$e.addMonitor("FPS",nh.fps);$e.addMonitor("Spores drawn",nh.spores);var sf=fi("\u2026");$e.addMonitor("Build",sf);$e.endSection();pi.addGUI($e);var Vi=()=>{},ii={transform:Vi,unstick:Vi,fling:Vi,bud:Vi,fuse:Vi,part:Vi,pulse:Vi,burst:Vi,stir:Vi,stretch:Vi,gather:Vi,puff:Vi,update:Vi,swarm:Vi},Vs={};Ka.sound.done();$e.addText(_0());b0("Move over it to stir \xB7 click to puff \xB7 drag a colony to stretch it \xB7 hold right to gather, release to fling \xB7 drag around it to orbit \xB7 or leave it be and watch \xB7 R for a new colony","Tap to puff \xB7 drag a colony to stretch it \xB7 long-press to gather, release to fling \xB7 drag around it to orbit \xB7 or leave it be and watch \xB7 tap {randomize} for a new colony");$e.show();function ah(i){return Math.round(i*100)/100}m0.dispose();var ut=new kc(yt,St.domElement),oh=new Xt,Je=Og(St,Math.random);oh.add(Je.mesh);var lh=new I(Math.random(),Math.random(),Math.random()).multiplyScalar(20);Je.simUniforms.offset.value.copy(lh);var VS=(i,e)=>i.add(new I(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(e)),oi={ndc:new he,moved:!1,inside:!1,buttons:0,strength:0};St.domElement.addEventListener("pointermove",i=>{let e=St.domElement.getBoundingClientRect();oi.ndc.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),oi.buttons=i.buttons,oi.moved=!0,oi.inside=!0});St.domElement.addEventListener("pointerleave",()=>oi.inside=!1);var Ye={active:!1,x:0,y:0,t:0,mode:null,depth:0,ndc:new he,charge:0,longPress:0},Jc=null,vv=(i,e)=>{let t=St.domElement.getBoundingClientRect();return e.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1)},Vt={shown:1,spread:0,velocity:0};function Xd(i){Gi.setFromCamera(i,yt);let e=Gi.ray,t=Vt.shown,n=1.38*Math.cbrt(1/t)+.1,s=null;for(let r=0;r<t;r++){let a=GS.copy(Je.simUniforms.centres.value[r]).applyMatrix4(Je.mesh.matrixWorld),o=Math.max(0,xn.copy(a).sub(e.origin).dot(e.direction)),l=e.at(o,xn).distanceTo(a);l<n&&(!s||o<s.t)&&(s={t:o,d:l,index:r})}return s}var GS=new I,xn=new I;St.domElement.addEventListener("contextmenu",i=>i.preventDefault());St.domElement.addEventListener("pointerdown",i=>{if(window.gaussianMorph?.engaged||!on())return;if(Ye.active&&Ye.pointer!==i.pointerId){Ye.mode==="press"&&(clearTimeout(Ye.longPress),Ye.mode=null,ut.enabled=!0);return}Ye.pointer=i.pointerId,vv(i,Ye.ndc),oi.ndc.copy(Ye.ndc),Object.assign(Ye,{x:i.clientX,y:i.clientY,t:performance.now(),mode:null,charge:0,active:!0});let e=Xd(Ye.ndc);i.button===2?(Ye.mode="attract",ut.enabled=!1):i.button===0&&e&&(Ye.mode="press",Ye.depth=e.t,i.pointerType!=="touch"&&(ut.enabled=!1),i.pointerType==="touch"&&(Ye.longPress=setTimeout(()=>{Ye.mode==="press"&&(Ye.mode="attract",ut.enabled=!1)},450)))},{capture:!0});St.domElement.addEventListener("pointermove",i=>{if(i.pointerId===Ye.pointer&&Ye.mode==="press"&&Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)>6){Ye.mode="grab",ut.enabled=!1,clearTimeout(Ye.longPress);let e=Je.simUniforms;Gi.setFromCamera(Ye.ndc,yt),ii.unstick(Gi.ray.at(Ye.depth,xn)),e.grabOrigin.value.copy(Gi.ray.origin).applyMatrix4(vs),e.grabDir.value.copy(Gi.ray.direction).applyMatrix3(Hr).normalize(),e.grabMark.value=1}});var xv=i=>{if(!Ye.active||i.pointerId!==Ye.pointer)return;Ye.active=!1,clearTimeout(Ye.longPress);let e=Je.simUniforms;Ye.mode==="press"||!Ye.mode&&Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<=6&&performance.now()-Ye.t<350?Jc=vv(i,new he):Ye.mode==="grab"?e.grabClear.value=1:Ye.mode==="attract"&&(e.fling.value=1.2+3*Math.min(1,Ye.charge/1.5),ii.fling(.4+.6*Math.min(1,Ye.charge/1.5),Qc)),Ye.mode=null,ut.enabled=!0};addEventListener("pointerup",xv);addEventListener("pointercancel",xv);var Gi=new ya,Yg=new I,jg=!1,vs=new Xe,Hr=new ke,$g=new I,Qc=new I,qc=new I;yt.position.set(0,.17,4.75);ut.target.set(0,0,0);ut.dampingFactor=.05;ut.minDistance=1.8;ut.maxDistance=9;function yv(){let i=Math.min(yt.fov,2*Math.atan(Math.tan(yt.fov*Math.PI/360)*yt.aspect)*180/Math.PI)*(Math.PI/360),e=Math.max(4.75,.85*(ne.colonies()>1?2.4:1.5)/Math.sin(i));ut.maxDistance=Math.max(9,e*1.4),Dd.copy(yt.position).sub(ut.target),Dd.length()<e&&yt.position.copy(ut.target).addScaledVector(Dd.normalize(),e)}var Dd=new I,Zg=null;p0((i,e,t)=>{pi.setSize(i,e,t),i<e!==Zg&&yv(),Zg=i<e});var xs=null,Ld=0;function _v(){let i=Je.uniforms,e=Math.min(1,i.changeAge.value/2.5),t=[i.prevCrustColor.value,i.prevCrustColor2.value,i.prevCoreColor.value];return{colors:yn.map((n,s)=>t[s].clone().lerp(n,e)),crust:i.prevCrust.value+(Lt.crust-i.prevCrust.value)*e,size:i.prevSize.value/.011*(1-e)+Lt.size*e}}var HS=()=>xs&&(ne.wildness()>=.5===xs.wild||ne.palette()===xs.palette||xs.colonies>1&&ne.colonies()>1);pc(()=>{let i=In&&!ih?_v():null,e=xs?.wildness??ne.wildness();if($e.randomizeAll(),In&&!ih&&Ld<12&&HS()){Ld++,Dr();return}Ld=0,xs={wild:ne.wildness()>=.5,wildness:ne.wildness(),palette:ne.palette(),colonies:ne.colonies()},nf(ne.wildness(),!0),ys=1+4*Math.max(0,Math.abs(ne.wildness()-e)-.25),i&&ii.transform(Math.min(5,2.5*Math.sqrt(ys)),Ht.center),i&&bv(i),VS(lh,2.5+1.5*Math.random()),Jt=Au(`sim:${mn()}`),In&&US("#",mn())});pd();yv();Te.shadowLightSize.value=.05;await OS;await Ka.compile.track(pi.compileAsync(oh,yt),4);var Xc=window.gaussianMorph=C0(Je,yt,ut,pi,St);window.app={canvas:St.domElement,renderer:St,scene:oh,params:ne,pipeline:pi,camera:yt,controls:ut,spores:Je};var Yd=(()=>{let i=new st(1,1,{type:ze}),e=new Yt({glslVersion:Ot,vertexShader:"in vec3 position; out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position, 1.0); }",fragmentShader:`
      precision highp float;
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform vec2 centre;
      uniform float radius;
      uniform float aspect;
      uniform vec3 color;
      uniform float strength;
      in vec2 vUv;
      out vec4 outColor;
      void main() {
        vec4 c = texture(tColor, vUv);
        float bg = step(0.99999, texture(tDepth, vUv).r);
        vec2 d = (vUv - centre) * vec2(aspect, 1.0) / radius;
        float g = exp(-dot(d, d) * 0.9) * 0.7 + exp(-dot(d, d) * 0.35) * 0.12;
        outColor = vec4(c.rgb + bg * color * g * strength, c.a);
      }`,uniforms:{tColor:{value:null},tDepth:{value:null},centre:{value:new he(.5,.5)},radius:{value:.3},aspect:{value:1},color:{value:new Se},strength:{value:1}},depthTest:!1,depthWrite:!1}),t=new Ct;t.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));let n=new mt(t,e);n.frustumCulled=!1;let s=new Xt;s.add(n);let r=new Dt(-1,1,1,-1,0,1),a=new I,o={strength:1,color:new Se,render(l,{depthTexture:c,camera:h,width:u,height:d}){if(o.strength<=0)return l;(i.width!==u||i.height!==d)&&i.setSize(u,d);let f=e.uniforms;a.copy(ut.target).project(h),f.centre.value.set(a.x*.5+.5,a.y*.5+.5);let p=h.position.distanceTo(ut.target);f.radius.value=1.15/(p*Math.tan(h.fov*Math.PI/360)),f.aspect.value=u/d,f.tColor.value=l,f.tDepth.value=c,f.color.value.copy(o.color).multiplyScalar(.012),f.strength.value=o.strength;let x=St.getRenderTarget();return St.setRenderTarget(i),St.render(s,r),St.setRenderTarget(x),i.texture}};return o})(),Qi=Wg(St,{steps:{capture:64,high:48,medium:24,low:14}[pi.quality]??48});window.app.atmosphere=Qi;window.app.sound=ii;window.app.idle=!1;window.app.idleRate=1;window.app.nextLook=({seed:i,ring:e,...t}={})=>{let n=_v();ih=!0,i&&fd(String(i)),ih=!1,e!==void 0&&(sh=(Math.floor(sh/26)+e)*26);let s=ne.wildness();for(let[r,a]of Object.entries(t))ne[r]?.set(a);t.wildness!==void 0&&(nf(t.wildness,!1),ys=1+4*Math.max(0,Math.abs(t.wildness-s)-.25)),ii.transform(Math.min(5,2.5*Math.sqrt(ys)),Ht.center),bv(n),xs={wild:ne.wildness()>=.5,wildness:ne.wildness(),palette:ne.palette(),colonies:ne.colonies()}};var rf=document.createElement("div");Object.assign(rf.style,{position:"fixed",right:"48px",bottom:"40px",width:"120px",height:"3px",background:"#fff",opacity:"0",pointerEvents:"none",transition:"none",zIndex:"2"});document.body.appendChild(rf);var ai={t:-1,wait:6,dir:new I(1,0,0)},Rn={grow:2.5,pinch:2,away:2,drift:5,back:3.5};function WS(i,e=1){let t=Je.simUniforms,n=ne.budding();if(t.budGrow.value=0,t.budPinch.value=0,ai.t<0){ai.wait-=i*n,ai.wait<=0&&n>0&&(ai.t=0,ai.dir.set(Jt()-.5,Jt()-.5,Jt()-.5).normalize(),t.budDir.value.copy(ai.dir));return}ai.t+=i;let s=ai.t,r=Rn.grow,a=r+Rn.pinch,o=a+Rn.away,l=o+Rn.drift,c=l+Rn.back,h=u=>u*u*(3-2*u);if(s<r)t.budGrow.value=6*e*Math.sin(Math.PI*s/r);else if(s<a)s-i<r&&(t.budMark.value=1,In&&ii.bud(af(ai.dir,1.2)),t.budCentre.value.copy(ai.dir).multiplyScalar(1)),t.budPinch.value=14*e*Math.sin(Math.PI*(s-r)/Rn.pinch),t.budCentre.value.copy(ai.dir).multiplyScalar(1+.25*h((s-r)/Rn.pinch));else if(s<o)t.budCentre.value.copy(ai.dir).multiplyScalar(1.25+.35*h((s-a)/Rn.away));else if(s<l){let u=.35*(s-o)/Rn.drift;t.budCentre.value.copy(ai.dir).applyAxisAngle(Kg.set(0,1,0),u).multiplyScalar(1.6)}else s<c?t.budCentre.value.copy(ai.dir).applyAxisAngle(Kg.set(0,1,0),.35).multiplyScalar(1.6*(1-h((s-l)/Rn.back))):(t.budClear.value=1,ai.t=-1,ai.wait=8+8*Jt())}var Kg=new I;function qS(){let i=Je.simUniforms;i.budGrow.value=0,i.budPinch.value=0,!(ai.t<0)&&(i.budClear.value=1,ai.t=-1,ai.wait=8+8*Jt())}function XS(i){let e=ne.colonies();Vt.shown===1&&(Vt.spread=Vt.velocity=0);let t=e===Vt.shown?1:0,n=.8;Vt.velocity+=((t-Vt.spread)*n*n-2*n*Vt.velocity)*Oi,Vt.spread=Math.max(0,Vt.spread+Vt.velocity*Oi),e!==Vt.shown&&Vt.spread<.03&&(Je.uniforms.prevColonies.value=Vt.shown,Je.uniforms.colonyAge.value=In?0:100,Vt.shown=e,Vt.spread=Vt.velocity=0);let s=Vt.shown,r=Je.simUniforms.centres.value;if(Je.simUniforms.colonies.value=s,s===1){r[0].set(0,0,0);return}let a=.5+.5*Math.sin(i*Math.PI*2/26-Math.PI/2),o=s===2?.5:.55,l=s===2?1.2:1.15,c=(l+(o-l)*jd((a-.15)/.45))*Vt.spread,h=jd((a-.15)/.45)>.85||Vt.spread<.35;In&&Vt.wasFused!==void 0&&h!==Vt.wasFused&&(h?ii.fuse:ii.part)(Ht.center),Vt.wasFused=h;let u=i*.12;Yc.copy(yt.position).sub(ut.target).applyMatrix3(Hr.setFromMatrix4(vs.copy(Je.mesh.matrixWorld).invert())).normalize(),kr.set(0,1,0).cross(Yc),kr.lengthSq()<1e-4&&kr.set(1,0,0),kr.normalize(),Jg.crossVectors(Yc,kr);for(let d=0;d<3;d++){let f=u+d*Math.PI*2/s;r[d].copy(kr).multiplyScalar(Math.cos(f)*c).addScaledVector(Jg,Math.sin(f)*c*.75).addScaledVector(Yc,Math.sin(f*.7+d)*.15*c)}}var Yc=new I,kr=new I,Jg=new I,jd=i=>i<=0?0:i>=1?1:i*i*(3-2*i),$d=1100,Qg=67.5*Math.PI/180,ev=32.5*Math.PI/180,gt={last:-1/0,amount:0,phi:0,psi:0,started:!1,time:0,aimVelocity:new I,distanceVelocity:0};for(let i of["pointerdown","pointermove","wheel","keydown","touchstart"])addEventListener(i,()=>(gt.last=performance.now(),gt.amount=0,gt.started=!1),{capture:!0,passive:!0});var Nd=new I,Fd=new I,Xa={center:new I,radius:1},tv=new I;function YS(i){let e=Vt.shown,t=1.05*Math.cbrt(1/e)+.1,n=Je.simUniforms.centres.value;i.center.set(0,0,0);for(let r=0;r<e;r++)i.center.add(tv.copy(n[r]).applyMatrix4(Je.mesh.matrixWorld));i.center.divideScalar(e);let s=0;for(let r=0;r<e;r++)s=Math.max(s,tv.copy(n[r]).applyMatrix4(Je.mesh.matrixWorld).distanceTo(i.center));return i.radius=(s+t)*(1+.6*Math.max(0,Lt.wildness-.3)),i}var Ht={center:new I,radius:1.2,centerVelocity:new I,radiusVelocity:0,started:!1},Ya={center:new I,radius:1},iv=new I;function jS(i){YS(Ya),Ht.started||(Ht.center.copy(Ya.center),Ht.radius=Ya.radius,Ht.started=!0);let e=.7;iv.copy(Ya.center).sub(Ht.center).multiplyScalar(e*e).addScaledVector(Ht.centerVelocity,-2*e),Ht.centerVelocity.addScaledVector(iv,i),Ht.center.addScaledVector(Ht.centerVelocity,i),Ht.radiusVelocity+=((Ya.radius-Ht.radius)*e*e-2*e*Ht.radiusVelocity)*i,Ht.radius+=Ht.radiusVelocity*i}var gs=new I,Pn=new I,Vr=new I,Gs=new I,Ud=new I,Od=new I,nv=new Ut,$S={stiffness:1.2,damping:1.4},ZS={stiffness:30,damping:2*.35*Math.sqrt(30)},KS={stiffness:60,damping:2*Math.sqrt(60)},at={value:5,velocity:0,snapping:!1,wait:3,from:0,to:0,scan:0,scanLength:0,spot:ne.focus()};function JS(i){if(at.wait-=i,at.scanLength>0&&(at.scan=Math.min(1,at.scan+i/at.scanLength),at.spot=at.from+(at.to-at.from)*(.5-.5*Math.cos(Math.PI*at.scan)),at.scan>=1&&(at.scanLength=0)),at.wait>0)return;at.wait=6+6*cs();let e=()=>-.85+.85*cs();cs()<.6?(at.spot=e(),at.scanLength=0):(at.from=at.spot,at.to=e(),at.scan=0,at.scanLength=5+4*cs())}function QS(i){Gr.center.copy(Ht.center),Gr.radius=Ht.radius;let e=gt.amount>0;e?JS(i*ne.cameraSpeed()*(window.app.idleRate??1)):at.spot=ne.focus();let t=Math.max(.5,yt.position.distanceTo(Gr.center)+at.spot*Gr.radius),n=Math.abs(t-at.value);e?n>.08*Gr.radius+.04?at.snapping=!0:at.snapping&&n<.01*Gr.radius&&Math.abs(at.velocity)<.05&&(at.snapping=!1):at.snapping=!1;let s=e?at.snapping?ZS:$S:KS,r=Math.max(1,Math.ceil(i*120)),a=i/r;for(let o=0;o<r;o++)at.velocity+=((t-at.value)*s.stiffness-at.velocity*s.damping)*a,at.value=Math.max(.5,at.value+at.velocity*a);!e&&Math.abs(t-at.value)<.002&&Math.abs(at.velocity)<.02&&(at.value=t,at.velocity=0)}addEventListener("wheel",i=>{if(!i.shiftKey||i.target!==St.domElement)return;i.preventDefault(),i.stopImmediatePropagation();let e=Math.sign(i.deltaY||i.deltaX)*.06;ne.focus.set(Math.round(Math.min(1,Math.max(-1,ne.focus()+e))*100)/100)},{capture:!0,passive:!1});var Gr={center:new I,radius:1};function eT(i){if(i*=ne.cameraSpeed()*(window.app.idleRate??1),!(on()&&(window.app.idle||ne.auto()&&!_n.has("capture")&&performance.now()-gt.last>$d))){gt.amount=0,gt.started=!1,gt.aimVelocity.set(0,0,0),gt.distanceVelocity=0;return}gt.amount=Math.min(1,gt.amount+i/3);let t=jd(gt.amount);Vr.copy(Te.lightDirection.value).normalize(),Gs.set(0,1,0).cross(Vr),Gs.lengthSq()<1e-4&&Gs.set(1,0,0).cross(Vr),Gs.normalize(),Ud.crossVectors(Vr,Gs),Xa.center.copy(Ht.center),Xa.radius=Ht.radius,gt.time+=i*t;let n=gt.time;Fd.set(Math.sin(n*.21)+.6*Math.sin(n*.47+1.3),Math.sin(n*.17+2.1)+.6*Math.sin(n*.39),Math.sin(n*.23+4.2)+.6*Math.sin(n*.43+.7)).multiplyScalar(.06*Xa.radius);let s=.6*t;Fd.add(Xa.center).sub(ut.target).multiplyScalar(s*s).addScaledVector(gt.aimVelocity,-2*s),gt.aimVelocity.addScaledVector(Fd,i),ut.target.addScaledVector(gt.aimVelocity,i);let r=Math.min(yt.fov,2*Math.atan(Math.tan(yt.fov*Math.PI/360)*yt.aspect)*180/Math.PI)*(Math.PI/360),a=1.45+.2*Math.sin(n*.11+.8)+.05*Math.sin(n*.37),o=Math.min(ut.maxDistance,Math.max(ut.minDistance,Xa.radius*a/Math.sin(r)));Nd.copy(yt.position).sub(ut.target);let l=Nd.length(),c=.5*t;gt.distanceVelocity+=((o-l)*c*c-2*c*gt.distanceVelocity)*i;let h=l+gt.distanceVelocity*i;if(gs.copy(Nd).divideScalar(l),!gt.started){gt.phi=Math.atan2(gs.dot(Ud),gs.dot(Gs));let p=Math.acos(Math.min(1,Math.max(-1,gs.dot(Vr))));gt.psi=Math.asin(Math.min(1,Math.max(-1,(p-Qg)/ev))),gt.started=!0}gt.phi+=.13*i*t,gt.psi+=2*Math.PI/40*i*t;let u=Qg+ev*Math.sin(gt.psi);Pn.copy(Gs).multiplyScalar(Math.cos(gt.phi)).addScaledVector(Ud,Math.sin(gt.phi)).multiplyScalar(Math.sin(u)).addScaledVector(Vr,Math.cos(u)),Pn.lerp(gs,Math.exp(-i*1.5*t)).normalize();let d=Math.acos(Math.min(1,Math.max(-1,gs.dot(Pn)))),f=.3*i;d>f&&Pn.lerp(gs,1-f/d).normalize(),nv.setFromUnitVectors(gs,Pn),yt.up.applyQuaternion(nv),Od.set(0,1,0).addScaledVector(Pn,-Pn.y),Od.lengthSq()>.04&&yt.up.lerp(Od.normalize(),1-Math.exp(-i*.6*t)),yt.up.addScaledVector(Pn,-yt.up.dot(Pn)).normalize(),yt.position.copy(ut.target).addScaledVector(Pn,h)}var jc=[],zd=2,$c=new I,tT=new I,af=(i,e=1.1)=>tT.copy(i).multiplyScalar(e).applyMatrix4(Je.mesh.matrixWorld);function iT(i,e){let t=Je.simUniforms,n=Lt.breathe;if(zd-=i*e*(.4+n),zd<=0&&n>0){zd=Jt()<.25?.35+.3*Jt():1+4*Math.pow(Jt(),1.5);let o={t:0,amp:.25+.5*Jt(),rise:.08+.12*Jt(),fall:.8+1.4*Jt(),dir:new I(Jt()-.5,Jt()-.5,Jt()-.5).normalize(),focus:Jt()*.85};jc.push(o),In&&ii.pulse(o.amp*n*2,o.rise/e,o.fall/e,af(o.dir))}let s=0,r=0;$c.set(0,0,0);for(let o=jc.length-1;o>=0;o--){let l=jc[o];l.t+=i*e;let c=(1-Math.exp(-l.t/l.rise))*Math.exp(-l.t/l.fall);if(l.t>l.fall*6){jc.splice(o,1);continue}let h=l.amp*c;s+=h,r+=l.focus*h,$c.addScaledVector(l.dir,h)}let a=n*s;t.pulseRate.value=i>0?(a-t.pulseAmp.value)/i:0,t.pulseAmp.value=a,t.pulseFocus.value=s>1e-4?r/s:0,$c.lengthSq()>1e-8&&t.pulseDir.value.copy($c).normalize()}var Bd=3;function nT(i){let e=ne.sporulation();if(e<=0||i<=0||(Bd-=i*e,Bd>0))return;Bd=3+4*Jt();let t=Je.simUniforms;t.sporeDir.value.set(Jt()-.5,Jt()-.5,Jt()-.5).normalize(),t.sporeCone.value=Math.cos(.09+.05*Jt()),t.sporeChance.value=.5,In&&ii.burst(af(t.sporeDir.value,1.15))}function bv(i){let e=Je.uniforms,t=Ws[ne.palette()]??Ws.pollen;yn.forEach((n,s)=>n.set(t[s])),Lt.crust=ne.crust(),Lt.size=ne.size(),e.prevCrustColor.value.copy(i.colors[0]),e.prevCrustColor2.value.copy(i.colors[1]),e.prevCoreColor.value.copy(i.colors[2]),e.prevCrust.value=i.crust,e.prevSize.value=.011*i.size,e.changeAge.value=0}var Lt={},of=["wildness","size","crust","turbulence","scale","cohesion","bonds","pressure","drag","blur","tear","breathe","collisions","halo","beam","haze","dust"],Ji=ne.look()==="microscope"?1:0,aP=new Se(fv),sT=new Se("#3a3d41");for(let i of of)Lt[i]=ne[i]();var yn=Ws[ne.palette()].map(i=>new Se(i)),rT=new Se,Zd=0,sv=!1,Kd=0,sh=0,ja=0,Oi=1/60,Ja=0;function lf(){let i=Je.simUniforms,e=Je.uniforms;i.turbulence.value=1.4*Lt.turbulence*Math.sqrt(ne.pace()),i.scale.value=Lt.scale,i.cohesion.value=5*Lt.cohesion,i.bond.value=60*Lt.bonds,i.pressure.value=8*Lt.pressure,i.viscosity.value=12,i.drag.value=1.5*Lt.drag,i.tear.value=.1*(1-.85*Lt.tear),e.sporeSize.value=.011*Lt.size,e.crust.value=Lt.crust,e.crustColor.value.copy(yn[0]),e.crustColor2.value.copy(yn[1]),e.coreColor.value.copy(yn[2]),i.crust.value=Lt.crust,i.finePressure.value=1.5*Lt.collisions,i.sorting.value=ne.sorting(),Je.count=ne.spores()}function Mv(){In&&gv(),Sv(Oi/th.speed),oT(Oi/th.speed),lf(),Kd+=Oi*ne.speed()*.25,Ja++;let i=ne.pace();sh+=Oi*i,nT(Oi*i),iT(Oi,i),XS(sh),Vt.shown===1&&ne.colonies()===1?WS(Oi*i,i):qS(),Zd+=Oi*i*ne.flow()*.25,Je.step(Oi,Kd,Zd)}var wv=new Set(["wildness","turbulence","scale","cohesion","bonds","pressure","drag","tear","breathe","collisions"]),rv=1.1,kd={};function Sv(i){let e=1-Math.exp(-i*2.5);for(let t of of){if(!wv.has(t)){Lt[t]+=(ne[t]()-Lt[t])*e;continue}let n=(kd[t]??0)+((ne[t]()-Lt[t])*(rv/ys)**2-2*rv/ys*(kd[t]??0))*i;kd[t]=n,Lt[t]+=n*i}}var aT=.9,Vd=new I,av=new I;function oT(i){let e=Je.simUniforms.offset.value,t=aT/ys;av.copy(lh).sub(e).multiplyScalar(t*t).addScaledVector(Vd,-2*t),Vd.addScaledVector(av,i),e.addScaledVector(Vd,i)}var ov=performance.now(),lv="",Gd=0,Zc=0,Hd=0;function lT(i){let e=Je.simUniforms,t=Je.mesh;t.updateMatrixWorld(),vs.copy(t.matrixWorld).invert(),Hr.setFromMatrix4(vs),Gi.setFromCamera(oi.ndc,yt);let n=Gi.ray,s=Math.max(0,$g.copy(ut.target).sub(n.origin).dot(n.direction)),r=n.at(s,$g);jg&&i>0?qc.copy(r).sub(Yg).divideScalar(Math.max(i,1/120)):qc.set(0,0,0),Yg.copy(r),jg=!0,e.rayOrigin.value.copy(n.origin).applyMatrix4(vs),e.rayDir.value.copy(n.direction).applyMatrix3(Hr).normalize(),e.rayVel.value.copy(qc).applyMatrix3(Hr),e.rayVel.value.length()>4&&e.rayVel.value.setLength(4);let a=oi.moved&&oi.inside&&oi.buttons===0;oi.strength=a?1:oi.strength*Math.exp(-i*4),oi.moved=!1,e.pointerForce.value=oi.strength*ne.disrupt()*4;let o=oi.inside&&oi.strength>.01?Xd(oi.ndc):null,l=performance.now()<Vs.stirUntil;if(ii.stir(l?.8:o?oi.strength*Math.min(1,ne.disrupt()):0,l?Ht.center:o?n.at(o.t,xn):r),Ye.mode==="grab"){e.grabTarget.value.copy(n.at(Ye.depth,xn)).applyMatrix4(vs),e.grabPull.value=30;let c=n.at(Ye.depth,xn);Ye.grabFrom||(Ye.grabFrom=c.clone());let h=Math.min(1,c.distanceTo(Ye.grabFrom)/1.5);Ye.stretchLevel=Math.max(Math.min(1,qc.length()*.6),(Ye.stretchLevel??0)*Math.exp(-i*3)),ii.stretch(Ye.stretchLevel*(.4+.6*h),h,c)}else{e.grabPull.value=0,Ye.grabFrom=null,Ye.stretchLevel=0;let c=performance.now(),h=c<Vs.stretchUntil?(c-Vs.stretchFrom)/2e3:0;ii.stretch(h?.4+.6*h:0,h,Ht.center)}if(Ye.mode==="attract"){Ye.charge+=i;let c=Xd(oi.ndc),h=c?Je.simUniforms.centres.value[c.index].clone().applyMatrix4(Je.mesh.matrixWorld):ut.target,u=Math.max(0,xn.copy(h).sub(n.origin).dot(n.direction));e.attractPoint.value.copy(n.at(u,xn)).applyMatrix4(vs),e.attract.value=14*Math.min(1,.3+Ye.charge),Qc.copy(n.at(u,xn)),ii.gather(Math.min(1,Ye.charge/1.5),Qc)}else{e.attract.value=0;let c=performance.now();c<Vs.gatherUntil?ii.gather((c-Vs.gatherFrom)/2e3,Ht.center):(Vs.gatherUntil&&(Vs.gatherUntil=0,ii.fling(1,Ht.center)),ii.gather(0,Qc))}Jc&&i>0&&(Gi.setFromCamera(Jc,yt),e.burstOrigin.value.copy(Gi.ray.origin).applyMatrix4(vs),e.burstDir.value.copy(Gi.ray.direction).applyMatrix3(Hr).normalize(),e.burstCentre.value.set(0,0,0),e.burstStrength.value=3*ne.puff(),ii.puff(Gi.ray.at(Math.max(0,xn.copy(ut.target).sub(Gi.ray.origin).dot(Gi.ray.direction)),xn)),Jc=null)}var cT=Promise.resolve("561420f").then(i=>(sf.set(i),i));function hT(){gv();let i=new URL(location.href);i.search="";for(let[t,n]of _n)LS.includes(t)||i.searchParams.set(t,n);_n.get("seed")||i.searchParams.set("origin",tf);let e=t=>Number(t.toFixed(4));if(i.searchParams.set("auto","false"),Ja<=pv)i.searchParams.set("step",String(Ja)),i.searchParams.set("ev",JSON.stringify(Wr));else{i.searchParams.set("seed",mn());for(let t of rh)i.searchParams.set(t,String(ne[t]()));console.warn("This session is too long to replay: the link gives its colony's settings, not its exact shape.")}return i.searchParams.set("cam",[...yt.position.toArray(),...ut.target.toArray(),...yt.up.toArray()].map(e).join(",")),i.searchParams.set("turn",String(e(Je.mesh.rotation.y))),i.searchParams.set("paused",on()?"0":"1"),i.searchParams.set("build",sf()),i.toString()}var Hs=document.createElement("div");Object.assign(Hs.style,{position:"fixed",left:"50%",bottom:"24px",transform:"translateX(-50%)",padding:"6px 14px",borderRadius:"999px",background:"rgba(0,0,0,0.6)",color:"#fff",font:"13px system-ui, sans-serif",opacity:"0",transition:"opacity 0.3s",pointerEvents:"none",zIndex:"3"});document.body.appendChild(Hs);function Tv(){let i=hT();navigator.clipboard?.writeText(i).catch(()=>{}),console.log(i),Hs.textContent="Link to this view copied",Hs.style.opacity="1",clearTimeout(Hs.timer),Hs.timer=setTimeout(()=>Hs.style.opacity="0",1800)}ds("KeyL","Copy a link to this view",Tv);$e.addButton("Copy view link (L)",Tv);{let i=_n.get("cam")?.split(",").map(Number);(i?.length===6||i?.length===9)&&i.every(Number.isFinite)&&(yt.position.set(i[0],i[1],i[2]),ut.target.set(i[3],i[4],i[5]),i.length===9&&yt.up.set(i[6],i[7],i[8]).normalize(),ut.update());let e=Number(_n.get("turn"));Number.isFinite(e)&&(Je.mesh.rotation.y=e),Je.mesh.updateMatrixWorld(),lf();let t=St.getContext(),n=0,s=a=>{for(;n<Wr.length&&Wr[n][0]<=a;n++){let[,o,l]=Wr[n];o==="#"?fd(String(l)):ne[o]&&ne[o].set(l)}};for(let a=0;a<Za;a++)s(a),Mv(),a%30===29&&(t.finish(),Ka.replay.set(a/Za),await NS());s(Za),Ka.replay?.done(),_n.get("paused")==="1"&&dd(!1);let r=_n.get("build");r&&cT.then(a=>a!==r&&console.warn(`This link was made with build ${r}; this is ${a}.`)),mv(),In=!0,xs={wild:ne.wildness()>=.5,wildness:ne.wildness(),palette:ne.palette(),colonies:ne.colonies()}}var Ev=["saffron","ultraviolet","rust","frost","lichen","coral","pollen","verdigris"],Kc=Ev.map(i=>Ws[i].map(e=>new Se(e))),uT=Math.max(0,Ev.indexOf(ne.palette())),eh=0,qr=performance.now(),Jd=0,Qd=1,ef=0,cv="";ut.saveState();document.querySelector(".reset-view").addEventListener("click",()=>{ut.reset(),gt.started=!1,gt.last=performance.now(),gt.amount=0,gt.aimVelocity.set(0,0,0),gt.distanceVelocity=0,eh=0,qr=gt.last,Jd=0,Qd=1,ef=0});var dT=matchMedia("(prefers-reduced-motion: reduce)"),$a=new I,hv=new I,Wd=new Ut,fT=[1.28,-.86,1.42,.98,-1.2,1.08,-.88,1.18];document.addEventListener("visibilitychange",()=>{qr=performance.now()});fc(()=>{qr=performance.now()});function uv(i,e){let t=Math.max(0,(i-e)/(1-e));return t*t*(3-2*t)}
const buildAiStudio=(function createStudio({Scene,BufferGeometry,Attribute,Points,ShaderMaterial,GLSL3,renderer,camera,controls,field,Mesh,RenderTarget,silk,beauty}) {
  const scene=new Scene();
  const reference=new URLSearchParams(location.search).has('reference');
  const clock={value:0}, pixels={value:1}, positions={value:null}, shimmer={value:1};
  const projection=`
    precision highp float;
    precision highp int;
    in vec3 position;
    uniform mat4 modelViewMatrix, projectionMatrix;
    uniform float age;
  `;
  function shader(vertex, fragment, uniforms) {
    return new ShaderMaterial({
      glslVersion:GLSL3, uniforms:{age:clock,shimmer,...uniforms},
      transparent:true, depthWrite:false, depthTest:false,
      vertexShader:projection+vertex,
      fragmentShader:'precision highp float;\nuniform float shimmer;\nout vec4 color;\n'+fragment
    });
  }
  // Only the simulated positions determine where these points appear.
  const {portraitData,portraitMix,portraitBasis,portraitOrigin,targetCount,fieldCount}=field.uniforms;
  // One screen triangle shades the backdrop in the existing WebGL context.
  // The heart still consists exclusively of the point draws below.
  const seconds={value:0}, immersion={value:0}, aspect={value:1}, tall={value:false};
  const sway={value:new Float32Array(2)};
  const screen=new BufferGeometry();
  screen.setAttribute('position',new Attribute(new Float32Array([-1,-1,0, 3,-1,0, -1,3,0]),3));
  const backdrop=new Mesh(screen,shader(`
    out vec2 uv;
    void main(){
      vec2 p=position.xy;
      uv=vec2(.5+.5*p.x,.5-.5*p.y);
      gl_Position=vec4(p,0.,1.);
    }
  `,silk,{seconds,portraitMix,immersion,aspect,tall,sway}));
  backdrop.name='Satin light';
  backdrop.frustumCulled=false;
  backdrop.renderOrder=-1;
  scene.add(backdrop);
  let pointerX=0, pointerY=0;
  renderer.domElement.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse' && e.buttons && portraitMix.value>0) return;
    pointerX=e.clientX/innerWidth-.5;
    pointerY=e.clientY/innerHeight-.5;
  });
  renderer.domElement.addEventListener('pointerleave',()=>{pointerX=pointerY=0;});
  const specks=shader(`
    uniform highp sampler2D particles, portraitData;
    uniform float portraitMix,targetCount,fieldCount;
    uniform mat3 portraitBasis;
    uniform vec3 portraitOrigin;
    uniform float density;
    out vec3 tint;
    out float opacity, flash;
    void main(){
      int w=textureSize(particles,0).x;
      vec4 grain=texelFetch(particles,ivec2(gl_VertexID%w,gl_VertexID/w),0);
      vec3 subjectColor=vec3(1.);
      if(portraitMix>0.) {
        // Sample the same SOG centre and camera basis used by the full splat pass.
        int id=min(int(targetCount)-1,int((float(gl_VertexID)+.5)*targetCount/fieldCount));
        const int texelsPerSplat=4;
        int width=textureSize(portraitData,0).x;
        int start=id*texelsPerSplat;
        ivec2 uv=ivec2(start%width,start/width);
        vec3 centre=portraitOrigin+portraitBasis*texelFetch(portraitData,uv,0).xyz;
        subjectColor=texelFetch(portraitData,uv+ivec2(3,0),0).rgb;
        grain.xyz=mix(grain.xyz,centre,portraitMix);
      }
      vec4 view=modelViewMatrix*vec4(grain.xyz,1.);
      gl_Position=projectionMatrix*view;
      float h=fract(grain.w*.3151);
      float hue=fract(grain.w*.1518);
      float size=fract(grain.w*1.131);
      float phase=sin(age*(.63+1.46*hue)+h*97.);
      float flicker=.5+.5*phase;
      flash=step(.982,h)*pow(flicker,6.);
      float z=clamp(4.75/max(.1,-view.z),.44,3.5);
      gl_PointSize=clamp((1.72+4.9*size*size+30.*flash)*density*z,1.25,60.);
      tint=mix(vec3(.62,.042,.18),vec3(1.,.62,.46),hue);
      tint=mix(tint,vec3(1.,.99,.92),min(1.,smoothstep(.50,.84,h)+flash));
      tint=mix(tint,subjectColor,smoothstep(.28,.94,portraitMix));
      opacity=(.69+.31*flicker)*(.76+.24*size)*(1.-smoothstep(.68,.97,portraitMix));
    }
  `,`
    in vec3 tint;
    in float opacity,flash;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r2=dot(p,p);
      if(r2>1.)discard;
      float glow=exp(-6.8*r2);
      float ray=pow(max(0.,1.-abs(p.x*p.y)*14.),3.)*(1.-sqrt(r2));
      float a=mix(1.-smoothstep(.31,1.,r2),clamp(glow+ray,0.,1.),flash)*opacity;
      vec2 glint=p+vec2(.23,.28);
      vec3 pearl=tint*(1.03-.25*r2)+.65*exp(-13.*dot(glint,glint));
      color=vec4(clamp(pearl,0.,1.),min(1.,a*shimmer));
    }
  `,{particles:positions,density:pixels,portraitData,portraitMix,portraitBasis,portraitOrigin,targetCount,fieldCount});
  function points(count,material,name,order) {
    const g=new BufferGeometry();
    g.setAttribute('position',new Attribute(new Float32Array(count*3),3));
    const obj=new Points(g,material);
    obj.frustumCulled=false;
    obj.name=name;
    obj.renderOrder=order;
    scene.add(obj);
    return obj;
  }
  const swarm=points(field.displayedTarget.width*field.displayedTarget.height,specks,'Heart particles',2);
  const dust=shader(`
    uniform float density;
    uniform float portraitMix,immersion;
    uniform vec2 sway;
    out float opacity,blur,mixTint;
    void main(){
      uint k=uint(gl_VertexID)+13u;
      vec3 r=vec3((k*uvec3(2654435769u,2246822519u,3266489917u))>>8u)/16777216.;
      float theta=r.x*83.+age*.27;
      vec3 p=(r-.5)*vec3(8.,5.,5.);
      p.xy+=.11*vec2(sin(theta),cos(theta*.71));
      float h=fract(r.z*39.13);
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      float focus=abs(p.z);
      blur=step(.87,h);
      gl_PointSize=clamp((2.+5.*h*h+blur*(20.+focus*29.))*density*4.75/max(.1,-v.z),1.,176.);
      opacity=(.54+.28*sin(15.*r.z+theta*1.37))*(1.-.22*blur);
      mixTint=fract(81.*r.x);
      if(portraitMix>.01){
        vec2 sky=2.2*vec2(r.x,fract(r.y+.009*age*(.45+r.z)))-1.1;
        sky.x+=.057*sin(theta)+sway.x*.13*r.y;
        sky.y+=.025*cos(theta)+sway.y*.11*r.x;
        gl_Position=mix(gl_Position,vec4(sky,0.,1.),portraitMix);
        float glint=pow(.5+.5*cos(2.2*age+r.x*71.),4.);
        float small=2.4+2.7*h+step(.68,h)*glint*20.;
        gl_PointSize=mix(gl_PointSize,(blur>.5 ? 17.+73.*r.y : small)*density,portraitMix);
        opacity*=mix(1.,(.42+.55*glint)*(1.-.8*immersion),portraitMix);
      }
    }
  `,`
    in float opacity,blur,mixTint;
    uniform float portraitMix;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=length(p);
      if(r>1.) discard;
      float a=mix(1.-smoothstep(.09,1.,r),.45*(1.-smoothstep(.42,1.,r))+.19*exp(-90.*(r-.68)*(r-.68)),blur);
      float star=pow(max(0.,1.-19.*abs(p.x*p.y)),3.)*(1.-r);
      a=mix(a,max(star,exp(-18.*r*r)),portraitMix*(1.-blur));
      color=vec4(mix(vec3(1.,.88,.74),vec3(1.,1.,.98),mixTint),opacity*a);
    }
  `,{density:pixels,age:seconds,portraitMix,immersion,sway});
  const pearls=points(680,dust,'Pearl dust',1);
  // Glass blossoms, petals and graduated pearls in two moving strands.
  const gems=points(132,shader(`
    uniform float density,portraitMix,immersion;
    uniform vec2 sway;
    uniform bool tall;
    out float spin,kind,light,tilt;
    void main(){
      float id=float(gl_VertexID),u=fract(.618034*id+.073),v=fract(.754878*id+.31);
      float phase=u*6.283+age*(.17+.18*v);
      spin=phase;
      tilt=.72+.24*sin(phase);
      vec2 p;
      float size;
      kind=0.;
      if(id<84.){
        float f=mod(id,42.)/41.;
        float h=f*2.-1.;
        p=id<42. ? vec2(.16+f*.99,1.07-.68*f*f+.05*sin(f*9.+age*.2))
                 : vec2(-.15+f*.86,.39-.57*f+.081*cos(6.*f-age*.26));
        size=4.+8.*(1.-abs(h))+.9*sin(phase);
        if(mod(id,13.)==0.)size*=1.9;
      }else{
        p=vec2(u,fract(v+.5+age*.018*(.65+u))*1.22-.11);
        p+=vec2(.052*sin(phase),.037*cos(.81*phase));
        kind=mod(id,3.)==0.?0.:1.;
        size=9.+v*v*40.;
        if(id>=124.){
          kind=2.;
          p=vec2[8](vec2(.02,.68),vec2(.36,.115),vec2(.93,.86),vec2(.86,.20),
                    vec2(.45,.74),vec2(.74,.013),vec2(.06,.89),vec2(.365,.30))[int(id)-124];
          size=float[8](166.,91.,210.,74.,45.,127.,67.,34.)[int(id)-124];
          p+=.018*vec2(sin(phase),cos(phase*.72));
          spin*=.52;
        }
      }
      if(tall)p.y*=mix(.92,.57,portraitMix);
      p+=sway*(.023+.069*v);
      gl_Position=vec4(2.*p.x-1.,1.-2.*p.y,0.,1.);
      gl_PointSize=clamp(size*density*(tall?1.3:1.),1.,248.);
      float protect=1.-.77*exp2(-dot((p-vec2(.20,.61))*vec2(6.,4.),(p-vec2(.20,.61))*vec2(6.,4.)));
      vec2 photo=(p-vec2(.18,.22))*vec2(5.,5.5);
      light=(.68+.17*cos(phase))*protect*(1.-.94*immersion)*(1.-.8*portraitMix*exp2(-dot(photo,photo)));
    }
  `,`
    in float spin,kind,light,tilt;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float rr=dot(p,p);
      if(rr>=1.)discard;
      if(kind<.5){
        vec3 n=vec3(p,sqrt(1.-rr));
        float l=dot(n,normalize(vec3(-.42,-.58,.76)));
        vec3 base=mix(vec3(.69,.35,.46),vec3(1.,.98,.89),.5+.5*l);
        base+=vec3(.84)*pow(max(0.,l),26.)+.45*pow(1.-n.z,2.);
        base+=vec3(.25,.38,.5)*smoothstep(.53,.94,n.y);
        color=vec4(base,light*(1.-smoothstep(.78,1.,rr)));
        return;
      }
      float c=cos(spin),s=sin(spin);
      p=mat2(c,-s,s,c)*p;
      p.x/=tilt;
      float angle=atan(p.y,p.x);
      float petal=kind<1.5 ? 0. : abs(fract(angle*.795775+.5)-.5)*2.;
      if(kind<1.5)p.x*=2.22;
      float radius=length(p);
      float edge=.96-.51*pow(petal,2.6)-.12*exp2(-75.*petal*petal);
      float d=edge-radius;
      if(d<=0.)discard;
      vec3 pink=vec3(.92,.46,.62),white=vec3(1.,.986,.936);
      vec3 base=mix(pink,white,.22+.7*radius+.14*sin(8.*angle));
      float rim=.88*exp2(-d*d*1350.);
      float veins=pow(abs(cos(15.*angle)),12.)*.12;
      base=mix(base,white,rim+veins);
      if(kind>1.5)base=mix(vec3(1.,.78,.42),base,smoothstep(.055,.19,radius));
      color=vec4(base,light*smoothstep(0.,.055,d)*(.78-.30*radius+rim+veins));
    }
  `,{density:pixels,age:seconds,portraitMix,immersion,sway,tall}),'Sakura and nacre',1);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let blend=0, framingShift=0;
  function frame(t,dt,wallDt=0,framing=controls().framing) {
    const w=innerWidth, h=innerHeight, vertical=w<=h*.95;
    const focus=document.body.classList.contains('immersive');
    blend=reduced.matches?Number(focus):blend+(Number(focus)-blend)*.094;
    if(Math.abs(Number(focus)-blend)<.0002) blend=Number(focus);
    if(!reduced.matches && dt>0){
      // The particle simulation freezes while a SOG is open. Keep the light
      // moving on its own clock while respecting the viewer's pause button.
      seconds.value+=dt;
      const follow=1.-Math.exp(-dt*1.8);
      sway.value[0]+=(pointerX-sway.value[0])*follow;
      sway.value[1]+=(pointerY-sway.value[1])*follow;
    }
    aspect.value=w/h;
    tall.value=vertical;
    immersion.value=blend;
    const portrait=document.body.classList.contains('portrait');
    const full=document.body.classList.contains('full-length');
    const offsetX=(portrait ? (vertical ? .116 : .14) : (vertical ? 0 : .12))*(1-blend);
    const baseY=vertical ? -.175 : .048;
    // Compose into the right-hand spread on desktop or above the title on phones.
    let framed=portrait
      ? (vertical ? Math.min(.95,.42*h/w) : Math.min(.87,.64*w/h))
      : (vertical ? Math.min(.955,.45*h/w) : Math.min(.85,.60*w/h));
    // Tall phones have room for a closer head-and-shoulders view. Keep both
    // lobes of the wider particle heart visible at the same viewport width.
    const closeup=vertical && portrait && !full;
    const orbit=controls();
    const shot=portrait && full && !reference && framing;
    let lift=0;
    if(shot){
      // Scale by projected height, preserving space for the avatar rail and
      // the widest pose. Anchor the crown as the wheel changes distance.
      const fit=Math.min(1,w/h);
      const desired=vertical?shot.mobileHeight:shot.height;
      const widthLimit=(vertical ? .70 : .46)*w/h/shot.width;
      framed=Math.min(desired,widthLimit)/fit;
      const distance=camera.position.distanceTo(orbit.target);
      const scale=orbit.position0.distanceTo(orbit.target0)/distance;
      const height=framed*fit*scale;
      // On narrower spreads the language switch sits above the hairline.
      const desktopTop=w<1280 || w/h<1.32 ? .047+58/h : Math.max(.066,48/h);
      const top=vertical ? Math.max(.095,68/h) : desktopTop;
      lift=Math.max(0,top-.5+shot.crown*height-baseY);
    }
    // Keep the centre continuous while particles pass between two framings.
    if(reduced.matches)framingShift=lift;
    else if(wallDt>0)framingShift+=(lift-framingShift)*(1-Math.exp(-wallDt*9));
    if(Math.abs(framingShift-lift)<.0001)framingShift=lift;
    const offsetY=(baseY+framingShift)*(1-blend)+(full ? 0 : .025)*blend;
    let fullZoom=vertical ? 1.04 : .932;
    if(closeup)fullZoom=Math.min(1.32,.84*h/w);
    if(shot)fullZoom=Math.min(.94/Math.min(1,w/h),.88/shot.width);
    const zoom=framed+(fullZoom-framed)*blend;
    const offset=camera.view;
    if(!offset||offset.fullWidth!==w||offset.fullHeight!==h||offset.offsetX!==-offsetX*w||offset.offsetY!==-offsetY*h||camera.zoom!==zoom){
      camera.zoom=zoom;
      camera.setViewOffset(w,h,-offsetX*w,-offsetY*h,w,h);
    }
    if(dt>0) shimmer.value=1.+.14*Math.cos(window.aiMusicPhase?.() ?? 1.42*t);
    clock.value=t;
    pixels.value=Math.min(renderer.domElement.width,renderer.domElement.height)/820;
  }
  function draw(){
    swarm.visible=portraitMix.value<.97;
    backdrop.visible=pearls.visible=gems.visible=!reference || portraitMix.value<1;
    pearls.geometry.setDrawRange(0,Math.round(680-420*portraitMix.value));
    positions.value=field.displayedTarget.texture;
    swarm.geometry.setDrawRange(0,field.count);
    renderer.setRenderTarget(null);
    renderer.setClearColor(0,0);
    renderer.autoClear=true;
    renderer.render(scene,camera);
  }
  const portraitLayer=new RenderTarget(1,1,{depthBuffer:false});
  const strength={value:0};
  const filter=new Mesh(screen,shader(`
    out vec2 uv;
    void main(){gl_Position=vec4(position,1.);uv=.5*position.xy+.5;}
  `,beauty,{strength,portrait:{value:portraitLayer.texture}}));
  filter.frustumCulled=false;
  const control=document.getElementById('beauty');
  function drawPortrait(drawSplats,travel){
    strength.value=(control.valueAsNumber/100)*Math.max(0,1-4*Math.abs(travel));
    if(reference || !strength.value) return drawSplats();
    const {width,height}=renderer.domElement;
    portraitLayer.setSize(width,height);
    const clear=renderer.autoClear;
    try{
      renderer.setRenderTarget(portraitLayer);
      renderer.clear();
      drawSplats();
      renderer.setRenderTarget(null);
      renderer.autoClear=false;
      renderer.render(filter,camera);
    }finally{
      renderer.setRenderTarget(null);
      renderer.autoClear=clear;
    }
  }
  return {frame,draw,drawPortrait};
}
);
const aiStudio=buildAiStudio({
  Scene:Xt, BufferGeometry:Ct, Attribute:gi, Points:Hn, ShaderMaterial:Yt,
  GLSL3:Ot, renderer:St, camera:yt, controls:()=>ut, field:Je, Mesh:mt, RenderTarget:st,
  silk:"// The photo sits under the transparent WebGL canvas. Fade only the silk\n// during the first reveal, keeping the SOG pass above it at full contrast.\nin vec2 uv;\nuniform float seconds, portraitMix, immersion, aspect;\nuniform vec2 sway;\nuniform bool tall;\n\nfloat bell(float d) {\n  return exp2(-d*d);\n}\nfloat pool(vec2 p) {\n  return exp2(-dot(p,p));\n}\n\n// A translucent fold has a diffuse underside, a narrow reflected strip of\n// light, and a much softer highlight where its surface curls over.\nvec3 fold(vec3 paper, vec3 dye, float distanceToEdge, float along, float phase, float amount) {\n  float curl=.5+.5*cos(along*7.3+phase);\n  float d=distanceToEdge/(.064+.115*curl);\n  float veil=1.-smoothstep(-.25,.08,d);\n  float satin=bell((d+.83-.24*curl)*1.26);\n  float shade=.58*veil+.34*satin+.20*bell((d-.37)*2.1);\n  vec3 silk=mix(paper,dye,shade);\n  vec3 pearl=mix(vec3(1.,.856,.84),vec3(1.,.993,.929),curl);\n  float soft=bell((d+.31)*3.7)+.39*bell((d-1.07)*1.55);\n  float edge=bell(d*24.)*.68+bell(d*7.)*.48;\n  float thread=bell((d+.114+.092*curl)*48.);\n  float sheen=(.44+.56*curl)*(.70*soft+edge+.4*thread);\n  silk=mix(silk,pearl,min(1.,sheen));\n  silk+=vec3(.13,.115,.098)*bell(d*18.)*curl;\n  return mix(paper,silk,amount);\n}\n\n// Pearl-edged silk in the transparent space between photo and splats.\nvec4 lightVeil(vec2 p,float t){\n  float wave=.054*sin(5.*p.x+.53*t)+.038*sin(8.*p.x-.38*t);\n  float a=p.y-(tall?.45:.84)+.67*p.x*p.x-.28*p.x+wave;\n  float b=p.y-.31+.84*p.x-.46*p.x*p.x+.074*cos(4.*p.x+.40*t);\n  float c=p.x-.92+.12*cos(4.*p.y+.28*t)-.065*sin(7.*p.y-.38*t);\n  float luster=.5+.5*sin(8.*p.x-4.*p.y-.64*t);\n  vec3 champagne=vec3(.996,.765,.614);\n  vec3 pearl=vec3(1.,.987,.942);\n  vec3 fabric=fold(pearl,champagne,-a,p.x,.28*t,.94);\n  fabric=fold(fabric,vec3(.94,.61,.71),b,p.x,-.26*t,.87);\n  fabric=fold(fabric,vec3(.86,.70,.91),-c,p.y,-.29*t,.91);\n  vec3 d=vec3(a,b,c);\n  vec3 strands=exp2(-d*d*230000.);\n  vec3 broad=exp2(-d*d*60.);\n  float silk=dot(strands,vec3(.82,.63,.70))+dot(broad,vec3(.37,.36,.38));\n  float light=bell((p.x+.34*p.y-.60-.47*sin(.27*t))*5.);\n  // Fine gold lines on the inner face of each moving fold.\n  vec3 border=d+vec3(.035+.03*luster,-.018-.03*luster,.027);\n  float thread=dot(exp2(-border*border*500000.),vec3(.7));\n  float alpha=silk*(.73+.27*luster)+.16*light+thread;\n  vec3 metal=mix(vec3(.73,.415,.23),pearl,luster);\n  float photo=pool((p-vec2(.18,.22))*vec2(5.,5.5));\n  return vec4(mix(fabric,metal,min(1.,thread)),min(.91,alpha)*(1.-.8*immersion)*(1.-.89*photo));\n}\n\nvoid main(){\n  float t=seconds;\n  vec2 p=uv+.024*sway;\n  float reveal=smoothstep(0.,.92,portraitMix);\n  vec4 veil=lightVeil(uv+.075*sway,t);\n  if(reveal>=1.){color=veil;return;}\n  float cycle=t*.148;\n  // Three continuous phases within the same warm, pearlescent palette.\n  float apricot=smoothstep(-.1,.96,cos(cycle-2.09));\n  float lilac=smoothstep(-.1,.96,cos(cycle+2.09));\n  vec3 rose=mix(vec3(.91,.484,.585),vec3(.965,.635,.472),apricot);\n  rose=mix(rose,vec3(.758,.556,.822),lilac);\n  vec3 blush=mix(vec3(.996,.779,.773),vec3(1.,.83,.652),apricot);\n  blush=mix(blush,vec3(.963,.77,.866),lilac);\n  vec3 cream=mix(vec3(1.,.967,.910),vec3(1.,.951,.97),lilac);\n\n  float light=.47+.18*sin(5.7*p.x-2.6*p.y+.8*sin(.21*t))\n                  +.2*cos(4.8*p.y+3.9*p.x-.23*t);\n  vec3 base=mix(blush,cream,light);\n  vec2 centre=mix(tall?vec2(.50,.30):vec2(.62,.47),vec2(.5,.49),immersion);\n  vec2 subject=(uv-centre)*(tall?vec2(2.15,3.15):vec2(3.20,1.95));\n  float glow=pool(subject);\n  vec2 copyCentre=tall?vec2(.5,.774):vec2(.194,.52);\n  float copyLight=pool((uv-copyCentre)*(tall?vec2(1.8,4.75):vec2(3.6,2.2)))*(1.-immersion);\n  base=mix(base,cream,.68*glow+.25*copyLight);\n  float softbox=p.x+.46*p.y+.09*sin(t*.172+3.*p.y);\n  base+=vec3(.076,.067,.059)*(bell((softbox-.65)*7.)+.68*bell((softbox-1.21)*12.));\n\n  float x=p.x, y=p.y;\n  float curtain=(tall?.195:.326)+.08*sin(.194*t+.48);\n  float edgeA=y-curtain+(.81-.11*sin(t*.14))*x-.083*sin(6.*x-.173*t);\n  float edgeB=1.-y-(.03+.58*x*x*x+.083*sin(5.6*x+.155*t)+.064*cos(.227*t));\n  float edgeC=x+.60*(1.-y)-.26-.064*cos(4.7*y+.168*t);\n  float edgeD=1.-x+.61*y-.32-.081*sin(7.*y+.206*t);\n  vec3 fabric=fold(base,rose,edgeA,x,t*.36,.91);\n  fabric=fold(fabric,mix(rose,blush,.24),edgeA+.12-.12*cos(8.*x+.12*t),y,-.21*t,.58);\n  fabric=fold(fabric,mix(blush,rose,.49),edgeD,y+.42,-.27*t,.72);\n  fabric=fold(fabric,rose,edgeB,x+.14,-.30*t,.84);\n  fabric=fold(fabric,mix(rose,vec3(1.,.679,.60),.42),edgeB+.097+.086*sin(5.7*x+.17*t),x,.25*t,.74);\n  fabric=fold(fabric,mix(rose,blush,.3),edgeC,y,.33*t,.71);\n\n  // Reserve quiet, brighter space around the typography and the face.\n  float quiet=max(.86*copyLight,(.62+.36*portraitMix)*glow);\n  vec3 result=mix(fabric,mix(base,cream,.41),quiet);\n  float header=1.-smoothstep(.015,.159,uv.y);\n  float footer=smoothstep(.85,1.,uv.y);\n  result=mix(result,cream,.29*header+.23*footer);\n  float floorY=tall ? .327+min(.40*aspect,.189) : .886;\n  floorY=mix(floorY,.52+min(.42*aspect,.38),immersion);\n  float shadow=pool((uv-vec2(centre.x,floorY))*vec2(tall?4.6:6.75,34.));\n  result-=vec3(.035,.145,.115)*shadow*(1.-portraitMix);\n  // Subtle stationary dithering keeps the long soft gradients smooth.\n  float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;\n  float alpha=mix(1.,veil.a,reveal);\n  color=vec4(mix(result+grain*.006,veil.rgb,veil.a*reveal/max(alpha,.0001)),alpha);\n}\r\n",beauty:"in vec2 uv;\nuniform sampler2D portrait;\nuniform float strength;\n\nvoid main(){\n  vec4 base=texture(portrait,uv);\n  if(base.a<.002) discard;\n  vec3 src=base.rgb/base.a;\n  vec2 size=vec2(textureSize(portrait,0));\n  vec2 stepXY=clamp(size.y/860.,.75,2.)/size;\n  // Blend in straight RGB only after weighting each premultiplied tap.\n  vec3 sum=src, diffuse=src;\n  float w=1., norm=1.;\n  for(int k=0;k<8;k++){\n    float t=float(k)*.78539816;\n    vec2 axis=vec2(cos(t),sin(t))*stepXY;\n    vec4 s=texture(portrait,uv+axis*(1.5+mod(float(k),2.)*1.25));\n    vec3 d=s.rgb-src*s.a;\n    float f=exp2(-dot(d,d)*65.);\n    sum+=s.rgb*f;\n    w+=s.a*f;\n    vec4 wide=texture(portrait,uv+axis*6.);\n    diffuse+=wide.rgb;\n    norm+=wide.a;\n  }\n  float y=dot(src,vec3(.299,.587,.114));\n  float warm=smoothstep(.016,.13,src.r-src.b)*smoothstep(.0,.062,src.r-src.g);\n  float skin=warm*smoothstep(.29,.60,y)*(1.-smoothstep(.86,.99,y));\n  vec3 smoothRGB=mix(src,sum/w,.82*skin);\n  vec3 soft=diffuse/norm;\n  vec3 lift=(1.-smoothRGB)*(.26*skin*vec3(1.,.90,.91)+.19*soft*soft);\n  vec3 result=mix(src,smoothRGB+lift,strength*smoothstep(.45,.97,base.a));\n  color=vec4(result,base.a);\n}\n"
});
var dv=!0,pT=R0(St,Je);w0(({time:i,dt:e})=>{St.info.reset();let t=performance.now();!Xc.engaged&&!Ye.active&&on()&&h0(t-qr),on()&&!document.hidden&&(eh+=(t-qr)/1e3),qr=t;let n=eh/18,s=Math.floor(n)%6;Je.simUniforms.ribbonTransition.value.set(s,(s+1)%6,uv(n%1,2/3)),ii.update(yt);let r=Math.min(1,.25+.3*Lt.turbulence*Math.sqrt(ne.pace())*(.5+ne.flow())/1.2);ii.swarm(r,Math.min(1,Je.simUniforms.pulseAmp.value*2),Ht.center);let a=performance.now(),o=Math.min(.1,(a-ov)/1e3);ov=a;let l=1-Math.exp(-o*2.5);on()||Sv(o);let c=Ws[ne.palette()]??Ws.pollen,h=eh/14,u=(Math.floor(h)+uT)%Kc.length,d=Kc[(u+1)%Kc.length],f=uv(h%1,.42);if(yn.forEach((v,y)=>v.copy(Kc[u][y]).lerp(d[y],f)),t>=ef){ef=t+100;let v="#"+yn[0].getHexString();v!==cv&&(document.documentElement.style.setProperty("--field-accent",v),cv=v)}let p=Math.max(0,f-Jd);Jd=f;let x=Je.simUniforms,g=Je.uniforms;lf(),ja+=e*2;let m=Math.floor(ja/Oi),b=pi.quality==="low"?2:4;m>b&&(m=b,ja=b*Oi),ja-=m*Oi,Ji+=((ne.look()==="microscope"?1:0)-Ji)*(1-Math.exp(-o*3)),g.microscope.value=Ji,g.changeAge.value+=o/Math.sqrt(ys),g.colonyAge.value+=o,g.translucency.value=ne.translucency(),g.detail.value=ne.detail(),pi.saturation=1.45*(1-Ji),pi.contrast=1.08+.22*Ji,pi.background.copy(yn[2]).multiplyScalar(.48).lerp(sT,Ji),rf.style.opacity=String(Ji*.9),Yd.strength=Lt.halo*(1-Ji),Qi.beam=.65*Lt.beam*(1-Ji),Qi.haze=Lt.haze*(1-Ji),Qi.dust=Lt.dust*(1-.7*Ji),Qi.color.copy(yn[0]).lerp(rT.setRGB(1,1,1),Ji),Qi.centre.copy(ut.target),Qi.time=i;let S=.035*ne.focusBlur();if(jS(o),QS(o),pi.dof.focus=at.value,pi.dof.aperture=S,Qi.dustAfterFocus=S>0,Qi.lens.aperture=S,Qi.lens.focus=pi.dof.focus,Yd.color.copy(yn[1]),x.sorting.value=ne.sorting(),Je.count=ne.spores(),!Xc.engaged||!Je.uniforms.tPos.value){lT(e);for(let v=0;v<m;v++)Mv();m===0&&Je.step(0,Kd,Zd),Je.interpolate(ja/Oi,m>0||e>0),Xc.engaged&&Je.updateLight()}g.shutter.value=Lt.blur;let w=ne.blur()>0;w!==sv&&(pi.motionBlur=sv=w);if(ut.update(),!on()){let v=rh.map(y=>ne[y]()).join()+of.map(y=>Lt[y].toFixed(4)).join()+yn.map(y=>y.getHexString()).join()+Ji.toFixed(4);(v!==lv||Je.uniforms.changeAge.value<8||Je.uniforms.colonyAge.value<4||Vt.shown!==ne.colonies())&&(Gd=20),lv=v,Gd>0&&(Gd--,pi.markMoving())}aiStudio.frame(Kd,e,o),Xc.engaged?Xc.render(St,oh,i,Qi):aiStudio.draw(),pT(),dv&&(dv=!1,St.domElement.dispatchEvent(new Event("scene-ready"))),Hd++,Zc+=o,Zc>.5&&(nh.fps.set(Math.round(Hd/Zc)),nh.spores.set(Je.count),Zc=0,Hd=0)});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*! guspira v0.2.0 — A reactive GUI toolkit for creative coding sketches
 * https://github.com/spite/guspira
 * MIT License, Copyright (c) 2026 Jaume Sanchez
 */

})().catch(error=>{console.error(error);const s=document.querySelector("#status");s.hidden=false;s.textContent="粒子场需要支持 WebGL 2 的浏览器和图形加速。";document.querySelector("#field").dispatchEvent(new Event("scene-error"));});