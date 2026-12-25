var bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jd=0,Vh=1,$d=2;var js=1,Kd=2,Gr=3,Qs=0,rn=1,Ht=2,ji=0,Hr=1,ja=2,Gh=3,Hh=4,zl=5;var Ji=100,ef=101,tf=102,nf=103,sf=104,rf=200,Ja=201,af=202,of=203,Wh=204,Xh=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,al=0,ol=1,ll=2,Qr=3,cl=4,hl=5,ul=6,dl=7,kl=0,_f=1,xf=2,li=0,qh=1,Zh=2,Yh=3,$a=4,jh=5,Jh=6,$h=7;var Kh=300,$i=301,As=302,Ka=303,eo=304,ms=1e3,si=1001,Ar=1002,qt=1003,Vl=1004;var eu=1005;var xn=1006,yf=1007;var Js=1008;var kn=1009,tu=1010,nu=1011,Wr=1012,Gl=1013,vi=1014,Fn=1015,Vn=1016,Hl=1017,Wl=1018,$s=1020,iu=35902,su=35899,ru=1021,au=1022,Mi=1023,Pi=1026,Fi=1027,Xl=1028,ql=1029,Ts=1030,Zl=1031;var Yl=1033,to=33776,no=33777,io=33778,so=33779,jl=35840,Jl=35841,$l=35842,Kl=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,ro=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,dc=37814,fc=37815,pc=37816,mc=37817,gc=37818,_c=37819,xc=37820,yc=37821,vc=36492,Mc=36494,bc=36495,Sc=36283,Qc=36284,ao=36285,Ac=36286;var va=2300,fl=2301,sl=2302,Th=2303,Eh=2400,wh=2401,Ch=2402;var vf=3200;var oo=0,Mf=1,Ki="",nn="srgb",Ma="srgb-linear",ba="linear",wt="srgb";var rl=7680;var bf=519,Sf=512,Qf=513,Af=514,ou=515,Tf=516,Ef=517,lu=518,cu=519,wf=35044;var hu="300 es",ri=2e3,Tr=2001;function p0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var m0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(m0.Float16Array=Float16Array);function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=Sa("canvas");return i.style.display="block",i}var ad={},Er=null;function uu(...i){let e="THREE."+i.shift();Er?Er("log",e,...i):console.log(e,...i)}function Rf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Rf(i);let e="THREE."+i.shift();if(Er)Er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Rf(i);let e="THREE."+i.shift();if(Er)Er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ri(...i){let e=i.join(" ");e in ad||(ad[e]=!0,it(...i))}function Pf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var If={[al]:al,[ll]:ul,[cl]:cl,[Qr]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:Qr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,ga=Math.PI/180,ks=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function _0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function x0(i,e,t){return i!==e?(t-i)/(e-i):0}function _a(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return _a(i,e,1-Math.exp(-t*n))}function v0(i,e=1){return e-Math.abs(du(i,e*2)-e)}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Q0(i,e){return i+Math.random()*(e-i)}function A0(i){return i*(.5-Math.random())}function T0(i){i!==void 0&&(od=i);let e=od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(i){return i*ga}function w0(i){return i*ks}function C0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function R0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function P0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ff(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ci={DEG2RAD:ga,RAD2DEG:ks,generateUUID:Ks,clamp:pt,euclideanModulo:du,mapLinear:_0,inverseLerp:x0,lerp:_a,damp:y0,pingpong:v0,smoothstep:M0,smootherstep:b0,randInt:S0,randFloat:Q0,randFloatSpread:A0,seededRandom:T0,degToRad:E0,radToDeg:w0,isPowerOfTwo:C0,ceilPowerOfTwo:R0,floorPowerOfTwo:lo,setQuaternionFromProperEuler:P0,normalize:Ff,denormalize:Df},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);m=Math.sin(m*S)/C,o=Math.sin(o*S)/C,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new R,ld=new yt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],S=s[1],C=s[4],M=s[7],P=s[2],y=s[5],_=s[8];return r[0]=a*x+o*S+l*P,r[3]=a*g+o*C+l*y,r[6]=a*m+o*M+l*_,r[1]=c*x+h*S+u*P,r[4]=c*g+h*C+u*y,r[7]=c*m+h*M+u*_,r[2]=d*x+f*S+p*P,r[5]=d*g+f*C+p*y,r[8]=d*m+f*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new tt,cd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I0(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var bt=I0();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Sa("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var F0=0,ih=new R,Dn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=xn,a=Js,o=Mi,l=kn,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ks(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Kh;Dn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,M=(f+1)/2,P=(m+1)/2,y=(h+d)/4,_=(u+x)/4,T=(p+g)/4;return C>M&&C>P?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=y/n,r=_/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qa=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L0,e,N0)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),us.crossVectors(n,Xn),us.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),us.crossVectors(n,Xn)),us.normalize(),To.crossVectors(Xn,us),s[0]=us.x,s[4]=To.x,s[8]=Xn.x,s[1]=us.y,s[5]=To.y,s[9]=Xn.y,s[2]=us.z,s[6]=To.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],S=n[3],C=n[7],M=n[11],P=n[15],y=s[0],_=s[4],T=s[8],U=s[12],L=s[1],H=s[5],$=s[9],z=s[13],K=s[2],ne=s[6],ce=s[10],ie=s[14],oe=s[3],X=s[7],ge=s[11],Se=s[15];return r[0]=a*y+o*L+l*K+c*oe,r[4]=a*_+o*H+l*ne+c*X,r[8]=a*T+o*$+l*ce+c*ge,r[12]=a*U+o*z+l*ie+c*Se,r[1]=h*y+u*L+d*K+f*oe,r[5]=h*_+u*H+d*ne+f*X,r[9]=h*T+u*$+d*ce+f*ge,r[13]=h*U+u*z+d*ie+f*Se,r[2]=p*y+x*L+g*K+m*oe,r[6]=p*_+x*H+g*ne+m*X,r[10]=p*T+x*$+g*ce+m*ge,r[14]=p*U+x*z+g*ie+m*Se,r[3]=S*y+C*L+M*K+P*oe,r[7]=S*_+C*H+M*ne+P*X,r[11]=S*T+C*$+M*ce+P*ge,r[15]=S*U+C*z+M*ie+P*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],S=l*f-c*d,C=o*f-c*u,M=o*d-l*u,P=a*f-c*h,y=a*d-l*h,_=a*u-o*h;return t*(x*S-g*C+m*M)-n*(p*S-g*P+m*y)+s*(p*C-x*P+m*_)-r*(p*M-x*y+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],S=t*o-n*a,C=t*l-s*a,M=t*c-r*a,P=n*l-s*o,y=n*c-r*o,_=s*c-r*l,T=h*x-u*p,U=h*g-d*p,L=h*m-f*p,H=u*g-d*x,$=u*m-f*x,z=d*m-f*g,K=S*z-C*$+M*H+P*L-y*U+_*T;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/K;return e[0]=(o*z-l*$+c*H)*ne,e[1]=(s*$-n*z-r*H)*ne,e[2]=(x*_-g*y+m*P)*ne,e[3]=(d*y-u*_-f*P)*ne,e[4]=(l*L-a*z-c*U)*ne,e[5]=(t*z-s*L+r*U)*ne,e[6]=(g*M-p*_-m*C)*ne,e[7]=(h*_-d*M+f*C)*ne,e[8]=(a*$-o*L+c*T)*ne,e[9]=(n*L-t*$-r*T)*ne,e[10]=(p*y-x*M+m*S)*ne,e[11]=(u*M-h*y-f*S)*ne,e[12]=(o*U-a*H-l*T)*ne,e[13]=(t*H-n*U+s*T)*ne,e[14]=(x*C-p*P-g*S)*ne,e[15]=(h*P-u*C+d*S)*ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,S=l*c,C=l*h,M=l*u,P=n.x,y=n.y,_=n.z;return s[0]=(1-(x+m))*P,s[1]=(f+M)*P,s[2]=(p-C)*P,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(d+m))*y,s[6]=(g+S)*y,s[7]=0,s[8]=(p+C)*_,s[9]=(g-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Tr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new R,di=new _t,L0=new R(0,0,0),N0=new R(1,1,1),us=new R,To=new R,Xn=new R,ud=new _t,dd=new yt,Rt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rt.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U0=0,fd=new R,ur=new yt,zi=new _t,Eo=new R,la=new R,B0=new R,O0=new yt,pd=new R(1,0,0),md=new R(0,1,0),gd=new R(0,0,1),_d={type:"added"},z0={type:"removed"},dr={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,ah=!0,Jt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Rt,n=new yt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new tt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(la,Eo,this.up):zi.lookAt(Eo,la,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(zi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),dr.child=e,this.dispatchEvent(dr),dr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=e}};Jt.DEFAULT_UP=new R(0,1,0);var Ft=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function oh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=du(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oh(a,r,e+1/3),this.g=oh(a,r,e),this.b=oh(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return bt.workingToColorSpace(An.copy(this),e),Math.round(pt(An.r*255,0,255))*65536+Math.round(pt(An.g*255,0,255))*256+Math.round(pt(An.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=nn){bt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Ns),fi.s===0&&(fi.h=Ns.h),Ns.s===0&&(Ns.h=fi.h);let n=_a(fi.h,Ns.h,t),s=_a(fi.s,Ns.s,t),r=_a(fi.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ge;Ge.NAMES=Lf;var gs=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rt,this.environmentIntensity=1,this.environmentRotation=new Rt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new R,ki=new R,lh=new R,Vi=new R,fr=new R,pr=new R,xd=new R,ch=new R,hh=new R,uh=new R,dh=new Ut,fh=new Ut,ph=new Ut,Aa=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),ki.subVectors(n,t),lh.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(ki),l=pi.dot(lh),c=ki.dot(ki),h=ki.dot(lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),ki.subVectors(e,t),pi.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),pi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),pr.subVectors(r,n),ch.subVectors(e,n);let l=fr.dot(ch),c=pr.dot(ch);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,s);let h=fr.dot(hh),u=pr.dot(hh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(fr,a);uh.subVectors(e,r);let f=fr.dot(uh),p=pr.dot(uh);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return xd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(xd,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),Co.subVectors(this.max,ca),mr.subVectors(e.a,ca),gr.subVectors(e.b,ca),_r.subVectors(e.c,ca),!mh(V0,mr,gr,_r,Co)))return!1;ds.subVectors(gr,mr),fs.subVectors(_r,gr),Us.subVectors(mr,_r);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Us.z,Us.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return mh(t,mr,gr,_r,Co)?(Ro.crossVectors(ds,fs),t=[Ro.x,Ro.y,Ro.z],mh(t,mr,gr,_r,Co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new R,new R,new R,new R,new R,new R,new R,new R],mi=new R,wo=new Ii,mr=new R,gr=new R,_r=new R,ds=new R,fs=new R,Us=new R,ca=new R,Co=new R,Ro=new R,Bs=new R,V0=[1,0,0,0,1,0,0,0,1];function mh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new R,Po=new he,G0=0,_n=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wf,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.array)}};var Pr=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ir=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},H0=new Ii,ha=new R,gh=new R,Di=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(gh)),this.expandByPoint(ha.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},W0=0,ii=new _t,_h=new Jt,xr=new R,qn=new Ii,ua=new Ii,wi=new R,Io=new R,Do=new R,Pt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p0(e)?Ir:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,qn.min),Do.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Do)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Io.addVectors(qn.min,ua.min),Do.addVectors(qn.max,ua.max),qn.expandByPoint(Io),qn.expandByPoint(Do)):(qn.expandByPoint(ua.min),qn.expandByPoint(ua.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)wi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wi.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),wi.add(xr)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new R,l[U]=new R;let h=new R,u=new R,d=new R,f=new he,p=new he,x=new he,g=new R,m=new R;function S(U,L,H){c[U]=c[L]=c[H]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,H),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,H),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let $=1/(p.x*x.y-x.x*p.y);isFinite($)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar($),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar($),o[U].add(g),o[L].add(g),o[H].add(g),l[U].add(m),l[L].add(m),l[H].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let U=0,L=C.length;U<L;++U){let H=C[U],$=H.start,z=H.count;for(let K=$,ne=Math.min(e.count,$+z);K<ne;K+=3)S(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let M=new R,P=new R,y=new R,_=new R;function T(U){y.fromBufferAttribute(s,U),_.copy(y);let L=o[U];M.copy(L),M.sub(y.multiplyScalar(y.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),P.crossVectors(_,L);let $=P.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,$)}for(let U=0,L=n.count;U<L;++U)c[U]&&T(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new _n(d,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xh=new R,X0=new R,q0=new tt,In=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xh.subVectors(n,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||q0.getNormalMatrix(e),s=this.coplanarPoint(xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z0=0,ai=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Hr,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new R,yh=new R,Fo=new R,Lo=new R,qi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=Lo.dot(this.direction),l=-Lo.dot(Fo),c=Lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(Fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,S=n.y-a.y,C=n.z-a.z,M=Math.abs(l),P=Math.abs(c),y=Math.abs(h),_,T,U,L,H,$,z,K,ne,ce,ie,oe;if(M>=P&&M>=y?(U=l,$=u,ne=p,oe=m,l>=0?(_=c,T=h,L=d,H=f,z=x,K=g,ce=S,ie=C):(_=h,T=c,L=f,H=d,z=g,K=x,ce=C,ie=S)):P>=y?(U=c,$=d,ne=x,oe=S,c>=0?(_=h,T=l,L=f,H=u,z=g,K=p,ce=C,ie=m):(_=l,T=h,L=u,H=f,z=p,K=g,ce=m,ie=C)):(U=h,$=f,ne=g,oe=C,h>=0?(_=l,T=c,L=u,H=d,z=p,K=x,ce=m,ie=S):(_=c,T=l,L=d,H=u,z=x,K=p,ce=S,ie=m)),U===0)return null;let X=_/U,ge=T/U,Se=1/U,Ie=L-X*$,qe=H-ge*$,fe=z-X*ne,Te=K-ge*ne,Le=ce-X*oe,Ze=ie-ge*oe,v=Le*Te-Ze*fe,E=Ie*Ze-qe*Le,w=fe*qe-Te*Ie;if(s){if(v<0||E<0||w<0)return null}else if((v<0||E<0||w<0)&&(v>0||E>0||w>0))return null;let D=v+E+w;if(D===0)return null;let ee=Se*(v*$+E*ne+w*oe);return(D>0?ee<0:ee>0)?null:this.at(ee/D,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rt,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new _t,Os=new qi,No=new Di,vd=new R,Uo=new R,Bo=new R,Oo=new R,Md=new R,bd=new R,Sd=new R,zo=new he,ko=new he,Vo=new he,vh=new Ut,Go=new Ut,Qd=new R,Ho=new R,ht=class extends Jt{constructor(e=new Pt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vh.fromBufferAttribute(a[c],t),o?Go.addScaledVector(vh,u):Go.addScaledVector(vh.sub(n),u))}n.add(Go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(No.containsPoint(Os.origin)===!1&&(Os.intersectSphere(No,vd)===null||Os.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(yd.copy(r).invert(),Os.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),C=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,P=C;M<P;M+=3){let y=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);s=Wo(this,m,e,n,c,h,u,y,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),C=o.getX(g+1),M=o.getX(g+2);s=Wo(this,a,e,n,c,h,u,S,C,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),C=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,P=C;M<P;M+=3){let y=M,_=M+1,T=M+2;s=Wo(this,m,e,n,c,h,u,y,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,C=g+1,M=g+2;s=Wo(this,a,e,n,c,h,u,S,C,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Y0(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qs,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:i}}function Wo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Uo),i.getVertexAttribute("position",l,Bo),i.getVertexAttribute("position",c,Oo);let h=Y0(i,e,t,n,Uo,Bo,Oo,Qd);if(h){let u=new R;Aa.getBarycoord(Qd,Uo,Bo,Oo,u),s&&(i.getVertexAttribute("uv",o,zo),i.getVertexAttribute("uv",l,ko),i.getVertexAttribute("uv",c,Vo),h.uv=new he().addScaledVector(zo,u.x).addScaledVector(ko,u.y).addScaledVector(Vo,u.z)),r&&(i.getVertexAttribute("uv1",o,zo),i.getVertexAttribute("uv1",l,ko),i.getVertexAttribute("uv1",c,Vo),h.uv1=new he().addScaledVector(zo,u.x).addScaledVector(ko,u.y).addScaledVector(Vo,u.z)),a&&(i.getVertexAttribute("normal",o,Md),i.getVertexAttribute("normal",l,bd),i.getVertexAttribute("normal",c,Sd),h.normal=new R().addScaledVector(Md,u.x).addScaledVector(bd,u.y).addScaledVector(Sd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Aa.getNormal(Uo,Bo,Oo,d.normal),h.face=d,h.barycoord=u}return h}var Ta=class extends Dn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,h=qt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends _n{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new _t,Ad=new _t,Xo=[],Td=new Ii,j0=new _t,da=new ht,fa=new Di,Yn=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Td.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Td)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),fa.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Ad.multiplyMatrices(n,yr),da.matrixWorld=Ad,da.raycast(e,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,Xl,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new Di,J0=new he(.5,.5),qo=new R,_s=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],C=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,m-p,P-S).normalize(),s[1].setComponents(c+a,f+h,m+p,P+S).normalize(),s[2].setComponents(c+o,f+u,m+x,P+C).normalize(),s[3].setComponents(c-o,f-u,m-x,P-C).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,m-g,P-M).normalize();else if(s[4].setComponents(c-l,f-d,m-g,P-M).normalize(),t===ri)s[5].setComponents(c+l,f+d,m+g,P+M).normalize();else if(t===Tr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=J0.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new _t,_l=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(Ed,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ea=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new R,yl=new R,wd=new _t,pa=new qi,Zo=new Di,Mh=new R,Cd=new R,vl=class extends Jt{constructor(e=new Pt,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xl.fromBufferAttribute(t,s-1),yl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xl.distanceTo(yl);e.setAttribute("lineDistance",new at(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;wd.copy(s).invert(),pa.copy(e.ray).applyMatrix4(wd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),S=h.getX(x+1),C=Yo(this,e,pa,l,m,S,x);C&&t.push(C)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Yo(this,e,pa,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Yo(this,e,pa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Yo(this,e,pa,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),yl.fromBufferAttribute(o,r),t.distanceSqToSegment(xl,yl,Mh,Cd)>n)return;Mh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mh);if(!(c<e.near||c>e.far))return{distance:c,point:Cd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rd=new R,Pd=new R,Ml=class extends vl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rd.fromBufferAttribute(t,s),Pd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Pd);e.setAttribute("lineDistance",new at(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xs=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Id=new _t,Rh=new qi,jo=new Di,Jo=new R,Vs=class extends Jt{constructor(e=new Pt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Id.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Id);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Jo.fromBufferAttribute(u,g),Dd(Jo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Jo.fromBufferAttribute(u,p),Dd(Jo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dd(i,e,t,n,s,r,a){let o=Rh.distanceSqToPoint(i);if(o<t){let l=new R;Rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wa=class extends Dn{constructor(e=[],t=$i,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_i=class extends Dn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Dn{constructor(e,t,n=vi,s,r,a,o=qt,l=qt,c,h=Pi,u=1){if(h!==Pi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends Zi{constructor(e,t=vi,n=$i,s,r,a=qt,o=qt,l,c=Pi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(x,g,m,S,C,M,P,y,_,T,U){let L=M/_,H=P/T,$=M/2,z=P/2,K=y/2,ne=_+1,ce=T+1,ie=0,oe=0,X=new R;for(let ge=0;ge<ce;ge++){let Se=ge*H-z;for(let Ie=0;Ie<ne;Ie++){let qe=Ie*L-$;X[x]=qe*S,X[g]=Se*C,X[m]=K,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=y>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ie/_),u.push(1-ge/T),ie+=1}}for(let ge=0;ge<T;ge++)for(let Se=0;Se<_;Se++){let Ie=d+Se+ne*ge,qe=d+Se+ne*(ge+1),fe=d+(Se+1)+ne*(ge+1),Te=d+(Se+1)+ne*ge;l.push(Ie,qe,Te),l.push(qe,fe,Te),oe+=6}o.addGroup(f,oe,U),f+=oe,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Pa=class i extends Pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,g=new R,m=new R;for(let S=0;S<=p;S++){let C=0,M=0,P=0,y=0;if(S<=n){let U=S/n,L=U*Math.PI/2;M=-h-e*Math.cos(L),P=e*Math.sin(L),y=-e*Math.cos(L),C=U*u}else if(S<=n+r){let U=(S-n)/r;M=-h+U*t,P=e,y=0,C=u+U*d}else{let U=(S-n-r)/n,L=U*Math.PI/2;M=h+e*Math.sin(L),P=e*Math.cos(L),y=e*Math.sin(L),C=u+d+U*u}let _=Math.max(0,Math.min(1,C/f)),T=0;S===0?T=-.5/s:S===p&&(T=.5/s);for(let U=0;U<=s;U++){let L=U/s,H=L*Math.PI*2,$=Math.sin(H),z=Math.cos(H);m.x=-P*z,m.y=M,m.z=P*$,o.push(m.x,m.y,m.z),g.set(-P*z,y,P*$),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+T,_)}if(S>0){let U=(S-1)*x;for(let L=0;L<s;L++){let H=U+L,$=U+L+1,z=S*x+L,K=S*x+L+1;a.push(H,$,z),a.push($,K,z)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Fr=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new R,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;S(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function S(){let M=new R,P=new R,y=0,_=(t-e)/n;for(let T=0;T<=r;T++){let U=[],L=T/r,H=L*(t-e)+e;for(let $=0;$<=s;$++){let z=$/s,K=z*l+o,ne=Math.sin(K),ce=Math.cos(K);P.x=H*ne,P.y=-L*n+g,P.z=H*ce,u.push(P.x,P.y,P.z),M.set(ne,_,ce).normalize(),d.push(M.x,M.y,M.z),f.push(z,1-L),U.push(p++)}x.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let L=x[U][T],H=x[U+1][T],$=x[U+1][T+1],z=x[U][T+1];(e>0||U!==0)&&(h.push(L,H,z),y+=3),(t>0||U!==r-1)&&(h.push(H,$,z),y+=3)}c.addGroup(m,y,0),m+=y}function C(M){let P=p,y=new he,_=new R,T=0,U=M===!0?e:t,L=M===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,g*L,0),d.push(0,L,0),f.push(.5,.5),p++;let H=p;for(let $=0;$<=s;$++){let K=$/s*l+o,ne=Math.cos(K),ce=Math.sin(K);_.x=U*ce,_.y=g*L,_.z=U*ne,u.push(_.x,_.y,_.z),d.push(0,L,0),y.x=ne*.5+.5,y.y=ce*.5*L+.5,f.push(y.x,y.y),p++}for(let $=0;$<s;$++){let z=P+$,K=H+$;M===!0?h.push(K,K+1,z):h.push(K+1,K,z),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class i extends Un{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,l=new _t;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bl=class extends Lr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fd=new R,Ld=new R,bh=new pu,Sh=new pu,Qh=new pu,oi=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ld.subVectors(s[0],s[1]).add(s[0]),c=Ld);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Qh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bh.calc(l),Sh.calc(l),Qh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $0(i,e){let t=1-i;return t*t*e}function K0(i,e){return 2*(1-i)*i*e}function e1(i,e){return i*i*e}function xa(i,e,t,n){return $0(i,e)+K0(i,t)+e1(i,n)}function t1(i,e){let t=1-i;return t*t*t*e}function n1(i,e){let t=1-i;return 3*t*t*i*e}function i1(i,e){return 3*(1-i)*i*i*e}function s1(i,e){return i*i*i*e}function ya(i,e,t,n,s){return t1(i,e)+n1(i,t)+i1(i,n)+s1(i,s)}var Ia=class extends jn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ya(e,s.x,r.x,a.x,o.x),ya(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends jn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ya(e,s.x,r.x,a.x,o.x),ya(e,s.y,r.y,a.y,o.y),ya(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends jn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends jn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends jn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xi=class extends jn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y),xa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Nd(o,l.x,c.x,h.x,u.x),Nd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:oi,CubicBezierCurve:Ia,CubicBezierCurve3:Sl,EllipseCurve:Lr,LineCurve:Da,LineCurve3:Ql,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:xi,SplineCurve:La}),Tl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bn=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ia(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new La(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Lr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wn=class extends Bn{constructor(e){super(e),this.uuid=Ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Bn().fromJSON(s))}return this}};function r1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=h1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Na(r,a,t,o,l,c,0),a}function Nf(i,e,t,n,s){let r;if(s===M1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ud(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ud(a/n|0,i[a],i[a+1],r);return r&&Nr(r,r.next)&&(Ba(r),r=r.next),r}function Hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Nr(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Na(i,e,t,n,s,r,a){if(!i)return;!a&&r&&m1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?o1(i,n,s,r):a1(i)){e.push(l.i,i.i,c.i),Ba(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=l1(Hs(i),e),Na(i,e,t,n,s,r,2)):a===2&&c1(i,e,t,n,s,r):Na(Hs(i),e,t,n,s,r,1);break}}}function a1(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ma(s,o,r,l,a,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=Ph(f,p,e,t,n),S=Ph(x,g,e,t,n),C=i.prevZ,M=i.nextZ;for(;C&&C.z>=m&&M&&M.z<=S;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=g&&C!==s&&C!==a&&ma(o,h,l,u,c,d,C.x,C.y)&&Xt(C.prev,C,C.next)>=0||(C=C.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&ma(o,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=g&&C!==s&&C!==a&&ma(o,h,l,u,c,d,C.x,C.y)&&Xt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;M&&M.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&ma(o,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function l1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Nr(n,s)&&Bf(n,t,t.next,s)&&Ua(n,s)&&Ua(s,n)&&(e.push(n.i,t.i,s.i),Ba(t),Ba(t.next),t=i=s),t=t.next}while(t!==i);return Hs(t)}function c1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x1(a,o)){let l=Of(a,o);a=Hs(a,a.next),l=Hs(l,l.next),Na(a,e,t,n,s,r,0),Na(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function h1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_1(c))}s.sort(u1);for(let r=0;r<s.length;r++)t=d1(s[r],t);return t}function u1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function d1(i,e){let t=f1(i,e);if(!t)return e;let n=Of(t,i);return Hs(n,n.next),Hs(t,t.next)}function f1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Nr(i,t))return t;do{if(Nr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Uf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ua(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&p1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function p1(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function m1(i,e,t,n){let s=i;do s.z===0&&(s.z=Ph(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,g1(s)}function g1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ph(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ma(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Uf(i,e,t,n,s,r,a,o)}function x1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y1(i,e)&&(Ua(i,e)&&Ua(e,i)&&v1(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Nr(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Nr(i,e){return i.x===e.x&&i.y===e.y}function Bf(i,e,t,n){let s=Ko(Xt(i,e,t)),r=Ko(Xt(i,e,n)),a=Ko(Xt(t,n,i)),o=Ko(Xt(t,n,e));return!!(s!==r&&a!==o||s===0&&$o(i,t,e)||r===0&&$o(i,n,e)||a===0&&$o(t,i,n)||o===0&&$o(t,e,n))}function $o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function y1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ua(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function v1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Of(i,e){let t=Ih(i.i,i.x,i.y),n=Ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ud(i,e,t,n){let s=Ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dh=class{static triangulate(e,t,n=2){return r1(e,t,n)}},Zn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bd(e),Od(n,e);let a=e.length;t.forEach(Bd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Od(n,t[l]);let o=Dh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ws=class i extends Pt{constructor(e=new wn([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:b1,C,M=!1,P,y,_,T;if(m){C=m.getSpacedPoints(h),M=!0,d=!1;let F=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,F),y=new R,_=new R,T=new R}d||(g=0,f=0,p=0,x=0);let U=o.extractPoints(c),L=U.shape,H=U.holes;!Zn.isClockWise(L)&&(L=L.reverse());for(let F=0,B=H.length;F<B;F++){let N=H[F];Zn.isClockWise(N)&&(H[F]=N.reverse())}function z(F){let N=10000000000000001e-36,q=F[0];for(let J=1;J<=F.length;J++){let pe=J%F.length,me=F[pe],W=me.x-q.x,V=me.y-q.y,xe=W*W+V*V,k=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(q.x),Math.abs(q.y)),dt=N*k*k;if(xe<=dt){F.splice(pe,1),J--;continue}q=me}}z(L),H.forEach(z);let K=H.length,ne=L;for(let F=0;F<K;F++){let B=H[F];L=L.concat(B)}function ce(F,B,N){return B||ot("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(B,N)}let ie=L.length;function oe(F,B,N){let q,J,pe,me=F.x-B.x,W=F.y-B.y,V=N.x-F.x,xe=N.y-F.y,k=me*me+W*W,dt=me*xe-W*V;if(Math.abs(dt)>Number.EPSILON){let ut=Math.sqrt(k),mt=Math.sqrt(V*V+xe*xe),Ae=B.x-W/ut,st=B.y+me/ut,We=N.x-xe/mt,rt=N.y+V/mt,I=((We-Ae)*xe-(rt-st)*V)/(me*xe-W*V);q=Ae+me*I-F.x,J=st+W*I-F.y;let b=q*q+J*J;if(b<=2)return new he(q,J);pe=Math.sqrt(b/2)}else{let ut=!1;me>Number.EPSILON?V>Number.EPSILON&&(ut=!0):me<-Number.EPSILON?V<-Number.EPSILON&&(ut=!0):Math.sign(W)===Math.sign(xe)&&(ut=!0),ut?(q=-W,J=me,pe=Math.sqrt(k)):(q=me,J=W,pe=Math.sqrt(k/2))}return new he(q/pe,J/pe)}let X=[];for(let F=0,B=ne.length,N=B-1,q=F+1;F<B;F++,N++,q++)N===B&&(N=0),q===B&&(q=0),X[F]=oe(ne[F],ne[N],ne[q]);let ge=[],Se,Ie=X.concat();for(let F=0,B=K;F<B;F++){let N=H[F];Se=[];for(let q=0,J=N.length,pe=J-1,me=q+1;q<J;q++,pe++,me++)pe===J&&(pe=0),me===J&&(me=0),Se[q]=oe(N[q],N[pe],N[me]);ge.push(Se),Ie=Ie.concat(Se)}let qe;if(g===0)qe=Zn.triangulateShape(ne,H);else{let F=[],B=[];for(let N=0;N<g;N++){let q=N/g,J=f*Math.cos(q*Math.PI/2),pe=p*Math.sin(q*Math.PI/2)+x;for(let me=0,W=ne.length;me<W;me++){let V=ce(ne[me],X[me],pe);E(V.x,V.y,-J),q===0&&F.push(V)}for(let me=0,W=K;me<W;me++){let V=H[me];Se=ge[me];let xe=[];for(let k=0,dt=V.length;k<dt;k++){let ut=ce(V[k],Se[k],pe);E(ut.x,ut.y,-J),q===0&&xe.push(ut)}q===0&&B.push(xe)}}qe=Zn.triangulateShape(F,B)}let fe=qe.length,Te=p+x;for(let F=0;F<ie;F++){let B=d?ce(L[F],Ie[F],Te):L[F];M?(_.copy(P.normals[0]).multiplyScalar(B.x),y.copy(P.binormals[0]).multiplyScalar(B.y),T.copy(C[0]).add(_).add(y),E(T.x,T.y,T.z)):E(B.x,B.y,0)}for(let F=1;F<=h;F++)for(let B=0;B<ie;B++){let N=d?ce(L[B],Ie[B],Te):L[B];M?(_.copy(P.normals[F]).multiplyScalar(N.x),y.copy(P.binormals[F]).multiplyScalar(N.y),T.copy(C[F]).add(_).add(y),E(T.x,T.y,T.z)):E(N.x,N.y,u/h*F)}for(let F=g-1;F>=0;F--){let B=F/g,N=f*Math.cos(B*Math.PI/2),q=p*Math.sin(B*Math.PI/2)+x;for(let J=0,pe=ne.length;J<pe;J++){let me=ce(ne[J],X[J],q);E(me.x,me.y,u+N)}for(let J=0,pe=H.length;J<pe;J++){let me=H[J];Se=ge[J];for(let W=0,V=me.length;W<V;W++){let xe=ce(me[W],Se[W],q);M?E(xe.x,xe.y+C[h-1].y,C[h-1].x+N):E(xe.x,xe.y,u+N)}}}Le(),Ze();function Le(){let F=s.length/3;if(d){let B=0,N=ie*B;for(let q=0;q<fe;q++){let J=qe[q];w(J[2]+N,J[1]+N,J[0]+N)}B=h+g*2,N=ie*B;for(let q=0;q<fe;q++){let J=qe[q];w(J[0]+N,J[1]+N,J[2]+N)}}else{for(let B=0;B<fe;B++){let N=qe[B];w(N[2],N[1],N[0])}for(let B=0;B<fe;B++){let N=qe[B];w(N[0]+ie*h,N[1]+ie*h,N[2]+ie*h)}}n.addGroup(F,s.length/3-F,0)}function Ze(){let F=s.length/3,B=0;v(ne,B),B+=ne.length;for(let N=0,q=H.length;N<q;N++){let J=H[N];v(J,B),B+=J.length}n.addGroup(F,s.length/3-F,1)}function v(F,B){let N=F.length;for(;--N>=0;){let q=N,J=N-1;J<0&&(J=F.length-1);for(let pe=0,me=h+g*2;pe<me;pe++){let W=ie*pe,V=ie*(pe+1),xe=B+q+W,k=B+J+W,dt=B+J+V,ut=B+q+V;D(xe,k,dt,ut)}}}function E(F,B,N){l.push(F),l.push(B),l.push(N)}function w(F,B,N){ee(F),ee(B),ee(N);let q=s.length/3,J=S.generateTopUV(n,s,q-3,q-2,q-1);te(J[0]),te(J[1]),te(J[2])}function D(F,B,N,q){ee(F),ee(B),ee(q),ee(B),ee(N),ee(q);let J=s.length/3,pe=S.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);te(pe[0]),te(pe[1]),te(pe[3]),te(pe[1]),te(pe[2]),te(pe[3])}function ee(F){s.push(l[F*3+0]),s.push(l[F*3+1]),s.push(l[F*3+2])}function te(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return S1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,e.options)}},b1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-p),new he(x,1-m)]:[new he(o,1-l),new he(h,1-u),new he(f,1-p),new he(g,1-m)]}};function S1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yi=class i extends Pt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new he,f=new R,p=new R,x=new R,g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let S=0;S<=t;S++){let C=n+S*h*s,M=Math.sin(C),P=Math.cos(C);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*M,u.y=e[y].y,u.z=e[y].x*P,a.push(u.x,u.y,u.z),d.x=S/t,d.y=y/(e.length-1),o.push(d.x,d.y);let _=l[3*y+0]*M,T=l[3*y+1],U=l[3*y+0]*P;c.push(_,T,U)}}for(let S=0;S<t;S++)for(let C=0;C<e.length-1;C++){let M=C+S*e.length,P=M,y=M+e.length,_=M+e.length+1,T=M+1;r.push(P,y,T),r.push(_,T,y)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zt=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*d-a;for(let C=0;C<c;C++){let M=C*u-r;p.push(M,-S,0),x.push(0,0,1),g.push(C/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let C=S+c*m,M=S+c*(m+1),P=S+1+c*(m+1),y=S+1+c*m;f.push(C,M,y),f.push(M,P,y)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oa=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new R,p=new he;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let S=m+g,C=S,M=S+n+1,P=S+n+2,y=S+1;o.push(C,M,y),o.push(M,P,y)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ur=class i extends Pt{constructor(e=new wn([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Zn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let S=p[g];Zn.isClockWise(S)===!0&&(p[g]=S.reverse())}let x=Zn.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let S=p[g];f=f.concat(S)}for(let g=0,m=f.length;g<m;g++){let S=f[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,m=x.length;g<m;g++){let S=x[g],C=S[0]+u,M=S[1]+u,P=S[2]+u;n.push(C,M,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Q1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Q1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var sn=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let S=[],C=m/n,M=a+C*o,P=e*Math.cos(M),y=Math.sqrt(e*e-P*P),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let U=T/t,L=s+U*r;u.x=-y*Math.cos(L),u.y=P,u.z=y*Math.sin(L),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(U+_,1-C),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let C=h[m][S+1],M=h[m][S],P=h[m+1][S],y=h[m+1][S+1];(m!==0||a>0)&&f.push(C,M,y),(m!==n-1||l<Math.PI)&&f.push(M,P,y)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jn=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new R,f=new R,p=new R;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let S=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(S),f.y=(e+t*Math.cos(g))*Math.sin(S),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,S=(s+1)*(x-1)+g-1,C=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,S,M),l.push(S,C,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var On=class i extends Pt{constructor(e=new xi(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new he,h=new R,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function x(){for(let C=0;C<t;C++)g(C);g(r===!1?t:0),S(),m()}function g(C){h=e.getPointAt(C/t,h);let M=a.normals[C],P=a.binormals[C];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,T=Math.sin(_),U=-Math.cos(_);l.x=U*M.x+T*P.x,l.y=U*M.y+T*P.y,l.z=U*M.z+T*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let C=1;C<=t;C++)for(let M=1;M<=s;M++){let P=(s+1)*(C-1)+(M-1),y=(s+1)*C+(M-1),_=(s+1)*C+M,T=(s+1)*(C-1)+M;p.push(P,y,T),p.push(y,_,T)}}function S(){for(let C=0;C<=t;C++)for(let M=0;M<=s;M++)c.x=C/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Al[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Br=class extends ai{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var zf={clone:er,merge:Cn},T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=A1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zn=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var za=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rt,this.combine=kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wh:r=e,o=2*t-n;break;case Ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:a=e,l=2*n-t;break;case Ch:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,C=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+S*a[c+P]+C*a[l+P]+M*a[u+P];return r}},Pl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Il=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends ys{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,S=u[m],C=u[m+1],M=e*d+p*2,P=h[M],y=h[M+1],_=C1(n,t,S,P,s);r[p]=kf(_,x,C,y,g)}return r}};function kf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function w1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function C1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=w1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),el(e.settings)&&(n.settings={inTangents:vr(e.settings.inTangents,Array),outTangents:vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;el(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;el(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&g0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=fl;var vs=class extends Kn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=va;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="color";var Ll=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="number";var Nl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ka=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Kn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=va;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="vector";var Fh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Bl,Xs=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},Va=class extends Xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fh.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){S();function S(){u.read().then(({done:C,value:M})=>{if(C)m.close();else{x+=M.byteLength;let P=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let y=0,_=h.length;y<_;y++){let T=h[y];T.onProgress&&T.onProgress(P)}m.enqueue(M),S()}},C=>{m.error(C)})}}});return new Response(g)}else throw new Lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Fh.add(`file:${e}`,c);let h=Wi[e];delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new _t,Hd=new R,Wd=new R,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tl=new R,nl=new yt,Ci=new R,Ha=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tl,nl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tl,nl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,nl,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new R,Xd=new he,qd=new he,gn=class extends Ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nh=class extends Or{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wa=class extends qs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uh=class extends Or{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Zs=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ys=class extends Ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bh=class extends Or{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mr=-90,br=1,zr=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new gn(Mr,br,e,t);r.layers=this.layers,this.add(r);let a=new gn(Mr,br,e,t);a.layers=this.layers,this.add(a);let o=new gn(Mr,br,e,t);o.layers=this.layers,this.add(o);let l=new gn(Mr,br,e,t);l.layers=this.layers,this.add(l);let c=new gn(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ol=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",R1=new RegExp("["+gu+"]","g"),_u="[^"+gu+"]",P1="[^"+gu.replace("\\.","")+"]",I1=/((?:WC+[\/:])*)/.source.replace("WC",_u),D1=/(WCOD+)?/.source.replace("WCOD",P1),F1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),N1=new RegExp("^"+I1+D1+F1+L1+"$"),U1=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Oh=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R1,"")}static parseTrackName(e){let t=N1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(t.objectIndex)||il.includes(s)||il.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Oh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x5=new Float32Array(1);var Zd=new _t,qa=class{constructor(e,t,n=0,s=1/0){this.ray=new qi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(Yd),n}};function Yd(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],e,t,!0)}}var kr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},jd=new he,Vr=class{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Za=class extends Ml{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ge(n),s=new Ge(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Pt;h.setAttribute("position",new at(l,3)),h.setAttribute("color",new at(c,3));let u=new Ea({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var yi=class{constructor(){this.type="ShapePath",this.color=new Ge,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Bn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new he);if(e(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],g=l[(p+1)%f];if(x.y>u!=g.y>u){let m=x.x+(u-x.y)*(g.x-x.x)/(g.y-x.y);d.push(m)}}return d.length>1&&(d.sort((p,x)=>p-x),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(it('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Zn.area(c);if(h===0)continue;let u=new Vr;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new wn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Bn;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Ya=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function xu(i,e,t,n){let s=B1(n);switch(t){case ru:return i*e;case Xl:return i*e/s.components*s.byteLength;case ql:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case jl:case $l:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case ro:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ao:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B1(i){switch(i){case kn:case tu:return{byteLength:1,components:1};case Wr:case nu:case Vn:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case vi:case Gl:case Fn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function W1(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q1=`#ifdef USE_ALPHAHASH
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
#endif`,Z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$1=`#ifdef USE_AOMAP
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
#endif`,K1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ANISOTROPY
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e4=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t4=`#if defined( USE_POINTS_UV )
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
#endif`,n4=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i4=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r4=`#if defined( USE_MORPHCOLORS )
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
#endif`,a4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o4=`#ifdef USE_MORPHTARGETS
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
#endif`,l4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p4=`#ifdef USE_NORMALMAP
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
#endif`,m4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R4=`float getShadowMask() {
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
}`,P4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I4=`#ifdef USE_SKINNING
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
#endif`,D4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F4=`#ifdef USE_SKINNING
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
#endif`,L4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O4=`#ifdef USE_TRANSMISSION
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
#endif`,z4=`#ifdef USE_TRANSMISSION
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
#endif`,k4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X4=`uniform sampler2D t2D;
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
}`,q4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z4=`uniform float backgroundBlurriness;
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
}`,Y4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J4=`#include <common>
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
}`,$4=`#if DEPTH_PACKING == 3200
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
}`,K4=`#define DISTANCE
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
}`,e3=`#define DISTANCE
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
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i3=`uniform float scale;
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
}`,s3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,a3=`uniform vec3 diffuse;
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
}`,o3=`#define LAMBERT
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
}`,l3=`#define LAMBERT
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
}`,c3=`#define MATCAP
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
}`,h3=`#define MATCAP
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
}`,u3=`#define NORMAL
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
}`,d3=`#define NORMAL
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
}`,f3=`#define PHONG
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
}`,p3=`#define PHONG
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
}`,m3=`#define STANDARD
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
}`,g3=`#define STANDARD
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
}`,_3=`#define TOON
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
}`,x3=`#define TOON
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
}`,y3=`uniform float size;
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
}`,v3=`uniform vec3 diffuse;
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
}`,M3=`#include <common>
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
}`,b3=`uniform vec3 color;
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
}`,S3=`uniform float rotation;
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
}`,Q3=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:X1,alphahash_pars_fragment:q1,alphamap_fragment:Z1,alphamap_pars_fragment:Y1,alphatest_fragment:j1,alphatest_pars_fragment:J1,aomap_fragment:$1,aomap_pars_fragment:K1,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:am,clipping_planes_fragment:om,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:_m,displacementmap_vertex:xm,emissivemap_fragment:ym,emissivemap_pars_fragment:vm,colorspace_fragment:Mm,colorspace_pars_fragment:bm,envmap_fragment:Sm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:Am,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Um,envmap_vertex:Em,fog_vertex:wm,fog_pars_vertex:Cm,fog_fragment:Rm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Dm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Nm,lights_toon_fragment:Bm,lights_toon_pars_fragment:Om,lights_phong_fragment:zm,lights_phong_pars_fragment:km,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Hm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:Km,map_particle_fragment:e4,map_particle_pars_fragment:t4,metalnessmap_fragment:n4,metalnessmap_pars_fragment:i4,morphinstance_vertex:s4,morphcolor_vertex:r4,morphnormal_vertex:a4,morphtarget_pars_vertex:o4,morphtarget_vertex:l4,normal_fragment_begin:c4,normal_fragment_maps:h4,normal_pars_fragment:u4,normal_pars_vertex:d4,normal_vertex:f4,normalmap_pars_fragment:p4,clearcoat_normal_fragment_begin:m4,clearcoat_normal_fragment_maps:g4,clearcoat_pars_fragment:_4,iridescence_pars_fragment:x4,opaque_fragment:y4,packing:v4,premultiplied_alpha_fragment:M4,project_vertex:b4,dithering_fragment:S4,dithering_pars_fragment:Q4,roughnessmap_fragment:A4,roughnessmap_pars_fragment:T4,shadowmap_pars_fragment:E4,shadowmap_pars_vertex:w4,shadowmap_vertex:C4,shadowmask_pars_fragment:R4,skinbase_vertex:P4,skinning_pars_vertex:I4,skinning_vertex:D4,skinnormal_vertex:F4,specularmap_fragment:L4,specularmap_pars_fragment:N4,tonemapping_fragment:U4,tonemapping_pars_fragment:B4,transmission_fragment:O4,transmission_pars_fragment:z4,uv_pars_fragment:k4,uv_pars_vertex:V4,uv_vertex:G4,worldpos_vertex:H4,background_vert:W4,background_frag:X4,backgroundCube_vert:q4,backgroundCube_frag:Z4,cube_vert:Y4,cube_frag:j4,depth_vert:J4,depth_frag:$4,distance_vert:K4,distance_frag:e3,equirect_vert:t3,equirect_frag:n3,linedashed_vert:i3,linedashed_frag:s3,meshbasic_vert:r3,meshbasic_frag:a3,meshlambert_vert:o3,meshlambert_frag:l3,meshmatcap_vert:c3,meshmatcap_frag:h3,meshnormal_vert:u3,meshnormal_frag:d3,meshphong_vert:f3,meshphong_frag:p3,meshphysical_vert:m3,meshphysical_frag:g3,meshtoon_vert:_3,meshtoon_frag:x3,points_vert:y3,points_frag:v3,shadow_vert:M3,shadow_frag:b3,sprite_vert:S3,sprite_frag:Q3},uo=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ji});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Js&&(t.minFilter=xn),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zr(1,10,null),this._boxMesh=new ht(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(i,e,t){return new uo(i,{minFilter:Js,generateMipmaps:e,type:Vn,colorSpace:Ma,depthBuffer:t})}function Zr(i,e,t){return new $n({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:rn,blending:ji,depthTest:!1,depthWrite:!1})}function Gf(i){return Zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return Zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var A3=256,Wf=256,T3=512,Mu=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lo(6/r),16),A3),o=Math.min(2*a,Wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cc(a,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=E3());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===As?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lo(s),Wf),T3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function E3(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Cn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Cn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Cn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Cn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Cn([Be.points,Be.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Cn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Cn([Be.common,Be.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Cn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Cn([Be.sprite,Be.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Cn([Be.common,Be.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Cn([Be.lights,Be.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Tc={r:0,b:0,g:0},w3=new _t,up=new tt;up.set(-1,0,0,0,1,0,0,0,1);function C3(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(P){let y=P.isScene===!0?P.background:null;if(y&&y.isTexture){let _=y.mapping;(_===$i||_===As||_===Ka||_===eo)&&P.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(P):y=e.get(y)}return y}function g(P){let y=P.background,_=f.get(P);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(P,_));let T=P.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==T){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Mu(i)),_.renderTarget=p.fromTexture(y,T,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(P){let y=!1,_=x(P);_===null?C(a,o):_&&_.isColor&&(C(_,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(P,y){let _=x(y);_&&_.isCubeTexture?(c===void 0&&(c=new ht(new yn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:er(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,U,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w3.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=bt.getTransfer(_.colorSpace)!==wt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ht(new Zt(2,2),new $n({name:"BackgroundMaterial",uniforms:er(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=bt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,y){P.getRGB(Tc,mu(i)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,y=1){a.set(P),o=y,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,C(a,o)},render:m,addToRenderList:S,dispose:M}}function R3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(H,$,z,K,ne){let ce=!1,ie=u(H,K,z,$);r!==ie&&(r=ie,c(r.object)),ce=f(H,K,z,ne),ce&&p(H,K,z,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,M(H,$,z,K),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function u(H,$,z,K){let ne=K.wireframe===!0,ce=n[$.id];ce===void 0&&(ce={},n[$.id]=ce);let ie=H.isInstancedMesh===!0?H.id:0,oe=ce[ie];oe===void 0&&(oe={},ce[ie]=oe);let X=oe[z.id];X===void 0&&(X={},oe[z.id]=X);let ge=X[ne];return ge===void 0&&(ge=d(l()),X[ne]=ge),ge}function d(H){let $=[],z=[],K=[];for(let ne=0;ne<t;ne++)$[ne]=0,z[ne]=0,K[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:z,attributeDivisors:K,object:H,attributes:{},index:null}}function f(H,$,z,K){let ne=r.attributes,ce=$.attributes,ie=0,oe=z.getAttributes();for(let X in oe)if(oe[X].location>=0){let Se=ne[X],Ie=ce[X];if(Ie===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(Ie=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(Ie=H.instanceColor)),Se===void 0||Se.attribute!==Ie||Ie&&Se.data!==Ie.data)return!0;ie++}return r.attributesNum!==ie||r.index!==K}function p(H,$,z,K){let ne={},ce=$.attributes,ie=0,oe=z.getAttributes();for(let X in oe)if(oe[X].location>=0){let Se=ce[X];Se===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(Se=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(Se=H.instanceColor));let Ie={};Ie.attribute=Se,Se&&Se.data&&(Ie.data=Se.data),ne[X]=Ie,ie++}r.attributes=ne,r.attributesNum=ie,r.index=K}function x(){let H=r.newAttributes;for(let $=0,z=H.length;$<z;$++)H[$]=0}function g(H){m(H,0)}function m(H,$){let z=r.newAttributes,K=r.enabledAttributes,ne=r.attributeDivisors;z[H]=1,K[H]===0&&(i.enableVertexAttribArray(H),K[H]=1),ne[H]!==$&&(i.vertexAttribDivisor(H,$),ne[H]=$)}function S(){let H=r.newAttributes,$=r.enabledAttributes;for(let z=0,K=$.length;z<K;z++)$[z]!==H[z]&&(i.disableVertexAttribArray(z),$[z]=0)}function C(H,$,z,K,ne,ce,ie){ie===!0?i.vertexAttribIPointer(H,$,z,ne,ce):i.vertexAttribPointer(H,$,z,K,ne,ce)}function M(H,$,z,K){x();let ne=K.attributes,ce=z.getAttributes(),ie=$.defaultAttributeValues;for(let oe in ce){let X=ce[oe];if(X.location>=0){let ge=ne[oe];if(ge===void 0&&(oe==="instanceMatrix"&&H.instanceMatrix&&(ge=H.instanceMatrix),oe==="instanceColor"&&H.instanceColor&&(ge=H.instanceColor)),ge!==void 0){let Se=ge.normalized,Ie=ge.itemSize,qe=e.get(ge);if(qe===void 0)continue;let fe=qe.buffer,Te=qe.type,Le=qe.bytesPerElement,Ze=Te===i.INT||Te===i.UNSIGNED_INT||ge.gpuType===Gl;if(ge.isInterleavedBufferAttribute){let v=ge.data,E=v.isInterleavedBuffer===!0?v.stride:v.itemSize,w=ge.offset;if(v.isInstancedInterleavedBuffer||v.isInstancedBufferAttribute){for(let D=0;D<X.locationSize;D++)m(X.location+D,v.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=v.meshPerAttribute*v.count)}else for(let D=0;D<X.locationSize;D++)g(X.location+D);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let D=0;D<X.locationSize;D++)C(X.location+D,Ie/X.locationSize,Te,Se,E*Le,(w+Ie/X.locationSize*D)*Le,Ze)}else{if(ge.isInstancedBufferAttribute){for(let v=0;v<X.locationSize;v++)m(X.location+v,ge.meshPerAttribute);H.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let v=0;v<X.locationSize;v++)g(X.location+v);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let v=0;v<X.locationSize;v++)C(X.location+v,Ie/X.locationSize,Te,Se,Ie*Le,Ie/X.locationSize*v*Le,Ze)}}else if(ie!==void 0){let Se=ie[oe];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(X.location,Se);break;case 3:i.vertexAttrib3fv(X.location,Se);break;case 4:i.vertexAttrib4fv(X.location,Se);break;default:i.vertexAttrib1fv(X.location,Se)}}}}S()}function P(){U();for(let H in n){let $=n[H];for(let z in $){let K=$[z];for(let ne in K){let ce=K[ne];for(let ie in ce)h(ce[ie].object),delete ce[ie];delete K[ne]}}delete n[H]}}function y(H){if(n[H.id]===void 0)return;let $=n[H.id];for(let z in $){let K=$[z];for(let ne in K){let ce=K[ne];for(let ie in ce)h(ce[ie].object),delete ce[ie];delete K[ne]}}delete n[H.id]}function _(H){for(let $ in n){let z=n[$];for(let K in z){let ne=z[K];if(ne[H.id]===void 0)continue;let ce=ne[H.id];for(let ie in ce)h(ce[ie].object),delete ce[ie];delete ne[H.id]}}}function T(H){for(let $ in n){let z=n[$],K=H.isInstancedMesh===!0?H.id:0,ne=z[K];if(ne!==void 0){for(let ce in ne){let ie=ne[ce];for(let oe in ie)h(ie[oe].object),delete ie[oe];delete ne[ce]}delete z[K],Object.keys(z).length===0&&delete n[$]}}}function U(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function P3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==kn&&_!==Fn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:M,maxSamples:P,samples:y}}function D3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,C=S*4,M=m.clippingState||null;l.value=M,M=h(p,d,C,f);for(let P=0;P!==C;++P)M[P]=t[P];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,M=f;C!==x;++C,M+=4)a.copy(u[C]).applyMatrix4(S,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Xf=256,F3=3,L3=20,dp=256,fp=16,N3=3,U3=new R,B3=new Ge,qr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=U3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(B3));let g=new zr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xf,lo(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===As?this._setSize(e.image.length===0?Xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-F3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O3(),this._integrationMaterial=z3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-N3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function O3(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function z3(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function k3(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L3}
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
	`)}function V3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ka||f===eo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new uo(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ka||f===eo,x=f===$i||f===As;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new qr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new qr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ka?d.mapping=$i:f===eo&&(d.mapping=As),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function G3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function H3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.count:g.count-1,C=g.count>=65535?Ir:Pr,M=new C(Math.ceil(S/3)*6,1),P=M.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,U=0;T<S;T+=3){let L=_[T+0],H=_[T+1],$=_[T+2];P[U++]=L,P[U++]=H,P[U++]=H,P[U++]=$,P[U++]=$,P[U++]=L}}else{m=g.version;for(let _=0,T=0;_<S;_+=3){let U=_+0,L=_+1,H=_+2;P[T++]=U,P[T++]=L,P[T++]=L,P[T++]=H,P[T++]=H,P[T++]=U}}M.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,M)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function W3(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q3(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let M=o.attributes.position.count*C,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*P*4*u),_=new Qa(y,M,P,u);_.type=Fn,_.needsUpdate=!0;let T=C*4;for(let L=0;L<u;L++){let H=g[L],$=m[L],z=S[L],K=M*P*4*L;for(let ne=0;ne<H.count;ne++){let ce=ne*T;f===!0&&(s.fromBufferAttribute(H,ne),y[K+ce+0]=s.x,y[K+ce+1]=s.y,y[K+ce+2]=s.z,y[K+ce+3]=0),p===!0&&(s.fromBufferAttribute($,ne),y[K+ce+4]=s.x,y[K+ce+5]=s.y,y[K+ce+6]=s.z,y[K+ce+7]=0),x===!0&&(s.fromBufferAttribute(z,ne),y[K+ce+8]=s.x,y[K+ce+9]=s.y,y[K+ce+10]=s.z,y[K+ce+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new he(M,P)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z3(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Y3={[qh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function j3(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let u=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,u),f=new Ys(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,C=[],M=!1,P=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let T=0;T<C.length;T++){let U=C[T];U.setSize&&U.setSize(y,_)}},this.setEffects=function(y){C=y,M=C.length>0&&C[0].isRenderPass===!0;let _=a.width,T=a.height;C.length>0&&o===null&&(o=new Tn(_,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(_,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&C.some(L=>L.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Zi(_,T),r===!0&&(c.format=Fi,c.type=$s)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let L=0;L<C.length;L++){let H=C[L];H.setSize&&H.setSize(_,T),U&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(y,_){if(g||y.toneMapping===li&&C.length===0)return!1;if(S=_,_!==null){let T=_.width,U=_.height;(a.width!==T||a.height!==U)&&this.setSize(T,U)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,g=!0;let _=performance.now(),T=(_-P)/1e3;P=_;let U=a,L=o;for(let H=0;H<C.length;H++){let $=C[H];$.enabled!==!1&&($.render(y,L,U,T),$.needsSwap!==!1&&(U=L,L=L===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,u.defines={},bt.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let H=Y3[x];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(S),y.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var pp=new Dn,mp=new Zi(1,1),gp=new Ca(1),_p=new Qa,xp=new gl,yp=new wa,qf=[],Zf=[],Yf=new Float32Array(16),jf=new Float32Array(9),Jf=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function K3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function t2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),on(t,n)}}function n2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),on(t,n)}}function i2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),on(t,n)}}function s2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function a2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function l2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function h2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function u2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=cu,i.needsUpdate=!0),i}function d2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(mp):r=pp,t.setTexture2D(e||r,s)}function f2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xp,s)}function p2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(gp):r=yp,t.setTextureCube(e||r,s)}function m2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_p,s)}function g2(i){switch(i){case 5126:return J3;case 35664:return $3;case 35665:return K3;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return a2;case 35669:case 35673:return o2;case 5125:return l2;case 36294:return c2;case 36295:return h2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function _2(i,e){i.uniform1fv(this.addr,e)}function x2(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function y2(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function v2(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function M2(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b2(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S2(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q2(i,e){i.uniform1iv(this.addr,e)}function A2(i,e){i.uniform2iv(this.addr,e)}function T2(i,e){i.uniform3iv(this.addr,e)}function E2(i,e){i.uniform4iv(this.addr,e)}function w2(i,e){i.uniform1uiv(this.addr,e)}function C2(i,e){i.uniform2uiv(this.addr,e)}function R2(i,e){i.uniform3uiv(this.addr,e)}function P2(i,e){i.uniform4uiv(this.addr,e)}function I2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(mp):a=pp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function D2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xp,r[a])}function F2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(gp):a=yp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function L2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_p,r[a])}function N2(i){switch(i){case 5126:return _2;case 35664:return x2;case 35665:return y2;case 35666:return v2;case 35674:return M2;case 35675:return b2;case 35676:return S2;case 5124:case 35670:return Q2;case 35667:case 35671:return A2;case 35668:case 35672:return T2;case 35669:case 35673:return E2;case 5125:return w2;case 36294:return C2;case 36295:return R2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return L2}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N2(t.type)}},Qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function $f(i,e){i.seq.push(e),i.map[e.id]=e}function U2(i,e,t){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$f(t,c===void 0?new bu(o,i,e):new Su(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Qu(o),$f(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);U2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B2=37297,O2=0;function z2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ep=new tt;function k2(i){bt._getMatrix(ep,bt.workingColorSpace,i);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+z2(i.getShaderSource(e),o)}else return r}function V2(i,e){let t=k2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G2={[qh]:"Linear",[Zh]:"Reinhard",[Yh]:"Cineon",[$a]:"ACESFilmic",[Jh]:"AgX",[$h]:"Neutral",[jh]:"Custom"};function H2(i,e){let t=G2[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new R;function W2(){bt.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function q2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ho(i){return i!==""}function np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ip(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Y2,j2)}function j2(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Au(t)}var J2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(i){return i.replace(J2,$2)}function $2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var K2={[js]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function eg(i){return K2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tg={[As]:"ENVMAP_MODE_REFRACTION"};function ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ig={[kl]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function sg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ig[i.combine]||"ENVMAP_BLENDING_NONE"}function rg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=eg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ng(t),u=sg(t),d=X2(t),f=q2(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),g.length>0&&(g+=`
`)):(x=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),g=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?gt.tonemapping_pars_fragment:"",t.toneMapping!==li?H2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,V2("linearToOutputTexel",t.outputColorSpace),W2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=Au(a),a=np(a,t),a=ip(a,t),o=Au(o),o=np(o,t),o=ip(o,t),a=sp(a),o=sp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,C=m+g+o,M=Kf(s,s.VERTEX_SHADER,S),P=Kf(s,s.FRAGMENT_SHADER,C);s.attachShader(p,M),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",$=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(P)||"",K=H.trim(),ne=$.trim(),ce=z.trim(),ie=!0,oe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,P);else{let X=tp(s,M,"vertex"),ge=tp(s,P,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+X+`
`+ge)}else K!==""?it("WebGLProgram: Program Info Log:",K):(ne===""||ce==="")&&(oe=!1);oe&&(L.diagnostics={runnable:ie,programLog:K,vertexShader:{log:ne,prefix:x},fragmentShader:{log:ce,prefix:g}})}s.deleteShader(M),s.deleteShader(P),_=new Xr(s,p),T=Z2(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,B2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=P,this}var ag=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function og(i){return i===Ts||i===ro||i===ao}function lg(i,e,t,n,s,r){let a=new Cr,o=new Tu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,U,L,H,$){let z=L.fog,K=H.geometry,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,ce=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ie=e.get(_.envMap||ne,ce),oe=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=ge!==void 0?ge.length:0,Ie=0;K.morphAttributes.position!==void 0&&(Ie=1),K.morphAttributes.normal!==void 0&&(Ie=2),K.morphAttributes.color!==void 0&&(Ie=3);let qe,fe,Te,Le;if(oe){let Ee=Ni[oe];qe=Ee.vertexShader,fe=Ee.fragmentShader}else{qe=_.vertexShader,fe=_.fragmentShader;let Ee=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,Ee,lt),Te=Ee.id,Le=lt.id}let Ze=i.getRenderTarget(),v=i.state.buffers.depth.getReversed(),E=H.isInstancedMesh===!0,w=H.isBatchedMesh===!0,D=!!_.map,ee=!!_.matcap,te=!!ie,F=te&&ie.isPMREMTexture===!0,B=!!_.aoMap,N=!!_.lightMap,q=!!_.bumpMap&&_.wireframe===!1,J=!!_.normalMap,pe=!!_.displacementMap,me=!!_.emissiveMap,W=!!_.metalnessMap,V=!!_.roughnessMap,xe=_.anisotropy>0,k=_.clearcoat>0,dt=_.diffuseRoughness>0,ut=_.dispersion>0,mt=_.retroreflectivity>0,Ae=_.iridescence>0,st=_.sheen>0,We=_.transmission>0,rt=xe&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,b=k&&!!_.clearcoatNormalMap,Y=k&&!!_.clearcoatRoughnessMap,Qe=dt&&!!_.diffuseRoughnessMap,be=Ae&&!!_.iridescenceMap,we=Ae&&!!_.iridescenceThicknessMap,Ce=st&&!!_.sheenColorMap,ye=st&&!!_.sheenRoughnessMap,ve=!!_.specularMap,Re=!!_.specularColorMap,O=!!_.specularIntensityMap,Q=We&&!!_.transmissionMap,G=We&&!!_.thicknessMap,j=!!_.gradientMap,se=!!_.alphaMap,le=_.alphaTest>0,Me=!!_.alphaHash,De=!!_.extensions,ue=li;_.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ve=F?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,Pe={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:fe,defines:_.defines,customVertexShaderID:Te,customFragmentShaderID:Le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:w,batchingColor:w&&H._colorsTexture!==null,instancing:E,instancingColor:E&&H.instanceColor!==null,instancingMorph:E&&H.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:D,matcap:ee,envMap:te,envMapMode:te&&ie.mapping,envMapPMREM:F,envMapMaxLod:F?Ve.length-1:null,envMapSize:F?Ve[0].width:null,aoMap:B,lightMap:N,bumpMap:q,normalMap:J,displacementMap:pe,emissiveMap:me,normalMapObjectSpace:J&&_.normalMapType===Mf,normalMapTangentSpace:J&&_.normalMapType===oo,packedNormalMap:J&&_.normalMapType===oo&&og(_.normalMap.format),metalnessMap:W,roughnessMap:V,anisotropy:xe,anisotropyMap:rt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:dt,diffuseRoughnessMap:Qe,dispersion:ut,retroreflection:mt,iridescence:Ae,iridescenceMap:be,iridescenceThicknessMap:we,sheen:st,sheenColorMap:Ce,sheenRoughnessMap:ye,specularMap:ve,specularColorMap:Re,specularIntensityMap:O,transmission:We,transmissionMap:Q,thicknessMap:G,gradientMap:j,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:se,alphaTest:le,alphaHash:Me,combine:_.combine,mapUv:D&&f(_.map.channel),aoMapUv:B&&f(_.aoMap.channel),lightMapUv:N&&f(_.lightMap.channel),bumpMapUv:q&&f(_.bumpMap.channel),normalMapUv:J&&f(_.normalMap.channel),displacementMapUv:pe&&f(_.displacementMap.channel),emissiveMapUv:me&&f(_.emissiveMap.channel),metalnessMapUv:W&&f(_.metalnessMap.channel),roughnessMapUv:V&&f(_.roughnessMap.channel),anisotropyMapUv:rt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Qe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:be&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ye&&f(_.sheenRoughnessMap.channel),specularMapUv:ve&&f(_.specularMap.channel),specularColorMapUv:Re&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:G&&f(_.thicknessMap.channel),alphaMapUv:se&&f(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(J||xe),vertexNormals:!!K.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(D||se),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||K.attributes.normal===void 0&&J===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:v,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:D&&_.map.isVideoTexture===!0&&bt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:me&&_.emissiveMap.isVideoTexture===!0&&bt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:De&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&_.extensions.multiDraw===!0||w)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)T.push(U),T.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(g(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let T=d[_.type],U;if(T){let L=Ni[T];U=zf.clone(L.uniforms)}else U=_.uniforms;return U}function C(_,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new rg(i,T,_,s),c.push(U),h.set(T,U)),U}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:C,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:y}}function cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=g,S.group=m),e++,S}function l(d,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let C=o(d,f,p,x,g,m);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):t.push(C)}function c(d,f,p,x,g,m){let S=o(d,f,p,x,g,m);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||hg),n.length>1&&n.sort(f||ap),s.length>1&&s.sort(f||ap)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ug(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new op,i.set(n,[a])):s>=r.length?(a=new op,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ge};break;case"SpotLight":t={position:new R,direction:new R,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pg=0;function mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gg(i){let e=new dg,t=fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new _t,a=new _t;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,S=0,C=0,M=0,P=0,y=0,_=0,T=0,U=0;c.sort(mg);for(let H=0,$=c.length;H<$;H++){let z=c[H],K=z.color,ne=z.intensity,ce=z.distance,ie=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ts?ie=z.shadow.map.texture:ie=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=K.r*ne,u+=K.g*ne,d+=K.b*ne;else if(z.isSunLight){let oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,ge=t.get(z);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ge,n.sunShadowMap[p]=ie;let Se=X.getViewportCount();for(let Ie=0;Ie<Se;Ie++)n.sunShadowMatrix[x+Ie]=X.getMatrix(Ie),n.sunShadowCascade[x+Ie]=X._cascadeData[Ie];x+=Se,p++}n.sun[f]=oe,f++}else if(z.isDirectionalLight){let oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,ge=t.get(z);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize=X.mapSize,n.directionalShadow[g]=ge,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=z.shadow.matrix,P++}n.directional[g]=oe,g++}else if(z.isSpotLight){let oe=e.get(z);oe.position.setFromMatrixPosition(z.matrixWorld),oe.color.copy(K).multiplyScalar(ne),oe.distance=ce,oe.coneCos=Math.cos(z.angle),oe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),oe.decay=z.decay,n.spot[S]=oe;let X=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,X.updateMatrices(z),z.castShadow&&U++),n.spotLightMatrix[S]=X.matrix,z.castShadow){let ge=t.get(z);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize=X.mapSize,n.spotShadow[S]=ge,n.spotShadowMap[S]=ie,_++}S++}else if(z.isRectAreaLight){let oe=e.get(z);oe.color.copy(K).multiplyScalar(ne),oe.halfWidth.set(z.width*.5,0,0),oe.halfHeight.set(0,z.height*.5,0),n.rectArea[C]=oe,C++}else if(z.isPointLight){let oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),oe.distance=z.distance,oe.decay=z.decay,z.castShadow){let X=z.shadow,ge=t.get(z);ge.shadowIntensity=X.intensity,ge.shadowBias=X.bias,ge.shadowNormalBias=X.normalBias,ge.shadowRadius=X.radius,ge.shadowMapSize=X.mapSize,ge.shadowCameraNear=X.camera.near,ge.shadowCameraFar=X.camera.far,n.pointShadow[m]=ge,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=z.shadow.matrix,y++}n.point[m]=oe,m++}else if(z.isHemisphereLight){let oe=e.get(z);oe.skyColor.copy(z.color).multiplyScalar(ne),oe.groundColor.copy(z.groundColor).multiplyScalar(ne),n.hemi[M]=oe,M++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==S||L.rectAreaLength!==C||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==P||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=C,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=S,L.rectAreaLength=C,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=P,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=T,n.version=pg++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let M=c[S];if(M.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),d++}else if(M.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let P=n.rectArea[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let P=n.hemi[g];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function lp(i){let e=new gg(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _g(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lp(i),e.set(s,[o])):r>=a.length?(o=new lp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`,vg=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Mg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],cp=new _t,co=new R,vu=new R;function bg(i,e,t){let n=new _s,s=new he,r=new he,a=new Ut,o=new wl,l=new Cl,c={},h=t.maxTextureSize,u={[Qs]:rn,[rn]:Qs,[Ht]:Ht},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:xg,fragmentShader:yg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(y,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Kd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ji),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(ne=>ne.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,ne=y.length;K<ne;K++){let ce=y[K],ie=ce.shadow;if(ie===void 0){it("WebGLShadowMap:",ce,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let oe=ie.getFrameExtents();s.multiply(oe),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,ie.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=X,ie.map===null||z===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===Gr){if(ce.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new Tn(s.x,s.y,{format:Ts,type:Vn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),ie.map.texture.name=ce.name+".shadowMap",ie.map.depthTexture=new Zi(s.x,s.y,Fn),ie.map.depthTexture.name=ce.name+".shadowMapDepth",ie.map.depthTexture.format=Pi,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=qt,ie.map.depthTexture.magFilter=qt}else ce.isPointLight?(ie.map=new uo(s.x),ie.map.depthTexture=new Ca(s.x,vi)):(ie.map=new Tn(s.x,s.y),ie.map.depthTexture=new Zi(s.x,s.y,vi)),ie.map.depthTexture.name=ce.name+".shadowMap",ie.map.depthTexture.format=Pi,this.type===js?(ie.map.depthTexture.compareFunction=X?lu:ou,ie.map.depthTexture.minFilter=xn,ie.map.depthTexture.magFilter=xn):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=qt,ie.map.depthTexture.magFilter=qt);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let ge=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();ce.isPointLight!==!0&&ie.updateMatrices(ce,T);let Se=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:T.layers;for(let Ie=0;Ie<ge;Ie++){let qe=ie.getCamera(Ie);if(ce.isPointLight){let fe=ie.camera,Te=ie.matrix,Le=ce.distance||fe.far;Le!==fe.far&&(fe.far=Le,fe.updateProjectionMatrix()),co.setFromMatrixPosition(ce.matrixWorld),fe.position.copy(co),vu.copy(fe.position),vu.add(vg[Ie]),fe.up.copy(Mg[Ie]),fe.lookAt(vu),fe.updateMatrixWorld(),Te.makeTranslation(-co.x,-co.y,-co.z),cp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(cp,fe.coordinateSystem,fe.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(ie.map),i.clear());let fe=ie.getViewport(Ie);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),$.viewport(a)}n=ie.getFrustum(Ie),M(_,T,qe,ce,Se,this.type)}ie.isPointLightShadow!==!0&&this.type===Gr&&S(ie,T),ie.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(U,L,H)};function S(y,_){let T=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Tn(s.x,s.y,{format:Ts,type:Vn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function C(y,_,T,U){let L=null,H=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(H!==void 0)L=H;else if(L=T.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let $=L.uuid,z=_.uuid,K=c[$];K===void 0&&(K={},c[$]=K);let ne=K[z];ne===void 0&&(ne=L.clone(),K[z]=ne,_.addEventListener("dispose",P)),L=ne}if(L.visible=_.visible,L.wireframe=_.wireframe,U===Gr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:u[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let $=i.properties.get(L);$.light=T}return L}function M(y,_,T,U,L,H){if(y.visible===!1)return;if(y.layers.test(L)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&H===Gr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let K=e.update(y),ne=y.material;if(Array.isArray(ne)){let ce=K.groups;for(let ie=0,oe=ce.length;ie<oe;ie++){let X=ce[ie],ge=ne[X.materialIndex];if(ge&&ge.visible){let Se=C(y,ge,U,H);y.onBeforeShadow(i,y,_,T,K,Se,X),i.renderBufferDirect(T,null,K,Se,y,X),y.onAfterShadow(i,y,_,T,K,Se,X)}}}else if(ne.visible){let ce=C(y,ne,U,H);y.onBeforeShadow(i,y,_,T,K,ce,null),i.renderBufferDirect(T,null,K,ce,y,null),y.onAfterShadow(i,y,_,T,K,ce,null)}}let z=y.children;for(let K=0,ne=z.length;K<ne;K++)M(z[K],_,T,U,L,H)}function P(y){y.target.removeEventListener("dispose",P);for(let T in c){let U=c[T],L=y.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function Sg(i,e){function t(){let Q=!1,G=new Ut,j=null,se=new Ut(0,0,0,0);return{setMask:function(le){j!==le&&!Q&&(i.colorMask(le,le,le,le),j=le)},setLocked:function(le){Q=le},setClear:function(le,Me,De,ue,Ve){Ve===!0&&(le*=ue,Me*=ue,De*=ue),G.set(le,Me,De,ue),se.equals(G)===!1&&(i.clearColor(le,Me,De,ue),se.copy(G))},reset:function(){Q=!1,j=null,se.set(-1,0,0,0)}}}function n(){let Q=!1,G=!1,j=null,se=null,le=null;return{setReversed:function(Me){if(G!==Me){let De=e.get("EXT_clip_control");Me?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),G=Me;let ue=le;le=null,this.setClear(ue)}},getReversed:function(){return G},setTest:function(Me){Me?v(i.DEPTH_TEST):E(i.DEPTH_TEST)},setMask:function(Me){j!==Me&&!Q&&(i.depthMask(Me),j=Me)},setFunc:function(Me){if(G&&(Me=If[Me]),se!==Me){switch(Me){case al:i.depthFunc(i.NEVER);break;case ol:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case cl:i.depthFunc(i.EQUAL);break;case hl:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=Me}},setLocked:function(Me){Q=Me},setClear:function(Me){le!==Me&&(le=Me,G&&(Me=1-Me),i.clearDepth(Me))},reset:function(){Q=!1,j=null,se=null,le=null,G=!1}}}function s(){let Q=!1,G=null,j=null,se=null,le=null,Me=null,De=null,ue=null,Ve=null;return{setTest:function(Pe){Q||(Pe?v(i.STENCIL_TEST):E(i.STENCIL_TEST))},setMask:function(Pe){G!==Pe&&!Q&&(i.stencilMask(Pe),G=Pe)},setFunc:function(Pe,Ee,lt){(j!==Pe||se!==Ee||le!==lt)&&(i.stencilFunc(Pe,Ee,lt),j=Pe,se=Ee,le=lt)},setOp:function(Pe,Ee,lt){(Me!==Pe||De!==Ee||ue!==lt)&&(i.stencilOp(Pe,Ee,lt),Me=Pe,De=Ee,ue=lt)},setLocked:function(Pe){Q=Pe},setClear:function(Pe){Ve!==Pe&&(i.clearStencil(Pe),Ve=Pe)},reset:function(){Q=!1,G=null,j=null,se=null,le=null,Me=null,De=null,ue=null,Ve=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,C=null,M=null,P=null,y=null,_=null,T=new Ge(0,0,0),U=0,L=!1,H=null,$=null,z=null,K=null,ne=null,ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,oe=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(X)[1]),ie=oe>=1):X.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ie=oe>=2);let ge=null,Se={},Ie=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),fe=new Ut().fromArray(Ie),Te=new Ut().fromArray(qe);function Le(Q,G,j,se){let le=new Uint8Array(4),Me=i.createTexture();i.bindTexture(Q,Me),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<j;De++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(G+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Me}let Ze={};Ze[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),v(i.DEPTH_TEST),a.setFunc(Qr),J(!1),pe(Vh),v(i.CULL_FACE),N(ji);function v(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function E(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function w(Q,G){return Q===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===G&&d[i.READ_FRAMEBUFFER]===G?!1:(i.bindFramebuffer(i.FRAMEBUFFER,G),d[i.DRAW_FRAMEBUFFER]=G,d[i.READ_FRAMEBUFFER]=G,!0):d[Q]===G?!1:(i.bindFramebuffer(Q,G),d[Q]=G,!0)}function D(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),d[Q]||null}function ee(Q,G){let j=p,se=!1;if(Q){j=f.get(G),j===void 0&&(j=[],f.set(G,j));let le=Q.textures;if(j.length!==le.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,De=le.length;Me<De;Me++)j[Me]=i.COLOR_ATTACHMENT0+Me;j.length=le.length,se=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,se=!0);se&&i.drawBuffers(j)}function te(Q){return x!==Q?(i.useProgram(Q),x=Q,!0):!1}let F={[Ji]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};F[nf]=i.MIN,F[sf]=i.MAX;let B={[rf]:i.ZERO,[Ja]:i.ONE,[af]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function N(Q,G,j,se,le,Me,De,ue,Ve,Pe){if(Q===ji){g===!0&&(E(i.BLEND),g=!1);return}if(g===!1&&(v(i.BLEND),g=!0),Q!==zl){if(Q!==m||Pe!==L){if((S!==Ji||P!==Ji)&&(i.blendEquation(i.FUNC_ADD),S=Ji,P=Ji),Pe)switch(Q){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",Q);break}C=null,M=null,y=null,_=null,T.set(0,0,0),U=0,m=Q,L=Pe}return}le=le||G,Me=Me||j,De=De||se,(G!==S||le!==P)&&(i.blendEquationSeparate(F[G],F[le]),S=G,P=le),(j!==C||se!==M||Me!==y||De!==_)&&(i.blendFuncSeparate(B[j],B[se],B[Me],B[De]),C=j,M=se,y=Me,_=De),(ue.equals(T)===!1||Ve!==U)&&(i.blendColor(ue.r,ue.g,ue.b,Ve),T.copy(ue),U=Ve),m=Q,L=!1}function q(Q,G){Q.side===Ht?E(i.CULL_FACE):v(i.CULL_FACE);let j=Q.side===rn;G&&(j=!j),J(j),Q.blending===Hr&&Q.transparent===!1?N(ji):N(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let se=Q.stencilWrite;o.setTest(se),se&&(o.setMask(Q.stencilWriteMask),o.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),o.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),W(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?v(i.SAMPLE_ALPHA_TO_COVERAGE):E(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(Q){H!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),H=Q)}function pe(Q){Q!==Jd?(v(i.CULL_FACE),Q!==$&&(Q===Vh?i.cullFace(i.BACK):Q===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):E(i.CULL_FACE),$=Q}function me(Q){Q!==z&&(ie&&i.lineWidth(Q),z=Q)}function W(Q,G,j){Q?(v(i.POLYGON_OFFSET_FILL),(K!==G||ne!==j)&&(K=G,ne=j,a.getReversed()&&(G=-G,j=-j),i.polygonOffset(G,j))):E(i.POLYGON_OFFSET_FILL)}function V(Q){Q?v(i.SCISSOR_TEST):E(i.SCISSOR_TEST)}function xe(Q){Q===void 0&&(Q=i.TEXTURE0+ce-1),ge!==Q&&(i.activeTexture(Q),ge=Q)}function k(Q,G,j){j===void 0&&(ge===null?j=i.TEXTURE0+ce-1:j=ge);let se=Se[j];se===void 0&&(se={type:void 0,texture:void 0},Se[j]=se),(se.type!==Q||se.texture!==G)&&(ge!==j&&(i.activeTexture(j),ge=j),i.bindTexture(Q,G||Ze[Q]),se.type=Q,se.texture=G)}function dt(){let Q=Se[ge];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function st(){try{i.texSubImage3D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function I(){try{i.texStorage2D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function b(){try{i.texStorage3D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function Y(){try{i.texImage2D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function Qe(){try{i.texImage3D(...arguments)}catch(Q){ot("WebGLState:",Q)}}function be(Q){return u[Q]!==void 0?u[Q]:i.getParameter(Q)}function we(Q,G){u[Q]!==G&&(i.pixelStorei(Q,G),u[Q]=G)}function Ce(Q){fe.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),fe.copy(Q))}function ye(Q){Te.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),Te.copy(Q))}function ve(Q,G){let j=c.get(G);j===void 0&&(j=new WeakMap,c.set(G,j));let se=j.get(Q);se===void 0&&(se=i.getUniformBlockIndex(G,Q.name),i.uniformBlockBinding(G,se,se),j.set(Q,se))}function Re(Q,G,j){let le=c.get(G).get(Q);l[le]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,j),l[le]=j)}function O(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ge=null,Se={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,C=null,M=null,P=null,y=null,_=null,T=new Ge(0,0,0),U=0,L=!1,H=null,$=null,z=null,K=null,ne=null,fe.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:v,disable:E,bindFramebuffer:w,getBoundFramebuffer:D,drawBuffers:ee,useProgram:te,setBlending:N,setMaterial:q,setFlipSided:J,setCullFace:pe,setLineWidth:me,setPolygonOffset:W,setScissorTest:V,activeTexture:xe,bindTexture:k,unbindTexture:dt,compressedTexImage2D:ut,compressedTexImage3D:mt,texImage2D:Y,texImage3D:Qe,pixelStorei:we,getParameter:be,updateUBOMapping:ve,uniformBlockBinding:Re,texStorage2D:I,texStorage3D:b,texSubImage2D:Ae,texSubImage3D:st,compressedTexSubImage2D:We,compressedTexSubImage3D:rt,scissor:Ce,viewport:ye,reset:O}}function Qg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return g?new OffscreenCanvas(I,b):Sa("canvas")}function S(I,b,Y){let Qe=1,be=rt(I);if((be.width>Y||be.height>Y)&&(Qe=Y/Math.max(be.width,be.height)),Qe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(Qe*be.width),Ce=Math.floor(Qe*be.height);d===void 0&&(d=m(we,Ce));let ye=b?m(we,Ce):d;return ye.width=we,ye.height=Ce,ye.getContext("2d").drawImage(I,0,0,we,Ce),it("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+we+"x"+Ce+")."),ye}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),I;return I}function C(I){return I.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,Y,Qe,be,we=!1){if(I!==null){if(i[I]!==void 0)return i[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ce;Qe&&(Ce=e.get("EXT_texture_norm16"),Ce||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=b;if(b===i.RED&&(Y===i.FLOAT&&(ye=i.R32F),Y===i.HALF_FLOAT&&(ye=i.R16F),Y===i.UNSIGNED_BYTE&&(ye=i.R8),Y===i.UNSIGNED_SHORT&&Ce&&(ye=Ce.R16_EXT),Y===i.SHORT&&Ce&&(ye=Ce.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ye=i.R8UI),Y===i.UNSIGNED_SHORT&&(ye=i.R16UI),Y===i.UNSIGNED_INT&&(ye=i.R32UI),Y===i.BYTE&&(ye=i.R8I),Y===i.SHORT&&(ye=i.R16I),Y===i.INT&&(ye=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(ye=i.RG32F),Y===i.HALF_FLOAT&&(ye=i.RG16F),Y===i.UNSIGNED_BYTE&&(ye=i.RG8),Y===i.UNSIGNED_SHORT&&Ce&&(ye=Ce.RG16_EXT),Y===i.SHORT&&Ce&&(ye=Ce.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ye=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ye=i.RG16UI),Y===i.UNSIGNED_INT&&(ye=i.RG32UI),Y===i.BYTE&&(ye=i.RG8I),Y===i.SHORT&&(ye=i.RG16I),Y===i.INT&&(ye=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ye=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ye=i.RGB16UI),Y===i.UNSIGNED_INT&&(ye=i.RGB32UI),Y===i.BYTE&&(ye=i.RGB8I),Y===i.SHORT&&(ye=i.RGB16I),Y===i.INT&&(ye=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ye=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ye=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ye=i.RGBA32UI),Y===i.BYTE&&(ye=i.RGBA8I),Y===i.SHORT&&(ye=i.RGBA16I),Y===i.INT&&(ye=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ce&&(ye=Ce.RGB16_EXT),Y===i.SHORT&&Ce&&(ye=Ce.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ye=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ye=i.R11F_G11F_B10F)),b===i.RGBA){let ve=we?ba:bt.getTransfer(be);Y===i.FLOAT&&(ye=i.RGBA32F),Y===i.HALF_FLOAT&&(ye=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ye=ve===wt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ce&&(ye=Ce.RGBA16_EXT),Y===i.SHORT&&Ce&&(ye=Ce.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ye=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ye=i.RGB5_A1)}return(ye===i.R16F||ye===i.R32F||ye===i.RG16F||ye===i.RG32F||ye===i.RGBA16F||ye===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function _(I,b){let Y;return I?b===null||b===vi||b===$s?Y=i.DEPTH24_STENCIL8:b===Fn?Y=i.DEPTH32F_STENCIL8:b===Wr&&(Y=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vi||b===$s?Y=i.DEPTH_COMPONENT24:b===Fn?Y=i.DEPTH_COMPONENT32F:b===Wr&&(Y=i.DEPTH_COMPONENT16),Y}function T(I,b){return C(I)===!0||I.isFramebufferTexture&&I.minFilter!==qt&&I.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function U(I){let b=new WeakRef(I);n.get(I).__ref=b,p.add(b),x.register(I,b,b)}function L(I){let b=n.get(I).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function H(I){z(I.target)}function $(I){K(I.target)}function z(I){I.removeEventListener("dispose",H),L(I),ce(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function K(I){I.removeEventListener("dispose",$),L(I),oe(I)}function ne(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?K(b):z(b))}p.clear(),u.clear()}function ce(I){let b=n.get(I);if(b.__webglInit===void 0)return;let Y=I.source,Qe=f.get(Y);if(Qe){let be=Qe[b.__cacheKey];be.usedTimes--,be.usedTimes===0&&ie(I),Object.keys(Qe).length===0&&f.delete(Y)}n.remove(I)}function ie(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let Y=I.source,Qe=f.get(Y);delete Qe[b.__cacheKey],a.memory.textures--}function oe(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&z(Y),I.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(b.__webglFramebuffer[be]))for(let we=0;we<b.__webglFramebuffer[be].length;we++)i.deleteFramebuffer(b.__webglFramebuffer[be][we]);else i.deleteFramebuffer(b.__webglFramebuffer[be]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[be])}else{if(Array.isArray(b.__webglFramebuffer))for(let be=0;be<b.__webglFramebuffer.length;be++)i.deleteFramebuffer(b.__webglFramebuffer[be]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let be=0;be<b.__webglColorRenderbuffer.length;be++)b.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[be]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Qe=I.textures;for(let be=0,we=Qe.length;be<we;be++){let Ce=n.get(Qe[be]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(Qe[be])}n.remove(I)}let X=0;function ge(){X=0}function Se(){return X}function Ie(I){X=I}function qe(){let I=X;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function fe(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Te(I,b){let Y=n.get(I);if(I.isVideoTexture&&st(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let Qe=I.image;if(Qe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Qe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{N(Y,I,b);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function Le(I,b){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){N(Y,I,b);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function Ze(I,b){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){N(Y,I,b);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function v(I,b){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){q(Y,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let E={[ms]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},w={[qt]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[eu]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},D={[Sf]:i.NEVER,[cu]:i.ALWAYS,[Qf]:i.LESS,[ou]:i.LEQUAL,[Af]:i.EQUAL,[lu]:i.GEQUAL,[Tf]:i.GREATER,[Ef]:i.NOTEQUAL};function ee(I,b){let Y=b.magFilter,Qe=b.minFilter;if(b.type===Fn&&b.format!==Pi&&b.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((Y!==qt||Qe!==qt&&Qe!==Vl)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=qt,Qe=Qe!==qt&&Qe!==xn&&b.mipmaps.length>0?Vl:qt),i.texParameteri(I,i.TEXTURE_WRAP_S,E[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,E[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,E[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,w[Y]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,w[Qe]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,D[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qt||b.minFilter!==eu&&b.minFilter!==Js||b.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let be=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function te(I,b){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",H),U(b));let Qe=b.source,be=f.get(Qe);be===void 0&&(be={},f.set(Qe,be));let we=fe(b);if(we!==I.__cacheKey){be[we]===void 0&&(be[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),be[we].usedTimes++;let Ce=be[I.__cacheKey];Ce!==void 0&&(be[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&ie(b)),I.__cacheKey=we,I.__webglTexture=be[we].texture}return Y}function F(I,b,Y){return Math.floor(Math.floor(I/Y)/b)}function B(I,b,Y,Qe){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,Qe,b.data);else{we.sort((O,Q)=>O.start-Q.start);let Ce=0;for(let O=1;O<we.length;O++){let Q=we[Ce],G=we[O],j=Q.start+Q.count,se=F(G.start,b.width,4),le=F(Q.start,b.width,4);G.start<=j+1&&se===le&&F(G.start+G.count-1,b.width,4)===se?Q.count=Math.max(Q.count,G.start+G.count-Q.start):(++Ce,we[Ce]=G)}we.length=Ce+1;let ye=t.getParameter(i.UNPACK_ROW_LENGTH),ve=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,Q=we.length;O<Q;O++){let G=we[O],j=Math.floor(G.start/4),se=Math.ceil(G.count/4),le=j%b.width,Me=Math.floor(j/b.width),De=se,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,le,Me,De,ue,Y,Qe,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ye),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function N(I,b,Y){let Qe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Qe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Qe=i.TEXTURE_3D);let be=te(I,b),we=b.source;t.bindTexture(Qe,I.__webglTexture,i.TEXTURE0+Y);let Ce=n.get(we);if(we.version!==Ce.__version||be===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=bt.getPrimaries(bt.workingColorSpace),Ve=b.colorSpace===Ki?null:bt.getPrimaries(b.colorSpace),Pe=b.colorSpace===Ki||ue===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ve=S(b.image,!1,s.maxTextureSize);ve=We(b,ve);let Re=r.convert(b.format,b.colorSpace),O=r.convert(b.type),Q=y(b.internalFormat,Re,O,b.normalized,b.colorSpace,b.isVideoTexture);ee(Qe,b);let G,j=b.mipmaps,se=b.isVideoTexture!==!0,le=Ce.__version===void 0||be===!0,Me=we.dataReady,De=T(b,ve);if(b.isDepthTexture)Q=_(b.format===Fi,b.type),le&&(se?t.texStorage2D(i.TEXTURE_2D,1,Q,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Q,ve.width,ve.height,0,Re,O,null));else if(b.isDataTexture)if(j.length>0){se&&le&&t.texStorage2D(i.TEXTURE_2D,De,Q,j[0].width,j[0].height);for(let ue=0,Ve=j.length;ue<Ve;ue++)G=j[ue],se?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,Re,O,G.data):t.texImage2D(i.TEXTURE_2D,ue,Q,G.width,G.height,0,Re,O,G.data);b.generateMipmaps=!1}else se?(le&&t.texStorage2D(i.TEXTURE_2D,De,Q,ve.width,ve.height),Me&&B(b,ve,Re,O)):t.texImage2D(i.TEXTURE_2D,0,Q,ve.width,ve.height,0,Re,O,ve.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Q,j[0].width,j[0].height,ve.depth);for(let ue=0,Ve=j.length;ue<Ve;ue++)if(G=j[ue],b.format!==Mi)if(Re!==null)if(se){if(Me)if(b.layerUpdates.size>0){let Pe=xu(G.width,G.height,b.format,b.type);for(let Ee of b.layerUpdates){let lt=G.data.subarray(Ee*Pe/G.data.BYTES_PER_ELEMENT,(Ee+1)*Pe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ee,G.width,G.height,1,Re,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,G.width,G.height,ve.depth,Re,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Q,G.width,G.height,ve.depth,0,G.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,G.width,G.height,ve.depth,Re,O,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Q,G.width,G.height,ve.depth,0,Re,O,G.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{se&&le&&t.texStorage2D(i.TEXTURE_2D,De,Q,j[0].width,j[0].height);for(let ue=0,Ve=j.length;ue<Ve;ue++)G=j[ue],b.format!==Mi?Re!==null?se?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,Re,G.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Q,G.width,G.height,0,G.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,G.width,G.height,Re,O,G.data):t.texImage2D(i.TEXTURE_2D,ue,Q,G.width,G.height,0,Re,O,G.data)}else if(b.isDataArrayTexture)if(se){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Q,ve.width,ve.height,ve.depth),Me)if(b.layerUpdates.size>0){let ue=xu(ve.width,ve.height,b.format,b.type);for(let Ve of b.layerUpdates){let Pe=ve.data.subarray(Ve*ue/ve.data.BYTES_PER_ELEMENT,(Ve+1)*ue/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,ve.width,ve.height,1,Re,O,Pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Re,O,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,ve.width,ve.height,ve.depth,0,Re,O,ve.data);else if(b.isData3DTexture)se?(le&&t.texStorage3D(i.TEXTURE_3D,De,Q,ve.width,ve.height,ve.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Re,O,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Q,ve.width,ve.height,ve.depth,0,Re,O,ve.data);else if(b.isFramebufferTexture){if(le)if(se)t.texStorage2D(i.TEXTURE_2D,De,Q,ve.width,ve.height);else{let ue=ve.width,Ve=ve.height;for(let Pe=0;Pe<De;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Q,ue,Ve,0,Re,O,null),ue>>=1,Ve>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==ue){ue.appendChild(ve),u.add(b),ue.onpaint=lt=>{let Bt=lt.changedElements;for(let mn of u)Bt.includes(mn.image)&&(mn.needsUpdate=!0)},ue.requestPaint();return}let Ve;try{Ve=ue.getElementImageDefaultSize(ve)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ue.requestPaint();return}let Pe=Math.ceil(Ve.width),Ee=Math.ceil(Ve.height);if(Pe===0||Ee===0)return;(le||I.__width!==Pe||I.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Pe,I.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ve,{width:Pe,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(se&&le){let ue=rt(j[0]);t.texStorage2D(i.TEXTURE_2D,De,Q,ue.width,ue.height)}for(let ue=0,Ve=j.length;ue<Ve;ue++)G=j[ue],se?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Re,O,G):t.texImage2D(i.TEXTURE_2D,ue,Q,Re,O,G);b.generateMipmaps=!1}else if(se){if(le){let ue=rt(ve);t.texStorage2D(i.TEXTURE_2D,De,Q,ue.width,ue.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,O,ve)}else t.texImage2D(i.TEXTURE_2D,0,Q,Re,O,ve);C(b)&&b.mipmapsAutoUpdate===!0&&M(Qe),Ce.__version=we.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function q(I,b,Y){if(b.image.length!==6)return;let Qe=te(I,b),be=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let we=n.get(be);if(be.version!==we.__version||Qe===!0){t.activeTexture(i.TEXTURE0+Y);let Ce=bt.getPrimaries(bt.workingColorSpace),ye=b.colorSpace===Ki?null:bt.getPrimaries(b.colorSpace),ve=b.colorSpace===Ki||Ce===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let Ee=0;Ee<6;Ee++)!Re&&!O?Q[Ee]=S(b.image[Ee],!0,s.maxCubemapSize):Q[Ee]=O?b.image[Ee].image:b.image[Ee],Q[Ee]=We(b,Q[Ee]);let G=Q[0],j=r.convert(b.format,b.colorSpace),se=r.convert(b.type),le=y(b.internalFormat,j,se,b.normalized,b.colorSpace),Me=b.isVideoTexture!==!0,De=we.__version===void 0||Qe===!0,ue=be.dataReady,Ve=T(b,G);ee(i.TEXTURE_CUBE_MAP,b);let Pe;if(b.isDepthTexture){if(le=_(b.format===Fi,b.type),De)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,G.width,G.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,le,G.width,G.height,0,j,se,null)}else if(Re){Me&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,le,G.width,G.height);for(let Ee=0;Ee<6;Ee++){Pe=Q[Ee].mipmaps;for(let lt=0;lt<Pe.length;lt++){let Bt=Pe[lt];b.format!==Mi?j!==null?Me?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,0,0,Bt.width,Bt.height,j,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,le,Bt.width,Bt.height,0,Bt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,0,0,Bt.width,Bt.height,j,se,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,le,Bt.width,Bt.height,0,j,se,Bt.data)}}}else{if(Pe=b.mipmaps,Me&&De){Pe.length>0&&Ve++;let Ee=rt(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,le,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(O){Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Q[Ee].width,Q[Ee].height,j,se,Q[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,le,Q[Ee].width,Q[Ee].height,0,j,se,Q[Ee].data);for(let lt=0;lt<Pe.length;lt++){let mn=Pe[lt].image[Ee].image;Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,0,0,mn.width,mn.height,j,se,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,le,mn.width,mn.height,0,j,se,mn.data)}}else{Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,j,se,Q[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,le,j,se,Q[Ee]);for(let lt=0;lt<Pe.length;lt++){let Bt=Pe[lt];Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,0,0,j,se,Bt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,le,j,se,Bt.image[Ee])}}}C(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),we.__version=be.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function J(I,b,Y,Qe,be,we){let Ce=r.convert(Y.format,Y.colorSpace),ye=r.convert(Y.type),ve=y(Y.internalFormat,Ce,ye,Y.normalized,Y.colorSpace),Re=n.get(b),O=n.get(Y);if(O.__renderTarget=b,!Re.__hasExternalTextures){let Q=Math.max(1,b.width>>we),G=Math.max(1,b.height>>we);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,we,ve,Q,G,b.depth,0,Ce,ye,null):t.texImage2D(be,we,ve,Q,G,0,Ce,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ae(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qe,be,O.__webglTexture,0,mt(b)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Qe,be,O.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(I,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let Qe=b.depthTexture,be=Qe&&Qe.isDepthTexture?Qe.type:null,we=_(b.stencilBuffer,be),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),we,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),we,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,we,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,I)}else{let Qe=b.textures;for(let be=0;be<Qe.length;be++){let we=Qe[be],Ce=r.convert(we.format,we.colorSpace),ye=r.convert(we.type),ve=y(we.internalFormat,Ce,ye,we.normalized,we.colorSpace);Ae(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),ve,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(I,b,Y){let Qe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=n.get(b.depthTexture);be.__renderTarget=b;let we=Qe?b.depthTexture.image[0]:b.depthTexture.image;(!be.__webglTexture||we.width!==b.width||we.height!==b.height)&&(we.width=b.width,we.height=b.height,b.depthTexture.needsUpdate=!0),Qe?v(b.depthTexture,0):Te(b.depthTexture,0);let Ce=be.__webglTexture,ye=mt(b),ve=Qe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Re=b.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Pi)Ae(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ve,Ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ve,Ce,0);else if(b.depthTexture.format===Fi)Ae(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ve,Ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ve,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(I){let b=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let Qe=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Qe){let be=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Qe.removeEventListener("dispose",be)};Qe.addEventListener("dispose",be),b.__depthDisposeCallback=be}b.__boundDepthTexture=Qe}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let Qe=0;Qe<6;Qe++)me(b.__webglFramebuffer[Qe],I,Qe);else I.texture.mipmaps.length>0?me(b.__webglFramebuffer[0],I,0):me(b.__webglFramebuffer,I,0);else if(Y){b.__webglDepthbuffer=[];for(let Qe=0;Qe<6;Qe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Qe]),b.__webglDepthbuffer[Qe]===void 0)b.__webglDepthbuffer[Qe]=i.createRenderbuffer(),pe(b.__webglDepthbuffer[Qe],I,!1);else{let be=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer[Qe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pe(b.__webglDepthbuffer,I,!1);else{let be=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(I,b,Y){let Qe=n.get(I);b!==void 0&&J(Qe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&W(I)}function xe(I){let b=I.texture,Y=n.get(I),Qe=n.get(b);I.addEventListener("dispose",$),U(I);let be=I.textures,we=I.isWebGLCubeRenderTarget===!0,Ce=be.length>1;if(Ce||(Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture()),Qe.__version=b.version,a.memory.textures++),we){Y.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(b.mipmaps.length>0){Y.__webglFramebuffer[ye]=[];for(let ve=0;ve<b.mipmaps.length;ve++)Y.__webglFramebuffer[ye][ve]=i.createFramebuffer()}else Y.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ye=0;ye<b.mipmaps.length;ye++)Y.__webglFramebuffer[ye]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ye=0,ve=be.length;ye<ve;ye++){let Re=n.get(be[ye]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ae(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ye=0;ye<be.length;ye++){let ve=be[ye];Y.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ye]);let Re=r.convert(ve.format,ve.colorSpace),O=r.convert(ve.type),Q=y(ve.internalFormat,Re,O,ve.normalized,ve.colorSpace,I.isXRRenderTarget===!0),G=mt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,Qe.__webglTexture),ee(i.TEXTURE_CUBE_MAP,b);for(let ye=0;ye<6;ye++)if(b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)J(Y.__webglFramebuffer[ye][ve],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ve);else J(Y.__webglFramebuffer[ye],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);C(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ye=0,ve=be.length;ye<ve;ye++){let Re=be[ye],O=n.get(Re),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,O.__webglTexture),ee(Q,Re),J(Y.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+ye,Q,0),C(Re)&&M(Q)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Qe.__webglTexture),ee(ye,b),b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)J(Y.__webglFramebuffer[ve],I,b,i.COLOR_ATTACHMENT0,ye,ve);else J(Y.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ye,0);C(b)?M(ye):b.mipmaps.length>0&&i.texParameteri(ye,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&W(I)}function k(I){let b=I.textures;for(let Y=0,Qe=b.length;Y<Qe;Y++){let be=b[Y];if(C(be)&&be.mipmapsAutoUpdate===!0){let we=P(I),Ce=n.get(be).__webglTexture;t.bindTexture(we,Ce),M(we),t.unbindTexture()}}}let dt=[];function ut(I){if(I.samples>0){if(Ae(I)===!1){let b=I.textures,Y=I.width,Qe=I.height,be=i.COLOR_BUFFER_BIT,we=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(I),ye=b.length>1;if(ye)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let O=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Y,Qe,0,0,Y,Qe,be,i.NEAREST),l===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&dt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let O=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mt(I){return Math.min(s.maxSamples,I.samples)}function Ae(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function st(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function We(I,b){let Y=I.colorSpace,Qe=I.format,be=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ma&&Y!==Ki&&(bt.getTransfer(Y)===wt?(Qe!==Mi||be!==kn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",Y)),b}function rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ge,this.getTextureUnits=Se,this.setTextureUnits=Ie,this.setTexture2D=Te,this.setTexture2DArray=Le,this.setTexture3D=Ze,this.setTextureCube=v,this.rebindTextures=V,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ae,this.dispose=ne}function Ag(i,e){function t(n,s=Ki){let r,a=bt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===nu)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Gl)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===au)return i.RGB;if(n===Mi)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===so)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Jl||n===$l||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===ro||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Qc||n===ao||n===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:Tg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new wu,m={},S=t.getContextAttributes(),C=null,M=null,P=[],y=[],_=new he,T=null,U=null,L=new gn;L.viewport=new Ut;let H=new gn;H.viewport=new Ut;let $=[L,H],z=new Ol,K=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let Te=P[fe];return Te===void 0&&(Te=new Rr,P[fe]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(fe){let Te=P[fe];return Te===void 0&&(Te=new Rr,P[fe]=Te),Te.getGripSpace()},this.getHand=function(fe){let Te=P[fe];return Te===void 0&&(Te=new Rr,P[fe]=Te),Te.getHandSpace()};function ce(fe){let Te=y.indexOf(fe.inputSource);if(Te===-1)return;let Le=P[Te];Le!==void 0&&(Le.update(fe.inputSource,fe.frame,c||a),Le.dispatchEvent({type:fe.type,data:fe.inputSource}))}function ie(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",oe);for(let fe=0;fe<P.length;fe++){let Te=y[fe];Te!==null&&(y[fe]=null,P[fe].disconnect(Te))}K=null,ne=null,g.reset();for(let fe in m)delete m[fe];if(e.setRenderTarget(C),f=null,d=null,u=null,s=null,M=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),U!==null){let fe=U.camera;fe.fov=U.fov,fe.zoom=U.zoom,fe.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){o=fe,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ze=null,v=null;S.depth&&(v=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?Fi:Pi,Ze=S.stencil?$s:vi);let E={colorFormat:t.RGBA8,depthFormat:v,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(E),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Tn(d.textureWidth,d.textureHeight,{format:Mi,type:kn,depthTexture:new Zi(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(fe){for(let Te=0;Te<fe.removed.length;Te++){let Le=fe.removed[Te],Ze=y.indexOf(Le);Ze>=0&&(y[Ze]=null,P[Ze].disconnect(Le))}for(let Te=0;Te<fe.added.length;Te++){let Le=fe.added[Te],Ze=y.indexOf(Le);if(Ze===-1){for(let E=0;E<P.length;E++)if(E>=y.length){y.push(Le),Ze=E;break}else if(y[E]===null){y[E]=Le,Ze=E;break}if(Ze===-1)break}let v=P[Ze];v&&v.connect(Le)}}function X(fe,Te){Te===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(Te.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let Te=fe.near,Le=fe.far;g.texture!==null&&(g.depthNear>0&&(Te=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),z.near=H.near=L.near=Te,z.far=H.far=L.far=Le,(K!==z.near||ne!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),K=z.near,ne=z.far),z.layers.mask=fe.layers.mask|6,L.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let Ze=fe.parent,v=z.cameras;X(z,Ze);for(let E=0;E<v.length;E++)X(v[E],Ze);z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&fe.isPerspectiveCamera&&(U={camera:fe,fov:fe.fov,zoom:fe.zoom}),ge(fe,z,Ze)};function ge(fe,Te,Le){Le===null?fe.matrix.copy(Te.matrixWorld):(fe.matrix.copy(Le.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Te.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Te.projectionMatrix),fe.projectionMatrixInverse.copy(Te.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=ks*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(fe){l=fe,d!==null&&(d.fixedFoveation=fe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=fe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(fe){return m[fe]};let Se=null;function Ie(fe,Te){if(h=Te.getViewerPose(c||a),p=Te,h!==null){let Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ze=!1;Le.length!==z.cameras.length&&(z.cameras.length=0,Ze=!0);for(let D=0;D<Le.length;D++){let ee=Le[D],te=null;if(f!==null)te=f.getViewport(ee);else{let B=u.getViewSubImage(d,ee);te=B.viewport,D===0&&(e.setRenderTargetTextures(M,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(M))}let F=$[D];F===void 0&&(F=new gn,F.layers.enable(D),F.viewport=new Ut,$[D]=F),F.matrix.fromArray(ee.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(ee.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(te.x,te.y,te.width,te.height),D===0&&(z.matrix.copy(F.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ze===!0&&z.cameras.push(F)}let v=s.enabledFeatures;if(v&&v.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(Le[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(v&&v.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Le.length;D++){let ee=Le[D].camera;if(ee){let te=m[ee];te||(te=new Ra,m[ee]=te);let F=u.getCameraImage(ee);te.sourceTexture=F}}}}for(let Le=0;Le<P.length;Le++){let Ze=y[Le],v=P[Le];Ze!==null&&v!==void 0&&v.update(Ze,Te,c||a)}Se&&Se(fe,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),p=null}let qe=new hp;qe.setAnimationLoop(Ie),this.setAnimationLoop=function(fe){Se=fe},this.dispose=function(){}}},wg=new _t,vp=new tt;vp.set(-1,0,0,0,1,0,0,0,1);function Cg(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,C,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,C):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),C=S.envMap,M=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},r={};function a(S,C){let M=C.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,C){let M=s[S.id];M===void 0&&(p(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",g));let P=C.program;n.updateUBOMapping(S,P);let y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let C=i.createBuffer(),M=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,M,P),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],M=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let y=0,_=M.length;y<_;y++){let T=M[y];if(Array.isArray(T))for(let U=0,L=T.length;U<L;U++)h(T[U],y,U,P);else h(T,y,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,C,M,P){if(d(S,C,M,P)===!0){let y=S.__offset,_=S.value;if(Array.isArray(_)){let T=0;for(let U=0;U<_.length;U++){let L=_[U],H=x(L,!0);u(L,S.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function u(S,C,M){typeof S=="number"||typeof S=="boolean"?C[M]=S:S.isMatrix3?(C[M]=S.elements[0],C[M+1]=S.elements[1],C[M+2]=S.elements[2],C[M+3]=0,C[M+4]=S.elements[3],C[M+5]=S.elements[4],C[M+6]=S.elements[5],C[M+7]=0,C[M+8]=S.elements[6],C[M+9]=S.elements[7],C[M+10]=S.elements[8],C[M+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-M),M):S.toArray(C,M)}function d(S,C,M,P){let y=S.value,_=C+"_"+M;if(Array.isArray(y)){P[_]===void 0&&(P[_]=[]);let T=P[_],U=!1;for(let L=0;L<y.length;L++)f(y[L],T,L)===!0&&(U=!0);return U}return f(y,P,_)}function f(S,C,M){if(C[M]===void 0)return typeof S=="number"||typeof S=="boolean"?C[M]=S:ArrayBuffer.isView(S)?C[M]=S.slice():C[M]=S.clone(),!0;{let P=C[M];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return C[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function p(S){let C=S.uniforms,M=0,P=16;for(let _=0,T=C.length;_<T;_++){let U=Array.isArray(C[_])?C[_]:[C[_]];for(let L=0,H=U.length;L<H;L++){let $=U[L],z=Array.isArray($.value)?$.value:[$.value],K=Array.isArray(C[_])||Array.isArray($.value),ne=M;for(let ie=0,oe=z.length;ie<oe;ie++){let X=z[ie],ge=x(X,K),Se=M%P,Ie=Se%ge.boundary,qe=Se+Ie;M+=Ie,qe!==0&&P-qe<ge.storage&&(M+=P-qe),ie===0&&(ne=M),M+=ge.storage}let ce=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ce((M-ne)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ne}}let y=M%P;return y>0&&(M+=P-y),S.__size=M,S.__cache={},this}function x(S,C){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):it("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(S){let C=S.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var Pg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Ig(){return Li===null&&(Li=new Ta(Pg,16,16,Ts,Vn),Li.name="DFG_LUT",Li.minFilter=xn,Li.magFilter=xn,Li.wrapS=si,Li.wrapT=si,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Rc=class{constructor(e={}){let{canvas:t=Cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Yl,Zl,ql]),m=new Set([kn,vi,Wr,$s,Hl,Wl]),S=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,y=null,_=[],T=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,H=!1,$=null,z=null,K=null,ne=null;this._outputColorSpace=nn;let ce=0,ie=0,oe=null,X=-1,ge=null,Se=new Ut,Ie=new Ut,qe=null,fe=new Ge(0),Te=0,Le=t.width,Ze=t.height,v=1,E=null,w=null,D=new Ut(0,0,Le,Ze),ee=new Ut(0,0,Le,Ze),te=!1,F=new _s,B=new _l,N=!1,q=!1,J=new _t,pe=new R,me=new Ut,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function xe(){return oe===null?v:1}let k=n;function dt(A,Z){return t.getContext(A,Z)}let ut,mt,Ae,st,We,rt,I,b,Y,Qe,be,we,Ce,ye,ve,Re,O,Q,G,j,se,le,Me;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let Z="webgl2";if(k=dt(Z,A),k===null)throw dt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(A){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ot("WebGLRenderer: "+A.message),A}function De(){ut=new G3(k),ut.init(),se=new Ag(k,ut),mt=new I3(k,ut,e,se),Ae=new Sg(k,ut),mt.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),z=k.createFramebuffer(),K=k.createFramebuffer(),ne=k.createFramebuffer(),st=new X3(k),We=new cg,rt=new Qg(k,ut,Ae,We,mt,se,st),I=new V3(L),b=new W1(k),le=new R3(k,b),Y=new H3(k,b,st,le),Qe=new Z3(k,Y,b,le,st),Q=new q3(k,mt,rt),ve=new D3(We),be=new lg(L,I,ut,mt,le,ve),we=new Cg(L,We),Ce=new ug,ye=new _g(ut),O=new C3(L,I,Ae,Qe,p,l),Re=new bg(L,Qe,mt),Me=new Rg(k,st,mt,Ae),G=new P3(k,ut,st),j=new W3(k,ut,st),st.programs=be.programs,L.capabilities=mt,L.extensions=ut,L.properties=We,L.renderLists=Ce,L.shadowMap=Re,L.state=Ae,L.info=st}x!==kn&&(U=new j3(x,t.width,t.height,o,s,r));let ue=new Cu(L,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return v},this.setPixelRatio=function(A){A===void 0||A===v||(v=A,this.setSize(Le,Ze,!1))},this.getSize=function(A){return A.set(Le,Ze)},this.setSize=function(A,Z,de=!0){if(ue.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=A,Ze=Z,t.width=Math.floor(A*v),t.height=Math.floor(Z*v),de===!0&&(t.style.width=A+"px",t.style.height=Z+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(Le*v,Ze*v).floor()},this.setDrawingBufferSize=function(A,Z,de){Le=A,Ze=Z,v=de,t.width=Math.floor(A*de),t.height=Math.floor(Z*de),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,Z)},this.setEffects=function(A){if(x===kn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Z=0;Z<A.length;Z++)if(A[Z].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Se)},this.getViewport=function(A){return A.copy(D)},this.setViewport=function(A,Z,de,re){A.isVector4?D.set(A.x,A.y,A.z,A.w):D.set(A,Z,de,re),Ae.viewport(Se.copy(D).multiplyScalar(xe()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,Z,de,re){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,Z,de,re),Ae.scissor(Ie.copy(ee).multiplyScalar(xe()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){Ae.setScissorTest(te=A)},this.setOpaqueSort=function(A){E=A},this.setTransparentSort=function(A){w=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,de=!0){let re=0;if(A){let ae=!1;if(oe!==null){let Ne=oe.texture.format;ae=g.has(Ne)}if(ae){let Ne=oe.texture.type,Ye=m.has(Ne),Ue=O.getClearColor(),ze=O.getClearAlpha(),nt=Ue.r,ct=Ue.g,Mt=Ue.b;Ye?(S[0]=nt,S[1]=ct,S[2]=Mt,S[3]=ze,k.clearBufferuiv(k.COLOR,0,S)):(C[0]=nt,C[1]=ct,C[2]=Mt,C[3]=ze,k.clearBufferiv(k.COLOR,0,C))}else re|=k.COLOR_BUFFER_BIT}Z&&(re|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),U!==null&&U.dispose(),O.dispose(),Ce.dispose(),ye.dispose(),rt.dispose(),We.dispose(),I.dispose(),Qe.dispose(),Y.dispose(),le.dispose(),Me.dispose(),be.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ls),ue.removeEventListener("sessionend",en),Ct.stop()};function Ve(A){A.preventDefault(),uu("WebGLRenderer: Context Lost."),H=!0}function Pe(){uu("WebGLRenderer: Context Restored."),H=!1;let A=st.autoReset,Z=Re.enabled,de=Re.autoUpdate,re=Re.needsUpdate,ae=Re.type;De(),st.autoReset=A,Re.enabled=Z,Re.autoUpdate=de,Re.needsUpdate=re,Re.type=ae}function Ee(A){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){let Z=A.target;Z.removeEventListener("dispose",lt),Bt(Z)}function Bt(A){mn(A),We.remove(A)}function mn(A){let Z=We.get(A).programs;Z!==void 0&&(Z.forEach(function(de){be.releaseProgram(de)}),(A.isShaderMaterial||A.isNodeMaterial)&&be.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,de,re,ae,Ne){Z===null&&(Z=W);let Ye=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ue=u0(A,Z,de,re,ae);Ae.setMaterial(re,Ye);let ze=de.index,nt=1;if(re.wireframe===!0){if(ze=Y.getWireframeAttribute(de),ze===void 0)return;nt=2}let ct=de.drawRange,Mt=de.attributes.position,$e=ct.start*nt,xt=(ct.start+ct.count)*nt;Ne!==null&&($e=Math.max($e,Ne.start*nt),xt=Math.min(xt,(Ne.start+Ne.count)*nt)),ze!==null?($e=Math.max($e,0),xt=Math.min(xt,ze.count)):Mt!=null&&($e=Math.max($e,0),xt=Math.min(xt,Mt.count));let jt=xt-$e;if(jt<0||jt===1/0)return;le.setup(ae,re,Ue,de,ze);let Ot,Nt=G;if(ze!==null&&(Ot=b.get(ze),Nt=j,Nt.setIndex(Ot)),ae.isMesh)re.wireframe===!0?(Ae.setLineWidth(re.wireframeLinewidth*xe()),Nt.setMode(k.LINES)):Nt.setMode(k.TRIANGLES);else if(ae.isLine){let bn=re.linewidth;bn===void 0&&(bn=1),Ae.setLineWidth(bn*xe()),ae.isLineSegments?Nt.setMode(k.LINES):ae.isLineLoop?Nt.setMode(k.LINE_LOOP):Nt.setMode(k.LINE_STRIP)}else ae.isPoints?Nt.setMode(k.POINTS):ae.isSprite&&Nt.setMode(k.TRIANGLES);if(ae.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let bn=ae._multiDrawStarts,je=ae._multiDrawCounts,Pn=ae._multiDrawCount,Tt=ze?b.get(ze).bytesPerElement:1,Fs=We.get(re).currentProgram.getUniforms();for(let Sn=0;Sn<Pn;Sn++)Fs.setValue(k,"_gl_DrawID",Sn),Nt.render(bn[Sn]/Tt,je[Sn])}else if(ae.isInstancedMesh)Nt.renderInstances($e,jt,ae.count);else if(de.isInstancedBufferGeometry){let bn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,je=Math.min(de.instanceCount,bn);Nt.renderInstances($e,jt,je)}else Nt.render($e,jt)};function Is(A,Z,de,re){$!==null&&A.isNodeMaterial&&$.setObject(re,A),N===!0&&ve.setState(A,de,!1),A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,cs(A,Z,re),A.side=Qs,A.needsUpdate=!0,cs(A,Z,re),A.side=Ht):cs(A,Z,re)}this.compile=function(A,Z,de=null){de===null&&(de=A),$!==null&&$.renderStart(A,Z,de),y=ye.get(de),y.init(Z),T.push(y),de.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(y.pushLight(ae),ae.castShadow&&y.pushShadow(ae))}),A!==de&&A.traverseVisible(function(ae){ae.isLight&&ae.layers.test(Z.layers)&&(y.pushLight(ae),ae.castShadow&&y.pushShadow(ae))}),y.setupLights(),$!==null&&$.updateLights(y.state.lightsArray),q=this.localClippingEnabled,N=ve.init(this.clippingPlanes,q),N===!0&&ve.setGlobalState(this.clippingPlanes,Z),$!==null&&Re.render(y.state.shadowsArray,de,Z);let re=new Set;return A.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let Ye=0;Ye<Ne.length;Ye++){let Ue=Ne[Ye];Is(Ue,de,Z,ae),re.add(Ue)}else Is(Ne,de,Z,ae),re.add(Ne)}),y=T.pop(),$!==null&&$.renderEnd(),re},this.compileAsync=function(A,Z,de=null){let re=this.compile(A,Z,de);return new Promise(ae=>{function Ne(){if(re.forEach(function(Ye){let ze=We.get(Ye).currentProgram;(ze===void 0||ze.isReady())&&re.delete(Ye)}),re.size===0){ae(A);return}setTimeout(Ne,10)}ut.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Wn=null;function rr(A){Wn&&Wn(A)}function ls(){Ct.stop()}function en(){Ct.start()}let Ct=new hp;Ct.setAnimationLoop(rr),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(A){Wn=A,ue.setAnimationLoop(A),A===null?Ct.stop():Ct.start()},ue.addEventListener("sessionstart",ls),ue.addEventListener("sessionend",en),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;$!==null&&$.renderStart(A,Z);let de=ue.enabled===!0&&ue.isPresenting===!0,re=U!==null&&(oe===null||de)&&U.begin(L,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Z),Z=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,Z,oe),y=ye.get(A,T.length),y.init(Z),y.state.textureUnits=rt.getTextureUnits(),T.push(y),J.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?B.setFromArrayCamera(Z):F.setFromProjectionMatrix(J,ri,Z.reversedDepth),q=this.localClippingEnabled,N=ve.init(this.clippingPlanes,q),P=Ce.get(A,_.length),P.init(),_.push(P),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ye=L.xr.getDepthSensingMesh();Ye!==null&&ni(Ye,Z,-1/0,L.sortObjects)}ni(A,Z,0,L.sortObjects),P.finish(),$!==null&&$.updateLights(y.state.lightsArray),L.sortObjects===!0&&P.sort(E,w),V=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,V&&O.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),N===!0&&ve.beginShadows();let ae=y.state.shadowsArray;if(Re.render(ae,A,Z),N===!0&&ve.endShadows(),(re&&U.hasRenderPass())===!1){let Ye=P.opaque,Ue=P.transmissive;if(y.setupLights(),Z.isArrayCamera){let ze=Z.cameras;if(Ue.length>0)for(let nt=0,ct=ze.length;nt<ct;nt++){let Mt=ze[nt];Ds(Ye,Ue,A,Mt)}V&&O.render(A);for(let nt=0,ct=ze.length;nt<ct;nt++){let Mt=ze[nt];Ti(P,A,Mt,Mt.viewport)}}else Ue.length>0&&Ds(Ye,Ue,A,Z),V&&O.render(A),Ti(P,A,Z)}oe!==null&&ie===0&&(rt.updateMultisampleRenderTarget(oe),rt.updateRenderTargetMipmap(oe)),re&&U.end(L),A.isScene===!0&&A.onAfterRender(L,A,Z),le.resetDefaultState(),X=-1,ge=null,T.pop(),T.length>0?(y=T[T.length-1],rt.setTextureUnits(y.state.textureUnits),N===!0&&ve.setGlobalState(L.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,$!==null&&$.renderEnd()};function ni(A,Z,de,re){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)de=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Ye=Z.isArrayCamera?B:F;if(!A.frustumCulled||A.intersectsFrustum(Ye)){re&&me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let Ue=Qe.update(A),ze=A.material;ze.visible&&P.push(A,Ue,ze,de,me.z,null,Z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ye=Z.isArrayCamera?B:F;if(!A.frustumCulled||A.intersectsFrustum(Ye)){let Ue=Qe.update(A),ze=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),me.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),me.copy(Ue.boundingSphere.center)),me.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(ze)){let nt=Ue.groups;for(let ct=0,Mt=nt.length;ct<Mt;ct++){let $e=nt[ct],xt=ze[$e.materialIndex];xt&&xt.visible&&P.push(A,Ue,xt,de,me.z,$e,Z)}}else ze.visible&&P.push(A,Ue,ze,de,me.z,null,Z)}}}let Ne=A.children;for(let Ye=0,Ue=Ne.length;Ye<Ue;Ye++)ni(Ne[Ye],Z,de,re)}function Ti(A,Z,de,re){let{opaque:ae,transmissive:Ne,transparent:Ye}=A;y.setupLightsView(de),N===!0&&ve.setGlobalState(L.clippingPlanes,de),re&&Ae.viewport(Se.copy(re)),ae.length>0&&ar(ae,Z,de),Ne.length>0&&ar(Ne,Z,de),Ye.length>0&&ar(Ye,Z,de),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ds(A,Z,de,re){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[re.id]===void 0){let $e=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[re.id]=new Tn(1,1,{generateMipmaps:!0,type:$e?Vn:kn,minFilter:Js,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ne=y.state.transmissionRenderTarget[re.id],Ye=re.viewport||Se;Ne.setSize(Ye.z*L.transmissionResolutionScale,Ye.w*L.transmissionResolutionScale);let Ue=L.getRenderTarget(),ze=L.getActiveCubeFace(),nt=L.getActiveMipmapLevel();L.setRenderTarget(Ne),L.getClearColor(fe),Te=L.getClearAlpha(),Te<1&&L.setClearColor(16777215,.5),L.clear(),V&&O.render(de);let ct=L.toneMapping;L.toneMapping=li;let Mt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),y.setupLightsView(re),N===!0&&ve.setGlobalState(L.clippingPlanes,re),ar(A,de,re),rt.updateMultisampleRenderTarget(Ne),rt.updateRenderTargetMipmap(Ne),ut.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let xt=0,jt=Z.length;xt<jt;xt++){let Ot=Z[xt],{object:Nt,geometry:bn,material:je,group:Pn}=Ot;if(je.side===Ht&&Nt.layers.test(re.layers)){let Tt=je.side;je.side=rn,je.needsUpdate=!0,or(Nt,de,re,bn,je,Pn),je.side=Tt,je.needsUpdate=!0,$e=!0}}$e===!0&&(rt.updateMultisampleRenderTarget(Ne),rt.updateRenderTargetMipmap(Ne))}L.setRenderTarget(Ue,ze,nt),L.setClearColor(fe,Te),Mt!==void 0&&(re.viewport=Mt),L.toneMapping=ct}function ar(A,Z,de){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let ae=0,Ne=A.length;ae<Ne;ae++){let Ye=A[ae],{object:Ue,geometry:ze,group:nt}=Ye,ct=Ye.material;ct.allowOverride===!0&&re!==null&&(ct=re),Ue.layers.test(de.layers)&&or(Ue,Z,de,ze,ct,nt)}}function or(A,Z,de,re,ae,Ne){$!==null&&ae.isNodeMaterial&&$.setObject(A,ae),A.onBeforeRender(L,Z,de,re,ae,Ne),A.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ae.onBeforeRender(L,Z,de,re,A,Ne),ae.transparent===!0&&ae.side===Ht&&ae.forceSinglePass===!1?(ae.side=rn,ae.needsUpdate=!0,L.renderBufferDirect(de,Z,re,ae,A,Ne),ae.side=Qs,ae.needsUpdate=!0,L.renderBufferDirect(de,Z,re,ae,A,Ne),ae.side=Ht):L.renderBufferDirect(de,Z,re,ae,A,Ne),A.onAfterRender(L,Z,de,re,ae,Ne)}function ra(A){let Z=0;for(let de of A)de.texture!==null&&Z++;return Z}function cs(A,Z,de){Z.isScene!==!0&&(Z=W);let re=We.get(A),ae=y.state.lights,Ne=y.state.shadowsArray,Ye=ae.state.version,Ue=be.getParameters(A,ae.state,Ne,Z,de,y.state.lightProbeGridArray),ze=be.getProgramCacheKey(Ue),nt=re.programs;re.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Z.environment:null,re.fog=Z.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;re.envMap=I.get(A.envMap||re.environment,ct),re.envMapRotation=re.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,nt===void 0&&(A.addEventListener("dispose",lt),nt=new Map,re.programs=nt,re.programVariants=new Map);let Mt=nt.get(ze);if(Mt!==void 0){if(re.currentProgram===Mt&&re.lightsStateVersion===Ye)return oa(A,Ue),Mt}else Ue.uniforms=be.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,de,Ue),A.onBeforeCompile(Ue,L),Mt=be.acquireProgram(Ue,ze),nt.set(ze,Mt),re.uniforms=Ue.uniforms;let $e=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($e.clippingPlanes=ve.uniform),oa(A,Ue),re.needsLights=f0(A),re.lightsStateVersion=Ye,re.needsLights&&($e.ambientLightColor.value=ae.state.ambient,$e.sunLights.value=ae.state.sun,$e.sunLightShadows.value=ae.state.sunShadow,$e.directionalLights.value=ae.state.directional,$e.directionalLightShadows.value=ae.state.directionalShadow,$e.spotLights.value=ae.state.spot,$e.spotLightShadows.value=ae.state.spotShadow,$e.rectAreaLights.value=ae.state.rectArea,$e.ltc_1.value=ae.state.rectAreaLTC1,$e.ltc_2.value=ae.state.rectAreaLTC2,$e.pointLights.value=ae.state.point,$e.pointLightShadows.value=ae.state.pointShadow,$e.hemisphereLights.value=ae.state.hemi,$e.sunShadowMatrix.value=ae.state.sunShadowMatrix,$e.sunShadowCascade.value=ae.state.sunShadowCascade,$e.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,$e.spotLightMatrix.value=ae.state.spotLightMatrix,$e.spotLightMap.value=ae.state.spotLightMap,$e.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=ra(y.state.lightProbeGridArray),re.currentProgram=Mt,re.uniformsList=null,Mt}function aa(A,Z,de,re,ae){let Ne=We.get(A),Ye=Ne.currentProgram.id+","+re+","+ae,Ue=Ne.programVariants.get(Ye);return Ue===void 0?(Ue=cs(A,Z,de),Ne.programVariants.set(Ye,Ue)):(Ne.currentProgram=Ue,Ne.uniformsList=null,Ne.outputColorSpace=re,Ne.toneMapping=ae),Ue}function lr(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function oa(A,Z){let de=We.get(A);de.outputColorSpace=Z.outputColorSpace,de.batching=Z.batching,de.batchingColor=Z.batchingColor,de.instancing=Z.instancing,de.instancingColor=Z.instancingColor,de.instancingMorph=Z.instancingMorph,de.skinning=Z.skinning,de.morphTargets=Z.morphTargets,de.morphNormals=Z.morphNormals,de.morphColors=Z.morphColors,de.morphTargetsCount=Z.morphTargetsCount,de.numClippingPlanes=Z.numClippingPlanes,de.numIntersection=Z.numClipIntersection,de.vertexAlphas=Z.vertexAlphas,de.vertexTangents=Z.vertexTangents,de.toneMapping=Z.toneMapping}function u0(A,Z,de,re,ae){Z.isScene!==!0&&(Z=W),rt.resetTextureUnits();let Ne=Z.fog,Ye=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?Z.environment:null,Ue=oe===null?L.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:bt.workingColorSpace,ze=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,nt=I.get(re.envMap||Ye,ze),ct=re.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Mt=!!de.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!de.morphAttributes.position,xt=!!de.morphAttributes.normal,jt=!!de.morphAttributes.color,Ot=li;re.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ot=L.toneMapping);let Nt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,bn=Nt!==void 0?Nt.length:0,je=We.get(re),Pn=y.state.lights;if(N===!0&&(q===!0||A!==ge)){let Vt=A===ge&&re.id===X;ve.setState(re,A,Vt)}let Tt=!1,Fs=!1;re.version===je.__version?je.needsLights&&je.lightsStateVersion!==Pn.state.version||ae.isBatchedMesh&&je.batching===!1||!ae.isBatchedMesh&&je.batching===!0||ae.isBatchedMesh&&je.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&je.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&je.instancing===!1||!ae.isInstancedMesh&&je.instancing===!0||ae.isSkinnedMesh&&je.skinning===!1||!ae.isSkinnedMesh&&je.skinning===!0||ae.isInstancedMesh&&je.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&je.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&je.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&je.instancingMorph===!1&&ae.morphTexture!==null||je.envMap!==nt||re.fog===!0&&je.fog!==Ne||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ve.numPlanes||je.numIntersection!==ve.numIntersection)||je.vertexAlphas!==ct||je.vertexTangents!==Mt||je.morphTargets!==$e||je.morphNormals!==xt||je.morphColors!==jt||je.morphTargetsCount!==bn||je.numLightProbeGrids!==ra(y.state.lightProbeGridArray)?Tt=!0:(je.outputColorSpace!==Ue||je.toneMapping!==Ot)&&(Fs=!0):(Tt=!0,je.__version=re.version);let Sn=je.currentProgram;(Tt===!0||Fs===!0)&&(Sn=Fs===!0?aa(re,Z,ae,Ue,Ot):cs(re,Z,ae),$&&re.isNodeMaterial&&$.onUpdateProgram(re,Sn,je));let Ao=!1,hs=!1,Ls=!1,At=Sn.getUniforms(),un=je.uniforms;if(Ae.useProgram(Sn.program)&&(Ao=!0,hs=!0,Ls=!0),re.id!==X&&(X=re.id,hs=!0),Ao||ge!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",A.projectionMatrix),At.setValue(k,"viewMatrix",A.matrixWorldInverse);let tn=At.map.cameraPosition;tn!==void 0&&tn.setValue(k,pe.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&At.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),ge!==A&&(ge=A,hs=!0,Ls=!0)}if(je.needsLights&&(Pn.state.sunShadowMap.length>0&&At.setValue(k,"sunShadowMap",Pn.state.sunShadowMap,rt),Pn.state.directionalShadowMap.length>0&&At.setValue(k,"directionalShadowMap",Pn.state.directionalShadowMap,rt),Pn.state.spotShadowMap.length>0&&At.setValue(k,"spotShadowMap",Pn.state.spotShadowMap,rt),Pn.state.pointShadowMap.length>0&&At.setValue(k,"pointShadowMap",Pn.state.pointShadowMap,rt)),ae.isSkinnedMesh){At.setOptional(k,ae,"bindMatrix"),At.setOptional(k,ae,"bindMatrixInverse");let Vt=ae.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),At.setValue(k,"boneTexture",Vt.boneTexture,rt))}ae.isBatchedMesh&&(At.setOptional(k,ae,"batchingTexture"),At.setValue(k,"batchingTexture",ae._matricesTexture,rt),At.setOptional(k,ae,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",ae._indirectTexture,rt),At.setOptional(k,ae,"batchingColorTexture"),ae._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",ae._colorsTexture,rt));let ui=de.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&Q.update(ae,de,Sn),(hs||je.receiveShadow!==ae.receiveShadow)&&(je.receiveShadow=ae.receiveShadow,At.setValue(k,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&Z.environment!==null&&(un.envMapIntensity.value=Z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Ig()),hs){if(At.setValue(k,"toneMappingExposure",L.toneMappingExposure),je.needsLights&&d0(un,Ls),Ne&&re.fog===!0&&we.refreshFogUniforms(un,Ne),we.refreshMaterialUniforms(un,re,v,Ze,y.state.transmissionRenderTarget[A.id]),je.needsLights&&je.numLightProbeGrids>0){let Vt=M,tn=0;for(let Ei of y.state.lightProbeGridArray)Ei.texture!==null&&(Vt.textures[tn]=Ei.texture,Vt.min[tn]=Ei.boundingBox.min,Vt.max[tn]=Ei.boundingBox.max,Vt.resolution[tn]=Ei.resolution,Vt.intensity[tn]=Ei.intensity,tn++);for(let Ei in Vt)Vt[Ei].length=tn;un.probesSH.value=Vt.textures,un.probesMin.value=Vt.min,un.probesMax.value=Vt.max,un.probesResolution.value=Vt.resolution,un.probesIntensity.value=Vt.intensity}Xr.upload(k,lr(je),un,rt)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Xr.upload(k,lr(je),un,rt),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&At.setValue(k,"center",ae.center),At.setValue(k,"modelViewMatrix",ae.modelViewMatrix),At.setValue(k,"normalMatrix",ae.normalMatrix),At.setValue(k,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Vt=re.uniformsGroups;for(let tn=0,Ei=Vt.length;tn<Ei;tn++){let rd=Vt[tn];Me.update(rd,Sn),Me.bind(rd,Sn)}}return Sn}function d0(A,Z){A.ambientLightColor.needsUpdate=Z,A.sunLights.needsUpdate=Z,A.sunLightShadows.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function f0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,Z,de){let re=We.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),We.get(A.texture).__webglTexture=Z,We.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:de,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){let de=We.get(A);de.__webglFramebuffer=Z,de.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,de=0){oe=A,ce=Z,ie=de;let re=null,ae=!1,Ne=!1;if(A){let Ue=We.get(A);if(Ue.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(k.FRAMEBUFFER,Ue.__webglFramebuffer),Se.copy(A.viewport),Ie.copy(A.scissor),qe=A.scissorTest,Ae.viewport(Se),Ae.scissor(Ie),Ae.setScissorTest(qe),X=-1;return}else if(Ue.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Ue.__hasExternalTextures)rt.rebindTextures(A,We.get(A.texture).__webglTexture,We.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Ue.__boundDepthTexture!==ct){if(ct!==null&&We.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ne=!0);let nt=We.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(nt[Z])?re=nt[Z][de]:re=nt[Z],ae=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?re=We.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?re=nt[de]:re=nt,Se.copy(A.viewport),Ie.copy(A.scissor),qe=A.scissorTest}else Se.copy(D).multiplyScalar(v).round(),Ie.copy(ee).multiplyScalar(v).round(),qe=te;if(de!==0&&(re=z),Ae.bindFramebuffer(k.FRAMEBUFFER,re)&&Ae.drawBuffers(A,re),Ae.viewport(Se),Ae.scissor(Ie),Ae.setScissorTest(qe),ae){let Ue=We.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ue.__webglTexture,de)}else if(Ne){let Ue=Z;for(let ze=0;ze<A.textures.length;ze++){let nt=We.get(A.textures[ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ze,nt.__webglTexture,de,Ue)}}else if(A!==null&&de!==0){let Ue=We.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ue.__webglTexture,de)}X=-1};function sd(A){let Z=We.get(A);return(Z.__readFormat!==A.format||Z.__readType!==A.type)&&(Z.__readFormat=A.format,Z.__readType=A.type,Z.__formatReadable=mt.textureFormatReadable(A.format),Z.__typeReadable=mt.textureTypeReadable(A.type)),Z}this.readRenderTargetPixels=function(A,Z,de,re,ae,Ne,Ye,Ue=0){if(!(A&&A.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(ze=ze[Ye]),Array.isArray(ze)&&(ze=ze[0]),ze){let nt=Ae.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,ze);try{let ct=A.textures[Ue],Mt=ct.format,$e=ct.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ue);let xt=sd(ct);if(xt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-re&&de>=0&&de<=A.height-ae&&k.readPixels(Z,de,re,ae,se.convert(Mt),se.convert($e),Ne)}finally{Ae.bindFramebuffer(k.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,de,re,ae,Ne,Ye,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(ze=ze[Ye]),Array.isArray(ze)&&(ze=ze[0]),ze)if(Z>=0&&Z<=A.width-re&&de>=0&&de<=A.height-ae){let nt=Ae.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,ze);let ct=A.textures[Ue],Mt=ct.format,$e=ct.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ue);let xt=sd(ct);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,jt),k.bufferData(k.PIXEL_PACK_BUFFER,Ne.byteLength,k.STREAM_READ),k.readPixels(Z,de,re,ae,se.convert(Mt),se.convert($e),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(k.READ_FRAMEBUFFER,nt);let Ot=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Pf(k,Ot,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,jt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ne),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(jt),k.deleteSync(Ot),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,de=0){let re=Math.pow(2,-de),ae=Math.floor(A.image.width*re),Ne=Math.floor(A.image.height*re),Ye=Z!==null?Z.x:0,Ue=Z!==null?Z.y:0;rt.setTexture2D(A,0),Ae.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,de,0,0,Ye,Ue,ae,Ne),Ae.unbindTexture()},this.copyTextureToTexture=function(A,Z,de=null,re=null,ae=0,Ne=0){let Ye,Ue,ze,nt,ct,Mt,$e,xt,jt,Ot=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(de!==null)Ye=de.max.x-de.min.x,Ue=de.max.y-de.min.y,ze=de.isBox3?de.max.z-de.min.z:1,nt=de.min.x,ct=de.min.y,Mt=de.isBox3?de.min.z:0;else{let At=Math.pow(2,-ae);Ye=Math.floor(A.width*At),Ue=Math.floor(A.height*At),A.isDataArrayTexture?ze=Ot.depth:A.isData3DTexture?ze=Math.floor(Ot.depth*At):ze=1,nt=0,ct=0,Mt=0}re!==null?($e=re.x,xt=re.y,jt=re.z):($e=0,xt=0,jt=0);let Nt=se.convert(Z.format),bn=se.convert(Z.type),je;Z.isData3DTexture?(rt.setTexture3D(Z,0),je=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(rt.setTexture2DArray(Z,0),je=k.TEXTURE_2D_ARRAY):(rt.setTexture2D(Z,0),je=k.TEXTURE_2D),Ae.activeTexture(k.TEXTURE0),Ae.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),Ae.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Ae.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let Pn=Ae.getParameter(k.UNPACK_ROW_LENGTH),Tt=Ae.getParameter(k.UNPACK_IMAGE_HEIGHT),Fs=Ae.getParameter(k.UNPACK_SKIP_PIXELS),Sn=Ae.getParameter(k.UNPACK_SKIP_ROWS),Ao=Ae.getParameter(k.UNPACK_SKIP_IMAGES);Ae.pixelStorei(k.UNPACK_ROW_LENGTH,Ot.width),Ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ot.height),Ae.pixelStorei(k.UNPACK_SKIP_PIXELS,nt),Ae.pixelStorei(k.UNPACK_SKIP_ROWS,ct),Ae.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let hs=A.isDataArrayTexture||A.isData3DTexture,Ls=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){let At=We.get(A),un=We.get(Z),ui=We.get(At.__renderTarget),Vt=We.get(un.__renderTarget);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,ui.__webglFramebuffer),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let tn=0;tn<ze;tn++)hs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(A).__webglTexture,ae,Mt+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(Z).__webglTexture,Ne,jt+tn)),k.blitFramebuffer(nt,ct,nt+Ye,ct+Ue,$e,xt,$e+Ye,xt+Ue,k.DEPTH_BUFFER_BIT,k.NEAREST);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ae!==0||A.isRenderTargetTexture||We.has(A)){let At=We.get(A),un=We.get(Z);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,K),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,ne);for(let ui=0;ui<ze;ui++)hs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,ae,Mt+ui):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,ae),Ls?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,Ne,jt+ui):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,Ne),ae!==0?k.blitFramebuffer(nt,ct,nt+Ye,ct+Ue,$e,xt,$e+Ye,xt+Ue,k.COLOR_BUFFER_BIT,k.NEAREST):Ls?k.copyTexSubImage3D(je,Ne,$e,xt,jt+ui,nt,ct,Ye,Ue):k.copyTexSubImage2D(je,Ne,$e,xt,nt,ct,Ye,Ue);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ls?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(je,Ne,$e,xt,jt,Ye,Ue,ze,Nt,bn,Ot.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(je,Ne,$e,xt,jt,Ot.width,Ot.height,ze,Nt,Ot.data):k.texSubImage3D(je,Ne,$e,xt,jt,Ye,Ue,ze,Nt,bn,Ot):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ne,$e,xt,Ye,Ue,Nt,bn,Ot.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ne,$e,xt,Ot.width,Ot.height,Nt,Ot.data):k.texSubImage2D(k.TEXTURE_2D,Ne,$e,xt,Ye,Ue,Nt,bn,Ot);Ae.pixelStorei(k.UNPACK_ROW_LENGTH,Pn),Ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Tt),Ae.pixelStorei(k.UNPACK_SKIP_PIXELS,Fs),Ae.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),Ae.pixelStorei(k.UNPACK_SKIP_IMAGES,Ao),Ne===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&k.generateMipmap(je),Ae.unbindTexture()},this.initRenderTarget=function(A){We.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){ce=0,ie=0,oe=null,Ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Mp={type:"change"},Pu={type:"start"},Sp={type:"end"},Fc=new qi,bp=new In,Dg=Math.cos(70*ci.DEG2RAD),ln=new R,Gn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ru=1e-6,Lc=class extends Ya{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new yt,this._lastTargetPosition=new R,this._quat=new yt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new R,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new R,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lg.bind(this),this._onPointerDown=Fg.bind(this),this._onPointerUp=Ng.bind(this),this._onContextMenu=Gg.bind(this),this._onMouseWheel=Og.bind(this),this._onKeyDown=zg.bind(this),this._onTouchStart=kg.bind(this),this._onTouchMove=Vg.bind(this),this._onMouseDown=Ug.bind(this),this._onMouseMove=Bg.bind(this),this._interceptControlDown=Hg.bind(this),this._interceptControlUp=Wg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Mp),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ln.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<Dg?this.object.lookAt(this.target):(bp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(bp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ru||this._lastTargetPosition.distanceToSquared(this.target)>Ru?(this.dispatchEvent(Mp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Fg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Lg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ng(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sp),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ug(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Et.DOLLY;break;case bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}break;case bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Pu)}function Bg(i){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Og(i){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(i.preventDefault(),this.dispatchEvent(Pu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sp))}function zg(i){this.enabled!==!1&&this._handleKeyDown(i)}function kg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(i),this.state=Et.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(i),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Et.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Pu)}function Vg(i){switch(this._trackPointer(i),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Et.NONE}}function Gg(i){this.enabled!==!1&&i.preventDefault()}function Hg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nc=class extends gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yn;e.deleteAttribute("uv");let t=new zn({side:rn}),n=new zn,s=new Zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Yn(e,n,6),o=new Jt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ht(e,jr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ht(e,jr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ht(e,jr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ht(e,jr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ht(e,jr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ht(e,jr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function jr(i){return new za({color:0,emissive:16777215,emissiveIntensity:i})}function Iu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Qp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Qp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Qp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new _n(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Xg=new Float64Array(1),lx=new Int32Array(Xg.buffer);var fo=nn,Uc=class i extends Xs{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,a=new Va(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(v,E){if(v.nodeType!==1||(E=x(v,E),E.display==="none"))return;v.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let w=P(v),D=!1,ee=null;switch(v.nodeName){case"path":v.hasAttribute("d")&&(ee=s(v));break;case"rect":ee=l(v);break;case"polygon":ee=c(v);break;case"polyline":ee=h(v);break;case"circle":ee=u(v);break;case"ellipse":ee=d(v);break;case"line":ee=f(v);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":D=!0;break;case"use":let B=(v.getAttributeNS("http://www.w3.org/1999/xlink","href")||v.getAttribute("href")||"").substring(1),N=v.viewportElement.getElementById(B);N?n(N,E):console.warn("SVGLoader: 'use node' references non-existent node id: "+B);break;default:}if(ee){Ap.test(E.fill)&&(E.fill=E.color),Ap.test(E.stroke)&&(E.stroke=E.color),E.fill!==void 0&&E.fill!=="none"&&!E.fill.startsWith("url")&&ee.color.setStyle(E.fill,fo),T(ee,Te),ne.push(ee);let F=Object.assign({},E);F.strokeWidth=E.strokeWidth*z(Te),ee.userData={node:v,style:F,transform:Te.clone(),gradients:ie}}let te=v.childNodes;for(let F=0;F<te.length;F++){let B=te[F];D||B.nodeName!=="symbol"&&n(B,E)}w&&(oe.pop(),oe.length>0?Te.copy(oe[oe.length-1]):Te.identity())}function s(v){let E=new yi,w=new he,D=new he,ee=new he,te=!1,F=v.getAttribute("d");if(F===""||F==="none")return null;let B=F.match(/[a-df-z][^a-df-z]*/ig);for(let N=0,q=B.length;N<q;N++){let J=B[N],pe=J.charAt(0),me=J.slice(1).trim();te===!0&&(pe!=="M"&&pe!=="m"&&pe!=="Z"&&pe!=="z"&&E.moveTo(ee.x,ee.y),te=!1);let W;switch(pe){case"M":W=m(me);for(let V=0,xe=W.length;V<xe;V+=2)w.x=W[V+0],w.y=W[V+1],D.x=w.x,D.y=w.y,V===0?E.moveTo(w.x,w.y):E.lineTo(w.x,w.y),V===0&&ee.copy(w);break;case"H":W=m(me);for(let V=0,xe=W.length;V<xe;V++)w.x=W[V],D.x=w.x,D.y=w.y,E.lineTo(w.x,w.y);break;case"V":W=m(me);for(let V=0,xe=W.length;V<xe;V++)w.y=W[V],D.x=w.x,D.y=w.y,E.lineTo(w.x,w.y);break;case"L":W=m(me);for(let V=0,xe=W.length;V<xe;V+=2)w.x=W[V+0],w.y=W[V+1],D.x=w.x,D.y=w.y,E.lineTo(w.x,w.y);break;case"C":W=m(me);for(let V=0,xe=W.length;V<xe;V+=6)E.bezierCurveTo(W[V+0],W[V+1],W[V+2],W[V+3],W[V+4],W[V+5]),D.x=W[V+2],D.y=W[V+3],w.x=W[V+4],w.y=W[V+5];break;case"S":W=m(me);for(let V=0,xe=W.length;V<xe;V+=4)E.bezierCurveTo(g(w.x,D.x),g(w.y,D.y),W[V+0],W[V+1],W[V+2],W[V+3]),D.x=W[V+0],D.y=W[V+1],w.x=W[V+2],w.y=W[V+3];break;case"Q":W=m(me);for(let V=0,xe=W.length;V<xe;V+=4)E.quadraticCurveTo(W[V+0],W[V+1],W[V+2],W[V+3]),D.x=W[V+0],D.y=W[V+1],w.x=W[V+2],w.y=W[V+3];break;case"T":W=m(me);for(let V=0,xe=W.length;V<xe;V+=2){let k=g(w.x,D.x),dt=g(w.y,D.y);E.quadraticCurveTo(k,dt,W[V+0],W[V+1]),D.x=k,D.y=dt,w.x=W[V+0],w.y=W[V+1]}break;case"A":W=m(me,[3,4],7);for(let V=0,xe=W.length;V<xe;V+=7){if(W[V+5]==w.x&&W[V+6]==w.y)continue;let k=w.clone();w.x=W[V+5],w.y=W[V+6],D.x=w.x,D.y=w.y,a(E,W[V],W[V+1],W[V+2],W[V+3],W[V+4],k,w)}break;case"m":W=m(me);for(let V=0,xe=W.length;V<xe;V+=2)w.x+=W[V+0],w.y+=W[V+1],D.x=w.x,D.y=w.y,V===0?E.moveTo(w.x,w.y):E.lineTo(w.x,w.y),V===0&&ee.copy(w);break;case"h":W=m(me);for(let V=0,xe=W.length;V<xe;V++)w.x+=W[V],D.x=w.x,D.y=w.y,E.lineTo(w.x,w.y);break;case"v":W=m(me);for(let V=0,xe=W.length;V<xe;V++)w.y+=W[V],D.x=w.x,D.y=w.y,E.lineTo(w.x,w.y);break;case"l":W=m(me);for(let V=0,xe=W.length;V<xe;V+=2)w.x+=W[V+0],w.y+=W[V+1],D.x=w.x,D.y=w.y,E.lineTo(w.x,w.y);break;case"c":W=m(me);for(let V=0,xe=W.length;V<xe;V+=6)E.bezierCurveTo(w.x+W[V+0],w.y+W[V+1],w.x+W[V+2],w.y+W[V+3],w.x+W[V+4],w.y+W[V+5]),D.x=w.x+W[V+2],D.y=w.y+W[V+3],w.x+=W[V+4],w.y+=W[V+5];break;case"s":W=m(me);for(let V=0,xe=W.length;V<xe;V+=4)E.bezierCurveTo(g(w.x,D.x),g(w.y,D.y),w.x+W[V+0],w.y+W[V+1],w.x+W[V+2],w.y+W[V+3]),D.x=w.x+W[V+0],D.y=w.y+W[V+1],w.x+=W[V+2],w.y+=W[V+3];break;case"q":W=m(me);for(let V=0,xe=W.length;V<xe;V+=4)E.quadraticCurveTo(w.x+W[V+0],w.y+W[V+1],w.x+W[V+2],w.y+W[V+3]),D.x=w.x+W[V+0],D.y=w.y+W[V+1],w.x+=W[V+2],w.y+=W[V+3];break;case"t":W=m(me);for(let V=0,xe=W.length;V<xe;V+=2){let k=g(w.x,D.x),dt=g(w.y,D.y);E.quadraticCurveTo(k,dt,w.x+W[V+0],w.y+W[V+1]),D.x=k,D.y=dt,w.x=w.x+W[V+0],w.y=w.y+W[V+1]}break;case"a":W=m(me,[3,4],7);for(let V=0,xe=W.length;V<xe;V+=7){if(W[V+5]==0&&W[V+6]==0)continue;let k=w.clone();w.x+=W[V+5],w.y+=W[V+6],D.x=w.x,D.y=w.y,a(E,W[V],W[V+1],W[V+2],W[V+3],W[V+4],k,w)}break;case"Z":case"z":E.currentPath.autoClose=!0,E.currentPath.curves.length>0&&(w.copy(ee),E.currentPath.currentPoint.copy(w),te=!0);break;default:console.warn(J)}}return E}function r(v){if(!(!v.sheet||!v.sheet.cssRules||!v.sheet.cssRules.length))for(let E=0;E<v.sheet.cssRules.length;E++){let w=v.sheet.cssRules[E];if(w.type!==1)continue;let D=w.selectorText.split(/,/gm).filter(Boolean).map(te=>te.trim()),ee={};for(let te=0;te<w.style.length;te++){let F=w.style[te];ee[F]=w.style.getPropertyValue(F)}for(let te=0;te<D.length;te++)ce.set(D[te],Object.assign(ce.get(D[te])||{},ee))}}function a(v,E,w,D,ee,te,F,B){if(E==0||w==0){v.lineTo(B.x,B.y);return}D=D*Math.PI/180,E=Math.abs(E),w=Math.abs(w);let N=(F.x-B.x)/2,q=(F.y-B.y)/2,J=Math.cos(D)*N+Math.sin(D)*q,pe=-Math.sin(D)*N+Math.cos(D)*q,me=E*E,W=w*w,V=J*J,xe=pe*pe,k=V/me+xe/W;if(k>1){let Y=Math.sqrt(k);E=Y*E,w=Y*w,me=E*E,W=w*w}let dt=me*xe+W*V,ut=(me*W-dt)/dt,mt=Math.sqrt(Math.max(0,ut));ee===te&&(mt=-mt);let Ae=mt*E*pe/w,st=-mt*w*J/E,We=Math.cos(D)*Ae-Math.sin(D)*st+(F.x+B.x)/2,rt=Math.sin(D)*Ae+Math.cos(D)*st+(F.y+B.y)/2,I=o(1,0,(J-Ae)/E,(pe-st)/w),b=o((J-Ae)/E,(pe-st)/w,(-J-Ae)/E,(-pe-st)/w)%(Math.PI*2);v.currentPath.absellipse(We,rt,E,w,I,I+b,te===0,D)}function o(v,E,w,D){let ee=v*w+E*D,te=Math.sqrt(v*v+E*E)*Math.sqrt(w*w+D*D),F=Math.acos(Math.max(-1,Math.min(1,ee/te)));return v*D-E*w<0&&(F=-F),F}function l(v){let E=M(v.getAttribute("x")||0),w=M(v.getAttribute("y")||0),D=M(v.getAttribute("width")),ee=M(v.getAttribute("height")),te=Math.min(M(v.getAttribute("rx")||v.getAttribute("ry")||0),D/2),F=Math.min(M(v.getAttribute("ry")||v.getAttribute("rx")||0),ee/2);if(D<=0||ee<=0)return null;let B=1-.551915024494,N=new yi;return N.moveTo(E+te,w),N.lineTo(E+D-te,w),(te!==0||F!==0)&&N.bezierCurveTo(E+D-te*B,w,E+D,w+F*B,E+D,w+F),N.lineTo(E+D,w+ee-F),(te!==0||F!==0)&&N.bezierCurveTo(E+D,w+ee-F*B,E+D-te*B,w+ee,E+D-te,w+ee),N.lineTo(E+te,w+ee),(te!==0||F!==0)&&N.bezierCurveTo(E+te*B,w+ee,E,w+ee-F*B,E,w+ee-F),N.lineTo(E,w+F),(te!==0||F!==0)&&N.bezierCurveTo(E,w+F*B,E+te*B,w,E+te,w),N}function c(v){function E(te,F,B){let N=M(F),q=M(B);ee===0?D.moveTo(N,q):D.lineTo(N,q),ee++}let w=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,D=new yi,ee=0;return v.getAttribute("points").replace(w,E),D.currentPath.autoClose=!0,D}function h(v){function E(te,F,B){let N=M(F),q=M(B);ee===0?D.moveTo(N,q):D.lineTo(N,q),ee++}let w=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,D=new yi,ee=0;return v.getAttribute("points").replace(w,E),D.currentPath.autoClose=!1,D}function u(v){let E=M(v.getAttribute("cx")||0),w=M(v.getAttribute("cy")||0),D=M(v.getAttribute("r")||0);if(D===0)return null;let ee=new Bn;ee.absarc(E,w,D,0,Math.PI*2);let te=new yi;return te.subPaths.push(ee),te}function d(v){let E=M(v.getAttribute("cx")||0),w=M(v.getAttribute("cy")||0),D=M(v.getAttribute("rx")||0),ee=M(v.getAttribute("ry")||0);if(D===0||ee===0)return null;let te=new Bn;te.absellipse(E,w,D,ee,0,Math.PI*2);let F=new yi;return F.subPaths.push(te),F}function f(v){let E=M(v.getAttribute("x1")||0),w=M(v.getAttribute("y1")||0),D=M(v.getAttribute("x2")||0),ee=M(v.getAttribute("y2")||0),te=new yi;return te.moveTo(E,w),te.lineTo(D,ee),te.currentPath.autoClose=!1,te}function p(v){let E="http://www.w3.org/1999/xlink",w=v.querySelectorAll("linearGradient, radialGradient"),D=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ee=new Map;for(let F of w){let B=F.getAttribute("id");if(!B)continue;let N={type:F.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},q=F.getAttributeNS(E,"href")||F.getAttribute("href")||"";q.startsWith("#")&&(N.href=q.substring(1));for(let pe of D)F.hasAttribute(pe)&&(N.attrs[pe]=F.getAttribute(pe));let J=F.querySelectorAll("stop");if(J.length>0){N.stops=[];for(let pe of J){let me=pe.getAttribute("stop-color");!me&&pe.style&&(me=pe.style["stop-color"]),me||(me="#000");let W=pe.getAttribute("stop-opacity");(W===null||W==="")&&pe.style&&(W=pe.style["stop-opacity"]),W=W===null||W===""||W===void 0?1:Math.max(0,Math.min(1,parseFloat(W)));let V=pe.getAttribute("offset")||"0",xe=Math.max(0,Math.min(1,parseFloat(V)/(V.trim().endsWith("%")?100:1)));N.stops.push({offset:xe,color:me,opacity:W})}}ee.set(B,N)}function te(F,B){let N=ee.get(F);if(!N||B.has(F))return N;if(B.add(F),N.href&&ee.has(N.href)){let q=te(N.href,B);if(q){N.stops||(N.stops=q.stops);for(let J in q.attrs)J in N.attrs||(N.attrs[J]=q.attrs[J])}}return N}for(let F of ee.keys())te(F,new Set);for(let[F,B]of ee){let pe=function(me){return typeof me!="string"?0:me.endsWith("%")?parseFloat(me)/100:M(me)},N=B.attrs,q=N.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",J={type:B.type,gradientUnits:q,spreadMethod:N.spreadMethod==="reflect"||N.spreadMethod==="repeat"?N.spreadMethod:"pad",gradientTransform:null,stops:(B.stops||[]).slice().sort((me,W)=>me.offset-W.offset)};if(N.gradientTransform&&(J.gradientTransform=new tt,_(N.gradientTransform,J.gradientTransform)),B.type==="linearGradient")J.x1=N.x1!==void 0?pe(N.x1):0,J.y1=N.y1!==void 0?pe(N.y1):0,J.x2=N.x2!==void 0?pe(N.x2):q==="objectBoundingBox"?1:0,J.y2=N.y2!==void 0?pe(N.y2):0;else{let me=q==="objectBoundingBox"?.5:0,W=q==="objectBoundingBox"?.5:0;J.cx=N.cx!==void 0?pe(N.cx):me,J.cy=N.cy!==void 0?pe(N.cy):me,J.r=N.r!==void 0?pe(N.r):W,J.fx=N.fx!==void 0?pe(N.fx):J.cx,J.fy=N.fy!==void 0?pe(N.fy):J.cy}ie[F]=J}}function x(v,E){E=Object.assign({},E);let w={};if(v.hasAttribute("class")){let F=v.getAttribute("class").split(/\s/).filter(Boolean).map(B=>B.trim());for(let B=0;B<F.length;B++)w=Object.assign(w,ce.get("."+F[B]))}v.hasAttribute("id")&&(w=Object.assign(w,ce.get("#"+v.getAttribute("id"))));function D(F,B,N){N===void 0&&(N=function(J){return J}),v.hasAttribute(F)&&(E[B]=N(v.getAttribute(F))),w[F]&&(E[B]=N(w[F])),v.style&&v.style[F]!==""&&(E[B]=N(v.style[F]))}function ee(F){return Math.max(0,Math.min(1,M(F)))}function te(F){return Math.max(0,M(F))}return D("color","color"),D("fill","fill"),D("fill-opacity","fillOpacity",ee),D("fill-rule","fillRule"),D("opacity","opacity",ee),D("stroke","stroke"),D("stroke-opacity","strokeOpacity",ee),D("stroke-width","strokeWidth",te),D("stroke-linejoin","strokeLineJoin"),D("stroke-linecap","strokeLineCap"),D("stroke-miterlimit","strokeMiterLimit",te),D("visibility","visibility"),D("display","display"),E}function g(v,E){return v-(E-v)}function m(v,E,w){if(typeof v!="string")throw new TypeError("Invalid input: "+typeof v);let D={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ee=0,te=1,F=2,B=3,N=ee,q=!0,J="",pe="",me=[];function W(dt,ut,mt){let Ae=new SyntaxError('Unexpected character "'+dt+'" at index '+ut+".");throw Ae.partial=mt,Ae}function V(){J!==""&&(pe===""?me.push(Number(J)):me.push(Number(J)*Math.pow(10,Number(pe)))),J="",pe=""}let xe,k=v.length;for(let dt=0;dt<k;dt++){if(xe=v[dt],Array.isArray(E)&&E.includes(me.length%w)&&D.FLAGS.test(xe)){N=te,J=xe,V();continue}if(N===ee){if(D.WHITESPACE.test(xe))continue;if(D.DIGIT.test(xe)||D.SIGN.test(xe)){N=te,J=xe;continue}if(D.POINT.test(xe)){N=F,J=xe;continue}D.COMMA.test(xe)&&(q&&W(xe,dt,me),q=!0)}if(N===te){if(D.DIGIT.test(xe)){J+=xe;continue}if(D.POINT.test(xe)){J+=xe,N=F;continue}if(D.EXP.test(xe)){N=B;continue}D.SIGN.test(xe)&&J.length===1&&D.SIGN.test(J[0])&&W(xe,dt,me)}if(N===F){if(D.DIGIT.test(xe)){J+=xe;continue}if(D.EXP.test(xe)){N=B;continue}D.POINT.test(xe)&&J[J.length-1]==="."&&W(xe,dt,me)}if(N===B){if(D.DIGIT.test(xe)){pe+=xe;continue}if(D.SIGN.test(xe)){if(pe===""){pe+=xe;continue}pe.length===1&&D.SIGN.test(pe)&&W(xe,dt,me)}}D.WHITESPACE.test(xe)?(V(),N=ee,q=!1):D.COMMA.test(xe)?(V(),N=ee,q=!0):D.SIGN.test(xe)?(V(),N=te,J=xe):D.POINT.test(xe)?(V(),N=F,J=xe):W(xe,dt,me)}return V(),me}let S=["mm","cm","in","pt","pc","px"],C={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function M(v){let E="px";if(typeof v=="string"||v instanceof String)for(let D=0,ee=S.length;D<ee;D++){let te=S[D];if(v.endsWith(te)){E=te,v=v.substring(0,v.length-te.length);break}}let w;return E==="px"&&t.defaultUnit!=="px"?w=C.in[t.defaultUnit]/t.defaultDPI:(w=C[E][t.defaultUnit],w<0&&(w=C[E].in*t.defaultDPI)),w*parseFloat(v)}function P(v){if(!(v.hasAttribute("transform")||v.nodeName==="use"&&(v.hasAttribute("x")||v.hasAttribute("y"))))return null;let E=y(v);return oe.length>0&&E.premultiply(oe[oe.length-1]),Te.copy(E),oe.push(E),E}function y(v){let E=new tt;if(v.nodeName==="use"&&(v.hasAttribute("x")||v.hasAttribute("y"))){let w=M(v.getAttribute("x")||0),D=M(v.getAttribute("y")||0);E.makeTranslation(w,D)}return v.hasAttribute("transform")&&_(v.getAttribute("transform"),E),E}function _(v,E){let w=X,D=v.split(")");for(let ee=D.length-1;ee>=0;ee--){let te=D[ee].trim();if(te==="")continue;let F=te.indexOf("("),B=te.length;if(F>0&&F<B){let N=te.slice(ee>0&&te[0]===","?1:0,F).trim(),q=m(te.slice(F+1));switch(w.identity(),N){case"translate":if(q.length>=1){let J=q[0],pe=0;q.length>=2&&(pe=q[1]),w.makeTranslation(J,pe)}break;case"rotate":if(q.length>=1){let J=0,pe=0,me=0;J=q[0]*Math.PI/180,q.length>=3&&(pe=q[1],me=q[2]),ge.makeTranslation(-pe,-me),Se.makeRotation(J),Ie.multiplyMatrices(Se,ge),ge.makeTranslation(pe,me),w.multiplyMatrices(ge,Ie)}break;case"scale":if(q.length>=1){let J=q[0],pe=J;q.length>=2&&(pe=q[1]),w.makeScale(J,pe)}break;case"skewX":q.length===1&&w.set(1,Math.tan(q[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":q.length===1&&w.set(1,0,0,Math.tan(q[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":q.length===6&&w.set(q[0],q[2],q[4],q[1],q[3],q[5],0,0,1);break}E.premultiply(w)}}return E}function T(v,E){function w(F){fe.set(F.x,F.y,1).applyMatrix3(E),F.set(fe.x,fe.y)}function D(F){let B=F.xRadius,N=F.yRadius,q=Math.cos(F.aRotation),J=Math.sin(F.aRotation),pe=new R(B*q,B*J,0),me=new R(-N*J,N*q,0),W=pe.applyMatrix3(E),V=me.applyMatrix3(E),xe=X.set(W.x,V.x,0,W.y,V.y,0,0,0,1),k=ge.copy(xe).invert(),mt=Se.copy(k).transpose().multiply(k).elements,Ae=K(mt[0],mt[1],mt[4]),st=Math.sqrt(Ae.rt1),We=Math.sqrt(Ae.rt2);if(F.xRadius=1/st,F.yRadius=1/We,F.aRotation=Math.atan2(Ae.sn,Ae.cs),!((F.aEndAngle-F.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let I=ge.set(st,0,0,0,We,0,0,0,1),b=Se.set(Ae.cs,Ae.sn,0,-Ae.sn,Ae.cs,0,0,0,1),Y=I.multiply(b).multiply(xe),Qe=be=>{let{x:we,y:Ce}=new R(Math.cos(be),Math.sin(be),0).applyMatrix3(Y);return Math.atan2(Ce,we)};F.aStartAngle=Qe(F.aStartAngle),F.aEndAngle=Qe(F.aEndAngle),U(E)&&(F.aClockwise=!F.aClockwise)}}function ee(F){let B=H(E),N=$(E);F.xRadius*=B,F.yRadius*=N;let q=B>Number.EPSILON?Math.atan2(E.elements[1],E.elements[0]):Math.atan2(-E.elements[3],E.elements[4]);F.aRotation+=q,U(E)&&(F.aStartAngle*=-1,F.aEndAngle*=-1,F.aClockwise=!F.aClockwise)}let te=v.subPaths;for(let F=0,B=te.length;F<B;F++){let q=te[F].curves;for(let J=0;J<q.length;J++){let pe=q[J];pe.isLineCurve?(w(pe.v1),w(pe.v2)):pe.isCubicBezierCurve?(w(pe.v0),w(pe.v1),w(pe.v2),w(pe.v3)):pe.isQuadraticBezierCurve?(w(pe.v0),w(pe.v1),w(pe.v2)):pe.isEllipseCurve&&(qe.set(pe.aX,pe.aY),w(qe),pe.aX=qe.x,pe.aY=qe.y,L(E)?D(pe):ee(pe))}}}function U(v){let E=v.elements;return E[0]*E[4]-E[1]*E[3]<0}function L(v){let E=v.elements,w=E[0]*E[3]+E[1]*E[4];if(w===0)return!1;let D=H(v),ee=$(v);return Math.abs(w/(D*ee))>Number.EPSILON}function H(v){let E=v.elements;return Math.sqrt(E[0]*E[0]+E[1]*E[1])}function $(v){let E=v.elements;return Math.sqrt(E[3]*E[3]+E[4]*E[4])}function z(v){let E=v.elements,w=E[0]*E[4]-E[1]*E[3];return Math.sqrt(Math.abs(w))}function K(v,E,w){let D,ee,te,F,B,N=v+w,q=v-w,J=Math.sqrt(q*q+4*E*E);return N>0?(D=.5*(N+J),B=1/D,ee=v*B*w-E*B*E):N<0?ee=.5*(N-J):(D=.5*J,ee=-.5*J),q>0?te=q+J:te=q-J,Math.abs(te)>2*Math.abs(E)?(B=-2*E/te,F=1/Math.sqrt(1+B*B),te=B*F):Math.abs(E)===0?(te=1,F=0):(B=-.5*te/E,te=1/Math.sqrt(1+B*B),F=B*te),q>0&&(B=te,te=-F,F=B),{rt1:D,rt2:ee,cs:te,sn:F}}let ne=[],ce=new Map,ie=Object.create(null),oe=[],X=new tt,ge=new tt,Se=new tt,Ie=new tt,qe=new he,fe=new R,Te=new tt,Le=new DOMParser().parseFromString(e,"image/svg+xml");return p(Le),Le.querySelectorAll("style").forEach(r),n(Le.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:ne,gradients:ie,xml:Le.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=Tp.exec(t.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=qg(o,e)}let a=new En({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Ht,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Tp.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new En({color:new Ge().setStyle(t.stroke,fo),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Ht,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,a,o)===0)return null;let l=new Pt;return l.setAttribute("position",new at(r,3)),l.setAttribute("normal",new at(a,3)),l.setAttribute("uv",new at(o,2)),l}static pointsToStrokeWithBuffers(e,t,n,s,r,a,o,l){let c=new he,h=new he,u=new he,d=new he,f=new he,p=new he,x=new he,g=new he,m=new he,S=new he,C=new he,M=new he,P=new he,y=new he,_=new he,T=new he,U=new he;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,e=F(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<s)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new he(e[0].x+s,e[0].y)]);let H=e.length;if(H<2)return 0;let $=e[0].equals(e[H-1]),z,K=e[0],ne,ce=t.strokeWidth/2,ie=1/(H-1),oe=0,X,ge,Se,Ie,qe=!1,fe=0,Te=l*3,Le=l*2;Ze(e[0],e[1],c).multiplyScalar(ce),g.copy(e[0]).sub(c),m.copy(e[0]).add(c),S.copy(g),C.copy(m);for(let B=1;B<H;B++){z=e[B],B===H-1?$?ne=e[1]:ne=void 0:ne=e[B+1];let N=c;if(Ze(K,z,N),u.copy(N).multiplyScalar(ce),M.copy(z).sub(u),P.copy(z).add(u),X=oe+ie,ge=!1,ne!==void 0){Ze(z,ne,h),u.copy(h).multiplyScalar(ce),y.copy(z).sub(u),_.copy(z).add(u),Se=!0,u.subVectors(ne,K),N.dot(u)<0&&(Se=!1),B===1&&(qe=Se),u.subVectors(ne,z),u.normalize();let q=Math.abs(N.dot(u));if(q>Number.EPSILON){let J=ce/q;u.multiplyScalar(-J),d.subVectors(z,K),f.copy(d).setLength(J).add(u),T.copy(f).negate();let pe=f.length(),me=d.length();d.divideScalar(me),p.subVectors(ne,z);let W=p.length();if(p.divideScalar(W),-d.dot(T)<me&&p.dot(T)<W&&(ge=!0),U.copy(f).add(z),T.add(z),ge){let V=Se?m:g,xe=(U.x-V.x)*(T.y-V.y)-(U.y-V.y)*(T.x-V.x);(Se&&xe<0||!Se&&xe>0)&&T.copy(V)}switch(Ie=!1,ge?Se?(_.copy(T),P.copy(T)):(y.copy(T),M.copy(T)):w(),t.strokeLineJoin){case"bevel":D(Se,ge,X);break;case"round":ee(Se,ge),Se?E(z,M,y,X,0):E(z,_,P,X,1);break;default:let V=ce*t.strokeMiterLimit/pe;if(V<1)if(t.strokeLineJoin!=="miter-clip"){D(Se,ge,X);break}else ee(Se,ge),Se?(p.subVectors(U,M).multiplyScalar(V).add(M),x.subVectors(U,y).multiplyScalar(V).add(y),v(M,X,0),v(p,X,0),v(z,X,.5),v(z,X,.5),v(p,X,0),v(x,X,0),v(z,X,.5),v(x,X,0),v(y,X,0)):(p.subVectors(U,P).multiplyScalar(V).add(P),x.subVectors(U,_).multiplyScalar(V).add(_),v(P,X,1),v(z,X,.5),v(p,X,1),v(z,X,.5),v(x,X,1),v(p,X,1),v(z,X,.5),v(_,X,1),v(x,X,1));else ge?(Se?(v(m,oe,1),v(g,oe,0),v(U,X,0),v(m,oe,1),v(U,X,0),v(T,X,1)):(v(m,oe,1),v(g,oe,0),v(U,X,1),v(g,oe,0),v(T,X,0),v(U,X,1)),Se?y.copy(U):_.copy(U)):Se?(v(M,X,0),v(U,X,0),v(z,X,.5),v(z,X,.5),v(U,X,0),v(y,X,0)):(v(P,X,1),v(z,X,.5),v(U,X,1),v(z,X,.5),v(_,X,1),v(U,X,1)),Ie=!0;break}}else w()}else w();!$&&B===H-1&&te(e[0],S,C,Se,!0,oe),oe=X,K=z,g.copy(y),m.copy(_)}if(!$)te(z,M,P,Se,!1,X);else if(ge&&r){let B=U,N=T;qe!==Se&&(B=T,N=U),Se?(Ie||qe)&&(N.toArray(r,0),N.toArray(r,9),Ie&&B.toArray(r,3)):(Ie||!qe)&&(N.toArray(r,3),N.toArray(r,9),Ie&&B.toArray(r,0))}if(r){let B=[new he,new he,new he],N=l*3;for(let q=N;q<Te;q+=9)B[0].set(r[q],r[q+1]),B[1].set(r[q+3],r[q+4]),B[2].set(r[q+6],r[q+7]),Zn.area(B)<0&&(r[q+3]=B[0].x,r[q+4]=B[0].y)}return fe;function Ze(B,N,q){return q.subVectors(N,B),q.set(-q.y,q.x).normalize()}function v(B,N,q){r&&(r[Te]=B.x,r[Te+1]=B.y,r[Te+2]=0,a&&(a[Te]=0,a[Te+1]=0,a[Te+2]=1),Te+=3,o&&(o[Le]=N,o[Le+1]=q,Le+=2)),fe+=3}function E(B,N,q,J,pe){c.copy(N).sub(B).normalize(),h.copy(q).sub(B).normalize();let me=Math.PI,W=c.dot(h);Math.abs(W)<1&&(me=Math.abs(Math.acos(W))),me/=n,u.copy(N);for(let V=0,xe=n-1;V<xe;V++)d.copy(u).rotateAround(B,me),v(u,J,pe),v(d,J,pe),v(B,J,.5),u.copy(d);v(u,J,pe),v(q,J,pe),v(B,J,.5)}function w(){v(m,oe,1),v(g,oe,0),v(M,X,0),v(m,oe,1),v(M,X,0),v(P,X,1)}function D(B,N,q){N?B?(v(m,oe,1),v(g,oe,0),v(M,X,0),v(m,oe,1),v(M,X,0),v(T,X,1),v(M,q,0),v(y,q,0),v(T,q,.5)):(v(m,oe,1),v(g,oe,0),v(P,X,1),v(g,oe,0),v(T,X,0),v(P,X,1),v(P,q,1),v(T,q,0),v(_,q,1)):B?(v(M,q,0),v(y,q,0),v(z,q,.5)):(v(P,q,1),v(z,q,.5),v(_,q,1))}function ee(B,N){N&&(B?(v(m,oe,1),v(g,oe,0),v(M,X,0),v(m,oe,1),v(M,X,0),v(T,X,1),v(M,oe,0),v(z,X,.5),v(T,X,1),v(z,X,.5),v(y,oe,0),v(T,X,1)):(v(m,oe,1),v(g,oe,0),v(P,X,1),v(g,oe,0),v(T,X,0),v(P,X,1),v(P,oe,1),v(T,X,0),v(z,X,.5),v(z,X,.5),v(T,X,0),v(_,oe,1)))}function te(B,N,q,J,pe,me){switch(t.strokeLineCap){case"round":pe?E(B,q,N,me,.5):E(B,N,q,me,.5);break;case"square":if(pe)c.subVectors(N,B),h.set(c.y,-c.x),u.addVectors(c,h).add(B),d.subVectors(h,c).add(B),J?(u.toArray(r,3),d.toArray(r,0),d.toArray(r,9)):(u.toArray(r,3),o[7]===1?d.toArray(r,9):u.toArray(r,9),d.toArray(r,0));else{c.subVectors(q,B),h.set(c.y,-c.x),u.addVectors(c,h).add(B),d.subVectors(h,c).add(B);let W=r.length;J?(u.toArray(r,W-3),d.toArray(r,W-6),d.toArray(r,W-12)):(d.toArray(r,W-6),u.toArray(r,W-3),d.toArray(r,W-12))}break;default:break}}function F(B){let N=!1;for(let J=1,pe=B.length-1;J<pe;J++)if(B[J].distanceTo(B[J+1])<s){N=!0;break}if(!N)return B;let q=[];q.push(B[0]);for(let J=1,pe=B.length-1;J<pe;J++)B[J].distanceTo(B[J+1])>=s&&q.push(B[J]);return q.push(B[B.length-1]),q}}},Ap=/^\s*currentcolor\s*$/i,Tp=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function qg(i,e,t=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=e.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=Zg(e,n),r===null))return null;function a(u,d,f){f.set(u,d,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=t,o.height=1;let u=o.getContext("2d"),d=u.createLinearGradient(0,0,t,0);Ep(d,i.stops),u.fillStyle=d,u.fillRect(0,0,t,1);let f=new R,p=new R;a(i.x1,i.y1,f),a(i.x2,i.y2,p);let x=p.x-f.x,g=p.y-f.y,m=x*x+g*g||1e-20,S=x/m,C=g/m,M=-(S*f.x+C*f.y);l=new tt().set(S,C,M,0,0,.5,0,0,1)}else{let{cx:u,cy:d,fx:f,fy:p,r:x}=i;if(x<=0)return null;o.width=t,o.height=t;let g=o.getContext("2d"),m=u-x,S=d-x,C=2*x,M=t/C;g.setTransform(M,0,0,M,-m*M,-S*M);let P=g.createRadialGradient(f,p,0,u,d,x);Ep(P,i.stops),g.fillStyle=P,g.fillRect(m,S,C,C);let y=n?n.clone():new tt;if(s&&y.multiply(new tt().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&y.multiply(i.gradientTransform),y.determinant()===0)return null;l=new tt().set(1/C,0,-m/C,0,1/C,-S/C,0,0,1).multiply(y.invert())}let c=new _i(o);c.colorSpace=fo,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?Ar:i.spreadMethod==="repeat"?ms:si;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=xn),c}function Zg(i,e){let t=e?e.clone().invert():null,n=new he,s=new Vr;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Ep(i,e){let t=new Ge;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,fo);let r=/rgb\(([^)]+)\)/.exec(t.getStyle(fo));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Du={upm:1e3,d:{A:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322Z",594],B:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H306Q389 0 448 58Q506 117 506 200Q506 282 447 341Q441 348 433 354Q475 403 475 470Q475 547 421 601Q367 655 291 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 286H306Q342 286 367 260Q392 235 392 200Q392 164 367 138Q342 113 306 113H177ZM291 399H177V541H291Q320 541 340 520Q361 500 361 470Q361 441 340 420Q320 399 291 399Z",526],C:["M462 458Q465 454 469 450Q473 446 478 442Q482 439 488 437Q493 435 498 434Q504 433 510 433Q515 433 520 434Q526 435 531 437Q536 439 540 442Q545 446 549 450Q553 453 556 458Q559 463 562 468Q564 473 565 478Q566 484 566 490Q566 495 565 500Q564 506 562 511Q560 516 556 521Q514 584 455 619Q394 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q189 0 324 0Q394 0 455 36Q514 70 556 133Q560 138 562 143Q564 148 565 154Q566 159 566 165Q566 171 565 176Q564 182 562 187Q559 192 556 196Q553 201 549 205Q545 209 540 212Q536 215 531 218Q526 220 520 221Q515 222 510 222Q504 222 498 220Q493 219 488 217Q482 215 478 212Q473 209 469 205Q465 201 462 196Q407 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q407 541 462 458Z",552],D:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H291Q426 0 522 96Q618 192 618 328Q618 463 522 559Q426 655 291 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 113V541H291Q379 541 442 478Q504 416 504 328Q504 239 442 176Q379 113 291 113Z",625],E:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q450 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q450 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q373 278 378 279Q384 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q422 318 424 324Q425 329 425 335Q425 341 424 346Q422 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q384 390 378 391Q373 392 368 392H177V541Z",462],F:["M407 541Q412 541 418 542Q423 543 428 546Q433 548 438 551Q443 554 447 558Q451 562 454 566Q457 571 459 576Q461 581 462 586Q463 592 463 598Q463 603 462 608Q461 614 459 620Q457 625 454 630Q451 634 447 638Q443 642 438 645Q433 648 428 650Q423 652 418 654Q412 655 407 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V263H352Q358 263 364 264Q369 265 374 267Q379 269 384 272Q389 276 392 280Q396 283 400 288Q403 293 405 298Q407 303 408 308Q409 314 409 320Q409 325 408 330Q407 336 405 341Q403 346 400 351Q396 356 392 360Q389 364 384 367Q379 370 374 372Q369 374 364 375Q358 376 352 376H177V541Z",447],G:["M455 465Q458 460 462 456Q467 452 472 449Q476 446 481 444Q486 442 492 442Q497 441 503 441Q509 441 514 442Q519 443 524 446Q530 448 534 451Q539 454 542 458Q546 462 549 467Q552 472 554 477Q556 482 557 488Q558 493 558 498Q558 504 557 510Q556 515 554 520Q551 526 548 530Q460 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q189 0 324 0Q444 0 517 85Q589 168 589 304Q589 310 588 316Q587 321 585 326Q583 331 580 336Q577 340 573 344Q569 348 564 351Q559 354 554 356Q549 359 544 360Q538 361 532 361H355Q349 361 344 360Q338 359 333 356Q328 354 323 351Q318 348 314 344Q311 340 308 336Q304 331 302 326Q300 321 299 316Q298 310 298 304Q298 299 299 294Q300 288 302 282Q304 277 308 272Q311 268 314 264Q318 260 323 257Q328 254 333 252Q338 250 344 248Q349 247 355 247H471Q461 194 432 160Q392 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q401 541 455 465Z",590],H:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V278H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q448 21 452 17Q455 13 460 10Q465 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q536 21 539 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V598Q548 603 547 608Q546 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 523 645Q518 648 513 650Q508 652 502 654Q497 655 492 655Q486 655 480 654Q475 652 470 650Q465 648 460 645Q455 642 452 638Q448 634 444 630Q441 625 439 620Q437 614 436 608Q435 603 435 598V392H177Z",612],I:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57Z",239],J:["M339 598Q339 603 338 608Q337 614 334 620Q332 625 329 630Q326 634 322 638Q318 642 314 645Q309 648 304 650Q299 652 294 654Q288 655 282 655Q277 655 272 654Q266 652 260 650Q255 648 250 645Q246 642 242 638Q238 634 235 630Q232 625 230 620Q228 614 226 608Q225 603 225 598V196Q225 113 162 113Q110 113 97 157Q95 163 92 168Q90 173 86 177Q83 181 79 185Q75 189 70 192Q65 194 60 196Q54 197 48 198Q43 199 38 198Q32 198 26 196Q21 195 16 192Q12 190 8 186Q3 183 0 178Q-4 174 -7 169Q-10 164 -12 159Q-13 154 -14 148Q-15 143 -14 138Q-14 132 -12 126Q5 66 52 33Q98 0 162 0Q244 0 292 56Q339 108 339 196Z",392],K:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V242L236 303L421 25Q424 21 428 17Q432 13 436 10Q441 6 446 4Q452 2 458 1Q463 0 468 0Q474 0 480 1Q485 2 490 4Q495 6 500 10Q505 13 508 17Q512 21 516 26Q519 30 521 35Q523 40 524 46Q525 51 525 56Q525 62 524 68Q523 73 521 78Q519 84 516 88L317 386L486 558Q490 562 493 567Q496 572 498 577Q500 582 501 588Q502 593 502 598Q502 604 501 610Q500 615 498 620Q495 625 492 630Q489 635 485 638Q481 642 476 645Q471 648 466 650Q461 653 456 654Q450 655 444 655Q439 655 434 654Q428 652 423 650Q418 648 414 645Q409 642 405 638L210 438Q207 436 204 433Q201 430 198 426L177 405Z",509],L:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H399Q404 0 410 1Q415 2 420 4Q426 6 430 10Q435 13 439 17Q443 21 446 26Q449 30 451 35Q453 40 454 46Q456 51 456 56Q456 62 454 68Q453 73 451 78Q449 84 446 88Q443 93 439 97Q435 101 430 104Q426 107 420 109Q415 111 410 112Q404 113 399 113H177Z",439],M:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V419L298 248Q302 244 306 240Q310 236 314 233Q319 230 324 228Q330 226 336 225Q341 224 346 224Q352 224 358 226Q363 227 368 229Q373 231 377 235Q385 240 391 248L512 419V57Q512 51 513 46Q514 40 516 35Q519 30 522 26Q525 21 529 17Q533 13 538 10Q542 6 547 4Q552 2 558 1Q563 0 568 0Q574 0 580 1Q585 2 590 4Q596 6 600 10Q605 13 609 17Q613 21 616 26Q619 30 621 35Q623 40 624 46Q626 51 626 57V598Q626 612 620 624Q613 636 602 644Q597 647 592 650Q587 652 582 653Q576 654 570 654Q565 655 560 654Q554 653 548 651Q543 649 538 646Q534 643 530 639Q526 635 523 631L345 379L167 631Q159 642 146 648Q134 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598Z",687],N:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V412L437 25Q440 20 444 16Q448 13 452 10Q457 6 462 4Q467 2 472 1Q478 0 484 0Q490 0 496 1Q501 2 506 4Q511 7 515 10Q527 18 534 30Q541 43 541 57V598Q541 603 540 608Q538 614 536 620Q534 625 531 630Q528 634 524 638Q520 642 516 645Q511 648 506 650Q500 652 494 654Q489 655 484 655Q478 655 472 654Q467 652 462 650Q457 648 452 645Q448 642 444 638Q440 634 437 630Q434 625 432 620Q429 614 428 608Q427 603 427 598V243L168 630Q160 641 148 648Q135 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598Z",604],O:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",655],P:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V247H298Q383 247 442 307Q502 367 502 451Q502 535 442 595Q383 655 298 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 361V541H298Q336 541 362 514Q388 488 388 451Q388 414 362 388Q336 361 298 361Z",488],Q:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q409 0 476 36L521 -8Q525 -11 530 -14Q535 -17 540 -19Q545 -21 550 -22Q556 -23 562 -23Q567 -23 572 -22Q578 -21 584 -18Q589 -16 594 -13Q598 -10 602 -6Q605 -1 608 4Q611 8 613 13Q615 18 616 24Q617 29 617 35Q617 41 616 46Q614 52 612 57Q610 62 606 66Q603 71 599 75L565 107Q648 200 648 327ZM535 327Q535 245 483 185L453 214Q448 218 444 221Q439 224 434 226Q429 228 424 229Q418 230 412 230Q406 229 400 228Q395 227 390 224Q385 222 380 219Q376 216 372 212Q368 208 366 203Q363 198 361 193Q359 188 358 182Q357 177 357 172Q357 166 358 160Q359 155 362 150Q364 144 367 140Q370 135 374 132L385 121Q358 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",669],R:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V247H261L422 24Q426 19 430 15Q434 11 438 8Q443 6 448 4Q454 2 460 1Q465 0 470 0Q476 0 482 2Q487 3 492 5Q497 7 502 10Q506 14 510 18Q514 22 517 27Q520 32 522 37Q523 42 524 48Q525 53 525 58Q525 64 524 70Q522 75 520 80Q518 85 514 90L387 267Q417 282 442 307Q502 367 502 451Q502 535 442 595Q383 655 298 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 361V541H298Q336 541 362 514Q388 488 388 451Q388 414 362 388Q336 361 298 361Z",533],S:["M328 478Q331 474 334 470Q338 465 342 462Q346 458 351 455Q356 452 362 450Q367 449 372 448Q378 448 384 448Q389 449 394 450Q400 452 405 455Q410 458 414 462Q418 465 422 469Q425 473 428 478Q431 483 432 488Q434 494 434 500Q435 505 434 510Q434 516 432 522Q431 527 428 532Q398 589 346 621Q292 655 227 655Q139 655 82 603Q24 550 24 466Q24 377 95 328Q134 301 217 280Q286 261 312 243Q337 226 337 196Q337 160 311 138Q281 113 231 113Q144 113 112 181Q110 186 106 190Q103 195 99 199Q95 203 90 206Q86 209 80 210Q75 212 70 213Q64 214 58 214Q53 214 48 212Q42 211 37 208Q32 206 28 203Q23 200 19 196Q15 191 12 186Q10 182 8 176Q6 171 5 166Q4 160 4 154Q5 149 6 144Q7 138 10 133Q40 68 98 34Q155 0 231 0Q322 0 383 51Q450 106 450 196Q450 286 377 337Q335 366 245 390Q181 406 159 421Q137 436 137 466Q137 500 159 519Q183 541 227 541Q295 541 328 478Z",460],T:["M42 655Q37 655 32 654Q26 652 21 650Q16 648 11 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566Q-2 562 2 558Q6 554 11 551Q16 548 21 546Q26 543 32 542Q37 541 42 541H179V57Q179 51 180 46Q181 40 183 35Q185 30 188 26Q192 21 196 17Q200 13 204 10Q209 6 214 4Q219 2 224 1Q230 0 236 0Q241 0 246 1Q252 2 258 4Q263 6 268 10Q272 13 276 17Q280 21 283 26Q286 30 288 35Q290 40 291 46Q292 51 292 57V541H429Q435 541 440 542Q446 543 451 546Q456 548 460 551Q465 554 469 558Q473 562 476 566Q479 571 482 576Q484 581 485 586Q486 592 486 598Q486 603 485 608Q484 614 482 620Q479 625 476 630Q473 634 469 638Q465 642 460 645Q456 648 451 650Q446 652 440 654Q435 655 429 655Z",471],U:["M162 598Q162 603 161 608Q160 614 158 620Q156 625 153 630Q150 634 146 638Q142 642 137 645Q132 648 127 650Q122 652 116 654Q111 655 106 655Q100 655 94 654Q89 652 84 650Q79 648 74 645Q69 642 65 638Q61 634 58 630Q55 625 53 620Q51 614 50 608Q49 603 49 598V250Q49 146 122 73Q195 0 298 0Q402 0 476 73Q549 146 549 250V598Q549 603 548 608Q547 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 524 645Q519 648 514 650Q509 652 504 654Q498 655 492 655Q487 655 482 654Q476 652 470 650Q465 648 460 645Q456 642 452 638Q448 634 445 630Q442 625 440 620Q438 614 436 608Q435 603 435 598V250Q435 193 395 153Q355 113 298 113Q242 113 202 153Q162 193 162 250Z",595],V:["M95 618Q93 624 90 628Q87 633 84 637Q80 641 76 644Q71 647 66 650Q60 652 54 653Q49 654 44 654Q38 655 32 654Q27 653 22 651Q17 649 12 646Q7 643 3 639Q-1 635 -4 630Q-7 626 -10 621Q-12 616 -13 610Q-14 605 -14 600Q-14 594 -13 588Q-12 583 -10 577L198 36Q200 31 203 26Q206 22 210 18Q214 14 218 10Q223 7 228 5Q233 3 238 2Q244 0 250 0Q255 0 260 1Q266 2 272 4Q283 8 292 16Q300 25 304 36L513 577Q515 583 516 588Q517 594 516 600Q516 605 515 610Q514 616 512 621Q510 626 506 630Q503 635 499 639Q495 643 490 646Q486 649 480 651Q475 653 470 654Q464 655 458 654Q453 654 448 653Q442 652 437 650Q432 647 428 644Q423 641 419 637Q415 633 412 628Q409 624 407 618L251 214Z",502],W:["M101 613Q100 619 98 624Q95 629 92 634Q88 638 84 642Q79 645 74 648Q69 650 64 652Q59 654 54 654Q48 655 42 654Q37 654 32 652Q26 651 21 648Q16 646 12 642Q7 639 4 634Q0 630 -3 626Q-6 621 -8 616Q-9 610 -10 604Q-10 599 -10 594Q-9 588 -8 582L147 41Q148 36 150 31Q153 26 156 22Q160 17 164 14Q169 10 174 7Q179 4 184 2Q189 1 194 0Q200 0 206 0Q212 1 217 2Q231 6 241 16Q251 26 255 40L364 380L472 40Q474 34 476 29Q479 24 482 20Q486 16 490 12Q495 9 500 6Q505 4 510 2Q516 1 522 0Q527 0 532 0Q538 1 543 3Q557 7 567 17Q577 27 581 41L735 582Q737 588 738 594Q738 599 737 604Q736 610 734 616Q733 621 730 626Q728 630 724 634Q720 639 716 642Q712 646 707 648Q702 651 696 652Q691 654 686 654Q680 655 674 654Q669 654 664 652Q658 650 653 648Q648 645 644 642Q640 638 636 634Q633 629 630 624Q628 619 626 613L523 253L418 584Q414 597 404 607Q394 617 381 621Q376 623 370 624Q365 624 359 624Q353 623 348 622Q343 620 338 618Q333 615 328 612Q324 608 320 604Q317 599 314 594Q311 589 310 584L204 253Z",727],X:["M104 630Q101 634 97 638Q93 642 88 645Q84 648 79 650Q74 652 68 654Q63 655 58 655Q52 655 46 654Q41 652 36 650Q30 648 26 645Q21 642 17 638Q13 634 10 630Q7 625 5 620Q3 614 2 608Q0 603 0 598Q1 592 2 586Q3 581 5 576Q7 571 10 566L171 327L10 88Q7 84 5 78Q3 73 2 68Q1 62 0 56Q0 51 2 46Q3 40 5 35Q7 30 10 26Q13 21 17 17Q21 13 26 10Q30 7 36 4Q41 2 46 1Q52 0 58 0Q63 0 68 1Q74 2 79 4Q84 6 88 10Q93 13 97 16Q101 20 104 25L239 226L373 25Q377 20 381 16Q385 13 390 10Q394 6 399 4Q404 2 410 1Q415 0 420 0Q426 0 432 1Q437 2 442 4Q448 7 452 10Q457 13 461 17Q465 21 468 26Q471 30 473 35Q475 40 476 46Q477 51 477 56Q477 62 476 68Q475 73 473 78Q471 84 468 88L307 327L468 566Q471 571 473 576Q475 581 476 586Q477 592 477 598Q477 603 476 608Q475 614 473 620Q471 625 468 630Q465 634 461 638Q457 642 452 645Q448 648 442 650Q437 652 432 654Q426 655 420 655Q415 655 410 654Q404 652 399 650Q394 648 390 645Q385 642 381 638Q377 634 373 630L239 429Z",478],Y:["M89 630Q86 634 82 638Q78 642 74 645Q69 648 64 650Q59 653 54 654Q48 655 42 655Q37 655 32 654Q26 652 20 650Q15 648 10 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566L179 294V57Q179 51 180 46Q181 40 183 35Q185 30 188 26Q192 21 196 17Q200 13 204 10Q209 6 214 4Q219 2 224 1Q230 0 236 0Q241 0 246 1Q252 2 258 4Q263 6 268 10Q272 13 276 17Q280 21 283 26Q286 30 288 35Q290 40 291 46Q292 51 292 57V294L476 566Q479 571 481 576Q483 581 484 586Q486 592 486 598Q486 603 485 608Q484 614 482 620Q479 625 476 630Q473 634 469 638Q465 642 460 645Q456 648 451 650Q446 652 440 654Q435 655 430 655Q424 655 418 654Q413 653 408 650Q402 648 398 645Q393 642 389 638Q385 634 382 630L236 413Z",471],Z:["M50 655Q45 655 40 654Q34 652 28 650Q23 648 18 645Q14 642 10 638Q6 634 3 630Q0 625 -2 620Q-4 614 -6 608Q-7 603 -7 598Q-7 592 -6 586Q-4 581 -2 576Q0 571 3 566Q6 562 10 558Q14 554 18 551Q23 548 28 546Q34 543 40 542Q45 541 50 541H299L-5 88Q-8 84 -10 78Q-12 73 -13 68Q-14 62 -14 56Q-14 51 -13 46Q-12 40 -10 35Q-8 30 -5 26Q-2 21 2 17Q6 13 11 10Q25 0 42 0H414Q419 0 424 1Q430 2 435 4Q440 6 445 10Q450 13 454 17Q458 21 461 26Q464 30 466 35Q468 40 469 46Q470 51 470 56Q470 62 469 68Q468 73 466 78Q464 84 461 88Q458 93 454 97Q450 101 445 104Q440 107 435 109Q430 111 424 112Q419 113 414 113H149L453 566Q463 581 463 598Q463 603 462 608Q460 614 458 620Q456 625 453 630Q450 634 446 638Q442 642 438 645Q433 648 428 650Q422 652 416 654Q411 655 406 655Z",456],a:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",553],b:["M553 250Q553 354 480 427Q406 500 303 500Q226 500 166 460V706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q163 38 164 41Q225 0 303 0Q406 0 480 73Q553 146 553 250ZM399 347Q439 307 439 250Q439 193 399 153Q359 113 302 113Q246 113 206 153Q166 193 166 250Q166 307 206 347Q246 387 302 387Q359 387 399 347Z",554],c:["M357 338Q360 333 364 330Q369 326 374 324Q379 321 384 320Q390 318 396 318Q401 317 406 318Q412 318 418 320Q423 321 428 324Q432 326 436 330Q441 333 444 338Q448 342 450 347Q453 352 455 357Q457 362 458 368Q458 374 458 380Q457 385 456 390Q454 395 451 400Q448 405 445 410Q410 452 361 476Q310 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q310 0 361 24Q410 48 445 90Q448 95 451 100Q454 105 456 110Q457 115 458 120Q458 126 458 132Q457 138 455 143Q453 148 450 153Q448 158 444 162Q441 167 436 170Q432 174 428 176Q423 179 418 180Q412 182 406 182Q401 183 396 182Q390 182 384 180Q379 179 374 176Q369 174 364 170Q360 167 357 162Q317 113 254 113Q196 113 156 152Q117 192 117 250Q117 308 156 348Q196 387 254 387Q317 387 357 338Z",458],d:["M503 706Q503 712 502 718Q501 723 499 728Q497 733 494 738Q491 742 487 746Q483 750 478 753Q473 756 468 758Q463 761 458 762Q452 763 446 763Q441 763 436 762Q430 761 425 758Q420 756 415 753Q410 750 406 746Q403 742 400 738Q396 733 394 728Q392 723 391 718Q390 712 390 706V460Q330 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",554],e:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],f:["M271 641Q276 639 282 638Q288 638 294 638Q299 638 304 640Q309 641 314 644Q319 646 324 650Q328 653 332 658Q336 662 338 666Q341 671 343 676Q345 682 346 688Q346 693 346 698Q345 704 344 710Q342 715 340 720Q337 725 334 730Q330 734 326 738Q322 741 317 744Q312 747 307 748Q263 763 231 763Q161 763 121 714Q85 670 85 598V500H57Q52 500 46 499Q41 498 36 496Q30 494 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 444Q0 438 2 432Q3 427 5 422Q7 416 10 412Q13 407 17 403Q21 399 26 396Q30 393 36 391Q41 389 46 388Q52 387 57 387H85V57Q85 51 86 46Q88 40 90 35Q92 30 95 26Q98 21 102 17Q106 13 110 10Q115 6 120 4Q126 2 132 1Q137 0 142 0Q148 0 154 1Q159 2 164 4Q169 6 174 10Q178 13 182 17Q186 21 189 26Q192 30 194 35Q197 40 198 46Q199 51 199 57V387H250Q256 387 262 388Q267 389 272 391Q277 393 282 396Q287 399 290 403Q294 407 298 412Q301 416 303 422Q305 427 306 432Q307 438 307 444Q307 449 306 454Q305 460 303 465Q301 470 298 474Q294 479 290 483Q287 487 282 490Q277 494 272 496Q267 498 262 499Q256 500 250 500H199V598Q199 630 209 642Q215 649 231 649Q245 649 271 641Z",306],g:["M506 443Q506 449 505 454Q504 460 502 465Q500 470 497 474Q494 479 490 483Q486 487 482 490Q477 494 472 496Q466 498 460 499Q455 500 450 500Q444 500 438 499Q433 498 428 496Q423 494 418 490Q414 487 410 483Q406 479 402 474Q399 470 397 465Q396 462 395 459Q334 500 256 500Q153 500 80 427Q6 354 6 250Q6 146 80 73Q153 0 256 0Q332 0 391 39Q385 -4 358 -31Q322 -64 256 -64Q177 -64 141 -11Q137 -7 133 -3Q129 1 124 4Q120 7 115 9Q110 11 104 12Q99 13 94 13Q88 13 82 12Q77 10 72 8Q66 6 62 3Q57 0 53 -4Q49 -8 46 -13Q43 -18 41 -23Q39 -28 38 -34Q37 -39 37 -44Q37 -50 38 -56Q40 -61 42 -66Q44 -71 47 -76Q82 -126 138 -153Q191 -178 256 -178Q367 -178 435 -113Q506 -46 506 64V250ZM353 347Q393 307 393 250Q393 193 353 153Q313 113 256 113Q200 113 160 153Q120 193 120 250Q120 307 160 347Q200 387 256 387Q313 387 353 347Z",557],h:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57V281Q166 387 272 387Q370 387 370 281V57Q370 51 371 46Q372 40 374 35Q376 30 379 26Q382 21 386 17Q390 13 395 10Q400 6 405 4Q410 2 416 1Q421 0 426 0Q432 0 438 1Q443 2 448 4Q453 6 458 10Q463 13 466 17Q470 21 474 26Q477 30 479 35Q481 40 482 46Q483 51 483 57V281Q483 380 428 438Q371 500 272 500Q212 500 166 478Z",519],i:["M165 443Q165 449 164 454Q163 460 161 465Q159 470 156 474Q153 479 149 483Q145 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q103 500 98 499Q92 498 87 496Q82 494 77 490Q72 487 68 483Q65 479 62 474Q58 470 56 465Q54 460 53 454Q52 449 52 443V57Q52 51 53 46Q54 40 56 35Q58 30 62 26Q65 21 68 17Q72 13 77 10Q82 6 87 4Q92 2 98 1Q103 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q145 13 149 17Q153 21 156 26Q159 30 161 35Q163 40 164 46Q165 51 165 57ZM174 594Q174 621 155 640Q136 660 109 660Q81 660 62 640Q43 621 43 594Q43 567 62 548Q81 528 109 528Q136 528 155 548Q174 567 174 594Z",216],j:["M165 443Q165 449 164 454Q163 460 161 465Q159 470 156 474Q153 479 149 483Q145 487 140 490Q136 494 130 496Q125 498 120 499Q114 500 108 500Q103 500 98 499Q92 498 87 496Q82 494 78 490Q73 487 69 483Q65 479 62 474Q58 470 56 465Q54 460 53 454Q52 449 52 443V3Q52 -31 40 -43Q30 -52 7 -49Q2 -49 -4 -50Q-10 -50 -15 -52Q-20 -53 -25 -56Q-30 -58 -34 -62Q-39 -65 -42 -69Q-46 -73 -49 -78Q-52 -83 -54 -88Q-55 -93 -56 -99Q-57 -105 -56 -110Q-56 -116 -54 -121Q-53 -126 -50 -131Q-48 -136 -44 -140Q-41 -145 -36 -148Q-32 -152 -27 -155Q-22 -158 -17 -160Q-12 -161 -6 -162Q71 -171 119 -124Q165 -79 165 3ZM174 594Q174 621 155 640Q136 660 109 660Q81 660 62 640Q43 621 43 594Q43 567 62 548Q81 528 109 528Q136 528 155 548Q174 567 174 594Z",219],k:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57V191L190 213L318 25Q321 20 325 16Q329 12 334 9Q338 6 343 4Q348 2 354 1Q359 0 365 0Q371 0 376 1Q381 2 386 4Q392 7 396 10Q401 13 405 17Q409 21 412 26Q415 30 417 36Q419 41 420 46Q421 51 421 57Q421 63 420 68Q419 74 417 79Q415 84 412 89L273 293L388 402Q392 406 396 410Q399 415 401 420Q403 425 404 430Q406 436 406 442Q406 447 405 452Q404 458 402 464Q400 469 397 474Q394 478 390 482Q386 486 382 490Q377 493 372 495Q367 497 362 498Q356 500 350 500Q345 500 340 499Q334 498 329 496Q324 494 319 491Q314 488 310 484L166 347Z",420],l:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57Z",217],m:["M51 281V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V281Q165 387 247 387Q326 387 326 289V57Q326 51 327 46Q328 40 330 35Q332 30 335 26Q338 21 342 17Q346 13 351 10Q356 6 361 4Q366 2 372 1Q377 0 382 0Q388 0 394 1Q399 2 404 4Q409 6 414 10Q419 13 423 17Q427 21 430 26Q433 30 435 35Q437 40 438 46Q439 51 439 57V281Q439 387 522 387Q600 387 600 289V57Q600 51 601 46Q602 40 604 35Q607 30 610 26Q613 21 617 17Q621 13 626 10Q630 6 635 4Q640 2 646 1Q651 0 657 0Q663 0 668 1Q674 2 679 4Q684 6 688 10Q693 13 697 17Q701 21 704 26Q707 30 710 35Q712 40 713 46Q714 51 714 57V289Q714 383 664 440Q611 500 522 500Q438 500 385 445Q333 500 247 500Q194 500 153 478Q151 481 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",750],n:["M51 281V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V281Q165 387 270 387Q368 387 368 281V57Q368 51 369 46Q370 40 372 35Q375 30 378 26Q381 21 385 17Q389 13 394 10Q398 6 403 4Q408 2 414 1Q419 0 425 0Q431 0 436 1Q442 2 447 4Q452 6 456 10Q461 13 465 17Q469 21 472 26Q475 30 478 35Q480 40 481 46Q482 51 482 57V281Q482 380 427 438Q370 500 270 500Q205 500 156 473Q156 474 155 475Q152 479 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",518],o:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",505],p:["M553 250Q553 354 480 427Q406 500 303 500Q225 500 164 459Q163 462 162 465Q160 470 157 474Q154 479 150 483Q146 487 141 490Q136 494 131 496Q126 498 120 499Q115 500 110 500Q104 500 98 499Q93 498 88 496Q83 494 78 490Q73 487 69 483Q65 479 62 474Q59 470 57 465Q55 460 54 454Q53 449 53 443V-121Q53 -127 54 -132Q55 -138 57 -143Q59 -148 62 -152Q65 -157 69 -161Q73 -165 78 -168Q83 -171 88 -174Q93 -176 98 -177Q104 -178 110 -178Q115 -178 120 -177Q126 -176 131 -174Q136 -171 141 -168Q146 -165 150 -161Q154 -157 157 -152Q160 -148 162 -143Q164 -138 165 -132Q166 -127 166 -121V40Q226 0 303 0Q406 0 480 73Q553 146 553 250ZM399 347Q439 307 439 250Q439 193 399 153Q359 113 302 113Q246 113 206 153Q166 193 166 250Q166 307 206 347Q246 387 302 387Q359 387 399 347Z",554],q:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q330 0 390 40V-121Q390 -127 391 -132Q392 -138 394 -143Q396 -148 400 -152Q403 -157 406 -161Q410 -165 415 -168Q420 -171 425 -174Q430 -176 436 -177Q441 -178 446 -178Q452 -178 458 -177Q463 -176 468 -174Q473 -171 478 -168Q483 -165 487 -161Q491 -157 494 -152Q497 -148 499 -143Q501 -138 502 -132Q503 -127 503 -121ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",554],r:["M51 250V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V250Q165 315 198 352Q230 387 286 387Q291 387 296 388Q302 389 308 391Q313 393 318 396Q322 399 326 403Q330 407 333 412Q336 416 338 422Q340 427 342 432Q343 438 343 444Q343 449 342 454Q340 460 338 465Q336 470 333 474Q330 479 326 483Q322 487 318 490Q313 494 308 496Q302 498 296 499Q291 500 286 500Q213 500 160 466Q158 471 155 475Q152 479 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",343],s:["M269 348Q271 343 274 339Q278 335 282 331Q287 327 292 324Q296 322 302 320Q307 318 312 318Q318 317 324 318Q329 318 334 319Q340 320 345 322Q350 325 354 328Q359 332 362 336Q366 341 369 346Q372 350 374 356Q375 361 376 366Q377 372 376 378Q376 383 374 388Q373 394 370 399Q346 449 300 475Q256 500 200 500Q123 500 73 459Q19 415 19 347Q19 274 81 233Q116 211 188 195Q244 183 263 171Q275 164 275 153Q275 139 261 129Q240 113 200 113Q136 113 115 156Q113 161 110 165Q106 169 102 173Q97 177 92 180Q88 182 82 184Q77 186 72 186Q66 187 60 186Q55 186 50 184Q44 183 39 180Q34 178 30 175Q25 172 22 168Q18 163 16 158Q13 153 11 148Q9 143 8 138Q8 132 8 126Q8 121 10 116Q11 110 14 105Q39 54 89 26Q137 0 200 0Q277 0 328 37Q388 81 388 153Q388 227 323 267Q286 290 212 305Q161 317 143 328Q133 335 133 347Q133 361 145 371Q164 387 200 387Q250 387 269 348Z",398],t:["M199 598Q199 603 198 608Q197 614 194 620Q192 625 189 630Q186 634 182 638Q178 642 174 645Q169 648 164 650Q159 652 154 654Q148 655 142 655Q137 655 132 654Q126 652 120 650Q115 648 110 645Q106 642 102 638Q98 634 95 630Q92 625 90 620Q88 614 86 608Q85 603 85 598V500H57Q52 500 46 499Q41 498 36 496Q30 494 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 444Q0 438 2 432Q3 427 5 422Q7 416 10 412Q13 407 17 403Q21 399 26 396Q30 393 36 391Q41 389 46 388Q52 387 57 387H85V188Q85 104 126 54Q171 0 250 0Q273 0 311 9Q316 11 321 14Q326 16 330 19Q335 22 339 26Q343 30 346 35Q348 40 350 46Q352 51 353 56Q354 62 354 68Q353 73 352 78Q350 84 348 89Q346 94 342 98Q339 103 335 106Q331 110 326 113Q321 116 316 118Q311 120 306 120Q300 121 294 121Q288 121 283 119Q259 113 250 113Q225 113 214 127Q199 145 199 188V387H266Q271 387 276 388Q282 389 288 391Q293 393 298 396Q302 399 306 403Q310 407 313 412Q316 416 318 422Q320 427 322 432Q323 438 323 444Q323 449 322 454Q320 460 318 465Q316 470 313 474Q310 479 306 483Q302 487 298 490Q293 494 288 496Q282 498 276 499Q271 500 266 500H199Z",352],u:["M467 443Q467 449 466 454Q465 460 462 465Q460 470 457 474Q454 479 450 483Q446 487 442 490Q437 494 432 496Q427 498 422 499Q416 500 410 500Q404 500 399 499Q394 498 388 496Q383 494 378 490Q374 487 370 483Q366 479 363 474Q360 470 358 465Q356 460 354 454Q353 449 353 443V219Q353 113 248 113Q150 113 150 219V443Q150 449 149 454Q148 460 146 465Q143 470 140 474Q137 479 133 483Q129 487 124 490Q120 494 115 496Q110 498 104 499Q99 500 93 500Q87 500 82 499Q77 498 72 496Q66 494 62 490Q57 487 53 483Q49 479 46 474Q43 470 41 465Q39 460 38 454Q36 449 36 443V219Q36 120 91 62Q148 0 248 0Q313 0 362 27Q362 26 363 25Q366 21 370 17Q374 13 378 10Q383 6 388 4Q394 2 399 1Q404 0 410 0Q416 0 422 1Q427 2 432 4Q437 6 442 10Q446 13 450 17Q454 21 457 26Q460 30 462 35Q465 40 466 46Q467 51 467 57Z",518],v:["M109 465Q107 470 104 475Q101 480 97 484Q93 488 88 491Q84 494 78 496Q73 498 68 499Q62 500 56 500Q51 500 46 499Q40 498 35 496Q30 493 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 443Q0 437 2 432Q3 426 5 421L167 35Q169 30 172 25Q176 20 180 16Q184 12 188 9Q193 6 198 4Q203 2 208 1Q214 0 220 0Q225 0 230 1Q236 2 241 4Q263 13 272 35L434 421Q436 426 438 432Q439 437 439 443Q439 449 438 454Q436 460 434 465Q432 470 429 474Q426 479 422 483Q418 487 414 490Q409 493 404 496Q399 498 394 499Q388 500 382 500Q377 500 372 499Q366 498 360 496Q355 494 350 491Q346 488 342 484Q338 480 335 475Q332 470 330 465L219 203Z",437],w:["M111 462Q109 467 106 472Q103 476 100 480Q96 485 92 488Q87 492 82 494Q77 497 72 498Q66 500 60 500Q55 500 50 500Q44 499 39 497Q34 495 29 492Q24 490 20 486Q16 482 12 478Q9 473 6 468Q4 463 2 458Q1 453 0 447Q0 441 1 436Q2 430 3 425L135 38Q137 33 140 28Q142 24 146 20Q150 15 154 12Q158 8 164 6Q169 3 174 2Q179 0 184 0Q190 0 196 0Q202 1 207 3Q219 7 228 16Q237 25 242 37L320 249L398 37Q400 32 403 27Q406 22 410 18Q414 14 418 11Q423 8 428 6Q433 3 438 2Q444 0 450 0Q455 0 460 1Q466 2 471 4Q483 8 492 17Q501 26 505 38L637 425Q638 430 639 436Q640 441 640 447Q639 453 638 458Q636 463 634 468Q631 473 628 478Q624 482 620 486Q616 490 611 492Q606 495 601 497Q596 499 590 500Q585 500 580 500Q574 500 568 498Q563 497 558 494Q553 492 548 488Q544 485 540 480Q537 476 534 472Q531 467 529 462L449 226L373 432Q369 444 360 452Q351 461 340 466Q334 467 328 468Q323 469 318 469Q312 469 306 468Q301 466 296 464Q291 462 286 458Q282 455 278 451Q275 447 272 442Q269 437 267 432L191 226Z",638],x:["M108 477Q105 482 101 486Q97 489 92 492Q87 495 82 497Q77 499 71 500Q65 500 60 500Q54 500 48 498Q43 497 38 494Q33 492 28 489Q24 486 20 482Q17 477 14 472Q11 468 9 462Q7 457 6 452Q6 446 6 440Q6 435 8 430Q9 424 12 419Q14 414 17 410L135 250L17 90Q14 86 12 81Q9 76 8 70Q6 65 6 60Q6 54 6 48Q7 43 9 38Q11 32 14 28Q17 23 20 18Q24 14 28 11Q33 8 38 6Q43 3 48 2Q54 0 60 0Q65 0 71 0Q77 1 82 3Q87 5 92 8Q97 11 101 14Q105 18 108 23L206 155L303 23Q306 18 310 14Q315 11 320 8Q324 5 330 3Q335 1 340 0Q346 0 352 0Q357 0 362 2Q368 3 373 6Q378 8 382 11Q387 14 390 18Q394 23 397 28Q400 32 402 38Q404 43 405 48Q406 54 406 60Q405 65 404 70Q402 76 400 81Q398 86 394 90L276 250L394 410Q398 414 400 419Q402 424 404 430Q405 435 406 440Q406 446 405 452Q404 457 402 462Q400 468 397 472Q394 477 390 482Q387 486 382 489Q378 492 373 494Q368 497 362 498Q357 500 352 500Q346 500 340 500Q335 499 330 497Q324 495 320 492Q315 489 310 486Q306 482 303 477L206 345Z",410],y:["M109 466Q107 471 104 476Q100 480 96 484Q92 488 88 491Q83 494 78 496Q73 498 68 499Q62 500 56 500Q50 500 44 498Q39 497 34 495Q29 493 24 490Q20 487 16 483Q12 479 9 474Q6 469 4 464Q2 459 1 454Q0 448 0 442Q1 437 2 432Q3 426 5 420L166 55L144 0Q130 -35 117 -46Q106 -54 84 -53Q78 -53 72 -54Q67 -54 62 -56Q57 -58 52 -60Q47 -63 43 -67Q39 -71 36 -76Q32 -80 30 -85Q27 -90 26 -95Q24 -100 24 -106Q23 -112 24 -118Q25 -123 26 -128Q28 -133 31 -138Q34 -143 38 -147Q41 -151 46 -154Q50 -158 55 -160Q60 -163 66 -164Q71 -166 77 -166Q199 -174 249 -42L435 422Q437 427 438 432Q439 438 438 444Q438 450 437 455Q436 460 434 466Q432 471 428 476Q425 480 421 484Q417 488 412 491Q408 494 403 496Q398 498 392 499Q387 500 382 500Q376 500 370 499Q365 498 360 496Q354 493 350 490Q345 487 341 483Q337 479 334 474Q331 470 329 464L225 203Z",437],z:["M65 500Q59 500 54 499Q48 498 43 496Q38 494 34 490Q29 487 25 483Q21 479 18 474Q15 470 12 465Q10 460 9 454Q8 449 8 444Q8 438 9 432Q10 427 12 422Q15 416 18 412Q21 407 25 403Q29 399 34 396Q38 393 43 391Q48 389 54 388Q59 387 65 387H225L11 90Q8 85 6 80Q3 75 2 70Q1 64 0 58Q0 53 1 48Q2 42 4 37Q6 32 9 27Q12 22 16 18Q19 14 24 11Q39 0 57 0H343Q349 0 354 1Q360 2 365 4Q370 6 374 10Q379 13 383 17Q387 21 390 26Q393 30 396 35Q398 40 399 46Q400 51 400 56Q400 62 399 68Q398 73 396 78Q393 84 390 88Q387 93 383 97Q379 101 374 104Q370 107 365 109Q360 111 354 112Q349 113 343 113H168L381 410Q392 425 392 443Q392 449 391 454Q390 460 388 465Q386 470 383 474Q380 479 376 483Q372 487 367 490Q362 494 357 496Q352 498 346 499Q341 500 335 500Z",398],"0":["M483 327Q483 456 423 549Q392 597 351 624Q305 655 252 655Q200 655 153 624Q112 597 81 549Q21 456 21 328Q21 199 81 105Q112 58 153 31Q200 0 252 0Q305 0 351 31Q392 58 423 105Q483 199 483 327ZM369 327Q369 232 327 167Q293 113 252 113Q211 113 177 167Q135 232 135 328Q135 423 177 488Q211 541 252 541Q293 541 327 488Q369 423 369 327Z",503],"1":["M10 551Q5 548 1 544Q-3 540 -6 536Q-9 531 -11 526Q-13 520 -14 514Q-14 509 -14 504Q-14 498 -13 492Q-12 487 -10 482Q-7 477 -4 472Q-1 468 3 464Q7 460 12 457Q17 454 22 452Q27 450 32 449Q38 448 44 448Q49 449 54 450Q60 451 66 454Q71 456 75 459L117 488V57Q117 51 118 46Q119 40 122 35Q124 30 127 26Q130 21 134 17Q138 13 142 10Q147 6 152 4Q157 2 162 1Q168 0 174 0Q179 0 184 1Q190 2 196 4Q201 6 206 10Q210 13 214 17Q218 21 221 26Q224 30 226 35Q228 40 230 46Q231 51 231 57V598Q231 616 220 631Q217 635 213 639Q209 643 204 646Q199 649 194 651Q189 653 184 654Q178 655 172 654Q167 654 162 653Q156 652 151 650Q146 647 141 644Z",294],"2":["M-6 477Q-7 472 -7 466Q-7 460 -6 454Q-5 449 -2 444Q0 439 3 434Q6 430 10 426Q14 422 18 419Q23 416 28 414Q33 412 38 411Q44 410 50 410Q56 410 62 411Q67 412 72 414Q77 416 82 420Q86 423 90 427Q94 431 97 436Q100 440 102 445Q104 450 105 456Q122 541 204 541Q251 541 277 517Q302 493 302 451Q302 418 284 386Q267 358 225 313L9 97Q5 93 2 88Q-1 84 -3 78Q-5 73 -6 68Q-7 62 -7 56Q-7 51 -6 46Q-5 40 -3 35Q-1 30 2 26Q5 21 9 17Q26 0 50 0H374Q380 0 386 1Q391 2 396 4Q401 6 406 10Q410 13 414 17Q418 21 422 26Q425 30 427 35Q429 40 430 46Q431 51 431 56Q431 62 430 68Q429 73 427 78Q425 84 422 88Q418 93 414 97Q410 101 406 104Q401 107 396 109Q391 111 386 112Q380 113 374 113H187L306 233Q307 234 307 234Q359 290 382 329Q416 388 416 451Q416 542 355 599Q296 655 204 655Q120 655 64 605Q9 558 -6 477Z",434],"3":["M7 538Q5 533 4 528Q2 522 2 516Q1 511 2 506Q2 500 4 495Q6 490 8 485Q11 480 15 476Q19 471 24 468Q28 465 33 462Q38 460 43 458Q48 457 54 456Q59 456 65 456Q71 457 76 459Q81 461 86 464Q91 466 95 470Q99 474 102 478Q106 482 109 487Q135 541 205 541Q247 541 271 521Q291 503 291 474Q291 407 205 407Q199 407 194 406Q188 405 183 403Q178 401 174 398Q169 395 165 391Q161 387 158 382Q155 377 152 372Q150 367 149 362Q148 356 148 350Q148 345 149 340Q150 334 152 329Q155 324 158 319Q161 314 165 310Q169 306 174 303Q178 300 183 298Q188 296 194 295Q199 294 205 294Q259 294 288 268Q314 246 314 207Q314 164 287 140Q257 113 205 113Q122 113 95 179Q93 184 90 188Q87 193 83 197Q79 201 74 204Q69 207 64 210Q59 212 54 213Q48 214 42 214Q37 214 32 213Q26 212 21 210Q16 208 11 204Q6 201 2 197Q-2 193 -5 188Q-8 184 -10 179Q-12 174 -13 168Q-14 163 -14 158Q-14 152 -13 146Q-12 141 -10 136Q17 70 75 34Q130 0 205 0Q300 0 362 55Q428 113 428 207Q428 297 363 354Q362 355 361 355Q405 403 405 474Q405 555 345 606Q290 655 205 655Q138 655 87 625Q35 594 7 538Z",452],"4":["M233 57Q233 51 234 46Q235 40 238 35Q240 30 243 26Q246 21 250 17Q254 13 258 10Q263 6 268 4Q273 2 278 1Q284 0 290 0Q295 0 300 1Q306 2 312 4Q317 6 322 10Q326 13 330 17Q334 21 337 26Q340 30 342 35Q344 40 346 46Q347 51 347 57V155H398Q404 155 410 156Q415 157 420 159Q425 161 430 164Q434 167 438 171Q442 175 445 180Q448 184 450 190Q453 195 454 200Q455 206 455 212Q455 217 454 222Q453 228 450 233Q448 238 445 243Q442 248 438 252Q434 255 430 258Q425 262 420 264Q415 266 410 267Q404 268 398 268H347V598Q347 603 346 608Q344 614 342 620Q340 625 337 630Q334 634 330 638Q326 642 322 645Q317 648 312 650Q306 652 300 654Q295 655 290 655Q275 655 262 648Q250 641 242 628L-5 242Q-8 237 -10 232Q-12 227 -13 222Q-14 216 -14 210Q-14 205 -13 200Q-12 194 -10 188Q-7 183 -4 178Q-1 174 3 170Q7 167 12 164Q26 155 42 155H233ZM233 268H146L233 404Z",438],"5":["M365 541Q370 541 376 542Q381 543 386 546Q391 548 396 551Q401 554 405 558Q409 562 412 566Q415 571 417 576Q419 581 420 586Q421 592 421 598Q421 603 420 608Q419 614 417 620Q415 625 412 630Q409 634 405 638Q401 642 396 645Q391 648 386 650Q381 652 376 654Q370 655 365 655H117Q107 655 97 651Q87 647 79 640Q71 633 66 624Q62 614 61 603L37 364Q37 358 38 352Q38 347 40 342Q41 336 44 331Q47 326 50 322Q54 318 58 314Q62 311 67 308Q72 306 78 304Q83 302 88 302Q100 301 112 304Q123 308 132 316Q168 348 225 348Q277 348 308 317Q339 286 339 235Q339 178 306 145Q274 113 221 113Q145 113 112 170Q109 175 106 179Q102 183 98 186Q93 190 88 192Q83 195 78 196Q73 198 67 198Q61 199 56 198Q50 197 45 196Q40 194 35 191Q30 188 26 184Q22 181 18 176Q15 172 12 167Q10 162 8 156Q7 151 6 146Q6 140 6 134Q7 129 9 124Q11 118 14 114Q45 59 99 29Q153 0 221 0Q321 0 386 65Q452 131 452 235Q452 333 388 397Q324 461 225 461Q191 461 160 454L169 541Z",463],"6":["M470 231Q470 326 402 394Q335 461 240 461Q224 461 210 460Q262 516 341 545Q346 547 350 550Q355 552 360 556Q364 560 367 564Q370 569 372 574Q375 579 376 584Q377 590 378 596Q378 601 377 606Q376 612 374 618Q372 623 369 628Q366 632 362 636Q359 640 354 644Q350 647 345 650Q340 652 334 653Q329 654 324 654Q318 655 312 654Q307 653 301 651Q171 603 93 496Q9 381 9 231Q9 135 76 68Q144 0 240 0Q335 0 402 68Q470 135 470 231ZM357 231Q357 182 322 148Q288 113 240 113Q191 113 157 148Q123 182 123 231Q123 279 157 314Q191 348 240 348Q288 348 322 314Q357 279 357 231Z",466],"7":["M42 655Q37 655 32 654Q26 652 21 650Q16 648 11 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566Q-2 562 2 558Q6 554 11 551Q16 548 21 546Q26 543 32 542Q37 541 42 541H283L98 78Q96 73 95 68Q94 62 94 56Q94 50 95 45Q96 40 98 34Q101 29 104 24Q107 20 111 16Q115 12 120 9Q124 6 130 4Q135 2 140 1Q146 0 152 0Q157 0 162 1Q168 2 173 4Q178 7 182 10Q187 13 191 17Q195 21 198 26Q201 30 203 36L420 577Q424 587 424 598Q424 603 423 608Q422 614 420 620Q417 625 414 630Q411 634 407 638Q403 642 398 645Q394 648 389 650Q384 652 378 654Q373 655 367 655Z",410],"8":["M430 466Q430 544 374 600Q319 655 242 655Q164 655 108 600Q53 544 53 466Q53 400 94 350Q90 347 87 344Q18 285 18 200Q18 114 87 56Q152 0 242 0Q331 0 396 56Q464 114 464 200Q464 285 396 344Q393 347 389 350Q430 400 430 466ZM351 200Q351 167 322 142Q289 113 242 113Q194 113 161 142Q132 167 132 200Q132 233 161 258Q180 275 205 281Q223 278 242 278Q260 278 277 281Q302 275 322 258Q351 233 351 200ZM316 466Q316 436 294 414Q284 403 272 398Q257 399 242 399Q226 399 211 398Q199 403 189 414Q167 436 167 466Q167 497 188 519Q210 541 241 541Q272 541 294 519Q316 497 316 466Z",481],"9":["M458 424Q458 519 390 587Q323 655 228 655Q132 655 64 587Q-3 519 -3 424Q-3 328 64 260Q132 193 227 193Q243 193 257 195Q205 139 127 110Q121 108 116 105Q112 102 108 98Q104 95 100 90Q97 86 94 80Q92 75 91 70Q90 65 90 59Q89 53 90 48Q91 42 93 37Q95 32 98 27Q101 22 104 18Q108 14 112 11Q117 8 122 6Q127 3 132 2Q138 0 144 0Q149 0 154 1Q160 2 166 3Q296 52 375 159Q458 273 458 424ZM345 424Q344 375 310 341Q276 307 228 307Q179 307 144 341Q110 375 110 424Q110 473 144 507Q179 541 228 541Q276 541 310 507Q345 473 345 424Z",466],\u00C1:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q292 655 286 654Q291 656 295 659Q299 662 303 666L388 751Q392 755 396 760Q399 764 401 770Q403 775 404 780Q405 786 405 792Q405 797 404 802Q403 808 401 813Q399 818 396 822Q392 827 388 831Q384 835 380 838Q375 841 370 844Q365 846 360 847Q354 848 348 848Q343 848 338 847Q332 846 326 844Q321 841 316 838Q312 835 308 831L223 746Q219 742 216 738Q213 733 211 728Q209 723 208 718Q207 712 207 706Q207 701 208 696Q209 690 211 684Q213 679 216 674Q219 670 223 666Q227 662 232 659Q236 656 242 654Q247 652 252 651Q177 637 121 578Q48 503 48 397ZM435 322H162V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397Z",594],\u00C2:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322ZM175 748Q171 744 168 740Q164 735 162 730Q159 725 158 720Q157 714 156 708Q156 703 157 698Q158 692 160 687Q162 682 164 677Q167 672 171 668Q175 664 180 660Q184 657 189 654Q194 652 200 651Q205 650 210 650Q216 649 222 650Q227 651 232 653Q237 655 242 658Q247 660 251 664L298 707L345 664Q349 660 354 658Q359 655 364 653Q369 651 374 650Q380 649 386 650Q391 650 396 651Q402 652 407 654Q412 657 416 660Q421 664 425 668Q429 672 432 677Q435 682 436 687Q438 692 439 698Q440 703 440 708Q440 714 438 720Q437 725 434 730Q432 735 428 740Q425 744 421 748L336 825Q328 833 318 836Q309 840 298 840Q287 840 278 836Q268 833 260 825Z",594],\u00C3:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322ZM142 744Q139 739 138 734Q137 728 137 722Q137 717 138 712Q139 706 141 701Q143 696 146 691Q149 686 153 682Q157 678 162 675Q166 672 171 670Q176 667 182 666Q187 665 192 665Q198 665 204 666Q209 667 214 669Q220 671 224 674Q229 677 233 681Q237 685 240 690Q243 694 246 699Q249 707 253 711Q256 710 261 706Q307 666 359 673Q423 681 454 753Q457 758 458 764Q459 769 459 774Q459 780 458 786Q457 791 455 796Q453 802 450 806Q447 811 443 815Q439 819 434 822Q430 825 425 828Q420 830 414 831Q409 832 404 832Q398 833 392 832Q387 831 382 829Q377 827 372 824Q367 820 363 816Q359 813 356 808Q353 804 350 798Q347 790 343 786Q340 788 335 791Q290 831 237 825Q173 817 142 744Z",594],\u00C0:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q419 637 344 651Q350 652 355 654Q360 656 364 659Q369 662 373 666Q377 670 380 674Q383 679 385 684Q387 690 388 696Q390 701 390 706Q390 712 388 718Q387 723 385 728Q383 733 380 738Q377 742 373 746L288 831Q284 835 280 838Q275 841 270 844Q264 846 258 847Q253 848 248 848Q242 848 236 847Q231 846 226 844Q221 841 216 838Q212 835 208 831Q204 827 201 822Q198 818 196 813Q193 808 192 802Q191 797 191 792Q191 786 192 780Q193 775 196 770Q198 764 201 760Q204 755 208 751L293 666Q297 662 301 659Q305 656 310 654Q304 655 298 655Q194 655 121 578Q48 503 48 397ZM435 322H162V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397Z",594],\u00C9:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q450 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q450 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H256Q260 656 264 659Q269 662 273 666L358 751Q362 755 365 760Q368 764 370 770Q372 775 373 780Q374 786 374 792Q374 797 373 802Q372 808 370 813Q368 818 365 822Q362 827 358 831Q354 835 350 838Q345 841 340 844Q334 846 328 847Q323 848 318 848Q312 848 306 847Q301 846 296 844Q291 841 286 838Q281 835 278 831L192 746Q189 742 186 738Q182 733 180 728Q178 723 177 718Q176 712 176 706Q176 701 177 696Q178 690 180 684Q182 679 186 674Q189 670 192 666Q196 662 201 659Q205 656 209 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q373 278 378 279Q384 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q422 318 424 324Q425 329 425 335Q425 341 424 346Q422 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q384 390 378 391Q373 392 368 392H177V541Z",462],\u00CA:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q451 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q451 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H376Q376 655 377 655Q382 657 386 660Q391 664 394 668Q398 672 401 677Q404 682 406 687Q408 692 408 698Q409 703 409 708Q409 714 408 720Q406 725 404 730Q401 735 398 740Q395 744 391 748L306 825Q298 833 288 836Q278 840 268 840Q257 840 247 836Q237 833 229 825L144 748Q140 744 137 740Q134 735 132 730Q129 725 128 720Q126 714 126 708Q126 703 126 698Q127 692 129 687Q131 682 134 677Q137 672 140 668Q144 664 148 660Q153 657 158 655Q158 655 159 655H121Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q77 634 74 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 74 26Q77 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 121 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q374 278 380 279Q385 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q423 318 424 324Q425 329 425 335Q425 341 424 346Q423 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q385 390 380 391Q374 392 368 392H177V541ZM329 655H206Q209 656 212 658Q216 660 221 664L267 707L314 664Q319 660 323 658Q326 656 329 655Z",462],\u00CD:["M181 598Q181 603 180 608Q178 614 176 620Q174 625 171 630Q168 634 164 638Q160 642 156 645Q151 648 146 650Q140 652 134 654Q129 655 124 655Q118 655 112 654Q107 652 102 650Q97 648 92 645Q88 642 84 638Q80 634 77 630Q74 625 72 620Q69 614 68 608Q67 603 67 598V57Q67 51 68 46Q69 40 72 35Q74 30 77 26Q80 21 84 17Q88 13 92 10Q97 6 102 4Q107 2 112 1Q118 0 124 0Q129 0 134 1Q140 2 146 4Q151 6 156 10Q160 13 164 17Q168 21 171 26Q174 30 176 35Q178 40 180 46Q181 51 181 57ZM49 746Q45 742 42 738Q39 733 37 728Q35 723 34 718Q32 712 32 706Q32 701 34 696Q35 690 37 684Q39 679 42 674Q45 670 49 666Q53 662 58 659Q62 656 68 654Q73 652 78 650Q83 649 89 649Q95 649 100 650Q106 652 111 654Q116 656 120 659Q125 662 129 666L214 751Q218 755 221 760Q224 764 226 770Q229 775 230 780Q231 786 231 792Q231 797 230 802Q229 808 226 813Q224 818 221 822Q218 827 214 831Q210 835 206 838Q201 841 196 844Q191 846 186 847Q180 848 174 848Q169 848 164 847Q158 846 152 844Q147 841 142 838Q138 835 134 831Z",245],\u00D3:["M648 327Q648 462 555 558Q461 655 328 655Q323 655 317 654Q321 656 325 659Q330 662 334 666L419 751Q423 755 426 760Q429 764 431 770Q433 775 434 780Q435 786 435 792Q435 797 434 802Q433 808 431 813Q429 818 426 822Q423 827 419 831Q415 835 410 838Q406 841 400 844Q395 846 390 847Q384 848 378 848Q373 848 368 847Q362 846 357 844Q352 841 348 838Q343 835 339 831L254 746Q250 742 246 738Q243 733 241 728Q239 723 238 718Q237 712 237 706Q237 701 238 696Q239 690 241 684Q243 679 246 674Q250 670 254 666Q258 662 262 659Q267 656 272 654Q276 652 280 651Q178 636 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",655],\u00D4:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327ZM205 748Q201 744 198 740Q194 735 192 730Q190 725 188 720Q187 714 186 708Q186 703 187 698Q188 692 190 687Q192 682 195 677Q198 672 202 668Q205 664 210 660Q214 657 219 654Q224 652 230 651Q235 650 240 650Q246 649 252 650Q257 651 262 653Q268 655 272 658Q277 660 282 664L328 707L375 664Q379 660 384 658Q389 655 394 653Q400 651 406 650Q411 649 416 650Q422 650 428 651Q433 652 438 654Q443 657 448 660Q452 664 456 668Q459 672 462 677Q465 682 467 687Q469 692 470 698Q470 703 470 708Q470 714 468 720Q467 725 464 730Q462 735 459 740Q456 744 452 748L367 825Q359 833 349 836Q339 840 328 840Q318 840 308 836Q298 833 290 825Z",655],\u00D5:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327ZM172 744Q170 739 168 734Q167 728 167 722Q167 717 168 712Q169 706 171 701Q173 696 176 691Q179 686 183 682Q187 678 192 675Q196 672 201 670Q206 667 212 666Q217 665 223 665Q229 665 234 666Q240 667 245 669Q250 671 254 674Q259 677 263 681Q267 685 270 690Q274 694 276 699Q280 707 283 711Q287 710 291 706Q337 666 389 673Q453 681 485 753Q487 758 488 764Q489 769 490 774Q490 780 489 786Q488 791 486 796Q484 802 481 806Q478 811 474 815Q470 819 466 822Q461 825 456 828Q450 830 445 831Q440 832 434 832Q428 833 422 832Q417 831 412 829Q407 827 402 824Q398 820 394 816Q389 813 386 808Q383 804 381 798Q377 790 374 786Q370 788 366 791Q320 831 268 825Q204 817 172 744Z",655],\u00DA:["M162 598Q162 603 161 608Q160 614 158 620Q156 625 153 630Q150 634 146 638Q142 642 137 645Q132 648 127 650Q122 652 116 654Q111 655 106 655Q100 655 94 654Q89 652 84 650Q79 648 74 645Q69 642 65 638Q61 634 58 630Q55 625 53 620Q51 614 50 608Q49 603 49 598V250Q49 146 122 73Q195 0 298 0Q402 0 476 73Q549 146 549 250V598Q549 603 548 608Q547 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 524 645Q519 648 514 650Q509 652 504 654Q498 655 492 655Q487 655 482 654Q476 652 470 650Q465 648 460 645Q456 642 452 638Q448 634 445 630Q442 625 440 620Q438 614 436 608Q435 603 435 598V250Q435 193 395 153Q355 113 298 113Q242 113 202 153Q162 193 162 250ZM224 746Q220 742 217 738Q214 733 212 728Q209 723 208 718Q207 712 207 706Q207 701 208 696Q209 690 212 684Q214 679 217 674Q220 670 224 666Q228 662 232 659Q237 656 242 654Q247 652 252 650Q258 649 264 649Q270 649 276 650Q281 652 286 654Q291 656 296 659Q300 662 304 666L389 751Q393 755 396 760Q399 764 402 770Q404 775 405 780Q406 786 406 792Q406 797 405 802Q404 808 402 813Q399 818 396 822Q393 827 389 831Q385 835 380 838Q376 841 371 844Q366 846 360 847Q355 848 349 848Q343 848 338 847Q333 846 328 844Q322 841 318 838Q313 835 309 831Z",595],\u00C7:["M462 458Q465 454 469 450Q473 446 478 442Q482 439 488 437Q493 435 498 434Q504 433 510 433Q515 433 520 434Q526 435 531 437Q536 439 540 442Q545 446 549 450Q553 453 556 458Q559 463 562 468Q564 473 565 478Q566 484 566 490Q566 495 565 500Q564 506 562 511Q560 516 556 521Q514 584 455 619Q394 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q170 21 267 5V-5Q267 -11 268 -16Q269 -22 271 -27Q273 -31 276 -35Q274 -35 273 -36Q267 -37 262 -40Q257 -43 253 -46Q249 -50 246 -54Q242 -58 239 -63Q236 -68 234 -74Q233 -79 232 -84Q232 -90 232 -96Q233 -101 234 -106Q236 -112 238 -117Q241 -122 244 -126Q248 -130 252 -134Q257 -137 262 -140Q267 -143 272 -144Q325 -161 368 -152Q434 -138 448 -81Q462 -25 426 14Q424 17 421 19Q439 26 455 36Q514 70 556 133Q560 138 562 143Q564 148 565 154Q566 159 566 165Q566 171 565 176Q564 182 562 187Q559 192 556 196Q553 201 549 205Q545 209 540 212Q536 215 531 218Q526 220 520 221Q515 222 510 222Q504 222 498 220Q493 219 488 217Q482 215 478 212Q473 209 469 205Q465 201 462 196Q407 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q407 541 462 458Z",552],\u00E1:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM178 607Q174 603 171 598Q168 594 166 589Q164 584 163 578Q162 573 162 567Q162 561 163 556Q164 550 166 545Q168 540 171 536Q174 531 178 527Q182 523 187 520Q192 517 197 514Q202 512 208 511Q213 510 218 510Q224 510 230 511Q235 512 240 514Q245 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q358 635 359 640Q360 646 360 652Q360 658 359 664Q358 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 335 699Q330 702 325 704Q320 707 314 708Q309 709 304 709Q298 709 292 708Q287 707 282 704Q277 702 272 699Q267 696 263 692Z",553],\u00E2:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM130 609Q126 605 122 600Q119 596 117 591Q115 586 114 580Q112 575 112 570Q111 564 112 558Q113 553 115 548Q117 543 120 538Q123 533 126 529Q130 525 134 522Q139 518 144 516Q149 513 154 512Q160 511 166 510Q171 510 176 511Q182 512 188 514Q193 515 198 518Q202 521 206 525L253 568L300 525Q304 521 309 518Q314 515 319 514Q324 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 380 529Q384 533 387 538Q390 543 392 548Q394 553 394 558Q395 564 395 570Q395 575 394 580Q392 586 390 591Q387 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q264 701 254 701Q243 701 233 697Q223 693 215 686Z",553],\u00E3:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM97 605Q95 600 94 594Q92 589 92 584Q92 578 93 572Q94 567 96 562Q98 557 101 552Q104 547 108 543Q112 539 116 536Q121 533 126 530Q131 528 136 527Q142 526 148 526Q153 526 158 527Q164 528 170 530Q175 532 180 535Q184 538 188 542Q192 545 196 550Q199 555 201 560Q205 568 208 572Q212 570 216 567Q262 527 314 533Q378 542 410 614Q412 619 413 624Q414 630 414 636Q415 641 414 646Q413 652 411 657Q409 662 406 667Q402 672 398 676Q395 680 390 683Q386 686 380 688Q375 691 370 692Q364 693 358 693Q353 693 348 692Q342 691 337 689Q332 687 327 684Q322 681 318 678Q314 674 311 669Q308 664 306 659Q302 651 299 647Q295 648 291 652Q245 692 192 686Q129 677 97 605Z",553],\u00E0:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM248 527Q252 523 256 520Q261 517 266 514Q272 512 278 511Q283 510 288 510Q294 510 300 511Q305 512 310 514Q315 517 320 520Q324 523 328 527Q332 531 335 536Q338 540 340 545Q343 550 344 556Q345 561 345 567Q345 573 344 578Q343 584 340 589Q338 594 335 598Q332 603 328 607L243 692Q239 696 234 699Q230 702 225 704Q220 707 214 708Q209 709 204 709Q198 709 192 708Q187 707 182 704Q176 702 172 699Q167 696 163 692Q159 688 156 684Q153 679 151 674Q149 669 148 664Q146 658 146 652Q146 646 148 640Q149 635 151 630Q153 625 156 620Q159 616 163 612Z",553],\u00E9:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM179 607Q175 603 172 598Q169 594 167 589Q165 584 164 578Q162 573 162 567Q162 561 164 556Q165 550 167 545Q169 540 172 536Q175 531 179 527Q183 523 188 520Q192 517 198 514Q203 512 208 511Q214 510 220 510Q225 510 230 511Q236 512 241 514Q246 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q359 635 360 640Q361 646 361 652Q361 658 360 664Q359 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 336 699Q331 702 326 704Q321 707 316 708Q310 709 304 709Q299 709 294 708Q288 707 282 704Q277 702 272 699Q268 696 264 692ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],\u00EA:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM131 609Q127 605 124 600Q120 596 118 591Q115 586 114 580Q113 575 112 570Q112 564 113 558Q114 553 116 548Q117 543 120 538Q123 533 127 529Q131 525 136 522Q140 518 145 516Q150 513 156 512Q161 511 166 510Q172 510 178 511Q183 512 188 514Q193 515 198 518Q203 521 207 525L254 568L301 525Q305 521 310 518Q315 515 320 514Q325 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 381 529Q385 533 388 538Q390 543 392 548Q394 553 395 558Q396 564 396 570Q395 575 394 580Q393 586 390 591Q388 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q265 701 254 701Q243 701 234 697Q224 693 216 686ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],\u00ED:["M164 443Q164 449 163 454Q162 460 160 465Q158 470 155 474Q152 479 148 483Q144 487 139 490Q134 494 129 496Q124 498 118 499Q113 500 108 500Q102 500 96 499Q91 498 86 496Q81 494 76 490Q71 487 67 483Q63 479 60 474Q57 470 55 465Q53 460 52 454Q51 449 51 443V57Q51 51 52 46Q53 40 55 35Q57 30 60 26Q63 21 67 17Q71 13 76 10Q81 6 86 4Q91 2 96 1Q102 0 108 0Q113 0 118 1Q124 2 129 4Q134 6 139 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q162 40 163 46Q164 51 164 57ZM33 607Q29 603 26 598Q22 594 20 589Q18 584 17 578Q16 573 16 567Q16 561 17 556Q18 550 20 545Q22 540 26 536Q29 531 32 527Q36 523 41 520Q46 517 51 514Q56 512 62 511Q67 510 72 510Q78 510 84 511Q89 512 94 514Q100 517 104 520Q109 523 113 527L198 612Q202 616 205 620Q208 625 210 630Q212 635 213 640Q214 646 214 652Q214 658 213 664Q212 669 210 674Q208 679 205 684Q202 688 198 692Q194 696 190 699Q185 702 180 704Q174 707 168 708Q163 709 158 709Q152 709 146 708Q141 707 136 704Q131 702 126 699Q122 696 118 692Z",215],\u00F3:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM178 607Q174 603 171 598Q168 594 166 589Q164 584 163 578Q162 573 162 567Q162 561 163 556Q164 550 166 545Q168 540 171 536Q174 531 178 527Q182 523 187 520Q192 517 197 514Q202 512 208 511Q213 510 218 510Q224 510 230 511Q235 512 240 514Q245 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q358 635 359 640Q360 646 360 652Q360 658 359 664Q358 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 335 699Q330 702 325 704Q320 707 314 708Q309 709 304 709Q298 709 292 708Q287 707 282 704Q277 702 272 699Q267 696 263 692Z",505],\u00F4:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM130 609Q126 605 122 600Q119 596 117 591Q115 586 114 580Q112 575 112 570Q111 564 112 558Q113 553 115 548Q117 543 120 538Q123 533 126 529Q130 525 134 522Q139 518 144 516Q149 513 154 512Q160 511 166 510Q171 510 176 511Q182 512 188 514Q193 515 198 518Q202 521 206 525L253 568L300 525Q304 521 309 518Q314 515 319 514Q324 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 380 529Q384 533 387 538Q390 543 392 548Q394 553 394 558Q395 564 395 570Q395 575 394 580Q392 586 390 591Q387 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q264 701 254 701Q243 701 233 697Q223 693 215 686Z",505],\u00F5:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM97 605Q95 600 94 594Q92 589 92 584Q92 578 93 572Q94 567 96 562Q98 557 101 552Q104 547 108 543Q112 539 116 536Q121 533 126 530Q131 528 136 527Q142 526 148 526Q153 526 158 527Q164 528 170 530Q175 532 180 535Q184 538 188 542Q192 545 196 550Q199 555 201 560Q205 568 208 572Q212 570 216 567Q262 527 314 533Q378 542 410 614Q412 619 413 624Q414 630 414 636Q415 641 414 646Q413 652 411 657Q409 662 406 667Q402 672 398 676Q395 680 390 683Q386 686 380 688Q375 691 370 692Q364 693 358 693Q353 693 348 692Q342 691 337 689Q332 687 327 684Q322 681 318 678Q314 674 311 669Q308 664 306 659Q302 651 299 647Q295 648 291 652Q245 692 192 686Q129 677 97 605Z",505],\u00FA:["M467 443Q467 449 466 454Q465 460 462 465Q460 470 457 474Q454 479 450 483Q446 487 442 490Q437 494 432 496Q427 498 422 499Q416 500 410 500Q404 500 399 499Q394 498 388 496Q383 494 378 490Q374 487 370 483Q366 479 363 474Q360 470 358 465Q356 460 354 454Q353 449 353 443V219Q353 113 248 113Q150 113 150 219V443Q150 449 149 454Q148 460 146 465Q143 470 140 474Q137 479 133 483Q129 487 124 490Q120 494 115 496Q110 498 104 499Q99 500 93 500Q87 500 82 499Q77 498 72 496Q66 494 62 490Q57 487 53 483Q49 479 46 474Q43 470 41 465Q39 460 38 454Q36 449 36 443V219Q36 120 91 62Q148 0 248 0Q313 0 362 27Q362 26 363 25Q366 21 370 17Q374 13 378 10Q383 6 388 4Q394 2 399 1Q404 0 410 0Q416 0 422 1Q427 2 432 4Q437 6 442 10Q446 13 450 17Q454 21 457 26Q460 30 462 35Q465 40 466 46Q467 51 467 57ZM177 607Q173 603 170 598Q167 594 164 589Q162 584 161 578Q160 573 160 567Q160 561 161 556Q162 550 164 545Q167 540 170 536Q173 531 177 527Q181 523 186 520Q190 517 195 514Q200 512 206 511Q211 510 216 510Q222 510 228 511Q233 512 238 514Q244 517 248 520Q253 523 257 527L342 612Q346 616 349 620Q352 625 354 630Q356 635 358 640Q359 646 359 652Q359 658 358 664Q356 669 354 674Q352 679 349 684Q346 688 342 692Q338 696 334 699Q329 702 324 704Q318 707 312 708Q307 709 302 709Q296 709 290 708Q285 707 280 704Q275 702 270 699Q266 696 262 692Z",518],\u00E7:["M357 338Q360 333 364 330Q369 326 374 324Q379 321 384 320Q390 318 396 318Q401 317 406 318Q412 318 418 320Q423 321 428 324Q432 326 436 330Q441 333 444 338Q448 342 450 347Q453 352 455 357Q457 362 458 368Q458 374 458 380Q457 385 456 390Q454 395 451 400Q448 405 445 410Q410 452 361 476Q310 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 77 73Q132 18 205 4V-5Q205 -11 206 -16Q207 -22 209 -27Q211 -31 213 -35Q212 -35 211 -36Q205 -37 200 -40Q195 -43 191 -46Q187 -50 184 -54Q180 -58 177 -63Q174 -68 172 -74Q171 -79 170 -84Q170 -90 170 -96Q171 -101 172 -106Q174 -112 176 -117Q179 -122 182 -126Q186 -130 190 -134Q195 -137 200 -140Q205 -143 210 -144Q263 -161 306 -152Q372 -138 386 -81Q400 -25 364 14Q360 18 356 22Q358 23 361 24Q410 48 445 90Q448 95 451 100Q454 105 456 110Q457 115 458 120Q458 126 458 132Q457 138 455 143Q453 148 450 153Q448 158 444 162Q441 167 436 170Q432 174 428 176Q423 179 418 180Q412 182 406 182Q401 183 396 182Q390 182 384 180Q379 179 374 176Q369 174 364 170Q360 167 357 162Q317 113 254 113Q196 113 156 152Q117 192 117 250Q117 308 156 348Q196 387 254 387Q317 387 357 338Z",458],"&":["M541 290Q542 296 542 302Q541 307 540 312Q538 318 536 322Q533 327 530 332Q526 336 522 340Q517 343 512 346Q508 349 502 350Q497 352 492 352Q486 353 480 352Q475 352 470 350Q464 349 459 346Q454 344 450 340Q445 337 442 333Q438 329 436 324Q433 319 431 314Q429 308 429 303Q423 251 403 212Q368 248 327 288Q304 311 285 330Q308 344 321 357Q379 408 379 482Q379 556 336 604Q290 655 218 655Q146 655 99 607Q53 560 53 490Q53 430 105 360Q84 346 70 335Q11 281 11 204Q11 113 79 55Q144 0 245 0Q335 0 404 46Q416 32 426 20Q430 16 434 12Q439 9 444 6Q449 4 454 2Q459 1 464 0Q470 0 476 0Q482 1 487 2Q492 4 497 7Q502 10 506 14Q511 17 514 22Q517 26 520 31Q523 36 524 41Q526 46 526 52Q527 58 526 64Q525 69 524 74Q522 79 520 84Q517 89 513 93Q500 109 484 127Q531 195 541 290ZM324 131Q289 113 245 113Q186 113 153 142Q124 165 124 204Q124 231 146 250Q157 260 181 274Q209 244 248 207Q289 166 324 131ZM205 415Q167 463 167 490Q167 541 218 541Q266 541 266 482Q266 459 246 441Q234 431 205 415Z",542],"+":["M116 345Q110 345 104 344Q99 343 94 341Q89 339 84 336Q79 333 75 329Q71 325 68 320Q65 316 63 310Q61 305 60 300Q59 294 59 288Q59 283 60 278Q61 272 63 267Q65 262 68 257Q71 252 75 248Q79 245 84 242Q89 238 94 236Q99 234 104 233Q110 232 116 232H206V142Q206 136 207 130Q208 125 210 120Q212 115 215 110Q218 106 222 102Q226 98 231 94Q236 91 241 89Q246 87 252 86Q257 85 262 85Q268 85 274 86Q279 87 284 89Q289 91 294 94Q299 98 302 102Q306 106 310 110Q313 115 315 120Q317 125 318 130Q319 136 319 142V232H409Q415 232 420 233Q426 234 431 236Q436 238 440 242Q445 245 449 248Q453 252 456 257Q460 262 462 267Q464 272 465 278Q466 283 466 288Q466 294 465 300Q464 305 462 310Q460 316 456 320Q453 325 449 329Q445 333 440 336Q436 339 431 341Q426 343 420 344Q415 345 409 345H319V436Q319 441 318 446Q317 452 315 457Q313 462 310 467Q306 472 302 476Q299 480 294 483Q289 486 284 488Q279 490 274 491Q268 492 262 492Q257 492 252 491Q246 490 241 488Q236 486 231 483Q226 480 222 476Q218 472 215 467Q212 462 210 457Q208 452 207 446Q206 441 206 436V345Z",525],"!":["M181 598Q181 603 180 608Q179 614 177 620Q175 625 172 630Q169 634 165 638Q161 642 156 645Q151 648 146 650Q141 652 136 654Q130 655 124 655Q119 655 114 654Q108 652 103 650Q98 648 93 645Q88 642 84 638Q81 634 78 630Q74 625 72 620Q70 614 69 608Q68 603 68 598V235Q68 229 69 224Q70 218 72 213Q74 208 78 203Q81 198 84 194Q88 190 93 187Q98 184 103 182Q108 180 114 179Q119 178 124 178Q130 178 136 179Q141 180 146 182Q151 184 156 187Q161 190 165 194Q169 198 172 203Q175 208 177 213Q179 218 180 224Q181 229 181 235ZM190 66Q190 93 171 112Q152 132 125 132Q97 132 78 112Q59 93 59 66Q59 39 78 20Q97 0 125 0Q152 0 171 20Q190 39 190 66Z",249],".":["M190 66Q190 93 171 112Q152 132 125 132Q97 132 78 112Q59 93 59 66Q59 39 78 20Q97 0 125 0Q152 0 171 20Q190 39 190 66Z",249],"\u2665":["M310 640C270 720 40 700 40 470C40 260 250 110 310 20C370 110 580 260 580 470C580 700 350 720 310 640Z",620]}};var vn="#FBF8F2",et="#FFFFFF",wp="#8A4F2B",Jr="#EEF2F6",vt=(i,e=-.82,t=1.12,n)=>["buque",i,e,0,t,"",n],St=(i,e=-.6,t=.68,n)=>["doces",i,e,0,t,"",n],Yt=(i,e,t=1,n)=>["arranjo",i,e,0,t,"",n],fn=(i,e,t=0,n)=>["bandeja",i,e,8,t||.9,"",n],dn=(i,e,t,n)=>["cilindro",i,e,0,t,"",n],po=(i,e,t,n,s)=>["urso",i,e,t,n,"",s],$r=(i,e,t,n,s)=>["numero",i,e,t,n,s],$t=(i,e,t=1)=>["samambaia",i,e,0,t],Ln=(i,e,t=.85,n)=>["chao",i,e,0,t,"",n],hi=i=>[["cortina",-.02,-1.68,0,1.22,"",i]],bi=i=>[["pendentes",-.78,-1.05,0,1,"",i],["pendentes",.82,-1.05,0,.98,"",i]],Es=(i=.7,e=1.2,t=0)=>["tapete",t,i,0,e,"","#F4EDE0"],Ke=(i,e,...t)=>[i(-e,...t),i(e,...t)],It=(i,e,t=1.08,n)=>["bolo",i,e,0,t,"",n],Nu=[et,vn,et,et,"#F1EBD8"],Fu=["#B5201A","#8E1A1A","#C9423A"],Bc=["#8FB4DA","#F4EFDC","#5B8FC4"],jg=["#B9A4D0","#F3EEF6","#F1C5A8","#8A6A3E"],Cp=["#D9327C","#F6B6CF","#F6B6CF"],es=[et,"#F1EBD8"],mo=["#C39BDA","#E3C6EE"],Qt=(i,e,t,n,s,r,a,o)=>({id:i,real:1,n:e,t,ig:"p/"+n,pal:s,amb:r,gc:a,l:o}),cn="casamento",Kr="15 anos",ea="infantil",Lu="empresa",Rp="adulto",Pp=[Qt("c-royal","azul royal com vime",cn,"DIjYa3mu7wq",15,"sala",{painel:"#F7F1E6",flor:"#2E62B8"},[...hi(),...bi(es),["madeira",0,-.75,0,1.05],It(.12,-.78),vt(-.72),vt(.92),St(-.32),St(.55),["vime",-1.6,-.15,0,1.1],vt(-1.6,-.2,.95),["vime",-1.95,.55,0,.95],fn(-1.95,.55),["malas",-.05,-.15,0,.7],Yt(-.05,-.15,.7,"#9CC8E0"),$t(-.75,-.1,.85),$t(.6,-.05,.85),["estante",1.75,-.55,-8,.62],["malas",1.75,.3,-12,.85],["croche",1,.85,0,.8]]),Qt("c-lilas","lil\xE1s com folhagem pendurada",cn,"DJSbd8_OLIH",1,"noite",{painel:"#EADFCB"},[...hi(),...bi(mo),["ripadona",0,-.65,0,1.08],It(0,-.68,1.15,["#EAF0F6","#DCE6F1"]),...Ke(vt,.8,-.75,1.15,jg),Yt(-.38,-.72,.85),Yt(.4,-.72,.85),...Ke(St,.74,-.42),["ripada",1.75,-.2,0,1.05,"","#8F5230"],Yt(1.75,-.25,1.25),["ripada",-1.8,-.3,0,1,"","#8F5230"],fn(-1.8,-.3),["malas",.75,.15,0,.7]]),Qt("c-janelas","entrada com janelas no gramado",cn,"DZm9g39jqUk",12,"gramado",{flor:et},[["janelas",0,-.35,0,1.12,"",[et,et,"#F7F0E0"]],...[-1.05,-1.7].flatMap(i=>[["cadeiras",-1.8,i],["cadeiras",1.8,i],...Ke(Yt,.62,i,.8)])]),Qt("c-luz","branco com parede de madeira",cn,"DGP99Gwufks",12,"madeira.2",{painel:vn,flor:et},[["varal",0,-1.75],...bi(es),["madeira",-1.05,-.85],["madeira",1.05,-.85],...[.95,1.85].flatMap(i=>Ke(vt,i,-.88,1.08,[null,null,null,"#EDE6D8"])),...Ke(St,1.35,-.7),["carretel",0,-.2,0,1.12],["fileira",0,-.12,0,.5],It(0,-.22,1.1),...Ke($t,.95,.05),["vime",-1.7,.15],["velas",-1.7,.15],["malas",1.75,.2,-8,.9],["croche",0,.8,0,.95]]),Qt("c-terracota","terracota, palha e trigo",cn,"DJ3KnVGunwi",4,"sala",{painel:"#FBF6EC",flor:"#D9703E"},[...hi(),...bi(es),["madeira",.1,-.8,0,1.05],It(.28,-.82),vt(-.5,-.88),vt(.92,-.88),St(-.15),["pedestal",-1.65,-.2,0,1.05],vt(-1.65,-.28),fn(-1.6,-.02,.8),["carretel",-.35,-.05,0,.72],St(-.35,-.05,.5),$t(.35,.05),["bancada",1.05,-.05,0,.42,"",["#CBD5B8","#E4EAD8",wp]],["vime",1.75,.25,0,.95],Ln(1.75,.72,.75),["pampas",2.15,-.75],Es(.7,.85,-.6)]),Qt("c-rio","altar no deck do rio",cn,"DUk_-b0jhV6",12,"deck",{flor:et},[["arcoflor",0,-1.1,0,1.08],["madeira",0,-.95,0,.5,"","#4A2C1E"],Yt(0,-.95,1.05),["croche",0,-.05,0,1.05],["love",-1.7,.35,18,.95],$t(-1.5,-.95,1.05),$t(1.45,-.95,.95),Ln(1.75,-.3,.8)]),Qt("c-gerbera","tr\xEAs mesinhas e g\xE9rbera",cn,"DJusjvoulLN",4,"jardim",{painel:et,flor:"#E2562E"},[["pergolado",0,-1.25,0,.95,"",["#E2562E","#F2A24C",et,et,"#6B4227"]],["pendentes",0,-.95,0,.95,"",["#E2562E","#F2A24C"]],["ripada",0,-.55,0,1.3,"","#9A4A26"],It(.1,-.55,.9,[vn,vn,"#D4281C","#D4281C","#E2562E"]),["ripada",-.98,-.3,0,1.12,"","#9A4A26"],vt(-1.05,-.38,1.05),fn(-.88,-.15,.8),["ripada",.98,-.25,0,.95,"","#9A4A26"],Yt(.98,-.25,1.1),["malas",.55,.35,-6,.85],Yt(.55,.35,.95),Ln(-1.55,.3,.75),["croche",-.6,.75,0,.85]]),Qt("c-ripa","branco e verde na madeira",cn,"DZc7XxwjkGx",12,"madeira",{painel:vn,flor:et},[...Ke(i=>["cortina",i,-1.75,0,.95],1.75),...bi(es),["ripadona",0,-.65,0,1.05,"","#A8622F"],It(0,-.68,1.05,Nu),...Ke(vt,.74,-.75,1.3,[et,et,"#E9E3B4",Jr]),St(-.35,-.42),fn(.4,-.42),["ripada",-1.65,-.15,0,1,"","#A8622F"],Yt(-1.65,-.15,.9),Ln(0,.1,.75),["pampas",1.6,-.2,0,.85,"",["#B9C27A","#4A2C1E"]],Es(.55,.95)]),Qt("c-sitio","cilindros de madeira \xE0 noite",cn,"Dd2CyJ3GaYB",12,"jardim.2",{flor:et},[["cupulas",-.55,-.85],["cupulas",1.35,-.9,0,.98],["tronco",0,-.5,0,1.12],It(0,-.5,1.2,Nu),...Ke(i=>["bancada",i,-.85,0,.88,"",["#D9B480","#C79E68","#D9B480"]],1.45),...Ke(i=>["fileira",i,-.92,0,1.05],1.42),["tronco",-.82,.05,0,.75],St(-.82,.05,.6),["tronco",.85,-.02,0,.9],St(.85,-.02),...Ke(Ln,1.6,.05,1.1),["velas",-.25,.25,0,1.3],["velas",.3,.25,60,1.3]]),Qt("c-lavanda","fileira de lavanda",cn,"DR-VBlBj3m0",1,"sala",{painel:"#F4ECDC"},[["cortina",-.8,-1.65,0,1.15],["cortina",1.6,-1.68,0,1.12],["pendentes",-.2,-1.05,0,1.02,"",mo],["pendentes",1.6,-1.05,0,1,"",mo],["espelhada",.15,-.75],["espelhada",1.95,-.75],["fileira",.1,-.85,0,1.18],["fileira",1.75,-.85,0,1.18],fn(-.3,-.55),fn(.55,-.55),fn(1.4,-.55),["carretel",-1.55,-.3,0,1.15],It(-1.55,-.32,1.12),Ln(-1.4,.15,.75),["vime",-.45,.05,0,.8],Yt(-.45,.05,.7),$t(.3,.05,.9),["vime",1,.1],St(1,.1),$t(1.75,.05,.95),["croche",-.1,.95]]),Qt("c-coracao","mesinhas de vime",cn,"DCSeRBsO8CC",14,"cortinas",{flor:et,painel:"#F6DCCB"},[...Ke(i=>["redondo",i,-1.4,0,.98,"",["#F6DCCB","#F6DCCB"]],.62),["pendentes",0,-1.1,0,.8,"",es],["carretel",-.1,-.35,0,1.25],It(-.1,-.35,1.1,[et,"#F3E3C0"]),["carretel",.95,-.4,0,1.12],vt(.95,-.4,1.2,[et,"#F2D9C4",et,Jr]),["carretel",.5,.3,0,.72],Yt(.5,.3,.85),["acrilico",-1.35,-.45,0,.95,"","#2B2A2C"],Yt(-1.35,-.45),["acrilico",-.98,.1,0,.72,"","#2B2A2C"],fn(-.98,.1,.8),$t(-1.85,.1,.75),["croche",-1.35,.85,0,.7,"","#D9B878"]]),Qt("c-laranja","bolo na mesa redonda",cn,"C3T0pYTNsWu",4,"noite",{painel:"#F7F1E6",flor:"#EE8A3C"},[...hi(),...bi(es),...Ke(i=>["madeira",i,-.85,0,.85],1.4),...Ke(vt,1.08,-.9),...Ke(vt,1.85,-.9,1.05),...Ke(St,1.45,-.72),["pedestal",0,-.3,0,1.12],["fileira",0,-.18,0,.62],It(0,-.32,1.12),...Ke($t,1.45,0),...Ke(Ln,.77,.05,.65),["lanterna",0,.45,0,.85],Es()]),Qt("c-verde","balc\xE3o verde escuro",cn,"DCzbcggvapc",12,"sala",{painel:"#FBF6EC",flor:et},[...hi(),...bi([et,"#F6DDE2"]),["bancada",0,-.7,0,.95,"",["#1F5A34","#2C6B42","#6B3B22"]],It(0,-.72,1.15,[et,vn]),...Ke(St,.55,-.6,.75),...Ke(Ln,.35,-.05,.9),...Ke(i=>["ripada",i,-.65],1.5),...Ke(vt,1.5,-.7,1.2,[null,null,null,Jr]),["carretel",-1.75,.1,0,.8],Yt(-1.75,.1,.85),["ripada",1.2,0,0,.95],fn(1.2,0)]),Qt("c-vermelha","vermelho cl\xE1ssico",cn,"C3iW4eFOkfO",13,"noite",{painel:"#F7F1E6",flor:"#B5201A"},[...hi(),...bi(es),["madeira",0,-.75,0,1.1,"","#5F2F1C"],...Ke(vt,.75,-.8,1.2,Fu),It(0,-.78),...Ke(St,.39,-.55,.7,"#C2281F"),...Ke(i=>["ripada",i,-.5,0,1.05,"","#4A2C1E"],1.72),...Ke(vt,1.72,-.58,1.15,Fu),Ln(-1.5,.35,.9),["malas",.35,.1,0,.8],["lanterna",.95,.15,0,.8],Es(.7,1.3)]),Qt("c-porta","janelas com flor laranja",cn,"DBGXyD6ug_B",4,"gramado.1",{flor:"#EE8A2F"},[["janelas",0,-.35,0,1.12,"",["#EE8A2F","#F6C945",et]],["argola",0,-1.85,0,.72,"",["#C2532E","#EE8A2F","#A8703A","#B07A3A"]],...Ke(i=>["cadeiras",i,-1.15],1.8),...Ke(Ln,2.05,.25,.7)]),Qt("q-gemeas","mesas espelhadas e LED",Kr,"DKJFpqYMx2D",13,"noite",{painel:"#24262E",flor:"#F0A184",mesa:"#E9A9A0"},[...Ke(i=>["chuva",i,-1.7,0,1.05],1.55),...Ke(i=>["espelhada",i,-.75,0,1.02],1.55),...[[.9,1.25],[1.5,1.1],[2.1,.95]].flatMap(([i,e])=>Ke(vt,i,-.8,e,[null,null,null,Jr])),...Ke(fn,1.2,-.55),...Ke(fn,1.8,-.55),["cilindros",0,-.4,0,.88],It(0,-.4,1.12,[vn,"#E9A9A0","#E2562E","#F0A184","#E2562E"]),St(.66,-.26,.45),["neon",.1,.32,0,1,"15"]]),Qt("q-azul","azul de princesa",Kr,"C944TDuu5An",5,"noite",{painel:"#4F8FCB",flor:"#3E78C9"},[["escada",0,-.4,0,1.35,"","#1F3F86"],["chuva",-1.1,-1.7,0,1.08],["chuva",1.6,-1.72,0,1.08],...Ke(i=>["espelhada",i,-.85],1.35),...Ke(vt,.95,-.9,1.15),...Ke(St,1.6,-.75,.85),["velas",-.65,-.7],["acrilico",0,-.3,0,.9],It(0,-.3,1.3,["#7FB6C9","#A9D3DE","#CAA869",et,"#CAA869"]),Ln(-.05,.2,.8),["neon",1,.25,-8,1.1,"15"]]),Qt("q-bela","vermelho, dourado e rosas",Kr,"DCC6MMHvCUO",13,"noite",{painel:"#EFE2CC",flor:"#B5201A"},[["escada",0,-.4,0,1.35,"","#A3161A"],["chuva",-.75,-1.7,0,1.08],["chuva",1.4,-1.72,0,1.08],...Ke(i=>["espelhada",i,-.95,0,1,"","#D8B66A"],1.02),...[-1.4,-.5,1.45].map(i=>vt(i,-1,1.15,Fu)),...Ke(St,.95,-.8,.75),["acrilico",.35,-.15,0,.85],It(.35,-.15,1.2,[et,vn,"#A3161A","#B5201A","#C9423A"]),["carretel",-1.65,-.2,0,.95],fn(-1.65,-.2),["neon",1.05,.25,-10,1,"15"],Ln(.45,.32,.75)]),Qt("q-jardim","jardim com flor rosada",Kr,"DIJgTlNuogo",14,"noite",{painel:"#F3DDDA",flor:"#F09A8C"},[...hi(),...bi([et,"#F6DDE2"]),...Ke(i=>["madeira",i,-.85,0,.85],1.5),...Ke(vt,1.1,-.9,1.1),...Ke(vt,1.92,-.9,1.05),...Ke(St,1.5,-.72),["pedestal",-.1,-.25,0,1.15],["fileira",-.1,-.1,0,.65],It(-.1,-.3,1.2),["neon",.95,.1,-8,.95,"15"],$t(-1.25,-.05,.95),$t(1.75,0,.9),["lanterna",-.1,.55,0,.8],Es(.6)]),Qt("q-borboleta","azul e prata com bal\xF5es",Kr,"CowLEDQM8kj",5,"sala",{painel:"#EDF3FA",balao:"#2E62D8",mesa:"#2E62D8"},[...hi("#EFF3F8"),["portal",-1.15,-1.4,0,.95,"","#1F3C96"],["redondo",-.1,-1.35,0,1.08,"",["#F3F7FC","#C9CBD0"]],["portal",1.15,-1.4,0,.85,"","#7FB2D8"],["coluna",-1.6,-1.15,0,.95,"",["#2E62D8","#A9D0F4","#2E62D8"]],["cacho",-.75,-1.1,0,.9,"",["#C9CDD4","#DDE0E6","#C9CDD4"]],["coluna",1.75,-1.1,0,.85,"",["#C9CDD4","#A9D0F4","#2E62D8"]],["comoda",-.05,-.5,0,1.15,"",["#DDE7DC","#CAA869"]],It(-.05,-.5,.8,["#2E4FB0","#4C7BD9","#7FB2F0",et,"#A9D0F4"]),...Ke(fn,.42,-.4,.7),dn(-1.15,-.1,.95,"#2A6FD6"),vt(-1.15,-.15,.95,[et,et,"#CFE2F5","#24375A"]),dn(1.1,-.35,1.1,"#1F3C96"),vt(1.15,-.4,1.15,[et,"#5B8FD8",et,"#24375A"]),dn(.85,.2,.75,"#DCEAF6"),St(.85,.2,.5),$r(-1.6,.45,12,.7,"15"),Es(.55,1)]),Qt("q-tropical","flores coloridas e vime",Kr,"DCeaOWbODqK",3,"sala",{painel:"#F7F1E6",flor:"#E03C5A"},[...hi(),["cupulas",-.7,-1,0,.98],["cupulas",.95,-1,0,.98],["madeira",0,-.75,0,1.05],...Ke(vt,.75,-.8,1.12,["#E03C5A","#F28A3C","#F6C945",Jr]),It(0,-.78,.95),...Ke(St,.39,-.55),["estante",-.95,.05,0,.55,"",["#C98F4E","#F28A3C",vn]],["neon",-.05,.2,0,.95,"15"],["carretel",1.55,-.15],Yt(1.55,-.15,1.1,["#E03C5A","#F28A3C","#F6C945"]),["pampas",2,-.8,0,.95],["pedestal",-1.8,-.3],St(-1.8,-.3,.8),["croche",-.5,.95,0,.85]]),Qt("k-mar","fundo do mar",ea,"C9Z4b7IumC5",18,"sala",{balao:"#B58BB8",painel:"#B9A6E0"},[["portal",-1.1,-1.35,0,1,"","#F1ECEA"],["portal",0,-1.4,0,1.02,"","#A898D8"],["arco",1.15,-1.35,0,.68,"",vn],["coluna",-1.75,-1.15,0,.95,"",["#E9B9D4","#B58BB8","#F3D3E2"]],["cacho",.5,-1.15,0,.85,"",["#B58BB8","#C9A4CC","#B58BB8"]],["coluna",1.6,-1.05,0,.85,"",["#6DB24A","#E9B9D4","#8FC46C"]],["palco",0,.05,0,1.05,"","#F0B9CC"],["acrilico",0,-.05,0,.85],It(0,-.05,1.02,["#A9DCD6","#F3C1D8","#F3C1D8","#A9DCD6","#B9A6E0"]),dn(-1.2,-.4,1.05,"#A8A2C4"),Yt(-1.2,-.4,1.1,["#F2A66C","#F6C945","#8FD0CF"]),["acrilico",1,-.45,0,.95],Yt(1,-.45,1.1,["#F2A66C","#F6C945","#8FD0CF"]),dn(1.6,.02,.85,"#F3D3E2"),St(1.6,.02,.55),["neon",-1.35,.35,12,.9,"2"],po(1.05,.42,-15,.65,["#A9DCD6","#F3C1D8"])]),Qt("k-margarida","margaridas e arco-\xEDris",ea,"C60mQ4wu6zB",2,"cortinas",{painel:"#F0C4BE",balao:"#F6C9C6"},[["portal",-1.65,-1.4,0,.9,"","#F2D2BC"],["portal",-.75,-1.45,0,1,"","#E8AFA8"],["portal",1.3,-1.4,0,.82,"","#EDBDB9"],["arcoiris",.3,-1.35,0,.78,"",["#EFB2B0","#FBF1E6","#D9A84E","#F6D5CF",et]],...[[-2.15,.95],[1.95,.9]].map(([i,e])=>["coluna",i,-1.1,0,e,"",["#F8D3D0","#FBEBC4","#F3BFA8"]]),["cacho",-.35,-1.15,0,.7,"",["#F8D3D0","#FBEBC4","#F3BFA8"]],["margaridas",-1.75,-.9,0,.7,"",[et,"#F7C531"]],["margaridas",1.7,-.85,0,.65,"",[et,"#F7C531"]],dn(-1.35,-.3,1.12,"#F6E7A8"),Yt(-1.35,-.3,1,[et,et,"#F7C531"]),dn(-.72,.02,.85,"#E9C6DA"),St(-.72,.02,.5),["palco",.1,.1],["acrilico",.1,-.05,0,.82],It(.1,-.05,.95,[vn,"#EFB2B0",et,et,"#F7C531"]),dn(1.2,-.3,1.12,"#F3C9D4"),Yt(1.2,-.3,1,[et,et,"#F7C531"]),["pampas",.78,-.95,0,.75],$r(1.45,.5,-10,.65,"2"),["croche",-1.55,.85,0,.75]]),Qt("k-circo","circo candy",ea,"CrjCCzYO9Ik",18,"sala",{painel:"#F6E4EC"},[...hi("#E3C9A4"),["xadrez",0,.15,0,1,"",["#FBF3C8","#F2AFC4"]],["portal",-1.3,-1.5,0,1,"","#8FB6D0"],["redondo",-.2,-1.35,0,1.08,"",["#F8EDF2","#F2AFC4"]],["portal",1.05,-1.45,0,1,"","#A6D3E8"],["portal",1.75,-1.4,0,.85,"","#A79CCB"],["baloes",-.55,-1.15,0,.88,"",["#F29BB2","#A98BD0","#A9E0C4","#F6E39A"]],["cacho",1.55,-1.1,0,.9,"",["#A98BD0","#F6E39A","#8FC8EA"]],["comoda",0,-.45,0,1.18,"",["#F2A7A9","#CAA869"]],It(-.2,-.45,.95,["#F6C6CE","#A9E0D4","#F6E39A","#A98BD0","#F29BB2"]),St(.35,-.4,.55),dn(-.95,-.1,.95,"#DCD0EE"),vt(-.95,-.15,.85,["#F28A5C","#F6C945","#F2A7A9","#F3C1C4"]),dn(.98,-.15,1.12,"#D9CDEF"),St(.98,-.15,.55),dn(1.6,.12,.75,"#A9E0C4"),dn(-1.6,.05,.75,"#E6D3EE"),po(-1.6,.05,15,.6),po(.45,.25,-15,.7),["neon",1.75,-1.25,0,.8,"1",null,1.1]]),Qt("k-safari","saf\xE1ri aquarela",ea,"CloEELxO2h8",10,"sala",{painel:"#F4F1EA"},[["tapete",0,.1,0,1.6,"",["#5E8A45","#4F7A3A"]],["portal",-1.05,-1.45,0,1,"","#D9A98A"],["redondo",0,-1.35,0,1.08,"",["#F6F3EC","#D9C4A2"]],["portal",1.15,-1.45,0,.9,"","#C99678"],["coluna",-1.7,-1.05,0,1,"",["#9DAA62","#F4C9A8","#A9DCC6"]],["cacho",-1.25,-.95,0,.8,"",["#A9DCC6","#8A6250","#A9DCC6"]],["coluna",1.75,-1.05,0,1,"",["#F4C9A8","#9DAA62","#8A6250"]],["madeira",.15,-.55,0,.62,"","#B98352"],It(0,-.55,.9,[vn,"#A9DCC6","#6E9A4C","#F2A66C","#6E9A4C"]),po(.5,-.5,-20,.5,["#A9642F","#D9A24C"]),dn(-.95,-.4,1.15,"#C6E3D8"),Yt(-.95,-.4,1.05,["#F2A66C","#F6D9A8","#E58A3C"]),dn(-.5,-.05,.82,"#C6E3D8"),St(-.5,-.05,.55,"#6E9A4C"),$t(.15,.2,1.1),po(-1.3,.35,25,1.25,["#C9793C","#E9B87A"]),["acrilico",1,.05,0,.72,"",et],St(1,.05,.6,"#A9DCC6"),$t(1.75,.2,.8)]),Qt("k-rei","azul e dourado de rei",ea,"CloAAH3uDAV",15,"sala",{painel:"#2B3F86",balao:"#2B62B8",mesa:"#4B5FB0"},[["chuva",0,-1.8,0,1.15,"",["#24304E",et]],["redondo",1.05,-1.3,0,1,"",["#3B4FA0","#CAA869"]],["portal",-.45,-1.5,0,.95,"","#4B5FB0"],["redondo",-.45,-1.38,0,.72,"",["#EEE9E0","#CAA869"]],["baloes",-.35,-1.12,0,.95,"",["#2B62B8","#3E7CD0","#CAA869","#CAA869"]],["cacho",2,-1.05,0,.85,"",["#2B62B8","#CAA869","#2B62B8"]],["madeira",-.5,-.65,0,.6,"","#9A6A3C"],...[-.92,-.08].map(i=>vt(i,-.7,.85,["#5E8A45","#6E9A4C","#5E8A45","#EDE6D8"])),It(-.5,-.65,.8,[vn,"#4B78C9","#CAA869","#CAA869",et]),dn(.55,-.2,.9,"#4B5FB0"),St(.55,-.2,.55,"#CAA869"),dn(1.3,-.15,1.12,"#5066BC"),St(1.3,-.15,.65,"#CAA869"),["escadinha",-1.85,-.75,14,.95],["tapete",0,.4,0,1.3,"","#D8CDB8"],$r(-1.15,.35,12,.75,"1")]),Qt("k-doce","festa de doces",ea,"C9aBiCsJQD1",17,"madeira",{painel:"#8FD8E4"},[["redondo",-.65,-1.3,0,1,"",["#7FD6E2","#F7A8C4"]],["redondo",.8,-1.35,0,1,"",["#F7E36A","#F0609C"]],["cacho",-1.25,-1.05,0,.9,"",["#F9C1D9","#FBEEA0","#F9C1D9"]],["coluna",1.75,-1,0,1,"",["#A9E5C6","#3E9BDC","#A77BE0"]],["cacho",1.2,-.95,0,.85,"",["#A77BE0","#FBEEA0","#F9C1D9"]],dn(0,-.2,1.15,"#F2C27A"),It(0,-.2,.85,["#F9A8C8","#BFF0D8","#F7E36A","#8FD8E4","#F0609C"]),["cilpoa",-.95,-.1,0,.95,"",["#F58AB4",et]],St(-.95,-.1,.6),["cilpoa",1.15,-.05,0,.9,"",["#F9A8C8","#FBEEA0"]],St(1.15,-.05,.55),...Ke(i=>["acrilico",i,-.42,0,.95],.56),...Ke(St,.56,-.42,.6),dn(-1.45,-.55,.9,"#A9E5C6"),vt(-1.45,-.6,.85,["#F7E36A","#8FD8E4",et,"#A9E5C6"]),["escadinha",-2.05,-.7,14,.9],$r(.55,.4,-8,.7,"7"),["presente",-.45,.4,12,.8]]),Qt("e-lounge","lounge de madeira",Lu,"Dd30npwoGBd",9,"cortinas",{flor:"#F6C945"},[["banco",0,-1,0,1.1,"",["#B0692F","#C9241E","#F4F1EA"]],["banco",-1.55,-.05,62,1,"",["#B0692F","#C9241E","#F4F1EA"]],["banco",1.55,-.05,-62,1,"",["#B0692F","#F4F1EA","#C9241E"]],["madeira",0,.15,0,.48,"","#A05A2A"],Yt(0,.15,1.1,["#F6C945",et,"#CFE0D4"]),["bancada",0,-1.85,0,1.15,"",["#F4F4F2","#E3E3E0",wp]],...Ke($t,1.9,-1.35,1.4),["varal",0,-1.2],Es(.15,1)]),Qt("e-salao","sal\xE3o vermelho e azul",Lu,"Dd30npwoGBd",19,"sala",{cadeira:et},[["parede",0,-2,0,1.15,"",["#24375A","#C9241E"]],["baloes",-.1,-1.75,0,1.1,"",["#D3281F",et,"#D3281F",et]],...[[-1.75,-.05,"#C9241E"],[0,.15,"#24375A"],[1.75,-.05,"#C9241E"],[-1.05,1.5,"#24375A"],[1.05,1.5,"#C9241E"]].map(([i,e,t],n)=>["convidados",i,e,n*17,.82,"",[t,"#F6C945",et,"#C9241E",et]])]),Qt("e-jantar","mesas claras com flor tropical",Lu,"Dd30npwoGBd",16,"noite",{cadeira:et,mesa:"#D9DCE4"},[["bancada",0,-1.65,0,1.15,"",["#B3161B","#C9241E","#8E1418"]],vt(0,-1.65,1.45,["#D3281F","#F6A12F","#F6C945",Jr]),...Ke(fn,.65,-1.55,1.2),...[[-1.55,.1],[1.55,.1],[0,1.35]].map(([i,e],t)=>["convidados",i,e,t*20,.95,"",[null,"#D3281F","#F6A12F","#F6C945",et]]),...Ke($t,2.35,-1.3,1.4),["varal",0,-.6]]),Qt("a-rosa","70 anos em rosa antigo",Rp,"CjIfe0AuCCP",2,"sala",{painel:"#D9A0A2",flor:"#E9A9A6"},[["parede",0,-1.5,0,1.05],["pendentes",-.1,-.9,0,.95,"",["#E9A9A6","#F6DDD6"]],["madeira",0,-.6,0,1.05,"","#7A3A24"],It(-.05,-.6,.85,["#FBF4EA","#EBC9A8","#E0607E","#E9A9A6","#E0607E"]),vt(-.75,-.65,1.05,["#E9A9A6","#F6DDD6","#F0C08C","#C98B6E"]),vt(.9,-.6,1.1,["#E9A9A6","#F6DDD6","#E07A6C","#C98B6E"]),...Ke(St,.42,-.4,.75,"#E0408A"),["malas",0,.05,0,.75,"",vn],$t(0,.05,.8),["acrilico",1.75,-.45,0,.9],Yt(1.75,-.45,1.1),$r(-1.55,.1,12,.75,"70"),Es(.55,.95)]),Qt("a-ouro","bodas de ouro",Rp,"CWqwgEBPRqB",7,"noite",{painel:"#E9D9BC",flor:"#E3A48E"},[["chuva",-.02,-1.65,0,1.2,"",["#D9C4B4",et]],["bancada",0,-.7,0,1.12,"",["#CDBB98","#D6C6A6","#D8C9AA"]],It(0,-.7,.95,["#FBF4EA","#D9A07E","#F6EBDD","#F6EBDD","#CAA869"]),...Ke(vt,.85,-.75,1.2,["#E3A48E","#F2D5C4","#D98070"]),...Ke(St,.41,-.52,.85),$r(1.65,.05,-14,.85,"50"),Ln(-.6,0,.8),$t(-1.7,-.4,1.2),$t(.55,.05,.85),["velas",-1.25,.1,0,1.2],["malas",-1.75,.3,10,.75,"",vn]])],Ip=[Qt("f-lavanda","lavanda e cilindros de madeira",cn,"DcQizyIkYb6",1,"jardim.2",{},[["cupulas",-.55,-.85,0,1,"",mo],["cupulas",1.35,-.9,0,.98,"",mo],["tronco",-.35,-.4,0,1.15],It(-.35,-.4,1.2,Nu),["bancada",1.15,-.75,0,.92,"",["#C79A5E","#B58850","#D3A768"]],["fileira",1.15,-.85,0,1.15],fn(.75,-.55),fn(1.5,-.55),["tronco",-1.3,-.35,0,.85],Yt(-1.3,-.35,1.45),Ln(-1.65,.2,1.05),["tronco",.42,.05,0,.68],fn(.42,.05),["velas",-.75,.35,0,1.4],["velas",.05,.35,40,1.3]]),Qt("f-pink","rosa pink na mesa ripada",cn,"DdCMIAZoInV",3,"sala",{painel:"#F6EDDC",flor:"#D9327C"},[...hi(),...bi(es),["ripadona",0,-.7,0,1.08],It(0,-.72,1.25,[et,vn,"#F08AB4","#F6B6CF","#F08AB4"]),["fileira",0,-.45,0,.42,"",["#F6B6CF",et,"#D9327C"]],...Ke(vt,.82,-.78,1.12,Cp),...Ke(St,.51,-.5,.7,"#F08AB4"),...Ke(i=>["ripada",i,-.4,0,1.05,"","#8F5230"],1.72),...Ke(vt,1.72,-.45,1.18,Cp),["acrilico",-1.2,.1,0,.7],["velas",-1.2,.1]]),Qt("f-mar","arco branco na praia",cn,"DZc7XxwjkGx",6,"praia.1",{flor:et},[["arcoflor",0,-1.2,0,1.08],["madeira",0,-1.05,0,.5,"","#6B3B22"],Yt(0,-1.05),["croche",0,-.25,0,.95],["passarela",0,1.5,0,1,"","#F1E4CC"],...[.6,1.5].flatMap(i=>Ke(e=>["cadeiras",e,i],1.75)),...Ke($t,1.25,-.95,.95),...Ke(Ln,1.7,-.75,.9)]),Qt("f-serenity","azul serenity",cn,"DOQnr71jofO",5,"sala",{painel:"#F7F4EC",flor:"#8FB4DA"},[...hi(),...bi(es),["madeira",0,-.75,0,1.05],It(.05,-.78,1.1,[et,vn]),vt(-.65,-.82,1.15,Bc),vt(.75,-.82,1.15,Bc),St(-.28,-.58),St(.42,-.58),["vime",-1.6,-.25,0,1.1],vt(-1.6,-.3,.95,Bc),$t(-.25,.1,1.25),["estante",.72,-.15,0,.5],["vime",1.6,-.2,0,1.25],vt(1.6,-.25,1.05,Bc),["malas",1.35,.4,-8,.9],["croche",.9,.85,0,.85]])];var Uu=new Map,_o=!0,qu=i=>{_o=i},Ui=(i,e=1.35)=>{if(!_o)return _e("#E4DCCB",{roughness:.35});let t=new En({color:i});return t.color.multiplyScalar(e),t},Bu,ss=(i,e,t=.9,n=.5)=>{if(!_o)return null;if(!Bu){let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fff"),l.addColorStop(.18,"#ffffff88"),l.addColorStop(.5,"#ffffff1c"),l.addColorStop(1,"#fff0"),o.fillStyle=l,o.fillRect(0,0,64,64),Bu=new _i(a)}let s=new Pt().setFromPoints(i),r=new Vs(s,new xs({map:Bu,color:e,size:t,opacity:n*.5,transparent:!0,blending:ja,depthWrite:!1}));return r.raycast=()=>{},r.renderOrder=5,r.userData.halo=n,r},Mn=(i,e,t,n,s=1)=>{if(!_o)return null;let r=new Jt;return r.position.set(i,e,t),r.userData.pl={cor:n,f:s},r},_e=(i,e={})=>{let t=i+JSON.stringify(e);return Uu.has(t)||Uu.set(t,new zn({color:i,roughness:.72,...e})),Uu.get(t)},Dp="#8A4F2B",kc="#B98352",is="#C9A263",zt="#FBF8F2",Gc="#4F6B3C",Hc="#6F8A55",Oc=()=>_e("#ffffff",{transparent:!0,opacity:.25,roughness:.05,metalness:.1}),Cs=()=>_e(is,{metalness:.75,roughness:.32}),ws=i=>_e(i,Xc(i)?{roughness:.4}:{metalness:.75,roughness:.32}),Xe=(...i)=>{let e=new Ft;return i.flat(9).filter(Boolean).forEach(t=>e.add(t)),e},Jg=new yt,Xc=i=>new Ge(i).getHSL({}).l>.82,Je=(i,e,t=0,n=0,s=0,r)=>{let a=new ht(i,e);return a.position.set(t,n,s),r&&a.scale.set(...Array.isArray(r)?r:[r,r,r]),a.castShadow=a.receiveShadow=!0,a},ft=(i,e,t,n=0,s=0,r=0,a=i,o=40)=>Je(new Un(a,i,e,o),t,n,s+e/2,r),Oe=(i,e,t,n,s=0,r=0,a=0)=>Je(new yn(i,e,t),n,s,r+e/2,a),Wu=7,ke=()=>(Wu=Wu*16807%2147483647)/2147483647,$g=i=>{Wu=i*7919+13},ei=(i,e)=>"#"+new Ge(i).multiplyScalar(e).getHexString(),Rn=(i,e)=>"#"+new Ge(i).lerp(new Ge("#fff"),e).getHexString(),rs=(()=>{let i=[];for(let t=0;t<3;t++){let s=.3+t*.32;for(let r=0;r<5;r++){let a=new sn(.46,6,3,0,Math.PI*2,0,Math.PI*.55);a.scale(.95,.34,.95),a.rotateX(-.95+t*.32),a.translate(0,.5-t*.2,s*.72),a.rotateY(r/5*Math.PI*2+t*.6),i.push(a)}}let e=new sn(.3,8,6);return e.translate(0,.42,0),i.push(e),Iu(i.map(t=>t.toNonIndexed()))})(),as=(()=>{let i=new sn(1,6,5);return i.scale(.3,.05,1),i.translate(0,0,.9),i})(),hn=new sn(1,20,14),Xu=new Un(1,1,.12,24).rotateX(Math.PI/2),Vc=new R,Kg=new yt,e5=new R,Fp=new _t,Wc=new R(0,1,0);function Lt(i,e,t,n){let s=new Yn(i,e,t.length),r=new Ge;return t.forEach((a,o)=>{Fp.compose(a.p,a.q||Kg.identity(),e5.setScalar(a.s)),s.setMatrixAt(o,Fp),n&&s.setColorAt(o,r.set(n[o%n.length]).multiplyScalar(.93+ke()*.1))}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s}function ts(i,e,t=0,n=26,s=.8,r=26){let a=[],o=[];for(let c=0;c<n;c++){let h=c*2.39996,u=1-(c+.5)/n*1.15,d=Math.sqrt(Math.max(0,1-u*u));Vc.set(Math.cos(h)*d,u*s,Math.sin(h)*d),a.push({p:Vc.clone().multiplyScalar(i),q:new yt().setFromUnitVectors(Wc,Vc.clone().normalize()),s:i*(.3+ke()*.13)})}for(let c=0;c<r;c++){let h=ke()*6.283,u=-.35+ke()*.9,d=new yt().setFromEuler(new Rt(-u,h,0,"YXZ"));o.push({p:new R(Math.sin(h),0,Math.cos(h)).multiplyScalar(i*.45).setY(i*(-.1+ke()*.4)),q:d,s:i*(.42+ke()*.25)})}let l=Xe(Lt(rs,_e("#fff",{roughness:.85}),a,e),r?Lt(as,_e("#fff",{roughness:.8}),o,[Gc,Hc,"#5E7A48"]):null);return l.position.y=t,l}function t5(i,e=0,t=34){let n=[];for(let r=0;r<t;r++){let a=r*2.4,o=.2+ke()*1.1;for(let l=0;l<4;l++){let c=l/4,h=o-c*1.5;n.push({p:new R(Math.sin(a),0,Math.cos(a)).multiplyScalar(i*(.1+c*.75)).setY(i*(Math.sin(o)*c*.9-c*c*.55+.1)),q:new yt().setFromEuler(new Rt(-h,a,0,"YXZ")),s:i*.2})}}let s=Lt(as,_e("#fff",{roughness:.85}),n,["#4E7A35","#6B9A48","#3F662C"]);return s.position.y=e,s}function Ou(i,e,t=.15,n=1){let s=new oi(i),r=Math.round(s.getLength()/(t*.92)*n),a=[];for(let o=0;o<r;o++){let l=s.getPointAt((o+.5)/r),c=s.getTangentAt((o+.5)/r);for(let h=0;h<5;h++){let u=h*1.257+o*.7,d=t*(.55+ke()*.75),f=new R(-c.y,c.x,0).normalize(),p=new R(0,0,1),x=t*(.62+ke()*.5);a.push({p:l.clone().addScaledVector(f,Math.cos(u)*x).addScaledVector(p,Math.sin(u)*x),s:d})}}return Lt(hn,_e("#fff",{roughness:.28}),a,go(e,a.length))}var go=(i,e)=>Array.from({length:e},()=>i[Math.floor(ke()*i.length)]),ns=(i,e=.06)=>{let t=new Ws(i,{depth:e,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:40});return t.translate(0,0,-e/2),t},ta=(i,e)=>{let t=new wn,n=i/2;return t.moveTo(-n,0),t.lineTo(-n,e-n),t.absarc(0,e-n,n,Math.PI,0,!0),t.lineTo(n,0),t.closePath(),t},n5=(i,e,t)=>{let n=ta(i,e),s=new Bn,r=i/2-t;return s.moveTo(-r,0),s.lineTo(-r,e-i/2),s.absarc(0,e-i/2,r,Math.PI,0,!0),s.lineTo(r,0),s.closePath(),n.holes.push(s),n},zc=i=>[Oe(.5,.03,.4,i,0,0,-.12)];function Op(i,e,t,n){let s=[],r=Math.round(i/.085),a=Math.round(e/.085);for(let o=0;o<r;o++)for(let l=0;l<a;l++)s.push({p:new R((o-(r-1)/2)*.085,n+.03,(l-(a-1)/2)*.085),s:.03});return Lt(hn,_e("#fff",{roughness:.5}),s,t)}var zu=(i,e,t,n,s,r)=>{let a=Xe(ft(i*.5,.02,Cs(),0,0,0),ft(.02,e,Cs(),0,0,0,.012,12),ft(i,.018,Cs(),0,e,0),Op(i*1.25,i*1.25,r,e+.015));return a.position.set(t,s,n),a},i5=(i,e=0,t=4,n=.26)=>{let s=new Ft,r=e;s.add(ft(n*1.12,.03,Cs(),0,r,0)),r+=.03;for(let a=0;a<t;a++){let o=n*(1-a*.2),l=.17,c=new he,h=[];h.push(new he(0,0),new he(o,0),new he(o,l-.02),new he(o-.006,l-.006),new he(o-.02,l),new he(0,l)),s.add(Je(new Yi(h,48),_e(i[a%i.length],{roughness:.6}),0,r,0)),r+=l}return[s,r]},Lp=i=>{let e=_e(i,{roughness:.5}),t=new Ft;t.add(Oe(.4,.04,.4,e,0,.44,0));for(let[n,s]of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])t.add(ft(.016,s<0?.92:.44,e,n,0,s,.016,8));for(let n=-2;n<=2;n++)t.add(ft(.009,.38,e,n*.068,.48,-.17,.009,6));return t.add(Oe(.38,.05,.03,e,0,.87,-.17),Oe(.36,.05,.36,_e(zt),0,.48,0)),t},ku=(i,e,t,n)=>Xe(ft(.004,n,_e("#3b2a20"),i,e+.16,t,.004,5),Je(new sn(.05,12,10),Ui("#FFDA94"),i,e+.06,t),ss([new R(i,e+.06,t)],"#FFB95E",2.1,.55),Mn(i,e,t,"#FFC27A",.5),...Array.from({length:8},(s,r)=>{let a=new ht(new Jn(.1,.006,5,20,Math.PI),_e(kc));return a.position.set(i,e+.06,t),a.rotation.set(0,r*Math.PI/8,Math.PI/2),a})),Vu=new Map;function zp(i,e){let t=new Uc,n=[],s=0;for(let r of i){if(r===" "){s+=300;continue}let a=Du.d[r]||Du.d[r.toUpperCase()];if(a){Vu.has(r)||Vu.set(r,t.parse(`<svg><path d="${a[0]}"/></svg>`).paths.flatMap(o=>o.toShapes()));for(let o of Vu.get(r))n.push([o,s]);s+=a[1]}}return{sh:n,w:s||1,k:e/700}}var Np=(i,e,t,n)=>{let{sh:s,w:r,k:a}=zp(i,e),o=new Ft,l=new Ft,c=[],h=_e(t[0]),u=Ui(t[1]);for(let[f,p]of s){l.add(Je(new Ws(f,{depth:120,bevelEnabled:!1,curveSegments:14}),h,p,0,0));let x=Math.max(10,Math.round(f.getLength()/95)),g=f.getSpacedPoints(x).map(m=>({p:new R(m.x+p,m.y,126),s:16}));l.add(Lt(hn,u,g)),g.forEach(m=>c.push(new R((m.p.x-r/2)*a,m.p.y*a,m.p.z*a+.01)))}l.scale.setScalar(a),l.position.x=-r*a/2,o.add(l);let d=ss(c,t[1],.42,.3);if(d){let f=r*a;o.add(d,...f>1.6?[Mn(-f/3,e*.5,.4,t[1],1),Mn(f/3,e*.5,.4,t[1],1)]:[Mn(0,e*.5,.4,t[1],1.1)])}return o},s5=(i,e,t)=>{let{sh:n,w:s,k:r}=zp(i,e),a=new Ft,o=[],l=[];for(let[u,d]of n)for(let f of[u,...u.holes]){let p=Math.max(14,Math.round(f.getLength()/42)),x=f.getSpacedPoints(p).slice(0,-1).map(g=>new R((g.x+d-s/2)*r,g.y*r+.05,.02));o.push(new On(new oi(x,!0,"centripetal"),p*3,.0105,6,!0));for(let g=0;g<x.length;g+=2)l.push(x[g])}if(o.length){let u=Je(Iu(o),Ui(t[0],1.5));u.castShadow=!1,a.add(u)}{let u=Oe(s*r+.14,e+.14,.008,new zn({color:"#fff",transparent:!0,opacity:.07,roughness:.3,depthWrite:!1}));u.castShadow=!1,u.receiveShadow=!1,a.add(u)}let c=ss(l,t[0],.34,.2),h=s*r;return c&&a.add(c,...h>1.6?[Mn(-h/3,e*.6,.35,t[0],1),Mn(h/3,e*.6,.35,t[0],1)]:[Mn(0,e*.6,.35,t[0],1.2)]),a};function Gu(i,e,t=0,n=.15,s=0){let r=[],a=[],o=Math.round(i/n*(s?9:6));for(let c=0;c<o;c++){let h=(ke()-.5)*i,u=ke()*Math.PI,d=n*(.55+ke()*.55),f=Math.sin(u)*d*(s?1.5:1),p=Math.cos(u)*d;r.push({p:new R(h,f+n*.2,p),q:new yt().setFromUnitVectors(Wc,new R((ke()-.5)*.5,f+.05,p+.04).normalize()),s:n*(.42+ke()*.2)})}for(let c=0;c<o*.7;c++){let h=(ke()-.5)*i*1.04,u=ke()*6.283;a.push({p:new R(h,n*(.1+ke()*.6),0),q:new yt().setFromEuler(new Rt(-.2-ke()*1.1,u,0,"YXZ")),s:n*(.5+ke()*.35)})}let l=Xe(Lt(rs,_e("#fff",{roughness:.85}),r,go([e[0],e[0],e[1],e[2]],40)),Lt(as,_e("#fff",{roughness:.8}),a,[Gc,Hc,"#5E7A48"]));return l.position.y=t,l}var Wt={janelas:{n:"entrada com janelas",g:"fundo",larg:3.1,faz:i=>{let e=_e(i[4]),t=_e(i[3],{side:Ht,roughness:.95}),n=Xe(),s=[],r=[];for(let o of[-1,1]){let l=Xe(Oe(.06,2.3,.06,e,-.4),Oe(.06,2.3,.06,e,.4),[.45,1.05,1.65,2.24].map(d=>Oe(.8,.05,.05,e,0,d)),Oe(.04,1.85,.04,e,0,.45),Oe(.92,.3,.3,e,0,0,.12)),c=Gu(.85,[i[0],i[1],i[2]],.34,.12);c.position.z=.14,l.add(c),l.position.set(o*1.12,0,.06),l.rotation.y=-o*.38,n.add(l);let h=new Zt(1,1,26,24),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d)+.5,p=1-(u.getY(d)+.5),x=p<.62?Math.pow(1-p/.62,1.5)*.72+.1:.1+(p-.62)*.3;u.setXYZ(d,o*(.76-f*x*.95),2.24*(1-p),Math.sin(f*34)*.022+.05)}h.computeVertexNormals(),n.add(Je(h,t))}n.add(Oe(1.6,.05,.05,e,0,2.22));let a=Gu(1.5,[i[0],i[1],i[2]],2.28,.13);a.position.z=.08,n.add(a);for(let o=0;o<15;o++){let l=-.72+o*.103,c=2+o*5%5;for(let h=0;h<c;h++)r.push({p:new R(l,2.16-h*.075,.13),s:.034})}return n.add(Lt(rs,_e("#fff"),r,[i[0],i[1]])),n}},arcoflor:{n:"arco de flores",g:"fundo",larg:1.9,faz:i=>{let e=[],t=[],n=new oi([[-.8,0],[-.82,.8],[-.78,1.5],[-.5,2.1],[0,2.32],[.5,2.1],[.78,1.5],[.82,.8],[.8,0]].map(s=>new R(s[0],s[1],0)));for(let s=0;s<230;s++){let r=n.getPointAt((s+.5)/230),a=ke()*6.283,o=.06+ke()*.07,l=new R(Math.cos(a)*o,Math.sin(a)*o*.7,Math.sin(a)*o);t.push({p:r.clone().add(l),q:new yt().setFromUnitVectors(Wc,l.clone().normalize().add(new R(0,.2,.5)).normalize()),s:.062+ke()*.03})}for(let s=0;s<200;s++){let r=n.getPointAt(ke()),a=new yt().setFromEuler(new Rt(ke()*6,ke()*6,0));e.push({p:r,q:a,s:.1+ke()*.06})}return Xe(Lt(rs,_e("#fff",{roughness:.85}),t,go([i[0],i[0],i[1],i[2]],40)),Lt(as,_e("#fff",{roughness:.85}),e,[Gc,Hc,"#5E7A48"]))}},argola:{n:"aro com flores",g:"fundo",larg:2,faz:i=>{let e=ws(i[3]),t=Xe(Je(new Jn(.95,.018,10,90),e,0,1.28,0),ft(.016,.5,e,-.3,0,0),ft(.016,.5,e,.3,0,0),Oe(.9,.02,.4,e)),n=[],s=[];for(let r=0;r<95;r++){let a=1.15+ke()*2.1,o=1-Math.abs(a-2.2)/1.2,l=.95+(ke()-.5)*.34*o;n.push({p:new R(Math.cos(a)*l,1.28+Math.sin(a)*l,.05+ke()*.12*o),q:new yt().setFromEuler(new Rt(1.2+ke()*.5,0,ke()-.5)),s:.045+ke()*.035})}for(let r=0;r<130;r++){let a=.95+ke()*2.6;s.push({p:new R(Math.cos(a)*.95,1.28+Math.sin(a)*.95,0),q:new yt().setFromEuler(new Rt(ke()*6,ke()*6,0)),s:.11+ke()*.08})}return t.add(Lt(rs,_e("#fff",{roughness:.85}),n,go([i[0],i[0],i[1],i[2]],30)),Lt(as,_e("#fff",{roughness:.85}),s,[Gc,Hc,"#5E7A48"]),ku(.1,1.3,.02,.78),ku(.36,1.1,.02,.92)),t}},chuva:{n:"cortina de LED",g:"letreiro e luz",larg:3.2,faz:i=>{let e=new Zt(3.2,2.7,150,1),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,Math.sin(t.getX(s)*21)*.04);e.computeVertexNormals();let n=[];for(let s=0;s<27;s++)for(let r=0;r<21;r++)n.push({p:new R(-1.56+s*.12,.1+r*.125+s%3*.04,.085),s:.0155});return Xe(Je(e,_e(i[0],{side:Ht,roughness:.9}),0,1.35,0),Lt(hn,Ui(i[1]),n),ss(n.map(s=>s.p),i[1],.4,.42),Mn(-.8,1.5,.55,i[1],.8),Mn(.8,1.5,.55,i[1],.8))}},ripadona:{n:"mesa ripada grande",g:"mesas",larg:2.5,topo:.87,faz:i=>{let e=_e(i[0],{roughness:.5}),t=Xe(Oe(2.5,.09,.75,e,0,.78,0));for(let n of[1,-1])for(let s=0;s<17;s++){let r=(s-8)/8,a=Oe(.052,.82,.022,e);a.position.set(r*.97,.39,n*.2),a.rotation.set(-n*.14,0,r*.13),t.add(a)}return t.add(Oe(1.9,.05,.3,_e(ei(i[0],.5)),0,.7,0)),t}},espelhada:{n:"mesa espelhada",g:"mesas",larg:2,topo:.8,faz:i=>{let e=_e(i[0],{metalness:.55,roughness:.16}),t=_e(Rn(i[0],.4),{metalness:.4,roughness:.25}),n=Xe(Oe(2,.035,.62,e,0,.765,0),Oe(1.9,.1,.54,e,0,.665,0));for(let[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let a=new oi([[0,.7],[.05,.52],[-.01,.25],[.02,.06],[.07,0]].map(o=>new R(s*(.88+o[0]),o[1],r*(.24+o[0]*.6))));n.add(Je(new On(a,20,.026,8),t))}return n}},pedestal:{n:"mesa redonda antiga",g:"mesas",larg:1.1,topo:.78,faz:i=>{let e=_e(i[0],{roughness:.4}),t=Xe(ft(.55,.04,e,0,.74,0,.55,56),Je(new Yi([[.05,.2],[.09,.26],[.05,.34],[.045,.46],[.085,.56],[.05,.66],[.12,.74]].map(n=>new he(...n)),28),e));for(let n=0;n<3;n++){let s=n/3*6.283+.5,r=new oi([[.04,.3],[.18,.25],[.3,.08],[.4,.025]].map(a=>new R(Math.sin(s)*a[0],a[1],Math.cos(s)*a[0])));t.add(Je(new On(r,16,.028,8),e))}return t}},tronco:{n:"cilindro de madeira",g:"mesas",larg:.9,topo:.85,faz:i=>{let e=_e(i[0],{roughness:.6}),t=[],n=Xe(ft(.42,.11,e,0,.74,0,.42,56),ft(.31,.74,_e(ei(i[0],.72)),0,0,0,.31,48));for(let s=0;s<34;s++){let r=s/34*6.283,a=Oe(.045,.73,.03,e);a.position.set(Math.sin(r)*.32,.37,Math.cos(r)*.32),a.rotation.y=r,n.add(a)}return n}},carretel:{n:"mesa de vime alta",g:"mesas",larg:.85,topo:.82,faz:i=>{let e=_e(i[0],{roughness:.85}),t=Xe(ft(.4,.03,e,0,.79,0,.4,48),[0,.42,.78].map((a,o)=>Je(new Jn(o===1?.215:.33+(o?.05:0),.013,8,48).rotateX(Math.PI/2),e,0,a+.01,0))),n=26,s=new R,r=new R;for(let a of[1,-1])for(let o=0;o<n;o++){let l=o/n*6.283;s.set(Math.sin(l)*.33,.01,Math.cos(l)*.33),r.set(Math.sin(l+a*1.9)*.37,.79,Math.cos(l+a*1.9)*.37);let c=Je(new Un(.0065,.0065,s.distanceTo(r),5),e);c.position.copy(s).lerp(r,.5),c.quaternion.setFromUnitVectors(Wc,r.clone().sub(s).normalize()),t.add(c)}return Xe(t)}},comoda:{n:"c\xF4moda",g:"mesas",larg:1.2,topo:.9,faz:i=>{let e=new wn;e.moveTo(-.5,.12),e.bezierCurveTo(-.5,.3,-.62,.45,-.58,.62),e.quadraticCurveTo(-.54,.78,-.54,.86),e.lineTo(.54,.86),e.quadraticCurveTo(.54,.78,.58,.62),e.bezierCurveTo(.62,.45,.5,.3,.5,.12),e.closePath();let t=_e(i[0],{roughness:.45}),n=ws(i[1]),s=_e(ei(i[0],.8)),r=Xe(Je(ns(e,.42),t),Oe(1.24,.04,.52,t,0,.87,0));for(let a of[.36,.6])r.add(Oe(1.06,.008,.01,s,0,a,.225));for(let a of[.24,.48,.72])for(let o of[-.27,.27])r.add(Je(hn,n,o,a,.235,[.038,.016,.016]));for(let[a,o]of[[-.44,-.15],[.44,-.15],[-.44,.15],[.44,.15]])r.add(ft(.018,.14,t,a,0,o,.035,10));return r}},bancada:{n:"balc\xE3o",g:"mesas",larg:2.1,topo:1,faz:i=>{let e=_e(i[0],{roughness:.5}),t=_e(i[1]),n=Xe(Oe(2,.94,.55,e),Oe(2.12,.05,.66,_e(i[2],{roughness:.5}),0,.94,0));for(let s of[-.66,0,.66])n.add(Oe(.54,.025,.02,t,s,.16,.28),Oe(.54,.025,.02,t,s,.78,.28),Oe(.025,.645,.02,t,s-.54/2,.16,.28),Oe(.025,.645,.02,t,s+.54/2,.16,.28));return n}},buque:{n:"vaso de mesa com flores",g:"bal\xF5es e flores",larg:.6,pousa:1,faz:i=>Xe(Je(new Yi([[0,0],[.07,0],[.068,.015],[.035,.04],[.05,.12],[.072,.22],[.05,.31],[.075,.37]].map(e=>new he(...e)),28),Xc(i[3])?_e(i[3],{roughness:.3}):ws(i[3])),ts(.27,[i[0],i[1],i[2]],.5,52,.92,44))},fileira:{n:"fileira de flores",g:"bal\xF5es e flores",larg:1.6,pousa:1,faz:i=>Gu(1.55,[i[0],i[1],i[2]],.1,.17,1)},cupulas:{n:"lumin\xE1rias de vime",g:"bal\xF5es e flores",larg:2.8,teto:1,faz:i=>{let e=_e(i[2],{roughness:.85,side:Ht}),t=new Ft,n=[],s=[];for(let r=0;r<420;r++){let a=-1.4+ke()*2.8,o=new yt().setFromEuler(new Rt(1.2+ke()*.6,ke()*6.28,0,"YXZ"));n.push({p:new R(a,2.66-ke()*.34,(ke()-.5)*.5),q:o,s:.055+ke()*.055})}return[[-.9,2,.05],[0,1.9,-.05],[.9,2.02,.05]].forEach(([r,a,o],l)=>{let c=new Ft;for(let h=0;h<22;h++){let u=h/22*6.283,d=new oi([[.05,.3],[.07,.24],[.2,.16],[.29,.05],[.31,0]].map(f=>new R(Math.sin(u)*f[0],f[1],Math.cos(u)*f[0])));c.add(Je(new On(d,8,.0055,4),e))}for(let[h,u]of[[.31,0],[.265,.08],[.2,.16],[.075,.235],[.05,.3]])c.add(Je(new Jn(h,.009,6,40).rotateX(Math.PI/2),e,0,u,0));c.add(ft(.004,.5,_e("#3b2a20"),0,.3,0,.004,5),Je(new sn(.055,12,10),Ui("#FFDA94"),0,.07,0)),_o&&c.add(ss([new R(0,.07,0)],"#FFB95E",2.4,.55),Mn(0,-.02,0,"#FFC27A",.9)),c.position.set(r,a,o),t.add(c);for(let h=0;h<9;h++)s.push({p:new R(r+.17+ke()*.1,a+.34-h*.05,o+.14),s:.042})}),t.add(Lt(as,_e("#fff",{roughness:.85}),n,["#4E7A35","#6B9A48","#3F662C"]),Lt(rs,_e("#fff"),s,[i[0],i[1]])),t}},pampas:{n:"capim dos pampas",g:"bal\xF5es e flores",larg:.8,faz:i=>{let e=[],t=_e(i[1],{roughness:.8}),n=Xe(Je(new Yi([[0,0],[.1,0],[.15,.12],[.13,.26],[.06,.4],[.05,.5],[.07,.56]].map(s=>new he(...s)),28),t));for(let s=0;s<11;s++){let r=s*2.4,a=.16+ke()*.26,o=1+ke()*.45,l=new xi(new R(0,.5,0),new R(Math.sin(r)*a*.3,.5+o*.7,Math.cos(r)*a*.3),new R(Math.sin(r)*a*1.5,.45+o,Math.cos(r)*a));n.add(Je(new On(l,10,.005,4),_e(ei(i[0],.8))));for(let c=0;c<90;c++){let h=.42+c/90*.58,u=l.getPointAt(h),d=Math.sin((h-.42)/.58*Math.PI)*.6+.3,f=new yt().setFromEuler(new Rt(-.9+ke()*.5,ke()*6.283,0,"YXZ"));e.push({p:u,q:f,s:.055*d})}}return n.add(Lt(as,_e("#fff",{roughness:1}),e,[i[0],Rn(i[0],.25),ei(i[0],.9)])),n}},cerejeira:{n:"cerejeira",g:"bal\xF5es e flores",larg:1.6,faz:i=>{let e=_e(i[2],{roughness:.9}),t=Xe(ft(.17,.3,_e(ei(i[2],.75)),0,0,0,.21)),n=[],s=(a,o,l,c)=>{let h=new xi(a,a.clone().lerp(o,.5).add(new R((ke()-.5)*.25,.16,(ke()-.5)*.2)),o);t.add(Je(new On(h,12,l,6),e));for(let u=0;u<c;u++){let d=h.getPointAt(.25+ke()*.75);d.add(Vc.set(ke()-.5,ke()-.5,ke()-.5).multiplyScalar(.2)),n.push({p:d,q:new yt().setFromEuler(new Rt(ke()*3,ke()*6,0)),s:.032+ke()*.025})}return o},r=s(new R(0,.25,0),new R(.06,1.1,0),.045,0);for(let a=0;a<9;a++){let o=a/9*6.283,l=s(r,new R(Math.sin(o)*(.5+ke()*.2),1.45+ke()*.55,Math.cos(o)*.42),.02,34);s(l.clone().lerp(r,.4),new R(Math.sin(o+.5)*.75,1.3+ke()*.8,Math.cos(o+.5)*.5),.011,26)}return t.add(Lt(rs,_e("#fff",{roughness:.9}),n,go([i[0],i[1],i[0]],30))),t}},love:{n:"letras LOVE",g:"detalhes",larg:1.8,faz:i=>{let e=_e(i[0],{roughness:.55}),t=l=>{let c=new wn;return l.forEach(([h,u],d)=>d?c.lineTo(h,u):c.moveTo(h,u)),c.closePath(),c},n=t([[0,0],[.42,0],[.42,.13],[.15,.13],[.15,.6],[0,.6]]),s=(()=>{let l=new wn,c=new Bn;return l.absellipse(.27,.3,.27,.31,0,Math.PI*2),c.absellipse(.27,.3,.13,.165,0,Math.PI*2),l.holes.push(c),l})(),r=t([[.19,0],[.33,0],[.52,.6],[.36,.6],[.26,.24],[.16,.6],[0,.6]]),a=t([[0,0],[.42,0],[.42,.13],[.15,.13],[.15,.24],[.36,.24],[.36,.36],[.15,.36],[.15,.47],[.42,.47],[.42,.6],[0,.6]]),o=Xe();return[[n,-.9,.03],[s,-.46,-.02],[r,.09,.03],[a,.6,-.02]].forEach(([l,c,h])=>{let u=Je(ns(l,.16),e,c,0,0);u.rotation.y=h*4,o.add(u)}),o}},malas:{n:"malas antigas",g:"detalhes",larg:.7,faz:i=>{let e=_e(is,{metalness:.7,roughness:.4}),t=0;return Xe([[.64,.22,.4],[.54,.19,.34],[.42,.16,.28]].map(([n,s,r],a)=>{let o=_e(a%2?Rn(i[0],.12):i[0],{roughness:.7}),l=_e(ei(i[0],.6)),c=Xe(Oe(n,s-.012,r,o),Oe(n+.012,.014,r+.012,l,0,s*.55,0),Oe(.035,s,r+.016,l,-n*.3),Oe(.035,s,r+.016,l,n*.3),Oe(.07,.04,.02,e,0,s*.5,r/2+.008));return c.position.y=t,c.rotation.y=(a-1)*.09,t+=s,c}))}},estante:{n:"estante de vime",g:"detalhes",larg:.85,faz:i=>{let e=_e(i[0],{roughness:.85}),t=Xe(),n=new oi([[-.38,0],[-.38,.8],[-.38,1.42],[-.27,1.72],[0,1.85],[.27,1.72],[.38,1.42],[.38,.8],[.38,0]].map(s=>new R(s[0],s[1],0)));for(let s of[-.15,.15])t.add(Je(new On(n,60,.017,7),e,0,0,s));for(let s=0;s<9;s++){let r=Math.PI*(s+1)/10,a=Je(new Un(.006,.006,.36,5),e);a.position.set(Math.cos(r)*.19,1.44+Math.sin(r)*.19,-.15),a.rotation.z=r-Math.PI/2,t.add(a)}return[.22,.62,1.02,1.42].forEach((s,r)=>{if(t.add(Oe(.76,.025,.32,e,0,s)),r<4)for(let a=0;a<4;a++){let o=Oe(.13,.13+(a+r)%2*.04,.13,_e(i[1+(a+r)%2]),-.255+a*.17,s+.025,.02);t.add(o)}}),t}},escadinha:{n:"estante escada",g:"detalhes",larg:.8,faz:i=>{let e=_e(i[0],{roughness:.6}),t=Xe();for(let n of[-1,1])for(let s of[-1,1]){let r=Oe(.035,1.72,.05,e);r.position.set(n*.33,.85,s*.17),r.rotation.x=-s*.17,t.add(r)}return[.28,.68,1.08,1.45].forEach((n,s)=>{let r=.44-s*.085;t.add(Oe(.7,.022,r,e,0,n));for(let a=0;a<3+s%2;a++){let o=3+s%2;t.add(Oe(.12,.15,.1,_e(i[1+(a+s)%2]),(a-(o-1)/2)*.17,n+.022,r*.12),Oe(.03,.155,.104,_e(zt),(a-(o-1)/2)*.17,n+.022,r*.12))}}),t}},palco:{n:"pedestal redondo com luz",g:"espa\xE7o",larg:1.6,topo:.16,baixo:1,sobe:1,faz:i=>Xe(ft(.74,.03,Ui("#FFDA94"),0,.015,0,.755,64),Mn(0,.12,.95,"#FFC27A",.7),ss(Array.from({length:40},(e,t)=>new R(Math.sin(t/40*6.283)*.76,.03,Math.cos(t/40*6.283)*.76)),"#FFB95E",.9,.28),ft(.72,.02,_e(i[0]),0,0,0),ft(.78,.115,_e(i[0]),0,.045,0,.78,72))},banco:{n:"banco de madeira",g:"espa\xE7o",larg:1.4,faz:i=>{let e=_e(i[0],{roughness:.55}),t=Xe();for(let n of[-.62,.62]){t.add(Oe(.06,.62,.06,e,n,0,.24));let s=Oe(.06,.95,.06,e);s.position.set(n,.46,-.26),s.rotation.x=-.09,t.add(s,Oe(.07,.045,.6,e,n,.62,0))}for(let n=0;n<5;n++)t.add(Oe(1.24,.03,.085,e,0,.4,.2-n*.1));for(let n=0;n<4;n++){let s=Oe(1.2,.07,.022,e);s.position.set(0,.56+n*.1,-.26-n*.009),t.add(s)}t.add(Oe(1.2,.07,.03,e,0,.32,.23));for(let[n,s,r]of[[-.36,1,.2],[.38,2,-.2]]){let a=Je(new sn(.21,24,16),_e(i[s],{roughness:.95}),n,.62,-.12,[1,.95,.42]);a.rotation.set(-.25,0,r),t.add(a)}return t}},croche:{n:"tapete de croch\xEA",g:"espa\xE7o",larg:2.2,baixo:1,faz:i=>{let e=_e(i[0],{roughness:1}),t=1.08,n=new wn;for(let a=0;a<=144;a++){let o=a/144*6.283,l=t+Math.abs(Math.sin(o*18))*.05;a?n.lineTo(Math.cos(o)*l,Math.sin(o)*l):n.moveTo(l,0)}let s=(a,o,l,c,h=0)=>{for(let u=0;u<o;u++){let d=(u+h)/o*6.283,f=new Bn,p=Math.cos(d),x=Math.sin(d),g=(m,S)=>[p*(a+m)-x*S,x*(a+m)+p*S];[[-c,0],[0,l],[c,0],[0,-l]].forEach((m,S)=>S?f.lineTo(...g(...m)):f.moveTo(...g(...m))),f.closePath(),n.holes.push(f)}};s(.2,12,.03,.07),s(.38,20,.035,.06),s(.55,28,.04,.055,.5),s(.7,36,.04,.045),s(.83,44,.04,.04,.5),s(.96,50,.038,.035);let r=new Ws(n,{depth:.014,bevelEnabled:!1,curveSegments:1});return r.rotateX(-Math.PI/2),Xe(Je(r,e,0,.002,0))}},redondo:{n:"painel redondo",g:"fundo",larg:2,faz:i=>Xe(Je(new Un(1,1,.06,72).rotateX(Math.PI/2),_e(i[0]),0,1.02,0),Je(new Jn(1,.022,10,80),ws(i[1]),0,1.02,.02),zc(ws(i[1])))},portal:{n:"painel de topo redondo",g:"fundo",larg:1.2,faz:i=>Xe(Je(ns(ta(1.2,2.3)),_e(i[0])),zc(_e(zt)))},trio:{n:"trio de pain\xE9is",g:"fundo",larg:2.8,faz:i=>Xe(Je(ns(ta(1.1,2.4)),_e(i[0]),0,0,-.12),Je(ns(ta(.95,1.9)),_e(i[1]),-.92,0,0),Je(ns(ta(.95,1.55)),_e(i[2]),.92,0,.02))},arco:{n:"arco vazado",g:"fundo",larg:1.9,faz:i=>Xe(Je(ns(n5(1.9,2.5,.26),.22),_e(i[0])))},parede:{n:"parede com moldura",g:"fundo",larg:3.2,faz:i=>{let e=_e(i[0]),t=_e(i[1]),n=(s,r)=>[Oe(r,.03,.03,t,s,.35,.04),Oe(r,.03,.03,t,s,2.15,.04),Oe(.03,1.83,.03,t,s-r/2,.35,.04),Oe(.03,1.83,.03,t,s+r/2,.35,.04)];return Xe(Oe(3.2,2.5,.06,e),Oe(3.24,.1,.1,t,0,2.48,0),Oe(3.2,.14,.09,t),n(-1.02,.85),n(0,.85),n(1.02,.85))}},cortina:{n:"cortina com luzinhas",g:"fundo",larg:3.2,faz:i=>{let e=new Zt(3.2,2.6,160,1),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,Math.sin(t.getX(s)*26)*.035+Math.sin(t.getX(s)*9)*.03);e.computeVertexNormals();let n=[];for(let s=0;s<9;s++)for(let r=0;r<14;r++)n.push({p:new R(-1.45+s*.36,.25+r*.17,.09),s:.011});return Xe(Je(e,_e(i[0],{side:Ht,roughness:.9}),0,1.3,0),Lt(hn,Ui("#FFE9BE"),n),Mn(0,1.5,.5,"#FFDFB0",.5),Oe(3.3,.04,.04,Cs(),0,2.58,0))}},pergolado:{n:"pergolado com tecido",g:"fundo",larg:2.6,faz:i=>{let e=_e(i[4]),t=_e(i[3],{side:Ht,roughness:.95}),n=Xe();for(let o of[-1.25,1.25])for(let l of[-.45,.45])n.add(Oe(.09,2.5,.09,e,o,0,l));for(let o of[-.45,.45])n.add(Oe(2.8,.09,.07,e,0,2.5,o));for(let o=0;o<6;o++)n.add(Oe(.05,.07,1.2,e,-1.15+o*.46,2.59,0));let s=(o,l,c)=>{let h=Math.abs(l-o),u=new Zt(h,.55,24,6),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f)/h+.5;d.setY(f,d.getY(f)*(.35+.65*Math.sin(p*Math.PI))-Math.sin(p*Math.PI)*c),d.setZ(f,Math.sin(d.getY(f)*18)*.03)}return u.computeVertexNormals(),Je(u,t,(o+l)/2,2.45,.5)};n.add(s(-1.25,0,.25),s(0,1.25,.25));for(let o of[-1,1]){let l=new Zt(.42,2.3,24,1),c=l.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,Math.sin(c.getX(h)*42)*.04);l.computeVertexNormals(),n.add(Je(l,t,o*1.27,1.2,.5))}let r=ts(.34,[i[0],i[1],i[2]],2.42,26,.8);r.position.x=-1.2,r.position.z=.5;let a=ts(.22,[i[0],i[1],i[2]],2.42,18,.8);return a.position.x=1.25,a.position.z=.5,n.add(r,a),n}},poa:{n:"painel de bolinha",g:"fundo",larg:2,faz:i=>{let e=[];for(let t=-6;t<=6;t++)for(let n=-6;n<=6;n++){let s=(t+(n&1)/2)*.24,r=n*.21;Math.hypot(s,r)<.92&&e.push({p:new R(s,1.02+r,.034),s:.055,q:Jg})}return Xe(Je(new Un(1,1,.06,72).rotateX(Math.PI/2),_e(i[0]),0,1.02,0),Lt(Xu,_e("#fff"),e,[i[1]]),zc(_e(zt)))}},listras:{n:"painel listrado",g:"fundo",larg:1.2,faz:i=>{let e=Xe(Je(ns(ta(1.2,2.3)),_e(i[1])),zc(_e(i[1]))),t=_e(i[0]),n=11,s=1.2/n;for(let r=0;r<n;r+=2){let a=-.6+s*(r+.5),o=1.7+Math.sqrt(Math.max(0,.36-Math.pow(Math.abs(a)+s/2,2)));e.add(Oe(s,o,.012,t,a,0,.046))}return e}},brilho:{n:"painel de brilho",g:"fundo",larg:1.3,faz:i=>{let e=[],t=[i[0],Rn(i[0],.35),ei(i[0],.74)];for(let n=0;n<26;n++)for(let s=0;s<44;s++)e.push({p:new R(-.625+n*.05,.05+s*.05,.035),s:.023,q:new yt().setFromEuler(new Rt((ke()-.5)*.5,(ke()-.5)*.5,0))});return Xe(Oe(1.3,2.25,.05,_e(i[0])),Lt(new yn(2,2,.2),_e("#fff",{metalness:.35,roughness:.22}),e,t))}},baloes:{n:"arco de bal\xF5es",g:"bal\xF5es e flores",larg:3,faz:i=>Ou([[-1.5,.15],[-1.55,.9],[-1.3,1.75],[-.6,2.35],[.35,2.4],[1.1,2.05]].map(e=>new R(e[0],e[1],0)),[i[0],i[0],i[1],i[2],i[3]],.15)},cacho:{n:"cacho de bal\xF5es",g:"bal\xF5es e flores",larg:.9,faz:i=>Ou([[0,.15],[.08,.6],[-.05,1.15]].map(e=>new R(e[0],e[1],0)),[i[0],i[1],i[2]],.17)},coluna:{n:"coluna de bal\xF5es",g:"bal\xF5es e flores",larg:1,faz:i=>Ou([[-.05,.15],[.1,.7],[-.08,1.3],[.06,1.95],[-.02,2.35]].map(e=>new R(e[0],e[1],0)),[i[0],i[0],i[1],i[2]],.16)},arcoiris:{n:"arco-\xEDris de bal\xF5es",g:"bal\xF5es e flores",larg:2.2,faz:i=>{let e=[],t=[];i.slice(0,4).forEach((a,o)=>{let l=1-o*.13,c=Math.round(l*24);for(let h=0;h<=c;h++){let u=Math.PI*h/c;e.push({p:new R(Math.cos(u)*l,1.15+Math.sin(u)*l,0),s:.068}),t.push(a)}});for(let a of[-.82,.82])for(let o=0;o<22;o++)e.push({p:new R(a+(ke()-.5)*.6,1.05+(ke()-.5)*.3,.05+ke()*.16),s:.07+ke()*.07}),t.push(i[4]);let s=Lt(hn,_e("#fff",{roughness:.28}),e),r=new Ge;return t.forEach((a,o)=>s.setColorAt(o,r.set(a))),s}},margaridas:{n:"margaridas de bal\xE3o",g:"bal\xF5es e flores",larg:1.6,faz:i=>{let e=[],t=[];[[-.55,.55,.2],[.1,1.25,.24],[.6,.45,.22],[.55,1.75,.18],[-.45,1.8,.2]].forEach(([r,a,o])=>{for(let l=0;l<6;l++){let c=l/6*6.283;e.push({p:new R(r+Math.cos(c)*o*.62,a+Math.sin(c)*o*.62,0),s:o*.42}),t.push(i[0])}e.push({p:new R(r,a,o*.3),s:o*.34}),t.push(i[1])});let n=Lt(hn,_e("#fff",{roughness:.3}),e),s=new Ge;return t.forEach((r,a)=>n.setColorAt(a,s.set(r))),n}},vasoalto:{n:"vaso alto com flores",g:"bal\xF5es e flores",larg:.7,faz:i=>Xe(Je(new Yi([[0,0],[.14,0],[.13,.03],[.045,.1],[.04,.5],[.06,.6],[.15,.78],[.16,.9]].map(e=>new he(...e)),32),ws(i[3])),ts(.36,[i[0],i[0],i[1],i[2]],1.02,40,.85,34))},arranjo:{n:"arranjo baixo",g:"bal\xF5es e flores",larg:.5,pousa:1,faz:i=>Xe(ft(.11,.16,Oc(),0,0,0,.13),ts(.23,[i[0],i[1],i[2]],.22,30))},chao:{n:"flores de ch\xE3o",g:"bal\xF5es e flores",larg:1.1,faz:i=>{let e=new Ft;return[[0,0,.3],[.36,.06,.22],[-.36,.03,.24],[.14,.24,.18],[-.2,.24,.17]].forEach(([t,n,s])=>{let r=ts(s,[i[0],i[1],i[2]],.06,24,.8,20);r.position.x=t,r.position.z=n,e.add(r)}),e}},samambaia:{n:"samambaia",g:"bal\xF5es e flores",larg:.8,faz:i=>Xe(ft(.13,.22,_e(i[0]),0,0,0,.16),t5(.5,.24))},pendentes:{n:"pendentes com folhagem",g:"bal\xF5es e flores",larg:2.6,teto:1,faz:i=>{let e=new Ft,t=[],n=[];for(let s=0;s<190;s++){let r=-1.3+ke()*2.6,a=new yt().setFromEuler(new Rt(1.2+ke()*.5,ke()*6.28,0,"YXZ"));t.push({p:new R(r,2.62-ke()*.3,(ke()-.5)*.35),q:a,s:.085+ke()*.07})}e.add(Lt(as,_e("#fff",{roughness:.85}),t,["#4E7A35","#6B9A48","#3F662C"]));for(let s=0;s<6;s++){let r=-1.1+s*.44;for(let a=0;a<6;a++)n.push({p:new R(r+.2,2.5-a*.085,.1),s:.045});e.add(ku(r,2-s%3*.14,s%2*.16,.5+s%3*.14))}return e.add(Lt(rs,_e("#fff"),n,[i[0],i[1]])),e}},madeira:{n:"mesa de madeira",g:"mesas",larg:2.2,topo:.8,faz:i=>{let e=_e(i[0],{roughness:.5});return Xe(Oe(2.2,.07,.75,e,0,.73,0),Oe(2,.1,.6,e,0,.63,0),[[-1,-.28],[1,-.28],[-1,.28],[1,.28]].map(([t,n])=>ft(.035,.64,e,t,0,n,.05,14)))}},cilindros:{n:"trio de cilindros",g:"mesas",larg:2,topo:.9,faz:i=>Xe(ft(.36,1,_e(i[0]),0,0,0,.36,64),ft(.3,.78,_e(i[1]),-.78,0,.12,.3,64),ft(.28,.6,_e(i[2]),.74,0,.16,.28,64))},cilindro:{n:"cilindro",g:"mesas",larg:.7,topo:.85,faz:i=>ft(.33,.85,_e(i[0]),0,0,0,.33,64)},ripada:{n:"mesa ripada",g:"mesas",larg:.8,topo:.75,faz:i=>{let e=_e(i[0],{roughness:.5}),t=Xe(ft(.4,.035,e,0,.72,0),ft(.3,.03,e,0,0,0));for(let n=0;n<18;n++){let s=Oe(.045,.73,.015,e),r=n/18*6.283;s.position.set(Math.sin(r)*.25,.365,Math.cos(r)*.25),s.rotation.set(-.13,r,0,"YXZ"),t.add(s)}return t}},cilpoa:{n:"cilindro de bolinha",g:"mesas",larg:.7,topo:.85,faz:i=>{let e=[];for(let t=0;t<5;t++)for(let n=0;n<12;n++){let s=(n+(t&1)/2)/12*6.283;e.push({p:new R(Math.sin(s)*.331,.1+t*.165,Math.cos(s)*.331),s:.045,q:new yt().setFromEuler(new Rt(0,s,0))})}return Xe(ft(.33,.85,_e(i[0]),0,0,0,.33,64),Lt(Xu,_e("#fff"),e,[i[1]]))}},barco:{n:"mesa em forma de barco",g:"mesas",larg:2.6,topo:.85,faz:i=>{let e=new wn;e.moveTo(-.95,0),e.lineTo(.95,0),e.lineTo(1.3,.85),e.lineTo(-1.3,.85),e.closePath();let t=_e(i[0]),n=Xe(Je(ns(e,.6),t,0,.02,0),Oe(2.7,.05,.68,_e(Rn(i[0],.3)),0,.85,0),Oe(1.96,.12,.64,_e(i[1])));for(let s of[-.72,0,.72])n.add(Je(new Un(.24,.24,.02,40).rotateX(Math.PI/2),_e("#7A5233"),s,.45,.32),Je(new Jn(.24,.03,10,40),_e("#C99A62"),s,.45,.33),Je(hn,_e("#D9A35F",{roughness:1}),s,.42,.32,[.13,.14,.07]),Je(hn,_e("#D9A35F",{roughness:1}),s-.1,.54,.32,[.045,.045,.03]),Je(hn,_e("#D9A35F",{roughness:1}),s+.1,.54,.32,[.045,.045,.03]),Je(hn,_e("#2b1b12"),s-.045,.45,.388,.012),Je(hn,_e("#2b1b12"),s+.045,.45,.388,.012));return n}},vime:{n:"mesinha de vime",g:"mesas",larg:.8,topo:.56,faz:i=>{let e=_e(i[0],{roughness:.85}),t=Xe(ft(.4,.03,e,0,.53,0));for(let n of[.5,.42])t.add(Je(new Jn(.38,.014,8,48).rotateX(Math.PI/2),e,0,n,0));for(let n=0;n<20;n++){let s=n/20*6.283,r=ft(.008,.1,e,Math.sin(s)*.38,.42,Math.cos(s)*.38,.008,5);r.rotation.z=n%2?.5:-.5,t.add(r)}for(let n=0;n<4;n++){let s=n/4*6.283+.78,r=ft(.018,.54,e,Math.sin(s)*.31,0,Math.cos(s)*.31,.018,8);t.add(r)}return t}},acrilico:{n:"cubo transparente",g:"mesas",larg:.7,topo:.9,faz:i=>{let e=ws(i[0]);return Xe(Oe(.6,.9,.6,Oc()),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,n])=>Oe(.018,.9,.018,e,t*.3,0,n*.3)))}},convidados:{n:"mesa de convidados",g:"mesas",larg:2.1,faz:i=>{let e=Xe(ft(.72,.74,_e(i[0],{roughness:.9}),0,0,0,.66,60),ft(.67,.012,_e(Rn(i[0],.25)),0,.74,0,.67,60));for(let n=0;n<6;n++){let s=n/6*6.283,r=Lp(i[4]);r.position.set(Math.sin(s)*1,0,Math.cos(s)*1),r.rotation.y=s+Math.PI,e.add(r),e.add(ft(.13,.012,_e("#fff",{roughness:.3}),Math.sin(s)*.47,.752,Math.cos(s)*.47)),e.add(ft(.03,.14,Oc(),Math.sin(s+.35)*.4,.75,Math.cos(s+.35)*.4,.04,14))}let t=ts(.2,[i[1],i[2],i[3]],.95,28);return e.add(ft(.07,.16,Cs(),0,.75,0,.09),t),e}},bolo:{n:"bolo",g:"detalhes",larg:.6,pousa:1,faz:i=>{let[e,t]=i5([i[0],i[1]]),n=ts(.1,[i[2],i[3],i[4]],t,14,.8,8);e.add(n);for(let[s,r]of[[.5,.2],[1.1,.36],[.2,.5]]){let a=ts(.065,[i[2],i[3]],r,10,.9,6);a.position.x=Math.sin(s)*.23,a.position.z=Math.cos(s)*.22,e.add(a)}return e}},doces:{n:"doces em boleiras",g:"detalhes",larg:.9,pousa:1,faz:i=>Xe(zu(.15,.2,-.3,0,0,[i[0],"#5b3522"]),zu(.17,.1,0,.12,0,[i[1],zt]),zu(.13,.3,.28,-.02,0,["#5b3522",i[2]]))},bandeja:{n:"bandeja de docinhos",g:"detalhes",larg:.5,pousa:1,faz:i=>Xe(Oe(.46,.02,.24,Cs()),Op(.42,.2,[i[0],i[1],"#5b3522"],.02))},velas:{n:"velas",g:"letreiro e luz",larg:.4,pousa:1,faz:i=>Xe(...[[-.1,0,.24],[.02,.06,.16],[.11,-.03,.3]].map(([e,t,n])=>[ft(.045,n,Oc(),e,0,t),ft(.03,n*.5,_e(i[0]),e,0,t),Je(new sn(.013,8,8),Ui("#FFC46B"),e,n*.5+.02,t,[1,1.9,1]),ss([new R(e,n*.5+.03,t)],"#FFA94A",.9,.6)],Mn(0,.3,.12,"#FFB060",.35)))},numero:{n:"n\xFAmero de luz",g:"letreiro e luz",larg:.9,num:1,txt:"1",max:3,faz:(i,e)=>Np(e.txt||"1",.95,i)},letras:{n:"letras de luz",g:"letreiro e luz",larg:1.8,num:1,txt:"AMOR",max:12,faz:(i,e)=>Np(e.txt||"AMOR",.62,i)},neon:{n:"neon",g:"letreiro e luz",larg:1.2,num:1,txt:"15",max:16,faz:(i,e)=>s5(e.txt||"15",(e.txt||"15").length<3?.72:.34,i)},varal:{n:"varal de luz",g:"letreiro e luz",larg:4.6,teto:1,faz:i=>{let e=Xe(),t=_e(i[1]),n=[],s=[];for(let[a,o]of[[-.9,2.62],[0,2.72],[.9,2.8]])for(let l=0;l<3;l++){let c=-2.3+l*1.533,h=new xi(new R(c,o,a),new R(c+.767,o-.46,a+.1),new R(c+1.533,o,a));e.add(Je(new On(h,14,.006,4),t));for(let u=0;u<5;u++){let d=h.getPointAt((u+.5)/5);e.add(ft(.013,.045,t,d.x,d.y-.045,d.z,.013,8)),d.y-=.078,n.push({p:d,s:.036}),s.push(d)}}e.add(Lt(hn,Ui(i[0]),n));let r=ss(s,"#FFB95E",1.7,.5);return r&&e.add(r,Mn(-1.3,2.2,.1,i[0],1),Mn(0,2.2,.3,i[0],1),Mn(1.3,2.2,.1,i[0],1)),e}},urso:{n:"urso de pel\xFAcia",g:"detalhes",larg:.6,pousa:1,faz:i=>{let e=_e(i[0],{roughness:1}),t=_e("#E7D8BD",{roughness:1}),n=(s,r,a,o,l,c=e)=>Je(hn,c,r,a,o,l||s);return Xe(n(.2,0,.2,0,[.2,.22,.18]),n(.12,0,.19,.08,[.13,.15,.12],t),n(.16,0,.52,0),n(.07,0,.48,.13,[.07,.055,.05],t),n(.06,-.12,.66,0),n(.06,.12,.66,0),n(.08,-.17,.06,.14,[.07,.07,.12]),n(.08,.17,.06,.14,[.07,.07,.12]),n(.06,-.2,.28,.07,[.05,.12,.06]),n(.06,.2,.28,.07,[.05,.12,.06]),n(.015,-.06,.55,.145,.016,_e("#2b1b12")),n(.015,.06,.55,.145,.016,_e("#2b1b12")),n(.02,0,.505,.175,.02,_e("#2b1b12")),Je(new Jn(.11,.025,8,24).rotateX(Math.PI/2),_e(i[1]),0,.385,.01))}},lanterna:{n:"lanternas",g:"letreiro e luz",larg:.6,faz:i=>Xe([[-.13,0,.42],[.14,.08,.28]].map(([e,t,n])=>{let s=ws(i[0]),r=n*.42;return[Oe(r,.02,r,s,e,0,t),Oe(r,.02,r,s,e,n,t),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,o])=>Oe(.014,n,.014,s,e+a*r*.46,0,t+o*r*.46)),Je(new Gs(r*.62,n*.3,4).rotateY(Math.PI/4),s,e,n*1.17,t),ft(.03,n*.45,_e(i[1]),e,.02,t),Je(new sn(.013,8,8),Ui("#FFC46B"),e,n*.45+.04,t,[1,1.9,1]),ss([new R(e,n*.45+.05,t)],"#FFA94A",1.1,.6)]}),Mn(0,.3,.2,"#FFB060",.35))},globo:{n:"globo espelhado e discos",g:"detalhes",larg:.9,faz:i=>{let e=Xe(),t=(n,s,r,a)=>{let o=[];for(let l=0;l<260;l++){let c=1-(l+.5)/130,h=l*2.39996,u=Math.sqrt(1-c*c),d=new R(Math.cos(h)*u,c,Math.sin(h)*u);o.push({p:d.clone().multiplyScalar(n).add(new R(s,r,a)),s:n*.1,q:new yt().setFromUnitVectors(new R(0,0,1),d)})}e.add(Je(hn,_e(ei(i[0],.6),{metalness:.8,roughness:.3}),s,r,a,n*.99),Lt(new yn(1.7,1.7,.3),_e("#fff",{metalness:.5,roughness:.15}),o,[i[0],ei(i[0],.82),Rn(i[0],.6)]))};t(.2,-.12,.2,0),t(.12,.2,.12,.16);for(let[n,s,r]of[[.3,-.1,.2],[-.38,.1,.17]]){let a=Xe(Je(new Un(r,r,.012,48).rotateX(Math.PI/2),_e("#1d1b1c",{roughness:.3})),Je(new Un(r*.35,r*.35,.016,32).rotateX(Math.PI/2),_e(i[1])));a.position.set(n,r,s),a.rotation.x=-.18,e.add(a)}return e}},presente:{n:"caixas de presente",g:"detalhes",larg:.7,faz:i=>Xe([[-.17,0,.34,.3,0],[.2,.06,.26,.22,1],[-.15,0,.24,.2,2]].map(([e,t,n,s,r],a)=>{let o=a===2?.3:0,l=_e(i[(r+1)%3]);return[Oe(n,s,n,_e(i[r]),e,o,t),Oe(n+.01,.04,n+.01,_e(Rn(i[r],.25)),e,o+s-.035,t),Oe(.04,s+.012,n+.014,l,e,o,t),Oe(n+.014,s+.012,.04,l,e,o,t)]}))},cadeiras:{n:"fileira de cadeiras",g:"espa\xE7o",larg:2,faz:i=>Xe([-.75,-.25,.25,.75].map(e=>{let t=Lp(i[0]);return t.position.x=e,t.rotation.y=Math.PI,t}))},passarela:{n:"passarela",g:"espa\xE7o",larg:1.2,baixo:1,faz:i=>Xe(Oe(1.2,.015,4,_e(i[0],{roughness:1})))},tapete:{n:"tapete redondo",g:"espa\xE7o",larg:2.4,baixo:1,faz:i=>Xe(ft(1.2,.018,_e(i[0],{roughness:1}),0,0,0,1.2,64),Je(new Jn(1.08,.012,6,80).rotateX(Math.PI/2),_e(i[1]),0,.02,0))},xadrez:{n:"piso xadrez",g:"espa\xE7o",larg:4,baixo:1,faz:i=>{let e=Xe(),t=_e(i[0]),n=_e(i[1]);for(let s=0;s<8;s++)for(let r=0;r<6;r++){let a=Oe(.5,.014,.5,(s+r)%2?t:n,-1.75+s*.5,0,-1.25+r*.5);a.castShadow=!1,e.add(a)}return e}},sofa:{n:"sof\xE1",g:"espa\xE7o",larg:1.8,faz:i=>{let e=_e(i[0],{roughness:.95}),t=(n,s,r,a,o,l)=>{let c=new Pa(Math.min(s,r)/2,n-Math.min(s,r),6,16);c.rotateZ(Math.PI/2);let h=Je(c,e,a,o+s/2,l);return h.scale.y=s/Math.min(s,r),h.scale.z=r/Math.min(s,r),h};return Xe(t(1.75,.3,.8,0,.12,0),t(1.75,.55,.26,0,.32,-.3),t(.85,.18,.62,-.42,.36,.06),t(.85,.18,.62,.42,.36,.06),[[-.7,.28],[.7,.28],[-.7,-.28],[.7,-.28]].map(([n,s])=>ft(.02,.14,Cs(),n,0,s,.03,10)),Je(hn,_e(i[1],{roughness:1}),-.55,.62,0,[.2,.19,.09]),Je(hn,_e(i[2],{roughness:1}),.6,.62,0,[.18,.17,.09]))}},escada:{n:"pratic\xE1vel",g:"espa\xE7o",larg:3,topo:.2,baixo:1,sobe:1,faz:i=>Xe(Oe(3.2,.2,1.8,_e(i[0])))}},kp=["fundo","mesas","bal\xF5es e flores","letreiro e luz","detalhes","espa\xE7o"];function Vp(i,e,t={}){$g([...i].reduce((r,a)=>r+a.charCodeAt(0),3));let n=Wt[i].faz(e,t),s=new Ft;return s.add(n),s}var Bi=[["verde oliva e branco","#7C8A5C","#F4EFE4","#C9B892"],["lavanda e verde","#B9A4D0","#8FA37C","#F3EEF6"],["rosa e branco","#EFB6BF","#FFFFFF","#D98C9A"],["rosa pink","#D9327C","#F6B6CF","#F7E3EA"],["terracota","#A4563A","#E8C3A0","#8A6A4F"],["azul serenity","#9DB7DA","#FFFFFF","#D8C9A8"],["aqua splash","#8FD0CF","#FFFFFF","#E9D9B8"],["linho e dourado","#D6C3A5","#F7F0E7","#CAA869"],["festa kids","#F8BAC8","#FDDD69","#B9E7F3"],["azul, amarelo e vermelho","#3E78C9","#F6C945","#D9483B"],["selva","#6E9A4C","#E9B44C","#A8703A"],["prata e preto","#2B2A2C","#C9CBD0","#E667A8"],["branco, verde e dourado","#FFFFFF","#7F9A6A","#CAA869"],["marsala e ros\xE9","#7B2E3A","#E3B4AE","#F4E9E1"],["p\xEAssego e creme","#F2B48C","#FBE9D6","#D98B6A"],["azul marinho e dourado","#24375A","#CAA869","#F4EFE4"],["lil\xE1s e prata","#B69AD6","#E9E2F2","#C9CBD0"],["vermelho e branco","#C2281F","#FFFFFF","#F2B9B2"],["girassol","#F2B632","#7C5A2E","#8FA35C"],["fundo do mar","#2F8FA8","#A9E0DC","#F3C98B"],["candy","#F7A8C4","#A8DDE8","#FFF0A8"],["unic\xF3rnio","#CDB4E8","#F9C1D9","#BFE6F2"],["circo","#D3342B","#F6C93C","#2E6FB7"],["neon","#EC2F8C","#38C6D9","#F4E04D"],["boho","#C9825B","#EAD7BD","#8C9A72"],["preto e dourado","#2B2A2C","#CAA869","#F4EFE4"]],Si=(i=0,e=1,t=zt)=>[["flor 1","flor",i],["flor 2","flor",e],["flor 3","flor",t]],Hu=i=>[0,1,2,zt].slice(0,i).map((e,t)=>["bal\xE3o "+(t+1),"balao",e]),Up=(i,e)=>Xc(e[0])?i[1]===e[0]?i[0]:i[1]:zt,ti={janelas:[...Si(zt,0,1),["tecido","painel",zt],["janelas","madeira","#FFFFFF"]],arcoflor:Si(zt,0,zt),argola:[...Si(),["aro","metal",is]],chuva:[["tecido","painel",0],["luzes","luz","#EEF4FF"]],ripadona:[["mesa","madeira","#8F5230"]],espelhada:[["espelho","metal","#DDE1E8"]],pedestal:[["mesa","madeira","#4A2C1E"]],tronco:[["madeira","madeira","#D9B480"]],carretel:[["vime","madeira","#C98F4E"]],comoda:[["c\xF4moda","mesa",0],["puxadores","metal",is]],bancada:[["balc\xE3o","mesa",0],["moldura","mesa",(i,e)=>Rn(e[0],.3)],["tampo","madeira",Dp]],buque:[...Si(),["vaso","metal",is]],fileira:Si(),cupulas:[["flor 1","flor",zt],["flor 2","flor",1],["vime","madeira","#C98F4E"]],pampas:[["capim","detalhe","#E3CFA8"],["vaso","madeira","#5A3A28"]],cerejeira:[["flor 1","flor","#F2A9C0"],["flor 2","flor","#FADCE5"],["galho","madeira","#5F4030"]],love:[["letras","detalhe","#FFFFFF"]],malas:[["malas","madeira","#7A4B2C"]],estante:[["vime","madeira","#C98F4E"],["caixinha 1","detalhe",1],["caixinha 2","detalhe",zt]],escadinha:[["estante","madeira","#FFFFFF"],["caixinha 1","detalhe",0],["caixinha 2","detalhe",1]],palco:[["pedestal","mesa",zt]],banco:[["banco","madeira","#B0692F"],["almofada 1","detalhe",0],["almofada 2","detalhe",zt]],croche:[["tapete","chao","#FBF6EA"]],redondo:[["painel","painel",0],["aro","metal",is]],portal:[["painel","painel",0]],trio:[["painel do meio","painel",0],["da esquerda","painel",1],["da direita","painel",2]],arco:[["arco","painel",0]],parede:[["parede","painel",0],["moldura","painel",(i,e)=>Rn(e[0],.3)]],cortina:[["tecido","painel",0]],pergolado:[...Si(zt,0,1),["tecido","painel",zt],["madeira","madeira",kc]],poa:[["fundo","painel",0],["bolinhas","painel",Up]],listras:[["listras","painel",0],["fundo","painel",zt]],brilho:[["brilho","painel",1]],baloes:Hu(4),cacho:Hu(3),coluna:Hu(3),arcoiris:[...["#F6EDA6","#A9DCC6","#A9CDEB","#F4B79C"].map((i,e)=>["faixa "+(e+1),"balao",i]),["nuvens","balao","#FFFFFF"]],margaridas:[["p\xE9talas","balao","#FFFFFF"],["miolo","balao","#F7C531"]],vasoalto:[...Si(),["vaso","metal",is]],arranjo:Si(),chao:Si(),samambaia:[["vaso","madeira",kc]],pendentes:[["flor 1","flor",zt],["flor 2","flor",1]],madeira:[["mesa","madeira",Dp]],cilindros:[["do meio","mesa",0],["da esquerda","mesa",1],["da direita","mesa",2]],cilindro:[["cilindro","mesa",0]],ripada:[["mesa","madeira","#B8692F"]],cilpoa:[["cilindro","mesa",0],["bolinhas","mesa",Up]],barco:[["barco","madeira","#E3C595"],["faixa de baixo","mesa",0]],vime:[["mesinha","madeira","#C08A4E"]],acrilico:[["quinas","metal",is]],convidados:[["toalha","mesa",0],...Si(2,0,zt),["cadeiras","cadeira",kc]],bolo:[["andar 1 e 3","bolo",zt],["andar 2 e 4","bolo",i=>Rn(i[0],.55)],...Si()],doces:[["doce 1","bolo",0],["doce 2","bolo",1],["doce 3","bolo",2]],bandeja:[["doce 1","bolo",0],["doce 2","bolo",1]],velas:[["vela","detalhe","#FFF6E4"]],numero:[["caixa","detalhe",zt],["luz","luz","#FFE3AE"]],letras:[["caixa","detalhe",zt],["luz","luz","#FFE3AE"]],neon:[["luz","luz","#F4F8FF"]],varal:[["l\xE2mpadas","luz","#FFDFA0"],["fio","detalhe","#3B2A20"]],urso:[["urso","detalhe","#A97B4C"],["la\xE7o","detalhe",0]],lanterna:[["arma\xE7\xE3o","metal",is],["vela","detalhe","#FFF6E4"]],globo:[["globo","metal","#D9DCE2"],["selo do disco","detalhe","#E58A3C"]],presente:[["caixa 1","detalhe",0],["caixa 2","detalhe",1],["caixa 3","detalhe",2]],cadeiras:[["cadeiras","cadeira",zt]],passarela:[["passarela","chao",0]],tapete:[["tapete","chao",i=>Rn(i[2],.35)],["borda","chao",i=>i[0]]],xadrez:[["quadrado claro","chao",zt],["quadrado escuro","chao",i=>Xc(i[0])?"#2B2A2C":i[0]]],sofa:[["sof\xE1","sofa",0],["almofada 1","sofa",1],["almofada 2","sofa",2]],escada:[["pratic\xE1vel","chao",i=>Rn(i[2],.5)]]},qc={flor:"flores",balao:"bal\xF5es",painel:"painel",mesa:"mesas",bolo:"bolo e doces",chao:"tapete",sofa:"sof\xE1",cadeira:"cadeiras",madeira:"madeira",metal:"dourados",detalhe:"enfeites",luz:"cor da luz"},Bp=(i,e)=>i==="flor"||i==="balao"?[e,Rn(e,.28),ei(e,.86),e,e]:[e];function Gp(i,e,t){let n=[],s={};return ti[i.id].forEach(([,r,a],o)=>{let l=s[r]=(s[r]??-1)+1,c=typeof i.c=="string"&&ti[i.id][0][1]===r?Bp(r,i.c)[l]:Array.isArray(i.c)?i.c[o]:null;n[o]=c||t[r]&&Bp(r,t[r])[l]||(typeof a=="number"?e[a]||e[0]:typeof a=="function"?a(e,n):a)}),n.map(r=>r.toUpperCase())}var Hp=i=>[Rn(i,.62),Rn(i,.32),i,ei(i,.66),ei(i,.38)],Wp=new Set([rs,as,hn,Xu]),Xp=[["branco","#FFFFFF"],["creme","#F1E4CC"],["rosa","#EFB6BF"],["rosa pink","#D9327C"],["vermelho","#C2281F"],["marsala","#7B2E3A"],["terracota","#A4563A"],["laranja","#E58A3C"],["amarelo","#F6C945"],["dourado","#CAA869"],["verde claro","#B7CFA0"],["verde oliva","#7C8A5C"],["verde escuro","#3F5B3C"],["aqua","#8FD0CF"],["azul claro","#A9CDEB"],["azul","#3E78C9"],["lavanda","#B9A4D0"],["roxo","#7E5CA3"],["prata","#C9CBD0"],["preto","#2B2A2C"]],r5=Object.fromEntries(Ip.map(i=>[i.id,i])),Rs=[...Pp,...[{id:"f-lago",real:1,n:"verde oliva no lago",t:"casamento",ig:"reel/DR4dqrPjlud",pal:0,amb:"sala",gc:{painel:"#6E7A4E",flor:"#FFFFFF"},l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",-.1,-.7],["bolo",-.35,-.72],["arranjo",.45,-.75,0,1.15],["arranjo",-.95,-.75],["doces",.15,-.5,0,.75],["samambaia",-.75,-.1,0,1.1],["samambaia",-.1,-.05,40,.9],["lanterna",.55,.1],["vime",1.35,.05,0,1.1],["bandeja",1.35,.1,15,.9],["arranjo",1.5,-.05,0,.6],["ripada",-1.75,-.35],["doces",-1.75,-.35,0,.6],["tapete",-.9,.75,0,.6]]},{id:"f-altar",real:1,n:"altar embaixo da \xE1rvore",t:"casamento",ig:"reel/DR4dqrPjlud",pal:7,amb:"jardim",gc:{flor:"#FFFFFF",chao:"#5E7A3C"},l:[["pergolado",0,-1.4],["madeira",0,-1.2,0,.5],["arranjo",0,-1.2,0,1.1],["samambaia",-.35,-1.05,0,.45],["passarela",0,1.1],["cadeiras",-1.75,.4],["cadeiras",1.75,.4],["cadeiras",-1.75,1.35],["cadeiras",1.75,1.35],["arranjo",-.8,0,0,.8],["arranjo",.8,0,0,.8],["arranjo",-.8,1.2,0,.8],["arranjo",.8,1.2,0,.8]]},{id:"f-rosa",real:1,n:"rosa, branco e madeira",t:"casamento",pal:2,amb:"sala",gc:{painel:"#FBF8F2"},l:[["cortina",0,-1.6],["pendentes",0,-1.2],["madeira",0,-.75,0,1.1],["bolo",.15,-.78,0,1.05],["vasoalto",-1,-.8,0,.75],["vasoalto",1.05,-.8,0,.75],["doces",-.45,-.6,0,.9],["velas",.55,-.55,0,.9],["bandeja",.1,-.42,0,.8],["vime",-.95,.1],["arranjo",-.95,.1,0,.8],["vime",.75,.2,0,1.15],["bandeja",.75,.25,10],["arranjo",.1,.1],["samambaia",-1.75,.05],["samambaia",1.65,.05]]},{id:"f-arca",real:1,n:"arca de No\xE9",t:"infantil",ig:"p/DLILJJXsVy5",pal:5,amb:"sala",gc:{painel:"#8FB4DE",mesa:"#9CC4E8"},l:[["cortina",0,-1.75,0,1.1],["portal",0,-1.45,0,.95],["baloes",-.75,-1.25,0,.85],["arcoiris",1.15,-1.3,0,.85],["barco",0,-.55],["bolo",0,-.55,0,.9],["arranjo",-.7,-.6,0,.85],["arranjo",.7,-.6,0,.85],["bandeja",-.32,-.4,0,.7],["bandeja",.32,-.4,0,.7],["cilindro",-1.75,-.4],["urso",-1.75,-.4,15,.7],["numero",-1.75,.1,8,.7,"1"],["acrilico",1.75,-.45],["urso",1.75,-.45,-15,.6],["urso",-.85,.35,20,.8],["urso",.95,.35,-20,.7],["coluna",2.45,-.95,0,.85]]},{id:"f-bolinha",real:1,n:"vermelho de bolinha",t:"infantil",pal:9,amb:"sala",gc:{painel:"#D3281F",balao:"#D3281F",mesa:"#D3281F",flor:"#B5201A",chao:"#A81E19"},l:[["cortina",0,-1.75,0,1.15,"","#EDEBE6"],["tapete",0,.15,0,1.4,"",["#A81E19","#FFFFFF"]],["portal",-1.45,-1.25,0,.8,"","#FFFFFF"],["poa",-.45,-1.2,0,.95],["listras",1.2,-1.2,0,.95],["baloes",-.35,-1.05,0,.92],["margaridas",-.95,-.85,0,.8,"",["#FFFFFF","#F7C531"]],["margaridas",1.5,-.85,0,.7,"",["#FFFFFF","#F7C531"]],["cilpoa",-1.55,-.2],["cilpoa",-.85,-.35,0,1.1],["acrilico",.3,-.5],["bolo",.3,-.5,0,.95],["cilindro",1.05,-.35,0,1.1,"","#2B2A2C"],["urso",-.85,-.35,10,.55],["urso",1.05,-.35,-10,.55],["doces",-1.55,-.2,0,.55],["numero",.1,.45,0,.65,"3"]]},{id:"f-amarelo",real:1,n:"amarelo, azul e laranja",t:"infantil",pal:9,amb:"sala",gc:{chao:"#3A43A8"},l:[["cortina",0,-1.7,0,1.1,"","#EDEBE6"],["redondo",-.75,-1.25,0,.95,"","#F8D22E"],["portal",.55,-1.3,0,.9,"","#E0662B"],["baloes",.1,-1.1,0,.9],["acrilico",-.35,-.35],["bolo",-.35,-.35,0,.85],["cilindro",-1.35,-.05,0,.85,"","#EE8A35"],["cilindro",.75,-.05,0,.95,"","#F6C22F"],["cilindros",1.75,-.7,0,.8,"","#8FA9E6"],["doces",-1.35,-.05,0,.5],["doces",.75,-.05,0,.5],["samambaia",.2,.35,0,.8],["samambaia",1.6,.2,0,.8],["numero",-.35,.35,0,.8,"5"],["tapete",0,.4,0,1.45]]},{id:"f-disco",real:1,n:"noite de disco, anos 80",t:"adulto",pal:11,amb:"sala",gc:{mesa:"#2B2A2C",painel:"#2B2A2C"},l:[["cortina",0,-1.8,0,1.15,"","#EADFC8"],["xadrez",0,.2],["brilho",-1.05,-1.4,0,1,"","#D3D6DC"],["portal",.05,-1.25,0,1.05],["portal",1,-1.45,0,.85,"","#C9CBD0"],["coluna",-1.9,-.95],["coluna",1.95,-.95],["cilindro",.05,-.3,0,1,"","#F4F2EE"],["bolo",.05,-.3,0,.8],["cilindro",-.75,-.15,0,.85],["cilindro",.85,-.1,0,.75],["doces",-.75,-.15,0,.5],["doces",.85,-.1,0,.45],["acrilico",1.4,-.5],["acrilico",-1.4,-.5],["globo",1.45,.25,-10,.95],["globo",-1.5,.3,12,.95],["numero",.05,.4,0,.75,"60"]]},{id:"f-lavanda",post:1,n:"verde com lavanda",t:"casamento",ig:"p/DcQizyIkYb6",pal:1,amb:"sala",gc:{painel:"#8FA37C"},l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",0,-.7],["bolo",0,-.72,0,1.05],["vasoalto",-1.45,-.85],["vasoalto",1.45,-.85],["arranjo",-.7,-.72],["arranjo",.7,-.72],["chao",-.55,0,0,.85],["chao",.55,0,20,.85],["ripada",-2.15,-.1,0,.9],["ripada",2.15,-.1,0,.9],["doces",-2.15,-.1,0,.6],["doces",2.15,-.1,0,.6],["lanterna",-1.2,.35],["lanterna",1.2,.35,180]]},{id:"f-pink",post:1,n:"rosa pink",t:"casamento",ig:"p/DdCMIAZoInV",pal:3,amb:"sala",gc:{painel:"#FBF8F2",flor:"#D9327C"},l:[["cortina",0,-1.6],["trio",0,-1.3,0,1,"","#F6B6CF"],["cilindros",0,-.5,0,1.05,"","#FFFFFF"],["bolo",0,-.5],["doces",-.82,-.37,0,.6],["velas",.78,-.33],["vasoalto",-1.75,-.55],["vasoalto",1.75,-.55],["chao",-1,.3,0,.9],["chao",1,.3,30,.9]]},{id:"f-mar",post:1,n:"altar de frente pra \xE1gua",t:"casamento",ig:"p/DZc7XxwjkGx",pal:6,amb:"jardim",gc:{flor:"#FFFFFF"},l:[["arco",0,-1.2,0,1.05,"","#FFFFFF"],["chao",-1.05,-.95,0,1.1],["chao",1.05,-.95,20,1.1],["vasoalto",-1.65,-.9],["vasoalto",1.65,-.9],["passarela",0,1.1,0,1,"","#F1E4CC"],["cadeiras",-1.75,.6],["cadeiras",1.75,.6],["cadeiras",-1.75,1.5],["cadeiras",1.75,1.5],["samambaia",-.75,-.6,0,.8],["samambaia",.75,-.6,0,.8]]},{id:"f-serenity",post:1,n:"azul serenity",t:"15 anos",ig:"p/DOQnr71jofO",pal:5,amb:"sala",l:[["cortina",0,-1.7,0,1,"","#FFFFFF"],["redondo",0,-1.4,0,1.05],["coluna",-1.35,-1.15,0,.95],["cilindros",0,-.45],["bolo",0,-.45],["doces",-.78,-.33,0,.55],["arranjo",.74,-.29,0,.8],["vasoalto",1.6,-.6],["velas",-.3,.35,0,1.3],["chao",1.05,.25,0,.85]]},{id:"madeira",n:"mesa de madeira com verde",t:"casamento",pal:0,amb:"sala",l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",0,-.7],["bolo",.1,-.72],["arranjo",-.72,-.72],["arranjo",.82,-.75],["doces",-.35,-.52,0,.8],["samambaia",-.6,-.15],["samambaia",.5,-.1,60,.85],["ripada",-1.75,-.3],["ripada",-2.3,.35,0,.85],["bandeja",-1.75,-.3,20],["tapete",.1,.5,0,.75]]},{id:"cerimonia",n:"cerim\xF4nia no jardim",t:"casamento",pal:7,amb:"jardim",l:[["pergolado",0,-1.4],["madeira",0,-1.35,0,.55],["arranjo",0,-1.35],["passarela",0,1.1],["cadeiras",-1.75,.4],["cadeiras",1.75,.4],["cadeiras",-1.75,1.35],["cadeiras",1.75,1.35],["chao",-1.55,-1,0,.8],["chao",1.55,-1,0,.8],["arranjo",-.8,.9,0,.9],["arranjo",.8,.9,0,.9]]},{id:"quinze",n:"noite de 15 anos",t:"15 anos",pal:5,amb:"noite",l:[["cortina",0,-1.7],["trio",0,-1.35],["cilindros",0,-.55],["bolo",0,-.55],["doces",-.78,-.43,0,.55],["bandeja",.74,-.39,0,.9],["vasoalto",-1.75,-.5],["vasoalto",1.75,-.5],["numero",1.45,.45,-14,.95,"15"],["chao",-1.35,.25,0,.8],["velas",-.3,.3,0,1.4],["velas",.55,.25,40,1.2]]},{id:"infantil",n:"festa de crian\xE7a",t:"infantil",pal:8,amb:"sala",l:[["redondo",.1,-1.35],["portal",-1.35,-1.2,0,.85],["baloes",0,-1.1],["cilindros",0,-.35],["bolo",0,-.35,0,.9],["urso",-.78,-.23,14,.75],["doces",.74,-.19,0,.5],["numero",1.65,.1,-12,.9,"1"],["presente",-1.6,.2,18],["cacho",2,-.75,0,.85],["tapete",0,.55,0,.85],["urso",1.05,.55,-30]]},{id:"empresa",n:"jantar de empresa",t:"empresa",pal:7,amb:"sala",l:[["arco",0,-1.8],["vasoalto",-1.3,-1.6],["vasoalto",1.3,-1.6],["convidados",-1.7,.1],["convidados",1.7,.1],["convidados",0,1.35,30],["samambaia",-2.7,-1.5,0,1.2],["samambaia",2.7,-1.5,0,1.2]]},{id:"lounge",n:"lounge pra receber",t:"empresa",pal:4,amb:"noite",l:[["parede",0,-1.6],["sofa",0,-.7],["tapete",0,.2,0,1.05],["ripada",0,.35,0,.8],["velas",-.05,.35,0,.9],["vasoalto",-1.4,-1],["samambaia",1.45,-.9,0,1.2],["pendentes",0,-.9]]}].map(i=>r5[i.id]||i)];var qp=11,kt=()=>(qp=qp*16807%2147483647)/2147483647,na=(i,e,t,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new _i(r);return a.colorSpace=nn,a.wrapS=a.wrapT=ms,a.repeat.set(n,s),a.anisotropy=4,a},Nn=i=>new zn({roughness:.95,...i}),xo=(i,e,t,n=0,s=0,r=0)=>{let a=new ht(new Zt(i,e).rotateX(-Math.PI/2),t);return a.position.set(n,s,r),a.receiveShadow=!0,a},Zp=(i,e,t,n)=>{let s=new ht(new Zt(i,e),t);return s.position.set(0,e/2,n),s.receiveShadow=!0,s},Yp=(i,e,t,n)=>(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a);for(let o=0;o<t;o++)s.fillStyle=e[o%e.length],s.globalAlpha=.25+kt()*.5,s.fillRect(kt()*r,kt()*a,n[0],n[1]);s.globalAlpha=1},jp=(i,e,t)=>(n,s,r)=>{let a=(t?s:r)/e;for(let o=0;o<e;o++){n.fillStyle=i[o%i.length],t?n.fillRect(o*a,0,a,r):n.fillRect(0,o*a,s,a),n.globalAlpha=.1,n.fillStyle="#2b1609";for(let l=0;l<16;l++)t?n.fillRect(o*a+kt()*a,kt()*r,1.5,40+kt()*200):n.fillRect(kt()*s,o*a+kt()*a,40+kt()*200,1.5);n.globalAlpha=.55,t?n.fillRect(o*a,0,2.5,r):n.fillRect(0,o*a,s,2.5),n.globalAlpha=1}};function yo(i,e,t,n,s=0,r=1){let a=new sn(1,24,18),o=a.attributes.position;for(let u=0;u<o.count;u++){let d=1+Math.sin(o.getX(u)*9)*Math.cos(o.getY(u)*8+o.getZ(u)*7)*.09+Math.sin(o.getX(u)*23+2)*Math.cos(o.getY(u)*21)*Math.sin(o.getZ(u)*19)*.07;o.setXYZ(u,o.getX(u)*d,o.getY(u)*d,o.getZ(u)*d)}a.computeVertexNormals();let l=new Yn(a,Nn({color:"#fff"}),i),c=new _t,h=new Ge;for(let u=0;u<i;u++){let d=(.9+kt()*1.5)*r;c.compose(new R(-t/2+u/i*t+kt()*1.4,s+d*(.45+kt()*.75),e-kt()*3),new yt().setFromEuler(new Rt(kt()*6,kt()*6,0)),new R(d*1.15,d,d)),l.setMatrixAt(u,c),l.setColorAt(u,h.set(n[u%n.length]))}return l}var Zc=["#5F7F48","#75955A","#4C6B3A","#86A268"];function a5(i){let e=new Gs(.007,.075,3);e.translate(0,.035,0);let t=new Yn(e,Nn({color:"#fff"}),i),n=new _t,s=new Ge;for(let r=0;r<i;r++){let a=.6+kt()*.9;n.compose(new R((kt()-.5)*11,0,-4+kt()*8.5),new yt().setFromEuler(new Rt((kt()-.5)*.9,kt()*6,(kt()-.5)*.9)),new R(1,a,1)),t.setMatrixAt(r,n),t.setColorAt(r,s.set(["#7FA050","#6B8E42","#93B061"][r%3]))}return t.receiveShadow=!0,t}function Zu(i,e,t,n){let s=new Ft,r=Nn({color:"#8A6E50"}),a=new xi(new R(0,0,0),new R(n*.15,t*.55,0),new R(n*.9,t,0)),o=new ht(new On(a,18,.085,8),r);o.castShadow=!0,s.add(o);let l=[],c=new sn(1,5,4);c.scale(.13,.04,1),c.translate(0,0,.9);for(let u=0;u<13;u++){let d=u/13*6.283;for(let f=0;f<13;f++){let p=f/13,x=.45-p*1.25;for(let g of[-1,1]){let m=new yt().setFromEuler(new Rt(-x+.3,d+g*.75,0,"YXZ"));l.push(new _t().compose(new R(n*.9+Math.sin(d)*p*1.7,t+Math.sin(.5)*p*1.1-p*p*1.35,Math.cos(d)*p*1.7),m,new R().setScalar(.3*(1.1-p*.55))))}}}let h=new Yn(c,Nn({color:"#6A8C46"}),l.length);return l.forEach((u,d)=>h.setMatrixAt(d,u)),h.castShadow=!0,s.add(h),s.position.set(i,0,e),s}function Jp(i,e,t=160,n=70){let s=new Zt(t,n,150,90).rotateX(-Math.PI/2),r=s.attributes.position;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getZ(o);r.setY(o,Math.sin(c*.9+Math.sin(l*.17)*1.6)*.06+Math.sin(l*.6+c*1.7)*.035)}s.computeVertexNormals();let a=new ht(s,Nn({color:e,roughness:.22,metalness:.15}));return a.position.set(0,-.12,i-n/2),a}var vo={praia(){let i=Nn({map:na(512,512,Yp("#D8C29C",["#C4AB80","#EADBBE","#B1976C"],5200,[2,2]),14,14)}),e=new Zt(70,13,90,40).rotateX(-Math.PI/2),t=e.attributes.position;for(let o=0;o<t.count;o++){let l=t.getZ(o),c=t.getX(o),h=Math.max(0,Math.hypot(c,l+1)-3.6);t.setY(o,Math.min(1,h*.25)*(Math.sin(c*1.1)*Math.cos(l*1.6)*.05)-Math.max(0,-l-3.6)*.045)}e.computeVertexNormals();let n=new ht(e,i);n.position.z=.5,n.receiveShadow=!0;let s=new ht(new Zt(70,.5,140,1).rotateX(-Math.PI/2),Nn({color:"#FFFFFF",transparent:!0,opacity:.85})),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,r.getZ(o)*(.6+Math.sin(r.getX(o)*2.1)*.35)+Math.sin(r.getX(o)*.55)*.22);s.position.set(0,-.015,-5.1);let a=s.clone();return a.position.set(3,-.03,-7.2),a.scale.set(1,1,.5),[n,xo(90,20,i,0,-.02,13),Jp(-5,"#4FA3B5"),s,a,Zu(-4.6,-3,4.6,1),Zu(5.4,-4.2,5.4,-1),Zu(-6.6,-4.6,5.6,1)]},gramado(){let i=Nn({map:na(512,512,Yp("#7C9A50",["#6A8842","#8FAE60","#587538","#A3BC73"],7e3,[2,5]),26,26)});return[xo(110,110,i),a5(5200),yo(190,-13,60,Zc,0,.95),yo(60,-14,60,Zc,1.6,.9),yo(34,-9.5,44,["#6F8F52","#809F5E"],-.35,.55),Zp(80,.9,Nn({color:"#D9D3C6"}),-9)]},deck(){let i=Nn({map:na(1024,512,jp(["#8D6B4F","#9B7859","#84634A","#A3805F"],12),2.2,1.6),roughness:.8}),e=Nn({color:"#4A2F20",roughness:.7}),t=[xo(13,8.4,i,0,0,.8),Jp(-3.2,"#6F9CA3",120,26),yo(230,-27,74,Zc,-.2,1.05),yo(80,-28,74,Zc,1.7,1)];for(let s=0;s<=8;s++){let r=new ht(new yn(.09,1.02,.09),e);r.position.set(-5.6+s*1.4,.51,-2.75),r.castShadow=!0,t.push(r)}for(let s of[.38,.68,1.02]){let r=new ht(new yn(11.4,.06,.07),e);r.position.set(0,s,-2.75),r.castShadow=!0,t.push(r)}for(let s of[-3.3,3.3]){let r=new ht(new yn(.18,4,.18),e);r.position.set(s,2,-2.6),r.castShadow=!0,t.push(r)}let n=new ht(new yn(12,.2,.2),e);return n.position.set(0,3.45,-2.6),t.push(n),t},madeira(){return[xo(26,26,Nn({map:na(512,512,(i,e,t)=>{i.fillStyle="#DDD3C4",i.fillRect(0,0,e,t),i.strokeStyle="#B9AD9B",i.lineWidth=3,i.strokeRect(0,0,e,t),i.globalAlpha=.12;for(let n=0;n<40;n++)i.fillStyle=n%2?"#fff":"#a89a84",i.beginPath(),i.ellipse(kt()*e,kt()*t,60,12,kt()*3,0,7),i.fill()},34,34),roughness:.55})),Zp(26,7.5,Nn({map:na(1024,1024,jp(["#B87A45","#A96C3A","#C58A53","#B0733F","#9F6433","#BD8049"],12),3.4,3.6),roughness:.75}),-2.55)]},cortinas(){let i=new Zt(16,5,700,1),e=i.attributes.position;for(let n=0;n<e.count;n++)e.setZ(n,Math.sin(e.getX(n)*15)*.055+Math.sin(e.getX(n)*6.1)*.05);i.computeVertexNormals();let t=new ht(i,Nn({color:"#F5EFE3",side:Ht}));return t.position.set(0,2.5,-2.4),t.receiveShadow=!0,[xo(26,26,Nn({map:na(512,512,(n,s,r)=>{n.fillStyle="#E6E1D8",n.fillRect(0,0,s,r),n.strokeStyle="#C6BFB2",n.lineWidth=2,n.strokeRect(0,0,s,r)},34,34),roughness:.42})),t]}},o5=[["#4F93D6","#BBD9EE","#EAF3F7"],["#6A7FB5","#E9A98C","#FFD9A3"],["#070D22","#141E42","#2C3763"]];function $p(){let i=new sn(95,32,24),e=i.attributes.position.count;i.setAttribute("color",new _n(new Float32Array(e*3),3));let t=new ht(i,new En({vertexColors:!0,side:rn,fog:!1})),n=new Pt,s=[];for(let a=0;a<420;a++){let o=kt()*6.283,l=.06+kt()*.9;s.push(Math.cos(o)*Math.sqrt(1-l*l)*88,l*88,-Math.abs(Math.sin(o))*Math.sqrt(1-l*l)*88)}n.setAttribute("position",new at(s,3));let r=new Vs(n,new xs({color:"#DDE6FF",size:1.6,sizeAttenuation:!1}));return r.raycast=()=>{},t.add(r),t.userData.pinta=a=>{let[o,l,c]=o5[a].map(f=>new Ge(f)),h=i.attributes.position,u=i.attributes.color,d=new Ge;for(let f=0;f<e;f++){let p=Math.max(0,h.getY(f)/95);p<.16?d.copy(c).lerp(l,p/.16):d.copy(l).lerp(o,Math.min(1,(p-.16)/.5)),u.setXYZ(f,d.r,d.g,d.b)}u.needsUpdate=!0,r.visible=a===2},t}function l5(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");if(t.fillStyle=i==="jardim"?"#cfc7b4":i==="noite"?"#fff":"#8d8478",t.fillRect(0,0,512,512),i==="sala"){t.filter="blur(5px)",t.fillStyle="#fff";for(let s=0;s<2;s++){let r=100+s*165;for(let a=0;a<4;a++)t.fillRect(r,210+a*66,145,56);t.beginPath(),t.arc(r+72.5,200,72.5,Math.PI,0),t.fill()}t.filter="blur(7px)",t.fillStyle="#8d8478cc";for(let s=0;s<26;s++)t.save(),t.translate(60+s*61%180,60+s*97%300),t.rotate(s),t.beginPath(),t.ellipse(0,0,34,8,0,0,7),t.fill(),t.restore()}if(i==="jardim"){t.filter="blur(9px)",t.fillStyle="#fff";for(let s=0;s<90;s++)t.beginPath(),t.ellipse(s*137%512,s*211%512,18+s%24,12+s%15,s,0,7),t.fill()}if(i==="noite"){let s=t.createRadialGradient(256,256,20,256,256,256);s.addColorStop(0,"#fff"),s.addColorStop(.6,"#cbb"),s.addColorStop(1,"#221"),t.fillStyle=s,t.fillRect(0,0,512,512)}let n=new _i(e);return n.colorSpace=nn,n}var Mo={sala:{n:"sal\xE3o claro",chao:"#E3D2B7",par:"#F1E7D8",sol:"#FFE6C2",f:235,pos:[5.2,6.4,6.6],ceu:"#FFF6E8",solo:"#D9C4A2",h:.95,env:.42,exp:1.02},jardim:{n:"jardim",chao:"#8FA36B",par:"#DCE8E4",sol:"#FFE3B0",f:330,pos:[-6,7.5,5.5],ceu:"#E8F4FF",solo:"#8FA36B",h:1.25,env:.5,exp:1.02},praia:{n:"praia",fora:1,chao:"#EAD9B8",par:"#CFE3EE",sol:"#FFEFD2",f:215,pos:[-5.5,7.5,5.5],ceu:"#DDEEFF",solo:"#D9C39B",h:.9,env:.36,exp:.92,liso:1},gramado:{n:"gramado",fora:1,chao:"#7C9A50",par:"#CFE3EE",sol:"#FFEFD2",f:235,pos:[-6,7.5,5],ceu:"#DDEEFF",solo:"#7C9A50",h:.85,env:.36,exp:.95,liso:1},deck:{n:"deck no rio",fora:1,chao:"#8D6B4F",par:"#CFE3EE",sol:"#FFEBC8",f:235,pos:[5.6,7,5.4],ceu:"#DDEEFF",solo:"#8D6B4F",h:.85,env:.38,exp:.95,liso:1},madeira:{n:"parede de madeira",chao:"#DDD3C4",par:"#B87A45",sol:"#FFE6C2",f:230,pos:[5.2,6.4,6.6],ceu:"#FFF3E0",solo:"#C9A67C",h:.95,env:.42,exp:1.02},cortinas:{n:"sal\xE3o com cortina",chao:"#E6E1D8",par:"#F5EFE3",sol:"#FFEACB",f:165,pos:[5.2,6.4,6.6],ceu:"#FFF8EC",solo:"#CFC4B2",h:.72,env:.34,exp:.98,liso:1},noite:{n:"sal\xE3o \xE0 noite",chao:"#8A6B52",par:"#6A4F3E",sol:"#FFD9A0",f:240,pos:[2.4,7,6.4],ceu:"#FFDDB0",solo:"#3A2B22",h:.55,env:.3,exp:1.12}},Yc=[["dia",1,1,1,null,1,.32],["fim de tarde",.95,.62,.7,"#FF9E4F",1.04,1],["noite",.16,.26,.3,"#A9BCF0",1.16,1.9]];function Kp(i,{fixo:e=!1,dpr:t}={}){let n=new Rc({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.setPixelRatio(t||Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=js,n.toneMapping=$a;let s=new gs,r=new gn(32,1,.1,200),a=new qr(n);s.environment=a.fromScene(new Nc,.04).texture,r.position.set(.7,1.7,7.1);let o=new Ga("#fff","#ccc",1),l=new Wa("#fff",200,0,.52,.7,1.6);l.castShadow=!0,l.shadow.mapSize.set(e?2048:1536,e?2048:1536),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.camera.near=2,l.shadow.camera.far=18,l.target.position.set(0,.8,-.4),s.add(o,l,l.target);let c=[[14,0]];for(let O=0;O<=14;O++){let Q=O/14*Math.PI/2;c.push([-2.35-Math.sin(Q)*.5,.5-Math.cos(Q)*.5])}c.push([-2.85,7]);let h=new Zt(26,1,1,c.length-1),u=h.attributes.position,d=new Float32Array(u.count*3);for(let O=0;O<c.length;O++)for(let Q=0;Q<2;Q++)u.setXYZ(O*2+Q,Q?13:-13,c[O][1],c[O][0]);h.computeVertexNormals(),h.setAttribute("color",new _n(d,3));let f=new ht(h,new zn({vertexColors:!0,roughness:.95,side:Ht}));f.receiveShadow=!0,s.add(f);let p=new Ft;s.add(p);{let O=new sn(1,20,14),Q=O.attributes.position;for(let le=0;le<Q.count;le++){let Me=1+Math.sin(Q.getX(le)*11)*Math.cos(Q.getY(le)*10+Q.getZ(le)*9)*.055;Q.setXYZ(le,Q.getX(le)*Me,Q.getY(le)*Me,Q.getZ(le)*Me)}O.computeVertexNormals();let G=new Yn(O,new zn({color:"#fff",roughness:1}),220),j=new _t,se=new Ge;for(let le=0;le<220;le++){let Me=.3+le*37%50/170,De=le%5;j.compose(new R(-8+le*.073,.15+De*.42+Math.sin(le*.3)*.12,-2.5+le*53%20/90),new yt().setFromEuler(new Rt(le,le*2,0)),new R(Me,Me,Me*.5)),G.setMatrixAt(le,j),G.setColorAt(le,se.set(["#6F8F57","#86A468","#5C7B47"][le%3]))}G.receiveShadow=!0,p.add(G)}let x=new Ft;s.add(x);let g={},m=null,S=new ht(new Zt(40,40).rotateX(-Math.PI/2),new Br({opacity:.42})),C=new ht(new Zt(40,12),new Br({opacity:.2}));C.position.set(0,6,-2.2),S.receiveShadow=C.receiveShadow=!0,S.visible=C.visible=!1,s.add(S,C);let M=Array.from({length:e?6:innerWidth<700?4:6},()=>{let O=new Zs("#fff",0,6,1.7);return s.add(O),O}),P=Object.keys(qc),y={hora:0,luz:!0,esp:null,amb:"sala",pal:0,cores:Bi[0].slice(1),itens:[],gc:{}},_=new Ft;s.add(_);let T={},U=new ht(new Oa(.94,1,64).rotateX(-Math.PI/2),new En({color:"#5A4334",transparent:!0,opacity:.8,depthTest:!1}));U.renderOrder=9,U.visible=!1,s.add(U);let L=!1,H=null,$=()=>{},z=!0,K=[],ne=new R,ce=()=>{z=!0};function ie(O,Q=y.hora){let G=O==="foto"&&y.esp;O==="foto"&&!G&&(O="sala"),!G&&y.esp&&(y.esp=null),y.amb=O,y.hora=Q;let j=Mo[G?"sala":O],se=Yc[Q],le=new Ge(j.chao),Me=new Ge(j.par);for(let ue=0;ue<c.length;ue++){let Ve=ci.smoothstep(ue,1,c.length-2),Pe=le.clone().lerp(Me,Ve);for(let Ee=0;Ee<2;Ee++)d.set([Pe.r,Pe.g,Pe.b],(ue*2+Ee)*3)}h.attributes.color.needsUpdate=!0,vo[O]&&!g[O]&&(g[O]=new Ft,g[O].add(...vo[O]()),x.add(g[O])),Object.entries(g).forEach(([ue,Ve])=>Ve.visible=ue===O),f.visible=!vo[O]&&!G,p.visible=O==="jardim",j.fora&&!m&&(m=$p(),s.add(m)),m&&(m.visible=!!j.fora,j.fora&&m.userData.pinta(Q)),s.background=G?null:Q&&!j.fora?Me.clone().multiplyScalar(Q===2?.12:.8):Me,n.setClearColor(0,0),S.visible=C.visible=!!G,i.style.background=G?`url(${G===!0?y.esp.url:G.url}) center/100% 100%`:"",l.color.set(se[4]||j.sol),se[4]&&Q===1&&l.color.lerp(new Ge(j.sol),.35);let De=Q===2&&(j.fora||O==="jardim")?.42:1;if(l.intensity=j.f*se[1]*De,l.position.set(...j.pos),Q===1&&(l.position.y*=.62),l.map=j.liso||G?null:T[O]||=l5(vo[O]?"sala":O),o.color.set(j.ceu),Q&&o.color.lerp(new Ge(Q===1?"#FFC79A":"#8FA3DA"),.5),o.groundColor.set(j.solo),o.intensity=j.h*se[2]*De,s.environmentIntensity=j.env*se[3]*De,n.toneMappingExposure=j.exp*se[5],G){let ue=y.esp;n.toneMappingExposure*=ci.clamp(.52+ue.claro*.9,.55,1.25),o.color.lerp(new Ge(ue.tom),.55),ge()}oe(),s.traverse(ue=>{ue.material?.map}),We(),ce()}function oe(){let O=[],Q=new R,G=Yc[y.hora][6]*(y.amb==="noite"?1.3:y.hora===2&&(Mo[y.amb]?.fora||y.amb==="jardim")?1.9:1);y.luz&&_.traverse(se=>{se.userData.pl&&(se.getWorldPosition(Q),O.push([Q.clone(),se.userData.pl]))});let j=[];O.sort((se,le)=>le[1].f-se[1].f).forEach(se=>{j.length<M.length&&!j.some(le=>le[0].distanceTo(se[0])<.7)&&j.push(se)}),M.forEach((se,le)=>{let Me=j[le];se.intensity=Me?Me[1].f*1.5*G:0,Me&&(se.position.copy(Me[0]),se.color.set(Me[1].cor))})}function X(O){y.luz=O,qu(O),y.itens.forEach(D),v()}function ge(){let O=y.esp,Q=Math.tan(r.fov*Math.PI/360),G=O.olho,j=Math.atan(O.yf*Q),se=Math.atan(O.yc*Q),le=-se+.002,Me=-j-.002;for(let Pe=0;Pe<40;Pe++){let Ee=(le+Me)/2;Math.tan(-(Ee+j))*(O.alt-G)-Math.tan(Ee+se)*G>0?le=Ee:Me=Ee}let De=(le+Me)/2,ue=ci.clamp(G/Math.tan(Math.max(.01,-(De+j))),1.5,30),Ve=O.giro*Math.PI/180;r.position.set(Math.sin(Ve)*ue-O.lado,G,-2.2+Math.cos(Ve)*ue),r.rotation.set(De,Ve,0,"YXZ"),O.dist=ue,r.updateMatrixWorld(),ce()}function Se(O){if(!O){y.esp=null,ie("sala"),r.position.set(.7,1.7,7.1);return}y.esp={yf:-.35,yc:.75,alt:2.8,olho:1.5,giro:0,lado:0,claro:.6,tom:"#fff",f35:26,...y.esp,...O};let Q=y.esp;r.fov=2*Math.atan(18/Q.f35*Q.h/Math.max(Q.w,Q.h))*180/Math.PI,r.aspect=Q.w/Q.h,r.updateProjectionMatrix(),ie("foto")}let Ie=(O,Q,G)=>{let j=document.createElement("canvas");j.width=Q,j.height=G;let se=j.getContext("2d");return se.drawImage(y.esp.img,0,0,Q,G),se.drawImage(i,0,0,Q,G),j.toDataURL("image/jpeg",.92)},qe=(O,Q)=>y.esp?y.esp.w>y.esp.h?[1600,Math.round(1600*y.esp.h/y.esp.w)]:[Math.round(1600*y.esp.w/y.esp.h),1600]:[O,Q],fe=new qa,Te=new R(0,-1,0);function Le(O){let Q=Wt[O.id];if(Q.teto)return 0;let G=y.itens.filter(se=>se!==O&&(Wt[se.id].sobe||Q.pousa&&Wt[se.id].g==="mesas")).map(se=>se.o);if(!G.length||Q.sobe)return 0;fe.set(new R(O.x,3.4,O.z),Te);let j=fe.intersectObjects(G,!0).filter(se=>!se.object.isInstancedMesh)[0];return j?j.point.y:0}function Ze(O){O.o.position.set(O.x,Le(O)+(O.y||0),O.z),O.o.rotation.y=O.r*Math.PI/180,O.o.scale.setScalar(O.s)}let v=()=>{y.itens.filter(O=>Wt[O.id].sobe).forEach(Ze),_.updateMatrixWorld(!0),y.itens.filter(O=>!Wt[O.id].pousa&&!Wt[O.id].sobe).forEach(Ze),_.updateMatrixWorld(!0),y.itens.filter(O=>Wt[O.id].pousa).forEach(Ze),_.updateMatrixWorld(!0),oe(),te(),ce()},E=O=>Gp(O,y.cores,y.gc),w=O=>{_.remove(O),O.traverse(Q=>{Q.geometry&&!Wp.has(Q.geometry)&&Q.geometry.dispose(),Q.isInstancedMesh&&Q.dispose()})};function D(O){O.o&&w(O.o),O.o=Vp(O.id,E(O),{txt:O.txt}),O.o.traverse(Q=>Q.userData.it=O),_.add(O.o)}function ee(O,Q={},G){let j=Wt[O];if(!j)return;let se={id:O,x:0,z:j.g==="fundo"?-1.4:.6,r:0,s:1,...j.num?{txt:j.txt}:{},...Q};if(!G&&!se.c){let le={};ti[O].forEach(([,Me],De)=>{let ue=le[Me]=(le[Me]??-1)+1;if(!["flor","balao","mesa","cadeira","madeira","metal"].includes(Me)||!y.itens.some(Pe=>ti[Pe.id].some((Ee,lt)=>Ee[1]===Me&&Array.isArray(Pe.c)&&Pe.c[lt])))return;let Ve=me(Me);(se.c||=[])[De]=Ve[ue%Ve.length]})}return D(se),y.itens.push(se),G||(v(),se.o.userData.t0=performance.now(),K.push(se),B(se)),se}function te(){if(!H){U.visible=!1;return}let O=Wt[H.id].larg*H.s/2;U.scale.setScalar(Math.max(.3,O*1.05)),U.position.set(H.x,H.o.position.y+.025,H.z),U.visible=!0}let F=!1;function B(O){H=O,te(),ce(),$("sel",O)}function N(O=H){O&&(w(O.o),y.itens=y.itens.filter(Q=>Q!==O),H===O&&B(null),v(),$("muda"))}let q=()=>{y.itens.forEach(O=>w(O.o)),y.itens=[],y.gc={},B(null)},J=(O,Q)=>O==="tudo"||O===Q,pe=()=>P.filter(O=>y.itens.some(Q=>ti[Q.id].some(G=>G[1]===O)));function me(O){let Q=new Map;return y.itens.forEach(G=>{let j=E(G);ti[G.id].forEach((se,le)=>{J(O,se[1])&&Q.set(j[le],(Q.get(j[le])||0)+1)})}),[...Q].sort((G,j)=>j[1]-G[1]).map(G=>G[0])}function W(O,Q,G){if(!Array.isArray(O.c)){let j=E(O);O.c=typeof O.c=="string"?ti[O.id].map((se,le)=>se[1]===ti[O.id][0][1]?j[le]:null):[]}O.c[Q]=G}function V(O,Q,G){Q=Q.toUpperCase(),G=G.toUpperCase(),Q!==G&&(y.itens.forEach(j=>{let se=E(j),le=ti[j.id].map((Me,De)=>J(O,Me[1])&&se[De]===Q?De:-1).filter(Me=>Me>=0);le.length&&(le.forEach(Me=>W(j,Me,G)),D(j))}),v())}function xe(O,Q,G){let j=0;y.itens.filter(se=>!G||se===G).forEach(se=>{let le=ti[se.id].map((De,ue)=>J(O,De[1])?ue:-1).filter(De=>De>=0);if(!le.length)return;let Me=le.length===1?j++:0;le.forEach((De,ue)=>W(se,De,Q[(ue+Me)%Q.length].toUpperCase())),D(se)}),v()}function k(O){y.gc={},y.itens.forEach(Q=>delete Q.c),y.pal=O,y.cores=Bi[O].slice(1),y.itens.forEach(D),v()}function dt(O,Q){let G=Rs.find(j=>j.id===O)||Rs[0];q(),y.pal=G.pal,y.cores=Bi[G.pal].slice(1);{let[j,se]=G.amb.split(".");y.esp||ie(j,+se||0)}y.gc={...G.gc},G.l.forEach(([j,se,le,Me=0,De=1,ue,Ve,Pe])=>ee(j,{x:se,z:le,r:Me,s:De,...Pe?{y:Pe}:{},...ue?{txt:ue}:{},...Ve?{c:Array.isArray(Ve)?[...Ve]:Ve}:{}},!0)),v(),Q||y.itens.forEach((j,se)=>{j.o.userData.t0=performance.now()+se*55,j.o.scale.setScalar(.001),K.push(j)})}let ut=Object.keys(Wt),mt=()=>`${y.amb}${y.hora||!y.luz?"."+y.hora+(y.luz?"":".0"):""},${y.pal}${P.some(O=>y.gc[O])?","+P.map(O=>(y.gc[O]||"").replace("#","")).join("."):""}|`+y.itens.map(O=>[O.id,Math.round(O.x*100),Math.round(O.z*100),Math.round(O.r),Math.round(O.s*100),(O.txt||"").replace(/ /g,"_"),[].concat(O.c||[]).length||O.y?Array.from([].concat(O.c),Q=>(Q||"").replace("#","")).join("-").replace(/-+$/,""):"",O.y?Math.round(O.y*100):""].join(",").replace(/,+$/,"")).join(";");function Ae(O){try{let[Q,G]=O.split("|"),[j,se,le]=Q.split(","),[Me,De,ue]=j.split(".");return!Mo[Me]&&Me!=="foto"?!1:(q(),y.luz=ue!=="0",qu(y.luz),y.pal=Math.max(0,Math.min(Bi.length-1,+se||0)),y.cores=Bi[y.pal].slice(1),ie(Me,Math.min(2,Math.max(0,+De||0))),(le||"").split(".").forEach((Ve,Pe)=>{P[Pe]&&/^[0-9a-f]{6}$/i.test(Ve)&&(y.gc[P[Pe]]="#"+Ve)}),G.split(";").slice(0,60).forEach(Ve=>{let[Pe,Ee,lt,Bt,mn,Is,Wn,rr]=Ve.split(","),ls=(Is||"").replace(/_/g," "),en=(Ct,ni,Ti)=>Math.min(Ti,Math.max(ni,+Ct||0));ut.includes(Pe)&&ee(Pe,{x:en(Ee,-450,450)/100,z:en(lt,-220,320)/100,r:en(Bt,-720,720),s:en(mn||100,40,180)/100,...rr?{y:en(rr,0,260)/100}:{},.../^[\p{L}\d &+!.♥]{1,16}$/u.test(ls)&&ls.trim()?{txt:ls}:{},.../^[0-9a-f]{6}$/i.test(Wn||"")?{c:"#"+Wn}:/^[0-9a-f-]{6,60}$/i.test(Wn||"")?{c:Wn.split("-").map(Ct=>/^[0-9a-f]{6}$/i.test(Ct)?"#"+Ct:null)}:{}},!0)}),v(),y.itens.length>0)}catch{return!1}}let st=new Lc(r,i);st.target.set(0,1.1,-.5),st.enablePan=!1,st.minDistance=3.2,st.maxDistance=11,st.minPolarAngle=.75,st.maxPolarAngle=1.53,st.minAzimuthAngle=-1.05,st.maxAzimuthAngle=1.05,st.enableDamping=!0,st.dampingFactor=.09,st.rotateSpeed=.6,st.enabled=!e,st.addEventListener("change",ce);function We(){let O=y.esp&&!e,Q=i.parentElement;if(!e)if(O){let le=parseFloat(getComputedStyle(Q).getPropertyValue("--tb"))||0,Me=Q.clientWidth,De=Q.clientHeight-le,ue=Math.min(Me/y.esp.w,De/y.esp.h),Ve=Math.round(y.esp.w*ue),Pe=Math.round(y.esp.h*ue);Object.assign(i.style,{width:Ve+"px",height:Pe+"px",left:(Me-Ve)/2+"px",top:(De-Pe)/2+"px",right:"auto",bottom:"auto"})}else["width","height","left","top","right","bottom"].forEach(le=>i.style[le]="");let G=e?i.parentElement:i,j=G.clientWidth,se=G.clientHeight;if(!(!j||!se)){if(y.esp){n.setSize(j,se,!1),ce();return}n.setSize(j,se,!1),r.aspect=j/se,r.fov=ci.clamp(2*Math.atan(Math.tan(ci.degToRad(16))*Math.max(1,1.25/r.aspect))*180/Math.PI,30,60),r.updateProjectionMatrix(),ce()}}let rt=new he,I=new In(new R(0,1,0),0),b=new R,Y=null,Qe=O=>{let Q=i.getBoundingClientRect();rt.set((O.clientX-Q.left)/Q.width*2-1,-(O.clientY-Q.top)/Q.height*2+1),fe.setFromCamera(rt,r)};if(!e){i.addEventListener("pointerdown",Q=>{if(!Q.isPrimary){Y=null,st.enabled=!0;return}Qe(Q);let G=fe.intersectObjects(_.children,!0)[0],j=G?.object.userData.it;Y=null,j?(I.constant=-G.point.y,Y={it:j,dx:j.x-G.point.x,dz:j.z-G.point.z,x:Q.clientX,y:Q.clientY,foi:!1},st.enabled=F):Y={it:null,x:Q.clientX,y:Q.clientY}},{capture:!0}),i.addEventListener("pointermove",Q=>{if(!F){if(!Y?.it){Q.pointerType==="mouse"&&(Qe(Q),i.style.cursor=fe.intersectObjects(_.children,!0)[0]?"grab":"");return}!Y.foi&&Math.hypot(Q.clientX-Y.x,Q.clientY-Y.y)<7||(Y.foi||(Y.foi=!0,$("antes"),H!==Y.it&&B(Y.it),$("pega"),i.setPointerCapture?.(Q.pointerId)),Qe(Q),fe.ray.intersectPlane(I,b)&&(Y.it.x=ci.clamp(b.x+Y.dx,-4.4,4.4),Y.it.z=ci.clamp(b.z+Y.dz,-2.1,3),v()))}});let O=Q=>{if(!Y)return;let G=Y;Y=null,st.enabled=!0,G.it&&!G.foi&&(!F||Math.hypot(Q.clientX-G.x,Q.clientY-G.y)<8)?B(H===G.it?null:G.it):G.foi?$("solta"):!G.it&&Math.hypot(Q.clientX-G.x,Q.clientY-G.y)<6&&B(null)};addEventListener("pointerup",O),addEventListener("pointercancel",()=>{Y=null,st.enabled=!0})}let be=O=>O>=1?1:1-Math.exp(-6.5*O)*Math.cos(9*O),we=!0,Ce;function ye(O){if(Ce=requestAnimationFrame(ye),!(!we||L)){if(y.esp||st.update(),K.length){let Q=performance.now();K=K.filter(G=>{let j=(Q-G.o.userData.t0)/750;return G.o.scale.setScalar(Math.max(.001,G.s*(j<0?0:be(j)))),j<1}),z=!0,K.length||v()}z&&(z=!1,n.render(s,r))}}e||(new ResizeObserver(We).observe(i.parentElement),new ResizeObserver(()=>{y.esp||We()}).observe(i),new IntersectionObserver(([O])=>{we=O.isIntersecting}).observe(i),i.addEventListener("webglcontextlost",O=>{O.preventDefault(),$("perdeu")}),We(),ye());function ve(O=1600,Q=1200,G="image/jpeg"){[O,Q]=qe(O,Q),y.esp||st.update();let j=U.visible,se=n.getPixelRatio(),le=r.aspect,Me=r.fov;U.visible=!1,n.setPixelRatio(1),n.setSize(O,Q,!1),r.aspect=O/Q,!e&&!y.esp&&(r.fov=32),r.updateProjectionMatrix(),n.render(s,r);let De=y.esp?Ie(0,O,Q):i.toDataURL(G,.9);return n.setPixelRatio(se),r.aspect=le,r.fov=Me,U.visible=j,We(),n.render(s,r),De}async function Re(O=1600,Q=1200,{n:G=56,limite:j=14e3,conta:se=()=>{}}={}){if(L)return null;L=!0,[O,Q]=qe(O,Q),y.esp||st.update();let le={a:U.visible,pr:n.getPixelRatio(),as:r.aspect,fv:r.fov,hi:o.intensity,ei:s.environmentIntensity,sp:l.position.clone(),rd:l.shadow.radius,tm:n.toneMapping},Me=new Tn(O,Q,{type:Vn}),De=new Tn(O,Q,{type:Vn,depthBuffer:!1}),ue=new Xa(o.color,le.hi*1.9),Ve=new Ys(-1,1,1,-1,0,1),Pe=new Zt(2,2);ue.castShadow=!0,ue.shadow.mapSize.set(1024,1024),Object.assign(ue.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:24}),ue.shadow.bias=-6e-4,ue.shadow.normalBias=.04,ue.target.position.set(0,.8,-.4),s.add(ue,ue.target);let Ee=new $n({uniforms:{t:{value:Me.texture}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D t; varying vec2 v; void main() { gl_FragColor = min(texture2D(t, v), vec4(12.)); }",blending:zl,blendEquation:Ji,blendSrc:Ja,blendDst:Ja,depthTest:!1,depthWrite:!1,toneMapped:!1}),lt=new $n({uniforms:{t:{value:De.texture},k:{value:1}},vertexShader:Ee.vertexShader,fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 v; void main() { vec4 q = texture2D(t, v) * k; float al = clamp(q.a, 0., 1.); vec3 c = q.rgb / max(al, .001); float d = distance(v, vec2(.5)); c = pow(c, vec3(1.07)) * 1.04; if (al > .999) c *= 1. - .22 * smoothstep(.45, .85, d); gl_FragColor = vec4(c, 1.); 
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor = vec4(gl_FragColor.rgb * al, al); }`,depthTest:!1,depthWrite:!1,blending:ji}),Bt=new gs,mn=new ht(Pe,Ee);mn.frustumCulled=!1,Bt.add(mn);let Is=null,Wn=0,rr=performance.now(),ls=n.autoClear;try{_.traverse(Ct=>{Ct.userData.halo&&(Ct.material.opacity=Math.min(1,Ct.userData.halo*(y.esp?.4:.8)))}),U.visible=!1,n.setPixelRatio(1),n.setSize(O,Q,!1),r.aspect=O/Q,!e&&!y.esp&&(r.fov=32),r.updateProjectionMatrix(),o.intensity=le.hi*.12,s.environmentIntensity=le.ei*.45,l.shadow.radius=1.5,n.setRenderTarget(De),n.setClearColor(0,0),n.clear();let en=(Ct,ni)=>{let Ti=1,Ds=0;for(;Ct>0;)Ti/=ni,Ds+=Ti*(Ct%ni),Ct=Math.floor(Ct/ni);return Ds};for(let Ct=0;Ct<G;Ct++){let ni=en(Ct+1,2),Ti=en(Ct+1,3),Ds=en(Ct+1,5),ar=en(Ct+1,7),or=.08+ni*.92,ra=Math.sqrt(1-or*or),cs=Ti*6.283,aa=Math.sqrt(Ds)*.62,lr=ar*6.283;if(ue.position.set(Math.cos(cs)*ra*10,.8+or*10,-.4+Math.abs(Math.sin(cs))*ra*10),l.position.copy(le.sp).add(ne.set(Math.cos(lr)*aa,Math.sin(lr)*aa,-Math.cos(lr)*aa*.6)),r.setViewOffset(O,Q,Ti-.5,ni-.5,O,Q),n.toneMapping=li,n.setRenderTarget(Me),n.autoClear=!0,n.render(s,r),n.autoClear=!1,n.setRenderTarget(De),n.render(Bt,Ve),Wn++,(Ct%2||e)&&(se(Wn/G),await new Promise(oa=>e?setTimeout(oa):requestAnimationFrame(oa))),performance.now()-rr>j&&Wn>=14)break}n.setRenderTarget(null),n.autoClear=!0,n.toneMapping=le.tm,mn.material=lt,lt.uniforms.k.value=1/Wn,n.render(Bt,Ve),Is=y.esp?Ie(0,O,Q):i.toDataURL("image/jpeg",.92),se(1)}catch(en){console.warn(en)}finally{_.traverse(en=>{en.userData.halo&&(en.material.opacity=en.userData.halo*.5)}),n.setRenderTarget(null),n.autoClear=ls,n.toneMapping=le.tm,r.clearViewOffset(),s.remove(ue,ue.target),ue.dispose(),Me.dispose(),De.dispose(),Ee.dispose(),lt.dispose(),Pe.dispose(),o.intensity=le.hi,s.environmentIntensity=le.ei,l.position.copy(le.sp),l.shadow.radius=le.rd,U.visible=le.a,n.setPixelRatio(le.pr),r.aspect=le.as,r.fov=le.fv,r.updateProjectionMatrix(),L=!1,We(),ce()}return Is}return ie("sala"),{luz:X,espaco:Se,camera:ge,st:y,temParte:pe,coresDaParte:me,troca:V,combina:xe,pinta:W,coresDe:E,capricha:Re,R:n,C:s,cam:r,ctl:st,add:ee,tira:N,escolhe:B,paleta:k,pronta:dt,ambiente:ie,le:mt,abre:Ae,foto:ve,limpa:q,todos:v,malha:D,pede:ce,tam:We,get sel(){return H},on:O=>$=O,set soVer(O){F=!!O},get soVer(){return F},grupo:_,desenha:()=>n.render(s,r)}}function e0({M:i,$:e,$$:t,Z:n,PECAS:s,som:r,guarda:a,ativos:o,conta:l,link:c}){let h=window.DD||{},u=v=>{try{return localStorage.getItem(v)}catch{return null}},d=(v,E)=>{try{E==null?localStorage.removeItem(v):localStorage.setItem(v,E)}catch{}},f={papel:null,cod:"",kids:!1,proj:null},p=async v=>{if(!h.api)return null;try{let E=new AbortController,w=setTimeout(()=>E.abort(),45e3),D=await(await fetch(h.api,{method:"POST",signal:E.signal,body:JSON.stringify(v)})).json();return clearTimeout(w),D}catch{return null}},x=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,""),g=async v=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("decor-dreams:"+v)))].map(E=>E.toString(16).padStart(2,"0")).join("");async function m(v){if(v=x(v),v.length<6)return!1;if((h.casa||[]).includes(await g(v)))f.papel="dona";else{let E=await p({acao:"acesso",codigo:v});if(!E?.ok)return!1;f.papel=E.papel==="dona"?"dona":"cliente"}return f.cod=v,d("dd-cod",v),document.body.classList.toggle("dona",f.papel==="dona"),!0}let S=v=>t("#desp [data-passo]").forEach(E=>E.hidden=E.dataset.passo!==v),C=v=>{e("#eaviso").textContent=v||""};async function M(){C(),e("#desp").showModal(),r("abre"),S(f.papel?"foto":"cod"),!f.papel&&u("dd-cod")&&await m(u("dd-cod"))&&S("foto")}let P=v=>{try{let E=new DataView(v);if(E.getUint16(0)!==65496)return 0;let w=2;for(;w<E.byteLength-12;){let D=E.getUint16(w),ee=E.getUint16(w+2);if(D===65505&&E.getUint32(w+4)===1165519206){let te=w+10,F=E.getUint16(te)===18761,B=me=>E.getUint16(me,F),N=me=>E.getUint32(me,F),q=(me,W)=>{for(let V=0,xe=B(me);V<xe;V++)if(B(me+2+V*12)===W)return me+2+V*12;return 0},J=q(te+N(te+4),34665);if(!J)return 0;let pe=q(te+N(J+8),41989);return pe?B(pe+8):0}if((D&65280)!==65280)return 0;w+=2+ee}}catch{}return 0},y=v=>{let E=document.createElement("canvas");E.width=E.height=24;let w=E.getContext("2d",{willReadFrequently:!0});w.drawImage(v,0,0,24,24);let D=w.getImageData(0,0,24,24).data,ee=0,te=0,F=0;for(let q=0;q<D.length;q+=4)ee+=D[q],te+=D[q+1],F+=D[q+2];let B=D.length/4*255,N=Math.max(ee,te,F);return{claro:(ee*.3+te*.59+F*.11)/B,tom:"#"+[ee,te,F].map(q=>Math.round(q/N*255).toString(16).padStart(2,"0")).join("")}},_=(v,E={})=>{let w=Math.min(1,1600/Math.max(v.width,v.height)),D=document.createElement("canvas");D.width=Math.round(v.width*w),D.height=Math.round(v.height*w),D.getContext("2d").drawImage(v,0,0,D.width,D.height),i.espaco({img:D,url:D.toDataURL("image/jpeg",.86),w:D.width,h:D.height,...y(D),...E}),o(),e("#tiraesp").hidden=!1};async function T(v){if(!v||!/^image\//.test(v.type))return C("Escolha uma foto.");let E=P(await v.slice(0,2e5).arrayBuffer()),w=URL.createObjectURL(v),D=new Image;D.onload=()=>{URL.revokeObjectURL(w),_(D,{f35:E>=10&&E<=120?E:26,yf:-.35,yc:.7,alt:2.8,giro:0,lado:0}),e("#desp").close(),$(!0),r("brilho")},D.onerror=()=>C("N\xE3o consegui abrir essa foto. Tenta um print dela."),D.src=w}let U,L=v=>{if(!U){U=new Ft;let E=new Za(8,8,"#CAA869","#CAA869");E.material.transparent=!0,E.material.opacity=.75,E.position.set(0,.01,1.8);let w=new wn;w.moveTo(-.2,0),w.lineTo(-.23,1.2),w.quadraticCurveTo(-.23,1.42,0,1.43),w.quadraticCurveTo(.23,1.42,.23,1.2),w.lineTo(.2,0);let D=new En({color:"#CAA869",transparent:!0,opacity:.85}),ee=new ht(new Ur(w),D),te=new ht(new Fr(.125,32),D);te.position.y=1.575,ee.add(te),ee.position.set(0,0,-1.3),U.add(E,ee),i.C.add(U)}U.visible=v,i.grupo.visible=!v,i.pede()},H=()=>{let v=e("#c3d").getBoundingClientRect(),E=e("#palco3").getBoundingClientRect(),w=i.st.esp;if(w){e("#edist").textContent=w.dist<4.6?`Voc\xEA est\xE1 a uns ${w.dist.toFixed(1).replace(".",",")} m da parede. Pra caber a festa inteira, tira outra foto mais de longe.`:`Voc\xEA est\xE1 a uns ${w.dist.toFixed(1).replace(".",",")} m da parede.`;for(let[D,ee]of[["yc","#ltopo"],["yf","#lchao"]])Object.assign(e(ee).style,{left:v.left-E.left+"px",width:v.width+"px",top:v.top-E.top+v.height*(1-w[D])/2+"px"})}};function $(v){if(v&&!i.st.esp)return M();if(i.escolhe(null),e("#ajuste").hidden=!v,document.body.classList.toggle("ajustando",v),L(v),v){let E=i.st.esp;e("#ealt").value=String(E.alt),e("#egiro").value=E.giro,e("#elado").value=E.lado,requestAnimationFrame(()=>{i.tam(),H()})}else requestAnimationFrame(()=>i.tam()),a()}for(let[v,E]of[["#ltopo","yc"],["#lchao","yf"]]){let w=e(v),D=ee=>{let te=i.st.esp,F=E==="yc"?[te.yf+.12,.98]:[-.96,te.yc-.12];te[E]=Math.min(F[1],Math.max(F[0],ee)),i.camera(),H()};w.addEventListener("pointerdown",ee=>{w.setPointerCapture(ee.pointerId);let te=B=>{let N=e("#c3d").getBoundingClientRect();D(1-(B.clientY-N.top)/N.height*2)},F=()=>{w.removeEventListener("pointermove",te),w.removeEventListener("pointerup",F),w.removeEventListener("pointercancel",F)};w.addEventListener("pointermove",te),w.addEventListener("pointerup",F),w.addEventListener("pointercancel",F),ee.preventDefault()}),w.addEventListener("keydown",ee=>{let te={ArrowUp:.01,ArrowDown:-.01}[ee.key];te&&(ee.preventDefault(),ee.stopPropagation(),D(i.st.esp[E]+te))})}e("#ealt").addEventListener("change",v=>{i.st.esp.alt=+v.target.value,i.camera(),H()});for(let[v,E]of[["#egiro","giro"],["#elado","lado"]])e(v).addEventListener("input",w=>{i.st.esp[E]=+w.target.value,i.camera()});addEventListener("resize",()=>{e("#ajuste").hidden||setTimeout(H,60)});let z={},K=v=>z[v]||=new Promise(E=>{let w=new Image;w.onload=()=>{let D=document.createElement("canvas"),ee=220;D.height=ee,D.width=Math.round(ee*(w.naturalWidth/w.naturalHeight||4));let te=D.getContext("2d");te.drawImage(w,0,0,D.width,ee),te.globalCompositeOperation="source-in",te.fillStyle="#F7F0E7",te.fillRect(0,0,D.width,ee),E(D)},w.onerror=()=>E(null),w.src=`../i/${v?"kids-horizontal":"horizontal"}.svg`}),ne=v=>new Promise((E,w)=>{let D=new Image;D.onload=()=>E(D),D.onerror=w,D.src=v});async function ce(v,E,w,D,ee){let te=Math.min(E,D),F=await K(f.kids),B=te*.062,N=v.createLinearGradient(0,w-te*.2,0,w);N.addColorStop(0,"#3A281C00"),N.addColorStop(.55,"#3A281C66"),N.addColorStop(1,"#3A281CD9"),v.fillStyle=N,v.fillRect(0,w-te*.2,E,te*.2);let q=w-te*.042;F&&v.drawImage(F,te*.045,q-B,B*F.width/F.height,B),await document.fonts?.ready,v.font=`${Math.round(te*.021)}px ${getComputedStyle(document.body).fontFamily}`,v.fillStyle="#F7F0E7",v.textAlign="right",v.textBaseline="alphabetic",v.fillText(ee,E-te*.045,q-B*.28)}async function ie(v){if(!v)return v;let E=await ne(v),w=document.createElement("canvas");w.width=E.width,w.height=E.height;let D=w.getContext("2d");return D.drawImage(E,0,0),await ce(D,w.width,w.height,Math.max(w.width,w.height)*.92,"projeto ilustrativo em 3D"),w.toDataURL("image/jpeg",.92)}async function oe(v){let E=i.st.esp;if(!E||!v)return null;let w=await ne(v),D=E.w>E.h,ee=w.width,te=w.height,F=Math.round(ee*.012),B=document.createElement("canvas");B.width=D?ee:ee*2+F,B.height=D?te*2+F:te;let N=B.getContext("2d");N.fillStyle="#F7F0E7",N.fillRect(0,0,B.width,B.height),N.drawImage(E.img,0,0,ee,te);let q=D?0:ee+F,J=D?te+F:0;N.drawImage(w,q,J);let pe=(me,W,V)=>{let xe=Math.round(ee*.036);N.font=`${xe}px ${getComputedStyle(document.body).fontFamily}`;let k=N.measureText(me).width+xe*1.3;N.fillStyle="#5A4334",N.beginPath(),N.roundRect(W+xe,V+xe,k,xe*1.8,xe*.9),N.fill(),N.fillStyle="#F7F0E7",N.textAlign="left",N.textBaseline="middle",N.fillText(me,W+xe*1.65,V+xe*1.93)};return pe("o espa\xE7o",0,0),pe("a ideia",q,J),await ce(N,B.width,B.height,ee,"projeto ilustrativo em 3D"),B.toDataURL("image/jpeg",.9)}let X=()=>location.origin+location.pathname;async function ge(){let v=e("#cnome").value.trim().slice(0,30),E=e("#cate").value,w=e("#cfaz"),D=i.st.esp,ee=N=>{e("#cav").textContent=N};if(!h.api)return ee("Pra criar o link, a planilha precisa estar ligada no painel, em ajustes. \xC9 ela que confere o prazo e deixa voc\xEA tirar o acesso.");if(!v)return ee("Escreve o primeiro nome dela.");if(!E)return ee("Escolhe at\xE9 quando vale.");w.disabled=!0,w.textContent="criando o link",ee("");let te="";if(D){let N=document.createElement("canvas"),q=Math.min(1,1100/Math.max(D.w,D.h));N.width=D.w*q,N.height=D.h*q,N.getContext("2d").drawImage(D.img,0,0,N.width,N.height),te=N.toDataURL("image/jpeg",.74).split(",")[1]}let F=await p({acao:"projsalva",codigo:f.cod,nome:v,ate:E,montagem:i.le(),kids:f.kids,foto:te,cal:D?{yf:D.yf,yc:D.yc,alt:D.alt,giro:D.giro,lado:D.lado,f35:D.f35}:null});if(w.disabled=!1,w.textContent="criar outro",!F?.ok)return ee("N\xE3o consegui criar agora. V\xEA a internet e tenta de novo.");let B=`${X()}#pj=${F.id}`;e("#clink").value=B,e("#cpronto").hidden=!1,ee(`Vale at\xE9 ${E.split("-").reverse().join("/")}. Pra tirar o acesso antes, vai no painel, em projetos em 3D.`),e("#czap").onclick=()=>open("https://wa.me/?text="+encodeURIComponent(`Oi, ${v}! A sua festa est\xE1 montada em 3D. Abre aqui e gira com o dedo:

${B}

Esse link \xE9 s\xF3 seu e vale at\xE9 ${E.split("-").reverse().join("/")}. Quando olhar tudo, me responde por l\xE1 mesmo se ficou do jeito que voc\xEA queria.`),"_blank","noopener"),r("brilho")}function Se(v,E,w,D){f.proj={m:v,n:E},f.kids=!!w,f.previa=!!D,i.escolhe(null),document.body.classList.add("projeto"),i.soVer=!0,e("#faixa").hidden=!1,e("#faixa b").textContent=E?`A festa de ${E}.`:"A sua festa.",e("#faixa button").hidden=!D,e("#vp").hidden=!1,e("#vmuda").hidden=!0,e("#vcor").innerHTML=i.coresDaParte("tudo").slice(0,6).map(ee=>`<i style="background:${ee}"></i>`).join(""),requestAnimationFrame(()=>i.tam())}async function Ie(v){let E=await p({acao:"proj",id:v.get("pj")});if(!E?.ok||!i.abre(E.montagem.replace(/^foto/,"sala")))return!1;if(E.foto){let w=await ne("data:image/jpeg;base64,"+E.foto);_(w,E.cal||{})}return Se(E.montagem,E.nome,E.kids),!0}let qe,fe=v=>{if(!qe){let E=new wn;E.moveTo(-.2,0),E.lineTo(-.23,1.2),E.quadraticCurveTo(-.23,1.42,0,1.43),E.quadraticCurveTo(.23,1.42,.23,1.2),E.lineTo(.2,0);let w=new En({color:"#5A4334",side:Ht}),D=new ht(new Ur(E),w),ee=new ht(new Fr(.125,32),w);ee.position.y=1.575,D.add(ee),D.position.set(2.05,0,.9),qe=D,i.C.add(D)}qe.visible=v,e("#bpessoa").setAttribute("aria-pressed",v),e("#bpessoa").textContent=v?"tirar a pessoa":"p\xF4r uma pessoa do lado",i.pede()},Te=v=>{window.DDpedido?.({origem:"projeto",nome:f.proj?.n||"",ideia:v}),open(`https://wa.me/${n}?text=${encodeURIComponent(`Oi, Franciana! ${f.proj?.n?"\xC9 "+f.proj.n+". ":""}Vi a minha festa em 3D.

${v}`)}`,"_blank","noopener")},Le=null;return e("#ecod").addEventListener("submit",async v=>{v.preventDefault();let E=e("#ecod .bt");E.disabled=!0;let w=await m(e("#ecampo").value);E.disabled=!1,w?(C(),S("foto"),r("brilho")):C(h.api?"Esse c\xF3digo n\xE3o abriu. Confere comigo no WhatsApp.":"Esse c\xF3digo n\xE3o abriu. Confere as letras.")}),t(".efoto").forEach(v=>v.addEventListener("change",E=>{T(E.target.files[0]),E.target.value=""})),m(u("dd-cod")||"").catch(()=>{}),{E:f,A:{abreesp:()=>i.st.esp?$(!0):M(),fesp:()=>e("#desp").close(),trocaesp:()=>{$(!1),M()},fajuste:()=>$(!1),tiraesp:()=>{f.proj?(Le=i.st.esp,e("#poeesp").hidden=!1):$(!1),i.espaco(null),e("#tiraesp").hidden=!0,o(),a(),r("passa")},saicod:()=>{d("dd-cod",null),f.papel=null,f.cod="",document.body.classList.remove("dona"),history.replaceState(null,"",location.pathname),location.reload()},abrecli:()=>{if(e("#cpronto").hidden=!0,!e("#cate").value){let v=new Date;v.setDate(v.getDate()+60),e("#cate").value=v.toISOString().slice(0,10)}e("#cfaz").textContent="criar o link",e("#dcli").showModal(),r("abre")},fcli:()=>e("#dcli").close(),cfaz:ge,ccopia:async()=>{try{await navigator.clipboard.writeText(e("#clink").value)}catch{e("#clink").select(),document.execCommand("copy")}e("#cav").textContent="Copiado."},pessoa:()=>{fe(!qe?.visible),r("clique")},previa:()=>{f.papel==="dona"&&(a(),e("#dcli").close(),Se(i.le(),e("#cnome").value.trim(),f.kids,!0))},saiprevia:()=>{f.previa&&(f.proj=null,f.previa=!1,i.soVer=!1,document.body.classList.remove("projeto"),e("#faixa").hidden=e("#vp").hidden=e("#nomep").hidden=!0,requestAnimationFrame(()=>i.tam()))},gostei:()=>{f.previa||Te("Gostei, pode seguir assim.")},querm:()=>{e("#vmuda").hidden=!1,e("#vtxt").focus()},mmuda:()=>{let v=e("#vtxt").value.trim();if(!v)return e("#vtxt").focus();f.previa||Te("Quero mudar: "+v)},poeesp:()=>{Le&&(i.espaco(Le),Le=null,e("#poeesp").hidden=!0,e("#tiraesp").hidden=!1,r("passa"))}},assina:ie,antes:oe,chega:Ie}}var He=(i,e=document)=>e.querySelector(i),os=(i,e=document)=>[...e.querySelectorAll(i)],Dt=i=>window.DDsom?.(i),c5=He("#c3d"),h5="5527999627826",Fe;try{Fe=Kp(c5)}catch(i){throw document.body.classList.add("sem3d"),i}var tr=[],So=[],Hn=()=>{tr.push(Fe.le()),tr.length>40&&tr.shift(),So.length=0,jc()},jc=()=>{He("[data-m=volta]").disabled=!tr.length,He("[data-m=vai]").disabled=!So.length},sa=()=>document.body.classList.contains("projeto"),pn=()=>{if(!sa()){try{localStorage.setItem("dd-montagem",Fe.le())}catch{}Ku()}},Ku=()=>{let i=Fe.st.itens.length;He("#qtd").textContent=i?`${i} ${i===1?"pe\xE7a":"pe\xE7as"}`:"vazio",He("#vazio").hidden=i>0};He("#ab-prontas").innerHTML=`<button class="pronta minha" data-m="abrefoto"><i aria-hidden="true"></i><b>tenho uma foto</b><small>eu monto a partir dela</small></button><button class="pronta minha esp" data-m="abreesp"><i aria-hidden="true"></i><b>no meu espa\xE7o</b><small>a festa dentro da foto do sal\xE3o</small></button><div class="filt" role="group" aria-label="Filtrar festas">${[["","todas"],...[...new Set(Rs.map(i=>i.t))].map(i=>[i,i])].map(([i,e])=>`<button data-filt="${i}" aria-pressed="${!i}">${e}</button>`).join("")}</div>`+Rs.map(i=>`<button class="pronta" data-pronta="${i.id}" data-tp="${i.t}"><img src="../i/3d-${i.id}-p.webp" alt="" width="360" height="270" loading="lazy"><b>${i.n}</b><small>${i.real?"eu j\xE1 montei assim":i.post?"inspirada numa festa minha":"uma ideia pra come\xE7ar"}</small></button>`).join("");He("#ab-pecas").innerHTML=kp.map(i=>`<div class="grupo"><h3>${i}</h3><div class="tira">${Object.entries(Wt).filter(([,e])=>e.g===i).map(([e,t])=>`<button class="peca" data-peca="${e}"><img src="../i/p/${e}.webp" alt="" width="180" height="180" loading="lazy"><span>${t.n}</span></button>`).join("")}</div></div>`).join("");var ed=i=>i.map(e=>`<i style="background:${e}"></i>`).join("");He("#ab-cores").innerHTML=`<div class="grupo"><h3>onde vai ser</h3><div class="escolhe">${Object.entries(Mo).map(([i,e])=>`<button data-amb="${i}">${e.n}</button>`).join("")}</div></div><div class="grupo"><h3>que horas s\xE3o</h3><div class="escolhe">${Yc.map((i,e)=>`<button data-hora="${e}">${i[0]}</button>`).join("")}<button data-m="luz" id="bluz">luzes acesas</button></div></div><div class="grupo"><h3>cores da festa</h3><div class="pals">${Bi.map((i,e)=>`<button data-pal="${e}"><span class="bolas">${ed(i.slice(1))}</span>${i[0]}</button>`).join("")}</div></div>`;var Qi=()=>{os("[data-pal]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.pal===Fe.st.pal)),os("[data-amb]").forEach(i=>i.setAttribute("aria-pressed",i.dataset.amb===Fe.st.amb)),os("[data-hora]").forEach(i=>i.setAttribute("aria-pressed",+i.dataset.hora===Fe.st.hora)),He("#bluz").setAttribute("aria-pressed",Fe.st.luz),He("#bluz").textContent=Fe.st.luz?"luzes acesas":"luzes apagadas"},td=i=>{os("[role=tab]").forEach(e=>e.setAttribute("aria-selected",e.dataset.aba===i)),os("[role=tabpanel]").forEach(e=>e.hidden=e.id!=="ab-"+i)},Oi="flor",Ps=0,Jc=0;var u5=[["bege","#D8C3A0"],["p\xEAssego","#F2B48C"],["coral","#EE7B64"],["mostarda","#C99A2E"],["verde \xE1gua","#A9DCC6"],["turquesa","#2F9FAE"],["azul marinho","#24375A"],["marrom","#7A5233"],["cinza","#8D8F94"],["lil\xE1s claro","#DCCBEE"]],r0=(i,e)=>{let t=i[e]?.[1]||"#FFFFFF",n=r=>r.toUpperCase()===t.toUpperCase(),s=(r,a,o)=>`<button data-nova="${r}" title="${a}" aria-label="${a}" aria-pressed="${o?o===2:n(r)}" style="background:${r}"></button>`;return`<div class="alvos" role="group" aria-label="Qual cor trocar">${i.map(([r,a],o)=>`<button data-alvo="${o}" aria-pressed="${o===e}"><i style="background:${a}"></i>${r}</button>`).join("")}</div><div class="novas" role="group" aria-label="Trocar por"><span class="tn">${Hp(t).map((r,a)=>s(r,["bem claro","mais claro","como est\xE1","mais escuro","bem escuro"][a],a||9)).join("")}</span>${[...Xp,...u5].map(([r,a])=>s(a,r)).join("")}<label class="outra" title="qualquer cor"><input type="color" value="${t.toLowerCase()}" aria-label="qualquer cor"></label></div><div class="combos" role="group" aria-label="Combina\xE7\xF5es prontas">${Bi.map((r,a)=>`<button data-combo="${a}" title="${r[0]}"><span class="bolas">${ed(r.slice(1))}</span>${r[0]}</button>`).join("")}</div>`},Yu=i=>Fe.coresDaParte(i).slice(0,8).map((e,t)=>[`cor ${t+1}`,e]),a0=(i,e)=>{let t=[".alvos",".novas",".combos"].map(n=>He(n,i)?.scrollLeft||0);i.innerHTML=e,[".alvos",".novas",".combos"].forEach((n,s)=>{He(n,i).scrollLeft=t[s]})};function Ai(i){let e=He("#rapida"),t=["tudo",...Fe.temParte()],n=He("#palco3");if(i!==void 0&&(e.hidden=!i,document.body.classList.toggle("comcor",!!i),i&&Fe.escolhe(null)),e.hidden){n.style.removeProperty("--tb");return}t.includes(Oi)||(Oi=t[1]||"tudo",Ps=0),He("#rpartes").innerHTML=t.map(r=>`<button data-parte="${r}" aria-pressed="${r===Oi}">${qc[r]||"a festa toda"}</button>`).join("");let s=Yu(Oi);Ps=Math.min(Ps,Math.max(0,s.length-1)),a0(He("#rq"),r0(s,Ps)),n.style.setProperty("--tb",(innerWidth>900?0:e.offsetHeight+6)+"px")}function o0(i,e){let t=Fe.sel;if(e||Hn(),t)Fe.pinta(t,Jc,i.toUpperCase()),Fe.malha(t),Fe.todos(),nr(t);else{let n=Yu(Oi),s=n[Ps]?.[1];s&&(Fe.troca(Oi,s,i),Ps=Math.max(0,Yu(Oi).findIndex(r=>r[1]===i.toUpperCase()))),Ai()}pn()}function d5(i){Hn();let e=Bi[i].slice(1);Fe.sel?(Fe.combina("tudo",e,Fe.sel),nr(Fe.sel)):Oi==="tudo"?(Fe.paleta(i),Qi(),Ai()):(Fe.combina(Oi,e),Ai()),pn(),Dt("brilho")}var nd=i=>{let e=Rs.find(n=>n.id===i),t=He("#deig");t.hidden=!e?.ig,e?.ig&&(t.dataset.ig=e.ig)},$c="",id="casamento",ju=[],f5={casamento:"f-rosa","15-anos":"q-bela",infantil:"infantil",empresas:"e-lounge",adulto:"a-rosa"},t0=(i,e,t)=>{i/=255,e/=255,t/=255;let n=Math.max(i,e,t),s=Math.min(i,e,t),r=(n+s)/2,a=n-s;return a?[(n===i?((e-t)/a+6)%6:n===e?(t-i)/a+2:(i-e)/a+4)*60,a/(1-Math.abs(2*r-1)),r]:[0,0,r]};function p5(i){let e=document.createElement("canvas"),t=90/Math.max(i.width,i.height);e.width=Math.max(1,i.width*t|0),e.height=Math.max(1,i.height*t|0);let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height).data,r=new Map;for(let c=0;c<s.length;c+=4){let[h,u,d]=t0(s[c],s[c+1],s[c+2]);if(d<.07)continue;let f=d*u*(1-d)*4,p=f<.12?"n"+(d*5|0):(h/24|0)+"-"+(d*3|0),x=r.get(p)||{n:0,r:0,g:0,b:0};x.n++,x.r+=s[c],x.g+=s[c+1],x.b+=s[c+2],r.set(p,x)}let a=e.width*e.height,o=[...r.values()].filter(c=>c.n>a*.012).map(c=>{let h=[c.r/c.n,c.g/c.n,c.b/c.n],[u,d,f]=t0(...h),p=d*(1-Math.abs(2*f-1));return{c:"#"+h.map(x=>Math.round(x).toString(16).padStart(2,"0")).join(""),v:h,h:u,l:f,viva:p,p:Math.sqrt(c.n/a)*(.12+p)*(u>65&&u<165?.45:u>8&&u<48&&f<.62&&p<.55?.2:1)}}).sort((c,h)=>h.p-c.p),l=[];for(let c of o)l.length<5&&!l.some(h=>Math.hypot(...h.v.map((u,d)=>u-c.v[d]))<52)&&l.push(c);return l.map(c=>c.c)}function l0(i){if(!i||!/^image\//.test(i.type)){He("#favisa").textContent="Escolha uma foto do celular ou do computador.";return}let e=URL.createObjectURL(i),t=new Image;t.onload=()=>{let n=Math.min(1,1e3/Math.max(t.width,t.height)),s=document.createElement("canvas");s.width=Math.round(t.width*n),s.height=Math.round(t.height*n);let r=s.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.drawImage(t,0,0,s.width,s.height),$c=s.toDataURL("image/jpeg",.78),ju=p5(s),URL.revokeObjectURL(e),He("#fprev").src=$c,He("#fprev").hidden=!1,He("#fcor").innerHTML=ed(ju),He("#favisa").textContent="Peguei essas cores. Agora me diz que festa \xE9.",He("#fmonta").disabled=!1,Dt("pop")},t.onerror=()=>{URL.revokeObjectURL(e),He("#favisa").textContent="N\xE3o consegui abrir essa foto. Tenta um print dela."},t.src=e}function m5(){Fe.pronta(f5[id]);let[i,e=i,t=e]=ju;i&&(Fe.st.gc={...Fe.st.gc,flor:i,balao:i,painel:e,mesa:t},Fe.st.itens.forEach(n=>{delete n.c,Fe.malha(n)}),Fe.todos())}async function g5(){let i=window.DD?.api,e=He("#fmonta");Hn();let t=!1;if(i){e.disabled=!0,e.textContent="montando, uns 20 segundos";try{let s=new AbortController,r=setTimeout(()=>s.abort(),7e4),a=await(await fetch(i,{method:"POST",signal:s.signal,body:JSON.stringify({acao:"foto",tipo:id,foto:$c.split(",")[1]})})).json();clearTimeout(r);let o=Fe.le();a.ok&&typeof a.montagem=="string"&&(t=Fe.abre(a.montagem),t||Fe.abre(o))}catch{}e.textContent="montar em 3D",e.disabled=!1}t||m5(),He("#dfoto").close(),He("#ref img").src=$c,He("#ref").hidden=!1,nd(),Qi(),pn(),Dt("brilho");let n=He("#dica");n.textContent=t?"Montei parecido com a sua foto. Agora \xE9 s\xF3 arrumar.":"Usei as cores da sua foto num modelo meu. Agora \xE9 s\xF3 arrumar.",n.hidden=!1}function nr(i){let e=He("#barra");if(sa()){He("#nomep").hidden=!i,He("#nomep").textContent=i?Wt[i.id].n[0].toUpperCase()+Wt[i.id].n.slice(1):"";return}if(i&&!He("#rapida").hidden&&Ai(!1),i!==nr.ult&&(Jc=0,nr.ult=i),e.hidden=!i,document.body.classList.toggle("comsel",!!i),!i)return;He("#bnome").textContent=Wt[i.id].n;let t=Fe.coresDe(i);a0(He("#bcores"),r0(ti[i.id].map((s,r)=>[s[0],t[r]]),Jc));let n=Wt[i.id].num;He("#bnum").hidden=!n,n&&document.activeElement!==He("#num")&&(He("#num").maxLength=Wt[i.id].max,He("#num").value=i.txt),He("#baixa").disabled=!(i.y>0)}Fe.on((i,e)=>{i==="sel"&&(nr(e),e&&Dt("clique")),i==="antes"&&Hn(),i==="solta"&&(Dt("pop"),pn(),He("#dica").hidden=!0),i==="perdeu"&&(He("#perdeu").hidden=!1)});var ia=(i,e="clique")=>{Fe.sel&&(Hn(),i(Fe.sel),Fe.todos(),pn(),Dt(e))},Qo={rapida:()=>{Ai(He("#rapida").hidden),Dt("clique")},frapida:()=>Ai(!1),bonita:()=>{He("#fim").showModal(),i0()},abrefoto:()=>{He("#dfoto").showModal(),Dt("abre")},ffoto:()=>He("#dfoto").close(),fmonta:g5,fref:()=>{He("#ref").hidden=!0},zref:()=>He("#ref").classList.toggle("g"),gira:()=>ia(i=>i.r=(i.r+22.5)%360),maior:()=>ia(i=>i.s=Math.min(1.8,i.s*1.1)),menor:()=>ia(i=>i.s=Math.max(.4,i.s/1.1)),sobe:()=>ia(i=>i.y=Math.min(2.4,(i.y||0)+.15)),desce:()=>ia(i=>i.y=Math.max(0,Math.round(((i.y||0)-.15)*100)/100)),luz:()=>{Fe.luz(!Fe.st.luz),Qi(),pn(),Dt("brilho")},dobra:()=>{if(!Fe.sel)return;Hn();let{id:i,x:e,z:t,r:n,s,c:r,txt:a,y:o}=Fe.sel;Fe.add(i,{x:Math.min(4.3,e+.5),z:Math.min(2.9,t+.15),r:n,s,c:r,txt:a,...o?{y:o}:{}}),pn(),Dt("pop")},tira:()=>{Hn(),Fe.tira(),pn(),Dt("passa")},solta:()=>Fe.escolhe(null),volta:()=>{tr.length&&(So.push(Fe.le()),Fe.abre(tr.pop()),Qi(),pn(),jc(),Ai(),Dt("passa"))},vai:()=>{So.length&&(tr.push(Fe.le()),Fe.abre(So.pop()),Qi(),pn(),jc(),Ai(),Dt("passa"))},zera:()=>{Fe.st.itens.length&&(Hn(),Fe.limpa(),pn(),Dt("passa"),td("pecas"))},foto:async()=>n0(bo||await ir.assina(Fe.foto(1600,1200)),"minha-festa-decor-dreams.jpg"),antes:async()=>n0(await ir.antes(Ju||Fe.foto(1600,1200)),"antes-e-depois-decor-dreams.jpg"),manda:()=>{He("#fim").showModal(),i0(),He("#flista").textContent=c0().map(([i,e])=>e>1?`${e} ${i}`:i).join(", "),Dt("abre")},fecha:()=>He("#fim").close(),frente:()=>{Fe.st.esp||(Fe.cam.position.set(.7,1.7,7.1),Fe.ctl.update(),Fe.pede())}},n0=(i,e)=>{if(!i)return;let t=document.createElement("a");t.href=i,t.download=e,t.click(),Dt("brilho")},bo="",Ju="";async function i0(){let i=He("#fimg"),e=He("#fprog");bo=Ju="",He("#bantes").hidden=!Fe.st.esp;let t=Fe.foto(1e3,750);i.src=t,ir.assina(t).then(r=>{bo||(i.src=r)}),He("#flista").textContent=c0().map(([r,a])=>a>1?`${a} ${r}`:r).join(", "),e.hidden=!1;let n=He("i",e);n.style.width="0",await new Promise(r=>setTimeout(r,350));let s=await Fe.capricha(1600,1200,{conta:r=>{n.style.width=r*100+"%"}});e.hidden=!0,s&&(Ju=s,bo=await ir.assina(s),i.src=bo,Dt("brilho"))}var c0=()=>{let i=new Map;return Fe.st.itens.forEach(e=>{let t=Wt[e.id].n+(e.txt?` ${e.txt}`:"");i.set(t,(i.get(t)||0)+1)}),[...i]},h0=()=>location.origin+location.pathname+"#m="+encodeURIComponent(Fe.le().replace(/^foto/,"sala")),ir=e0({M:Fe,$:He,$$:os,Z:h5,PECAS:Wt,som:Dt,guarda:pn,ativos:Qi,conta:Ku,link:h0});Object.assign(Qo,ir.A);var _5=["frente","tiraesp","poeesp","pessoa","gostei","querm","mmuda","saiprevia"];document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;if(!(sa()&&!_5.includes(t.m)))if(t.m)Qo[t.m]?.();else if(t.parte)Oi=t.parte,Ps=0,Ai(),Dt("clique");else if(t.alvo)Fe.sel?(Jc=+t.alvo,nr(Fe.sel)):(Ps=+t.alvo,Ai()),Dt("clique");else if(t.nova)o0(t.nova),Dt("pop");else if(t.combo)d5(+t.combo);else if(t.filt!==void 0)os("[data-filt]").forEach(n=>n.setAttribute("aria-pressed",n===e)),os("[data-tp]").forEach(n=>n.hidden=!!t.filt&&n.dataset.tp!==t.filt),Dt("clique");else if(t.ftipo)id=t.ftipo,os("[data-ftipo]").forEach(n=>n.setAttribute("aria-pressed",n===e));else if(t.aba)td(t.aba),Dt("clique");else if(t.pronta)Hn(),ir.E.kids=Rs.find(n=>n.id===t.pronta)?.t==="infantil",Fe.pronta(t.pronta),nd(t.pronta),Ai(),Qi(),pn(),Dt("abre"),He("#palco3").scrollIntoView({block:"start",behavior:"smooth"});else if(t.peca){Hn();let n=()=>Math.random()-.5;Fe.add(t.peca,Wt[t.peca].g==="fundo"?{x:n()*.6}:Wt[t.peca].pousa?{x:n()*1.2,z:.7}:{x:n()*2,z:.5+n()*.6}),pn(),Dt("pop"),He("#dica").hidden=!1}else t.pal?(Hn(),Fe.paleta(+t.pal),Qi(),pn(),nr(Fe.sel),Dt("brilho")):t.hora?(Hn(),Fe.ambiente(Fe.st.amb,+t.hora),Qi(),pn(),Dt("passa")):t.amb&&(Hn(),He("#tiraesp").hidden=!0,Fe.ambiente(t.amb),Qi(),pn(),Dt("passa"))});var s0=0;document.addEventListener("input",i=>{if(i.target.type!=="color")return;let e=i.target.value,t=i.target;t.dataset.ja||(t.dataset.ja=1,Hn()),clearTimeout(s0),s0=setTimeout(()=>o0(e,!0),140)});He("#num").addEventListener("input",i=>{let e=i.target.value.replace(/[^\p{L}\d &+!.♥]/gu,"").slice(0,Wt[Fe.sel?.id]?.max||2);e!==i.target.value&&(i.target.value=e),e.trim()&&Fe.sel?.txt&&!/[_,;|]/.test(e)&&(Fe.sel.txt=e,Fe.malha(Fe.sel),Fe.todos(),pn())});He("#zap3").addEventListener("click",async()=>{let i=h0();try{await navigator.clipboard.writeText(i)}catch{prompt("Copia este link",i)}He("#zap3").textContent="copiado, cola no or\xE7amento",Dt("brilho"),setTimeout(()=>{He("#zap3").textContent="copiar o link pro or\xE7amento"},3e3)});He("#faviso").textContent=window.DD?.api?"Pra montar, a foto passa pela IA do Google. O site n\xE3o guarda a foto.":"A foto fica s\xF3 no seu aparelho.";He("#farq").addEventListener("change",i=>l0(i.target.files[0]));addEventListener("paste",i=>{if(sa())return;let e=[...i.clipboardData?.files||[]][0];e&&He("#dfoto").open&&l0(e)});addEventListener("keydown",i=>{if(sa()||!Fe.sel||/INPUT|TEXTAREA/.test(i.target.tagName)||He("dialog[open]"))return;let e={ArrowLeft:["x",-.1],ArrowRight:["x",.1],ArrowUp:["z",-.1],ArrowDown:["z",.1]}[i.key];e?(i.preventDefault(),ia(t=>t[e[0]]+=e[1],"")):i.key==="Delete"||i.key==="Backspace"?Qo.tira():i.key==="r"?Qo.gira():i.key==="Escape"&&Qo.solta()});var Kc=new URLSearchParams(location.hash.slice(1)),$u=new URLSearchParams(location.search).get("p"),sr=!1;Kc.get("pj")&&(sr=await ir.chega(Kc),sr||(window.DDporta?.("Esse link venceu ou n\xE3o existe mais. Me chama no WhatsApp que eu vejo pra voc\xEA."),await new Promise(()=>{})));!sr&&Kc.get("m")&&(sr=Fe.abre(Kc.get("m")));if(!sr&&!$u)try{let i=localStorage.getItem("dd-montagem");i&&(sr=Fe.abre(i.replace(/^foto/,"sala")))}catch{}sr||(Fe.pronta($u||"f-lago"),nd($u||"f-lago"));Qi();Ku();jc();td("prontas");document.body.classList.add("pronto3");sa()||(window.DDM=Fe);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
