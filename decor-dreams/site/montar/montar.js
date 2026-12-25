var Qs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kd=0,zh=1,ef=2;var Js=1,tf=2,Br=3,Ts=0,rn=1,qt=2,Ji=0,Or=1,Za=2,kh=3,Vh=4,zl=5;var Ki=100,nf=101,sf=102,rf=103,af=104,of=200,Ya=201,lf=202,cf=203,Gh=204,Hh=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,_f=213,xf=214,al=0,ol=1,ll=2,Mr=3,cl=4,hl=5,ul=6,dl=7,kl=0,yf=1,vf=2,ci=0,Wh=1,Xh=2,qh=3,ja=4,Zh=5,Yh=6,jh=7;var $h=300,es=301,Es=302,$a=303,Ja=304,_s=1e3,ri=1001,br=1002,Wt=1003,Vl=1004;var Jh=1005;var _n=1006,Mf=1007;var Ks=1008;var Vn=1009,Kh=1010,eu=1011,zr=1012,Gl=1013,bi=1014,Ln=1015,Gn=1016,Hl=1017,Wl=1018,er=1020,tu=35902,nu=35899,iu=1021,su=1022,Si=1023,Di=1026,Ni=1027,Xl=1028,ql=1029,ws=1030,Zl=1031;var Yl=1033,Ka=33776,eo=33777,to=33778,no=33779,jl=35840,$l=35841,Jl=35842,Kl=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,io=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,yc=37821,vc=36492,Mc=36494,bc=36495,Sc=36283,Qc=36284,so=36285,Ac=36286;var ga=2300,fl=2301,sl=2302,Qh=2303,Ah=2400,Th=2401,Eh=2402;var bf=3200;var ro=0,Sf=1,ts="",nn="srgb",_a="srgb-linear",xa="linear",wt="srgb";var rl=7680;var Qf=519,Af=512,Tf=513,Ef=514,ru=515,wf=516,Cf=517,au=518,ou=519,Rf=35044;var lu="300 es",ai=2e3,Sr=2001;function g0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_0.Float16Array=Float16Array);function x0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=ya("canvas");return i.style.display="block",i}var ld={},Qr=null;function cu(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function If(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=If(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=If(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ii(...i){let e=i.join(" ");e in ld||(ld[e]=!0,it(...i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff={[al]:al,[ll]:ul,[cl]:cl,[Mr]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:Mr},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,da=Math.PI/180,Gs=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function hu(i,e){return(i%e+e)%e}function y0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function v0(i,e,t){return i!==e?(t-i)/(e-i):0}function fa(i,e,t){return(1-t)*i+t*e}function M0(i,e,t,n){return fa(i,e,1-Math.exp(-t*n))}function b0(i,e=1){return e-Math.abs(hu(i,e*2)-e)}function S0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function A0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function T0(i,e){return i+Math.random()*(e-i)}function E0(i){return i*(.5-Math.random())}function w0(i){i!==void 0&&(cd=i);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C0(i){return i*da}function R0(i){return i*Gs}function P0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function I0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function D0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var hi={DEG2RAD:da,RAD2DEG:Gs,generateUUID:tr,clamp:ft,euclideanModulo:hu,mapLinear:y0,inverseLerp:v0,lerp:fa,damp:M0,pingpong:b0,smoothstep:S0,smootherstep:Q0,randInt:A0,randFloat:T0,randFloatSpread:E0,seededRandom:w0,degToRad:C0,radToDeg:R0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:ao,setQuaternionFromProperEuler:D0,normalize:Nf,denormalize:Lf},de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new P,hd=new yt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],S=s[1],T=s[4],b=s[7],D=s[2],y=s[5],_=s[8];return r[0]=a*x+o*S+l*D,r[3]=a*g+o*T+l*y,r[6]=a*m+o*b+l*_,r[1]=c*x+h*S+u*D,r[4]=c*g+h*T+u*y,r[7]=c*m+h*b+u*_,r[2]=d*x+f*S+p*D,r[5]=d*g+f*T+p*y,r[8]=d*m+f*b+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new tt,ud=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var bt=F0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=ya("canvas")),ar.width=e.width,ar.height=e.height;let s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},L0=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eh(s[a].image)):r.push(eh(s[a]))}else r=eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var N0=0,th=new P,In=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=_n,a=Ks,o=Si,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=tr(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=$h;In.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,D=(m+1)/2,y=(h+d)/4,_=(u+x)/4,A=(p+g)/4;return T>b&&T>D?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=_/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=_/r,s=A/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,B0)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),fs.crossVectors(n,qn),fs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),fs.crossVectors(n,qn)),fs.normalize(),To.crossVectors(qn,fs),s[0]=fs.x,s[4]=To.x,s[8]=qn.x,s[1]=fs.y,s[5]=To.y,s[9]=qn.y,s[2]=fs.z,s[6]=To.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],S=n[3],T=n[7],b=n[11],D=n[15],y=s[0],_=s[4],A=s[8],U=s[12],N=s[1],W=s[5],$=s[9],O=s[13],K=s[2],ne=s[6],ue=s[10],ie=s[14],he=s[3],X=s[7],ge=s[11],Te=s[15];return r[0]=a*y+o*N+l*K+c*he,r[4]=a*_+o*W+l*ne+c*X,r[8]=a*A+o*$+l*ue+c*ge,r[12]=a*U+o*O+l*ie+c*Te,r[1]=h*y+u*N+d*K+f*he,r[5]=h*_+u*W+d*ne+f*X,r[9]=h*A+u*$+d*ue+f*ge,r[13]=h*U+u*O+d*ie+f*Te,r[2]=p*y+x*N+g*K+m*he,r[6]=p*_+x*W+g*ne+m*X,r[10]=p*A+x*$+g*ue+m*ge,r[14]=p*U+x*O+g*ie+m*Te,r[3]=S*y+T*N+b*K+D*he,r[7]=S*_+T*W+b*ne+D*X,r[11]=S*A+T*$+b*ue+D*ge,r[15]=S*U+T*O+b*ie+D*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],S=l*f-c*d,T=o*f-c*u,b=o*d-l*u,D=a*f-c*h,y=a*d-l*h,_=a*u-o*h;return t*(x*S-g*T+m*b)-n*(p*S-g*D+m*y)+s*(p*T-x*D+m*_)-r*(p*b-x*y+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],S=t*o-n*a,T=t*l-s*a,b=t*c-r*a,D=n*l-s*o,y=n*c-r*o,_=s*c-r*l,A=h*x-u*p,U=h*g-d*p,N=h*m-f*p,W=u*g-d*x,$=u*m-f*x,O=d*m-f*g,K=S*O-T*$+b*W+D*N-y*U+_*A;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/K;return e[0]=(o*O-l*$+c*W)*ne,e[1]=(s*$-n*O-r*W)*ne,e[2]=(x*_-g*y+m*D)*ne,e[3]=(d*y-u*_-f*D)*ne,e[4]=(l*N-a*O-c*U)*ne,e[5]=(t*O-s*N+r*U)*ne,e[6]=(g*b-p*_-m*T)*ne,e[7]=(h*_-d*b+f*T)*ne,e[8]=(a*$-o*N+c*A)*ne,e[9]=(n*N-t*$-r*A)*ne,e[10]=(p*y-x*b+m*S)*ne,e[11]=(u*b-h*y-f*S)*ne,e[12]=(o*U-a*W-l*A)*ne,e[13]=(t*W-n*U+s*A)*ne,e[14]=(x*T-p*D-g*S)*ne,e[15]=(h*D-u*T+d*S)*ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,S=l*c,T=l*h,b=l*u,D=n.x,y=n.y,_=n.z;return s[0]=(1-(x+m))*D,s[1]=(f+b)*D,s[2]=(p-T)*D,s[3]=0,s[4]=(f-b)*y,s[5]=(1-(d+m))*y,s[6]=(g+S)*y,s[7]=0,s[8]=(p+T)*_,s[9]=(g-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Sr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new P,pi=new _t,U0=new P(0,0,0),B0=new P(1,1,1),fs=new P,To=new P,qn=new P,fd=new _t,pd=new yt,Ct=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ct.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,md=new P,lr=new yt,Vi=new _t,Eo=new P,sa=new P,z0=new P,k0=new yt,gd=new P(1,0,0),_d=new P(0,1,0),xd=new P(0,0,1),yd={type:"added"},V0={type:"removed"},cr={type:"childadded",child:null},nh={type:"childremoved",child:null},ih=!0,sh=!0,jt=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Ct,n=new yt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new tt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=ih,this.matrixWorldAutoUpdate=sh,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(sa,Eo,this.up):Vi.lookAt(Eo,sa,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Vi),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),cr.child=e,this.dispatchEvent(cr),cr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh=e}};jt.DEFAULT_UP=new P(0,1,0);var It=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=hu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rh(a,r,e+1/3),this.g=rh(a,r,e),this.b=rh(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return bt.workingToColorSpace(Tn.copy(this),e),Math.round(ft(Tn.r*255,0,255))*65536+Math.round(ft(Tn.g*255,0,255))*256+Math.round(ft(Tn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=nn){bt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Bs),mi.s===0&&(mi.h=Bs.h),Bs.s===0&&(Bs.h=mi.h);let n=fa(mi.h,Bs.h,t),s=fa(mi.s,Bs.s,t),r=fa(mi.l,Bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ge;Ge.NAMES=Uf;var xs=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ct,this.environmentIntensity=1,this.environmentRotation=new Ct,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new P,Gi=new P,ah=new P,Hi=new P,hr=new P,ur=new P,vd=new P,oh=new P,lh=new P,ch=new P,hh=new Nt,uh=new Nt,dh=new Nt,Ma=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),Gi.subVectors(n,t),ah.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Gi),l=gi.dot(ah),c=Gi.dot(Gi),h=Gi.dot(ah),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hh.setScalar(0),uh.setScalar(0),dh.setScalar(0),hh.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),Gi.subVectors(e,t),gi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),gi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,n),ur.subVectors(r,n),oh.subVectors(e,n);let l=hr.dot(oh),c=ur.dot(oh);if(l<=0&&c<=0)return t.copy(n);lh.subVectors(e,s);let h=hr.dot(lh),u=ur.dot(lh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(hr,a);ch.subVectors(e,r);let f=hr.dot(ch),p=ur.dot(ch);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ur,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return vd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(vd,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(hr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ra),Co.subVectors(this.max,ra),dr.subVectors(e.a,ra),fr.subVectors(e.b,ra),pr.subVectors(e.c,ra),!fh(H0,dr,fr,pr,Co)))return!1;ps.subVectors(fr,dr),ms.subVectors(pr,fr),Os.subVectors(dr,pr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return fh(t,dr,fr,pr,Co)?(Ro.crossVectors(ps,ms),t=[Ro.x,Ro.y,Ro.z],fh(t,dr,fr,pr,Co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new P,new P,new P,new P,new P,new P,new P,new P],_i=new P,wo=new Fi,dr=new P,fr=new P,pr=new P,ps=new P,ms=new P,Os=new P,ra=new P,Co=new P,Ro=new P,zs=new P,H0=[1,0,0,0,1,0,0,0,1];function fh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new P,Po=new de,W0=0,gn=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}};var wr=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},X0=new Fi,aa=new P,ph=new P,Li=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(ph)),this.expandByPoint(aa.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q0=0,si=new _t,mh=new jt,mr=new P,Zn=new Fi,oa=new Fi,Ri=new P,Io=new P,Do=new P,Rt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?Cr:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Zn.min),Do.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Do)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Io.addVectors(Zn.min,oa.min),Do.addVectors(Zn.max,oa.max),Zn.expandByPoint(Io),Zn.expandByPoint(Do)):(Zn.expandByPoint(oa.min),Zn.expandByPoint(oa.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(e,c),Ri.add(mr)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new P,l[U]=new P;let h=new P,u=new P,d=new P,f=new de,p=new de,x=new de,g=new P,m=new P;function S(U,N,W){c[U]=c[N]=c[W]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,W),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,N),x.fromBufferAttribute(r,W),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let $=1/(p.x*x.y-x.x*p.y);isFinite($)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar($),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar($),o[U].add(g),o[N].add(g),o[W].add(g),l[U].add(m),l[N].add(m),l[W].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,N=T.length;U<N;++U){let W=T[U],$=W.start,O=W.count;for(let K=$,ne=Math.min(e.count,$+O);K<ne;K+=3)S(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let b=new P,D=new P,y=new P,_=new P;function A(U){y.fromBufferAttribute(s,U),_.copy(y);let N=o[U];b.copy(N),b.sub(y.multiplyScalar(y.dot(N))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),D.crossVectors(_,N);let $=D.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,$)}for(let U=0,N=n.count;U<N;++U)c[U]&&A(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new gn(d,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gh=new P,Z0=new P,Y0=new tt,Pn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gh.subVectors(n,t).cross(Z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y0.getNormalMatrix(e),s=this.coplanarPoint(gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},j0=0,oi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Or,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Hh,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new P,_h=new P,Fo=new P,Lo=new P,Yi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_h.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(_h);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=Lo.dot(this.direction),l=-Lo.dot(Fo),c=Lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_h).addScaledVector(Fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,S=n.y-a.y,T=n.z-a.z,b=Math.abs(l),D=Math.abs(c),y=Math.abs(h),_,A,U,N,W,$,O,K,ne,ue,ie,he;if(b>=D&&b>=y?(U=l,$=u,ne=p,he=m,l>=0?(_=c,A=h,N=d,W=f,O=x,K=g,ue=S,ie=T):(_=h,A=c,N=f,W=d,O=g,K=x,ue=T,ie=S)):D>=y?(U=c,$=d,ne=x,he=S,c>=0?(_=h,A=l,N=f,W=u,O=g,K=p,ue=T,ie=m):(_=l,A=h,N=u,W=f,O=p,K=g,ue=m,ie=T)):(U=h,$=f,ne=g,he=T,h>=0?(_=l,A=c,N=u,W=d,O=p,K=x,ue=m,ie=S):(_=c,A=l,N=d,W=u,O=x,K=p,ue=S,ie=m)),U===0)return null;let X=_/U,ge=A/U,Te=1/U,Fe=N-X*$,je=W-ge*$,pe=O-X*ne,Ce=K-ge*ne,J=ue-X*he,ae=ie-ge*he,v=J*Ce-ae*pe,R=Fe*ae-je*J,w=pe*je-Ce*Fe;if(s){if(v<0||R<0||w<0)return null}else if((v<0||R<0||w<0)&&(v>0||R>0||w>0))return null;let F=v+R+w;if(F===0)return null;let oe=Te*(v*$+R*ne+w*he);return(F>0?oe<0:oe>0)?null:this.at(oe/F,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new _t,ks=new Yi,No=new Li,bd=new P,Uo=new P,Bo=new P,Oo=new P,Sd=new P,Qd=new P,Ad=new P,zo=new de,ko=new de,Vo=new de,xh=new Nt,Go=new Nt,Td=new P,Ho=new P,ht=class extends jt{constructor(e=new Rt,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(xh.fromBufferAttribute(a[c],t),o?Go.addScaledVector(xh,u):Go.addScaledVector(xh.sub(n),u))}n.add(Go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(No.containsPoint(ks.origin)===!1&&(ks.intersectSphere(No,bd)===null||ks.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(Md.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,D=T;b<D;b+=3){let y=o.getX(b),_=o.getX(b+1),A=o.getX(b+2);s=Wo(this,m,e,n,c,h,u,y,_,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);s=Wo(this,a,e,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,D=T;b<D;b+=3){let y=b,_=b+1,A=b+2;s=Wo(this,m,e,n,c,h,u,y,_,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,T=g+1,b=g+2;s=Wo(this,a,e,n,c,h,u,S,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $0(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:i}}function Wo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Uo),i.getVertexAttribute("position",l,Bo),i.getVertexAttribute("position",c,Oo);let h=$0(i,e,t,n,Uo,Bo,Oo,Td);if(h){let u=new P;Ma.getBarycoord(Td,Uo,Bo,Oo,u),s&&(i.getVertexAttribute("uv",o,zo),i.getVertexAttribute("uv",l,ko),i.getVertexAttribute("uv",c,Vo),h.uv=new de().addScaledVector(zo,u.x).addScaledVector(ko,u.y).addScaledVector(Vo,u.z)),r&&(i.getVertexAttribute("uv1",o,zo),i.getVertexAttribute("uv1",l,ko),i.getVertexAttribute("uv1",c,Vo),h.uv1=new de().addScaledVector(zo,u.x).addScaledVector(ko,u.y).addScaledVector(Vo,u.z)),a&&(i.getVertexAttribute("normal",o,Sd),i.getVertexAttribute("normal",l,Qd),i.getVertexAttribute("normal",c,Ad),h.normal=new P().addScaledVector(Sd,u.x).addScaledVector(Qd,u.y).addScaledVector(Ad,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Ma.getNormal(Uo,Bo,Oo,d.normal),h.face=d,h.barycoord=u}return h}var ba=class extends In{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Wt,h=Wt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new _t,Ed=new _t,Xo=[],wd=new Fi,J0=new _t,la=new ht,ca=new Li,jn=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),wd.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ca.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Ed.multiplyMatrices(n,gr),la.matrixWorld=Ed,la.raycast(e,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(s*this.count),s,this.count,Xl,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new Li,K0=new de(.5,.5),qo=new P,ys=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],T=r[13],b=r[14],D=r[15];if(s[0].setComponents(c-a,f-h,m-p,D-S).normalize(),s[1].setComponents(c+a,f+h,m+p,D+S).normalize(),s[2].setComponents(c+o,f+u,m+x,D+T).normalize(),s[3].setComponents(c-o,f-u,m-x,D-T).normalize(),n)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,m-g,D-b).normalize();else if(s[4].setComponents(c-l,f-d,m-g,D-b).normalize(),t===ai)s[5].setComponents(c+l,f+d,m+g,D+b).normalize();else if(t===Sr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=K0.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new _t,_l=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Sa=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new P,yl=new P,Rd=new _t,ha=new Yi,Zo=new Li,yh=new P,Pd=new P,vl=class extends jt{constructor(e=new Rt,t=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xl.fromBufferAttribute(t,s-1),yl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xl.distanceTo(yl);e.setAttribute("lineDistance",new rt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;Rd.copy(s).invert(),ha.copy(e.ray).applyMatrix4(Rd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),S=h.getX(x+1),T=Yo(this,e,ha,l,m,S,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Yo(this,e,ha,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Yo(this,e,ha,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Yo(this,e,ha,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),yl.fromBufferAttribute(o,r),t.distanceSqToSegment(xl,yl,yh,Pd)>n)return;yh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:Pd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Id=new P,Dd=new P,Ml=class extends vl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Id.fromBufferAttribute(t,s),Dd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Id.distanceTo(Dd);e.setAttribute("lineDistance",new rt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vs=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new _t,wh=new Yi,jo=new Li,$o=new P,Hs=class extends jt{constructor(e=new Rt,t=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Fd.copy(s).invert(),wh.copy(e.ray).applyMatrix4(Fd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);$o.fromBufferAttribute(u,g),Ld($o,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)$o.fromBufferAttribute(u,p),Ld($o,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ld(i,e,t,n,s,r,a){let o=wh.distanceSqToPoint(i);if(o<t){let l=new P;wh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qa=class extends In{constructor(e=[],t=es,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yi=class extends In{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends In{constructor(e,t,n=bi,s,r,a,o=Wt,l=Wt,c,h=Di,u=1){if(h!==Di&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends ji{constructor(e,t=bi,n=es,s,r,a=Wt,o=Wt,l,c=Di){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ta=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function p(x,g,m,S,T,b,D,y,_,A,U){let N=b/_,W=D/A,$=b/2,O=D/2,K=y/2,ne=_+1,ue=A+1,ie=0,he=0,X=new P;for(let ge=0;ge<ue;ge++){let Te=ge*W-O;for(let Fe=0;Fe<ne;Fe++){let je=Fe*N-$;X[x]=je*S,X[g]=Te*T,X[m]=K,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=y>0?1:-1,h.push(X.x,X.y,X.z),u.push(Fe/_),u.push(1-ge/A),ie+=1}}for(let ge=0;ge<A;ge++)for(let Te=0;Te<_;Te++){let Fe=d+Te+ne*ge,je=d+Te+ne*(ge+1),pe=d+(Te+1)+ne*(ge+1),Ce=d+(Te+1)+ne*ge;l.push(Fe,je,Ce),l.push(je,pe,Ce),he+=6}o.addGroup(f,he,U),f+=he,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ea=class i extends Rt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,g=new P,m=new P;for(let S=0;S<=p;S++){let T=0,b=0,D=0,y=0;if(S<=n){let U=S/n,N=U*Math.PI/2;b=-h-e*Math.cos(N),D=e*Math.sin(N),y=-e*Math.cos(N),T=U*u}else if(S<=n+r){let U=(S-n)/r;b=-h+U*t,D=e,y=0,T=u+U*d}else{let U=(S-n-r)/n,N=U*Math.PI/2;b=h+e*Math.sin(N),D=e*Math.cos(N),y=e*Math.sin(N),T=u+d+U*u}let _=Math.max(0,Math.min(1,T/f)),A=0;S===0?A=-.5/s:S===p&&(A=.5/s);for(let U=0;U<=s;U++){let N=U/s,W=N*Math.PI*2,$=Math.sin(W),O=Math.cos(W);m.x=-D*O,m.y=b,m.z=D*$,o.push(m.x,m.y,m.z),g.set(-D*O,y,D*$),g.normalize(),l.push(g.x,g.y,g.z),c.push(N+A,_)}if(S>0){let U=(S-1)*x;for(let N=0;N<s;N++){let W=U+N,$=U+N+1,O=S*x+N,K=S*x+N+1;a.push(W,$,O),a.push($,K,O)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wa=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function S(){let b=new P,D=new P,y=0,_=(t-e)/n;for(let A=0;A<=r;A++){let U=[],N=A/r,W=N*(t-e)+e;for(let $=0;$<=s;$++){let O=$/s,K=O*l+o,ne=Math.sin(K),ue=Math.cos(K);D.x=W*ne,D.y=-N*n+g,D.z=W*ue,u.push(D.x,D.y,D.z),b.set(ne,_,ue).normalize(),d.push(b.x,b.y,b.z),f.push(O,1-N),U.push(p++)}x.push(U)}for(let A=0;A<s;A++)for(let U=0;U<r;U++){let N=x[U][A],W=x[U+1][A],$=x[U+1][A+1],O=x[U][A+1];(e>0||U!==0)&&(h.push(N,W,O),y+=3),(t>0||U!==r-1)&&(h.push(W,$,O),y+=3)}c.addGroup(m,y,0),m+=y}function T(b){let D=p,y=new de,_=new P,A=0,U=b===!0?e:t,N=b===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,g*N,0),d.push(0,N,0),f.push(.5,.5),p++;let W=p;for(let $=0;$<=s;$++){let K=$/s*l+o,ne=Math.cos(K),ue=Math.sin(K);_.x=U*ue,_.y=g*N,_.z=U*ne,u.push(_.x,_.y,_.z),d.push(0,N,0),y.x=ne*.5+.5,y.y=ue*.5*N+.5,f.push(y.x,y.y),p++}for(let $=0;$<s;$++){let O=D+$,K=W+$;b===!0?h.push(K,K+1,O):h.push(K+1,K,O),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ws=class i extends Bn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new _t;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends Pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Nd=new P,Ud=new P,vh=new du,Mh=new du,bh=new du,li=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),c=Ud);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),vh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Mh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),bh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vh.calc(l),Mh.calc(l),bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function e1(i,e){let t=1-i;return t*t*e}function t1(i,e){return 2*(1-i)*i*e}function n1(i,e){return i*i*e}function pa(i,e,t,n){return e1(i,e)+t1(i,t)+n1(i,n)}function i1(i,e){let t=1-i;return t*t*t*e}function s1(i,e){let t=1-i;return 3*t*t*i*e}function r1(i,e){return 3*(1-i)*i*i*e}function a1(i,e){return i*i*i*e}function ma(i,e,t,n,s){return i1(i,e)+s1(i,t)+r1(i,n)+a1(i,s)}var Ca=class extends $n{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,s.x,r.x,a.x,o.x),ma(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends $n{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(e,s.x,r.x,a.x,o.x),ma(e,s.y,r.y,a.y,o.y),ma(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends $n{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends $n{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends $n{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(e,s.x,r.x,a.x),pa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vi=class extends $n{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(e,s.x,r.x,a.x),pa(e,s.y,r.y,a.y),pa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Bd(o,l.x,c.x,h.x,u.x),Bd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:li,CubicBezierCurve:Ca,CubicBezierCurve3:Sl,EllipseCurve:Pr,LineCurve:Ra,LineCurve3:Ql,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:vi,SplineCurve:Ia}),Tl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},On=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ca(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Pr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fn=class extends On{constructor(e){super(e),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new On().fromJSON(s))}return this}};function o1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=d1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function Bf(i,e,t,n,s){let r;if(s===S1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Od(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Od(a/n|0,i[a],i[a+1],r);return r&&Ir(r,r.next)&&(La(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Ht(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?c1(i,n,s,r):l1(i)){e.push(l.i,i.i,c.i),La(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=h1(Xs(i),e),Da(i,e,t,n,s,r,2)):a===2&&u1(i,e,t,n,s,r):Da(Xs(i),e,t,n,s,r,1);break}}}function l1(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ua(s,o,r,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function c1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=Ch(f,p,e,t,n),S=Ch(x,g,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=S;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&ua(o,h,l,u,c,d,T.x,T.y)&&Ht(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&ua(o,h,l,u,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&ua(o,h,l,u,c,d,T.x,T.y)&&Ht(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&ua(o,h,l,u,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function h1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ir(n,s)&&zf(n,t,t.next,s)&&Fa(n,s)&&Fa(s,n)&&(e.push(n.i,t.i,s.i),La(t),La(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function u1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v1(a,o)){let l=kf(a,o);a=Xs(a,a.next),l=Xs(l,l.next),Da(a,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function d1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Bf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(y1(c))}s.sort(f1);for(let r=0;r<s.length;r++)t=p1(s[r],t);return t}function f1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function p1(i,e){let t=m1(i,e);if(!t)return e;let n=kf(t,i);return Xs(n,n.next),Xs(t,t.next)}function m1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Fa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&g1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function g1(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function _1(i,e,t,n){let s=i;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,x1(s)}function x1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ch(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function y1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Of(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ua(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Of(i,e,t,n,s,r,a,o)}function v1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!M1(i,e)&&(Fa(i,e)&&Fa(e,i)&&b1(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||Ir(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function zf(i,e,t,n){let s=Ko(Ht(i,e,t)),r=Ko(Ht(i,e,n)),a=Ko(Ht(t,n,i)),o=Ko(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&Jo(i,t,e)||r===0&&Jo(i,n,e)||a===0&&Jo(t,i,n)||o===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function M1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fa(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function b1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kf(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Od(i,e,t,n){let s=Rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function La(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ph=class{static triangulate(e,t,n=2){return o1(e,t,n)}},Yn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zd(e),kd(n,e);let a=e.length;t.forEach(zd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,kd(n,t[l]);let o=Ph.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qs=class i extends Rt{constructor(e=new Fn([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Q1,T,b=!1,D,y,_,A;if(m){T=m.getSpacedPoints(h),b=!0,d=!1;let C=m.isCatmullRomCurve3?m.closed:!1;D=m.computeFrenetFrames(h,C),y=new P,_=new P,A=new P}d||(g=0,f=0,p=0,x=0);let U=o.extractPoints(c),N=U.shape,W=U.holes;!Yn.isClockWise(N)&&(N=N.reverse());for(let C=0,B=W.length;C<B;C++){let z=W[C];Yn.isClockWise(z)&&(W[C]=z.reverse())}function O(C){let z=10000000000000001e-36,Y=C[0];for(let j=1;j<=C.length;j++){let me=j%C.length,_e=C[me],V=_e.x-Y.x,G=_e.y-Y.y,Ae=V*V+G*G,k=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(Y.x),Math.abs(Y.y)),ut=z*k*k;if(Ae<=ut){C.splice(me,1),j--;continue}Y=_e}}O(N),W.forEach(O);let K=W.length,ne=N;for(let C=0;C<K;C++){let B=W[C];N=N.concat(B)}function ue(C,B,z){return B||at("ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(B,z)}let ie=N.length;function he(C,B,z){let Y,j,me,_e=C.x-B.x,V=C.y-B.y,G=z.x-C.x,Ae=z.y-C.y,k=_e*_e+V*V,ut=_e*Ae-V*G;if(Math.abs(ut)>Number.EPSILON){let ct=Math.sqrt(k),pt=Math.sqrt(G*G+Ae*Ae),Qe=B.x-V/ct,gt=B.y+_e/ct,Ke=z.x-Ae/pt,st=z.y+G/pt,I=((Ke-Qe)*Ae-(st-gt)*G)/(_e*Ae-V*G);Y=Qe+_e*I-C.x,j=gt+V*I-C.y;let M=Y*Y+j*j;if(M<=2)return new de(Y,j);me=Math.sqrt(M/2)}else{let ct=!1;_e>Number.EPSILON?G>Number.EPSILON&&(ct=!0):_e<-Number.EPSILON?G<-Number.EPSILON&&(ct=!0):Math.sign(V)===Math.sign(Ae)&&(ct=!0),ct?(Y=-V,j=_e,me=Math.sqrt(k)):(Y=_e,j=V,me=Math.sqrt(k/2))}return new de(Y/me,j/me)}let X=[];for(let C=0,B=ne.length,z=B-1,Y=C+1;C<B;C++,z++,Y++)z===B&&(z=0),Y===B&&(Y=0),X[C]=he(ne[C],ne[z],ne[Y]);let ge=[],Te,Fe=X.concat();for(let C=0,B=K;C<B;C++){let z=W[C];Te=[];for(let Y=0,j=z.length,me=j-1,_e=Y+1;Y<j;Y++,me++,_e++)me===j&&(me=0),_e===j&&(_e=0),Te[Y]=he(z[Y],z[me],z[_e]);ge.push(Te),Fe=Fe.concat(Te)}let je;if(g===0)je=Yn.triangulateShape(ne,W);else{let C=[],B=[];for(let z=0;z<g;z++){let Y=z/g,j=f*Math.cos(Y*Math.PI/2),me=p*Math.sin(Y*Math.PI/2)+x;for(let _e=0,V=ne.length;_e<V;_e++){let G=ue(ne[_e],X[_e],me);R(G.x,G.y,-j),Y===0&&C.push(G)}for(let _e=0,V=K;_e<V;_e++){let G=W[_e];Te=ge[_e];let Ae=[];for(let k=0,ut=G.length;k<ut;k++){let ct=ue(G[k],Te[k],me);R(ct.x,ct.y,-j),Y===0&&Ae.push(ct)}Y===0&&B.push(Ae)}}je=Yn.triangulateShape(C,B)}let pe=je.length,Ce=p+x;for(let C=0;C<ie;C++){let B=d?ue(N[C],Fe[C],Ce):N[C];b?(_.copy(D.normals[0]).multiplyScalar(B.x),y.copy(D.binormals[0]).multiplyScalar(B.y),A.copy(T[0]).add(_).add(y),R(A.x,A.y,A.z)):R(B.x,B.y,0)}for(let C=1;C<=h;C++)for(let B=0;B<ie;B++){let z=d?ue(N[B],Fe[B],Ce):N[B];b?(_.copy(D.normals[C]).multiplyScalar(z.x),y.copy(D.binormals[C]).multiplyScalar(z.y),A.copy(T[C]).add(_).add(y),R(A.x,A.y,A.z)):R(z.x,z.y,u/h*C)}for(let C=g-1;C>=0;C--){let B=C/g,z=f*Math.cos(B*Math.PI/2),Y=p*Math.sin(B*Math.PI/2)+x;for(let j=0,me=ne.length;j<me;j++){let _e=ue(ne[j],X[j],Y);R(_e.x,_e.y,u+z)}for(let j=0,me=W.length;j<me;j++){let _e=W[j];Te=ge[j];for(let V=0,G=_e.length;V<G;V++){let Ae=ue(_e[V],Te[V],Y);b?R(Ae.x,Ae.y+T[h-1].y,T[h-1].x+z):R(Ae.x,Ae.y,u+z)}}}J(),ae();function J(){let C=s.length/3;if(d){let B=0,z=ie*B;for(let Y=0;Y<pe;Y++){let j=je[Y];w(j[2]+z,j[1]+z,j[0]+z)}B=h+g*2,z=ie*B;for(let Y=0;Y<pe;Y++){let j=je[Y];w(j[0]+z,j[1]+z,j[2]+z)}}else{for(let B=0;B<pe;B++){let z=je[B];w(z[2],z[1],z[0])}for(let B=0;B<pe;B++){let z=je[B];w(z[0]+ie*h,z[1]+ie*h,z[2]+ie*h)}}n.addGroup(C,s.length/3-C,0)}function ae(){let C=s.length/3,B=0;v(ne,B),B+=ne.length;for(let z=0,Y=W.length;z<Y;z++){let j=W[z];v(j,B),B+=j.length}n.addGroup(C,s.length/3-C,1)}function v(C,B){let z=C.length;for(;--z>=0;){let Y=z,j=z-1;j<0&&(j=C.length-1);for(let me=0,_e=h+g*2;me<_e;me++){let V=ie*me,G=ie*(me+1),Ae=B+Y+V,k=B+j+V,ut=B+j+G,ct=B+Y+G;F(Ae,k,ut,ct)}}}function R(C,B,z){l.push(C),l.push(B),l.push(z)}function w(C,B,z){oe(C),oe(B),oe(z);let Y=s.length/3,j=S.generateTopUV(n,s,Y-3,Y-2,Y-1);ce(j[0]),ce(j[1]),ce(j[2])}function F(C,B,z,Y){oe(C),oe(B),oe(Y),oe(B),oe(z),oe(Y);let j=s.length/3,me=S.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);ce(me[0]),ce(me[1]),ce(me[3]),ce(me[1]),ce(me[2]),ce(me[3])}function oe(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function ce(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,e.options)}},Q1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(d,1-p),new de(x,1-m)]:[new de(o,1-l),new de(h,1-u),new de(f,1-p),new de(g,1-m)]}};function A1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class i extends Rt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new de,f=new P,p=new P,x=new P,g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let S=0;S<=t;S++){let T=n+S*h*s,b=Math.sin(T),D=Math.cos(T);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*b,u.y=e[y].y,u.z=e[y].x*D,a.push(u.x,u.y,u.z),d.x=S/t,d.y=y/(e.length-1),o.push(d.x,d.y);let _=l[3*y+0]*b,A=l[3*y+1],U=l[3*y+0]*D;c.push(_,A,U)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let b=T+S*e.length,D=b,y=b+e.length,_=b+e.length+1,A=b+1;r.push(D,y,A),r.push(_,A,y)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*d-a;for(let T=0;T<c;T++){let b=T*u-r;p.push(b,-S,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let T=S+c*m,b=S+c*(m+1),D=S+1+c*(m+1),y=S+1+c*m;f.push(T,b,y),f.push(b,D,y)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Na=class i extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new P,p=new de;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let S=m+g,T=S,b=S+n+1,D=S+n+2,y=S+1;o.push(T,b,y),o.push(b,D,y)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ua=class i extends Rt{constructor(e=new Fn([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Yn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let S=p[g];Yn.isClockWise(S)===!0&&(p[g]=S.reverse())}let x=Yn.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let S=p[g];f=f.concat(S)}for(let g=0,m=f.length;g<m;g++){let S=f[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,m=x.length;g<m;g++){let S=x[g],T=S[0]+u,b=S[1]+u,D=S[2]+u;n.push(T,b,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return T1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function T1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var sn=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let S=[],T=m/n,b=a+T*o,D=e*Math.cos(b),y=Math.sqrt(e*e-D*D),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let U=A/t,N=s+U*r;u.x=-y*Math.cos(N),u.y=D,u.z=y*Math.sin(N),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(U+_,1-T),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let T=h[m][S+1],b=h[m][S],D=h[m+1][S],y=h[m+1][S+1];(m!==0||a>0)&&f.push(T,b,y),(m!==n-1||l<Math.PI)&&f.push(b,D,y)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jn=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let S=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(S),f.y=(e+t*Math.cos(g))*Math.sin(S),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,S=(s+1)*(x-1)+g-1,T=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(m,S,b),l.push(S,T,b)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var zn=class i extends Rt{constructor(e=new vi(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new de,h=new P,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function x(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),S(),m()}function g(T){h=e.getPointAt(T/t,h);let b=a.normals[T],D=a.binormals[T];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,A=Math.sin(_),U=-Math.cos(_);l.x=U*b.x+A*D.x,l.y=U*b.y+A*D.y,l.z=U*b.z+A*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let b=1;b<=s;b++){let D=(s+1)*(T-1)+(b-1),y=(s+1)*T+(b-1),_=(s+1)*T+b,A=(s+1)*(T-1)+b;p.push(D,y,A),p.push(y,_,A)}}function S(){for(let T=0;T<=t;T++)for(let b=0;b<=s;b++)c.x=T/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Dr=class extends oi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Vf={clone:nr,merge:wn},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ba=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ct,this.combine=kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=e,o=2*t-n;break;case Eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=e,l=2*n-t;break;case Eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*x+.5*p,b=f*g-f*x;for(let D=0;D!==o;++D)r[D]=m*a[h+D]+S*a[c+D]+T*a[l+D]+b*a[u+D];return r}},Pl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Il=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends Ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,S=u[m],T=u[m+1],b=e*d+p*2,D=h[b],y=h[b+1],_=P1(n,t,S,D,s);r[p]=Gf(_,x,T,y,g)}return r}};function Gf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function R1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function P1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Gf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=R1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),el(e.settings)&&(n.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;el(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;el(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&x0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=fl;var bs=class extends ei{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ga;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="color";var Ll=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="number";var Nl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ei{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ga;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="vector";var Ih={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new Bl,Zs=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},Dh=class extends Error{constructor(e,t){super(e),this.response=t}},za=class extends Zs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ih.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:s});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){S();function S(){u.read().then(({done:T,value:b})=>{if(T)m.close();else{x+=b.byteLength;let D=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let y=0,_=h.length;y<_;y++){let A=h[y];A.onProgress&&A.onProgress(D)}m.enqueue(b),S()}},T=>{m.error(T)})}}});return new Response(g)}else throw new Dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ih.add(`file:${e}`,c);let h=qi[e];delete qi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=qi[e];if(h===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ys=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ka=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new _t,Xd=new P,qd=new P,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new P,nl=new yt,Pi=new P,Va=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tl,nl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new P,Zd=new de,Yd=new de,mn=class extends Va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Yd),t.subVectors(Yd,Zd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fh=class extends Fr{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ga=class extends Ys{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lh=class extends Fr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends Ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$s=class extends Va{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends Fr{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ha=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xr=-90,yr=1,Lr=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(xr,yr,e,t);s.layers=this.layers,this.add(s);let r=new mn(xr,yr,e,t);r.layers=this.layers,this.add(r);let a=new mn(xr,yr,e,t);a.layers=this.layers,this.add(a);let o=new mn(xr,yr,e,t);o.layers=this.layers,this.add(o);let l=new mn(xr,yr,e,t);l.layers=this.layers,this.add(l);let c=new mn(xr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ol=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",I1=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",D1="[^"+pu.replace("\\.","")+"]",F1=/((?:WC+[\/:])*)/.source.replace("WC",mu),L1=/(WCOD+)?/.source.replace("WCOD",D1),N1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),U1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),B1=new RegExp("^"+F1+L1+N1+U1+"$"),O1=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Uh=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(e){let t=B1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(t.objectIndex)||il.includes(s)||il.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Uh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y5=new Float32Array(1);var jd=new _t,Wa=class{constructor(e,t,n=0,s=1/0){this.ray=new Yi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,n=[]){return Bh(e,this,n,t),n.sort($d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bh(e[s],this,n,t);return n.sort($d),n}};function $d(i,e){return i.distance-e.distance}function Bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bh(r[a],e,t,!0)}}var Nr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Jd=new de,Ur=class{constructor(e=new de(1/0,1/0),t=new de(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Xa=class extends Ml{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ge(n),s=new Ge(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Rt;h.setAttribute("position",new rt(l,3)),h.setAttribute("color",new rt(c,3));let u=new Sa({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Mi=class{constructor(){this.type="ShapePath",this.color=new Ge,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new On,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new de);if(e(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],g=l[(p+1)%f];if(x.y>u!=g.y>u){let m=x.x+(u-x.y)*(g.x-x.x)/(g.y-x.y);d.push(m)}}return d.length>1&&(d.sort((p,x)=>p-x),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(it('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Yn.area(c);if(h===0)continue;let u=new Ur;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Fn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new On;h.curves=l.subPath.curves,c.holes.push(h)}return a}},qa=class extends xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gu(i,e,t,n){let s=z1(n);switch(t){case iu:return i*e;case Xl:return i*e/s.components*s.byteLength;case ql:return i*e/s.components*s.byteLength;case ws:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case Ka:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case jl:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case io:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z1(i){switch(i){case Vn:case Kh:return{byteLength:1,components:1};case zr:case eu:case Gn:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case bi:case Gl:case Ln:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function q1(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y1=`#ifdef USE_ALPHAHASH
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
#endif`,j1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Wm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Xm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e4=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t4=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n4=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i4=`#if defined( USE_POINTS_UV )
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
#endif`,s4=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r4=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o4=`#if defined( USE_MORPHCOLORS )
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
#endif`,l4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c4=`#ifdef USE_MORPHTARGETS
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
#endif`,h4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g4=`#ifdef USE_NORMALMAP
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
#endif`,_4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,R4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I4=`float getShadowMask() {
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
}`,D4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F4=`#ifdef USE_SKINNING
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
#endif`,L4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N4=`#ifdef USE_SKINNING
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
#endif`,U4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k4=`#ifdef USE_TRANSMISSION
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
#endif`,V4=`#ifdef USE_TRANSMISSION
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
#endif`,G4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z4=`uniform sampler2D t2D;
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
}`,Y4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j4=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K4=`#include <common>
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
}`,e3=`#if DEPTH_PACKING == 3200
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
}`,t3=`#define DISTANCE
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
}`,n3=`#define DISTANCE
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
}`,i3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r3=`uniform float scale;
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
}`,a3=`uniform vec3 diffuse;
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
}`,o3=`#include <common>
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
}`,l3=`uniform vec3 diffuse;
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
}`,c3=`#define LAMBERT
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
}`,h3=`#define LAMBERT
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
}`,u3=`#define MATCAP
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
}`,d3=`#define MATCAP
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
}`,f3=`#define NORMAL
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
}`,p3=`#define NORMAL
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
}`,m3=`#define PHONG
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
}`,g3=`#define PHONG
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
}`,_3=`#define STANDARD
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
}`,x3=`#define STANDARD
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
}`,y3=`#define TOON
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
}`,v3=`#define TOON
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
}`,M3=`uniform float size;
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
}`,b3=`uniform vec3 diffuse;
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
}`,S3=`#include <common>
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
}`,Q3=`uniform vec3 color;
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
}`,A3=`uniform float rotation;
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
}`,T3=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Z1,alphahash_pars_fragment:Y1,alphamap_fragment:j1,alphamap_pars_fragment:$1,alphatest_fragment:J1,alphatest_pars_fragment:K1,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:_m,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:vm,emissivemap_fragment:Mm,emissivemap_pars_fragment:bm,colorspace_fragment:Sm,colorspace_pars_fragment:Qm,envmap_fragment:Am,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Em,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Om,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Dm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Um,lights_pars_begin:Bm,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Zm,lightprobes_pars_fragment:Ym,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Km,map_fragment:e4,map_pars_fragment:t4,map_particle_fragment:n4,map_particle_pars_fragment:i4,metalnessmap_fragment:s4,metalnessmap_pars_fragment:r4,morphinstance_vertex:a4,morphcolor_vertex:o4,morphnormal_vertex:l4,morphtarget_pars_vertex:c4,morphtarget_vertex:h4,normal_fragment_begin:u4,normal_fragment_maps:d4,normal_pars_fragment:f4,normal_pars_vertex:p4,normal_vertex:m4,normalmap_pars_fragment:g4,clearcoat_normal_fragment_begin:_4,clearcoat_normal_fragment_maps:x4,clearcoat_pars_fragment:y4,iridescence_pars_fragment:v4,opaque_fragment:M4,packing:b4,premultiplied_alpha_fragment:S4,project_vertex:Q4,dithering_fragment:A4,dithering_pars_fragment:T4,roughnessmap_fragment:E4,roughnessmap_pars_fragment:w4,shadowmap_pars_fragment:C4,shadowmap_pars_vertex:R4,shadowmap_vertex:P4,shadowmask_pars_fragment:I4,skinbase_vertex:D4,skinning_pars_vertex:F4,skinning_vertex:L4,skinnormal_vertex:N4,specularmap_fragment:U4,specularmap_pars_fragment:B4,tonemapping_fragment:O4,tonemapping_pars_fragment:z4,transmission_fragment:k4,transmission_pars_fragment:V4,uv_pars_fragment:G4,uv_pars_vertex:H4,uv_vertex:W4,worldpos_vertex:X4,background_vert:q4,background_frag:Z4,backgroundCube_vert:Y4,backgroundCube_frag:j4,cube_vert:$4,cube_frag:J4,depth_vert:K4,depth_frag:e3,distance_vert:t3,distance_frag:n3,equirect_vert:i3,equirect_frag:s3,linedashed_vert:r3,linedashed_frag:a3,meshbasic_vert:o3,meshbasic_frag:l3,meshlambert_vert:c3,meshlambert_frag:h3,meshmatcap_vert:u3,meshmatcap_frag:d3,meshnormal_vert:f3,meshnormal_frag:p3,meshphong_vert:m3,meshphong_frag:g3,meshphysical_vert:_3,meshphysical_frag:x3,meshtoon_vert:y3,meshtoon_frag:v3,points_vert:M3,points_frag:b3,shadow_vert:S3,shadow_frag:Q3,sprite_vert:A3,sprite_frag:T3},co=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ji});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Ks&&(t.minFilter=_n),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new ht(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===es||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(i,e,t){return new co(i,{minFilter:Ks,generateMipmaps:e,type:Gn,colorSpace:_a,depthBuffer:t})}function Gr(i,e,t){return new Kn({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:rn,blending:Ji,depthTest:!1,depthWrite:!1})}function Wf(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E3=256,qf=256,w3=512,yu=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ao(6/r),16),E3),o=Math.min(2*a,qf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cc(a,!1,!1),n.texture.minFilter=_n);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=C3());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===Es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ao(s),qf),w3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function C3(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Bi={basic:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:wn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:wn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:wn([Oe.points,Oe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:wn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:wn([Oe.common,Oe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:wn([Oe.sprite,Oe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:wn([Oe.common,Oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:wn([Oe.lights,Oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Bi.physical={uniforms:wn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Tc={r:0,b:0,g:0},R3=new _t,fp=new tt;fp.set(-1,0,0,0,1,0,0,0,1);function P3(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(D){let y=D.isScene===!0?D.background:null;if(y&&y.isTexture){let _=y.mapping;(_===es||_===Es||_===$a||_===Ja)&&D.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(D):y=e.get(y)}return y}function g(D){let y=D.background,_=f.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(D,_));let A=D.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==A){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new yu(i)),_.renderTarget=p.fromTexture(y,A,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function m(D){let y=!1,_=x(D);_===null?T(a,o):_&&_.isColor&&(T(_,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(D,y){let _=x(y);_&&_.isCubeTexture?(c===void 0&&(c=new ht(new xn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:nr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R3.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=bt.getTransfer(_.colorSpace)!==wt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ht(new Xt(2,2),new Kn({name:"BackgroundMaterial",uniforms:nr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=bt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function T(D,y){D.getRGB(Tc,fu(i)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(D,y=1){a.set(D),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,T(a,o)},render:m,addToRenderList:S,dispose:b}}function I3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(W,$,O,K,ne){let ue=!1,ie=u(W,K,O,$);r!==ie&&(r=ie,c(r.object)),ue=f(W,K,O,ne),ue&&p(W,K,O,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,b(W,$,O,K),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function u(W,$,O,K){let ne=K.wireframe===!0,ue=n[$.id];ue===void 0&&(ue={},n[$.id]=ue);let ie=W.isInstancedMesh===!0?W.id:0,he=ue[ie];he===void 0&&(he={},ue[ie]=he);let X=he[O.id];X===void 0&&(X={},he[O.id]=X);let ge=X[ne];return ge===void 0&&(ge=d(l()),X[ne]=ge),ge}function d(W){let $=[],O=[],K=[];for(let ne=0;ne<t;ne++)$[ne]=0,O[ne]=0,K[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:O,attributeDivisors:K,object:W,attributes:{},index:null}}function f(W,$,O,K){let ne=r.attributes,ue=$.attributes,ie=0,he=O.getAttributes();for(let X in he)if(he[X].location>=0){let Te=ne[X],Fe=ue[X];if(Fe===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(Fe=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(Fe=W.instanceColor)),Te===void 0||Te.attribute!==Fe||Fe&&Te.data!==Fe.data)return!0;ie++}return r.attributesNum!==ie||r.index!==K}function p(W,$,O,K){let ne={},ue=$.attributes,ie=0,he=O.getAttributes();for(let X in he)if(he[X].location>=0){let Te=ue[X];Te===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(Te=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(Te=W.instanceColor));let Fe={};Fe.attribute=Te,Te&&Te.data&&(Fe.data=Te.data),ne[X]=Fe,ie++}r.attributes=ne,r.attributesNum=ie,r.index=K}function x(){let W=r.newAttributes;for(let $=0,O=W.length;$<O;$++)W[$]=0}function g(W){m(W,0)}function m(W,$){let O=r.newAttributes,K=r.enabledAttributes,ne=r.attributeDivisors;O[W]=1,K[W]===0&&(i.enableVertexAttribArray(W),K[W]=1),ne[W]!==$&&(i.vertexAttribDivisor(W,$),ne[W]=$)}function S(){let W=r.newAttributes,$=r.enabledAttributes;for(let O=0,K=$.length;O<K;O++)$[O]!==W[O]&&(i.disableVertexAttribArray(O),$[O]=0)}function T(W,$,O,K,ne,ue,ie){ie===!0?i.vertexAttribIPointer(W,$,O,ne,ue):i.vertexAttribPointer(W,$,O,K,ne,ue)}function b(W,$,O,K){x();let ne=K.attributes,ue=O.getAttributes(),ie=$.defaultAttributeValues;for(let he in ue){let X=ue[he];if(X.location>=0){let ge=ne[he];if(ge===void 0&&(he==="instanceMatrix"&&W.instanceMatrix&&(ge=W.instanceMatrix),he==="instanceColor"&&W.instanceColor&&(ge=W.instanceColor)),ge!==void 0){let Te=ge.normalized,Fe=ge.itemSize,je=e.get(ge);if(je===void 0)continue;let pe=je.buffer,Ce=je.type,J=je.bytesPerElement,ae=Ce===i.INT||Ce===i.UNSIGNED_INT||ge.gpuType===Gl;if(ge.isInterleavedBufferAttribute){let v=ge.data,R=v.isInterleavedBuffer===!0?v.stride:v.itemSize,w=ge.offset;if(v.isInstancedInterleavedBuffer||v.isInstancedBufferAttribute){for(let F=0;F<X.locationSize;F++)m(X.location+F,v.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=v.meshPerAttribute*v.count)}else for(let F=0;F<X.locationSize;F++)g(X.location+F);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let F=0;F<X.locationSize;F++)T(X.location+F,Fe/X.locationSize,Ce,Te,R*J,(w+Fe/X.locationSize*F)*J,ae)}else{if(ge.isInstancedBufferAttribute){for(let v=0;v<X.locationSize;v++)m(X.location+v,ge.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let v=0;v<X.locationSize;v++)g(X.location+v);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let v=0;v<X.locationSize;v++)T(X.location+v,Fe/X.locationSize,Ce,Te,Fe*J,Fe/X.locationSize*v*J,ae)}}else if(ie!==void 0){let Te=ie[he];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(X.location,Te);break;case 3:i.vertexAttrib3fv(X.location,Te);break;case 4:i.vertexAttrib4fv(X.location,Te);break;default:i.vertexAttrib1fv(X.location,Te)}}}}S()}function D(){U();for(let W in n){let $=n[W];for(let O in $){let K=$[O];for(let ne in K){let ue=K[ne];for(let ie in ue)h(ue[ie].object),delete ue[ie];delete K[ne]}}delete n[W]}}function y(W){if(n[W.id]===void 0)return;let $=n[W.id];for(let O in $){let K=$[O];for(let ne in K){let ue=K[ne];for(let ie in ue)h(ue[ie].object),delete ue[ie];delete K[ne]}}delete n[W.id]}function _(W){for(let $ in n){let O=n[$];for(let K in O){let ne=O[K];if(ne[W.id]===void 0)continue;let ue=ne[W.id];for(let ie in ue)h(ue[ie].object),delete ue[ie];delete ne[W.id]}}}function A(W){for(let $ in n){let O=n[$],K=W.isInstancedMesh===!0?W.id:0,ne=O[K];if(ne!==void 0){for(let ue in ne){let ie=ne[ue];for(let he in ie)h(ie[he].object),delete ie[he];delete ne[ue]}delete O[K],Object.keys(O).length===0&&delete n[$]}}}function U(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:y,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function D3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Si&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let A=_===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Vn&&_!==Ln&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:D,samples:y}}function L3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,T=S*4,b=m.clippingState||null;l.value=b,b=h(p,d,T,f);for(let D=0;D!==T;++D)b[D]=t[D];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=f;T!==x;++T,b+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Zf=256,N3=3,U3=20,pp=256,mp=16,B3=3,O3=new P,z3=new Ge,Vr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=O3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(z3));let g=new Lr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zf,ao(e))}_fromTexture(e,t){e.mapping===es||e.mapping===Es?this._setSize(e.image.length===0?Zf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-N3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k3(),this._integrationMaterial=V3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-B3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function k3(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function V3(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function G3(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U3}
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
	`)}function H3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$a||f===Ja)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new co(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===$a||f===Ja,x=f===es||f===Es;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Vr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new Vr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===$a?d.mapping=es:f===Ja&&(d.mapping=Es),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function W3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ii("WebGLRenderer: "+n+" extension not supported."),s}}}function X3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.count:g.count-1,T=g.count>=65535?Cr:wr,b=new T(Math.ceil(S/3)*6,1),D=b.array;if(x!==null){let _=x.array;m=x.version;for(let A=0,U=0;A<S;A+=3){let N=_[A+0],W=_[A+1],$=_[A+2];D[U++]=N,D[U++]=W,D[U++]=W,D[U++]=$,D[U++]=$,D[U++]=N}}else{m=g.version;for(let _=0,A=0;_<S;_+=3){let U=_+0,N=_+1,W=_+2;D[A++]=U,D[A++]=N,D[A++]=N,D[A++]=W,D[A++]=W,D[A++]=U}}b.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,b)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function q3(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Z3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y3(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=o.attributes.position.count*T,D=1;b>e.maxTextureSize&&(D=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*D*4*u),_=new va(y,b,D,u);_.type=Ln,_.needsUpdate=!0;let A=T*4;for(let N=0;N<u;N++){let W=g[N],$=m[N],O=S[N],K=b*D*4*N;for(let ne=0;ne<W.count;ne++){let ue=ne*A;f===!0&&(s.fromBufferAttribute(W,ne),y[K+ue+0]=s.x,y[K+ue+1]=s.y,y[K+ue+2]=s.z,y[K+ue+3]=0),p===!0&&(s.fromBufferAttribute($,ne),y[K+ue+4]=s.x,y[K+ue+5]=s.y,y[K+ue+6]=s.z,y[K+ue+7]=0),x===!0&&(s.fromBufferAttribute(O,ne),y[K+ue+8]=s.x,y[K+ue+9]=s.y,y[K+ue+10]=s.z,y[K+ue+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new de(b,D)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function j3(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var $3={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function J3(i,e,t,n,s,r){let a=new En(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Rt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,u),f=new $s(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,T=[],b=!1,D=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let A=0;A<T.length;A++){let U=T[A];U.setSize&&U.setSize(y,_)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;let _=a.width,A=a.height;T.length>0&&o===null&&(o=new En(_,A,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new En(_,A,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&T.some(N=>N.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new ji(_,A),r===!0&&(c.format=Ni,c.type=er)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let N=0;N<T.length;N++){let W=T[N];W.setSize&&W.setSize(_,A),U&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(y,_){if(g||y.toneMapping===ci&&T.length===0)return!1;if(S=_,_!==null){let A=_.width,U=_.height;(a.width!==A||a.height!==U)&&this.setSize(A,U)}return b===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=ci,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=m,g=!0;let _=performance.now(),A=(_-D)/1e3;D=_;let U=a,N=o;for(let W=0;W<T.length;W++){let $=T[W];$.enabled!==!1&&($.render(y,N,U,A),$.needsSwap!==!1&&(U=N,N=N===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,u.defines={},bt.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let W=$3[x];W&&(u.defines[W]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(S),y.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var gp=new In,_p=new ji(1,1),xp=new Aa(1),yp=new va,vp=new gl,Mp=new Qa,Yf=[],jf=[],$f=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function i2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),on(t,n)}}function s2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),on(t,n)}}function r2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),on(t,n)}}function a2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function l2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function c2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function h2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function d2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function f2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function p2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(_p):r=gp,t.setTexture2D(e||r,s)}function m2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function g2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(xp):r=Mp,t.setTextureCube(e||r,s)}function _2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yp,s)}function x2(i){switch(i){case 5126:return K3;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return a2;case 35667:case 35671:return o2;case 35668:case 35672:return l2;case 35669:case 35673:return c2;case 5125:return h2;case 36294:return u2;case 36295:return d2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return _2}}function y2(i,e){i.uniform1fv(this.addr,e)}function v2(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function M2(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function b2(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function S2(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q2(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A2(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T2(i,e){i.uniform1iv(this.addr,e)}function E2(i,e){i.uniform2iv(this.addr,e)}function w2(i,e){i.uniform3iv(this.addr,e)}function C2(i,e){i.uniform4iv(this.addr,e)}function R2(i,e){i.uniform1uiv(this.addr,e)}function P2(i,e){i.uniform2uiv(this.addr,e)}function I2(i,e){i.uniform3uiv(this.addr,e)}function D2(i,e){i.uniform4uiv(this.addr,e)}function F2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(_p):a=gp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function L2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function N2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(xp):a=Mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function U2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yp,r[a])}function B2(i){switch(i){case 5126:return y2;case 35664:return v2;case 35665:return M2;case 35666:return b2;case 35674:return S2;case 35675:return Q2;case 35676:return A2;case 5124:case 35670:return T2;case 35667:case 35671:return E2;case 35668:case 35672:return w2;case 35669:case 35673:return C2;case 5125:return R2;case 36294:return P2;case 36295:return I2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return U2}}var vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x2(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B2(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},_u=/(\w+)(\])?(\[|\.)?/g;function ep(i,e){i.seq.push(e),i.map[e.id]=e}function O2(i,e,t){let n=i.name,s=n.length;for(_u.lastIndex=0;;){let r=_u.exec(n),a=_u.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ep(t,c===void 0?new vu(o,i,e):new Mu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bu(o),ep(t,u)),t=u}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);O2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z2=37297,k2=0;function V2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var np=new tt;function G2(i){bt._getMatrix(np,bt.workingColorSpace,i);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+V2(i.getShaderSource(e),o)}else return r}function H2(i,e){let t=G2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W2={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[ja]:"ACESFilmic",[Yh]:"AgX",[jh]:"Neutral",[Zh]:"Custom"};function X2(i,e){let t=W2[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new P;function q2(){bt.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Y2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function j2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function lo(i){return i!==""}function sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace($2,J2)}function J2(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var K2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(i){return i.replace(K2,eg)}function eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function op(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var tg={[Js]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function ng(i){return tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ig={[Es]:"ENVMAP_MODE_REFRACTION"};function sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ig[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rg={[kl]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function ag(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rg[i.combine]||"ENVMAP_BLENDING_NONE"}function og(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ng(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sg(t),u=ag(t),d=Z2(t),f=Y2(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(lo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(lo).join(`
`),g.length>0&&(g+=`
`)):(x=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),g=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?mt.tonemapping_pars_fragment:"",t.toneMapping!==ci?X2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,H2("linearToOutputTexel",t.outputColorSpace),q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),a=Su(a),a=sp(a,t),a=rp(a,t),o=Su(o),o=sp(o,t),o=rp(o,t),a=ap(a),o=ap(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,T=m+g+o,b=tp(s,s.VERTEX_SHADER,S),D=tp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,D),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(N){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(p)||"",$=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(D)||"",K=W.trim(),ne=$.trim(),ue=O.trim(),ie=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,D);else{let X=ip(s,b,"vertex"),ge=ip(s,D,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+X+`
`+ge)}else K!==""?it("WebGLProgram: Program Info Log:",K):(ne===""||ue==="")&&(he=!1);he&&(N.diagnostics={runnable:ie,programLog:K,vertexShader:{log:ne,prefix:x},fragmentShader:{log:ue,prefix:g}})}s.deleteShader(b),s.deleteShader(D),_=new kr(s,p),A=j2(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let A;this.getAttributes=function(){return A===void 0&&y(this),A};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,z2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=D,this}var lg=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Au(e),t.set(e,n)),n}},Au=class{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}};function cg(i){return i===ws||i===io||i===so}function hg(i,e,t,n,s,r){let a=new Tr,o=new Qu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,U,N,W,$){let O=N.fog,K=W.geometry,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ie=e.get(_.envMap||ne,ue),he=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Te=ge!==void 0?ge.length:0,Fe=0;K.morphAttributes.position!==void 0&&(Fe=1),K.morphAttributes.normal!==void 0&&(Fe=2),K.morphAttributes.color!==void 0&&(Fe=3);let je,pe,Ce,J;if(he){let Le=Bi[he];je=Le.vertexShader,pe=Le.fragmentShader}else{je=_.vertexShader,pe=_.fragmentShader;let Le=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,Le,lt),Ce=Le.id,J=lt.id}let ae=i.getRenderTarget(),v=i.state.buffers.depth.getReversed(),R=W.isInstancedMesh===!0,w=W.isBatchedMesh===!0,F=!!_.map,oe=!!_.matcap,ce=!!ie,C=ce&&ie.isPMREMTexture===!0,B=!!_.aoMap,z=!!_.lightMap,Y=!!_.bumpMap&&_.wireframe===!1,j=!!_.normalMap,me=!!_.displacementMap,_e=!!_.emissiveMap,V=!!_.metalnessMap,G=!!_.roughnessMap,Ae=_.anisotropy>0,k=_.clearcoat>0,ut=_.diffuseRoughness>0,ct=_.dispersion>0,pt=_.retroreflectivity>0,Qe=_.iridescence>0,gt=_.sheen>0,Ke=_.transmission>0,st=Ae&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,M=k&&!!_.clearcoatNormalMap,te=k&&!!_.clearcoatRoughnessMap,we=ut&&!!_.diffuseRoughnessMap,Se=Qe&&!!_.iridescenceMap,Pe=Qe&&!!_.iridescenceThicknessMap,De=gt&&!!_.sheenColorMap,ve=gt&&!!_.sheenRoughnessMap,be=!!_.specularMap,L=!!_.specularColorMap,Z=!!_.specularIntensityMap,E=Ke&&!!_.transmissionMap,H=Ke&&!!_.thicknessMap,ee=!!_.gradientMap,se=!!_.alphaMap,ye=_.alphaTest>0,Ee=!!_.alphaHash,Re=!!_.extensions,Me=ci;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Me=i.toneMapping);let He=C?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,Be={shaderID:he,shaderType:_.type,shaderName:_.name,vertexShader:je,fragmentShader:pe,defines:_.defines,customVertexShaderID:Ce,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:w,batchingColor:w&&W._colorsTexture!==null,instancing:R,instancingColor:R&&W.instanceColor!==null,instancingMorph:R&&W.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:F,matcap:oe,envMap:ce,envMapMode:ce&&ie.mapping,envMapPMREM:C,envMapMaxLod:C?He.length-1:null,envMapSize:C?He[0].width:null,aoMap:B,lightMap:z,bumpMap:Y,normalMap:j,displacementMap:me,emissiveMap:_e,normalMapObjectSpace:j&&_.normalMapType===Sf,normalMapTangentSpace:j&&_.normalMapType===ro,packedNormalMap:j&&_.normalMapType===ro&&cg(_.normalMap.format),metalnessMap:V,roughnessMap:G,anisotropy:Ae,anisotropyMap:st,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:te,diffuseRoughness:ut,diffuseRoughnessMap:we,dispersion:ct,retroreflection:pt,iridescence:Qe,iridescenceMap:Se,iridescenceThicknessMap:Pe,sheen:gt,sheenColorMap:De,sheenRoughnessMap:ve,specularMap:be,specularColorMap:L,specularIntensityMap:Z,transmission:Ke,transmissionMap:E,thicknessMap:H,gradientMap:ee,opaque:_.transparent===!1&&_.blending===Or&&_.alphaToCoverage===!1,alphaMap:se,alphaTest:ye,alphaHash:Ee,combine:_.combine,mapUv:F&&f(_.map.channel),aoMapUv:B&&f(_.aoMap.channel),lightMapUv:z&&f(_.lightMap.channel),bumpMapUv:Y&&f(_.bumpMap.channel),normalMapUv:j&&f(_.normalMap.channel),displacementMapUv:me&&f(_.displacementMap.channel),emissiveMapUv:_e&&f(_.emissiveMap.channel),metalnessMapUv:V&&f(_.metalnessMap.channel),roughnessMapUv:G&&f(_.roughnessMap.channel),anisotropyMapUv:st&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ve&&f(_.sheenRoughnessMap.channel),specularMapUv:be&&f(_.specularMap.channel),specularColorMapUv:L&&f(_.specularColorMap.channel),specularIntensityMapUv:Z&&f(_.specularIntensityMap.channel),transmissionMapUv:E&&f(_.transmissionMap.channel),thicknessMapUv:H&&f(_.thicknessMap.channel),alphaMapUv:se&&f(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(j||Ae),vertexNormals:!!K.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(F||se),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||K.attributes.normal===void 0&&j===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:v,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Fe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:F&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:_e&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&_.extensions.multiDraw===!0||w)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function x(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)A.push(U),A.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(A,_),m(A,_)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function m(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let A=d[_.type],U;if(A){let N=Bi[A];U=Vf.clone(N.uniforms)}else U=_.uniforms;return U}function T(_,A){let U=h.get(A);return U!==void 0?++U.usedTimes:(U=new og(i,A,_,s),c.push(U),h.set(A,U)),U}function b(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function D(_){o.remove(_)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:D,programs:c,dispose:y}}function ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=g,S.group=m),e++,S}function l(d,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let T=o(d,f,p,x,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,f,p,x,g,m){let S=o(d,f,p,x,g,m);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||dg),n.length>1&&n.sort(f||lp),s.length>1&&s.sort(f||lp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cp,i.set(n,[a])):s>=r.length?(a=new cp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ge};break;case"SpotLight":t={position:new P,direction:new P,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gg=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){let e=new pg,t=mg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new _t,a=new _t;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,S=0,T=0,b=0,D=0,y=0,_=0,A=0,U=0;c.sort(_g);for(let W=0,$=c.length;W<$;W++){let O=c[W],K=O.color,ne=O.intensity,ue=O.distance,ie=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ws?ie=O.shadow.map.texture:ie=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=K.r*ne,u+=K.g*ne,d+=K.b*ne;else if(O.isSunLight){let he=e.get(O);if(he.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,ge=t.get(O);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ge,n.sunShadowMap[p]=ie;let Te=X.getViewportCount();for(let Fe=0;Fe<Te;Fe++)n.sunShadowMatrix[x+Fe]=X.getMatrix(Fe),n.sunShadowCascade[x+Fe]=X._cascadeData[Fe];x+=Te,p++}n.sun[f]=he,f++}else if(O.isDirectionalLight){let he=e.get(O);if(he.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,ge=t.get(O);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize=X.mapSize,n.directionalShadow[g]=ge,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=O.shadow.matrix,D++}n.directional[g]=he,g++}else if(O.isSpotLight){let he=e.get(O);he.position.setFromMatrixPosition(O.matrixWorld),he.color.copy(K).multiplyScalar(ne),he.distance=ue,he.coneCos=Math.cos(O.angle),he.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),he.decay=O.decay,n.spot[S]=he;let X=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,X.updateMatrices(O),O.castShadow&&U++),n.spotLightMatrix[S]=X.matrix,O.castShadow){let ge=t.get(O);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize=X.mapSize,n.spotShadow[S]=ge,n.spotShadowMap[S]=ie,_++}S++}else if(O.isRectAreaLight){let he=e.get(O);he.color.copy(K).multiplyScalar(ne),he.halfWidth.set(O.width*.5,0,0),he.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=he,T++}else if(O.isPointLight){let he=e.get(O);if(he.color.copy(O.color).multiplyScalar(O.intensity),he.distance=O.distance,he.decay=O.decay,O.castShadow){let X=O.shadow,ge=t.get(O);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize=X.mapSize,ge.shadowCameraNear=X.camera.near,ge.shadowCameraFar=X.camera.far,n.pointShadow[m]=ge,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=O.shadow.matrix,y++}n.point[m]=he,m++}else if(O.isHemisphereLight){let he=e.get(O);he.skyColor.copy(O.color).multiplyScalar(ne),he.groundColor.copy(O.groundColor).multiplyScalar(ne),n.hemi[b]=he,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==T||N.hemiLength!==b||N.numSunShadows!==p||N.numDirectionalShadows!==D||N.numPointShadows!==y||N.numSpotShadows!==_||N.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-U,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=U,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=S,N.rectAreaLength=T,N.hemiLength=b,N.numSunShadows=p,N.numDirectionalShadows=D,N.numPointShadows=y,N.numSpotShadows=_,N.numSpotMaps=A,n.version=gg++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let D=n.sun[u];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let D=n.directional[d];D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),d++}else if(b.isSpotLight){let D=n.spot[p];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let D=n.rectArea[x];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let D=n.point[f];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function hp(i){let e=new xg(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new hp(i),e.set(s,[o])):r>=a.length?(o=new hp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bg=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Sg=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],up=new _t,oo=new P,xu=new P;function Qg(i,e,t){let n=new ys,s=new de,r=new de,a=new Nt,o=new wl,l=new Cl,c={},h=t.maxTextureSize,u={[Ts]:rn,[rn]:Ts,[qt]:qt},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:vg,fragmentShader:Mg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;this.render=function(y,_,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===tf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let U=i.getRenderTarget(),N=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Ji),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let O=m!==this.type;O&&_.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(ne=>ne.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,ne=y.length;K<ne;K++){let ue=y[K],ie=ue.shadow;if(ie===void 0){it("WebGLShadowMap:",ue,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let he=ie.getFrameExtents();s.multiply(he),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,ie.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=X,ie.map===null||O===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===Br){if(ue.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new En(s.x,s.y,{format:ws,type:Gn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),ie.map.texture.name=ue.name+".shadowMap",ie.map.depthTexture=new ji(s.x,s.y,Ln),ie.map.depthTexture.name=ue.name+".shadowMapDepth",ie.map.depthTexture.format=Di,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Wt,ie.map.depthTexture.magFilter=Wt}else ue.isPointLight?(ie.map=new co(s.x),ie.map.depthTexture=new Aa(s.x,bi)):(ie.map=new En(s.x,s.y),ie.map.depthTexture=new ji(s.x,s.y,bi)),ie.map.depthTexture.name=ue.name+".shadowMap",ie.map.depthTexture.format=Di,this.type===Js?(ie.map.depthTexture.compareFunction=X?au:ru,ie.map.depthTexture.minFilter=_n,ie.map.depthTexture.magFilter=_n):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Wt,ie.map.depthTexture.magFilter=Wt);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let ge=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();ue.isPointLight!==!0&&ie.updateMatrices(ue,A);let Te=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:A.layers;for(let Fe=0;Fe<ge;Fe++){let je=ie.getCamera(Fe);if(ue.isPointLight){let pe=ie.camera,Ce=ie.matrix,J=ue.distance||pe.far;J!==pe.far&&(pe.far=J,pe.updateProjectionMatrix()),oo.setFromMatrixPosition(ue.matrixWorld),pe.position.copy(oo),xu.copy(pe.position),xu.add(bg[Fe]),pe.up.copy(Sg[Fe]),pe.lookAt(xu),pe.updateMatrixWorld(),Ce.makeTranslation(-oo.x,-oo.y,-oo.z),up.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(up,pe.coordinateSystem,pe.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,Fe),i.clear();else{Fe===0&&(i.setRenderTarget(ie.map),i.clear());let pe=ie.getViewport(Fe);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),$.viewport(a)}n=ie.getFrustum(Fe),b(_,A,je,ue,Te,this.type)}ie.isPointLightShadow!==!0&&this.type===Br&&S(ie,A),ie.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(U,N,W)};function S(y,_){let A=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new En(s.x,s.y,{format:ws,type:Gn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,A,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,A,f,x,null)}function T(y,_,A,U){let N=null,W=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(W!==void 0)N=W;else if(N=A.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let $=N.uuid,O=_.uuid,K=c[$];K===void 0&&(K={},c[$]=K);let ne=K[O];ne===void 0&&(ne=N.clone(),K[O]=ne,_.addEventListener("dispose",D)),N=ne}if(N.visible=_.visible,N.wireframe=_.wireframe,U===Br?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:u[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let $=i.properties.get(N);$.light=A}return N}function b(y,_,A,U,N,W){if(y.visible===!1)return;if(y.layers.test(N)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&W===Br)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let K=e.update(y),ne=y.material;if(Array.isArray(ne)){let ue=K.groups;for(let ie=0,he=ue.length;ie<he;ie++){let X=ue[ie],ge=ne[X.materialIndex];if(ge&&ge.visible){let Te=T(y,ge,U,W);y.onBeforeShadow(i,y,_,A,K,Te,X),i.renderBufferDirect(A,null,K,Te,y,X),y.onAfterShadow(i,y,_,A,K,Te,X)}}}else if(ne.visible){let ue=T(y,ne,U,W);y.onBeforeShadow(i,y,_,A,K,ue,null),i.renderBufferDirect(A,null,K,ue,y,null),y.onAfterShadow(i,y,_,A,K,ue,null)}}let O=y.children;for(let K=0,ne=O.length;K<ne;K++)b(O[K],_,A,U,N,W)}function D(y){y.target.removeEventListener("dispose",D);for(let A in c){let U=c[A],N=y.target.uuid;N in U&&(U[N].dispose(),delete U[N])}}}function Ag(i,e){function t(){let E=!1,H=new Nt,ee=null,se=new Nt(0,0,0,0);return{setMask:function(ye){ee!==ye&&!E&&(i.colorMask(ye,ye,ye,ye),ee=ye)},setLocked:function(ye){E=ye},setClear:function(ye,Ee,Re,Me,He){He===!0&&(ye*=Me,Ee*=Me,Re*=Me),H.set(ye,Ee,Re,Me),se.equals(H)===!1&&(i.clearColor(ye,Ee,Re,Me),se.copy(H))},reset:function(){E=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let E=!1,H=!1,ee=null,se=null,ye=null;return{setReversed:function(Ee){if(H!==Ee){let Re=e.get("EXT_clip_control");Ee?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),H=Ee;let Me=ye;ye=null,this.setClear(Me)}},getReversed:function(){return H},setTest:function(Ee){Ee?v(i.DEPTH_TEST):R(i.DEPTH_TEST)},setMask:function(Ee){ee!==Ee&&!E&&(i.depthMask(Ee),ee=Ee)},setFunc:function(Ee){if(H&&(Ee=Ff[Ee]),se!==Ee){switch(Ee){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=Ee}},setLocked:function(Ee){E=Ee},setClear:function(Ee){ye!==Ee&&(ye=Ee,H&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){E=!1,ee=null,se=null,ye=null,H=!1}}}function s(){let E=!1,H=null,ee=null,se=null,ye=null,Ee=null,Re=null,Me=null,He=null;return{setTest:function(Be){E||(Be?v(i.STENCIL_TEST):R(i.STENCIL_TEST))},setMask:function(Be){H!==Be&&!E&&(i.stencilMask(Be),H=Be)},setFunc:function(Be,Le,lt){(ee!==Be||se!==Le||ye!==lt)&&(i.stencilFunc(Be,Le,lt),ee=Be,se=Le,ye=lt)},setOp:function(Be,Le,lt){(Ee!==Be||Re!==Le||Me!==lt)&&(i.stencilOp(Be,Le,lt),Ee=Be,Re=Le,Me=lt)},setLocked:function(Be){E=Be},setClear:function(Be){He!==Be&&(i.clearStencil(Be),He=Be)},reset:function(){E=!1,H=null,ee=null,se=null,ye=null,Ee=null,Re=null,Me=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,T=null,b=null,D=null,y=null,_=null,A=new Ge(0,0,0),U=0,N=!1,W=null,$=null,O=null,K=null,ne=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,he=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(X)[1]),ie=he>=1):X.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ie=he>=2);let ge=null,Te={},Fe=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),pe=new Nt().fromArray(Fe),Ce=new Nt().fromArray(je);function J(E,H,ee,se){let ye=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(E,Ee),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<ee;Re++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(H+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Ee}let ae={};ae[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),v(i.DEPTH_TEST),a.setFunc(Mr),j(!1),me(zh),v(i.CULL_FACE),z(Ji);function v(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function R(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function w(E,H){return E===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===H&&d[i.READ_FRAMEBUFFER]===H?!1:(i.bindFramebuffer(i.FRAMEBUFFER,H),d[i.DRAW_FRAMEBUFFER]=H,d[i.READ_FRAMEBUFFER]=H,!0):d[E]===H?!1:(i.bindFramebuffer(E,H),d[E]=H,!0)}function F(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),d[E]||null}function oe(E,H){let ee=p,se=!1;if(E){ee=f.get(H),ee===void 0&&(ee=[],f.set(H,ee));let ye=E.textures;if(ee.length!==ye.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Re=ye.length;Ee<Re;Ee++)ee[Ee]=i.COLOR_ATTACHMENT0+Ee;ee.length=ye.length,se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,se=!0);se&&i.drawBuffers(ee)}function ce(E){return x!==E?(i.useProgram(E),x=E,!0):!1}let C={[Ki]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};C[rf]=i.MIN,C[af]=i.MAX;let B={[of]:i.ZERO,[Ya]:i.ONE,[lf]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function z(E,H,ee,se,ye,Ee,Re,Me,He,Be){if(E===Ji){g===!0&&(R(i.BLEND),g=!1);return}if(g===!1&&(v(i.BLEND),g=!0),E!==zl){if(E!==m||Be!==N){if((S!==Ki||D!==Ki)&&(i.blendEquation(i.FUNC_ADD),S=Ki,D=Ki),Be)switch(E){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",E);break}else switch(E){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",E);break}T=null,b=null,y=null,_=null,A.set(0,0,0),U=0,m=E,N=Be}return}ye=ye||H,Ee=Ee||ee,Re=Re||se,(H!==S||ye!==D)&&(i.blendEquationSeparate(C[H],C[ye]),S=H,D=ye),(ee!==T||se!==b||Ee!==y||Re!==_)&&(i.blendFuncSeparate(B[ee],B[se],B[Ee],B[Re]),T=ee,b=se,y=Ee,_=Re),(Me.equals(A)===!1||He!==U)&&(i.blendColor(Me.r,Me.g,Me.b,He),A.copy(Me),U=He),m=E,N=!1}function Y(E,H){E.side===qt?R(i.CULL_FACE):v(i.CULL_FACE);let ee=E.side===rn;H&&(ee=!ee),j(ee),E.blending===Or&&E.transparent===!1?z(Ji):z(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let se=E.stencilWrite;o.setTest(se),se&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),V(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?v(i.SAMPLE_ALPHA_TO_COVERAGE):R(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(E){W!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),W=E)}function me(E){E!==Kd?(v(i.CULL_FACE),E!==$&&(E===zh?i.cullFace(i.BACK):E===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):R(i.CULL_FACE),$=E}function _e(E){E!==O&&(ie&&i.lineWidth(E),O=E)}function V(E,H,ee){E?(v(i.POLYGON_OFFSET_FILL),(K!==H||ne!==ee)&&(K=H,ne=ee,a.getReversed()&&(H=-H,ee=-ee),i.polygonOffset(H,ee))):R(i.POLYGON_OFFSET_FILL)}function G(E){E?v(i.SCISSOR_TEST):R(i.SCISSOR_TEST)}function Ae(E){E===void 0&&(E=i.TEXTURE0+ue-1),ge!==E&&(i.activeTexture(E),ge=E)}function k(E,H,ee){ee===void 0&&(ge===null?ee=i.TEXTURE0+ue-1:ee=ge);let se=Te[ee];se===void 0&&(se={type:void 0,texture:void 0},Te[ee]=se),(se.type!==E||se.texture!==H)&&(ge!==ee&&(i.activeTexture(ee),ge=ee),i.bindTexture(E,H||ae[E]),se.type=E,se.texture=H)}function ut(){let E=Te[ge];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(E){at("WebGLState:",E)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(E){at("WebGLState:",E)}}function Qe(){try{i.texSubImage2D(...arguments)}catch(E){at("WebGLState:",E)}}function gt(){try{i.texSubImage3D(...arguments)}catch(E){at("WebGLState:",E)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(E){at("WebGLState:",E)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(E){at("WebGLState:",E)}}function I(){try{i.texStorage2D(...arguments)}catch(E){at("WebGLState:",E)}}function M(){try{i.texStorage3D(...arguments)}catch(E){at("WebGLState:",E)}}function te(){try{i.texImage2D(...arguments)}catch(E){at("WebGLState:",E)}}function we(){try{i.texImage3D(...arguments)}catch(E){at("WebGLState:",E)}}function Se(E){return u[E]!==void 0?u[E]:i.getParameter(E)}function Pe(E,H){u[E]!==H&&(i.pixelStorei(E,H),u[E]=H)}function De(E){pe.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),pe.copy(E))}function ve(E){Ce.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),Ce.copy(E))}function be(E,H){let ee=c.get(H);ee===void 0&&(ee=new WeakMap,c.set(H,ee));let se=ee.get(E);se===void 0&&(se=i.getUniformBlockIndex(H,E.name),i.uniformBlockBinding(H,se,se),ee.set(E,se))}function L(E,H,ee){let ye=c.get(H).get(E);l[ye]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ee),l[ye]=ee)}function Z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ge=null,Te={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,T=null,b=null,D=null,y=null,_=null,A=new Ge(0,0,0),U=0,N=!1,W=null,$=null,O=null,K=null,ne=null,pe.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:v,disable:R,bindFramebuffer:w,getBoundFramebuffer:F,drawBuffers:oe,useProgram:ce,setBlending:z,setMaterial:Y,setFlipSided:j,setCullFace:me,setLineWidth:_e,setPolygonOffset:V,setScissorTest:G,activeTexture:Ae,bindTexture:k,unbindTexture:ut,compressedTexImage2D:ct,compressedTexImage3D:pt,texImage2D:te,texImage3D:we,pixelStorei:Pe,getParameter:Se,updateUBOMapping:be,uniformBlockBinding:L,texStorage2D:I,texStorage3D:M,texSubImage2D:Qe,texSubImage3D:gt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:st,scissor:De,viewport:ve,reset:Z}}function Tg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,M){return g?new OffscreenCanvas(I,M):ya("canvas")}function S(I,M,te){let we=1,Se=st(I);if((Se.width>te||Se.height>te)&&(we=te/Math.max(Se.width,Se.height)),we<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Pe=Math.floor(we*Se.width),De=Math.floor(we*Se.height);d===void 0&&(d=m(Pe,De));let ve=M?m(Pe,De):d;return ve.width=Pe,ve.height=De,ve.getContext("2d").drawImage(I,0,0,Pe,De),it("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+Pe+"x"+De+")."),ve}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),I;return I}function T(I){return I.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,M,te,we,Se,Pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let De;we&&(De=e.get("EXT_texture_norm16"),De||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=M;if(M===i.RED&&(te===i.FLOAT&&(ve=i.R32F),te===i.HALF_FLOAT&&(ve=i.R16F),te===i.UNSIGNED_BYTE&&(ve=i.R8),te===i.UNSIGNED_SHORT&&De&&(ve=De.R16_EXT),te===i.SHORT&&De&&(ve=De.R16_SNORM_EXT)),M===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ve=i.R8UI),te===i.UNSIGNED_SHORT&&(ve=i.R16UI),te===i.UNSIGNED_INT&&(ve=i.R32UI),te===i.BYTE&&(ve=i.R8I),te===i.SHORT&&(ve=i.R16I),te===i.INT&&(ve=i.R32I)),M===i.RG&&(te===i.FLOAT&&(ve=i.RG32F),te===i.HALF_FLOAT&&(ve=i.RG16F),te===i.UNSIGNED_BYTE&&(ve=i.RG8),te===i.UNSIGNED_SHORT&&De&&(ve=De.RG16_EXT),te===i.SHORT&&De&&(ve=De.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ve=i.RG8UI),te===i.UNSIGNED_SHORT&&(ve=i.RG16UI),te===i.UNSIGNED_INT&&(ve=i.RG32UI),te===i.BYTE&&(ve=i.RG8I),te===i.SHORT&&(ve=i.RG16I),te===i.INT&&(ve=i.RG32I)),M===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),te===i.UNSIGNED_INT&&(ve=i.RGB32UI),te===i.BYTE&&(ve=i.RGB8I),te===i.SHORT&&(ve=i.RGB16I),te===i.INT&&(ve=i.RGB32I)),M===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),te===i.UNSIGNED_INT&&(ve=i.RGBA32UI),te===i.BYTE&&(ve=i.RGBA8I),te===i.SHORT&&(ve=i.RGBA16I),te===i.INT&&(ve=i.RGBA32I)),M===i.RGB&&(te===i.UNSIGNED_SHORT&&De&&(ve=De.RGB16_EXT),te===i.SHORT&&De&&(ve=De.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),M===i.RGBA){let be=Pe?xa:bt.getTransfer(Se);te===i.FLOAT&&(ve=i.RGBA32F),te===i.HALF_FLOAT&&(ve=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ve=be===wt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&De&&(ve=De.RGBA16_EXT),te===i.SHORT&&De&&(ve=De.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function _(I,M){let te;return I?M===null||M===bi||M===er?te=i.DEPTH24_STENCIL8:M===Ln?te=i.DEPTH32F_STENCIL8:M===zr&&(te=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===er?te=i.DEPTH_COMPONENT24:M===Ln?te=i.DEPTH_COMPONENT32F:M===zr&&(te=i.DEPTH_COMPONENT16),te}function A(I,M){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wt&&I.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function U(I){let M=new WeakRef(I);n.get(I).__ref=M,p.add(M),x.register(I,M,M)}function N(I){let M=n.get(I).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function W(I){O(I.target)}function $(I){K(I.target)}function O(I){I.removeEventListener("dispose",W),N(I),ue(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function K(I){I.removeEventListener("dispose",$),N(I),he(I)}function ne(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?K(M):O(M))}p.clear(),u.clear()}function ue(I){let M=n.get(I);if(M.__webglInit===void 0)return;let te=I.source,we=f.get(te);if(we){let Se=we[M.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&ie(I),Object.keys(we).length===0&&f.delete(te)}n.remove(I)}function ie(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let te=I.source,we=f.get(te);delete we[M.__cacheKey],a.memory.textures--}function he(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let te=I.depthTexture;if(te&&te.renderTarget===I&&O(te),I.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(M.__webglFramebuffer[Se]))for(let Pe=0;Pe<M.__webglFramebuffer[Se].length;Pe++)i.deleteFramebuffer(M.__webglFramebuffer[Se][Pe]);else i.deleteFramebuffer(M.__webglFramebuffer[Se]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Se])}else{if(Array.isArray(M.__webglFramebuffer))for(let Se=0;Se<M.__webglFramebuffer.length;Se++)i.deleteFramebuffer(M.__webglFramebuffer[Se]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Se=0;Se<M.__webglColorRenderbuffer.length;Se++)M.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Se]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let we=I.textures;for(let Se=0,Pe=we.length;Se<Pe;Se++){let De=n.get(we[Se]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(we[Se])}n.remove(I)}let X=0;function ge(){X=0}function Te(){return X}function Fe(I){X=I}function je(){let I=X;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function pe(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Ce(I,M){let te=n.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&te.__version!==I.version){let we=I.image;if(we===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{z(te,I,M);return}}else I.isExternalTexture&&(te.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+M)}function J(I,M){let te=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){z(te,I,M);return}else I.isExternalTexture&&(te.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+M)}function ae(I,M){let te=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){z(te,I,M);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+M)}function v(I,M){let te=n.get(I);if(I.version>0&&te.__version!==I.version){Y(te,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+M)}let R={[_s]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},w={[Wt]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[Jh]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[Ks]:i.LINEAR_MIPMAP_LINEAR},F={[Af]:i.NEVER,[ou]:i.ALWAYS,[Tf]:i.LESS,[ru]:i.LEQUAL,[Ef]:i.EQUAL,[au]:i.GEQUAL,[wf]:i.GREATER,[Cf]:i.NOTEQUAL};function oe(I,M){let te=M.magFilter,we=M.minFilter;if(M.type===Ln&&M.format!==Di&&M.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((te!==Wt||we!==Wt&&we!==Vl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Wt,we=we!==Wt&&we!==_n&&M.mipmaps.length>0?Vl:Wt),i.texParameteri(I,i.TEXTURE_WRAP_S,R[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,R[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,R[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,w[te]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,w[we]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wt||M.minFilter!==Jh&&M.minFilter!==Ks||M.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ce(I,M){let te=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",W),U(M));let we=M.source,Se=f.get(we);Se===void 0&&(Se={},f.set(we,Se));let Pe=pe(M);if(Pe!==I.__cacheKey){Se[Pe]===void 0&&(Se[Pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),Se[Pe].usedTimes++;let De=Se[I.__cacheKey];De!==void 0&&(Se[I.__cacheKey].usedTimes--,De.usedTimes===0&&ie(M)),I.__cacheKey=Pe,I.__webglTexture=Se[Pe].texture}return te}function C(I,M,te){return Math.floor(Math.floor(I/te)/M)}function B(I,M,te,we){let Pe=I.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,te,we,M.data);else{Pe.sort((Z,E)=>Z.start-E.start);let De=0;for(let Z=1;Z<Pe.length;Z++){let E=Pe[De],H=Pe[Z],ee=E.start+E.count,se=C(H.start,M.width,4),ye=C(E.start,M.width,4);H.start<=ee+1&&se===ye&&C(H.start+H.count-1,M.width,4)===se?E.count=Math.max(E.count,H.start+H.count-E.start):(++De,Pe[De]=H)}Pe.length=De+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),L=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Z=0,E=Pe.length;Z<E;Z++){let H=Pe[Z],ee=Math.floor(H.start/4),se=Math.ceil(H.count/4),ye=ee%M.width,Ee=Math.floor(ee/M.width),Re=se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,ye,Ee,Re,Me,te,we,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,L)}}function z(I,M,te){let we=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(we=i.TEXTURE_3D);let Se=ce(I,M),Pe=M.source;t.bindTexture(we,I.__webglTexture,i.TEXTURE0+te);let De=n.get(Pe);if(Pe.version!==De.__version||Se===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=bt.getPrimaries(bt.workingColorSpace),He=M.colorSpace===ts?null:bt.getPrimaries(M.colorSpace),Be=M.colorSpace===ts||Me===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let be=S(M.image,!1,s.maxTextureSize);be=Ke(M,be);let L=r.convert(M.format,M.colorSpace),Z=r.convert(M.type),E=y(M.internalFormat,L,Z,M.normalized,M.colorSpace,M.isVideoTexture);oe(we,M);let H,ee=M.mipmaps,se=M.isVideoTexture!==!0,ye=De.__version===void 0||Se===!0,Ee=Pe.dataReady,Re=A(M,be);if(M.isDepthTexture)E=_(M.format===Ni,M.type),ye&&(se?t.texStorage2D(i.TEXTURE_2D,1,E,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,E,be.width,be.height,0,L,Z,null));else if(M.isDataTexture)if(ee.length>0){se&&ye&&t.texStorage2D(i.TEXTURE_2D,Re,E,ee[0].width,ee[0].height);for(let Me=0,He=ee.length;Me<He;Me++)H=ee[Me],se?Ee&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,H.width,H.height,L,Z,H.data):t.texImage2D(i.TEXTURE_2D,Me,E,H.width,H.height,0,L,Z,H.data);M.generateMipmaps=!1}else se?(ye&&t.texStorage2D(i.TEXTURE_2D,Re,E,be.width,be.height),Ee&&B(M,be,L,Z)):t.texImage2D(i.TEXTURE_2D,0,E,be.width,be.height,0,L,Z,be.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){se&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,E,ee[0].width,ee[0].height,be.depth);for(let Me=0,He=ee.length;Me<He;Me++)if(H=ee[Me],M.format!==Si)if(L!==null)if(se){if(Ee)if(M.layerUpdates.size>0){let Be=gu(H.width,H.height,M.format,M.type);for(let Le of M.layerUpdates){let lt=H.data.subarray(Le*Be/H.data.BYTES_PER_ELEMENT,(Le+1)*Be/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Le,H.width,H.height,1,L,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,H.width,H.height,be.depth,L,H.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,E,H.width,H.height,be.depth,0,H.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,H.width,H.height,be.depth,L,Z,H.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,E,H.width,H.height,be.depth,0,L,Z,H.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{se&&ye&&t.texStorage2D(i.TEXTURE_2D,Re,E,ee[0].width,ee[0].height);for(let Me=0,He=ee.length;Me<He;Me++)H=ee[Me],M.format!==Si?L!==null?se?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,H.width,H.height,L,H.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,E,H.width,H.height,0,H.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Ee&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,H.width,H.height,L,Z,H.data):t.texImage2D(i.TEXTURE_2D,Me,E,H.width,H.height,0,L,Z,H.data)}else if(M.isDataArrayTexture)if(se){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,E,be.width,be.height,be.depth),Ee)if(M.layerUpdates.size>0){let Me=gu(be.width,be.height,M.format,M.type);for(let He of M.layerUpdates){let Be=be.data.subarray(He*Me/be.data.BYTES_PER_ELEMENT,(He+1)*Me/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,be.width,be.height,1,L,Z,Be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,L,Z,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,E,be.width,be.height,be.depth,0,L,Z,be.data);else if(M.isData3DTexture)se?(ye&&t.texStorage3D(i.TEXTURE_3D,Re,E,be.width,be.height,be.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,L,Z,be.data)):t.texImage3D(i.TEXTURE_3D,0,E,be.width,be.height,be.depth,0,L,Z,be.data);else if(M.isFramebufferTexture){if(ye)if(se)t.texStorage2D(i.TEXTURE_2D,Re,E,be.width,be.height);else{let Me=be.width,He=be.height;for(let Be=0;Be<Re;Be++)t.texImage2D(i.TEXTURE_2D,Be,E,Me,He,0,L,Z,null),Me>>=1,He>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),be.hasAttribute("drawable")||be.setAttribute("drawable",""),be.parentNode!==Me){Me.appendChild(be),u.add(M),Me.onpaint=lt=>{let Ut=lt.changedElements;for(let Mn of u)Ut.includes(Mn.image)&&(Mn.needsUpdate=!0)},Me.requestPaint();return}let He;try{He=Me.getElementImageDefaultSize(be)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;Me.requestPaint();return}let Be=Math.ceil(He.width),Le=Math.ceil(He.height);if(Be===0||Le===0)return;(ye||I.__width!==Be||I.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Be,I.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,be,{width:Be,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&ye){let Me=st(ee[0]);t.texStorage2D(i.TEXTURE_2D,Re,E,Me.width,Me.height)}for(let Me=0,He=ee.length;Me<He;Me++)H=ee[Me],se?Ee&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,L,Z,H):t.texImage2D(i.TEXTURE_2D,Me,E,L,Z,H);M.generateMipmaps=!1}else if(se){if(ye){let Me=st(be);t.texStorage2D(i.TEXTURE_2D,Re,E,Me.width,Me.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,L,Z,be)}else t.texImage2D(i.TEXTURE_2D,0,E,L,Z,be);T(M)&&M.mipmapsAutoUpdate===!0&&b(we),De.__version=Pe.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Y(I,M,te){if(M.image.length!==6)return;let we=ce(I,M),Se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+te);let Pe=n.get(Se);if(Se.version!==Pe.__version||we===!0){t.activeTexture(i.TEXTURE0+te);let De=bt.getPrimaries(bt.workingColorSpace),ve=M.colorSpace===ts?null:bt.getPrimaries(M.colorSpace),be=M.colorSpace===ts||De===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let L=M.isCompressedTexture||M.image[0].isCompressedTexture,Z=M.image[0]&&M.image[0].isDataTexture,E=[];for(let Le=0;Le<6;Le++)!L&&!Z?E[Le]=S(M.image[Le],!0,s.maxCubemapSize):E[Le]=Z?M.image[Le].image:M.image[Le],E[Le]=Ke(M,E[Le]);let H=E[0],ee=r.convert(M.format,M.colorSpace),se=r.convert(M.type),ye=y(M.internalFormat,ee,se,M.normalized,M.colorSpace),Ee=M.isVideoTexture!==!0,Re=Pe.__version===void 0||we===!0,Me=Se.dataReady,He=A(M,H);oe(i.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(ye=_(M.format===Ni,M.type),Re)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,H.width,H.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,H.width,H.height,0,ee,se,null)}else if(L){Ee&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ye,H.width,H.height);for(let Le=0;Le<6;Le++){Be=E[Le].mipmaps;for(let lt=0;lt<Be.length;lt++){let Ut=Be[lt];M.format!==Si?ee!==null?Ee?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,0,0,Ut.width,Ut.height,ee,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,ye,Ut.width,Ut.height,0,Ut.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,0,0,Ut.width,Ut.height,ee,se,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,ye,Ut.width,Ut.height,0,ee,se,Ut.data)}}}else{if(Be=M.mipmaps,Ee&&Re){Be.length>0&&He++;let Le=st(E[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ye,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Z){Ee?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,E[Le].width,E[Le].height,ee,se,E[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,E[Le].width,E[Le].height,0,ee,se,E[Le].data);for(let lt=0;lt<Be.length;lt++){let Mn=Be[lt].image[Le].image;Ee?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,0,0,Mn.width,Mn.height,ee,se,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,ye,Mn.width,Mn.height,0,ee,se,Mn.data)}}else{Ee?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ee,se,E[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,ee,se,E[Le]);for(let lt=0;lt<Be.length;lt++){let Ut=Be[lt];Ee?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,0,0,ee,se,Ut.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,ye,ee,se,Ut.image[Le])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Pe.__version=Se.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function j(I,M,te,we,Se,Pe){let De=r.convert(te.format,te.colorSpace),ve=r.convert(te.type),be=y(te.internalFormat,De,ve,te.normalized,te.colorSpace),L=n.get(M),Z=n.get(te);if(Z.__renderTarget=M,!L.__hasExternalTextures){let E=Math.max(1,M.width>>Pe),H=Math.max(1,M.height>>Pe);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,Pe,be,E,H,M.depth,0,De,ve,null):t.texImage2D(Se,Pe,be,E,H,0,De,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Se,Z.__webglTexture,0,pt(M)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,Se,Z.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(I,M,te){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let we=M.depthTexture,Se=we&&we.isDepthTexture?we.type:null,Pe=_(M.stencilBuffer,Se),De=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(M),Pe,M.width,M.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(M),Pe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,I)}else{let we=M.textures;for(let Se=0;Se<we.length;Se++){let Pe=we[Se],De=r.convert(Pe.format,Pe.colorSpace),ve=r.convert(Pe.type),be=y(Pe.internalFormat,De,ve,Pe.normalized,Pe.colorSpace);Qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(M),be,M.width,M.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(M),be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(I,M,te){let we=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(M.depthTexture);Se.__renderTarget=M;let Pe=we?M.depthTexture.image[0]:M.depthTexture.image;(!Se.__webglTexture||Pe.width!==M.width||Pe.height!==M.height)&&(Pe.width=M.width,Pe.height=M.height,M.depthTexture.needsUpdate=!0),we?v(M.depthTexture,0):Ce(M.depthTexture,0);let De=Se.__webglTexture,ve=pt(M),be=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,L=M.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Di)Qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,be,De,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,L,be,De,0);else if(M.depthTexture.format===Ni)Qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,be,De,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,L,be,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(I){let M=n.get(I),te=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let we=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),we){let Se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,we.removeEventListener("dispose",Se)};we.addEventListener("dispose",Se),M.__depthDisposeCallback=Se}M.__boundDepthTexture=we}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(te)for(let we=0;we<6;we++)_e(M.__webglFramebuffer[we],I,we);else I.texture.mipmaps.length>0?_e(M.__webglFramebuffer[0],I,0):_e(M.__webglFramebuffer,I,0);else if(te){M.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[we]),M.__webglDepthbuffer[we]===void 0)M.__webglDepthbuffer[we]=i.createRenderbuffer(),me(M.__webglDepthbuffer[we],I,!1);else{let Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=M.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,Pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),me(M.__webglDepthbuffer,I,!1);else{let Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(I,M,te){let we=n.get(I);M!==void 0&&j(we.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&V(I)}function Ae(I){let M=I.texture,te=n.get(I),we=n.get(M);I.addEventListener("dispose",$),U(I);let Se=I.textures,Pe=I.isWebGLCubeRenderTarget===!0,De=Se.length>1;if(De||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=M.version,a.memory.textures++),Pe){te.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps.length>0){te.__webglFramebuffer[ve]=[];for(let be=0;be<M.mipmaps.length;be++)te.__webglFramebuffer[ve][be]=i.createFramebuffer()}else te.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(M.mipmaps.length>0){te.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)te.__webglFramebuffer[ve]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(De)for(let ve=0,be=Se.length;ve<be;ve++){let L=n.get(Se[ve]);L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Qe(I)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ve=0;ve<Se.length;ve++){let be=Se[ve];te.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[ve]);let L=r.convert(be.format,be.colorSpace),Z=r.convert(be.type),E=y(be.internalFormat,L,Z,be.normalized,be.colorSpace,I.isXRRenderTarget===!0),H=pt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,E,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,te.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),me(te.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),oe(i.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)j(te.__webglFramebuffer[ve][be],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else j(te.__webglFramebuffer[ve],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);T(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(De){for(let ve=0,be=Se.length;ve<be;ve++){let L=Se[ve],Z=n.get(L),E=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(E=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,Z.__webglTexture),oe(E,L),j(te.__webglFramebuffer,I,L,i.COLOR_ATTACHMENT0+ve,E,0),T(L)&&b(E)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,we.__webglTexture),oe(ve,M),M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)j(te.__webglFramebuffer[be],I,M,i.COLOR_ATTACHMENT0,ve,be);else j(te.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ve,0);T(M)?b(ve):M.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&V(I)}function k(I){let M=I.textures;for(let te=0,we=M.length;te<we;te++){let Se=M[te];if(T(Se)&&Se.mipmapsAutoUpdate===!0){let Pe=D(I),De=n.get(Se).__webglTexture;t.bindTexture(Pe,De),b(Pe),t.unbindTexture()}}}let ut=[];function ct(I){if(I.samples>0){if(Qe(I)===!1){let M=I.textures,te=I.width,we=I.height,Se=i.COLOR_BUFFER_BIT,Pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(I),ve=M.length>1;if(ve)for(let L=0;L<M.length;L++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let L=0;L<M.length;L++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[L]);let Z=n.get(M[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,te,we,0,0,te,we,Se,i.NEAREST),l===!0&&(ut.length=0,ut.push(i.COLOR_ATTACHMENT0+L),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ut.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let L=0;L<M.length;L++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,De.__webglColorRenderbuffer[L]);let Z=n.get(M[L]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function pt(I){return Math.min(s.maxSamples,I.samples)}function Qe(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gt(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Ke(I,M){let te=I.colorSpace,we=I.format,Se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||te!==_a&&te!==ts&&(bt.getTransfer(te)===wt?(we!==Si||Se!==Vn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",te)),M}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=ge,this.getTextureUnits=Te,this.setTextureUnits=Fe,this.setTexture2D=Ce,this.setTexture2DArray=J,this.setTexture3D=ae,this.setTextureCube=v,this.rebindTextures=G,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Qe,this.dispose=ne}function Eg(i,e){function t(n,s=ts){let r,a=bt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===eu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Si)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Ka||n===eo||n===to||n===no)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===$l||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===io||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Qc||n===so||n===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:wg,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Tu,m={},S=t.getContextAttributes(),T=null,b=null,D=[],y=[],_=new de,A=null,U=null,N=new mn;N.viewport=new Nt;let W=new mn;W.viewport=new Nt;let $=[N,W],O=new Ol,K=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Ce=D[pe];return Ce===void 0&&(Ce=new Er,D[pe]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(pe){let Ce=D[pe];return Ce===void 0&&(Ce=new Er,D[pe]=Ce),Ce.getGripSpace()},this.getHand=function(pe){let Ce=D[pe];return Ce===void 0&&(Ce=new Er,D[pe]=Ce),Ce.getHandSpace()};function ue(pe){let Ce=y.indexOf(pe.inputSource);if(Ce===-1)return;let J=D[Ce];J!==void 0&&(J.update(pe.inputSource,pe.frame,c||a),J.dispatchEvent({type:pe.type,data:pe.inputSource}))}function ie(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",he);for(let pe=0;pe<D.length;pe++){let Ce=y[pe];Ce!==null&&(y[pe]=null,D[pe].disconnect(Ce))}K=null,ne=null,g.reset();for(let pe in m)delete m[pe];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,b=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),U!==null){let pe=U.camera;pe.fov=U.fov,pe.zoom=U.zoom,pe.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){r=pe,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){o=pe,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(pe){c=pe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(pe){if(s=pe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",he),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ae=null,v=null;S.depth&&(v=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=S.stencil?Ni:Di,ae=S.stencil?er:bi);let R={colorFormat:t.RGBA8,depthFormat:v,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(R),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new En(d.textureWidth,d.textureHeight,{format:Si,type:Vn,depthTexture:new ji(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function he(pe){for(let Ce=0;Ce<pe.removed.length;Ce++){let J=pe.removed[Ce],ae=y.indexOf(J);ae>=0&&(y[ae]=null,D[ae].disconnect(J))}for(let Ce=0;Ce<pe.added.length;Ce++){let J=pe.added[Ce],ae=y.indexOf(J);if(ae===-1){for(let R=0;R<D.length;R++)if(R>=y.length){y.push(J),ae=R;break}else if(y[R]===null){y[R]=J,ae=R;break}if(ae===-1)break}let v=D[ae];v&&v.connect(J)}}function X(pe,Ce){Ce===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Ce.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(s===null)return;let Ce=pe.near,J=pe.far;g.texture!==null&&(g.depthNear>0&&(Ce=g.depthNear),g.depthFar>0&&(J=g.depthFar)),O.near=W.near=N.near=Ce,O.far=W.far=N.far=J,(K!==O.near||ne!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),K=O.near,ne=O.far),O.layers.mask=pe.layers.mask|6,N.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let ae=pe.parent,v=O.cameras;X(O,ae);for(let R=0;R<v.length;R++)X(v[R],ae);O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),U===null&&pe.isPerspectiveCamera&&(U={camera:pe,fov:pe.fov,zoom:pe.zoom}),ge(pe,O,ae)};function ge(pe,Ce,J){J===null?pe.matrix.copy(Ce.matrixWorld):(pe.matrix.copy(J.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Ce.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Ce.projectionMatrix),pe.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=Gs*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(pe){l=pe,d!==null&&(d.fixedFoveation=pe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=pe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(pe){return m[pe]};let Te=null;function Fe(pe,Ce){if(h=Ce.getViewerPose(c||a),p=Ce,h!==null){let J=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ae=!1;J.length!==O.cameras.length&&(O.cameras.length=0,ae=!0);for(let F=0;F<J.length;F++){let oe=J[F],ce=null;if(f!==null)ce=f.getViewport(oe);else{let B=u.getViewSubImage(d,oe);ce=B.viewport,F===0&&(e.setRenderTargetTextures(b,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(b))}let C=$[F];C===void 0&&(C=new mn,C.layers.enable(F),C.viewport=new Nt,$[F]=C),C.matrix.fromArray(oe.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(oe.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(ce.x,ce.y,ce.width,ce.height),F===0&&(O.matrix.copy(C.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ae===!0&&O.cameras.push(C)}let v=s.enabledFeatures;if(v&&v.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(J[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(v&&v.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<J.length;F++){let oe=J[F].camera;if(oe){let ce=m[oe];ce||(ce=new Ta,m[oe]=ce);let C=u.getCameraImage(oe);ce.sourceTexture=C}}}}for(let J=0;J<D.length;J++){let ae=y[J],v=D[J];ae!==null&&v!==void 0&&v.update(ae,Ce,c||a)}Te&&Te(pe,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),p=null}let je=new dp;je.setAnimationLoop(Fe),this.setAnimationLoop=function(pe){Te=pe},this.dispose=function(){}}},Rg=new _t,bp=new tt;bp.set(-1,0,0,0,1,0,0,0,1);function Pg(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,fu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),T=S.envMap,b=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,e,t,n){let s={},r={};function a(S,T){let b=T.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,T){let b=s[S.id];b===void 0&&(p(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",g));let D=T.program;n.updateUBOMapping(S,D);let y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let T=i.createBuffer(),b=S.__size,D=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,D),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,_=b.length;y<_;y++){let A=b[y];if(Array.isArray(A))for(let U=0,N=A.length;U<N;U++)h(A[U],y,U,D);else h(A,y,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,b,D){if(d(S,T,b,D)===!0){let y=S.__offset,_=S.value;if(Array.isArray(_)){let A=0;for(let U=0;U<_.length;U++){let N=_[U],W=x(N,!0);u(N,S.__data,A),A+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function u(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function d(S,T,b,D){let y=S.value,_=T+"_"+b;if(Array.isArray(y)){D[_]===void 0&&(D[_]=[]);let A=D[_],U=!1;for(let N=0;N<y.length;N++)f(y[N],A,N)===!0&&(U=!0);return U}return f(y,D,_)}function f(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let D=T[b];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function p(S){let T=S.uniforms,b=0,D=16;for(let _=0,A=T.length;_<A;_++){let U=Array.isArray(T[_])?T[_]:[T[_]];for(let N=0,W=U.length;N<W;N++){let $=U[N],O=Array.isArray($.value)?$.value:[$.value],K=Array.isArray(T[_])||Array.isArray($.value),ne=b;for(let ie=0,he=O.length;ie<he;ie++){let X=O[ie],ge=x(X,K),Te=b%D,Fe=Te%ge.boundary,je=Te+Fe;b+=Fe,je!==0&&D-je<ge.storage&&(b+=D-je),ie===0&&(ne=b),b+=ge.storage}let ue=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ue((b-ne)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ne}}let y=b%D;return y>0&&(b+=D-y),S.__size=b,S.__cache={},this}function x(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):it("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let T=S.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var Dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Fg(){return Ui===null&&(Ui=new ba(Dg,16,16,ws,Gn),Ui.name="DFG_LUT",Ui.minFilter=_n,Ui.magFilter=_n,Ui.wrapS=ri,Ui.wrapT=ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Rc=class{constructor(e={}){let{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Yl,Zl,ql]),m=new Set([Vn,bi,zr,er,Hl,Wl]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,y=null,_=[],A=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,W=!1,$=null,O=null,K=null,ne=null;this._outputColorSpace=nn;let ue=0,ie=0,he=null,X=-1,ge=null,Te=new Nt,Fe=new Nt,je=null,pe=new Ge(0),Ce=0,J=t.width,ae=t.height,v=1,R=null,w=null,F=new Nt(0,0,J,ae),oe=new Nt(0,0,J,ae),ce=!1,C=new ys,B=new _l,z=!1,Y=!1,j=new _t,me=new P,_e=new Nt,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function Ae(){return he===null?v:1}let k=n;function ut(Q,q){return t.getContext(Q,q)}let ct,pt,Qe,gt,Ke,st,I,M,te,we,Se,Pe,De,ve,be,L,Z,E,H,ee,se,ye,Ee;try{let Q={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Le,!1),k===null){let q="webgl2";if(k=ut(q,Q),k===null)throw ut(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(Q){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),at("WebGLRenderer: "+Q.message),Q}function Re(){ct=new W3(k),ct.init(),se=new Eg(k,ct),pt=new F3(k,ct,e,se),Qe=new Ag(k,ct),pt.reversedDepthBuffer&&d&&Qe.buffers.depth.setReversed(!0),O=k.createFramebuffer(),K=k.createFramebuffer(),ne=k.createFramebuffer(),gt=new Z3(k),Ke=new ug,st=new Tg(k,ct,Qe,Ke,pt,se,gt),I=new H3(N),M=new q1(k),ye=new I3(k,M),te=new X3(k,M,gt,ye),we=new j3(k,te,M,ye,gt),E=new Y3(k,pt,st),be=new L3(Ke),Se=new hg(N,I,ct,pt,ye,be),Pe=new Pg(N,Ke),De=new fg,ve=new yg(ct),Z=new P3(N,I,Qe,we,p,l),L=new Qg(N,we,pt),Ee=new Ig(k,gt,pt,Qe),H=new D3(k,ct,gt),ee=new q3(k,ct,gt),gt.programs=Se.programs,N.capabilities=pt,N.extensions=ct,N.properties=Ke,N.renderLists=De,N.shadowMap=L,N.state=Qe,N.info=gt}x!==Vn&&(U=new J3(x,t.width,t.height,o,s,r));let Me=new Eu(N,k);this.xr=Me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let Q=ct.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=ct.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return v},this.setPixelRatio=function(Q){Q===void 0||Q===v||(v=Q,this.setSize(J,ae,!1))},this.getSize=function(Q){return Q.set(J,ae)},this.setSize=function(Q,q,fe=!0){if(Me.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}J=Q,ae=q,t.width=Math.floor(Q*v),t.height=Math.floor(q*v),fe===!0&&(t.style.width=Q+"px",t.style.height=q+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,Q,q)},this.getDrawingBufferSize=function(Q){return Q.set(J*v,ae*v).floor()},this.setDrawingBufferSize=function(Q,q,fe){J=Q,ae=q,v=fe,t.width=Math.floor(Q*fe),t.height=Math.floor(q*fe),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,Q,q)},this.setEffects=function(Q){if(x===Vn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Q){for(let q=0;q<Q.length;q++)if(Q[q].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(Q||[])},this.getCurrentViewport=function(Q){return Q.copy(Te)},this.getViewport=function(Q){return Q.copy(F)},this.setViewport=function(Q,q,fe,re){Q.isVector4?F.set(Q.x,Q.y,Q.z,Q.w):F.set(Q,q,fe,re),Qe.viewport(Te.copy(F).multiplyScalar(Ae()).round())},this.getScissor=function(Q){return Q.copy(oe)},this.setScissor=function(Q,q,fe,re){Q.isVector4?oe.set(Q.x,Q.y,Q.z,Q.w):oe.set(Q,q,fe,re),Qe.scissor(Fe.copy(oe).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(Q){Qe.setScissorTest(ce=Q)},this.setOpaqueSort=function(Q){R=Q},this.setTransparentSort=function(Q){w=Q},this.getClearColor=function(Q){return Q.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(Q=!0,q=!0,fe=!0){let re=0;if(Q){let le=!1;if(he!==null){let Ne=he.texture.format;le=g.has(Ne)}if(le){let Ne=he.texture.type,qe=m.has(Ne),Ue=Z.getClearColor(),ke=Z.getClearAlpha(),nt=Ue.r,ot=Ue.g,Mt=Ue.b;qe?(S[0]=nt,S[1]=ot,S[2]=Mt,S[3]=ke,k.clearBufferuiv(k.COLOR,0,S)):(T[0]=nt,T[1]=ot,T[2]=Mt,T[3]=ke,k.clearBufferiv(k.COLOR,0,T))}else re|=k.COLOR_BUFFER_BIT}q&&(re|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Q){Q.setRenderer(this),$=Q},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),U!==null&&U.dispose(),Z.dispose(),De.dispose(),ve.dispose(),st.dispose(),Ke.dispose(),I.dispose(),we.dispose(),te.dispose(),ye.dispose(),Ee.dispose(),Se.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",en),Me.removeEventListener("sessionend",Gt),bn.stop()};function He(Q){Q.preventDefault(),cu("WebGLRenderer: Context Lost."),W=!0}function Be(){cu("WebGLRenderer: Context Restored."),W=!1;let Q=gt.autoReset,q=L.enabled,fe=L.autoUpdate,re=L.needsUpdate,le=L.type;Re(),gt.autoReset=Q,L.enabled=q,L.autoUpdate=fe,L.needsUpdate=re,L.type=le}function Le(Q){at("WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function lt(Q){let q=Q.target;q.removeEventListener("dispose",lt),Ut(q)}function Ut(Q){Mn(Q),Ke.remove(Q)}function Mn(Q){let q=Ke.get(Q).programs;q!==void 0&&(q.forEach(function(fe){Se.releaseProgram(fe)}),(Q.isShaderMaterial||Q.isNodeMaterial)&&Se.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,q,fe,re,le,Ne){q===null&&(q=V);let qe=le.isMesh&&le.matrixWorld.determinantAffine()<0,Ue=f0(Q,q,fe,re,le);Qe.setMaterial(re,qe);let ke=fe.index,nt=1;if(re.wireframe===!0){if(ke=te.getWireframeAttribute(fe),ke===void 0)return;nt=2}let ot=fe.drawRange,Mt=fe.attributes.position,$e=ot.start*nt,xt=(ot.start+ot.count)*nt;Ne!==null&&($e=Math.max($e,Ne.start*nt),xt=Math.min(xt,(Ne.start+Ne.count)*nt)),ke!==null?($e=Math.max($e,0),xt=Math.min(xt,ke.count)):Mt!=null&&($e=Math.max($e,0),xt=Math.min(xt,Mt.count));let Yt=xt-$e;if(Yt<0||Yt===1/0)return;ye.setup(le,re,Ue,fe,ke);let Bt,Lt=H;if(ke!==null&&(Bt=M.get(ke),Lt=ee,Lt.setIndex(Bt)),le.isMesh)re.wireframe===!0?(Qe.setLineWidth(re.wireframeLinewidth*Ae()),Lt.setMode(k.LINES)):Lt.setMode(k.TRIANGLES);else if(le.isLine){let Sn=re.linewidth;Sn===void 0&&(Sn=1),Qe.setLineWidth(Sn*Ae()),le.isLineSegments?Lt.setMode(k.LINES):le.isLineLoop?Lt.setMode(k.LINE_LOOP):Lt.setMode(k.LINE_STRIP)}else le.isPoints?Lt.setMode(k.POINTS):le.isSprite&&Lt.setMode(k.TRIANGLES);if(le.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Lt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Sn=le._multiDrawStarts,Ze=le._multiDrawCounts,Rn=le._multiDrawCount,Tt=ke?M.get(ke).bytesPerElement:1,Ns=Ke.get(re).currentProgram.getUniforms();for(let Qn=0;Qn<Rn;Qn++)Ns.setValue(k,"_gl_DrawID",Qn),Lt.render(Sn[Qn]/Tt,Ze[Qn])}else if(le.isInstancedMesh)Lt.renderInstances($e,Yt,le.count);else if(fe.isInstancedBufferGeometry){let Sn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ze=Math.min(fe.instanceCount,Sn);Lt.renderInstances($e,Yt,Ze)}else Lt.render($e,Yt)};function ii(Q,q,fe,re){$!==null&&Q.isNodeMaterial&&$.setObject(re,Q),z===!0&&be.setState(Q,fe,!1),Q.transparent===!0&&Q.side===qt&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,ki(Q,q,re),Q.side=Ts,Q.needsUpdate=!0,ki(Q,q,re),Q.side=qt):ki(Q,q,re)}this.compile=function(Q,q,fe=null){fe===null&&(fe=Q),$!==null&&$.renderStart(Q,q,fe),y=ve.get(fe),y.init(q),A.push(y),fe.traverseVisible(function(le){le.isLight&&le.layers.test(q.layers)&&(y.pushLight(le),le.castShadow&&y.pushShadow(le))}),Q!==fe&&Q.traverseVisible(function(le){le.isLight&&le.layers.test(q.layers)&&(y.pushLight(le),le.castShadow&&y.pushShadow(le))}),y.setupLights(),$!==null&&$.updateLights(y.state.lightsArray),Y=this.localClippingEnabled,z=be.init(this.clippingPlanes,Y),z===!0&&be.setGlobalState(this.clippingPlanes,q),$!==null&&L.render(y.state.shadowsArray,fe,q);let re=new Set;return Q.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ne=le.material;if(Ne)if(Array.isArray(Ne))for(let qe=0;qe<Ne.length;qe++){let Ue=Ne[qe];ii(Ue,fe,q,le),re.add(Ue)}else ii(Ne,fe,q,le),re.add(Ne)}),y=A.pop(),$!==null&&$.renderEnd(),re},this.compileAsync=function(Q,q,fe=null){let re=this.compile(Q,q,fe);return new Promise(le=>{function Ne(){if(re.forEach(function(qe){let ke=Ke.get(qe).currentProgram;(ke===void 0||ke.isReady())&&re.delete(qe)}),re.size===0){le(Q);return}setTimeout(Ne,10)}ct.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let hs=null;function Fs(Q){hs&&hs(Q)}function en(){bn.stop()}function Gt(){bn.start()}let bn=new dp;bn.setAnimationLoop(Fs),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(Q){hs=Q,Me.setAnimationLoop(Q),Q===null?bn.stop():bn.start()},Me.addEventListener("sessionstart",en),Me.addEventListener("sessionend",Gt),this.render=function(Q,q){if(q!==void 0&&q.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;$!==null&&$.renderStart(Q,q);let fe=Me.enabled===!0&&Me.isPresenting===!0,re=U!==null&&(he===null||fe)&&U.begin(N,he);if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(q),q=Me.getCamera()),Q.isScene===!0&&Q.onBeforeRender(N,Q,q,he),y=ve.get(Q,A.length),y.init(q),y.state.textureUnits=st.getTextureUnits(),A.push(y),j.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?B.setFromArrayCamera(q):C.setFromProjectionMatrix(j,ai,q.reversedDepth),Y=this.localClippingEnabled,z=be.init(this.clippingPlanes,Y),D=De.get(Q,_.length),D.init(),_.push(D),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let qe=N.xr.getDepthSensingMesh();qe!==null&&di(qe,q,-1/0,N.sortObjects)}di(Q,q,0,N.sortObjects),D.finish(),$!==null&&$.updateLights(y.state.lightsArray),N.sortObjects===!0&&D.sort(R,w),G=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,G&&Z.addToRenderList(D,Q),this.info.autoReset===!0&&this.info.reset(),z===!0&&be.beginShadows();let le=y.state.shadowsArray;if(L.render(le,Q,q),z===!0&&be.endShadows(),(re&&U.hasRenderPass())===!1){let qe=D.opaque,Ue=D.transmissive;if(y.setupLights(),q.isArrayCamera){let ke=q.cameras;if(Ue.length>0)for(let nt=0,ot=ke.length;nt<ot;nt++){let Mt=ke[nt];Qo(qe,Ue,Q,Mt)}G&&Z.render(Q);for(let nt=0,ot=ke.length;nt<ot;nt++){let Mt=ke[nt];Ls(D,Q,Mt,Mt.viewport)}}else Ue.length>0&&Qo(qe,Ue,Q,q),G&&Z.render(Q),Ls(D,Q,q)}he!==null&&ie===0&&(st.updateMultisampleRenderTarget(he),st.updateRenderTargetMipmap(he)),re&&U.end(N),Q.isScene===!0&&Q.onAfterRender(N,Q,q),ye.resetDefaultState(),X=-1,ge=null,A.pop(),A.length>0?(y=A[A.length-1],st.setTextureUnits(y.state.textureUnits),z===!0&&be.setGlobalState(N.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,$!==null&&$.renderEnd()};function di(Q,q,fe,re){if(Q.visible===!1)return;if(Q.layers.test(q.layers)){if(Q.isGroup)fe=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(q);else if(Q.isLight)y.pushLight(Q),Q.castShadow&&y.pushShadow(Q);else if(Q.isSprite){let qe=q.isArrayCamera?B:C;if(!Q.frustumCulled||Q.intersectsFrustum(qe)){re&&_e.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(j);let Ue=we.update(Q),ke=Q.material;ke.visible&&D.push(Q,Ue,ke,fe,_e.z,null,q)}}else if(Q.isMesh||Q.isLine||Q.isPoints){let qe=q.isArrayCamera?B:C;if(!Q.frustumCulled||Q.intersectsFrustum(qe)){let Ue=we.update(Q),ke=Q.material;if(re&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),_e.copy(Q.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),_e.copy(Ue.boundingSphere.center)),_e.applyMatrix4(Q.matrixWorld).applyMatrix4(j)),Array.isArray(ke)){let nt=Ue.groups;for(let ot=0,Mt=nt.length;ot<Mt;ot++){let $e=nt[ot],xt=ke[$e.materialIndex];xt&&xt.visible&&D.push(Q,Ue,xt,fe,_e.z,$e,q)}}else ke.visible&&D.push(Q,Ue,ke,fe,_e.z,null,q)}}}let Ne=Q.children;for(let qe=0,Ue=Ne.length;qe<Ue;qe++)di(Ne[qe],q,fe,re)}function Ls(Q,q,fe,re){let{opaque:le,transmissive:Ne,transparent:qe}=Q;y.setupLightsView(fe),z===!0&&be.setGlobalState(N.clippingPlanes,fe),re&&Qe.viewport(Te.copy(re)),le.length>0&&us(le,q,fe),Ne.length>0&&us(Ne,q,fe),qe.length>0&&us(qe,q,fe),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function Qo(Q,q,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[re.id]===void 0){let $e=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[re.id]=new En(1,1,{generateMipmaps:!0,type:$e?Gn:Vn,minFilter:Ks,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ne=y.state.transmissionRenderTarget[re.id],qe=re.viewport||Te;Ne.setSize(qe.z*N.transmissionResolutionScale,qe.w*N.transmissionResolutionScale);let Ue=N.getRenderTarget(),ke=N.getActiveCubeFace(),nt=N.getActiveMipmapLevel();N.setRenderTarget(Ne),N.getClearColor(pe),Ce=N.getClearAlpha(),Ce<1&&N.setClearColor(16777215,.5),N.clear(),G&&Z.render(fe);let ot=N.toneMapping;N.toneMapping=ci;let Mt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),y.setupLightsView(re),z===!0&&be.setGlobalState(N.clippingPlanes,re),us(Q,fe,re),st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne),ct.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let xt=0,Yt=q.length;xt<Yt;xt++){let Bt=q[xt],{object:Lt,geometry:Sn,material:Ze,group:Rn}=Bt;if(Ze.side===qt&&Lt.layers.test(re.layers)){let Tt=Ze.side;Ze.side=rn,Ze.needsUpdate=!0,ea(Lt,fe,re,Sn,Ze,Rn),Ze.side=Tt,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne))}N.setRenderTarget(Ue,ke,nt),N.setClearColor(pe,Ce),Mt!==void 0&&(re.viewport=Mt),N.toneMapping=ot}function us(Q,q,fe){let re=q.isScene===!0?q.overrideMaterial:null;for(let le=0,Ne=Q.length;le<Ne;le++){let qe=Q[le],{object:Ue,geometry:ke,group:nt}=qe,ot=qe.material;ot.allowOverride===!0&&re!==null&&(ot=re),Ue.layers.test(fe.layers)&&ea(Ue,q,fe,ke,ot,nt)}}function ea(Q,q,fe,re,le,Ne){$!==null&&le.isNodeMaterial&&$.setObject(Q,le),Q.onBeforeRender(N,q,fe,re,le,Ne),Q.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),le.onBeforeRender(N,q,fe,re,Q,Ne),le.transparent===!0&&le.side===qt&&le.forceSinglePass===!1?(le.side=rn,le.needsUpdate=!0,N.renderBufferDirect(fe,q,re,le,Q,Ne),le.side=Ts,le.needsUpdate=!0,N.renderBufferDirect(fe,q,re,le,Q,Ne),le.side=qt):N.renderBufferDirect(fe,q,re,le,Q,Ne),Q.onAfterRender(N,q,fe,re,le,Ne)}function ta(Q){let q=0;for(let fe of Q)fe.texture!==null&&q++;return q}function ki(Q,q,fe){q.isScene!==!0&&(q=V);let re=Ke.get(Q),le=y.state.lights,Ne=y.state.shadowsArray,qe=le.state.version,Ue=Se.getParameters(Q,le.state,Ne,q,fe,y.state.lightProbeGridArray),ke=Se.getProgramCacheKey(Ue),nt=re.programs;re.environment=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,re.fog=q.fog;let ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap;re.envMap=I.get(Q.envMap||re.environment,ot),re.envMapRotation=re.environment!==null&&Q.envMap===null?q.environmentRotation:Q.envMapRotation,nt===void 0&&(Q.addEventListener("dispose",lt),nt=new Map,re.programs=nt,re.programVariants=new Map);let Mt=nt.get(ke);if(Mt!==void 0){if(re.currentProgram===Mt&&re.lightsStateVersion===qe)return rd(Q,Ue),Mt}else Ue.uniforms=Se.getUniforms(Q),$!==null&&Q.isNodeMaterial&&$.build(Q,fe,Ue),Q.onBeforeCompile(Ue,N),Mt=Se.acquireProgram(Ue,ke),nt.set(ke,Mt),re.uniforms=Ue.uniforms;let $e=re.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&($e.clippingPlanes=be.uniform),rd(Q,Ue),re.needsLights=m0(Q),re.lightsStateVersion=qe,re.needsLights&&($e.ambientLightColor.value=le.state.ambient,$e.sunLights.value=le.state.sun,$e.sunLightShadows.value=le.state.sunShadow,$e.directionalLights.value=le.state.directional,$e.directionalLightShadows.value=le.state.directionalShadow,$e.spotLights.value=le.state.spot,$e.spotLightShadows.value=le.state.spotShadow,$e.rectAreaLights.value=le.state.rectArea,$e.ltc_1.value=le.state.rectAreaLTC1,$e.ltc_2.value=le.state.rectAreaLTC2,$e.pointLights.value=le.state.point,$e.pointLightShadows.value=le.state.pointShadow,$e.hemisphereLights.value=le.state.hemi,$e.sunShadowMatrix.value=le.state.sunShadowMatrix,$e.sunShadowCascade.value=le.state.sunShadowCascade,$e.directionalShadowMatrix.value=le.state.directionalShadowMatrix,$e.spotLightMatrix.value=le.state.spotLightMatrix,$e.spotLightMap.value=le.state.spotLightMap,$e.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=ta(y.state.lightProbeGridArray),re.currentProgram=Mt,re.uniformsList=null,Mt}function na(Q,q,fe,re,le){let Ne=Ke.get(Q),qe=Ne.currentProgram.id+","+re+","+le,Ue=Ne.programVariants.get(qe);return Ue===void 0?(Ue=ki(Q,q,fe),Ne.programVariants.set(qe,Ue)):(Ne.currentProgram=Ue,Ne.uniformsList=null,Ne.outputColorSpace=re,Ne.toneMapping=le),Ue}function ia(Q){if(Q.uniformsList===null){let q=Q.currentProgram.getUniforms();Q.uniformsList=kr.seqWithValue(q.seq,Q.uniforms)}return Q.uniformsList}function rd(Q,q){let fe=Ke.get(Q);fe.outputColorSpace=q.outputColorSpace,fe.batching=q.batching,fe.batchingColor=q.batchingColor,fe.instancing=q.instancing,fe.instancingColor=q.instancingColor,fe.instancingMorph=q.instancingMorph,fe.skinning=q.skinning,fe.morphTargets=q.morphTargets,fe.morphNormals=q.morphNormals,fe.morphColors=q.morphColors,fe.morphTargetsCount=q.morphTargetsCount,fe.numClippingPlanes=q.numClippingPlanes,fe.numIntersection=q.numClipIntersection,fe.vertexAlphas=q.vertexAlphas,fe.vertexTangents=q.vertexTangents,fe.toneMapping=q.toneMapping}function f0(Q,q,fe,re,le){q.isScene!==!0&&(q=V),st.resetTextureUnits();let Ne=q.fog,qe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?q.environment:null,Ue=he===null?N.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:bt.workingColorSpace,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,nt=I.get(re.envMap||qe,ke),ot=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,Mt=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!fe.morphAttributes.position,xt=!!fe.morphAttributes.normal,Yt=!!fe.morphAttributes.color,Bt=ci;re.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Bt=N.toneMapping);let Lt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Sn=Lt!==void 0?Lt.length:0,Ze=Ke.get(re),Rn=y.state.lights;if(z===!0&&(Y===!0||Q!==ge)){let kt=Q===ge&&re.id===X;be.setState(re,Q,kt)}let Tt=!1,Ns=!1;re.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Rn.state.version||le.isBatchedMesh&&Ze.batching===!1||!le.isBatchedMesh&&Ze.batching===!0||le.isBatchedMesh&&Ze.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ze.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ze.instancing===!1||!le.isInstancedMesh&&Ze.instancing===!0||le.isSkinnedMesh&&Ze.skinning===!1||!le.isSkinnedMesh&&Ze.skinning===!0||le.isInstancedMesh&&Ze.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ze.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ze.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ze.instancingMorph===!1&&le.morphTexture!==null||Ze.envMap!==nt||re.fog===!0&&Ze.fog!==Ne||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==be.numPlanes||Ze.numIntersection!==be.numIntersection)||Ze.vertexAlphas!==ot||Ze.vertexTangents!==Mt||Ze.morphTargets!==$e||Ze.morphNormals!==xt||Ze.morphColors!==Yt||Ze.morphTargetsCount!==Sn||Ze.numLightProbeGrids!==ta(y.state.lightProbeGridArray)?Tt=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==Bt)&&(Ns=!0):(Tt=!0,Ze.__version=re.version);let Qn=Ze.currentProgram;(Tt===!0||Ns===!0)&&(Qn=Ns===!0?na(re,q,le,Ue,Bt):ki(re,q,le),$&&re.isNodeMaterial&&$.onUpdateProgram(re,Qn,Ze));let Ao=!1,ds=!1,Us=!1,At=Qn.getUniforms(),un=Ze.uniforms;if(Qe.useProgram(Qn.program)&&(Ao=!0,ds=!0,Us=!0),re.id!==X&&(X=re.id,ds=!0),Ao||ge!==Q){Qe.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",Q.projectionMatrix),At.setValue(k,"viewMatrix",Q.matrixWorldInverse);let tn=At.map.cameraPosition;tn!==void 0&&tn.setValue(k,me.setFromMatrixPosition(Q.matrixWorld)),pt.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&At.setValue(k,"isOrthographic",Q.isOrthographicCamera===!0),ge!==Q&&(ge=Q,ds=!0,Us=!0)}if(Ze.needsLights&&(Rn.state.sunShadowMap.length>0&&At.setValue(k,"sunShadowMap",Rn.state.sunShadowMap,st),Rn.state.directionalShadowMap.length>0&&At.setValue(k,"directionalShadowMap",Rn.state.directionalShadowMap,st),Rn.state.spotShadowMap.length>0&&At.setValue(k,"spotShadowMap",Rn.state.spotShadowMap,st),Rn.state.pointShadowMap.length>0&&At.setValue(k,"pointShadowMap",Rn.state.pointShadowMap,st)),le.isSkinnedMesh){At.setOptional(k,le,"bindMatrix"),At.setOptional(k,le,"bindMatrixInverse");let kt=le.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),At.setValue(k,"boneTexture",kt.boneTexture,st))}le.isBatchedMesh&&(At.setOptional(k,le,"batchingTexture"),At.setValue(k,"batchingTexture",le._matricesTexture,st),At.setOptional(k,le,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",le._indirectTexture,st),At.setOptional(k,le,"batchingColorTexture"),le._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",le._colorsTexture,st));let fi=fe.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&E.update(le,fe,Qn),(ds||Ze.receiveShadow!==le.receiveShadow)&&(Ze.receiveShadow=le.receiveShadow,At.setValue(k,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Fg()),ds){if(At.setValue(k,"toneMappingExposure",N.toneMappingExposure),Ze.needsLights&&p0(un,Us),Ne&&re.fog===!0&&Pe.refreshFogUniforms(un,Ne),Pe.refreshMaterialUniforms(un,re,v,ae,y.state.transmissionRenderTarget[Q.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let kt=b,tn=0;for(let Ci of y.state.lightProbeGridArray)Ci.texture!==null&&(kt.textures[tn]=Ci.texture,kt.min[tn]=Ci.boundingBox.min,kt.max[tn]=Ci.boundingBox.max,kt.resolution[tn]=Ci.resolution,kt.intensity[tn]=Ci.intensity,tn++);for(let Ci in kt)kt[Ci].length=tn;un.probesSH.value=kt.textures,un.probesMin.value=kt.min,un.probesMax.value=kt.max,un.probesResolution.value=kt.resolution,un.probesIntensity.value=kt.intensity}kr.upload(k,ia(Ze),un,st)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(kr.upload(k,ia(Ze),un,st),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&At.setValue(k,"center",le.center),At.setValue(k,"modelViewMatrix",le.modelViewMatrix),At.setValue(k,"normalMatrix",le.normalMatrix),At.setValue(k,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){let kt=re.uniformsGroups;for(let tn=0,Ci=kt.length;tn<Ci;tn++){let od=kt[tn];Ee.update(od,Qn),Ee.bind(od,Qn)}}return Qn}function p0(Q,q){Q.ambientLightColor.needsUpdate=q,Q.sunLights.needsUpdate=q,Q.sunLightShadows.needsUpdate=q,Q.directionalLights.needsUpdate=q,Q.directionalLightShadows.needsUpdate=q,Q.pointLights.needsUpdate=q,Q.pointLightShadows.needsUpdate=q,Q.spotLights.needsUpdate=q,Q.spotLightShadows.needsUpdate=q,Q.rectAreaLights.needsUpdate=q,Q.hemisphereLights.needsUpdate=q}function m0(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(Q,q,fe){let re=Ke.get(Q);re.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ke.get(Q.texture).__webglTexture=q,Ke.get(Q.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,q){let fe=Ke.get(Q);fe.__webglFramebuffer=q,fe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(Q,q=0,fe=0){he=Q,ue=q,ie=fe;let re=null,le=!1,Ne=!1;if(Q){let Ue=Ke.get(Q);if(Ue.__useDefaultFramebuffer!==void 0){Qe.bindFramebuffer(k.FRAMEBUFFER,Ue.__webglFramebuffer),Te.copy(Q.viewport),Fe.copy(Q.scissor),je=Q.scissorTest,Qe.viewport(Te),Qe.scissor(Fe),Qe.setScissorTest(je),X=-1;return}else if(Ue.__webglFramebuffer===void 0)st.setupRenderTarget(Q);else if(Ue.__hasExternalTextures)st.rebindTextures(Q,Ke.get(Q.texture).__webglTexture,Ke.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let ot=Q.depthTexture;if(Ue.__boundDepthTexture!==ot){if(ot!==null&&Ke.has(ot)&&(Q.width!==ot.image.width||Q.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(Q)}}let ke=Q.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);let nt=Ke.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?re=nt[q][fe]:re=nt[q],le=!0):Q.samples>0&&st.useMultisampledRTT(Q)===!1?re=Ke.get(Q).__webglMultisampledFramebuffer:Array.isArray(nt)?re=nt[fe]:re=nt,Te.copy(Q.viewport),Fe.copy(Q.scissor),je=Q.scissorTest}else Te.copy(F).multiplyScalar(v).round(),Fe.copy(oe).multiplyScalar(v).round(),je=ce;if(fe!==0&&(re=O),Qe.bindFramebuffer(k.FRAMEBUFFER,re)&&Qe.drawBuffers(Q,re),Qe.viewport(Te),Qe.scissor(Fe),Qe.setScissorTest(je),le){let Ue=Ke.get(Q.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ue.__webglTexture,fe)}else if(Ne){let Ue=q;for(let ke=0;ke<Q.textures.length;ke++){let nt=Ke.get(Q.textures[ke]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ke,nt.__webglTexture,fe,Ue)}}else if(Q!==null&&fe!==0){let Ue=Ke.get(Q.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ue.__webglTexture,fe)}X=-1};function ad(Q){let q=Ke.get(Q);return(q.__readFormat!==Q.format||q.__readType!==Q.type)&&(q.__readFormat=Q.format,q.__readType=Q.type,q.__formatReadable=pt.textureFormatReadable(Q.format),q.__typeReadable=pt.textureTypeReadable(Q.type)),q}this.readRenderTargetPixels=function(Q,q,fe,re,le,Ne,qe,Ue=0){if(!(Q&&Q.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ke.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe]),Array.isArray(ke)&&(ke=ke[0]),ke){let nt=Qe.getBoundFramebuffer(k.READ_FRAMEBUFFER);Qe.bindFramebuffer(k.READ_FRAMEBUFFER,ke);try{let ot=Q.textures[Ue],Mt=ot.format,$e=ot.type;Q.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ue);let xt=ad(ot);if(xt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=Q.width-re&&fe>=0&&fe<=Q.height-le&&k.readPixels(q,fe,re,le,se.convert(Mt),se.convert($e),Ne)}finally{Qe.bindFramebuffer(k.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(Q,q,fe,re,le,Ne,qe,Ue=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ke.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe]),Array.isArray(ke)&&(ke=ke[0]),ke)if(q>=0&&q<=Q.width-re&&fe>=0&&fe<=Q.height-le){let nt=Qe.getBoundFramebuffer(k.READ_FRAMEBUFFER);Qe.bindFramebuffer(k.READ_FRAMEBUFFER,ke);let ot=Q.textures[Ue],Mt=ot.format,$e=ot.type;Q.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ue);let xt=ad(ot);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Yt),k.bufferData(k.PIXEL_PACK_BUFFER,Ne.byteLength,k.STREAM_READ),k.readPixels(q,fe,re,le,se.convert(Mt),se.convert($e),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Qe.bindFramebuffer(k.READ_FRAMEBUFFER,nt);let Bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Df(k,Bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Yt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ne),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Yt),k.deleteSync(Bt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,q=null,fe=0){let re=Math.pow(2,-fe),le=Math.floor(Q.image.width*re),Ne=Math.floor(Q.image.height*re),qe=q!==null?q.x:0,Ue=q!==null?q.y:0;st.setTexture2D(Q,0),Qe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,fe,0,0,qe,Ue,le,Ne),Qe.unbindTexture()},this.copyTextureToTexture=function(Q,q,fe=null,re=null,le=0,Ne=0){let qe,Ue,ke,nt,ot,Mt,$e,xt,Yt,Bt=Q.isCompressedTexture?Q.mipmaps[Ne]:Q.image;if(fe!==null)qe=fe.max.x-fe.min.x,Ue=fe.max.y-fe.min.y,ke=fe.isBox3?fe.max.z-fe.min.z:1,nt=fe.min.x,ot=fe.min.y,Mt=fe.isBox3?fe.min.z:0;else{let At=Math.pow(2,-le);qe=Math.floor(Q.width*At),Ue=Math.floor(Q.height*At),Q.isDataArrayTexture?ke=Bt.depth:Q.isData3DTexture?ke=Math.floor(Bt.depth*At):ke=1,nt=0,ot=0,Mt=0}re!==null?($e=re.x,xt=re.y,Yt=re.z):($e=0,xt=0,Yt=0);let Lt=se.convert(q.format),Sn=se.convert(q.type),Ze;q.isData3DTexture?(st.setTexture3D(q,0),Ze=k.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(st.setTexture2DArray(q,0),Ze=k.TEXTURE_2D_ARRAY):(st.setTexture2D(q,0),Ze=k.TEXTURE_2D),Qe.activeTexture(k.TEXTURE0),Qe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,q.flipY),Qe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Qe.pixelStorei(k.UNPACK_ALIGNMENT,q.unpackAlignment);let Rn=Qe.getParameter(k.UNPACK_ROW_LENGTH),Tt=Qe.getParameter(k.UNPACK_IMAGE_HEIGHT),Ns=Qe.getParameter(k.UNPACK_SKIP_PIXELS),Qn=Qe.getParameter(k.UNPACK_SKIP_ROWS),Ao=Qe.getParameter(k.UNPACK_SKIP_IMAGES);Qe.pixelStorei(k.UNPACK_ROW_LENGTH,Bt.width),Qe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Bt.height),Qe.pixelStorei(k.UNPACK_SKIP_PIXELS,nt),Qe.pixelStorei(k.UNPACK_SKIP_ROWS,ot),Qe.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let ds=Q.isDataArrayTexture||Q.isData3DTexture,Us=q.isDataArrayTexture||q.isData3DTexture;if(Q.isDepthTexture){let At=Ke.get(Q),un=Ke.get(q),fi=Ke.get(At.__renderTarget),kt=Ke.get(un.__renderTarget);Qe.bindFramebuffer(k.READ_FRAMEBUFFER,fi.__webglFramebuffer),Qe.bindFramebuffer(k.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let tn=0;tn<ke;tn++)ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(Q).__webglTexture,le,Mt+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(q).__webglTexture,Ne,Yt+tn)),k.blitFramebuffer(nt,ot,nt+qe,ot+Ue,$e,xt,$e+qe,xt+Ue,k.DEPTH_BUFFER_BIT,k.NEAREST);Qe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(le!==0||Q.isRenderTargetTexture||Ke.has(Q)){let At=Ke.get(Q),un=Ke.get(q);Qe.bindFramebuffer(k.READ_FRAMEBUFFER,K),Qe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ne);for(let fi=0;fi<ke;fi++)ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,le,Mt+fi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,le),Us?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,Ne,Yt+fi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,Ne),le!==0?k.blitFramebuffer(nt,ot,nt+qe,ot+Ue,$e,xt,$e+qe,xt+Ue,k.COLOR_BUFFER_BIT,k.NEAREST):Us?k.copyTexSubImage3D(Ze,Ne,$e,xt,Yt+fi,nt,ot,qe,Ue):k.copyTexSubImage2D(Ze,Ne,$e,xt,nt,ot,qe,Ue);Qe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Us?Q.isDataTexture||Q.isData3DTexture?k.texSubImage3D(Ze,Ne,$e,xt,Yt,qe,Ue,ke,Lt,Sn,Bt.data):q.isCompressedArrayTexture?k.compressedTexSubImage3D(Ze,Ne,$e,xt,Yt,Bt.width,Bt.height,ke,Lt,Bt.data):k.texSubImage3D(Ze,Ne,$e,xt,Yt,qe,Ue,ke,Lt,Sn,Bt):Q.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ne,$e,xt,qe,Ue,Lt,Sn,Bt.data):Q.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ne,$e,xt,Bt.width,Bt.height,Lt,Bt.data):k.texSubImage2D(k.TEXTURE_2D,Ne,$e,xt,qe,Ue,Lt,Sn,Bt);Qe.pixelStorei(k.UNPACK_ROW_LENGTH,Rn),Qe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Tt),Qe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ns),Qe.pixelStorei(k.UNPACK_SKIP_ROWS,Qn),Qe.pixelStorei(k.UNPACK_SKIP_IMAGES,Ao),Ne===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&k.generateMipmap(Ze),Qe.unbindTexture()},this.initRenderTarget=function(Q){Ke.get(Q).__webglFramebuffer===void 0&&st.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?st.setTextureCube(Q,0):Q.isData3DTexture?st.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?st.setTexture2DArray(Q,0):st.setTexture2D(Q,0),Qe.unbindTexture()},this.resetState=function(){ue=0,ie=0,he=null,Qe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Sp={type:"change"},Cu={type:"start"},Ap={type:"end"},Fc=new Yi,Qp=new Pn,Lg=Math.cos(70*hi.DEG2RAD),ln=new P,Hn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wu=1e-6,Lc=class extends qa{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new yt,this._lastTargetPosition=new P,this._quat=new yt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new P,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new P,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ug.bind(this),this._onPointerDown=Ng.bind(this),this._onPointerUp=Bg.bind(this),this._onContextMenu=Wg.bind(this),this._onMouseWheel=kg.bind(this),this._onKeyDown=Vg.bind(this),this._onTouchStart=Gg.bind(this),this._onTouchMove=Hg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=zg.bind(this),this._interceptControlDown=Xg.bind(this),this._interceptControlUp=qg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Sp),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Hn:n>Math.PI&&(n-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ln.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<Lg?this.object.lookAt(this.target):(Qp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(Qp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wu||this._lastTargetPosition.distanceToSquared(this.target)>wu?(this.dispatchEvent(Sp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Hn/60*this.autoRotateSpeed*e:Hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ng(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ug(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Bg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ap),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Og(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Et.DOLLY;break;case Qs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}break;case Qs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Cu)}function zg(i){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function kg(i){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(i.preventDefault(),this.dispatchEvent(Cu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ap))}function Vg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case As.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(i),this.state=Et.TOUCH_ROTATE;break;case As.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(i),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case As.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Et.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Cu)}function Hg(i){switch(this._trackPointer(i),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Et.NONE}}function Wg(i){this.enabled!==!1&&i.preventDefault()}function Xg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nc=class extends xs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xn;e.deleteAttribute("uv");let t=new kn({side:rn}),n=new kn,s=new js(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new jn(e,n,6),o=new jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ht(e,Wr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,Wr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ht(e,Wr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ht(e,Wr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ht(e,Wr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ht(e,Wr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Wr(i){return new Ba({color:0,emissive:16777215,emissiveIntensity:i})}function Ru(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Tp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Tp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new gn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Zg=new Float64Array(1),cx=new Int32Array(Zg.buffer);var ho=nn,Uc=class i extends Zs{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,a=new za(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(v,R){if(v.nodeType!==1||(R=x(v,R),R.display==="none"))return;v.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let w=D(v),F=!1,oe=null;switch(v.nodeName){case"path":v.hasAttribute("d")&&(oe=s(v));break;case"rect":oe=l(v);break;case"polygon":oe=c(v);break;case"polyline":oe=h(v);break;case"circle":oe=u(v);break;case"ellipse":oe=d(v);break;case"line":oe=f(v);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":F=!0;break;case"use":let B=(v.getAttributeNS("http://www.w3.org/1999/xlink","href")||v.getAttribute("href")||"").substring(1),z=v.viewportElement.getElementById(B);z?n(z,R):console.warn("SVGLoader: 'use node' references non-existent node id: "+B);break;default:}if(oe){Ep.test(R.fill)&&(R.fill=R.color),Ep.test(R.stroke)&&(R.stroke=R.color),R.fill!==void 0&&R.fill!=="none"&&!R.fill.startsWith("url")&&oe.color.setStyle(R.fill,ho),A(oe,Ce),ne.push(oe);let C=Object.assign({},R);C.strokeWidth=R.strokeWidth*O(Ce),oe.userData={node:v,style:C,transform:Ce.clone(),gradients:ie}}let ce=v.childNodes;for(let C=0;C<ce.length;C++){let B=ce[C];F||B.nodeName!=="symbol"&&n(B,R)}w&&(he.pop(),he.length>0?Ce.copy(he[he.length-1]):Ce.identity())}function s(v){let R=new Mi,w=new de,F=new de,oe=new de,ce=!1,C=v.getAttribute("d");if(C===""||C==="none")return null;let B=C.match(/[a-df-z][^a-df-z]*/ig);for(let z=0,Y=B.length;z<Y;z++){let j=B[z],me=j.charAt(0),_e=j.slice(1).trim();ce===!0&&(me!=="M"&&me!=="m"&&me!=="Z"&&me!=="z"&&R.moveTo(oe.x,oe.y),ce=!1);let V;switch(me){case"M":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=2)w.x=V[G+0],w.y=V[G+1],F.x=w.x,F.y=w.y,G===0?R.moveTo(w.x,w.y):R.lineTo(w.x,w.y),G===0&&oe.copy(w);break;case"H":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G++)w.x=V[G],F.x=w.x,F.y=w.y,R.lineTo(w.x,w.y);break;case"V":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G++)w.y=V[G],F.x=w.x,F.y=w.y,R.lineTo(w.x,w.y);break;case"L":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=2)w.x=V[G+0],w.y=V[G+1],F.x=w.x,F.y=w.y,R.lineTo(w.x,w.y);break;case"C":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=6)R.bezierCurveTo(V[G+0],V[G+1],V[G+2],V[G+3],V[G+4],V[G+5]),F.x=V[G+2],F.y=V[G+3],w.x=V[G+4],w.y=V[G+5];break;case"S":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=4)R.bezierCurveTo(g(w.x,F.x),g(w.y,F.y),V[G+0],V[G+1],V[G+2],V[G+3]),F.x=V[G+0],F.y=V[G+1],w.x=V[G+2],w.y=V[G+3];break;case"Q":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=4)R.quadraticCurveTo(V[G+0],V[G+1],V[G+2],V[G+3]),F.x=V[G+0],F.y=V[G+1],w.x=V[G+2],w.y=V[G+3];break;case"T":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=2){let k=g(w.x,F.x),ut=g(w.y,F.y);R.quadraticCurveTo(k,ut,V[G+0],V[G+1]),F.x=k,F.y=ut,w.x=V[G+0],w.y=V[G+1]}break;case"A":V=m(_e,[3,4],7);for(let G=0,Ae=V.length;G<Ae;G+=7){if(V[G+5]==w.x&&V[G+6]==w.y)continue;let k=w.clone();w.x=V[G+5],w.y=V[G+6],F.x=w.x,F.y=w.y,a(R,V[G],V[G+1],V[G+2],V[G+3],V[G+4],k,w)}break;case"m":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=2)w.x+=V[G+0],w.y+=V[G+1],F.x=w.x,F.y=w.y,G===0?R.moveTo(w.x,w.y):R.lineTo(w.x,w.y),G===0&&oe.copy(w);break;case"h":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G++)w.x+=V[G],F.x=w.x,F.y=w.y,R.lineTo(w.x,w.y);break;case"v":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G++)w.y+=V[G],F.x=w.x,F.y=w.y,R.lineTo(w.x,w.y);break;case"l":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=2)w.x+=V[G+0],w.y+=V[G+1],F.x=w.x,F.y=w.y,R.lineTo(w.x,w.y);break;case"c":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=6)R.bezierCurveTo(w.x+V[G+0],w.y+V[G+1],w.x+V[G+2],w.y+V[G+3],w.x+V[G+4],w.y+V[G+5]),F.x=w.x+V[G+2],F.y=w.y+V[G+3],w.x+=V[G+4],w.y+=V[G+5];break;case"s":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=4)R.bezierCurveTo(g(w.x,F.x),g(w.y,F.y),w.x+V[G+0],w.y+V[G+1],w.x+V[G+2],w.y+V[G+3]),F.x=w.x+V[G+0],F.y=w.y+V[G+1],w.x+=V[G+2],w.y+=V[G+3];break;case"q":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=4)R.quadraticCurveTo(w.x+V[G+0],w.y+V[G+1],w.x+V[G+2],w.y+V[G+3]),F.x=w.x+V[G+0],F.y=w.y+V[G+1],w.x+=V[G+2],w.y+=V[G+3];break;case"t":V=m(_e);for(let G=0,Ae=V.length;G<Ae;G+=2){let k=g(w.x,F.x),ut=g(w.y,F.y);R.quadraticCurveTo(k,ut,w.x+V[G+0],w.y+V[G+1]),F.x=k,F.y=ut,w.x=w.x+V[G+0],w.y=w.y+V[G+1]}break;case"a":V=m(_e,[3,4],7);for(let G=0,Ae=V.length;G<Ae;G+=7){if(V[G+5]==0&&V[G+6]==0)continue;let k=w.clone();w.x+=V[G+5],w.y+=V[G+6],F.x=w.x,F.y=w.y,a(R,V[G],V[G+1],V[G+2],V[G+3],V[G+4],k,w)}break;case"Z":case"z":R.currentPath.autoClose=!0,R.currentPath.curves.length>0&&(w.copy(oe),R.currentPath.currentPoint.copy(w),ce=!0);break;default:console.warn(j)}}return R}function r(v){if(!(!v.sheet||!v.sheet.cssRules||!v.sheet.cssRules.length))for(let R=0;R<v.sheet.cssRules.length;R++){let w=v.sheet.cssRules[R];if(w.type!==1)continue;let F=w.selectorText.split(/,/gm).filter(Boolean).map(ce=>ce.trim()),oe={};for(let ce=0;ce<w.style.length;ce++){let C=w.style[ce];oe[C]=w.style.getPropertyValue(C)}for(let ce=0;ce<F.length;ce++)ue.set(F[ce],Object.assign(ue.get(F[ce])||{},oe))}}function a(v,R,w,F,oe,ce,C,B){if(R==0||w==0){v.lineTo(B.x,B.y);return}F=F*Math.PI/180,R=Math.abs(R),w=Math.abs(w);let z=(C.x-B.x)/2,Y=(C.y-B.y)/2,j=Math.cos(F)*z+Math.sin(F)*Y,me=-Math.sin(F)*z+Math.cos(F)*Y,_e=R*R,V=w*w,G=j*j,Ae=me*me,k=G/_e+Ae/V;if(k>1){let te=Math.sqrt(k);R=te*R,w=te*w,_e=R*R,V=w*w}let ut=_e*Ae+V*G,ct=(_e*V-ut)/ut,pt=Math.sqrt(Math.max(0,ct));oe===ce&&(pt=-pt);let Qe=pt*R*me/w,gt=-pt*w*j/R,Ke=Math.cos(F)*Qe-Math.sin(F)*gt+(C.x+B.x)/2,st=Math.sin(F)*Qe+Math.cos(F)*gt+(C.y+B.y)/2,I=o(1,0,(j-Qe)/R,(me-gt)/w),M=o((j-Qe)/R,(me-gt)/w,(-j-Qe)/R,(-me-gt)/w)%(Math.PI*2);v.currentPath.absellipse(Ke,st,R,w,I,I+M,ce===0,F)}function o(v,R,w,F){let oe=v*w+R*F,ce=Math.sqrt(v*v+R*R)*Math.sqrt(w*w+F*F),C=Math.acos(Math.max(-1,Math.min(1,oe/ce)));return v*F-R*w<0&&(C=-C),C}function l(v){let R=b(v.getAttribute("x")||0),w=b(v.getAttribute("y")||0),F=b(v.getAttribute("width")),oe=b(v.getAttribute("height")),ce=Math.min(b(v.getAttribute("rx")||v.getAttribute("ry")||0),F/2),C=Math.min(b(v.getAttribute("ry")||v.getAttribute("rx")||0),oe/2);if(F<=0||oe<=0)return null;let B=1-.551915024494,z=new Mi;return z.moveTo(R+ce,w),z.lineTo(R+F-ce,w),(ce!==0||C!==0)&&z.bezierCurveTo(R+F-ce*B,w,R+F,w+C*B,R+F,w+C),z.lineTo(R+F,w+oe-C),(ce!==0||C!==0)&&z.bezierCurveTo(R+F,w+oe-C*B,R+F-ce*B,w+oe,R+F-ce,w+oe),z.lineTo(R+ce,w+oe),(ce!==0||C!==0)&&z.bezierCurveTo(R+ce*B,w+oe,R,w+oe-C*B,R,w+oe-C),z.lineTo(R,w+C),(ce!==0||C!==0)&&z.bezierCurveTo(R,w+C*B,R+ce*B,w,R+ce,w),z}function c(v){function R(ce,C,B){let z=b(C),Y=b(B);oe===0?F.moveTo(z,Y):F.lineTo(z,Y),oe++}let w=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,F=new Mi,oe=0;return v.getAttribute("points").replace(w,R),F.currentPath.autoClose=!0,F}function h(v){function R(ce,C,B){let z=b(C),Y=b(B);oe===0?F.moveTo(z,Y):F.lineTo(z,Y),oe++}let w=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,F=new Mi,oe=0;return v.getAttribute("points").replace(w,R),F.currentPath.autoClose=!1,F}function u(v){let R=b(v.getAttribute("cx")||0),w=b(v.getAttribute("cy")||0),F=b(v.getAttribute("r")||0);if(F===0)return null;let oe=new On;oe.absarc(R,w,F,0,Math.PI*2);let ce=new Mi;return ce.subPaths.push(oe),ce}function d(v){let R=b(v.getAttribute("cx")||0),w=b(v.getAttribute("cy")||0),F=b(v.getAttribute("rx")||0),oe=b(v.getAttribute("ry")||0);if(F===0||oe===0)return null;let ce=new On;ce.absellipse(R,w,F,oe,0,Math.PI*2);let C=new Mi;return C.subPaths.push(ce),C}function f(v){let R=b(v.getAttribute("x1")||0),w=b(v.getAttribute("y1")||0),F=b(v.getAttribute("x2")||0),oe=b(v.getAttribute("y2")||0),ce=new Mi;return ce.moveTo(R,w),ce.lineTo(F,oe),ce.currentPath.autoClose=!1,ce}function p(v){let R="http://www.w3.org/1999/xlink",w=v.querySelectorAll("linearGradient, radialGradient"),F=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],oe=new Map;for(let C of w){let B=C.getAttribute("id");if(!B)continue;let z={type:C.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},Y=C.getAttributeNS(R,"href")||C.getAttribute("href")||"";Y.startsWith("#")&&(z.href=Y.substring(1));for(let me of F)C.hasAttribute(me)&&(z.attrs[me]=C.getAttribute(me));let j=C.querySelectorAll("stop");if(j.length>0){z.stops=[];for(let me of j){let _e=me.getAttribute("stop-color");!_e&&me.style&&(_e=me.style["stop-color"]),_e||(_e="#000");let V=me.getAttribute("stop-opacity");(V===null||V==="")&&me.style&&(V=me.style["stop-opacity"]),V=V===null||V===""||V===void 0?1:Math.max(0,Math.min(1,parseFloat(V)));let G=me.getAttribute("offset")||"0",Ae=Math.max(0,Math.min(1,parseFloat(G)/(G.trim().endsWith("%")?100:1)));z.stops.push({offset:Ae,color:_e,opacity:V})}}oe.set(B,z)}function ce(C,B){let z=oe.get(C);if(!z||B.has(C))return z;if(B.add(C),z.href&&oe.has(z.href)){let Y=ce(z.href,B);if(Y){z.stops||(z.stops=Y.stops);for(let j in Y.attrs)j in z.attrs||(z.attrs[j]=Y.attrs[j])}}return z}for(let C of oe.keys())ce(C,new Set);for(let[C,B]of oe){let me=function(_e){return typeof _e!="string"?0:_e.endsWith("%")?parseFloat(_e)/100:b(_e)},z=B.attrs,Y=z.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",j={type:B.type,gradientUnits:Y,spreadMethod:z.spreadMethod==="reflect"||z.spreadMethod==="repeat"?z.spreadMethod:"pad",gradientTransform:null,stops:(B.stops||[]).slice().sort((_e,V)=>_e.offset-V.offset)};if(z.gradientTransform&&(j.gradientTransform=new tt,_(z.gradientTransform,j.gradientTransform)),B.type==="linearGradient")j.x1=z.x1!==void 0?me(z.x1):0,j.y1=z.y1!==void 0?me(z.y1):0,j.x2=z.x2!==void 0?me(z.x2):Y==="objectBoundingBox"?1:0,j.y2=z.y2!==void 0?me(z.y2):0;else{let _e=Y==="objectBoundingBox"?.5:0,V=Y==="objectBoundingBox"?.5:0;j.cx=z.cx!==void 0?me(z.cx):_e,j.cy=z.cy!==void 0?me(z.cy):_e,j.r=z.r!==void 0?me(z.r):V,j.fx=z.fx!==void 0?me(z.fx):j.cx,j.fy=z.fy!==void 0?me(z.fy):j.cy}ie[C]=j}}function x(v,R){R=Object.assign({},R);let w={};if(v.hasAttribute("class")){let C=v.getAttribute("class").split(/\s/).filter(Boolean).map(B=>B.trim());for(let B=0;B<C.length;B++)w=Object.assign(w,ue.get("."+C[B]))}v.hasAttribute("id")&&(w=Object.assign(w,ue.get("#"+v.getAttribute("id"))));function F(C,B,z){z===void 0&&(z=function(j){return j}),v.hasAttribute(C)&&(R[B]=z(v.getAttribute(C))),w[C]&&(R[B]=z(w[C])),v.style&&v.style[C]!==""&&(R[B]=z(v.style[C]))}function oe(C){return Math.max(0,Math.min(1,b(C)))}function ce(C){return Math.max(0,b(C))}return F("color","color"),F("fill","fill"),F("fill-opacity","fillOpacity",oe),F("fill-rule","fillRule"),F("opacity","opacity",oe),F("stroke","stroke"),F("stroke-opacity","strokeOpacity",oe),F("stroke-width","strokeWidth",ce),F("stroke-linejoin","strokeLineJoin"),F("stroke-linecap","strokeLineCap"),F("stroke-miterlimit","strokeMiterLimit",ce),F("visibility","visibility"),F("display","display"),R}function g(v,R){return v-(R-v)}function m(v,R,w){if(typeof v!="string")throw new TypeError("Invalid input: "+typeof v);let F={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},oe=0,ce=1,C=2,B=3,z=oe,Y=!0,j="",me="",_e=[];function V(ut,ct,pt){let Qe=new SyntaxError('Unexpected character "'+ut+'" at index '+ct+".");throw Qe.partial=pt,Qe}function G(){j!==""&&(me===""?_e.push(Number(j)):_e.push(Number(j)*Math.pow(10,Number(me)))),j="",me=""}let Ae,k=v.length;for(let ut=0;ut<k;ut++){if(Ae=v[ut],Array.isArray(R)&&R.includes(_e.length%w)&&F.FLAGS.test(Ae)){z=ce,j=Ae,G();continue}if(z===oe){if(F.WHITESPACE.test(Ae))continue;if(F.DIGIT.test(Ae)||F.SIGN.test(Ae)){z=ce,j=Ae;continue}if(F.POINT.test(Ae)){z=C,j=Ae;continue}F.COMMA.test(Ae)&&(Y&&V(Ae,ut,_e),Y=!0)}if(z===ce){if(F.DIGIT.test(Ae)){j+=Ae;continue}if(F.POINT.test(Ae)){j+=Ae,z=C;continue}if(F.EXP.test(Ae)){z=B;continue}F.SIGN.test(Ae)&&j.length===1&&F.SIGN.test(j[0])&&V(Ae,ut,_e)}if(z===C){if(F.DIGIT.test(Ae)){j+=Ae;continue}if(F.EXP.test(Ae)){z=B;continue}F.POINT.test(Ae)&&j[j.length-1]==="."&&V(Ae,ut,_e)}if(z===B){if(F.DIGIT.test(Ae)){me+=Ae;continue}if(F.SIGN.test(Ae)){if(me===""){me+=Ae;continue}me.length===1&&F.SIGN.test(me)&&V(Ae,ut,_e)}}F.WHITESPACE.test(Ae)?(G(),z=oe,Y=!1):F.COMMA.test(Ae)?(G(),z=oe,Y=!0):F.SIGN.test(Ae)?(G(),z=ce,j=Ae):F.POINT.test(Ae)?(G(),z=C,j=Ae):V(Ae,ut,_e)}return G(),_e}let S=["mm","cm","in","pt","pc","px"],T={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function b(v){let R="px";if(typeof v=="string"||v instanceof String)for(let F=0,oe=S.length;F<oe;F++){let ce=S[F];if(v.endsWith(ce)){R=ce,v=v.substring(0,v.length-ce.length);break}}let w;return R==="px"&&t.defaultUnit!=="px"?w=T.in[t.defaultUnit]/t.defaultDPI:(w=T[R][t.defaultUnit],w<0&&(w=T[R].in*t.defaultDPI)),w*parseFloat(v)}function D(v){if(!(v.hasAttribute("transform")||v.nodeName==="use"&&(v.hasAttribute("x")||v.hasAttribute("y"))))return null;let R=y(v);return he.length>0&&R.premultiply(he[he.length-1]),Ce.copy(R),he.push(R),R}function y(v){let R=new tt;if(v.nodeName==="use"&&(v.hasAttribute("x")||v.hasAttribute("y"))){let w=b(v.getAttribute("x")||0),F=b(v.getAttribute("y")||0);R.makeTranslation(w,F)}return v.hasAttribute("transform")&&_(v.getAttribute("transform"),R),R}function _(v,R){let w=X,F=v.split(")");for(let oe=F.length-1;oe>=0;oe--){let ce=F[oe].trim();if(ce==="")continue;let C=ce.indexOf("("),B=ce.length;if(C>0&&C<B){let z=ce.slice(oe>0&&ce[0]===","?1:0,C).trim(),Y=m(ce.slice(C+1));switch(w.identity(),z){case"translate":if(Y.length>=1){let j=Y[0],me=0;Y.length>=2&&(me=Y[1]),w.makeTranslation(j,me)}break;case"rotate":if(Y.length>=1){let j=0,me=0,_e=0;j=Y[0]*Math.PI/180,Y.length>=3&&(me=Y[1],_e=Y[2]),ge.makeTranslation(-me,-_e),Te.makeRotation(j),Fe.multiplyMatrices(Te,ge),ge.makeTranslation(me,_e),w.multiplyMatrices(ge,Fe)}break;case"scale":if(Y.length>=1){let j=Y[0],me=j;Y.length>=2&&(me=Y[1]),w.makeScale(j,me)}break;case"skewX":Y.length===1&&w.set(1,Math.tan(Y[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":Y.length===1&&w.set(1,0,0,Math.tan(Y[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":Y.length===6&&w.set(Y[0],Y[2],Y[4],Y[1],Y[3],Y[5],0,0,1);break}R.premultiply(w)}}return R}function A(v,R){function w(C){pe.set(C.x,C.y,1).applyMatrix3(R),C.set(pe.x,pe.y)}function F(C){let B=C.xRadius,z=C.yRadius,Y=Math.cos(C.aRotation),j=Math.sin(C.aRotation),me=new P(B*Y,B*j,0),_e=new P(-z*j,z*Y,0),V=me.applyMatrix3(R),G=_e.applyMatrix3(R),Ae=X.set(V.x,G.x,0,V.y,G.y,0,0,0,1),k=ge.copy(Ae).invert(),pt=Te.copy(k).transpose().multiply(k).elements,Qe=K(pt[0],pt[1],pt[4]),gt=Math.sqrt(Qe.rt1),Ke=Math.sqrt(Qe.rt2);if(C.xRadius=1/gt,C.yRadius=1/Ke,C.aRotation=Math.atan2(Qe.sn,Qe.cs),!((C.aEndAngle-C.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let I=ge.set(gt,0,0,0,Ke,0,0,0,1),M=Te.set(Qe.cs,Qe.sn,0,-Qe.sn,Qe.cs,0,0,0,1),te=I.multiply(M).multiply(Ae),we=Se=>{let{x:Pe,y:De}=new P(Math.cos(Se),Math.sin(Se),0).applyMatrix3(te);return Math.atan2(De,Pe)};C.aStartAngle=we(C.aStartAngle),C.aEndAngle=we(C.aEndAngle),U(R)&&(C.aClockwise=!C.aClockwise)}}function oe(C){let B=W(R),z=$(R);C.xRadius*=B,C.yRadius*=z;let Y=B>Number.EPSILON?Math.atan2(R.elements[1],R.elements[0]):Math.atan2(-R.elements[3],R.elements[4]);C.aRotation+=Y,U(R)&&(C.aStartAngle*=-1,C.aEndAngle*=-1,C.aClockwise=!C.aClockwise)}let ce=v.subPaths;for(let C=0,B=ce.length;C<B;C++){let Y=ce[C].curves;for(let j=0;j<Y.length;j++){let me=Y[j];me.isLineCurve?(w(me.v1),w(me.v2)):me.isCubicBezierCurve?(w(me.v0),w(me.v1),w(me.v2),w(me.v3)):me.isQuadraticBezierCurve?(w(me.v0),w(me.v1),w(me.v2)):me.isEllipseCurve&&(je.set(me.aX,me.aY),w(je),me.aX=je.x,me.aY=je.y,N(R)?F(me):oe(me))}}}function U(v){let R=v.elements;return R[0]*R[4]-R[1]*R[3]<0}function N(v){let R=v.elements,w=R[0]*R[3]+R[1]*R[4];if(w===0)return!1;let F=W(v),oe=$(v);return Math.abs(w/(F*oe))>Number.EPSILON}function W(v){let R=v.elements;return Math.sqrt(R[0]*R[0]+R[1]*R[1])}function $(v){let R=v.elements;return Math.sqrt(R[3]*R[3]+R[4]*R[4])}function O(v){let R=v.elements,w=R[0]*R[4]-R[1]*R[3];return Math.sqrt(Math.abs(w))}function K(v,R,w){let F,oe,ce,C,B,z=v+w,Y=v-w,j=Math.sqrt(Y*Y+4*R*R);return z>0?(F=.5*(z+j),B=1/F,oe=v*B*w-R*B*R):z<0?oe=.5*(z-j):(F=.5*j,oe=-.5*j),Y>0?ce=Y+j:ce=Y-j,Math.abs(ce)>2*Math.abs(R)?(B=-2*R/ce,C=1/Math.sqrt(1+B*B),ce=B*C):Math.abs(R)===0?(ce=1,C=0):(B=-.5*ce/R,ce=1/Math.sqrt(1+B*B),C=B*ce),Y>0&&(B=ce,ce=-C,C=B),{rt1:F,rt2:oe,cs:ce,sn:C}}let ne=[],ue=new Map,ie=Object.create(null),he=[],X=new tt,ge=new tt,Te=new tt,Fe=new tt,je=new de,pe=new P,Ce=new tt,J=new DOMParser().parseFromString(e,"image/svg+xml");return p(J),J.querySelectorAll("style").forEach(r),n(J.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:ne,gradients:ie,xml:J.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=wp.exec(t.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=Yg(o,e)}let a=new Dn({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:qt,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(wp.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Dn({color:new Ge().setStyle(t.stroke,ho),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:qt,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,a,o)===0)return null;let l=new Rt;return l.setAttribute("position",new rt(r,3)),l.setAttribute("normal",new rt(a,3)),l.setAttribute("uv",new rt(o,2)),l}static pointsToStrokeWithBuffers(e,t,n,s,r,a,o,l){let c=new de,h=new de,u=new de,d=new de,f=new de,p=new de,x=new de,g=new de,m=new de,S=new de,T=new de,b=new de,D=new de,y=new de,_=new de,A=new de,U=new de;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,e=C(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<s)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new de(e[0].x+s,e[0].y)]);let W=e.length;if(W<2)return 0;let $=e[0].equals(e[W-1]),O,K=e[0],ne,ue=t.strokeWidth/2,ie=1/(W-1),he=0,X,ge,Te,Fe,je=!1,pe=0,Ce=l*3,J=l*2;ae(e[0],e[1],c).multiplyScalar(ue),g.copy(e[0]).sub(c),m.copy(e[0]).add(c),S.copy(g),T.copy(m);for(let B=1;B<W;B++){O=e[B],B===W-1?$?ne=e[1]:ne=void 0:ne=e[B+1];let z=c;if(ae(K,O,z),u.copy(z).multiplyScalar(ue),b.copy(O).sub(u),D.copy(O).add(u),X=he+ie,ge=!1,ne!==void 0){ae(O,ne,h),u.copy(h).multiplyScalar(ue),y.copy(O).sub(u),_.copy(O).add(u),Te=!0,u.subVectors(ne,K),z.dot(u)<0&&(Te=!1),B===1&&(je=Te),u.subVectors(ne,O),u.normalize();let Y=Math.abs(z.dot(u));if(Y>Number.EPSILON){let j=ue/Y;u.multiplyScalar(-j),d.subVectors(O,K),f.copy(d).setLength(j).add(u),A.copy(f).negate();let me=f.length(),_e=d.length();d.divideScalar(_e),p.subVectors(ne,O);let V=p.length();if(p.divideScalar(V),-d.dot(A)<_e&&p.dot(A)<V&&(ge=!0),U.copy(f).add(O),A.add(O),ge){let G=Te?m:g,Ae=(U.x-G.x)*(A.y-G.y)-(U.y-G.y)*(A.x-G.x);(Te&&Ae<0||!Te&&Ae>0)&&A.copy(G)}switch(Fe=!1,ge?Te?(_.copy(A),D.copy(A)):(y.copy(A),b.copy(A)):w(),t.strokeLineJoin){case"bevel":F(Te,ge,X);break;case"round":oe(Te,ge),Te?R(O,b,y,X,0):R(O,_,D,X,1);break;default:let G=ue*t.strokeMiterLimit/me;if(G<1)if(t.strokeLineJoin!=="miter-clip"){F(Te,ge,X);break}else oe(Te,ge),Te?(p.subVectors(U,b).multiplyScalar(G).add(b),x.subVectors(U,y).multiplyScalar(G).add(y),v(b,X,0),v(p,X,0),v(O,X,.5),v(O,X,.5),v(p,X,0),v(x,X,0),v(O,X,.5),v(x,X,0),v(y,X,0)):(p.subVectors(U,D).multiplyScalar(G).add(D),x.subVectors(U,_).multiplyScalar(G).add(_),v(D,X,1),v(O,X,.5),v(p,X,1),v(O,X,.5),v(x,X,1),v(p,X,1),v(O,X,.5),v(_,X,1),v(x,X,1));else ge?(Te?(v(m,he,1),v(g,he,0),v(U,X,0),v(m,he,1),v(U,X,0),v(A,X,1)):(v(m,he,1),v(g,he,0),v(U,X,1),v(g,he,0),v(A,X,0),v(U,X,1)),Te?y.copy(U):_.copy(U)):Te?(v(b,X,0),v(U,X,0),v(O,X,.5),v(O,X,.5),v(U,X,0),v(y,X,0)):(v(D,X,1),v(O,X,.5),v(U,X,1),v(O,X,.5),v(_,X,1),v(U,X,1)),Fe=!0;break}}else w()}else w();!$&&B===W-1&&ce(e[0],S,T,Te,!0,he),he=X,K=O,g.copy(y),m.copy(_)}if(!$)ce(O,b,D,Te,!1,X);else if(ge&&r){let B=U,z=A;je!==Te&&(B=A,z=U),Te?(Fe||je)&&(z.toArray(r,0),z.toArray(r,9),Fe&&B.toArray(r,3)):(Fe||!je)&&(z.toArray(r,3),z.toArray(r,9),Fe&&B.toArray(r,0))}if(r){let B=[new de,new de,new de],z=l*3;for(let Y=z;Y<Ce;Y+=9)B[0].set(r[Y],r[Y+1]),B[1].set(r[Y+3],r[Y+4]),B[2].set(r[Y+6],r[Y+7]),Yn.area(B)<0&&(r[Y+3]=B[0].x,r[Y+4]=B[0].y)}return pe;function ae(B,z,Y){return Y.subVectors(z,B),Y.set(-Y.y,Y.x).normalize()}function v(B,z,Y){r&&(r[Ce]=B.x,r[Ce+1]=B.y,r[Ce+2]=0,a&&(a[Ce]=0,a[Ce+1]=0,a[Ce+2]=1),Ce+=3,o&&(o[J]=z,o[J+1]=Y,J+=2)),pe+=3}function R(B,z,Y,j,me){c.copy(z).sub(B).normalize(),h.copy(Y).sub(B).normalize();let _e=Math.PI,V=c.dot(h);Math.abs(V)<1&&(_e=Math.abs(Math.acos(V))),_e/=n,u.copy(z);for(let G=0,Ae=n-1;G<Ae;G++)d.copy(u).rotateAround(B,_e),v(u,j,me),v(d,j,me),v(B,j,.5),u.copy(d);v(u,j,me),v(Y,j,me),v(B,j,.5)}function w(){v(m,he,1),v(g,he,0),v(b,X,0),v(m,he,1),v(b,X,0),v(D,X,1)}function F(B,z,Y){z?B?(v(m,he,1),v(g,he,0),v(b,X,0),v(m,he,1),v(b,X,0),v(A,X,1),v(b,Y,0),v(y,Y,0),v(A,Y,.5)):(v(m,he,1),v(g,he,0),v(D,X,1),v(g,he,0),v(A,X,0),v(D,X,1),v(D,Y,1),v(A,Y,0),v(_,Y,1)):B?(v(b,Y,0),v(y,Y,0),v(O,Y,.5)):(v(D,Y,1),v(O,Y,.5),v(_,Y,1))}function oe(B,z){z&&(B?(v(m,he,1),v(g,he,0),v(b,X,0),v(m,he,1),v(b,X,0),v(A,X,1),v(b,he,0),v(O,X,.5),v(A,X,1),v(O,X,.5),v(y,he,0),v(A,X,1)):(v(m,he,1),v(g,he,0),v(D,X,1),v(g,he,0),v(A,X,0),v(D,X,1),v(D,he,1),v(A,X,0),v(O,X,.5),v(O,X,.5),v(A,X,0),v(_,he,1)))}function ce(B,z,Y,j,me,_e){switch(t.strokeLineCap){case"round":me?R(B,Y,z,_e,.5):R(B,z,Y,_e,.5);break;case"square":if(me)c.subVectors(z,B),h.set(c.y,-c.x),u.addVectors(c,h).add(B),d.subVectors(h,c).add(B),j?(u.toArray(r,3),d.toArray(r,0),d.toArray(r,9)):(u.toArray(r,3),o[7]===1?d.toArray(r,9):u.toArray(r,9),d.toArray(r,0));else{c.subVectors(Y,B),h.set(c.y,-c.x),u.addVectors(c,h).add(B),d.subVectors(h,c).add(B);let V=r.length;j?(u.toArray(r,V-3),d.toArray(r,V-6),d.toArray(r,V-12)):(d.toArray(r,V-6),u.toArray(r,V-3),d.toArray(r,V-12))}break;default:break}}function C(B){let z=!1;for(let j=1,me=B.length-1;j<me;j++)if(B[j].distanceTo(B[j+1])<s){z=!0;break}if(!z)return B;let Y=[];Y.push(B[0]);for(let j=1,me=B.length-1;j<me;j++)B[j].distanceTo(B[j+1])>=s&&Y.push(B[j]);return Y.push(B[B.length-1]),Y}}},Ep=/^\s*currentcolor\s*$/i,wp=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Yg(i,e,t=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=e.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=jg(e,n),r===null))return null;function a(u,d,f){f.set(u,d,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=t,o.height=1;let u=o.getContext("2d"),d=u.createLinearGradient(0,0,t,0);Cp(d,i.stops),u.fillStyle=d,u.fillRect(0,0,t,1);let f=new P,p=new P;a(i.x1,i.y1,f),a(i.x2,i.y2,p);let x=p.x-f.x,g=p.y-f.y,m=x*x+g*g||1e-20,S=x/m,T=g/m,b=-(S*f.x+T*f.y);l=new tt().set(S,T,b,0,0,.5,0,0,1)}else{let{cx:u,cy:d,fx:f,fy:p,r:x}=i;if(x<=0)return null;o.width=t,o.height=t;let g=o.getContext("2d"),m=u-x,S=d-x,T=2*x,b=t/T;g.setTransform(b,0,0,b,-m*b,-S*b);let D=g.createRadialGradient(f,p,0,u,d,x);Cp(D,i.stops),g.fillStyle=D,g.fillRect(m,S,T,T);let y=n?n.clone():new tt;if(s&&y.multiply(new tt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&y.multiply(i.gradientTransform),y.determinant()===0)return null;l=new tt().set(1/T,0,-m/T,0,1/T,-S/T,0,0,1).multiply(y.invert())}let c=new yi(o);c.colorSpace=ho,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?br:i.spreadMethod==="repeat"?_s:ri;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=_n),c}function jg(i,e){let t=e?e.clone().invert():null,n=new de,s=new Ur;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Cp(i,e){let t=new Ge;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,ho);let r=/rgb\(([^)]+)\)/.exec(t.getStyle(ho));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Pu={upm:1e3,d:{A:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322Z",594],B:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H306Q389 0 448 58Q506 117 506 200Q506 282 447 341Q441 348 433 354Q475 403 475 470Q475 547 421 601Q367 655 291 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 286H306Q342 286 367 260Q392 235 392 200Q392 164 367 138Q342 113 306 113H177ZM291 399H177V541H291Q320 541 340 520Q361 500 361 470Q361 441 340 420Q320 399 291 399Z",526],C:["M462 458Q465 454 469 450Q473 446 478 442Q482 439 488 437Q493 435 498 434Q504 433 510 433Q515 433 520 434Q526 435 531 437Q536 439 540 442Q545 446 549 450Q553 453 556 458Q559 463 562 468Q564 473 565 478Q566 484 566 490Q566 495 565 500Q564 506 562 511Q560 516 556 521Q514 584 455 619Q394 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q189 0 324 0Q394 0 455 36Q514 70 556 133Q560 138 562 143Q564 148 565 154Q566 159 566 165Q566 171 565 176Q564 182 562 187Q559 192 556 196Q553 201 549 205Q545 209 540 212Q536 215 531 218Q526 220 520 221Q515 222 510 222Q504 222 498 220Q493 219 488 217Q482 215 478 212Q473 209 469 205Q465 201 462 196Q407 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q407 541 462 458Z",552],D:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H291Q426 0 522 96Q618 192 618 328Q618 463 522 559Q426 655 291 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 113V541H291Q379 541 442 478Q504 416 504 328Q504 239 442 176Q379 113 291 113Z",625],E:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q450 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q450 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q373 278 378 279Q384 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q422 318 424 324Q425 329 425 335Q425 341 424 346Q422 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q384 390 378 391Q373 392 368 392H177V541Z",462],F:["M407 541Q412 541 418 542Q423 543 428 546Q433 548 438 551Q443 554 447 558Q451 562 454 566Q457 571 459 576Q461 581 462 586Q463 592 463 598Q463 603 462 608Q461 614 459 620Q457 625 454 630Q451 634 447 638Q443 642 438 645Q433 648 428 650Q423 652 418 654Q412 655 407 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V263H352Q358 263 364 264Q369 265 374 267Q379 269 384 272Q389 276 392 280Q396 283 400 288Q403 293 405 298Q407 303 408 308Q409 314 409 320Q409 325 408 330Q407 336 405 341Q403 346 400 351Q396 356 392 360Q389 364 384 367Q379 370 374 372Q369 374 364 375Q358 376 352 376H177V541Z",447],G:["M455 465Q458 460 462 456Q467 452 472 449Q476 446 481 444Q486 442 492 442Q497 441 503 441Q509 441 514 442Q519 443 524 446Q530 448 534 451Q539 454 542 458Q546 462 549 467Q552 472 554 477Q556 482 557 488Q558 493 558 498Q558 504 557 510Q556 515 554 520Q551 526 548 530Q460 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q189 0 324 0Q444 0 517 85Q589 168 589 304Q589 310 588 316Q587 321 585 326Q583 331 580 336Q577 340 573 344Q569 348 564 351Q559 354 554 356Q549 359 544 360Q538 361 532 361H355Q349 361 344 360Q338 359 333 356Q328 354 323 351Q318 348 314 344Q311 340 308 336Q304 331 302 326Q300 321 299 316Q298 310 298 304Q298 299 299 294Q300 288 302 282Q304 277 308 272Q311 268 314 264Q318 260 323 257Q328 254 333 252Q338 250 344 248Q349 247 355 247H471Q461 194 432 160Q392 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q401 541 455 465Z",590],H:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V278H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q448 21 452 17Q455 13 460 10Q465 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q536 21 539 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V598Q548 603 547 608Q546 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 523 645Q518 648 513 650Q508 652 502 654Q497 655 492 655Q486 655 480 654Q475 652 470 650Q465 648 460 645Q455 642 452 638Q448 634 444 630Q441 625 439 620Q437 614 436 608Q435 603 435 598V392H177Z",612],I:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57Z",239],J:["M339 598Q339 603 338 608Q337 614 334 620Q332 625 329 630Q326 634 322 638Q318 642 314 645Q309 648 304 650Q299 652 294 654Q288 655 282 655Q277 655 272 654Q266 652 260 650Q255 648 250 645Q246 642 242 638Q238 634 235 630Q232 625 230 620Q228 614 226 608Q225 603 225 598V196Q225 113 162 113Q110 113 97 157Q95 163 92 168Q90 173 86 177Q83 181 79 185Q75 189 70 192Q65 194 60 196Q54 197 48 198Q43 199 38 198Q32 198 26 196Q21 195 16 192Q12 190 8 186Q3 183 0 178Q-4 174 -7 169Q-10 164 -12 159Q-13 154 -14 148Q-15 143 -14 138Q-14 132 -12 126Q5 66 52 33Q98 0 162 0Q244 0 292 56Q339 108 339 196Z",392],K:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V242L236 303L421 25Q424 21 428 17Q432 13 436 10Q441 6 446 4Q452 2 458 1Q463 0 468 0Q474 0 480 1Q485 2 490 4Q495 6 500 10Q505 13 508 17Q512 21 516 26Q519 30 521 35Q523 40 524 46Q525 51 525 56Q525 62 524 68Q523 73 521 78Q519 84 516 88L317 386L486 558Q490 562 493 567Q496 572 498 577Q500 582 501 588Q502 593 502 598Q502 604 501 610Q500 615 498 620Q495 625 492 630Q489 635 485 638Q481 642 476 645Q471 648 466 650Q461 653 456 654Q450 655 444 655Q439 655 434 654Q428 652 423 650Q418 648 414 645Q409 642 405 638L210 438Q207 436 204 433Q201 430 198 426L177 405Z",509],L:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H399Q404 0 410 1Q415 2 420 4Q426 6 430 10Q435 13 439 17Q443 21 446 26Q449 30 451 35Q453 40 454 46Q456 51 456 56Q456 62 454 68Q453 73 451 78Q449 84 446 88Q443 93 439 97Q435 101 430 104Q426 107 420 109Q415 111 410 112Q404 113 399 113H177Z",439],M:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V419L298 248Q302 244 306 240Q310 236 314 233Q319 230 324 228Q330 226 336 225Q341 224 346 224Q352 224 358 226Q363 227 368 229Q373 231 377 235Q385 240 391 248L512 419V57Q512 51 513 46Q514 40 516 35Q519 30 522 26Q525 21 529 17Q533 13 538 10Q542 6 547 4Q552 2 558 1Q563 0 568 0Q574 0 580 1Q585 2 590 4Q596 6 600 10Q605 13 609 17Q613 21 616 26Q619 30 621 35Q623 40 624 46Q626 51 626 57V598Q626 612 620 624Q613 636 602 644Q597 647 592 650Q587 652 582 653Q576 654 570 654Q565 655 560 654Q554 653 548 651Q543 649 538 646Q534 643 530 639Q526 635 523 631L345 379L167 631Q159 642 146 648Q134 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598Z",687],N:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V412L437 25Q440 20 444 16Q448 13 452 10Q457 6 462 4Q467 2 472 1Q478 0 484 0Q490 0 496 1Q501 2 506 4Q511 7 515 10Q527 18 534 30Q541 43 541 57V598Q541 603 540 608Q538 614 536 620Q534 625 531 630Q528 634 524 638Q520 642 516 645Q511 648 506 650Q500 652 494 654Q489 655 484 655Q478 655 472 654Q467 652 462 650Q457 648 452 645Q448 642 444 638Q440 634 437 630Q434 625 432 620Q429 614 428 608Q427 603 427 598V243L168 630Q160 641 148 648Q135 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598Z",604],O:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",655],P:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V247H298Q383 247 442 307Q502 367 502 451Q502 535 442 595Q383 655 298 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 361V541H298Q336 541 362 514Q388 488 388 451Q388 414 362 388Q336 361 298 361Z",488],Q:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q409 0 476 36L521 -8Q525 -11 530 -14Q535 -17 540 -19Q545 -21 550 -22Q556 -23 562 -23Q567 -23 572 -22Q578 -21 584 -18Q589 -16 594 -13Q598 -10 602 -6Q605 -1 608 4Q611 8 613 13Q615 18 616 24Q617 29 617 35Q617 41 616 46Q614 52 612 57Q610 62 606 66Q603 71 599 75L565 107Q648 200 648 327ZM535 327Q535 245 483 185L453 214Q448 218 444 221Q439 224 434 226Q429 228 424 229Q418 230 412 230Q406 229 400 228Q395 227 390 224Q385 222 380 219Q376 216 372 212Q368 208 366 203Q363 198 361 193Q359 188 358 182Q357 177 357 172Q357 166 358 160Q359 155 362 150Q364 144 367 140Q370 135 374 132L385 121Q358 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",669],R:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V247H261L422 24Q426 19 430 15Q434 11 438 8Q443 6 448 4Q454 2 460 1Q465 0 470 0Q476 0 482 2Q487 3 492 5Q497 7 502 10Q506 14 510 18Q514 22 517 27Q520 32 522 37Q523 42 524 48Q525 53 525 58Q525 64 524 70Q522 75 520 80Q518 85 514 90L387 267Q417 282 442 307Q502 367 502 451Q502 535 442 595Q383 655 298 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 361V541H298Q336 541 362 514Q388 488 388 451Q388 414 362 388Q336 361 298 361Z",533],S:["M328 478Q331 474 334 470Q338 465 342 462Q346 458 351 455Q356 452 362 450Q367 449 372 448Q378 448 384 448Q389 449 394 450Q400 452 405 455Q410 458 414 462Q418 465 422 469Q425 473 428 478Q431 483 432 488Q434 494 434 500Q435 505 434 510Q434 516 432 522Q431 527 428 532Q398 589 346 621Q292 655 227 655Q139 655 82 603Q24 550 24 466Q24 377 95 328Q134 301 217 280Q286 261 312 243Q337 226 337 196Q337 160 311 138Q281 113 231 113Q144 113 112 181Q110 186 106 190Q103 195 99 199Q95 203 90 206Q86 209 80 210Q75 212 70 213Q64 214 58 214Q53 214 48 212Q42 211 37 208Q32 206 28 203Q23 200 19 196Q15 191 12 186Q10 182 8 176Q6 171 5 166Q4 160 4 154Q5 149 6 144Q7 138 10 133Q40 68 98 34Q155 0 231 0Q322 0 383 51Q450 106 450 196Q450 286 377 337Q335 366 245 390Q181 406 159 421Q137 436 137 466Q137 500 159 519Q183 541 227 541Q295 541 328 478Z",460],T:["M42 655Q37 655 32 654Q26 652 21 650Q16 648 11 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566Q-2 562 2 558Q6 554 11 551Q16 548 21 546Q26 543 32 542Q37 541 42 541H179V57Q179 51 180 46Q181 40 183 35Q185 30 188 26Q192 21 196 17Q200 13 204 10Q209 6 214 4Q219 2 224 1Q230 0 236 0Q241 0 246 1Q252 2 258 4Q263 6 268 10Q272 13 276 17Q280 21 283 26Q286 30 288 35Q290 40 291 46Q292 51 292 57V541H429Q435 541 440 542Q446 543 451 546Q456 548 460 551Q465 554 469 558Q473 562 476 566Q479 571 482 576Q484 581 485 586Q486 592 486 598Q486 603 485 608Q484 614 482 620Q479 625 476 630Q473 634 469 638Q465 642 460 645Q456 648 451 650Q446 652 440 654Q435 655 429 655Z",471],U:["M162 598Q162 603 161 608Q160 614 158 620Q156 625 153 630Q150 634 146 638Q142 642 137 645Q132 648 127 650Q122 652 116 654Q111 655 106 655Q100 655 94 654Q89 652 84 650Q79 648 74 645Q69 642 65 638Q61 634 58 630Q55 625 53 620Q51 614 50 608Q49 603 49 598V250Q49 146 122 73Q195 0 298 0Q402 0 476 73Q549 146 549 250V598Q549 603 548 608Q547 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 524 645Q519 648 514 650Q509 652 504 654Q498 655 492 655Q487 655 482 654Q476 652 470 650Q465 648 460 645Q456 642 452 638Q448 634 445 630Q442 625 440 620Q438 614 436 608Q435 603 435 598V250Q435 193 395 153Q355 113 298 113Q242 113 202 153Q162 193 162 250Z",595],V:["M95 618Q93 624 90 628Q87 633 84 637Q80 641 76 644Q71 647 66 650Q60 652 54 653Q49 654 44 654Q38 655 32 654Q27 653 22 651Q17 649 12 646Q7 643 3 639Q-1 635 -4 630Q-7 626 -10 621Q-12 616 -13 610Q-14 605 -14 600Q-14 594 -13 588Q-12 583 -10 577L198 36Q200 31 203 26Q206 22 210 18Q214 14 218 10Q223 7 228 5Q233 3 238 2Q244 0 250 0Q255 0 260 1Q266 2 272 4Q283 8 292 16Q300 25 304 36L513 577Q515 583 516 588Q517 594 516 600Q516 605 515 610Q514 616 512 621Q510 626 506 630Q503 635 499 639Q495 643 490 646Q486 649 480 651Q475 653 470 654Q464 655 458 654Q453 654 448 653Q442 652 437 650Q432 647 428 644Q423 641 419 637Q415 633 412 628Q409 624 407 618L251 214Z",502],W:["M101 613Q100 619 98 624Q95 629 92 634Q88 638 84 642Q79 645 74 648Q69 650 64 652Q59 654 54 654Q48 655 42 654Q37 654 32 652Q26 651 21 648Q16 646 12 642Q7 639 4 634Q0 630 -3 626Q-6 621 -8 616Q-9 610 -10 604Q-10 599 -10 594Q-9 588 -8 582L147 41Q148 36 150 31Q153 26 156 22Q160 17 164 14Q169 10 174 7Q179 4 184 2Q189 1 194 0Q200 0 206 0Q212 1 217 2Q231 6 241 16Q251 26 255 40L364 380L472 40Q474 34 476 29Q479 24 482 20Q486 16 490 12Q495 9 500 6Q505 4 510 2Q516 1 522 0Q527 0 532 0Q538 1 543 3Q557 7 567 17Q577 27 581 41L735 582Q737 588 738 594Q738 599 737 604Q736 610 734 616Q733 621 730 626Q728 630 724 634Q720 639 716 642Q712 646 707 648Q702 651 696 652Q691 654 686 654Q680 655 674 654Q669 654 664 652Q658 650 653 648Q648 645 644 642Q640 638 636 634Q633 629 630 624Q628 619 626 613L523 253L418 584Q414 597 404 607Q394 617 381 621Q376 623 370 624Q365 624 359 624Q353 623 348 622Q343 620 338 618Q333 615 328 612Q324 608 320 604Q317 599 314 594Q311 589 310 584L204 253Z",727],X:["M104 630Q101 634 97 638Q93 642 88 645Q84 648 79 650Q74 652 68 654Q63 655 58 655Q52 655 46 654Q41 652 36 650Q30 648 26 645Q21 642 17 638Q13 634 10 630Q7 625 5 620Q3 614 2 608Q0 603 0 598Q1 592 2 586Q3 581 5 576Q7 571 10 566L171 327L10 88Q7 84 5 78Q3 73 2 68Q1 62 0 56Q0 51 2 46Q3 40 5 35Q7 30 10 26Q13 21 17 17Q21 13 26 10Q30 7 36 4Q41 2 46 1Q52 0 58 0Q63 0 68 1Q74 2 79 4Q84 6 88 10Q93 13 97 16Q101 20 104 25L239 226L373 25Q377 20 381 16Q385 13 390 10Q394 6 399 4Q404 2 410 1Q415 0 420 0Q426 0 432 1Q437 2 442 4Q448 7 452 10Q457 13 461 17Q465 21 468 26Q471 30 473 35Q475 40 476 46Q477 51 477 56Q477 62 476 68Q475 73 473 78Q471 84 468 88L307 327L468 566Q471 571 473 576Q475 581 476 586Q477 592 477 598Q477 603 476 608Q475 614 473 620Q471 625 468 630Q465 634 461 638Q457 642 452 645Q448 648 442 650Q437 652 432 654Q426 655 420 655Q415 655 410 654Q404 652 399 650Q394 648 390 645Q385 642 381 638Q377 634 373 630L239 429Z",478],Y:["M89 630Q86 634 82 638Q78 642 74 645Q69 648 64 650Q59 653 54 654Q48 655 42 655Q37 655 32 654Q26 652 20 650Q15 648 10 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566L179 294V57Q179 51 180 46Q181 40 183 35Q185 30 188 26Q192 21 196 17Q200 13 204 10Q209 6 214 4Q219 2 224 1Q230 0 236 0Q241 0 246 1Q252 2 258 4Q263 6 268 10Q272 13 276 17Q280 21 283 26Q286 30 288 35Q290 40 291 46Q292 51 292 57V294L476 566Q479 571 481 576Q483 581 484 586Q486 592 486 598Q486 603 485 608Q484 614 482 620Q479 625 476 630Q473 634 469 638Q465 642 460 645Q456 648 451 650Q446 652 440 654Q435 655 430 655Q424 655 418 654Q413 653 408 650Q402 648 398 645Q393 642 389 638Q385 634 382 630L236 413Z",471],Z:["M50 655Q45 655 40 654Q34 652 28 650Q23 648 18 645Q14 642 10 638Q6 634 3 630Q0 625 -2 620Q-4 614 -6 608Q-7 603 -7 598Q-7 592 -6 586Q-4 581 -2 576Q0 571 3 566Q6 562 10 558Q14 554 18 551Q23 548 28 546Q34 543 40 542Q45 541 50 541H299L-5 88Q-8 84 -10 78Q-12 73 -13 68Q-14 62 -14 56Q-14 51 -13 46Q-12 40 -10 35Q-8 30 -5 26Q-2 21 2 17Q6 13 11 10Q25 0 42 0H414Q419 0 424 1Q430 2 435 4Q440 6 445 10Q450 13 454 17Q458 21 461 26Q464 30 466 35Q468 40 469 46Q470 51 470 56Q470 62 469 68Q468 73 466 78Q464 84 461 88Q458 93 454 97Q450 101 445 104Q440 107 435 109Q430 111 424 112Q419 113 414 113H149L453 566Q463 581 463 598Q463 603 462 608Q460 614 458 620Q456 625 453 630Q450 634 446 638Q442 642 438 645Q433 648 428 650Q422 652 416 654Q411 655 406 655Z",456],a:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",553],b:["M553 250Q553 354 480 427Q406 500 303 500Q226 500 166 460V706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q163 38 164 41Q225 0 303 0Q406 0 480 73Q553 146 553 250ZM399 347Q439 307 439 250Q439 193 399 153Q359 113 302 113Q246 113 206 153Q166 193 166 250Q166 307 206 347Q246 387 302 387Q359 387 399 347Z",554],c:["M357 338Q360 333 364 330Q369 326 374 324Q379 321 384 320Q390 318 396 318Q401 317 406 318Q412 318 418 320Q423 321 428 324Q432 326 436 330Q441 333 444 338Q448 342 450 347Q453 352 455 357Q457 362 458 368Q458 374 458 380Q457 385 456 390Q454 395 451 400Q448 405 445 410Q410 452 361 476Q310 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q310 0 361 24Q410 48 445 90Q448 95 451 100Q454 105 456 110Q457 115 458 120Q458 126 458 132Q457 138 455 143Q453 148 450 153Q448 158 444 162Q441 167 436 170Q432 174 428 176Q423 179 418 180Q412 182 406 182Q401 183 396 182Q390 182 384 180Q379 179 374 176Q369 174 364 170Q360 167 357 162Q317 113 254 113Q196 113 156 152Q117 192 117 250Q117 308 156 348Q196 387 254 387Q317 387 357 338Z",458],d:["M503 706Q503 712 502 718Q501 723 499 728Q497 733 494 738Q491 742 487 746Q483 750 478 753Q473 756 468 758Q463 761 458 762Q452 763 446 763Q441 763 436 762Q430 761 425 758Q420 756 415 753Q410 750 406 746Q403 742 400 738Q396 733 394 728Q392 723 391 718Q390 712 390 706V460Q330 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",554],e:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],f:["M271 641Q276 639 282 638Q288 638 294 638Q299 638 304 640Q309 641 314 644Q319 646 324 650Q328 653 332 658Q336 662 338 666Q341 671 343 676Q345 682 346 688Q346 693 346 698Q345 704 344 710Q342 715 340 720Q337 725 334 730Q330 734 326 738Q322 741 317 744Q312 747 307 748Q263 763 231 763Q161 763 121 714Q85 670 85 598V500H57Q52 500 46 499Q41 498 36 496Q30 494 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 444Q0 438 2 432Q3 427 5 422Q7 416 10 412Q13 407 17 403Q21 399 26 396Q30 393 36 391Q41 389 46 388Q52 387 57 387H85V57Q85 51 86 46Q88 40 90 35Q92 30 95 26Q98 21 102 17Q106 13 110 10Q115 6 120 4Q126 2 132 1Q137 0 142 0Q148 0 154 1Q159 2 164 4Q169 6 174 10Q178 13 182 17Q186 21 189 26Q192 30 194 35Q197 40 198 46Q199 51 199 57V387H250Q256 387 262 388Q267 389 272 391Q277 393 282 396Q287 399 290 403Q294 407 298 412Q301 416 303 422Q305 427 306 432Q307 438 307 444Q307 449 306 454Q305 460 303 465Q301 470 298 474Q294 479 290 483Q287 487 282 490Q277 494 272 496Q267 498 262 499Q256 500 250 500H199V598Q199 630 209 642Q215 649 231 649Q245 649 271 641Z",306],g:["M506 443Q506 449 505 454Q504 460 502 465Q500 470 497 474Q494 479 490 483Q486 487 482 490Q477 494 472 496Q466 498 460 499Q455 500 450 500Q444 500 438 499Q433 498 428 496Q423 494 418 490Q414 487 410 483Q406 479 402 474Q399 470 397 465Q396 462 395 459Q334 500 256 500Q153 500 80 427Q6 354 6 250Q6 146 80 73Q153 0 256 0Q332 0 391 39Q385 -4 358 -31Q322 -64 256 -64Q177 -64 141 -11Q137 -7 133 -3Q129 1 124 4Q120 7 115 9Q110 11 104 12Q99 13 94 13Q88 13 82 12Q77 10 72 8Q66 6 62 3Q57 0 53 -4Q49 -8 46 -13Q43 -18 41 -23Q39 -28 38 -34Q37 -39 37 -44Q37 -50 38 -56Q40 -61 42 -66Q44 -71 47 -76Q82 -126 138 -153Q191 -178 256 -178Q367 -178 435 -113Q506 -46 506 64V250ZM353 347Q393 307 393 250Q393 193 353 153Q313 113 256 113Q200 113 160 153Q120 193 120 250Q120 307 160 347Q200 387 256 387Q313 387 353 347Z",557],h:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57V281Q166 387 272 387Q370 387 370 281V57Q370 51 371 46Q372 40 374 35Q376 30 379 26Q382 21 386 17Q390 13 395 10Q400 6 405 4Q410 2 416 1Q421 0 426 0Q432 0 438 1Q443 2 448 4Q453 6 458 10Q463 13 466 17Q470 21 474 26Q477 30 479 35Q481 40 482 46Q483 51 483 57V281Q483 380 428 438Q371 500 272 500Q212 500 166 478Z",519],i:["M165 443Q165 449 164 454Q163 460 161 465Q159 470 156 474Q153 479 149 483Q145 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q103 500 98 499Q92 498 87 496Q82 494 77 490Q72 487 68 483Q65 479 62 474Q58 470 56 465Q54 460 53 454Q52 449 52 443V57Q52 51 53 46Q54 40 56 35Q58 30 62 26Q65 21 68 17Q72 13 77 10Q82 6 87 4Q92 2 98 1Q103 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q145 13 149 17Q153 21 156 26Q159 30 161 35Q163 40 164 46Q165 51 165 57ZM174 594Q174 621 155 640Q136 660 109 660Q81 660 62 640Q43 621 43 594Q43 567 62 548Q81 528 109 528Q136 528 155 548Q174 567 174 594Z",216],j:["M165 443Q165 449 164 454Q163 460 161 465Q159 470 156 474Q153 479 149 483Q145 487 140 490Q136 494 130 496Q125 498 120 499Q114 500 108 500Q103 500 98 499Q92 498 87 496Q82 494 78 490Q73 487 69 483Q65 479 62 474Q58 470 56 465Q54 460 53 454Q52 449 52 443V3Q52 -31 40 -43Q30 -52 7 -49Q2 -49 -4 -50Q-10 -50 -15 -52Q-20 -53 -25 -56Q-30 -58 -34 -62Q-39 -65 -42 -69Q-46 -73 -49 -78Q-52 -83 -54 -88Q-55 -93 -56 -99Q-57 -105 -56 -110Q-56 -116 -54 -121Q-53 -126 -50 -131Q-48 -136 -44 -140Q-41 -145 -36 -148Q-32 -152 -27 -155Q-22 -158 -17 -160Q-12 -161 -6 -162Q71 -171 119 -124Q165 -79 165 3ZM174 594Q174 621 155 640Q136 660 109 660Q81 660 62 640Q43 621 43 594Q43 567 62 548Q81 528 109 528Q136 528 155 548Q174 567 174 594Z",219],k:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57V191L190 213L318 25Q321 20 325 16Q329 12 334 9Q338 6 343 4Q348 2 354 1Q359 0 365 0Q371 0 376 1Q381 2 386 4Q392 7 396 10Q401 13 405 17Q409 21 412 26Q415 30 417 36Q419 41 420 46Q421 51 421 57Q421 63 420 68Q419 74 417 79Q415 84 412 89L273 293L388 402Q392 406 396 410Q399 415 401 420Q403 425 404 430Q406 436 406 442Q406 447 405 452Q404 458 402 464Q400 469 397 474Q394 478 390 482Q386 486 382 490Q377 493 372 495Q367 497 362 498Q356 500 350 500Q345 500 340 499Q334 498 329 496Q324 494 319 491Q314 488 310 484L166 347Z",420],l:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57Z",217],m:["M51 281V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V281Q165 387 247 387Q326 387 326 289V57Q326 51 327 46Q328 40 330 35Q332 30 335 26Q338 21 342 17Q346 13 351 10Q356 6 361 4Q366 2 372 1Q377 0 382 0Q388 0 394 1Q399 2 404 4Q409 6 414 10Q419 13 423 17Q427 21 430 26Q433 30 435 35Q437 40 438 46Q439 51 439 57V281Q439 387 522 387Q600 387 600 289V57Q600 51 601 46Q602 40 604 35Q607 30 610 26Q613 21 617 17Q621 13 626 10Q630 6 635 4Q640 2 646 1Q651 0 657 0Q663 0 668 1Q674 2 679 4Q684 6 688 10Q693 13 697 17Q701 21 704 26Q707 30 710 35Q712 40 713 46Q714 51 714 57V289Q714 383 664 440Q611 500 522 500Q438 500 385 445Q333 500 247 500Q194 500 153 478Q151 481 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",750],n:["M51 281V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V281Q165 387 270 387Q368 387 368 281V57Q368 51 369 46Q370 40 372 35Q375 30 378 26Q381 21 385 17Q389 13 394 10Q398 6 403 4Q408 2 414 1Q419 0 425 0Q431 0 436 1Q442 2 447 4Q452 6 456 10Q461 13 465 17Q469 21 472 26Q475 30 478 35Q480 40 481 46Q482 51 482 57V281Q482 380 427 438Q370 500 270 500Q205 500 156 473Q156 474 155 475Q152 479 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",518],o:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",505],p:["M553 250Q553 354 480 427Q406 500 303 500Q225 500 164 459Q163 462 162 465Q160 470 157 474Q154 479 150 483Q146 487 141 490Q136 494 131 496Q126 498 120 499Q115 500 110 500Q104 500 98 499Q93 498 88 496Q83 494 78 490Q73 487 69 483Q65 479 62 474Q59 470 57 465Q55 460 54 454Q53 449 53 443V-121Q53 -127 54 -132Q55 -138 57 -143Q59 -148 62 -152Q65 -157 69 -161Q73 -165 78 -168Q83 -171 88 -174Q93 -176 98 -177Q104 -178 110 -178Q115 -178 120 -177Q126 -176 131 -174Q136 -171 141 -168Q146 -165 150 -161Q154 -157 157 -152Q160 -148 162 -143Q164 -138 165 -132Q166 -127 166 -121V40Q226 0 303 0Q406 0 480 73Q553 146 553 250ZM399 347Q439 307 439 250Q439 193 399 153Q359 113 302 113Q246 113 206 153Q166 193 166 250Q166 307 206 347Q246 387 302 387Q359 387 399 347Z",554],q:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q330 0 390 40V-121Q390 -127 391 -132Q392 -138 394 -143Q396 -148 400 -152Q403 -157 406 -161Q410 -165 415 -168Q420 -171 425 -174Q430 -176 436 -177Q441 -178 446 -178Q452 -178 458 -177Q463 -176 468 -174Q473 -171 478 -168Q483 -165 487 -161Q491 -157 494 -152Q497 -148 499 -143Q501 -138 502 -132Q503 -127 503 -121ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",554],r:["M51 250V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V250Q165 315 198 352Q230 387 286 387Q291 387 296 388Q302 389 308 391Q313 393 318 396Q322 399 326 403Q330 407 333 412Q336 416 338 422Q340 427 342 432Q343 438 343 444Q343 449 342 454Q340 460 338 465Q336 470 333 474Q330 479 326 483Q322 487 318 490Q313 494 308 496Q302 498 296 499Q291 500 286 500Q213 500 160 466Q158 471 155 475Q152 479 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",343],s:["M269 348Q271 343 274 339Q278 335 282 331Q287 327 292 324Q296 322 302 320Q307 318 312 318Q318 317 324 318Q329 318 334 319Q340 320 345 322Q350 325 354 328Q359 332 362 336Q366 341 369 346Q372 350 374 356Q375 361 376 366Q377 372 376 378Q376 383 374 388Q373 394 370 399Q346 449 300 475Q256 500 200 500Q123 500 73 459Q19 415 19 347Q19 274 81 233Q116 211 188 195Q244 183 263 171Q275 164 275 153Q275 139 261 129Q240 113 200 113Q136 113 115 156Q113 161 110 165Q106 169 102 173Q97 177 92 180Q88 182 82 184Q77 186 72 186Q66 187 60 186Q55 186 50 184Q44 183 39 180Q34 178 30 175Q25 172 22 168Q18 163 16 158Q13 153 11 148Q9 143 8 138Q8 132 8 126Q8 121 10 116Q11 110 14 105Q39 54 89 26Q137 0 200 0Q277 0 328 37Q388 81 388 153Q388 227 323 267Q286 290 212 305Q161 317 143 328Q133 335 133 347Q133 361 145 371Q164 387 200 387Q250 387 269 348Z",398],t:["M199 598Q199 603 198 608Q197 614 194 620Q192 625 189 630Q186 634 182 638Q178 642 174 645Q169 648 164 650Q159 652 154 654Q148 655 142 655Q137 655 132 654Q126 652 120 650Q115 648 110 645Q106 642 102 638Q98 634 95 630Q92 625 90 620Q88 614 86 608Q85 603 85 598V500H57Q52 500 46 499Q41 498 36 496Q30 494 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 444Q0 438 2 432Q3 427 5 422Q7 416 10 412Q13 407 17 403Q21 399 26 396Q30 393 36 391Q41 389 46 388Q52 387 57 387H85V188Q85 104 126 54Q171 0 250 0Q273 0 311 9Q316 11 321 14Q326 16 330 19Q335 22 339 26Q343 30 346 35Q348 40 350 46Q352 51 353 56Q354 62 354 68Q353 73 352 78Q350 84 348 89Q346 94 342 98Q339 103 335 106Q331 110 326 113Q321 116 316 118Q311 120 306 120Q300 121 294 121Q288 121 283 119Q259 113 250 113Q225 113 214 127Q199 145 199 188V387H266Q271 387 276 388Q282 389 288 391Q293 393 298 396Q302 399 306 403Q310 407 313 412Q316 416 318 422Q320 427 322 432Q323 438 323 444Q323 449 322 454Q320 460 318 465Q316 470 313 474Q310 479 306 483Q302 487 298 490Q293 494 288 496Q282 498 276 499Q271 500 266 500H199Z",352],u:["M467 443Q467 449 466 454Q465 460 462 465Q460 470 457 474Q454 479 450 483Q446 487 442 490Q437 494 432 496Q427 498 422 499Q416 500 410 500Q404 500 399 499Q394 498 388 496Q383 494 378 490Q374 487 370 483Q366 479 363 474Q360 470 358 465Q356 460 354 454Q353 449 353 443V219Q353 113 248 113Q150 113 150 219V443Q150 449 149 454Q148 460 146 465Q143 470 140 474Q137 479 133 483Q129 487 124 490Q120 494 115 496Q110 498 104 499Q99 500 93 500Q87 500 82 499Q77 498 72 496Q66 494 62 490Q57 487 53 483Q49 479 46 474Q43 470 41 465Q39 460 38 454Q36 449 36 443V219Q36 120 91 62Q148 0 248 0Q313 0 362 27Q362 26 363 25Q366 21 370 17Q374 13 378 10Q383 6 388 4Q394 2 399 1Q404 0 410 0Q416 0 422 1Q427 2 432 4Q437 6 442 10Q446 13 450 17Q454 21 457 26Q460 30 462 35Q465 40 466 46Q467 51 467 57Z",518],v:["M109 465Q107 470 104 475Q101 480 97 484Q93 488 88 491Q84 494 78 496Q73 498 68 499Q62 500 56 500Q51 500 46 499Q40 498 35 496Q30 493 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 443Q0 437 2 432Q3 426 5 421L167 35Q169 30 172 25Q176 20 180 16Q184 12 188 9Q193 6 198 4Q203 2 208 1Q214 0 220 0Q225 0 230 1Q236 2 241 4Q263 13 272 35L434 421Q436 426 438 432Q439 437 439 443Q439 449 438 454Q436 460 434 465Q432 470 429 474Q426 479 422 483Q418 487 414 490Q409 493 404 496Q399 498 394 499Q388 500 382 500Q377 500 372 499Q366 498 360 496Q355 494 350 491Q346 488 342 484Q338 480 335 475Q332 470 330 465L219 203Z",437],w:["M111 462Q109 467 106 472Q103 476 100 480Q96 485 92 488Q87 492 82 494Q77 497 72 498Q66 500 60 500Q55 500 50 500Q44 499 39 497Q34 495 29 492Q24 490 20 486Q16 482 12 478Q9 473 6 468Q4 463 2 458Q1 453 0 447Q0 441 1 436Q2 430 3 425L135 38Q137 33 140 28Q142 24 146 20Q150 15 154 12Q158 8 164 6Q169 3 174 2Q179 0 184 0Q190 0 196 0Q202 1 207 3Q219 7 228 16Q237 25 242 37L320 249L398 37Q400 32 403 27Q406 22 410 18Q414 14 418 11Q423 8 428 6Q433 3 438 2Q444 0 450 0Q455 0 460 1Q466 2 471 4Q483 8 492 17Q501 26 505 38L637 425Q638 430 639 436Q640 441 640 447Q639 453 638 458Q636 463 634 468Q631 473 628 478Q624 482 620 486Q616 490 611 492Q606 495 601 497Q596 499 590 500Q585 500 580 500Q574 500 568 498Q563 497 558 494Q553 492 548 488Q544 485 540 480Q537 476 534 472Q531 467 529 462L449 226L373 432Q369 444 360 452Q351 461 340 466Q334 467 328 468Q323 469 318 469Q312 469 306 468Q301 466 296 464Q291 462 286 458Q282 455 278 451Q275 447 272 442Q269 437 267 432L191 226Z",638],x:["M108 477Q105 482 101 486Q97 489 92 492Q87 495 82 497Q77 499 71 500Q65 500 60 500Q54 500 48 498Q43 497 38 494Q33 492 28 489Q24 486 20 482Q17 477 14 472Q11 468 9 462Q7 457 6 452Q6 446 6 440Q6 435 8 430Q9 424 12 419Q14 414 17 410L135 250L17 90Q14 86 12 81Q9 76 8 70Q6 65 6 60Q6 54 6 48Q7 43 9 38Q11 32 14 28Q17 23 20 18Q24 14 28 11Q33 8 38 6Q43 3 48 2Q54 0 60 0Q65 0 71 0Q77 1 82 3Q87 5 92 8Q97 11 101 14Q105 18 108 23L206 155L303 23Q306 18 310 14Q315 11 320 8Q324 5 330 3Q335 1 340 0Q346 0 352 0Q357 0 362 2Q368 3 373 6Q378 8 382 11Q387 14 390 18Q394 23 397 28Q400 32 402 38Q404 43 405 48Q406 54 406 60Q405 65 404 70Q402 76 400 81Q398 86 394 90L276 250L394 410Q398 414 400 419Q402 424 404 430Q405 435 406 440Q406 446 405 452Q404 457 402 462Q400 468 397 472Q394 477 390 482Q387 486 382 489Q378 492 373 494Q368 497 362 498Q357 500 352 500Q346 500 340 500Q335 499 330 497Q324 495 320 492Q315 489 310 486Q306 482 303 477L206 345Z",410],y:["M109 466Q107 471 104 476Q100 480 96 484Q92 488 88 491Q83 494 78 496Q73 498 68 499Q62 500 56 500Q50 500 44 498Q39 497 34 495Q29 493 24 490Q20 487 16 483Q12 479 9 474Q6 469 4 464Q2 459 1 454Q0 448 0 442Q1 437 2 432Q3 426 5 420L166 55L144 0Q130 -35 117 -46Q106 -54 84 -53Q78 -53 72 -54Q67 -54 62 -56Q57 -58 52 -60Q47 -63 43 -67Q39 -71 36 -76Q32 -80 30 -85Q27 -90 26 -95Q24 -100 24 -106Q23 -112 24 -118Q25 -123 26 -128Q28 -133 31 -138Q34 -143 38 -147Q41 -151 46 -154Q50 -158 55 -160Q60 -163 66 -164Q71 -166 77 -166Q199 -174 249 -42L435 422Q437 427 438 432Q439 438 438 444Q438 450 437 455Q436 460 434 466Q432 471 428 476Q425 480 421 484Q417 488 412 491Q408 494 403 496Q398 498 392 499Q387 500 382 500Q376 500 370 499Q365 498 360 496Q354 493 350 490Q345 487 341 483Q337 479 334 474Q331 470 329 464L225 203Z",437],z:["M65 500Q59 500 54 499Q48 498 43 496Q38 494 34 490Q29 487 25 483Q21 479 18 474Q15 470 12 465Q10 460 9 454Q8 449 8 444Q8 438 9 432Q10 427 12 422Q15 416 18 412Q21 407 25 403Q29 399 34 396Q38 393 43 391Q48 389 54 388Q59 387 65 387H225L11 90Q8 85 6 80Q3 75 2 70Q1 64 0 58Q0 53 1 48Q2 42 4 37Q6 32 9 27Q12 22 16 18Q19 14 24 11Q39 0 57 0H343Q349 0 354 1Q360 2 365 4Q370 6 374 10Q379 13 383 17Q387 21 390 26Q393 30 396 35Q398 40 399 46Q400 51 400 56Q400 62 399 68Q398 73 396 78Q393 84 390 88Q387 93 383 97Q379 101 374 104Q370 107 365 109Q360 111 354 112Q349 113 343 113H168L381 410Q392 425 392 443Q392 449 391 454Q390 460 388 465Q386 470 383 474Q380 479 376 483Q372 487 367 490Q362 494 357 496Q352 498 346 499Q341 500 335 500Z",398],"0":["M483 327Q483 456 423 549Q392 597 351 624Q305 655 252 655Q200 655 153 624Q112 597 81 549Q21 456 21 328Q21 199 81 105Q112 58 153 31Q200 0 252 0Q305 0 351 31Q392 58 423 105Q483 199 483 327ZM369 327Q369 232 327 167Q293 113 252 113Q211 113 177 167Q135 232 135 328Q135 423 177 488Q211 541 252 541Q293 541 327 488Q369 423 369 327Z",503],"1":["M10 551Q5 548 1 544Q-3 540 -6 536Q-9 531 -11 526Q-13 520 -14 514Q-14 509 -14 504Q-14 498 -13 492Q-12 487 -10 482Q-7 477 -4 472Q-1 468 3 464Q7 460 12 457Q17 454 22 452Q27 450 32 449Q38 448 44 448Q49 449 54 450Q60 451 66 454Q71 456 75 459L117 488V57Q117 51 118 46Q119 40 122 35Q124 30 127 26Q130 21 134 17Q138 13 142 10Q147 6 152 4Q157 2 162 1Q168 0 174 0Q179 0 184 1Q190 2 196 4Q201 6 206 10Q210 13 214 17Q218 21 221 26Q224 30 226 35Q228 40 230 46Q231 51 231 57V598Q231 616 220 631Q217 635 213 639Q209 643 204 646Q199 649 194 651Q189 653 184 654Q178 655 172 654Q167 654 162 653Q156 652 151 650Q146 647 141 644Z",294],"2":["M-6 477Q-7 472 -7 466Q-7 460 -6 454Q-5 449 -2 444Q0 439 3 434Q6 430 10 426Q14 422 18 419Q23 416 28 414Q33 412 38 411Q44 410 50 410Q56 410 62 411Q67 412 72 414Q77 416 82 420Q86 423 90 427Q94 431 97 436Q100 440 102 445Q104 450 105 456Q122 541 204 541Q251 541 277 517Q302 493 302 451Q302 418 284 386Q267 358 225 313L9 97Q5 93 2 88Q-1 84 -3 78Q-5 73 -6 68Q-7 62 -7 56Q-7 51 -6 46Q-5 40 -3 35Q-1 30 2 26Q5 21 9 17Q26 0 50 0H374Q380 0 386 1Q391 2 396 4Q401 6 406 10Q410 13 414 17Q418 21 422 26Q425 30 427 35Q429 40 430 46Q431 51 431 56Q431 62 430 68Q429 73 427 78Q425 84 422 88Q418 93 414 97Q410 101 406 104Q401 107 396 109Q391 111 386 112Q380 113 374 113H187L306 233Q307 234 307 234Q359 290 382 329Q416 388 416 451Q416 542 355 599Q296 655 204 655Q120 655 64 605Q9 558 -6 477Z",434],"3":["M7 538Q5 533 4 528Q2 522 2 516Q1 511 2 506Q2 500 4 495Q6 490 8 485Q11 480 15 476Q19 471 24 468Q28 465 33 462Q38 460 43 458Q48 457 54 456Q59 456 65 456Q71 457 76 459Q81 461 86 464Q91 466 95 470Q99 474 102 478Q106 482 109 487Q135 541 205 541Q247 541 271 521Q291 503 291 474Q291 407 205 407Q199 407 194 406Q188 405 183 403Q178 401 174 398Q169 395 165 391Q161 387 158 382Q155 377 152 372Q150 367 149 362Q148 356 148 350Q148 345 149 340Q150 334 152 329Q155 324 158 319Q161 314 165 310Q169 306 174 303Q178 300 183 298Q188 296 194 295Q199 294 205 294Q259 294 288 268Q314 246 314 207Q314 164 287 140Q257 113 205 113Q122 113 95 179Q93 184 90 188Q87 193 83 197Q79 201 74 204Q69 207 64 210Q59 212 54 213Q48 214 42 214Q37 214 32 213Q26 212 21 210Q16 208 11 204Q6 201 2 197Q-2 193 -5 188Q-8 184 -10 179Q-12 174 -13 168Q-14 163 -14 158Q-14 152 -13 146Q-12 141 -10 136Q17 70 75 34Q130 0 205 0Q300 0 362 55Q428 113 428 207Q428 297 363 354Q362 355 361 355Q405 403 405 474Q405 555 345 606Q290 655 205 655Q138 655 87 625Q35 594 7 538Z",452],"4":["M233 57Q233 51 234 46Q235 40 238 35Q240 30 243 26Q246 21 250 17Q254 13 258 10Q263 6 268 4Q273 2 278 1Q284 0 290 0Q295 0 300 1Q306 2 312 4Q317 6 322 10Q326 13 330 17Q334 21 337 26Q340 30 342 35Q344 40 346 46Q347 51 347 57V155H398Q404 155 410 156Q415 157 420 159Q425 161 430 164Q434 167 438 171Q442 175 445 180Q448 184 450 190Q453 195 454 200Q455 206 455 212Q455 217 454 222Q453 228 450 233Q448 238 445 243Q442 248 438 252Q434 255 430 258Q425 262 420 264Q415 266 410 267Q404 268 398 268H347V598Q347 603 346 608Q344 614 342 620Q340 625 337 630Q334 634 330 638Q326 642 322 645Q317 648 312 650Q306 652 300 654Q295 655 290 655Q275 655 262 648Q250 641 242 628L-5 242Q-8 237 -10 232Q-12 227 -13 222Q-14 216 -14 210Q-14 205 -13 200Q-12 194 -10 188Q-7 183 -4 178Q-1 174 3 170Q7 167 12 164Q26 155 42 155H233ZM233 268H146L233 404Z",438],"5":["M365 541Q370 541 376 542Q381 543 386 546Q391 548 396 551Q401 554 405 558Q409 562 412 566Q415 571 417 576Q419 581 420 586Q421 592 421 598Q421 603 420 608Q419 614 417 620Q415 625 412 630Q409 634 405 638Q401 642 396 645Q391 648 386 650Q381 652 376 654Q370 655 365 655H117Q107 655 97 651Q87 647 79 640Q71 633 66 624Q62 614 61 603L37 364Q37 358 38 352Q38 347 40 342Q41 336 44 331Q47 326 50 322Q54 318 58 314Q62 311 67 308Q72 306 78 304Q83 302 88 302Q100 301 112 304Q123 308 132 316Q168 348 225 348Q277 348 308 317Q339 286 339 235Q339 178 306 145Q274 113 221 113Q145 113 112 170Q109 175 106 179Q102 183 98 186Q93 190 88 192Q83 195 78 196Q73 198 67 198Q61 199 56 198Q50 197 45 196Q40 194 35 191Q30 188 26 184Q22 181 18 176Q15 172 12 167Q10 162 8 156Q7 151 6 146Q6 140 6 134Q7 129 9 124Q11 118 14 114Q45 59 99 29Q153 0 221 0Q321 0 386 65Q452 131 452 235Q452 333 388 397Q324 461 225 461Q191 461 160 454L169 541Z",463],"6":["M470 231Q470 326 402 394Q335 461 240 461Q224 461 210 460Q262 516 341 545Q346 547 350 550Q355 552 360 556Q364 560 367 564Q370 569 372 574Q375 579 376 584Q377 590 378 596Q378 601 377 606Q376 612 374 618Q372 623 369 628Q366 632 362 636Q359 640 354 644Q350 647 345 650Q340 652 334 653Q329 654 324 654Q318 655 312 654Q307 653 301 651Q171 603 93 496Q9 381 9 231Q9 135 76 68Q144 0 240 0Q335 0 402 68Q470 135 470 231ZM357 231Q357 182 322 148Q288 113 240 113Q191 113 157 148Q123 182 123 231Q123 279 157 314Q191 348 240 348Q288 348 322 314Q357 279 357 231Z",466],"7":["M42 655Q37 655 32 654Q26 652 21 650Q16 648 11 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566Q-2 562 2 558Q6 554 11 551Q16 548 21 546Q26 543 32 542Q37 541 42 541H283L98 78Q96 73 95 68Q94 62 94 56Q94 50 95 45Q96 40 98 34Q101 29 104 24Q107 20 111 16Q115 12 120 9Q124 6 130 4Q135 2 140 1Q146 0 152 0Q157 0 162 1Q168 2 173 4Q178 7 182 10Q187 13 191 17Q195 21 198 26Q201 30 203 36L420 577Q424 587 424 598Q424 603 423 608Q422 614 420 620Q417 625 414 630Q411 634 407 638Q403 642 398 645Q394 648 389 650Q384 652 378 654Q373 655 367 655Z",410],"8":["M430 466Q430 544 374 600Q319 655 242 655Q164 655 108 600Q53 544 53 466Q53 400 94 350Q90 347 87 344Q18 285 18 200Q18 114 87 56Q152 0 242 0Q331 0 396 56Q464 114 464 200Q464 285 396 344Q393 347 389 350Q430 400 430 466ZM351 200Q351 167 322 142Q289 113 242 113Q194 113 161 142Q132 167 132 200Q132 233 161 258Q180 275 205 281Q223 278 242 278Q260 278 277 281Q302 275 322 258Q351 233 351 200ZM316 466Q316 436 294 414Q284 403 272 398Q257 399 242 399Q226 399 211 398Q199 403 189 414Q167 436 167 466Q167 497 188 519Q210 541 241 541Q272 541 294 519Q316 497 316 466Z",481],"9":["M458 424Q458 519 390 587Q323 655 228 655Q132 655 64 587Q-3 519 -3 424Q-3 328 64 260Q132 193 227 193Q243 193 257 195Q205 139 127 110Q121 108 116 105Q112 102 108 98Q104 95 100 90Q97 86 94 80Q92 75 91 70Q90 65 90 59Q89 53 90 48Q91 42 93 37Q95 32 98 27Q101 22 104 18Q108 14 112 11Q117 8 122 6Q127 3 132 2Q138 0 144 0Q149 0 154 1Q160 2 166 3Q296 52 375 159Q458 273 458 424ZM345 424Q344 375 310 341Q276 307 228 307Q179 307 144 341Q110 375 110 424Q110 473 144 507Q179 541 228 541Q276 541 310 507Q345 473 345 424Z",466],\u00C1:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q292 655 286 654Q291 656 295 659Q299 662 303 666L388 751Q392 755 396 760Q399 764 401 770Q403 775 404 780Q405 786 405 792Q405 797 404 802Q403 808 401 813Q399 818 396 822Q392 827 388 831Q384 835 380 838Q375 841 370 844Q365 846 360 847Q354 848 348 848Q343 848 338 847Q332 846 326 844Q321 841 316 838Q312 835 308 831L223 746Q219 742 216 738Q213 733 211 728Q209 723 208 718Q207 712 207 706Q207 701 208 696Q209 690 211 684Q213 679 216 674Q219 670 223 666Q227 662 232 659Q236 656 242 654Q247 652 252 651Q177 637 121 578Q48 503 48 397ZM435 322H162V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397Z",594],\u00C2:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322ZM175 748Q171 744 168 740Q164 735 162 730Q159 725 158 720Q157 714 156 708Q156 703 157 698Q158 692 160 687Q162 682 164 677Q167 672 171 668Q175 664 180 660Q184 657 189 654Q194 652 200 651Q205 650 210 650Q216 649 222 650Q227 651 232 653Q237 655 242 658Q247 660 251 664L298 707L345 664Q349 660 354 658Q359 655 364 653Q369 651 374 650Q380 649 386 650Q391 650 396 651Q402 652 407 654Q412 657 416 660Q421 664 425 668Q429 672 432 677Q435 682 436 687Q438 692 439 698Q440 703 440 708Q440 714 438 720Q437 725 434 730Q432 735 428 740Q425 744 421 748L336 825Q328 833 318 836Q309 840 298 840Q287 840 278 836Q268 833 260 825Z",594],\u00C3:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322ZM142 744Q139 739 138 734Q137 728 137 722Q137 717 138 712Q139 706 141 701Q143 696 146 691Q149 686 153 682Q157 678 162 675Q166 672 171 670Q176 667 182 666Q187 665 192 665Q198 665 204 666Q209 667 214 669Q220 671 224 674Q229 677 233 681Q237 685 240 690Q243 694 246 699Q249 707 253 711Q256 710 261 706Q307 666 359 673Q423 681 454 753Q457 758 458 764Q459 769 459 774Q459 780 458 786Q457 791 455 796Q453 802 450 806Q447 811 443 815Q439 819 434 822Q430 825 425 828Q420 830 414 831Q409 832 404 832Q398 833 392 832Q387 831 382 829Q377 827 372 824Q367 820 363 816Q359 813 356 808Q353 804 350 798Q347 790 343 786Q340 788 335 791Q290 831 237 825Q173 817 142 744Z",594],\u00C0:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q419 637 344 651Q350 652 355 654Q360 656 364 659Q369 662 373 666Q377 670 380 674Q383 679 385 684Q387 690 388 696Q390 701 390 706Q390 712 388 718Q387 723 385 728Q383 733 380 738Q377 742 373 746L288 831Q284 835 280 838Q275 841 270 844Q264 846 258 847Q253 848 248 848Q242 848 236 847Q231 846 226 844Q221 841 216 838Q212 835 208 831Q204 827 201 822Q198 818 196 813Q193 808 192 802Q191 797 191 792Q191 786 192 780Q193 775 196 770Q198 764 201 760Q204 755 208 751L293 666Q297 662 301 659Q305 656 310 654Q304 655 298 655Q194 655 121 578Q48 503 48 397ZM435 322H162V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397Z",594],\u00C9:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q450 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q450 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H256Q260 656 264 659Q269 662 273 666L358 751Q362 755 365 760Q368 764 370 770Q372 775 373 780Q374 786 374 792Q374 797 373 802Q372 808 370 813Q368 818 365 822Q362 827 358 831Q354 835 350 838Q345 841 340 844Q334 846 328 847Q323 848 318 848Q312 848 306 847Q301 846 296 844Q291 841 286 838Q281 835 278 831L192 746Q189 742 186 738Q182 733 180 728Q178 723 177 718Q176 712 176 706Q176 701 177 696Q178 690 180 684Q182 679 186 674Q189 670 192 666Q196 662 201 659Q205 656 209 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q373 278 378 279Q384 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q422 318 424 324Q425 329 425 335Q425 341 424 346Q422 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q384 390 378 391Q373 392 368 392H177V541Z",462],\u00CA:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q451 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q451 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H376Q376 655 377 655Q382 657 386 660Q391 664 394 668Q398 672 401 677Q404 682 406 687Q408 692 408 698Q409 703 409 708Q409 714 408 720Q406 725 404 730Q401 735 398 740Q395 744 391 748L306 825Q298 833 288 836Q278 840 268 840Q257 840 247 836Q237 833 229 825L144 748Q140 744 137 740Q134 735 132 730Q129 725 128 720Q126 714 126 708Q126 703 126 698Q127 692 129 687Q131 682 134 677Q137 672 140 668Q144 664 148 660Q153 657 158 655Q158 655 159 655H121Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q77 634 74 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 74 26Q77 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 121 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q374 278 380 279Q385 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q423 318 424 324Q425 329 425 335Q425 341 424 346Q423 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q385 390 380 391Q374 392 368 392H177V541ZM329 655H206Q209 656 212 658Q216 660 221 664L267 707L314 664Q319 660 323 658Q326 656 329 655Z",462],\u00CD:["M181 598Q181 603 180 608Q178 614 176 620Q174 625 171 630Q168 634 164 638Q160 642 156 645Q151 648 146 650Q140 652 134 654Q129 655 124 655Q118 655 112 654Q107 652 102 650Q97 648 92 645Q88 642 84 638Q80 634 77 630Q74 625 72 620Q69 614 68 608Q67 603 67 598V57Q67 51 68 46Q69 40 72 35Q74 30 77 26Q80 21 84 17Q88 13 92 10Q97 6 102 4Q107 2 112 1Q118 0 124 0Q129 0 134 1Q140 2 146 4Q151 6 156 10Q160 13 164 17Q168 21 171 26Q174 30 176 35Q178 40 180 46Q181 51 181 57ZM49 746Q45 742 42 738Q39 733 37 728Q35 723 34 718Q32 712 32 706Q32 701 34 696Q35 690 37 684Q39 679 42 674Q45 670 49 666Q53 662 58 659Q62 656 68 654Q73 652 78 650Q83 649 89 649Q95 649 100 650Q106 652 111 654Q116 656 120 659Q125 662 129 666L214 751Q218 755 221 760Q224 764 226 770Q229 775 230 780Q231 786 231 792Q231 797 230 802Q229 808 226 813Q224 818 221 822Q218 827 214 831Q210 835 206 838Q201 841 196 844Q191 846 186 847Q180 848 174 848Q169 848 164 847Q158 846 152 844Q147 841 142 838Q138 835 134 831Z",245],\u00D3:["M648 327Q648 462 555 558Q461 655 328 655Q323 655 317 654Q321 656 325 659Q330 662 334 666L419 751Q423 755 426 760Q429 764 431 770Q433 775 434 780Q435 786 435 792Q435 797 434 802Q433 808 431 813Q429 818 426 822Q423 827 419 831Q415 835 410 838Q406 841 400 844Q395 846 390 847Q384 848 378 848Q373 848 368 847Q362 846 357 844Q352 841 348 838Q343 835 339 831L254 746Q250 742 246 738Q243 733 241 728Q239 723 238 718Q237 712 237 706Q237 701 238 696Q239 690 241 684Q243 679 246 674Q250 670 254 666Q258 662 262 659Q267 656 272 654Q276 652 280 651Q178 636 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",655],\u00D4:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327ZM205 748Q201 744 198 740Q194 735 192 730Q190 725 188 720Q187 714 186 708Q186 703 187 698Q188 692 190 687Q192 682 195 677Q198 672 202 668Q205 664 210 660Q214 657 219 654Q224 652 230 651Q235 650 240 650Q246 649 252 650Q257 651 262 653Q268 655 272 658Q277 660 282 664L328 707L375 664Q379 660 384 658Q389 655 394 653Q400 651 406 650Q411 649 416 650Q422 650 428 651Q433 652 438 654Q443 657 448 660Q452 664 456 668Q459 672 462 677Q465 682 467 687Q469 692 470 698Q470 703 470 708Q470 714 468 720Q467 725 464 730Q462 735 459 740Q456 744 452 748L367 825Q359 833 349 836Q339 840 328 840Q318 840 308 836Q298 833 290 825Z",655],\u00D5:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327ZM172 744Q170 739 168 734Q167 728 167 722Q167 717 168 712Q169 706 171 701Q173 696 176 691Q179 686 183 682Q187 678 192 675Q196 672 201 670Q206 667 212 666Q217 665 223 665Q229 665 234 666Q240 667 245 669Q250 671 254 674Q259 677 263 681Q267 685 270 690Q274 694 276 699Q280 707 283 711Q287 710 291 706Q337 666 389 673Q453 681 485 753Q487 758 488 764Q489 769 490 774Q490 780 489 786Q488 791 486 796Q484 802 481 806Q478 811 474 815Q470 819 466 822Q461 825 456 828Q450 830 445 831Q440 832 434 832Q428 833 422 832Q417 831 412 829Q407 827 402 824Q398 820 394 816Q389 813 386 808Q383 804 381 798Q377 790 374 786Q370 788 366 791Q320 831 268 825Q204 817 172 744Z",655],\u00DA:["M162 598Q162 603 161 608Q160 614 158 620Q156 625 153 630Q150 634 146 638Q142 642 137 645Q132 648 127 650Q122 652 116 654Q111 655 106 655Q100 655 94 654Q89 652 84 650Q79 648 74 645Q69 642 65 638Q61 634 58 630Q55 625 53 620Q51 614 50 608Q49 603 49 598V250Q49 146 122 73Q195 0 298 0Q402 0 476 73Q549 146 549 250V598Q549 603 548 608Q547 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 524 645Q519 648 514 650Q509 652 504 654Q498 655 492 655Q487 655 482 654Q476 652 470 650Q465 648 460 645Q456 642 452 638Q448 634 445 630Q442 625 440 620Q438 614 436 608Q435 603 435 598V250Q435 193 395 153Q355 113 298 113Q242 113 202 153Q162 193 162 250ZM224 746Q220 742 217 738Q214 733 212 728Q209 723 208 718Q207 712 207 706Q207 701 208 696Q209 690 212 684Q214 679 217 674Q220 670 224 666Q228 662 232 659Q237 656 242 654Q247 652 252 650Q258 649 264 649Q270 649 276 650Q281 652 286 654Q291 656 296 659Q300 662 304 666L389 751Q393 755 396 760Q399 764 402 770Q404 775 405 780Q406 786 406 792Q406 797 405 802Q404 808 402 813Q399 818 396 822Q393 827 389 831Q385 835 380 838Q376 841 371 844Q366 846 360 847Q355 848 349 848Q343 848 338 847Q333 846 328 844Q322 841 318 838Q313 835 309 831Z",595],\u00C7:["M462 458Q465 454 469 450Q473 446 478 442Q482 439 488 437Q493 435 498 434Q504 433 510 433Q515 433 520 434Q526 435 531 437Q536 439 540 442Q545 446 549 450Q553 453 556 458Q559 463 562 468Q564 473 565 478Q566 484 566 490Q566 495 565 500Q564 506 562 511Q560 516 556 521Q514 584 455 619Q394 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q170 21 267 5V-5Q267 -11 268 -16Q269 -22 271 -27Q273 -31 276 -35Q274 -35 273 -36Q267 -37 262 -40Q257 -43 253 -46Q249 -50 246 -54Q242 -58 239 -63Q236 -68 234 -74Q233 -79 232 -84Q232 -90 232 -96Q233 -101 234 -106Q236 -112 238 -117Q241 -122 244 -126Q248 -130 252 -134Q257 -137 262 -140Q267 -143 272 -144Q325 -161 368 -152Q434 -138 448 -81Q462 -25 426 14Q424 17 421 19Q439 26 455 36Q514 70 556 133Q560 138 562 143Q564 148 565 154Q566 159 566 165Q566 171 565 176Q564 182 562 187Q559 192 556 196Q553 201 549 205Q545 209 540 212Q536 215 531 218Q526 220 520 221Q515 222 510 222Q504 222 498 220Q493 219 488 217Q482 215 478 212Q473 209 469 205Q465 201 462 196Q407 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q407 541 462 458Z",552],\u00E1:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM178 607Q174 603 171 598Q168 594 166 589Q164 584 163 578Q162 573 162 567Q162 561 163 556Q164 550 166 545Q168 540 171 536Q174 531 178 527Q182 523 187 520Q192 517 197 514Q202 512 208 511Q213 510 218 510Q224 510 230 511Q235 512 240 514Q245 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q358 635 359 640Q360 646 360 652Q360 658 359 664Q358 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 335 699Q330 702 325 704Q320 707 314 708Q309 709 304 709Q298 709 292 708Q287 707 282 704Q277 702 272 699Q267 696 263 692Z",553],\u00E2:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM130 609Q126 605 122 600Q119 596 117 591Q115 586 114 580Q112 575 112 570Q111 564 112 558Q113 553 115 548Q117 543 120 538Q123 533 126 529Q130 525 134 522Q139 518 144 516Q149 513 154 512Q160 511 166 510Q171 510 176 511Q182 512 188 514Q193 515 198 518Q202 521 206 525L253 568L300 525Q304 521 309 518Q314 515 319 514Q324 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 380 529Q384 533 387 538Q390 543 392 548Q394 553 394 558Q395 564 395 570Q395 575 394 580Q392 586 390 591Q387 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q264 701 254 701Q243 701 233 697Q223 693 215 686Z",553],\u00E3:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM97 605Q95 600 94 594Q92 589 92 584Q92 578 93 572Q94 567 96 562Q98 557 101 552Q104 547 108 543Q112 539 116 536Q121 533 126 530Q131 528 136 527Q142 526 148 526Q153 526 158 527Q164 528 170 530Q175 532 180 535Q184 538 188 542Q192 545 196 550Q199 555 201 560Q205 568 208 572Q212 570 216 567Q262 527 314 533Q378 542 410 614Q412 619 413 624Q414 630 414 636Q415 641 414 646Q413 652 411 657Q409 662 406 667Q402 672 398 676Q395 680 390 683Q386 686 380 688Q375 691 370 692Q364 693 358 693Q353 693 348 692Q342 691 337 689Q332 687 327 684Q322 681 318 678Q314 674 311 669Q308 664 306 659Q302 651 299 647Q295 648 291 652Q245 692 192 686Q129 677 97 605Z",553],\u00E0:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM248 527Q252 523 256 520Q261 517 266 514Q272 512 278 511Q283 510 288 510Q294 510 300 511Q305 512 310 514Q315 517 320 520Q324 523 328 527Q332 531 335 536Q338 540 340 545Q343 550 344 556Q345 561 345 567Q345 573 344 578Q343 584 340 589Q338 594 335 598Q332 603 328 607L243 692Q239 696 234 699Q230 702 225 704Q220 707 214 708Q209 709 204 709Q198 709 192 708Q187 707 182 704Q176 702 172 699Q167 696 163 692Q159 688 156 684Q153 679 151 674Q149 669 148 664Q146 658 146 652Q146 646 148 640Q149 635 151 630Q153 625 156 620Q159 616 163 612Z",553],\u00E9:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM179 607Q175 603 172 598Q169 594 167 589Q165 584 164 578Q162 573 162 567Q162 561 164 556Q165 550 167 545Q169 540 172 536Q175 531 179 527Q183 523 188 520Q192 517 198 514Q203 512 208 511Q214 510 220 510Q225 510 230 511Q236 512 241 514Q246 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q359 635 360 640Q361 646 361 652Q361 658 360 664Q359 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 336 699Q331 702 326 704Q321 707 316 708Q310 709 304 709Q299 709 294 708Q288 707 282 704Q277 702 272 699Q268 696 264 692ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],\u00EA:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM131 609Q127 605 124 600Q120 596 118 591Q115 586 114 580Q113 575 112 570Q112 564 113 558Q114 553 116 548Q117 543 120 538Q123 533 127 529Q131 525 136 522Q140 518 145 516Q150 513 156 512Q161 511 166 510Q172 510 178 511Q183 512 188 514Q193 515 198 518Q203 521 207 525L254 568L301 525Q305 521 310 518Q315 515 320 514Q325 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 381 529Q385 533 388 538Q390 543 392 548Q394 553 395 558Q396 564 396 570Q395 575 394 580Q393 586 390 591Q388 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q265 701 254 701Q243 701 234 697Q224 693 216 686ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],\u00ED:["M164 443Q164 449 163 454Q162 460 160 465Q158 470 155 474Q152 479 148 483Q144 487 139 490Q134 494 129 496Q124 498 118 499Q113 500 108 500Q102 500 96 499Q91 498 86 496Q81 494 76 490Q71 487 67 483Q63 479 60 474Q57 470 55 465Q53 460 52 454Q51 449 51 443V57Q51 51 52 46Q53 40 55 35Q57 30 60 26Q63 21 67 17Q71 13 76 10Q81 6 86 4Q91 2 96 1Q102 0 108 0Q113 0 118 1Q124 2 129 4Q134 6 139 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q162 40 163 46Q164 51 164 57ZM33 607Q29 603 26 598Q22 594 20 589Q18 584 17 578Q16 573 16 567Q16 561 17 556Q18 550 20 545Q22 540 26 536Q29 531 32 527Q36 523 41 520Q46 517 51 514Q56 512 62 511Q67 510 72 510Q78 510 84 511Q89 512 94 514Q100 517 104 520Q109 523 113 527L198 612Q202 616 205 620Q208 625 210 630Q212 635 213 640Q214 646 214 652Q214 658 213 664Q212 669 210 674Q208 679 205 684Q202 688 198 692Q194 696 190 699Q185 702 180 704Q174 707 168 708Q163 709 158 709Q152 709 146 708Q141 707 136 704Q131 702 126 699Q122 696 118 692Z",215],\u00F3:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM178 607Q174 603 171 598Q168 594 166 589Q164 584 163 578Q162 573 162 567Q162 561 163 556Q164 550 166 545Q168 540 171 536Q174 531 178 527Q182 523 187 520Q192 517 197 514Q202 512 208 511Q213 510 218 510Q224 510 230 511Q235 512 240 514Q245 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q358 635 359 640Q360 646 360 652Q360 658 359 664Q358 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 335 699Q330 702 325 704Q320 707 314 708Q309 709 304 709Q298 709 292 708Q287 707 282 704Q277 702 272 699Q267 696 263 692Z",505],\u00F4:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM130 609Q126 605 122 600Q119 596 117 591Q115 586 114 580Q112 575 112 570Q111 564 112 558Q113 553 115 548Q117 543 120 538Q123 533 126 529Q130 525 134 522Q139 518 144 516Q149 513 154 512Q160 511 166 510Q171 510 176 511Q182 512 188 514Q193 515 198 518Q202 521 206 525L253 568L300 525Q304 521 309 518Q314 515 319 514Q324 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 380 529Q384 533 387 538Q390 543 392 548Q394 553 394 558Q395 564 395 570Q395 575 394 580Q392 586 390 591Q387 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q264 701 254 701Q243 701 233 697Q223 693 215 686Z",505],\u00F5:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM97 605Q95 600 94 594Q92 589 92 584Q92 578 93 572Q94 567 96 562Q98 557 101 552Q104 547 108 543Q112 539 116 536Q121 533 126 530Q131 528 136 527Q142 526 148 526Q153 526 158 527Q164 528 170 530Q175 532 180 535Q184 538 188 542Q192 545 196 550Q199 555 201 560Q205 568 208 572Q212 570 216 567Q262 527 314 533Q378 542 410 614Q412 619 413 624Q414 630 414 636Q415 641 414 646Q413 652 411 657Q409 662 406 667Q402 672 398 676Q395 680 390 683Q386 686 380 688Q375 691 370 692Q364 693 358 693Q353 693 348 692Q342 691 337 689Q332 687 327 684Q322 681 318 678Q314 674 311 669Q308 664 306 659Q302 651 299 647Q295 648 291 652Q245 692 192 686Q129 677 97 605Z",505],\u00FA:["M467 443Q467 449 466 454Q465 460 462 465Q460 470 457 474Q454 479 450 483Q446 487 442 490Q437 494 432 496Q427 498 422 499Q416 500 410 500Q404 500 399 499Q394 498 388 496Q383 494 378 490Q374 487 370 483Q366 479 363 474Q360 470 358 465Q356 460 354 454Q353 449 353 443V219Q353 113 248 113Q150 113 150 219V443Q150 449 149 454Q148 460 146 465Q143 470 140 474Q137 479 133 483Q129 487 124 490Q120 494 115 496Q110 498 104 499Q99 500 93 500Q87 500 82 499Q77 498 72 496Q66 494 62 490Q57 487 53 483Q49 479 46 474Q43 470 41 465Q39 460 38 454Q36 449 36 443V219Q36 120 91 62Q148 0 248 0Q313 0 362 27Q362 26 363 25Q366 21 370 17Q374 13 378 10Q383 6 388 4Q394 2 399 1Q404 0 410 0Q416 0 422 1Q427 2 432 4Q437 6 442 10Q446 13 450 17Q454 21 457 26Q460 30 462 35Q465 40 466 46Q467 51 467 57ZM177 607Q173 603 170 598Q167 594 164 589Q162 584 161 578Q160 573 160 567Q160 561 161 556Q162 550 164 545Q167 540 170 536Q173 531 177 527Q181 523 186 520Q190 517 195 514Q200 512 206 511Q211 510 216 510Q222 510 228 511Q233 512 238 514Q244 517 248 520Q253 523 257 527L342 612Q346 616 349 620Q352 625 354 630Q356 635 358 640Q359 646 359 652Q359 658 358 664Q356 669 354 674Q352 679 349 684Q346 688 342 692Q338 696 334 699Q329 702 324 704Q318 707 312 708Q307 709 302 709Q296 709 290 708Q285 707 280 704Q275 702 270 699Q266 696 262 692Z",518],\u00E7:["M357 338Q360 333 364 330Q369 326 374 324Q379 321 384 320Q390 318 396 318Q401 317 406 318Q412 318 418 320Q423 321 428 324Q432 326 436 330Q441 333 444 338Q448 342 450 347Q453 352 455 357Q457 362 458 368Q458 374 458 380Q457 385 456 390Q454 395 451 400Q448 405 445 410Q410 452 361 476Q310 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 77 73Q132 18 205 4V-5Q205 -11 206 -16Q207 -22 209 -27Q211 -31 213 -35Q212 -35 211 -36Q205 -37 200 -40Q195 -43 191 -46Q187 -50 184 -54Q180 -58 177 -63Q174 -68 172 -74Q171 -79 170 -84Q170 -90 170 -96Q171 -101 172 -106Q174 -112 176 -117Q179 -122 182 -126Q186 -130 190 -134Q195 -137 200 -140Q205 -143 210 -144Q263 -161 306 -152Q372 -138 386 -81Q400 -25 364 14Q360 18 356 22Q358 23 361 24Q410 48 445 90Q448 95 451 100Q454 105 456 110Q457 115 458 120Q458 126 458 132Q457 138 455 143Q453 148 450 153Q448 158 444 162Q441 167 436 170Q432 174 428 176Q423 179 418 180Q412 182 406 182Q401 183 396 182Q390 182 384 180Q379 179 374 176Q369 174 364 170Q360 167 357 162Q317 113 254 113Q196 113 156 152Q117 192 117 250Q117 308 156 348Q196 387 254 387Q317 387 357 338Z",458],"&":["M541 290Q542 296 542 302Q541 307 540 312Q538 318 536 322Q533 327 530 332Q526 336 522 340Q517 343 512 346Q508 349 502 350Q497 352 492 352Q486 353 480 352Q475 352 470 350Q464 349 459 346Q454 344 450 340Q445 337 442 333Q438 329 436 324Q433 319 431 314Q429 308 429 303Q423 251 403 212Q368 248 327 288Q304 311 285 330Q308 344 321 357Q379 408 379 482Q379 556 336 604Q290 655 218 655Q146 655 99 607Q53 560 53 490Q53 430 105 360Q84 346 70 335Q11 281 11 204Q11 113 79 55Q144 0 245 0Q335 0 404 46Q416 32 426 20Q430 16 434 12Q439 9 444 6Q449 4 454 2Q459 1 464 0Q470 0 476 0Q482 1 487 2Q492 4 497 7Q502 10 506 14Q511 17 514 22Q517 26 520 31Q523 36 524 41Q526 46 526 52Q527 58 526 64Q525 69 524 74Q522 79 520 84Q517 89 513 93Q500 109 484 127Q531 195 541 290ZM324 131Q289 113 245 113Q186 113 153 142Q124 165 124 204Q124 231 146 250Q157 260 181 274Q209 244 248 207Q289 166 324 131ZM205 415Q167 463 167 490Q167 541 218 541Q266 541 266 482Q266 459 246 441Q234 431 205 415Z",542],"+":["M116 345Q110 345 104 344Q99 343 94 341Q89 339 84 336Q79 333 75 329Q71 325 68 320Q65 316 63 310Q61 305 60 300Q59 294 59 288Q59 283 60 278Q61 272 63 267Q65 262 68 257Q71 252 75 248Q79 245 84 242Q89 238 94 236Q99 234 104 233Q110 232 116 232H206V142Q206 136 207 130Q208 125 210 120Q212 115 215 110Q218 106 222 102Q226 98 231 94Q236 91 241 89Q246 87 252 86Q257 85 262 85Q268 85 274 86Q279 87 284 89Q289 91 294 94Q299 98 302 102Q306 106 310 110Q313 115 315 120Q317 125 318 130Q319 136 319 142V232H409Q415 232 420 233Q426 234 431 236Q436 238 440 242Q445 245 449 248Q453 252 456 257Q460 262 462 267Q464 272 465 278Q466 283 466 288Q466 294 465 300Q464 305 462 310Q460 316 456 320Q453 325 449 329Q445 333 440 336Q436 339 431 341Q426 343 420 344Q415 345 409 345H319V436Q319 441 318 446Q317 452 315 457Q313 462 310 467Q306 472 302 476Q299 480 294 483Q289 486 284 488Q279 490 274 491Q268 492 262 492Q257 492 252 491Q246 490 241 488Q236 486 231 483Q226 480 222 476Q218 472 215 467Q212 462 210 457Q208 452 207 446Q206 441 206 436V345Z",525],"!":["M181 598Q181 603 180 608Q179 614 177 620Q175 625 172 630Q169 634 165 638Q161 642 156 645Q151 648 146 650Q141 652 136 654Q130 655 124 655Q119 655 114 654Q108 652 103 650Q98 648 93 645Q88 642 84 638Q81 634 78 630Q74 625 72 620Q70 614 69 608Q68 603 68 598V235Q68 229 69 224Q70 218 72 213Q74 208 78 203Q81 198 84 194Q88 190 93 187Q98 184 103 182Q108 180 114 179Q119 178 124 178Q130 178 136 179Q141 180 146 182Q151 184 156 187Q161 190 165 194Q169 198 172 203Q175 208 177 213Q179 218 180 224Q181 229 181 235ZM190 66Q190 93 171 112Q152 132 125 132Q97 132 78 112Q59 93 59 66Q59 39 78 20Q97 0 125 0Q152 0 171 20Q190 39 190 66Z",249],".":["M190 66Q190 93 171 112Q152 132 125 132Q97 132 78 112Q59 93 59 66Q59 39 78 20Q97 0 125 0Q152 0 171 20Q190 39 190 66Z",249],"\u2665":["M310 640C270 720 40 700 40 470C40 260 250 110 310 20C370 110 580 260 580 470C580 700 350 720 310 640Z",620]}};var yn="#FBF8F2",et="#FFFFFF",Rp="#8A4F2B",Xr="#EEF2F6",vt=(i,e=-.82,t=1.12,n)=>["buque",i,e,0,t,"",n],St=(i,e=-.6,t=.68,n)=>["doces",i,e,0,t,"",n],Zt=(i,e,t=1,n)=>["arranjo",i,e,0,t,"",n],fn=(i,e,t=0,n)=>["bandeja",i,e,8,t||.9,"",n],dn=(i,e,t,n)=>["cilindro",i,e,0,t,"",n],uo=(i,e,t,n,s)=>["urso",i,e,t,n,"",s],qr=(i,e,t,n,s)=>["numero",i,e,t,n,s],Jt=(i,e,t=1)=>["samambaia",i,e,0,t],Nn=(i,e,t=.85,n)=>["chao",i,e,0,t,"",n],ui=i=>[["cortina",-.02,-1.68,0,1.22,"",i]],Qi=i=>[["pendentes",-.78,-1.05,0,1,"",i],["pendentes",.82,-1.05,0,.98,"",i]],Cs=(i=.7,e=1.2,t=0)=>["tapete",t,i,0,e,"","#F4EDE0"],Je=(i,e,...t)=>[i(-e,...t),i(e,...t)],Pt=(i,e,t=1.08,n)=>["bolo",i,e,0,t,"",n],Fu=[et,yn,et,et,"#F1EBD8"],Iu=["#B5201A","#8E1A1A","#C9423A"],Bc=["#8FB4DA","#F4EFDC","#5B8FC4"],Jg=["#B9A4D0","#F3EEF6","#F1C5A8","#8A6A3E"],Pp=["#D9327C","#F6B6CF","#F6B6CF"],ns=[et,"#F1EBD8"],fo=["#C39BDA","#E3C6EE"],Qt=(i,e,t,n,s,r,a,o)=>({id:i,real:1,n:e,t,ig:"p/"+n,pal:s,amb:r,gc:a,l:o}),cn="casamento",Zr="15 anos",Yr="infantil",Du="empresa",Ip="adulto",Dp=[Qt("c-royal","azul royal com vime",cn,"DIjYa3mu7wq",15,"sala",{painel:"#F7F1E6",flor:"#2E62B8"},[...ui(),...Qi(ns),["madeira",0,-.75,0,1.05],Pt(.12,-.78),vt(-.72),vt(.92),St(-.32),St(.55),["vime",-1.6,-.15,0,1.1],vt(-1.6,-.2,.95),["vime",-1.95,.55,0,.95],fn(-1.95,.55),["malas",-.05,-.15,0,.7],Zt(-.05,-.15,.7,"#9CC8E0"),Jt(-.75,-.1,.85),Jt(.6,-.05,.85),["estante",1.75,-.55,-8,.62],["malas",1.75,.3,-12,.85],["croche",1,.85,0,.8]]),Qt("c-lilas","lil\xE1s com folhagem pendurada",cn,"DJSbd8_OLIH",1,"noite",{painel:"#EADFCB"},[...ui(),...Qi(fo),["ripadona",0,-.65,0,1.08],Pt(0,-.68,1.15,["#EAF0F6","#DCE6F1"]),...Je(vt,.8,-.75,1.15,Jg),Zt(-.38,-.72,.85),Zt(.4,-.72,.85),...Je(St,.74,-.42),["ripada",1.75,-.2,0,1.05,"","#8F5230"],Zt(1.75,-.25,1.25),["ripada",-1.8,-.3,0,1,"","#8F5230"],fn(-1.8,-.3),["malas",.75,.15,0,.7]]),Qt("c-janelas","entrada com janelas no gramado",cn,"DZm9g39jqUk",12,"gramado",{flor:et},[["janelas",0,-.35,0,1.12,"",[et,et,"#F7F0E0"]],...[-1.05,-1.7].flatMap(i=>[["cadeiras",-1.8,i],["cadeiras",1.8,i],...Je(Zt,.62,i,.8)])]),Qt("c-luz","branco com parede de madeira",cn,"DGP99Gwufks",12,"madeira.2",{painel:yn,flor:et},[["varal",0,-1.75],...Qi(ns),["madeira",-1.05,-.85],["madeira",1.05,-.85],...[.95,1.85].flatMap(i=>Je(vt,i,-.88,1.08,[null,null,null,"#EDE6D8"])),...Je(St,1.35,-.7),["carretel",0,-.2,0,1.12],["fileira",0,-.12,0,.5],Pt(0,-.22,1.1),...Je(Jt,.95,.05),["vime",-1.7,.15],["velas",-1.7,.15],["malas",1.75,.2,-8,.9],["croche",0,.8,0,.95]]),Qt("c-terracota","terracota, palha e trigo",cn,"DJ3KnVGunwi",4,"sala",{painel:"#FBF6EC",flor:"#D9703E"},[...ui(),...Qi(ns),["madeira",.1,-.8,0,1.05],Pt(.28,-.82),vt(-.5,-.88),vt(.92,-.88),St(-.15),["pedestal",-1.65,-.2,0,1.05],vt(-1.65,-.28),fn(-1.6,-.02,.8),["carretel",-.35,-.05,0,.72],St(-.35,-.05,.5),Jt(.35,.05),["bancada",1.05,-.05,0,.42,"",["#CBD5B8","#E4EAD8",Rp]],["vime",1.75,.25,0,.95],Nn(1.75,.72,.75),["pampas",2.15,-.75],Cs(.7,.85,-.6)]),Qt("c-rio","altar no deck do rio",cn,"DUk_-b0jhV6",12,"deck",{flor:et},[["arcoflor",0,-1.1,0,1.08],["madeira",0,-.95,0,.5,"","#4A2C1E"],Zt(0,-.95,1.05),["croche",0,-.05,0,1.05],["love",-1.7,.35,18,.95],Jt(-1.5,-.95,1.05),Jt(1.45,-.95,.95),Nn(1.75,-.3,.8)]),Qt("c-gerbera","tr\xEAs mesinhas e g\xE9rbera",cn,"DJusjvoulLN",4,"jardim",{painel:et,flor:"#E2562E"},[["pergolado",0,-1.25,0,.95,"",["#E2562E","#F2A24C",et,et,"#6B4227"]],["pendentes",0,-.95,0,.95,"",["#E2562E","#F2A24C"]],["ripada",0,-.55,0,1.3,"","#9A4A26"],Pt(.1,-.55,.9,[yn,yn,"#D4281C","#D4281C","#E2562E"]),["ripada",-.98,-.3,0,1.12,"","#9A4A26"],vt(-1.05,-.38,1.05),fn(-.88,-.15,.8),["ripada",.98,-.25,0,.95,"","#9A4A26"],Zt(.98,-.25,1.1),["malas",.55,.35,-6,.85],Zt(.55,.35,.95),Nn(-1.55,.3,.75),["croche",-.6,.75,0,.85]]),Qt("c-ripa","branco e verde na madeira",cn,"DZc7XxwjkGx",12,"madeira",{painel:yn,flor:et},[...Je(i=>["cortina",i,-1.75,0,.95],1.75),...Qi(ns),["ripadona",0,-.65,0,1.05,"","#A8622F"],Pt(0,-.68,1.05,Fu),...Je(vt,.74,-.75,1.3,[et,et,"#E9E3B4",Xr]),St(-.35,-.42),fn(.4,-.42),["ripada",-1.65,-.15,0,1,"","#A8622F"],Zt(-1.65,-.15,.9),Nn(0,.1,.75),["pampas",1.6,-.2,0,.85,"",["#B9C27A","#4A2C1E"]],Cs(.55,.95)]),Qt("c-sitio","cilindros de madeira \xE0 noite",cn,"Dd2CyJ3GaYB",12,"jardim.2",{flor:et},[["cupulas",-.55,-.85],["cupulas",1.35,-.9,0,.98],["tronco",0,-.5,0,1.12],Pt(0,-.5,1.2,Fu),...Je(i=>["bancada",i,-.85,0,.88,"",["#D9B480","#C79E68","#D9B480"]],1.45),...Je(i=>["fileira",i,-.92,0,1.05],1.42),["tronco",-.82,.05,0,.75],St(-.82,.05,.6),["tronco",.85,-.02,0,.9],St(.85,-.02),...Je(Nn,1.6,.05,1.1),["velas",-.25,.25,0,1.3],["velas",.3,.25,60,1.3]]),Qt("c-lavanda","fileira de lavanda",cn,"DR-VBlBj3m0",1,"sala",{painel:"#F4ECDC"},[["cortina",-.8,-1.65,0,1.15],["cortina",1.6,-1.68,0,1.12],["pendentes",-.2,-1.05,0,1.02,"",fo],["pendentes",1.6,-1.05,0,1,"",fo],["espelhada",.15,-.75],["espelhada",1.95,-.75],["fileira",.1,-.85,0,1.18],["fileira",1.75,-.85,0,1.18],fn(-.3,-.55),fn(.55,-.55),fn(1.4,-.55),["carretel",-1.55,-.3,0,1.15],Pt(-1.55,-.32,1.12),Nn(-1.4,.15,.75),["vime",-.45,.05,0,.8],Zt(-.45,.05,.7),Jt(.3,.05,.9),["vime",1,.1],St(1,.1),Jt(1.75,.05,.95),["croche",-.1,.95]]),Qt("c-coracao","mesinhas de vime",cn,"DCSeRBsO8CC",14,"cortinas",{flor:et,painel:"#F6DCCB"},[...Je(i=>["redondo",i,-1.4,0,.98,"",["#F6DCCB","#F6DCCB"]],.62),["pendentes",0,-1.1,0,.8,"",ns],["carretel",-.1,-.35,0,1.25],Pt(-.1,-.35,1.1,[et,"#F3E3C0"]),["carretel",.95,-.4,0,1.12],vt(.95,-.4,1.2,[et,"#F2D9C4",et,Xr]),["carretel",.5,.3,0,.72],Zt(.5,.3,.85),["acrilico",-1.35,-.45,0,.95,"","#2B2A2C"],Zt(-1.35,-.45),["acrilico",-.98,.1,0,.72,"","#2B2A2C"],fn(-.98,.1,.8),Jt(-1.85,.1,.75),["croche",-1.35,.85,0,.7,"","#D9B878"]]),Qt("c-laranja","bolo na mesa redonda",cn,"C3T0pYTNsWu",4,"noite",{painel:"#F7F1E6",flor:"#EE8A3C"},[...ui(),...Qi(ns),...Je(i=>["madeira",i,-.85,0,.85],1.4),...Je(vt,1.08,-.9),...Je(vt,1.85,-.9,1.05),...Je(St,1.45,-.72),["pedestal",0,-.3,0,1.12],["fileira",0,-.18,0,.62],Pt(0,-.32,1.12),...Je(Jt,1.45,0),...Je(Nn,.77,.05,.65),["lanterna",0,.45,0,.85],Cs()]),Qt("c-verde","balc\xE3o verde escuro",cn,"DCzbcggvapc",12,"sala",{painel:"#FBF6EC",flor:et},[...ui(),...Qi([et,"#F6DDE2"]),["bancada",0,-.7,0,.95,"",["#1F5A34","#2C6B42","#6B3B22"]],Pt(0,-.72,1.15,[et,yn]),...Je(St,.55,-.6,.75),...Je(Nn,.35,-.05,.9),...Je(i=>["ripada",i,-.65],1.5),...Je(vt,1.5,-.7,1.2,[null,null,null,Xr]),["carretel",-1.75,.1,0,.8],Zt(-1.75,.1,.85),["ripada",1.2,0,0,.95],fn(1.2,0)]),Qt("c-vermelha","vermelho cl\xE1ssico",cn,"C3iW4eFOkfO",13,"noite",{painel:"#F7F1E6",flor:"#B5201A"},[...ui(),...Qi(ns),["madeira",0,-.75,0,1.1,"","#5F2F1C"],...Je(vt,.75,-.8,1.2,Iu),Pt(0,-.78),...Je(St,.39,-.55,.7,"#C2281F"),...Je(i=>["ripada",i,-.5,0,1.05,"","#4A2C1E"],1.72),...Je(vt,1.72,-.58,1.15,Iu),Nn(-1.5,.35,.9),["malas",.35,.1,0,.8],["lanterna",.95,.15,0,.8],Cs(.7,1.3)]),Qt("c-porta","janelas com flor laranja",cn,"DBGXyD6ug_B",4,"gramado.1",{flor:"#EE8A2F"},[["janelas",0,-.35,0,1.12,"",["#EE8A2F","#F6C945",et]],["argola",0,-1.85,0,.72,"",["#C2532E","#EE8A2F","#A8703A","#B07A3A"]],...Je(i=>["cadeiras",i,-1.15],1.8),...Je(Nn,2.05,.25,.7)]),Qt("q-gemeas","mesas espelhadas e LED",Zr,"DKJFpqYMx2D",13,"noite",{painel:"#24262E",flor:"#F0A184",mesa:"#E9A9A0"},[...Je(i=>["chuva",i,-1.7,0,1.05],1.55),...Je(i=>["espelhada",i,-.75,0,1.02],1.55),...[[.9,1.25],[1.5,1.1],[2.1,.95]].flatMap(([i,e])=>Je(vt,i,-.8,e,[null,null,null,Xr])),...Je(fn,1.2,-.55),...Je(fn,1.8,-.55),["cilindros",0,-.4,0,.88],Pt(0,-.4,1.12,[yn,"#E9A9A0","#E2562E","#F0A184","#E2562E"]),St(.66,-.26,.45),["neon",.1,.32,0,1,"15"]]),Qt("q-azul","azul de princesa",Zr,"C944TDuu5An",5,"noite",{painel:"#4F8FCB",flor:"#3E78C9"},[["escada",0,-.4,0,1.35,"","#1F3F86"],["chuva",-1.1,-1.7,0,1.08],["chuva",1.6,-1.72,0,1.08],...Je(i=>["espelhada",i,-.85],1.35),...Je(vt,.95,-.9,1.15),...Je(St,1.6,-.75,.85),["velas",-.65,-.7],["acrilico",0,-.3,0,.9],Pt(0,-.3,1.3,["#7FB6C9","#A9D3DE","#CAA869",et,"#CAA869"]),Nn(-.05,.2,.8),["neon",1,.25,-8,1.1,"15"]]),Qt("q-bela","vermelho, dourado e rosas",Zr,"DCC6MMHvCUO",13,"noite",{painel:"#EFE2CC",flor:"#B5201A"},[["escada",0,-.4,0,1.35,"","#A3161A"],["chuva",-.75,-1.7,0,1.08],["chuva",1.4,-1.72,0,1.08],...Je(i=>["espelhada",i,-.95,0,1,"","#D8B66A"],1.02),...[-1.4,-.5,1.45].map(i=>vt(i,-1,1.15,Iu)),...Je(St,.95,-.8,.75),["acrilico",.35,-.15,0,.85],Pt(.35,-.15,1.2,[et,yn,"#A3161A","#B5201A","#C9423A"]),["carretel",-1.65,-.2,0,.95],fn(-1.65,-.2),["neon",1.05,.25,-10,1,"15"],Nn(.45,.32,.75)]),Qt("q-jardim","jardim com flor rosada",Zr,"DIJgTlNuogo",14,"noite",{painel:"#F3DDDA",flor:"#F09A8C"},[...ui(),...Qi([et,"#F6DDE2"]),...Je(i=>["madeira",i,-.85,0,.85],1.5),...Je(vt,1.1,-.9,1.1),...Je(vt,1.92,-.9,1.05),...Je(St,1.5,-.72),["pedestal",-.1,-.25,0,1.15],["fileira",-.1,-.1,0,.65],Pt(-.1,-.3,1.2),["neon",.95,.1,-8,.95,"15"],Jt(-1.25,-.05,.95),Jt(1.75,0,.9),["lanterna",-.1,.55,0,.8],Cs(.6)]),Qt("q-borboleta","azul e prata com bal\xF5es",Zr,"CowLEDQM8kj",5,"sala",{painel:"#EDF3FA",balao:"#2E62D8",mesa:"#2E62D8"},[...ui("#EFF3F8"),["portal",-1.15,-1.4,0,.95,"","#1F3C96"],["redondo",-.1,-1.35,0,1.08,"",["#F3F7FC","#C9CBD0"]],["portal",1.15,-1.4,0,.85,"","#7FB2D8"],["coluna",-1.6,-1.15,0,.95,"",["#2E62D8","#A9D0F4","#2E62D8"]],["cacho",-.75,-1.1,0,.9,"",["#C9CDD4","#DDE0E6","#C9CDD4"]],["coluna",1.75,-1.1,0,.85,"",["#C9CDD4","#A9D0F4","#2E62D8"]],["comoda",-.05,-.5,0,1.15,"",["#DDE7DC","#CAA869"]],Pt(-.05,-.5,.8,["#2E4FB0","#4C7BD9","#7FB2F0",et,"#A9D0F4"]),...Je(fn,.42,-.4,.7),dn(-1.15,-.1,.95,"#2A6FD6"),vt(-1.15,-.15,.95,[et,et,"#CFE2F5","#24375A"]),dn(1.1,-.35,1.1,"#1F3C96"),vt(1.15,-.4,1.15,[et,"#5B8FD8",et,"#24375A"]),dn(.85,.2,.75,"#DCEAF6"),St(.85,.2,.5),qr(-1.6,.45,12,.7,"15"),Cs(.55,1)]),Qt("q-tropical","flores coloridas e vime",Zr,"DCeaOWbODqK",3,"sala",{painel:"#F7F1E6",flor:"#E03C5A"},[...ui(),["cupulas",-.7,-1,0,.98],["cupulas",.95,-1,0,.98],["madeira",0,-.75,0,1.05],...Je(vt,.75,-.8,1.12,["#E03C5A","#F28A3C","#F6C945",Xr]),Pt(0,-.78,.95),...Je(St,.39,-.55),["estante",-.95,.05,0,.55,"",["#C98F4E","#F28A3C",yn]],["neon",-.05,.2,0,.95,"15"],["carretel",1.55,-.15],Zt(1.55,-.15,1.1,["#E03C5A","#F28A3C","#F6C945"]),["pampas",2,-.8,0,.95],["pedestal",-1.8,-.3],St(-1.8,-.3,.8),["croche",-.5,.95,0,.85]]),Qt("k-mar","fundo do mar",Yr,"C9Z4b7IumC5",18,"sala",{balao:"#B58BB8",painel:"#B9A6E0"},[["portal",-1.1,-1.35,0,1,"","#F1ECEA"],["portal",0,-1.4,0,1.02,"","#A898D8"],["arco",1.15,-1.35,0,.68,"",yn],["coluna",-1.75,-1.15,0,.95,"",["#E9B9D4","#B58BB8","#F3D3E2"]],["cacho",.5,-1.15,0,.85,"",["#B58BB8","#C9A4CC","#B58BB8"]],["coluna",1.6,-1.05,0,.85,"",["#6DB24A","#E9B9D4","#8FC46C"]],["palco",0,.05,0,1.05,"","#F0B9CC"],["acrilico",0,-.05,0,.85],Pt(0,-.05,1.02,["#A9DCD6","#F3C1D8","#F3C1D8","#A9DCD6","#B9A6E0"]),dn(-1.2,-.4,1.05,"#A8A2C4"),Zt(-1.2,-.4,1.1,["#F2A66C","#F6C945","#8FD0CF"]),["acrilico",1,-.45,0,.95],Zt(1,-.45,1.1,["#F2A66C","#F6C945","#8FD0CF"]),dn(1.6,.02,.85,"#F3D3E2"),St(1.6,.02,.55),["neon",-1.35,.35,12,.9,"2"],uo(1.05,.42,-15,.65,["#A9DCD6","#F3C1D8"])]),Qt("k-margarida","margaridas e arco-\xEDris",Yr,"C60mQ4wu6zB",2,"cortinas",{painel:"#F0C4BE",balao:"#F6C9C6"},[["portal",-1.65,-1.4,0,.9,"","#F2D2BC"],["portal",-.75,-1.45,0,1,"","#E8AFA8"],["portal",1.3,-1.4,0,.82,"","#EDBDB9"],["arcoiris",.3,-1.35,0,.78,"",["#EFB2B0","#FBF1E6","#D9A84E","#F6D5CF",et]],...[[-2.15,.95],[1.95,.9]].map(([i,e])=>["coluna",i,-1.1,0,e,"",["#F8D3D0","#FBEBC4","#F3BFA8"]]),["cacho",-.35,-1.15,0,.7,"",["#F8D3D0","#FBEBC4","#F3BFA8"]],["margaridas",-1.75,-.9,0,.7,"",[et,"#F7C531"]],["margaridas",1.7,-.85,0,.65,"",[et,"#F7C531"]],dn(-1.35,-.3,1.12,"#F6E7A8"),Zt(-1.35,-.3,1,[et,et,"#F7C531"]),dn(-.72,.02,.85,"#E9C6DA"),St(-.72,.02,.5),["palco",.1,.1],["acrilico",.1,-.05,0,.82],Pt(.1,-.05,.95,[yn,"#EFB2B0",et,et,"#F7C531"]),dn(1.2,-.3,1.12,"#F3C9D4"),Zt(1.2,-.3,1,[et,et,"#F7C531"]),["pampas",.78,-.95,0,.75],qr(1.45,.5,-10,.65,"2"),["croche",-1.55,.85,0,.75]]),Qt("k-circo","circo candy",Yr,"CrjCCzYO9Ik",18,"sala",{painel:"#F6E4EC"},[...ui("#E3C9A4"),["xadrez",0,.15,0,1,"",["#FBF3C8","#F2AFC4"]],["portal",-1.3,-1.5,0,1,"","#8FB6D0"],["redondo",-.2,-1.35,0,1.08,"",["#F8EDF2","#F2AFC4"]],["portal",1.05,-1.45,0,1,"","#A6D3E8"],["portal",1.75,-1.4,0,.85,"","#A79CCB"],["baloes",-.55,-1.15,0,.88,"",["#F29BB2","#A98BD0","#A9E0C4","#F6E39A"]],["cacho",1.55,-1.1,0,.9,"",["#A98BD0","#F6E39A","#8FC8EA"]],["comoda",0,-.45,0,1.18,"",["#F2A7A9","#CAA869"]],Pt(-.2,-.45,.95,["#F6C6CE","#A9E0D4","#F6E39A","#A98BD0","#F29BB2"]),St(.35,-.4,.55),dn(-.95,-.1,.95,"#DCD0EE"),vt(-.95,-.15,.85,["#F28A5C","#F6C945","#F2A7A9","#F3C1C4"]),dn(.98,-.15,1.12,"#D9CDEF"),St(.98,-.15,.55),dn(1.6,.12,.75,"#A9E0C4"),dn(-1.6,.05,.75,"#E6D3EE"),uo(-1.6,.05,15,.6),uo(.45,.25,-15,.7),["neon",1.75,-1.25,0,.8,"1",null,1.1]]),Qt("k-safari","saf\xE1ri aquarela",Yr,"CloEELxO2h8",10,"sala",{painel:"#F4F1EA"},[["tapete",0,.1,0,1.6,"",["#5E8A45","#4F7A3A"]],["portal",-1.05,-1.45,0,1,"","#D9A98A"],["redondo",0,-1.35,0,1.08,"",["#F6F3EC","#D9C4A2"]],["portal",1.15,-1.45,0,.9,"","#C99678"],["coluna",-1.7,-1.05,0,1,"",["#9DAA62","#F4C9A8","#A9DCC6"]],["cacho",-1.25,-.95,0,.8,"",["#A9DCC6","#8A6250","#A9DCC6"]],["coluna",1.75,-1.05,0,1,"",["#F4C9A8","#9DAA62","#8A6250"]],["madeira",.15,-.55,0,.62,"","#B98352"],Pt(0,-.55,.9,[yn,"#A9DCC6","#6E9A4C","#F2A66C","#6E9A4C"]),uo(.5,-.5,-20,.5,["#A9642F","#D9A24C"]),dn(-.95,-.4,1.15,"#C6E3D8"),Zt(-.95,-.4,1.05,["#F2A66C","#F6D9A8","#E58A3C"]),dn(-.5,-.05,.82,"#C6E3D8"),St(-.5,-.05,.55,"#6E9A4C"),Jt(.15,.2,1.1),uo(-1.3,.35,25,1.25,["#C9793C","#E9B87A"]),["acrilico",1,.05,0,.72,"",et],St(1,.05,.6,"#A9DCC6"),Jt(1.75,.2,.8)]),Qt("k-rei","azul e dourado de rei",Yr,"CloAAH3uDAV",15,"sala",{painel:"#2B3F86",balao:"#2B62B8",mesa:"#4B5FB0"},[["chuva",0,-1.8,0,1.15,"",["#24304E",et]],["redondo",1.05,-1.3,0,1,"",["#3B4FA0","#CAA869"]],["portal",-.45,-1.5,0,.95,"","#4B5FB0"],["redondo",-.45,-1.38,0,.72,"",["#EEE9E0","#CAA869"]],["baloes",-.35,-1.12,0,.95,"",["#2B62B8","#3E7CD0","#CAA869","#CAA869"]],["cacho",2,-1.05,0,.85,"",["#2B62B8","#CAA869","#2B62B8"]],["madeira",-.5,-.65,0,.6,"","#9A6A3C"],...[-.92,-.08].map(i=>vt(i,-.7,.85,["#5E8A45","#6E9A4C","#5E8A45","#EDE6D8"])),Pt(-.5,-.65,.8,[yn,"#4B78C9","#CAA869","#CAA869",et]),dn(.55,-.2,.9,"#4B5FB0"),St(.55,-.2,.55,"#CAA869"),dn(1.3,-.15,1.12,"#5066BC"),St(1.3,-.15,.65,"#CAA869"),["escadinha",-1.85,-.75,14,.95],["tapete",0,.4,0,1.3,"","#D8CDB8"],qr(-1.15,.35,12,.75,"1")]),Qt("k-doce","festa de doces",Yr,"C9aBiCsJQD1",17,"madeira",{painel:"#8FD8E4"},[["redondo",-.65,-1.3,0,1,"",["#7FD6E2","#F7A8C4"]],["redondo",.8,-1.35,0,1,"",["#F7E36A","#F0609C"]],["cacho",-1.25,-1.05,0,.9,"",["#F9C1D9","#FBEEA0","#F9C1D9"]],["coluna",1.75,-1,0,1,"",["#A9E5C6","#3E9BDC","#A77BE0"]],["cacho",1.2,-.95,0,.85,"",["#A77BE0","#FBEEA0","#F9C1D9"]],dn(0,-.2,1.15,"#F2C27A"),Pt(0,-.2,.85,["#F9A8C8","#BFF0D8","#F7E36A","#8FD8E4","#F0609C"]),["cilpoa",-.95,-.1,0,.95,"",["#F58AB4",et]],St(-.95,-.1,.6),["cilpoa",1.15,-.05,0,.9,"",["#F9A8C8","#FBEEA0"]],St(1.15,-.05,.55),...Je(i=>["acrilico",i,-.42,0,.95],.56),...Je(St,.56,-.42,.6),dn(-1.45,-.55,.9,"#A9E5C6"),vt(-1.45,-.6,.85,["#F7E36A","#8FD8E4",et,"#A9E5C6"]),["escadinha",-2.05,-.7,14,.9],qr(.55,.4,-8,.7,"7"),["presente",-.45,.4,12,.8]]),Qt("e-lounge","lounge de madeira",Du,"Dd30npwoGBd",9,"cortinas",{flor:"#F6C945"},[["banco",0,-1,0,1.1,"",["#B0692F","#C9241E","#F4F1EA"]],["banco",-1.55,-.05,62,1,"",["#B0692F","#C9241E","#F4F1EA"]],["banco",1.55,-.05,-62,1,"",["#B0692F","#F4F1EA","#C9241E"]],["madeira",0,.15,0,.48,"","#A05A2A"],Zt(0,.15,1.1,["#F6C945",et,"#CFE0D4"]),["bancada",0,-1.85,0,1.15,"",["#F4F4F2","#E3E3E0",Rp]],...Je(Jt,1.9,-1.35,1.4),["varal",0,-1.2],Cs(.15,1)]),Qt("e-salao","sal\xE3o vermelho e azul",Du,"Dd30npwoGBd",19,"sala",{cadeira:et},[["parede",0,-2,0,1.15,"",["#24375A","#C9241E"]],["baloes",-.1,-1.75,0,1.1,"",["#D3281F",et,"#D3281F",et]],...[[-1.75,-.05,"#C9241E"],[0,.15,"#24375A"],[1.75,-.05,"#C9241E"],[-1.05,1.5,"#24375A"],[1.05,1.5,"#C9241E"]].map(([i,e,t],n)=>["convidados",i,e,n*17,.82,"",[t,"#F6C945",et,"#C9241E",et]])]),Qt("e-jantar","mesas claras com flor tropical",Du,"Dd30npwoGBd",16,"noite",{cadeira:et,mesa:"#D9DCE4"},[["bancada",0,-1.65,0,1.15,"",["#B3161B","#C9241E","#8E1418"]],vt(0,-1.65,1.45,["#D3281F","#F6A12F","#F6C945",Xr]),...Je(fn,.65,-1.55,1.2),...[[-1.55,.1],[1.55,.1],[0,1.35]].map(([i,e],t)=>["convidados",i,e,t*20,.95,"",[null,"#D3281F","#F6A12F","#F6C945",et]]),...Je(Jt,2.35,-1.3,1.4),["varal",0,-.6]]),Qt("a-rosa","70 anos em rosa antigo",Ip,"CjIfe0AuCCP",2,"sala",{painel:"#D9A0A2",flor:"#E9A9A6"},[["parede",0,-1.5,0,1.05],["pendentes",-.1,-.9,0,.95,"",["#E9A9A6","#F6DDD6"]],["madeira",0,-.6,0,1.05,"","#7A3A24"],Pt(-.05,-.6,.85,["#FBF4EA","#EBC9A8","#E0607E","#E9A9A6","#E0607E"]),vt(-.75,-.65,1.05,["#E9A9A6","#F6DDD6","#F0C08C","#C98B6E"]),vt(.9,-.6,1.1,["#E9A9A6","#F6DDD6","#E07A6C","#C98B6E"]),...Je(St,.42,-.4,.75,"#E0408A"),["malas",0,.05,0,.75,"",yn],Jt(0,.05,.8),["acrilico",1.75,-.45,0,.9],Zt(1.75,-.45,1.1),qr(-1.55,.1,12,.75,"70"),Cs(.55,.95)]),Qt("a-ouro","bodas de ouro",Ip,"CWqwgEBPRqB",7,"noite",{painel:"#E9D9BC",flor:"#E3A48E"},[["chuva",-.02,-1.65,0,1.2,"",["#D9C4B4",et]],["bancada",0,-.7,0,1.12,"",["#CDBB98","#D6C6A6","#D8C9AA"]],Pt(0,-.7,.95,["#FBF4EA","#D9A07E","#F6EBDD","#F6EBDD","#CAA869"]),...Je(vt,.85,-.75,1.2,["#E3A48E","#F2D5C4","#D98070"]),...Je(St,.41,-.52,.85),qr(1.65,.05,-14,.85,"50"),Nn(-.6,0,.8),Jt(-1.7,-.4,1.2),Jt(.55,.05,.85),["velas",-1.25,.1,0,1.2],["malas",-1.75,.3,10,.75,"",yn]])],Fp=[Qt("f-lavanda","lavanda e cilindros de madeira",cn,"DcQizyIkYb6",1,"jardim.2",{},[["cupulas",-.55,-.85,0,1,"",fo],["cupulas",1.35,-.9,0,.98,"",fo],["tronco",-.35,-.4,0,1.15],Pt(-.35,-.4,1.2,Fu),["bancada",1.15,-.75,0,.92,"",["#C79A5E","#B58850","#D3A768"]],["fileira",1.15,-.85,0,1.15],fn(.75,-.55),fn(1.5,-.55),["tronco",-1.3,-.35,0,.85],Zt(-1.3,-.35,1.45),Nn(-1.65,.2,1.05),["tronco",.42,.05,0,.68],fn(.42,.05),["velas",-.75,.35,0,1.4],["velas",.05,.35,40,1.3]]),Qt("f-pink","rosa pink na mesa ripada",cn,"DdCMIAZoInV",3,"sala",{painel:"#F6EDDC",flor:"#D9327C"},[...ui(),...Qi(ns),["ripadona",0,-.7,0,1.08],Pt(0,-.72,1.25,[et,yn,"#F08AB4","#F6B6CF","#F08AB4"]),["fileira",0,-.45,0,.42,"",["#F6B6CF",et,"#D9327C"]],...Je(vt,.82,-.78,1.12,Pp),...Je(St,.51,-.5,.7,"#F08AB4"),...Je(i=>["ripada",i,-.4,0,1.05,"","#8F5230"],1.72),...Je(vt,1.72,-.45,1.18,Pp),["acrilico",-1.2,.1,0,.7],["velas",-1.2,.1]]),Qt("f-mar","arco branco na praia",cn,"DZc7XxwjkGx",6,"praia.1",{flor:et},[["arcoflor",0,-1.2,0,1.08],["madeira",0,-1.05,0,.5,"","#6B3B22"],Zt(0,-1.05),["croche",0,-.25,0,.95],["passarela",0,1.5,0,1,"","#F1E4CC"],...[.6,1.5].flatMap(i=>Je(e=>["cadeiras",e,i],1.75)),...Je(Jt,1.25,-.95,.95),...Je(Nn,1.7,-.75,.9)]),Qt("f-serenity","azul serenity",cn,"DOQnr71jofO",5,"sala",{painel:"#F7F4EC",flor:"#8FB4DA"},[...ui(),...Qi(ns),["madeira",0,-.75,0,1.05],Pt(.05,-.78,1.1,[et,yn]),vt(-.65,-.82,1.15,Bc),vt(.75,-.82,1.15,Bc),St(-.28,-.58),St(.42,-.58),["vime",-1.6,-.25,0,1.1],vt(-1.6,-.3,.95,Bc),Jt(-.25,.1,1.25),["estante",.72,-.15,0,.5],["vime",1.6,-.2,0,1.25],vt(1.6,-.25,1.05,Bc),["malas",1.35,.4,-8,.9],["croche",.9,.85,0,.85]])];var Lu=new Map,mo=!0,Wu=i=>{mo=i},Oi=(i,e=1.35)=>{if(!mo)return xe("#E4DCCB",{roughness:.35});let t=new Dn({color:i});return t.color.multiplyScalar(e),t},Nu,as=(i,e,t=.9,n=.5)=>{if(!mo)return null;if(!Nu){let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fff"),l.addColorStop(.18,"#ffffff88"),l.addColorStop(.5,"#ffffff1c"),l.addColorStop(1,"#fff0"),o.fillStyle=l,o.fillRect(0,0,64,64),Nu=new yi(a)}let s=new Rt().setFromPoints(i),r=new Hs(s,new vs({map:Nu,color:e,size:t,opacity:n*.5,transparent:!0,blending:Za,depthWrite:!1}));return r.raycast=()=>{},r.renderOrder=5,r.userData.halo=n,r},vn=(i,e,t,n,s=1)=>{if(!mo)return null;let r=new jt;return r.position.set(i,e,t),r.userData.pl={cor:n,f:s},r},xe=(i,e={})=>{let t=i+JSON.stringify(e);return Lu.has(t)||Lu.set(t,new kn({color:i,roughness:.72,...e})),Lu.get(t)},Lp="#8A4F2B",kc="#B98352",rs="#C9A263",Ot="#FBF8F2",Gc="#4F6B3C",Hc="#6F8A55",Oc=()=>xe("#ffffff",{transparent:!0,opacity:.25,roughness:.05,metalness:.1}),Ps=()=>xe(rs,{metalness:.75,roughness:.32}),Rs=i=>xe(i,Xc(i)?{roughness:.4}:{metalness:.75,roughness:.32}),Xe=(...i)=>{let e=new It;return i.flat(9).filter(Boolean).forEach(t=>e.add(t)),e},Kg=new yt,Xc=i=>new Ge(i).getHSL({}).l>.82,Ye=(i,e,t=0,n=0,s=0,r)=>{let a=new ht(i,e);return a.position.set(t,n,s),r&&a.scale.set(...Array.isArray(r)?r:[r,r,r]),a.castShadow=a.receiveShadow=!0,a},dt=(i,e,t,n=0,s=0,r=0,a=i,o=40)=>Ye(new Bn(a,i,e,o),t,n,s+e/2,r),ze=(i,e,t,n,s=0,r=0,a=0)=>Ye(new xn(i,e,t),n,s,r+e/2,a),Gu=7,Ve=()=>(Gu=Gu*16807%2147483647)/2147483647,e5=i=>{Gu=i*7919+13},ti=(i,e)=>"#"+new Ge(i).multiplyScalar(e).getHexString(),Cn=(i,e)=>"#"+new Ge(i).lerp(new Ge("#fff"),e).getHexString(),os=(()=>{let i=[];for(let t=0;t<3;t++){let s=.3+t*.32;for(let r=0;r<5;r++){let a=new sn(.46,6,3,0,Math.PI*2,0,Math.PI*.55);a.scale(.95,.34,.95),a.rotateX(-.95+t*.32),a.translate(0,.5-t*.2,s*.72),a.rotateY(r/5*Math.PI*2+t*.6),i.push(a)}}let e=new sn(.3,8,6);return e.translate(0,.42,0),i.push(e),Ru(i.map(t=>t.toNonIndexed()))})(),ls=(()=>{let i=new sn(1,6,5);return i.scale(.3,.05,1),i.translate(0,0,.9),i})(),hn=new sn(1,20,14),Hu=new Bn(1,1,.12,24).rotateX(Math.PI/2),Vc=new P,t5=new yt,n5=new P,Np=new _t,Wc=new P(0,1,0);function Dt(i,e,t,n){let s=new jn(i,e,t.length),r=new Ge;return t.forEach((a,o)=>{Np.compose(a.p,a.q||t5.identity(),n5.setScalar(a.s)),s.setMatrixAt(o,Np),n&&s.setColorAt(o,r.set(n[o%n.length]).multiplyScalar(.93+Ve()*.1))}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s}function is(i,e,t=0,n=26,s=.8,r=26){let a=[],o=[];for(let c=0;c<n;c++){let h=c*2.39996,u=1-(c+.5)/n*1.15,d=Math.sqrt(Math.max(0,1-u*u));Vc.set(Math.cos(h)*d,u*s,Math.sin(h)*d),a.push({p:Vc.clone().multiplyScalar(i),q:new yt().setFromUnitVectors(Wc,Vc.clone().normalize()),s:i*(.3+Ve()*.13)})}for(let c=0;c<r;c++){let h=Ve()*6.283,u=-.35+Ve()*.9,d=new yt().setFromEuler(new Ct(-u,h,0,"YXZ"));o.push({p:new P(Math.sin(h),0,Math.cos(h)).multiplyScalar(i*.45).setY(i*(-.1+Ve()*.4)),q:d,s:i*(.42+Ve()*.25)})}let l=Xe(Dt(os,xe("#fff",{roughness:.85}),a,e),r?Dt(ls,xe("#fff",{roughness:.8}),o,[Gc,Hc,"#5E7A48"]):null);return l.position.y=t,l}function i5(i,e=0,t=34){let n=[];for(let r=0;r<t;r++){let a=r*2.4,o=.2+Ve()*1.1;for(let l=0;l<4;l++){let c=l/4,h=o-c*1.5;n.push({p:new P(Math.sin(a),0,Math.cos(a)).multiplyScalar(i*(.1+c*.75)).setY(i*(Math.sin(o)*c*.9-c*c*.55+.1)),q:new yt().setFromEuler(new Ct(-h,a,0,"YXZ")),s:i*.2})}}let s=Dt(ls,xe("#fff",{roughness:.85}),n,["#4E7A35","#6B9A48","#3F662C"]);return s.position.y=e,s}function Uu(i,e,t=.15,n=1){let s=new li(i),r=Math.round(s.getLength()/(t*.92)*n),a=[];for(let o=0;o<r;o++){let l=s.getPointAt((o+.5)/r),c=s.getTangentAt((o+.5)/r);for(let h=0;h<5;h++){let u=h*1.257+o*.7,d=t*(.55+Ve()*.75),f=new P(-c.y,c.x,0).normalize(),p=new P(0,0,1),x=t*(.62+Ve()*.5);a.push({p:l.clone().addScaledVector(f,Math.cos(u)*x).addScaledVector(p,Math.sin(u)*x),s:d})}}return Dt(hn,xe("#fff",{roughness:.28}),a,po(e,a.length))}var po=(i,e)=>Array.from({length:e},()=>i[Math.floor(Ve()*i.length)]),ss=(i,e=.06)=>{let t=new qs(i,{depth:e,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:40});return t.translate(0,0,-e/2),t},jr=(i,e)=>{let t=new Fn,n=i/2;return t.moveTo(-n,0),t.lineTo(-n,e-n),t.absarc(0,e-n,n,Math.PI,0,!0),t.lineTo(n,0),t.closePath(),t},s5=(i,e,t)=>{let n=jr(i,e),s=new On,r=i/2-t;return s.moveTo(-r,0),s.lineTo(-r,e-i/2),s.absarc(0,e-i/2,r,Math.PI,0,!0),s.lineTo(r,0),s.closePath(),n.holes.push(s),n},zc=i=>[ze(.5,.03,.4,i,0,0,-.12)];function kp(i,e,t,n){let s=[],r=Math.round(i/.085),a=Math.round(e/.085);for(let o=0;o<r;o++)for(let l=0;l<a;l++)s.push({p:new P((o-(r-1)/2)*.085,n+.03,(l-(a-1)/2)*.085),s:.03});return Dt(hn,xe("#fff",{roughness:.5}),s,t)}var Bu=(i,e,t,n,s,r)=>{let a=Xe(dt(i*.5,.02,Ps(),0,0,0),dt(.02,e,Ps(),0,0,0,.012,12),dt(i,.018,Ps(),0,e,0),kp(i*1.25,i*1.25,r,e+.015));return a.position.set(t,s,n),a},r5=(i,e=0,t=4,n=.26)=>{let s=new It,r=e;s.add(dt(n*1.12,.03,Ps(),0,r,0)),r+=.03;for(let a=0;a<t;a++){let o=n*(1-a*.2),l=.17,c=new de,h=[];h.push(new de(0,0),new de(o,0),new de(o,l-.02),new de(o-.006,l-.006),new de(o-.02,l),new de(0,l)),s.add(Ye(new $i(h,48),xe(i[a%i.length],{roughness:.6}),0,r,0)),r+=l}return[s,r]},Up=i=>{let e=xe(i,{roughness:.5}),t=new It;t.add(ze(.4,.04,.4,e,0,.44,0));for(let[n,s]of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])t.add(dt(.016,s<0?.92:.44,e,n,0,s,.016,8));for(let n=-2;n<=2;n++)t.add(dt(.009,.38,e,n*.068,.48,-.17,.009,6));return t.add(ze(.38,.05,.03,e,0,.87,-.17),ze(.36,.05,.36,xe(Ot),0,.48,0)),t},Ou=(i,e,t,n)=>Xe(dt(.004,n,xe("#3b2a20"),i,e+.16,t,.004,5),Ye(new sn(.05,12,10),Oi("#FFDA94"),i,e+.06,t),as([new P(i,e+.06,t)],"#FFB95E",2.1,.55),vn(i,e,t,"#FFC27A",.5),...Array.from({length:8},(s,r)=>{let a=new ht(new Jn(.1,.006,5,20,Math.PI),xe(kc));return a.position.set(i,e+.06,t),a.rotation.set(0,r*Math.PI/8,Math.PI/2),a})),zu=new Map;function Vp(i,e){let t=new Uc,n=[],s=0;for(let r of i){if(r===" "){s+=300;continue}let a=Pu.d[r]||Pu.d[r.toUpperCase()];if(a){zu.has(r)||zu.set(r,t.parse(`<svg><path d="${a[0]}"/></svg>`).paths.flatMap(o=>o.toShapes()));for(let o of zu.get(r))n.push([o,s]);s+=a[1]}}return{sh:n,w:s||1,k:e/700}}var Bp=(i,e,t,n)=>{let{sh:s,w:r,k:a}=Vp(i,e),o=new It,l=new It,c=[],h=xe(t[0]),u=Oi(t[1]);for(let[f,p]of s){l.add(Ye(new qs(f,{depth:120,bevelEnabled:!1,curveSegments:14}),h,p,0,0));let x=Math.max(10,Math.round(f.getLength()/95)),g=f.getSpacedPoints(x).map(m=>({p:new P(m.x+p,m.y,126),s:16}));l.add(Dt(hn,u,g)),g.forEach(m=>c.push(new P((m.p.x-r/2)*a,m.p.y*a,m.p.z*a+.01)))}l.scale.setScalar(a),l.position.x=-r*a/2,o.add(l);let d=as(c,t[1],.42,.3);if(d){let f=r*a;o.add(d,...f>1.6?[vn(-f/3,e*.5,.4,t[1],1),vn(f/3,e*.5,.4,t[1],1)]:[vn(0,e*.5,.4,t[1],1.1)])}return o},a5=(i,e,t)=>{let{sh:n,w:s,k:r}=Vp(i,e),a=new It,o=[],l=[];for(let[u,d]of n)for(let f of[u,...u.holes]){let p=Math.max(14,Math.round(f.getLength()/42)),x=f.getSpacedPoints(p).slice(0,-1).map(g=>new P((g.x+d-s/2)*r,g.y*r+.05,.02));o.push(new zn(new li(x,!0,"centripetal"),p*3,.0105,6,!0));for(let g=0;g<x.length;g+=2)l.push(x[g])}if(o.length){let u=Ye(Ru(o),Oi(t[0],1.5));u.castShadow=!1,a.add(u)}{let u=ze(s*r+.14,e+.14,.008,new kn({color:"#fff",transparent:!0,opacity:.07,roughness:.3,depthWrite:!1}));u.castShadow=!1,u.receiveShadow=!1,a.add(u)}let c=as(l,t[0],.34,.2),h=s*r;return c&&a.add(c,...h>1.6?[vn(-h/3,e*.6,.35,t[0],1),vn(h/3,e*.6,.35,t[0],1)]:[vn(0,e*.6,.35,t[0],1.2)]),a};function ku(i,e,t=0,n=.15,s=0){let r=[],a=[],o=Math.round(i/n*(s?9:6));for(let c=0;c<o;c++){let h=(Ve()-.5)*i,u=Ve()*Math.PI,d=n*(.55+Ve()*.55),f=Math.sin(u)*d*(s?1.5:1),p=Math.cos(u)*d;r.push({p:new P(h,f+n*.2,p),q:new yt().setFromUnitVectors(Wc,new P((Ve()-.5)*.5,f+.05,p+.04).normalize()),s:n*(.42+Ve()*.2)})}for(let c=0;c<o*.7;c++){let h=(Ve()-.5)*i*1.04,u=Ve()*6.283;a.push({p:new P(h,n*(.1+Ve()*.6),0),q:new yt().setFromEuler(new Ct(-.2-Ve()*1.1,u,0,"YXZ")),s:n*(.5+Ve()*.35)})}let l=Xe(Dt(os,xe("#fff",{roughness:.85}),r,po([e[0],e[0],e[1],e[2]],40)),Dt(ls,xe("#fff",{roughness:.8}),a,[Gc,Hc,"#5E7A48"]));return l.position.y=t,l}var $t={janelas:{n:"entrada com janelas",g:"fundo",larg:3.1,faz:i=>{let e=xe(i[4]),t=xe(i[3],{side:qt,roughness:.95}),n=Xe(),s=[],r=[];for(let o of[-1,1]){let l=Xe(ze(.06,2.3,.06,e,-.4),ze(.06,2.3,.06,e,.4),[.45,1.05,1.65,2.24].map(d=>ze(.8,.05,.05,e,0,d)),ze(.04,1.85,.04,e,0,.45),ze(.92,.3,.3,e,0,0,.12)),c=ku(.85,[i[0],i[1],i[2]],.34,.12);c.position.z=.14,l.add(c),l.position.set(o*1.12,0,.06),l.rotation.y=-o*.38,n.add(l);let h=new Xt(1,1,26,24),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d)+.5,p=1-(u.getY(d)+.5),x=p<.62?Math.pow(1-p/.62,1.5)*.72+.1:.1+(p-.62)*.3;u.setXYZ(d,o*(.76-f*x*.95),2.24*(1-p),Math.sin(f*34)*.022+.05)}h.computeVertexNormals(),n.add(Ye(h,t))}n.add(ze(1.6,.05,.05,e,0,2.22));let a=ku(1.5,[i[0],i[1],i[2]],2.28,.13);a.position.z=.08,n.add(a);for(let o=0;o<15;o++){let l=-.72+o*.103,c=2+o*5%5;for(let h=0;h<c;h++)r.push({p:new P(l,2.16-h*.075,.13),s:.034})}return n.add(Dt(os,xe("#fff"),r,[i[0],i[1]])),n}},arcoflor:{n:"arco de flores",g:"fundo",larg:1.9,faz:i=>{let e=[],t=[],n=new li([[-.8,0],[-.82,.8],[-.78,1.5],[-.5,2.1],[0,2.32],[.5,2.1],[.78,1.5],[.82,.8],[.8,0]].map(s=>new P(s[0],s[1],0)));for(let s=0;s<230;s++){let r=n.getPointAt((s+.5)/230),a=Ve()*6.283,o=.06+Ve()*.07,l=new P(Math.cos(a)*o,Math.sin(a)*o*.7,Math.sin(a)*o);t.push({p:r.clone().add(l),q:new yt().setFromUnitVectors(Wc,l.clone().normalize().add(new P(0,.2,.5)).normalize()),s:.062+Ve()*.03})}for(let s=0;s<200;s++){let r=n.getPointAt(Ve()),a=new yt().setFromEuler(new Ct(Ve()*6,Ve()*6,0));e.push({p:r,q:a,s:.1+Ve()*.06})}return Xe(Dt(os,xe("#fff",{roughness:.85}),t,po([i[0],i[0],i[1],i[2]],40)),Dt(ls,xe("#fff",{roughness:.85}),e,[Gc,Hc,"#5E7A48"]))}},argola:{n:"aro com flores",g:"fundo",larg:2,faz:i=>{let e=Rs(i[3]),t=Xe(Ye(new Jn(.95,.018,10,90),e,0,1.28,0),dt(.016,.5,e,-.3,0,0),dt(.016,.5,e,.3,0,0),ze(.9,.02,.4,e)),n=[],s=[];for(let r=0;r<95;r++){let a=1.15+Ve()*2.1,o=1-Math.abs(a-2.2)/1.2,l=.95+(Ve()-.5)*.34*o;n.push({p:new P(Math.cos(a)*l,1.28+Math.sin(a)*l,.05+Ve()*.12*o),q:new yt().setFromEuler(new Ct(1.2+Ve()*.5,0,Ve()-.5)),s:.045+Ve()*.035})}for(let r=0;r<130;r++){let a=.95+Ve()*2.6;s.push({p:new P(Math.cos(a)*.95,1.28+Math.sin(a)*.95,0),q:new yt().setFromEuler(new Ct(Ve()*6,Ve()*6,0)),s:.11+Ve()*.08})}return t.add(Dt(os,xe("#fff",{roughness:.85}),n,po([i[0],i[0],i[1],i[2]],30)),Dt(ls,xe("#fff",{roughness:.85}),s,[Gc,Hc,"#5E7A48"]),Ou(.1,1.3,.02,.78),Ou(.36,1.1,.02,.92)),t}},chuva:{n:"cortina de LED",g:"letreiro e luz",larg:3.2,faz:i=>{let e=new Xt(3.2,2.7,150,1),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,Math.sin(t.getX(s)*21)*.04);e.computeVertexNormals();let n=[];for(let s=0;s<27;s++)for(let r=0;r<21;r++)n.push({p:new P(-1.56+s*.12,.1+r*.125+s%3*.04,.085),s:.0155});return Xe(Ye(e,xe(i[0],{side:qt,roughness:.9}),0,1.35,0),Dt(hn,Oi(i[1]),n),as(n.map(s=>s.p),i[1],.4,.42),vn(-.8,1.5,.55,i[1],.8),vn(.8,1.5,.55,i[1],.8))}},ripadona:{n:"mesa ripada grande",g:"mesas",larg:2.5,topo:.87,faz:i=>{let e=xe(i[0],{roughness:.5}),t=Xe(ze(2.5,.09,.75,e,0,.78,0));for(let n of[1,-1])for(let s=0;s<17;s++){let r=(s-8)/8,a=ze(.052,.82,.022,e);a.position.set(r*.97,.39,n*.2),a.rotation.set(-n*.14,0,r*.13),t.add(a)}return t.add(ze(1.9,.05,.3,xe(ti(i[0],.5)),0,.7,0)),t}},espelhada:{n:"mesa espelhada",g:"mesas",larg:2,topo:.8,faz:i=>{let e=xe(i[0],{metalness:.55,roughness:.16}),t=xe(Cn(i[0],.4),{metalness:.4,roughness:.25}),n=Xe(ze(2,.035,.62,e,0,.765,0),ze(1.9,.1,.54,e,0,.665,0));for(let[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let a=new li([[0,.7],[.05,.52],[-.01,.25],[.02,.06],[.07,0]].map(o=>new P(s*(.88+o[0]),o[1],r*(.24+o[0]*.6))));n.add(Ye(new zn(a,20,.026,8),t))}return n}},pedestal:{n:"mesa redonda antiga",g:"mesas",larg:1.1,topo:.78,faz:i=>{let e=xe(i[0],{roughness:.4}),t=Xe(dt(.55,.04,e,0,.74,0,.55,56),Ye(new $i([[.05,.2],[.09,.26],[.05,.34],[.045,.46],[.085,.56],[.05,.66],[.12,.74]].map(n=>new de(...n)),28),e));for(let n=0;n<3;n++){let s=n/3*6.283+.5,r=new li([[.04,.3],[.18,.25],[.3,.08],[.4,.025]].map(a=>new P(Math.sin(s)*a[0],a[1],Math.cos(s)*a[0])));t.add(Ye(new zn(r,16,.028,8),e))}return t}},tronco:{n:"cilindro de madeira",g:"mesas",larg:.9,topo:.85,faz:i=>{let e=xe(i[0],{roughness:.6}),t=[],n=Xe(dt(.42,.11,e,0,.74,0,.42,56),dt(.31,.74,xe(ti(i[0],.72)),0,0,0,.31,48));for(let s=0;s<34;s++){let r=s/34*6.283,a=ze(.045,.73,.03,e);a.position.set(Math.sin(r)*.32,.37,Math.cos(r)*.32),a.rotation.y=r,n.add(a)}return n}},carretel:{n:"mesa de vime alta",g:"mesas",larg:.85,topo:.82,faz:i=>{let e=xe(i[0],{roughness:.85}),t=Xe(dt(.4,.03,e,0,.79,0,.4,48),[0,.42,.78].map((a,o)=>Ye(new Jn(o===1?.215:.33+(o?.05:0),.013,8,48).rotateX(Math.PI/2),e,0,a+.01,0))),n=26,s=new P,r=new P;for(let a of[1,-1])for(let o=0;o<n;o++){let l=o/n*6.283;s.set(Math.sin(l)*.33,.01,Math.cos(l)*.33),r.set(Math.sin(l+a*1.9)*.37,.79,Math.cos(l+a*1.9)*.37);let c=Ye(new Bn(.0065,.0065,s.distanceTo(r),5),e);c.position.copy(s).lerp(r,.5),c.quaternion.setFromUnitVectors(Wc,r.clone().sub(s).normalize()),t.add(c)}return Xe(t)}},comoda:{n:"c\xF4moda",g:"mesas",larg:1.2,topo:.9,faz:i=>{let e=new Fn;e.moveTo(-.5,.12),e.bezierCurveTo(-.5,.3,-.62,.45,-.58,.62),e.quadraticCurveTo(-.54,.78,-.54,.86),e.lineTo(.54,.86),e.quadraticCurveTo(.54,.78,.58,.62),e.bezierCurveTo(.62,.45,.5,.3,.5,.12),e.closePath();let t=xe(i[0],{roughness:.45}),n=Rs(i[1]),s=xe(ti(i[0],.8)),r=Xe(Ye(ss(e,.42),t),ze(1.24,.04,.52,t,0,.87,0));for(let a of[.36,.6])r.add(ze(1.06,.008,.01,s,0,a,.225));for(let a of[.24,.48,.72])for(let o of[-.27,.27])r.add(Ye(hn,n,o,a,.235,[.038,.016,.016]));for(let[a,o]of[[-.44,-.15],[.44,-.15],[-.44,.15],[.44,.15]])r.add(dt(.018,.14,t,a,0,o,.035,10));return r}},bancada:{n:"balc\xE3o",g:"mesas",larg:2.1,topo:1,faz:i=>{let e=xe(i[0],{roughness:.5}),t=xe(i[1]),n=Xe(ze(2,.94,.55,e),ze(2.12,.05,.66,xe(i[2],{roughness:.5}),0,.94,0));for(let s of[-.66,0,.66])n.add(ze(.54,.025,.02,t,s,.16,.28),ze(.54,.025,.02,t,s,.78,.28),ze(.025,.645,.02,t,s-.54/2,.16,.28),ze(.025,.645,.02,t,s+.54/2,.16,.28));return n}},buque:{n:"vaso de mesa com flores",g:"bal\xF5es e flores",larg:.6,pousa:1,faz:i=>Xe(Ye(new $i([[0,0],[.07,0],[.068,.015],[.035,.04],[.05,.12],[.072,.22],[.05,.31],[.075,.37]].map(e=>new de(...e)),28),Xc(i[3])?xe(i[3],{roughness:.3}):Rs(i[3])),is(.27,[i[0],i[1],i[2]],.5,52,.92,44))},fileira:{n:"fileira de flores",g:"bal\xF5es e flores",larg:1.6,pousa:1,faz:i=>ku(1.55,[i[0],i[1],i[2]],.1,.17,1)},cupulas:{n:"lumin\xE1rias de vime",g:"bal\xF5es e flores",larg:2.8,teto:1,faz:i=>{let e=xe(i[2],{roughness:.85,side:qt}),t=new It,n=[],s=[];for(let r=0;r<420;r++){let a=-1.4+Ve()*2.8,o=new yt().setFromEuler(new Ct(1.2+Ve()*.6,Ve()*6.28,0,"YXZ"));n.push({p:new P(a,2.66-Ve()*.34,(Ve()-.5)*.5),q:o,s:.055+Ve()*.055})}return[[-.9,2,.05],[0,1.9,-.05],[.9,2.02,.05]].forEach(([r,a,o],l)=>{let c=new It;for(let h=0;h<22;h++){let u=h/22*6.283,d=new li([[.05,.3],[.07,.24],[.2,.16],[.29,.05],[.31,0]].map(f=>new P(Math.sin(u)*f[0],f[1],Math.cos(u)*f[0])));c.add(Ye(new zn(d,8,.0055,4),e))}for(let[h,u]of[[.31,0],[.265,.08],[.2,.16],[.075,.235],[.05,.3]])c.add(Ye(new Jn(h,.009,6,40).rotateX(Math.PI/2),e,0,u,0));c.add(dt(.004,.5,xe("#3b2a20"),0,.3,0,.004,5),Ye(new sn(.055,12,10),Oi("#FFDA94"),0,.07,0)),mo&&c.add(as([new P(0,.07,0)],"#FFB95E",2.4,.55),vn(0,-.02,0,"#FFC27A",.9)),c.position.set(r,a,o),t.add(c);for(let h=0;h<9;h++)s.push({p:new P(r+.17+Ve()*.1,a+.34-h*.05,o+.14),s:.042})}),t.add(Dt(ls,xe("#fff",{roughness:.85}),n,["#4E7A35","#6B9A48","#3F662C"]),Dt(os,xe("#fff"),s,[i[0],i[1]])),t}},pampas:{n:"capim dos pampas",g:"bal\xF5es e flores",larg:.8,faz:i=>{let e=[],t=xe(i[1],{roughness:.8}),n=Xe(Ye(new $i([[0,0],[.1,0],[.15,.12],[.13,.26],[.06,.4],[.05,.5],[.07,.56]].map(s=>new de(...s)),28),t));for(let s=0;s<11;s++){let r=s*2.4,a=.16+Ve()*.26,o=1+Ve()*.45,l=new vi(new P(0,.5,0),new P(Math.sin(r)*a*.3,.5+o*.7,Math.cos(r)*a*.3),new P(Math.sin(r)*a*1.5,.45+o,Math.cos(r)*a));n.add(Ye(new zn(l,10,.005,4),xe(ti(i[0],.8))));for(let c=0;c<90;c++){let h=.42+c/90*.58,u=l.getPointAt(h),d=Math.sin((h-.42)/.58*Math.PI)*.6+.3,f=new yt().setFromEuler(new Ct(-.9+Ve()*.5,Ve()*6.283,0,"YXZ"));e.push({p:u,q:f,s:.055*d})}}return n.add(Dt(ls,xe("#fff",{roughness:1}),e,[i[0],Cn(i[0],.25),ti(i[0],.9)])),n}},cerejeira:{n:"cerejeira",g:"bal\xF5es e flores",larg:1.6,faz:i=>{let e=xe(i[2],{roughness:.9}),t=Xe(dt(.17,.3,xe(ti(i[2],.75)),0,0,0,.21)),n=[],s=(a,o,l,c)=>{let h=new vi(a,a.clone().lerp(o,.5).add(new P((Ve()-.5)*.25,.16,(Ve()-.5)*.2)),o);t.add(Ye(new zn(h,12,l,6),e));for(let u=0;u<c;u++){let d=h.getPointAt(.25+Ve()*.75);d.add(Vc.set(Ve()-.5,Ve()-.5,Ve()-.5).multiplyScalar(.2)),n.push({p:d,q:new yt().setFromEuler(new Ct(Ve()*3,Ve()*6,0)),s:.032+Ve()*.025})}return o},r=s(new P(0,.25,0),new P(.06,1.1,0),.045,0);for(let a=0;a<9;a++){let o=a/9*6.283,l=s(r,new P(Math.sin(o)*(.5+Ve()*.2),1.45+Ve()*.55,Math.cos(o)*.42),.02,34);s(l.clone().lerp(r,.4),new P(Math.sin(o+.5)*.75,1.3+Ve()*.8,Math.cos(o+.5)*.5),.011,26)}return t.add(Dt(os,xe("#fff",{roughness:.9}),n,po([i[0],i[1],i[0]],30))),t}},love:{n:"letras LOVE",g:"detalhes",larg:1.8,faz:i=>{let e=xe(i[0],{roughness:.55}),t=l=>{let c=new Fn;return l.forEach(([h,u],d)=>d?c.lineTo(h,u):c.moveTo(h,u)),c.closePath(),c},n=t([[0,0],[.42,0],[.42,.13],[.15,.13],[.15,.6],[0,.6]]),s=(()=>{let l=new Fn,c=new On;return l.absellipse(.27,.3,.27,.31,0,Math.PI*2),c.absellipse(.27,.3,.13,.165,0,Math.PI*2),l.holes.push(c),l})(),r=t([[.19,0],[.33,0],[.52,.6],[.36,.6],[.26,.24],[.16,.6],[0,.6]]),a=t([[0,0],[.42,0],[.42,.13],[.15,.13],[.15,.24],[.36,.24],[.36,.36],[.15,.36],[.15,.47],[.42,.47],[.42,.6],[0,.6]]),o=Xe();return[[n,-.9,.03],[s,-.46,-.02],[r,.09,.03],[a,.6,-.02]].forEach(([l,c,h])=>{let u=Ye(ss(l,.16),e,c,0,0);u.rotation.y=h*4,o.add(u)}),o}},malas:{n:"malas antigas",g:"detalhes",larg:.7,faz:i=>{let e=xe(rs,{metalness:.7,roughness:.4}),t=0;return Xe([[.64,.22,.4],[.54,.19,.34],[.42,.16,.28]].map(([n,s,r],a)=>{let o=xe(a%2?Cn(i[0],.12):i[0],{roughness:.7}),l=xe(ti(i[0],.6)),c=Xe(ze(n,s-.012,r,o),ze(n+.012,.014,r+.012,l,0,s*.55,0),ze(.035,s,r+.016,l,-n*.3),ze(.035,s,r+.016,l,n*.3),ze(.07,.04,.02,e,0,s*.5,r/2+.008));return c.position.y=t,c.rotation.y=(a-1)*.09,t+=s,c}))}},estante:{n:"estante de vime",g:"detalhes",larg:.85,faz:i=>{let e=xe(i[0],{roughness:.85}),t=Xe(),n=new li([[-.38,0],[-.38,.8],[-.38,1.42],[-.27,1.72],[0,1.85],[.27,1.72],[.38,1.42],[.38,.8],[.38,0]].map(s=>new P(s[0],s[1],0)));for(let s of[-.15,.15])t.add(Ye(new zn(n,60,.017,7),e,0,0,s));for(let s=0;s<9;s++){let r=Math.PI*(s+1)/10,a=Ye(new Bn(.006,.006,.36,5),e);a.position.set(Math.cos(r)*.19,1.44+Math.sin(r)*.19,-.15),a.rotation.z=r-Math.PI/2,t.add(a)}return[.22,.62,1.02,1.42].forEach((s,r)=>{if(t.add(ze(.76,.025,.32,e,0,s)),r<4)for(let a=0;a<4;a++){let o=ze(.13,.13+(a+r)%2*.04,.13,xe(i[1+(a+r)%2]),-.255+a*.17,s+.025,.02);t.add(o)}}),t}},escadinha:{n:"estante escada",g:"detalhes",larg:.8,faz:i=>{let e=xe(i[0],{roughness:.6}),t=Xe();for(let n of[-1,1])for(let s of[-1,1]){let r=ze(.035,1.72,.05,e);r.position.set(n*.33,.85,s*.17),r.rotation.x=-s*.17,t.add(r)}return[.28,.68,1.08,1.45].forEach((n,s)=>{let r=.44-s*.085;t.add(ze(.7,.022,r,e,0,n));for(let a=0;a<3+s%2;a++){let o=3+s%2;t.add(ze(.12,.15,.1,xe(i[1+(a+s)%2]),(a-(o-1)/2)*.17,n+.022,r*.12),ze(.03,.155,.104,xe(Ot),(a-(o-1)/2)*.17,n+.022,r*.12))}}),t}},palco:{n:"pedestal redondo com luz",g:"espa\xE7o",larg:1.6,topo:.16,baixo:1,sobe:1,faz:i=>Xe(dt(.74,.03,Oi("#FFDA94"),0,.015,0,.755,64),vn(0,.12,.95,"#FFC27A",.7),as(Array.from({length:40},(e,t)=>new P(Math.sin(t/40*6.283)*.76,.03,Math.cos(t/40*6.283)*.76)),"#FFB95E",.9,.28),dt(.72,.02,xe(i[0]),0,0,0),dt(.78,.115,xe(i[0]),0,.045,0,.78,72))},banco:{n:"banco de madeira",g:"espa\xE7o",larg:1.4,faz:i=>{let e=xe(i[0],{roughness:.55}),t=Xe();for(let n of[-.62,.62]){t.add(ze(.06,.62,.06,e,n,0,.24));let s=ze(.06,.95,.06,e);s.position.set(n,.46,-.26),s.rotation.x=-.09,t.add(s,ze(.07,.045,.6,e,n,.62,0))}for(let n=0;n<5;n++)t.add(ze(1.24,.03,.085,e,0,.4,.2-n*.1));for(let n=0;n<4;n++){let s=ze(1.2,.07,.022,e);s.position.set(0,.56+n*.1,-.26-n*.009),t.add(s)}t.add(ze(1.2,.07,.03,e,0,.32,.23));for(let[n,s,r]of[[-.36,1,.2],[.38,2,-.2]]){let a=Ye(new sn(.21,24,16),xe(i[s],{roughness:.95}),n,.62,-.12,[1,.95,.42]);a.rotation.set(-.25,0,r),t.add(a)}return t}},croche:{n:"tapete de croch\xEA",g:"espa\xE7o",larg:2.2,baixo:1,faz:i=>{let e=xe(i[0],{roughness:1}),t=1.08,n=new Fn;for(let a=0;a<=144;a++){let o=a/144*6.283,l=t+Math.abs(Math.sin(o*18))*.05;a?n.lineTo(Math.cos(o)*l,Math.sin(o)*l):n.moveTo(l,0)}let s=(a,o,l,c,h=0)=>{for(let u=0;u<o;u++){let d=(u+h)/o*6.283,f=new On,p=Math.cos(d),x=Math.sin(d),g=(m,S)=>[p*(a+m)-x*S,x*(a+m)+p*S];[[-c,0],[0,l],[c,0],[0,-l]].forEach((m,S)=>S?f.lineTo(...g(...m)):f.moveTo(...g(...m))),f.closePath(),n.holes.push(f)}};s(.2,12,.03,.07),s(.38,20,.035,.06),s(.55,28,.04,.055,.5),s(.7,36,.04,.045),s(.83,44,.04,.04,.5),s(.96,50,.038,.035);let r=new qs(n,{depth:.014,bevelEnabled:!1,curveSegments:1});return r.rotateX(-Math.PI/2),Xe(Ye(r,e,0,.002,0))}},redondo:{n:"painel redondo",g:"fundo",larg:2,faz:i=>Xe(Ye(new Bn(1,1,.06,72).rotateX(Math.PI/2),xe(i[0]),0,1.02,0),Ye(new Jn(1,.022,10,80),Rs(i[1]),0,1.02,.02),zc(Rs(i[1])))},portal:{n:"painel de topo redondo",g:"fundo",larg:1.2,faz:i=>Xe(Ye(ss(jr(1.2,2.3)),xe(i[0])),zc(xe(Ot)))},trio:{n:"trio de pain\xE9is",g:"fundo",larg:2.8,faz:i=>Xe(Ye(ss(jr(1.1,2.4)),xe(i[0]),0,0,-.12),Ye(ss(jr(.95,1.9)),xe(i[1]),-.92,0,0),Ye(ss(jr(.95,1.55)),xe(i[2]),.92,0,.02))},arco:{n:"arco vazado",g:"fundo",larg:1.9,faz:i=>Xe(Ye(ss(s5(1.9,2.5,.26),.22),xe(i[0])))},parede:{n:"parede com moldura",g:"fundo",larg:3.2,faz:i=>{let e=xe(i[0]),t=xe(i[1]),n=(s,r)=>[ze(r,.03,.03,t,s,.35,.04),ze(r,.03,.03,t,s,2.15,.04),ze(.03,1.83,.03,t,s-r/2,.35,.04),ze(.03,1.83,.03,t,s+r/2,.35,.04)];return Xe(ze(3.2,2.5,.06,e),ze(3.24,.1,.1,t,0,2.48,0),ze(3.2,.14,.09,t),n(-1.02,.85),n(0,.85),n(1.02,.85))}},cortina:{n:"cortina com luzinhas",g:"fundo",larg:3.2,faz:i=>{let e=new Xt(3.2,2.6,160,1),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,Math.sin(t.getX(s)*26)*.035+Math.sin(t.getX(s)*9)*.03);e.computeVertexNormals();let n=[];for(let s=0;s<9;s++)for(let r=0;r<14;r++)n.push({p:new P(-1.45+s*.36,.25+r*.17,.09),s:.011});return Xe(Ye(e,xe(i[0],{side:qt,roughness:.9}),0,1.3,0),Dt(hn,Oi("#FFE9BE"),n),vn(0,1.5,.5,"#FFDFB0",.5),ze(3.3,.04,.04,Ps(),0,2.58,0))}},pergolado:{n:"pergolado com tecido",g:"fundo",larg:2.6,faz:i=>{let e=xe(i[4]),t=xe(i[3],{side:qt,roughness:.95}),n=Xe();for(let o of[-1.25,1.25])for(let l of[-.45,.45])n.add(ze(.09,2.5,.09,e,o,0,l));for(let o of[-.45,.45])n.add(ze(2.8,.09,.07,e,0,2.5,o));for(let o=0;o<6;o++)n.add(ze(.05,.07,1.2,e,-1.15+o*.46,2.59,0));let s=(o,l,c)=>{let h=Math.abs(l-o),u=new Xt(h,.55,24,6),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f)/h+.5;d.setY(f,d.getY(f)*(.35+.65*Math.sin(p*Math.PI))-Math.sin(p*Math.PI)*c),d.setZ(f,Math.sin(d.getY(f)*18)*.03)}return u.computeVertexNormals(),Ye(u,t,(o+l)/2,2.45,.5)};n.add(s(-1.25,0,.25),s(0,1.25,.25));for(let o of[-1,1]){let l=new Xt(.42,2.3,24,1),c=l.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,Math.sin(c.getX(h)*42)*.04);l.computeVertexNormals(),n.add(Ye(l,t,o*1.27,1.2,.5))}let r=is(.34,[i[0],i[1],i[2]],2.42,26,.8);r.position.x=-1.2,r.position.z=.5;let a=is(.22,[i[0],i[1],i[2]],2.42,18,.8);return a.position.x=1.25,a.position.z=.5,n.add(r,a),n}},poa:{n:"painel de bolinha",g:"fundo",larg:2,faz:i=>{let e=[];for(let t=-6;t<=6;t++)for(let n=-6;n<=6;n++){let s=(t+(n&1)/2)*.24,r=n*.21;Math.hypot(s,r)<.92&&e.push({p:new P(s,1.02+r,.034),s:.055,q:Kg})}return Xe(Ye(new Bn(1,1,.06,72).rotateX(Math.PI/2),xe(i[0]),0,1.02,0),Dt(Hu,xe("#fff"),e,[i[1]]),zc(xe(Ot)))}},listras:{n:"painel listrado",g:"fundo",larg:1.2,faz:i=>{let e=Xe(Ye(ss(jr(1.2,2.3)),xe(i[1])),zc(xe(i[1]))),t=xe(i[0]),n=11,s=1.2/n;for(let r=0;r<n;r+=2){let a=-.6+s*(r+.5),o=1.7+Math.sqrt(Math.max(0,.36-Math.pow(Math.abs(a)+s/2,2)));e.add(ze(s,o,.012,t,a,0,.046))}return e}},brilho:{n:"painel de brilho",g:"fundo",larg:1.3,faz:i=>{let e=[],t=[i[0],Cn(i[0],.35),ti(i[0],.74)];for(let n=0;n<26;n++)for(let s=0;s<44;s++)e.push({p:new P(-.625+n*.05,.05+s*.05,.035),s:.023,q:new yt().setFromEuler(new Ct((Ve()-.5)*.5,(Ve()-.5)*.5,0))});return Xe(ze(1.3,2.25,.05,xe(i[0])),Dt(new xn(2,2,.2),xe("#fff",{metalness:.35,roughness:.22}),e,t))}},baloes:{n:"arco de bal\xF5es",g:"bal\xF5es e flores",larg:3,faz:i=>Uu([[-1.5,.15],[-1.55,.9],[-1.3,1.75],[-.6,2.35],[.35,2.4],[1.1,2.05]].map(e=>new P(e[0],e[1],0)),[i[0],i[0],i[1],i[2],i[3]],.15)},cacho:{n:"cacho de bal\xF5es",g:"bal\xF5es e flores",larg:.9,faz:i=>Uu([[0,.15],[.08,.6],[-.05,1.15]].map(e=>new P(e[0],e[1],0)),[i[0],i[1],i[2]],.17)},coluna:{n:"coluna de bal\xF5es",g:"bal\xF5es e flores",larg:1,faz:i=>Uu([[-.05,.15],[.1,.7],[-.08,1.3],[.06,1.95],[-.02,2.35]].map(e=>new P(e[0],e[1],0)),[i[0],i[0],i[1],i[2]],.16)},arcoiris:{n:"arco-\xEDris de bal\xF5es",g:"bal\xF5es e flores",larg:2.2,faz:i=>{let e=[],t=[];i.slice(0,4).forEach((a,o)=>{let l=1-o*.13,c=Math.round(l*24);for(let h=0;h<=c;h++){let u=Math.PI*h/c;e.push({p:new P(Math.cos(u)*l,1.15+Math.sin(u)*l,0),s:.068}),t.push(a)}});for(let a of[-.82,.82])for(let o=0;o<22;o++)e.push({p:new P(a+(Ve()-.5)*.6,1.05+(Ve()-.5)*.3,.05+Ve()*.16),s:.07+Ve()*.07}),t.push(i[4]);let s=Dt(hn,xe("#fff",{roughness:.28}),e),r=new Ge;return t.forEach((a,o)=>s.setColorAt(o,r.set(a))),s}},margaridas:{n:"margaridas de bal\xE3o",g:"bal\xF5es e flores",larg:1.6,faz:i=>{let e=[],t=[];[[-.55,.55,.2],[.1,1.25,.24],[.6,.45,.22],[.55,1.75,.18],[-.45,1.8,.2]].forEach(([r,a,o])=>{for(let l=0;l<6;l++){let c=l/6*6.283;e.push({p:new P(r+Math.cos(c)*o*.62,a+Math.sin(c)*o*.62,0),s:o*.42}),t.push(i[0])}e.push({p:new P(r,a,o*.3),s:o*.34}),t.push(i[1])});let n=Dt(hn,xe("#fff",{roughness:.3}),e),s=new Ge;return t.forEach((r,a)=>n.setColorAt(a,s.set(r))),n}},vasoalto:{n:"vaso alto com flores",g:"bal\xF5es e flores",larg:.7,faz:i=>Xe(Ye(new $i([[0,0],[.14,0],[.13,.03],[.045,.1],[.04,.5],[.06,.6],[.15,.78],[.16,.9]].map(e=>new de(...e)),32),Rs(i[3])),is(.36,[i[0],i[0],i[1],i[2]],1.02,40,.85,34))},arranjo:{n:"arranjo baixo",g:"bal\xF5es e flores",larg:.5,pousa:1,faz:i=>Xe(dt(.11,.16,Oc(),0,0,0,.13),is(.23,[i[0],i[1],i[2]],.22,30))},chao:{n:"flores de ch\xE3o",g:"bal\xF5es e flores",larg:1.1,faz:i=>{let e=new It;return[[0,0,.3],[.36,.06,.22],[-.36,.03,.24],[.14,.24,.18],[-.2,.24,.17]].forEach(([t,n,s])=>{let r=is(s,[i[0],i[1],i[2]],.06,24,.8,20);r.position.x=t,r.position.z=n,e.add(r)}),e}},samambaia:{n:"samambaia",g:"bal\xF5es e flores",larg:.8,faz:i=>Xe(dt(.13,.22,xe(i[0]),0,0,0,.16),i5(.5,.24))},pendentes:{n:"pendentes com folhagem",g:"bal\xF5es e flores",larg:2.6,teto:1,faz:i=>{let e=new It,t=[],n=[];for(let s=0;s<190;s++){let r=-1.3+Ve()*2.6,a=new yt().setFromEuler(new Ct(1.2+Ve()*.5,Ve()*6.28,0,"YXZ"));t.push({p:new P(r,2.62-Ve()*.3,(Ve()-.5)*.35),q:a,s:.085+Ve()*.07})}e.add(Dt(ls,xe("#fff",{roughness:.85}),t,["#4E7A35","#6B9A48","#3F662C"]));for(let s=0;s<6;s++){let r=-1.1+s*.44;for(let a=0;a<6;a++)n.push({p:new P(r+.2,2.5-a*.085,.1),s:.045});e.add(Ou(r,2-s%3*.14,s%2*.16,.5+s%3*.14))}return e.add(Dt(os,xe("#fff"),n,[i[0],i[1]])),e}},madeira:{n:"mesa de madeira",g:"mesas",larg:2.2,topo:.8,faz:i=>{let e=xe(i[0],{roughness:.5});return Xe(ze(2.2,.07,.75,e,0,.73,0),ze(2,.1,.6,e,0,.63,0),[[-1,-.28],[1,-.28],[-1,.28],[1,.28]].map(([t,n])=>dt(.035,.64,e,t,0,n,.05,14)))}},cilindros:{n:"trio de cilindros",g:"mesas",larg:2,topo:.9,faz:i=>Xe(dt(.36,1,xe(i[0]),0,0,0,.36,64),dt(.3,.78,xe(i[1]),-.78,0,.12,.3,64),dt(.28,.6,xe(i[2]),.74,0,.16,.28,64))},cilindro:{n:"cilindro",g:"mesas",larg:.7,topo:.85,faz:i=>dt(.33,.85,xe(i[0]),0,0,0,.33,64)},ripada:{n:"mesa ripada",g:"mesas",larg:.8,topo:.75,faz:i=>{let e=xe(i[0],{roughness:.5}),t=Xe(dt(.4,.035,e,0,.72,0),dt(.3,.03,e,0,0,0));for(let n=0;n<18;n++){let s=ze(.045,.73,.015,e),r=n/18*6.283;s.position.set(Math.sin(r)*.25,.365,Math.cos(r)*.25),s.rotation.set(-.13,r,0,"YXZ"),t.add(s)}return t}},cilpoa:{n:"cilindro de bolinha",g:"mesas",larg:.7,topo:.85,faz:i=>{let e=[];for(let t=0;t<5;t++)for(let n=0;n<12;n++){let s=(n+(t&1)/2)/12*6.283;e.push({p:new P(Math.sin(s)*.331,.1+t*.165,Math.cos(s)*.331),s:.045,q:new yt().setFromEuler(new Ct(0,s,0))})}return Xe(dt(.33,.85,xe(i[0]),0,0,0,.33,64),Dt(Hu,xe("#fff"),e,[i[1]]))}},barco:{n:"mesa em forma de barco",g:"mesas",larg:2.6,topo:.85,faz:i=>{let e=new Fn;e.moveTo(-.95,0),e.lineTo(.95,0),e.lineTo(1.3,.85),e.lineTo(-1.3,.85),e.closePath();let t=xe(i[0]),n=Xe(Ye(ss(e,.6),t,0,.02,0),ze(2.7,.05,.68,xe(Cn(i[0],.3)),0,.85,0),ze(1.96,.12,.64,xe(i[1])));for(let s of[-.72,0,.72])n.add(Ye(new Bn(.24,.24,.02,40).rotateX(Math.PI/2),xe("#7A5233"),s,.45,.32),Ye(new Jn(.24,.03,10,40),xe("#C99A62"),s,.45,.33),Ye(hn,xe("#D9A35F",{roughness:1}),s,.42,.32,[.13,.14,.07]),Ye(hn,xe("#D9A35F",{roughness:1}),s-.1,.54,.32,[.045,.045,.03]),Ye(hn,xe("#D9A35F",{roughness:1}),s+.1,.54,.32,[.045,.045,.03]),Ye(hn,xe("#2b1b12"),s-.045,.45,.388,.012),Ye(hn,xe("#2b1b12"),s+.045,.45,.388,.012));return n}},vime:{n:"mesinha de vime",g:"mesas",larg:.8,topo:.56,faz:i=>{let e=xe(i[0],{roughness:.85}),t=Xe(dt(.4,.03,e,0,.53,0));for(let n of[.5,.42])t.add(Ye(new Jn(.38,.014,8,48).rotateX(Math.PI/2),e,0,n,0));for(let n=0;n<20;n++){let s=n/20*6.283,r=dt(.008,.1,e,Math.sin(s)*.38,.42,Math.cos(s)*.38,.008,5);r.rotation.z=n%2?.5:-.5,t.add(r)}for(let n=0;n<4;n++){let s=n/4*6.283+.78,r=dt(.018,.54,e,Math.sin(s)*.31,0,Math.cos(s)*.31,.018,8);t.add(r)}return t}},acrilico:{n:"cubo transparente",g:"mesas",larg:.7,topo:.9,faz:i=>{let e=Rs(i[0]);return Xe(ze(.6,.9,.6,Oc()),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,n])=>ze(.018,.9,.018,e,t*.3,0,n*.3)))}},convidados:{n:"mesa de convidados",g:"mesas",larg:2.1,faz:i=>{let e=Xe(dt(.72,.74,xe(i[0],{roughness:.9}),0,0,0,.66,60),dt(.67,.012,xe(Cn(i[0],.25)),0,.74,0,.67,60));for(let n=0;n<6;n++){let s=n/6*6.283,r=Up(i[4]);r.position.set(Math.sin(s)*1,0,Math.cos(s)*1),r.rotation.y=s+Math.PI,e.add(r),e.add(dt(.13,.012,xe("#fff",{roughness:.3}),Math.sin(s)*.47,.752,Math.cos(s)*.47)),e.add(dt(.03,.14,Oc(),Math.sin(s+.35)*.4,.75,Math.cos(s+.35)*.4,.04,14))}let t=is(.2,[i[1],i[2],i[3]],.95,28);return e.add(dt(.07,.16,Ps(),0,.75,0,.09),t),e}},bolo:{n:"bolo",g:"detalhes",larg:.6,pousa:1,faz:i=>{let[e,t]=r5([i[0],i[1]]),n=is(.1,[i[2],i[3],i[4]],t,14,.8,8);e.add(n);for(let[s,r]of[[.5,.2],[1.1,.36],[.2,.5]]){let a=is(.065,[i[2],i[3]],r,10,.9,6);a.position.x=Math.sin(s)*.23,a.position.z=Math.cos(s)*.22,e.add(a)}return e}},doces:{n:"doces em boleiras",g:"detalhes",larg:.9,pousa:1,faz:i=>Xe(Bu(.15,.2,-.3,0,0,[i[0],"#5b3522"]),Bu(.17,.1,0,.12,0,[i[1],Ot]),Bu(.13,.3,.28,-.02,0,["#5b3522",i[2]]))},bandeja:{n:"bandeja de docinhos",g:"detalhes",larg:.5,pousa:1,faz:i=>Xe(ze(.46,.02,.24,Ps()),kp(.42,.2,[i[0],i[1],"#5b3522"],.02))},velas:{n:"velas",g:"letreiro e luz",larg:.4,pousa:1,faz:i=>Xe(...[[-.1,0,.24],[.02,.06,.16],[.11,-.03,.3]].map(([e,t,n])=>[dt(.045,n,Oc(),e,0,t),dt(.03,n*.5,xe(i[0]),e,0,t),Ye(new sn(.013,8,8),Oi("#FFC46B"),e,n*.5+.02,t,[1,1.9,1]),as([new P(e,n*.5+.03,t)],"#FFA94A",.9,.6)],vn(0,.3,.12,"#FFB060",.35)))},numero:{n:"n\xFAmero de luz",g:"letreiro e luz",larg:.9,num:1,txt:"1",max:3,faz:(i,e)=>Bp(e.txt||"1",.95,i)},letras:{n:"letras de luz",g:"letreiro e luz",larg:1.8,num:1,txt:"AMOR",max:12,faz:(i,e)=>Bp(e.txt||"AMOR",.62,i)},neon:{n:"neon",g:"letreiro e luz",larg:1.2,num:1,txt:"15",max:16,faz:(i,e)=>a5(e.txt||"15",(e.txt||"15").length<3?.72:.34,i)},varal:{n:"varal de luz",g:"letreiro e luz",larg:4.6,teto:1,faz:i=>{let e=Xe(),t=xe(i[1]),n=[],s=[];for(let[a,o]of[[-.9,2.62],[0,2.72],[.9,2.8]])for(let l=0;l<3;l++){let c=-2.3+l*1.533,h=new vi(new P(c,o,a),new P(c+.767,o-.46,a+.1),new P(c+1.533,o,a));e.add(Ye(new zn(h,14,.006,4),t));for(let u=0;u<5;u++){let d=h.getPointAt((u+.5)/5);e.add(dt(.013,.045,t,d.x,d.y-.045,d.z,.013,8)),d.y-=.078,n.push({p:d,s:.036}),s.push(d)}}e.add(Dt(hn,Oi(i[0]),n));let r=as(s,"#FFB95E",1.7,.5);return r&&e.add(r,vn(-1.3,2.2,.1,i[0],1),vn(0,2.2,.3,i[0],1),vn(1.3,2.2,.1,i[0],1)),e}},urso:{n:"urso de pel\xFAcia",g:"detalhes",larg:.6,pousa:1,faz:i=>{let e=xe(i[0],{roughness:1}),t=xe("#E7D8BD",{roughness:1}),n=(s,r,a,o,l,c=e)=>Ye(hn,c,r,a,o,l||s);return Xe(n(.2,0,.2,0,[.2,.22,.18]),n(.12,0,.19,.08,[.13,.15,.12],t),n(.16,0,.52,0),n(.07,0,.48,.13,[.07,.055,.05],t),n(.06,-.12,.66,0),n(.06,.12,.66,0),n(.08,-.17,.06,.14,[.07,.07,.12]),n(.08,.17,.06,.14,[.07,.07,.12]),n(.06,-.2,.28,.07,[.05,.12,.06]),n(.06,.2,.28,.07,[.05,.12,.06]),n(.015,-.06,.55,.145,.016,xe("#2b1b12")),n(.015,.06,.55,.145,.016,xe("#2b1b12")),n(.02,0,.505,.175,.02,xe("#2b1b12")),Ye(new Jn(.11,.025,8,24).rotateX(Math.PI/2),xe(i[1]),0,.385,.01))}},lanterna:{n:"lanternas",g:"letreiro e luz",larg:.6,faz:i=>Xe([[-.13,0,.42],[.14,.08,.28]].map(([e,t,n])=>{let s=Rs(i[0]),r=n*.42;return[ze(r,.02,r,s,e,0,t),ze(r,.02,r,s,e,n,t),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,o])=>ze(.014,n,.014,s,e+a*r*.46,0,t+o*r*.46)),Ye(new Ws(r*.62,n*.3,4).rotateY(Math.PI/4),s,e,n*1.17,t),dt(.03,n*.45,xe(i[1]),e,.02,t),Ye(new sn(.013,8,8),Oi("#FFC46B"),e,n*.45+.04,t,[1,1.9,1]),as([new P(e,n*.45+.05,t)],"#FFA94A",1.1,.6)]}),vn(0,.3,.2,"#FFB060",.35))},globo:{n:"globo espelhado e discos",g:"detalhes",larg:.9,faz:i=>{let e=Xe(),t=(n,s,r,a)=>{let o=[];for(let l=0;l<260;l++){let c=1-(l+.5)/130,h=l*2.39996,u=Math.sqrt(1-c*c),d=new P(Math.cos(h)*u,c,Math.sin(h)*u);o.push({p:d.clone().multiplyScalar(n).add(new P(s,r,a)),s:n*.1,q:new yt().setFromUnitVectors(new P(0,0,1),d)})}e.add(Ye(hn,xe(ti(i[0],.6),{metalness:.8,roughness:.3}),s,r,a,n*.99),Dt(new xn(1.7,1.7,.3),xe("#fff",{metalness:.5,roughness:.15}),o,[i[0],ti(i[0],.82),Cn(i[0],.6)]))};t(.2,-.12,.2,0),t(.12,.2,.12,.16);for(let[n,s,r]of[[.3,-.1,.2],[-.38,.1,.17]]){let a=Xe(Ye(new Bn(r,r,.012,48).rotateX(Math.PI/2),xe("#1d1b1c",{roughness:.3})),Ye(new Bn(r*.35,r*.35,.016,32).rotateX(Math.PI/2),xe(i[1])));a.position.set(n,r,s),a.rotation.x=-.18,e.add(a)}return e}},presente:{n:"caixas de presente",g:"detalhes",larg:.7,faz:i=>Xe([[-.17,0,.34,.3,0],[.2,.06,.26,.22,1],[-.15,0,.24,.2,2]].map(([e,t,n,s,r],a)=>{let o=a===2?.3:0,l=xe(i[(r+1)%3]);return[ze(n,s,n,xe(i[r]),e,o,t),ze(n+.01,.04,n+.01,xe(Cn(i[r],.25)),e,o+s-.035,t),ze(.04,s+.012,n+.014,l,e,o,t),ze(n+.014,s+.012,.04,l,e,o,t)]}))},cadeiras:{n:"fileira de cadeiras",g:"espa\xE7o",larg:2,faz:i=>Xe([-.75,-.25,.25,.75].map(e=>{let t=Up(i[0]);return t.position.x=e,t.rotation.y=Math.PI,t}))},passarela:{n:"passarela",g:"espa\xE7o",larg:1.2,baixo:1,faz:i=>Xe(ze(1.2,.015,4,xe(i[0],{roughness:1})))},tapete:{n:"tapete redondo",g:"espa\xE7o",larg:2.4,baixo:1,faz:i=>Xe(dt(1.2,.018,xe(i[0],{roughness:1}),0,0,0,1.2,64),Ye(new Jn(1.08,.012,6,80).rotateX(Math.PI/2),xe(i[1]),0,.02,0))},xadrez:{n:"piso xadrez",g:"espa\xE7o",larg:4,baixo:1,faz:i=>{let e=Xe(),t=xe(i[0]),n=xe(i[1]);for(let s=0;s<8;s++)for(let r=0;r<6;r++){let a=ze(.5,.014,.5,(s+r)%2?t:n,-1.75+s*.5,0,-1.25+r*.5);a.castShadow=!1,e.add(a)}return e}},sofa:{n:"sof\xE1",g:"espa\xE7o",larg:1.8,faz:i=>{let e=xe(i[0],{roughness:.95}),t=(n,s,r,a,o,l)=>{let c=new Ea(Math.min(s,r)/2,n-Math.min(s,r),6,16);c.rotateZ(Math.PI/2);let h=Ye(c,e,a,o+s/2,l);return h.scale.y=s/Math.min(s,r),h.scale.z=r/Math.min(s,r),h};return Xe(t(1.75,.3,.8,0,.12,0),t(1.75,.55,.26,0,.32,-.3),t(.85,.18,.62,-.42,.36,.06),t(.85,.18,.62,.42,.36,.06),[[-.7,.28],[.7,.28],[-.7,-.28],[.7,-.28]].map(([n,s])=>dt(.02,.14,Ps(),n,0,s,.03,10)),Ye(hn,xe(i[1],{roughness:1}),-.55,.62,0,[.2,.19,.09]),Ye(hn,xe(i[2],{roughness:1}),.6,.62,0,[.18,.17,.09]))}},escada:{n:"pratic\xE1vel",g:"espa\xE7o",larg:3,topo:.2,baixo:1,sobe:1,faz:i=>Xe(ze(3.2,.2,1.8,xe(i[0])))}},Gp=["fundo","mesas","bal\xF5es e flores","letreiro e luz","detalhes","espa\xE7o"];function Hp(i,e,t={}){e5([...i].reduce((r,a)=>r+a.charCodeAt(0),3));let n=$t[i].faz(e,t),s=new It;return s.add(n),s}var Ti=[["verde oliva e branco","#7C8A5C","#F4EFE4","#C9B892"],["lavanda e verde","#B9A4D0","#8FA37C","#F3EEF6"],["rosa e branco","#EFB6BF","#FFFFFF","#D98C9A"],["rosa pink","#D9327C","#F6B6CF","#F7E3EA"],["terracota","#A4563A","#E8C3A0","#8A6A4F"],["azul serenity","#9DB7DA","#FFFFFF","#D8C9A8"],["aqua splash","#8FD0CF","#FFFFFF","#E9D9B8"],["linho e dourado","#D6C3A5","#F7F0E7","#CAA869"],["festa kids","#F8BAC8","#FDDD69","#B9E7F3"],["azul, amarelo e vermelho","#3E78C9","#F6C945","#D9483B"],["selva","#6E9A4C","#E9B44C","#A8703A"],["prata e preto","#2B2A2C","#C9CBD0","#E667A8"],["branco, verde e dourado","#FFFFFF","#7F9A6A","#CAA869"],["marsala e ros\xE9","#7B2E3A","#E3B4AE","#F4E9E1"],["p\xEAssego e creme","#F2B48C","#FBE9D6","#D98B6A"],["azul marinho e dourado","#24375A","#CAA869","#F4EFE4"],["lil\xE1s e prata","#B69AD6","#E9E2F2","#C9CBD0"],["vermelho e branco","#C2281F","#FFFFFF","#F2B9B2"],["girassol","#F2B632","#7C5A2E","#8FA35C"],["fundo do mar","#2F8FA8","#A9E0DC","#F3C98B"],["candy","#F7A8C4","#A8DDE8","#FFF0A8"],["unic\xF3rnio","#CDB4E8","#F9C1D9","#BFE6F2"],["circo","#D3342B","#F6C93C","#2E6FB7"],["neon","#EC2F8C","#38C6D9","#F4E04D"],["boho","#C9825B","#EAD7BD","#8C9A72"],["preto e dourado","#2B2A2C","#CAA869","#F4EFE4"]],Ai=(i=0,e=1,t=Ot)=>[["flor 1","flor",i],["flor 2","flor",e],["flor 3","flor",t]],Vu=i=>[0,1,2,Ot].slice(0,i).map((e,t)=>["bal\xE3o "+(t+1),"balao",e]),Op=(i,e)=>Xc(e[0])?i[1]===e[0]?i[0]:i[1]:Ot,ni={janelas:[...Ai(Ot,0,1),["tecido","painel",Ot],["janelas","madeira","#FFFFFF"]],arcoflor:Ai(Ot,0,Ot),argola:[...Ai(),["aro","metal",rs]],chuva:[["tecido","painel",0],["luzes","luz","#EEF4FF"]],ripadona:[["mesa","madeira","#8F5230"]],espelhada:[["espelho","metal","#DDE1E8"]],pedestal:[["mesa","madeira","#4A2C1E"]],tronco:[["madeira","madeira","#D9B480"]],carretel:[["vime","madeira","#C98F4E"]],comoda:[["c\xF4moda","mesa",0],["puxadores","metal",rs]],bancada:[["balc\xE3o","mesa",0],["moldura","mesa",(i,e)=>Cn(e[0],.3)],["tampo","madeira",Lp]],buque:[...Ai(),["vaso","metal",rs]],fileira:Ai(),cupulas:[["flor 1","flor",Ot],["flor 2","flor",1],["vime","madeira","#C98F4E"]],pampas:[["capim","detalhe","#E3CFA8"],["vaso","madeira","#5A3A28"]],cerejeira:[["flor 1","flor","#F2A9C0"],["flor 2","flor","#FADCE5"],["galho","madeira","#5F4030"]],love:[["letras","detalhe","#FFFFFF"]],malas:[["malas","madeira","#7A4B2C"]],estante:[["vime","madeira","#C98F4E"],["caixinha 1","detalhe",1],["caixinha 2","detalhe",Ot]],escadinha:[["estante","madeira","#FFFFFF"],["caixinha 1","detalhe",0],["caixinha 2","detalhe",1]],palco:[["pedestal","mesa",Ot]],banco:[["banco","madeira","#B0692F"],["almofada 1","detalhe",0],["almofada 2","detalhe",Ot]],croche:[["tapete","chao","#FBF6EA"]],redondo:[["painel","painel",0],["aro","metal",rs]],portal:[["painel","painel",0]],trio:[["painel do meio","painel",0],["da esquerda","painel",1],["da direita","painel",2]],arco:[["arco","painel",0]],parede:[["parede","painel",0],["moldura","painel",(i,e)=>Cn(e[0],.3)]],cortina:[["tecido","painel",0]],pergolado:[...Ai(Ot,0,1),["tecido","painel",Ot],["madeira","madeira",kc]],poa:[["fundo","painel",0],["bolinhas","painel",Op]],listras:[["listras","painel",0],["fundo","painel",Ot]],brilho:[["brilho","painel",1]],baloes:Vu(4),cacho:Vu(3),coluna:Vu(3),arcoiris:[...["#F6EDA6","#A9DCC6","#A9CDEB","#F4B79C"].map((i,e)=>["faixa "+(e+1),"balao",i]),["nuvens","balao","#FFFFFF"]],margaridas:[["p\xE9talas","balao","#FFFFFF"],["miolo","balao","#F7C531"]],vasoalto:[...Ai(),["vaso","metal",rs]],arranjo:Ai(),chao:Ai(),samambaia:[["vaso","madeira",kc]],pendentes:[["flor 1","flor",Ot],["flor 2","flor",1]],madeira:[["mesa","madeira",Lp]],cilindros:[["do meio","mesa",0],["da esquerda","mesa",1],["da direita","mesa",2]],cilindro:[["cilindro","mesa",0]],ripada:[["mesa","madeira","#B8692F"]],cilpoa:[["cilindro","mesa",0],["bolinhas","mesa",Op]],barco:[["barco","madeira","#E3C595"],["faixa de baixo","mesa",0]],vime:[["mesinha","madeira","#C08A4E"]],acrilico:[["quinas","metal",rs]],convidados:[["toalha","mesa",0],...Ai(2,0,Ot),["cadeiras","cadeira",kc]],bolo:[["andar 1 e 3","bolo",Ot],["andar 2 e 4","bolo",i=>Cn(i[0],.55)],...Ai()],doces:[["doce 1","bolo",0],["doce 2","bolo",1],["doce 3","bolo",2]],bandeja:[["doce 1","bolo",0],["doce 2","bolo",1]],velas:[["vela","detalhe","#FFF6E4"]],numero:[["caixa","detalhe",Ot],["luz","luz","#FFE3AE"]],letras:[["caixa","detalhe",Ot],["luz","luz","#FFE3AE"]],neon:[["luz","luz","#F4F8FF"]],varal:[["l\xE2mpadas","luz","#FFDFA0"],["fio","detalhe","#3B2A20"]],urso:[["urso","detalhe","#A97B4C"],["la\xE7o","detalhe",0]],lanterna:[["arma\xE7\xE3o","metal",rs],["vela","detalhe","#FFF6E4"]],globo:[["globo","metal","#D9DCE2"],["selo do disco","detalhe","#E58A3C"]],presente:[["caixa 1","detalhe",0],["caixa 2","detalhe",1],["caixa 3","detalhe",2]],cadeiras:[["cadeiras","cadeira",Ot]],passarela:[["passarela","chao",0]],tapete:[["tapete","chao",i=>Cn(i[2],.35)],["borda","chao",i=>i[0]]],xadrez:[["quadrado claro","chao",Ot],["quadrado escuro","chao",i=>Xc(i[0])?"#2B2A2C":i[0]]],sofa:[["sof\xE1","sofa",0],["almofada 1","sofa",1],["almofada 2","sofa",2]],escada:[["pratic\xE1vel","chao",i=>Cn(i[2],.5)]]},go={flor:"flores",balao:"bal\xF5es",painel:"painel",mesa:"mesas",bolo:"bolo e doces",chao:"tapete",sofa:"sof\xE1",cadeira:"cadeiras",madeira:"madeira",metal:"dourados",detalhe:"enfeites",luz:"cor da luz"},zp=(i,e)=>i==="flor"||i==="balao"?[e,Cn(e,.28),ti(e,.86),e,e]:[e];function Wp(i,e,t){let n=[],s={};return ni[i.id].forEach(([,r,a],o)=>{let l=s[r]=(s[r]??-1)+1,c=typeof i.c=="string"&&ni[i.id][0][1]===r?zp(r,i.c)[l]:Array.isArray(i.c)?i.c[o]:null;n[o]=c||t[r]&&zp(r,t[r])[l]||(typeof a=="number"?e[a]||e[0]:typeof a=="function"?a(e,n):a)}),n.map(r=>r.toUpperCase())}var Xp=i=>[Cn(i,.62),Cn(i,.32),i,ti(i,.66),ti(i,.38)],qp=new Set([os,ls,hn,Hu]),Xu=[["branco","#FFFFFF"],["creme","#F1E4CC"],["rosa","#EFB6BF"],["rosa pink","#D9327C"],["vermelho","#C2281F"],["marsala","#7B2E3A"],["terracota","#A4563A"],["laranja","#E58A3C"],["amarelo","#F6C945"],["dourado","#CAA869"],["verde claro","#B7CFA0"],["verde oliva","#7C8A5C"],["verde escuro","#3F5B3C"],["aqua","#8FD0CF"],["azul claro","#A9CDEB"],["azul","#3E78C9"],["lavanda","#B9A4D0"],["roxo","#7E5CA3"],["prata","#C9CBD0"],["preto","#2B2A2C"]],o5=Object.fromEntries(Fp.map(i=>[i.id,i])),Is=[...Dp,...[{id:"f-lago",real:1,n:"verde oliva no lago",t:"casamento",ig:"reel/DR4dqrPjlud",pal:0,amb:"sala",gc:{painel:"#6E7A4E",flor:"#FFFFFF"},l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",-.1,-.7],["bolo",-.35,-.72],["arranjo",.45,-.75,0,1.15],["arranjo",-.95,-.75],["doces",.15,-.5,0,.75],["samambaia",-.75,-.1,0,1.1],["samambaia",-.1,-.05,40,.9],["lanterna",.55,.1],["vime",1.35,.05,0,1.1],["bandeja",1.35,.1,15,.9],["arranjo",1.5,-.05,0,.6],["ripada",-1.75,-.35],["doces",-1.75,-.35,0,.6],["tapete",-.9,.75,0,.6]]},{id:"f-altar",real:1,n:"altar embaixo da \xE1rvore",t:"casamento",ig:"reel/DR4dqrPjlud",pal:7,amb:"jardim",gc:{flor:"#FFFFFF",chao:"#5E7A3C"},l:[["pergolado",0,-1.4],["madeira",0,-1.2,0,.5],["arranjo",0,-1.2,0,1.1],["samambaia",-.35,-1.05,0,.45],["passarela",0,1.1],["cadeiras",-1.75,.4],["cadeiras",1.75,.4],["cadeiras",-1.75,1.35],["cadeiras",1.75,1.35],["arranjo",-.8,0,0,.8],["arranjo",.8,0,0,.8],["arranjo",-.8,1.2,0,.8],["arranjo",.8,1.2,0,.8]]},{id:"f-rosa",real:1,n:"rosa, branco e madeira",t:"casamento",pal:2,amb:"sala",gc:{painel:"#FBF8F2"},l:[["cortina",0,-1.6],["pendentes",0,-1.2],["madeira",0,-.75,0,1.1],["bolo",.15,-.78,0,1.05],["vasoalto",-1,-.8,0,.75],["vasoalto",1.05,-.8,0,.75],["doces",-.45,-.6,0,.9],["velas",.55,-.55,0,.9],["bandeja",.1,-.42,0,.8],["vime",-.95,.1],["arranjo",-.95,.1,0,.8],["vime",.75,.2,0,1.15],["bandeja",.75,.25,10],["arranjo",.1,.1],["samambaia",-1.75,.05],["samambaia",1.65,.05]]},{id:"f-arca",real:1,n:"arca de No\xE9",t:"infantil",ig:"p/DLILJJXsVy5",pal:5,amb:"sala",gc:{painel:"#8FB4DE",mesa:"#9CC4E8"},l:[["cortina",0,-1.75,0,1.1],["portal",0,-1.45,0,.95],["baloes",-.75,-1.25,0,.85],["arcoiris",1.15,-1.3,0,.85],["barco",0,-.55],["bolo",0,-.55,0,.9],["arranjo",-.7,-.6,0,.85],["arranjo",.7,-.6,0,.85],["bandeja",-.32,-.4,0,.7],["bandeja",.32,-.4,0,.7],["cilindro",-1.75,-.4],["urso",-1.75,-.4,15,.7],["numero",-1.75,.1,8,.7,"1"],["acrilico",1.75,-.45],["urso",1.75,-.45,-15,.6],["urso",-.85,.35,20,.8],["urso",.95,.35,-20,.7],["coluna",2.45,-.95,0,.85]]},{id:"f-bolinha",real:1,n:"vermelho de bolinha",t:"infantil",pal:9,amb:"sala",gc:{painel:"#D3281F",balao:"#D3281F",mesa:"#D3281F",flor:"#B5201A",chao:"#A81E19"},l:[["cortina",0,-1.75,0,1.15,"","#EDEBE6"],["tapete",0,.15,0,1.4,"",["#A81E19","#FFFFFF"]],["portal",-1.45,-1.25,0,.8,"","#FFFFFF"],["poa",-.45,-1.2,0,.95],["listras",1.2,-1.2,0,.95],["baloes",-.35,-1.05,0,.92],["margaridas",-.95,-.85,0,.8,"",["#FFFFFF","#F7C531"]],["margaridas",1.5,-.85,0,.7,"",["#FFFFFF","#F7C531"]],["cilpoa",-1.55,-.2],["cilpoa",-.85,-.35,0,1.1],["acrilico",.3,-.5],["bolo",.3,-.5,0,.95],["cilindro",1.05,-.35,0,1.1,"","#2B2A2C"],["urso",-.85,-.35,10,.55],["urso",1.05,-.35,-10,.55],["doces",-1.55,-.2,0,.55],["numero",.1,.45,0,.65,"3"]]},{id:"f-amarelo",real:1,n:"amarelo, azul e laranja",t:"infantil",pal:9,amb:"sala",gc:{chao:"#3A43A8"},l:[["cortina",0,-1.7,0,1.1,"","#EDEBE6"],["redondo",-.75,-1.25,0,.95,"","#F8D22E"],["portal",.55,-1.3,0,.9,"","#E0662B"],["baloes",.1,-1.1,0,.9],["acrilico",-.35,-.35],["bolo",-.35,-.35,0,.85],["cilindro",-1.35,-.05,0,.85,"","#EE8A35"],["cilindro",.75,-.05,0,.95,"","#F6C22F"],["cilindros",1.75,-.7,0,.8,"","#8FA9E6"],["doces",-1.35,-.05,0,.5],["doces",.75,-.05,0,.5],["samambaia",.2,.35,0,.8],["samambaia",1.6,.2,0,.8],["numero",-.35,.35,0,.8,"5"],["tapete",0,.4,0,1.45]]},{id:"f-disco",real:1,n:"noite de disco, anos 80",t:"adulto",pal:11,amb:"sala",gc:{mesa:"#2B2A2C",painel:"#2B2A2C"},l:[["cortina",0,-1.8,0,1.15,"","#EADFC8"],["xadrez",0,.2],["brilho",-1.05,-1.4,0,1,"","#D3D6DC"],["portal",.05,-1.25,0,1.05],["portal",1,-1.45,0,.85,"","#C9CBD0"],["coluna",-1.9,-.95],["coluna",1.95,-.95],["cilindro",.05,-.3,0,1,"","#F4F2EE"],["bolo",.05,-.3,0,.8],["cilindro",-.75,-.15,0,.85],["cilindro",.85,-.1,0,.75],["doces",-.75,-.15,0,.5],["doces",.85,-.1,0,.45],["acrilico",1.4,-.5],["acrilico",-1.4,-.5],["globo",1.45,.25,-10,.95],["globo",-1.5,.3,12,.95],["numero",.05,.4,0,.75,"60"]]},{id:"f-lavanda",post:1,n:"verde com lavanda",t:"casamento",ig:"p/DcQizyIkYb6",pal:1,amb:"sala",gc:{painel:"#8FA37C"},l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",0,-.7],["bolo",0,-.72,0,1.05],["vasoalto",-1.45,-.85],["vasoalto",1.45,-.85],["arranjo",-.7,-.72],["arranjo",.7,-.72],["chao",-.55,0,0,.85],["chao",.55,0,20,.85],["ripada",-2.15,-.1,0,.9],["ripada",2.15,-.1,0,.9],["doces",-2.15,-.1,0,.6],["doces",2.15,-.1,0,.6],["lanterna",-1.2,.35],["lanterna",1.2,.35,180]]},{id:"f-pink",post:1,n:"rosa pink",t:"casamento",ig:"p/DdCMIAZoInV",pal:3,amb:"sala",gc:{painel:"#FBF8F2",flor:"#D9327C"},l:[["cortina",0,-1.6],["trio",0,-1.3,0,1,"","#F6B6CF"],["cilindros",0,-.5,0,1.05,"","#FFFFFF"],["bolo",0,-.5],["doces",-.82,-.37,0,.6],["velas",.78,-.33],["vasoalto",-1.75,-.55],["vasoalto",1.75,-.55],["chao",-1,.3,0,.9],["chao",1,.3,30,.9]]},{id:"f-mar",post:1,n:"altar de frente pra \xE1gua",t:"casamento",ig:"p/DZc7XxwjkGx",pal:6,amb:"jardim",gc:{flor:"#FFFFFF"},l:[["arco",0,-1.2,0,1.05,"","#FFFFFF"],["chao",-1.05,-.95,0,1.1],["chao",1.05,-.95,20,1.1],["vasoalto",-1.65,-.9],["vasoalto",1.65,-.9],["passarela",0,1.1,0,1,"","#F1E4CC"],["cadeiras",-1.75,.6],["cadeiras",1.75,.6],["cadeiras",-1.75,1.5],["cadeiras",1.75,1.5],["samambaia",-.75,-.6,0,.8],["samambaia",.75,-.6,0,.8]]},{id:"f-serenity",post:1,n:"azul serenity",t:"15 anos",ig:"p/DOQnr71jofO",pal:5,amb:"sala",l:[["cortina",0,-1.7,0,1,"","#FFFFFF"],["redondo",0,-1.4,0,1.05],["coluna",-1.35,-1.15,0,.95],["cilindros",0,-.45],["bolo",0,-.45],["doces",-.78,-.33,0,.55],["arranjo",.74,-.29,0,.8],["vasoalto",1.6,-.6],["velas",-.3,.35,0,1.3],["chao",1.05,.25,0,.85]]},{id:"madeira",n:"mesa de madeira com verde",t:"casamento",pal:0,amb:"sala",l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",0,-.7],["bolo",.1,-.72],["arranjo",-.72,-.72],["arranjo",.82,-.75],["doces",-.35,-.52,0,.8],["samambaia",-.6,-.15],["samambaia",.5,-.1,60,.85],["ripada",-1.75,-.3],["ripada",-2.3,.35,0,.85],["bandeja",-1.75,-.3,20],["tapete",.1,.5,0,.75]]},{id:"cerimonia",n:"cerim\xF4nia no jardim",t:"casamento",pal:7,amb:"jardim",l:[["pergolado",0,-1.4],["madeira",0,-1.35,0,.55],["arranjo",0,-1.35],["passarela",0,1.1],["cadeiras",-1.75,.4],["cadeiras",1.75,.4],["cadeiras",-1.75,1.35],["cadeiras",1.75,1.35],["chao",-1.55,-1,0,.8],["chao",1.55,-1,0,.8],["arranjo",-.8,.9,0,.9],["arranjo",.8,.9,0,.9]]},{id:"quinze",n:"noite de 15 anos",t:"15 anos",pal:5,amb:"noite",l:[["cortina",0,-1.7],["trio",0,-1.35],["cilindros",0,-.55],["bolo",0,-.55],["doces",-.78,-.43,0,.55],["bandeja",.74,-.39,0,.9],["vasoalto",-1.75,-.5],["vasoalto",1.75,-.5],["numero",1.45,.45,-14,.95,"15"],["chao",-1.35,.25,0,.8],["velas",-.3,.3,0,1.4],["velas",.55,.25,40,1.2]]},{id:"infantil",n:"festa de crian\xE7a",t:"infantil",pal:8,amb:"sala",l:[["redondo",.1,-1.35],["portal",-1.35,-1.2,0,.85],["baloes",0,-1.1],["cilindros",0,-.35],["bolo",0,-.35,0,.9],["urso",-.78,-.23,14,.75],["doces",.74,-.19,0,.5],["numero",1.65,.1,-12,.9,"1"],["presente",-1.6,.2,18],["cacho",2,-.75,0,.85],["tapete",0,.55,0,.85],["urso",1.05,.55,-30]]},{id:"empresa",n:"jantar de empresa",t:"empresa",pal:7,amb:"sala",l:[["arco",0,-1.8],["vasoalto",-1.3,-1.6],["vasoalto",1.3,-1.6],["convidados",-1.7,.1],["convidados",1.7,.1],["convidados",0,1.35,30],["samambaia",-2.7,-1.5,0,1.2],["samambaia",2.7,-1.5,0,1.2]]},{id:"lounge",n:"lounge pra receber",t:"empresa",pal:4,amb:"noite",l:[["parede",0,-1.6],["sofa",0,-.7],["tapete",0,.2,0,1.05],["ripada",0,.35,0,.8],["velas",-.05,.35,0,.9],["vasoalto",-1.4,-1],["samambaia",1.45,-.9,0,1.2],["pendentes",0,-.9]]}].map(i=>o5[i.id]||i)];var Zp=11,zt=()=>(Zp=Zp*16807%2147483647)/2147483647,$r=(i,e,t,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new yi(r);return a.colorSpace=nn,a.wrapS=a.wrapT=_s,a.repeat.set(n,s),a.anisotropy=4,a},Un=i=>new kn({roughness:.95,...i}),_o=(i,e,t,n=0,s=0,r=0)=>{let a=new ht(new Xt(i,e).rotateX(-Math.PI/2),t);return a.position.set(n,s,r),a.receiveShadow=!0,a},Yp=(i,e,t,n)=>{let s=new ht(new Xt(i,e),t);return s.position.set(0,e/2,n),s.receiveShadow=!0,s},jp=(i,e,t,n)=>(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a);for(let o=0;o<t;o++)s.fillStyle=e[o%e.length],s.globalAlpha=.25+zt()*.5,s.fillRect(zt()*r,zt()*a,n[0],n[1]);s.globalAlpha=1},$p=(i,e,t)=>(n,s,r)=>{let a=(t?s:r)/e;for(let o=0;o<e;o++){n.fillStyle=i[o%i.length],t?n.fillRect(o*a,0,a,r):n.fillRect(0,o*a,s,a),n.globalAlpha=.1,n.fillStyle="#2b1609";for(let l=0;l<16;l++)t?n.fillRect(o*a+zt()*a,zt()*r,1.5,40+zt()*200):n.fillRect(zt()*s,o*a+zt()*a,40+zt()*200,1.5);n.globalAlpha=.55,t?n.fillRect(o*a,0,2.5,r):n.fillRect(0,o*a,s,2.5),n.globalAlpha=1}};function xo(i,e,t,n,s=0,r=1){let a=new sn(1,24,18),o=a.attributes.position;for(let u=0;u<o.count;u++){let d=1+Math.sin(o.getX(u)*9)*Math.cos(o.getY(u)*8+o.getZ(u)*7)*.09+Math.sin(o.getX(u)*23+2)*Math.cos(o.getY(u)*21)*Math.sin(o.getZ(u)*19)*.07;o.setXYZ(u,o.getX(u)*d,o.getY(u)*d,o.getZ(u)*d)}a.computeVertexNormals();let l=new jn(a,Un({color:"#fff"}),i),c=new _t,h=new Ge;for(let u=0;u<i;u++){let d=(.9+zt()*1.5)*r;c.compose(new P(-t/2+u/i*t+zt()*1.4,s+d*(.45+zt()*.75),e-zt()*3),new yt().setFromEuler(new Ct(zt()*6,zt()*6,0)),new P(d*1.15,d,d)),l.setMatrixAt(u,c),l.setColorAt(u,h.set(n[u%n.length]))}return l}var qc=["#5F7F48","#75955A","#4C6B3A","#86A268"];function l5(i){let e=new Ws(.007,.075,3);e.translate(0,.035,0);let t=new jn(e,Un({color:"#fff"}),i),n=new _t,s=new Ge;for(let r=0;r<i;r++){let a=.6+zt()*.9;n.compose(new P((zt()-.5)*11,0,-4+zt()*8.5),new yt().setFromEuler(new Ct((zt()-.5)*.9,zt()*6,(zt()-.5)*.9)),new P(1,a,1)),t.setMatrixAt(r,n),t.setColorAt(r,s.set(["#7FA050","#6B8E42","#93B061"][r%3]))}return t.receiveShadow=!0,t}function qu(i,e,t,n){let s=new It,r=Un({color:"#8A6E50"}),a=new vi(new P(0,0,0),new P(n*.15,t*.55,0),new P(n*.9,t,0)),o=new ht(new zn(a,18,.085,8),r);o.castShadow=!0,s.add(o);let l=[],c=new sn(1,5,4);c.scale(.13,.04,1),c.translate(0,0,.9);for(let u=0;u<13;u++){let d=u/13*6.283;for(let f=0;f<13;f++){let p=f/13,x=.45-p*1.25;for(let g of[-1,1]){let m=new yt().setFromEuler(new Ct(-x+.3,d+g*.75,0,"YXZ"));l.push(new _t().compose(new P(n*.9+Math.sin(d)*p*1.7,t+Math.sin(.5)*p*1.1-p*p*1.35,Math.cos(d)*p*1.7),m,new P().setScalar(.3*(1.1-p*.55))))}}}let h=new jn(c,Un({color:"#6A8C46"}),l.length);return l.forEach((u,d)=>h.setMatrixAt(d,u)),h.castShadow=!0,s.add(h),s.position.set(i,0,e),s}function Jp(i,e,t=160,n=70){let s=new Xt(t,n,150,90).rotateX(-Math.PI/2),r=s.attributes.position;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getZ(o);r.setY(o,Math.sin(c*.9+Math.sin(l*.17)*1.6)*.06+Math.sin(l*.6+c*1.7)*.035)}s.computeVertexNormals();let a=new ht(s,Un({color:e,roughness:.22,metalness:.15}));return a.position.set(0,-.12,i-n/2),a}var yo={praia(){let i=Un({map:$r(512,512,jp("#D8C29C",["#C4AB80","#EADBBE","#B1976C"],5200,[2,2]),14,14)}),e=new Xt(70,13,90,40).rotateX(-Math.PI/2),t=e.attributes.position;for(let o=0;o<t.count;o++){let l=t.getZ(o),c=t.getX(o),h=Math.max(0,Math.hypot(c,l+1)-3.6);t.setY(o,Math.min(1,h*.25)*(Math.sin(c*1.1)*Math.cos(l*1.6)*.05)-Math.max(0,-l-3.6)*.045)}e.computeVertexNormals();let n=new ht(e,i);n.position.z=.5,n.receiveShadow=!0;let s=new ht(new Xt(70,.5,140,1).rotateX(-Math.PI/2),Un({color:"#FFFFFF",transparent:!0,opacity:.85})),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,r.getZ(o)*(.6+Math.sin(r.getX(o)*2.1)*.35)+Math.sin(r.getX(o)*.55)*.22);s.position.set(0,-.015,-5.1);let a=s.clone();return a.position.set(3,-.03,-7.2),a.scale.set(1,1,.5),[n,_o(90,20,i,0,-.02,13),Jp(-5,"#4FA3B5"),s,a,qu(-4.6,-3,4.6,1),qu(5.4,-4.2,5.4,-1),qu(-6.6,-4.6,5.6,1)]},gramado(){let i=Un({map:$r(512,512,jp("#7C9A50",["#6A8842","#8FAE60","#587538","#A3BC73"],7e3,[2,5]),26,26)});return[_o(110,110,i),l5(5200),xo(190,-13,60,qc,0,.95),xo(60,-14,60,qc,1.6,.9),xo(34,-9.5,44,["#6F8F52","#809F5E"],-.35,.55),Yp(80,.9,Un({color:"#D9D3C6"}),-9)]},deck(){let i=Un({map:$r(1024,512,$p(["#8D6B4F","#9B7859","#84634A","#A3805F"],12),2.2,1.6),roughness:.8}),e=Un({color:"#4A2F20",roughness:.7}),t=[_o(13,8.4,i,0,0,.8),Jp(-3.2,"#6F9CA3",120,26),xo(230,-27,74,qc,-.2,1.05),xo(80,-28,74,qc,1.7,1)];for(let s=0;s<=8;s++){let r=new ht(new xn(.09,1.02,.09),e);r.position.set(-5.6+s*1.4,.51,-2.75),r.castShadow=!0,t.push(r)}for(let s of[.38,.68,1.02]){let r=new ht(new xn(11.4,.06,.07),e);r.position.set(0,s,-2.75),r.castShadow=!0,t.push(r)}for(let s of[-3.3,3.3]){let r=new ht(new xn(.18,4,.18),e);r.position.set(s,2,-2.6),r.castShadow=!0,t.push(r)}let n=new ht(new xn(12,.2,.2),e);return n.position.set(0,3.45,-2.6),t.push(n),t},madeira(){return[_o(26,26,Un({map:$r(512,512,(i,e,t)=>{i.fillStyle="#DDD3C4",i.fillRect(0,0,e,t),i.strokeStyle="#B9AD9B",i.lineWidth=3,i.strokeRect(0,0,e,t),i.globalAlpha=.12;for(let n=0;n<40;n++)i.fillStyle=n%2?"#fff":"#a89a84",i.beginPath(),i.ellipse(zt()*e,zt()*t,60,12,zt()*3,0,7),i.fill()},34,34),roughness:.55})),Yp(26,7.5,Un({map:$r(1024,1024,$p(["#B87A45","#A96C3A","#C58A53","#B0733F","#9F6433","#BD8049"],12),3.4,3.6),roughness:.75}),-2.55)]},cortinas(){let i=new Xt(16,5,700,1),e=i.attributes.position;for(let n=0;n<e.count;n++)e.setZ(n,Math.sin(e.getX(n)*15)*.055+Math.sin(e.getX(n)*6.1)*.05);i.computeVertexNormals();let t=new ht(i,Un({color:"#F5EFE3",side:qt}));return t.position.set(0,2.5,-2.4),t.receiveShadow=!0,[_o(26,26,Un({map:$r(512,512,(n,s,r)=>{n.fillStyle="#E6E1D8",n.fillRect(0,0,s,r),n.strokeStyle="#C6BFB2",n.lineWidth=2,n.strokeRect(0,0,s,r)},34,34),roughness:.42})),t]}},c5=[["#4F93D6","#BBD9EE","#EAF3F7"],["#6A7FB5","#E9A98C","#FFD9A3"],["#070D22","#141E42","#2C3763"]];function Kp(){let i=new sn(95,32,24),e=i.attributes.position.count;i.setAttribute("color",new gn(new Float32Array(e*3),3));let t=new ht(i,new Dn({vertexColors:!0,side:rn,fog:!1})),n=new Rt,s=[];for(let a=0;a<420;a++){let o=zt()*6.283,l=.06+zt()*.9;s.push(Math.cos(o)*Math.sqrt(1-l*l)*88,l*88,-Math.abs(Math.sin(o))*Math.sqrt(1-l*l)*88)}n.setAttribute("position",new rt(s,3));let r=new Hs(n,new vs({color:"#DDE6FF",size:1.6,sizeAttenuation:!1}));return r.raycast=()=>{},t.add(r),t.userData.pinta=a=>{let[o,l,c]=c5[a].map(f=>new Ge(f)),h=i.attributes.position,u=i.attributes.color,d=new Ge;for(let f=0;f<e;f++){let p=Math.max(0,h.getY(f)/95);p<.16?d.copy(c).lerp(l,p/.16):d.copy(l).lerp(o,Math.min(1,(p-.16)/.5)),u.setXYZ(f,d.r,d.g,d.b)}u.needsUpdate=!0,r.visible=a===2},t}function h5(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");if(t.fillStyle=i==="jardim"?"#cfc7b4":i==="noite"?"#fff":"#8d8478",t.fillRect(0,0,512,512),i==="sala"){t.filter="blur(5px)",t.fillStyle="#fff";for(let s=0;s<2;s++){let r=100+s*165;for(let a=0;a<4;a++)t.fillRect(r,210+a*66,145,56);t.beginPath(),t.arc(r+72.5,200,72.5,Math.PI,0),t.fill()}t.filter="blur(7px)",t.fillStyle="#8d8478cc";for(let s=0;s<26;s++)t.save(),t.translate(60+s*61%180,60+s*97%300),t.rotate(s),t.beginPath(),t.ellipse(0,0,34,8,0,0,7),t.fill(),t.restore()}if(i==="jardim"){t.filter="blur(9px)",t.fillStyle="#fff";for(let s=0;s<90;s++)t.beginPath(),t.ellipse(s*137%512,s*211%512,18+s%24,12+s%15,s,0,7),t.fill()}if(i==="noite"){let s=t.createRadialGradient(256,256,20,256,256,256);s.addColorStop(0,"#fff"),s.addColorStop(.6,"#cbb"),s.addColorStop(1,"#221"),t.fillStyle=s,t.fillRect(0,0,512,512)}let n=new yi(e);return n.colorSpace=nn,n}var Jr={sala:{n:"sal\xE3o claro",chao:"#E3D2B7",par:"#F1E7D8",sol:"#FFE6C2",f:235,pos:[5.2,6.4,6.6],ceu:"#FFF6E8",solo:"#D9C4A2",h:.95,env:.42,exp:1.02},jardim:{n:"jardim",chao:"#8FA36B",par:"#DCE8E4",sol:"#FFE3B0",f:330,pos:[-6,7.5,5.5],ceu:"#E8F4FF",solo:"#8FA36B",h:1.25,env:.5,exp:1.02},praia:{n:"praia",fora:1,chao:"#EAD9B8",par:"#CFE3EE",sol:"#FFEFD2",f:215,pos:[-5.5,7.5,5.5],ceu:"#DDEEFF",solo:"#D9C39B",h:.9,env:.36,exp:.92,liso:1},gramado:{n:"gramado",fora:1,chao:"#7C9A50",par:"#CFE3EE",sol:"#FFEFD2",f:235,pos:[-6,7.5,5],ceu:"#DDEEFF",solo:"#7C9A50",h:.85,env:.36,exp:.95,liso:1},deck:{n:"deck no rio",fora:1,chao:"#8D6B4F",par:"#CFE3EE",sol:"#FFEBC8",f:235,pos:[5.6,7,5.4],ceu:"#DDEEFF",solo:"#8D6B4F",h:.85,env:.38,exp:.95,liso:1},madeira:{n:"parede de madeira",chao:"#DDD3C4",par:"#B87A45",sol:"#FFE6C2",f:230,pos:[5.2,6.4,6.6],ceu:"#FFF3E0",solo:"#C9A67C",h:.95,env:.42,exp:1.02},cortinas:{n:"sal\xE3o com cortina",chao:"#E6E1D8",par:"#F5EFE3",sol:"#FFEACB",f:165,pos:[5.2,6.4,6.6],ceu:"#FFF8EC",solo:"#CFC4B2",h:.72,env:.34,exp:.98,liso:1},noite:{n:"sal\xE3o \xE0 noite",chao:"#8A6B52",par:"#6A4F3E",sol:"#FFD9A0",f:240,pos:[2.4,7,6.4],ceu:"#FFDDB0",solo:"#3A2B22",h:.55,env:.3,exp:1.12}},Zc=[["dia",1,1,1,null,1,.32],["fim de tarde",.95,.62,.7,"#FF9E4F",1.04,1],["noite",.16,.26,.3,"#A9BCF0",1.16,1.9]];function e0(i,{fixo:e=!1,dpr:t}={}){let n=new Rc({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.setPixelRatio(t||Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Js,n.toneMapping=ja;let s=new xs,r=new mn(32,1,.1,200),a=new Vr(n);s.environment=a.fromScene(new Nc,.04).texture,r.position.set(.7,1.7,7.1);let o=new ka("#fff","#ccc",1),l=new Ga("#fff",200,0,.52,.7,1.6);l.castShadow=!0,l.shadow.mapSize.set(e?2048:1536,e?2048:1536),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.camera.near=2,l.shadow.camera.far=18,l.target.position.set(0,.8,-.4),s.add(o,l,l.target);let c=[[14,0]];for(let L=0;L<=14;L++){let Z=L/14*Math.PI/2;c.push([-2.35-Math.sin(Z)*.5,.5-Math.cos(Z)*.5])}c.push([-2.85,7]);let h=new Xt(26,1,1,c.length-1),u=h.attributes.position,d=new Float32Array(u.count*3);for(let L=0;L<c.length;L++)for(let Z=0;Z<2;Z++)u.setXYZ(L*2+Z,Z?13:-13,c[L][1],c[L][0]);h.computeVertexNormals(),h.setAttribute("color",new gn(d,3));let f=new ht(h,new kn({vertexColors:!0,roughness:.95,side:qt}));f.receiveShadow=!0,s.add(f);let p=new It;s.add(p);{let L=new sn(1,20,14),Z=L.attributes.position;for(let se=0;se<Z.count;se++){let ye=1+Math.sin(Z.getX(se)*11)*Math.cos(Z.getY(se)*10+Z.getZ(se)*9)*.055;Z.setXYZ(se,Z.getX(se)*ye,Z.getY(se)*ye,Z.getZ(se)*ye)}L.computeVertexNormals();let E=new jn(L,new kn({color:"#fff",roughness:1}),220),H=new _t,ee=new Ge;for(let se=0;se<220;se++){let ye=.3+se*37%50/170,Ee=se%5;H.compose(new P(-8+se*.073,.15+Ee*.42+Math.sin(se*.3)*.12,-2.5+se*53%20/90),new yt().setFromEuler(new Ct(se,se*2,0)),new P(ye,ye,ye*.5)),E.setMatrixAt(se,H),E.setColorAt(se,ee.set(["#6F8F57","#86A468","#5C7B47"][se%3]))}E.receiveShadow=!0,p.add(E)}let x=new It;s.add(x);let g={},m=null,S=new ht(new Xt(40,40).rotateX(-Math.PI/2),new Dr({opacity:.42})),T=new ht(new Xt(40,12),new Dr({opacity:.2}));T.position.set(0,6,-2.2),S.receiveShadow=T.receiveShadow=!0,S.visible=T.visible=!1,s.add(S,T);let b=Array.from({length:e?6:innerWidth<700?4:6},()=>{let L=new js("#fff",0,6,1.7);return s.add(L),L}),D=Object.keys(go),y={hora:0,luz:!0,esp:null,amb:"sala",pal:0,cores:Ti[0].slice(1),itens:[],gc:{}},_=new It;s.add(_);let A={},U=new ht(new Na(.94,1,64).rotateX(-Math.PI/2),new Dn({color:"#5A4334",transparent:!0,opacity:.8,depthTest:!1}));U.renderOrder=9,U.visible=!1,s.add(U);let N=!1,W=null,$=()=>{},O=!0,K=[],ne=new P,ue=()=>{O=!0};function ie(L,Z=y.hora){let E=L==="foto"&&y.esp;L==="foto"&&!E&&(L="sala"),!E&&y.esp&&(y.esp=null),y.amb=L,y.hora=Z;let H=Jr[E?"sala":L],ee=Zc[Z],se=new Ge(H.chao),ye=new Ge(H.par);for(let Re=0;Re<c.length;Re++){let Me=hi.smoothstep(Re,1,c.length-2),He=se.clone().lerp(ye,Me);for(let Be=0;Be<2;Be++)d.set([He.r,He.g,He.b],(Re*2+Be)*3)}h.attributes.color.needsUpdate=!0,yo[L]&&!g[L]&&(g[L]=new It,g[L].add(...yo[L]()),x.add(g[L])),Object.entries(g).forEach(([Re,Me])=>Me.visible=Re===L),f.visible=!yo[L]&&!E,p.visible=L==="jardim",H.fora&&!m&&(m=Kp(),s.add(m)),m&&(m.visible=!!H.fora,H.fora&&m.userData.pinta(Z)),s.background=E?null:Z&&!H.fora?ye.clone().multiplyScalar(Z===2?.12:.8):ye,n.setClearColor(0,0),S.visible=T.visible=!!E,i.style.background=E?`url(${E===!0?y.esp.url:E.url}) center/100% 100%`:"",l.color.set(ee[4]||H.sol),ee[4]&&Z===1&&l.color.lerp(new Ge(H.sol),.35);let Ee=Z===2&&(H.fora||L==="jardim")?.42:1;if(l.intensity=H.f*ee[1]*Ee,l.position.set(...H.pos),Z===1&&(l.position.y*=.62),l.map=H.liso||E?null:A[L]||=h5(yo[L]?"sala":L),o.color.set(H.ceu),Z&&o.color.lerp(new Ge(Z===1?"#FFC79A":"#8FA3DA"),.5),o.groundColor.set(H.solo),o.intensity=H.h*ee[2]*Ee,s.environmentIntensity=H.env*ee[3]*Ee,n.toneMappingExposure=H.exp*ee[5],E){let Re=y.esp;n.toneMappingExposure*=hi.clamp(.52+Re.claro*.9,.55,1.25),o.color.lerp(new Ge(Re.tom),.55),ge()}he(),s.traverse(Re=>{Re.material?.map}),gt(),ue()}function he(){let L=[],Z=new P,E=Zc[y.hora][6]*(y.amb==="noite"?1.3:y.hora===2&&(Jr[y.amb]?.fora||y.amb==="jardim")?1.9:1);y.luz&&_.traverse(ee=>{ee.userData.pl&&(ee.getWorldPosition(Z),L.push([Z.clone(),ee.userData.pl]))});let H=[];L.sort((ee,se)=>se[1].f-ee[1].f).forEach(ee=>{H.length<b.length&&!H.some(se=>se[0].distanceTo(ee[0])<.7)&&H.push(ee)}),b.forEach((ee,se)=>{let ye=H[se];ee.intensity=ye?ye[1].f*1.5*E:0,ye&&(ee.position.copy(ye[0]),ee.color.set(ye[1].cor))})}function X(L){y.luz=L,Wu(L),y.itens.forEach(F),v()}function ge(){let L=y.esp,Z=Math.tan(r.fov*Math.PI/360),E=L.olho,H=Math.atan(L.yf*Z),ee=Math.atan(L.yc*Z),se=-ee+.002,ye=-H-.002;for(let He=0;He<40;He++){let Be=(se+ye)/2;Math.tan(-(Be+H))*(L.alt-E)-Math.tan(Be+ee)*E>0?se=Be:ye=Be}let Ee=(se+ye)/2,Re=hi.clamp(E/Math.tan(Math.max(.01,-(Ee+H))),1.5,30),Me=L.giro*Math.PI/180;r.position.set(Math.sin(Me)*Re-L.lado,E,-2.2+Math.cos(Me)*Re),r.rotation.set(Ee,Me,0,"YXZ"),L.dist=Re,r.updateMatrixWorld(),ue()}function Te(L){if(!L){y.esp=null,ie("sala"),r.position.set(.7,1.7,7.1);return}y.esp={yf:-.35,yc:.75,alt:2.8,olho:1.5,giro:0,lado:0,claro:.6,tom:"#fff",f35:26,...y.esp,...L};let Z=y.esp;r.fov=2*Math.atan(18/Z.f35*Z.h/Math.max(Z.w,Z.h))*180/Math.PI,r.aspect=Z.w/Z.h,r.updateProjectionMatrix(),ie("foto")}let Fe=(L,Z,E)=>{let H=document.createElement("canvas");H.width=Z,H.height=E;let ee=H.getContext("2d");return ee.drawImage(y.esp.img,0,0,Z,E),ee.drawImage(i,0,0,Z,E),H.toDataURL("image/jpeg",.92)},je=(L,Z)=>y.esp?y.esp.w>y.esp.h?[1600,Math.round(1600*y.esp.h/y.esp.w)]:[Math.round(1600*y.esp.w/y.esp.h),1600]:[L,Z],pe=new Wa,Ce=new P(0,-1,0);function J(L){let Z=$t[L.id];if(Z.teto)return 0;let E=y.itens.filter(ee=>ee!==L&&($t[ee.id].sobe||Z.pousa&&$t[ee.id].g==="mesas")).map(ee=>ee.o);if(!E.length||Z.sobe)return 0;pe.set(new P(L.x,3.4,L.z),Ce);let H=pe.intersectObjects(E,!0).filter(ee=>!ee.object.isInstancedMesh)[0];return H?H.point.y:0}function ae(L){L.o.position.set(L.x,J(L)+(L.y||0),L.z),L.o.rotation.y=L.r*Math.PI/180,L.o.scale.setScalar(L.s)}let v=()=>{y.itens.filter(L=>$t[L.id].sobe).forEach(ae),_.updateMatrixWorld(!0),y.itens.filter(L=>!$t[L.id].pousa&&!$t[L.id].sobe).forEach(ae),_.updateMatrixWorld(!0),y.itens.filter(L=>$t[L.id].pousa).forEach(ae),_.updateMatrixWorld(!0),he(),ce(),ue()},R=L=>Wp(L,y.cores,y.gc),w=L=>{_.remove(L),L.traverse(Z=>{Z.geometry&&!qp.has(Z.geometry)&&Z.geometry.dispose(),Z.isInstancedMesh&&Z.dispose()})};function F(L){L.o&&w(L.o),L.o=Hp(L.id,R(L),{txt:L.txt}),L.o.traverse(Z=>Z.userData.it=L),_.add(L.o)}function oe(L,Z={},E){let H=$t[L];if(!H)return;let ee={id:L,x:0,z:H.g==="fundo"?-1.4:.6,r:0,s:1,...H.num?{txt:H.txt}:{},...Z};if(!E&&!ee.c){let se={};ni[L].forEach(([,ye],Ee)=>{let Re=se[ye]=(se[ye]??-1)+1;if(!["flor","balao","mesa","cadeira","madeira","metal"].includes(ye)||!y.itens.some(He=>ni[He.id].some((Be,Le)=>Be[1]===ye&&Array.isArray(He.c)&&He.c[Le])))return;let Me=me(ye);(ee.c||=[])[Ee]=Me[Re%Me.length]})}return F(ee),y.itens.push(ee),E||(v(),ee.o.userData.t0=performance.now(),K.push(ee),C(ee)),ee}function ce(){if(!W){U.visible=!1;return}let L=$t[W.id].larg*W.s/2;U.scale.setScalar(Math.max(.3,L*1.05)),U.position.set(W.x,W.o.position.y+.025,W.z),U.visible=!0}function C(L){W=L,ce(),ue(),$("sel",L)}function B(L=W){L&&(w(L.o),y.itens=y.itens.filter(Z=>Z!==L),W===L&&C(null),v(),$("muda"))}let z=()=>{y.itens.forEach(L=>w(L.o)),y.itens=[],y.gc={},C(null)},Y=(L,Z)=>L==="tudo"||L===Z,j=()=>D.filter(L=>y.itens.some(Z=>ni[Z.id].some(E=>E[1]===L)));function me(L){let Z=new Map;return y.itens.forEach(E=>{let H=R(E);ni[E.id].forEach((ee,se)=>{Y(L,ee[1])&&Z.set(H[se],(Z.get(H[se])||0)+1)})}),[...Z].sort((E,H)=>H[1]-E[1]).map(E=>E[0])}function _e(L,Z,E){if(!Array.isArray(L.c)){let H=R(L);L.c=typeof L.c=="string"?ni[L.id].map((ee,se)=>ee[1]===ni[L.id][0][1]?H[se]:null):[]}L.c[Z]=E}function V(L,Z,E){Z=Z.toUpperCase(),E=E.toUpperCase(),Z!==E&&(y.itens.forEach(H=>{let ee=R(H),se=ni[H.id].map((ye,Ee)=>Y(L,ye[1])&&ee[Ee]===Z?Ee:-1).filter(ye=>ye>=0);se.length&&(se.forEach(ye=>_e(H,ye,E)),F(H))}),v())}function G(L,Z,E){let H=0;y.itens.filter(ee=>!E||ee===E).forEach(ee=>{let se=ni[ee.id].map((Ee,Re)=>Y(L,Ee[1])?Re:-1).filter(Ee=>Ee>=0);if(!se.length)return;let ye=se.length===1?H++:0;se.forEach((Ee,Re)=>_e(ee,Ee,Z[(Re+ye)%Z.length].toUpperCase())),F(ee)}),v()}function Ae(L){y.gc={},y.itens.forEach(Z=>delete Z.c),y.pal=L,y.cores=Ti[L].slice(1),y.itens.forEach(F),v()}function k(L,Z){let E=Is.find(H=>H.id===L)||Is[0];z(),y.pal=E.pal,y.cores=Ti[E.pal].slice(1);{let[H,ee]=E.amb.split(".");y.esp||ie(H,+ee||0)}y.gc={...E.gc},E.l.forEach(([H,ee,se,ye=0,Ee=1,Re,Me,He])=>oe(H,{x:ee,z:se,r:ye,s:Ee,...He?{y:He}:{},...Re?{txt:Re}:{},...Me?{c:Array.isArray(Me)?[...Me]:Me}:{}},!0)),v(),Z||y.itens.forEach((H,ee)=>{H.o.userData.t0=performance.now()+ee*55,H.o.scale.setScalar(.001),K.push(H)})}let ut=Object.keys($t),ct=()=>`${y.amb}${y.hora||!y.luz?"."+y.hora+(y.luz?"":".0"):""},${y.pal}${D.some(L=>y.gc[L])?","+D.map(L=>(y.gc[L]||"").replace("#","")).join("."):""}|`+y.itens.map(L=>[L.id,Math.round(L.x*100),Math.round(L.z*100),Math.round(L.r),Math.round(L.s*100),(L.txt||"").replace(/ /g,"_"),[].concat(L.c||[]).length||L.y?Array.from([].concat(L.c),Z=>(Z||"").replace("#","")).join("-").replace(/-+$/,""):"",L.y?Math.round(L.y*100):""].join(",").replace(/,+$/,"")).join(";");function pt(L){try{let[Z,E]=L.split("|"),[H,ee,se]=Z.split(","),[ye,Ee,Re]=H.split(".");return!Jr[ye]&&ye!=="foto"?!1:(z(),y.luz=Re!=="0",Wu(y.luz),y.pal=Math.max(0,Math.min(Ti.length-1,+ee||0)),y.cores=Ti[y.pal].slice(1),ie(ye,Math.min(2,Math.max(0,+Ee||0))),(se||"").split(".").forEach((Me,He)=>{D[He]&&/^[0-9a-f]{6}$/i.test(Me)&&(y.gc[D[He]]="#"+Me)}),E.split(";").slice(0,60).forEach(Me=>{let[He,Be,Le,lt,Ut,Mn,ii,hs]=Me.split(","),Fs=(Mn||"").replace(/_/g," "),en=(Gt,bn,di)=>Math.min(di,Math.max(bn,+Gt||0));ut.includes(He)&&oe(He,{x:en(Be,-450,450)/100,z:en(Le,-220,320)/100,r:en(lt,-720,720),s:en(Ut||100,40,180)/100,...hs?{y:en(hs,0,260)/100}:{},.../^[\p{L}\d &+!.♥]{1,16}$/u.test(Fs)&&Fs.trim()?{txt:Fs}:{},.../^[0-9a-f]{6}$/i.test(ii||"")?{c:"#"+ii}:/^[0-9a-f-]{6,60}$/i.test(ii||"")?{c:ii.split("-").map(Gt=>/^[0-9a-f]{6}$/i.test(Gt)?"#"+Gt:null)}:{}},!0)}),v(),y.itens.length>0)}catch{return!1}}let Qe=new Lc(r,i);Qe.target.set(0,1.1,-.5),Qe.enablePan=!1,Qe.minDistance=3.2,Qe.maxDistance=11,Qe.minPolarAngle=.75,Qe.maxPolarAngle=1.53,Qe.minAzimuthAngle=-1.05,Qe.maxAzimuthAngle=1.05,Qe.enableDamping=!0,Qe.dampingFactor=.09,Qe.rotateSpeed=.6,Qe.enabled=!e,Qe.addEventListener("change",ue);function gt(){let L=y.esp&&!e,Z=i.parentElement;if(!e)if(L){let se=parseFloat(getComputedStyle(Z).getPropertyValue("--tb"))||0,ye=Z.clientWidth,Ee=Z.clientHeight-se,Re=Math.min(ye/y.esp.w,Ee/y.esp.h),Me=Math.round(y.esp.w*Re),He=Math.round(y.esp.h*Re);Object.assign(i.style,{width:Me+"px",height:He+"px",left:(ye-Me)/2+"px",top:(Ee-He)/2+"px",right:"auto",bottom:"auto"})}else["width","height","left","top","right","bottom"].forEach(se=>i.style[se]="");let E=e?i.parentElement:i,H=E.clientWidth,ee=E.clientHeight;if(!(!H||!ee)){if(y.esp){n.setSize(H,ee,!1),ue();return}n.setSize(H,ee,!1),r.aspect=H/ee,r.fov=hi.clamp(2*Math.atan(Math.tan(hi.degToRad(16))*Math.max(1,1.25/r.aspect))*180/Math.PI,30,60),r.updateProjectionMatrix(),ue()}}let Ke=new de,st=new Pn(new P(0,1,0),0),I=new P,M=null,te=L=>{let Z=i.getBoundingClientRect();Ke.set((L.clientX-Z.left)/Z.width*2-1,-(L.clientY-Z.top)/Z.height*2+1),pe.setFromCamera(Ke,r)};if(!e){i.addEventListener("pointerdown",Z=>{if(!Z.isPrimary){M=null,Qe.enabled=!0;return}te(Z);let E=pe.intersectObjects(_.children,!0)[0],H=E?.object.userData.it;M=null,H?(st.constant=-E.point.y,M={it:H,dx:H.x-E.point.x,dz:H.z-E.point.z,x:Z.clientX,y:Z.clientY,foi:!1},Qe.enabled=!1):M={it:null,x:Z.clientX,y:Z.clientY}},{capture:!0}),i.addEventListener("pointermove",Z=>{if(!M?.it){Z.pointerType==="mouse"&&(te(Z),i.style.cursor=pe.intersectObjects(_.children,!0)[0]?"grab":"");return}!M.foi&&Math.hypot(Z.clientX-M.x,Z.clientY-M.y)<7||(M.foi||(M.foi=!0,$("antes"),W!==M.it&&C(M.it),$("pega"),i.setPointerCapture?.(Z.pointerId)),te(Z),pe.ray.intersectPlane(st,I)&&(M.it.x=hi.clamp(I.x+M.dx,-4.4,4.4),M.it.z=hi.clamp(I.z+M.dz,-2.1,3),v()))});let L=Z=>{if(!M)return;let E=M;M=null,Qe.enabled=!0,E.it&&!E.foi?C(W===E.it?null:E.it):E.foi?$("solta"):!E.it&&Math.hypot(Z.clientX-E.x,Z.clientY-E.y)<6&&C(null)};addEventListener("pointerup",L),addEventListener("pointercancel",()=>{M=null,Qe.enabled=!0})}let we=L=>L>=1?1:1-Math.exp(-6.5*L)*Math.cos(9*L),Se=!0,Pe;function De(L){if(Pe=requestAnimationFrame(De),!(!Se||N)){if(y.esp||Qe.update(),K.length){let Z=performance.now();K=K.filter(E=>{let H=(Z-E.o.userData.t0)/750;return E.o.scale.setScalar(Math.max(.001,E.s*(H<0?0:we(H)))),H<1}),O=!0,K.length||v()}O&&(O=!1,n.render(s,r))}}e||(new ResizeObserver(gt).observe(i.parentElement),new ResizeObserver(()=>{y.esp||gt()}).observe(i),new IntersectionObserver(([L])=>{Se=L.isIntersecting}).observe(i),i.addEventListener("webglcontextlost",L=>{L.preventDefault(),$("perdeu")}),gt(),De());function ve(L=1600,Z=1200,E="image/jpeg"){[L,Z]=je(L,Z),y.esp||Qe.update();let H=U.visible,ee=n.getPixelRatio(),se=r.aspect,ye=r.fov;U.visible=!1,n.setPixelRatio(1),n.setSize(L,Z,!1),r.aspect=L/Z,!e&&!y.esp&&(r.fov=32),r.updateProjectionMatrix(),n.render(s,r);let Ee=y.esp?Fe(0,L,Z):i.toDataURL(E,.9);return n.setPixelRatio(ee),r.aspect=se,r.fov=ye,U.visible=H,gt(),n.render(s,r),Ee}async function be(L=1600,Z=1200,{n:E=56,limite:H=14e3,conta:ee=()=>{}}={}){if(N)return null;N=!0,[L,Z]=je(L,Z),y.esp||Qe.update();let se={a:U.visible,pr:n.getPixelRatio(),as:r.aspect,fv:r.fov,hi:o.intensity,ei:s.environmentIntensity,sp:l.position.clone(),rd:l.shadow.radius,tm:n.toneMapping},ye=new En(L,Z,{type:Gn}),Ee=new En(L,Z,{type:Gn,depthBuffer:!1}),Re=new Ha(o.color,se.hi*1.9),Me=new $s(-1,1,1,-1,0,1),He=new Xt(2,2);Re.castShadow=!0,Re.shadow.mapSize.set(1024,1024),Object.assign(Re.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:24}),Re.shadow.bias=-6e-4,Re.shadow.normalBias=.04,Re.target.position.set(0,.8,-.4),s.add(Re,Re.target);let Be=new Kn({uniforms:{t:{value:ye.texture}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D t; varying vec2 v; void main() { gl_FragColor = min(texture2D(t, v), vec4(12.)); }",blending:zl,blendEquation:Ki,blendSrc:Ya,blendDst:Ya,depthTest:!1,depthWrite:!1,toneMapped:!1}),Le=new Kn({uniforms:{t:{value:Ee.texture},k:{value:1}},vertexShader:Be.vertexShader,fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 v; void main() { vec4 q = texture2D(t, v) * k; float al = clamp(q.a, 0., 1.); vec3 c = q.rgb / max(al, .001); float d = distance(v, vec2(.5)); c = pow(c, vec3(1.07)) * 1.04; if (al > .999) c *= 1. - .22 * smoothstep(.45, .85, d); gl_FragColor = vec4(c, 1.); 
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor = vec4(gl_FragColor.rgb * al, al); }`,depthTest:!1,depthWrite:!1,blending:Ji}),lt=new xs,Ut=new ht(He,Be);Ut.frustumCulled=!1,lt.add(Ut);let Mn=null,ii=0,hs=performance.now(),Fs=n.autoClear;try{_.traverse(Gt=>{Gt.userData.halo&&(Gt.material.opacity=Math.min(1,Gt.userData.halo*(y.esp?.4:.8)))}),U.visible=!1,n.setPixelRatio(1),n.setSize(L,Z,!1),r.aspect=L/Z,!e&&!y.esp&&(r.fov=32),r.updateProjectionMatrix(),o.intensity=se.hi*.12,s.environmentIntensity=se.ei*.45,l.shadow.radius=1.5,n.setRenderTarget(Ee),n.setClearColor(0,0),n.clear();let en=(Gt,bn)=>{let di=1,Ls=0;for(;Gt>0;)di/=bn,Ls+=di*(Gt%bn),Gt=Math.floor(Gt/bn);return Ls};for(let Gt=0;Gt<E;Gt++){let bn=en(Gt+1,2),di=en(Gt+1,3),Ls=en(Gt+1,5),Qo=en(Gt+1,7),us=.08+bn*.92,ea=Math.sqrt(1-us*us),ta=di*6.283,ki=Math.sqrt(Ls)*.62,na=Qo*6.283;if(Re.position.set(Math.cos(ta)*ea*10,.8+us*10,-.4+Math.abs(Math.sin(ta))*ea*10),l.position.copy(se.sp).add(ne.set(Math.cos(na)*ki,Math.sin(na)*ki,-Math.cos(na)*ki*.6)),r.setViewOffset(L,Z,di-.5,bn-.5,L,Z),n.toneMapping=ci,n.setRenderTarget(ye),n.autoClear=!0,n.render(s,r),n.autoClear=!1,n.setRenderTarget(Ee),n.render(lt,Me),ii++,(Gt%2||e)&&(ee(ii/E),await new Promise(ia=>e?setTimeout(ia):requestAnimationFrame(ia))),performance.now()-hs>H&&ii>=14)break}n.setRenderTarget(null),n.autoClear=!0,n.toneMapping=se.tm,Ut.material=Le,Le.uniforms.k.value=1/ii,n.render(lt,Me),Mn=y.esp?Fe(0,L,Z):i.toDataURL("image/jpeg",.92),ee(1)}catch(en){console.warn(en)}finally{_.traverse(en=>{en.userData.halo&&(en.material.opacity=en.userData.halo*.5)}),n.setRenderTarget(null),n.autoClear=Fs,n.toneMapping=se.tm,r.clearViewOffset(),s.remove(Re,Re.target),Re.dispose(),ye.dispose(),Ee.dispose(),Be.dispose(),Le.dispose(),He.dispose(),o.intensity=se.hi,s.environmentIntensity=se.ei,l.position.copy(se.sp),l.shadow.radius=se.rd,U.visible=se.a,n.setPixelRatio(se.pr),r.aspect=se.as,r.fov=se.fv,r.updateProjectionMatrix(),N=!1,gt(),ue()}return Mn}return ie("sala"),{luz:X,espaco:Te,camera:ge,st:y,temParte:j,coresDaParte:me,troca:V,combina:G,pinta:_e,coresDe:R,capricha:be,R:n,C:s,cam:r,ctl:Qe,add:oe,tira:B,escolhe:C,paleta:Ae,pronta:k,ambiente:ie,le:ct,abre:pt,foto:ve,limpa:z,todos:v,malha:F,pede:ue,tam:gt,get sel(){return W},on:L=>$=L,grupo:_,desenha:()=>n.render(s,r)}}function t0({M:i,$:e,$$:t,Z:n,PECAS:s,som:r,guarda:a,ativos:o,conta:l,link:c}){let h=window.DD||{},u=J=>{try{return localStorage.getItem(J)}catch{return null}},d=(J,ae)=>{try{ae==null?localStorage.removeItem(J):localStorage.setItem(J,ae)}catch{}},f={papel:null,cod:"",kids:!1,proj:null},p=async J=>{if(!h.api)return null;try{let ae=new AbortController,v=setTimeout(()=>ae.abort(),45e3),R=await(await fetch(h.api,{method:"POST",signal:ae.signal,body:JSON.stringify(J)})).json();return clearTimeout(v),R}catch{return null}},x=J=>String(J||"").toUpperCase().replace(/[^A-Z0-9]/g,""),g=async J=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("decor-dreams:"+J)))].map(ae=>ae.toString(16).padStart(2,"0")).join("");async function m(J){if(J=x(J),J.length<6)return!1;if((h.casa||[]).includes(await g(J)))f.papel="dona";else{let ae=await p({acao:"acesso",codigo:J});if(!ae?.ok)return!1;f.papel=ae.papel==="dona"?"dona":"cliente"}return f.cod=J,d("dd-cod",J),document.body.classList.toggle("dona",f.papel==="dona"),!0}let S=J=>t("#desp [data-passo]").forEach(ae=>ae.hidden=ae.dataset.passo!==J),T=J=>{e("#eaviso").textContent=J||""};async function b(){T(),e("#desp").showModal(),r("abre"),S(f.papel?"foto":"cod"),!f.papel&&u("dd-cod")&&await m(u("dd-cod"))&&S("foto")}let D=J=>{try{let ae=new DataView(J);if(ae.getUint16(0)!==65496)return 0;let v=2;for(;v<ae.byteLength-12;){let R=ae.getUint16(v),w=ae.getUint16(v+2);if(R===65505&&ae.getUint32(v+4)===1165519206){let F=v+10,oe=ae.getUint16(F)===18761,ce=j=>ae.getUint16(j,oe),C=j=>ae.getUint32(j,oe),B=(j,me)=>{for(let _e=0,V=ce(j);_e<V;_e++)if(ce(j+2+_e*12)===me)return j+2+_e*12;return 0},z=B(F+C(F+4),34665);if(!z)return 0;let Y=B(F+C(z+8),41989);return Y?ce(Y+8):0}if((R&65280)!==65280)return 0;v+=2+w}}catch{}return 0},y=J=>{let ae=document.createElement("canvas");ae.width=ae.height=24;let v=ae.getContext("2d",{willReadFrequently:!0});v.drawImage(J,0,0,24,24);let R=v.getImageData(0,0,24,24).data,w=0,F=0,oe=0;for(let B=0;B<R.length;B+=4)w+=R[B],F+=R[B+1],oe+=R[B+2];let ce=R.length/4*255,C=Math.max(w,F,oe);return{claro:(w*.3+F*.59+oe*.11)/ce,tom:"#"+[w,F,oe].map(B=>Math.round(B/C*255).toString(16).padStart(2,"0")).join("")}},_=(J,ae={})=>{let v=Math.min(1,1600/Math.max(J.width,J.height)),R=document.createElement("canvas");R.width=Math.round(J.width*v),R.height=Math.round(J.height*v),R.getContext("2d").drawImage(J,0,0,R.width,R.height),i.espaco({img:R,url:R.toDataURL("image/jpeg",.86),w:R.width,h:R.height,...y(R),...ae}),o(),e("#tiraesp").hidden=!1};async function A(J){if(!J||!/^image\//.test(J.type))return T("Escolha uma foto.");let ae=D(await J.slice(0,2e5).arrayBuffer()),v=URL.createObjectURL(J),R=new Image;R.onload=()=>{URL.revokeObjectURL(v),_(R,{f35:ae>=10&&ae<=120?ae:26,yf:-.35,yc:.7,alt:2.8,giro:0,lado:0}),e("#desp").close(),$(!0),r("brilho")},R.onerror=()=>T("N\xE3o consegui abrir essa foto. Tenta um print dela."),R.src=v}let U,N=J=>{if(!U){U=new It;let ae=new Xa(8,8,"#CAA869","#CAA869");ae.material.transparent=!0,ae.material.opacity=.75,ae.position.set(0,.01,1.8);let v=new Fn;v.moveTo(-.2,0),v.lineTo(-.23,1.2),v.quadraticCurveTo(-.23,1.42,0,1.43),v.quadraticCurveTo(.23,1.42,.23,1.2),v.lineTo(.2,0);let R=new Dn({color:"#CAA869",transparent:!0,opacity:.85}),w=new ht(new Ua(v),R),F=new ht(new wa(.125,32),R);F.position.y=1.575,w.add(F),w.position.set(0,0,-1.3),U.add(ae,w),i.C.add(U)}U.visible=J,i.grupo.visible=!J,i.pede()},W=()=>{let J=e("#c3d").getBoundingClientRect(),ae=e("#palco3").getBoundingClientRect(),v=i.st.esp;if(v){e("#edist").textContent=v.dist<4.6?`Voc\xEA est\xE1 a uns ${v.dist.toFixed(1).replace(".",",")} m da parede. Pra caber a festa inteira, tira outra foto mais de longe.`:`Voc\xEA est\xE1 a uns ${v.dist.toFixed(1).replace(".",",")} m da parede.`;for(let[R,w]of[["yc","#ltopo"],["yf","#lchao"]])Object.assign(e(w).style,{left:J.left-ae.left+"px",width:J.width+"px",top:J.top-ae.top+J.height*(1-v[R])/2+"px"})}};function $(J){if(J&&!i.st.esp)return b();if(i.escolhe(null),e("#ajuste").hidden=!J,document.body.classList.toggle("ajustando",J),N(J),J){let ae=i.st.esp;e("#ealt").value=String(ae.alt),e("#egiro").value=ae.giro,e("#elado").value=ae.lado,requestAnimationFrame(()=>{i.tam(),W()})}else requestAnimationFrame(()=>i.tam()),a()}for(let[J,ae]of[["#ltopo","yc"],["#lchao","yf"]]){let v=e(J),R=w=>{let F=i.st.esp,oe=ae==="yc"?[F.yf+.12,.98]:[-.96,F.yc-.12];F[ae]=Math.min(oe[1],Math.max(oe[0],w)),i.camera(),W()};v.addEventListener("pointerdown",w=>{v.setPointerCapture(w.pointerId);let F=ce=>{let C=e("#c3d").getBoundingClientRect();R(1-(ce.clientY-C.top)/C.height*2)},oe=()=>{v.removeEventListener("pointermove",F),v.removeEventListener("pointerup",oe),v.removeEventListener("pointercancel",oe)};v.addEventListener("pointermove",F),v.addEventListener("pointerup",oe),v.addEventListener("pointercancel",oe),w.preventDefault()}),v.addEventListener("keydown",w=>{let F={ArrowUp:.01,ArrowDown:-.01}[w.key];F&&(w.preventDefault(),w.stopPropagation(),R(i.st.esp[ae]+F))})}e("#ealt").addEventListener("change",J=>{i.st.esp.alt=+J.target.value,i.camera(),W()});for(let[J,ae]of[["#egiro","giro"],["#elado","lado"]])e(J).addEventListener("input",v=>{i.st.esp[ae]=+v.target.value,i.camera()});addEventListener("resize",()=>{e("#ajuste").hidden||setTimeout(W,60)});let O={},K=J=>O[J]||=new Promise(ae=>{let v=new Image;v.onload=()=>{let R=document.createElement("canvas"),w=220;R.height=w,R.width=Math.round(w*(v.naturalWidth/v.naturalHeight||4));let F=R.getContext("2d");F.drawImage(v,0,0,R.width,w),F.globalCompositeOperation="source-in",F.fillStyle="#F7F0E7",F.fillRect(0,0,R.width,w),ae(R)},v.onerror=()=>ae(null),v.src=`../i/${J?"kids-horizontal":"horizontal"}.svg`}),ne=J=>new Promise((ae,v)=>{let R=new Image;R.onload=()=>ae(R),R.onerror=v,R.src=J});async function ue(J,ae,v,R,w){let F=Math.min(ae,R),oe=await K(f.kids),ce=F*.062,C=J.createLinearGradient(0,v-F*.2,0,v);C.addColorStop(0,"#3A281C00"),C.addColorStop(.55,"#3A281C66"),C.addColorStop(1,"#3A281CD9"),J.fillStyle=C,J.fillRect(0,v-F*.2,ae,F*.2);let B=v-F*.042;oe&&J.drawImage(oe,F*.045,B-ce,ce*oe.width/oe.height,ce),await document.fonts?.ready,J.font=`${Math.round(F*.021)}px ${getComputedStyle(document.body).fontFamily}`,J.fillStyle="#F7F0E7",J.textAlign="right",J.textBaseline="alphabetic",J.fillText(w,ae-F*.045,B-ce*.28)}async function ie(J){if(!J)return J;let ae=await ne(J),v=document.createElement("canvas");v.width=ae.width,v.height=ae.height;let R=v.getContext("2d");return R.drawImage(ae,0,0),await ue(R,v.width,v.height,Math.max(v.width,v.height)*.92,"projeto ilustrativo em 3D"),v.toDataURL("image/jpeg",.92)}async function he(J){let ae=i.st.esp;if(!ae||!J)return null;let v=await ne(J),R=ae.w>ae.h,w=v.width,F=v.height,oe=Math.round(w*.012),ce=document.createElement("canvas");ce.width=R?w:w*2+oe,ce.height=R?F*2+oe:F;let C=ce.getContext("2d");C.fillStyle="#F7F0E7",C.fillRect(0,0,ce.width,ce.height),C.drawImage(ae.img,0,0,w,F);let B=R?0:w+oe,z=R?F+oe:0;C.drawImage(v,B,z);let Y=(j,me,_e)=>{let V=Math.round(w*.036);C.font=`${V}px ${getComputedStyle(document.body).fontFamily}`;let G=C.measureText(j).width+V*1.3;C.fillStyle="#5A4334",C.beginPath(),C.roundRect(me+V,_e+V,G,V*1.8,V*.9),C.fill(),C.fillStyle="#F7F0E7",C.textAlign="left",C.textBaseline="middle",C.fillText(j,me+V*1.65,_e+V*1.93)};return Y("o espa\xE7o",0,0),Y("a ideia",B,z),await ue(C,ce.width,ce.height,w,"projeto ilustrativo em 3D"),ce.toDataURL("image/jpeg",.9)}let X=()=>location.origin+location.pathname,ge=J=>{let ae=new Map;return(J.split("|")[1]||"").split(";").forEach(v=>{let[R,,,,,w]=v.split(",");if(s[R]){let F=s[R].n+(w?` ${w.replace(/_/g," ")}`:"");ae.set(F,(ae.get(F)||0)+1)}}),ae};function Te(){if(!f.proj)return[];let J=ge(f.proj.m),ae=ge(i.le()),v=[],R=(C,B)=>B>1?`${B} ${C}`:C;for(let[C,B]of ae)B>(J.get(C)||0)&&v.push("Pus: "+R(C,B-(J.get(C)||0)));for(let[C,B]of J)B>(ae.get(C)||0)&&v.push("Tirei: "+R(C,B-(ae.get(C)||0)));let w=C=>{let B={geral:C.split("|")[0].split(",").slice(1).join()};return(C.split("|")[1]||"").split(";").forEach(z=>{let Y=z.split(",");(B[Y[0]]||=[]).push(Y[6]||"")}),B},F=w(f.proj.m),oe=w(i.le()),ce=Object.keys(F).filter(C=>C!=="geral"&&oe[C]&&oe[C].length===F[C].length&&oe[C].slice().sort().join()!==F[C].slice().sort().join()).map(C=>s[C].n);return(ce.length||F.geral!==oe.geral)&&v.push("Mudei cores"+(ce.length?": "+ce.slice(0,5).join(", "):"")),!v.length&&f.proj.m!==i.le()&&v.push("Mudei coisas de lugar"),v}async function Fe(){let J=e("#cnome").value.trim().slice(0,30),ae=e("#cfaz");ae.disabled=!0,ae.textContent="criando o link";let v="",R="",w=i.st.esp,F=new URLSearchParams({m:i.le()});if(J&&F.set("n",J),F.set("j","1"),f.kids&&F.set("k","1"),h.api){let oe="";if(w){let C=document.createElement("canvas"),B=Math.min(1,1100/Math.max(w.w,w.h));C.width=w.w*B,C.height=w.h*B,C.getContext("2d").drawImage(w.img,0,0,C.width,C.height),oe=C.toDataURL("image/jpeg",.74).split(",")[1]}let ce=await p({acao:"projsalva",codigo:f.cod,nome:J,montagem:i.le(),kids:f.kids,foto:oe,cal:w?{yf:w.yf,yc:w.yc,alt:w.alt,giro:w.giro,lado:w.lado,f35:w.f35}:null});ce?.ok&&(v=`${X()}#pj=${ce.id}`)}v||(w&&(R="A foto do espa\xE7o ainda n\xE3o vai no link, s\xF3 a festa em 3D. Manda a imagem junto.",F.set("m",F.get("m").replace(/^foto/,"sala"))),v=`${X()}#${F}`),ae.disabled=!1,ae.textContent="criar outro",e("#clink").value=v,e("#cpronto").hidden=!1,e("#cav").textContent=R,e("#czap").onclick=()=>open("https://wa.me/?text="+encodeURIComponent(`Oi${J?", "+J:""}! Montei a sua festa em 3D. Abre aqui, gira, troca cor e p\xF5e o que faltar:

${v}

Quando terminar, toca em "mandar minhas mudan\xE7as" que chega pra mim.`),"_blank","noopener"),r("brilho")}function je(J,ae,v){f.proj={m:J,n:ae},f.kids=!!v,document.body.classList.add("projeto"),e("#faixa").hidden=!1,e("#faixa b").textContent=ae?`A festa de ${ae}`:"O projeto da sua festa",e(".envia .bt").textContent="mandar minhas mudan\xE7as"}async function pe(J){if(J.get("pj")){let ae=await p({acao:"proj",id:J.get("pj")});if(ae?.ok&&i.abre(ae.montagem.replace(/^foto/,"sala"))){if(je(i.le(),ae.nome,ae.kids),ae.foto){let v=await ne("data:image/jpeg;base64,"+ae.foto);_(v,ae.cal||{})}return f.proj.m=i.le(),!0}return e("#dica").textContent="Esse link n\xE3o abriu. Me chama no WhatsApp que eu mando outro.",e("#dica").hidden=!1,!1}return J.get("j")&&J.get("m")&&i.abre(J.get("m"))?(je(J.get("m"),(J.get("n")||"").slice(0,30),J.get("k")),!0):!1}return e("#ecod").addEventListener("submit",async J=>{J.preventDefault();let ae=e("#ecod .bt");ae.disabled=!0;let v=await m(e("#ecampo").value);ae.disabled=!1,v?(T(),S("foto"),r("brilho")):T(h.api?"Esse c\xF3digo n\xE3o abriu. Confere comigo no WhatsApp.":"Esse c\xF3digo n\xE3o abriu. Confere as letras.")}),t(".efoto").forEach(J=>J.addEventListener("change",ae=>{A(ae.target.files[0]),ae.target.value=""})),m(u("dd-cod")||"").catch(()=>{}),{E:f,A:{abreesp:()=>i.st.esp?$(!0):b(),fesp:()=>e("#desp").close(),trocaesp:()=>{$(!1),b()},fajuste:()=>$(!1),tiraesp:()=>{$(!1),i.espaco(null),e("#tiraesp").hidden=!0,o(),a(),r("passa")},saicod:()=>{d("dd-cod",null),f.papel=null,f.cod="",document.body.classList.remove("dona"),history.replaceState(null,"",location.pathname),location.reload()},abrecli:()=>{e("#cpronto").hidden=!0,e("#cfaz").textContent="criar o link",e("#dcli").showModal(),r("abre")},fcli:()=>e("#dcli").close(),cfaz:Fe,ccopia:async()=>{try{await navigator.clipboard.writeText(e("#clink").value)}catch{e("#clink").select(),document.execCommand("copy")}e("#cav").textContent="Copiado."},original:()=>{f.proj&&confirm("Voltar pro jeito que a Franciana mandou?")&&(i.abre(f.proj.m),o(),l(),a())}},assina:ie,antes:he,mudou:Te,chega:pe}}var We=(i,e=document)=>e.querySelector(i),cs=(i,e=document)=>[...e.querySelectorAll(i)],Ft=i=>window.DDsom?.(i),u5=We("#c3d"),l0="5527999627826",Ie;try{Ie=e0(u5)}catch(i){throw document.body.classList.add("sem3d"),i}var ir=[],Mo=[],Xn=()=>{ir.push(Ie.le()),ir.length>40&&ir.shift(),Mo.length=0,Yc()},Yc=()=>{We("[data-m=volta]").disabled=!ir.length,We("[data-m=vai]").disabled=!Mo.length},pn=()=>{try{localStorage.setItem("dd-montagem",Ie.le())}catch{}Ku()},Ku=()=>{let i=Ie.st.itens.length;We("#qtd").textContent=i?`${i} ${i===1?"pe\xE7a":"pe\xE7as"}`:"vazio",We("#vazio").hidden=i>0};We("#ab-prontas").innerHTML=`<button class="pronta minha" data-m="abrefoto"><i aria-hidden="true"></i><b>tenho uma foto</b><small>eu monto a partir dela</small></button><button class="pronta minha esp" data-m="abreesp"><i aria-hidden="true"></i><b>no meu espa\xE7o</b><small>a festa dentro da foto do sal\xE3o</small></button><div class="filt" role="group" aria-label="Filtrar festas">${[["","todas"],...[...new Set(Is.map(i=>i.t))].map(i=>[i,i])].map(([i,e])=>`<button data-filt="${i}" aria-pressed="${!i}">${e}</button>`).join("")}</div>`+Is.map(i=>`<button class="pronta" data-pronta="${i.id}" data-tp="${i.t}"><img src="../i/3d-${i.id}-p.webp" alt="" width="360" height="270" loading="lazy"><b>${i.n}</b><small>${i.real?"eu j\xE1 montei assim":i.post?"inspirada numa festa minha":"uma ideia pra come\xE7ar"}</small></button>`).join("");We("#ab-pecas").innerHTML=Gp.map(i=>`<div class="grupo"><h3>${i}</h3><div class="tira">${Object.entries($t).filter(([,e])=>e.g===i).map(([e,t])=>`<button class="peca" data-peca="${e}"><img src="../i/p/${e}.webp" alt="" width="180" height="180" loading="lazy"><span>${t.n}</span></button>`).join("")}</div></div>`).join("");var ed=i=>i.map(e=>`<i style="background:${e}"></i>`).join("");We("#ab-cores").innerHTML=`<div class="grupo"><h3>onde vai ser</h3><div class="escolhe">${Object.entries(Jr).map(([i,e])=>`<button data-amb="${i}">${e.n}</button>`).join("")}</div></div><div class="grupo"><h3>que horas s\xE3o</h3><div class="escolhe">${Zc.map((i,e)=>`<button data-hora="${e}">${i[0]}</button>`).join("")}<button data-m="luz" id="bluz">luzes acesas</button></div></div><div class="grupo"><h3>cores da festa</h3><div class="pals">${Ti.map((i,e)=>`<button data-pal="${e}"><span class="bolas">${ed(i.slice(1))}</span>${i[0]}</button>`).join("")}</div></div>`;var Ei=()=>{cs("[data-pal]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.pal===Ie.st.pal)),cs("[data-amb]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.amb===Ie.st.amb)),cs("[data-hora]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.hora===Ie.st.hora)),We("#bluz").setAttribute("aria-pressed",Ie.st.luz),We("#bluz").textContent=Ie.st.luz?"luzes acesas":"luzes apagadas"},td=i=>{cs("[role=tab]").forEach(e=>e.setAttribute("aria-selected",e.dataset.aba===i)),cs("[role=tabpanel]").forEach(e=>e.hidden=e.id!=="ab-"+i)},zi="flor",Ds=0,jc=0,n0=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),d5=i=>{let e=n0(i);return Xu.map(([t,n])=>[t,Math.hypot(...n0(n).map((s,r)=>s-e[r]))]).sort((t,n)=>t[1]-n[1])[0][0]},f5=[["bege","#D8C3A0"],["p\xEAssego","#F2B48C"],["coral","#EE7B64"],["mostarda","#C99A2E"],["verde \xE1gua","#A9DCC6"],["turquesa","#2F9FAE"],["azul marinho","#24375A"],["marrom","#7A5233"],["cinza","#8D8F94"],["lil\xE1s claro","#DCCBEE"]],c0=(i,e)=>{let t=i[e]?.[1]||"#FFFFFF",n=r=>r.toUpperCase()===t.toUpperCase(),s=(r,a,o)=>`<button data-nova="${r}" title="${a}" aria-label="${a}" aria-pressed="${o?o===2:n(r)}" style="background:${r}"></button>`;return`<div class="alvos" role="group" aria-label="Qual cor trocar">${i.map(([r,a],o)=>`<button data-alvo="${o}" aria-pressed="${o===e}"><i style="background:${a}"></i>${r}</button>`).join("")}</div><div class="novas" role="group" aria-label="Trocar por"><span class="tn">${Xp(t).map((r,a)=>s(r,["bem claro","mais claro","como est\xE1","mais escuro","bem escuro"][a],a||9)).join("")}</span>${[...Xu,...f5].map(([r,a])=>s(a,r)).join("")}<label class="outra" title="qualquer cor"><input type="color" value="${t.toLowerCase()}" aria-label="qualquer cor"></label></div><div class="combos" role="group" aria-label="Combina\xE7\xF5es prontas">${Ti.map((r,a)=>`<button data-combo="${a}" title="${r[0]}"><span class="bolas">${ed(r.slice(1))}</span>${r[0]}</button>`).join("")}</div>`},Zu=i=>Ie.coresDaParte(i).slice(0,8).map((e,t)=>[`cor ${t+1}`,e]),h0=(i,e)=>{let t=[".alvos",".novas",".combos"].map(n=>We(n,i)?.scrollLeft||0);i.innerHTML=e,[".alvos",".novas",".combos"].forEach((n,s)=>{We(n,i).scrollLeft=t[s]})};function wi(i){let e=We("#rapida"),t=["tudo",...Ie.temParte()],n=We("#palco3");if(i!==void 0&&(e.hidden=!i,document.body.classList.toggle("comcor",!!i),i&&Ie.escolhe(null)),e.hidden){n.style.removeProperty("--tb");return}t.includes(zi)||(zi=t[1]||"tudo",Ds=0),We("#rpartes").innerHTML=t.map(r=>`<button data-parte="${r}" aria-pressed="${r===zi}">${go[r]||"a festa toda"}</button>`).join("");let s=Zu(zi);Ds=Math.min(Ds,Math.max(0,s.length-1)),h0(We("#rq"),c0(s,Ds)),n.style.setProperty("--tb",(innerWidth>900?0:e.offsetHeight+6)+"px")}function u0(i,e){let t=Ie.sel;if(e||Xn(),t)Ie.pinta(t,jc,i.toUpperCase()),Ie.malha(t),Ie.todos(),sr(t);else{let n=Zu(zi),s=n[Ds]?.[1];s&&(Ie.troca(zi,s,i),Ds=Math.max(0,Zu(zi).findIndex(r=>r[1]===i.toUpperCase()))),wi()}pn()}function p5(i){Xn();let e=Ti[i].slice(1);Ie.sel?(Ie.combina("tudo",e,Ie.sel),sr(Ie.sel)):zi==="tudo"?(Ie.paleta(i),Ei(),wi()):(Ie.combina(zi,e),wi()),pn(),Ft("brilho")}var i0=()=>["flor","balao","painel","mesa"].filter(i=>Ie.temParte().includes(i)).map(i=>`${go[i]} em ${[...new Set(Ie.coresDaParte(i).slice(0,4).map(d5))].slice(0,3).join(", ")}`),nd=i=>{let e=Is.find(n=>n.id===i),t=We("#deig");t.hidden=!e?.ig,e?.ig&&(t.dataset.ig=e.ig)},$c="",id="casamento",Yu=[],m5={casamento:"f-rosa","15-anos":"q-bela",infantil:"infantil",empresas:"e-lounge",adulto:"a-rosa"},s0=(i,e,t)=>{i/=255,e/=255,t/=255;let n=Math.max(i,e,t),s=Math.min(i,e,t),r=(n+s)/2,a=n-s;return a?[(n===i?((e-t)/a+6)%6:n===e?(t-i)/a+2:(i-e)/a+4)*60,a/(1-Math.abs(2*r-1)),r]:[0,0,r]};function g5(i){let e=document.createElement("canvas"),t=90/Math.max(i.width,i.height);e.width=Math.max(1,i.width*t|0),e.height=Math.max(1,i.height*t|0);let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height).data,r=new Map;for(let c=0;c<s.length;c+=4){let[h,u,d]=s0(s[c],s[c+1],s[c+2]);if(d<.07)continue;let f=d*u*(1-d)*4,p=f<.12?"n"+(d*5|0):(h/24|0)+"-"+(d*3|0),x=r.get(p)||{n:0,r:0,g:0,b:0};x.n++,x.r+=s[c],x.g+=s[c+1],x.b+=s[c+2],r.set(p,x)}let a=e.width*e.height,o=[...r.values()].filter(c=>c.n>a*.012).map(c=>{let h=[c.r/c.n,c.g/c.n,c.b/c.n],[u,d,f]=s0(...h),p=d*(1-Math.abs(2*f-1));return{c:"#"+h.map(x=>Math.round(x).toString(16).padStart(2,"0")).join(""),v:h,h:u,l:f,viva:p,p:Math.sqrt(c.n/a)*(.12+p)*(u>65&&u<165?.45:u>8&&u<48&&f<.62&&p<.55?.2:1)}}).sort((c,h)=>h.p-c.p),l=[];for(let c of o)l.length<5&&!l.some(h=>Math.hypot(...h.v.map((u,d)=>u-c.v[d]))<52)&&l.push(c);return l.map(c=>c.c)}function d0(i){if(!i||!/^image\//.test(i.type)){We("#favisa").textContent="Escolha uma foto do celular ou do computador.";return}let e=URL.createObjectURL(i),t=new Image;t.onload=()=>{let n=Math.min(1,1e3/Math.max(t.width,t.height)),s=document.createElement("canvas");s.width=Math.round(t.width*n),s.height=Math.round(t.height*n);let r=s.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.drawImage(t,0,0,s.width,s.height),$c=s.toDataURL("image/jpeg",.78),Yu=g5(s),URL.revokeObjectURL(e),We("#fprev").src=$c,We("#fprev").hidden=!1,We("#fcor").innerHTML=ed(Yu),We("#favisa").textContent="Peguei essas cores. Agora me diz que festa \xE9.",We("#fmonta").disabled=!1,Ft("pop")},t.onerror=()=>{URL.revokeObjectURL(e),We("#favisa").textContent="N\xE3o consegui abrir essa foto. Tenta um print dela."},t.src=e}function _5(){Ie.pronta(m5[id]);let[i,e=i,t=e]=Yu;i&&(Ie.st.gc={...Ie.st.gc,flor:i,balao:i,painel:e,mesa:t},Ie.st.itens.forEach(n=>{delete n.c,Ie.malha(n)}),Ie.todos())}async function x5(){let i=window.DD?.api,e=We("#fmonta");Xn();let t=!1;if(i){e.disabled=!0,e.textContent="montando, uns 20 segundos";try{let s=new AbortController,r=setTimeout(()=>s.abort(),7e4),a=await(await fetch(i,{method:"POST",signal:s.signal,body:JSON.stringify({acao:"foto",tipo:id,foto:$c.split(",")[1]})})).json();clearTimeout(r);let o=Ie.le();a.ok&&typeof a.montagem=="string"&&(t=Ie.abre(a.montagem),t||Ie.abre(o))}catch{}e.textContent="montar em 3D",e.disabled=!1}t||_5(),We("#dfoto").close(),We("#ref img").src=$c,We("#ref").hidden=!1,nd(),Ei(),pn(),Ft("brilho");let n=We("#dica");n.textContent=t?"Montei parecido com a sua foto. Agora \xE9 s\xF3 arrumar.":"Usei as cores da sua foto num modelo meu. Agora \xE9 s\xF3 arrumar.",n.hidden=!1}function sr(i){let e=We("#barra");if(i&&!We("#rapida").hidden&&wi(!1),i!==sr.ult&&(jc=0,sr.ult=i),e.hidden=!i,document.body.classList.toggle("comsel",!!i),!i)return;We("#bnome").textContent=$t[i.id].n;let t=Ie.coresDe(i);h0(We("#bcores"),c0(ni[i.id].map((s,r)=>[s[0],t[r]]),jc));let n=$t[i.id].num;We("#bnum").hidden=!n,n&&document.activeElement!==We("#num")&&(We("#num").maxLength=$t[i.id].max,We("#num").value=i.txt),We("#baixa").disabled=!(i.y>0)}Ie.on((i,e)=>{i==="sel"&&(sr(e),e&&Ft("clique")),i==="antes"&&Xn(),i==="solta"&&(Ft("pop"),pn(),We("#dica").hidden=!0),i==="perdeu"&&(We("#perdeu").hidden=!1)});var Kr=(i,e="clique")=>{Ie.sel&&(Xn(),i(Ie.sel),Ie.todos(),pn(),Ft(e))},bo={rapida:()=>{wi(We("#rapida").hidden),Ft("clique")},frapida:()=>wi(!1),bonita:()=>{We("#fim").showModal(),a0()},abrefoto:()=>{We("#dfoto").showModal(),Ft("abre")},ffoto:()=>We("#dfoto").close(),fmonta:x5,fref:()=>{We("#ref").hidden=!0},zref:()=>We("#ref").classList.toggle("g"),gira:()=>Kr(i=>i.r=(i.r+22.5)%360),maior:()=>Kr(i=>i.s=Math.min(1.8,i.s*1.1)),menor:()=>Kr(i=>i.s=Math.max(.4,i.s/1.1)),sobe:()=>Kr(i=>i.y=Math.min(2.4,(i.y||0)+.15)),desce:()=>Kr(i=>i.y=Math.max(0,Math.round(((i.y||0)-.15)*100)/100)),luz:()=>{Ie.luz(!Ie.st.luz),Ei(),pn(),Ft("brilho")},dobra:()=>{if(!Ie.sel)return;Xn();let{id:i,x:e,z:t,r:n,s,c:r,txt:a,y:o}=Ie.sel;Ie.add(i,{x:Math.min(4.3,e+.5),z:Math.min(2.9,t+.15),r:n,s,c:r,txt:a,...o?{y:o}:{}}),pn(),Ft("pop")},tira:()=>{Xn(),Ie.tira(),pn(),Ft("passa")},solta:()=>Ie.escolhe(null),volta:()=>{ir.length&&(Mo.push(Ie.le()),Ie.abre(ir.pop()),Ei(),pn(),Yc(),wi(),Ft("passa"))},vai:()=>{Mo.length&&(ir.push(Ie.le()),Ie.abre(Mo.pop()),Ei(),pn(),Yc(),wi(),Ft("passa"))},zera:()=>{Ie.st.itens.length&&(Xn(),Ie.limpa(),pn(),Ft("passa"),td("pecas"))},foto:async()=>r0(vo||await Wn.assina(Ie.foto(1600,1200)),"minha-festa-decor-dreams.jpg"),antes:async()=>r0(await Wn.antes(ju||Ie.foto(1600,1200)),"antes-e-depois-decor-dreams.jpg"),manda:()=>{We("#fim").showModal(),a0(),We("#flista").textContent=sd().map(([i,e])=>e>1?`${e} ${i}`:i).join(", "),Ft("abre")},fecha:()=>We("#fim").close(),frente:()=>{Ie.st.esp||(Ie.cam.position.set(.7,1.7,7.1),Ie.ctl.update(),Ie.pede())}},r0=(i,e)=>{if(!i)return;let t=document.createElement("a");t.href=i,t.download=e,t.click(),Ft("brilho")},vo="",ju="";async function a0(){let i=We("#fimg"),e=We("#fprog");vo=ju="",We("#bantes").hidden=!Ie.st.esp;let t=Ie.foto(1e3,750);i.src=t,Wn.assina(t).then(r=>{vo||(i.src=r)}),We("#flista").textContent=sd().map(([r,a])=>a>1?`${a} ${r}`:r).join(", "),e.hidden=!1;let n=We("i",e);n.style.width="0",await new Promise(r=>setTimeout(r,350));let s=await Ie.capricha(1600,1200,{conta:r=>{n.style.width=r*100+"%"}});e.hidden=!0,s&&(ju=s,vo=await Wn.assina(s),i.src=vo,Ft("brilho"))}var sd=()=>{let i=new Map;return Ie.st.itens.forEach(e=>{let t=$t[e.id].n+(e.txt?` ${e.txt}`:"");i.set(t,(i.get(t)||0)+1)}),[...i]},$u=()=>location.origin+location.pathname+"#m="+encodeURIComponent(Ie.le().replace(/^foto/,"sala")),Wn=t0({M:Ie,$:We,$$:cs,Z:l0,PECAS:$t,som:Ft,guarda:pn,ativos:Ei,conta:Ku,link:$u});Object.assign(bo,Wn.A);document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;if(t.m)bo[t.m]?.();else if(t.parte)zi=t.parte,Ds=0,wi(),Ft("clique");else if(t.alvo)Ie.sel?(jc=+t.alvo,sr(Ie.sel)):(Ds=+t.alvo,wi()),Ft("clique");else if(t.nova)u0(t.nova),Ft("pop");else if(t.combo)p5(+t.combo);else if(t.filt!==void 0)cs("[data-filt]").forEach(n=>n.setAttribute("aria-pressed",n===e)),cs("[data-tp]").forEach(n=>n.hidden=!!t.filt&&n.dataset.tp!==t.filt),Ft("clique");else if(t.ftipo)id=t.ftipo,cs("[data-ftipo]").forEach(n=>n.setAttribute("aria-pressed",n===e));else if(t.aba)td(t.aba),Ft("clique");else if(t.pronta)Xn(),Wn.E.kids=Is.find(n=>n.id===t.pronta)?.t==="infantil",Ie.pronta(t.pronta),nd(t.pronta),wi(),Ei(),pn(),Ft("abre"),We("#palco3").scrollIntoView({block:"start",behavior:"smooth"});else if(t.peca){Xn();let n=()=>Math.random()-.5;Ie.add(t.peca,$t[t.peca].g==="fundo"?{x:n()*.6}:$t[t.peca].pousa?{x:n()*1.2,z:.7}:{x:n()*2,z:.5+n()*.6}),pn(),Ft("pop"),We("#dica").hidden=!1}else t.pal?(Xn(),Ie.paleta(+t.pal),Ei(),pn(),sr(Ie.sel),Ft("brilho")):t.hora?(Xn(),Ie.ambiente(Ie.st.amb,+t.hora),Ei(),pn(),Ft("passa")):t.amb&&(Xn(),We("#tiraesp").hidden=!0,Ie.ambiente(t.amb),Ei(),pn(),Ft("passa"))});var o0=0;document.addEventListener("input",i=>{if(i.target.type!=="color")return;let e=i.target.value,t=i.target;t.dataset.ja||(t.dataset.ja=1,Xn()),clearTimeout(o0),o0=setTimeout(()=>u0(e,!0),140)});We("#num").addEventListener("input",i=>{let e=i.target.value.replace(/[^\p{L}\d &+!.♥]/gu,"").slice(0,$t[Ie.sel?.id]?.max||2);e!==i.target.value&&(i.target.value=e),e.trim()&&Ie.sel?.txt&&!/[_,;|]/.test(e)&&(Ie.sel.txt=e,Ie.malha(Ie.sel),Ie.todos(),pn())});We("#zap3").addEventListener("click",()=>{let i=Wn.mudou(),e=Wn.E.proj?`Oi, Franciana! Mexi no projeto da festa${Wn.E.proj.n?" ("+Wn.E.proj.n+")":""}.

${i.join(`
`)||"N\xE3o mudei nada, gostei assim."}

Pra ver em 3D: ${$u()}`:`Oi, Franciana! Montei uma ideia de festa no site.

Cores: ${i0().join("; ")||Ti[Ie.st.pal][0]}
${We("#ref").hidden?"":`Tenho uma foto de refer\xEAncia, mando aqui na conversa.
`}Lugar: ${Jr[Ie.st.amb]?.n||"na foto do meu espa\xE7o"}
Pe\xE7as: ${sd().map(([t,n])=>n>1?`${n} ${t}`:t).join(", ")}

Pra ver em 3D: ${$u()}`;window.DDpedido?.({origem:Wn.E.proj?"projeto":"montador",nome:Wn.E.proj?.n||"",ideia:i.join("; "),montagem:Ie.le(),cores:i0().join("; ")}),open(`https://wa.me/${l0}?text=${encodeURIComponent(e)}`,"_blank","noopener")});We("#faviso").textContent=window.DD?.api?"Pra montar, a foto passa pela IA do Google. O site n\xE3o guarda a foto.":"A foto fica s\xF3 no seu aparelho.";We("#farq").addEventListener("change",i=>d0(i.target.files[0]));addEventListener("paste",i=>{let e=[...i.clipboardData?.files||[]][0];e&&We("#dfoto").open&&d0(e)});addEventListener("keydown",i=>{if(!Ie.sel||/INPUT|TEXTAREA/.test(i.target.tagName)||We("dialog[open]"))return;let e={ArrowLeft:["x",-.1],ArrowRight:["x",.1],ArrowUp:["z",-.1],ArrowDown:["z",.1]}[i.key];e?(i.preventDefault(),Kr(t=>t[e[0]]+=e[1],"")):i.key==="Delete"||i.key==="Backspace"?bo.tira():i.key==="r"?bo.gira():i.key==="Escape"&&bo.solta()});var So=new URLSearchParams(location.hash.slice(1)),Ju=new URLSearchParams(location.search).get("p"),rr=!1;(So.get("pj")||So.get("j"))&&(rr=await Wn.chega(So),!rr&&!Wn.E.papel&&window.DDporta&&(window.DDporta("Esse link n\xE3o abriu. Me chama no WhatsApp que eu mando outro."),await new Promise(()=>{})));!rr&&So.get("m")&&(rr=Ie.abre(So.get("m")));if(!rr&&!Ju)try{let i=localStorage.getItem("dd-montagem");i&&(rr=Ie.abre(i.replace(/^foto/,"sala")))}catch{}rr||(Ie.pronta(Ju||"f-lago"),nd(Ju||"f-lago"));Ei();Ku();Yc();td("prontas");document.body.classList.add("pronto3");window.DDM=Ie;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
