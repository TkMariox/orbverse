(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const So="172",ec=0,Zo=1,tc=2,cl=1,ic=2,mi=3,Ii=0,Ct=1,vt=2,Ci=0,Sn=1,jo=2,Ko=3,Jo=4,nc=5,qi=100,sc=101,ac=102,oc=103,rc=104,lc=200,cc=201,hc=202,dc=203,Na=204,ka=205,uc=206,pc=207,fc=208,mc=209,gc=210,vc=211,yc=212,_c=213,xc=214,Fa=0,Oa=1,Ba=2,An=3,za=4,Ga=5,Ha=6,Va=7,hl=0,bc=1,Mc=2,Ri=0,wc=1,Sc=2,Tc=3,dl=4,Ec=5,Ac=6,Cc=7,ul=300,Cn=301,Rn=302,Wa=303,Xa=304,Ys=306,Qn=1e3,$i=1001,qa=1002,zt=1003,Rc=1004,ds=1005,ai=1006,Js=1007,Zi=1008,yi=1009,pl=1010,fl=1011,es=1012,To=1013,ji=1014,oi=1015,ss=1016,Eo=1017,Ao=1018,Pn=1020,ml=35902,gl=1021,vl=1022,ti=1023,yl=1024,_l=1025,Tn=1026,Ln=1027,Co=1028,Ro=1029,xl=1030,Po=1031,Lo=1033,ks=33776,Fs=33777,Os=33778,Bs=33779,Ya=35840,$a=35841,Za=35842,ja=35843,Ka=36196,Ja=37492,Qa=37496,eo=37808,to=37809,io=37810,no=37811,so=37812,ao=37813,oo=37814,ro=37815,lo=37816,co=37817,ho=37818,uo=37819,po=37820,fo=37821,zs=36492,mo=36494,go=36495,bl=36283,vo=36284,yo=36285,_o=36286,Pc=3200,Lc=3201,Ml=0,Ic=1,Ai="",Ut="srgb",In="srgb-linear",Hs="linear",st="srgb",tn=7680,Qo=519,Dc=512,Uc=513,Nc=514,wl=515,kc=516,Fc=517,Oc=518,Bc=519,er=35044,tr="300 es",gi=2e3,Vs=2001;class Fn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ir=1234567;const Zn=Math.PI/180,ts=180/Math.PI;function On(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[a&255]+Et[a>>8&255]+Et[a>>16&255]+Et[a>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Ve(a,e,t){return Math.max(e,Math.min(t,a))}function Io(a,e){return(a%e+e)%e}function zc(a,e,t,i,n){return i+(a-e)*(n-i)/(t-e)}function Gc(a,e,t){return a!==e?(t-a)/(e-a):0}function jn(a,e,t){return(1-t)*a+t*e}function Hc(a,e,t,i){return jn(a,e,1-Math.exp(-t*i))}function Vc(a,e=1){return e-Math.abs(Io(a,e*2)-e)}function Wc(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Xc(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function qc(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Yc(a,e){return a+Math.random()*(e-a)}function $c(a){return a*(.5-Math.random())}function Zc(a){a!==void 0&&(ir=a);let e=ir+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jc(a){return a*Zn}function Kc(a){return a*ts}function Jc(a){return(a&a-1)===0&&a!==0}function Qc(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function eh(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function th(a,e,t,i,n){const s=Math.cos,o=Math.sin,r=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(n){case"XYX":a.set(r*h,l*d,l*u,r*c);break;case"YZY":a.set(l*u,r*h,l*d,r*c);break;case"ZXZ":a.set(l*d,l*u,r*h,r*c);break;case"XZX":a.set(r*h,l*g,l*p,r*c);break;case"YXY":a.set(l*p,r*h,l*g,r*c);break;case"ZYZ":a.set(l*g,l*p,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function xn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Lt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Ce={DEG2RAD:Zn,RAD2DEG:ts,generateUUID:On,clamp:Ve,euclideanModulo:Io,mapLinear:zc,inverseLerp:Gc,lerp:jn,damp:Hc,pingpong:Vc,smoothstep:Wc,smootherstep:Xc,randInt:qc,randFloat:Yc,randFloatSpread:$c,seededRandom:Zc,degToRad:jc,radToDeg:Kc,isPowerOfTwo:Jc,ceilPowerOfTwo:Qc,floorPowerOfTwo:eh,setQuaternionFromProperEuler:th,normalize:Lt,denormalize:xn};class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,i,n,s,o,r,l,c){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,r,l,c)}set(e,t,i,n,s,o,r,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=r,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],y=n[0],m=n[3],f=n[6],b=n[1],A=n[4],_=n[7],I=n[2],C=n[5],L=n[8];return s[0]=o*y+r*b+l*I,s[3]=o*m+r*A+l*C,s[6]=o*f+r*_+l*L,s[1]=c*y+h*b+d*I,s[4]=c*m+h*A+d*C,s[7]=c*f+h*_+d*L,s[2]=u*y+p*b+g*I,s[5]=u*m+p*A+g*C,s[8]=u*f+p*_+g*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],d=h*o-r*c,u=r*l-h*s,p=c*s-o*l,g=t*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(n*c-h*i)*y,e[2]=(r*i-n*o)*y,e[3]=u*y,e[4]=(h*t-n*l)*y,e[5]=(n*s-r*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+e,-n*c,n*l,-n*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Qs.makeScale(e,t)),this}rotate(e){return this.premultiply(Qs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qs=new ze;function Sl(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Ws(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ih(){const a=Ws("canvas");return a.style.display="block",a}const nr={};function bn(a){a in nr||(nr[a]=!0,console.warn(a))}function nh(a,e,t){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function sh(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ah(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sr=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ar=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oh(){const a={enabled:!0,workingColorSpace:In,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===st&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(n.r=En(n.r),n.g=En(n.g),n.b=En(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ai?Hs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[In]:{primaries:e,whitePoint:i,transfer:Hs,toXYZ:sr,fromXYZ:ar,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:st,toXYZ:sr,fromXYZ:ar,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),a}const et=oh();function vi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function En(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let nn;class rh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nn===void 0&&(nn=Ws("canvas")),nn.width=e.width,nn.height=e.height;const i=nn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ws("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=vi(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lh=0;class Tl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(ea(n[o].image)):s.push(ea(n[o]))}else s=ea(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function ea(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?rh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ch=0;class Rt extends Fn{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=$i,n=$i,s=ai,o=Zi,r=ti,l=yi,c=Rt.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=On(),this.name="",this.source=new Tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=ul;Rt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,i=0,n=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,_=(p+1)/2,I=(f+1)/2,C=(h+u)/4,L=(d+y)/4,U=(g+m)/4;return A>_&&A>I?A<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(A),n=C/i,s=L/i):_>I?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=C/n,s=U/n):I<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(I),i=L/s,n=U/s),this.set(i,n,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hh extends Fn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Rt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Tl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends hh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class El extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=zt,this.minFilter=zt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dh extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=zt,this.minFilter=zt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(r===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==p||h!==g){let m=1-r;const f=l*u+c*p+h*g+d*y,b=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){const I=Math.sqrt(A),C=Math.atan2(I,f*b);m=Math.sin(m*C)/I,r=Math.sin(r*C)/I}const _=r*b;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+y*_,m===1-r){const I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return e[t]=r*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-r*p,e[t+2]=c*g+h*p+r*u-l*d,e[t+3]=h*g-r*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),d=r(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],r=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+r+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-n)*p}else if(i>r&&i>d){const p=2*Math.sqrt(1+i-r-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(s+c)/p}else if(r>d){const p=2*Math.sqrt(1+r-i-d);this._w=(s-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-r);this._w=(o-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,o=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*e._w+i*e._x+n*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(e=0,t=0,i=0){x.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(or.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*n-r*i),h=2*(r*t-s*n),d=2*(s*i-o*t);return this.x=t+l*c+o*d-r*h,this.y=i+l*h+r*c-s*d,this.z=n+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,o=t.x,r=t.y,l=t.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ta.copy(this).projectOnVector(e),this.sub(ta)}reflect(e){return this.sub(ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ta=new x,or=new as;class Ji{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,jt):jt.fromBufferAttribute(s,o),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),us.copy(i.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}const n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gn),ps.subVectors(this.max,Gn),sn.subVectors(e.a,Gn),an.subVectors(e.b,Gn),on.subVectors(e.c,Gn),bi.subVectors(an,sn),Mi.subVectors(on,an),Oi.subVectors(sn,on);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return!ia(t,sn,an,on,ps)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,sn,an,on,ps))?!1:(fs.crossVectors(bi,Mi),t=[fs.x,fs.y,fs.z],ia(t,sn,an,on,ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hi=[new x,new x,new x,new x,new x,new x,new x,new x],jt=new x,us=new Ji,sn=new x,an=new x,on=new x,bi=new x,Mi=new x,Oi=new x,Gn=new x,ps=new x,fs=new x,Bi=new x;function ia(a,e,t,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){Bi.fromArray(a,s);const r=n.x*Math.abs(Bi.x)+n.y*Math.abs(Bi.y)+n.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const uh=new Ji,Hn=new x,na=new x;class os{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):uh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hn.subVectors(e,this.center);const t=Hn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Hn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hn.copy(e.center).add(na)),this.expandByPoint(Hn.copy(e.center).sub(na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new x,sa=new x,ms=new x,wi=new x,aa=new x,gs=new x,oa=new x;class ph{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){sa.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(sa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ms),r=wi.dot(this.direction),l=-wi.dot(ms),c=wi.lengthSq(),h=Math.abs(1-o*o);let d,u,p,g;if(h>0)if(d=o*l-r,u=o*r-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,p=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+r)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+r)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+r)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(sa).addScaledVector(ms,u),p}intersectSphere(e,t){di.subVectors(e.center,this.origin);const i=di.dot(this.direction),n=di.dot(di)-i*i,s=e.radius*e.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(r=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(r=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,n,s){aa.subVectors(t,e),gs.subVectors(i,e),oa.crossVectors(aa,gs);let o=this.direction.dot(oa),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;wi.subVectors(this.origin,e);const l=r*this.direction.dot(gs.crossVectors(wi,gs));if(l<0)return null;const c=r*this.direction.dot(aa.cross(wi));if(c<0||l+c>o)return null;const h=-r*wi.dot(oa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,n,s,o,r,l,c,h,d,u,p,g,y,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,r,l,c,h,d,u,p,g,y,m)}set(e,t,i,n,s,o,r,l,c,h,d,u,p,g,y,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/rn.setFromMatrixColumn(e,0).length(),s=1/rn.setFromMatrixColumn(e,1).length(),o=1/rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,p=o*d,g=r*h,y=r*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-y*c,t[9]=-r*l,t[2]=y-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,g=c*h,y=c*d;t[0]=u+y*r,t[4]=g*r-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-r,t[2]=p*r-g,t[6]=y+u*r,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,g=c*h,y=c*d;t[0]=u-y*r,t[4]=-o*d,t[8]=g+p*r,t[1]=p+g*r,t[5]=o*h,t[9]=y-u*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,p=o*d,g=r*h,y=r*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-g,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,g=r*l,y=r*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-r*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-y*d}else if(e.order==="XZY"){const u=o*l,p=o*c,g=r*l,y=r*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=r*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fh,e,mh)}lookAt(e,t,i){const n=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Si.crossVectors(i,Ft),Si.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Si.crossVectors(i,Ft)),Si.normalize(),vs.crossVectors(Ft,Si),n[0]=Si.x,n[4]=vs.x,n[8]=Ft.x,n[1]=Si.y,n[5]=vs.y,n[9]=Ft.y,n[2]=Si.z,n[6]=vs.z,n[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],b=i[3],A=i[7],_=i[11],I=i[15],C=n[0],L=n[4],U=n[8],T=n[12],v=n[1],D=n[5],z=n[9],H=n[13],Y=n[2],S=n[6],P=n[10],O=n[14],V=n[3],te=n[7],de=n[11],we=n[15];return s[0]=o*C+r*v+l*Y+c*V,s[4]=o*L+r*D+l*S+c*te,s[8]=o*U+r*z+l*P+c*de,s[12]=o*T+r*H+l*O+c*we,s[1]=h*C+d*v+u*Y+p*V,s[5]=h*L+d*D+u*S+p*te,s[9]=h*U+d*z+u*P+p*de,s[13]=h*T+d*H+u*O+p*we,s[2]=g*C+y*v+m*Y+f*V,s[6]=g*L+y*D+m*S+f*te,s[10]=g*U+y*z+m*P+f*de,s[14]=g*T+y*H+m*O+f*we,s[3]=b*C+A*v+_*Y+I*V,s[7]=b*L+A*D+_*S+I*te,s[11]=b*U+A*z+_*P+I*de,s[15]=b*T+A*H+_*O+I*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],r=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+s*l*d-n*c*d-s*r*u+i*c*u+n*r*p-i*l*p)+y*(+t*l*p-t*c*u+s*o*u-n*o*p+n*c*h-s*l*h)+m*(+t*c*d-t*r*p-s*o*d+i*o*p+s*r*h-i*c*h)+f*(-n*r*h-t*l*d+t*r*u+n*o*d-i*o*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],b=d*m*c-y*u*c+y*l*p-r*m*p-d*l*f+r*u*f,A=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,_=h*y*c-g*d*c+g*r*p-o*y*p-h*r*f+o*d*f,I=g*d*l-h*y*l-g*r*u+o*y*u+h*r*m-o*d*m,C=t*b+i*A+n*_+s*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return e[0]=b*L,e[1]=(y*u*s-d*m*s-y*n*p+i*m*p+d*n*f-i*u*f)*L,e[2]=(r*m*s-y*l*s+y*n*c-i*m*c-r*n*f+i*l*f)*L,e[3]=(d*l*s-r*u*s-d*n*c+i*u*c+r*n*p-i*l*p)*L,e[4]=A*L,e[5]=(h*m*s-g*u*s+g*n*p-t*m*p-h*n*f+t*u*f)*L,e[6]=(g*l*s-o*m*s-g*n*c+t*m*c+o*n*f-t*l*f)*L,e[7]=(o*u*s-h*l*s+h*n*c-t*u*c-o*n*p+t*l*p)*L,e[8]=_*L,e[9]=(g*d*s-h*y*s-g*i*p+t*y*p+h*i*f-t*d*f)*L,e[10]=(o*y*s-g*r*s+g*i*c-t*y*c-o*i*f+t*r*f)*L,e[11]=(h*r*s-o*d*s-h*i*c+t*d*c+o*i*p-t*r*p)*L,e[12]=I*L,e[13]=(h*y*n-g*d*n+g*i*u-t*y*u-h*i*m+t*d*m)*L,e[14]=(g*r*n-o*y*n-g*i*l+t*y*l+o*i*m-t*r*m)*L,e[15]=(o*d*n-h*r*n+h*i*l-t*d*l-o*i*u+t*r*u)*L,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,r=e.y,l=e.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,o=t._y,r=t._z,l=t._w,c=s+s,h=o+o,d=r+r,u=s*c,p=s*h,g=s*d,y=o*h,m=o*d,f=r*d,b=l*c,A=l*h,_=l*d,I=i.x,C=i.y,L=i.z;return n[0]=(1-(y+f))*I,n[1]=(p+_)*I,n[2]=(g-A)*I,n[3]=0,n[4]=(p-_)*C,n[5]=(1-(u+f))*C,n[6]=(m+b)*C,n[7]=0,n[8]=(g+A)*L,n[9]=(m-b)*L,n[10]=(1-(u+y))*L,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=rn.set(n[0],n[1],n[2]).length();const o=rn.set(n[4],n[5],n[6]).length(),r=rn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Kt.copy(this);const c=1/s,h=1/o,d=1/r;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=h,Kt.elements[5]*=h,Kt.elements[6]*=h,Kt.elements[8]*=d,Kt.elements[9]*=d,Kt.elements[10]*=d,t.setFromRotationMatrix(Kt),i.x=s,i.y=o,i.z=r,this}makePerspective(e,t,i,n,s,o,r=gi){const l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n);let p,g;if(r===gi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===Vs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,o,r=gi){const l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(o-s),u=(t+e)*c,p=(i+n)*h;let g,y;if(r===gi)g=(o+s)*d,y=-2*d;else if(r===Vs)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const rn=new x,Kt=new ct,fh=new x(0,0,0),mh=new x(1,1,1),Si=new x,vs=new x,Ft=new x,rr=new ct,lr=new as;class ni{constructor(e=0,t=0,i=0,n=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gh=0;const cr=new x,ln=new as,ui=new ct,ys=new x,Vn=new x,vh=new x,yh=new as,hr=new x(1,0,0),dr=new x(0,1,0),ur=new x(0,0,1),pr={type:"added"},_h={type:"removed"},cn={type:"childadded",child:null},ra={type:"childremoved",child:null};class yt extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new x,t=new ni,i=new as,n=new x(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ct},normalMatrix:{value:new ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.multiply(ln),this}rotateOnWorldAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.premultiply(ln),this}rotateX(e){return this.rotateOnAxis(hr,e)}rotateY(e){return this.rotateOnAxis(dr,e)}rotateZ(e){return this.rotateOnAxis(ur,e)}translateOnAxis(e,t){return cr.copy(e).applyQuaternion(this.quaternion),this.position.add(cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hr,e)}translateY(e){return this.translateOnAxis(dr,e)}translateZ(e){return this.translateOnAxis(ur,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ys.copy(e):ys.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Vn,ys,this.up):ui.lookAt(ys,Vn,this.up),this.quaternion.setFromRotationMatrix(ui),n&&(ui.extractRotation(n.matrixWorld),ln.setFromRotationMatrix(ui),this.quaternion.premultiply(ln.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pr),cn.child=e,this.dispatchEvent(cn),cn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_h),ra.child=e,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pr),cn.child=e,this.dispatchEvent(cn),cn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,e,vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,yh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));n.material=r}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}yt.DEFAULT_UP=new x(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new x,pi=new x,la=new x,fi=new x,hn=new x,dn=new x,fr=new x,ca=new x,ha=new x,da=new x,ua=new at,pa=new at,fa=new at;class ei{constructor(e=new x,t=new x,i=new x){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Jt.subVectors(e,t),n.cross(Jt);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Jt.subVectors(n,t),pi.subVectors(i,t),la.subVectors(e,t);const o=Jt.dot(Jt),r=Jt.dot(pi),l=Jt.dot(la),c=pi.dot(pi),h=pi.dot(la),d=o*c-r*r;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-r*h)*u,g=(o*h-r*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,n,s,o,r,l){return this.getBarycoord(e,t,i,n,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(r,fi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return ua.setScalar(0),pa.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,i),fa.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(ua,s.x),o.addScaledVector(pa,s.y),o.addScaledVector(fa,s.z),o}static isFrontFacing(e,t,i,n){return Jt.subVectors(i,t),pi.subVectors(e,t),Jt.cross(pi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Jt.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return ei.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let o,r;hn.subVectors(n,i),dn.subVectors(s,i),ca.subVectors(e,i);const l=hn.dot(ca),c=dn.dot(ca);if(l<=0&&c<=0)return t.copy(i);ha.subVectors(e,n);const h=hn.dot(ha),d=dn.dot(ha);if(h>=0&&d<=h)return t.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(hn,o);da.subVectors(e,s);const p=hn.dot(da),g=dn.dot(da);if(g>=0&&p<=g)return t.copy(s);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(i).addScaledVector(dn,r);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return fr.subVectors(s,n),r=(d-h)/(d-h+(p-g)),t.copy(n).addScaledVector(fr,r);const f=1/(m+y+u);return o=y*f,r=u*f,t.copy(i).addScaledVector(hn,o).addScaledVector(dn,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},_s={h:0,s:0,l:0};function ma(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=et.workingColorSpace){if(e=Io(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ma(o,s,e+1/3),this.g=ma(o,s,e),this.b=ma(o,s,e-1/3)}return et.toWorkingColorSpace(this,n),this}setStyle(e,t=Ut){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const i=Cl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return et.fromWorkingColorSpace(At.copy(this),e),Math.round(Ve(At.r*255,0,255))*65536+Math.round(Ve(At.g*255,0,255))*256+Math.round(Ve(At.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(At.copy(this),t);const i=At.r,n=At.g,s=At.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Ut){et.fromWorkingColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(_s);const i=jn(Ti.h,_s.h,t),n=jn(Ti.s,_s.s,t),s=jn(Ti.l,_s.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new ke;ke.NAMES=Cl;let xh=0;class rs extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=On(),this.name="",this.type="Material",this.blending=Sn,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=ka,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=An,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tn,this.stencilZFail=tn,this.stencilZPass=tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sn&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==ka&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==An&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(t){const s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new x,xs=new pe;class ii{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=er,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==er&&(e.usage=this.usage),e}}class Rl extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Pl extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}}let bh=0;const Wt=new ct,ga=new yt,un=new x,Ot=new Ji,Wn=new Ji,wt=new x;class Nt extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sl(e)?Pl:Rl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return ga.lookAt(e),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(un).negate(),this.translate(un.x,un.y,un.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const r=t[s];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(Ot.min,Wn.min),Ot.expandByPoint(wt),wt.addVectors(Ot.max,Wn.max),Ot.expandByPoint(wt)):(Ot.expandByPoint(Wn.min),Ot.expandByPoint(Wn.max))}Ot.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)wt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(wt));if(t)for(let s=0,o=t.length;s<o;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)wt.fromBufferAttribute(r,c),l&&(un.fromBufferAttribute(e,c),wt.add(un)),n=Math.max(n,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let U=0;U<i.count;U++)r[U]=new x,l[U]=new x;const c=new x,h=new x,d=new x,u=new pe,p=new pe,g=new pe,y=new x,m=new x;function f(U,T,v){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,v),u.fromBufferAttribute(s,U),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),r[U].add(y),r[T].add(y),r[v].add(y),l[U].add(m),l[T].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,T=b.length;U<T;++U){const v=b[U],D=v.start,z=v.count;for(let H=D,Y=D+z;H<Y;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const A=new x,_=new x,I=new x,C=new x;function L(U){I.fromBufferAttribute(n,U),C.copy(I);const T=r[U];A.copy(T),A.sub(I.multiplyScalar(I.dot(T))).normalize(),_.crossVectors(C,T);const D=_.dot(l[U])<0?-1:1;o.setXYZW(U,A.x,A.y,A.z,D)}for(let U=0,T=b.length;U<T;++U){const v=b[U],D=v.start,z=v.count;for(let H=D,Y=D+z;H<Y;H+=3)L(e.getX(H+0)),L(e.getX(H+1)),L(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new x,s=new x,o=new x,r=new x,l=new x,c=new x,h=new x,d=new x;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let y=0,m=l.length;y<m;y++){r.isInterleavedBufferAttribute?p=l[y]*r.data.stride+r.offset:p=l[y]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new ii(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mr=new ct,zi=new ph,bs=new os,gr=new x,Ms=new x,ws=new x,Ss=new x,va=new x,Ts=new x,vr=new x,Es=new x;class M extends yt{constructor(e=new Nt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const r=this.morphTargetInfluences;if(s&&r){Ts.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],d=s[l];h!==0&&(va.fromBufferAttribute(d,e),o?Ts.addScaledVector(va,h):Ts.addScaledVector(va.sub(t),h))}t.add(Ts)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bs.copy(i.boundingSphere),bs.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(bs.containsPoint(zi.origin)===!1&&(zi.intersectSphere(bs,gr)===null||zi.origin.distanceToSquared(gr)>(e.far-e.near)**2))&&(mr.copy(s).invert(),zi.copy(e.ray).applyMatrix4(mr),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){const m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),A=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,I=A;_<I;_+=3){const C=r.getX(_),L=r.getX(_+1),U=r.getX(_+2);n=As(this,f,e,i,c,h,d,C,L,U),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),y=Math.min(r.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const b=r.getX(m),A=r.getX(m+1),_=r.getX(m+2);n=As(this,o,e,i,c,h,d,b,A,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){const m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,I=A;_<I;_+=3){const C=_,L=_+1,U=_+2;n=As(this,f,e,i,c,h,d,C,L,U),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const b=m,A=m+1,_=m+2;n=As(this,o,e,i,c,h,d,b,A,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function Mh(a,e,t,i,n,s,o,r){let l;if(e.side===Ct?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,e.side===Ii,r),l===null)return null;Es.copy(r),Es.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Es);return c<t.near||c>t.far?null:{distance:c,point:Es.clone(),object:a}}function As(a,e,t,i,n,s,o,r,l,c){a.getVertexPosition(r,Ms),a.getVertexPosition(l,ws),a.getVertexPosition(c,Ss);const h=Mh(a,e,t,i,Ms,ws,Ss,vr);if(h){const d=new x;ei.getBarycoord(vr,Ms,ws,Ss,d),n&&(h.uv=ei.getInterpolatedAttribute(n,r,l,c,d,new pe)),s&&(h.uv1=ei.getInterpolatedAttribute(s,r,l,c,d,new pe)),o&&(h.normal=ei.getInterpolatedAttribute(o,r,l,c,d,new x),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new x,materialIndex:0};ei.getNormal(Ms,ws,Ss,u.normal),h.face=u,h.barycoord=d}return h}class xe extends Nt{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,n,o,2),g("x","z","y",1,-1,e,i,-t,n,o,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function g(y,m,f,b,A,_,I,C,L,U,T){const v=_/L,D=I/U,z=_/2,H=I/2,Y=C/2,S=L+1,P=U+1;let O=0,V=0;const te=new x;for(let de=0;de<P;de++){const we=de*D-H;for(let We=0;We<S;We++){const lt=We*v-z;te[y]=lt*b,te[m]=we*A,te[f]=Y,c.push(te.x,te.y,te.z),te[y]=0,te[m]=0,te[f]=C>0?1:-1,h.push(te.x,te.y,te.z),d.push(We/L),d.push(1-de/U),O+=1}}for(let de=0;de<U;de++)for(let we=0;we<L;we++){const We=u+we+S*de,lt=u+we+S*(de+1),j=u+(we+1)+S*(de+1),se=u+(we+1)+S*de;l.push(We,lt,se),l.push(lt,j,se),V+=6}r.addGroup(p,V,T),p+=V,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Dn(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const n=a[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function It(a){const e={};for(let t=0;t<a.length;t++){const i=Dn(a[t]);for(const n in i)e[n]=i[n]}return e}function wh(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Ll(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Sh={clone:Dn,merge:It};var Th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Th,this.fragmentShader=Eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dn(e.uniforms),this.uniformsGroups=wh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Il extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new x,yr=new pe,_r=new pe;class Bt extends Il{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Zn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,yr,_r),t.subVectors(_r,yr)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zn*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const pn=-90,fn=1;class Ah extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Bt(pn,fn,e,t);n.layers=this.layers,this.add(n);const s=new Bt(pn,fn,e,t);s.layers=this.layers,this.add(s);const o=new Bt(pn,fn,e,t);o.layers=this.layers,this.add(o);const r=new Bt(pn,fn,e,t);r.layers=this.layers,this.add(r);const l=new Bt(pn,fn,e,t);l.layers=this.layers,this.add(l);const c=new Bt(pn,fn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,r,l]=t;for(const c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,o),e.setRenderTarget(i,2,n),e.render(t,r),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Dl extends Rt{constructor(e,t,i,n,s,o,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Cn,super(e,t,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ch extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Dl(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xe(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:Dn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:Ci});s.uniforms.tEquirect.value=t;const o=new M(n,s),r=t.minFilter;return t.minFilter===Zi&&(t.minFilter=ai),new Ah(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}}class Do{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new Do(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rh extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ph extends Rt{constructor(e=null,t=1,i=1,n,s,o,r,l,c=zt,h=zt,d,u){super(null,o,r,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xr extends ii{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mn=new ct,br=new ct,Cs=[],Mr=new Ji,Lh=new ct,Xn=new M,qn=new os;class Pi extends M{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Lh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mn),Mr.copy(e.boundingBox).applyMatrix4(mn),this.boundingBox.union(Mr)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mn),qn.copy(e.boundingSphere).applyMatrix4(mn),this.boundingSphere.union(qn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Xn.geometry=this.geometry,Xn.material=this.material,Xn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qn.copy(this.boundingSphere),qn.applyMatrix4(i),e.ray.intersectsSphere(qn)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,mn),br.multiplyMatrices(i,mn),Xn.matrixWorld=br,Xn.raycast(e,Cs);for(let o=0,r=Cs.length;o<r;o++){const l=Cs[o];l.instanceId=s,l.object=this,t.push(l)}Cs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ph(new Float32Array(n*this.count),n,this.count,Co,oi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*e;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ya=new x,Ih=new x,Dh=new ze;class Wi{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=ya.subVectors(i,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ya),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Dh.getNormalMatrix(e),n=this.coplanarPoint(ya).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new os,Rs=new x;class Uo{constructor(e=new Wi,t=new Wi,i=new Wi,n=new Wi,s=new Wi,o=new Wi){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi){const i=this.planes,n=e.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],y=n[10],m=n[11],f=n[12],b=n[13],A=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,m-p,_-f).normalize(),i[1].setComponents(l+s,u+c,m+p,_+f).normalize(),i[2].setComponents(l+o,u+h,m+g,_+b).normalize(),i[3].setComponents(l-o,u-h,m-g,_-b).normalize(),i[4].setComponents(l-r,u-d,m-y,_-A).normalize(),t===gi)i[5].setComponents(l+r,u+d,m+y,_+A).normalize();else if(t===Vs)i[5].setComponents(r,d,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Rs.x=n.normal.x>0?e.max.x:e.min.x,Rs.y=n.normal.y>0?e.max.y:e.min.y,Rs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class be extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ul extends Rt{constructor(e,t,i,n,s,o,r,l,c){super(e,t,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nl extends Rt{constructor(e,t,i,n,s,o,r,l,c,h=Tn){if(h!==Tn&&h!==Ln)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Tn&&(i=ji),i===void 0&&h===Ln&&(i=Pn),super(null,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let n=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(n=Math.floor(r+(l-r)/2),c=i[n]-o,c<0)r=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const h=i[n],u=i[n+1]-h,p=(o-h)/u;return(n+p)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),r=this.getPoint(s),l=t||(o.isVector2?new pe:new x);return l.copy(r).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new x,n=[],s=[],o=[],r=new x,l=new ct;for(let p=0;p<=e;p++){const g=p/e;n[p]=this.getTangentAt(g,new x)}s[0]=new x,o[0]=new x;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],r),o[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),r.crossVectors(n[p-1],n[p]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(Ve(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(r,g))}o[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(Ve(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(r.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class No extends li{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new pe){const i=t,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const r=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uh extends No{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ko(){let a=0,e=0,t=0,i=0;function n(s,o,r,l){a=s,e=r,t=-3*s+3*o-2*r-l,i=2*s-2*o+r+l}return{initCatmullRom:function(s,o,r,l,c){n(o,r,c*(r-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,r,l,c,h,d){let u=(o-s)/c-(r-s)/(c+h)+(r-o)/h,p=(r-o)/h-(l-o)/(h+d)+(l-r)/d;u*=h,p*=h,n(o,r,u,p)},calc:function(s){const o=s*s,r=o*s;return a+e*s+t*o+i*r}}}const Ps=new x,_a=new ko,xa=new ko,ba=new ko;class Nh extends li{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new x){const i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,h;this.closed||r>0?c=n[(r-1)%s]:(Ps.subVectors(n[0],n[1]).add(n[0]),c=Ps);const d=n[r%s],u=n[(r+1)%s];if(this.closed||r+2<s?h=n[(r+2)%s]:(Ps.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Ps),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),_a.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),xa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),ba.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),xa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ba.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(_a.calc(l),xa.calc(l),ba.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new x().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wr(a,e,t,i,n){const s=(i-e)*.5,o=(n-t)*.5,r=a*a,l=a*r;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*r+s*a+t}function kh(a,e){const t=1-a;return t*t*e}function Fh(a,e){return 2*(1-a)*a*e}function Oh(a,e){return a*a*e}function Kn(a,e,t,i){return kh(a,e)+Fh(a,t)+Oh(a,i)}function Bh(a,e){const t=1-a;return t*t*t*e}function zh(a,e){const t=1-a;return 3*t*t*a*e}function Gh(a,e){return 3*(1-a)*a*a*e}function Hh(a,e){return a*a*a*e}function Jn(a,e,t,i,n){return Bh(a,e)+zh(a,t)+Gh(a,i)+Hh(a,n)}class kl extends li{constructor(e=new pe,t=new pe,i=new pe,n=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new pe){const i=t,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(Jn(e,n.x,s.x,o.x,r.x),Jn(e,n.y,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vh extends li{constructor(e=new x,t=new x,i=new x,n=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new x){const i=t,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(Jn(e,n.x,s.x,o.x,r.x),Jn(e,n.y,s.y,o.y,r.y),Jn(e,n.z,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fl extends li{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wh extends li{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ol extends li{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){const i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(Kn(e,n.x,s.x,o.x),Kn(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xh extends li{constructor(e=new x,t=new x,i=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new x){const i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(Kn(e,n.x,s.x,o.x),Kn(e,n.y,s.y,o.y),Kn(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bl extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),r=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(wr(r,l.x,c.x,h.x,d.x),wr(r,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new pe().fromArray(n))}return this}}var Sr=Object.freeze({__proto__:null,ArcCurve:Uh,CatmullRomCurve3:Nh,CubicBezierCurve:kl,CubicBezierCurve3:Vh,EllipseCurve:No,LineCurve:Fl,LineCurve3:Wh,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:Xh,SplineCurve:Bl});class qh extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const o=n[s]-i,r=this.curves[s],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const o=s[n],r=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new Sr[n.type]().fromJSON(n))}return this}}class Yh extends qh{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Fl(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const s=new Ol(this.currentPoint.clone(),new pe(e,t),new pe(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,o){const r=new kl(this.currentPoint.clone(),new pe(e,t),new pe(i,n),new pe(s,o));return this.curves.push(r),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Bl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,n,s,o),this}absarc(e,t,i,n,s,o){return this.absellipse(e,t,i,i,n,s,o),this}ellipse(e,t,i,n,s,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,o,r,l),this}absellipse(e,t,i,n,s,o,r,l){const c=new No(e,t,i,n,s,o,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fo extends Nt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ve(n,0,Math.PI*2);const s=[],o=[],r=[],l=[],c=[],h=1/t,d=new x,u=new pe,p=new x,g=new x,y=new x;let m=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let b=0;b<=t;b++){const A=i+b*h*n,_=Math.sin(A),I=Math.cos(A);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*_,d.y=e[C].y,d.z=e[C].x*I,o.push(d.x,d.y,d.z),u.x=b/t,u.y=C/(e.length-1),r.push(u.x,u.y);const L=l[3*C+0]*_,U=l[3*C+1],T=l[3*C+0]*I;c.push(L,U,T)}}for(let b=0;b<t;b++)for(let A=0;A<e.length-1;A++){const _=A+b*e.length,I=_,C=_+e.length,L=_+e.length+1,U=_+1;s.push(I,C,U),s.push(L,U,C)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(r,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.points,e.segments,e.phiStart,e.phiLength)}}class qt extends Fo{constructor(e=1,t=1,i=4,n=8){const s=new Yh;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new qt(e.radius,e.length,e.capSegments,e.radialSegments)}}class Di extends Nt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const s=[],o=[],r=[],l=[],c=new x,h=new pe;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ie extends Nt{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],p=[];let g=0;const y=[],m=i/2;let f=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(p,2));function b(){const _=new x,I=new x;let C=0;const L=(t-e)/i;for(let U=0;U<=s;U++){const T=[],v=U/s,D=v*(t-e)+e;for(let z=0;z<=n;z++){const H=z/n,Y=H*l+r,S=Math.sin(Y),P=Math.cos(Y);I.x=D*S,I.y=-v*i+m,I.z=D*P,d.push(I.x,I.y,I.z),_.set(S,L,P).normalize(),u.push(_.x,_.y,_.z),p.push(H,1-v),T.push(g++)}y.push(T)}for(let U=0;U<n;U++)for(let T=0;T<s;T++){const v=y[T][U],D=y[T+1][U],z=y[T+1][U+1],H=y[T][U+1];(e>0||T!==0)&&(h.push(v,D,H),C+=3),(t>0||T!==s-1)&&(h.push(D,z,H),C+=3)}c.addGroup(f,C,0),f+=C}function A(_){const I=g,C=new pe,L=new x;let U=0;const T=_===!0?e:t,v=_===!0?1:-1;for(let z=1;z<=n;z++)d.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),g++;const D=g;for(let z=0;z<=n;z++){const Y=z/n*l+r,S=Math.cos(Y),P=Math.sin(Y);L.x=T*P,L.y=m*v,L.z=T*S,d.push(L.x,L.y,L.z),u.push(0,v,0),C.x=S*.5+.5,C.y=P*.5*v+.5,p.push(C.x,C.y),g++}for(let z=0;z<n;z++){const H=I+z,Y=D+z;_===!0?h.push(Y,Y+1,H):h.push(Y+1,Y,H),U+=3}c.addGroup(f,U,_===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ie(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ne extends ie{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,e,t,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(e){return new Ne(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends Nt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(b){const A=new x,_=new x,I=new x;for(let C=0;C<t.length;C+=3)p(t[C+0],A),p(t[C+1],_),p(t[C+2],I),l(A,_,I,b)}function l(b,A,_,I){const C=I+1,L=[];for(let U=0;U<=C;U++){L[U]=[];const T=b.clone().lerp(_,U/C),v=A.clone().lerp(_,U/C),D=C-U;for(let z=0;z<=D;z++)z===0&&U===C?L[U][z]=T:L[U][z]=T.clone().lerp(v,z/D)}for(let U=0;U<C;U++)for(let T=0;T<2*(C-U)-1;T++){const v=Math.floor(T/2);T%2===0?(u(L[U][v+1]),u(L[U+1][v]),u(L[U][v])):(u(L[U][v+1]),u(L[U+1][v+1]),u(L[U+1][v]))}}function c(b){const A=new x;for(let _=0;_<s.length;_+=3)A.x=s[_+0],A.y=s[_+1],A.z=s[_+2],A.normalize().multiplyScalar(b),s[_+0]=A.x,s[_+1]=A.y,s[_+2]=A.z}function h(){const b=new x;for(let A=0;A<s.length;A+=3){b.x=s[A+0],b.y=s[A+1],b.z=s[A+2];const _=m(b)/2/Math.PI+.5,I=f(b)/Math.PI+.5;o.push(_,1-I)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){const A=o[b+0],_=o[b+2],I=o[b+4],C=Math.max(A,_,I),L=Math.min(A,_,I);C>.9&&L<.1&&(A<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function p(b,A){const _=b*3;A.x=e[_+0],A.y=e[_+1],A.z=e[_+2]}function g(){const b=new x,A=new x,_=new x,I=new x,C=new pe,L=new pe,U=new pe;for(let T=0,v=0;T<s.length;T+=9,v+=6){b.set(s[T+0],s[T+1],s[T+2]),A.set(s[T+3],s[T+4],s[T+5]),_.set(s[T+6],s[T+7],s[T+8]),C.set(o[v+0],o[v+1]),L.set(o[v+2],o[v+3]),U.set(o[v+4],o[v+5]),I.copy(b).add(A).add(_).divideScalar(3);const D=m(I);y(C,v+0,b,D),y(L,v+2,A,D),y(U,v+4,_,D)}}function y(b,A,_,I){I<0&&b.x===1&&(o[A]=b.x-1),_.x===0&&_.z===0&&(o[A]=I/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.vertices,e.indices,e.radius,e.details)}}class Xs extends ls{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xs(e.radius,e.detail)}}class $s extends ls{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $s(e.radius,e.detail)}}class ot extends ls{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ot(e.radius,e.detail)}}class Qi extends Nt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,o=t/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,d=e/r,u=t/l,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){const b=f*u-o;for(let A=0;A<c;A++){const _=A*d-s;g.push(_,-b,0),y.push(0,0,1),m.push(A/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<r;b++){const A=b+c*f,_=b+c*(f+1),I=b+1+c*(f+1),C=b+1+c*f;p.push(A,_,C),p.push(_,I,C)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ui extends Nt{constructor(e=.5,t=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let d=e;const u=(t-e)/n,p=new x,g=new pe;for(let y=0;y<=n;y++){for(let m=0;m<=i;m++){const f=s+m/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<n;y++){const m=y*(i+1);for(let f=0;f<i;f++){const b=f+m,A=b,_=b+i+1,I=b+i+2,C=b+1;r.push(A,_,C),r.push(_,I,C)}}this.setIndex(r),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fe extends Nt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new x,u=new x,p=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){const b=[],A=f/i;let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){const C=I/t;d.x=-e*Math.cos(n+C*s)*Math.sin(o+A*r),d.y=e*Math.cos(o+A*r),d.z=e*Math.sin(n+C*s)*Math.sin(o+A*r),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(C+_,1-A),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){const A=h[f][b+1],_=h[f][b],I=h[f+1][b],C=h[f+1][b+1];(f!==0||o>0)&&p.push(A,_,C),(f!==i-1||l<Math.PI)&&p.push(_,I,C)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fe(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ie extends Nt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],h=new x,d=new x,u=new x;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const y=g/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),r.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const y=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,b=(n+1)*p+g;o.push(y,m,b),o.push(m,f,b)}this.setIndex(o),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ie(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Un extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $h extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zh extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Oo extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jh extends Oo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ma=new ct,Tr=new x,Er=new x;class zl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Tr.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tr),Er.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Er),t.updateMatrixWorld(),Ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ar=new ct,Yn=new x,wa=new x;class Kh extends zl{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Yn.setFromMatrixPosition(e.matrixWorld),i.position.copy(Yn),wa.copy(i.position),wa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wa),i.updateMatrixWorld(),n.makeTranslation(-Yn.x,-Yn.y,-Yn.z),Ar.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ar)}}class Jh extends Oo{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Gl extends Il{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,o=i+e,r=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qh extends zl{constructor(){super(new Gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cr extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ed extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function Rr(a,e,t,i){const n=td(i);switch(t){case gl:return a*e;case yl:return a*e;case _l:return a*e*2;case Co:return a*e/n.components*n.byteLength;case Ro:return a*e/n.components*n.byteLength;case xl:return a*e*2/n.components*n.byteLength;case Po:return a*e*2/n.components*n.byteLength;case vl:return a*e*3/n.components*n.byteLength;case ti:return a*e*4/n.components*n.byteLength;case Lo:return a*e*4/n.components*n.byteLength;case ks:case Fs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Os:case Bs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case $a:case ja:return Math.max(a,16)*Math.max(e,8)/4;case Ya:case Za:return Math.max(a,8)*Math.max(e,8)/2;case Ka:case Ja:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case io:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case so:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case ao:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case oo:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ro:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case po:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case zs:case mo:case go:return Math.ceil(a/4)*Math.ceil(e/4)*16;case bl:case vo:return Math.ceil(a/4)*Math.ceil(e/4)*8;case yo:case _o:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function td(a){switch(a){case yi:case pl:return{byteLength:1,components:1};case es:case fl:case ss:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case ji:case To:case oi:return{byteLength:4,components:1};case ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hl(){let a=null,e=!1,t=null,i=null;function n(s,o){t(s,o),i=a.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=a.requestAnimationFrame(n),e=!0)},stop:function(){a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function id(a){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,r),d.length===0)a.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const y=d[p];a.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(a.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ed=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Zd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eu=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,tu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,iu=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nu=`#if defined( RE_IndirectDiffuse )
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
#endif`,su=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,au=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ou=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ru=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,du=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uu=`#if defined( USE_POINTS_UV )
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
#endif`,pu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yu=`#ifdef USE_MORPHTARGETS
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
#endif`,_u=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Su=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tu=`#ifdef USE_NORMALMAP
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
#endif`,Eu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Au=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Iu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Du=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ku=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,zu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Hu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,Wu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xu=`#ifdef USE_SKINNING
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
#endif`,qu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$u=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ju=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ku=`#ifdef USE_TRANSMISSION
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,_p=`#define LAMBERT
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
}`,xp=`#define MATCAP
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
}`,bp=`#define MATCAP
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
}`,Mp=`#define NORMAL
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
}`,wp=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,Cp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:nd,alphahash_pars_fragment:sd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:rd,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:dd,batching_vertex:ud,begin_vertex:pd,beginnormal_vertex:fd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:vd,clipping_planes_fragment:yd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:xd,clipping_planes_vertex:bd,color_fragment:Md,color_pars_fragment:wd,color_pars_vertex:Sd,color_vertex:Td,common:Ed,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Id,colorspace_fragment:Dd,colorspace_pars_fragment:Ud,envmap_fragment:Nd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Zd,envmap_vertex:Bd,fog_vertex:zd,fog_pars_vertex:Gd,fog_fragment:Hd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:$d,lights_toon_fragment:jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:eu,lights_physical_pars_fragment:tu,lights_fragment_begin:iu,lights_fragment_maps:nu,lights_fragment_end:su,logdepthbuf_fragment:au,logdepthbuf_pars_fragment:ou,logdepthbuf_pars_vertex:ru,logdepthbuf_vertex:lu,map_fragment:cu,map_pars_fragment:hu,map_particle_fragment:du,map_particle_pars_fragment:uu,metalnessmap_fragment:pu,metalnessmap_pars_fragment:fu,morphinstance_vertex:mu,morphcolor_vertex:gu,morphnormal_vertex:vu,morphtarget_pars_vertex:yu,morphtarget_vertex:_u,normal_fragment_begin:xu,normal_fragment_maps:bu,normal_pars_fragment:Mu,normal_pars_vertex:wu,normal_vertex:Su,normalmap_pars_fragment:Tu,clearcoat_normal_fragment_begin:Eu,clearcoat_normal_fragment_maps:Au,clearcoat_pars_fragment:Cu,iridescence_pars_fragment:Ru,opaque_fragment:Pu,packing:Lu,premultiplied_alpha_fragment:Iu,project_vertex:Du,dithering_fragment:Uu,dithering_pars_fragment:Nu,roughnessmap_fragment:ku,roughnessmap_pars_fragment:Fu,shadowmap_pars_fragment:Ou,shadowmap_pars_vertex:Bu,shadowmap_vertex:zu,shadowmask_pars_fragment:Gu,skinbase_vertex:Hu,skinning_pars_vertex:Vu,skinning_vertex:Wu,skinnormal_vertex:Xu,specularmap_fragment:qu,specularmap_pars_fragment:Yu,tonemapping_fragment:$u,tonemapping_pars_fragment:Zu,transmission_fragment:ju,transmission_pars_fragment:Ku,uv_pars_fragment:Ju,uv_pars_vertex:Qu,uv_vertex:ep,worldpos_vertex:tp,background_vert:ip,background_frag:np,backgroundCube_vert:sp,backgroundCube_frag:ap,cube_vert:op,cube_frag:rp,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:dp,equirect_vert:up,equirect_frag:pp,linedashed_vert:fp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:vp,meshlambert_vert:yp,meshlambert_frag:_p,meshmatcap_vert:xp,meshmatcap_frag:bp,meshnormal_vert:Mp,meshnormal_frag:wp,meshphong_vert:Sp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Cp,meshtoon_frag:Rp,points_vert:Pp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},si={basic:{uniforms:It([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:It([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:It([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:It([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:It([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:It([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:It([ae.points,ae.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:It([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:It([ae.common,ae.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:It([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:It([ae.sprite,ae.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:It([ae.common,ae.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:It([ae.lights,ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};si.physical={uniforms:It([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Ls={r:0,b:0,g:0},Hi=new ni,kp=new ct;function Fp(a,e,t,i,n,s,o){const r=new ke(0);let l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?t:e).get(_)),_}function y(A){let _=!1;const I=g(A);I===null?f(r,l):I&&I.isColor&&(f(I,1),_=!0);const C=a.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(A,_){const I=g(_);I&&(I.isCubeTexture||I.mapping===Ys)?(h===void 0&&(h=new M(new xe(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Dn(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Hi.copy(_.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(Hi)),h.material.toneMapped=et.getTransfer(I.colorSpace)!==st,(d!==I||u!==I.version||p!==a.toneMapping)&&(h.material.needsUpdate=!0,d=I,u=I.version,p=a.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new M(new Qi(2,2),new _i({name:"BackgroundMaterial",uniforms:Dn(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=et.getTransfer(I.colorSpace)!==st,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||u!==I.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,d=I,u=I.version,p=a.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,_){A.getRGB(Ls,Ll(a)),i.buffers.color.setClear(Ls.r,Ls.g,Ls.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(A,_=1){r.set(A),l=_,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(r,l)},render:y,addToRenderList:m,dispose:b}}function Op(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(v,D,z,H,Y){let S=!1;const P=d(H,z,D);s!==P&&(s=P,c(s.object)),S=p(v,H,z,Y),S&&g(v,H,z,Y),Y!==null&&e.update(Y,a.ELEMENT_ARRAY_BUFFER),(S||o)&&(o=!1,_(v,D,z,H),Y!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return a.createVertexArray()}function c(v){return a.bindVertexArray(v)}function h(v){return a.deleteVertexArray(v)}function d(v,D,z){const H=z.wireframe===!0;let Y=i[v.id];Y===void 0&&(Y={},i[v.id]=Y);let S=Y[D.id];S===void 0&&(S={},Y[D.id]=S);let P=S[H];return P===void 0&&(P=u(l()),S[H]=P),P}function u(v){const D=[],z=[],H=[];for(let Y=0;Y<t;Y++)D[Y]=0,z[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:H,object:v,attributes:{},index:null}}function p(v,D,z,H){const Y=s.attributes,S=D.attributes;let P=0;const O=z.getAttributes();for(const V in O)if(O[V].location>=0){const de=Y[V];let we=S[V];if(we===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(we=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(we=v.instanceColor)),de===void 0||de.attribute!==we||we&&de.data!==we.data)return!0;P++}return s.attributesNum!==P||s.index!==H}function g(v,D,z,H){const Y={},S=D.attributes;let P=0;const O=z.getAttributes();for(const V in O)if(O[V].location>=0){let de=S[V];de===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));const we={};we.attribute=de,de&&de.data&&(we.data=de.data),Y[V]=we,P++}s.attributes=Y,s.attributesNum=P,s.index=H}function y(){const v=s.newAttributes;for(let D=0,z=v.length;D<z;D++)v[D]=0}function m(v){f(v,0)}function f(v,D){const z=s.newAttributes,H=s.enabledAttributes,Y=s.attributeDivisors;z[v]=1,H[v]===0&&(a.enableVertexAttribArray(v),H[v]=1),Y[v]!==D&&(a.vertexAttribDivisor(v,D),Y[v]=D)}function b(){const v=s.newAttributes,D=s.enabledAttributes;for(let z=0,H=D.length;z<H;z++)D[z]!==v[z]&&(a.disableVertexAttribArray(z),D[z]=0)}function A(v,D,z,H,Y,S,P){P===!0?a.vertexAttribIPointer(v,D,z,Y,S):a.vertexAttribPointer(v,D,z,H,Y,S)}function _(v,D,z,H){y();const Y=H.attributes,S=z.getAttributes(),P=D.defaultAttributeValues;for(const O in S){const V=S[O];if(V.location>=0){let te=Y[O];if(te===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){const de=te.normalized,we=te.itemSize,We=e.get(te);if(We===void 0)continue;const lt=We.buffer,j=We.type,se=We.bytesPerElement,Me=j===a.INT||j===a.UNSIGNED_INT||te.gpuType===To;if(te.isInterleavedBufferAttribute){const le=te.data,Le=le.stride,Fe=te.offset;if(le.isInstancedInterleavedBuffer){for(let Xe=0;Xe<V.locationSize;Xe++)f(V.location+Xe,le.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Xe=0;Xe<V.locationSize;Xe++)m(V.location+Xe);a.bindBuffer(a.ARRAY_BUFFER,lt);for(let Xe=0;Xe<V.locationSize;Xe++)A(V.location+Xe,we/V.locationSize,j,de,Le*se,(Fe+we/V.locationSize*Xe)*se,Me)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)f(V.location+le,te.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);a.bindBuffer(a.ARRAY_BUFFER,lt);for(let le=0;le<V.locationSize;le++)A(V.location+le,we/V.locationSize,j,de,we*se,we/V.locationSize*le*se,Me)}}else if(P!==void 0){const de=P[O];if(de!==void 0)switch(de.length){case 2:a.vertexAttrib2fv(V.location,de);break;case 3:a.vertexAttrib3fv(V.location,de);break;case 4:a.vertexAttrib4fv(V.location,de);break;default:a.vertexAttrib1fv(V.location,de)}}}}b()}function I(){U();for(const v in i){const D=i[v];for(const z in D){const H=D[z];for(const Y in H)h(H[Y].object),delete H[Y];delete D[z]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const D=i[v.id];for(const z in D){const H=D[z];for(const Y in H)h(H[Y].object),delete H[Y];delete D[z]}delete i[v.id]}function L(v){for(const D in i){const z=i[D];if(z[v.id]===void 0)continue;const H=z[v.id];for(const Y in H)h(H[Y].object),delete H[Y];delete z[v.id]}}function U(){T(),o=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:U,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Bp(a,e,t){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function r(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,i,1)}function l(c,h,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function zp(a,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");n=a.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(L){return!(L!==ti&&i.convert(L)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(L){const U=L===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==yi&&i.convert(L)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==oi&&!U)}function l(L){if(L==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),b=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),A=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:_,vertexTextures:I,maxSamples:C}}function Gp(a){const e=this;let t=null,i=0,n=!1,s=!1;const o=new Wi,r=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||n;return n=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const b=s?0:i,A=b*4;let _=f.clippingState||null;l.value=_,_=h(g,u,A,p);for(let I=0;I!==A;++I)_[I]=t[I];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,g){const y=d!==null?d.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const f=p+y*4,b=u.matrixWorldInverse;r.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,_=p;A!==y;++A,_+=4)o.copy(d[A]).applyMatrix4(b,r),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Hp(a){let e=new WeakMap;function t(o,r){return r===Wa?o.mapping=Cn:r===Xa&&(o.mapping=Rn),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Wa||r===Xa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ch(l.height);return c.fromEquirectangularTexture(a,o),e.set(o,c),o.addEventListener("dispose",n),t(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Mn=4,Pr=[.125,.215,.35,.446,.526,.582],Yi=20,Sa=new Gl,Lr=new ke;let Ta=null,Ea=0,Aa=0,Ca=!1;const Xi=(1+Math.sqrt(5))/2,gn=1/Xi,Ir=[new x(-Xi,gn,0),new x(Xi,gn,0),new x(-gn,0,Xi),new x(gn,0,Xi),new x(0,Xi,-gn),new x(0,Xi,gn),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class Dr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ta,Ea,Aa),this._renderer.xr.enabled=Ca,e.scissorTest=!1,Is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cn||e.mapping===Rn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:ss,format:ti,colorSpace:In,depthBuffer:!1},n=Ur(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ur(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(s)),this._blurMaterial=Wp(s,e,t)}return n}_compileMaterial(e){const t=new M(this._lodPlanes[0],e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,i,n){const r=new Bt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Lr),h.toneMapping=Ri,h.autoClear=!1;const p=new qe({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),g=new M(new xe,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Lr),y=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):b===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const A=this._cubeSize;Is(n,b*A,f>2?A:0,A,A),h.setRenderTarget(n),y&&h.render(g,r),h.render(e,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Cn||e.mapping===Rn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=kr()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nr());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new M(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;Is(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Sa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Ir[(n-s-1)%Ir.length];this._blur(e,s-1,s,o,r)}t.autoClear=i}_blur(e,t,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,n,"latitudinal",s),this._halfBlur(o,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new M(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),y=s/g,m=isFinite(s)?1+Math.floor(h*y):Yi;m>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const f=[];let b=0;for(let L=0;L<Yi;++L){const U=L/y,T=Math.exp(-U*U/2);f.push(T),L===0?b+=T:L<m&&(b+=2*T)}for(let L=0;L<f.length;L++)f[L]=f[L]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:A}=this;u.dTheta.value=g,u.mipInt.value=A-i;const _=this._sizeLods[n],I=3*_*(n>A-Mn?n-A+Mn:0),C=4*(this._cubeSize-_);Is(t,I,C,3*_,2*_),l.setRenderTarget(t),l.render(d,Sa)}}function Vp(a){const e=[],t=[],i=[];let n=a;const s=a-Mn+1+Pr.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);t.push(r);let l=1/r;o>a-Mn?l=Pr[o-a+Mn-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,y=3,m=2,f=1,b=new Float32Array(y*g*p),A=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let C=0;C<p;C++){const L=C%3*2/3-1,U=C>2?0:-1,T=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];b.set(T,y*g*C),A.set(u,m*g*C);const v=[C,C,C,C,C,C];_.set(v,f*g*C)}const I=new Nt;I.setAttribute("position",new ii(b,y)),I.setAttribute("uv",new ii(A,m)),I.setAttribute("faceIndex",new ii(_,f)),e.push(I),n>Mn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ur(a,e,t){const i=new Ki(a,e,t);return i.texture.mapping=Ys,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Is(a,e,t,i,n){a.viewport.set(e,t,i,n),a.scissor.set(e,t,i,n)}function Wp(a,e,t){const i=new Float32Array(Yi),n=new x(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Nr(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function kr(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function Xp(a){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Wa||l===Xa,h=l===Cn||l===Rn;if(c||h){let d=e.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new Dr(a)),d=c?t.fromEquirectangular(r,d):t.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),d.texture;if(d!==void 0)return d.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&n(p)?(t===null&&(t=new Dr(a)),d=c?t.fromEquirectangular(r):t.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function qp(a){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&bn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Yp(a,e,t,i){const n={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete n[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],a.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let y=0;if(p!==null){const b=p.array;y=p.version;for(let A=0,_=b.length;A<_;A+=3){const I=b[A+0],C=b[A+1],L=b[A+2];u.push(I,C,C,L,L,I)}}else if(g!==void 0){const b=g.array;y=g.version;for(let A=0,_=b.length/3-1;A<_;A+=3){const I=A+0,C=A+1,L=A+2;u.push(I,C,C,L,L,I)}}else return;const m=new(Sl(u)?Pl:Rl)(u,1);m.version=y;const f=s.get(d);f&&e.remove(f),s.set(d,m)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function $p(a,e,t){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,p){a.drawElements(i,p,s,u*o),t.update(p,i,1)}function c(u,p,g){g!==0&&(a.drawElementsInstanced(i,p,s,u*o,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(u,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,y,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*y[b];t.update(f,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Zp(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(t.calls++,o){case a.TRIANGLES:t.triangles+=r*(s/3);break;case a.LINES:t.lines+=r*(s/2);break;case a.LINE_STRIP:t.lines+=r*(s-1);break;case a.LINE_LOOP:t.lines+=r*s;break;case a.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function jp(a,e,t){const i=new WeakMap,n=new at;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let v=function(){U.dispose(),i.delete(r),r.removeEventListener("dispose",v)};var p=v;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,y=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],b=r.morphAttributes.normal||[],A=r.morphAttributes.color||[];let _=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let I=r.attributes.position.count*_,C=1;I>e.maxTextureSize&&(C=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const L=new Float32Array(I*C*4*d),U=new El(L,I,C,d);U.type=oi,U.needsUpdate=!0;const T=_*4;for(let D=0;D<d;D++){const z=f[D],H=b[D],Y=A[D],S=I*C*4*D;for(let P=0;P<z.count;P++){const O=P*T;g===!0&&(n.fromBufferAttribute(z,P),L[S+O+0]=n.x,L[S+O+1]=n.y,L[S+O+2]=n.z,L[S+O+3]=0),y===!0&&(n.fromBufferAttribute(H,P),L[S+O+4]=n.x,L[S+O+5]=n.y,L[S+O+6]=n.z,L[S+O+7]=0),m===!0&&(n.fromBufferAttribute(Y,P),L[S+O+8]=n.x,L[S+O+9]=n.y,L[S+O+10]=n.z,L[S+O+11]=Y.itemSize===4?n.w:1)}}u={count:d,texture:U,size:new pe(I,C)},i.set(r,u),r.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",y),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function Kp(a,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Vl=new Rt,Fr=new Nl(1,1),Wl=new El,Xl=new dh,ql=new Dl,Or=[],Br=[],zr=new Float32Array(16),Gr=new Float32Array(9),Hr=new Float32Array(4);function Bn(a,e,t){const i=a[0];if(i<=0||i>0)return a;const n=e*t;let s=Or[n];if(s===void 0&&(s=new Float32Array(n),Or[n]=s),e!==0){i.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,a[o].toArray(s,r)}return s}function bt(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function Mt(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Zs(a,e){let t=Br[e];t===void 0&&(t=new Int32Array(e),Br[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function Jp(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Qp(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;a.uniform2fv(this.addr,e),Mt(t,e)}}function ef(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;a.uniform3fv(this.addr,e),Mt(t,e)}}function tf(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;a.uniform4fv(this.addr,e),Mt(t,e)}}function nf(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,i))return;Hr.set(i),a.uniformMatrix2fv(this.addr,!1,Hr),Mt(t,i)}}function sf(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,i))return;Gr.set(i),a.uniformMatrix3fv(this.addr,!1,Gr),Mt(t,i)}}function af(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,i))return;zr.set(i),a.uniformMatrix4fv(this.addr,!1,zr),Mt(t,i)}}function of(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function rf(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;a.uniform2iv(this.addr,e),Mt(t,e)}}function lf(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;a.uniform3iv(this.addr,e),Mt(t,e)}}function cf(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;a.uniform4iv(this.addr,e),Mt(t,e)}}function hf(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function df(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;a.uniform2uiv(this.addr,e),Mt(t,e)}}function uf(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;a.uniform3uiv(this.addr,e),Mt(t,e)}}function pf(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;a.uniform4uiv(this.addr,e),Mt(t,e)}}function ff(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Fr.compareFunction=wl,s=Fr):s=Vl,t.setTexture2D(e||s,n)}function mf(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Xl,n)}function gf(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ql,n)}function vf(a,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Wl,n)}function yf(a){switch(a){case 5126:return Jp;case 35664:return Qp;case 35665:return ef;case 35666:return tf;case 35674:return nf;case 35675:return sf;case 35676:return af;case 5124:case 35670:return of;case 35667:case 35671:return rf;case 35668:case 35672:return lf;case 35669:case 35673:return cf;case 5125:return hf;case 36294:return df;case 36295:return uf;case 36296:return pf;case 35678:case 36198:case 36298:case 36306:case 35682:return ff;case 35679:case 36299:case 36307:return mf;case 35680:case 36300:case 36308:case 36293:return gf;case 36289:case 36303:case 36311:case 36292:return vf}}function _f(a,e){a.uniform1fv(this.addr,e)}function xf(a,e){const t=Bn(e,this.size,2);a.uniform2fv(this.addr,t)}function bf(a,e){const t=Bn(e,this.size,3);a.uniform3fv(this.addr,t)}function Mf(a,e){const t=Bn(e,this.size,4);a.uniform4fv(this.addr,t)}function wf(a,e){const t=Bn(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Sf(a,e){const t=Bn(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Tf(a,e){const t=Bn(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Ef(a,e){a.uniform1iv(this.addr,e)}function Af(a,e){a.uniform2iv(this.addr,e)}function Cf(a,e){a.uniform3iv(this.addr,e)}function Rf(a,e){a.uniform4iv(this.addr,e)}function Pf(a,e){a.uniform1uiv(this.addr,e)}function Lf(a,e){a.uniform2uiv(this.addr,e)}function If(a,e){a.uniform3uiv(this.addr,e)}function Df(a,e){a.uniform4uiv(this.addr,e)}function Uf(a,e,t){const i=this.cache,n=e.length,s=Zs(t,n);bt(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==n;++o)t.setTexture2D(e[o]||Vl,s[o])}function Nf(a,e,t){const i=this.cache,n=e.length,s=Zs(t,n);bt(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||Xl,s[o])}function kf(a,e,t){const i=this.cache,n=e.length,s=Zs(t,n);bt(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||ql,s[o])}function Ff(a,e,t){const i=this.cache,n=e.length,s=Zs(t,n);bt(i,s)||(a.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Wl,s[o])}function Of(a){switch(a){case 5126:return _f;case 35664:return xf;case 35665:return bf;case 35666:return Mf;case 35674:return wf;case 35675:return Sf;case 35676:return Tf;case 5124:case 35670:return Ef;case 35667:case 35671:return Af;case 35668:case 35672:return Cf;case 35669:case 35673:return Rf;case 5125:return Pf;case 36294:return Lf;case 36295:return If;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return kf;case 36289:case 36303:case 36311:case 36292:return Ff}}class Bf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yf(t.type)}}class zf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Of(t.type)}}class Gf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(e,t[r.id],i)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function Vr(a,e){a.seq.push(e),a.map[e.id]=e}function Hf(a,e,t){const i=a.name,n=i.length;for(Ra.lastIndex=0;;){const s=Ra.exec(i),o=Ra.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Vr(t,c===void 0?new Bf(r,a,e):new zf(r,a,e));break}else{let d=t.map[r];d===void 0&&(d=new Gf(r),Vr(t,d)),t=d}}}class Gs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);Hf(s,o,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.id in t&&i.push(o)}return i}}function Wr(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const Vf=37297;let Wf=0;function Xf(a,e){const t=a.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}const Xr=new ze;function qf(a){et._getMatrix(Xr,et.workingColorSpace,a);const e=`mat3( ${Xr.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(a)){case Hs:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function qr(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),n=a.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+Xf(a.getShaderSource(e),o)}else return n}function Yf(a,e){const t=qf(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $f(a,e){let t;switch(e){case wc:t="Linear";break;case Sc:t="Reinhard";break;case Tc:t="Cineon";break;case dl:t="ACESFilmic";break;case Ac:t="AgX";break;case Cc:t="Neutral";break;case Ec:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ds=new x;function Zf(){et.getLuminanceCoefficients(Ds);const a=Ds.x.toFixed(4),e=Ds.y.toFixed(4),t=Ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jf(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($n).join(`
`)}function Kf(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Jf(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(e,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:a.getAttribLocation(e,o),locationSize:r}}return t}function $n(a){return a!==""}function Yr(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $r(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(a){return a.replace(Qf,tm)}const em=new Map;function tm(a,e){let t=He[e];if(t===void 0){const i=em.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xo(t)}const im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zr(a){return a.replace(im,nm)}function nm(a,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function jr(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sm(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function am(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Cn:case Rn:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function om(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Rn:e="ENVMAP_MODE_REFRACTION";break}return e}function rm(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case hl:e="ENVMAP_BLENDING_MULTIPLY";break;case bc:e="ENVMAP_BLENDING_MIX";break;case Mc:e="ENVMAP_BLENDING_ADD";break}return e}function lm(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cm(a,e,t,i){const n=a.getContext(),s=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=sm(t),c=am(t),h=om(t),d=rm(t),u=lm(t),p=jf(t),g=Kf(s),y=n.createProgram();let m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($n).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($n).join(`
`),f.length>0&&(f+=`
`)):(m=[jr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($n).join(`
`),f=[jr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?He.tonemapping_pars_fragment:"",t.toneMapping!==Ri?$f("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Yf("linearToOutputTexel",t.outputColorSpace),Zf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($n).join(`
`)),o=xo(o),o=Yr(o,t),o=$r(o,t),r=xo(r),r=Yr(r,t),r=$r(r,t),o=Zr(o),r=Zr(r),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===tr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const A=b+m+o,_=b+f+r,I=Wr(n,n.VERTEX_SHADER,A),C=Wr(n,n.FRAGMENT_SHADER,_);n.attachShader(y,I),n.attachShader(y,C),t.index0AttributeName!==void 0?n.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function L(D){if(a.debug.checkShaderErrors){const z=n.getProgramInfoLog(y).trim(),H=n.getShaderInfoLog(I).trim(),Y=n.getShaderInfoLog(C).trim();let S=!0,P=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(S=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,y,I,C);else{const O=qr(n,I,"vertex"),V=qr(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+O+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||Y==="")&&(P=!1);P&&(D.diagnostics={runnable:S,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:Y,prefix:f}})}n.deleteShader(I),n.deleteShader(C),U=new Gs(n,y),T=Jf(n,y)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(y,Vf)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wf++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=C,this}let hm=0;class dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new um(e),t.set(e,i)),i}}class um{constructor(e){this.id=hm++,this.code=e,this.usedTimes=0}}function pm(a,e,t,i,n,s,o){const r=new Al,l=new dm,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,v,D,z,H){const Y=z.fog,S=H.geometry,P=T.isMeshStandardMaterial?z.environment:null,O=(T.isMeshStandardMaterial?t:e).get(T.envMap||P),V=O&&O.mapping===Ys?O.image.height:null,te=g[T.type];T.precision!==null&&(p=n.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const de=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,we=de!==void 0?de.length:0;let We=0;S.morphAttributes.position!==void 0&&(We=1),S.morphAttributes.normal!==void 0&&(We=2),S.morphAttributes.color!==void 0&&(We=3);let lt,j,se,Me;if(te){const nt=si[te];lt=nt.vertexShader,j=nt.fragmentShader}else lt=T.vertexShader,j=T.fragmentShader,l.update(T),se=l.getVertexShaderID(T),Me=l.getFragmentShaderID(T);const le=a.getRenderTarget(),Le=a.state.buffers.depth.getReversed(),Fe=H.isInstancedMesh===!0,Xe=H.isBatchedMesh===!0,pt=!!T.map,je=!!T.matcap,gt=!!O,N=!!T.aoMap,Gt=!!T.lightMap,Ye=!!T.bumpMap,$e=!!T.normalMap,Ee=!!T.displacementMap,dt=!!T.emissiveMap,Te=!!T.metalnessMap,R=!!T.roughnessMap,w=T.anisotropy>0,W=T.clearcoat>0,K=T.dispersion>0,Q=T.iridescence>0,Z=T.sheen>0,Se=T.transmission>0,ce=w&&!!T.anisotropyMap,ge=W&&!!T.clearcoatMap,Ke=W&&!!T.clearcoatNormalMap,ne=W&&!!T.clearcoatRoughnessMap,ve=Q&&!!T.iridescenceMap,Pe=Q&&!!T.iridescenceThicknessMap,De=Z&&!!T.sheenColorMap,ye=Z&&!!T.sheenRoughnessMap,Ze=!!T.specularMap,Ge=!!T.specularColorMap,ht=!!T.specularIntensityMap,k=Se&&!!T.transmissionMap,oe=Se&&!!T.thicknessMap,$=!!T.gradientMap,J=!!T.alphaMap,ue=T.alphaTest>0,he=!!T.alphaHash,Be=!!T.extensions;let ft=Ri;T.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ft=a.toneMapping);const Tt={shaderID:te,shaderType:T.type,shaderName:T.name,vertexShader:lt,fragmentShader:j,defines:T.defines,customVertexShaderID:se,customFragmentShaderID:Me,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Xe,batchingColor:Xe&&H._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&H.instanceColor!==null,instancingMorph:Fe&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?a.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:In,alphaToCoverage:!!T.alphaToCoverage,map:pt,matcap:je,envMap:gt,envMapMode:gt&&O.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Gt,bumpMap:Ye,normalMap:$e,displacementMap:u&&Ee,emissiveMap:dt,normalMapObjectSpace:$e&&T.normalMapType===Ic,normalMapTangentSpace:$e&&T.normalMapType===Ml,metalnessMap:Te,roughnessMap:R,anisotropy:w,anisotropyMap:ce,clearcoat:W,clearcoatMap:ge,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ne,dispersion:K,iridescence:Q,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:Z,sheenColorMap:De,sheenRoughnessMap:ye,specularMap:Ze,specularColorMap:Ge,specularIntensityMap:ht,transmission:Se,transmissionMap:k,thicknessMap:oe,gradientMap:$,opaque:T.transparent===!1&&T.blending===Sn&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:ue,alphaHash:he,combine:T.combine,mapUv:pt&&y(T.map.channel),aoMapUv:N&&y(T.aoMap.channel),lightMapUv:Gt&&y(T.lightMap.channel),bumpMapUv:Ye&&y(T.bumpMap.channel),normalMapUv:$e&&y(T.normalMap.channel),displacementMapUv:Ee&&y(T.displacementMap.channel),emissiveMapUv:dt&&y(T.emissiveMap.channel),metalnessMapUv:Te&&y(T.metalnessMap.channel),roughnessMapUv:R&&y(T.roughnessMap.channel),anisotropyMapUv:ce&&y(T.anisotropyMap.channel),clearcoatMapUv:ge&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:De&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:ye&&y(T.sheenRoughnessMap.channel),specularMapUv:Ze&&y(T.specularMap.channel),specularColorMapUv:Ge&&y(T.specularColorMap.channel),specularIntensityMapUv:ht&&y(T.specularIntensityMap.channel),transmissionMapUv:k&&y(T.transmissionMap.channel),thicknessMapUv:oe&&y(T.thicknessMap.channel),alphaMapUv:J&&y(T.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&($e||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!S.attributes.uv&&(pt||J),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Le,skinning:H.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:We,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:ft,decodeVideoTexture:pt&&T.map.isVideoTexture===!0&&et.getTransfer(T.map.colorSpace)===st,decodeVideoTextureEmissive:dt&&T.emissiveMap.isVideoTexture===!0&&et.getTransfer(T.emissiveMap.colorSpace)===st,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===vt,flipSided:T.side===Ct,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Be&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&T.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function f(T){const v=[];if(T.shaderID?v.push(T.shaderID):(v.push(T.customVertexShaderID),v.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)v.push(D),v.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(b(v,T),A(v,T),v.push(a.outputColorSpace)),v.push(T.customProgramCacheKey),v.join()}function b(T,v){T.push(v.precision),T.push(v.outputColorSpace),T.push(v.envMapMode),T.push(v.envMapCubeUVHeight),T.push(v.mapUv),T.push(v.alphaMapUv),T.push(v.lightMapUv),T.push(v.aoMapUv),T.push(v.bumpMapUv),T.push(v.normalMapUv),T.push(v.displacementMapUv),T.push(v.emissiveMapUv),T.push(v.metalnessMapUv),T.push(v.roughnessMapUv),T.push(v.anisotropyMapUv),T.push(v.clearcoatMapUv),T.push(v.clearcoatNormalMapUv),T.push(v.clearcoatRoughnessMapUv),T.push(v.iridescenceMapUv),T.push(v.iridescenceThicknessMapUv),T.push(v.sheenColorMapUv),T.push(v.sheenRoughnessMapUv),T.push(v.specularMapUv),T.push(v.specularColorMapUv),T.push(v.specularIntensityMapUv),T.push(v.transmissionMapUv),T.push(v.thicknessMapUv),T.push(v.combine),T.push(v.fogExp2),T.push(v.sizeAttenuation),T.push(v.morphTargetsCount),T.push(v.morphAttributeCount),T.push(v.numDirLights),T.push(v.numPointLights),T.push(v.numSpotLights),T.push(v.numSpotLightMaps),T.push(v.numHemiLights),T.push(v.numRectAreaLights),T.push(v.numDirLightShadows),T.push(v.numPointLightShadows),T.push(v.numSpotLightShadows),T.push(v.numSpotLightShadowsWithMaps),T.push(v.numLightProbes),T.push(v.shadowMapType),T.push(v.toneMapping),T.push(v.numClippingPlanes),T.push(v.numClipIntersection),T.push(v.depthPacking)}function A(T,v){r.disableAll(),v.supportsVertexTextures&&r.enable(0),v.instancing&&r.enable(1),v.instancingColor&&r.enable(2),v.instancingMorph&&r.enable(3),v.matcap&&r.enable(4),v.envMap&&r.enable(5),v.normalMapObjectSpace&&r.enable(6),v.normalMapTangentSpace&&r.enable(7),v.clearcoat&&r.enable(8),v.iridescence&&r.enable(9),v.alphaTest&&r.enable(10),v.vertexColors&&r.enable(11),v.vertexAlphas&&r.enable(12),v.vertexUv1s&&r.enable(13),v.vertexUv2s&&r.enable(14),v.vertexUv3s&&r.enable(15),v.vertexTangents&&r.enable(16),v.anisotropy&&r.enable(17),v.alphaHash&&r.enable(18),v.batching&&r.enable(19),v.dispersion&&r.enable(20),v.batchingColor&&r.enable(21),T.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reverseDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),T.push(r.mask)}function _(T){const v=g[T.type];let D;if(v){const z=si[v];D=Sh.clone(z.uniforms)}else D=T.uniforms;return D}function I(T,v){let D;for(let z=0,H=h.length;z<H;z++){const Y=h[z];if(Y.cacheKey===v){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new cm(a,v,T,s),h.push(D)),D}function C(T){if(--T.usedTimes===0){const v=h.indexOf(T);h[v]=h[h.length-1],h.pop(),T.destroy()}}function L(T){l.remove(T)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:I,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:U}}function fm(){let a=new WeakMap;function e(o){return a.has(o)}function t(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function mm(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Kr(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Jr(){const a=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(d,u,p,g,y,m){let f=a[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},a[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),e++,f}function r(d,u,p,g,y,m){const f=o(d,u,p,g,y,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):t.push(f)}function l(d,u,p,g,y,m){const f=o(d,u,p,g,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||mm),i.length>1&&i.sort(u||Kr),n.length>1&&n.sort(u||Kr)}function h(){for(let d=e,u=a.length;d<u;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function gm(){let a=new WeakMap;function e(i,n){const s=a.get(i);let o;return s===void 0?(o=new Jr,a.set(i,[o])):n>=s.length?(o=new Jr,s.push(o)):o=s[n],o}function t(){a=new WeakMap}return{get:e,dispose:t}}function vm(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new ke};break;case"SpotLight":t={position:new x,direction:new x,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new x,halfWidth:new x,halfHeight:new x};break}return a[e.id]=t,t}}}function ym(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let _m=0;function xm(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function bm(a){const e=new vm,t=ym(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new x);const n=new x,s=new ct,o=new ct;function r(c){let h=0,d=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,b=0,A=0,_=0,I=0,C=0,L=0;c.sort(xm);for(let T=0,v=c.length;T<v;T++){const D=c[T],z=D.color,H=D.intensity,Y=D.distance,S=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*H,d+=z.g*H,u+=z.b*H;else if(D.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(D.sh.coefficients[P],H);L++}else if(D.isDirectionalLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const O=D.shadow,V=t.get(D);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=S,i.directionalShadowMatrix[p]=D.shadow.matrix,b++}i.directional[p]=P,p++}else if(D.isSpotLight){const P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(z).multiplyScalar(H),P.distance=Y,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,i.spot[y]=P;const O=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,O.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[y]=O.matrix,D.castShadow){const V=t.get(D);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=S,_++}y++}else if(D.isRectAreaLight){const P=e.get(D);P.color.copy(z).multiplyScalar(H),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=P,m++}else if(D.isPointLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){const O=D.shadow,V=t.get(D);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=S,i.pointShadowMatrix[g]=D.shadow.matrix,A++}i.point[g]=P,g++}else if(D.isHemisphereLight){const P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(H),P.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[f]=P,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==b||U.numPointShadows!==A||U.numSpotShadows!==_||U.numSpotMaps!==I||U.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=_+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,U.directionalLength=p,U.pointLength=g,U.spotLength=y,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=b,U.numPointShadows=A,U.numSpotShadows=_,U.numSpotMaps=I,U.numLightProbes=L,i.version=_m++)}function l(c,h){let d=0,u=0,p=0,g=0,y=0;const m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const A=c[f];if(A.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(A.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),p++}else if(A.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(A.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){const _=i.hemi[y];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:r,setupView:l,state:i}}function Qr(a){const e=new bm(a),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Mm(a){let e=new WeakMap;function t(n,s=0){const o=e.get(n);let r;return o===void 0?(r=new Qr(a),e.set(n,[r])):s>=o.length?(r=new Qr(a),o.push(r)):r=o[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sm=`uniform sampler2D shadow_pass;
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
}`;function Tm(a,e,t){let i=new Uo;const n=new pe,s=new pe,o=new at,r=new $h({depthPacking:Lc}),l=new Zh,c={},h=t.maxTextureSize,d={[Ii]:Ct,[Ct]:Ii,[vt]:vt},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:wm,fragmentShader:Sm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new M(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let f=this.type;this.render=function(C,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const T=a.getRenderTarget(),v=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),z=a.state;z.setBlending(Ci),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=f!==mi&&this.type===mi,Y=f===mi&&this.type!==mi;for(let S=0,P=C.length;S<P;S++){const O=C[S],V=O.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const te=V.getFrameExtents();if(n.multiply(te),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/te.x),n.x=s.x*te.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/te.y),n.y=s.y*te.y,V.mapSize.y=s.y)),V.map===null||H===!0||Y===!0){const we=this.type!==mi?{minFilter:zt,magFilter:zt}:{};V.map!==null&&V.map.dispose(),V.map=new Ki(n.x,n.y,we),V.map.texture.name=O.name+".shadowMap",V.camera.updateProjectionMatrix()}a.setRenderTarget(V.map),a.clear();const de=V.getViewportCount();for(let we=0;we<de;we++){const We=V.getViewport(we);o.set(s.x*We.x,s.y*We.y,s.x*We.z,s.y*We.w),z.viewport(o),V.updateMatrices(O,we),i=V.getFrustum(),_(L,U,V.camera,O,this.type)}V.isPointLightShadow!==!0&&this.type===mi&&b(V,U),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(T,v,D)};function b(C,L){const U=e.update(y);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ki(n.x,n.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,a.setRenderTarget(C.mapPass),a.clear(),a.renderBufferDirect(L,null,U,u,y,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,a.setRenderTarget(C.map),a.clear(),a.renderBufferDirect(L,null,U,p,y,null)}function A(C,L,U,T){let v=null;const D=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)v=D;else if(v=U.isPointLight===!0?l:r,a.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const z=v.uuid,H=L.uuid;let Y=c[z];Y===void 0&&(Y={},c[z]=Y);let S=Y[H];S===void 0&&(S=v.clone(),Y[H]=S,L.addEventListener("dispose",I)),v=S}if(v.visible=L.visible,v.wireframe=L.wireframe,T===mi?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:d[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=a.properties.get(v);z.light=U}return v}function _(C,L,U,T,v){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===mi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const H=e.update(C),Y=C.material;if(Array.isArray(Y)){const S=H.groups;for(let P=0,O=S.length;P<O;P++){const V=S[P],te=Y[V.materialIndex];if(te&&te.visible){const de=A(C,te,T,v);C.onBeforeShadow(a,C,L,U,H,de,V),a.renderBufferDirect(U,null,H,de,C,V),C.onAfterShadow(a,C,L,U,H,de,V)}}}else if(Y.visible){const S=A(C,Y,T,v);C.onBeforeShadow(a,C,L,U,H,S,null),a.renderBufferDirect(U,null,H,S,C,null),C.onAfterShadow(a,C,L,U,H,S,null)}}const z=C.children;for(let H=0,Y=z.length;H<Y;H++)_(z[H],L,U,T,v)}function I(C){C.target.removeEventListener("dispose",I);for(const U in c){const T=c[U],v=C.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}}const Em={[Fa]:Oa,[Ba]:Ha,[za]:Va,[An]:Ga,[Oa]:Fa,[Ha]:Ba,[Va]:za,[Ga]:An};function Am(a,e){function t(){let k=!1;const oe=new at;let $=null;const J=new at(0,0,0,0);return{setMask:function(ue){$!==ue&&!k&&(a.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){k=ue},setClear:function(ue,he,Be,ft,Tt){Tt===!0&&(ue*=ft,he*=ft,Be*=ft),oe.set(ue,he,Be,ft),J.equals(oe)===!1&&(a.clearColor(ue,he,Be,ft),J.copy(oe))},reset:function(){k=!1,$=null,J.set(-1,0,0,0)}}}function i(){let k=!1,oe=!1,$=null,J=null,ue=null;return{setReversed:function(he){if(oe!==he){const Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const ft=ue;ue=null,this.setClear(ft)}oe=he},getReversed:function(){return oe},setTest:function(he){he?le(a.DEPTH_TEST):Le(a.DEPTH_TEST)},setMask:function(he){$!==he&&!k&&(a.depthMask(he),$=he)},setFunc:function(he){if(oe&&(he=Em[he]),J!==he){switch(he){case Fa:a.depthFunc(a.NEVER);break;case Oa:a.depthFunc(a.ALWAYS);break;case Ba:a.depthFunc(a.LESS);break;case An:a.depthFunc(a.LEQUAL);break;case za:a.depthFunc(a.EQUAL);break;case Ga:a.depthFunc(a.GEQUAL);break;case Ha:a.depthFunc(a.GREATER);break;case Va:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=he}},setLocked:function(he){k=he},setClear:function(he){ue!==he&&(oe&&(he=1-he),a.clearDepth(he),ue=he)},reset:function(){k=!1,$=null,J=null,ue=null,oe=!1}}}function n(){let k=!1,oe=null,$=null,J=null,ue=null,he=null,Be=null,ft=null,Tt=null;return{setTest:function(nt){k||(nt?le(a.STENCIL_TEST):Le(a.STENCIL_TEST))},setMask:function(nt){oe!==nt&&!k&&(a.stencilMask(nt),oe=nt)},setFunc:function(nt,$t,ci){($!==nt||J!==$t||ue!==ci)&&(a.stencilFunc(nt,$t,ci),$=nt,J=$t,ue=ci)},setOp:function(nt,$t,ci){(he!==nt||Be!==$t||ft!==ci)&&(a.stencilOp(nt,$t,ci),he=nt,Be=$t,ft=ci)},setLocked:function(nt){k=nt},setClear:function(nt){Tt!==nt&&(a.clearStencil(nt),Tt=nt)},reset:function(){k=!1,oe=null,$=null,J=null,ue=null,he=null,Be=null,ft=null,Tt=null}}}const s=new t,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,f=null,b=null,A=null,_=null,I=null,C=null,L=new ke(0,0,0),U=0,T=!1,v=null,D=null,z=null,H=null,Y=null;const S=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,O=0;const V=a.getParameter(a.VERSION);V.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=O>=1):V.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=O>=2);let te=null,de={};const we=a.getParameter(a.SCISSOR_BOX),We=a.getParameter(a.VIEWPORT),lt=new at().fromArray(we),j=new at().fromArray(We);function se(k,oe,$,J){const ue=new Uint8Array(4),he=a.createTexture();a.bindTexture(k,he),a.texParameteri(k,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(k,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Be=0;Be<$;Be++)k===a.TEXTURE_3D||k===a.TEXTURE_2D_ARRAY?a.texImage3D(oe,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ue):a.texImage2D(oe+Be,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ue);return he}const Me={};Me[a.TEXTURE_2D]=se(a.TEXTURE_2D,a.TEXTURE_2D,1),Me[a.TEXTURE_CUBE_MAP]=se(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[a.TEXTURE_2D_ARRAY]=se(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Me[a.TEXTURE_3D]=se(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),le(a.DEPTH_TEST),o.setFunc(An),Ye(!1),$e(Zo),le(a.CULL_FACE),N(Ci);function le(k){h[k]!==!0&&(a.enable(k),h[k]=!0)}function Le(k){h[k]!==!1&&(a.disable(k),h[k]=!1)}function Fe(k,oe){return d[k]!==oe?(a.bindFramebuffer(k,oe),d[k]=oe,k===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=oe),k===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=oe),!0):!1}function Xe(k,oe){let $=p,J=!1;if(k){$=u.get(oe),$===void 0&&($=[],u.set(oe,$));const ue=k.textures;if($.length!==ue.length||$[0]!==a.COLOR_ATTACHMENT0){for(let he=0,Be=ue.length;he<Be;he++)$[he]=a.COLOR_ATTACHMENT0+he;$.length=ue.length,J=!0}}else $[0]!==a.BACK&&($[0]=a.BACK,J=!0);J&&a.drawBuffers($)}function pt(k){return g!==k?(a.useProgram(k),g=k,!0):!1}const je={[qi]:a.FUNC_ADD,[sc]:a.FUNC_SUBTRACT,[ac]:a.FUNC_REVERSE_SUBTRACT};je[oc]=a.MIN,je[rc]=a.MAX;const gt={[lc]:a.ZERO,[cc]:a.ONE,[hc]:a.SRC_COLOR,[Na]:a.SRC_ALPHA,[gc]:a.SRC_ALPHA_SATURATE,[fc]:a.DST_COLOR,[uc]:a.DST_ALPHA,[dc]:a.ONE_MINUS_SRC_COLOR,[ka]:a.ONE_MINUS_SRC_ALPHA,[mc]:a.ONE_MINUS_DST_COLOR,[pc]:a.ONE_MINUS_DST_ALPHA,[vc]:a.CONSTANT_COLOR,[yc]:a.ONE_MINUS_CONSTANT_COLOR,[_c]:a.CONSTANT_ALPHA,[xc]:a.ONE_MINUS_CONSTANT_ALPHA};function N(k,oe,$,J,ue,he,Be,ft,Tt,nt){if(k===Ci){y===!0&&(Le(a.BLEND),y=!1);return}if(y===!1&&(le(a.BLEND),y=!0),k!==nc){if(k!==m||nt!==T){if((f!==qi||_!==qi)&&(a.blendEquation(a.FUNC_ADD),f=qi,_=qi),nt)switch(k){case Sn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case jo:a.blendFunc(a.ONE,a.ONE);break;case Ko:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Jo:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Sn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case jo:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Ko:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Jo:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,A=null,I=null,C=null,L.set(0,0,0),U=0,m=k,T=nt}return}ue=ue||oe,he=he||$,Be=Be||J,(oe!==f||ue!==_)&&(a.blendEquationSeparate(je[oe],je[ue]),f=oe,_=ue),($!==b||J!==A||he!==I||Be!==C)&&(a.blendFuncSeparate(gt[$],gt[J],gt[he],gt[Be]),b=$,A=J,I=he,C=Be),(ft.equals(L)===!1||Tt!==U)&&(a.blendColor(ft.r,ft.g,ft.b,Tt),L.copy(ft),U=Tt),m=k,T=!1}function Gt(k,oe){k.side===vt?Le(a.CULL_FACE):le(a.CULL_FACE);let $=k.side===Ct;oe&&($=!$),Ye($),k.blending===Sn&&k.transparent===!1?N(Ci):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const J=k.stencilWrite;r.setTest(J),J&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?le(a.SAMPLE_ALPHA_TO_COVERAGE):Le(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(k){v!==k&&(k?a.frontFace(a.CW):a.frontFace(a.CCW),v=k)}function $e(k){k!==ec?(le(a.CULL_FACE),k!==D&&(k===Zo?a.cullFace(a.BACK):k===tc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Le(a.CULL_FACE),D=k}function Ee(k){k!==z&&(P&&a.lineWidth(k),z=k)}function dt(k,oe,$){k?(le(a.POLYGON_OFFSET_FILL),(H!==oe||Y!==$)&&(a.polygonOffset(oe,$),H=oe,Y=$)):Le(a.POLYGON_OFFSET_FILL)}function Te(k){k?le(a.SCISSOR_TEST):Le(a.SCISSOR_TEST)}function R(k){k===void 0&&(k=a.TEXTURE0+S-1),te!==k&&(a.activeTexture(k),te=k)}function w(k,oe,$){$===void 0&&(te===null?$=a.TEXTURE0+S-1:$=te);let J=de[$];J===void 0&&(J={type:void 0,texture:void 0},de[$]=J),(J.type!==k||J.texture!==oe)&&(te!==$&&(a.activeTexture($),te=$),a.bindTexture(k,oe||Me[k]),J.type=k,J.texture=oe)}function W(){const k=de[te];k!==void 0&&k.type!==void 0&&(a.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{a.compressedTexImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{a.texSubImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{a.texSubImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ke(){try{a.texStorage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{a.texStorage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{a.texImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{a.texImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(k){lt.equals(k)===!1&&(a.scissor(k.x,k.y,k.z,k.w),lt.copy(k))}function ye(k){j.equals(k)===!1&&(a.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Ze(k,oe){let $=c.get(oe);$===void 0&&($=new WeakMap,c.set(oe,$));let J=$.get(k);J===void 0&&(J=a.getUniformBlockIndex(oe,k.name),$.set(k,J))}function Ge(k,oe){const J=c.get(oe).get(k);l.get(oe)!==J&&(a.uniformBlockBinding(oe,J,k.__bindingPointIndex),l.set(oe,J))}function ht(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},te=null,de={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,f=null,b=null,A=null,_=null,I=null,C=null,L=new ke(0,0,0),U=0,T=!1,v=null,D=null,z=null,H=null,Y=null,lt.set(0,0,a.canvas.width,a.canvas.height),j.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:le,disable:Le,bindFramebuffer:Fe,drawBuffers:Xe,useProgram:pt,setBlending:N,setMaterial:Gt,setFlipSided:Ye,setCullFace:$e,setLineWidth:Ee,setPolygonOffset:dt,setScissorTest:Te,activeTexture:R,bindTexture:w,unbindTexture:W,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:ve,texImage3D:Pe,updateUBOMapping:Ze,uniformBlockBinding:Ge,texStorage2D:Ke,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:Se,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:De,viewport:ye,reset:ht}}function Cm(a,e,t,i,n,s,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):Ws("canvas")}function y(R,w,W){let K=1;const Q=Te(R);if((Q.width>W||Q.height>W)&&(K=W/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(K*Q.width),Se=Math.floor(K*Q.height);d===void 0&&(d=g(Z,Se));const ce=w?g(Z,Se):d;return ce.width=Z,ce.height=Se,ce.getContext("2d").drawImage(R,0,0,Z,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Se+")."),ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){a.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function A(R,w,W,K,Q=!1){if(R!==null){if(a[R]!==void 0)return a[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===a.RED&&(W===a.FLOAT&&(Z=a.R32F),W===a.HALF_FLOAT&&(Z=a.R16F),W===a.UNSIGNED_BYTE&&(Z=a.R8)),w===a.RED_INTEGER&&(W===a.UNSIGNED_BYTE&&(Z=a.R8UI),W===a.UNSIGNED_SHORT&&(Z=a.R16UI),W===a.UNSIGNED_INT&&(Z=a.R32UI),W===a.BYTE&&(Z=a.R8I),W===a.SHORT&&(Z=a.R16I),W===a.INT&&(Z=a.R32I)),w===a.RG&&(W===a.FLOAT&&(Z=a.RG32F),W===a.HALF_FLOAT&&(Z=a.RG16F),W===a.UNSIGNED_BYTE&&(Z=a.RG8)),w===a.RG_INTEGER&&(W===a.UNSIGNED_BYTE&&(Z=a.RG8UI),W===a.UNSIGNED_SHORT&&(Z=a.RG16UI),W===a.UNSIGNED_INT&&(Z=a.RG32UI),W===a.BYTE&&(Z=a.RG8I),W===a.SHORT&&(Z=a.RG16I),W===a.INT&&(Z=a.RG32I)),w===a.RGB_INTEGER&&(W===a.UNSIGNED_BYTE&&(Z=a.RGB8UI),W===a.UNSIGNED_SHORT&&(Z=a.RGB16UI),W===a.UNSIGNED_INT&&(Z=a.RGB32UI),W===a.BYTE&&(Z=a.RGB8I),W===a.SHORT&&(Z=a.RGB16I),W===a.INT&&(Z=a.RGB32I)),w===a.RGBA_INTEGER&&(W===a.UNSIGNED_BYTE&&(Z=a.RGBA8UI),W===a.UNSIGNED_SHORT&&(Z=a.RGBA16UI),W===a.UNSIGNED_INT&&(Z=a.RGBA32UI),W===a.BYTE&&(Z=a.RGBA8I),W===a.SHORT&&(Z=a.RGBA16I),W===a.INT&&(Z=a.RGBA32I)),w===a.RGB&&W===a.UNSIGNED_INT_5_9_9_9_REV&&(Z=a.RGB9_E5),w===a.RGBA){const Se=Q?Hs:et.getTransfer(K);W===a.FLOAT&&(Z=a.RGBA32F),W===a.HALF_FLOAT&&(Z=a.RGBA16F),W===a.UNSIGNED_BYTE&&(Z=Se===st?a.SRGB8_ALPHA8:a.RGBA8),W===a.UNSIGNED_SHORT_4_4_4_4&&(Z=a.RGBA4),W===a.UNSIGNED_SHORT_5_5_5_1&&(Z=a.RGB5_A1)}return(Z===a.R16F||Z===a.R32F||Z===a.RG16F||Z===a.RG32F||Z===a.RGBA16F||Z===a.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(R,w){let W;return R?w===null||w===ji||w===Pn?W=a.DEPTH24_STENCIL8:w===oi?W=a.DEPTH32F_STENCIL8:w===es&&(W=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===Pn?W=a.DEPTH_COMPONENT24:w===oi?W=a.DEPTH_COMPONENT32F:w===es&&(W=a.DEPTH_COMPONENT16),W}function I(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==zt&&R.minFilter!==ai?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=R.target;w.removeEventListener("dispose",C),U(w),w.isVideoTexture&&h.delete(w)}function L(R){const w=R.target;w.removeEventListener("dispose",L),v(w)}function U(R){const w=i.get(R);if(w.__webglInit===void 0)return;const W=R.source,K=u.get(W);if(K){const Q=K[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(R),Object.keys(K).length===0&&u.delete(W)}i.remove(R)}function T(R){const w=i.get(R);a.deleteTexture(w.__webglTexture);const W=R.source,K=u.get(W);delete K[w.__cacheKey],o.memory.textures--}function v(R){const w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let Q=0;Q<w.__webglFramebuffer[K].length;Q++)a.deleteFramebuffer(w.__webglFramebuffer[K][Q]);else a.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)a.deleteFramebuffer(w.__webglFramebuffer[K]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=R.textures;for(let K=0,Q=W.length;K<Q;K++){const Z=i.get(W[K]);Z.__webglTexture&&(a.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(W[K])}i.remove(R)}let D=0;function z(){D=0}function H(){const R=D;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),D+=1,R}function Y(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function S(R,w){const W=i.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,R,w);return}}t.bindTexture(a.TEXTURE_2D,W.__webglTexture,a.TEXTURE0+w)}function P(R,w){const W=i.get(R);if(R.version>0&&W.__version!==R.version){j(W,R,w);return}t.bindTexture(a.TEXTURE_2D_ARRAY,W.__webglTexture,a.TEXTURE0+w)}function O(R,w){const W=i.get(R);if(R.version>0&&W.__version!==R.version){j(W,R,w);return}t.bindTexture(a.TEXTURE_3D,W.__webglTexture,a.TEXTURE0+w)}function V(R,w){const W=i.get(R);if(R.version>0&&W.__version!==R.version){se(W,R,w);return}t.bindTexture(a.TEXTURE_CUBE_MAP,W.__webglTexture,a.TEXTURE0+w)}const te={[Qn]:a.REPEAT,[$i]:a.CLAMP_TO_EDGE,[qa]:a.MIRRORED_REPEAT},de={[zt]:a.NEAREST,[Rc]:a.NEAREST_MIPMAP_NEAREST,[ds]:a.NEAREST_MIPMAP_LINEAR,[ai]:a.LINEAR,[Js]:a.LINEAR_MIPMAP_NEAREST,[Zi]:a.LINEAR_MIPMAP_LINEAR},we={[Dc]:a.NEVER,[Bc]:a.ALWAYS,[Uc]:a.LESS,[wl]:a.LEQUAL,[Nc]:a.EQUAL,[Oc]:a.GEQUAL,[kc]:a.GREATER,[Fc]:a.NOTEQUAL};function We(R,w){if(w.type===oi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ai||w.magFilter===Js||w.magFilter===ds||w.magFilter===Zi||w.minFilter===ai||w.minFilter===Js||w.minFilter===ds||w.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,te[w.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,te[w.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,te[w.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,de[w.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zt||w.minFilter!==ds&&w.minFilter!==Zi||w.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function lt(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C));const K=w.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Z=Y(w);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[Z].usedTimes++;const Se=Q[R.__cacheKey];Se!==void 0&&(Q[R.__cacheKey].usedTimes--,Se.usedTimes===0&&T(w)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return W}function j(R,w,W){let K=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=a.TEXTURE_3D);const Q=lt(R,w),Z=w.source;t.bindTexture(K,R.__webglTexture,a.TEXTURE0+W);const Se=i.get(Z);if(Z.version!==Se.__version||Q===!0){t.activeTexture(a.TEXTURE0+W);const ce=et.getPrimaries(et.workingColorSpace),ge=w.colorSpace===Ai?null:et.getPrimaries(w.colorSpace),Ke=w.colorSpace===Ai||ce===ge?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ne=y(w.image,!1,n.maxTextureSize);ne=dt(w,ne);const ve=s.convert(w.format,w.colorSpace),Pe=s.convert(w.type);let De=A(w.internalFormat,ve,Pe,w.colorSpace,w.isVideoTexture);We(K,w);let ye;const Ze=w.mipmaps,Ge=w.isVideoTexture!==!0,ht=Se.__version===void 0||Q===!0,k=Z.dataReady,oe=I(w,ne);if(w.isDepthTexture)De=_(w.format===Ln,w.type),ht&&(Ge?t.texStorage2D(a.TEXTURE_2D,1,De,ne.width,ne.height):t.texImage2D(a.TEXTURE_2D,0,De,ne.width,ne.height,0,ve,Pe,null));else if(w.isDataTexture)if(Ze.length>0){Ge&&ht&&t.texStorage2D(a.TEXTURE_2D,oe,De,Ze[0].width,Ze[0].height);for(let $=0,J=Ze.length;$<J;$++)ye=Ze[$],Ge?k&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,ye.width,ye.height,ve,Pe,ye.data):t.texImage2D(a.TEXTURE_2D,$,De,ye.width,ye.height,0,ve,Pe,ye.data);w.generateMipmaps=!1}else Ge?(ht&&t.texStorage2D(a.TEXTURE_2D,oe,De,ne.width,ne.height),k&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,Pe,ne.data)):t.texImage2D(a.TEXTURE_2D,0,De,ne.width,ne.height,0,ve,Pe,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ge&&ht&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,De,Ze[0].width,Ze[0].height,ne.depth);for(let $=0,J=Ze.length;$<J;$++)if(ye=Ze[$],w.format!==ti)if(ve!==null)if(Ge){if(k)if(w.layerUpdates.size>0){const ue=Rr(ye.width,ye.height,w.format,w.type);for(const he of w.layerUpdates){const Be=ye.data.subarray(he*ue/ye.data.BYTES_PER_ELEMENT,(he+1)*ue/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,he,ye.width,ye.height,1,ve,Be)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,ye.width,ye.height,ne.depth,ve,ye.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,$,De,ye.width,ye.height,ne.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?k&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,ye.width,ye.height,ne.depth,ve,Pe,ye.data):t.texImage3D(a.TEXTURE_2D_ARRAY,$,De,ye.width,ye.height,ne.depth,0,ve,Pe,ye.data)}else{Ge&&ht&&t.texStorage2D(a.TEXTURE_2D,oe,De,Ze[0].width,Ze[0].height);for(let $=0,J=Ze.length;$<J;$++)ye=Ze[$],w.format!==ti?ve!==null?Ge?k&&t.compressedTexSubImage2D(a.TEXTURE_2D,$,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(a.TEXTURE_2D,$,De,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?k&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,ye.width,ye.height,ve,Pe,ye.data):t.texImage2D(a.TEXTURE_2D,$,De,ye.width,ye.height,0,ve,Pe,ye.data)}else if(w.isDataArrayTexture)if(Ge){if(ht&&t.texStorage3D(a.TEXTURE_2D_ARRAY,oe,De,ne.width,ne.height,ne.depth),k)if(w.layerUpdates.size>0){const $=Rr(ne.width,ne.height,w.format,w.type);for(const J of w.layerUpdates){const ue=ne.data.subarray(J*$/ne.data.BYTES_PER_ELEMENT,(J+1)*$/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ve,Pe,ue)}w.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Pe,ne.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,De,ne.width,ne.height,ne.depth,0,ve,Pe,ne.data);else if(w.isData3DTexture)Ge?(ht&&t.texStorage3D(a.TEXTURE_3D,oe,De,ne.width,ne.height,ne.depth),k&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Pe,ne.data)):t.texImage3D(a.TEXTURE_3D,0,De,ne.width,ne.height,ne.depth,0,ve,Pe,ne.data);else if(w.isFramebufferTexture){if(ht)if(Ge)t.texStorage2D(a.TEXTURE_2D,oe,De,ne.width,ne.height);else{let $=ne.width,J=ne.height;for(let ue=0;ue<oe;ue++)t.texImage2D(a.TEXTURE_2D,ue,De,$,J,0,ve,Pe,null),$>>=1,J>>=1}}else if(Ze.length>0){if(Ge&&ht){const $=Te(Ze[0]);t.texStorage2D(a.TEXTURE_2D,oe,De,$.width,$.height)}for(let $=0,J=Ze.length;$<J;$++)ye=Ze[$],Ge?k&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,ve,Pe,ye):t.texImage2D(a.TEXTURE_2D,$,De,ve,Pe,ye);w.generateMipmaps=!1}else if(Ge){if(ht){const $=Te(ne);t.texStorage2D(a.TEXTURE_2D,oe,De,$.width,$.height)}k&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ve,Pe,ne)}else t.texImage2D(a.TEXTURE_2D,0,De,ve,Pe,ne);m(w)&&f(K),Se.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function se(R,w,W){if(w.image.length!==6)return;const K=lt(R,w),Q=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+W);const Z=i.get(Q);if(Q.version!==Z.__version||K===!0){t.activeTexture(a.TEXTURE0+W);const Se=et.getPrimaries(et.workingColorSpace),ce=w.colorSpace===Ai?null:et.getPrimaries(w.colorSpace),ge=w.colorSpace===Ai||Se===ce?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ke=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Ke&&!ne?ve[J]=y(w.image[J],!0,n.maxCubemapSize):ve[J]=ne?w.image[J].image:w.image[J],ve[J]=dt(w,ve[J]);const Pe=ve[0],De=s.convert(w.format,w.colorSpace),ye=s.convert(w.type),Ze=A(w.internalFormat,De,ye,w.colorSpace),Ge=w.isVideoTexture!==!0,ht=Z.__version===void 0||K===!0,k=Q.dataReady;let oe=I(w,Pe);We(a.TEXTURE_CUBE_MAP,w);let $;if(Ke){Ge&&ht&&t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,Ze,Pe.width,Pe.height);for(let J=0;J<6;J++){$=ve[J].mipmaps;for(let ue=0;ue<$.length;ue++){const he=$[ue];w.format!==ti?De!==null?Ge?k&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,he.width,he.height,De,he.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,Ze,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,he.width,he.height,De,ye,he.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,Ze,he.width,he.height,0,De,ye,he.data)}}}else{if($=w.mipmaps,Ge&&ht){$.length>0&&oe++;const J=Te(ve[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,oe,Ze,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Ge?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,De,ye,ve[J].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,ve[J].width,ve[J].height,0,De,ye,ve[J].data);for(let ue=0;ue<$.length;ue++){const Be=$[ue].image[J].image;Ge?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,Be.width,Be.height,De,ye,Be.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,Ze,Be.width,Be.height,0,De,ye,Be.data)}}else{Ge?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,ye,ve[J]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,De,ye,ve[J]);for(let ue=0;ue<$.length;ue++){const he=$[ue];Ge?k&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,De,ye,he.image[J]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,Ze,De,ye,he.image[J])}}}m(w)&&f(a.TEXTURE_CUBE_MAP),Z.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Me(R,w,W,K,Q,Z){const Se=s.convert(W.format,W.colorSpace),ce=s.convert(W.type),ge=A(W.internalFormat,Se,ce,W.colorSpace),Ke=i.get(w),ne=i.get(W);if(ne.__renderTarget=w,!Ke.__hasExternalTextures){const ve=Math.max(1,w.width>>Z),Pe=Math.max(1,w.height>>Z);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,ge,ve,Pe,w.depth,0,Se,ce,null):t.texImage2D(Q,Z,ge,ve,Pe,0,Se,ce,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),$e(w)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,K,Q,ne.__webglTexture,0,Ye(w)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,K,Q,ne.__webglTexture,Z),t.bindFramebuffer(a.FRAMEBUFFER,null)}function le(R,w,W){if(a.bindRenderbuffer(a.RENDERBUFFER,R),w.depthBuffer){const K=w.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=_(w.stencilBuffer,Q),Se=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ce=Ye(w);$e(w)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ce,Z,w.width,w.height):W?a.renderbufferStorageMultisample(a.RENDERBUFFER,ce,Z,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Z,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Se,a.RENDERBUFFER,R)}else{const K=w.textures;for(let Q=0;Q<K.length;Q++){const Z=K[Q],Se=s.convert(Z.format,Z.colorSpace),ce=s.convert(Z.type),ge=A(Z.internalFormat,Se,ce,Z.colorSpace),Ke=Ye(w);W&&$e(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ke,ge,w.width,w.height):$e(w)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ke,ge,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,ge,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Le(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),S(w.depthTexture,0);const Q=K.__webglTexture,Z=Ye(w);if(w.depthTexture.format===Tn)$e(w)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,Z):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Ln)$e(w)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,Z):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Fe(R){const w=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Le(w.__webglFramebuffer,R)}else if(W){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=a.createRenderbuffer(),le(w.__webglDepthbuffer[K],R,!1);else{const Q=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[K];a.bindRenderbuffer(a.RENDERBUFFER,Z),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),le(w.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,Q)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Xe(R,w,W){const K=i.get(R);w!==void 0&&Me(K.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),W!==void 0&&Fe(R)}function pt(R){const w=R.texture,W=i.get(R),K=i.get(w);R.addEventListener("dispose",L);const Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Se=Q.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=a.createTexture()),K.__version=w.version,o.memory.textures++),Z){W.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[ce]=[];for(let ge=0;ge<w.mipmaps.length;ge++)W.__webglFramebuffer[ce][ge]=a.createFramebuffer()}else W.__webglFramebuffer[ce]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)W.__webglFramebuffer[ce]=a.createFramebuffer()}else W.__webglFramebuffer=a.createFramebuffer();if(Se)for(let ce=0,ge=Q.length;ce<ge;ce++){const Ke=i.get(Q[ce]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=a.createTexture(),o.memory.textures++)}if(R.samples>0&&$e(R)===!1){W.__webglMultisampledFramebuffer=a.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const ge=Q[ce];W.__webglColorRenderbuffer[ce]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);const Ke=s.convert(ge.format,ge.colorSpace),ne=s.convert(ge.type),ve=A(ge.internalFormat,Ke,ne,ge.colorSpace,R.isXRRenderTarget===!0),Pe=Ye(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pe,ve,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ce,a.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=a.createRenderbuffer(),le(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Z){t.bindTexture(a.TEXTURE_CUBE_MAP,K.__webglTexture),We(a.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)Me(W.__webglFramebuffer[ce][ge],R,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ge);else Me(W.__webglFramebuffer[ce],R,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(w)&&f(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,ge=Q.length;ce<ge;ce++){const Ke=Q[ce],ne=i.get(Ke);t.bindTexture(a.TEXTURE_2D,ne.__webglTexture),We(a.TEXTURE_2D,Ke),Me(W.__webglFramebuffer,R,Ke,a.COLOR_ATTACHMENT0+ce,a.TEXTURE_2D,0),m(Ke)&&f(a.TEXTURE_2D)}t.unbindTexture()}else{let ce=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),We(ce,w),w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)Me(W.__webglFramebuffer[ge],R,w,a.COLOR_ATTACHMENT0,ce,ge);else Me(W.__webglFramebuffer,R,w,a.COLOR_ATTACHMENT0,ce,0);m(w)&&f(ce),t.unbindTexture()}R.depthBuffer&&Fe(R)}function je(R){const w=R.textures;for(let W=0,K=w.length;W<K;W++){const Q=w[W];if(m(Q)){const Z=b(R),Se=i.get(Q).__webglTexture;t.bindTexture(Z,Se),f(Z),t.unbindTexture()}}}const gt=[],N=[];function Gt(R){if(R.samples>0){if($e(R)===!1){const w=R.textures,W=R.width,K=R.height;let Q=a.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Se=i.get(R),ce=w.length>1;if(ce)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ce){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const Ke=i.get(w[ge]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ke,0)}a.blitFramebuffer(0,0,W,K,0,0,W,K,Q,a.NEAREST),l===!0&&(gt.length=0,N.length=0,gt.push(a.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(gt.push(Z),N.push(Z),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,N)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ce)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const Ke=i.get(w[ge]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ge,a.TEXTURE_2D,Ke,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function Ye(R){return Math.min(n.maxSamples,R.samples)}function $e(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function dt(R,w){const W=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==In&&W!==Ai&&(et.getTransfer(W)===st?(K!==ti||Q!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=S,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=V,this.rebindTextures=Xe,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=$e}function Rm(a,e){function t(i,n=Ai){let s;const o=et.getTransfer(n);if(i===yi)return a.UNSIGNED_BYTE;if(i===Eo)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Ao)return a.UNSIGNED_SHORT_5_5_5_1;if(i===ml)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===pl)return a.BYTE;if(i===fl)return a.SHORT;if(i===es)return a.UNSIGNED_SHORT;if(i===To)return a.INT;if(i===ji)return a.UNSIGNED_INT;if(i===oi)return a.FLOAT;if(i===ss)return a.HALF_FLOAT;if(i===gl)return a.ALPHA;if(i===vl)return a.RGB;if(i===ti)return a.RGBA;if(i===yl)return a.LUMINANCE;if(i===_l)return a.LUMINANCE_ALPHA;if(i===Tn)return a.DEPTH_COMPONENT;if(i===Ln)return a.DEPTH_STENCIL;if(i===Co)return a.RED;if(i===Ro)return a.RED_INTEGER;if(i===xl)return a.RG;if(i===Po)return a.RG_INTEGER;if(i===Lo)return a.RGBA_INTEGER;if(i===ks||i===Fs||i===Os||i===Bs)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ks)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ks)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===$a||i===Za||i===ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===Ja||i===Qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ka||i===Ja)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qa)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eo||i===to||i===io||i===no||i===so||i===ao||i===oo||i===ro||i===lo||i===co||i===ho||i===uo||i===po||i===fo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===eo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===io)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===no)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===so)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ao)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===po)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zs||i===mo||i===go)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===zs)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===vo||i===yo||i===_o)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}const Pm={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new be;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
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

}`;class Dm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Rt,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _i({vertexShader:Lm,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new M(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Um extends Fn{constructor(e,t){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const y=new Dm,m=t.getContextAttributes();let f=null,b=null;const A=[],_=[],I=new pe;let C=null;const L=new Bt;L.viewport=new at;const U=new Bt;U.viewport=new at;const T=[L,U],v=new ed;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let se=A[j];return se===void 0&&(se=new Pa,A[j]=se),se.getTargetRaySpace()},this.getControllerGrip=function(j){let se=A[j];return se===void 0&&(se=new Pa,A[j]=se),se.getGripSpace()},this.getHand=function(j){let se=A[j];return se===void 0&&(se=new Pa,A[j]=se),se.getHandSpace()};function H(j){const se=_.indexOf(j.inputSource);if(se===-1)return;const Me=A[se];Me!==void 0&&(Me.update(j.inputSource,j.frame,c||o),Me.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",S);for(let j=0;j<A.length;j++){const se=_[j];se!==null&&(_[j]=null,A[j].disconnect(se))}D=null,z=null,y.reset(),e.setRenderTarget(f),p=null,u=null,d=null,n=null,b=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",S),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let Me=null,le=null,Le=null;m.depth&&(Le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?Ln:Tn,le=m.stencil?Pn:ji);const Fe={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(Fe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Ki(u.textureWidth,u.textureHeight,{format:ti,type:yi,depthTexture:new Nl(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,Me),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Ki(p.framebufferWidth,p.framebufferHeight,{format:ti,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),lt.setContext(n),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function S(j){for(let se=0;se<j.removed.length;se++){const Me=j.removed[se],le=_.indexOf(Me);le>=0&&(_[le]=null,A[le].disconnect(Me))}for(let se=0;se<j.added.length;se++){const Me=j.added[se];let le=_.indexOf(Me);if(le===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=_.length){_.push(Me),le=Fe;break}else if(_[Fe]===null){_[Fe]=Me,le=Fe;break}if(le===-1)break}const Le=A[le];Le&&Le.connect(Me)}}const P=new x,O=new x;function V(j,se,Me){P.setFromMatrixPosition(se.matrixWorld),O.setFromMatrixPosition(Me.matrixWorld);const le=P.distanceTo(O),Le=se.projectionMatrix.elements,Fe=Me.projectionMatrix.elements,Xe=Le[14]/(Le[10]-1),pt=Le[14]/(Le[10]+1),je=(Le[9]+1)/Le[5],gt=(Le[9]-1)/Le[5],N=(Le[8]-1)/Le[0],Gt=(Fe[8]+1)/Fe[0],Ye=Xe*N,$e=Xe*Gt,Ee=le/(-N+Gt),dt=Ee*-N;if(se.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(dt),j.translateZ(Ee),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Le[10]===-1)j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Te=Xe+Ee,R=pt+Ee,w=Ye-dt,W=$e+(le-dt),K=je*pt/R*Te,Q=gt*pt/R*Te;j.projectionMatrix.makePerspective(w,W,K,Q,Te,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function te(j,se){se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let se=j.near,Me=j.far;y.texture!==null&&(y.depthNear>0&&(se=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),v.near=U.near=L.near=se,v.far=U.far=L.far=Me,(D!==v.near||z!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,z=v.far),L.layers.mask=j.layers.mask|2,U.layers.mask=j.layers.mask|4,v.layers.mask=L.layers.mask|U.layers.mask;const le=j.parent,Le=v.cameras;te(v,le);for(let Fe=0;Fe<Le.length;Fe++)te(Le[Fe],le);Le.length===2?V(v,L,U):v.projectionMatrix.copy(L.projectionMatrix),de(j,v,le)};function de(j,se,Me){Me===null?j.matrix.copy(se.matrixWorld):(j.matrix.copy(Me.matrixWorld),j.matrix.invert(),j.matrix.multiply(se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ts*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let we=null;function We(j,se){if(h=se.getViewerPose(c||o),g=se,h!==null){const Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let le=!1;Me.length!==v.cameras.length&&(v.cameras.length=0,le=!0);for(let Fe=0;Fe<Me.length;Fe++){const Xe=Me[Fe];let pt=null;if(p!==null)pt=p.getViewport(Xe);else{const gt=d.getViewSubImage(u,Xe);pt=gt.viewport,Fe===0&&(e.setRenderTargetTextures(b,gt.colorTexture,u.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(b))}let je=T[Fe];je===void 0&&(je=new Bt,je.layers.enable(Fe),je.viewport=new at,T[Fe]=je),je.matrix.fromArray(Xe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Xe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(pt.x,pt.y,pt.width,pt.height),Fe===0&&(v.matrix.copy(je.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),le===!0&&v.cameras.push(je)}const Le=n.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Fe=d.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,n.renderState)}}for(let Me=0;Me<A.length;Me++){const le=_[Me],Le=A[Me];le!==null&&Le!==void 0&&Le.update(le,se,c||o)}we&&we(j,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const lt=new Hl;lt.setAnimationLoop(We),this.setAnimationLoop=function(j){we=j},this.dispose=function(){}}}const Vi=new ni,Nm=new ct;function km(a,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Ll(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,b,A,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,b,A):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ct&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ct&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f),A=b.envMap,_=b.envMapRotation;A&&(m.envMap.value=A,Vi.copy(_),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(Vi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){const b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Fm(a,e,t,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){const _=A.program;i.uniformBlockBinding(b,_)}function c(b,A){let _=n[b.id];_===void 0&&(g(b),_=h(b),n[b.id]=_,b.addEventListener("dispose",m));const I=A.program;i.updateUBOMapping(b,I);const C=e.render.frame;s[b.id]!==C&&(u(b),s[b.id]=C)}function h(b){const A=d();b.__bindingPointIndex=A;const _=a.createBuffer(),I=b.__size,C=b.usage;return a.bindBuffer(a.UNIFORM_BUFFER,_),a.bufferData(a.UNIFORM_BUFFER,I,C),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,A,_),_}function d(){for(let b=0;b<r;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const A=n[b.id],_=b.uniforms,I=b.__cache;a.bindBuffer(a.UNIFORM_BUFFER,A);for(let C=0,L=_.length;C<L;C++){const U=Array.isArray(_[C])?_[C]:[_[C]];for(let T=0,v=U.length;T<v;T++){const D=U[T];if(p(D,C,T,I)===!0){const z=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let S=0;S<H.length;S++){const P=H[S],O=y(P);typeof P=="number"||typeof P=="boolean"?(D.__data[0]=P,a.bufferSubData(a.UNIFORM_BUFFER,z+Y,D.__data)):P.isMatrix3?(D.__data[0]=P.elements[0],D.__data[1]=P.elements[1],D.__data[2]=P.elements[2],D.__data[3]=0,D.__data[4]=P.elements[3],D.__data[5]=P.elements[4],D.__data[6]=P.elements[5],D.__data[7]=0,D.__data[8]=P.elements[6],D.__data[9]=P.elements[7],D.__data[10]=P.elements[8],D.__data[11]=0):(P.toArray(D.__data,Y),Y+=O.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,z,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(b,A,_,I){const C=b.value,L=A+"_"+_;if(I[L]===void 0)return typeof C=="number"||typeof C=="boolean"?I[L]=C:I[L]=C.clone(),!0;{const U=I[L];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return I[L]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(b){const A=b.uniforms;let _=0;const I=16;for(let L=0,U=A.length;L<U;L++){const T=Array.isArray(A[L])?A[L]:[A[L]];for(let v=0,D=T.length;v<D;v++){const z=T[v],H=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,S=H.length;Y<S;Y++){const P=H[Y],O=y(P),V=_%I,te=V%O.boundary,de=V+te;_+=te,de!==0&&I-de<O.storage&&(_+=I-de),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=O.storage}}}const C=_%I;return C>0&&(_+=I-C),b.__size=_,b.__cache={},this}function y(b){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),A}function m(b){const A=b.target;A.removeEventListener("dispose",m);const _=o.indexOf(A.__bindingPointIndex);o.splice(_,1),a.deleteBuffer(n[A.id]),delete n[A.id],delete s[A.id]}function f(){for(const b in n)a.deleteBuffer(n[b]);o=[],n={},s={}}return{bind:l,update:c,dispose:f}}class Om{constructor(e={}){const{canvas:t=ih(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,f=null;const b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=Ri,this.toneMappingExposure=1;const _=this;let I=!1,C=0,L=0,U=null,T=-1,v=null;const D=new at,z=new at;let H=null;const Y=new ke(0);let S=0,P=t.width,O=t.height,V=1,te=null,de=null;const we=new at(0,0,P,O),We=new at(0,0,P,O);let lt=!1;const j=new Uo;let se=!1,Me=!1;this.transmissionResolutionScale=1;const le=new ct,Le=new ct,Fe=new x,Xe=new at,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function gt(){return U===null?V:1}let N=i;function Gt(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${So}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){const F="webgl2";if(N=Gt(F,E),N===null)throw Gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ye,$e,Ee,dt,Te,R,w,W,K,Q,Z,Se,ce,ge,Ke,ne,ve,Pe,De,ye,Ze,Ge,ht,k;function oe(){Ye=new qp(N),Ye.init(),Ge=new Rm(N,Ye),$e=new zp(N,Ye,e,Ge),Ee=new Am(N,Ye),$e.reverseDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),dt=new Zp(N),Te=new fm,R=new Cm(N,Ye,Ee,Te,$e,Ge,dt),w=new Hp(_),W=new Xp(_),K=new id(N),ht=new Op(N,K),Q=new Yp(N,K,dt,ht),Z=new Kp(N,Q,K,dt),De=new jp(N,$e,R),ne=new Gp(Te),Se=new pm(_,w,W,Ye,$e,ht,ne),ce=new km(_,Te),ge=new gm,Ke=new Mm(Ye),Pe=new Fp(_,w,W,Ee,Z,p,l),ve=new Tm(_,Z,$e),k=new Fm(N,dt,$e,Ee),ye=new Bp(N,Ye,dt),Ze=new $p(N,Ye,dt),dt.programs=Se.programs,_.capabilities=$e,_.extensions=Ye,_.properties=Te,_.renderLists=ge,_.shadowMap=ve,_.state=Ee,_.info=dt}oe();const $=new Um(_,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(P,O,!1))},this.getSize=function(E){return E.set(P,O)},this.setSize=function(E,F,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,O=F,t.width=Math.floor(E*V),t.height=Math.floor(F*V),X===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(P*V,O*V).floor()},this.setDrawingBufferSize=function(E,F,X){P=E,O=F,V=X,t.width=Math.floor(E*X),t.height=Math.floor(F*X),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,F,X,q){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,F,X,q),Ee.viewport(D.copy(we).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,F,X,q){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,F,X,q),Ee.scissor(z.copy(We).multiplyScalar(V).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(E){Ee.setScissorTest(lt=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(E=!0,F=!0,X=!0){let q=0;if(E){let B=!1;if(U!==null){const ee=U.texture.format;B=ee===Lo||ee===Po||ee===Ro}if(B){const ee=U.texture.type,re=ee===yi||ee===ji||ee===es||ee===Pn||ee===Eo||ee===Ao,me=Pe.getClearColor(),_e=Pe.getClearAlpha(),Ue=me.r,Oe=me.g,Ae=me.b;re?(g[0]=Ue,g[1]=Oe,g[2]=Ae,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Ue,y[1]=Oe,y[2]=Ae,y[3]=_e,N.clearBufferiv(N.COLOR,0,y))}else q|=N.COLOR_BUFFER_BIT}F&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Pe.dispose(),ge.dispose(),Ke.dispose(),Te.dispose(),w.dispose(),W.dispose(),Z.dispose(),ht.dispose(),k.dispose(),Se.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ho),$.removeEventListener("sessionend",Vo),ki.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=dt.autoReset,F=ve.enabled,X=ve.autoUpdate,q=ve.needsUpdate,B=ve.type;oe(),dt.autoReset=E,ve.enabled=F,ve.autoUpdate=X,ve.needsUpdate=q,ve.type=B}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){const F=E.target;F.removeEventListener("dispose",Be),ft(F)}function ft(E){Tt(E),Te.remove(E)}function Tt(E){const F=Te.get(E).programs;F!==void 0&&(F.forEach(function(X){Se.releaseProgram(X)}),E.isShaderMaterial&&Se.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,q,B,ee){F===null&&(F=pt);const re=B.isMesh&&B.matrixWorld.determinant()<0,me=$l(E,F,X,q,B);Ee.setMaterial(q,re);let _e=X.index,Ue=1;if(q.wireframe===!0){if(_e=Q.getWireframeAttribute(X),_e===void 0)return;Ue=2}const Oe=X.drawRange,Ae=X.attributes.position;let Je=Oe.start*Ue,tt=(Oe.start+Oe.count)*Ue;ee!==null&&(Je=Math.max(Je,ee.start*Ue),tt=Math.min(tt,(ee.start+ee.count)*Ue)),_e!==null?(Je=Math.max(Je,0),tt=Math.min(tt,_e.count)):Ae!=null&&(Je=Math.max(Je,0),tt=Math.min(tt,Ae.count));const _t=tt-Je;if(_t<0||_t===1/0)return;ht.setup(B,q,me,X,_e);let mt,Qe=ye;if(_e!==null&&(mt=K.get(_e),Qe=Ze,Qe.setIndex(mt)),B.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*gt()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(B.isLine){let Re=q.linewidth;Re===void 0&&(Re=1),Ee.setLineWidth(Re*gt()),B.isLineSegments?Qe.setMode(N.LINES):B.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else B.isPoints?Qe.setMode(N.POINTS):B.isSprite&&Qe.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))Qe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Re=B._multiDrawStarts,St=B._multiDrawCounts,it=B._multiDrawCount,Zt=_e?K.get(_e).bytesPerElement:1,en=Te.get(q).currentProgram.getUniforms();for(let kt=0;kt<it;kt++)en.setValue(N,"_gl_DrawID",kt),Qe.render(Re[kt]/Zt,St[kt])}else if(B.isInstancedMesh)Qe.renderInstances(Je,_t,B.count);else if(X.isInstancedBufferGeometry){const Re=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,St=Math.min(X.instanceCount,Re);Qe.renderInstances(Je,_t,St)}else Qe.render(Je,_t)};function nt(E,F,X){E.transparent===!0&&E.side===vt&&E.forceSinglePass===!1?(E.side=Ct,E.needsUpdate=!0,hs(E,F,X),E.side=Ii,E.needsUpdate=!0,hs(E,F,X),E.side=vt):hs(E,F,X)}this.compile=function(E,F,X=null){X===null&&(X=E),f=Ke.get(X),f.init(F),A.push(f),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==X&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const q=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ee=B.material;if(ee)if(Array.isArray(ee))for(let re=0;re<ee.length;re++){const me=ee[re];nt(me,X,B),q.add(me)}else nt(ee,X,B),q.add(ee)}),A.pop(),f=null,q},this.compileAsync=function(E,F,X=null){const q=this.compile(E,F,X);return new Promise(B=>{function ee(){if(q.forEach(function(re){Te.get(re).currentProgram.isReady()&&q.delete(re)}),q.size===0){B(E);return}setTimeout(ee,10)}Ye.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let $t=null;function ci(E){$t&&$t(E)}function Ho(){ki.stop()}function Vo(){ki.start()}const ki=new Hl;ki.setAnimationLoop(ci),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(E){$t=E,$.setAnimationLoop(E),E===null?ki.stop():ki.start()},$.addEventListener("sessionstart",Ho),$.addEventListener("sessionend",Vo),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,U),f=Ke.get(E,A.length),f.init(F),A.push(f),Le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Le),Me=this.localClippingEnabled,se=ne.init(this.clippingPlanes,Me),m=ge.get(E,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){const ee=_.xr.getDepthSensingMesh();ee!==null&&js(ee,F,-1/0,_.sortObjects)}js(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(te,de),je=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,je&&Pe.addToRenderList(m,E),this.info.render.frame++,se===!0&&ne.beginShadows();const X=f.state.shadowsArray;ve.render(X,E,F),se===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){const ee=F.cameras;if(B.length>0)for(let re=0,me=ee.length;re<me;re++){const _e=ee[re];Xo(q,B,E,_e)}je&&Pe.render(E);for(let re=0,me=ee.length;re<me;re++){const _e=ee[re];Wo(m,E,_e,_e.viewport)}}else B.length>0&&Xo(q,B,E,F),je&&Pe.render(E),Wo(m,E,F);U!==null&&L===0&&(R.updateMultisampleRenderTarget(U),R.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(_,E,F),ht.resetDefaultState(),T=-1,v=null,A.pop(),A.length>0?(f=A[A.length-1],se===!0&&ne.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function js(E,F,X,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){q&&Xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Le);const re=Z.update(E),me=E.material;me.visible&&m.push(E,re,me,X,Xe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const re=Z.update(E),me=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xe.copy(E.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Xe.copy(re.boundingSphere.center)),Xe.applyMatrix4(E.matrixWorld).applyMatrix4(Le)),Array.isArray(me)){const _e=re.groups;for(let Ue=0,Oe=_e.length;Ue<Oe;Ue++){const Ae=_e[Ue],Je=me[Ae.materialIndex];Je&&Je.visible&&m.push(E,re,Je,X,Xe.z,Ae)}}else me.visible&&m.push(E,re,me,X,Xe.z,null)}}const ee=E.children;for(let re=0,me=ee.length;re<me;re++)js(ee[re],F,X,q)}function Wo(E,F,X,q){const B=E.opaque,ee=E.transmissive,re=E.transparent;f.setupLightsView(X),se===!0&&ne.setGlobalState(_.clippingPlanes,X),q&&Ee.viewport(D.copy(q)),B.length>0&&cs(B,F,X),ee.length>0&&cs(ee,F,X),re.length>0&&cs(re,F,X),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Xo(E,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Ki(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?ss:yi,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ee=f.state.transmissionRenderTarget[q.id],re=q.viewport||D;ee.setSize(re.z*_.transmissionResolutionScale,re.w*_.transmissionResolutionScale);const me=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(Y),S=_.getClearAlpha(),S<1&&_.setClearColor(16777215,.5),_.clear(),je&&Pe.render(X);const _e=_.toneMapping;_.toneMapping=Ri;const Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),se===!0&&ne.setGlobalState(_.clippingPlanes,q),cs(E,X,q),R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ae=0,Je=F.length;Ae<Je;Ae++){const tt=F[Ae],_t=tt.object,mt=tt.geometry,Qe=tt.material,Re=tt.group;if(Qe.side===vt&&_t.layers.test(q.layers)){const St=Qe.side;Qe.side=Ct,Qe.needsUpdate=!0,qo(_t,X,q,mt,Qe,Re),Qe.side=St,Qe.needsUpdate=!0,Oe=!0}}Oe===!0&&(R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee))}_.setRenderTarget(me),_.setClearColor(Y,S),Ue!==void 0&&(q.viewport=Ue),_.toneMapping=_e}function cs(E,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ee=E.length;B<ee;B++){const re=E[B],me=re.object,_e=re.geometry,Ue=q===null?re.material:q,Oe=re.group;me.layers.test(X.layers)&&qo(me,F,X,_e,Ue,Oe)}}function qo(E,F,X,q,B,ee){E.onBeforeRender(_,F,X,q,B,ee),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(_,F,X,q,E,ee),B.transparent===!0&&B.side===vt&&B.forceSinglePass===!1?(B.side=Ct,B.needsUpdate=!0,_.renderBufferDirect(X,F,q,B,E,ee),B.side=Ii,B.needsUpdate=!0,_.renderBufferDirect(X,F,q,B,E,ee),B.side=vt):_.renderBufferDirect(X,F,q,B,E,ee),E.onAfterRender(_,F,X,q,B,ee)}function hs(E,F,X){F.isScene!==!0&&(F=pt);const q=Te.get(E),B=f.state.lights,ee=f.state.shadowsArray,re=B.state.version,me=Se.getParameters(E,B.state,ee,F,X),_e=Se.getProgramCacheKey(me);let Ue=q.programs;q.environment=E.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(E.isMeshStandardMaterial?W:w).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",Be),Ue=new Map,q.programs=Ue);let Oe=Ue.get(_e);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===re)return $o(E,me),Oe}else me.uniforms=Se.getUniforms(E),E.onBeforeCompile(me,_),Oe=Se.acquireProgram(me,_e),Ue.set(_e,Oe),q.uniforms=me.uniforms;const Ae=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),$o(E,me),q.needsLights=jl(E),q.lightsStateVersion=re,q.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Oe,q.uniformsList=null,Oe}function Yo(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Gs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function $o(E,F){const X=Te.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function $l(E,F,X,q,B){F.isScene!==!0&&(F=pt),R.resetTextureUnits();const ee=F.fog,re=q.isMeshStandardMaterial?F.environment:null,me=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:In,_e=(q.isMeshStandardMaterial?W:w).get(q.envMap||re),Ue=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Oe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ae=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,tt=!!X.morphAttributes.color;let _t=Ri;q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(_t=_.toneMapping);const mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qe=mt!==void 0?mt.length:0,Re=Te.get(q),St=f.state.lights;if(se===!0&&(Me===!0||E!==v)){const Pt=E===v&&q.id===T;ne.setState(q,E,Pt)}let it=!1;q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==St.state.version||Re.outputColorSpace!==me||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==_e||q.fog===!0&&Re.fog!==ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==Oe||Re.morphTargets!==Ae||Re.morphNormals!==Je||Re.morphColors!==tt||Re.toneMapping!==_t||Re.morphTargetsCount!==Qe)&&(it=!0):(it=!0,Re.__version=q.version);let Zt=Re.currentProgram;it===!0&&(Zt=hs(q,F,B));let en=!1,kt=!1,zn=!1;const ut=Zt.getUniforms(),Ht=Re.uniforms;if(Ee.useProgram(Zt.program)&&(en=!0,kt=!0,zn=!0),q.id!==T&&(T=q.id,kt=!0),en||v!==E){Ee.buffers.depth.getReversed()?(le.copy(E.projectionMatrix),sh(le),ah(le),ut.setValue(N,"projectionMatrix",le)):ut.setValue(N,"projectionMatrix",E.projectionMatrix),ut.setValue(N,"viewMatrix",E.matrixWorldInverse);const Dt=ut.map.cameraPosition;Dt!==void 0&&Dt.setValue(N,Fe.setFromMatrixPosition(E.matrixWorld)),$e.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,kt=!0,zn=!0)}if(B.isSkinnedMesh){ut.setOptional(N,B,"bindMatrix"),ut.setOptional(N,B,"bindMatrixInverse");const Pt=B.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ut.setValue(N,"boneTexture",Pt.boneTexture,R))}B.isBatchedMesh&&(ut.setOptional(N,B,"batchingTexture"),ut.setValue(N,"batchingTexture",B._matricesTexture,R),ut.setOptional(N,B,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",B._indirectTexture,R),ut.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",B._colorsTexture,R));const Vt=X.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&De.update(B,X,Zt),(kt||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,ut.setValue(N,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ht.envMap.value=_e,Ht.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Ht.envMapIntensity.value=F.environmentIntensity),kt&&(ut.setValue(N,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&Zl(Ht,zn),ee&&q.fog===!0&&ce.refreshFogUniforms(Ht,ee),ce.refreshMaterialUniforms(Ht,q,V,O,f.state.transmissionRenderTarget[E.id]),Gs.upload(N,Yo(Re),Ht,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gs.upload(N,Yo(Re),Ht,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(N,"center",B.center),ut.setValue(N,"modelViewMatrix",B.modelViewMatrix),ut.setValue(N,"normalMatrix",B.normalMatrix),ut.setValue(N,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Pt=q.uniformsGroups;for(let Dt=0,Ks=Pt.length;Dt<Ks;Dt++){const Fi=Pt[Dt];k.update(Fi,Zt),k.bind(Fi,Zt)}}return Zt}function Zl(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function jl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,F,X){Te.get(E.texture).__webglTexture=F,Te.get(E.depthTexture).__webglTexture=X;const q=Te.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const X=Te.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const Kl=N.createFramebuffer();this.setRenderTarget=function(E,F=0,X=0){U=E,C=F,L=X;let q=!0,B=null,ee=!1,re=!1;if(E){const _e=Te.get(E);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(_e.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(_e.__hasExternalTextures)R.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ae=E.depthTexture;if(_e.__boundDepthTexture!==Ae){if(Ae!==null&&Te.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(re=!0);const Oe=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?B=Oe[F][X]:B=Oe[F],ee=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?B=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[X]:B=Oe,D.copy(E.viewport),z.copy(E.scissor),H=E.scissorTest}else D.copy(we).multiplyScalar(V).floor(),z.copy(We).multiplyScalar(V).floor(),H=lt;if(X!==0&&(B=Kl),Ee.bindFramebuffer(N.FRAMEBUFFER,B)&&q&&Ee.drawBuffers(E,B),Ee.viewport(D),Ee.scissor(z),Ee.setScissorTest(H),ee){const _e=Te.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,X)}else if(re){const _e=Te.get(E.texture),Ue=F;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.__webglTexture,X,Ue)}else if(E!==null&&X!==0){const _e=Te.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,X)}T=-1},this.readRenderTargetPixels=function(E,F,X,q,B,ee,re){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(me=me[re]),me){Ee.bindFramebuffer(N.FRAMEBUFFER,me);try{const _e=E.texture,Ue=_e.format,Oe=_e.type;if(!$e.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&X>=0&&X<=E.height-B&&N.readPixels(F,X,q,B,Ge.convert(Ue),Ge.convert(Oe),ee)}finally{const _e=U!==null?Te.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(N.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,q,B,ee,re){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(me=me[re]),me){const _e=E.texture,Ue=_e.format,Oe=_e.type;if(!$e.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-q&&X>=0&&X<=E.height-B){Ee.bindFramebuffer(N.FRAMEBUFFER,me);const Ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.bufferData(N.PIXEL_PACK_BUFFER,ee.byteLength,N.STREAM_READ),N.readPixels(F,X,q,B,Ge.convert(Ue),Ge.convert(Oe),0);const Je=U!==null?Te.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(N.FRAMEBUFFER,Je);const tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nh(N,tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ee),N.deleteBuffer(Ae),N.deleteSync(tt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,X=0){E.isTexture!==!0&&(bn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-X),B=Math.floor(E.image.width*q),ee=Math.floor(E.image.height*q),re=F!==null?F.x:0,me=F!==null?F.y:0;R.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,re,me,B,ee),Ee.unbindTexture()};const Jl=N.createFramebuffer(),Ql=N.createFramebuffer();this.copyTextureToTexture=function(E,F,X=null,q=null,B=0,ee=null){E.isTexture!==!0&&(bn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],F=arguments[2],ee=arguments[3]||0,X=null),ee===null&&(B!==0?(bn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=B,B=0):ee=0);let re,me,_e,Ue,Oe,Ae,Je,tt,_t;const mt=E.isCompressedTexture?E.mipmaps[ee]:E.image;if(X!==null)re=X.max.x-X.min.x,me=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Ue=X.min.x,Oe=X.min.y,Ae=X.isBox3?X.min.z:0;else{const Vt=Math.pow(2,-B);re=Math.floor(mt.width*Vt),me=Math.floor(mt.height*Vt),E.isDataArrayTexture?_e=mt.depth:E.isData3DTexture?_e=Math.floor(mt.depth*Vt):_e=1,Ue=0,Oe=0,Ae=0}q!==null?(Je=q.x,tt=q.y,_t=q.z):(Je=0,tt=0,_t=0);const Qe=Ge.convert(F.format),Re=Ge.convert(F.type);let St;F.isData3DTexture?(R.setTexture3D(F,0),St=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),St=N.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),St=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const it=N.getParameter(N.UNPACK_ROW_LENGTH),Zt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),en=N.getParameter(N.UNPACK_SKIP_PIXELS),kt=N.getParameter(N.UNPACK_SKIP_ROWS),zn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ue),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ae);const ut=E.isDataArrayTexture||E.isData3DTexture,Ht=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Vt=Te.get(E),Pt=Te.get(F),Dt=Te.get(Vt.__renderTarget),Ks=Te.get(Pt.__renderTarget);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,Dt.__webglFramebuffer),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let Fi=0;Fi<_e;Fi++)ut&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,B,Ae+Fi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(F).__webglTexture,ee,_t+Fi)),N.blitFramebuffer(Ue,Oe,re,me,Je,tt,re,me,N.DEPTH_BUFFER_BIT,N.NEAREST);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Te.has(E)){const Vt=Te.get(E),Pt=Te.get(F);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,Jl),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ql);for(let Dt=0;Dt<_e;Dt++)ut?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,B,Ae+Dt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,B),Ht?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.__webglTexture,ee,_t+Dt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,ee),B!==0?N.blitFramebuffer(Ue,Oe,re,me,Je,tt,re,me,N.COLOR_BUFFER_BIT,N.NEAREST):Ht?N.copyTexSubImage3D(St,ee,Je,tt,_t+Dt,Ue,Oe,re,me):N.copyTexSubImage2D(St,ee,Je,tt,Ue,Oe,re,me);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ht?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(St,ee,Je,tt,_t,re,me,_e,Qe,Re,mt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(St,ee,Je,tt,_t,re,me,_e,Qe,mt.data):N.texSubImage3D(St,ee,Je,tt,_t,re,me,_e,Qe,Re,mt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ee,Je,tt,re,me,Qe,Re,mt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ee,Je,tt,mt.width,mt.height,Qe,mt.data):N.texSubImage2D(N.TEXTURE_2D,ee,Je,tt,re,me,Qe,Re,mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,it),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Zt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,en),N.pixelStorei(N.UNPACK_SKIP_ROWS,kt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zn),ee===0&&F.generateMipmaps&&N.generateMipmap(St),Ee.unbindTexture()},this.copyTextureToTexture3D=function(E,F,X=null,q=null,B=0){return E.isTexture!==!0&&(bn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],F=arguments[3],B=arguments[4]||0),bn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,X,q,B)},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Ee.unbindTexture()},this.resetState=function(){C=0,L=0,U=null,Ee.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}const bo="orbverse_definitive_save_v3";function Bm(a){return a?`${bo}_g_${a}`:bo}function vn(){return{levelsCleared:Array(10).fill(!1),medals:Array.from({length:9},()=>[!1,!1,!1]),bossDefeated:!1}}function zm(){return{speed:0,damage:0,stomp_wave:0,explosive_dash:0,temp_shield:0,chain_bolt:0,high_jump:0,lifesteal:0}}function Us(){return{version:3,coins:250,gems:30,totalSkinPulls:0,totalCoinPulls:0,epicPity:0,mythicPity:0,supremePity:0,skins:{skin_001:1},swords:{sword_001:1},footsteps:{foot_001:1},equippedSkin:"skin_001",equippedSword:"sword_001",equippedFootstep:"foot_001",worldProgress:{pradera:vn(),bahia:vn(),fabrica:vn(),dunas:vn(),cumbre:vn(),galaxia:vn()},tutorialCompleted:!1,storyCompleted:!1,plazaState:"normal",victorySkinId:"skin_001",victorySwordId:"sword_001",pvpLevel:1,pvpXp:0,pvpUpgrades:zm(),onlineProfile:{created:!1,nickname:"OrbHero",bannerColor:"#3ba4ff",avatarSkinId:"skin_001",emblem:"⭐"},audio:{master:.78,music:.55,sfx:.85,voices:.85},graphics:"high",muted:!1}}class Gm{data;activeStorageKey=bo;constructor(){this.data=this.load()}setGoogleAccount(e,t){const i=Bm(e);if(i===this.activeStorageKey){t&&(!this.data.onlineProfile.created||this.data.onlineProfile.nickname==="OrbHero")&&(this.data.onlineProfile.nickname=t.slice(0,16),this.save());return}const n=this.data;this.activeStorageKey=i,localStorage.getItem(this.activeStorageKey)?this.data=this.load():e?(this.data=n,t&&(!this.data.onlineProfile.created||this.data.onlineProfile.nickname==="OrbHero")&&(this.data.onlineProfile.nickname=t.slice(0,16)),this.save()):this.data=this.load()}load(){try{const e=localStorage.getItem(this.activeStorageKey);if(!e)return Us();const t=JSON.parse(e),i=Us(),n={...i.worldProgress};if(t.worldProgress)for(const s of Object.keys(i.worldProgress)){const o=t.worldProgress[s];o&&(n[s]={levelsCleared:o.levelsCleared?.length===10?o.levelsCleared:i.worldProgress[s].levelsCleared,medals:o.medals?.length===9?o.medals:i.worldProgress[s].medals,bossDefeated:!!o.bossDefeated})}return{...i,...t,skins:{...i.skins,...t.skins??{}},swords:{...i.swords,...t.swords??{}},footsteps:{...i.footsteps,...t.footsteps??{}},worldProgress:n,pvpUpgrades:{...i.pvpUpgrades,...t.pvpUpgrades??{}},onlineProfile:{...i.onlineProfile,...t.onlineProfile??{}},audio:{...i.audio,...t.audio??{}}}}catch{return Us()}}save(){try{localStorage.setItem(this.activeStorageKey,JSON.stringify(this.data))}catch{}}reset(){this.data=Us(),this.save()}addCoins(e){this.data.coins+=Math.max(0,Math.floor(e)),this.save()}spendCoins(e){return this.data.coins<e?!1:(this.data.coins-=e,this.save(),!0)}addGems(e){this.data.gems+=Math.max(0,Math.floor(e)),this.save()}spendGems(e){return this.data.gems<e?!1:(this.data.gems-=e,this.save(),!0)}getTotalMedals(){let e=0;for(const t of Object.values(this.data.worldProgress))for(const i of t.medals)for(const n of i)n&&e++;return e}getWorldMedalsCount(e){const t=this.data.worldProgress[e];if(!t)return 0;let i=0;for(const n of t.medals)for(const s of n)s&&i++;return i}unlockMedal(e,t,i){const n=this.data.worldProgress[e];return!n||t<0||t>=9||i<0||i>2||n.medals[t][i]?!1:(n.medals[t][i]=!0,this.save(),!0)}markLevelCleared(e,t){const i=this.data.worldProgress[e];return!i||t<0||t>=10?!1:(i.levelsCleared[t]=!0,t===9&&(i.bossDefeated=!0),this.save(),this.areAllSixWorldsDisinfected())}getDisinfectedWorldsCount(){return Object.values(this.data.worldProgress).filter(e=>e.bossDefeated).length}areAllSixWorldsDisinfected(){return this.getDisinfectedWorldsCount()>=6}getXpForNextLevel(){return 100+(this.data.pvpLevel-1)*55}addPvpXp(e){this.data.pvpXp+=e;const t=this.getXpForNextLevel();return this.data.pvpXp>=t?(this.data.pvpXp-=t,this.data.pvpLevel++,this.save(),!0):(this.save(),!1)}}class Hm{keys=new Set;keysJustPressed=new Set;mouseLeftHeld=!1;mouseLeftPressed=!1;mouseRightHeld=!1;mouseRightPressed=!1;touchMoveX=0;touchMoveZ=0;touchJumpHeld=!1;touchJumpPressed=!1;touchAttackHeld=!1;touchAttackPressed=!1;touchSpecialHeld=!1;touchSpecialPressed=!1;touchInteractPressed=!1;prevGpButtons=[];isTouchActive=!1;gamepadConnected=!1;onTouchModeChange;state={moveX:0,moveZ:0,jumpPressed:!1,jumpHeld:!1,attackPressed:!1,attackHeld:!1,specialPressed:!1,specialHeld:!1,groundPoundPressed:!1,interactPressed:!1,pausePressed:!1,feverPressed:!1};constructor(){const e=typeof window<"u"&&window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&("ontouchstart"in window||navigator.maxTouchPoints>0);this.isTouchActive=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("mousedown",this.onMouseDown),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("blur",this.onBlur),window.addEventListener("pointerdown",t=>{t.pointerType==="touch"&&!this.isTouchActive?(this.isTouchActive=!0,this.onTouchModeChange?.(!0)):(t.pointerType==="mouse"||t.pointerType==="pen")&&this.isTouchActive&&(window.matchMedia("(pointer: coarse)").matches||(this.isTouchActive=!1,this.onTouchModeChange?.(!1)))}),window.addEventListener("gamepadconnected",()=>{this.gamepadConnected=!0,this.isTouchActive&&!window.matchMedia("(pointer: coarse)").matches&&(this.isTouchActive=!1,this.onTouchModeChange?.(!1))}),window.addEventListener("gamepaddisconnected",()=>{this.gamepadConnected=!1})}onKeyDown=e=>{const t=e.code;(t==="Space"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight")&&e.preventDefault(),this.keys.has(t)||this.keysJustPressed.add(t),this.keys.add(t)};onKeyUp=e=>{this.keys.delete(e.code)};onMouseDown=e=>{const t=e.target;t&&t.closest(".ui-interactive")||(e.button===0?(this.mouseLeftHeld=!0,this.mouseLeftPressed=!0):e.button===2&&(this.mouseRightHeld=!0,this.mouseRightPressed=!0))};onMouseUp=e=>{e.button===0&&(this.mouseLeftHeld=!1),e.button===2&&(this.mouseRightHeld=!1)};onBlur=()=>{this.keys.clear(),this.keysJustPressed.clear(),this.mouseLeftHeld=!1,this.mouseRightHeld=!1,this.touchMoveX=0,this.touchMoveZ=0,this.touchJumpHeld=!1,this.touchAttackHeld=!1,this.touchSpecialHeld=!1};poll(){let e=0,t=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),(Math.abs(this.touchMoveX)>.05||Math.abs(this.touchMoveZ)>.05)&&(e=this.touchMoveX,t=this.touchMoveZ);let i=!1,n=!1,s=!1,o=!1,r=!1,l=!1,c=!1,h=!1,d=!1,u=!1;const g=(navigator.getGamepads?navigator.getGamepads():[]).find(f=>f&&f.connected);if(g){this.gamepadConnected=!0;const f=g.axes[0]??0,b=g.axes[1]??0;Math.hypot(f,b)>.16&&(e=f,t=b),g.buttons[14]?.pressed&&(e=-1),g.buttons[15]?.pressed&&(e=1),g.buttons[12]?.pressed&&(t=-1),g.buttons[13]?.pressed&&(t=1);const A=I=>!!g.buttons[I]?.pressed,_=I=>A(I)&&!this.prevGpButtons[I];n=A(0),i=_(0),o=A(2),s=_(2),l=A(1)||A(5),r=_(1)||_(5),c=_(6)||_(7),h=_(3)||_(0),d=_(9),u=_(4),this.prevGpButtons=g.buttons.map(I=>!!I.pressed)}const y=Math.hypot(e,t);y>1&&(e/=y,t/=y);const m=this.state;return m.moveX=e,m.moveZ=t,m.jumpHeld=this.keys.has("Space")||this.keys.has("KeyK")||this.touchJumpHeld||n,m.jumpPressed=this.keysJustPressed.has("Space")||this.keysJustPressed.has("KeyK")||this.touchJumpPressed||i,m.attackHeld=this.mouseLeftHeld||this.keys.has("KeyJ")||this.keys.has("KeyZ")||this.touchAttackHeld||o,m.attackPressed=this.mouseLeftPressed||this.keysJustPressed.has("KeyJ")||this.keysJustPressed.has("KeyZ")||this.touchAttackPressed||s,m.specialHeld=this.mouseRightHeld||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyL")||this.keys.has("KeyX")||this.touchSpecialHeld||l,m.specialPressed=this.mouseRightPressed||this.keysJustPressed.has("ShiftLeft")||this.keysJustPressed.has("ShiftRight")||this.keysJustPressed.has("KeyL")||this.keysJustPressed.has("KeyX")||this.touchSpecialPressed||r,m.groundPoundPressed=this.keysJustPressed.has("ControlLeft")||this.keysJustPressed.has("KeyC")||this.keysJustPressed.has("KeyQ")||c,m.interactPressed=this.keysJustPressed.has("KeyE")||this.keysJustPressed.has("Enter")||this.touchInteractPressed||h,m.pausePressed=this.keysJustPressed.has("Escape")||this.keysJustPressed.has("KeyP")||d,m.feverPressed=this.keysJustPressed.has("KeyF")||u,this.keysJustPressed.clear(),this.mouseLeftPressed=!1,this.mouseRightPressed=!1,this.touchJumpPressed=!1,this.touchAttackPressed=!1,this.touchSpecialPressed=!1,this.touchInteractPressed=!1,m}}class Vm{camera;focus=new x(0,1.5,0);currentPos=new x(0,13,19);currentLook=new x(0,1.5,0);baseDistance=21.5;basePitchDeg=33;baseFov=42;shakeTrauma=0;shakeTime=0;rollAngle=0;overrideActive=!1;overridePos=new x;overrideLook=new x;overrideFov=42;overrideRoll=0;constructor(e){this.camera=new Bt(this.baseFov,e,.2,420),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}addShake(e){this.shakeTrauma=Math.min(1.5,this.shakeTrauma+e)}snapTo(e){this.focus.copy(e);const t=Ce.degToRad(this.basePitchDeg);this.currentPos.set(e.x,e.y+Math.sin(t)*this.baseDistance,e.z+Math.cos(t)*this.baseDistance),this.currentLook.set(e.x,e.y+1.1,e.z),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}update(e,t,i,n,s=null){if(this.shakeTime+=e*42,this.shakeTrauma=Math.max(0,this.shakeTrauma-e*2.4),this.overrideActive){const c=Math.min(1,e*8.5);this.currentPos.lerp(this.overridePos,c),this.currentLook.lerp(this.overrideLook,c),this.camera.fov=Ce.lerp(this.camera.fov,this.overrideFov,c),this.rollAngle=Ce.lerp(this.rollAngle,this.overrideRoll,c)}else{const c=t.clone();c.x+=Ce.clamp(i.x*.22,-2.4,2.4),c.z+=Ce.clamp(i.z*.16,-1.8,1.8);let h=this.baseDistance;s&&(c.lerp(s,.28),h=this.baseDistance+4.2);const d=Math.min(1,e*6.5);this.focus.x=Ce.lerp(this.focus.x,c.x,d),this.focus.z=Ce.lerp(this.focus.z,c.z,d),this.focus.y=Ce.lerp(this.focus.y,c.y,Math.min(1,e*4.2));const u=Ce.degToRad(this.basePitchDeg),p=new x(this.focus.x,this.focus.y+Math.sin(u)*h,this.focus.z+Math.cos(u)*h);this.currentPos.lerp(p,Math.min(1,e*7.5)),this.currentLook.set(this.focus.x,this.focus.y+1.15,this.focus.z);const g=Math.hypot(i.x,i.z),y=this.baseFov+(n?5.5:0)+Math.min(2.5,g*.14);this.camera.fov=Ce.lerp(this.camera.fov,y,Math.min(1,e*5));const m=Ce.clamp(-i.x*.0022,-.04,.04)*(n?1.5:1);this.rollAngle=Ce.lerp(this.rollAngle,m,Math.min(1,e*6))}const o=this.shakeTrauma*this.shakeTrauma*.65,r=Math.sin(this.shakeTime*1.7)*o,l=Math.cos(this.shakeTime*2.3)*o;this.camera.position.set(this.currentPos.x+r,this.currentPos.y+l,this.currentPos.z),this.camera.lookAt(this.currentLook.x+r*.4,this.currentLook.y+l*.4,this.currentLook.z),Math.abs(this.rollAngle)>5e-4&&this.camera.rotateZ(this.rollAngle),this.camera.updateProjectionMatrix()}}class Wm{instanced;maxCount;activeCount=0;dummy=new yt;constructor(e,t=260){this.maxCount=t;const i=document.createElement("canvas");i.width=64,i.height=64;const n=i.getContext("2d"),s=n.createRadialGradient(32,32,4,32,32,30);s.addColorStop(0,"rgba(18, 16, 48, 0.72)"),s.addColorStop(.65,"rgba(18, 16, 48, 0.45)"),s.addColorStop(1,"rgba(18, 16, 48, 0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new Ul(i),r=new Qi(1,1);r.rotateX(-Math.PI/2);const l=new qe({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.instanced=new Pi(r,l,t),this.instanced.frustumCulled=!1,this.instanced.renderOrder=2,e.add(this.instanced)}beginFrame(){this.activeCount=0}pushShadow(e,t,i,n,s,o=-999){if(this.activeCount>=this.maxCount)return;let r=o;for(let h=0;h<s.length;h++){const d=s[h];d.fallen||e>=d.minX-.15&&e<=d.maxX+.15&&i>=d.minZ-.15&&i<=d.maxZ+.15&&d.maxY<=t+.35&&d.maxY>r&&(r=d.maxY)}if(r<-500)return;const l=Math.max(0,t-r);if(l>18)return;const c=n*Math.max(.42,1-l*.045);this.dummy.position.set(e,r+.045,i),this.dummy.scale.set(c*2,1,c*2),this.dummy.rotation.set(0,0,0),this.dummy.updateMatrix(),this.instanced.setMatrixAt(this.activeCount,this.dummy.matrix),this.activeCount++}endFrame(){this.instanced.count=this.activeCount,this.instanced.instanceMatrix.needsUpdate=!0}}const Xm=new Map;function G(a){const e=new Un({color:a.color,roughness:a.roughness??.24,metalness:a.metalness??.08,emissive:a.emissive!==void 0?new ke(a.emissive):new ke(0),emissiveIntensity:a.emissiveIntensity??0,map:a.map??null,transparent:a.transparent??!1,opacity:a.opacity??1,flatShading:a.flatShading??!1}),t=new ke(a.rimColor??16774628),i=a.rimStrength??.42;return e.userData.rimColor=t,e.userData.rimStrength=i,e.userData.isVinyl=!0,e.userData.baseColor=new ke(a.color),e.userData.baseRoughness=e.roughness,e.userData.baseMetalness=e.metalness,e.userData.baseEmissive=e.emissive.clone(),e.userData.baseEmissiveIntensity=e.emissiveIntensity,e.onBeforeCompile=n=>{n.uniforms.uRimColor={value:t},n.uniforms.uRimStrength={value:i},n.uniforms.uRainbowTime={value:0},n.uniforms.uRainbowMix={value:0},e.userData.shader=n,n.fragmentShader=`uniform vec3 uRimColor;
uniform float uRimStrength;
uniform float uRainbowTime;
uniform float uRainbowMix;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`
      vec3 vViewDir = normalize(vViewPosition);
      float rimDot = 1.0 - clamp(dot(normalize(normal), vViewDir), 0.0, 1.0);
      float rimBand = smoothstep(0.45, 0.92, rimDot);
      gl_FragColor.rgb += uRimColor * rimBand * uRimStrength;

      // Subtle glossy toy sheen
      float toySpec = smoothstep(0.88, 0.97, rimDot);
      gl_FragColor.rgb += vec3(1.0, 0.98, 0.94) * toySpec * 0.14;

      // Optional rainbow holographic / FEVER shimmer
      if (uRainbowMix > 0.001) {
        float wave = rimDot * 4.5 + uRainbowTime * 3.5 + vViewPosition.y * 0.8;
        vec3 rb = 0.55 + 0.45 * cos(wave + vec3(0.0, 2.094, 4.188));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.55 + rb * 0.78, uRainbowMix);
      }
      #include <dithering_fragment>
      `)},e.customProgramCacheKey=()=>"starpop_vinyl_toy_v1",Xm.set("v1",void 0),e}function qm(a,e,t){a.traverse(i=>{if(!(i instanceof M))return;const n=i.material;if(n instanceof Un&&n.userData.shader){n.userData.shader.uniforms.uRainbowTime.value=e;const s=t?.85:n.userData.skinIridescent?.58:0;n.userData.shader.uniforms.uRainbowMix.value=s}})}const el=new Map;function ri(a,e=4,t=4){const i=`${a}_${e}_${t}`,n=el.get(i);if(n)return n;const s=document.createElement("canvas");s.width=256,s.height=256;const o=s.getContext("2d");if(a==="grass"){o.fillStyle="#5ed968",o.fillRect(0,0,256,256),o.fillStyle="#52c85c";for(let l=0;l<4;l++)for(let c=0;c<4;c++)(c+l)%2===0&&o.fillRect(c*64,l*64,64,64);o.fillStyle="#7ef083";for(let l=0;l<24;l++){const c=l*53%240+8,h=l*97%240+8;o.beginPath(),o.arc(c,h,5,0,Math.PI*2),o.fill()}}else if(a==="plaza"){o.fillStyle="#fff5df",o.fillRect(0,0,256,256),o.fillStyle="#f5e4c2";for(let l=0;l<4;l++)for(let c=0;c<4;c++)(c+l)%2===0&&o.fillRect(c*64+3,l*64+3,58,58);o.strokeStyle="rgba(210,175,130,0.4)",o.lineWidth=3;for(let l=0;l<=4;l++)o.beginPath(),o.moveTo(l*64,0),o.lineTo(l*64,256),o.stroke(),o.beginPath(),o.moveTo(0,l*64),o.lineTo(256,l*64),o.stroke()}else if(a==="wood"){o.fillStyle="#d99a5b",o.fillRect(0,0,256,256),o.fillStyle="#c98849";for(let l=0;l<4;l++)o.fillRect(0,l*64+4,256,28),o.fillStyle="#9c622e",o.fillRect(0,l*64,256,4),o.fillStyle="#c98849"}else if(a==="neon")o.fillStyle="#1b1d36",o.fillRect(0,0,256,256),o.strokeStyle="#3ef2ff",o.lineWidth=4,o.strokeRect(4,4,248,248),o.strokeStyle="rgba(255, 79, 216, 0.45)",o.lineWidth=2,o.strokeRect(64,64,128,128),o.fillStyle="rgba(62,242,255,0.12)",o.fillRect(108,108,40,40);else if(a==="sand"){o.fillStyle="#f6cf78",o.fillRect(0,0,256,256),o.strokeStyle="#ebc063",o.lineWidth=10;for(let l=20;l<256;l+=44)o.beginPath(),o.moveTo(0,l),o.bezierCurveTo(64,l-14,192,l+14,256,l),o.stroke()}else if(a==="ice")o.fillStyle="#96ecff",o.fillRect(0,0,256,256),o.fillStyle="rgba(255,255,255,0.35)",o.beginPath(),o.moveTo(0,40),o.lineTo(140,0),o.lineTo(190,0),o.lineTo(0,90),o.fill(),o.beginPath(),o.moveTo(90,256),o.lineTo(256,120),o.lineTo(256,175),o.lineTo(155,256),o.fill(),o.strokeStyle="rgba(255,255,255,0.5)",o.lineWidth=3,o.strokeRect(4,4,248,248);else if(a==="candy"){const l=o.createLinearGradient(0,0,256,256);l.addColorStop(0,"#ff8ce0"),l.addColorStop(.5,"#9d8cff"),l.addColorStop(1,"#6ef2ff"),o.fillStyle=l,o.fillRect(0,0,256,256),o.fillStyle="rgba(255,255,255,0.28)";for(let c=0;c<16;c++){const h=(c*67+20)%236,d=(c*43+18)%236;o.beginPath(),o.arc(h,d,9,0,Math.PI*2),o.fill()}}else if(a==="crate")o.fillStyle="#ffbe3d",o.fillRect(0,0,256,256),o.strokeStyle="#d97a16",o.lineWidth=22,o.strokeRect(11,11,234,234),o.fillStyle="#fff5b8",o.font="900 130px Fredoka, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("★",128,136);else if(a==="mushroom"){o.fillStyle="#ff4466",o.fillRect(0,0,256,256),o.fillStyle="#fff7e6";const l=[[50,60,26],[175,55,30],[115,135,34],[42,195,24],[205,195,28]];for(const[c,h,d]of l)o.beginPath(),o.arc(c,h,d,0,Math.PI*2),o.fill()}else{o.fillStyle="#ffffff",o.fillRect(0,0,256,256),o.fillStyle="#ff5e8a";for(let l=0;l<4;l++)for(let c=0;c<4;c++)(c+l)%2===0&&o.fillRect(c*64,l*64,64,64)}const r=new Ul(s);return r.wrapS=Qn,r.wrapT=Qn,r.repeat.set(e,t),r.colorSpace=Ut,el.set(i,r),r}class Ym{mesh;uniforms;targetTop=new ke(2660607);targetMid=new ke(8378111);targetBottom=new ke(16773577);targetStars=0;targetGalaxy=0;targetAurora=0;constructor(){this.uniforms={uTopColor:{value:new ke(2660607)},uMidColor:{value:new ke(8378111)},uBottomColor:{value:new ke(16773577)},uTime:{value:0},uStars:{value:0},uGalaxy:{value:0},uAurora:{value:0}};const e=new fe(260,32,20),t=new _i({side:Ct,depthWrite:!1,uniforms:this.uniforms,vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uBottomColor;
        uniform float uTime;
        uniform float uStars;
        uniform float uGalaxy;
        uniform float uAurora;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 col = mix(uBottomColor, uMidColor, smoothstep(0.25, 0.58, h));
          col = mix(col, uTopColor, smoothstep(0.55, 0.92, h));

          // Aurora ribbons for Cumbre Helada
          if (uAurora > 0.01) {
            float angle = atan(d.z, d.x);
            float wave = sin(angle * 4.0 + uTime * 0.9) * 0.12 + cos(angle * 7.0 - uTime * 0.6) * 0.06;
            float band = exp(-pow((d.y - 0.35 - wave) * 7.0, 2.0));
            vec3 aurCol = mix(vec3(0.1, 1.0, 0.72), vec3(0.55, 0.45, 1.0), 0.5 + 0.5 * sin(angle * 3.0 + uTime));
            col += aurCol * band * uAurora * 0.65;
          }

          // Animated Rainbow Galaxy swirl for Mythic Gacha / Galaxia Dulce
          if (uGalaxy > 0.01) {
            float a = atan(d.z, d.x);
            float swirl = sin(a * 3.0 + d.y * 7.0 - uTime * 1.4) * 0.5 + 0.5;
            float swirl2 = cos(a * 5.0 - d.y * 5.0 + uTime * 1.8) * 0.5 + 0.5;
            vec3 rainbow = 0.52 + 0.48 * cos(uTime * 1.2 + a * 2.0 + d.y * 4.0 + vec3(0.0, 2.09, 4.18));
            col = mix(col, col * 0.35 + rainbow * (0.45 + 0.55 * swirl * swirl2), uGalaxy * 0.85);
          }

          // Crisp twinkling stars
          if (uStars > 0.01 && d.y > 0.0) {
            vec2 uv = vec2(atan(d.z, d.x) * 14.0, asin(clamp(d.y, -1.0, 1.0)) * 28.0);
            vec2 cell = floor(uv);
            vec2 f = fract(uv) - 0.5;
            float r = hash(cell);
            if (r > 0.86) {
              float tw = 0.55 + 0.45 * sin(uTime * 4.0 + r * 40.0);
              float dist = length(f);
              float star = smoothstep(0.16, 0.01, dist) * tw;
              col += vec3(1.0, 0.98, 0.9) * star * uStars;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.mesh=new M(e,t),this.mesh.frustumCulled=!1}setPreset(e,t=!1){this.targetTop.setHex(e.top),this.targetMid.setHex(e.mid),this.targetBottom.setHex(e.bottom),this.targetStars=e.stars,this.targetGalaxy=e.galaxy,this.targetAurora=e.aurora,t&&(this.uniforms.uTopColor.value.copy(this.targetTop),this.uniforms.uMidColor.value.copy(this.targetMid),this.uniforms.uBottomColor.value.copy(this.targetBottom),this.uniforms.uStars.value=this.targetStars,this.uniforms.uGalaxy.value=this.targetGalaxy,this.uniforms.uAurora.value=this.targetAurora)}update(e,t){this.uniforms.uTime.value+=e;const i=Math.min(1,e*4.5);this.uniforms.uTopColor.value.lerp(this.targetTop,i),this.uniforms.uMidColor.value.lerp(this.targetMid,i),this.uniforms.uBottomColor.value.lerp(this.targetBottom,i),this.uniforms.uStars.value+=(this.targetStars-this.uniforms.uStars.value)*i,this.uniforms.uGalaxy.value+=(this.targetGalaxy-this.uniforms.uGalaxy.value)*i,this.uniforms.uAurora.value+=(this.targetAurora-this.uniforms.uAurora.value)*i,this.mesh.position.copy(t)}}const yn=[16732043,16765491,4125439,5439359,12807167,16747051];class $m{scene;particles=[];sphereMesh;confettiMesh;cubeMesh;dummy=new yt;maxParticles=620;qualityScale=1;shockwaves=[];slashes=[];ringGeo;slashGeo;constructor(e){this.scene=e;for(let s=0;s<this.maxParticles;s++)this.particles.push({active:!1,pos:new x,vel:new x,color:new ke(16777215),scale:1,maxScale:1,age:0,life:1,gravity:-14,spin:6,rot:new ni,kind:"sphere"});const t=new fe(.22,8,6);this.sphereMesh=new Pi(t,new qe({color:16777215}),this.maxParticles),this.sphereMesh.frustumCulled=!1,this.sphereMesh.count=0,e.add(this.sphereMesh);const i=new xe(.28,.05,.16);this.confettiMesh=new Pi(i,new qe({color:16777215}),this.maxParticles),this.confettiMesh.frustumCulled=!1,this.confettiMesh.count=0,e.add(this.confettiMesh);const n=new xe(.22,.22,.22);this.cubeMesh=new Pi(n,new qe({color:16777215}),this.maxParticles),this.cubeMesh.frustumCulled=!1,this.cubeMesh.count=0,e.add(this.cubeMesh),this.ringGeo=new Ui(.62,1,32),this.ringGeo.rotateX(-Math.PI/2),this.slashGeo=new Ie(1.62,.15,6,22,Math.PI*1.15),this.slashGeo.rotateX(Math.PI/2)}setQuality(e){this.qualityScale=e==="low"?.45:e==="medium"?.72:1}alloc(){for(let e=0;e<this.particles.length;e++)if(!this.particles[e].active)return this.particles[e];return this.particles[Math.floor(Math.random()*this.particles.length)]}spawnFootstep(e,t,i,n=!1){const o=Math.max(1,Math.round((n?8:3)*this.qualityScale));if(t.emitRing||n){const r=t.shape==="rainbow"||t.shape==="eon_cosmic"?new ke().setHSL(i*1.2%1,.95,.62).getHex():t.colorA;this.spawnShockwave(e,r,n?3.8:1.55,n?.34:.28)}for(let r=0;r<o;r++){const l=this.alloc();if(!l)break;const c=Math.random()*Math.PI*2,h=n?3.8:1.5;l.active=!0,l.pos.set(e.x+(Math.random()-.5)*.55,e.y+.14,e.z+(Math.random()-.5)*.55);const d=t.shape==="flame"||t.shape==="bubble"||t.shape==="note"||t.shape==="butterfly"||t.shape==="smoke"||t.shape==="heart";l.vel.set(Math.cos(c)*h,d?2.2+Math.random()*2.2:1+Math.random()*1.4,Math.sin(c)*h),t.shape==="rainbow"||t.shape==="eon_cosmic"?l.color.setHSL(((i*1.4+r*.18)%1+1)%1,.95,.62):t.shape==="confetti"?l.color.setHex(yn[r%yn.length]):l.color.setHex(r%2===0?t.colorA:t.colorB),l.maxScale=(n?1.25:.85)*(.75+Math.random()*.5),l.scale=l.maxScale,l.age=0,l.life=n?.55:.42+Math.random()*.22,l.gravity=d?1.5:t.shape==="petal"||t.shape==="feather"?-2.2:-6.5,l.spin=7,l.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),t.shape==="cube"||t.shape==="glitch"||t.shape==="gem"||t.shape==="gear"?l.kind="cube":t.shape==="confetti"||t.shape==="petal"||t.shape==="feather"||t.shape==="butterfly"||t.shape==="coin"?l.kind="confetti":l.kind="sphere"}}spawnBurst(e,t,i=14,n=7.5,s=1,o=-16){const r=Math.max(2,Math.round(i*this.qualityScale));for(let l=0;l<r;l++){const c=this.alloc();if(!c)break;const h=Math.random()*Math.PI*2,d=.25+Math.random()*.95,u=n*(.45+Math.random()*.75);c.active=!0,c.pos.copy(e),c.vel.set(Math.cos(h)*u,d*u,Math.sin(h)*u),c.color.setHex(t),c.maxScale=s*(.65+Math.random()*.7),c.scale=c.maxScale,c.age=0,c.life=.32+Math.random()*.34,c.gravity=o,c.kind="sphere"}}spawnPixelBurst(e,t=24){const i=[61695,16732120,16770125,5439359];for(let n=0;n<t;n++){const s=this.alloc();if(!s)break;const o=Math.random()*Math.PI*2,r=5+Math.random()*8;s.active=!0,s.pos.copy(e),s.vel.set(Math.cos(o)*r,3+Math.random()*8,Math.sin(o)*r),s.color.setHex(i[n%i.length]),s.maxScale=1.2+Math.random()*.8,s.scale=s.maxScale,s.age=0,s.life=.65+Math.random()*.35,s.gravity=-10,s.spin=10,s.rot.set(0,0,0),s.kind="cube"}}spawnDust(e,t=4){this.spawnBurst(e.clone().add(new x(0,.14,0)),16775144,t,2.4,.8,.5)}spawnConfetti(e,t=36,i=9,n=!1){const s=Math.max(6,Math.round(t*this.qualityScale));for(let o=0;o<s;o++){const r=this.alloc();if(!r)break;const l=Math.random()*Math.PI*2,c=i*(.35+Math.random()*.9);r.active=!0,r.pos.set(e.x+(Math.random()-.5)*.9,e.y+Math.random()*.6,e.z+(Math.random()-.5)*.9),r.vel.set(Math.cos(l)*c,5.5+Math.random()*8.5,Math.sin(l)*c);const h=n?Math.random()>.35?16766784:16775349:yn[o%yn.length];r.color.setHex(h),r.maxScale=1+Math.random()*.95,r.scale=r.maxScale,r.age=0,r.life=1.15+Math.random()*.95,r.gravity=-6.5,r.spin=8+Math.random()*8,r.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),r.kind="confetti"}}spawnInwardSpark(e,t,i){const n=this.alloc();if(!n)return;const s=Math.random()*Math.PI*2,o=(Math.random()-.3)*1.4,r=Math.cos(s)*Math.cos(o)*t,l=Math.sin(o)*t,c=Math.sin(s)*Math.cos(o)*t;n.active=!0,n.pos.set(e.x+r,e.y+l,e.z+c),n.vel.set(-r*2.8,-l*2.8,-c*2.8),n.color.setHex(i),n.maxScale=.8+Math.random()*.55,n.scale=n.maxScale,n.age=0,n.life=.36,n.gravity=0,n.kind="sphere"}spawnRainbowTrail(e,t){const i=this.alloc();i&&(i.active=!0,i.pos.set(e.x+(Math.random()-.5)*.6,e.y+.5+Math.random()*.5,e.z+(Math.random()-.5)*.6),i.vel.set((Math.random()-.5)*1.5,.9,(Math.random()-.5)*1.5),i.color.setHSL(t*1.4%1,.95,.62),i.maxScale=1.05,i.scale=1.05,i.age=0,i.life=.32,i.gravity=0,i.kind="sphere")}spawnShockwave(e,t,i=5.5,n=.38){const s=new qe({color:t,transparent:!0,opacity:.9,side:vt,depthWrite:!1}),o=new M(this.ringGeo,s);o.position.set(e.x,e.y+.14,e.z),o.scale.setScalar(.45),this.scene.add(o),this.shockwaves.push({mesh:o,age:0,life:n,startScale:.45,endScale:i})}spawnSlash(e,t,i,n=1){const s=new qe({color:i,transparent:!0,opacity:.94,depthWrite:!1}),o=new M(this.slashGeo,s);o.position.set(e.x,e.y+.98,e.z),o.rotation.y=t-Math.PI*.55,o.scale.setScalar(n),this.scene.add(o),this.slashes.push({mesh:o,age:0,life:.18})}spawnFirework(e){const t=yn[Math.floor(Math.random()*yn.length)];this.spawnBurst(e,t,26,11.5,1.35,-7.5),this.spawnConfetti(e,18,7.5,!1)}update(e){let t=0,i=0,n=0;for(let s=0;s<this.particles.length;s++){const o=this.particles[s];if(!o.active)continue;if(o.age+=e,o.age>=o.life){o.active=!1;continue}const r=o.age/o.life;if(o.vel.y+=o.gravity*e,o.pos.addScaledVector(o.vel,e),o.kind==="confetti"){o.vel.x*=Math.pow(.25,e),o.vel.z*=Math.pow(.25,e),o.rot.x+=o.spin*e,o.rot.y+=o.spin*.8*e;const l=o.maxScale*(1-r*.5);this.dummy.position.copy(o.pos),this.dummy.rotation.copy(o.rot),this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),this.confettiMesh.setMatrixAt(i,this.dummy.matrix),this.confettiMesh.setColorAt(i,o.color),i++}else if(o.kind==="cube"){o.rot.x+=o.spin*e,o.rot.y+=o.spin*e;const l=o.maxScale*(1-r*r);this.dummy.position.copy(o.pos),this.dummy.rotation.copy(o.rot),this.dummy.scale.setScalar(Math.max(.01,l)),this.dummy.updateMatrix(),this.cubeMesh.setMatrixAt(n,this.dummy.matrix),this.cubeMesh.setColorAt(n,o.color),n++}else{const l=o.maxScale*(1-r*r);this.dummy.position.copy(o.pos),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(Math.max(.01,l)),this.dummy.updateMatrix(),this.sphereMesh.setMatrixAt(t,this.dummy.matrix),this.sphereMesh.setColorAt(t,o.color),t++}}this.sphereMesh.count=t,this.sphereMesh.instanceMatrix.needsUpdate=!0,this.sphereMesh.instanceColor&&(this.sphereMesh.instanceColor.needsUpdate=!0),this.confettiMesh.count=i,this.confettiMesh.instanceMatrix.needsUpdate=!0,this.confettiMesh.instanceColor&&(this.confettiMesh.instanceColor.needsUpdate=!0),this.cubeMesh.count=n,this.cubeMesh.instanceMatrix.needsUpdate=!0,this.cubeMesh.instanceColor&&(this.cubeMesh.instanceColor.needsUpdate=!0);for(let s=this.shockwaves.length-1;s>=0;s--){const o=this.shockwaves[s];o.age+=e;const r=o.age/o.life;if(r>=1){this.scene.remove(o.mesh),o.mesh.material.dispose(),this.shockwaves.splice(s,1);continue}const l=1-Math.pow(1-r,3);o.mesh.scale.setScalar(Ce.lerp(o.startScale,o.endScale,l)),o.mesh.material.opacity=(1-r)*.9}for(let s=this.slashes.length-1;s>=0;s--){const o=this.slashes[s];o.age+=e;const r=o.age/o.life;if(r>=1){this.scene.remove(o.mesh),o.mesh.material.dispose(),this.slashes.splice(s,1);continue}o.mesh.rotation.y+=e*11,o.mesh.material.opacity=1-r}}}const Zm={tutorial:{bpm:118,wave:"triangle",melody:[72,74,76,79,76,0,74,72,74,76,79,81,79,0,76,0],bass:[48,0,55,0,53,0,55,0,50,0,55,0,48,0,55,0]},bug_arena:{bpm:150,wave:"square",melody:[72,75,79,84,79,75,77,81,84,81,77,74,79,77,75,72],bass:[48,48,55,48,51,51,58,51,53,53,60,53,55,55,62,55]},hub:{bpm:124,wave:"triangle",melody:[72,0,76,79,84,0,79,76,74,0,77,81,79,0,76,0],bass:[48,0,55,0,53,0,55,0,50,0,55,0,48,52,55,0]},hub_destroyed:{bpm:96,wave:"sawtooth",melody:[60,0,63,0,62,0,59,0,60,0,67,66,63,0,59,0],bass:[36,0,0,36,39,0,38,0,36,0,0,35,36,0,31,0]},hub_golden:{bpm:130,wave:"triangle",melody:[76,79,84,0,88,84,79,76,77,81,86,0,84,79,76,72],bass:[48,0,55,0,57,0,55,0,53,0,55,0,48,55,60,0]},pradera:{bpm:132,wave:"triangle",melody:[72,74,76,0,79,0,76,74,72,76,79,84,81,79,76,0],bass:[48,0,48,55,53,0,53,55,50,0,55,0,48,0,55,0]},bahia:{bpm:126,wave:"sine",melody:[76,79,81,0,84,81,79,76,74,76,79,0,81,79,76,72],bass:[53,0,57,0,55,0,50,0,53,0,55,0,48,0,55,0]},fabrica:{bpm:140,wave:"square",melody:[69,0,72,76,79,0,76,72,74,76,79,81,79,76,72,0],bass:[45,45,52,0,48,48,55,0,50,50,57,0,52,0,45,0]},dunas:{bpm:134,wave:"sawtooth",melody:[74,0,75,78,81,0,78,75,74,75,78,81,86,81,78,74],bass:[50,0,50,57,51,0,57,0,50,0,57,0,50,53,57,0]},cumbre:{bpm:128,wave:"sine",melody:[81,0,84,88,86,84,81,79,76,79,81,84,88,0,84,0],bass:[57,0,60,0,55,0,59,0,53,0,57,0,52,0,55,0]},galaxia:{bpm:142,wave:"triangle",melody:[79,83,86,91,88,86,83,79,81,84,88,91,93,91,88,86],bass:[55,0,62,0,57,0,64,0,53,0,60,0,55,59,62,0]},boss:{bpm:148,wave:"square",melody:[69,72,75,76,72,75,79,0,77,76,75,72,76,75,72,69],bass:[45,45,52,45,48,48,55,48,46,46,53,46,45,47,48,52]},final_boss:{bpm:158,wave:"sawtooth",melody:[64,67,71,76,75,71,79,76,72,76,79,83,82,79,76,71],bass:[40,40,47,40,43,43,50,43,41,41,48,41,40,43,45,47]},online:{bpm:136,wave:"triangle",melody:[74,78,81,0,86,81,78,74,76,79,83,0,81,78,74,0],bass:[50,0,57,0,52,0,59,0,55,0,57,0,50,54,57,0]}};function Qt(a){return 440*Math.pow(2,(a-69)/12)}class jm{ctx=null;masterGain=null;musicGain=null;sfxGain=null;voiceGain=null;settings={master:.78,music:.55,sfx:.85,voices:.85};muted=!1;currentTrack="hub";musicPaused=!1;feverActive=!1;stepIndex=0;stepTimer=0;coinScaleTimer=0;coinScaleStep=0;chargeOsc=null;chargeGain=null;constructor(e,t=!1){this.settings={...e},this.muted=t}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.connect(this.ctx.destination),this.musicGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain=this.ctx.createGain(),this.sfxGain.connect(this.masterGain),this.voiceGain=this.ctx.createGain(),this.voiceGain.connect(this.masterGain),this.applyMix()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}applySettings(e,t){this.settings={...e},this.muted=t,this.applyMix()}applyMix(){if(!this.ctx||!this.masterGain||!this.musicGain||!this.sfxGain||!this.voiceGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.settings.master,e,.03),this.musicGain.gain.setTargetAtTime(this.settings.music*.34,e,.03),this.sfxGain.gain.setTargetAtTime(this.settings.sfx*.65,e,.03),this.voiceGain.gain.setTargetAtTime(this.settings.voices*.52,e,.03)}setTrack(e){this.currentTrack!==e&&(this.currentTrack=e,this.stepIndex=0,this.stepTimer=0)}setMusicPaused(e){this.musicPaused=e}setFever(e){this.feverActive=e}update(e){if(this.coinScaleTimer>0&&(this.coinScaleTimer-=e,this.coinScaleTimer<=0&&(this.coinScaleStep=0)),!this.ctx||this.ctx.state!=="running"||this.muted||this.musicPaused)return;const t=Zm[this.currentTrack],n=60/(this.feverActive?t.bpm*1.18:t.bpm)/2;this.stepTimer+=e,this.stepTimer>=n&&(this.stepTimer-=n,this.playMusicStep(t,this.stepIndex),this.stepIndex=(this.stepIndex+1)%t.melody.length)}playMusicStep(e,t){if(!this.ctx||!this.musicGain)return;const i=this.ctx.currentTime,n=this.feverActive?1:0,s=e.melody[t];if(s>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=e.wave,r.frequency.setValueAtTime(Qt(s+n),i);const c=e.wave==="square"||e.wave==="sawtooth"?.13:.28;l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(c,i+.012),l.gain.exponentialRampToValueAtTime(.001,i+.19),r.connect(l),l.connect(this.musicGain),r.start(i),r.stop(i+.2)}const o=e.bass[t];if(o>0){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(Qt(o+n),i),l.gain.setValueAtTime(.28,i),l.gain.exponentialRampToValueAtTime(.001,i+.22),r.connect(l),l.connect(this.musicGain),r.start(i),r.stop(i+.23)}t%4===0&&this.playSoftKick(i,this.feverActive||this.currentTrack==="final_boss"?.28:.16),(this.feverActive||this.currentTrack==="final_boss")&&t%2===1&&this.playHiHat(i,.09)}playSoftKick(e,t){if(!this.ctx||!this.musicGain)return;const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(140,e),i.frequency.exponentialRampToValueAtTime(40,e+.09),n.gain.setValueAtTime(t,e),n.gain.exponentialRampToValueAtTime(.001,e+.1),i.connect(n),n.connect(this.musicGain),i.start(e),i.stop(e+.11)}playHiHat(e,t){if(!this.ctx||!this.musicGain)return;const i=Math.floor(this.ctx.sampleRate*.04),n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<i;c++)s[c]=(Math.random()*2-1)*(1-c/i);const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=6500;const l=this.ctx.createGain();l.gain.setValueAtTime(t,e),l.gain.exponentialRampToValueAtTime(.001,e+.04),o.connect(r),r.connect(l),l.connect(this.musicGain),o.start(e)}playVoiceBlip(e=520){if(this.unlock(),!this.ctx||!this.voiceGain||this.muted)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain(),o=.86+Math.random()*.3,r=e*o;i.type=e<260?"sawtooth":"triangle",i.frequency.setValueAtTime(r,t),i.frequency.exponentialRampToValueAtTime(r*(.9+Math.random()*.25),t+.055),n.type="bandpass",n.frequency.setValueAtTime(r*2.1,t),n.Q.value=2.4,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.32,t+.008),s.gain.exponentialRampToValueAtTime(.001,t+.068),i.connect(n),n.connect(s),s.connect(this.voiceGain),i.start(t),i.stop(t+.072)}playUIPop(e=!1){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sine";const s=e?640:480;i.frequency.setValueAtTime(s,t),i.frequency.exponentialRampToValueAtTime(s*1.48,t+.065),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.08),i.connect(n),n.connect(this.sfxGain),i.start(t),i.stop(t+.085)}playCoin(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=[72,74,76,77,79,81,83,84,86,88,91,96],t=e[Math.min(this.coinScaleStep,e.length-1)];this.coinScaleStep=Math.min(this.coinScaleStep+1,e.length-1),this.coinScaleTimer=.75;const i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(Qt(t),i),n.frequency.setValueAtTime(Qt(t+12),i+.045),s.gain.setValueAtTime(.28,i),s.gain.exponentialRampToValueAtTime(.001,i+.22),n.connect(s),s.connect(this.sfxGain),n.start(i),n.stop(i+.23)}playPrism(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime;[84,88,91,96].forEach((t,i)=>{const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(Qt(t),e+i*.042),s.gain.setValueAtTime(.24,e+i*.042),s.gain.exponentialRampToValueAtTime(.001,e+i*.042+.24),n.connect(s),s.connect(this.sfxGain),n.start(e+i*.042),n.stop(e+i*.042+.25)})}playMedal(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime;[72,76,79,84,88,96].forEach((t,i)=>{const n=e+i*.062,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(Qt(t),n),o.gain.setValueAtTime(.3,n),o.gain.exponentialRampToValueAtTime(.001,n+.34),s.connect(o),o.connect(this.sfxGain),s.start(n),s.stop(n+.35)})}playJump(e=!1){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e?420:280,t),i.frequency.exponentialRampToValueAtTime(e?920:640,t+.14),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),i.connect(n),n.connect(this.sfxGain),i.start(t),i.stop(t+.17)}playBounce(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(190,e),t.frequency.exponentialRampToValueAtTime(780,e+.18),i.gain.setValueAtTime(.35,e),i.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.23)}playStomp(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(520,e),t.frequency.exponentialRampToValueAtTime(120,e+.06),t.frequency.exponentialRampToValueAtTime(680,e+.14),i.gain.setValueAtTime(.4,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.19),this.playNoiseBurst(e,.05,.22,1800)}playGroundPound(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(180,e),t.frequency.exponentialRampToValueAtTime(36,e+.26),i.gain.setValueAtTime(.55,e),i.gain.exponentialRampToValueAtTime(.001,e+.28),t.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.3),this.playNoiseBurst(e,.12,.3,600)}playHit(e,t=1){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const i=this.ctx.currentTime,n=[340,440,620][Math.min(2,e)]*t,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type=e===2?"sawtooth":"triangle",s.frequency.setValueAtTime(n,i),s.frequency.exponentialRampToValueAtTime(n*.45,i+.11),o.gain.setValueAtTime(e===2?.32:.25,i),o.gain.exponentialRampToValueAtTime(.001,i+.13),s.connect(o),o.connect(this.sfxGain),s.start(i),s.stop(i+.14),this.playNoiseBurst(i,.04,.18,2200)}playSpin(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(260,e),t.frequency.linearRampToValueAtTime(660,e+.12),t.frequency.linearRampToValueAtTime(300,e+.24),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.26),t.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.27)}playSpecial(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime;[67,72,76,84].forEach((t,i)=>{const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth";const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=2600,n.frequency.setValueAtTime(Qt(t),e+i*.03),s.gain.setValueAtTime(.18,e+i*.03),s.gain.exponentialRampToValueAtTime(.001,e+i*.03+.22),n.connect(o),o.connect(s),s.connect(this.sfxGain),n.start(e+i*.03),n.stop(e+i*.03+.24)})}playHurt(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(85,e+.22),i.gain.setValueAtTime(.32,e),i.gain.exponentialRampToValueAtTime(.001,e+.25),t.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.26)}playThunder(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime;this.playSubDrop(e,.85,1.1),this.playNoiseBurst(e,.75,.55,750)}playFeverStart(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime;[72,76,79,84,88,91,96].forEach((t,i)=>{const n=e+i*.04,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(Qt(t),n),o.gain.setValueAtTime(.28,n),o.gain.exponentialRampToValueAtTime(.001,n+.34),s.connect(o),o.connect(this.sfxGain),s.start(n),s.stop(n+.35)})}playVictoryFanfare(){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime,t=[[72,0,.14],[76,.12,.14],[79,.24,.14],[84,.36,.45],[79,.56,.16],[84,.72,.75]];for(const[i,n,s]of t){const o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(Qt(i),e+n),r.gain.setValueAtTime(.32,e+n),r.gain.exponentialRampToValueAtTime(.001,e+n+s),o.connect(r),r.connect(this.sfxGain),o.start(e+n),o.stop(e+n+s+.02)}}updateGachaCharge(e,t){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted||!e){this.stopGachaCharge();return}if(!this.chargeOsc){this.chargeOsc=this.ctx.createOscillator(),this.chargeGain=this.ctx.createGain(),this.chargeOsc.type="sawtooth";const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=1800,this.chargeOsc.connect(n),n.connect(this.chargeGain),this.chargeGain.connect(this.sfxGain),this.chargeGain.gain.setValueAtTime(.06,this.ctx.currentTime),this.chargeOsc.start()}const i=this.ctx.currentTime;this.chargeOsc.frequency.setTargetAtTime(160+t*760,i,.04),this.chargeGain.gain.setTargetAtTime(.08+t*.18,i,.04)}stopGachaCharge(){if(this.chargeOsc){try{this.chargeOsc.stop(),this.chargeOsc.disconnect()}catch{}this.chargeOsc=null}if(this.chargeGain){try{this.chargeGain.disconnect()}catch{}this.chargeGain=null}}playGachaLaunch(){if(this.stopGachaCharge(),this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const e=this.ctx.currentTime;this.playSubDrop(e,.6,.36);const t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(380,e+.04),t.frequency.exponentialRampToValueAtTime(1540,e+.55),i.gain.setValueAtTime(.18,e+.04),i.gain.exponentialRampToValueAtTime(.001,e+.58),t.connect(i),i.connect(this.sfxGain),t.start(e+.04),t.stop(e+.6),this.playNoiseBurst(e,.2,.32,1200)}playGachaCrack(e=1){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const t=this.ctx.currentTime;this.playNoiseBurst(t,.08,.45*e,4200);const i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(1600*e,t),i.frequency.exponentialRampToValueAtTime(420,t+.12),n.gain.setValueAtTime(.35,t),n.gain.exponentialRampToValueAtTime(.001,t+.14),i.connect(n),n.connect(this.sfxGain),i.start(t),i.stop(t+.15)}playEonPulse(){this.unlock(),!(!this.ctx||!this.sfxGain||this.muted)&&this.playSubDrop(this.ctx.currentTime,.55,.55)}playEonWorldWhoosh(e){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle";const s=280+e*95;i.frequency.setValueAtTime(s,t),i.frequency.exponentialRampToValueAtTime(s*2.1,t+.28),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.32),i.connect(n),n.connect(this.sfxGain),i.start(t),i.stop(t+.34),this.playNoiseBurst(t,.18,.24,1400+e*350)}playEonBassPom(e){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const t=this.ctx.currentTime;this.playSubDrop(t,.92,.65),this.playNoiseBurst(t,.22,.52,1800+e*900),e===2&&(this.playChord(t+.06,[60,64,67,71,74,79,84,88,91,96],"triangle",.22,2.8),this.playChord(t+.06,[48,60,72,84],"sawtooth",.09,2.2))}playGachaReveal(e){if(this.unlock(),!this.ctx||!this.sfxGain||this.muted)return;const t=this.ctx.currentTime;e==="common"?this.playChord(t,[72,76,79],"triangle",.3,.35):e==="rare"?this.playChord(t,[74,78,81,86],"triangle",.32,.55):e==="epic"?(this.playChord(t,[72,76,79,83,88],"sawtooth",.16,.8),this.playSubDrop(t,.45,.5)):e==="mythic"?(this.playSubDrop(t,.78,.92),this.playChord(t+.02,[60,67,72,76,79,84,88],"triangle",.25,1.85)):e==="videogame"?(this.playSubDrop(t,.76,.75),[72,76,79,84,79,84,88,96].forEach((i,n)=>{const s=t+n*.055,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="square",o.frequency.setValueAtTime(Qt(i),s),r.gain.setValueAtTime(.18,s),r.gain.exponentialRampToValueAtTime(.001,s+.28),o.connect(r),r.connect(this.sfxGain),o.start(s),o.stop(s+.3)})):this.playEonBassPom(2)}playSubDrop(e,t,i){if(!this.ctx||!this.sfxGain)return;const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(140,e),n.frequency.exponentialRampToValueAtTime(26,e+i),s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(.001,e+i+.05),n.connect(s),s.connect(this.sfxGain),n.start(e),n.stop(e+i+.08)}playChord(e,t,i,n,s){if(!(!this.ctx||!this.sfxGain))for(const o of t){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type=i,r.frequency.setValueAtTime(Qt(o),e),l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(n,e+.03),l.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(l),l.connect(this.sfxGain),r.start(e),r.stop(e+s+.04)}}playNoiseBurst(e,t,i,n){if(!this.ctx||!this.sfxGain)return;const s=Math.max(1,Math.floor(this.ctx.sampleRate*t)),o=this.ctx.createBuffer(1,s,this.ctx.sampleRate),r=o.getChannelData(0);for(let d=0;d<s;d++)r[d]=(Math.random()*2-1)*(1-d/s);const l=this.ctx.createBufferSource();l.buffer=o;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=n;const h=this.ctx.createGain();h.gain.setValueAtTime(i,e),h.gain.exponentialRampToValueAtTime(.001,e+t),l.connect(c),c.connect(h),h.connect(this.sfxGain),l.start(e)}}const Km=[{name:"Popi Estelar",p:3908863,s:16767291,a:16733316,body:"standard",head:"star_crest",back:"cape"},{name:"Boto Juguetón",p:7395071,s:16777215,a:65450,body:"robot",head:"antenna",back:"none",face:"visor"},{name:"Kori Ninja",p:16743209,s:16774624,a:16722773,body:"standard",head:"fox_ears",back:"tail",acc:"scarf"},{name:"Roki Gólem",p:9345973,s:5431416,a:16764736,body:"chunky",head:"none",back:"shell"},{name:"Gominola Lima",p:5436026,s:13172687,a:16770125,body:"round",head:"star_crest",back:"none"},{name:"Michi Nube",p:16777215,s:16766187,a:5425407,body:"standard",head:"cat_ears",back:"tail"},{name:"Conejín Salto",p:16757721,s:16775419,a:16735389,body:"standard",head:"bunny_ears",back:"none"},{name:"Osito Miel",p:14256699,s:16770472,a:16758820,body:"chunky",head:"bear_ears",back:"none"},{name:"Chef Pastel",p:16777215,s:16744614,a:16767291,body:"standard",head:"chef_hat",back:"cape",acc:"scarf"},{name:"Skater Turbo",p:2413798,s:16771899,a:16726904,body:"standard",head:"cap",back:"none"},{name:"Obrero Chispa",p:16754202,s:3894783,a:16769090,body:"chunky",head:"hard_hat",back:"none"},{name:"Explorador Sol",p:4570978,s:16769182,a:14248743,body:"standard",head:"cap",back:"cape"},{name:"Cactus Feliz",p:3590489,s:9368989,a:16733326,body:"round",head:"star_crest",back:"none"},{name:"Zorro Ártico",p:14415103,s:16777215,a:3908863,body:"standard",head:"fox_ears",back:"tail"},{name:"Gato Siesta",p:16755021,s:16773329,a:4572415,body:"round",head:"cat_ears",back:"tail"},{name:"Robot Tostada",p:14271132,s:9198130,a:4125439,body:"robot",head:"antenna",back:"none",face:"visor"},{name:"Caramelo Fresa",p:16735892,s:16770800,a:5436060,body:"round",head:"bunny_ears",back:"cape"},{name:"Ranita Brinca",p:4512087,s:14942110,a:16739210,body:"round",head:"goggles",back:"none"},{name:"Perrito Moka",p:12088898,s:16244675,a:16728683,body:"standard",head:"bear_ears",back:"tail",acc:"scarf"},{name:"Pollito Pío",p:16770125,s:16775628,a:16743204,body:"round",head:"star_crest",back:"none"},{name:"Bolita Menta",p:5173961,s:14745591,a:3902719,body:"round",head:"none",back:"none"},{name:"Panadero Rico",p:16109472,s:16777215,a:14703162,body:"chunky",head:"chef_hat",back:"none"},{name:"Chico Gorra",p:3898367,s:16777215,a:16728668,body:"standard",head:"cap",back:"none"},{name:"Mini Bot Rosa",p:16745928,s:16777215,a:16770125,body:"robot",head:"antenna",back:"none",face:"visor"},{name:"Tortu Veloz",p:4114813,s:16769149,a:16739131,body:"chunky",head:"goggles",back:"shell"},{name:"Panda Bambú",p:16777215,s:2237750,a:4972644,body:"chunky",head:"bear_ears",back:"none"},{name:"Búho Sabio",p:9201336,s:15918847,a:16762939,body:"round",head:"goggles",back:"cape"},{name:"Abeja Zumba",p:16767268,s:2433590,a:9237247,body:"round",head:"antenna",back:"fairy_wings"},{name:"Hongo Saltarín",p:16729190,s:16774624,a:16767291,body:"round",head:"cap",back:"none"},{name:"Nube Algodón",p:15136511,s:16777215,a:7390463,body:"floating",head:"star_crest",back:"none"},{name:"Tenista Pop",p:5431403,s:16777215,a:16770125,body:"standard",head:"cap",back:"none"},{name:"Futbolín 10",p:2854143,s:16777215,a:16728668,body:"standard",head:"star_crest",back:"none"},{name:"Basquet Salto",p:16743204,s:2500925,a:16767291,body:"standard",head:"cap",back:"none"},{name:"Surfer Ola",p:2480616,s:16770155,a:16733316,body:"standard",head:"goggles",back:"none"},{name:"Hámster Rueda",p:15906930,s:16774368,a:16739210,body:"round",head:"bear_ears",back:"none"},{name:"Gato Café",p:9198130,s:16113602,a:4125439,body:"standard",head:"cat_ears",back:"tail"},{name:"Slime Berry",p:10181887,s:15061503,a:16744121,body:"round",head:"star_crest",back:"none"},{name:"Bot Carpintero",p:14256699,s:16769149,a:4572415,body:"robot",head:"hard_hat",back:"none",face:"visor"},{name:"Heladero Frío",p:16757734,s:16777215,a:5436159,body:"round",head:"chef_hat",back:"none"},{name:"Ciclista Rayo",p:16769075,s:2698045,a:16726876,body:"standard",head:"goggles",back:"cape"},{name:"Koala Dormilón",p:10201021,s:15660026,a:5431416,body:"chunky",head:"bear_ears",back:"none"},{name:"Pato Goma",p:16770099,s:16774568,a:16743194,body:"round",head:"star_crest",back:"none"},{name:"Jardinero Flor",p:4972644,s:16766187,a:16733316,body:"standard",head:"cap",back:"none"},{name:"Pizzero Rápido",p:16730441,s:16777215,a:4972644,body:"standard",head:"chef_hat",back:"cape"},{name:"Bombero Espuma",p:15083837,s:16767291,a:7401727,body:"chunky",head:"hard_hat",back:"jetpack"},{name:"Pintor Arco",p:7039999,s:16777215,a:16737976,body:"standard",head:"cap",back:"cape",acc:"scarf"}],Jm=[{name:"Lumi Hada",p:16747744,s:16773810,a:7271167,body:"floating",head:"star_crest",back:"fairy_wings"},{name:"Mako Pirata",p:2529766,s:15136767,a:16726876,body:"standard",head:"pirate_hat",back:"cape"},{name:"Pipo Cohete",p:2899558,s:16777215,a:16739883,body:"round",head:"goggles",back:"jetpack"},{name:"Mago Chispa",p:4931071,s:16770125,a:5436159,body:"standard",head:"wizard_hat",back:"cape"},{name:"Caballero Acero",p:12109787,s:3898367,a:16765499,body:"chunky",head:"knight_helm",back:"cape",met:!0},{name:"Buzo Coral",p:16754212,s:2413798,a:16777215,body:"standard",head:"diver_helm",back:"jetpack",face:"visor"},{name:"Samurái Carmesí",p:14231115,s:2498872,a:16765499,body:"standard",head:"samurai_helm",back:"cape"},{name:"Astronauta Luna",p:16777215,s:3902719,a:16744484,body:"standard",head:"astro_helm",back:"jetpack",face:"visor"},{name:"Rexi Dino",p:3591260,s:16770155,a:16739108,body:"chunky",head:"dino_crest",back:"tail"},{name:"Corsario Oro",p:3287117,s:16765499,a:16728683,body:"standard",head:"pirate_hat",back:"long_cape"},{name:"Brujita Morada",p:8207615,s:16741827,a:5439435,body:"standard",head:"wizard_hat",back:"cape"},{name:"Paladín Menta",p:4125368,s:16777215,a:16767291,body:"standard",head:"knight_helm",back:"cape"},{name:"Ninja Sombra",p:2434107,s:5393272,a:4125439,body:"standard",head:"fox_ears",back:"cape",acc:"scarf"},{name:"Buzo Abisal",p:1985914,s:5436159,a:16770125,body:"chunky",head:"diver_helm",back:"jetpack",face:"visor"},{name:"Ronin Bambú",p:2984542,s:15919300,a:16731501,body:"standard",head:"samurai_helm",back:"none"},{name:"Cosmo Chica",p:16737976,s:16777215,a:5108479,body:"standard",head:"astro_helm",back:"jetpack",face:"visor"},{name:"Tricera Pop",p:16745779,s:16771230,a:3725823,body:"chunky",head:"dino_crest",back:"tail"},{name:"Piloto Turbo",p:16726861,s:16777215,a:16765499,body:"standard",head:"goggles",back:"jetpack",acc:"scarf"},{name:"Mago Hielo",p:5428991,s:15137791,a:10187007,body:"floating",head:"wizard_hat",back:"cape"},{name:"Mecha Guardián",p:4881151,s:14412031,a:16732805,body:"robot",head:"knight_helm",back:"jetpack",face:"visor"},{name:"Detective Lupa",p:12094546,s:5848356,a:16769090,body:"standard",head:"detective_hat",back:"cape"},{name:"Hada Bosque",p:6482814,s:16774064,a:16744121,body:"floating",head:"bunny_ears",back:"fairy_wings"},{name:"Pingüi Esquiador",p:3696329,s:16777215,a:4584959,body:"round",head:"goggles",back:"cape",acc:"scarf"},{name:"Caballero Rubí",p:15083858,s:16766174,a:16767291,body:"standard",head:"knight_helm",back:"long_cape",met:!0},{name:"Capitán Nube",p:5421311,s:16777215,a:16765499,body:"standard",head:"pirate_hat",back:"cape"},{name:"Sabio Cristal",p:5108479,s:14285567,a:12143615,body:"floating",head:"wizard_hat",back:"orbit_orbs"},{name:"Samurái Nieve",p:15136767,s:3902719,a:16732043,body:"standard",head:"samurai_helm",back:"cape"},{name:"Astro Dorado",p:16766011,s:16777215,a:4125439,body:"standard",head:"astro_helm",back:"jetpack",face:"visor",met:!0},{name:"Dino Volcán",p:16730409,s:16769090,a:2825513,body:"chunky",head:"dino_crest",back:"tail"},{name:"Detective Nocturno",p:2896985,s:14279925,a:4125439,body:"standard",head:"detective_hat",back:"long_cape"},{name:"Ninja Sakura",p:16744632,s:16773367,a:16766011,body:"standard",head:"cat_ears",back:"cape",acc:"scarf"},{name:"Buzo Tesoro",p:16762916,s:2480616,a:16728683,body:"chunky",head:"diver_helm",back:"jetpack",face:"visor",met:!0},{name:"Caballero Esmeralda",p:1894522,s:14745584,a:16767291,body:"chunky",head:"knight_helm",back:"cape",met:!0},{name:"Gato Pirata",p:16757575,s:16773846,a:16726876,body:"standard",head:"pirate_hat",back:"tail"},{name:"Maga Estrella",p:16735462,s:16771189,a:5439472,body:"floating",head:"wizard_hat",back:"fairy_wings"},{name:"Bot Explorador",p:4570978,s:16769149,a:4125439,body:"robot",head:"goggles",back:"jetpack",face:"visor"},{name:"Pingüi Cohete Pro",p:16728683,s:16777215,a:4125439,body:"round",head:"astro_helm",back:"jetpack"},{name:"Vikingo Helado",p:5413350,s:14415103,a:16765499,body:"chunky",head:"horns",back:"cape"}],Qm=[{name:"Voltix Neón",p:8076799,s:4125439,a:16770619,body:"standard",head:"cat_ears",back:"bolt_tail",face:"visor",em:!0},{name:"Cora Rosa Real",p:16732067,s:16770546,a:16765499,body:"standard",head:"valkyrie_helm",back:"angel_wings",em:!0},{name:"Zarpas Dragón",p:16726843,s:16762939,a:16744484,body:"standard",head:"horns",back:"dragon_wings",em:!0},{name:"Tik-Tok Relojero",p:6044415,s:16766023,a:6484735,body:"floating",head:"top_hat",back:"clock_ring",em:!0},{name:"Ángel Pop",p:16777215,s:16757734,a:16770125,body:"floating",head:"halo",back:"angel_wings",em:!0},{name:"Espectro Neón",p:2496586,s:16728793,a:4125439,body:"floating",head:"horns",back:"orbit_orbs",face:"visor",em:!0},{name:"Mecha Cyber-X",p:1910343,s:4125439,a:16726925,body:"robot",head:"valkyrie_helm",back:"jetpack",face:"visor",met:!0,em:!0},{name:"Dragón Escarcha",p:4572415,s:15137791,a:10181887,body:"standard",head:"horns",back:"dragon_wings",em:!0},{name:"Valquiria Cian",p:2279654,s:16777215,a:16767291,body:"heroic",head:"valkyrie_helm",back:"angel_wings",em:!0},{name:"Gata Vaporwave",p:16735462,s:4584959,a:16770125,body:"standard",head:"cat_ears",back:"orbit_orbs",em:!0},{name:"Caballero Eclipse",p:2825546,s:10898943,a:16762916,body:"heroic",head:"knight_helm",back:"long_cape",met:!0,em:!0},{name:"Fénix Brasa",p:16734490,s:16769090,a:16722773,body:"floating",head:"phoenix_crest",back:"angel_wings",em:!0},{name:"DJ Prisma",p:3875960,s:5439435,a:16732120,body:"robot",head:"goggles",back:"orbit_orbs",face:"visor",em:!0},{name:"Mago Astral",p:2759534,s:16767291,a:5436159,body:"floating",head:"wizard_hat",back:"clock_ring",em:!0},{name:"Zorro Plasma",p:10042367,s:5108479,a:16732067,body:"standard",head:"kitsune_ears",back:"tail",em:!0},{name:"Guerrero Galaxia",p:3285626,s:16738009,a:16770125,body:"heroic",head:"astro_helm",back:"long_cape",face:"visor",em:!0},{name:"Serafín Coral",p:16739210,s:16773365,a:16769090,body:"floating",head:"halo",back:"angel_wings",em:!0},{name:"Conde Reloj",p:2366520,s:16762939,a:16726891,body:"standard",head:"top_hat",back:"clock_ring",em:!0},{name:"Sable Cibernético",p:1451079,s:5439472,a:16767291,body:"heroic",head:"samurai_helm",back:"cape",face:"visor",met:!0,em:!0},{name:"Dragón Amatista",p:9190399,s:15125759,a:5439472,body:"heroic",head:"horns",back:"dragon_wings",em:!0},{name:"Hada Eclipse",p:4924536,s:16737996,a:16771189,body:"floating",head:"halo",back:"fairy_wings",em:!0},{name:"Titán Cobalto",p:1727743,s:9237247,a:16766011,body:"chunky",head:"knight_helm",back:"long_cape",met:!0,em:!0},{name:"Cazador Rayo",p:2500925,s:16771123,a:4125439,body:"heroic",head:"goggles",back:"bolt_tail",em:!0},{name:"Dama Cristal",p:7401727,s:16777215,a:16740587,body:"floating",head:"crown",back:"orbit_orbs",em:!0},{name:"Guardián Rubí",p:13374525,s:16744606,a:16766011,body:"heroic",head:"valkyrie_helm",back:"long_cape",met:!0,em:!0},{name:"Mecha Esmeralda",p:1018443,s:5439385,a:16766784,body:"robot",head:"astro_helm",back:"jetpack",face:"visor",met:!0,em:!0},{name:"Kitsune Luna",p:4865023,s:15130879,a:16770125,body:"floating",head:"kitsune_ears",back:"orbit_orbs",em:!0},{name:"Alquimista Oro",p:4007001,s:16765499,a:5439435,body:"standard",head:"top_hat",back:"cape",em:!0},{name:"Banshee Neón",p:1840182,s:5439472,a:16728793,body:"floating",head:"crown",back:"long_cape",em:!0},{name:"Centinela Sol",p:16744474,s:16773273,a:4125439,body:"heroic",head:"sun_mane",back:"cape",met:!0,em:!0},{name:"Ninja Galáctico",p:1841728,s:16732120,a:5439472,body:"standard",head:"fox_ears",back:"orbit_orbs",acc:"scarf",em:!0},{name:"Juez del Prisma",p:5387929,s:16770125,a:4125439,body:"heroic",head:"halo",back:"clock_ring",met:!0,em:!0}],e0=[{name:"Solaris Rey León",p:16754202,s:16773258,a:16729370,body:"heroic",head:"sun_mane",back:"long_cape",met:!0,em:!0},{name:"Valky Dorada",p:16766011,s:16777215,a:4125439,body:"heroic",head:"valkyrie_helm",back:"angel_wings",met:!0,em:!0},{name:"Midas Monarca",p:16763938,s:14033995,a:16774824,body:"heroic",head:"crown",back:"long_cape",met:!0,em:!0},{name:"Emperatriz Cristal",p:7271167,s:16777215,a:16738016,body:"floating",head:"crown",back:"orbit_orbs",met:!0,em:!0},{name:"Fénix Mecánico",p:16739866,s:16767291,a:4125439,body:"robot",head:"phoenix_crest",back:"angel_wings",face:"visor",met:!0,em:!0},{name:"Titán Volcánico",p:2825513,s:16731418,a:16769090,body:"chunky",head:"horns",back:"orbit_orbs",em:!0},{name:"Kitsune Sagrado",p:16777215,s:16726876,a:16766011,body:"floating",head:"kitsune_ears",back:"orbit_orbs",em:!0},{name:"Dragón Dorado",p:16762916,s:16774584,a:16726861,body:"heroic",head:"horns",back:"dragon_wings",met:!0,em:!0},{name:"Sombra Soberana",p:1971256,s:12733951,a:4125439,body:"floating",head:"crown",back:"long_cape",face:"visor",em:!0},{name:"Arcángel Nova",p:16775142,s:16766011,a:5436159,body:"floating",head:"halo",back:"angel_wings",met:!0,em:!0},{name:"Shogun Estelar",p:2300749,s:16766011,a:16728709,body:"heroic",head:"samurai_helm",back:"long_cape",met:!0,em:!0},{name:"Reina Aurora",p:4584136,s:10186239,a:16770125,body:"floating",head:"crown",back:"fairy_wings",em:!0},{name:"Señor del Tiempo",p:2366802,s:16766784,a:4125439,body:"heroic",head:"top_hat",back:"clock_ring",met:!0,em:!0},{name:"Glitchy Prisma",p:6433791,s:5439435,a:16732889,body:"floating",head:"halo",back:"orbit_orbs",face:"visor",holo:!0,em:!0},{name:"Emperador Llama",p:16726810,s:16767291,a:16777215,body:"heroic",head:"crown",back:"dragon_wings",met:!0,em:!0},{name:"Diosa Zafiro",p:2395391,s:12121343,a:16766784,body:"floating",head:"valkyrie_helm",back:"angel_wings",met:!0,em:!0},{name:"Coloso Obsidiana",p:1445924,s:16766784,a:12143615,body:"chunky",head:"crown",back:"orbit_orbs",met:!0,em:!0},{name:"Oráculo Estelar",p:3284090,s:5439472,a:16766784,body:"floating",head:"halo",back:"clock_ring",holo:!0,em:!0}],t0=[{name:"Fontanero Rojo",p:15082537,s:2250205,a:16766784,body:"standard",head:"mario_cap",back:"none",face:"mustache",holo:!0},{name:"Gorila de la Corbata",p:8012317,s:15119749,a:15081002,body:"chunky",head:"dk_tuft",back:"none",acc:"tie",holo:!0},{name:"Héroe de la Túnica",p:2270950,s:3066199,a:16766011,body:"heroic",head:"link_cap",back:"cape",holo:!0},{name:"Cazarrecompensas Galáctica",p:16739098,s:14229814,a:3735418,body:"heroic",head:"samus_helm",back:"none",face:"samus",acc:"arm_cannon",met:!0,holo:!0},{name:"Bola Rosa Glotona",p:16752327,s:16758998,a:14228540,body:"round",head:"kirby_star",back:"none",acc:"blush",holo:!0},{name:"Constructor de Bloques",p:2275529,s:3687321,a:13933682,body:"voxel",head:"voxel_head",back:"none",face:"voxel",holo:!0},{name:"Ladrón Fantasma",p:1776164,s:2828600,a:15081010,body:"heroic",head:"joker_mask",back:"long_cape",face:"joker",holo:!0},{name:"Ratón Eléctrico",p:16769062,s:16773240,a:15083817,body:"round",head:"pika_ears",back:"bolt_tail",acc:"blush",holo:!0},{name:"Caballerito del Vacío",p:3095388,s:16251132,a:7373478,body:"standard",head:"hollow_horns",back:"hollow_nail",face:"hollow",holo:!0},{name:"Erizo Veloz",p:1862655,s:16239520,a:15082548,body:"standard",head:"sonic_quills",back:"none",holo:!0},{name:"Bombardero Azul",p:1866495,s:5428991,a:16770125,body:"standard",head:"mega_helm",back:"none",acc:"mega_buster",met:!0,holo:!0},{name:"Esqueleto Bromista",p:3048191,s:16777215,a:4125439,body:"chunky",head:"sans_hood",back:"none",face:"sans",holo:!0},{name:"Taza Vintage",p:16777215,s:1973542,a:15082030,body:"standard",head:"cup_straw",back:"none",face:"cup",holo:!0},{name:"Zorro de las Zapatillas",p:16739866,s:2713305,a:16766011,body:"standard",head:"crash_ears",back:"none",face:"crash",holo:!0},{name:"Espartano Verde",p:4549432,s:2504738,a:16762916,body:"heroic",head:"spartan_helm",back:"none",face:"spartan",met:!0,holo:!0}];function i0(){const a=[],e=(t,i)=>{for(const n of t){const s=a.length+1;a.push({id:`skin_${String(s).padStart(3,"0")}`,index:s,name:n.name,rarity:i,primaryColor:n.p,secondaryColor:n.s,accentColor:n.a,bodyShape:n.body,headgear:n.head,backGear:n.back,faceStyle:n.face,specialAccessory:n.acc,metallic:n.met,emissiveAccent:n.em,holofoil:n.holo})}};return e(Km,"common"),e(Jm,"rare"),e(Qm,"epic"),e(e0,"mythic"),e(t0,"videogame"),a.push({id:"skin_150",index:150,name:"EÓN-X",rarity:"supreme",primaryColor:16250623,secondaryColor:1774891,accentColor:16766784,bodyShape:"heroic",headgear:"eonx_god",backGear:"eonx_six_wings",faceStyle:"eonx",metallic:!0,emissiveAccent:!0,holofoil:!0}),a}const xi=i0();function Ni(a){return xi.find(e=>e.id===a)??xi[0]}const n0=[{name:"Espada de Juguete",rarity:"common",blade:5093631,hilt:16767291,trail:7919871,style:"classic"},{name:"Palo de Madera",rarity:"common",blade:10906168,hilt:7225887,trail:16769192,style:"bat"},{name:"Bate de Espuma",rarity:"common",blade:16733316,hilt:16777215,trail:16747186,style:"bat"},{name:"Espada de Hierro",rarity:"common",blade:12766425,hilt:6046254,trail:15135487,style:"classic"},{name:"Espada Pirata",rarity:"common",blade:14279404,hilt:16762916,trail:16771189,style:"katana"},{name:"Katana Retro",rarity:"common",blade:3727472,hilt:2500925,trail:7929770,style:"katana"},{name:"Zanahoria Gigante",rarity:"common",blade:16743194,hilt:3591260,trail:16757596,style:"carrot"},{name:"Pez Espada",rarity:"common",blade:3908863,hilt:1788810,trail:9237247,style:"fish"},{name:"Piruleta Pop",rarity:"common",blade:16737976,hilt:16777215,trail:16757727,style:"candy"},{name:"Lápiz Gigante",rarity:"common",blade:16767291,hilt:16745894,trail:16773258,style:"pencil"},{name:"Espada de Papel Origami",rarity:"common",blade:16251903,hilt:5089023,trail:12117247,style:"origami"},{name:"Espada de Bambú",rarity:"common",blade:6478167,hilt:14267228,trail:11075468,style:"katana"},{name:"Mandoble de Queso",rarity:"common",blade:16767291,hilt:16750874,trail:16773258,style:"greatsword"},{name:"Hoja Coral",rarity:"common",blade:16739179,hilt:2480616,trail:16752266,style:"classic"},{name:"Bate de Béisbol",rarity:"common",blade:14264428,hilt:2698045,trail:16773836,style:"bat"},{name:"Espátula de Chef",rarity:"common",blade:14279920,hilt:16728668,trail:16777215,style:"greatsword"},{name:"Rama Encantada",rarity:"common",blade:9198130,hilt:5431403,trail:9368989,style:"bat"},{name:"Llave Inglesa",rarity:"common",blade:10201021,hilt:16754202,trail:14412031,style:"keyblade"},{name:"Espada de Cristal",rarity:"rare",blade:7401727,hilt:16777215,trail:10221311,style:"classic",glow:!0},{name:"Katana Neón",rarity:"rare",blade:16728793,hilt:1907254,trail:16738016,style:"katana",glow:!0},{name:"Espada Sierra",rarity:"rare",blade:16744484,hilt:3684941,trail:16755277,style:"saw"},{name:"Hoja Sakura",rarity:"rare",blade:16751052,hilt:9190238,trail:16764134,style:"katana"},{name:"Espada de Fuego",rarity:"rare",blade:16729370,hilt:16762916,trail:16744484,style:"classic",glow:!0},{name:"Hoja Glacial",rarity:"rare",blade:5432831,hilt:2839992,trail:11794175,style:"classic",glow:!0},{name:"Hoja Voltaica",rarity:"rare",blade:16771123,hilt:3875960,trail:16774528,style:"saw",glow:!0},{name:"Tridente Dorado",rarity:"rare",blade:16765499,hilt:1743308,trail:5436159,style:"trident",glow:!0},{name:"Hoja Rubí",rarity:"rare",blade:16719698,hilt:16766011,trail:16735362,style:"classic",glow:!0},{name:"Hoja Zafiro",rarity:"rare",blade:2386943,hilt:14281983,trail:7055103,style:"classic",glow:!0},{name:"Hoja Esmeralda",rarity:"rare",blade:1894522,hilt:16767291,trail:7929784,style:"classic",glow:!0},{name:"Sable Real",rarity:"rare",blade:16773273,hilt:10036301,trail:16770125,style:"katana"},{name:"Hacha Vikinga",rarity:"rare",blade:12109787,hilt:9198130,trail:9237247,style:"axe"},{name:"Espada de Caramelo Pro",rarity:"rare",blade:16732067,hilt:5439435,trail:16751052,style:"candy",glow:!0},{name:"Guadaña de Cristal",rarity:"rare",blade:6484735,hilt:3287117,trail:10221311,style:"scythe",glow:!0},{name:"Sable Plasma Azul",rarity:"rare",blade:2398719,hilt:2237750,trail:7395071,style:"double_laser",glow:!0}],s0={"Fontanero Rojo":{name:"Martillo Súper",style:"hammer"},"Gorila de la Corbata":{name:"Bongo Maza",style:"hammer"},"Héroe de la Túnica":{name:"Hoja Maestra",style:"classic"},"Cazarrecompensas Galáctica":{name:"Sable Plasma Varia",style:"double_laser"},"Bola Rosa Glotona":{name:"Espada Estrella Warp",style:"classic"},"Constructor de Bloques":{name:"Espada Diamante Pixel",style:"pixel"},"Ladrón Fantasma":{name:"Daga Rebelde",style:"katana"},"Ratón Eléctrico":{name:"Cola Rayo",style:"saw"},"Caballerito del Vacío":{name:"Aguijón Puro",style:"nail"},"Erizo Veloz":{name:"Sable Sónico Calibur",style:"katana"},"Bombardero Azul":{name:"Sable Buster Cero",style:"buster_blade"},"Esqueleto Bromista":{name:"Hueso Blaster Azul",style:"bat"},"Taza Vintage":{name:"Sable Tinta Vintage",style:"classic"},"Zorro de las Zapatillas":{name:"Tótem Máscara Hoja",style:"axe"},"Espartano Verde":{name:"Espada de Energía",style:"double_laser"}},tl=["katana","greatsword","axe","double_laser","scythe","saw","trident","classic"];function a0(){const a=[];for(const t of n0){const i=a.length+1;a.push({id:`sword_${String(i).padStart(3,"0")}`,index:i,name:t.name,rarity:t.rarity,bladeColor:t.blade,hiltColor:t.hilt,trailColor:t.trail,style:t.style,powerBonus:t.rarity==="rare"?2:1,pitchMult:.92+i%7*.07,lengthScale:t.rarity==="rare"?1.12:1,glowing:t.glow})}return xi.filter(t=>t.rarity==="epic"||t.rarity==="mythic"||t.rarity==="videogame"||t.rarity==="supreme").forEach((t,i)=>{const n=a.length+1,s=s0[t.name];let o=`Filo de ${t.name}`,r=tl[i%tl.length],l=3,c=1.18;t.rarity==="mythic"?(o=`Hoja Mítica: ${t.name}`,r=i%3===0?"greatsword":i%3===1?"scythe":"trident",l=4,c=1.28):t.rarity==="videogame"?(o=s?.name??`Arma de ${t.name}`,r=s?.style??"pixel",l=5,c=1.26):t.rarity==="supreme"&&(o="Hoja de Eón",r="eon_blade",l=6,c=1.44),a.push({id:`sword_${String(n).padStart(3,"0")}`,index:n,name:o,rarity:t.rarity,signatureSkinId:t.id,bladeColor:t.rarity==="supreme"?16777215:t.primaryColor,hiltColor:t.accentColor,trailColor:t.rarity==="supreme"?16732120:t.secondaryColor,style:r,powerBonus:l,pitchMult:.96+i%8*.065,lengthScale:c,glowing:!0})}),a}const Yt=a0();function is(a){return Yt.find(e=>e.id===a)??Yt[0]}const o0=[{name:"Polvo Estrellado",rarity:"common",a:16775126,b:16770125,shape:"sphere"},{name:"Corazones Pop",rarity:"common",a:16731528,b:16757713,shape:"heart"},{name:"Burbujas Iridescentes",rarity:"common",a:8450815,b:16759024,shape:"bubble"},{name:"Confeti de Fiesta",rarity:"common",a:16732043,b:5439359,shape:"confetti"},{name:"Notas Musicales",rarity:"common",a:12143615,b:16770125,shape:"note"},{name:"Nubes Esponjosas",rarity:"common",a:16777215,b:14283519,shape:"cloud"},{name:"Flores de Pradera",rarity:"common",a:16744632,b:5431403,shape:"petal"},{name:"Chispas Doradas",rarity:"common",a:16767291,b:16774584,shape:"star"},{name:"Huellas de Gato",rarity:"common",a:16757721,b:16777215,shape:"heart"},{name:"Arena del Oasis",rarity:"common",a:16174968,b:16755236,shape:"sphere"},{name:"Salpicaduras de Agua",rarity:"rare",a:2480616,b:12778495,shape:"splash",ring:!0},{name:"Hojas de Bosque",rarity:"rare",a:4972644,b:11075468,shape:"petal"},{name:"Hielo y Copos",rarity:"rare",a:8255999,b:16777215,shape:"flake"},{name:"Humo Estilizado",rarity:"rare",a:9345973,b:14412031,shape:"smoke"},{name:"Pintura Arcoíris",rarity:"rare",a:16732120,b:4125439,shape:"rainbow",ring:!0},{name:"Estrellas Fugaces",rarity:"rare",a:16770125,b:4125439,shape:"star",ring:!0}],r0={"Fontanero Rojo":{name:"Monedas y Chispas",shape:"coin"},"Gorila de la Corbata":{name:"Plátanos y Hojas",shape:"petal"},"Héroe de la Túnica":{name:"Runas Verdes",shape:"gem"},"Cazarrecompensas Galáctica":{name:"Anillos Plasma",shape:"ring"},"Bola Rosa Glotona":{name:"Estrellitas Rosas",shape:"star"},"Constructor de Bloques":{name:"Bloques Pixel",shape:"cube"},"Ladrón Fantasma":{name:"Cartas Rebeldes",shape:"confetti"},"Ratón Eléctrico":{name:"Rayos Amarillos",shape:"bolt"},"Caballerito del Vacío":{name:"Tinta del Vacío",shape:"ink"},"Erizo Veloz":{name:"Aros Dorados",shape:"ring"},"Bombardero Azul":{name:"Bits Azules",shape:"glitch"},"Esqueleto Bromista":{name:"Huesos Azules",shape:"flake"},"Taza Vintage":{name:"Tinta Cartoon",shape:"ink"},"Zorro de las Zapatillas":{name:"Frutas Wumpa",shape:"sphere"},"Espartano Verde":{name:"Escudo Hexagonal",shape:"gem"}},il=["flame","ring","star","lava","gem","feather","butterfly","gear","rainbow"];function l0(){const a=[];for(const t of o0){const i=a.length+1;a.push({id:`foot_${String(i).padStart(3,"0")}`,index:i,name:t.name,rarity:t.rarity,colorA:t.a,colorB:t.b,shape:t.shape,emitRing:t.ring})}return xi.filter(t=>t.rarity==="mythic"||t.rarity==="videogame"||t.rarity==="supreme").forEach((t,i)=>{const n=a.length+1,s=r0[t.name];let o=`Estela de ${t.name}`,r=il[i%il.length];t.rarity==="videogame"?(o=s?.name??`Paso de ${t.name}`,r=s?.shape??"glitch"):t.rarity==="supreme"&&(o="Cosmos de Eón",r="eon_cosmic"),a.push({id:`foot_${String(n).padStart(3,"0")}`,index:n,name:o,rarity:t.rarity,signatureSkinId:t.id,colorA:t.rarity==="supreme"?16732120:t.primaryColor,colorB:t.rarity==="supreme"?5439472:t.accentColor,shape:r,emitRing:t.rarity==="supreme"||i%2===0})}),a}const Li=l0();function qs(a){return Li.find(e=>e.id===a)??Li[0]}function zo(a){const e=new be,t=G({color:a.bladeColor,roughness:a.glowing?.1:.22,metalness:a.glowing?.45:.35,emissive:a.glowing?a.bladeColor:0,emissiveIntensity:a.style==="eon_blade"?.65:a.glowing?.35:0}),i=G({color:a.hiltColor,roughness:.2,metalness:.45}),n=new M(new ie(.05,.055,.32,8),i);n.position.y=.05,e.add(n);const s=new M(new xe(.38,.09,.12),i);s.position.y=.22,e.add(s);const o=.92*a.lengthScale;switch(a.style){case"bat":{const r=new M(new ie(.12,.06,o,10),t);r.position.y=.24+o*.5,e.add(r);break}case"katana":{const r=new M(new xe(.07,o*1.12,.03),t);r.position.y=.24+o*.56,r.rotation.z=-.05,e.add(r);break}case"greatsword":{const r=new M(new xe(.24,o*1.05,.07),t);r.position.y=.26+o*.52,e.add(r);const l=new M(new Ne(.16,.32,4),t);l.rotation.y=Math.PI/4,l.position.y=.26+o*1.05+.14,e.add(l);break}case"pixel":{for(let r=0;r<6;r++){const l=new M(new xe(.14,.15,.08),t);l.position.set(r*.025,.3+r*.15,0),e.add(l)}break}case"keyblade":{const r=new M(new ie(.055,.055,o,10),t);r.position.y=.24+o*.5,e.add(r);const l=new M(new xe(.28,.22,.06),t);l.position.set(.14,.24+o-.12,0),e.add(l);const c=new M(new Ie(.18,.04,6,14),i);c.position.y=.1,e.add(c);break}case"nail":{const r=new M(new Ne(.11,o*1.05,6),t);r.position.y=.24+o*.52,e.add(r);break}case"trident":{const r=new M(new ie(.045,.045,o,8),i);r.position.y=.24+o*.5,e.add(r);for(const l of[-1,0,1]){const c=new M(new Ne(.055,.42,6),t);c.position.set(l*.16,.24+o+.14,0),e.add(c)}break}case"axe":{const r=new M(new ie(.05,.05,o,8),i);r.position.y=.24+o*.5,e.add(r);for(const l of[-1,1]){const c=new M(new ie(.24,.12,.34,6),t);c.rotation.z=l*Math.PI/2,c.position.set(l*.2,.24+o*.8,0),e.add(c)}break}case"double_laser":{const r=new M(new ie(.055,.055,o,10),t);r.position.y=.22+o*.5,e.add(r);const l=new M(new ie(.055,.055,o*.72,10),t);l.position.y=-.14-o*.36,e.add(l);break}case"scythe":{const r=new M(new ie(.045,.045,o*1.15,8),i);r.position.y=.24+o*.55,e.add(r);const l=new M(new Ie(.38,.06,6,14,Math.PI*.85),t);l.position.set(.28,.24+o*.92,0),l.rotation.z=-.4,e.add(l);break}case"saw":{const r=new M(new xe(.14,o,.06),t);r.position.y=.24+o*.5,e.add(r);for(let l=0;l<4;l++){const c=new M(new Ne(.07,.14,4),i);c.rotation.z=-Math.PI/2,c.position.set(.1,.36+l*.22,0),e.add(c)}break}case"candy":{const r=new M(new ie(.075,.075,o*.75,10),t);r.position.y=.24+o*.37,e.add(r);const l=new M(new Ie(.16,.075,8,12,Math.PI),t);l.position.set(.16,.24+o*.74,0),e.add(l);break}case"origami":{const r=new M(new Ne(.14,o,3),t);r.position.y=.24+o*.5,e.add(r);break}case"carrot":{const r=new M(new Ne(.18,o,8),t);r.rotation.x=Math.PI,r.position.y=.24+o*.5;const l=new M(new Ne(.16,.34,5),i);l.position.y=.16,e.add(r,l);break}case"fish":{const r=new M(new qt(.13,o*.7,6,10),t);r.position.y=.24+o*.45;const l=new M(new Ne(.05,.42,6),i);l.position.y=.24+o*.92,e.add(r,l);break}case"pencil":{const r=new M(new ie(.1,.1,o*.85,6),t);r.position.y=.24+o*.42;const l=new M(new Ne(.1,.28,6),G({color:16109472}));l.position.y=.24+o*.96,e.add(r,l);break}case"hammer":{const r=new M(new ie(.055,.055,o,8),i);r.position.y=.24+o*.48;const l=new M(new ie(.24,.24,.52,12),t);l.rotation.z=Math.PI/2,l.position.y=.24+o*.88,e.add(r,l);break}case"buster_blade":{const r=new M(new ie(.14,.18,.34,10),i);r.position.y=.34;const l=new M(new Ne(.16,o*1.1,6),t);l.position.y=.42+o*.55,e.add(r,l);break}case"eon_blade":{const r=new M(new ot(.2,0),t);r.scale.set(.95,3.8,.35),r.position.y=.32+o*.52,e.add(r);const l=new M(new Ie(.28,.04,8,20),G({color:5439472,emissive:16732120,emissiveIntensity:.75}));l.position.y=.28,e.add(l);const c=new M(new Ne(.09,.42,4),i);c.rotation.z=1.2,c.position.set(-.24,.28,0);const h=c.clone();h.rotation.z=-1.2,h.position.x=.24,e.add(c,h);break}case"classic":default:{const r=new M(new xe(.14,o,.055),t);r.position.y=.24+o*.5,e.add(r);const l=new M(new Ne(.1,.24,4),t);l.rotation.y=Math.PI/4,l.position.y=.24+o+.11,e.add(l);break}}return e}function Nn(a,e=1,t){const i=new be,n=new be;i.add(n);const s=G({color:a.primaryColor,roughness:a.metallic?.14:.22,metalness:a.metallic?.65:.08}),o=G({color:a.secondaryColor,roughness:a.metallic?.16:.24,metalness:a.metallic?.45:.08}),r=G({color:a.accentColor,roughness:.16,emissive:a.emissiveAccent?a.accentColor:0,emissiveIntensity:a.rarity==="supreme"?.55:a.emissiveAccent?.35:.1});a.holofoil&&(s.userData.skinIridescent=a.rarity==="supreme");const l=new qe({color:1381158}),c=new qe({color:16777215}),h=new qe({color:16739229,transparent:!0,opacity:.72}),d=a.headgear==="eonx_god",u=a.headgear==="kirby_star",p=a.bodyShape==="voxel",g=a.bodyShape==="chunky",y=a.bodyShape==="heroic",m=a.bodyShape==="floating"||d,f=u?.72:y?.86:m?.88:.72,b=u?.72:y?1.62:g?1.48:1.42;if(u){const S=new M(new fe(.64,22,16),s);S.position.y=.74,n.add(S)}else if(p){const S=new M(new xe(.76,.72,.44),s);S.position.y=.88,n.add(S);const P=new M(new xe(.74,.32,.43),o);P.position.y=.48,n.add(P)}else if(a.bodyShape==="round"){const S=new M(new fe(.54,18,14),s);S.scale.set(1.06,.96,1.02),S.position.y=f,n.add(S);const P=new M(new fe(.38,14,12),o);P.position.set(0,f-.04,.3),P.scale.set(.95,.95,.52),n.add(P)}else{const S=g?.54:y?.42:.44,P=y?.48:.32,O=new M(new qt(S*.82,P,10,16),s);O.position.y=f,n.add(O);const V=new M(new fe(S*.64,14,12),o);V.position.set(0,f-.02,S*.45),V.scale.set(.95,1.08,.55),n.add(V)}if(a.specialAccessory==="tie"){const S=new M(new Ne(.16,.55,4),r);S.rotation.x=Math.PI,S.position.set(0,f-.04,.48),n.add(S)}if(a.specialAccessory==="scarf"){const S=new M(new Ie(.38,.1,8,16),r);S.rotation.x=Math.PI/2,S.position.y=f+.36,n.add(S)}if(a.headgear==="samus_helm")for(const S of[-1,1]){const P=new M(new fe(.32,14,12),s);P.position.set(S*.56,f+.32,0),n.add(P)}if(a.headgear==="mario_cap")for(const S of[-1,1]){const P=new M(new fe(.08,8,8),r);P.position.set(S*.17,f+.08,.4),n.add(P)}const A=new be,_=new be;if(A.position.set(-.24,.2,0),_.position.set(.24,.2,0),p){const S=new xe(.3,.36,.34);A.add(new M(S,o)),_.add(new M(S,o))}else if(m){const S=new Ne(.18,.42,8);S.rotateX(Math.PI),A.add(new M(S,r)),_.add(new M(S,r)),A.position.y=.36,_.position.y=.36}else{const S=u?.26:g?.24:.2,P=new fe(S,12,10);P.scale(.95,.65,1.38);const O=(a.headgear==="sonic_quills"||u,r);if(A.add(new M(P,O)),_.add(new M(P,O)),a.headgear==="sonic_quills"){const V=new xe(.36,.07,.1);A.add(new M(V,c)),_.add(new M(V,c))}}n.add(A,_);const I=new be,C=new be,L=g?.68:u?.62:.52;I.position.set(-L,f+.14,0),C.position.set(L,f+.14,0);const U=a.headgear==="mario_cap"||a.headgear==="cup_straw"||a.headgear==="sonic_quills"?G({color:16777215}):a.headgear==="joker_mask"?r:o;if(p){const S=new xe(.24,.58,.24);I.add(new M(S,s)),C.add(new M(S,s))}else if(I.add(new M(new fe(.17,10,8),U)),a.specialAccessory==="arm_cannon"||a.specialAccessory==="mega_buster"){const S=new M(new ie(.16,.22,.56,12),a.specialAccessory==="arm_cannon"?r:s);S.rotation.x=Math.PI/2,S.position.set(0,-.04,.24),C.add(S)}else C.add(new M(new fe(.17,10,8),U));const T=new be;T.position.set(0,-.06,.24),T.rotation.x=Math.PI*.36,C.add(T),t&&T.add(zo(t)),n.add(I,C);const v=new be;if(v.position.set(0,b,0),n.add(v),!u)if(p){const S=new M(new xe(.74,.74,.74),G({color:14262389}));v.add(S);const P=new M(new xe(.76,.24,.76),G({color:3875862}));P.position.y=.28,v.add(P)}else if(a.bodyShape==="robot"){const S=new M(new xe(.92,.74,.74),s);v.add(S);const P=new M(new xe(.74,.5,.1),new qe({color:1055795}));P.position.z=.35,v.add(P)}else if(a.headgear==="cup_straw"){const S=new M(new ie(.48,.38,.66,18),s);v.add(S);const P=new M(new Ie(.2,.06,8,14),s);P.position.set(-.46,0,0),v.add(P);const O=new M(new ie(.065,.065,.58,10),r);O.position.set(.14,.45,0),O.rotation.z=-.35,v.add(O)}else if(a.headgear==="hollow_horns"){const S=new M(new fe(.48,18,14),o);S.scale.set(.96,1.06,.92),v.add(S)}else if(a.headgear==="sans_hood"){const S=new M(new fe(.5,18,14),o);S.scale.set(1.12,.94,.96),v.add(S)}else{const S=a.headgear==="mario_cap"||a.headgear==="link_cap"||a.headgear==="joker_mask"?G({color:16765619}):s,P=new M(new fe(.5,20,16),S);P.scale.set(1.06,.96,1),v.add(P)}const D=u?.58:p?.39:.46,z=u?.08:.04;if(a.faceStyle==="visor"||a.faceStyle==="samus"||a.faceStyle==="spartan"||a.faceStyle==="eonx"){const S=a.faceStyle==="samus"?3735418:a.faceStyle==="spartan"?16762916:a.faceStyle==="eonx"?5439472:4125439,P=new qe({color:S}),O=new M(new xe(.68,.24,.16),P);O.position.set(0,z,D-.04),v.add(O)}else if(a.faceStyle==="hollow")for(const S of[-1,1]){const P=new M(new fe(.14,10,8),l);P.scale.set(.85,1.25,.5),P.position.set(S*.19,0,.44),v.add(P)}else if(a.faceStyle==="sans"){const S=new M(new fe(.12,10,8),l);S.position.set(-.18,.05,.45);const P=new M(new fe(.13,10,8),new qe({color:4125439}));P.position.set(.18,.05,.45);const O=new M(new xe(.46,.08,.08),l);O.position.set(0,-.16,.46),v.add(S,P,O)}else{for(const S of[-1,1]){const P=new M(new fe(.1,10,8),l);P.position.set(S*.18,z,D),v.add(P);const O=new M(new fe(.038,6,6),c);if(O.position.set(S*.18+.03,z+.04,D+.08),v.add(O),a.specialAccessory==="blush"||a.faceStyle==="cute"||!a.faceStyle){const V=new M(new fe(a.headgear==="pika_ears"?.11:.07,8,6),a.headgear==="pika_ears"?new qe({color:16722731}):h);V.scale.set(1.2,.75,.4),V.position.set(S*.31,z-.12,D-.03),v.add(V)}}if(a.faceStyle==="mustache"){const S=new M(new qt(.08,.28,6,8),G({color:4006420}));S.rotation.z=Math.PI/2,S.position.set(0,-.1,.5),v.add(S)}if(a.faceStyle==="joker"){const S=new M(new xe(.7,.22,.14),c);S.position.set(0,.05,.44),v.add(S)}}let H;switch(a.headgear){case"star_crest":{const S=new M(new ot(.24,0),o);S.scale.set(1.2,1.2,.45),S.position.set(0,.58,.05),v.add(S);break}case"antenna":{const S=new M(new ie(.035,.035,.34,8),o);S.position.y=.52;const P=new M(new fe(.11,8,8),r);P.position.y=.72,v.add(S,P);break}case"fox_ears":case"cat_ears":case"kitsune_ears":{for(const S of[-1,1]){const P=new M(new Ne(.17,.46,5),s);P.position.set(S*.32,.48,0),P.rotation.z=-S*.28,v.add(P)}break}case"bunny_ears":{for(const S of[-1,1]){const P=new M(new qt(.11,.46,6,8),s);P.position.set(S*.22,.68,0),P.rotation.z=-S*.14,v.add(P)}break}case"bear_ears":{for(const S of[-1,1]){const P=new M(new fe(.17,10,8),o);P.position.set(S*.38,.44,0),v.add(P)}break}case"chef_hat":{const S=new M(new fe(.46,14,12),c);S.position.y=.62,v.add(S);break}case"cap":case"mario_cap":{const S=a.headgear==="mario_cap"?s:r,P=new M(new fe(.54,16,10,0,Math.PI*2,0,Math.PI*.55),S);P.position.y=.14;const O=new M(new xe(.64,.09,.44),S);if(O.position.set(0,.22,.38),v.add(P,O),a.headgear==="mario_cap"){const V=new M(new Di(.14,12),c);V.position.set(0,.38,.52),v.add(V)}break}case"hard_hat":{const S=new M(new fe(.56,16,10,0,Math.PI*2,0,Math.PI*.55),r);S.position.y=.12,v.add(S);break}case"pirate_hat":{const S=new M(new ie(.64,.64,.09,3),G({color:2104630}));S.position.y=.46;const P=new M(new ie(.32,.42,.28,10),G({color:2104630}));P.position.y=.62,v.add(S,P);break}case"wizard_hat":{const S=new M(new ie(.68,.68,.08,16),s);S.position.y=.42;const P=new M(new Ne(.42,.85,12),s);P.position.y=.82,P.rotation.z=-.18,v.add(S,P);break}case"knight_helm":case"valkyrie_helm":{const S=new M(new qt(.13,.42,8,10),r);if(S.position.set(0,.6,-.05),S.rotation.x=-.45,v.add(S),a.headgear==="valkyrie_helm")for(const P of[-1,1]){const O=new M(new Ne(.12,.44,5),o);O.position.set(P*.52,.22,0),O.rotation.z=-P*.9,v.add(O)}break}case"samurai_helm":{const S=new M(new Ie(.32,.06,6,14,Math.PI),r);S.rotation.z=Math.PI,S.position.set(0,.55,.26),v.add(S);break}case"astro_helm":case"diver_helm":{const S=new M(new fe(.62,18,14),new Un({color:12121343,roughness:.06,transparent:!0,opacity:.36}));v.add(S);break}case"dino_crest":{for(let S=0;S<3;S++){const P=new M(new Ne(.12,.32,5),r);P.position.set(0,.48-S*.14,-.15-S*.22),P.rotation.x=-.5-S*.35,v.add(P)}break}case"goggles":{const S=new M(new Ie(.51,.055,8,18),r);S.rotation.x=Math.PI/2,S.position.y=.22,v.add(S);break}case"horns":{for(const S of[-1,1]){const P=new M(new Ne(.12,.48,6),r);P.position.set(S*.3,.52,0),P.rotation.z=-S*.42,v.add(P)}break}case"top_hat":{const S=new M(new ie(.6,.6,.08,16),o);S.position.y=.46;const P=new M(new ie(.36,.4,.48,16),s);P.position.y=.72,v.add(S,P);break}case"halo":{const S=new M(new Ie(.46,.06,8,22),r);S.rotation.x=Math.PI/2,S.position.y=.78,v.add(S);break}case"crown":{const S=new M(new ie(.4,.34,.36,8),r);S.position.y=.58,v.add(S);break}case"sun_mane":{for(let S=0;S<10;S++){const P=S/10*Math.PI*2,O=new M(new Ne(.15,.42,6),r);O.position.set(Math.cos(P)*.56,Math.sin(P)*.56,-.05),O.rotation.z=P-Math.PI/2,v.add(O)}break}case"phoenix_crest":{for(let S=-1;S<=1;S++){const P=new M(new Ne(.12,.52,5),r);P.position.set(S*.16,.62,-.06),P.rotation.z=-S*.3,v.add(P)}break}case"dk_tuft":{const S=new M(new Ne(.16,.34,6),s);S.position.set(0,.56,.1),S.rotation.x=.35,v.add(S);break}case"link_cap":{const S=new M(new Ne(.48,.95,10),o);S.position.set(0,.48,-.32),S.rotation.x=-.92;const P=new M(new xe(.76,.18,.25),r);P.position.set(0,.28,.34),v.add(S,P);break}case"kirby_star":{const S=new M(new ot(.26,0),G({color:16770125,emissive:16755200,emissiveIntensity:.4}));S.position.set(.65,.72,-.1),v.add(S);break}case"pika_ears":{for(const S of[-1,1]){const P=new M(new Ne(.14,.64,8),s);P.position.set(S*.32,.62,0),P.rotation.z=-S*.42,v.add(P);const O=new M(new Ne(.08,.22,8),l);O.position.set(S*.43,.85,0),O.rotation.z=-S*.42,v.add(O)}break}case"hollow_horns":{for(const S of[-1,1]){const P=new M(new Ne(.13,.56,6),o);P.position.set(S*.24,.62,0),P.rotation.z=-S*.22,v.add(P)}break}case"sonic_quills":{for(let S=0;S<4;S++){const P=new M(new Ne(.2,.78,6),s);P.position.set(0,.28-S*.16,-.45),P.rotation.x=-1.25-S*.12,v.add(P)}break}case"mega_helm":{const S=new M(new xe(.18,.32,.82),o);S.position.set(0,.44,0),v.add(S);break}case"detective_hat":{const S=new M(new ie(.64,.64,.08,16),s);S.position.y=.4;const P=new M(new fe(.42,12,10),s);P.position.y=.52,v.add(S,P);break}case"crash_ears":{for(const P of[-1,1]){const O=new M(new Ne(.18,.5,5),s);O.position.set(P*.38,.48,0),O.rotation.z=-P*.48,v.add(O)}const S=new M(new Ne(.16,.42,5),G({color:16726810}));S.position.set(0,.6,.05),v.add(S);break}case"spartan_helm":{const S=new M(new xe(.76,.2,.52),s);S.position.set(0,.36,.16);const P=new M(new xe(.26,.22,.84),o);P.position.set(0,.48,0),v.add(S,P);break}case"eonx_god":{const S=new M(new ot(.32,0),r);S.scale.set(1.2,1.5,.5),S.position.y=.72,v.add(S);const P=new be;P.position.set(0,b+.1,-.42);const O=new M(new Ie(1.18,.075,8,36),G({color:16766784,emissive:16755200,emissiveIntensity:.7,metalness:.8})),V=new M(new Ie(.84,.05,6,6),G({color:5439472,emissive:16732120,emissiveIntensity:.75}));P.add(O,V);for(let te=0;te<6;te++){const de=te/6*Math.PI*2,we=new M(new ot(.14,0),G({color:te%2===0?16732120:5439472,emissive:16777215,emissiveIntensity:.45}));we.position.set(Math.cos(de)*1.48,Math.sin(de)*1.48,.15),P.add(we)}n.add(P),H=P;break}}switch(a.backGear){case"cape":case"long_cape":{const S=new M(new Ne(a.backGear==="long_cape"?.56:.42,a.backGear==="long_cape"?1.05:.7,7),a.headgear==="joker_mask"?s:r);S.position.set(0,f-.12,-.36),S.rotation.x=.34,n.add(S);break}case"jetpack":{for(const S of[-1,1]){const P=new M(new ie(.13,.14,.56,10),r);P.position.set(S*.19,f+.08,-.42),n.add(P)}break}case"fairy_wings":case"angel_wings":case"dragon_wings":{const S=G({color:a.backGear==="angel_wings"?16777215:a.accentColor,emissive:a.accentColor,emissiveIntensity:.25,transparent:a.backGear==="fairy_wings",opacity:a.backGear==="fairy_wings"?.82:1});for(const P of[-1,1]){const O=new M(new xe(.76,.34,.09),S);O.position.set(P*.66,f+.3,-.36),O.rotation.z=P*.32,O.rotation.y=P*.3,n.add(O)}break}case"tail":{const S=new M(new qt(.15,.45,6,8),s);S.position.set(0,f-.1,-.52),S.rotation.x=-.82,n.add(S);break}case"bolt_tail":{const S=new M(new xe(.14,.52,.08),a.headgear==="pika_ears"?s:r);S.position.set(.12,f+.1,-.52),S.rotation.z=-.45,S.rotation.x=-.5,n.add(S);break}case"clock_ring":case"orbit_orbs":{const S=new be;if(S.position.set(0,f+.32,a.backGear==="clock_ring"?-.42:0),a.backGear==="clock_ring")S.add(new M(new Ie(.66,.06,8,24),r));else for(let P=0;P<3;P++){const O=P/3*Math.PI*2,V=new M(new fe(.12,8,8),r);V.position.set(Math.cos(O)*.88,0,Math.sin(O)*.88),S.add(V)}n.add(S),H=S;break}case"shell":{const S=new M(new fe(.46,12,10),o);S.scale.set(1,1.15,.6),S.position.set(0,f+.05,-.4),n.add(S);break}case"hollow_nail":{const S=new M(new Ne(.11,1,5),o);S.position.set(0,f+.25,-.42),S.rotation.z=.55,n.add(S);break}case"eonx_six_wings":{const S=[16732120,5439472,16770125];for(const P of[-1,1])for(let O=0;O<3;O++){const V=G({color:S[O],emissive:S[O],emissiveIntensity:.72,transparent:!0,opacity:.84,roughness:.05}),te=new M(new ot(.36,0),V);te.scale.set(2.4-O*.22,.34,.14),te.position.set(P*(.95+O*.12),f+.68-O*.36,-.42-O*.08),te.rotation.z=P*(.58-O*.44),te.rotation.y=P*.28,n.add(te)}break}}let Y;if(e>=2||d){const S=new be,P=G({color:d?5439472:16766784,emissive:d?16732120:16755200,emissiveIntensity:d?.8:.4,metalness:.75,roughness:.1}),O=new M(new Ie(d?.92:.56,.045,8,28),P);O.rotation.x=Math.PI/2,O.position.y=.08,S.add(O),i.add(S),Y=S}return{root:i,bodyGroup:n,headGroup:v,leftArm:I,rightArm:C,leftFoot:A,rightFoot:_,swordMount:T,auraRing:Y,backSpin:H}}function Go(a=!1){const e=new be,t=new M(new fe(.54,20,16),G({color:4125439,roughness:.16}));t.position.y=.82,e.add(t);const i=new M(new Ie(.66,.075,8,24),G({color:16767291,emissive:16755200,emissiveIntensity:.3}));i.rotation.x=Math.PI*.44,i.position.y=.82,e.add(i);const n=new M(new xe(.64,.3,.16),new qe({color:1446963}));n.position.set(0,.86,.44),e.add(n);const s=a?16740493:8255999;for(const l of[-1,1]){const c=new M(new fe(.085,8,8),new qe({color:s}));c.position.set(l*.16,.87,.52),e.add(c)}const o=new M(new ie(.32,.38,.22,12),G({color:16733316}));o.position.set(0,1.38,0),e.add(o);const r=new M(new ie(.03,.03,.34,8),G({color:16767291}));return r.position.set(a?.12:0,1.62,0),r.rotation.z=a?-.75:0,e.add(r),e}function c0(a,e,t){const i=a.getContext("2d");if(!i)return;const n=a.width,s=a.height;i.clearRect(0,0,n,s);const o=`#${t.toString(16).padStart(6,"0")}`,r=i.createRadialGradient(n*.5,s*.4,8,n*.5,s*.5,n*.6);if(r.addColorStop(0,e==="nulificador"?"#5e1438":"#3a2c80"),r.addColorStop(1,"#140f2c"),i.fillStyle=r,i.fillRect(0,0,n,s),e==="pip"||e==="pip_worried"){i.strokeStyle="#ffd93b",i.lineWidth=6,i.beginPath(),i.ellipse(n*.5,s*.58,n*.4,s*.14,-.15,0,Math.PI*2),i.stroke(),i.fillStyle="#3ef2ff",i.beginPath(),i.arc(n*.5,s*.56,n*.3,0,Math.PI*2),i.fill(),i.fillStyle="#ff5484",i.fillRect(n*.32,s*.18,n*.36,s*.15),i.fillStyle="#ffd93b",i.fillRect(n*.27,s*.3,n*.46,s*.05),i.fillStyle="#151233",i.beginPath(),i.roundRect(n*.28,s*.46,n*.44,s*.2,12),i.fill(),i.fillStyle=e==="pip_worried"?"#ff7096":"#7df9ff";for(const l of[-14,14])i.beginPath(),i.arc(n*.5+l,s*.56,7,0,Math.PI*2),i.fill();e==="pip_worried"&&(i.fillStyle="#7df9ff",i.beginPath(),i.arc(n*.78,s*.36,7,0,Math.PI*2),i.fill())}else e==="nulificador"?(i.fillStyle="#1b1026",i.beginPath(),i.arc(n*.5,s*.56,n*.34,0,Math.PI*2),i.fill(),i.fillStyle="#ffd43b",i.beginPath(),i.moveTo(n*.24,s*.34),i.lineTo(n*.32,s*.12),i.lineTo(n*.48,s*.28),i.lineTo(n*.66,s*.1),i.lineTo(n*.76,s*.34),i.closePath(),i.fill(),i.fillStyle="#ff264d",i.beginPath(),i.moveTo(n*.3,s*.5),i.lineTo(n*.46,s*.57),i.lineTo(n*.32,s*.62),i.fill(),i.beginPath(),i.moveTo(n*.7,s*.5),i.lineTo(n*.54,s*.57),i.lineTo(n*.68,s*.62),i.fill()):(i.fillStyle=o,i.beginPath(),i.arc(n*.5,s*.55,n*.33,0,Math.PI*2),i.fill(),i.fillStyle="#161224",i.beginPath(),i.arc(n*.39,s*.53,8,0,Math.PI*2),i.arc(n*.61,s*.53,8,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(n*.41,s*.5,3,0,Math.PI*2),i.arc(n*.63,s*.5,3,0,Math.PI*2),i.fill())}class h0{pos=new x(0,0,11);vel=new x;yaw=0;radius=.58;grounded=!1;onIce=!1;inLowGrav=!1;hp=5;maxHp=5;invulnTimer=0;pvpSpeedBonus=1;pvpJumpBonus=1;pvpDamageBonus=1;coyoteTimer=0;jumpBufferTimer=0;doubleJumpUsed=!1;isGroundPounding=!1;flipSpin=0;comboStep=0;comboResetTimer=0;attackCooldown=0;attackHoldTime=0;swordSwingTimer=0;isSpinning=!1;spinTickTimer=0;dashCooldownTimer=0;dashActiveTimer=0;dashDir=new x;feverCharge=0;feverActive=!1;feverTimer=0;comboCount=0;comboTimer=0;squash=new x(1,1,1);runCycle=0;footstepTimer=0;elapsed=0;skin;skinStars;sword;swordStars;footstep;rig;scene;vfx;sound;pendingAttacks=[];onCameraShake;onHitStop;constructor(e,t,i,n,s,o,r,l){this.scene=e,this.vfx=t,this.sound=i,this.skin=n,this.skinStars=s,this.sword=o,this.swordStars=r,this.footstep=l,this.rig=Nn(n,s,o),this.scene.add(this.rig.root)}setEquipment(e,t,i,n,s){this.skin=e,this.skinStars=t,this.sword=i,this.swordStars=n,this.footstep=s,this.scene.remove(this.rig.root),this.rig=Nn(e,t,i),this.rig.root.position.copy(this.pos),this.scene.add(this.rig.root),this.triggerSquash(1.32,.72,1.32),this.vfx.spawnBurst(this.pos.clone().add(new x(0,1,0)),e.primaryColor,18,7.5)}resetForStage(e){this.pos.copy(e),this.vel.set(0,0,0),this.yaw=Math.PI,this.hp=this.maxHp,this.invulnTimer=.5,this.coyoteTimer=0,this.jumpBufferTimer=0,this.doubleJumpUsed=!1,this.isGroundPounding=!1,this.isSpinning=!1,this.dashCooldownTimer=0,this.dashActiveTimer=0,this.feverActive=!1,this.feverCharge=0,this.comboCount=0,this.comboTimer=0,this.rig.root.position.copy(this.pos),this.rig.root.visible=!0}setVisible(e){this.rig.root.visible=e}triggerSquash(e,t,i){this.squash.set(e,t,i)}triggerDemoSwing(){this.swordSwingTimer=.28,this.sound.playHit(2,this.sword.pitchMult),this.vfx.spawnSlash(this.pos,this.yaw,this.sword.trailColor,1.35),this.vfx.spawnFootstep(this.pos,this.footstep,this.elapsed,!0)}addFever(e){this.feverActive||(this.feverCharge=Math.min(100,this.feverCharge+e),this.feverCharge>=100&&this.activateFever())}activateFever(){this.feverActive||(this.feverActive=!0,this.feverCharge=100,this.feverTimer=10.5,this.sound.playFeverStart(),this.sound.setFever(!0),this.onCameraShake?.(.45),this.vfx.spawnConfetti(this.pos.clone().add(new x(0,1.2,0)),42,10),this.vfx.spawnShockwave(this.pos,16732120,8.5,.45),this.triggerSquash(1.38,.72,1.38))}registerComboHit(e=9){this.comboCount++,this.comboTimer=3.2,this.addFever(e)}bounceFromStomp(){this.vel.y=15.2,this.grounded=!1,this.isGroundPounding=!1,this.doubleJumpUsed=!1,this.triggerSquash(.74,1.36,.74)}takeDamage(e){if(this.invulnTimer>0||this.feverActive)return!1;this.hp=Math.max(0,this.hp-1),this.invulnTimer=1.4,this.comboCount=0,this.sound.playHurt(),this.onCameraShake?.(.55),this.triggerSquash(1.4,.62,1.4);const t=this.pos.clone().sub(e);return t.y=0,t.lengthSq()<.01&&t.set(0,0,1),t.normalize(),this.vel.x=t.x*10,this.vel.z=t.z*10,this.vel.y=8.5,this.grounded=!1,!0}getCoinMagnetRadius(){let e=2.8;return this.isSpinning&&(e+=5.5),this.feverActive&&(e+=3.8),e}getDamageMultiplier(){const e=.85+this.sword.powerBonus*.16,t=1+(this.skinStars-1)*.12+(this.swordStars-1)*.1;return e*t*this.pvpDamageBonus*(this.feverActive?1.6:1)}update(e,t,i,n,s,o){this.elapsed+=e,this.pendingAttacks.length=0,this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.attackCooldown>0&&(this.attackCooldown=Math.max(0,this.attackCooldown-e)),this.swordSwingTimer>0&&(this.swordSwingTimer=Math.max(0,this.swordSwingTimer-e)),this.dashCooldownTimer>0&&(this.dashCooldownTimer=Math.max(0,this.dashCooldownTimer-e)),this.comboResetTimer>0&&(this.comboResetTimer-=e,this.comboResetTimer<=0&&(this.comboStep=0)),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.comboCount=0)),this.feverActive?(this.feverTimer-=e,this.feverCharge=Math.max(0,this.feverTimer/10.5*100),Math.random()<e*28&&this.vfx.spawnRainbowTrail(this.pos,this.elapsed),this.feverTimer<=0&&(this.feverActive=!1,this.feverCharge=0,this.sound.setFever(!1))):t.feverPressed&&this.feverCharge>=100&&this.activateFever();const r=11.4*this.pvpSpeedBonus*(this.feverActive?1.25:1)*(this.isSpinning?.88:1),l=Math.hypot(t.moveX,t.moveZ),c=this.onIce?12:this.grounded?52:30,h=this.onIce?2.6:this.grounded?15:2.2;if(this.dashActiveTimer>0)this.dashActiveTimer-=e,this.vel.x=this.dashDir.x,this.vel.z=this.dashDir.z;else if(!this.isGroundPounding)if(l>.08){const f=t.moveX*r,b=t.moveZ*r;this.grounded&&this.vel.x*f+this.vel.z*b<-18&&this.vfx.spawnFootstep(this.pos,this.footstep,this.elapsed,!1),this.vel.x=Ce.lerp(this.vel.x,f,Math.min(1,c*e*.28)),this.vel.z=Ce.lerp(this.vel.z,b,Math.min(1,c*e*.28));let _=Math.atan2(t.moveX,t.moveZ)-this.yaw;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;this.yaw+=_*Math.min(1,e*15),this.grounded&&(this.footstepTimer-=e,this.footstepTimer<=0&&(this.footstepTimer=.12,this.vfx.spawnFootstep(this.pos,this.footstep,this.elapsed,!1)))}else{const f=Math.exp(-h*e);this.vel.x*=f,this.vel.z*=f}this.grounded?(this.coyoteTimer=.12,this.doubleJumpUsed=!1):this.coyoteTimer=Math.max(0,this.coyoteTimer-e),t.jumpPressed?this.jumpBufferTimer=.12:this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-e);const d=15.6*this.pvpJumpBonus;!this.grounded&&!this.isGroundPounding&&(t.groundPoundPressed||t.jumpPressed&&this.doubleJumpUsed&&this.vel.y<2)&&(this.isGroundPounding=!0,this.vel.x*=.2,this.vel.z*=.2,this.vel.y=-27,this.triggerSquash(.68,1.45,.68),this.sound.playJump(!0)),this.jumpBufferTimer>0&&!this.isGroundPounding&&(this.coyoteTimer>0?(this.vel.y=d*(this.inLowGrav?1.18:1),this.grounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.triggerSquash(.76,1.32,.76),this.vfx.spawnFootstep(this.pos,this.footstep,this.elapsed,!0),this.sound.playJump(!1)):this.doubleJumpUsed||(this.vel.y=d*.94*(this.inLowGrav?1.15:1),this.doubleJumpUsed=!0,this.jumpBufferTimer=0,this.flipSpin=Math.PI*2,this.triggerSquash(.72,1.36,.72),this.vfx.spawnBurst(this.pos,this.sword.trailColor,10,5.2,.85,-4),this.sound.playJump(!0))),!t.jumpHeld&&this.vel.y>5.5&&!this.isGroundPounding&&(this.vel.y*=Math.pow(.22,e));const u=this.inLowGrav?-20:-36;this.vel.y+=u*e,this.vel.y=Math.max(-34,this.vel.y);const p=this.pos.x,g=this.pos.y,y=this.pos.z;this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y+=this.vel.y*e;for(let f=0;f<n.length;f++){const b=n[f];if(this.pos.y>b.maxY-.1||this.pos.y+1.5<b.minY)continue;const A=this.pos.x-b.x,_=this.pos.z-b.z,I=Math.hypot(A,_),C=b.radius+this.radius;if(I<C)if(I<.001)this.pos.z=b.z+C;else{const L=A/I,U=_/I;this.pos.x=b.x+L*C,this.pos.z=b.z+U*C;const T=this.vel.x*L+this.vel.z*U;T<0&&(this.vel.x-=L*T,this.vel.z-=U*T)}}for(let f=0;f<s.length;f++){const b=s[f];if(this.pos.y>b.baseY+b.height||this.pos.y<b.baseY-.8)continue;const A=b.x2-b.x1,_=b.z2-b.z1,I=A*A+_*_;if(I<.001)continue;const C=Ce.clamp(((this.pos.x-b.x1)*A+(this.pos.z-b.z1)*_)/I,0,1),L=b.x1+A*C,U=b.z1+_*C,T=this.pos.x-L,v=this.pos.z-U,D=Math.hypot(T,v),z=this.radius+.16;if(D<z){let H=T/Math.max(.001,D),Y=v/Math.max(.001,D);const S=p-L,P=y-U;S*H+P*Y<0&&(H=-H,Y=-Y),this.pos.x=L+H*z,this.pos.z=U+Y*z;const O=this.vel.x*H+this.vel.z*Y;O<0&&(this.vel.x-=H*O,this.vel.z-=Y*O)}}let m=null;this.onIce=!1,this.inLowGrav=!1;for(let f=0;f<i.length;f++){const b=i[f];if(!(b.fallen||!(this.pos.x>=b.minX-this.radius*.68&&this.pos.x<=b.maxX+this.radius*.68&&this.pos.z>=b.minZ-this.radius*.68&&this.pos.z<=b.maxZ+this.radius*.68))){if(b.kind==="lowgrav"&&(this.inLowGrav=!0),this.vel.y<=0&&g>=b.maxY-.38&&this.pos.y<=b.maxY+.08)this.pos.y=b.maxY,m=b;else if(this.pos.y<b.maxY-.38&&this.pos.y+1.5>b.minY){const _=(b.minX+b.maxX)*.5,I=(b.minZ+b.maxZ)*.5,C=this.pos.x-_,L=this.pos.z-I,U=(b.maxX-b.minX)*.5+this.radius*.68,T=(b.maxZ-b.minZ)*.5+this.radius*.68,v=U-Math.abs(C),D=T-Math.abs(L);v>0&&D>0&&b.maxY-b.minY>.9&&(v<D?(this.pos.x+=C>0?v:-v,this.vel.x=0):(this.pos.z+=L>0?D:-D,this.vel.z=0))}}}if(m){const f=!this.grounded;this.grounded=!0,this.vel.y=0,m.lastDelta&&this.pos.add(m.lastDelta),m.kind==="ice"&&(this.onIce=!0),(m.kind==="hex_tile"||m.kind==="crumble")&&(m.stepped=!0),m.kind==="conveyor"&&m.conveyorDir&&(this.pos.x+=m.conveyorDir.x*e,this.pos.z+=m.conveyorDir.y*e),m.kind==="boost"&&m.boostDir&&(this.vel.x+=m.boostDir.x*22*e,this.vel.z+=m.boostDir.y*22*e),this.isGroundPounding?(this.isGroundPounding=!1,this.sound.playGroundPound(),this.onCameraShake?.(.6),this.triggerSquash(1.52,.52,1.52),this.vfx.spawnFootstep(this.pos,this.footstep,this.elapsed,!0),this.vfx.spawnShockwave(this.pos,this.sword.trailColor,6.8,.36),this.pendingAttacks.push({pos:this.pos.clone(),radius:4.8,damage:Math.round(3.5*this.getDamageMultiplier()),knockback:14,isStomp:!1,isGroundPound:!0,isSpecial:!1,isFever:this.feverActive,hitStopMs:36})):f&&(this.triggerSquash(1.24,.78,1.24),this.vfx.spawnFootstep(this.pos,this.footstep,this.elapsed,!0)),(m.kind==="bounce"||m.kind==="geyser")&&(this.vel.y=m.bounceForce??22.5,this.grounded=!1,this.doubleJumpUsed=!1,this.triggerSquash(.68,1.48,.68),this.sound.playBounce(),this.vfx.spawnShockwave(this.pos,m.kind==="geyser"?4125439:16732804,4.5,.3),m.mesh&&m.mesh.scale.set(1.25,.7,1.25))}else this.grounded=!1;if(o){if(t.attackHeld?(this.attackHoldTime+=e,this.attackHoldTime>=.26&&(this.isSpinning=!0,this.spinTickTimer-=e,this.spinTickTimer<=0&&(this.spinTickTimer=.22,this.sound.playSpin(),this.vfx.spawnSlash(this.pos,this.elapsed*14,this.sword.trailColor,1.3),this.pendingAttacks.push({pos:this.pos.clone(),radius:3.3,damage:Math.round(1.8*this.getDamageMultiplier()),knockback:11,isStomp:!1,isGroundPound:!1,isSpecial:!1,isFever:this.feverActive,hitStopMs:18})))):(this.attackHoldTime=0,this.isSpinning=!1),t.attackPressed&&this.attackCooldown<=0){const f=this.comboStep;this.comboStep=(this.comboStep+1)%3,this.comboResetTimer=.75,this.attackCooldown=f===2?.32:.18,this.swordSwingTimer=.22;const b=new x(Math.sin(this.yaw),0,Math.cos(this.yaw));this.vel.x+=b.x*(f===2?7.5:3.5),this.vel.z+=b.z*(f===2?7.5:3.5),this.sound.playHit(f,this.sword.pitchMult),this.triggerSquash(f===2?1.32:1.18,.85,f===2?1.32:1.18),this.vfx.spawnSlash(this.pos.clone().addScaledVector(b,.65),this.yaw,f===2?16767291:this.sword.trailColor,f===2?1.45:1.1),this.pendingAttacks.push({pos:this.pos.clone().addScaledVector(b,1.45),radius:f===2?3.1:2.35,damage:Math.round((f===2?3.5:1.8)*this.getDamageMultiplier()),knockback:f===2?15:8,isStomp:!1,isGroundPound:!1,isSpecial:!1,isFever:this.feverActive,hitStopMs:f===2?35:16})}if(t.specialPressed&&this.dashCooldownTimer<=0){this.dashCooldownTimer=2.6,this.dashActiveTimer=.24;const f=new x(Math.sin(this.yaw),0,Math.cos(this.yaw));this.dashDir.copy(f).multiplyScalar(26),this.sound.playSpecial(),this.onCameraShake?.(.35),this.triggerSquash(1.36,.72,1.36),this.vfx.spawnShockwave(this.pos,this.sword.trailColor,5.8,.36),this.vfx.spawnBurst(this.pos.clone().add(new x(0,1,0)),this.sword.bladeColor,20,9),this.pendingAttacks.push({pos:this.pos.clone().addScaledVector(f,2.2),radius:4.4,damage:Math.round(4.5*this.getDamageMultiplier()),knockback:18,isStomp:!1,isGroundPound:!1,isSpecial:!0,isFever:this.feverActive,hitStopMs:32})}}else this.isSpinning=!1,this.attackHoldTime=0;this.updateVisualRig(e)}updateVisualRig(e){this.squash.lerp(new x(1,1,1),Math.min(1,e*13)),this.rig.root.position.copy(this.pos),this.rig.root.rotation.y=this.isSpinning?this.elapsed*24:this.yaw,this.rig.bodyGroup.visible=this.invulnTimer<=0||Math.floor(this.invulnTimer*18)%2===0,this.flipSpin>0?(this.flipSpin=Math.max(0,this.flipSpin-e*18),this.rig.bodyGroup.rotation.x=this.flipSpin):this.rig.bodyGroup.rotation.x=0;const t=Math.hypot(this.vel.x,this.vel.z);this.grounded&&t>.6?(this.runCycle+=e*(9+t*.65),this.rig.bodyGroup.position.y=Math.abs(Math.sin(this.runCycle))*.14,this.rig.leftFoot.position.z=Math.sin(this.runCycle)*.28,this.rig.rightFoot.position.z=-Math.sin(this.runCycle)*.28,this.rig.leftArm.rotation.x=-Math.sin(this.runCycle)*.65,this.rig.rightArm.rotation.x=this.swordSwingTimer>0?-2.2+this.swordSwingTimer*6:Math.sin(this.runCycle)*.65):(this.rig.bodyGroup.position.y=Math.sin(this.elapsed*4.2)*.04,this.rig.leftFoot.position.z=Ce.lerp(this.rig.leftFoot.position.z,0,e*10),this.rig.rightFoot.position.z=Ce.lerp(this.rig.rightFoot.position.z,0,e*10),this.rig.leftArm.rotation.x=this.grounded?0:-.8,this.rig.rightArm.rotation.x=this.swordSwingTimer>0?-2.1:this.grounded?0:-.8),this.rig.bodyGroup.scale.copy(this.squash),this.rig.auraRing&&(this.rig.auraRing.rotation.y+=e*2.1),this.rig.backSpin&&(this.rig.backSpin.rotation.z+=e*1.9),qm(this.rig.root,this.elapsed,this.feverActive||this.skin.rarity==="supreme")}}const _n={top:2264575,mid:8378623,bottom:16774089,stars:.08,galaxy:0,aurora:0},Ns={top:1443103,mid:6033712,bottom:12066104,stars:.55,galaxy:.15,aurora:0},nl={top:3902719,mid:16765542,bottom:16775372,stars:.35,galaxy:0,aurora:.35},La={top:721690,mid:3869501,bottom:16719698,stars:1,galaxy:.85,aurora:.25},kn=[{id:"pradera",index:1,name:"Pradera Pop",subtitle:"Setas Trampolín y Slimes Bouncy",icon:"🍄",cssColor:"#4be064",accentColor:4972644,secondaryColor:16767291,fenceColor:14260827,groundTex:"grass",enemyType:"slime",bossName:"Rey Gelatinón",bossTitle:"Monarca Rebotón",bossType:"gelatinon",sky:{top:2528511,mid:8378623,bottom:16774084,stars:0,galaxy:0,aurora:0},fogColor:10281727,levelPrismReward:22,bossPrismReward:45,coinReward:160},{id:"bahia",index:2,name:"Bahía Splash",subtitle:"Muelles, Patos Gigantes y Géiseres",icon:"🦆",cssColor:"#25d9e8",accentColor:2480616,secondaryColor:16769090,fenceColor:16733291,groundTex:"wood",enemyType:"crab",bossName:"Capitán Pinza",bossTitle:"Terror de los Muelles",bossType:"pinza",sky:{top:35046,mid:5434367,bottom:14286840,stars:0,galaxy:0,aurora:0},fogColor:8384767,levelPrismReward:25,bossPrismReward:50,coinReward:190},{id:"fabrica",index:3,name:"Fábrica Neón",subtitle:"Cintas Turbo, Láseres y Pinball",icon:"⚡",cssColor:"#b94bff",accentColor:12143615,secondaryColor:4125439,fenceColor:4125439,groundTex:"neon",enemyType:"drone",bossName:"Mega-Bot Disco",bossTitle:"DJ Láser Galáctico",bossType:"megabot",sky:{top:723492,mid:2430034,bottom:5839994,stars:.75,galaxy:.15,aurora:0},fogColor:2430282,levelPrismReward:28,bossPrismReward:55,coinReward:220},{id:"dunas",index:4,name:"Dunas Doradas",subtitle:"Rampas Turbo, Pirámides y Oasis",icon:"☀️",cssColor:"#ffaa24",accentColor:16755236,secondaryColor:2876372,fenceColor:15119196,groundTex:"sand",enemyType:"beetle",bossName:"Faraón Chispas",bossTitle:"Embestida de las Arenas",bossType:"faraon",sky:{top:15425064,mid:16757575,bottom:16773299,stars:.1,galaxy:0,aurora:0},fogColor:16765568,levelPrismReward:32,bossPrismReward:60,coinReward:250},{id:"cumbre",index:5,name:"Cumbre Helada",subtitle:"Hielo Deslizante y Auroras Boreales",icon:"❄️",cssColor:"#66e6ff",accentColor:6743807,secondaryColor:10915071,fenceColor:10089215,groundTex:"ice",enemyType:"penguin",bossName:"Yeti Prisma",bossTitle:"Titán de Cristal",bossType:"yeti",sky:{top:728909,mid:1985162,bottom:9169407,stars:.85,galaxy:0,aurora:1},fogColor:6012134,levelPrismReward:36,bossPrismReward:68,coinReward:280},{id:"galaxia",index:6,name:"Galaxia Dulce",subtitle:"Baja Gravedad y Puentes Arcoíris",icon:"🌌",cssColor:"#ff52d9",accentColor:16732889,secondaryColor:5439472,fenceColor:16747744,groundTex:"candy",enemyType:"star",bossName:"Emperador Nova",bossTitle:"Soberano Estelar",bossType:"nova",sky:{top:1640770,mid:4986752,bottom:16737996,stars:1,galaxy:.85,aurora:.35},fogColor:3872870,levelPrismReward:42,bossPrismReward:95,coinReward:340}];function ns(a){return kn.find(e=>e.id===a)??kn[0]}class d0{group=new be;platforms=[];solidColliders=[];interactables=[];state="normal";lookUpAtSky=!1;skinsDomeCapsules=[];swordTowerBlades=[];footstepRings=[];onlineGlobe=null;fountainFoam=null;fountainJets=[];portalRings=[];clouds=[];balloons=[];npcs=[];pipMesh=null;pipPos=new x(-4.5,0,9.5);elapsed=0;cb;constructor(e){this.cb=e}build(e){this.clear(),this.state=e.data.plazaState;const t=this.state==="infected",i=this.state==="golden",n=ri("plaza",16,16),s=t?4535636:i?16773299:16777215,o=new M(new ie(42,40.5,2.6,64),G({color:s,map:n,roughness:.34}));o.position.y=-1.3,this.group.add(o);const r=G({color:t?7021120:i?16766784:8448255,roughness:.3}),l=new M(new xe(8.5,.06,66),r);l.position.y=.02,this.group.add(l);const c=new M(new Ui(6.2,11.2,48),r);c.rotation.x=-Math.PI/2,c.position.y=.03,this.group.add(c);const h=new M(new Ie(41.8,.8,12,80),G({color:t?16722765:16765499,roughness:.2}));h.rotation.x=Math.PI/2,this.group.add(h);const d=new M(new Ne(40,20,22),G({color:t?2693686:i?16758820:6216040,roughness:.48}));d.rotation.x=Math.PI,d.position.y=-12.6,this.group.add(d),this.platforms.push({id:"plaza_floor",minX:-40.5,maxX:40.5,minY:-2.6,maxY:0,minZ:-40.5,maxZ:40.5,kind:"solid"}),this.buildGrandFountain(e,t,i),this.buildCenterBenches();const u=31.5,p=[-2.28,-2,-1.72,-1.42,-1.14,-.86];kn.forEach((g,y)=>{const m=p[y],f=Math.cos(m)*u,b=Math.sin(m)*u,A=e.data.worldProgress[g.id],_=e.getWorldMedalsCount(g.id),I=A.bossDefeated;this.buildWorldPortal(f,b,-m-Math.PI/2,g.accentColor,g.secondaryColor,I,_),this.interactables.push({id:`portal_${g.id}`,icon:g.icon,label:`${g.icon} ${g.name.toUpperCase()}`,sublabel:I?`✨ Desinfectado · 🏅 ${_}/27`:`☣️ Infectado · 🏅 ${_}/27`,color:I?"#4df2ff":"#b94bff",pos:new x(f,1.8,b),radius:3.9,action:()=>this.cb.onOpenWorldMap(g.id)})}),this.buildOnlinePortal(new x(24,0,-12)),this.buildBugArenaPortal(new x(-24,0,-12),e.data.storyCompleted),(e.areAllSixWorldsDisinfected()||t||e.data.storyCompleted)&&this.buildFinalBossPortal(new x(0,0,-21),e.data.storyCompleted),this.buildSkinsMachine(new x(-16,0,20),t),this.buildSwordsMachine(new x(-4.5,0,22),t),this.buildFootstepsMachine(new x(6.5,0,22),t),this.buildHatWardrobeBuilding(new x(18.5,0,19)),this.buildDecorations(t,i),this.pipMesh=Go(t),this.pipPos.set(-4.5,0,9.5),this.pipMesh.position.copy(this.pipPos),this.group.add(this.pipMesh),this.solidColliders.push({id:"pip_npc",x:this.pipPos.x,z:this.pipPos.z,radius:.75,minY:0,maxY:2}),this.interactables.push({id:"talk_pip",icon:"🤖",label:"💬 HABLAR CON PIP",sublabel:"Guía del Orbverse",color:"#3ef2ff",pos:this.pipPos.clone().add(new x(0,1.2,0)),radius:3.2,action:()=>this.cb.onTalkPip()}),this.populateNPCs(e)}buildGrandFountain(e,t,i){const n=new be,s=new M(new ie(5.6,6.2,.45,36),G({color:i?16766784:16774624,roughness:.25}));s.position.y=.22,n.add(s);const o=new M(new ie(4.6,4.9,1.05,32),G({color:t?3875917:16777215,roughness:.2}));o.position.y=.72,n.add(o);const r=new M(new ie(4.15,4.15,.86,28),G({color:t?10036479:3008767,roughness:.08,emissive:t?7017676:54527,emissiveIntensity:.3}));r.position.y=.84,n.add(r);const l=new M(new ie(.85,1.25,3.6,16),G({color:16765499,metalness:.55,roughness:.16}));if(l.position.y=2.1,n.add(l),i){const d=Nn(Ni(e.data.victorySkinId),5,is(e.data.victorySwordId)),u=G({color:16769126,metalness:.86,roughness:.12,emissive:16757504,emissiveIntensity:.22});d.root.traverse(p=>{p instanceof M&&(p.material=u)}),d.root.scale.setScalar(2.15),d.root.position.y=3.8,n.add(d.root)}else{const d=new M(new fe(1.15,20,16),G({color:t?16720983:5108479,emissive:t?16720983:4125439,emissiveIntensity:.5}));d.position.y=4.9;const u=new M(new Ie(1.75,.16,10,28),G({color:16766784,metalness:.72}));u.rotation.x=1.15,u.position.y=4.9,n.add(d,u)}const c=G({color:10221311,transparent:!0,opacity:.72,emissive:4125439,emissiveIntensity:.35});for(let d=0;d<4;d++){const u=d/4*Math.PI*2,p=new M(new ie(.18,.32,2.2,8),c);p.position.set(Math.cos(u)*2.5,1.9,Math.sin(u)*2.5),this.fountainJets.push(p),n.add(p)}const h=new M(new Ie(2.6,.24,8,28),G({color:16777215}));h.rotation.x=Math.PI/2,h.position.y=1.28,n.add(h),this.fountainFoam=h,this.group.add(n),this.solidColliders.push({id:"grand_fountain",x:0,z:0,radius:5.4,minY:0,maxY:6.5})}buildCenterBenches(){const e=G({color:14256714,roughness:.3}),t=G({color:3880281,roughness:.3});[.55,1.57,2.59,-.55,-2.59].forEach((n,s)=>{const o=Math.cos(n)*9.8,r=Math.sin(n)*9.8,l=new be;l.position.set(o,0,r),l.rotation.y=-n+Math.PI/2;const c=new M(new xe(2.6,.28,.9),e);c.position.y=.65;const h=new M(new xe(2.6,.72,.2),e);h.position.set(0,1.05,-.36);const d=new M(new xe(.24,.65,.8),t);d.position.set(-1,.32,0);const u=d.clone();u.position.x=1,l.add(c,h,d,u),this.group.add(l),this.solidColliders.push({id:`bench_${s}`,x:o,z:r,radius:1.35,minY:0,maxY:1.5})})}buildHatWardrobeBuilding(e){const t=new be;t.position.copy(e),t.rotation.y=-.32;const i=new M(new ie(3.5,3.8,3.8,12),G({color:16741816,roughness:.2}));i.position.y=1.9,t.add(i);const n=new M(new xe(1.75,2.5,.45),G({color:16773273,emissive:16766011,emissiveIntensity:.55}));n.position.set(0,1.25,-3.55),t.add(n);const s=new M(new xe(2.4,.08,2.4),G({color:4125439}));s.position.set(0,.04,-4.9),t.add(s);const o=new M(new ie(5.1,5.1,.45,28),G({color:4931071,roughness:.16}));o.position.y=3.95,t.add(o);const r=new M(new ie(3.35,3.35,.72,24),G({color:16766784,emissive:16755200,emissiveIntensity:.25}));r.position.y=4.45,t.add(r);const l=new M(new ie(3.7,3.1,3.2,24),G({color:4931071,roughness:.16}));l.position.y=6.2,t.add(l);const c=new M(new ot(.7,0),G({color:16770125,emissive:16758820,emissiveIntensity:.55}));c.position.set(0,4.7,-3.45),t.add(c),this.group.add(t),this.solidColliders.push({id:"hat_wardrobe_building",x:e.x,z:e.z,radius:4.1,minY:0,maxY:8.5}),this.interactables.push({id:"hat_wardrobe",icon:"🎩",label:"🎩 VESTIDOR 3D",sublabel:"150 Skins · 100 Espadas · 50 Pisadas",color:"#ff75b8",pos:e.clone().add(new x(-1.2,1.5,-4.2)),radius:4.8,action:()=>this.cb.onOpenWardrobe()})}buildSkinsMachine(e,t){const i=new be;i.position.copy(e);const n=new M(new ie(2.9,3.2,.5,24),G({color:5108479}));n.position.y=.25;const s=new M(new ie(2,2.35,2.2,20),G({color:t?8202568:16728699}));s.position.y=1.55;const o=new M(new fe(2.3,24,18),new Un({color:14678271,roughness:.08,transparent:!0,opacity:.36}));o.position.y=4.25,i.add(n,s,o);const r=[10135746,2858495,12143615,16761902,61695,16732120],l=new fe(.38,10,8);for(let h=0;h<14;h++){const d=new M(l,G({color:r[h%r.length],emissive:r[h%r.length],emissiveIntensity:.25})),u=h/14*Math.PI*2,p=.55+h%3*.48,g=3.2+Math.floor(h/5)*.72;d.position.set(Math.cos(u)*p,g,Math.sin(u)*p),d.userData={baseAngle:u,radius:p,baseY:g,phase:h*.7},this.skinsDomeCapsules.push(d),i.add(d)}const c=new M(new ot(.8,0),G({color:5108479,emissive:58879,emissiveIntensity:.6}));c.position.y=6.95,i.add(c),this.group.add(i),this.solidColliders.push({id:"machine_skins",x:e.x,z:e.z,radius:3.1,minY:0,maxY:7.5}),this.interactables.push({id:"gacha_skins",icon:"🎭💎",label:"🎭💎",color:"#4df2ff",pos:e.clone().add(new x(0,1.8,0)),radius:5.2,zeroText:!0,action:()=>this.cb.onOpenGacha("skins")})}buildSwordsMachine(e,t){const i=new be;i.position.copy(e);const n=new M(new ie(2.8,3.1,.5,8),G({color:16766784}));n.position.y=.25;const s=new M(new ie(1.85,2.3,2.2,8),G({color:t?2892869:4931071}));s.position.y=1.55;const o=new M(new ie(2,2,3.5,16),new Un({color:16774604,roughness:.08,transparent:!0,opacity:.3}));o.position.y=4.35,i.add(n,s,o),[Yt[18],Yt[40],Yt[75],Yt[99]].forEach((l,c)=>{const h=zo(l),d=c/4*Math.PI*2;h.position.set(Math.cos(d)*.92,3.6,Math.sin(d)*.92),h.scale.setScalar(1.15),this.swordTowerBlades.push(h),i.add(h)}),this.group.add(i),this.solidColliders.push({id:"machine_swords",x:e.x,z:e.z,radius:3,minY:0,maxY:6.5}),this.interactables.push({id:"gacha_swords",icon:"⚔️🪙",label:"⚔️🪙",color:"#ffd740",pos:e.clone().add(new x(0,1.8,0)),radius:5.2,zeroText:!0,action:()=>this.cb.onOpenGacha("swords")})}buildFootstepsMachine(e,t){const i=new be;i.position.copy(e);const n=new M(new ie(2.7,3,.5,24),G({color:16766784}));n.position.y=.25;const s=new M(new ie(1.45,1.9,2.1,18),G({color:t?3877460:3007344}));s.position.y=1.5,i.add(n,s);const o=[16732120,4125439,16770125];for(let r=0;r<3;r++){const l=new M(new Ie(1.45+r*.32,.14,8,24),G({color:o[r],emissive:o[r],emissiveIntensity:.45}));l.rotation.x=Math.PI/2,l.position.y=3+r*.85,this.footstepRings.push(l),i.add(l)}this.group.add(i),this.solidColliders.push({id:"machine_footsteps",x:e.x,z:e.z,radius:2.95,minY:0,maxY:6.2}),this.interactables.push({id:"gacha_footsteps",icon:"👣🪙",label:"👣🪙",color:"#2de370",pos:e.clone().add(new x(0,1.8,0)),radius:5.2,zeroText:!0,action:()=>this.cb.onOpenGacha("footsteps")})}buildOnlinePortal(e){const t=new be;t.position.copy(e),t.rotation.y=-.7;const i=new M(new ie(3,3.3,.42,24),G({color:55807}));i.position.y=.21;const n=new M(new Ie(2.7,.32,12,32),G({color:4125439,emissive:58879,emissiveIntensity:.65}));n.position.y=2.95;const s=new M(new $s(1.1,1),G({color:5439472,emissive:2395391,emissiveIntensity:.5,flatShading:!0}));s.position.y=2.95,t.add(i,n,s),this.onlineGlobe=s,this.group.add(t),this.solidColliders.push({id:"online_portal",x:e.x,z:e.z,radius:2.4,minY:0,maxY:5.5}),this.interactables.push({id:"portal_online",icon:"🌐",label:"🌐 PLAZA ONLINE",sublabel:"Salas · Parkour · Minijuegos · PvP",color:"#00f0ff",pos:e.clone().add(new x(0,1.8,0)),radius:4.8,action:()=>this.cb.onOpenOnline()})}buildBugArenaPortal(e,t){const i=new be;i.position.copy(e),i.rotation.y=.7;const n=t?16739866:6055037,s=new M(new ie(3,3.3,.42,20),G({color:n}));s.position.y=.21;const o=new M(new Ie(2.65,.34,10,24),G({color:n,emissive:t?16726810:2238008,emissiveIntensity:t?.6:.1}));o.position.y=2.9;for(let r=-1;r<=1;r++){const l=new M(new Ne(.28,1.4,4),G({color:t?16770125:9345973,emissive:t?16746522:0,emissiveIntensity:.4}));l.position.set(r*.9,5.4,0),l.rotation.z=-r*.25,i.add(l)}i.add(s,o),this.group.add(i),this.solidColliders.push({id:"bug_arena_portal",x:e.x,z:e.z,radius:2.4,minY:0,maxY:5.5}),this.interactables.push({id:"portal_bug_arena",icon:t?"🐛":"🔒",label:t?"🐛 ARENA DE BICHOS":"🔒 ARENA DE BICHOS",sublabel:t?"Oleadas · Subir Nivel · Mejoras PvP":"Completa el Modo Historia para desbloquear",color:t?"#ff6e1a":"#8e9bb5",pos:e.clone().add(new x(0,1.8,0)),radius:4.8,action:()=>this.cb.onEnterBugArena()})}buildFinalBossPortal(e,t){const i=new be;i.position.copy(e);const n=t?16766784:16719698,s=new M(new Ie(3.2,.42,12,32),G({color:n,emissive:n,emissiveIntensity:.78}));s.position.y=3.5;const o=new M(new Di(2.85,24),new qe({color:t?16771189:2820669,transparent:!0,opacity:.78,side:vt}));o.position.y=3.5,i.add(s,o),this.group.add(i),this.solidColliders.push({id:"final_boss_portal",x:e.x,z:e.z,radius:2.3,minY:0,maxY:6.5}),this.interactables.push({id:"portal_final_boss",icon:"⚔️",label:t?"👑 REVIVIR NULIFICADOR (3 FASES)":"🔥 TRONO DEL NULIFICADOR (3 FASES)",sublabel:"Batalla Final · Trono -> Plaza -> Universo",color:t?"#ffd740":"#ff2457",pos:e.clone().add(new x(0,2,0)),radius:5,action:()=>this.cb.onStartFinalBoss()})}buildWorldPortal(e,t,i,n,s,o,r){const l=new be;l.position.set(e,0,t),l.rotation.y=i;const c=o?4125439:8069026,h=o?s:2951758,d=new M(new ie(2.5,2.8,.38,20),G({color:n}));d.position.y=.19;const u=new M(new Ie(2.25,.3,12,28),G({color:c,emissive:c,emissiveIntensity:o?.45:.65}));u.position.y=2.55,this.portalRings.push(u);const p=new M(new Di(1.98,24),new qe({color:h,transparent:!0,opacity:.65,side:vt}));if(p.position.y=2.55,l.add(d,u,p),o){const g=new M(new ot(.58,0),G({color:16766784,metalness:.8,roughness:.12,emissive:16755200,emissiveIntensity:.5}));g.position.y=5.3,l.add(g)}else{const g=G({color:2754629,emissive:12143615,emissiveIntensity:.5});for(let y=0;y<4;y++){const m=y/4*Math.PI*2+.4,f=new M(new Ne(.24,.9,4),g);f.position.set(Math.cos(m)*2.45,2.55+Math.sin(m)*2.45,0),f.rotation.z=m-Math.PI/2,l.add(f)}}for(let g=0;g<3;g++){const y=r>=(g+1)*9,m=new M(new ot(.22,0),G({color:y?16770125:4541798,emissive:y?16755200:0,emissiveIntensity:y?.5:0}));m.position.set((g-1)*.68,4.85,.25),l.add(m)}this.group.add(l),this.solidColliders.push({id:`portal_p_${e.toFixed(0)}_${t.toFixed(0)}`,x:e,z:t,radius:1.45,minY:0,maxY:5.5})}buildDecorations(e,t){for(let n=0;n<12;n++){const s=n/12*Math.PI*2+.22;if(Math.sin(s)>.55&&Math.abs(Math.cos(s))<.6)continue;const o=Math.cos(s)*37.5,r=Math.sin(s)*37.5,l=new be;l.position.set(o,0,r);const c=new M(new ie(.4,.58,2.8,10),G({color:13204290}));c.position.y=1.4;const h=new M(new fe(1.9,14,12),G({color:e?5057103:t?16766784:n%2===0?5431403:16741813}));h.position.y=3.4,l.add(c,h),this.group.add(l),this.solidColliders.push({id:`tree_${n}`,x:o,z:r,radius:.95,minY:0,maxY:4.5})}const i=[16732043,4125439,16765499,12143615];for(let n=0;n<6;n++){const s=new be,o=new M(new fe(3.4,16,14),G({color:i[n%i.length]}));o.scale.set(1,1.22,1);const r=new M(new xe(1.4,1.1,1.4),G({color:13204290}));r.position.y=-4.8,s.add(o,r);const l=n/6*Math.PI*2+.4,c=66+n%2*14,h=18+n%3*6;s.position.set(Math.cos(l)*c,h,Math.sin(l)*c),s.userData={angle:l,dist:c,baseY:h,speed:.022+n*.004},this.balloons.push(s),this.group.add(s)}for(let n=0;n<14;n++){const s=new be,o=G({color:e?4006986:16777215,roughness:.35});for(const[h,d,u,p]of[[0,0,0,1.7],[1.4,-.2,.2,1.2],[-1.4,-.2,-.1,1.25],[.4,.65,0,1.15]]){const g=new M(new fe(p,10,8),o);g.position.set(h,d,u),s.add(g)}const r=n/14*Math.PI*2,l=54+n%3*10,c=10+n%4*4;s.scale.setScalar(1.4+n%3*.45),s.position.set(Math.cos(r)*l,c,Math.sin(r)*l),s.userData={angle:r,dist:l,baseY:c,speed:.03+n%3*.01},this.clouds.push(s),this.group.add(s)}}populateNPCs(e){for(const n of this.npcs)this.group.remove(n.rig.root);this.npcs=[],this.interactables=this.interactables.filter(n=>!n.id.startsWith("npc_swap_"));const t=Object.keys(e.data.skins).filter(n=>n!==e.data.equippedSkin),i=t.length>=6?t.slice(0,10):[...t,"skin_002","skin_003","skin_005","skin_006","skin_047","skin_049"].filter((n,s,o)=>o.indexOf(n)===s&&n!==e.data.equippedSkin).slice(0,8);i.forEach((n,s)=>{const o=Ni(n),r=e.data.skins[n]??1,l=Nn(o,r),c=s/i.length*Math.PI*2+.5,h=13+s%2*3.5,d=new x(Math.cos(c)*h,0,Math.sin(c)*h);l.root.position.copy(d),this.group.add(l.root);const u={skinId:n,rig:l,pos:d.clone(),homePos:d,targetPos:d.clone(),waitTimer:1+Math.random()*2.5,yaw:0,phase:s*.9,onBench:!1};this.npcs.push(u),e.data.skins[n]&&this.interactables.push({id:`npc_swap_${n}`,icon:"⭐",label:`⭐ ${o.name.toUpperCase()}`,sublabel:`Cambiar Skin · ★${r}`,color:"#4df2ff",pos:u.pos,radius:2.5,action:()=>this.cb.onSwapSkin(n)})})}update(e,t){this.elapsed+=e;for(const i of this.skinsDomeCapsules){const n=i.userData,s=n.baseAngle+this.elapsed*.9;i.position.set(Math.cos(s)*n.radius,n.baseY+Math.sin(this.elapsed*3.2+n.phase)*.2,Math.sin(s)*n.radius)}for(const i of this.swordTowerBlades)i.rotation.y+=e*1.8;for(let i=0;i<this.footstepRings.length;i++)this.footstepRings[i].rotation.z+=e*(1.4+i*.4),this.footstepRings[i].position.y=3+i*.85+Math.sin(this.elapsed*3+i)*.14;this.onlineGlobe&&(this.onlineGlobe.rotation.y+=e*1.1),this.fountainFoam&&this.fountainFoam.scale.setScalar(1+Math.sin(this.elapsed*5)*.08);for(let i=0;i<this.fountainJets.length;i++)this.fountainJets[i].scale.y=.85+Math.sin(this.elapsed*6+i*1.5)*.2;for(const i of this.portalRings)i.rotation.z+=e*.9;for(const i of this.clouds){const n=i.userData;n.angle+=n.speed*e,i.position.set(Math.cos(n.angle)*n.dist,n.baseY+Math.sin(this.elapsed+n.angle)*.4,Math.sin(n.angle)*n.dist)}for(const i of this.balloons){const n=i.userData;n.angle+=n.speed*e,i.position.set(Math.cos(n.angle)*n.dist,n.baseY+Math.sin(this.elapsed*.8+n.angle)*1.2,Math.sin(n.angle)*n.dist)}this.pipMesh&&(this.pipMesh.position.y=Math.abs(Math.sin(this.elapsed*4.5))*.24,this.pipMesh.rotation.y=Math.atan2(t.x-this.pipPos.x,t.z-this.pipPos.z));for(const i of this.npcs)if(this.lookUpAtSky)i.rig.headGroup.rotation.x=-.85,i.rig.leftArm.rotation.x=-2.4,i.rig.rightArm.rotation.x=-2.4,i.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*7+i.phase))*.24;else{if(i.rig.headGroup.rotation.x=0,i.pos.distanceTo(t)<4.2)i.yaw=Ce.lerp(i.yaw,Math.atan2(t.x-i.pos.x,t.z-i.pos.z),e*8),i.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*7+i.phase))*.42,i.rig.leftArm.rotation.x=-2.2+Math.sin(this.elapsed*12)*.4,i.rig.rightArm.rotation.x=-2.2-Math.sin(this.elapsed*12)*.4;else{i.waitTimer-=e;const s=i.targetPos.clone().sub(i.pos);if(s.length()>.4)s.normalize(),i.pos.addScaledVector(s,2.2*e),i.yaw=Math.atan2(s.x,s.z),i.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*8+i.phase))*.14,i.rig.leftArm.rotation.x=Math.sin(this.elapsed*8+i.phase)*.5,i.rig.rightArm.rotation.x=-Math.sin(this.elapsed*8+i.phase)*.5;else if(i.waitTimer<=0){i.waitTimer=2+Math.random()*3;const o=Math.random()*Math.PI*2,r=1.5+Math.random()*3.2;i.targetPos.set(Ce.clamp(i.homePos.x+Math.cos(o)*r,-16,16),0,Ce.clamp(i.homePos.z+Math.sin(o)*r,-14,14))}}i.rig.root.position.copy(i.pos),i.rig.root.rotation.y=i.yaw}}getNPCPositions(){return this.npcs.map(e=>e.pos)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.solidColliders=[],this.interactables=[],this.skinsDomeCapsules=[],this.swordTowerBlades=[],this.footstepRings=[],this.portalRings=[],this.fountainJets=[],this.clouds=[],this.balloons=[],this.npcs=[],this.pipMesh=null,this.onlineGlobe=null,this.fountainFoam=null}}class u0{group=new be;platforms=[];fences=[];crates=[];coins=[];spawnPoint=new x(0,.5,6);exitPortalPos=new x(0,2.2,-108);pipMesh=null;triggeredZones=new Set;coinInstanced;gemInstanced;dummy=new yt;exitRing=null;elapsed=0;constructor(e){e.add(this.group);const t=new ie(.45,.45,.14,14);t.rotateX(Math.PI/2),this.coinInstanced=new Pi(t,G({color:16766771,metalness:.65,roughness:.14,emissive:16754176,emissiveIntensity:.25}),80),this.coinInstanced.frustumCulled=!1,this.coinInstanced.count=0,e.add(this.coinInstanced);const i=new ot(.5,0);i.scale(.8,1.35,.8),this.gemInstanced=new Pi(i,G({color:5108479,metalness:.3,roughness:.1,emissive:16732120,emissiveIntensity:.45}),24),this.gemInstanced.frustumCulled=!1,this.gemInstanced.count=0,e.add(this.gemInstanced)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.fences=[],this.crates=[],this.coins=[],this.triggeredZones.clear(),this.pipMesh=null,this.exitRing=null,this.coinInstanced.count=0,this.gemInstanced.count=0}build(e){this.clear(),e.clear();const t=G({color:16777215,map:ri("grass",4,4),roughness:.35}),i=G({color:5108479,roughness:.2}),n=G({color:14260827,roughness:.25});this.addFencedSection("t1",0,0,-2,14,2,22,t,i,n),this.pipMesh=Go(!1),this.pipMesh.position.set(-3.2,0,2),this.group.add(this.pipMesh),this.addLineCoins(0,1,2,-9,6,!1),this.addFencedSection("t2a",0,1.4,-21,10,2,10,t,i,n),this.addFencedSection("t2b",0,3.2,-35,11,2,12,t,i,n),this.addLineCoins(0,2.8,-17,-34,6,!1),this.addFencedSection("t3",0,3.2,-59,15,2,26,t,i,n),this.addCrate(new x(-3,3.2,-52),"coin"),this.addCrate(new x(0,3.2,-52),"gem"),this.addCrate(new x(3,3.2,-52),"coin"),e.spawn("slime",new x(-2.5,3.8,-62),.85,1),e.spawn("slime",new x(2.5,3.8,-66),.85,1),this.addFencedSection("t4",0,2.2,-96,14,2,34,t,i,n),this.addLineCoins(0,3.3,-82,-98,5,!0),this.exitPortalPos.set(0,2.2,-108);const s=new be;s.position.copy(this.exitPortalPos);const o=new M(new ie(3,3.4,.4,24),G({color:16766784}));o.position.y=.2;const r=new M(new Ie(2.6,.34,12,32),G({color:4125439,emissive:4125439,emissiveIntensity:.65}));r.position.y=2.9;const l=new M(new Di(2.3,24),new qe({color:10221311,transparent:!0,opacity:.68,side:vt}));l.position.y=2.9,s.add(o,r,l),this.group.add(s),this.exitRing=r}addFencedSection(e,t,i,n,s,o,r,l,c,h){const d=new M(new xe(s,o,r),l);d.position.set(t,i-o*.5,n);const u=new M(new xe(s+.3,.32,r+.3),c);u.position.set(t,i-.18,n),this.group.add(d,u);const p=t-s*.5,g=t+s*.5,y=n-r*.5,m=n+r*.5;this.platforms.push({id:e,minX:p,maxX:g,minY:i-o,maxY:i,minZ:y,maxZ:m,kind:"solid"});for(const f of[p+.2,g-.2]){this.fences.push({x1:f,z1:y+.3,x2:f,z2:m-.3,baseY:i,height:.62});const b=new M(new xe(.14,.14,r-.6),h);b.position.set(f,i+.44,n),this.group.add(b)}}addCrate(e,t){const i=new M(new xe(1.35,1.35,1.35),G({color:t==="gem"?6484735:16777215,map:ri("crate",1,1)}));i.position.set(e.x,e.y+.68,e.z),this.group.add(i),this.crates.push({id:`tut_c_${this.crates.length}`,pos:e.clone().add(new x(0,.68,0)),radius:.95,mesh:i,broken:!1,kind:t})}addLineCoins(e,t,i,n,s,o){for(let r=0;r<s;r++){const l=s<=1?.5:r/(s-1),c=Ce.lerp(i,n,l);this.coins.push({id:this.coins.length+1,pos:new x(e,t,c),vel:new x,baseY:t,collected:!1,isGem:o,life:999,dynamic:!1,phase:r*.5})}}update(e,t,i){this.elapsed+=e,this.exitRing&&(this.exitRing.rotation.z+=e*1.4),this.pipMesh&&(this.pipMesh.position.y=Math.abs(Math.sin(this.elapsed*4.5))*.25,this.pipMesh.rotation.y=Math.atan2(t.x-this.pipMesh.position.x,t.z-this.pipMesh.position.z));let n=0,s=0;const o=t.clone().add(new x(0,.9,0));for(let r=this.coins.length-1;r>=0;r--){const l=this.coins[r];if(l.pos.distanceTo(o)<2.2&&l.pos.lerp(o,Math.min(1,e*14)),l.pos.distanceTo(o)<1.2){l.collected=!0,i(l),this.coins.splice(r,1);continue}this.dummy.position.set(l.pos.x,l.pos.y+Math.sin(this.elapsed*4+l.phase)*.16,l.pos.z),this.dummy.rotation.set(0,this.elapsed*3.2+l.phase,0),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),l.isGem&&s<24?this.gemInstanced.setMatrixAt(s++,this.dummy.matrix):!l.isGem&&n<80&&this.coinInstanced.setMatrixAt(n++,this.dummy.matrix)}this.coinInstanced.count=n,this.coinInstanced.instanceMatrix.needsUpdate=!0,this.gemInstanced.count=s,this.gemInstanced.instanceMatrix.needsUpdate=!0}}const sl=["slime","crab","drone","beetle","penguin","star"];class p0{group=new be;platforms=[];fences=[];checkpoints=[];crates=[];coins=[];lasers=[];medalMeshes=[];goalCrystal=null;spawnPoint=new x(0,.5,6);activeCheckpointPos=new x(0,.5,6);bossArenaCenter=new x(0,0,-6);coinInstanced;gemInstanced;dummy=new yt;nextCoinId=1;elapsed=0;constructor(e){e.add(this.group);const t=new ie(.45,.45,.14,14);t.rotateX(Math.PI/2),this.coinInstanced=new Pi(t,G({color:16766771,metalness:.65,roughness:.14,emissive:16754176,emissiveIntensity:.25}),480),this.coinInstanced.frustumCulled=!1,this.coinInstanced.count=0,e.add(this.coinInstanced);const i=new ot(.5,0);i.scale(.8,1.35,.8),this.gemInstanced=new Pi(i,G({color:5108479,metalness:.3,roughness:.1,emissive:16732120,emissiveIntensity:.45}),120),this.gemInstanced.frustumCulled=!1,this.gemInstanced.count=0,e.add(this.gemInstanced)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.fences=[],this.checkpoints=[],this.crates=[],this.coins=[],this.lasers=[],this.medalMeshes=[],this.goalCrystal=null,this.coinInstanced.count=0,this.gemInstanced.count=0}spawnDynamicCoins(e,t,i=!1){for(let n=0;n<t;n++){const s=n/Math.max(1,t)*Math.PI*2+Math.random()*.5,o=3.2+Math.random()*4.5;this.coins.push({id:this.nextCoinId++,pos:e.clone().add(new x(0,.5,0)),vel:new x(Math.cos(s)*o,7.5+Math.random()*4.5,Math.sin(s)*o),baseY:e.y+.65,collected:!1,isGem:i,life:16,dynamic:!0,phase:Math.random()*6.28})}}buildWorldLevel(e,t,i,n,s,o=1){this.clear(),i.clear(),n.clear();const r=ns(e),l=ri(r.groundTex,4,4),c=G({color:16777215,map:l,roughness:.36}),h=G({color:r.accentColor,roughness:.24}),d=G({color:r.fenceColor,roughness:.25});if(e==="bahia"){const C=new M(new Qi(420,560),new Un({color:2025200,roughness:.14,transparent:!0,opacity:.85}));C.rotation.x=-Math.PI/2,C.position.set(0,-4,-160),this.group.add(C)}if(t===9){this.spawnPoint.set(0,.5,13),this.activeCheckpointPos.copy(this.spawnPoint),this.bossArenaCenter.set(0,0,-5),this.addBossArenaPlatform(this.bossArenaCenter,20,c,h),this.addCrate(new x(-12,0,2),"heart"),this.addCrate(new x(12,0,2),"heart"),this.addCrate(new x(0,0,10),"gem"),n.spawnBoss(r,this.bossArenaCenter),o>1&&(n.maxHp=Math.round(n.maxHp*o),n.hp=n.maxHp);return}const u=r.index*31+t*17,p=4+Math.floor(t/3),g=(1+t*.18+(r.index-1)*.15)*o,y=sl[(r.index+t)%sl.length];this.spawnPoint.set(0,.5,6),this.activeCheckpointPos.copy(this.spawnPoint),this.addFencedPlatform("start",0,0,-3,16,2,22,"solid",c,h,d,{left:!0,right:!0,back:!0}),this.addCoinArc(0,1,2,0,1,-11,7),this.addCrate(new x(-4.5,0,-6),"coin"),this.addCrate(new x(4.5,0,-6),"coin"),i.spawn(r.enemyType,new x(-3,.5,-8),g,1),i.spawn(r.enemyType,new x(3,.5,-11),g,1);let m=0,f=0,b=-14,A=0;const _=this.getBiomePlatformKind(e);for(let C=0;C<p;C++){const L=(u+C*7)%3-1,U=24+C%2*6,T=b-U*.5-2,v=m+L*7.5,D=f+(C%2===0?1.6:.4);C%2===1?(this.addMovingPlatform(`mv_${C}`,(m+v)*.5,f+.6,b-7,8,1.4,8,new x(1,0,0),4.2+t*.25,1.35+t*.1,c,h),this.addBouncePad(v,f+.2,b-17,e==="bahia"?"geyser":"bounce",22)):(this.addFencedPlatform(`br_${C}`,(m+v)*.5,f+.6,T,11,1.8,U,_,c,h,d,{left:!0,right:!0},_==="conveyor"?{conveyorDir:new pe(0,-(4.5+t*.4))}:_==="boost"?{boostDir:new pe(0,-1)}:void 0),(e==="fabrica"||t>=4&&C%2===0)&&this.addRotatingLaser(new x((m+v)*.5,f+1.5,T),5,1.2+t*.14),this.addCoinArc((m+v)*.5,f+1.9,b-5,(m+v)*.5,f+1.9,b-U+2,8),i.spawn(r.enemyType,new x((m+v)*.5-2.4,f+1.2,T+4),g,1),i.spawn(y,new x((m+v)*.5+2.4,f+1.2,T-4),g,1));const z=b-U-16,H=16+C%2*3,Y=22;this.addFencedPlatform(`ar_${C}`,v,D,z,H,2,Y,C%3===2&&e==="cumbre"?"ice":"solid",c,h,d,{left:!0,right:!0}),(C===0||C===2||C===4)&&this.addCheckpoint(`cp_${C}`,new x(v,D,z+7)),this.addCrate(new x(v-5.5,D,z),C%2===0?"heart":"coin"),this.addCrate(new x(v+5.5,D,z),C===1?"gem":"coin");const S=3+Math.min(3,Math.floor(t/3));for(let O=0;O<S;O++){const V=v+(O-(S-1)/2)*3.2,te=z-2-O%2*4,de=O%2===0?r.enemyType:y;i.spawn(de,new x(V,D+.6,te),g,1)}if(t>=4&&C===p-1&&i.spawn(r.enemyType,new x(v,D+.8,z-5),g*2.2,1.75),A<3&&(C===0||C===1||C===p-1)){const O=A%2===0?-1:1,V=v+O*(H*.5+8.5),te=D+2.4;this.addBouncePad(v+O*(H*.5-2.2),D,z,"bounce",19.5),this.addFencedPlatform(`med_p_${A}`,V,te,z,7,1.5,7,"solid",c,h,d,{left:O<0,right:O>0,front:!0,back:!0}),s[A]||this.addMedal(A,new x(V,te+1.5,z)),A++}const P=new M(e==="dunas"?new Ne(4.5,6.8,4):new fe(2.8,12,10),G({color:C%2===0?r.accentColor:r.secondaryColor,roughness:.3}));P.position.set(v+(C%2===0?18:-18),D+2,z),this.group.add(P),m=v,f=D,b=z-Y*.5}const I=b-16;this.addFencedPlatform("goal_plat",m,f+.5,I,18,2.2,22,"solid",c,h,d,{left:!0,right:!0,front:!0}),this.spawnGoalCrystal(new x(m,f+.5,I-3))}getBiomePlatformKind(e){return e==="fabrica"?"conveyor":e==="dunas"?"boost":e==="cumbre"?"ice":e==="galaxia"?"lowgrav":"solid"}addFencedPlatform(e,t,i,n,s,o,r,l,c,h,d,u,p){const g=new be,y=new M(new xe(s,o,r),c);y.position.set(t,i-o*.5,n);const m=new M(new xe(s+.35,.32,r+.35),h);m.position.set(t,i-.18,n),g.add(y,m),this.group.add(g);const f=t-s*.5,b=t+s*.5,A=n-r*.5,_=n+r*.5;this.platforms.push({id:e,minX:f,maxX:b,minY:i-o,maxY:i,minZ:A,maxZ:_,kind:l,mesh:g,...p});const I=(C,L,U,T)=>{this.fences.push({x1:C,z1:L,x2:U,z2:T,baseY:i,height:.62});const v=Math.hypot(U-C,T-L),D=new M(new xe(.14,.14,v),d);D.position.set((C+U)*.5,i+.44,(L+T)*.5),D.rotation.y=Math.atan2(U-C,T-L),this.group.add(D);const z=Math.max(2,Math.floor(v/3.8)),H=new ie(.11,.12,.62,6);for(let Y=0;Y<=z;Y++){const S=Y/z,P=new M(H,d);P.position.set(Ce.lerp(C,U,S),i+.31,Ce.lerp(L,T,S)),this.group.add(P)}};u.left&&I(f+.2,A+.3,f+.2,_-.3),u.right&&I(b-.2,A+.3,b-.2,_-.3),u.front&&I(f+.3,A+.2,b-.3,A+.2),u.back&&I(f+.3,_-.2,b-.3,_-.2)}addCheckpoint(e,t){const i=new be;i.position.copy(t);const n=new M(new ie(.1,.12,3.4,8),G({color:16777215}));n.position.y=1.7;const s=new M(new xe(1.3,.8,.12),G({color:16728683,emissive:16722773,emissiveIntensity:.2}));s.position.set(.68,2.8,0),i.add(n,s),this.group.add(i),this.checkpoints.push({id:e,pos:t.clone(),activated:!1,mesh:i,flagMesh:s})}spawnGoalCrystal(e){const t=new be;t.position.set(e.x,e.y+1.8,e.z);const i=new M(new ot(1.45,0),G({color:16770125,metalness:.6,roughness:.1,emissive:16755200,emissiveIntensity:.65}));i.scale.set(1,1.45,1);const n=new M(new Ie(2.1,.16,8,28),G({color:4125439,emissive:4125439,emissiveIntensity:.5}));t.add(i,n),this.group.add(t),this.goalCrystal={mesh:t,pos:e.clone(),active:!0,reached:!1}}addBossArenaPlatform(e,t,i,n){const s=new M(new ie(t,t-.8,2.2,36),i);s.position.set(e.x,e.y-1.1,e.z);const o=new M(new Ie(t,.45,10,48),n);o.rotation.x=Math.PI/2,o.position.set(e.x,e.y-.05,e.z),this.group.add(s,o),this.platforms.push({id:"boss_arena",minX:e.x-t+.6,maxX:e.x+t-.6,minY:e.y-2.2,maxY:e.y,minZ:e.z-t+.6,maxZ:e.z+t-.6,kind:"solid"})}addMovingPlatform(e,t,i,n,s,o,r,l,c,h,d,u){const p=new be,g=new M(new xe(s,o,r),d);g.position.y=-o*.5;const y=new M(new xe(s+.3,.3,r+.3),u);y.position.y=-.15,p.add(g,y),p.position.set(t,i,n),this.group.add(p),this.platforms.push({id:e,minX:t-s*.5,maxX:t+s*.5,minY:i-o,maxY:i,minZ:n-r*.5,maxZ:n+r*.5,kind:"moving",mesh:p,moveOrigin:new x(t,i,n),moveAxis:l,moveAmp:c,moveSpeed:h,movePhase:0,lastDelta:new x})}addBouncePad(e,t,i,n,s){const o=new be;if(o.position.set(e,t,i),n==="geyser"){const r=new M(new ie(1.4,1.8,2.4,16),G({color:5436159,transparent:!0,opacity:.78,emissive:4125439,emissiveIntensity:.35}));r.position.y=1.2,o.add(r)}else{const r=new M(new ie(.65,.85,.9,12),G({color:16774102}));r.position.y=.45;const l=new M(new ie(1.9,2,.7,20),G({color:16777215,map:ri("mushroom",2,2),roughness:.16}));l.position.y=1.1,o.add(r,l)}this.group.add(o),this.platforms.push({id:`pad_${e}_${i}`,minX:e-2,maxX:e+2,minY:t,maxY:t+1.5,minZ:i-2,maxZ:i+2,kind:n,bounceForce:s,mesh:o})}addRotatingLaser(e,t,i){const n=new be;n.position.copy(e),n.add(new M(new ie(.55,.65,.9,12),G({color:2761794})));const s=new M(new ie(.18,.18,t*2,10),new qe({color:16722797}));s.rotation.z=Math.PI/2,n.add(s),this.group.add(n),this.lasers.push({pivot:n,origin:e.clone(),length:t,speed:i,angle:0})}addCrate(e,t){const i=new M(new xe(1.35,1.35,1.35),G({color:t==="heart"?16739229:t==="gem"?6484735:16777215,map:ri("crate",1,1)}));i.position.set(e.x,e.y+.68,e.z),this.group.add(i),this.crates.push({id:`crate_${this.crates.length}`,pos:e.clone().add(new x(0,.68,0)),radius:.95,mesh:i,broken:!1,kind:t})}addCoinArc(e,t,i,n,s,o,r){for(let l=0;l<r;l++){const c=r<=1?.5:l/(r-1),h=Ce.lerp(e,n,c),d=Ce.lerp(i,o,c),u=Ce.lerp(t,s,c)+Math.sin(c*Math.PI)*1.1;this.coins.push({id:this.nextCoinId++,pos:new x(h,u,d),vel:new x,baseY:u,collected:!1,isGem:!1,life:999,dynamic:!1,phase:l*.45})}}addMedal(e,t){const i=new M(new ot(.98,0),G({color:16770125,metalness:.72,roughness:.1,emissive:16755200,emissiveIntensity:.55}));i.scale.set(1.15,1.15,.48),i.position.copy(t),i.userData.medalIndex=e,this.group.add(i),this.medalMeshes.push(i),this.coins.push({id:this.nextCoinId++,pos:t.clone(),vel:new x,baseY:t.y,collected:!1,isGem:!1,isBigStar:!0,medalIndex:e,life:999,dynamic:!1,phase:e})}update(e,t,i,n,s,o){this.elapsed+=e;for(const h of this.platforms)if(h.kind==="moving"&&h.moveOrigin&&h.moveAxis&&h.mesh){h.movePhase=(h.movePhase??0)+e*(h.moveSpeed??1.5);const d=h.mesh.position.x,u=h.mesh.position.y,p=h.mesh.position.z,g=Math.sin(h.movePhase)*(h.moveAmp??3),y=h.moveOrigin.x+h.moveAxis.x*g,m=h.moveOrigin.y+h.moveAxis.y*g,f=h.moveOrigin.z+h.moveAxis.z*g,b=y-d,A=m-u,_=f-p;h.mesh.position.set(y,m,f),h.minX+=b,h.maxX+=b,h.minY+=A,h.maxY+=A,h.minZ+=_,h.maxZ+=_,h.lastDelta&&h.lastDelta.set(b,A,_)}else(h.kind==="bounce"||h.kind==="geyser")&&h.mesh&&h.mesh.scale.lerp(new x(1,1,1),Math.min(1,e*10));for(const h of this.checkpoints)!h.activated&&t.distanceTo(h.pos)<3.6&&(h.activated=!0,this.activeCheckpointPos.copy(h.pos).add(new x(0,1,0)),h.flagMesh.material.color.setHex(4972644),h.flagMesh.material.emissive.setHex(3007344),h.mesh.scale.set(1.25,1.25,1.25),o?.(h)),h.activated&&h.mesh.scale.lerp(new x(1,1,1),Math.min(1,e*8));for(const h of this.lasers){h.angle+=h.speed*e,h.pivot.rotation.y=h.angle;const d=t.clone().sub(h.origin);if(Math.abs(d.y)<1.1){const u=Math.cos(-h.angle),p=Math.sin(-h.angle);Math.abs(d.x*u+d.z*p)<h.length&&Math.abs(-d.x*p+d.z*u)<.72&&s(h.origin)}}this.goalCrystal&&this.goalCrystal.active&&(this.goalCrystal.mesh.rotation.y+=e*1.8,this.goalCrystal.mesh.position.y=this.goalCrystal.pos.y+1.8+Math.sin(this.elapsed*3)*.28);for(const h of this.medalMeshes)h.rotation.y+=e*2.4;let r=0,l=0;const c=new x(t.x,t.y+.9,t.z);for(let h=this.coins.length-1;h>=0;h--){const d=this.coins[h];if(d.collected){this.coins.splice(h,1);continue}if(d.dynamic&&(d.life-=e,d.vel.y-=24*e,d.pos.addScaledVector(d.vel,e),d.pos.y<d.baseY&&(d.pos.y=d.baseY,d.vel.y=Math.abs(d.vel.y)*.42,d.vel.x*=.72,d.vel.z*=.72),d.life<=0)){this.coins.splice(h,1);continue}const u=d.pos.distanceTo(c);if(!d.isBigStar&&u<i&&d.pos.lerp(c,Math.min(1,e*14)),u<(d.isBigStar?1.6:1.15)){if(d.collected=!0,d.isBigStar&&d.medalIndex!==void 0){const g=this.medalMeshes.find(y=>y.userData.medalIndex===d.medalIndex);g&&(g.visible=!1)}n(d),this.coins.splice(h,1);continue}if(d.isBigStar)continue;const p=d.dynamic?0:Math.sin(this.elapsed*4+d.phase)*.16;this.dummy.position.set(d.pos.x,d.pos.y+p,d.pos.z),this.dummy.rotation.set(0,this.elapsed*3.4+d.phase,0),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),d.isGem&&l<120?this.gemInstanced.setMatrixAt(l++,this.dummy.matrix):!d.isGem&&r<480&&this.coinInstanced.setMatrixAt(r++,this.dummy.matrix)}this.coinInstanced.count=r,this.coinInstanced.instanceMatrix.needsUpdate=!0,this.gemInstanced.count=l,this.gemInstanced.instanceMatrix.needsUpdate=!0}}const Ia={slime:{main:5439354,acc:16767291},crab:{main:16726876,acc:16767291},drone:{main:3877990,acc:16727512},beetle:{main:16752410,acc:4125439},penguin:{main:2981375,acc:16754217},star:{main:16732889,acc:16771149}};class f0{group=new be;enemies=[];nextId=1;vfx;sound;onEnemyDefeated;onPlayerHit;onPlayerStompBounce;onHitStop;onCameraShake;constructor(e,t,i){this.vfx=t,this.sound=i,e.add(this.group)}clear(){for(const e of this.enemies)this.group.remove(e.mesh);this.enemies=[]}spawn(e,t,i=1,n=1){const s=this.buildEnemyMesh(e);s.position.copy(t),s.scale.setScalar(n),this.group.add(s);const o=e==="beetle"||e==="crab"?4:3,r={id:this.nextId++,type:e,pos:t.clone(),vel:new x,homePos:t.clone(),hp:Math.max(1,Math.round(o*i)),maxHp:Math.max(1,Math.round(o*i)),radius:.78*n,height:1.25*n,mesh:s,phase:Math.random()*Math.PI*2,flashTimer:0,dead:!1,flyingKnockback:!1,deathTimer:0,squash:new x(n,n,n)};return r.mesh.userData.baseScale=n,this.enemies.push(r),r}buildEnemyMesh(e){const t=new be,i=Ia[e],n=G({color:i.main,roughness:.2}),s=G({color:i.acc,roughness:.16,emissive:i.acc,emissiveIntensity:.25}),o=new qe({color:1446436}),r=new qe({color:16777215}),l=(c,h,d=.24)=>{for(const u of[-1,1]){const p=new M(new fe(.16,10,8),r);p.position.set(u*d,c,h),t.add(p);const g=new M(new fe(.09,8,8),o);g.position.set(u*d,c,h+.1),t.add(g)}};switch(e){case"slime":{const c=new M(new fe(.72,16,12),n);c.scale.set(1.1,.85,1.1),c.position.y=.6,t.add(c);const h=new M(new ot(.22,0),s);h.position.y=1.3,t.add(h),l(.72,.66,.24);break}case"crab":{const c=new M(new fe(.68,16,12),n);c.scale.set(1.28,.72,.95),c.position.y=.56,t.add(c);for(const h of[-1,1]){const d=new M(new fe(.32,12,10),s);d.position.set(h*.95,.72,.35),t.add(d)}l(.95,.42,.28);break}case"drone":{const c=new M(new ie(.7,.52,.55,14),n);c.position.y=.95,t.add(c);const h=new M(new Ie(.84,.09,8,22),s);h.rotation.x=Math.PI/2,h.position.y=.95,t.add(h);const d=new M(new fe(.24,12,10),s);d.position.set(0,.95,.55),t.add(d);break}case"beetle":{const c=new M(new qt(.55,.45,8,14),n);c.rotation.x=Math.PI/2,c.position.y=.58,t.add(c);const h=new M(new Ne(.18,.65,6),s);h.rotation.x=Math.PI*.35,h.position.set(0,.85,.75),t.add(h),l(.74,.62,.26);break}case"penguin":{const c=new M(new qt(.5,.5,8,14),n);c.position.y=.65,t.add(c);const h=new M(new fe(.42,12,10),r);h.position.set(0,.6,.26),t.add(h);const d=new M(new Ne(.18,.36,8),s);d.rotation.x=Math.PI/2,d.position.set(0,.85,.58),t.add(d),l(1,.42,.2);break}case"star":{const c=new M(new ot(.68,0),n);c.position.y=.9,t.add(c);for(let h=0;h<5;h++){const d=h/5*Math.PI*2,u=new M(new Ne(.24,.55,6),s);u.position.set(Math.cos(d)*.55,.9+Math.sin(d)*.55,0),u.rotation.z=d-Math.PI/2,t.add(u)}l(.95,.55,.22);break}}return t}getNearestPosition(e){let t=null,i=1/0;for(const n of this.enemies){if(n.dead)continue;const s=n.pos.distanceToSquared(e);s<i&&(i=s,t=n.pos)}return t}getAliveCount(){let e=0;for(const t of this.enemies)t.dead||e++;return e}update(e,t,i,n,s,o){for(let r=this.enemies.length-1;r>=0;r--){const l=this.enemies[r];if(l.phase+=e*4.5,l.dead){if(l.deathTimer-=e,l.pos.addScaledVector(l.vel,e),l.vel.y-=22*e,l.mesh.position.copy(l.pos),l.flyingKnockback){l.mesh.rotation.x+=e*14,l.mesh.rotation.z+=e*12;for(const C of this.enemies)C.dead||C.id===l.id||C.pos.distanceTo(l.pos)<1.8&&this.killEnemy(C,l.vel.clone().normalize().multiplyScalar(18),!0,!1)}else l.squash.lerp(new x(1.6,.14,1.6),e*18),l.mesh.scale.copy(l.squash);l.deathTimer<=0&&(this.group.remove(l.mesh),this.enemies.splice(r,1));continue}l.flashTimer>0&&(l.flashTimer-=e);const c=l.mesh.userData.baseScale||1;l.squash.lerp(new x(c,c,c),Math.min(1,e*10));const h=t.clone().sub(l.pos),d=Math.hypot(h.x,h.z),u=l.type==="beetle"||l.type==="penguin"?4.4:l.type==="drone"?3.5:2.8;if(d<12&&Math.abs(h.y)<4.5){const C=h.x/Math.max(.01,d),L=h.z/Math.max(.01,d);l.vel.x=Ce.lerp(l.vel.x,C*u,e*4),l.vel.z=Ce.lerp(l.vel.z,L*u,e*4)}else{const C=l.homePos.x+Math.cos(l.phase*.35)*2.4,L=l.homePos.z+Math.sin(l.phase*.35)*2.4;l.vel.x=Ce.lerp(l.vel.x,(C-l.pos.x)*1.4,e*3),l.vel.z=Ce.lerp(l.vel.z,(L-l.pos.z)*1.4,e*3)}l.vel.y-=28*e;const p=l.pos.x+l.vel.x*e,g=l.pos.z+l.vel.z*e,y=l.pos.y+l.vel.y*e;let m=-999;for(const C of o)C.fallen||p>=C.minX+.3&&p<=C.maxX-.3&&g>=C.minZ+.3&&g<=C.maxZ-.3&&C.maxY<=l.pos.y+.6&&C.maxY>m&&(m=C.maxY);m>-500?(l.pos.x=p,l.pos.z=g,y<=m?(l.pos.y=m,l.vel.y=l.type==="slime"?5.2:0):l.pos.y=y):(l.vel.x*=-.7,l.vel.z*=-.7),l.mesh.position.copy(l.pos),(l.type==="drone"||l.type==="star")&&(l.mesh.position.y+=Math.sin(l.phase)*.25),Math.hypot(l.vel.x,l.vel.z)>.2&&(l.mesh.rotation.y=Math.atan2(l.vel.x,l.vel.z));const f=1+Math.sin(l.phase*1.5)*.06;l.mesh.scale.set(l.squash.x*f,l.squash.y/f,l.squash.z*f);const b=t.x-l.pos.x,A=t.z-l.pos.z,_=Math.hypot(b,A),I=t.y-l.pos.y;if(_<l.radius+.72){if(i.y<-1&&I>.38&&I<1.85){this.sound.playStomp(),this.onHitStop?.(.03),this.onCameraShake?.(.28),this.onPlayerStompBounce?.(),this.killEnemy(l,new x(0,0,0),!1,!0);continue}else if(Math.abs(I)<1.05)if(n){const C=l.pos.clone().sub(t).setY(.6).normalize().multiplyScalar(18);this.sound.playHit(2),this.killEnemy(l,C,!0,!1);continue}else this.onPlayerHit?.(l.pos)}for(const C of s)if(l.pos.distanceTo(C.pos)<=C.radius+l.radius&&(this.damageEnemy(l,C),l.dead))break}}damageEnemy(e,t){if(e.dead)return;e.hp-=t.damage,e.flashTimer=.14,e.squash.set(1.38,.65,1.38);const i=e.pos.clone().sub(t.pos);i.y=0,i.lengthSq()<.01&&i.set(0,0,-1),i.normalize().multiplyScalar(t.knockback),i.y=6.5,this.vfx.spawnBurst(e.pos.clone().add(new x(0,.8,0)),Ia[e.type].acc,10,7.5),t.hitStopMs>0&&this.onHitStop?.(t.hitStopMs/1e3),e.hp<=0?this.killEnemy(e,i,t.isFever||t.knockback>=13,!1):(e.vel.x=i.x*.65,e.vel.z=i.z*.65,e.vel.y=5.5)}killEnemy(e,t,i,n){if(e.dead)return;e.dead=!0,e.flyingKnockback=i,e.deathTimer=i?.45:.24,e.vel.copy(t),i&&(e.vel.y=Math.max(8,e.vel.y));const s=Ia[e.type].main;this.vfx.spawnBurst(e.pos.clone().add(new x(0,.7,0)),s,18,9.5),i&&this.vfx.spawnConfetti(e.pos.clone().add(new x(0,1,0)),18,7),this.onEnemyDefeated?.(e.pos.clone(),Math.random()<.22,n)}}class m0{group=new be;active=!1;engaged=!1;defeated=!1;def=null;arenaCenter=new x;arenaRadius=15;pos=new x;vel=new x;hp=24;maxHp=24;phase2=!1;state="IDLE";bossMesh=null;dizzyStars=null;telegraphRing;chargeArrow;waves=[];snowballs=[];stateTimer=0;elapsed=0;chargeDir=new x(0,0,1);invulnTimer=0;squash=new x(1,1,1);vfx;sound;onPlayerHit;onPlayerStompBounce;onBossDefeated;onSpawnCoins;onCameraShake;onHitStop;constructor(e,t,i){this.vfx=t,this.sound=i,e.add(this.group);const n=new Ui(.4,2.8,32);n.rotateX(-Math.PI/2),this.telegraphRing=new M(n,new qe({color:16726876,transparent:!0,opacity:.55,side:vt})),this.telegraphRing.visible=!1,this.group.add(this.telegraphRing);const s=new Qi(3.2,16);s.rotateX(-Math.PI/2),this.chargeArrow=new M(s,new qe({color:16729173,transparent:!0,opacity:.45,side:vt})),this.chargeArrow.visible=!1,this.group.add(this.chargeArrow)}clear(){this.bossMesh&&(this.group.remove(this.bossMesh),this.bossMesh=null),this.dizzyStars=null;for(const e of this.waves)this.group.remove(e.mesh);this.waves=[];for(const e of this.snowballs)this.group.remove(e.mesh);this.snowballs=[],this.telegraphRing.visible=!1,this.chargeArrow.visible=!1,this.active=!1,this.engaged=!1,this.defeated=!1,this.def=null}spawnBoss(e,t){this.clear(),this.def=e,this.arenaCenter.copy(t),this.pos.set(t.x,t.y,t.z-4),this.vel.set(0,0,0),this.maxHp=22+e.index*5,this.hp=this.maxHp,this.phase2=!1,this.state="IDLE",this.stateTimer=1.2,this.active=!0,this.engaged=!1,this.defeated=!1,this.bossMesh=this.buildBossModel(e),this.bossMesh.position.copy(this.pos),this.group.add(this.bossMesh)}buildBossModel(e){const t=new be,i=G({color:e.accentColor,roughness:.18}),n=G({color:e.secondaryColor,roughness:.16,emissive:e.secondaryColor,emissiveIntensity:.25}),s=G({color:16766784,metalness:.72,roughness:.14,emissive:16755200,emissiveIntensity:.2}),o=new qe({color:16777215}),r=new qe({color:1446436}),l=(h,d,u=.65)=>{for(const p of[-1,1]){const g=new M(new fe(.36,12,10),o);g.position.set(p*u,h,d),t.add(g);const y=new M(new fe(.2,10,8),r);y.position.set(p*u,h,d+.24),t.add(y)}};switch(e.bossType){case"gelatinon":{const h=new M(new fe(2.3,22,16),i);h.scale.set(1.15,.9,1.15),h.position.y=1.9,t.add(h);const d=new M(new ie(1.05,.82,.9,8),s);d.position.y=4.15,t.add(d),l(2.3,2.2,.75);break}case"pinza":{const h=G({color:16726876,roughness:.2}),d=new M(new fe(2.1,20,14),h);d.scale.set(1.3,.8,1),d.position.y=1.75,t.add(d);for(const p of[-1,1]){const g=new M(new fe(1.05,14,12),s);g.scale.set(1.1,.8,1.4),g.position.set(p*2.6,1.6,1.2),t.add(g)}const u=new M(new ie(1.4,1.6,.7,3),G({color:2104630}));u.position.y=3.6,t.add(u),l(2.4,1.8,.72);break}case"megabot":{const h=new M(new xe(3.2,2.8,2.4),G({color:2431565}));h.position.y=1.8,t.add(h);const d=new M(new $s(1.35,1),n);d.position.y=4.1,t.add(d);for(const u of[-1,1]){const p=new M(new ie(.75,.75,.6,16),i);p.rotation.x=Math.PI/2,p.position.set(u*2.1,2.2,.5),t.add(p)}l(4.1,1.15,.52);break}case"faraon":{const h=new M(new qt(1.5,1.5,10,16),s);h.position.y=2,t.add(h);const d=new M(new Ne(2.2,2.4,6),i);d.position.set(0,3.8,-.2),t.add(d);const u=new M(new ot(.55,0),n);u.position.set(0,4.1,1.2),t.add(u),l(3.3,1.35,.55);break}case"yeti":{const h=G({color:15399679,roughness:.28}),d=new M(new fe(2.2,18,14),h);d.scale.set(1.2,1.1,1),d.position.y=2.1,t.add(d);for(const u of[-1,1]){const p=new M(new Ne(.45,1.6,6),n);p.position.set(u*1.4,4.4,0),p.rotation.z=-u*.4,t.add(p);const g=new M(new fe(.9,12,10),i);g.position.set(u*2.5,1.7,.5),t.add(g)}l(3.1,1.85,.65);break}case"nova":{const h=new M(new ot(2.1,1),i);h.position.y=2.5,t.add(h);const d=new M(new Ie(3.1,.22,10,32),s);d.rotation.x=1.2,d.position.y=2.5,t.add(d);const u=new M(new Ie(3.4,.16,10,32),n);u.rotation.y=.8,u.position.y=2.5,t.add(u);const p=new M(new Ne(1.1,1.5,5),s);p.position.y=5,t.add(p),l(2.7,1.9,.62);break}}const c=new be;c.position.y=4.9,c.visible=!1;for(let h=0;h<4;h++){const d=h/4*Math.PI*2,u=new M(new ot(.35,0),s);u.position.set(Math.cos(d)*1.45,0,Math.sin(d)*1.45),c.add(u)}return t.add(c),this.dizzyStars=c,t}update(e,t,i,n){if(!this.active||!this.bossMesh||!this.def)return;this.elapsed+=e,this.invulnTimer>0&&(this.invulnTimer-=e),this.squash.lerp(new x(1,1,1),Math.min(1,e*9));const s=Math.hypot(t.x-this.arenaCenter.x,t.z-this.arenaCenter.z);if(!this.engaged){this.bossMesh.position.y=this.arenaCenter.y+Math.sin(this.elapsed*3)*.2,s<this.arenaRadius+1.5&&(this.engaged=!0,this.state="IDLE",this.stateTimer=.9,this.onCameraShake?.(.45),this.vfx.spawnShockwave(this.pos,this.def.accentColor,10,.45));return}if(this.defeated){this.bossMesh.scale.multiplyScalar(Math.max(.01,1-e*3)),this.bossMesh.rotation.y+=e*14,this.bossMesh.scale.x<.08&&(this.bossMesh.visible=!1);return}for(let c=this.waves.length-1;c>=0;c--){const h=this.waves[c];h.radius+=h.speed*e,h.mesh.scale.setScalar(h.radius);const d=Math.hypot(t.x-h.center.x,t.z-h.center.z);Math.abs(d-h.radius)<.85&&t.y<h.center.y+1.05&&this.onPlayerHit?.(h.center),h.radius>=h.maxRadius&&(this.group.remove(h.mesh),h.mesh.material.dispose(),this.waves.splice(c,1))}for(let c=this.snowballs.length-1;c>=0;c--){const h=this.snowballs[c];h.life-=e,h.pos.addScaledVector(h.vel,e),h.mesh.position.copy(h.pos),h.mesh.rotation.x+=e*5;let d=!1;for(const u of n)if(h.pos.distanceTo(u.pos)<u.radius+1){d=!0,this.vfx.spawnBurst(h.pos,9891071,14,8),this.onSpawnCoins?.(h.pos.clone(),4),this.sound.playStomp();break}!d&&h.pos.distanceTo(t)<1.25&&(this.onPlayerHit?.(h.pos),d=!0),(d||h.life<=0)&&(this.group.remove(h.mesh),this.snowballs.splice(c,1))}this.stateTimer-=e;const o=this.phase2?1.35:1;if(this.state==="IDLE"){this.telegraphRing.visible=!1,this.chargeArrow.visible=!1,this.dizzyStars&&(this.dizzyStars.visible=!1);const c=Math.atan2(t.x-this.pos.x,t.z-this.pos.z);this.bossMesh.rotation.y=Ce.lerp(this.bossMesh.rotation.y,c,e*6),this.stateTimer<=0&&(this.state="TELEGRAPH",this.stateTimer=.85/o,this.chargeDir.copy(t).sub(this.pos).setY(0),this.chargeDir.lengthSq()<.01&&this.chargeDir.set(0,0,1),this.chargeDir.normalize(),this.def.bossType==="faraon"||this.def.bossType==="nova"&&this.phase2?(this.chargeArrow.visible=!0,this.chargeArrow.position.set(this.pos.x+this.chargeDir.x*7,this.arenaCenter.y+.1,this.pos.z+this.chargeDir.z*7),this.chargeArrow.rotation.y=Math.atan2(this.chargeDir.x,this.chargeDir.z)):(this.telegraphRing.visible=!0,this.telegraphRing.position.set(this.pos.x,this.arenaCenter.y+.1,this.pos.z)))}else if(this.state==="TELEGRAPH"){this.squash.set(1.22,.78,1.22);const c=1+Math.sin(this.elapsed*24)*.12;this.telegraphRing.scale.setScalar(c*1.4),this.stateTimer<=0&&(this.telegraphRing.visible=!1,this.chargeArrow.visible=!1,this.state="ATTACK",this.stateTimer=1.15/o,this.executeBossAttack(t))}else if(this.state==="ATTACK"){if(this.def.bossType==="faraon"||this.def.bossType==="nova"&&this.phase2){this.pos.addScaledVector(this.chargeDir,(this.phase2?20:17)*e);const c=new pe(this.pos.x-this.arenaCenter.x,this.pos.z-this.arenaCenter.z);c.length()>this.arenaRadius-2.2&&(c.setLength(this.arenaRadius-2.2),this.pos.x=this.arenaCenter.x+c.x,this.pos.z=this.arenaCenter.z+c.y,this.enterDizzy())}else{const c=1-Math.max(0,this.stateTimer/(1.15/o));this.pos.y=this.arenaCenter.y+Math.sin(c*Math.PI)*5.2,this.pos.x=Ce.lerp(this.pos.x,t.x,e*1.2),this.pos.z=Ce.lerp(this.pos.z,t.z,e*1.2)}this.stateTimer<=0&&(this.pos.y=this.arenaCenter.y,this.spawnBossWave(this.pos,this.def.accentColor,14,this.phase2?12.5:9.8),this.sound.playGroundPound(),this.onCameraShake?.(.5),this.enterDizzy())}else this.state==="DIZZY"&&(this.pos.y=this.arenaCenter.y,this.dizzyStars&&(this.dizzyStars.visible=!0,this.dizzyStars.rotation.y+=e*5),this.bossMesh.rotation.z=Math.sin(this.elapsed*9)*.14,this.stateTimer<=0&&(this.bossMesh.rotation.z=0,this.state="IDLE",this.stateTimer=.85/o));this.bossMesh.position.copy(this.pos),this.bossMesh.scale.copy(this.squash);const r=Math.hypot(t.x-this.pos.x,t.z-this.pos.z),l=t.y-this.pos.y;if(r<2.65)if(i.y<-1&&l>2.2&&l<5){this.onPlayerStompBounce?.();const c=this.state==="DIZZY"?6:3;this.takeBossDamage(c,!0)}else l<2.2&&this.state!=="DIZZY"&&this.onPlayerHit?.(this.pos);for(const c of n)if(this.pos.distanceTo(c.pos)<=c.radius+2.4){const h=this.state==="DIZZY"?1.5:.8;this.takeBossDamage(Math.max(1,Math.round(c.damage*h)),!1)}}executeBossAttack(e){if(this.def)if(this.def.bossType==="yeti")for(let t=-1;t<=1;t++){const i=e.clone().sub(this.pos).setY(0).normalize(),n=Math.atan2(i.x,i.z)+t*.36,s=new M(new fe(.95,14,12),G({color:15268863,roughness:.2})),o=this.pos.clone().add(new x(0,1.2,0));s.position.copy(o),this.group.add(s),this.snowballs.push({mesh:s,pos:o,vel:new x(Math.sin(n)*10.5,0,Math.cos(n)*10.5),life:3.2})}else(this.def.bossType==="megabot"||this.def.bossType==="pinza"||this.def.bossType==="nova")&&this.spawnBossWave(this.pos,this.def.secondaryColor,15,this.phase2?12:9.5)}spawnBossWave(e,t,i,n){const s=new Ui(.75,1,36);s.rotateX(-Math.PI/2);const o=new qe({color:t,transparent:!0,opacity:.85,side:vt}),r=new M(s,o);r.position.set(e.x,this.arenaCenter.y+.16,e.z),this.group.add(r),this.waves.push({mesh:r,center:new x(e.x,this.arenaCenter.y,e.z),radius:1.5,maxRadius:i,speed:n,color:t})}enterDizzy(){this.state="DIZZY",this.stateTimer=this.phase2?2.4:3.2,this.squash.set(1.35,.72,1.35)}takeBossDamage(e,t){if(!(this.invulnTimer>0||this.defeated)&&(this.invulnTimer=.28,this.hp=Math.max(0,this.hp-e),this.squash.set(1.38,.68,1.38),this.sound.playStomp(),this.onHitStop?.(t?.04:.025),this.onCameraShake?.(.42),this.vfx.spawnBurst(this.pos.clone().add(new x(0,2.4,0)),16770125,22,10),this.onSpawnCoins?.(this.pos.clone().add(new x(0,2.5,0)),4),this.def?.bossType==="nova"&&!this.phase2&&this.hp>0&&this.hp<=this.maxHp*.5&&(this.phase2=!0,this.sound.playFeverStart(),this.vfx.spawnFirework(this.pos.clone().add(new x(0,4,0))),this.vfx.spawnShockwave(this.pos,16732120,15,.55),this.onCameraShake?.(.8),this.state="IDLE",this.stateTimer=.5),this.hp<=0)){this.defeated=!0,this.state="DEFEATED",this.telegraphRing.visible=!1,this.chargeArrow.visible=!1;for(const i of this.waves)this.group.remove(i.mesh);this.waves=[];for(const i of this.snowballs)this.group.remove(i.mesh);this.snowballs=[],this.sound.playVictoryFanfare(),this.onCameraShake?.(.95),this.vfx.spawnFirework(this.pos.clone().add(new x(0,3,0))),this.vfx.spawnConfetti(this.pos.clone().add(new x(0,3,0)),80,14),this.onBossDefeated?.(this.arenaCenter.clone())}}}class g0{group=new be;platforms=[];active=!1;phase=1;transitioning=!1;defeated=!1;hp=42;maxHp=42;pos=new x(0,0,-6);bossMesh=null;godWings=null;godHalos=null;laserPivot=null;planets=[];laserAngle=0;waves=[];meteors=[];orbs=[];attackTimer=1.4;transitionTimer=0;nextPhaseTarget=2;attackCycle=0;invulnTimer=0;elapsed=0;vfx;sound;onPlayerHit;onPlayerStompBounce;onPhaseTransition;onFinalVictory;onCameraShake;onHitStop;onImpactFrame;constructor(e,t,i){this.vfx=t,this.sound=i,e.add(this.group)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.waves=[],this.meteors=[],this.orbs=[],this.planets=[],this.bossMesh=null,this.godWings=null,this.godHalos=null,this.laserPivot=null,this.active=!1,this.transitioning=!1,this.defeated=!1}getPhaseTitle(){return this.phase===1?"⚔️ FASE 1: NULIFICADOR (TRONO DE LA INFECCIÓN)":this.phase===2?"☣️ FASE 2: NULIFICADOR MUTADO (PLAZA INFECTADA)":"🌌 FASE 3: NULIFICADOR FORMA DIOS (EL UNIVERSO)"}startPhase(e){this.clear(),this.active=!0,this.phase=e,this.transitioning=!1,this.defeated=!1,this.maxHp=e===1?40:e===2?52:68,this.hp=this.maxHp,this.pos.set(0,0,-6),this.attackTimer=1.45,this.attackCycle=0,e===1?this.buildPhase1ThroneArena():e===2?this.buildPhase2DestroyedPlazaArena():this.buildPhase3UniverseArena(),this.bossMesh=this.buildNulificadorModel(e),this.bossMesh.position.copy(this.pos),this.group.add(this.bossMesh),e===3&&this.buildDualLasers()}buildPhase1ThroneArena(){const e=new M(new ie(20,19,2.4,24),G({color:2364472,roughness:.35}));e.position.y=-1.2,this.group.add(e);const t=new M(new Ui(20,48,32),new qe({color:8069026,transparent:!0,opacity:.55,side:vt}));t.rotation.x=-Math.PI/2,t.position.y=-2.2,this.group.add(t);for(let i=0;i<8;i++){const n=i/8*Math.PI*2,s=new M(new ie(1.1,1.3,12,8),G({color:3874652,emissive:8069026,emissiveIntensity:.25}));s.position.set(Math.cos(n)*21,5,Math.sin(n)*21),this.group.add(s)}this.platforms=[{id:"fb_p1",minX:-19,maxX:19,minY:-2.4,maxY:0,minZ:-19,maxZ:19,kind:"solid"}]}buildPhase2DestroyedPlazaArena(){const e=new M(new ie(22,21,2.4,36),G({color:4535636,roughness:.38}));e.position.y=-1.2,this.group.add(e);const t=new qe({color:16720983});for(let s=0;s<6;s++){const o=s/6*Math.PI*2,r=new M(new xe(.45,.08,19),t);r.position.set(Math.cos(o)*9,.03,Math.sin(o)*9),r.rotation.y=-o+Math.PI/2,this.group.add(r)}const i=new M(new ie(3.5,4.2,1.2,10),G({color:6048363}));i.position.set(-14,.6,-12),i.rotation.z=.25,this.group.add(i);for(let s=0;s<6;s++){const o=s/6*Math.PI*2,r=new M(new ie(.16,.22,5,8),G({color:2497080}));r.position.set(Math.cos(o)*19,2.2,Math.sin(o)*19),r.rotation.z=.4*(s%2===0?1:-1);const l=new M(new Ne(.9,6.5,5),G({color:2754629,emissive:16720983,emissiveIntensity:.35}));l.position.set(Math.cos(o+.3)*20,3,Math.sin(o+.3)*20),this.group.add(r,l)}const n=Go(!0);n.position.set(-13,0,14),this.group.add(n),this.platforms=[{id:"fb_p2",minX:-21,maxX:21,minY:-2.4,maxY:0,minZ:-21,maxZ:21,kind:"solid"}]}buildPhase3UniverseArena(){this.platforms=[],[[0,0,0,7.5],[0,0,12.5,6.2],[0,0,-12.5,6.2],[12.5,.6,5,5.8],[-12.5,.6,5,5.8],[11.5,.8,-7,5.8],[-11.5,.8,-7,5.8]].forEach(([s,o,r,l],c)=>{const h=new M(new ie(l,l*.72,2.2,12),G({color:2496594,emissive:4926719,emissiveIntensity:.2}));h.position.set(s,o-1.1,r);const d=new M(new Ie(l,.24,8,24),G({color:c===0?16766784:5439472,emissive:c===0?16755200:16732120,emissiveIntensity:.7}));d.rotation.x=Math.PI/2,d.position.set(s,o,r),this.group.add(h,d),this.platforms.push({id:`fb_isl_${c}`,minX:s-l+.4,maxX:s+l-.4,minY:o-2.2,maxY:o,minZ:r-l+.4,maxZ:r+l-.4,kind:"solid",mesh:h})});const t=new be;t.add(new M(new fe(9,24,18),G({color:7027711,emissive:3873418,emissiveIntensity:.3})));const i=new M(new Ie(13.5,1.2,8,36),G({color:16766784,emissive:16746522,emissiveIntensity:.35}));i.rotation.x=1.2,t.add(i),t.position.set(-34,16,-42),this.planets.push(t),this.group.add(t);const n=new M(new fe(7,20,16),G({color:16732120,emissive:10033784,emissiveIntensity:.35}));n.position.set(36,20,-46),this.planets.push(n),this.group.add(n)}buildDualLasers(){const e=new be;e.position.set(0,1,0);const t=new qe({color:16722773}),i=new M(new ie(.22,.22,38,10),t);i.rotation.z=Math.PI/2;const n=new M(new ie(.22,.22,38,10),t);n.rotation.x=Math.PI/2,e.add(i,n),this.group.add(e),this.laserPivot=e}buildNulificadorModel(e){const t=new be,i=G({color:1445414,metalness:.65,roughness:.2}),n=G({color:16720983,emissive:16718411,emissiveIntensity:.65}),s=G({color:16766784,metalness:.8,roughness:.14,emissive:16755200,emissiveIntensity:.45}),o=G({color:4125439,emissive:4125439,emissiveIntensity:.75}),r=new M(new qt(1.75,2.2,10,16),i);r.position.y=2.6;const l=new M(new Xs(1.25,0),i);l.position.y=5;const c=new M(new ie(1.2,.95,.85,7),s);c.position.y=6.1,c.rotation.z=.15,t.add(r,l,c);for(const d of[-1,1]){const u=new M(new xe(.45,.18,.2),n);u.position.set(d*.45,5.1,1.1),u.rotation.z=d*.22,t.add(u)}const h=new M(new xe(.55,5.8,.18),n);if(h.position.set(2.5,3.4,.8),h.rotation.z=-.3,t.add(h),e>=2){const d=new be;d.position.set(0,3.8,-1.2);const u=e===3?3:2,p=[n,s,o];for(const g of[-1,1])for(let y=0;y<u;y++){const m=new M(new ot(.85,0),p[y]);m.scale.set(3.2,.45,.2),m.position.set(g*(2.8+y*.4),1.4-y*1.1,-.4),m.rotation.z=g*(.45-y*.4),d.add(m)}t.add(d),this.godWings=d}if(e===3){const d=new be;d.position.set(0,4.6,-.8),d.add(new M(new Ie(3.8,.14,8,36),s));const u=new M(new Ie(4.6,.12,8,36),o);u.rotation.x=.7;const p=new M(new Ie(5.2,.12,8,36),n);p.rotation.y=.7,d.add(u,p);for(let g=0;g<6;g++){const y=g/6*Math.PI*2,m=new M(new fe(.38,10,8),[n,s,o][g%3]);m.position.set(Math.cos(y)*4.2,Math.sin(y)*4.2,.6),d.add(m)}t.add(d),this.godHalos=d}return t}update(e,t,i,n){if(!this.active||!this.bossMesh)return;this.elapsed+=e,this.invulnTimer>0&&(this.invulnTimer-=e);for(const r of this.planets)r.rotation.y+=e*.25;if(this.transitioning){if(this.transitionTimer+=e,this.bossMesh.position.y=Math.min(3.5,this.transitionTimer*2.5),this.bossMesh.rotation.y+=e*10,this.onImpactFrame?.(this.transitionTimer<.45?"crimson":"none"),this.transitionTimer>=1.9){this.transitioning=!1;const r=this.nextPhaseTarget;this.startPhase(r),this.onPhaseTransition?.(r)}return}if(this.defeated){this.bossMesh.scale.multiplyScalar(Math.max(.01,1-e*2.4)),this.bossMesh.rotation.y+=e*16;return}this.godHalos&&(this.godHalos.rotation.z+=e*1.4,this.godHalos.rotation.y+=e*.7),this.godWings&&(this.godWings.scale.x=1+Math.sin(this.elapsed*5)*.08);const s=this.phase===3?new x(Math.sin(this.elapsed*.75)*5.8,1.4+Math.sin(this.elapsed*2.4)*.45,-2.5):new x(Ce.clamp(t.x*.45,-9,9),this.phase===2?.6+Math.sin(this.elapsed*3)*.3:0,Ce.clamp(t.z-6,-11,6));if(this.pos.lerp(s,Math.min(1,e*(this.phase===3?2.5:1.8))),this.bossMesh.position.copy(this.pos),this.bossMesh.rotation.y=Math.atan2(t.x-this.pos.x,t.z-this.pos.z),this.laserPivot&&this.phase===3&&(this.laserAngle+=e*.92,this.laserPivot.rotation.y=this.laserAngle,t.y<1.35)){const r=l=>{const c=Math.cos(-l),h=Math.sin(-l);Math.abs(-t.x*h+t.z*c)<.75&&Math.hypot(t.x,t.z)<19&&this.onPlayerHit?.(new x(0,0,0))};r(this.laserAngle),r(this.laserAngle+Math.PI/2)}if(this.attackTimer-=e,this.attackTimer<=0)if(this.attackCycle++,this.attackTimer=this.phase===3?1.65:this.phase===2?2:2.35,this.phase===1)this.attackCycle%2===0?(this.spawnWave(this.pos,12143615,19,11),this.sound.playGroundPound()):this.spawnMeteors(t,3);else if(this.phase===2)this.attackCycle%2===0?(this.spawnWave(this.pos,16720983,21,12.5),this.sound.playGroundPound()):this.spawnMeteors(t,4);else{const r=this.attackCycle%3;r===0?(this.spawnWave(new x(0,0,0),16720983,22,13.5),this.spawnWave(new x(0,0,0),4125439,22,9.5),this.sound.playGroundPound()):r===1?this.spawnMeteors(t,5):this.spawnDeflectOrb(t)}for(let r=this.waves.length-1;r>=0;r--){const l=this.waves[r];l.radius+=l.speed*e,l.mesh.scale.setScalar(l.radius);const c=Math.hypot(t.x-l.mesh.position.x,t.z-l.mesh.position.z);Math.abs(c-l.radius)<.85&&t.y<1.15&&this.onPlayerHit?.(l.mesh.position),l.radius>=l.maxRadius&&(this.group.remove(l.mesh),this.waves.splice(r,1))}for(let r=this.meteors.length-1;r>=0;r--){const l=this.meteors[r];l.timer-=e,l.rock.position.y=Math.max(.6,l.timer*18),l.timer<=0&&!l.impacted&&(l.impacted=!0,this.vfx.spawnBurst(l.pos,16729370,18,9),this.vfx.spawnShockwave(l.pos,16720983,4.5,.3),this.sound.playGroundPound(),this.onCameraShake?.(.35),Math.hypot(t.x-l.pos.x,t.z-l.pos.z)<2.6&&t.y<2.2&&this.onPlayerHit?.(l.pos),this.group.remove(l.telegraph,l.rock),this.meteors.splice(r,1))}for(let r=this.orbs.length-1;r>=0;r--){const l=this.orbs[r];if(l.life-=e,l.reflected)l.pos.distanceTo(this.pos.clone().add(new x(0,2.5,0)))<3.4&&(this.damageBoss(12),l.life=0);else{const c=t.clone().add(new x(0,1,0)).sub(l.pos).normalize();l.vel.lerp(c.multiplyScalar(10.5),e*2.5);for(const h of n)if(l.pos.distanceTo(h.pos)<h.radius+1.2){l.reflected=!0,l.mesh.material.color.setHex(5439472),l.mesh.material.emissive.setHex(4125439),l.vel.copy(this.pos.clone().add(new x(0,2.5,0)).sub(l.pos).normalize().multiplyScalar(28)),this.sound.playHit(2,1.5),this.onHitStop?.(.045),this.vfx.spawnBurst(l.pos,5439472,16,9);break}!l.reflected&&l.pos.distanceTo(t.clone().add(new x(0,.9,0)))<1.2&&(this.onPlayerHit?.(l.pos),l.life=0)}l.pos.addScaledVector(l.vel,e),l.mesh.position.copy(l.pos),l.life<=0&&(this.group.remove(l.mesh),this.orbs.splice(r,1))}Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<2.8&&i.y<-1&&t.y>this.pos.y+2.8&&t.y<this.pos.y+6.5&&(this.onPlayerStompBounce?.(),this.damageBoss(5));for(const r of n)this.pos.distanceTo(r.pos)<=r.radius+3&&this.damageBoss(Math.max(2,r.damage))}spawnWave(e,t,i,n){const s=new Ui(.78,1,36);s.rotateX(-Math.PI/2);const o=new M(s,new qe({color:t,transparent:!0,opacity:.88,side:vt}));o.position.set(e.x,.16,e.z),this.group.add(o),this.waves.push({mesh:o,radius:1.4,maxRadius:i,speed:n})}spawnMeteors(e,t){for(let i=0;i<t;i++){const n=i===0?e.x:(Math.random()-.5)*24,s=i===0?e.z:(Math.random()-.5)*24,o=new M(new Di(2.4,24),new qe({color:16719685,transparent:!0,opacity:.55,side:vt}));o.rotation.x=-Math.PI/2,o.position.set(n,.12,s);const r=new M(new Xs(1.15,0),G({color:16729370,emissive:16719685,emissiveIntensity:.7}));r.position.set(n,22,s),this.group.add(o,r),this.meteors.push({telegraph:o,rock:r,pos:new x(n,0,s),timer:1.15+i*.14,impacted:!1})}}spawnDeflectOrb(e){const t=this.pos.clone().add(new x(0,3.2,0)),i=new M(new fe(.85,16,12),G({color:16766784,emissive:16728683,emissiveIntensity:.8}));i.position.copy(t),this.group.add(i);const n=e.clone().sub(t).normalize();this.orbs.push({mesh:i,pos:t,vel:n.multiplyScalar(10),reflected:!1,life:6.5})}damageBoss(e){this.invulnTimer>0||this.defeated||this.transitioning||(this.invulnTimer=.24,this.hp=Math.max(0,this.hp-e),this.sound.playStomp(),this.onCameraShake?.(.45),this.vfx.spawnBurst(this.pos.clone().add(new x(0,3,0)),16770125,22,11),this.hp<=0&&(this.phase===1||this.phase===2?(this.transitioning=!0,this.transitionTimer=0,this.nextPhaseTarget=this.phase===1?2:3,this.sound.playThunder(),this.onCameraShake?.(1.3),this.vfx.spawnShockwave(this.pos,16720983,22,.7)):(this.defeated=!0,this.sound.playVictoryFanfare(),this.onCameraShake?.(1.4),this.vfx.spawnFirework(this.pos.clone().add(new x(0,4,0))),this.vfx.spawnConfetti(this.pos.clone().add(new x(0,4,0)),120,16,!0),this.onFinalVictory?.())))}}class v0{group=new be;platforms=[];active=!1;wave=1;kills=0;spawnPoint=new x(0,.5,10);waveDelay=0;constructor(e){e.add(this.group)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.active=!1}start(e){this.clear(),e.clear(),this.active=!0,this.wave=1,this.kills=0,this.waveDelay=0;const t=new M(new ie(22,21,2.2,36),G({color:3875402,map:ri("neon",6,6),roughness:.3}));t.position.y=-1.1;const i=new M(new Ie(22,.55,10,48),G({color:16739866,emissive:16729370,emissiveIntensity:.6}));i.rotation.x=Math.PI/2,this.group.add(t,i),this.platforms.push({id:"bug_floor",minX:-21,maxX:21,minY:-2.2,maxY:0,minZ:-21,maxZ:21,kind:"solid"}),this.spawnWave(1,e)}spawnWave(e,t){const i=["slime","crab","drone","beetle","penguin","star"],n=3+Math.min(6,e),s=2+Math.min(4,Math.floor(e/2)),o=e>=2?1+Math.floor(e/4):1;for(let r=0;r<n;r++){const l=r/n*Math.PI*2;t.spawn(i[(e+r)%i.length],new x(Math.cos(l)*14,1.2,Math.sin(l)*14),.65,.55)}for(let r=0;r<s;r++){const l=r/s*Math.PI*2+.5;t.spawn(i[(e+r+2)%i.length],new x(Math.cos(l)*11,1.2,Math.sin(l)*11),1.1+e*.15,1)}for(let r=0;r<o;r++){const l=r/o*Math.PI*2+1;t.spawn(i[(e+r+4)%i.length],new x(Math.cos(l)*9,1.8,Math.sin(l)*9),2.8+e*.45,2.05)}}update(e,t,i){this.active&&t.getAliveCount()===0&&(this.waveDelay+=e,this.waveDelay>=1.4&&(this.waveDelay=0,this.wave++,this.spawnWave(this.wave,t),i(this.wave)))}}const wn={common:0,rare:1,epic:2,mythic:3,videogame:4,supreme:5},Xt={common:{hex:10135746,css:"#a4b5d1",glow:"#dce8ff",label:"COMÚN",badgeIcon:"⚪"},rare:{hex:2858495,css:"#2b9dff",glow:"#82d0ff",label:"RARA",badgeIcon:"🔵"},epic:{hex:12143615,css:"#b94bff",glow:"#e09eff",label:"ÉPICA",badgeIcon:"🟣"},mythic:{hex:16758820,css:"#ffc42e",glow:"#fff08a",label:"MÍTICA",badgeIcon:"🟡"},videogame:{hex:61695,css:"#00f0ff",glow:"#99ffff",label:"VIDEOJUEGOS",badgeIcon:"🕹️"},supreme:{hex:16732120,css:"#ff4fd8",glow:"#7df9ff",label:"SUPREMA",badgeIcon:"👑"}},y0=[{id:"speed",icon:"⚡",name:"+Velocidad",color:"#ffe44d"},{id:"damage",icon:"⚔️",name:"+Daño Espada",color:"#ff4f8b"},{id:"stomp_wave",icon:"💥",name:"Onda Pisotón",color:"#ff881a"},{id:"explosive_dash",icon:"🚀",name:"Dash Explosivo",color:"#3ef2ff"},{id:"temp_shield",icon:"🛡️",name:"Escudo Energía",color:"#52ff7f"},{id:"chain_bolt",icon:"🌩️",name:"Rayo Cadena",color:"#b94bff"},{id:"high_jump",icon:"🦘",name:"Salto Alto",color:"#4db8ff"},{id:"lifesteal",icon:"❤️‍🔥",name:"Cura por Golpe",color:"#ff3b6b"}],_0=10,x0=45,b0=100,M0=450,w0=10,Mo=40,Yl=120;function wo(a,e){return a==="skins"?{currency:"gems",amount:e===5?x0:_0,icon:"💎"}:{currency:"coins",amount:e===5?M0:b0,icon:"🪙"}}function S0(a,e,t){if(t)return t;e==="skins"?a.data.totalSkinPulls++:a.data.totalCoinPulls++,a.data.epicPity++,a.data.mythicPity++,a.data.supremePity++;let i;if(a.data.supremePity>=Yl)i="supreme";else if(a.data.mythicPity>=Mo){const n=Math.random();i=n<.04?"supreme":n<.36?"videogame":"mythic"}else if(a.data.epicPity>=w0){const n=Math.random();i=n<.01?"supreme":n<.12?"videogame":n<.3?"mythic":"epic"}else{const n=Math.random();n<.002?i="supreme":n<.045?i="videogame":n<.13?i="mythic":n<.31?i="epic":n<.62?i="rare":i="common"}return wn[i]>=wn.epic&&(a.data.epicPity=0),wn[i]>=wn.mythic&&(a.data.mythicPity=0),i==="supreme"&&(a.data.supremePity=0),i}function T0(a,e,t){const i=S0(a,e,t);if(e==="skins"){let u=xi.filter(_=>_.rarity===i);u.length===0&&(u=xi.filter(_=>_.rarity==="mythic"));const p=u.filter(_=>!a.data.skins[_.id]),g=p.length>0&&Math.random()<.8?p:u,y=g[Math.floor(Math.random()*g.length)],m=a.data.skins[y.id]??0,f=m===0,b=Math.min(5,m+1),A=m>=5?6:0;return a.data.skins[y.id]=b,A>0&&(a.data.gems+=A),a.save(),{machine:e,id:y.id,name:y.name,rarity:y.rarity,isNew:f,newStars:b,bonusCurrency:A}}if(e==="swords"){let u=Yt.filter(_=>_.rarity===i);u.length===0&&(u=Yt.filter(_=>_.rarity==="mythic"));const p=u.filter(_=>!a.data.swords[_.id]),g=p.length>0&&Math.random()<.8?p:u,y=g[Math.floor(Math.random()*g.length)],m=a.data.swords[y.id]??0,f=m===0,b=Math.min(5,m+1),A=m>=5?60:0;return a.data.swords[y.id]=b,A>0&&(a.data.coins+=A),a.save(),{machine:e,id:y.id,name:y.name,rarity:y.rarity,isNew:f,newStars:b,bonusCurrency:A}}let n=Li.filter(u=>u.rarity===i);n.length===0&&(n=Li.filter(u=>u.rarity===(i==="epic"?"mythic":"rare")));const s=n.filter(u=>!a.data.footsteps[u.id]),o=s.length>0&&Math.random()<.8?s:n,r=o[Math.floor(Math.random()*o.length)],l=a.data.footsteps[r.id]??0,c=l===0,h=Math.min(5,l+1),d=l>=5?60:0;return a.data.footsteps[r.id]=h,d>0&&(a.data.coins+=d),a.save(),{machine:e,id:r.id,name:r.name,rarity:r.rarity,isNew:c,newStars:h,bonusCurrency:d}}function E0(a,e,t,i){const n=[];for(let s=0;s<t;s++)n.push(T0(a,e,s===t-1?i:void 0));return t===5&&n.sort((s,o)=>wn[s.rarity]-wn[o.rarity]),n}const A0={top:790059,mid:2693726,bottom:7023754,stars:.9,galaxy:0,aurora:0},al={top:263444,mid:725043,bottom:1709130,stars:1,galaxy:.3,aurora:0},ol={top:9388800,mid:16757504,bottom:16774557,stars:.4,galaxy:0,aurora:0},rl={top:334651,mid:26265,bottom:61695,stars:.9,galaxy:.25,aurora:.4},ll={top:1444155,mid:4526714,bottom:858954,stars:1,galaxy:1,aurora:1};class C0{scene;cameraRig;vfx;sound;sky;cb;active=!1;phase="IDLE";stage=new be;capsuleGroup=new be;capMat;lightPillar;pedestal;planetaryRing;earthMesh;moonMesh;vgPortalGroup=new be;vgIcons=[];eonUniverseRings=new be;rewardModel=null;spotlight;results=[];rapidIndex=0;rapidRevealed=[];currentResult=null;phaseTimer=0;chargeProgress=0;isChargingInput=!1;autoRelease=!1;eonSilenceHit=!1;fireworkTimer=0;prevSkyPreset=null;constructor(e,t,i,n,s,o){this.scene=e,this.cameraRig=t,this.vfx=i,this.sound=n,this.sky=s,this.cb=o,this.buildStageAssets(),this.stage.visible=!1,this.scene.add(this.stage)}buildStageAssets(){this.spotlight=new Jh(16777215,2.5,65),this.spotlight.position.set(0,14,8),this.stage.add(this.spotlight),this.capMat=G({color:10135746,roughness:.14,metalness:.25,emissive:3908863,emissiveIntensity:.35});const e=new M(new fe(1.35,24,16,0,Math.PI*2,0,Math.PI/2),this.capMat),t=new M(new fe(1.35,24,16,0,Math.PI*2,Math.PI/2,Math.PI/2),G({color:16777215})),i=new M(new Ie(1.34,.14,10,28),G({color:16767291,metalness:.6}));i.rotation.x=Math.PI/2,this.capsuleGroup.add(e,t,i),this.stage.add(this.capsuleGroup),this.lightPillar=new M(new ie(2.8,4.4,95,24,1,!0),new qe({color:16770140,transparent:!0,opacity:.62,side:vt,depthWrite:!1})),this.lightPillar.position.y=46,this.lightPillar.visible=!1,this.stage.add(this.lightPillar),this.pedestal=new M(new ie(2.6,3.2,3.2,24),G({color:16766011,metalness:.68,roughness:.14})),this.pedestal.position.y=-3.5,this.pedestal.visible=!1,this.stage.add(this.pedestal),this.planetaryRing=new M(new Ie(4.2,.2,10,48),G({color:5439472,emissive:16732120,emissiveIntensity:.8})),this.planetaryRing.position.y=3.2,this.planetaryRing.rotation.x=1.22,this.planetaryRing.visible=!1,this.stage.add(this.planetaryRing),this.earthMesh=new be;const n=new M(new fe(9.5,28,22),G({color:2001151,roughness:.35})),s=new M(new fe(9.65,16,12,0,1.5,.8,1.2),G({color:4972644})),o=new M(new fe(9.65,16,12,2.5,1.8,1,1.1),G({color:5431403})),r=new M(new fe(10.4,24,18),new qe({color:5436159,transparent:!0,opacity:.24,side:Ct}));this.earthMesh.add(n,s,o,r),this.earthMesh.position.set(-14,62,-20),this.earthMesh.visible=!1,this.stage.add(this.earthMesh),this.moonMesh=new M(new fe(6.5,24,18),G({color:16774097,roughness:.42,emissive:16768896,emissiveIntensity:.16})),this.moonMesh.position.set(0,72,-45),this.moonMesh.visible=!1,this.stage.add(this.moonMesh);const l=new M(new Ie(6.8,.55,12,36),G({color:61695,emissive:61695,emissiveIntensity:.8})),c=new M(new Di(6.4,32),new qe({color:1706829,transparent:!0,opacity:.85,side:vt}));this.vgPortalGroup.add(l,c),this.vgPortalGroup.position.set(0,14,-4),this.vgPortalGroup.visible=!1,this.stage.add(this.vgPortalGroup);const h=[new xe(1.1,1.1,1.1),new ie(.7,.7,.2,16),new Ie(.75,.16,8,20),new ot(.85,0),new xe(1.4,.65,.35),new Ne(.45,1.8,4),new fe(.7,10,8)],d=[4972644,16766784,16762916,16770125,4125439,16732120,16726876];for(let p=0;p<14;p++){const g=new M(h[p%h.length],G({color:d[p%d.length],emissive:d[p%d.length],emissiveIntensity:.45}));g.visible=!1,this.vgIcons.push(g),this.stage.add(g)}const u=[61695,16732120,16770125,5439359];for(let p=0;p<4;p++){const g=new M(new Ie(7.5,.5,10,32),G({color:u[p],emissive:u[p],emissiveIntensity:.8}));g.position.set(0,85,-75-p*24),this.eonUniverseRings.add(g)}this.eonUniverseRings.visible=!1,this.stage.add(this.eonUniverseRings)}start(e,t,i=!1){this.results=e,this.rapidIndex=0,this.rapidRevealed=[],this.currentResult=e[e.length-1],this.prevSkyPreset=t,this.autoRelease=i,this.eonSilenceHit=!1,this.active=!0,this.stage.visible=!0,this.chargeProgress=0,this.isChargingInput=i,this.hideAllProps(),this.clearReward(),this.sound.setMusicPaused(!0),this.sky.setPreset(A0),this.cameraRig.overrideActive=!0,this.cameraRig.overrideFov=46,this.cameraRig.overrideRoll=0,this.cameraRig.overridePos.set(0,6.2,13.8),this.cameraRig.overrideLook.set(0,4.2,0),this.enterPhase("CHARGE")}hideAllProps(){this.capsuleGroup.visible=!1,this.lightPillar.visible=!1,this.pedestal.visible=!1,this.planetaryRing.visible=!1,this.earthMesh.visible=!1,this.moonMesh.visible=!1,this.vgPortalGroup.visible=!1,this.eonUniverseRings.visible=!1,this.vgIcons.forEach(e=>e.visible=!1),this.cb.onCityLookUp(!1)}setCharging(e){if(this.phase==="CHARGE"){if(!e&&this.isChargingInput&&this.chargeProgress>=.25){this.launchFromCharge();return}this.isChargingInput=e}}tapLaunch(){this.phase==="CHARGE"?(this.autoRelease=!0,this.isChargingInput=!0):this.phase==="REVEAL"?this.results.length>1?this.enterPhase("SUMMARY"):this.finish():this.phase==="SUMMARY"&&this.finish()}skip(){this.active&&(this.sound.stopGachaCharge(),this.cb.onImpactFrame("none"),this.hideAllProps(),this.phase!=="SUMMARY"?(this.rapidRevealed=[...this.results],this.spawnRewardPreview(this.results[this.results.length-1]),this.enterPhase("SUMMARY")):this.finish())}finish(){this.active=!1,this.phase="IDLE",this.stage.visible=!1,this.hideAllProps(),this.clearReward(),this.sound.stopGachaCharge(),this.sound.setMusicPaused(!1),this.cb.onImpactFrame("none"),this.cameraRig.overrideActive=!1,this.cameraRig.overrideRoll=0,this.prevSkyPreset&&this.sky.setPreset(this.prevSkyPreset),this.cb.onFinished()}enterPhase(e,t,i,n){this.phase=e,this.phaseTimer=0,this.cb.onPhaseUI({phase:e,charge:this.chargeProgress,currentResult:this.currentResult,allResults:this.results,rapidRevealed:this.rapidRevealed,bannerIcon:t,bannerTitle:i,bannerRarity:n})}launchFromCharge(){if(this.isChargingInput=!1,this.currentResult=this.results[this.results.length-1],this.results.length===5){this.sound.playGachaLaunch(),this.rapidIndex=0,this.enterPhase("RAPID_X5");return}this.dispatchRarityAnimation(this.currentResult.rarity)}dispatchRarityAnimation(e){this.hideAllProps(),this.setCapsuleColor(e),this.capsuleGroup.visible=!0,this.capsuleGroup.position.set(0,4.5,0),this.capsuleGroup.scale.setScalar(1),e==="common"?(this.sound.playJump(!1),this.enterPhase("COMMON_POP")):e==="rare"?(this.sound.playGachaLaunch(),this.enterPhase("RARE_SLAM")):e==="epic"?(this.sound.playGachaLaunch(),this.cameraRig.addShake(.45),this.enterPhase("EPIC_PLAZA_ORBIT","🟣","","epic")):e==="mythic"?(this.sound.playGachaLaunch(),this.cameraRig.addShake(.75),this.moonMesh.visible=!0,this.sky.setPreset(al),this.enterPhase("MYTHIC_MOON_ORBIT","🌙","","mythic")):e==="videogame"?(this.sound.playGachaCrack(1.4),this.cameraRig.addShake(.8),this.sky.setPreset(rl),this.vgPortalGroup.visible=!0,this.capsuleGroup.visible=!1,this.vgIcons.forEach(t=>t.visible=!0),this.enterPhase("VG_PORTAL_FUSE","🕹️","","videogame")):(this.sound.playEonPulse(),this.cameraRig.addShake(.85),this.cb.onCityLookUp(!0),this.enterPhase("EON_PLAZA_ZIP","✨","","supreme"))}setCapsuleColor(e){const t=Xt[e].hex;this.capMat.color.setHex(t),this.capMat.emissive.setHex(t),this.capMat.emissiveIntensity=e==="supreme"?.92:e==="videogame"?.8:.45}spawnRewardPreview(e){if(this.clearReward(),e.machine==="skins"){const t=Nn(Ni(e.id),e.newStars);t.root.scale.setScalar(e.rarity==="supreme"?1.8:1.48),this.rewardModel=t.root}else if(e.machine==="swords"){const t=zo(is(e.id));t.scale.setScalar(2.4),this.rewardModel=t}else{const t=qs(e.id),i=new be,n=new M(new ot(.95,1),G({color:t.colorA,emissive:t.colorB,emissiveIntensity:.55})),s=new M(new Ie(1.4,.12,8,24),G({color:t.colorB,emissive:t.colorA,emissiveIntensity:.5}));s.rotation.x=Math.PI/2,i.add(n,s),this.rewardModel=i}this.rewardModel.position.set(0,2.3,0),this.stage.add(this.rewardModel)}clearReward(){this.rewardModel&&(this.stage.remove(this.rewardModel),this.rewardModel=null)}update(e){if(this.active){if(this.phaseTimer+=e,this.phase==="CHARGE"){this.isChargingInput?(this.chargeProgress=Math.min(1,this.chargeProgress+e*(this.autoRelease?1.9:1.15)),this.sound.updateGachaCharge(!0,this.chargeProgress),this.cameraRig.addShake(.08+this.chargeProgress*.15),this.cameraRig.overridePos.set(0,6.2-this.chargeProgress*1.1,13.8-this.chargeProgress*3.8),this.cameraRig.overrideFov=46-this.chargeProgress*6,Math.random()<e*36&&this.vfx.spawnInwardSpark(new x(0,4.6,0),4.5,16770125),this.cb.onPhaseUI({phase:"CHARGE",charge:this.chargeProgress,currentResult:this.currentResult,allResults:this.results,rapidRevealed:this.rapidRevealed}),this.chargeProgress>=1&&this.launchFromCharge()):(this.sound.updateGachaCharge(!1,0),this.chargeProgress=Math.max(0,this.chargeProgress-e*.6));return}if(this.phase==="RAPID_X5"){if(Math.floor(this.phaseTimer/.36)>this.rapidIndex&&this.rapidIndex<4){const n=this.results[this.rapidIndex];this.rapidRevealed.push(n),this.rapidIndex++;const s=(this.rapidIndex-2.5)*2.8,o=new x(s,2.2,2);this.vfx.spawnBurst(o,Xt[n.rarity].hex,18,8),this.sound.playGachaReveal(n.rarity==="supreme"?"epic":n.rarity),this.cb.onPhaseUI({phase:"RAPID_X5",charge:1,currentResult:n,allResults:this.results,rapidRevealed:this.rapidRevealed})}this.cameraRig.overridePos.set(0,7.5,16.5),this.cameraRig.overrideLook.set(0,3,0),this.phaseTimer>=.36*4.3&&this.dispatchRarityAnimation(this.results[this.results.length-1].rarity);return}if(this.phase==="COMMON_POP"){const t=Math.min(1,this.phaseTimer/.85),i=2.4+Math.sin(t*Math.PI)*5.2;this.capsuleGroup.position.set(0,i,0),this.capsuleGroup.rotation.y+=e*7,this.cameraRig.overridePos.set(0,5.4,12.2),this.cameraRig.overrideLook.set(0,i,0),t>=1&&this.triggerReveal();return}if(this.phase==="RARE_SLAM"){const t=Math.min(1,this.phaseTimer/1.15),i=t<.55?2.4+Math.sin(t/.55*Math.PI*.5)*14:Ce.lerp(16.4,2,Math.pow((t-.55)/.45,2));this.capsuleGroup.position.set(0,i,0),this.capsuleGroup.rotation.y+=e*13,Math.random()<e*36&&this.vfx.spawnBurst(this.capsuleGroup.position,2858495,2,4,.85,-4),this.cameraRig.overridePos.set(0,6.2,13.5),this.cameraRig.overrideLook.set(0,Math.max(3,i*.7),0),t>=1&&(this.cameraRig.addShake(.65),this.vfx.spawnShockwave(new x(0,1.5,0),2858495,9,.4),this.triggerReveal());return}if(this.phase==="EPIC_PLAZA_ORBIT"){const t=Math.min(1,this.phaseTimer/1.9);if(t<.78){const i=t/.78,n=i*Math.PI*2,s=22*(1-i*.25),o=7+Math.sin(i*Math.PI)*6;this.capsuleGroup.position.set(Math.cos(n)*s,o,Math.sin(n)*s),this.vfx.spawnBurst(this.capsuleGroup.position,12143615,3,5,1.1,0),this.cameraRig.overridePos.set(0,16,28),this.cameraRig.overrideLook.copy(this.capsuleGroup.position)}else{const i=(t-.78)/.22;this.capsuleGroup.position.lerp(new x(0,2,0),i),this.cameraRig.overridePos.set(0,7,14),this.cameraRig.overrideLook.set(0,3,0)}this.capsuleGroup.rotation.y+=e*16,t>=1&&(this.cameraRig.addShake(.85),this.vfx.spawnShockwave(new x(0,1.6,0),12143615,13,.45),this.vfx.spawnConfetti(new x(0,4,0),50,11),this.triggerReveal());return}if(this.phase==="MYTHIC_MOON_ORBIT"){const t=Math.min(1,this.phaseTimer/3);if(this.moonMesh.rotation.y+=e*.5,t<.35){const i=t/.35;this.capsuleGroup.position.set(0,Ce.lerp(4,72,i),Ce.lerp(0,-34,i)),this.cameraRig.overridePos.set(8,this.capsuleGroup.position.y-4,this.capsuleGroup.position.z+18),this.cameraRig.overrideLook.copy(this.capsuleGroup.position)}else if(t<.76){const n=(t-.35)/.41*Math.PI*2;this.capsuleGroup.position.set(Math.cos(n)*10.5,72+Math.sin(n*2)*2.5,-45+Math.sin(n)*10.5),this.cameraRig.overridePos.set(0,76,-24),this.cameraRig.overrideLook.copy(this.moonMesh.position)}else{const i=(t-.76)/.24;this.capsuleGroup.position.set(0,Ce.lerp(72,2,i*i),Ce.lerp(-34,0,i)),this.cameraRig.overridePos.set(0,8,16),this.cameraRig.overrideLook.set(0,Math.max(3,this.capsuleGroup.position.y*.4),0)}this.vfx.spawnBurst(this.capsuleGroup.position,Math.random()>.4?16761902:16729370,3,6,1.2,0),t>=1&&(this.moonMesh.visible=!1,this.cb.onImpactFrame("bw"),this.cameraRig.addShake(1.3),this.sky.setPreset(ol,!0),this.lightPillar.visible=!0,this.lightPillar.material.color.setHex(16768845),this.vfx.spawnShockwave(new x(0,1.8,0),16761902,18,.55),this.triggerReveal());return}if(this.phase==="VG_PORTAL_FUSE"){const t=Math.min(1,this.phaseTimer/3);this.vgPortalGroup.rotation.z+=e*2.5;const i=new x(0,14,-4);if(t<.72){const n=t/.72,s=n<.45?Ce.lerp(.5,9.5,n/.45):Ce.lerp(9.5,.2,(n-.45)/.55);this.vgIcons.forEach((o,r)=>{const l=r/this.vgIcons.length*Math.PI*2+this.phaseTimer*4.2;o.position.set(Math.cos(l)*s,14+Math.sin(l*2)*s*.35,-4+Math.sin(l)*s),o.rotation.x+=e*5,o.rotation.y+=e*6}),this.cameraRig.overridePos.set(0,8.5,19),this.cameraRig.overrideLook.copy(i)}else{const n=(t-.72)/.28;this.vgIcons.forEach(s=>s.visible=!1),this.capsuleGroup.visible=!0,this.capsuleGroup.position.set(0,Ce.lerp(14,2,n*n),Ce.lerp(-4,0,n)),this.vfx.spawnPixelBurst(this.capsuleGroup.position,4),this.cameraRig.overridePos.set(0,6.5,14),this.cameraRig.overrideLook.set(0,4,0)}t>=1&&(this.vgPortalGroup.visible=!1,this.cb.onImpactFrame("flash"),this.cameraRig.addShake(1.35),this.vfx.spawnPixelBurst(new x(0,3.5,0),55),this.triggerReveal());return}if(this.phase==="EON_PLAZA_ZIP"){const t=Math.min(1,this.phaseTimer/2.2),i=t*Math.PI*2.5,n=24*(1-t*.3),s=7+t*18;this.capsuleGroup.position.set(Math.cos(i)*n,s,Math.sin(i)*n),this.vfx.spawnRainbowTrail(this.capsuleGroup.position,this.phaseTimer*6),this.cameraRig.overridePos.set(0,1.8,16),this.cameraRig.overrideLook.copy(this.capsuleGroup.position),this.cameraRig.overrideFov=54,t>=1&&(this.cb.onCityLookUp(!1),this.sky.setPreset(al,!0),this.earthMesh.visible=!0,this.moonMesh.visible=!0,this.sound.playEonWorldWhoosh(1),this.enterPhase("EON_EARTH_MOON","🌍🌙","","supreme"));return}if(this.phase==="EON_EARTH_MOON"){const t=Math.min(1,this.phaseTimer/2.8);if(this.earthMesh.rotation.y+=e*.4,this.moonMesh.rotation.y+=e*.6,t<.5){const i=t/.5;this.capsuleGroup.position.set(Ce.lerp(-24,0,i),Ce.lerp(56,72,i),Ce.lerp(-8,-36,i)),this.cameraRig.overridePos.set(this.capsuleGroup.position.x+12,this.capsuleGroup.position.y+2,this.capsuleGroup.position.z+18),this.cameraRig.overrideLook.copy(this.earthMesh.position)}else{const n=(t-.5)/.5*Math.PI*2;this.capsuleGroup.position.set(Math.cos(n)*10,72,-45+Math.sin(n)*10),this.cameraRig.overridePos.set(0,76,-24),this.cameraRig.overrideLook.copy(this.moonMesh.position)}this.vfx.spawnRainbowTrail(this.capsuleGroup.position,this.phaseTimer*7),t>=1&&(this.earthMesh.visible=!1,this.moonMesh.visible=!1,this.eonUniverseRings.visible=!0,this.sound.playEonWorldWhoosh(3),this.enterPhase("EON_VG_UNIVERSES","🕹️🌌","","supreme"));return}if(this.phase==="EON_VG_UNIVERSES"){const t=Math.min(1,this.phaseTimer/2.4),i=Ce.lerp(-65,-160,t);this.capsuleGroup.position.set(Math.sin(t*10)*2.2,85+Math.cos(t*8)*1.5,i),this.eonUniverseRings.children.forEach((n,s)=>n.rotation.z+=e*(2.5+s)),this.vfx.spawnPixelBurst(this.capsuleGroup.position,4),this.cameraRig.overridePos.set(0,86.5,i+12),this.cameraRig.overrideLook.set(0,85,i-18),this.cameraRig.overrideFov=62,t>=1&&(this.eonUniverseRings.visible=!1,this.sky.setPreset(ll,!0),this.capsuleGroup.position.set(0,12,0),this.eonSilenceHit=!1,this.enterPhase("EON_GALAXY_ABSORB","✨","","supreme"));return}if(this.phase==="EON_GALAXY_ABSORB"){const t=Math.min(1,this.phaseTimer/2.4);t<.85?(this.sound.updateGachaCharge(!0,t/.85),this.capsuleGroup.scale.setScalar(1.3+t*1.4),this.capsuleGroup.rotation.y+=e*(10+t*35),this.cameraRig.addShake(.18+t*.48),this.vfx.spawnInwardSpark(this.capsuleGroup.position,12,5439472),this.vfx.spawnInwardSpark(this.capsuleGroup.position,11,16732120),this.vfx.spawnInwardSpark(this.capsuleGroup.position,10,16770125)):this.eonSilenceHit||(this.eonSilenceHit=!0,this.sound.stopGachaCharge()),this.cameraRig.overridePos.set(0,10,18-t*4),this.cameraRig.overrideLook.copy(this.capsuleGroup.position),this.cameraRig.overrideFov=48,t>=1&&(this.sound.playEonBassPom(2),this.cb.onImpactFrame("crimson"),this.cameraRig.addShake(1.5),this.vfx.spawnShockwave(new x(0,3,0),16732120,26,.65),this.vfx.spawnShockwave(new x(0,3,0),5439472,20,.55),this.vfx.spawnShockwave(new x(0,3,0),16770125,32,.75),this.vfx.spawnConfetti(new x(0,7,0),110,18),this.enterPhase("EON_PUM","💥","¡PUM!","supreme"));return}if(this.phase==="EON_PUM"){this.phaseTimer>=.25&&this.cb.onImpactFrame("none"),this.phaseTimer>=.85&&this.triggerReveal();return}if(this.phase==="REVEAL"||this.phase==="SUMMARY"){const t=this.currentResult.rarity,i=t==="mythic"||t==="videogame"||t==="supreme";if(this.pedestal.visible=!0,this.pedestal.position.y=Ce.lerp(this.pedestal.position.y,.6,Math.min(1,e*7)),this.rewardModel)if(t==="supreme"){const s=Math.max(0,1-this.phaseTimer/1.5);this.rewardModel.position.y=2.4+s*7+Math.sin(this.phaseTimer*2.5)*.14,this.rewardModel.rotation.y+=e*1.1}else{const s=this.phaseTimer<.45?Math.sin(this.phaseTimer/.45*Math.PI)*2.2:0;this.rewardModel.position.y=2.3+s+Math.sin(this.phaseTimer*3.2)*.12,this.rewardModel.rotation.y+=e*(this.phaseTimer<.5?10:1.4)}t==="supreme"&&(this.planetaryRing.visible=!0,this.planetaryRing.rotation.z+=e*2.4),i&&(this.fireworkTimer-=e,this.fireworkTimer<=0&&(this.fireworkTimer=t==="supreme"?.32:.62,this.vfx.spawnFirework(new x((Math.random()-.5)*12,6.5+Math.random()*5,-3))));const n=Math.sin(this.phaseTimer*.65)*.32;this.cameraRig.overridePos.set(Math.sin(n)*9.5,4.4,Math.cos(n)*9.5),this.cameraRig.overrideLook.set(0,3.3,0),this.cameraRig.overrideFov=40}}}triggerReveal(){const e=this.currentResult,t=e.rarity;this.capsuleGroup.visible=!1,this.cb.onImpactFrame("none"),this.sound.playGachaReveal(t);const i=Xt[t].hex;this.vfx.spawnBurst(new x(0,3,0),i,t==="supreme"?60:34,12),this.vfx.spawnShockwave(new x(0,2.2,0),i,t==="supreme"?18:9,.5),this.vfx.spawnConfetti(new x(0,4.5,0),t==="supreme"?95:42,12,t==="mythic");const n=this.pedestal.material;n.color.setHex(i),n.emissive.setHex(i),n.emissiveIntensity=.25,this.pedestal.position.y=-3.2,t==="mythic"?(this.sky.setPreset(ol),this.lightPillar.visible=!0):t==="videogame"?(this.sky.setPreset(rl),this.lightPillar.visible=!0):t==="supreme"?(this.sky.setPreset(ll),this.lightPillar.visible=!0,this.planetaryRing.visible=!0):(this.lightPillar.visible=!1,this.planetaryRing.visible=!1),this.spawnRewardPreview(e),this.rapidRevealed=[...this.results],this.enterPhase("REVEAL",Xt[t].badgeIcon,e.name,t)}}const R0=[{name:"PixelMax",skinId:"skin_135",swordId:"sword_085",footId:"foot_035"},{name:"SonicFlash",skinId:"skin_144",swordId:"sword_094",footId:"foot_044"},{name:"KirbyPop",skinId:"skin_139",swordId:"sword_089",footId:"foot_039"},{name:"PikaVolt",skinId:"skin_142",swordId:"sword_092",footId:"foot_042"},{name:"KnightVoid",skinId:"skin_143",swordId:"sword_093",footId:"foot_043"},{name:"Chief117",skinId:"skin_149",swordId:"sword_099",footId:"foot_049"}];class P0{group=new be;peers=[];connectedLiveServer=!1;roomCode="ORB-7742";ws=null;vfx;elapsed=0;constructor(e,t){this.vfx=t,e.add(this.group)}tryConnectServer(e,t){this.roomCode=t||"ORB-7742";try{this.ws=new WebSocket(e),this.ws.onopen=()=>{this.connectedLiveServer=!0},this.ws.onerror=()=>{this.connectedLiveServer=!1}}catch{this.connectedLiveServer=!1}}spawnPeers(e,t){this.clear(),[...R0].sort(()=>Math.random()-.5).slice(0,e).forEach((n,s)=>{const o=Ni(n.skinId),r=is(n.swordId),l=qs(n.footId),c=Nn(o,2,r),h=s/Math.max(1,e)*Math.PI*2,d=new x(t.x+Math.cos(h)*3.5,t.y,t.z+Math.sin(h)*3.5);c.root.position.copy(d),this.group.add(c.root),this.peers.push({id:`peer_${s}`,nickname:n.name,skin:o,sword:r,footstep:l,pos:d,vel:new x,yaw:0,score:0,alive:!0,hasCrown:!1,rig:c,aiTimer:.4+Math.random(),aiTarget:d.clone(),footTimer:0})})}updateCoopTeammates(e,t,i){this.elapsed+=e;for(let n=0;n<this.peers.length;n++){const s=this.peers[n];if(!s.alive)continue;const r=(i&&i.distanceTo(t)<16?i:t.clone().add(new x(Math.cos(n*2.1)*3.2,0,Math.sin(n*2.1)*3.2))).clone().sub(s.pos),l=r.length();l>20?s.pos.copy(t).add(new x((n-1)*2.5,1,2)):l>1.5&&(r.normalize(),s.pos.addScaledVector(r,8.8*e),s.yaw=Math.atan2(r.x,r.z),s.footTimer-=e,s.footTimer<=0&&(s.footTimer=.22,this.vfx.spawnFootstep(s.pos,s.footstep,this.elapsed,!1))),s.rig.root.position.copy(s.pos),s.rig.root.rotation.y=s.yaw,s.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*9+n))*.18,s.rig.rightArm.rotation.x=i&&l<3?Math.sin(this.elapsed*18)*1.4:Math.sin(this.elapsed*9+n)*.5}}clear(){for(const e of this.peers)this.group.remove(e.rig.root);this.peers=[]}}class L0{group=new be;platforms=[];solidColliders=[];fences=[];interactables=[];parkourGoalPos=new x(0,16,-68);pvpTimeLeft=35;pvpPlayerKills=0;pvpWithAbilities=!1;trophyMesh=null;elapsed=0;cb;constructor(e,t){this.cb=t,e.add(this.group)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.solidColliders=[],this.fences=[],this.interactables=[],this.trophyMesh=null}buildOnlineLobby(e,t){this.clear();const i=new M(new ie(28,26,2.2,48),G({color:2499161,map:ri("neon",8,8),roughness:.25}));i.position.y=-1.1;const n=new M(new Ie(27.8,.6,10,64),G({color:61695,emissive:55807,emissiveIntensity:.6}));n.rotation.x=Math.PI/2,this.group.add(i,n),this.platforms.push({id:"op_floor",minX:-27,maxX:27,minY:-2.2,maxY:0,minZ:-27,maxZ:27,kind:"solid"});const s=new M(new ot(2.2,1),G({color:5439472,emissive:4125439,emissiveIntensity:.65}));s.position.y=4.2;const o=new M(new ie(2.4,2.8,1.4,16),G({color:16766784}));o.position.y=.7,this.group.add(o,s),this.solidColliders.push({id:"op_spire",x:0,z:0,radius:2.7,minY:0,maxY:6});const r=(l,c,h,d,u,p,g,y)=>{const m=new be;m.position.set(c,0,h),m.rotation.y=Math.atan2(-c,-h);const f=new M(new ie(2.6,2.9,.36,20),G({color:d}));f.position.y=.18;const b=new M(new Ie(2.3,.28,10,28),G({color:d,emissive:d,emissiveIntensity:.5}));b.position.y=2.6,m.add(f,b),this.group.add(m),this.solidColliders.push({id:`op_a_${l}`,x:c,z:h,radius:1.8,minY:0,maxY:5}),this.interactables.push({id:l,icon:u,label:p,sublabel:g,color:`#${d.toString(16).padStart(6,"0")}`,pos:new x(c,1.8,h),radius:4.4,action:y})};r("op_coop",-16,-10,4972644,"🤝","🤝 NIVELES CO-OP","Juega los 6 Mundos en equipo",()=>this.cb.onOpenCoop()),r("op_parkour",0,-18,16766784,"🏔️","🏔️ PARKOUR MULTIVERSO","Sube hasta el Trofeo de la Cima",()=>this.cb.onStartParkour()),r("op_mini",16,-10,16732120,"🎮","🎮 4 MINIJUEGOS","Hexágonos · Monedas · Corona · Carrera",()=>this.cb.onOpenMinigames()),r("op_pvp_norm",-14,12,2858495,"⚔️","⚔️ PVP NORMAL","Sin habilidades · 100% igualdad",()=>this.cb.onStartPvp(!1)),r("op_pvp_ab",14,12,t?16739866:7042188,t?"🔥":"🔒",t?"🔥 PVP CON HABILIDADES":"🔒 PVP CON HABILIDADES",t?"Usa tu Nivel y Mejoras de Arena de Bichos":"Termina el Modo Historia para desbloquear",()=>this.cb.onStartPvp(!0)),r("op_back",0,20,4125439,"🏝️","🏝️ VOLVER A PLAZA PRINCIPAL","Regresar al nexo",()=>this.cb.onReturnMainPlaza()),e.spawnPeers(5,new x(0,.2,4))}buildParkourCourse(e){this.clear();const t=G({color:16777215,map:ri("candy",2,2),roughness:.25}),i=G({color:4125439,emissive:55807,emissiveIntensity:.35}),n=G({color:16766784}),s=(o,r,l,c,h,d,u=!1)=>{const p=new be,g=new M(new xe(h,1.4,d),t);g.position.y=-.7;const y=new M(new xe(h+.28,.28,d+.28),i);y.position.y=-.14,p.add(g,y),p.position.set(r,l,c),this.group.add(p),this.platforms.push({id:o,minX:r-h*.5,maxX:r+h*.5,minY:l-1.4,maxY:l,minZ:c-d*.5,maxZ:c+d*.5,kind:u?"moving":"solid",mesh:p,moveOrigin:new x(r,l,c),moveAxis:new x(1,0,0),moveAmp:4,moveSpeed:1.5,movePhase:0,lastDelta:new x})};s("pk_0",0,0,0,10,10);for(let o=1;o<=8;o++){const r=(o%2===0?-1:1)*4.5;if(s(`pk_${o}`,r,o*1.9,-o*8.2,6.2,6.2,o===4||o===7),o===3||o===6){this.fences.push({x1:r-3,z1:-o*8.2,x2:r+3,z2:-o*8.2,baseY:o*1.9,height:.62});const l=new M(new xe(6,.5,.2),n);l.position.set(r,o*1.9+.3,-o*8.2),this.group.add(l)}}return this.parkourGoalPos.set(0,16.2,-74),s("pk_top",0,16.2,-74,12,12),this.trophyMesh=new M(new ot(1.6,0),G({color:16766784,metalness:.85,roughness:.1,emissive:16755200,emissiveIntensity:.6})),this.trophyMesh.position.set(0,18.6,-74),this.group.add(this.trophyMesh),e.spawnPeers(3,new x(0,.5,0)),new x(0,.5,2)}buildPvpArena(e,t){this.clear(),this.pvpWithAbilities=t,this.pvpTimeLeft=35,this.pvpPlayerKills=0;const i=new M(new ie(19,18,2,32),G({color:t?4004190:1920399,map:ri("neon",6,6),roughness:.28}));i.position.y=-1;const n=new M(new Ie(19,.45,10,48),G({color:t?16739866:4125439,emissive:t?16729370:55807,emissiveIntensity:.6}));return n.rotation.x=Math.PI/2,this.group.add(i,n),this.platforms.push({id:"pvp_floor",minX:-18,maxX:18,minY:-2,maxY:0,minZ:-18,maxZ:18,kind:"solid"}),e.spawnPeers(3,new x(0,.4,-6)),new x(0,.5,11)}update(e,t,i,n,s,o,r,l){this.elapsed+=e,this.trophyMesh&&(this.trophyMesh.rotation.y+=e*2.2);for(const c of this.platforms)if(c.kind==="moving"&&c.moveOrigin&&c.moveAxis&&c.mesh){c.movePhase=(c.movePhase??0)+e*(c.moveSpeed??1.5);const h=c.mesh.position.x,d=c.moveOrigin.x+Math.sin(c.movePhase)*(c.moveAmp??4),u=d-h;c.mesh.position.x=d,c.minX+=u,c.maxX+=u,c.lastDelta&&c.lastDelta.set(u,0,0)}n?t.peers.forEach((c,h)=>{const d=this.elapsed*.35+h*1.3,u=Math.cos(d)*(8+h%3*3.5),p=Math.sin(d)*(8+h%3*3.5),g=new x(u-c.pos.x,0,p-c.pos.z);g.length()>.4&&(g.normalize(),c.pos.addScaledVector(g,3.2*e),c.yaw=Math.atan2(g.x,g.z)),c.rig.root.position.copy(c.pos),c.rig.root.rotation.y=c.yaw,c.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*7+h))*.16}):s&&(this.pvpTimeLeft-=e,t.peers.forEach((c,h)=>{const d=i.clone().sub(c.pos).setY(0);d.length()>1.8&&(d.normalize(),c.pos.addScaledVector(d,(5.2+h*.4)*e),c.yaw=Math.atan2(d.x,d.z)),c.rig.root.position.copy(c.pos),c.rig.root.rotation.y=c.yaw,c.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*9+h))*.2}))}}class I0{group=new be;platforms=[];fences=[];active=!1;currentId="hex_fall";timeLeft=30;playerScore=0;playerHasCrown=!1;spawnPoint=new x(0,1,0);coins=[];crownMesh=null;raceGoalZ=-110;coinSpawnTimer=0;elapsed=0;vfx;sound;onFinished;constructor(e,t,i){this.vfx=t,this.sound=i,e.add(this.group)}clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.platforms=[],this.fences=[],this.coins=[],this.crownMesh=null,this.active=!1}start(e,t){if(this.clear(),this.active=!0,this.currentId=e,this.playerScore=0,this.playerHasCrown=!1,this.timeLeft=e==="crystal_race"?40:28,this.elapsed=0,e==="hex_fall"){this.spawnPoint.set(0,1,0);const i=[16732120,4125439,16767291,5439359,12143615];for(let n=-3;n<=3;n++)for(let s=-3;s<=3;s++){const o=n*3.3+(s%2===0?0:1.6),r=s*3.1,l=G({color:i[Math.abs(n+s)%i.length],roughness:.18}),c=new M(new ie(1.65,1.65,.7,6),l);c.position.set(o,-.35,r),this.group.add(c),this.platforms.push({id:`hex_${n}_${s}`,minX:o-1.6,maxX:o+1.6,minY:-.7,maxY:0,minZ:r-1.6,maxZ:r+1.6,kind:"hex_tile",mesh:c,stepped:!1,fallTimer:.75,fallen:!1})}t.spawnPeers(3,new x(0,.4,0))}else if(e==="coin_rain"||e==="crown_tag"){this.spawnPoint.set(0,.5,8);const i=new M(new ie(18,17,2,32),G({color:e==="coin_rain"?3679352:2259176,roughness:.28}));i.position.y=-1,this.group.add(i),this.platforms.push({id:"mg_arena",minX:-17,maxX:17,minY:-2,maxY:0,minZ:-17,maxZ:17,kind:"solid"}),t.spawnPeers(3,new x(0,.4,-4)),e==="crown_tag"&&(this.crownMesh=new M(new ie(.65,.45,.65,8),G({color:16766784,metalness:.85,roughness:.1,emissive:16755200,emissiveIntensity:.55})),this.crownMesh.position.set(0,1.5,0),this.group.add(this.crownMesh),t.peers[0].hasCrown=!0)}else{this.spawnPoint.set(0,.5,4),this.raceGoalZ=-108;const i=new M(new xe(14,2,124),G({color:4125439,roughness:.25}));i.position.set(0,-1,-52),this.group.add(i),this.platforms.push({id:"race_track",minX:-7,maxX:7,minY:-2,maxY:0,minZ:-114,maxZ:10,kind:"solid"});const n=G({color:16732043});for(let o=-14;o>=-94;o-=20){this.fences.push({x1:-6.8,z1:o,x2:6.8,z2:o,baseY:0,height:.62});const r=new M(new xe(13.6,.55,.24),n);r.position.set(0,.3,o),this.group.add(r)}const s=new M(new ot(2.2,0),G({color:16770125,emissive:16755200,emissiveIntensity:.7}));s.position.set(0,2.8,this.raceGoalZ),this.group.add(s),t.spawnPeers(3,new x(0,.4,4)),t.peers.forEach((o,r)=>o.pos.set((r-1)*3.5,.2,4))}}update(e,t,i,n){if(this.active){if(this.elapsed+=e,this.timeLeft-=e,this.currentId==="hex_fall"){for(const o of this.platforms)if(!(o.kind!=="hex_tile"||o.fallen)){for(const r of n.peers)r.alive&&Math.abs(r.pos.x-(o.minX+o.maxX)*.5)<1.5&&Math.abs(r.pos.z-(o.minZ+o.maxZ)*.5)<1.5&&(o.stepped=!0);o.stepped&&(o.fallTimer=(o.fallTimer??.75)-e,o.mesh&&(o.mesh.position.y=-.35-Math.max(0,.4-o.fallTimer)*.5),o.fallTimer<=0&&(o.fallen=!0,o.mesh&&(o.mesh.visible=!1)))}t.y>-2&&(this.playerScore+=e*10);const s=this.platforms.filter(o=>!o.fallen);for(const o of n.peers){if(!o.alive)continue;o.score+=e*10;const r=s[Math.floor((this.elapsed*.7+o.aiTimer*7)%Math.max(1,s.length))];if(r){const l=(r.minX+r.maxX)*.5,c=(r.minZ+r.maxZ)*.5;o.pos.x=Ce.lerp(o.pos.x,l,e*2.5),o.pos.z=Ce.lerp(o.pos.z,c,e*2.5),o.rig.root.position.copy(o.pos)}else o.alive=!1,o.rig.root.visible=!1}t.y<-6&&this.finishMinigame(i,n)}else if(this.currentId==="coin_rain"){if(this.coinSpawnTimer-=e,this.coinSpawnTimer<=0&&this.coins.length<24){this.coinSpawnTimer=.35;const s=Math.random()*Math.PI*2,o=Math.random()*14,r=new x(Math.cos(s)*o,.9,Math.sin(s)*o),l=new M(new ot(.55,0),G({color:16766784,emissive:16755200,emissiveIntensity:.4}));l.position.copy(r),this.group.add(l),this.coins.push({mesh:l,pos:r})}for(let s=this.coins.length-1;s>=0;s--){const o=this.coins[s];if(o.mesh.rotation.y+=e*4,o.pos.distanceTo(t)<1.8){this.playerScore+=10,this.sound.playCoin(),this.vfx.spawnBurst(o.pos,16770125,8,6),this.group.remove(o.mesh),this.coins.splice(s,1);continue}for(const r of n.peers)if(o.pos.distanceTo(r.pos)<1.6){r.score+=10,this.group.remove(o.mesh),this.coins.splice(s,1);break}}for(const s of n.peers){const r=(this.coins[0]?.pos??new x(0,0,0)).clone().sub(s.pos).setY(0);r.length()>.5&&s.pos.addScaledVector(r.normalize(),6.8*e),s.rig.root.position.copy(s.pos)}}else if(this.currentId==="crown_tag"){this.playerHasCrown&&(this.playerScore+=e*15,this.crownMesh&&this.crownMesh.position.set(t.x,t.y+2.4,t.z));for(const s of n.peers){if(s.hasCrown){s.score+=e*15,this.crownMesh&&this.crownMesh.position.set(s.pos.x,s.pos.y+2.4,s.pos.z);const o=s.pos.clone().sub(t).setY(0).normalize();s.pos.addScaledVector(o,6.2*e);const r=Math.hypot(s.pos.x,s.pos.z);r>15&&s.pos.multiplyScalar(15/r),s.pos.distanceTo(t)<1.8&&(s.hasCrown=!1,this.playerHasCrown=!0,this.sound.playMedal(),this.vfx.spawnBurst(t,16766784,18,8))}else{const r=(this.playerHasCrown?t:n.peers.find(l=>l.hasCrown)?.pos??new x).clone().sub(s.pos).setY(0);r.length()>.5&&s.pos.addScaledVector(r.normalize(),6*e),this.playerHasCrown&&s.pos.distanceTo(t)<1.45&&(this.playerHasCrown=!1,s.hasCrown=!0,this.sound.playHurt())}s.rig.root.position.copy(s.pos)}}else if(this.currentId==="crystal_race"){this.playerScore=Math.max(0,Math.round(4-t.z));for(const s of n.peers)s.pos.z-=(7.2+s.aiTimer%1.4)*e,s.score=Math.max(0,Math.round(4-s.pos.z)),s.rig.root.position.copy(s.pos),s.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*8+s.aiTimer*4))*.45;if(t.z<=this.raceGoalZ+2.5){this.playerScore+=200,this.finishMinigame(i,n);return}}this.timeLeft<=0&&this.finishMinigame(i,n)}}finishMinigame(e,t){this.active=!1;const i=[{name:e,isPlayer:!0,score:Math.round(this.playerScore)},...t.peers.map(o=>({name:o.nickname,isPlayer:!1,score:Math.round(o.score)}))].sort((o,r)=>r.score-o.score),n=i.findIndex(o=>o.isPlayer),s=n===0?40:n===1?25:15;this.sound.playVictoryFanfare(),this.onFinished?.(i,s)}}const D0={},Da="orbverse_google_client_id",Ua="orbverse_google_account";function U0(a){try{const e=a.split(".");if(e.length<2)return null;const t=e[1].replace(/-/g,"+").replace(/_/g,"/"),i=t+"=".repeat((4-t.length%4)%4),n=atob(i),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);const o=new TextDecoder().decode(s);return JSON.parse(o)}catch{return null}}class N0{user=null;initializedClientId="";onAuthChange=null;constructor(){this.user=this.loadStoredUser()}loadStoredUser(){try{const e=localStorage.getItem(Ua);if(!e)return null;const t=JSON.parse(e);if(t.sub&&t.email)return{sub:t.sub,name:t.name||t.email.split("@")[0],email:t.email,picture:t.picture||""}}catch{}return null}getUser(){return this.user}getClientId(){const e=D0?.VITE_GOOGLE_CLIENT_ID?.trim();if(e)return e;try{return(localStorage.getItem(Da)??"").trim()}catch{return""}}setClientId(e){const t=e.trim();try{t?localStorage.setItem(Da,t):localStorage.removeItem(Da)}catch{}this.initializedClientId=""}isConfigured(){return this.getClientId().length>10}ensureInitialized(){const e=this.getClientId();return!e||!window.google?.accounts?.id?!1:(this.initializedClientId!==e&&(window.google.accounts.id.initialize({client_id:e,ux_mode:"popup",callback:t=>{if(!t.credential)return;const i=U0(t.credential);if(!i||typeof i.sub!="string")return;const n={sub:i.sub,name:typeof i.name=="string"?i.name:"Jugador Google",email:typeof i.email=="string"?i.email:"",picture:typeof i.picture=="string"?i.picture:""};this.setUser(n)}}),this.initializedClientId=e),!0)}setUser(e){this.user=e;try{e?localStorage.setItem(Ua,JSON.stringify(e)):localStorage.removeItem(Ua)}catch{}this.onAuthChange?.(e)}renderGoogleButton(e){return e.innerHTML="",this.ensureInitialized()?(window.google.accounts.id.renderButton(e,{theme:"filled_blue",size:"large",shape:"pill",text:"signin_with",locale:"es",width:280}),!0):!1}signOut(){try{window.google?.accounts?.id?.disableAutoSelect()}catch{}this.setUser(null)}}class k0{root;save;input;sound;cb;modal="none";settingsTab="volume";showroomTab="skins";resetConfirm=!1;googleAuth;titleGoogleSlot;dialogueQueue=[];currentLine=null;typedChars=0;typeTimer=0;dialogueDoneCb=null;dialogueLayer;dialogueTextEl=null;hudWrap;heartsRow;coinsVal;gemsVal;medalsVal;comboEl;feverFill;feverLabel;bossBarWrap;bossNameEl;bossFillEl;topPillWrap;interactPill;activeInteract=null;titleOverlay;touchOverlay;modalLayer;gachaLayer;toastLayer;toastTimer=0;joyPointerId=null;joyKnob;joyBase;constructor(e,t,i,n,s){this.root=e,this.save=t,this.input=i,this.sound=n,this.cb=s,this.googleAuth=new N0;const o=this.googleAuth.getUser();o&&this.save.setGoogleAccount(o.sub,o.name),this.googleAuth.onAuthChange=r=>{this.save.setGoogleAccount(r?r.sub:null,r?.name),this.renderTitleGoogleSlot(),r?(this.sound.playMedal(),this.showToast("✅ Sesión iniciada",r.name),this.modal==="google"?this.closeModal():this.modal==="settings"&&this.openSettings(!0)):(this.showToast("👋 Sesión cerrada","Cuenta de Google desconectada"),this.modal==="google"?this.closeModal():this.modal==="settings"&&this.openSettings(!0))},this.buildBaseDOM(),this.input.onTouchModeChange=r=>this.updateTouchVisibility(r)}buildBaseDOM(){this.root.innerHTML="",this.titleOverlay=document.createElement("div"),this.titleOverlay.className="title-overlay",this.titleOverlay.innerHTML=`
      <div class="title-logo-wrap">
        <div class="title-orb-ring"></div>
        <div class="title-logo">ORBVERSE!</div>
      </div>
      <button class="btn-play-giant ui-interactive" id="btn-start-play">JUGAR</button>
      <div id="title-google-slot" style="margin-top:16px"></div>
    `,this.root.appendChild(this.titleOverlay),this.titleOverlay.querySelector("#btn-start-play").addEventListener("click",()=>{this.sound.playUIPop(!0),this.cb.onStartGame()}),this.titleGoogleSlot=this.titleOverlay.querySelector("#title-google-slot"),this.renderTitleGoogleSlot(),this.hudWrap=document.createElement("div"),this.hudWrap.style.display="none",this.hudWrap.innerHTML=`
      <div class="hud-top">
        <div class="hud-left">
          <button class="btn-icon-round ui-interactive" id="btn-hud-settings" aria-label="Configuración">⚙️</button>
          <div class="hearts-row" id="hud-hearts"></div>
        </div>
        <div class="hud-right">
          <div class="stat-pill coins">🪙 <span id="hud-coins">0</span></div>
          <div class="stat-pill prisms">💎 <span id="hud-gems">0</span></div>
          <div class="stat-pill medals">🏅 <span id="hud-medals">0/162</span></div>
        </div>
      </div>
      <div class="boss-bar-wrap" id="hud-boss-wrap" style="display:none">
        <div class="boss-name" id="hud-boss-name"></div>
        <div class="boss-hp-track"><div class="boss-hp-fill" id="hud-boss-fill"></div></div>
      </div>
      <div class="boss-bar-wrap" id="hud-top-pill" style="display:none">
        <div class="stat-pill prisms" style="display:inline-flex" id="hud-top-pill-text"></div>
      </div>
      <div class="combo-badge tier1" id="hud-combo" style="display:none">x2</div>
      <div class="interact-pill ui-interactive" id="hud-interact" style="display:none"></div>
      <div class="fever-bar-wrap">
        <div class="fever-label" id="hud-fever-label">FEVER</div>
        <div class="fever-track"><div class="fever-fill" id="hud-fever-fill" style="width:0%"></div></div>
      </div>
    `,this.root.appendChild(this.hudWrap),this.hudWrap.querySelector("#btn-hud-settings").addEventListener("click",()=>{this.sound.playUIPop(),this.cb.onTogglePause()}),this.heartsRow=this.hudWrap.querySelector("#hud-hearts"),this.coinsVal=this.hudWrap.querySelector("#hud-coins"),this.gemsVal=this.hudWrap.querySelector("#hud-gems"),this.medalsVal=this.hudWrap.querySelector("#hud-medals"),this.comboEl=this.hudWrap.querySelector("#hud-combo"),this.feverFill=this.hudWrap.querySelector("#hud-fever-fill"),this.feverLabel=this.hudWrap.querySelector("#hud-fever-label"),this.bossBarWrap=this.hudWrap.querySelector("#hud-boss-wrap"),this.bossNameEl=this.hudWrap.querySelector("#hud-boss-name"),this.bossFillEl=this.hudWrap.querySelector("#hud-boss-fill"),this.topPillWrap=this.hudWrap.querySelector("#hud-top-pill"),this.interactPill=this.hudWrap.querySelector("#hud-interact"),this.interactPill.addEventListener("click",()=>{this.sound.playUIPop(!0),this.activeInteract?.action()}),this.touchOverlay=document.createElement("div"),this.touchOverlay.className="touch-controls",this.touchOverlay.style.display="none",this.touchOverlay.innerHTML=`
      <div class="touch-joystick-zone" id="touch-joy">
        <div class="touch-joystick-knob" id="touch-joy-knob"></div>
      </div>
      <div class="touch-action-pad">
        <button class="touch-btn special" id="touch-special">★</button>
        <button class="touch-btn attack" id="touch-attack">⚔️</button>
        <button class="touch-btn jump" id="touch-jump">⬆</button>
      </div>
    `,this.root.appendChild(this.touchOverlay),this.bindTouchControls(),this.toastLayer=document.createElement("div"),this.gachaLayer=document.createElement("div"),this.modalLayer=document.createElement("div"),this.dialogueLayer=document.createElement("div"),this.root.append(this.toastLayer,this.gachaLayer,this.modalLayer,this.dialogueLayer)}bindTouchControls(){this.joyBase=this.touchOverlay.querySelector("#touch-joy"),this.joyKnob=this.touchOverlay.querySelector("#touch-joy-knob");const e=(n,s)=>{const o=this.joyBase.getBoundingClientRect(),r=o.left+o.width/2,l=o.top+o.height/2,c=o.width*.42;let h=n-r,d=s-l;const u=Math.hypot(h,d);u>c&&(h=h/u*c,d=d/u*c),this.joyKnob.style.transform=`translate(${h}px, ${d}px)`,this.input.touchMoveX=h/c,this.input.touchMoveZ=d/c};this.joyBase.addEventListener("pointerdown",n=>{n.preventDefault(),this.joyPointerId=n.pointerId,this.joyBase.setPointerCapture(n.pointerId),e(n.clientX,n.clientY)}),this.joyBase.addEventListener("pointermove",n=>{n.pointerId===this.joyPointerId&&e(n.clientX,n.clientY)});const t=n=>{n.pointerId===this.joyPointerId&&(this.joyPointerId=null,this.joyKnob.style.transform="translate(0,0)",this.input.touchMoveX=0,this.input.touchMoveZ=0)};this.joyBase.addEventListener("pointerup",t),this.joyBase.addEventListener("pointercancel",t);const i=(n,s,o)=>{const r=this.touchOverlay.querySelector(n);r.addEventListener("pointerdown",l=>{l.preventDefault(),s()}),r.addEventListener("pointerup",o),r.addEventListener("pointercancel",o)};i("#touch-jump",()=>{this.input.touchJumpHeld=!0,this.input.touchJumpPressed=!0},()=>{this.input.touchJumpHeld=!1}),i("#touch-attack",()=>{this.input.touchAttackHeld=!0,this.input.touchAttackPressed=!0},()=>{this.input.touchAttackHeld=!1}),i("#touch-special",()=>{this.input.touchSpecialHeld=!0,this.input.touchSpecialPressed=!0},()=>{this.input.touchSpecialHeld=!1})}setMode(e){this.titleOverlay.style.display=e==="TITLE"?"flex":"none";const t=e!=="TITLE"&&e!=="GACHA"&&e!=="VICTORY"&&e!=="CREDITS";this.hudWrap.style.display=t?"block":"none",this.updateTouchVisibility(this.input.isTouchActive&&t&&this.modal==="none"&&!this.isDialogueOpen()),e==="GACHA"?(this.toastLayer.innerHTML="",this.toastTimer=0):this.gachaLayer.innerHTML=""}updateTouchVisibility(e){this.touchOverlay.style.display=e?"block":"none"}showToast(e,t,i=2.4){this.toastLayer.innerHTML=`<div class="zone-toast"><h2>${e}</h2><p>${t}</p></div>`,this.toastTimer=i}isDialogueOpen(){return this.currentLine!==null}startDialogue(e,t){this.dialogueQueue=[...e],this.dialogueDoneCb=t??null,this.advanceDialogue()}advanceDialogue(){if(this.currentLine&&this.typedChars<this.currentLine.text.length){this.typedChars=this.currentLine.text.length,this.dialogueTextEl&&(this.dialogueTextEl.textContent=this.currentLine.text);return}const e=this.dialogueQueue.shift()??null;if(this.currentLine=e,!e){this.dialogueLayer.innerHTML="",this.dialogueTextEl=null;const t=this.dialogueDoneCb;this.dialogueDoneCb=null,this.updateTouchVisibility(this.input.isTouchActive&&this.modal==="none"),t?.();return}this.updateTouchVisibility(!1),this.typedChars=0,this.typeTimer=0,this.dialogueLayer.innerHTML=`
      <div class="dialogue-box ui-interactive" id="ac-dialogue-box">
        <canvas class="dialogue-portrait" id="ac-portrait" width="96" height="96"></canvas>
        <div class="dialogue-body">
          <div class="dialogue-name">${e.speaker}</div>
          <div class="dialogue-text" id="ac-text"></div>
        </div>
        <div class="dialogue-next-arrow">▼</div>
      </div>
    `,c0(this.dialogueLayer.querySelector("#ac-portrait"),e.portraitKind,e.portraitColor),this.dialogueTextEl=this.dialogueLayer.querySelector("#ac-text"),this.dialogueLayer.querySelector("#ac-dialogue-box").addEventListener("click",()=>{this.sound.playUIPop(),this.advanceDialogue()})}updateDialogue(e){if(!(!this.currentLine||!this.dialogueTextEl)&&this.typedChars<this.currentLine.text.length){for(this.typeTimer+=e*this.currentLine.voiceSpeed;this.typeTimer>=1&&this.typedChars<this.currentLine.text.length;){this.typeTimer-=1,this.typedChars++;const t=this.currentLine.text[this.typedChars-1];this.typedChars%2===1&&t!==" "&&t!=="."&&t!=="!"&&this.sound.playVoiceBlip(this.currentLine.voicePitch)}this.dialogueTextEl.textContent=this.currentLine.text.slice(0,this.typedChars)}}updateHUD(e){this.updateDialogue(e.dt),this.toastTimer>0&&(this.toastTimer-=e.dt,this.toastTimer<=0&&(this.toastLayer.innerHTML=""));let t="";for(let i=0;i<e.maxHp;i++)t+=`<span class="heart ${i>=e.hp?"empty":""}">❤️</span>`;if(this.heartsRow.innerHTML=t,this.heartsRow.classList.toggle("danger",e.hp===1),this.coinsVal.textContent=String(this.save.data.coins),this.gemsVal.textContent=String(this.save.data.gems),e.mode==="LEVEL"&&e.worldId&&e.levelIdx<9){const i=this.save.data.worldProgress[e.worldId].medals[e.levelIdx];this.medalsVal.textContent=`${i.filter(Boolean).length}/3`}else this.medalsVal.textContent=`${this.save.getTotalMedals()}/162`;if(e.feverActive)this.comboEl.style.display="block",this.comboEl.className="combo-badge fever",this.comboEl.textContent="✨ FEVER ✨";else if(e.combo>=2){this.comboEl.style.display="block";const i=e.combo>=10?"tier3":e.combo>=5?"tier2":"tier1";this.comboEl.className=`combo-badge ${i}`,this.comboEl.textContent=`x${e.combo}`}else this.comboEl.style.display="none";this.feverFill.style.width=`${Math.round(e.feverCharge)}%`,this.feverFill.classList.toggle("rainbow",e.feverActive||e.feverCharge>=100),this.feverLabel.textContent=e.feverActive?"🌈 FEVER x2 🌈":"FEVER",e.bossActive&&e.bossHp>0?(this.bossBarWrap.style.display="block",this.bossNameEl.textContent=e.bossName,this.bossFillEl.style.width=`${e.bossHp/Math.max(1,e.bossMaxHp)*100}%`):this.bossBarWrap.style.display="none",e.topPillText?(this.topPillWrap.style.display="block",this.topPillWrap.querySelector("#hud-top-pill-text").textContent=e.topPillText):this.topPillWrap.style.display="none",this.activeInteract=e.interactable,e.interactable&&this.modal==="none"&&!this.isDialogueOpen()?(this.interactPill.style.display="block",this.interactPill.style.borderColor=e.interactable.color,e.interactable.zeroText?(this.interactPill.className="interact-pill zero-text ui-interactive",this.interactPill.innerHTML=`${e.interactable.icon}`):(this.interactPill.className="interact-pill ui-interactive",this.interactPill.innerHTML=`
          <div class="interact-pill-title">${e.interactable.label}</div>
          ${e.interactable.sublabel?`<div class="interact-pill-sub">${e.interactable.sublabel}</div>`:""}
        `)):this.interactPill.style.display="none"}openZeroTextGachaDock(e){this.modal="gacha_dock",this.updateTouchVisibility(!1);const t=wo(e,1),i=wo(e,5),n=t.currency==="gems"?this.save.data.gems:this.save.data.coins,s=e==="skins"?"🎭":e==="swords"?"⚔️":"👣",o=this.save.data.mythicPity,r=Math.min(100,Math.round(o/Mo*100)),l=this.save.data.supremePity;this.modalLayer.innerHTML=`
      <div class="gacha-dock ui-interactive" id="zero-text-gacha-dock">
        <div class="gacha-dock-row">
          <div style="font-size:2.1rem">${s}</div>
          <button class="gacha-icon-btn gold" id="gd-x1" ${n<t.amount?"disabled":""}>
            <span>${t.icon} ${t.amount}</span><span>x1</span>
          </button>
          <button class="gacha-icon-btn pink" id="gd-x5" ${n<i.amount?"disabled":""}>
            <span>${i.icon} ${i.amount}</span><span>x5</span>
          </button>
          <button class="gacha-icon-btn" id="gd-grid">🔎</button>
          <button class="gacha-icon-btn close" id="gd-close">✕</button>
        </div>
        <div class="pity-visual-wrap">
          <span style="font-size:1.25rem">🌈</span>
          <div class="pity-visual-track"><div class="pity-visual-fill" style="width:${r}%"></div></div>
          <span class="pity-num">${o}/${Mo}</span>
          <span class="pity-num" style="color:#ff70eb">👑 ${l}/${Yl}</span>
        </div>
      </div>
    `,this.modalLayer.querySelector("#gd-x1").addEventListener("click",()=>{this.sound.playUIPop(!0),this.closeModal(),this.cb.onRequestPull(e,1)}),this.modalLayer.querySelector("#gd-x5").addEventListener("click",()=>{this.sound.playUIPop(!0),this.closeModal(),this.cb.onRequestPull(e,5)}),this.modalLayer.querySelector("#gd-grid").addEventListener("click",()=>{this.sound.playUIPop(),this.showroomTab=e,this.openShowroom()}),this.modalLayer.querySelector("#gd-close").addEventListener("click",()=>{this.sound.playUIPop(),this.closeModal(),this.cb.onCloseGachaDock()})}renderGachaCinematicUI(e){const{phase:t,charge:i,currentResult:n,allResults:s,rapidRevealed:o,bannerIcon:r,bannerTitle:l,bannerRarity:c}=e,h='<button class="gacha-skip-btn ui-interactive" id="gacha-skip">⏭</button>';if(t==="CHARGE"){this.gachaLayer.innerHTML=`
        <div class="gacha-cinematic-hud">
          <div></div>
          <div style="text-align:center">
            <button class="gacha-charge-btn ui-interactive" id="gacha-charge-hold">🚀</button>
            <div class="gacha-charge-track"><div class="gacha-charge-fill" style="width:${Math.round(i*100)}%"></div></div>
          </div>
        </div>
        ${h}
      `;const d=this.gachaLayer.querySelector("#gacha-charge-hold");d.addEventListener("pointerdown",u=>{u.preventDefault(),this.cb.onGachaChargeInput(!0)}),d.addEventListener("pointerup",()=>this.cb.onGachaChargeInput(!1)),d.addEventListener("click",()=>this.cb.onGachaTapLaunch())}else if(t==="RAPID_X5"){const d=o.map(u=>`<span class="rarity-tag" style="background:${Xt[u.rarity].css};font-size:1rem;padding:6px 14px">${Xt[u.rarity].badgeIcon} ${u.name}</span>`).join("");this.gachaLayer.innerHTML=`<div class="gacha-cinematic-hud"><div class="gacha-banner" style="color:#7df9ff">🚀 x5</div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${d}</div></div>${h}`}else if(t==="REVEAL"&&n){const d=Xt[n.rarity],u=n.isNew?"✨":`★${n.newStars}`;this.gachaLayer.innerHTML=`
        <div class="gacha-cinematic-hud">
          <div class="gacha-banner" style="color:${d.css}">${r??d.badgeIcon} ${l??n.name}</div>
          <div class="gacha-reveal-card ui-interactive" style="border-color:${d.css}">
            <div style="font-size:1.45rem;font-family:var(--font-display);margin-bottom:10px;color:${d.glow}">${u} ${n.name}</div>
            <div style="display:flex;gap:12px;justify-content:center">
              <button class="gacha-icon-btn gold" id="gacha-equip-now">⭐</button>
              <button class="gacha-icon-btn" id="gacha-continue">▶</button>
            </div>
          </div>
        </div>
        ${h}
      `,this.gachaLayer.querySelector("#gacha-equip-now").addEventListener("click",()=>{this.sound.playUIPop(!0),n.machine==="skins"?this.cb.onEquipSkin(n.id):n.machine==="swords"?this.cb.onEquipSword(n.id):this.cb.onEquipFootstep(n.id),this.cb.onGachaFinish()}),this.gachaLayer.querySelector("#gacha-continue").addEventListener("click",()=>{this.sound.playUIPop(),s.length>1?this.cb.onGachaTapLaunch():this.cb.onGachaFinish()})}else if(t==="SUMMARY"){const d=s.map(u=>{const p=Xt[u.rarity];return`<div class="gacha-mini-card" style="border-color:${p.css}"><div style="font-size:1.4rem">${p.badgeIcon}</div><div style="font-family:var(--font-display);font-size:1rem;margin-top:4px">${u.name}</div><div style="color:#ffe875;font-weight:900">${u.isNew?"✨":`★${u.newStars}`}</div></div>`}).join("");this.gachaLayer.innerHTML=`<div class="modal-backdrop ui-interactive"><div class="modal-card" style="text-align:center"><div class="modal-title">🎉 x${s.length} 🎉</div><div class="gacha-summary-grid">${d}</div><button class="gacha-icon-btn gold" style="margin:0 auto" id="gacha-done-btn">✔</button></div></div>`,this.gachaLayer.querySelector("#gacha-done-btn").addEventListener("click",()=>{this.sound.playUIPop(!0),this.cb.onGachaFinish()});return}else{const d=c?Xt[c].css:"#fff";this.gachaLayer.innerHTML=`<div class="gacha-cinematic-hud">${l||r?`<div class="gacha-banner" style="color:${d}">${r??""} ${l??""}</div>`:"<div></div>"}<div></div></div>${h}`}this.gachaLayer.querySelector("#gacha-skip")?.addEventListener("click",()=>{this.sound.playUIPop(),this.cb.onGachaSkip()})}openWorldMap(e,t=!1){this.modal="world_map",this.updateTouchVisibility(!1);const i=ns(e),n=this.save.data.worldProgress[e],s=Array.from({length:10},(o,r)=>{const l=n.levelsCleared[r],c=r===9,h=c?n.bossDefeated?"✨":"☣️":n.medals[r].map(d=>d?"★":"☆").join("");return`
        <button class="level-node ${l?"cleared":""} ${c?"boss":""}" style="width:76px;height:76px;font-size:1.45rem" data-lvl="${r}">
          <span>${c?"👑10":r+1}</span>
          <span class="level-node-stars">${h}</span>
        </button>
      `}).join("");this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact" style="width:min(680px,95vw)">
          <div class="modal-header">
            <div class="modal-title" style="color:${i.cssColor}">${i.icon} ${i.name} ${n.bossDefeated?"✨":"☣️"} ${t?"· 🌐 CO-OP":""}</div>
            <button class="btn-pill pink" id="wm-close">✕</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:14px;justify-items:center;padding:12px 4px">${s}</div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#wm-close").addEventListener("click",()=>{this.sound.playUIPop(),this.closeModal()}),this.modalLayer.querySelectorAll(".level-node").forEach(o=>{o.addEventListener("click",()=>{this.sound.playUIPop(!0);const r=Number(o.getAttribute("data-lvl"));this.closeModal(),this.cb.onEnterLevel(e,r,t)})})}openShowroom(){this.modal="showroom",this.updateTouchVisibility(!1);const e=Object.keys(this.save.data.skins).length,t=Object.keys(this.save.data.swords).length,i=Object.keys(this.save.data.footsteps).length;let n="";this.showroomTab==="skins"?n=xi.map(s=>{const o=this.save.data.skins[s.id]??0,r=o>0,l=this.save.data.equippedSkin===s.id,c=Xt[s.rarity],h=`linear-gradient(135deg, #${s.primaryColor.toString(16).padStart(6,"0")}, #${s.accentColor.toString(16).padStart(6,"0")})`;return`
          <div class="item-card ${r?"":"locked"} ${l?"equipped":""}" data-kind="skin" data-id="${s.id}" style="border-color:${r?c.css:"rgba(255,255,255,0.16)"}">
            <div class="swatch-dot" style="background:${r?h:"#141024"}"></div>
            <span class="rarity-tag" style="background:${c.css}">${c.badgeIcon} ${r?`★${o}`:"🔒"}</span>
            <div class="item-name">${r?s.name:`#${s.index} ???`}</div>
          </div>
        `}).join(""):this.showroomTab==="swords"?n=Yt.map(s=>{const r=(this.save.data.swords[s.id]??0)>0,l=this.save.data.equippedSword===s.id,c=Xt[s.rarity],h=s.signatureSkinId?Ni(s.signatureSkinId):null,d=h&&h.id===this.save.data.equippedSkin,u=`linear-gradient(135deg, #${s.bladeColor.toString(16).padStart(6,"0")}, #${s.trailColor.toString(16).padStart(6,"0")})`;return`
          <div class="item-card ${r?"":"locked"} ${l?"equipped":""}" data-kind="sword" data-id="${s.id}" style="border-color:${r?c.css:"rgba(255,255,255,0.16)"}">
            <div class="swatch-dot" style="background:${r?u:"#141024"}"></div>
            <span class="rarity-tag" style="background:${c.css}">${c.badgeIcon} ${h?"👑":""} ${r?`⚔️+${s.powerBonus}`:"🔒"}</span>
            <div class="item-name">${r?s.name:`#${s.index} ???`}</div>
            ${h&&r?`<div style="font-size:.72rem;color:${d?"#52ff7f":"#ffe875"}">🔗 ${h.name}</div>`:""}
          </div>
        `}).join(""):n=Li.map(s=>{const o=this.save.data.footsteps[s.id]??0,r=o>0,l=this.save.data.equippedFootstep===s.id,c=Xt[s.rarity],h=s.signatureSkinId?Ni(s.signatureSkinId):null,d=h&&h.id===this.save.data.equippedSkin,u=`linear-gradient(135deg, #${s.colorA.toString(16).padStart(6,"0")}, #${s.colorB.toString(16).padStart(6,"0")})`;return`
          <div class="item-card ${r?"":"locked"} ${l?"equipped":""}" data-kind="footstep" data-id="${s.id}" style="border-color:${r?c.css:"rgba(255,255,255,0.16)"}">
            <div class="swatch-dot" style="background:${r?u:"#141024"}"></div>
            <span class="rarity-tag" style="background:${c.css}">${c.badgeIcon} ${h?"👑":""} ${r?`★${o}`:"🔒"}</span>
            <div class="item-name">${r?s.name:`#${s.index} ???`}</div>
            ${h&&r?`<div style="font-size:.72rem;color:${d?"#52ff7f":"#ffe875"}">🔗 ${h.name}</div>`:""}
          </div>
        `}).join(""),this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card">
          <div class="modal-header">
            <div class="modal-title">🎩 VESTIDOR 3D</div>
            <div style="display:flex;gap:8px">
              <button class="btn-pill gold" id="sr-demo">⚔️ Probar</button>
              <button class="btn-pill pink" id="sr-close">✕</button>
            </div>
          </div>
          <div class="tabs-row">
            <button class="tab-btn ${this.showroomTab==="skins"?"active":""}" data-tab="skins">🎭 ${e}/150</button>
            <button class="tab-btn ${this.showroomTab==="swords"?"active":""}" data-tab="swords">⚔️ ${t}/100</button>
            <button class="tab-btn ${this.showroomTab==="footsteps"?"active":""}" data-tab="footsteps">👣 ${i}/50</button>
          </div>
          <div class="collection-grid">${n}</div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#sr-close").addEventListener("click",()=>{this.sound.playUIPop(),this.closeModal()}),this.modalLayer.querySelector("#sr-demo").addEventListener("click",()=>this.cb.onDemoSwing()),this.modalLayer.querySelectorAll(".tab-btn").forEach(s=>s.addEventListener("click",()=>{this.sound.playUIPop(),this.showroomTab=s.getAttribute("data-tab"),this.openShowroom()})),this.modalLayer.querySelectorAll(".item-card").forEach(s=>s.addEventListener("click",()=>{if(s.classList.contains("locked"))return;this.sound.playUIPop(!0);const o=s.getAttribute("data-kind"),r=s.getAttribute("data-id");o==="skin"?this.cb.onEquipSkin(r):o==="sword"?this.cb.onEquipSword(r):this.cb.onEquipFootstep(r),this.openShowroom()}))}openOnlineEntryModal(){this.modal="online",this.updateTouchVisibility(!1);const e=this.save.data.onlineProfile;if(!e.created){const t=["⭐","👑","⚡","🔥","🕹️","🌌"],i=["#3ba4ff","#ff4f9a","#2de370","#ffd43b","#b94bff","#00f0ff"];this.modalLayer.innerHTML=`
        <div class="modal-backdrop ui-interactive">
          <div class="modal-card compact">
            <div class="modal-title">🌐 CREAR PERFIL ONLINE</div>
            <div style="margin:14px 0"><input class="profile-input" id="on-nick" maxlength="16" value="${e.nickname}" placeholder="Tu apodo..." /></div>
            <div style="display:flex;gap:8px;justify-content:center;margin:10px 0">
              ${t.map(n=>`<button class="btn-icon-round on-emb" data-emb="${n}" style="border-color:${e.emblem===n?"#ffd43b":"#fff"}">${n}</button>`).join("")}
            </div>
            <div style="display:flex;gap:8px;justify-content:center;margin:12px 0">
              ${i.map(n=>`<button class="btn-icon-round on-col" data-col="${n}" style="background:${n};width:36px;height:36px"></button>`).join("")}
            </div>
            <div class="btn-stack">
              <button class="btn-pill cyan" id="on-save-prof">🚀 Guardar Perfil</button>
              <button class="btn-pill ghost" id="on-cancel">Cancelar</button>
            </div>
          </div>
        </div>
      `,this.modalLayer.querySelectorAll(".on-emb").forEach(n=>n.addEventListener("click",()=>{e.emblem=n.getAttribute("data-emb"),this.sound.playUIPop(),this.openOnlineEntryModal()})),this.modalLayer.querySelectorAll(".on-col").forEach(n=>n.addEventListener("click",()=>{e.bannerColor=n.getAttribute("data-col"),this.sound.playUIPop()})),this.modalLayer.querySelector("#on-save-prof").addEventListener("click",()=>{e.nickname=this.modalLayer.querySelector("#on-nick").value.trim()||"OrbHero",e.avatarSkinId=this.save.data.equippedSkin,e.created=!0,this.save.save(),this.sound.playUIPop(!0),this.openOnlineEntryModal()}),this.modalLayer.querySelector("#on-cancel").addEventListener("click",()=>this.closeModal());return}this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact">
          <div class="modal-title" style="color:${e.bannerColor}">🌐 ${e.emblem} ${e.nickname}</div>
          <p style="margin:8px 0;font-weight:800;opacity:.88">Elige cómo entrar a la Plaza Online</p>
          <div class="btn-stack">
            <button class="btn-pill cyan" id="on-create">✨ Crear Sala (Código Privado)</button>
            <button class="btn-pill green" id="on-random">🎲 Unirse a Sala Aleatoria</button>
            <button class="btn-pill ghost" id="on-close">Volver</button>
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#on-create").addEventListener("click",()=>{const t=`ORB-${Math.floor(1e3+Math.random()*8999)}`;this.sound.playUIPop(!0),this.closeModal(),this.cb.onEnterOnlinePlaza(t)}),this.modalLayer.querySelector("#on-random").addEventListener("click",()=>{const t=`PUB-${Math.floor(100+Math.random()*899)}`;this.sound.playUIPop(!0),this.closeModal(),this.cb.onEnterOnlinePlaza(t)}),this.modalLayer.querySelector("#on-close").addEventListener("click",()=>this.closeModal())}openOnlineActivitiesModal(e){this.modal="online",this.updateTouchVisibility(!1),e==="minigames"?(this.modalLayer.innerHTML=`
        <div class="modal-backdrop ui-interactive">
          <div class="modal-card compact">
            <div class="modal-title">🎮 4 MINIJUEGOS ARCADE</div>
            <div class="btn-stack">
              <button class="btn-pill pink" data-mg="hex_fall">⬡ Hexágonos que Caen</button>
              <button class="btn-pill gold" data-mg="coin_rain">🪙 Lluvia de Monedas</button>
              <button class="btn-pill cyan" data-mg="crown_tag">👑 Pilla la Corona</button>
              <button class="btn-pill green" data-mg="crystal_race">🏁 Carrera al Cristal</button>
              <button class="btn-pill ghost" id="om-close">✕</button>
            </div>
          </div>
        </div>
      `,this.modalLayer.querySelectorAll("[data-mg]").forEach(t=>t.addEventListener("click",()=>{this.sound.playUIPop(!0);const i=t.getAttribute("data-mg");this.closeModal(),this.cb.onStartMinigame(i)})),this.modalLayer.querySelector("#om-close").addEventListener("click",()=>this.closeModal())):(this.modalLayer.innerHTML=`
        <div class="modal-backdrop ui-interactive">
          <div class="modal-card compact">
            <div class="modal-title">🤝 NIVELES CO-OP (4 JUGADORES)</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0">
              ${kn.map(t=>`<button class="btn-pill ghost" data-coop="${t.id}" style="border-color:${t.cssColor}">${t.icon} ${t.name}</button>`).join("")}
            </div>
            <button class="btn-pill pink" id="oc-close">✕</button>
          </div>
        </div>
      `,this.modalLayer.querySelectorAll("[data-coop]").forEach(t=>t.addEventListener("click",()=>{this.sound.playUIPop(!0),this.openWorldMap(t.getAttribute("data-coop"),!0)})),this.modalLayer.querySelector("#oc-close").addEventListener("click",()=>this.closeModal()))}openBugArenaUpgradePicker(){this.modal="upgrade",this.updateTouchVisibility(!1);const e=[...y0].sort(()=>Math.random()-.5).slice(0,3);this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact" style="width:min(640px,95vw)">
          <div class="modal-title">⬆️ ¡SUBISTE A NIVEL ${this.save.data.pvpLevel}!</div>
          <p style="margin:6px 0 14px;font-weight:800;color:#9bf6ff">Elige 1 Mejora permanente para tus combates PvP con Habilidades</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
            ${e.map(t=>{const i=this.save.data.pvpUpgrades[t.id]??0;return`
                  <button class="item-card" data-upg="${t.id}" style="border-color:${t.color};align-items:center;text-align:center;padding:18px 10px">
                    <div style="font-size:2.4rem">${t.icon}</div>
                    <div class="item-name" style="color:${t.color}">${t.name}</div>
                    <div style="font-size:.82rem;color:#ffe875;font-weight:900">Nv.${i} → Nv.${i+1}</div>
                  </button>
                `}).join("")}
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelectorAll("[data-upg]").forEach(t=>t.addEventListener("click",()=>{this.sound.playMedal();const i=t.getAttribute("data-upg");this.closeModal(),this.cb.onPickUpgrade(i)}))}openSettings(e){this.modal="settings",this.updateTouchVisibility(!1);const t=this.save.data.audio,i=this.save.data.graphics;let n="";this.settingsTab==="volume"?n=`
        <div class="slider-row"><span>🔊 General</span><input type="range" id="vol-master" min="0" max="100" value="${Math.round(t.master*100)}" /></div>
        <div class="slider-row"><span>🎵 Música</span><input type="range" id="vol-music" min="0" max="100" value="${Math.round(t.music*100)}" /></div>
        <div class="slider-row"><span>💥 Efectos</span><input type="range" id="vol-sfx" min="0" max="100" value="${Math.round(t.sfx*100)}" /></div>
        <div class="slider-row"><span>💬 Voces Animal Crossing</span><input type="range" id="vol-voices" min="0" max="100" value="${Math.round(t.voices*100)}" /></div>
        <button class="btn-pill ghost" id="set-mute">${this.save.data.muted?"🔇 Activar Sonido":"🔊 Silenciar"}</button>
      `:this.settingsTab==="controls"?n=`
        <div class="controls-list">
          <div class="controls-row"><span>Mover</span><strong>WASD / Flechas / Stick Izq</strong></div>
          <div class="controls-row"><span>Saltar / Doble Salto / Saltar Vallas</span><strong>Espacio / A</strong></div>
          <div class="controls-row"><span>Pisotón (En el aire)</span><strong>Ctrl / C / LT</strong></div>
          <div class="controls-row"><span>Espadazo Combo x3</span><strong>Click Izq / J / X</strong></div>
          <div class="controls-row"><span>Giro Imán 360°</span><strong>Mantener Golpe</strong></div>
          <div class="controls-row"><span>Dash Especial</span><strong>Click Der / Shift / B</strong></div>
          <div class="controls-row"><span>Interactuar</span><strong>E / Enter / Click</strong></div>
          <div class="controls-row"><span>Configuración / Pausa</span><strong>Esc / P / Start</strong></div>
        </div>
      `:this.settingsTab==="graphics"?n=`
        <div style="display:flex;gap:10px;justify-content:center;margin:18px 0">
          <button class="btn-pill ${i==="low"?"gold":"ghost"}" data-gfx="low">Bajo</button>
          <button class="btn-pill ${i==="medium"?"gold":"ghost"}" data-gfx="medium">Medio</button>
          <button class="btn-pill ${i==="high"?"gold":"ghost"}" data-gfx="high">Alto ✨</button>
        </div>
      `:this.settingsTab==="account"?n=this.buildGoogleAccountPanelHtml():this.settingsTab==="credits"?n=`
        <div style="text-align:center;padding:12px 0">
          <h3 style="font-family:var(--font-display);font-size:1.8rem;color:#7df9ff">ORBVERSE!</h3>
          <p style="margin:8px 0;font-weight:800">150 Skins · 100 Espadas · 50 Pisadas · 60 Niveles · Jefe Final 3 Fases · Plaza Online + Arena de Bichos</p>
        </div>
      `:n=`
        <div class="btn-stack">
          <button class="btn-pill pink" id="set-reset">${this.resetConfirm?"⚠️ PULSA OTRA VEZ PARA BORRAR DATOS":"🗑️ Borrar Progreso"}</button>
          <div style="margin-top:8px;padding-top:10px;border-top:2px solid rgba(255,255,255,0.16);display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
            <button class="btn-pill ghost" data-dg="mythic">🌙 Gacha Mítico</button>
            <button class="btn-pill ghost" data-dg="videogame">🕹️ Gacha VG</button>
            <button class="btn-pill ghost" data-dg="supreme">👑 EÓN-X</button>
            <button class="btn-pill ghost" id="dbg-tut">🎓 Tutorial</button>
            <button class="btn-pill ghost" id="dbg-b1">⚔️ Jefe F1</button>
            <button class="btn-pill ghost" id="dbg-b2">☣️ Jefe F2</button>
            <button class="btn-pill ghost" id="dbg-b3">🌌 Jefe F3</button>
            <button class="btn-pill ghost" id="dbg-post">🐛 Desbl. Bichos</button>
            <button class="btn-pill ghost" id="dbg-cur">💎+500 🪙+5000</button>
          </div>
        </div>
      `,this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact" style="width:min(600px,95vw)">
          <div class="modal-header">
            <div class="modal-title">⚙️ CONFIGURACIÓN</div>
            <button class="btn-pill green" id="set-resume">▶</button>
          </div>
          <div class="tabs-row" style="justify-content:center">
            <button class="tab-btn ${this.settingsTab==="volume"?"active":""}" data-stab="volume">🔊</button>
            <button class="tab-btn ${this.settingsTab==="controls"?"active":""}" data-stab="controls">🎮</button>
            <button class="tab-btn ${this.settingsTab==="graphics"?"active":""}" data-stab="graphics">✨</button>
            <button class="tab-btn ${this.settingsTab==="account"?"active":""}" data-stab="account">👤</button>
            <button class="tab-btn ${this.settingsTab==="credits"?"active":""}" data-stab="credits">🏆</button>
            <button class="tab-btn ${this.settingsTab==="data"?"active":""}" data-stab="data">💾</button>
          </div>
          ${n}
          <div class="btn-stack" style="margin-top:14px">
            ${e?"":'<button class="btn-pill gold" id="set-hub">🏝 Volver a Plaza Principal</button>'}
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#set-resume").addEventListener("click",()=>{this.sound.playUIPop(),this.resetConfirm=!1,this.cb.onTogglePause()}),this.modalLayer.querySelector("#set-hub")?.addEventListener("click",()=>{this.sound.playUIPop(),this.closeModal(),this.cb.onReturnHub()}),this.modalLayer.querySelectorAll("[data-stab]").forEach(o=>o.addEventListener("click",()=>{this.sound.playUIPop(),this.resetConfirm=!1,this.settingsTab=o.getAttribute("data-stab"),this.openSettings(e)}));const s=(o,r)=>{this.modalLayer.querySelector(o)?.addEventListener("input",l=>{const c=Number(l.target.value)/100;this.cb.onUpdateAudio({...this.save.data.audio,[r]:c},this.save.data.muted)})};s("#vol-master","master"),s("#vol-music","music"),s("#vol-sfx","sfx"),s("#vol-voices","voices"),this.modalLayer.querySelector("#set-mute")?.addEventListener("click",()=>{this.cb.onUpdateAudio(this.save.data.audio,!this.save.data.muted),this.openSettings(e)}),this.modalLayer.querySelectorAll("[data-gfx]").forEach(o=>o.addEventListener("click",()=>{this.sound.playUIPop(),this.cb.onUpdateGraphics(o.getAttribute("data-gfx")),this.openSettings(e)})),this.modalLayer.querySelector("#set-reset")?.addEventListener("click",()=>{this.resetConfirm?(this.resetConfirm=!1,this.closeModal(),this.cb.onResetSave()):(this.resetConfirm=!0,this.openSettings(e))}),this.modalLayer.querySelectorAll("[data-dg]").forEach(o=>o.addEventListener("click",()=>{this.closeModal(),this.cb.onDebugGacha(o.getAttribute("data-dg"))})),this.modalLayer.querySelector("#dbg-tut")?.addEventListener("click",()=>{this.closeModal(),this.cb.onDebugTutorial()}),this.modalLayer.querySelector("#dbg-b1")?.addEventListener("click",()=>{this.closeModal(),this.cb.onStartFinalBoss(1)}),this.modalLayer.querySelector("#dbg-b2")?.addEventListener("click",()=>{this.closeModal(),this.cb.onStartFinalBoss(2)}),this.modalLayer.querySelector("#dbg-b3")?.addEventListener("click",()=>{this.closeModal(),this.cb.onStartFinalBoss(3)}),this.modalLayer.querySelector("#dbg-post")?.addEventListener("click",()=>{this.closeModal(),this.cb.onDebugUnlockPostStory()}),this.modalLayer.querySelector("#dbg-cur")?.addEventListener("click",()=>{this.sound.playPrism(),this.cb.onDebugGiveCurrency(),this.openSettings(e)}),this.settingsTab==="account"&&this.bindGoogleAccountPanel(()=>this.openSettings(e))}googleIconSvg='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';renderTitleGoogleSlot(){if(!this.titleGoogleSlot)return;const e=this.googleAuth.getUser();if(e){const t=e.picture?`<img class="google-avatar" src="${e.picture}" alt="${e.name}" referrerpolicy="no-referrer" />`:'<div class="google-avatar" style="display:flex;align-items:center;justify-content:center">👤</div>';this.titleGoogleSlot.innerHTML=`
        <button class="google-user-pill ui-interactive" id="btn-title-google">
          ${t}
          <span>${e.name}</span>
        </button>
      `}else this.titleGoogleSlot.innerHTML=`
        <button class="btn-google-signin ui-interactive" id="btn-title-google">
          ${this.googleIconSvg}
          <span>Iniciar sesión con Google</span>
        </button>
      `;this.titleGoogleSlot.querySelector("#btn-title-google").addEventListener("click",()=>{this.sound.playUIPop(),this.openGoogleAccountModal()})}buildGoogleAccountPanelHtml(){const e=this.googleAuth.getUser(),t=this.googleAuth.getClientId(),i=window.location.origin;return e?`
        <div style="text-align:center;padding:10px 0">
          <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:14px">
            ${e.picture?`<img class="google-avatar" style="width:56px;height:56px" src="${e.picture}" alt="${e.name}" referrerpolicy="no-referrer" />`:'<div class="google-avatar" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:1.6rem">👤</div>'}
            <div style="text-align:left">
              <div style="font-family:var(--font-display);font-size:1.25rem;color:#7df9ff">${e.name}</div>
              <div style="font-size:.88rem;opacity:.8">${e.email}</div>
            </div>
          </div>
          <p style="font-size:.85rem;opacity:.8;margin-bottom:14px">Tu progreso de ORBVERSE! está vinculado a esta cuenta de Google.</p>
          <button class="btn-pill pink" id="btn-google-signout">Cerrar sesión de Google</button>
        </div>
      `:`
      <div style="text-align:center;padding:6px 0">
        ${t?`<p style="font-weight:800;margin-bottom:8px">Pulsa para iniciar sesión con tu cuenta de Google:</p>
               <div class="google-gis-slot" id="google-gis-btn-slot">Cargando botón de Google...</div>`:`<p style="font-weight:800;margin-bottom:8px;color:#ffe875">Configura tu Google OAuth Client ID (1 vez)</p>
               <p style="font-size:.82rem;opacity:.85;margin-bottom:10px;line-height:1.4">
                 1. Crea un ID de cliente OAuth (Web) en <strong>Google Cloud Console</strong>.<br/>
                 2. Añade este origen autorizado: <code style="background:rgba(0,0,0,0.4);padding:2px 6px;border-radius:6px">${i}</code><br/>
                 3. Pégalo aquí abajo y guarda:
               </p>`}
        <div style="display:flex;gap:8px;justify-content:center;margin-top:10px">
          <input class="profile-input" id="google-cid-input" style="max-width:340px;font-size:.85rem;padding:10px 12px" value="${t}" placeholder="xxxxx.apps.googleusercontent.com" />
          <button class="btn-pill cyan" id="btn-google-save-cid" style="padding:10px 16px">💾</button>
        </div>
      </div>
    `}bindGoogleAccountPanel(e){this.modalLayer.querySelector("#btn-google-signout")?.addEventListener("click",()=>{this.sound.playUIPop(),this.googleAuth.signOut()}),this.modalLayer.querySelector("#btn-google-save-cid")?.addEventListener("click",()=>{const i=this.modalLayer.querySelector("#google-cid-input");i&&(this.googleAuth.setClientId(i.value),this.sound.playUIPop(!0),this.showToast("✅ Guardado","Google Client ID actualizado"),e())});const t=this.modalLayer.querySelector("#google-gis-btn-slot");if(t&&this.googleAuth.isConfigured()){const i=(n=0)=>{document.body.contains(t)&&(this.googleAuth.renderGoogleButton(t)||(n<15?setTimeout(()=>i(n+1),250):t.innerHTML='<span style="font-size:.85rem;color:#ff8fa3">No se pudo cargar Google Sign-In. Revisa tu conexión o el Client ID.</span>'))};i()}}openGoogleAccountModal(){this.modal="google",this.updateTouchVisibility(!1),this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact" style="width:min(520px,95vw)">
          <div class="modal-header">
            <div class="modal-title" style="display:flex;align-items:center;gap:10px">${this.googleIconSvg} CUENTA GOOGLE</div>
            <button class="btn-pill pink" id="g-modal-close">✕</button>
          </div>
          ${this.buildGoogleAccountPanelHtml()}
        </div>
      </div>
    `,this.modalLayer.querySelector("#g-modal-close").addEventListener("click",()=>{this.sound.playUIPop(),this.closeModal()}),this.bindGoogleAccountPanel(()=>this.openGoogleAccountModal())}showMinigamePodium(e,t,i,n,s){this.modal="result",this.updateTouchVisibility(!1);const o=["🥇","🥈","🥉","4️⃣"],r=e.map((l,c)=>`<div class="controls-row" style="${l.isPlayer?"border:2px solid #ffd43b":""}"><span>${o[c]??""} ${l.name}</span><strong>${l.score} pts</strong></div>`).join("");this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact">
          <div class="modal-title">🏆 PODIO MULTIVERSO</div>
          <div class="controls-list">${r}</div>
          <div style="display:flex;gap:10px;justify-content:center;margin:10px 0">
            <div class="stat-pill coins">🪙 +${t}</div>
            <div class="stat-pill prisms">💎 +${i}</div>
          </div>
          <div class="btn-stack">
            <button class="btn-pill pink" id="mg-again">↻ Otra Ronda</button>
            <button class="btn-pill cyan" id="mg-back">🌐 Volver a Plaza Online</button>
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#mg-again").addEventListener("click",()=>{this.closeModal(),n()}),this.modalLayer.querySelector("#mg-back").addEventListener("click",()=>{this.closeModal(),s()})}showLevelCompleteModal(e,t,i,n,s){this.modal="result",this.updateTouchVisibility(!1);const o=ns(e),r=t<9;this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact">
          <div class="modal-title">${t===9?`✨ ¡${o.name.toUpperCase()} DESINFECTADO!`:`🎉 ¡${o.icon} NIVEL ${t+1} SUPERADO!`}</div>
          <div style="display:flex;gap:10px;justify-content:center;margin:14px 0">
            <div class="stat-pill coins">🪙 +${i}</div>
            <div class="stat-pill prisms">💎 +${n}</div>
          </div>
          ${s?'<p style="color:#ff547a;font-weight:900;margin-bottom:12px">🔥 ¡LOS 6 MUNDOS ESTÁN DESINFECTADOS! ¡SE HA ABIERTO EL TRONO DEL NULIFICADOR!</p>':""}
          <div class="btn-stack">
            ${r?`<button class="btn-pill green" id="lc-next">▶ Siguiente Nivel (${t+2})</button>`:""}
            <button class="btn-pill gold" id="lc-hub">🏝 Volver a Plaza Principal</button>
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#lc-next")?.addEventListener("click",()=>{this.closeModal(),this.cb.onEnterLevel(e,t+1,!1)}),this.modalLayer.querySelector("#lc-hub").addEventListener("click",()=>{this.closeModal(),this.cb.onReturnHub()})}showFinalBossRetryModal(e){this.modal="result",this.updateTouchVisibility(!1),this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact">
          <div class="modal-title" style="color:#ff426b">💥 ¡DERROTADO EN FASE ${e}!</div>
          <div class="btn-stack">
            <button class="btn-pill pink" id="fb-retry">↻ Reintentar Fase ${e} al instante</button>
            <button class="btn-pill ghost" id="fb-hub">🏝 Volver a Plaza Principal</button>
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#fb-retry").addEventListener("click",()=>{this.closeModal(),this.cb.onStartFinalBoss(e)}),this.modalLayer.querySelector("#fb-hub").addEventListener("click",()=>{this.closeModal(),this.cb.onReturnHub()})}showGrandEndingCredits(){this.modal="result",this.updateTouchVisibility(!1),this.modalLayer.innerHTML=`
      <div class="modal-backdrop ui-interactive">
        <div class="modal-card compact">
          <div class="modal-title">🏆 ¡SALVASTE EL ORBVERSE! 🏆</div>
          <p style="margin:10px 0;font-weight:800;color:#9bf6ff">
            ¡Venciste las 3 Fases de El Nulificador! Plaza Orbverse brilla en Oro con tu estatua gigante y se ha desbloqueado la Arena de Bichos (Niveles y Mejoras PvP).
          </p>
          <div style="display:flex;gap:10px;justify-content:center;margin:10px 0">
            <div class="stat-pill coins">🪙 +1500</div>
            <div class="stat-pill prisms">💎 +100</div>
          </div>
          <div class="btn-stack">
            <button class="btn-pill gold" id="end-plaza">✨ Ir a la Plaza Dorada</button>
          </div>
        </div>
      </div>
    `,this.modalLayer.querySelector("#end-plaza").addEventListener("click",()=>{this.closeModal(),this.cb.onReturnHub()})}closeModal(){this.modal="none",this.modalLayer.innerHTML="",this.updateTouchVisibility(this.input.isTouchActive&&!this.isDialogueOpen())}}class F0{canvas;renderer;scene;cameraRig;sky;shadows;vfx;sound;save;input;player;hub;tutorial;zoneBuilder;enemyMgr;bossMgr;finalBoss;bugArena;gacha;net;onlinePlaza;minigames;ui;mode="TITLE";currentWorldId=null;currentLevelIdx=0;coopActive=!1;onlineRoomCode="ORB-7742";paused=!1;hitStopTimer=0;lastTime=0;elapsed=0;runCoins=0;runGems=0;constructor(e,t){this.canvas=e,this.renderer=new Om({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Ut,this.renderer.toneMapping=dl,this.renderer.toneMappingExposure=1.12,this.scene=new Rh,this.scene.fog=new Do(10281727,88,280);const i=new jh(14677759,16765606,1.16),n=new Cr(16775398,1.38);n.position.set(28,48,28);const s=new Cr(9230079,.45);s.position.set(-24,20,-20),this.scene.add(i,n,s),this.cameraRig=new Vm(window.innerWidth/Math.max(1,window.innerHeight)),this.sky=new Ym,this.sky.setPreset(_n,!0),this.scene.add(this.sky.mesh),this.shadows=new Wm(this.scene,340),this.vfx=new $m(this.scene),this.save=new Gm,this.sound=new jm(this.save.data.audio,this.save.data.muted),this.input=new Hm,this.applyGraphicsQuality(this.save.data.graphics);const o=Ni(this.save.data.equippedSkin),r=is(this.save.data.equippedSword),l=qs(this.save.data.equippedFootstep);this.player=new h0(this.scene,this.vfx,this.sound,o,this.save.data.skins[o.id]??1,r,this.save.data.swords[r.id]??1,l),this.player.onCameraShake=c=>this.cameraRig.addShake(c),this.player.onHitStop=c=>this.hitStopTimer=Math.max(this.hitStopTimer,c),this.enemyMgr=new f0(this.scene,this.vfx,this.sound),this.enemyMgr.onHitStop=c=>this.hitStopTimer=Math.max(this.hitStopTimer,c),this.enemyMgr.onCameraShake=c=>this.cameraRig.addShake(c),this.enemyMgr.onPlayerStompBounce=()=>{this.player.bounceFromStomp(),this.player.registerComboHit(12)},this.enemyMgr.onPlayerHit=c=>this.handlePlayerDamage(c),this.enemyMgr.onEnemyDefeated=(c,h,d)=>{this.player.registerComboHit(d?14:10),this.mode==="BUG_ARENA"?(this.bugArena.kills++,this.save.addCoins(12),this.save.addPvpXp(28)&&(this.paused=!0,this.ui.openBugArenaUpgradePicker())):this.mode==="LEVEL"?(this.zoneBuilder.spawnDynamicCoins(c,this.player.feverActive?8:5,!1),(h||Math.random()<.14)&&this.zoneBuilder.spawnDynamicCoins(c,1,!0)):this.mode==="TUTORIAL"&&this.save.addCoins(15)},this.bossMgr=new m0(this.scene,this.vfx,this.sound),this.bossMgr.onHitStop=c=>this.hitStopTimer=Math.max(this.hitStopTimer,c),this.bossMgr.onCameraShake=c=>this.cameraRig.addShake(c),this.bossMgr.onPlayerStompBounce=()=>{this.player.bounceFromStomp(),this.player.registerComboHit(15)},this.bossMgr.onPlayerHit=c=>this.handlePlayerDamage(c),this.bossMgr.onSpawnCoins=(c,h)=>this.zoneBuilder.spawnDynamicCoins(c,h,!1),this.bossMgr.onBossDefeated=()=>this.completeCurrentLevel(),this.finalBoss=new g0(this.scene,this.vfx,this.sound),this.finalBoss.onHitStop=c=>this.hitStopTimer=Math.max(this.hitStopTimer,c),this.finalBoss.onCameraShake=c=>this.cameraRig.addShake(c),this.finalBoss.onPlayerStompBounce=()=>{this.player.bounceFromStomp(),this.player.registerComboHit(16)},this.finalBoss.onPlayerHit=c=>this.handlePlayerDamage(c),this.finalBoss.onImpactFrame=c=>this.setImpactFrame(c),this.finalBoss.onPhaseTransition=c=>{this.player.pos.set(0,1.5,13),this.player.vel.set(0,0,0),this.player.hp=this.player.maxHp,c===2?(this.sky.setPreset(Ns,!0),this.ui.startDialogue([{speaker:"EL NULIFICADOR",portraitKind:"nulificador",portraitColor:16720983,voicePitch:155,voiceSpeed:22,text:"¡JAAAJAJA! ¡Mira tu preciosa Plaza Principal ahora! ¡Infectada y destrozada!"},{speaker:"PIP",portraitKind:"pip_worried",portraitColor:4125439,voicePitch:640,voiceSpeed:38,text:"¡Ánimo, héroe! ¡Esquiva su corrupción y demuéstrale de qué estás hecho!"}])):(this.sky.setPreset(La,!0),this.ui.showToast("🌌 FASE 3: FORMA DIOS (EL UNIVERSO)","¡Devuelve sus esferas con la espada!",2.8))},this.finalBoss.onFinalVictory=()=>{this.save.data.storyCompleted=!0,this.save.data.plazaState="golden",this.save.data.victorySkinId=this.save.data.equippedSkin,this.save.data.victorySwordId=this.save.data.equippedSword,this.save.addCoins(1500),this.save.addGems(100),this.save.save(),this.mode="CREDITS",this.ui.showGrandEndingCredits()},this.tutorial=new u0(this.scene),this.zoneBuilder=new p0(this.scene),this.bugArena=new v0(this.scene),this.net=new P0(this.scene,this.vfx),this.minigames=new I0(this.scene,this.vfx,this.sound),this.minigames.onFinished=(c,h)=>{const d=h*6,u=Math.max(4,Math.floor(h/4));this.save.addCoins(d),this.save.addGems(u),this.mode="VICTORY",this.ui.showMinigamePodium(c,d,u,()=>this.startMinigame(this.minigames.currentId),()=>this.enterOnlinePlaza(this.onlineRoomCode))},this.onlinePlaza=new L0(this.scene,{onOpenCoop:()=>this.ui.openOnlineActivitiesModal("coop"),onStartParkour:()=>this.startParkour(),onOpenMinigames:()=>this.ui.openOnlineActivitiesModal("minigames"),onStartPvp:c=>this.startPvpMatch(c),onReturnMainPlaza:()=>this.enterHub(!0)}),this.hub=new d0({onOpenGacha:c=>this.openGachaMachineDock(c),onOpenWorldMap:c=>this.ui.openWorldMap(c,!1),onOpenWardrobe:()=>this.ui.openShowroom(),onOpenOnline:()=>this.ui.openOnlineEntryModal(),onEnterBugArena:()=>this.enterBugArena(),onTalkPip:()=>this.talkToPip(),onStartFinalBoss:()=>this.startFinalBossFight(1),onSwapSkin:c=>this.equipSkin(c)}),this.scene.add(this.hub.group),this.gacha=new C0(this.scene,this.cameraRig,this.vfx,this.sound,this.sky,{onPhaseUI:c=>this.ui.renderGachaCinematicUI(c),onImpactFrame:c=>this.setImpactFrame(c),onCityLookUp:c=>{this.hub.lookUpAtSky=c,this.hub.group.visible=c||this.mode==="HUB"},onFinished:()=>this.returnToHubFromGacha()}),this.ui=new k0(t,this.save,this.input,this.sound,{onStartGame:()=>{this.save.data.tutorialCompleted?this.enterHub(!1):this.startTutorialLevel()},onTogglePause:()=>this.togglePause(),onReturnHub:()=>this.enterHub(!0),onEnterOnlinePlaza:c=>this.enterOnlinePlaza(c),onUpdateAudio:(c,h)=>{this.save.data.audio=c,this.save.data.muted=h,this.save.save(),this.sound.applySettings(c,h)},onUpdateGraphics:c=>{this.save.data.graphics=c,this.save.save(),this.applyGraphicsQuality(c)},onResetSave:()=>{this.save.reset(),this.refreshPlayerEquipment(),this.startTutorialLevel()},onEquipSkin:c=>this.equipSkin(c),onEquipSword:c=>this.equipSword(c),onEquipFootstep:c=>this.equipFootstep(c),onDemoSwing:()=>this.player.triggerDemoSwing(),onRequestPull:(c,h)=>this.startGachaPull(c,h),onCloseGachaDock:()=>{this.cameraRig.overrideActive=!1},onGachaChargeInput:c=>this.gacha.setCharging(c),onGachaTapLaunch:()=>this.gacha.tapLaunch(),onGachaSkip:()=>this.gacha.skip(),onGachaFinish:()=>this.gacha.finish(),onEnterLevel:(c,h,d)=>this.enterLevel(c,h,d),onStartMinigame:c=>this.startMinigame(c),onStartFinalBoss:c=>this.startFinalBossFight(c),onPickUpgrade:c=>{this.save.data.pvpUpgrades[c]=(this.save.data.pvpUpgrades[c]??0)+1,this.save.save(),this.paused=!1,this.applyPvpBonuses(!0)},onDebugGacha:c=>this.startGachaPull("skins",1,c,!0),onDebugTutorial:()=>this.startTutorialLevel(),onDebugUnlockPostStory:()=>{this.save.data.tutorialCompleted=!0,this.save.data.storyCompleted=!0,this.save.data.plazaState="golden",this.save.save(),this.enterBugArena()},onDebugGiveCurrency:()=>{this.save.addGems(500),this.save.addCoins(5e3)}}),window.addEventListener("resize",()=>{this.renderer.setSize(window.innerWidth,window.innerHeight),this.cameraRig.resize(window.innerWidth,window.innerHeight)}),this.hub.build(this.save),this.player.resetForStage(new x(0,0,12)),this.player.yaw=0,this.ui.setMode("TITLE"),this.installDebugHooks(),this.handleAuditParams(),this.lastTime=performance.now(),requestAnimationFrame(this.loop)}setImpactFrame(e){this.canvas.classList.toggle("impact-bw",e==="bw"),this.canvas.classList.toggle("impact-flash",e==="flash"),this.canvas.classList.toggle("impact-crimson",e==="crimson")}applyGraphicsQuality(e){const t=e==="low"?1:Math.min(e==="medium"?1.5:2,window.devicePixelRatio);this.renderer.setPixelRatio(t),this.vfx.setQuality(e)}applyPvpBonuses(e){if(!e){this.player.pvpSpeedBonus=1,this.player.pvpJumpBonus=1,this.player.pvpDamageBonus=1;return}const t=this.save.data.pvpUpgrades;this.player.pvpSpeedBonus=1+(t.speed??0)*.1,this.player.pvpJumpBonus=1+(t.high_jump??0)*.09,this.player.pvpDamageBonus=1+(t.damage??0)*.18}clearAllWorlds(){this.hub.group.visible=!1,this.tutorial.clear(),this.zoneBuilder.clear(),this.enemyMgr.clear(),this.bossMgr.clear(),this.finalBoss.clear(),this.bugArena.clear(),this.onlinePlaza.clear(),this.minigames.clear(),this.net.clear()}installDebugHooks(){const e=Yt.filter(n=>!!n.signatureSkinId).length,t=Li.filter(n=>!!n.signatureSkinId).length,i=xi.filter(n=>n.rarity==="supreme");window.__orbDebug={counts:()=>({skins:xi.length,swords:Yt.length,signatureSwords:e,miscSwords:Yt.length-e,footsteps:Li.length,signatureFootsteps:t,miscFootsteps:Li.length-t,supremeSkins:i.length,supremeSkinName:i[0]?.name,worlds:kn.length,levelsTotal:kn.length*10}),playGacha:(n,s="skins")=>{this.mode==="TITLE"&&this.enterHub(!1),this.startGachaPull(s,1,n,!0)},startTutorial:()=>this.startTutorialLevel(),startFinalBoss:(n=1)=>this.startFinalBossFight(n),enterOnlinePlaza:()=>this.enterOnlinePlaza("ORB-9999"),enterBugArena:()=>{this.save.data.storyCompleted=!0,this.enterBugArena()},giveAll:()=>{this.save.addGems(500),this.save.addCoins(5e3)}}}handleAuditParams(){const e=new URLSearchParams(window.location.search),t=e.get("auditGacha");t&&["common","rare","epic","mythic","videogame","supreme"].includes(t)&&(this.save.data.tutorialCompleted=!0,this.enterHub(!1),this.startGachaPull("skins",1,t,!0)),e.get("auditTutorial")==="1"&&this.startTutorialLevel(),e.get("auditHub")==="1"&&(this.save.data.tutorialCompleted=!0,this.enterHub(!1));const i=e.get("auditDock");i&&["skins","swords","footsteps"].includes(i)&&(this.save.data.tutorialCompleted=!0,this.enterHub(!1),this.openGachaMachineDock(i)),e.get("auditOnlinePlaza")==="1"&&(this.save.data.tutorialCompleted=!0,this.save.data.storyCompleted=!0,this.enterOnlinePlaza("ORB-7777")),e.get("auditBugArena")==="1"&&(this.save.data.tutorialCompleted=!0,this.save.data.storyCompleted=!0,this.enterBugArena());const n=Number(e.get("auditBoss"));(n===1||n===2||n===3)&&this.startFinalBossFight(n),e.get("auditWorldMap")==="1"&&(this.save.data.tutorialCompleted=!0,this.enterHub(!1),this.ui.openWorldMap("pradera",!1)),e.get("auditTouch")==="1"&&(this.save.data.tutorialCompleted=!0,this.enterHub(!1),this.input.isTouchActive=!0,this.ui.updateTouchVisibility(!0))}startTutorialLevel(){this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.mode="TUTORIAL",this.applyPvpBonuses(!1),this.sky.setPreset(_n),this.scene.fog.color.setHex(10281727),this.sound.setTrack("tutorial"),this.cameraRig.overrideActive=!1,this.tutorial.build(this.enemyMgr),this.player.setVisible(!0),this.player.resetForStage(this.tutorial.spawnPoint),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("TUTORIAL"),this.ui.startDialogue([{speaker:"PIP",portraitKind:"pip",portraitColor:4125439,voicePitch:570,voiceSpeed:36,text:"¡Despierta, héroe! La Plaza Orbverse es el nexo sagrado que conecta todos los universos..."},{speaker:"PIP",portraitKind:"pip_worried",portraitColor:4125439,voicePitch:610,voiceSpeed:38,text:"¡Pero EL NULIFICADOR ha infectado los 6 portales con energía oscura! Debemos desinfectar los 6 mundos y detenerlo."},{speaker:"PIP",portraitKind:"pip",portraitColor:4125439,voicePitch:580,voiceSpeed:36,text:"¡Sigue el camino! Salta, aplasta cajas, usa tu espada contra los enemigos infectados y cruza el portal hacia la Plaza Principal."}])}enterHub(e){this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.mode="HUB",this.currentWorldId=null,this.coopActive=!1,this.applyPvpBonuses(!1),this.hub.lookUpAtSky=!1,this.hub.group.visible=!0,this.hub.build(this.save);const t=this.save.data.plazaState;t==="infected"?(this.sky.setPreset(Ns),this.scene.fog.color.setHex(4526635),this.sound.setTrack("hub_destroyed")):t==="golden"?(this.sky.setPreset(nl),this.scene.fog.color.setHex(16771240),this.sound.setTrack("hub_golden")):(this.sky.setPreset(_n),this.scene.fog.color.setHex(10281727),this.sound.setTrack("hub")),this.sound.setFever(!1),this.cameraRig.overrideActive=!1,this.player.setVisible(!0),this.player.resetForStage(new x(0,.2,12)),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("HUB"),e||this.ui.showToast("🏝 PLAZA ORBVERSE","Norte: Portales · Centro: Fuente · Sur: Gachas y Vestidor 🎩",2.8)}enterOnlinePlaza(e){this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.onlineRoomCode=e,this.mode="ONLINE_PLAZA",this.applyPvpBonuses(!1),this.sky.setPreset({top:726605,mid:2374540,bottom:5436159,stars:.85,galaxy:.35,aurora:.45}),this.scene.fog.color.setHex(2439290),this.sound.setTrack("online"),this.cameraRig.overrideActive=!1,this.onlinePlaza.buildOnlineLobby(this.net,this.save.data.storyCompleted),this.player.setVisible(!0),this.player.resetForStage(new x(0,.4,8)),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("ONLINE_PLAZA"),this.ui.showToast(`🌐 PLAZA ONLINE · #${e}`,"¡Co-op, Parkour, Minijuegos y PvP!",2.5)}startParkour(){this.sound.unlock(),this.clearAllWorlds(),this.mode="PARKOUR",this.applyPvpBonuses(!1),this.sky.setPreset(_n),this.sound.setTrack("online");const e=this.onlinePlaza.buildParkourCourse(this.net);this.player.setVisible(!0),this.player.resetForStage(e),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("PARKOUR"),this.ui.showToast("🏔️ PARKOUR MULTIVERSO","¡Llega al Trofeo Dorado de la cima!",2.2)}startPvpMatch(e){if(e&&!this.save.data.storyCompleted){this.ui.showToast("🔒 MODO BLOQUEADO","Completa el Modo Historia y sube nivel en la Arena de Bichos",2.4);return}this.sound.unlock(),this.clearAllWorlds(),this.mode="PVP",this.applyPvpBonuses(e),this.sky.setPreset(La),this.sound.setTrack("boss");const t=this.onlinePlaza.buildPvpArena(this.net,e);this.player.setVisible(!0),this.player.resetForStage(t),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("PVP"),this.ui.showToast(e?`🔥 PVP CON HABILIDADES (Nv.${this.save.data.pvpLevel})`:"⚔️ PVP NORMAL (Igualdad Total)","¡Golpea a tus rivales para sumar puntos!",2.2)}enterBugArena(){if(!this.save.data.storyCompleted){this.ui.startDialogue([{speaker:"PIP",portraitKind:"pip",portraitColor:4125439,voicePitch:580,voiceSpeed:36,text:"¡La Arena de Bichos se desbloquea al completar el Modo Historia! Ahí subirás de nivel y ganarás mejoras para PvP."}]);return}this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.mode="BUG_ARENA",this.applyPvpBonuses(!0),this.sky.setPreset(Ns),this.sound.setTrack("bug_arena"),this.cameraRig.overrideActive=!1,this.bugArena.start(this.enemyMgr),this.player.setVisible(!0),this.player.resetForStage(this.bugArena.spawnPoint),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("BUG_ARENA"),this.ui.showToast("🐛 ARENA DE BICHOS","¡Derrota enemigos pequeños, medianos y gigantes para subir nivel PvP!",2.4)}talkToPip(){const e=this.save.getDisinfectedWorldsCount();this.ui.startDialogue([{speaker:"PIP",portraitKind:"pip",portraitColor:4125439,voicePitch:580,voiceSpeed:36,text:e<6?`¡Llevas ${e}/6 mundos desinfectados! Recuerda: 💎 Gemas son para Skins y 🪙 Monedas para Espadas y Pisadas en el Sur.`:"¡Los 6 Mundos están limpios! ¡El portal hacia las 3 Fases de El Nulificador te espera al Norte!"}])}openGachaMachineDock(e){const t=e==="skins"?new x(-16,3.2,20):e==="swords"?new x(-4.5,3.2,22):new x(6.5,3,22);this.cameraRig.overrideActive=!0,this.cameraRig.overridePos.set(t.x,t.y+2.4,t.z+9.2),this.cameraRig.overrideLook.copy(t),this.cameraRig.overrideFov=42,this.ui.openZeroTextGachaDock(e)}startGachaPull(e,t,i,n=!1){if(this.sound.unlock(),!i){const l=wo(e,t);if(!(l.currency==="gems"?this.save.spendGems(l.amount):this.save.spendCoins(l.amount)))return}const s=E0(this.save,e,t,i);this.mode="GACHA",this.paused=!1,this.ui.closeModal(),this.ui.setMode("GACHA"),this.player.setVisible(!1);const o=s[s.length-1].rarity;this.hub.group.visible=o==="epic"||o==="videogame"||o==="supreme";const r=this.save.data.plazaState==="golden"?nl:_n;this.gacha.start(s,r,n)}returnToHubFromGacha(){this.mode="HUB",this.hub.lookUpAtSky=!1,this.hub.group.visible=!0,this.player.setVisible(!0),this.hub.populateNPCs(this.save),this.refreshPlayerEquipment(),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("HUB")}enterLevel(e,t,i){this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.mode="LEVEL",this.currentWorldId=e,this.currentLevelIdx=t,this.coopActive=i,this.runCoins=0,this.runGems=0,this.applyPvpBonuses(!1),this.cameraRig.overrideActive=!1,this.player.setVisible(!0);const n=ns(e);this.sky.setPreset(n.sky),this.scene.fog.color.setHex(n.fogColor),this.sound.setTrack(t===9?"boss":e);const s=t<9?this.save.data.worldProgress[e].medals[t]:[!0,!0,!0];this.zoneBuilder.buildWorldLevel(e,t,this.enemyMgr,this.bossMgr,s,i?1.45:1),this.player.resetForStage(this.zoneBuilder.spawnPoint),this.cameraRig.snapTo(this.player.pos),i&&this.net.spawnPeers(3,this.zoneBuilder.spawnPoint),this.ui.setMode("LEVEL"),this.ui.showToast(t===9?`👑 NIVEL 10: ${n.bossName.toUpperCase()}`:`${n.icon} ${n.name} · Nivel ${t+1}/10`,i?"🌐 Modo Co-op 4 Jugadores":n.subtitle,2.2)}startFinalBossFight(e){this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.mode="FINAL_BOSS",this.applyPvpBonuses(!1),this.sky.setPreset(e===2?Ns:La,!0),this.scene.fog.color.setHex(2361382),this.sound.setTrack("final_boss"),this.cameraRig.overrideActive=!1,this.finalBoss.startPhase(e),this.player.setVisible(!0),this.player.resetForStage(new x(0,.8,13)),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("FINAL_BOSS"),e===1?this.ui.startDialogue([{speaker:"EL NULIFICADOR",portraitKind:"nulificador",portraitColor:16720983,voicePitch:155,voiceSpeed:24,text:"¡Bienvenido al Trono de la Infección! Creías que desinfectar 6 mundos bastaría... ¡Prepárate!"}]):this.ui.showToast(this.finalBoss.getPhaseTitle(),"¡Demuestra todo tu dominio!",2.4)}startMinigame(e){this.sound.unlock(),this.paused=!1,this.ui.closeModal(),this.clearAllWorlds(),this.mode="MINIGAME",this.applyPvpBonuses(!1),this.cameraRig.overrideActive=!1,this.sky.setPreset(_n),this.sound.setTrack("online"),this.minigames.start(e,this.net),this.player.setVisible(!0),this.player.resetForStage(this.minigames.spawnPoint),this.cameraRig.snapTo(this.player.pos),this.ui.setMode("MINIGAME")}completeCurrentLevel(){if(!this.currentWorldId)return;const e=ns(this.currentWorldId),t=this.save.markLevelCleared(this.currentWorldId,this.currentLevelIdx),i=this.currentLevelIdx===9?25:8,n=e.coinReward+this.currentLevelIdx*25;this.save.addCoins(n),this.save.addGems(i),this.sound.playVictoryFanfare(),this.vfx.spawnFirework(this.player.pos.clone().add(new x(0,3,0))),this.mode="VICTORY",this.ui.showLevelCompleteModal(this.currentWorldId,this.currentLevelIdx,this.runCoins+n,this.runGems+i,t)}togglePause(){this.mode==="TITLE"||this.mode==="GACHA"||this.mode==="VICTORY"||this.mode==="CREDITS"||(this.ui.modal!=="none"?(this.paused=!1,this.cameraRig.overrideActive=!1,this.ui.closeModal()):(this.paused=!0,this.ui.openSettings(this.mode==="HUB")))}equipSkin(e){this.save.data.skins[e]&&(this.save.data.equippedSkin=e,this.save.save(),this.refreshPlayerEquipment(),this.mode==="HUB"&&this.hub.populateNPCs(this.save))}equipSword(e){this.save.data.swords[e]&&(this.save.data.equippedSword=e,this.save.save(),this.refreshPlayerEquipment())}equipFootstep(e){this.save.data.footsteps[e]&&(this.save.data.equippedFootstep=e,this.save.save(),this.refreshPlayerEquipment())}refreshPlayerEquipment(){const e=Ni(this.save.data.equippedSkin),t=is(this.save.data.equippedSword),i=qs(this.save.data.equippedFootstep);this.player.setEquipment(e,this.save.data.skins[e.id]??1,t,this.save.data.swords[t.id]??1,i)}handlePlayerDamage(e){this.player.takeDamage(e)&&this.player.hp<=0&&(this.mode==="FINAL_BOSS"?(this.mode="VICTORY",this.ui.showFinalBossRetryModal(this.finalBoss.phase)):this.mode==="BUG_ARENA"?(this.ui.showToast("🐛 FIN DE RONDA",`Nivel PvP ${this.save.data.pvpLevel} guardado`,2),this.enterHub(!0)):this.mode==="LEVEL"?(this.player.hp=this.player.maxHp,this.player.pos.copy(this.zoneBuilder.activeCheckpointPos),this.player.vel.set(0,0,0),this.player.invulnTimer=2,this.ui.showToast("🚩 ¡CHECKPOINT!","¡De vuelta a la acción!",1.4)):this.mode==="TUTORIAL"&&(this.player.hp=this.player.maxHp,this.player.pos.copy(this.tutorial.spawnPoint)))}handleCollectCoin(e){if(e.isBigStar&&e.medalIndex!==void 0&&this.currentWorldId){this.save.unlockMedal(this.currentWorldId,this.currentLevelIdx,e.medalIndex),this.sound.playMedal(),this.vfx.spawnConfetti(e.pos,45,10,!0),this.save.addGems(5),this.runGems+=5,this.ui.showToast(`🏅 ¡MEDALLA #${e.medalIndex+1}!`,"+5 💎 Gemas",1.6);return}if(e.isGem)this.sound.playPrism(),this.save.addGems(2),this.runGems+=2,this.player.addFever(8),this.vfx.spawnBurst(e.pos,5108479,8,5,.8,0);else{this.sound.playCoin();const t=this.player.feverActive?4:2;this.save.addCoins(t),this.runCoins+=t,this.player.registerComboHit(3.5),this.vfx.spawnBurst(e.pos,16770125,5,4,.65,0)}}loop=e=>{requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(.001,(e-this.lastTime)/1e3));this.lastTime=e,this.elapsed+=t;const i=this.input.poll();if(this.sound.update(t),this.ui.isDialogueOpen()){(i.jumpPressed||i.interactPressed)&&this.ui.advanceDialogue(),this.ui.updateDialogue(t),this.vfx.update(t),this.renderer.render(this.scene,this.cameraRig.camera);return}if(i.pausePressed&&this.togglePause(),this.hitStopTimer>0){this.hitStopTimer-=t,this.renderer.render(this.scene,this.cameraRig.camera);return}const n=this.paused?0:t;this.mode==="TITLE"?this.updateTitle(n):this.mode==="GACHA"?(i.jumpPressed&&this.gacha.tapLaunch(),this.gacha.update(t),this.hub.group.visible&&this.hub.update(t,new x(0,0,0)),this.vfx.update(t),this.cameraRig.update(t,this.player.pos,this.player.vel,!1,null),this.sky.update(t,this.cameraRig.camera.position)):!this.paused&&this.mode!=="VICTORY"&&this.mode!=="CREDITS"?this.updateGameplay(n,i):(this.vfx.update(t),this.cameraRig.overrideActive&&this.cameraRig.update(t,this.player.pos,this.player.vel,!1,null)),this.renderer.render(this.scene,this.cameraRig.camera)};updateTitle(e){this.hub.update(e,new x(99,0,99)),this.player.rig.root.position.set(0,0,12),this.player.rig.root.rotation.y=Math.sin(this.elapsed*1.1)*.25,this.player.rig.bodyGroup.position.y=Math.abs(Math.sin(this.elapsed*4.5))*.26,this.player.rig.rightArm.rotation.x=-2.2+Math.sin(this.elapsed*10)*.4;const t=Math.sin(this.elapsed*.24)*.42;this.cameraRig.overrideActive=!0,this.cameraRig.overridePos.set(Math.sin(t)*14,6.2,22+Math.cos(t)*3),this.cameraRig.overrideLook.set(0,2.8,3),this.cameraRig.overrideFov=42,this.cameraRig.update(e,this.player.pos,this.player.vel,!1,null),this.sky.update(e,this.cameraRig.camera.position),this.shadows.beginFrame(),this.shadows.pushShadow(0,0,12,.72,this.hub.platforms),this.shadows.endFrame()}updateGameplay(e,t){const i=this.mode==="HUB"?this.hub.platforms:this.mode==="TUTORIAL"?this.tutorial.platforms:this.mode==="ONLINE_PLAZA"||this.mode==="PARKOUR"||this.mode==="PVP"?this.onlinePlaza.platforms:this.mode==="FINAL_BOSS"?this.finalBoss.platforms:this.mode==="BUG_ARENA"?this.bugArena.platforms:this.mode==="MINIGAME"?this.minigames.platforms:this.zoneBuilder.platforms,n=this.mode==="HUB"?this.hub.solidColliders:this.mode==="ONLINE_PLAZA"?this.onlinePlaza.solidColliders:[],s=this.mode==="LEVEL"?this.zoneBuilder.fences:this.mode==="TUTORIAL"?this.tutorial.fences:this.mode==="PARKOUR"?this.onlinePlaza.fences:this.mode==="MINIGAME"?this.minigames.fences:[];this.player.update(e,t,i,n,s,this.ui.modal==="none");let o=null,r=null;if(this.mode==="TUTORIAL"){this.player.pos.y<-10&&(this.player.pos.copy(this.tutorial.spawnPoint),this.player.vel.set(0,0,0));for(const p of this.tutorial.crates){if(p.broken)continue;let g=this.player.pos.distanceTo(p.pos)<1.45&&(this.player.isGroundPounding||this.player.vel.y<-4);for(const y of this.player.pendingAttacks)p.pos.distanceTo(y.pos)<y.radius+p.radius&&(g=!0);g&&(p.broken=!0,p.mesh.visible=!1,this.sound.playStomp(),this.vfx.spawnBurst(p.pos,16767291,16,8),p.kind==="gem"?this.save.addGems(5):this.save.addCoins(25))}if(this.enemyMgr.update(e,this.player.pos,this.player.vel,this.player.feverActive,this.player.pendingAttacks,i),this.tutorial.update(e,this.player.pos,p=>this.handleCollectCoin(p)),r="🎓 NIVEL TUTORIAL · ¡Cruza el Portal al fondo!",this.player.pos.distanceTo(this.tutorial.exitPortalPos)<3.6){this.save.data.tutorialCompleted=!0,this.save.addGems(15),this.save.addCoins(100),this.save.save(),this.sound.playVictoryFanfare(),this.enterHub(!1);return}}else if(this.mode==="HUB"){const p=Math.hypot(this.player.pos.x,this.player.pos.z);p>40.2&&(this.player.pos.x=this.player.pos.x/p*40.2,this.player.pos.z=this.player.pos.z/p*40.2),this.player.pos.y<-3&&this.player.pos.set(0,.5,12),this.hub.update(e,this.player.pos);let g=1/0;for(const y of this.hub.interactables){const m=Math.hypot(this.player.pos.x-y.pos.x,this.player.pos.z-y.pos.z);m<y.radius&&m<g&&(g=m,o=y)}if(o&&t.interactPressed&&this.ui.modal==="none"){this.sound.playUIPop(!0),o.action();return}}else if(this.mode==="ONLINE_PLAZA"){const p=Math.hypot(this.player.pos.x,this.player.pos.z);p>26.8&&(this.player.pos.x=this.player.pos.x/p*26.8,this.player.pos.z=this.player.pos.z/p*26.8),this.onlinePlaza.update(e,this.net,this.player.pos,!0,!1,this.vfx,this.sound),r=`🌐 PLAZA ONLINE #${this.onlineRoomCode} · ${this.net.peers.length+1} Jugadores`;let g=1/0;for(const y of this.onlinePlaza.interactables){const m=Math.hypot(this.player.pos.x-y.pos.x,this.player.pos.z-y.pos.z);m<y.radius&&m<g&&(g=m,o=y)}if(o&&t.interactPressed&&this.ui.modal==="none"){this.sound.playUIPop(!0),o.action();return}}else if(this.mode==="PARKOUR"){if(this.player.pos.y<-6&&(this.player.pos.set(0,.8,2),this.player.vel.set(0,0,0)),this.onlinePlaza.update(e,this.net,this.player.pos,!1,!1,this.vfx,this.sound),r="🏔️ PARKOUR MULTIVERSO · ¡Alcanza la Cima!",this.player.pos.distanceTo(this.onlinePlaza.parkourGoalPos)<4){this.sound.playVictoryFanfare(),this.save.addCoins(200),this.save.addGems(10),this.vfx.spawnFirework(this.onlinePlaza.parkourGoalPos),this.ui.showToast("🏆 ¡CIMA COMPLETADA!","+200 🪙 · +10 💎",2.4),this.enterOnlinePlaza(this.onlineRoomCode);return}}else if(this.mode==="PVP"){this.player.pos.y<-6&&(this.player.pos.set(0,1,0),this.player.vel.set(0,0,0)),this.onlinePlaza.update(e,this.net,this.player.pos,!1,!0,this.vfx,this.sound);for(const p of this.player.pendingAttacks)for(const g of this.net.peers)g.pos.distanceTo(p.pos)<p.radius+1&&(this.onlinePlaza.pvpPlayerKills++,this.sound.playStomp(),this.vfx.spawnBurst(g.pos,16732043,18,9),g.pos.set((Math.random()-.5)*20,1,(Math.random()-.5)*20));if(r=`${this.onlinePlaza.pvpWithAbilities?"🔥 PvP HABILIDADES":"⚔️ PvP NORMAL"} · ⏱ ${Math.max(0,Math.ceil(this.onlinePlaza.pvpTimeLeft))}s · 💥 ${this.onlinePlaza.pvpPlayerKills}`,this.onlinePlaza.pvpTimeLeft<=0){const p=[{name:this.save.data.onlineProfile.nickname,isPlayer:!0,score:this.onlinePlaza.pvpPlayerKills*25},...this.net.peers.map((g,y)=>({name:g.nickname,isPlayer:!1,score:20+y*15}))].sort((g,y)=>y.score-g.score);this.save.addCoins(180),this.save.addGems(8),this.mode="VICTORY",this.ui.showMinigamePodium(p,180,8,()=>this.startPvpMatch(this.onlinePlaza.pvpWithAbilities),()=>this.enterOnlinePlaza(this.onlineRoomCode));return}}else if(this.mode==="BUG_ARENA")this.player.pos.y<-8&&(this.player.pos.copy(this.bugArena.spawnPoint),this.player.vel.set(0,0,0)),this.enemyMgr.update(e,this.player.pos,this.player.vel,this.player.feverActive,this.player.pendingAttacks,i),this.bugArena.update(e,this.enemyMgr,p=>{this.sound.playMedal(),this.save.addCoins(50*p),this.ui.showToast(`🐛 ¡OLEADA ${p}!`,`+${50*p} 🪙 Monedas`,1.5)}),r=`🐛 Oleada ${this.bugArena.wave} · Nv.${this.save.data.pvpLevel} (${this.save.data.pvpXp}/${this.save.getXpForNextLevel()} XP)`;else if(this.mode==="LEVEL"){this.player.pos.y<-12&&(this.player.pos.copy(this.zoneBuilder.activeCheckpointPos),this.player.vel.set(0,0,0),this.handlePlayerDamage(this.player.pos));for(const g of this.zoneBuilder.crates){if(g.broken)continue;let y=this.player.pos.distanceTo(g.pos)<1.45&&(this.player.isGroundPounding||this.player.feverActive||this.player.vel.y<-4);for(const m of this.player.pendingAttacks)g.pos.distanceTo(m.pos)<m.radius+g.radius&&(y=!0);y&&(g.broken=!0,g.mesh.visible=!1,this.sound.playStomp(),this.vfx.spawnBurst(g.pos,16767291,16,8),g.kind==="heart"?this.player.hp=Math.min(this.player.maxHp,this.player.hp+1):g.kind==="gem"?this.zoneBuilder.spawnDynamicCoins(g.pos,2,!0):this.zoneBuilder.spawnDynamicCoins(g.pos,7,!1))}this.enemyMgr.update(e,this.player.pos,this.player.vel,this.player.feverActive,this.player.pendingAttacks,i),this.bossMgr.update(e,this.player.pos,this.player.vel,this.player.pendingAttacks),this.zoneBuilder.update(e,this.player.pos,this.player.getCoinMagnetRadius(),g=>this.handleCollectCoin(g),g=>this.handlePlayerDamage(g),g=>{this.sound.playMedal(),this.vfx.spawnConfetti(g.pos.clone().add(new x(0,2,0)),36,9),this.ui.showToast("🚩 ¡CHECKPOINT!","¡Progreso guardado!",1.4)}),this.coopActive&&this.net.updateCoopTeammates(e,this.player.pos,this.enemyMgr.getNearestPosition(this.player.pos));const p=this.zoneBuilder.goalCrystal;if(p&&p.active&&!p.reached&&this.player.pos.distanceTo(p.pos)<3.4){p.reached=!0,this.completeCurrentLevel();return}}else this.mode==="FINAL_BOSS"?(this.player.pos.y<-10&&(this.player.pos.set(0,2,13),this.player.vel.set(0,0,0),this.handlePlayerDamage(this.player.pos)),this.finalBoss.update(e,this.player.pos,this.player.vel,this.player.pendingAttacks)):this.mode==="MINIGAME"&&(this.minigames.update(e,this.player.pos,this.save.data.onlineProfile.nickname,this.net),r=`⏱ ${Math.max(0,Math.ceil(this.minigames.timeLeft))}s · ⭐ ${Math.round(this.minigames.playerScore)}`);if(this.shadows.beginFrame(),this.shadows.pushShadow(this.player.pos.x,this.player.pos.y,this.player.pos.z,.72,i),this.mode==="HUB")for(const p of this.hub.getNPCPositions())this.shadows.pushShadow(p.x,p.y,p.z,.65,i);else if(this.mode==="LEVEL"||this.mode==="BUG_ARENA"||this.mode==="TUTORIAL"){for(const p of this.enemyMgr.enemies)p.dead||this.shadows.pushShadow(p.pos.x,p.pos.y,p.pos.z,p.radius,i);this.bossMgr.active&&!this.bossMgr.defeated&&this.shadows.pushShadow(this.bossMgr.pos.x,this.bossMgr.pos.y,this.bossMgr.pos.z,2.5,i)}else this.mode==="FINAL_BOSS"&&this.shadows.pushShadow(this.finalBoss.pos.x,this.finalBoss.pos.y,this.finalBoss.pos.z,2.8,i);for(const p of this.net.peers)p.alive&&this.shadows.pushShadow(p.pos.x,p.pos.y,p.pos.z,.68,i);this.shadows.endFrame(),this.vfx.update(e);const l=this.mode==="FINAL_BOSS"?new x(0,1.5,-2):this.bossMgr.engaged&&!this.bossMgr.defeated?this.bossMgr.arenaCenter:null;this.cameraRig.update(e,this.player.pos,this.player.vel,this.player.feverActive,l),this.sky.update(e,this.cameraRig.camera.position);const c=this.mode==="FINAL_BOSS"&&!this.finalBoss.defeated||this.mode==="LEVEL"&&this.bossMgr.engaged&&!this.bossMgr.defeated,h=this.mode==="FINAL_BOSS"?this.finalBoss.getPhaseTitle():`👑 ${this.bossMgr.def?.bossName??""}`,d=this.mode==="FINAL_BOSS"?this.finalBoss.hp:this.bossMgr.hp,u=this.mode==="FINAL_BOSS"?this.finalBoss.maxHp:this.bossMgr.maxHp;this.ui.updateHUD({dt:e,mode:this.mode,hp:this.player.hp,maxHp:this.player.maxHp,combo:this.player.comboCount,feverCharge:this.player.feverCharge,feverActive:this.player.feverActive,worldId:this.currentWorldId,levelIdx:this.currentLevelIdx,bossActive:c,bossName:h,bossHp:d,bossMaxHp:u,topPillText:r,interactable:o})}}const O0=document.getElementById("game-canvas"),B0=document.getElementById("ui-root");new F0(O0,B0);
