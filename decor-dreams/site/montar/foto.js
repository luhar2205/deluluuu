var fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,ih=1,id=2;var Os=1,sd=2,Tr=3,ms=0,en=1,Ht=2,zi=0,Er=1,Ca=2,sh=3,rh=4,cl=5;var Vi=100,rd=101,ad=102,od=103,ld=104,cd=200,Ra=201,hd=202,ud=203,ah=204,oh=205,dd=206,fd=207,pd=208,md=209,gd=210,_d=211,xd=212,yd=213,vd=214,Do=0,Fo=1,Lo=2,cr=3,No=4,Uo=5,Bo=6,Oo=7,hl=0,Md=1,Sd=2,$n=0,lh=1,ch=2,hh=3,Pa=4,uh=5,dh=6,fh=7;var ph=300,ki=301,gs=302,Ia=303,Da=304,rs=1e3,Yn=1001,hr=1002,kt=1003,ul=1004;var mh=1005;var fn=1006,bd=1007;var zs=1008;var Fn=1009,gh=1010,_h=1011,wr=1012,dl=1013,di=1014,Tn=1015,Ln=1016,fl=1017,pl=1018,Vs=1020,xh=35902,yh=35899,vh=1021,Mh=1022,fi=1023,Qi=1026,Ti=1027,ml=1028,gl=1029,_s=1030,_l=1031;var xl=1033,Fa=33776,La=33777,Na=33778,Ua=33779,yl=35840,vl=35841,Ml=35842,Sl=35843,bl=36196,Ql=37492,Al=37496,Tl=37488,El=37489,Ba=37490,wl=37491,Cl=37808,Rl=37809,Pl=37810,Il=37811,Dl=37812,Fl=37813,Ll=37814,Nl=37815,Ul=37816,Bl=37817,Ol=37818,zl=37819,Vl=37820,kl=37821,Gl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,Oa=36285,Zl=36286;var ta=2300,zo=2301,Po=2302,Vc=2303,kc=2400,Gc=2401,Hc=2402;var Qd=3200;var za=0,Ad=1,Gi="",Kt="srgb",na="srgb-linear",ia="linear",Tt="srgb";var Io=7680;var Td=519,Ed=512,wd=513,Cd=514,Sh=515,Rd=516,Pd=517,bh=518,Qh=519,Id=35044;var Ah="300 es",Jn=2e3,ur=2001;function op(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lp.Float16Array=Float16Array);function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){let i=sa("canvas");return i.style.display="block",i}var mu={},dr=null;function Th(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function Fd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Fd(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Fd(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Si(...i){let e=i.join(" ");e in mu||(mu[e]=!0,it(...i))}function Ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nd={[Do]:Do,[Lo]:Bo,[No]:No,[cr]:Uo,[Fo]:Fo,[Bo]:Lo,[Oo]:Oo,[Uo]:cr},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,jr=Math.PI/180,Rs=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Eh(i,e){return(i%e+e)%e}function hp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function up(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function dp(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function fp(i,e=1){return e-Math.abs(Eh(i,e*2)-e)}function pp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _p(i,e){return i+Math.random()*(e-i)}function xp(i){return i*(.5-Math.random())}function yp(i){i!==void 0&&(gu=i);let e=gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(i){return i*jr}function Mp(i){return i*Rs}function Sp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ei={DEG2RAD:jr,RAD2DEG:Rs,generateUUID:ks,clamp:ht,euclideanModulo:Eh,mapLinear:hp,inverseLerp:up,lerp:Kr,damp:dp,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:_p,randFloatSpread:xp,seededRandom:yp,degToRad:vp,radToDeg:Mp,isPowerOfTwo:Sp,ceilPowerOfTwo:bp,floorPowerOfTwo:Va,setQuaternionFromProperEuler:Qp,normalize:Bd,denormalize:Ud},he=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let A=Math.acos(g),E=Math.sin(A);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o;let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new C,_u=new _t,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],A=s[1],E=s[4],v=s[7],R=s[2],x=s[5],_=s[8];return r[0]=a*y+o*A+l*R,r[3]=a*g+o*E+l*x,r[6]=a*m+o*v+l*_,r[1]=c*y+h*A+u*R,r[4]=c*g+h*E+u*x,r[7]=c*m+h*v+u*_,r[2]=d*y+f*A+p*R,r[5]=d*g+f*E+p*x,r[8]=d*m+f*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new $e,xu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var vt=Ap();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=sa("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tp=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Ep=0,yc=new C,An=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=fn,a=zs,o=fi,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ks(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ph;An.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(f+1)/2,R=(m+1)/2,x=(h+d)/4,_=(u+y)/4,Q=(p+g)/4;return E>v&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=x/n,r=_/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=x/s,r=Q/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=Q/r),this.set(n,s,r,t),this}let A=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-p)/A,this.y=(u-y)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Cp)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ts.crossVectors(n,On),ts.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ts.crossVectors(n,On)),ts.normalize(),eo.crossVectors(On,ts),s[0]=ts.x,s[4]=eo.x,s[8]=On.x,s[1]=ts.y,s[5]=eo.y,s[9]=On.y,s[2]=ts.z,s[6]=eo.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],A=n[3],E=n[7],v=n[11],R=n[15],x=s[0],_=s[4],Q=s[8],F=s[12],P=s[1],H=s[5],K=s[9],N=s[13],$=s[2],te=s[6],oe=s[10],ee=s[14],re=s[3],X=s[7],pe=s[11],be=s[15];return r[0]=a*x+o*P+l*$+c*re,r[4]=a*_+o*H+l*te+c*X,r[8]=a*Q+o*K+l*oe+c*pe,r[12]=a*F+o*N+l*ee+c*be,r[1]=h*x+u*P+d*$+f*re,r[5]=h*_+u*H+d*te+f*X,r[9]=h*Q+u*K+d*oe+f*pe,r[13]=h*F+u*N+d*ee+f*be,r[2]=p*x+y*P+g*$+m*re,r[6]=p*_+y*H+g*te+m*X,r[10]=p*Q+y*K+g*oe+m*pe,r[14]=p*F+y*N+g*ee+m*be,r[3]=A*x+E*P+v*$+R*re,r[7]=A*_+E*H+v*te+R*X,r[11]=A*Q+E*K+v*oe+R*pe,r[15]=A*F+E*N+v*ee+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],A=l*f-c*d,E=o*f-c*u,v=o*d-l*u,R=a*f-c*h,x=a*d-l*h,_=a*u-o*h;return t*(y*A-g*E+m*v)-n*(p*A-g*R+m*x)+s*(p*E-y*R+m*_)-r*(p*v-y*x+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],A=t*o-n*a,E=t*l-s*a,v=t*c-r*a,R=n*l-s*o,x=n*c-r*o,_=s*c-r*l,Q=h*y-u*p,F=h*g-d*p,P=h*m-f*p,H=u*g-d*y,K=u*m-f*y,N=d*m-f*g,$=A*N-E*K+v*H+R*P-x*F+_*Q;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/$;return e[0]=(o*N-l*K+c*H)*te,e[1]=(s*K-n*N-r*H)*te,e[2]=(y*_-g*x+m*R)*te,e[3]=(d*x-u*_-f*R)*te,e[4]=(l*P-a*N-c*F)*te,e[5]=(t*N-s*P+r*F)*te,e[6]=(g*v-p*_-m*E)*te,e[7]=(h*_-d*v+f*E)*te,e[8]=(a*K-o*P+c*Q)*te,e[9]=(n*P-t*K-r*Q)*te,e[10]=(p*x-y*v+m*A)*te,e[11]=(u*v-h*x-f*A)*te,e[12]=(o*F-a*H-l*Q)*te,e[13]=(t*H-n*F+s*Q)*te,e[14]=(y*E-p*R-g*A)*te,e[15]=(h*R-u*E+d*A)*te,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,A=l*c,E=l*h,v=l*u,R=n.x,x=n.y,_=n.z;return s[0]=(1-(y+m))*R,s[1]=(f+v)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(f-v)*x,s[5]=(1-(d+m))*x,s[6]=(g+A)*x,s[7]=0,s[8]=(p+E)*_,s[9]=(g-A)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,h=1/o,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Jn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===ur)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new C,ii=new gt,wp=new C(0,0,0),Cp=new C(1,1,1),ts=new C,eo=new C,On=new C,vu=new gt,Mu=new _t,wt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rp=0,Su=new C,Js=new _t,Ri=new gt,to=new C,Hr=new C,Pp=new C,Ip=new _t,bu=new C(1,0,0),Qu=new C(0,1,0),Au=new C(0,0,1),Tu={type:"added"},Dp={type:"removed"},js={type:"childadded",child:null},vc={type:"childremoved",child:null},Mc=!0,Sc=!0,qt=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new wt,n=new _t,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Hr,to,this.up):Ri.lookAt(to,Hr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ri),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),js.child=e,this.dispatchEvent(js),js.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=e}};qt.DEFAULT_UP=new C(0,1,0);var Lt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fp={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},As={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Eh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bc(a,r,e+1/3),this.g=bc(a,r,e),this.b=bc(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return vt.workingToColorSpace(vn.copy(this),e),Math.round(ht(vn.r*255,0,255))*65536+Math.round(ht(vn.g*255,0,255))*256+Math.round(ht(vn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Kt){vt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(As),si.s===0&&(si.h=As.h),As.s===0&&(As.h=si.h);let n=Kr(si.h,As.h,t),s=Kr(si.s,As.s,t),r=Kr(si.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ke;ke.NAMES=Od;var as=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new C,Pi=new C,Qc=new C,Ii=new C,Ks=new C,$s=new C,Eu=new C,Ac=new C,Tc=new C,Ec=new C,wc=new It,Cc=new It,Rc=new It,aa=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Pi.subVectors(n,t),Qc.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Pi),l=ri.dot(Qc),c=Pi.dot(Pi),h=Pi.dot(Qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wc.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),wc.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Pi.subVectors(e,t),ri.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ri.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ks.subVectors(s,n),$s.subVectors(r,n),Ac.subVectors(e,n);let l=Ks.dot(Ac),c=$s.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,s);let h=Ks.dot(Tc),u=$s.dot(Tc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ks,a);Ec.subVectors(e,r);let f=Ks.dot(Ec),p=$s.dot(Ec);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector($s,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Eu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Eu,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Ks,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wr),io.subVectors(this.max,Wr),er.subVectors(e.a,Wr),tr.subVectors(e.b,Wr),nr.subVectors(e.c,Wr),!Pc(Lp,er,tr,nr,io)))return!1;ns.subVectors(tr,er),is.subVectors(nr,tr),Ts.subVectors(er,nr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ts.z,Ts.y,ns.z,0,-ns.x,is.z,0,-is.x,Ts.z,0,-Ts.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ts.y,Ts.x,0];return Pc(t,er,tr,nr,io)?(so.crossVectors(ns,is),t=[so.x,so.y,so.z],Pc(t,er,tr,nr,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new C,new C,new C,new C,new C,new C,new C,new C],ai=new C,no=new Ai,er=new C,tr=new C,nr=new C,ns=new C,is=new C,Ts=new C,Wr=new C,io=new C,so=new C,Es=new C,Lp=[1,0,0,0,1,0,0,0,1];function Pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new C,ro=new he,Np=0,dn=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var gr=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new Ai,Xr=new C,Ic=new C,Ui=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Ic)),this.expandByPoint(Xr.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bp=0,Zn=new gt,Dc=new qt,ir=new C,zn=new Ai,qr=new Ai,vi=new C,ao=new C,oo=new C,zt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(op(e)?_r:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,zn.min),oo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(zn.min,qr.min),oo.addVectors(zn.max,qr.max),zn.expandByPoint(ao),zn.expandByPoint(oo)):(zn.expandByPoint(qr.min),zn.expandByPoint(qr.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(e,c),vi.add(ir)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new C,l[F]=new C;let h=new C,u=new C,d=new C,f=new he,p=new he,y=new he,g=new C,m=new C;function A(F,P,H){c[F]=c[P]=c[H]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,H),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,P),y.fromBufferAttribute(r,H),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let K=1/(p.x*y.y-y.x*p.y);isFinite(K)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(K),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(K),o[F].add(g),o[P].add(g),o[H].add(g),l[F].add(m),l[P].add(m),l[H].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,P=E.length;F<P;++F){let H=E[F],K=H.start,N=H.count;for(let $=K,te=Math.min(e.count,K+N);$<te;$+=3)A(e.getX($+0),e.getX($+1),e.getX($+2))}let v=new C,R=new C,x=new C,_=new C;function Q(F){x.fromBufferAttribute(s,F),_.copy(x);let P=o[F];v.copy(P),v.sub(x.multiplyScalar(x.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),R.crossVectors(_,P);let K=R.dot(l[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,K)}for(let F=0,P=n.count;F<P;++F)c[F]&&Q(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new dn(d,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fc=new C,Op=new C,zp=new $e,Qn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fc.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vp=0,li=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Er,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=oh,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new C,Lc=new C,lo=new C,co=new C,os=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Lc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lc).addScaledVector(lo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,A=n.y-a.y,E=n.z-a.z,v=Math.abs(l),R=Math.abs(c),x=Math.abs(h),_,Q,F,P,H,K,N,$,te,oe,ee,re;if(v>=R&&v>=x?(F=l,K=u,te=p,re=m,l>=0?(_=c,Q=h,P=d,H=f,N=y,$=g,oe=A,ee=E):(_=h,Q=c,P=f,H=d,N=g,$=y,oe=E,ee=A)):R>=x?(F=c,K=d,te=y,re=A,c>=0?(_=h,Q=l,P=f,H=u,N=g,$=p,oe=E,ee=m):(_=l,Q=h,P=u,H=f,N=p,$=g,oe=m,ee=E)):(F=h,K=f,te=g,re=E,h>=0?(_=l,Q=c,P=u,H=d,N=p,$=y,oe=m,ee=A):(_=c,Q=l,P=d,H=u,N=y,$=p,oe=A,ee=m)),F===0)return null;let X=_/F,pe=Q/F,be=1/F,De=P-X*K,Ke=H-pe*K,ue=N-X*te,Te=$-pe*te,Ne=oe-X*re,Ze=ee-pe*re,T=Ne*Te-Ze*ue,U=De*Ze-Ke*Ne,I=ue*Ke-Te*De;if(s){if(T<0||U<0||I<0)return null}else if((T<0||U<0||I<0)&&(T>0||U>0||I>0))return null;let G=T+U+I;if(G===0)return null;let ge=be*(T*K+U*te+I*re);return(G>0?ge<0:ge>0)?null:this.at(ge/G,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new gt,ws=new os,ho=new Ui,Cu=new C,uo=new C,fo=new C,po=new C,Ru=new C,Pu=new C,Iu=new C,mo=new he,go=new he,_o=new he,Nc=new It,xo=new It,Du=new C,yo=new C,dt=class extends qt{constructor(e=new zt,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Nc.fromBufferAttribute(a[c],t),o?xo.addScaledVector(Nc,u):xo.addScaledVector(Nc.sub(n),u))}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(ho.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ho,Cu)===null||ws.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),ws.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],A=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=A,R=E;v<R;v+=3){let x=o.getX(v),_=o.getX(v+1),Q=o.getX(v+2);s=vo(this,m,e,n,c,h,u,x,_,Q),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let A=o.getX(g),E=o.getX(g+1),v=o.getX(g+2);s=vo(this,a,e,n,c,h,u,A,E,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],A=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=A,R=E;v<R;v+=3){let x=v,_=v+1,Q=v+2;s=vo(this,m,e,n,c,h,u,x,_,Q),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let A=g,E=g+1,v=g+2;s=vo(this,a,e,n,c,h,u,A,E,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function kp(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,uo),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,po);let h=kp(i,e,t,n,uo,fo,po,Du);if(h){let u=new C;aa.getBarycoord(Du,uo,fo,po,u),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,_o),h.uv=new he().addScaledVector(mo,u.x).addScaledVector(go,u.y).addScaledVector(_o,u.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,_o),h.uv1=new he().addScaledVector(mo,u.x).addScaledVector(go,u.y).addScaledVector(_o,u.z)),a&&(i.getVertexAttribute("normal",o,Ru),i.getVertexAttribute("normal",l,Pu),i.getVertexAttribute("normal",c,Iu),h.normal=new C().addScaledVector(Ru,u.x).addScaledVector(Pu,u.y).addScaledVector(Iu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};aa.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var oa=class extends An{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,h=kt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new gt,Fu=new gt,Mo=[],Lu=new Ai,Gp=new gt,Zr=new dt,Yr=new Ui,kn=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Lu.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(Lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Yr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Fu.multiplyMatrices(n,sr),Zr.matrixWorld=Fu,Zr.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=r,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,ml,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new Ui,Hp=new he(.5,.5),So=new C,ls=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],A=r[12],E=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-A).normalize(),s[1].setComponents(c+a,f+h,m+p,R+A).normalize(),s[2].setComponents(c+o,f+u,m+y,R+E).normalize(),s[3].setComponents(c-o,f-u,m-y,R-E).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,R-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-v).normalize(),t===Jn)s[5].setComponents(c+l,f+d,m+g,R+v).normalize();else if(t===ur)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Hp.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new gt,Ho=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cs=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new gt,Wc=new os,bo=new Ui,Qo=new C,Ps=class extends qt{constructor(e=new zt,t=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Uu.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(Uu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);Qo.fromBufferAttribute(u,g),Bu(Qo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)Qo.fromBufferAttribute(u,p),Bu(Qo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bu(i,e,t,n,s,r,a){let o=Wc.distanceSqToPoint(i);if(o<t){let l=new C;Wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends An{constructor(e=[],t=ki,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends An{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends An{constructor(e,t,n=di,s,r,a,o=kt,l=kt,c,h=Qi,u=1){if(h!==Qi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Bi{constructor(e,t=di,n=ki,s,r,a=kt,o=kt,l,c=Qi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function p(y,g,m,A,E,v,R,x,_,Q,F){let P=v/_,H=R/Q,K=v/2,N=R/2,$=x/2,te=_+1,oe=Q+1,ee=0,re=0,X=new C;for(let pe=0;pe<oe;pe++){let be=pe*H-N;for(let De=0;De<te;De++){let Ke=De*P-K;X[y]=Ke*A,X[g]=be*E,X[m]=$,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[m]=x>0?1:-1,h.push(X.x,X.y,X.z),u.push(De/_),u.push(1-pe/Q),ee+=1}}for(let pe=0;pe<Q;pe++)for(let be=0;be<_;be++){let De=d+be+te*pe,Ke=d+be+te*(pe+1),ue=d+(be+1)+te*(pe+1),Te=d+(be+1)+te*pe;l.push(De,Ke,Te),l.push(Ke,ue,Te),re+=6}o.addGroup(f,re,F),f+=re,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ua=class i extends zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,y=s+1,g=new C,m=new C;for(let A=0;A<=p;A++){let E=0,v=0,R=0,x=0;if(A<=n){let F=A/n,P=F*Math.PI/2;v=-h-e*Math.cos(P),R=e*Math.sin(P),x=-e*Math.cos(P),E=F*u}else if(A<=n+r){let F=(A-n)/r;v=-h+F*t,R=e,x=0,E=u+F*d}else{let F=(A-n-r)/n,P=F*Math.PI/2;v=h+e*Math.sin(P),R=e*Math.cos(P),x=e*Math.sin(P),E=u+d+F*u}let _=Math.max(0,Math.min(1,E/f)),Q=0;A===0?Q=-.5/s:A===p&&(Q=.5/s);for(let F=0;F<=s;F++){let P=F/s,H=P*Math.PI*2,K=Math.sin(H),N=Math.cos(H);m.x=-R*N,m.y=v,m.z=R*K,o.push(m.x,m.y,m.z),g.set(-R*N,x,R*K),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+Q,_)}if(A>0){let F=(A-1)*y;for(let P=0;P<s;P++){let H=F+P,K=F+P+1,N=A*y+P,$=A*y+P+1;a.push(H,K,N),a.push(K,$,N)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Rn=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;A(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function A(){let v=new C,R=new C,x=0,_=(t-e)/n;for(let Q=0;Q<=r;Q++){let F=[],P=Q/r,H=P*(t-e)+e;for(let K=0;K<=s;K++){let N=K/s,$=N*l+o,te=Math.sin($),oe=Math.cos($);R.x=H*te,R.y=-P*n+g,R.z=H*oe,u.push(R.x,R.y,R.z),v.set(te,_,oe).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-P),F.push(p++)}y.push(F)}for(let Q=0;Q<s;Q++)for(let F=0;F<r;F++){let P=y[F][Q],H=y[F+1][Q],K=y[F+1][Q+1],N=y[F][Q+1];(e>0||F!==0)&&(h.push(P,H,N),x+=3),(t>0||F!==r-1)&&(h.push(H,K,N),x+=3)}c.addGroup(m,x,0),m+=x}function E(v){let R=p,x=new he,_=new C,Q=0,F=v===!0?e:t,P=v===!0?1:-1;for(let K=1;K<=s;K++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let H=p;for(let K=0;K<=s;K++){let $=K/s*l+o,te=Math.cos($),oe=Math.sin($);_.x=F*oe,_.y=g*P,_.z=F*te,u.push(_.x,_.y,_.z),d.push(0,P,0),x.x=te*.5+.5,x.y=oe*.5*P+.5,f.push(x.x,x.y),p++}for(let K=0;K<s;K++){let N=R+K,$=H+K;v===!0?h.push($,$+1,N):h.push($+1,$,N),Q+=3}c.addGroup(m,Q,v===!0?1:2),m+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class i extends Rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new gt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends yr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ou=new C,zu=new C,Uc=new Ch,Bc=new Ch,Oc=new Ch,jn=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zu.subVectors(s[0],s[1]).add(s[0]),c=zu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Uc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),Bc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),Oc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Oc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Uc.calc(l),Bc.calc(l),Oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wp(i,e){let t=1-i;return t*t*e}function Xp(i,e){return 2*(1-i)*i*e}function qp(i,e){return i*i*e}function $r(i,e,t,n){return Wp(i,e)+Xp(i,t)+qp(i,n)}function Zp(i,e){let t=1-i;return t*t*t*e}function Yp(i,e){let t=1-i;return 3*t*t*i*e}function Jp(i,e){return 3*(1-i)*i*i*e}function jp(i,e){return i*i*i*e}function ea(i,e,t,n,s){return Zp(i,e)+Yp(i,t)+Jp(i,n)+jp(i,s)}var da=class extends Gn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends Gn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Gn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Gn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Gn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hi=class extends Gn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vu(o,l.x,c.x,h.x,u.x),Vu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:jn,CubicBezierCurve:da,CubicBezierCurve3:Xo,EllipseCurve:yr,LineCurve:fa,LineCurve3:qo,QuadraticBezierCurve:pa,QuadraticBezierCurve3:hi,SplineCurve:ma}),Yo=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pn=class extends Yo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pa(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new da(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new yr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kn=class extends Pn{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pn().fromJSON(s))}return this}};function Kp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=i0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ga(r,a,t,o,l,c,0),a}function zd(i,e,t,n,s){let r;if(s===p0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ku(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ku(a/n|0,i[a],i[a+1],r);return r&&vr(r,r.next)&&(xa(r),r=r.next),r}function Ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||Vt(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ga(i,e,t,n,s,r,a){if(!i)return;!a&&r&&l0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?e0(i,n,s,r):$p(i)){e.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=t0(Ds(i),e),ga(i,e,t,n,s,r,2)):a===2&&n0(i,e,t,n,s,r):ga(Ds(i),e,t,n,s,r,1);break}}}function $p(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Jr(s,o,r,l,a,c,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function e0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),g=Math.max(h,u,d),m=Xc(f,p,e,t,n),A=Xc(y,g,e,t,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=A;){if(E.x>=f&&E.x<=y&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Jr(o,h,l,u,c,d,E.x,E.y)&&Vt(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Jr(o,h,l,u,c,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=y&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Jr(o,h,l,u,c,d,E.x,E.y)&&Vt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=A;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Jr(o,h,l,u,c,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function t0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vr(n,s)&&kd(n,t,t.next,s)&&_a(n,s)&&_a(s,n)&&(e.push(n.i,t.i,s.i),xa(t),xa(t.next),t=i=s),t=t.next}while(t!==i);return Ds(t)}function n0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=Gd(a,o);a=Ds(a,a.next),l=Ds(l,l.next),ga(a,e,t,n,s,r,0),ga(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function i0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=zd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(h0(c))}s.sort(s0);for(let r=0;r<s.length;r++)t=r0(s[r],t);return t}function s0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function r0(i,e){let t=a0(i,e);if(!t)return e;let n=Gd(t,i);return Ds(n,n.next),Ds(t,t.next)}function a0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(vr(i,t))return t;do{if(vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);_a(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&o0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function o0(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function l0(i,e,t,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c0(s)}function c0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function h0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Vd(i,e,t,n,s,r,a,o)}function u0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!d0(i,e)&&(_a(i,e)&&_a(e,i)&&f0(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||vr(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vr(i,e){return i.x===e.x&&i.y===e.y}function kd(i,e,t,n){let s=To(Vt(i,e,t)),r=To(Vt(i,e,n)),a=To(Vt(t,n,i)),o=To(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ao(i,t,e)||r===0&&Ao(i,n,e)||a===0&&Ao(t,i,n)||o===0&&Ao(t,e,n))}function Ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function d0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _a(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function f0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gd(i,e){let t=qc(i.i,i.x,i.y),n=qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ku(i,e,t,n){let s=qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zc=class{static triangulate(e,t,n=2){return Kp(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gu(e),Hu(n,e);let a=e.length;t.forEach(Gu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Hu(n,t[l]);let o=Zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fs=class i extends zt{constructor(e=new Kn([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:m0,E,v=!1,R,x,_,Q;if(m){E=m.getSpacedPoints(h),v=!0,d=!1;let L=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,L),x=new C,_=new C,Q=new C}d||(g=0,f=0,p=0,y=0);let F=o.extractPoints(c),P=F.shape,H=F.holes;!bi.isClockWise(P)&&(P=P.reverse());for(let L=0,B=H.length;L<B;L++){let z=H[L];bi.isClockWise(z)&&(H[L]=z.reverse())}function N(L){let z=10000000000000001e-36,J=L[0];for(let j=1;j<=L.length;j++){let de=j%L.length,ve=L[de],W=ve.x-J.x,k=ve.y-J.y,Se=W*W+k*k,O=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(J.x),Math.abs(J.y)),lt=z*O*O;if(Se<=lt){L.splice(de,1),j--;continue}J=ve}}N(P),H.forEach(N);let $=H.length,te=P;for(let L=0;L<$;L++){let B=H[L];P=P.concat(B)}function oe(L,B,z){return B||st("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(B,z)}let ee=P.length;function re(L,B,z){let J,j,de,ve=L.x-B.x,W=L.y-B.y,k=z.x-L.x,Se=z.y-L.y,O=ve*ve+W*W,lt=ve*Se-W*k;if(Math.abs(lt)>Number.EPSILON){let ot=Math.sqrt(O),ft=Math.sqrt(k*k+Se*Se),Ae=B.x-W/ot,tt=B.y+ve/ot,Ge=z.x-Se/ft,nt=z.y+k/ft,w=((Ge-Ae)*Se-(nt-tt)*k)/(ve*Se-W*k);J=Ae+ve*w-L.x,j=tt+W*w-L.y;let M=J*J+j*j;if(M<=2)return new he(J,j);de=Math.sqrt(M/2)}else{let ot=!1;ve>Number.EPSILON?k>Number.EPSILON&&(ot=!0):ve<-Number.EPSILON?k<-Number.EPSILON&&(ot=!0):Math.sign(W)===Math.sign(Se)&&(ot=!0),ot?(J=-W,j=ve,de=Math.sqrt(O)):(J=ve,j=W,de=Math.sqrt(O/2))}return new he(J/de,j/de)}let X=[];for(let L=0,B=te.length,z=B-1,J=L+1;L<B;L++,z++,J++)z===B&&(z=0),J===B&&(J=0),X[L]=re(te[L],te[z],te[J]);let pe=[],be,De=X.concat();for(let L=0,B=$;L<B;L++){let z=H[L];be=[];for(let J=0,j=z.length,de=j-1,ve=J+1;J<j;J++,de++,ve++)de===j&&(de=0),ve===j&&(ve=0),be[J]=re(z[J],z[de],z[ve]);pe.push(be),De=De.concat(be)}let Ke;if(g===0)Ke=bi.triangulateShape(te,H);else{let L=[],B=[];for(let z=0;z<g;z++){let J=z/g,j=f*Math.cos(J*Math.PI/2),de=p*Math.sin(J*Math.PI/2)+y;for(let ve=0,W=te.length;ve<W;ve++){let k=oe(te[ve],X[ve],de);U(k.x,k.y,-j),J===0&&L.push(k)}for(let ve=0,W=$;ve<W;ve++){let k=H[ve];be=pe[ve];let Se=[];for(let O=0,lt=k.length;O<lt;O++){let ot=oe(k[O],be[O],de);U(ot.x,ot.y,-j),J===0&&Se.push(ot)}J===0&&B.push(Se)}}Ke=bi.triangulateShape(L,B)}let ue=Ke.length,Te=p+y;for(let L=0;L<ee;L++){let B=d?oe(P[L],De[L],Te):P[L];v?(_.copy(R.normals[0]).multiplyScalar(B.x),x.copy(R.binormals[0]).multiplyScalar(B.y),Q.copy(E[0]).add(_).add(x),U(Q.x,Q.y,Q.z)):U(B.x,B.y,0)}for(let L=1;L<=h;L++)for(let B=0;B<ee;B++){let z=d?oe(P[B],De[B],Te):P[B];v?(_.copy(R.normals[L]).multiplyScalar(z.x),x.copy(R.binormals[L]).multiplyScalar(z.y),Q.copy(E[L]).add(_).add(x),U(Q.x,Q.y,Q.z)):U(z.x,z.y,u/h*L)}for(let L=g-1;L>=0;L--){let B=L/g,z=f*Math.cos(B*Math.PI/2),J=p*Math.sin(B*Math.PI/2)+y;for(let j=0,de=te.length;j<de;j++){let ve=oe(te[j],X[j],J);U(ve.x,ve.y,u+z)}for(let j=0,de=H.length;j<de;j++){let ve=H[j];be=pe[j];for(let W=0,k=ve.length;W<k;W++){let Se=oe(ve[W],be[W],J);v?U(Se.x,Se.y+E[h-1].y,E[h-1].x+z):U(Se.x,Se.y,u+z)}}}Ne(),Ze();function Ne(){let L=s.length/3;if(d){let B=0,z=ee*B;for(let J=0;J<ue;J++){let j=Ke[J];I(j[2]+z,j[1]+z,j[0]+z)}B=h+g*2,z=ee*B;for(let J=0;J<ue;J++){let j=Ke[J];I(j[0]+z,j[1]+z,j[2]+z)}}else{for(let B=0;B<ue;B++){let z=Ke[B];I(z[2],z[1],z[0])}for(let B=0;B<ue;B++){let z=Ke[B];I(z[0]+ee*h,z[1]+ee*h,z[2]+ee*h)}}n.addGroup(L,s.length/3-L,0)}function Ze(){let L=s.length/3,B=0;T(te,B),B+=te.length;for(let z=0,J=H.length;z<J;z++){let j=H[z];T(j,B),B+=j.length}n.addGroup(L,s.length/3-L,1)}function T(L,B){let z=L.length;for(;--z>=0;){let J=z,j=z-1;j<0&&(j=L.length-1);for(let de=0,ve=h+g*2;de<ve;de++){let W=ee*de,k=ee*(de+1),Se=B+J+W,O=B+j+W,lt=B+j+k,ot=B+J+k;G(Se,O,lt,ot)}}}function U(L,B,z){l.push(L),l.push(B),l.push(z)}function I(L,B,z){ge(L),ge(B),ge(z);let J=s.length/3,j=A.generateTopUV(n,s,J-3,J-2,J-1);_e(j[0]),_e(j[1]),_e(j[2])}function G(L,B,z,J){ge(L),ge(B),ge(J),ge(B),ge(z),ge(J);let j=s.length/3,de=A.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);_e(de[0]),_e(de[1]),_e(de[3]),_e(de[1]),_e(de[2]),_e(de[3])}function ge(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function _e(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return g0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zo[s.type]().fromJSON(s)),new i(n,e.options)}},m0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-p),new he(y,1-m)]:[new he(o,1-l),new he(h,1-u),new he(f,1-p),new he(g,1-m)]}};function g0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oi=class i extends zt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new C,d=new he,f=new C,p=new C,y=new C,g=0,m=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:g=e[A+1].x-e[A].x,m=e[A+1].y-e[A].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[A+1].x-e[A].x,m=e[A+1].y-e[A].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let A=0;A<=t;A++){let E=n+A*h*s,v=Math.sin(E),R=Math.cos(E);for(let x=0;x<=e.length-1;x++){u.x=e[x].x*v,u.y=e[x].y,u.z=e[x].x*R,a.push(u.x,u.y,u.z),d.x=A/t,d.y=x/(e.length-1),o.push(d.x,d.y);let _=l[3*x+0]*v,Q=l[3*x+1],F=l[3*x+0]*R;c.push(_,Q,F)}}for(let A=0;A<t;A++)for(let E=0;E<e.length-1;E++){let v=E+A*e.length,R=v,x=v+e.length,_=v+e.length+1,Q=v+1;r.push(R,x,Q),r.push(_,Q,x)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let A=m*d-a;for(let E=0;E<c;E++){let v=E*u-r;p.push(v,-A,0),y.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let E=A+c*m,v=A+c*(m+1),R=A+1+c*(m+1),x=A+1+c*m;f.push(E,v,x),f.push(v,R,x)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ya=class i extends zt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new C,p=new he;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let A=m+g,E=A,v=A+n+1,R=A+n+2,x=A+1;o.push(E,v,x),o.push(v,R,x)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $t=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let A=[],E=m/n,v=a+E*o,R=e*Math.cos(v),x=Math.sqrt(e*e-R*R),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let Q=0;Q<=t;Q++){let F=Q/t,P=s+F*r;u.x=-x*Math.cos(P),u.y=R,u.z=x*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(F+_,1-E),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<t;A++){let E=h[m][A+1],v=h[m][A],R=h[m+1][A],x=h[m+1][A+1];(m!==0||a>0)&&f.push(E,v,x),(m!==n-1||l<Math.PI)&&f.push(v,R,x)}this.setIndex(f),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let m=0;m<=s;m++){let A=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(A),f.y=(e+t*Math.cos(g))*Math.sin(A),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(A),d.y=e*Math.sin(A),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,A=(s+1)*(y-1)+g-1,E=(s+1)*(y-1)+g,v=(s+1)*y+g;l.push(m,A,v),l.push(A,E,v)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var In=class i extends zt{constructor(e=new hi(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new he,h=new C,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function y(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),A(),m()}function g(E){h=e.getPointAt(E/t,h);let v=a.normals[E],R=a.binormals[E];for(let x=0;x<=s;x++){let _=x/s*Math.PI*2,Q=Math.sin(_),F=-Math.cos(_);l.x=F*v.x+Q*R.x,l.y=F*v.y+Q*R.y,l.z=F*v.z+Q*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let v=1;v<=s;v++){let R=(s+1)*(E-1)+(v-1),x=(s+1)*E+(v-1),_=(s+1)*E+v,Q=(s+1)*(E-1)+v;p.push(R,x,Q),p.push(x,_,Q)}}function A(){for(let E=0;E<=t;E++)for(let v=0;v<=s;v++)c.x=E/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mr=class extends li{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wu(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Hd={clone:Gs,merge:Sn},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var va=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=e,o=2*t-n;break;case Hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:a=e,l=2*n-t;break;case Hc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,A=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*y+.5*p,v=f*g-f*y;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+A*a[c+R]+E*a[l+R]+v*a[u+R];return r}},el=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},tl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends hs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*d+p*2,A=u[m],E=u[m+1],v=e*d+p*2,R=h[v],x=h[v+1],_=M0(n,t,A,R,s);r[p]=Wd(_,y,E,x,g)}return r}};function Wd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function v0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=v0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case Vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=zo;var us=class extends Xn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ta;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)_t.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Xn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ta;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="vector";var Yc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ol=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new ol,Ls=class{constructor(e){this.manager=e!==void 0?e:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Jc=class extends Error{constructor(e,t){super(e),this.response=t}},Sa=class extends Ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yc.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&it("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,g=new ReadableStream({start(m){A();function A(){u.read().then(({done:E,value:v})=>{if(E)m.close();else{y+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let x=0,_=h.length;x<_;x++){let Q=h[x];Q.onProgress&&Q.onProgress(R)}m.enqueue(v),A()}},E=>{m.error(E)})}}});return new Response(g)}else throw new Jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Yc.add(`file:${e}`,c);let h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ba=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zc=new gt,Yu=new C,Ju=new C,Sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yu),Ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new C,Co=new _t,Mi=new C,Qa=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Co,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Co,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wo,Co,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Co,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new C,ju=new he,Ku=new he,un=class extends Qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Ku),t.subVectors(Ku,ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends Sr{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Aa=class extends Ns{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kc=class extends Sr{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},Us=class extends Ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends Qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$c=class extends Sr{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ar=-90,or=1,br=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(ar,or,e,t);s.layers=this.layers,this.add(s);let r=new un(ar,or,e,t);r.layers=this.layers,this.add(r);let a=new un(ar,or,e,t);a.layers=this.layers,this.add(a);let o=new un(ar,or,e,t);o.layers=this.layers,this.add(o);let l=new un(ar,or,e,t);l.layers=this.layers,this.add(l);let c=new un(ar,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ll=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",S0=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",b0="[^"+Ph.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Ih),A0=/(WCOD+)?/.source.replace("WCOD",b0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),w0=new RegExp("^"+Q0+A0+T0+E0+"$"),C0=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],eh=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(e){let t=w0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(t.objectIndex)||Ro.includes(s)||Ro.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=eh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t5=new Float32Array(1);var $u=new gt,Ea=class{constructor(e,t,n=0,s=1/0){this.ray=new os(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(ed),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)th(e[s],this,n,t);return n.sort(ed),n}};function ed(i,e){return i.distance-e.distance}function th(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)th(r[a],e,t,!0)}}var Qr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},td=new he,Ar=class{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=td.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,td).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ui=class{constructor(){this.type="ShapePath",this.color=new ke,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Pn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],y=c[f];p.y>l.y!=y.y>l.y&&l.x<(y.x-p.x)*(l.y-p.y)/(y.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new he);if(e(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let y=l[p],g=l[(p+1)%f];if(y.y>u!=g.y>u){let m=y.x+(u-y.y)*(g.x-y.x)/(g.y-y.y);d.push(m)}}return d.length>1&&(d.sort((p,y)=>p-y),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(it('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=bi.area(c);if(h===0)continue;let u=new Ar;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Kn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Pn;h.curves=l.subPath.curves,c.holes.push(h)}return a}},wa=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Dh(i,e,t,n){let s=R0(n);switch(t){case vh:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case xl:return i*e*4/s.components*s.byteLength;case Fa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case bl:case Ql:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Ba:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oa:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case Fn:case gh:return{byteLength:1,components:1};case wr:case _h:case Ln:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case di:case dl:case Tn:return{byteLength:4,components:1};case xh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o1=`#define PI 3.141592653589793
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
} // validated`,l1=`vec3 transformedNormal = objectNormal;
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
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f1="gl_FragColor = linearToOutputTexel( gl_FragColor );",p1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C1=`#ifdef USE_ANISOTROPY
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
#endif`,R1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,L1=`uniform sampler2D dfgLUT;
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
}`,N1=`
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q1=`#if defined( USE_POINTS_UV )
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
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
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
#endif`,K1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,e4=`#define LAMBERT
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
}`,t4=`#define MATCAP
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
}`,n4=`#define MATCAP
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
}`,i4=`#define NORMAL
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
}`,s4=`#define NORMAL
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
}`,r4=`#define PHONG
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
}`,a4=`#define PHONG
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
}`,o4=`#define STANDARD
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
}`,l4=`#define STANDARD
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
}`,c4=`#define TOON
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
}`,h4=`#define TOON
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
}`,u4=`uniform float size;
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
}`,d4=`uniform vec3 diffuse;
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
}`,f4=`#include <common>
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
}`,p4=`uniform vec3 color;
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
}`,m4=`uniform float rotation;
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
}`,g4=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:B0,alphahash_pars_fragment:O0,alphamap_fragment:z0,alphamap_pars_fragment:V0,alphatest_fragment:k0,alphatest_pars_fragment:G0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Z0,beginnormal_vertex:Y0,bsdfs:J0,iridescence_fragment:j0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:e1,clipping_planes_pars_vertex:t1,clipping_planes_vertex:n1,color_fragment:i1,color_pars_fragment:s1,color_pars_vertex:r1,color_vertex:a1,common:o1,defaultnormal_vertex:l1,displacementmap_pars_vertex:c1,displacementmap_vertex:h1,emissivemap_fragment:u1,emissivemap_pars_fragment:d1,colorspace_fragment:f1,colorspace_pars_fragment:p1,envmap_fragment:m1,envmap_common_pars_fragment:g1,envmap_pars_fragment:_1,envmap_pars_vertex:x1,envmap_physical_pars_fragment:C1,envmap_vertex:y1,fog_vertex:v1,fog_pars_vertex:M1,fog_fragment:S1,fog_pars_fragment:b1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:A1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:E1,lights_pars_begin:w1,lights_toon_fragment:R1,lights_toon_pars_fragment:P1,lights_phong_fragment:I1,lights_phong_pars_fragment:D1,lights_physical_fragment:F1,lights_physical_pars_fragment:L1,lights_fragment_begin:N1,lights_fragment_maps:U1,lights_fragment_end:B1,lightprobes_pars_fragment:O1,logdepthbuf_fragment:z1,logdepthbuf_pars_fragment:V1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:G1,map_fragment:H1,map_pars_fragment:W1,map_particle_fragment:X1,map_particle_pars_fragment:q1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:J1,morphcolor_vertex:j1,morphnormal_vertex:K1,morphtarget_pars_vertex:$1,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:vm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:bm,skinning_pars_vertex:Qm,skinning_vertex:Am,skinnormal_vertex:Tm,specularmap_fragment:Em,specularmap_pars_fragment:wm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Dm,uv_pars_vertex:Fm,uv_vertex:Lm,worldpos_vertex:Nm,background_vert:Um,background_frag:Bm,backgroundCube_vert:Om,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:km,depth_vert:Gm,depth_frag:Hm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:Zm,linedashed_vert:Ym,linedashed_frag:Jm,meshbasic_vert:jm,meshbasic_frag:Km,meshlambert_vert:$m,meshlambert_frag:e4,meshmatcap_vert:t4,meshmatcap_frag:n4,meshnormal_vert:i4,meshnormal_frag:s4,meshphong_vert:r4,meshphong_frag:a4,meshphysical_vert:o4,meshphysical_frag:l4,meshtoon_vert:c4,meshtoon_frag:h4,points_vert:u4,points_frag:d4,shadow_vert:f4,shadow_frag:p4,sprite_vert:m4,sprite_frag:g4},Ha=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:zi});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===zs&&(t.minFilter=fn),new br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new br(1,10,null),this._boxMesh=new dt(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ki||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(i,e,t){return new Ha(i,{minFilter:zs,generateMipmaps:e,type:Ln,colorSpace:na,depthBuffer:t})}function Pr(i,e,t){return new Wn({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:en,blending:zi,depthTest:!1,depthWrite:!1})}function qd(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _4=256,Yd=256,x4=512,Nh=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Va(6/r),16),_4),o=Math.min(2*a,Yd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Kl(a,!1,!1),n.texture.minFilter=fn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=y4());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ki||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(s),Yd),x4);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function y4(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},wi={basic:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Sn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Sn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Sn([Ue.points,Ue.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Sn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Sn([Ue.common,Ue.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Sn([Ue.sprite,Ue.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Sn([Ue.common,Ue.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Sn([Ue.lights,Ue.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};wi.physical={uniforms:Sn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Yl={r:0,b:0,g:0},v4=new gt,gf=new $e;gf.set(-1,0,0,0,1,0,0,0,1);function M4(i,e,t,n,s,r){let a=new ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(R){let x=R.isScene===!0?R.background:null;if(x&&x.isTexture){let _=x.mapping;(_===ki||_===gs||_===Ia||_===Da)&&R.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(R):x=e.get(x)}return x}function g(R){let x=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let Q=R.backgroundBlurriness;if(_.texture!==x||_.version!==x.pmremVersion||_.blurriness!==Q){let F=x.image;if(!(F&&(x.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new Nh(i)),_.renderTarget=p.fromTexture(x,Q,_.renderTarget),_.texture!==x&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),x.addEventListener("dispose",_.onTextureDispose),_.texture=x),_.version=x.pmremVersion,_.blurriness=Q}return _.renderTarget.texture}function m(R){let x=!1,_=y(R);_===null?E(a,o):_&&_.isColor&&(E(_,1),x=!0);let Q=i.xr.getEnvironmentBlendMode();Q==="additive"?t.buffers.color.setClear(0,0,0,1,r):Q==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(R,x){let _=y(x);_&&_.isCubeTexture?(c===void 0&&(c=new dt(new pn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Gs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(Q,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v4.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=vt.getTransfer(_.colorSpace)!==Tt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new dt(new Gt(2,2),new Wn({name:"BackgroundMaterial",uniforms:Gs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=vt.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,x){R.getRGB(Yl,Rh(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,x,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,x=1){a.set(R),o=x,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:A,dispose:v}}function S4(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(H,K,N,$,te){let oe=!1,ee=u(H,$,N,K);r!==ee&&(r=ee,c(r.object)),oe=f(H,$,N,te),oe&&p(H,$,N,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,v(H,K,N,$),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function u(H,K,N,$){let te=$.wireframe===!0,oe=n[K.id];oe===void 0&&(oe={},n[K.id]=oe);let ee=H.isInstancedMesh===!0?H.id:0,re=oe[ee];re===void 0&&(re={},oe[ee]=re);let X=re[N.id];X===void 0&&(X={},re[N.id]=X);let pe=X[te];return pe===void 0&&(pe=d(l()),X[te]=pe),pe}function d(H){let K=[],N=[],$=[];for(let te=0;te<t;te++)K[te]=0,N[te]=0,$[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:N,attributeDivisors:$,object:H,attributes:{},index:null}}function f(H,K,N,$){let te=r.attributes,oe=K.attributes,ee=0,re=N.getAttributes();for(let X in re)if(re[X].location>=0){let be=te[X],De=oe[X];if(De===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(De=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(De=H.instanceColor)),be===void 0||be.attribute!==De||De&&be.data!==De.data)return!0;ee++}return r.attributesNum!==ee||r.index!==$}function p(H,K,N,$){let te={},oe=K.attributes,ee=0,re=N.getAttributes();for(let X in re)if(re[X].location>=0){let be=oe[X];be===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(be=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(be=H.instanceColor));let De={};De.attribute=be,be&&be.data&&(De.data=be.data),te[X]=De,ee++}r.attributes=te,r.attributesNum=ee,r.index=$}function y(){let H=r.newAttributes;for(let K=0,N=H.length;K<N;K++)H[K]=0}function g(H){m(H,0)}function m(H,K){let N=r.newAttributes,$=r.enabledAttributes,te=r.attributeDivisors;N[H]=1,$[H]===0&&(i.enableVertexAttribArray(H),$[H]=1),te[H]!==K&&(i.vertexAttribDivisor(H,K),te[H]=K)}function A(){let H=r.newAttributes,K=r.enabledAttributes;for(let N=0,$=K.length;N<$;N++)K[N]!==H[N]&&(i.disableVertexAttribArray(N),K[N]=0)}function E(H,K,N,$,te,oe,ee){ee===!0?i.vertexAttribIPointer(H,K,N,te,oe):i.vertexAttribPointer(H,K,N,$,te,oe)}function v(H,K,N,$){y();let te=$.attributes,oe=N.getAttributes(),ee=K.defaultAttributeValues;for(let re in oe){let X=oe[re];if(X.location>=0){let pe=te[re];if(pe===void 0&&(re==="instanceMatrix"&&H.instanceMatrix&&(pe=H.instanceMatrix),re==="instanceColor"&&H.instanceColor&&(pe=H.instanceColor)),pe!==void 0){let be=pe.normalized,De=pe.itemSize,Ke=e.get(pe);if(Ke===void 0)continue;let ue=Ke.buffer,Te=Ke.type,Ne=Ke.bytesPerElement,Ze=Te===i.INT||Te===i.UNSIGNED_INT||pe.gpuType===dl;if(pe.isInterleavedBufferAttribute){let T=pe.data,U=T.isInterleavedBuffer===!0?T.stride:T.itemSize,I=pe.offset;if(T.isInstancedInterleavedBuffer||T.isInstancedBufferAttribute){for(let G=0;G<X.locationSize;G++)m(X.location+G,T.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let G=0;G<X.locationSize;G++)g(X.location+G);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let G=0;G<X.locationSize;G++)E(X.location+G,De/X.locationSize,Te,be,U*Ne,(I+De/X.locationSize*G)*Ne,Ze)}else{if(pe.isInstancedBufferAttribute){for(let T=0;T<X.locationSize;T++)m(X.location+T,pe.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let T=0;T<X.locationSize;T++)g(X.location+T);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let T=0;T<X.locationSize;T++)E(X.location+T,De/X.locationSize,Te,be,De*Ne,De/X.locationSize*T*Ne,Ze)}}else if(ee!==void 0){let be=ee[re];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(X.location,be);break;case 3:i.vertexAttrib3fv(X.location,be);break;case 4:i.vertexAttrib4fv(X.location,be);break;default:i.vertexAttrib1fv(X.location,be)}}}}A()}function R(){F();for(let H in n){let K=n[H];for(let N in K){let $=K[N];for(let te in $){let oe=$[te];for(let ee in oe)h(oe[ee].object),delete oe[ee];delete $[te]}}delete n[H]}}function x(H){if(n[H.id]===void 0)return;let K=n[H.id];for(let N in K){let $=K[N];for(let te in $){let oe=$[te];for(let ee in oe)h(oe[ee].object),delete oe[ee];delete $[te]}}delete n[H.id]}function _(H){for(let K in n){let N=n[K];for(let $ in N){let te=N[$];if(te[H.id]===void 0)continue;let oe=te[H.id];for(let ee in oe)h(oe[ee].object),delete oe[ee];delete te[H.id]}}}function Q(H){for(let K in n){let N=n[K],$=H.isInstancedMesh===!0?H.id:0,te=N[$];if(te!==void 0){for(let oe in te){let ee=te[oe];for(let re in ee)h(ee[re].object),delete ee[re];delete te[oe]}delete N[$],Object.keys(N).length===0&&delete n[K]}}}function F(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:x,releaseStatesOfObject:Q,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:A}}function b4(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q4(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let Q=_===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==Tn&&!Q&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:v,maxSamples:R,samples:x}}function A4(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let A=r?0:n,E=A*4,v=m.clippingState||null;l.value=v,v=h(p,d,E,f);for(let R=0;R!==E;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,v=f;E!==y;++E,v+=4)a.copy(u[E]).applyMatrix4(A,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Jd=256,T4=3,E4=20,_f=256,xf=16,w4=3,C4=new C,R4=new ke,Rr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=C4}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(R4));let g=new br(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Va(e))}_fromTexture(e,t){e.mapping===ki||e.mapping===gs?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kl(e,!1,!1),n=Math.log2(e)-T4;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=P4(),this._integrationMaterial=I4());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w4)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D4());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function P4(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`)}function I4(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xf}},`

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
	`)}function D4(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E4}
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
	`)}function F4(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ia||f===Da)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Ha(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ia||f===Da,y=f===ki||f===gs;if(p||y){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Rr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let A=d.image;return p&&A&&A.height>0||y&&A&&l(A)?(n===null&&(n=new Rr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ia?d.mapping=ki:f===Da&&(d.mapping=gs),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function L4(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function N4(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let A=y!==null?y.count:g.count-1,E=g.count>=65535?_r:gr,v=new E(Math.ceil(A/3)*6,1),R=v.array;if(y!==null){let _=y.array;m=y.version;for(let Q=0,F=0;Q<A;Q+=3){let P=_[Q+0],H=_[Q+1],K=_[Q+2];R[F++]=P,R[F++]=H,R[F++]=H,R[F++]=K,R[F++]=K,R[F++]=P}}else{m=g.version;for(let _=0,Q=0;_<A;_+=3){let F=_+0,P=_+1,H=_+2;R[Q++]=F,R[Q++]=P,R[Q++]=P,R[Q++]=H,R[Q++]=H,R[Q++]=F}}v.version=m;let x=r.get(p);x&&e.remove(x),r.set(p,v)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function U4(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B4(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O4(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let v=o.attributes.position.count*E,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let x=new Float32Array(v*R*4*u),_=new ra(x,v,R,u);_.type=Tn,_.needsUpdate=!0;let Q=E*4;for(let P=0;P<u;P++){let H=g[P],K=m[P],N=A[P],$=v*R*4*P;for(let te=0;te<H.count;te++){let oe=te*Q;f===!0&&(s.fromBufferAttribute(H,te),x[$+oe+0]=s.x,x[$+oe+1]=s.y,x[$+oe+2]=s.z,x[$+oe+3]=0),p===!0&&(s.fromBufferAttribute(K,te),x[$+oe+4]=s.x,x[$+oe+5]=s.y,x[$+oe+6]=s.z,x[$+oe+7]=0),y===!0&&(s.fromBufferAttribute(N,te),x[$+oe+8]=s.x,x[$+oe+9]=s.y,x[$+oe+10]=s.z,x[$+oe+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new he(v,R)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function z4(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var V4={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function k4(i,e,t,n,s,r){let a=new Mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new zt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(h,u),f=new Bs(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,A=null,E=[],v=!1,R=performance.now();this.setSize=function(x,_){a.setSize(x,_),o!==null&&o.setSize(x,_),l!==null&&l.setSize(x,_);for(let Q=0;Q<E.length;Q++){let F=E[Q];F.setSize&&F.setSize(x,_)}},this.setEffects=function(x){E=x,v=E.length>0&&E[0].isRenderPass===!0;let _=a.width,Q=a.height;E.length>0&&o===null&&(o=new Mn(_,Q,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,Q,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(P=>P.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Bi(_,Q),r===!0&&(c.format=Ti,c.type=Vs)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let P=0;P<E.length;P++){let H=E[P];H.setSize&&H.setSize(_,Q),F&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(x,_){if(g||x.toneMapping===$n&&E.length===0)return!1;if(A=_,_!==null){let Q=_.width,F=_.height;(a.width!==Q||a.height!==F)&&this.setSize(Q,F)}return v===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=$n,!0},this.hasRenderPass=function(){return v},this.end=function(x){x.toneMapping=m,g=!0;let _=performance.now(),Q=(_-R)/1e3;R=_;let F=a,P=o;for(let H=0;H<E.length;H++){let K=E[H];K.enabled!==!1&&(K.render(x,P,F,Q),K.needsSwap!==!1&&(F=P,P=P===o?l:o))}if(p!==x.outputColorSpace||y!==x.toneMapping){p=x.outputColorSpace,y=x.toneMapping,u.defines={},vt.getTransfer(p)===Tt&&(u.defines.SRGB_TRANSFER="");let H=V4[y];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,x.setRenderTarget(A),x.render(d,f),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var yf=new An,vf=new Bi(1,1),Mf=new ca(1),Sf=new ra,bf=new Go,Qf=new la,jd=[],Kd=[],$d=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G4(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function W4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function X4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function q4(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),nn(t,n)}}function Z4(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),nn(t,n)}}function Y4(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),nn(t,n)}}function J4(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function K4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function $4(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function e3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function n3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function i3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function s3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(vf):r=yf,t.setTexture2D(e||r,s)}function r3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bf,s)}function a3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(Mf):r=Qf,t.setTextureCube(e||r,s)}function o3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sf,s)}function l3(i){switch(i){case 5126:return G4;case 35664:return H4;case 35665:return W4;case 35666:return X4;case 35674:return q4;case 35675:return Z4;case 35676:return Y4;case 5124:case 35670:return J4;case 35667:case 35671:return j4;case 35668:case 35672:return K4;case 35669:case 35673:return $4;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return a3;case 36289:case 36303:case 36311:case 36292:return o3}}function c3(i,e){i.uniform1fv(this.addr,e)}function h3(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function u3(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function d3(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function f3(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p3(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m3(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g3(i,e){i.uniform1iv(this.addr,e)}function _3(i,e){i.uniform2iv(this.addr,e)}function x3(i,e){i.uniform3iv(this.addr,e)}function y3(i,e){i.uniform4iv(this.addr,e)}function v3(i,e){i.uniform1uiv(this.addr,e)}function M3(i,e){i.uniform2uiv(this.addr,e)}function S3(i,e){i.uniform3uiv(this.addr,e)}function b3(i,e){i.uniform4uiv(this.addr,e)}function Q3(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(vf):a=yf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A3(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bf,r[a])}function T3(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(Mf):a=Qf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function E3(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sf,r[a])}function w3(i){switch(i){case 5126:return c3;case 35664:return h3;case 35665:return u3;case 35666:return d3;case 35674:return f3;case 35675:return p3;case 35676:return m3;case 5124:case 35670:return g3;case 35667:case 35671:return _3;case 35668:case 35672:return x3;case 35669:case 35673:return y3;case 5125:return v3;case 36294:return M3;case 36295:return S3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return Q3;case 35679:case 36299:case 36307:return A3;case 35680:case 36300:case 36308:case 36293:return T3;case 36289:case 36303:case 36311:case 36292:return E3}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l3(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w3(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function C3(i,e,t){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nf(t,c===void 0?new Uh(o,i,e):new Bh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Oh(o),nf(t,u)),t=u}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);C3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var R3=37297,P3=0;function I3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rf=new $e;function D3(i){vt._getMatrix(rf,vt.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+I3(i.getShaderSource(e),o)}else return r}function F3(i,e){let t=D3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L3={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[Pa]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function N3(i,e){let t=L3[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new C;function U3(){vt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function O3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ga(i){return i!==""}function of(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V3=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(V3,k3)}function k3(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var G3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(G3,H3)}function H3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var W3={[Os]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function X3(i){return W3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q3={[gs]:"ENVMAP_MODE_REFRACTION"};function Z3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y3={[hl]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};function J3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[i.combine]||"ENVMAP_BLENDING_NONE"}function j3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z3(t),u=J3(t),d=B3(t),f=O3(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ga).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(y=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?pt.tonemapping_pars_fragment:"",t.toneMapping!==$n?N3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,F3("linearToOutputTexel",t.outputColorSpace),U3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=zh(a),a=of(a,t),a=lf(a,t),o=zh(o),o=of(o,t),o=lf(o,t),a=cf(a),o=cf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=m+y+a,E=m+g+o,v=sf(s,s.VERTEX_SHADER,A),R=sf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,v),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function x(P){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",K=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(R)||"",$=H.trim(),te=K.trim(),oe=N.trim(),ee=!0,re=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,R);else{let X=af(s,v,"vertex"),pe=af(s,R,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+X+`
`+pe)}else $!==""?it("WebGLProgram: Program Info Log:",$):(te===""||oe==="")&&(re=!1);re&&(P.diagnostics={runnable:ee,programLog:$,vertexShader:{log:te,prefix:y},fragmentShader:{log:oe,prefix:g}})}s.deleteShader(v),s.deleteShader(R),_=new Cr(s,p),Q=z3(s,p)}let _;this.getUniforms=function(){return _===void 0&&x(this),_};let Q;this.getAttributes=function(){return Q===void 0&&x(this),Q};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,R3)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}var K3=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=K3++,this.code=e,this.usedTimes=0}};function $3(i){return i===_s||i===Ba||i===Oa}function e2(i,e,t,n,s,r){let a=new pr,o=new Vh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,Q,F,P,H,K){let N=P.fog,$=H.geometry,te=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ee=e.get(_.envMap||te,oe),re=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,be=pe!==void 0?pe.length:0,De=0;$.morphAttributes.position!==void 0&&(De=1),$.morphAttributes.normal!==void 0&&(De=2),$.morphAttributes.color!==void 0&&(De=3);let Ke,ue,Te,Ne;if(re){let Ee=wi[re];Ke=Ee.vertexShader,ue=Ee.fragmentShader}else{Ke=_.vertexShader,ue=_.fragmentShader;let Ee=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,Ee,rt),Te=Ee.id,Ne=rt.id}let Ze=i.getRenderTarget(),T=i.state.buffers.depth.getReversed(),U=H.isInstancedMesh===!0,I=H.isBatchedMesh===!0,G=!!_.map,ge=!!_.matcap,_e=!!ee,L=_e&&ee.isPMREMTexture===!0,B=!!_.aoMap,z=!!_.lightMap,J=!!_.bumpMap&&_.wireframe===!1,j=!!_.normalMap,de=!!_.displacementMap,ve=!!_.emissiveMap,W=!!_.metalnessMap,k=!!_.roughnessMap,Se=_.anisotropy>0,O=_.clearcoat>0,lt=_.diffuseRoughness>0,ot=_.dispersion>0,ft=_.retroreflectivity>0,Ae=_.iridescence>0,tt=_.sheen>0,Ge=_.transmission>0,nt=Se&&!!_.anisotropyMap,w=O&&!!_.clearcoatMap,M=O&&!!_.clearcoatNormalMap,Z=O&&!!_.clearcoatRoughnessMap,Qe=lt&&!!_.diffuseRoughnessMap,Me=Ae&&!!_.iridescenceMap,we=Ae&&!!_.iridescenceThicknessMap,Ce=tt&&!!_.sheenColorMap,me=tt&&!!_.sheenRoughnessMap,xe=!!_.specularMap,Re=!!_.specularColorMap,D=!!_.specularIntensityMap,S=Ge&&!!_.transmissionMap,V=Ge&&!!_.thicknessMap,Y=!!_.gradientMap,ne=!!_.alphaMap,ae=_.alphaTest>0,ye=!!_.alphaHash,Ie=!!_.extensions,le=$n;_.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ve=L?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,Pe={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ke,fragmentShader:ue,defines:_.defines,customVertexShaderID:Te,customFragmentShaderID:Ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:I,batchingColor:I&&H._colorsTexture!==null,instancing:U,instancingColor:U&&H.instanceColor!==null,instancingMorph:U&&H.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:G,matcap:ge,envMap:_e,envMapMode:_e&&ee.mapping,envMapPMREM:L,envMapMaxLod:L?Ve.length-1:null,envMapSize:L?Ve[0].width:null,aoMap:B,lightMap:z,bumpMap:J,normalMap:j,displacementMap:de,emissiveMap:ve,normalMapObjectSpace:j&&_.normalMapType===Ad,normalMapTangentSpace:j&&_.normalMapType===za,packedNormalMap:j&&_.normalMapType===za&&$3(_.normalMap.format),metalnessMap:W,roughnessMap:k,anisotropy:Se,anisotropyMap:nt,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:lt,diffuseRoughnessMap:Qe,dispersion:ot,retroreflection:ft,iridescence:Ae,iridescenceMap:Me,iridescenceThicknessMap:we,sheen:tt,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:xe,specularColorMap:Re,specularIntensityMap:D,transmission:Ge,transmissionMap:S,thicknessMap:V,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Er&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:ae,alphaHash:ye,combine:_.combine,mapUv:G&&f(_.map.channel),aoMapUv:B&&f(_.aoMap.channel),lightMapUv:z&&f(_.lightMap.channel),bumpMapUv:J&&f(_.bumpMap.channel),normalMapUv:j&&f(_.normalMap.channel),displacementMapUv:de&&f(_.displacementMap.channel),emissiveMapUv:ve&&f(_.emissiveMap.channel),metalnessMapUv:W&&f(_.metalnessMap.channel),roughnessMapUv:k&&f(_.roughnessMap.channel),anisotropyMapUv:nt&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Qe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:me&&f(_.sheenRoughnessMap.channel),specularMapUv:xe&&f(_.specularMap.channel),specularColorMapUv:Re&&f(_.specularColorMap.channel),specularIntensityMapUv:D&&f(_.specularIntensityMap.channel),transmissionMapUv:S&&f(_.transmissionMap.channel),thicknessMapUv:V&&f(_.thicknessMap.channel),alphaMapUv:ne&&f(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(j||Se),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(G||ne),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&j===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:T,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:De,numSunLights:Q.sun.length,numDirLights:Q.directional.length,numPointLights:Q.point.length,numSpotLights:Q.spot.length,numSpotLightMaps:Q.spotLightMap.length,numRectAreaLights:Q.rectArea.length,numHemiLights:Q.hemi.length,numSunLightShadows:Q.sunShadowMap.length,numDirLightShadows:Q.directionalShadowMap.length,numPointLightShadows:Q.pointShadowMap.length,numSpotLightShadows:Q.spotShadowMap.length,numSpotLightShadowsWithMaps:Q.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:G&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:ve&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||I)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function y(_){let Q=[];if(_.shaderID?Q.push(_.shaderID):(Q.push(_.customVertexShaderID),Q.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)Q.push(F),Q.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(Q,_),m(Q,_)),Q.push(_.customProgramCacheKey),Q.join()}function g(_,Q){_.push(Q.precision),_.push(Q.outputColorSpace),_.push(Q.envMapMode),_.push(Q.envMapPMREM),_.push(Q.envMapMaxLod),_.push(Q.envMapSize),_.push(Q.mapUv),_.push(Q.alphaMapUv),_.push(Q.lightMapUv),_.push(Q.aoMapUv),_.push(Q.bumpMapUv),_.push(Q.normalMapUv),_.push(Q.displacementMapUv),_.push(Q.emissiveMapUv),_.push(Q.metalnessMapUv),_.push(Q.roughnessMapUv),_.push(Q.anisotropyMapUv),_.push(Q.clearcoatMapUv),_.push(Q.clearcoatNormalMapUv),_.push(Q.clearcoatRoughnessMapUv),_.push(Q.diffuseRoughnessMapUv),_.push(Q.iridescenceMapUv),_.push(Q.iridescenceThicknessMapUv),_.push(Q.sheenColorMapUv),_.push(Q.sheenRoughnessMapUv),_.push(Q.specularMapUv),_.push(Q.specularColorMapUv),_.push(Q.specularIntensityMapUv),_.push(Q.transmissionMapUv),_.push(Q.thicknessMapUv),_.push(Q.combine),_.push(Q.fogExp2),_.push(Q.sizeAttenuation),_.push(Q.morphTargetsCount),_.push(Q.numSunLights),_.push(Q.numDirLights),_.push(Q.numPointLights),_.push(Q.numSpotLights),_.push(Q.numSpotLightMaps),_.push(Q.numHemiLights),_.push(Q.numRectAreaLights),_.push(Q.numSunLightShadows),_.push(Q.numDirLightShadows),_.push(Q.numPointLightShadows),_.push(Q.numSpotLightShadows),_.push(Q.numSpotLightShadowsWithMaps),_.push(Q.numLightProbeGrids),_.push(Q.shadowMapType),_.push(Q.toneMapping),_.push(Q.numClippingPlanes),_.push(Q.numClipIntersection),_.push(Q.depthPacking)}function m(_,Q){a.disableAll(),Q.instancing&&a.enable(0),Q.instancingColor&&a.enable(1),Q.instancingMorph&&a.enable(2),Q.matcap&&a.enable(3),Q.envMap&&a.enable(4),Q.normalMapObjectSpace&&a.enable(5),Q.normalMapTangentSpace&&a.enable(6),Q.clearcoat&&a.enable(7),Q.iridescence&&a.enable(8),Q.alphaTest&&a.enable(9),Q.vertexColors&&a.enable(10),Q.vertexAlphas&&a.enable(11),Q.vertexUv1s&&a.enable(12),Q.vertexUv2s&&a.enable(13),Q.vertexUv3s&&a.enable(14),Q.vertexTangents&&a.enable(15),Q.anisotropy&&a.enable(16),Q.alphaHash&&a.enable(17),Q.batching&&a.enable(18),Q.dispersion&&a.enable(19),Q.retroreflection&&a.enable(24),Q.diffuseRoughness&&a.enable(25),Q.batchingColor&&a.enable(20),Q.gradientMap&&a.enable(21),Q.packedNormalMap&&a.enable(22),Q.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),Q.fog&&a.enable(0),Q.useFog&&a.enable(1),Q.flatShading&&a.enable(2),Q.logarithmicDepthBuffer&&a.enable(3),Q.reversedDepthBuffer&&a.enable(4),Q.skinning&&a.enable(5),Q.morphTargets&&a.enable(6),Q.morphNormals&&a.enable(7),Q.morphColors&&a.enable(8),Q.premultipliedAlpha&&a.enable(9),Q.shadowMapEnabled&&a.enable(10),Q.doubleSided&&a.enable(11),Q.flipSided&&a.enable(12),Q.useDepthPacking&&a.enable(13),Q.dithering&&a.enable(14),Q.transmission&&a.enable(15),Q.sheen&&a.enable(16),Q.opaque&&a.enable(17),Q.pointsUvs&&a.enable(18),Q.decodeVideoTexture&&a.enable(19),Q.decodeVideoTextureEmissive&&a.enable(20),Q.alphaToCoverage&&a.enable(21),Q.numLightProbeGrids>0&&a.enable(22),Q.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function A(_){let Q=d[_.type],F;if(Q){let P=wi[Q];F=Hd.clone(P.uniforms)}else F=_.uniforms;return F}function E(_,Q){let F=h.get(Q);return F!==void 0?++F.usedTimes:(F=new j3(i,Q,_,s),c.push(F),h.set(Q,F)),F}function v(_){if(--_.usedTimes===0){let Q=c.indexOf(_);c[Q]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function x(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:A,acquireProgram:E,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:x}}function t2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function n2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let A=i[e];return A===void 0?(A={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},i[e]=A):(A.id=d.id,A.object=d,A.geometry=f,A.material=p,A.materialVariant=a(d),A.groupOrder=y,A.renderOrder=d.renderOrder,A.z=g,A.group=m),e++,A}function l(d,f,p,y,g,m,A){A.reversedDepth===!0&&(g=-g);let E=o(d,f,p,y,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(d,f,p,y,g,m){let A=o(d,f,p,y,g,m);p.transmission>0?n.unshift(A):p.transparent===!0?s.unshift(A):t.unshift(A)}function h(d,f){t.length>1&&t.sort(d||n2),n.length>1&&n.sort(f||uf),s.length>1&&s.sort(f||uf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function i2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new df,i.set(n,[a])):s>=r.length?(a=new df,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function s2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new ke};break;case"SpotLight":t={position:new C,direction:new C,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function r2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a2=0;function o2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l2(i){let e=new s2,t=r2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new gt,a=new gt;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,g=0,m=0,A=0,E=0,v=0,R=0,x=0,_=0,Q=0,F=0;c.sort(o2);for(let H=0,K=c.length;H<K;H++){let N=c[H],$=N.color,te=N.intensity,oe=N.distance,ee=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===_s?ee=N.shadow.map.texture:ee=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=$.r*te,u+=$.g*te,d+=$.b*te;else if(N.isSunLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,pe=t.get(N);pe.shadowIntensity=X.intensity,pe.shadowBias=X.bias,pe.shadowNormalBias=X.normalBias,pe.shadowRadius=X.radius,pe.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=pe,n.sunShadowMap[p]=ee;let be=X.getViewportCount();for(let De=0;De<be;De++)n.sunShadowMatrix[y+De]=X.getMatrix(De),n.sunShadowCascade[y+De]=X._cascadeData[De];y+=be,p++}n.sun[f]=re,f++}else if(N.isDirectionalLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,pe=t.get(N);pe.shadowIntensity=X.intensity,pe.shadowBias=X.bias,pe.shadowNormalBias=X.normalBias,pe.shadowRadius=X.radius,pe.shadowMapSize=X.mapSize,n.directionalShadow[g]=pe,n.directionalShadowMap[g]=ee,n.directionalShadowMatrix[g]=N.shadow.matrix,R++}n.directional[g]=re,g++}else if(N.isSpotLight){let re=e.get(N);re.position.setFromMatrixPosition(N.matrixWorld),re.color.copy($).multiplyScalar(te),re.distance=oe,re.coneCos=Math.cos(N.angle),re.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),re.decay=N.decay,n.spot[A]=re;let X=N.shadow;if(N.map&&(n.spotLightMap[Q]=N.map,Q++,X.updateMatrices(N),N.castShadow&&F++),n.spotLightMatrix[A]=X.matrix,N.castShadow){let pe=t.get(N);pe.shadowIntensity=X.intensity,pe.shadowBias=X.bias,pe.shadowNormalBias=X.normalBias,pe.shadowRadius=X.radius,pe.shadowMapSize=X.mapSize,n.spotShadow[A]=pe,n.spotShadowMap[A]=ee,_++}A++}else if(N.isRectAreaLight){let re=e.get(N);re.color.copy($).multiplyScalar(te),re.halfWidth.set(N.width*.5,0,0),re.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=re,E++}else if(N.isPointLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),re.distance=N.distance,re.decay=N.decay,N.castShadow){let X=N.shadow,pe=t.get(N);pe.shadowIntensity=X.intensity,pe.shadowBias=X.bias,pe.shadowNormalBias=X.normalBias,pe.shadowRadius=X.radius,pe.shadowMapSize=X.mapSize,pe.shadowCameraNear=X.camera.near,pe.shadowCameraFar=X.camera.far,n.pointShadow[m]=pe,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=N.shadow.matrix,x++}n.point[m]=re,m++}else if(N.isHemisphereLight){let re=e.get(N);re.skyColor.copy(N.color).multiplyScalar(te),re.groundColor.copy(N.groundColor).multiplyScalar(te),n.hemi[v]=re,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==A||P.rectAreaLength!==E||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==Q)&&(n.sun.length=f,n.directional.length=g,n.spot.length=A,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+Q-F,n.spotLightMap.length=Q,n.numSpotLightShadowsWithMaps=F,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=A,P.rectAreaLength=E,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=Q,n.version=a2++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let A=0,E=c.length;A<E;A++){let v=c[A];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(v.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ff(i){let e=new l2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ff(i),e.set(s,[o])):r>=a.length?(o=new ff(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u2=`uniform sampler2D shadow_pass;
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
}`,d2=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],f2=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],pf=new gt,ka=new C,Lh=new C;function p2(i,e,t){let n=new ls,s=new he,r=new he,a=new It,o=new jo,l=new Ko,c={},h=t.maxTextureSize,u={[ms]:en,[en]:ms,[Ht]:Ht},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:h2,fragmentShader:u2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new dt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let m=this.type;this.render=function(x,_,Q){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===sd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),K=i.state;K.setBlending(zi),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let N=m!==this.type;N&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(te=>te.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,te=x.length;$<te;$++){let oe=x[$],ee=oe.shadow;if(ee===void 0){it("WebGLShadowMap:",oe,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let re=ee.getFrameExtents();s.multiply(re),r.copy(ee.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,ee.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,ee.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=X,ee.map===null||N===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===Tr){if(oe.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new Mn(s.x,s.y,{format:_s,type:Ln,minFilter:fn,magFilter:fn,generateMipmaps:!1}),ee.map.texture.name=oe.name+".shadowMap",ee.map.depthTexture=new Bi(s.x,s.y,Tn),ee.map.depthTexture.name=oe.name+".shadowMapDepth",ee.map.depthTexture.format=Qi,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=kt,ee.map.depthTexture.magFilter=kt}else oe.isPointLight?(ee.map=new Ha(s.x),ee.map.depthTexture=new ca(s.x,di)):(ee.map=new Mn(s.x,s.y),ee.map.depthTexture=new Bi(s.x,s.y,di)),ee.map.depthTexture.name=oe.name+".shadowMap",ee.map.depthTexture.format=Qi,this.type===Os?(ee.map.depthTexture.compareFunction=X?bh:Sh,ee.map.depthTexture.minFilter=fn,ee.map.depthTexture.magFilter=fn):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=kt,ee.map.depthTexture.magFilter=kt);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);let pe=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();oe.isPointLight!==!0&&ee.updateMatrices(oe,Q);let be=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:Q.layers;for(let De=0;De<pe;De++){let Ke=ee.getCamera(De);if(oe.isPointLight){let ue=ee.camera,Te=ee.matrix,Ne=oe.distance||ue.far;Ne!==ue.far&&(ue.far=Ne,ue.updateProjectionMatrix()),ka.setFromMatrixPosition(oe.matrixWorld),ue.position.copy(ka),Lh.copy(ue.position),Lh.add(d2[De]),ue.up.copy(f2[De]),ue.lookAt(Lh),ue.updateMatrixWorld(),Te.makeTranslation(-ka.x,-ka.y,-ka.z),pf.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(pf,ue.coordinateSystem,ue.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)i.setRenderTarget(ee.map,De),i.clear();else{De===0&&(i.setRenderTarget(ee.map),i.clear());let ue=ee.getViewport(De);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),K.viewport(a)}n=ee.getFrustum(De),v(_,Q,Ke,oe,be,this.type)}ee.isPointLightShadow!==!0&&this.type===Tr&&A(ee,Q),ee.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,P,H)};function A(x,_){let Q=e.update(y);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new Mn(s.x,s.y,{format:_s,type:Ln}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),d.uniforms.shadow_pass.value=x.map.depthTexture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(_,null,Q,d,y,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(_,null,Q,f,y,null)}function E(x,_,Q,F){let P=null,H=Q.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(H!==void 0)P=H;else if(P=Q.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let K=P.uuid,N=_.uuid,$=c[K];$===void 0&&($={},c[K]=$);let te=$[N];te===void 0&&(te=P.clone(),$[N]=te,_.addEventListener("dispose",R)),P=te}if(P.visible=_.visible,P.wireframe=_.wireframe,F===Tr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,Q.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let K=i.properties.get(P);K.light=Q}return P}function v(x,_,Q,F,P,H){if(x.visible===!1)return;if(x.layers.test(P)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&H===Tr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,x.matrixWorld);let $=e.update(x),te=x.material;if(Array.isArray(te)){let oe=$.groups;for(let ee=0,re=oe.length;ee<re;ee++){let X=oe[ee],pe=te[X.materialIndex];if(pe&&pe.visible){let be=E(x,pe,F,H);x.onBeforeShadow(i,x,_,Q,$,be,X),i.renderBufferDirect(Q,null,$,be,x,X),x.onAfterShadow(i,x,_,Q,$,be,X)}}}else if(te.visible){let oe=E(x,te,F,H);x.onBeforeShadow(i,x,_,Q,$,oe,null),i.renderBufferDirect(Q,null,$,oe,x,null),x.onAfterShadow(i,x,_,Q,$,oe,null)}}let N=x.children;for(let $=0,te=N.length;$<te;$++)v(N[$],_,Q,F,P,H)}function R(x){x.target.removeEventListener("dispose",R);for(let Q in c){let F=c[Q],P=x.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function m2(i,e){function t(){let S=!1,V=new It,Y=null,ne=new It(0,0,0,0);return{setMask:function(ae){Y!==ae&&!S&&(i.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){S=ae},setClear:function(ae,ye,Ie,le,Ve){Ve===!0&&(ae*=le,ye*=le,Ie*=le),V.set(ae,ye,Ie,le),ne.equals(V)===!1&&(i.clearColor(ae,ye,Ie,le),ne.copy(V))},reset:function(){S=!1,Y=null,ne.set(-1,0,0,0)}}}function n(){let S=!1,V=!1,Y=null,ne=null,ae=null;return{setReversed:function(ye){if(V!==ye){let Ie=e.get("EXT_clip_control");ye?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),V=ye;let le=ae;ae=null,this.setClear(le)}},getReversed:function(){return V},setTest:function(ye){ye?T(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(ye){Y!==ye&&!S&&(i.depthMask(ye),Y=ye)},setFunc:function(ye){if(V&&(ye=Nd[ye]),ne!==ye){switch(ye){case Do:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ye}},setLocked:function(ye){S=ye},setClear:function(ye){ae!==ye&&(ae=ye,V&&(ye=1-ye),i.clearDepth(ye))},reset:function(){S=!1,Y=null,ne=null,ae=null,V=!1}}}function s(){let S=!1,V=null,Y=null,ne=null,ae=null,ye=null,Ie=null,le=null,Ve=null;return{setTest:function(Pe){S||(Pe?T(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Pe){V!==Pe&&!S&&(i.stencilMask(Pe),V=Pe)},setFunc:function(Pe,Ee,rt){(Y!==Pe||ne!==Ee||ae!==rt)&&(i.stencilFunc(Pe,Ee,rt),Y=Pe,ne=Ee,ae=rt)},setOp:function(Pe,Ee,rt){(ye!==Pe||Ie!==Ee||le!==rt)&&(i.stencilOp(Pe,Ee,rt),ye=Pe,Ie=Ee,le=rt)},setLocked:function(Pe){S=Pe},setClear:function(Pe){Ve!==Pe&&(i.clearStencil(Pe),Ve=Pe)},reset:function(){S=!1,V=null,Y=null,ne=null,ae=null,ye=null,Ie=null,le=null,Ve=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,A=null,E=null,v=null,R=null,x=null,_=null,Q=new ke(0,0,0),F=0,P=!1,H=null,K=null,N=null,$=null,te=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,re=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(X)[1]),ee=re>=1):X.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ee=re>=2);let pe=null,be={},De=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),ue=new It().fromArray(De),Te=new It().fromArray(Ke);function Ne(S,V,Y,ne){let ae=new Uint8Array(4),ye=i.createTexture();i.bindTexture(S,ye),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Y;Ie++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(V+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ye}let Ze={};Ze[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),T(i.DEPTH_TEST),a.setFunc(cr),j(!1),de(ih),T(i.CULL_FACE),z(zi);function T(S){h[S]!==!0&&(i.enable(S),h[S]=!0)}function U(S){h[S]!==!1&&(i.disable(S),h[S]=!1)}function I(S,V){return S===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===V&&d[i.READ_FRAMEBUFFER]===V?!1:(i.bindFramebuffer(i.FRAMEBUFFER,V),d[i.DRAW_FRAMEBUFFER]=V,d[i.READ_FRAMEBUFFER]=V,!0):d[S]===V?!1:(i.bindFramebuffer(S,V),d[S]=V,!0)}function G(S){return S===i.FRAMEBUFFER&&(S=i.DRAW_FRAMEBUFFER),d[S]||null}function ge(S,V){let Y=p,ne=!1;if(S){Y=f.get(V),Y===void 0&&(Y=[],f.set(V,Y));let ae=S.textures;if(Y.length!==ae.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ie=ae.length;ye<Ie;ye++)Y[ye]=i.COLOR_ATTACHMENT0+ye;Y.length=ae.length,ne=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Y)}function _e(S){return y!==S?(i.useProgram(S),y=S,!0):!1}let L={[Vi]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};L[od]=i.MIN,L[ld]=i.MAX;let B={[cd]:i.ZERO,[Ra]:i.ONE,[hd]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(S,V,Y,ne,ae,ye,Ie,le,Ve,Pe){if(S===zi){g===!0&&(U(i.BLEND),g=!1);return}if(g===!1&&(T(i.BLEND),g=!0),S!==cl){if(S!==m||Pe!==P){if((A!==Vi||R!==Vi)&&(i.blendEquation(i.FUNC_ADD),A=Vi,R=Vi),Pe)switch(S){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",S);break}else switch(S){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",S);break}E=null,v=null,x=null,_=null,Q.set(0,0,0),F=0,m=S,P=Pe}return}ae=ae||V,ye=ye||Y,Ie=Ie||ne,(V!==A||ae!==R)&&(i.blendEquationSeparate(L[V],L[ae]),A=V,R=ae),(Y!==E||ne!==v||ye!==x||Ie!==_)&&(i.blendFuncSeparate(B[Y],B[ne],B[ye],B[Ie]),E=Y,v=ne,x=ye,_=Ie),(le.equals(Q)===!1||Ve!==F)&&(i.blendColor(le.r,le.g,le.b,Ve),Q.copy(le),F=Ve),m=S,P=!1}function J(S,V){S.side===Ht?U(i.CULL_FACE):T(i.CULL_FACE);let Y=S.side===en;V&&(Y=!Y),j(Y),S.blending===Er&&S.transparent===!1?z(zi):z(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),a.setFunc(S.depthFunc),a.setTest(S.depthTest),a.setMask(S.depthWrite),r.setMask(S.colorWrite);let ne=S.stencilWrite;o.setTest(ne),ne&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),W(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?T(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(S){H!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),H=S)}function de(S){S!==nd?(T(i.CULL_FACE),S!==K&&(S===ih?i.cullFace(i.BACK):S===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),K=S}function ve(S){S!==N&&(ee&&i.lineWidth(S),N=S)}function W(S,V,Y){S?(T(i.POLYGON_OFFSET_FILL),($!==V||te!==Y)&&($=V,te=Y,a.getReversed()&&(V=-V,Y=-Y),i.polygonOffset(V,Y))):U(i.POLYGON_OFFSET_FILL)}function k(S){S?T(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Se(S){S===void 0&&(S=i.TEXTURE0+oe-1),pe!==S&&(i.activeTexture(S),pe=S)}function O(S,V,Y){Y===void 0&&(pe===null?Y=i.TEXTURE0+oe-1:Y=pe);let ne=be[Y];ne===void 0&&(ne={type:void 0,texture:void 0},be[Y]=ne),(ne.type!==S||ne.texture!==V)&&(pe!==Y&&(i.activeTexture(Y),pe=Y),i.bindTexture(S,V||Ze[S]),ne.type=S,ne.texture=V)}function lt(){let S=be[pe];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(S){st("WebGLState:",S)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(S){st("WebGLState:",S)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(S){st("WebGLState:",S)}}function tt(){try{i.texSubImage3D(...arguments)}catch(S){st("WebGLState:",S)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(S){st("WebGLState:",S)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(S){st("WebGLState:",S)}}function w(){try{i.texStorage2D(...arguments)}catch(S){st("WebGLState:",S)}}function M(){try{i.texStorage3D(...arguments)}catch(S){st("WebGLState:",S)}}function Z(){try{i.texImage2D(...arguments)}catch(S){st("WebGLState:",S)}}function Qe(){try{i.texImage3D(...arguments)}catch(S){st("WebGLState:",S)}}function Me(S){return u[S]!==void 0?u[S]:i.getParameter(S)}function we(S,V){u[S]!==V&&(i.pixelStorei(S,V),u[S]=V)}function Ce(S){ue.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),ue.copy(S))}function me(S){Te.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),Te.copy(S))}function xe(S,V){let Y=c.get(V);Y===void 0&&(Y=new WeakMap,c.set(V,Y));let ne=Y.get(S);ne===void 0&&(ne=i.getUniformBlockIndex(V,S.name),i.uniformBlockBinding(V,ne,ne),Y.set(S,ne))}function Re(S,V,Y){let ae=c.get(V).get(S);l[ae]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,Y),l[ae]=Y)}function D(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},pe=null,be={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,A=null,E=null,v=null,R=null,x=null,_=null,Q=new ke(0,0,0),F=0,P=!1,H=null,K=null,N=null,$=null,te=null,ue.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:T,disable:U,bindFramebuffer:I,getBoundFramebuffer:G,drawBuffers:ge,useProgram:_e,setBlending:z,setMaterial:J,setFlipSided:j,setCullFace:de,setLineWidth:ve,setPolygonOffset:W,setScissorTest:k,activeTexture:Se,bindTexture:O,unbindTexture:lt,compressedTexImage2D:ot,compressedTexImage3D:ft,texImage2D:Z,texImage3D:Qe,pixelStorei:we,getParameter:Me,updateUBOMapping:xe,uniformBlockBinding:Re,texStorage2D:w,texStorage3D:M,texSubImage2D:Ae,texSubImage3D:tt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:nt,scissor:Ce,viewport:me,reset:D}}function g2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,M){return g?new OffscreenCanvas(w,M):sa("canvas")}function A(w,M,Z){let Qe=1,Me=nt(w);if((Me.width>Z||Me.height>Z)&&(Qe=Z/Math.max(Me.width,Me.height)),Qe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let we=Math.floor(Qe*Me.width),Ce=Math.floor(Qe*Me.height);d===void 0&&(d=m(we,Ce));let me=M?m(we,Ce):d;return me.width=we,me.height=Ce,me.getContext("2d").drawImage(w,0,0,we,Ce),it("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+we+"x"+Ce+")."),me}else return"data"in w&&it("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),w;return w}function E(w){return w.type===Tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function v(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,M,Z,Qe,Me,we=!1){if(w!==null){if(i[w]!==void 0)return i[w];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Ce;Qe&&(Ce=e.get("EXT_texture_norm16"),Ce||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=M;if(M===i.RED&&(Z===i.FLOAT&&(me=i.R32F),Z===i.HALF_FLOAT&&(me=i.R16F),Z===i.UNSIGNED_BYTE&&(me=i.R8),Z===i.UNSIGNED_SHORT&&Ce&&(me=Ce.R16_EXT),Z===i.SHORT&&Ce&&(me=Ce.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(me=i.R8UI),Z===i.UNSIGNED_SHORT&&(me=i.R16UI),Z===i.UNSIGNED_INT&&(me=i.R32UI),Z===i.BYTE&&(me=i.R8I),Z===i.SHORT&&(me=i.R16I),Z===i.INT&&(me=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(me=i.RG32F),Z===i.HALF_FLOAT&&(me=i.RG16F),Z===i.UNSIGNED_BYTE&&(me=i.RG8),Z===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RG16_EXT),Z===i.SHORT&&Ce&&(me=Ce.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(me=i.RG8UI),Z===i.UNSIGNED_SHORT&&(me=i.RG16UI),Z===i.UNSIGNED_INT&&(me=i.RG32UI),Z===i.BYTE&&(me=i.RG8I),Z===i.SHORT&&(me=i.RG16I),Z===i.INT&&(me=i.RG32I)),M===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(me=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(me=i.RGB16UI),Z===i.UNSIGNED_INT&&(me=i.RGB32UI),Z===i.BYTE&&(me=i.RGB8I),Z===i.SHORT&&(me=i.RGB16I),Z===i.INT&&(me=i.RGB32I)),M===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),Z===i.UNSIGNED_INT&&(me=i.RGBA32UI),Z===i.BYTE&&(me=i.RGBA8I),Z===i.SHORT&&(me=i.RGBA16I),Z===i.INT&&(me=i.RGBA32I)),M===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RGB16_EXT),Z===i.SHORT&&Ce&&(me=Ce.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),M===i.RGBA){let xe=we?ia:vt.getTransfer(Me);Z===i.FLOAT&&(me=i.RGBA32F),Z===i.HALF_FLOAT&&(me=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(me=xe===Tt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RGBA16_EXT),Z===i.SHORT&&Ce&&(me=Ce.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function _(w,M){let Z;return w?M===null||M===di||M===Vs?Z=i.DEPTH24_STENCIL8:M===Tn?Z=i.DEPTH32F_STENCIL8:M===wr&&(Z=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===di||M===Vs?Z=i.DEPTH_COMPONENT24:M===Tn?Z=i.DEPTH_COMPONENT32F:M===wr&&(Z=i.DEPTH_COMPONENT16),Z}function Q(w,M){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==kt&&w.minFilter!==fn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function F(w){let M=new WeakRef(w);n.get(w).__ref=M,p.add(M),y.register(w,M,M)}function P(w){let M=n.get(w).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function H(w){N(w.target)}function K(w){$(w.target)}function N(w){w.removeEventListener("dispose",H),P(w),oe(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function $(w){w.removeEventListener("dispose",K),P(w),re(w)}function te(){for(let w of p){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?$(M):N(M))}p.clear(),u.clear()}function oe(w){let M=n.get(w);if(M.__webglInit===void 0)return;let Z=w.source,Qe=f.get(Z);if(Qe){let Me=Qe[M.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&ee(w),Object.keys(Qe).length===0&&f.delete(Z)}n.remove(w)}function ee(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let Z=w.source,Qe=f.get(Z);delete Qe[M.__cacheKey],a.memory.textures--}function re(w){let M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=w.depthTexture;if(Z&&Z.renderTarget===w&&N(Z),w.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(M.__webglFramebuffer[Me]))for(let we=0;we<M.__webglFramebuffer[Me].length;we++)i.deleteFramebuffer(M.__webglFramebuffer[Me][we]);else i.deleteFramebuffer(M.__webglFramebuffer[Me]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Me])}else{if(Array.isArray(M.__webglFramebuffer))for(let Me=0;Me<M.__webglFramebuffer.length;Me++)i.deleteFramebuffer(M.__webglFramebuffer[Me]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Me=0;Me<M.__webglColorRenderbuffer.length;Me++)M.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Me]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Qe=w.textures;for(let Me=0,we=Qe.length;Me<we;Me++){let Ce=n.get(Qe[Me]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(Qe[Me])}n.remove(w)}let X=0;function pe(){X=0}function be(){return X}function De(w){X=w}function Ke(){let w=X;return w>=s.maxTextures&&it("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function ue(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function Te(w,M){let Z=n.get(w);if(w.isVideoTexture&&tt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&Z.__version!==w.version){let Qe=w.image;if(Qe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Qe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{z(Z,w,M);return}}else w.isExternalTexture&&(Z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function Ne(w,M){let Z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Z.__version!==w.version){z(Z,w,M);return}else w.isExternalTexture&&(Z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function Ze(w,M){let Z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Z.__version!==w.version){z(Z,w,M);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function T(w,M){let Z=n.get(w);if(w.version>0&&Z.__version!==w.version){J(Z,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let U={[rs]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},I={[kt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},G={[Ed]:i.NEVER,[Qh]:i.ALWAYS,[wd]:i.LESS,[Sh]:i.LEQUAL,[Cd]:i.EQUAL,[bh]:i.GEQUAL,[Rd]:i.GREATER,[Pd]:i.NOTEQUAL};function ge(w,M){let Z=M.magFilter,Qe=M.minFilter;if(M.type===Tn&&M.format!==Qi&&M.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((Z!==kt||Qe!==kt&&Qe!==ul)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=kt,Qe=Qe!==kt&&Qe!==fn&&M.mipmaps.length>0?ul:kt),i.texParameteri(w,i.TEXTURE_WRAP_S,U[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,U[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,U[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,I[Z]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,I[Qe]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,G[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kt||M.minFilter!==mh&&M.minFilter!==zs||M.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(w,M){let Z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",H),F(M));let Qe=M.source,Me=f.get(Qe);Me===void 0&&(Me={},f.set(Qe,Me));let we=ue(M);if(we!==w.__cacheKey){Me[we]===void 0&&(Me[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),Me[we].usedTimes++;let Ce=Me[w.__cacheKey];Ce!==void 0&&(Me[w.__cacheKey].usedTimes--,Ce.usedTimes===0&&ee(M)),w.__cacheKey=we,w.__webglTexture=Me[we].texture}return Z}function L(w,M,Z){return Math.floor(Math.floor(w/Z)/M)}function B(w,M,Z,Qe){let we=w.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Z,Qe,M.data);else{we.sort((D,S)=>D.start-S.start);let Ce=0;for(let D=1;D<we.length;D++){let S=we[Ce],V=we[D],Y=S.start+S.count,ne=L(V.start,M.width,4),ae=L(S.start,M.width,4);V.start<=Y+1&&ne===ae&&L(V.start+V.count-1,M.width,4)===ne?S.count=Math.max(S.count,V.start+V.count-S.start):(++Ce,we[Ce]=V)}we.length=Ce+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let D=0,S=we.length;D<S;D++){let V=we[D],Y=Math.floor(V.start/4),ne=Math.ceil(V.count/4),ae=Y%M.width,ye=Math.floor(Y/M.width),Ie=ne,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,ae,ye,Ie,le,Z,Qe,M.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function z(w,M,Z){let Qe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Qe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Qe=i.TEXTURE_3D);let Me=_e(w,M),we=M.source;t.bindTexture(Qe,w.__webglTexture,i.TEXTURE0+Z);let Ce=n.get(we);if(we.version!==Ce.__version||Me===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let le=vt.getPrimaries(vt.workingColorSpace),Ve=M.colorSpace===Gi?null:vt.getPrimaries(M.colorSpace),Pe=M.colorSpace===Gi||le===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let xe=A(M.image,!1,s.maxTextureSize);xe=Ge(M,xe);let Re=r.convert(M.format,M.colorSpace),D=r.convert(M.type),S=x(M.internalFormat,Re,D,M.normalized,M.colorSpace,M.isVideoTexture);ge(Qe,M);let V,Y=M.mipmaps,ne=M.isVideoTexture!==!0,ae=Ce.__version===void 0||Me===!0,ye=we.dataReady,Ie=Q(M,xe);if(M.isDepthTexture)S=_(M.format===Ti,M.type),ae&&(ne?t.texStorage2D(i.TEXTURE_2D,1,S,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,S,xe.width,xe.height,0,Re,D,null));else if(M.isDataTexture)if(Y.length>0){ne&&ae&&t.texStorage2D(i.TEXTURE_2D,Ie,S,Y[0].width,Y[0].height);for(let le=0,Ve=Y.length;le<Ve;le++)V=Y[le],ne?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,V.width,V.height,Re,D,V.data):t.texImage2D(i.TEXTURE_2D,le,S,V.width,V.height,0,Re,D,V.data);M.generateMipmaps=!1}else ne?(ae&&t.texStorage2D(i.TEXTURE_2D,Ie,S,xe.width,xe.height),ye&&B(M,xe,Re,D)):t.texImage2D(i.TEXTURE_2D,0,S,xe.width,xe.height,0,Re,D,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,S,Y[0].width,Y[0].height,xe.depth);for(let le=0,Ve=Y.length;le<Ve;le++)if(V=Y[le],M.format!==fi)if(Re!==null)if(ne){if(ye)if(M.layerUpdates.size>0){let Pe=Dh(V.width,V.height,M.format,M.type);for(let Ee of M.layerUpdates){let rt=V.data.subarray(Ee*Pe/V.data.BYTES_PER_ELEMENT,(Ee+1)*Pe/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ee,V.width,V.height,1,Re,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,V.width,V.height,xe.depth,Re,V.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,S,V.width,V.height,xe.depth,0,V.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,V.width,V.height,xe.depth,Re,D,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,S,V.width,V.height,xe.depth,0,Re,D,V.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ne&&ae&&t.texStorage2D(i.TEXTURE_2D,Ie,S,Y[0].width,Y[0].height);for(let le=0,Ve=Y.length;le<Ve;le++)V=Y[le],M.format!==fi?Re!==null?ne?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,V.width,V.height,Re,V.data):t.compressedTexImage2D(i.TEXTURE_2D,le,S,V.width,V.height,0,V.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,V.width,V.height,Re,D,V.data):t.texImage2D(i.TEXTURE_2D,le,S,V.width,V.height,0,Re,D,V.data)}else if(M.isDataArrayTexture)if(ne){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,S,xe.width,xe.height,xe.depth),ye)if(M.layerUpdates.size>0){let le=Dh(xe.width,xe.height,M.format,M.type);for(let Ve of M.layerUpdates){let Pe=xe.data.subarray(Ve*le/xe.data.BYTES_PER_ELEMENT,(Ve+1)*le/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,xe.width,xe.height,1,Re,D,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,D,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,S,xe.width,xe.height,xe.depth,0,Re,D,xe.data);else if(M.isData3DTexture)ne?(ae&&t.texStorage3D(i.TEXTURE_3D,Ie,S,xe.width,xe.height,xe.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,D,xe.data)):t.texImage3D(i.TEXTURE_3D,0,S,xe.width,xe.height,xe.depth,0,Re,D,xe.data);else if(M.isFramebufferTexture){if(ae)if(ne)t.texStorage2D(i.TEXTURE_2D,Ie,S,xe.width,xe.height);else{let le=xe.width,Ve=xe.height;for(let Pe=0;Pe<Ie;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,S,le,Ve,0,Re,D,null),le>>=1,Ve>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==le){le.appendChild(xe),u.add(M),le.onpaint=rt=>{let Dt=rt.changedElements;for(let hn of u)Dt.includes(hn.image)&&(hn.needsUpdate=!0)},le.requestPaint();return}let Ve;try{Ve=le.getElementImageDefaultSize(xe)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;le.requestPaint();return}let Pe=Math.ceil(Ve.width),Ee=Math.ceil(Ve.height);if(Pe===0||Ee===0)return;(ae||w.__width!==Pe||w.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Pe,w.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:Pe,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Y.length>0){if(ne&&ae){let le=nt(Y[0]);t.texStorage2D(i.TEXTURE_2D,Ie,S,le.width,le.height)}for(let le=0,Ve=Y.length;le<Ve;le++)V=Y[le],ne?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Re,D,V):t.texImage2D(i.TEXTURE_2D,le,S,Re,D,V);M.generateMipmaps=!1}else if(ne){if(ae){let le=nt(xe);t.texStorage2D(i.TEXTURE_2D,Ie,S,le.width,le.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,D,xe)}else t.texImage2D(i.TEXTURE_2D,0,S,Re,D,xe);E(M)&&M.mipmapsAutoUpdate===!0&&v(Qe),Ce.__version=we.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function J(w,M,Z){if(M.image.length!==6)return;let Qe=_e(w,M),Me=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+Z);let we=n.get(Me);if(Me.version!==we.__version||Qe===!0){t.activeTexture(i.TEXTURE0+Z);let Ce=vt.getPrimaries(vt.workingColorSpace),me=M.colorSpace===Gi?null:vt.getPrimaries(M.colorSpace),xe=M.colorSpace===Gi||Ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,S=[];for(let Ee=0;Ee<6;Ee++)!Re&&!D?S[Ee]=A(M.image[Ee],!0,s.maxCubemapSize):S[Ee]=D?M.image[Ee].image:M.image[Ee],S[Ee]=Ge(M,S[Ee]);let V=S[0],Y=r.convert(M.format,M.colorSpace),ne=r.convert(M.type),ae=x(M.internalFormat,Y,ne,M.normalized,M.colorSpace),ye=M.isVideoTexture!==!0,Ie=we.__version===void 0||Qe===!0,le=Me.dataReady,Ve=Q(M,V);ge(i.TEXTURE_CUBE_MAP,M);let Pe;if(M.isDepthTexture){if(ae=_(M.format===Ti,M.type),Ie)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ae,V.width,V.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ae,V.width,V.height,0,Y,ne,null)}else if(Re){ye&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,ae,V.width,V.height);for(let Ee=0;Ee<6;Ee++){Pe=S[Ee].mipmaps;for(let rt=0;rt<Pe.length;rt++){let Dt=Pe[rt];M.format!==fi?Y!==null?ye?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,Dt.width,Dt.height,Y,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,ae,Dt.width,Dt.height,0,Dt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,Dt.width,Dt.height,Y,ne,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,ae,Dt.width,Dt.height,0,Y,ne,Dt.data)}}}else{if(Pe=M.mipmaps,ye&&Ie){Pe.length>0&&Ve++;let Ee=nt(S[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,ae,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(D){ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,S[Ee].width,S[Ee].height,Y,ne,S[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ae,S[Ee].width,S[Ee].height,0,Y,ne,S[Ee].data);for(let rt=0;rt<Pe.length;rt++){let hn=Pe[rt].image[Ee].image;ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,hn.width,hn.height,Y,ne,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,ae,hn.width,hn.height,0,Y,ne,hn.data)}}else{ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Y,ne,S[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ae,Y,ne,S[Ee]);for(let rt=0;rt<Pe.length;rt++){let Dt=Pe[rt];ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,Y,ne,Dt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,ae,Y,ne,Dt.image[Ee])}}}E(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),we.__version=Me.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function j(w,M,Z,Qe,Me,we){let Ce=r.convert(Z.format,Z.colorSpace),me=r.convert(Z.type),xe=x(Z.internalFormat,Ce,me,Z.normalized,Z.colorSpace),Re=n.get(M),D=n.get(Z);if(D.__renderTarget=M,!Re.__hasExternalTextures){let S=Math.max(1,M.width>>we),V=Math.max(1,M.height>>we);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,we,xe,S,V,M.depth,0,Ce,me,null):t.texImage2D(Me,we,xe,S,V,0,Ce,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ae(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qe,Me,D.__webglTexture,0,ft(M)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Qe,Me,D.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(w,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let Qe=M.depthTexture,Me=Qe&&Qe.isDepthTexture?Qe.type:null,we=_(M.stencilBuffer,Me),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(M),we,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(M),we,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,we,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,w)}else{let Qe=M.textures;for(let Me=0;Me<Qe.length;Me++){let we=Qe[Me],Ce=r.convert(we.format,we.colorSpace),me=r.convert(we.type),xe=x(we.internalFormat,Ce,me,we.normalized,we.colorSpace);Ae(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(M),xe,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(M),xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(w,M,Z){let Qe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Me=n.get(M.depthTexture);Me.__renderTarget=M;let we=Qe?M.depthTexture.image[0]:M.depthTexture.image;(!Me.__webglTexture||we.width!==M.width||we.height!==M.height)&&(we.width=M.width,we.height=M.height,M.depthTexture.needsUpdate=!0),Qe?T(M.depthTexture,0):Te(M.depthTexture,0);let Ce=Me.__webglTexture,me=ft(M),xe=Qe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Re=M.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qi)Ae(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,Ce,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,Ce,0);else if(M.depthTexture.format===Ti)Ae(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,Ce,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(w){let M=n.get(w),Z=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let Qe=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Qe){let Me=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Qe.removeEventListener("dispose",Me)};Qe.addEventListener("dispose",Me),M.__depthDisposeCallback=Me}M.__boundDepthTexture=Qe}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let Qe=0;Qe<6;Qe++)ve(M.__webglFramebuffer[Qe],w,Qe);else w.texture.mipmaps.length>0?ve(M.__webglFramebuffer[0],w,0):ve(M.__webglFramebuffer,w,0);else if(Z){M.__webglDepthbuffer=[];for(let Qe=0;Qe<6;Qe++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Qe]),M.__webglDepthbuffer[Qe]===void 0)M.__webglDepthbuffer[Qe]=i.createRenderbuffer(),de(M.__webglDepthbuffer[Qe],w,!1);else{let Me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[Qe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,we)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),de(M.__webglDepthbuffer,w,!1);else{let Me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(w,M,Z){let Qe=n.get(w);M!==void 0&&j(Qe.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&W(w)}function Se(w){let M=w.texture,Z=n.get(w),Qe=n.get(M);w.addEventListener("dispose",K),F(w);let Me=w.textures,we=w.isWebGLCubeRenderTarget===!0,Ce=Me.length>1;if(Ce||(Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture()),Qe.__version=M.version,a.memory.textures++),we){Z.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps.length>0){Z.__webglFramebuffer[me]=[];for(let xe=0;xe<M.mipmaps.length;xe++)Z.__webglFramebuffer[me][xe]=i.createFramebuffer()}else Z.__webglFramebuffer[me]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)Z.__webglFramebuffer[me]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let me=0,xe=Me.length;me<xe;me++){let Re=n.get(Me[me]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Ae(w)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let me=0;me<Me.length;me++){let xe=Me[me];Z.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[me]);let Re=r.convert(xe.format,xe.colorSpace),D=r.convert(xe.type),S=x(xe.internalFormat,Re,D,xe.normalized,xe.colorSpace,w.isXRRenderTarget===!0),V=ft(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,S,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,Z.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),de(Z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,Qe.__webglTexture),ge(i.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)j(Z.__webglFramebuffer[me][xe],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else j(Z.__webglFramebuffer[me],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);E(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let me=0,xe=Me.length;me<xe;me++){let Re=Me[me],D=n.get(Re),S=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(S=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(S,D.__webglTexture),ge(S,Re),j(Z.__webglFramebuffer,w,Re,i.COLOR_ATTACHMENT0+me,S,0),E(Re)&&v(S)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Qe.__webglTexture),ge(me,M),M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)j(Z.__webglFramebuffer[xe],w,M,i.COLOR_ATTACHMENT0,me,xe);else j(Z.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,me,0);E(M)?v(me):M.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&W(w)}function O(w){let M=w.textures;for(let Z=0,Qe=M.length;Z<Qe;Z++){let Me=M[Z];if(E(Me)&&Me.mipmapsAutoUpdate===!0){let we=R(w),Ce=n.get(Me).__webglTexture;t.bindTexture(we,Ce),v(we),t.unbindTexture()}}}let lt=[];function ot(w){if(w.samples>0){if(Ae(w)===!1){let M=w.textures,Z=w.width,Qe=w.height,Me=i.COLOR_BUFFER_BIT,we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(w),me=M.length>1;if(me)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let D=n.get(M[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,Z,Qe,0,0,Z,Qe,Me,i.NEAREST),l===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+Re),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&lt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let D=n.get(M[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ft(w){return Math.min(s.maxSamples,w.samples)}function Ae(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tt(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Ge(w,M){let Z=w.colorSpace,Qe=w.format,Me=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Z!==na&&Z!==Gi&&(vt.getTransfer(Z)===Tt?(Qe!==fi||Me!==Fn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",Z)),M}function nt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=pe,this.getTextureUnits=be,this.setTextureUnits=De,this.setTexture2D=Te,this.setTexture2DArray=Ne,this.setTexture3D=Ze,this.setTextureCube=T,this.rebindTextures=k,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ae,this.dispose=te}function _2(i,e){function t(n,s=Gi){let r,a=vt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===_h)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===fi)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Fa||n===La||n===Na||n===Ua)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Ql||n===Al||n===Tl||n===El||n===Ba||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Ql)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Rl||n===Pl||n===Il||n===Dl||n===Fl||n===Ll||n===Nl||n===Ul||n===Bl||n===Ol||n===zl||n===Vl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Hl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Oa||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var x2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:x2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Gh,m={},A=t.getContextAttributes(),E=null,v=null,R=[],x=[],_=new he,Q=null,F=null,P=new un;P.viewport=new It;let H=new un;H.viewport=new It;let K=[P,H],N=new ll,$=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Te=R[ue];return Te===void 0&&(Te=new mr,R[ue]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ue){let Te=R[ue];return Te===void 0&&(Te=new mr,R[ue]=Te),Te.getGripSpace()},this.getHand=function(ue){let Te=R[ue];return Te===void 0&&(Te=new mr,R[ue]=Te),Te.getHandSpace()};function oe(ue){let Te=x.indexOf(ue.inputSource);if(Te===-1)return;let Ne=R[Te];Ne!==void 0&&(Ne.update(ue.inputSource,ue.frame,c||a),Ne.dispatchEvent({type:ue.type,data:ue.inputSource}))}function ee(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",re);for(let ue=0;ue<R.length;ue++){let Te=x[ue];Te!==null&&(x[ue]=null,R[ue].disconnect(Te))}$=null,te=null,g.reset();for(let ue in m)delete m[ue];if(e.setRenderTarget(E),f=null,d=null,u=null,s=null,v=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(Q),e.setSize(_.width,_.height,!1),F!==null){let ue=F.camera;ue.fov=F.fov,ue.zoom=F.zoom,ue.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){o=ue,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",re),A.xrCompatible!==!0&&await t.makeXRCompatible(),Q=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ze=null,T=null;A.depth&&(T=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=A.stencil?Ti:Qi,Ze=A.stencil?Vs:di);let U={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(U),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Mn(d.textureWidth,d.textureHeight,{format:fi,type:Fn,depthTexture:new Bi(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Mn(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(ue){for(let Te=0;Te<ue.removed.length;Te++){let Ne=ue.removed[Te],Ze=x.indexOf(Ne);Ze>=0&&(x[Ze]=null,R[Ze].disconnect(Ne))}for(let Te=0;Te<ue.added.length;Te++){let Ne=ue.added[Te],Ze=x.indexOf(Ne);if(Ze===-1){for(let U=0;U<R.length;U++)if(U>=x.length){x.push(Ne),Ze=U;break}else if(x[U]===null){x[U]=Ne,Ze=U;break}if(Ze===-1)break}let T=R[Ze];T&&T.connect(Ne)}}function X(ue,Te){Te===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Te.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let Te=ue.near,Ne=ue.far;g.texture!==null&&(g.depthNear>0&&(Te=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),N.near=H.near=P.near=Te,N.far=H.far=P.far=Ne,($!==N.near||te!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),$=N.near,te=N.far),N.layers.mask=ue.layers.mask|6,P.layers.mask=N.layers.mask&-5,H.layers.mask=N.layers.mask&-3;let Ze=ue.parent,T=N.cameras;X(N,Ze);for(let U=0;U<T.length;U++)X(T[U],Ze);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&ue.isPerspectiveCamera&&(F={camera:ue,fov:ue.fov,zoom:ue.zoom}),pe(ue,N,Ze)};function pe(ue,Te,Ne){Ne===null?ue.matrix.copy(Te.matrixWorld):(ue.matrix.copy(Ne.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Te.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Te.projectionMatrix),ue.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Rs*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ue){l=ue,d!==null&&(d.fixedFoveation=ue),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(ue){return m[ue]};let be=null;function De(ue,Te){if(h=Te.getViewerPose(c||a),p=Te,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ze=!1;Ne.length!==N.cameras.length&&(N.cameras.length=0,Ze=!0);for(let G=0;G<Ne.length;G++){let ge=Ne[G],_e=null;if(f!==null)_e=f.getViewport(ge);else{let B=u.getViewSubImage(d,ge);_e=B.viewport,G===0&&(e.setRenderTargetTextures(v,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(v))}let L=K[G];L===void 0&&(L=new un,L.layers.enable(G),L.viewport=new It,K[G]=L),L.matrix.fromArray(ge.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(ge.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(_e.x,_e.y,_e.width,_e.height),G===0&&(N.matrix.copy(L.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ze===!0&&N.cameras.push(L)}let T=s.enabledFeatures;if(T&&T.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let G=u.getDepthInformation(Ne[0]);G&&G.isValid&&G.texture&&g.init(G,s.renderState)}if(T&&T.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<Ne.length;G++){let ge=Ne[G].camera;if(ge){let _e=m[ge];_e||(_e=new ha,m[ge]=_e);let L=u.getCameraImage(ge);_e.sourceTexture=L}}}}for(let Ne=0;Ne<R.length;Ne++){let Ze=x[Ne],T=R[Ne];Ze!==null&&T!==void 0&&T.update(Ze,Te,c||a)}be&&be(ue,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),p=null}let Ke=new mf;Ke.setAnimationLoop(De),this.setAnimationLoop=function(ue){be=ue},this.dispose=function(){}}},v2=new gt,Af=new $e;Af.set(-1,0,0,0,1,0,0,0,1);function M2(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Rh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,A,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===en&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===en&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let A=e.get(m),E=A.envMap,v=A.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Af),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,A,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,A){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let A=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S2(i,e,t,n){let s={},r={};function a(A,E){let v=E.program;n.uniformBlockBinding(A,v,s[A.id])}function o(A,E){let v=s[A.id];v===void 0&&(p(A),v=l(A),s[A.id]=v,A.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(A,R);let x=e.render.frame;r[A.id]!==x&&(c(A),r[A.id]=x)}function l(A){let E=i.createBuffer(),v=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(A){let E=s[A.id],v=A.uniforms,R=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,_=v.length;x<_;x++){let Q=v[x];if(Array.isArray(Q))for(let F=0,P=Q.length;F<P;F++)h(Q[F],x,F,R);else h(Q,x,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,E,v,R){if(d(A,E,v,R)===!0){let x=A.__offset,_=A.value;if(Array.isArray(_)){let Q=0;for(let F=0;F<_.length;F++){let P=_[F],H=y(P,!0);u(P,A.__data,Q),Q+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,A.__data)}}function u(A,E,v){typeof A=="number"||typeof A=="boolean"?E[v]=A:A.isMatrix3?(E[v]=A.elements[0],E[v+1]=A.elements[1],E[v+2]=A.elements[2],E[v+3]=0,E[v+4]=A.elements[3],E[v+5]=A.elements[4],E[v+6]=A.elements[5],E[v+7]=0,E[v+8]=A.elements[6],E[v+9]=A.elements[7],E[v+10]=A.elements[8],E[v+11]=0):ArrayBuffer.isView(A)?E.set(A.subarray(0,E.length-v),v):A.toArray(E,v)}function d(A,E,v,R){let x=A.value,_=E+"_"+v;if(Array.isArray(x)){R[_]===void 0&&(R[_]=[]);let Q=R[_],F=!1;for(let P=0;P<x.length;P++)f(x[P],Q,P)===!0&&(F=!0);return F}return f(x,R,_)}function f(A,E,v){if(E[v]===void 0)return typeof A=="number"||typeof A=="boolean"?E[v]=A:ArrayBuffer.isView(A)?E[v]=A.slice():E[v]=A.clone(),!0;{let R=E[v];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return E[v]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(R.equals(A)===!1)return R.copy(A),!0}}return!1}function p(A){let E=A.uniforms,v=0,R=16;for(let _=0,Q=E.length;_<Q;_++){let F=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,H=F.length;P<H;P++){let K=F[P],N=Array.isArray(K.value)?K.value:[K.value],$=Array.isArray(E[_])||Array.isArray(K.value),te=v;for(let ee=0,re=N.length;ee<re;ee++){let X=N[ee],pe=y(X,$),be=v%R,De=be%pe.boundary,Ke=be+De;v+=De,Ke!==0&&R-Ke<pe.storage&&(v+=R-Ke),ee===0&&(te=v),v+=pe.storage}let oe=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new oe((v-te)/Float32Array.BYTES_PER_ELEMENT),K.__offset=te}}let x=v%R;return x>0&&(v+=R-x),A.__size=v,A.__cache={},this}function y(A,E){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=16,v.storage=48):A.isMatrix4?(v.boundary=16,v.storage=64):A.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(v.boundary=16,v.storage=A.byteLength):it("WebGLRenderer: Unsupported uniform value type.",A),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(A){let E=A.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:m}}var b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Q2(){return Ei===null&&(Ei=new oa(b2,16,16,_s,Ln),Ei.name="DFG_LUT",Ei.minFilter=fn,Ei.magFilter=fn,Ei.wrapS=Yn,Ei.wrapT=Yn,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var $l=class{constructor(e={}){let{canvas:t=Dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([xl,_l,gl]),m=new Set([Fn,di,wr,Vs,fl,pl]),A=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,x=null,_=[],Q=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,K=null,N=null,$=null,te=null;this._outputColorSpace=Kt;let oe=0,ee=0,re=null,X=-1,pe=null,be=new It,De=new It,Ke=null,ue=new ke(0),Te=0,Ne=t.width,Ze=t.height,T=1,U=null,I=null,G=new It(0,0,Ne,Ze),ge=new It(0,0,Ne,Ze),_e=!1,L=new ls,B=new Ho,z=!1,J=!1,j=new gt,de=new C,ve=new It,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function Se(){return re===null?T:1}let O=n;function lt(b,q){return t.getContext(b,q)}let ot,ft,Ae,tt,Ge,nt,w,M,Z,Qe,Me,we,Ce,me,xe,Re,D,S,V,Y,ne,ae,ye;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),O===null){let q="webgl2";if(O=lt(q,b),O===null)throw lt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(b){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),st("WebGLRenderer: "+b.message),b}function Ie(){ot=new L4(O),ot.init(),ne=new _2(O,ot),ft=new Q4(O,ot,e,ne),Ae=new m2(O,ot),ft.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),N=O.createFramebuffer(),$=O.createFramebuffer(),te=O.createFramebuffer(),tt=new B4(O),Ge=new t2,nt=new g2(O,ot,Ae,Ge,ft,ne,tt),w=new F4(P),M=new U0(O),ae=new S4(O,M),Z=new N4(O,M,tt,ae),Qe=new z4(O,Z,M,ae,tt),S=new O4(O,ft,nt),xe=new A4(Ge),Me=new e2(P,w,ot,ft,ae,xe),we=new M2(P,Ge),Ce=new i2,me=new c2(ot),D=new M4(P,w,Ae,Qe,p,l),Re=new p2(P,Qe,ft),ye=new S2(O,tt,ft,Ae),V=new b4(O,ot,tt),Y=new U4(O,ot,tt),tt.programs=Me.programs,P.capabilities=ft,P.extensions=ot,P.properties=Ge,P.renderLists=Ce,P.shadowMap=Re,P.state=Ae,P.info=tt}y!==Fn&&(F=new k4(y,t.width,t.height,o,s,r));let le=new Hh(P,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(b){b===void 0||b===T||(T=b,this.setSize(Ne,Ze,!1))},this.getSize=function(b){return b.set(Ne,Ze)},this.setSize=function(b,q,ce=!0){if(le.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,Ze=q,t.width=Math.floor(b*T),t.height=Math.floor(q*T),ce===!0&&(t.style.width=b+"px",t.style.height=q+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(Ne*T,Ze*T).floor()},this.setDrawingBufferSize=function(b,q,ce){Ne=b,Ze=q,T=ce,t.width=Math.floor(b*ce),t.height=Math.floor(q*ce),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,b,q)},this.setEffects=function(b){if(y===Fn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let q=0;q<b.length;q++)if(b[q].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(be)},this.getViewport=function(b){return b.copy(G)},this.setViewport=function(b,q,ce,ie){b.isVector4?G.set(b.x,b.y,b.z,b.w):G.set(b,q,ce,ie),Ae.viewport(be.copy(G).multiplyScalar(Se()).round())},this.getScissor=function(b){return b.copy(ge)},this.setScissor=function(b,q,ce,ie){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,q,ce,ie),Ae.scissor(De.copy(ge).multiplyScalar(Se()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(b){Ae.setScissorTest(_e=b)},this.setOpaqueSort=function(b){U=b},this.setTransparentSort=function(b){I=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,q=!0,ce=!0){let ie=0;if(b){let se=!1;if(re!==null){let Fe=re.texture.format;se=g.has(Fe)}if(se){let Fe=re.texture.type,We=m.has(Fe),Le=D.getClearColor(),Oe=D.getClearAlpha(),et=Le.r,at=Le.g,yt=Le.b;We?(A[0]=et,A[1]=at,A[2]=yt,A[3]=Oe,O.clearBufferuiv(O.COLOR,0,A)):(E[0]=et,E[1]=at,E[2]=yt,E[3]=Oe,O.clearBufferiv(O.COLOR,0,E))}else ie|=O.COLOR_BUFFER_BIT}q&&(ie|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ie|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&O.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),K=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),F!==null&&F.dispose(),D.dispose(),Ce.dispose(),me.dispose(),nt.dispose(),Ge.dispose(),w.dispose(),Qe.dispose(),Z.dispose(),ae.dispose(),ye.dispose(),Me.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ki),le.removeEventListener("sessionend",Jt),Et.stop()};function Ve(b){b.preventDefault(),Th("WebGLRenderer: Context Lost."),H=!0}function Pe(){Th("WebGLRenderer: Context Restored."),H=!1;let b=tt.autoReset,q=Re.enabled,ce=Re.autoUpdate,ie=Re.needsUpdate,se=Re.type;Ie(),tt.autoReset=b,Re.enabled=q,Re.autoUpdate=ce,Re.needsUpdate=ie,Re.type=se}function Ee(b){st("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function rt(b){let q=b.target;q.removeEventListener("dispose",rt),Dt(q)}function Dt(b){hn(b),Ge.remove(b)}function hn(b){let q=Ge.get(b).programs;q!==void 0&&(q.forEach(function(ce){Me.releaseProgram(ce)}),(b.isShaderMaterial||b.isNodeMaterial)&&Me.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,ce,ie,se,Fe){q===null&&(q=W);let We=se.isMesh&&se.matrixWorld.determinantAffine()<0,Le=sp(b,q,ce,ie,se);Ae.setMaterial(ie,We);let Oe=ce.index,et=1;if(ie.wireframe===!0){if(Oe=Z.getWireframeAttribute(ce),Oe===void 0)return;et=2}let at=ce.drawRange,yt=ce.attributes.position,Ye=at.start*et,mt=(at.start+at.count)*et;Fe!==null&&(Ye=Math.max(Ye,Fe.start*et),mt=Math.min(mt,(Fe.start+Fe.count)*et)),Oe!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,Oe.count)):yt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,yt.count));let Xt=mt-Ye;if(Xt<0||Xt===1/0)return;ae.setup(se,ie,Le,ce,Oe);let Ft,Pt=V;if(Oe!==null&&(Ft=M.get(Oe),Pt=Y,Pt.setIndex(Ft)),se.isMesh)ie.wireframe===!0?(Ae.setLineWidth(ie.wireframeLinewidth*Se()),Pt.setMode(O.LINES)):Pt.setMode(O.TRIANGLES);else if(se.isLine){let _n=ie.linewidth;_n===void 0&&(_n=1),Ae.setLineWidth(_n*Se()),se.isLineSegments?Pt.setMode(O.LINES):se.isLineLoop?Pt.setMode(O.LINE_LOOP):Pt.setMode(O.LINE_STRIP)}else se.isPoints?Pt.setMode(O.POINTS):se.isSprite&&Pt.setMode(O.TRIANGLES);if(se.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Pt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let _n=se._multiDrawStarts,Xe=se._multiDrawCounts,bn=se._multiDrawCount,Qt=Oe?M.get(Oe).bytesPerElement:1,bs=Ge.get(ie).currentProgram.getUniforms();for(let xn=0;xn<bn;xn++)bs.setValue(O,"_gl_DrawID",xn),Pt.render(_n[xn]/Qt,Xe[xn])}else if(se.isInstancedMesh)Pt.renderInstances(Ye,Xt,se.count);else if(ce.isInstancedBufferGeometry){let _n=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Xe=Math.min(ce.instanceCount,_n);Pt.renderInstances(Ye,Xt,Xe)}else Pt.render(Ye,Xt)};function Ms(b,q,ce,ie){K!==null&&b.isNodeMaterial&&K.setObject(ie,b),z===!0&&xe.setState(b,ce,!1),b.transparent===!0&&b.side===Ht&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,$i(b,q,ie),b.side=ms,b.needsUpdate=!0,$i(b,q,ie),b.side=Ht):$i(b,q,ie)}this.compile=function(b,q,ce=null){ce===null&&(ce=b),K!==null&&K.renderStart(b,q,ce),x=me.get(ce),x.init(q),Q.push(x),ce.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(x.pushLight(se),se.castShadow&&x.pushShadow(se))}),b!==ce&&b.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(x.pushLight(se),se.castShadow&&x.pushShadow(se))}),x.setupLights(),K!==null&&K.updateLights(x.state.lightsArray),J=this.localClippingEnabled,z=xe.init(this.clippingPlanes,J),z===!0&&xe.setGlobalState(this.clippingPlanes,q),K!==null&&Re.render(x.state.shadowsArray,ce,q);let ie=new Set;return b.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Fe=se.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let Le=Fe[We];Ms(Le,ce,q,se),ie.add(Le)}else Ms(Fe,ce,q,se),ie.add(Fe)}),x=Q.pop(),K!==null&&K.renderEnd(),ie},this.compileAsync=function(b,q,ce=null){let ie=this.compile(b,q,ce);return new Promise(se=>{function Fe(){if(ie.forEach(function(We){let Oe=Ge.get(We).currentProgram;(Oe===void 0||Oe.isReady())&&ie.delete(We)}),ie.size===0){se(b);return}setTimeout(Fe,10)}ot.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Bn=null;function Hs(b){Bn&&Bn(b)}function Ki(){Et.stop()}function Jt(){Et.start()}let Et=new mf;Et.setAnimationLoop(Hs),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(b){Bn=b,le.setAnimationLoop(b),b===null?Et.stop():Et.start()},le.addEventListener("sessionstart",Ki),le.addEventListener("sessionend",Jt),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;K!==null&&K.renderStart(b,q);let ce=le.enabled===!0&&le.isPresenting===!0,ie=F!==null&&(re===null||ce)&&F.begin(P,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(q),q=le.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,q,re),x=me.get(b,Q.length),x.init(q),x.state.textureUnits=nt.getTextureUnits(),Q.push(x),j.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?B.setFromArrayCamera(q):L.setFromProjectionMatrix(j,Jn,q.reversedDepth),J=this.localClippingEnabled,z=xe.init(this.clippingPlanes,J),R=Ce.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let We=P.xr.getDepthSensingMesh();We!==null&&qn(We,q,-1/0,P.sortObjects)}qn(b,q,0,P.sortObjects),R.finish(),K!==null&&K.updateLights(x.state.lightsArray),P.sortObjects===!0&&R.sort(U,I),k=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,k&&D.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),z===!0&&xe.beginShadows();let se=x.state.shadowsArray;if(Re.render(se,b,q),z===!0&&xe.endShadows(),(ie&&F.hasRenderPass())===!1){let We=R.opaque,Le=R.transmissive;if(x.setupLights(),q.isArrayCamera){let Oe=q.cameras;if(Le.length>0)for(let et=0,at=Oe.length;et<at;et++){let yt=Oe[et];Ss(We,Le,b,yt)}k&&D.render(b);for(let et=0,at=Oe.length;et<at;et++){let yt=Oe[et];xi(R,b,yt,yt.viewport)}}else Le.length>0&&Ss(We,Le,b,q),k&&D.render(b),xi(R,b,q)}re!==null&&ee===0&&(nt.updateMultisampleRenderTarget(re),nt.updateRenderTargetMipmap(re)),ie&&F.end(P),b.isScene===!0&&b.onAfterRender(P,b,q),ae.resetDefaultState(),X=-1,pe=null,Q.pop(),Q.length>0?(x=Q[Q.length-1],nt.setTextureUnits(x.state.textureUnits),z===!0&&xe.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,K!==null&&K.renderEnd()};function qn(b,q,ce,ie){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)ce=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)x.pushLight(b),b.castShadow&&x.pushShadow(b);else if(b.isSprite){let We=q.isArrayCamera?B:L;if(!b.frustumCulled||b.intersectsFrustum(We)){ie&&ve.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let Le=Qe.update(b),Oe=b.material;Oe.visible&&R.push(b,Le,Oe,ce,ve.z,null,q)}}else if(b.isMesh||b.isLine||b.isPoints){let We=q.isArrayCamera?B:L;if(!b.frustumCulled||b.intersectsFrustum(We)){let Le=Qe.update(b),Oe=b.material;if(ie&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ve.copy(b.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ve.copy(Le.boundingSphere.center)),ve.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(Oe)){let et=Le.groups;for(let at=0,yt=et.length;at<yt;at++){let Ye=et[at],mt=Oe[Ye.materialIndex];mt&&mt.visible&&R.push(b,Le,mt,ce,ve.z,Ye,q)}}else Oe.visible&&R.push(b,Le,Oe,ce,ve.z,null,q)}}}let Fe=b.children;for(let We=0,Le=Fe.length;We<Le;We++)qn(Fe[We],q,ce,ie)}function xi(b,q,ce,ie){let{opaque:se,transmissive:Fe,transparent:We}=b;x.setupLightsView(ce),z===!0&&xe.setGlobalState(P.clippingPlanes,ce),ie&&Ae.viewport(be.copy(ie)),se.length>0&&Ws(se,q,ce),Fe.length>0&&Ws(Fe,q,ce),We.length>0&&Ws(We,q,ce),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ss(b,q,ce,ie){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ie.id]===void 0){let Ye=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ie.id]=new Mn(1,1,{generateMipmaps:!0,type:Ye?Ln:Fn,minFilter:zs,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Fe=x.state.transmissionRenderTarget[ie.id],We=ie.viewport||be;Fe.setSize(We.z*P.transmissionResolutionScale,We.w*P.transmissionResolutionScale);let Le=P.getRenderTarget(),Oe=P.getActiveCubeFace(),et=P.getActiveMipmapLevel();P.setRenderTarget(Fe),P.getClearColor(ue),Te=P.getClearAlpha(),Te<1&&P.setClearColor(16777215,.5),P.clear(),k&&D.render(ce);let at=P.toneMapping;P.toneMapping=$n;let yt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),x.setupLightsView(ie),z===!0&&xe.setGlobalState(P.clippingPlanes,ie),Ws(b,ce,ie),nt.updateMultisampleRenderTarget(Fe),nt.updateRenderTargetMipmap(Fe),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,Xt=q.length;mt<Xt;mt++){let Ft=q[mt],{object:Pt,geometry:_n,material:Xe,group:bn}=Ft;if(Xe.side===Ht&&Pt.layers.test(ie.layers)){let Qt=Xe.side;Xe.side=en,Xe.needsUpdate=!0,Xs(Pt,ce,ie,_n,Xe,bn),Xe.side=Qt,Xe.needsUpdate=!0,Ye=!0}}Ye===!0&&(nt.updateMultisampleRenderTarget(Fe),nt.updateRenderTargetMipmap(Fe))}P.setRenderTarget(Le,Oe,et),P.setClearColor(ue,Te),yt!==void 0&&(ie.viewport=yt),P.toneMapping=at}function Ws(b,q,ce){let ie=q.isScene===!0?q.overrideMaterial:null;for(let se=0,Fe=b.length;se<Fe;se++){let We=b[se],{object:Le,geometry:Oe,group:et}=We,at=We.material;at.allowOverride===!0&&ie!==null&&(at=ie),Le.layers.test(ce.layers)&&Xs(Le,q,ce,Oe,at,et)}}function Xs(b,q,ce,ie,se,Fe){K!==null&&se.isNodeMaterial&&K.setObject(b,se),b.onBeforeRender(P,q,ce,ie,se,Fe),b.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),se.onBeforeRender(P,q,ce,ie,b,Fe),se.transparent===!0&&se.side===Ht&&se.forceSinglePass===!1?(se.side=en,se.needsUpdate=!0,P.renderBufferDirect(ce,q,ie,se,b,Fe),se.side=ms,se.needsUpdate=!0,P.renderBufferDirect(ce,q,ie,se,b,Fe),se.side=Ht):P.renderBufferDirect(ce,q,ie,se,b,Fe),b.onAfterRender(P,q,ce,ie,se,Fe)}function Vr(b){let q=0;for(let ce of b)ce.texture!==null&&q++;return q}function $i(b,q,ce){q.isScene!==!0&&(q=W);let ie=Ge.get(b),se=x.state.lights,Fe=x.state.shadowsArray,We=se.state.version,Le=Me.getParameters(b,se.state,Fe,q,ce,x.state.lightProbeGridArray),Oe=Me.getProgramCacheKey(Le),et=ie.programs;ie.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?q.environment:null,ie.fog=q.fog;let at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ie.envMap=w.get(b.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,et===void 0&&(b.addEventListener("dispose",rt),et=new Map,ie.programs=et,ie.programVariants=new Map);let yt=et.get(Oe);if(yt!==void 0){if(ie.currentProgram===yt&&ie.lightsStateVersion===We)return Gr(b,Le),yt}else Le.uniforms=Me.getUniforms(b),K!==null&&b.isNodeMaterial&&K.build(b,ce,Le),b.onBeforeCompile(Le,P),yt=Me.acquireProgram(Le,Oe),et.set(Oe,yt),ie.uniforms=Le.uniforms;let Ye=ie.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=xe.uniform),Gr(b,Le),ie.needsLights=ap(b),ie.lightsStateVersion=We,ie.needsLights&&(Ye.ambientLightColor.value=se.state.ambient,Ye.sunLights.value=se.state.sun,Ye.sunLightShadows.value=se.state.sunShadow,Ye.directionalLights.value=se.state.directional,Ye.directionalLightShadows.value=se.state.directionalShadow,Ye.spotLights.value=se.state.spot,Ye.spotLightShadows.value=se.state.spotShadow,Ye.rectAreaLights.value=se.state.rectArea,Ye.ltc_1.value=se.state.rectAreaLTC1,Ye.ltc_2.value=se.state.rectAreaLTC2,Ye.pointLights.value=se.state.point,Ye.pointLightShadows.value=se.state.pointShadow,Ye.hemisphereLights.value=se.state.hemi,Ye.sunShadowMatrix.value=se.state.sunShadowMatrix,Ye.sunShadowCascade.value=se.state.sunShadowCascade,Ye.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ye.spotLightMatrix.value=se.state.spotLightMatrix,Ye.spotLightMap.value=se.state.spotLightMap,Ye.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=Vr(x.state.lightProbeGridArray),ie.currentProgram=yt,ie.uniformsList=null,yt}function kr(b,q,ce,ie,se){let Fe=Ge.get(b),We=Fe.currentProgram.id+","+ie+","+se,Le=Fe.programVariants.get(We);return Le===void 0?(Le=$i(b,q,ce),Fe.programVariants.set(We,Le)):(Fe.currentProgram=Le,Fe.uniformsList=null,Fe.outputColorSpace=ie,Fe.toneMapping=se),Le}function qs(b){if(b.uniformsList===null){let q=b.currentProgram.getUniforms();b.uniformsList=Cr.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function Gr(b,q){let ce=Ge.get(b);ce.outputColorSpace=q.outputColorSpace,ce.batching=q.batching,ce.batchingColor=q.batchingColor,ce.instancing=q.instancing,ce.instancingColor=q.instancingColor,ce.instancingMorph=q.instancingMorph,ce.skinning=q.skinning,ce.morphTargets=q.morphTargets,ce.morphNormals=q.morphNormals,ce.morphColors=q.morphColors,ce.morphTargetsCount=q.morphTargetsCount,ce.numClippingPlanes=q.numClippingPlanes,ce.numIntersection=q.numClipIntersection,ce.vertexAlphas=q.vertexAlphas,ce.vertexTangents=q.vertexTangents,ce.toneMapping=q.toneMapping}function sp(b,q,ce,ie,se){q.isScene!==!0&&(q=W),nt.resetTextureUnits();let Fe=q.fog,We=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?q.environment:null,Le=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:vt.workingColorSpace,Oe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,et=w.get(ie.envMap||We,Oe),at=ie.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,yt=!!ce.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!ce.morphAttributes.position,mt=!!ce.morphAttributes.normal,Xt=!!ce.morphAttributes.color,Ft=$n;ie.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ft=P.toneMapping);let Pt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,_n=Pt!==void 0?Pt.length:0,Xe=Ge.get(ie),bn=x.state.lights;if(z===!0&&(J===!0||b!==pe)){let Bt=b===pe&&ie.id===X;xe.setState(ie,b,Bt)}let Qt=!1,bs=!1;ie.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==bn.state.version||se.isBatchedMesh&&Xe.batching===!1||!se.isBatchedMesh&&Xe.batching===!0||se.isBatchedMesh&&Xe.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Xe.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Xe.instancing===!1||!se.isInstancedMesh&&Xe.instancing===!0||se.isSkinnedMesh&&Xe.skinning===!1||!se.isSkinnedMesh&&Xe.skinning===!0||se.isInstancedMesh&&Xe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Xe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Xe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Xe.instancingMorph===!1&&se.morphTexture!==null||Xe.envMap!==et||ie.fog===!0&&Xe.fog!==Fe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==xe.numPlanes||Xe.numIntersection!==xe.numIntersection)||Xe.vertexAlphas!==at||Xe.vertexTangents!==yt||Xe.morphTargets!==Ye||Xe.morphNormals!==mt||Xe.morphColors!==Xt||Xe.morphTargetsCount!==_n||Xe.numLightProbeGrids!==Vr(x.state.lightProbeGridArray)?Qt=!0:(Xe.outputColorSpace!==Le||Xe.toneMapping!==Ft)&&(bs=!0):(Qt=!0,Xe.__version=ie.version);let xn=Xe.currentProgram;(Qt===!0||bs===!0)&&(xn=bs===!0?kr(ie,q,se,Le,Ft):$i(ie,q,se),K&&ie.isNodeMaterial&&K.onUpdateProgram(ie,xn,Xe));let $a=!1,es=!1,Qs=!1,bt=xn.getUniforms(),on=Xe.uniforms;if(Ae.useProgram(xn.program)&&($a=!0,es=!0,Qs=!0),ie.id!==X&&(X=ie.id,es=!0),$a||pe!==b){Ae.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),bt.setValue(O,"projectionMatrix",b.projectionMatrix),bt.setValue(O,"viewMatrix",b.matrixWorldInverse);let jt=bt.map.cameraPosition;jt!==void 0&&jt.setValue(O,de.setFromMatrixPosition(b.matrixWorld)),ft.logarithmicDepthBuffer&&bt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&bt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),pe!==b&&(pe=b,es=!0,Qs=!0)}if(Xe.needsLights&&(bn.state.sunShadowMap.length>0&&bt.setValue(O,"sunShadowMap",bn.state.sunShadowMap,nt),bn.state.directionalShadowMap.length>0&&bt.setValue(O,"directionalShadowMap",bn.state.directionalShadowMap,nt),bn.state.spotShadowMap.length>0&&bt.setValue(O,"spotShadowMap",bn.state.spotShadowMap,nt),bn.state.pointShadowMap.length>0&&bt.setValue(O,"pointShadowMap",bn.state.pointShadowMap,nt)),se.isSkinnedMesh){bt.setOptional(O,se,"bindMatrix"),bt.setOptional(O,se,"bindMatrixInverse");let Bt=se.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),bt.setValue(O,"boneTexture",Bt.boneTexture,nt))}se.isBatchedMesh&&(bt.setOptional(O,se,"batchingTexture"),bt.setValue(O,"batchingTexture",se._matricesTexture,nt),bt.setOptional(O,se,"batchingIdTexture"),bt.setValue(O,"batchingIdTexture",se._indirectTexture,nt),bt.setOptional(O,se,"batchingColorTexture"),se._colorsTexture!==null&&bt.setValue(O,"batchingColorTexture",se._colorsTexture,nt));let ni=ce.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&S.update(se,ce,xn),(es||Xe.receiveShadow!==se.receiveShadow)&&(Xe.receiveShadow=se.receiveShadow,bt.setValue(O,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&q.environment!==null&&(on.envMapIntensity.value=q.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Q2()),es){if(bt.setValue(O,"toneMappingExposure",P.toneMappingExposure),Xe.needsLights&&rp(on,Qs),Fe&&ie.fog===!0&&we.refreshFogUniforms(on,Fe),we.refreshMaterialUniforms(on,ie,T,Ze,x.state.transmissionRenderTarget[b.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Bt=v,jt=0;for(let yi of x.state.lightProbeGridArray)yi.texture!==null&&(Bt.textures[jt]=yi.texture,Bt.min[jt]=yi.boundingBox.min,Bt.max[jt]=yi.boundingBox.max,Bt.resolution[jt]=yi.resolution,Bt.intensity[jt]=yi.intensity,jt++);for(let yi in Bt)Bt[yi].length=jt;on.probesSH.value=Bt.textures,on.probesMin.value=Bt.min,on.probesMax.value=Bt.max,on.probesResolution.value=Bt.resolution,on.probesIntensity.value=Bt.intensity}Cr.upload(O,qs(Xe),on,nt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Cr.upload(O,qs(Xe),on,nt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&bt.setValue(O,"center",se.center),bt.setValue(O,"modelViewMatrix",se.modelViewMatrix),bt.setValue(O,"normalMatrix",se.normalMatrix),bt.setValue(O,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let Bt=ie.uniformsGroups;for(let jt=0,yi=Bt.length;jt<yi;jt++){let pu=Bt[jt];ye.update(pu,xn),ye.bind(pu,xn)}}return xn}function rp(b,q){b.ambientLightColor.needsUpdate=q,b.sunLights.needsUpdate=q,b.sunLightShadows.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function ap(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,q,ce){let ie=Ge.get(b);ie.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Ge.get(b.texture).__webglTexture=q,Ge.get(b.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ce,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,q){let ce=Ge.get(b);ce.__webglFramebuffer=q,ce.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(b,q=0,ce=0){re=b,oe=q,ee=ce;let ie=null,se=!1,Fe=!1;if(b){let Le=Ge.get(b);if(Le.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(O.FRAMEBUFFER,Le.__webglFramebuffer),be.copy(b.viewport),De.copy(b.scissor),Ke=b.scissorTest,Ae.viewport(be),Ae.scissor(De),Ae.setScissorTest(Ke),X=-1;return}else if(Le.__webglFramebuffer===void 0)nt.setupRenderTarget(b);else if(Le.__hasExternalTextures)nt.rebindTextures(b,Ge.get(b.texture).__webglTexture,Ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let at=b.depthTexture;if(Le.__boundDepthTexture!==at){if(at!==null&&Ge.has(at)&&(b.width!==at.image.width||b.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(b)}}let Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Fe=!0);let et=Ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(et[q])?ie=et[q][ce]:ie=et[q],se=!0):b.samples>0&&nt.useMultisampledRTT(b)===!1?ie=Ge.get(b).__webglMultisampledFramebuffer:Array.isArray(et)?ie=et[ce]:ie=et,be.copy(b.viewport),De.copy(b.scissor),Ke=b.scissorTest}else be.copy(G).multiplyScalar(T).round(),De.copy(ge).multiplyScalar(T).round(),Ke=_e;if(ce!==0&&(ie=N),Ae.bindFramebuffer(O.FRAMEBUFFER,ie)&&Ae.drawBuffers(b,ie),Ae.viewport(be),Ae.scissor(De),Ae.setScissorTest(Ke),se){let Le=Ge.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,ce)}else if(Fe){let Le=q;for(let Oe=0;Oe<b.textures.length;Oe++){let et=Ge.get(b.textures[Oe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Oe,et.__webglTexture,ce,Le)}}else if(b!==null&&ce!==0){let Le=Ge.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Le.__webglTexture,ce)}X=-1};function fu(b){let q=Ge.get(b);return(q.__readFormat!==b.format||q.__readType!==b.type)&&(q.__readFormat=b.format,q.__readType=b.type,q.__formatReadable=ft.textureFormatReadable(b.format),q.__typeReadable=ft.textureTypeReadable(b.type)),q}this.readRenderTargetPixels=function(b,q,ce,ie,se,Fe,We,Le=0){if(!(b&&b.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let et=Ae.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);try{let at=b.textures[Le],yt=at.format,Ye=at.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let mt=fu(at);if(mt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-ie&&ce>=0&&ce<=b.height-se&&O.readPixels(q,ce,ie,se,ne.convert(yt),ne.convert(Ye),Fe)}finally{Ae.bindFramebuffer(O.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(b,q,ce,ie,se,Fe,We,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(q>=0&&q<=b.width-ie&&ce>=0&&ce<=b.height-se){let et=Ae.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);let at=b.textures[Le],yt=at.format,Ye=at.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let mt=fu(at);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.bufferData(O.PIXEL_PACK_BUFFER,Fe.byteLength,O.STREAM_READ),O.readPixels(q,ce,ie,se,ne.convert(yt),ne.convert(Ye),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(O.READ_FRAMEBUFFER,et);let Ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ld(O,Ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Xt),O.deleteSync(Ft),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,q=null,ce=0){let ie=Math.pow(2,-ce),se=Math.floor(b.image.width*ie),Fe=Math.floor(b.image.height*ie),We=q!==null?q.x:0,Le=q!==null?q.y:0;nt.setTexture2D(b,0),Ae.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,ce,0,0,We,Le,se,Fe),Ae.unbindTexture()},this.copyTextureToTexture=function(b,q,ce=null,ie=null,se=0,Fe=0){let We,Le,Oe,et,at,yt,Ye,mt,Xt,Ft=b.isCompressedTexture?b.mipmaps[Fe]:b.image;if(ce!==null)We=ce.max.x-ce.min.x,Le=ce.max.y-ce.min.y,Oe=ce.isBox3?ce.max.z-ce.min.z:1,et=ce.min.x,at=ce.min.y,yt=ce.isBox3?ce.min.z:0;else{let bt=Math.pow(2,-se);We=Math.floor(b.width*bt),Le=Math.floor(b.height*bt),b.isDataArrayTexture?Oe=Ft.depth:b.isData3DTexture?Oe=Math.floor(Ft.depth*bt):Oe=1,et=0,at=0,yt=0}ie!==null?(Ye=ie.x,mt=ie.y,Xt=ie.z):(Ye=0,mt=0,Xt=0);let Pt=ne.convert(q.format),_n=ne.convert(q.type),Xe;q.isData3DTexture?(nt.setTexture3D(q,0),Xe=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(nt.setTexture2DArray(q,0),Xe=O.TEXTURE_2D_ARRAY):(nt.setTexture2D(q,0),Xe=O.TEXTURE_2D),Ae.activeTexture(O.TEXTURE0),Ae.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),Ae.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ae.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let bn=Ae.getParameter(O.UNPACK_ROW_LENGTH),Qt=Ae.getParameter(O.UNPACK_IMAGE_HEIGHT),bs=Ae.getParameter(O.UNPACK_SKIP_PIXELS),xn=Ae.getParameter(O.UNPACK_SKIP_ROWS),$a=Ae.getParameter(O.UNPACK_SKIP_IMAGES);Ae.pixelStorei(O.UNPACK_ROW_LENGTH,Ft.width),Ae.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft.height),Ae.pixelStorei(O.UNPACK_SKIP_PIXELS,et),Ae.pixelStorei(O.UNPACK_SKIP_ROWS,at),Ae.pixelStorei(O.UNPACK_SKIP_IMAGES,yt);let es=b.isDataArrayTexture||b.isData3DTexture,Qs=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){let bt=Ge.get(b),on=Ge.get(q),ni=Ge.get(bt.__renderTarget),Bt=Ge.get(on.__renderTarget);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,ni.__webglFramebuffer),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let jt=0;jt<Oe;jt++)es&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(b).__webglTexture,se,yt+jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,Fe,Xt+jt)),O.blitFramebuffer(et,at,et+We,at+Le,Ye,mt,Ye+We,mt+Le,O.DEPTH_BUFFER_BIT,O.NEAREST);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(se!==0||b.isRenderTargetTexture||Ge.has(b)){let bt=Ge.get(b),on=Ge.get(q);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,$),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,te);for(let ni=0;ni<Oe;ni++)es?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,se,yt+ni):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,se),Qs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,on.__webglTexture,Fe,Xt+ni):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,on.__webglTexture,Fe),se!==0?O.blitFramebuffer(et,at,et+We,at+Le,Ye,mt,Ye+We,mt+Le,O.COLOR_BUFFER_BIT,O.NEAREST):Qs?O.copyTexSubImage3D(Xe,Fe,Ye,mt,Xt+ni,et,at,We,Le):O.copyTexSubImage2D(Xe,Fe,Ye,mt,et,at,We,Le);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Xe,Fe,Ye,mt,Xt,We,Le,Oe,Pt,_n,Ft.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Xe,Fe,Ye,mt,Xt,Ft.width,Ft.height,Oe,Pt,Ft.data):O.texSubImage3D(Xe,Fe,Ye,mt,Xt,We,Le,Oe,Pt,_n,Ft):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Fe,Ye,mt,We,Le,Pt,_n,Ft.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Fe,Ye,mt,Ft.width,Ft.height,Pt,Ft.data):O.texSubImage2D(O.TEXTURE_2D,Fe,Ye,mt,We,Le,Pt,_n,Ft);Ae.pixelStorei(O.UNPACK_ROW_LENGTH,bn),Ae.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),Ae.pixelStorei(O.UNPACK_SKIP_PIXELS,bs),Ae.pixelStorei(O.UNPACK_SKIP_ROWS,xn),Ae.pixelStorei(O.UNPACK_SKIP_IMAGES,$a),Fe===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&O.generateMipmap(Xe),Ae.unbindTexture()},this.initRenderTarget=function(b){Ge.get(b).__webglFramebuffer===void 0&&nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?nt.setTextureCube(b,0):b.isData3DTexture?nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?nt.setTexture2DArray(b,0):nt.setTexture2D(b,0),Ae.unbindTexture()},this.resetState=function(){oe=0,ee=0,re=null,Ae.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Tf={type:"change"},qh={type:"start"},wf={type:"end"},nc=new os,Ef=new Qn,A2=Math.cos(70*ei.DEG2RAD),sn=new C,Nn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xh=1e-6,ic=class extends wa{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fs.ROTATE,MIDDLE:fs.DOLLY,RIGHT:fs.PAN},this.touches={ONE:ps.ROTATE,TWO:ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new _t,this._lastTargetPosition=new C,this._quat=new _t().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qr,this._sphericalDelta=new Qr,this._scale=1,this._panOffset=new C,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new C,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E2.bind(this),this._onPointerDown=T2.bind(this),this._onPointerUp=w2.bind(this),this._onContextMenu=L2.bind(this),this._onMouseWheel=P2.bind(this),this._onKeyDown=I2.bind(this),this._onTouchStart=D2.bind(this),this._onTouchMove=F2.bind(this),this._onMouseDown=C2.bind(this),this._onMouseMove=R2.bind(this),this._interceptControlDown=N2.bind(this),this._interceptControlUp=U2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=At.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Tf),this.update(),this.state=At.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<A2?this.object.lookAt(this.target):(Ef.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(Ef,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xh||this._lastTargetPosition.distanceToSquared(this.target)>Xh?(this.dispatchEvent(Tf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function T2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function E2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function w2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=At.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function C2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=At.DOLLY;break;case fs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}break;case fs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(qh)}function R2(i){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function P2(i){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(i.preventDefault(),this.dispatchEvent(qh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wf))}function I2(i){this.enabled!==!1&&this._handleKeyDown(i)}function D2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ps.ROTATE:if(this.enableRotate===!1){this.state=At.NONE;break}this._handleTouchStartRotate(i),this.state=At.TOUCH_ROTATE;break;case ps.PAN:if(this.enablePan===!1){this.state=At.NONE;break}this._handleTouchStartPan(i),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=At.TOUCH_DOLLY_PAN;break;case ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(qh)}function F2(i){switch(this._trackPointer(i),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=At.NONE}}function L2(i){this.enabled!==!1&&i.preventDefault()}function N2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sc=class extends as{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new pn;e.deleteAttribute("uv");let t=new Dn({side:en}),n=new Dn,s=new Us(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new dt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new kn(e,n,6),o=new qt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new dt(e,Dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new dt(e,Dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new dt(e,Dr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new dt(e,Dr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new dt(e,Dr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new dt(e,Dr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Dr(i){return new va({color:0,emissive:16777215,emissiveIntensity:i})}function Zh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=Cf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Cf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new dn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var B2=new Float64Array(1),j6=new Int32Array(B2.buffer);var Wa=Kt,rc=class i extends Ls{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,a=new Sa(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(T,U){if(T.nodeType!==1||(U=y(T,U),U.display==="none"))return;T.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let I=R(T),G=!1,ge=null;switch(T.nodeName){case"path":T.hasAttribute("d")&&(ge=s(T));break;case"rect":ge=l(T);break;case"polygon":ge=c(T);break;case"polyline":ge=h(T);break;case"circle":ge=u(T);break;case"ellipse":ge=d(T);break;case"line":ge=f(T);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":G=!0;break;case"use":let B=(T.getAttributeNS("http://www.w3.org/1999/xlink","href")||T.getAttribute("href")||"").substring(1),z=T.viewportElement.getElementById(B);z?n(z,U):console.warn("SVGLoader: 'use node' references non-existent node id: "+B);break;default:}if(ge){Rf.test(U.fill)&&(U.fill=U.color),Rf.test(U.stroke)&&(U.stroke=U.color),U.fill!==void 0&&U.fill!=="none"&&!U.fill.startsWith("url")&&ge.color.setStyle(U.fill,Wa),Q(ge,Te),te.push(ge);let L=Object.assign({},U);L.strokeWidth=U.strokeWidth*N(Te),ge.userData={node:T,style:L,transform:Te.clone(),gradients:ee}}let _e=T.childNodes;for(let L=0;L<_e.length;L++){let B=_e[L];G||B.nodeName!=="symbol"&&n(B,U)}I&&(re.pop(),re.length>0?Te.copy(re[re.length-1]):Te.identity())}function s(T){let U=new ui,I=new he,G=new he,ge=new he,_e=!1,L=T.getAttribute("d");if(L===""||L==="none")return null;let B=L.match(/[a-df-z][^a-df-z]*/ig);for(let z=0,J=B.length;z<J;z++){let j=B[z],de=j.charAt(0),ve=j.slice(1).trim();_e===!0&&(de!=="M"&&de!=="m"&&de!=="Z"&&de!=="z"&&U.moveTo(ge.x,ge.y),_e=!1);let W;switch(de){case"M":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=2)I.x=W[k+0],I.y=W[k+1],G.x=I.x,G.y=I.y,k===0?U.moveTo(I.x,I.y):U.lineTo(I.x,I.y),k===0&&ge.copy(I);break;case"H":W=m(ve);for(let k=0,Se=W.length;k<Se;k++)I.x=W[k],G.x=I.x,G.y=I.y,U.lineTo(I.x,I.y);break;case"V":W=m(ve);for(let k=0,Se=W.length;k<Se;k++)I.y=W[k],G.x=I.x,G.y=I.y,U.lineTo(I.x,I.y);break;case"L":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=2)I.x=W[k+0],I.y=W[k+1],G.x=I.x,G.y=I.y,U.lineTo(I.x,I.y);break;case"C":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=6)U.bezierCurveTo(W[k+0],W[k+1],W[k+2],W[k+3],W[k+4],W[k+5]),G.x=W[k+2],G.y=W[k+3],I.x=W[k+4],I.y=W[k+5];break;case"S":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=4)U.bezierCurveTo(g(I.x,G.x),g(I.y,G.y),W[k+0],W[k+1],W[k+2],W[k+3]),G.x=W[k+0],G.y=W[k+1],I.x=W[k+2],I.y=W[k+3];break;case"Q":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=4)U.quadraticCurveTo(W[k+0],W[k+1],W[k+2],W[k+3]),G.x=W[k+0],G.y=W[k+1],I.x=W[k+2],I.y=W[k+3];break;case"T":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=2){let O=g(I.x,G.x),lt=g(I.y,G.y);U.quadraticCurveTo(O,lt,W[k+0],W[k+1]),G.x=O,G.y=lt,I.x=W[k+0],I.y=W[k+1]}break;case"A":W=m(ve,[3,4],7);for(let k=0,Se=W.length;k<Se;k+=7){if(W[k+5]==I.x&&W[k+6]==I.y)continue;let O=I.clone();I.x=W[k+5],I.y=W[k+6],G.x=I.x,G.y=I.y,a(U,W[k],W[k+1],W[k+2],W[k+3],W[k+4],O,I)}break;case"m":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=2)I.x+=W[k+0],I.y+=W[k+1],G.x=I.x,G.y=I.y,k===0?U.moveTo(I.x,I.y):U.lineTo(I.x,I.y),k===0&&ge.copy(I);break;case"h":W=m(ve);for(let k=0,Se=W.length;k<Se;k++)I.x+=W[k],G.x=I.x,G.y=I.y,U.lineTo(I.x,I.y);break;case"v":W=m(ve);for(let k=0,Se=W.length;k<Se;k++)I.y+=W[k],G.x=I.x,G.y=I.y,U.lineTo(I.x,I.y);break;case"l":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=2)I.x+=W[k+0],I.y+=W[k+1],G.x=I.x,G.y=I.y,U.lineTo(I.x,I.y);break;case"c":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=6)U.bezierCurveTo(I.x+W[k+0],I.y+W[k+1],I.x+W[k+2],I.y+W[k+3],I.x+W[k+4],I.y+W[k+5]),G.x=I.x+W[k+2],G.y=I.y+W[k+3],I.x+=W[k+4],I.y+=W[k+5];break;case"s":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=4)U.bezierCurveTo(g(I.x,G.x),g(I.y,G.y),I.x+W[k+0],I.y+W[k+1],I.x+W[k+2],I.y+W[k+3]),G.x=I.x+W[k+0],G.y=I.y+W[k+1],I.x+=W[k+2],I.y+=W[k+3];break;case"q":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=4)U.quadraticCurveTo(I.x+W[k+0],I.y+W[k+1],I.x+W[k+2],I.y+W[k+3]),G.x=I.x+W[k+0],G.y=I.y+W[k+1],I.x+=W[k+2],I.y+=W[k+3];break;case"t":W=m(ve);for(let k=0,Se=W.length;k<Se;k+=2){let O=g(I.x,G.x),lt=g(I.y,G.y);U.quadraticCurveTo(O,lt,I.x+W[k+0],I.y+W[k+1]),G.x=O,G.y=lt,I.x=I.x+W[k+0],I.y=I.y+W[k+1]}break;case"a":W=m(ve,[3,4],7);for(let k=0,Se=W.length;k<Se;k+=7){if(W[k+5]==0&&W[k+6]==0)continue;let O=I.clone();I.x+=W[k+5],I.y+=W[k+6],G.x=I.x,G.y=I.y,a(U,W[k],W[k+1],W[k+2],W[k+3],W[k+4],O,I)}break;case"Z":case"z":U.currentPath.autoClose=!0,U.currentPath.curves.length>0&&(I.copy(ge),U.currentPath.currentPoint.copy(I),_e=!0);break;default:console.warn(j)}}return U}function r(T){if(!(!T.sheet||!T.sheet.cssRules||!T.sheet.cssRules.length))for(let U=0;U<T.sheet.cssRules.length;U++){let I=T.sheet.cssRules[U];if(I.type!==1)continue;let G=I.selectorText.split(/,/gm).filter(Boolean).map(_e=>_e.trim()),ge={};for(let _e=0;_e<I.style.length;_e++){let L=I.style[_e];ge[L]=I.style.getPropertyValue(L)}for(let _e=0;_e<G.length;_e++)oe.set(G[_e],Object.assign(oe.get(G[_e])||{},ge))}}function a(T,U,I,G,ge,_e,L,B){if(U==0||I==0){T.lineTo(B.x,B.y);return}G=G*Math.PI/180,U=Math.abs(U),I=Math.abs(I);let z=(L.x-B.x)/2,J=(L.y-B.y)/2,j=Math.cos(G)*z+Math.sin(G)*J,de=-Math.sin(G)*z+Math.cos(G)*J,ve=U*U,W=I*I,k=j*j,Se=de*de,O=k/ve+Se/W;if(O>1){let Z=Math.sqrt(O);U=Z*U,I=Z*I,ve=U*U,W=I*I}let lt=ve*Se+W*k,ot=(ve*W-lt)/lt,ft=Math.sqrt(Math.max(0,ot));ge===_e&&(ft=-ft);let Ae=ft*U*de/I,tt=-ft*I*j/U,Ge=Math.cos(G)*Ae-Math.sin(G)*tt+(L.x+B.x)/2,nt=Math.sin(G)*Ae+Math.cos(G)*tt+(L.y+B.y)/2,w=o(1,0,(j-Ae)/U,(de-tt)/I),M=o((j-Ae)/U,(de-tt)/I,(-j-Ae)/U,(-de-tt)/I)%(Math.PI*2);T.currentPath.absellipse(Ge,nt,U,I,w,w+M,_e===0,G)}function o(T,U,I,G){let ge=T*I+U*G,_e=Math.sqrt(T*T+U*U)*Math.sqrt(I*I+G*G),L=Math.acos(Math.max(-1,Math.min(1,ge/_e)));return T*G-U*I<0&&(L=-L),L}function l(T){let U=v(T.getAttribute("x")||0),I=v(T.getAttribute("y")||0),G=v(T.getAttribute("width")),ge=v(T.getAttribute("height")),_e=Math.min(v(T.getAttribute("rx")||T.getAttribute("ry")||0),G/2),L=Math.min(v(T.getAttribute("ry")||T.getAttribute("rx")||0),ge/2);if(G<=0||ge<=0)return null;let B=1-.551915024494,z=new ui;return z.moveTo(U+_e,I),z.lineTo(U+G-_e,I),(_e!==0||L!==0)&&z.bezierCurveTo(U+G-_e*B,I,U+G,I+L*B,U+G,I+L),z.lineTo(U+G,I+ge-L),(_e!==0||L!==0)&&z.bezierCurveTo(U+G,I+ge-L*B,U+G-_e*B,I+ge,U+G-_e,I+ge),z.lineTo(U+_e,I+ge),(_e!==0||L!==0)&&z.bezierCurveTo(U+_e*B,I+ge,U,I+ge-L*B,U,I+ge-L),z.lineTo(U,I+L),(_e!==0||L!==0)&&z.bezierCurveTo(U,I+L*B,U+_e*B,I,U+_e,I),z}function c(T){function U(_e,L,B){let z=v(L),J=v(B);ge===0?G.moveTo(z,J):G.lineTo(z,J),ge++}let I=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new ui,ge=0;return T.getAttribute("points").replace(I,U),G.currentPath.autoClose=!0,G}function h(T){function U(_e,L,B){let z=v(L),J=v(B);ge===0?G.moveTo(z,J):G.lineTo(z,J),ge++}let I=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new ui,ge=0;return T.getAttribute("points").replace(I,U),G.currentPath.autoClose=!1,G}function u(T){let U=v(T.getAttribute("cx")||0),I=v(T.getAttribute("cy")||0),G=v(T.getAttribute("r")||0);if(G===0)return null;let ge=new Pn;ge.absarc(U,I,G,0,Math.PI*2);let _e=new ui;return _e.subPaths.push(ge),_e}function d(T){let U=v(T.getAttribute("cx")||0),I=v(T.getAttribute("cy")||0),G=v(T.getAttribute("rx")||0),ge=v(T.getAttribute("ry")||0);if(G===0||ge===0)return null;let _e=new Pn;_e.absellipse(U,I,G,ge,0,Math.PI*2);let L=new ui;return L.subPaths.push(_e),L}function f(T){let U=v(T.getAttribute("x1")||0),I=v(T.getAttribute("y1")||0),G=v(T.getAttribute("x2")||0),ge=v(T.getAttribute("y2")||0),_e=new ui;return _e.moveTo(U,I),_e.lineTo(G,ge),_e.currentPath.autoClose=!1,_e}function p(T){let U="http://www.w3.org/1999/xlink",I=T.querySelectorAll("linearGradient, radialGradient"),G=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ge=new Map;for(let L of I){let B=L.getAttribute("id");if(!B)continue;let z={type:L.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},J=L.getAttributeNS(U,"href")||L.getAttribute("href")||"";J.startsWith("#")&&(z.href=J.substring(1));for(let de of G)L.hasAttribute(de)&&(z.attrs[de]=L.getAttribute(de));let j=L.querySelectorAll("stop");if(j.length>0){z.stops=[];for(let de of j){let ve=de.getAttribute("stop-color");!ve&&de.style&&(ve=de.style["stop-color"]),ve||(ve="#000");let W=de.getAttribute("stop-opacity");(W===null||W==="")&&de.style&&(W=de.style["stop-opacity"]),W=W===null||W===""||W===void 0?1:Math.max(0,Math.min(1,parseFloat(W)));let k=de.getAttribute("offset")||"0",Se=Math.max(0,Math.min(1,parseFloat(k)/(k.trim().endsWith("%")?100:1)));z.stops.push({offset:Se,color:ve,opacity:W})}}ge.set(B,z)}function _e(L,B){let z=ge.get(L);if(!z||B.has(L))return z;if(B.add(L),z.href&&ge.has(z.href)){let J=_e(z.href,B);if(J){z.stops||(z.stops=J.stops);for(let j in J.attrs)j in z.attrs||(z.attrs[j]=J.attrs[j])}}return z}for(let L of ge.keys())_e(L,new Set);for(let[L,B]of ge){let de=function(ve){return typeof ve!="string"?0:ve.endsWith("%")?parseFloat(ve)/100:v(ve)},z=B.attrs,J=z.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",j={type:B.type,gradientUnits:J,spreadMethod:z.spreadMethod==="reflect"||z.spreadMethod==="repeat"?z.spreadMethod:"pad",gradientTransform:null,stops:(B.stops||[]).slice().sort((ve,W)=>ve.offset-W.offset)};if(z.gradientTransform&&(j.gradientTransform=new $e,_(z.gradientTransform,j.gradientTransform)),B.type==="linearGradient")j.x1=z.x1!==void 0?de(z.x1):0,j.y1=z.y1!==void 0?de(z.y1):0,j.x2=z.x2!==void 0?de(z.x2):J==="objectBoundingBox"?1:0,j.y2=z.y2!==void 0?de(z.y2):0;else{let ve=J==="objectBoundingBox"?.5:0,W=J==="objectBoundingBox"?.5:0;j.cx=z.cx!==void 0?de(z.cx):ve,j.cy=z.cy!==void 0?de(z.cy):ve,j.r=z.r!==void 0?de(z.r):W,j.fx=z.fx!==void 0?de(z.fx):j.cx,j.fy=z.fy!==void 0?de(z.fy):j.cy}ee[L]=j}}function y(T,U){U=Object.assign({},U);let I={};if(T.hasAttribute("class")){let L=T.getAttribute("class").split(/\s/).filter(Boolean).map(B=>B.trim());for(let B=0;B<L.length;B++)I=Object.assign(I,oe.get("."+L[B]))}T.hasAttribute("id")&&(I=Object.assign(I,oe.get("#"+T.getAttribute("id"))));function G(L,B,z){z===void 0&&(z=function(j){return j}),T.hasAttribute(L)&&(U[B]=z(T.getAttribute(L))),I[L]&&(U[B]=z(I[L])),T.style&&T.style[L]!==""&&(U[B]=z(T.style[L]))}function ge(L){return Math.max(0,Math.min(1,v(L)))}function _e(L){return Math.max(0,v(L))}return G("color","color"),G("fill","fill"),G("fill-opacity","fillOpacity",ge),G("fill-rule","fillRule"),G("opacity","opacity",ge),G("stroke","stroke"),G("stroke-opacity","strokeOpacity",ge),G("stroke-width","strokeWidth",_e),G("stroke-linejoin","strokeLineJoin"),G("stroke-linecap","strokeLineCap"),G("stroke-miterlimit","strokeMiterLimit",_e),G("visibility","visibility"),G("display","display"),U}function g(T,U){return T-(U-T)}function m(T,U,I){if(typeof T!="string")throw new TypeError("Invalid input: "+typeof T);let G={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ge=0,_e=1,L=2,B=3,z=ge,J=!0,j="",de="",ve=[];function W(lt,ot,ft){let Ae=new SyntaxError('Unexpected character "'+lt+'" at index '+ot+".");throw Ae.partial=ft,Ae}function k(){j!==""&&(de===""?ve.push(Number(j)):ve.push(Number(j)*Math.pow(10,Number(de)))),j="",de=""}let Se,O=T.length;for(let lt=0;lt<O;lt++){if(Se=T[lt],Array.isArray(U)&&U.includes(ve.length%I)&&G.FLAGS.test(Se)){z=_e,j=Se,k();continue}if(z===ge){if(G.WHITESPACE.test(Se))continue;if(G.DIGIT.test(Se)||G.SIGN.test(Se)){z=_e,j=Se;continue}if(G.POINT.test(Se)){z=L,j=Se;continue}G.COMMA.test(Se)&&(J&&W(Se,lt,ve),J=!0)}if(z===_e){if(G.DIGIT.test(Se)){j+=Se;continue}if(G.POINT.test(Se)){j+=Se,z=L;continue}if(G.EXP.test(Se)){z=B;continue}G.SIGN.test(Se)&&j.length===1&&G.SIGN.test(j[0])&&W(Se,lt,ve)}if(z===L){if(G.DIGIT.test(Se)){j+=Se;continue}if(G.EXP.test(Se)){z=B;continue}G.POINT.test(Se)&&j[j.length-1]==="."&&W(Se,lt,ve)}if(z===B){if(G.DIGIT.test(Se)){de+=Se;continue}if(G.SIGN.test(Se)){if(de===""){de+=Se;continue}de.length===1&&G.SIGN.test(de)&&W(Se,lt,ve)}}G.WHITESPACE.test(Se)?(k(),z=ge,J=!1):G.COMMA.test(Se)?(k(),z=ge,J=!0):G.SIGN.test(Se)?(k(),z=_e,j=Se):G.POINT.test(Se)?(k(),z=L,j=Se):W(Se,lt,ve)}return k(),ve}let A=["mm","cm","in","pt","pc","px"],E={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(T){let U="px";if(typeof T=="string"||T instanceof String)for(let G=0,ge=A.length;G<ge;G++){let _e=A[G];if(T.endsWith(_e)){U=_e,T=T.substring(0,T.length-_e.length);break}}let I;return U==="px"&&t.defaultUnit!=="px"?I=E.in[t.defaultUnit]/t.defaultDPI:(I=E[U][t.defaultUnit],I<0&&(I=E[U].in*t.defaultDPI)),I*parseFloat(T)}function R(T){if(!(T.hasAttribute("transform")||T.nodeName==="use"&&(T.hasAttribute("x")||T.hasAttribute("y"))))return null;let U=x(T);return re.length>0&&U.premultiply(re[re.length-1]),Te.copy(U),re.push(U),U}function x(T){let U=new $e;if(T.nodeName==="use"&&(T.hasAttribute("x")||T.hasAttribute("y"))){let I=v(T.getAttribute("x")||0),G=v(T.getAttribute("y")||0);U.makeTranslation(I,G)}return T.hasAttribute("transform")&&_(T.getAttribute("transform"),U),U}function _(T,U){let I=X,G=T.split(")");for(let ge=G.length-1;ge>=0;ge--){let _e=G[ge].trim();if(_e==="")continue;let L=_e.indexOf("("),B=_e.length;if(L>0&&L<B){let z=_e.slice(ge>0&&_e[0]===","?1:0,L).trim(),J=m(_e.slice(L+1));switch(I.identity(),z){case"translate":if(J.length>=1){let j=J[0],de=0;J.length>=2&&(de=J[1]),I.makeTranslation(j,de)}break;case"rotate":if(J.length>=1){let j=0,de=0,ve=0;j=J[0]*Math.PI/180,J.length>=3&&(de=J[1],ve=J[2]),pe.makeTranslation(-de,-ve),be.makeRotation(j),De.multiplyMatrices(be,pe),pe.makeTranslation(de,ve),I.multiplyMatrices(pe,De)}break;case"scale":if(J.length>=1){let j=J[0],de=j;J.length>=2&&(de=J[1]),I.makeScale(j,de)}break;case"skewX":J.length===1&&I.set(1,Math.tan(J[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":J.length===1&&I.set(1,0,0,Math.tan(J[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":J.length===6&&I.set(J[0],J[2],J[4],J[1],J[3],J[5],0,0,1);break}U.premultiply(I)}}return U}function Q(T,U){function I(L){ue.set(L.x,L.y,1).applyMatrix3(U),L.set(ue.x,ue.y)}function G(L){let B=L.xRadius,z=L.yRadius,J=Math.cos(L.aRotation),j=Math.sin(L.aRotation),de=new C(B*J,B*j,0),ve=new C(-z*j,z*J,0),W=de.applyMatrix3(U),k=ve.applyMatrix3(U),Se=X.set(W.x,k.x,0,W.y,k.y,0,0,0,1),O=pe.copy(Se).invert(),ft=be.copy(O).transpose().multiply(O).elements,Ae=$(ft[0],ft[1],ft[4]),tt=Math.sqrt(Ae.rt1),Ge=Math.sqrt(Ae.rt2);if(L.xRadius=1/tt,L.yRadius=1/Ge,L.aRotation=Math.atan2(Ae.sn,Ae.cs),!((L.aEndAngle-L.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let w=pe.set(tt,0,0,0,Ge,0,0,0,1),M=be.set(Ae.cs,Ae.sn,0,-Ae.sn,Ae.cs,0,0,0,1),Z=w.multiply(M).multiply(Se),Qe=Me=>{let{x:we,y:Ce}=new C(Math.cos(Me),Math.sin(Me),0).applyMatrix3(Z);return Math.atan2(Ce,we)};L.aStartAngle=Qe(L.aStartAngle),L.aEndAngle=Qe(L.aEndAngle),F(U)&&(L.aClockwise=!L.aClockwise)}}function ge(L){let B=H(U),z=K(U);L.xRadius*=B,L.yRadius*=z;let J=B>Number.EPSILON?Math.atan2(U.elements[1],U.elements[0]):Math.atan2(-U.elements[3],U.elements[4]);L.aRotation+=J,F(U)&&(L.aStartAngle*=-1,L.aEndAngle*=-1,L.aClockwise=!L.aClockwise)}let _e=T.subPaths;for(let L=0,B=_e.length;L<B;L++){let J=_e[L].curves;for(let j=0;j<J.length;j++){let de=J[j];de.isLineCurve?(I(de.v1),I(de.v2)):de.isCubicBezierCurve?(I(de.v0),I(de.v1),I(de.v2),I(de.v3)):de.isQuadraticBezierCurve?(I(de.v0),I(de.v1),I(de.v2)):de.isEllipseCurve&&(Ke.set(de.aX,de.aY),I(Ke),de.aX=Ke.x,de.aY=Ke.y,P(U)?G(de):ge(de))}}}function F(T){let U=T.elements;return U[0]*U[4]-U[1]*U[3]<0}function P(T){let U=T.elements,I=U[0]*U[3]+U[1]*U[4];if(I===0)return!1;let G=H(T),ge=K(T);return Math.abs(I/(G*ge))>Number.EPSILON}function H(T){let U=T.elements;return Math.sqrt(U[0]*U[0]+U[1]*U[1])}function K(T){let U=T.elements;return Math.sqrt(U[3]*U[3]+U[4]*U[4])}function N(T){let U=T.elements,I=U[0]*U[4]-U[1]*U[3];return Math.sqrt(Math.abs(I))}function $(T,U,I){let G,ge,_e,L,B,z=T+I,J=T-I,j=Math.sqrt(J*J+4*U*U);return z>0?(G=.5*(z+j),B=1/G,ge=T*B*I-U*B*U):z<0?ge=.5*(z-j):(G=.5*j,ge=-.5*j),J>0?_e=J+j:_e=J-j,Math.abs(_e)>2*Math.abs(U)?(B=-2*U/_e,L=1/Math.sqrt(1+B*B),_e=B*L):Math.abs(U)===0?(_e=1,L=0):(B=-.5*_e/U,_e=1/Math.sqrt(1+B*B),L=B*_e),J>0&&(B=_e,_e=-L,L=B),{rt1:G,rt2:ge,cs:_e,sn:L}}let te=[],oe=new Map,ee=Object.create(null),re=[],X=new $e,pe=new $e,be=new $e,De=new $e,Ke=new he,ue=new C,Te=new $e,Ne=new DOMParser().parseFromString(e,"image/svg+xml");return p(Ne),Ne.querySelectorAll("style").forEach(r),n(Ne.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:te,gradients:ee,xml:Ne.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=Pf.exec(t.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=O2(o,e)}let a=new Vn({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Ht,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Pf.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Vn({color:new ke().setStyle(t.stroke,Wa),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Ht,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,a,o)===0)return null;let l=new zt;return l.setAttribute("position",new ut(r,3)),l.setAttribute("normal",new ut(a,3)),l.setAttribute("uv",new ut(o,2)),l}static pointsToStrokeWithBuffers(e,t,n,s,r,a,o,l){let c=new he,h=new he,u=new he,d=new he,f=new he,p=new he,y=new he,g=new he,m=new he,A=new he,E=new he,v=new he,R=new he,x=new he,_=new he,Q=new he,F=new he;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,e=L(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<s)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new he(e[0].x+s,e[0].y)]);let H=e.length;if(H<2)return 0;let K=e[0].equals(e[H-1]),N,$=e[0],te,oe=t.strokeWidth/2,ee=1/(H-1),re=0,X,pe,be,De,Ke=!1,ue=0,Te=l*3,Ne=l*2;Ze(e[0],e[1],c).multiplyScalar(oe),g.copy(e[0]).sub(c),m.copy(e[0]).add(c),A.copy(g),E.copy(m);for(let B=1;B<H;B++){N=e[B],B===H-1?K?te=e[1]:te=void 0:te=e[B+1];let z=c;if(Ze($,N,z),u.copy(z).multiplyScalar(oe),v.copy(N).sub(u),R.copy(N).add(u),X=re+ee,pe=!1,te!==void 0){Ze(N,te,h),u.copy(h).multiplyScalar(oe),x.copy(N).sub(u),_.copy(N).add(u),be=!0,u.subVectors(te,$),z.dot(u)<0&&(be=!1),B===1&&(Ke=be),u.subVectors(te,N),u.normalize();let J=Math.abs(z.dot(u));if(J>Number.EPSILON){let j=oe/J;u.multiplyScalar(-j),d.subVectors(N,$),f.copy(d).setLength(j).add(u),Q.copy(f).negate();let de=f.length(),ve=d.length();d.divideScalar(ve),p.subVectors(te,N);let W=p.length();if(p.divideScalar(W),-d.dot(Q)<ve&&p.dot(Q)<W&&(pe=!0),F.copy(f).add(N),Q.add(N),pe){let k=be?m:g,Se=(F.x-k.x)*(Q.y-k.y)-(F.y-k.y)*(Q.x-k.x);(be&&Se<0||!be&&Se>0)&&Q.copy(k)}switch(De=!1,pe?be?(_.copy(Q),R.copy(Q)):(x.copy(Q),v.copy(Q)):I(),t.strokeLineJoin){case"bevel":G(be,pe,X);break;case"round":ge(be,pe),be?U(N,v,x,X,0):U(N,_,R,X,1);break;default:let k=oe*t.strokeMiterLimit/de;if(k<1)if(t.strokeLineJoin!=="miter-clip"){G(be,pe,X);break}else ge(be,pe),be?(p.subVectors(F,v).multiplyScalar(k).add(v),y.subVectors(F,x).multiplyScalar(k).add(x),T(v,X,0),T(p,X,0),T(N,X,.5),T(N,X,.5),T(p,X,0),T(y,X,0),T(N,X,.5),T(y,X,0),T(x,X,0)):(p.subVectors(F,R).multiplyScalar(k).add(R),y.subVectors(F,_).multiplyScalar(k).add(_),T(R,X,1),T(N,X,.5),T(p,X,1),T(N,X,.5),T(y,X,1),T(p,X,1),T(N,X,.5),T(_,X,1),T(y,X,1));else pe?(be?(T(m,re,1),T(g,re,0),T(F,X,0),T(m,re,1),T(F,X,0),T(Q,X,1)):(T(m,re,1),T(g,re,0),T(F,X,1),T(g,re,0),T(Q,X,0),T(F,X,1)),be?x.copy(F):_.copy(F)):be?(T(v,X,0),T(F,X,0),T(N,X,.5),T(N,X,.5),T(F,X,0),T(x,X,0)):(T(R,X,1),T(N,X,.5),T(F,X,1),T(N,X,.5),T(_,X,1),T(F,X,1)),De=!0;break}}else I()}else I();!K&&B===H-1&&_e(e[0],A,E,be,!0,re),re=X,$=N,g.copy(x),m.copy(_)}if(!K)_e(N,v,R,be,!1,X);else if(pe&&r){let B=F,z=Q;Ke!==be&&(B=Q,z=F),be?(De||Ke)&&(z.toArray(r,0),z.toArray(r,9),De&&B.toArray(r,3)):(De||!Ke)&&(z.toArray(r,3),z.toArray(r,9),De&&B.toArray(r,0))}if(r){let B=[new he,new he,new he],z=l*3;for(let J=z;J<Te;J+=9)B[0].set(r[J],r[J+1]),B[1].set(r[J+3],r[J+4]),B[2].set(r[J+6],r[J+7]),bi.area(B)<0&&(r[J+3]=B[0].x,r[J+4]=B[0].y)}return ue;function Ze(B,z,J){return J.subVectors(z,B),J.set(-J.y,J.x).normalize()}function T(B,z,J){r&&(r[Te]=B.x,r[Te+1]=B.y,r[Te+2]=0,a&&(a[Te]=0,a[Te+1]=0,a[Te+2]=1),Te+=3,o&&(o[Ne]=z,o[Ne+1]=J,Ne+=2)),ue+=3}function U(B,z,J,j,de){c.copy(z).sub(B).normalize(),h.copy(J).sub(B).normalize();let ve=Math.PI,W=c.dot(h);Math.abs(W)<1&&(ve=Math.abs(Math.acos(W))),ve/=n,u.copy(z);for(let k=0,Se=n-1;k<Se;k++)d.copy(u).rotateAround(B,ve),T(u,j,de),T(d,j,de),T(B,j,.5),u.copy(d);T(u,j,de),T(J,j,de),T(B,j,.5)}function I(){T(m,re,1),T(g,re,0),T(v,X,0),T(m,re,1),T(v,X,0),T(R,X,1)}function G(B,z,J){z?B?(T(m,re,1),T(g,re,0),T(v,X,0),T(m,re,1),T(v,X,0),T(Q,X,1),T(v,J,0),T(x,J,0),T(Q,J,.5)):(T(m,re,1),T(g,re,0),T(R,X,1),T(g,re,0),T(Q,X,0),T(R,X,1),T(R,J,1),T(Q,J,0),T(_,J,1)):B?(T(v,J,0),T(x,J,0),T(N,J,.5)):(T(R,J,1),T(N,J,.5),T(_,J,1))}function ge(B,z){z&&(B?(T(m,re,1),T(g,re,0),T(v,X,0),T(m,re,1),T(v,X,0),T(Q,X,1),T(v,re,0),T(N,X,.5),T(Q,X,1),T(N,X,.5),T(x,re,0),T(Q,X,1)):(T(m,re,1),T(g,re,0),T(R,X,1),T(g,re,0),T(Q,X,0),T(R,X,1),T(R,re,1),T(Q,X,0),T(N,X,.5),T(N,X,.5),T(Q,X,0),T(_,re,1)))}function _e(B,z,J,j,de,ve){switch(t.strokeLineCap){case"round":de?U(B,J,z,ve,.5):U(B,z,J,ve,.5);break;case"square":if(de)c.subVectors(z,B),h.set(c.y,-c.x),u.addVectors(c,h).add(B),d.subVectors(h,c).add(B),j?(u.toArray(r,3),d.toArray(r,0),d.toArray(r,9)):(u.toArray(r,3),o[7]===1?d.toArray(r,9):u.toArray(r,9),d.toArray(r,0));else{c.subVectors(J,B),h.set(c.y,-c.x),u.addVectors(c,h).add(B),d.subVectors(h,c).add(B);let W=r.length;j?(u.toArray(r,W-3),d.toArray(r,W-6),d.toArray(r,W-12)):(d.toArray(r,W-6),u.toArray(r,W-3),d.toArray(r,W-12))}break;default:break}}function L(B){let z=!1;for(let j=1,de=B.length-1;j<de;j++)if(B[j].distanceTo(B[j+1])<s){z=!0;break}if(!z)return B;let J=[];J.push(B[0]);for(let j=1,de=B.length-1;j<de;j++)B[j].distanceTo(B[j+1])>=s&&J.push(B[j]);return J.push(B[B.length-1]),J}}},Rf=/^\s*currentcolor\s*$/i,Pf=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function O2(i,e,t=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=e.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=z2(e,n),r===null))return null;function a(u,d,f){f.set(u,d,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=t,o.height=1;let u=o.getContext("2d"),d=u.createLinearGradient(0,0,t,0);If(d,i.stops),u.fillStyle=d,u.fillRect(0,0,t,1);let f=new C,p=new C;a(i.x1,i.y1,f),a(i.x2,i.y2,p);let y=p.x-f.x,g=p.y-f.y,m=y*y+g*g||1e-20,A=y/m,E=g/m,v=-(A*f.x+E*f.y);l=new $e().set(A,E,v,0,0,.5,0,0,1)}else{let{cx:u,cy:d,fx:f,fy:p,r:y}=i;if(y<=0)return null;o.width=t,o.height=t;let g=o.getContext("2d"),m=u-y,A=d-y,E=2*y,v=t/E;g.setTransform(v,0,0,v,-m*v,-A*v);let R=g.createRadialGradient(f,p,0,u,d,y);If(R,i.stops),g.fillStyle=R,g.fillRect(m,A,E,E);let x=n?n.clone():new $e;if(s&&x.multiply(new $e().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&x.multiply(i.gradientTransform),x.determinant()===0)return null;l=new $e().set(1/E,0,-m/E,0,1/E,-A/E,0,0,1).multiply(x.invert())}let c=new ci(o);c.colorSpace=Wa,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?hr:i.spreadMethod==="repeat"?rs:Yn;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=fn),c}function z2(i,e){let t=e?e.clone().invert():null,n=new he,s=new Ar;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function If(i,e){let t=new ke;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,Wa);let r=/rgb\(([^)]+)\)/.exec(t.getStyle(Wa));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Yh={upm:1e3,d:{A:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322Z",594],B:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H306Q389 0 448 58Q506 117 506 200Q506 282 447 341Q441 348 433 354Q475 403 475 470Q475 547 421 601Q367 655 291 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 286H306Q342 286 367 260Q392 235 392 200Q392 164 367 138Q342 113 306 113H177ZM291 399H177V541H291Q320 541 340 520Q361 500 361 470Q361 441 340 420Q320 399 291 399Z",526],C:["M462 458Q465 454 469 450Q473 446 478 442Q482 439 488 437Q493 435 498 434Q504 433 510 433Q515 433 520 434Q526 435 531 437Q536 439 540 442Q545 446 549 450Q553 453 556 458Q559 463 562 468Q564 473 565 478Q566 484 566 490Q566 495 565 500Q564 506 562 511Q560 516 556 521Q514 584 455 619Q394 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q189 0 324 0Q394 0 455 36Q514 70 556 133Q560 138 562 143Q564 148 565 154Q566 159 566 165Q566 171 565 176Q564 182 562 187Q559 192 556 196Q553 201 549 205Q545 209 540 212Q536 215 531 218Q526 220 520 221Q515 222 510 222Q504 222 498 220Q493 219 488 217Q482 215 478 212Q473 209 469 205Q465 201 462 196Q407 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q407 541 462 458Z",552],D:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H291Q426 0 522 96Q618 192 618 328Q618 463 522 559Q426 655 291 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 113V541H291Q379 541 442 478Q504 416 504 328Q504 239 442 176Q379 113 291 113Z",625],E:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q450 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q450 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q373 278 378 279Q384 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q422 318 424 324Q425 329 425 335Q425 341 424 346Q422 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q384 390 378 391Q373 392 368 392H177V541Z",462],F:["M407 541Q412 541 418 542Q423 543 428 546Q433 548 438 551Q443 554 447 558Q451 562 454 566Q457 571 459 576Q461 581 462 586Q463 592 463 598Q463 603 462 608Q461 614 459 620Q457 625 454 630Q451 634 447 638Q443 642 438 645Q433 648 428 650Q423 652 418 654Q412 655 407 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V263H352Q358 263 364 264Q369 265 374 267Q379 269 384 272Q389 276 392 280Q396 283 400 288Q403 293 405 298Q407 303 408 308Q409 314 409 320Q409 325 408 330Q407 336 405 341Q403 346 400 351Q396 356 392 360Q389 364 384 367Q379 370 374 372Q369 374 364 375Q358 376 352 376H177V541Z",447],G:["M455 465Q458 460 462 456Q467 452 472 449Q476 446 481 444Q486 442 492 442Q497 441 503 441Q509 441 514 442Q519 443 524 446Q530 448 534 451Q539 454 542 458Q546 462 549 467Q552 472 554 477Q556 482 557 488Q558 493 558 498Q558 504 557 510Q556 515 554 520Q551 526 548 530Q460 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q189 0 324 0Q444 0 517 85Q589 168 589 304Q589 310 588 316Q587 321 585 326Q583 331 580 336Q577 340 573 344Q569 348 564 351Q559 354 554 356Q549 359 544 360Q538 361 532 361H355Q349 361 344 360Q338 359 333 356Q328 354 323 351Q318 348 314 344Q311 340 308 336Q304 331 302 326Q300 321 299 316Q298 310 298 304Q298 299 299 294Q300 288 302 282Q304 277 308 272Q311 268 314 264Q318 260 323 257Q328 254 333 252Q338 250 344 248Q349 247 355 247H471Q461 194 432 160Q392 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q401 541 455 465Z",590],H:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V278H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q448 21 452 17Q455 13 460 10Q465 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q536 21 539 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V598Q548 603 547 608Q546 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 523 645Q518 648 513 650Q508 652 502 654Q497 655 492 655Q486 655 480 654Q475 652 470 650Q465 648 460 645Q455 642 452 638Q448 634 444 630Q441 625 439 620Q437 614 436 608Q435 603 435 598V392H177Z",612],I:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57Z",239],J:["M339 598Q339 603 338 608Q337 614 334 620Q332 625 329 630Q326 634 322 638Q318 642 314 645Q309 648 304 650Q299 652 294 654Q288 655 282 655Q277 655 272 654Q266 652 260 650Q255 648 250 645Q246 642 242 638Q238 634 235 630Q232 625 230 620Q228 614 226 608Q225 603 225 598V196Q225 113 162 113Q110 113 97 157Q95 163 92 168Q90 173 86 177Q83 181 79 185Q75 189 70 192Q65 194 60 196Q54 197 48 198Q43 199 38 198Q32 198 26 196Q21 195 16 192Q12 190 8 186Q3 183 0 178Q-4 174 -7 169Q-10 164 -12 159Q-13 154 -14 148Q-15 143 -14 138Q-14 132 -12 126Q5 66 52 33Q98 0 162 0Q244 0 292 56Q339 108 339 196Z",392],K:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V242L236 303L421 25Q424 21 428 17Q432 13 436 10Q441 6 446 4Q452 2 458 1Q463 0 468 0Q474 0 480 1Q485 2 490 4Q495 6 500 10Q505 13 508 17Q512 21 516 26Q519 30 521 35Q523 40 524 46Q525 51 525 56Q525 62 524 68Q523 73 521 78Q519 84 516 88L317 386L486 558Q490 562 493 567Q496 572 498 577Q500 582 501 588Q502 593 502 598Q502 604 501 610Q500 615 498 620Q495 625 492 630Q489 635 485 638Q481 642 476 645Q471 648 466 650Q461 653 456 654Q450 655 444 655Q439 655 434 654Q428 652 423 650Q418 648 414 645Q409 642 405 638L210 438Q207 436 204 433Q201 430 198 426L177 405Z",509],L:["M177 598Q177 603 176 608Q175 614 173 620Q171 625 168 630Q165 634 161 638Q157 642 152 645Q147 648 142 650Q137 652 132 654Q126 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H399Q404 0 410 1Q415 2 420 4Q426 6 430 10Q435 13 439 17Q443 21 446 26Q449 30 451 35Q453 40 454 46Q456 51 456 56Q456 62 454 68Q453 73 451 78Q449 84 446 88Q443 93 439 97Q435 101 430 104Q426 107 420 109Q415 111 410 112Q404 113 399 113H177Z",439],M:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V419L298 248Q302 244 306 240Q310 236 314 233Q319 230 324 228Q330 226 336 225Q341 224 346 224Q352 224 358 226Q363 227 368 229Q373 231 377 235Q385 240 391 248L512 419V57Q512 51 513 46Q514 40 516 35Q519 30 522 26Q525 21 529 17Q533 13 538 10Q542 6 547 4Q552 2 558 1Q563 0 568 0Q574 0 580 1Q585 2 590 4Q596 6 600 10Q605 13 609 17Q613 21 616 26Q619 30 621 35Q623 40 624 46Q626 51 626 57V598Q626 612 620 624Q613 636 602 644Q597 647 592 650Q587 652 582 653Q576 654 570 654Q565 655 560 654Q554 653 548 651Q543 649 538 646Q534 643 530 639Q526 635 523 631L345 379L167 631Q159 642 146 648Q134 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598Z",687],N:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V412L437 25Q440 20 444 16Q448 13 452 10Q457 6 462 4Q467 2 472 1Q478 0 484 0Q490 0 496 1Q501 2 506 4Q511 7 515 10Q527 18 534 30Q541 43 541 57V598Q541 603 540 608Q538 614 536 620Q534 625 531 630Q528 634 524 638Q520 642 516 645Q511 648 506 650Q500 652 494 654Q489 655 484 655Q478 655 472 654Q467 652 462 650Q457 648 452 645Q448 642 444 638Q440 634 437 630Q434 625 432 620Q429 614 428 608Q427 603 427 598V243L168 630Q160 641 148 648Q135 655 120 655Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598Z",604],O:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",655],P:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V247H298Q383 247 442 307Q502 367 502 451Q502 535 442 595Q383 655 298 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 361V541H298Q336 541 362 514Q388 488 388 451Q388 414 362 388Q336 361 298 361Z",488],Q:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q409 0 476 36L521 -8Q525 -11 530 -14Q535 -17 540 -19Q545 -21 550 -22Q556 -23 562 -23Q567 -23 572 -22Q578 -21 584 -18Q589 -16 594 -13Q598 -10 602 -6Q605 -1 608 4Q611 8 613 13Q615 18 616 24Q617 29 617 35Q617 41 616 46Q614 52 612 57Q610 62 606 66Q603 71 599 75L565 107Q648 200 648 327ZM535 327Q535 245 483 185L453 214Q448 218 444 221Q439 224 434 226Q429 228 424 229Q418 230 412 230Q406 229 400 228Q395 227 390 224Q385 222 380 219Q376 216 372 212Q368 208 366 203Q363 198 361 193Q359 188 358 182Q357 177 357 172Q357 166 358 160Q359 155 362 150Q364 144 367 140Q370 135 374 132L385 121Q358 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",669],R:["M64 57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0Q126 0 132 1Q137 2 142 4Q147 6 152 10Q157 13 161 17Q165 21 168 26Q171 30 173 35Q175 40 176 46Q177 51 177 57V247H261L422 24Q426 19 430 15Q434 11 438 8Q443 6 448 4Q454 2 460 1Q465 0 470 0Q476 0 482 2Q487 3 492 5Q497 7 502 10Q506 14 510 18Q514 22 517 27Q520 32 522 37Q523 42 524 48Q525 53 525 58Q525 64 524 70Q522 75 520 80Q518 85 514 90L387 267Q417 282 442 307Q502 367 502 451Q502 535 442 595Q383 655 298 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598ZM177 361V541H298Q336 541 362 514Q388 488 388 451Q388 414 362 388Q336 361 298 361Z",533],S:["M328 478Q331 474 334 470Q338 465 342 462Q346 458 351 455Q356 452 362 450Q367 449 372 448Q378 448 384 448Q389 449 394 450Q400 452 405 455Q410 458 414 462Q418 465 422 469Q425 473 428 478Q431 483 432 488Q434 494 434 500Q435 505 434 510Q434 516 432 522Q431 527 428 532Q398 589 346 621Q292 655 227 655Q139 655 82 603Q24 550 24 466Q24 377 95 328Q134 301 217 280Q286 261 312 243Q337 226 337 196Q337 160 311 138Q281 113 231 113Q144 113 112 181Q110 186 106 190Q103 195 99 199Q95 203 90 206Q86 209 80 210Q75 212 70 213Q64 214 58 214Q53 214 48 212Q42 211 37 208Q32 206 28 203Q23 200 19 196Q15 191 12 186Q10 182 8 176Q6 171 5 166Q4 160 4 154Q5 149 6 144Q7 138 10 133Q40 68 98 34Q155 0 231 0Q322 0 383 51Q450 106 450 196Q450 286 377 337Q335 366 245 390Q181 406 159 421Q137 436 137 466Q137 500 159 519Q183 541 227 541Q295 541 328 478Z",460],T:["M42 655Q37 655 32 654Q26 652 21 650Q16 648 11 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566Q-2 562 2 558Q6 554 11 551Q16 548 21 546Q26 543 32 542Q37 541 42 541H179V57Q179 51 180 46Q181 40 183 35Q185 30 188 26Q192 21 196 17Q200 13 204 10Q209 6 214 4Q219 2 224 1Q230 0 236 0Q241 0 246 1Q252 2 258 4Q263 6 268 10Q272 13 276 17Q280 21 283 26Q286 30 288 35Q290 40 291 46Q292 51 292 57V541H429Q435 541 440 542Q446 543 451 546Q456 548 460 551Q465 554 469 558Q473 562 476 566Q479 571 482 576Q484 581 485 586Q486 592 486 598Q486 603 485 608Q484 614 482 620Q479 625 476 630Q473 634 469 638Q465 642 460 645Q456 648 451 650Q446 652 440 654Q435 655 429 655Z",471],U:["M162 598Q162 603 161 608Q160 614 158 620Q156 625 153 630Q150 634 146 638Q142 642 137 645Q132 648 127 650Q122 652 116 654Q111 655 106 655Q100 655 94 654Q89 652 84 650Q79 648 74 645Q69 642 65 638Q61 634 58 630Q55 625 53 620Q51 614 50 608Q49 603 49 598V250Q49 146 122 73Q195 0 298 0Q402 0 476 73Q549 146 549 250V598Q549 603 548 608Q547 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 524 645Q519 648 514 650Q509 652 504 654Q498 655 492 655Q487 655 482 654Q476 652 470 650Q465 648 460 645Q456 642 452 638Q448 634 445 630Q442 625 440 620Q438 614 436 608Q435 603 435 598V250Q435 193 395 153Q355 113 298 113Q242 113 202 153Q162 193 162 250Z",595],V:["M95 618Q93 624 90 628Q87 633 84 637Q80 641 76 644Q71 647 66 650Q60 652 54 653Q49 654 44 654Q38 655 32 654Q27 653 22 651Q17 649 12 646Q7 643 3 639Q-1 635 -4 630Q-7 626 -10 621Q-12 616 -13 610Q-14 605 -14 600Q-14 594 -13 588Q-12 583 -10 577L198 36Q200 31 203 26Q206 22 210 18Q214 14 218 10Q223 7 228 5Q233 3 238 2Q244 0 250 0Q255 0 260 1Q266 2 272 4Q283 8 292 16Q300 25 304 36L513 577Q515 583 516 588Q517 594 516 600Q516 605 515 610Q514 616 512 621Q510 626 506 630Q503 635 499 639Q495 643 490 646Q486 649 480 651Q475 653 470 654Q464 655 458 654Q453 654 448 653Q442 652 437 650Q432 647 428 644Q423 641 419 637Q415 633 412 628Q409 624 407 618L251 214Z",502],W:["M101 613Q100 619 98 624Q95 629 92 634Q88 638 84 642Q79 645 74 648Q69 650 64 652Q59 654 54 654Q48 655 42 654Q37 654 32 652Q26 651 21 648Q16 646 12 642Q7 639 4 634Q0 630 -3 626Q-6 621 -8 616Q-9 610 -10 604Q-10 599 -10 594Q-9 588 -8 582L147 41Q148 36 150 31Q153 26 156 22Q160 17 164 14Q169 10 174 7Q179 4 184 2Q189 1 194 0Q200 0 206 0Q212 1 217 2Q231 6 241 16Q251 26 255 40L364 380L472 40Q474 34 476 29Q479 24 482 20Q486 16 490 12Q495 9 500 6Q505 4 510 2Q516 1 522 0Q527 0 532 0Q538 1 543 3Q557 7 567 17Q577 27 581 41L735 582Q737 588 738 594Q738 599 737 604Q736 610 734 616Q733 621 730 626Q728 630 724 634Q720 639 716 642Q712 646 707 648Q702 651 696 652Q691 654 686 654Q680 655 674 654Q669 654 664 652Q658 650 653 648Q648 645 644 642Q640 638 636 634Q633 629 630 624Q628 619 626 613L523 253L418 584Q414 597 404 607Q394 617 381 621Q376 623 370 624Q365 624 359 624Q353 623 348 622Q343 620 338 618Q333 615 328 612Q324 608 320 604Q317 599 314 594Q311 589 310 584L204 253Z",727],X:["M104 630Q101 634 97 638Q93 642 88 645Q84 648 79 650Q74 652 68 654Q63 655 58 655Q52 655 46 654Q41 652 36 650Q30 648 26 645Q21 642 17 638Q13 634 10 630Q7 625 5 620Q3 614 2 608Q0 603 0 598Q1 592 2 586Q3 581 5 576Q7 571 10 566L171 327L10 88Q7 84 5 78Q3 73 2 68Q1 62 0 56Q0 51 2 46Q3 40 5 35Q7 30 10 26Q13 21 17 17Q21 13 26 10Q30 7 36 4Q41 2 46 1Q52 0 58 0Q63 0 68 1Q74 2 79 4Q84 6 88 10Q93 13 97 16Q101 20 104 25L239 226L373 25Q377 20 381 16Q385 13 390 10Q394 6 399 4Q404 2 410 1Q415 0 420 0Q426 0 432 1Q437 2 442 4Q448 7 452 10Q457 13 461 17Q465 21 468 26Q471 30 473 35Q475 40 476 46Q477 51 477 56Q477 62 476 68Q475 73 473 78Q471 84 468 88L307 327L468 566Q471 571 473 576Q475 581 476 586Q477 592 477 598Q477 603 476 608Q475 614 473 620Q471 625 468 630Q465 634 461 638Q457 642 452 645Q448 648 442 650Q437 652 432 654Q426 655 420 655Q415 655 410 654Q404 652 399 650Q394 648 390 645Q385 642 381 638Q377 634 373 630L239 429Z",478],Y:["M89 630Q86 634 82 638Q78 642 74 645Q69 648 64 650Q59 653 54 654Q48 655 42 655Q37 655 32 654Q26 652 20 650Q15 648 10 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566L179 294V57Q179 51 180 46Q181 40 183 35Q185 30 188 26Q192 21 196 17Q200 13 204 10Q209 6 214 4Q219 2 224 1Q230 0 236 0Q241 0 246 1Q252 2 258 4Q263 6 268 10Q272 13 276 17Q280 21 283 26Q286 30 288 35Q290 40 291 46Q292 51 292 57V294L476 566Q479 571 481 576Q483 581 484 586Q486 592 486 598Q486 603 485 608Q484 614 482 620Q479 625 476 630Q473 634 469 638Q465 642 460 645Q456 648 451 650Q446 652 440 654Q435 655 430 655Q424 655 418 654Q413 653 408 650Q402 648 398 645Q393 642 389 638Q385 634 382 630L236 413Z",471],Z:["M50 655Q45 655 40 654Q34 652 28 650Q23 648 18 645Q14 642 10 638Q6 634 3 630Q0 625 -2 620Q-4 614 -6 608Q-7 603 -7 598Q-7 592 -6 586Q-4 581 -2 576Q0 571 3 566Q6 562 10 558Q14 554 18 551Q23 548 28 546Q34 543 40 542Q45 541 50 541H299L-5 88Q-8 84 -10 78Q-12 73 -13 68Q-14 62 -14 56Q-14 51 -13 46Q-12 40 -10 35Q-8 30 -5 26Q-2 21 2 17Q6 13 11 10Q25 0 42 0H414Q419 0 424 1Q430 2 435 4Q440 6 445 10Q450 13 454 17Q458 21 461 26Q464 30 466 35Q468 40 469 46Q470 51 470 56Q470 62 469 68Q468 73 466 78Q464 84 461 88Q458 93 454 97Q450 101 445 104Q440 107 435 109Q430 111 424 112Q419 113 414 113H149L453 566Q463 581 463 598Q463 603 462 608Q460 614 458 620Q456 625 453 630Q450 634 446 638Q442 642 438 645Q433 648 428 650Q422 652 416 654Q411 655 406 655Z",456],a:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",553],b:["M553 250Q553 354 480 427Q406 500 303 500Q226 500 166 460V706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q163 38 164 41Q225 0 303 0Q406 0 480 73Q553 146 553 250ZM399 347Q439 307 439 250Q439 193 399 153Q359 113 302 113Q246 113 206 153Q166 193 166 250Q166 307 206 347Q246 387 302 387Q359 387 399 347Z",554],c:["M357 338Q360 333 364 330Q369 326 374 324Q379 321 384 320Q390 318 396 318Q401 317 406 318Q412 318 418 320Q423 321 428 324Q432 326 436 330Q441 333 444 338Q448 342 450 347Q453 352 455 357Q457 362 458 368Q458 374 458 380Q457 385 456 390Q454 395 451 400Q448 405 445 410Q410 452 361 476Q310 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q310 0 361 24Q410 48 445 90Q448 95 451 100Q454 105 456 110Q457 115 458 120Q458 126 458 132Q457 138 455 143Q453 148 450 153Q448 158 444 162Q441 167 436 170Q432 174 428 176Q423 179 418 180Q412 182 406 182Q401 183 396 182Q390 182 384 180Q379 179 374 176Q369 174 364 170Q360 167 357 162Q317 113 254 113Q196 113 156 152Q117 192 117 250Q117 308 156 348Q196 387 254 387Q317 387 357 338Z",458],d:["M503 706Q503 712 502 718Q501 723 499 728Q497 733 494 738Q491 742 487 746Q483 750 478 753Q473 756 468 758Q463 761 458 762Q452 763 446 763Q441 763 436 762Q430 761 425 758Q420 756 415 753Q410 750 406 746Q403 742 400 738Q396 733 394 728Q392 723 391 718Q390 712 390 706V460Q330 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",554],e:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],f:["M271 641Q276 639 282 638Q288 638 294 638Q299 638 304 640Q309 641 314 644Q319 646 324 650Q328 653 332 658Q336 662 338 666Q341 671 343 676Q345 682 346 688Q346 693 346 698Q345 704 344 710Q342 715 340 720Q337 725 334 730Q330 734 326 738Q322 741 317 744Q312 747 307 748Q263 763 231 763Q161 763 121 714Q85 670 85 598V500H57Q52 500 46 499Q41 498 36 496Q30 494 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 444Q0 438 2 432Q3 427 5 422Q7 416 10 412Q13 407 17 403Q21 399 26 396Q30 393 36 391Q41 389 46 388Q52 387 57 387H85V57Q85 51 86 46Q88 40 90 35Q92 30 95 26Q98 21 102 17Q106 13 110 10Q115 6 120 4Q126 2 132 1Q137 0 142 0Q148 0 154 1Q159 2 164 4Q169 6 174 10Q178 13 182 17Q186 21 189 26Q192 30 194 35Q197 40 198 46Q199 51 199 57V387H250Q256 387 262 388Q267 389 272 391Q277 393 282 396Q287 399 290 403Q294 407 298 412Q301 416 303 422Q305 427 306 432Q307 438 307 444Q307 449 306 454Q305 460 303 465Q301 470 298 474Q294 479 290 483Q287 487 282 490Q277 494 272 496Q267 498 262 499Q256 500 250 500H199V598Q199 630 209 642Q215 649 231 649Q245 649 271 641Z",306],g:["M506 443Q506 449 505 454Q504 460 502 465Q500 470 497 474Q494 479 490 483Q486 487 482 490Q477 494 472 496Q466 498 460 499Q455 500 450 500Q444 500 438 499Q433 498 428 496Q423 494 418 490Q414 487 410 483Q406 479 402 474Q399 470 397 465Q396 462 395 459Q334 500 256 500Q153 500 80 427Q6 354 6 250Q6 146 80 73Q153 0 256 0Q332 0 391 39Q385 -4 358 -31Q322 -64 256 -64Q177 -64 141 -11Q137 -7 133 -3Q129 1 124 4Q120 7 115 9Q110 11 104 12Q99 13 94 13Q88 13 82 12Q77 10 72 8Q66 6 62 3Q57 0 53 -4Q49 -8 46 -13Q43 -18 41 -23Q39 -28 38 -34Q37 -39 37 -44Q37 -50 38 -56Q40 -61 42 -66Q44 -71 47 -76Q82 -126 138 -153Q191 -178 256 -178Q367 -178 435 -113Q506 -46 506 64V250ZM353 347Q393 307 393 250Q393 193 353 153Q313 113 256 113Q200 113 160 153Q120 193 120 250Q120 307 160 347Q200 387 256 387Q313 387 353 347Z",557],h:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57V281Q166 387 272 387Q370 387 370 281V57Q370 51 371 46Q372 40 374 35Q376 30 379 26Q382 21 386 17Q390 13 395 10Q400 6 405 4Q410 2 416 1Q421 0 426 0Q432 0 438 1Q443 2 448 4Q453 6 458 10Q463 13 466 17Q470 21 474 26Q477 30 479 35Q481 40 482 46Q483 51 483 57V281Q483 380 428 438Q371 500 272 500Q212 500 166 478Z",519],i:["M165 443Q165 449 164 454Q163 460 161 465Q159 470 156 474Q153 479 149 483Q145 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q103 500 98 499Q92 498 87 496Q82 494 77 490Q72 487 68 483Q65 479 62 474Q58 470 56 465Q54 460 53 454Q52 449 52 443V57Q52 51 53 46Q54 40 56 35Q58 30 62 26Q65 21 68 17Q72 13 77 10Q82 6 87 4Q92 2 98 1Q103 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q145 13 149 17Q153 21 156 26Q159 30 161 35Q163 40 164 46Q165 51 165 57ZM174 594Q174 621 155 640Q136 660 109 660Q81 660 62 640Q43 621 43 594Q43 567 62 548Q81 528 109 528Q136 528 155 548Q174 567 174 594Z",216],j:["M165 443Q165 449 164 454Q163 460 161 465Q159 470 156 474Q153 479 149 483Q145 487 140 490Q136 494 130 496Q125 498 120 499Q114 500 108 500Q103 500 98 499Q92 498 87 496Q82 494 78 490Q73 487 69 483Q65 479 62 474Q58 470 56 465Q54 460 53 454Q52 449 52 443V3Q52 -31 40 -43Q30 -52 7 -49Q2 -49 -4 -50Q-10 -50 -15 -52Q-20 -53 -25 -56Q-30 -58 -34 -62Q-39 -65 -42 -69Q-46 -73 -49 -78Q-52 -83 -54 -88Q-55 -93 -56 -99Q-57 -105 -56 -110Q-56 -116 -54 -121Q-53 -126 -50 -131Q-48 -136 -44 -140Q-41 -145 -36 -148Q-32 -152 -27 -155Q-22 -158 -17 -160Q-12 -161 -6 -162Q71 -171 119 -124Q165 -79 165 3ZM174 594Q174 621 155 640Q136 660 109 660Q81 660 62 640Q43 621 43 594Q43 567 62 548Q81 528 109 528Q136 528 155 548Q174 567 174 594Z",219],k:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57V191L190 213L318 25Q321 20 325 16Q329 12 334 9Q338 6 343 4Q348 2 354 1Q359 0 365 0Q371 0 376 1Q381 2 386 4Q392 7 396 10Q401 13 405 17Q409 21 412 26Q415 30 417 36Q419 41 420 46Q421 51 421 57Q421 63 420 68Q419 74 417 79Q415 84 412 89L273 293L388 402Q392 406 396 410Q399 415 401 420Q403 425 404 430Q406 436 406 442Q406 447 405 452Q404 458 402 464Q400 469 397 474Q394 478 390 482Q386 486 382 490Q377 493 372 495Q367 497 362 498Q356 500 350 500Q345 500 340 499Q334 498 329 496Q324 494 319 491Q314 488 310 484L166 347Z",420],l:["M166 706Q166 712 165 718Q164 723 162 728Q160 733 157 738Q154 742 150 746Q146 750 141 753Q136 756 131 758Q126 761 120 762Q115 763 110 763Q104 763 98 762Q93 761 88 758Q83 756 78 753Q73 750 69 746Q65 742 62 738Q59 733 57 728Q55 723 54 718Q53 712 53 706V57Q53 51 54 46Q55 40 57 35Q59 30 62 26Q65 21 69 17Q73 13 78 10Q83 6 88 4Q93 2 98 1Q104 0 110 0Q115 0 120 1Q126 2 131 4Q136 6 141 10Q146 13 150 17Q154 21 157 26Q160 30 162 35Q164 40 165 46Q166 51 166 57Z",217],m:["M51 281V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V281Q165 387 247 387Q326 387 326 289V57Q326 51 327 46Q328 40 330 35Q332 30 335 26Q338 21 342 17Q346 13 351 10Q356 6 361 4Q366 2 372 1Q377 0 382 0Q388 0 394 1Q399 2 404 4Q409 6 414 10Q419 13 423 17Q427 21 430 26Q433 30 435 35Q437 40 438 46Q439 51 439 57V281Q439 387 522 387Q600 387 600 289V57Q600 51 601 46Q602 40 604 35Q607 30 610 26Q613 21 617 17Q621 13 626 10Q630 6 635 4Q640 2 646 1Q651 0 657 0Q663 0 668 1Q674 2 679 4Q684 6 688 10Q693 13 697 17Q701 21 704 26Q707 30 710 35Q712 40 713 46Q714 51 714 57V289Q714 383 664 440Q611 500 522 500Q438 500 385 445Q333 500 247 500Q194 500 153 478Q151 481 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",750],n:["M51 281V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V281Q165 387 270 387Q368 387 368 281V57Q368 51 369 46Q370 40 372 35Q375 30 378 26Q381 21 385 17Q389 13 394 10Q398 6 403 4Q408 2 414 1Q419 0 425 0Q431 0 436 1Q442 2 447 4Q452 6 456 10Q461 13 465 17Q469 21 472 26Q475 30 478 35Q480 40 481 46Q482 51 482 57V281Q482 380 427 438Q370 500 270 500Q205 500 156 473Q156 474 155 475Q152 479 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",518],o:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",505],p:["M553 250Q553 354 480 427Q406 500 303 500Q225 500 164 459Q163 462 162 465Q160 470 157 474Q154 479 150 483Q146 487 141 490Q136 494 131 496Q126 498 120 499Q115 500 110 500Q104 500 98 499Q93 498 88 496Q83 494 78 490Q73 487 69 483Q65 479 62 474Q59 470 57 465Q55 460 54 454Q53 449 53 443V-121Q53 -127 54 -132Q55 -138 57 -143Q59 -148 62 -152Q65 -157 69 -161Q73 -165 78 -168Q83 -171 88 -174Q93 -176 98 -177Q104 -178 110 -178Q115 -178 120 -177Q126 -176 131 -174Q136 -171 141 -168Q146 -165 150 -161Q154 -157 157 -152Q160 -148 162 -143Q164 -138 165 -132Q166 -127 166 -121V40Q226 0 303 0Q406 0 480 73Q553 146 553 250ZM399 347Q439 307 439 250Q439 193 399 153Q359 113 302 113Q246 113 206 153Q166 193 166 250Q166 307 206 347Q246 387 302 387Q359 387 399 347Z",554],q:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q330 0 390 40V-121Q390 -127 391 -132Q392 -138 394 -143Q396 -148 400 -152Q403 -157 406 -161Q410 -165 415 -168Q420 -171 425 -174Q430 -176 436 -177Q441 -178 446 -178Q452 -178 458 -177Q463 -176 468 -174Q473 -171 478 -168Q483 -165 487 -161Q491 -157 494 -152Q497 -148 499 -143Q501 -138 502 -132Q503 -127 503 -121ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347Z",554],r:["M51 250V57Q51 51 52 46Q54 40 56 35Q58 30 61 26Q64 21 68 17Q72 13 76 10Q81 6 86 4Q92 2 97 1Q102 0 108 0Q114 0 120 1Q125 2 130 4Q135 6 140 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q163 40 164 46Q165 51 165 57V250Q165 315 198 352Q230 387 286 387Q291 387 296 388Q302 389 308 391Q313 393 318 396Q322 399 326 403Q330 407 333 412Q336 416 338 422Q340 427 342 432Q343 438 343 444Q343 449 342 454Q340 460 338 465Q336 470 333 474Q330 479 326 483Q322 487 318 490Q313 494 308 496Q302 498 296 499Q291 500 286 500Q213 500 160 466Q158 471 155 475Q152 479 148 483Q144 487 140 490Q135 494 130 496Q125 498 120 499Q114 500 108 500Q102 500 97 499Q92 498 86 496Q81 494 76 490Q72 487 68 483Q64 479 61 474Q58 470 56 465Q54 460 52 454Q51 449 51 443Z",343],s:["M269 348Q271 343 274 339Q278 335 282 331Q287 327 292 324Q296 322 302 320Q307 318 312 318Q318 317 324 318Q329 318 334 319Q340 320 345 322Q350 325 354 328Q359 332 362 336Q366 341 369 346Q372 350 374 356Q375 361 376 366Q377 372 376 378Q376 383 374 388Q373 394 370 399Q346 449 300 475Q256 500 200 500Q123 500 73 459Q19 415 19 347Q19 274 81 233Q116 211 188 195Q244 183 263 171Q275 164 275 153Q275 139 261 129Q240 113 200 113Q136 113 115 156Q113 161 110 165Q106 169 102 173Q97 177 92 180Q88 182 82 184Q77 186 72 186Q66 187 60 186Q55 186 50 184Q44 183 39 180Q34 178 30 175Q25 172 22 168Q18 163 16 158Q13 153 11 148Q9 143 8 138Q8 132 8 126Q8 121 10 116Q11 110 14 105Q39 54 89 26Q137 0 200 0Q277 0 328 37Q388 81 388 153Q388 227 323 267Q286 290 212 305Q161 317 143 328Q133 335 133 347Q133 361 145 371Q164 387 200 387Q250 387 269 348Z",398],t:["M199 598Q199 603 198 608Q197 614 194 620Q192 625 189 630Q186 634 182 638Q178 642 174 645Q169 648 164 650Q159 652 154 654Q148 655 142 655Q137 655 132 654Q126 652 120 650Q115 648 110 645Q106 642 102 638Q98 634 95 630Q92 625 90 620Q88 614 86 608Q85 603 85 598V500H57Q52 500 46 499Q41 498 36 496Q30 494 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 444Q0 438 2 432Q3 427 5 422Q7 416 10 412Q13 407 17 403Q21 399 26 396Q30 393 36 391Q41 389 46 388Q52 387 57 387H85V188Q85 104 126 54Q171 0 250 0Q273 0 311 9Q316 11 321 14Q326 16 330 19Q335 22 339 26Q343 30 346 35Q348 40 350 46Q352 51 353 56Q354 62 354 68Q353 73 352 78Q350 84 348 89Q346 94 342 98Q339 103 335 106Q331 110 326 113Q321 116 316 118Q311 120 306 120Q300 121 294 121Q288 121 283 119Q259 113 250 113Q225 113 214 127Q199 145 199 188V387H266Q271 387 276 388Q282 389 288 391Q293 393 298 396Q302 399 306 403Q310 407 313 412Q316 416 318 422Q320 427 322 432Q323 438 323 444Q323 449 322 454Q320 460 318 465Q316 470 313 474Q310 479 306 483Q302 487 298 490Q293 494 288 496Q282 498 276 499Q271 500 266 500H199Z",352],u:["M467 443Q467 449 466 454Q465 460 462 465Q460 470 457 474Q454 479 450 483Q446 487 442 490Q437 494 432 496Q427 498 422 499Q416 500 410 500Q404 500 399 499Q394 498 388 496Q383 494 378 490Q374 487 370 483Q366 479 363 474Q360 470 358 465Q356 460 354 454Q353 449 353 443V219Q353 113 248 113Q150 113 150 219V443Q150 449 149 454Q148 460 146 465Q143 470 140 474Q137 479 133 483Q129 487 124 490Q120 494 115 496Q110 498 104 499Q99 500 93 500Q87 500 82 499Q77 498 72 496Q66 494 62 490Q57 487 53 483Q49 479 46 474Q43 470 41 465Q39 460 38 454Q36 449 36 443V219Q36 120 91 62Q148 0 248 0Q313 0 362 27Q362 26 363 25Q366 21 370 17Q374 13 378 10Q383 6 388 4Q394 2 399 1Q404 0 410 0Q416 0 422 1Q427 2 432 4Q437 6 442 10Q446 13 450 17Q454 21 457 26Q460 30 462 35Q465 40 466 46Q467 51 467 57Z",518],v:["M109 465Q107 470 104 475Q101 480 97 484Q93 488 88 491Q84 494 78 496Q73 498 68 499Q62 500 56 500Q51 500 46 499Q40 498 35 496Q30 493 26 490Q21 487 17 483Q13 479 10 474Q7 470 5 465Q3 460 2 454Q0 449 0 443Q0 437 2 432Q3 426 5 421L167 35Q169 30 172 25Q176 20 180 16Q184 12 188 9Q193 6 198 4Q203 2 208 1Q214 0 220 0Q225 0 230 1Q236 2 241 4Q263 13 272 35L434 421Q436 426 438 432Q439 437 439 443Q439 449 438 454Q436 460 434 465Q432 470 429 474Q426 479 422 483Q418 487 414 490Q409 493 404 496Q399 498 394 499Q388 500 382 500Q377 500 372 499Q366 498 360 496Q355 494 350 491Q346 488 342 484Q338 480 335 475Q332 470 330 465L219 203Z",437],w:["M111 462Q109 467 106 472Q103 476 100 480Q96 485 92 488Q87 492 82 494Q77 497 72 498Q66 500 60 500Q55 500 50 500Q44 499 39 497Q34 495 29 492Q24 490 20 486Q16 482 12 478Q9 473 6 468Q4 463 2 458Q1 453 0 447Q0 441 1 436Q2 430 3 425L135 38Q137 33 140 28Q142 24 146 20Q150 15 154 12Q158 8 164 6Q169 3 174 2Q179 0 184 0Q190 0 196 0Q202 1 207 3Q219 7 228 16Q237 25 242 37L320 249L398 37Q400 32 403 27Q406 22 410 18Q414 14 418 11Q423 8 428 6Q433 3 438 2Q444 0 450 0Q455 0 460 1Q466 2 471 4Q483 8 492 17Q501 26 505 38L637 425Q638 430 639 436Q640 441 640 447Q639 453 638 458Q636 463 634 468Q631 473 628 478Q624 482 620 486Q616 490 611 492Q606 495 601 497Q596 499 590 500Q585 500 580 500Q574 500 568 498Q563 497 558 494Q553 492 548 488Q544 485 540 480Q537 476 534 472Q531 467 529 462L449 226L373 432Q369 444 360 452Q351 461 340 466Q334 467 328 468Q323 469 318 469Q312 469 306 468Q301 466 296 464Q291 462 286 458Q282 455 278 451Q275 447 272 442Q269 437 267 432L191 226Z",638],x:["M108 477Q105 482 101 486Q97 489 92 492Q87 495 82 497Q77 499 71 500Q65 500 60 500Q54 500 48 498Q43 497 38 494Q33 492 28 489Q24 486 20 482Q17 477 14 472Q11 468 9 462Q7 457 6 452Q6 446 6 440Q6 435 8 430Q9 424 12 419Q14 414 17 410L135 250L17 90Q14 86 12 81Q9 76 8 70Q6 65 6 60Q6 54 6 48Q7 43 9 38Q11 32 14 28Q17 23 20 18Q24 14 28 11Q33 8 38 6Q43 3 48 2Q54 0 60 0Q65 0 71 0Q77 1 82 3Q87 5 92 8Q97 11 101 14Q105 18 108 23L206 155L303 23Q306 18 310 14Q315 11 320 8Q324 5 330 3Q335 1 340 0Q346 0 352 0Q357 0 362 2Q368 3 373 6Q378 8 382 11Q387 14 390 18Q394 23 397 28Q400 32 402 38Q404 43 405 48Q406 54 406 60Q405 65 404 70Q402 76 400 81Q398 86 394 90L276 250L394 410Q398 414 400 419Q402 424 404 430Q405 435 406 440Q406 446 405 452Q404 457 402 462Q400 468 397 472Q394 477 390 482Q387 486 382 489Q378 492 373 494Q368 497 362 498Q357 500 352 500Q346 500 340 500Q335 499 330 497Q324 495 320 492Q315 489 310 486Q306 482 303 477L206 345Z",410],y:["M109 466Q107 471 104 476Q100 480 96 484Q92 488 88 491Q83 494 78 496Q73 498 68 499Q62 500 56 500Q50 500 44 498Q39 497 34 495Q29 493 24 490Q20 487 16 483Q12 479 9 474Q6 469 4 464Q2 459 1 454Q0 448 0 442Q1 437 2 432Q3 426 5 420L166 55L144 0Q130 -35 117 -46Q106 -54 84 -53Q78 -53 72 -54Q67 -54 62 -56Q57 -58 52 -60Q47 -63 43 -67Q39 -71 36 -76Q32 -80 30 -85Q27 -90 26 -95Q24 -100 24 -106Q23 -112 24 -118Q25 -123 26 -128Q28 -133 31 -138Q34 -143 38 -147Q41 -151 46 -154Q50 -158 55 -160Q60 -163 66 -164Q71 -166 77 -166Q199 -174 249 -42L435 422Q437 427 438 432Q439 438 438 444Q438 450 437 455Q436 460 434 466Q432 471 428 476Q425 480 421 484Q417 488 412 491Q408 494 403 496Q398 498 392 499Q387 500 382 500Q376 500 370 499Q365 498 360 496Q354 493 350 490Q345 487 341 483Q337 479 334 474Q331 470 329 464L225 203Z",437],z:["M65 500Q59 500 54 499Q48 498 43 496Q38 494 34 490Q29 487 25 483Q21 479 18 474Q15 470 12 465Q10 460 9 454Q8 449 8 444Q8 438 9 432Q10 427 12 422Q15 416 18 412Q21 407 25 403Q29 399 34 396Q38 393 43 391Q48 389 54 388Q59 387 65 387H225L11 90Q8 85 6 80Q3 75 2 70Q1 64 0 58Q0 53 1 48Q2 42 4 37Q6 32 9 27Q12 22 16 18Q19 14 24 11Q39 0 57 0H343Q349 0 354 1Q360 2 365 4Q370 6 374 10Q379 13 383 17Q387 21 390 26Q393 30 396 35Q398 40 399 46Q400 51 400 56Q400 62 399 68Q398 73 396 78Q393 84 390 88Q387 93 383 97Q379 101 374 104Q370 107 365 109Q360 111 354 112Q349 113 343 113H168L381 410Q392 425 392 443Q392 449 391 454Q390 460 388 465Q386 470 383 474Q380 479 376 483Q372 487 367 490Q362 494 357 496Q352 498 346 499Q341 500 335 500Z",398],"0":["M483 327Q483 456 423 549Q392 597 351 624Q305 655 252 655Q200 655 153 624Q112 597 81 549Q21 456 21 328Q21 199 81 105Q112 58 153 31Q200 0 252 0Q305 0 351 31Q392 58 423 105Q483 199 483 327ZM369 327Q369 232 327 167Q293 113 252 113Q211 113 177 167Q135 232 135 328Q135 423 177 488Q211 541 252 541Q293 541 327 488Q369 423 369 327Z",503],"1":["M10 551Q5 548 1 544Q-3 540 -6 536Q-9 531 -11 526Q-13 520 -14 514Q-14 509 -14 504Q-14 498 -13 492Q-12 487 -10 482Q-7 477 -4 472Q-1 468 3 464Q7 460 12 457Q17 454 22 452Q27 450 32 449Q38 448 44 448Q49 449 54 450Q60 451 66 454Q71 456 75 459L117 488V57Q117 51 118 46Q119 40 122 35Q124 30 127 26Q130 21 134 17Q138 13 142 10Q147 6 152 4Q157 2 162 1Q168 0 174 0Q179 0 184 1Q190 2 196 4Q201 6 206 10Q210 13 214 17Q218 21 221 26Q224 30 226 35Q228 40 230 46Q231 51 231 57V598Q231 616 220 631Q217 635 213 639Q209 643 204 646Q199 649 194 651Q189 653 184 654Q178 655 172 654Q167 654 162 653Q156 652 151 650Q146 647 141 644Z",294],"2":["M-6 477Q-7 472 -7 466Q-7 460 -6 454Q-5 449 -2 444Q0 439 3 434Q6 430 10 426Q14 422 18 419Q23 416 28 414Q33 412 38 411Q44 410 50 410Q56 410 62 411Q67 412 72 414Q77 416 82 420Q86 423 90 427Q94 431 97 436Q100 440 102 445Q104 450 105 456Q122 541 204 541Q251 541 277 517Q302 493 302 451Q302 418 284 386Q267 358 225 313L9 97Q5 93 2 88Q-1 84 -3 78Q-5 73 -6 68Q-7 62 -7 56Q-7 51 -6 46Q-5 40 -3 35Q-1 30 2 26Q5 21 9 17Q26 0 50 0H374Q380 0 386 1Q391 2 396 4Q401 6 406 10Q410 13 414 17Q418 21 422 26Q425 30 427 35Q429 40 430 46Q431 51 431 56Q431 62 430 68Q429 73 427 78Q425 84 422 88Q418 93 414 97Q410 101 406 104Q401 107 396 109Q391 111 386 112Q380 113 374 113H187L306 233Q307 234 307 234Q359 290 382 329Q416 388 416 451Q416 542 355 599Q296 655 204 655Q120 655 64 605Q9 558 -6 477Z",434],"3":["M7 538Q5 533 4 528Q2 522 2 516Q1 511 2 506Q2 500 4 495Q6 490 8 485Q11 480 15 476Q19 471 24 468Q28 465 33 462Q38 460 43 458Q48 457 54 456Q59 456 65 456Q71 457 76 459Q81 461 86 464Q91 466 95 470Q99 474 102 478Q106 482 109 487Q135 541 205 541Q247 541 271 521Q291 503 291 474Q291 407 205 407Q199 407 194 406Q188 405 183 403Q178 401 174 398Q169 395 165 391Q161 387 158 382Q155 377 152 372Q150 367 149 362Q148 356 148 350Q148 345 149 340Q150 334 152 329Q155 324 158 319Q161 314 165 310Q169 306 174 303Q178 300 183 298Q188 296 194 295Q199 294 205 294Q259 294 288 268Q314 246 314 207Q314 164 287 140Q257 113 205 113Q122 113 95 179Q93 184 90 188Q87 193 83 197Q79 201 74 204Q69 207 64 210Q59 212 54 213Q48 214 42 214Q37 214 32 213Q26 212 21 210Q16 208 11 204Q6 201 2 197Q-2 193 -5 188Q-8 184 -10 179Q-12 174 -13 168Q-14 163 -14 158Q-14 152 -13 146Q-12 141 -10 136Q17 70 75 34Q130 0 205 0Q300 0 362 55Q428 113 428 207Q428 297 363 354Q362 355 361 355Q405 403 405 474Q405 555 345 606Q290 655 205 655Q138 655 87 625Q35 594 7 538Z",452],"4":["M233 57Q233 51 234 46Q235 40 238 35Q240 30 243 26Q246 21 250 17Q254 13 258 10Q263 6 268 4Q273 2 278 1Q284 0 290 0Q295 0 300 1Q306 2 312 4Q317 6 322 10Q326 13 330 17Q334 21 337 26Q340 30 342 35Q344 40 346 46Q347 51 347 57V155H398Q404 155 410 156Q415 157 420 159Q425 161 430 164Q434 167 438 171Q442 175 445 180Q448 184 450 190Q453 195 454 200Q455 206 455 212Q455 217 454 222Q453 228 450 233Q448 238 445 243Q442 248 438 252Q434 255 430 258Q425 262 420 264Q415 266 410 267Q404 268 398 268H347V598Q347 603 346 608Q344 614 342 620Q340 625 337 630Q334 634 330 638Q326 642 322 645Q317 648 312 650Q306 652 300 654Q295 655 290 655Q275 655 262 648Q250 641 242 628L-5 242Q-8 237 -10 232Q-12 227 -13 222Q-14 216 -14 210Q-14 205 -13 200Q-12 194 -10 188Q-7 183 -4 178Q-1 174 3 170Q7 167 12 164Q26 155 42 155H233ZM233 268H146L233 404Z",438],"5":["M365 541Q370 541 376 542Q381 543 386 546Q391 548 396 551Q401 554 405 558Q409 562 412 566Q415 571 417 576Q419 581 420 586Q421 592 421 598Q421 603 420 608Q419 614 417 620Q415 625 412 630Q409 634 405 638Q401 642 396 645Q391 648 386 650Q381 652 376 654Q370 655 365 655H117Q107 655 97 651Q87 647 79 640Q71 633 66 624Q62 614 61 603L37 364Q37 358 38 352Q38 347 40 342Q41 336 44 331Q47 326 50 322Q54 318 58 314Q62 311 67 308Q72 306 78 304Q83 302 88 302Q100 301 112 304Q123 308 132 316Q168 348 225 348Q277 348 308 317Q339 286 339 235Q339 178 306 145Q274 113 221 113Q145 113 112 170Q109 175 106 179Q102 183 98 186Q93 190 88 192Q83 195 78 196Q73 198 67 198Q61 199 56 198Q50 197 45 196Q40 194 35 191Q30 188 26 184Q22 181 18 176Q15 172 12 167Q10 162 8 156Q7 151 6 146Q6 140 6 134Q7 129 9 124Q11 118 14 114Q45 59 99 29Q153 0 221 0Q321 0 386 65Q452 131 452 235Q452 333 388 397Q324 461 225 461Q191 461 160 454L169 541Z",463],"6":["M470 231Q470 326 402 394Q335 461 240 461Q224 461 210 460Q262 516 341 545Q346 547 350 550Q355 552 360 556Q364 560 367 564Q370 569 372 574Q375 579 376 584Q377 590 378 596Q378 601 377 606Q376 612 374 618Q372 623 369 628Q366 632 362 636Q359 640 354 644Q350 647 345 650Q340 652 334 653Q329 654 324 654Q318 655 312 654Q307 653 301 651Q171 603 93 496Q9 381 9 231Q9 135 76 68Q144 0 240 0Q335 0 402 68Q470 135 470 231ZM357 231Q357 182 322 148Q288 113 240 113Q191 113 157 148Q123 182 123 231Q123 279 157 314Q191 348 240 348Q288 348 322 314Q357 279 357 231Z",466],"7":["M42 655Q37 655 32 654Q26 652 21 650Q16 648 11 645Q6 642 2 638Q-2 634 -5 630Q-8 625 -10 620Q-12 614 -13 608Q-14 603 -14 598Q-14 592 -13 586Q-12 581 -10 576Q-8 571 -5 566Q-2 562 2 558Q6 554 11 551Q16 548 21 546Q26 543 32 542Q37 541 42 541H283L98 78Q96 73 95 68Q94 62 94 56Q94 50 95 45Q96 40 98 34Q101 29 104 24Q107 20 111 16Q115 12 120 9Q124 6 130 4Q135 2 140 1Q146 0 152 0Q157 0 162 1Q168 2 173 4Q178 7 182 10Q187 13 191 17Q195 21 198 26Q201 30 203 36L420 577Q424 587 424 598Q424 603 423 608Q422 614 420 620Q417 625 414 630Q411 634 407 638Q403 642 398 645Q394 648 389 650Q384 652 378 654Q373 655 367 655Z",410],"8":["M430 466Q430 544 374 600Q319 655 242 655Q164 655 108 600Q53 544 53 466Q53 400 94 350Q90 347 87 344Q18 285 18 200Q18 114 87 56Q152 0 242 0Q331 0 396 56Q464 114 464 200Q464 285 396 344Q393 347 389 350Q430 400 430 466ZM351 200Q351 167 322 142Q289 113 242 113Q194 113 161 142Q132 167 132 200Q132 233 161 258Q180 275 205 281Q223 278 242 278Q260 278 277 281Q302 275 322 258Q351 233 351 200ZM316 466Q316 436 294 414Q284 403 272 398Q257 399 242 399Q226 399 211 398Q199 403 189 414Q167 436 167 466Q167 497 188 519Q210 541 241 541Q272 541 294 519Q316 497 316 466Z",481],"9":["M458 424Q458 519 390 587Q323 655 228 655Q132 655 64 587Q-3 519 -3 424Q-3 328 64 260Q132 193 227 193Q243 193 257 195Q205 139 127 110Q121 108 116 105Q112 102 108 98Q104 95 100 90Q97 86 94 80Q92 75 91 70Q90 65 90 59Q89 53 90 48Q91 42 93 37Q95 32 98 27Q101 22 104 18Q108 14 112 11Q117 8 122 6Q127 3 132 2Q138 0 144 0Q149 0 154 1Q160 2 166 3Q296 52 375 159Q458 273 458 424ZM345 424Q344 375 310 341Q276 307 228 307Q179 307 144 341Q110 375 110 424Q110 473 144 507Q179 541 228 541Q276 541 310 507Q345 473 345 424Z",466],\u00C1:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q292 655 286 654Q291 656 295 659Q299 662 303 666L388 751Q392 755 396 760Q399 764 401 770Q403 775 404 780Q405 786 405 792Q405 797 404 802Q403 808 401 813Q399 818 396 822Q392 827 388 831Q384 835 380 838Q375 841 370 844Q365 846 360 847Q354 848 348 848Q343 848 338 847Q332 846 326 844Q321 841 316 838Q312 835 308 831L223 746Q219 742 216 738Q213 733 211 728Q209 723 208 718Q207 712 207 706Q207 701 208 696Q209 690 211 684Q213 679 216 674Q219 670 223 666Q227 662 232 659Q236 656 242 654Q247 652 252 651Q177 637 121 578Q48 503 48 397ZM435 322H162V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397Z",594],\u00C2:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322ZM175 748Q171 744 168 740Q164 735 162 730Q159 725 158 720Q157 714 156 708Q156 703 157 698Q158 692 160 687Q162 682 164 677Q167 672 171 668Q175 664 180 660Q184 657 189 654Q194 652 200 651Q205 650 210 650Q216 649 222 650Q227 651 232 653Q237 655 242 658Q247 660 251 664L298 707L345 664Q349 660 354 658Q359 655 364 653Q369 651 374 650Q380 649 386 650Q391 650 396 651Q402 652 407 654Q412 657 416 660Q421 664 425 668Q429 672 432 677Q435 682 436 687Q438 692 439 698Q440 703 440 708Q440 714 438 720Q437 725 434 730Q432 735 428 740Q425 744 421 748L336 825Q328 833 318 836Q309 840 298 840Q287 840 278 836Q268 833 260 825Z",594],\u00C3:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q402 655 298 655Q194 655 121 578Q48 503 48 397ZM162 322V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397V322ZM142 744Q139 739 138 734Q137 728 137 722Q137 717 138 712Q139 706 141 701Q143 696 146 691Q149 686 153 682Q157 678 162 675Q166 672 171 670Q176 667 182 666Q187 665 192 665Q198 665 204 666Q209 667 214 669Q220 671 224 674Q229 677 233 681Q237 685 240 690Q243 694 246 699Q249 707 253 711Q256 710 261 706Q307 666 359 673Q423 681 454 753Q457 758 458 764Q459 769 459 774Q459 780 458 786Q457 791 455 796Q453 802 450 806Q447 811 443 815Q439 819 434 822Q430 825 425 828Q420 830 414 831Q409 832 404 832Q398 833 392 832Q387 831 382 829Q377 827 372 824Q367 820 363 816Q359 813 356 808Q353 804 350 798Q347 790 343 786Q340 788 335 791Q290 831 237 825Q173 817 142 744Z",594],\u00C0:["M48 57Q48 51 49 46Q50 40 52 35Q55 30 58 26Q61 21 65 17Q69 13 74 10Q78 6 83 4Q88 2 94 1Q99 0 104 0Q110 0 116 1Q121 2 126 4Q132 6 136 10Q141 13 145 17Q149 21 152 26Q155 30 157 35Q159 40 160 46Q162 51 162 57V209H435V57Q435 51 436 46Q437 40 439 35Q441 30 444 26Q447 21 451 17Q455 13 460 10Q464 6 470 4Q475 2 480 1Q486 0 492 0Q497 0 502 1Q508 2 513 4Q518 6 523 10Q528 13 532 17Q535 21 538 26Q542 30 544 35Q546 40 547 46Q548 51 548 57V397Q548 503 476 578Q419 637 344 651Q350 652 355 654Q360 656 364 659Q369 662 373 666Q377 670 380 674Q383 679 385 684Q387 690 388 696Q390 701 390 706Q390 712 388 718Q387 723 385 728Q383 733 380 738Q377 742 373 746L288 831Q284 835 280 838Q275 841 270 844Q264 846 258 847Q253 848 248 848Q242 848 236 847Q231 846 226 844Q221 841 216 838Q212 835 208 831Q204 827 201 822Q198 818 196 813Q193 808 192 802Q191 797 191 792Q191 786 192 780Q193 775 196 770Q198 764 201 760Q204 755 208 751L293 666Q297 662 301 659Q305 656 310 654Q304 655 298 655Q194 655 121 578Q48 503 48 397ZM435 322H162V397Q162 457 202 500Q242 541 298 541Q354 541 394 500Q435 457 435 397Z",594],\u00C9:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q450 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q450 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H256Q260 656 264 659Q269 662 273 666L358 751Q362 755 365 760Q368 764 370 770Q372 775 373 780Q374 786 374 792Q374 797 373 802Q372 808 370 813Q368 818 365 822Q362 827 358 831Q354 835 350 838Q345 841 340 844Q334 846 328 847Q323 848 318 848Q312 848 306 847Q301 846 296 844Q291 841 286 838Q281 835 278 831L192 746Q189 742 186 738Q182 733 180 728Q178 723 177 718Q176 712 176 706Q176 701 177 696Q178 690 180 684Q182 679 186 674Q189 670 192 666Q196 662 201 659Q205 656 209 655H120Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q76 634 73 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 73 26Q76 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 120 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q373 278 378 279Q384 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q422 318 424 324Q425 329 425 335Q425 341 424 346Q422 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q384 390 378 391Q373 392 368 392H177V541Z",462],\u00CA:["M414 541Q420 541 426 542Q431 543 436 546Q441 548 446 551Q451 554 454 558Q458 562 462 566Q465 571 467 576Q469 581 470 586Q471 592 471 598Q471 603 470 608Q469 614 467 620Q465 625 462 630Q458 634 454 638Q451 642 446 645Q441 648 436 650Q431 652 426 654Q420 655 414 655H376Q376 655 377 655Q382 657 386 660Q391 664 394 668Q398 672 401 677Q404 682 406 687Q408 692 408 698Q409 703 409 708Q409 714 408 720Q406 725 404 730Q401 735 398 740Q395 744 391 748L306 825Q298 833 288 836Q278 840 268 840Q257 840 247 836Q237 833 229 825L144 748Q140 744 137 740Q134 735 132 730Q129 725 128 720Q126 714 126 708Q126 703 126 698Q127 692 129 687Q131 682 134 677Q137 672 140 668Q144 664 148 660Q153 657 158 655Q158 655 159 655H121Q115 655 110 654Q104 652 99 650Q94 648 89 645Q84 642 80 638Q77 634 74 630Q70 625 68 620Q66 614 65 608Q64 603 64 598V57Q64 51 65 46Q66 40 68 35Q70 30 74 26Q77 21 80 17Q84 13 89 10Q94 6 99 4Q104 2 110 1Q115 0 121 0H422Q428 0 434 1Q439 2 444 4Q449 6 454 10Q458 13 462 17Q466 21 469 26Q472 30 474 35Q477 40 478 46Q479 51 479 56Q479 62 478 68Q477 73 474 78Q472 84 469 88Q466 93 462 97Q458 101 454 104Q449 107 444 109Q439 111 434 112Q428 113 422 113H177V278H368Q374 278 380 279Q385 280 390 282Q395 285 400 288Q404 291 408 295Q412 299 415 304Q418 308 420 313Q423 318 424 324Q425 329 425 335Q425 341 424 346Q423 352 420 357Q418 362 415 366Q412 371 408 375Q404 379 400 382Q395 385 390 388Q385 390 380 391Q374 392 368 392H177V541ZM329 655H206Q209 656 212 658Q216 660 221 664L267 707L314 664Q319 660 323 658Q326 656 329 655Z",462],\u00CD:["M181 598Q181 603 180 608Q178 614 176 620Q174 625 171 630Q168 634 164 638Q160 642 156 645Q151 648 146 650Q140 652 134 654Q129 655 124 655Q118 655 112 654Q107 652 102 650Q97 648 92 645Q88 642 84 638Q80 634 77 630Q74 625 72 620Q69 614 68 608Q67 603 67 598V57Q67 51 68 46Q69 40 72 35Q74 30 77 26Q80 21 84 17Q88 13 92 10Q97 6 102 4Q107 2 112 1Q118 0 124 0Q129 0 134 1Q140 2 146 4Q151 6 156 10Q160 13 164 17Q168 21 171 26Q174 30 176 35Q178 40 180 46Q181 51 181 57ZM49 746Q45 742 42 738Q39 733 37 728Q35 723 34 718Q32 712 32 706Q32 701 34 696Q35 690 37 684Q39 679 42 674Q45 670 49 666Q53 662 58 659Q62 656 68 654Q73 652 78 650Q83 649 89 649Q95 649 100 650Q106 652 111 654Q116 656 120 659Q125 662 129 666L214 751Q218 755 221 760Q224 764 226 770Q229 775 230 780Q231 786 231 792Q231 797 230 802Q229 808 226 813Q224 818 221 822Q218 827 214 831Q210 835 206 838Q201 841 196 844Q191 846 186 847Q180 848 174 848Q169 848 164 847Q158 846 152 844Q147 841 142 838Q138 835 134 831Z",245],\u00D3:["M648 327Q648 462 555 558Q461 655 328 655Q323 655 317 654Q321 656 325 659Q330 662 334 666L419 751Q423 755 426 760Q429 764 431 770Q433 775 434 780Q435 786 435 792Q435 797 434 802Q433 808 431 813Q429 818 426 822Q423 827 419 831Q415 835 410 838Q406 841 400 844Q395 846 390 847Q384 848 378 848Q373 848 368 847Q362 846 357 844Q352 841 348 838Q343 835 339 831L254 746Q250 742 246 738Q243 733 241 728Q239 723 238 718Q237 712 237 706Q237 701 238 696Q239 690 241 684Q243 679 246 674Q250 670 254 666Q258 662 262 659Q267 656 272 654Q276 652 280 651Q178 636 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327Z",655],\u00D4:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327ZM205 748Q201 744 198 740Q194 735 192 730Q190 725 188 720Q187 714 186 708Q186 703 187 698Q188 692 190 687Q192 682 195 677Q198 672 202 668Q205 664 210 660Q214 657 219 654Q224 652 230 651Q235 650 240 650Q246 649 252 650Q257 651 262 653Q268 655 272 658Q277 660 282 664L328 707L375 664Q379 660 384 658Q389 655 394 653Q400 651 406 650Q411 649 416 650Q422 650 428 651Q433 652 438 654Q443 657 448 660Q452 664 456 668Q459 672 462 677Q465 682 467 687Q469 692 470 698Q470 703 470 708Q470 714 468 720Q467 725 464 730Q462 735 459 740Q456 744 452 748L367 825Q359 833 349 836Q339 840 328 840Q318 840 308 836Q298 833 290 825Z",655],\u00D5:["M648 327Q648 462 555 558Q461 655 328 655Q196 655 102 558Q9 462 9 327Q9 192 102 96Q196 0 328 0Q461 0 555 96Q648 192 648 327ZM535 327Q535 238 474 175Q413 113 328 113Q244 113 183 175Q122 238 122 327Q122 416 183 479Q244 541 328 541Q413 541 474 479Q535 416 535 327ZM172 744Q170 739 168 734Q167 728 167 722Q167 717 168 712Q169 706 171 701Q173 696 176 691Q179 686 183 682Q187 678 192 675Q196 672 201 670Q206 667 212 666Q217 665 223 665Q229 665 234 666Q240 667 245 669Q250 671 254 674Q259 677 263 681Q267 685 270 690Q274 694 276 699Q280 707 283 711Q287 710 291 706Q337 666 389 673Q453 681 485 753Q487 758 488 764Q489 769 490 774Q490 780 489 786Q488 791 486 796Q484 802 481 806Q478 811 474 815Q470 819 466 822Q461 825 456 828Q450 830 445 831Q440 832 434 832Q428 833 422 832Q417 831 412 829Q407 827 402 824Q398 820 394 816Q389 813 386 808Q383 804 381 798Q377 790 374 786Q370 788 366 791Q320 831 268 825Q204 817 172 744Z",655],\u00DA:["M162 598Q162 603 161 608Q160 614 158 620Q156 625 153 630Q150 634 146 638Q142 642 137 645Q132 648 127 650Q122 652 116 654Q111 655 106 655Q100 655 94 654Q89 652 84 650Q79 648 74 645Q69 642 65 638Q61 634 58 630Q55 625 53 620Q51 614 50 608Q49 603 49 598V250Q49 146 122 73Q195 0 298 0Q402 0 476 73Q549 146 549 250V598Q549 603 548 608Q547 614 544 620Q542 625 539 630Q536 634 532 638Q528 642 524 645Q519 648 514 650Q509 652 504 654Q498 655 492 655Q487 655 482 654Q476 652 470 650Q465 648 460 645Q456 642 452 638Q448 634 445 630Q442 625 440 620Q438 614 436 608Q435 603 435 598V250Q435 193 395 153Q355 113 298 113Q242 113 202 153Q162 193 162 250ZM224 746Q220 742 217 738Q214 733 212 728Q209 723 208 718Q207 712 207 706Q207 701 208 696Q209 690 212 684Q214 679 217 674Q220 670 224 666Q228 662 232 659Q237 656 242 654Q247 652 252 650Q258 649 264 649Q270 649 276 650Q281 652 286 654Q291 656 296 659Q300 662 304 666L389 751Q393 755 396 760Q399 764 402 770Q404 775 405 780Q406 786 406 792Q406 797 405 802Q404 808 402 813Q399 818 396 822Q393 827 389 831Q385 835 380 838Q376 841 371 844Q366 846 360 847Q355 848 349 848Q343 848 338 847Q333 846 328 844Q322 841 318 838Q313 835 309 831Z",595],\u00C7:["M462 458Q465 454 469 450Q473 446 478 442Q482 439 488 437Q493 435 498 434Q504 433 510 433Q515 433 520 434Q526 435 531 437Q536 439 540 442Q545 446 549 450Q553 453 556 458Q559 463 562 468Q564 473 565 478Q566 484 566 490Q566 495 565 500Q564 506 562 511Q560 516 556 521Q514 584 455 619Q394 655 324 655Q189 655 100 559Q12 466 12 328Q12 189 100 95Q170 21 267 5V-5Q267 -11 268 -16Q269 -22 271 -27Q273 -31 276 -35Q274 -35 273 -36Q267 -37 262 -40Q257 -43 253 -46Q249 -50 246 -54Q242 -58 239 -63Q236 -68 234 -74Q233 -79 232 -84Q232 -90 232 -96Q233 -101 234 -106Q236 -112 238 -117Q241 -122 244 -126Q248 -130 252 -134Q257 -137 262 -140Q267 -143 272 -144Q325 -161 368 -152Q434 -138 448 -81Q462 -25 426 14Q424 17 421 19Q439 26 455 36Q514 70 556 133Q560 138 562 143Q564 148 565 154Q566 159 566 165Q566 171 565 176Q564 182 562 187Q559 192 556 196Q553 201 549 205Q545 209 540 212Q536 215 531 218Q526 220 520 221Q515 222 510 222Q504 222 498 220Q493 219 488 217Q482 215 478 212Q473 209 469 205Q465 201 462 196Q407 113 324 113Q238 113 182 173Q125 234 125 328Q125 421 182 482Q238 541 324 541Q407 541 462 458Z",552],\u00E1:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM178 607Q174 603 171 598Q168 594 166 589Q164 584 163 578Q162 573 162 567Q162 561 163 556Q164 550 166 545Q168 540 171 536Q174 531 178 527Q182 523 187 520Q192 517 197 514Q202 512 208 511Q213 510 218 510Q224 510 230 511Q235 512 240 514Q245 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q358 635 359 640Q360 646 360 652Q360 658 359 664Q358 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 335 699Q330 702 325 704Q320 707 314 708Q309 709 304 709Q298 709 292 708Q287 707 282 704Q277 702 272 699Q267 696 263 692Z",553],\u00E2:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM130 609Q126 605 122 600Q119 596 117 591Q115 586 114 580Q112 575 112 570Q111 564 112 558Q113 553 115 548Q117 543 120 538Q123 533 126 529Q130 525 134 522Q139 518 144 516Q149 513 154 512Q160 511 166 510Q171 510 176 511Q182 512 188 514Q193 515 198 518Q202 521 206 525L253 568L300 525Q304 521 309 518Q314 515 319 514Q324 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 380 529Q384 533 387 538Q390 543 392 548Q394 553 394 558Q395 564 395 570Q395 575 394 580Q392 586 390 591Q387 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q264 701 254 701Q243 701 233 697Q223 693 215 686Z",553],\u00E3:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM97 605Q95 600 94 594Q92 589 92 584Q92 578 93 572Q94 567 96 562Q98 557 101 552Q104 547 108 543Q112 539 116 536Q121 533 126 530Q131 528 136 527Q142 526 148 526Q153 526 158 527Q164 528 170 530Q175 532 180 535Q184 538 188 542Q192 545 196 550Q199 555 201 560Q205 568 208 572Q212 570 216 567Q262 527 314 533Q378 542 410 614Q412 619 413 624Q414 630 414 636Q415 641 414 646Q413 652 411 657Q409 662 406 667Q402 672 398 676Q395 680 390 683Q386 686 380 688Q375 691 370 692Q364 693 358 693Q353 693 348 692Q342 691 337 689Q332 687 327 684Q322 681 318 678Q314 674 311 669Q308 664 306 659Q302 651 299 647Q295 648 291 652Q245 692 192 686Q129 677 97 605Z",553],\u00E0:["M503 443Q503 449 502 454Q501 460 499 465Q497 470 494 474Q491 479 487 483Q483 487 478 490Q473 494 468 496Q463 498 458 499Q452 500 446 500Q441 500 436 499Q430 498 425 496Q420 494 415 490Q410 487 406 483Q403 479 400 474Q396 470 394 465Q393 462 392 459Q331 500 253 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 253 0Q331 0 392 41Q393 38 394 35Q396 30 400 26Q403 21 406 17Q410 13 415 10Q420 6 425 4Q430 2 436 1Q441 0 446 0Q452 0 458 1Q463 2 468 4Q473 6 478 10Q483 13 487 17Q491 21 494 26Q497 30 499 35Q501 40 502 46Q503 51 503 57ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM248 527Q252 523 256 520Q261 517 266 514Q272 512 278 511Q283 510 288 510Q294 510 300 511Q305 512 310 514Q315 517 320 520Q324 523 328 527Q332 531 335 536Q338 540 340 545Q343 550 344 556Q345 561 345 567Q345 573 344 578Q343 584 340 589Q338 594 335 598Q332 603 328 607L243 692Q239 696 234 699Q230 702 225 704Q220 707 214 708Q209 709 204 709Q198 709 192 708Q187 707 182 704Q176 702 172 699Q167 696 163 692Q159 688 156 684Q153 679 151 674Q149 669 148 664Q146 658 146 652Q146 646 148 640Q149 635 151 630Q153 625 156 620Q159 616 163 612Z",553],\u00E9:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM179 607Q175 603 172 598Q169 594 167 589Q165 584 164 578Q162 573 162 567Q162 561 164 556Q165 550 167 545Q169 540 172 536Q175 531 179 527Q183 523 188 520Q192 517 198 514Q203 512 208 511Q214 510 220 510Q225 510 230 511Q236 512 241 514Q246 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q359 635 360 640Q361 646 361 652Q361 658 360 664Q359 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 336 699Q331 702 326 704Q321 707 316 708Q310 709 304 709Q299 709 294 708Q288 707 282 704Q277 702 272 699Q268 696 264 692ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],\u00EA:["M425 193H443Q449 193 454 194Q460 195 465 198Q470 200 475 203Q480 206 484 210Q487 214 490 218Q494 223 496 228Q498 233 499 238Q500 244 500 250Q500 355 430 427Q359 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 76 72Q149 0 254 0Q317 0 371 28Q425 56 459 106Q462 110 464 115Q467 120 468 126Q469 131 469 137Q469 143 468 148Q467 154 465 159Q463 164 460 168Q457 173 453 177Q449 181 444 184Q440 188 435 190Q430 192 425 193ZM131 609Q127 605 124 600Q120 596 118 591Q115 586 114 580Q113 575 112 570Q112 564 113 558Q114 553 116 548Q117 543 120 538Q123 533 127 529Q131 525 136 522Q140 518 145 516Q150 513 156 512Q161 511 166 510Q172 510 178 511Q183 512 188 514Q193 515 198 518Q203 521 207 525L254 568L301 525Q305 521 310 518Q315 515 320 514Q325 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 381 529Q385 533 388 538Q390 543 392 548Q394 553 395 558Q396 564 396 570Q395 575 394 580Q393 586 390 591Q388 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q265 701 254 701Q243 701 234 697Q224 693 216 686ZM129 193H400Q396 192 392 191Q386 189 382 186Q377 183 373 179Q369 175 366 170Q327 113 254 113Q196 113 157 153Q139 171 129 193ZM376 307H129Q139 329 157 347Q196 387 254 387Q311 387 349 348Q366 329 376 307Z",499],\u00ED:["M164 443Q164 449 163 454Q162 460 160 465Q158 470 155 474Q152 479 148 483Q144 487 139 490Q134 494 129 496Q124 498 118 499Q113 500 108 500Q102 500 96 499Q91 498 86 496Q81 494 76 490Q71 487 67 483Q63 479 60 474Q57 470 55 465Q53 460 52 454Q51 449 51 443V57Q51 51 52 46Q53 40 55 35Q57 30 60 26Q63 21 67 17Q71 13 76 10Q81 6 86 4Q91 2 96 1Q102 0 108 0Q113 0 118 1Q124 2 129 4Q134 6 139 10Q144 13 148 17Q152 21 155 26Q158 30 160 35Q162 40 163 46Q164 51 164 57ZM33 607Q29 603 26 598Q22 594 20 589Q18 584 17 578Q16 573 16 567Q16 561 17 556Q18 550 20 545Q22 540 26 536Q29 531 32 527Q36 523 41 520Q46 517 51 514Q56 512 62 511Q67 510 72 510Q78 510 84 511Q89 512 94 514Q100 517 104 520Q109 523 113 527L198 612Q202 616 205 620Q208 625 210 630Q212 635 213 640Q214 646 214 652Q214 658 213 664Q212 669 210 674Q208 679 205 684Q202 688 198 692Q194 696 190 699Q185 702 180 704Q174 707 168 708Q163 709 158 709Q152 709 146 708Q141 707 136 704Q131 702 126 699Q122 696 118 692Z",215],\u00F3:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM178 607Q174 603 171 598Q168 594 166 589Q164 584 163 578Q162 573 162 567Q162 561 163 556Q164 550 166 545Q168 540 171 536Q174 531 178 527Q182 523 187 520Q192 517 197 514Q202 512 208 511Q213 510 218 510Q224 510 230 511Q235 512 240 514Q245 517 250 520Q255 523 259 527L344 612Q348 616 351 620Q354 625 356 630Q358 635 359 640Q360 646 360 652Q360 658 359 664Q358 669 356 674Q354 679 351 684Q348 688 344 692Q340 696 335 699Q330 702 325 704Q320 707 314 708Q309 709 304 709Q298 709 292 708Q287 707 282 704Q277 702 272 699Q267 696 263 692Z",505],\u00F4:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM130 609Q126 605 122 600Q119 596 117 591Q115 586 114 580Q112 575 112 570Q111 564 112 558Q113 553 115 548Q117 543 120 538Q123 533 126 529Q130 525 134 522Q139 518 144 516Q149 513 154 512Q160 511 166 510Q171 510 176 511Q182 512 188 514Q193 515 198 518Q202 521 206 525L253 568L300 525Q304 521 309 518Q314 515 319 514Q324 512 330 511Q336 510 342 510Q347 511 352 512Q358 513 363 516Q368 518 372 522Q377 525 380 529Q384 533 387 538Q390 543 392 548Q394 553 394 558Q395 564 395 570Q395 575 394 580Q392 586 390 591Q387 596 384 600Q381 605 377 609L292 686Q284 693 274 697Q264 701 254 701Q243 701 233 697Q223 693 215 686Z",505],\u00F5:["M430 73Q503 146 503 250Q503 354 430 427Q357 500 254 500Q150 500 76 427Q3 354 3 250Q3 146 76 73Q150 0 254 0Q357 0 430 73ZM350 347Q390 307 390 250Q390 193 350 153Q310 113 254 113Q197 113 157 153Q117 193 117 250Q117 307 157 347Q197 387 254 387Q310 387 350 347ZM97 605Q95 600 94 594Q92 589 92 584Q92 578 93 572Q94 567 96 562Q98 557 101 552Q104 547 108 543Q112 539 116 536Q121 533 126 530Q131 528 136 527Q142 526 148 526Q153 526 158 527Q164 528 170 530Q175 532 180 535Q184 538 188 542Q192 545 196 550Q199 555 201 560Q205 568 208 572Q212 570 216 567Q262 527 314 533Q378 542 410 614Q412 619 413 624Q414 630 414 636Q415 641 414 646Q413 652 411 657Q409 662 406 667Q402 672 398 676Q395 680 390 683Q386 686 380 688Q375 691 370 692Q364 693 358 693Q353 693 348 692Q342 691 337 689Q332 687 327 684Q322 681 318 678Q314 674 311 669Q308 664 306 659Q302 651 299 647Q295 648 291 652Q245 692 192 686Q129 677 97 605Z",505],\u00FA:["M467 443Q467 449 466 454Q465 460 462 465Q460 470 457 474Q454 479 450 483Q446 487 442 490Q437 494 432 496Q427 498 422 499Q416 500 410 500Q404 500 399 499Q394 498 388 496Q383 494 378 490Q374 487 370 483Q366 479 363 474Q360 470 358 465Q356 460 354 454Q353 449 353 443V219Q353 113 248 113Q150 113 150 219V443Q150 449 149 454Q148 460 146 465Q143 470 140 474Q137 479 133 483Q129 487 124 490Q120 494 115 496Q110 498 104 499Q99 500 93 500Q87 500 82 499Q77 498 72 496Q66 494 62 490Q57 487 53 483Q49 479 46 474Q43 470 41 465Q39 460 38 454Q36 449 36 443V219Q36 120 91 62Q148 0 248 0Q313 0 362 27Q362 26 363 25Q366 21 370 17Q374 13 378 10Q383 6 388 4Q394 2 399 1Q404 0 410 0Q416 0 422 1Q427 2 432 4Q437 6 442 10Q446 13 450 17Q454 21 457 26Q460 30 462 35Q465 40 466 46Q467 51 467 57ZM177 607Q173 603 170 598Q167 594 164 589Q162 584 161 578Q160 573 160 567Q160 561 161 556Q162 550 164 545Q167 540 170 536Q173 531 177 527Q181 523 186 520Q190 517 195 514Q200 512 206 511Q211 510 216 510Q222 510 228 511Q233 512 238 514Q244 517 248 520Q253 523 257 527L342 612Q346 616 349 620Q352 625 354 630Q356 635 358 640Q359 646 359 652Q359 658 358 664Q356 669 354 674Q352 679 349 684Q346 688 342 692Q338 696 334 699Q329 702 324 704Q318 707 312 708Q307 709 302 709Q296 709 290 708Q285 707 280 704Q275 702 270 699Q266 696 262 692Z",518],\u00E7:["M357 338Q360 333 364 330Q369 326 374 324Q379 321 384 320Q390 318 396 318Q401 317 406 318Q412 318 418 320Q423 321 428 324Q432 326 436 330Q441 333 444 338Q448 342 450 347Q453 352 455 357Q457 362 458 368Q458 374 458 380Q457 385 456 390Q454 395 451 400Q448 405 445 410Q410 452 361 476Q310 500 254 500Q149 500 76 428Q4 355 4 250Q4 145 77 73Q132 18 205 4V-5Q205 -11 206 -16Q207 -22 209 -27Q211 -31 213 -35Q212 -35 211 -36Q205 -37 200 -40Q195 -43 191 -46Q187 -50 184 -54Q180 -58 177 -63Q174 -68 172 -74Q171 -79 170 -84Q170 -90 170 -96Q171 -101 172 -106Q174 -112 176 -117Q179 -122 182 -126Q186 -130 190 -134Q195 -137 200 -140Q205 -143 210 -144Q263 -161 306 -152Q372 -138 386 -81Q400 -25 364 14Q360 18 356 22Q358 23 361 24Q410 48 445 90Q448 95 451 100Q454 105 456 110Q457 115 458 120Q458 126 458 132Q457 138 455 143Q453 148 450 153Q448 158 444 162Q441 167 436 170Q432 174 428 176Q423 179 418 180Q412 182 406 182Q401 183 396 182Q390 182 384 180Q379 179 374 176Q369 174 364 170Q360 167 357 162Q317 113 254 113Q196 113 156 152Q117 192 117 250Q117 308 156 348Q196 387 254 387Q317 387 357 338Z",458],"&":["M541 290Q542 296 542 302Q541 307 540 312Q538 318 536 322Q533 327 530 332Q526 336 522 340Q517 343 512 346Q508 349 502 350Q497 352 492 352Q486 353 480 352Q475 352 470 350Q464 349 459 346Q454 344 450 340Q445 337 442 333Q438 329 436 324Q433 319 431 314Q429 308 429 303Q423 251 403 212Q368 248 327 288Q304 311 285 330Q308 344 321 357Q379 408 379 482Q379 556 336 604Q290 655 218 655Q146 655 99 607Q53 560 53 490Q53 430 105 360Q84 346 70 335Q11 281 11 204Q11 113 79 55Q144 0 245 0Q335 0 404 46Q416 32 426 20Q430 16 434 12Q439 9 444 6Q449 4 454 2Q459 1 464 0Q470 0 476 0Q482 1 487 2Q492 4 497 7Q502 10 506 14Q511 17 514 22Q517 26 520 31Q523 36 524 41Q526 46 526 52Q527 58 526 64Q525 69 524 74Q522 79 520 84Q517 89 513 93Q500 109 484 127Q531 195 541 290ZM324 131Q289 113 245 113Q186 113 153 142Q124 165 124 204Q124 231 146 250Q157 260 181 274Q209 244 248 207Q289 166 324 131ZM205 415Q167 463 167 490Q167 541 218 541Q266 541 266 482Q266 459 246 441Q234 431 205 415Z",542],"+":["M116 345Q110 345 104 344Q99 343 94 341Q89 339 84 336Q79 333 75 329Q71 325 68 320Q65 316 63 310Q61 305 60 300Q59 294 59 288Q59 283 60 278Q61 272 63 267Q65 262 68 257Q71 252 75 248Q79 245 84 242Q89 238 94 236Q99 234 104 233Q110 232 116 232H206V142Q206 136 207 130Q208 125 210 120Q212 115 215 110Q218 106 222 102Q226 98 231 94Q236 91 241 89Q246 87 252 86Q257 85 262 85Q268 85 274 86Q279 87 284 89Q289 91 294 94Q299 98 302 102Q306 106 310 110Q313 115 315 120Q317 125 318 130Q319 136 319 142V232H409Q415 232 420 233Q426 234 431 236Q436 238 440 242Q445 245 449 248Q453 252 456 257Q460 262 462 267Q464 272 465 278Q466 283 466 288Q466 294 465 300Q464 305 462 310Q460 316 456 320Q453 325 449 329Q445 333 440 336Q436 339 431 341Q426 343 420 344Q415 345 409 345H319V436Q319 441 318 446Q317 452 315 457Q313 462 310 467Q306 472 302 476Q299 480 294 483Q289 486 284 488Q279 490 274 491Q268 492 262 492Q257 492 252 491Q246 490 241 488Q236 486 231 483Q226 480 222 476Q218 472 215 467Q212 462 210 457Q208 452 207 446Q206 441 206 436V345Z",525],"!":["M181 598Q181 603 180 608Q179 614 177 620Q175 625 172 630Q169 634 165 638Q161 642 156 645Q151 648 146 650Q141 652 136 654Q130 655 124 655Q119 655 114 654Q108 652 103 650Q98 648 93 645Q88 642 84 638Q81 634 78 630Q74 625 72 620Q70 614 69 608Q68 603 68 598V235Q68 229 69 224Q70 218 72 213Q74 208 78 203Q81 198 84 194Q88 190 93 187Q98 184 103 182Q108 180 114 179Q119 178 124 178Q130 178 136 179Q141 180 146 182Q151 184 156 187Q161 190 165 194Q169 198 172 203Q175 208 177 213Q179 218 180 224Q181 229 181 235ZM190 66Q190 93 171 112Q152 132 125 132Q97 132 78 112Q59 93 59 66Q59 39 78 20Q97 0 125 0Q152 0 171 20Q190 39 190 66Z",249],".":["M190 66Q190 93 171 112Q152 132 125 132Q97 132 78 112Q59 93 59 66Q59 39 78 20Q97 0 125 0Q152 0 171 20Q190 39 190 66Z",249],"\u2665":["M310 640C270 720 40 700 40 470C40 260 250 110 310 20C370 110 580 260 580 470C580 700 350 720 310 640Z",620]}};var mn="#FBF8F2",je="#FFFFFF",Df="#8A4F2B",Fr="#EEF2F6",xt=(i,e=-.82,t=1.12,n)=>["buque",i,e,0,t,"",n],Mt=(i,e=-.6,t=.68,n)=>["doces",i,e,0,t,"",n],Wt=(i,e,t=1,n)=>["arranjo",i,e,0,t,"",n],cn=(i,e,t=0,n)=>["bandeja",i,e,8,t||.9,"",n],ln=(i,e,t,n)=>["cilindro",i,e,0,t,"",n],Xa=(i,e,t,n,s)=>["urso",i,e,t,n,"",s],Lr=(i,e,t,n,s)=>["numero",i,e,t,n,s],Zt=(i,e,t=1)=>["samambaia",i,e,0,t],En=(i,e,t=.85,n)=>["chao",i,e,0,t,"",n],ti=i=>[["cortina",-.02,-1.68,0,1.22,"",i]],pi=i=>[["pendentes",-.78,-1.05,0,1,"",i],["pendentes",.82,-1.05,0,.98,"",i]],xs=(i=.7,e=1.2,t=0)=>["tapete",t,i,0,e,"","#F4EDE0"],Je=(i,e,...t)=>[i(-e,...t),i(e,...t)],Ct=(i,e,t=1.08,n)=>["bolo",i,e,0,t,"",n],Kh=[je,mn,je,je,"#F1EBD8"],Jh=["#B5201A","#8E1A1A","#C9423A"],ac=["#8FB4DA","#F4EFDC","#5B8FC4"],k2=["#B9A4D0","#F3EEF6","#F1C5A8","#8A6A3E"],Ff=["#D9327C","#F6B6CF","#F6B6CF"],Hi=[je,"#F1EBD8"],qa=["#C39BDA","#E3C6EE"],St=(i,e,t,n,s,r,a,o)=>({id:i,real:1,n:e,t,ig:"p/"+n,pal:s,amb:r,gc:a,l:o}),rn="casamento",Nr="15 anos",Ur="infantil",jh="empresa",Lf="adulto",Nf=[St("c-royal","azul royal com vime",rn,"DIjYa3mu7wq",15,"sala",{painel:"#F7F1E6",flor:"#2E62B8"},[...ti(),...pi(Hi),["madeira",0,-.75,0,1.05],Ct(.12,-.78),xt(-.72),xt(.92),Mt(-.32),Mt(.55),["vime",-1.6,-.15,0,1.1],xt(-1.6,-.2,.95),["vime",-1.95,.55,0,.95],cn(-1.95,.55),["malas",-.05,-.15,0,.7],Wt(-.05,-.15,.7,"#9CC8E0"),Zt(-.75,-.1,.85),Zt(.6,-.05,.85),["estante",1.75,-.55,-8,.62],["malas",1.75,.3,-12,.85],["croche",1,.85,0,.8]]),St("c-lilas","lil\xE1s com folhagem pendurada",rn,"DJSbd8_OLIH",1,"noite",{painel:"#EADFCB"},[...ti(),...pi(qa),["ripadona",0,-.65,0,1.08],Ct(0,-.68,1.15,["#EAF0F6","#DCE6F1"]),...Je(xt,.8,-.75,1.15,k2),Wt(-.38,-.72,.85),Wt(.4,-.72,.85),...Je(Mt,.74,-.42),["ripada",1.75,-.2,0,1.05,"","#8F5230"],Wt(1.75,-.25,1.25),["ripada",-1.8,-.3,0,1,"","#8F5230"],cn(-1.8,-.3),["malas",.75,.15,0,.7]]),St("c-janelas","entrada com janelas no gramado",rn,"DZm9g39jqUk",12,"gramado",{flor:je},[["janelas",0,-.35,0,1.12,"",[je,je,"#F7F0E0"]],...[-1.05,-1.7].flatMap(i=>[["cadeiras",-1.8,i],["cadeiras",1.8,i],...Je(Wt,.62,i,.8)])]),St("c-luz","branco com parede de madeira",rn,"DGP99Gwufks",12,"madeira.2",{painel:mn,flor:je},[["varal",0,-1.75],...pi(Hi),["madeira",-1.05,-.85],["madeira",1.05,-.85],...[.95,1.85].flatMap(i=>Je(xt,i,-.88,1.08,[null,null,null,"#EDE6D8"])),...Je(Mt,1.35,-.7),["carretel",0,-.2,0,1.12],["fileira",0,-.12,0,.5],Ct(0,-.22,1.1),...Je(Zt,.95,.05),["vime",-1.7,.15],["velas",-1.7,.15],["malas",1.75,.2,-8,.9],["croche",0,.8,0,.95]]),St("c-terracota","terracota, palha e trigo",rn,"DJ3KnVGunwi",4,"sala",{painel:"#FBF6EC",flor:"#D9703E"},[...ti(),...pi(Hi),["madeira",.1,-.8,0,1.05],Ct(.28,-.82),xt(-.5,-.88),xt(.92,-.88),Mt(-.15),["pedestal",-1.65,-.2,0,1.05],xt(-1.65,-.28),cn(-1.6,-.02,.8),["carretel",-.35,-.05,0,.72],Mt(-.35,-.05,.5),Zt(.35,.05),["bancada",1.05,-.05,0,.42,"",["#CBD5B8","#E4EAD8",Df]],["vime",1.75,.25,0,.95],En(1.75,.72,.75),["pampas",2.15,-.75],xs(.7,.85,-.6)]),St("c-rio","altar no deck do rio",rn,"DUk_-b0jhV6",12,"deck",{flor:je},[["arcoflor",0,-1.1,0,1.08],["madeira",0,-.95,0,.5,"","#4A2C1E"],Wt(0,-.95,1.05),["croche",0,-.05,0,1.05],["love",-1.7,.35,18,.95],Zt(-1.5,-.95,1.05),Zt(1.45,-.95,.95),En(1.75,-.3,.8)]),St("c-gerbera","tr\xEAs mesinhas e g\xE9rbera",rn,"DJusjvoulLN",4,"jardim",{painel:je,flor:"#E2562E"},[["pergolado",0,-1.25,0,.95,"",["#E2562E","#F2A24C",je,je,"#6B4227"]],["pendentes",0,-.95,0,.95,"",["#E2562E","#F2A24C"]],["ripada",0,-.55,0,1.3,"","#9A4A26"],Ct(.1,-.55,.9,[mn,mn,"#D4281C","#D4281C","#E2562E"]),["ripada",-.98,-.3,0,1.12,"","#9A4A26"],xt(-1.05,-.38,1.05),cn(-.88,-.15,.8),["ripada",.98,-.25,0,.95,"","#9A4A26"],Wt(.98,-.25,1.1),["malas",.55,.35,-6,.85],Wt(.55,.35,.95),En(-1.55,.3,.75),["croche",-.6,.75,0,.85]]),St("c-ripa","branco e verde na madeira",rn,"DZc7XxwjkGx",12,"madeira",{painel:mn,flor:je},[...Je(i=>["cortina",i,-1.75,0,.95],1.75),...pi(Hi),["ripadona",0,-.65,0,1.05,"","#A8622F"],Ct(0,-.68,1.05,Kh),...Je(xt,.74,-.75,1.3,[je,je,"#E9E3B4",Fr]),Mt(-.35,-.42),cn(.4,-.42),["ripada",-1.65,-.15,0,1,"","#A8622F"],Wt(-1.65,-.15,.9),En(0,.1,.75),["pampas",1.6,-.2,0,.85,"",["#B9C27A","#4A2C1E"]],xs(.55,.95)]),St("c-sitio","cilindros de madeira \xE0 noite",rn,"Dd2CyJ3GaYB",12,"jardim.2",{flor:je},[["cupulas",-.55,-.85],["cupulas",1.35,-.9,0,.98],["tronco",0,-.5,0,1.12],Ct(0,-.5,1.2,Kh),...Je(i=>["bancada",i,-.85,0,.88,"",["#D9B480","#C79E68","#D9B480"]],1.45),...Je(i=>["fileira",i,-.92,0,1.05],1.42),["tronco",-.82,.05,0,.75],Mt(-.82,.05,.6),["tronco",.85,-.02,0,.9],Mt(.85,-.02),...Je(En,1.6,.05,1.1),["velas",-.25,.25,0,1.3],["velas",.3,.25,60,1.3]]),St("c-lavanda","fileira de lavanda",rn,"DR-VBlBj3m0",1,"sala",{painel:"#F4ECDC"},[["cortina",-.8,-1.65,0,1.15],["cortina",1.6,-1.68,0,1.12],["pendentes",-.2,-1.05,0,1.02,"",qa],["pendentes",1.6,-1.05,0,1,"",qa],["espelhada",.15,-.75],["espelhada",1.95,-.75],["fileira",.1,-.85,0,1.18],["fileira",1.75,-.85,0,1.18],cn(-.3,-.55),cn(.55,-.55),cn(1.4,-.55),["carretel",-1.55,-.3,0,1.15],Ct(-1.55,-.32,1.12),En(-1.4,.15,.75),["vime",-.45,.05,0,.8],Wt(-.45,.05,.7),Zt(.3,.05,.9),["vime",1,.1],Mt(1,.1),Zt(1.75,.05,.95),["croche",-.1,.95]]),St("c-coracao","mesinhas de vime",rn,"DCSeRBsO8CC",14,"cortinas",{flor:je,painel:"#F6DCCB"},[...Je(i=>["redondo",i,-1.4,0,.98,"",["#F6DCCB","#F6DCCB"]],.62),["pendentes",0,-1.1,0,.8,"",Hi],["carretel",-.1,-.35,0,1.25],Ct(-.1,-.35,1.1,[je,"#F3E3C0"]),["carretel",.95,-.4,0,1.12],xt(.95,-.4,1.2,[je,"#F2D9C4",je,Fr]),["carretel",.5,.3,0,.72],Wt(.5,.3,.85),["acrilico",-1.35,-.45,0,.95,"","#2B2A2C"],Wt(-1.35,-.45),["acrilico",-.98,.1,0,.72,"","#2B2A2C"],cn(-.98,.1,.8),Zt(-1.85,.1,.75),["croche",-1.35,.85,0,.7,"","#D9B878"]]),St("c-laranja","bolo na mesa redonda",rn,"C3T0pYTNsWu",4,"noite",{painel:"#F7F1E6",flor:"#EE8A3C"},[...ti(),...pi(Hi),...Je(i=>["madeira",i,-.85,0,.85],1.4),...Je(xt,1.08,-.9),...Je(xt,1.85,-.9,1.05),...Je(Mt,1.45,-.72),["pedestal",0,-.3,0,1.12],["fileira",0,-.18,0,.62],Ct(0,-.32,1.12),...Je(Zt,1.45,0),...Je(En,.77,.05,.65),["lanterna",0,.45,0,.85],xs()]),St("c-verde","balc\xE3o verde escuro",rn,"DCzbcggvapc",12,"sala",{painel:"#FBF6EC",flor:je},[...ti(),...pi([je,"#F6DDE2"]),["bancada",0,-.7,0,.95,"",["#1F5A34","#2C6B42","#6B3B22"]],Ct(0,-.72,1.15,[je,mn]),...Je(Mt,.55,-.6,.75),...Je(En,.35,-.05,.9),...Je(i=>["ripada",i,-.65],1.5),...Je(xt,1.5,-.7,1.2,[null,null,null,Fr]),["carretel",-1.75,.1,0,.8],Wt(-1.75,.1,.85),["ripada",1.2,0,0,.95],cn(1.2,0)]),St("c-vermelha","vermelho cl\xE1ssico",rn,"C3iW4eFOkfO",13,"noite",{painel:"#F7F1E6",flor:"#B5201A"},[...ti(),...pi(Hi),["madeira",0,-.75,0,1.1,"","#5F2F1C"],...Je(xt,.75,-.8,1.2,Jh),Ct(0,-.78),...Je(Mt,.39,-.55,.7,"#C2281F"),...Je(i=>["ripada",i,-.5,0,1.05,"","#4A2C1E"],1.72),...Je(xt,1.72,-.58,1.15,Jh),En(-1.5,.35,.9),["malas",.35,.1,0,.8],["lanterna",.95,.15,0,.8],xs(.7,1.3)]),St("c-porta","janelas com flor laranja",rn,"DBGXyD6ug_B",4,"gramado.1",{flor:"#EE8A2F"},[["janelas",0,-.35,0,1.12,"",["#EE8A2F","#F6C945",je]],["argola",0,-1.85,0,.72,"",["#C2532E","#EE8A2F","#A8703A","#B07A3A"]],...Je(i=>["cadeiras",i,-1.15],1.8),...Je(En,2.05,.25,.7)]),St("q-gemeas","mesas espelhadas e LED",Nr,"DKJFpqYMx2D",13,"noite",{painel:"#24262E",flor:"#F0A184",mesa:"#E9A9A0"},[...Je(i=>["chuva",i,-1.7,0,1.05],1.55),...Je(i=>["espelhada",i,-.75,0,1.02],1.55),...[[.9,1.25],[1.5,1.1],[2.1,.95]].flatMap(([i,e])=>Je(xt,i,-.8,e,[null,null,null,Fr])),...Je(cn,1.2,-.55),...Je(cn,1.8,-.55),["cilindros",0,-.4,0,.88],Ct(0,-.4,1.12,[mn,"#E9A9A0","#E2562E","#F0A184","#E2562E"]),Mt(.66,-.26,.45),["neon",.1,.32,0,1,"15"]]),St("q-azul","azul de princesa",Nr,"C944TDuu5An",5,"noite",{painel:"#4F8FCB",flor:"#3E78C9"},[["escada",0,-.4,0,1.35,"","#1F3F86"],["chuva",-1.1,-1.7,0,1.08],["chuva",1.6,-1.72,0,1.08],...Je(i=>["espelhada",i,-.85],1.35),...Je(xt,.95,-.9,1.15),...Je(Mt,1.6,-.75,.85),["velas",-.65,-.7],["acrilico",0,-.3,0,.9],Ct(0,-.3,1.3,["#7FB6C9","#A9D3DE","#CAA869",je,"#CAA869"]),En(-.05,.2,.8),["neon",1,.25,-8,1.1,"15"]]),St("q-bela","vermelho, dourado e rosas",Nr,"DCC6MMHvCUO",13,"noite",{painel:"#EFE2CC",flor:"#B5201A"},[["escada",0,-.4,0,1.35,"","#A3161A"],["chuva",-.75,-1.7,0,1.08],["chuva",1.4,-1.72,0,1.08],...Je(i=>["espelhada",i,-.95,0,1,"","#D8B66A"],1.02),...[-1.4,-.5,1.45].map(i=>xt(i,-1,1.15,Jh)),...Je(Mt,.95,-.8,.75),["acrilico",.35,-.15,0,.85],Ct(.35,-.15,1.2,[je,mn,"#A3161A","#B5201A","#C9423A"]),["carretel",-1.65,-.2,0,.95],cn(-1.65,-.2),["neon",1.05,.25,-10,1,"15"],En(.45,.32,.75)]),St("q-jardim","jardim com flor rosada",Nr,"DIJgTlNuogo",14,"noite",{painel:"#F3DDDA",flor:"#F09A8C"},[...ti(),...pi([je,"#F6DDE2"]),...Je(i=>["madeira",i,-.85,0,.85],1.5),...Je(xt,1.1,-.9,1.1),...Je(xt,1.92,-.9,1.05),...Je(Mt,1.5,-.72),["pedestal",-.1,-.25,0,1.15],["fileira",-.1,-.1,0,.65],Ct(-.1,-.3,1.2),["neon",.95,.1,-8,.95,"15"],Zt(-1.25,-.05,.95),Zt(1.75,0,.9),["lanterna",-.1,.55,0,.8],xs(.6)]),St("q-borboleta","azul e prata com bal\xF5es",Nr,"CowLEDQM8kj",5,"sala",{painel:"#EDF3FA",balao:"#2E62D8",mesa:"#2E62D8"},[...ti("#EFF3F8"),["portal",-1.15,-1.4,0,.95,"","#1F3C96"],["redondo",-.1,-1.35,0,1.08,"",["#F3F7FC","#C9CBD0"]],["portal",1.15,-1.4,0,.85,"","#7FB2D8"],["coluna",-1.6,-1.15,0,.95,"",["#2E62D8","#A9D0F4","#2E62D8"]],["cacho",-.75,-1.1,0,.9,"",["#C9CDD4","#DDE0E6","#C9CDD4"]],["coluna",1.75,-1.1,0,.85,"",["#C9CDD4","#A9D0F4","#2E62D8"]],["comoda",-.05,-.5,0,1.15,"",["#DDE7DC","#CAA869"]],Ct(-.05,-.5,.8,["#2E4FB0","#4C7BD9","#7FB2F0",je,"#A9D0F4"]),...Je(cn,.42,-.4,.7),ln(-1.15,-.1,.95,"#2A6FD6"),xt(-1.15,-.15,.95,[je,je,"#CFE2F5","#24375A"]),ln(1.1,-.35,1.1,"#1F3C96"),xt(1.15,-.4,1.15,[je,"#5B8FD8",je,"#24375A"]),ln(.85,.2,.75,"#DCEAF6"),Mt(.85,.2,.5),Lr(-1.6,.45,12,.7,"15"),xs(.55,1)]),St("q-tropical","flores coloridas e vime",Nr,"DCeaOWbODqK",3,"sala",{painel:"#F7F1E6",flor:"#E03C5A"},[...ti(),["cupulas",-.7,-1,0,.98],["cupulas",.95,-1,0,.98],["madeira",0,-.75,0,1.05],...Je(xt,.75,-.8,1.12,["#E03C5A","#F28A3C","#F6C945",Fr]),Ct(0,-.78,.95),...Je(Mt,.39,-.55),["estante",-.95,.05,0,.55,"",["#C98F4E","#F28A3C",mn]],["neon",-.05,.2,0,.95,"15"],["carretel",1.55,-.15],Wt(1.55,-.15,1.1,["#E03C5A","#F28A3C","#F6C945"]),["pampas",2,-.8,0,.95],["pedestal",-1.8,-.3],Mt(-1.8,-.3,.8),["croche",-.5,.95,0,.85]]),St("k-mar","fundo do mar",Ur,"C9Z4b7IumC5",18,"sala",{balao:"#B58BB8",painel:"#B9A6E0"},[["portal",-1.1,-1.35,0,1,"","#F1ECEA"],["portal",0,-1.4,0,1.02,"","#A898D8"],["arco",1.15,-1.35,0,.68,"",mn],["coluna",-1.75,-1.15,0,.95,"",["#E9B9D4","#B58BB8","#F3D3E2"]],["cacho",.5,-1.15,0,.85,"",["#B58BB8","#C9A4CC","#B58BB8"]],["coluna",1.6,-1.05,0,.85,"",["#6DB24A","#E9B9D4","#8FC46C"]],["palco",0,.05,0,1.05,"","#F0B9CC"],["acrilico",0,-.05,0,.85],Ct(0,-.05,1.02,["#A9DCD6","#F3C1D8","#F3C1D8","#A9DCD6","#B9A6E0"]),ln(-1.2,-.4,1.05,"#A8A2C4"),Wt(-1.2,-.4,1.1,["#F2A66C","#F6C945","#8FD0CF"]),["acrilico",1,-.45,0,.95],Wt(1,-.45,1.1,["#F2A66C","#F6C945","#8FD0CF"]),ln(1.6,.02,.85,"#F3D3E2"),Mt(1.6,.02,.55),["neon",-1.35,.35,12,.9,"2"],Xa(1.05,.42,-15,.65,["#A9DCD6","#F3C1D8"])]),St("k-margarida","margaridas e arco-\xEDris",Ur,"C60mQ4wu6zB",2,"cortinas",{painel:"#F0C4BE",balao:"#F6C9C6"},[["portal",-1.65,-1.4,0,.9,"","#F2D2BC"],["portal",-.75,-1.45,0,1,"","#E8AFA8"],["portal",1.3,-1.4,0,.82,"","#EDBDB9"],["arcoiris",.3,-1.35,0,.78,"",["#EFB2B0","#FBF1E6","#D9A84E","#F6D5CF",je]],...[[-2.15,.95],[1.95,.9]].map(([i,e])=>["coluna",i,-1.1,0,e,"",["#F8D3D0","#FBEBC4","#F3BFA8"]]),["cacho",-.35,-1.15,0,.7,"",["#F8D3D0","#FBEBC4","#F3BFA8"]],["margaridas",-1.75,-.9,0,.7,"",[je,"#F7C531"]],["margaridas",1.7,-.85,0,.65,"",[je,"#F7C531"]],ln(-1.35,-.3,1.12,"#F6E7A8"),Wt(-1.35,-.3,1,[je,je,"#F7C531"]),ln(-.72,.02,.85,"#E9C6DA"),Mt(-.72,.02,.5),["palco",.1,.1],["acrilico",.1,-.05,0,.82],Ct(.1,-.05,.95,[mn,"#EFB2B0",je,je,"#F7C531"]),ln(1.2,-.3,1.12,"#F3C9D4"),Wt(1.2,-.3,1,[je,je,"#F7C531"]),["pampas",.78,-.95,0,.75],Lr(1.45,.5,-10,.65,"2"),["croche",-1.55,.85,0,.75]]),St("k-circo","circo candy",Ur,"CrjCCzYO9Ik",18,"sala",{painel:"#F6E4EC"},[...ti("#E3C9A4"),["xadrez",0,.15,0,1,"",["#FBF3C8","#F2AFC4"]],["portal",-1.3,-1.5,0,1,"","#8FB6D0"],["redondo",-.2,-1.35,0,1.08,"",["#F8EDF2","#F2AFC4"]],["portal",1.05,-1.45,0,1,"","#A6D3E8"],["portal",1.75,-1.4,0,.85,"","#A79CCB"],["baloes",-.55,-1.15,0,.88,"",["#F29BB2","#A98BD0","#A9E0C4","#F6E39A"]],["cacho",1.55,-1.1,0,.9,"",["#A98BD0","#F6E39A","#8FC8EA"]],["comoda",0,-.45,0,1.18,"",["#F2A7A9","#CAA869"]],Ct(-.2,-.45,.95,["#F6C6CE","#A9E0D4","#F6E39A","#A98BD0","#F29BB2"]),Mt(.35,-.4,.55),ln(-.95,-.1,.95,"#DCD0EE"),xt(-.95,-.15,.85,["#F28A5C","#F6C945","#F2A7A9","#F3C1C4"]),ln(.98,-.15,1.12,"#D9CDEF"),Mt(.98,-.15,.55),ln(1.6,.12,.75,"#A9E0C4"),ln(-1.6,.05,.75,"#E6D3EE"),Xa(-1.6,.05,15,.6),Xa(.45,.25,-15,.7),["neon",1.75,-1.25,0,.8,"1",null,1.1]]),St("k-safari","saf\xE1ri aquarela",Ur,"CloEELxO2h8",10,"sala",{painel:"#F4F1EA"},[["tapete",0,.1,0,1.6,"",["#5E8A45","#4F7A3A"]],["portal",-1.05,-1.45,0,1,"","#D9A98A"],["redondo",0,-1.35,0,1.08,"",["#F6F3EC","#D9C4A2"]],["portal",1.15,-1.45,0,.9,"","#C99678"],["coluna",-1.7,-1.05,0,1,"",["#9DAA62","#F4C9A8","#A9DCC6"]],["cacho",-1.25,-.95,0,.8,"",["#A9DCC6","#8A6250","#A9DCC6"]],["coluna",1.75,-1.05,0,1,"",["#F4C9A8","#9DAA62","#8A6250"]],["madeira",.15,-.55,0,.62,"","#B98352"],Ct(0,-.55,.9,[mn,"#A9DCC6","#6E9A4C","#F2A66C","#6E9A4C"]),Xa(.5,-.5,-20,.5,["#A9642F","#D9A24C"]),ln(-.95,-.4,1.15,"#C6E3D8"),Wt(-.95,-.4,1.05,["#F2A66C","#F6D9A8","#E58A3C"]),ln(-.5,-.05,.82,"#C6E3D8"),Mt(-.5,-.05,.55,"#6E9A4C"),Zt(.15,.2,1.1),Xa(-1.3,.35,25,1.25,["#C9793C","#E9B87A"]),["acrilico",1,.05,0,.72,"",je],Mt(1,.05,.6,"#A9DCC6"),Zt(1.75,.2,.8)]),St("k-rei","azul e dourado de rei",Ur,"CloAAH3uDAV",15,"sala",{painel:"#2B3F86",balao:"#2B62B8",mesa:"#4B5FB0"},[["chuva",0,-1.8,0,1.15,"",["#24304E",je]],["redondo",1.05,-1.3,0,1,"",["#3B4FA0","#CAA869"]],["portal",-.45,-1.5,0,.95,"","#4B5FB0"],["redondo",-.45,-1.38,0,.72,"",["#EEE9E0","#CAA869"]],["baloes",-.35,-1.12,0,.95,"",["#2B62B8","#3E7CD0","#CAA869","#CAA869"]],["cacho",2,-1.05,0,.85,"",["#2B62B8","#CAA869","#2B62B8"]],["madeira",-.5,-.65,0,.6,"","#9A6A3C"],...[-.92,-.08].map(i=>xt(i,-.7,.85,["#5E8A45","#6E9A4C","#5E8A45","#EDE6D8"])),Ct(-.5,-.65,.8,[mn,"#4B78C9","#CAA869","#CAA869",je]),ln(.55,-.2,.9,"#4B5FB0"),Mt(.55,-.2,.55,"#CAA869"),ln(1.3,-.15,1.12,"#5066BC"),Mt(1.3,-.15,.65,"#CAA869"),["escadinha",-1.85,-.75,14,.95],["tapete",0,.4,0,1.3,"","#D8CDB8"],Lr(-1.15,.35,12,.75,"1")]),St("k-doce","festa de doces",Ur,"C9aBiCsJQD1",17,"madeira",{painel:"#8FD8E4"},[["redondo",-.65,-1.3,0,1,"",["#7FD6E2","#F7A8C4"]],["redondo",.8,-1.35,0,1,"",["#F7E36A","#F0609C"]],["cacho",-1.25,-1.05,0,.9,"",["#F9C1D9","#FBEEA0","#F9C1D9"]],["coluna",1.75,-1,0,1,"",["#A9E5C6","#3E9BDC","#A77BE0"]],["cacho",1.2,-.95,0,.85,"",["#A77BE0","#FBEEA0","#F9C1D9"]],ln(0,-.2,1.15,"#F2C27A"),Ct(0,-.2,.85,["#F9A8C8","#BFF0D8","#F7E36A","#8FD8E4","#F0609C"]),["cilpoa",-.95,-.1,0,.95,"",["#F58AB4",je]],Mt(-.95,-.1,.6),["cilpoa",1.15,-.05,0,.9,"",["#F9A8C8","#FBEEA0"]],Mt(1.15,-.05,.55),...Je(i=>["acrilico",i,-.42,0,.95],.56),...Je(Mt,.56,-.42,.6),ln(-1.45,-.55,.9,"#A9E5C6"),xt(-1.45,-.6,.85,["#F7E36A","#8FD8E4",je,"#A9E5C6"]),["escadinha",-2.05,-.7,14,.9],Lr(.55,.4,-8,.7,"7"),["presente",-.45,.4,12,.8]]),St("e-lounge","lounge de madeira",jh,"Dd30npwoGBd",9,"cortinas",{flor:"#F6C945"},[["banco",0,-1,0,1.1,"",["#B0692F","#C9241E","#F4F1EA"]],["banco",-1.55,-.05,62,1,"",["#B0692F","#C9241E","#F4F1EA"]],["banco",1.55,-.05,-62,1,"",["#B0692F","#F4F1EA","#C9241E"]],["madeira",0,.15,0,.48,"","#A05A2A"],Wt(0,.15,1.1,["#F6C945",je,"#CFE0D4"]),["bancada",0,-1.85,0,1.15,"",["#F4F4F2","#E3E3E0",Df]],...Je(Zt,1.9,-1.35,1.4),["varal",0,-1.2],xs(.15,1)]),St("e-salao","sal\xE3o vermelho e azul",jh,"Dd30npwoGBd",19,"sala",{cadeira:je},[["parede",0,-2,0,1.15,"",["#24375A","#C9241E"]],["baloes",-.1,-1.75,0,1.1,"",["#D3281F",je,"#D3281F",je]],...[[-1.75,-.05,"#C9241E"],[0,.15,"#24375A"],[1.75,-.05,"#C9241E"],[-1.05,1.5,"#24375A"],[1.05,1.5,"#C9241E"]].map(([i,e,t],n)=>["convidados",i,e,n*17,.82,"",[t,"#F6C945",je,"#C9241E",je]])]),St("e-jantar","mesas claras com flor tropical",jh,"Dd30npwoGBd",16,"noite",{cadeira:je,mesa:"#D9DCE4"},[["bancada",0,-1.65,0,1.15,"",["#B3161B","#C9241E","#8E1418"]],xt(0,-1.65,1.45,["#D3281F","#F6A12F","#F6C945",Fr]),...Je(cn,.65,-1.55,1.2),...[[-1.55,.1],[1.55,.1],[0,1.35]].map(([i,e],t)=>["convidados",i,e,t*20,.95,"",[null,"#D3281F","#F6A12F","#F6C945",je]]),...Je(Zt,2.35,-1.3,1.4),["varal",0,-.6]]),St("a-rosa","70 anos em rosa antigo",Lf,"CjIfe0AuCCP",2,"sala",{painel:"#D9A0A2",flor:"#E9A9A6"},[["parede",0,-1.5,0,1.05],["pendentes",-.1,-.9,0,.95,"",["#E9A9A6","#F6DDD6"]],["madeira",0,-.6,0,1.05,"","#7A3A24"],Ct(-.05,-.6,.85,["#FBF4EA","#EBC9A8","#E0607E","#E9A9A6","#E0607E"]),xt(-.75,-.65,1.05,["#E9A9A6","#F6DDD6","#F0C08C","#C98B6E"]),xt(.9,-.6,1.1,["#E9A9A6","#F6DDD6","#E07A6C","#C98B6E"]),...Je(Mt,.42,-.4,.75,"#E0408A"),["malas",0,.05,0,.75,"",mn],Zt(0,.05,.8),["acrilico",1.75,-.45,0,.9],Wt(1.75,-.45,1.1),Lr(-1.55,.1,12,.75,"70"),xs(.55,.95)]),St("a-ouro","bodas de ouro",Lf,"CWqwgEBPRqB",7,"noite",{painel:"#E9D9BC",flor:"#E3A48E"},[["chuva",-.02,-1.65,0,1.2,"",["#D9C4B4",je]],["bancada",0,-.7,0,1.12,"",["#CDBB98","#D6C6A6","#D8C9AA"]],Ct(0,-.7,.95,["#FBF4EA","#D9A07E","#F6EBDD","#F6EBDD","#CAA869"]),...Je(xt,.85,-.75,1.2,["#E3A48E","#F2D5C4","#D98070"]),...Je(Mt,.41,-.52,.85),Lr(1.65,.05,-14,.85,"50"),En(-.6,0,.8),Zt(-1.7,-.4,1.2),Zt(.55,.05,.85),["velas",-1.25,.1,0,1.2],["malas",-1.75,.3,10,.75,"",mn]])],Uf=[St("f-lavanda","lavanda e cilindros de madeira",rn,"DcQizyIkYb6",1,"jardim.2",{},[["cupulas",-.55,-.85,0,1,"",qa],["cupulas",1.35,-.9,0,.98,"",qa],["tronco",-.35,-.4,0,1.15],Ct(-.35,-.4,1.2,Kh),["bancada",1.15,-.75,0,.92,"",["#C79A5E","#B58850","#D3A768"]],["fileira",1.15,-.85,0,1.15],cn(.75,-.55),cn(1.5,-.55),["tronco",-1.3,-.35,0,.85],Wt(-1.3,-.35,1.45),En(-1.65,.2,1.05),["tronco",.42,.05,0,.68],cn(.42,.05),["velas",-.75,.35,0,1.4],["velas",.05,.35,40,1.3]]),St("f-pink","rosa pink na mesa ripada",rn,"DdCMIAZoInV",3,"sala",{painel:"#F6EDDC",flor:"#D9327C"},[...ti(),...pi(Hi),["ripadona",0,-.7,0,1.08],Ct(0,-.72,1.25,[je,mn,"#F08AB4","#F6B6CF","#F08AB4"]),["fileira",0,-.45,0,.42,"",["#F6B6CF",je,"#D9327C"]],...Je(xt,.82,-.78,1.12,Ff),...Je(Mt,.51,-.5,.7,"#F08AB4"),...Je(i=>["ripada",i,-.4,0,1.05,"","#8F5230"],1.72),...Je(xt,1.72,-.45,1.18,Ff),["acrilico",-1.2,.1,0,.7],["velas",-1.2,.1]]),St("f-mar","arco branco na praia",rn,"DZc7XxwjkGx",6,"praia.1",{flor:je},[["arcoflor",0,-1.2,0,1.08],["madeira",0,-1.05,0,.5,"","#6B3B22"],Wt(0,-1.05),["croche",0,-.25,0,.95],["passarela",0,1.5,0,1,"","#F1E4CC"],...[.6,1.5].flatMap(i=>Je(e=>["cadeiras",e,i],1.75)),...Je(Zt,1.25,-.95,.95),...Je(En,1.7,-.75,.9)]),St("f-serenity","azul serenity",rn,"DOQnr71jofO",5,"sala",{painel:"#F7F4EC",flor:"#8FB4DA"},[...ti(),...pi(Hi),["madeira",0,-.75,0,1.05],Ct(.05,-.78,1.1,[je,mn]),xt(-.65,-.82,1.15,ac),xt(.75,-.82,1.15,ac),Mt(-.28,-.58),Mt(.42,-.58),["vime",-1.6,-.25,0,1.1],xt(-1.6,-.3,.95,ac),Zt(-.25,.1,1.25),["estante",.72,-.15,0,.5],["vime",1.6,-.2,0,1.25],xt(1.6,-.25,1.05,ac),["malas",1.35,.4,-8,.9],["croche",.9,.85,0,.85]])];var $h=new Map,Ya=!0,cu=i=>{Ya=i},Ci=(i,e=1.35)=>{if(!Ya)return fe("#E4DCCB",{roughness:.35});let t=new Vn({color:i});return t.color.multiplyScalar(e),t},eu,Zi=(i,e,t=.9,n=.5)=>{if(!Ya)return null;if(!eu){let a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fff"),l.addColorStop(.18,"#ffffff88"),l.addColorStop(.5,"#ffffff1c"),l.addColorStop(1,"#fff0"),o.fillStyle=l,o.fillRect(0,0,64,64),eu=new ci(a)}let s=new zt().setFromPoints(i),r=new Ps(s,new cs({map:eu,color:e,size:t,opacity:n*.5,transparent:!0,blending:Ca,depthWrite:!1}));return r.raycast=()=>{},r.renderOrder=5,r.userData.halo=n,r},gn=(i,e,t,n,s=1)=>{if(!Ya)return null;let r=new qt;return r.position.set(i,e,t),r.userData.pl={cor:n,f:s},r},fe=(i,e={})=>{let t=i+JSON.stringify(e);return $h.has(t)||$h.set(t,new Dn({color:i,roughness:.72,...e})),$h.get(t)},Bf="#8A4F2B",cc="#B98352",qi="#C9A263",Nt="#FBF8F2",uc="#4F6B3C",dc="#6F8A55",oc=()=>fe("#ffffff",{transparent:!0,opacity:.25,roughness:.05,metalness:.1}),vs=()=>fe(qi,{metalness:.75,roughness:.32}),ys=i=>fe(i,pc(i)?{roughness:.4}:{metalness:.75,roughness:.32}),He=(...i)=>{let e=new Lt;return i.flat(9).filter(Boolean).forEach(t=>e.add(t)),e},G2=new _t,pc=i=>new ke(i).getHSL({}).l>.82,qe=(i,e,t=0,n=0,s=0,r)=>{let a=new dt(i,e);return a.position.set(t,n,s),r&&a.scale.set(...Array.isArray(r)?r:[r,r,r]),a.castShadow=a.receiveShadow=!0,a},ct=(i,e,t,n=0,s=0,r=0,a=i,o=40)=>qe(new Rn(a,i,e,o),t,n,s+e/2,r),Be=(i,e,t,n,s=0,r=0,a=0)=>qe(new pn(i,e,t),n,s,r+e/2,a),ou=7,ze=()=>(ou=ou*16807%2147483647)/2147483647,H2=i=>{ou=i*7919+13},gi=(i,e)=>"#"+new ke(i).multiplyScalar(e).getHexString(),Un=(i,e)=>"#"+new ke(i).lerp(new ke("#fff"),e).getHexString(),Yi=(()=>{let i=[];for(let t=0;t<3;t++){let s=.3+t*.32;for(let r=0;r<5;r++){let a=new $t(.46,6,3,0,Math.PI*2,0,Math.PI*.55);a.scale(.95,.34,.95),a.rotateX(-.95+t*.32),a.translate(0,.5-t*.2,s*.72),a.rotateY(r/5*Math.PI*2+t*.6),i.push(a)}}let e=new $t(.3,8,6);return e.translate(0,.42,0),i.push(e),Zh(i.map(t=>t.toNonIndexed()))})(),Ji=(()=>{let i=new $t(1,6,5);return i.scale(.3,.05,1),i.translate(0,0,.9),i})(),an=new $t(1,20,14),lu=new Rn(1,1,.12,24).rotateX(Math.PI/2),hc=new C,W2=new _t,X2=new C,Of=new gt,fc=new C(0,1,0);function Rt(i,e,t,n){let s=new kn(i,e,t.length),r=new ke;return t.forEach((a,o)=>{Of.compose(a.p,a.q||W2.identity(),X2.setScalar(a.s)),s.setMatrixAt(o,Of),n&&s.setColorAt(o,r.set(n[o%n.length]).multiplyScalar(.93+ze()*.1))}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s}function Wi(i,e,t=0,n=26,s=.8,r=26){let a=[],o=[];for(let c=0;c<n;c++){let h=c*2.39996,u=1-(c+.5)/n*1.15,d=Math.sqrt(Math.max(0,1-u*u));hc.set(Math.cos(h)*d,u*s,Math.sin(h)*d),a.push({p:hc.clone().multiplyScalar(i),q:new _t().setFromUnitVectors(fc,hc.clone().normalize()),s:i*(.3+ze()*.13)})}for(let c=0;c<r;c++){let h=ze()*6.283,u=-.35+ze()*.9,d=new _t().setFromEuler(new wt(-u,h,0,"YXZ"));o.push({p:new C(Math.sin(h),0,Math.cos(h)).multiplyScalar(i*.45).setY(i*(-.1+ze()*.4)),q:d,s:i*(.42+ze()*.25)})}let l=He(Rt(Yi,fe("#fff",{roughness:.85}),a,e),r?Rt(Ji,fe("#fff",{roughness:.8}),o,[uc,dc,"#5E7A48"]):null);return l.position.y=t,l}function q2(i,e=0,t=34){let n=[];for(let r=0;r<t;r++){let a=r*2.4,o=.2+ze()*1.1;for(let l=0;l<4;l++){let c=l/4,h=o-c*1.5;n.push({p:new C(Math.sin(a),0,Math.cos(a)).multiplyScalar(i*(.1+c*.75)).setY(i*(Math.sin(o)*c*.9-c*c*.55+.1)),q:new _t().setFromEuler(new wt(-h,a,0,"YXZ")),s:i*.2})}}let s=Rt(Ji,fe("#fff",{roughness:.85}),n,["#4E7A35","#6B9A48","#3F662C"]);return s.position.y=e,s}function tu(i,e,t=.15,n=1){let s=new jn(i),r=Math.round(s.getLength()/(t*.92)*n),a=[];for(let o=0;o<r;o++){let l=s.getPointAt((o+.5)/r),c=s.getTangentAt((o+.5)/r);for(let h=0;h<5;h++){let u=h*1.257+o*.7,d=t*(.55+ze()*.75),f=new C(-c.y,c.x,0).normalize(),p=new C(0,0,1),y=t*(.62+ze()*.5);a.push({p:l.clone().addScaledVector(f,Math.cos(u)*y).addScaledVector(p,Math.sin(u)*y),s:d})}}return Rt(an,fe("#fff",{roughness:.28}),a,Za(e,a.length))}var Za=(i,e)=>Array.from({length:e},()=>i[Math.floor(ze()*i.length)]),Xi=(i,e=.06)=>{let t=new Fs(i,{depth:e,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:40});return t.translate(0,0,-e/2),t},Br=(i,e)=>{let t=new Kn,n=i/2;return t.moveTo(-n,0),t.lineTo(-n,e-n),t.absarc(0,e-n,n,Math.PI,0,!0),t.lineTo(n,0),t.closePath(),t},Z2=(i,e,t)=>{let n=Br(i,e),s=new Pn,r=i/2-t;return s.moveTo(-r,0),s.lineTo(-r,e-i/2),s.absarc(0,e-i/2,r,Math.PI,0,!0),s.lineTo(r,0),s.closePath(),n.holes.push(s),n},lc=i=>[Be(.5,.03,.4,i,0,0,-.12)];function Hf(i,e,t,n){let s=[],r=Math.round(i/.085),a=Math.round(e/.085);for(let o=0;o<r;o++)for(let l=0;l<a;l++)s.push({p:new C((o-(r-1)/2)*.085,n+.03,(l-(a-1)/2)*.085),s:.03});return Rt(an,fe("#fff",{roughness:.5}),s,t)}var nu=(i,e,t,n,s,r)=>{let a=He(ct(i*.5,.02,vs(),0,0,0),ct(.02,e,vs(),0,0,0,.012,12),ct(i,.018,vs(),0,e,0),Hf(i*1.25,i*1.25,r,e+.015));return a.position.set(t,s,n),a},Y2=(i,e=0,t=4,n=.26)=>{let s=new Lt,r=e;s.add(ct(n*1.12,.03,vs(),0,r,0)),r+=.03;for(let a=0;a<t;a++){let o=n*(1-a*.2),l=.17,c=new he,h=[];h.push(new he(0,0),new he(o,0),new he(o,l-.02),new he(o-.006,l-.006),new he(o-.02,l),new he(0,l)),s.add(qe(new Oi(h,48),fe(i[a%i.length],{roughness:.6}),0,r,0)),r+=l}return[s,r]},zf=i=>{let e=fe(i,{roughness:.5}),t=new Lt;t.add(Be(.4,.04,.4,e,0,.44,0));for(let[n,s]of[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])t.add(ct(.016,s<0?.92:.44,e,n,0,s,.016,8));for(let n=-2;n<=2;n++)t.add(ct(.009,.38,e,n*.068,.48,-.17,.009,6));return t.add(Be(.38,.05,.03,e,0,.87,-.17),Be(.36,.05,.36,fe(Nt),0,.48,0)),t},iu=(i,e,t,n)=>He(ct(.004,n,fe("#3b2a20"),i,e+.16,t,.004,5),qe(new $t(.05,12,10),Ci("#FFDA94"),i,e+.06,t),Zi([new C(i,e+.06,t)],"#FFB95E",2.1,.55),gn(i,e,t,"#FFC27A",.5),...Array.from({length:8},(s,r)=>{let a=new dt(new Hn(.1,.006,5,20,Math.PI),fe(cc));return a.position.set(i,e+.06,t),a.rotation.set(0,r*Math.PI/8,Math.PI/2),a})),su=new Map;function Wf(i,e){let t=new rc,n=[],s=0;for(let r of i){if(r===" "){s+=300;continue}let a=Yh.d[r]||Yh.d[r.toUpperCase()];if(a){su.has(r)||su.set(r,t.parse(`<svg><path d="${a[0]}"/></svg>`).paths.flatMap(o=>o.toShapes()));for(let o of su.get(r))n.push([o,s]);s+=a[1]}}return{sh:n,w:s||1,k:e/700}}var Vf=(i,e,t,n)=>{let{sh:s,w:r,k:a}=Wf(i,e),o=new Lt,l=new Lt,c=[],h=fe(t[0]),u=Ci(t[1]);for(let[f,p]of s){l.add(qe(new Fs(f,{depth:120,bevelEnabled:!1,curveSegments:14}),h,p,0,0));let y=Math.max(10,Math.round(f.getLength()/95)),g=f.getSpacedPoints(y).map(m=>({p:new C(m.x+p,m.y,126),s:16}));l.add(Rt(an,u,g)),g.forEach(m=>c.push(new C((m.p.x-r/2)*a,m.p.y*a,m.p.z*a+.01)))}l.scale.setScalar(a),l.position.x=-r*a/2,o.add(l);let d=Zi(c,t[1],.42,.3);if(d){let f=r*a;o.add(d,...f>1.6?[gn(-f/3,e*.5,.4,t[1],1),gn(f/3,e*.5,.4,t[1],1)]:[gn(0,e*.5,.4,t[1],1.1)])}return o},J2=(i,e,t)=>{let{sh:n,w:s,k:r}=Wf(i,e),a=new Lt,o=[],l=[];for(let[u,d]of n)for(let f of[u,...u.holes]){let p=Math.max(14,Math.round(f.getLength()/42)),y=f.getSpacedPoints(p).slice(0,-1).map(g=>new C((g.x+d-s/2)*r,g.y*r+.05,.02));o.push(new In(new jn(y,!0,"centripetal"),p*3,.0105,6,!0));for(let g=0;g<y.length;g+=2)l.push(y[g])}if(o.length){let u=qe(Zh(o),Ci(t[0],1.5));u.castShadow=!1,a.add(u)}{let u=Be(s*r+.14,e+.14,.008,new Dn({color:"#fff",transparent:!0,opacity:.07,roughness:.3,depthWrite:!1}));u.castShadow=!1,u.receiveShadow=!1,a.add(u)}let c=Zi(l,t[0],.34,.2),h=s*r;return c&&a.add(c,...h>1.6?[gn(-h/3,e*.6,.35,t[0],1),gn(h/3,e*.6,.35,t[0],1)]:[gn(0,e*.6,.35,t[0],1.2)]),a};function ru(i,e,t=0,n=.15,s=0){let r=[],a=[],o=Math.round(i/n*(s?9:6));for(let c=0;c<o;c++){let h=(ze()-.5)*i,u=ze()*Math.PI,d=n*(.55+ze()*.55),f=Math.sin(u)*d*(s?1.5:1),p=Math.cos(u)*d;r.push({p:new C(h,f+n*.2,p),q:new _t().setFromUnitVectors(fc,new C((ze()-.5)*.5,f+.05,p+.04).normalize()),s:n*(.42+ze()*.2)})}for(let c=0;c<o*.7;c++){let h=(ze()-.5)*i*1.04,u=ze()*6.283;a.push({p:new C(h,n*(.1+ze()*.6),0),q:new _t().setFromEuler(new wt(-.2-ze()*1.1,u,0,"YXZ")),s:n*(.5+ze()*.35)})}let l=He(Rt(Yi,fe("#fff",{roughness:.85}),r,Za([e[0],e[0],e[1],e[2]],40)),Rt(Ji,fe("#fff",{roughness:.8}),a,[uc,dc,"#5E7A48"]));return l.position.y=t,l}var wn={janelas:{n:"entrada com janelas",g:"fundo",larg:3.1,faz:i=>{let e=fe(i[4]),t=fe(i[3],{side:Ht,roughness:.95}),n=He(),s=[],r=[];for(let o of[-1,1]){let l=He(Be(.06,2.3,.06,e,-.4),Be(.06,2.3,.06,e,.4),[.45,1.05,1.65,2.24].map(d=>Be(.8,.05,.05,e,0,d)),Be(.04,1.85,.04,e,0,.45),Be(.92,.3,.3,e,0,0,.12)),c=ru(.85,[i[0],i[1],i[2]],.34,.12);c.position.z=.14,l.add(c),l.position.set(o*1.12,0,.06),l.rotation.y=-o*.38,n.add(l);let h=new Gt(1,1,26,24),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d)+.5,p=1-(u.getY(d)+.5),y=p<.62?Math.pow(1-p/.62,1.5)*.72+.1:.1+(p-.62)*.3;u.setXYZ(d,o*(.76-f*y*.95),2.24*(1-p),Math.sin(f*34)*.022+.05)}h.computeVertexNormals(),n.add(qe(h,t))}n.add(Be(1.6,.05,.05,e,0,2.22));let a=ru(1.5,[i[0],i[1],i[2]],2.28,.13);a.position.z=.08,n.add(a);for(let o=0;o<15;o++){let l=-.72+o*.103,c=2+o*5%5;for(let h=0;h<c;h++)r.push({p:new C(l,2.16-h*.075,.13),s:.034})}return n.add(Rt(Yi,fe("#fff"),r,[i[0],i[1]])),n}},arcoflor:{n:"arco de flores",g:"fundo",larg:1.9,faz:i=>{let e=[],t=[],n=new jn([[-.8,0],[-.82,.8],[-.78,1.5],[-.5,2.1],[0,2.32],[.5,2.1],[.78,1.5],[.82,.8],[.8,0]].map(s=>new C(s[0],s[1],0)));for(let s=0;s<230;s++){let r=n.getPointAt((s+.5)/230),a=ze()*6.283,o=.06+ze()*.07,l=new C(Math.cos(a)*o,Math.sin(a)*o*.7,Math.sin(a)*o);t.push({p:r.clone().add(l),q:new _t().setFromUnitVectors(fc,l.clone().normalize().add(new C(0,.2,.5)).normalize()),s:.062+ze()*.03})}for(let s=0;s<200;s++){let r=n.getPointAt(ze()),a=new _t().setFromEuler(new wt(ze()*6,ze()*6,0));e.push({p:r,q:a,s:.1+ze()*.06})}return He(Rt(Yi,fe("#fff",{roughness:.85}),t,Za([i[0],i[0],i[1],i[2]],40)),Rt(Ji,fe("#fff",{roughness:.85}),e,[uc,dc,"#5E7A48"]))}},argola:{n:"aro com flores",g:"fundo",larg:2,faz:i=>{let e=ys(i[3]),t=He(qe(new Hn(.95,.018,10,90),e,0,1.28,0),ct(.016,.5,e,-.3,0,0),ct(.016,.5,e,.3,0,0),Be(.9,.02,.4,e)),n=[],s=[];for(let r=0;r<95;r++){let a=1.15+ze()*2.1,o=1-Math.abs(a-2.2)/1.2,l=.95+(ze()-.5)*.34*o;n.push({p:new C(Math.cos(a)*l,1.28+Math.sin(a)*l,.05+ze()*.12*o),q:new _t().setFromEuler(new wt(1.2+ze()*.5,0,ze()-.5)),s:.045+ze()*.035})}for(let r=0;r<130;r++){let a=.95+ze()*2.6;s.push({p:new C(Math.cos(a)*.95,1.28+Math.sin(a)*.95,0),q:new _t().setFromEuler(new wt(ze()*6,ze()*6,0)),s:.11+ze()*.08})}return t.add(Rt(Yi,fe("#fff",{roughness:.85}),n,Za([i[0],i[0],i[1],i[2]],30)),Rt(Ji,fe("#fff",{roughness:.85}),s,[uc,dc,"#5E7A48"]),iu(.1,1.3,.02,.78),iu(.36,1.1,.02,.92)),t}},chuva:{n:"cortina de LED",g:"letreiro e luz",larg:3.2,faz:i=>{let e=new Gt(3.2,2.7,150,1),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,Math.sin(t.getX(s)*21)*.04);e.computeVertexNormals();let n=[];for(let s=0;s<27;s++)for(let r=0;r<21;r++)n.push({p:new C(-1.56+s*.12,.1+r*.125+s%3*.04,.085),s:.0155});return He(qe(e,fe(i[0],{side:Ht,roughness:.9}),0,1.35,0),Rt(an,Ci(i[1]),n),Zi(n.map(s=>s.p),i[1],.4,.42),gn(-.8,1.5,.55,i[1],.8),gn(.8,1.5,.55,i[1],.8))}},ripadona:{n:"mesa ripada grande",g:"mesas",larg:2.5,topo:.87,faz:i=>{let e=fe(i[0],{roughness:.5}),t=He(Be(2.5,.09,.75,e,0,.78,0));for(let n of[1,-1])for(let s=0;s<17;s++){let r=(s-8)/8,a=Be(.052,.82,.022,e);a.position.set(r*.97,.39,n*.2),a.rotation.set(-n*.14,0,r*.13),t.add(a)}return t.add(Be(1.9,.05,.3,fe(gi(i[0],.5)),0,.7,0)),t}},espelhada:{n:"mesa espelhada",g:"mesas",larg:2,topo:.8,faz:i=>{let e=fe(i[0],{metalness:.55,roughness:.16}),t=fe(Un(i[0],.4),{metalness:.4,roughness:.25}),n=He(Be(2,.035,.62,e,0,.765,0),Be(1.9,.1,.54,e,0,.665,0));for(let[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let a=new jn([[0,.7],[.05,.52],[-.01,.25],[.02,.06],[.07,0]].map(o=>new C(s*(.88+o[0]),o[1],r*(.24+o[0]*.6))));n.add(qe(new In(a,20,.026,8),t))}return n}},pedestal:{n:"mesa redonda antiga",g:"mesas",larg:1.1,topo:.78,faz:i=>{let e=fe(i[0],{roughness:.4}),t=He(ct(.55,.04,e,0,.74,0,.55,56),qe(new Oi([[.05,.2],[.09,.26],[.05,.34],[.045,.46],[.085,.56],[.05,.66],[.12,.74]].map(n=>new he(...n)),28),e));for(let n=0;n<3;n++){let s=n/3*6.283+.5,r=new jn([[.04,.3],[.18,.25],[.3,.08],[.4,.025]].map(a=>new C(Math.sin(s)*a[0],a[1],Math.cos(s)*a[0])));t.add(qe(new In(r,16,.028,8),e))}return t}},tronco:{n:"cilindro de madeira",g:"mesas",larg:.9,topo:.85,faz:i=>{let e=fe(i[0],{roughness:.6}),t=[],n=He(ct(.42,.11,e,0,.74,0,.42,56),ct(.31,.74,fe(gi(i[0],.72)),0,0,0,.31,48));for(let s=0;s<34;s++){let r=s/34*6.283,a=Be(.045,.73,.03,e);a.position.set(Math.sin(r)*.32,.37,Math.cos(r)*.32),a.rotation.y=r,n.add(a)}return n}},carretel:{n:"mesa de vime alta",g:"mesas",larg:.85,topo:.82,faz:i=>{let e=fe(i[0],{roughness:.85}),t=He(ct(.4,.03,e,0,.79,0,.4,48),[0,.42,.78].map((a,o)=>qe(new Hn(o===1?.215:.33+(o?.05:0),.013,8,48).rotateX(Math.PI/2),e,0,a+.01,0))),n=26,s=new C,r=new C;for(let a of[1,-1])for(let o=0;o<n;o++){let l=o/n*6.283;s.set(Math.sin(l)*.33,.01,Math.cos(l)*.33),r.set(Math.sin(l+a*1.9)*.37,.79,Math.cos(l+a*1.9)*.37);let c=qe(new Rn(.0065,.0065,s.distanceTo(r),5),e);c.position.copy(s).lerp(r,.5),c.quaternion.setFromUnitVectors(fc,r.clone().sub(s).normalize()),t.add(c)}return He(t)}},comoda:{n:"c\xF4moda",g:"mesas",larg:1.2,topo:.9,faz:i=>{let e=new Kn;e.moveTo(-.5,.12),e.bezierCurveTo(-.5,.3,-.62,.45,-.58,.62),e.quadraticCurveTo(-.54,.78,-.54,.86),e.lineTo(.54,.86),e.quadraticCurveTo(.54,.78,.58,.62),e.bezierCurveTo(.62,.45,.5,.3,.5,.12),e.closePath();let t=fe(i[0],{roughness:.45}),n=ys(i[1]),s=fe(gi(i[0],.8)),r=He(qe(Xi(e,.42),t),Be(1.24,.04,.52,t,0,.87,0));for(let a of[.36,.6])r.add(Be(1.06,.008,.01,s,0,a,.225));for(let a of[.24,.48,.72])for(let o of[-.27,.27])r.add(qe(an,n,o,a,.235,[.038,.016,.016]));for(let[a,o]of[[-.44,-.15],[.44,-.15],[-.44,.15],[.44,.15]])r.add(ct(.018,.14,t,a,0,o,.035,10));return r}},bancada:{n:"balc\xE3o",g:"mesas",larg:2.1,topo:1,faz:i=>{let e=fe(i[0],{roughness:.5}),t=fe(i[1]),n=He(Be(2,.94,.55,e),Be(2.12,.05,.66,fe(i[2],{roughness:.5}),0,.94,0));for(let s of[-.66,0,.66])n.add(Be(.54,.025,.02,t,s,.16,.28),Be(.54,.025,.02,t,s,.78,.28),Be(.025,.645,.02,t,s-.54/2,.16,.28),Be(.025,.645,.02,t,s+.54/2,.16,.28));return n}},buque:{n:"vaso de mesa com flores",g:"bal\xF5es e flores",larg:.6,pousa:1,faz:i=>He(qe(new Oi([[0,0],[.07,0],[.068,.015],[.035,.04],[.05,.12],[.072,.22],[.05,.31],[.075,.37]].map(e=>new he(...e)),28),pc(i[3])?fe(i[3],{roughness:.3}):ys(i[3])),Wi(.27,[i[0],i[1],i[2]],.5,52,.92,44))},fileira:{n:"fileira de flores",g:"bal\xF5es e flores",larg:1.6,pousa:1,faz:i=>ru(1.55,[i[0],i[1],i[2]],.1,.17,1)},cupulas:{n:"lumin\xE1rias de vime",g:"bal\xF5es e flores",larg:2.8,teto:1,faz:i=>{let e=fe(i[2],{roughness:.85,side:Ht}),t=new Lt,n=[],s=[];for(let r=0;r<420;r++){let a=-1.4+ze()*2.8,o=new _t().setFromEuler(new wt(1.2+ze()*.6,ze()*6.28,0,"YXZ"));n.push({p:new C(a,2.66-ze()*.34,(ze()-.5)*.5),q:o,s:.055+ze()*.055})}return[[-.9,2,.05],[0,1.9,-.05],[.9,2.02,.05]].forEach(([r,a,o],l)=>{let c=new Lt;for(let h=0;h<22;h++){let u=h/22*6.283,d=new jn([[.05,.3],[.07,.24],[.2,.16],[.29,.05],[.31,0]].map(f=>new C(Math.sin(u)*f[0],f[1],Math.cos(u)*f[0])));c.add(qe(new In(d,8,.0055,4),e))}for(let[h,u]of[[.31,0],[.265,.08],[.2,.16],[.075,.235],[.05,.3]])c.add(qe(new Hn(h,.009,6,40).rotateX(Math.PI/2),e,0,u,0));c.add(ct(.004,.5,fe("#3b2a20"),0,.3,0,.004,5),qe(new $t(.055,12,10),Ci("#FFDA94"),0,.07,0)),Ya&&c.add(Zi([new C(0,.07,0)],"#FFB95E",2.4,.55),gn(0,-.02,0,"#FFC27A",.9)),c.position.set(r,a,o),t.add(c);for(let h=0;h<9;h++)s.push({p:new C(r+.17+ze()*.1,a+.34-h*.05,o+.14),s:.042})}),t.add(Rt(Ji,fe("#fff",{roughness:.85}),n,["#4E7A35","#6B9A48","#3F662C"]),Rt(Yi,fe("#fff"),s,[i[0],i[1]])),t}},pampas:{n:"capim dos pampas",g:"bal\xF5es e flores",larg:.8,faz:i=>{let e=[],t=fe(i[1],{roughness:.8}),n=He(qe(new Oi([[0,0],[.1,0],[.15,.12],[.13,.26],[.06,.4],[.05,.5],[.07,.56]].map(s=>new he(...s)),28),t));for(let s=0;s<11;s++){let r=s*2.4,a=.16+ze()*.26,o=1+ze()*.45,l=new hi(new C(0,.5,0),new C(Math.sin(r)*a*.3,.5+o*.7,Math.cos(r)*a*.3),new C(Math.sin(r)*a*1.5,.45+o,Math.cos(r)*a));n.add(qe(new In(l,10,.005,4),fe(gi(i[0],.8))));for(let c=0;c<90;c++){let h=.42+c/90*.58,u=l.getPointAt(h),d=Math.sin((h-.42)/.58*Math.PI)*.6+.3,f=new _t().setFromEuler(new wt(-.9+ze()*.5,ze()*6.283,0,"YXZ"));e.push({p:u,q:f,s:.055*d})}}return n.add(Rt(Ji,fe("#fff",{roughness:1}),e,[i[0],Un(i[0],.25),gi(i[0],.9)])),n}},cerejeira:{n:"cerejeira",g:"bal\xF5es e flores",larg:1.6,faz:i=>{let e=fe(i[2],{roughness:.9}),t=He(ct(.17,.3,fe(gi(i[2],.75)),0,0,0,.21)),n=[],s=(a,o,l,c)=>{let h=new hi(a,a.clone().lerp(o,.5).add(new C((ze()-.5)*.25,.16,(ze()-.5)*.2)),o);t.add(qe(new In(h,12,l,6),e));for(let u=0;u<c;u++){let d=h.getPointAt(.25+ze()*.75);d.add(hc.set(ze()-.5,ze()-.5,ze()-.5).multiplyScalar(.2)),n.push({p:d,q:new _t().setFromEuler(new wt(ze()*3,ze()*6,0)),s:.032+ze()*.025})}return o},r=s(new C(0,.25,0),new C(.06,1.1,0),.045,0);for(let a=0;a<9;a++){let o=a/9*6.283,l=s(r,new C(Math.sin(o)*(.5+ze()*.2),1.45+ze()*.55,Math.cos(o)*.42),.02,34);s(l.clone().lerp(r,.4),new C(Math.sin(o+.5)*.75,1.3+ze()*.8,Math.cos(o+.5)*.5),.011,26)}return t.add(Rt(Yi,fe("#fff",{roughness:.9}),n,Za([i[0],i[1],i[0]],30))),t}},love:{n:"letras LOVE",g:"detalhes",larg:1.8,faz:i=>{let e=fe(i[0],{roughness:.55}),t=l=>{let c=new Kn;return l.forEach(([h,u],d)=>d?c.lineTo(h,u):c.moveTo(h,u)),c.closePath(),c},n=t([[0,0],[.42,0],[.42,.13],[.15,.13],[.15,.6],[0,.6]]),s=(()=>{let l=new Kn,c=new Pn;return l.absellipse(.27,.3,.27,.31,0,Math.PI*2),c.absellipse(.27,.3,.13,.165,0,Math.PI*2),l.holes.push(c),l})(),r=t([[.19,0],[.33,0],[.52,.6],[.36,.6],[.26,.24],[.16,.6],[0,.6]]),a=t([[0,0],[.42,0],[.42,.13],[.15,.13],[.15,.24],[.36,.24],[.36,.36],[.15,.36],[.15,.47],[.42,.47],[.42,.6],[0,.6]]),o=He();return[[n,-.9,.03],[s,-.46,-.02],[r,.09,.03],[a,.6,-.02]].forEach(([l,c,h])=>{let u=qe(Xi(l,.16),e,c,0,0);u.rotation.y=h*4,o.add(u)}),o}},malas:{n:"malas antigas",g:"detalhes",larg:.7,faz:i=>{let e=fe(qi,{metalness:.7,roughness:.4}),t=0;return He([[.64,.22,.4],[.54,.19,.34],[.42,.16,.28]].map(([n,s,r],a)=>{let o=fe(a%2?Un(i[0],.12):i[0],{roughness:.7}),l=fe(gi(i[0],.6)),c=He(Be(n,s-.012,r,o),Be(n+.012,.014,r+.012,l,0,s*.55,0),Be(.035,s,r+.016,l,-n*.3),Be(.035,s,r+.016,l,n*.3),Be(.07,.04,.02,e,0,s*.5,r/2+.008));return c.position.y=t,c.rotation.y=(a-1)*.09,t+=s,c}))}},estante:{n:"estante de vime",g:"detalhes",larg:.85,faz:i=>{let e=fe(i[0],{roughness:.85}),t=He(),n=new jn([[-.38,0],[-.38,.8],[-.38,1.42],[-.27,1.72],[0,1.85],[.27,1.72],[.38,1.42],[.38,.8],[.38,0]].map(s=>new C(s[0],s[1],0)));for(let s of[-.15,.15])t.add(qe(new In(n,60,.017,7),e,0,0,s));for(let s=0;s<9;s++){let r=Math.PI*(s+1)/10,a=qe(new Rn(.006,.006,.36,5),e);a.position.set(Math.cos(r)*.19,1.44+Math.sin(r)*.19,-.15),a.rotation.z=r-Math.PI/2,t.add(a)}return[.22,.62,1.02,1.42].forEach((s,r)=>{if(t.add(Be(.76,.025,.32,e,0,s)),r<4)for(let a=0;a<4;a++){let o=Be(.13,.13+(a+r)%2*.04,.13,fe(i[1+(a+r)%2]),-.255+a*.17,s+.025,.02);t.add(o)}}),t}},escadinha:{n:"estante escada",g:"detalhes",larg:.8,faz:i=>{let e=fe(i[0],{roughness:.6}),t=He();for(let n of[-1,1])for(let s of[-1,1]){let r=Be(.035,1.72,.05,e);r.position.set(n*.33,.85,s*.17),r.rotation.x=-s*.17,t.add(r)}return[.28,.68,1.08,1.45].forEach((n,s)=>{let r=.44-s*.085;t.add(Be(.7,.022,r,e,0,n));for(let a=0;a<3+s%2;a++){let o=3+s%2;t.add(Be(.12,.15,.1,fe(i[1+(a+s)%2]),(a-(o-1)/2)*.17,n+.022,r*.12),Be(.03,.155,.104,fe(Nt),(a-(o-1)/2)*.17,n+.022,r*.12))}}),t}},palco:{n:"pedestal redondo com luz",g:"espa\xE7o",larg:1.6,topo:.16,baixo:1,sobe:1,faz:i=>He(ct(.74,.03,Ci("#FFDA94"),0,.015,0,.755,64),gn(0,.12,.95,"#FFC27A",.7),Zi(Array.from({length:40},(e,t)=>new C(Math.sin(t/40*6.283)*.76,.03,Math.cos(t/40*6.283)*.76)),"#FFB95E",.9,.28),ct(.72,.02,fe(i[0]),0,0,0),ct(.78,.115,fe(i[0]),0,.045,0,.78,72))},banco:{n:"banco de madeira",g:"espa\xE7o",larg:1.4,faz:i=>{let e=fe(i[0],{roughness:.55}),t=He();for(let n of[-.62,.62]){t.add(Be(.06,.62,.06,e,n,0,.24));let s=Be(.06,.95,.06,e);s.position.set(n,.46,-.26),s.rotation.x=-.09,t.add(s,Be(.07,.045,.6,e,n,.62,0))}for(let n=0;n<5;n++)t.add(Be(1.24,.03,.085,e,0,.4,.2-n*.1));for(let n=0;n<4;n++){let s=Be(1.2,.07,.022,e);s.position.set(0,.56+n*.1,-.26-n*.009),t.add(s)}t.add(Be(1.2,.07,.03,e,0,.32,.23));for(let[n,s,r]of[[-.36,1,.2],[.38,2,-.2]]){let a=qe(new $t(.21,24,16),fe(i[s],{roughness:.95}),n,.62,-.12,[1,.95,.42]);a.rotation.set(-.25,0,r),t.add(a)}return t}},croche:{n:"tapete de croch\xEA",g:"espa\xE7o",larg:2.2,baixo:1,faz:i=>{let e=fe(i[0],{roughness:1}),t=1.08,n=new Kn;for(let a=0;a<=144;a++){let o=a/144*6.283,l=t+Math.abs(Math.sin(o*18))*.05;a?n.lineTo(Math.cos(o)*l,Math.sin(o)*l):n.moveTo(l,0)}let s=(a,o,l,c,h=0)=>{for(let u=0;u<o;u++){let d=(u+h)/o*6.283,f=new Pn,p=Math.cos(d),y=Math.sin(d),g=(m,A)=>[p*(a+m)-y*A,y*(a+m)+p*A];[[-c,0],[0,l],[c,0],[0,-l]].forEach((m,A)=>A?f.lineTo(...g(...m)):f.moveTo(...g(...m))),f.closePath(),n.holes.push(f)}};s(.2,12,.03,.07),s(.38,20,.035,.06),s(.55,28,.04,.055,.5),s(.7,36,.04,.045),s(.83,44,.04,.04,.5),s(.96,50,.038,.035);let r=new Fs(n,{depth:.014,bevelEnabled:!1,curveSegments:1});return r.rotateX(-Math.PI/2),He(qe(r,e,0,.002,0))}},redondo:{n:"painel redondo",g:"fundo",larg:2,faz:i=>He(qe(new Rn(1,1,.06,72).rotateX(Math.PI/2),fe(i[0]),0,1.02,0),qe(new Hn(1,.022,10,80),ys(i[1]),0,1.02,.02),lc(ys(i[1])))},portal:{n:"painel de topo redondo",g:"fundo",larg:1.2,faz:i=>He(qe(Xi(Br(1.2,2.3)),fe(i[0])),lc(fe(Nt)))},trio:{n:"trio de pain\xE9is",g:"fundo",larg:2.8,faz:i=>He(qe(Xi(Br(1.1,2.4)),fe(i[0]),0,0,-.12),qe(Xi(Br(.95,1.9)),fe(i[1]),-.92,0,0),qe(Xi(Br(.95,1.55)),fe(i[2]),.92,0,.02))},arco:{n:"arco vazado",g:"fundo",larg:1.9,faz:i=>He(qe(Xi(Z2(1.9,2.5,.26),.22),fe(i[0])))},parede:{n:"parede com moldura",g:"fundo",larg:3.2,faz:i=>{let e=fe(i[0]),t=fe(i[1]),n=(s,r)=>[Be(r,.03,.03,t,s,.35,.04),Be(r,.03,.03,t,s,2.15,.04),Be(.03,1.83,.03,t,s-r/2,.35,.04),Be(.03,1.83,.03,t,s+r/2,.35,.04)];return He(Be(3.2,2.5,.06,e),Be(3.24,.1,.1,t,0,2.48,0),Be(3.2,.14,.09,t),n(-1.02,.85),n(0,.85),n(1.02,.85))}},cortina:{n:"cortina com luzinhas",g:"fundo",larg:3.2,faz:i=>{let e=new Gt(3.2,2.6,160,1),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setZ(s,Math.sin(t.getX(s)*26)*.035+Math.sin(t.getX(s)*9)*.03);e.computeVertexNormals();let n=[];for(let s=0;s<9;s++)for(let r=0;r<14;r++)n.push({p:new C(-1.45+s*.36,.25+r*.17,.09),s:.011});return He(qe(e,fe(i[0],{side:Ht,roughness:.9}),0,1.3,0),Rt(an,Ci("#FFE9BE"),n),gn(0,1.5,.5,"#FFDFB0",.5),Be(3.3,.04,.04,vs(),0,2.58,0))}},pergolado:{n:"pergolado com tecido",g:"fundo",larg:2.6,faz:i=>{let e=fe(i[4]),t=fe(i[3],{side:Ht,roughness:.95}),n=He();for(let o of[-1.25,1.25])for(let l of[-.45,.45])n.add(Be(.09,2.5,.09,e,o,0,l));for(let o of[-.45,.45])n.add(Be(2.8,.09,.07,e,0,2.5,o));for(let o=0;o<6;o++)n.add(Be(.05,.07,1.2,e,-1.15+o*.46,2.59,0));let s=(o,l,c)=>{let h=Math.abs(l-o),u=new Gt(h,.55,24,6),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f)/h+.5;d.setY(f,d.getY(f)*(.35+.65*Math.sin(p*Math.PI))-Math.sin(p*Math.PI)*c),d.setZ(f,Math.sin(d.getY(f)*18)*.03)}return u.computeVertexNormals(),qe(u,t,(o+l)/2,2.45,.5)};n.add(s(-1.25,0,.25),s(0,1.25,.25));for(let o of[-1,1]){let l=new Gt(.42,2.3,24,1),c=l.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,Math.sin(c.getX(h)*42)*.04);l.computeVertexNormals(),n.add(qe(l,t,o*1.27,1.2,.5))}let r=Wi(.34,[i[0],i[1],i[2]],2.42,26,.8);r.position.x=-1.2,r.position.z=.5;let a=Wi(.22,[i[0],i[1],i[2]],2.42,18,.8);return a.position.x=1.25,a.position.z=.5,n.add(r,a),n}},poa:{n:"painel de bolinha",g:"fundo",larg:2,faz:i=>{let e=[];for(let t=-6;t<=6;t++)for(let n=-6;n<=6;n++){let s=(t+(n&1)/2)*.24,r=n*.21;Math.hypot(s,r)<.92&&e.push({p:new C(s,1.02+r,.034),s:.055,q:G2})}return He(qe(new Rn(1,1,.06,72).rotateX(Math.PI/2),fe(i[0]),0,1.02,0),Rt(lu,fe("#fff"),e,[i[1]]),lc(fe(Nt)))}},listras:{n:"painel listrado",g:"fundo",larg:1.2,faz:i=>{let e=He(qe(Xi(Br(1.2,2.3)),fe(i[1])),lc(fe(i[1]))),t=fe(i[0]),n=11,s=1.2/n;for(let r=0;r<n;r+=2){let a=-.6+s*(r+.5),o=1.7+Math.sqrt(Math.max(0,.36-Math.pow(Math.abs(a)+s/2,2)));e.add(Be(s,o,.012,t,a,0,.046))}return e}},brilho:{n:"painel de brilho",g:"fundo",larg:1.3,faz:i=>{let e=[],t=[i[0],Un(i[0],.35),gi(i[0],.74)];for(let n=0;n<26;n++)for(let s=0;s<44;s++)e.push({p:new C(-.625+n*.05,.05+s*.05,.035),s:.023,q:new _t().setFromEuler(new wt((ze()-.5)*.5,(ze()-.5)*.5,0))});return He(Be(1.3,2.25,.05,fe(i[0])),Rt(new pn(2,2,.2),fe("#fff",{metalness:.35,roughness:.22}),e,t))}},baloes:{n:"arco de bal\xF5es",g:"bal\xF5es e flores",larg:3,faz:i=>tu([[-1.5,.15],[-1.55,.9],[-1.3,1.75],[-.6,2.35],[.35,2.4],[1.1,2.05]].map(e=>new C(e[0],e[1],0)),[i[0],i[0],i[1],i[2],i[3]],.15)},cacho:{n:"cacho de bal\xF5es",g:"bal\xF5es e flores",larg:.9,faz:i=>tu([[0,.15],[.08,.6],[-.05,1.15]].map(e=>new C(e[0],e[1],0)),[i[0],i[1],i[2]],.17)},coluna:{n:"coluna de bal\xF5es",g:"bal\xF5es e flores",larg:1,faz:i=>tu([[-.05,.15],[.1,.7],[-.08,1.3],[.06,1.95],[-.02,2.35]].map(e=>new C(e[0],e[1],0)),[i[0],i[0],i[1],i[2]],.16)},arcoiris:{n:"arco-\xEDris de bal\xF5es",g:"bal\xF5es e flores",larg:2.2,faz:i=>{let e=[],t=[];i.slice(0,4).forEach((a,o)=>{let l=1-o*.13,c=Math.round(l*24);for(let h=0;h<=c;h++){let u=Math.PI*h/c;e.push({p:new C(Math.cos(u)*l,1.15+Math.sin(u)*l,0),s:.068}),t.push(a)}});for(let a of[-.82,.82])for(let o=0;o<22;o++)e.push({p:new C(a+(ze()-.5)*.6,1.05+(ze()-.5)*.3,.05+ze()*.16),s:.07+ze()*.07}),t.push(i[4]);let s=Rt(an,fe("#fff",{roughness:.28}),e),r=new ke;return t.forEach((a,o)=>s.setColorAt(o,r.set(a))),s}},margaridas:{n:"margaridas de bal\xE3o",g:"bal\xF5es e flores",larg:1.6,faz:i=>{let e=[],t=[];[[-.55,.55,.2],[.1,1.25,.24],[.6,.45,.22],[.55,1.75,.18],[-.45,1.8,.2]].forEach(([r,a,o])=>{for(let l=0;l<6;l++){let c=l/6*6.283;e.push({p:new C(r+Math.cos(c)*o*.62,a+Math.sin(c)*o*.62,0),s:o*.42}),t.push(i[0])}e.push({p:new C(r,a,o*.3),s:o*.34}),t.push(i[1])});let n=Rt(an,fe("#fff",{roughness:.3}),e),s=new ke;return t.forEach((r,a)=>n.setColorAt(a,s.set(r))),n}},vasoalto:{n:"vaso alto com flores",g:"bal\xF5es e flores",larg:.7,faz:i=>He(qe(new Oi([[0,0],[.14,0],[.13,.03],[.045,.1],[.04,.5],[.06,.6],[.15,.78],[.16,.9]].map(e=>new he(...e)),32),ys(i[3])),Wi(.36,[i[0],i[0],i[1],i[2]],1.02,40,.85,34))},arranjo:{n:"arranjo baixo",g:"bal\xF5es e flores",larg:.5,pousa:1,faz:i=>He(ct(.11,.16,oc(),0,0,0,.13),Wi(.23,[i[0],i[1],i[2]],.22,30))},chao:{n:"flores de ch\xE3o",g:"bal\xF5es e flores",larg:1.1,faz:i=>{let e=new Lt;return[[0,0,.3],[.36,.06,.22],[-.36,.03,.24],[.14,.24,.18],[-.2,.24,.17]].forEach(([t,n,s])=>{let r=Wi(s,[i[0],i[1],i[2]],.06,24,.8,20);r.position.x=t,r.position.z=n,e.add(r)}),e}},samambaia:{n:"samambaia",g:"bal\xF5es e flores",larg:.8,faz:i=>He(ct(.13,.22,fe(i[0]),0,0,0,.16),q2(.5,.24))},pendentes:{n:"pendentes com folhagem",g:"bal\xF5es e flores",larg:2.6,teto:1,faz:i=>{let e=new Lt,t=[],n=[];for(let s=0;s<190;s++){let r=-1.3+ze()*2.6,a=new _t().setFromEuler(new wt(1.2+ze()*.5,ze()*6.28,0,"YXZ"));t.push({p:new C(r,2.62-ze()*.3,(ze()-.5)*.35),q:a,s:.085+ze()*.07})}e.add(Rt(Ji,fe("#fff",{roughness:.85}),t,["#4E7A35","#6B9A48","#3F662C"]));for(let s=0;s<6;s++){let r=-1.1+s*.44;for(let a=0;a<6;a++)n.push({p:new C(r+.2,2.5-a*.085,.1),s:.045});e.add(iu(r,2-s%3*.14,s%2*.16,.5+s%3*.14))}return e.add(Rt(Yi,fe("#fff"),n,[i[0],i[1]])),e}},madeira:{n:"mesa de madeira",g:"mesas",larg:2.2,topo:.8,faz:i=>{let e=fe(i[0],{roughness:.5});return He(Be(2.2,.07,.75,e,0,.73,0),Be(2,.1,.6,e,0,.63,0),[[-1,-.28],[1,-.28],[-1,.28],[1,.28]].map(([t,n])=>ct(.035,.64,e,t,0,n,.05,14)))}},cilindros:{n:"trio de cilindros",g:"mesas",larg:2,topo:.9,faz:i=>He(ct(.36,1,fe(i[0]),0,0,0,.36,64),ct(.3,.78,fe(i[1]),-.78,0,.12,.3,64),ct(.28,.6,fe(i[2]),.74,0,.16,.28,64))},cilindro:{n:"cilindro",g:"mesas",larg:.7,topo:.85,faz:i=>ct(.33,.85,fe(i[0]),0,0,0,.33,64)},ripada:{n:"mesa ripada",g:"mesas",larg:.8,topo:.75,faz:i=>{let e=fe(i[0],{roughness:.5}),t=He(ct(.4,.035,e,0,.72,0),ct(.3,.03,e,0,0,0));for(let n=0;n<18;n++){let s=Be(.045,.73,.015,e),r=n/18*6.283;s.position.set(Math.sin(r)*.25,.365,Math.cos(r)*.25),s.rotation.set(-.13,r,0,"YXZ"),t.add(s)}return t}},cilpoa:{n:"cilindro de bolinha",g:"mesas",larg:.7,topo:.85,faz:i=>{let e=[];for(let t=0;t<5;t++)for(let n=0;n<12;n++){let s=(n+(t&1)/2)/12*6.283;e.push({p:new C(Math.sin(s)*.331,.1+t*.165,Math.cos(s)*.331),s:.045,q:new _t().setFromEuler(new wt(0,s,0))})}return He(ct(.33,.85,fe(i[0]),0,0,0,.33,64),Rt(lu,fe("#fff"),e,[i[1]]))}},barco:{n:"mesa em forma de barco",g:"mesas",larg:2.6,topo:.85,faz:i=>{let e=new Kn;e.moveTo(-.95,0),e.lineTo(.95,0),e.lineTo(1.3,.85),e.lineTo(-1.3,.85),e.closePath();let t=fe(i[0]),n=He(qe(Xi(e,.6),t,0,.02,0),Be(2.7,.05,.68,fe(Un(i[0],.3)),0,.85,0),Be(1.96,.12,.64,fe(i[1])));for(let s of[-.72,0,.72])n.add(qe(new Rn(.24,.24,.02,40).rotateX(Math.PI/2),fe("#7A5233"),s,.45,.32),qe(new Hn(.24,.03,10,40),fe("#C99A62"),s,.45,.33),qe(an,fe("#D9A35F",{roughness:1}),s,.42,.32,[.13,.14,.07]),qe(an,fe("#D9A35F",{roughness:1}),s-.1,.54,.32,[.045,.045,.03]),qe(an,fe("#D9A35F",{roughness:1}),s+.1,.54,.32,[.045,.045,.03]),qe(an,fe("#2b1b12"),s-.045,.45,.388,.012),qe(an,fe("#2b1b12"),s+.045,.45,.388,.012));return n}},vime:{n:"mesinha de vime",g:"mesas",larg:.8,topo:.56,faz:i=>{let e=fe(i[0],{roughness:.85}),t=He(ct(.4,.03,e,0,.53,0));for(let n of[.5,.42])t.add(qe(new Hn(.38,.014,8,48).rotateX(Math.PI/2),e,0,n,0));for(let n=0;n<20;n++){let s=n/20*6.283,r=ct(.008,.1,e,Math.sin(s)*.38,.42,Math.cos(s)*.38,.008,5);r.rotation.z=n%2?.5:-.5,t.add(r)}for(let n=0;n<4;n++){let s=n/4*6.283+.78,r=ct(.018,.54,e,Math.sin(s)*.31,0,Math.cos(s)*.31,.018,8);t.add(r)}return t}},acrilico:{n:"cubo transparente",g:"mesas",larg:.7,topo:.9,faz:i=>{let e=ys(i[0]);return He(Be(.6,.9,.6,oc()),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,n])=>Be(.018,.9,.018,e,t*.3,0,n*.3)))}},convidados:{n:"mesa de convidados",g:"mesas",larg:2.1,faz:i=>{let e=He(ct(.72,.74,fe(i[0],{roughness:.9}),0,0,0,.66,60),ct(.67,.012,fe(Un(i[0],.25)),0,.74,0,.67,60));for(let n=0;n<6;n++){let s=n/6*6.283,r=zf(i[4]);r.position.set(Math.sin(s)*1,0,Math.cos(s)*1),r.rotation.y=s+Math.PI,e.add(r),e.add(ct(.13,.012,fe("#fff",{roughness:.3}),Math.sin(s)*.47,.752,Math.cos(s)*.47)),e.add(ct(.03,.14,oc(),Math.sin(s+.35)*.4,.75,Math.cos(s+.35)*.4,.04,14))}let t=Wi(.2,[i[1],i[2],i[3]],.95,28);return e.add(ct(.07,.16,vs(),0,.75,0,.09),t),e}},bolo:{n:"bolo",g:"detalhes",larg:.6,pousa:1,faz:i=>{let[e,t]=Y2([i[0],i[1]]),n=Wi(.1,[i[2],i[3],i[4]],t,14,.8,8);e.add(n);for(let[s,r]of[[.5,.2],[1.1,.36],[.2,.5]]){let a=Wi(.065,[i[2],i[3]],r,10,.9,6);a.position.x=Math.sin(s)*.23,a.position.z=Math.cos(s)*.22,e.add(a)}return e}},doces:{n:"doces em boleiras",g:"detalhes",larg:.9,pousa:1,faz:i=>He(nu(.15,.2,-.3,0,0,[i[0],"#5b3522"]),nu(.17,.1,0,.12,0,[i[1],Nt]),nu(.13,.3,.28,-.02,0,["#5b3522",i[2]]))},bandeja:{n:"bandeja de docinhos",g:"detalhes",larg:.5,pousa:1,faz:i=>He(Be(.46,.02,.24,vs()),Hf(.42,.2,[i[0],i[1],"#5b3522"],.02))},velas:{n:"velas",g:"letreiro e luz",larg:.4,pousa:1,faz:i=>He(...[[-.1,0,.24],[.02,.06,.16],[.11,-.03,.3]].map(([e,t,n])=>[ct(.045,n,oc(),e,0,t),ct(.03,n*.5,fe(i[0]),e,0,t),qe(new $t(.013,8,8),Ci("#FFC46B"),e,n*.5+.02,t,[1,1.9,1]),Zi([new C(e,n*.5+.03,t)],"#FFA94A",.9,.6)],gn(0,.3,.12,"#FFB060",.35)))},numero:{n:"n\xFAmero de luz",g:"letreiro e luz",larg:.9,num:1,txt:"1",max:3,faz:(i,e)=>Vf(e.txt||"1",.95,i)},letras:{n:"letras de luz",g:"letreiro e luz",larg:1.8,num:1,txt:"AMOR",max:12,faz:(i,e)=>Vf(e.txt||"AMOR",.62,i)},neon:{n:"neon",g:"letreiro e luz",larg:1.2,num:1,txt:"15",max:16,faz:(i,e)=>J2(e.txt||"15",(e.txt||"15").length<3?.72:.34,i)},varal:{n:"varal de luz",g:"letreiro e luz",larg:4.6,teto:1,faz:i=>{let e=He(),t=fe(i[1]),n=[],s=[];for(let[a,o]of[[-.9,2.62],[0,2.72],[.9,2.8]])for(let l=0;l<3;l++){let c=-2.3+l*1.533,h=new hi(new C(c,o,a),new C(c+.767,o-.46,a+.1),new C(c+1.533,o,a));e.add(qe(new In(h,14,.006,4),t));for(let u=0;u<5;u++){let d=h.getPointAt((u+.5)/5);e.add(ct(.013,.045,t,d.x,d.y-.045,d.z,.013,8)),d.y-=.078,n.push({p:d,s:.036}),s.push(d)}}e.add(Rt(an,Ci(i[0]),n));let r=Zi(s,"#FFB95E",1.7,.5);return r&&e.add(r,gn(-1.3,2.2,.1,i[0],1),gn(0,2.2,.3,i[0],1),gn(1.3,2.2,.1,i[0],1)),e}},urso:{n:"urso de pel\xFAcia",g:"detalhes",larg:.6,pousa:1,faz:i=>{let e=fe(i[0],{roughness:1}),t=fe("#E7D8BD",{roughness:1}),n=(s,r,a,o,l,c=e)=>qe(an,c,r,a,o,l||s);return He(n(.2,0,.2,0,[.2,.22,.18]),n(.12,0,.19,.08,[.13,.15,.12],t),n(.16,0,.52,0),n(.07,0,.48,.13,[.07,.055,.05],t),n(.06,-.12,.66,0),n(.06,.12,.66,0),n(.08,-.17,.06,.14,[.07,.07,.12]),n(.08,.17,.06,.14,[.07,.07,.12]),n(.06,-.2,.28,.07,[.05,.12,.06]),n(.06,.2,.28,.07,[.05,.12,.06]),n(.015,-.06,.55,.145,.016,fe("#2b1b12")),n(.015,.06,.55,.145,.016,fe("#2b1b12")),n(.02,0,.505,.175,.02,fe("#2b1b12")),qe(new Hn(.11,.025,8,24).rotateX(Math.PI/2),fe(i[1]),0,.385,.01))}},lanterna:{n:"lanternas",g:"letreiro e luz",larg:.6,faz:i=>He([[-.13,0,.42],[.14,.08,.28]].map(([e,t,n])=>{let s=ys(i[0]),r=n*.42;return[Be(r,.02,r,s,e,0,t),Be(r,.02,r,s,e,n,t),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,o])=>Be(.014,n,.014,s,e+a*r*.46,0,t+o*r*.46)),qe(new Is(r*.62,n*.3,4).rotateY(Math.PI/4),s,e,n*1.17,t),ct(.03,n*.45,fe(i[1]),e,.02,t),qe(new $t(.013,8,8),Ci("#FFC46B"),e,n*.45+.04,t,[1,1.9,1]),Zi([new C(e,n*.45+.05,t)],"#FFA94A",1.1,.6)]}),gn(0,.3,.2,"#FFB060",.35))},globo:{n:"globo espelhado e discos",g:"detalhes",larg:.9,faz:i=>{let e=He(),t=(n,s,r,a)=>{let o=[];for(let l=0;l<260;l++){let c=1-(l+.5)/130,h=l*2.39996,u=Math.sqrt(1-c*c),d=new C(Math.cos(h)*u,c,Math.sin(h)*u);o.push({p:d.clone().multiplyScalar(n).add(new C(s,r,a)),s:n*.1,q:new _t().setFromUnitVectors(new C(0,0,1),d)})}e.add(qe(an,fe(gi(i[0],.6),{metalness:.8,roughness:.3}),s,r,a,n*.99),Rt(new pn(1.7,1.7,.3),fe("#fff",{metalness:.5,roughness:.15}),o,[i[0],gi(i[0],.82),Un(i[0],.6)]))};t(.2,-.12,.2,0),t(.12,.2,.12,.16);for(let[n,s,r]of[[.3,-.1,.2],[-.38,.1,.17]]){let a=He(qe(new Rn(r,r,.012,48).rotateX(Math.PI/2),fe("#1d1b1c",{roughness:.3})),qe(new Rn(r*.35,r*.35,.016,32).rotateX(Math.PI/2),fe(i[1])));a.position.set(n,r,s),a.rotation.x=-.18,e.add(a)}return e}},presente:{n:"caixas de presente",g:"detalhes",larg:.7,faz:i=>He([[-.17,0,.34,.3,0],[.2,.06,.26,.22,1],[-.15,0,.24,.2,2]].map(([e,t,n,s,r],a)=>{let o=a===2?.3:0,l=fe(i[(r+1)%3]);return[Be(n,s,n,fe(i[r]),e,o,t),Be(n+.01,.04,n+.01,fe(Un(i[r],.25)),e,o+s-.035,t),Be(.04,s+.012,n+.014,l,e,o,t),Be(n+.014,s+.012,.04,l,e,o,t)]}))},cadeiras:{n:"fileira de cadeiras",g:"espa\xE7o",larg:2,faz:i=>He([-.75,-.25,.25,.75].map(e=>{let t=zf(i[0]);return t.position.x=e,t.rotation.y=Math.PI,t}))},passarela:{n:"passarela",g:"espa\xE7o",larg:1.2,baixo:1,faz:i=>He(Be(1.2,.015,4,fe(i[0],{roughness:1})))},tapete:{n:"tapete redondo",g:"espa\xE7o",larg:2.4,baixo:1,faz:i=>He(ct(1.2,.018,fe(i[0],{roughness:1}),0,0,0,1.2,64),qe(new Hn(1.08,.012,6,80).rotateX(Math.PI/2),fe(i[1]),0,.02,0))},xadrez:{n:"piso xadrez",g:"espa\xE7o",larg:4,baixo:1,faz:i=>{let e=He(),t=fe(i[0]),n=fe(i[1]);for(let s=0;s<8;s++)for(let r=0;r<6;r++){let a=Be(.5,.014,.5,(s+r)%2?t:n,-1.75+s*.5,0,-1.25+r*.5);a.castShadow=!1,e.add(a)}return e}},sofa:{n:"sof\xE1",g:"espa\xE7o",larg:1.8,faz:i=>{let e=fe(i[0],{roughness:.95}),t=(n,s,r,a,o,l)=>{let c=new ua(Math.min(s,r)/2,n-Math.min(s,r),6,16);c.rotateZ(Math.PI/2);let h=qe(c,e,a,o+s/2,l);return h.scale.y=s/Math.min(s,r),h.scale.z=r/Math.min(s,r),h};return He(t(1.75,.3,.8,0,.12,0),t(1.75,.55,.26,0,.32,-.3),t(.85,.18,.62,-.42,.36,.06),t(.85,.18,.62,.42,.36,.06),[[-.7,.28],[.7,.28],[-.7,-.28],[.7,-.28]].map(([n,s])=>ct(.02,.14,vs(),n,0,s,.03,10)),qe(an,fe(i[1],{roughness:1}),-.55,.62,0,[.2,.19,.09]),qe(an,fe(i[2],{roughness:1}),.6,.62,0,[.18,.17,.09]))}},escada:{n:"pratic\xE1vel",g:"espa\xE7o",larg:3,topo:.2,baixo:1,sobe:1,faz:i=>He(Be(3.2,.2,1.8,fe(i[0])))}};function Xf(i,e,t={}){H2([...i].reduce((r,a)=>r+a.charCodeAt(0),3));let n=wn[i].faz(e,t),s=new Lt;return s.add(n),s}var ji=[["verde oliva e branco","#7C8A5C","#F4EFE4","#C9B892"],["lavanda e verde","#B9A4D0","#8FA37C","#F3EEF6"],["rosa e branco","#EFB6BF","#FFFFFF","#D98C9A"],["rosa pink","#D9327C","#F6B6CF","#F7E3EA"],["terracota","#A4563A","#E8C3A0","#8A6A4F"],["azul serenity","#9DB7DA","#FFFFFF","#D8C9A8"],["aqua splash","#8FD0CF","#FFFFFF","#E9D9B8"],["linho e dourado","#D6C3A5","#F7F0E7","#CAA869"],["festa kids","#F8BAC8","#FDDD69","#B9E7F3"],["azul, amarelo e vermelho","#3E78C9","#F6C945","#D9483B"],["selva","#6E9A4C","#E9B44C","#A8703A"],["prata e preto","#2B2A2C","#C9CBD0","#E667A8"],["branco, verde e dourado","#FFFFFF","#7F9A6A","#CAA869"],["marsala e ros\xE9","#7B2E3A","#E3B4AE","#F4E9E1"],["p\xEAssego e creme","#F2B48C","#FBE9D6","#D98B6A"],["azul marinho e dourado","#24375A","#CAA869","#F4EFE4"],["lil\xE1s e prata","#B69AD6","#E9E2F2","#C9CBD0"],["vermelho e branco","#C2281F","#FFFFFF","#F2B9B2"],["girassol","#F2B632","#7C5A2E","#8FA35C"],["fundo do mar","#2F8FA8","#A9E0DC","#F3C98B"],["candy","#F7A8C4","#A8DDE8","#FFF0A8"],["unic\xF3rnio","#CDB4E8","#F9C1D9","#BFE6F2"],["circo","#D3342B","#F6C93C","#2E6FB7"],["neon","#EC2F8C","#38C6D9","#F4E04D"],["boho","#C9825B","#EAD7BD","#8C9A72"],["preto e dourado","#2B2A2C","#CAA869","#F4EFE4"]],mi=(i=0,e=1,t=Nt)=>[["flor 1","flor",i],["flor 2","flor",e],["flor 3","flor",t]],au=i=>[0,1,2,Nt].slice(0,i).map((e,t)=>["bal\xE3o "+(t+1),"balao",e]),kf=(i,e)=>pc(e[0])?i[1]===e[0]?i[0]:i[1]:Nt,_i={janelas:[...mi(Nt,0,1),["tecido","painel",Nt],["janelas","madeira","#FFFFFF"]],arcoflor:mi(Nt,0,Nt),argola:[...mi(),["aro","metal",qi]],chuva:[["tecido","painel",0],["luzes","luz","#EEF4FF"]],ripadona:[["mesa","madeira","#8F5230"]],espelhada:[["espelho","metal","#DDE1E8"]],pedestal:[["mesa","madeira","#4A2C1E"]],tronco:[["madeira","madeira","#D9B480"]],carretel:[["vime","madeira","#C98F4E"]],comoda:[["c\xF4moda","mesa",0],["puxadores","metal",qi]],bancada:[["balc\xE3o","mesa",0],["moldura","mesa",(i,e)=>Un(e[0],.3)],["tampo","madeira",Bf]],buque:[...mi(),["vaso","metal",qi]],fileira:mi(),cupulas:[["flor 1","flor",Nt],["flor 2","flor",1],["vime","madeira","#C98F4E"]],pampas:[["capim","detalhe","#E3CFA8"],["vaso","madeira","#5A3A28"]],cerejeira:[["flor 1","flor","#F2A9C0"],["flor 2","flor","#FADCE5"],["galho","madeira","#5F4030"]],love:[["letras","detalhe","#FFFFFF"]],malas:[["malas","madeira","#7A4B2C"]],estante:[["vime","madeira","#C98F4E"],["caixinha 1","detalhe",1],["caixinha 2","detalhe",Nt]],escadinha:[["estante","madeira","#FFFFFF"],["caixinha 1","detalhe",0],["caixinha 2","detalhe",1]],palco:[["pedestal","mesa",Nt]],banco:[["banco","madeira","#B0692F"],["almofada 1","detalhe",0],["almofada 2","detalhe",Nt]],croche:[["tapete","chao","#FBF6EA"]],redondo:[["painel","painel",0],["aro","metal",qi]],portal:[["painel","painel",0]],trio:[["painel do meio","painel",0],["da esquerda","painel",1],["da direita","painel",2]],arco:[["arco","painel",0]],parede:[["parede","painel",0],["moldura","painel",(i,e)=>Un(e[0],.3)]],cortina:[["tecido","painel",0]],pergolado:[...mi(Nt,0,1),["tecido","painel",Nt],["madeira","madeira",cc]],poa:[["fundo","painel",0],["bolinhas","painel",kf]],listras:[["listras","painel",0],["fundo","painel",Nt]],brilho:[["brilho","painel",1]],baloes:au(4),cacho:au(3),coluna:au(3),arcoiris:[...["#F6EDA6","#A9DCC6","#A9CDEB","#F4B79C"].map((i,e)=>["faixa "+(e+1),"balao",i]),["nuvens","balao","#FFFFFF"]],margaridas:[["p\xE9talas","balao","#FFFFFF"],["miolo","balao","#F7C531"]],vasoalto:[...mi(),["vaso","metal",qi]],arranjo:mi(),chao:mi(),samambaia:[["vaso","madeira",cc]],pendentes:[["flor 1","flor",Nt],["flor 2","flor",1]],madeira:[["mesa","madeira",Bf]],cilindros:[["do meio","mesa",0],["da esquerda","mesa",1],["da direita","mesa",2]],cilindro:[["cilindro","mesa",0]],ripada:[["mesa","madeira","#B8692F"]],cilpoa:[["cilindro","mesa",0],["bolinhas","mesa",kf]],barco:[["barco","madeira","#E3C595"],["faixa de baixo","mesa",0]],vime:[["mesinha","madeira","#C08A4E"]],acrilico:[["quinas","metal",qi]],convidados:[["toalha","mesa",0],...mi(2,0,Nt),["cadeiras","cadeira",cc]],bolo:[["andar 1 e 3","bolo",Nt],["andar 2 e 4","bolo",i=>Un(i[0],.55)],...mi()],doces:[["doce 1","bolo",0],["doce 2","bolo",1],["doce 3","bolo",2]],bandeja:[["doce 1","bolo",0],["doce 2","bolo",1]],velas:[["vela","detalhe","#FFF6E4"]],numero:[["caixa","detalhe",Nt],["luz","luz","#FFE3AE"]],letras:[["caixa","detalhe",Nt],["luz","luz","#FFE3AE"]],neon:[["luz","luz","#F4F8FF"]],varal:[["l\xE2mpadas","luz","#FFDFA0"],["fio","detalhe","#3B2A20"]],urso:[["urso","detalhe","#A97B4C"],["la\xE7o","detalhe",0]],lanterna:[["arma\xE7\xE3o","metal",qi],["vela","detalhe","#FFF6E4"]],globo:[["globo","metal","#D9DCE2"],["selo do disco","detalhe","#E58A3C"]],presente:[["caixa 1","detalhe",0],["caixa 2","detalhe",1],["caixa 3","detalhe",2]],cadeiras:[["cadeiras","cadeira",Nt]],passarela:[["passarela","chao",0]],tapete:[["tapete","chao",i=>Un(i[2],.35)],["borda","chao",i=>i[0]]],xadrez:[["quadrado claro","chao",Nt],["quadrado escuro","chao",i=>pc(i[0])?"#2B2A2C":i[0]]],sofa:[["sof\xE1","sofa",0],["almofada 1","sofa",1],["almofada 2","sofa",2]],escada:[["pratic\xE1vel","chao",i=>Un(i[2],.5)]]},qf={flor:"flores",balao:"bal\xF5es",painel:"painel",mesa:"mesas",bolo:"bolo e doces",chao:"tapete",sofa:"sof\xE1",cadeira:"cadeiras",madeira:"madeira",metal:"dourados",detalhe:"enfeites",luz:"cor da luz"},Gf=(i,e)=>i==="flor"||i==="balao"?[e,Un(e,.28),gi(e,.86),e,e]:[e];function Zf(i,e,t){let n=[],s={};return _i[i.id].forEach(([,r,a],o)=>{let l=s[r]=(s[r]??-1)+1,c=typeof i.c=="string"&&_i[i.id][0][1]===r?Gf(r,i.c)[l]:Array.isArray(i.c)?i.c[o]:null;n[o]=c||t[r]&&Gf(r,t[r])[l]||(typeof a=="number"?e[a]||e[0]:typeof a=="function"?a(e,n):a)}),n.map(r=>r.toUpperCase())}var Yf=new Set([Yi,Ji,an,lu]);var j2=Object.fromEntries(Uf.map(i=>[i.id,i])),hu=[...Nf,...[{id:"f-lago",real:1,n:"verde oliva no lago",t:"casamento",ig:"reel/DR4dqrPjlud",pal:0,amb:"sala",gc:{painel:"#6E7A4E",flor:"#FFFFFF"},l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",-.1,-.7],["bolo",-.35,-.72],["arranjo",.45,-.75,0,1.15],["arranjo",-.95,-.75],["doces",.15,-.5,0,.75],["samambaia",-.75,-.1,0,1.1],["samambaia",-.1,-.05,40,.9],["lanterna",.55,.1],["vime",1.35,.05,0,1.1],["bandeja",1.35,.1,15,.9],["arranjo",1.5,-.05,0,.6],["ripada",-1.75,-.35],["doces",-1.75,-.35,0,.6],["tapete",-.9,.75,0,.6]]},{id:"f-altar",real:1,n:"altar embaixo da \xE1rvore",t:"casamento",ig:"reel/DR4dqrPjlud",pal:7,amb:"jardim",gc:{flor:"#FFFFFF",chao:"#5E7A3C"},l:[["pergolado",0,-1.4],["madeira",0,-1.2,0,.5],["arranjo",0,-1.2,0,1.1],["samambaia",-.35,-1.05,0,.45],["passarela",0,1.1],["cadeiras",-1.75,.4],["cadeiras",1.75,.4],["cadeiras",-1.75,1.35],["cadeiras",1.75,1.35],["arranjo",-.8,0,0,.8],["arranjo",.8,0,0,.8],["arranjo",-.8,1.2,0,.8],["arranjo",.8,1.2,0,.8]]},{id:"f-rosa",real:1,n:"rosa, branco e madeira",t:"casamento",pal:2,amb:"sala",gc:{painel:"#FBF8F2"},l:[["cortina",0,-1.6],["pendentes",0,-1.2],["madeira",0,-.75,0,1.1],["bolo",.15,-.78,0,1.05],["vasoalto",-1,-.8,0,.75],["vasoalto",1.05,-.8,0,.75],["doces",-.45,-.6,0,.9],["velas",.55,-.55,0,.9],["bandeja",.1,-.42,0,.8],["vime",-.95,.1],["arranjo",-.95,.1,0,.8],["vime",.75,.2,0,1.15],["bandeja",.75,.25,10],["arranjo",.1,.1],["samambaia",-1.75,.05],["samambaia",1.65,.05]]},{id:"f-arca",real:1,n:"arca de No\xE9",t:"infantil",ig:"p/DLILJJXsVy5",pal:5,amb:"sala",gc:{painel:"#8FB4DE",mesa:"#9CC4E8"},l:[["cortina",0,-1.75,0,1.1],["portal",0,-1.45,0,.95],["baloes",-.75,-1.25,0,.85],["arcoiris",1.15,-1.3,0,.85],["barco",0,-.55],["bolo",0,-.55,0,.9],["arranjo",-.7,-.6,0,.85],["arranjo",.7,-.6,0,.85],["bandeja",-.32,-.4,0,.7],["bandeja",.32,-.4,0,.7],["cilindro",-1.75,-.4],["urso",-1.75,-.4,15,.7],["numero",-1.75,.1,8,.7,"1"],["acrilico",1.75,-.45],["urso",1.75,-.45,-15,.6],["urso",-.85,.35,20,.8],["urso",.95,.35,-20,.7],["coluna",2.45,-.95,0,.85]]},{id:"f-bolinha",real:1,n:"vermelho de bolinha",t:"infantil",pal:9,amb:"sala",gc:{painel:"#D3281F",balao:"#D3281F",mesa:"#D3281F",flor:"#B5201A",chao:"#A81E19"},l:[["cortina",0,-1.75,0,1.15,"","#EDEBE6"],["tapete",0,.15,0,1.4,"",["#A81E19","#FFFFFF"]],["portal",-1.45,-1.25,0,.8,"","#FFFFFF"],["poa",-.45,-1.2,0,.95],["listras",1.2,-1.2,0,.95],["baloes",-.35,-1.05,0,.92],["margaridas",-.95,-.85,0,.8,"",["#FFFFFF","#F7C531"]],["margaridas",1.5,-.85,0,.7,"",["#FFFFFF","#F7C531"]],["cilpoa",-1.55,-.2],["cilpoa",-.85,-.35,0,1.1],["acrilico",.3,-.5],["bolo",.3,-.5,0,.95],["cilindro",1.05,-.35,0,1.1,"","#2B2A2C"],["urso",-.85,-.35,10,.55],["urso",1.05,-.35,-10,.55],["doces",-1.55,-.2,0,.55],["numero",.1,.45,0,.65,"3"]]},{id:"f-amarelo",real:1,n:"amarelo, azul e laranja",t:"infantil",pal:9,amb:"sala",gc:{chao:"#3A43A8"},l:[["cortina",0,-1.7,0,1.1,"","#EDEBE6"],["redondo",-.75,-1.25,0,.95,"","#F8D22E"],["portal",.55,-1.3,0,.9,"","#E0662B"],["baloes",.1,-1.1,0,.9],["acrilico",-.35,-.35],["bolo",-.35,-.35,0,.85],["cilindro",-1.35,-.05,0,.85,"","#EE8A35"],["cilindro",.75,-.05,0,.95,"","#F6C22F"],["cilindros",1.75,-.7,0,.8,"","#8FA9E6"],["doces",-1.35,-.05,0,.5],["doces",.75,-.05,0,.5],["samambaia",.2,.35,0,.8],["samambaia",1.6,.2,0,.8],["numero",-.35,.35,0,.8,"5"],["tapete",0,.4,0,1.45]]},{id:"f-disco",real:1,n:"noite de disco, anos 80",t:"adulto",pal:11,amb:"sala",gc:{mesa:"#2B2A2C",painel:"#2B2A2C"},l:[["cortina",0,-1.8,0,1.15,"","#EADFC8"],["xadrez",0,.2],["brilho",-1.05,-1.4,0,1,"","#D3D6DC"],["portal",.05,-1.25,0,1.05],["portal",1,-1.45,0,.85,"","#C9CBD0"],["coluna",-1.9,-.95],["coluna",1.95,-.95],["cilindro",.05,-.3,0,1,"","#F4F2EE"],["bolo",.05,-.3,0,.8],["cilindro",-.75,-.15,0,.85],["cilindro",.85,-.1,0,.75],["doces",-.75,-.15,0,.5],["doces",.85,-.1,0,.45],["acrilico",1.4,-.5],["acrilico",-1.4,-.5],["globo",1.45,.25,-10,.95],["globo",-1.5,.3,12,.95],["numero",.05,.4,0,.75,"60"]]},{id:"f-lavanda",post:1,n:"verde com lavanda",t:"casamento",ig:"p/DcQizyIkYb6",pal:1,amb:"sala",gc:{painel:"#8FA37C"},l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",0,-.7],["bolo",0,-.72,0,1.05],["vasoalto",-1.45,-.85],["vasoalto",1.45,-.85],["arranjo",-.7,-.72],["arranjo",.7,-.72],["chao",-.55,0,0,.85],["chao",.55,0,20,.85],["ripada",-2.15,-.1,0,.9],["ripada",2.15,-.1,0,.9],["doces",-2.15,-.1,0,.6],["doces",2.15,-.1,0,.6],["lanterna",-1.2,.35],["lanterna",1.2,.35,180]]},{id:"f-pink",post:1,n:"rosa pink",t:"casamento",ig:"p/DdCMIAZoInV",pal:3,amb:"sala",gc:{painel:"#FBF8F2",flor:"#D9327C"},l:[["cortina",0,-1.6],["trio",0,-1.3,0,1,"","#F6B6CF"],["cilindros",0,-.5,0,1.05,"","#FFFFFF"],["bolo",0,-.5],["doces",-.82,-.37,0,.6],["velas",.78,-.33],["vasoalto",-1.75,-.55],["vasoalto",1.75,-.55],["chao",-1,.3,0,.9],["chao",1,.3,30,.9]]},{id:"f-mar",post:1,n:"altar de frente pra \xE1gua",t:"casamento",ig:"p/DZc7XxwjkGx",pal:6,amb:"jardim",gc:{flor:"#FFFFFF"},l:[["arco",0,-1.2,0,1.05,"","#FFFFFF"],["chao",-1.05,-.95,0,1.1],["chao",1.05,-.95,20,1.1],["vasoalto",-1.65,-.9],["vasoalto",1.65,-.9],["passarela",0,1.1,0,1,"","#F1E4CC"],["cadeiras",-1.75,.6],["cadeiras",1.75,.6],["cadeiras",-1.75,1.5],["cadeiras",1.75,1.5],["samambaia",-.75,-.6,0,.8],["samambaia",.75,-.6,0,.8]]},{id:"f-serenity",post:1,n:"azul serenity",t:"15 anos",ig:"p/DOQnr71jofO",pal:5,amb:"sala",l:[["cortina",0,-1.7,0,1,"","#FFFFFF"],["redondo",0,-1.4,0,1.05],["coluna",-1.35,-1.15,0,.95],["cilindros",0,-.45],["bolo",0,-.45],["doces",-.78,-.33,0,.55],["arranjo",.74,-.29,0,.8],["vasoalto",1.6,-.6],["velas",-.3,.35,0,1.3],["chao",1.05,.25,0,.85]]},{id:"madeira",n:"mesa de madeira com verde",t:"casamento",pal:0,amb:"sala",l:[["parede",0,-1.5],["pendentes",0,-.95],["madeira",0,-.7],["bolo",.1,-.72],["arranjo",-.72,-.72],["arranjo",.82,-.75],["doces",-.35,-.52,0,.8],["samambaia",-.6,-.15],["samambaia",.5,-.1,60,.85],["ripada",-1.75,-.3],["ripada",-2.3,.35,0,.85],["bandeja",-1.75,-.3,20],["tapete",.1,.5,0,.75]]},{id:"cerimonia",n:"cerim\xF4nia no jardim",t:"casamento",pal:7,amb:"jardim",l:[["pergolado",0,-1.4],["madeira",0,-1.35,0,.55],["arranjo",0,-1.35],["passarela",0,1.1],["cadeiras",-1.75,.4],["cadeiras",1.75,.4],["cadeiras",-1.75,1.35],["cadeiras",1.75,1.35],["chao",-1.55,-1,0,.8],["chao",1.55,-1,0,.8],["arranjo",-.8,.9,0,.9],["arranjo",.8,.9,0,.9]]},{id:"quinze",n:"noite de 15 anos",t:"15 anos",pal:5,amb:"noite",l:[["cortina",0,-1.7],["trio",0,-1.35],["cilindros",0,-.55],["bolo",0,-.55],["doces",-.78,-.43,0,.55],["bandeja",.74,-.39,0,.9],["vasoalto",-1.75,-.5],["vasoalto",1.75,-.5],["numero",1.45,.45,-14,.95,"15"],["chao",-1.35,.25,0,.8],["velas",-.3,.3,0,1.4],["velas",.55,.25,40,1.2]]},{id:"infantil",n:"festa de crian\xE7a",t:"infantil",pal:8,amb:"sala",l:[["redondo",.1,-1.35],["portal",-1.35,-1.2,0,.85],["baloes",0,-1.1],["cilindros",0,-.35],["bolo",0,-.35,0,.9],["urso",-.78,-.23,14,.75],["doces",.74,-.19,0,.5],["numero",1.65,.1,-12,.9,"1"],["presente",-1.6,.2,18],["cacho",2,-.75,0,.85],["tapete",0,.55,0,.85],["urso",1.05,.55,-30]]},{id:"empresa",n:"jantar de empresa",t:"empresa",pal:7,amb:"sala",l:[["arco",0,-1.8],["vasoalto",-1.3,-1.6],["vasoalto",1.3,-1.6],["convidados",-1.7,.1],["convidados",1.7,.1],["convidados",0,1.35,30],["samambaia",-2.7,-1.5,0,1.2],["samambaia",2.7,-1.5,0,1.2]]},{id:"lounge",n:"lounge pra receber",t:"empresa",pal:4,amb:"noite",l:[["parede",0,-1.6],["sofa",0,-.7],["tapete",0,.2,0,1.05],["ripada",0,.35,0,.8],["velas",-.05,.35,0,.9],["vasoalto",-1.4,-1],["samambaia",1.45,-.9,0,1.2],["pendentes",0,-.9]]}].map(i=>j2[i.id]||i)];var Jf=11,Ut=()=>(Jf=Jf*16807%2147483647)/2147483647,Or=(i,e,t,n=1,s=1)=>{let r=document.createElement("canvas");r.width=i,r.height=e,t(r.getContext("2d"),i,e);let a=new ci(r);return a.colorSpace=Kt,a.wrapS=a.wrapT=rs,a.repeat.set(n,s),a.anisotropy=4,a},Cn=i=>new Dn({roughness:.95,...i}),Ja=(i,e,t,n=0,s=0,r=0)=>{let a=new dt(new Gt(i,e).rotateX(-Math.PI/2),t);return a.position.set(n,s,r),a.receiveShadow=!0,a},jf=(i,e,t,n)=>{let s=new dt(new Gt(i,e),t);return s.position.set(0,e/2,n),s.receiveShadow=!0,s},Kf=(i,e,t,n)=>(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a);for(let o=0;o<t;o++)s.fillStyle=e[o%e.length],s.globalAlpha=.25+Ut()*.5,s.fillRect(Ut()*r,Ut()*a,n[0],n[1]);s.globalAlpha=1},$f=(i,e,t)=>(n,s,r)=>{let a=(t?s:r)/e;for(let o=0;o<e;o++){n.fillStyle=i[o%i.length],t?n.fillRect(o*a,0,a,r):n.fillRect(0,o*a,s,a),n.globalAlpha=.1,n.fillStyle="#2b1609";for(let l=0;l<16;l++)t?n.fillRect(o*a+Ut()*a,Ut()*r,1.5,40+Ut()*200):n.fillRect(Ut()*s,o*a+Ut()*a,40+Ut()*200,1.5);n.globalAlpha=.55,t?n.fillRect(o*a,0,2.5,r):n.fillRect(0,o*a,s,2.5),n.globalAlpha=1}};function ja(i,e,t,n,s=0,r=1){let a=new $t(1,24,18),o=a.attributes.position;for(let u=0;u<o.count;u++){let d=1+Math.sin(o.getX(u)*9)*Math.cos(o.getY(u)*8+o.getZ(u)*7)*.09+Math.sin(o.getX(u)*23+2)*Math.cos(o.getY(u)*21)*Math.sin(o.getZ(u)*19)*.07;o.setXYZ(u,o.getX(u)*d,o.getY(u)*d,o.getZ(u)*d)}a.computeVertexNormals();let l=new kn(a,Cn({color:"#fff"}),i),c=new gt,h=new ke;for(let u=0;u<i;u++){let d=(.9+Ut()*1.5)*r;c.compose(new C(-t/2+u/i*t+Ut()*1.4,s+d*(.45+Ut()*.75),e-Ut()*3),new _t().setFromEuler(new wt(Ut()*6,Ut()*6,0)),new C(d*1.15,d,d)),l.setMatrixAt(u,c),l.setColorAt(u,h.set(n[u%n.length]))}return l}var mc=["#5F7F48","#75955A","#4C6B3A","#86A268"];function K2(i){let e=new Is(.007,.075,3);e.translate(0,.035,0);let t=new kn(e,Cn({color:"#fff"}),i),n=new gt,s=new ke;for(let r=0;r<i;r++){let a=.6+Ut()*.9;n.compose(new C((Ut()-.5)*11,0,-4+Ut()*8.5),new _t().setFromEuler(new wt((Ut()-.5)*.9,Ut()*6,(Ut()-.5)*.9)),new C(1,a,1)),t.setMatrixAt(r,n),t.setColorAt(r,s.set(["#7FA050","#6B8E42","#93B061"][r%3]))}return t.receiveShadow=!0,t}function uu(i,e,t,n){let s=new Lt,r=Cn({color:"#8A6E50"}),a=new hi(new C(0,0,0),new C(n*.15,t*.55,0),new C(n*.9,t,0)),o=new dt(new In(a,18,.085,8),r);o.castShadow=!0,s.add(o);let l=[],c=new $t(1,5,4);c.scale(.13,.04,1),c.translate(0,0,.9);for(let u=0;u<13;u++){let d=u/13*6.283;for(let f=0;f<13;f++){let p=f/13,y=.45-p*1.25;for(let g of[-1,1]){let m=new _t().setFromEuler(new wt(-y+.3,d+g*.75,0,"YXZ"));l.push(new gt().compose(new C(n*.9+Math.sin(d)*p*1.7,t+Math.sin(.5)*p*1.1-p*p*1.35,Math.cos(d)*p*1.7),m,new C().setScalar(.3*(1.1-p*.55))))}}}let h=new kn(c,Cn({color:"#6A8C46"}),l.length);return l.forEach((u,d)=>h.setMatrixAt(d,u)),h.castShadow=!0,s.add(h),s.position.set(i,0,e),s}function ep(i,e,t=160,n=70){let s=new Gt(t,n,150,90).rotateX(-Math.PI/2),r=s.attributes.position;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getZ(o);r.setY(o,Math.sin(c*.9+Math.sin(l*.17)*1.6)*.06+Math.sin(l*.6+c*1.7)*.035)}s.computeVertexNormals();let a=new dt(s,Cn({color:e,roughness:.22,metalness:.15}));return a.position.set(0,-.12,i-n/2),a}var Ka={praia(){let i=Cn({map:Or(512,512,Kf("#D8C29C",["#C4AB80","#EADBBE","#B1976C"],5200,[2,2]),14,14)}),e=new Gt(70,13,90,40).rotateX(-Math.PI/2),t=e.attributes.position;for(let o=0;o<t.count;o++){let l=t.getZ(o),c=t.getX(o),h=Math.max(0,Math.hypot(c,l+1)-3.6);t.setY(o,Math.min(1,h*.25)*(Math.sin(c*1.1)*Math.cos(l*1.6)*.05)-Math.max(0,-l-3.6)*.045)}e.computeVertexNormals();let n=new dt(e,i);n.position.z=.5,n.receiveShadow=!0;let s=new dt(new Gt(70,.5,140,1).rotateX(-Math.PI/2),Cn({color:"#FFFFFF",transparent:!0,opacity:.85})),r=s.geometry.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,r.getZ(o)*(.6+Math.sin(r.getX(o)*2.1)*.35)+Math.sin(r.getX(o)*.55)*.22);s.position.set(0,-.015,-5.1);let a=s.clone();return a.position.set(3,-.03,-7.2),a.scale.set(1,1,.5),[n,Ja(90,20,i,0,-.02,13),ep(-5,"#4FA3B5"),s,a,uu(-4.6,-3,4.6,1),uu(5.4,-4.2,5.4,-1),uu(-6.6,-4.6,5.6,1)]},gramado(){let i=Cn({map:Or(512,512,Kf("#7C9A50",["#6A8842","#8FAE60","#587538","#A3BC73"],7e3,[2,5]),26,26)});return[Ja(110,110,i),K2(5200),ja(190,-13,60,mc,0,.95),ja(60,-14,60,mc,1.6,.9),ja(34,-9.5,44,["#6F8F52","#809F5E"],-.35,.55),jf(80,.9,Cn({color:"#D9D3C6"}),-9)]},deck(){let i=Cn({map:Or(1024,512,$f(["#8D6B4F","#9B7859","#84634A","#A3805F"],12),2.2,1.6),roughness:.8}),e=Cn({color:"#4A2F20",roughness:.7}),t=[Ja(13,8.4,i,0,0,.8),ep(-3.2,"#6F9CA3",120,26),ja(230,-27,74,mc,-.2,1.05),ja(80,-28,74,mc,1.7,1)];for(let s=0;s<=8;s++){let r=new dt(new pn(.09,1.02,.09),e);r.position.set(-5.6+s*1.4,.51,-2.75),r.castShadow=!0,t.push(r)}for(let s of[.38,.68,1.02]){let r=new dt(new pn(11.4,.06,.07),e);r.position.set(0,s,-2.75),r.castShadow=!0,t.push(r)}for(let s of[-3.3,3.3]){let r=new dt(new pn(.18,4,.18),e);r.position.set(s,2,-2.6),r.castShadow=!0,t.push(r)}let n=new dt(new pn(12,.2,.2),e);return n.position.set(0,3.45,-2.6),t.push(n),t},madeira(){return[Ja(26,26,Cn({map:Or(512,512,(i,e,t)=>{i.fillStyle="#DDD3C4",i.fillRect(0,0,e,t),i.strokeStyle="#B9AD9B",i.lineWidth=3,i.strokeRect(0,0,e,t),i.globalAlpha=.12;for(let n=0;n<40;n++)i.fillStyle=n%2?"#fff":"#a89a84",i.beginPath(),i.ellipse(Ut()*e,Ut()*t,60,12,Ut()*3,0,7),i.fill()},34,34),roughness:.55})),jf(26,7.5,Cn({map:Or(1024,1024,$f(["#B87A45","#A96C3A","#C58A53","#B0733F","#9F6433","#BD8049"],12),3.4,3.6),roughness:.75}),-2.55)]},cortinas(){let i=new Gt(16,5,700,1),e=i.attributes.position;for(let n=0;n<e.count;n++)e.setZ(n,Math.sin(e.getX(n)*15)*.055+Math.sin(e.getX(n)*6.1)*.05);i.computeVertexNormals();let t=new dt(i,Cn({color:"#F5EFE3",side:Ht}));return t.position.set(0,2.5,-2.4),t.receiveShadow=!0,[Ja(26,26,Cn({map:Or(512,512,(n,s,r)=>{n.fillStyle="#E6E1D8",n.fillRect(0,0,s,r),n.strokeStyle="#C6BFB2",n.lineWidth=2,n.strokeRect(0,0,s,r)},34,34),roughness:.42})),t]}},$2=[["#4F93D6","#BBD9EE","#EAF3F7"],["#6A7FB5","#E9A98C","#FFD9A3"],["#070D22","#141E42","#2C3763"]];function tp(){let i=new $t(95,32,24),e=i.attributes.position.count;i.setAttribute("color",new dn(new Float32Array(e*3),3));let t=new dt(i,new Vn({vertexColors:!0,side:en,fog:!1})),n=new zt,s=[];for(let a=0;a<420;a++){let o=Ut()*6.283,l=.06+Ut()*.9;s.push(Math.cos(o)*Math.sqrt(1-l*l)*88,l*88,-Math.abs(Math.sin(o))*Math.sqrt(1-l*l)*88)}n.setAttribute("position",new ut(s,3));let r=new Ps(n,new cs({color:"#DDE6FF",size:1.6,sizeAttenuation:!1}));return r.raycast=()=>{},t.add(r),t.userData.pinta=a=>{let[o,l,c]=$2[a].map(f=>new ke(f)),h=i.attributes.position,u=i.attributes.color,d=new ke;for(let f=0;f<e;f++){let p=Math.max(0,h.getY(f)/95);p<.16?d.copy(c).lerp(l,p/.16):d.copy(l).lerp(o,Math.min(1,(p-.16)/.5)),u.setXYZ(f,d.r,d.g,d.b)}u.needsUpdate=!0,r.visible=a===2},t}function e5(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");if(t.fillStyle=i==="jardim"?"#cfc7b4":i==="noite"?"#fff":"#8d8478",t.fillRect(0,0,512,512),i==="sala"){t.filter="blur(5px)",t.fillStyle="#fff";for(let s=0;s<2;s++){let r=100+s*165;for(let a=0;a<4;a++)t.fillRect(r,210+a*66,145,56);t.beginPath(),t.arc(r+72.5,200,72.5,Math.PI,0),t.fill()}t.filter="blur(7px)",t.fillStyle="#8d8478cc";for(let s=0;s<26;s++)t.save(),t.translate(60+s*61%180,60+s*97%300),t.rotate(s),t.beginPath(),t.ellipse(0,0,34,8,0,0,7),t.fill(),t.restore()}if(i==="jardim"){t.filter="blur(9px)",t.fillStyle="#fff";for(let s=0;s<90;s++)t.beginPath(),t.ellipse(s*137%512,s*211%512,18+s%24,12+s%15,s,0,7),t.fill()}if(i==="noite"){let s=t.createRadialGradient(256,256,20,256,256,256);s.addColorStop(0,"#fff"),s.addColorStop(.6,"#cbb"),s.addColorStop(1,"#221"),t.fillStyle=s,t.fillRect(0,0,512,512)}let n=new ci(e);return n.colorSpace=Kt,n}var du={sala:{n:"sal\xE3o claro",chao:"#E3D2B7",par:"#F1E7D8",sol:"#FFE6C2",f:235,pos:[5.2,6.4,6.6],ceu:"#FFF6E8",solo:"#D9C4A2",h:.95,env:.42,exp:1.02},jardim:{n:"jardim",chao:"#8FA36B",par:"#DCE8E4",sol:"#FFE3B0",f:330,pos:[-6,7.5,5.5],ceu:"#E8F4FF",solo:"#8FA36B",h:1.25,env:.5,exp:1.02},praia:{n:"praia",fora:1,chao:"#EAD9B8",par:"#CFE3EE",sol:"#FFEFD2",f:215,pos:[-5.5,7.5,5.5],ceu:"#DDEEFF",solo:"#D9C39B",h:.9,env:.36,exp:.92,liso:1},gramado:{n:"gramado",fora:1,chao:"#7C9A50",par:"#CFE3EE",sol:"#FFEFD2",f:235,pos:[-6,7.5,5],ceu:"#DDEEFF",solo:"#7C9A50",h:.85,env:.36,exp:.95,liso:1},deck:{n:"deck no rio",fora:1,chao:"#8D6B4F",par:"#CFE3EE",sol:"#FFEBC8",f:235,pos:[5.6,7,5.4],ceu:"#DDEEFF",solo:"#8D6B4F",h:.85,env:.38,exp:.95,liso:1},madeira:{n:"parede de madeira",chao:"#DDD3C4",par:"#B87A45",sol:"#FFE6C2",f:230,pos:[5.2,6.4,6.6],ceu:"#FFF3E0",solo:"#C9A67C",h:.95,env:.42,exp:1.02},cortinas:{n:"sal\xE3o com cortina",chao:"#E6E1D8",par:"#F5EFE3",sol:"#FFEACB",f:165,pos:[5.2,6.4,6.6],ceu:"#FFF8EC",solo:"#CFC4B2",h:.72,env:.34,exp:.98,liso:1},noite:{n:"sal\xE3o \xE0 noite",chao:"#8A6B52",par:"#6A4F3E",sol:"#FFD9A0",f:240,pos:[2.4,7,6.4],ceu:"#FFDDB0",solo:"#3A2B22",h:.55,env:.3,exp:1.12}},np=[["dia",1,1,1,null,1,.32],["fim de tarde",.95,.62,.7,"#FF9E4F",1.04,1],["noite",.16,.26,.3,"#A9BCF0",1.16,1.9]];function ip(i,{fixo:e=!1,dpr:t}={}){let n=new $l({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.setPixelRatio(t||Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Os,n.toneMapping=Pa;let s=new as,r=new un(32,1,.1,200),a=new Rr(n);s.environment=a.fromScene(new sc,.04).texture,r.position.set(.7,1.7,7.1);let o=new ba("#fff","#ccc",1),l=new Aa("#fff",200,0,.52,.7,1.6);l.castShadow=!0,l.shadow.mapSize.set(e?2048:1536,e?2048:1536),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,l.shadow.radius=5,l.shadow.camera.near=2,l.shadow.camera.far=18,l.target.position.set(0,.8,-.4),s.add(o,l,l.target);let c=[[14,0]];for(let D=0;D<=14;D++){let S=D/14*Math.PI/2;c.push([-2.35-Math.sin(S)*.5,.5-Math.cos(S)*.5])}c.push([-2.85,7]);let h=new Gt(26,1,1,c.length-1),u=h.attributes.position,d=new Float32Array(u.count*3);for(let D=0;D<c.length;D++)for(let S=0;S<2;S++)u.setXYZ(D*2+S,S?13:-13,c[D][1],c[D][0]);h.computeVertexNormals(),h.setAttribute("color",new dn(d,3));let f=new dt(h,new Dn({vertexColors:!0,roughness:.95,side:Ht}));f.receiveShadow=!0,s.add(f);let p=new Lt;s.add(p);{let D=new $t(1,20,14),S=D.attributes.position;for(let ae=0;ae<S.count;ae++){let ye=1+Math.sin(S.getX(ae)*11)*Math.cos(S.getY(ae)*10+S.getZ(ae)*9)*.055;S.setXYZ(ae,S.getX(ae)*ye,S.getY(ae)*ye,S.getZ(ae)*ye)}D.computeVertexNormals();let V=new kn(D,new Dn({color:"#fff",roughness:1}),220),Y=new gt,ne=new ke;for(let ae=0;ae<220;ae++){let ye=.3+ae*37%50/170,Ie=ae%5;Y.compose(new C(-8+ae*.073,.15+Ie*.42+Math.sin(ae*.3)*.12,-2.5+ae*53%20/90),new _t().setFromEuler(new wt(ae,ae*2,0)),new C(ye,ye,ye*.5)),V.setMatrixAt(ae,Y),V.setColorAt(ae,ne.set(["#6F8F57","#86A468","#5C7B47"][ae%3]))}V.receiveShadow=!0,p.add(V)}let y=new Lt;s.add(y);let g={},m=null,A=new dt(new Gt(40,40).rotateX(-Math.PI/2),new Mr({opacity:.42})),E=new dt(new Gt(40,12),new Mr({opacity:.2}));E.position.set(0,6,-2.2),A.receiveShadow=E.receiveShadow=!0,A.visible=E.visible=!1,s.add(A,E);let v=Array.from({length:e?6:innerWidth<700?4:6},()=>{let D=new Us("#fff",0,6,1.7);return s.add(D),D}),R=Object.keys(qf),x={hora:0,luz:!0,esp:null,amb:"sala",pal:0,cores:ji[0].slice(1),itens:[],gc:{}},_=new Lt;s.add(_);let Q={},F=new dt(new ya(.94,1,64).rotateX(-Math.PI/2),new Vn({color:"#5A4334",transparent:!0,opacity:.8,depthTest:!1}));F.renderOrder=9,F.visible=!1,s.add(F);let P=!1,H=null,K=()=>{},N=!0,$=[],te=new C,oe=()=>{N=!0};function ee(D,S=x.hora){let V=D==="foto"&&x.esp;D==="foto"&&!V&&(D="sala"),!V&&x.esp&&(x.esp=null),x.amb=D,x.hora=S;let Y=du[V?"sala":D],ne=np[S],ae=new ke(Y.chao),ye=new ke(Y.par);for(let le=0;le<c.length;le++){let Ve=ei.smoothstep(le,1,c.length-2),Pe=ae.clone().lerp(ye,Ve);for(let Ee=0;Ee<2;Ee++)d.set([Pe.r,Pe.g,Pe.b],(le*2+Ee)*3)}h.attributes.color.needsUpdate=!0,Ka[D]&&!g[D]&&(g[D]=new Lt,g[D].add(...Ka[D]()),y.add(g[D])),Object.entries(g).forEach(([le,Ve])=>Ve.visible=le===D),f.visible=!Ka[D]&&!V,p.visible=D==="jardim",Y.fora&&!m&&(m=tp(),s.add(m)),m&&(m.visible=!!Y.fora,Y.fora&&m.userData.pinta(S)),s.background=V?null:S&&!Y.fora?ye.clone().multiplyScalar(S===2?.12:.8):ye,n.setClearColor(0,0),A.visible=E.visible=!!V,i.style.background=V?`url(${V===!0?x.esp.url:V.url}) center/100% 100%`:"",l.color.set(ne[4]||Y.sol),ne[4]&&S===1&&l.color.lerp(new ke(Y.sol),.35);let Ie=S===2&&(Y.fora||D==="jardim")?.42:1;if(l.intensity=Y.f*ne[1]*Ie,l.position.set(...Y.pos),S===1&&(l.position.y*=.62),l.map=Y.liso||V?null:Q[D]||=e5(Ka[D]?"sala":D),o.color.set(Y.ceu),S&&o.color.lerp(new ke(S===1?"#FFC79A":"#8FA3DA"),.5),o.groundColor.set(Y.solo),o.intensity=Y.h*ne[2]*Ie,s.environmentIntensity=Y.env*ne[3]*Ie,n.toneMappingExposure=Y.exp*ne[5],V){let le=x.esp;n.toneMappingExposure*=ei.clamp(.52+le.claro*.9,.55,1.25),o.color.lerp(new ke(le.tom),.55),pe()}re(),s.traverse(le=>{le.material?.map}),Ge(),oe()}function re(){let D=[],S=new C,V=np[x.hora][6]*(x.amb==="noite"?1.3:x.hora===2&&(du[x.amb]?.fora||x.amb==="jardim")?1.9:1);x.luz&&_.traverse(ne=>{ne.userData.pl&&(ne.getWorldPosition(S),D.push([S.clone(),ne.userData.pl]))});let Y=[];D.sort((ne,ae)=>ae[1].f-ne[1].f).forEach(ne=>{Y.length<v.length&&!Y.some(ae=>ae[0].distanceTo(ne[0])<.7)&&Y.push(ne)}),v.forEach((ne,ae)=>{let ye=Y[ae];ne.intensity=ye?ye[1].f*1.5*V:0,ye&&(ne.position.copy(ye[0]),ne.color.set(ye[1].cor))})}function X(D){x.luz=D,cu(D),x.itens.forEach(G),T()}function pe(){let D=x.esp,S=Math.tan(r.fov*Math.PI/360),V=D.olho,Y=Math.atan(D.yf*S),ne=Math.atan(D.yc*S),ae=-ne+.002,ye=-Y-.002;for(let Pe=0;Pe<40;Pe++){let Ee=(ae+ye)/2;Math.tan(-(Ee+Y))*(D.alt-V)-Math.tan(Ee+ne)*V>0?ae=Ee:ye=Ee}let Ie=(ae+ye)/2,le=ei.clamp(V/Math.tan(Math.max(.01,-(Ie+Y))),1.5,30),Ve=D.giro*Math.PI/180;r.position.set(Math.sin(Ve)*le-D.lado,V,-2.2+Math.cos(Ve)*le),r.rotation.set(Ie,Ve,0,"YXZ"),D.dist=le,r.updateMatrixWorld(),oe()}function be(D){if(!D){x.esp=null,ee("sala"),r.position.set(.7,1.7,7.1);return}x.esp={yf:-.35,yc:.75,alt:2.8,olho:1.5,giro:0,lado:0,claro:.6,tom:"#fff",f35:26,...x.esp,...D};let S=x.esp;r.fov=2*Math.atan(18/S.f35*S.h/Math.max(S.w,S.h))*180/Math.PI,r.aspect=S.w/S.h,r.updateProjectionMatrix(),ee("foto")}let De=(D,S,V)=>{let Y=document.createElement("canvas");Y.width=S,Y.height=V;let ne=Y.getContext("2d");return ne.drawImage(x.esp.img,0,0,S,V),ne.drawImage(i,0,0,S,V),Y.toDataURL("image/jpeg",.92)},Ke=(D,S)=>x.esp?x.esp.w>x.esp.h?[1600,Math.round(1600*x.esp.h/x.esp.w)]:[Math.round(1600*x.esp.w/x.esp.h),1600]:[D,S],ue=new Ea,Te=new C(0,-1,0);function Ne(D){let S=wn[D.id];if(S.teto)return 0;let V=x.itens.filter(ne=>ne!==D&&(wn[ne.id].sobe||S.pousa&&wn[ne.id].g==="mesas")).map(ne=>ne.o);if(!V.length||S.sobe)return 0;ue.set(new C(D.x,3.4,D.z),Te);let Y=ue.intersectObjects(V,!0).filter(ne=>!ne.object.isInstancedMesh)[0];return Y?Y.point.y:0}function Ze(D){D.o.position.set(D.x,Ne(D)+(D.y||0),D.z),D.o.rotation.y=D.r*Math.PI/180,D.o.scale.setScalar(D.s)}let T=()=>{x.itens.filter(D=>wn[D.id].sobe).forEach(Ze),_.updateMatrixWorld(!0),x.itens.filter(D=>!wn[D.id].pousa&&!wn[D.id].sobe).forEach(Ze),_.updateMatrixWorld(!0),x.itens.filter(D=>wn[D.id].pousa).forEach(Ze),_.updateMatrixWorld(!0),re(),_e(),oe()},U=D=>Zf(D,x.cores,x.gc),I=D=>{_.remove(D),D.traverse(S=>{S.geometry&&!Yf.has(S.geometry)&&S.geometry.dispose(),S.isInstancedMesh&&S.dispose()})};function G(D){D.o&&I(D.o),D.o=Xf(D.id,U(D),{txt:D.txt}),D.o.traverse(S=>S.userData.it=D),_.add(D.o)}function ge(D,S={},V){let Y=wn[D];if(!Y)return;let ne={id:D,x:0,z:Y.g==="fundo"?-1.4:.6,r:0,s:1,...Y.num?{txt:Y.txt}:{},...S};if(!V&&!ne.c){let ae={};_i[D].forEach(([,ye],Ie)=>{let le=ae[ye]=(ae[ye]??-1)+1;if(!["flor","balao","mesa","cadeira","madeira","metal"].includes(ye)||!x.itens.some(Pe=>_i[Pe.id].some((Ee,rt)=>Ee[1]===ye&&Array.isArray(Pe.c)&&Pe.c[rt])))return;let Ve=ve(ye);(ne.c||=[])[Ie]=Ve[le%Ve.length]})}return G(ne),x.itens.push(ne),V||(T(),ne.o.userData.t0=performance.now(),$.push(ne),B(ne)),ne}function _e(){if(!H){F.visible=!1;return}let D=wn[H.id].larg*H.s/2;F.scale.setScalar(Math.max(.3,D*1.05)),F.position.set(H.x,H.o.position.y+.025,H.z),F.visible=!0}let L=!1;function B(D){H=D,_e(),oe(),K("sel",D)}function z(D=H){D&&(I(D.o),x.itens=x.itens.filter(S=>S!==D),H===D&&B(null),T(),K("muda"))}let J=()=>{x.itens.forEach(D=>I(D.o)),x.itens=[],x.gc={},B(null)},j=(D,S)=>D==="tudo"||D===S,de=()=>R.filter(D=>x.itens.some(S=>_i[S.id].some(V=>V[1]===D)));function ve(D){let S=new Map;return x.itens.forEach(V=>{let Y=U(V);_i[V.id].forEach((ne,ae)=>{j(D,ne[1])&&S.set(Y[ae],(S.get(Y[ae])||0)+1)})}),[...S].sort((V,Y)=>Y[1]-V[1]).map(V=>V[0])}function W(D,S,V){if(!Array.isArray(D.c)){let Y=U(D);D.c=typeof D.c=="string"?_i[D.id].map((ne,ae)=>ne[1]===_i[D.id][0][1]?Y[ae]:null):[]}D.c[S]=V}function k(D,S,V){S=S.toUpperCase(),V=V.toUpperCase(),S!==V&&(x.itens.forEach(Y=>{let ne=U(Y),ae=_i[Y.id].map((ye,Ie)=>j(D,ye[1])&&ne[Ie]===S?Ie:-1).filter(ye=>ye>=0);ae.length&&(ae.forEach(ye=>W(Y,ye,V)),G(Y))}),T())}function Se(D,S,V){let Y=0;x.itens.filter(ne=>!V||ne===V).forEach(ne=>{let ae=_i[ne.id].map((Ie,le)=>j(D,Ie[1])?le:-1).filter(Ie=>Ie>=0);if(!ae.length)return;let ye=ae.length===1?Y++:0;ae.forEach((Ie,le)=>W(ne,Ie,S[(le+ye)%S.length].toUpperCase())),G(ne)}),T()}function O(D){x.gc={},x.itens.forEach(S=>delete S.c),x.pal=D,x.cores=ji[D].slice(1),x.itens.forEach(G),T()}function lt(D,S){let V=hu.find(Y=>Y.id===D)||hu[0];J(),x.pal=V.pal,x.cores=ji[V.pal].slice(1);{let[Y,ne]=V.amb.split(".");x.esp||ee(Y,+ne||0)}x.gc={...V.gc},V.l.forEach(([Y,ne,ae,ye=0,Ie=1,le,Ve,Pe])=>ge(Y,{x:ne,z:ae,r:ye,s:Ie,...Pe?{y:Pe}:{},...le?{txt:le}:{},...Ve?{c:Array.isArray(Ve)?[...Ve]:Ve}:{}},!0)),T(),S||x.itens.forEach((Y,ne)=>{Y.o.userData.t0=performance.now()+ne*55,Y.o.scale.setScalar(.001),$.push(Y)})}let ot=Object.keys(wn),ft=()=>`${x.amb}${x.hora||!x.luz?"."+x.hora+(x.luz?"":".0"):""},${x.pal}${R.some(D=>x.gc[D])?","+R.map(D=>(x.gc[D]||"").replace("#","")).join("."):""}|`+x.itens.map(D=>[D.id,Math.round(D.x*100),Math.round(D.z*100),Math.round(D.r),Math.round(D.s*100),(D.txt||"").replace(/ /g,"_"),[].concat(D.c||[]).length||D.y?Array.from([].concat(D.c),S=>(S||"").replace("#","")).join("-").replace(/-+$/,""):"",D.y?Math.round(D.y*100):""].join(",").replace(/,+$/,"")).join(";");function Ae(D){try{let[S,V]=D.split("|"),[Y,ne,ae]=S.split(","),[ye,Ie,le]=Y.split(".");return!du[ye]&&ye!=="foto"?!1:(J(),x.luz=le!=="0",cu(x.luz),x.pal=Math.max(0,Math.min(ji.length-1,+ne||0)),x.cores=ji[x.pal].slice(1),ee(ye,Math.min(2,Math.max(0,+Ie||0))),(ae||"").split(".").forEach((Ve,Pe)=>{R[Pe]&&/^[0-9a-f]{6}$/i.test(Ve)&&(x.gc[R[Pe]]="#"+Ve)}),V.split(";").slice(0,60).forEach(Ve=>{let[Pe,Ee,rt,Dt,hn,Ms,Bn,Hs]=Ve.split(","),Ki=(Ms||"").replace(/_/g," "),Jt=(Et,qn,xi)=>Math.min(xi,Math.max(qn,+Et||0));ot.includes(Pe)&&ge(Pe,{x:Jt(Ee,-450,450)/100,z:Jt(rt,-220,320)/100,r:Jt(Dt,-720,720),s:Jt(hn||100,40,180)/100,...Hs?{y:Jt(Hs,0,260)/100}:{},.../^[\p{L}\d &+!.♥]{1,16}$/u.test(Ki)&&Ki.trim()?{txt:Ki}:{},.../^[0-9a-f]{6}$/i.test(Bn||"")?{c:"#"+Bn}:/^[0-9a-f-]{6,60}$/i.test(Bn||"")?{c:Bn.split("-").map(Et=>/^[0-9a-f]{6}$/i.test(Et)?"#"+Et:null)}:{}},!0)}),T(),x.itens.length>0)}catch{return!1}}let tt=new ic(r,i);tt.target.set(0,1.1,-.5),tt.enablePan=!1,tt.minDistance=3.2,tt.maxDistance=11,tt.minPolarAngle=.75,tt.maxPolarAngle=1.53,tt.minAzimuthAngle=-1.05,tt.maxAzimuthAngle=1.05,tt.enableDamping=!0,tt.dampingFactor=.09,tt.rotateSpeed=.6,tt.enabled=!e,tt.addEventListener("change",oe);function Ge(){let D=x.esp&&!e,S=i.parentElement;if(!e)if(D){let ae=parseFloat(getComputedStyle(S).getPropertyValue("--tb"))||0,ye=S.clientWidth,Ie=S.clientHeight-ae,le=Math.min(ye/x.esp.w,Ie/x.esp.h),Ve=Math.round(x.esp.w*le),Pe=Math.round(x.esp.h*le);Object.assign(i.style,{width:Ve+"px",height:Pe+"px",left:(ye-Ve)/2+"px",top:(Ie-Pe)/2+"px",right:"auto",bottom:"auto"})}else["width","height","left","top","right","bottom"].forEach(ae=>i.style[ae]="");let V=e?i.parentElement:i,Y=V.clientWidth,ne=V.clientHeight;if(!(!Y||!ne)){if(x.esp){n.setSize(Y,ne,!1),oe();return}n.setSize(Y,ne,!1),r.aspect=Y/ne,r.fov=ei.clamp(2*Math.atan(Math.tan(ei.degToRad(16))*Math.max(1,1.25/r.aspect))*180/Math.PI,30,60),r.updateProjectionMatrix(),oe()}}let nt=new he,w=new Qn(new C(0,1,0),0),M=new C,Z=null,Qe=D=>{let S=i.getBoundingClientRect();nt.set((D.clientX-S.left)/S.width*2-1,-(D.clientY-S.top)/S.height*2+1),ue.setFromCamera(nt,r)};if(!e){i.addEventListener("pointerdown",S=>{if(!S.isPrimary){Z=null,tt.enabled=!0;return}Qe(S);let V=ue.intersectObjects(_.children,!0)[0],Y=V?.object.userData.it;Z=null,Y?(w.constant=-V.point.y,Z={it:Y,dx:Y.x-V.point.x,dz:Y.z-V.point.z,x:S.clientX,y:S.clientY,foi:!1},tt.enabled=L):Z={it:null,x:S.clientX,y:S.clientY}},{capture:!0}),i.addEventListener("pointermove",S=>{if(!L){if(!Z?.it){S.pointerType==="mouse"&&(Qe(S),i.style.cursor=ue.intersectObjects(_.children,!0)[0]?"grab":"");return}!Z.foi&&Math.hypot(S.clientX-Z.x,S.clientY-Z.y)<7||(Z.foi||(Z.foi=!0,K("antes"),H!==Z.it&&B(Z.it),K("pega"),i.setPointerCapture?.(S.pointerId)),Qe(S),ue.ray.intersectPlane(w,M)&&(Z.it.x=ei.clamp(M.x+Z.dx,-4.4,4.4),Z.it.z=ei.clamp(M.z+Z.dz,-2.1,3),T()))}});let D=S=>{if(!Z)return;let V=Z;Z=null,tt.enabled=!0,V.it&&!V.foi&&(!L||Math.hypot(S.clientX-V.x,S.clientY-V.y)<8)?B(H===V.it?null:V.it):V.foi?K("solta"):!V.it&&Math.hypot(S.clientX-V.x,S.clientY-V.y)<6&&B(null)};addEventListener("pointerup",D),addEventListener("pointercancel",()=>{Z=null,tt.enabled=!0})}let Me=D=>D>=1?1:1-Math.exp(-6.5*D)*Math.cos(9*D),we=!0,Ce;function me(D){if(Ce=requestAnimationFrame(me),!(!we||P)){if(x.esp||tt.update(),$.length){let S=performance.now();$=$.filter(V=>{let Y=(S-V.o.userData.t0)/750;return V.o.scale.setScalar(Math.max(.001,V.s*(Y<0?0:Me(Y)))),Y<1}),N=!0,$.length||T()}N&&(N=!1,n.render(s,r))}}e||(new ResizeObserver(Ge).observe(i.parentElement),new ResizeObserver(()=>{x.esp||Ge()}).observe(i),new IntersectionObserver(([D])=>{we=D.isIntersecting}).observe(i),i.addEventListener("webglcontextlost",D=>{D.preventDefault(),K("perdeu")}),Ge(),me());function xe(D=1600,S=1200,V="image/jpeg"){[D,S]=Ke(D,S),x.esp||tt.update();let Y=F.visible,ne=n.getPixelRatio(),ae=r.aspect,ye=r.fov;F.visible=!1,n.setPixelRatio(1),n.setSize(D,S,!1),r.aspect=D/S,!e&&!x.esp&&(r.fov=32),r.updateProjectionMatrix(),n.render(s,r);let Ie=x.esp?De(0,D,S):i.toDataURL(V,.9);return n.setPixelRatio(ne),r.aspect=ae,r.fov=ye,F.visible=Y,Ge(),n.render(s,r),Ie}async function Re(D=1600,S=1200,{n:V=56,limite:Y=14e3,conta:ne=()=>{}}={}){if(P)return null;P=!0,[D,S]=Ke(D,S),x.esp||tt.update();let ae={a:F.visible,pr:n.getPixelRatio(),as:r.aspect,fv:r.fov,hi:o.intensity,ei:s.environmentIntensity,sp:l.position.clone(),rd:l.shadow.radius,tm:n.toneMapping},ye=new Mn(D,S,{type:Ln}),Ie=new Mn(D,S,{type:Ln,depthBuffer:!1}),le=new Ta(o.color,ae.hi*1.9),Ve=new Bs(-1,1,1,-1,0,1),Pe=new Gt(2,2);le.castShadow=!0,le.shadow.mapSize.set(1024,1024),Object.assign(le.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:24}),le.shadow.bias=-6e-4,le.shadow.normalBias=.04,le.target.position.set(0,.8,-.4),s.add(le,le.target);let Ee=new Wn({uniforms:{t:{value:ye.texture}},vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D t; varying vec2 v; void main() { gl_FragColor = min(texture2D(t, v), vec4(12.)); }",blending:cl,blendEquation:Vi,blendSrc:Ra,blendDst:Ra,depthTest:!1,depthWrite:!1,toneMapped:!1}),rt=new Wn({uniforms:{t:{value:Ie.texture},k:{value:1}},vertexShader:Ee.vertexShader,fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 v; void main() { vec4 q = texture2D(t, v) * k; float al = clamp(q.a, 0., 1.); vec3 c = q.rgb / max(al, .001); float d = distance(v, vec2(.5)); c = pow(c, vec3(1.07)) * 1.04; if (al > .999) c *= 1. - .22 * smoothstep(.45, .85, d); gl_FragColor = vec4(c, 1.); 
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor = vec4(gl_FragColor.rgb * al, al); }`,depthTest:!1,depthWrite:!1,blending:zi}),Dt=new as,hn=new dt(Pe,Ee);hn.frustumCulled=!1,Dt.add(hn);let Ms=null,Bn=0,Hs=performance.now(),Ki=n.autoClear;try{_.traverse(Et=>{Et.userData.halo&&(Et.material.opacity=Math.min(1,Et.userData.halo*(x.esp?.4:.8)))}),F.visible=!1,n.setPixelRatio(1),n.setSize(D,S,!1),r.aspect=D/S,!e&&!x.esp&&(r.fov=32),r.updateProjectionMatrix(),o.intensity=ae.hi*.12,s.environmentIntensity=ae.ei*.45,l.shadow.radius=1.5,n.setRenderTarget(Ie),n.setClearColor(0,0),n.clear();let Jt=(Et,qn)=>{let xi=1,Ss=0;for(;Et>0;)xi/=qn,Ss+=xi*(Et%qn),Et=Math.floor(Et/qn);return Ss};for(let Et=0;Et<V;Et++){let qn=Jt(Et+1,2),xi=Jt(Et+1,3),Ss=Jt(Et+1,5),Ws=Jt(Et+1,7),Xs=.08+qn*.92,Vr=Math.sqrt(1-Xs*Xs),$i=xi*6.283,kr=Math.sqrt(Ss)*.62,qs=Ws*6.283;if(le.position.set(Math.cos($i)*Vr*10,.8+Xs*10,-.4+Math.abs(Math.sin($i))*Vr*10),l.position.copy(ae.sp).add(te.set(Math.cos(qs)*kr,Math.sin(qs)*kr,-Math.cos(qs)*kr*.6)),r.setViewOffset(D,S,xi-.5,qn-.5,D,S),n.toneMapping=$n,n.setRenderTarget(ye),n.autoClear=!0,n.render(s,r),n.autoClear=!1,n.setRenderTarget(Ie),n.render(Dt,Ve),Bn++,(Et%2||e)&&(ne(Bn/V),await new Promise(Gr=>e?setTimeout(Gr):requestAnimationFrame(Gr))),performance.now()-Hs>Y&&Bn>=14)break}n.setRenderTarget(null),n.autoClear=!0,n.toneMapping=ae.tm,hn.material=rt,rt.uniforms.k.value=1/Bn,n.render(Dt,Ve),Ms=x.esp?De(0,D,S):i.toDataURL("image/jpeg",.92),ne(1)}catch(Jt){console.warn(Jt)}finally{_.traverse(Jt=>{Jt.userData.halo&&(Jt.material.opacity=Jt.userData.halo*.5)}),n.setRenderTarget(null),n.autoClear=Ki,n.toneMapping=ae.tm,r.clearViewOffset(),s.remove(le,le.target),le.dispose(),ye.dispose(),Ie.dispose(),Ee.dispose(),rt.dispose(),Pe.dispose(),o.intensity=ae.hi,s.environmentIntensity=ae.ei,l.position.copy(ae.sp),l.shadow.radius=ae.rd,F.visible=ae.a,n.setPixelRatio(ae.pr),r.aspect=ae.as,r.fov=ae.fv,r.updateProjectionMatrix(),P=!1,Ge(),oe()}return Ms}return ee("sala"),{luz:X,espaco:be,camera:pe,st:x,temParte:de,coresDaParte:ve,troca:k,combina:Se,pinta:W,coresDe:U,capricha:Re,R:n,C:s,cam:r,ctl:tt,add:ge,tira:z,escolhe:B,paleta:O,pronta:lt,ambiente:ee,le:ft,abre:Ae,foto:xe,limpa:J,todos:T,malha:G,pede:oe,tam:Ge,get sel(){return H},on:D=>K=D,set soVer(D){L=!!D},get soVer(){return L},grupo:_,desenha:()=>n.render(s,r)}}var zr;function m_(i,e=1400,t=1050){if(!zr){let s=document.createElement("canvas");document.createElement("div").append(s),zr=ip(s,{fixo:!0,dpr:1})}if(!zr.abre(i))return null;let n=new Set(zr.st.itens.map(s=>s.id));return zr.cam.position.set(.7,1.7,n.has("convidados")||n.has("cadeiras")?7.6:6.7),zr.foto(e,t)}var g_=i=>{let[e,t]=i.split("|"),n={};return(t||"").split(";").forEach(s=>{let r=s.split(",")[0];wn[r]&&(n[r]=(n[r]||0)+1)}),{cores:ji[+e.split(",")[1]]?.slice(1)||[],nomeCores:ji[+e.split(",")[1]]?.[0]||"",pecas:Object.entries(n).map(([s,r])=>[s,wn[s].n,r])}};export{m_ as foto,g_ as lista};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
