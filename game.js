(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var rf=0,$c=1,af=2;var fa=1,of=2,Ks=3,Fi=0,tn=1,Ge=2,ls=0,Qs=1,Kc=2,Qc=3,jc=4,lf=5;var cs=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,th=204,eh=205,_f=206,xf=207,yf=208,vf=209,Mf=210,Sf=211,bf=212,Ef=213,Tf=214,xo=0,yo=1,vo=2,Vs=3,Mo=4,So=5,bo=6,Eo=7,da=0,wf=1,Af=2,jn=0,nh=1,ih=2,sh=3,rh=4,ah=5,oh=6,lh=7;var ch=300,hs=301,js=302,nl=303,il=304,Ws=1e3,Jn=1001,To=1002,$e=1003,Rf=1004;var pa=1005;var pn=1006,sl=1007;var xi=1008;var yn=1009,hh=1010,uh=1011,tr=1012,rl=1013,Vn=1014,In=1015,Wn=1016,al=1017,ol=1018,us=1020,fh=35902,dh=35899,ph=1021,mh=1022,Xn=1023,pi=1026,yi=1027,ll=1028,cl=1029,Oi=1030,hl=1031;var ul=1033,ma=33776,ga=33777,_a=33778,xa=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,ya=37490,Ml=37491,Sl=37808,bl=37809,El=37810,Tl=37811,wl=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,va=36285,Hl=36286;var Ir=2300,wo=2301,go=2302,Gc=2303,Vc=2400,Wc=2401,Xc=2402;var Cf=3200;var Ma=0,Pf=1,vi="",Je="srgb",Lr="srgb-linear",Dr="linear",me="srgb";var _o=7680;var If=519,Lf=512,Df=513,Nf=514,gh=515,Uf=516,Ff=517,_h=518,xh=519,yh=35044;var vh="300 es",An=2e3,Xs=2001;function Np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Nr("canvas");return i.style.display="block",i}var Tu={},qs=null;function Ur(...i){let t="THREE."+i.shift();qs?qs("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Bf(i);let t="THREE."+i.shift();if(qs)qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Bf(i);let t="THREE."+i.shift();if(qs)qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rr(...i){let t=i.join(" ");t in Tu||(Tu[t]=!0,zt(...i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kf={[xo]:xo,[vo]:bo,[Mo]:Mo,[Vs]:So,[yo]:yo,[bo]:vo,[Eo]:Eo,[So]:Vs},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,Ao=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Fp(i,t){return(i%t+t)%t}function _c(i,t,e){return(1-e)*i+e*t}function Hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,t){if(t.constructor===Float32Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vf(i,t){if(t.constructor===Float32Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wh=class wh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;var St=wh,Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);p=Math.sin(p*_)/w,o=Math.sin(o*_)/w,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+v*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var F=Ah,xc=new F,wu=new Qe,Rh=class Rh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],w=s[4],y=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*m+o*w+l*E,r[6]=a*p+o*y+l*x,r[1]=c*v+h*_+u*R,r[4]=c*m+h*w+u*E,r[7]=c*p+h*y+u*x,r[2]=f*v+d*_+g*R,r[5]=f*m+d*w+g*E,r[8]=f*p+d*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var Vt=Rh,yc=new Vt,Au=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var re=Op();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Nr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var zp=0,Mc=new F,je=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=pn,a=xi,o=Xn,l=yn,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=fs(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=ch;je.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(d+1)/2,R=(p+1)/2,E=(h+f)/4,x=(u+v)/4,M=(g+m)/4;return w>y&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=x/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var Re=Ch,Co=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Hp)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ti.crossVectors(n,vn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ti.crossVectors(n,vn)),Ti.normalize(),Va.crossVectors(vn,Ti),s[0]=Ti.x,s[4]=Va.x,s[8]=vn.x,s[1]=Ti.y,s[5]=Va.y,s[9]=vn.y,s[2]=Ti.z,s[6]=Va.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],w=n[7],y=n[11],R=n[15],E=s[0],x=s[4],M=s[8],C=s[12],A=s[1],D=s[5],L=s[9],N=s[13],P=s[2],z=s[6],W=s[10],k=s[14],j=s[3],X=s[7],tt=s[11],st=s[15];return r[0]=a*E+o*A+l*P+c*j,r[4]=a*x+o*D+l*z+c*X,r[8]=a*M+o*L+l*W+c*tt,r[12]=a*C+o*N+l*k+c*st,r[1]=h*E+u*A+f*P+d*j,r[5]=h*x+u*D+f*z+d*X,r[9]=h*M+u*L+f*W+d*tt,r[13]=h*C+u*N+f*k+d*st,r[2]=g*E+v*A+m*P+p*j,r[6]=g*x+v*D+m*z+p*X,r[10]=g*M+v*L+m*W+p*tt,r[14]=g*C+v*N+m*k+p*st,r[3]=_*E+w*A+y*P+R*j,r[7]=_*x+w*D+y*z+R*X,r[11]=_*M+w*L+y*W+R*tt,r[15]=_*C+w*N+y*k+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15],_=l*d-c*f,w=o*d-c*u,y=o*f-l*u,R=a*d-c*h,E=a*f-l*h,x=a*u-o*h;return e*(v*_-m*w+p*y)-n*(g*_-m*R+p*E)+s*(g*w-v*R+p*x)-r*(g*y-v*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=e*o-n*a,w=e*l-s*a,y=e*c-r*a,R=n*l-s*o,E=n*c-r*o,x=s*c-r*l,M=h*v-u*g,C=h*m-f*g,A=h*p-d*g,D=u*m-f*v,L=u*p-d*v,N=f*p-d*m,P=_*N-w*L+y*D+R*A-E*C+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return t[0]=(o*N-l*L+c*D)*z,t[1]=(s*L-n*N-r*D)*z,t[2]=(v*x-m*E+p*R)*z,t[3]=(f*E-u*x-d*R)*z,t[4]=(l*A-a*N-c*C)*z,t[5]=(e*N-s*A+r*C)*z,t[6]=(m*y-g*x-p*w)*z,t[7]=(h*x-f*y+d*w)*z,t[8]=(a*L-o*A+c*M)*z,t[9]=(n*A-e*L-r*M)*z,t[10]=(g*E-v*y+p*_)*z,t[11]=(u*y-h*E-d*_)*z,t[12]=(o*C-a*D-l*M)*z,t[13]=(e*D-n*C+s*M)*z,t[14]=(v*w-g*R-m*_)*z,t[15]=(h*R-u*w+f*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,w=l*h,y=l*u,R=n.x,E=n.y,x=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+y)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+w)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,u=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Xs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===An)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Xs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var ge=el,Ts=new F,Fn=new ge,kp=new F(0,0,0),Hp=new F(1,1,1),Ti=new F,Va=new F,vn=new F,Cu=new ge,Pu=new Qe,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Iu=new F,ws=new Qe,oi=new ge,Wa=new F,yr=new F,Vp=new F,Wp=new Qe,Lu=new F(1,0,0),Du=new F(0,1,0),Nu=new F(0,0,1),Uu={type:"added"},Xp={type:"removed"},As={type:"childadded",child:null},Sc={type:"childremoved",child:null},He=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Rn,n=new Qe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Vt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Iu.copy(t).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(yr,Wa,this.up):oi.lookAt(Wa,yr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(oi),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),As.child=t,this.dispatchEvent(As),As.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new F(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Fp(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return re.workingToColorSpace(ln.copy(this),t),Math.round(ee(ln.r*255,0,255))*65536+Math.round(ee(ln.g*255,0,255))*256+Math.round(ee(ln.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Je){re.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Xa);let n=_c(wi.h,Xa.h,e),s=_c(wi.s,Xa.s,e),r=_c(wi.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Pt;Pt.NAMES=Wf;var Br=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new F,li=new F,Ec=new F,ci=new F,Rs=new F,Cs=new F,Fu=new F,Tc=new F,wc=new F,Ac=new F,Rc=new Re,Cc=new Re,Pc=new Re,fi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),li.subVectors(n,e),Ec.subVectors(t,e);let a=On.dot(On),o=On.dot(li),l=On.dot(Ec),c=li.dot(li),h=li.dot(Ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),li.subVectors(t,e),On.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),Tc.subVectors(t,n);let l=Rs.dot(Tc),c=Cs.dot(Tc);if(l<=0&&c<=0)return e.copy(n);wc.subVectors(t,s);let h=Rs.dot(wc),u=Cs.dot(wc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);Ac.subVectors(t,r);let d=Rs.dot(Ac),g=Cs.dot(Ac);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Cs,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Fu.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Fu,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),Ya.subVectors(this.max,vr),Ps.subVectors(t.a,vr),Is.subVectors(t.b,vr),Ls.subVectors(t.c,vr),Ai.subVectors(Is,Ps),Ri.subVectors(Ls,Is),es.subVectors(Ps,Ls);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-es.z,es.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,es.z,0,-es.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-es.y,es.x,0];return!Ic(e,Ps,Is,Ls,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Ps,Is,Ls,Ya))?!1:(Za.crossVectors(Ai,Ri),e=[Za.x,Za.y,Za.z],Ic(e,Ps,Is,Ls,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new F,new F,new F,new F,new F,new F,new F,new F],Bn=new F,qa=new Kn,Ps=new F,Is=new F,Ls=new F,Ai=new F,Ri=new F,es=new F,vr=new F,Ya=new F,Za=new F,ns=new F;function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new F,Ja=new St,Yp=0,Ne=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.array)}};var kr=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zp=new Kn,Mr=new F,Lc=new F,mi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Lc)),this.expandByPoint(Mr.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jp=0,wn=new ge,Dc=new He,Ds=new F,Mn=new Kn,Sr=new Kn,Ze=new F,we=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?Hr:kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Mn.min,Sr.min),Mn.expandByPoint(Ze),Ze.addVectors(Mn.max,Sr.max),Mn.expandByPoint(Ze)):(Mn.expandByPoint(Sr.min),Mn.expandByPoint(Sr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ze.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Ze.add(Ds)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,f=new F,d=new St,g=new St,v=new St,m=new F,p=new F;function _(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(L),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),o[C].add(m),o[A].add(m),o[D].add(m),l[C].add(p),l[A].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,A=w.length;C<A;++C){let D=w[C],L=D.start,N=D.count;for(let P=L,z=L+N;P<z;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new F,R=new F,E=new F,x=new F;function M(C){E.fromBufferAttribute(s,C),x.copy(E);let A=o[C];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),R.crossVectors(x,A);let L=R.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ne(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new F,Gr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vf(t,this.data.array)}},Nc=new F,$p=new F,Kp=new Vt,Sn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nc.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,zn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Qs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Js=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,br=new F,Us=new F,Fs=new F,Os=new St,Er=new St,Xf=new ge,$a=new F,Tr=new F,Ka=new F,Bu=new St,Uc=new St,zu=new St,Vr=class extends He{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Io(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Gr(n,3,0,!1)),Ns.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new St(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qa($a.set(-.5,-.5,0),Fs,a,Us,s,r),Qa(Tr.set(.5,-.5,0),Fs,a,Us,s,r),Qa(Ka.set(.5,.5,0),Fs,a,Us,s,r),Bu.set(0,0),Uc.set(1,0),zu.set(1,1);let o=t.ray.intersectTriangle($a,Tr,Ka,!1,br);if(o===null&&(Qa(Tr.set(-.5,.5,0),Fs,a,Us,s,r),Uc.set(0,1),o=t.ray.intersectTriangle($a,Ka,Tr,!1,br),o===null))return;let l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:fi.getInterpolation(br,$a,Tr,Ka,Bu,Uc,zu,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Qa(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*Os.x-s*Os.y,Er.y=s*Os.x+r*Os.y):Er.copy(Os),i.copy(t),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(Xf)}var ui=new F,Fc=new F,ja=new F,to=new F,Wr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),to.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=to.dot(this.direction),l=-to.dot(ja),c=to.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(ja,f),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,p=n.x-a.x,_=n.y-a.y,w=n.z-a.z,y=Math.abs(l),R=Math.abs(c),E=Math.abs(h),x,M,C,A,D,L,N,P,z,W,k,j;if(y>=R&&y>=E?(C=l,L=u,z=g,j=p,l>=0?(x=c,M=h,A=f,D=d,N=v,P=m,W=_,k=w):(x=h,M=c,A=d,D=f,N=m,P=v,W=w,k=_)):R>=E?(C=c,L=f,z=v,j=_,c>=0?(x=h,M=l,A=d,D=u,N=m,P=g,W=w,k=p):(x=l,M=h,A=u,D=d,N=g,P=m,W=p,k=w)):(C=h,L=d,z=m,j=w,h>=0?(x=l,M=c,A=u,D=f,N=g,P=v,W=p,k=_):(x=c,M=l,A=f,D=u,N=v,P=g,W=_,k=p)),C===0)return null;let X=x/C,tt=M/C,st=1/C,bt=A-X*L,kt=D-tt*L,$=N-X*z,_t=P-tt*z,Et=W-X*j,Dt=k-tt*j,Y=Et*_t-Dt*$,nt=bt*Dt-kt*Et,Nt=$*kt-_t*bt;if(s){if(Y<0||nt<0||Nt<0)return null}else if((Y<0||nt<0||Nt<0)&&(Y>0||nt>0||Nt>0))return null;let Mt=Y+nt+Nt;if(Mt===0)return null;let Tt=st*(Y*L+nt*z+Nt*j);return(Mt>0?Tt<0:Tt>0)?null:this.at(Tt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ku=new ge,is=new Wr,eo=new mi,Hu=new F,no=new F,io=new F,so=new F,Oc=new F,ro=new F,Gu=new F,ao=new F,Me=class extends He{constructor(t=new we,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oc.fromBufferAttribute(u,t),a?ro.addScaledVector(Oc,h):ro.addScaledVector(Oc.sub(e),h))}e.add(ro)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(eo.containsPoint(is.origin)===!1&&(is.intersectSphere(eo,Hu)===null||is.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),is.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,R=w;y<R;y+=3){let E=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=oo(this,p,t,n,c,h,u,E,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=oo(this,a,t,n,c,h,u,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,R=w;y<R;y+=3){let E=y,x=y+1,M=y+2;s=oo(this,p,t,n,c,h,u,E,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,w=m+1,y=m+2;s=oo(this,a,t,n,c,h,u,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jp(i,t,e,n,s,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);let h=jp(i,t,e,n,no,io,so,Gu);if(h){let u=new F;fi.getBarycoord(Gu,no,io,so,u),s&&(h.uv=fi.getInterpolatedAttribute(s,o,l,c,u,new St)),r&&(h.uv1=fi.getInterpolatedAttribute(r,o,l,c,u,new St)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};fi.getNormal(no,io,so,f.normal),h.face=f,h.barycoord=u}return h}var Xr=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new ge,Vu=new ge,lo=[],Wu=new Kn,tm=new ge,wr=new Me,Ar=new mi,Yr=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Wu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Ar.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Vu.multiplyMatrices(n,Bs),wr.matrixWorld=Vu,wr.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,ll,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ss=new mi,em=new St(.5,.5),co=new F,Pi=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],w=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,p-g,R-_).normalize(),s[1].setComponents(c+a,d+h,p+g,R+_).normalize(),s[2].setComponents(c+o,d+u,p+v,R+w).normalize(),s[3].setComponents(c-o,d-u,p-v,R-w).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,R-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,R-y).normalize(),e===An)s[5].setComponents(c+l,d+f,p+m,R+y).normalize();else if(e===Xs)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=em.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xu=new ge,Lo=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(Xu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ii=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qu=new ge,qc=new Wr,ho=new mi,uo=new F,rs=class extends He{constructor(t=new we,e=new Ii){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;qu.copy(s).invert(),qc.copy(t.ray).applyMatrix4(qu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);uo.fromBufferAttribute(u,m),Yu(uo,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)uo.fromBufferAttribute(u,g),Yu(uo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yu(i,t,e,n,s,r,a){let o=qc.distanceSqToPoint(i);if(o<e){let l=new F;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends je{constructor(t=[],e=hs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hn=class extends je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends je{constructor(t,e,n=Vn,s,r,a,o=$e,l=$e,c,h=pi,u=1){if(h!==pi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends gi{constructor(t,e=Vn,n=hs,s,r,a=$e,o=$e,l,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(v,m,p,_,w,y,R,E,x,M,C){let A=y/x,D=R/M,L=y/2,N=R/2,P=E/2,z=x+1,W=M+1,k=0,j=0,X=new F;for(let tt=0;tt<W;tt++){let st=tt*D-N;for(let bt=0;bt<z;bt++){let kt=bt*A-L;X[v]=kt*_,X[m]=st*w,X[p]=P,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(bt/x),u.push(1-tt/M),k+=1}}for(let tt=0;tt<M;tt++)for(let st=0;st<x;st++){let bt=f+st+z*tt,kt=f+st+z*(tt+1),$=f+(st+1)+z*(tt+1),_t=f+(st+1)+z*tt;l.push(bt,kt,_t),l.push(kt,$,_t),j+=6}o.addGroup(d,j,C),d+=j,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},as=class i extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,v=s+1,m=new F,p=new F;for(let _=0;_<=g;_++){let w=0,y=0,R=0,E=0;if(_<=n){let C=_/n,A=C*Math.PI/2;y=-h-t*Math.cos(A),R=t*Math.sin(A),E=-t*Math.cos(A),w=C*u}else if(_<=n+r){let C=(_-n)/r;y=-h+C*e,R=t,E=0,w=u+C*f}else{let C=(_-n-r)/n,A=C*Math.PI/2;y=h+t*Math.sin(A),R=t*Math.cos(A),E=t*Math.sin(A),w=u+f+C*u}let x=Math.max(0,Math.min(1,w/d)),M=0;_===0?M=.5/s:_===g&&(M=-.5/s);for(let C=0;C<=s;C++){let A=C/s,D=A*Math.PI*2,L=Math.sin(D),N=Math.cos(D);p.x=-R*N,p.y=y,p.z=R*L,o.push(p.x,p.y,p.z),m.set(-R*N,E,R*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,x)}if(_>0){let C=(_-1)*v;for(let A=0;A<s;A++){let D=C+A,L=C+A+1,N=_*v+A,P=_*v+A+1;a.push(D,L,N),a.push(L,P,N)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Kr=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function _(){let y=new F,R=new F,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let C=[],A=M/r,D=A*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,P=N*l+o,z=Math.sin(P),W=Math.cos(P);R.x=D*z,R.y=-A*n+m,R.z=D*W,u.push(R.x,R.y,R.z),y.set(z,x,W).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-A),C.push(g++)}v.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=v[C][M],D=v[C+1][M],L=v[C+1][M+1],N=v[C][M+1];(t>0||C!==0)&&(h.push(A,D,N),E+=3),(e>0||C!==r-1)&&(h.push(D,L,N),E+=3)}c.addGroup(p,E,0),p+=E}function w(y){let R=g,E=new St,x=new F,M=0,C=y===!0?t:e,A=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),g++;let D=g;for(let L=0;L<=s;L++){let P=L/s*l+o,z=Math.cos(P),W=Math.sin(P);x.x=C*W,x.y=m*A,x.z=C*z,u.push(x.x,x.y,x.z),f.push(0,A,0),E.x=z*.5+.5,E.y=W*.5*A+.5,d.push(E.x,E.y),g++}for(let L=0;L<s;L++){let N=R+L,P=D+L;y===!0?h.push(P,P+1,N):h.push(P+1,P,N),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},os=class i extends xn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new F,y=new F,R=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],y),d(e[E+2],R),l(w,y,R,_)}function l(_,w,y,R){let E=R+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let C=_.clone().lerp(y,M/E),A=w.clone().lerp(y,M/E),D=E-M;for(let L=0;L<=D;L++)L===0&&M===E?x[M][L]=C:x[M][L]=C.clone().lerp(A,L/D)}for(let M=0;M<E;M++)for(let C=0;C<2*(E-M)-1;C++){let A=Math.floor(C/2);C%2===0?(f(x[M][A+1]),f(x[M+1][A]),f(x[M][A])):(f(x[M][A+1]),f(x[M+1][A+1]),f(x[M+1][A]))}}function c(_){let w=new F;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(_),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let _=new F;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let y=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(y,1-R)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let w=a[_+0],y=a[_+2],R=a[_+4],E=Math.max(w,y,R),x=Math.min(w,y,R);E>.9&&x<.1&&(w<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,w){let y=_*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){let _=new F,w=new F,y=new F,R=new F,E=new St,x=new St,M=new St;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),E.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),R.copy(_).add(w).add(y).divideScalar(3);let D=m(R);v(E,A+0,_,D),v(x,A+2,w,D),v(M,A+4,y,D)}}function v(_,w,y,R){R<0&&_.x===1&&(a[w]=_.x-1),y.x===0&&y.z===0&&(a[w]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},jr=class i extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ge;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends ta{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zu=new F,Ju=new F,Bc=new Mh,zc=new Mh,kc=new Mh,Li=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ju.subVectors(s[0],s[1]).add(s[0]),c=Ju);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Bc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),zc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),kc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bc.calc(l),zc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function nm(i,t){let e=1-i;return e*e*t}function im(i,t){return 2*(1-i)*i*t}function sm(i,t){return i*i*t}function Cr(i,t,e,n){return nm(i,t)+im(i,e)+sm(i,n)}function rm(i,t){let e=1-i;return e*e*e*t}function am(i,t){let e=1-i;return 3*e*e*i*t}function om(i,t){return 3*(1-i)*i*i*t}function lm(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return rm(i,t)+am(i,e)+om(i,n)+lm(i,s)}var No=class extends Cn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends Cn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y),Pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Cn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Cn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Cn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Cn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y),Cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($u(o,l.x,c.x,h.x,u.x),$u(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},cm=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:Li,CubicBezierCurve:No,CubicBezierCurve3:Uo,EllipseCurve:ta,LineCurve:Fo,LineCurve3:Oo,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:ea,SplineCurve:zo});var na=class i extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _i=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let w=0;w<c;w++){let y=w*u-r;g.push(y,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let w=_+c*p,y=_+c*(p+1),R=_+1+c*(p+1),E=_+1+c*p;d.push(w,y,E),d.push(y,R,E)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gn=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,y=a+w*o,R=t*Math.cos(y),E=Math.sqrt(t*t-R*R),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let C=M/e,A=s+C*r;u.x=-E*Math.cos(A),u.y=R,u.z=E*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+x,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=h[p][_+1],y=h[p][_],R=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&d.push(w,y,E),(p!==n-1||l<Math.PI)&&d.push(y,R,E)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ia=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,d=new F,g=new F;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let _=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(p,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var sa=class i extends we{constructor(t=new ea(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new St,h=new F,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),_(),p()}function m(w){h=t.getPointAt(w/e,h);let y=a.normals[w],R=a.binormals[w];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+M*R.x,l.y=C*y.y+M*R.y,l.z=C*y.z+M*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){let R=(s+1)*(w-1)+(y-1),E=(s+1)*w+(y-1),x=(s+1)*w+y,M=(s+1)*(w-1)+y;g.push(R,E,M),g.push(E,x,M)}}function _(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ku(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var qf={clone:ds,merge:cn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ra=class extends zn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qn=class extends zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ho=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Go=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-n;break;case Xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*n-e;break;case Xc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+_*a[c+R]+w*a[l+R]+y*a[u+R];return r}},Wo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Xo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=d*f+g*2,_=u[p],w=u[p+1],y=t*f+g*2,R=h[y],E=h[y+1],x=pm(n,e,_,R,s);r[g]=Yf(x,v,w,E,m)}return r}};function Yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Yf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=dm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fo(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fo(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fo(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=wo;var Ni=class extends En{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ir;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},aa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends En{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ir;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="vector";var Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Ko,Qo=class{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hc=new ge,tf=new F,ef=new F,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},po=new F,mo=new Qe,Zn=new F,ca=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(po,mo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new F,nf=new St,sf=new St,dn=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ha=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends jo{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=-90,Hs=1,$s=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ks,Hs,t,e);s.layers=this.layers,this.add(s);let r=new dn(ks,Hs,t,e);r.layers=this.layers,this.add(r);let a=new dn(ks,Hs,t,e);a.layers=this.layers,this.add(a);let o=new dn(ks,Hs,t,e);o.layers=this.layers,this.add(o);let l=new dn(ks,Hs,t,e);l.layers=this.layers,this.add(l);let c=new dn(ks,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",mm=new RegExp("["+bh+"]","g"),Eh="[^"+bh+"]",gm="[^"+bh.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",Eh),xm=/(WCOD+)?/.source.replace("WCOD",gm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Mm=new RegExp("^"+_m+xm+ym+vm+"$"),Sm=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(t){let e=Mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Zc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var Ph=class Ph{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ph.prototype.isMatrix2=!0;var Jc=Ph;function Th(i,t,e,n){let s=bm(n);switch(e){case ph:return i*t;case ll:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case _l:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case ya:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case yn:case hh:return{byteLength:1,components:1};case tr:case uh:case Wn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Vn:case rl:case In:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:wm,alphahash_pars_fragment:Am,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:Zm,common:Jm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Km,displacementmap_vertex:Qm,emissivemap_fragment:jm,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:_g,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:xg,lights_toon_pars_fragment:yg,lights_phong_fragment:vg,lights_phong_pars_fragment:Mg,lights_physical_fragment:Sg,lights_physical_pars_fragment:bg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:wg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:zg,morphnormal_vertex:kg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Gg,normal_fragment_begin:Vg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:Yg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Qg,opaque_fragment:jg,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:f0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:v0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:E0,background_vert:T0,background_frag:w0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:I0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:H0,meshlambert_frag:G0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:$0,meshtoon_vert:K0,meshtoon_frag:Q0,points_vert:j0,points_frag:t_,shadow_vert:e_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},yt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ei={basic:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:cn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:cn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:cn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:cn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:cn([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:cn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:cn([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:cn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:cn([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:cn([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:cn([yt.lights,yt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ei.physical={uniforms:cn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Vl={r:0,b:0,g:0},r_=new ge,_d=new Vt;_d.set(-1,0,0,0,1,0,0,0,1);function a_(i,t,e,n,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let y=_.backgroundBlurriness>0;w=t.get(w,y)}return w}function g(_){let w=!1,y=d(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),w=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,w){let y=d(w);y&&y.isCubeTexture?(c===void 0&&(c=new Me(new Ce(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:ds(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=re.getTransfer(y.colorSpace)!==me,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new _i(2,2),new Pn({name:"BackgroundMaterial",uniforms:ds(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(Vl,Sh(i)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:v,dispose:p}}function o_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,L,N,P,z){let W=!1,k=u(D,P,N,L);r!==k&&(r=k,c(r.object)),W=d(D,P,N,z),W&&g(D,P,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(D,L,N,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,L,N,P){let z=P.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let k=D.isInstancedMesh===!0?D.id:0,j=W[k];j===void 0&&(j={},W[k]=j);let X=j[N.id];X===void 0&&(X={},j[N.id]=X);let tt=X[z];return tt===void 0&&(tt=f(l()),X[z]=tt),tt}function f(D){let L=[],N=[],P=[];for(let z=0;z<e;z++)L[z]=0,N[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,L,N,P){let z=r.attributes,W=L.attributes,k=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let st=z[X],bt=W[X];if(bt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function g(D,L,N,P){let z={},W=L.attributes,k=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let st=W[X];st===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),z[X]=bt,k++}r.attributes=z,r.attributesNum=k,r.index=P}function v(){let D=r.newAttributes;for(let L=0,N=D.length;L<N;L++)D[L]=0}function m(D){p(D,0)}function p(D,L){let N=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;N[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),z[D]!==L&&(i.vertexAttribDivisor(D,L),z[D]=L)}function _(){let D=r.newAttributes,L=r.enabledAttributes;for(let N=0,P=L.length;N<P;N++)L[N]!==D[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function w(D,L,N,P,z,W,k){k===!0?i.vertexAttribIPointer(D,L,N,z,W):i.vertexAttribPointer(D,L,N,P,z,W)}function y(D,L,N,P){v();let z=P.attributes,W=N.getAttributes(),k=L.defaultAttributeValues;for(let j in W){let X=W[j];if(X.location>=0){let tt=z[j];if(tt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let st=tt.normalized,bt=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;let $=kt.buffer,_t=kt.type,Et=kt.bytesPerElement,Dt=_t===i.INT||_t===i.UNSIGNED_INT||tt.gpuType===rl;if(tt.isInterleavedBufferAttribute){let Y=tt.data,nt=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Nt=tt.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt,Y.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Mt=0;Mt<X.locationSize;Mt++)w(X.location+Mt,bt/X.locationSize,_t,st,nt*Et,(Nt+bt/X.locationSize*Mt)*Et,Dt)}else{if(tt.isInstancedBufferAttribute){for(let Y=0;Y<X.locationSize;Y++)p(X.location+Y,tt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Y=0;Y<X.locationSize;Y++)m(X.location+Y);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Y=0;Y<X.locationSize;Y++)w(X.location+Y,bt/X.locationSize,_t,st,bt*Et,bt/X.locationSize*Y*Et,Dt)}}else if(k!==void 0){let st=k[j];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(X.location,st);break;case 3:i.vertexAttrib3fv(X.location,st);break;case 4:i.vertexAttrib4fv(X.location,st);break;default:i.vertexAttrib1fv(X.location,st)}}}}_()}function R(){C();for(let D in n){let L=n[D];for(let N in L){let P=L[N];for(let z in P){let W=P[z];for(let k in W)h(W[k].object),delete W[k];delete P[z]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let N in L){let P=L[N];for(let z in P){let W=P[z];for(let k in W)h(W[k].object),delete W[k];delete P[z]}}delete n[D.id]}function x(D){for(let L in n){let N=n[L];for(let P in N){let z=N[P];if(z[D.id]===void 0)continue;let W=z[D.id];for(let k in W)h(W[k].object),delete W[k];delete z[D.id]}}}function M(D){for(let L in n){let N=n[L],P=D.isInstancedMesh===!0?D.id:0,z=N[P];if(z!==void 0){for(let W in z){let k=z[W];for(let j in k)h(k[j].object),delete k[j];delete z[W]}delete N[P],Object.keys(N).length===0&&delete n[L]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function l_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==In&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:R,samples:E}}function h_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Sn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,y=p.clippingState||null;l.value=y,y=h(g,f,w,d);for(let R=0;R!==w;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=d;w!==v;++w,y+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ea=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ls});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=pn),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jf=256,u_=3,f_=20,xd=256,yd=16,d_=3,p_=new F,m_=new Pt,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Me(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(m_));let m=new $s(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jf,Hf(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===js?this._setSize(t.image.length===0?Jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$f(t,!1,!1),n=Math.log2(t)-u_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=__());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function $f(i,t,e){return new Ea(i,{minFilter:xi,generateMipmaps:t,type:Wn,colorSpace:Lr,depthBuffer:e})}function Ta(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:tn,blending:ls,depthTest:!1,depthWrite:!1})}function g_(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function __(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function x_(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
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
	`)}function Kf(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===nl||d===il)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Ea(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===nl||d===il,v=d===hs||d===js;if(g||v){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Xl(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Xl(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===nl?f.mapping=hs:d===il&&(f.mapping=js),f}function l(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function v_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rr("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Hr:kr,y=new w(Math.ceil(_/3)*6,1),R=y.array;if(v!==null){let x=v.array;p=v.version;for(let M=0,C=0;M<_;M+=3){let A=x[M+0],D=x[M+1],L=x[M+2];R[C++]=A,R[C++]=D,R[C++]=D,R[C++]=L,R[C++]=L,R[C++]=A}}else{p=m.version;for(let x=0,M=0;x<_;x+=3){let C=x+0,A=x+1,D=x+2;R[M++]=C,R[M++]=A,R[M++]=A,R[M++]=D,R[M++]=D,R[M++]=C}}y.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,y)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function S_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let y=o.attributes.position.count*w,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*R*4*u),x=new Fr(E,y,R,u);x.type=In,x.needsUpdate=!0;let M=w*4;for(let A=0;A<u;A++){let D=m[A],L=p[A],N=_[A],P=y*R*4*A;for(let z=0;z<D.count;z++){let W=z*M;d===!0&&(s.fromBufferAttribute(D,z),E[P+W+0]=s.x,E[P+W+1]=s.y,E[P+W+2]=s.z,E[P+W+3]=0),g===!0&&(s.fromBufferAttribute(L,z),E[P+W+4]=s.x,E[P+W+5]=s.y,E[P+W+6]=s.z,E[P+W+7]=0),v===!0&&(s.fromBufferAttribute(N,z),E[P+W+8]=s.x,E[P+W+9]=s.y,E[P+W+10]=s.z,E[P+W+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new St(y,R)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function T_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var w_={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function A_(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(h,u),d=new ha(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,_=null,w=[],y=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(R,E)}},this.setEffects=function(R){w=R,y=w.length>0&&w[0].isRenderPass===!0;let E=a.width,x=a.height;w.length>0&&o===null&&(o=new bn(E,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(E,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new gi(E,x),r===!0&&(c.format=yi,c.type=us)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<w.length;C++){let A=w[C];A.setSize&&A.setSize(E,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(R,E){if(m||R.toneMapping===jn&&w.length===0)return!1;if(_=E,E!==null){let x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return y===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(R,E){R.toneMapping=p,m=!0;let x=a,M=o;for(let C=0;C<w.length;C++){let A=w[C];A.enabled!==!1&&(A.render(R,M,x,E),A.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,u.defines={},re.getTransfer(g)===me&&(u.defines.SRGB_TRANSFER="");let C=w_[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(_),R.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var vd=new je,Md=new gi(1,1),Sd=new Jr(1),bd=new Fr,Ed=new Po,Td=new Zr,jf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),We(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),We(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),We(e,n)}}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Zl(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zl(Md):r=vd,e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zl(Sd):r=Td,e.setTextureCube(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bd,s)}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function Z_(i,t){i.uniform1fv(this.addr,t)}function J_(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function $_(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function K_(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Q_(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function j_(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tx(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ex(i,t){i.uniform1iv(this.addr,t)}function nx(i,t){i.uniform2iv(this.addr,t)}function ix(i,t){i.uniform3iv(this.addr,t)}function sx(i,t){i.uniform4iv(this.addr,t)}function rx(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function ox(i,t){i.uniform3uiv(this.addr,t)}function lx(i,t){i.uniform4uiv(this.addr,t)}function cx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zl(Md):a=vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function ux(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zl(Sd):a=Td;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bd,r[a])}function dx(i){switch(i){case 5126:return Z_;case 35664:return J_;case 35665:return $_;case 35666:return K_;case 35674:return Q_;case 35675:return j_;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dx(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function px(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sd(e,c===void 0?new Dh(o,i,t):new Nh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Uh(o),sd(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);px(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mx=37297,gx=0;function _x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ad=new Vt;function xx(i){re._getMatrix(ad,re.workingColorSpace,i);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function od(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(t),o)}else return r}function yx(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vx={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[rh]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function Mx(i,t){let e=vx[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new F;function Sx(){re.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ba(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(wx,Ax)}function Ax(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Rx,Cx)}function Cx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Px={[fa]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Ix(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[js]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[da]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(e),u=Ux(e),f=bx(e),d=Ex(r),g=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(v=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=Fh(a),a=ld(a,e),a=cd(a,e),o=Fh(o),o=ld(o,e),o=cd(o,e),a=hd(a),o=hd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+v+a,w=p+m+o,y=rd(s,s.VERTEX_SHADER,_),R=rd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(R)||"",P=D.trim(),z=L.trim(),W=N.trim(),k=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,R);else{let X=od(s,y,"vertex"),tt=od(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+X+`
`+tt)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(z===""||W==="")&&(j=!1);j&&(A.diagnostics={runnable:k,programLog:P,vertexShader:{log:z,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(R),x=new er(s,g),M=Tx(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,mx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=R,this}var Ox=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function Bx(i){return i===Oi||i===ya||i===va}function zx(i,t,e,n,s,r){let a=new Or,o=new Oh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,C,A,D,L){let N=A.fog,P=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||z,W),j=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=tt!==void 0?tt.length:0,bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let kt,$,_t,Et;if(j){let xt=ei[j];kt=xt.vertexShader,$=xt.fragmentShader}else{kt=x.vertexShader,$=x.fragmentShader;let xt=o.getVertexShaderStage(x),_e=o.getFragmentShaderStage(x);o.update(x,xt,_e),_t=xt.id,Et=_e.id}let Dt=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),nt=D.isInstancedMesh===!0,Nt=D.isBatchedMesh===!0,Mt=!!x.map,Tt=!!x.matcap,Xt=!!k,Ft=Xt&&k.isPMREMTexture===!0,Oe=!!x.aoMap,Le=!!x.lightMap,Be=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,Ht=!!x.displacementMap,ne=!!x.emissiveMap,oe=!!x.metalnessMap,le=!!x.roughnessMap,ye=x.anisotropy>0,B=x.clearcoat>0,ue=x.diffuseRoughness>0,te=x.dispersion>0,fe=x.retroreflectivity>0,ct=x.iridescence>0,Ae=x.sheen>0,Bt=x.transmission>0,Wt=ye&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,at=ue&&!!x.diffuseRoughnessMap,et=ct&&!!x.iridescenceMap,ht=ct&&!!x.iridescenceThicknessMap,mt=Ae&&!!x.sheenColorMap,J=Ae&&!!x.sheenRoughnessMap,K=!!x.specularMap,ft=!!x.specularColorMap,U=!!x.specularIntensityMap,Q=Bt&&!!x.transmissionMap,Z=Bt&&!!x.thicknessMap,dt=!!x.gradientMap,lt=!!x.alphaMap,ut=x.alphaTest>0,It=!!x.alphaHash,$t=!!x.extensions,ot=jn;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ut=Ft?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Jt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:$,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Nt,batchingColor:Nt&&D._colorsTexture!==null,instancing:nt,instancingColor:nt&&D.instanceColor!==null,instancingMorph:nt&&D.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:Tt,envMap:Xt,envMapMode:Xt&&k.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Ut.length-1:null,envMapSize:Ft?Ut[0].width:null,aoMap:Oe,lightMap:Le,bumpMap:Be,normalMap:rt,displacementMap:Ht,emissiveMap:ne,normalMapObjectSpace:rt&&x.normalMapType===Pf,normalMapTangentSpace:rt&&x.normalMapType===Ma,packedNormalMap:rt&&x.normalMapType===Ma&&Bx(x.normalMap.format),metalnessMap:oe,roughnessMap:le,anisotropy:ye,anisotropyMap:Wt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:ue,diffuseRoughnessMap:at,dispersion:te,retroreflection:fe,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Ae,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ft,specularIntensityMap:U,transmission:Bt,transmissionMap:Q,thicknessMap:Z,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:It,combine:x.combine,mapUv:Mt&&d(x.map.channel),aoMapUv:Oe&&d(x.aoMap.channel),lightMapUv:Le&&d(x.lightMap.channel),bumpMapUv:Be&&d(x.bumpMap.channel),normalMapUv:rt&&d(x.normalMap.channel),displacementMapUv:Ht&&d(x.displacementMap.channel),emissiveMapUv:ne&&d(x.emissiveMap.channel),metalnessMapUv:oe&&d(x.metalnessMap.channel),roughnessMapUv:le&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ft&&d(x.specularColorMap.channel),specularIntensityMapUv:U&&d(x.specularIntensityMap.channel),transmissionMapUv:Q&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:lt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(rt||ye),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Mt||lt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:bt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ge,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(M,x),p(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],C;if(M){let A=ei[M];C=qf.clone(A.uniforms)}else C=x.uniforms;return C}function w(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Fx(i,M,x,s),c.push(C),h.set(M,C)),C}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:E}}function kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,m,p){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=p),t++,_}function l(f,d,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);let w=o(f,d,g,v,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(f,d,g,v,m,p){let _=o(f,d,g,v,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Hx),n.length>1&&n.sort(d||fd),s.length>1&&s.sort(d||fd)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Pt};break;case"SpotLight":e={position:new F,direction:new F,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yx(i){let t=new Vx,e=Wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ge,a=new ge;function o(c){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,w=0,y=0,R=0,E=0,x=0,M=0,C=0,A=0;c.sort(qx);for(let L=0,N=c.length;L<N;L++){let P=c[L],z=P.color,W=P.intensity,k=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Oi?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*W,u+=z.g*W,f+=z.b*W;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],W);A++}else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,st=e.get(P);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=j;let bt=tt.getViewportCount();for(let kt=0;kt<bt;kt++)n.sunShadowMatrix[v+kt]=tt.getMatrix(kt),n.sunShadowCascade[v+kt]=tt._cascadeData[kt];v+=bt,g++}n.sun[d]=X,d++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,st=e.get(P);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,R++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(z).multiplyScalar(W),X.distance=k,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;let tt=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,tt.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=tt.matrix,P.castShadow){let st=e.get(P);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,n.spotShadow[_]=st,n.spotShadowMap[_]=j,x++}_++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(z).multiplyScalar(W),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=X,w++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let tt=P.shadow,st=e.get(P);st.shadowIntensity=tt.intensity,st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,st.shadowCameraNear=tt.camera.near,st.shadowCameraFar=tt.camera.far,n.pointShadow[p]=st,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,E++}n.point[p]=X,p++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(W),X.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[y]=X,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==w||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==R||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.sunLength=d,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=w,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=R,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=A,n.version=Xx++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let y=c[_];if(y.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),f++}else if(y.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function pd(i){let t=new Yx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pd(i),t.set(s,[o])):r>=a.length?(o=new pd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Kx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Qx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],md=new ge,Sa=new F,Lh=new F;function jx(i,t,e){let n=new Pi,s=new St,r=new St,a=new Re,o=new Ho,l=new Go,c={},h=e.maxTextureSize,u={[Fi]:tn,[tn]:Fi,[Ge]:Ge},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Jx,fragmentShader:$x}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===of&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=E.length;P<z;P++){let W=E[P],k=W.shadow;if(k===void 0){zt("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ks){if(W.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new bn(s.x,s.y,{format:Oi,type:Wn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new gi(s.x,s.y,In),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e}else W.isPointLight?(k.map=new Ea(s.x),k.map.depthTexture=new Jr(s.x,Vn)):(k.map=new bn(s.x,s.y),k.map.depthTexture=new gi(s.x,s.y,Vn)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=pi,this.type===fa?(k.map.depthTexture.compareFunction=X?_h:gh,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,M);let st=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let bt=0;bt<tt;bt++){let kt=k.getCamera(bt);if(W.isPointLight){let $=k.camera,_t=k.matrix,Et=W.distance||$.far;Et!==$.far&&($.far=Et,$.updateProjectionMatrix()),Sa.setFromMatrixPosition(W.matrixWorld),$.position.copy(Sa),Lh.copy($.position),Lh.add(Kx[bt]),$.up.copy(Qx[bt]),$.lookAt(Lh),$.updateMatrixWorld(),_t.makeTranslation(-Sa.x,-Sa.y,-Sa.z),md.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(md,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(bt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}n=k.getFrustum(bt),y(x,M,kt,W,st,this.type)}k.isPointLightShadow!==!0&&this.type===Ks&&_(k,M),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,D)};function _(E,x){let M=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(s.x,s.y,{format:Oi,type:Wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,M,d,v,null)}function w(E,x,M,C){let A=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,N=x.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let z=P[N];z===void 0&&(z=A.clone(),P[N]=z,x.addEventListener("dispose",R)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Ks?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=M}return A}function y(E,x,M,C,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=t.update(E),z=E.material;if(Array.isArray(z)){let W=P.groups;for(let k=0,j=W.length;k<j;k++){let X=W[k],tt=z[X.materialIndex];if(tt&&tt.visible){let st=w(E,tt,C,D);E.onBeforeShadow(i,E,x,M,P,st,X),i.renderBufferDirect(M,null,P,st,E,X),E.onAfterShadow(i,E,x,M,P,st,X)}}}else if(z.visible){let W=w(E,z,C,D);E.onBeforeShadow(i,E,x,M,P,W,null),i.renderBufferDirect(M,null,P,W,E,null),E.onAfterShadow(i,E,x,M,P,W,null)}}let N=E.children;for(let P=0,z=N.length;P<z;P++)y(N[P],x,M,C,A,D)}function R(E){E.target.removeEventListener("dispose",R);for(let M in c){let C=c[M],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function ty(i,t){function e(){let U=!1,Q=new Re,Z=null,dt=new Re(0,0,0,0);return{setMask:function(lt){Z!==lt&&!U&&(i.colorMask(lt,lt,lt,lt),Z=lt)},setLocked:function(lt){U=lt},setClear:function(lt,ut,It,$t,ot){ot===!0&&(lt*=$t,ut*=$t,It*=$t),Q.set(lt,ut,It,$t),dt.equals(Q)===!1&&(i.clearColor(lt,ut,It,$t),dt.copy(Q))},reset:function(){U=!1,Z=null,dt.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,Z=null,dt=null,lt=null;return{setReversed:function(ut){if(Q!==ut){let It=t.get("EXT_clip_control");ut?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Q=ut;let $t=lt;lt=null,this.setClear($t)}},getReversed:function(){return Q},setTest:function(ut){ut?Y(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(ut){Z!==ut&&!U&&(i.depthMask(ut),Z=ut)},setFunc:function(ut){if(Q&&(ut=kf[ut]),dt!==ut){switch(ut){case xo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ut}},setLocked:function(ut){U=ut},setClear:function(ut){lt!==ut&&(lt=ut,Q&&(ut=1-ut),i.clearDepth(ut))},reset:function(){U=!1,Z=null,dt=null,lt=null,Q=!1}}}function s(){let U=!1,Q=null,Z=null,dt=null,lt=null,ut=null,It=null,$t=null,ot=null;return{setTest:function(Ut){U||(Ut?Y(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Ut){Q!==Ut&&!U&&(i.stencilMask(Ut),Q=Ut)},setFunc:function(Ut,Jt,xt){(Z!==Ut||dt!==Jt||lt!==xt)&&(i.stencilFunc(Ut,Jt,xt),Z=Ut,dt=Jt,lt=xt)},setOp:function(Ut,Jt,xt){(ut!==Ut||It!==Jt||$t!==xt)&&(i.stencilOp(Ut,Jt,xt),ut=Ut,It=Jt,$t=xt)},setLocked:function(Ut){U=Ut},setClear:function(Ut){ot!==Ut&&(i.clearStencil(Ut),ot=Ut)},reset:function(){U=!1,Q=null,Z=null,dt=null,lt=null,ut=null,It=null,$t=null,ot=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,_=null,w=null,y=null,R=null,E=null,x=null,M=new Pt(0,0,0),C=0,A=!1,D=null,L=null,N=null,P=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=j>=2);let tt=null,st={},bt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),$=new Re().fromArray(bt),_t=new Re().fromArray(kt);function Et(U,Q,Z,dt){let lt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(U,ut),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<Z;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(Q+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ut}let Dt={};Dt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Vs),Be(!1),rt($c),Y(i.CULL_FACE),Oe(ls);function Y(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function nt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Nt(U,Q){return f[U]!==Q?(i.bindFramebuffer(U,Q),f[U]=Q,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Mt(U,Q){let Z=g,dt=!1;if(U){Z=d.get(Q),Z===void 0&&(Z=[],d.set(Q,Z));let lt=U.textures;if(Z.length!==lt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,It=lt.length;ut<It;ut++)Z[ut]=i.COLOR_ATTACHMENT0+ut;Z.length=lt.length,dt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Z)}function Tt(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let Xt={[cs]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Xt[uf]=i.MIN,Xt[ff]=i.MAX;let Ft={[df]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,Q,Z,dt,lt,ut,It,$t,ot,Ut){if(U===ls){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Y(i.BLEND),m=!0),U!==lf){if(U!==p||Ut!==A){if((_!==cs||R!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,R=cs),Ut)switch(U){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",U);break}else switch(U){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",U);break}w=null,y=null,E=null,x=null,M.set(0,0,0),C=0,p=U,A=Ut}return}lt=lt||Q,ut=ut||Z,It=It||dt,(Q!==_||lt!==R)&&(i.blendEquationSeparate(Xt[Q],Xt[lt]),_=Q,R=lt),(Z!==w||dt!==y||ut!==E||It!==x)&&(i.blendFuncSeparate(Ft[Z],Ft[dt],Ft[ut],Ft[It]),w=Z,y=dt,E=ut,x=It),($t.equals(M)===!1||ot!==C)&&(i.blendColor($t.r,$t.g,$t.b,ot),M.copy($t),C=ot),p=U,A=!1}function Le(U,Q){U.side===Ge?nt(i.CULL_FACE):Y(i.CULL_FACE);let Z=U.side===tn;Q&&(Z=!Z),Be(Z),U.blending===Qs&&U.transparent===!1?Oe(ls):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let dt=U.stencilWrite;o.setTest(dt),dt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function rt(U){U!==rf?(Y(i.CULL_FACE),U!==L&&(U===$c?i.cullFace(i.BACK):U===af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),L=U}function Ht(U){U!==N&&(k&&i.lineWidth(U),N=U)}function ne(U,Q,Z){U?(Y(i.POLYGON_OFFSET_FILL),(P!==Q||z!==Z)&&(P=Q,z=Z,a.getReversed()&&(Q=-Q,Z=-Z),i.polygonOffset(Q,Z))):nt(i.POLYGON_OFFSET_FILL)}function oe(U){U?Y(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function le(U){U===void 0&&(U=i.TEXTURE0+W-1),tt!==U&&(i.activeTexture(U),tt=U)}function ye(U,Q,Z){Z===void 0&&(tt===null?Z=i.TEXTURE0+W-1:Z=tt);let dt=st[Z];dt===void 0&&(dt={type:void 0,texture:void 0},st[Z]=dt),(dt.type!==U||dt.texture!==Q)&&(tt!==Z&&(i.activeTexture(Z),tt=Z),i.bindTexture(U,Q||Dt[U]),dt.type=U,dt.texture=Q)}function B(){let U=st[tt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function fe(){try{i.texSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function ct(){try{i.texSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Wt(){try{i.texStorage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function I(){try{i.texStorage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function at(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function et(U,Q){u[U]!==Q&&(i.pixelStorei(U,Q),u[U]=Q)}function ht(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function mt(U){_t.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function J(U,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let dt=Z.get(U);dt===void 0&&(dt=i.getUniformBlockIndex(Q,U.name),i.uniformBlockBinding(Q,dt,dt),Z.set(U,dt))}function K(U,Q,Z){let lt=c.get(Q).get(U);l[lt]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,Z),l[lt]=Z)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,st={},f={},l={},d=new WeakMap,g=[],v=null,m=!1,p=null,_=null,w=null,y=null,R=null,E=null,x=null,M=new Pt(0,0,0),C=0,A=!1,D=null,L=null,N=null,P=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:nt,bindFramebuffer:Nt,drawBuffers:Mt,useProgram:Tt,setBlending:Oe,setMaterial:Le,setFlipSided:Be,setCullFace:rt,setLineWidth:Ht,setPolygonOffset:ne,setScissorTest:oe,activeTexture:le,bindTexture:ye,unbindTexture:B,compressedTexImage2D:ue,compressedTexImage3D:te,texImage2D:b,texImage3D:G,pixelStorei:et,getParameter:at,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Wt,texStorage3D:I,texSubImage2D:fe,texSubImage3D:ct,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Bt,scissor:ht,viewport:mt,reset:ft}}function ey(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,b){return m?new OffscreenCanvas(I,b):Nr("canvas")}function _(I,b,G){let at=1,et=Wt(I);if((et.width>G||et.height>G)&&(at=G/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let ht=Math.floor(at*et.width),mt=Math.floor(at*et.height);f===void 0&&(f=p(ht,mt));let J=b?p(ht,mt):f;return J.width=ht,J.height=mt,J.getContext("2d").drawImage(I,0,0,ht,mt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+mt+")."),J}else return"data"in I&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function w(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,b,G,at,et,ht=!1){if(I!==null){if(i[I]!==void 0)return i[I];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;at&&(mt=t.get("EXT_texture_norm16"),mt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),G===i.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),b===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),G===i.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),G===i.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let K=ht?Dr:re.getTransfer(et);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),G===i.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(I,b){let G;return I?b===null||b===Vn||b===us?G=i.DEPTH24_STENCIL8:b===In?G=i.DEPTH32F_STENCIL8:b===tr&&(G=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vn||b===us?G=i.DEPTH_COMPONENT24:b===In?G=i.DEPTH_COMPONENT32F:b===tr&&(G=i.DEPTH_COMPONENT16),G}function M(I,b){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=new WeakRef(I);n.get(I).__ref=b,g.add(b),v.register(I,b,b)}function A(I){let b=n.get(I).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function D(I){N(I.target)}function L(I){P(I.target)}function N(I){I.removeEventListener("dispose",D),A(I),W(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",L),A(I),j(I)}function z(){for(let I of g){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):N(b))}g.clear(),u.clear()}function W(I){let b=n.get(I);if(b.__webglInit===void 0)return;let G=I.source,at=d.get(G);if(at){let et=at[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(I),Object.keys(at).length===0&&d.delete(G)}n.remove(I)}function k(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let G=I.source,at=d.get(G);delete at[b.__cacheKey],a.memory.textures--}function j(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&N(G),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ht=0;ht<b.__webglFramebuffer[et].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[et][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let at=I.textures;for(let et=0,ht=at.length;et<ht;et++){let mt=n.get(at[et]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(I)}let X=0;function tt(){X=0}function st(){return X}function bt(I){X=I}function kt(){let I=X;return I>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function $(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function _t(I,b){let G=n.get(I);if(I.isVideoTexture&&Ae(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let at=I.image;if(at===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(G,I,b);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function Et(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Le(G,I,b);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function Dt(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Le(G,I,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function Y(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Be(G,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let nt={[Ws]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},Nt={[$e]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Mt={[Lf]:i.NEVER,[xh]:i.ALWAYS,[Df]:i.LESS,[gh]:i.LEQUAL,[Nf]:i.EQUAL,[_h]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function Tt(I,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===pn||b.magFilter===sl||b.magFilter===pa||b.magFilter===xi||b.minFilter===pn||b.minFilter===sl||b.minFilter===pa||b.minFilter===xi)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,nt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Nt[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Nt[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==pa&&b.minFilter!==xi||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",D),C(b));let at=b.source,et=d.get(at);et===void 0&&(et={},d.set(at,et));let ht=$(b);if(ht!==I.__cacheKey){et[ht]===void 0&&(et[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[ht].usedTimes++;let mt=et[I.__cacheKey];mt!==void 0&&(et[I.__cacheKey].usedTimes--,mt.usedTimes===0&&k(b)),I.__cacheKey=ht,I.__webglTexture=et[ht].texture}return G}function Ft(I,b,G){return Math.floor(Math.floor(I/G)/b)}function Oe(I,b,G,at){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,at,b.data);else{ht.sort((U,Q)=>U.start-Q.start);let mt=0;for(let U=1;U<ht.length;U++){let Q=ht[mt],Z=ht[U],dt=Q.start+Q.count,lt=Ft(Z.start,b.width,4),ut=Ft(Q.start,b.width,4);Z.start<=dt+1&&lt===ut&&Ft(Z.start+Z.count-1,b.width,4)===lt?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++mt,ht[mt]=Z)}ht.length=mt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,Q=ht.length;U<Q;U++){let Z=ht[U],dt=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),ut=dt%b.width,It=Math.floor(dt/b.width),$t=lt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,ut,It,$t,ot,G,at,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function Le(I,b,G){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let et=Xt(I,b),ht=b.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+G);let mt=n.get(ht);if(ht.version!==mt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let ot=re.getPrimaries(re.workingColorSpace),Ut=b.colorSpace===vi?null:re.getPrimaries(b.colorSpace),Jt=b.colorSpace===vi||ot===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=_(b.image,!1,s.maxTextureSize);K=Bt(b,K);let ft=r.convert(b.format,b.colorSpace),U=r.convert(b.type),Q=E(b.internalFormat,ft,U,b.normalized,b.colorSpace,b.isVideoTexture);Tt(at,b);let Z,dt=b.mipmaps,lt=b.isVideoTexture!==!0,ut=mt.__version===void 0||et===!0,It=ht.dataReady,$t=M(b,K);if(b.isDepthTexture)Q=x(b.format===yi,b.type),ut&&(lt?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ft,U,null));else if(b.isDataTexture)if(dt.length>0){lt&&ut&&e.texStorage2D(i.TEXTURE_2D,$t,Q,dt[0].width,dt[0].height);for(let ot=0,Ut=dt.length;ot<Ut;ot++)Z=dt[ot],lt?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,ft,U,Z.data):e.texImage2D(i.TEXTURE_2D,ot,Q,Z.width,Z.height,0,ft,U,Z.data);b.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(i.TEXTURE_2D,$t,Q,K.width,K.height),It&&Oe(b,K,ft,U)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ft,U,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Q,dt[0].width,dt[0].height,K.depth);for(let ot=0,Ut=dt.length;ot<Ut;ot++)if(Z=dt[ot],b.format!==Xn)if(ft!==null)if(lt){if(It)if(b.layerUpdates.size>0){let Jt=Th(Z.width,Z.height,b.format,b.type);for(let xt of b.layerUpdates){let _e=Z.data.subarray(xt*Jt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Jt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,xt,Z.width,Z.height,1,ft,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,K.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Q,Z.width,Z.height,K.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,K.depth,ft,U,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Q,Z.width,Z.height,K.depth,0,ft,U,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(i.TEXTURE_2D,$t,Q,dt[0].width,dt[0].height);for(let ot=0,Ut=dt.length;ot<Ut;ot++)Z=dt[ot],b.format!==Xn?ft!==null?lt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Q,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,ft,U,Z.data):e.texImage2D(i.TEXTURE_2D,ot,Q,Z.width,Z.height,0,ft,U,Z.data)}else if(b.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,Q,K.width,K.height,K.depth),It)if(b.layerUpdates.size>0){let ot=Th(K.width,K.height,b.format,b.type);for(let Ut of b.layerUpdates){let Jt=K.data.subarray(Ut*ot/K.data.BYTES_PER_ELEMENT,(Ut+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,K.width,K.height,1,ft,U,Jt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,U,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ft,U,K.data);else if(b.isData3DTexture)lt?(ut&&e.texStorage3D(i.TEXTURE_3D,$t,Q,K.width,K.height,K.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,U,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ft,U,K.data);else if(b.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(i.TEXTURE_2D,$t,Q,K.width,K.height);else{let ot=K.width,Ut=K.height;for(let Jt=0;Jt<$t;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,Q,ot,Ut,0,ft,U,null),ot>>=1,Ut>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),K.parentNode!==ot){ot.appendChild(K),u.add(b),ot.onpaint=Ut=>{let Jt=Ut.changedElements;for(let xt of u)Jt.includes(xt.image)&&(xt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Jt=i.RGBA,xt=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Jt,xt,_e,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(lt&&ut){let ot=Wt(dt[0]);e.texStorage2D(i.TEXTURE_2D,$t,Q,ot.width,ot.height)}for(let ot=0,Ut=dt.length;ot<Ut;ot++)Z=dt[ot],lt?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ft,U,Z):e.texImage2D(i.TEXTURE_2D,ot,Q,ft,U,Z);b.generateMipmaps=!1}else if(lt){if(ut){let ot=Wt(K);e.texStorage2D(i.TEXTURE_2D,$t,Q,ot.width,ot.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,U,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,ft,U,K);w(b)&&b.mipmapsAutoUpdate===!0&&y(at),mt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Be(I,b,G){if(b.image.length!==6)return;let at=Xt(I,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ht=n.get(et);if(et.version!==ht.__version||at===!0){e.activeTexture(i.TEXTURE0+G);let mt=re.getPrimaries(re.workingColorSpace),J=b.colorSpace===vi?null:re.getPrimaries(b.colorSpace),K=b.colorSpace===vi||mt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let xt=0;xt<6;xt++)!ft&&!U?Q[xt]=_(b.image[xt],!0,s.maxCubemapSize):Q[xt]=U?b.image[xt].image:b.image[xt],Q[xt]=Bt(b,Q[xt]);let Z=Q[0],dt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),ut=E(b.internalFormat,dt,lt,b.normalized,b.colorSpace),It=b.isVideoTexture!==!0,$t=ht.__version===void 0||at===!0,ot=et.dataReady,Ut=M(b,Z);Tt(i.TEXTURE_CUBE_MAP,b);let Jt;if(b.isDepthTexture){if(ut=x(b.format===yi,b.type),$t)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,Z.width,Z.height,0,dt,lt,null)}else if(ft){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ut,Z.width,Z.height);for(let xt=0;xt<6;xt++){Jt=Q[xt].mipmaps;for(let _e=0;_e<Jt.length;_e++){let qe=Jt[_e];b.format!==Xn?dt!==null?It?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,0,0,qe.width,qe.height,dt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,ut,qe.width,qe.height,0,qe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,0,0,qe.width,qe.height,dt,lt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,ut,qe.width,qe.height,0,dt,lt,qe.data)}}}else{if(Jt=b.mipmaps,It&&$t){Jt.length>0&&Ut++;let xt=Wt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ut,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(U){It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Q[xt].width,Q[xt].height,dt,lt,Q[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,Q[xt].width,Q[xt].height,0,dt,lt,Q[xt].data);for(let _e=0;_e<Jt.length;_e++){let bi=Jt[_e].image[xt].image;It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,0,0,bi.width,bi.height,dt,lt,bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,ut,bi.width,bi.height,0,dt,lt,bi.data)}}else{It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,dt,lt,Q[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,dt,lt,Q[xt]);for(let _e=0;_e<Jt.length;_e++){let qe=Jt[_e];It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,0,0,dt,lt,qe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,ut,dt,lt,qe.image[xt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ht.__version=et.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function rt(I,b,G,at,et,ht){let mt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=E(G.internalFormat,mt,J,G.normalized,G.colorSpace),ft=n.get(b),U=n.get(G);if(U.__renderTarget=b,!ft.__hasExternalTextures){let Q=Math.max(1,b.width>>ht),Z=Math.max(1,b.height>>ht);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,K,Q,Z,b.depth,0,mt,J,null):e.texImage2D(et,ht,K,Q,Z,0,mt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,U.__webglTexture,0,fe(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,U.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let at=b.depthTexture,et=at&&at.isDepthTexture?at.type:null,ht=x(b.stencilBuffer,et),mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(b),ht,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,I)}else{let at=b.textures;for(let et=0;et<at.length;et++){let ht=at[et],mt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),K=E(ht.internalFormat,mt,J,ht.normalized,ht.colorSpace);ct(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(b),K,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(I,b,G){let at=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(b.depthTexture);et.__renderTarget=b;let ht=at?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),at?Y(b.depthTexture,0):_t(b.depthTexture,0);let mt=et.__webglTexture,J=fe(b),K=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ft=b.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===pi)ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,mt,0);else if(b.depthTexture.format===yi)ct(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(I){let b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=at}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)ne(b.__webglFramebuffer[at],I,at);else I.texture.mipmaps.length>0?ne(b.__webglFramebuffer[0],I,0):ne(b.__webglFramebuffer,I,0);else if(G){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),Ht(b.__webglDepthbuffer[at],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ht(b.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,b,G){let at=n.get(I);b!==void 0&&rt(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&oe(I)}function ye(I){let b=I.texture,G=n.get(I),at=n.get(b);I.addEventListener("dispose",L),C(I);let et=I.textures,ht=I.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(mt)for(let J=0,K=et.length;J<K;J++){let ft=n.get(et[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ct(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let K=et[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ft=r.convert(K.format,K.colorSpace),U=r.convert(K.type),Q=E(K.internalFormat,ft,U,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)rt(G.__webglFramebuffer[J][K],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else rt(G.__webglFramebuffer[J],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,K=et.length;J<K;J++){let ft=et[J],U=n.get(ft),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,U.__webglTexture),Tt(Q,ft),rt(G.__webglFramebuffer,I,ft,i.COLOR_ATTACHMENT0+J,Q,0),w(ft)&&y(Q)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,at.__webglTexture),Tt(J,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)rt(G.__webglFramebuffer[K],I,b,i.COLOR_ATTACHMENT0,J,K);else rt(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,J,0);w(b)?y(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&oe(I)}function B(I){let b=I.textures;for(let G=0,at=b.length;G<at;G++){let et=b[G];if(w(et)&&et.mipmapsAutoUpdate===!0){let ht=R(I),mt=n.get(et).__webglTexture;e.bindTexture(ht,mt),y(ht),e.unbindTexture()}}}let ue=[];function te(I){if(I.samples>0){if(ct(I)===!1){let b=I.textures,G=I.width,at=I.height,et=i.COLOR_BUFFER_BIT,ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(I),J=b.length>1;if(J)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let U=n.get(b[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,G,at,0,0,G,at,et,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+ft),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ue.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let U=n.get(b[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Bt(I,b){let G=I.colorSpace,at=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Lr&&G!==vi&&(re.getTransfer(G)===me?(at!==Xn||et!==yn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),b}function Wt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=tt,this.getTextureUnits=st,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=Et,this.setTexture3D=Dt,this.setTextureCube=Y,this.rebindTextures=le,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ct,this.dispose=z}function ny(i,t){function e(n,s=vi){let r,a=re.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Xn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===ma||n===ga||n===_a||n===xa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===ya||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===El||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===va||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding!="undefined",m=new zh,p={},_=e.getContextAttributes(),w=null,y=null,R=[],E=[],x=new St,M=null,C=null,A=new dn;A.viewport=new Re;let D=new dn;D.viewport=new Re;let L=[A,D],N=new tl,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _t=R[$];return _t===void 0&&(_t=new Zs,R[$]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function($){let _t=R[$];return _t===void 0&&(_t=new Zs,R[$]=_t),_t.getGripSpace()},this.getHand=function($){let _t=R[$];return _t===void 0&&(_t=new Zs,R[$]=_t),_t.getHandSpace()};function W($){let _t=E.indexOf($.inputSource);if(_t===-1)return;let Et=R[_t];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let $=0;$<R.length;$++){let _t=E[$];_t!==null&&(E[$]=null,R[$].disconnect(_t))}P=null,z=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Dt=null,Y=null;_.depth&&(Y=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?yi:pi,Dt=_.stencil?us:Vn);let nt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:Xn,type:yn,depthTexture:new gi(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let _t=0;_t<$.removed.length;_t++){let Et=$.removed[_t],Dt=E.indexOf(Et);Dt>=0&&(E[Dt]=null,R[Dt].disconnect(Et))}for(let _t=0;_t<$.added.length;_t++){let Et=$.added[_t],Dt=E.indexOf(Et);if(Dt===-1){for(let nt=0;nt<R.length;nt++)if(nt>=E.length){E.push(Et),Dt=nt;break}else if(E[nt]===null){E[nt]=Et,Dt=nt;break}if(Dt===-1)break}let Y=R[Dt];Y&&Y.connect(Et)}}function X($,_t){_t===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_t.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let _t=$.near,Et=$.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),N.near=D.near=A.near=_t,N.far=D.far=A.far=Et,(P!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,z=N.far),N.layers.mask=$.layers.mask|6,A.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Dt=$.parent,Y=N.cameras;X(N,Dt);for(let nt=0;nt<Y.length;nt++)X(Y[nt],Dt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),tt($,N,Dt)};function tt($,_t,Et){Et===null?$.matrix.copy(_t.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(_t.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ao*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let st=null;function bt($,_t){if(h=_t.getViewerPose(c||a),g=_t,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Dt=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let Mt=0;Mt<Et.length;Mt++){let Tt=Et[Mt],Xt=null;if(d!==null)Xt=d.getViewport(Tt);else{let Oe=u.getViewSubImage(f,Tt);Xt=Oe.viewport,Mt===0&&(t.setRenderTargetTextures(y,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(y))}let Ft=L[Mt];Ft===void 0&&(Ft=new dn,Ft.layers.enable(Mt),Ft.viewport=new Re,L[Mt]=Ft),Ft.matrix.fromArray(Tt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Tt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Mt===0&&(N.matrix.copy(Ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(Ft)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Mt=u.getDepthInformation(Et[0]);Mt&&Mt.isValid&&Mt.texture&&m.init(Mt,s.renderState)}if(Y&&Y.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Mt=0;Mt<Et.length;Mt++){let Tt=Et[Mt].camera;if(Tt){let Xt=p[Tt];Xt||(Xt=new $r,p[Tt]=Xt);let Ft=u.getCameraImage(Tt);Xt.sourceTexture=Ft}}}}for(let Et=0;Et<R.length;Et++){let Dt=E[Et],Y=R[Et];Dt!==null&&Y!==void 0&&Y.update(Dt,_t,c||a)}st&&st($,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}let kt=new gd;kt.setAnimationLoop(bt),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},ry=new ge,wd=new Vt;wd.set(-1,0,0,0,1,0,0,0,1);function ay(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={};function a(_,w){let y=w.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,w){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let w=i.createBuffer(),y=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,x=y.length;E<x;E++){let M=y[E];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],E,C,R);else h(M,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,y,R){if(f(_,w,y,R)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let A=x[C],D=v(A,!0);u(A,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function f(_,w,y,R){let E=_.value,x=w+"_"+y;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let M=R[x],C=!1;for(let A=0;A<E.length;A++)d(E[A],M,A)===!0&&(C=!0);return C}return d(E,R,x)}function d(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let R=w[y];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(_){let w=_.uniforms,y=0,R=16;for(let x=0,M=w.length;x<M;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,D=C.length;A<D;A++){let L=C[A],N=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(w[x])||Array.isArray(L.value),z=y;for(let k=0,j=N.length;k<j;k++){let X=N[k],tt=v(X,P),st=y%R,bt=st%tt.boundary,kt=st+bt;y+=bt,kt!==0&&R-kt<tt.storage&&(y+=R-kt),k===0&&(z=y),y+=tt.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((y-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let E=y%R;return E>0&&(y+=R-E),_.__size=y,_.__cache={},this}function v(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function cy(){return ti===null&&(ti=new Xr(ly,16,16,Oi,Wn),ti.name="DFG_LUT",ti.minFilter=pn,ti.magFilter=pn,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var ql=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([ul,hl,cl]),p=new Set([yn,Vn,tr,us,al,ol]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},R=null,E=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,N=null,P=null,z=null;this._outputColorSpace=Je;let W=0,k=0,j=null,X=-1,tt=null,st=new Re,bt=new Re,kt=null,$=new Pt(0),_t=0,Et=e.width,Dt=e.height,Y=1,nt=null,Nt=null,Mt=new Re(0,0,Et,Dt),Tt=new Re(0,0,Et,Dt),Xt=!1,Ft=new Pi,Oe=new Lo,Le=!1,Be=!1,rt=new ge,Ht=new F,ne=new Re,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ye(){return j===null?Y:1}let B=n;function ue(T,O){return e.getContext(T,O)}let te,fe,ct,Ae,Bt,Wt,I,b,G,at,et,ht,mt,J,K,ft,U,Q,Z,dt,lt,ut,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let O="webgl2";if(B=ue(O,T),B===null)throw ue(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Gt("WebGLRenderer: "+T.message),T}function $t(){te=new v_(B),te.init(),lt=new ny(B,te),fe=new c_(B,te,t,lt),ct=new ty(B,te),fe.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),N=B.createFramebuffer(),P=B.createFramebuffer(),z=B.createFramebuffer(),Ae=new b_(B),Bt=new kx,Wt=new ey(B,te,ct,Bt,fe,lt,Ae),I=new y_(A),b=new Tm(B),ut=new o_(B,b),G=new M_(B,b,Ae,ut),at=new T_(B,G,b,ut,Ae),Q=new E_(B,fe,Wt),K=new h_(Bt),et=new zx(A,I,te,fe,ut,K),ht=new ay(A,Bt),mt=new Gx,J=new Zx(te),U=new a_(A,I,ct,at,g,l),ft=new jx(A,at,fe),It=new oy(B,Ae,fe,ct),Z=new l_(B,te,Ae),dt=new S_(B,te,Ae),Ae.programs=et.programs,A.capabilities=fe,A.extensions=te,A.properties=Bt,A.renderLists=mt,A.shadowMap=ft,A.state=ct,A.info=Ae}v!==yn&&(C=new A_(v,e.width,e.height,o,s,r));let ot=new kh(A,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(Et,Dt,!1))},this.getSize=function(T){return T.set(Et,Dt)},this.setSize=function(T,O,q=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Dt=O,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Et*Y,Dt*Y).floor()},this.setDrawingBufferSize=function(T,O,q){Et=T,Dt=O,Y=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===yn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(st)},this.getViewport=function(T){return T.copy(Mt)},this.setViewport=function(T,O,q,H){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,O,q,H),ct.viewport(st.copy(Mt).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(Tt)},this.setScissor=function(T,O,q,H){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,O,q,H),ct.scissor(bt.copy(Tt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){ct.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){Nt=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let H=0;if(T){let V=!1;if(j!==null){let gt=j.texture.format;V=m.has(gt)}if(V){let gt=j.texture.type,wt=p.has(gt),pt=U.getClearColor(),vt=U.getClearAlpha(),Ct=pt.r,qt=pt.g,ie=pt.b;wt?(_[0]=Ct,_[1]=qt,_[2]=ie,_[3]=vt,B.clearBufferuiv(B.COLOR,0,_)):(w[0]=Ct,w[1]=qt,w[2]=ie,w[3]=vt,B.clearBufferiv(B.COLOR,0,w))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),U.dispose(),mt.dispose(),J.dispose(),Wt.dispose(),Bt.dispose(),I.dispose(),at.dispose(),G.dispose(),ut.dispose(),It.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",mu),ot.removeEventListener("sessionend",gu),Qi.stop()};function Ut(T){T.preventDefault(),Ur("WebGLRenderer: Context Lost."),D=!0}function Jt(){Ur("WebGLRenderer: Context Restored."),D=!1;let T=Ae.autoReset,O=ft.enabled,q=ft.autoUpdate,H=ft.needsUpdate,V=ft.type;$t(),Ae.autoReset=T,ft.enabled=O,ft.autoUpdate=q,ft.needsUpdate=H,ft.type=V}function xt(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let O=T.target;O.removeEventListener("dispose",_e),qe(O)}function qe(T){bi(T),Bt.remove(T)}function bi(T){let O=Bt.get(T).programs;O!==void 0&&(O.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,H,V,gt){O===null&&(O=oe);let wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Ip(T,O,q,H,V);ct.setMaterial(H,wt);let vt=q.index,Ct=1;if(H.wireframe===!0){if(vt=G.getWireframeAttribute(q),vt===void 0)return;Ct=2}let qt=q.drawRange,ie=q.attributes.position,At=qt.start*Ct,se=(qt.start+qt.count)*Ct;gt!==null&&(At=Math.max(At,gt.start*Ct),se=Math.min(se,(gt.start+gt.count)*Ct)),vt!==null?(At=Math.max(At,0),se=Math.min(se,vt.count)):ie!=null&&(At=Math.max(At,0),se=Math.min(se,ie.count));let ze=se-At;if(ze<0||ze===1/0)return;ut.setup(V,H,pt,q,vt);let Ee,ve=Z;if(vt!==null&&(Ee=b.get(vt),ve=dt,ve.setIndex(Ee)),V.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*ye()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(V.isLine){let rn=H.linewidth;rn===void 0&&(rn=1),ct.setLineWidth(rn*ye()),V.isLineSegments?ve.setMode(B.LINES):V.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else V.isPoints?ve.setMode(B.POINTS):V.isSprite&&ve.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let rn=V._multiDrawStarts,Rt=V._multiDrawCounts,un=V._multiDrawCount,de=vt?b.get(vt).bytesPerElement:1,ji=Bt.get(H).currentProgram.getUniforms();for(let an=0;an<un;an++)ji.setValue(B,"_gl_DrawID",an),ve.render(rn[an]/de,Rt[an])}else if(V.isInstancedMesh)ve.renderInstances(At,ze,V.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,rn);ve.renderInstances(At,ze,Rt)}else ve.render(At,ze)};function pu(T,O,q,H){L!==null&&T.isNodeMaterial&&L.setObject(H,T),Le===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===Ge&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,xr(T,O,H),T.side=Fi,T.needsUpdate=!0,xr(T,O,H),T.side=Ge):xr(T,O,H)}this.compile=function(T,O,q=null){q===null&&(q=T),L!==null&&L.renderStart(T,O,q),E=J.get(q),E.init(O),M.push(E),q.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Be=this.localClippingEnabled,Le=K.init(this.clippingPlanes,Be),Le===!0&&K.setGlobalState(this.clippingPlanes,O),L!==null&&ft.render(E.state.shadowsArray,q,O);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let wt=0;wt<gt.length;wt++){let pt=gt[wt];pu(pt,q,O,V),H.add(pt)}else pu(gt,q,O,V),H.add(gt)}),E=M.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(T,O,q=null){let H=this.compile(T,O,q);return new Promise(V=>{function gt(){if(H.forEach(function(wt){let vt=Bt.get(wt).currentProgram;(vt===void 0||vt.isReady())&&H.delete(wt)}),H.size===0){V(T);return}setTimeout(gt,10)}te.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let pc=null;function Cp(T){pc&&pc(T)}function mu(){Qi.stop()}function gu(){Qi.start()}let Qi=new gd;Qi.setAnimationLoop(Cp),typeof self!="undefined"&&Qi.setContext(self),this.setAnimationLoop=function(T){pc=T,ot.setAnimationLoop(T),T===null?Qi.stop():Qi.start()},ot.addEventListener("sessionstart",mu),ot.addEventListener("sessionend",gu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(T,O);let q=ot.enabled===!0&&ot.isPresenting===!0,H=C!==null&&(j===null||q)&&C.begin(A,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,j),E=J.get(T,M.length),E.init(O),E.state.textureUnits=Wt.getTextureUnits(),M.push(E),rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Oe.setFromArrayCamera(O):Ft.setFromProjectionMatrix(rt,An,O.reversedDepth),Be=this.localClippingEnabled,Le=K.init(this.clippingPlanes,Be),R=mt.get(T,x.length),R.init(),x.push(R),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let wt=A.xr.getDepthSensingMesh();wt!==null&&mc(wt,O,-1/0,A.sortObjects)}mc(T,O,0,A.sortObjects),R.finish(),L!==null&&L.updateLights(E.state.lightsArray),A.sortObjects===!0&&R.sort(nt,Nt),le=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,le&&U.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Le===!0&&K.beginShadows();let V=E.state.shadowsArray;if(ft.render(V,T,O),Le===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let wt=R.opaque,pt=R.transmissive;if(E.setupLights(),O.isArrayCamera){let vt=O.cameras;if(pt.length>0)for(let Ct=0,qt=vt.length;Ct<qt;Ct++){let ie=vt[Ct];xu(wt,pt,T,ie)}le&&U.render(T);for(let Ct=0,qt=vt.length;Ct<qt;Ct++){let ie=vt[Ct];_u(R,T,ie,ie.viewport)}}else pt.length>0&&xu(wt,pt,T,O),le&&U.render(T),_u(R,T,O)}j!==null&&k===0&&(Wt.updateMultisampleRenderTarget(j),Wt.updateRenderTargetMipmap(j)),H&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),ut.resetDefaultState(),X=-1,tt=null,M.pop(),M.length>0?(E=M[M.length-1],Wt.setTextureUnits(E.state.textureUnits),Le===!0&&K.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,L!==null&&L.renderEnd()};function mc(T,O,q,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let wt=O.isArrayCamera?Oe:Ft;if(!T.frustumCulled||T.intersectsFrustum(wt)){H&&ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(rt);let pt=at.update(T),vt=T.material;vt.visible&&R.push(T,pt,vt,q,ne.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let wt=O.isArrayCamera?Oe:Ft;if(!T.frustumCulled||T.intersectsFrustum(wt)){let pt=at.update(T),vt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ne.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),ne.copy(pt.boundingSphere.center)),ne.applyMatrix4(T.matrixWorld).applyMatrix4(rt)),Array.isArray(vt)){let Ct=pt.groups;for(let qt=0,ie=Ct.length;qt<ie;qt++){let At=Ct[qt],se=vt[At.materialIndex];se&&se.visible&&R.push(T,pt,se,q,ne.z,At,O)}}else vt.visible&&R.push(T,pt,vt,q,ne.z,null,O)}}}let gt=T.children;for(let wt=0,pt=gt.length;wt<pt;wt++)mc(gt[wt],O,q,H)}function _u(T,O,q,H){let{opaque:V,transmissive:gt,transparent:wt}=T;E.setupLightsView(q),Le===!0&&K.setGlobalState(A.clippingPlanes,q),H&&ct.viewport(st.copy(H)),V.length>0&&Ha(V,O,q),gt.length>0&&Ha(gt,O,q),wt.length>0&&Ha(wt,O,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function xu(T,O,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let At=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:At?Wn:yn,minFilter:xi,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let gt=E.state.transmissionRenderTarget[H.id],wt=H.viewport||st;gt.setSize(wt.z*A.transmissionResolutionScale,wt.w*A.transmissionResolutionScale);let pt=A.getRenderTarget(),vt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(gt),A.getClearColor($),_t=A.getClearAlpha(),_t<1&&A.setClearColor(16777215,.5),A.clear(),le&&U.render(q);let qt=A.toneMapping;A.toneMapping=jn;let ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Le===!0&&K.setGlobalState(A.clippingPlanes,H),Ha(T,q,H),Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt),te.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let se=0,ze=O.length;se<ze;se++){let Ee=O[se],{object:ve,geometry:rn,material:Rt,group:un}=Ee;if(Rt.side===Ge&&ve.layers.test(H.layers)){let de=Rt.side;Rt.side=tn,Rt.needsUpdate=!0,yu(ve,q,H,rn,Rt,un),Rt.side=de,Rt.needsUpdate=!0,At=!0}}At===!0&&(Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt))}A.setRenderTarget(pt,vt,Ct),A.setClearColor($,_t),ie!==void 0&&(H.viewport=ie),A.toneMapping=qt}function Ha(T,O,q){let H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){let wt=T[V],{object:pt,geometry:vt,group:Ct}=wt,qt=wt.material;qt.allowOverride===!0&&H!==null&&(qt=H),pt.layers.test(q.layers)&&yu(pt,O,q,vt,qt,Ct)}}function yu(T,O,q,H,V,gt){L!==null&&V.isNodeMaterial&&L.setObject(T,V),T.onBeforeRender(A,O,q,H,V,gt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,O,q,H,T,gt),V.transparent===!0&&V.side===Ge&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,A.renderBufferDirect(q,O,H,V,T,gt),V.side=Fi,V.needsUpdate=!0,A.renderBufferDirect(q,O,H,V,T,gt),V.side=Ge):A.renderBufferDirect(q,O,H,V,T,gt),T.onAfterRender(A,O,q,H,V,gt)}function vu(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function xr(T,O,q){O.isScene!==!0&&(O=oe);let H=Bt.get(T),V=E.state.lights,gt=E.state.shadowsArray,wt=V.state.version,pt=et.getParameters(T,V.state,gt,O,q,E.state.lightProbeGridArray),vt=et.getProgramCacheKey(pt),Ct=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=I.get(T.envMap||H.environment,qt),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",_e),Ct=new Map,H.programs=Ct,H.programVariants=new Map);let ie=Ct.get(vt);if(ie!==void 0){if(H.currentProgram===ie&&H.lightsStateVersion===wt)return Su(T,pt),ie}else pt.uniforms=et.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,q,pt),T.onBeforeCompile(pt,A),ie=et.acquireProgram(pt,vt),Ct.set(vt,ie),H.uniforms=pt.uniforms;let At=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=K.uniform),Su(T,pt),H.needsLights=Dp(T),H.lightsStateVersion=wt,H.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=vu(E.state.lightProbeGridArray),H.currentProgram=ie,H.uniformsList=null,ie}function Pp(T,O,q,H,V){let gt=Bt.get(T),wt=gt.currentProgram.id+","+H+","+V,pt=gt.programVariants.get(wt);return pt===void 0?(pt=xr(T,O,q),gt.programVariants.set(wt,pt)):(gt.currentProgram=pt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=V),pt}function Mu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=er.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Su(T,O){let q=Bt.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Ip(T,O,q,H,V){O.isScene!==!0&&(O=oe),Wt.resetTextureUnits();let gt=O.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,pt=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:re.workingColorSpace,vt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ct=I.get(H.envMap||wt,vt),qt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ie=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,ze=!!q.morphAttributes.color,Ee=jn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=ve!==void 0?ve.length:0,Rt=Bt.get(H),un=E.state.lights;if(Le===!0&&(Be===!0||T!==tt)){let Pe=T===tt&&H.id===X;K.setState(H,T,Pe)}let de=!1,ji=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==un.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Ct||H.fog===!0&&Rt.fog!==gt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==qt||Rt.vertexTangents!==ie||Rt.morphTargets!==At||Rt.morphNormals!==se||Rt.morphColors!==ze||Rt.morphTargetsCount!==rn||Rt.numLightProbeGrids!==vu(E.state.lightProbeGridArray)?de=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==Ee)&&(ji=!0):(de=!0,Rt.__version=H.version);let an=Rt.currentProgram;(de===!0||ji===!0)&&(an=ji===!0?Pp(H,O,V,pt,Ee):xr(H,O,V),L&&H.isNodeMaterial&&L.onUpdateProgram(H,an,Rt));let Ga=!1,Ei=!1,ts=!1,ce=an.getUniforms(),Ke=Rt.uniforms;if(ct.useProgram(an.program)&&(Ga=!0,Ei=!0,ts=!0),H.id!==X&&(X=H.id,Ei=!0),Ga||tt!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(B,"projectionMatrix",T.projectionMatrix),ce.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ye=ce.map.cameraPosition;Ye!==void 0&&Ye.setValue(B,Ht.setFromMatrixPosition(T.matrixWorld)),fe.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,Ei=!0,ts=!0)}if(Rt.needsLights&&(un.state.sunShadowMap.length>0&&ce.setValue(B,"sunShadowMap",un.state.sunShadowMap,Wt),un.state.directionalShadowMap.length>0&&ce.setValue(B,"directionalShadowMap",un.state.directionalShadowMap,Wt),un.state.spotShadowMap.length>0&&ce.setValue(B,"spotShadowMap",un.state.spotShadowMap,Wt),un.state.pointShadowMap.length>0&&ce.setValue(B,"pointShadowMap",un.state.pointShadowMap,Wt)),V.isSkinnedMesh){ce.setOptional(B,V,"bindMatrix"),ce.setOptional(B,V,"bindMatrixInverse");let Pe=V.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ce.setValue(B,"boneTexture",Pe.boneTexture,Wt))}V.isBatchedMesh&&(ce.setOptional(B,V,"batchingTexture"),ce.setValue(B,"batchingTexture",V._matricesTexture,Wt),ce.setOptional(B,V,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",V._indirectTexture,Wt),ce.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",V._colorsTexture,Wt));let Un=q.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Q.update(V,q,an),(Ei||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ce.setValue(B,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Ke.envMapIntensity.value=O.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=cy()),Ei){if(ce.setValue(B,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&Lp(Ke,ts),gt&&H.fog===!0&&ht.refreshFogUniforms(Ke,gt),ht.refreshMaterialUniforms(Ke,H,Y,Dt,E.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Pe=y,Ye=0;for(let ai of E.state.lightProbeGridArray)ai.texture!==null&&(Pe.textures[Ye]=ai.texture,Pe.min[Ye]=ai.boundingBox.min,Pe.max[Ye]=ai.boundingBox.max,Pe.resolution[Ye]=ai.resolution,Ye++);for(let ai in Pe)Pe[ai].length=Ye;Ke.probesSH.value=Pe.textures,Ke.probesMin.value=Pe.min,Ke.probesMax.value=Pe.max,Ke.probesResolution.value=Pe.resolution}er.upload(B,Mu(Rt),Ke,Wt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(er.upload(B,Mu(Rt),Ke,Wt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(B,"center",V.center),ce.setValue(B,"modelViewMatrix",V.modelViewMatrix),ce.setValue(B,"normalMatrix",V.normalMatrix),ce.setValue(B,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Pe=H.uniformsGroups;for(let Ye=0,ai=Pe.length;Ye<ai;Ye++){let Eu=Pe[Ye];It.update(Eu,an),It.bind(Eu,an)}}return an}function Lp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Dp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,O,q){let H=Bt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=O,Bt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=Bt.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){j=T,W=O,k=q;let H=null,V=!1,gt=!1;if(T){let pt=Bt.get(T);if(pt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(B.FRAMEBUFFER,pt.__webglFramebuffer),st.copy(T.viewport),bt.copy(T.scissor),kt=T.scissorTest,ct.viewport(st),ct.scissor(bt),ct.setScissorTest(kt),X=-1;return}else if(pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Wt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(pt.__boundDepthTexture!==qt){if(qt!==null&&Bt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let vt=T.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(gt=!0);let Ct=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[O])?H=Ct[O][q]:H=Ct[O],V=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?H=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?H=Ct[q]:H=Ct,st.copy(T.viewport),bt.copy(T.scissor),kt=T.scissorTest}else st.copy(Mt).multiplyScalar(Y).floor(),bt.copy(Tt).multiplyScalar(Y).floor(),kt=Xt;if(q!==0&&(H=N),ct.bindFramebuffer(B.FRAMEBUFFER,H)&&ct.drawBuffers(T,H),ct.viewport(st),ct.scissor(bt),ct.setScissorTest(kt),V){let pt=Bt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,q)}else if(gt){let pt=O;for(let vt=0;vt<T.textures.length;vt++){let Ct=Bt.get(T.textures[vt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,q,pt)}}else if(T!==null&&q!==0){let pt=Bt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,q)}X=-1};function bu(T){let O=Bt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=fe.textureFormatReadable(T.format),O.__typeReadable=fe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,H,V,gt,wt,pt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt],Array.isArray(vt)&&(vt=vt[0])),vt){ct.bindFramebuffer(B.FRAMEBUFFER,vt);try{let Ct=T.textures[pt],qt=Ct.format,ie=Ct.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let At=bu(Ct);if(At.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&q>=0&&q<=T.height-V&&B.readPixels(O,q,H,V,lt.convert(qt),lt.convert(ie),gt)}finally{let Ct=j!==null?Bt.get(j).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,H,V,gt,wt,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt],Array.isArray(vt)&&(vt=vt[0])),vt)if(O>=0&&O<=T.width-H&&q>=0&&q<=T.height-V){ct.bindFramebuffer(B.FRAMEBUFFER,vt);let Ct=T.textures[pt],qt=Ct.format,ie=Ct.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let At=bu(Ct);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),B.readPixels(O,q,H,V,lt.convert(qt),lt.convert(ie),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ze=j!==null?Bt.get(j).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,ze);let Ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zf(B,Ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(se),B.deleteSync(Ee),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let H=Math.pow(2,-q),V=Math.floor(T.image.width*H),gt=Math.floor(T.image.height*H),wt=O!==null?O.x:0,pt=O!==null?O.y:0;Wt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,wt,pt,V,gt),ct.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,H=null,V=0,gt=0){let wt,pt,vt,Ct,qt,ie,At,se,ze,Ee=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(q!==null)wt=q.max.x-q.min.x,pt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,qt=q.min.y,ie=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-V);wt=Math.floor(Ee.width*ce),pt=Math.floor(Ee.height*ce),T.isDataArrayTexture?vt=Ee.depth:T.isData3DTexture?vt=Math.floor(Ee.depth*ce):vt=1,Ct=0,qt=0,ie=0}H!==null?(At=H.x,se=H.y,ze=H.z):(At=0,se=0,ze=0);let ve=lt.convert(O.format),rn=lt.convert(O.type),Rt;O.isData3DTexture?(Wt.setTexture3D(O,0),Rt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Wt.setTexture2DArray(O,0),Rt=B.TEXTURE_2D_ARRAY):(Wt.setTexture2D(O,0),Rt=B.TEXTURE_2D),ct.activeTexture(B.TEXTURE0),ct.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ct.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ct.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let un=ct.getParameter(B.UNPACK_ROW_LENGTH),de=ct.getParameter(B.UNPACK_IMAGE_HEIGHT),ji=ct.getParameter(B.UNPACK_SKIP_PIXELS),an=ct.getParameter(B.UNPACK_SKIP_ROWS),Ga=ct.getParameter(B.UNPACK_SKIP_IMAGES);ct.pixelStorei(B.UNPACK_ROW_LENGTH,Ee.width),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee.height),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,Ct),ct.pixelStorei(B.UNPACK_SKIP_ROWS,qt),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,ie);let Ei=T.isDataArrayTexture||T.isData3DTexture,ts=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ce=Bt.get(T),Ke=Bt.get(O),Un=Bt.get(ce.__renderTarget),Pe=Bt.get(Ke.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Un.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ye=0;Ye<vt;Ye++)Ei&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,V,ie+Ye),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(O).__webglTexture,gt,ze+Ye)),B.blitFramebuffer(Ct,qt,Ct+wt,qt+pt,At,se,At+wt,se+pt,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Bt.has(T)){let ce=Bt.get(T),Ke=Bt.get(O);ct.bindFramebuffer(B.READ_FRAMEBUFFER,P),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Un=0;Un<vt;Un++)Ei?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ce.__webglTexture,V,ie+Un):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ce.__webglTexture,V),ts?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.__webglTexture,gt,ze+Un):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ke.__webglTexture,gt),V!==0?B.blitFramebuffer(Ct,qt,Ct+wt,qt+pt,At,se,At+wt,se+pt,B.COLOR_BUFFER_BIT,B.NEAREST):ts?B.copyTexSubImage3D(Rt,gt,At,se,ze+Un,Ct,qt,wt,pt):B.copyTexSubImage2D(Rt,gt,At,se,Ct,qt,wt,pt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Rt,gt,At,se,ze,wt,pt,vt,ve,rn,Ee.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,gt,At,se,ze,wt,pt,vt,ve,Ee.data):B.texSubImage3D(Rt,gt,At,se,ze,wt,pt,vt,ve,rn,Ee):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,At,se,wt,pt,ve,rn,Ee.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,At,se,Ee.width,Ee.height,ve,Ee.data):B.texSubImage2D(B.TEXTURE_2D,gt,At,se,wt,pt,ve,rn,Ee);ct.pixelStorei(B.UNPACK_ROW_LENGTH,un),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,ji),ct.pixelStorei(B.UNPACK_SKIP_ROWS,an),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,Ga),gt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),ct.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){W=0,k=0,j=null,ct.reset(),ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Ad="data:image/png;base64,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";var Zt=i=>document.getElementById(i),Nn={get(i){try{return+localStorage.getItem(i)||0}catch{return 0}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},dr=new ql({canvas:Zt("c"),antialias:!0,powerPreference:"high-performance"});dr.localClippingEnabled=!0;dr.setPixelRatio(Math.min(devicePixelRatio||1,1.5));var Fe=new zr,pe=new dn(65,1,.5,900),qd=[{name:"Piz Signun",slope:.34,bump:9,fog:[15323340,75,215],sky:["#24386b","#b78ca6","#e9d0cc"],hemi:[15660287,9213380,2.1],sun:[16768944,1.7],sp:[-60,26,-46],mt:1,cv:.55,snow:16186111,shade:11124712,wall:6972536,stone:5988729,kick:.65,bands:[.4,.7,.82],fo:.85,fs:.14,fall:1,wind:0,spark:.8},{name:"Glatscher",slope:.42,bump:12,fog:[14019831,95,235],sky:["#1668c4","#6fb4e8","#d5ecf7"],hemi:[16777215,8369878,1.9],sun:[16774877,2.1],sp:[-46,48,-34],mt:.75,cv:.3,snow:16777215,shade:8376552,wall:4166584,stone:7324637,kick:.75,bands:[.5,.72,.9],ice:!0,fo:.3,fs:.1,fall:.45,wind:0,spark:1},{name:"Stippa khoga",slope:.78,bump:8,vmax:40,bare:!0,fog:[11845588,50,170],sky:["#3a4466","#8793ae","#b4bfd4"],hemi:[15922943,7173788,1.9],sun:[16770756,2.1],sp:[-52,34,-40],mt:1.6,cv:1,snow:16448767,shade:10466012,wall:4867672,stone:4606300,kick:.6,bands:[.55,1,1],big:!0,fo:.95,fs:.2,fall:2.2,wind:9,spark:0}],Ot=qd[0];Fe.fog=new Br(0,1,2);var ni={tm:{value:0},mt:{value:1},cv:{value:.5},top:{value:new Pt},mid:{value:new Pt},hor:{value:new Pt},sc:{value:new Pt},sd:{value:new F(0,.2,-1)}},ac=new Me(new Gn(700,24,14),new Pn({uniforms:ni,side:tn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,mid,hor,sc,sd;uniform float tm,mt,cv;varying vec3 vP;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec3 d=normalize(vP);float h=d.y;vec3 c=mix(hor,mid,smoothstep(0.,.3,h));c=mix(c,top,smoothstep(.22,.85,h));float s=max(dot(d,sd),0.);
c+=sc*(smoothstep(.9988,.9995,s)*1.5+pow(s,70.)*.55+pow(s,7.)*.2*(1.-clamp(h*1.5,0.,1.)));
if(h>.02){vec2 uv=d.xz/(h+.2)*1.5+vec2(tm*.01,tm*.004);float cl=smoothstep(.62-cv*.2,.85-cv*.15,fbm(uv))*smoothstep(.02,.2,h)*(1.-smoothstep(.55,.92,h));vec3 cc=mix(hor,vec3(1.),.55)+sc*.2*(1.-.5*cv);c=mix(c,cc,cl*.9);}
float az=atan(d.x,d.z);
float rA=(.04+.055*(.5+.5*sin(az*2.+.6))+.04*pow(1.-abs(sin(az*3.+2.1)),2.)+.025*pow(1.-abs(sin(az*7.+.4)),3.)+.01*abs(sin(az*19.)))*mt;
float rB=(.016+.025*(.5+.5*sin(az*4.+4.))+.02*pow(1.-abs(sin(az*5.+1.)),2.)+.008*abs(sin(az*13.)))*mt;
vec3 far=mix(hor,top*.55+mid*.2,.62);
float mA=1.-smoothstep(rA-.003,rA+.003,h);vec3 mc=mix(hor,far,smoothstep(-.02,rA*.95,h));mc=mix(mc,mix(mc,vec3(.97,.98,1.),.65),smoothstep(rA*.7,rA,h)*.7);c=mix(c,mc,mA*step(-.04,h));
float mB=1.-smoothstep(rB-.003,rB+.003,h);vec3 mc2=mix(hor,far*.78,smoothstep(-.02,rB*.95,h));c=mix(c,mc2,mB*step(-.04,h));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));ac.renderOrder=-10;ac.frustumCulled=!1;Fe.add(ac);Fe.background=null;function fy(){ni.top.value.set(Ot.sky[0]),ni.mid.value.set(Ot.sky[1]),ni.hor.value.set(Ot.sky[2]),ni.sc.value.setHex(Ot.sun[0]).multiplyScalar(.75),ni.mt.value=Ot.mt||1,ni.cv.value=Ot.cv==null?.5:Ot.cv;let i=qi.position;ni.sd.value.set(i.x,i.y*.5,i.z).normalize()}function Yd(){dr.setSize(innerWidth,innerHeight,!1),pe.aspect=innerWidth/innerHeight,pe.updateProjectionMatrix()}addEventListener("resize",Yd);Yd();var tc=new la;Fe.add(tc);var qi=new ua;qi.position.set(-60,50,-30);Fe.add(qi);var sn={dx:.9,dz:.45,lf:1.5,a:0};function dy(){let i=qi.position,t=Math.hypot(i.x,i.z);sn.dx=-i.x/t,sn.dz=-i.z/t,sn.lf=Math.min(2.6,t/i.y),sn.a=Math.atan2(-sn.dz,sn.dx)}var Zd=7,ae=(i,t,e=0)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7+Zd*13.13)*43758.5453;return n-Math.floor(n)};function Yn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=ae(e,n),o=ae(e+1,n),l=ae(e,n+1),c=ae(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var Ms=130,Ss=110,gs=[];function Ji(i){for(;gs.length<=i;){let t=gs.length,e=ae(t,77,1),n=gs[t-1],s=e<Ot.bands[0]?{cliff:!0,h:8+ae(t,77,2)*5,len:3}:e<Ot.bands[1]?{cliff:!1,h:12+ae(t,77,3)*6,len:30}:e<Ot.bands[2]?{cliff:!1,gorge:!0,h:42+ae(t,77,3)*10,len:90}:{cliff:!1,h:0,len:1};s.before=n?n.before+n.h:0,gs.push(s)}return gs[i]}var _r=(i,t)=>Ss+t*Ms+Yn(i/28,t*7+.5)*14-7;function py(i,t){let e=-t,n=Math.floor((e-Ss+12)/Ms);if(n<0)return 0;let s=Ji(n),r=Math.max(0,Math.min(1,(e-_r(i,n))/s.len));return s.cliff||(r=r*r*(3-2*r)),s.before+s.h*r}function wa(i,t,e){let n=-t,s=Math.round((n-Ss)/Ms);if(s<0)return!1;let r=Ji(s),a=_r(i,s);return r.h>0&&n>a-e&&n<a+r.len+e}var Rd=100,my=26,Hh=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Dn(i,t){let e={v:0,c:i},n=-t,s=Math.floor((n-Ss+12)/Ms);if(s<0||!Ji(s).gorge)return e;let r=(n-_r(i,s))/Ji(s).len,a=Hh((r+.05)/.3)*Hh((1.2-r)/.35),o=Math.floor((i-14)/Rd);if(a<=0)return e;for(let l=o;l<=o+1;l++){let c=l*Rd+14+(Yn(n/110,l*3+.5)-.5)*56,h=Math.abs(i-c);if(h>13)continue;let u=my*Hh((13-h)/6)*a;u>e.v&&(e={v:u,c})}return e}var Aa=(i,t,e)=>Dn(i,t).v>1||Dn(i-e,t).v>1||Dn(i+e,t).v>1,hn=(i,t)=>t*Ot.slope+Yn(i/34,t/34)*Ot.bump+Yn(i/13,t/13)*2.2-5.6-py(i,t)-Dn(i,t).v,he=48;var Tn=new Map;function gy(i,t){let e={trees:[],rocks:[],out:[],kick:null,cake:null,hut:null,ibex:[]},n=i*he,s=t*he,r=Math.abs(n+he/2)<he&&s>-he*2;!r&&ae(i,t,1)<Ot.kick&&!wa(n+24,s+34,26)&&!Aa(n+24,s+34,22)&&(e.kick={x:n+10+ae(i,t,2)*28,z:s+34+ae(i,t,3)*8,...Ot.big?{len:24,w:11,h:7+ae(i,t,4)*3}:{len:12,w:6.5,h:3.2+ae(i,t,4)*1.8}});let a=(o,l,c)=>e.kick&&Math.abs(o-e.kick.x)<e.kick.w+c&&l<e.kick.z+10&&l>e.kick.z-42;if(!Ot.bare&&Yn(i*.9+40,t*.9)>.45)for(let o=0;o<4;o++){let l=n+ae(i,t,10+o)*he,c=s+ae(i,t,40+o)*he;!a(l,c,3)&&!wa(l,c,6)&&!Aa(l,c,3)&&!(r&&Math.abs(l)<14)&&e.trees.push({x:l,z:c,s:.8+ae(i,t,70+o)*.8,v:Math.floor(ae(i,t,150+o)*3)%3})}for(let o=0;o<3;o++){let l=n+ae(i,t,100+o)*he,c=s+ae(i,t,110+o)*he;!Ot.bare&&!r&&ae(i,t,120+o)<.5&&!a(l,c,2)&&!wa(l,c,8)&&!Aa(l,c,3)&&e.rocks.push({x:l,z:c,s:.7+ae(i,t,130+o)*.6,v:Math.floor(ae(i,t,160+o)*3)%3})}for(let o=0;o<(Ot.bare?6:3);o++){let l=n+ae(i,t,300+o)*he,c=s+ae(i,t,310+o)*he;!r&&ae(i,t,320+o)<(Ot.bare?.85:.55)&&!a(l,c,2)&&!wa(l,c,4)&&!Aa(l,c,3)&&e.out.push({x:l,z:c,s:.22+ae(i,t,330+o)*.42,v:Math.floor(ae(i,t,340+o)*3)%3})}if(i===-1&&t===-1&&(e.hut={x:-12,z:-8}),!r&&ae(i,t,200)<.3){let o=n+4+ae(i,t,201)*(he-8),l=s+4+ae(i,t,202)*(he-8);!a(o,l,4)&&!wa(o,l,6)&&!Aa(o,l,4)&&(e.ibex=[...Array(ae(i,t,205)<.4?2:1)].map((c,h)=>({x:o+h*2.6,z:l+h*1.2,s:.9+ae(i,t,203+h)*.3,ry:ae(i,t,204)*6.28})))}if(ae(i,t,5)<.45){let o=e.kick;e.cake=o?{x:o.x,z:o.z-o.len-10,h:7,key:i+","+t}:{x:n+8+ae(i,t,6)*32,z:s+8+ae(i,t,7)*32,h:1,key:i+","+t}}return e}function Jd(i,t,e){let n=i.z-e,s=Math.abs(t-i.x);if(n<0||n>i.len||s>i.w/2)return 0;let r=n/i.len;return i.h*r*r}function be(i,t){let e=hn(i,t),n=Math.floor(i/he),s=Math.floor(t/he);for(let r=s;r<=s+1;r++){let a=Tn.get(n+","+r);a&&a.o.kick&&(e+=Jd(a.o.kick,i,t))}return e}var jt=(i,t)=>new Qn({color:i,flatShading:!0,...t}),_y=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#f4f4f4",t.fillRect(0,0,256,256);let e=12345,n=()=>(e=e*16807%2147483647)/2147483647,s=a=>{for(let o of[0,-256])for(let l of[0,-256])a(o,l)};for(let a=0;a<2600;a++){let o=n()*256,l=n()*256,c=.6+n()*1.8,h=n()<.5?0:255;t.fillStyle="rgba("+h+","+h+","+h+","+(.05+n()*.07)+")",s((u,f)=>{t.beginPath(),t.arc(o+u,l+f,c,0,7),t.fill()})}for(let a=0;a<70;a++){let o=n()*256,l=n()*256,c=18+n()*40,h=1.6+n()*1.2;t.fillStyle="rgba(200,215,235,"+(.06+n()*.06)+")",s((u,f)=>{t.beginPath(),t.ellipse(o+u,l+f,c,h,0,0,7),t.fill()})}let r=new Hn(i);return r.wrapS=r.wrapT=Ws,r.colorSpace=Je,r.anisotropy=4,r})(),xy=new Qn({vertexColors:!0,side:Ge}),yy=new Qn({vertexColors:!0,map:_y}),vy=jt(2053446),My=jt(15923199),Sy=jt(4928292),by=jt(5988729),$d=jt(16054268,{side:Ge,vertexColors:!0}),Ey=jt(15230524,{side:Ge}),Ab=jt(15318378,{emissive:5913096}),Rb=jt(12154671,{emissive:2758404}),Kd=jt(10477808,{emissive:866890}),Cb=jt(9204312),Pb=jt(14866107),Ib=jt(2759442),Lb=jt(16767370,{emissive:16756800}),Db=jt(7031346),en=new Ce(1,1,1),Nb=new xn(0,1,1,4).rotateY(Math.PI/4),ru={value:5.6};for(let i of[vy,My,Sy,Kd])i.onBeforeCompile=t=>{t.uniforms.nearCut=ru,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float nearCut;
void main() {
 if(vViewPosition.z<nearCut) discard;`)};var Cd=new _i(1,1).rotateX(-Math.PI/2),Ub=new os(1.5,2.4,7),Fb=new os(.75,1.1,7),Ty=new xn(.25,.3,1.2,6),Ob=new jr(1,0),wy=new os(1,5,5),Bb=new xn(.8,.8,.45,3),zb=new xn(.85,.85,.18,3),ir=new He,Qd=[],Ay=[],Pd=0;function Ry(i){let t=new je;t.colorSpace=Je,t.anisotropy=4,Pd++;let e=new Image;return e.onload=()=>{if(t.image=e,t.needsUpdate=!0,--Pd===0)for(let n of Qd)n.visible=!0},e.src=i,t}var Vi=Math.PI*2,ri=i=>{let t=Math.sin(i*12.9898+4.1)*43758.5453;return t-Math.floor(t)},Yt=i=>new Pt(i);function za(i){let t=[],e=[];i((r,a,o,l)=>{t.push(r[0],r[1],r[2],a[0],a[1],a[2],o[0],o[1],o[2]);for(let c=0;c<3;c++)e.push(l.r,l.g,l.b)});let s=new we;return s.setAttribute("position",new Kt(t,3)),s.setAttribute("color",new Kt(e,3)),s.computeVertexNormals(),s}function La(i,t,e,n,s,r,a,o,l,c,h){c=c||1;for(let u=0;u<r;u++){let f=u/r*Vi,d=(u+1)/r*Vi,g=Math.cos(f),v=Math.sin(f),m=Math.cos(d),p=Math.sin(d),_=[n*g*c,t,n*v*c],w=[n*m*c,t,n*p*c],y=[s*g*c,t+e,s*v*c],R=[s*m*c,t+e,s*p*c],E=a.clone().multiplyScalar(1+(ri(l+u*3.7)-.5)*o*2);i(_,y,R,E),i(_,R,w,E),h&&i([0,t,0],w,_,a.clone().multiplyScalar(.5))}}function Cy(i){let t=[1,1.22,.84][i];return za(e=>{let n=Yt(2318925),s=Yt(16054527),r=Yt(12047349);La(e,0,1.15,.3,.24,6,Yt(6964006),.12,1,1),[[.95,1.75,1.55,.52],[2.2,1.5,1.2,.4],[3.35,1.3,.85,.28]].forEach(([o,l,c,h],u)=>{if(La(e,o,l,c,h,8,n.clone().multiplyScalar(1-.05*u),.14,10+u*20,t,!0),i===0){let d=v=>.42+.1*Math.sin(v*1.7+u*2.3),g=v=>(c+(h-c)*v)*1.035*t;for(let v=0;v<16;v++){let m=v/16*Vi,p=(v+1)/16*Vi,_=d(v),w=d(v+1),y=g(_),R=g(w),E=h*1.035*t,x=(v<16/2?s:r).clone().multiplyScalar(.96+ri(v+u*9)*.08),M=[y*Math.cos(m),o+l*_,y*Math.sin(m)],C=[R*Math.cos(p),o+l*w,R*Math.sin(p)],A=[E*Math.cos(m),o+l,E*Math.sin(m)],D=[E*Math.cos(p),o+l,E*Math.sin(p)];e(M,A,D,x),e(M,D,C,x)}}});let a=6;for(let o=0;o<a;o++){let l=o/a*Vi,c=(o+1)/a*Vi,h=.5*t;e([h*Math.cos(l),4.4,h*Math.sin(l)],[0,5.6,0],[h*Math.cos(c),4.4,h*Math.sin(c)],(o<3?s:r).clone().multiplyScalar(.97+ri(o)*.05))}})}function Gh(i,t,e,n,s){let r=new na(1,1).toNonIndexed(),a=r.attributes.position,o=(d,g,v)=>ri(Math.round(d*40)*1.7+Math.round(g*40)*3.1+Math.round(v*40)*5.3+s);for(let d=0;d<a.count;d++){let g=a.getX(d),v=a.getY(d),m=a.getZ(d),p=1+(o(g,v,m)-.5)*.5;a.setXYZ(d,g*p*i,Math.max(v*p*t,-.55*t),m*p*e)}r.computeVertexNormals();let l=r.attributes.normal,c=new Float32Array(a.count*3),h=new Pt,u=Yt(2501942),f=Yt(9413813);for(let d=0;d<a.count;d+=3){let g=l.getY(d),v=l.getX(d),m=ri(d*1.3+s);h.copy(u).lerp(f,Math.min(1,Math.max(0,g*.55+.45))).multiplyScalar(.9+m*.2),n&&g>.5&&h.set(v>0?12047349:16054527);for(let p=0;p<3;p++)c[(d+p)*3]=h.r,c[(d+p)*3+1]=h.g,c[(d+p)*3+2]=h.b}return r.setAttribute("color",new Ne(c,3)),r}var Gi=new Qn({vertexColors:!0,flatShading:!0,side:Ge});Gi.onBeforeCompile=i=>{i.uniforms.nearCut=ru,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float nearCut;
void main() {
 if(vViewPosition.z<nearCut) discard;`)};function sr(i,t,e,n,s,r){let a=[],o=t.length;for(let c=0;c<o;c++){let h=t[Math.max(0,c-1)].c,u=t[Math.min(o-1,c+1)].c,f=u[0]-h[0],d=u[1]-h[1],g=u[2]-h[2],v=Math.hypot(f,d,g)||1;f/=v,d/=v,g/=v;let m=d,p=-f;p<0&&(m=-m,p=-p);let _=Math.hypot(m,p)||1;m/=_,p/=_;let w=[];for(let y=0;y<e;y++){let R=y/e*Vi,E=Math.cos(R)*t[c].a,x=Math.sin(R)*t[c].b;w.push([t[c].c[0]+E*m,t[c].c[1]+E*p,t[c].c[2]+x])}a.push({R:w,uy:p})}for(let c=0;c<o-1;c++)for(let h=0;h<e;h++){let u=(h+1)%e,f=Math.cos((h+.5)/e*Vi)*a[c].uy,d=n(c/(o-1),f,c*31+h);i(a[c].R[h],a[c+1].R[h],a[c+1].R[u],d),i(a[c].R[h],a[c+1].R[u],a[c].R[u],d)}let l=(c,h)=>{if(!h)return;let u=a[c].R;for(let f=0;f<e;f++)i(t[c].c,u[f],u[(f+1)%e],h)};l(0,s),l(o-1,r)}function Py(){return za(i=>{let t=(u,f)=>Yt(u).multiplyScalar(.93+ri(f*3.1+7)*.14);sr(i,[{c:[-.82,1.12,0],a:.2,b:.15},{c:[-.55,1.12,0],a:.31,b:.24},{c:[-.1,1.06,0],a:.34,b:.27},{c:[.3,1.1,0],a:.37,b:.26},{c:[.62,1.16,0],a:.3,b:.2}],8,(u,f,d)=>f<-.45?t(13811872,d):f>.55?t(7231551,d):t(9270872,d),t(7231551,1),t(9270872,2)),i([-.8,1.2,.1],[-.85,1,0],[-.8,1.2,-.1],t(13811872,5)),sr(i,[{c:[.5,1.2,0],a:.25,b:.2},{c:[.76,1.45,0],a:.17,b:.14},{c:[.93,1.66,0],a:.13,b:.11}],8,(u,f,d)=>t(f<-.3?10784107:9797727,d)),sr(i,[{c:[.93,1.68,0],a:.13,b:.105},{c:[1.1,1.66,0],a:.105,b:.088},{c:[1.27,1.55,0],a:.07,b:.056},{c:[1.34,1.5,0],a:.05,b:.042}],8,(u,f,d)=>u>.8?t(3815998,d):f<-.2||u>.55?t(12099708,d):t(9270872,d),null,t(3026483,3)),i([1.2,1.5,0],[1.24,1.36,0],[1.14,1.5,0],t(4864556,8)),i([1.2,1.5,.02],[1.24,1.36,0],[1.2,1.5,-.02],t(4864556,9));for(let u of[-1,1]){i([1.05,1.71,u*.08],[.92,1.71,u*.08],[.97,1.86,u*.25],t(8020810,10)),i([1.05,1.71,u*.08],[.97,1.64,u*.1],[.97,1.86,u*.25],t(12098680,11)),i([.92,1.71,u*.08],[.97,1.64,u*.1],[.97,1.86,u*.25],t(5915957,12)),i([1.12,1.72,u*.092],[1.17,1.72,u*.09],[1.15,1.68,u*.088],Yt(2759700));let f=[],d=.62,g=.98,v=1.74;for(let m=0;m<=13;m++){let p=m/13,_=p*1.8,w=.075*(1-p)+.01*p,y=m%2?.84:1;f.push({c:[g+d*(Math.cos(_)-1),v+d*Math.sin(_),u*(.07+.13*p*p)],a:w*1.15*y,b:w*.85*y})}sr(i,f,6,(m,p,_)=>t(Math.floor(m*13)%2?15655881:14471090,_),t(9270872,13),Yt(15655881))}let h=[[.5,.15,[[.5,1.1],[.5,.58],[.52,.2],[.53,.05]],[.12,.08,.055,.052]],[-.62,.16,[[-.6,1.06],[-.72,.64],[-.62,.34],[-.58,.05]],[.17,.09,.055,.054]]];for(let[,u,f,d]of h)for(let g of[-1,1]){let v=f.map(([m,p],_)=>({c:[m,p,g*u],a:d[_],b:d[_]*.92}));sr(i,v,6,(m,p,_)=>m>.85?t(2829363,_):m>.35?t(5915184,_):t(9270872,_),null,Yt(2829363))}sr(i,[{c:[-.8,1.2,0],a:.06,b:.045},{c:[-.9,1.08,0],a:.04,b:.035}],5,(u,f,d)=>t(3812384,d),null,t(3812384,2))})}var Iy=Py(),Ly=[0,1,2].map(Cy),Id=[Gh(1.4,.85,1.1,!1,1),Gh(.95,1.5,.9,!1,2),Gh(1.3,1,1.15,!0,3)],Dy=1.041,au=new Js({map:Ry(Ad),alphaTest:.5});au.visible=!1;Qd.push(au);function rr(i,t,e,n){if(!e.length)return null;let s=new Yr(i,t,e.length);return e.forEach((r,a)=>{ir.position.set(0,0,0),ir.rotation.set(0,0,0),ir.scale.set(1,1,1),n(r,ir),ir.updateMatrix(),s.setMatrixAt(a,ir.matrix)}),s.computeBoundingSphere(),s}function Ny(i){let t=[],e=[],s=(g,v)=>{let m=i.x+v*i.w/2,p=i.z-g*i.len;return[m,hn(m,p)+i.h*g*g+.06,p]},r=g=>[g[0],hn(g[0],g[2])-.3,g[2]],a=(g,v,m,p,_)=>{t.push(...g,...v,...m,...g,...m,...p);for(let w=0;w<6;w++)e.push(_[0],_[1],_[2])},o=[1,1,1],l=[.86,.92,1],c=[.74,.85,1],h=[.68,.77,.93],u=[.5,.6,.84],f=[-1,-.84,.84,1];for(let g=0;g<10;g++){let v=g/10,m=(g+1)/10,p=m>.89;for(let _=0;_<3;_++)a(s(v,f[_]),s(v,f[_+1]),s(m,f[_+1]),s(m,f[_]),_===1?p?c:o:p?c:l);for(let _ of[-1,1])a(s(v,_),s(m,_),r(s(m,_)),r(s(v,_)),h)}a(s(1,-1),s(1,1),r(s(1,1)),r(s(1,-1)),u);let d=new we;return d.setAttribute("position",new Kt(t,3)),d.setAttribute("color",new Kt(e,3)),d.computeVertexNormals(),d}function Uy(i){return za(t=>{let e=Yt(15230524),n=Yt(16184558),s=Yt(6964006),r=(l,c,h,u,f)=>{t(l,c,h,f),t(l,h,u,f)},a=(l,c)=>{let h=i.x+c*(i.w/2-.2),u=i.z-l*i.len;return[h,hn(h,u)+i.h*l*l+.06,u]},o=(l,c,h,u,f,d)=>{let g=[[l-f,h-f],[l+f,h-f],[l+f,h+f],[l-f,h+f]];for(let v=0;v<4;v++){let m=g[v],p=g[(v+1)%4];r([m[0],c,m[1]],[p[0],c,p[1]],[p[0],c+u,p[1]],[m[0],c+u,m[1]],d.clone().multiplyScalar(.85+v*.07))}r([l-f,c+u,h-f],[l+f,c+u,h-f],[l+f,c+u,h+f],[l-f,c+u,h+f],d.clone().multiplyScalar(1.1))};for(let l of[-1,1]){for(let g=0;g<10;g++){let v=g/10,m=(g+1)/10,p=a(v,l),_=a(m,l),w=(g%2?e:n).clone();r([p[0],p[1]+.28,p[2]],[_[0],_[1]+.28,_[2]],[_[0],_[1]+.86,_[2]],[p[0],p[1]+.86,p[2]],w),r([p[0],p[1]+.86,p[2]],[_[0],_[1]+.86,_[2]],[_[0],_[1]+.92,_[2]],[p[0],p[1]+.92,p[2]],Yt(2764598))}for(let g=0;g<=5;g++){let v=a(g/5,l);o(v[0],v[1]-.05,v[2],1.05,.06,s)}let h=i.x+l*(i.w/2+.35),u=i.z-i.len,f=hn(h,u)-.1,d=i.h+1.7;o(h,f,u,d,.07,s),t([h,f+d,u],[h,f+d-.55,u],[h+l*1,f+d-.28,u],e)}})}var Fy=za(i=>i([0,0,0],[0,-.55,0],[.85,-.27,0],Yt(15230524)));function Oy(i){let r=.18478260869565222,a=g=>3.5-r*(g+2.3),o=[2501425,2962233,3357249,2764854],l=[14195288,13339465,14722406],c=11053478,h=15397883,u=12440298,f=13931605,d=2304560;return za(g=>{let v=(M,C,A,D,L)=>{g(M,C,A,L),g(M,A,D,L)},m=(M,C,A)=>Yt(M).multiplyScalar((A||1)*(.93+ri(C*3.3+2)*.14));{let C=2.3499999999999996,A=-i,D=.3,L=Yt(c);v([-2.65,D,-C],[-2.65,D,C],[2.65,D,C],[2.65,D,-C],L.clone().multiplyScalar(1.08)),v([-2.65,A,C],[2.65,A,C],[2.65,D,C],[-2.65,D,C],L),v([2.65,A,C],[2.65,A,-C],[2.65,D,-C],[2.65,D,C],L.clone().multiplyScalar(.9)),v([2.65,A,-C],[-2.65,A,-C],[-2.65,D,-C],[2.65,D,-C],L.clone().multiplyScalar(.85)),v([-2.65,A,-C],[-2.65,A,C],[-2.65,D,C],[-2.65,D,-C],L.clone().multiplyScalar(.88))}let p=.3,_=Math.round(2*2.6/.26);for(let M=0;M<_;M++){let C=-2.6+M*2*2.6/_,A=C+2*2.6/_,D=(C+A)/2,L=D>.12&&D<2.4,N=L?m(l[M%3],M,1):m(o[M%4],M);v([C,p,2.3],[A,p,2.3],[A,2.65,2.3],[C,2.65,2.3],N)}for(let M=0;M<_;M++){let C=-2.6+M*2*2.6/_,A=C+2*2.6/_;v([A,p,-2.3],[C,p,-2.3],[C,3.5,-2.3],[A,3.5,-2.3],m(o[(M+1)%4],M+40))}let w=Math.round(2*2.3/.26);for(let M of[-1,1])for(let C=0;C<w;C++){let A=-2.3+C*2*2.3/w,D=A+2*2.3/w,L=(A+D)/2,N=M*2.6,P=M<0&&L>-1.6&&L<-.95,z=P?m(l[C%3],C+80):m(o[(C+2)%4],C+60),W=[N,p,A],k=[N,p,D],j=[N,a(D),D],X=[N,a(A),A];M>0?v(W,k,j,X,z):v(k,W,X,j,z)}let y=2.6+.42,R=2.3+.4,E=(M,C)=>a(M)+C,x=(M,C,A,D,L)=>{let N=y-A,P=R-A;v([-N,E(-P,C),-P],[-N,E(P,C),P],[N,E(P,C),P],[N,E(-P,C),-P],L),v([-N,E(P,M),P],[N,E(P,M),P],[N,E(P,C),P],[-N,E(P,C),P],D.clone().multiplyScalar(1.05)),v([N,E(-P,M),-P],[-N,E(-P,M),-P],[-N,E(-P,C),-P],[N,E(-P,C),-P],D.clone().multiplyScalar(.9)),v([N,E(P,M),P],[N,E(-P,M),-P],[N,E(-P,C),-P],[N,E(P,C),P],D.clone().multiplyScalar(.95)),v([-N,E(-P,M),-P],[-N,E(P,M),P],[-N,E(P,C),P],[-N,E(-P,C),-P],D.clone().multiplyScalar(.85)),v([-N,E(P,M),P],[-N,E(-P,M),-P],[N,E(-P,M),-P],[N,E(P,M),P],D.clone().multiplyScalar(.8))};x(0,.12,0,Yt(f),Yt(f).multiplyScalar(.8)),x(.12,.26,.03,Yt(d),Yt(d).multiplyScalar(1.1));{let A=[];for(let L=0;L<=4;L++){A.push([]);for(let N=0;N<=8;N++){let P=N/8,z=L/4,W=N===0||L===0||N===8||L===4,k=-y+.05+(2*y-.1)*P,j=-R+.05+(2*R-.1)*z,X=W?.34+(ri(N*7+L*13)-.5)*.1:.5+(ri(N*5+L*11+3)-.5)*.1;A[L].push([k,E(j,X),j])}}let D=(L,N,P)=>{let z=N[0]-L[0],W=N[1]-L[1],k=N[2]-L[2],j=P[0]-L[0],X=P[1]-L[1],tt=P[2]-L[2],st=W*tt-k*X,bt=k*j-z*tt,kt=z*X-W*j,$=Math.hypot(st,bt,kt)||1,_t=Math.abs(bt)/$;g(L,N,P,Yt(_t>.93?h:u).multiplyScalar(.97+ri(L[0]*9+L[2]*5)*.05))};for(let L=0;L<4;L++)for(let N=0;N<8;N++){let P=A[L][N],z=A[L][N+1],W=A[L+1][N+1],k=A[L+1][N];D(P,k,W),D(P,W,z)}for(let L=0;L<8;L++){let N=A[0][L],P=A[0][L+1],z=[P[0],P[1]-.14,P[2]],W=[N[0],N[1]-.14,N[2]];g(N,P,z,Yt(u)),g(N,z,W,Yt(u));let k=A[4][L],j=A[4][L+1],X=[j[0],j[1]-.14,j[2]],tt=[k[0],k[1]-.14,k[2]];g(k,X,j,Yt(u)),g(k,tt,X,Yt(u))}for(let L=0;L<4;L++){let N=A[L][0],P=A[L+1][0],z=[P[0],P[1]-.14,P[2]],W=[N[0],N[1]-.14,N[2]];g(N,z,P,Yt(u)),g(N,W,z,Yt(u));let k=A[L][8],j=A[L+1][8],X=[j[0],j[1]-.14,j[2]],tt=[k[0],k[1]-.14,k[2]];g(k,j,X,Yt(u)),g(k,X,tt,Yt(u))}}{let A=E(1.5,.5)-.05;La(g,A,.2,.22,.19,8,Yt(1382428),.08,5,1,!1),La(g,A+.2,.95,.12,.12,8,Yt(1843238),.1,6,1,!1),La(g,A+1.15,.1,.2,.2,8,Yt(1382428),.08,7,1,!1)}{let M=(C,A,D,L,N,P,z,W)=>{v([C,P,D],[C,P,L],[A,P,L],[A,P,D],z),v([C,N,L],[A,N,L],[A,P,L],[C,P,L],W.clone().multiplyScalar(1.05)),v([A,N,L],[A,N,D],[A,P,D],[A,P,L],W),v([A,N,D],[C,N,D],[C,P,D],[A,P,D],W.clone().multiplyScalar(.85)),v([C,N,D],[C,N,L],[C,P,L],[C,P,D],W.clone().multiplyScalar(.9)),v([C,N,D],[A,N,D],[A,N,L],[C,N,L],W.clone().multiplyScalar(.7))};M(.1,3.3,2.3,3.75,-.02,.3,Yt(12167566),Yt(2896440)),M(-.45,.45,3.75,4.35,-.02,.16,Yt(12167566),Yt(7039849)),M(.1,3.3,2.3,3.8,2.28,2.5,Yt(d).multiplyScalar(1.1),Yt(d)),M(.05,3.35,2.3,3.85,2.5,2.66,Yt(h),Yt(u));for(let C of[.3,2.9])M(C-.09,C+.09,3.5,3.7,.3,2.28,Yt(l[0]),Yt(l[1]));for(let C=0;C<3;C++)for(let A=0;A<4;A++)M(1.55+A*.24+C%2*.1,1.55+A*.24+.2+C%2*.1,2.45,3.05,.3+C*.22,.3+C*.22+.2,m(l[(C+A)%3],C*9+A,.95),m(12155452,C*9+A+30))}})}function jd(i,t){let e=hn(i.x,i.z+2.2),n=Math.min(...[[-2.8,-2.5],[2.8,-2.5],[-2.8,2.5],[2.8,2.5],[0,-2.5]].map(([u,f])=>hn(i.x+u,i.z+f)))-1,s=new Me(Oy(Math.max(1.5,e-n)),Gi);s.position.set(i.x,e,i.z),t.add(s);let r=(u,f,d,g,v,m,p,_)=>{let w=new Me(u,f);w.position.set(i.x+d,e+g,i.z+v),w.scale.set(m,p,_),t.add(w)},a=jt(1316892),o=jt(2764854),l=jt(15787983),c=jt(1382428),h=jt(16765578,{emissive:16754760});r(en,a,-.9,1.06,2.31,2,1.74,.08),r(en,h,-1.4,1.06,2.35,.9,1.58,.06),r(en,h,-.4,1.06,2.35,.9,1.58,.06),r(en,a,-.95,1.06,2.37,.07,1.58,.05),r(en,a,-.95,1.06,2.37,1.9,.05,.05),r(en,o,.8,.95,2.33,.8,1.3,.08),r(en,c,1.1,.9,2.39,.05,.05,.05),r(en,l,1.85,1.7,2.34,.7,.22,.05),r(en,a,-1.4,2.3,-2.33,.95,.5,.08),r(en,h,-1.4,2.3,-2.37,.82,.38,.05),r(en,a,-2.63,1.2,-1.28,.08,.95,.52),r(en,h,-2.67,1.2,-1.28,.05,.85,.4);for(let u of[-.3,.8,1.9,3.2])r(en,c,u,.85,3.7,.05,1.1,.05);r(en,c,1.45,1.38,3.7,3.55,.05,.05),r(en,c,3.2,1.38,3,.05,.05,1.5),r(en,c,3.2,.85,3,.05,1.1,.05),r(en,c,3.2,.85,2.4,.05,1.1,.05)}function tp(i,t){let e=new Me(Iy,Gi);e.position.set(i.x,hn(i.x,i.z),i.z),e.rotation.y=i.ry,e.scale.setScalar(i.s),t.add(e)}function ep(i,t,e){let n=new _i(he,he,e,e);n.rotateX(-Math.PI/2),n.translate(i*he+he/2,0,t*he+he/2);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Pt;for(let _=0;_<s.count;_++){let w=s.getX(_),y=s.getZ(_);s.setY(_,hn(w,y)),a.setHex(Ot.snow).lerp(new Pt(Ot.shade),Math.max(0,Yn(w/9+5,y/9)-.45)*1.5),r.set([a.r,a.g,a.b],_*3)}n.computeVertexNormals();let o=n.attributes.normal,l=new Pt(Ot.wall);{let _=qi.position.clone().normalize(),w=new Pt(Ot.shade);for(let y=0;y<s.count;y++){let R=o.getX(y)*_.x+o.getY(y)*_.y+o.getZ(y)*_.z,E=Math.max(0,Math.min(.5,(.45-R)*.9));E>0&&(a.setRGB(r[y*3],r[y*3+1],r[y*3+2]).lerp(w,E),r.set([a.r,a.g,a.b],y*3))}}{let _=e+1,w=he/e,y=Math.max(1,Math.round(4/w)),R=Math.sign(s.getZ(_)-s.getZ(0))||1,E=(A,D,L)=>A>=0&&A<=e&&D>=0&&D<=e?s.getY(D*_+A):hn(s.getX(L)+(A-L%_)*w,s.getZ(L)+(D-Math.floor(L/_))*w*R),x=new Pt(Ot.shade),M=new Pt(16777215),C=new Pt(11132146);for(let A=0;A<=e;A++)for(let D=0;D<=e;D++){let L=A*_+D,N=s.getY(L),P=(E(D+y,A,L)+E(D-y,A,L)+E(D,A+y,L)+E(D,A-y,L))/4-N;a.setRGB(r[L*3],r[L*3+1],r[L*3+2]),P>0?a.lerp(x,Math.min(.6,P*1.6)):a.lerp(M,Math.min(.3,-P));let z=o.getY(L);z<.84&&z>.55&&a.lerp(C,(.84-z)/.29*.55),a.multiplyScalar(.96+Yn(s.getX(L)*.3+s.getZ(L)*.1,s.getZ(L)*.8)*.08),r.set([a.r,a.g,a.b],L*3)}}for(let _=0;_<s.count;_++)if(o.getY(_)<.6){let w=s.getY(_),y=.8+Yn(s.getZ(_)/5+w/2.5,w/1.7)*.55;r.set([l.r*y,l.g*y*.97,l.b*y*.95],_*3)}if(Ot.bare)for(let _=0;_<s.count;_++){let w=s.getX(_),y=s.getZ(_);if(Yn(w/4.5,y/17)>.66&&Yn(w/23+9,y/23)>.45){let E=.8+Yn(w,y)*.5;r.set([l.r*E,l.g*E,l.b*E],_*3)}}n.setAttribute("color",new Ne(r,3));let c=n.attributes.uv;for(let _=0;_<s.count;_++)c.setXY(_,s.getX(_)/7,s.getZ(_)/7);let h=e+1,u=[[],[],[],[]];for(let _=0;_<=e;_++)u[0].push(_),u[1].push(e*h+_),u[2].push(_*h),u[3].push(_*h+e);let f=[],d=[],g=5,v=(_,w)=>{f.push(s.getX(_),s.getY(_)-w,s.getZ(_)),d.push(r[_*3],r[_*3+1],r[_*3+2])};for(let _ of u)for(let w=0;w<e;w++){let y=_[w],R=_[w+1];v(y,0),v(R,0),v(R,g),v(y,0),v(R,g),v(y,g)}let m=new we;m.setAttribute("position",new Kt(f,3)),m.setAttribute("color",new Kt(d,3)),m.computeVertexNormals();let p=new De;return p.add(new Me(n,yy),new Me(m,xy)),{grp:p,geos:[n,m]}}var np=0,Yh=0,ip=(i,t)=>Math.abs(i-np)<=1&&t-Yh>=-2&&t-Yh<=1;function By(i,t,e){i.T.grp.removeFromParent(),i.T.geos.forEach(n=>n.dispose()),i.T=ep(t,e,48),i.g.add(i.T.grp),i.fine=!0}var sp=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Hn(i)})(),Ld=new kn({map:sp,color:2504043,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});function zy(i,t){let e=gy(i,t),n=new De,s=[],r=ip(i,t),a=ep(i,t,r?48:24);n.add(a.grp);let o=u=>u&&n.add(u),l=(u,f)=>hn(u.x,u.z)+f;if(Ot.ice)for(let[u,f,d,g]of[[0,0,1,.06],[.55,.3,.62,-.2],[-.45,.4,.45,.28]])o(rr(wy,Kd,e.trees,(v,m)=>{m.position.set(v.x+u*v.s,l(v,2.3*d*v.s),v.z+f*v.s),m.scale.set(v.s,v.s*d,v.s),m.rotation.set(g*.5,v.x,g)}));else for(let u=0;u<3;u++)o(rr(Ly[u],Gi,e.trees.filter(f=>f.v===u),(f,d)=>{d.position.set(f.x,l(f,-.1*f.s),f.z),d.scale.setScalar(f.s),d.rotation.y=f.x*13}));let c=(u,f)=>(d,g)=>{let v=Math.min(9*d.s,u*d.s*sn.lf);g.position.set(d.x+sn.dx*v*.5,hn(d.x+sn.dx*v*.5,d.z+sn.dz*v*.5)+.14,d.z+sn.dz*v*.5),g.scale.set(v+f*d.s,1,f*d.s),g.rotation.y=sn.a};o(rr(Cd,Ld,e.trees,c(Ot.ice?2.4:5,Ot.ice?2:2.4))),o(rr(Cd,Ld,e.rocks,c(1,1.8)));for(let u=0;u<3;u++)o(rr(Id[u],Gi,e.rocks.filter(f=>f.v===u),(f,d)=>{d.position.set(f.x,l(f,.35*f.s),f.z),d.scale.setScalar(f.s*.95),d.rotation.y=f.x}));for(let u=0;u<3;u++)o(rr(Id[u],Gi,e.out.filter(f=>f.v===u),(f,d)=>{d.position.set(f.x,l(f,.1*f.s),f.z),d.scale.set(f.s*1.4,f.s,f.s*1.2),d.rotation.y=f.x*3}));e.hut&&jd(e.hut,n);for(let u of e.ibex)tp(u,n);if(e.kick){let u=e.kick,f=Ny(u),d=Uy(u);s.push(f,d),n.add(new Me(f,$d),new Me(d,Gi))}for(let u=Math.max(0,Math.floor((-(t+1)*he-Ss-10)/Ms));u<=Math.floor((-t*he-Ss+10)/Ms);u++)if(!(u<0||!Ji(u).cliff))for(let f=i*he+4;f<i*he+he;f+=12){let d=-(_r(f,u)-1);if(d<t*he||d>=(t+1)*he)continue;let g=hn(f,d),v=new Me(Ty,Ey);v.scale.set(.35,1.6,.35),v.position.set(f,g+.9,d),n.add(v);let m=new Me(Fy,Gi);m.position.set(f,g+1.84,d),n.add(m)}let h=null;if(e.cake&&!uc.has(e.cake.key)){h=new De;let u=new Vr(au);u.scale.set(2.3,2.3/Dy,1),h.add(u),h.position.set(e.cake.x,ky(e,e.cake.x,e.cake.z)+e.cake.h,e.cake.z),n.add(h)}return Fe.add(n),{o:e,g:n,own:s,cake:h,T:a,fine:r}}var ky=(i,t,e)=>hn(t,e)+(i.kick?Jd(i.kick,t,e):0);function ou(i){let t=Tn.get(i);Fe.remove(t.g),t.own.forEach(e=>e.dispose()),t.T.geos.forEach(e=>e.dispose()),t.g.children.forEach(e=>e.isInstancedMesh&&e.dispose()),Tn.delete(i)}function oc(i,t,e){let n=Math.floor(i/he),s=Math.floor(t/he),r=[];np=n,Yh=s;for(let l=1;l>=-5;l--)for(let c=-3;c<=3;c++)r.push([n+c,s+l]);r.sort((l,c)=>Math.hypot(l[0]-n,l[1]-s)-Math.hypot(c[0]-n,c[1]-s));let a=new Set(r.map(l=>l.join()));for(let l of Tn.keys())a.has(l)||ou(l);let o=e?99:2;for(let[l,c]of r){let h=l+","+c;if(!Tn.has(h)&&(Tn.set(h,zy(l,c)),!--o))break}for(let[l,c]of r){let h=Tn.get(l+","+c);if(h&&!h.fine&&ip(l,c)){if(o<=0)break;By(h,l,c),o--}}}var Jl=Math.PI*2,nn=new De,ii=new De,Mi=new De,it={},zi=new Sn(new F(0,1,0),1e6);{let i=jt(15644044),t=jt(16183524),e=jt(13837343),n=jt(4861724),s=jt(1381658),r=jt(16119023),a=jt(1841693),o=new kn({color:10476786}),l=new ra({color:329224,shininess:120,specular:10075135}),c=jt(14169151),h=jt(12107976),u=jt(3483165),f=jt(1841693),d=jt(1841693),g=jt(16184558),v=jt(12731727),m=jt(15123036),p=jt(15328211),_=jt(14078146),w=jt(16183524,{side:Ge});c.clippingPlanes=[zi],h.clippingPlanes=[zi];let y=(Y,nt,Nt,Mt,Tt,Xt=ii)=>{let Ft=new Me(Y,nt);return Ft.position.set(Nt,Mt,Tt),Xt.add(Ft),Ft},R=(Y,nt,Nt,Mt,Tt,Xt=ii)=>y(new Gn(nt,12,10),Y,Nt,Mt,Tt,Xt),E=(Y,nt,Nt)=>y(new xn(Nt,nt,1,8),Y,0,0,0),x=(Y,nt)=>R(Y,nt,0,0,0);it.board=y(new as(.28,1.6,3,8),c,0,.08,0,Mi),it.board.rotation.x=Math.PI/2,it.board.scale.set(1,1,.22);{let Y=y(new as(.292,1.6,3,8),h,0,.075,0,Mi);Y.rotation.x=Math.PI/2,Y.scale.set(1,1,.17),it.edge=Y}it.deck=new De,Mi.add(it.deck),it.deck.add(it.board),it.board.position.set(0,0,0),it.deck.add(it.edge),it.edge.position.set(0,-.004,0);for(let Y of[-1,1])y(new Ce(.3,.07,.2),s,0,.1,Y*.46,it.deck);it.skis=[-1,1].map(Y=>{let nt=new De;ii.add(nt),y(new Ce(2,.05,.15),c,0,0,0,nt);for(let Nt of[-1,1])y(new Ce(2.04,.034,.014),h,0,-.004,Nt*.075,nt);y(new Ce(.34,.07,.12),s,0,.06,0,nt);for(let Nt of[-1,1])y(new Ce(.3,.05,.15),c,Nt*1.1,.07,0,nt).rotation.z=Nt*.5;return nt}),it.legs=[-1,1].map(Y=>({s:Y,boot:(()=>{let nt=y(new Ce(.4,.18,.22),s,0,0,0);y(new Ce(.43,.04,.235),_,0,-.1,0,nt);for(let Nt of[.03,.09,.15])y(new Ce(.022,.014,.17),p,Nt,.094,0,nt);return y(new Ce(.12,.08,.2),s,-.16,.12,0,nt),nt})(),shin:E(n,.085,.09),thigh:E(n,.095,.11),knee:x(n,.095)})),it.torso=E(t,.15,.18),it.vest=new De,ii.add(it.vest);{let nt=(rt,Ht,ne)=>{let oe=document.createElement("canvas");oe.width=rt,oe.height=Ht,ne(oe.getContext("2d"));let le=new Hn(oe);return le.colorSpace=Je,le.anisotropy=4,new Qn({map:le,side:Ge})},Nt=(rt,Ht)=>{let ne=(B,ue,te,fe)=>{rt.fillStyle=fe,rt.beginPath(),rt.arc(B,ue,te,0,7),rt.fill()},oe=(B,ue,te,fe,ct,Ae)=>{rt.strokeStyle=ct,rt.lineWidth=Ae,rt.lineCap="round",rt.beginPath(),rt.moveTo(B,ue),rt.lineTo(te,fe),rt.stroke()},le=(B,ue,te,fe)=>{for(let ct=0;ct<fe;ct++){let Ae=ct/fe*6.2832;oe(B,ue,B+Math.cos(Ae)*te,ue+Math.sin(Ae)*te,"#fffaf0",te*.42)}ne(B,ue,te*.3,Ht.m1)},ye=(B,ue,te)=>{rt.save(),rt.translate(B,ue),rt.rotate(te),rt.fillStyle=Ht.m1,rt.beginPath(),rt.ellipse(0,0,22,8,0,0,7),rt.fill(),rt.restore()};rt.fillStyle=Ht.b,rt.fillRect(0,0,1024,512);for(let B of[0,1]){if(rt.save(),B&&(rt.translate(1024,0),rt.scale(-1,1)),rt.fillStyle=Ht.f,rt.beginPath(),rt.moveTo(0,0),rt.lineTo(190,30),rt.lineTo(0,215),rt.fill(),rt.strokeStyle=Ht.e,rt.lineWidth=5,rt.beginPath(),rt.moveTo(190,30),rt.lineTo(0,215),rt.stroke(),Ht.m==="edel")oe(104,140,104,340,Ht.m1,6),ye(84,205,-.7),ye(124,205,.7),ye(84,262,-.7),ye(124,262,.7),ye(84,318,-.7),ye(124,318,.7),le(104,108,32,8);else if(Ht.m==="ibex")oe(94,150,70,92,Ht.m1,9),oe(70,92,40,98,Ht.m1,9),oe(114,150,138,92,Ht.m1,9),oe(138,92,168,98,Ht.m1,9),rt.fillStyle=Ht.m1,rt.beginPath(),rt.ellipse(104,178,24,34,0,0,7),rt.fill(),ne(104,208,7,Ht.e),oe(70,140,80,150,Ht.m1,7),oe(138,140,128,150,Ht.m1,7),oe(104,250,104,330,Ht.m1,5),oe(84,280,124,280,Ht.m1,5),oe(84,320,124,320,Ht.m1,5);else if(Ht.m==="heart")rt.fillStyle=Ht.m1,rt.beginPath(),rt.moveTo(104,215),rt.bezierCurveTo(54,175,66,118,104,148),rt.bezierCurveTo(142,118,154,175,104,215),rt.fill(),oe(104,235,104,335,"#e8dcb8",5),ye(84,270,-.7),ye(124,270,.7),ye(84,312,-.7),ye(124,312,.7);else if(Ht.m==="quilt")for(let ue=90;ue<430;ue+=56)oe(0,ue,190,ue,Ht.e,4);for(let ue=0;ue<4;ue++){let te=240+ue*62;ne(36,te,17,Ht.bt[0]),ne(36,te,14,Ht.bt[1]),ne(31,te-5,5,Ht.bt[2])}oe(96,445,194,440,Ht.e,7),rt.restore()}rt.strokeStyle=Ht.l,rt.lineWidth=5,rt.lineCap="round",rt.beginPath(),rt.moveTo(400,30),rt.quadraticCurveTo(352,200,418,360),rt.stroke(),rt.beginPath(),rt.moveTo(624,30),rt.quadraticCurveTo(672,200,606,360),rt.stroke(),rt.fillStyle=Ht.p,rt.fillRect(440,378,144,58),rt.strokeRect(440,378,144,58),ne(468,407,11,Ht.bt[1]),ne(556,407,11,Ht.bt[1])},Mt=["#c8901a","#f2b52a","#ffe08a"],Tt=["#8f98a4","#c6cdd6","#f2f5f9"],Xt=[{b:"#d3241f",f:"#bd1d1a",e:"#9a1614",l:"#a31816",p:"#c91f1b",m:"edel",m1:"#f2b52a",bt:Mt},{b:"#2b5fa8",f:"#244f8e",e:"#1b3f74",l:"#1f4a8a",p:"#2457a0",m:"ibex",m1:"#efe3bf",bt:Tt},{b:"#2f6b45",f:"#265a3a",e:"#b8222a",l:"#1f4d31",p:"#2c6340",m:"heart",m1:"#c9252b",bt:Mt},{b:"#f1f3f6",f:"#dfe4ea",e:"#aab3bf",l:"#c4ccd6",p:"#e6eaef",m:"quilt",m1:"#aab3bf",bt:Tt}],Ft=nt(1024,512,rt=>Nt(rt,Xt[0])),Oe=[{b:"#e8809f",f:"#d86a8c",e:"#b84a6c",l:"#c85a7c",p:"#de7394",m:"edel",m1:"#ffffff",bt:Tt},{b:"#1fa79d",f:"#198f86",e:"#0f6e66",l:"#157f77",p:"#1a9a90",m:"heart",m1:"#fff1f4",bt:Mt},{b:"#7a1f3d",f:"#681a34",e:"#4a1226",l:"#5c162f",p:"#721d38",m:"ibex",m1:"#f0dcc0",bt:Mt},{b:"#26282e",f:"#1d1f24",e:"#e8809f",l:"#3a3d45",p:"#2c2f36",m:"quilt",m1:"#4a4e58",bt:Tt}];it.vestTheme=(rt,Ht)=>{let ne=(Ht?Oe:Xt)[rt];return Nt(Ft.map.image.getContext("2d"),ne),Ft.map.needsUpdate=!0,ne},y(new xn(.212,.192,1,32,1,!0,Math.PI/2+1.05/2,Jl-1.05),Ft,0,0,0,it.vest);let Le=nt(256,96,rt=>{rt.fillStyle="#f6f0e4",rt.fillRect(0,0,256,96),rt.fillStyle="#e4dccb",rt.fillRect(124,0,8,96)});y(new xn(.199,.195,.2,12,1,!0,Math.PI/2-1.05/2-.05,1.05+.1),Le,0,.04,0,it.vest);let Be=y(new Gn(.05,12,8),jt(15123036),.205,.42,0,it.vest);Be.visible=!1}it.yoke=new De,ii.add(it.yoke);{let Xt=jt(13837343,{side:Ge}),Ft=new Qn({color:10689048}),Oe=jt(15775021);it.yokeM=Xt,it.yokeE=Ft,y(new Gn(1,28,8,Math.PI+1.05/2,Jl-1.05,.4,Math.PI/2-.4+.07),Xt,0,0,0,it.yoke).scale.set(.213,.27,.232);let Be=(le,ye)=>new F(-.213*Math.cos(le)*Math.sin(ye),.27*Math.cos(ye),.232*Math.sin(le)*Math.sin(ye)).multiplyScalar(1.012),rt=Math.PI+1.05/2,Ht=Math.PI+Jl-1.05/2,ne=[];for(let le=0;le<=8;le++)ne.push(Be(rt,Math.PI/2-(Math.PI/2-.4)*le/8));for(let le=1;le<24;le++)ne.push(Be(rt+(Ht-rt)*le/24,.4));for(let le=0;le<=8;le++)ne.push(Be(Ht,.4+(Math.PI/2-.4)*le/8));let oe=new Li(ne);y(new sa(oe,80,.014,6),Ft,0,0,0,it.yoke)}it.hips=x(n,.16),it.chest=x(t,.175),it.neck=E(i,.065,.06),it.arms=[-1,1].map(Y=>({s:Y,up:E(t,.065,.075),fore:E(i,.048,.058),sh:x(t,.08),el:x(i,.06),hand:x(u,.088),cuff:E(u,.062,.072)})),it.collar=y(new xn(.088,.1,.07,14,1,!0),w,0,0,0);let M=it.head=new De;ii.add(M);let C=(Y,nt,Nt,Mt,Tt)=>y(Y,nt,Nt-.11,Mt-1.9,Tt,M),A=(Y,nt,Nt,Mt,Tt)=>C(new Gn(nt,12,10),Y,Nt,Mt,Tt);A(i,.19,.13,2.08,0),C(new as(.04,.08,3,8),i,.33,2.055,0).rotation.z=.85;let D=[],L=[],N=[];{let Y=A(r,.085,.24,1.95,0);Y.scale.set(1,.8,1.4),D.push(Y)}for(let Y of[-1,1]){{let nt=A(r,.055,.315,1.99,Y*.085);nt.scale.set(1,.62,2.1),D.push(nt);let Nt=A(r,.03,.3,2.012,Y*.15);Nt.scale.set(1,.7,1.4),D.push(Nt)}L.push(C(new Ce(.03,.085,.125),l,.315,2.12,Y*.092)),N.push(C(new Ce(.008,.02,.06),o,.332,2.145,Y*.092)),C(new Ce(.3,.025,.025),a,.17,2.13,Y*.18),A(i,.045,.11,2.08,Y*.19)}C(new Ce(.03,.025,.08),a,.325,2.14,0),A(r,.17,.04,2.08,0).scale.set(1,.9,1.08),C(new Gn(.205,14,8,0,Jl,0,Math.PI/2.2),f,.11,2.15,0).rotation.z=.12,it.pom=C(new Gn(.078,12,10),g,.1,2.372,0),it.pom.visible=!1;{let Y=C(new ia(.203,.034,8,24),d,.11,2.165,0);Y.rotation.order="ZXY",Y.rotation.set(Math.PI/2,0,.12)}let P=it.upper=new De;ii.add(P);for(let Y of[it.torso,it.vest,it.yoke,it.chest,it.neck,M,it.collar,...it.arms.flatMap(nt=>[nt.up,nt.fore,nt.sh,nt.el,nt.hand,nt.cuff])])P.add(Y);it.beard=Array.from({length:44},(Y,nt)=>R(r,.11*(1-nt/44*.75),0,0,0,M)),it.braid=Array.from({length:30},(Y,nt)=>R(r,.062*(1-nt/30*.45),0,0,0,M)),it.tie=R(c,.05,0,0,0,M);let z=[];{let Y=A(v,.035,.325,1.94,0);Y.scale.set(.5,.45,1.8),z.push(Y);for(let nt of[-1,1])z.push(A(m,.02,.115,2.035,nt*.218))}it.slim=1,it.braid.forEach(Y=>Y.visible=!1),it.tie.visible=!1,z.forEach(Y=>Y.visible=!1);let W=(()=>{let Y=document.createElement("canvas");Y.width=512,Y.height=128;let nt=Y.getContext("2d");nt.fillStyle="#234a8e",nt.fillRect(0,0,512,128),nt.fillStyle="#f2f0ea",nt.fillRect(0,14,512,8),nt.fillRect(0,106,512,8);for(let Mt=0;Mt<16;Mt++){let Tt=Mt*32+16;for(let[Xt,Ft]of[[64,13],[40,7],[88,7]])nt.beginPath(),nt.moveTo(Tt,Xt-Ft),nt.lineTo(Tt+Ft,Xt),nt.lineTo(Tt,Xt+Ft),nt.lineTo(Tt-Ft,Xt),nt.fill()}let Nt=new Hn(Y);return Nt.colorSpace=Je,Nt})(),k=[[1841693,1841693,0,0],[13116973,11542310,1,0],[16777215,15921386,0,1],[14262827,9212054,0,0]],j=[[16052714,15311800,1,0,15300762],[2864553,2067072,0,0],[8003389,8003389,1,0,16052714],[8081328,14272750,0,0]],X=[[16183524,4861724],[2303532,3825551],[16183524,5925690],[16053751,3817287]],tt=[[16053751,8003389],[15972040,2500654],[15119178,2043733],[13225686,5913210]],st=[[14169151,12107976],[7324648,14674160],[1776929,13936442],[3139162,2303531]],bt=[[15755926,16046562],[2082744,15269884],[16052714,14723471],[9064406,2760509]],kt=[[329224,10476786],[2056120,13626111],[14254106,16769184],[12729722,16763104]],$=[16119023,10988981,7031346,16119023],_t=[7031346,1841693,15255415,11879967],Et=[new Ce(.03,.085,.125),new xn(.064,.064,.03,18).rotateZ(Math.PI/2),new Ce(.03,.06,.17),new Ce(.04,.115,.15)],Dt=[[1,1,1],[1,1,1],[1,.8,1.4],[1,1.5,1.1]];it.applyLook=Y=>{let nt=Y.w===1,Nt=(nt?j:k)[Y.cap];Nt[4]?g.color.setHex(Nt[4]):g.color.setHex(16184558),f.color.setHex(Nt[0]),d.color.setHex(Nt[1]),f.map=Nt[3]?W:null,f.needsUpdate=!0,it.pom.visible=!!Nt[2];let Mt=it.vestTheme(Y.vest,nt);it.yokeM.color.set(Mt.b),it.yokeE.color.set(Mt.e);{let Tt=(nt?tt:X)[Y.fit];t.color.setHex(Tt[0]),w.color.setHex(Tt[0]),n.color.setHex(Tt[1])}{let Tt=(nt?bt:st)[Y.brd];c.color.setHex(Tt[0]),h.color.setHex(Tt[1])}l.color.setHex(kt[Y.gc][0]),o.color.setHex(kt[Y.gc][1]),L.forEach((Tt,Xt)=>{Tt.geometry=Et[Y.gs],N[Xt].scale.set(1,Dt[Y.gs][1],Dt[Y.gs][2]*(Y.gs===3?.8:1))}),r.color.setHex((nt?_t:$)[Y.hr]),D.forEach(Tt=>Tt.visible=!nt&&!!Y.st),it.beard.forEach(Tt=>Tt.visible=!nt&&Y.hr!==3),it.braid.forEach(Tt=>Tt.visible=nt),it.tie.visible=nt,z.forEach(Tt=>Tt.visible=nt),it.slim=nt?.9:1,it.yoke.scale.set(it.slim,1,it.slim)}}var xe=(i,t,e)=>new F(i,t,e),rp=xe(0,1,0);function Bi(i,t,e){let n=e.clone().sub(t),s=n.length();i.position.copy(t).addScaledVector(n,.5),i.scale.set(1,s,1),i.quaternion.setFromUnitVectors(rp,n.divideScalar(s||1))}var Dd=new Li(Array.from({length:6},()=>xe(0,0,0))),Vh=new Li(Array.from({length:6},()=>xe(0,0,0))),gn=0,ms="r",Ra=0,Hy={u:{at:[0,.5,-.05],rx:.42,a:.55,hip:.92,z:-.22,h:[[0,.86,-.92],null]},d:{at:[0,.5,.05],rx:-.42,a:.55,hip:.92,z:.22,h:[null,[0,.86,.92]]},l:{at:[-.38,.68,0],rx:.12,a:-.12,hip:.98,z:-.08,h:[[-.66,.71,-.14],null]},r:{at:[0,.38,0],rx:0,a:1.28,hip:.9,z:0,h:[null,[.29,.43,.13]]}},Gy={u:{by:.36,rz:.42,ry:0,a:.95,hip:.9,h:[[.78,.76,-.2],[.78,.76,.2]]},d:{by:.42,rz:-.45,ry:0,a:.35,hip:.9,h:[null,[-.66,.7,.24]]},l:{by:.45,rz:.1,ry:.38,a:1,hip:.9,h:[[.38,.53,.07],null]},r:{by:.3,rz:0,ry:.06,a:1.18,hip:.86,h:[[-.26,.92,.1],null]}},$l=(i,t,e)=>i+(t-i)*e;function ap(i,t,e,n,s,r){t&&ms!==Lt.type&&(ms=Lt.type,gn*=.45),jh*=Math.exp(-i*5),gn+=(t-gn)*Math.min(1,i*14),Math.abs(t-gn)<.01&&(gn=t);let a=gn,o=(Se?Gy:Hy)[ms];it.deck.visible=!Se;for(let y of it.skis)y.visible=Se;let l=Se?0:o.z*a,c=xe(-.04-.08*a,$l(1.12-.22*e,o.hip,a)-.34*jh*(1-a),l*.4),h=$l(.18+.25*e,o.a,a),u=c.clone().add(xe(Math.sin(h)*.62,Math.cos(h)*.62,l)),f=[];if(Se){let y=$l(.08,o.by,a);it.skis.forEach((R,E)=>{let x=E?1:-1,M=ms==="r";R.position.set(0,y+(ms==="l"&&x>0?.08*a:0)+(M&&x>0?.34*a:0),x*(M&&x>0?.16:.21)),R.rotation.set(0,x*o.ry*a,M?(x>0?-.8:.14)*a:o.rz*a,"YZX"),f.push(xe(0,.14,0).applyEuler(R.rotation).add(R.position))})}else{let y=it.deck;y.position.set(o.at[0]*a,$l(.08,o.at[1],a),o.at[2]*a),y.rotation.set(o.rx*a,0,0);for(let R of[-1,1])f.push(xe(0,.14,R*.46).applyEuler(y.rotation).add(y.position))}it.legs.forEach((y,R)=>{let E=f[R],x=xe(.2+.14*e+(!Se&&ms==="l"?.06:.16)*a,(E.y+c.y)/2+.02,y.s*(Se?.2:.36)+(Se?0:l*.3)),M=c.clone().add(xe(0,0,y.s*.12));y.boot.position.copy(E),y.boot.position.x+=.03,y.boot.rotation.set(Se?0:it.deck.rotation.x,0,Se?it.skis[R].rotation.z:0),Bi(y.shin,E,x),Bi(y.thigh,x,M),y.knee.position.copy(x)}),it.hips.position.copy(c),Ra+=((Math.cos(S.stance)<0?1:0)-Ra)*Math.min(1,i*9);let d=Se?-.75*Ra*(1-a):0,g=xe(c.x,0,c.z),v=c.clone().sub(g),m=u.clone().sub(g);it.upper.position.copy(g),it.upper.rotation.y=d,it.chest.position.copy(m),Bi(it.torso,v,m);{let y=v.clone().lerp(m,.14),R=v.clone().lerp(m,.93);Bi(it.vest,y,R),it.vest.scale.z=1.094*it.slim,it.vest.scale.x=it.slim,it.torso.scale.x=it.torso.scale.z=it.slim,it.yoke.position.copy(R),it.yoke.quaternion.copy(it.vest.quaternion)}let p=m.clone().add(xe(.05*a,.19,0));Bi(it.neck,m,p),it.head.position.copy(p),it.collar.position.copy(m.clone().lerp(p,.62)),it.collar.quaternion.setFromUnitVectors(xe(0,1,0),p.clone().sub(m).normalize()),it.head.rotation.y=Se?-2.6*Ra*(1-a*.6)-d:Math.PI/2-Math.PI*Ra,it.arms.forEach((y,R)=>{let E=m.clone().add(xe(-.01,-.05,y.s*.19)),x=o.h[R],M,C;if(Se){let X=n?.14:.08;C=E.clone().add(xe(-.02,-.33,y.s*(X+.03))),M=C.clone().add(xe(.25,-.2,y.s*.03))}else M=n?xe(.14,u.y-.12,y.s*.82).sub(g):xe(.22,u.y-.55,y.s*.6).sub(g);let A=(Se?xe(-.15,u.y-.2,y.s*.62):xe(-.2,u.y+.4,y.s*.75)).sub(g),D=M.clone().lerp(x?xe(...x).sub(g):A,a),L=D.clone().sub(E),N=L.length(),P=Math.max(.35,N/2),z=E.clone().addScaledVector(L,.5),W=xe(-.2,-.3,y.s),k=L.clone().normalize();W.addScaledVector(k,-W.dot(k)).normalize();let j=z.addScaledVector(W,Math.sqrt(Math.max(0,P*P-N*N/4)));C&&j.lerp(C,1-a),Bi(y.up,E,j),Bi(y.fore,j,D),Bi(y.cuff,D.clone().addScaledVector(j.clone().sub(D).normalize(),.15),D),y.sh.position.copy(E),y.el.position.copy(j),y.hand.position.copy(D)}),ii.rotation.y=Se?Math.PI/2:0;let _=(y,R)=>Math.sin(r*(9+s*.15)-y*1.3+R)*y*.022*Math.min(1.4,.4+s/20),w=Dd.points;if([[.17,.04,0],[.13,-.09,.17],[-.08,-.07,.29],[-.4,0,.33],[-.72,.05,.33],[-1.02,.08,.32]].forEach((y,R)=>{let E=R>2?R-2:0;w[R].set(y[0],y[1]+_(E,0),y[2]+_(E,1.7)*.7)}),it.beard.forEach((y,R)=>y.position.copy(Dd.getPoint(R/43))),it.braid[0].visible){let y=Vh.points;[[-.14,.16,0],[-.27,.1,.05],[-.5,-.02,.1],[-.78,-.08,.12],[-1.02,-.08,.12],[-1.22,-.07,.12]].forEach((R,E)=>{let x=E>1?E-1:0;y[E].set(R[0],R[1]+_(x,.8)*.8,R[2]+_(x,2.3)*.5)}),it.braid.forEach((R,E)=>R.position.copy(Vh.getPoint(E/29))),it.tie.position.copy(Vh.getPoint(.64))}}var Vy=[it.torso,it.vest,it.yoke,it.chest,it.neck,it.collar,it.head,it.hips];Mi.add(ii);Mi.scale.setScalar(1.3);Mi.position.y=-.8;nn.add(Mi);Fe.add(nn);var Pa=new Me(new _i(1,1),new kn({map:sp,color:1911388,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Fe.add(Pa);var Nd=new Qe,Wy=new Qe,Xy=new F(0,0,1),qy=new Rn,Yy=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.arc(16,16,15,0,7),t.fill(),new Hn(i)})();function op(i,t){let e=new we;e.setAttribute("position",new Ne(new Float32Array(i*3).fill(1e5),3));let n=new rs(e,new Ii({color:16777215,size:t,map:Yy,depthWrite:!1,transparent:!0,opacity:.85}));return n.frustumCulled=!1,Fe.add(n),n}var Zy=op(360,.2),Zh=Array.from({length:360},()=>({l:0})),Ud=0;function lu(i,t,e,n,s){for(;n--;){let r=Zh[Ud=(Ud+1)%Zh.length];Object.assign(r,{x:i,y:t,z:e,vx:(Math.random()-.5)*s,vy:Math.random()*s*.7,vz:(Math.random()-.5)*s,l:.3+Math.random()*.4})}}var Jy=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Hn(i)})(),lc=240,lp=Array.from({length:lc},()=>({l:0,L:1,x:0,y:0,z:0,vx:0,vy:0,vz:0})),Na=new we,Fd=0;Na.setAttribute("position",new Ne(new Float32Array(lc*3).fill(1e5),3));Na.setAttribute("color",new Ne(new Float32Array(lc*4),4));var cp=new rs(Na,new Ii({size:1.25,map:Jy,vertexColors:!0,transparent:!0,depthWrite:!1}));cp.frustumCulled=!1;Fe.add(cp);function cc(i,t,e,n,s,r){for(;n--;){let a=lp[Fd=(Fd+1)%lc],o=Math.random()*6.283,l=r?s*(.5+Math.random()*.7):s*(Math.random()-.5);Object.assign(a,{x:i,y:t,z:e,vx:r?Math.cos(o)*l:l,vy:(r?.9:.3)+Math.random()*s*.35,vz:r?Math.sin(o)*l:s*(Math.random()-.5),l:.6+Math.random()*.7}),a.L=a.l}}var ur=op(350,.14);{let i=ur.geometry.attributes.position.array;for(let t=0;t<i.length;t++)i[t]=Math.random()*40}var Jh=170,si=[],Ia=!0,Od=new kn({color:16777215,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,side:Ge,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),$h=new kn({color:9677012,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1,side:Ge,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),$y=[$h,$h,Od,Od].map(i=>{let t=new we;t.setAttribute("position",new Ne(new Float32Array(Jh*18),3)),t.setAttribute("color",new Ne(new Float32Array(Jh*24),4)),t.setDrawRange(0,0);let e=new Me(t,i);return e.frustumCulled=!1,Fe.add(e),e});function hp(){let i=Se?[[-.32,.09],[.32,.09],[-.52,.05],[.52,.05]]:[[0,.3],null,[-.42,.07],[.42,.07]];for(let t=0;t<4;t++){let e=$y[t];if(e.visible=!!i[t],!e.visible)continue;let n=e.geometry.attributes.position.array,s=e.geometry.attributes.color.array,r=i[t][0],a=i[t][1],o=0,l=0;for(let c=1;c<si.length;c++){let h=si[c],u=si[c-1];if(h.brk)continue;let f=u.x+u.sx*r,d=u.z+u.sz*r,g=h.x+h.sx*r,v=h.z+h.sz*r,m=[[f-u.sx*a,u.y,d-u.sz*a],[f+u.sx*a,u.y,d+u.sz*a],[g+h.sx*a,h.y,v+h.sz*a],[g-h.sx*a,h.y,v-h.sz*a]],p=Math.min(1,c/38);for(let _ of[0,1,2,0,2,3])n.set(m[_],o),o+=3,s[l++]=1,s[l++]=1,s[l++]=1,s[l++]=p}e.geometry.attributes.position.needsUpdate=!0,e.geometry.attributes.color.needsUpdate=!0,e.geometry.setDrawRange(0,o/3)}}function Ky(){if(S.air||S.bail){Ia=!0;return}let i=si[si.length-1];i&&!Ia&&Math.hypot(S.x-i.x,S.z-i.z)<.7||(si.push({x:S.x,y:be(S.x,S.z)+.1,z:S.z,sx:Math.cos(S.yaw),sz:Math.sin(S.yaw),brk:Ia}),Ia=!1,si.length>Jh&&si.shift(),hp())}var Ua=[],up=new kn({color:11190240,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Bd=0;for(let i=0;i<14;i++){let t=new Me(new Kr(1,16),up);t.visible=!1,Fe.add(t),Ua.push(t)}function fp(i,t,e){let n=Ua[Bd=(Bd+1)%Ua.length],s=.6,r=(be(i+s,t)-be(i-s,t))/(2*s),a=(be(i,t+s)-be(i,t-s))/(2*s);n.position.set(i,be(i,t)+.09,t),n.quaternion.setFromUnitVectors(xe(0,0,1),xe(-r,1,-a).normalize()),n.scale.set(e,e,1),n.visible=!0}function dp(){si.length=0,Ia=!0,hp(),Ua.forEach(i=>i.visible=!1),$h.color.setHex(Ot.shade),up.color.setHex(Ot.shade)}var fr=170,qn={x:new Float32Array(fr),z:new Float32Array(fr),ph:Float32Array.from({length:fr},()=>Math.random()*6.28)},xs=new we;xs.setAttribute("position",new Ne(new Float32Array(fr*3).fill(1e5),3));xs.setAttribute("color",new Ne(new Float32Array(fr*4),4));var Qy=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),t.fillStyle="#fff",t.fillRect(15,2,2,28),t.fillRect(2,15,28,2),new Hn(i)})(),cu=new rs(xs,new Ii({size:.34,map:Qy,vertexColors:!0,transparent:!0,depthWrite:!1}));cu.frustumCulled=!1;Fe.add(cu);function jy(i){if(cu.visible=!!Ot.spark,!Ot.spark)return;let t=xs.attributes.position.array,e=xs.attributes.color.array;for(let n=0;n<fr;n++)(!qn.z[n]||qn.z[n]>S.z+10||qn.z[n]<S.z-95||Math.abs(qn.x[n]-S.x)>50)&&(qn.x[n]=S.x+(Math.random()-.5)*90,qn.z[n]=S.z-6-Math.random()*85,t[n*3]=qn.x[n],t[n*3+1]=be(qn.x[n],qn.z[n])+.14,t[n*3+2]=qn.z[n]),e[n*4]=e[n*4+1]=e[n*4+2]=1,e[n*4+3]=Math.pow(Math.max(0,Math.sin(i*2.6+qn.ph[n])),14)*Ot.spark;xs.attributes.position.needsUpdate=xs.attributes.color.needsUpdate=!0}var Kh=Zt("fx"),Xe=Kh.getContext("2d"),tv=Array.from({length:22},()=>({a:Math.random()*6.283,p:Math.random(),l:.12+Math.random()*.18,s:.9+Math.random()*.8})),Wh=!1,ar=new F;function ev(i){let t=Ie==="play"?Math.max(0,Math.min(1,(S.v-22)/13)):0,e=Kh.width,n=Kh.height,s=e/2,r=n/2,a=Math.hypot(s,r);ar.copy(pe.position).addScaledVector(ni.sd.value,500).project(pe);let o=ar.z<1?Math.max(0,Math.min(1,(1.3-Math.max(Math.abs(ar.x),Math.abs(ar.y)))*2.2)):0;if(t<.02&&o<.02){Wh&&(Xe.clearRect(0,0,e,n),Wh=!1);return}if(Wh=!0,Xe.clearRect(0,0,e,n),t>=.02){let l=Zi?1.35:1,c=Xe.createRadialGradient(s,r,a*.5,s,r,a);c.addColorStop(0,"rgba(235,245,255,0)"),c.addColorStop(1,"rgba(235,245,255,"+(.42*t*l).toFixed(3)+")"),Xe.fillStyle=c,Xe.fillRect(0,0,e,n),Xe.lineCap="round",Xe.lineWidth=1.3;for(let h of tv){h.p=(h.p+i*h.s*(.8+t))%1;let u=a*(.55+.45*h.p),f=u+a*h.l*(.5+t),d=Math.cos(h.a),g=Math.sin(h.a);Xe.strokeStyle="rgba(255,255,255,"+(.5*t*l*Math.sin(h.p*3.14)).toFixed(3)+")",Xe.beginPath(),Xe.moveTo(s+d*u,r+g*u*.9),Xe.lineTo(s+d*f,r+g*f*.9),Xe.stroke()}}if(o>.02){let l=(ar.x*.5+.5)*e,c=(-ar.y*.5+.5)*n,h=new Pt(Ot.sun[0]),u=Math.round(h.r*255)+","+Math.round(h.g*255)+","+Math.round(h.b*255),f=Xe.createRadialGradient(l,c,0,l,c,n*.75);f.addColorStop(0,"rgba("+u+","+(.5*o).toFixed(3)+")"),f.addColorStop(.25,"rgba("+u+","+(.16*o).toFixed(3)+")"),f.addColorStop(1,"rgba("+u+",0)"),Xe.fillStyle=f,Xe.fillRect(0,0,e,n);for(let[d,g,v]of[[.45,.07,.16],[.85,.045,.12],[1.35,.11,.1],[1.8,.06,.12]]){let m=l+(s-l)*d,p=c+(r-c)*d;Xe.fillStyle="rgba("+u+","+(v*o).toFixed(3)+")",Xe.beginPath(),Xe.arc(m,p,n*g,0,7),Xe.fill()}}}var Ue,hr,ys=!!Nn.get("mm_mute");function $i(){if(Ue){Ue.state==="suspended"&&Ue.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ue=new i;let t=Ue.createBuffer(1,Ue.sampleRate,Ue.sampleRate),e=t.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let n=Ue.createBufferSource();n.buffer=t,n.loop=!0;let s=Ue.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=.6,hr=Ue.createGain(),hr.gain.value=0,n.connect(s),s.connect(hr),hr.connect(Ue.destination),n.start()}function pr(i,t,e,n,s,r){if(!Ue||ys)return;let a=r||Ue.currentTime,o=Ue.createOscillator(),l=Ue.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(Ue.destination),o.start(a),o.stop(a+t)}var Xh=20,pp=13,_n=Math.PI*2,Ie="menu",mr="free",Ki=0,hc=0,nv=0,ki=0,Yi=1,Qh=0,vs=0,uc=new Set,S={x:0,y:0,z:0,vy:0,v:8,yaw:0,air:!1,spin:0,flip:0,grab:0,airT:0,charge:0,charging:!1,bail:0,safe:0,dist:0,stance:0,grabs:{}},Lt={steer:0,tilt:0,jump:!1,grab:!1,type:"r"},iv=2.5,sv=new Qe,rv=new Qe,av=new Qe().setFromAxisAngle(new F(0,0,1),-.3),ov=new Qe().setFromAxisAngle(new F(1,0,0),.85),jh=0,Se=!!Nn.get("mm_ski"),Zi=!!Nn.get("mm_fpv"),lr=0,ec=0,cr=0,nc=0,_s=0,lv={board:{u:"Nose Grab",d:"Tail Grab",l:"Method",r:"Indy"},ski:{u:"Truck Driver",d:"Tail Grab",l:"Mute",r:"Japan"}},mp=i=>lv[Se?"ski":"board"][i];function ka(i){mr=i,Yi=1,Qh=Xi,lr=ec=cr=nc=_s=0,dp(),vs=i==="auto"?9:0,Zd=1+Math.floor(Math.random()*999),gs.length=0,[...Tn.keys()].forEach(ou),uc.clear(),Object.assign(S,{x:0,z:0,v:9,yaw:0,air:!1,spin:0,flip:0,grab:0,airT:0,charge:0,charging:!1,bail:0,safe:1,dist:0,stance:0}),oc(0,0,!0),S.y=be(0,0),S.vy=-S.v*Ot.slope,Ki=0,hc=0,nv=Nn.get("mm4_"+Qh+"_"+i),bs("play")}function gp(){let i="mm4_"+Qh+"_"+mr;mr!=="auto"&&Ki>Nn.get(i)&&Nn.set(i,Ki)}function ic(i){Zt("msg").textContent=i,hc=1.8}function tu(){cc(S.x,S.y+.2,S.z,34,5,!0),Yi=1,fp(S.x,S.z,1.6),S.bail=1.3,S.air=!1,S.spin=S.flip=S.grab=0,S.grabs={},S.charging=!1,S.y=be(S.x,S.z),S.v=6,S.vy=0,ki=.4,ic("Crudada!"),pr(160,.35,"sawtooth",.14,50),lu(S.x,S.y+.5,S.z,60,7)}function _p(){S.vy=Math.max(S.vy,-2)+6.5+5*S.charge,S.air=!0,S.airT=0,S.spin=S.flip=S.grab=0,S.grabs={},S.y+=.05,S.charging=!1,S.charge=0,S.fresh=!0,pr(260,.18,"square",.07,620)}var sc=(i,t)=>i-Math.round(i/t)*t;function cv(i,t,e){let n=i*180;if(!t)return n?n>=540?"Flat "+n:String(n):"";let s=e?"Backflip":"Frontflip";if(!i)return t>1?t+"\xD7 "+s:s;let r=["","","Double ","Triple ","Quad "][Math.min(t,4)];return t===1?(n>=720?e?"Cork ":"Bio ":e?"Rodeo ":"Misty ")+n:n<=540&&e?r+"Underflip "+n:r+(e?"Cork ":"Bio ")+n}function hv(){let i=sc(S.spin,Math.PI),t=sc(S.flip,_n);if(S.air=!1,jh=Math.min(1,.25+S.airT*.6),Math.abs(i)>.8||Math.abs(t)>1)return tu();let e=Math.round(Math.abs(S.flip)/_n),n=Math.round(Math.abs(S.spin)/Math.PI),s=0,r=[];n&&(s+=n*n*200),e&&(s+=e*e*600);let a=cv(n,e,S.flip>0);a&&r.push(a);let o=Object.keys(S.grabs).filter(l=>S.grabs[l]>.2);if(o.length&&(s+=Math.round(S.grab*400)+150*(o.length-1),r.push(o.map(mp).join(" + "))),S.airT>.8&&(s+=Math.round(S.airT*100)),[n,e,o.length].filter(Boolean).length>1&&(s=Math.round(s*1.5)),S.sw&&s&&(s=Math.round(s*1.3)),s){let l=Yi;s*=l,r.length&&(Yi=Math.min(5,Yi+1)),Ki+=s,ic((S.sw?!Se&&n?"Cab ":"Switch ":"")+(r.join(" ")||"Sgol")+"  +"+s+(l>1?"  \xD7"+l:"")),pr(660,.1,"square",.08,0),pr(990,.2,"square",.07,0,Ue&&Ue.currentTime+.09)}S.stance=(S.stance+n*Math.PI)%_n,S.spin=S.flip=S.grab=0,S.grabs={},fp(S.x,S.z,.7+Math.min(1,S.airT/1.5)),lu(S.x,S.y+.2,S.z,35,5),cc(S.x,S.y+.15,S.z,22+Math.min(30,S.airT*18|0),4+Math.min(4,S.airT*3),!0)}function xp(i){S.safe=Math.max(0,S.safe-i),mr==="auto"&&(gr!==null||Lt.jump||Fa||Wi.size?vs=0:vs+=i,vs>=eu?dv(i):Ln=null),S.bail>0&&(S.bail-=i,S.bail<=0&&(S.bail=0,S.safe=1.5));let t=S.bail?0:Lt.steer;S.air||(S.yaw+=t*1.9*i,S.yaw-=S.yaw*(t?0:.6)*i,S.yaw=Math.max(-1.35,Math.min(1.35,S.yaw)));let e=Math.sin(S.yaw),n=-Math.cos(S.yaw),s=S.z+n*S.v*i,r=S.x+e*S.v*i,a=Dn(S.x,S.z);if(a.v>1&&be(r,s)-S.y>S.v*i*1.1+.08){let c=Math.sign(a.c-S.x);r=S.x+c*S.v*i*.8,S.yaw=c*.35,S.v*=1-i*.8}if(!S.air&&be(r,s)-S.y>1&&be(S.x,s)-S.y<=1&&(S.yaw*=.3,r=S.x),S.air){S.airT===0&&(S.sw=Math.cos(S.stance)<0,S.fdir=0,S.sdir=0),S.airT+=i,S.armed=!1,S.vy-=pp*i,S.y+=S.vy*i,Lt.jump||(S.fresh=!1),t&&!S.sdir&&S.airT>.05&&(S.sdir=Math.sign(t));let c=S.sdir?(-S.sdir*S.spin%Math.PI+Math.PI)%Math.PI:0;if(t&&S.airT>.05&&t*S.sdir>0)S.spin-=t*6.5*i;else if(S.sdir&&c>.5&&c<Math.PI-.02)S.spin-=S.sdir*Math.min(Math.PI-c,Math.max(.45,(Math.PI-c)*2.2)*i);else{let u=sc(S.spin,Math.PI);S.spin-=Math.sign(u)*Math.min(Math.abs(u),Math.abs(u)<1.2?4*i:0)}Lt.tilt&&!S.fdir&&S.airT>.05&&(S.fdir=Math.sign(Lt.tilt));let h=S.fdir?(S.fdir*S.flip%_n+_n)%_n:0;if(Lt.tilt&&S.airT>.05&&Lt.tilt*S.fdir>0)S.flip+=Lt.tilt*7*i;else if(S.fdir&&h>1&&h<_n-.02)S.flip+=S.fdir*Math.min(_n-h,Math.max(.5,(_n-h)*2.2)*i);else{let u=sc(S.flip,_n);S.flip-=Math.sign(u)*Math.min(Math.abs(u),Math.abs(u)<1.6?4.5*i:0)}Lt.grab&&(S.grab+=i,S.grabs[Lt.type]=(S.grabs[Lt.type]||0)+i)}else{let c=(be(S.x+e*.6,S.z+n*.6)-be(S.x-e*.6,S.z-n*.6))/1.2;S.v+=(-Xh*.7*c/Math.hypot(1,c)-.0062*S.v*S.v-Math.abs(t)*S.v*.12)*i,S.v=Math.max(S.bail?4:7,Math.min(Ot.vmax||32,S.v));let h=S.y+S.vy*i-Xh*i*i,u=be(r,s);if(u<h-.02&&!S.bail?(S.air=!0,S.airT=0,S.spin=S.flip=S.grab=0,S.grabs={},S.charging=!1,S.fresh=!0,S.vy-=Xh*i,S.y=h):(S.vy=Math.min((u-S.y)/i,S.v*.75),S.y=u,Math.random()<.4+Math.abs(t)*1.2&&lu(S.x-e,S.y+.1,S.z-n,2+(Math.abs(t)*5|0)+(S.v>20?2:0),3+S.v*.08),Math.random()<.2+Math.abs(t)*.9+S.v*.01&&cc(S.x-e,S.y+.12,S.z-n,1+(Math.abs(t)*2|0),1.4+S.v*.06)),S.charging&&(S.charge=Math.min(1,S.charge+i*1.8)),S.spin&&(S.spin-=Math.sign(S.spin)*Math.min(Math.abs(S.spin),9*i)),Math.abs(Lt.tilt)<.2)S.armed=!0,S.hold=0;else if(S.armed&&Math.abs(Lt.tilt)>.6&&!S.bail){S.hold+=i;let f=Lt.tilt>0?Math.PI:0;S.hold>.15&&(S.armed=!1,Math.abs(S.stance-f)>1&&(S.stance=f,S.spin=f?-Math.PI:Math.PI,ic(f?"Switch":"Anavant")))}}S.dist+=S.v*i,S.x=r,S.z=s,S.air&&S.y<=be(S.x,S.z)&&(S.y=be(S.x,S.z),S.vy<-19&&(ki=.2),hv(),S.vy=(be(S.x+e,S.z+n)-S.y)*S.v);let o=Math.floor(S.x/he),l=Math.floor(S.z/he);for(let c=o-1;c<=o+1;c++)for(let h=l-1;h<=l+1;h++){let u=Tn.get(c+","+h);if(u){if(!S.bail&&!S.safe){for(let f of u.o.trees)Math.hypot(f.x-S.x,f.z-S.z)<.55*f.s+.3&&S.y<hn(f.x,f.z)+4*f.s&&tu();for(let f of u.o.rocks)Math.hypot(f.x-S.x,f.z-S.z)<f.s+.2&&S.y<hn(f.x,f.z)+f.s*1.3&&tu()}u.cake&&Math.hypot(u.cake.position.x-S.x,u.cake.position.z-S.z)<1.8&&Math.abs(u.cake.position.y-S.y-.8)<2.4&&(uc.add(u.o.cake.key),u.g.remove(u.cake),u.cake=null,Ki+=250,ic("Turta da nuschs! +250"),pr(880,.08,"triangle",.14,0),pr(1320,.18,"triangle",.12,0,Ue&&Ue.currentTime+.07))}}}var Ln=null,Fa=!1,eu=2.5;function zd(i){let t=Math.sin(i),e=-Math.cos(i),n=S.v*1.1,s=0;for(let r of Tn.values())for(let[a,o]of[[r.o.trees,1.5],[r.o.rocks,1.6]])for(let l of a){let c=l.x-S.x,h=l.z-S.z,u=c*t+h*e;u<0||u>n||Math.abs(c*e-h*t)<o+.4&&(s+=2-u/n)}for(let r=8;r<=36;r+=7)Dn(S.x+t*r,S.z+e*r).v>5&&(s+=1.5);return s}function uv(){let i=0,t=S.y,e=S.vy,n=Math.sin(S.yaw)*S.v,s=-Math.cos(S.yaw)*S.v;for(;i<8&&(i+=.05,e-=pp*.05,t+=e*.05,!(t<=be(S.x+n*i,S.z+s*i))););return i}function fv(i){let t=i-or.res,e=Math.random()<.5?-1:1,n=Math.random()<.5?-1:1,s=t>.45?Math.min(or.maxH,Math.floor(t/or.hs)):0,r=t>or.fl0?Math.min(or.maxF,Math.floor(t/or.fs)):0;return{T:i,type:"udlr"[Math.random()*4|0],spin:s*Math.PI*e,flip:r*_n*n,grab:t>.25}}var or={res:.4,hs:.5,fs:1,fl0:.95,maxH:6,maxF:3};function dv(i){if(Lt.steer=Lt.tilt=0,Lt.grab=!1,S.bail){Ln=null;return}if(S.air){Ln||(Ln=fv(uv()));let r=Ln.spin-S.spin,a=Ln.flip-S.flip;S.airT>.08&&(Math.abs(r)>.02&&(Lt.steer=-Math.sign(r)*Math.min(1,Math.abs(r)/(6.5*i))),Math.abs(a)>.02&&(Lt.tilt=Math.sign(a)*Math.min(1,Math.abs(a)/(7*i)))),Lt.type=Ln.type,Lt.grab=Ln.grab&&S.airT>.15&&S.airT<Ln.T-.22;return}Ln=null;let t=null,e=1e9;for(let r of Tn.values()){let a=r.o.kick;if(!a)continue;let o=S.z-(a.z-a.len),l=Math.abs(a.x-S.x);o<0||o>95||l>Math.max(a.w*.4,(o-a.len)*.6)||o+l*1.5<e&&(e=o+l*1.5,t=a)}let n=0;if(t){let r=t.z-t.len,a=S.z-t.z>6?t.z+3:r-4;if(n=Math.atan2(t.x-S.x,Math.max(2,S.z-a)),S.z-r<Math.max(1.2,S.v*.07)&&Math.abs(S.x-t.x)<t.w/2){S.charge=1,_p();return}}if(!(t&&S.z-t.z<5)&&zd(n)>0){let r=1e9,a=n;for(let o=-1.05;o<=1.06;o+=.15){let l=zd(o)*10+Math.abs(o-n);l<r&&(r=l,a=o)}n=a}Lt.steer=Math.max(-1,Math.min(1,(n-S.yaw)*3.5))}var gr=null,nu=0,iu=0,Oa=Zt("stick"),hu=Zt("knob"),kd=-1,fc=Date.now(),qh=3e4;function bs(i){i!=="menu"&&Ba&&dc(!1),Ie=i,fc=Date.now(),Lt.jump=Lt.grab=!1,Lt.steer=Lt.tilt=0,hu.style.transform="",S.charging=!1,gr=null,Zt("menu").hidden=i!=="menu",Zt("pause").hidden=i!=="pause",Zt("hud").hidden=i==="menu",Zt("pad").hidden=i!=="play",Zt("pbtn").hidden=i!=="play",Zt("pslot").hidden=i!=="play",i==="play"?Zt("pslot").insertBefore(Zt("tools"),Zt("pbtn")):i==="menu"&&Zt("mslot").appendChild(Zt("tools")),Ln=null,Zt("gname").textContent="",Zt("grab").dataset.d=""}var Kl=55,Hd=(i,t)=>Math.abs(i)<t?0:Math.sign(i)*(Math.abs(i)-t)/(1-t);Oa.addEventListener("pointerdown",i=>{i.preventDefault(),$i(),gr=i.pointerId,nu=i.clientX,iu=i.clientY,Oa.setPointerCapture(i.pointerId)});Oa.addEventListener("pointermove",i=>{if(i.pointerId!==gr)return;let t=(i.clientX-nu)/Kl,e=(i.clientY-iu)/Kl,n=Math.hypot(t,e);n>1&&(nu+=(t-t/n)*Kl,iu+=(e-e/n)*Kl,t/=n,e/=n),Lt.steer=Hd(t,.18),Lt.tilt=Hd(e,.35),hu.style.transform="translate("+t*42+"px,"+e*42+"px)"});var yp=i=>{i.pointerId===gr&&(gr=null,Lt.steer=Lt.tilt=0,hu.style.transform="")};Oa.addEventListener("pointerup",yp);Oa.addEventListener("pointercancel",yp);function uu(){Lt.jump=!0,Ie==="play"&&!S.air&&!S.bail&&(S.charging=!0,S.charge=0)}function fu(){Lt.jump=!1,Ie==="play"&&S.charging&&!S.air&&!S.bail&&_p(),S.charging=!1}function pv(i,t,e){i.addEventListener("pointerdown",n=>{n.preventDefault(),$i(),i.setPointerCapture(n.pointerId),t()}),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",()=>{Lt.jump=Lt.grab=!1,S.charging=!1})}pv(Zt("jump"),uu,fu);{let i=Zt("grab"),t=null,e=0,n=0,s=()=>{Zt("gname").textContent=Lt.grab?mp(Lt.type):"",i.dataset.d=Lt.grab?Lt.type:""};i.addEventListener("pointerdown",a=>{a.preventDefault(),$i(),t=a.pointerId,e=a.clientX,n=a.clientY,i.setPointerCapture(t),Lt.grab=!0,Fa=!0,Lt.type="r",s()}),i.addEventListener("pointermove",a=>{if(a.pointerId!==t)return;let o=a.clientX-e,l=a.clientY-n;Math.hypot(o,l)<18||(Lt.type=Math.abs(o)>Math.abs(l)?o>0?"r":"l":l>0?"d":"u",s())});let r=a=>{a.pointerId===t&&(t=null,Lt.grab=!1,Fa=!1,s())};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}var Wi=new Set,vp=()=>{Lt.steer=(Wi.has("ArrowRight")?1:0)-(Wi.has("ArrowLeft")?1:0),Lt.tilt=(Wi.has("ArrowDown")?1:0)-(Wi.has("ArrowUp")?1:0)};matchMedia("(hover:hover) and (pointer:fine)").matches&&document.body.classList.add("dt");["pointerdown","pointermove","touchstart","wheel"].forEach(i=>addEventListener(i,()=>{fc=Date.now()},{passive:!0}));addEventListener("keydown",i=>{if(fc=Date.now(),i.target&&i.target.tagName==="INPUT")return;if(i.code==="Space"&&Ie==="menu"){if(i.preventDefault(),i.repeat)return;$i(),document.activeElement&&document.activeElement.blur(),ka("free");return}if(i.repeat)return;$i(),Wi.add(i.code),vp(),i.code==="Space"&&uu(),i.code==="ShiftLeft"&&(Lt.grab=!0);let t={KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"}[i.code];t&&(Lt.type=t,Lt.grab=!0,Fa=!0),i.code==="KeyC"&&Ie==="play"&&Ep(),(i.code==="KeyP"||i.code==="Escape")&&(Ie==="play"||Ie==="pause")&&Zt(Ie==="pause"?"resume":"pbtn").click()});addEventListener("keyup",i=>{Wi.delete(i.code),vp(),i.code==="Space"&&fu(),i.code==="ShiftLeft"&&(Lt.grab=!1),"KeyW KeyA KeyS KeyD".split(" ").includes(i.code)&&!["KeyW","KeyA","KeyS","KeyD"].some(t=>Wi.has(t))&&(Lt.grab=!1,Fa=!1)});var Si=(i,t)=>Zt(i).addEventListener("click",()=>{$i(),t(),document.activeElement&&document.activeElement.blur()});Si("free",()=>ka("free"));Si("watch",()=>ka("auto"));Si("pbtn",()=>Ie==="play"&&bs("pause"));Si("resume",()=>bs("play"));var Mp=()=>{gp(),bs("menu"),Rp()};Si("m1",Mp);var Sp=()=>{Zt("snd").textContent=ys?"\u{1F507}":"\u{1F50A}",Zt("snd").title="Tun: "+(ys?"deactiv\xE0":"activ\xE0")};Si("snd",()=>{ys=!ys,Nn.set("mm_mute",ys?1:0),Sp()});Sp();var bp=()=>{Zt("cam").textContent=Zi?"\u{1F441}":"\u{1F3A5}",Zt("cam").title="Camera: "+(Zi?"FPV":"Terza persuna")},Ep=()=>{Zi=!Zi,Nn.set("mm_fpv",Zi?1:0),bp()},Ql=Zt("fsbtn"),Gd=document.documentElement;if(Gd.requestFullscreen&&document.fullscreenEnabled!==!1){Ql.hidden=!1;let i=()=>document.fullscreenElement?document.exitFullscreen():Gd.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{});Ql.addEventListener("click",()=>{i(),Ql.blur()}),addEventListener("keydown",t=>{t.code==="KeyF"&&i()}),document.addEventListener("fullscreenchange",()=>Ql.textContent=document.fullscreenElement?"\u2715":"\u26F6")}Si("cam",Ep);bp();var Tp=()=>{Zt("gear").textContent=Se?"\u26F7\uFE0F":"\u{1F3C2}",Zt("gear").title="Equipament: "+(Se?"Freeski":"Snowboard")};Si("gear",()=>{Se=!Se,Nn.set("mm_ski",Se?1:0),Tp()});Tp();var mn={w:0,cap:0,vest:0,fit:0,brd:0,gc:0,gs:0,hr:0,st:1},wp=["w","cap","vest","fit","brd","gc","gs","hr","st"],Da=()=>{let i=wp.map(t=>mn[t]).join("");return"SR-"+i.slice(0,4)+"-"+i.slice(4,8)+"-"+i.slice(8)},rc=i=>{let t=String(i||"").replace(/\D/g,"");if(t.length!==9)return null;let e={};return wp.forEach((n,s)=>e[n]=+t[s]),e.w>1||e.st>1||e.cap>3||e.vest>3||e.fit>3||e.brd>3||e.gc>3||e.gs>3||e.hr>3?null:e},Ba=!1,Vd=0,Hi=(i,t)=>{if(Object.assign(mn,i),it.applyLook(mn),t)try{localStorage.setItem("mm_look",Da())}catch{}};{let i=null;try{let t=new URLSearchParams(location.search).get("look");i=rc(t)||rc(localStorage.getItem("mm_look"))}catch{}i?Hi(i,!0):it.applyLook(mn)}var Ca={cap:[["#1c1a1d"],["#c8262d","#fff"],["#234a8e","#fff"],["#d9a22b","#8c9096"]],vest:[["#d3241f","#f2b52a"],["#2b5fa8","#efe3bf"],["#2f6b45","#c9252b"],["#f1f3f6","#aab3bf"]],fit:[["#f6f0e4","#4a2f1c"],["#23262c","#3a5f8f"],["#f6f0e4","#5a6b3a"],["#f4f5f7","#3a3f47"]],brd:[["#d8343f","#b8c0c8"],["#6fc3e8","#dfe8f0"],["#1b1d21","#d4a73a"],["#2fe65a","#23262b"]],gc:[["#050608","#9fdcf2"],["#1f5fb8","#cfeaff"],["#d9801a","#ffe0a0"],["#c23d7a","#ffc8e0"]],hf:{cap:[["#f4f1ea","#e9a3b8"],["#2bb5a9"],["#7a1f3d","#f4f1ea"],["#7b4fb0","#d9c8ee"]],vest:[["#e8809f","#fff"],["#1fa79d","#fff1f4"],["#7a1f3d","#f0dcc0"],["#26282e","#e8809f"]],fit:[["#f4f5f7","#7a1f3d"],["#f3b6c8","#26282e"],["#e6b34a","#1f2f55"],["#c9ced6","#5a3a7a"]],brd:[["#f06a96","#f4d9e2"],["#1fc7b8","#e8fffc"],["#f4f1ea","#e0a98f"],["#8a4fd6","#2a1f3d"]]},hrm:[["#f5f4ef"],["#a7adb5"],["#6b4a32"],null],hrf:[["#6b4a32"],["#1c1a1d"],["#e8c777"],["#b5461f"]]},mv=i=>i?i[1]?`linear-gradient(135deg,${i[0]} 50%,${i[1]} 50%)`:i[0]:"transparent";function Ap(){let i=Zt("lookp");i.innerHTML="";let t=(l,c,h)=>{let u=document.createElement("button");return u.className=c,u.innerHTML=l,u.onclick=()=>{$i(),h(),Ap(),u.blur},u},e=document.createElement("h3");e.innerHTML="<span>Aspect</span>",e.appendChild(t("\u2715","sm",()=>dc(!1))),i.appendChild(e);let n=document.createElement("div");n.className="row",n.appendChild(t("\u{1F468}","sw"+(mn.w?"":" on"),()=>Hi({w:0,hr:0},1))),n.appendChild(t("\u{1F469}","sw"+(mn.w?" on":""),()=>Hi({w:1,hr:0},1))),i.appendChild(n);let s=(l,c,h,u)=>{let f=document.createElement("div");f.className="row",f.innerHTML="<span>"+l+"</span>";for(let d=0;d<4;d++){let g=t(u?u[d]:h[d]?"":"\u{1F6AB}","sw"+(mn[c]===d?" on":""),()=>Hi({[c]:d},1));h&&h[d]&&(g.style.background=mv(h[d])),f.appendChild(g)}i.appendChild(f)};{let l=mn.w?Ca.hf:Ca;s("\u{1F9E2}","cap",l.cap),s("\u{1F9BA}","vest",l.vest),s("\u{1F456}","fit",l.fit),s(Se?"\u26F7\uFE0F":"\u{1F3C2}","brd",l.brd)}if(s("\u{1F576}\uFE0F","gc",Ca.gc),s("\u25FB","gs",[null,null,null,null],["\u25AD","\u25CB","\u25AC","\u25D9"]),s(mn.w?"\u{1F487}":"\u{1F9D4}","hr",mn.w?Ca.hrf:Ca.hrm),!mn.w){let l=document.createElement("div");l.className="row",l.innerHTML="<span>\u{1F468}</span>",l.appendChild(t(mn.st?"Schnauz \u2713":"Schnauz","sm",()=>Hi({st:mn.st?0:1},1))),i.appendChild(l)}let r=document.createElement("div");r.className="row";let a=document.createElement("input");a.value=Da(),a.id="lkcode",a.spellcheck=!1,r.appendChild(a),r.appendChild(t("\u2713","sm",()=>{let l=rc(a.value);l?Hi(l,1):a.style.borderColor="#f55"})),r.appendChild(t("\u29C9","sm",()=>{try{navigator.clipboard.writeText(Da())}catch{a.select(),document.execCommand("copy")}})),r.appendChild(t("\u{1F517}","sm",()=>{let l=location.origin+location.pathname+"?look="+Da();try{navigator.clipboard.writeText(l)}catch{}})),i.appendChild(r);let o=document.createElement("div");o.className="row",o.appendChild(t("\u{1F3B2}","sm",()=>{let l=c=>Math.floor(Math.random()*c);Hi({cap:l(4),vest:l(4),fit:l(4),brd:l(4),gc:l(4),gs:l(4),hr:l(mn.w?4:3),st:l(2)},1)})),i.appendChild(o)}function dc(i){Ba=i,Zt("lookp").classList.toggle("on",i),document.body.classList.toggle("lkopen",i),i&&Ap(),pe.zoom=i?2.3:1,pe.updateProjectionMatrix()}Si("lk",()=>dc(!Ba));function du(i){Xi=i,Ot=qd[i],qi.position.set(...Ot.sp),dy(),fy(),Fe.fog.color.setHex(Ot.fog[0]),Fe.fog.near=Ot.fog[1],Fe.fog.far=Ot.fog[2],ur.material.opacity=Ot.fo,ur.material.size=Ot.fs,$d.color.setHex(Ot.snow);for(let t of Ay)t.color.setHex(16777215).lerp(new Pt(Ot.fog[0]),.12);tc.color.setHex(Ot.hemi[0]),tc.groundColor.setHex(Ot.hemi[1]),tc.intensity=Ot.hemi[2],qi.color.setHex(Ot.sun[0]),qi.intensity=Ot.sun[1],by.color.setHex(Ot.stone),dp(),gs.length=0,[...Tn.keys()].forEach(ou),uc.clear(),S.x=0,S.z=0,oc(0,0,!0),S.y=be(0,0),Rp()}function Rp(){document.querySelectorAll(".card").forEach(i=>{let t=+i.dataset.m;i.classList.toggle("on",t===Xi),i.querySelector("small").textContent="Record "+(Nn.get("mm4_"+t+"_free")||0)})}var Xi=Math.min(2,Math.max(0,Nn.get("mm_berg")|0));document.querySelectorAll(".card").forEach(i=>i.addEventListener("click",()=>{$i();let t=+i.dataset.m;t!==Xi&&(Xi=t,Nn.set("mm_berg",Xi),du(Xi))}));window.onBack=()=>Ie==="play"?(bs("pause"),!0):Ie!=="menu"?(Mp(),!0):!1;window.onHide=()=>{Ie==="play"&&(gp(),bs("pause")),Ue&&Ue.suspend()};document.addEventListener("visibilitychange",()=>{document.hidden&&window.onHide()});var Wd=new F,ps=0;function gv(i){let t=performance.now()/1e3;oc(S.x,S.z),nn.position.set(S.x,S.y+.8,S.z),nn.rotation.set(0,-S.yaw+Math.PI/2+S.spin,0,"YXZ"),Mi.rotation.set(0,Math.PI/2,0),ii.rotation.set(0,-Math.PI/2,0);let e=Math.sin(S.yaw),n=-Math.cos(S.yaw),s=be(S.x,S.z),r=S.air?0:Math.atan2(be(S.x+e*.6,S.z+n*.6)-be(S.x-e*.6,S.z-n*.6),1.2);nn.rotation.set(0,-S.yaw,0),Mi.rotation.set(0,0,0),nn.rotateX(r+S.flip),nn.rotateY(S.stance+S.spin),nn.rotateZ(S.air?0:-Lt.steer*.35),S.bail&&nn.rotateZ(1.4),ap(i,S.air&&Lt.grab?1:0,S.charging?S.charge:0,S.air,S.v,t),nn.visible=!(S.safe>0&&Ie==="play"&&Math.floor(S.safe*10)%2);{let h=Math.max(0,S.y-s),u=.5+(1+h*.5)*sn.lf*.9,f=.25+h*sn.lf*.6;Pa.position.set(S.x+sn.dx*f,s+.14,S.z+sn.dz*f),Nd.setFromEuler(qy.set(-Math.PI/2+r,0,0)),Pa.quaternion.copy(Nd).multiply(Wy.setFromAxisAngle(Xy,sn.a)),Pa.scale.set(1.2+u,.9+h*.05,1),Pa.material.opacity=.42/(1+h*.22)*(Ie==="menu"?0:1)}ac.position.copy(pe.position),ni.tm.value=performance.now()/1e3,Ky(),jy(t),ev(i);let a=Zi&&Ie!=="menu";ru.value=a?.8:5.6;for(let h of Vy)h.visible=!a;let o=!a||gn>.04;for(let h of it.arms){for(let u of[h.fore,h.el,h.hand,h.cuff])u.visible=o;for(let u of[h.up,h.sh])u.visible=!a&&o}if(a){nn.visible=gn>.04,lr+=(S.yaw-lr)*Math.min(1,i*10);let h=S.air?Math.atan2(S.vy,Math.max(4,S.v))*.7:r;if(ec+=(h-ec)*Math.min(1,i*(S.air?4:9)),S.air)_s=S.flip;else{let u=_s-_n*Math.round(_s/_n);_s-=u*Math.min(1,i*9)}if(S.air)cr=S.spin;else{let u=cr-_n*Math.round(cr/_n);cr-=u*Math.min(1,i*9)}if(nc+=((S.air||S.rail?0:-Lt.steer*.18)+(S.bail?.9:0)-nc)*Math.min(1,i*6),pe.position.set(S.x+Math.sin(lr)*(.5-.5*gn),S.y+2.3-(S.charging?S.charge*.5:0),S.z-Math.cos(lr)*(.5-.5*gn)),pe.rotation.set(ec+_s-.12*gn,-lr+cr,nc,"YXZ"),gn>.04){let u=Math.min(1,gn);nn.position.lerp(xe(-.75,-1.2,-iv).applyQuaternion(pe.quaternion).add(pe.position),u),nn.quaternion.slerp(sv.copy(pe.quaternion).multiply(av).multiply(ov).multiply(rv.setFromAxisAngle(rp,S.stance)),u)}if(ki>0&&(ki-=i,pe.position.x+=(Math.random()-.5)*ki),pe.fov=(70+Math.min(20,S.v*.6))*(1-.32*Math.min(1,gn)),pe.updateProjectionMatrix(),gn>.04&&ms!=="d"){nn.updateMatrixWorld(!0);let u=(Se?xe(1,0,0):xe(0,0,-1)).transformDirection(nn.matrixWorld),f=(Se?xe(-.6,0,0):xe(0,0,.6)).applyMatrix4(nn.matrixWorld);zi.normal.copy(u),zi.constant=-u.dot(f)}else zi.normal.set(0,1,0),zi.constant=1e6}else{zi.normal.set(0,1,0),zi.constant=1e6,ps+=(S.yaw*.75-ps)*Math.min(1,i*3);let h=S.z+Math.cos(ps)*6.4,u=Dn(S.x,S.z),f=u.v>8&&S.y<be(S.x+(S.x<u.c?-14:14),S.z)-6,d=f?Math.max(Dn(u.c,h).c-5,Math.min(Dn(u.c,h).c+5,S.x-Math.sin(ps)*6.4)):S.x-Math.sin(ps)*6.4,g=Math.max(S.y+3.4,be(d,h)+2);if(pe.position.set(d,pe.position.y+(g-pe.position.y)*Math.min(1,i*6),h),Math.abs(pe.position.y-g)>15&&(pe.position.y=g),Wd.set(S.x+Math.sin(ps)*5,S.y+.6,S.z-Math.cos(ps)*5),pe.lookAt(Wd),Ie==="menu"&&Ba){Vd+=i*.5;let v=Math.sin(Vd)*.8;pe.position.set(S.x+Math.sin(v)*9-1.2,S.y+2.2,S.z-Math.cos(v)*9),pe.lookAt(S.x,S.y+1.5,S.z)}else pe.zoom!==1&&!Ba&&(pe.zoom=1,pe.updateProjectionMatrix());ki>0&&(ki-=i,pe.position.x+=(Math.random()-.5)*ki),pe.fov=62+Math.min(14,S.v*.45),pe.updateProjectionMatrix()}let l=Zy.geometry.attributes.position;Zh.forEach((h,u)=>{h.l>0?(h.l-=i,h.x+=h.vx*i,h.y+=h.vy*i,h.z+=h.vz*i,h.vy-=9*i,l.setXYZ(u,h.x,h.y,h.z)):l.setXYZ(u,0,1e5,0)}),l.needsUpdate=!0;{let h=Na.attributes.position,u=Na.attributes.color;lp.forEach((f,d)=>{if(f.l>0){f.l-=i,f.x+=f.vx*i,f.y+=f.vy*i,f.z+=f.vz*i;let g=1-2*i;f.vx*=g,f.vz*=g,f.vy=f.vy*g-1.2*i,h.setXYZ(d,f.x,f.y,f.z);let v=Math.max(0,f.l/f.L);u.setXYZW(d,.96,.98,1,v*.5)}else h.setXYZ(d,0,1e5,0)}),h.needsUpdate=u.needsUpdate=!0}ur.position.set(S.x-20,S.y-12,S.z-30);let c=ur.geometry.attributes.position.array;for(let h=1;h<c.length;h+=3)c[h]-=i*(2+h%7*.3)*Ot.fall,c[h]<0&&(c[h]+=40),c[h-1]+=i*Ot.wind*(1+h%5*.1),c[h-1]>40&&(c[h-1]-=40);ur.geometry.attributes.position.needsUpdate=!0,dr.render(Fe,pe)}function _v(){Zt("score").textContent=Ki+" Puncts"+(Yi>1?"  \xD7"+Yi:""),Zt("pad").style.opacity=mr==="auto"&&vs>=eu?.35:1,Zt("sub").textContent=(mr==="auto"?vs>=eu?"Autopilot \xB7 ":"Ti vas \xB7 ":"")+Math.round(S.dist)+" m",Zt("speed").textContent=Math.round(S.v*3.6)+" km/h",Zt("msg").style.opacity=hc>0?1:0;let i=Math.max(0,Math.ceil((-S.z-Ss-8)/Ms)),t=_r(S.x,i)+S.z,e=!1;if(Dn(S.x,S.z).v<2)for(let n=12;n<=48;n+=6)Dn(S.x+Math.sin(S.yaw)*n,S.z-Math.cos(S.yaw)*n).v>10&&(e=!0);Zt("warn").textContent=Ie!=="play"?"":e?"\u26A0 Foppa!":Ji(i).h>0&&t>0&&t<55?Ji(i).cliff?"\u26A0 Grip!":"\u26A0 Spunda stippa":"",Zt("charge").style.width=(S.charging?S.charge*100:0)+"%"}var Xd=0,jl=0;function su(i){let t=Math.min(.1,(i-Xd)/1e3||0);if(Xd=i,Ie==="play")for(hc-=t,jl+=t;jl>=1/90&&Ie==="play";)xp(1/90),jl-=1/90;else jl=0;if(Ie==="menu"){S.z-=t*6,S.y=be(S.x,S.z),S.v=6;{let e=Date.now()-fc;if(e>=qh)return ka("auto"),requestAnimationFrame(su);let n=Math.ceil((qh-e)/1e3);n!==kd&&(kd=n,Zt("cd").textContent=n+" s"),Zt("tbar").style.width=e/qh*100+"%"}}gv(t),_v(),hr&&(hr.gain.value=!ys&&Ie==="play"&&!S.air?Math.min(.08,S.v/380+Math.abs(Lt.steer)*.03):0),requestAnimationFrame(su)}du(Xi);bs("menu");requestAnimationFrame(su);window.__t={lkSet:Hi,lkCode:Da,lkParse:rc,lkToggle:dc,LK:mn,rig:it,pow:cc,mkHut:(i,t)=>{let e=new De;return jd({x:i,z:t},e),Fe.add(e),e},mkIbex:(i,t,e,n)=>{let s=new De;return tp({x:i,z:t,ry:e,s:n},s),Fe.add(s),s},get fflip(){return _s},R:dr,get trailN(){return si.length},get dentsOn(){return Ua.filter(i=>i.visible).length},get idle(){return vs},get fpv(){return Zi},get combo(){return Yi},setScore:i=>{Ki=i},setMountain:du,get inp2(){return Lt},setSki:i=>{Se=i},get plan(){return Ln},ground:be,canyon:Dn,pose:ap,hero:nn,cam:pe,scene:Fe,band:Ji,lip:_r,P:S,inp:Lt,reset:ka,update:xp,jumpDown:uu,jumpUp:fu,chunks:Tn,stream:oc,get state(){return Ie},get score(){return Ki},R:dr};})();
