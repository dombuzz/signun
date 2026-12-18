(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qu=0,zc=1,Yu=2;var la=1,Zu=2,Zs=3,Ii=0,Ze=1,De=2,es=0,Js=1,kc=2,Hc=3,Gc=4,Ju=5;var ns=100,$u=101,Ku=102,Qu=103,ju=104,td=200,ed=201,nd=202,id=203,Vc=204,Wc=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,dd=214,lo=0,co=1,ho=2,zs=3,uo=4,fo=5,po=6,mo=7,ca=0,fd=1,pd=2,$n=0,Xc=1,qc=2,Yc=3,Zc=4,Jc=5,$c=6,Kc=7;var Qc=300,is=301,$s=302,Yo=303,Zo=304,ks=1e3,Xn=1001,go=1002,He=1003,md=1004;var ha=1005;var on=1006,Jo=1007;var gi=1008;var un=1009,jc=1010,th=1011,Ks=1012,$o=1013,zn=1014,Cn=1015,kn=1016,Ko=1017,Qo=1018,ss=1020,eh=35902,nh=35899,ih=1021,sh=1022,Hn=1023,ui=1026,_i=1027,jo=1028,tl=1029,Li=1030,el=1031;var nl=1033,ua=33776,da=33777,fa=33778,pa=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,ma=37490,dl=37491,fl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,yl=37814,vl=37815,Ml=37816,Sl=37817,bl=37818,El=37819,Tl=37820,wl=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,ga=36285,Ll=36286;var Ar=2300,_o=2301,ao=2302,Ic=2303,Lc=2400,Dc=2401,Nc=2402;var gd=3200;var _a=0,_d=1,xi="",Xe="srgb",Rr="srgb-linear",Cr="linear",ne="srgb";var oo=7680;var xd=519,yd=512,vd=513,Md=514,rh=515,Sd=516,bd=517,ah=518,oh=519,lh=35044;var ch="300 es",En=2e3,Hs=2001;function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=Pr("canvas");return i.style.display="block",i}var fu={},Gs=null;function Ir(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function Td(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=Td(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=Td(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Er(...i){let t=i.join(" ");t in fu||(fu[t]=!0,Lt(...i))}function wd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ad={[lo]:lo,[ho]:po,[uo]:uo,[zs]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:zs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rc=Math.PI/180,xo=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Mp(i,t){return(i%t+t)%t}function ac(i,t,e){return(1-e)*i+e*t}function Rd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cd(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pd(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;var yt=mh,qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);m=Math.sin(m*v)/E,o=Math.sin(o*v)/E,c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+M*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+M*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;var F=gh,oc=new F,pu=new qe,_h=class _h{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],p=s[3],m=s[6],v=s[1],E=s[4],y=s[7],A=s[2],w=s[5],_=s[8];return r[0]=a*M+o*v+c*A,r[3]=a*p+o*E+c*w,r[6]=a*m+o*y+c*_,r[1]=l*M+h*v+u*A,r[4]=l*p+h*E+u*w,r[7]=l*m+h*y+u*_,r[2]=d*M+f*v+g*A,r[5]=d*p+f*E+g*w,r[8]=d*m+f*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*l-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_h.prototype.isMatrix3=!0;var Ft=_h,lc=new Ft,mu=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Kt=Sp();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Pr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Ep=0,hc=new F,Ye=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=on,a=gi,o=Hn,c=un,l=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=rs(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Qc;Ye.DEFAULT_ANISOTROPY=1;var xh=class xh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],M=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,y=(f+1)/2,A=(m+1)/2,w=(h+d)/4,_=(u+M)/4,x=(g+p)/4;return E>y&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=x/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;var _e=xh,vo=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qo=class qo{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,M,p)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,M,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-M*l,e[9]=-o*c,e[2]=M-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d-M*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,wp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Si.crossVectors(n,fn),Si.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Si.crossVectors(n,fn)),Si.normalize(),Na.crossVectors(fn,Si),s[0]=Si.x,s[4]=Na.x,s[8]=fn.x,s[1]=Si.y,s[5]=Na.y,s[9]=fn.y,s[2]=Si.z,s[6]=Na.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],E=n[7],y=n[11],A=n[15],w=s[0],_=s[4],x=s[8],P=s[12],R=s[1],D=s[5],L=s[9],N=s[13],C=s[2],k=s[6],G=s[10],z=s[14],J=s[3],X=s[7],j=s[11],et=s[15];return r[0]=a*w+o*R+c*C+l*J,r[4]=a*_+o*D+c*k+l*X,r[8]=a*x+o*L+c*G+l*j,r[12]=a*P+o*N+c*z+l*et,r[1]=h*w+u*R+d*C+f*J,r[5]=h*_+u*D+d*k+f*X,r[9]=h*x+u*L+d*G+f*j,r[13]=h*P+u*N+d*z+f*et,r[2]=g*w+M*R+p*C+m*J,r[6]=g*_+M*D+p*k+m*X,r[10]=g*x+M*L+p*G+m*j,r[14]=g*P+M*N+p*z+m*et,r[3]=v*w+E*R+y*C+A*J,r[7]=v*_+E*D+y*k+A*X,r[11]=v*x+E*L+y*G+A*j,r[15]=v*P+E*N+y*z+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=c*f-l*d,E=o*f-l*u,y=o*d-c*u,A=a*f-l*h,w=a*d-c*h,_=a*u-o*h;return e*(M*v-p*E+m*y)-n*(g*v-p*A+m*w)+s*(g*E-M*A+m*_)-r*(g*y-M*w+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*a,E=e*c-s*a,y=e*l-r*a,A=n*c-s*o,w=n*l-r*o,_=s*l-r*c,x=h*M-u*g,P=h*p-d*g,R=h*m-f*g,D=u*p-d*M,L=u*m-f*M,N=d*m-f*p,C=v*N-E*L+y*D+A*R-w*P+_*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return t[0]=(o*N-c*L+l*D)*k,t[1]=(s*L-n*N-r*D)*k,t[2]=(M*_-p*w+m*A)*k,t[3]=(d*w-u*_-f*A)*k,t[4]=(c*R-a*N-l*P)*k,t[5]=(e*N-s*R+r*P)*k,t[6]=(p*y-g*_-m*E)*k,t[7]=(h*_-d*y+f*E)*k,t[8]=(a*L-o*R+l*x)*k,t[9]=(n*R-e*L-r*x)*k,t[10]=(g*w-M*y+m*v)*k,t[11]=(u*y-h*w-f*v)*k,t[12]=(o*P-a*D-c*x)*k,t[13]=(e*D-n*P+s*x)*k,t[14]=(M*E-g*A-p*v)*k,t[15]=(h*A-u*E+d*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,M=a*h,p=a*u,m=o*u,v=c*l,E=c*h,y=c*u,A=n.x,w=n.y,_=n.z;return s[0]=(1-(M+m))*A,s[1]=(f+y)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(p-v)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),c=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let l=1/a,h=1/o,u=1/c;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=En,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===En)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===En)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qo.prototype.isMatrix4=!0;var ie=qo,Ms=new F,Nn=new ie,Tp=new F(0,0,0),wp=new F(1,1,1),Si=new F,Na=new F,fn=new F,_u=new ie,xu=new qe,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,yu=new F,Ss=new qe,si=new ie,Ua=new F,mr=new F,Rp=new F,Cp=new qe,vu=new F(1,0,0),Mu=new F(0,1,0),Su=new F(0,0,1),bu={type:"added"},Pp={type:"removed"},bs={type:"childadded",child:null},uc={type:"childremoved",child:null},Re=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Tn,n=new qe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ft}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return yu.copy(t).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(mr,Ua,this.up):si.lookAt(Ua,mr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(si),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),bs.child=t,this.dispatchEvent(bs),bs.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new F(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),m=this._getHandJoint(l,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Mp(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dc(a,r,t+1/3),this.g=dc(a,r,t),this.b=dc(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Kt.workingToColorSpace(en.copy(this),t),Math.round(Yt(en.r*255,0,255))*65536+Math.round(Yt(en.g*255,0,255))*256+Math.round(Yt(en.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Xe){Kt.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Fa);let n=ac(bi.h,Fa.h,e),s=ac(bi.s,Fa.s,e),r=ac(bi.l,Fa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Rt;Rt.NAMES=Id;var Nr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new F,ri=new F,fc=new F,ai=new F,Es=new F,Ts=new F,Eu=new F,pc=new F,mc=new F,gc=new F,_c=new _e,xc=new _e,yc=new _e,ci=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ri.subVectors(n,e),fc.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(ri),c=Un.dot(fc),l=ri.dot(ri),h=ri.dot(fc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return _c.setScalar(0),xc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Ts.subVectors(r,n),pc.subVectors(t,n);let c=Es.dot(pc),l=Ts.dot(pc);if(c<=0&&l<=0)return e.copy(n);mc.subVectors(t,s);let h=Es.dot(mc),u=Ts.dot(mc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Es,a);gc.subVectors(t,r);let f=Es.dot(gc),g=Ts.dot(gc);if(g>=0&&f<=g)return e.copy(r);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ts,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Eu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Eu,o);let m=1/(p+M+d);return a=M*m,o=d*m,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),Ba.subVectors(this.max,gr),ws.subVectors(t.a,gr),As.subVectors(t.b,gr),Rs.subVectors(t.c,gr),Ei.subVectors(As,ws),Ti.subVectors(Rs,As),Yi.subVectors(ws,Rs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Yi.z,Yi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Yi.z,0,-Yi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Yi.y,Yi.x,0];return!vc(e,ws,As,Rs,Ba)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,ws,As,Rs,Ba))?!1:(za.crossVectors(Ei,Ti),e=[za.x,za.y,za.z],vc(e,ws,As,Rs,Ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,Oa=new Yn,ws=new F,As=new F,Rs=new F,Ei=new F,Ti=new F,Yi=new F,gr=new F,Ba=new F,za=new F,Zi=new F;function vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ae=new F,ka=new yt,Lp=0,Le=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}};var Fr=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dp=new Yn,_r=new F,Mc=new F,di=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Mc)),this.expandByPoint(_r.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Np=0,bn=new ie,Sc=new Re,Cs=new F,pn=new Yn,xr=new Yn,ke=new F,xe=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(pn.min,xr.min),pn.expandByPoint(ke),ke.addVectors(pn.max,xr.max),pn.expandByPoint(ke)):(pn.expandByPoint(xr.min),pn.expandByPoint(xr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ke.fromBufferAttribute(o,l),c&&(Cs.fromBufferAttribute(t,l),ke.add(Cs)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,c[P]=new F;let h=new F,u=new F,d=new F,f=new yt,g=new yt,M=new yt,p=new F,m=new F;function v(P,R,D){l[P]=l[R]=l[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),M.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),M.sub(f);let L=1/(g.x*M.y-M.x*g.y);isFinite(L)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(L),o[P].add(p),o[R].add(p),o[D].add(p),c[P].add(m),c[R].add(m),c[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let D=E[P],L=D.start,N=D.count;for(let C=L,k=L+N;C<k;C+=3)v(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new F,A=new F,w=new F,_=new F;function x(P){w.fromBufferAttribute(s,P),_.copy(w);let R=o[P];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),A.crossVectors(_,R);let L=A.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,R=n.count;P<R;++P)l[P]&&x(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Le(d,h,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},So=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new F,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.data.array)}},bc=new F,Up=new F,Fp=new Ft,mn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Op=0,On=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Js,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Wc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xs=class extends On{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ps,yr=new F,Is=new F,Ls=new F,Ds=new yt,vr=new yt,Ld=new ie,Ha=new F,Mr=new F,Ga=new F,wu=new yt,Ec=new yt,Au=new yt,zr=class extends Re{constructor(t=new Xs){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new So(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Br(n,3,0,!1)),Ps.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Va(Ha.set(-.5,-.5,0),Ls,a,Is,s,r),Va(Mr.set(.5,-.5,0),Ls,a,Is,s,r),Va(Ga.set(.5,.5,0),Ls,a,Is,s,r),wu.set(0,0),Ec.set(1,0),Au.set(1,1);let o=t.ray.intersectTriangle(Ha,Mr,Ga,!1,yr);if(o===null&&(Va(Mr.set(-.5,.5,0),Ls,a,Is,s,r),Ec.set(0,1),o=t.ray.intersectTriangle(Ha,Ga,Mr,!1,yr),o===null))return;let c=t.ray.origin.distanceTo(yr);c<t.near||c>t.far||e.push({distance:c,point:yr.clone(),uv:ci.getInterpolation(yr,Ha,Mr,Ga,wu,Ec,Au,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Va(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vr.x=r*Ds.x-s*Ds.y,vr.y=s*Ds.x+r*Ds.y):vr.copy(Ds),i.copy(t),i.x+=vr.x,i.y+=vr.y,i.applyMatrix4(Ld)}var li=new F,Tc=new F,Wa=new F,Xa=new F,kr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),c=-Xa.dot(Wa),l=Xa.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(Wa,d),f}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,E=n.z-a.z,y=Math.abs(c),A=Math.abs(l),w=Math.abs(h),_,x,P,R,D,L,N,C,k,G,z,J;if(y>=A&&y>=w?(P=c,L=u,k=g,J=m,c>=0?(_=l,x=h,R=d,D=f,N=M,C=p,G=v,z=E):(_=h,x=l,R=f,D=d,N=p,C=M,G=E,z=v)):A>=w?(P=l,L=d,k=M,J=v,l>=0?(_=h,x=c,R=f,D=u,N=p,C=g,G=E,z=m):(_=c,x=h,R=u,D=f,N=g,C=p,G=m,z=E)):(P=h,L=f,k=p,J=E,h>=0?(_=c,x=l,R=u,D=d,N=g,C=M,G=m,z=v):(_=l,x=c,R=d,D=u,N=M,C=g,G=v,z=m)),P===0)return null;let X=_/P,j=x/P,et=1/P,Mt=R-X*L,Ut=D-j*L,$=N-X*k,ft=C-j*k,St=G-X*J,Pt=z-j*J,gt=St*ft-Pt*$,kt=Mt*Pt-Ut*St,Te=$*Ut-ft*Mt;if(s){if(gt<0||kt<0||Te<0)return null}else if((gt<0||kt<0||Te<0)&&(gt>0||kt>0||Te>0))return null;let Dt=gt+kt+Te;if(Dt===0)return null;let re=et*(gt*L+kt*k+Te*J);return(Dt>0?re<0:re>0)?null:this.at(re/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new ie,Ji=new kr,qa=new di,Cu=new F,Ya=new F,Za=new F,Ja=new F,wc=new F,$a=new F,Pu=new F,Ka=new F,ce=class extends Re{constructor(t=new xe,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(wc.fromBufferAttribute(u,t),a?$a.addScaledVector(wc,h):$a.addScaledVector(wc.sub(e),h))}e.add($a)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(qa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(qa,Cu)===null||Ji.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let w=o.getX(y),_=o.getX(y+1),x=o.getX(y+2);s=Qa(this,m,t,n,l,h,u,w,_,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){let v=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);s=Qa(this,a,t,n,l,h,u,v,E,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=E;y<A;y+=3){let w=y,_=y+1,x=y+2;s=Qa(this,m,t,n,l,h,u,w,_,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){let v=p,E=p+1,y=p+2;s=Qa(this,a,t,n,l,h,u,v,E,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Bp(i,t,e,n,s,r,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ii,o),c===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ka);return l<e.near||l>e.far?null:{distance:l,point:Ka.clone(),object:i}}function Qa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ya),i.getVertexPosition(c,Za),i.getVertexPosition(l,Ja);let h=Bp(i,t,e,n,Ya,Za,Ja,Pu);if(h){let u=new F;ci.getBarycoord(Pu,Ya,Za,Ja,u),s&&(h.uv=ci.getInterpolatedAttribute(s,o,c,l,u,new yt)),r&&(h.uv1=ci.getInterpolatedAttribute(r,o,c,l,u,new yt)),a&&(h.normal=ci.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};ci.getNormal(Ya,Za,Ja,d.normal),h.face=d,h.barycoord=u}return h}var Hr=class extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,c,l=He,h=He,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new ie,Iu=new ie,ja=[],Lu=new Yn,zp=new ie,Sr=new ce,br=new di,Vr=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Lu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),br.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Iu.multiplyMatrices(n,Ns),Sr.matrixWorld=Iu,Sr.raycast(t,ja);for(let a=0,o=ja.length;a<o;a++){let c=ja[a];c.instanceId=r,c.object=this,e.push(c)}ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,jo,Cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new di,kp=new yt(.5,.5),to=new F,Ai=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],M=r[9],p=r[10],m=r[11],v=r[12],E=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-g,A-v).normalize(),s[1].setComponents(l+a,f+h,m+g,A+v).normalize(),s[2].setComponents(l+o,f+u,m+M,A+E).normalize(),s[3].setComponents(l-o,f-u,m-M,A-E).normalize(),n)s[4].setComponents(c,d,p,y).normalize(),s[5].setComponents(l-c,f-d,m-p,A-y).normalize();else if(s[4].setComponents(l-c,f-d,m-p,A-y).normalize(),e===En)s[5].setComponents(l+c,f+d,m+p,A+y).normalize();else if(e===Hs)s[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=kp.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Du=new ie,bo=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(Du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ai),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ki=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nu=new ie,Uc=new kr,eo=new di,no=new F,qs=class extends Re{constructor(t=new xe,e=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Nu.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,M=f;g<M;g++){let p=l.getX(g);no.fromBufferAttribute(u,p),Uu(no,p,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,M=f;g<M;g++)no.fromBufferAttribute(u,g),Uu(no,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uu(i,t,e,n,s,r,a){let o=Uc.distanceSqToPoint(i);if(o<e){let c=new F;Uc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wr=class extends Ye{constructor(t=[],e=is,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends Ye{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Ye{constructor(t,e,n=zn,s,r,a,o=He,c=He,l,h=ui,u=1){if(h!==ui&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends pi{constructor(t,e=zn,n=is,s,r,a=He,o=He,c,l=ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ge=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(M,p,m,v,E,y,A,w,_,x,P){let R=y/_,D=A/x,L=y/2,N=A/2,C=w/2,k=_+1,G=x+1,z=0,J=0,X=new F;for(let j=0;j<G;j++){let et=j*D-N;for(let Mt=0;Mt<k;Mt++){let Ut=Mt*R-L;X[M]=Ut*v,X[p]=et*E,X[m]=C,l.push(X.x,X.y,X.z),X[M]=0,X[p]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(Mt/_),u.push(1-j/x),z+=1}}for(let j=0;j<x;j++)for(let et=0;et<_;et++){let Mt=d+et+k*j,Ut=d+et+k*(j+1),$=d+(et+1)+k*(j+1),ft=d+(et+1)+k*j;c.push(Mt,Ut,ft),c.push(Ut,$,ft),J+=6}o.addGroup(f,J,P),f+=J,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qi=class i extends xe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,M=s+1,p=new F,m=new F;for(let v=0;v<=g;v++){let E=0,y=0,A=0,w=0;if(v<=n){let P=v/n,R=P*Math.PI/2;y=-h-t*Math.cos(R),A=t*Math.sin(R),w=-t*Math.cos(R),E=P*u}else if(v<=n+r){let P=(v-n)/r;y=-h+P*e,A=t,w=0,E=u+P*d}else{let P=(v-n-r)/n,R=P*Math.PI/2;y=h+t*Math.sin(R),A=t*Math.cos(R),w=t*Math.sin(R),E=u+d+P*u}let _=Math.max(0,Math.min(1,E/f)),x=0;v===0?x=.5/s:v===g&&(x=-.5/s);for(let P=0;P<=s;P++){let R=P/s,D=R*Math.PI*2,L=Math.sin(D),N=Math.cos(D);m.x=-A*N,m.y=y,m.z=A*L,o.push(m.x,m.y,m.z),p.set(-A*N,w,A*L),p.normalize(),c.push(p.x,p.y,p.z),l.push(R+x,_)}if(v>0){let P=(v-1)*M;for(let R=0;R<s;R++){let D=P+R,L=P+R+1,N=v*M+R,C=v*M+R+1;a.push(D,L,N),a.push(L,C,N)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Yr=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new F,h=new yt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,M=[],p=n/2,m=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function v(){let y=new F,A=new F,w=0,_=(e-t)/n;for(let x=0;x<=r;x++){let P=[],R=x/r,D=R*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,C=N*c+o,k=Math.sin(C),G=Math.cos(C);A.x=D*k,A.y=-R*n+p,A.z=D*G,u.push(A.x,A.y,A.z),y.set(k,_,G).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-R),P.push(g++)}M.push(P)}for(let x=0;x<s;x++)for(let P=0;P<r;P++){let R=M[P][x],D=M[P+1][x],L=M[P+1][x+1],N=M[P][x+1];(t>0||P!==0)&&(h.push(R,D,N),w+=3),(e>0||P!==r-1)&&(h.push(D,L,N),w+=3)}l.addGroup(m,w,0),m+=w}function E(y){let A=g,w=new yt,_=new F,x=0,P=y===!0?t:e,R=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let L=0;L<=s;L++){let C=L/s*c+o,k=Math.cos(C),G=Math.sin(C);_.x=P*G,_.y=p*R,_.z=P*k,u.push(_.x,_.y,_.z),d.push(0,R,0),w.x=k*.5+.5,w.y=G*.5*R+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){let N=A+L,C=D+L;y===!0?h.push(C,C+1,N):h.push(C+1,C,N),x+=3}l.addGroup(m,x,y===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class i extends wn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new F,y=new F,A=new F;for(let w=0;w<e.length;w+=3)f(e[w+0],E),f(e[w+1],y),f(e[w+2],A),c(E,y,A,v)}function c(v,E,y,A){let w=A+1,_=[];for(let x=0;x<=w;x++){_[x]=[];let P=v.clone().lerp(y,x/w),R=E.clone().lerp(y,x/w),D=w-x;for(let L=0;L<=D;L++)L===0&&x===w?_[x][L]=P:_[x][L]=P.clone().lerp(R,L/D)}for(let x=0;x<w;x++)for(let P=0;P<2*(w-x)-1;P++){let R=Math.floor(P/2);P%2===0?(d(_[x][R+1]),d(_[x+1][R]),d(_[x][R])):(d(_[x][R+1]),d(_[x+1][R+1]),d(_[x+1][R]))}}function l(v){let E=new F;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new F;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(y,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let E=a[v+0],y=a[v+2],A=a[v+4],w=Math.max(E,y,A),_=Math.min(E,y,A);w>.9&&_<.1&&(E<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let y=v*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){let v=new F,E=new F,y=new F,A=new F,w=new yt,_=new yt,x=new yt;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),A.copy(v).add(E).add(y).divideScalar(3);let D=p(A);M(w,R+0,v,D),M(_,R+2,E,D),M(x,R+4,y,D)}}function M(v,E,y,A){A<0&&v.x===1&&(a[E]=v.x-1),y.x===0&&y.z===0&&(a[E]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Jr=class i extends Zr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Lt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new yt:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new ie;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends $r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Fu=new F,Ou=new F,Ac=new hh,Rc=new hh,Cc=new hh,ts=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ou.subVectors(s[0],s[1]).add(s[0]),l=Ou);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Ac.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,M,p),Rc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,M,p),Cc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Rc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Cc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ac.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Hp(i,t){let e=1-i;return e*e*t}function Gp(i,t){return 2*(1-i)*i*t}function Vp(i,t){return i*i*t}function Tr(i,t,e,n){return Hp(i,t)+Gp(i,e)+Vp(i,n)}function Wp(i,t){let e=1-i;return e*e*e*t}function Xp(i,t){let e=1-i;return 3*e*e*i*t}function qp(i,t){return 3*(1-i)*i*i*t}function Yp(i,t){return i*i*i*t}function wr(i,t,e,n,s){return Wp(i,t)+Xp(i,e)+qp(i,n)+Yp(i,s)}var To=class extends An{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends An{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wr(t,s.x,r.x,a.x,o.x),wr(t,s.y,r.y,a.y,o.y),wr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends An{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends An{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends An{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,s.x,r.x,a.x),Tr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends An{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,s.x,r.x,a.x),Tr(t,s.y,r.y,a.y),Tr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Bu(o,c.x,l.x,h.x,u.x),Bu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Zp=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:ts,CubicBezierCurve:To,CubicBezierCurve3:wo,EllipseCurve:$r,LineCurve:Ao,LineCurve3:Ro,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Kr,SplineCurve:Po});var Qr=class i extends Zr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mi=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],M=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let E=0;E<l;E++){let y=E*u-r;g.push(y,-v,0),M.push(0,0,1),p.push(E/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let E=v+l*m,y=v+l*(m+1),A=v+1+l*(m+1),w=v+1+l*m;f.push(E,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zn=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){let v=[],E=m/n,y=a+E*o,A=t*Math.cos(y),w=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let x=0;x<=e;x++){let P=x/e,R=s+P*r;u.x=-w*Math.cos(R),u.y=A,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(P+_,1-E),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let E=h[m][v+1],y=h[m][v],A=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(E,y,w),(m!==n-1||c<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jr=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new F,f=new F,g=new F;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let m=(s+1)*M+p-1,v=(s+1)*(M-1)+p-1,E=(s+1)*(M-1)+p,y=(s+1)*M+p;c.push(m,v,y),c.push(v,E,y)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ta=class i extends xe{constructor(t=new Kr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new yt,h=new F,u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function M(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),v(),m()}function p(E){h=t.getPointAt(E/e,h);let y=a.normals[E],A=a.binormals[E];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,x=Math.sin(_),P=-Math.cos(_);c.x=P*y.x+x*A.x,c.y=P*y.y+x*A.y,c.z=P*y.z+x*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=e;E++)for(let y=1;y<=s;y++){let A=(s+1)*(E-1)+(y-1),w=(s+1)*E+(y-1),_=(s+1)*E+y,x=(s+1)*(E-1)+y;g.push(A,w,x),g.push(w,_,x)}}function v(){for(let E=0;E<=e;E++)for(let y=0;y<=s;y++)l.x=E/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zu(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Dd={clone:as,merge:nn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Io=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ea=class extends On{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jn=class extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,c=2*n-e;break;case Nc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),M=g*g,p=M*g,m=-d*p+2*d*M-d*g,v=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*g+1,E=(-1-f)*p+(1.5+f)*M+.5*g,y=f*p-f*M;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[l+A]+E*a[c+A]+y*a[u+A];return r}},Uo=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Fo=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),M=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*M+a[c+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[l+g],p=a[c+g],m=f*d+g*2,v=u[m],E=u[m+1],y=t*d+g*2,A=h[y],w=h[y+1],_=jp(n,e,v,A,s);r[g]=Nd(_,M,E,w,p)}return r}};function Nd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Nd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Qp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Nt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Nt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&vp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Nt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[d+g]||M!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=_o;var Ci=class extends _n{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ar;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="number";var ko=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)qe.slerpFlat(r,0,a,l-o,a,l,c);return r}},na=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends _n{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new Go,Vo=class{constructor(t){this.manager=t!==void 0?t:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pc=new ie,Gu=new F,Vu=new F,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},so=new F,ro=new qe,Wn=new F,ra=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(so,ro,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new F,Wu=new yt,Xu=new yt,an=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var aa=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends Wo{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fs=-90,Os=1,Ys=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new an(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new an(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new an(Fs,Os,t,e);o.layers=this.layers,this.add(o);let c=new an(Fs,Os,t,e);c.layers=this.layers,this.add(c);let l=new an(Fs,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",tm=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",em="[^"+dh.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",fh),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],Oc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Oc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);var yh=class yh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yh.prototype.isMatrix2=!0;var Bc=yh;function ph(i,t,e,n){let s=lm(n);switch(e){case ih:return i*t;case jo:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case ma:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(i){switch(i){case un:case jc:return{byteLength:1,components:1};case Ks:case th:case kn:return{byteLength:2,components:1};case Ko:case Qo:return{byteLength:2,components:4};case zn:case $o:case Cn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let M=u[f];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,lg=`uniform sampler2D dfgLUT;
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
}`,cg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform float backgroundBlurriness;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,L0=`#define PHONG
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
}`,D0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,O0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:um,alphahash_pars_fragment:dm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:ym,batching_vertex:vm,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Pm,color_pars_fragment:Im,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Hm,envmap_fragment:Gm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:ng,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Qm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:tg,lights_pars_begin:eg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:ag,lights_physical_fragment:og,lights_physical_pars_fragment:lg,lights_fragment_begin:cg,lights_fragment_maps:hg,lights_fragment_end:ug,lightprobes_pars_fragment:dg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:_g,map_pars_fragment:xg,map_particle_fragment:yg,map_particle_pars_fragment:vg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:bg,morphcolor_vertex:Eg,morphnormal_vertex:Tg,morphtarget_pars_vertex:wg,morphtarget_vertex:Ag,normal_fragment_begin:Rg,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:zg,premultiplied_alpha_fragment:kg,project_vertex:Hg,dithering_fragment:Gg,dithering_pars_fragment:Vg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Jg,skinbase_vertex:$g,skinning_pars_vertex:Kg,skinning_vertex:Qg,skinnormal_vertex:jg,specularmap_fragment:t0,specularmap_pars_fragment:e0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:a0,uv_pars_vertex:o0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:u0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:_0,distance_vert:x0,distance_frag:y0,equirect_vert:v0,equirect_frag:M0,linedashed_vert:S0,linedashed_frag:b0,meshbasic_vert:E0,meshbasic_frag:T0,meshlambert_vert:w0,meshlambert_frag:A0,meshmatcap_vert:R0,meshmatcap_frag:C0,meshnormal_vert:P0,meshnormal_frag:I0,meshphong_vert:L0,meshphong_frag:D0,meshphysical_vert:N0,meshphysical_frag:U0,meshtoon_vert:F0,meshtoon_frag:O0,points_vert:B0,points_frag:z0,shadow_vert:k0,shadow_frag:H0,sprite_vert:G0,sprite_frag:V0},mt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:nn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:nn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:nn([mt.points,mt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:nn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:nn([mt.common,mt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:nn([mt.sprite,mt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:nn([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:nn([mt.lights,mt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Nl={r:0,b:0,g:0},W0=new ie,rf=new Ft;rf.set(-1,0,0,0,1,0,0,0,1);function X0(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let y=v.backgroundBlurriness>0;E=t.get(E,y)}return E}function g(v){let E=!1,y=f(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(v,E){let y=f(E);y&&y.isCubeTexture?(l===void 0&&(l=new ce(new Ge(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:as(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rf),l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ne,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new mi(2,2),new Rn({name:"BackgroundMaterial",uniforms:as(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,E){v.getRGB(Nl,uh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:M,dispose:m}}function q0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,L,N,C,k){let G=!1,z=u(D,C,N,L);r!==z&&(r=z,l(r.object)),G=f(D,C,N,k),G&&g(D,C,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(D,L,N,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,L,N,C){let k=C.wireframe===!0,G=n[L.id];G===void 0&&(G={},n[L.id]=G);let z=D.isInstancedMesh===!0?D.id:0,J=G[z];J===void 0&&(J={},G[z]=J);let X=J[N.id];X===void 0&&(X={},J[N.id]=X);let j=X[k];return j===void 0&&(j=d(c()),X[k]=j),j}function d(D){let L=[],N=[],C=[];for(let k=0;k<e;k++)L[k]=0,N[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,L,N,C){let k=r.attributes,G=L.attributes,z=0,J=N.getAttributes();for(let X in J)if(J[X].location>=0){let et=k[X],Mt=G[X];if(Mt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),et===void 0||et.attribute!==Mt||Mt&&et.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(D,L,N,C){let k={},G=L.attributes,z=0,J=N.getAttributes();for(let X in J)if(J[X].location>=0){let et=G[X];et===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let Mt={};Mt.attribute=et,et&&et.data&&(Mt.data=et.data),k[X]=Mt,z++}r.attributes=k,r.attributesNum=z,r.index=C}function M(){let D=r.newAttributes;for(let L=0,N=D.length;L<N;L++)D[L]=0}function p(D){m(D,0)}function m(D,L){let N=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;N[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),k[D]!==L&&(i.vertexAttribDivisor(D,L),k[D]=L)}function v(){let D=r.newAttributes,L=r.enabledAttributes;for(let N=0,C=L.length;N<C;N++)L[N]!==D[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function E(D,L,N,C,k,G,z){z===!0?i.vertexAttribIPointer(D,L,N,k,G):i.vertexAttribPointer(D,L,N,C,k,G)}function y(D,L,N,C){M();let k=C.attributes,G=N.getAttributes(),z=L.defaultAttributeValues;for(let J in G){let X=G[J];if(X.location>=0){let j=k[J];if(j===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let et=j.normalized,Mt=j.itemSize,Ut=t.get(j);if(Ut===void 0)continue;let $=Ut.buffer,ft=Ut.type,St=Ut.bytesPerElement,Pt=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===$o;if(j.isInterleavedBufferAttribute){let gt=j.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Te=j.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt,gt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)p(X.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Dt=0;Dt<X.locationSize;Dt++)E(X.location+Dt,Mt/X.locationSize,ft,et,kt*St,(Te+Mt/X.locationSize*Dt)*St,Pt)}else{if(j.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,j.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<X.locationSize;gt++)p(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let gt=0;gt<X.locationSize;gt++)E(X.location+gt,Mt/X.locationSize,ft,et,Mt*St,Mt/X.locationSize*gt*St,Pt)}}else if(z!==void 0){let et=z[J];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(X.location,et);break;case 3:i.vertexAttrib3fv(X.location,et);break;case 4:i.vertexAttrib4fv(X.location,et);break;default:i.vertexAttrib1fv(X.location,et)}}}}v()}function A(){P();for(let D in n){let L=n[D];for(let N in L){let C=L[N];for(let k in C){let G=C[k];for(let z in G)h(G[z].object),delete G[z];delete C[k]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let N in L){let C=L[N];for(let k in C){let G=C[k];for(let z in G)h(G[z].object),delete G[z];delete C[k]}}delete n[D.id]}function _(D){for(let L in n){let N=n[L];for(let C in N){let k=N[C];if(k[D.id]===void 0)continue;let G=k[D.id];for(let z in G)h(G[z].object),delete G[z];delete k[D.id]}}}function x(D){for(let L in n){let N=n[L],C=D.isInstancedMesh===!0?D.id:0,k=N[C];if(k!==void 0){for(let G in k){let z=k[G];for(let J in z)h(z[J].object),delete z[J];delete k[G]}delete N[C],Object.keys(N).length===0&&delete n[L]}}}function P(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function Y0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==un&&_!==Cn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:w}}function J0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,E=v*4,y=m.clippingState||null;c.value=y,y=h(g,d,E,f);for(let A=0;A!==E;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=c.value,g!==!0||p===null){let m=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,y=f;E!==M;++E,y+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var va=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:es});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=on),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fd=256,$0=3,K0=20,af=256,of=16,Q0=3,j0=new F,t_=new Rt,Fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new ce(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=j0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(t_));let p=new Ys(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,Rd(t))}_fromTexture(t,e){t.mapping===is||t.mapping===$s?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Od(t,!1,!1),n=Math.log2(t)-$0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Od(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=n_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Q0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(af*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Od(i,t,e){return new va(i,{minFilter:gi,generateMipmaps:t,type:kn,colorSpace:Rr,depthBuffer:e})}function Ma(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Ze,blending:es,depthTest:!1,depthWrite:!1})}function e_(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function n_(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function i_(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K0}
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
	`)}function Bd(){return Ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(){return Ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Yo||f===Zo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new va(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",l),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Yo||f===Zo,M=f===is||f===$s;if(g||M){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Fl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||M&&v&&c(v)?(n===null&&(n=new Fl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Yo?d.mapping=is:f===Zo&&(d.mapping=$s),d}function c(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function r_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function u(g){let M=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=M!==null?M.array.length:p.array.length/3-1,E=p.count>=65535?Or:Fr,y=new E(Math.ceil(v/3)*6,1),A=y.array;if(M!==null){let _=M.array;m=M.version;for(let x=0,P=0;x<v;x+=3){let R=_[x+0],D=_[x+1],L=_[x+2];A[P++]=R,A[P++]=D,A[P++]=D,A[P++]=L,A[P++]=L,A[P++]=R}}else{m=p.version;for(let _=0,x=0;_<v;_+=3){let P=_+0,R=_+1,D=_+2;A[x++]=P,A[x++]=R,A[x++]=R,A[x++]=D,A[x++]=D,A[x++]=P}}y.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,y)}function d(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function o_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function l_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),M===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*A*4*u),_=new Lr(w,y,A,u);_.type=Cn,_.needsUpdate=!0;let x=E*4;for(let R=0;R<u;R++){let D=p[R],L=m[R],N=v[R],C=y*A*4*R;for(let k=0;k<D.count;k++){let G=k*x;f===!0&&(s.fromBufferAttribute(D,k),w[C+G+0]=s.x,w[C+G+1]=s.y,w[C+G+2]=s.z,w[C+G+3]=0),g===!0&&(s.fromBufferAttribute(L,k),w[C+G+4]=s.x,w[C+G+5]=s.y,w[C+G+6]=s.z,w[C+G+7]=0),M===!0&&(s.fromBufferAttribute(N,k),w[C+G+8]=s.x,w[C+G+9]=s.y,w[C+G+10]=s.z,w[C+G+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new yt(y,A)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function h_(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var u_={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function d_(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new xe;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,u),f=new aa(-1,1,1,-1,0,1),g=null,M=null,p=!1,m,v=null,E=[],y=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),c!==null&&c.setSize(A,w);for(let _=0;_<E.length;_++){let x=E[_];x.setSize&&x.setSize(A,w)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let w=a.width,_=a.height;E.length>0&&o===null&&(o=new gn(w,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(w,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&E.some(P=>P.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&l===null&&(l=new pi(w,_),r===!0&&(l.format=_i,l.type=ss)),a.dispose(),a.depthTexture=x?l:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let P=0;P<E.length;P++){let R=E[P];R.setSize&&R.setSize(w,_),x&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,w){if(p||A.toneMapping===$n&&E.length===0)return!1;if(v=w,w!==null){let _=w.width,x=w.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return y===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(A,w){A.toneMapping=m,p=!0;let _=a,x=o;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(A,x,_,w),R.needsSwap!==!1&&(_=x,x=x===o?c:o))}if(g!==A.outputColorSpace||M!==A.toneMapping){g=A.outputColorSpace,M=A.toneMapping,u.defines={},Kt.getTransfer(g)===ne&&(u.defines.SRGB_TRANSFER="");let P=u_[M];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(v),A.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var lf=new Ye,cf=new pi(1,1),hf=new Xr(1),uf=new Lr,df=new Mo,ff=new Wr,kd=[],Hd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Wd=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=Hd[t];e===void 0&&(e=new Int32Array(t),Hd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function __(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Wd.set(n),i.uniformMatrix2fv(this.addr,!1,Wd),Ue(e,n)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),Ue(e,n)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),Ue(e,n)}}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function E_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function zl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(cf):r=lf,e.setTexture2D(t||r,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||df,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(hf):r=ff,e.setTextureCube(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uf,s)}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return b_;case 5125:return E_;case 36294:return T_;case 36295:return w_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(i,t){i.uniform1fv(this.addr,t)}function N_(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function F_(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function O_(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z_(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k_(i,t){i.uniform1iv(this.addr,t)}function H_(i,t){i.uniform2iv(this.addr,t)}function G_(i,t){i.uniform3iv(this.addr,t)}function V_(i,t){i.uniform4iv(this.addr,t)}function W_(i,t){i.uniform1uiv(this.addr,t)}function X_(i,t){i.uniform2uiv(this.addr,t)}function q_(i,t){i.uniform3uiv(this.addr,t)}function Y_(i,t){i.uniform4uiv(this.addr,t)}function Z_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl(cf):a=lf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||df,r[a])}function $_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zl(hf):a=ff;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function K_(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uf,r[a])}function Q_(i){switch(i){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L_(e.type)}},bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q_(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Xd(i,t){i.seq.push(t),i.map[t.id]=t}function j_(i,t,e){let n=i.name,s=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),a=vh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xd(e,l===void 0?new Sh(o,i,t):new bh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Eh(o),Xd(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);j_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tx=37297,ex=0;function nx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yd=new Ft;function ix(i){Kt._getMatrix(Yd,Kt.workingColorSpace,i);let t=`mat3( ${Yd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nx(i.getShaderSource(t),o)}else return r}function sx(i,t){let e=ix(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rx={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[Zc]:"ACESFilmic",[$c]:"AgX",[Kc]:"Neutral",[Jc]:"Custom"};function ax(i,t){let e=rx[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new F;function ox(){Kt.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ya(i){return i!==""}function Jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(ux,dx)}function dx(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(i){return i.replace(fx,px)}function px(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mx={[la]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function gx(i){return mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[$s]:"ENVMAP_MODE_REFRACTION"};function xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_x[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yx={[ca]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yx[i.combine]||"ENVMAP_BLENDING_NONE"}function Mx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=gx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xx(e),u=vx(e),d=lx(e),f=cx(r),g=s.createProgram(),M,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(M=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Vt.tonemapping_pars_fragment:"",e.toneMapping!==$n?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),a=Th(a),a=Jd(a,e),a=$d(a,e),o=Th(o),o=Jd(o,e),o=$d(o,e),a=Kd(a),o=Kd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+M+a,E=m+p+o,y=qd(s,s.VERTEX_SHADER,v),A=qd(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(A)||"",C=D.trim(),k=L.trim(),G=N.trim(),z=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let X=Zd(s,y,"vertex"),j=Zd(s,A,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+X+`
`+j)}else C!==""?Lt("WebGLProgram: Program Info Log:",C):(k===""||G==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:C,vertexShader:{log:k,prefix:M},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(A),_=new Qs(s,g),x=hx(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,tx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var Sx=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ah(t),e.set(t,n)),n}},Ah=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function bx(i){return i===Li||i===ma||i===ga}function Ex(i,t,e,n,s,r){let a=new Dr,o=new wh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,x,P,R,D,L){let N=R.fog,C=D.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||k,G),J=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Lt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let j=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=j!==void 0?j.length:0,Mt=0;C.morphAttributes.position!==void 0&&(Mt=1),C.morphAttributes.normal!==void 0&&(Mt=2),C.morphAttributes.color!==void 0&&(Mt=3);let Ut,$,ft,St;if(J){let pt=Qn[J];Ut=pt.vertexShader,$=pt.fragmentShader}else{Ut=_.vertexShader,$=_.fragmentShader;let pt=o.getVertexShaderStage(_),ae=o.getFragmentShaderStage(_);o.update(_,pt,ae),ft=pt.id,St=ae.id}let Pt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Dt=!!_.map,re=!!_.matcap,oe=!!z,Zt=oe&&z.isPMREMTexture===!0,Ve=!!_.aoMap,Pe=!!_.lightMap,hn=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,Vn=!!_.displacementMap,Oe=!!_.emissiveMap,yn=!!_.metalnessMap,vn=!!_.roughnessMap,Mn=_.anisotropy>0,B=_.clearcoat>0,Sn=_.diffuseRoughness>0,me=_.dispersion>0,ge=_.retroreflectivity>0,dt=_.iridescence>0,Ie=_.sheen>0,It=_.transmission>0,Bt=Mn&&!!_.anisotropyMap,I=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,V=B&&!!_.clearcoatRoughnessMap,nt=Sn&&!!_.diffuseRoughnessMap,tt=dt&&!!_.iridescenceMap,rt=dt&&!!_.iridescenceThicknessMap,ht=Ie&&!!_.sheenColorMap,Z=Ie&&!!_.sheenRoughnessMap,K=!!_.specularMap,ot=!!_.specularColorMap,U=!!_.specularIntensityMap,Q=It&&!!_.transmissionMap,Y=It&&!!_.thicknessMap,lt=!!_.gradientMap,st=!!_.alphaMap,at=_.alphaTest>0,wt=!!_.alphaHash,Gt=!!_.extensions,it=$n;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Ct=Zt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ht={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:$,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:re,envMap:oe,envMapMode:oe&&z.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Ct.length-1:null,envMapSize:Zt?Ct[0].width:null,aoMap:Ve,lightMap:Pe,bumpMap:hn,normalMap:ve,displacementMap:Vn,emissiveMap:Oe,normalMapObjectSpace:ve&&_.normalMapType===_d,normalMapTangentSpace:ve&&_.normalMapType===_a,packedNormalMap:ve&&_.normalMapType===_a&&bx(_.normalMap.format),metalnessMap:yn,roughnessMap:vn,anisotropy:Mn,anisotropyMap:Bt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Sn,diffuseRoughnessMap:nt,dispersion:me,retroreflection:ge,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:rt,sheen:Ie,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ot,specularIntensityMap:U,transmission:It,transmissionMap:Q,thicknessMap:Y,gradientMap:lt,opaque:_.transparent===!1&&_.blending===Js&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:at,alphaHash:wt,combine:_.combine,mapUv:Dt&&f(_.map.channel),aoMapUv:Ve&&f(_.aoMap.channel),lightMapUv:Pe&&f(_.lightMap.channel),bumpMapUv:hn&&f(_.bumpMap.channel),normalMapUv:ve&&f(_.normalMap.channel),displacementMapUv:Vn&&f(_.displacementMap.channel),emissiveMapUv:Oe&&f(_.emissiveMap.channel),metalnessMapUv:yn&&f(_.metalnessMap.channel),roughnessMapUv:vn&&f(_.roughnessMap.channel),anisotropyMapUv:Bt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:ot&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:st&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ve||Mn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Dt||st),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Mt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:L.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===De,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function M(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)x.push(P),x.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(x,_),m(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function p(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function m(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let x=d[_.type],P;if(x){let R=Qn[x];P=Dd.clone(R.uniforms)}else P=_.uniforms;return P}function E(_,x){let P=h.get(x);return P!==void 0?++P.usedTimes:(P=new Mx(i,x,_,s),l.push(P),h.set(x,P)),P}function y(_){if(--_.usedTimes===0){let x=l.indexOf(_);l[x]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:w}}function Tx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function c(d,f,g,M,p,m,v){v.reversedDepth===!0&&(p=-p);let E=o(d,f,g,M,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function l(d,f,g,M,p,m){let v=o(d,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||wx),n.length>1&&n.sort(f||jd),s.length>1&&s.sort(f||jd)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ax(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Rt};break;case"SpotLight":e={position:new F,direction:new F,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Px=0;function Ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lx(i){let t=new Rx,e=Cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ie,a=new ie;function o(l){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,M=0,p=0,m=0,v=0,E=0,y=0,A=0,w=0,_=0,x=0,P=0,R=0;l.sort(Ix);for(let L=0,N=l.length;L<N;L++){let C=l[L],k=C.color,G=C.intensity,z=C.distance,J=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Li?J=C.shadow.map.texture:J=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*G,u+=k.g*G,d+=k.b*G;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],G);R++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=J;let Mt=j.getViewportCount();for(let Ut=0;Ut<Mt;Ut++)n.sunShadowMatrix[M+Ut]=j.getMatrix(Ut),n.sunShadowCascade[M+Ut]=j._cascadeData[Ut];M+=Mt,g++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=C.shadow.matrix,A++}n.directional[p]=X,p++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;let j=C.shadow;if(C.map&&(n.spotLightMap[x]=C.map,x++,j.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=j.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=J,_++}v++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=X,E++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let j=C.shadow,et=e.get(C);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=X,m++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(G),X.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[y]=X,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==E||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==x||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-P,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=E,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=x,D.numLightProbes=R,n.version=Px++)}function c(l,h){let u=0,d=0,f=0,g=0,M=0,p=0,m=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let y=l[v];if(y.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function ef(i){let t=new Lx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Dx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ef(i),t.set(s,[o])):r>=a.length?(o=new ef(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`,Fx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ox=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],nf=new ie,xa=new F,Mh=new F;function Bx(i,t,e){let n=new Ai,s=new yt,r=new yt,a=new _e,o=new Lo,c=new Do,l={},h=e.maxTextureSize,u={[Ii]:Ze,[Ze]:Ii,[De]:De},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Nx,fragmentShader:Ux}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ce(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let m=this.type;this.render=function(w,_,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Zu&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;N&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=w.length;C<k;C++){let G=w[C],z=G.shadow;if(z===void 0){Lt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zs){if(G.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:Li,type:kn,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new pi(s.x,s.y,Cn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He}else G.isPointLight?(z.map=new va(s.x),z.map.depthTexture=new Xr(s.x,zn)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new pi(s.x,s.y,zn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=ui,this.type===la?(z.map.depthTexture.compareFunction=X?ah:rh,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,x);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:x.layers;for(let Mt=0;Mt<j;Mt++){let Ut=z.getCamera(Mt);if(G.isPointLight){let $=z.camera,ft=z.matrix,St=G.distance||$.far;St!==$.far&&($.far=St,$.updateProjectionMatrix()),xa.setFromMatrixPosition(G.matrixWorld),$.position.copy(xa),Mh.copy($.position),Mh.add(Fx[Mt]),$.up.copy(Ox[Mt]),$.lookAt(Mh),$.updateMatrixWorld(),ft.makeTranslation(-xa.x,-xa.y,-xa.z),nf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nf,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(z.map),i.clear());let $=z.getViewport(Mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}n=z.getFrustum(Mt),y(_,x,Ut,G,et,this.type)}z.isPointLightShadow!==!0&&this.type===Zs&&v(z,x),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,D)};function v(w,_){let x=t.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:Li,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,x,d,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,x,f,M,null)}function E(w,_,x,P){let R=null,D=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=x.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,N=_.uuid,C=l[L];C===void 0&&(C={},l[L]=C);let k=C[N];k===void 0&&(k=R.clone(),C[N]=k,_.addEventListener("dispose",A)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Zs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=x}return R}function y(w,_,x,P,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Zs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let C=t.update(w),k=w.material;if(Array.isArray(k)){let G=C.groups;for(let z=0,J=G.length;z<J;z++){let X=G[z],j=k[X.materialIndex];if(j&&j.visible){let et=E(w,j,P,D);w.onBeforeShadow(i,w,_,x,C,et,X),i.renderBufferDirect(x,null,C,et,w,X),w.onAfterShadow(i,w,_,x,C,et,X)}}}else if(k.visible){let G=E(w,k,P,D);w.onBeforeShadow(i,w,_,x,C,G,null),i.renderBufferDirect(x,null,C,G,w,null),w.onAfterShadow(i,w,_,x,C,G,null)}}let N=w.children;for(let C=0,k=N.length;C<k;C++)y(N[C],_,x,P,R,D)}function A(w){w.target.removeEventListener("dispose",A);for(let x in l){let P=l[x],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function zx(i,t){function e(){let U=!1,Q=new _e,Y=null,lt=new _e(0,0,0,0);return{setMask:function(st){Y!==st&&!U&&(i.colorMask(st,st,st,st),Y=st)},setLocked:function(st){U=st},setClear:function(st,at,wt,Gt,it){it===!0&&(st*=Gt,at*=Gt,wt*=Gt),Q.set(st,at,wt,Gt),lt.equals(Q)===!1&&(i.clearColor(st,at,wt,Gt),lt.copy(Q))},reset:function(){U=!1,Y=null,lt.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,Y=null,lt=null,st=null;return{setReversed:function(at){if(Q!==at){let wt=t.get("EXT_clip_control");at?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),Q=at;let Gt=st;st=null,this.setClear(Gt)}},getReversed:function(){return Q},setTest:function(at){at?gt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(at){Y!==at&&!U&&(i.depthMask(at),Y=at)},setFunc:function(at){if(Q&&(at=Ad[at]),lt!==at){switch(at){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=at}},setLocked:function(at){U=at},setClear:function(at){st!==at&&(st=at,Q&&(at=1-at),i.clearDepth(at))},reset:function(){U=!1,Y=null,lt=null,st=null,Q=!1}}}function s(){let U=!1,Q=null,Y=null,lt=null,st=null,at=null,wt=null,Gt=null,it=null;return{setTest:function(Ct){U||(Ct?gt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Ct){Q!==Ct&&!U&&(i.stencilMask(Ct),Q=Ct)},setFunc:function(Ct,Ht,pt){(Y!==Ct||lt!==Ht||st!==pt)&&(i.stencilFunc(Ct,Ht,pt),Y=Ct,lt=Ht,st=pt)},setOp:function(Ct,Ht,pt){(at!==Ct||wt!==Ht||Gt!==pt)&&(i.stencilOp(Ct,Ht,pt),at=Ct,wt=Ht,Gt=pt)},setLocked:function(Ct){U=Ct},setClear:function(Ct){it!==Ct&&(i.clearStencil(Ct),it=Ct)},reset:function(){U=!1,Q=null,Y=null,lt=null,st=null,at=null,wt=null,Gt=null,it=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,E=null,y=null,A=null,w=null,_=null,x=new Rt(0,0,0),P=0,R=!1,D=null,L=null,N=null,C=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let j=null,et={},Mt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),$=new _e().fromArray(Mt),ft=new _e().fromArray(Ut);function St(U,Q,Y,lt){let st=new Uint8Array(4),at=i.createTexture();i.bindTexture(U,at),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<Y;wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(Q+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return at}let Pt={};Pt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(zs),hn(!1),ve(zc),gt(i.CULL_FACE),Ve(es);function gt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Te(U,Q){return d[U]!==Q?(i.bindFramebuffer(U,Q),d[U]=Q,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Dt(U,Q){let Y=g,lt=!1;if(U){Y=f.get(Q),Y===void 0&&(Y=[],f.set(Q,Y));let st=U.textures;if(Y.length!==st.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let at=0,wt=st.length;at<wt;at++)Y[at]=i.COLOR_ATTACHMENT0+at;Y.length=st.length,lt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,lt=!0);lt&&i.drawBuffers(Y)}function re(U){return M!==U?(i.useProgram(U),M=U,!0):!1}let oe={[ns]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};oe[Qu]=i.MIN,oe[ju]=i.MAX;let Zt={[td]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(U,Q,Y,lt,st,at,wt,Gt,it,Ct){if(U===es){p===!0&&(kt(i.BLEND),p=!1);return}if(p===!1&&(gt(i.BLEND),p=!0),U!==Ju){if(U!==m||Ct!==R){if((v!==ns||A!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,A=ns),Ct)switch(U){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",U);break}else switch(U){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",U);break}E=null,y=null,w=null,_=null,x.set(0,0,0),P=0,m=U,R=Ct}return}st=st||Q,at=at||Y,wt=wt||lt,(Q!==v||st!==A)&&(i.blendEquationSeparate(oe[Q],oe[st]),v=Q,A=st),(Y!==E||lt!==y||at!==w||wt!==_)&&(i.blendFuncSeparate(Zt[Y],Zt[lt],Zt[at],Zt[wt]),E=Y,y=lt,w=at,_=wt),(Gt.equals(x)===!1||it!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,it),x.copy(Gt),P=it),m=U,R=!1}function Pe(U,Q){U.side===De?kt(i.CULL_FACE):gt(i.CULL_FACE);let Y=U.side===Ze;Q&&(Y=!Y),hn(Y),U.blending===Js&&U.transparent===!1?Ve(es):Ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let lt=U.stencilWrite;o.setTest(lt),lt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function hn(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function ve(U){U!==qu?(gt(i.CULL_FACE),U!==L&&(U===zc?i.cullFace(i.BACK):U===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),L=U}function Vn(U){U!==N&&(z&&i.lineWidth(U),N=U)}function Oe(U,Q,Y){U?(gt(i.POLYGON_OFFSET_FILL),(C!==Q||k!==Y)&&(C=Q,k=Y,a.getReversed()&&(Q=-Q,Y=-Y),i.polygonOffset(Q,Y))):kt(i.POLYGON_OFFSET_FILL)}function yn(U){U?gt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function vn(U){U===void 0&&(U=i.TEXTURE0+G-1),j!==U&&(i.activeTexture(U),j=U)}function Mn(U,Q,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+G-1:Y=j);let lt=et[Y];lt===void 0&&(lt={type:void 0,texture:void 0},et[Y]=lt),(lt.type!==U||lt.texture!==Q)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(U,Q||Pt[U]),lt.type=U,lt.texture=Q)}function B(){let U=et[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Sn(){try{i.compressedTexImage2D(...arguments)}catch(U){Nt("WebGLState:",U)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(U){Nt("WebGLState:",U)}}function ge(){try{i.texSubImage2D(...arguments)}catch(U){Nt("WebGLState:",U)}}function dt(){try{i.texSubImage3D(...arguments)}catch(U){Nt("WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Nt("WebGLState:",U)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Nt("WebGLState:",U)}}function Bt(){try{i.texStorage2D(...arguments)}catch(U){Nt("WebGLState:",U)}}function I(){try{i.texStorage3D(...arguments)}catch(U){Nt("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){Nt("WebGLState:",U)}}function V(){try{i.texImage3D(...arguments)}catch(U){Nt("WebGLState:",U)}}function nt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function tt(U,Q){u[U]!==Q&&(i.pixelStorei(U,Q),u[U]=Q)}function rt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function ht(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function Z(U,Q){let Y=l.get(Q);Y===void 0&&(Y=new WeakMap,l.set(Q,Y));let lt=Y.get(U);lt===void 0&&(lt=i.getUniformBlockIndex(Q,U.name),i.uniformBlockBinding(Q,lt,lt),Y.set(U,lt))}function K(U,Q,Y){let st=l.get(Q).get(U);c[st]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,Y),c[st]=Y)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},d={},c={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,E=null,y=null,A=null,w=null,_=null,x=new Rt(0,0,0),P=0,R=!1,D=null,L=null,N=null,C=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:kt,bindFramebuffer:Te,drawBuffers:Dt,useProgram:re,setBlending:Ve,setMaterial:Pe,setFlipSided:hn,setCullFace:ve,setLineWidth:Vn,setPolygonOffset:Oe,setScissorTest:yn,activeTexture:vn,bindTexture:Mn,unbindTexture:B,compressedTexImage2D:Sn,compressedTexImage3D:me,texImage2D:S,texImage3D:V,pixelStorei:tt,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:Bt,texStorage3D:I,texSubImage2D:ge,texSubImage3D:dt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:It,scissor:rt,viewport:ht,reset:ot}}function kx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,M=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return p?new OffscreenCanvas(I,S):Pr("canvas")}function v(I,S,V){let nt=1,tt=Bt(I);if((tt.width>V||tt.height>V)&&(nt=V/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let rt=Math.floor(nt*tt.width),ht=Math.floor(nt*tt.height);d===void 0&&(d=m(rt,ht));let Z=S?m(rt,ht):d;return Z.width=rt,Z.height=ht,Z.getContext("2d").drawImage(I,0,0,rt,ht),Lt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+rt+"x"+ht+")."),Z}else return"data"in I&&Lt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function E(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,S,V,nt,tt,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),V===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),V===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),V===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let K=rt?Cr:Kt.getTransfer(tt);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=K===ne?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),V===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(I,S){let V;return I?S===null||S===zn||S===ss?V=i.DEPTH24_STENCIL8:S===Cn?V=i.DEPTH32F_STENCIL8:S===Ks&&(V=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zn||S===ss?V=i.DEPTH_COMPONENT24:S===Cn?V=i.DEPTH_COMPONENT32F:S===Ks&&(V=i.DEPTH_COMPONENT16),V}function x(I,S){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==He&&I.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function P(I){let S=new WeakRef(I);n.get(I).__ref=S,g.add(S),M.register(I,S,S)}function R(I){let S=n.get(I).__ref;S!==void 0&&(g.delete(S),M.unregister(S))}function D(I){N(I.target)}function L(I){C(I.target)}function N(I){I.removeEventListener("dispose",D),R(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function C(I){I.removeEventListener("dispose",L),R(I),J(I)}function k(){for(let I of g){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):N(S))}g.clear(),u.clear()}function G(I){let S=n.get(I);if(S.__webglInit===void 0)return;let V=I.source,nt=f.get(V);if(nt){let tt=nt[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(I),Object.keys(nt).length===0&&f.delete(V)}n.remove(I)}function z(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let V=I.source,nt=f.get(V);delete nt[S.__cacheKey],a.memory.textures--}function J(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&N(V),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let rt=0;rt<S.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let nt=I.textures;for(let tt=0,rt=nt.length;tt<rt;tt++){let ht=n.get(nt[tt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(nt[tt])}n.remove(I)}let X=0;function j(){X=0}function et(){return X}function Mt(I){X=I}function Ut(){let I=X;return I>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function $(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function ft(I,S){let V=n.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let nt=I.image;if(nt===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(V,I,S);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function St(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Pe(V,I,S);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function Pt(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Pe(V,I,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function gt(I,S){let V=n.get(I);if(I.version>0&&V.__version!==I.version){hn(V,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let kt={[ks]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},Te={[He]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Dt={[yd]:i.NEVER,[oh]:i.ALWAYS,[vd]:i.LESS,[rh]:i.LEQUAL,[Md]:i.EQUAL,[ah]:i.GEQUAL,[Sd]:i.GREATER,[bd]:i.NOTEQUAL};function re(I,S){if(S.type===Cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===on||S.magFilter===Jo||S.magFilter===ha||S.magFilter===gi||S.minFilter===on||S.minFilter===Jo||S.minFilter===ha||S.minFilter===gi)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,kt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,kt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,kt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Te[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Te[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===He||S.minFilter!==ha&&S.minFilter!==gi||S.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function oe(I,S){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",D),P(S));let nt=S.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let rt=$(S);if(rt!==I.__cacheKey){tt[rt]===void 0&&(tt[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[rt].usedTimes++;let ht=tt[I.__cacheKey];ht!==void 0&&(tt[I.__cacheKey].usedTimes--,ht.usedTimes===0&&z(S)),I.__cacheKey=rt,I.__webglTexture=tt[rt].texture}return V}function Zt(I,S,V){return Math.floor(Math.floor(I/V)/S)}function Ve(I,S,V,nt){let rt=I.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,nt,S.data);else{rt.sort((U,Q)=>U.start-Q.start);let ht=0;for(let U=1;U<rt.length;U++){let Q=rt[ht],Y=rt[U],lt=Q.start+Q.count,st=Zt(Y.start,S.width,4),at=Zt(Q.start,S.width,4);Y.start<=lt+1&&st===at&&Zt(Y.start+Y.count-1,S.width,4)===st?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++ht,rt[ht]=Y)}rt.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,Q=rt.length;U<Q;U++){let Y=rt[U],lt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),at=lt%S.width,wt=Math.floor(lt/S.width),Gt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,at,wt,Gt,it,V,nt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Pe(I,S,V){let nt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=oe(I,S),rt=S.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+V);let ht=n.get(rt);if(rt.version!==ht.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let it=Kt.getPrimaries(Kt.workingColorSpace),Ct=S.colorSpace===xi?null:Kt.getPrimaries(S.colorSpace),Ht=S.colorSpace===xi||it===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,s.maxTextureSize);K=It(S,K);let ot=r.convert(S.format,S.colorSpace),U=r.convert(S.type),Q=w(S.internalFormat,ot,U,S.normalized,S.colorSpace,S.isVideoTexture);re(nt,S);let Y,lt=S.mipmaps,st=S.isVideoTexture!==!0,at=ht.__version===void 0||tt===!0,wt=rt.dataReady,Gt=x(S,K);if(S.isDepthTexture)Q=_(S.format===_i,S.type),at&&(st?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ot,U,null));else if(S.isDataTexture)if(lt.length>0){st&&at&&e.texStorage2D(i.TEXTURE_2D,Gt,Q,lt[0].width,lt[0].height);for(let it=0,Ct=lt.length;it<Ct;it++)Y=lt[it],st?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,U,Y.data):e.texImage2D(i.TEXTURE_2D,it,Q,Y.width,Y.height,0,ot,U,Y.data);S.generateMipmaps=!1}else st?(at&&e.texStorage2D(i.TEXTURE_2D,Gt,Q,K.width,K.height),wt&&Ve(S,K,ot,U)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ot,U,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Q,lt[0].width,lt[0].height,K.depth);for(let it=0,Ct=lt.length;it<Ct;it++)if(Y=lt[it],S.format!==Hn)if(ot!==null)if(st){if(wt)if(S.layerUpdates.size>0){let Ht=ph(Y.width,Y.height,S.format,S.type);for(let pt of S.layerUpdates){let ae=Y.data.subarray(pt*Ht/Y.data.BYTES_PER_ELEMENT,(pt+1)*Ht/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,pt,Y.width,Y.height,1,ot,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,ot,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Q,Y.width,Y.height,K.depth,0,Y.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,K.depth,ot,U,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Q,Y.width,Y.height,K.depth,0,ot,U,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&at&&e.texStorage2D(i.TEXTURE_2D,Gt,Q,lt[0].width,lt[0].height);for(let it=0,Ct=lt.length;it<Ct;it++)Y=lt[it],S.format!==Hn?ot!==null?st?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Q,Y.width,Y.height,0,Y.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,U,Y.data):e.texImage2D(i.TEXTURE_2D,it,Q,Y.width,Y.height,0,ot,U,Y.data)}else if(S.isDataArrayTexture)if(st){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Q,K.width,K.height,K.depth),wt)if(S.layerUpdates.size>0){let it=ph(K.width,K.height,S.format,S.type);for(let Ct of S.layerUpdates){let Ht=K.data.subarray(Ct*it/K.data.BYTES_PER_ELEMENT,(Ct+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,K.width,K.height,1,ot,U,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,U,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ot,U,K.data);else if(S.isData3DTexture)st?(at&&e.texStorage3D(i.TEXTURE_3D,Gt,Q,K.width,K.height,K.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,U,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ot,U,K.data);else if(S.isFramebufferTexture){if(at)if(st)e.texStorage2D(i.TEXTURE_2D,Gt,Q,K.width,K.height);else{let it=K.width,Ct=K.height;for(let Ht=0;Ht<Gt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Q,it,Ct,0,ot,U,null),it>>=1,Ct>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),K.parentNode!==it){it.appendChild(K),u.add(S),it.onpaint=Ct=>{let Ht=Ct.changedElements;for(let pt of u)Ht.includes(pt.image)&&(pt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Ht=i.RGBA,pt=i.RGBA,ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ht,pt,ae,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&at){let it=Bt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Q,it.width,it.height)}for(let it=0,Ct=lt.length;it<Ct;it++)Y=lt[it],st?wt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ot,U,Y):e.texImage2D(i.TEXTURE_2D,it,Q,ot,U,Y);S.generateMipmaps=!1}else if(st){if(at){let it=Bt(K);e.texStorage2D(i.TEXTURE_2D,Gt,Q,it.width,it.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,U,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,ot,U,K);E(S)&&S.mipmapsAutoUpdate===!0&&y(nt),ht.__version=rt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function hn(I,S,V){if(S.image.length!==6)return;let nt=oe(I,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let rt=n.get(tt);if(tt.version!==rt.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let ht=Kt.getPrimaries(Kt.workingColorSpace),Z=S.colorSpace===xi?null:Kt.getPrimaries(S.colorSpace),K=S.colorSpace===xi||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let pt=0;pt<6;pt++)!ot&&!U?Q[pt]=v(S.image[pt],!0,s.maxCubemapSize):Q[pt]=U?S.image[pt].image:S.image[pt],Q[pt]=It(S,Q[pt]);let Y=Q[0],lt=r.convert(S.format,S.colorSpace),st=r.convert(S.type),at=w(S.internalFormat,lt,st,S.normalized,S.colorSpace),wt=S.isVideoTexture!==!0,Gt=rt.__version===void 0||nt===!0,it=tt.dataReady,Ct=x(S,Y);re(i.TEXTURE_CUBE_MAP,S);let Ht;if(S.isDepthTexture){if(at=_(S.format===_i,S.type),Gt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,Y.width,Y.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,at,Y.width,Y.height,0,lt,st,null)}else if(ot){wt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,at,Y.width,Y.height);for(let pt=0;pt<6;pt++){Ht=Q[pt].mipmaps;for(let ae=0;ae<Ht.length;ae++){let Be=Ht[ae];S.format!==Hn?lt!==null?wt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,0,0,Be.width,Be.height,lt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,at,Be.width,Be.height,0,Be.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,0,0,Be.width,Be.height,lt,st,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,at,Be.width,Be.height,0,lt,st,Be.data)}}}else{if(Ht=S.mipmaps,wt&&Gt){Ht.length>0&&Ct++;let pt=Bt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,at,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(U){wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Q[pt].width,Q[pt].height,lt,st,Q[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,at,Q[pt].width,Q[pt].height,0,lt,st,Q[pt].data);for(let ae=0;ae<Ht.length;ae++){let vi=Ht[ae].image[pt].image;wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,0,0,vi.width,vi.height,lt,st,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,at,vi.width,vi.height,0,lt,st,vi.data)}}else{wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,lt,st,Q[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,at,lt,st,Q[pt]);for(let ae=0;ae<Ht.length;ae++){let Be=Ht[ae];wt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,0,0,lt,st,Be.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,at,lt,st,Be.image[pt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),rt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ve(I,S,V,nt,tt,rt){let ht=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),K=w(V.internalFormat,ht,Z,V.normalized,V.colorSpace),ot=n.get(S),U=n.get(V);if(U.__renderTarget=S,!ot.__hasExternalTextures){let Q=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,rt,K,Q,Y,S.depth,0,ht,Z,null):e.texImage2D(tt,rt,K,Q,Y,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,U.__webglTexture,0,ge(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,U.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(I,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let nt=S.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,rt=_(S.stencilBuffer,tt),ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),rt,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,I)}else{let nt=S.textures;for(let tt=0;tt<nt.length;tt++){let rt=nt[tt],ht=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),K=w(rt.internalFormat,ht,Z,rt.normalized,rt.colorSpace);dt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),K,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(I,S,V){let nt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(S.depthTexture);tt.__renderTarget=S;let rt=nt?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),nt?gt(S.depthTexture,0):ft(S.depthTexture,0);let ht=tt.__webglTexture,Z=ge(S),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ot=S.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ui)dt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,K,ht,0);else if(S.depthTexture.format===_i)dt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(I){let S=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=nt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)Oe(S.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],I,0):Oe(S.__webglFramebuffer,I,0);else if(V){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=i.createRenderbuffer(),Vn(S.__webglDepthbuffer[nt],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Vn(S.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(I,S,V){let nt=n.get(I);S!==void 0&&ve(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&yn(I)}function Mn(I){let S=I.texture,V=n.get(I),nt=n.get(S);I.addEventListener("dispose",L),P(I);let tt=I.textures,rt=I.isWebGLCubeRenderTarget===!0,ht=tt.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=S.version,a.memory.textures++),rt){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let K=0;K<S.mipmaps.length;K++)V.__webglFramebuffer[Z][K]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,K=tt.length;Z<K;Z++){let ot=n.get(tt[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&dt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let K=tt[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ot=r.convert(K.format,K.colorSpace),U=r.convert(K.type),Q=w(K.internalFormat,ot,U,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Y=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Vn(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),re(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)ve(V.__webglFramebuffer[Z][K],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else ve(V.__webglFramebuffer[Z],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,K=tt.length;Z<K;Z++){let ot=tt[Z],U=n.get(ot),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,U.__webglTexture),re(Q,ot),ve(V.__webglFramebuffer,I,ot,i.COLOR_ATTACHMENT0+Z,Q,0),E(ot)&&y(Q)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),re(Z,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)ve(V.__webglFramebuffer[K],I,S,i.COLOR_ATTACHMENT0,Z,K);else ve(V.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Z,0);E(S)?y(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&yn(I)}function B(I){let S=I.textures;for(let V=0,nt=S.length;V<nt;V++){let tt=S[V];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let rt=A(I),ht=n.get(tt).__webglTexture;e.bindTexture(rt,ht),y(rt),e.unbindTexture()}}}let Sn=[];function me(I){if(I.samples>0){if(dt(I)===!1){let S=I.textures,V=I.width,nt=I.height,tt=i.COLOR_BUFFER_BIT,rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(I),Z=S.length>1;if(Z)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let U=n.get(S[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,V,nt,0,0,V,nt,tt,i.NEAREST),c===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+ot),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Sn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let U=n.get(S[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ge(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function It(I,S){let V=I.colorSpace,nt=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Rr&&V!==xi&&(Kt.getTransfer(V)===ne?(nt!==Hn||tt!==un)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",V)),S}function Bt(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=Mt,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=gt,this.rebindTextures=vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=dt,this.dispose=k}function Hx(i,t){function e(n,s=xi){let r,a=Kt.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===th)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===Hn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===ma||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===El||n===Tl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===ga||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,M=typeof XRWebGLBinding!="undefined",p=new Rh,m={},v=e.getContextAttributes(),E=null,y=null,A=[],w=[],_=new yt,x=null,P=null,R=new an;R.viewport=new _e;let D=new an;D.viewport=new _e;let L=[R,D],N=new Xo,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=A[$];return ft===void 0&&(ft=new Ws,A[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=A[$];return ft===void 0&&(ft=new Ws,A[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=A[$];return ft===void 0&&(ft=new Ws,A[$]=ft),ft.getHandSpace()};function G($){let ft=w.indexOf($.inputSource);if(ft===-1)return;let St=A[ft];St!==void 0&&(St.update($.inputSource,$.frame,l||a),St.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let $=0;$<A.length;$++){let ft=w[$];ft!==null&&(w[$]=null,A[$].disconnect(ft))}C=null,k=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,y=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,gt=null;v.depth&&(gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?_i:ui,Pt=v.stencil?ss:zn);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Hn,type:un,depthTexture:new pi(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J($){for(let ft=0;ft<$.removed.length;ft++){let St=$.removed[ft],Pt=w.indexOf(St);Pt>=0&&(w[Pt]=null,A[Pt].disconnect(St))}for(let ft=0;ft<$.added.length;ft++){let St=$.added[ft],Pt=w.indexOf(St);if(Pt===-1){for(let kt=0;kt<A.length;kt++)if(kt>=w.length){w.push(St),Pt=kt;break}else if(w[kt]===null){w[kt]=St,Pt=kt;break}if(Pt===-1)break}let gt=A[Pt];gt&&gt.connect(St)}}function X($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ft=$.near,St=$.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(St=p.depthFar)),N.near=D.near=R.near=ft,N.far=D.far=R.far=St,(C!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,k=N.far),N.layers.mask=$.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Pt=$.parent,gt=N.cameras;X(N,Pt);for(let kt=0;kt<gt.length;kt++)X(gt[kt],Pt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),j($,N,Pt)};function j($,ft,St){St===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function($){return m[$]};let et=null;function Mt($,ft){if(h=ft.getViewerPose(l||a),g=ft,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Pt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Pt=!0);for(let Dt=0;Dt<St.length;Dt++){let re=St[Dt],oe=null;if(f!==null)oe=f.getViewport(re);else{let Ve=u.getViewSubImage(d,re);oe=Ve.viewport,Dt===0&&(t.setRenderTargetTextures(y,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(y))}let Zt=L[Dt];Zt===void 0&&(Zt=new an,Zt.layers.enable(Dt),Zt.viewport=new _e,L[Dt]=Zt),Zt.matrix.fromArray(re.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(re.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(oe.x,oe.y,oe.width,oe.height),Dt===0&&(N.matrix.copy(Zt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pt===!0&&N.cameras.push(Zt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Dt=u.getDepthInformation(St[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,s.renderState)}if(gt&&gt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Dt=0;Dt<St.length;Dt++){let re=St[Dt].camera;if(re){let oe=m[re];oe||(oe=new qr,m[re]=oe);let Zt=u.getCameraImage(re);oe.sourceTexture=Zt}}}}for(let St=0;St<A.length;St++){let Pt=w[St],gt=A[St];Pt!==null&&gt!==void 0&&gt.update(Pt,ft,l||a)}et&&et($,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let Ut=new sf;Ut.setAnimationLoop(Mt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},Wx=new ie,pf=new Ft;pf.set(-1,0,0,0,1,0,0,0,1);function Xx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,uh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),E=v.envMap,y=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,t,e,n){let s={},r={};function a(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,E){let y=s[v.id];y===void 0&&(g(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(v,A);let w=t.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let E=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=y.length;w<_;w++){let x=y[w];if(Array.isArray(x))for(let P=0,R=x.length;P<R;P++)h(x[P],w,P,A);else h(x,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,A){if(d(v,E,y,A)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let x=0;for(let P=0;P<_.length;P++){let R=_[P],D=M(R,!0);u(R,v.__data,x),x+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function d(v,E,y,A){let w=v.value,_=E+"_"+y;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let x=A[_],P=!1;for(let R=0;R<w.length;R++)f(w[R],x,R)===!0&&(P=!0);return P}return f(w,A,_)}function f(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let A=E[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let E=v.uniforms,y=0,A=16;for(let _=0,x=E.length;_<x;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,D=P.length;R<D;R++){let L=P[R],N=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(E[_])||Array.isArray(L.value),k=y;for(let z=0,J=N.length;z<J;z++){let X=N[z],j=M(X,C),et=y%A,Mt=et%j.boundary,Ut=et+Mt;y+=Mt,Ut!==0&&A-Ut<j.storage&&(y+=A-Ut),z===0&&(k=y),y+=j.storage}let G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((y-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let w=y%A;return w>0&&(y+=A-w),v.__size=y,v.__cache={},this}function M(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function Zx(){return Kn===null&&(Kn=new Hr(Yx,16,16,Li,kn),Kn.name="DFG_LUT",Kn.minFilter=on,Kn.magFilter=on,Kn.wrapS=Xn,Kn.wrapT=Xn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Ol=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,p=new Set([nl,el,tl]),m=new Set([un,zn,Ks,ss,Ko,Qo]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],x=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,L=null,N=null,C=null,k=null;this._outputColorSpace=Xe;let G=0,z=0,J=null,X=-1,j=null,et=new _e,Mt=new _e,Ut=null,$=new Rt(0),ft=0,St=e.width,Pt=e.height,gt=1,kt=null,Te=null,Dt=new _e(0,0,St,Pt),re=new _e(0,0,St,Pt),oe=!1,Zt=new Ai,Ve=new bo,Pe=!1,hn=!1,ve=new ie,Vn=new F,Oe=new _e,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function Mn(){return J===null?gt:1}let B=n;function Sn(T,O){return e.getContext(T,O)}let me,ge,dt,Ie,It,Bt,I,S,V,nt,tt,rt,ht,Z,K,ot,U,Q,Y,lt,st,at,wt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let O="webgl2";if(B=Sn(O,T),B===null)throw Sn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+T.message),T}function Gt(){me=new r_(B),me.init(),st=new Hx(B,me),ge=new Z0(B,me,t,st),dt=new zx(B,me),ge.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),C=B.createFramebuffer(),k=B.createFramebuffer(),Ie=new l_(B),It=new Tx,Bt=new kx(B,me,dt,It,ge,st,Ie),I=new s_(R),S=new hm(B),at=new q0(B,S),V=new a_(B,S,Ie,at),nt=new h_(B,V,S,at,Ie),Q=new c_(B,ge,Bt),K=new J0(It),tt=new Ex(R,I,me,ge,at,K),rt=new Xx(R,It),ht=new Ax,Z=new Dx(me),U=new X0(R,I,dt,nt,g,c),ot=new Bx(R,nt,ge),wt=new qx(B,Ie,ge,dt),Y=new Y0(B,me,Ie),lt=new o_(B,me,Ie),Ie.programs=tt.programs,R.capabilities=ge,R.extensions=me,R.properties=It,R.renderLists=ht,R.shadowMap=ot,R.state=dt,R.info=Ie}M!==un&&(P=new d_(M,e.width,e.height,o,s,r));let it=new Ch(R,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(St,Pt,!1))},this.getSize=function(T){return T.set(St,Pt)},this.setSize=function(T,O,q=!0){if(it.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Pt=O,e.width=Math.floor(T*gt),e.height=Math.floor(O*gt),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(St*gt,Pt*gt).floor()},this.setDrawingBufferSize=function(T,O,q){St=T,Pt=O,gt=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(M===un){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(Dt)},this.setViewport=function(T,O,q,H){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,O,q,H),dt.viewport(et.copy(Dt).multiplyScalar(Mn()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,O,q,H){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,O,q,H),dt.scissor(Mt.copy(re).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){dt.setScissorTest(oe=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let H=0;if(T){let W=!1;if(J!==null){let ut=J.texture.format;W=p.has(ut)}if(W){let ut=J.texture.type,vt=m.has(ut),ct=U.getClearColor(),_t=U.getClearAlpha(),Tt=ct.r,zt=ct.g,Jt=ct.b;vt?(v[0]=Tt,v[1]=zt,v[2]=Jt,v[3]=_t,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=Tt,E[1]=zt,E[2]=Jt,E[3]=_t,B.clearBufferiv(B.COLOR,0,E))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),U.dispose(),ht.dispose(),Z.dispose(),Bt.dispose(),It.dispose(),I.dispose(),nt.dispose(),V.dispose(),at.dispose(),wt.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",iu),it.removeEventListener("sessionend",su),Wi.stop()};function Ct(T){T.preventDefault(),Ir("WebGLRenderer: Context Lost."),D=!0}function Ht(){Ir("WebGLRenderer: Context Restored."),D=!1;let T=Ie.autoReset,O=ot.enabled,q=ot.autoUpdate,H=ot.needsUpdate,W=ot.type;Gt(),Ie.autoReset=T,ot.enabled=O,ot.autoUpdate=q,ot.needsUpdate=H,ot.type=W}function pt(T){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){let O=T.target;O.removeEventListener("dispose",ae),Be(O)}function Be(T){vi(T),It.remove(T)}function vi(T){let O=It.get(T).programs;O!==void 0&&(O.forEach(function(q){tt.releaseProgram(q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,H,W,ut){O===null&&(O=yn);let vt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ct=gp(T,O,q,H,W);dt.setMaterial(H,vt);let _t=q.index,Tt=1;if(H.wireframe===!0){if(_t=V.getWireframeAttribute(q),_t===void 0)return;Tt=2}let zt=q.drawRange,Jt=q.attributes.position,bt=zt.start*Tt,$t=(zt.start+zt.count)*Tt;ut!==null&&(bt=Math.max(bt,ut.start*Tt),$t=Math.min($t,(ut.start+ut.count)*Tt)),_t!==null?(bt=Math.max(bt,0),$t=Math.min($t,_t.count)):Jt!=null&&(bt=Math.max(bt,0),$t=Math.min($t,Jt.count));let we=$t-bt;if(we<0||we===1/0)return;at.setup(W,H,ct,q,_t);let ue,le=Y;if(_t!==null&&(ue=S.get(_t),le=lt,le.setIndex(ue)),W.isMesh)H.wireframe===!0?(dt.setLineWidth(H.wireframeLinewidth*Mn()),le.setMode(B.LINES)):le.setMode(B.TRIANGLES);else if(W.isLine){let Qe=H.linewidth;Qe===void 0&&(Qe=1),dt.setLineWidth(Qe*Mn()),W.isLineSegments?le.setMode(B.LINES):W.isLineLoop?le.setMode(B.LINE_LOOP):le.setMode(B.LINE_STRIP)}else W.isPoints?le.setMode(B.POINTS):W.isSprite&&le.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(me.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Qe=W._multiDrawStarts,Et=W._multiDrawCounts,sn=W._multiDrawCount,jt=_t?S.get(_t).bytesPerElement:1,Xi=It.get(H).currentProgram.getUniforms();for(let je=0;je<sn;je++)Xi.setValue(B,"_gl_DrawID",je),le.render(Qe[je]/jt,Et[je])}else if(W.isInstancedMesh)le.renderInstances(bt,we,W.count);else if(q.isInstancedBufferGeometry){let Qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Qe);le.renderInstances(bt,we,Et)}else le.render(bt,we)};function nu(T,O,q,H){L!==null&&T.isNodeMaterial&&L.setObject(H,T),Pe===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===De&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,pr(T,O,H),T.side=Ii,T.needsUpdate=!0,pr(T,O,H),T.side=De):pr(T,O,H)}this.compile=function(T,O,q=null){q===null&&(q=T),L!==null&&L.renderStart(T,O,q),w=Z.get(q),w.init(O),x.push(w),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),hn=this.localClippingEnabled,Pe=K.init(this.clippingPlanes,hn),Pe===!0&&K.setGlobalState(this.clippingPlanes,O),L!==null&&ot.render(w.state.shadowsArray,q,O);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){let ct=ut[vt];nu(ct,q,O,W),H.add(ct)}else nu(ut,q,O,W),H.add(ut)}),w=x.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(T,O,q=null){let H=this.compile(T,O,q);return new Promise(W=>{function ut(){if(H.forEach(function(vt){let _t=It.get(vt).currentProgram;(_t===void 0||_t.isReady())&&H.delete(vt)}),H.size===0){W(T);return}setTimeout(ut,10)}me.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ic=null;function pp(T){ic&&ic(T)}function iu(){Wi.stop()}function su(){Wi.start()}let Wi=new sf;Wi.setAnimationLoop(pp),typeof self!="undefined"&&Wi.setContext(self),this.setAnimationLoop=function(T){ic=T,it.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},it.addEventListener("sessionstart",iu),it.addEventListener("sessionend",su),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(T,O);let q=it.enabled===!0&&it.isPresenting===!0,H=P!==null&&(J===null||q)&&P.begin(R,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,J),w=Z.get(T,x.length),w.init(O),w.state.textureUnits=Bt.getTextureUnits(),x.push(w),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ve.setFromArrayCamera(O):Zt.setFromProjectionMatrix(ve,En,O.reversedDepth),hn=this.localClippingEnabled,Pe=K.init(this.clippingPlanes,hn),A=ht.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let vt=R.xr.getDepthSensingMesh();vt!==null&&sc(vt,O,-1/0,R.sortObjects)}sc(T,O,0,R.sortObjects),A.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(kt,Te),vn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,vn&&U.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&K.beginShadows();let W=w.state.shadowsArray;if(ot.render(W,T,O),Pe===!0&&K.endShadows(),(H&&P.hasRenderPass())===!1){let vt=A.opaque,ct=A.transmissive;if(w.setupLights(),O.isArrayCamera){let _t=O.cameras;if(ct.length>0)for(let Tt=0,zt=_t.length;Tt<zt;Tt++){let Jt=_t[Tt];au(vt,ct,T,Jt)}vn&&U.render(T);for(let Tt=0,zt=_t.length;Tt<zt;Tt++){let Jt=_t[Tt];ru(A,T,Jt,Jt.viewport)}}else ct.length>0&&au(vt,ct,T,O),vn&&U.render(T),ru(A,T,O)}J!==null&&z===0&&(Bt.updateMultisampleRenderTarget(J),Bt.updateRenderTargetMipmap(J)),H&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),at.resetDefaultState(),X=-1,j=null,x.pop(),x.length>0?(w=x[x.length-1],Bt.setTextureUnits(w.state.textureUnits),Pe===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function sc(T,O,q,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let vt=O.isArrayCamera?Ve:Zt;if(!T.frustumCulled||T.intersectsFrustum(vt)){H&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ve);let ct=nt.update(T),_t=T.material;_t.visible&&A.push(T,ct,_t,q,Oe.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let vt=O.isArrayCamera?Ve:Zt;if(!T.frustumCulled||T.intersectsFrustum(vt)){let ct=nt.update(T),_t=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Oe.copy(ct.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(ve)),Array.isArray(_t)){let Tt=ct.groups;for(let zt=0,Jt=Tt.length;zt<Jt;zt++){let bt=Tt[zt],$t=_t[bt.materialIndex];$t&&$t.visible&&A.push(T,ct,$t,q,Oe.z,bt,O)}}else _t.visible&&A.push(T,ct,_t,q,Oe.z,null,O)}}}let ut=T.children;for(let vt=0,ct=ut.length;vt<ct;vt++)sc(ut[vt],O,q,H)}function ru(T,O,q,H){let{opaque:W,transmissive:ut,transparent:vt}=T;w.setupLightsView(q),Pe===!0&&K.setGlobalState(R.clippingPlanes,q),H&&dt.viewport(et.copy(H)),W.length>0&&La(W,O,q),ut.length>0&&La(ut,O,q),vt.length>0&&La(vt,O,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function au(T,O,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let bt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new gn(1,1,{generateMipmaps:!0,type:bt?kn:un,minFilter:gi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ut=w.state.transmissionRenderTarget[H.id],vt=H.viewport||et;ut.setSize(vt.z*R.transmissionResolutionScale,vt.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),_t=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor($),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),vn&&U.render(q);let zt=R.toneMapping;R.toneMapping=$n;let Jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Pe===!0&&K.setGlobalState(R.clippingPlanes,H),La(T,q,H),Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut),me.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let $t=0,we=O.length;$t<we;$t++){let ue=O[$t],{object:le,geometry:Qe,material:Et,group:sn}=ue;if(Et.side===De&&le.layers.test(H.layers)){let jt=Et.side;Et.side=Ze,Et.needsUpdate=!0,ou(le,q,H,Qe,Et,sn),Et.side=jt,Et.needsUpdate=!0,bt=!0}}bt===!0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut))}R.setRenderTarget(ct,_t,Tt),R.setClearColor($,ft),Jt!==void 0&&(H.viewport=Jt),R.toneMapping=zt}function La(T,O,q){let H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ut=T.length;W<ut;W++){let vt=T[W],{object:ct,geometry:_t,group:Tt}=vt,zt=vt.material;zt.allowOverride===!0&&H!==null&&(zt=H),ct.layers.test(q.layers)&&ou(ct,O,q,_t,zt,Tt)}}function ou(T,O,q,H,W,ut){L!==null&&W.isNodeMaterial&&L.setObject(T,W),T.onBeforeRender(R,O,q,H,W,ut),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,q,H,T,ut),W.transparent===!0&&W.side===De&&W.forceSinglePass===!1?(W.side=Ze,W.needsUpdate=!0,R.renderBufferDirect(q,O,H,W,T,ut),W.side=Ii,W.needsUpdate=!0,R.renderBufferDirect(q,O,H,W,T,ut),W.side=De):R.renderBufferDirect(q,O,H,W,T,ut),T.onAfterRender(R,O,q,H,W,ut)}function lu(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function pr(T,O,q){O.isScene!==!0&&(O=yn);let H=It.get(T),W=w.state.lights,ut=w.state.shadowsArray,vt=W.state.version,ct=tt.getParameters(T,W.state,ut,O,q,w.state.lightProbeGridArray),_t=tt.getProgramCacheKey(ct),Tt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=I.get(T.envMap||H.environment,zt),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Tt===void 0&&(T.addEventListener("dispose",ae),Tt=new Map,H.programs=Tt,H.programVariants=new Map);let Jt=Tt.get(_t);if(Jt!==void 0){if(H.currentProgram===Jt&&H.lightsStateVersion===vt)return hu(T,ct),Jt}else ct.uniforms=tt.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,q,ct),T.onBeforeCompile(ct,R),Jt=tt.acquireProgram(ct,_t),Tt.set(_t,Jt),H.uniforms=ct.uniforms;let bt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(bt.clippingPlanes=K.uniform),hu(T,ct),H.needsLights=xp(T),H.lightsStateVersion=vt,H.needsLights&&(bt.ambientLightColor.value=W.state.ambient,bt.lightProbe.value=W.state.probe,bt.sunLights.value=W.state.sun,bt.sunLightShadows.value=W.state.sunShadow,bt.directionalLights.value=W.state.directional,bt.directionalLightShadows.value=W.state.directionalShadow,bt.spotLights.value=W.state.spot,bt.spotLightShadows.value=W.state.spotShadow,bt.rectAreaLights.value=W.state.rectArea,bt.ltc_1.value=W.state.rectAreaLTC1,bt.ltc_2.value=W.state.rectAreaLTC2,bt.pointLights.value=W.state.point,bt.pointLightShadows.value=W.state.pointShadow,bt.hemisphereLights.value=W.state.hemi,bt.sunShadowMatrix.value=W.state.sunShadowMatrix,bt.sunShadowCascade.value=W.state.sunShadowCascade,bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,bt.spotLightMatrix.value=W.state.spotLightMatrix,bt.spotLightMap.value=W.state.spotLightMap,bt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=lu(w.state.lightProbeGridArray),H.currentProgram=Jt,H.uniformsList=null,Jt}function mp(T,O,q,H,W){let ut=It.get(T),vt=ut.currentProgram.id+","+H+","+W,ct=ut.programVariants.get(vt);return ct===void 0?(ct=pr(T,O,q),ut.programVariants.set(vt,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=H,ut.toneMapping=W),ct}function cu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function hu(T,O){let q=It.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function gp(T,O,q,H,W){O.isScene!==!0&&(O=yn),Bt.resetTextureUnits();let ut=O.fog,vt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,ct=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Kt.workingColorSpace,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Tt=I.get(H.envMap||vt,_t),zt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Jt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,ue=$n;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ue=R.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qe=le!==void 0?le.length:0,Et=It.get(H),sn=w.state.lights;if(Pe===!0&&(hn===!0||T!==j)){let Me=T===j&&H.id===X;K.setState(H,T,Me)}let jt=!1,Xi=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==sn.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Tt||H.fog===!0&&Et.fog!==ut||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==Jt||Et.morphTargets!==bt||Et.morphNormals!==$t||Et.morphColors!==we||Et.morphTargetsCount!==Qe||Et.numLightProbeGrids!==lu(w.state.lightProbeGridArray)?jt=!0:(Et.outputColorSpace!==ct||Et.toneMapping!==ue)&&(Xi=!0):(jt=!0,Et.__version=H.version);let je=Et.currentProgram;(jt===!0||Xi===!0)&&(je=Xi===!0?mp(H,O,W,ct,ue):pr(H,O,W),L&&H.isNodeMaterial&&L.onUpdateProgram(H,je,Et));let Da=!1,Mi=!1,qi=!1,Qt=je.getUniforms(),We=Et.uniforms;if(dt.useProgram(je.program)&&(Da=!0,Mi=!0,qi=!0),H.id!==X&&(X=H.id,Mi=!0),Da||j!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Qt.setValue(B,"projectionMatrix",T.projectionMatrix),Qt.setValue(B,"viewMatrix",T.matrixWorldInverse);let ze=Qt.map.cameraPosition;ze!==void 0&&ze.setValue(B,Vn.setFromMatrixPosition(T.matrixWorld)),ge.logarithmicDepthBuffer&&Qt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Mi=!0,qi=!0)}if(Et.needsLights&&(sn.state.sunShadowMap.length>0&&Qt.setValue(B,"sunShadowMap",sn.state.sunShadowMap,Bt),sn.state.directionalShadowMap.length>0&&Qt.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,Bt),sn.state.spotShadowMap.length>0&&Qt.setValue(B,"spotShadowMap",sn.state.spotShadowMap,Bt),sn.state.pointShadowMap.length>0&&Qt.setValue(B,"pointShadowMap",sn.state.pointShadowMap,Bt)),W.isSkinnedMesh){Qt.setOptional(B,W,"bindMatrix"),Qt.setOptional(B,W,"bindMatrixInverse");let Me=W.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),Qt.setValue(B,"boneTexture",Me.boneTexture,Bt))}W.isBatchedMesh&&(Qt.setOptional(B,W,"batchingTexture"),Qt.setValue(B,"batchingTexture",W._matricesTexture,Bt),Qt.setOptional(B,W,"batchingIdTexture"),Qt.setValue(B,"batchingIdTexture",W._indirectTexture,Bt),Qt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Qt.setValue(B,"batchingColorTexture",W._colorsTexture,Bt));let Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Q.update(W,q,je),(Mi||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,Qt.setValue(B,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(We.envMapIntensity.value=O.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Zx()),Mi){if(Qt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&_p(We,qi),ut&&H.fog===!0&&rt.refreshFogUniforms(We,ut),rt.refreshMaterialUniforms(We,H,gt,Pt,w.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Me=y,ze=0;for(let ii of w.state.lightProbeGridArray)ii.texture!==null&&(Me.textures[ze]=ii.texture,Me.min[ze]=ii.boundingBox.min,Me.max[ze]=ii.boundingBox.max,Me.resolution[ze]=ii.resolution,ze++);for(let ii in Me)Me[ii].length=ze;We.probesSH.value=Me.textures,We.probesMin.value=Me.min,We.probesMax.value=Me.max,We.probesResolution.value=Me.resolution}Qs.upload(B,cu(Et),We,Bt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qs.upload(B,cu(Et),We,Bt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qt.setValue(B,"center",W.center),Qt.setValue(B,"modelViewMatrix",W.modelViewMatrix),Qt.setValue(B,"normalMatrix",W.normalMatrix),Qt.setValue(B,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Me=H.uniformsGroups;for(let ze=0,ii=Me.length;ze<ii;ze++){let du=Me[ze];wt.update(du,je),wt.bind(du,je)}}return je}function _p(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function xp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,O,q){let H=It.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=O,It.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=It.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){J=T,G=O,z=q;let H=null,W=!1,ut=!1;if(T){let ct=It.get(T);if(ct.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(B.FRAMEBUFFER,ct.__webglFramebuffer),et.copy(T.viewport),Mt.copy(T.scissor),Ut=T.scissorTest,dt.viewport(et),dt.scissor(Mt),dt.setScissorTest(Ut),X=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(T);else if(ct.__hasExternalTextures)Bt.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let zt=T.depthTexture;if(ct.__boundDepthTexture!==zt){if(zt!==null&&It.has(zt)&&(T.width!==zt.image.width||T.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ut=!0);let Tt=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Tt[O])?H=Tt[O][q]:H=Tt[O],W=!0):T.samples>0&&Bt.useMultisampledRTT(T)===!1?H=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Tt)?H=Tt[q]:H=Tt,et.copy(T.viewport),Mt.copy(T.scissor),Ut=T.scissorTest}else et.copy(Dt).multiplyScalar(gt).floor(),Mt.copy(re).multiplyScalar(gt).floor(),Ut=oe;if(q!==0&&(H=N),dt.bindFramebuffer(B.FRAMEBUFFER,H)&&dt.drawBuffers(T,H),dt.viewport(et),dt.scissor(Mt),dt.setScissorTest(Ut),W){let ct=It.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct.__webglTexture,q)}else if(ut){let ct=O;for(let _t=0;_t<T.textures.length;_t++){let Tt=It.get(T.textures[_t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_t,Tt.__webglTexture,q,ct)}}else if(T!==null&&q!==0){let ct=It.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,q)}X=-1};function uu(T){let O=It.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=ge.textureFormatReadable(T.format),O.__typeReadable=ge.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,H,W,ut,vt,ct=0){if(!(T&&T.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(_t=_t[vt],Array.isArray(_t)&&(_t=_t[0])),_t){dt.bindFramebuffer(B.FRAMEBUFFER,_t);try{let Tt=T.textures[ct],zt=Tt.format,Jt=Tt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);let bt=uu(Tt);if(bt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&q>=0&&q<=T.height-W&&B.readPixels(O,q,H,W,st.convert(zt),st.convert(Jt),ut)}finally{let Tt=J!==null?It.get(J).__webglFramebuffer:null;dt.bindFramebuffer(B.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,H,W,ut,vt,ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(_t=_t[vt],Array.isArray(_t)&&(_t=_t[0])),_t)if(O>=0&&O<=T.width-H&&q>=0&&q<=T.height-W){dt.bindFramebuffer(B.FRAMEBUFFER,_t);let Tt=T.textures[ct],zt=Tt.format,Jt=Tt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);let bt=uu(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(O,q,H,W,st.convert(zt),st.convert(Jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let we=J!==null?It.get(J).__webglFramebuffer:null;dt.bindFramebuffer(B.FRAMEBUFFER,we);let ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wd(B,ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer($t),B.deleteSync(ue),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let H=Math.pow(2,-q),W=Math.floor(T.image.width*H),ut=Math.floor(T.image.height*H),vt=O!==null?O.x:0,ct=O!==null?O.y:0;Bt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,vt,ct,W,ut),dt.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,H=null,W=0,ut=0){let vt,ct,_t,Tt,zt,Jt,bt,$t,we,ue=T.isCompressedTexture?T.mipmaps[ut]:T.image;if(q!==null)vt=q.max.x-q.min.x,ct=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,zt=q.min.y,Jt=q.isBox3?q.min.z:0;else{let Qt=Math.pow(2,-W);vt=Math.floor(ue.width*Qt),ct=Math.floor(ue.height*Qt),T.isDataArrayTexture?_t=ue.depth:T.isData3DTexture?_t=Math.floor(ue.depth*Qt):_t=1,Tt=0,zt=0,Jt=0}H!==null?(bt=H.x,$t=H.y,we=H.z):(bt=0,$t=0,we=0);let le=st.convert(O.format),Qe=st.convert(O.type),Et;O.isData3DTexture?(Bt.setTexture3D(O,0),Et=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Bt.setTexture2DArray(O,0),Et=B.TEXTURE_2D_ARRAY):(Bt.setTexture2D(O,0),Et=B.TEXTURE_2D),dt.activeTexture(B.TEXTURE0),dt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let sn=dt.getParameter(B.UNPACK_ROW_LENGTH),jt=dt.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=dt.getParameter(B.UNPACK_SKIP_PIXELS),je=dt.getParameter(B.UNPACK_SKIP_ROWS),Da=dt.getParameter(B.UNPACK_SKIP_IMAGES);dt.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),dt.pixelStorei(B.UNPACK_SKIP_ROWS,zt),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Jt);let Mi=T.isDataArrayTexture||T.isData3DTexture,qi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Qt=It.get(T),We=It.get(O),Dn=It.get(Qt.__renderTarget),Me=It.get(We.__renderTarget);dt.bindFramebuffer(B.READ_FRAMEBUFFER,Dn.__webglFramebuffer),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ze=0;ze<_t;ze++)Mi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(T).__webglTexture,W,Jt+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(O).__webglTexture,ut,we+ze)),B.blitFramebuffer(Tt,zt,Tt+vt,zt+ct,bt,$t,bt+vt,$t+ct,B.DEPTH_BUFFER_BIT,B.NEAREST);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||It.has(T)){let Qt=It.get(T),We=It.get(O);dt.bindFramebuffer(B.READ_FRAMEBUFFER,C),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Dn=0;Dn<_t;Dn++)Mi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,W,Jt+Dn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,W),qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,ut,we+Dn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,ut),W!==0?B.blitFramebuffer(Tt,zt,Tt+vt,zt+ct,bt,$t,bt+vt,$t+ct,B.COLOR_BUFFER_BIT,B.NEAREST):qi?B.copyTexSubImage3D(Et,ut,bt,$t,we+Dn,Tt,zt,vt,ct):B.copyTexSubImage2D(Et,ut,bt,$t,Tt,zt,vt,ct);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Et,ut,bt,$t,we,vt,ct,_t,le,Qe,ue.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,ut,bt,$t,we,vt,ct,_t,le,ue.data):B.texSubImage3D(Et,ut,bt,$t,we,vt,ct,_t,le,Qe,ue):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ut,bt,$t,vt,ct,le,Qe,ue.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ut,bt,$t,ue.width,ue.height,le,ue.data):B.texSubImage2D(B.TEXTURE_2D,ut,bt,$t,vt,ct,le,Qe,ue);dt.pixelStorei(B.UNPACK_ROW_LENGTH,sn),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,jt),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),dt.pixelStorei(B.UNPACK_SKIP_ROWS,je),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Da),ut===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),dt.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&Bt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Bt.setTextureCube(T,0):T.isData3DTexture?Bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Bt.setTexture2DArray(T,0):Bt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){G=0,z=0,J=null,dt.reset(),at.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var mf="data:image/png;base64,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";var Wt=i=>document.getElementById(i),Ln={get(i){try{return+localStorage.getItem(i)||0}catch{return 0}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},cr=new Ol({canvas:Wt("c"),antialias:!0,powerPreference:"high-performance"});cr.localClippingEnabled=!0;cr.setPixelRatio(Math.min(devicePixelRatio||1,1.5));var Ce=new Ur,ye=new an(65,1,.5,900),Df=[{name:"Piz Signun",slope:.34,bump:9,fog:[15323340,75,215],sky:["#24386b","#b78ca6","#e9d0cc"],hemi:[15660287,9213380,2.1],sun:[16768944,1.7],sp:[-60,26,-46],snow:16186111,shade:11124712,wall:6972536,stone:5988729,kick:.65,bands:[.4,.7,.82],fo:.85,fs:.14,fall:1,wind:0,spark:.8},{name:"Glatscher",slope:.42,bump:12,fog:[14019831,95,235],sky:["#1668c4","#6fb4e8","#d5ecf7"],hemi:[16777215,8369878,1.9],sun:[16774877,2.1],sp:[-46,48,-34],snow:16777215,shade:8376552,wall:4166584,stone:7324637,kick:.75,bands:[.5,.72,.9],ice:!0,fo:.3,fs:.1,fall:.45,wind:0,spark:1},{name:"Stippa khoga",slope:.78,bump:8,vmax:40,bare:!0,fog:[11845588,50,170],sky:["#3a4466","#8793ae","#b4bfd4"],hemi:[15922943,7173788,1.9],sun:[16770756,2.1],sp:[-52,34,-40],snow:16448767,shade:10466012,wall:4867672,stone:4606300,kick:.6,bands:[.55,1,1],big:!0,fo:.95,fs:.2,fall:2.2,wind:9,spark:0}],Ot=Df[0];Ce.fog=new Nr(0,1,2);var hs={top:{value:new Rt},mid:{value:new Rt},hor:{value:new Rt},sc:{value:new Rt},sd:{value:new F(0,.2,-1)}},Ql=new ce(new Zn(700,24,14),new Rn({uniforms:hs,side:Ze,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,mid,hor,sc,sd;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=d.y;vec3 c=mix(hor,mid,smoothstep(0.,.3,h));c=mix(c,top,smoothstep(.22,.85,h));float s=max(dot(d,sd),0.);c+=sc*(smoothstep(.9988,.9995,s)*1.5+pow(s,70.)*.55+pow(s,7.)*.2*(1.-clamp(h*1.5,0.,1.)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Ql.renderOrder=-10;Ql.frustumCulled=!1;Ce.add(Ql);Ce.background=null;function Kx(){hs.top.value.set(Ot.sky[0]),hs.mid.value.set(Ot.sky[1]),hs.hor.value.set(Ot.sky[2]),hs.sc.value.setHex(Ot.sun[0]).multiplyScalar(.75);let i=Bi.position;hs.sd.value.set(i.x,i.y*.5,i.z).normalize()}function Nf(){cr.setSize(innerWidth,innerHeight,!1),ye.aspect=innerWidth/innerHeight,ye.updateProjectionMatrix()}addEventListener("resize",Nf);Nf();var Yl=new sa;Ce.add(Yl);var Bi=new oa;Bi.position.set(-60,50,-30);Ce.add(Bi);var Ke={dx:.9,dz:.45,lf:1.5,a:0};function Qx(){let i=Bi.position,t=Math.hypot(i.x,i.z);Ke.dx=-i.x/t,Ke.dz=-i.z/t,Ke.lf=Math.min(2.6,t/i.y),Ke.a=Math.atan2(-Ke.dz,Ke.dx)}var Uf=7,te=(i,t,e=0)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7+Uf*13.13)*43758.5453;return n-Math.floor(n)};function ti(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=te(e,n),o=te(e+1,n),c=te(e,n+1),l=te(e+1,n+1);return a+(o-a)*s+(c-a)*r+(a-o-c+l)*s*r}var gs=130,_s=110,us=[];function Hi(i){for(;us.length<=i;){let t=us.length,e=te(t,77,1),n=us[t-1],s=e<Ot.bands[0]?{cliff:!0,h:8+te(t,77,2)*5,len:3}:e<Ot.bands[1]?{cliff:!1,h:12+te(t,77,3)*6,len:30}:e<Ot.bands[2]?{cliff:!1,gorge:!0,h:42+te(t,77,3)*10,len:90}:{cliff:!1,h:0,len:1};s.before=n?n.before+n.h:0,us.push(s)}return us[i]}var fr=(i,t)=>_s+t*gs+ti(i/28,t*7+.5)*14-7;function jx(i,t){let e=-t,n=Math.floor((e-_s+12)/gs);if(n<0)return 0;let s=Hi(n),r=Math.max(0,Math.min(1,(e-fr(i,n))/s.len));return s.cliff||(r=r*r*(3-2*r)),s.before+s.h*r}function kl(i,t,e){let n=-t,s=Math.round((n-_s)/gs);if(s<0)return!1;let r=Hi(s),a=fr(i,s);return r.h>0&&n>a-e&&n<a+r.len+e}var gf=100,ty=26,Ph=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function In(i,t){let e={v:0,c:i},n=-t,s=Math.floor((n-_s+12)/gs);if(s<0||!Hi(s).gorge)return e;let r=(n-fr(i,s))/Hi(s).len,a=Ph((r+.05)/.3)*Ph((1.2-r)/.35),o=Math.floor((i-14)/gf);if(a<=0)return e;for(let c=o;c<=o+1;c++){let l=c*gf+14+(ti(n/110,c*3+.5)-.5)*56,h=Math.abs(i-l);if(h>13)continue;let u=ty*Ph((13-h)/6)*a;u>e.v&&(e={v:u,c:l})}return e}var Hl=(i,t,e)=>In(i,t).v>1||In(i-e,t).v>1||In(i+e,t).v>1,dn=(i,t)=>t*Ot.slope+ti(i/34,t/34)*Ot.bump+ti(i/13,t/13)*2.2-5.6-jx(i,t)-In(i,t).v,se=48;var xn=new Map;function ey(i,t){let e={trees:[],rocks:[],kick:null,cake:null,hut:null,ibex:[]},n=i*se,s=t*se,r=Math.abs(n+se/2)<se&&s>-se*2;!r&&te(i,t,1)<Ot.kick&&!kl(n+24,s+34,26)&&!Hl(n+24,s+34,22)&&(e.kick={x:n+10+te(i,t,2)*28,z:s+34+te(i,t,3)*8,...Ot.big?{len:24,w:11,h:7+te(i,t,4)*3}:{len:12,w:6.5,h:3.2+te(i,t,4)*1.8}});let a=(o,c,l)=>e.kick&&Math.abs(o-e.kick.x)<e.kick.w+l&&c<e.kick.z+10&&c>e.kick.z-42;if(!Ot.bare&&ti(i*.9+40,t*.9)>.45)for(let o=0;o<4;o++){let c=n+te(i,t,10+o)*se,l=s+te(i,t,40+o)*se;!a(c,l,3)&&!kl(c,l,6)&&!Hl(c,l,3)&&!(r&&Math.abs(c)<14)&&e.trees.push({x:c,z:l,s:.8+te(i,t,70+o)*.8,v:Math.floor(te(i,t,150+o)*3)%3})}for(let o=0;o<3;o++){let c=n+te(i,t,100+o)*se,l=s+te(i,t,110+o)*se;!Ot.bare&&!r&&te(i,t,120+o)<.5&&!a(c,l,2)&&!kl(c,l,8)&&!Hl(c,l,3)&&e.rocks.push({x:c,z:l,s:.7+te(i,t,130+o)*.6,v:Math.floor(te(i,t,160+o)*3)%3})}if(i===-1&&t===-1&&(e.hut={x:-12,z:-8}),!r&&te(i,t,200)<.3){let o=n+4+te(i,t,201)*(se-8),c=s+4+te(i,t,202)*(se-8);!a(o,c,4)&&!kl(o,c,6)&&!Hl(o,c,4)&&(e.ibex=[...Array(te(i,t,205)<.4?2:1)].map((l,h)=>({x:o+h*2.6,z:c+h*1.2,s:.9+te(i,t,203+h)*.3,ry:te(i,t,204)*6.28})))}if(te(i,t,5)<.45){let o=e.kick;e.cake=o?{x:o.x,z:o.z-o.len-10,h:7,key:i+","+t}:{x:n+8+te(i,t,6)*32,z:s+8+te(i,t,7)*32,h:1,key:i+","+t}}return e}function Ff(i,t,e){let n=i.z-e,s=Math.abs(t-i.x);if(n<0||n>i.len||s>i.w/2)return 0;let r=n/i.len;return i.h*r*r}function he(i,t){let e=dn(i,t),n=Math.floor(i/se),s=Math.floor(t/se);for(let r=s;r<=s+1;r++){let a=xn.get(n+","+r);a&&a.o.kick&&(e+=Ff(a.o.kick,i,t))}return e}var ee=(i,t)=>new Jn({color:i,flatShading:!0,...t}),ny=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#f4f4f4",t.fillRect(0,0,256,256);let e=12345,n=()=>(e=e*16807%2147483647)/2147483647,s=a=>{for(let o of[0,-256])for(let c of[0,-256])a(o,c)};for(let a=0;a<2600;a++){let o=n()*256,c=n()*256,l=.6+n()*1.8,h=n()<.5?0:255;t.fillStyle="rgba("+h+","+h+","+h+","+(.05+n()*.07)+")",s((u,d)=>{t.beginPath(),t.arc(o+u,c+d,l,0,7),t.fill()})}for(let a=0;a<70;a++){let o=n()*256,c=n()*256,l=18+n()*40,h=1.6+n()*1.2;t.fillStyle="rgba(200,215,235,"+(.06+n()*.06)+")",s((u,d)=>{t.beginPath(),t.ellipse(o+u,c+d,l,h,0,0,7),t.fill()})}let r=new fi(i);return r.wrapS=r.wrapT=ks,r.colorSpace=Xe,r.anisotropy=4,r})(),iy=new Jn({vertexColors:!0,side:De}),sy=new Jn({vertexColors:!0,map:ny}),ry=ee(2053446),ay=ee(15923199),Of=ee(4928292),oy=ee(5988729),Bf=ee(16054268,{side:De}),_f=ee(15230524,{side:De}),ob=ee(15318378,{emissive:5913096}),lb=ee(12154671,{emissive:2758404}),zf=ee(10477808,{emissive:866890}),cb=ee(9204312),hb=ee(14866107),ub=ee(2759442),db=ee(16767370,{emissive:16756800}),fb=ee(7031346),Je=new Ge(1,1,1),pb=new wn(0,1,1,4).rotateY(Math.PI/4),qh={value:5.6};for(let i of[ry,ay,Of,zf])i.onBeforeCompile=t=>{t.uniforms.nearCut=qh,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float nearCut;
void main() {
 if(vViewPosition.z<nearCut) discard;`)};var xf=new mi(1,1).rotateX(-Math.PI/2),mb=new ji(1.5,2.4,7),gb=new ji(.75,1.1,7),yf=new wn(.25,.3,1.2,6),_b=new Jr(1,0),ly=new ji(1,5,5),cy=new wn(.8,.8,.45,3),xb=new wn(.85,.85,.18,3),tr=new Re,kf=[],hy=[],vf=0;function uy(i){let t=new Ye;t.colorSpace=Xe,t.anisotropy=4,vf++;let e=new Image;return e.onload=()=>{if(t.image=e,t.needsUpdate=!0,--vf===0)for(let n of kf)n.visible=!0},e.src=i,t}var Ui=Math.PI*2,ni=i=>{let t=Math.sin(i*12.9898+4.1)*43758.5453;return t-Math.floor(t)},qt=i=>new Rt(i);function Yh(i){let t=[],e=[];i((r,a,o,c)=>{t.push(r[0],r[1],r[2],a[0],a[1],a[2],o[0],o[1],o[2]);for(let l=0;l<3;l++)e.push(c.r,c.g,c.b)});let s=new xe;return s.setAttribute("position",new Xt(t,3)),s.setAttribute("color",new Xt(e,3)),s.computeVertexNormals(),s}function wa(i,t,e,n,s,r,a,o,c,l,h){l=l||1;for(let u=0;u<r;u++){let d=u/r*Ui,f=(u+1)/r*Ui,g=Math.cos(d),M=Math.sin(d),p=Math.cos(f),m=Math.sin(f),v=[n*g*l,t,n*M*l],E=[n*p*l,t,n*m*l],y=[s*g*l,t+e,s*M*l],A=[s*p*l,t+e,s*m*l],w=a.clone().multiplyScalar(1+(ni(c+u*3.7)-.5)*o*2);i(v,y,A,w),i(v,A,E,w),h&&i([0,t,0],E,v,a.clone().multiplyScalar(.5))}}function dy(i){let t=[1,1.22,.84][i];return Yh(e=>{let n=qt(2318925),s=qt(16054527),r=qt(12047349);wa(e,0,1.15,.3,.24,6,qt(6964006),.12,1,1),[[.95,1.75,1.55,.52],[2.2,1.5,1.2,.4],[3.35,1.3,.85,.28]].forEach(([o,c,l,h],u)=>{if(wa(e,o,c,l,h,8,n.clone().multiplyScalar(1-.05*u),.14,10+u*20,t,!0),i===0){let f=M=>.42+.1*Math.sin(M*1.7+u*2.3),g=M=>(l+(h-l)*M)*1.035*t;for(let M=0;M<16;M++){let p=M/16*Ui,m=(M+1)/16*Ui,v=f(M),E=f(M+1),y=g(v),A=g(E),w=h*1.035*t,_=(M<16/2?s:r).clone().multiplyScalar(.96+ni(M+u*9)*.08),x=[y*Math.cos(p),o+c*v,y*Math.sin(p)],P=[A*Math.cos(m),o+c*E,A*Math.sin(m)],R=[w*Math.cos(p),o+c,w*Math.sin(p)],D=[w*Math.cos(m),o+c,w*Math.sin(m)];e(x,R,D,_),e(x,D,P,_)}}});let a=6;for(let o=0;o<a;o++){let c=o/a*Ui,l=(o+1)/a*Ui,h=.5*t;e([h*Math.cos(c),4.4,h*Math.sin(c)],[0,5.6,0],[h*Math.cos(l),4.4,h*Math.sin(l)],(o<3?s:r).clone().multiplyScalar(.97+ni(o)*.05))}})}function Ih(i,t,e,n,s){let r=new Qr(1,1).toNonIndexed(),a=r.attributes.position,o=(f,g,M)=>ni(Math.round(f*40)*1.7+Math.round(g*40)*3.1+Math.round(M*40)*5.3+s);for(let f=0;f<a.count;f++){let g=a.getX(f),M=a.getY(f),p=a.getZ(f),m=1+(o(g,M,p)-.5)*.5;a.setXYZ(f,g*m*i,Math.max(M*m*t,-.55*t),p*m*e)}r.computeVertexNormals();let c=r.attributes.normal,l=new Float32Array(a.count*3),h=new Rt,u=qt(2501942),d=qt(9413813);for(let f=0;f<a.count;f+=3){let g=c.getY(f),M=c.getX(f),p=ni(f*1.3+s);h.copy(u).lerp(d,Math.min(1,Math.max(0,g*.55+.45))).multiplyScalar(.9+p*.2),n&&g>.5&&h.set(M>0?12047349:16054527);for(let m=0;m<3;m++)l[(f+m)*3]=h.r,l[(f+m)*3+1]=h.g,l[(f+m)*3+2]=h.b}return r.setAttribute("color",new Le(l,3)),r}var Aa=new Jn({vertexColors:!0,flatShading:!0,side:De});Aa.onBeforeCompile=i=>{i.uniforms.nearCut=qh,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float nearCut;
void main() {
 if(vViewPosition.z<nearCut) discard;`)};function er(i,t,e,n,s,r){let a=[],o=t.length;for(let l=0;l<o;l++){let h=t[Math.max(0,l-1)].c,u=t[Math.min(o-1,l+1)].c,d=u[0]-h[0],f=u[1]-h[1],g=u[2]-h[2],M=Math.hypot(d,f,g)||1;d/=M,f/=M,g/=M;let p=f,m=-d;m<0&&(p=-p,m=-m);let v=Math.hypot(p,m)||1;p/=v,m/=v;let E=[];for(let y=0;y<e;y++){let A=y/e*Ui,w=Math.cos(A)*t[l].a,_=Math.sin(A)*t[l].b;E.push([t[l].c[0]+w*p,t[l].c[1]+w*m,t[l].c[2]+_])}a.push({R:E,uy:m})}for(let l=0;l<o-1;l++)for(let h=0;h<e;h++){let u=(h+1)%e,d=Math.cos((h+.5)/e*Ui)*a[l].uy,f=n(l/(o-1),d,l*31+h);i(a[l].R[h],a[l+1].R[h],a[l+1].R[u],f),i(a[l].R[h],a[l+1].R[u],a[l].R[u],f)}let c=(l,h)=>{if(!h)return;let u=a[l].R;for(let d=0;d<e;d++)i(t[l].c,u[d],u[(d+1)%e],h)};c(0,s),c(o-1,r)}function fy(){return Yh(i=>{let t=(u,d)=>qt(u).multiplyScalar(.93+ni(d*3.1+7)*.14);er(i,[{c:[-.82,1.12,0],a:.2,b:.15},{c:[-.55,1.12,0],a:.31,b:.24},{c:[-.1,1.06,0],a:.34,b:.27},{c:[.3,1.1,0],a:.37,b:.26},{c:[.62,1.16,0],a:.3,b:.2}],8,(u,d,f)=>d<-.45?t(13811872,f):d>.55?t(7231551,f):t(9270872,f),t(7231551,1),t(9270872,2)),i([-.8,1.2,.1],[-.85,1,0],[-.8,1.2,-.1],t(13811872,5)),er(i,[{c:[.5,1.2,0],a:.25,b:.2},{c:[.76,1.45,0],a:.17,b:.14},{c:[.93,1.66,0],a:.13,b:.11}],8,(u,d,f)=>t(d<-.3?10784107:9797727,f)),er(i,[{c:[.93,1.68,0],a:.13,b:.105},{c:[1.1,1.66,0],a:.105,b:.088},{c:[1.27,1.55,0],a:.07,b:.056},{c:[1.34,1.5,0],a:.05,b:.042}],8,(u,d,f)=>u>.8?t(3815998,f):d<-.2||u>.55?t(12099708,f):t(9270872,f),null,t(3026483,3)),i([1.2,1.5,0],[1.24,1.36,0],[1.14,1.5,0],t(4864556,8)),i([1.2,1.5,.02],[1.24,1.36,0],[1.2,1.5,-.02],t(4864556,9));for(let u of[-1,1]){i([1.05,1.71,u*.08],[.92,1.71,u*.08],[.97,1.86,u*.25],t(8020810,10)),i([1.05,1.71,u*.08],[.97,1.64,u*.1],[.97,1.86,u*.25],t(12098680,11)),i([.92,1.71,u*.08],[.97,1.64,u*.1],[.97,1.86,u*.25],t(5915957,12)),i([1.12,1.72,u*.092],[1.17,1.72,u*.09],[1.15,1.68,u*.088],qt(2759700));let d=[],f=.62,g=.98,M=1.74;for(let p=0;p<=13;p++){let m=p/13,v=m*1.8,E=.075*(1-m)+.01*m,y=p%2?.84:1;d.push({c:[g+f*(Math.cos(v)-1),M+f*Math.sin(v),u*(.07+.13*m*m)],a:E*1.15*y,b:E*.85*y})}er(i,d,6,(p,m,v)=>t(Math.floor(p*13)%2?15655881:14471090,v),t(9270872,13),qt(15655881))}let h=[[.5,.15,[[.5,1.1],[.5,.58],[.52,.2],[.53,.05]],[.12,.08,.055,.052]],[-.62,.16,[[-.6,1.06],[-.72,.64],[-.62,.34],[-.58,.05]],[.17,.09,.055,.054]]];for(let[,u,d,f]of h)for(let g of[-1,1]){let M=d.map(([p,m],v)=>({c:[p,m,g*u],a:f[v],b:f[v]*.92}));er(i,M,6,(p,m,v)=>p>.85?t(2829363,v):p>.35?t(5915184,v):t(9270872,v),null,qt(2829363))}er(i,[{c:[-.8,1.2,0],a:.06,b:.045},{c:[-.9,1.08,0],a:.04,b:.035}],5,(u,d,f)=>t(3812384,f),null,t(3812384,2))})}var py=fy(),my=[0,1,2].map(dy),gy=[Ih(1.4,.85,1.1,!1,1),Ih(.95,1.5,.9,!1,2),Ih(1.3,1,1.15,!0,3)],_y=1.041,Zh=new Xs({map:uy(mf),alphaTest:.5});Zh.visible=!1;kf.push(Zh);function Sa(i,t,e,n){if(!e.length)return null;let s=new Vr(i,t,e.length);return e.forEach((r,a)=>{tr.position.set(0,0,0),tr.rotation.set(0,0,0),tr.scale.set(1,1,1),n(r,tr),tr.updateMatrix(),s.setMatrixAt(a,tr.matrix)}),s.computeBoundingSphere(),s}function xy(i){let t=[],n=(o,c)=>{let l=i.x+c*i.w/2,h=i.z-o*i.len;return[l,dn(l,h)+i.h*o*o+.06,h]},s=(o,c,l,h)=>t.push(...o,...c,...l,...o,...l,...h),r=o=>[o[0],dn(o[0],o[2])-.3,o[2]];for(let o=0;o<8;o++){let c=o/8,l=(o+1)/8;s(n(c,-1),n(c,1),n(l,1),n(l,-1));for(let h of[-1,1])s(n(c,h),n(l,h),r(n(l,h)),r(n(c,h)))}s(n(1,-1),n(1,1),r(n(1,1)),r(n(1,-1)));let a=new xe;return a.setAttribute("position",new Xt(t,3)),a.computeVertexNormals(),a}function yy(i){let r=.18478260869565222,a=g=>3.5-r*(g+2.3),o=[2501425,2962233,3357249,2764854],c=[14195288,13339465,14722406],l=11053478,h=15397883,u=12440298,d=13931605,f=2304560;return Yh(g=>{let M=(x,P,R,D,L)=>{g(x,P,R,L),g(x,R,D,L)},p=(x,P,R)=>qt(x).multiplyScalar((R||1)*(.93+ni(P*3.3+2)*.14));{let P=2.3499999999999996,R=-i,D=.3,L=qt(l);M([-2.65,D,-P],[-2.65,D,P],[2.65,D,P],[2.65,D,-P],L.clone().multiplyScalar(1.08)),M([-2.65,R,P],[2.65,R,P],[2.65,D,P],[-2.65,D,P],L),M([2.65,R,P],[2.65,R,-P],[2.65,D,-P],[2.65,D,P],L.clone().multiplyScalar(.9)),M([2.65,R,-P],[-2.65,R,-P],[-2.65,D,-P],[2.65,D,-P],L.clone().multiplyScalar(.85)),M([-2.65,R,-P],[-2.65,R,P],[-2.65,D,P],[-2.65,D,-P],L.clone().multiplyScalar(.88))}let m=.3,v=Math.round(2*2.6/.26);for(let x=0;x<v;x++){let P=-2.6+x*2*2.6/v,R=P+2*2.6/v,D=(P+R)/2,L=D>.12&&D<2.4,N=L?p(c[x%3],x,1):p(o[x%4],x);M([P,m,2.3],[R,m,2.3],[R,2.65,2.3],[P,2.65,2.3],N)}for(let x=0;x<v;x++){let P=-2.6+x*2*2.6/v,R=P+2*2.6/v;M([R,m,-2.3],[P,m,-2.3],[P,3.5,-2.3],[R,3.5,-2.3],p(o[(x+1)%4],x+40))}let E=Math.round(2*2.3/.26);for(let x of[-1,1])for(let P=0;P<E;P++){let R=-2.3+P*2*2.3/E,D=R+2*2.3/E,L=(R+D)/2,N=x*2.6,C=x<0&&L>-1.6&&L<-.95,k=C?p(c[P%3],P+80):p(o[(P+2)%4],P+60),G=[N,m,R],z=[N,m,D],J=[N,a(D),D],X=[N,a(R),R];x>0?M(G,z,J,X,k):M(z,G,X,J,k)}let y=2.6+.42,A=2.3+.4,w=(x,P)=>a(x)+P,_=(x,P,R,D,L)=>{let N=y-R,C=A-R;M([-N,w(-C,P),-C],[-N,w(C,P),C],[N,w(C,P),C],[N,w(-C,P),-C],L),M([-N,w(C,x),C],[N,w(C,x),C],[N,w(C,P),C],[-N,w(C,P),C],D.clone().multiplyScalar(1.05)),M([N,w(-C,x),-C],[-N,w(-C,x),-C],[-N,w(-C,P),-C],[N,w(-C,P),-C],D.clone().multiplyScalar(.9)),M([N,w(C,x),C],[N,w(-C,x),-C],[N,w(-C,P),-C],[N,w(C,P),C],D.clone().multiplyScalar(.95)),M([-N,w(-C,x),-C],[-N,w(C,x),C],[-N,w(C,P),C],[-N,w(-C,P),-C],D.clone().multiplyScalar(.85)),M([-N,w(C,x),C],[-N,w(-C,x),-C],[N,w(-C,x),-C],[N,w(C,x),C],D.clone().multiplyScalar(.8))};_(0,.12,0,qt(d),qt(d).multiplyScalar(.8)),_(.12,.26,.03,qt(f),qt(f).multiplyScalar(1.1));{let R=[];for(let L=0;L<=4;L++){R.push([]);for(let N=0;N<=8;N++){let C=N/8,k=L/4,G=N===0||L===0||N===8||L===4,z=-y+.05+(2*y-.1)*C,J=-A+.05+(2*A-.1)*k,X=G?.34+(ni(N*7+L*13)-.5)*.1:.5+(ni(N*5+L*11+3)-.5)*.1;R[L].push([z,w(J,X),J])}}let D=(L,N,C)=>{let k=N[0]-L[0],G=N[1]-L[1],z=N[2]-L[2],J=C[0]-L[0],X=C[1]-L[1],j=C[2]-L[2],et=G*j-z*X,Mt=z*J-k*j,Ut=k*X-G*J,$=Math.hypot(et,Mt,Ut)||1,ft=Math.abs(Mt)/$;g(L,N,C,qt(ft>.93?h:u).multiplyScalar(.97+ni(L[0]*9+L[2]*5)*.05))};for(let L=0;L<4;L++)for(let N=0;N<8;N++){let C=R[L][N],k=R[L][N+1],G=R[L+1][N+1],z=R[L+1][N];D(C,z,G),D(C,G,k)}for(let L=0;L<8;L++){let N=R[0][L],C=R[0][L+1],k=[C[0],C[1]-.14,C[2]],G=[N[0],N[1]-.14,N[2]];g(N,C,k,qt(u)),g(N,k,G,qt(u));let z=R[4][L],J=R[4][L+1],X=[J[0],J[1]-.14,J[2]],j=[z[0],z[1]-.14,z[2]];g(z,X,J,qt(u)),g(z,j,X,qt(u))}for(let L=0;L<4;L++){let N=R[L][0],C=R[L+1][0],k=[C[0],C[1]-.14,C[2]],G=[N[0],N[1]-.14,N[2]];g(N,k,C,qt(u)),g(N,G,k,qt(u));let z=R[L][8],J=R[L+1][8],X=[J[0],J[1]-.14,J[2]],j=[z[0],z[1]-.14,z[2]];g(z,J,X,qt(u)),g(z,X,j,qt(u))}}{let R=w(1.5,.5)-.05;wa(g,R,.2,.22,.19,8,qt(1382428),.08,5,1,!1),wa(g,R+.2,.95,.12,.12,8,qt(1843238),.1,6,1,!1),wa(g,R+1.15,.1,.2,.2,8,qt(1382428),.08,7,1,!1)}{let x=(P,R,D,L,N,C,k,G)=>{M([P,C,D],[P,C,L],[R,C,L],[R,C,D],k),M([P,N,L],[R,N,L],[R,C,L],[P,C,L],G.clone().multiplyScalar(1.05)),M([R,N,L],[R,N,D],[R,C,D],[R,C,L],G),M([R,N,D],[P,N,D],[P,C,D],[R,C,D],G.clone().multiplyScalar(.85)),M([P,N,D],[P,N,L],[P,C,L],[P,C,D],G.clone().multiplyScalar(.9)),M([P,N,D],[R,N,D],[R,N,L],[P,N,L],G.clone().multiplyScalar(.7))};x(.1,3.3,2.3,3.75,-.02,.3,qt(12167566),qt(2896440)),x(-.45,.45,3.75,4.35,-.02,.16,qt(12167566),qt(7039849)),x(.1,3.3,2.3,3.8,2.28,2.5,qt(f).multiplyScalar(1.1),qt(f)),x(.05,3.35,2.3,3.85,2.5,2.66,qt(h),qt(u));for(let P of[.3,2.9])x(P-.09,P+.09,3.5,3.7,.3,2.28,qt(c[0]),qt(c[1]));for(let P=0;P<3;P++)for(let R=0;R<4;R++)x(1.55+R*.24+P%2*.1,1.55+R*.24+.2+P%2*.1,2.45,3.05,.3+P*.22,.3+P*.22+.2,p(c[(P+R)%3],P*9+R,.95),p(12155452,P*9+R+30))}})}function Hf(i,t){let e=dn(i.x,i.z+2.2),n=Math.min(...[[-2.8,-2.5],[2.8,-2.5],[-2.8,2.5],[2.8,2.5],[0,-2.5]].map(([u,d])=>dn(i.x+u,i.z+d)))-1,s=new ce(yy(Math.max(1.5,e-n)),Aa);s.position.set(i.x,e,i.z),t.add(s);let r=(u,d,f,g,M,p,m,v)=>{let E=new ce(u,d);E.position.set(i.x+f,e+g,i.z+M),E.scale.set(p,m,v),t.add(E)},a=ee(1316892),o=ee(2764854),c=ee(15787983),l=ee(1382428),h=ee(16765578,{emissive:16754760});r(Je,a,-.9,1.06,2.31,2,1.74,.08),r(Je,h,-1.4,1.06,2.35,.9,1.58,.06),r(Je,h,-.4,1.06,2.35,.9,1.58,.06),r(Je,a,-.95,1.06,2.37,.07,1.58,.05),r(Je,a,-.95,1.06,2.37,1.9,.05,.05),r(Je,o,.8,.95,2.33,.8,1.3,.08),r(Je,l,1.1,.9,2.39,.05,.05,.05),r(Je,c,1.85,1.7,2.34,.7,.22,.05),r(Je,a,-1.4,2.3,-2.33,.95,.5,.08),r(Je,h,-1.4,2.3,-2.37,.82,.38,.05),r(Je,a,-2.63,1.2,-1.28,.08,.95,.52),r(Je,h,-2.67,1.2,-1.28,.05,.85,.4);for(let u of[-.3,.8,1.9,3.2])r(Je,l,u,.85,3.7,.05,1.1,.05);r(Je,l,1.45,1.38,3.7,3.55,.05,.05),r(Je,l,3.2,1.38,3,.05,.05,1.5),r(Je,l,3.2,.85,3,.05,1.1,.05),r(Je,l,3.2,.85,2.4,.05,1.1,.05)}function Gf(i,t){let e=new ce(py,Aa);e.position.set(i.x,dn(i.x,i.z),i.z),e.rotation.y=i.ry,e.scale.setScalar(i.s),t.add(e)}function Vf(i,t,e){let n=new mi(se,se,e,e);n.rotateX(-Math.PI/2),n.translate(i*se+se/2,0,t*se+se/2);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Rt;for(let v=0;v<s.count;v++){let E=s.getX(v),y=s.getZ(v);s.setY(v,dn(E,y)),a.setHex(Ot.snow).lerp(new Rt(Ot.shade),Math.max(0,ti(E/9+5,y/9)-.45)*1.5),r.set([a.r,a.g,a.b],v*3)}n.computeVertexNormals();let o=n.attributes.normal,c=new Rt(Ot.wall);{let v=Bi.position.clone().normalize(),E=new Rt(Ot.shade);for(let y=0;y<s.count;y++){let A=o.getX(y)*v.x+o.getY(y)*v.y+o.getZ(y)*v.z,w=Math.max(0,Math.min(.5,(.45-A)*.9));w>0&&(a.setRGB(r[y*3],r[y*3+1],r[y*3+2]).lerp(E,w),r.set([a.r,a.g,a.b],y*3))}}for(let v=0;v<s.count;v++)if(o.getY(v)<.6){let E=s.getY(v),y=.8+ti(s.getZ(v)/5+E/2.5,E/1.7)*.55;r.set([c.r*y,c.g*y*.97,c.b*y*.95],v*3)}if(Ot.bare)for(let v=0;v<s.count;v++){let E=s.getX(v),y=s.getZ(v);if(ti(E/4.5,y/17)>.66&&ti(E/23+9,y/23)>.45){let w=.8+ti(E,y)*.5;r.set([c.r*w,c.g*w,c.b*w],v*3)}}n.setAttribute("color",new Le(r,3));let l=n.attributes.uv;for(let v=0;v<s.count;v++)l.setXY(v,s.getX(v)/7,s.getZ(v)/7);let h=e+1,u=[[],[],[],[]];for(let v=0;v<=e;v++)u[0].push(v),u[1].push(e*h+v),u[2].push(v*h),u[3].push(v*h+e);let d=[],f=[],g=5,M=(v,E)=>{d.push(s.getX(v),s.getY(v)-E,s.getZ(v)),f.push(r[v*3],r[v*3+1],r[v*3+2])};for(let v of u)for(let E=0;E<e;E++){let y=v[E],A=v[E+1];M(y,0),M(A,0),M(A,g),M(y,0),M(A,g),M(y,g)}let p=new xe;p.setAttribute("position",new Xt(d,3)),p.setAttribute("color",new Xt(f,3)),p.computeVertexNormals();let m=new Se;return m.add(new ce(n,sy),new ce(p,iy)),{grp:m,geos:[n,p]}}var Wf=0,Uh=0,Xf=(i,t)=>Math.abs(i-Wf)<=1&&t-Uh>=-2&&t-Uh<=1;function vy(i,t,e){i.T.grp.removeFromParent(),i.T.geos.forEach(n=>n.dispose()),i.T=Vf(t,e,48),i.g.add(i.T.grp),i.fine=!0}var qf=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new fi(i)})(),Mf=new Bn({map:qf,color:2504043,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});function My(i,t){let e=ey(i,t),n=new Se,s=[],r=Xf(i,t),a=Vf(i,t,r?48:24);n.add(a.grp);let o=u=>u&&n.add(u),c=(u,d)=>dn(u.x,u.z)+d;if(Ot.ice)for(let[u,d,f,g]of[[0,0,1,.06],[.55,.3,.62,-.2],[-.45,.4,.45,.28]])o(Sa(ly,zf,e.trees,(M,p)=>{p.position.set(M.x+u*M.s,c(M,2.3*f*M.s),M.z+d*M.s),p.scale.set(M.s,M.s*f,M.s),p.rotation.set(g*.5,M.x,g)}));else for(let u=0;u<3;u++)o(Sa(my[u],Aa,e.trees.filter(d=>d.v===u),(d,f)=>{f.position.set(d.x,c(d,-.1*d.s),d.z),f.scale.setScalar(d.s),f.rotation.y=d.x*13}));let l=(u,d)=>(f,g)=>{let M=Math.min(9*f.s,u*f.s*Ke.lf);g.position.set(f.x+Ke.dx*M*.5,dn(f.x+Ke.dx*M*.5,f.z+Ke.dz*M*.5)+.14,f.z+Ke.dz*M*.5),g.scale.set(M+d*f.s,1,d*f.s),g.rotation.y=Ke.a};o(Sa(xf,Mf,e.trees,l(Ot.ice?2.4:5,Ot.ice?2:2.4))),o(Sa(xf,Mf,e.rocks,l(1,1.8)));for(let u=0;u<3;u++)o(Sa(gy[u],Aa,e.rocks.filter(d=>d.v===u),(d,f)=>{f.position.set(d.x,c(d,.35*d.s),d.z),f.scale.setScalar(d.s*.95),f.rotation.y=d.x}));e.hut&&Hf(e.hut,n);for(let u of e.ibex)Gf(u,n);if(e.kick){let u=e.kick,d=xy(u);s.push(d),n.add(new ce(d,Bf));for(let f of[-1,1]){let g=u.x+f*(u.w/2+.2),M=u.z-u.len,p=dn(g,M),m=new ce(yf,Of);m.scale.set(.4,(u.h+1.4)/1.2,.4),m.position.set(g,p+(u.h+1.4)/2,M),n.add(m);let v=new ce(cy,_f);v.scale.set(.6,.3,.6),v.rotation.x=Math.PI/2,v.position.set(g,p+u.h+1.5,M),n.add(v)}}for(let u=Math.max(0,Math.floor((-(t+1)*se-_s-10)/gs));u<=Math.floor((-t*se-_s+10)/gs);u++)if(!(u<0||!Hi(u).cliff))for(let d=i*se+4;d<i*se+se;d+=12){let f=-(fr(d,u)-1);if(f<t*se||f>=(t+1)*se)continue;let g=dn(d,f),M=new ce(yf,_f);M.scale.set(.35,1.6,.35),M.position.set(d,g+.9,f),n.add(M)}let h=null;if(e.cake&&!ec.has(e.cake.key)){h=new Se;let u=new zr(Zh);u.scale.set(2.3,2.3/_y,1),h.add(u),h.position.set(e.cake.x,Sy(e,e.cake.x,e.cake.z)+e.cake.h,e.cake.z),n.add(h)}return Ce.add(n),{o:e,g:n,own:s,cake:h,T:a,fine:r}}var Sy=(i,t,e)=>dn(t,e)+(i.kick?Ff(i.kick,t,e):0);function Jh(i){let t=xn.get(i);Ce.remove(t.g),t.own.forEach(e=>e.dispose()),t.T.geos.forEach(e=>e.dispose()),t.g.children.forEach(e=>e.isInstancedMesh&&e.dispose()),xn.delete(i)}function jl(i,t,e){let n=Math.floor(i/se),s=Math.floor(t/se),r=[];Wf=n,Uh=s;for(let c=1;c>=-5;c--)for(let l=-3;l<=3;l++)r.push([n+l,s+c]);r.sort((c,l)=>Math.hypot(c[0]-n,c[1]-s)-Math.hypot(l[0]-n,l[1]-s));let a=new Set(r.map(c=>c.join()));for(let c of xn.keys())a.has(c)||Jh(c);let o=e?99:2;for(let[c,l]of r){let h=c+","+l;if(!xn.has(h)&&(xn.set(h,My(c,l)),!--o))break}for(let[c,l]of r){let h=xn.get(c+","+l);if(h&&!h.fine&&Xf(c,l)){if(o<=0)break;vy(h,c,l),o--}}}var Gl=Math.PI*2,$e=new Se,jn=new Se,yi=new Se,xt={},Di=new mn(new F(0,1,0),1e6);{let i=ee(15644044),t=ee(16183524),e=ee(13837343),n=ee(4861724),s=ee(1381658),r=ee(16119023),a=ee(1841693),o=new Bn({color:10476786}),c=new ea({color:329224,shininess:120,specular:10075135}),l=ee(14169151),h=ee(12107976);l.clippingPlanes=[Di],h.clippingPlanes=[Di];let u=(E,y,A,w,_,x=jn)=>{let P=new ce(E,y);return P.position.set(A,w,_),x.add(P),P},d=(E,y,A,w,_,x=jn)=>u(new Zn(y,12,10),E,A,w,_,x),f=(E,y,A)=>u(new wn(A,y,1,8),E,0,0,0),g=(E,y)=>d(E,y,0,0,0);xt.board=u(new Qi(.28,1.6,3,8),l,0,.08,0,yi),xt.board.rotation.x=Math.PI/2,xt.board.scale.set(1,1,.22);{let E=u(new Qi(.292,1.6,3,8),h,0,.075,0,yi);E.rotation.x=Math.PI/2,E.scale.set(1,1,.17),xt.edge=E}xt.deck=new Se,yi.add(xt.deck),xt.deck.add(xt.board),xt.board.position.set(0,0,0),xt.deck.add(xt.edge),xt.edge.position.set(0,-.004,0);for(let E of[-1,1])u(new Ge(.3,.07,.2),s,0,.1,E*.46,xt.deck);xt.skis=[-1,1].map(E=>{let y=new Se;jn.add(y),u(new Ge(2,.05,.15),l,0,0,0,y);for(let A of[-1,1])u(new Ge(2.04,.034,.014),h,0,-.004,A*.075,y);u(new Ge(.34,.07,.12),s,0,.06,0,y);for(let A of[-1,1])u(new Ge(.3,.05,.15),l,A*1.1,.07,0,y).rotation.z=A*.5;return y}),xt.legs=[-1,1].map(E=>({s:E,boot:u(new Ge(.4,.18,.22),s,0,0,0),shin:f(n,.085,.09),thigh:f(n,.095,.11),knee:g(n,.095)})),xt.torso=f(t,.15,.18),xt.vest=new Se,jn.add(xt.vest);{let y=(x,P,R)=>{let D=document.createElement("canvas");D.width=x,D.height=P,R(D.getContext("2d"));let L=new fi(D);return L.colorSpace=Xe,L.anisotropy=4,new Jn({map:L,side:De})},A=y(1024,512,x=>{let P=(N,C,k,G)=>{x.fillStyle=G,x.beginPath(),x.arc(N,C,k,0,7),x.fill()},R=(N,C,k,G,z,J)=>{x.strokeStyle=z,x.lineWidth=J,x.lineCap="round",x.beginPath(),x.moveTo(N,C),x.lineTo(k,G),x.stroke()},D=(N,C,k,G)=>{for(let z=0;z<G;z++){let J=z/G*6.2832;R(N,C,N+Math.cos(J)*k,C+Math.sin(J)*k,"#fffaf0",k*.42)}P(N,C,k*.3,"#f2b52a")},L=(N,C,k)=>{x.save(),x.translate(N,C),x.rotate(k),x.fillStyle="#f2b52a",x.beginPath(),x.ellipse(0,0,22,8,0,0,7),x.fill(),x.restore()};x.fillStyle="#d3241f",x.fillRect(0,0,1024,512);for(let N of[0,1]){x.save(),N&&(x.translate(1024,0),x.scale(-1,1)),x.fillStyle="#bd1d1a",x.beginPath(),x.moveTo(0,0),x.lineTo(190,30),x.lineTo(0,215),x.fill(),x.strokeStyle="#9a1614",x.lineWidth=5,x.beginPath(),x.moveTo(190,30),x.lineTo(0,215),x.stroke(),R(104,140,104,340,"#f2b52a",6),L(84,205,-.7),L(124,205,.7),L(84,262,-.7),L(124,262,.7),L(84,318,-.7),L(124,318,.7),D(104,108,32,8);for(let C=0;C<4;C++){let k=240+C*62;P(36,k,17,"#c8901a"),P(36,k,14,"#f2b52a"),P(31,k-5,5,"#ffe08a")}R(96,445,194,440,"#9a1614",7),x.restore()}x.strokeStyle="#a31816",x.lineWidth=5,x.lineCap="round",x.beginPath(),x.moveTo(400,30),x.quadraticCurveTo(352,200,418,360),x.stroke(),x.beginPath(),x.moveTo(624,30),x.quadraticCurveTo(672,200,606,360),x.stroke(),x.fillStyle="#c91f1b",x.fillRect(440,378,144,58),x.strokeRect(440,378,144,58),P(468,407,11,"#f2b52a"),P(556,407,11,"#f2b52a")});u(new wn(.212,.192,1,32,1,!0,Math.PI/2+1.05/2,Gl-1.05),A,0,0,0,xt.vest);let w=y(256,96,x=>{x.fillStyle="#f6f0e4",x.fillRect(0,0,256,96),x.fillStyle="#e4dccb",x.fillRect(124,0,8,96)});u(new wn(.199,.195,.2,12,1,!0,Math.PI/2-1.05/2-.05,1.05+.1),w,0,.04,0,xt.vest);let _=u(new Zn(.05,12,8),ee(15123036),.205,.42,0,xt.vest);_.visible=!1}xt.yoke=new Se,jn.add(xt.yoke);{let x=ee(13837343,{side:De}),P=new Jn({color:10689048}),R=ee(15775021);u(new Zn(1,28,8,Math.PI+1.05/2,Gl-1.05,.4,Math.PI/2-.4+.07),x,0,0,0,xt.yoke).scale.set(.213,.27,.232);let L=(z,J)=>new F(-.213*Math.cos(z)*Math.sin(J),.27*Math.cos(J),.232*Math.sin(z)*Math.sin(J)).multiplyScalar(1.012),N=Math.PI+1.05/2,C=Math.PI+Gl-1.05/2,k=[];for(let z=0;z<=8;z++)k.push(L(N,Math.PI/2-(Math.PI/2-.4)*z/8));for(let z=1;z<24;z++)k.push(L(N+(C-N)*z/24,.4));for(let z=0;z<=8;z++)k.push(L(C,.4+(Math.PI/2-.4)*z/8));let G=new ts(k);u(new ta(G,80,.014,6),P,0,0,0,xt.yoke)}xt.hips=g(n,.16),xt.chest=g(t,.175),xt.neck=f(i,.065,.06),xt.arms=[-1,1].map(E=>({s:E,up:f(t,.065,.075),fore:f(i,.048,.058),sh:g(t,.08),el:g(i,.06),hand:g(i,.075)}));let M=xt.head=new Se;jn.add(M);let p=(E,y,A,w,_)=>u(E,y,A-.11,w-1.9,_,M),m=(E,y,A,w,_)=>p(new Zn(y,12,10),E,A,w,_);m(i,.19,.13,2.08,0),p(new Qi(.04,.08,3,8),i,.33,2.055,0).rotation.z=.85,m(r,.085,.24,1.95,0).scale.set(1,.8,1.4);for(let E of[-1,1])m(r,.055,.315,1.99,E*.085).scale.set(1,.62,2.1),m(r,.03,.3,2.012,E*.15).scale.set(1,.7,1.4),p(new Ge(.03,.085,.125),c,.315,2.12,E*.092),p(new Ge(.008,.02,.06),o,.332,2.145,E*.092),p(new Ge(.3,.025,.025),a,.17,2.13,E*.18),m(i,.045,.11,2.08,E*.19);p(new Ge(.03,.025,.08),a,.325,2.14,0),m(r,.17,.04,2.08,0).scale.set(1,.9,1.08),p(new Zn(.205,14,8,0,Gl,0,Math.PI/2.2),a,.11,2.15,0).rotation.z=.12;{let E=p(new jr(.203,.034,8,24),a,.11,2.165,0);E.rotation.order="ZXY",E.rotation.set(Math.PI/2,0,.12)}let v=xt.upper=new Se;jn.add(v);for(let E of[xt.torso,xt.vest,xt.yoke,xt.chest,xt.neck,M,...xt.arms.flatMap(y=>[y.up,y.fore,y.sh,y.el,y.hand])])v.add(E);xt.beard=Array.from({length:44},(E,y)=>d(r,.11*(1-y/44*.75),0,0,0,M))}var de=(i,t,e)=>new F(i,t,e),Yf=de(0,1,0);function os(i,t,e){let n=e.clone().sub(t),s=n.length();i.position.copy(t).addScaledVector(n,.5),i.scale.set(1,s,1),i.quaternion.setFromUnitVectors(Yf,n.divideScalar(s||1))}var Sf=new ts(Array.from({length:6},()=>de(0,0,0))),ln=0,cs="r",ba=0,by={u:{at:[0,.5,-.05],rx:.42,a:.55,hip:.92,z:-.22,h:[[0,.86,-.92],null]},d:{at:[0,.5,.05],rx:-.42,a:.55,hip:.92,z:.22,h:[null,[0,.86,.92]]},l:{at:[-.38,.68,0],rx:.12,a:-.12,hip:.98,z:-.08,h:[[-.66,.71,-.14],null]},r:{at:[0,.38,0],rx:0,a:1.28,hip:.9,z:0,h:[null,[.29,.43,.13]]}},Ey={u:{by:.36,rz:.42,ry:0,a:.95,hip:.9,h:[[.78,.76,-.2],[.78,.76,.2]]},d:{by:.42,rz:-.45,ry:0,a:.35,hip:.9,h:[null,[-.66,.7,.24]]},l:{by:.45,rz:.1,ry:.38,a:1,hip:.9,h:[[.38,.53,.07],null]},r:{by:.3,rz:0,ry:.06,a:1.18,hip:.86,h:[[-.26,.92,.1],null]}},Vl=(i,t,e)=>i+(t-i)*e;function Zf(i,t,e,n,s,r){t&&cs!==At.type&&(cs=At.type,ln*=.45),kh*=Math.exp(-i*5),ln+=(t-ln)*Math.min(1,i*14),Math.abs(t-ln)<.01&&(ln=t);let a=ln,o=(fe?Ey:by)[cs];xt.deck.visible=!fe;for(let y of xt.skis)y.visible=fe;let c=fe?0:o.z*a,l=de(-.04-.08*a,Vl(1.12-.22*e,o.hip,a)-.34*kh*(1-a),c*.4),h=Vl(.18+.25*e,o.a,a),u=l.clone().add(de(Math.sin(h)*.62,Math.cos(h)*.62,c)),d=[];if(fe){let y=Vl(.08,o.by,a);xt.skis.forEach((A,w)=>{let _=w?1:-1,x=cs==="r";A.position.set(0,y+(cs==="l"&&_>0?.08*a:0)+(x&&_>0?.34*a:0),_*(x&&_>0?.16:.21)),A.rotation.set(0,_*o.ry*a,x?(_>0?-.8:.14)*a:o.rz*a,"YZX"),d.push(de(0,.14,0).applyEuler(A.rotation).add(A.position))})}else{let y=xt.deck;y.position.set(o.at[0]*a,Vl(.08,o.at[1],a),o.at[2]*a),y.rotation.set(o.rx*a,0,0);for(let A of[-1,1])d.push(de(0,.14,A*.46).applyEuler(y.rotation).add(y.position))}xt.legs.forEach((y,A)=>{let w=d[A],_=de(.2+.14*e+(!fe&&cs==="l"?.06:.16)*a,(w.y+l.y)/2+.02,y.s*(fe?.2:.36)+(fe?0:c*.3)),x=l.clone().add(de(0,0,y.s*.12));y.boot.position.copy(w),y.boot.position.x+=.03,y.boot.rotation.set(fe?0:xt.deck.rotation.x,0,fe?xt.skis[A].rotation.z:0),os(y.shin,w,_),os(y.thigh,_,x),y.knee.position.copy(_)}),xt.hips.position.copy(l),ba+=((Math.cos(b.stance)<0?1:0)-ba)*Math.min(1,i*9);let f=fe?-.75*ba*(1-a):0,g=de(l.x,0,l.z),M=l.clone().sub(g),p=u.clone().sub(g);xt.upper.position.copy(g),xt.upper.rotation.y=f,xt.chest.position.copy(p),os(xt.torso,M,p);{let y=M.clone().lerp(p,.14),A=M.clone().lerp(p,.93);os(xt.vest,y,A),xt.vest.scale.z=1.094,xt.yoke.position.copy(A),xt.yoke.quaternion.copy(xt.vest.quaternion)}let m=p.clone().add(de(.05*a,.19,0));os(xt.neck,p,m),xt.head.position.copy(m),xt.head.rotation.y=fe?-2.6*ba*(1-a*.6)-f:Math.PI/2-Math.PI*ba,xt.arms.forEach((y,A)=>{let w=p.clone().add(de(-.01,-.05,y.s*.19)),_=o.h[A],x,P;if(fe){let X=n?.14:.08;P=w.clone().add(de(-.02,-.33,y.s*(X+.03))),x=P.clone().add(de(.25,-.2,y.s*.03))}else x=n?de(.14,u.y-.12,y.s*.82).sub(g):de(.22,u.y-.55,y.s*.6).sub(g);let R=(fe?de(-.15,u.y-.2,y.s*.62):de(-.2,u.y+.4,y.s*.75)).sub(g),D=x.clone().lerp(_?de(..._).sub(g):R,a),L=D.clone().sub(w),N=L.length(),C=Math.max(.35,N/2),k=w.clone().addScaledVector(L,.5),G=de(-.2,-.3,y.s),z=L.clone().normalize();G.addScaledVector(z,-G.dot(z)).normalize();let J=k.addScaledVector(G,Math.sqrt(Math.max(0,C*C-N*N/4)));P&&J.lerp(P,1-a),os(y.up,w,J),os(y.fore,J,D),y.sh.position.copy(w),y.el.position.copy(J),y.hand.position.copy(D)}),jn.rotation.y=fe?Math.PI/2:0;let v=(y,A)=>Math.sin(r*(9+s*.15)-y*1.3+A)*y*.022*Math.min(1.4,.4+s/20),E=Sf.points;[[.17,.04,0],[.13,-.09,.17],[-.08,-.07,.29],[-.4,0,.33],[-.72,.05,.33],[-1.02,.08,.32]].forEach((y,A)=>{let w=A>2?A-2:0;E[A].set(y[0],y[1]+v(w,0),y[2]+v(w,1.7)*.7)}),xt.beard.forEach((y,A)=>y.position.copy(Sf.getPoint(A/43)))}var Ty=[xt.torso,xt.vest,xt.yoke,xt.chest,xt.neck,xt.head,xt.hips];yi.add(jn);yi.scale.setScalar(1.3);yi.position.y=-.8;$e.add(yi);Ce.add($e);var Ea=new ce(new mi(1,1),new Bn({map:qf,color:1911388,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Ce.add(Ea);var bf=new qe,wy=new qe,Ay=new F(0,0,1),Ry=new Tn,Cy=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.arc(16,16,15,0,7),t.fill(),new fi(i)})();function Jf(i,t){let e=new xe;e.setAttribute("position",new Le(new Float32Array(i*3).fill(1e5),3));let n=new qs(e,new Ki({color:16777215,size:t,map:Cy,depthWrite:!1,transparent:!0,opacity:.85}));return n.frustumCulled=!1,Ce.add(n),n}var Py=Jf(360,.2),Fh=Array.from({length:360},()=>({l:0})),Ef=0;function $h(i,t,e,n,s){for(;n--;){let r=Fh[Ef=(Ef+1)%Fh.length];Object.assign(r,{x:i,y:t,z:e,vx:(Math.random()-.5)*s,vy:Math.random()*s*.7,vz:(Math.random()-.5)*s,l:.3+Math.random()*.4})}}var or=Jf(350,.14);{let i=or.geometry.attributes.position.array;for(let t=0;t<i.length;t++)i[t]=Math.random()*40}var $f=170,ei=[],Ta=!0,Tf=new Bn({color:16777215,transparent:!0,opacity:.5,depthWrite:!1,side:De,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Oh=new Bn({color:9677012,transparent:!0,opacity:.62,depthWrite:!1,side:De,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Iy=[Oh,Oh,Tf,Tf].map(i=>{let t=new xe;t.setAttribute("position",new Le(new Float32Array($f*18),3)),t.setDrawRange(0,0);let e=new ce(t,i);return e.frustumCulled=!1,Ce.add(e),e});function Kf(){let i=fe?[[-.32,.09],[.32,.09],[-.52,.05],[.52,.05]]:[[0,.3],null,[-.42,.07],[.42,.07]];for(let t=0;t<4;t++){let e=Iy[t];if(e.visible=!!i[t],!e.visible)continue;let n=e.geometry.attributes.position.array,s=i[t][0],r=i[t][1],a=0;for(let o=1;o<ei.length;o++){let c=ei[o],l=ei[o-1];if(c.brk)continue;let h=l.x+l.sx*s,u=l.z+l.sz*s,d=c.x+c.sx*s,f=c.z+c.sz*s,g=[[h-l.sx*r,l.y,u-l.sz*r],[h+l.sx*r,l.y,u+l.sz*r],[d+c.sx*r,c.y,f+c.sz*r],[d-c.sx*r,c.y,f-c.sz*r]];for(let M of[0,1,2,0,2,3])n.set(g[M],a),a+=3}e.geometry.attributes.position.needsUpdate=!0,e.geometry.setDrawRange(0,a/3)}}function Ly(){if(b.air||b.bail){Ta=!0;return}let i=ei[ei.length-1];i&&!Ta&&Math.hypot(b.x-i.x,b.z-i.z)<.7||(ei.push({x:b.x,y:he(b.x,b.z)+.1,z:b.z,sx:Math.cos(b.yaw),sz:Math.sin(b.yaw),brk:Ta}),Ta=!1,ei.length>$f&&ei.shift(),Kf())}var Ra=[],Qf=new Bn({color:11190240,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),wf=0;for(let i=0;i<14;i++){let t=new ce(new Yr(1,16),Qf);t.visible=!1,Ce.add(t),Ra.push(t)}function jf(i,t,e){let n=Ra[wf=(wf+1)%Ra.length],s=.6,r=(he(i+s,t)-he(i-s,t))/(2*s),a=(he(i,t+s)-he(i,t-s))/(2*s);n.position.set(i,he(i,t)+.09,t),n.quaternion.setFromUnitVectors(de(0,0,1),de(-r,1,-a).normalize()),n.scale.set(e,e,1),n.visible=!0}function tp(){ei.length=0,Ta=!0,Kf(),Ra.forEach(i=>i.visible=!1),Oh.color.setHex(Ot.shade),Qf.color.setHex(Ot.shade)}var lr=170,Gn={x:new Float32Array(lr),z:new Float32Array(lr),ph:Float32Array.from({length:lr},()=>Math.random()*6.28)},fs=new xe;fs.setAttribute("position",new Le(new Float32Array(lr*3).fill(1e5),3));fs.setAttribute("color",new Le(new Float32Array(lr*4),4));var Dy=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),t.fillStyle="#fff",t.fillRect(15,2,2,28),t.fillRect(2,15,28,2),new fi(i)})(),Kh=new qs(fs,new Ki({size:.34,map:Dy,vertexColors:!0,transparent:!0,depthWrite:!1}));Kh.frustumCulled=!1;Ce.add(Kh);function Ny(i){if(Kh.visible=!!Ot.spark,!Ot.spark)return;let t=fs.attributes.position.array,e=fs.attributes.color.array;for(let n=0;n<lr;n++)(!Gn.z[n]||Gn.z[n]>b.z+10||Gn.z[n]<b.z-95||Math.abs(Gn.x[n]-b.x)>50)&&(Gn.x[n]=b.x+(Math.random()-.5)*90,Gn.z[n]=b.z-6-Math.random()*85,t[n*3]=Gn.x[n],t[n*3+1]=he(Gn.x[n],Gn.z[n])+.14,t[n*3+2]=Gn.z[n]),e[n*4]=e[n*4+1]=e[n*4+2]=1,e[n*4+3]=Math.pow(Math.max(0,Math.sin(i*2.6+Gn.ph[n])),14)*Ot.spark;fs.attributes.position.needsUpdate=fs.attributes.color.needsUpdate=!0}var Bh=Wt("fx"),Fe=Bh.getContext("2d"),Uy=Array.from({length:22},()=>({a:Math.random()*6.283,p:Math.random(),l:.12+Math.random()*.18,s:.9+Math.random()*.8})),Lh=!1,nr=new F;function Fy(i){let t=Ee==="play"?Math.max(0,Math.min(1,(b.v-22)/13)):0,e=Bh.width,n=Bh.height,s=e/2,r=n/2,a=Math.hypot(s,r);nr.copy(ye.position).addScaledVector(hs.sd.value,500).project(ye);let o=nr.z<1?Math.max(0,Math.min(1,(1.3-Math.max(Math.abs(nr.x),Math.abs(nr.y)))*2.2)):0;if(t<.02&&o<.02){Lh&&(Fe.clearRect(0,0,e,n),Lh=!1);return}if(Lh=!0,Fe.clearRect(0,0,e,n),t>=.02){let c=ki?1.35:1,l=Fe.createRadialGradient(s,r,a*.5,s,r,a);l.addColorStop(0,"rgba(235,245,255,0)"),l.addColorStop(1,"rgba(235,245,255,"+(.42*t*c).toFixed(3)+")"),Fe.fillStyle=l,Fe.fillRect(0,0,e,n),Fe.lineCap="round",Fe.lineWidth=1.3;for(let h of Uy){h.p=(h.p+i*h.s*(.8+t))%1;let u=a*(.55+.45*h.p),d=u+a*h.l*(.5+t),f=Math.cos(h.a),g=Math.sin(h.a);Fe.strokeStyle="rgba(255,255,255,"+(.5*t*c*Math.sin(h.p*3.14)).toFixed(3)+")",Fe.beginPath(),Fe.moveTo(s+f*u,r+g*u*.9),Fe.lineTo(s+f*d,r+g*d*.9),Fe.stroke()}}if(o>.02){let c=(nr.x*.5+.5)*e,l=(-nr.y*.5+.5)*n,h=new Rt(Ot.sun[0]),u=Math.round(h.r*255)+","+Math.round(h.g*255)+","+Math.round(h.b*255),d=Fe.createRadialGradient(c,l,0,c,l,n*.75);d.addColorStop(0,"rgba("+u+","+(.5*o).toFixed(3)+")"),d.addColorStop(.25,"rgba("+u+","+(.16*o).toFixed(3)+")"),d.addColorStop(1,"rgba("+u+",0)"),Fe.fillStyle=d,Fe.fillRect(0,0,e,n);for(let[f,g,M]of[[.45,.07,.16],[.85,.045,.12],[1.35,.11,.1],[1.8,.06,.12]]){let p=c+(s-c)*f,m=l+(r-l)*f;Fe.fillStyle="rgba("+u+","+(M*o).toFixed(3)+")",Fe.beginPath(),Fe.arc(p,m,n*g,0,7),Fe.fill()}}}var be,ar,ps=!!Ln.get("mm_mute");function xs(){if(be){be.state==="suspended"&&be.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;be=new i;let t=be.createBuffer(1,be.sampleRate,be.sampleRate),e=t.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let n=be.createBufferSource();n.buffer=t,n.loop=!0;let s=be.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=.6,ar=be.createGain(),ar.gain.value=0,n.connect(s),s.connect(ar),ar.connect(be.destination),n.start()}function hr(i,t,e,n,s,r){if(!be||ps)return;let a=r||be.currentTime,o=be.createOscillator(),c=be.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t),c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(c),c.connect(be.destination),o.start(a),o.stop(a+t)}var Dh=20,ep=13,cn=Math.PI*2,Ee="menu",ur="free",Gi=0,tc=0,Oy=0,Ni=0,zi=1,zh=0,ms=0,ec=new Set,b={x:0,y:0,z:0,vy:0,v:8,yaw:0,air:!1,spin:0,flip:0,grab:0,airT:0,charge:0,charging:!1,bail:0,safe:0,dist:0,stance:0,grabs:{}},At={steer:0,tilt:0,jump:!1,grab:!1,type:"r"},By=2.5,zy=new qe,ky=new qe,Hy=new qe().setFromAxisAngle(new F(0,0,1),-.3),Gy=new qe().setFromAxisAngle(new F(1,0,0),.85),kh=0,fe=!!Ln.get("mm_ski"),ki=!!Ln.get("mm_fpv"),sr=0,Zl=0,rr=0,Jl=0,ds=0,Vy={board:{u:"Nose Grab",d:"Tail Grab",l:"Method",r:"Indy"},ski:{u:"Truck Driver",d:"Tail Grab",l:"Mute",r:"Japan"}},np=i=>Vy[fe?"ski":"board"][i];function Ia(i){ur=i,zi=1,zh=Oi,sr=Zl=rr=Jl=ds=0,tp(),ms=i==="auto"?9:0,Uf=1+Math.floor(Math.random()*999),us.length=0,[...xn.keys()].forEach(Jh),ec.clear(),Object.assign(b,{x:0,z:0,v:9,yaw:0,air:!1,spin:0,flip:0,grab:0,airT:0,charge:0,charging:!1,bail:0,safe:1,dist:0,stance:0}),jl(0,0,!0),b.y=he(0,0),b.vy=-b.v*Ot.slope,Gi=0,tc=0,Oy=Ln.get("mm4_"+zh+"_"+i),ys("play")}function ip(){let i="mm4_"+zh+"_"+ur;ur!=="auto"&&Gi>Ln.get(i)&&Ln.set(i,Gi)}function $l(i){Wt("msg").textContent=i,tc=1.8}function Hh(){zi=1,jf(b.x,b.z,1.6),b.bail=1.3,b.air=!1,b.spin=b.flip=b.grab=0,b.grabs={},b.charging=!1,b.y=he(b.x,b.z),b.v=6,b.vy=0,Ni=.4,$l("Crudada!"),hr(160,.35,"sawtooth",.14,50),$h(b.x,b.y+.5,b.z,60,7)}function sp(){b.vy=Math.max(b.vy,-2)+6.5+5*b.charge,b.air=!0,b.airT=0,b.spin=b.flip=b.grab=0,b.grabs={},b.y+=.05,b.charging=!1,b.charge=0,b.fresh=!0,hr(260,.18,"square",.07,620)}var Kl=(i,t)=>i-Math.round(i/t)*t;function Wy(i,t,e){let n=i*180;if(!t)return n?n>=540?"Flat "+n:String(n):"";let s=e?"Backflip":"Frontflip";if(!i)return t>1?t+"\xD7 "+s:s;let r=["","","Double ","Triple ","Quad "][Math.min(t,4)];return t===1?(n>=720?e?"Cork ":"Bio ":e?"Rodeo ":"Misty ")+n:n<=540&&e?r+"Underflip "+n:r+(e?"Cork ":"Bio ")+n}function Xy(){let i=Kl(b.spin,Math.PI),t=Kl(b.flip,cn);if(b.air=!1,kh=Math.min(1,.25+b.airT*.6),Math.abs(i)>.8||Math.abs(t)>1)return Hh();let e=Math.round(Math.abs(b.flip)/cn),n=Math.round(Math.abs(b.spin)/Math.PI),s=0,r=[];n&&(s+=n*n*200),e&&(s+=e*e*600);let a=Wy(n,e,b.flip>0);a&&r.push(a);let o=Object.keys(b.grabs).filter(c=>b.grabs[c]>.2);if(o.length&&(s+=Math.round(b.grab*400)+150*(o.length-1),r.push(o.map(np).join(" + "))),b.airT>.8&&(s+=Math.round(b.airT*100)),[n,e,o.length].filter(Boolean).length>1&&(s=Math.round(s*1.5)),b.sw&&s&&(s=Math.round(s*1.3)),s){let c=zi;s*=c,r.length&&(zi=Math.min(5,zi+1)),Gi+=s,$l((b.sw?!fe&&n?"Cab ":"Switch ":"")+(r.join(" ")||"Sgol")+"  +"+s+(c>1?"  \xD7"+c:"")),hr(660,.1,"square",.08,0),hr(990,.2,"square",.07,0,be&&be.currentTime+.09)}b.stance=(b.stance+n*Math.PI)%cn,b.spin=b.flip=b.grab=0,b.grabs={},jf(b.x,b.z,.7+Math.min(1,b.airT/1.5)),$h(b.x,b.y+.2,b.z,35,5)}function rp(i){b.safe=Math.max(0,b.safe-i),ur==="auto"&&(dr!==null||At.jump||Ca||Fi.size?ms=0:ms+=i,ms>=Gh?Zy(i):Pn=null),b.bail>0&&(b.bail-=i,b.bail<=0&&(b.bail=0,b.safe=1.5));let t=b.bail?0:At.steer;b.air||(b.yaw+=t*1.9*i,b.yaw-=b.yaw*(t?0:.6)*i,b.yaw=Math.max(-1.35,Math.min(1.35,b.yaw)));let e=Math.sin(b.yaw),n=-Math.cos(b.yaw),s=b.z+n*b.v*i,r=b.x+e*b.v*i,a=In(b.x,b.z);if(a.v>1&&he(r,s)-b.y>b.v*i*1.1+.08){let l=Math.sign(a.c-b.x);r=b.x+l*b.v*i*.8,b.yaw=l*.35,b.v*=1-i*.8}if(!b.air&&he(r,s)-b.y>1&&he(b.x,s)-b.y<=1&&(b.yaw*=.3,r=b.x),b.air){b.airT===0&&(b.sw=Math.cos(b.stance)<0,b.fdir=0,b.sdir=0),b.airT+=i,b.armed=!1,b.vy-=ep*i,b.y+=b.vy*i,At.jump||(b.fresh=!1),t&&!b.sdir&&b.airT>.05&&(b.sdir=Math.sign(t));let l=b.sdir?(-b.sdir*b.spin%Math.PI+Math.PI)%Math.PI:0;if(t&&b.airT>.05&&t*b.sdir>0)b.spin-=t*6.5*i;else if(b.sdir&&l>.5&&l<Math.PI-.02)b.spin-=b.sdir*Math.min(Math.PI-l,Math.max(.45,(Math.PI-l)*2.2)*i);else{let u=Kl(b.spin,Math.PI);b.spin-=Math.sign(u)*Math.min(Math.abs(u),Math.abs(u)<1.2?4*i:0)}At.tilt&&!b.fdir&&b.airT>.05&&(b.fdir=Math.sign(At.tilt));let h=b.fdir?(b.fdir*b.flip%cn+cn)%cn:0;if(At.tilt&&b.airT>.05&&At.tilt*b.fdir>0)b.flip+=At.tilt*7*i;else if(b.fdir&&h>1&&h<cn-.02)b.flip+=b.fdir*Math.min(cn-h,Math.max(.5,(cn-h)*2.2)*i);else{let u=Kl(b.flip,cn);b.flip-=Math.sign(u)*Math.min(Math.abs(u),Math.abs(u)<1.6?4.5*i:0)}At.grab&&(b.grab+=i,b.grabs[At.type]=(b.grabs[At.type]||0)+i)}else{let l=(he(b.x+e*.6,b.z+n*.6)-he(b.x-e*.6,b.z-n*.6))/1.2;b.v+=(-Dh*.7*l/Math.hypot(1,l)-.0062*b.v*b.v-Math.abs(t)*b.v*.12)*i,b.v=Math.max(b.bail?4:7,Math.min(Ot.vmax||32,b.v));let h=b.y+b.vy*i-Dh*i*i,u=he(r,s);if(u<h-.02&&!b.bail?(b.air=!0,b.airT=0,b.spin=b.flip=b.grab=0,b.grabs={},b.charging=!1,b.fresh=!0,b.vy-=Dh*i,b.y=h):(b.vy=Math.min((u-b.y)/i,b.v*.75),b.y=u,Math.random()<.4+Math.abs(t)*1.2&&$h(b.x-e,b.y+.1,b.z-n,2+(Math.abs(t)*5|0)+(b.v>20?2:0),3+b.v*.08)),b.charging&&(b.charge=Math.min(1,b.charge+i*1.8)),b.spin&&(b.spin-=Math.sign(b.spin)*Math.min(Math.abs(b.spin),9*i)),Math.abs(At.tilt)<.2)b.armed=!0,b.hold=0;else if(b.armed&&Math.abs(At.tilt)>.6&&!b.bail){b.hold+=i;let d=At.tilt>0?Math.PI:0;b.hold>.15&&(b.armed=!1,Math.abs(b.stance-d)>1&&(b.stance=d,b.spin=d?-Math.PI:Math.PI,$l(d?"Switch":"Anavant")))}}b.dist+=b.v*i,b.x=r,b.z=s,b.air&&b.y<=he(b.x,b.z)&&(b.y=he(b.x,b.z),b.vy<-19&&(Ni=.2),Xy(),b.vy=(he(b.x+e,b.z+n)-b.y)*b.v);let o=Math.floor(b.x/se),c=Math.floor(b.z/se);for(let l=o-1;l<=o+1;l++)for(let h=c-1;h<=c+1;h++){let u=xn.get(l+","+h);if(u){if(!b.bail&&!b.safe){for(let d of u.o.trees)Math.hypot(d.x-b.x,d.z-b.z)<.55*d.s+.3&&b.y<dn(d.x,d.z)+4*d.s&&Hh();for(let d of u.o.rocks)Math.hypot(d.x-b.x,d.z-b.z)<d.s+.2&&b.y<dn(d.x,d.z)+d.s*1.3&&Hh()}u.cake&&Math.hypot(u.cake.position.x-b.x,u.cake.position.z-b.z)<1.8&&Math.abs(u.cake.position.y-b.y-.8)<2.4&&(ec.add(u.o.cake.key),u.g.remove(u.cake),u.cake=null,Gi+=250,$l("Turta da nuschs! +250"),hr(880,.08,"triangle",.14,0),hr(1320,.18,"triangle",.12,0,be&&be.currentTime+.07))}}}var Pn=null,Ca=!1,Gh=2.5;function Af(i){let t=Math.sin(i),e=-Math.cos(i),n=b.v*1.1,s=0;for(let r of xn.values())for(let[a,o]of[[r.o.trees,1.5],[r.o.rocks,1.6]])for(let c of a){let l=c.x-b.x,h=c.z-b.z,u=l*t+h*e;u<0||u>n||Math.abs(l*e-h*t)<o+.4&&(s+=2-u/n)}for(let r=8;r<=36;r+=7)In(b.x+t*r,b.z+e*r).v>5&&(s+=1.5);return s}function qy(){let i=0,t=b.y,e=b.vy,n=Math.sin(b.yaw)*b.v,s=-Math.cos(b.yaw)*b.v;for(;i<8&&(i+=.05,e-=ep*.05,t+=e*.05,!(t<=he(b.x+n*i,b.z+s*i))););return i}function Yy(i){let t=i-ir.res,e=Math.random()<.5?-1:1,n=Math.random()<.5?-1:1,s=t>.45?Math.min(ir.maxH,Math.floor(t/ir.hs)):0,r=t>ir.fl0?Math.min(ir.maxF,Math.floor(t/ir.fs)):0;return{T:i,type:"udlr"[Math.random()*4|0],spin:s*Math.PI*e,flip:r*cn*n,grab:t>.25}}var ir={res:.4,hs:.5,fs:1,fl0:.95,maxH:6,maxF:3};function Zy(i){if(At.steer=At.tilt=0,At.grab=!1,b.bail){Pn=null;return}if(b.air){Pn||(Pn=Yy(qy()));let r=Pn.spin-b.spin,a=Pn.flip-b.flip;b.airT>.08&&(Math.abs(r)>.02&&(At.steer=-Math.sign(r)*Math.min(1,Math.abs(r)/(6.5*i))),Math.abs(a)>.02&&(At.tilt=Math.sign(a)*Math.min(1,Math.abs(a)/(7*i)))),At.type=Pn.type,At.grab=Pn.grab&&b.airT>.15&&b.airT<Pn.T-.22;return}Pn=null;let t=null,e=1e9;for(let r of xn.values()){let a=r.o.kick;if(!a)continue;let o=b.z-(a.z-a.len),c=Math.abs(a.x-b.x);o<0||o>95||c>Math.max(a.w*.4,(o-a.len)*.6)||o+c*1.5<e&&(e=o+c*1.5,t=a)}let n=0;if(t){let r=t.z-t.len,a=b.z-t.z>6?t.z+3:r-4;if(n=Math.atan2(t.x-b.x,Math.max(2,b.z-a)),b.z-r<Math.max(1.2,b.v*.07)&&Math.abs(b.x-t.x)<t.w/2){b.charge=1,sp();return}}if(!(t&&b.z-t.z<5)&&Af(n)>0){let r=1e9,a=n;for(let o=-1.05;o<=1.06;o+=.15){let c=Af(o)*10+Math.abs(o-n);c<r&&(r=c,a=o)}n=a}At.steer=Math.max(-1,Math.min(1,(n-b.yaw)*3.5))}var dr=null,Vh=0,Wh=0,Pa=Wt("stick"),Qh=Wt("knob"),Rf=-1,nc=Date.now(),Nh=3e4;function ys(i){Ee=i,nc=Date.now(),At.jump=At.grab=!1,At.steer=At.tilt=0,Qh.style.transform="",b.charging=!1,dr=null,Wt("menu").hidden=i!=="menu",Wt("pause").hidden=i!=="pause",Wt("hud").hidden=i==="menu",Wt("pad").hidden=i!=="play",Wt("pbtn").hidden=i!=="play",Wt("pslot").hidden=i!=="play",i==="play"?Wt("pslot").insertBefore(Wt("tools"),Wt("pbtn")):i==="menu"&&Wt("mslot").appendChild(Wt("tools")),Pn=null,Wt("gname").textContent="",Wt("grab").dataset.d=""}var Wl=55,Cf=(i,t)=>Math.abs(i)<t?0:Math.sign(i)*(Math.abs(i)-t)/(1-t);Pa.addEventListener("pointerdown",i=>{i.preventDefault(),xs(),dr=i.pointerId,Vh=i.clientX,Wh=i.clientY,Pa.setPointerCapture(i.pointerId)});Pa.addEventListener("pointermove",i=>{if(i.pointerId!==dr)return;let t=(i.clientX-Vh)/Wl,e=(i.clientY-Wh)/Wl,n=Math.hypot(t,e);n>1&&(Vh+=(t-t/n)*Wl,Wh+=(e-e/n)*Wl,t/=n,e/=n),At.steer=Cf(t,.18),At.tilt=Cf(e,.35),Qh.style.transform="translate("+t*42+"px,"+e*42+"px)"});var ap=i=>{i.pointerId===dr&&(dr=null,At.steer=At.tilt=0,Qh.style.transform="")};Pa.addEventListener("pointerup",ap);Pa.addEventListener("pointercancel",ap);function jh(){At.jump=!0,Ee==="play"&&!b.air&&!b.bail&&(b.charging=!0,b.charge=0)}function tu(){At.jump=!1,Ee==="play"&&b.charging&&!b.air&&!b.bail&&sp(),b.charging=!1}function Jy(i,t,e){i.addEventListener("pointerdown",n=>{n.preventDefault(),xs(),i.setPointerCapture(n.pointerId),t()}),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",()=>{At.jump=At.grab=!1,b.charging=!1})}Jy(Wt("jump"),jh,tu);{let i=Wt("grab"),t=null,e=0,n=0,s=()=>{Wt("gname").textContent=At.grab?np(At.type):"",i.dataset.d=At.grab?At.type:""};i.addEventListener("pointerdown",a=>{a.preventDefault(),xs(),t=a.pointerId,e=a.clientX,n=a.clientY,i.setPointerCapture(t),At.grab=!0,Ca=!0,At.type="r",s()}),i.addEventListener("pointermove",a=>{if(a.pointerId!==t)return;let o=a.clientX-e,c=a.clientY-n;Math.hypot(o,c)<18||(At.type=Math.abs(o)>Math.abs(c)?o>0?"r":"l":c>0?"d":"u",s())});let r=a=>{a.pointerId===t&&(t=null,At.grab=!1,Ca=!1,s())};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}var Fi=new Set,op=()=>{At.steer=(Fi.has("ArrowRight")?1:0)-(Fi.has("ArrowLeft")?1:0),At.tilt=(Fi.has("ArrowDown")?1:0)-(Fi.has("ArrowUp")?1:0)};matchMedia("(hover:hover) and (pointer:fine)").matches&&document.body.classList.add("dt");["pointerdown","pointermove","touchstart","wheel"].forEach(i=>addEventListener(i,()=>{nc=Date.now()},{passive:!0}));addEventListener("keydown",i=>{if(nc=Date.now(),i.code==="Space"&&Ee==="menu"){if(i.preventDefault(),i.repeat)return;xs(),document.activeElement&&document.activeElement.blur(),Ia("free");return}if(i.repeat)return;xs(),Fi.add(i.code),op(),i.code==="Space"&&jh(),i.code==="ShiftLeft"&&(At.grab=!0);let t={KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"}[i.code];t&&(At.type=t,At.grab=!0,Ca=!0),i.code==="KeyC"&&Ee==="play"&&up(),(i.code==="KeyP"||i.code==="Escape")&&(Ee==="play"||Ee==="pause")&&Wt(Ee==="pause"?"resume":"pbtn").click()});addEventListener("keyup",i=>{Fi.delete(i.code),op(),i.code==="Space"&&tu(),i.code==="ShiftLeft"&&(At.grab=!1),"KeyW KeyA KeyS KeyD".split(" ").includes(i.code)&&!["KeyW","KeyA","KeyS","KeyD"].some(t=>Fi.has(t))&&(At.grab=!1,Ca=!1)});var Vi=(i,t)=>Wt(i).addEventListener("click",()=>{xs(),t(),document.activeElement&&document.activeElement.blur()});Vi("free",()=>Ia("free"));Vi("watch",()=>Ia("auto"));Vi("pbtn",()=>Ee==="play"&&ys("pause"));Vi("resume",()=>ys("play"));var lp=()=>{ip(),ys("menu"),fp()};Vi("m1",lp);var cp=()=>{Wt("snd").textContent=ps?"\u{1F507}":"\u{1F50A}",Wt("snd").title="Tun: "+(ps?"deactiv\xE0":"activ\xE0")};Vi("snd",()=>{ps=!ps,Ln.set("mm_mute",ps?1:0),cp()});cp();var hp=()=>{Wt("cam").textContent=ki?"\u{1F441}":"\u{1F3A5}",Wt("cam").title="Camera: "+(ki?"FPV":"Terza persuna")},up=()=>{ki=!ki,Ln.set("mm_fpv",ki?1:0),hp()},Xl=Wt("fsbtn"),Pf=document.documentElement;if(Pf.requestFullscreen&&document.fullscreenEnabled!==!1){Xl.hidden=!1;let i=()=>document.fullscreenElement?document.exitFullscreen():Pf.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{});Xl.addEventListener("click",()=>{i(),Xl.blur()}),addEventListener("keydown",t=>{t.code==="KeyF"&&i()}),document.addEventListener("fullscreenchange",()=>Xl.textContent=document.fullscreenElement?"\u2715":"\u26F6")}Vi("cam",up);hp();var dp=()=>{Wt("gear").textContent=fe?"\u26F7\uFE0F":"\u{1F3C2}",Wt("gear").title="Equipament: "+(fe?"Freeski":"Snowboard")};Vi("gear",()=>{fe=!fe,Ln.set("mm_ski",fe?1:0),dp()});dp();function eu(i){Oi=i,Ot=Df[i],Bi.position.set(...Ot.sp),Qx(),Kx(),Ce.fog.color.setHex(Ot.fog[0]),Ce.fog.near=Ot.fog[1],Ce.fog.far=Ot.fog[2],or.material.opacity=Ot.fo,or.material.size=Ot.fs,Bf.color.setHex(Ot.snow);for(let t of hy)t.color.setHex(16777215).lerp(new Rt(Ot.fog[0]),.12);Yl.color.setHex(Ot.hemi[0]),Yl.groundColor.setHex(Ot.hemi[1]),Yl.intensity=Ot.hemi[2],Bi.color.setHex(Ot.sun[0]),Bi.intensity=Ot.sun[1],oy.color.setHex(Ot.stone),tp(),us.length=0,[...xn.keys()].forEach(Jh),ec.clear(),b.x=0,b.z=0,jl(0,0,!0),b.y=he(0,0),fp()}function fp(){document.querySelectorAll(".card").forEach(i=>{let t=+i.dataset.m;i.classList.toggle("on",t===Oi),i.querySelector("small").textContent="Record "+(Ln.get("mm4_"+t+"_free")||0)})}var Oi=Math.min(2,Math.max(0,Ln.get("mm_berg")|0));document.querySelectorAll(".card").forEach(i=>i.addEventListener("click",()=>{xs();let t=+i.dataset.m;t!==Oi&&(Oi=t,Ln.set("mm_berg",Oi),eu(Oi))}));window.onBack=()=>Ee==="play"?(ys("pause"),!0):Ee!=="menu"?(lp(),!0):!1;window.onHide=()=>{Ee==="play"&&(ip(),ys("pause")),be&&be.suspend()};document.addEventListener("visibilitychange",()=>{document.hidden&&window.onHide()});var If=new F,ls=0;function $y(i){let t=performance.now()/1e3;jl(b.x,b.z),$e.position.set(b.x,b.y+.8,b.z),$e.rotation.set(0,-b.yaw+Math.PI/2+b.spin,0,"YXZ"),yi.rotation.set(0,Math.PI/2,0),jn.rotation.set(0,-Math.PI/2,0);let e=Math.sin(b.yaw),n=-Math.cos(b.yaw),s=he(b.x,b.z),r=b.air?0:Math.atan2(he(b.x+e*.6,b.z+n*.6)-he(b.x-e*.6,b.z-n*.6),1.2);$e.rotation.set(0,-b.yaw,0),yi.rotation.set(0,0,0),$e.rotateX(r+b.flip),$e.rotateY(b.stance+b.spin),$e.rotateZ(b.air?0:-At.steer*.35),b.bail&&$e.rotateZ(1.4),Zf(i,b.air&&At.grab?1:0,b.charging?b.charge:0,b.air,b.v,t),$e.visible=!(b.safe>0&&Ee==="play"&&Math.floor(b.safe*10)%2);{let h=Math.max(0,b.y-s),u=.5+(1+h*.5)*Ke.lf*.9,d=.25+h*Ke.lf*.6;Ea.position.set(b.x+Ke.dx*d,s+.14,b.z+Ke.dz*d),bf.setFromEuler(Ry.set(-Math.PI/2+r,0,0)),Ea.quaternion.copy(bf).multiply(wy.setFromAxisAngle(Ay,Ke.a)),Ea.scale.set(1.2+u,.9+h*.05,1),Ea.material.opacity=.42/(1+h*.22)*(Ee==="menu"?0:1)}Ql.position.copy(ye.position),Ly(),Ny(t),Fy(i);let a=ki&&Ee!=="menu";qh.value=a?.8:5.6;for(let h of Ty)h.visible=!a;let o=!a||ln>.04;for(let h of xt.arms){for(let u of[h.fore,h.el,h.hand])u.visible=o;for(let u of[h.up,h.sh])u.visible=!a&&o}if(a){$e.visible=ln>.04,sr+=(b.yaw-sr)*Math.min(1,i*10);let h=b.air?Math.atan2(b.vy,Math.max(4,b.v))*.7:r;if(Zl+=(h-Zl)*Math.min(1,i*(b.air?4:9)),b.air)ds=b.flip;else{let u=ds-cn*Math.round(ds/cn);ds-=u*Math.min(1,i*9)}if(b.air)rr=b.spin;else{let u=rr-cn*Math.round(rr/cn);rr-=u*Math.min(1,i*9)}if(Jl+=((b.air||b.rail?0:-At.steer*.18)+(b.bail?.9:0)-Jl)*Math.min(1,i*6),ye.position.set(b.x+Math.sin(sr)*(.5-.5*ln),b.y+2.3-(b.charging?b.charge*.5:0),b.z-Math.cos(sr)*(.5-.5*ln)),ye.rotation.set(Zl+ds-.12*ln,-sr+rr,Jl,"YXZ"),ln>.04){let u=Math.min(1,ln);$e.position.lerp(de(-.75,-1.2,-By).applyQuaternion(ye.quaternion).add(ye.position),u),$e.quaternion.slerp(zy.copy(ye.quaternion).multiply(Hy).multiply(Gy).multiply(ky.setFromAxisAngle(Yf,b.stance)),u)}if(Ni>0&&(Ni-=i,ye.position.x+=(Math.random()-.5)*Ni),ye.fov=(70+Math.min(20,b.v*.6))*(1-.32*Math.min(1,ln)),ye.updateProjectionMatrix(),ln>.04&&cs!=="d"){$e.updateMatrixWorld(!0);let u=(fe?de(1,0,0):de(0,0,-1)).transformDirection($e.matrixWorld),d=(fe?de(-.6,0,0):de(0,0,.6)).applyMatrix4($e.matrixWorld);Di.normal.copy(u),Di.constant=-u.dot(d)}else Di.normal.set(0,1,0),Di.constant=1e6}else{Di.normal.set(0,1,0),Di.constant=1e6,ls+=(b.yaw*.75-ls)*Math.min(1,i*3);let h=b.z+Math.cos(ls)*6.4,u=In(b.x,b.z),d=u.v>8&&b.y<he(b.x+(b.x<u.c?-14:14),b.z)-6,f=d?Math.max(In(u.c,h).c-5,Math.min(In(u.c,h).c+5,b.x-Math.sin(ls)*6.4)):b.x-Math.sin(ls)*6.4,g=Math.max(b.y+3.4,he(f,h)+2);ye.position.set(f,ye.position.y+(g-ye.position.y)*Math.min(1,i*6),h),Math.abs(ye.position.y-g)>15&&(ye.position.y=g),If.set(b.x+Math.sin(ls)*5,b.y+.6,b.z-Math.cos(ls)*5),ye.lookAt(If),Ni>0&&(Ni-=i,ye.position.x+=(Math.random()-.5)*Ni),ye.fov=62+Math.min(14,b.v*.45),ye.updateProjectionMatrix()}let c=Py.geometry.attributes.position;Fh.forEach((h,u)=>{h.l>0?(h.l-=i,h.x+=h.vx*i,h.y+=h.vy*i,h.z+=h.vz*i,h.vy-=9*i,c.setXYZ(u,h.x,h.y,h.z)):c.setXYZ(u,0,1e5,0)}),c.needsUpdate=!0,or.position.set(b.x-20,b.y-12,b.z-30);let l=or.geometry.attributes.position.array;for(let h=1;h<l.length;h+=3)l[h]-=i*(2+h%7*.3)*Ot.fall,l[h]<0&&(l[h]+=40),l[h-1]+=i*Ot.wind*(1+h%5*.1),l[h-1]>40&&(l[h-1]-=40);or.geometry.attributes.position.needsUpdate=!0,cr.render(Ce,ye)}function Ky(){Wt("score").textContent=Gi+" Puncts"+(zi>1?"  \xD7"+zi:""),Wt("pad").style.opacity=ur==="auto"&&ms>=Gh?.35:1,Wt("sub").textContent=(ur==="auto"?ms>=Gh?"Autopilot \xB7 ":"Ti vas \xB7 ":"")+Math.round(b.dist)+" m",Wt("speed").textContent=Math.round(b.v*3.6)+" km/h",Wt("msg").style.opacity=tc>0?1:0;let i=Math.max(0,Math.ceil((-b.z-_s-8)/gs)),t=fr(b.x,i)+b.z,e=!1;if(In(b.x,b.z).v<2)for(let n=12;n<=48;n+=6)In(b.x+Math.sin(b.yaw)*n,b.z-Math.cos(b.yaw)*n).v>10&&(e=!0);Wt("warn").textContent=Ee!=="play"?"":e?"\u26A0 Foppa!":Hi(i).h>0&&t>0&&t<55?Hi(i).cliff?"\u26A0 Grip!":"\u26A0 Spunda stippa":"",Wt("charge").style.width=(b.charging?b.charge*100:0)+"%"}var Lf=0,ql=0;function Xh(i){let t=Math.min(.1,(i-Lf)/1e3||0);if(Lf=i,Ee==="play")for(tc-=t,ql+=t;ql>=1/90&&Ee==="play";)rp(1/90),ql-=1/90;else ql=0;if(Ee==="menu"){b.z-=t*6,b.y=he(b.x,b.z),b.v=6;{let e=Date.now()-nc;if(e>=Nh)return Ia("auto"),requestAnimationFrame(Xh);let n=Math.ceil((Nh-e)/1e3);n!==Rf&&(Rf=n,Wt("cd").textContent=n+" s"),Wt("tbar").style.width=e/Nh*100+"%"}}$y(t),Ky(),ar&&(ar.gain.value=!ps&&Ee==="play"&&!b.air?Math.min(.08,b.v/380+Math.abs(At.steer)*.03):0),requestAnimationFrame(Xh)}eu(Oi);ys("menu");requestAnimationFrame(Xh);window.__t={rig:xt,mkHut:(i,t)=>{let e=new Se;return Hf({x:i,z:t},e),Ce.add(e),e},mkIbex:(i,t,e,n)=>{let s=new Se;return Gf({x:i,z:t,ry:e,s:n},s),Ce.add(s),s},get fflip(){return ds},R:cr,get trailN(){return ei.length},get dentsOn(){return Ra.filter(i=>i.visible).length},get idle(){return ms},get fpv(){return ki},get combo(){return zi},setScore:i=>{Gi=i},setMountain:eu,get inp2(){return At},setSki:i=>{fe=i},get plan(){return Pn},ground:he,canyon:In,pose:Zf,hero:$e,cam:ye,scene:Ce,band:Hi,lip:fr,P:b,inp:At,reset:Ia,update:rp,jumpDown:jh,jumpUp:tu,chunks:xn,stream:jl,get state(){return Ee},get score(){return Gi},R:cr};})();
