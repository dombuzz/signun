(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $u=0,Vc=1,Ku=2;var ha=1,Qu=2,Js=3,Di=0,Ze=1,Le=2,rs=0,$s=1,Wc=2,Xc=3,qc=4,ju=5;var as=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,Yc=204,Zc=205,ld=206,cd=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,fo=0,po=1,mo=2,Hs=3,go=4,_o=5,xo=6,yo=7,ua=0,_d=1,xd=2,Qn=0,Jc=1,$c=2,Kc=3,Qc=4,jc=5,th=6,eh=7;var nh=300,os=301,Ks=302,Ko=303,Qo=304,Gs=1e3,qn=1001,vo=1002,Ge=1003,yd=1004;var da=1005;var ln=1006,jo=1007;var _i=1008;var dn=1009,ih=1010,sh=1011,Qs=1012,tl=1013,zn=1014,Cn=1015,kn=1016,el=1017,nl=1018,ls=1020,rh=35902,ah=35899,oh=1021,lh=1022,Hn=1023,fi=1026,xi=1027,il=1028,sl=1029,Ni=1030,rl=1031;var al=1033,fa=33776,pa=33777,ma=33778,ga=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,_a=37490,gl=37491,_l=37808,xl=37809,yl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,El=37815,Tl=37816,wl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,xa=36285,Fl=36286;var Cr=2300,Mo=2301,ho=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var vd=3200;var ya=0,Md=1,yi="",Xe="srgb",Pr="srgb-linear",Ir="linear",ie="srgb";var uo=7680;var Sd=519,bd=512,Ed=513,Td=514,ch=515,wd=516,Ad=517,hh=518,uh=519,dh=35044;var fh="300 es",Tn=2e3,Vs=2001;function bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=Lr("canvas");return i.style.display="block",i}var _u={},Ws=null;function Dr(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function Cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Cd(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=Cd(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wr(...i){let t=i.join(" ");t in _u||(_u[t]=!0,Dt(...i))}function Pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Id={[fo]:fo,[mo]:xo,[go]:go,[Hs]:_o,[po]:po,[xo]:mo,[yo]:yo,[_o]:Hs},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,So=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Tp(i,t){return(i%t+t)%t}function hc(i,t,e){return(1-e)*i+e*t}function Ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(i,t){if(t.constructor===Float32Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nd(i,t){if(t.constructor===Float32Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yh=class yh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yh.prototype.isVector2=!0;var vt=yh,qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vh=class vh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vh.prototype.isVector3=!0;var F=vh,uc=new F,xu=new qe,Mh=class Mh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],x=s[1],w=s[4],v=s[7],P=s[2],T=s[5],_=s[8];return r[0]=a*y+o*x+l*P,r[3]=a*m+o*w+l*T,r[6]=a*p+o*v+l*_,r[1]=c*y+h*x+u*P,r[4]=c*m+h*w+u*T,r[7]=c*p+h*v+u*_,r[2]=d*y+f*x+g*P,r[5]=d*m+f*w+g*T,r[8]=d*p+f*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var Ot=Mh,dc=new Ot,yu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Kt=wp();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Lr("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Rp=0,pc=new F,Ye=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=ln,a=_i,o=Hn,l=dn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=cs(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=nh;Ye.DEFAULT_ANISOTROPY=1;var Sh=class Sh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,P=(p+1)/2,T=(h+d)/4,_=(u+y)/4,M=(g+m)/4;return w>v&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=_/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=M/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;var xe=Sh,Eo=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $o=class $o{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Pp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(n,fn),bi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(n,fn)),bi.normalize(),Ba.crossVectors(fn,bi),s[0]=bi.x,s[4]=Ba.x,s[8]=fn.x,s[1]=bi.y,s[5]=Ba.y,s[9]=fn.y,s[2]=bi.z,s[6]=Ba.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],x=n[3],w=n[7],v=n[11],P=n[15],T=s[0],_=s[4],M=s[8],C=s[12],A=s[1],D=s[5],R=s[9],N=s[13],I=s[2],k=s[6],G=s[10],z=s[14],Y=s[3],H=s[7],$=s[11],j=s[15];return r[0]=a*T+o*A+l*I+c*Y,r[4]=a*_+o*D+l*k+c*H,r[8]=a*M+o*R+l*G+c*$,r[12]=a*C+o*N+l*z+c*j,r[1]=h*T+u*A+d*I+f*Y,r[5]=h*_+u*D+d*k+f*H,r[9]=h*M+u*R+d*G+f*$,r[13]=h*C+u*N+d*z+f*j,r[2]=g*T+y*A+m*I+p*Y,r[6]=g*_+y*D+m*k+p*H,r[10]=g*M+y*R+m*G+p*$,r[14]=g*C+y*N+m*z+p*j,r[3]=x*T+w*A+v*I+P*Y,r[7]=x*_+w*D+v*k+P*H,r[11]=x*M+w*R+v*G+P*$,r[15]=x*C+w*N+v*z+P*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],x=l*f-c*d,w=o*f-c*u,v=o*d-l*u,P=a*f-c*h,T=a*d-l*h,_=a*u-o*h;return e*(y*x-m*w+p*v)-n*(g*x-m*P+p*T)+s*(g*w-y*P+p*_)-r*(g*v-y*T+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],x=e*o-n*a,w=e*l-s*a,v=e*c-r*a,P=n*l-s*o,T=n*c-r*o,_=s*c-r*l,M=h*y-u*g,C=h*m-d*g,A=h*p-f*g,D=u*m-d*y,R=u*p-f*y,N=d*p-f*m,I=x*N-w*R+v*D+P*A-T*C+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(o*N-l*R+c*D)*k,t[1]=(s*R-n*N-r*D)*k,t[2]=(y*_-m*T+p*P)*k,t[3]=(d*T-u*_-f*P)*k,t[4]=(l*A-a*N-c*C)*k,t[5]=(e*N-s*A+r*C)*k,t[6]=(m*v-g*_-p*w)*k,t[7]=(h*_-d*v+f*w)*k,t[8]=(a*R-o*A+c*M)*k,t[9]=(n*A-e*R-r*M)*k,t[10]=(g*T-y*v+p*x)*k,t[11]=(u*v-h*T-f*x)*k,t[12]=(o*C-a*D-l*M)*k,t[13]=(e*D-n*C+s*M)*k,t[14]=(y*w-g*P-m*x)*k,t[15]=(h*P-u*w+d*x)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,m=a*u,p=o*u,x=l*c,w=l*h,v=l*u,P=n.x,T=n.y,_=n.z;return s[0]=(1-(y+p))*P,s[1]=(f+v)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+w)*_,s[9]=(m-x)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,h=1/o,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Tn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$o.prototype.isMatrix4=!0;var se=$o,bs=new F,Nn=new se,Cp=new F(0,0,0),Pp=new F(1,1,1),bi=new F,Ba=new F,fn=new F,Mu=new se,Su=new qe,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,bu=new F,Es=new qe,ai=new se,za=new F,_r=new F,Lp=new F,Dp=new qe,Eu=new F(1,0,0),Tu=new F(0,1,0),wu=new F(0,0,1),Au={type:"added"},Np={type:"removed"},Ts={type:"childadded",child:null},mc={type:"childremoved",child:null},Ie=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new wn,n=new qe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ot}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(_r,za,this.up):ai.lookAt(za,_r,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ai),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new F(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ka={h:0,s:0,l:0};function gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Tp(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gc(a,r,t+1/3),this.g=gc(a,r,t),this.b=gc(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Kt.workingToColorSpace(en.copy(this),t),Math.round(Yt(en.r*255,0,255))*65536+Math.round(Yt(en.g*255,0,255))*256+Math.round(Yt(en.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Xe){Kt.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ka);let n=hc(Ei.h,ka.h,e),s=hc(Ei.s,ka.s,e),r=hc(Ei.l,ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new wt;wt.NAMES=Ud;var Fr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Or=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new F,oi=new F,_c=new F,li=new F,ws=new F,As=new F,Ru=new F,xc=new F,yc=new F,vc=new F,Mc=new xe,Sc=new xe,bc=new xe,ui=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),oi.subVectors(n,e),_c.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(oi),l=Un.dot(_c),c=oi.dot(oi),h=oi.dot(_c),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),oi.subVectors(t,e),Un.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Un.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),As.subVectors(r,n),xc.subVectors(t,n);let l=ws.dot(xc),c=As.dot(xc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,s);let h=ws.dot(yc),u=As.dot(yc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ws,a);vc.subVectors(t,r);let f=ws.dot(vc),g=As.dot(vc);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(As,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ru.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ru,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector(ws,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Ga.subVectors(this.max,xr),Rs.subVectors(t.a,xr),Cs.subVectors(t.b,xr),Ps.subVectors(t.c,xr),Ti.subVectors(Cs,Rs),wi.subVectors(Ps,Cs),Ki.subVectors(Rs,Ps);let e=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Ki.z,Ki.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Ki.z,0,-Ki.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Ki.y,Ki.x,0];return!Ec(e,Rs,Cs,Ps,Ga)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,Rs,Cs,Ps,Ga))?!1:(Va.crossVectors(Ti,wi),e=[Va.x,Va.y,Va.z],Ec(e,Rs,Cs,Ps,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,Ha=new Zn,Rs=new F,Cs=new F,Ps=new F,Ti=new F,wi=new F,Ki=new F,xr=new F,Ga=new F,Va=new F,Qi=new F;function Ec(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new F,Wa=new vt,Fp=0,be=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nd(t,this.array)}};var Br=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Op=new Zn,yr=new F,Tc=new F,pi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Tc)),this.expandByPoint(yr.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bp=0,En=new se,wc=new Ie,Is=new F,pn=new Zn,vr=new Zn,He=new F,me=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(pn.min,vr.min),pn.expandByPoint(He),He.addVectors(pn.max,vr.max),pn.expandByPoint(He)):(pn.expandByPoint(vr.min),pn.expandByPoint(vr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),He.add(Is)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,f=new vt,g=new vt,y=new vt,m=new F,p=new F;function x(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let R=1/(g.x*y.y-y.x*g.y);isFinite(R)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(R),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(R),o[C].add(m),o[A].add(m),o[D].add(m),l[C].add(p),l[A].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,A=w.length;C<A;++C){let D=w[C],R=D.start,N=D.count;for(let I=R,k=R+N;I<k;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new F,P=new F,T=new F,_=new F;function M(C){T.fromBufferAttribute(s,C),_.copy(T);let A=o[C];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),P.crossVectors(_,A);let R=P.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new be(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new F,kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ol(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nd(t,this.data.array)}},Ac=new F,zp=new F,kp=new Ot,mn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ac.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kp.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hp=0,On=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=$s,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends On{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,Mr=new F,Ds=new F,Ns=new F,Us=new vt,Sr=new vt,Fd=new se,Xa=new F,br=new F,qa=new F,Pu=new vt,Rc=new vt,Iu=new vt,Hr=class extends Ie{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new kr(n,3,0,!1)),Ls.setAttribute("uv",new kr(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ya(Xa.set(-.5,-.5,0),Ns,a,Ds,s,r),Ya(br.set(.5,-.5,0),Ns,a,Ds,s,r),Ya(qa.set(.5,.5,0),Ns,a,Ds,s,r),Pu.set(0,0),Rc.set(1,0),Iu.set(1,1);let o=t.ray.intersectTriangle(Xa,br,qa,!1,Mr);if(o===null&&(Ya(br.set(-.5,.5,0),Ns,a,Ds,s,r),Rc.set(0,1),o=t.ray.intersectTriangle(Xa,qa,br,!1,Mr),o===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:ui.getInterpolation(Mr,Xa,br,qa,Pu,Rc,Iu,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ya(i,t,e,n,s,r){Us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Us.x-s*Us.y,Sr.y=s*Us.x+r*Us.y):Sr.copy(Us),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Fd)}var hi=new F,Cc=new F,Za=new F,Ja=new F,Gr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cc.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cc).addScaledVector(Za,d),f}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,x=n.y-a.y,w=n.z-a.z,v=Math.abs(l),P=Math.abs(c),T=Math.abs(h),_,M,C,A,D,R,N,I,k,G,z,Y;if(v>=P&&v>=T?(C=l,R=u,k=g,Y=p,l>=0?(_=c,M=h,A=d,D=f,N=y,I=m,G=x,z=w):(_=h,M=c,A=f,D=d,N=m,I=y,G=w,z=x)):P>=T?(C=c,R=d,k=y,Y=x,c>=0?(_=h,M=l,A=f,D=u,N=m,I=g,G=w,z=p):(_=l,M=h,A=u,D=f,N=g,I=m,G=p,z=w)):(C=h,R=f,k=m,Y=w,h>=0?(_=l,M=c,A=u,D=d,N=g,I=y,G=p,z=x):(_=c,M=l,A=d,D=u,N=y,I=g,G=x,z=p)),C===0)return null;let H=_/C,$=M/C,j=1/C,yt=A-H*R,Ft=D-$*R,K=N-H*k,ft=I-$*k,St=G-H*Y,It=z-$*Y,_t=St*ft-It*K,kt=yt*It-Ft*St,Re=K*Ft-ft*yt;if(s){if(_t<0||kt<0||Re<0)return null}else if((_t<0||kt<0||Re<0)&&(_t>0||kt>0||Re>0))return null;let Nt=_t+kt+Re;if(Nt===0)return null;let re=j*(_t*R+kt*k+Re*Y);return(Nt>0?re<0:re>0)?null:this.at(re/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lu=new se,ji=new Gr,$a=new pi,Du=new F,Ka=new F,Qa=new F,ja=new F,Pc=new F,to=new F,Nu=new F,eo=new F,ce=class extends Ie{constructor(t=new me,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pc.fromBufferAttribute(u,t),a?to.addScaledVector(Pc,h):to.addScaledVector(Pc.sub(e),h))}e.add(to)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!($a.containsPoint(ji.origin)===!1&&(ji.intersectSphere($a,Du)===null||ji.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,P=w;v<P;v+=3){let T=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);s=no(this,p,t,n,c,h,u,T,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let x=o.getX(m),w=o.getX(m+1),v=o.getX(m+2);s=no(this,a,t,n,c,h,u,x,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,P=w;v<P;v+=3){let T=v,_=v+1,M=v+2;s=no(this,p,t,n,c,h,u,T,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let x=m,w=m+1,v=m+2;s=no(this,a,t,n,c,h,u,x,w,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gp(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;eo.copy(o),eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ka),i.getVertexPosition(l,Qa),i.getVertexPosition(c,ja);let h=Gp(i,t,e,n,Ka,Qa,ja,Nu);if(h){let u=new F;ui.getBarycoord(Nu,Ka,Qa,ja,u),s&&(h.uv=ui.getInterpolatedAttribute(s,o,l,c,u,new vt)),r&&(h.uv1=ui.getInterpolatedAttribute(r,o,l,c,u,new vt)),a&&(h.normal=ui.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};ui.getNormal(Ka,Qa,ja,d.normal),h.face=d,h.barycoord=u}return h}var Vr=class extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ge,h=Ge,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new se,Uu=new se,io=[],Fu=new Zn,Vp=new se,Er=new ce,Tr=new pi,Xr=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Fu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Tr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Uu.multiplyMatrices(n,Fs),Er.matrixWorld=Uu,Er.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,il,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new pi,Wp=new vt(.5,.5),so=new F,Ri=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],x=r[12],w=r[13],v=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,p-g,P-x).normalize(),s[1].setComponents(c+a,f+h,p+g,P+x).normalize(),s[2].setComponents(c+o,f+u,p+y,P+w).normalize(),s[3].setComponents(c-o,f-u,p-y,P-w).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,P-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,P-v).normalize(),e===Tn)s[5].setComponents(c+l,f+d,p+m,P+v).normalize();else if(e===Vs)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Wp.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new se,Ao=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ci=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bu=new se,zc=new Gr,ro=new pi,ao=new F,es=class extends Ie{constructor(t=new me,e=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Bu.copy(s).invert(),zc.copy(t.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,y=f;g<y;g++){let m=c.getX(g);ao.fromBufferAttribute(u,m),zu(ao,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,y=f;g<y;g++)ao.fromBufferAttribute(u,g),zu(ao,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zu(i,t,e,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<e){let l=new F;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends Ye{constructor(t=[],e=os,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends Ye{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Ye{constructor(t,e,n=zn,s,r,a,o=Ge,l=Ge,c,h=fi,u=1){if(h!==fi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends mi{constructor(t,e=zn,n=os,s,r,a=Ge,o=Ge,l,c=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},we=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(y,m,p,x,w,v,P,T,_,M,C){let A=v/_,D=P/M,R=v/2,N=P/2,I=T/2,k=_+1,G=M+1,z=0,Y=0,H=new F;for(let $=0;$<G;$++){let j=$*D-N;for(let yt=0;yt<k;yt++){let Ft=yt*A-R;H[y]=Ft*x,H[m]=j*w,H[p]=I,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[p]=T>0?1:-1,h.push(H.x,H.y,H.z),u.push(yt/_),u.push(1-$/M),z+=1}}for(let $=0;$<M;$++)for(let j=0;j<_;j++){let yt=d+j+k*$,Ft=d+j+k*($+1),K=d+(j+1)+k*($+1),ft=d+(j+1)+k*$;l.push(yt,Ft,ft),l.push(Ft,K,ft),Y+=6}o.addGroup(f,Y,C),f+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ns=class i extends me{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,y=s+1,m=new F,p=new F;for(let x=0;x<=g;x++){let w=0,v=0,P=0,T=0;if(x<=n){let C=x/n,A=C*Math.PI/2;v=-h-t*Math.cos(A),P=t*Math.sin(A),T=-t*Math.cos(A),w=C*u}else if(x<=n+r){let C=(x-n)/r;v=-h+C*e,P=t,T=0,w=u+C*d}else{let C=(x-n-r)/n,A=C*Math.PI/2;v=h+t*Math.sin(A),P=t*Math.cos(A),T=t*Math.sin(A),w=u+d+C*u}let _=Math.max(0,Math.min(1,w/f)),M=0;x===0?M=.5/s:x===g&&(M=-.5/s);for(let C=0;C<=s;C++){let A=C/s,D=A*Math.PI*2,R=Math.sin(D),N=Math.cos(D);p.x=-P*N,p.y=v,p.z=P*R,o.push(p.x,p.y,p.z),m.set(-P*N,T,P*R),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,_)}if(x>0){let C=(x-1)*y;for(let A=0;A<s;A++){let D=C+A,R=C+A+1,N=x*y+A,I=x*y+A+1;a.push(D,R,N),a.push(R,I,N)}}}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jr=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,p=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function x(){let v=new F,P=new F,T=0,_=(e-t)/n;for(let M=0;M<=r;M++){let C=[],A=M/r,D=A*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,I=N*l+o,k=Math.sin(I),G=Math.cos(I);P.x=D*k,P.y=-A*n+m,P.z=D*G,u.push(P.x,P.y,P.z),v.set(k,_,G).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-A),C.push(g++)}y.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=y[C][M],D=y[C+1][M],R=y[C+1][M+1],N=y[C][M+1];(t>0||C!==0)&&(h.push(A,D,N),T+=3),(e>0||C!==r-1)&&(h.push(D,R,N),T+=3)}c.addGroup(p,T,0),p+=T}function w(v){let P=g,T=new vt,_=new F,M=0,C=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let R=0;R<=s;R++){let I=R/s*l+o,k=Math.cos(I),G=Math.sin(I);_.x=C*G,_.y=m*A,_.z=C*k,u.push(_.x,_.y,_.z),d.push(0,A,0),T.x=k*.5+.5,T.y=G*.5*A+.5,f.push(T.x,T.y),g++}for(let R=0;R<s;R++){let N=P+R,I=D+R;v===!0?h.push(I,I+1,N):h.push(I+1,I,N),M+=3}c.addGroup(p,M,v===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class i extends _n{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let w=new F,v=new F,P=new F;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],v),f(e[T+2],P),l(w,v,P,x)}function l(x,w,v,P){let T=P+1,_=[];for(let M=0;M<=T;M++){_[M]=[];let C=x.clone().lerp(v,M/T),A=w.clone().lerp(v,M/T),D=T-M;for(let R=0;R<=D;R++)R===0&&M===T?_[M][R]=C:_[M][R]=C.clone().lerp(A,R/D)}for(let M=0;M<T;M++)for(let C=0;C<2*(T-M)-1;C++){let A=Math.floor(C/2);C%2===0?(d(_[M][A+1]),d(_[M+1][A]),d(_[M][A])):(d(_[M][A+1]),d(_[M+1][A+1]),d(_[M+1][A]))}}function c(x){let w=new F;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(x),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let x=new F;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let v=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(v,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let w=a[x+0],v=a[x+2],P=a[x+4],T=Math.max(w,v,P),_=Math.min(w,v,P);T>.9&&_<.1&&(w<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,w){let v=x*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function g(){let x=new F,w=new F,v=new F,P=new F,T=new vt,_=new vt,M=new vt;for(let C=0,A=0;C<r.length;C+=9,A+=6){x.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),T.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),P.copy(x).add(w).add(v).divideScalar(3);let D=m(P);y(T,A+0,x,D),y(_,A+2,w,D),y(M,A+4,v,D)}}function y(x,w,v,P){P<0&&x.x===1&&(a[w]=x.x-1),v.x===0&&v.z===0&&(a[w]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Kr=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends Qr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ku=new F,Hu=new F,Ic=new ph,Lc=new ph,Dc=new ph,ss=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),c=Hu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ku),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),Lc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Dc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Dc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Xp(i,t){let e=1-i;return e*e*t}function qp(i,t){return 2*(1-i)*i*t}function Yp(i,t){return i*i*t}function Ar(i,t,e,n){return Xp(i,t)+qp(i,e)+Yp(i,n)}function Zp(i,t){let e=1-i;return e*e*e*t}function Jp(i,t){let e=1-i;return 3*e*e*i*t}function $p(i,t){return 3*(1-i)*i*i*t}function Kp(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return Zp(i,t)+Jp(i,e)+$p(i,n)+Kp(i,s)}var Co=class extends An{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends An{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends An{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends An{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends An{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends An{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y),Ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Gu(o,l.x,c.x,h.x,u.x),Gu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Qp=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:ss,CubicBezierCurve:Co,CubicBezierCurve3:Po,EllipseCurve:Qr,LineCurve:Io,LineCurve3:Lo,QuadraticBezierCurve:Do,QuadraticBezierCurve3:jr,SplineCurve:No});var ta=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gi=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let x=p*d-a;for(let w=0;w<c;w++){let v=w*u-r;g.push(v,-x,0),y.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let w=x+c*p,v=x+c*(p+1),P=x+1+c*(p+1),T=x+1+c*p;f.push(w,v,T),f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $n=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let x=[],w=p/n,v=a+w*o,P=t*Math.cos(v),T=Math.sqrt(t*t-P*P),_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let C=M/e,A=s+C*r;u.x=-T*Math.cos(A),u.y=P,u.z=T*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(C+_,1-w),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let w=h[p][x+1],v=h[p][x],P=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(w,v,T),(p!==n-1||l<Math.PI)&&f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ea=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,g=new F;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(p,x,v),l.push(x,w,v)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var na=class i extends me{constructor(t=new jr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new vt,h=new F,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function y(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),x(),p()}function m(w){h=t.getPointAt(w/e,h);let v=a.normals[w],P=a.binormals[w];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,M=Math.sin(_),C=-Math.cos(_);l.x=C*v.x+M*P.x,l.y=C*v.y+M*P.y,l.z=C*v.z+M*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let v=1;v<=s;v++){let P=(s+1)*(w-1)+(v-1),T=(s+1)*w+(v-1),_=(s+1)*w+v,M=(s+1)*(w-1)+v;g.push(P,T,M),g.push(T,_,M)}}function x(){for(let w=0;w<=e;w++)for(let v=0;v<=s;v++)c.x=w/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vu(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Od={clone:hs,merge:nn},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ia=class extends On{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kn=class extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-n;break;case Bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,l=2*n-e;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*y+.5*g,v=f*m-f*y;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+x*a[c+P]+w*a[l+P]+v*a[u+P];return r}},zo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ko=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*d+g*2,x=u[p],w=u[p+1],v=t*d+g*2,P=h[v],T=h[v+1],_=im(n,e,x,P,s);r[g]=Bd(_,y,w,T,m)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function im(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ep(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Mo;var Ii=class extends xn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Cr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="color";var Vo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="number";var Wo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends xn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Cr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new se,qu=new F,Yu=new F,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new F,co=new qe,Xn=new F,oa=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(lo,co,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new F,Zu=new vt,Ju=new vt,on=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,Ju),e.subVectors(Ju,Zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var la=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends Zo{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,zs=1,Zs=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new on(Bs,zs,t,e);r.layers=this.layers,this.add(r);let a=new on(Bs,zs,t,e);a.layers=this.layers,this.add(a);let o=new on(Bs,zs,t,e);o.layers=this.layers,this.add(o);let l=new on(Bs,zs,t,e);l.layers=this.layers,this.add(l);let c=new on(Bs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jo=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",sm=new RegExp("["+gh+"]","g"),_h="[^"+gh+"]",rm="[^"+gh.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",_h),om=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),hm=new RegExp("^"+am+om+lm+cm+"$"),um=["material","materials","bones","map"],Hc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Hc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var bh=class bh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Gc=bh;function xh(i,t,e,n){let s=dm(n);switch(e){case oh:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case _a:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case dn:case ih:return{byteLength:1,components:1};case Qs:case sh:case kn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case zn:case tl:case Cn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform float backgroundBlurriness;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:_m,alphamap_pars_fragment:xm,alphatest_fragment:ym,alphatest_pars_fragment:vm,aomap_fragment:Mm,aomap_pars_fragment:Sm,batching_pars_vertex:bm,batching_vertex:Em,begin_vertex:Tm,beginnormal_vertex:wm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:Om,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:km,displacementmap_vertex:Hm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:ag,envmap_vertex:$m,fog_vertex:Km,fog_pars_vertex:Qm,fog_fragment:jm,fog_pars_fragment:tg,gradientmap_pars_fragment:eg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:og,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:dg,lights_fragment_begin:fg,lights_fragment_maps:pg,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:vg,map_fragment:Mg,map_pars_fragment:Sg,map_particle_fragment:bg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Ag,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Pg,morphtarget_vertex:Ig,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ng,normal_pars_vertex:Ug,normal_vertex:Fg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Wg,project_vertex:Xg,dithering_fragment:qg,dithering_pars_fragment:Yg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Kg,shadowmap_vertex:Qg,shadowmask_pars_fragment:jg,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:_0,cube_vert:x0,cube_frag:y0,depth_vert:v0,depth_frag:M0,distance_vert:S0,distance_frag:b0,equirect_vert:E0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:N0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:z0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:G0,points_frag:V0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},mt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ti={basic:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:nn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:nn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:nn([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:nn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:nn([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:nn([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:nn([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:nn([mt.lights,mt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ti.physical={uniforms:nn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Bl={r:0,b:0,g:0},Z0=new se,cf=new Ot;cf.set(-1,0,0,0,1,0,0,0,1);function J0(i,t,e,n,s,r){let a=new wt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let v=x.backgroundBlurriness>0;w=t.get(w,v)}return w}function g(x){let w=!1,v=f(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,w){let v=f(w);v&&v.isCubeTexture?(c===void 0&&(c=new ce(new we(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:hs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ie,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ce(new gi(2,2),new Rn({name:"BackgroundMaterial",uniforms:hs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,w){x.getRGB(Bl,mh(i)),e.buffers.color.setClear(Bl.r,Bl.g,Bl.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:y,dispose:p}}function $0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,R,N,I,k){let G=!1,z=u(D,I,N,R);r!==z&&(r=z,c(r.object)),G=f(D,I,N,k),G&&g(D,I,N,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(D,R,N,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,R,N,I){let k=I.wireframe===!0,G=n[R.id];G===void 0&&(G={},n[R.id]=G);let z=D.isInstancedMesh===!0?D.id:0,Y=G[z];Y===void 0&&(Y={},G[z]=Y);let H=Y[N.id];H===void 0&&(H={},Y[N.id]=H);let $=H[k];return $===void 0&&($=d(l()),H[k]=$),$}function d(D){let R=[],N=[],I=[];for(let k=0;k<e;k++)R[k]=0,N[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,R,N,I){let k=r.attributes,G=R.attributes,z=0,Y=N.getAttributes();for(let H in Y)if(Y[H].location>=0){let j=k[H],yt=G[H];if(yt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),j===void 0||j.attribute!==yt||yt&&j.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function g(D,R,N,I){let k={},G=R.attributes,z=0,Y=N.getAttributes();for(let H in Y)if(Y[H].location>=0){let j=G[H];j===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));let yt={};yt.attribute=j,j&&j.data&&(yt.data=j.data),k[H]=yt,z++}r.attributes=k,r.attributesNum=z,r.index=I}function y(){let D=r.newAttributes;for(let R=0,N=D.length;R<N;R++)D[R]=0}function m(D){p(D,0)}function p(D,R){let N=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;N[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),k[D]!==R&&(i.vertexAttribDivisor(D,R),k[D]=R)}function x(){let D=r.newAttributes,R=r.enabledAttributes;for(let N=0,I=R.length;N<I;N++)R[N]!==D[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function w(D,R,N,I,k,G,z){z===!0?i.vertexAttribIPointer(D,R,N,k,G):i.vertexAttribPointer(D,R,N,I,k,G)}function v(D,R,N,I){y();let k=I.attributes,G=N.getAttributes(),z=R.defaultAttributeValues;for(let Y in G){let H=G[Y];if(H.location>=0){let $=k[Y];if($===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let j=$.normalized,yt=$.itemSize,Ft=t.get($);if(Ft===void 0)continue;let K=Ft.buffer,ft=Ft.type,St=Ft.bytesPerElement,It=ft===i.INT||ft===i.UNSIGNED_INT||$.gpuType===tl;if($.isInterleavedBufferAttribute){let _t=$.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Re=$.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Nt=0;Nt<H.locationSize;Nt++)w(H.location+Nt,yt/H.locationSize,ft,j,kt*St,(Re+yt/H.locationSize*Nt)*St,It)}else{if($.isInstancedBufferAttribute){for(let _t=0;_t<H.locationSize;_t++)p(H.location+_t,$.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _t=0;_t<H.locationSize;_t++)m(H.location+_t);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _t=0;_t<H.locationSize;_t++)w(H.location+_t,yt/H.locationSize,ft,j,yt*St,yt/H.locationSize*_t*St,It)}}else if(z!==void 0){let j=z[Y];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}x()}function P(){C();for(let D in n){let R=n[D];for(let N in R){let I=R[N];for(let k in I){let G=I[k];for(let z in G)h(G[z].object),delete G[z];delete I[k]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let N in R){let I=R[N];for(let k in I){let G=I[k];for(let z in G)h(G[z].object),delete G[z];delete I[k]}}delete n[D.id]}function _(D){for(let R in n){let N=n[R];for(let I in N){let k=N[I];if(k[D.id]===void 0)continue;let G=k[D.id];for(let z in G)h(G[z].object),delete G[z];delete k[D.id]}}}function M(D){for(let R in n){let N=n[R],I=D.isInstancedMesh===!0?D.id:0,k=N[I];if(k!==void 0){for(let G in k){let z=k[G];for(let Y in z)h(z[Y].object),delete z[Y];delete k[G]}delete N[I],Object.keys(N).length===0&&delete n[R]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function K0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Cn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,maxSamples:P,samples:T}}function j0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,w=x*4,v=p.clippingState||null;l.value=v,v=h(g,d,w,f);for(let P=0;P!==w;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==y;++w,v+=4)a.copy(u[w]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Sa=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:rs});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=ln),new Zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kd=256,t_=3,e_=20,hf=256,uf=16,n_=3,i_=new F,s_=new wt,kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new ce(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(s_));let m=new Zs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kd,Ld(t))}_fromTexture(t,e){t.mapping===os||t.mapping===Ks?this._setSize(t.image.length===0?kd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hd(t,!1,!1),n=Math.log2(t)-t_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===os||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=a_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Hd(i,t,e){return new Sa(i,{minFilter:_i,generateMipmaps:t,type:kn,colorSpace:Pr,depthBuffer:e})}function ba(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Ze,blending:rs,depthTest:!1,depthWrite:!1})}function r_(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function a_(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function o_(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function Gd(){return ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(){return ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function l_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ko||f===Qo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Sa(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ko||f===Qo,y=f===os||f===Ks;if(g||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new kl(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new kl(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ko?d.mapping=os:f===Qo&&(d.mapping=Ks),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function c_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wr("WebGLRenderer: "+n+" extension not supported."),s}}}function h_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,w=m.count>=65535?zr:Br,v=new w(Math.ceil(x/3)*6,1),P=v.array;if(y!==null){let _=y.array;p=y.version;for(let M=0,C=0;M<x;M+=3){let A=_[M+0],D=_[M+1],R=_[M+2];P[C++]=A,P[C++]=D,P[C++]=D,P[C++]=R,P[C++]=R,P[C++]=A}}else{p=m.version;for(let _=0,M=0;_<x;_+=3){let C=_+0,A=_+1,D=_+2;P[M++]=C,P[M++]=A,P[M++]=A,P[M++]=D,P[M++]=D,P[M++]=C}}v.version=p;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function u_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f_(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let v=o.attributes.position.count*w,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*P*4*u),_=new Nr(T,v,P,u);_.type=Cn,_.needsUpdate=!0;let M=w*4;for(let A=0;A<u;A++){let D=m[A],R=p[A],N=x[A],I=v*P*4*A;for(let k=0;k<D.count;k++){let G=k*M;f===!0&&(s.fromBufferAttribute(D,k),T[I+G+0]=s.x,T[I+G+1]=s.y,T[I+G+2]=s.z,T[I+G+3]=0),g===!0&&(s.fromBufferAttribute(R,k),T[I+G+4]=s.x,T[I+G+5]=s.y,T[I+G+6]=s.z,T[I+G+7]=0),y===!0&&(s.fromBufferAttribute(N,k),T[I+G+8]=s.x,T[I+G+9]=s.y,T[I+G+10]=s.z,T[I+G+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new vt(v,P)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function p_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var m_={[Jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function g_(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new me;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,u),f=new la(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,x=null,w=[],v=!1;this.setSize=function(P,T){a.setSize(P,T),o!==null&&o.setSize(P,T),l!==null&&l.setSize(P,T);for(let _=0;_<w.length;_++){let M=w[_];M.setSize&&M.setSize(P,T)}},this.setEffects=function(P){w=P,v=w.length>0&&w[0].isRenderPass===!0;let T=a.width,_=a.height;w.length>0&&o===null&&(o=new gn(T,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(T,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new mi(T,_),r===!0&&(c.format=xi,c.type=ls)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<w.length;C++){let A=w[C];A.setSize&&A.setSize(T,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(P,T){if(m||P.toneMapping===Qn&&w.length===0)return!1;if(x=T,T!==null){let _=T.width,M=T.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return v===!1&&P.setRenderTarget(a),p=P.toneMapping,P.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(P,T){P.toneMapping=p,m=!0;let _=a,M=o;for(let C=0;C<w.length;C++){let A=w[C];A.enabled!==!1&&(A.render(P,M,_,T),A.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==P.outputColorSpace||y!==P.toneMapping){g=P.outputColorSpace,y=P.toneMapping,u.defines={},Kt.getTransfer(g)===ie&&(u.defines.SRGB_TRANSFER="");let C=m_[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,P.setRenderTarget(x),P.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var df=new Ye,ff=new mi(1,1),pf=new Yr(1),mf=new Nr,gf=new To,_f=new qr,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gl(i,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),Fe(e,n)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Fe(e,n)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),Fe(e,n)}}function E_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=uh,i.needsUpdate=!0),i}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(ff):r=df,e.setTexture2D(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(pf):r=_f,e.setTextureCube(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function F_(i){switch(i){case 5126:return __;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return w_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(i,t){i.uniform1fv(this.addr,t)}function B_(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function z_(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function k_(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V_(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W_(i,t){i.uniform1iv(this.addr,t)}function X_(i,t){i.uniform2iv(this.addr,t)}function q_(i,t){i.uniform3iv(this.addr,t)}function Y_(i,t){i.uniform4iv(this.addr,t)}function Z_(i,t){i.uniform1uiv(this.addr,t)}function J_(i,t){i.uniform2uiv(this.addr,t)}function $_(i,t){i.uniform3uiv(this.addr,t)}function K_(i,t){i.uniform4uiv(this.addr,t)}function Q_(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vl(ff):a=df;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function j_(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gf,r[a])}function tx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vl(pf):a=_f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mf,r[a])}function nx(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return k_;case 35674:return H_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function ix(i,t,e){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jd(e,c===void 0?new wh(o,i,t):new Ah(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Rh(o),Jd(e,u)),e=u}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ix(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sx=37297,rx=0;function ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kd=new Ot;function ox(i){Kt._getMatrix(Kd,Kt.workingColorSpace,i);let t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ax(i.getShaderSource(t),o)}else return r}function lx(i,t){let e=ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[Jc]:"Linear",[$c]:"Reinhard",[Kc]:"Cineon",[Qc]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function hx(i,t){let e=cx[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new F;function ux(){Kt.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function jd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(mx,gx)}function gx(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(_x,xx)}function xx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yx={[ha]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function vx(i){return yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[Ks]:"ENVMAP_MODE_REFRACTION"};function Sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bx={[ua]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function Ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bx[i.combine]||"ENVMAP_BLENDING_NONE"}function Tx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(e),u=Ex(e),d=dx(e),f=fx(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ma).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(y=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,lx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Ch(a),a=jd(a,e),a=tf(a,e),o=Ch(o),o=jd(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+y+a,w=p+m+o,v=$d(s,s.VERTEX_SHADER,x),P=$d(s,s.FRAGMENT_SHADER,w);s.attachShader(g,v),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(P)||"",I=D.trim(),k=R.trim(),G=N.trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,P);else{let H=Qd(s,v,"vertex"),$=Qd(s,P,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+$)}else I!==""?Dt("WebGLProgram: Program Info Log:",I):(k===""||G==="")&&(Y=!1);Y&&(A.diagnostics={runnable:z,programLog:I,vertexShader:{log:k,prefix:y},fragmentShader:{log:G,prefix:m}})}s.deleteShader(v),s.deleteShader(P),_=new js(s,g),M=px(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,sx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=P,this}var wx=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=wx++,this.code=t,this.usedTimes=0}};function Ax(i){return i===Ni||i===_a||i===xa}function Rx(i,t,e,n,s,r){let a=new Ur,o=new Ph,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,C,A,D,R){let N=A.fog,I=D.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||k,G),Y=d[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=$!==void 0?$.length:0,yt=0;I.morphAttributes.position!==void 0&&(yt=1),I.morphAttributes.normal!==void 0&&(yt=2),I.morphAttributes.color!==void 0&&(yt=3);let Ft,K,ft,St;if(Y){let pt=ti[Y];Ft=pt.vertexShader,K=pt.fragmentShader}else{Ft=_.vertexShader,K=_.fragmentShader;let pt=o.getVertexShaderStage(_),ae=o.getFragmentShaderStage(_);o.update(_,pt,ae),ft=pt.id,St=ae.id}let It=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,Nt=!!_.map,re=!!_.matcap,oe=!!z,Zt=oe&&z.isPMREMTexture===!0,Ve=!!_.aoMap,De=!!_.lightMap,un=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,Wn=!!_.displacementMap,Be=!!_.emissiveMap,vn=!!_.metalnessMap,Mn=!!_.roughnessMap,Sn=_.anisotropy>0,B=_.clearcoat>0,bn=_.diffuseRoughness>0,ge=_.dispersion>0,_e=_.retroreflectivity>0,dt=_.iridescence>0,Ne=_.sheen>0,Lt=_.transmission>0,Bt=Sn&&!!_.anisotropyMap,L=B&&!!_.clearcoatMap,b=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,nt=bn&&!!_.diffuseRoughnessMap,et=dt&&!!_.iridescenceMap,rt=dt&&!!_.iridescenceThicknessMap,ht=Ne&&!!_.sheenColorMap,J=Ne&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ot=!!_.specularColorMap,U=!!_.specularIntensityMap,tt=Lt&&!!_.transmissionMap,Z=Lt&&!!_.thicknessMap,lt=!!_.gradientMap,st=!!_.alphaMap,at=_.alphaTest>0,At=!!_.alphaHash,Vt=!!_.extensions,it=Qn;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(it=i.toneMapping);let Ct=Zt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Gt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:K,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:re,envMap:oe,envMapMode:oe&&z.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Ct.length-1:null,envMapSize:Zt?Ct[0].width:null,aoMap:Ve,lightMap:De,bumpMap:un,normalMap:ve,displacementMap:Wn,emissiveMap:Be,normalMapObjectSpace:ve&&_.normalMapType===Md,normalMapTangentSpace:ve&&_.normalMapType===ya,packedNormalMap:ve&&_.normalMapType===ya&&Ax(_.normalMap.format),metalnessMap:vn,roughnessMap:Mn,anisotropy:Sn,anisotropyMap:Bt,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:bn,diffuseRoughnessMap:nt,dispersion:ge,retroreflection:_e,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:rt,sheen:Ne,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ot,specularIntensityMap:U,transmission:Lt,transmissionMap:tt,thicknessMap:Z,gradientMap:lt,opaque:_.transparent===!1&&_.blending===$s&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:at,alphaHash:At,combine:_.combine,mapUv:Nt&&f(_.map.channel),aoMapUv:Ve&&f(_.aoMap.channel),lightMapUv:De&&f(_.lightMap.channel),bumpMapUv:un&&f(_.bumpMap.channel),normalMapUv:ve&&f(_.normalMap.channel),displacementMapUv:Wn&&f(_.displacementMap.channel),emissiveMapUv:Be&&f(_.emissiveMap.channel),metalnessMapUv:vn&&f(_.metalnessMap.channel),roughnessMapUv:Mn&&f(_.roughnessMap.channel),anisotropyMapUv:Bt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:ot&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:tt&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:st&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||Sn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Nt||st),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:yt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let M=d[_.type],C;if(M){let A=ti[M];C=Od.clone(A.uniforms)}else C=_.uniforms;return C}function w(_,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Tx(i,M,_,s),c.push(C),h.set(M,C)),C}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function P(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:w,releaseProgram:v,releaseShaderCache:P,programs:c,dispose:T}}function Cx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,m,p){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=m,x.group=p),t++,x}function l(d,f,g,y,m,p,x){x.reversedDepth===!0&&(m=-m);let w=o(d,f,g,y,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(d,f,g,y,m,p){let x=o(d,f,g,y,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||Px),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rf,i.set(n,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new wt};break;case"SpotLight":e={position:new F,direction:new F,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function Ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){let t=new Lx,e=Dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,x=0,w=0,v=0,P=0,T=0,_=0,M=0,C=0,A=0;c.sort(Ux);for(let R=0,N=c.length;R<N;R++){let I=c[R],k=I.color,G=I.intensity,z=I.distance,Y=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ni?Y=I.shadow.map.texture:Y=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*G,u+=k.g*G,d+=k.b*G;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],G);A++}else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=Y;let yt=$.getViewportCount();for(let Ft=0;Ft<yt;Ft++)n.sunShadowMatrix[y+Ft]=$.getMatrix(Ft),n.sunShadowCascade[y+Ft]=$._cascadeData[Ft];y+=yt,g++}n.sun[f]=H,f++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=I.shadow.matrix,P++}n.directional[m]=H,m++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(k).multiplyScalar(G),H.distance=z,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let $=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,$.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=$.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=Y,_++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(k).multiplyScalar(G),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=H,w++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let $=I.shadow,j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=H,p++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(G),H.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[v]=H,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==x||D.rectAreaLength!==w||D.hemiLength!==v||D.numSunShadows!==g||D.numDirectionalShadows!==P||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=w,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=x,D.rectAreaLength=w,D.hemiLength=v,D.numSunShadows=g,D.numDirectionalShadows=P,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=A,n.version=Nx++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let v=c[x];if(v.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),d++}else if(v.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(v.width*.5,0,0),P.halfHeight.set(0,v.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function af(i){let t=new Fx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new af(i),t.set(s,[o])):r>=a.length?(o=new af(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`,kx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Hx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],of=new se,va=new F,Th=new F;function Gx(i,t,e){let n=new Ri,s=new vt,r=new vt,a=new xe,o=new Fo,l=new Oo,c={},h=e.maxTextureSize,u={[Di]:Ze,[Ze]:Di,[Le]:Le},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(T,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Qu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(rs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=p!==this.type;N&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=T.length;I<k;I++){let G=T[I],z=G.shadow;if(z===void 0){Dt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Js){if(G.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:Ni,type:kn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new mi(s.x,s.y,Cn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge}else G.isPointLight?(z.map=new Sa(s.x),z.map.depthTexture=new Yr(s.x,zn)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new mi(s.x,s.y,zn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=fi,this.type===ha?(z.map.depthTexture.compareFunction=H?hh:ch,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,M);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let yt=0;yt<$;yt++){let Ft=z.getCamera(yt);if(G.isPointLight){let K=z.camera,ft=z.matrix,St=G.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),va.setFromMatrixPosition(G.matrixWorld),K.position.copy(va),Th.copy(K.position),Th.add(kx[yt]),K.up.copy(Hx[yt]),K.lookAt(Th),K.updateMatrixWorld(),ft.makeTranslation(-va.x,-va.y,-va.z),of.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(of,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a)}n=z.getFrustum(yt),v(_,M,Ft,G,j,this.type)}z.isPointLightShadow!==!0&&this.type===Js&&x(z,M),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,D)};function x(T,_){let M=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(s.x,s.y,{format:Ni,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,f,y,null)}function w(T,_,M,C){let A=null,D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=A.uuid,N=_.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let k=I[N];k===void 0&&(k=A.clone(),I[N]=k,_.addEventListener("dispose",P)),A=k}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Js?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=i.properties.get(A);R.light=M}return A}function v(T,_,M,C,A,D){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Js)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let I=t.update(T),k=T.material;if(Array.isArray(k)){let G=I.groups;for(let z=0,Y=G.length;z<Y;z++){let H=G[z],$=k[H.materialIndex];if($&&$.visible){let j=w(T,$,C,D);T.onBeforeShadow(i,T,_,M,I,j,H),i.renderBufferDirect(M,null,I,j,T,H),T.onAfterShadow(i,T,_,M,I,j,H)}}}else if(k.visible){let G=w(T,k,C,D);T.onBeforeShadow(i,T,_,M,I,G,null),i.renderBufferDirect(M,null,I,G,T,null),T.onAfterShadow(i,T,_,M,I,G,null)}}let N=T.children;for(let I=0,k=N.length;I<k;I++)v(N[I],_,M,C,A,D)}function P(T){T.target.removeEventListener("dispose",P);for(let M in c){let C=c[M],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Vx(i,t){function e(){let U=!1,tt=new xe,Z=null,lt=new xe(0,0,0,0);return{setMask:function(st){Z!==st&&!U&&(i.colorMask(st,st,st,st),Z=st)},setLocked:function(st){U=st},setClear:function(st,at,At,Vt,it){it===!0&&(st*=Vt,at*=Vt,At*=Vt),tt.set(st,at,At,Vt),lt.equals(tt)===!1&&(i.clearColor(st,at,At,Vt),lt.copy(tt))},reset:function(){U=!1,Z=null,lt.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,Z=null,lt=null,st=null;return{setReversed:function(at){if(tt!==at){let At=t.get("EXT_clip_control");at?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),tt=at;let Vt=st;st=null,this.setClear(Vt)}},getReversed:function(){return tt},setTest:function(at){at?_t(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(at){Z!==at&&!U&&(i.depthMask(at),Z=at)},setFunc:function(at){if(tt&&(at=Id[at]),lt!==at){switch(at){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=at}},setLocked:function(at){U=at},setClear:function(at){st!==at&&(st=at,tt&&(at=1-at),i.clearDepth(at))},reset:function(){U=!1,Z=null,lt=null,st=null,tt=!1}}}function s(){let U=!1,tt=null,Z=null,lt=null,st=null,at=null,At=null,Vt=null,it=null;return{setTest:function(Ct){U||(Ct?_t(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Ct){tt!==Ct&&!U&&(i.stencilMask(Ct),tt=Ct)},setFunc:function(Ct,Gt,pt){(Z!==Ct||lt!==Gt||st!==pt)&&(i.stencilFunc(Ct,Gt,pt),Z=Ct,lt=Gt,st=pt)},setOp:function(Ct,Gt,pt){(at!==Ct||At!==Gt||Vt!==pt)&&(i.stencilOp(Ct,Gt,pt),at=Ct,At=Gt,Vt=pt)},setLocked:function(Ct){U=Ct},setClear:function(Ct){it!==Ct&&(i.clearStencil(Ct),it=Ct)},reset:function(){U=!1,tt=null,Z=null,lt=null,st=null,at=null,At=null,Vt=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,x=null,w=null,v=null,P=null,T=null,_=null,M=new wt(0,0,0),C=0,A=!1,D=null,R=null,N=null,I=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Y>=2);let $=null,j={},yt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),K=new xe().fromArray(yt),ft=new xe().fromArray(Ft);function St(U,tt,Z,lt){let st=new Uint8Array(4),at=i.createTexture();i.bindTexture(U,at),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<Z;At++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(tt+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return at}let It={};It[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Hs),un(!1),ve(Vc),_t(i.CULL_FACE),Ve(rs);function _t(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Re(U,tt){return d[U]!==tt?(i.bindFramebuffer(U,tt),d[U]=tt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Nt(U,tt){let Z=g,lt=!1;if(U){Z=f.get(tt),Z===void 0&&(Z=[],f.set(tt,Z));let st=U.textures;if(Z.length!==st.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let at=0,At=st.length;at<At;at++)Z[at]=i.COLOR_ATTACHMENT0+at;Z.length=st.length,lt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,lt=!0);lt&&i.drawBuffers(Z)}function re(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let oe={[as]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};oe[nd]=i.MIN,oe[id]=i.MAX;let Zt={[sd]:i.ZERO,[rd]:i.ONE,[ad]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(U,tt,Z,lt,st,at,At,Vt,it,Ct){if(U===rs){m===!0&&(kt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),U!==ju){if(U!==p||Ct!==A){if((x!==as||P!==as)&&(i.blendEquation(i.FUNC_ADD),x=as,P=as),Ct)switch(U){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",U);break}else switch(U){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",U);break}w=null,v=null,T=null,_=null,M.set(0,0,0),C=0,p=U,A=Ct}return}st=st||tt,at=at||Z,At=At||lt,(tt!==x||st!==P)&&(i.blendEquationSeparate(oe[tt],oe[st]),x=tt,P=st),(Z!==w||lt!==v||at!==T||At!==_)&&(i.blendFuncSeparate(Zt[Z],Zt[lt],Zt[at],Zt[At]),w=Z,v=lt,T=at,_=At),(Vt.equals(M)===!1||it!==C)&&(i.blendColor(Vt.r,Vt.g,Vt.b,it),M.copy(Vt),C=it),p=U,A=!1}function De(U,tt){U.side===Le?kt(i.CULL_FACE):_t(i.CULL_FACE);let Z=U.side===Ze;tt&&(Z=!Z),un(Z),U.blending===$s&&U.transparent===!1?Ve(rs):Ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let lt=U.stencilWrite;o.setTest(lt),lt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function un(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function ve(U){U!==$u?(_t(i.CULL_FACE),U!==R&&(U===Vc?i.cullFace(i.BACK):U===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),R=U}function Wn(U){U!==N&&(z&&i.lineWidth(U),N=U)}function Be(U,tt,Z){U?(_t(i.POLYGON_OFFSET_FILL),(I!==tt||k!==Z)&&(I=tt,k=Z,a.getReversed()&&(tt=-tt,Z=-Z),i.polygonOffset(tt,Z))):kt(i.POLYGON_OFFSET_FILL)}function vn(U){U?_t(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Mn(U){U===void 0&&(U=i.TEXTURE0+G-1),$!==U&&(i.activeTexture(U),$=U)}function Sn(U,tt,Z){Z===void 0&&($===null?Z=i.TEXTURE0+G-1:Z=$);let lt=j[Z];lt===void 0&&(lt={type:void 0,texture:void 0},j[Z]=lt),(lt.type!==U||lt.texture!==tt)&&($!==Z&&(i.activeTexture(Z),$=Z),i.bindTexture(U,tt||It[U]),lt.type=U,lt.texture=tt)}function B(){let U=j[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function bn(){try{i.compressedTexImage2D(...arguments)}catch(U){Ut("WebGLState:",U)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(U){Ut("WebGLState:",U)}}function _e(){try{i.texSubImage2D(...arguments)}catch(U){Ut("WebGLState:",U)}}function dt(){try{i.texSubImage3D(...arguments)}catch(U){Ut("WebGLState:",U)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ut("WebGLState:",U)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ut("WebGLState:",U)}}function Bt(){try{i.texStorage2D(...arguments)}catch(U){Ut("WebGLState:",U)}}function L(){try{i.texStorage3D(...arguments)}catch(U){Ut("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){Ut("WebGLState:",U)}}function W(){try{i.texImage3D(...arguments)}catch(U){Ut("WebGLState:",U)}}function nt(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function et(U,tt){u[U]!==tt&&(i.pixelStorei(U,tt),u[U]=tt)}function rt(U){K.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function ht(U){ft.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ft.copy(U))}function J(U,tt){let Z=c.get(tt);Z===void 0&&(Z=new WeakMap,c.set(tt,Z));let lt=Z.get(U);lt===void 0&&(lt=i.getUniformBlockIndex(tt,U.name),i.uniformBlockBinding(tt,lt,lt),Z.set(U,lt))}function Q(U,tt,Z){let st=c.get(tt).get(U);l[st]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,Z),l[st]=Z)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},d={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,x=null,w=null,v=null,P=null,T=null,_=null,M=new wt(0,0,0),C=0,A=!1,D=null,R=null,N=null,I=null,k=null,K.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:kt,bindFramebuffer:Re,drawBuffers:Nt,useProgram:re,setBlending:Ve,setMaterial:De,setFlipSided:un,setCullFace:ve,setLineWidth:Wn,setPolygonOffset:Be,setScissorTest:vn,activeTexture:Mn,bindTexture:Sn,unbindTexture:B,compressedTexImage2D:bn,compressedTexImage3D:ge,texImage2D:b,texImage3D:W,pixelStorei:et,getParameter:nt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Bt,texStorage3D:L,texSubImage2D:_e,texSubImage3D:dt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Lt,scissor:rt,viewport:ht,reset:ot}}function Wx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,b){return m?new OffscreenCanvas(L,b):Lr("canvas")}function x(L,b,W){let nt=1,et=Bt(L);if((et.width>W||et.height>W)&&(nt=W/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let rt=Math.floor(nt*et.width),ht=Math.floor(nt*et.height);d===void 0&&(d=p(rt,ht));let J=b?p(rt,ht):d;return J.width=rt,J.height=ht,J.getContext("2d").drawImage(L,0,0,rt,ht),Dt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+rt+"x"+ht+")."),J}else return"data"in L&&Dt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function w(L){return L.generateMipmaps}function v(L){i.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,b,W,nt,et,rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),W===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),b===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),W===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),W===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let Q=rt?Ir:Kt.getTransfer(et);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Q===ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),W===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(L,b){let W;return L?b===null||b===zn||b===ls?W=i.DEPTH24_STENCIL8:b===Cn?W=i.DEPTH32F_STENCIL8:b===Qs&&(W=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===ls?W=i.DEPTH_COMPONENT24:b===Cn?W=i.DEPTH_COMPONENT32F:b===Qs&&(W=i.DEPTH_COMPONENT16),W}function M(L,b){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ge&&L.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function C(L){let b=new WeakRef(L);n.get(L).__ref=b,g.add(b),y.register(L,b,b)}function A(L){let b=n.get(L).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function D(L){N(L.target)}function R(L){I(L.target)}function N(L){L.removeEventListener("dispose",D),A(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function I(L){L.removeEventListener("dispose",R),A(L),Y(L)}function k(){for(let L of g){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):N(b))}g.clear(),u.clear()}function G(L){let b=n.get(L);if(b.__webglInit===void 0)return;let W=L.source,nt=f.get(W);if(nt){let et=nt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(L),Object.keys(nt).length===0&&f.delete(W)}n.remove(L)}function z(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let W=L.source,nt=f.get(W);delete nt[b.__cacheKey],a.memory.textures--}function Y(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&N(W),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let rt=0;rt<b.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=L.textures;for(let et=0,rt=nt.length;et<rt;et++){let ht=n.get(nt[et]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(nt[et])}n.remove(L)}let H=0;function $(){H=0}function j(){return H}function yt(L){H=L}function Ft(){let L=H;return L>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function K(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ft(L,b){let W=n.get(L);if(L.isVideoTexture&&Ne(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let nt=L.image;if(nt===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(W,L,b);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function St(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){De(W,L,b);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function It(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){De(W,L,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function _t(L,b){let W=n.get(L);if(L.version>0&&W.__version!==L.version){un(W,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let kt={[Gs]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},Re={[Ge]:i.NEAREST,[yd]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Nt={[bd]:i.NEVER,[uh]:i.ALWAYS,[Ed]:i.LESS,[ch]:i.LEQUAL,[Td]:i.EQUAL,[hh]:i.GEQUAL,[wd]:i.GREATER,[Ad]:i.NOTEQUAL};function re(L,b){if(b.type===Cn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===jo||b.magFilter===da||b.magFilter===_i||b.minFilter===ln||b.minFilter===jo||b.minFilter===da||b.minFilter===_i)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,kt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,kt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,kt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Re[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Re[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ge||b.minFilter!==da&&b.minFilter!==_i||b.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function oe(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",D),C(b));let nt=b.source,et=f.get(nt);et===void 0&&(et={},f.set(nt,et));let rt=K(b);if(rt!==L.__cacheKey){et[rt]===void 0&&(et[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[rt].usedTimes++;let ht=et[L.__cacheKey];ht!==void 0&&(et[L.__cacheKey].usedTimes--,ht.usedTimes===0&&z(b)),L.__cacheKey=rt,L.__webglTexture=et[rt].texture}return W}function Zt(L,b,W){return Math.floor(Math.floor(L/W)/b)}function Ve(L,b,W,nt){let rt=L.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,nt,b.data);else{rt.sort((U,tt)=>U.start-tt.start);let ht=0;for(let U=1;U<rt.length;U++){let tt=rt[ht],Z=rt[U],lt=tt.start+tt.count,st=Zt(Z.start,b.width,4),at=Zt(tt.start,b.width,4);Z.start<=lt+1&&st===at&&Zt(Z.start+Z.count-1,b.width,4)===st?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++ht,rt[ht]=Z)}rt.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,tt=rt.length;U<tt;U++){let Z=rt[U],lt=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),at=lt%b.width,At=Math.floor(lt/b.width),Vt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,at,At,Vt,it,W,nt,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function De(L,b,W){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let et=oe(L,b),rt=b.source;e.bindTexture(nt,L.__webglTexture,i.TEXTURE0+W);let ht=n.get(rt);if(rt.version!==ht.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let it=Kt.getPrimaries(Kt.workingColorSpace),Ct=b.colorSpace===yi?null:Kt.getPrimaries(b.colorSpace),Gt=b.colorSpace===yi||it===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=x(b.image,!1,s.maxTextureSize);Q=Lt(b,Q);let ot=r.convert(b.format,b.colorSpace),U=r.convert(b.type),tt=T(b.internalFormat,ot,U,b.normalized,b.colorSpace,b.isVideoTexture);re(nt,b);let Z,lt=b.mipmaps,st=b.isVideoTexture!==!0,at=ht.__version===void 0||et===!0,At=rt.dataReady,Vt=M(b,Q);if(b.isDepthTexture)tt=_(b.format===xi,b.type),at&&(st?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,ot,U,null));else if(b.isDataTexture)if(lt.length>0){st&&at&&e.texStorage2D(i.TEXTURE_2D,Vt,tt,lt[0].width,lt[0].height);for(let it=0,Ct=lt.length;it<Ct;it++)Z=lt[it],st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ot,U,Z.data):e.texImage2D(i.TEXTURE_2D,it,tt,Z.width,Z.height,0,ot,U,Z.data);b.generateMipmaps=!1}else st?(at&&e.texStorage2D(i.TEXTURE_2D,Vt,tt,Q.width,Q.height),At&&Ve(b,Q,ot,U)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,ot,U,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,tt,lt[0].width,lt[0].height,Q.depth);for(let it=0,Ct=lt.length;it<Ct;it++)if(Z=lt[it],b.format!==Hn)if(ot!==null)if(st){if(At)if(b.layerUpdates.size>0){let Gt=xh(Z.width,Z.height,b.format,b.type);for(let pt of b.layerUpdates){let ae=Z.data.subarray(pt*Gt/Z.data.BYTES_PER_ELEMENT,(pt+1)*Gt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,pt,Z.width,Z.height,1,ot,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,ot,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,tt,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,ot,U,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,tt,Z.width,Z.height,Q.depth,0,ot,U,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&at&&e.texStorage2D(i.TEXTURE_2D,Vt,tt,lt[0].width,lt[0].height);for(let it=0,Ct=lt.length;it<Ct;it++)Z=lt[it],b.format!==Hn?ot!==null?st?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,tt,Z.width,Z.height,0,Z.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ot,U,Z.data):e.texImage2D(i.TEXTURE_2D,it,tt,Z.width,Z.height,0,ot,U,Z.data)}else if(b.isDataArrayTexture)if(st){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,tt,Q.width,Q.height,Q.depth),At)if(b.layerUpdates.size>0){let it=xh(Q.width,Q.height,b.format,b.type);for(let Ct of b.layerUpdates){let Gt=Q.data.subarray(Ct*it/Q.data.BYTES_PER_ELEMENT,(Ct+1)*it/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,Q.width,Q.height,1,ot,U,Gt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ot,U,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ot,U,Q.data);else if(b.isData3DTexture)st?(at&&e.texStorage3D(i.TEXTURE_3D,Vt,tt,Q.width,Q.height,Q.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ot,U,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ot,U,Q.data);else if(b.isFramebufferTexture){if(at)if(st)e.texStorage2D(i.TEXTURE_2D,Vt,tt,Q.width,Q.height);else{let it=Q.width,Ct=Q.height;for(let Gt=0;Gt<Vt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,tt,it,Ct,0,ot,U,null),it>>=1,Ct>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Q.parentNode!==it){it.appendChild(Q),u.add(b),it.onpaint=Ct=>{let Gt=Ct.changedElements;for(let pt of u)Gt.includes(pt.image)&&(pt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Gt=i.RGBA,pt=i.RGBA,ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Gt,pt,ae,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(st&&at){let it=Bt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,tt,it.width,it.height)}for(let it=0,Ct=lt.length;it<Ct;it++)Z=lt[it],st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ot,U,Z):e.texImage2D(i.TEXTURE_2D,it,tt,ot,U,Z);b.generateMipmaps=!1}else if(st){if(at){let it=Bt(Q);e.texStorage2D(i.TEXTURE_2D,Vt,tt,it.width,it.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,U,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,ot,U,Q);w(b)&&b.mipmapsAutoUpdate===!0&&v(nt),ht.__version=rt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function un(L,b,W){if(b.image.length!==6)return;let nt=oe(L,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let rt=n.get(et);if(et.version!==rt.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let ht=Kt.getPrimaries(Kt.workingColorSpace),J=b.colorSpace===yi?null:Kt.getPrimaries(b.colorSpace),Q=b.colorSpace===yi||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ot=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let pt=0;pt<6;pt++)!ot&&!U?tt[pt]=x(b.image[pt],!0,s.maxCubemapSize):tt[pt]=U?b.image[pt].image:b.image[pt],tt[pt]=Lt(b,tt[pt]);let Z=tt[0],lt=r.convert(b.format,b.colorSpace),st=r.convert(b.type),at=T(b.internalFormat,lt,st,b.normalized,b.colorSpace),At=b.isVideoTexture!==!0,Vt=rt.__version===void 0||nt===!0,it=et.dataReady,Ct=M(b,Z);re(i.TEXTURE_CUBE_MAP,b);let Gt;if(b.isDepthTexture){if(at=_(b.format===xi,b.type),Vt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,Z.width,Z.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,at,Z.width,Z.height,0,lt,st,null)}else if(ot){At&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,at,Z.width,Z.height);for(let pt=0;pt<6;pt++){Gt=tt[pt].mipmaps;for(let ae=0;ae<Gt.length;ae++){let ze=Gt[ae];b.format!==Hn?lt!==null?At?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,0,0,ze.width,ze.height,lt,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,at,ze.width,ze.height,0,ze.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,0,0,ze.width,ze.height,lt,st,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae,at,ze.width,ze.height,0,lt,st,ze.data)}}}else{if(Gt=b.mipmaps,At&&Vt){Gt.length>0&&Ct++;let pt=Bt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,at,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(U){At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,tt[pt].width,tt[pt].height,lt,st,tt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,at,tt[pt].width,tt[pt].height,0,lt,st,tt[pt].data);for(let ae=0;ae<Gt.length;ae++){let Mi=Gt[ae].image[pt].image;At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,0,0,Mi.width,Mi.height,lt,st,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,at,Mi.width,Mi.height,0,lt,st,Mi.data)}}else{At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,lt,st,tt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,at,lt,st,tt[pt]);for(let ae=0;ae<Gt.length;ae++){let ze=Gt[ae];At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,0,0,lt,st,ze.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ae+1,at,lt,st,ze.image[pt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),rt.__version=et.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ve(L,b,W,nt,et,rt){let ht=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=T(W.internalFormat,ht,J,W.normalized,W.colorSpace),ot=n.get(b),U=n.get(W);if(U.__renderTarget=b,!ot.__hasExternalTextures){let tt=Math.max(1,b.width>>rt),Z=Math.max(1,b.height>>rt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,rt,Q,tt,Z,b.depth,0,ht,J,null):e.texImage2D(et,rt,Q,tt,Z,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,et,U.__webglTexture,0,_e(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,et,U.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(L,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let nt=b.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,rt=_(b.stencilBuffer,et),ht=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),rt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,L)}else{let nt=b.textures;for(let et=0;et<nt.length;et++){let rt=nt[et],ht=r.convert(rt.format,rt.colorSpace),J=r.convert(rt.type),Q=T(rt.internalFormat,ht,J,rt.normalized,rt.colorSpace);dt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),Q,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(L,b,W){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(b.depthTexture);et.__renderTarget=b;let rt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||rt.width!==b.width||rt.height!==b.height)&&(rt.width=b.width,rt.height=b.height,b.depthTexture.needsUpdate=!0),nt?_t(b.depthTexture,0):ft(b.depthTexture,0);let ht=et.__webglTexture,J=_e(b),Q=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ot=b.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===fi)dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ht,0);else if(b.depthTexture.format===xi)dt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vn(L){let b=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=nt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Be(b.__webglFramebuffer[nt],L,nt);else L.texture.mipmaps.length>0?Be(b.__webglFramebuffer[0],L,0):Be(b.__webglFramebuffer,L,0);else if(W){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),Wn(b.__webglDepthbuffer[nt],L,!1);else{let et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Wn(b.__webglDepthbuffer,L,!1);else{let et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(L,b,W){let nt=n.get(L);b!==void 0&&ve(nt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&vn(L)}function Sn(L){let b=L.texture,W=n.get(L),nt=n.get(b);L.addEventListener("dispose",R),C(L);let et=L.textures,rt=L.isWebGLCubeRenderTarget===!0,ht=et.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,a.memory.textures++),rt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,Q=et.length;J<Q;J++){let ot=n.get(et[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&dt(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let Q=et[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let ot=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),tt=T(Q.internalFormat,ot,U,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),Z=_e(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,tt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Wn(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),re(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ve(W.__webglFramebuffer[J][Q],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ve(W.__webglFramebuffer[J],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,Q=et.length;J<Q;J++){let ot=et[J],U=n.get(ot),tt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),re(tt,ot),ve(W.__webglFramebuffer,L,ot,i.COLOR_ATTACHMENT0+J,tt,0),w(ot)&&v(tt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),re(J,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ve(W.__webglFramebuffer[Q],L,b,i.COLOR_ATTACHMENT0,J,Q);else ve(W.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,J,0);w(b)?v(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&vn(L)}function B(L){let b=L.textures;for(let W=0,nt=b.length;W<nt;W++){let et=b[W];if(w(et)&&et.mipmapsAutoUpdate===!0){let rt=P(L),ht=n.get(et).__webglTexture;e.bindTexture(rt,ht),v(rt),e.unbindTexture()}}}let bn=[];function ge(L){if(L.samples>0){if(dt(L)===!1){let b=L.textures,W=L.width,nt=L.height,et=i.COLOR_BUFFER_BIT,rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(L),J=b.length>1;if(J)for(let ot=0;ot<b.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<b.length;ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let U=n.get(b[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,et,i.NEAREST),l===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+ot),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&bn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<b.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let U=n.get(b[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(L){return Math.min(s.maxSamples,L.samples)}function dt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Lt(L,b){let W=L.colorSpace,nt=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Pr&&W!==yi&&(Kt.getTransfer(W)===ie?(nt!==Hn||et!==dn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",W)),b}function Bt(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=yt,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=It,this.setTextureCube=_t,this.rebindTextures=Mn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=vn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=dt,this.dispose=k}function Xx(i,t){function e(n,s=yi){let r,a=Kt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===Hn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===_a||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===El||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===xa||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",m=new Lh,p={},x=e.getContextAttributes(),w=null,v=null,P=[],T=[],_=new vt,M=null,C=null,A=new on;A.viewport=new xe;let D=new on;D.viewport=new xe;let R=[A,D],N=new Jo,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ft=P[K];return ft===void 0&&(ft=new qs,P[K]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(K){let ft=P[K];return ft===void 0&&(ft=new qs,P[K]=ft),ft.getGripSpace()},this.getHand=function(K){let ft=P[K];return ft===void 0&&(ft=new qs,P[K]=ft),ft.getHandSpace()};function G(K){let ft=T.indexOf(K.inputSource);if(ft===-1)return;let St=P[ft];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<P.length;K++){let ft=T[K];ft!==null&&(T[K]=null,P[K].disconnect(ft))}I=null,k=null,m.reset();for(let K in p)delete p[K];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,v=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,It=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?xi:fi,It=x.stencil?ls:zn);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new gn(d.textureWidth,d.textureHeight,{format:Hn,type:dn,depthTexture:new mi(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new gn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let ft=0;ft<K.removed.length;ft++){let St=K.removed[ft],It=T.indexOf(St);It>=0&&(T[It]=null,P[It].disconnect(St))}for(let ft=0;ft<K.added.length;ft++){let St=K.added[ft],It=T.indexOf(St);if(It===-1){for(let kt=0;kt<P.length;kt++)if(kt>=T.length){T.push(St),It=kt;break}else if(T[kt]===null){T[kt]=St,It=kt;break}if(It===-1)break}let _t=P[It];_t&&_t.connect(St)}}function H(K,ft){ft===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ft.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ft=K.near,St=K.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=D.near=A.near=ft,N.far=D.far=A.far=St,(I!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,k=N.far),N.layers.mask=K.layers.mask|6,A.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let It=K.parent,_t=N.cameras;H(N,It);for(let kt=0;kt<_t.length;kt++)H(_t[kt],It);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),$(K,N,It)};function $(K,ft,St){St===null?K.matrix.copy(ft.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(ft.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ft.projectionMatrix),K.projectionMatrixInverse.copy(ft.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=So*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let j=null;function yt(K,ft){if(h=ft.getViewerPose(c||a),g=ft,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let It=!1;St.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Nt=0;Nt<St.length;Nt++){let re=St[Nt],oe=null;if(f!==null)oe=f.getViewport(re);else{let Ve=u.getViewSubImage(d,re);oe=Ve.viewport,Nt===0&&(t.setRenderTargetTextures(v,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(v))}let Zt=R[Nt];Zt===void 0&&(Zt=new on,Zt.layers.enable(Nt),Zt.viewport=new xe,R[Nt]=Zt),Zt.matrix.fromArray(re.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(re.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(oe.x,oe.y,oe.width,oe.height),Nt===0&&(N.matrix.copy(Zt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(Zt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Nt=u.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<St.length;Nt++){let re=St[Nt].camera;if(re){let oe=p[re];oe||(oe=new Zr,p[re]=oe);let Zt=u.getCameraImage(re);oe.sourceTexture=Zt}}}}for(let St=0;St<P.length;St++){let It=T[St],_t=P[St];It!==null&&_t!==void 0&&_t.update(It,ft,c||a)}j&&j(K,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let Ft=new lf;Ft.setAnimationLoop(yt),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},Zx=new se,xf=new Ot;xf.set(-1,0,0,0,1,0,0,0,1);function Jx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),w=x.envMap,v=x.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,t,e,n){let s={},r={};function a(x,w){let v=w.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,w){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(x,P);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let w=i.createBuffer(),v=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,P),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){let w=s[x.id],v=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,_=v.length;T<_;T++){let M=v[T];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],T,C,P);else h(M,T,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,w,v,P){if(d(x,w,v,P)===!0){let T=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){let A=_[C],D=y(A,!0);u(A,x.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function u(x,w,v){typeof x=="number"||typeof x=="boolean"?w[v]=x:x.isMatrix3?(w[v]=x.elements[0],w[v+1]=x.elements[1],w[v+2]=x.elements[2],w[v+3]=0,w[v+4]=x.elements[3],w[v+5]=x.elements[4],w[v+6]=x.elements[5],w[v+7]=0,w[v+8]=x.elements[6],w[v+9]=x.elements[7],w[v+10]=x.elements[8],w[v+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-v),v):x.toArray(w,v)}function d(x,w,v,P){let T=x.value,_=w+"_"+v;if(Array.isArray(T)){P[_]===void 0&&(P[_]=[]);let M=P[_],C=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(C=!0);return C}return f(T,P,_)}function f(x,w,v){if(w[v]===void 0)return typeof x=="number"||typeof x=="boolean"?w[v]=x:ArrayBuffer.isView(x)?w[v]=x.slice():w[v]=x.clone(),!0;{let P=w[v];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return w[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function g(x){let w=x.uniforms,v=0,P=16;for(let _=0,M=w.length;_<M;_++){let C=Array.isArray(w[_])?w[_]:[w[_]];for(let A=0,D=C.length;A<D;A++){let R=C[A],N=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(w[_])||Array.isArray(R.value),k=v;for(let z=0,Y=N.length;z<Y;z++){let H=N[z],$=y(H,I),j=v%P,yt=j%$.boundary,Ft=j+yt;v+=yt,Ft!==0&&P-Ft<$.storage&&(v+=P-Ft),z===0&&(k=v),v+=$.storage}let G=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new G((v-k)/Float32Array.BYTES_PER_ELEMENT),R.__offset=k}}let T=v%P;return T>0&&(v+=P-T),x.__size=v,x.__cache={},this}function y(x,w){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let w=x.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Qx(){return jn===null&&(jn=new Vr(Kx,16,16,Ni,kn),jn.name="DFG_LUT",jn.minFilter=ln,jn.magFilter=ln,jn.wrapS=qn,jn.wrapT=qn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Hl=class{constructor(t={}){let{canvas:e=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([al,rl,sl]),p=new Set([dn,zn,Qs,ls,el,nl]),x=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},P=null,T=null,_=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,R=null,N=null,I=null,k=null;this._outputColorSpace=Xe;let G=0,z=0,Y=null,H=-1,$=null,j=new xe,yt=new xe,Ft=null,K=new wt(0),ft=0,St=e.width,It=e.height,_t=1,kt=null,Re=null,Nt=new xe(0,0,St,It),re=new xe(0,0,St,It),oe=!1,Zt=new Ri,Ve=new Ao,De=!1,un=!1,ve=new se,Wn=new F,Be=new xe,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function Sn(){return Y===null?_t:1}let B=n;function bn(E,O){return e.getContext(E,O)}let ge,_e,dt,Ne,Lt,Bt,L,b,W,nt,et,rt,ht,J,Q,ot,U,tt,Z,lt,st,at,At;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let O="webgl2";if(B=bn(O,E),B===null)throw bn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ut("WebGLRenderer: "+E.message),E}function Vt(){ge=new c_(B),ge.init(),st=new Xx(B,ge),_e=new Q0(B,ge,t,st),dt=new Vx(B,ge),_e.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),N=B.createFramebuffer(),I=B.createFramebuffer(),k=B.createFramebuffer(),Ne=new d_(B),Lt=new Cx,Bt=new Wx(B,ge,dt,Lt,_e,st,Ne),L=new l_(A),b=new pm(B),at=new $0(B,b),W=new h_(B,b,Ne,at),nt=new p_(B,W,b,at,Ne),tt=new f_(B,_e,Bt),Q=new j0(Lt),et=new Rx(A,L,ge,_e,at,Q),rt=new Jx(A,Lt),ht=new Ix,J=new Ox(ge),U=new J0(A,L,dt,nt,g,l),ot=new Gx(A,nt,_e),At=new $x(B,Ne,_e,dt),Z=new K0(B,ge,Ne),lt=new u_(B,ge,Ne),Ne.programs=et.programs,A.capabilities=_e,A.extensions=ge,A.properties=Lt,A.renderLists=ht,A.shadowMap=ot,A.state=dt,A.info=Ne}y!==dn&&(C=new g_(y,e.width,e.height,o,s,r));let it=new Dh(A,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E!==void 0&&(_t=E,this.setSize(St,It,!1))},this.getSize=function(E){return E.set(St,It)},this.setSize=function(E,O,q=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=E,It=O,e.width=Math.floor(E*_t),e.height=Math.floor(O*_t),q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(St*_t,It*_t).floor()},this.setDrawingBufferSize=function(E,O,q){St=E,It=O,_t=q,e.width=Math.floor(E*q),e.height=Math.floor(O*q),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(y===dn){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,O,q,V){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,O,q,V),dt.viewport(j.copy(Nt).multiplyScalar(Sn()).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,O,q,V){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,O,q,V),dt.scissor(yt.copy(re).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){dt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){Re=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,q=!0){let V=0;if(E){let X=!1;if(Y!==null){let ut=Y.texture.format;X=m.has(ut)}if(X){let ut=Y.texture.type,Mt=p.has(ut),ct=U.getClearColor(),xt=U.getClearAlpha(),Tt=ct.r,zt=ct.g,Jt=ct.b;Mt?(x[0]=Tt,x[1]=zt,x[2]=Jt,x[3]=xt,B.clearBufferuiv(B.COLOR,0,x)):(w[0]=Tt,w[1]=zt,w[2]=Jt,w[3]=xt,B.clearBufferiv(B.COLOR,0,w))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),U.dispose(),ht.dispose(),J.dispose(),Bt.dispose(),Lt.dispose(),L.dispose(),nt.dispose(),W.dispose(),at.dispose(),At.dispose(),et.dispose(),it.dispose(),it.removeEventListener("sessionstart",ou),it.removeEventListener("sessionend",lu),Zi.stop()};function Ct(E){E.preventDefault(),Dr("WebGLRenderer: Context Lost."),D=!0}function Gt(){Dr("WebGLRenderer: Context Restored."),D=!1;let E=Ne.autoReset,O=ot.enabled,q=ot.autoUpdate,V=ot.needsUpdate,X=ot.type;Vt(),Ne.autoReset=E,ot.enabled=O,ot.autoUpdate=q,ot.needsUpdate=V,ot.type=X}function pt(E){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ae(E){let O=E.target;O.removeEventListener("dispose",ae),ze(O)}function ze(E){Mi(E),Lt.remove(E)}function Mi(E){let O=Lt.get(E).programs;O!==void 0&&(O.forEach(function(q){et.releaseProgram(q)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,q,V,X,ut){O===null&&(O=vn);let Mt=X.isMesh&&X.matrixWorld.determinantAffine()<0,ct=vp(E,O,q,V,X);dt.setMaterial(V,Mt);let xt=q.index,Tt=1;if(V.wireframe===!0){if(xt=W.getWireframeAttribute(q),xt===void 0)return;Tt=2}let zt=q.drawRange,Jt=q.attributes.position,bt=zt.start*Tt,$t=(zt.start+zt.count)*Tt;ut!==null&&(bt=Math.max(bt,ut.start*Tt),$t=Math.min($t,(ut.start+ut.count)*Tt)),xt!==null?(bt=Math.max(bt,0),$t=Math.min($t,xt.count)):Jt!=null&&(bt=Math.max(bt,0),$t=Math.min($t,Jt.count));let Ce=$t-bt;if(Ce<0||Ce===1/0)return;at.setup(X,V,ct,q,xt);let de,le=Z;if(xt!==null&&(de=b.get(xt),le=lt,le.setIndex(de)),X.isMesh)V.wireframe===!0?(dt.setLineWidth(V.wireframeLinewidth*Sn()),le.setMode(B.LINES)):le.setMode(B.TRIANGLES);else if(X.isLine){let Qe=V.linewidth;Qe===void 0&&(Qe=1),dt.setLineWidth(Qe*Sn()),X.isLineSegments?le.setMode(B.LINES):X.isLineLoop?le.setMode(B.LINE_LOOP):le.setMode(B.LINE_STRIP)}else X.isPoints?le.setMode(B.POINTS):X.isSprite&&le.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qe=X._multiDrawStarts,Et=X._multiDrawCounts,rn=X._multiDrawCount,ne=xt?b.get(xt).bytesPerElement:1,Ji=Lt.get(V).currentProgram.getUniforms();for(let je=0;je<rn;je++)Ji.setValue(B,"_gl_DrawID",je),le.render(Qe[je]/ne,Et[je])}else if(X.isInstancedMesh)le.renderInstances(bt,Ce,X.count);else if(q.isInstancedBufferGeometry){let Qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Qe);le.renderInstances(bt,Ce,Et)}else le.render(bt,Ce)};function au(E,O,q,V){R!==null&&E.isNodeMaterial&&R.setObject(V,E),De===!0&&Q.setState(E,q,!1),E.transparent===!0&&E.side===Le&&E.forceSinglePass===!1?(E.side=Ze,E.needsUpdate=!0,gr(E,O,V),E.side=Di,E.needsUpdate=!0,gr(E,O,V),E.side=Le):gr(E,O,V)}this.compile=function(E,O,q=null){q===null&&(q=E),R!==null&&R.renderStart(E,O,q),T=J.get(q),T.init(O),M.push(T),q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),E!==q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),un=this.localClippingEnabled,De=Q.init(this.clippingPlanes,un),De===!0&&Q.setGlobalState(this.clippingPlanes,O),R!==null&&ot.render(T.state.shadowsArray,q,O);let V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ut=X.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){let ct=ut[Mt];au(ct,q,O,X),V.add(ct)}else au(ut,q,O,X),V.add(ut)}),T=M.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(E,O,q=null){let V=this.compile(E,O,q);return new Promise(X=>{function ut(){if(V.forEach(function(Mt){let xt=Lt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&V.delete(Mt)}),V.size===0){X(E);return}setTimeout(ut,10)}ge.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let oc=null;function xp(E){oc&&oc(E)}function ou(){Zi.stop()}function lu(){Zi.start()}let Zi=new lf;Zi.setAnimationLoop(xp),typeof self!="undefined"&&Zi.setContext(self),this.setAnimationLoop=function(E){oc=E,it.setAnimationLoop(E),E===null?Zi.stop():Zi.start()},it.addEventListener("sessionstart",ou),it.addEventListener("sessionend",lu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(E,O);let q=it.enabled===!0&&it.isPresenting===!0,V=C!==null&&(Y===null||q)&&C.begin(A,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,O,Y),T=J.get(E,M.length),T.init(O),T.state.textureUnits=Bt.getTextureUnits(),M.push(T),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ve.setFromArrayCamera(O):Zt.setFromProjectionMatrix(ve,Tn,O.reversedDepth),un=this.localClippingEnabled,De=Q.init(this.clippingPlanes,un),P=ht.get(E,_.length),P.init(),_.push(P),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&lc(Mt,O,-1/0,A.sortObjects)}lc(E,O,0,A.sortObjects),P.finish(),R!==null&&R.updateLights(T.state.lightsArray),A.sortObjects===!0&&P.sort(kt,Re),Mn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Mn&&U.addToRenderList(P,E),this.info.autoReset===!0&&this.info.reset(),De===!0&&Q.beginShadows();let X=T.state.shadowsArray;if(ot.render(X,E,O),De===!0&&Q.endShadows(),(V&&C.hasRenderPass())===!1){let Mt=P.opaque,ct=P.transmissive;if(T.setupLights(),O.isArrayCamera){let xt=O.cameras;if(ct.length>0)for(let Tt=0,zt=xt.length;Tt<zt;Tt++){let Jt=xt[Tt];hu(Mt,ct,E,Jt)}Mn&&U.render(E);for(let Tt=0,zt=xt.length;Tt<zt;Tt++){let Jt=xt[Tt];cu(P,E,Jt,Jt.viewport)}}else ct.length>0&&hu(Mt,ct,E,O),Mn&&U.render(E),cu(P,E,O)}Y!==null&&z===0&&(Bt.updateMultisampleRenderTarget(Y),Bt.updateRenderTargetMipmap(Y)),V&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,O),at.resetDefaultState(),H=-1,$=null,M.pop(),M.length>0?(T=M[M.length-1],Bt.setTextureUnits(T.state.textureUnits),De===!0&&Q.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,R!==null&&R.renderEnd()};function lc(E,O,q,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Mt=O.isArrayCamera?Ve:Zt;if(!E.frustumCulled||E.intersectsFrustum(Mt)){V&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let ct=nt.update(E),xt=E.material;xt.visible&&P.push(E,ct,xt,q,Be.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Mt=O.isArrayCamera?Ve:Zt;if(!E.frustumCulled||E.intersectsFrustum(Mt)){let ct=nt.update(E),xt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Be.copy(ct.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(xt)){let Tt=ct.groups;for(let zt=0,Jt=Tt.length;zt<Jt;zt++){let bt=Tt[zt],$t=xt[bt.materialIndex];$t&&$t.visible&&P.push(E,ct,$t,q,Be.z,bt,O)}}else xt.visible&&P.push(E,ct,xt,q,Be.z,null,O)}}}let ut=E.children;for(let Mt=0,ct=ut.length;Mt<ct;Mt++)lc(ut[Mt],O,q,V)}function cu(E,O,q,V){let{opaque:X,transmissive:ut,transparent:Mt}=E;T.setupLightsView(q),De===!0&&Q.setGlobalState(A.clippingPlanes,q),V&&dt.viewport(j.copy(V)),X.length>0&&Fa(X,O,q),ut.length>0&&Fa(ut,O,q),Mt.length>0&&Fa(Mt,O,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function hu(E,O,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let bt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:bt?kn:dn,minFilter:_i,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ut=T.state.transmissionRenderTarget[V.id],Mt=V.viewport||j;ut.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let ct=A.getRenderTarget(),xt=A.getActiveCubeFace(),Tt=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor(K),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),Mn&&U.render(q);let zt=A.toneMapping;A.toneMapping=Qn;let Jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),De===!0&&Q.setGlobalState(A.clippingPlanes,V),Fa(E,q,V),Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut),ge.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let $t=0,Ce=O.length;$t<Ce;$t++){let de=O[$t],{object:le,geometry:Qe,material:Et,group:rn}=de;if(Et.side===Le&&le.layers.test(V.layers)){let ne=Et.side;Et.side=Ze,Et.needsUpdate=!0,uu(le,q,V,Qe,Et,rn),Et.side=ne,Et.needsUpdate=!0,bt=!0}}bt===!0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut))}A.setRenderTarget(ct,xt,Tt),A.setClearColor(K,ft),Jt!==void 0&&(V.viewport=Jt),A.toneMapping=zt}function Fa(E,O,q){let V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ut=E.length;X<ut;X++){let Mt=E[X],{object:ct,geometry:xt,group:Tt}=Mt,zt=Mt.material;zt.allowOverride===!0&&V!==null&&(zt=V),ct.layers.test(q.layers)&&uu(ct,O,q,xt,zt,Tt)}}function uu(E,O,q,V,X,ut){R!==null&&X.isNodeMaterial&&R.setObject(E,X),E.onBeforeRender(A,O,q,V,X,ut),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(A,O,q,V,E,ut),X.transparent===!0&&X.side===Le&&X.forceSinglePass===!1?(X.side=Ze,X.needsUpdate=!0,A.renderBufferDirect(q,O,V,X,E,ut),X.side=Di,X.needsUpdate=!0,A.renderBufferDirect(q,O,V,X,E,ut),X.side=Le):A.renderBufferDirect(q,O,V,X,E,ut),E.onAfterRender(A,O,q,V,X,ut)}function du(E){let O=0;for(let q of E)q.texture!==null&&O++;return O}function gr(E,O,q){O.isScene!==!0&&(O=vn);let V=Lt.get(E),X=T.state.lights,ut=T.state.shadowsArray,Mt=X.state.version,ct=et.getParameters(E,X.state,ut,O,q,T.state.lightProbeGridArray),xt=et.getProgramCacheKey(ct),Tt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=L.get(E.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Tt===void 0&&(E.addEventListener("dispose",ae),Tt=new Map,V.programs=Tt,V.programVariants=new Map);let Jt=Tt.get(xt);if(Jt!==void 0){if(V.currentProgram===Jt&&V.lightsStateVersion===Mt)return pu(E,ct),Jt}else ct.uniforms=et.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,q,ct),E.onBeforeCompile(ct,A),Jt=et.acquireProgram(ct,xt),Tt.set(xt,Jt),V.uniforms=ct.uniforms;let bt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(bt.clippingPlanes=Q.uniform),pu(E,ct),V.needsLights=Sp(E),V.lightsStateVersion=Mt,V.needsLights&&(bt.ambientLightColor.value=X.state.ambient,bt.lightProbe.value=X.state.probe,bt.sunLights.value=X.state.sun,bt.sunLightShadows.value=X.state.sunShadow,bt.directionalLights.value=X.state.directional,bt.directionalLightShadows.value=X.state.directionalShadow,bt.spotLights.value=X.state.spot,bt.spotLightShadows.value=X.state.spotShadow,bt.rectAreaLights.value=X.state.rectArea,bt.ltc_1.value=X.state.rectAreaLTC1,bt.ltc_2.value=X.state.rectAreaLTC2,bt.pointLights.value=X.state.point,bt.pointLightShadows.value=X.state.pointShadow,bt.hemisphereLights.value=X.state.hemi,bt.sunShadowMatrix.value=X.state.sunShadowMatrix,bt.sunShadowCascade.value=X.state.sunShadowCascade,bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,bt.spotLightMatrix.value=X.state.spotLightMatrix,bt.spotLightMap.value=X.state.spotLightMap,bt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=du(T.state.lightProbeGridArray),V.currentProgram=Jt,V.uniformsList=null,Jt}function yp(E,O,q,V,X){let ut=Lt.get(E),Mt=ut.currentProgram.id+","+V+","+X,ct=ut.programVariants.get(Mt);return ct===void 0?(ct=gr(E,O,q),ut.programVariants.set(Mt,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=V,ut.toneMapping=X),ct}function fu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function pu(E,O){let q=Lt.get(E);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function vp(E,O,q,V,X){O.isScene!==!0&&(O=vn),Bt.resetTextureUnits();let ut=O.fog,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,ct=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Kt.workingColorSpace,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Tt=L.get(V.envMap||Mt,xt),zt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Jt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color,de=Qn;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(de=A.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qe=le!==void 0?le.length:0,Et=Lt.get(V),rn=T.state.lights;if(De===!0&&(un===!0||E!==$)){let Me=E===$&&V.id===H;Q.setState(V,E,Me)}let ne=!1,Ji=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==rn.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Tt||V.fog===!0&&Et.fog!==ut||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==Jt||Et.morphTargets!==bt||Et.morphNormals!==$t||Et.morphColors!==Ce||Et.morphTargetsCount!==Qe||Et.numLightProbeGrids!==du(T.state.lightProbeGridArray)?ne=!0:(Et.outputColorSpace!==ct||Et.toneMapping!==de)&&(Ji=!0):(ne=!0,Et.__version=V.version);let je=Et.currentProgram;(ne===!0||Ji===!0)&&(je=Ji===!0?yp(V,O,X,ct,de):gr(V,O,X),R&&V.isNodeMaterial&&R.onUpdateProgram(V,je,Et));let Oa=!1,Si=!1,$i=!1,te=je.getUniforms(),We=Et.uniforms;if(dt.useProgram(je.program)&&(Oa=!0,Si=!0,$i=!0),V.id!==H&&(H=V.id,Si=!0),Oa||$!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),te.setValue(B,"projectionMatrix",E.projectionMatrix),te.setValue(B,"viewMatrix",E.matrixWorldInverse);let ke=te.map.cameraPosition;ke!==void 0&&ke.setValue(B,Wn.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&te.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&te.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Si=!0,$i=!0)}if(Et.needsLights&&(rn.state.sunShadowMap.length>0&&te.setValue(B,"sunShadowMap",rn.state.sunShadowMap,Bt),rn.state.directionalShadowMap.length>0&&te.setValue(B,"directionalShadowMap",rn.state.directionalShadowMap,Bt),rn.state.spotShadowMap.length>0&&te.setValue(B,"spotShadowMap",rn.state.spotShadowMap,Bt),rn.state.pointShadowMap.length>0&&te.setValue(B,"pointShadowMap",rn.state.pointShadowMap,Bt)),X.isSkinnedMesh){te.setOptional(B,X,"bindMatrix"),te.setOptional(B,X,"bindMatrixInverse");let Me=X.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),te.setValue(B,"boneTexture",Me.boneTexture,Bt))}X.isBatchedMesh&&(te.setOptional(B,X,"batchingTexture"),te.setValue(B,"batchingTexture",X._matricesTexture,Bt),te.setOptional(B,X,"batchingIdTexture"),te.setValue(B,"batchingIdTexture",X._indirectTexture,Bt),te.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&te.setValue(B,"batchingColorTexture",X._colorsTexture,Bt));let Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&tt.update(X,q,je),(Si||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,te.setValue(B,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(We.envMapIntensity.value=O.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Qx()),Si){if(te.setValue(B,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&Mp(We,$i),ut&&V.fog===!0&&rt.refreshFogUniforms(We,ut),rt.refreshMaterialUniforms(We,V,_t,It,T.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Me=v,ke=0;for(let ri of T.state.lightProbeGridArray)ri.texture!==null&&(Me.textures[ke]=ri.texture,Me.min[ke]=ri.boundingBox.min,Me.max[ke]=ri.boundingBox.max,Me.resolution[ke]=ri.resolution,ke++);for(let ri in Me)Me[ri].length=ke;We.probesSH.value=Me.textures,We.probesMin.value=Me.min,We.probesMax.value=Me.max,We.probesResolution.value=Me.resolution}js.upload(B,fu(Et),We,Bt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(js.upload(B,fu(Et),We,Bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&te.setValue(B,"center",X.center),te.setValue(B,"modelViewMatrix",X.modelViewMatrix),te.setValue(B,"normalMatrix",X.normalMatrix),te.setValue(B,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Me=V.uniformsGroups;for(let ke=0,ri=Me.length;ke<ri;ke++){let gu=Me[ke];At.update(gu,je),At.bind(gu,je)}}return je}function Mp(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Sp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,O,q){let V=Lt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=O,Lt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let q=Lt.get(E);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,q=0){Y=E,G=O,z=q;let V=null,X=!1,ut=!1;if(E){let ct=Lt.get(E);if(ct.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(B.FRAMEBUFFER,ct.__webglFramebuffer),j.copy(E.viewport),yt.copy(E.scissor),Ft=E.scissorTest,dt.viewport(j),dt.scissor(yt),dt.setScissorTest(Ft),H=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(ct.__hasExternalTextures)Bt.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(ct.__boundDepthTexture!==zt){if(zt!==null&&Lt.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}let xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Tt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Tt[O])?V=Tt[O][q]:V=Tt[O],X=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?V=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[q]:V=Tt,j.copy(E.viewport),yt.copy(E.scissor),Ft=E.scissorTest}else j.copy(Nt).multiplyScalar(_t).floor(),yt.copy(re).multiplyScalar(_t).floor(),Ft=oe;if(q!==0&&(V=N),dt.bindFramebuffer(B.FRAMEBUFFER,V)&&dt.drawBuffers(E,V),dt.viewport(j),dt.scissor(yt),dt.setScissorTest(Ft),X){let ct=Lt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct.__webglTexture,q)}else if(ut){let ct=O;for(let xt=0;xt<E.textures.length;xt++){let Tt=Lt.get(E.textures[xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,q,ct)}}else if(E!==null&&q!==0){let ct=Lt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,q)}H=-1};function mu(E){let O=Lt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=_e.textureFormatReadable(E.format),O.__typeReadable=_e.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,q,V,X,ut,Mt,ct=0){if(!(E&&E.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt){dt.bindFramebuffer(B.FRAMEBUFFER,xt);try{let Tt=E.textures[ct],zt=Tt.format,Jt=Tt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);let bt=mu(Tt);if(bt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&q>=0&&q<=E.height-X&&B.readPixels(O,q,V,X,st.convert(zt),st.convert(Jt),ut)}finally{let Tt=Y!==null?Lt.get(Y).__webglFramebuffer:null;dt.bindFramebuffer(B.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,O,q,V,X,ut,Mt,ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt)if(O>=0&&O<=E.width-V&&q>=0&&q<=E.height-X){dt.bindFramebuffer(B.FRAMEBUFFER,xt);let Tt=E.textures[ct],zt=Tt.format,Jt=Tt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);let bt=mu(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(O,q,V,X,st.convert(zt),st.convert(Jt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ce=Y!==null?Lt.get(Y).__webglFramebuffer:null;dt.bindFramebuffer(B.FRAMEBUFFER,Ce);let de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Pd(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,$t),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer($t),B.deleteSync(de),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,q=0){let V=Math.pow(2,-q),X=Math.floor(E.image.width*V),ut=Math.floor(E.image.height*V),Mt=O!==null?O.x:0,ct=O!==null?O.y:0;Bt.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Mt,ct,X,ut),dt.unbindTexture()},this.copyTextureToTexture=function(E,O,q=null,V=null,X=0,ut=0){let Mt,ct,xt,Tt,zt,Jt,bt,$t,Ce,de=E.isCompressedTexture?E.mipmaps[ut]:E.image;if(q!==null)Mt=q.max.x-q.min.x,ct=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,zt=q.min.y,Jt=q.isBox3?q.min.z:0;else{let te=Math.pow(2,-X);Mt=Math.floor(de.width*te),ct=Math.floor(de.height*te),E.isDataArrayTexture?xt=de.depth:E.isData3DTexture?xt=Math.floor(de.depth*te):xt=1,Tt=0,zt=0,Jt=0}V!==null?(bt=V.x,$t=V.y,Ce=V.z):(bt=0,$t=0,Ce=0);let le=st.convert(O.format),Qe=st.convert(O.type),Et;O.isData3DTexture?(Bt.setTexture3D(O,0),Et=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Bt.setTexture2DArray(O,0),Et=B.TEXTURE_2D_ARRAY):(Bt.setTexture2D(O,0),Et=B.TEXTURE_2D),dt.activeTexture(B.TEXTURE0),dt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let rn=dt.getParameter(B.UNPACK_ROW_LENGTH),ne=dt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ji=dt.getParameter(B.UNPACK_SKIP_PIXELS),je=dt.getParameter(B.UNPACK_SKIP_ROWS),Oa=dt.getParameter(B.UNPACK_SKIP_IMAGES);dt.pixelStorei(B.UNPACK_ROW_LENGTH,de.width),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de.height),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),dt.pixelStorei(B.UNPACK_SKIP_ROWS,zt),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Jt);let Si=E.isDataArrayTexture||E.isData3DTexture,$i=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let te=Lt.get(E),We=Lt.get(O),Dn=Lt.get(te.__renderTarget),Me=Lt.get(We.__renderTarget);dt.bindFramebuffer(B.READ_FRAMEBUFFER,Dn.__webglFramebuffer),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ke=0;ke<xt;ke++)Si&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,X,Jt+ke),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.get(O).__webglTexture,ut,Ce+ke)),B.blitFramebuffer(Tt,zt,Tt+Mt,zt+ct,bt,$t,bt+Mt,$t+ct,B.DEPTH_BUFFER_BIT,B.NEAREST);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Lt.has(E)){let te=Lt.get(E),We=Lt.get(O);dt.bindFramebuffer(B.READ_FRAMEBUFFER,I),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Dn=0;Dn<xt;Dn++)Si?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,te.__webglTexture,X,Jt+Dn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,te.__webglTexture,X),$i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,ut,Ce+Dn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,ut),X!==0?B.blitFramebuffer(Tt,zt,Tt+Mt,zt+ct,bt,$t,bt+Mt,$t+ct,B.COLOR_BUFFER_BIT,B.NEAREST):$i?B.copyTexSubImage3D(Et,ut,bt,$t,Ce+Dn,Tt,zt,Mt,ct):B.copyTexSubImage2D(Et,ut,bt,$t,Tt,zt,Mt,ct);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else $i?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Et,ut,bt,$t,Ce,Mt,ct,xt,le,Qe,de.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,ut,bt,$t,Ce,Mt,ct,xt,le,de.data):B.texSubImage3D(Et,ut,bt,$t,Ce,Mt,ct,xt,le,Qe,de):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ut,bt,$t,Mt,ct,le,Qe,de.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ut,bt,$t,de.width,de.height,le,de.data):B.texSubImage2D(B.TEXTURE_2D,ut,bt,$t,Mt,ct,le,Qe,de);dt.pixelStorei(B.UNPACK_ROW_LENGTH,rn),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ne),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ji),dt.pixelStorei(B.UNPACK_SKIP_ROWS,je),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,Oa),ut===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),dt.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){G=0,z=0,Y=null,dt.reset(),at.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var yf="data:image/png;base64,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";var qt=i=>document.getElementById(i),Ln={get(i){try{return+localStorage.getItem(i)||0}catch{return 0}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},ur=new Hl({canvas:qt("c"),antialias:!0,powerPreference:"high-performance"});ur.localClippingEnabled=!0;ur.setPixelRatio(Math.min(devicePixelRatio||1,1.5));var Ae=new Or,ye=new on(65,1,.5,900),Of=[{name:"Piz Signun",slope:.34,bump:9,fog:[15323340,75,215],sky:["#24386b","#b78ca6","#e9d0cc"],hemi:[15660287,9213380,2.1],sun:[16768944,1.7],sp:[-60,26,-46],mt:1,cv:.55,snow:16186111,shade:11124712,wall:6972536,stone:5988729,kick:.65,bands:[.4,.7,.82],fo:.85,fs:.14,fall:1,wind:0,spark:.8},{name:"Glatscher",slope:.42,bump:12,fog:[14019831,95,235],sky:["#1668c4","#6fb4e8","#d5ecf7"],hemi:[16777215,8369878,1.9],sun:[16774877,2.1],sp:[-46,48,-34],mt:.75,cv:.3,snow:16777215,shade:8376552,wall:4166584,stone:7324637,kick:.75,bands:[.5,.72,.9],ice:!0,fo:.3,fs:.1,fall:.45,wind:0,spark:1},{name:"Stippa khoga",slope:.78,bump:8,vmax:40,bare:!0,fog:[11845588,50,170],sky:["#3a4466","#8793ae","#b4bfd4"],hemi:[15922943,7173788,1.9],sun:[16770756,2.1],sp:[-52,34,-40],mt:1.6,cv:1,snow:16448767,shade:10466012,wall:4867672,stone:4606300,kick:.6,bands:[.55,1,1],big:!0,fo:.95,fs:.2,fall:2.2,wind:9,spark:0}],Pt=Of[0];Ae.fog=new Fr(0,1,2);var ei={tm:{value:0},mt:{value:1},cv:{value:.5},top:{value:new wt},mid:{value:new wt},hor:{value:new wt},sc:{value:new wt},sd:{value:new F(0,.2,-1)}},tc=new ce(new $n(700,24,14),new Rn({uniforms:ei,side:Ze,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,mid,hor,sc,sd;uniform float tm,mt,cv;varying vec3 vP;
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
}`}));tc.renderOrder=-10;tc.frustumCulled=!1;Ae.add(tc);Ae.background=null;function ey(){ei.top.value.set(Pt.sky[0]),ei.mid.value.set(Pt.sky[1]),ei.hor.value.set(Pt.sky[2]),ei.sc.value.setHex(Pt.sun[0]).multiplyScalar(.75),ei.mt.value=Pt.mt||1,ei.cv.value=Pt.cv==null?.5:Pt.cv;let i=Gi.position;ei.sd.value.set(i.x,i.y*.5,i.z).normalize()}function Bf(){ur.setSize(innerWidth,innerHeight,!1),ye.aspect=innerWidth/innerHeight,ye.updateProjectionMatrix()}addEventListener("resize",Bf);Bf();var Jl=new aa;Ae.add(Jl);var Gi=new ca;Gi.position.set(-60,50,-30);Ae.add(Gi);var Ke={dx:.9,dz:.45,lf:1.5,a:0};function ny(){let i=Gi.position,t=Math.hypot(i.x,i.z);Ke.dx=-i.x/t,Ke.dz=-i.z/t,Ke.lf=Math.min(2.6,t/i.y),Ke.a=Math.atan2(-Ke.dz,Ke.dx)}var zf=7,Qt=(i,t,e=0)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7+zf*13.13)*43758.5453;return n-Math.floor(n)};function Vn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=Qt(e,n),o=Qt(e+1,n),l=Qt(e,n+1),c=Qt(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var xs=130,ys=110,fs=[];function Xi(i){for(;fs.length<=i;){let t=fs.length,e=Qt(t,77,1),n=fs[t-1],s=e<Pt.bands[0]?{cliff:!0,h:8+Qt(t,77,2)*5,len:3}:e<Pt.bands[1]?{cliff:!1,h:12+Qt(t,77,3)*6,len:30}:e<Pt.bands[2]?{cliff:!1,gorge:!0,h:42+Qt(t,77,3)*10,len:90}:{cliff:!1,h:0,len:1};s.before=n?n.before+n.h:0,fs.push(s)}return fs[i]}var mr=(i,t)=>ys+t*xs+Vn(i/28,t*7+.5)*14-7;function iy(i,t){let e=-t,n=Math.floor((e-ys+12)/xs);if(n<0)return 0;let s=Xi(n),r=Math.max(0,Math.min(1,(e-mr(i,n))/s.len));return s.cliff||(r=r*r*(3-2*r)),s.before+s.h*r}function Ea(i,t,e){let n=-t,s=Math.round((n-ys)/xs);if(s<0)return!1;let r=Xi(s),a=mr(i,s);return r.h>0&&n>a-e&&n<a+r.len+e}var vf=100,sy=26,Nh=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function In(i,t){let e={v:0,c:i},n=-t,s=Math.floor((n-ys+12)/xs);if(s<0||!Xi(s).gorge)return e;let r=(n-mr(i,s))/Xi(s).len,a=Nh((r+.05)/.3)*Nh((1.2-r)/.35),o=Math.floor((i-14)/vf);if(a<=0)return e;for(let l=o;l<=o+1;l++){let c=l*vf+14+(Vn(n/110,l*3+.5)-.5)*56,h=Math.abs(i-c);if(h>13)continue;let u=sy*Nh((13-h)/6)*a;u>e.v&&(e={v:u,c})}return e}var Ta=(i,t,e)=>In(i,t).v>1||In(i-e,t).v>1||In(i+e,t).v>1,sn=(i,t)=>t*Pt.slope+Vn(i/34,t/34)*Pt.bump+Vn(i/13,t/13)*2.2-5.6-iy(i,t)-In(i,t).v,ee=48;var yn=new Map;function ry(i,t){let e={trees:[],rocks:[],out:[],kick:null,cake:null,hut:null,ibex:[]},n=i*ee,s=t*ee,r=Math.abs(n+ee/2)<ee&&s>-ee*2;!r&&Qt(i,t,1)<Pt.kick&&!Ea(n+24,s+34,26)&&!Ta(n+24,s+34,22)&&(e.kick={x:n+10+Qt(i,t,2)*28,z:s+34+Qt(i,t,3)*8,...Pt.big?{len:24,w:11,h:7+Qt(i,t,4)*3}:{len:12,w:6.5,h:3.2+Qt(i,t,4)*1.8}});let a=(o,l,c)=>e.kick&&Math.abs(o-e.kick.x)<e.kick.w+c&&l<e.kick.z+10&&l>e.kick.z-42;if(!Pt.bare&&Vn(i*.9+40,t*.9)>.45)for(let o=0;o<4;o++){let l=n+Qt(i,t,10+o)*ee,c=s+Qt(i,t,40+o)*ee;!a(l,c,3)&&!Ea(l,c,6)&&!Ta(l,c,3)&&!(r&&Math.abs(l)<14)&&e.trees.push({x:l,z:c,s:.8+Qt(i,t,70+o)*.8,v:Math.floor(Qt(i,t,150+o)*3)%3})}for(let o=0;o<3;o++){let l=n+Qt(i,t,100+o)*ee,c=s+Qt(i,t,110+o)*ee;!Pt.bare&&!r&&Qt(i,t,120+o)<.5&&!a(l,c,2)&&!Ea(l,c,8)&&!Ta(l,c,3)&&e.rocks.push({x:l,z:c,s:.7+Qt(i,t,130+o)*.6,v:Math.floor(Qt(i,t,160+o)*3)%3})}for(let o=0;o<(Pt.bare?6:3);o++){let l=n+Qt(i,t,300+o)*ee,c=s+Qt(i,t,310+o)*ee;!r&&Qt(i,t,320+o)<(Pt.bare?.85:.55)&&!a(l,c,2)&&!Ea(l,c,4)&&!Ta(l,c,3)&&e.out.push({x:l,z:c,s:.22+Qt(i,t,330+o)*.42,v:Math.floor(Qt(i,t,340+o)*3)%3})}if(i===-1&&t===-1&&(e.hut={x:-12,z:-8}),!r&&Qt(i,t,200)<.3){let o=n+4+Qt(i,t,201)*(ee-8),l=s+4+Qt(i,t,202)*(ee-8);!a(o,l,4)&&!Ea(o,l,6)&&!Ta(o,l,4)&&(e.ibex=[...Array(Qt(i,t,205)<.4?2:1)].map((c,h)=>({x:o+h*2.6,z:l+h*1.2,s:.9+Qt(i,t,203+h)*.3,ry:Qt(i,t,204)*6.28})))}if(Qt(i,t,5)<.45){let o=e.kick;e.cake=o?{x:o.x,z:o.z-o.len-10,h:7,key:i+","+t}:{x:n+8+Qt(i,t,6)*32,z:s+8+Qt(i,t,7)*32,h:1,key:i+","+t}}return e}function kf(i,t,e){let n=i.z-e,s=Math.abs(t-i.x);if(n<0||n>i.len||s>i.w/2)return 0;let r=n/i.len;return i.h*r*r}function ue(i,t){let e=sn(i,t),n=Math.floor(i/ee),s=Math.floor(t/ee);for(let r=s;r<=s+1;r++){let a=yn.get(n+","+r);a&&a.o.kick&&(e+=kf(a.o.kick,i,t))}return e}var jt=(i,t)=>new Kn({color:i,flatShading:!0,...t}),ay=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#f4f4f4",t.fillRect(0,0,256,256);let e=12345,n=()=>(e=e*16807%2147483647)/2147483647,s=a=>{for(let o of[0,-256])for(let l of[0,-256])a(o,l)};for(let a=0;a<2600;a++){let o=n()*256,l=n()*256,c=.6+n()*1.8,h=n()<.5?0:255;t.fillStyle="rgba("+h+","+h+","+h+","+(.05+n()*.07)+")",s((u,d)=>{t.beginPath(),t.arc(o+u,l+d,c,0,7),t.fill()})}for(let a=0;a<70;a++){let o=n()*256,l=n()*256,c=18+n()*40,h=1.6+n()*1.2;t.fillStyle="rgba(200,215,235,"+(.06+n()*.06)+")",s((u,d)=>{t.beginPath(),t.ellipse(o+u,l+d,c,h,0,0,7),t.fill()})}let r=new Jn(i);return r.wrapS=r.wrapT=Gs,r.colorSpace=Xe,r.anisotropy=4,r})(),oy=new Kn({vertexColors:!0,side:Le}),ly=new Kn({vertexColors:!0,map:ay}),cy=jt(2053446),hy=jt(15923199),uy=jt(4928292),dy=jt(5988729),Hf=jt(16054268,{side:Le,vertexColors:!0}),fy=jt(15230524,{side:Le}),mb=jt(15318378,{emissive:5913096}),gb=jt(12154671,{emissive:2758404}),Gf=jt(10477808,{emissive:866890}),_b=jt(9204312),xb=jt(14866107),yb=jt(2759442),vb=jt(16767370,{emissive:16756800}),Mb=jt(7031346),Je=new we(1,1,1),Sb=new _n(0,1,1,4).rotateY(Math.PI/4),Kh={value:5.6};for(let i of[cy,hy,uy,Gf])i.onBeforeCompile=t=>{t.uniforms.nearCut=Kh,t.fragmentShader=t.fragmentShader.replace("void main() {",`uniform float nearCut;
void main() {
 if(vViewPosition.z<nearCut) discard;`)};var Mf=new gi(1,1).rotateX(-Math.PI/2),bb=new is(1.5,2.4,7),Eb=new is(.75,1.1,7),py=new _n(.25,.3,1.2,6),Tb=new Kr(1,0),my=new is(1,5,5),wb=new _n(.8,.8,.45,3),Ab=new _n(.85,.85,.18,3),er=new Ie,Vf=[],gy=[],Sf=0;function _y(i){let t=new Ye;t.colorSpace=Xe,t.anisotropy=4,Sf++;let e=new Image;return e.onload=()=>{if(t.image=e,t.needsUpdate=!0,--Sf===0)for(let n of Vf)n.visible=!0},e.src=i,t}var zi=Math.PI*2,si=i=>{let t=Math.sin(i*12.9898+4.1)*43758.5453;return t-Math.floor(t)},Ht=i=>new wt(i);function Na(i){let t=[],e=[];i((r,a,o,l)=>{t.push(r[0],r[1],r[2],a[0],a[1],a[2],o[0],o[1],o[2]);for(let c=0;c<3;c++)e.push(l.r,l.g,l.b)});let s=new me;return s.setAttribute("position",new Wt(t,3)),s.setAttribute("color",new Wt(e,3)),s.computeVertexNormals(),s}function Ca(i,t,e,n,s,r,a,o,l,c,h){c=c||1;for(let u=0;u<r;u++){let d=u/r*zi,f=(u+1)/r*zi,g=Math.cos(d),y=Math.sin(d),m=Math.cos(f),p=Math.sin(f),x=[n*g*c,t,n*y*c],w=[n*m*c,t,n*p*c],v=[s*g*c,t+e,s*y*c],P=[s*m*c,t+e,s*p*c],T=a.clone().multiplyScalar(1+(si(l+u*3.7)-.5)*o*2);i(x,v,P,T),i(x,P,w,T),h&&i([0,t,0],w,x,a.clone().multiplyScalar(.5))}}function xy(i){let t=[1,1.22,.84][i];return Na(e=>{let n=Ht(2318925),s=Ht(16054527),r=Ht(12047349);Ca(e,0,1.15,.3,.24,6,Ht(6964006),.12,1,1),[[.95,1.75,1.55,.52],[2.2,1.5,1.2,.4],[3.35,1.3,.85,.28]].forEach(([o,l,c,h],u)=>{if(Ca(e,o,l,c,h,8,n.clone().multiplyScalar(1-.05*u),.14,10+u*20,t,!0),i===0){let f=y=>.42+.1*Math.sin(y*1.7+u*2.3),g=y=>(c+(h-c)*y)*1.035*t;for(let y=0;y<16;y++){let m=y/16*zi,p=(y+1)/16*zi,x=f(y),w=f(y+1),v=g(x),P=g(w),T=h*1.035*t,_=(y<16/2?s:r).clone().multiplyScalar(.96+si(y+u*9)*.08),M=[v*Math.cos(m),o+l*x,v*Math.sin(m)],C=[P*Math.cos(p),o+l*w,P*Math.sin(p)],A=[T*Math.cos(m),o+l,T*Math.sin(m)],D=[T*Math.cos(p),o+l,T*Math.sin(p)];e(M,A,D,_),e(M,D,C,_)}}});let a=6;for(let o=0;o<a;o++){let l=o/a*zi,c=(o+1)/a*zi,h=.5*t;e([h*Math.cos(l),4.4,h*Math.sin(l)],[0,5.6,0],[h*Math.cos(c),4.4,h*Math.sin(c)],(o<3?s:r).clone().multiplyScalar(.97+si(o)*.05))}})}function Uh(i,t,e,n,s){let r=new ta(1,1).toNonIndexed(),a=r.attributes.position,o=(f,g,y)=>si(Math.round(f*40)*1.7+Math.round(g*40)*3.1+Math.round(y*40)*5.3+s);for(let f=0;f<a.count;f++){let g=a.getX(f),y=a.getY(f),m=a.getZ(f),p=1+(o(g,y,m)-.5)*.5;a.setXYZ(f,g*p*i,Math.max(y*p*t,-.55*t),m*p*e)}r.computeVertexNormals();let l=r.attributes.normal,c=new Float32Array(a.count*3),h=new wt,u=Ht(2501942),d=Ht(9413813);for(let f=0;f<a.count;f+=3){let g=l.getY(f),y=l.getX(f),m=si(f*1.3+s);h.copy(u).lerp(d,Math.min(1,Math.max(0,g*.55+.45))).multiplyScalar(.9+m*.2),n&&g>.5&&h.set(y>0?12047349:16054527);for(let p=0;p<3;p++)c[(f+p)*3]=h.r,c[(f+p)*3+1]=h.g,c[(f+p)*3+2]=h.b}return r.setAttribute("color",new be(c,3)),r}var Bi=new Kn({vertexColors:!0,flatShading:!0,side:Le});Bi.onBeforeCompile=i=>{i.uniforms.nearCut=Kh,i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform float nearCut;
void main() {
 if(vViewPosition.z<nearCut) discard;`)};function nr(i,t,e,n,s,r){let a=[],o=t.length;for(let c=0;c<o;c++){let h=t[Math.max(0,c-1)].c,u=t[Math.min(o-1,c+1)].c,d=u[0]-h[0],f=u[1]-h[1],g=u[2]-h[2],y=Math.hypot(d,f,g)||1;d/=y,f/=y,g/=y;let m=f,p=-d;p<0&&(m=-m,p=-p);let x=Math.hypot(m,p)||1;m/=x,p/=x;let w=[];for(let v=0;v<e;v++){let P=v/e*zi,T=Math.cos(P)*t[c].a,_=Math.sin(P)*t[c].b;w.push([t[c].c[0]+T*m,t[c].c[1]+T*p,t[c].c[2]+_])}a.push({R:w,uy:p})}for(let c=0;c<o-1;c++)for(let h=0;h<e;h++){let u=(h+1)%e,d=Math.cos((h+.5)/e*zi)*a[c].uy,f=n(c/(o-1),d,c*31+h);i(a[c].R[h],a[c+1].R[h],a[c+1].R[u],f),i(a[c].R[h],a[c+1].R[u],a[c].R[u],f)}let l=(c,h)=>{if(!h)return;let u=a[c].R;for(let d=0;d<e;d++)i(t[c].c,u[d],u[(d+1)%e],h)};l(0,s),l(o-1,r)}function yy(){return Na(i=>{let t=(u,d)=>Ht(u).multiplyScalar(.93+si(d*3.1+7)*.14);nr(i,[{c:[-.82,1.12,0],a:.2,b:.15},{c:[-.55,1.12,0],a:.31,b:.24},{c:[-.1,1.06,0],a:.34,b:.27},{c:[.3,1.1,0],a:.37,b:.26},{c:[.62,1.16,0],a:.3,b:.2}],8,(u,d,f)=>d<-.45?t(13811872,f):d>.55?t(7231551,f):t(9270872,f),t(7231551,1),t(9270872,2)),i([-.8,1.2,.1],[-.85,1,0],[-.8,1.2,-.1],t(13811872,5)),nr(i,[{c:[.5,1.2,0],a:.25,b:.2},{c:[.76,1.45,0],a:.17,b:.14},{c:[.93,1.66,0],a:.13,b:.11}],8,(u,d,f)=>t(d<-.3?10784107:9797727,f)),nr(i,[{c:[.93,1.68,0],a:.13,b:.105},{c:[1.1,1.66,0],a:.105,b:.088},{c:[1.27,1.55,0],a:.07,b:.056},{c:[1.34,1.5,0],a:.05,b:.042}],8,(u,d,f)=>u>.8?t(3815998,f):d<-.2||u>.55?t(12099708,f):t(9270872,f),null,t(3026483,3)),i([1.2,1.5,0],[1.24,1.36,0],[1.14,1.5,0],t(4864556,8)),i([1.2,1.5,.02],[1.24,1.36,0],[1.2,1.5,-.02],t(4864556,9));for(let u of[-1,1]){i([1.05,1.71,u*.08],[.92,1.71,u*.08],[.97,1.86,u*.25],t(8020810,10)),i([1.05,1.71,u*.08],[.97,1.64,u*.1],[.97,1.86,u*.25],t(12098680,11)),i([.92,1.71,u*.08],[.97,1.64,u*.1],[.97,1.86,u*.25],t(5915957,12)),i([1.12,1.72,u*.092],[1.17,1.72,u*.09],[1.15,1.68,u*.088],Ht(2759700));let d=[],f=.62,g=.98,y=1.74;for(let m=0;m<=13;m++){let p=m/13,x=p*1.8,w=.075*(1-p)+.01*p,v=m%2?.84:1;d.push({c:[g+f*(Math.cos(x)-1),y+f*Math.sin(x),u*(.07+.13*p*p)],a:w*1.15*v,b:w*.85*v})}nr(i,d,6,(m,p,x)=>t(Math.floor(m*13)%2?15655881:14471090,x),t(9270872,13),Ht(15655881))}let h=[[.5,.15,[[.5,1.1],[.5,.58],[.52,.2],[.53,.05]],[.12,.08,.055,.052]],[-.62,.16,[[-.6,1.06],[-.72,.64],[-.62,.34],[-.58,.05]],[.17,.09,.055,.054]]];for(let[,u,d,f]of h)for(let g of[-1,1]){let y=d.map(([m,p],x)=>({c:[m,p,g*u],a:f[x],b:f[x]*.92}));nr(i,y,6,(m,p,x)=>m>.85?t(2829363,x):m>.35?t(5915184,x):t(9270872,x),null,Ht(2829363))}nr(i,[{c:[-.8,1.2,0],a:.06,b:.045},{c:[-.9,1.08,0],a:.04,b:.035}],5,(u,d,f)=>t(3812384,f),null,t(3812384,2))})}var vy=yy(),My=[0,1,2].map(xy),bf=[Uh(1.4,.85,1.1,!1,1),Uh(.95,1.5,.9,!1,2),Uh(1.3,1,1.15,!0,3)],Sy=1.041,Qh=new Ys({map:_y(yf),alphaTest:.5});Qh.visible=!1;Vf.push(Qh);function ir(i,t,e,n){if(!e.length)return null;let s=new Xr(i,t,e.length);return e.forEach((r,a)=>{er.position.set(0,0,0),er.rotation.set(0,0,0),er.scale.set(1,1,1),n(r,er),er.updateMatrix(),s.setMatrixAt(a,er.matrix)}),s.computeBoundingSphere(),s}function by(i){let t=[],e=[],s=(g,y)=>{let m=i.x+y*i.w/2,p=i.z-g*i.len;return[m,sn(m,p)+i.h*g*g+.06,p]},r=g=>[g[0],sn(g[0],g[2])-.3,g[2]],a=(g,y,m,p,x)=>{t.push(...g,...y,...m,...g,...m,...p);for(let w=0;w<6;w++)e.push(x[0],x[1],x[2])},o=[1,1,1],l=[.86,.92,1],c=[.74,.85,1],h=[.68,.77,.93],u=[.5,.6,.84],d=[-1,-.84,.84,1];for(let g=0;g<10;g++){let y=g/10,m=(g+1)/10,p=m>.89;for(let x=0;x<3;x++)a(s(y,d[x]),s(y,d[x+1]),s(m,d[x+1]),s(m,d[x]),x===1?p?c:o:p?c:l);for(let x of[-1,1])a(s(y,x),s(m,x),r(s(m,x)),r(s(y,x)),h)}a(s(1,-1),s(1,1),r(s(1,1)),r(s(1,-1)),u);let f=new me;return f.setAttribute("position",new Wt(t,3)),f.setAttribute("color",new Wt(e,3)),f.computeVertexNormals(),f}function Ey(i){return Na(t=>{let e=Ht(15230524),n=Ht(16184558),s=Ht(6964006),r=(l,c,h,u,d)=>{t(l,c,h,d),t(l,h,u,d)},a=(l,c)=>{let h=i.x+c*(i.w/2-.2),u=i.z-l*i.len;return[h,sn(h,u)+i.h*l*l+.06,u]},o=(l,c,h,u,d,f)=>{let g=[[l-d,h-d],[l+d,h-d],[l+d,h+d],[l-d,h+d]];for(let y=0;y<4;y++){let m=g[y],p=g[(y+1)%4];r([m[0],c,m[1]],[p[0],c,p[1]],[p[0],c+u,p[1]],[m[0],c+u,m[1]],f.clone().multiplyScalar(.85+y*.07))}r([l-d,c+u,h-d],[l+d,c+u,h-d],[l+d,c+u,h+d],[l-d,c+u,h+d],f.clone().multiplyScalar(1.1))};for(let l of[-1,1]){for(let g=0;g<10;g++){let y=g/10,m=(g+1)/10,p=a(y,l),x=a(m,l),w=(g%2?e:n).clone();r([p[0],p[1]+.28,p[2]],[x[0],x[1]+.28,x[2]],[x[0],x[1]+.86,x[2]],[p[0],p[1]+.86,p[2]],w),r([p[0],p[1]+.86,p[2]],[x[0],x[1]+.86,x[2]],[x[0],x[1]+.92,x[2]],[p[0],p[1]+.92,p[2]],Ht(2764598))}for(let g=0;g<=5;g++){let y=a(g/5,l);o(y[0],y[1]-.05,y[2],1.05,.06,s)}let h=i.x+l*(i.w/2+.35),u=i.z-i.len,d=sn(h,u)-.1,f=i.h+1.7;o(h,d,u,f,.07,s),t([h,d+f,u],[h,d+f-.55,u],[h+l*1,d+f-.28,u],e)}})}var Ty=Na(i=>i([0,0,0],[0,-.55,0],[.85,-.27,0],Ht(15230524)));function wy(i){let r=.18478260869565222,a=g=>3.5-r*(g+2.3),o=[2501425,2962233,3357249,2764854],l=[14195288,13339465,14722406],c=11053478,h=15397883,u=12440298,d=13931605,f=2304560;return Na(g=>{let y=(M,C,A,D,R)=>{g(M,C,A,R),g(M,A,D,R)},m=(M,C,A)=>Ht(M).multiplyScalar((A||1)*(.93+si(C*3.3+2)*.14));{let C=2.3499999999999996,A=-i,D=.3,R=Ht(c);y([-2.65,D,-C],[-2.65,D,C],[2.65,D,C],[2.65,D,-C],R.clone().multiplyScalar(1.08)),y([-2.65,A,C],[2.65,A,C],[2.65,D,C],[-2.65,D,C],R),y([2.65,A,C],[2.65,A,-C],[2.65,D,-C],[2.65,D,C],R.clone().multiplyScalar(.9)),y([2.65,A,-C],[-2.65,A,-C],[-2.65,D,-C],[2.65,D,-C],R.clone().multiplyScalar(.85)),y([-2.65,A,-C],[-2.65,A,C],[-2.65,D,C],[-2.65,D,-C],R.clone().multiplyScalar(.88))}let p=.3,x=Math.round(2*2.6/.26);for(let M=0;M<x;M++){let C=-2.6+M*2*2.6/x,A=C+2*2.6/x,D=(C+A)/2,R=D>.12&&D<2.4,N=R?m(l[M%3],M,1):m(o[M%4],M);y([C,p,2.3],[A,p,2.3],[A,2.65,2.3],[C,2.65,2.3],N)}for(let M=0;M<x;M++){let C=-2.6+M*2*2.6/x,A=C+2*2.6/x;y([A,p,-2.3],[C,p,-2.3],[C,3.5,-2.3],[A,3.5,-2.3],m(o[(M+1)%4],M+40))}let w=Math.round(2*2.3/.26);for(let M of[-1,1])for(let C=0;C<w;C++){let A=-2.3+C*2*2.3/w,D=A+2*2.3/w,R=(A+D)/2,N=M*2.6,I=M<0&&R>-1.6&&R<-.95,k=I?m(l[C%3],C+80):m(o[(C+2)%4],C+60),G=[N,p,A],z=[N,p,D],Y=[N,a(D),D],H=[N,a(A),A];M>0?y(G,z,Y,H,k):y(z,G,H,Y,k)}let v=2.6+.42,P=2.3+.4,T=(M,C)=>a(M)+C,_=(M,C,A,D,R)=>{let N=v-A,I=P-A;y([-N,T(-I,C),-I],[-N,T(I,C),I],[N,T(I,C),I],[N,T(-I,C),-I],R),y([-N,T(I,M),I],[N,T(I,M),I],[N,T(I,C),I],[-N,T(I,C),I],D.clone().multiplyScalar(1.05)),y([N,T(-I,M),-I],[-N,T(-I,M),-I],[-N,T(-I,C),-I],[N,T(-I,C),-I],D.clone().multiplyScalar(.9)),y([N,T(I,M),I],[N,T(-I,M),-I],[N,T(-I,C),-I],[N,T(I,C),I],D.clone().multiplyScalar(.95)),y([-N,T(-I,M),-I],[-N,T(I,M),I],[-N,T(I,C),I],[-N,T(-I,C),-I],D.clone().multiplyScalar(.85)),y([-N,T(I,M),I],[-N,T(-I,M),-I],[N,T(-I,M),-I],[N,T(I,M),I],D.clone().multiplyScalar(.8))};_(0,.12,0,Ht(d),Ht(d).multiplyScalar(.8)),_(.12,.26,.03,Ht(f),Ht(f).multiplyScalar(1.1));{let A=[];for(let R=0;R<=4;R++){A.push([]);for(let N=0;N<=8;N++){let I=N/8,k=R/4,G=N===0||R===0||N===8||R===4,z=-v+.05+(2*v-.1)*I,Y=-P+.05+(2*P-.1)*k,H=G?.34+(si(N*7+R*13)-.5)*.1:.5+(si(N*5+R*11+3)-.5)*.1;A[R].push([z,T(Y,H),Y])}}let D=(R,N,I)=>{let k=N[0]-R[0],G=N[1]-R[1],z=N[2]-R[2],Y=I[0]-R[0],H=I[1]-R[1],$=I[2]-R[2],j=G*$-z*H,yt=z*Y-k*$,Ft=k*H-G*Y,K=Math.hypot(j,yt,Ft)||1,ft=Math.abs(yt)/K;g(R,N,I,Ht(ft>.93?h:u).multiplyScalar(.97+si(R[0]*9+R[2]*5)*.05))};for(let R=0;R<4;R++)for(let N=0;N<8;N++){let I=A[R][N],k=A[R][N+1],G=A[R+1][N+1],z=A[R+1][N];D(I,z,G),D(I,G,k)}for(let R=0;R<8;R++){let N=A[0][R],I=A[0][R+1],k=[I[0],I[1]-.14,I[2]],G=[N[0],N[1]-.14,N[2]];g(N,I,k,Ht(u)),g(N,k,G,Ht(u));let z=A[4][R],Y=A[4][R+1],H=[Y[0],Y[1]-.14,Y[2]],$=[z[0],z[1]-.14,z[2]];g(z,H,Y,Ht(u)),g(z,$,H,Ht(u))}for(let R=0;R<4;R++){let N=A[R][0],I=A[R+1][0],k=[I[0],I[1]-.14,I[2]],G=[N[0],N[1]-.14,N[2]];g(N,k,I,Ht(u)),g(N,G,k,Ht(u));let z=A[R][8],Y=A[R+1][8],H=[Y[0],Y[1]-.14,Y[2]],$=[z[0],z[1]-.14,z[2]];g(z,Y,H,Ht(u)),g(z,H,$,Ht(u))}}{let A=T(1.5,.5)-.05;Ca(g,A,.2,.22,.19,8,Ht(1382428),.08,5,1,!1),Ca(g,A+.2,.95,.12,.12,8,Ht(1843238),.1,6,1,!1),Ca(g,A+1.15,.1,.2,.2,8,Ht(1382428),.08,7,1,!1)}{let M=(C,A,D,R,N,I,k,G)=>{y([C,I,D],[C,I,R],[A,I,R],[A,I,D],k),y([C,N,R],[A,N,R],[A,I,R],[C,I,R],G.clone().multiplyScalar(1.05)),y([A,N,R],[A,N,D],[A,I,D],[A,I,R],G),y([A,N,D],[C,N,D],[C,I,D],[A,I,D],G.clone().multiplyScalar(.85)),y([C,N,D],[C,N,R],[C,I,R],[C,I,D],G.clone().multiplyScalar(.9)),y([C,N,D],[A,N,D],[A,N,R],[C,N,R],G.clone().multiplyScalar(.7))};M(.1,3.3,2.3,3.75,-.02,.3,Ht(12167566),Ht(2896440)),M(-.45,.45,3.75,4.35,-.02,.16,Ht(12167566),Ht(7039849)),M(.1,3.3,2.3,3.8,2.28,2.5,Ht(f).multiplyScalar(1.1),Ht(f)),M(.05,3.35,2.3,3.85,2.5,2.66,Ht(h),Ht(u));for(let C of[.3,2.9])M(C-.09,C+.09,3.5,3.7,.3,2.28,Ht(l[0]),Ht(l[1]));for(let C=0;C<3;C++)for(let A=0;A<4;A++)M(1.55+A*.24+C%2*.1,1.55+A*.24+.2+C%2*.1,2.45,3.05,.3+C*.22,.3+C*.22+.2,m(l[(C+A)%3],C*9+A,.95),m(12155452,C*9+A+30))}})}function Wf(i,t){let e=sn(i.x,i.z+2.2),n=Math.min(...[[-2.8,-2.5],[2.8,-2.5],[-2.8,2.5],[2.8,2.5],[0,-2.5]].map(([u,d])=>sn(i.x+u,i.z+d)))-1,s=new ce(wy(Math.max(1.5,e-n)),Bi);s.position.set(i.x,e,i.z),t.add(s);let r=(u,d,f,g,y,m,p,x)=>{let w=new ce(u,d);w.position.set(i.x+f,e+g,i.z+y),w.scale.set(m,p,x),t.add(w)},a=jt(1316892),o=jt(2764854),l=jt(15787983),c=jt(1382428),h=jt(16765578,{emissive:16754760});r(Je,a,-.9,1.06,2.31,2,1.74,.08),r(Je,h,-1.4,1.06,2.35,.9,1.58,.06),r(Je,h,-.4,1.06,2.35,.9,1.58,.06),r(Je,a,-.95,1.06,2.37,.07,1.58,.05),r(Je,a,-.95,1.06,2.37,1.9,.05,.05),r(Je,o,.8,.95,2.33,.8,1.3,.08),r(Je,c,1.1,.9,2.39,.05,.05,.05),r(Je,l,1.85,1.7,2.34,.7,.22,.05),r(Je,a,-1.4,2.3,-2.33,.95,.5,.08),r(Je,h,-1.4,2.3,-2.37,.82,.38,.05),r(Je,a,-2.63,1.2,-1.28,.08,.95,.52),r(Je,h,-2.67,1.2,-1.28,.05,.85,.4);for(let u of[-.3,.8,1.9,3.2])r(Je,c,u,.85,3.7,.05,1.1,.05);r(Je,c,1.45,1.38,3.7,3.55,.05,.05),r(Je,c,3.2,1.38,3,.05,.05,1.5),r(Je,c,3.2,.85,3,.05,1.1,.05),r(Je,c,3.2,.85,2.4,.05,1.1,.05)}function Xf(i,t){let e=new ce(vy,Bi);e.position.set(i.x,sn(i.x,i.z),i.z),e.rotation.y=i.ry,e.scale.setScalar(i.s),t.add(e)}function qf(i,t,e){let n=new gi(ee,ee,e,e);n.rotateX(-Math.PI/2),n.translate(i*ee+ee/2,0,t*ee+ee/2);let s=n.attributes.position,r=new Float32Array(s.count*3),a=new wt;for(let x=0;x<s.count;x++){let w=s.getX(x),v=s.getZ(x);s.setY(x,sn(w,v)),a.setHex(Pt.snow).lerp(new wt(Pt.shade),Math.max(0,Vn(w/9+5,v/9)-.45)*1.5),r.set([a.r,a.g,a.b],x*3)}n.computeVertexNormals();let o=n.attributes.normal,l=new wt(Pt.wall);{let x=Gi.position.clone().normalize(),w=new wt(Pt.shade);for(let v=0;v<s.count;v++){let P=o.getX(v)*x.x+o.getY(v)*x.y+o.getZ(v)*x.z,T=Math.max(0,Math.min(.5,(.45-P)*.9));T>0&&(a.setRGB(r[v*3],r[v*3+1],r[v*3+2]).lerp(w,T),r.set([a.r,a.g,a.b],v*3))}}{let x=e+1,w=ee/e,v=Math.max(1,Math.round(4/w)),P=Math.sign(s.getZ(x)-s.getZ(0))||1,T=(A,D,R)=>A>=0&&A<=e&&D>=0&&D<=e?s.getY(D*x+A):sn(s.getX(R)+(A-R%x)*w,s.getZ(R)+(D-Math.floor(R/x))*w*P),_=new wt(Pt.shade),M=new wt(16777215),C=new wt(11132146);for(let A=0;A<=e;A++)for(let D=0;D<=e;D++){let R=A*x+D,N=s.getY(R),I=(T(D+v,A,R)+T(D-v,A,R)+T(D,A+v,R)+T(D,A-v,R))/4-N;a.setRGB(r[R*3],r[R*3+1],r[R*3+2]),I>0?a.lerp(_,Math.min(.6,I*1.6)):a.lerp(M,Math.min(.3,-I));let k=o.getY(R);k<.84&&k>.55&&a.lerp(C,(.84-k)/.29*.55),a.multiplyScalar(.96+Vn(s.getX(R)*.3+s.getZ(R)*.1,s.getZ(R)*.8)*.08),r.set([a.r,a.g,a.b],R*3)}}for(let x=0;x<s.count;x++)if(o.getY(x)<.6){let w=s.getY(x),v=.8+Vn(s.getZ(x)/5+w/2.5,w/1.7)*.55;r.set([l.r*v,l.g*v*.97,l.b*v*.95],x*3)}if(Pt.bare)for(let x=0;x<s.count;x++){let w=s.getX(x),v=s.getZ(x);if(Vn(w/4.5,v/17)>.66&&Vn(w/23+9,v/23)>.45){let T=.8+Vn(w,v)*.5;r.set([l.r*T,l.g*T,l.b*T],x*3)}}n.setAttribute("color",new be(r,3));let c=n.attributes.uv;for(let x=0;x<s.count;x++)c.setXY(x,s.getX(x)/7,s.getZ(x)/7);let h=e+1,u=[[],[],[],[]];for(let x=0;x<=e;x++)u[0].push(x),u[1].push(e*h+x),u[2].push(x*h),u[3].push(x*h+e);let d=[],f=[],g=5,y=(x,w)=>{d.push(s.getX(x),s.getY(x)-w,s.getZ(x)),f.push(r[x*3],r[x*3+1],r[x*3+2])};for(let x of u)for(let w=0;w<e;w++){let v=x[w],P=x[w+1];y(v,0),y(P,0),y(P,g),y(v,0),y(P,g),y(v,g)}let m=new me;m.setAttribute("position",new Wt(d,3)),m.setAttribute("color",new Wt(f,3)),m.computeVertexNormals();let p=new Se;return p.add(new ce(n,ly),new ce(m,oy)),{grp:p,geos:[n,m]}}var Yf=0,zh=0,Zf=(i,t)=>Math.abs(i-Yf)<=1&&t-zh>=-2&&t-zh<=1;function Ay(i,t,e){i.T.grp.removeFromParent(),i.T.geos.forEach(n=>n.dispose()),i.T=qf(t,e,48),i.g.add(i.T.grp),i.fine=!0}var Jf=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Jn(i)})(),Ef=new Bn({map:Jf,color:2504043,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});function Ry(i,t){let e=ry(i,t),n=new Se,s=[],r=Zf(i,t),a=qf(i,t,r?48:24);n.add(a.grp);let o=u=>u&&n.add(u),l=(u,d)=>sn(u.x,u.z)+d;if(Pt.ice)for(let[u,d,f,g]of[[0,0,1,.06],[.55,.3,.62,-.2],[-.45,.4,.45,.28]])o(ir(my,Gf,e.trees,(y,m)=>{m.position.set(y.x+u*y.s,l(y,2.3*f*y.s),y.z+d*y.s),m.scale.set(y.s,y.s*f,y.s),m.rotation.set(g*.5,y.x,g)}));else for(let u=0;u<3;u++)o(ir(My[u],Bi,e.trees.filter(d=>d.v===u),(d,f)=>{f.position.set(d.x,l(d,-.1*d.s),d.z),f.scale.setScalar(d.s),f.rotation.y=d.x*13}));let c=(u,d)=>(f,g)=>{let y=Math.min(9*f.s,u*f.s*Ke.lf);g.position.set(f.x+Ke.dx*y*.5,sn(f.x+Ke.dx*y*.5,f.z+Ke.dz*y*.5)+.14,f.z+Ke.dz*y*.5),g.scale.set(y+d*f.s,1,d*f.s),g.rotation.y=Ke.a};o(ir(Mf,Ef,e.trees,c(Pt.ice?2.4:5,Pt.ice?2:2.4))),o(ir(Mf,Ef,e.rocks,c(1,1.8)));for(let u=0;u<3;u++)o(ir(bf[u],Bi,e.rocks.filter(d=>d.v===u),(d,f)=>{f.position.set(d.x,l(d,.35*d.s),d.z),f.scale.setScalar(d.s*.95),f.rotation.y=d.x}));for(let u=0;u<3;u++)o(ir(bf[u],Bi,e.out.filter(d=>d.v===u),(d,f)=>{f.position.set(d.x,l(d,.1*d.s),d.z),f.scale.set(d.s*1.4,d.s,d.s*1.2),f.rotation.y=d.x*3}));e.hut&&Wf(e.hut,n);for(let u of e.ibex)Xf(u,n);if(e.kick){let u=e.kick,d=by(u),f=Ey(u);s.push(d,f),n.add(new ce(d,Hf),new ce(f,Bi))}for(let u=Math.max(0,Math.floor((-(t+1)*ee-ys-10)/xs));u<=Math.floor((-t*ee-ys+10)/xs);u++)if(!(u<0||!Xi(u).cliff))for(let d=i*ee+4;d<i*ee+ee;d+=12){let f=-(mr(d,u)-1);if(f<t*ee||f>=(t+1)*ee)continue;let g=sn(d,f),y=new ce(py,fy);y.scale.set(.35,1.6,.35),y.position.set(d,g+.9,f),n.add(y);let m=new ce(Ty,Bi);m.position.set(d,g+1.84,f),n.add(m)}let h=null;if(e.cake&&!rc.has(e.cake.key)){h=new Se;let u=new Hr(Qh);u.scale.set(2.3,2.3/Sy,1),h.add(u),h.position.set(e.cake.x,Cy(e,e.cake.x,e.cake.z)+e.cake.h,e.cake.z),n.add(h)}return Ae.add(n),{o:e,g:n,own:s,cake:h,T:a,fine:r}}var Cy=(i,t,e)=>sn(t,e)+(i.kick?kf(i.kick,t,e):0);function jh(i){let t=yn.get(i);Ae.remove(t.g),t.own.forEach(e=>e.dispose()),t.T.geos.forEach(e=>e.dispose()),t.g.children.forEach(e=>e.isInstancedMesh&&e.dispose()),yn.delete(i)}function ec(i,t,e){let n=Math.floor(i/ee),s=Math.floor(t/ee),r=[];Yf=n,zh=s;for(let l=1;l>=-5;l--)for(let c=-3;c<=3;c++)r.push([n+c,s+l]);r.sort((l,c)=>Math.hypot(l[0]-n,l[1]-s)-Math.hypot(c[0]-n,c[1]-s));let a=new Set(r.map(l=>l.join()));for(let l of yn.keys())a.has(l)||jh(l);let o=e?99:2;for(let[l,c]of r){let h=l+","+c;if(!yn.has(h)&&(yn.set(h,Ry(l,c)),!--o))break}for(let[l,c]of r){let h=yn.get(l+","+c);if(h&&!h.fine&&Zf(l,c)){if(o<=0)break;Ay(h,l,c),o--}}}var Wl=Math.PI*2,$e=new Se,ni=new Se,vi=new Se,gt={},Fi=new mn(new F(0,1,0),1e6);{let i=jt(15644044),t=jt(16183524),e=jt(13837343),n=jt(4861724),s=jt(1381658),r=jt(16119023),a=jt(1841693),o=new Bn({color:10476786}),l=new ia({color:329224,shininess:120,specular:10075135}),c=jt(14169151),h=jt(12107976),u=jt(3483165),d=jt(15328211),f=jt(14078146),g=jt(16183524,{side:Le});c.clippingPlanes=[Fi],h.clippingPlanes=[Fi];let y=(_,M,C,A,D,R=ni)=>{let N=new ce(_,M);return N.position.set(C,A,D),R.add(N),N},m=(_,M,C,A,D,R=ni)=>y(new $n(M,12,10),_,C,A,D,R),p=(_,M,C)=>y(new _n(C,M,1,8),_,0,0,0),x=(_,M)=>m(_,M,0,0,0);gt.board=y(new ns(.28,1.6,3,8),c,0,.08,0,vi),gt.board.rotation.x=Math.PI/2,gt.board.scale.set(1,1,.22);{let _=y(new ns(.292,1.6,3,8),h,0,.075,0,vi);_.rotation.x=Math.PI/2,_.scale.set(1,1,.17),gt.edge=_}gt.deck=new Se,vi.add(gt.deck),gt.deck.add(gt.board),gt.board.position.set(0,0,0),gt.deck.add(gt.edge),gt.edge.position.set(0,-.004,0);for(let _ of[-1,1])y(new we(.3,.07,.2),s,0,.1,_*.46,gt.deck);gt.skis=[-1,1].map(_=>{let M=new Se;ni.add(M),y(new we(2,.05,.15),c,0,0,0,M);for(let C of[-1,1])y(new we(2.04,.034,.014),h,0,-.004,C*.075,M);y(new we(.34,.07,.12),s,0,.06,0,M);for(let C of[-1,1])y(new we(.3,.05,.15),c,C*1.1,.07,0,M).rotation.z=C*.5;return M}),gt.legs=[-1,1].map(_=>({s:_,boot:(()=>{let M=y(new we(.4,.18,.22),s,0,0,0);y(new we(.43,.04,.235),f,0,-.1,0,M);for(let C of[.03,.09,.15])y(new we(.022,.014,.17),d,C,.094,0,M);return y(new we(.12,.08,.2),s,-.16,.12,0,M),M})(),shin:p(n,.085,.09),thigh:p(n,.095,.11),knee:x(n,.095)})),gt.torso=p(t,.15,.18),gt.vest=new Se,ni.add(gt.vest);{let M=(R,N,I)=>{let k=document.createElement("canvas");k.width=R,k.height=N,I(k.getContext("2d"));let G=new Jn(k);return G.colorSpace=Xe,G.anisotropy=4,new Kn({map:G,side:Le})},C=M(1024,512,R=>{let N=(z,Y,H,$)=>{R.fillStyle=$,R.beginPath(),R.arc(z,Y,H,0,7),R.fill()},I=(z,Y,H,$,j,yt)=>{R.strokeStyle=j,R.lineWidth=yt,R.lineCap="round",R.beginPath(),R.moveTo(z,Y),R.lineTo(H,$),R.stroke()},k=(z,Y,H,$)=>{for(let j=0;j<$;j++){let yt=j/$*6.2832;I(z,Y,z+Math.cos(yt)*H,Y+Math.sin(yt)*H,"#fffaf0",H*.42)}N(z,Y,H*.3,"#f2b52a")},G=(z,Y,H)=>{R.save(),R.translate(z,Y),R.rotate(H),R.fillStyle="#f2b52a",R.beginPath(),R.ellipse(0,0,22,8,0,0,7),R.fill(),R.restore()};R.fillStyle="#d3241f",R.fillRect(0,0,1024,512);for(let z of[0,1]){R.save(),z&&(R.translate(1024,0),R.scale(-1,1)),R.fillStyle="#bd1d1a",R.beginPath(),R.moveTo(0,0),R.lineTo(190,30),R.lineTo(0,215),R.fill(),R.strokeStyle="#9a1614",R.lineWidth=5,R.beginPath(),R.moveTo(190,30),R.lineTo(0,215),R.stroke(),I(104,140,104,340,"#f2b52a",6),G(84,205,-.7),G(124,205,.7),G(84,262,-.7),G(124,262,.7),G(84,318,-.7),G(124,318,.7),k(104,108,32,8);for(let Y=0;Y<4;Y++){let H=240+Y*62;N(36,H,17,"#c8901a"),N(36,H,14,"#f2b52a"),N(31,H-5,5,"#ffe08a")}I(96,445,194,440,"#9a1614",7),R.restore()}R.strokeStyle="#a31816",R.lineWidth=5,R.lineCap="round",R.beginPath(),R.moveTo(400,30),R.quadraticCurveTo(352,200,418,360),R.stroke(),R.beginPath(),R.moveTo(624,30),R.quadraticCurveTo(672,200,606,360),R.stroke(),R.fillStyle="#c91f1b",R.fillRect(440,378,144,58),R.strokeRect(440,378,144,58),N(468,407,11,"#f2b52a"),N(556,407,11,"#f2b52a")});y(new _n(.212,.192,1,32,1,!0,Math.PI/2+1.05/2,Wl-1.05),C,0,0,0,gt.vest);let A=M(256,96,R=>{R.fillStyle="#f6f0e4",R.fillRect(0,0,256,96),R.fillStyle="#e4dccb",R.fillRect(124,0,8,96)});y(new _n(.199,.195,.2,12,1,!0,Math.PI/2-1.05/2-.05,1.05+.1),A,0,.04,0,gt.vest);let D=y(new $n(.05,12,8),jt(15123036),.205,.42,0,gt.vest);D.visible=!1}gt.yoke=new Se,ni.add(gt.yoke);{let R=jt(13837343,{side:Le}),N=new Kn({color:10689048}),I=jt(15775021);y(new $n(1,28,8,Math.PI+1.05/2,Wl-1.05,.4,Math.PI/2-.4+.07),R,0,0,0,gt.yoke).scale.set(.213,.27,.232);let G=(j,yt)=>new F(-.213*Math.cos(j)*Math.sin(yt),.27*Math.cos(yt),.232*Math.sin(j)*Math.sin(yt)).multiplyScalar(1.012),z=Math.PI+1.05/2,Y=Math.PI+Wl-1.05/2,H=[];for(let j=0;j<=8;j++)H.push(G(z,Math.PI/2-(Math.PI/2-.4)*j/8));for(let j=1;j<24;j++)H.push(G(z+(Y-z)*j/24,.4));for(let j=0;j<=8;j++)H.push(G(Y,.4+(Math.PI/2-.4)*j/8));let $=new ss(H);y(new na($,80,.014,6),N,0,0,0,gt.yoke)}gt.hips=x(n,.16),gt.chest=x(t,.175),gt.neck=p(i,.065,.06),gt.arms=[-1,1].map(_=>({s:_,up:p(t,.065,.075),fore:p(i,.048,.058),sh:x(t,.08),el:x(i,.06),hand:x(u,.088),cuff:p(u,.062,.072)})),gt.collar=y(new _n(.088,.1,.07,14,1,!0),g,0,0,0);let w=gt.head=new Se;ni.add(w);let v=(_,M,C,A,D)=>y(_,M,C-.11,A-1.9,D,w),P=(_,M,C,A,D)=>v(new $n(M,12,10),_,C,A,D);P(i,.19,.13,2.08,0),v(new ns(.04,.08,3,8),i,.33,2.055,0).rotation.z=.85,P(r,.085,.24,1.95,0).scale.set(1,.8,1.4);for(let _ of[-1,1])P(r,.055,.315,1.99,_*.085).scale.set(1,.62,2.1),P(r,.03,.3,2.012,_*.15).scale.set(1,.7,1.4),v(new we(.03,.085,.125),l,.315,2.12,_*.092),v(new we(.008,.02,.06),o,.332,2.145,_*.092),v(new we(.3,.025,.025),a,.17,2.13,_*.18),P(i,.045,.11,2.08,_*.19);v(new we(.03,.025,.08),a,.325,2.14,0),P(r,.17,.04,2.08,0).scale.set(1,.9,1.08),v(new $n(.205,14,8,0,Wl,0,Math.PI/2.2),a,.11,2.15,0).rotation.z=.12;{let _=v(new ea(.203,.034,8,24),a,.11,2.165,0);_.rotation.order="ZXY",_.rotation.set(Math.PI/2,0,.12)}let T=gt.upper=new Se;ni.add(T);for(let _ of[gt.torso,gt.vest,gt.yoke,gt.chest,gt.neck,w,gt.collar,...gt.arms.flatMap(M=>[M.up,M.fore,M.sh,M.el,M.hand,M.cuff])])T.add(_);gt.beard=Array.from({length:44},(_,M)=>m(r,.11*(1-M/44*.75),0,0,0,w))}var he=(i,t,e)=>new F(i,t,e),$f=he(0,1,0);function Ui(i,t,e){let n=e.clone().sub(t),s=n.length();i.position.copy(t).addScaledVector(n,.5),i.scale.set(1,s,1),i.quaternion.setFromUnitVectors($f,n.divideScalar(s||1))}var Tf=new ss(Array.from({length:6},()=>he(0,0,0))),cn=0,ds="r",wa=0,Py={u:{at:[0,.5,-.05],rx:.42,a:.55,hip:.92,z:-.22,h:[[0,.86,-.92],null]},d:{at:[0,.5,.05],rx:-.42,a:.55,hip:.92,z:.22,h:[null,[0,.86,.92]]},l:{at:[-.38,.68,0],rx:.12,a:-.12,hip:.98,z:-.08,h:[[-.66,.71,-.14],null]},r:{at:[0,.38,0],rx:0,a:1.28,hip:.9,z:0,h:[null,[.29,.43,.13]]}},Iy={u:{by:.36,rz:.42,ry:0,a:.95,hip:.9,h:[[.78,.76,-.2],[.78,.76,.2]]},d:{by:.42,rz:-.45,ry:0,a:.35,hip:.9,h:[null,[-.66,.7,.24]]},l:{by:.45,rz:.1,ry:.38,a:1,hip:.9,h:[[.38,.53,.07],null]},r:{by:.3,rz:0,ry:.06,a:1.18,hip:.86,h:[[-.26,.92,.1],null]}},Xl=(i,t,e)=>i+(t-i)*e;function Kf(i,t,e,n,s,r){t&&ds!==Rt.type&&(ds=Rt.type,cn*=.45),Xh*=Math.exp(-i*5),cn+=(t-cn)*Math.min(1,i*14),Math.abs(t-cn)<.01&&(cn=t);let a=cn,o=(fe?Iy:Py)[ds];gt.deck.visible=!fe;for(let v of gt.skis)v.visible=fe;let l=fe?0:o.z*a,c=he(-.04-.08*a,Xl(1.12-.22*e,o.hip,a)-.34*Xh*(1-a),l*.4),h=Xl(.18+.25*e,o.a,a),u=c.clone().add(he(Math.sin(h)*.62,Math.cos(h)*.62,l)),d=[];if(fe){let v=Xl(.08,o.by,a);gt.skis.forEach((P,T)=>{let _=T?1:-1,M=ds==="r";P.position.set(0,v+(ds==="l"&&_>0?.08*a:0)+(M&&_>0?.34*a:0),_*(M&&_>0?.16:.21)),P.rotation.set(0,_*o.ry*a,M?(_>0?-.8:.14)*a:o.rz*a,"YZX"),d.push(he(0,.14,0).applyEuler(P.rotation).add(P.position))})}else{let v=gt.deck;v.position.set(o.at[0]*a,Xl(.08,o.at[1],a),o.at[2]*a),v.rotation.set(o.rx*a,0,0);for(let P of[-1,1])d.push(he(0,.14,P*.46).applyEuler(v.rotation).add(v.position))}gt.legs.forEach((v,P)=>{let T=d[P],_=he(.2+.14*e+(!fe&&ds==="l"?.06:.16)*a,(T.y+c.y)/2+.02,v.s*(fe?.2:.36)+(fe?0:l*.3)),M=c.clone().add(he(0,0,v.s*.12));v.boot.position.copy(T),v.boot.position.x+=.03,v.boot.rotation.set(fe?0:gt.deck.rotation.x,0,fe?gt.skis[P].rotation.z:0),Ui(v.shin,T,_),Ui(v.thigh,_,M),v.knee.position.copy(_)}),gt.hips.position.copy(c),wa+=((Math.cos(S.stance)<0?1:0)-wa)*Math.min(1,i*9);let f=fe?-.75*wa*(1-a):0,g=he(c.x,0,c.z),y=c.clone().sub(g),m=u.clone().sub(g);gt.upper.position.copy(g),gt.upper.rotation.y=f,gt.chest.position.copy(m),Ui(gt.torso,y,m);{let v=y.clone().lerp(m,.14),P=y.clone().lerp(m,.93);Ui(gt.vest,v,P),gt.vest.scale.z=1.094,gt.yoke.position.copy(P),gt.yoke.quaternion.copy(gt.vest.quaternion)}let p=m.clone().add(he(.05*a,.19,0));Ui(gt.neck,m,p),gt.head.position.copy(p),gt.collar.position.copy(m.clone().lerp(p,.62)),gt.collar.quaternion.setFromUnitVectors(he(0,1,0),p.clone().sub(m).normalize()),gt.head.rotation.y=fe?-2.6*wa*(1-a*.6)-f:Math.PI/2-Math.PI*wa,gt.arms.forEach((v,P)=>{let T=m.clone().add(he(-.01,-.05,v.s*.19)),_=o.h[P],M,C;if(fe){let H=n?.14:.08;C=T.clone().add(he(-.02,-.33,v.s*(H+.03))),M=C.clone().add(he(.25,-.2,v.s*.03))}else M=n?he(.14,u.y-.12,v.s*.82).sub(g):he(.22,u.y-.55,v.s*.6).sub(g);let A=(fe?he(-.15,u.y-.2,v.s*.62):he(-.2,u.y+.4,v.s*.75)).sub(g),D=M.clone().lerp(_?he(..._).sub(g):A,a),R=D.clone().sub(T),N=R.length(),I=Math.max(.35,N/2),k=T.clone().addScaledVector(R,.5),G=he(-.2,-.3,v.s),z=R.clone().normalize();G.addScaledVector(z,-G.dot(z)).normalize();let Y=k.addScaledVector(G,Math.sqrt(Math.max(0,I*I-N*N/4)));C&&Y.lerp(C,1-a),Ui(v.up,T,Y),Ui(v.fore,Y,D),Ui(v.cuff,D.clone().addScaledVector(Y.clone().sub(D).normalize(),.15),D),v.sh.position.copy(T),v.el.position.copy(Y),v.hand.position.copy(D)}),ni.rotation.y=fe?Math.PI/2:0;let x=(v,P)=>Math.sin(r*(9+s*.15)-v*1.3+P)*v*.022*Math.min(1.4,.4+s/20),w=Tf.points;[[.17,.04,0],[.13,-.09,.17],[-.08,-.07,.29],[-.4,0,.33],[-.72,.05,.33],[-1.02,.08,.32]].forEach((v,P)=>{let T=P>2?P-2:0;w[P].set(v[0],v[1]+x(T,0),v[2]+x(T,1.7)*.7)}),gt.beard.forEach((v,P)=>v.position.copy(Tf.getPoint(P/43)))}var Ly=[gt.torso,gt.vest,gt.yoke,gt.chest,gt.neck,gt.collar,gt.head,gt.hips];vi.add(ni);vi.scale.setScalar(1.3);vi.position.y=-.8;$e.add(vi);Ae.add($e);var Aa=new ce(new gi(1,1),new Bn({map:Jf,color:1911388,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Ae.add(Aa);var wf=new qe,Dy=new qe,Ny=new F(0,0,1),Uy=new wn,Fy=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d");return t.fillStyle="#fff",t.beginPath(),t.arc(16,16,15,0,7),t.fill(),new Jn(i)})();function Qf(i,t){let e=new me;e.setAttribute("position",new be(new Float32Array(i*3).fill(1e5),3));let n=new es(e,new Ci({color:16777215,size:t,map:Fy,depthWrite:!1,transparent:!0,opacity:.85}));return n.frustumCulled=!1,Ae.add(n),n}var Oy=Qf(360,.2),kh=Array.from({length:360},()=>({l:0})),Af=0;function tu(i,t,e,n,s){for(;n--;){let r=kh[Af=(Af+1)%kh.length];Object.assign(r,{x:i,y:t,z:e,vx:(Math.random()-.5)*s,vy:Math.random()*s*.7,vz:(Math.random()-.5)*s,l:.3+Math.random()*.4})}}var By=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Jn(i)})(),nc=240,jf=Array.from({length:nc},()=>({l:0,L:1,x:0,y:0,z:0,vx:0,vy:0,vz:0})),Pa=new me,Rf=0;Pa.setAttribute("position",new be(new Float32Array(nc*3).fill(1e5),3));Pa.setAttribute("color",new be(new Float32Array(nc*4),4));var tp=new es(Pa,new Ci({size:1.25,map:By,vertexColors:!0,transparent:!0,depthWrite:!1}));tp.frustumCulled=!1;Ae.add(tp);function ic(i,t,e,n,s,r){for(;n--;){let a=jf[Rf=(Rf+1)%nc],o=Math.random()*6.283,l=r?s*(.5+Math.random()*.7):s*(Math.random()-.5);Object.assign(a,{x:i,y:t,z:e,vx:r?Math.cos(o)*l:l,vy:(r?.9:.3)+Math.random()*s*.35,vz:r?Math.sin(o)*l:s*(Math.random()-.5),l:.6+Math.random()*.7}),a.L=a.l}}var cr=Qf(350,.14);{let i=cr.geometry.attributes.position.array;for(let t=0;t<i.length;t++)i[t]=Math.random()*40}var Hh=170,ii=[],Ra=!0,Cf=new Bn({color:16777215,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,side:Le,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Gh=new Bn({color:9677012,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1,side:Le,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),zy=[Gh,Gh,Cf,Cf].map(i=>{let t=new me;t.setAttribute("position",new be(new Float32Array(Hh*18),3)),t.setAttribute("color",new be(new Float32Array(Hh*24),4)),t.setDrawRange(0,0);let e=new ce(t,i);return e.frustumCulled=!1,Ae.add(e),e});function ep(){let i=fe?[[-.32,.09],[.32,.09],[-.52,.05],[.52,.05]]:[[0,.3],null,[-.42,.07],[.42,.07]];for(let t=0;t<4;t++){let e=zy[t];if(e.visible=!!i[t],!e.visible)continue;let n=e.geometry.attributes.position.array,s=e.geometry.attributes.color.array,r=i[t][0],a=i[t][1],o=0,l=0;for(let c=1;c<ii.length;c++){let h=ii[c],u=ii[c-1];if(h.brk)continue;let d=u.x+u.sx*r,f=u.z+u.sz*r,g=h.x+h.sx*r,y=h.z+h.sz*r,m=[[d-u.sx*a,u.y,f-u.sz*a],[d+u.sx*a,u.y,f+u.sz*a],[g+h.sx*a,h.y,y+h.sz*a],[g-h.sx*a,h.y,y-h.sz*a]],p=Math.min(1,c/38);for(let x of[0,1,2,0,2,3])n.set(m[x],o),o+=3,s[l++]=1,s[l++]=1,s[l++]=1,s[l++]=p}e.geometry.attributes.position.needsUpdate=!0,e.geometry.attributes.color.needsUpdate=!0,e.geometry.setDrawRange(0,o/3)}}function ky(){if(S.air||S.bail){Ra=!0;return}let i=ii[ii.length-1];i&&!Ra&&Math.hypot(S.x-i.x,S.z-i.z)<.7||(ii.push({x:S.x,y:ue(S.x,S.z)+.1,z:S.z,sx:Math.cos(S.yaw),sz:Math.sin(S.yaw),brk:Ra}),Ra=!1,ii.length>Hh&&ii.shift(),ep())}var Ia=[],np=new Bn({color:11190240,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Pf=0;for(let i=0;i<14;i++){let t=new ce(new Jr(1,16),np);t.visible=!1,Ae.add(t),Ia.push(t)}function ip(i,t,e){let n=Ia[Pf=(Pf+1)%Ia.length],s=.6,r=(ue(i+s,t)-ue(i-s,t))/(2*s),a=(ue(i,t+s)-ue(i,t-s))/(2*s);n.position.set(i,ue(i,t)+.09,t),n.quaternion.setFromUnitVectors(he(0,0,1),he(-r,1,-a).normalize()),n.scale.set(e,e,1),n.visible=!0}function sp(){ii.length=0,Ra=!0,ep(),Ia.forEach(i=>i.visible=!1),Gh.color.setHex(Pt.shade),np.color.setHex(Pt.shade)}var hr=170,Gn={x:new Float32Array(hr),z:new Float32Array(hr),ph:Float32Array.from({length:hr},()=>Math.random()*6.28)},ms=new me;ms.setAttribute("position",new be(new Float32Array(hr*3).fill(1e5),3));ms.setAttribute("color",new be(new Float32Array(hr*4),4));var Hy=(()=>{let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),t.fillStyle="#fff",t.fillRect(15,2,2,28),t.fillRect(2,15,28,2),new Jn(i)})(),eu=new es(ms,new Ci({size:.34,map:Hy,vertexColors:!0,transparent:!0,depthWrite:!1}));eu.frustumCulled=!1;Ae.add(eu);function Gy(i){if(eu.visible=!!Pt.spark,!Pt.spark)return;let t=ms.attributes.position.array,e=ms.attributes.color.array;for(let n=0;n<hr;n++)(!Gn.z[n]||Gn.z[n]>S.z+10||Gn.z[n]<S.z-95||Math.abs(Gn.x[n]-S.x)>50)&&(Gn.x[n]=S.x+(Math.random()-.5)*90,Gn.z[n]=S.z-6-Math.random()*85,t[n*3]=Gn.x[n],t[n*3+1]=ue(Gn.x[n],Gn.z[n])+.14,t[n*3+2]=Gn.z[n]),e[n*4]=e[n*4+1]=e[n*4+2]=1,e[n*4+3]=Math.pow(Math.max(0,Math.sin(i*2.6+Gn.ph[n])),14)*Pt.spark;ms.attributes.position.needsUpdate=ms.attributes.color.needsUpdate=!0}var Vh=qt("fx"),Oe=Vh.getContext("2d"),Vy=Array.from({length:22},()=>({a:Math.random()*6.283,p:Math.random(),l:.12+Math.random()*.18,s:.9+Math.random()*.8})),Fh=!1,sr=new F;function Wy(i){let t=Te==="play"?Math.max(0,Math.min(1,(S.v-22)/13)):0,e=Vh.width,n=Vh.height,s=e/2,r=n/2,a=Math.hypot(s,r);sr.copy(ye.position).addScaledVector(ei.sd.value,500).project(ye);let o=sr.z<1?Math.max(0,Math.min(1,(1.3-Math.max(Math.abs(sr.x),Math.abs(sr.y)))*2.2)):0;if(t<.02&&o<.02){Fh&&(Oe.clearRect(0,0,e,n),Fh=!1);return}if(Fh=!0,Oe.clearRect(0,0,e,n),t>=.02){let l=Wi?1.35:1,c=Oe.createRadialGradient(s,r,a*.5,s,r,a);c.addColorStop(0,"rgba(235,245,255,0)"),c.addColorStop(1,"rgba(235,245,255,"+(.42*t*l).toFixed(3)+")"),Oe.fillStyle=c,Oe.fillRect(0,0,e,n),Oe.lineCap="round",Oe.lineWidth=1.3;for(let h of Vy){h.p=(h.p+i*h.s*(.8+t))%1;let u=a*(.55+.45*h.p),d=u+a*h.l*(.5+t),f=Math.cos(h.a),g=Math.sin(h.a);Oe.strokeStyle="rgba(255,255,255,"+(.5*t*l*Math.sin(h.p*3.14)).toFixed(3)+")",Oe.beginPath(),Oe.moveTo(s+f*u,r+g*u*.9),Oe.lineTo(s+f*d,r+g*d*.9),Oe.stroke()}}if(o>.02){let l=(sr.x*.5+.5)*e,c=(-sr.y*.5+.5)*n,h=new wt(Pt.sun[0]),u=Math.round(h.r*255)+","+Math.round(h.g*255)+","+Math.round(h.b*255),d=Oe.createRadialGradient(l,c,0,l,c,n*.75);d.addColorStop(0,"rgba("+u+","+(.5*o).toFixed(3)+")"),d.addColorStop(.25,"rgba("+u+","+(.16*o).toFixed(3)+")"),d.addColorStop(1,"rgba("+u+",0)"),Oe.fillStyle=d,Oe.fillRect(0,0,e,n);for(let[f,g,y]of[[.45,.07,.16],[.85,.045,.12],[1.35,.11,.1],[1.8,.06,.12]]){let m=l+(s-l)*f,p=c+(r-c)*f;Oe.fillStyle="rgba("+u+","+(y*o).toFixed(3)+")",Oe.beginPath(),Oe.arc(m,p,n*g,0,7),Oe.fill()}}}var Ee,lr,gs=!!Ln.get("mm_mute");function vs(){if(Ee){Ee.state==="suspended"&&Ee.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ee=new i;let t=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate),e=t.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let n=Ee.createBufferSource();n.buffer=t,n.loop=!0;let s=Ee.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=.6,lr=Ee.createGain(),lr.gain.value=0,n.connect(s),s.connect(lr),lr.connect(Ee.destination),n.start()}function dr(i,t,e,n,s,r){if(!Ee||gs)return;let a=r||Ee.currentTime,o=Ee.createOscillator(),l=Ee.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(Ee.destination),o.start(a),o.stop(a+t)}var Oh=20,rp=13,hn=Math.PI*2,Te="menu",fr="free",qi=0,sc=0,Xy=0,Oi=0,Vi=1,Wh=0,_s=0,rc=new Set,S={x:0,y:0,z:0,vy:0,v:8,yaw:0,air:!1,spin:0,flip:0,grab:0,airT:0,charge:0,charging:!1,bail:0,safe:0,dist:0,stance:0,grabs:{}},Rt={steer:0,tilt:0,jump:!1,grab:!1,type:"r"},qy=2.5,Yy=new qe,Zy=new qe,Jy=new qe().setFromAxisAngle(new F(0,0,1),-.3),$y=new qe().setFromAxisAngle(new F(1,0,0),.85),Xh=0,fe=!!Ln.get("mm_ski"),Wi=!!Ln.get("mm_fpv"),ar=0,$l=0,or=0,Kl=0,ps=0,Ky={board:{u:"Nose Grab",d:"Tail Grab",l:"Method",r:"Indy"},ski:{u:"Truck Driver",d:"Tail Grab",l:"Mute",r:"Japan"}},ap=i=>Ky[fe?"ski":"board"][i];function Ua(i){fr=i,Vi=1,Wh=Hi,ar=$l=or=Kl=ps=0,sp(),_s=i==="auto"?9:0,zf=1+Math.floor(Math.random()*999),fs.length=0,[...yn.keys()].forEach(jh),rc.clear(),Object.assign(S,{x:0,z:0,v:9,yaw:0,air:!1,spin:0,flip:0,grab:0,airT:0,charge:0,charging:!1,bail:0,safe:1,dist:0,stance:0}),ec(0,0,!0),S.y=ue(0,0),S.vy=-S.v*Pt.slope,qi=0,sc=0,Xy=Ln.get("mm4_"+Wh+"_"+i),Ms("play")}function op(){let i="mm4_"+Wh+"_"+fr;fr!=="auto"&&qi>Ln.get(i)&&Ln.set(i,qi)}function Ql(i){qt("msg").textContent=i,sc=1.8}function qh(){ic(S.x,S.y+.2,S.z,34,5,!0),Vi=1,ip(S.x,S.z,1.6),S.bail=1.3,S.air=!1,S.spin=S.flip=S.grab=0,S.grabs={},S.charging=!1,S.y=ue(S.x,S.z),S.v=6,S.vy=0,Oi=.4,Ql("Crudada!"),dr(160,.35,"sawtooth",.14,50),tu(S.x,S.y+.5,S.z,60,7)}function lp(){S.vy=Math.max(S.vy,-2)+6.5+5*S.charge,S.air=!0,S.airT=0,S.spin=S.flip=S.grab=0,S.grabs={},S.y+=.05,S.charging=!1,S.charge=0,S.fresh=!0,dr(260,.18,"square",.07,620)}var jl=(i,t)=>i-Math.round(i/t)*t;function Qy(i,t,e){let n=i*180;if(!t)return n?n>=540?"Flat "+n:String(n):"";let s=e?"Backflip":"Frontflip";if(!i)return t>1?t+"\xD7 "+s:s;let r=["","","Double ","Triple ","Quad "][Math.min(t,4)];return t===1?(n>=720?e?"Cork ":"Bio ":e?"Rodeo ":"Misty ")+n:n<=540&&e?r+"Underflip "+n:r+(e?"Cork ":"Bio ")+n}function jy(){let i=jl(S.spin,Math.PI),t=jl(S.flip,hn);if(S.air=!1,Xh=Math.min(1,.25+S.airT*.6),Math.abs(i)>.8||Math.abs(t)>1)return qh();let e=Math.round(Math.abs(S.flip)/hn),n=Math.round(Math.abs(S.spin)/Math.PI),s=0,r=[];n&&(s+=n*n*200),e&&(s+=e*e*600);let a=Qy(n,e,S.flip>0);a&&r.push(a);let o=Object.keys(S.grabs).filter(l=>S.grabs[l]>.2);if(o.length&&(s+=Math.round(S.grab*400)+150*(o.length-1),r.push(o.map(ap).join(" + "))),S.airT>.8&&(s+=Math.round(S.airT*100)),[n,e,o.length].filter(Boolean).length>1&&(s=Math.round(s*1.5)),S.sw&&s&&(s=Math.round(s*1.3)),s){let l=Vi;s*=l,r.length&&(Vi=Math.min(5,Vi+1)),qi+=s,Ql((S.sw?!fe&&n?"Cab ":"Switch ":"")+(r.join(" ")||"Sgol")+"  +"+s+(l>1?"  \xD7"+l:"")),dr(660,.1,"square",.08,0),dr(990,.2,"square",.07,0,Ee&&Ee.currentTime+.09)}S.stance=(S.stance+n*Math.PI)%hn,S.spin=S.flip=S.grab=0,S.grabs={},ip(S.x,S.z,.7+Math.min(1,S.airT/1.5)),tu(S.x,S.y+.2,S.z,35,5),ic(S.x,S.y+.15,S.z,22+Math.min(30,S.airT*18|0),4+Math.min(4,S.airT*3),!0)}function cp(i){S.safe=Math.max(0,S.safe-i),fr==="auto"&&(pr!==null||Rt.jump||La||ki.size?_s=0:_s+=i,_s>=Yh?nv(i):Pn=null),S.bail>0&&(S.bail-=i,S.bail<=0&&(S.bail=0,S.safe=1.5));let t=S.bail?0:Rt.steer;S.air||(S.yaw+=t*1.9*i,S.yaw-=S.yaw*(t?0:.6)*i,S.yaw=Math.max(-1.35,Math.min(1.35,S.yaw)));let e=Math.sin(S.yaw),n=-Math.cos(S.yaw),s=S.z+n*S.v*i,r=S.x+e*S.v*i,a=In(S.x,S.z);if(a.v>1&&ue(r,s)-S.y>S.v*i*1.1+.08){let c=Math.sign(a.c-S.x);r=S.x+c*S.v*i*.8,S.yaw=c*.35,S.v*=1-i*.8}if(!S.air&&ue(r,s)-S.y>1&&ue(S.x,s)-S.y<=1&&(S.yaw*=.3,r=S.x),S.air){S.airT===0&&(S.sw=Math.cos(S.stance)<0,S.fdir=0,S.sdir=0),S.airT+=i,S.armed=!1,S.vy-=rp*i,S.y+=S.vy*i,Rt.jump||(S.fresh=!1),t&&!S.sdir&&S.airT>.05&&(S.sdir=Math.sign(t));let c=S.sdir?(-S.sdir*S.spin%Math.PI+Math.PI)%Math.PI:0;if(t&&S.airT>.05&&t*S.sdir>0)S.spin-=t*6.5*i;else if(S.sdir&&c>.5&&c<Math.PI-.02)S.spin-=S.sdir*Math.min(Math.PI-c,Math.max(.45,(Math.PI-c)*2.2)*i);else{let u=jl(S.spin,Math.PI);S.spin-=Math.sign(u)*Math.min(Math.abs(u),Math.abs(u)<1.2?4*i:0)}Rt.tilt&&!S.fdir&&S.airT>.05&&(S.fdir=Math.sign(Rt.tilt));let h=S.fdir?(S.fdir*S.flip%hn+hn)%hn:0;if(Rt.tilt&&S.airT>.05&&Rt.tilt*S.fdir>0)S.flip+=Rt.tilt*7*i;else if(S.fdir&&h>1&&h<hn-.02)S.flip+=S.fdir*Math.min(hn-h,Math.max(.5,(hn-h)*2.2)*i);else{let u=jl(S.flip,hn);S.flip-=Math.sign(u)*Math.min(Math.abs(u),Math.abs(u)<1.6?4.5*i:0)}Rt.grab&&(S.grab+=i,S.grabs[Rt.type]=(S.grabs[Rt.type]||0)+i)}else{let c=(ue(S.x+e*.6,S.z+n*.6)-ue(S.x-e*.6,S.z-n*.6))/1.2;S.v+=(-Oh*.7*c/Math.hypot(1,c)-.0062*S.v*S.v-Math.abs(t)*S.v*.12)*i,S.v=Math.max(S.bail?4:7,Math.min(Pt.vmax||32,S.v));let h=S.y+S.vy*i-Oh*i*i,u=ue(r,s);if(u<h-.02&&!S.bail?(S.air=!0,S.airT=0,S.spin=S.flip=S.grab=0,S.grabs={},S.charging=!1,S.fresh=!0,S.vy-=Oh*i,S.y=h):(S.vy=Math.min((u-S.y)/i,S.v*.75),S.y=u,Math.random()<.4+Math.abs(t)*1.2&&tu(S.x-e,S.y+.1,S.z-n,2+(Math.abs(t)*5|0)+(S.v>20?2:0),3+S.v*.08),Math.random()<.2+Math.abs(t)*.9+S.v*.01&&ic(S.x-e,S.y+.12,S.z-n,1+(Math.abs(t)*2|0),1.4+S.v*.06)),S.charging&&(S.charge=Math.min(1,S.charge+i*1.8)),S.spin&&(S.spin-=Math.sign(S.spin)*Math.min(Math.abs(S.spin),9*i)),Math.abs(Rt.tilt)<.2)S.armed=!0,S.hold=0;else if(S.armed&&Math.abs(Rt.tilt)>.6&&!S.bail){S.hold+=i;let d=Rt.tilt>0?Math.PI:0;S.hold>.15&&(S.armed=!1,Math.abs(S.stance-d)>1&&(S.stance=d,S.spin=d?-Math.PI:Math.PI,Ql(d?"Switch":"Anavant")))}}S.dist+=S.v*i,S.x=r,S.z=s,S.air&&S.y<=ue(S.x,S.z)&&(S.y=ue(S.x,S.z),S.vy<-19&&(Oi=.2),jy(),S.vy=(ue(S.x+e,S.z+n)-S.y)*S.v);let o=Math.floor(S.x/ee),l=Math.floor(S.z/ee);for(let c=o-1;c<=o+1;c++)for(let h=l-1;h<=l+1;h++){let u=yn.get(c+","+h);if(u){if(!S.bail&&!S.safe){for(let d of u.o.trees)Math.hypot(d.x-S.x,d.z-S.z)<.55*d.s+.3&&S.y<sn(d.x,d.z)+4*d.s&&qh();for(let d of u.o.rocks)Math.hypot(d.x-S.x,d.z-S.z)<d.s+.2&&S.y<sn(d.x,d.z)+d.s*1.3&&qh()}u.cake&&Math.hypot(u.cake.position.x-S.x,u.cake.position.z-S.z)<1.8&&Math.abs(u.cake.position.y-S.y-.8)<2.4&&(rc.add(u.o.cake.key),u.g.remove(u.cake),u.cake=null,qi+=250,Ql("Turta da nuschs! +250"),dr(880,.08,"triangle",.14,0),dr(1320,.18,"triangle",.12,0,Ee&&Ee.currentTime+.07))}}}var Pn=null,La=!1,Yh=2.5;function If(i){let t=Math.sin(i),e=-Math.cos(i),n=S.v*1.1,s=0;for(let r of yn.values())for(let[a,o]of[[r.o.trees,1.5],[r.o.rocks,1.6]])for(let l of a){let c=l.x-S.x,h=l.z-S.z,u=c*t+h*e;u<0||u>n||Math.abs(c*e-h*t)<o+.4&&(s+=2-u/n)}for(let r=8;r<=36;r+=7)In(S.x+t*r,S.z+e*r).v>5&&(s+=1.5);return s}function tv(){let i=0,t=S.y,e=S.vy,n=Math.sin(S.yaw)*S.v,s=-Math.cos(S.yaw)*S.v;for(;i<8&&(i+=.05,e-=rp*.05,t+=e*.05,!(t<=ue(S.x+n*i,S.z+s*i))););return i}function ev(i){let t=i-rr.res,e=Math.random()<.5?-1:1,n=Math.random()<.5?-1:1,s=t>.45?Math.min(rr.maxH,Math.floor(t/rr.hs)):0,r=t>rr.fl0?Math.min(rr.maxF,Math.floor(t/rr.fs)):0;return{T:i,type:"udlr"[Math.random()*4|0],spin:s*Math.PI*e,flip:r*hn*n,grab:t>.25}}var rr={res:.4,hs:.5,fs:1,fl0:.95,maxH:6,maxF:3};function nv(i){if(Rt.steer=Rt.tilt=0,Rt.grab=!1,S.bail){Pn=null;return}if(S.air){Pn||(Pn=ev(tv()));let r=Pn.spin-S.spin,a=Pn.flip-S.flip;S.airT>.08&&(Math.abs(r)>.02&&(Rt.steer=-Math.sign(r)*Math.min(1,Math.abs(r)/(6.5*i))),Math.abs(a)>.02&&(Rt.tilt=Math.sign(a)*Math.min(1,Math.abs(a)/(7*i)))),Rt.type=Pn.type,Rt.grab=Pn.grab&&S.airT>.15&&S.airT<Pn.T-.22;return}Pn=null;let t=null,e=1e9;for(let r of yn.values()){let a=r.o.kick;if(!a)continue;let o=S.z-(a.z-a.len),l=Math.abs(a.x-S.x);o<0||o>95||l>Math.max(a.w*.4,(o-a.len)*.6)||o+l*1.5<e&&(e=o+l*1.5,t=a)}let n=0;if(t){let r=t.z-t.len,a=S.z-t.z>6?t.z+3:r-4;if(n=Math.atan2(t.x-S.x,Math.max(2,S.z-a)),S.z-r<Math.max(1.2,S.v*.07)&&Math.abs(S.x-t.x)<t.w/2){S.charge=1,lp();return}}if(!(t&&S.z-t.z<5)&&If(n)>0){let r=1e9,a=n;for(let o=-1.05;o<=1.06;o+=.15){let l=If(o)*10+Math.abs(o-n);l<r&&(r=l,a=o)}n=a}Rt.steer=Math.max(-1,Math.min(1,(n-S.yaw)*3.5))}var pr=null,Zh=0,Jh=0,Da=qt("stick"),nu=qt("knob"),Lf=-1,ac=Date.now(),Bh=3e4;function Ms(i){Te=i,ac=Date.now(),Rt.jump=Rt.grab=!1,Rt.steer=Rt.tilt=0,nu.style.transform="",S.charging=!1,pr=null,qt("menu").hidden=i!=="menu",qt("pause").hidden=i!=="pause",qt("hud").hidden=i==="menu",qt("pad").hidden=i!=="play",qt("pbtn").hidden=i!=="play",qt("pslot").hidden=i!=="play",i==="play"?qt("pslot").insertBefore(qt("tools"),qt("pbtn")):i==="menu"&&qt("mslot").appendChild(qt("tools")),Pn=null,qt("gname").textContent="",qt("grab").dataset.d=""}var ql=55,Df=(i,t)=>Math.abs(i)<t?0:Math.sign(i)*(Math.abs(i)-t)/(1-t);Da.addEventListener("pointerdown",i=>{i.preventDefault(),vs(),pr=i.pointerId,Zh=i.clientX,Jh=i.clientY,Da.setPointerCapture(i.pointerId)});Da.addEventListener("pointermove",i=>{if(i.pointerId!==pr)return;let t=(i.clientX-Zh)/ql,e=(i.clientY-Jh)/ql,n=Math.hypot(t,e);n>1&&(Zh+=(t-t/n)*ql,Jh+=(e-e/n)*ql,t/=n,e/=n),Rt.steer=Df(t,.18),Rt.tilt=Df(e,.35),nu.style.transform="translate("+t*42+"px,"+e*42+"px)"});var hp=i=>{i.pointerId===pr&&(pr=null,Rt.steer=Rt.tilt=0,nu.style.transform="")};Da.addEventListener("pointerup",hp);Da.addEventListener("pointercancel",hp);function iu(){Rt.jump=!0,Te==="play"&&!S.air&&!S.bail&&(S.charging=!0,S.charge=0)}function su(){Rt.jump=!1,Te==="play"&&S.charging&&!S.air&&!S.bail&&lp(),S.charging=!1}function iv(i,t,e){i.addEventListener("pointerdown",n=>{n.preventDefault(),vs(),i.setPointerCapture(n.pointerId),t()}),i.addEventListener("pointerup",e),i.addEventListener("pointercancel",()=>{Rt.jump=Rt.grab=!1,S.charging=!1})}iv(qt("jump"),iu,su);{let i=qt("grab"),t=null,e=0,n=0,s=()=>{qt("gname").textContent=Rt.grab?ap(Rt.type):"",i.dataset.d=Rt.grab?Rt.type:""};i.addEventListener("pointerdown",a=>{a.preventDefault(),vs(),t=a.pointerId,e=a.clientX,n=a.clientY,i.setPointerCapture(t),Rt.grab=!0,La=!0,Rt.type="r",s()}),i.addEventListener("pointermove",a=>{if(a.pointerId!==t)return;let o=a.clientX-e,l=a.clientY-n;Math.hypot(o,l)<18||(Rt.type=Math.abs(o)>Math.abs(l)?o>0?"r":"l":l>0?"d":"u",s())});let r=a=>{a.pointerId===t&&(t=null,Rt.grab=!1,La=!1,s())};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}var ki=new Set,up=()=>{Rt.steer=(ki.has("ArrowRight")?1:0)-(ki.has("ArrowLeft")?1:0),Rt.tilt=(ki.has("ArrowDown")?1:0)-(ki.has("ArrowUp")?1:0)};matchMedia("(hover:hover) and (pointer:fine)").matches&&document.body.classList.add("dt");["pointerdown","pointermove","touchstart","wheel"].forEach(i=>addEventListener(i,()=>{ac=Date.now()},{passive:!0}));addEventListener("keydown",i=>{if(ac=Date.now(),i.code==="Space"&&Te==="menu"){if(i.preventDefault(),i.repeat)return;vs(),document.activeElement&&document.activeElement.blur(),Ua("free");return}if(i.repeat)return;vs(),ki.add(i.code),up(),i.code==="Space"&&iu(),i.code==="ShiftLeft"&&(Rt.grab=!0);let t={KeyW:"u",KeyS:"d",KeyA:"l",KeyD:"r"}[i.code];t&&(Rt.type=t,Rt.grab=!0,La=!0),i.code==="KeyC"&&Te==="play"&&mp(),(i.code==="KeyP"||i.code==="Escape")&&(Te==="play"||Te==="pause")&&qt(Te==="pause"?"resume":"pbtn").click()});addEventListener("keyup",i=>{ki.delete(i.code),up(),i.code==="Space"&&su(),i.code==="ShiftLeft"&&(Rt.grab=!1),"KeyW KeyA KeyS KeyD".split(" ").includes(i.code)&&!["KeyW","KeyA","KeyS","KeyD"].some(t=>ki.has(t))&&(Rt.grab=!1,La=!1)});var Yi=(i,t)=>qt(i).addEventListener("click",()=>{vs(),t(),document.activeElement&&document.activeElement.blur()});Yi("free",()=>Ua("free"));Yi("watch",()=>Ua("auto"));Yi("pbtn",()=>Te==="play"&&Ms("pause"));Yi("resume",()=>Ms("play"));var dp=()=>{op(),Ms("menu"),_p()};Yi("m1",dp);var fp=()=>{qt("snd").textContent=gs?"\u{1F507}":"\u{1F50A}",qt("snd").title="Tun: "+(gs?"deactiv\xE0":"activ\xE0")};Yi("snd",()=>{gs=!gs,Ln.set("mm_mute",gs?1:0),fp()});fp();var pp=()=>{qt("cam").textContent=Wi?"\u{1F441}":"\u{1F3A5}",qt("cam").title="Camera: "+(Wi?"FPV":"Terza persuna")},mp=()=>{Wi=!Wi,Ln.set("mm_fpv",Wi?1:0),pp()},Yl=qt("fsbtn"),Nf=document.documentElement;if(Nf.requestFullscreen&&document.fullscreenEnabled!==!1){Yl.hidden=!1;let i=()=>document.fullscreenElement?document.exitFullscreen():Nf.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{});Yl.addEventListener("click",()=>{i(),Yl.blur()}),addEventListener("keydown",t=>{t.code==="KeyF"&&i()}),document.addEventListener("fullscreenchange",()=>Yl.textContent=document.fullscreenElement?"\u2715":"\u26F6")}Yi("cam",mp);pp();var gp=()=>{qt("gear").textContent=fe?"\u26F7\uFE0F":"\u{1F3C2}",qt("gear").title="Equipament: "+(fe?"Freeski":"Snowboard")};Yi("gear",()=>{fe=!fe,Ln.set("mm_ski",fe?1:0),gp()});gp();function ru(i){Hi=i,Pt=Of[i],Gi.position.set(...Pt.sp),ny(),ey(),Ae.fog.color.setHex(Pt.fog[0]),Ae.fog.near=Pt.fog[1],Ae.fog.far=Pt.fog[2],cr.material.opacity=Pt.fo,cr.material.size=Pt.fs,Hf.color.setHex(Pt.snow);for(let t of gy)t.color.setHex(16777215).lerp(new wt(Pt.fog[0]),.12);Jl.color.setHex(Pt.hemi[0]),Jl.groundColor.setHex(Pt.hemi[1]),Jl.intensity=Pt.hemi[2],Gi.color.setHex(Pt.sun[0]),Gi.intensity=Pt.sun[1],dy.color.setHex(Pt.stone),sp(),fs.length=0,[...yn.keys()].forEach(jh),rc.clear(),S.x=0,S.z=0,ec(0,0,!0),S.y=ue(0,0),_p()}function _p(){document.querySelectorAll(".card").forEach(i=>{let t=+i.dataset.m;i.classList.toggle("on",t===Hi),i.querySelector("small").textContent="Record "+(Ln.get("mm4_"+t+"_free")||0)})}var Hi=Math.min(2,Math.max(0,Ln.get("mm_berg")|0));document.querySelectorAll(".card").forEach(i=>i.addEventListener("click",()=>{vs();let t=+i.dataset.m;t!==Hi&&(Hi=t,Ln.set("mm_berg",Hi),ru(Hi))}));window.onBack=()=>Te==="play"?(Ms("pause"),!0):Te!=="menu"?(dp(),!0):!1;window.onHide=()=>{Te==="play"&&(op(),Ms("pause")),Ee&&Ee.suspend()};document.addEventListener("visibilitychange",()=>{document.hidden&&window.onHide()});var Uf=new F,us=0;function sv(i){let t=performance.now()/1e3;ec(S.x,S.z),$e.position.set(S.x,S.y+.8,S.z),$e.rotation.set(0,-S.yaw+Math.PI/2+S.spin,0,"YXZ"),vi.rotation.set(0,Math.PI/2,0),ni.rotation.set(0,-Math.PI/2,0);let e=Math.sin(S.yaw),n=-Math.cos(S.yaw),s=ue(S.x,S.z),r=S.air?0:Math.atan2(ue(S.x+e*.6,S.z+n*.6)-ue(S.x-e*.6,S.z-n*.6),1.2);$e.rotation.set(0,-S.yaw,0),vi.rotation.set(0,0,0),$e.rotateX(r+S.flip),$e.rotateY(S.stance+S.spin),$e.rotateZ(S.air?0:-Rt.steer*.35),S.bail&&$e.rotateZ(1.4),Kf(i,S.air&&Rt.grab?1:0,S.charging?S.charge:0,S.air,S.v,t),$e.visible=!(S.safe>0&&Te==="play"&&Math.floor(S.safe*10)%2);{let h=Math.max(0,S.y-s),u=.5+(1+h*.5)*Ke.lf*.9,d=.25+h*Ke.lf*.6;Aa.position.set(S.x+Ke.dx*d,s+.14,S.z+Ke.dz*d),wf.setFromEuler(Uy.set(-Math.PI/2+r,0,0)),Aa.quaternion.copy(wf).multiply(Dy.setFromAxisAngle(Ny,Ke.a)),Aa.scale.set(1.2+u,.9+h*.05,1),Aa.material.opacity=.42/(1+h*.22)*(Te==="menu"?0:1)}tc.position.copy(ye.position),ei.tm.value=performance.now()/1e3,ky(),Gy(t),Wy(i);let a=Wi&&Te!=="menu";Kh.value=a?.8:5.6;for(let h of Ly)h.visible=!a;let o=!a||cn>.04;for(let h of gt.arms){for(let u of[h.fore,h.el,h.hand,h.cuff])u.visible=o;for(let u of[h.up,h.sh])u.visible=!a&&o}if(a){$e.visible=cn>.04,ar+=(S.yaw-ar)*Math.min(1,i*10);let h=S.air?Math.atan2(S.vy,Math.max(4,S.v))*.7:r;if($l+=(h-$l)*Math.min(1,i*(S.air?4:9)),S.air)ps=S.flip;else{let u=ps-hn*Math.round(ps/hn);ps-=u*Math.min(1,i*9)}if(S.air)or=S.spin;else{let u=or-hn*Math.round(or/hn);or-=u*Math.min(1,i*9)}if(Kl+=((S.air||S.rail?0:-Rt.steer*.18)+(S.bail?.9:0)-Kl)*Math.min(1,i*6),ye.position.set(S.x+Math.sin(ar)*(.5-.5*cn),S.y+2.3-(S.charging?S.charge*.5:0),S.z-Math.cos(ar)*(.5-.5*cn)),ye.rotation.set($l+ps-.12*cn,-ar+or,Kl,"YXZ"),cn>.04){let u=Math.min(1,cn);$e.position.lerp(he(-.75,-1.2,-qy).applyQuaternion(ye.quaternion).add(ye.position),u),$e.quaternion.slerp(Yy.copy(ye.quaternion).multiply(Jy).multiply($y).multiply(Zy.setFromAxisAngle($f,S.stance)),u)}if(Oi>0&&(Oi-=i,ye.position.x+=(Math.random()-.5)*Oi),ye.fov=(70+Math.min(20,S.v*.6))*(1-.32*Math.min(1,cn)),ye.updateProjectionMatrix(),cn>.04&&ds!=="d"){$e.updateMatrixWorld(!0);let u=(fe?he(1,0,0):he(0,0,-1)).transformDirection($e.matrixWorld),d=(fe?he(-.6,0,0):he(0,0,.6)).applyMatrix4($e.matrixWorld);Fi.normal.copy(u),Fi.constant=-u.dot(d)}else Fi.normal.set(0,1,0),Fi.constant=1e6}else{Fi.normal.set(0,1,0),Fi.constant=1e6,us+=(S.yaw*.75-us)*Math.min(1,i*3);let h=S.z+Math.cos(us)*6.4,u=In(S.x,S.z),d=u.v>8&&S.y<ue(S.x+(S.x<u.c?-14:14),S.z)-6,f=d?Math.max(In(u.c,h).c-5,Math.min(In(u.c,h).c+5,S.x-Math.sin(us)*6.4)):S.x-Math.sin(us)*6.4,g=Math.max(S.y+3.4,ue(f,h)+2);ye.position.set(f,ye.position.y+(g-ye.position.y)*Math.min(1,i*6),h),Math.abs(ye.position.y-g)>15&&(ye.position.y=g),Uf.set(S.x+Math.sin(us)*5,S.y+.6,S.z-Math.cos(us)*5),ye.lookAt(Uf),Oi>0&&(Oi-=i,ye.position.x+=(Math.random()-.5)*Oi),ye.fov=62+Math.min(14,S.v*.45),ye.updateProjectionMatrix()}let l=Oy.geometry.attributes.position;kh.forEach((h,u)=>{h.l>0?(h.l-=i,h.x+=h.vx*i,h.y+=h.vy*i,h.z+=h.vz*i,h.vy-=9*i,l.setXYZ(u,h.x,h.y,h.z)):l.setXYZ(u,0,1e5,0)}),l.needsUpdate=!0;{let h=Pa.attributes.position,u=Pa.attributes.color;jf.forEach((d,f)=>{if(d.l>0){d.l-=i,d.x+=d.vx*i,d.y+=d.vy*i,d.z+=d.vz*i;let g=1-2*i;d.vx*=g,d.vz*=g,d.vy=d.vy*g-1.2*i,h.setXYZ(f,d.x,d.y,d.z);let y=Math.max(0,d.l/d.L);u.setXYZW(f,.96,.98,1,y*.5)}else h.setXYZ(f,0,1e5,0)}),h.needsUpdate=u.needsUpdate=!0}cr.position.set(S.x-20,S.y-12,S.z-30);let c=cr.geometry.attributes.position.array;for(let h=1;h<c.length;h+=3)c[h]-=i*(2+h%7*.3)*Pt.fall,c[h]<0&&(c[h]+=40),c[h-1]+=i*Pt.wind*(1+h%5*.1),c[h-1]>40&&(c[h-1]-=40);cr.geometry.attributes.position.needsUpdate=!0,ur.render(Ae,ye)}function rv(){qt("score").textContent=qi+" Puncts"+(Vi>1?"  \xD7"+Vi:""),qt("pad").style.opacity=fr==="auto"&&_s>=Yh?.35:1,qt("sub").textContent=(fr==="auto"?_s>=Yh?"Autopilot \xB7 ":"Ti vas \xB7 ":"")+Math.round(S.dist)+" m",qt("speed").textContent=Math.round(S.v*3.6)+" km/h",qt("msg").style.opacity=sc>0?1:0;let i=Math.max(0,Math.ceil((-S.z-ys-8)/xs)),t=mr(S.x,i)+S.z,e=!1;if(In(S.x,S.z).v<2)for(let n=12;n<=48;n+=6)In(S.x+Math.sin(S.yaw)*n,S.z-Math.cos(S.yaw)*n).v>10&&(e=!0);qt("warn").textContent=Te!=="play"?"":e?"\u26A0 Foppa!":Xi(i).h>0&&t>0&&t<55?Xi(i).cliff?"\u26A0 Grip!":"\u26A0 Spunda stippa":"",qt("charge").style.width=(S.charging?S.charge*100:0)+"%"}var Ff=0,Zl=0;function $h(i){let t=Math.min(.1,(i-Ff)/1e3||0);if(Ff=i,Te==="play")for(sc-=t,Zl+=t;Zl>=1/90&&Te==="play";)cp(1/90),Zl-=1/90;else Zl=0;if(Te==="menu"){S.z-=t*6,S.y=ue(S.x,S.z),S.v=6;{let e=Date.now()-ac;if(e>=Bh)return Ua("auto"),requestAnimationFrame($h);let n=Math.ceil((Bh-e)/1e3);n!==Lf&&(Lf=n,qt("cd").textContent=n+" s"),qt("tbar").style.width=e/Bh*100+"%"}}sv(t),rv(),lr&&(lr.gain.value=!gs&&Te==="play"&&!S.air?Math.min(.08,S.v/380+Math.abs(Rt.steer)*.03):0),requestAnimationFrame($h)}ru(Hi);Ms("menu");requestAnimationFrame($h);window.__t={rig:gt,pow:ic,mkHut:(i,t)=>{let e=new Se;return Wf({x:i,z:t},e),Ae.add(e),e},mkIbex:(i,t,e,n)=>{let s=new Se;return Xf({x:i,z:t,ry:e,s:n},s),Ae.add(s),s},get fflip(){return ps},R:ur,get trailN(){return ii.length},get dentsOn(){return Ia.filter(i=>i.visible).length},get idle(){return _s},get fpv(){return Wi},get combo(){return Vi},setScore:i=>{qi=i},setMountain:ru,get inp2(){return Rt},setSki:i=>{fe=i},get plan(){return Pn},ground:ue,canyon:In,pose:Kf,hero:$e,cam:ye,scene:Ae,band:Xi,lip:mr,P:S,inp:Rt,reset:Ua,update:cp,jumpDown:iu,jumpUp:su,chunks:yn,stream:ec,get state(){return Te},get score(){return qi},R:ur};})();
