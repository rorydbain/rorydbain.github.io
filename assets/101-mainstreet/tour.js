/*!
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Materials and environment from Poly Haven (CC0)
*/
var _l=0,vl=1,$n=2;var $i=1000;var ui=1006;var Ml=1008,Bl=1008,El=1009;var Go=1014,Ar=1015,On=1016;var yl=1023;var Sr="srgb",Al="srgb-linear";class wi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Aa=1234567,Es=Math.PI/180,Cs=180/Math.PI;function Ii(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[n&63|128]+sn[n>>8&255]+"-"+sn[n>>16&255]+sn[n>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Kt(e,t,n){return Math.max(t,Math.min(n,e))}function Lo(e,t){return(e%t+t)%t}function Zc(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function jc(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function ys(e,t,n){return(1-n)*e+n*t}function $c(e,t,n,i){return ys(e,t,1-Math.exp(-n*i))}function eh(e,t=1){return t-Math.abs(Lo(e,t*2)-t)}function th(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function nh(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function ih(e,t){return e+Math.floor(Math.random()*(t-e+1))}function sh(e,t){return e+Math.random()*(t-e)}function rh(e){return e*(0.5-Math.random())}function oh(e){if(e!==void 0)Aa=e;let t=Aa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ah(e){return e*Es}function lh(e){return e*Cs}function ch(e){return(e&e-1)===0&&e!==0}function hh(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function uh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function fh(e,t,n,i,s){let{cos:r,sin:o}=Math,l=r(n/2),h=o(n/2),c=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),m=o((t-i)/2),d=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(l*u,h*f,h*m,l*c);break;case"YZY":e.set(h*m,l*u,h*f,l*c);break;case"ZXZ":e.set(h*f,h*m,l*u,l*c);break;case"XZX":e.set(l*u,h*_,h*d,l*c);break;case"YXY":e.set(h*d,l*u,h*_,l*c);break;case"ZYZ":e.set(h*_,h*d,l*u,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function ln(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var Sl={DEG2RAD:Es,RAD2DEG:Cs,generateUUID:Ii,clamp:Kt,euclideanModulo:Lo,mapLinear:Zc,inverseLerp:jc,lerp:ys,damp:$c,pingpong:eh,smoothstep:th,smootherstep:nh,randInt:ih,randFloat:sh,randFloatSpread:rh,seededRandom:oh,degToRad:ah,radToDeg:lh,isPowerOfTwo:ch,ceilPowerOfTwo:hh,floorPowerOfTwo:uh,setQuaternionFromProperEuler:fh,normalize:ln,denormalize:Yi};class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(e,t,n,i,s,r,o,l,h){if(Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,l,h)}set(e,t,n,i,s,r,o,l,h){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],m=n[5],d=n[8],_=i[0],E=i[3],v=i[6],x=i[1],p=i[4],S=i[7],R=i[2],Y=i[5],k=i[8];return s[0]=r*_+o*x+l*R,s[3]=r*E+o*p+l*Y,s[6]=r*v+o*S+l*k,s[1]=h*_+c*x+u*R,s[4]=h*E+c*p+u*Y,s[7]=h*v+c*S+u*k,s[2]=f*_+m*x+d*R,s[5]=f*E+m*p+d*Y,s[8]=f*v+m*S+d*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*r*c-t*o*h-n*s*c+n*o*l+i*s*h-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*r-o*h,f=o*l-c*s,m=h*s-r*l,d=t*u+n*f+i*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=u*_,e[1]=(i*h-c*n)*_,e[2]=(o*n-i*r)*_,e[3]=f*_,e[4]=(c*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=m*_,e[7]=(n*l-h*t)*_,e[8]=(r*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*o)+r+e,-i*h,i*l,-i*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jr.makeScale(e,t)),this}rotate(e){return this.premultiply(jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(jr.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var jr=new Bt;function bl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Er(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function dh(){let e=Er("canvas");return e.style.display="block",e}var Sa={};function Mr(e){if(e in Sa)return;Sa[e]=!0,console.warn(e)}function ph(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function mh(e){let t=e.elements;t[2]=0.5*t[2]+0.5*t[3],t[6]=0.5*t[6]+0.5*t[7],t[10]=0.5*t[10]+0.5*t[11],t[14]=0.5*t[14]+0.5*t[15]}function gh(e){let t=e.elements;if(t[11]===-1)t[10]=-t[10]-1,t[14]=-t[14];else t[10]=-t[10],t[14]=-t[14]+1}var ba=new Bt().set(0.8224621,0.177538,0,0.0331941,0.9668058,0,0.0170827,0.0723974,0.9105199),Ca=new Bt().set(1.2249401,-0.2249404,0,-0.0420569,1.0420571,0,-0.0196376,-0.0786361,1.0982735),gs={["srgb-linear"]:{transfer:"linear",primaries:"rec709",luminanceCoefficients:[0.2126,0.7152,0.0722],toReference:(e)=>e,fromReference:(e)=>e},["srgb"]:{transfer:"srgb",primaries:"rec709",luminanceCoefficients:[0.2126,0.7152,0.0722],toReference:(e)=>e.convertSRGBToLinear(),fromReference:(e)=>e.convertLinearToSRGB()},["display-p3-linear"]:{transfer:"linear",primaries:"p3",luminanceCoefficients:[0.2289,0.6917,0.0793],toReference:(e)=>e.applyMatrix3(Ca),fromReference:(e)=>e.applyMatrix3(ba)},["display-p3"]:{transfer:"srgb",primaries:"p3",luminanceCoefficients:[0.2289,0.6917,0.0793],toReference:(e)=>e.convertSRGBToLinear().applyMatrix3(Ca),fromReference:(e)=>e.applyMatrix3(ba).convertLinearToSRGB()}},xh=new Set(["srgb-linear","display-p3-linear"]),Dt={enabled:!0,_workingColorSpace:"srgb-linear",get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!xh.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=gs[t].toReference,s=gs[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return gs[e].primaries},getTransfer:function(e){if(e==="")return"linear";return gs[e].transfer},getLuminanceCoefficients:function(e,t=this._workingColorSpace){return e.fromArray(gs[t].luminanceCoefficients)}};function Zi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function $r(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Li;class Cl{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{if(Li===void 0)Li=Er("canvas");Li.width=e.width,Li.height=e.height;let n=Li.getContext("2d");if(e instanceof ImageData)n.putImageData(e,0,0);else n.drawImage(e,0,0,e.width,e.height);t=Li}if(t.width>2048||t.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6);else return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Zi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Zi(t[n]/255)*255);else t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var _h=0;class Po{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(eo(i[r].image));else s.push(eo(i[r]))}else s=eo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function eo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Cl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var vh=0;class Yt extends wi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,l=1009,h=Yt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Ii(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=300;Yt.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,n=0,i=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,l=e.elements,h=l[0],c=l[4],u=l[8],f=l[1],m=l[5],d=l[9],_=l[2],E=l[6],v=l[10];if(Math.abs(c-f)<0.01&&Math.abs(u-_)<0.01&&Math.abs(d-E)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(u+_)<0.1&&Math.abs(d+E)<0.1&&Math.abs(h+m+v-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let p=(h+1)/2,S=(m+1)/2,R=(v+1)/2,Y=(c+f)/4,k=(u+_)/4,w=(d+E)/4;if(p>S&&p>R)if(p<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(p),i=Y/n,s=k/n;else if(S>R)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=Y/i,s=w/i;else if(R<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(R),n=k/s,i=w/s;return this.set(n,i,s,t),this}let x=Math.sqrt((E-d)*(E-d)+(u-_)*(u-_)+(f-c)*(f-c));if(Math.abs(x)<0.001)x=1;return this.x=(E-d)/x,this.y=(u-_)/x,this.z=(f-c)/x,this.w=Math.acos((h+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tl extends wi{constructor(e=1,t=1,n={}){super();this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);if(this.texture.source=new Po(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends Tl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class No extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wl extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],f=s[r+0],m=s[r+1],d=s[r+2],_=s[r+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=d,e[t+3]=_;return}if(u!==_||l!==f||h!==m||c!==d){let E=1-o,v=l*f+h*m+c*d+u*_,x=v>=0?1:-1,p=1-v*v;if(p>Number.EPSILON){let R=Math.sqrt(p),Y=Math.atan2(R,v*x);E=Math.sin(E*Y)/R,o=Math.sin(o*Y)/R}let S=o*x;if(l=l*E+f*S,h=h*E+m*S,c=c*E+d*S,u=u*E+_*S,E===1-o){let R=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=R,h*=R,c*=R,u*=R}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=s[r],f=s[r+1],m=s[r+2],d=s[r+3];return e[t]=o*d+c*u+l*m-h*f,e[t+1]=l*d+c*f+h*u-o*m,e[t+2]=h*d+c*m+o*f-l*u,e[t+3]=c*d-o*u-l*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:l}=Math,h=o(n/2),c=o(i/2),u=o(s/2),f=l(n/2),m=l(i/2),d=l(s/2);switch(r){case"XYZ":this._x=f*c*u+h*m*d,this._y=h*m*u-f*c*d,this._z=h*c*d+f*m*u,this._w=h*c*u-f*m*d;break;case"YXZ":this._x=f*c*u+h*m*d,this._y=h*m*u-f*c*d,this._z=h*c*d-f*m*u,this._w=h*c*u+f*m*d;break;case"ZXY":this._x=f*c*u-h*m*d,this._y=h*m*u+f*c*d,this._z=h*c*d+f*m*u,this._w=h*c*u-f*m*d;break;case"ZYX":this._x=f*c*u-h*m*d,this._y=h*m*u+f*c*d,this._z=h*c*d-f*m*u,this._w=h*c*u+f*m*d;break;case"YZX":this._x=f*c*u+h*m*d,this._y=h*m*u+f*c*d,this._z=h*c*d-f*m*u,this._w=h*c*u-f*m*d;break;case"XZY":this._x=f*c*u-h*m*d,this._y=h*m*u-f*c*d,this._z=h*c*d+f*m*u,this._w=h*c*u+f*m*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],f=n+o+u;if(f>0){let m=0.5/Math.sqrt(f+1);this._w=0.25/m,this._x=(c-l)*m,this._y=(s-h)*m,this._z=(r-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(c-l)/m,this._x=0.25*m,this._y=(i+r)/m,this._z=(s+h)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-h)/m,this._x=(i+r)/m,this._y=0.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(r-i)/m,this._x=(s+h)/m,this._y=(l+c)/m,this._z=0.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<Number.EPSILON)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:l,_z:h,_w:c}=t;return this._x=n*c+r*o+i*h-s*l,this._y=i*c+r*l+s*o-n*h,this._z=s*c+r*h+n*l-i*o,this._w=r*c-n*o-i*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o;else this.copy(e);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*r+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,f=Math.sin(t*c)/h;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class se{constructor(e=0,t=0,n=0){se.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ta.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ta.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:l}=e,h=2*(r*i-o*n),c=2*(o*t-s*i),u=2*(s*n-r*t);return this.x=t+l*h+r*u-o*c,this.y=n+l*c+o*h-s*u,this.z=i+l*u+s*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:l}=t;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var to=new se,Ta=new Gn;class es{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,wn);else wn.fromBufferAttribute(s,r);wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();qs.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();qs.copy(n.boundingBox)}qs.applyMatrix4(e.matrixWorld),this.union(qs)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),Zs.subVectors(this.max,xs),Pi.subVectors(e.a,xs),Ni.subVectors(e.b,xs),Hi.subVectors(e.c,xs),si.subVectors(Ni,Pi),ri.subVectors(Hi,Ni),Mi.subVectors(Pi,Hi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Mi.z,Mi.y,si.z,0,-si.x,ri.z,0,-ri.x,Mi.z,0,-Mi.x,-si.y,si.x,0,-ri.y,ri.x,0,-Mi.y,Mi.x,0];if(!no(t,Pi,Ni,Hi,Zs))return!1;if(t=[1,0,0,0,1,0,0,0,1],!no(t,Pi,Ni,Hi,Zs))return!1;return js.crossVectors(si,ri),t=[js.x,js.y,js.z],no(t,Pi,Ni,Hi,Zs)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(wn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var Wn=[new se,new se,new se,new se,new se,new se,new se,new se],wn=new se,qs=new es,Pi=new se,Ni=new se,Hi=new se,si=new se,ri=new se,Mi=new se,xs=new se,Zs=new se,js=new se,Bi=new se;function no(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Bi.fromArray(e,r);let l=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),h=t.dot(Bi),c=n.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>l)return!1}return!0}var Mh=new es,_s=new se,io=new se;class ts{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Mh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(io)),this.expandByPoint(_s.copy(e.center).sub(io));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Xn=new se,so=new se,$s=new se,oi=new se,ro=new se,er=new se,oo=new se;class Ho{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){so.copy(e).add(t).multiplyScalar(0.5),$s.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(so);let s=e.distanceTo(t)*0.5,r=-this.direction.dot($s),o=oi.dot(this.direction),l=-oi.dot($s),h=oi.lengthSq(),c=Math.abs(1-r*r),u,f,m,d;if(c>0)if(u=r*l-o,f=r*o-l,d=s*c,u>=0)if(f>=-d)if(f<=d){let _=1/c;u*=_,f*=_,m=u*(u+r*f+2*o)+f*(r*u+f+2*l)+h}else f=s,u=Math.max(0,-(r*f+o)),m=-u*u+f*(f+2*l)+h;else f=-s,u=Math.max(0,-(r*f+o)),m=-u*u+f*(f+2*l)+h;else if(f<=-d)u=Math.max(0,-(-r*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+f*(f+2*l)+h;else if(f<=d)u=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+h;else u=Math.max(0,-(r*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+f*(f+2*l)+h;else f=r>0?-s:s,u=Math.max(0,-(r*f+o)),m=-u*u+f*(f+2*l)+h;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(so).addScaledVector($s,f);return m}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;if(l<0)return null;if(o<0)return this.at(l,t);return this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;if(h>=0)n=(e.min.x-f.x)*h,i=(e.max.x-f.x)*h;else n=(e.max.x-f.x)*h,i=(e.min.x-f.x)*h;if(c>=0)s=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else s=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u;else o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u;if(n>l||o>i)return null;if(o>n||n!==n)n=o;if(l<i||i!==i)i=l;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,i,s){ro.subVectors(t,e),er.subVectors(n,e),oo.crossVectors(ro,er);let r=this.direction.dot(oo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;oi.subVectors(this.origin,e);let l=o*this.direction.dot(er.crossVectors(oi,er));if(l<0)return null;let h=o*this.direction.dot(ro.cross(oi));if(h<0)return null;if(l+h>r)return null;let c=-o*oi.dot(oo);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,n,i,s,r,o,l,h,c,u,f,m,d,_,E){if(wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,l,h,c,u,f,m,d,_,E)}set(e,t,n,i,s,r,o,l,h,c,u,f,m,d,_,E){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=s,v[5]=r,v[9]=o,v[13]=l,v[2]=h,v[6]=c,v[10]=u,v[14]=f,v[3]=m,v[7]=d,v[11]=_,v[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ui.setFromMatrixColumn(e,0).length(),s=1/Ui.setFromMatrixColumn(e,1).length(),r=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=r*c,m=r*u,d=o*c,_=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=m+d*h,t[5]=f-_*h,t[9]=-o*l,t[2]=_-f*h,t[6]=d+m*h,t[10]=r*l}else if(e.order==="YXZ"){let f=l*c,m=l*u,d=h*c,_=h*u;t[0]=f+_*o,t[4]=d*o-m,t[8]=r*h,t[1]=r*u,t[5]=r*c,t[9]=-o,t[2]=m*o-d,t[6]=_+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*c,m=l*u,d=h*c,_=h*u;t[0]=f-_*o,t[4]=-r*u,t[8]=d+m*o,t[1]=m+d*o,t[5]=r*c,t[9]=_-f*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*c,m=r*u,d=o*c,_=o*u;t[0]=l*c,t[4]=d*h-m,t[8]=f*h+_,t[1]=l*u,t[5]=_*h+f,t[9]=m*h-d,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,m=r*h,d=o*l,_=o*h;t[0]=l*c,t[4]=_-f*u,t[8]=d*u+m,t[1]=u,t[5]=r*c,t[9]=-o*c,t[2]=-h*c,t[6]=m*u+d,t[10]=f-_*u}else if(e.order==="XZY"){let f=r*l,m=r*h,d=o*l,_=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=f*u+_,t[5]=r*c,t[9]=m*u-d,t[2]=d*u-m,t[6]=o*c,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bh,e,Eh)}lookAt(e,t,n){let i=this.elements;if(xn.subVectors(e,t),xn.lengthSq()===0)xn.z=1;if(xn.normalize(),ai.crossVectors(n,xn),ai.lengthSq()===0){if(Math.abs(n.z)===1)xn.x+=0.0001;else xn.z+=0.0001;xn.normalize(),ai.crossVectors(n,xn)}return ai.normalize(),tr.crossVectors(xn,ai),i[0]=ai.x,i[4]=tr.x,i[8]=xn.x,i[1]=ai.y,i[5]=tr.y,i[9]=xn.y,i[2]=ai.z,i[6]=tr.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],m=n[13],d=n[2],_=n[6],E=n[10],v=n[14],x=n[3],p=n[7],S=n[11],R=n[15],Y=i[0],k=i[4],w=i[8],ee=i[12],oe=i[1],A=i[5],G=i[9],re=i[13],me=i[2],Me=i[6],ye=i[10],ve=i[14],He=i[3],xe=i[7],We=i[11],qe=i[15];return s[0]=r*Y+o*oe+l*me+h*He,s[4]=r*k+o*A+l*Me+h*xe,s[8]=r*w+o*G+l*ye+h*We,s[12]=r*ee+o*re+l*ve+h*qe,s[1]=c*Y+u*oe+f*me+m*He,s[5]=c*k+u*A+f*Me+m*xe,s[9]=c*w+u*G+f*ye+m*We,s[13]=c*ee+u*re+f*ve+m*qe,s[2]=d*Y+_*oe+E*me+v*He,s[6]=d*k+_*A+E*Me+v*xe,s[10]=d*w+_*G+E*ye+v*We,s[14]=d*ee+_*re+E*ve+v*qe,s[3]=x*Y+p*oe+S*me+R*He,s[7]=x*k+p*A+S*Me+R*xe,s[11]=x*w+p*G+S*ye+R*We,s[15]=x*ee+p*re+S*ve+R*qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],f=e[10],m=e[14],d=e[3],_=e[7],E=e[11],v=e[15];return d*(+s*l*u-i*h*u-s*o*f+n*h*f+i*o*m-n*l*m)+_*(+t*l*m-t*h*f+s*r*f-i*r*m+i*h*c-s*l*c)+E*(+t*h*u-t*o*m-s*r*u+n*r*m+s*o*c-n*h*c)+v*(-i*o*c-t*l*u+t*o*f+i*r*u-n*r*f+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],f=e[10],m=e[11],d=e[12],_=e[13],E=e[14],v=e[15],x=u*E*h-_*f*h+_*l*m-o*E*m-u*l*v+o*f*v,p=d*f*h-c*E*h-d*l*m+r*E*m+c*l*v-r*f*v,S=c*_*h-d*u*h+d*o*m-r*_*m-c*o*v+r*u*v,R=d*u*l-c*_*l-d*o*f+r*_*f+c*o*E-r*u*E,Y=t*x+n*p+i*S+s*R;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/Y;return e[0]=x*k,e[1]=(_*f*s-u*E*s-_*i*m+n*E*m+u*i*v-n*f*v)*k,e[2]=(o*E*s-_*l*s+_*i*h-n*E*h-o*i*v+n*l*v)*k,e[3]=(u*l*s-o*f*s-u*i*h+n*f*h+o*i*m-n*l*m)*k,e[4]=p*k,e[5]=(c*E*s-d*f*s+d*i*m-t*E*m-c*i*v+t*f*v)*k,e[6]=(d*l*s-r*E*s-d*i*h+t*E*h+r*i*v-t*l*v)*k,e[7]=(r*f*s-c*l*s+c*i*h-t*f*h-r*i*m+t*l*m)*k,e[8]=S*k,e[9]=(d*u*s-c*_*s-d*n*m+t*_*m+c*n*v-t*u*v)*k,e[10]=(r*_*s-d*o*s+d*n*h-t*_*h-r*n*v+t*o*v)*k,e[11]=(c*o*s-r*u*s-c*n*h+t*u*h+r*n*m-t*o*m)*k,e[12]=R*k,e[13]=(c*_*i-d*u*i+d*n*f-t*_*f-c*n*E+t*u*E)*k,e[14]=(d*o*i-r*_*i-d*n*l+t*_*l+r*n*E-t*o*E)*k,e[15]=(r*u*i-c*o*i+c*n*l-t*u*l-r*n*f+t*o*f)*k,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:l}=e,h=s*r,c=s*o;return this.set(h*r+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*r,0,h*l-i*o,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:l}=t,h=s+s,c=r+r,u=o+o,f=s*h,m=s*c,d=s*u,_=r*c,E=r*u,v=o*u,x=l*h,p=l*c,S=l*u,{x:R,y:Y,z:k}=n;return i[0]=(1-(_+v))*R,i[1]=(m+S)*R,i[2]=(d-p)*R,i[3]=0,i[4]=(m-S)*Y,i[5]=(1-(f+v))*Y,i[6]=(E+x)*Y,i[7]=0,i[8]=(d+p)*k,i[9]=(E-x)*k,i[10]=(1-(f+_))*k,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ui.set(i[0],i[1],i[2]).length(),r=Ui.set(i[4],i[5],i[6]).length(),o=Ui.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let h=1/s,c=1/r,u=1/o;return In.elements[0]*=h,In.elements[1]*=h,In.elements[2]*=h,In.elements[4]*=c,In.elements[5]*=c,In.elements[6]*=c,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=2000){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),m,d;if(o===2000)m=-(r+s)/(r-s),d=-2*r*s/(r-s);else if(o===2001)m=-r/(r-s),d=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000){let l=this.elements,h=1/(t-e),c=1/(n-i),u=1/(r-s),f=(t+e)*h,m=(n+i)*c,d,_;if(o===2000)d=(r+s)*u,_=-2*u;else if(o===2001)d=s*u,_=-1*u;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ui=new se,In=new wt,Bh=new se(0,0,0),Eh=new se(1,1,1),ai=new se,tr=new se,xn=new se,wa=new wt,Ia=new Gn;class Rn{constructor(e=0,t=0,n=0,i=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],f=i[6],m=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,m),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,h),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Kt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,m),this._z=Math.atan2(l,h);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-u,m),this._z=Math.atan2(-r,h);else this._y=0,this._z=Math.atan2(l,s);break;case"ZYX":if(this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(f,m),this._z=Math.atan2(l,s);else this._x=0,this._z=Math.atan2(-r,h);break;case"YZX":if(this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(o,m);break;case"XZY":if(this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,h),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,m),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return wa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ia.setFromEuler(this),this.setFromQuaternion(Ia,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class br{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var yh=0,Da=new se,Oi=new Gn,Yn=new wt,nr=new se,vs=new se,Ah=new se,Sh=new Gn,Fa=new se(1,0,0),Ra=new se(0,1,0),Ga=new se(0,0,1),La={type:"added"},bh={type:"removed"},ki={type:"childadded",child:null},ao={type:"childremoved",child:null};class vn extends wi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();let e=new se,t=new Rn,n=new Gn,i=new se(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wt},normalMatrix:{value:new Bt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Fa,e)}rotateY(e){return this.rotateOnAxis(Ra,e)}rotateZ(e){return this.rotateOnAxis(Ga,e)}translateOnAxis(e,t){return Da.copy(e).applyQuaternion(this.quaternion),this.position.add(Da.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fa,e)}translateY(e){return this.translateOnAxis(Ra,e)}translateZ(e){return this.translateOnAxis(Ga,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)nr.copy(e);else nr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Yn.lookAt(vs,nr,this.up);else Yn.lookAt(nr,vs,this.up);if(this.quaternion.setFromRotationMatrix(Yn),i)Yn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Oi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(La),ki.child=e,this.dispatchEvent(ki),ki.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(bh),ao.child=e,this.dispatchEvent(ao),ao.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(La),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Ah),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o)=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius};if(this.boundingBox!==null)i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}}function s(o,l){if(o[l.uuid]===void 0)o[l.uuid]=l.toJSON(e);return l.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),h=r(e.textures),c=r(e.images),u=r(e.shapes),f=r(e.skeletons),m=r(e.animations),d=r(e.nodes);if(o.length>0)n.geometries=o;if(l.length>0)n.materials=l;if(h.length>0)n.textures=h;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(f.length>0)n.skeletons=f;if(m.length>0)n.animations=m;if(d.length>0)n.nodes=d}return n.object=i,n;function r(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}vn.DEFAULT_UP=new se(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new se,Qn=new se,lo=new se,qn=new se,zi=new se,Ji=new se,Pa=new se,co=new se,ho=new se,uo=new se,fo=new Nt,po=new Nt,mo=new Nt;class Fn{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Dn.subVectors(i,t),Qn.subVectors(n,t),lo.subVectors(e,t);let r=Dn.dot(Dn),o=Dn.dot(Qn),l=Dn.dot(lo),h=Qn.dot(Qn),c=Qn.dot(lo),u=r*h-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,m=(h*l-o*c)*f,d=(r*c-o*l)*f;return s.set(1-m-d,d,m)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,qn)===null)return!1;return qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,s,r,o,l){if(this.getBarycoord(e,t,n,i,qn)===null){if(l.x=0,l.y=0,"z"in l)l.z=0;if("w"in l)l.w=0;return null}return l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(r,qn.y),l.addScaledVector(o,qn.z),l}static getInterpolatedAttribute(e,t,n,i,s,r){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(fo,s.x),r.addScaledVector(po,s.y),r.addScaledVector(mo,s.z),r}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),Qn.subVectors(e,t),Dn.cross(Qn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Dn.cross(Qn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Fn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;zi.subVectors(i,n),Ji.subVectors(s,n),co.subVectors(e,n);let l=zi.dot(co),h=Ji.dot(co);if(l<=0&&h<=0)return t.copy(n);ho.subVectors(e,i);let c=zi.dot(ho),u=Ji.dot(ho);if(c>=0&&u<=c)return t.copy(i);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(n).addScaledVector(zi,r);uo.subVectors(e,s);let m=zi.dot(uo),d=Ji.dot(uo);if(d>=0&&m<=d)return t.copy(s);let _=m*h-l*d;if(_<=0&&h>=0&&d<=0)return o=h/(h-d),t.copy(n).addScaledVector(Ji,o);let E=c*d-m*u;if(E<=0&&u-c>=0&&m-d>=0)return Pa.subVectors(s,i),o=(u-c)/(u-c+(m-d)),t.copy(i).addScaledVector(Pa,o);let v=1/(E+_+f);return r=_*v,o=f*v,t.copy(n).addScaledVector(zi,r).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},ir={h:0,s:0,l:0};function go(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class xt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=Lo(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=go(r,s,e+0.3333333333333333),this.g=go(r,s,e),this.b=go(r,s,e-0.3333333333333333)}return Dt.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Il[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Dt.fromWorkingColorSpace(rn.copy(this),e),Math.round(Kt(rn.r*255,0,255))*65536+Math.round(Kt(rn.g*255,0,255))*256+Math.round(Kt(rn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(rn.copy(this),t);let{r:n,g:i,b:s}=rn,r=Math.max(n,i,s),o=Math.min(n,i,s),l,h,c=(o+r)/2;if(o===r)l=0,h=0;else{let u=r-o;switch(h=c<=0.5?u/(r+o):u/(2-r-o),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e="srgb"){Dt.fromWorkingColorSpace(rn.copy(this),e);let{r:t,g:n,b:i}=rn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(ir);let n=ys(li.h,ir.h,t),i=ys(li.s,ir.s,t),s=ys(li.l,ir.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var rn=new xt;xt.NAMES=Il;var Ch=0;class Fs extends wi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ns extends Fs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var jn=Th();function Th(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let c=h-127;if(c<-27)i[h]=0,i[h|256]=32768,s[h]=24,s[h|256]=24;else if(c<-14)i[h]=1024>>-c-14,i[h|256]=1024>>-c-14|32768,s[h]=-c-1,s[h|256]=-c-1;else if(c<=15)i[h]=c+15<<10,i[h|256]=c+15<<10|32768,s[h]=13,s[h|256]=13;else if(c<128)i[h]=31744,i[h|256]=64512,s[h]=24,s[h|256]=24;else i[h]=31744,i[h|256]=64512,s[h]=13,s[h|256]=13}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let c=h<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[h]=c|u}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)if(h!==32)l[h]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function wh(e){if(Math.abs(e)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");e=Kt(e,-65504,65504),jn.floatView[0]=e;let t=jn.uint32View[0],n=t>>23&511;return jn.baseTable[n]+((t&8388607)>>jn.shiftTable[n])}function Ih(e){let t=e>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[t]+(e&1023)]+jn.exponentTable[t],jn.floatView[0]}var Rs={toHalfFloat:wh,fromHalfFloat:Ih},Jt=new se,sr=new Pe;class $t{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Yi(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=ln(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Yi(t,this.array);return t}setX(e,t){if(this.normalized)t=ln(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Yi(t,this.array);return t}setY(e,t){if(this.normalized)t=ln(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Yi(t,this.array);return t}setZ(e,t){if(this.normalized)t=ln(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Yi(t,this.array);return t}setW(e,t){if(this.normalized)t=ln(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=ln(t,this.array),n=ln(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),s=ln(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Uo extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Oo extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Dh=0,En=new wt,xo=new vn,Ki=new se,_n=new es,Ms=new es,Xt=new se;class Pt extends wi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((bl(e))?Oo:Uo)(e,1);else this.index=e;return this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Bt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new es;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(_n.setFromBufferAttribute(s),this.morphTargetsRelative)Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt);else this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ts;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(Ms.setFromBufferAttribute(o),this.morphTargetsRelative)Xt.addVectors(_n.min,Ms.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,Ms.max),_n.expandByPoint(Xt);else _n.expandByPoint(Ms.min),_n.expandByPoint(Ms.max)}_n.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++){if(Xt.fromBufferAttribute(o,h),l)Ki.fromBufferAttribute(e,h),Xt.add(Ki);i=Math.max(i,n.distanceToSquared(Xt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new se,l[w]=new se;let h=new se,c=new se,u=new se,f=new Pe,m=new Pe,d=new Pe,_=new se,E=new se;function v(w,ee,oe){h.fromBufferAttribute(n,w),c.fromBufferAttribute(n,ee),u.fromBufferAttribute(n,oe),f.fromBufferAttribute(s,w),m.fromBufferAttribute(s,ee),d.fromBufferAttribute(s,oe),c.sub(h),u.sub(h),m.sub(f),d.sub(f);let A=1/(m.x*d.y-d.x*m.y);if(!isFinite(A))return;_.copy(c).multiplyScalar(d.y).addScaledVector(u,-m.y).multiplyScalar(A),E.copy(u).multiplyScalar(m.x).addScaledVector(c,-d.x).multiplyScalar(A),o[w].add(_),o[ee].add(_),o[oe].add(_),l[w].add(E),l[ee].add(E),l[oe].add(E)}let x=this.groups;if(x.length===0)x=[{start:0,count:e.count}];for(let w=0,ee=x.length;w<ee;++w){let oe=x[w],{start:A,count:G}=oe;for(let re=A,me=A+G;re<me;re+=3)v(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let p=new se,S=new se,R=new se,Y=new se;function k(w){R.fromBufferAttribute(i,w),Y.copy(R);let ee=o[w];p.copy(ee),p.sub(R.multiplyScalar(R.dot(ee))).normalize(),S.crossVectors(Y,ee);let A=S.dot(l[w])<0?-1:1;r.setXYZW(w,p.x,p.y,p.z,A)}for(let w=0,ee=x.length;w<ee;++w){let oe=x[w],{start:A,count:G}=oe;for(let re=A,me=A+G;re<me;re+=3)k(e.getX(re+0)),k(e.getX(re+1)),k(e.getX(re+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let i=new se,s=new se,r=new se,o=new se,l=new se,h=new se,c=new se,u=new se;if(e)for(let f=0,m=e.count;f<m;f+=3){let d=e.getX(f+0),_=e.getX(f+1),E=e.getX(f+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,E),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,E),o.add(c),l.add(c),h.add(c),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(E,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let{array:h,itemSize:c,normalized:u}=o,f=new h.constructor(l.length*c),m=0,d=0;for(let _=0,E=l.length;_<E;_++){if(o.isInterleavedBufferAttribute)m=l[_]*o.data.stride+o.offset;else m=l[_]*c;for(let v=0;v<c;v++)f[d++]=h[m++]}return new $t(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Pt,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],h=e(l,n);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let l=this.parameters;for(let h in l)if(l[h]!==void 0)e[h]=l[h];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let m=h[u];c.push(m.toJSON(e.data))}if(c.length>0)i[l]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere={center:o.center.toArray(),radius:o.radius};return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(t))}let s=e.morphAttributes;for(let h in s){let c=[],u=s[h];for(let f=0,m=u.length;f<m;f++)c.push(u[f].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,c=r.length;h<c;h++){let u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let l=e.boundingSphere;if(l!==null)this.boundingSphere=l.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Na=new wt,Ei=new Ho,rr=new ts,Ha=new se,or=new se,ar=new se,lr=new se,_o=new se,cr=new se,Ua=new se,hr=new se;class Ot extends vn{constructor(e=new Pt,t=new ns){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){cr.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=o[l],u=s[l];if(c===0)continue;if(_o.fromBufferAttribute(u,e),r)cr.addScaledVector(_o,c);else cr.addScaledVector(_o.sub(t),c)}t.add(cr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(rr.copy(n.boundingSphere),rr.applyMatrix4(s),Ei.copy(e.ray).recast(e.near),rr.containsPoint(Ei.origin)===!1){if(Ei.intersectSphere(rr,Ha)===null)return;if(Ei.origin.distanceToSquared(Ha)>(e.far-e.near)**2)return}if(Na.copy(s).invert(),Ei.copy(e.ray).applyMatrix4(Na),n.boundingBox!==null){if(Ei.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Ei)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:f,drawRange:m}=s;if(o!==null)if(Array.isArray(r))for(let d=0,_=f.length;d<_;d++){let E=f[d],v=r[E.materialIndex],x=Math.max(E.start,m.start),p=Math.min(o.count,Math.min(E.start+E.count,m.start+m.count));for(let S=x,R=p;S<R;S+=3){let Y=o.getX(S),k=o.getX(S+1),w=o.getX(S+2);if(i=ur(this,v,e,n,h,c,u,Y,k,w),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=E.materialIndex,t.push(i)}}else{let d=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let E=d,v=_;E<v;E+=3){let x=o.getX(E),p=o.getX(E+1),S=o.getX(E+2);if(i=ur(this,r,e,n,h,c,u,x,p,S),i)i.faceIndex=Math.floor(E/3),t.push(i)}}else if(l!==void 0)if(Array.isArray(r))for(let d=0,_=f.length;d<_;d++){let E=f[d],v=r[E.materialIndex],x=Math.max(E.start,m.start),p=Math.min(l.count,Math.min(E.start+E.count,m.start+m.count));for(let S=x,R=p;S<R;S+=3){let Y=S,k=S+1,w=S+2;if(i=ur(this,v,e,n,h,c,u,Y,k,w),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=E.materialIndex,t.push(i)}}else{let d=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let E=d,v=_;E<v;E+=3){let x=E,p=E+1,S=E+2;if(i=ur(this,r,e,n,h,c,u,x,p,S),i)i.faceIndex=Math.floor(E/3),t.push(i)}}}}function Fh(e,t,n,i,s,r,o,l){let h;if(t.side===1)h=i.intersectTriangle(o,r,s,!0,l);else h=i.intersectTriangle(s,r,o,t.side===0,l);if(h===null)return null;hr.copy(l),hr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hr);if(c<n.near||c>n.far)return null;return{distance:c,point:hr.clone(),object:e}}function ur(e,t,n,i,s,r,o,l,h,c){e.getVertexPosition(l,or),e.getVertexPosition(h,ar),e.getVertexPosition(c,lr);let u=Fh(e,t,n,i,or,ar,lr,Ua);if(u){let f=new se;if(Fn.getBarycoord(Ua,or,ar,lr,f),s)u.uv=Fn.getInterpolatedAttribute(s,l,h,c,f,new Pe);if(r)u.uv1=Fn.getInterpolatedAttribute(r,l,h,c,f,new Pe);if(o){if(u.normal=Fn.getInterpolatedAttribute(o,l,h,c,f,new se),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let m={a:l,b:h,c,normal:new se,materialIndex:0};Fn.getNormal(or,ar,lr,m.normal),u.face=m,u.barycoord=f}return u}class dn extends Pt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],h=[],c=[],u=[],f=0,m=0;d("z","y","x",-1,-1,n,t,e,r,s,0),d("z","y","x",1,-1,n,t,-e,r,s,1),d("x","z","y",1,1,e,n,t,i,r,2),d("x","z","y",1,-1,e,n,-t,i,r,3),d("x","y","z",1,-1,e,t,n,i,s,4),d("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2));function d(_,E,v,x,p,S,R,Y,k,w,ee){let oe=S/k,A=R/w,G=S/2,re=R/2,me=Y/2,Me=k+1,ye=w+1,ve=0,He=0,xe=new se;for(let We=0;We<ye;We++){let qe=We*A-re;for(let Ve=0;Ve<Me;Ve++){let ht=Ve*oe-G;xe[_]=ht*x,xe[E]=qe*p,xe[v]=me,h.push(xe.x,xe.y,xe.z),xe[_]=0,xe[E]=0,xe[v]=Y>0?1:-1,c.push(xe.x,xe.y,xe.z),u.push(Ve/k),u.push(1-We/w),ve+=1}}for(let We=0;We<w;We++)for(let qe=0;qe<k;qe++){let Ve=f+qe+Me*We,ht=f+qe+Me*(We+1),we=f+(qe+1)+Me*(We+1),Je=f+(qe+1)+Me*We;l.push(Ve,ht,Je),l.push(ht,we,Je),He+=6}o.addGroup(m,He,ee),m+=He,f+=ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ji(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=ji(e[n]);for(let s in i)t[s]=i[s]}return t}function Rh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Dl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Dt.workingColorSpace}var ko={clone:ji,merge:cn},Gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends Fs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gh,this.fragmentShader=Lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Rh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class zo extends vn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ci=new se,Oa=new Pe,ka=new Pe;class jt extends zo{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Es*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Oa,ka),t.subVectors(ka,Oa)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:l,fullHeight:h}=r;s+=r.offsetX*i/l,t-=r.offsetY*n/h,i*=r.width/l,n*=r.height/h}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Vi=-90,Wi=1;class Cr extends vn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new jt(Vi,Wi,e,t);i.layers=this.layers,this.add(i);let s=new jt(Vi,Wi,e,t);s.layers=this.layers,this.add(s);let r=new jt(Vi,Wi,e,t);r.layers=this.layers,this.add(r);let o=new jt(Vi,Wi,e,t);o.layers=this.layers,this.add(o);let l=new jt(Vi,Wi,e,t);l.layers=this.layers,this.add(l);let h=new jt(Vi,Wi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,l]=t;for(let h of t)this.remove(h);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,l,h,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,f,m),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Jo extends Yt{constructor(e,t,n,i,s,r,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:301;super(e,t,n,i,s,r,o,l,h,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tr extends fn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Jo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dn(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Ot(i,s),o=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Cr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var vo=new se,Ph=new se,Nh=new Bt;class yn{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=vo.subVectors(n,t).cross(Ph.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vo),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nh.getNormalMatrix(e),i=this.coplanarPoint(vo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var yi=new ts,fr=new se;class Gs{constructor(e=new yn,t=new yn,n=new yn,i=new yn,s=new yn,r=new yn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000){let n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],l=i[3],h=i[4],c=i[5],u=i[6],f=i[7],m=i[8],d=i[9],_=i[10],E=i[11],v=i[12],x=i[13],p=i[14],S=i[15];if(n[0].setComponents(l-s,f-h,E-m,S-v).normalize(),n[1].setComponents(l+s,f+h,E+m,S+v).normalize(),n[2].setComponents(l+r,f+c,E+d,S+x).normalize(),n[3].setComponents(l-r,f-c,E-d,S-x).normalize(),n[4].setComponents(l-o,f-u,E-_,S-p).normalize(),t===2000)n[5].setComponents(l+o,f+u,E+_,S+p).normalize();else if(t===2001)n[5].setComponents(o,u,_,p).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=0.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fr.x=i.normal.x>0?e.max.x:e.min.x,fr.y=i.normal.y>0?e.max.y:e.min.y,fr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fl(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Hh(e){let t=new WeakMap;function n(l,h){let{array:c,usage:u}=l,f=c.byteLength,m=e.createBuffer();e.bindBuffer(h,m),e.bufferData(h,c,u),l.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(c instanceof Uint16Array)if(l.isFloat16BufferAttribute)d=e.HALF_FLOAT;else d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,h,c){let{array:u,updateRanges:f}=h;if(e.bindBuffer(c,l),f.length===0)e.bufferSubData(c,0,u);else{f.sort((d,_)=>d.start-_.start);let m=0;for(let d=1;d<f.length;d++){let _=f[m],E=f[d];if(E.start<=_.start+_.count+1)_.count=Math.max(_.count,E.start+E.count-_.start);else++m,f[m]=E}f.length=m+1;for(let d=0,_=f.length;d<_;d++){let E=f[d];e.bufferSubData(c,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;let h=t.get(l);if(h)e.deleteBuffer(h.buffer),t.delete(l)}function o(l,h){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,n(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:o}}class St extends Pt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,u=e/o,f=t/l,m=[],d=[],_=[],E=[];for(let v=0;v<c;v++){let x=v*f-r;for(let p=0;p<h;p++){let S=p*u-s;d.push(S,-x,0),_.push(0,0,1),E.push(p/o),E.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let p=x+h*v,S=x+h*(v+1),R=x+1+h*(v+1),Y=x+1+h*v;m.push(p,S,Y),m.push(S,R,Y)}this.setIndex(m),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.widthSegments,e.heightSegments)}}var Uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vh=`#ifdef USE_AOMAP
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
#endif`,Wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xh=`#ifdef USE_BATCHING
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
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jh=`#ifdef USE_IRIDESCENCE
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
#endif`,$h=`#ifdef USE_BUMPMAP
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
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lu=`#define PI 3.141592653589793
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
} // validated`,cu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hu=`vec3 transformedNormal = objectNormal;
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
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",gu=`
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
}`,xu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,vu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Au=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Su=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Cu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iu=`uniform bool receiveShadow;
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
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Fu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pu=`PhysicalMaterial material;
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
#endif`,Nu=`struct PhysicalMaterial {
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
}`,Hu=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`;var Ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );

	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yu=`#if defined( USE_POINTS_UV )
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
#endif`,Qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ju=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$u=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`#ifdef USE_MORPHTARGETS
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
#endif`,tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lf=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Af=`float getShadowMask() {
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
}`,Sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,If=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`#include <common>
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
}`,Wf=`#if DEPTH_PACKING == 3200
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
}`,Xf=`#define DISTANCE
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
}`,Yf=`#define DISTANCE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`uniform float scale;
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
}`,jf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,ed=`uniform vec3 diffuse;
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
}`,td=`#define LAMBERT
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
}`,nd=`#define LAMBERT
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
}`,id=`#define MATCAP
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
}`,sd=`#define MATCAP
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
}`,rd=`#define NORMAL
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
}`,od=`#define NORMAL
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
}`,ad=`#define PHONG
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
}`,ld=`#define PHONG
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
}`,cd=`#define STANDARD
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
}`,hd=`#define STANDARD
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
}`,ud=`#define TOON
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
}`,fd=`#define TOON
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
}`,dd=`uniform float size;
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#include <common>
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
}`,gd=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,_d=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Uh,alphahash_pars_fragment:Oh,alphamap_fragment:kh,alphamap_pars_fragment:zh,alphatest_fragment:Jh,alphatest_pars_fragment:Kh,aomap_fragment:Vh,aomap_pars_fragment:Wh,batching_pars_vertex:Xh,batching_vertex:Yh,begin_vertex:Qh,beginnormal_vertex:qh,bsdfs:Zh,iridescence_fragment:jh,bumpmap_pars_fragment:$h,clipping_planes_fragment:eu,clipping_planes_pars_fragment:tu,clipping_planes_pars_vertex:nu,clipping_planes_vertex:iu,color_fragment:su,color_pars_fragment:ru,color_pars_vertex:ou,color_vertex:au,common:lu,cube_uv_reflection_fragment:cu,defaultnormal_vertex:hu,displacementmap_pars_vertex:uu,displacementmap_vertex:fu,emissivemap_fragment:du,emissivemap_pars_fragment:pu,colorspace_fragment:mu,colorspace_pars_fragment:gu,envmap_fragment:xu,envmap_common_pars_fragment:_u,envmap_pars_fragment:vu,envmap_pars_vertex:Mu,envmap_physical_pars_fragment:Du,envmap_vertex:Bu,fog_vertex:Eu,fog_pars_vertex:yu,fog_fragment:Au,fog_pars_fragment:Su,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Cu,lights_lambert_fragment:Tu,lights_lambert_pars_fragment:wu,lights_pars_begin:Iu,lights_toon_fragment:Fu,lights_toon_pars_fragment:Ru,lights_phong_fragment:Gu,lights_phong_pars_fragment:Lu,lights_physical_fragment:Pu,lights_physical_pars_fragment:Nu,lights_fragment_begin:Hu,lights_fragment_maps:Uu,lights_fragment_end:Ou,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:Ku,map_fragment:Vu,map_pars_fragment:Wu,map_particle_fragment:Xu,map_particle_pars_fragment:Yu,metalnessmap_fragment:Qu,metalnessmap_pars_fragment:qu,morphinstance_vertex:Zu,morphcolor_vertex:ju,morphnormal_vertex:$u,morphtarget_pars_vertex:ef,morphtarget_vertex:tf,normal_fragment_begin:nf,normal_fragment_maps:sf,normal_pars_fragment:rf,normal_pars_vertex:of,normal_vertex:af,normalmap_pars_fragment:lf,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:uf,iridescence_pars_fragment:ff,opaque_fragment:df,packing:pf,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:xf,dithering_pars_fragment:_f,roughnessmap_fragment:vf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:Ef,shadowmap_vertex:yf,shadowmask_pars_fragment:Af,skinbase_vertex:Sf,skinning_pars_vertex:bf,skinning_vertex:Cf,skinnormal_vertex:Tf,specularmap_fragment:wf,specularmap_pars_fragment:If,tonemapping_fragment:Df,tonemapping_pars_fragment:Ff,transmission_fragment:Rf,transmission_pars_fragment:Gf,uv_pars_fragment:Lf,uv_pars_vertex:Pf,uv_vertex:Nf,worldpos_vertex:Hf,background_vert:Uf,background_frag:Of,backgroundCube_vert:kf,backgroundCube_frag:zf,cube_vert:Jf,cube_frag:Kf,depth_vert:Vf,depth_frag:Wf,distanceRGBA_vert:Xf,distanceRGBA_frag:Yf,equirect_vert:Qf,equirect_frag:qf,linedashed_vert:Zf,linedashed_frag:jf,meshbasic_vert:$f,meshbasic_frag:ed,meshlambert_vert:td,meshlambert_frag:nd,meshmatcap_vert:id,meshmatcap_frag:sd,meshnormal_vert:rd,meshnormal_frag:od,meshphong_vert:ad,meshphong_frag:ld,meshphysical_vert:cd,meshphysical_frag:hd,meshtoon_vert:ud,meshtoon_frag:fd,points_vert:dd,points_frag:pd,shadow_vert:md,shadow_frag:gd,sprite_vert:xd,sprite_frag:_d},Ze={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Pe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Un={basic:{uniforms:cn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:cn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new xt(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:cn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:cn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:cn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new xt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:cn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:cn([Ze.points,Ze.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:cn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:cn([Ze.common,Ze.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:cn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:cn([Ze.sprite,Ze.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:cn([Ze.common,Ze.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:cn([Ze.lights,Ze.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Un.physical={uniforms:cn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var dr={r:0,b:0,g:0},Ai=new Rn,vd=new wt;function Md(e,t,n,i,s,r,o){let l=new xt(0),h=r===!0?0:1,c,u,f=null,m=0,d=null;function _(p){let S=p.isScene===!0?p.background:null;if(S&&S.isTexture)S=(p.backgroundBlurriness>0?n:t).get(S);return S}function E(p){let S=!1,R=_(p);if(R===null)x(l,h);else if(R&&R.isColor)x(R,1),S=!0;let Y=e.xr.getEnvironmentBlendMode();if(Y==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(Y==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(e.autoClear||S)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(p,S){let R=_(S);if(R&&(R.isCubeTexture||R.mapping===306)){if(u===void 0)u=new Ot(new dn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:ji(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(Y,k,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u);if(Ai.copy(S.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)Ai.y*=-1,Ai.z*=-1;if(u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vd.makeRotationFromEuler(Ai)),u.material.toneMapped=Dt.getTransfer(R.colorSpace)!=="srgb",f!==R||m!==R.version||d!==e.toneMapping)u.material.needsUpdate=!0,f=R,m=R.version,d=e.toneMapping;u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)}else if(R&&R.isTexture){if(c===void 0)c=new Ot(new St(2,2),new Qt({name:"BackgroundMaterial",uniforms:ji(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(R.colorSpace)!=="srgb",R.matrixAutoUpdate===!0)R.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(R.matrix),f!==R||m!==R.version||d!==e.toneMapping)c.material.needsUpdate=!0,f=R,m=R.version,d=e.toneMapping;c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)}}function x(p,S){p.getRGB(dr,Dl(e)),i.buffers.color.setClear(dr.r,dr.g,dr.b,S,o)}return{getClearColor:function(){return l},setClearColor:function(p,S=1){l.set(p),h=S,x(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,x(l,h)},render:E,addToRenderList:v}}function Bd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function l(A,G,re,me,Me){let ye=!1,ve=f(me,re,G);if(r!==ve)r=ve,c(r.object);if(ye=d(A,me,re,Me),ye)_(A,me,re,Me);if(Me!==null)t.update(Me,e.ELEMENT_ARRAY_BUFFER);if(ye||o){if(o=!1,R(A,G,re,me),Me!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Me).buffer)}}function h(){return e.createVertexArray()}function c(A){return e.bindVertexArray(A)}function u(A){return e.deleteVertexArray(A)}function f(A,G,re){let me=re.wireframe===!0,Me=i[A.id];if(Me===void 0)Me={},i[A.id]=Me;let ye=Me[G.id];if(ye===void 0)ye={},Me[G.id]=ye;let ve=ye[me];if(ve===void 0)ve=m(h()),ye[me]=ve;return ve}function m(A){let G=[],re=[],me=[];for(let Me=0;Me<n;Me++)G[Me]=0,re[Me]=0,me[Me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:re,attributeDivisors:me,object:A,attributes:{},index:null}}function d(A,G,re,me){let Me=r.attributes,ye=G.attributes,ve=0,He=re.getAttributes();for(let xe in He)if(He[xe].location>=0){let qe=Me[xe],Ve=ye[xe];if(Ve===void 0){if(xe==="instanceMatrix"&&A.instanceMatrix)Ve=A.instanceMatrix;if(xe==="instanceColor"&&A.instanceColor)Ve=A.instanceColor}if(qe===void 0)return!0;if(qe.attribute!==Ve)return!0;if(Ve&&qe.data!==Ve.data)return!0;ve++}if(r.attributesNum!==ve)return!0;if(r.index!==me)return!0;return!1}function _(A,G,re,me){let Me={},ye=G.attributes,ve=0,He=re.getAttributes();for(let xe in He)if(He[xe].location>=0){let qe=ye[xe];if(qe===void 0){if(xe==="instanceMatrix"&&A.instanceMatrix)qe=A.instanceMatrix;if(xe==="instanceColor"&&A.instanceColor)qe=A.instanceColor}let Ve={};if(Ve.attribute=qe,qe&&qe.data)Ve.data=qe.data;Me[xe]=Ve,ve++}r.attributes=Me,r.attributesNum=ve,r.index=me}function E(){let A=r.newAttributes;for(let G=0,re=A.length;G<re;G++)A[G]=0}function v(A){x(A,0)}function x(A,G){let re=r.newAttributes,me=r.enabledAttributes,Me=r.attributeDivisors;if(re[A]=1,me[A]===0)e.enableVertexAttribArray(A),me[A]=1;if(Me[A]!==G)e.vertexAttribDivisor(A,G),Me[A]=G}function p(){let A=r.newAttributes,G=r.enabledAttributes;for(let re=0,me=G.length;re<me;re++)if(G[re]!==A[re])e.disableVertexAttribArray(re),G[re]=0}function S(A,G,re,me,Me,ye,ve){if(ve===!0)e.vertexAttribIPointer(A,G,re,Me,ye);else e.vertexAttribPointer(A,G,re,me,Me,ye)}function R(A,G,re,me){E();let Me=me.attributes,ye=re.getAttributes(),ve=G.defaultAttributeValues;for(let He in ye){let xe=ye[He];if(xe.location>=0){let We=Me[He];if(We===void 0){if(He==="instanceMatrix"&&A.instanceMatrix)We=A.instanceMatrix;if(He==="instanceColor"&&A.instanceColor)We=A.instanceColor}if(We!==void 0){let qe=We.normalized,Ve=We.itemSize,ht=t.get(We);if(ht===void 0)continue;let{buffer:we,type:Je,bytesPerElement:it}=ht,tt=Je===e.INT||Je===e.UNSIGNED_INT||We.gpuType===1013;if(We.isInterleavedBufferAttribute){let Qe=We.data,je=Qe.stride,Et=We.offset;if(Qe.isInstancedInterleavedBuffer){for(let ct=0;ct<xe.locationSize;ct++)x(xe.location+ct,Qe.meshPerAttribute);if(A.isInstancedMesh!==!0&&me._maxInstanceCount===void 0)me._maxInstanceCount=Qe.meshPerAttribute*Qe.count}else for(let ct=0;ct<xe.locationSize;ct++)v(xe.location+ct);e.bindBuffer(e.ARRAY_BUFFER,we);for(let ct=0;ct<xe.locationSize;ct++)S(xe.location+ct,Ve/xe.locationSize,Je,qe,je*it,(Et+Ve/xe.locationSize*ct)*it,tt)}else{if(We.isInstancedBufferAttribute){for(let Qe=0;Qe<xe.locationSize;Qe++)x(xe.location+Qe,We.meshPerAttribute);if(A.isInstancedMesh!==!0&&me._maxInstanceCount===void 0)me._maxInstanceCount=We.meshPerAttribute*We.count}else for(let Qe=0;Qe<xe.locationSize;Qe++)v(xe.location+Qe);e.bindBuffer(e.ARRAY_BUFFER,we);for(let Qe=0;Qe<xe.locationSize;Qe++)S(xe.location+Qe,Ve/xe.locationSize,Je,qe,Ve*it,Ve/xe.locationSize*Qe*it,tt)}}else if(ve!==void 0){let qe=ve[He];if(qe!==void 0)switch(qe.length){case 2:e.vertexAttrib2fv(xe.location,qe);break;case 3:e.vertexAttrib3fv(xe.location,qe);break;case 4:e.vertexAttrib4fv(xe.location,qe);break;default:e.vertexAttrib1fv(xe.location,qe)}}}}p()}function Y(){ee();for(let A in i){let G=i[A];for(let re in G){let me=G[re];for(let Me in me)u(me[Me].object),delete me[Me];delete G[re]}delete i[A]}}function k(A){if(i[A.id]===void 0)return;let G=i[A.id];for(let re in G){let me=G[re];for(let Me in me)u(me[Me].object),delete me[Me];delete G[re]}delete i[A.id]}function w(A){for(let G in i){let re=i[G];if(re[A.id]===void 0)continue;let me=re[A.id];for(let Me in me)u(me[Me].object),delete me[Me];delete re[A.id]}}function ee(){if(oe(),o=!0,r===s)return;r=s,c(r.object)}function oe(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:ee,resetDefaultState:oe,dispose:Y,releaseStatesOfGeometry:k,releaseStatesOfProgram:w,initAttributes:E,enableAttribute:v,disableUnusedAttributes:p}}function Ed(e,t,n){let i;function s(c){i=c}function r(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,f){if(f===0)return;e.drawArraysInstanced(i,c,u,f),n.update(u,i,f)}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let _=0;_<f;_++)d+=u[_];n.update(d,i,1)}function h(c,u,f,m){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],u[_],m[_]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,f);let _=0;for(let E=0;E<f;E++)_+=u[E];for(let E=0;E<m.length;E++)n.update(_,i,m[E])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function yd(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){if(w!==1023&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function l(w){let ee=w===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(w!==1009&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!ee)return!1;return!0}function h(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=h(c);if(u!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let f=n.logarithmicDepthBuffer===!0,m=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(m===!0){let w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),x=e.getParameter(e.MAX_VERTEX_ATTRIBS),p=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),Y=_>0,k=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:p,maxVaryings:S,maxFragmentUniforms:R,vertexTextures:Y,maxSamples:k}}function Ad(e){let t=this,n=null,i=0,s=!1,r=!1,o=new yn,l=new Bt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let d=f.length!==0||m||i!==0||s;return s=m,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){n=u(f,m,0)},this.setState=function(f,m,d){let{clippingPlanes:_,clipIntersection:E,clipShadows:v}=f,x=e.get(f);if(!s||_===null||_.length===0||r&&!v)if(r)u(null);else c();else{let p=r?0:i,S=p*4,R=x.clippingState||null;h.value=R,R=u(_,m,S,d);for(let Y=0;Y!==S;++Y)R[Y]=n[Y];x.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=p}};function c(){if(h.value!==n)h.value=n,h.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(f,m,d,_){let E=f!==null?f.length:0,v=null;if(E!==0){if(v=h.value,_!==!0||v===null){let x=d+E*4,p=m.matrixWorldInverse;if(l.getNormalMatrix(p),v===null||v.length<x)v=new Float32Array(x);for(let S=0,R=d;S!==E;++S,R+=4)o.copy(f[S]).applyMatrix4(p,l),o.normal.toArray(v,R),v[R+3]=o.constant}h.value=v,h.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,v}}function Sd(e){let t=new WeakMap;function n(o,l){if(l===303)o.mapping=301;else if(l===304)o.mapping=302;return o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===303||l===304)if(t.has(o)){let h=t.get(o).texture;return n(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new Tr(h.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}class Ls extends zo{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var Qi=4,za=[0.125,0.215,0.35,0.446,0.526,0.582],Ci=20,Mo=new Ls,Ja=new xt,Bo=null,Eo=0,yo=0,Ao=!1,bi=(1+Math.sqrt(5))/2,Xi=1/bi,Ka=[new se(-bi,Xi,0),new se(bi,Xi,0),new se(-Xi,0,bi),new se(Xi,0,bi),new se(0,bi,-Xi),new se(0,bi,Xi),new se(-1,1,-1),new se(1,1,-1),new se(-1,1,1),new se(1,1,1)];class wo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100){Bo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();if(s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0)this._blur(s,0,0,t);return this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Xa(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Wa(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bo,Eo,yo),this._renderer.xr.enabled=Ao,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===301||e.mapping===302)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Bo=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=Va(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Va(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bd(s)),this._blurMaterial=Cd(s,e,t)}return i}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,n,i){let o=new jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:u,toneMapping:f}=c;c.getClearColor(Ja),c.toneMapping=0,c.autoClear=!1;let m=new ns({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ot(new dn,m),_=!1,E=e.background;if(E){if(E.isColor)m.color.copy(E),e.background=null,_=!0}else m.color.copy(Ja),_=!0;for(let v=0;v<6;v++){let x=v%3;if(x===0)o.up.set(0,l[v],0),o.lookAt(h[v],0,0);else if(x===1)o.up.set(0,0,l[v]),o.lookAt(0,h[v],0);else o.up.set(0,l[v],0),o.lookAt(0,0,h[v]);let p=this._cubeSize;if(pr(i,x*p,v>2?p:0,p,p),c.setRenderTarget(i),_)c.render(d,o);c.render(e,o)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=f,c.autoClear=u,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Xa();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Wa();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ot(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Mo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ka[(i-s-1)%Ka.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){let l=this._renderer,h=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ot(this._lodPlanes[i],h),f=h.uniforms,m=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ci-1),_=s/d,E=isFinite(s)?1+Math.floor(c*_):Ci;if(E>Ci)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${Ci}`);let v=[],x=0;for(let k=0;k<Ci;++k){let w=k/_,ee=Math.exp(-w*w/2);if(v.push(ee),k===0)x+=ee;else if(k<E)x+=2*ee}for(let k=0;k<v.length;k++)v[k]=v[k]/x;if(f.envMap.value=e.texture,f.samples.value=E,f.weights.value=v,f.latitudinal.value=r==="latitudinal",o)f.poleAxis.value=o;let{_lodMax:p}=this;f.dTheta.value=d,f.mipInt.value=p-n;let S=this._sizeLods[i],R=3*S*(i>p-Qi?i-p+Qi:0),Y=4*(this._cubeSize-S);pr(t,R,Y,3*S,2*S),l.setRenderTarget(t),l.render(u,Mo)}}function bd(e){let t=[],n=[],i=[],s=e,r=e-Qi+1+za.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);n.push(l);let h=1/l;if(o>e-Qi)h=za[o-e+Qi-1];else if(o===0)h=0;i.push(h);let c=1/(l-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,_=6,E=3,v=2,x=1,p=new Float32Array(E*_*d),S=new Float32Array(v*_*d),R=new Float32Array(x*_*d);for(let k=0;k<d;k++){let w=k%3*2/3-1,ee=k>2?0:-1,oe=[w,ee,0,w+0.6666666666666666,ee,0,w+0.6666666666666666,ee+1,0,w,ee,0,w+0.6666666666666666,ee+1,0,w,ee+1,0];p.set(oe,E*_*k),S.set(m,v*_*k);let A=[k,k,k,k,k,k];R.set(A,x*_*k)}let Y=new Pt;if(Y.setAttribute("position",new $t(p,E)),Y.setAttribute("uv",new $t(S,v)),Y.setAttribute("faceIndex",new $t(R,x)),t.push(Y),s>Qi)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Va(e,t,n){let i=new fn(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Cd(e,t,n){let i=new Float32Array(Ci),s=new se(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wa(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xa(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ko(){return`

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
	`}function Td(e){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){let h=l.mapping,c=h===303||h===304,u=h===301||h===302;if(c||u){let f=t.get(l),m=f!==void 0?f.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m){if(n===null)n=new wo(e);return f=c?n.fromEquirectangular(l,f):n.fromCubemap(l,f),f.texture.pmremVersion=l.pmremVersion,t.set(l,f),f.texture}else if(f!==void 0)return f.texture;else{let d=l.image;if(c&&d&&d.height>0||u&&d&&s(d)){if(n===null)n=new wo(e);return f=c?n.fromEquirectangular(l):n.fromCubemap(l),f.texture.pmremVersion=l.pmremVersion,t.set(l,f),l.addEventListener("dispose",r),f.texture}else return null}}}return l}function s(l){let h=0,c=6;for(let u=0;u<c;u++)if(l[u]!==void 0)h++;return h===c}function r(l){let h=l.target;h.removeEventListener("dispose",r);let c=t.get(h);if(c!==void 0)t.delete(h),c.dispose()}function o(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function wd(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Mr("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function Id(e,t,n,i){let s={},r=new WeakMap;function o(f){let m=f.target;if(m.index!==null)t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);for(let _ in m.morphAttributes){let E=m.morphAttributes[_];for(let v=0,x=E.length;v<x;v++)t.remove(E[v])}m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);if(d)t.remove(d),r.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function l(f,m){if(s[m.id]===!0)return m;return m.addEventListener("dispose",o),s[m.id]=!0,n.memory.geometries++,m}function h(f){let m=f.attributes;for(let _ in m)t.update(m[_],e.ARRAY_BUFFER);let d=f.morphAttributes;for(let _ in d){let E=d[_];for(let v=0,x=E.length;v<x;v++)t.update(E[v],e.ARRAY_BUFFER)}}function c(f){let m=[],d=f.index,_=f.attributes.position,E=0;if(d!==null){let p=d.array;E=d.version;for(let S=0,R=p.length;S<R;S+=3){let Y=p[S+0],k=p[S+1],w=p[S+2];m.push(Y,k,k,w,w,Y)}}else if(_!==void 0){let p=_.array;E=_.version;for(let S=0,R=p.length/3-1;S<R;S+=3){let Y=S+0,k=S+1,w=S+2;m.push(Y,k,k,w,w,Y)}}else return;let v=new((bl(m))?Oo:Uo)(m,1);v.version=E;let x=r.get(f);if(x)t.remove(x);r.set(f,v)}function u(f){let m=r.get(f);if(m){let d=f.index;if(d!==null){if(m.version<d.version)c(f)}}else c(f);return r.get(f)}return{get:l,update:h,getWireframeAttribute:u}}function Dd(e,t,n){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function h(m,d){e.drawElements(i,d,r,m*o),n.update(d,i,1)}function c(m,d,_){if(_===0)return;e.drawElementsInstanced(i,d,r,m*o,_),n.update(d,i,_)}function u(m,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,_);let v=0;for(let x=0;x<_;x++)v+=d[x];n.update(v,i,1)}function f(m,d,_,E){if(_===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<m.length;x++)c(m[x]/o,d[x],E[x]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,E,0,_);let x=0;for(let p=0;p<_;p++)x+=d[p];for(let p=0;p<E.length;p++)n.update(x,i,E[p])}}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Fd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=l*(r/3);break;case e.LINES:n.lines+=l*(r/2);break;case e.LINE_STRIP:n.lines+=l*(r-1);break;case e.LINE_LOOP:n.lines+=l*r;break;case e.POINTS:n.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Rd(e,t,n){let i=new WeakMap,s=new Nt;function r(o,l,h){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,m=i.get(l);if(m===void 0||m.count!==f){let oe=function(){w.dispose(),i.delete(l),l.removeEventListener("dispose",oe)};if(m!==void 0)m.texture.dispose();let d=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],p=l.morphAttributes.color||[],S=0;if(d===!0)S=1;if(_===!0)S=2;if(E===!0)S=3;let R=l.attributes.position.count*S,Y=1;if(R>t.maxTextureSize)Y=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize;let k=new Float32Array(R*Y*4*f),w=new No(k,R,Y,f);w.type=1015,w.needsUpdate=!0;let ee=S*4;for(let A=0;A<f;A++){let G=v[A],re=x[A],me=p[A],Me=R*Y*4*A;for(let ye=0;ye<G.count;ye++){let ve=ye*ee;if(d===!0)s.fromBufferAttribute(G,ye),k[Me+ve+0]=s.x,k[Me+ve+1]=s.y,k[Me+ve+2]=s.z,k[Me+ve+3]=0;if(_===!0)s.fromBufferAttribute(re,ye),k[Me+ve+4]=s.x,k[Me+ve+5]=s.y,k[Me+ve+6]=s.z,k[Me+ve+7]=0;if(E===!0)s.fromBufferAttribute(me,ye),k[Me+ve+8]=s.x,k[Me+ve+9]=s.y,k[Me+ve+10]=s.z,k[Me+ve+11]=me.itemSize===4?s.w:1}}m={count:f,texture:w,size:new Pe(R,Y)},i.set(l,m),l.addEventListener("dispose",oe)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let d=0;for(let E=0;E<c.length;E++)d+=c[E];let _=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(e,"morphTargetBaseInfluence",_),h.getUniforms().setValue(e,"morphTargetInfluences",c)}h.getUniforms().setValue(e,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:r}}function Gd(e,t,n,i){let s=new WeakMap;function r(h){let c=i.render.frame,u=h.geometry,f=t.get(h,u);if(s.get(f)!==c)t.update(f),s.set(f,c);if(h.isInstancedMesh){if(h.hasEventListener("dispose",l)===!1)h.addEventListener("dispose",l);if(s.get(h)!==c){if(n.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null)n.update(h.instanceColor,e.ARRAY_BUFFER);s.set(h,c)}}if(h.isSkinnedMesh){let m=h.skeleton;if(s.get(m)!==c)m.update(),s.set(m,c)}return f}function o(){s=new WeakMap}function l(h){let c=h.target;if(c.removeEventListener("dispose",l),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:o}}class is extends Yt{constructor(e,t,n,i,s,r,o,l,h,c=1026){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(n===void 0&&c===1026)n=1014;if(n===void 0&&c===1027)n=1020;super(null,i,s,r,o,l,c,n,h);this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}var Rl=new Yt,Ya=new is(1,1),Gl=new No,Ll=new wl,Pl=new Jo,Qa=[],qa=[],Za=new Float32Array(16),ja=new Float32Array(9),$a=new Float32Array(4);function ss(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Qa[s];if(r===void 0)r=new Float32Array(s),Qa[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=n,e[o].toArray(r,l)}return r}function Vt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function wr(e,t){let n=qa[t];if(n===void 0)n=new Int32Array(t),qa[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ld(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Pd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2fv(this.addr,t),Wt(n,t)}}function Nd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Vt(n,t))return;e.uniform3fv(this.addr,t),Wt(n,t)}}function Hd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4fv(this.addr,t),Wt(n,t)}}function Ud(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(n,t)}else{if(Vt(n,i))return;$a.set(i),e.uniformMatrix2fv(this.addr,!1,$a),Wt(n,i)}}function Od(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(n,t)}else{if(Vt(n,i))return;ja.set(i),e.uniformMatrix3fv(this.addr,!1,ja),Wt(n,i)}}function kd(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(n,t)}else{if(Vt(n,i))return;Za.set(i),e.uniformMatrix4fv(this.addr,!1,Za),Wt(n,i)}}function zd(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Jd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2iv(this.addr,t),Wt(n,t)}}function Kd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Vt(n,t))return;e.uniform3iv(this.addr,t),Wt(n,t)}}function Vd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4iv(this.addr,t),Wt(n,t)}}function Wd(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Xd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Vt(n,t))return;e.uniform2uiv(this.addr,t),Wt(n,t)}}function Yd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Vt(n,t))return;e.uniform3uiv(this.addr,t),Wt(n,t)}}function Qd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Vt(n,t))return;e.uniform4uiv(this.addr,t),Wt(n,t)}}function qd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Ya.compareFunction=515,r=Ya;else r=Rl;n.setTexture2D(t||r,s)}function Zd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ll,s)}function jd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Pl,s)}function $d(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Gl,s)}function ep(e){switch(e){case 5126:return Ld;case 35664:return Pd;case 35665:return Nd;case 35666:return Hd;case 35674:return Ud;case 35675:return Od;case 35676:return kd;case 5124:case 35670:return zd;case 35667:case 35671:return Jd;case 35668:case 35672:return Kd;case 35669:case 35673:return Vd;case 5125:return Wd;case 36294:return Xd;case 36295:return Yd;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return qd;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return jd;case 36289:case 36303:case 36311:case 36292:return $d}}function tp(e,t){e.uniform1fv(this.addr,t)}function np(e,t){let n=ss(t,this.size,2);e.uniform2fv(this.addr,n)}function ip(e,t){let n=ss(t,this.size,3);e.uniform3fv(this.addr,n)}function sp(e,t){let n=ss(t,this.size,4);e.uniform4fv(this.addr,n)}function rp(e,t){let n=ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function op(e,t){let n=ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ap(e,t){let n=ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lp(e,t){e.uniform1iv(this.addr,t)}function cp(e,t){e.uniform2iv(this.addr,t)}function hp(e,t){e.uniform3iv(this.addr,t)}function up(e,t){e.uniform4iv(this.addr,t)}function fp(e,t){e.uniform1uiv(this.addr,t)}function dp(e,t){e.uniform2uiv(this.addr,t)}function pp(e,t){e.uniform3uiv(this.addr,t)}function mp(e,t){e.uniform4uiv(this.addr,t)}function gp(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Rl,r[o])}function xp(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Ll,r[o])}function _p(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Pl,r[o])}function vp(e,t,n){let i=this.cache,s=t.length,r=wr(n,s);if(!Vt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Gl,r[o])}function Mp(e){switch(e){case 5126:return tp;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return rp;case 35675:return op;case 35676:return ap;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return fp;case 36294:return dp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return vp}}class Nl{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ep(t.type)}}class Hl{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mp(t.type)}}class Ul{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var So=/(\w+)(\])?(\[|\.)?/g;function el(e,t){e.seq.push(t),e.map[t.id]=t}function Bp(e,t,n){let i=e.name,s=i.length;So.lastIndex=0;while(!0){let r=So.exec(i),o=So.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h)l=l|0;if(c===void 0||c==="["&&o+2===s){el(n,c===void 0?new Nl(l,e,t):new Hl(l,e,t));break}else{let f=n.map[l];if(f===void 0)f=new Ul(l),el(n,f);n=f}}}class As{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Bp(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=n[o.id];if(l.needsUpdate!==!1)o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function tl(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ep=37297,yp=0;function Ap(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}function Sp(e){let t=Dt.getPrimaries(Dt.workingColorSpace),n=Dt.getPrimaries(e),i;if(t===n)i="";else if(t==="p3"&&n==="rec709")i="LinearDisplayP3ToLinearSRGB";else if(t==="rec709"&&n==="p3")i="LinearSRGBToLinearDisplayP3";switch(e){case"srgb-linear":case"display-p3-linear":return[i,"LinearTransferOETF"];case"srgb":case"display-p3":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function nl(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Ap(e.getShaderSource(t),o)}else return s}function bp(e,t){let n=Sp(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Cp(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var mr=new se;function Tp(){Dt.getLuminanceCoefficients(mr);let e=mr.x.toFixed(4),t=mr.y.toFixed(4),n=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function wp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Ip(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Dp(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,l=1;if(r.type===e.FLOAT_MAT2)l=2;if(r.type===e.FLOAT_MAT3)l=3;if(r.type===e.FLOAT_MAT4)l=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:l}}return n}function Bs(e){return e!==""}function il(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(e){return e.replace(Fp,Gp)}var Rp=new Map;function Gp(e,t){let n=Mt[t];if(n===void 0){let i=Rp.get(t);if(i!==void 0)n=Mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return Io(n)}var Lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(e){return e.replace(Lp,Pp)}function Pp(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}function Np(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===1)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===2)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===3)t="SHADOWMAP_TYPE_VSM";return t}function Hp(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Up(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Op(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function kp(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function zp(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:l}=n,h=Np(n),c=Hp(n),u=Up(n),f=Op(n),m=kp(n),d=wp(n),_=Ip(r),E=s.createProgram(),v,x,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Bs).join(`
`),v.length>0)v+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Bs).join(`
`),x.length>0)x+=`
`}else v=[ol(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),x=[ol(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?Mt.tonemapping_pars_fragment:"",n.toneMapping!==0?Cp("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,bp("linearToOutputTexel",n.outputColorSpace),Tp(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Bs).join(`
`);if(o=Io(o),o=il(o,n),o=sl(o,n),l=Io(l),l=il(l,n),l=sl(l,n),o=rl(o),l=rl(l),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let S=p+v+o,R=p+x+l,Y=tl(s,s.VERTEX_SHADER,S),k=tl(s,s.FRAGMENT_SHADER,R);if(s.attachShader(E,Y),s.attachShader(E,k),n.index0AttributeName!==void 0)s.bindAttribLocation(E,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(E,0,"position");s.linkProgram(E);function w(G){if(e.debug.checkShaderErrors){let re=s.getProgramInfoLog(E).trim(),me=s.getShaderInfoLog(Y).trim(),Me=s.getShaderInfoLog(k).trim(),ye=!0,ve=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(ye=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,E,Y,k);else{let He=nl(s,Y,"vertex"),xe=nl(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+re+`
`+He+`
`+xe)}else if(re!=="")console.warn("THREE.WebGLProgram: Program Info Log:",re);else if(me===""||Me==="")ve=!1;if(ve)G.diagnostics={runnable:ye,programLog:re,vertexShader:{log:me,prefix:v},fragmentShader:{log:Me,prefix:x}}}s.deleteShader(Y),s.deleteShader(k),ee=new As(s,E),oe=Dp(s,E)}let ee;this.getUniforms=function(){if(ee===void 0)w(this);return ee};let oe;this.getAttributes=function(){if(oe===void 0)w(this);return oe};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(E,Ep);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yp++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=Y,this.fragmentShader=k,this}var Jp=0;class Ol{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new kl(e),t.set(e,n);return n}}class kl{constructor(e){this.id=Jp++,this.code=e,this.usedTimes=0}}function Kp(e,t,n,i,s,r,o){let l=new br,h=new Ol,c=new Set,u=[],{logarithmicDepthBuffer:f,reverseDepthBuffer:m,vertexTextures:d,precision:_}=s,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){if(c.add(A),A===0)return"uv";return`uv${A}`}function x(A,G,re,me,Me){let ye=me.fog,ve=Me.geometry,He=A.isMeshStandardMaterial?me.environment:null,xe=(A.isMeshStandardMaterial?n:t).get(A.envMap||He),We=!!xe&&xe.mapping===306?xe.image.height:null,qe=E[A.type];if(A.precision!==null){if(_=s.getMaxPrecision(A.precision),_!==A.precision)console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",_,"instead.")}let Ve=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,ht=Ve!==void 0?Ve.length:0,we=0;if(ve.morphAttributes.position!==void 0)we=1;if(ve.morphAttributes.normal!==void 0)we=2;if(ve.morphAttributes.color!==void 0)we=3;let Je,it,tt,Qe;if(qe){let O=Un[qe];Je=O.vertexShader,it=O.fragmentShader}else Je=A.vertexShader,it=A.fragmentShader,h.update(A),tt=h.getVertexShaderID(A),Qe=h.getFragmentShaderID(A);let je=e.getRenderTarget(),Et=Me.isInstancedMesh===!0,ct=Me.isBatchedMesh===!0,Re=!!A.map,ne=!!A.matcap,ke=!!xe,ue=!!A.aoMap,be=!!A.lightMap,Ke=!!A.bumpMap,at=!!A.normalMap,et=!!A.displacementMap,st=!!A.emissiveMap,ie=!!A.metalnessMap,N=!!A.roughnessMap,Ee=A.anisotropy>0,Te=A.clearcoat>0,De=A.dispersion>0,Ie=A.iridescence>0,ut=A.sheen>0,Xe=A.transmission>0,$e=Ee&&!!A.anisotropyMap,gt=Te&&!!A.clearcoatMap,Ue=Te&&!!A.clearcoatNormalMap,rt=Te&&!!A.clearcoatRoughnessMap,yt=Ie&&!!A.iridescenceMap,pt=Ie&&!!A.iridescenceThicknessMap,ot=ut&&!!A.sheenColorMap,mt=ut&&!!A.sheenRoughnessMap,lt=!!A.specularMap,bt=!!A.specularColorMap,de=!!A.specularIntensityMap,Oe=Xe&&!!A.transmissionMap,Fe=Xe&&!!A.thicknessMap,a=!!A.gradientMap,g=!!A.alphaMap,M=A.alphaTest>0,y=!!A.alphaHash,b=!!A.extensions,H=0;if(A.toneMapped){if(je===null||je.isXRRenderTarget===!0)H=e.toneMapping}let L={shaderID:qe,shaderType:A.type,shaderName:A.name,vertexShader:Je,fragmentShader:it,defines:A.defines,customVertexShaderID:tt,customFragmentShaderID:Qe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:_,batching:ct,batchingColor:ct&&Me._colorsTexture!==null,instancing:Et,instancingColor:Et&&Me.instanceColor!==null,instancingMorph:Et&&Me.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:je===null?e.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:"srgb-linear",alphaToCoverage:!!A.alphaToCoverage,map:Re,matcap:ne,envMap:ke,envMapMode:ke&&xe.mapping,envMapCubeUVHeight:We,aoMap:ue,lightMap:be,bumpMap:Ke,normalMap:at,displacementMap:d&&et,emissiveMap:st,normalMapObjectSpace:at&&A.normalMapType===1,normalMapTangentSpace:at&&A.normalMapType===0,metalnessMap:ie,roughnessMap:N,anisotropy:Ee,anisotropyMap:$e,clearcoat:Te,clearcoatMap:gt,clearcoatNormalMap:Ue,clearcoatRoughnessMap:rt,dispersion:De,iridescence:Ie,iridescenceMap:yt,iridescenceThicknessMap:pt,sheen:ut,sheenColorMap:ot,sheenRoughnessMap:mt,specularMap:lt,specularColorMap:bt,specularIntensityMap:de,transmission:Xe,transmissionMap:Oe,thicknessMap:Fe,gradientMap:a,opaque:A.transparent===!1&&A.blending===1&&A.alphaToCoverage===!1,alphaMap:g,alphaTest:M,alphaHash:y,combine:A.combine,mapUv:Re&&v(A.map.channel),aoMapUv:ue&&v(A.aoMap.channel),lightMapUv:be&&v(A.lightMap.channel),bumpMapUv:Ke&&v(A.bumpMap.channel),normalMapUv:at&&v(A.normalMap.channel),displacementMapUv:et&&v(A.displacementMap.channel),emissiveMapUv:st&&v(A.emissiveMap.channel),metalnessMapUv:ie&&v(A.metalnessMap.channel),roughnessMapUv:N&&v(A.roughnessMap.channel),anisotropyMapUv:$e&&v(A.anisotropyMap.channel),clearcoatMapUv:gt&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(A.sheenRoughnessMap.channel),specularMapUv:lt&&v(A.specularMap.channel),specularColorMapUv:bt&&v(A.specularColorMap.channel),specularIntensityMapUv:de&&v(A.specularIntensityMap.channel),transmissionMapUv:Oe&&v(A.transmissionMap.channel),thicknessMapUv:Fe&&v(A.thicknessMap.channel),alphaMapUv:g&&v(A.alphaMap.channel),vertexTangents:!!ve.attributes.tangent&&(at||Ee),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,pointsUvs:Me.isPoints===!0&&!!ve.attributes.uv&&(Re||g),fog:!!ye,useFog:A.fog===!0,fogExp2:!!ye&&ye.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:m,skinning:Me.isSkinnedMesh===!0,morphTargets:ve.morphAttributes.position!==void 0,morphNormals:ve.morphAttributes.normal!==void 0,morphColors:ve.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:we,numDirLights:G.directional.length,numPointLights:G.point.length,numSpotLights:G.spot.length,numSpotLightMaps:G.spotLightMap.length,numRectAreaLights:G.rectArea.length,numHemiLights:G.hemi.length,numDirLightShadows:G.directionalShadowMap.length,numPointLightShadows:G.pointShadowMap.length,numSpotLightShadows:G.spotShadowMap.length,numSpotLightShadowsWithMaps:G.numSpotLightShadowsWithMaps,numLightProbes:G.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&re.length>0,shadowMapType:e.shadowMap.type,toneMapping:H,decodeVideoTexture:Re&&A.map.isVideoTexture===!0&&Dt.getTransfer(A.map.colorSpace)==="srgb",premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===2,flipSided:A.side===1,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:b&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(b&&A.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L}function p(A){let G=[];if(A.shaderID)G.push(A.shaderID);else G.push(A.customVertexShaderID),G.push(A.customFragmentShaderID);if(A.defines!==void 0)for(let re in A.defines)G.push(re),G.push(A.defines[re]);if(A.isRawShaderMaterial===!1)S(G,A),R(G,A),G.push(e.outputColorSpace);return G.push(A.customProgramCacheKey),G.join()}function S(A,G){A.push(G.precision),A.push(G.outputColorSpace),A.push(G.envMapMode),A.push(G.envMapCubeUVHeight),A.push(G.mapUv),A.push(G.alphaMapUv),A.push(G.lightMapUv),A.push(G.aoMapUv),A.push(G.bumpMapUv),A.push(G.normalMapUv),A.push(G.displacementMapUv),A.push(G.emissiveMapUv),A.push(G.metalnessMapUv),A.push(G.roughnessMapUv),A.push(G.anisotropyMapUv),A.push(G.clearcoatMapUv),A.push(G.clearcoatNormalMapUv),A.push(G.clearcoatRoughnessMapUv),A.push(G.iridescenceMapUv),A.push(G.iridescenceThicknessMapUv),A.push(G.sheenColorMapUv),A.push(G.sheenRoughnessMapUv),A.push(G.specularMapUv),A.push(G.specularColorMapUv),A.push(G.specularIntensityMapUv),A.push(G.transmissionMapUv),A.push(G.thicknessMapUv),A.push(G.combine),A.push(G.fogExp2),A.push(G.sizeAttenuation),A.push(G.morphTargetsCount),A.push(G.morphAttributeCount),A.push(G.numDirLights),A.push(G.numPointLights),A.push(G.numSpotLights),A.push(G.numSpotLightMaps),A.push(G.numHemiLights),A.push(G.numRectAreaLights),A.push(G.numDirLightShadows),A.push(G.numPointLightShadows),A.push(G.numSpotLightShadows),A.push(G.numSpotLightShadowsWithMaps),A.push(G.numLightProbes),A.push(G.shadowMapType),A.push(G.toneMapping),A.push(G.numClippingPlanes),A.push(G.numClipIntersection),A.push(G.depthPacking)}function R(A,G){if(l.disableAll(),G.supportsVertexTextures)l.enable(0);if(G.instancing)l.enable(1);if(G.instancingColor)l.enable(2);if(G.instancingMorph)l.enable(3);if(G.matcap)l.enable(4);if(G.envMap)l.enable(5);if(G.normalMapObjectSpace)l.enable(6);if(G.normalMapTangentSpace)l.enable(7);if(G.clearcoat)l.enable(8);if(G.iridescence)l.enable(9);if(G.alphaTest)l.enable(10);if(G.vertexColors)l.enable(11);if(G.vertexAlphas)l.enable(12);if(G.vertexUv1s)l.enable(13);if(G.vertexUv2s)l.enable(14);if(G.vertexUv3s)l.enable(15);if(G.vertexTangents)l.enable(16);if(G.anisotropy)l.enable(17);if(G.alphaHash)l.enable(18);if(G.batching)l.enable(19);if(G.dispersion)l.enable(20);if(G.batchingColor)l.enable(21);if(A.push(l.mask),l.disableAll(),G.fog)l.enable(0);if(G.useFog)l.enable(1);if(G.flatShading)l.enable(2);if(G.logarithmicDepthBuffer)l.enable(3);if(G.reverseDepthBuffer)l.enable(4);if(G.skinning)l.enable(5);if(G.morphTargets)l.enable(6);if(G.morphNormals)l.enable(7);if(G.morphColors)l.enable(8);if(G.premultipliedAlpha)l.enable(9);if(G.shadowMapEnabled)l.enable(10);if(G.doubleSided)l.enable(11);if(G.flipSided)l.enable(12);if(G.useDepthPacking)l.enable(13);if(G.dithering)l.enable(14);if(G.transmission)l.enable(15);if(G.sheen)l.enable(16);if(G.opaque)l.enable(17);if(G.pointsUvs)l.enable(18);if(G.decodeVideoTexture)l.enable(19);if(G.alphaToCoverage)l.enable(20);A.push(l.mask)}function Y(A){let G=E[A.type],re;if(G){let me=Un[G];re=ko.clone(me.uniforms)}else re=A.uniforms;return re}function k(A,G){let re;for(let me=0,Me=u.length;me<Me;me++){let ye=u[me];if(ye.cacheKey===G){re=ye,++re.usedTimes;break}}if(re===void 0)re=new zp(e,G,A,r),u.push(re);return re}function w(A){if(--A.usedTimes===0){let G=u.indexOf(A);u[G]=u[u.length-1],u.pop(),A.destroy()}}function ee(A){h.remove(A)}function oe(){h.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:Y,acquireProgram:k,releaseProgram:w,releaseShaderCache:ee,programs:u,dispose:oe}}function Vp(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let l=e.get(o);if(l===void 0)l={},e.set(o,l);return l}function i(o){e.delete(o)}function s(o,l,h){e.get(o)[l]=h}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Wp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function al(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function ll(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(f,m,d,_,E,v){let x=e[t];if(x===void 0)x={id:f.id,object:f,geometry:m,material:d,groupOrder:_,renderOrder:f.renderOrder,z:E,group:v},e[t]=x;else x.id=f.id,x.object=f,x.geometry=m,x.material=d,x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=E,x.group=v;return t++,x}function l(f,m,d,_,E,v){let x=o(f,m,d,_,E,v);if(d.transmission>0)i.push(x);else if(d.transparent===!0)s.push(x);else n.push(x)}function h(f,m,d,_,E,v){let x=o(f,m,d,_,E,v);if(d.transmission>0)i.unshift(x);else if(d.transparent===!0)s.unshift(x);else n.unshift(x)}function c(f,m){if(n.length>1)n.sort(f||Wp);if(i.length>1)i.sort(m||al);if(s.length>1)s.sort(m||al)}function u(){for(let f=t,m=e.length;f<m;f++){let d=e[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function Xp(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new ll,e.set(i,[o]);else if(s>=r.length)o=new ll,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Yp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new se,color:new xt};break;case"SpotLight":n={position:new se,direction:new se,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new se,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new se,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new se,halfWidth:new se,halfHeight:new se};break}return e[t.id]=n,n}}}function Qp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var qp=0;function Zp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function jp(e){let t=new Yp,n=Qp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new se);let s=new se,r=new wt,o=new wt;function l(c){let u=0,f=0,m=0;for(let oe=0;oe<9;oe++)i.probe[oe].set(0,0,0);let d=0,_=0,E=0,v=0,x=0,p=0,S=0,R=0,Y=0,k=0,w=0;c.sort(Zp);for(let oe=0,A=c.length;oe<A;oe++){let G=c[oe],{color:re,intensity:me,distance:Me}=G,ye=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)u+=re.r*me,f+=re.g*me,m+=re.b*me;else if(G.isLightProbe){for(let ve=0;ve<9;ve++)i.probe[ve].addScaledVector(G.sh.coefficients[ve],me);w++}else if(G.isDirectionalLight){let ve=t.get(G);if(ve.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let He=G.shadow,xe=n.get(G);xe.shadowIntensity=He.intensity,xe.shadowBias=He.bias,xe.shadowNormalBias=He.normalBias,xe.shadowRadius=He.radius,xe.shadowMapSize=He.mapSize,i.directionalShadow[d]=xe,i.directionalShadowMap[d]=ye,i.directionalShadowMatrix[d]=G.shadow.matrix,p++}i.directional[d]=ve,d++}else if(G.isSpotLight){let ve=t.get(G);ve.position.setFromMatrixPosition(G.matrixWorld),ve.color.copy(re).multiplyScalar(me),ve.distance=Me,ve.coneCos=Math.cos(G.angle),ve.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ve.decay=G.decay,i.spot[E]=ve;let He=G.shadow;if(G.map){if(i.spotLightMap[Y]=G.map,Y++,He.updateMatrices(G),G.castShadow)k++}if(i.spotLightMatrix[E]=He.matrix,G.castShadow){let xe=n.get(G);xe.shadowIntensity=He.intensity,xe.shadowBias=He.bias,xe.shadowNormalBias=He.normalBias,xe.shadowRadius=He.radius,xe.shadowMapSize=He.mapSize,i.spotShadow[E]=xe,i.spotShadowMap[E]=ye,R++}E++}else if(G.isRectAreaLight){let ve=t.get(G);ve.color.copy(re).multiplyScalar(me),ve.halfWidth.set(G.width*0.5,0,0),ve.halfHeight.set(0,G.height*0.5,0),i.rectArea[v]=ve,v++}else if(G.isPointLight){let ve=t.get(G);if(ve.color.copy(G.color).multiplyScalar(G.intensity),ve.distance=G.distance,ve.decay=G.decay,G.castShadow){let He=G.shadow,xe=n.get(G);xe.shadowIntensity=He.intensity,xe.shadowBias=He.bias,xe.shadowNormalBias=He.normalBias,xe.shadowRadius=He.radius,xe.shadowMapSize=He.mapSize,xe.shadowCameraNear=He.camera.near,xe.shadowCameraFar=He.camera.far,i.pointShadow[_]=xe,i.pointShadowMap[_]=ye,i.pointShadowMatrix[_]=G.shadow.matrix,S++}i.point[_]=ve,_++}else if(G.isHemisphereLight){let ve=t.get(G);ve.skyColor.copy(G.color).multiplyScalar(me),ve.groundColor.copy(G.groundColor).multiplyScalar(me),i.hemi[x]=ve,x++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2;else i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=m;let ee=i.hash;if(ee.directionalLength!==d||ee.pointLength!==_||ee.spotLength!==E||ee.rectAreaLength!==v||ee.hemiLength!==x||ee.numDirectionalShadows!==p||ee.numPointShadows!==S||ee.numSpotShadows!==R||ee.numSpotMaps!==Y||ee.numLightProbes!==w)i.directional.length=d,i.spot.length=E,i.rectArea.length=v,i.point.length=_,i.hemi.length=x,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=p,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=R+Y-k,i.spotLightMap.length=Y,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=w,ee.directionalLength=d,ee.pointLength=_,ee.spotLength=E,ee.rectAreaLength=v,ee.hemiLength=x,ee.numDirectionalShadows=p,ee.numPointShadows=S,ee.numSpotShadows=R,ee.numSpotMaps=Y,ee.numLightProbes=w,i.version=qp++}function h(c,u){let f=0,m=0,d=0,_=0,E=0,v=u.matrixWorldInverse;for(let x=0,p=c.length;x<p;x++){let S=c[x];if(S.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(v),f++}else if(S.isSpotLight){let R=i.spot[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(v),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(v),d++}else if(S.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(v),o.identity(),r.copy(S.matrixWorld),r.premultiply(v),o.extractRotation(r),R.halfWidth.set(S.width*0.5,0,0),R.halfHeight.set(0,S.height*0.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(v),m++}else if(S.isHemisphereLight){let R=i.hemi[E];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(v),E++}}}return{setup:l,setupView:h,state:i}}function cl(e){let t=new jp(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function l(){t.setup(n)}function h(u){t.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function $p(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),l;if(o===void 0)l=new cl(e),t.set(s,[l]);else if(r>=o.length)l=new cl(e),o.push(l);else l=o[r];return l}function i(){t=new WeakMap}return{get:n,dispose:i}}class Ps extends Fs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zl extends Fs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`;function n0(e,t,n){let i=new Gs,s=new Pe,r=new Pe,o=new Nt,l=new Ps({depthPacking:3201}),h=new zl,c={},u=n.maxTextureSize,f={[0]:1,[1]:0,[2]:2},m=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let _=new Pt;_.setAttribute("position",new $t(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let E=new Ot(_,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(k,w,ee){if(v.enabled===!1)return;if(v.autoUpdate===!1&&v.needsUpdate===!1)return;if(k.length===0)return;let oe=e.getRenderTarget(),A=e.getActiveCubeFace(),G=e.getActiveMipmapLevel(),re=e.state;re.setBlending(0),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);let me=x!==3&&this.type===3,Me=x===3&&this.type!==3;for(let ye=0,ve=k.length;ye<ve;ye++){let He=k[ye],xe=He.shadow;if(xe===void 0){console.warn("THREE.WebGLShadowMap:",He,"has no shadow.");continue}if(xe.autoUpdate===!1&&xe.needsUpdate===!1)continue;s.copy(xe.mapSize);let We=xe.getFrameExtents();if(s.multiply(We),r.copy(xe.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/We.x),s.x=r.x*We.x,xe.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/We.y),s.y=r.y*We.y,xe.mapSize.y=r.y}if(xe.map===null||me===!0||Me===!0){let Ve=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(xe.map!==null)xe.map.dispose();xe.map=new fn(s.x,s.y,Ve),xe.map.texture.name=He.name+".shadowMap",xe.camera.updateProjectionMatrix()}e.setRenderTarget(xe.map),e.clear();let qe=xe.getViewportCount();for(let Ve=0;Ve<qe;Ve++){let ht=xe.getViewport(Ve);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),re.viewport(o),xe.updateMatrices(He,Ve),i=xe.getFrustum(),R(w,ee,xe.camera,He,this.type)}if(xe.isPointLightShadow!==!0&&this.type===3)p(xe,ee);xe.needsUpdate=!1}x=this.type,v.needsUpdate=!1,e.setRenderTarget(oe,A,G)};function p(k,w){let ee=t.update(E);if(m.defines.VSM_SAMPLES!==k.blurSamples)m.defines.VSM_SAMPLES=k.blurSamples,d.defines.VSM_SAMPLES=k.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new fn(s.x,s.y);m.uniforms.shadow_pass.value=k.map.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,e.setRenderTarget(k.mapPass),e.clear(),e.renderBufferDirect(w,null,ee,m,E,null),d.uniforms.shadow_pass.value=k.mapPass.texture,d.uniforms.resolution.value=k.mapSize,d.uniforms.radius.value=k.radius,e.setRenderTarget(k.map),e.clear(),e.renderBufferDirect(w,null,ee,d,E,null)}function S(k,w,ee,oe){let A=null,G=ee.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(G!==void 0)A=G;else if(A=ee.isPointLight===!0?h:l,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let re=A.uuid,me=w.uuid,Me=c[re];if(Me===void 0)Me={},c[re]=Me;let ye=Me[me];if(ye===void 0)ye=A.clone(),Me[me]=ye,w.addEventListener("dispose",Y);A=ye}if(A.visible=w.visible,A.wireframe=w.wireframe,oe===3)A.side=w.shadowSide!==null?w.shadowSide:w.side;else A.side=w.shadowSide!==null?w.shadowSide:f[w.side];if(A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,ee.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let re=e.properties.get(A);re.light=ee}return A}function R(k,w,ee,oe,A){if(k.visible===!1)return;if(k.layers.test(w.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&A===3)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,k.matrixWorld);let me=t.update(k),Me=k.material;if(Array.isArray(Me)){let ye=me.groups;for(let ve=0,He=ye.length;ve<He;ve++){let xe=ye[ve],We=Me[xe.materialIndex];if(We&&We.visible){let qe=S(k,We,oe,A);k.onBeforeShadow(e,k,w,ee,me,qe,xe),e.renderBufferDirect(ee,null,me,qe,k,xe),k.onAfterShadow(e,k,w,ee,me,qe,xe)}}}else if(Me.visible){let ye=S(k,Me,oe,A);k.onBeforeShadow(e,k,w,ee,me,ye,null),e.renderBufferDirect(ee,null,me,ye,k,null),k.onAfterShadow(e,k,w,ee,me,ye,null)}}}let re=k.children;for(let me=0,Me=re.length;me<Me;me++)R(re[me],w,ee,oe,A)}function Y(k){k.target.removeEventListener("dispose",Y);for(let ee in c){let oe=c[ee],A=k.target.uuid;if(A in oe)oe[A].dispose(),delete oe[A]}}}var i0={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function s0(e){function t(){let de=!1,Oe=new Nt,Fe=null,a=new Nt(0,0,0,0);return{setMask:function(g){if(Fe!==g&&!de)e.colorMask(g,g,g,g),Fe=g},setLocked:function(g){de=g},setClear:function(g,M,y,b,H){if(H===!0)g*=b,M*=b,y*=b;if(Oe.set(g,M,y,b),a.equals(Oe)===!1)e.clearColor(g,M,y,b),a.copy(Oe)},reset:function(){de=!1,Fe=null,a.set(-1,0,0,0)}}}function n(){let de=!1,Oe=!1,Fe=null,a=null,g=null;return{setReversed:function(M){Oe=M},setTest:function(M){if(M)tt(e.DEPTH_TEST);else Qe(e.DEPTH_TEST)},setMask:function(M){if(Fe!==M&&!de)e.depthMask(M),Fe=M},setFunc:function(M){if(Oe)M=i0[M];if(a!==M){switch(M){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=M}},setLocked:function(M){de=M},setClear:function(M){if(g!==M)e.clearDepth(M),g=M},reset:function(){de=!1,Fe=null,a=null,g=null}}}function i(){let de=!1,Oe=null,Fe=null,a=null,g=null,M=null,y=null,b=null,H=null;return{setTest:function(L){if(!de)if(L)tt(e.STENCIL_TEST);else Qe(e.STENCIL_TEST)},setMask:function(L){if(Oe!==L&&!de)e.stencilMask(L),Oe=L},setFunc:function(L,O,W){if(Fe!==L||a!==O||g!==W)e.stencilFunc(L,O,W),Fe=L,a=O,g=W},setOp:function(L,O,W){if(M!==L||y!==O||b!==W)e.stencilOp(L,O,W),M=L,y=O,b=W},setLocked:function(L){de=L},setClear:function(L){if(H!==L)e.clearStencil(L),H=L},reset:function(){de=!1,Oe=null,Fe=null,a=null,g=null,M=null,y=null,b=null,H=null}}}let s=new t,r=new n,o=new i,l=new WeakMap,h=new WeakMap,c={},u={},f=new WeakMap,m=[],d=null,_=!1,E=null,v=null,x=null,p=null,S=null,R=null,Y=null,k=new xt(0,0,0),w=0,ee=!1,oe=null,A=null,G=null,re=null,me=null,Me=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,ve=0,He=e.getParameter(e.VERSION);if(He.indexOf("WebGL")!==-1)ve=parseFloat(/^WebGL (\d)/.exec(He)[1]),ye=ve>=1;else if(He.indexOf("OpenGL ES")!==-1)ve=parseFloat(/^OpenGL ES (\d)/.exec(He)[1]),ye=ve>=2;let xe=null,We={},qe=e.getParameter(e.SCISSOR_BOX),Ve=e.getParameter(e.VIEWPORT),ht=new Nt().fromArray(qe),we=new Nt().fromArray(Ve);function Je(de,Oe,Fe,a){let g=new Uint8Array(4),M=e.createTexture();e.bindTexture(de,M),e.texParameteri(de,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(de,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let y=0;y<Fe;y++)if(de===e.TEXTURE_3D||de===e.TEXTURE_2D_ARRAY)e.texImage3D(Oe,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,g);else e.texImage2D(Oe+y,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,g);return M}let it={};it[e.TEXTURE_2D]=Je(e.TEXTURE_2D,e.TEXTURE_2D,1),it[e.TEXTURE_CUBE_MAP]=Je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[e.TEXTURE_2D_ARRAY]=Je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),it[e.TEXTURE_3D]=Je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),tt(e.DEPTH_TEST),r.setFunc(3),be(!1),Ke(1),tt(e.CULL_FACE),ke(0);function tt(de){if(c[de]!==!0)e.enable(de),c[de]=!0}function Qe(de){if(c[de]!==!1)e.disable(de),c[de]=!1}function je(de,Oe){if(u[de]!==Oe){if(e.bindFramebuffer(de,Oe),u[de]=Oe,de===e.DRAW_FRAMEBUFFER)u[e.FRAMEBUFFER]=Oe;if(de===e.FRAMEBUFFER)u[e.DRAW_FRAMEBUFFER]=Oe;return!0}return!1}function Et(de,Oe){let Fe=m,a=!1;if(de){if(Fe=f.get(Oe),Fe===void 0)Fe=[],f.set(Oe,Fe);let g=de.textures;if(Fe.length!==g.length||Fe[0]!==e.COLOR_ATTACHMENT0){for(let M=0,y=g.length;M<y;M++)Fe[M]=e.COLOR_ATTACHMENT0+M;Fe.length=g.length,a=!0}}else if(Fe[0]!==e.BACK)Fe[0]=e.BACK,a=!0;if(a)e.drawBuffers(Fe)}function ct(de){if(d!==de)return e.useProgram(de),d=de,!0;return!1}let Re={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};Re[103]=e.MIN,Re[104]=e.MAX;let ne={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function ke(de,Oe,Fe,a,g,M,y,b,H,L){if(de===0){if(_===!0)Qe(e.BLEND),_=!1;return}if(_===!1)tt(e.BLEND),_=!0;if(de!==5){if(de!==E||L!==ee){if(v!==100||S!==100)e.blendEquation(e.FUNC_ADD),v=100,S=100;if(L)switch(de){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",de);break}else switch(de){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",de);break}x=null,p=null,R=null,Y=null,k.set(0,0,0),w=0,E=de,ee=L}return}if(g=g||Oe,M=M||Fe,y=y||a,Oe!==v||g!==S)e.blendEquationSeparate(Re[Oe],Re[g]),v=Oe,S=g;if(Fe!==x||a!==p||M!==R||y!==Y)e.blendFuncSeparate(ne[Fe],ne[a],ne[M],ne[y]),x=Fe,p=a,R=M,Y=y;if(b.equals(k)===!1||H!==w)e.blendColor(b.r,b.g,b.b,H),k.copy(b),w=H;E=de,ee=!1}function ue(de,Oe){de.side===2?Qe(e.CULL_FACE):tt(e.CULL_FACE);let Fe=de.side===1;if(Oe)Fe=!Fe;be(Fe),de.blending===1&&de.transparent===!1?ke(0):ke(de.blending,de.blendEquation,de.blendSrc,de.blendDst,de.blendEquationAlpha,de.blendSrcAlpha,de.blendDstAlpha,de.blendColor,de.blendAlpha,de.premultipliedAlpha),r.setFunc(de.depthFunc),r.setTest(de.depthTest),r.setMask(de.depthWrite),s.setMask(de.colorWrite);let a=de.stencilWrite;if(o.setTest(a),a)o.setMask(de.stencilWriteMask),o.setFunc(de.stencilFunc,de.stencilRef,de.stencilFuncMask),o.setOp(de.stencilFail,de.stencilZFail,de.stencilZPass);et(de.polygonOffset,de.polygonOffsetFactor,de.polygonOffsetUnits),de.alphaToCoverage===!0?tt(e.SAMPLE_ALPHA_TO_COVERAGE):Qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(de){if(oe!==de){if(de)e.frontFace(e.CW);else e.frontFace(e.CCW);oe=de}}function Ke(de){if(de!==0){if(tt(e.CULL_FACE),de!==A)if(de===1)e.cullFace(e.BACK);else if(de===2)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Qe(e.CULL_FACE);A=de}function at(de){if(de!==G){if(ye)e.lineWidth(de);G=de}}function et(de,Oe,Fe){if(de){if(tt(e.POLYGON_OFFSET_FILL),re!==Oe||me!==Fe)e.polygonOffset(Oe,Fe),re=Oe,me=Fe}else Qe(e.POLYGON_OFFSET_FILL)}function st(de){if(de)tt(e.SCISSOR_TEST);else Qe(e.SCISSOR_TEST)}function ie(de){if(de===void 0)de=e.TEXTURE0+Me-1;if(xe!==de)e.activeTexture(de),xe=de}function N(de,Oe,Fe){if(Fe===void 0)if(xe===null)Fe=e.TEXTURE0+Me-1;else Fe=xe;let a=We[Fe];if(a===void 0)a={type:void 0,texture:void 0},We[Fe]=a;if(a.type!==de||a.texture!==Oe){if(xe!==Fe)e.activeTexture(Fe),xe=Fe;e.bindTexture(de,Oe||it[de]),a.type=de,a.texture=Oe}}function Ee(){let de=We[xe];if(de!==void 0&&de.type!==void 0)e.bindTexture(de.type,null),de.type=void 0,de.texture=void 0}function Te(){try{e.compressedTexImage2D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function De(){try{e.compressedTexImage3D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function Ie(){try{e.texSubImage2D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function ut(){try{e.texSubImage3D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function Xe(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function $e(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function gt(){try{e.texStorage2D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function Ue(){try{e.texStorage3D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function rt(){try{e.texImage2D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function yt(){try{e.texImage3D.apply(e,arguments)}catch(de){console.error("THREE.WebGLState:",de)}}function pt(de){if(ht.equals(de)===!1)e.scissor(de.x,de.y,de.z,de.w),ht.copy(de)}function ot(de){if(we.equals(de)===!1)e.viewport(de.x,de.y,de.z,de.w),we.copy(de)}function mt(de,Oe){let Fe=h.get(Oe);if(Fe===void 0)Fe=new WeakMap,h.set(Oe,Fe);let a=Fe.get(de);if(a===void 0)a=e.getUniformBlockIndex(Oe,de.name),Fe.set(de,a)}function lt(de,Oe){let a=h.get(Oe).get(de);if(l.get(Oe)!==a)e.uniformBlockBinding(Oe,a,de.__bindingPointIndex),l.set(Oe,a)}function bt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},xe=null,We={},u={},f=new WeakMap,m=[],d=null,_=!1,E=null,v=null,x=null,p=null,S=null,R=null,Y=null,k=new xt(0,0,0),w=0,ee=!1,oe=null,A=null,G=null,re=null,me=null,ht.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:tt,disable:Qe,bindFramebuffer:je,drawBuffers:Et,useProgram:ct,setBlending:ke,setMaterial:ue,setFlipSided:be,setCullFace:Ke,setLineWidth:at,setPolygonOffset:et,setScissorTest:st,activeTexture:ie,bindTexture:N,unbindTexture:Ee,compressedTexImage2D:Te,compressedTexImage3D:De,texImage2D:rt,texImage3D:yt,updateUBOMapping:mt,uniformBlockBinding:lt,texStorage2D:gt,texStorage3D:Ue,texSubImage2D:Ie,texSubImage3D:ut,compressedTexSubImage2D:Xe,compressedTexSubImage3D:$e,scissor:pt,viewport:ot,reset:bt}}function hl(e,t,n,i){let s=r0(i);switch(n){case 1021:return e*t;case 1024:return e*t;case 1025:return e*t*2;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function r0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}function o0(e,t,n,i,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,f,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(ie){}function _(ie,N){return d?new OffscreenCanvas(ie,N):Er("canvas")}function E(ie,N,Ee){let Te=1,De=st(ie);if(De.width>Ee||De.height>Ee)Te=Ee/Math.max(De.width,De.height);if(Te<1)if(typeof HTMLImageElement<"u"&&ie instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ie instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ie instanceof ImageBitmap||typeof VideoFrame<"u"&&ie instanceof VideoFrame){let Ie=Math.floor(Te*De.width),ut=Math.floor(Te*De.height);if(f===void 0)f=_(Ie,ut);let Xe=N?_(Ie,ut):f;return Xe.width=Ie,Xe.height=ut,Xe.getContext("2d").drawImage(ie,0,0,Ie,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+De.width+"x"+De.height+") to ("+Ie+"x"+ut+")."),Xe}else{if("data"in ie)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+De.width+"x"+De.height+").");return ie}return ie}function v(ie){return ie.generateMipmaps&&ie.minFilter!==1003&&ie.minFilter!==1006}function x(ie){e.generateMipmap(ie)}function p(ie,N,Ee,Te,De=!1){if(ie!==null){if(e[ie]!==void 0)return e[ie];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+ie+"'")}let Ie=N;if(N===e.RED){if(Ee===e.FLOAT)Ie=e.R32F;if(Ee===e.HALF_FLOAT)Ie=e.R16F;if(Ee===e.UNSIGNED_BYTE)Ie=e.R8}if(N===e.RED_INTEGER){if(Ee===e.UNSIGNED_BYTE)Ie=e.R8UI;if(Ee===e.UNSIGNED_SHORT)Ie=e.R16UI;if(Ee===e.UNSIGNED_INT)Ie=e.R32UI;if(Ee===e.BYTE)Ie=e.R8I;if(Ee===e.SHORT)Ie=e.R16I;if(Ee===e.INT)Ie=e.R32I}if(N===e.RG){if(Ee===e.FLOAT)Ie=e.RG32F;if(Ee===e.HALF_FLOAT)Ie=e.RG16F;if(Ee===e.UNSIGNED_BYTE)Ie=e.RG8}if(N===e.RG_INTEGER){if(Ee===e.UNSIGNED_BYTE)Ie=e.RG8UI;if(Ee===e.UNSIGNED_SHORT)Ie=e.RG16UI;if(Ee===e.UNSIGNED_INT)Ie=e.RG32UI;if(Ee===e.BYTE)Ie=e.RG8I;if(Ee===e.SHORT)Ie=e.RG16I;if(Ee===e.INT)Ie=e.RG32I}if(N===e.RGB_INTEGER){if(Ee===e.UNSIGNED_BYTE)Ie=e.RGB8UI;if(Ee===e.UNSIGNED_SHORT)Ie=e.RGB16UI;if(Ee===e.UNSIGNED_INT)Ie=e.RGB32UI;if(Ee===e.BYTE)Ie=e.RGB8I;if(Ee===e.SHORT)Ie=e.RGB16I;if(Ee===e.INT)Ie=e.RGB32I}if(N===e.RGBA_INTEGER){if(Ee===e.UNSIGNED_BYTE)Ie=e.RGBA8UI;if(Ee===e.UNSIGNED_SHORT)Ie=e.RGBA16UI;if(Ee===e.UNSIGNED_INT)Ie=e.RGBA32UI;if(Ee===e.BYTE)Ie=e.RGBA8I;if(Ee===e.SHORT)Ie=e.RGBA16I;if(Ee===e.INT)Ie=e.RGBA32I}if(N===e.RGB){if(Ee===e.UNSIGNED_INT_5_9_9_9_REV)Ie=e.RGB9_E5}if(N===e.RGBA){let ut=De?"linear":Dt.getTransfer(Te);if(Ee===e.FLOAT)Ie=e.RGBA32F;if(Ee===e.HALF_FLOAT)Ie=e.RGBA16F;if(Ee===e.UNSIGNED_BYTE)Ie=ut==="srgb"?e.SRGB8_ALPHA8:e.RGBA8;if(Ee===e.UNSIGNED_SHORT_4_4_4_4)Ie=e.RGBA4;if(Ee===e.UNSIGNED_SHORT_5_5_5_1)Ie=e.RGB5_A1}if(Ie===e.R16F||Ie===e.R32F||Ie===e.RG16F||Ie===e.RG32F||Ie===e.RGBA16F||Ie===e.RGBA32F)t.get("EXT_color_buffer_float");return Ie}function S(ie,N){let Ee;if(ie){if(N===null||N===1014||N===1020)Ee=e.DEPTH24_STENCIL8;else if(N===1015)Ee=e.DEPTH32F_STENCIL8;else if(N===1012)Ee=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(N===null||N===1014||N===1020)Ee=e.DEPTH_COMPONENT24;else if(N===1015)Ee=e.DEPTH_COMPONENT32F;else if(N===1012)Ee=e.DEPTH_COMPONENT16;return Ee}function R(ie,N){if(v(ie)===!0||ie.isFramebufferTexture&&ie.minFilter!==1003&&ie.minFilter!==1006)return Math.log2(Math.max(N.width,N.height))+1;else if(ie.mipmaps!==void 0&&ie.mipmaps.length>0)return ie.mipmaps.length;else if(ie.isCompressedTexture&&Array.isArray(ie.image))return N.mipmaps.length;else return 1}function Y(ie){let N=ie.target;if(N.removeEventListener("dispose",Y),w(N),N.isVideoTexture)u.delete(N)}function k(ie){let N=ie.target;N.removeEventListener("dispose",k),oe(N)}function w(ie){let N=i.get(ie);if(N.__webglInit===void 0)return;let Ee=ie.source,Te=m.get(Ee);if(Te){let De=Te[N.__cacheKey];if(De.usedTimes--,De.usedTimes===0)ee(ie);if(Object.keys(Te).length===0)m.delete(Ee)}i.remove(ie)}function ee(ie){let N=i.get(ie);e.deleteTexture(N.__webglTexture);let Ee=ie.source,Te=m.get(Ee);delete Te[N.__cacheKey],o.memory.textures--}function oe(ie){let N=i.get(ie);if(ie.depthTexture)ie.depthTexture.dispose();if(ie.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(N.__webglFramebuffer[Te]))for(let De=0;De<N.__webglFramebuffer[Te].length;De++)e.deleteFramebuffer(N.__webglFramebuffer[Te][De]);else e.deleteFramebuffer(N.__webglFramebuffer[Te]);if(N.__webglDepthbuffer)e.deleteRenderbuffer(N.__webglDepthbuffer[Te])}else{if(Array.isArray(N.__webglFramebuffer))for(let Te=0;Te<N.__webglFramebuffer.length;Te++)e.deleteFramebuffer(N.__webglFramebuffer[Te]);else e.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer)e.deleteRenderbuffer(N.__webglDepthbuffer);if(N.__webglMultisampledFramebuffer)e.deleteFramebuffer(N.__webglMultisampledFramebuffer);if(N.__webglColorRenderbuffer){for(let Te=0;Te<N.__webglColorRenderbuffer.length;Te++)if(N.__webglColorRenderbuffer[Te])e.deleteRenderbuffer(N.__webglColorRenderbuffer[Te])}if(N.__webglDepthRenderbuffer)e.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let Ee=ie.textures;for(let Te=0,De=Ee.length;Te<De;Te++){let Ie=i.get(Ee[Te]);if(Ie.__webglTexture)e.deleteTexture(Ie.__webglTexture),o.memory.textures--;i.remove(Ee[Te])}i.remove(ie)}let A=0;function G(){A=0}function re(){let ie=A;if(ie>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+ie+" texture units while this GPU supports only "+s.maxTextures);return A+=1,ie}function me(ie){let N=[];return N.push(ie.wrapS),N.push(ie.wrapT),N.push(ie.wrapR||0),N.push(ie.magFilter),N.push(ie.minFilter),N.push(ie.anisotropy),N.push(ie.internalFormat),N.push(ie.format),N.push(ie.type),N.push(ie.generateMipmaps),N.push(ie.premultiplyAlpha),N.push(ie.flipY),N.push(ie.unpackAlignment),N.push(ie.colorSpace),N.join()}function Me(ie,N){let Ee=i.get(ie);if(ie.isVideoTexture)at(ie);if(ie.isRenderTargetTexture===!1&&ie.version>0&&Ee.__version!==ie.version){let Te=ie.image;if(Te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{we(Ee,ie,N);return}}n.bindTexture(e.TEXTURE_2D,Ee.__webglTexture,e.TEXTURE0+N)}function ye(ie,N){let Ee=i.get(ie);if(ie.version>0&&Ee.__version!==ie.version){we(Ee,ie,N);return}n.bindTexture(e.TEXTURE_2D_ARRAY,Ee.__webglTexture,e.TEXTURE0+N)}function ve(ie,N){let Ee=i.get(ie);if(ie.version>0&&Ee.__version!==ie.version){we(Ee,ie,N);return}n.bindTexture(e.TEXTURE_3D,Ee.__webglTexture,e.TEXTURE0+N)}function He(ie,N){let Ee=i.get(ie);if(ie.version>0&&Ee.__version!==ie.version){Je(Ee,ie,N);return}n.bindTexture(e.TEXTURE_CUBE_MAP,Ee.__webglTexture,e.TEXTURE0+N)}let xe={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},We={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},qe={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function Ve(ie,N){if(N.type===1015&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===1006||N.magFilter===1007||N.magFilter===1005||N.magFilter===1008||N.minFilter===1006||N.minFilter===1007||N.minFilter===1005||N.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(ie,e.TEXTURE_WRAP_S,xe[N.wrapS]),e.texParameteri(ie,e.TEXTURE_WRAP_T,xe[N.wrapT]),ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)e.texParameteri(ie,e.TEXTURE_WRAP_R,xe[N.wrapR]);if(e.texParameteri(ie,e.TEXTURE_MAG_FILTER,We[N.magFilter]),e.texParameteri(ie,e.TEXTURE_MIN_FILTER,We[N.minFilter]),N.compareFunction)e.texParameteri(ie,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(ie,e.TEXTURE_COMPARE_FUNC,qe[N.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===1003)return;if(N.minFilter!==1005&&N.minFilter!==1008)return;if(N.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let Ee=t.get("EXT_texture_filter_anisotropic");e.texParameterf(ie,Ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function ht(ie,N){let Ee=!1;if(ie.__webglInit===void 0)ie.__webglInit=!0,N.addEventListener("dispose",Y);let Te=N.source,De=m.get(Te);if(De===void 0)De={},m.set(Te,De);let Ie=me(N);if(Ie!==ie.__cacheKey){if(De[Ie]===void 0)De[Ie]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,Ee=!0;De[Ie].usedTimes++;let ut=De[ie.__cacheKey];if(ut!==void 0){if(De[ie.__cacheKey].usedTimes--,ut.usedTimes===0)ee(N)}ie.__cacheKey=Ie,ie.__webglTexture=De[Ie].texture}return Ee}function we(ie,N,Ee){let Te=e.TEXTURE_2D;if(N.isDataArrayTexture||N.isCompressedArrayTexture)Te=e.TEXTURE_2D_ARRAY;if(N.isData3DTexture)Te=e.TEXTURE_3D;let De=ht(ie,N),Ie=N.source;n.bindTexture(Te,ie.__webglTexture,e.TEXTURE0+Ee);let ut=i.get(Ie);if(Ie.version!==ut.__version||De===!0){n.activeTexture(e.TEXTURE0+Ee);let Xe=Dt.getPrimaries(Dt.workingColorSpace),$e=N.colorSpace===""?null:Dt.getPrimaries(N.colorSpace),gt=N.colorSpace===""||Xe===$e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ue=E(N.image,!1,s.maxTextureSize);Ue=et(N,Ue);let rt=r.convert(N.format,N.colorSpace),yt=r.convert(N.type),pt=p(N.internalFormat,rt,yt,N.colorSpace,N.isVideoTexture);Ve(Te,N);let ot,mt=N.mipmaps,lt=N.isVideoTexture!==!0,bt=ut.__version===void 0||De===!0,de=Ie.dataReady,Oe=R(N,Ue);if(N.isDepthTexture){if(pt=S(N.format===1027,N.type),bt)if(lt)n.texStorage2D(e.TEXTURE_2D,1,pt,Ue.width,Ue.height);else n.texImage2D(e.TEXTURE_2D,0,pt,Ue.width,Ue.height,0,rt,yt,null)}else if(N.isDataTexture)if(mt.length>0){if(lt&&bt)n.texStorage2D(e.TEXTURE_2D,Oe,pt,mt[0].width,mt[0].height);for(let Fe=0,a=mt.length;Fe<a;Fe++)if(ot=mt[Fe],lt){if(de)n.texSubImage2D(e.TEXTURE_2D,Fe,0,0,ot.width,ot.height,rt,yt,ot.data)}else n.texImage2D(e.TEXTURE_2D,Fe,pt,ot.width,ot.height,0,rt,yt,ot.data);N.generateMipmaps=!1}else if(lt){if(bt)n.texStorage2D(e.TEXTURE_2D,Oe,pt,Ue.width,Ue.height);if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Ue.width,Ue.height,rt,yt,Ue.data)}else n.texImage2D(e.TEXTURE_2D,0,pt,Ue.width,Ue.height,0,rt,yt,Ue.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){if(lt&&bt)n.texStorage3D(e.TEXTURE_2D_ARRAY,Oe,pt,mt[0].width,mt[0].height,Ue.depth);for(let Fe=0,a=mt.length;Fe<a;Fe++)if(ot=mt[Fe],N.format!==1023)if(rt!==null)if(lt){if(de)if(N.layerUpdates.size>0){let g=hl(ot.width,ot.height,N.format,N.type);for(let M of N.layerUpdates){let y=ot.data.subarray(M*g/ot.data.BYTES_PER_ELEMENT,(M+1)*g/ot.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Fe,0,0,M,ot.width,ot.height,1,rt,y,0,0)}N.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Fe,0,0,0,ot.width,ot.height,Ue.depth,rt,ot.data,0,0)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Fe,pt,ot.width,ot.height,Ue.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,Fe,0,0,0,ot.width,ot.height,Ue.depth,rt,yt,ot.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,Fe,pt,ot.width,ot.height,Ue.depth,0,rt,yt,ot.data)}else{if(lt&&bt)n.texStorage2D(e.TEXTURE_2D,Oe,pt,mt[0].width,mt[0].height);for(let Fe=0,a=mt.length;Fe<a;Fe++)if(ot=mt[Fe],N.format!==1023)if(rt!==null)if(lt){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,Fe,0,0,ot.width,ot.height,rt,ot.data)}else n.compressedTexImage2D(e.TEXTURE_2D,Fe,pt,ot.width,ot.height,0,ot.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(de)n.texSubImage2D(e.TEXTURE_2D,Fe,0,0,ot.width,ot.height,rt,yt,ot.data)}else n.texImage2D(e.TEXTURE_2D,Fe,pt,ot.width,ot.height,0,rt,yt,ot.data)}else if(N.isDataArrayTexture)if(lt){if(bt)n.texStorage3D(e.TEXTURE_2D_ARRAY,Oe,pt,Ue.width,Ue.height,Ue.depth);if(de)if(N.layerUpdates.size>0){let Fe=hl(Ue.width,Ue.height,N.format,N.type);for(let a of N.layerUpdates){let g=Ue.data.subarray(a*Fe/Ue.data.BYTES_PER_ELEMENT,(a+1)*Fe/Ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,Ue.width,Ue.height,1,rt,yt,g)}N.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Ue.width,Ue.height,Ue.depth,rt,yt,Ue.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,pt,Ue.width,Ue.height,Ue.depth,0,rt,yt,Ue.data);else if(N.isData3DTexture)if(lt){if(bt)n.texStorage3D(e.TEXTURE_3D,Oe,pt,Ue.width,Ue.height,Ue.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Ue.width,Ue.height,Ue.depth,rt,yt,Ue.data)}else n.texImage3D(e.TEXTURE_3D,0,pt,Ue.width,Ue.height,Ue.depth,0,rt,yt,Ue.data);else if(N.isFramebufferTexture){if(bt)if(lt)n.texStorage2D(e.TEXTURE_2D,Oe,pt,Ue.width,Ue.height);else{let Fe=Ue.width,a=Ue.height;for(let g=0;g<Oe;g++)n.texImage2D(e.TEXTURE_2D,g,pt,Fe,a,0,rt,yt,null),Fe>>=1,a>>=1}}else if(mt.length>0){if(lt&&bt){let Fe=st(mt[0]);n.texStorage2D(e.TEXTURE_2D,Oe,pt,Fe.width,Fe.height)}for(let Fe=0,a=mt.length;Fe<a;Fe++)if(ot=mt[Fe],lt){if(de)n.texSubImage2D(e.TEXTURE_2D,Fe,0,0,rt,yt,ot)}else n.texImage2D(e.TEXTURE_2D,Fe,pt,rt,yt,ot);N.generateMipmaps=!1}else if(lt){if(bt){let Fe=st(Ue);n.texStorage2D(e.TEXTURE_2D,Oe,pt,Fe.width,Fe.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,rt,yt,Ue)}else n.texImage2D(e.TEXTURE_2D,0,pt,rt,yt,Ue);if(v(N))x(Te);if(ut.__version=Ie.version,N.onUpdate)N.onUpdate(N)}ie.__version=N.version}function Je(ie,N,Ee){if(N.image.length!==6)return;let Te=ht(ie,N),De=N.source;n.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture,e.TEXTURE0+Ee);let Ie=i.get(De);if(De.version!==Ie.__version||Te===!0){n.activeTexture(e.TEXTURE0+Ee);let ut=Dt.getPrimaries(Dt.workingColorSpace),Xe=N.colorSpace===""?null:Dt.getPrimaries(N.colorSpace),$e=N.colorSpace===""||ut===Xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let gt=N.isCompressedTexture||N.image[0].isCompressedTexture,Ue=N.image[0]&&N.image[0].isDataTexture,rt=[];for(let a=0;a<6;a++){if(!gt&&!Ue)rt[a]=E(N.image[a],!0,s.maxCubemapSize);else rt[a]=Ue?N.image[a].image:N.image[a];rt[a]=et(N,rt[a])}let yt=rt[0],pt=r.convert(N.format,N.colorSpace),ot=r.convert(N.type),mt=p(N.internalFormat,pt,ot,N.colorSpace),lt=N.isVideoTexture!==!0,bt=Ie.__version===void 0||Te===!0,de=De.dataReady,Oe=R(N,yt);Ve(e.TEXTURE_CUBE_MAP,N);let Fe;if(gt){if(lt&&bt)n.texStorage2D(e.TEXTURE_CUBE_MAP,Oe,mt,yt.width,yt.height);for(let a=0;a<6;a++){Fe=rt[a].mipmaps;for(let g=0;g<Fe.length;g++){let M=Fe[g];if(N.format!==1023)if(pt!==null)if(lt){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g,0,0,M.width,M.height,pt,M.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g,mt,M.width,M.height,0,M.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(lt){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g,0,0,M.width,M.height,pt,ot,M.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g,mt,M.width,M.height,0,pt,ot,M.data)}}}else{if(Fe=N.mipmaps,lt&&bt){if(Fe.length>0)Oe++;let a=st(rt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Oe,mt,a.width,a.height)}for(let a=0;a<6;a++)if(Ue){if(lt){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,rt[a].width,rt[a].height,pt,ot,rt[a].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,mt,rt[a].width,rt[a].height,0,pt,ot,rt[a].data);for(let g=0;g<Fe.length;g++){let y=Fe[g].image[a].image;if(lt){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g+1,0,0,y.width,y.height,pt,ot,y.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g+1,mt,y.width,y.height,0,pt,ot,y.data)}}else{if(lt){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,pt,ot,rt[a])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,mt,pt,ot,rt[a]);for(let g=0;g<Fe.length;g++){let M=Fe[g];if(lt){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g+1,0,0,pt,ot,M.image[a])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,g+1,mt,pt,ot,M.image[a])}}}if(v(N))x(e.TEXTURE_CUBE_MAP);if(Ie.__version=De.version,N.onUpdate)N.onUpdate(N)}ie.__version=N.version}function it(ie,N,Ee,Te,De,Ie){let ut=r.convert(Ee.format,Ee.colorSpace),Xe=r.convert(Ee.type),$e=p(Ee.internalFormat,ut,Xe,Ee.colorSpace);if(!i.get(N).__hasExternalTextures){let Ue=Math.max(1,N.width>>Ie),rt=Math.max(1,N.height>>Ie);if(De===e.TEXTURE_3D||De===e.TEXTURE_2D_ARRAY)n.texImage3D(De,Ie,$e,Ue,rt,N.depth,0,ut,Xe,null);else n.texImage2D(De,Ie,$e,Ue,rt,0,ut,Xe,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,ie),Ke(N))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Te,De,i.get(Ee).__webglTexture,0,be(N));else if(De===e.TEXTURE_2D||De>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&De<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Te,De,i.get(Ee).__webglTexture,Ie);n.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(ie,N,Ee){if(e.bindRenderbuffer(e.RENDERBUFFER,ie),N.depthBuffer){let Te=N.depthTexture,De=Te&&Te.isDepthTexture?Te.type:null,Ie=S(N.stencilBuffer,De),ut=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Xe=be(N);if(Ke(N))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Xe,Ie,N.width,N.height);else if(Ee)e.renderbufferStorageMultisample(e.RENDERBUFFER,Xe,Ie,N.width,N.height);else e.renderbufferStorage(e.RENDERBUFFER,Ie,N.width,N.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,ie)}else{let Te=N.textures;for(let De=0;De<Te.length;De++){let Ie=Te[De],ut=r.convert(Ie.format,Ie.colorSpace),Xe=r.convert(Ie.type),$e=p(Ie.internalFormat,ut,Xe,Ie.colorSpace),gt=be(N);if(Ee&&Ke(N)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,gt,$e,N.width,N.height);else if(Ke(N))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt,$e,N.width,N.height);else e.renderbufferStorage(e.RENDERBUFFER,$e,N.width,N.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Qe(ie,N){if(N&&N.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,ie),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");if(!i.get(N.depthTexture).__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0;Me(N.depthTexture,0);let Te=i.get(N.depthTexture).__webglTexture,De=be(N);if(N.depthTexture.format===1026)if(Ke(N))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Te,0,De);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Te,0);else if(N.depthTexture.format===1027)if(Ke(N))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Te,0,De);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Te,0);else throw Error("Unknown depthTexture format")}function je(ie){let N=i.get(ie),Ee=ie.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==ie.depthTexture){let Te=ie.depthTexture;if(N.__depthDisposeCallback)N.__depthDisposeCallback();if(Te){let De=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Te.removeEventListener("dispose",De)};Te.addEventListener("dispose",De),N.__depthDisposeCallback=De}N.__boundDepthTexture=Te}if(ie.depthTexture&&!N.__autoAllocateDepthBuffer){if(Ee)throw Error("target.depthTexture not supported in Cube render targets");Qe(N.__webglFramebuffer,ie)}else if(Ee){N.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(n.bindFramebuffer(e.FRAMEBUFFER,N.__webglFramebuffer[Te]),N.__webglDepthbuffer[Te]===void 0)N.__webglDepthbuffer[Te]=e.createRenderbuffer(),tt(N.__webglDepthbuffer[Te],ie,!1);else{let De=ie.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=N.__webglDepthbuffer[Te];e.bindRenderbuffer(e.RENDERBUFFER,Ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,De,e.RENDERBUFFER,Ie)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=e.createRenderbuffer(),tt(N.__webglDepthbuffer,ie,!1);else{let Te=ie.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,De=N.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,De),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,De)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Et(ie,N,Ee){let Te=i.get(ie);if(N!==void 0)it(Te.__webglFramebuffer,ie,ie.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(Ee!==void 0)je(ie)}function ct(ie){let N=ie.texture,Ee=i.get(ie),Te=i.get(N);ie.addEventListener("dispose",k);let De=ie.textures,Ie=ie.isWebGLCubeRenderTarget===!0,ut=De.length>1;if(!ut){if(Te.__webglTexture===void 0)Te.__webglTexture=e.createTexture();Te.__version=N.version,o.memory.textures++}if(Ie){Ee.__webglFramebuffer=[];for(let Xe=0;Xe<6;Xe++)if(N.mipmaps&&N.mipmaps.length>0){Ee.__webglFramebuffer[Xe]=[];for(let $e=0;$e<N.mipmaps.length;$e++)Ee.__webglFramebuffer[Xe][$e]=e.createFramebuffer()}else Ee.__webglFramebuffer[Xe]=e.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){Ee.__webglFramebuffer=[];for(let Xe=0;Xe<N.mipmaps.length;Xe++)Ee.__webglFramebuffer[Xe]=e.createFramebuffer()}else Ee.__webglFramebuffer=e.createFramebuffer();if(ut)for(let Xe=0,$e=De.length;Xe<$e;Xe++){let gt=i.get(De[Xe]);if(gt.__webglTexture===void 0)gt.__webglTexture=e.createTexture(),o.memory.textures++}if(ie.samples>0&&Ke(ie)===!1){Ee.__webglMultisampledFramebuffer=e.createFramebuffer(),Ee.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);for(let Xe=0;Xe<De.length;Xe++){let $e=De[Xe];Ee.__webglColorRenderbuffer[Xe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Xe]);let gt=r.convert($e.format,$e.colorSpace),Ue=r.convert($e.type),rt=p($e.internalFormat,gt,Ue,$e.colorSpace,ie.isXRRenderTarget===!0),yt=be(ie);e.renderbufferStorageMultisample(e.RENDERBUFFER,yt,rt,ie.width,ie.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xe,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Xe])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),ie.depthBuffer)Ee.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(Ee.__webglDepthRenderbuffer,ie,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ie){n.bindTexture(e.TEXTURE_CUBE_MAP,Te.__webglTexture),Ve(e.TEXTURE_CUBE_MAP,N);for(let Xe=0;Xe<6;Xe++)if(N.mipmaps&&N.mipmaps.length>0)for(let $e=0;$e<N.mipmaps.length;$e++)it(Ee.__webglFramebuffer[Xe][$e],ie,N,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,$e);else it(Ee.__webglFramebuffer[Xe],ie,N,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0);if(v(N))x(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(ut){for(let Xe=0,$e=De.length;Xe<$e;Xe++){let gt=De[Xe],Ue=i.get(gt);if(n.bindTexture(e.TEXTURE_2D,Ue.__webglTexture),Ve(e.TEXTURE_2D,gt),it(Ee.__webglFramebuffer,ie,gt,e.COLOR_ATTACHMENT0+Xe,e.TEXTURE_2D,0),v(gt))x(e.TEXTURE_2D)}n.unbindTexture()}else{let Xe=e.TEXTURE_2D;if(ie.isWebGL3DRenderTarget||ie.isWebGLArrayRenderTarget)Xe=ie.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Xe,Te.__webglTexture),Ve(Xe,N),N.mipmaps&&N.mipmaps.length>0)for(let $e=0;$e<N.mipmaps.length;$e++)it(Ee.__webglFramebuffer[$e],ie,N,e.COLOR_ATTACHMENT0,Xe,$e);else it(Ee.__webglFramebuffer,ie,N,e.COLOR_ATTACHMENT0,Xe,0);if(v(N))x(Xe);n.unbindTexture()}if(ie.depthBuffer)je(ie)}function Re(ie){let N=ie.textures;for(let Ee=0,Te=N.length;Ee<Te;Ee++){let De=N[Ee];if(v(De)){let Ie=ie.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,ut=i.get(De).__webglTexture;n.bindTexture(Ie,ut),x(Ie),n.unbindTexture()}}}let ne=[],ke=[];function ue(ie){if(ie.samples>0){if(Ke(ie)===!1){let{textures:N,width:Ee,height:Te}=ie,De=e.COLOR_BUFFER_BIT,Ie=ie.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(ie),Xe=N.length>1;if(Xe)for(let $e=0;$e<N.length;$e++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let $e=0;$e<N.length;$e++){if(ie.resolveDepthBuffer){if(ie.depthBuffer)De|=e.DEPTH_BUFFER_BIT;if(ie.stencilBuffer&&ie.resolveStencilBuffer)De|=e.STENCIL_BUFFER_BIT}if(Xe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[$e]);let gt=i.get(N[$e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,gt,0)}if(e.blitFramebuffer(0,0,Ee,Te,0,0,Ee,Te,De,e.NEAREST),h===!0){if(ne.length=0,ke.length=0,ne.push(e.COLOR_ATTACHMENT0+$e),ie.depthBuffer&&ie.resolveDepthBuffer===!1)ne.push(Ie),ke.push(Ie),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ke);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ne)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Xe)for(let $e=0;$e<N.length;$e++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.RENDERBUFFER,ut.__webglColorRenderbuffer[$e]);let gt=i.get(N[$e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.TEXTURE_2D,gt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(ie.depthBuffer&&ie.resolveDepthBuffer===!1&&h){let N=ie.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[N])}}}function be(ie){return Math.min(s.maxSamples,ie.samples)}function Ke(ie){let N=i.get(ie);return ie.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function at(ie){let N=o.render.frame;if(u.get(ie)!==N)u.set(ie,N),ie.update()}function et(ie,N){let{colorSpace:Ee,format:Te,type:De}=ie;if(ie.isCompressedTexture===!0||ie.isVideoTexture===!0)return N;if(Ee!=="srgb-linear"&&Ee!=="")if(Dt.getTransfer(Ee)==="srgb"){if(Te!==1023||De!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",Ee);return N}function st(ie){if(typeof HTMLImageElement<"u"&&ie instanceof HTMLImageElement)c.width=ie.naturalWidth||ie.width,c.height=ie.naturalHeight||ie.height;else if(typeof VideoFrame<"u"&&ie instanceof VideoFrame)c.width=ie.displayWidth,c.height=ie.displayHeight;else c.width=ie.width,c.height=ie.height;return c}this.allocateTextureUnit=re,this.resetTextureUnits=G,this.setTexture2D=Me,this.setTexture2DArray=ye,this.setTexture3D=ve,this.setTextureCube=He,this.rebindTextures=Et,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ke}function a0(e,t){function n(i,s=""){let r,o=Dt.getTransfer(s);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1024)return e.LUMINANCE;if(i===1025)return e.LUMINANCE_ALPHA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o==="srgb")if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return o==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return o==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===1020)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}class Jl extends jt{constructor(e=[]){super();this.isArrayCamera=!0,this.cameras=e}}class An extends vn{constructor(){super();this.isGroup=!0,this.type="Group"}}var l0={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let _ of e.hand.values()){let E=t.getJointPose(_,n),v=this._getHandJoint(h,_);if(E!==null)v.matrix.fromArray(E.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=E.radius;v.visible=E!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),m=0.02,d=0.005;if(h.inputState.pinching&&f>m+d)h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!h.inputState.pinching&&f<=m-d)h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(l!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity)l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity);else l.hasLinearVelocity=!1;if(s.angularVelocity)l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity);else l.hasAngularVelocity=!1}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(l0)}}}if(o!==null)o.visible=i!==null;if(l!==null)l.visible=s!==null;if(h!==null)h.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h0=`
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

}`;class Kl{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Yt,s=e.properties.get(i);if(s.__webglTexture=t.texture,t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=i}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:c0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new St(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vl extends wi{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,m=null,d=null,_=new Kl,E=t.getContextAttributes(),v=null,x=null,p=[],S=[],R=new Pe,Y=null,k=new jt;k.layers.enable(1),k.viewport=new Nt;let w=new jt;w.layers.enable(2),w.viewport=new Nt;let ee=[k,w],oe=new Jl;oe.layers.enable(1),oe.layers.enable(2);let A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(we){let Je=p[we];if(Je===void 0)Je=new Br,p[we]=Je;return Je.getTargetRaySpace()},this.getControllerGrip=function(we){let Je=p[we];if(Je===void 0)Je=new Br,p[we]=Je;return Je.getGripSpace()},this.getHand=function(we){let Je=p[we];if(Je===void 0)Je=new Br,p[we]=Je;return Je.getHandSpace()};function re(we){let Je=S.indexOf(we.inputSource);if(Je===-1)return;let it=p[Je];if(it!==void 0)it.update(we.inputSource,we.frame,h||r),it.dispatchEvent({type:we.type,data:we.inputSource})}function me(){i.removeEventListener("select",re),i.removeEventListener("selectstart",re),i.removeEventListener("selectend",re),i.removeEventListener("squeeze",re),i.removeEventListener("squeezestart",re),i.removeEventListener("squeezeend",re),i.removeEventListener("end",me),i.removeEventListener("inputsourceschange",Me);for(let we=0;we<p.length;we++){let Je=S[we];if(Je===null)continue;S[we]=null,p[we].disconnect(Je)}A=null,G=null,_.reset(),e.setRenderTarget(v),m=null,f=null,u=null,i=null,x=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(Y),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(we){if(s=we,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(we){if(o=we,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(we){h=we},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(we){if(i=we,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",re),i.addEventListener("selectstart",re),i.addEventListener("selectend",re),i.addEventListener("squeeze",re),i.addEventListener("squeezestart",re),i.addEventListener("squeezeend",re),i.addEventListener("end",me),i.addEventListener("inputsourceschange",Me),E.xrCompatible!==!0)await t.makeXRCompatible();if(Y=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let Je={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,t,Je),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new fn(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let Je=null,it=null,tt=null;if(E.depth)tt=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=E.stencil?1027:1026,it=E.stencil?1020:1014;let Qe={colorFormat:t.RGBA8,depthFormat:tt,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Qe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new fn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new is(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await i.requestReferenceSpace(o),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Me(we){for(let Je=0;Je<we.removed.length;Je++){let it=we.removed[Je],tt=S.indexOf(it);if(tt>=0)S[tt]=null,p[tt].disconnect(it)}for(let Je=0;Je<we.added.length;Je++){let it=we.added[Je],tt=S.indexOf(it);if(tt===-1){for(let je=0;je<p.length;je++)if(je>=S.length){S.push(it),tt=je;break}else if(S[je]===null){S[je]=it,tt=je;break}if(tt===-1)break}let Qe=p[tt];if(Qe)Qe.connect(it)}}let ye=new se,ve=new se;function He(we,Je,it){ye.setFromMatrixPosition(Je.matrixWorld),ve.setFromMatrixPosition(it.matrixWorld);let tt=ye.distanceTo(ve),Qe=Je.projectionMatrix.elements,je=it.projectionMatrix.elements,Et=Qe[14]/(Qe[10]-1),ct=Qe[14]/(Qe[10]+1),Re=(Qe[9]+1)/Qe[5],ne=(Qe[9]-1)/Qe[5],ke=(Qe[8]-1)/Qe[0],ue=(je[8]+1)/je[0],be=Et*ke,Ke=Et*ue,at=tt/(-ke+ue),et=at*-ke;if(Je.matrixWorld.decompose(we.position,we.quaternion,we.scale),we.translateX(et),we.translateZ(at),we.matrixWorld.compose(we.position,we.quaternion,we.scale),we.matrixWorldInverse.copy(we.matrixWorld).invert(),Qe[10]===-1)we.projectionMatrix.copy(Je.projectionMatrix),we.projectionMatrixInverse.copy(Je.projectionMatrixInverse);else{let st=Et+at,ie=ct+at,N=be-et,Ee=Ke+(tt-et),Te=Re*ct/ie*st,De=ne*ct/ie*st;we.projectionMatrix.makePerspective(N,Ee,Te,De,st,ie),we.projectionMatrixInverse.copy(we.projectionMatrix).invert()}}function xe(we,Je){if(Je===null)we.matrixWorld.copy(we.matrix);else we.matrixWorld.multiplyMatrices(Je.matrixWorld,we.matrix);we.matrixWorldInverse.copy(we.matrixWorld).invert()}this.updateCamera=function(we){if(i===null)return;let{near:Je,far:it}=we;if(_.texture!==null){if(_.depthNear>0)Je=_.depthNear;if(_.depthFar>0)it=_.depthFar}if(oe.near=w.near=k.near=Je,oe.far=w.far=k.far=it,A!==oe.near||G!==oe.far)i.updateRenderState({depthNear:oe.near,depthFar:oe.far}),A=oe.near,G=oe.far;let tt=we.parent,Qe=oe.cameras;xe(oe,tt);for(let je=0;je<Qe.length;je++)xe(Qe[je],tt);if(Qe.length===2)He(oe,k,w);else oe.projectionMatrix.copy(k.projectionMatrix);We(we,oe,tt)};function We(we,Je,it){if(it===null)we.matrix.copy(Je.matrixWorld);else we.matrix.copy(it.matrixWorld),we.matrix.invert(),we.matrix.multiply(Je.matrixWorld);if(we.matrix.decompose(we.position,we.quaternion,we.scale),we.updateMatrixWorld(!0),we.projectionMatrix.copy(Je.projectionMatrix),we.projectionMatrixInverse.copy(Je.projectionMatrixInverse),we.isPerspectiveCamera)we.fov=Cs*2*Math.atan(1/we.projectionMatrix.elements[5]),we.zoom=1}this.getCamera=function(){return oe},this.getFoveation=function(){if(f===null&&m===null)return;return l},this.setFoveation=function(we){if(l=we,f!==null)f.fixedFoveation=we;if(m!==null&&m.fixedFoveation!==void 0)m.fixedFoveation=we},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(oe)};let qe=null;function Ve(we,Je){if(c=Je.getViewerPose(h||r),d=Je,c!==null){let it=c.views;if(m!==null)e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x);let tt=!1;if(it.length!==oe.cameras.length)oe.cameras.length=0,tt=!0;for(let je=0;je<it.length;je++){let Et=it[je],ct=null;if(m!==null)ct=m.getViewport(Et);else{let ne=u.getViewSubImage(f,Et);if(ct=ne.viewport,je===0)e.setRenderTargetTextures(x,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(x)}let Re=ee[je];if(Re===void 0)Re=new jt,Re.layers.enable(je),Re.viewport=new Nt,ee[je]=Re;if(Re.matrix.fromArray(Et.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Et.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(ct.x,ct.y,ct.width,ct.height),je===0)oe.matrix.copy(Re.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale);if(tt===!0)oe.cameras.push(Re)}let Qe=i.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")){let je=u.getDepthInformation(it[0]);if(je&&je.isValid&&je.texture)_.init(e,je,i.renderState)}}for(let it=0;it<p.length;it++){let tt=S[it],Qe=p[it];if(tt!==null&&Qe!==void 0)Qe.update(tt,Je,h||r)}if(qe)qe(we,Je);if(Je.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Je});d=null}let ht=new Fl;ht.setAnimationLoop(Ve),this.setAnimationLoop=function(we){qe=we},this.dispose=function(){}}}var Si=new Rn,u0=new wt;function f0(e,t){function n(v,x){if(v.matrixAutoUpdate===!0)v.updateMatrix();x.value.copy(v.matrix)}function i(v,x){if(x.color.getRGB(v.fogColor.value,Dl(e)),x.isFog)v.fogNear.value=x.near,v.fogFar.value=x.far;else if(x.isFogExp2)v.fogDensity.value=x.density}function s(v,x,p,S,R){if(x.isMeshBasicMaterial)r(v,x);else if(x.isMeshLambertMaterial)r(v,x);else if(x.isMeshToonMaterial)r(v,x),f(v,x);else if(x.isMeshPhongMaterial)r(v,x),u(v,x);else if(x.isMeshStandardMaterial){if(r(v,x),m(v,x),x.isMeshPhysicalMaterial)d(v,x,R)}else if(x.isMeshMatcapMaterial)r(v,x),_(v,x);else if(x.isMeshDepthMaterial)r(v,x);else if(x.isMeshDistanceMaterial)r(v,x),E(v,x);else if(x.isMeshNormalMaterial)r(v,x);else if(x.isLineBasicMaterial){if(o(v,x),x.isLineDashedMaterial)l(v,x)}else if(x.isPointsMaterial)h(v,x,p,S);else if(x.isSpriteMaterial)c(v,x);else if(x.isShadowMaterial)v.color.value.copy(x.color),v.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function r(v,x){if(v.opacity.value=x.opacity,x.color)v.diffuse.value.copy(x.color);if(x.emissive)v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)v.map.value=x.map,n(x.map,v.mapTransform);if(x.alphaMap)v.alphaMap.value=x.alphaMap,n(x.alphaMap,v.alphaMapTransform);if(x.bumpMap){if(v.bumpMap.value=x.bumpMap,n(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===1)v.bumpScale.value*=-1}if(x.normalMap){if(v.normalMap.value=x.normalMap,n(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===1)v.normalScale.value.negate()}if(x.displacementMap)v.displacementMap.value=x.displacementMap,n(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias;if(x.emissiveMap)v.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,v.emissiveMapTransform);if(x.specularMap)v.specularMap.value=x.specularMap,n(x.specularMap,v.specularMapTransform);if(x.alphaTest>0)v.alphaTest.value=x.alphaTest;let p=t.get(x),{envMap:S,envMapRotation:R}=p;if(S){if(v.envMap.value=S,Si.copy(R),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)Si.y*=-1,Si.z*=-1;v.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(Si)),v.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio}if(x.lightMap)v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,v.lightMapTransform);if(x.aoMap)v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,v.aoMapTransform)}function o(v,x){if(v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map)v.map.value=x.map,n(x.map,v.mapTransform)}function l(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function h(v,x,p,S){if(v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*p,v.scale.value=S*0.5,x.map)v.map.value=x.map,n(x.map,v.uvTransform);if(x.alphaMap)v.alphaMap.value=x.alphaMap,n(x.alphaMap,v.alphaMapTransform);if(x.alphaTest>0)v.alphaTest.value=x.alphaTest}function c(v,x){if(v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map)v.map.value=x.map,n(x.map,v.mapTransform);if(x.alphaMap)v.alphaMap.value=x.alphaMap,n(x.alphaMap,v.alphaMapTransform);if(x.alphaTest>0)v.alphaTest.value=x.alphaTest}function u(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,0.0001)}function f(v,x){if(x.gradientMap)v.gradientMap.value=x.gradientMap}function m(v,x){if(v.metalness.value=x.metalness,x.metalnessMap)v.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,v.metalnessMapTransform);if(v.roughness.value=x.roughness,x.roughnessMap)v.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,v.roughnessMapTransform);if(x.envMap)v.envMapIntensity.value=x.envMapIntensity}function d(v,x,p){if(v.ior.value=x.ior,x.sheen>0){if(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)v.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,v.sheenColorMapTransform);if(x.sheenRoughnessMap)v.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,v.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)v.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,v.clearcoatMapTransform);if(x.clearcoatRoughnessMap)v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(v.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)v.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)v.dispersion.value=x.dispersion;if(x.iridescence>0){if(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)v.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,v.iridescenceMapTransform);if(x.iridescenceThicknessMap)v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform)}if(x.transmission>0){if(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),x.transmissionMap)v.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,v.transmissionMapTransform);if(v.thickness.value=x.thickness,x.thicknessMap)v.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,v.thicknessMapTransform);v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)v.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,v.anisotropyMapTransform)}if(v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap)v.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,v.specularColorMapTransform);if(x.specularIntensityMap)v.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,v.specularIntensityMapTransform)}function _(v,x){if(x.matcap)v.matcap.value=x.matcap}function E(v,x){let p=t.get(x).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d0(e,t,n,i){let s={},r={},o=[],l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function h(p,S){let R=S.program;i.uniformBlockBinding(p,R)}function c(p,S){let R=s[p.id];if(R===void 0)_(p),R=u(p),s[p.id]=R,p.addEventListener("dispose",v);let Y=S.program;i.updateUBOMapping(p,Y);let k=t.render.frame;if(r[p.id]!==k)m(p),r[p.id]=k}function u(p){let S=f();p.__bindingPointIndex=S;let R=e.createBuffer(),{__size:Y,usage:k}=p;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,Y,k),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,R),R}function f(){for(let p=0;p<l;p++)if(o.indexOf(p)===-1)return o.push(p),p;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(p){let S=s[p.id],{uniforms:R,__cache:Y}=p;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let k=0,w=R.length;k<w;k++){let ee=Array.isArray(R[k])?R[k]:[R[k]];for(let oe=0,A=ee.length;oe<A;oe++){let G=ee[oe];if(d(G,k,oe,Y)===!0){let re=G.__offset,me=Array.isArray(G.value)?G.value:[G.value],Me=0;for(let ye=0;ye<me.length;ye++){let ve=me[ye],He=E(ve);if(typeof ve==="number"||typeof ve==="boolean")G.__data[0]=ve,e.bufferSubData(e.UNIFORM_BUFFER,re+Me,G.__data);else if(ve.isMatrix3)G.__data[0]=ve.elements[0],G.__data[1]=ve.elements[1],G.__data[2]=ve.elements[2],G.__data[3]=0,G.__data[4]=ve.elements[3],G.__data[5]=ve.elements[4],G.__data[6]=ve.elements[5],G.__data[7]=0,G.__data[8]=ve.elements[6],G.__data[9]=ve.elements[7],G.__data[10]=ve.elements[8],G.__data[11]=0;else ve.toArray(G.__data,Me),Me+=He.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,re,G.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(p,S,R,Y){let k=p.value,w=S+"_"+R;if(Y[w]===void 0){if(typeof k==="number"||typeof k==="boolean")Y[w]=k;else Y[w]=k.clone();return!0}else{let ee=Y[w];if(typeof k==="number"||typeof k==="boolean"){if(ee!==k)return Y[w]=k,!0}else if(ee.equals(k)===!1)return ee.copy(k),!0}return!1}function _(p){let S=p.uniforms,R=0,Y=16;for(let w=0,ee=S.length;w<ee;w++){let oe=Array.isArray(S[w])?S[w]:[S[w]];for(let A=0,G=oe.length;A<G;A++){let re=oe[A],me=Array.isArray(re.value)?re.value:[re.value];for(let Me=0,ye=me.length;Me<ye;Me++){let ve=me[Me],He=E(ve),xe=R%Y,We=xe%He.boundary,qe=xe+We;if(R+=We,qe!==0&&Y-qe<He.storage)R+=Y-qe;re.__data=new Float32Array(He.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=R,R+=He.storage}}}let k=R%Y;if(k>0)R+=Y-k;return p.__size=R,p.__cache={},this}function E(p){let S={boundary:0,storage:0};if(typeof p==="number"||typeof p==="boolean")S.boundary=4,S.storage=4;else if(p.isVector2)S.boundary=8,S.storage=8;else if(p.isVector3||p.isColor)S.boundary=16,S.storage=12;else if(p.isVector4)S.boundary=16,S.storage=16;else if(p.isMatrix3)S.boundary=48,S.storage=48;else if(p.isMatrix4)S.boundary=64,S.storage=64;else if(p.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p);return S}function v(p){let S=p.target;S.removeEventListener("dispose",v);let R=o.indexOf(S.__bindingPointIndex);o.splice(R,1),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let p in s)e.deleteBuffer(s[p]);o=[],s={},r={}}return{bind:h,update:c,dispose:x}}class Vo{constructor(e={}){let{canvas:t=dh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),d=new Int32Array(4),_=null,E=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let p=this,S=!1,R=0,Y=0,k=null,w=-1,ee=null,oe=new Nt,A=new Nt,G=null,re=new xt(0),me=0,{width:Me,height:ye}=t,ve=1,He=null,xe=null,We=new Nt(0,0,Me,ye),qe=new Nt(0,0,Me,ye),Ve=!1,ht=new Gs,we=!1,Je=!1,it=new wt,tt=new wt,Qe=new se,je=new Nt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Re(){return k===null?ve:1}let ne=n;function ke(B,I){return t.getContext(B,I)}try{let B={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine","three.js r169");if(t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",a,!1),t.addEventListener("webglcontextcreationerror",g,!1),ne===null){if(ne=ke("webgl2",B),ne===null)if(ke("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ue,be,Ke,at,et,st,ie,N,Ee,Te,De,Ie,ut,Xe,$e,gt,Ue,rt,yt,pt,ot,mt,lt,bt;function de(){if(ue=new wd(ne),ue.init(),mt=new a0(ne,ue),be=new yd(ne,ue,e,mt),Ke=new s0(ne),be.reverseDepthBuffer)Ke.buffers.depth.setReversed(!0);at=new Fd(ne),et=new Vp,st=new o0(ne,ue,Ke,et,be,mt,at),ie=new Sd(p),N=new Td(p),Ee=new Hh(ne),lt=new Bd(ne,Ee),Te=new Id(ne,Ee,at,lt),De=new Gd(ne,Te,Ee,at),yt=new Rd(ne,be,st),gt=new Ad(et),Ie=new Kp(p,ie,N,ue,be,lt,gt),ut=new f0(p,et),Xe=new Xp,$e=new $p(ue),rt=new Md(p,ie,N,Ke,De,f,l),Ue=new n0(p,De,be),bt=new d0(ne,at,be,Ke),pt=new Ed(ne,ue,at),ot=new Dd(ne,ue,at),at.programs=Ie.programs,p.capabilities=be,p.extensions=ue,p.properties=et,p.renderLists=Xe,p.shadowMap=Ue,p.state=Ke,p.info=at}de();let Oe=new Vl(p,ne);this.xr=Oe,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let B=ue.get("WEBGL_lose_context");if(B)B.loseContext()},this.forceContextRestore=function(){let B=ue.get("WEBGL_lose_context");if(B)B.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(B){if(B===void 0)return;ve=B,this.setSize(Me,ye,!1)},this.getSize=function(B){return B.set(Me,ye)},this.setSize=function(B,I,z=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Me=B,ye=I,t.width=Math.floor(B*ve),t.height=Math.floor(I*ve),z===!0)t.style.width=B+"px",t.style.height=I+"px";this.setViewport(0,0,B,I)},this.getDrawingBufferSize=function(B){return B.set(Me*ve,ye*ve).floor()},this.setDrawingBufferSize=function(B,I,z){Me=B,ye=I,ve=z,t.width=Math.floor(B*z),t.height=Math.floor(I*z),this.setViewport(0,0,B,I)},this.getCurrentViewport=function(B){return B.copy(oe)},this.getViewport=function(B){return B.copy(We)},this.setViewport=function(B,I,z,C){if(B.isVector4)We.set(B.x,B.y,B.z,B.w);else We.set(B,I,z,C);Ke.viewport(oe.copy(We).multiplyScalar(ve).round())},this.getScissor=function(B){return B.copy(qe)},this.setScissor=function(B,I,z,C){if(B.isVector4)qe.set(B.x,B.y,B.z,B.w);else qe.set(B,I,z,C);Ke.scissor(A.copy(qe).multiplyScalar(ve).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(B){Ke.setScissorTest(Ve=B)},this.setOpaqueSort=function(B){He=B},this.setTransparentSort=function(B){xe=B},this.getClearColor=function(B){return B.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(B=!0,I=!0,z=!0){let C=0;if(B){let T=!1;if(k!==null){let te=k.texture.format;T=te===1033||te===1031||te===1029}if(T){let te=k.texture.type,ae=te===1009||te===1014||te===1012||te===1020||te===1017||te===1018,j=rt.getClearColor(),le=rt.getClearAlpha(),{r:fe,g:pe,b:ge}=j;if(ae)m[0]=fe,m[1]=pe,m[2]=ge,m[3]=le,ne.clearBufferuiv(ne.COLOR,0,m);else d[0]=fe,d[1]=pe,d[2]=ge,d[3]=le,ne.clearBufferiv(ne.COLOR,0,d)}else C|=ne.COLOR_BUFFER_BIT}if(I)C|=ne.DEPTH_BUFFER_BIT,ne.clearDepth(this.capabilities.reverseDepthBuffer?0:1);if(z)C|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);ne.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",a,!1),t.removeEventListener("webglcontextcreationerror",g,!1),Xe.dispose(),$e.dispose(),et.dispose(),ie.dispose(),N.dispose(),De.dispose(),lt.dispose(),bt.dispose(),Ie.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",W),Oe.removeEventListener("sessionend",V),K.stop()};function Fe(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function a(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let B=at.autoReset,I=Ue.enabled,z=Ue.autoUpdate,C=Ue.needsUpdate,T=Ue.type;de(),at.autoReset=B,Ue.enabled=I,Ue.autoUpdate=z,Ue.needsUpdate=C,Ue.type=T}function g(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function M(B){let I=B.target;I.removeEventListener("dispose",M),y(I)}function y(B){b(B),et.remove(B)}function b(B){let I=et.get(B).programs;if(I!==void 0){if(I.forEach(function(z){Ie.releaseProgram(z)}),B.isShaderMaterial)Ie.releaseShaderCache(B)}}this.renderBufferDirect=function(B,I,z,C,T,te){if(I===null)I=Et;let ae=T.isMesh&&T.matrixWorld.determinant()<0,j=Z(B,I,z,C,T);Ke.setMaterial(C,ae);let le=z.index,fe=1;if(C.wireframe===!0){if(le=Te.getWireframeAttribute(z),le===void 0)return;fe=2}let pe=z.drawRange,ge=z.attributes.position,he=pe.start*fe,Be=(pe.start+pe.count)*fe;if(te!==null)he=Math.max(he,te.start*fe),Be=Math.min(Be,(te.start+te.count)*fe);if(le!==null)he=Math.max(he,0),Be=Math.min(Be,le.count);else if(ge!==void 0&&ge!==null)he=Math.max(he,0),Be=Math.min(Be,ge.count);let Ce=Be-he;if(Ce<0||Ce===1/0)return;lt.setup(T,C,j,z,le);let Le,Ae=pt;if(le!==null)Le=Ee.get(le),Ae=ot,Ae.setIndex(Le);if(T.isMesh)if(C.wireframe===!0)Ke.setLineWidth(C.wireframeLinewidth*Re()),Ae.setMode(ne.LINES);else Ae.setMode(ne.TRIANGLES);else if(T.isLine){let Se=C.linewidth;if(Se===void 0)Se=1;if(Ke.setLineWidth(Se*Re()),T.isLineSegments)Ae.setMode(ne.LINES);else if(T.isLineLoop)Ae.setMode(ne.LINE_LOOP);else Ae.setMode(ne.LINE_STRIP)}else if(T.isPoints)Ae.setMode(ne.POINTS);else if(T.isSprite)Ae.setMode(ne.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)Ae.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(!ue.get("WEBGL_multi_draw")){let{_multiDrawStarts:Se,_multiDrawCounts:ze,_multiDrawCount:Ge}=T,Ye=le?Ee.get(le).bytesPerElement:1,ft=et.get(C).currentProgram.getUniforms();for(let nt=0;nt<Ge;nt++)ft.setValue(ne,"_gl_DrawID",nt),Ae.render(Se[nt]/Ye,ze[nt])}else Ae.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else if(T.isInstancedMesh)Ae.renderInstances(he,Ce,T.count);else if(z.isInstancedBufferGeometry){let Se=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ze=Math.min(z.instanceCount,Se);Ae.renderInstances(he,Ce,ze)}else Ae.render(he,Ce)};function H(B,I,z){if(B.transparent===!0&&B.side===2&&B.forceSinglePass===!1)B.side=1,B.needsUpdate=!0,F(B,I,z),B.side=0,B.needsUpdate=!0,F(B,I,z),B.side=2;else F(B,I,z)}this.compile=function(B,I,z=null){if(z===null)z=B;if(E=$e.get(z),E.init(I),x.push(E),z.traverseVisible(function(T){if(T.isLight&&T.layers.test(I.layers)){if(E.pushLight(T),T.castShadow)E.pushShadow(T)}}),B!==z)B.traverseVisible(function(T){if(T.isLight&&T.layers.test(I.layers)){if(E.pushLight(T),T.castShadow)E.pushShadow(T)}});E.setupLights();let C=new Set;return B.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let te=T.material;if(te)if(Array.isArray(te))for(let ae=0;ae<te.length;ae++){let j=te[ae];H(j,z,T),C.add(j)}else H(te,z,T),C.add(te)}),x.pop(),E=null,C},this.compileAsync=function(B,I,z=null){let C=this.compile(B,I,z);return new Promise((T)=>{function te(){if(C.forEach(function(ae){if(et.get(ae).currentProgram.isReady())C.delete(ae)}),C.size===0){T(B);return}setTimeout(te,10)}if(ue.get("KHR_parallel_shader_compile")!==null)te();else setTimeout(te,10)})};let L=null;function O(B){if(L)L(B)}function W(){K.stop()}function V(){K.start()}let K=new Fl;if(K.setAnimationLoop(O),typeof self<"u")K.setContext(self);this.setAnimationLoop=function(B){L=B,Oe.setAnimationLoop(B),B===null?K.stop():K.start()},Oe.addEventListener("sessionstart",W),Oe.addEventListener("sessionend",V),this.render=function(B,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(Oe.enabled===!0&&Oe.isPresenting===!0){if(Oe.cameraAutoUpdate===!0)Oe.updateCamera(I);I=Oe.getCamera()}if(B.isScene===!0)B.onBeforeRender(p,B,I,k);if(E=$e.get(B,x.length),E.init(I),x.push(E),tt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ht.setFromProjectionMatrix(tt),Je=this.localClippingEnabled,we=gt.init(this.clippingPlanes,Je),_=Xe.get(B,v.length),_.init(),v.push(_),Oe.enabled===!0&&Oe.isPresenting===!0){let te=p.xr.getDepthSensingMesh();if(te!==null)D(te,I,-1/0,p.sortObjects)}if(D(B,I,0,p.sortObjects),_.finish(),p.sortObjects===!0)_.sort(He,xe);if(ct=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,ct)rt.addToRenderList(_,B);if(this.info.render.frame++,we===!0)gt.beginShadows();let z=E.state.shadowsArray;if(Ue.render(z,B,I),we===!0)gt.endShadows();if(this.info.autoReset===!0)this.info.reset();let C=_.opaque,T=_.transmissive;if(E.setupLights(),I.isArrayCamera){let te=I.cameras;if(T.length>0)for(let ae=0,j=te.length;ae<j;ae++){let le=te[ae];X(C,T,B,le)}if(ct)rt.render(B);for(let ae=0,j=te.length;ae<j;ae++){let le=te[ae];P(_,B,le,le.viewport)}}else{if(T.length>0)X(C,T,B,I);if(ct)rt.render(B);P(_,B,I)}if(k!==null)st.updateMultisampleRenderTarget(k),st.updateRenderTargetMipmap(k);if(B.isScene===!0)B.onAfterRender(p,B,I);if(lt.resetDefaultState(),w=-1,ee=null,x.pop(),x.length>0){if(E=x[x.length-1],we===!0)gt.setGlobalState(p.clippingPlanes,E.state.camera)}else E=null;if(v.pop(),v.length>0)_=v[v.length-1];else _=null};function D(B,I,z,C){if(B.visible===!1)return;if(B.layers.test(I.layers)){if(B.isGroup)z=B.renderOrder;else if(B.isLOD){if(B.autoUpdate===!0)B.update(I)}else if(B.isLight){if(E.pushLight(B),B.castShadow)E.pushShadow(B)}else if(B.isSprite){if(!B.frustumCulled||ht.intersectsSprite(B)){if(C)je.setFromMatrixPosition(B.matrixWorld).applyMatrix4(tt);let ae=De.update(B),j=B.material;if(j.visible)_.push(B,ae,j,z,je.z,null)}}else if(B.isMesh||B.isLine||B.isPoints){if(!B.frustumCulled||ht.intersectsObject(B)){let ae=De.update(B),j=B.material;if(C){if(B.boundingSphere!==void 0){if(B.boundingSphere===null)B.computeBoundingSphere();je.copy(B.boundingSphere.center)}else{if(ae.boundingSphere===null)ae.computeBoundingSphere();je.copy(ae.boundingSphere.center)}je.applyMatrix4(B.matrixWorld).applyMatrix4(tt)}if(Array.isArray(j)){let le=ae.groups;for(let fe=0,pe=le.length;fe<pe;fe++){let ge=le[fe],he=j[ge.materialIndex];if(he&&he.visible)_.push(B,ae,he,z,je.z,ge)}}else if(j.visible)_.push(B,ae,j,z,je.z,null)}}}let te=B.children;for(let ae=0,j=te.length;ae<j;ae++)D(te[ae],I,z,C)}function P(B,I,z,C){let{opaque:T,transmissive:te,transparent:ae}=B;if(E.setupLightsView(z),we===!0)gt.setGlobalState(p.clippingPlanes,z);if(C)Ke.viewport(oe.copy(C));if(T.length>0)U(T,I,z);if(te.length>0)U(te,I,z);if(ae.length>0)U(ae,I,z);Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function X(B,I,z,C){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[C.id]===void 0)E.state.transmissionRenderTarget[C.id]=new fn(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace});let te=E.state.transmissionRenderTarget[C.id],ae=C.viewport||oe;te.setSize(ae.z,ae.w);let j=p.getRenderTarget();if(p.setRenderTarget(te),p.getClearColor(re),me=p.getClearAlpha(),me<1)p.setClearColor(16777215,0.5);if(p.clear(),ct)rt.render(z);let le=p.toneMapping;p.toneMapping=0;let fe=C.viewport;if(C.viewport!==void 0)C.viewport=void 0;if(E.setupLightsView(C),we===!0)gt.setGlobalState(p.clippingPlanes,C);if(U(B,z,C),st.updateMultisampleRenderTarget(te),st.updateRenderTargetMipmap(te),ue.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let ge=0,he=I.length;ge<he;ge++){let Be=I[ge],{object:Ce,geometry:Le,material:Ae,group:Se}=Be;if(Ae.side===2&&Ce.layers.test(C.layers)){let ze=Ae.side;Ae.side=1,Ae.needsUpdate=!0,q(Ce,z,C,Le,Ae,Se),Ae.side=ze,Ae.needsUpdate=!0,pe=!0}}if(pe===!0)st.updateMultisampleRenderTarget(te),st.updateRenderTargetMipmap(te)}if(p.setRenderTarget(j),p.setClearColor(re,me),fe!==void 0)C.viewport=fe;p.toneMapping=le}function U(B,I,z){let C=I.isScene===!0?I.overrideMaterial:null;for(let T=0,te=B.length;T<te;T++){let ae=B[T],{object:j,geometry:le}=ae,fe=C===null?ae.material:C,pe=ae.group;if(j.layers.test(z.layers))q(j,I,z,le,fe,pe)}}function q(B,I,z,C,T,te){if(B.onBeforeRender(p,I,z,C,T,te),B.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),T.onBeforeRender(p,I,z,C,B,te),T.transparent===!0&&T.side===2&&T.forceSinglePass===!1)T.side=1,T.needsUpdate=!0,p.renderBufferDirect(z,I,C,T,B,te),T.side=0,T.needsUpdate=!0,p.renderBufferDirect(z,I,C,T,B,te),T.side=2;else p.renderBufferDirect(z,I,C,T,B,te);B.onAfterRender(p,I,z,C,T,te)}function F(B,I,z){if(I.isScene!==!0)I=Et;let C=et.get(B),T=E.state.lights,te=E.state.shadowsArray,ae=T.state.version,j=Ie.getParameters(B,T.state,te,I,z),le=Ie.getProgramCacheKey(j),fe=C.programs;if(C.environment=B.isMeshStandardMaterial?I.environment:null,C.fog=I.fog,C.envMap=(B.isMeshStandardMaterial?N:ie).get(B.envMap||C.environment),C.envMapRotation=C.environment!==null&&B.envMap===null?I.environmentRotation:B.envMapRotation,fe===void 0)B.addEventListener("dispose",M),fe=new Map,C.programs=fe;let pe=fe.get(le);if(pe!==void 0){if(C.currentProgram===pe&&C.lightsStateVersion===ae)return Q(B,j),pe}else j.uniforms=Ie.getUniforms(B),B.onBeforeCompile(j,p),pe=Ie.acquireProgram(j,le),fe.set(le,pe),C.uniforms=j.uniforms;let ge=C.uniforms;if(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)ge.clippingPlanes=gt.uniform;if(Q(B,j),C.needsLights=_e(B),C.lightsStateVersion=ae,C.needsLights)ge.ambientLightColor.value=T.state.ambient,ge.lightProbe.value=T.state.probe,ge.directionalLights.value=T.state.directional,ge.directionalLightShadows.value=T.state.directionalShadow,ge.spotLights.value=T.state.spot,ge.spotLightShadows.value=T.state.spotShadow,ge.rectAreaLights.value=T.state.rectArea,ge.ltc_1.value=T.state.rectAreaLTC1,ge.ltc_2.value=T.state.rectAreaLTC2,ge.pointLights.value=T.state.point,ge.pointLightShadows.value=T.state.pointShadow,ge.hemisphereLights.value=T.state.hemi,ge.directionalShadowMap.value=T.state.directionalShadowMap,ge.directionalShadowMatrix.value=T.state.directionalShadowMatrix,ge.spotShadowMap.value=T.state.spotShadowMap,ge.spotLightMatrix.value=T.state.spotLightMatrix,ge.spotLightMap.value=T.state.spotLightMap,ge.pointShadowMap.value=T.state.pointShadowMap,ge.pointShadowMatrix.value=T.state.pointShadowMatrix;return C.currentProgram=pe,C.uniformsList=null,pe}function J(B){if(B.uniformsList===null){let I=B.currentProgram.getUniforms();B.uniformsList=As.seqWithValue(I.seq,B.uniforms)}return B.uniformsList}function Q(B,I){let z=et.get(B);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function Z(B,I,z,C,T){if(I.isScene!==!0)I=Et;st.resetTextureUnits();let te=I.fog,ae=C.isMeshStandardMaterial?I.environment:null,j=k===null?p.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:"srgb-linear",le=(C.isMeshStandardMaterial?N:ie).get(C.envMap||ae),fe=C.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pe=!!z.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ge=!!z.morphAttributes.position,he=!!z.morphAttributes.normal,Be=!!z.morphAttributes.color,Ce=0;if(C.toneMapped){if(k===null||k.isXRRenderTarget===!0)Ce=p.toneMapping}let Le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ae=Le!==void 0?Le.length:0,Se=et.get(C),ze=E.state.lights;if(we===!0){if(Je===!0||B!==ee){let an=B===ee&&C.id===w;gt.setState(C,B,an)}}let Ge=!1;if(C.version===Se.__version){if(Se.needsLights&&Se.lightsStateVersion!==ze.state.version)Ge=!0;else if(Se.outputColorSpace!==j)Ge=!0;else if(T.isBatchedMesh&&Se.batching===!1)Ge=!0;else if(!T.isBatchedMesh&&Se.batching===!0)Ge=!0;else if(T.isBatchedMesh&&Se.batchingColor===!0&&T.colorTexture===null)Ge=!0;else if(T.isBatchedMesh&&Se.batchingColor===!1&&T.colorTexture!==null)Ge=!0;else if(T.isInstancedMesh&&Se.instancing===!1)Ge=!0;else if(!T.isInstancedMesh&&Se.instancing===!0)Ge=!0;else if(T.isSkinnedMesh&&Se.skinning===!1)Ge=!0;else if(!T.isSkinnedMesh&&Se.skinning===!0)Ge=!0;else if(T.isInstancedMesh&&Se.instancingColor===!0&&T.instanceColor===null)Ge=!0;else if(T.isInstancedMesh&&Se.instancingColor===!1&&T.instanceColor!==null)Ge=!0;else if(T.isInstancedMesh&&Se.instancingMorph===!0&&T.morphTexture===null)Ge=!0;else if(T.isInstancedMesh&&Se.instancingMorph===!1&&T.morphTexture!==null)Ge=!0;else if(Se.envMap!==le)Ge=!0;else if(C.fog===!0&&Se.fog!==te)Ge=!0;else if(Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==gt.numPlanes||Se.numIntersection!==gt.numIntersection))Ge=!0;else if(Se.vertexAlphas!==fe)Ge=!0;else if(Se.vertexTangents!==pe)Ge=!0;else if(Se.morphTargets!==ge)Ge=!0;else if(Se.morphNormals!==he)Ge=!0;else if(Se.morphColors!==Be)Ge=!0;else if(Se.toneMapping!==Ce)Ge=!0;else if(Se.morphTargetsCount!==Ae)Ge=!0}else Ge=!0,Se.__version=C.version;let Ye=Se.currentProgram;if(Ge===!0)Ye=F(C,I,T);let ft=!1,nt=!1,Ct=!1,_t=Ye.getUniforms(),zt=Se.uniforms;if(Ke.useProgram(Ye.program))ft=!0,nt=!0,Ct=!0;if(C.id!==w)w=C.id,nt=!0;if(ft||ee!==B){if(be.reverseDepthBuffer)it.copy(B.projectionMatrix),mh(it),gh(it),_t.setValue(ne,"projectionMatrix",it);else _t.setValue(ne,"projectionMatrix",B.projectionMatrix);_t.setValue(ne,"viewMatrix",B.matrixWorldInverse);let an=_t.map.cameraPosition;if(an!==void 0)an.setValue(ne,Qe.setFromMatrixPosition(B.matrixWorld));if(be.logarithmicDepthBuffer)_t.setValue(ne,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2));if(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)_t.setValue(ne,"isOrthographic",B.isOrthographicCamera===!0);if(ee!==B)ee=B,nt=!0,Ct=!0}if(T.isSkinnedMesh){_t.setOptional(ne,T,"bindMatrix"),_t.setOptional(ne,T,"bindMatrixInverse");let an=T.skeleton;if(an){if(an.boneTexture===null)an.computeBoneTexture();_t.setValue(ne,"boneTexture",an.boneTexture,st)}}if(T.isBatchedMesh){if(_t.setOptional(ne,T,"batchingTexture"),_t.setValue(ne,"batchingTexture",T._matricesTexture,st),_t.setOptional(ne,T,"batchingIdTexture"),_t.setValue(ne,"batchingIdTexture",T._indirectTexture,st),_t.setOptional(ne,T,"batchingColorTexture"),T._colorsTexture!==null)_t.setValue(ne,"batchingColorTexture",T._colorsTexture,st)}let Zt=z.morphAttributes;if(Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)yt.update(T,z,Ye);if(nt||Se.receiveShadow!==T.receiveShadow)Se.receiveShadow=T.receiveShadow,_t.setValue(ne,"receiveShadow",T.receiveShadow);if(C.isMeshGouraudMaterial&&C.envMap!==null)zt.envMap.value=le,zt.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1;if(C.isMeshStandardMaterial&&C.envMap===null&&I.environment!==null)zt.envMapIntensity.value=I.environmentIntensity;if(nt){if(_t.setValue(ne,"toneMappingExposure",p.toneMappingExposure),Se.needsLights)ce(zt,Ct);if(te&&C.fog===!0)ut.refreshFogUniforms(zt,te);ut.refreshMaterialUniforms(zt,C,ve,ye,E.state.transmissionRenderTarget[B.id]),As.upload(ne,J(Se),zt,st)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0)As.upload(ne,J(Se),zt,st),C.uniformsNeedUpdate=!1;if(C.isSpriteMaterial)_t.setValue(ne,"center",T.center);if(_t.setValue(ne,"modelViewMatrix",T.modelViewMatrix),_t.setValue(ne,"normalMatrix",T.normalMatrix),_t.setValue(ne,"modelMatrix",T.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let an=C.uniformsGroups;for(let ii=0,_a=an.length;ii<_a;ii++){let ms=an[ii];bt.update(ms,Ye),bt.bind(ms,Ye)}}return Ye}function ce(B,I){B.ambientLightColor.needsUpdate=I,B.lightProbe.needsUpdate=I,B.directionalLights.needsUpdate=I,B.directionalLightShadows.needsUpdate=I,B.pointLights.needsUpdate=I,B.pointLightShadows.needsUpdate=I,B.spotLights.needsUpdate=I,B.spotLightShadows.needsUpdate=I,B.rectAreaLights.needsUpdate=I,B.hemisphereLights.needsUpdate=I}function _e(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}if(this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(B,I,z){et.get(B.texture).__webglTexture=I,et.get(B.depthTexture).__webglTexture=z;let C=et.get(B);if(C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=z===void 0,!C.__autoAllocateDepthBuffer){if(ue.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(B,I){let z=et.get(B);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(B,I=0,z=0){k=B,R=I,Y=z;let C=!0,T=null,te=!1,ae=!1;if(B){let le=et.get(B);if(le.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(ne.FRAMEBUFFER,null),C=!1;else if(le.__webglFramebuffer===void 0)st.setupRenderTarget(B);else if(le.__hasExternalTextures)st.rebindTextures(B,et.get(B.texture).__webglTexture,et.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let ge=B.depthTexture;if(le.__boundDepthTexture!==ge){if(ge!==null&&et.has(ge)&&(B.width!==ge.image.width||B.height!==ge.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(B)}}let fe=B.texture;if(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)ae=!0;let pe=et.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget){if(Array.isArray(pe[I]))T=pe[I][z];else T=pe[I];te=!0}else if(B.samples>0&&st.useMultisampledRTT(B)===!1)T=et.get(B).__webglMultisampledFramebuffer;else if(Array.isArray(pe))T=pe[z];else T=pe;oe.copy(B.viewport),A.copy(B.scissor),G=B.scissorTest}else oe.copy(We).multiplyScalar(ve).floor(),A.copy(qe).multiplyScalar(ve).floor(),G=Ve;if(Ke.bindFramebuffer(ne.FRAMEBUFFER,T)&&C)Ke.drawBuffers(B,T);if(Ke.viewport(oe),Ke.scissor(A),Ke.setScissorTest(G),te){let le=et.get(B.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+I,le.__webglTexture,z)}else if(ae){let le=et.get(B.texture),fe=I||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,le.__webglTexture,z||0,fe)}w=-1},this.readRenderTargetPixels=function(B,I,z,C,T,te,ae){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=et.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ae!==void 0)j=j[ae];if(j){Ke.bindFramebuffer(ne.FRAMEBUFFER,j);try{let le=B.texture,{format:fe,type:pe}=le;if(!be.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=B.width-C&&(z>=0&&z<=B.height-T))ne.readPixels(I,z,C,T,mt.convert(fe),mt.convert(pe),te)}finally{let le=k!==null?et.get(k).__webglFramebuffer:null;Ke.bindFramebuffer(ne.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(B,I,z,C,T,te,ae){if(!(B&&B.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=et.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ae!==void 0)j=j[ae];if(j){let le=B.texture,{format:fe,type:pe}=le;if(!be.textureFormatReadable(fe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(pe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=B.width-C&&(z>=0&&z<=B.height-T)){Ke.bindFramebuffer(ne.FRAMEBUFFER,j);let ge=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,ge),ne.bufferData(ne.PIXEL_PACK_BUFFER,te.byteLength,ne.STREAM_READ),ne.readPixels(I,z,C,T,mt.convert(fe),mt.convert(pe),0);let he=k!==null?et.get(k).__webglFramebuffer:null;Ke.bindFramebuffer(ne.FRAMEBUFFER,he);let Be=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await ph(ne,Be,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,ge),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,te),ne.deleteBuffer(ge),ne.deleteSync(Be),te}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,I=null,z=0){if(B.isTexture!==!0)Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,B=arguments[1];let C=Math.pow(2,-z),T=Math.floor(B.image.width*C),te=Math.floor(B.image.height*C),ae=I!==null?I.x:0,j=I!==null?I.y:0;st.setTexture2D(B,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,z,0,0,ae,j,T,te),Ke.unbindTexture()},this.copyTextureToTexture=function(B,I,z=null,C=null,T=0){if(B.isTexture!==!0)Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,B=arguments[1],I=arguments[2],T=arguments[3]||0,z=null;let te,ae,j,le,fe,pe;if(z!==null)te=z.max.x-z.min.x,ae=z.max.y-z.min.y,j=z.min.x,le=z.min.y;else te=B.image.width,ae=B.image.height,j=0,le=0;if(C!==null)fe=C.x,pe=C.y;else fe=0,pe=0;let ge=mt.convert(I.format),he=mt.convert(I.type);st.setTexture2D(I,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,I.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,I.unpackAlignment);let Be=ne.getParameter(ne.UNPACK_ROW_LENGTH),Ce=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Le=ne.getParameter(ne.UNPACK_SKIP_PIXELS),Ae=ne.getParameter(ne.UNPACK_SKIP_ROWS),Se=ne.getParameter(ne.UNPACK_SKIP_IMAGES),ze=B.isCompressedTexture?B.mipmaps[T]:B.image;if(ne.pixelStorei(ne.UNPACK_ROW_LENGTH,ze.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,ze.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,j),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,le),B.isDataTexture)ne.texSubImage2D(ne.TEXTURE_2D,T,fe,pe,te,ae,ge,he,ze.data);else if(B.isCompressedTexture)ne.compressedTexSubImage2D(ne.TEXTURE_2D,T,fe,pe,ze.width,ze.height,ge,ze.data);else ne.texSubImage2D(ne.TEXTURE_2D,T,fe,pe,te,ae,ge,he,ze);if(ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Be),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ce),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Le),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,Ae),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,Se),T===0&&I.generateMipmaps)ne.generateMipmap(ne.TEXTURE_2D);Ke.unbindTexture()},this.copyTextureToTexture3D=function(B,I,z=null,C=null,T=0){if(B.isTexture!==!0)Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,C=arguments[1]||null,B=arguments[2],I=arguments[3],T=arguments[4]||0;let te,ae,j,le,fe,pe,ge,he,Be,Ce=B.isCompressedTexture?B.mipmaps[T]:B.image;if(z!==null)te=z.max.x-z.min.x,ae=z.max.y-z.min.y,j=z.max.z-z.min.z,le=z.min.x,fe=z.min.y,pe=z.min.z;else te=Ce.width,ae=Ce.height,j=Ce.depth,le=0,fe=0,pe=0;if(C!==null)ge=C.x,he=C.y,Be=C.z;else ge=0,he=0,Be=0;let Le=mt.convert(I.format),Ae=mt.convert(I.type),Se;if(I.isData3DTexture)st.setTexture3D(I,0),Se=ne.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)st.setTexture2DArray(I,0),Se=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,I.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,I.unpackAlignment);let ze=ne.getParameter(ne.UNPACK_ROW_LENGTH),Ge=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Ye=ne.getParameter(ne.UNPACK_SKIP_PIXELS),ft=ne.getParameter(ne.UNPACK_SKIP_ROWS),nt=ne.getParameter(ne.UNPACK_SKIP_IMAGES);if(ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Ce.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ce.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,le),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,fe),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,pe),B.isDataTexture||B.isData3DTexture)ne.texSubImage3D(Se,T,ge,he,Be,te,ae,j,Le,Ae,Ce.data);else if(I.isCompressedArrayTexture)ne.compressedTexSubImage3D(Se,T,ge,he,Be,te,ae,j,Le,Ce.data);else ne.texSubImage3D(Se,T,ge,he,Be,te,ae,j,Le,Ae,Ce);if(ne.pixelStorei(ne.UNPACK_ROW_LENGTH,ze),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ge),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Ye),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,ft),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,nt),T===0&&I.generateMipmaps)ne.generateMipmap(Se);Ke.unbindTexture()},this.initRenderTarget=function(B){if(et.get(B).__webglFramebuffer===void 0)st.setupRenderTarget(B)},this.initTexture=function(B){if(B.isCubeTexture)st.setTextureCube(B,0);else if(B.isData3DTexture)st.setTexture3D(B,0);else if(B.isDataArrayTexture||B.isCompressedArrayTexture)st.setTexture2DArray(B,0);else st.setTexture2D(B,0);Ke.unbindTexture()},this.resetState=function(){R=0,Y=0,k=null,Ke.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e==="display-p3"?"display-p3":"srgb",t.unpackColorSpace=Dt.workingColorSpace==="display-p3-linear"?"display-p3":"srgb"}}class Ir extends vn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class rs extends Yt{constructor(e=null,t=1,n=1,i,s,r,o,l,h=1003,c=1003,u,f){super(null,r,o,l,h,c,i,s,u,f);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns extends Yt{constructor(e,t,n,i,s,r,o,l,h){super(e,t,n,i,s,r,o,l,h);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,l=s-1,h;while(o<=l)if(i=Math.floor(o+(l-o)/2),h=n[i]-r,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,m=(r-c)/f;return(i+m)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new Pe:new se);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new se,i=[],s=[],r=[],o=new se,l=new wt;for(let m=0;m<=e;m++){let d=m/e;i[m]=this.getTangentAt(d,new se)}s[0]=new se,r[0]=new se;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=h)h=c,n.set(1,0,0);if(u<=h)h=u,n.set(0,1,0);if(f<=h)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),r[m]=r[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Kt(i[m-1].dot(i[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,d))}r[m].crossVectors(i[m],s[m])}if(t===!0){let m=Math.acos(Kt(s[0].dot(s[e]),-1,1));if(m/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)m=-m;for(let d=1;d<=e;d++)s[d].applyMatrix4(l.makeRotationAxis(i[d],m*d)),r[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Dr extends Ln{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=h-this.aY;l=f*c-m*u+this.aX,h=f*u+m*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wl extends Dr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Wo(){let e=0,t=0,n=0,i=0;function s(r,o,l,h){e=r,t=l,n=-3*r+3*o-2*l-h,i=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,c){s(o,l,c*(l-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,c,u,f){let m=(o-r)/c-(l-r)/(c+u)+(l-o)/u,d=(l-o)/u-(h-o)/(u+f)+(h-l)/f;m*=u,d*=u,s(o,l,m,d)},calc:function(r){let o=r*r,l=o*r;return e+t*r+n*o+i*l}}}var gr=new se,bo=new Wo,Co=new Wo,To=new Wo;class qt extends Ln{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new se){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(l===0&&o===s-1)o=s-2,l=1;let h,c;if(this.closed||o>0)h=i[(o-1)%s];else gr.subVectors(i[0],i[1]).add(i[0]),h=gr;let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else gr.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=gr;if(this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?0.5:0.25,d=Math.pow(h.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(f),m),E=Math.pow(f.distanceToSquared(c),m);if(_<0.0001)_=1;if(d<0.0001)d=_;if(E<0.0001)E=_;bo.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,d,_,E),Co.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,d,_,E),To.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,d,_,E)}else if(this.curveType==="catmullrom")bo.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),Co.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),To.initCatmullRom(h.z,u.z,f.z,c.z,this.tension);return n.set(bo.calc(l),Co.calc(l),To.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ul(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,l=e*e,h=e*l;return(2*n-2*i+r+o)*h+(-3*n+3*i-2*r-o)*l+r*e+n}function p0(e,t){let n=1-e;return n*n*t}function m0(e,t){return 2*(1-e)*e*t}function g0(e,t){return e*e*t}function Ss(e,t,n,i){return p0(e,t)+m0(e,n)+g0(e,i)}function x0(e,t){let n=1-e;return n*n*n*t}function _0(e,t){let n=1-e;return 3*n*n*e*t}function v0(e,t){return 3*(1-e)*e*e*t}function M0(e,t){return e*e*e*t}function bs(e,t,n,i,s){return x0(e,t)+_0(e,n)+v0(e,i)+M0(e,s)}class Xo extends Ln{constructor(e=new Pe,t=new Pe,n=new Pe,i=new Pe){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Pe){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(bs(e,i.x,s.x,r.x,o.x),bs(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xl extends Ln{constructor(e=new se,t=new se,n=new se,i=new se){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(bs(e,i.x,s.x,r.x,o.x),bs(e,i.y,s.y,r.y,o.y),bs(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yo extends Ln{constructor(e=new Pe,t=new Pe){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yl extends Ln{constructor(e=new se,t=new se){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qo extends Ln{constructor(e=new Pe,t=new Pe,n=new Pe){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ss(e,i.x,s.x,r.x),Ss(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qo extends Ln{constructor(e=new se,t=new se,n=new se){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ss(e,i.x,s.x,r.x),Ss(e,i.y,s.y,r.y),Ss(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hs extends Ln{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(ul(o,l.x,h.x,c.x,u.x),ul(o,l.y,h.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Pe().fromArray(i))}return this}}var yr=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:qt,CubicBezierCurve:Xo,CubicBezierCurve3:Xl,EllipseCurve:Dr,LineCurve:Yo,LineCurve3:Yl,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:qo,SplineCurve:Hs});class Ql extends Ln{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new yr[i.type]().fromJSON(i))}return this}}class Ts extends Ql{constructor(e){super();if(this.type="Path",this.currentPoint=new Pe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yo(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Qo(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new Xo(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i),new Pe(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,i,s,r,o,l),this}absellipse(e,t,n,i,s,r,o,l){let h=new Dr(e,t,n,i,s,r,o,l);if(this.curves.length>0){let u=h.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mn extends Pt{constructor(e=[new Pe(0,-0.5),new Pe(0.5,0),new Pe(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Kt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],h=[],c=1/t,u=new se,f=new Pe,m=new se,d=new se,_=new se,E=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:E=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,m.x=v*1,m.y=-E,m.z=v*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:E=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,m.x=v*1,m.y=-E,m.z=v*0,d.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(d)}for(let x=0;x<=t;x++){let p=n+x*c*i,S=Math.sin(p),R=Math.cos(p);for(let Y=0;Y<=e.length-1;Y++){u.x=e[Y].x*S,u.y=e[Y].y,u.z=e[Y].x*R,r.push(u.x,u.y,u.z),f.x=x/t,f.y=Y/(e.length-1),o.push(f.x,f.y);let k=l[3*Y+0]*S,w=l[3*Y+1],ee=l[3*Y+0]*R;h.push(k,w,ee)}}for(let x=0;x<t;x++)for(let p=0;p<e.length-1;p++){let S=p+x*e.length,R=S,Y=S+e.length,k=S+e.length+1,w=S+1;s.push(R,Y,w),s.push(k,w,Y)}this.setIndex(s),this.setAttribute("position",new dt(r,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.points,e.segments,e.phiStart,e.phiLength)}}class Di extends Pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],o=[],l=[],h=new se,c=new Pe;r.push(0,0,0),o.push(0,0,1),l.push(0.5,0.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*i;h.x=e*Math.cos(m),h.y=e*Math.sin(m),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends Pt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],f=[],m=[],d=0,_=[],E=n/2,v=0;if(x(),r===!1){if(e>0)p(!0);if(t>0)p(!1)}this.setIndex(c),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function x(){let S=new se,R=new se,Y=0,k=(t-e)/n;for(let w=0;w<=s;w++){let ee=[],oe=w/s,A=oe*(t-e)+e;for(let G=0;G<=i;G++){let re=G/i,me=re*l+o,Me=Math.sin(me),ye=Math.cos(me);R.x=A*Me,R.y=-oe*n+E,R.z=A*ye,u.push(R.x,R.y,R.z),S.set(Me,k,ye).normalize(),f.push(S.x,S.y,S.z),m.push(re,1-oe),ee.push(d++)}_.push(ee)}for(let w=0;w<i;w++)for(let ee=0;ee<s;ee++){let oe=_[ee][w],A=_[ee+1][w],G=_[ee+1][w+1],re=_[ee][w+1];if(e>0)c.push(oe,A,re),Y+=3;if(t>0)c.push(A,G,re),Y+=3}h.addGroup(v,Y,0),v+=Y}function p(S){let R=d,Y=new Pe,k=new se,w=0,ee=S===!0?e:t,oe=S===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,E*oe,0),f.push(0,oe,0),m.push(0.5,0.5),d++;let A=d;for(let G=0;G<=i;G++){let me=G/i*l+o,Me=Math.cos(me),ye=Math.sin(me);k.x=ee*ye,k.y=E*oe,k.z=ee*Me,u.push(k.x,k.y,k.z),f.push(0,oe,0),Y.x=Me*0.5+0.5,Y.y=ye*0.5*oe+0.5,m.push(Y.x,Y.y),d++}for(let G=0;G<i;G++){let re=R+G,me=A+G;if(S===!0)c.push(me,me+1,re);else c.push(me+1,me,re);w+=3}h.addGroup(v,w,S===!0?1:2),v+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zo extends Pt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),h(n),c(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(x){let p=new se,S=new se,R=new se;for(let Y=0;Y<t.length;Y+=3)m(t[Y+0],p),m(t[Y+1],S),m(t[Y+2],R),l(p,S,R,x)}function l(x,p,S,R){let Y=R+1,k=[];for(let w=0;w<=Y;w++){k[w]=[];let ee=x.clone().lerp(S,w/Y),oe=p.clone().lerp(S,w/Y),A=Y-w;for(let G=0;G<=A;G++)if(G===0&&w===Y)k[w][G]=ee;else k[w][G]=ee.clone().lerp(oe,G/A)}for(let w=0;w<Y;w++)for(let ee=0;ee<2*(Y-w)-1;ee++){let oe=Math.floor(ee/2);if(ee%2===0)f(k[w][oe+1]),f(k[w+1][oe]),f(k[w][oe]);else f(k[w][oe+1]),f(k[w+1][oe+1]),f(k[w+1][oe])}}function h(x){let p=new se;for(let S=0;S<s.length;S+=3)p.x=s[S+0],p.y=s[S+1],p.z=s[S+2],p.normalize().multiplyScalar(x),s[S+0]=p.x,s[S+1]=p.y,s[S+2]=p.z}function c(){let x=new se;for(let p=0;p<s.length;p+=3){x.x=s[p+0],x.y=s[p+1],x.z=s[p+2];let S=E(x)/2/Math.PI+0.5,R=v(x)/Math.PI+0.5;r.push(S,1-R)}d(),u()}function u(){for(let x=0;x<r.length;x+=6){let p=r[x+0],S=r[x+2],R=r[x+4],Y=Math.max(p,S,R),k=Math.min(p,S,R);if(Y>0.9&&k<0.1){if(p<0.2)r[x+0]+=1;if(S<0.2)r[x+2]+=1;if(R<0.2)r[x+4]+=1}}}function f(x){s.push(x.x,x.y,x.z)}function m(x,p){let S=x*3;p.x=e[S+0],p.y=e[S+1],p.z=e[S+2]}function d(){let x=new se,p=new se,S=new se,R=new se,Y=new Pe,k=new Pe,w=new Pe;for(let ee=0,oe=0;ee<s.length;ee+=9,oe+=6){x.set(s[ee+0],s[ee+1],s[ee+2]),p.set(s[ee+3],s[ee+4],s[ee+5]),S.set(s[ee+6],s[ee+7],s[ee+8]),Y.set(r[oe+0],r[oe+1]),k.set(r[oe+2],r[oe+3]),w.set(r[oe+4],r[oe+5]),R.copy(x).add(p).add(S).divideScalar(3);let A=E(R);_(Y,oe+0,x,A),_(k,oe+2,p,A),_(w,oe+4,S,A)}}function _(x,p,S,R){if(R<0&&x.x===1)r[p]=x.x-1;if(S.x===0&&S.z===0)r[p]=R/2/Math.PI+0.5}function E(x){return Math.atan2(x.z,-x.x)}function v(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.vertices,e.indices,e.radius,e.details)}}class en extends Ts{constructor(e){super(e);this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ts().fromJSON(i))}return this}}var B0={triangulate:function(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=ql(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let l,h,c,u,f,m,d;if(i)r=b0(e,t,r,n);if(e.length>80*n){l=c=e[0],h=u=e[1];for(let _=n;_<s;_+=n){if(f=e[_],m=e[_+1],f<l)l=f;if(m<h)h=m;if(f>c)c=f;if(m>u)u=m}d=Math.max(c-l,u-h),d=d!==0?32767/d:0}return ws(r,o,n,l,h,d,0),o}};function ql(e,t,n,i,s){let r,o;if(s===N0(e,t,n,i)>0)for(r=t;r<n;r+=i)o=fl(r,e[r],e[r+1],o);else for(r=n-i;r>=t;r-=i)o=fl(r,e[r],e[r+1],o);if(o&&Fr(o,o.next))Ds(o),o=o.next;return o}function Ti(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Fr(n,n.next)||Ut(n.prev,n,n.next)===0)){if(Ds(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ws(e,t,n,i,s,r,o){if(!e)return;if(!o&&r)D0(e,i,s,r);let l=e,h,c;while(e.prev!==e.next){if(h=e.prev,c=e.next,r?y0(e,i,s,r):E0(e)){t.push(h.i/n|0),t.push(e.i/n|0),t.push(c.i/n|0),Ds(e),e=c.next,l=c.next;continue}if(e=c,e===l){if(!o)ws(Ti(e),t,n,i,s,r,1);else if(o===1)e=A0(Ti(e),t,n),ws(e,t,n,i,s,r,2);else if(o===2)S0(e,t,n,i,s,r);break}}}function E0(e){let t=e.prev,n=e,i=e.next;if(Ut(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,l=t.y,h=n.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,f=l<h?l<c?l:c:h<c?h:c,m=s>r?s>o?s:o:r>o?r:o,d=l>h?l>c?l:c:h>c?h:c,_=i.next;while(_!==t){if(_.x>=u&&_.x<=m&&_.y>=f&&_.y<=d&&qi(s,l,r,h,o,c,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function y0(e,t,n,i){let s=e.prev,r=e,o=e.next;if(Ut(s,r,o)>=0)return!1;let l=s.x,h=r.x,c=o.x,u=s.y,f=r.y,m=o.y,d=l<h?l<c?l:c:h<c?h:c,_=u<f?u<m?u:m:f<m?f:m,E=l>h?l>c?l:c:h>c?h:c,v=u>f?u>m?u:m:f>m?f:m,x=Do(d,_,t,n,i),p=Do(E,v,t,n,i),{prevZ:S,nextZ:R}=e;while(S&&S.z>=x&&R&&R.z<=p){if(S.x>=d&&S.x<=E&&S.y>=_&&S.y<=v&&S!==s&&S!==o&&qi(l,u,h,f,c,m,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,R.x>=d&&R.x<=E&&R.y>=_&&R.y<=v&&R!==s&&R!==o&&qi(l,u,h,f,c,m,R.x,R.y)&&Ut(R.prev,R,R.next)>=0)return!1;R=R.nextZ}while(S&&S.z>=x){if(S.x>=d&&S.x<=E&&S.y>=_&&S.y<=v&&S!==s&&S!==o&&qi(l,u,h,f,c,m,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(R&&R.z<=p){if(R.x>=d&&R.x<=E&&R.y>=_&&R.y<=v&&R!==s&&R!==o&&qi(l,u,h,f,c,m,R.x,R.y)&&Ut(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function A0(e,t,n){let i=e;do{let s=i.prev,r=i.next.next;if(!Fr(s,r)&&Zl(s,i,i.next,r)&&Is(s,r)&&Is(r,s))t.push(s.i/n|0),t.push(i.i/n|0),t.push(r.i/n|0),Ds(i),Ds(i.next),i=e=r;i=i.next}while(i!==e);return Ti(i)}function S0(e,t,n,i,s,r){let o=e;do{let l=o.next.next;while(l!==o.prev){if(o.i!==l.i&&G0(o,l)){let h=jl(o,l);o=Ti(o,o.next),h=Ti(h,h.next),ws(o,t,n,i,s,r,0),ws(h,t,n,i,s,r,0);return}l=l.next}o=o.next}while(o!==e)}function b0(e,t,n,i){let s=[],r,o,l,h,c;for(r=0,o=t.length;r<o;r++){if(l=t[r]*i,h=r<o-1?t[r+1]*i:e.length,c=ql(e,l,h,i,!1),c===c.next)c.steiner=!0;s.push(R0(c))}s.sort(C0);for(r=0;r<s.length;r++)n=T0(s[r],n);return n}function C0(e,t){return e.x-t.x}function T0(e,t){let n=w0(e,t);if(!n)return t;let i=jl(n,e);return Ti(i,i.next),Ti(n,n.next)}function w0(e,t){let n=t,i=-1/0,s,{x:r,y:o}=e;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let m=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(m<=r&&m>i){if(i=m,s=n.x<n.next.x?n:n.next,m===r)return s}}n=n.next}while(n!==t);if(!s)return null;let l=s,h=s.x,c=s.y,u=1/0,f;n=s;do{if(r>=n.x&&n.x>=h&&r!==n.x&&qi(o<c?r:i,o,h,c,o<c?i:r,o,n.x,n.y)){if(f=Math.abs(o-n.y)/(r-n.x),Is(n,e)&&(f<u||f===u&&(n.x>s.x||n.x===s.x&&I0(s,n))))s=n,u=f}n=n.next}while(n!==l);return s}function I0(e,t){return Ut(e.prev,e,t.prev)<0&&Ut(t.next,e,e.next)<0}function D0(e,t,n,i){let s=e;do{if(s.z===0)s.z=Do(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,F0(s)}function F0(e){let t,n,i,s,r,o,l,h,c=1;do{n=e,e=null,r=null,o=0;while(n){o++,i=n,l=0;for(t=0;t<c;t++)if(l++,i=i.nextZ,!i)break;h=c;while(l>0||h>0&&i){if(l!==0&&(h===0||!i||n.z<=i.z))s=n,n=n.nextZ,l--;else s=i,i=i.nextZ,h--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}n=i}r.nextZ=null,c*=2}while(o>1);return e}function Do(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function R0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function qi(e,t,n,i,s,r,o,l){return(s-o)*(t-l)>=(e-o)*(r-l)&&(e-o)*(i-l)>=(n-o)*(t-l)&&(n-o)*(r-l)>=(s-o)*(i-l)}function G0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!L0(e,t)&&(Is(e,t)&&Is(t,e)&&P0(e,t)&&(Ut(e.prev,e,t.prev)||Ut(e,t.prev,t))||Fr(e,t)&&Ut(e.prev,e,e.next)>0&&Ut(t.prev,t,t.next)>0)}function Ut(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Fr(e,t){return e.x===t.x&&e.y===t.y}function Zl(e,t,n,i){let s=_r(Ut(e,t,n)),r=_r(Ut(e,t,i)),o=_r(Ut(n,i,e)),l=_r(Ut(n,i,t));if(s!==r&&o!==l)return!0;if(s===0&&xr(e,n,t))return!0;if(r===0&&xr(e,i,t))return!0;if(o===0&&xr(n,e,i))return!0;if(l===0&&xr(n,t,i))return!0;return!1}function xr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function _r(e){return e>0?1:e<0?-1:0}function L0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Zl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Is(e,t){return Ut(e.prev,e,e.next)<0?Ut(e,t,e.next)>=0&&Ut(e,e.prev,t)>=0:Ut(e,t,e.prev)<0||Ut(e,e.next,t)<0}function P0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function jl(e,t){let n=new Fo(e.i,e.x,e.y),i=new Fo(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function fl(e,t,n,i){let s=new Fo(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ds(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Fo(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N0(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}class hi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return hi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];dl(e),pl(n,e);let r=e.length;t.forEach(dl);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,pl(n,t[l]);let o=B0.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function dl(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function pl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Sn extends Pt{constructor(e=new en([new Pe(0.5,0.5),new Pe(-0.5,0.5),new Pe(-0.5,-0.5),new Pe(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];r(h)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(s,2)),this.computeVertexNormals();function r(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:0.2,d=t.bevelSize!==void 0?t.bevelSize:m-0.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,E=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:H0,p,S=!1,R,Y,k,w;if(v)p=v.getSpacedPoints(c),S=!0,f=!1,R=v.computeFrenetFrames(c,!1),Y=new se,k=new se,w=new se;if(!f)E=0,m=0,d=0,_=0;let ee=o.extractPoints(h),{shape:oe,holes:A}=ee;if(!hi.isClockWise(oe)){oe=oe.reverse();for(let Re=0,ne=A.length;Re<ne;Re++){let ke=A[Re];if(hi.isClockWise(ke))A[Re]=ke.reverse()}}let re=hi.triangulateShape(oe,A),me=oe;for(let Re=0,ne=A.length;Re<ne;Re++){let ke=A[Re];oe=oe.concat(ke)}function Me(Re,ne,ke){if(!ne)console.error("THREE.ExtrudeGeometry: vec does not exist");return Re.clone().addScaledVector(ne,ke)}let ye=oe.length,ve=re.length;function He(Re,ne,ke){let ue,be,Ke,at=Re.x-ne.x,et=Re.y-ne.y,st=ke.x-Re.x,ie=ke.y-Re.y,N=at*at+et*et,Ee=at*ie-et*st;if(Math.abs(Ee)>Number.EPSILON){let Te=Math.sqrt(N),De=Math.sqrt(st*st+ie*ie),Ie=ne.x-et/Te,ut=ne.y+at/Te,Xe=ke.x-ie/De,$e=ke.y+st/De,gt=((Xe-Ie)*ie-($e-ut)*st)/(at*ie-et*st);ue=Ie+at*gt-Re.x,be=ut+et*gt-Re.y;let Ue=ue*ue+be*be;if(Ue<=2)return new Pe(ue,be);else Ke=Math.sqrt(Ue/2)}else{let Te=!1;if(at>Number.EPSILON){if(st>Number.EPSILON)Te=!0}else if(at<-Number.EPSILON){if(st<-Number.EPSILON)Te=!0}else if(Math.sign(et)===Math.sign(ie))Te=!0;if(Te)ue=-et,be=at,Ke=Math.sqrt(N);else ue=at,be=et,Ke=Math.sqrt(N/2)}return new Pe(ue/Ke,be/Ke)}let xe=[];for(let Re=0,ne=me.length,ke=ne-1,ue=Re+1;Re<ne;Re++,ke++,ue++){if(ke===ne)ke=0;if(ue===ne)ue=0;xe[Re]=He(me[Re],me[ke],me[ue])}let We=[],qe,Ve=xe.concat();for(let Re=0,ne=A.length;Re<ne;Re++){let ke=A[Re];qe=[];for(let ue=0,be=ke.length,Ke=be-1,at=ue+1;ue<be;ue++,Ke++,at++){if(Ke===be)Ke=0;if(at===be)at=0;qe[ue]=He(ke[ue],ke[Ke],ke[at])}We.push(qe),Ve=Ve.concat(qe)}for(let Re=0;Re<E;Re++){let ne=Re/E,ke=m*Math.cos(ne*Math.PI/2),ue=d*Math.sin(ne*Math.PI/2)+_;for(let be=0,Ke=me.length;be<Ke;be++){let at=Me(me[be],xe[be],ue);tt(at.x,at.y,-ke)}for(let be=0,Ke=A.length;be<Ke;be++){let at=A[be];qe=We[be];for(let et=0,st=at.length;et<st;et++){let ie=Me(at[et],qe[et],ue);tt(ie.x,ie.y,-ke)}}}let ht=d+_;for(let Re=0;Re<ye;Re++){let ne=f?Me(oe[Re],Ve[Re],ht):oe[Re];if(!S)tt(ne.x,ne.y,0);else k.copy(R.normals[0]).multiplyScalar(ne.x),Y.copy(R.binormals[0]).multiplyScalar(ne.y),w.copy(p[0]).add(k).add(Y),tt(w.x,w.y,w.z)}for(let Re=1;Re<=c;Re++)for(let ne=0;ne<ye;ne++){let ke=f?Me(oe[ne],Ve[ne],ht):oe[ne];if(!S)tt(ke.x,ke.y,u/c*Re);else k.copy(R.normals[Re]).multiplyScalar(ke.x),Y.copy(R.binormals[Re]).multiplyScalar(ke.y),w.copy(p[Re]).add(k).add(Y),tt(w.x,w.y,w.z)}for(let Re=E-1;Re>=0;Re--){let ne=Re/E,ke=m*Math.cos(ne*Math.PI/2),ue=d*Math.sin(ne*Math.PI/2)+_;for(let be=0,Ke=me.length;be<Ke;be++){let at=Me(me[be],xe[be],ue);tt(at.x,at.y,u+ke)}for(let be=0,Ke=A.length;be<Ke;be++){let at=A[be];qe=We[be];for(let et=0,st=at.length;et<st;et++){let ie=Me(at[et],qe[et],ue);if(!S)tt(ie.x,ie.y,u+ke);else tt(ie.x,ie.y+p[c-1].y,p[c-1].x+ke)}}}we(),Je();function we(){let Re=i.length/3;if(f){let ne=0,ke=ye*ne;for(let ue=0;ue<ve;ue++){let be=re[ue];Qe(be[2]+ke,be[1]+ke,be[0]+ke)}ne=c+E*2,ke=ye*ne;for(let ue=0;ue<ve;ue++){let be=re[ue];Qe(be[0]+ke,be[1]+ke,be[2]+ke)}}else{for(let ne=0;ne<ve;ne++){let ke=re[ne];Qe(ke[2],ke[1],ke[0])}for(let ne=0;ne<ve;ne++){let ke=re[ne];Qe(ke[0]+ye*c,ke[1]+ye*c,ke[2]+ye*c)}}n.addGroup(Re,i.length/3-Re,0)}function Je(){let Re=i.length/3,ne=0;it(me,ne),ne+=me.length;for(let ke=0,ue=A.length;ke<ue;ke++){let be=A[ke];it(be,ne),ne+=be.length}n.addGroup(Re,i.length/3-Re,1)}function it(Re,ne){let ke=Re.length;while(--ke>=0){let ue=ke,be=ke-1;if(be<0)be=Re.length-1;for(let Ke=0,at=c+E*2;Ke<at;Ke++){let et=ye*Ke,st=ye*(Ke+1),ie=ne+ue+et,N=ne+be+et,Ee=ne+be+st,Te=ne+ue+st;je(ie,N,Ee,Te)}}}function tt(Re,ne,ke){l.push(Re),l.push(ne),l.push(ke)}function Qe(Re,ne,ke){Et(Re),Et(ne),Et(ke);let ue=i.length/3,be=x.generateTopUV(n,i,ue-3,ue-2,ue-1);ct(be[0]),ct(be[1]),ct(be[2])}function je(Re,ne,ke,ue){Et(Re),Et(ne),Et(ue),Et(ne),Et(ke),Et(ue);let be=i.length/3,Ke=x.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);ct(Ke[0]),ct(Ke[1]),ct(Ke[3]),ct(Ke[1]),ct(Ke[2]),ct(Ke[3])}function Et(Re){i.push(l[Re*3+0]),i.push(l[Re*3+1]),i.push(l[Re*3+2])}function ct(Re){s.push(Re.x),s.push(Re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return U0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new yr[i.type]().fromJSON(i);return new Sn(n,e.options)}}var H0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],l=t[i*3],h=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Pe(r,o),new Pe(l,h),new Pe(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],l=t[n*3+1],h=t[n*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],m=t[s*3],d=t[s*3+1],_=t[s*3+2],E=t[r*3],v=t[r*3+1],x=t[r*3+2];if(Math.abs(l-u)<Math.abs(o-c))return[new Pe(o,1-h),new Pe(c,1-f),new Pe(m,1-_),new Pe(E,1-x)];else return[new Pe(l,1-h),new Pe(u,1-f),new Pe(d,1-_),new Pe(v,1-x)]}};function U0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Rr extends Zo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rr(e.radius,e.detail)}}class Gr extends Pt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],h=[],c=[],u=e,f=(t-e)/i,m=new se,d=new Pe;for(let _=0;_<=i;_++){for(let E=0;E<=n;E++){let v=s+E/n*r;m.x=u*Math.cos(v),m.y=u*Math.sin(v),l.push(m.x,m.y,m.z),h.push(0,0,1),d.x=(m.x/t+1)/2,d.y=(m.y/t+1)/2,c.push(d.x,d.y)}u+=f}for(let _=0;_<i;_++){let E=_*(n+1);for(let v=0;v<n;v++){let x=v+E,p=x,S=x+n+1,R=x+n+2,Y=x+1;o.push(p,S,Y),o.push(S,R,Y)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class fi extends Pt{constructor(e=new en([new Pe(0,0.5),new Pe(-0.5,-0.5),new Pe(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(i,3)),this.setAttribute("normal",new dt(s,3)),this.setAttribute("uv",new dt(r,2));function h(c){let u=i.length/3,f=c.extractPoints(t),{shape:m,holes:d}=f;if(hi.isClockWise(m)===!1)m=m.reverse();for(let E=0,v=d.length;E<v;E++){let x=d[E];if(hi.isClockWise(x)===!0)d[E]=x.reverse()}let _=hi.triangulateShape(m,d);for(let E=0,v=d.length;E<v;E++){let x=d[E];m=m.concat(x)}for(let E=0,v=m.length;E<v;E++){let x=m[E];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let E=0,v=_.length;E<v;E++){let x=_[E],p=x[0]+u,S=x[1]+u,R=x[2]+u;n.push(p,S,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return O0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new fi(n,e.curveSegments)}}function O0(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class Ht extends Pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),h=0,c=[],u=new se,f=new se,m=[],d=[],_=[],E=[];for(let v=0;v<=n;v++){let x=[],p=v/n,S=0;if(v===0&&r===0)S=0.5/t;else if(v===n&&l===Math.PI)S=-0.5/t;for(let R=0;R<=t;R++){let Y=R/t;u.x=-e*Math.cos(i+Y*s)*Math.sin(r+p*o),u.y=e*Math.cos(r+p*o),u.z=e*Math.sin(i+Y*s)*Math.sin(r+p*o),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),E.push(Y+S,1-p),x.push(h++)}c.push(x)}for(let v=0;v<n;v++)for(let x=0;x<t;x++){let p=c[v][x+1],S=c[v][x],R=c[v+1][x],Y=c[v+1][x+1];if(v!==0||r>0)m.push(p,S,Y);if(v!==n-1||l<Math.PI)m.push(S,R,Y)}this.setIndex(m),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kt extends Pt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],l=[],h=[],c=new se,u=new se,f=new se;for(let m=0;m<=n;m++)for(let d=0;d<=i;d++){let _=d/i*s,E=m/n*Math.PI*2;u.x=(e+t*Math.cos(E))*Math.cos(_),u.y=(e+t*Math.cos(E))*Math.sin(_),u.z=t*Math.sin(E),o.push(u.x,u.y,u.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(d/i),h.push(m/n)}for(let m=1;m<=n;m++)for(let d=1;d<=i;d++){let _=(i+1)*m+d-1,E=(i+1)*(m-1)+d-1,v=(i+1)*(m-1)+d,x=(i+1)*m+d;r.push(_,E,x),r.push(E,v,x)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pn extends Pt{constructor(e=new qo(new se(-1,-1,0),new se(-1,1,0),new se(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new se,l=new se,h=new Pe,c=new se,u=[],f=[],m=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function _(){for(let p=0;p<t;p++)E(p);E(s===!1?t:0),x(),v()}function E(p){c=e.getPointAt(p/t,c);let S=r.normals[p],R=r.binormals[p];for(let Y=0;Y<=i;Y++){let k=Y/i*Math.PI*2,w=Math.sin(k),ee=-Math.cos(k);l.x=ee*S.x+w*R.x,l.y=ee*S.y+w*R.y,l.z=ee*S.z+w*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,u.push(o.x,o.y,o.z)}}function v(){for(let p=1;p<=t;p++)for(let S=1;S<=i;S++){let R=(i+1)*(p-1)+(S-1),Y=(i+1)*p+(S-1),k=(i+1)*p+S,w=(i+1)*(p-1)+S;d.push(R,Y,w),d.push(Y,k,w)}}function x(){for(let p=0;p<=t;p++)for(let S=0;S<=i;S++)h.x=p/t,h.y=S/i,m.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pn(new yr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function vr(e,t,n){if(!e||!n&&e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function k0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Us{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class $l extends Us{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,l=2*n-t;break;case 2402:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let h=(n-t)*0.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,d=(n-t)/(i-t),_=d*d,E=_*d,v=-f*E+2*f*_-f*d,x=(1+f)*E+(-1.5-2*f)*_+(-0.5+f)*d+1,p=(-1-m)*E+(1.5+m)*_+0.5*d,S=m*E-m*_;for(let R=0;R!==o;++R)s[R]=v*r[c+R]+x*r[h+R]+p*r[l+R]+S*r[u+R];return s}}class ec extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(i-t),u=1-c;for(let f=0;f!==o;++f)s[f]=r[h+f]*u+r[l+f]*c;return s}}class tc extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class kn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vr(t,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vr(e.times,Array),values:vr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l==="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0){if(k0(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(!i){let u=o*n,f=u-n,m=u+n;for(let d=0;d!==n;++d){let _=t[u+d];if(_!==t[f+d]||_!==t[m+d]){l=!0;break}}}else l=!0;if(l){if(o!==r){e[r]=e[o];let u=o*n,f=r*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,h=0;h!==n;++h)t[l+h]=t[o+h];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=2301;class os extends kn{constructor(e,t,n){super(e,t,n)}}os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=2300;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;class nc extends kn{}nc.prototype.ValueTypeName="color";class ic extends kn{}ic.prototype.ValueTypeName="number";class sc extends Us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),h=e*o;for(let c=h+o;h!==c;h+=4)Gn.slerpFlat(s,0,r,h-o,r,h,l);return s}}class jo extends kn{InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}}jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;class as extends kn{constructor(e,t,n){super(e,t,n)}}as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=2300;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;class rc extends kn{}rc.prototype.ValueTypeName="vector";var ml={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class oc{constructor(e,t,n){let i=this,s=!1,r=0,o=0,l=void 0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(l)return l(c);return c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);if(u!==-1)h.splice(u,2);return this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let m=h[u],d=h[u+1];if(m.global)m.lastIndex=0;if(m.test(c))return d}return null}}}var z0=new oc;class Lr{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={};class ac extends Error{constructor(e,t){super(e);this.response=t}}class lc extends Lr{constructor(e){super(e)}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=ml.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0),s;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then((h)=>{if(h.status===200||h.status===0){if(h.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=Zn[e],u=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),m=f?parseInt(f):0,d=m!==0,_=0,E=new ReadableStream({start(v){x();function x(){u.read().then(({done:p,value:S})=>{if(p)v.close();else{_+=S.byteLength;let R=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:m});for(let Y=0,k=c.length;Y<k;Y++){let w=c[Y];if(w.onProgress)w.onProgress(R)}v.enqueue(S),x()}},(p)=>{v.error(p)})}}});return new Response(E)}else throw new ac(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then((h)=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then((c)=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();else{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return h.arrayBuffer().then((d)=>m.decode(d))}}}).then((h)=>{ml.add(e,h);let c=Zn[e];delete Zn[e];for(let u=0,f=c.length;u<f;u++){let m=c[u];if(m.onLoad)m.onLoad(h)}}).catch((h)=>{let c=Zn[e];if(c===void 0)throw this.manager.itemError(e),h;delete Zn[e];for(let u=0,f=c.length;u<f;u++){let m=c[u];if(m.onError)m.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class $o extends Lr{constructor(e){super(e)}load(e,t,n,i){let s=this,r=new rs,o=new lc(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let h;try{h=s.parse(l)}catch(c){if(i!==void 0)i(c);else{console.error(c);return}}if(h.image!==void 0)r.image=h.image;else if(h.data!==void 0)r.image.width=h.width,r.image.height=h.height,r.image.data=h.data;if(r.wrapS=h.wrapS!==void 0?h.wrapS:1001,r.wrapT=h.wrapT!==void 0?h.wrapT:1001,r.magFilter=h.magFilter!==void 0?h.magFilter:1006,r.minFilter=h.minFilter!==void 0?h.minFilter:1006,r.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0)r.colorSpace=h.colorSpace;if(h.flipY!==void 0)r.flipY=h.flipY;if(h.format!==void 0)r.format=h.format;if(h.type!==void 0)r.type=h.type;if(h.mipmaps!==void 0)r.mipmaps=h.mipmaps,r.minFilter=1008;if(h.mipmapCount===1)r.minFilter=1006;if(h.generateMipmaps!==void 0)r.generateMipmaps=h.generateMipmaps;if(r.needsUpdate=!0,t)t(r,h)},n,i),r}}var ea="\\[\\]\\.:\\/",J0=new RegExp("["+ea+"]","g"),ta="[^"+ea+"]",K0="[^"+ea.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",ta),W0=/(WCOD+)?/.source.replace("WCOD",K0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ta),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ta),Q0=new RegExp("^"+V0+W0+X0+Y0+"$"),q0=["material","materials","bones","map"];class cc{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Gt{constructor(e,t,n){this.path=t,this.parsedPath=n||Gt.parseTrackName(t),this.node=Gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Gt(e,t,n);else return new Gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=Q0.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(q0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[i];if(r===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.needsUpdate!==void 0)o=this.Versioning.NeedsUpdate;else if(e.matrixWorldNeedsUpdate!==void 0)o=this.Versioning.MatrixWorldNeedsUpdate;let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)l=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))l=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Gt.Composite=cc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var gl=new wt;class Pr{constructor(e,t,n=0,i=1/0){this.ray=new Ho(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gl),this}intersectObject(e,t=!0,n=[]){return Ro(e,this,n,t),n.sort(xl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ro(e[i],this,n,t);return n.sort(xl),n}}function xl(e,t){return e.distance-t.distance}function Ro(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let o=0,l=r.length;o<l;o++)Ro(r[o],t,n,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="169";class ia extends $o{constructor(e){super(e);this.type=On}parse(e){let r=function(w,ee){switch(w){case 1:throw Error("THREE.RGBELoader: Read Error: "+(ee||""));case 2:throw Error("THREE.RGBELoader: Write Error: "+(ee||""));case 3:throw Error("THREE.RGBELoader: Bad File Format: "+(ee||""));default:case 4:throw Error("THREE.RGBELoader: Memory Error: "+(ee||""))}},u=function(w,ee,oe){ee=!ee?1024:ee;let G=w.pos,re=-1,me=0,Me="",ye=String.fromCharCode.apply(null,new Uint16Array(w.subarray(G,G+128)));while(0>(re=ye.indexOf(`
`))&&me<ee&&G<w.byteLength)Me+=ye,me+=ye.length,G+=128,ye+=String.fromCharCode.apply(null,new Uint16Array(w.subarray(G,G+128)));if(-1<re){if(oe!==!1)w.pos+=me+re+1;return Me+ye.slice(0,re)}return!1},f=function(w){let ee=/^#\?(\S+)/,oe=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,G=/^\s*FORMAT=(\S+)\s*$/,re=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,me={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},Me,ye;if(w.pos>=w.byteLength||!(Me=u(w)))r(1,"no header found");if(!(ye=Me.match(ee)))r(3,"bad initial token");me.valid|=1,me.programtype=ye[1],me.string+=Me+`
`;while(!0){if(Me=u(w),Me===!1)break;if(me.string+=Me+`
`,Me.charAt(0)==="#"){me.comments+=Me+`
`;continue}if(ye=Me.match(oe))me.gamma=parseFloat(ye[1]);if(ye=Me.match(A))me.exposure=parseFloat(ye[1]);if(ye=Me.match(G))me.valid|=2,me.format=ye[1];if(ye=Me.match(re))me.valid|=4,me.height=parseInt(ye[1],10),me.width=parseInt(ye[2],10);if(me.valid&2&&me.valid&4)break}if(!(me.valid&2))r(3,"missing format specifier");if(!(me.valid&4))r(3,"missing image size specifier");return me},m=function(w,ee,oe){let A=ee;if(A<8||A>32767||(w[0]!==2||w[1]!==2||w[2]&128))return new Uint8Array(w);if(A!==(w[2]<<8|w[3]))r(3,"wrong scanline width");let G=new Uint8Array(4*ee*oe);if(!G.length)r(4,"unable to allocate buffer space");let re=0,me=0,Me=4*A,ye=new Uint8Array(4),ve=new Uint8Array(Me),He=oe;while(He>0&&me<w.byteLength){if(me+4>w.byteLength)r(1);if(ye[0]=w[me++],ye[1]=w[me++],ye[2]=w[me++],ye[3]=w[me++],ye[0]!=2||ye[1]!=2||(ye[2]<<8|ye[3])!=A)r(3,"bad rgbe scanline format");let xe=0,We;while(xe<Me&&me<w.byteLength){We=w[me++];let Ve=We>128;if(Ve)We-=128;if(We===0||xe+We>Me)r(3,"bad scanline data");if(Ve){let ht=w[me++];for(let we=0;we<We;we++)ve[xe++]=ht}else ve.set(w.subarray(me,me+We),xe),xe+=We,me+=We}let qe=A;for(let Ve=0;Ve<qe;Ve++){let ht=0;G[re]=ve[Ve+ht],ht+=A,G[re+1]=ve[Ve+ht],ht+=A,G[re+2]=ve[Ve+ht],ht+=A,G[re+3]=ve[Ve+ht],re+=4}He--}return G},d=function(w,ee,oe,A){let G=w[ee+3],re=Math.pow(2,G-128)/255;oe[A+0]=w[ee+0]*re,oe[A+1]=w[ee+1]*re,oe[A+2]=w[ee+2]*re,oe[A+3]=1},_=function(w,ee,oe,A){let G=w[ee+3],re=Math.pow(2,G-128)/255;oe[A+0]=Rs.toHalfFloat(Math.min(w[ee+0]*re,65504)),oe[A+1]=Rs.toHalfFloat(Math.min(w[ee+1]*re,65504)),oe[A+2]=Rs.toHalfFloat(Math.min(w[ee+2]*re,65504)),oe[A+3]=Rs.toHalfFloat(1)},E=new Uint8Array(e);E.pos=0;let v=f(E),{width:x,height:p}=v,S=m(E.subarray(E.pos),x,p),R,Y,k;switch(this.type){case Ar:k=S.length/4;let w=new Float32Array(k*4);for(let oe=0;oe<k;oe++)d(S,oe*4,w,oe*4);R=w,Y=Ar;break;case On:k=S.length/4;let ee=new Uint16Array(k*4);for(let oe=0;oe<k;oe++)_(S,oe*4,ee,oe*4);R=ee,Y=On;break;default:throw Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:p,data:R,header:v.string,gamma:v.gamma,exposure:v.exposure,type:Y}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(r,o){switch(r.type){case Ar:case On:r.colorSpace=Al,r.minFilter=ui,r.magFilter=ui,r.generateMipmaps=!1,r.flipY=!0;break}if(t)t(r,o)}return super.load(e,s,n,i)}}var Os=new se;function bn(e,t,n,i,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),h=Math.PI/4;Os.copy(t),Os[i]=0,Os.normalize();let c=0.5*o/(o+l),u=1-Os.angleTo(e)/h;if(Math.sign(Os[n])===1)return u*c;else return l/(o+l)+c+c*(1-u)}class Pn extends dn{constructor(e=1,t=1,n=1,i=2,s=0.1){i=i*2+1,s=Math.min(e/2,t/2,n/2,s);super(1,1,1,i,i,i);if(i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new se,l=new se,h=new se(e,t,n).divideScalar(2).subScalar(s),c=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=c.length/6,d=new se,_=0.5/i;for(let E=0,v=0;E<c.length;E+=3,v+=2)switch(o.fromArray(c,E),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),c[E+0]=h.x*Math.sign(o.x)+l.x*s,c[E+1]=h.y*Math.sign(o.y)+l.y*s,c[E+2]=h.z*Math.sign(o.z)+l.z*s,u[E+0]=l.x,u[E+1]=l.y,u[E+2]=l.z,Math.floor(E/m)){case 0:d.set(1,0,0),f[v+0]=bn(d,l,"z","y",s,n),f[v+1]=1-bn(d,l,"y","z",s,t);break;case 1:d.set(-1,0,0),f[v+0]=1-bn(d,l,"z","y",s,n),f[v+1]=1-bn(d,l,"y","z",s,t);break;case 2:d.set(0,1,0),f[v+0]=1-bn(d,l,"x","z",s,e),f[v+1]=bn(d,l,"z","x",s,n);break;case 3:d.set(0,-1,0),f[v+0]=1-bn(d,l,"x","z",s,e),f[v+1]=1-bn(d,l,"z","x",s,n);break;case 4:d.set(0,0,1),f[v+0]=1-bn(d,l,"x","y",s,e),f[v+1]=1-bn(d,l,"y","x",s,t);break;case 5:d.set(0,0,-1),f[v+0]=bn(d,l,"x","y",s,e),f[v+1]=1-bn(d,l,"y","x",s,t);break}}}function Nr(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},o={},l=e[0].morphTargetsRelative,h=new Pt,c=0;for(let u=0;u<e.length;++u){let f=e[u],m=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;if(r[d]===void 0)r[d]=[];r[d].push(f.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(o[d]===void 0)o[d]=[];o[d].push(f.morphAttributes[d])}if(t){let d;if(n)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,d,u),c+=d}}if(n){let u=0,f=[];for(let m=0;m<e.length;++m){let d=e[m].index;for(let _=0;_<d.count;++_)f.push(d.getX(_)+u);u+=e[m].attributes.position.count}h.setIndex(f)}for(let u in r){let f=hc(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;h.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[u]=[];for(let m=0;m<f;++m){let d=[];for(let E=0;E<o[u].length;++E)d.push(o[u][E][m]);let _=hc(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;h.morphAttributes[u].push(_)}}return h}function hc(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let u=e[c];if(t===void 0)t=u.array.constructor;if(t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=u.itemSize;if(n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=u.normalized;if(i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=u.gpuType;if(s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*n}let o=new t(r),l=new $t(o,n,i),h=0;for(let c=0;c<e.length;++c){let u=e[c];if(u.isInterleavedBufferAttribute){let f=h/n;for(let m=0,d=u.count;m<d;m++)for(let _=0;_<n;_++){let E=u.getComponent(m,_);l.setComponent(m+f,_,E)}}else o.set(u.array,h);h+=u.count*n}if(s!==void 0)l.gpuType=s;return l}var sa=[{x:764,width:62,back:257,top:193,bottom:53,drop:91,count:10},{x:944,width:64,back:653,top:591,bottom:493,drop:53,count:7}],uc={masonry:59,render:48,carpet:54,sage:53,landing:51,flock:38,feather:38,rug:54,ceiling:48,study:47,taupe:48,wood:98,walnut:39,tile:42,band:27,runner:66,paper:38,kpaper:36,roof:69,grass:128,soil:50,hedge:43,leaf:48,yew:69,spruce:50,brick:86,path:79,drive:85,cushion:26,tweed:22,hide:32,fabric:34,quilt:40,bedvalance:30,silk:72,linen:33,cane:17,darkwood:54,honey:46,stonewall:56,tea:11,gingham:17,china:14,tin:30,marble:51,boards:73,stonefire:55,steel:38,stonepath:64};function fc(){let e,t=121,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i={},s=[],r=[],o=16775920,l=12091731,h=5322536,c=3685435,u=16772565,f=12819843,m=3692875,d=16777215,_=11569741,E=16775664,v=(a,g=5)=>Math.min(96,Math.ceil(a/g));function x(a,g,M,y,b,H="",L=0,O=0,W=0,V="planar"){if(!a.index)a.setIndex(Array.from({length:a.attributes.position.count},(Q,Z)=>Z));a.rotateX(O),a.rotateZ(W),a.rotateY(L),a.translate(g,M,y);let K=H||"plain",D=i[K]??=[],P=[],X=a.attributes.position,U=a.attributes.normal,q=a.attributes.uv,F=new xt(b),J=uc[H];for(let Q=0;Q<X.count;Q++){let Z=1;if(["hedge","leaf","yew","spruce"].includes(H))Z=0.44+0.56*(U.getY(Q)+1)*0.5;if(P.push(F.r*Z,F.g*Z,F.b*Z),q&&["leaf","yew","hedge","spruce"].includes(K))q.setXY(Q,q.getX(Q)*(K=="spruce"?3:4),q.getY(Q)*1.5);else if(q&&J&&V=="planar"){let ce=X.getX(Q),_e=X.getZ(Q),B=X.getY(Q);q.setXY(Q,(Math.abs(U.getX(Q))>0.7?_e:ce)/J,(Math.abs(U.getY(Q))>0.7?_e:B)/J)}}a.setAttribute("color",new dt(P,3)),D.push(a)}function p(a,g,M,y,b,H,L,O="",W=0,V=0,K=0,D=0){if(y<=0||b<=0||H<=0)return;let P=y+H>700?17:g<-4?12:Math.min(y,b,H)<0.8?5:4;if(L===f)L=16774896,O="render";if(L===o&&!O)L=16776439;if(O=="rough")O="";if(O=="wood"&&L==h)O="darkwood",L=d;else if(O=="wood"&&L==l)O="walnut",L=d;if(O=="roof")L=d;if(O=="glass")L=14543088;if(!O&&L===c)O="steel";if(!O&&L===_)O="gold";let X=W?new Pn(y,b,H,2,W):new dn(y,b,H,v(y,P),v(b,P),v(H,P));x(X,a,g,M,L,O,V,K,D)}function S(a,g,M,y,b,H,L,O=""){x(new Ht(1,14,10).scale(y,b,H),a,g,M,L,O)}function R(a,g,M,y,b,H,L=y){x(new At(y,L,b,18,v(b,7)),a,g,M,H)}function Y(a,g,M,y,b=0,H=60){r.push([a-M/2,g-y/2,a+M/2,g+y/2,b,b+H])}function k(a,g,M,y,b,H,L="",O=6){p((a+M)/2,b-O/2,(g+y)/2,M-a,O,y-g,H,L)}let w=Math.PI/2,ee=-w,oe=Math.PI;function A(a,g,M,y,b,H,L,O=d,W=0,V=0){let K=new St(y,b,V?40:v(y,4),v(b,4));if(V){let D=K.attributes.position;for(let P=0;P<D.count;P++){let X=K.attributes.uv.getX(P),U=K.attributes.uv.getY(P);D.setZ(P,V*(Math.sin(X*29+U*0.45)+Math.cos(X*61-U*0.5)*0.23)),D.setY(P,D.getY(P)+V*0.55*Math.sin(X*19)*Math.pow(1-U,5))}K.computeVertexNormals()}x(K,a,g,M,O,L,H,W)}function G(a,g,M,y,b=0){return[a+y*Math.sin(M)+b*Math.cos(M),g+y*Math.cos(M)-b*Math.sin(M)]}function re(a,g,M,y,b,H,L,O,W="",V=0,K=""){if(p(a,g,M,y,b,H,O,W,V,L),K){let[D,P]=G(a,M,L,H/2+0.18);A(D,g,P,y-0.4,b-0.4,L,K)}}function me(a,g,M,y,b=0){re(a,b+21,g,y,27,3,M,16183783,"",1);for(let H=2;H<y-1;H+=2){let[L,O]=G(a,g,M,1.8,H-y/2);re(L,b+21,O,1.4,25,1.2,M,16776436,"",0.5)}for(let H of[-1,1]){let[L,O]=G(a,g,M,0,H*(y/2+1));R(L,b+6,O,0.55,12,o),R(L,b+11,O,1.4,3,c)}}function Me(a,g,M,y,b=0,H=135,L=o,O=[],W=!1){let V=a==M,K=V?g:a,D=V?y:M;function P(U,q,F,J,Q,Z=W?9:5,ce=""){if(q<=U||J<=F)return;let _e=(U+q)/2;p(V?a:_e,b+(F+J)/2,V?_e:g,V?Z:q-U,J-F,V?q-U:Z,Q,ce)}function X(U,q){if(q<=U)return;if(P(U,q,0,H,W&&g==101&&b==0?u:L,W?9:5,W?"rough":""),b>=0&&H>=90)P(U,q,0,7,o,W?11:7),P(U,q,H-5,H,o,W?11:7);if(W&&b==0&&H==135){if(g==657&&!V)P(U,q,0,H,16249319,9.4);let F=V?a==532?1:-1:g==285||g==588?1:-1,J=V&&a==997?14672591:16381163;p(V?a+F*4.55:(U+q)/2,H/2,V?(U+q)/2:g+F*4.55,V?0.2:q-U,H,V?q-U:0.2,J)}s.push([V?a:U,V?U:g,V?a:q,V?q:g,b]),Y(V?a:(U+q)/2,V?(U+q)/2:g,V?8:q-U,V?q-U:8,b,H)}for(let[U,q,F=0,J=106]of O){X(K,U),P(U,q,J,H,L===f?16381161:L),K=q;let Q=g==101||V&&g==101?8410683:F?o:16775658;for(let Z of[U,q])P(Z-1.6,Z+1.6,0,J+2,Q,12);if(P(U,q,J,J+2,Q,12),F){if(P(U,q,0,F,g==1105?f:16381161),P(U-2,q+2,F,F+3,o,16),a==997&&U===750||g==592||a==532&&U==671||U==750)P(U,q,F+3,J,o,1.4,"frost");else P(U,q,F+3,J,12379887,1,"glass");if(!(g===285&&U===773))for(let Z=1;Z<(g==1105?1:Math.ceil((q-U)/54));Z++){let ce=U+Z*(q-U)/(g==1105?1:Math.ceil((q-U)/54));P(ce-1,ce+1,F,J,Q,5)}if(g==1105){for(let Z of[U+17,q-17])P(Z-1.6,Z+1.6,F,J,o,6);P(U,U+17,J-16,J-14,o,5),P(q-17,q,J-16,J-14,o,5)}else if(g==592)P((U+q)*0.5-1.25,(U+q)*0.5+1.25,F,J,o,6);else if(q-U>40&&!(g===285&&U===773))P(U,q,J-16,J-14,Q,5);Y(V?a:(U+q)/2,V?(U+q)/2:g,V?7:q-U,V?q-U:7,b,H)}else if(b==0&&H>110&&q-U<55)P(U+1,U+3,0,J-1,u,9)}X(K,D)}let ye=(a,g,M,y=[],b=o,H=0,L=135,O=!1)=>Me(g,a,M,a,H,L,b,y,O),ve=(a,g,M,y=[],b=o,H=0,L=135,O=!1)=>Me(a,g,a,M,H,L,b,y,O),He=(a,g,M,y=[],b=f,H=0,L=135)=>ye(a,g,M,y,b,H,L,!0),xe=(a,g,M,y=[],b=f,H=0,L=135)=>ve(a,g,M,y,b,H,L,!0);k(532,285,871,590,0,16773845,"tile"),k(532,588,944,660,0,d,"landing"),k(532,656,997,1075,0,d,"carpet"),k(533,286,724,657,0.3,d,"rug",1),k(533,659,718,854,0.3,d,"study"),k(533,854,732,1075,0.3,d,"sage"),k(895,660,997,874,0.4,11378076,"carpet"),k(649,665,718,749,0.5,l,"wood"),k(532,101,764,285,0,d,"wood"),k(532,285,871,660,141,o,"",6),k(870,587,944,660,141,o,"",6);for(let a of[[532,658,770,1075],[770,870,997,1075],[770,658,997,770],[894,770,997,870]])k(...a,141,o,"",6);He(285,532,871,[[569,684],[773,828,51,116]]),xe(532,285,1075,[[671,707,41,113]]),xe(871,285,590,[[495,546,45,115]]),He(588,871,944,[[912,934,65,112]]),xe(944,588,657,[[599,642]]),He(657,532,997,[[719,795]],o,0,135);let We=13751491;xe(997,657,874,[[750,792,81,116]]);function qe(a,g,M){s.push([997,874,997,1075,0]),Y(997,974.5,8,201,0,135);for(let[V,K]of[[3.5,7],[132.5,5]])p(997,V,974.5,11,K,201,o);for(let[V,K,D,P]of[[992.35,ee,We,""],[1001.5,w,16774896,"render"]]){for(let[q,F,J,Q]of[[874,a-19,0,135],[a+19,1075,0,135],[a-19,a+19,0,g-19],[a-19,a+19,g+19,135]])A(V,(J+Q)/2,(q+F)/2,F-q,Q-J,K,P,D);let X=new Gr(M,19,96,4),U=X.attributes.position;for(let q=0;q<U.count;q++){let F=U.getX(q),J=U.getY(q),Q=Math.floor(q/97)/4,Z=(1-Q)*M/Math.hypot(F,J)+Q*19/Math.max(Math.abs(F),Math.abs(J));U.setXY(q,F*Z,J*Z)}x(X,V,g,a,D,P,K)}function W(V,K){let D=new Mn(V.map(([P,X])=>new Pe(P,X)),96);x(D,997,g,a,K,"",0,0,ee)}W([[M,0.8],[M,-4.15],[M+0.09,-4.49],[M+0.26,-4.67],[M+0.4,-4.7]],16776697),W([[M,4.5],[M,2.9],[M,0.72]],16315625),W([[M+0.14,3.58],[M+0.14,0.1],[M-0.2,-0.13],[M-1.12,-0.13],[M-1.35,0.07],[M-1.35,0.71],[M-1.69,0.71],[M-1.92,0.89],[M-1.92,1.56],[M-2.32,1.79],[M-2.32,3.04],[M-1.43,3.58],[M+0.14,3.58]].reverse(),16776438),W([[M-2.28,1.77],[M-2.48,1.96],[M-2.48,2.75],[M-2.28,2.97]].reverse(),6643541),W([[M,4.02],[M+0.73,4.54],[M+0.88,4.76],[M+0.88,4.94],[M+0.65,5.24],[M-0.35,5.24],[M-0.7,5],[M-0.74,3.52]],16118765);for(let V of[ee,w])x(new Di(M-2.36,96),999.36,g,a,d,"glass",V)}qe(1025,87,15.6),He(1075,532,997,[[570,699,0,128],[743,791],[835,964,0,128]]);for(let a of[570,835]){k(a,1075,a+129,1105,0,d,"carpet"),k(a,1075,a+129,1105,140,o,"",5);for(let g of[a,a+129])xe(g,1075,1105,[[1079,1101,42,118]]);He(1105,a,a+129,[[a+9,a+120,42,118]]),p(a+64,136,1105,142,8,12,o);for(let g of[-1,1]){if(g==1)A(a+64,21,1100.1,126,40,oe,"",o);let M=a==570?"plum":"curtain",y=a+64+g*59;for(let b of[-1,1])A(y,66,1070+b*2,22,121,b>0?0:oe,M,d,0,1.9)}p(a+64,128,1071,142,8,7,o),p(a+64,125,1088,124,5,35,o),me(a+64,1096,oe,86)}for(let a of[732,800])ve(a,1011,1075);ye(1011,732,800,[[743,791]]),p(730,57,1083,7,114,10,u),p(802,57,1083,7,114,10,u),p(766,118,1083,87,9,16,u),p(766,126,1083,94,6,20,h);for(let a of[570,835]){p(a+64,41,1109,139,4,10,u);for(let g of[a+5.8,a+123.2])p(g,80,1110,10.4,80,4,o,"",0.38);p(a+64,122,1109,140,6,9,u)}for(let a of[538,990])p(a,64,1080,3,128,3,15459546),p(a,5,1081,5,10,4,c);for(let a of[729,803])p(a,57,1087,9.4,113,5.48,u);ve(724,285,389),ve(724,450,592),p(724,23.2,419.5,5,46.4,61,o),p(724,105.15,419.5,5,59.7,61,o),Y(724,419.5,5,61,0,135),s.push([724,389,724,450,0]),ye(469,724,774),ye(592,710,871,[[746,798,51,106],[808,846]]),ve(710,592,657,[[599,644]]),ve(870,590,657,[[597,641]]),ve(719,657,854,[[673,716],[797,841]]),ve(649,657,749),ye(749,649,719),ye(854,532,732),ve(732,854,1011,[[860,905]],14409931),ve(795,657,770,[[692,737]]),ye(770,795,894),ve(894,657,874,[[824,866,0,95]]),ye(874,800,997,[],12962748),ve(800,874,1011,[[892,937]]),He(101,532,764,[[537,759,32,115]],o,0,120),xe(532,101,285,[[106,277,32,115]],o,0,120),xe(764,101,285,[[107,197,32,115],[201,246]],o,0,120),p(648,127,193,241,2,192,12642036,"glass",0,0,-0.08);for(let a=532;a<=768;a+=46)p(a,126,193,3,5,192,h,"",0,0,-0.08);for(let a of[101,283])p(648,a==101?119:134,a,240,6,4,h);for(let a of[532,764])p(a,124,193,5,9,190,h,"",0,0,-0.08);k(292,717,525,1075,0,10066325),He(717,292,525,[[338,398,50,94],[443,488]],f,0,115),He(1075,292,525,[[314,492]],f,0,115),xe(292,717,1075,[],f,0,115),xe(525,717,1075,[],f,0,115),k(284,710,532,1083,120,c,"",6);for(let a=975;a<1075;a+=6)p(402,108,a,180,4,5,o);for(let[a,g,M,y,b]of[[101,284,764,161,211],[284,635,724,306,380]]){k(532,a,M,g,-91,10066066,"tile"),xe(532,a,g,[[y,b,0,84]],f,-91,91),xe(M,a,g,[],f,-91,91);for(let H of[a,g])He(H,532,M,[],f,-91,91);for(let H=a+30;H<g-20;H+=70)p(M-24,-77,H,35,28,45,12162153),p(M-24,-62,H,36,2,46,l)}xe(532,635,717,[],f,-91,91),xe(871,285,590,[],f,-91,91),He(285,724,871,[],f,-91,91),He(588,870,944,[],f,-91,91),xe(944,588,658,[],f,-91,91),He(657,944,997,[],f,-91,91),xe(997,657,920,[],f,-91,91);for(let[a,g,M,y]of[[636,662,848,774],[636,774,770,870],[636,870,897,1004],[717,1004,820,1051]])k(a,g,M,y,141.4,d,g<870?"sage":"taupe",1);He(662,636,848,[[703,806,37,105]],o,141,111),xe(636,662,1004,[],u,141,111),xe(848,662,774,[],u,141,111),ye(774,774,894,[],u,141,111),ve(894,774,870,[],u,141,111),ye(870,636,897,[[720,763]],u,141,111),xe(897,870,1004,[],u,141,111),He(1004,636,897,[[717,820,0,111]],u,141,111);for(let a of[717,820])xe(a,1004,1051,[],o,141,111);He(1051,717,820,[[727,810,40,103]],o,141,111),k(631,657,902,1009,256,o,"",4),k(709,1000,828,1058,257,c,"",5),k(717,1000,820,1051,252,o,"",3);function Ve(a,g,M="roof"){let y=new Pt;y.setAttribute("position",new dt(a.flat(),3)),y.setAttribute("uv",new dt(a.flatMap(()=>[0,0]),2)),y.setIndex(a.length==4?[0,1,2,0,2,3]:[0,1,2]),y.computeVertexNormals(),x(y,0,0,0,M=="roof"?d:g,M)}let ht=7753801;for(let[a,g]of[[516,634],[1013,899]])Ve([[a,142,639],[a,142,1090],[g,267,1005],[g,269,727]],ht),Ve([[a,142,1090],[g,267,1005],[g,142,1090]],ht);for(let[a,g]of[[634,717],[820,899]])Ve([[a,267,1005],[g,267,1005],[g,a==717?191:142,a==717?1048:1090],[a,a==717?191:142,a==717?1048:1090]],ht);Ve([[717,187,1051],[820,187,1051],[820,142,1090],[717,142,1090]],ht),k(634,721,899,1005,267,ht,"roof"),k(520,275,883,659,147,c,"roof"),p(766,139,1100,492,9,22,o),p(765,139,1088,503,7,9,o),p(765,145,1092,504,4,5,c),Ve([[516,142,639],[634,269,727],[636,245,711],[636,142,639]],ht),Ve([[848,142,639],[848,269,727],[899,269,727],[1013,142,639]],ht),Ve([[636,142,639],[636,173,660],[848,173,660],[848,142,639]],ht),k(630,653,854,723,259,ht,"roof");for(let a of[516,1013])p(a,139,864,9,7,456,o);for(let a of[723,809])for(let g=0;g<5;g++)p(a+(a<765?1:-1)*3,8+g*21,1087,13,12,5.49,15918543);for(let a of[716,820])p(a,217,1051,5,74,6,o);p(768,179,1052,109,4,6,o),p(768,251,1053,114,5,9,o);function we(a,g,M,y,b,H,L=1){let O=H===1,W=["tweed","hide","fabric"][H],V=32*M,K=16777215,D=O?11909033:15130062,P=(J,Q,Z)=>{let[ce,_e]=G(a,g,y,Z,J*L);return[ce,b+Q,_e]},X=(J,Q,Z,ce,_e,B)=>{let[I,z,C]=P(J,Q,Z);S(I,z,C,ce,ce,ce,_e,B)},U=(J,Q)=>Math.sign(J)*Math.pow(Math.abs(J),Q);function q(J,Q,Z,ce,_e,B,I,z,C=W,T=16777215,te=0){let ae=n()*6.28,j=z==="arm",le=z==="back",fe=z==="seat",pe=z==="pillow",ge=new St(1,1,72,48),he=ge.attributes.position;function Be(Ae,Se){let ze=Math.cos(Ae),Ge=Math.sin(Ae),Ye=U(Math.sin(Se),pe?0.59:0.49),ft=U(Math.cos(Se),j?0.64:0.52),nt=U(ze,j?0.74:0.51)*ft,Ct=Ye,_t=U(Ge,j?0.72:0.5)*ft,zt=Math.abs(nt),Zt=Math.max(0,Ge),an=0.016*(Math.sin(Ae*29+Se*5+ae)+0.61*Math.cos(45*Ae-12*Se))*Math.pow(Math.abs(Ye),3),ii=(Math.sin(nt*31+Ct*4+ae)+0.45*Math.sin(nt*51-Ct*5))*(0.2+0.8*Math.abs(Ct)**5),_a=Math.exp(-Math.pow((1-Math.abs(nt))*11,2));if(le){let ya=Math.exp(-Math.pow(10*(Ye+0.19+0.048*Math.cos(3.2*nt+ae)),2)),Qc=Math.exp(-Math.pow(8*(zt-0.75+Ye*0.04),2))*(0.5+0.5*Ye),qc=Math.exp(-Math.pow((Ye-0.68)*2.5,2));_t+=Zt*(0.29*qc-0.37*ya-0.16*Qc-0.09*nt*nt+0.025*ii),nt*=1+0.04*Ye-0.075*Ye*Ye-0.065*ya,Ct-=0.047*zt**3}else if(fe)_t-=0.18*Math.exp(-3.8*(nt*nt+Ye*Ye))*Zt,_t+=0.042*ii*Zt+0.046*Math.cos(5*nt+ae)*Math.abs(Ct)**2,nt*=1+0.045*Ye;else if(j)nt*=0.98+0.11*Ye-0.05*Ye*Ye,_t+=0.054*Math.sin(Ye*3.1+ae)+0.046*ii,nt+=0.034*Math.cos(Ye*12+Ae*5);else if(pe)nt*=0.96+0.12*Ye*Ye,Ct*=0.98+0.105*zt*zt,_t+=Zt*(0.17-0.22*Math.exp(-9*(Ye*Ye+nt*nt))+0.08*ii);let ms=Math.exp(-Math.pow((Ge-0.37)*13,2));_t+=an-0.023*ms,nt*=1+an-0.013*ms,Ct+=0.018*Math.cos(nt*5+ae)*Ye;let va=nt*ce*0.5,Ma=Ct*_e*0.5,Ba=_t*B*0.5,Ea=Ma*Math.cos(I)-Ba*Math.sin(I),Yc=Ma*Math.sin(I)+Ba*Math.cos(I);return P(J+va*Math.cos(te)-Ea*Math.sin(te),Q+Ea*Math.cos(te)+va*Math.sin(te),Z+Yc)}for(let Ae=0;Ae<he.count;Ae++){let Se=-ge.attributes.uv.getX(Ae)*Math.PI*2,ze=(ge.attributes.uv.getY(Ae)-0.5)*Math.PI;he.setXYZ(Ae,...Be(Se,ze))}ge.computeVertexNormals();for(let Ae=0;Ae<=48;Ae++){let Se=ge.attributes.normal,ze=Ae*73,Ge=new se().fromBufferAttribute(Se,ze).add(new se().fromBufferAttribute(Se,ze+72)).normalize();Se.setXYZ(ze,Ge.x,Ge.y,Ge.z),Se.setXYZ(ze+72,Ge.x,Ge.y,Ge.z)}if(x(ge,0,0,0,T,C),z==="base")return;let Ce=[];for(let Ae=0;Ae<=32;Ae++)Ce.push(new se(...Be(0.43,Math.PI*(Ae/32-0.5))));for(let Ae=32;Ae>=0;Ae--)Ce.push(new se(...Be(Math.PI-0.43,Math.PI*(Ae/32-0.5))));let Le=new qt(Ce,!0);x(new pn(Le,88,pe?0.09:0.135,5,!0),0,0,0,D,C)}for(let J of[-1,1])for(let Q of[-15,15]){let[Z,ce,_e]=P(J*(V/2-2),1.76,Q);R(Z,ce,_e,1.95,3.55,h,1.48)}q(0,10,-1,V+10,16,42,0,"base");for(let J=0;J<M;J++){let Q=(J-(M-1)*0.5)*32;q(Q,31,-16,34.3,44,12,-0.12,"base"),q(Q,37,-9.6,34.8,37+n()*1.25,15.2,-0.214+n()*0.04,"back"),q(Q,18.3,8.35,33.2,31,12,-1.49,"seat"),q(Q,10.75,18.4,32.2,16.3,9,0.107,"foot")}for(let J of[-1,1]){let Q=(V/2+3.1)*J;if(q(Q,16,1.4,9.3,30,40,0.028,"base"),q(Q,29,1,12.4,42,11.3,-1.61,"arm"),q(Q*0.99,34,-13,10.7,33,17,-0.26,"arm"),H===0){let Z=P(Q,29.9,21.7);re(...Z,6.3,3.8,5.8,y,d,"walnut",1.84),ue([P(Q,30.3,22.7),P(Q,32.6,19.1),P(Q,33.1,14.1)],1.52,d,"walnut",!0)}if(!O&&J===1||M===3&&J===-1)q((V/2-8)*J,31,4,19,19,9,-0.35,"pillow",O?"wool":"pillow",16777215,-0.34*J)}let F=Math.abs(Math.sin(y))>0.7;Y(a,g,F?43:(V+13)*L,F?(V+13)*L:43,b)}function Je(a,g){function M(y,b,H,L){let O=new Mn([[0,-0.8],[0.91,-0.8],[0.985,-0.49],[1,0],[0.985,0.54],[0.95,0.8],[0,0.8]].map(([V,K])=>new Pe(V,K)),60),W=O.attributes.position;for(let V=0;V<W.count;V++){let K=W.getX(V),D=W.getZ(V),P=Math.hypot(K,D);if(P>0){let X=Math.pow((K/P)**12+(D/P)**12,-0.08333333333333333);W.setX(V,K*X),W.setZ(V,D*X)}}O.computeVertexNormals(),x(O.scale(b,1,H),a,y,g,L,"darkwood")}M(7,13,28,15654102),M(22,16.3,32,d);for(let y of[-1,1])for(let b of[-1,1])be(a+10.5*y,0,g+17*b,[[0,0],[1.75,0],[1.9,1.1],[1.3,2],[1,4],[1.8,5],[1.85,7],[1.3,8],[0.93,9],[1.55,14],[1.74,16],[1,17],[1,18],[1.8,19],[2,22],[0,22]],d,"darkwood");for(let y=0;y<3;y++){let b=0.08-y*0.18;p(a,8.45+y*1.35,g+4,18,1.32,25,[4739415,7548709,3426621][y],"",0.2,b),p(a+0.4,8.45+y*1.35,g+4,17.6,0.96,24.7,u,"",0.2,b)}st(a-2,22.95,g+11,0.78),et(a-2,23.36,g+11,14664877,0.96),R(a-2,26.8,g+11,1.77,0.12,5518633),p(a+3,23.46,g-9,3.2,1.12,12,2434856,"",0.5,-0.4);for(let y=0;y<7;y++)for(let b=-1;b<2;b++){let[H,L]=G(a+3,g-9,-0.4,y*1.14-3.85,b*0.82);S(H,24.04,L,0.29,0.12,0.32,y===0&&b===-1?10499108:8751241)}Y(a,g,31,61)}function it(a,g,M,y,b,H,L=h){for(let O of[-1,1])for(let W of[-1,1])p(a+O*(y/2-2),g+b/2,M+W*(H/2-2),2,b,2,L,"",0.4)}function tt(a,g,M,y,b=0,H=37,L=l){it(a,b,g,M,H,y,L),p(a,b+H,g,M,2,y,L,"wood",0.8),Y(a,g,M,y,b)}function Qe(a,g,M,y=0,b=E){let H=b===l;it(a,y,g,21,22,21,H?l:h),re(a,y+23,g,23,4,22,M,H?8933430:b,"",1.8);let[L,O]=G(a,g,M,11);if(H){re(L,y+44,O,23,5,2,M,l,"wood",1);for(let W=-2;W<=2;W++){let[V,K]=G(L,O,M,0,W*5);re(V,y+33,K,1.8,20,1.7,M,l,"wood",0.5)}}else{let W=(V,K,D)=>{let[P,X]=G(a,g,M,D,V);return[P,y+K,X]};for(let V of[-1,1])ue([W(V*9,19,8.7),W(V*9.5,43,11),W(V*8.6,49,12)],1.01,d,"darkwood",!0);ue([W(-9,47,12),W(0,49,13),W(9,47,12)],1.64,d,"darkwood",!0);for(let V=-2;V<=2;V++)ue([W(V*3.09,24,10.5),W(V*3.09,47.5,12.5)],0.56,d,"walnut");re(L,y+38,O,15.46,14.4,3.3,M,b,"linen",1.56)}}function je(a,g,M,y,b,H,L,O=0,W=u,V=1){let K=Math.abs(Math.sin(H))>0.9;re(a,O+b/2,g,M,b,y,H,W===l?d:W,W==l?"honey":"");for(let D=0;D<V;D++){let[P,X]=G(a,g,H,y/2+0.6,(D-(V-1)/2)*M/V);if(re(P,O+b/2+1,X,M/V-0.3,b-2,1.2,H,W,"",0.3,L),["drawer","wardrobe","dresser","pine","panel","darkwood"].includes(L)){let U=L==="drawer"||L==="dresser"?3:1,q=M/V-1.1,F=(b-3)/U;for(let J=0;J<U;J++){let Q=O+2+F*(J+0.5),[Z,ce]=G(P,X,H,0.86);if(re(Z,Q,ce,q,F-0.6,1.15,H,d,L,0.48),F>36)[Z,ce]=G(P,X,H,1.53),re(Z,Q,ce,q-5,F-8,0.65,H,13878192,L,0.3),[Z,ce]=G(P,X,H,1.94),re(Z,Q,ce,q-6.3,F-9.3,0.55,H,16776436,L,0.26);let[_e,B]=G(P,X,H,2.25,U===1?(D%2?-1:1)*(q/2-2):0),I=U===1?O+b*0.43:Q;if(S(_e,I,B,1.08,1.08,1.08,13343321,"gold"),F>36)ue([[_e,I,B],[_e,I+6,B]],0.42,13673815,"gold")}}}Y(a,g,K?y:M,K?M:y,O,b)}function Et(a,g,M,y,b=0,H=0){we(a,g,M,y,b,H)}function ct(a,g,M=0,y=25){R(a,M+y*0.16,g,y*0.2,y*0.32,12680277,y*0.14);for(let b=0;b<20;b++){let H=Math.sin(b*2.4),L=Math.cos(b*2.4);x(new Ht(1,7,5).scale(y*0.05,y*0.34,y*0.09),a+H*y*0.19,M+y*(0.56+0.1*n()),g+L*y*0.19,b%2?4878385:8819544,"",b*2.4,0.84+n()*0.45)}}function Re(a,g,M){R(a,M+4,g,2.8,8,8690313,3.4);for(let y=0;y<15;y++){let b=8+n()*7,H=y*2.4,L=n()*0.58;x(new At(0.13,0.21,b,6),a+Math.sin(H)*b*L/2,M+5+b/2,g+Math.cos(H)*b*L/2,m,"",H,L);let O=a+Math.sin(H)*b*Math.sin(L),W=g+Math.cos(H)*b*Math.sin(L);for(let V=0;V<5;V++)S(O+Math.sin(V*1.25)*0.9,M+5+b*Math.cos(L),W+Math.cos(V*1.25)*0.9,0.8,1.35,0.8,y%3?16762169:16776691)}}function ne(a,g,M,y=!1){let b=Math.sign(M);re(a,2,g,79,3,32,M,u,"",1),re(a,31,g,68,55,14,M,u,"",0,y?"stonefire":"marble"),re(a+b*7.7,23,g,29,38,2,M,_,"",0,"flame");for(let H of[-1,1])re(a+b*9.15,23,g+H*13,1.4,38,1.6,M,_,"gold",0.31),R(a+b*14,10,g+H*11,0.71,13,_),S(a+b*14,17,g+H*11,1.12,1.24,1.12,_,"gold");re(a+b*9.3,40,g,27,3,2,M,_,"gold",0.35),re(a+b*10,37,g,24,2,3,M,c,"steel",0.34);for(let H=0;H<5;H++)re(a+b*14,5+H*1.98,g,22,0.84,1.1,M,H%2?c:_,H%2?"steel":"gold",0.38);for(let H=0;H<26;H++)S(a+b*(11+n()*2),10+n()*4,g+(n()-0.5)*18,1.34,1.4,1.8,H%4?2695454:10306586);for(let H of[-1,1])re(a+b*7.8,30,g+H*28,10,54,1.8,M,y?14734530:u,"",0.6);if(re(a,59,g,75,2,18,M,y?c:u,"",0.65),re(a,66,g,12,12,4,M,_,"",1,"clock"),y)ct(a,g-24,60,10);else Re(a+b*13,g+21,4);Y(a,g,16,74)}function ke(a,g,M){re(a,2,g,48,3,22,M,h,"wood"),re(a,25,g,48,2,22,M,h,"wood");for(let H of[-22,-11,11,22]){let[L,O]=G(a,g,M,0,H);re(L,13,O,2,21,21,M,h,"wood")}let[y,b]=G(a,g,M,8);A(y,13,b,18,19,M,"books"),re(a,28,g,23,3,10,M,c,"",1),re(a,44,g,48,30,3,M,1513241,"",1),[y,b]=G(a,g,M,1.7),A(y,45,b,46,26,M,"screen"),Y(a,g,22,45)}Et(831,971,2,w),Et(931,910,1,-1.13),Et(866,1043,1,2.32),ne(985,966,ee),ke(967,1035,-2.09),ct(983,905,36,17),je(980,907,35,22,36,ee,"darkwood",0,h);for(let a=0;a<3;a++)tt(878,897,31-a*6,18-a*2,0,25-a*4,h);me(874,882,0,46),A(537.1,68,467,357,123,w,"flock");for(let[a,g,M,y]of[[290,389,6.5,129.5],[450,584,6.5,129.5],[389,450,6.5,46],[389,450,76,129.5]])A(721.18,(M+y)*0.5,(a+g)*0.5,g-a,y-M,ee,"feather",16775665);A(627,134.76,469,178,357,0,"ceiling",d,w),Et(688,345,2,ee,0,1);{let a=t;we(689,474,1,ee,0,1,0.91),t=a;for(let g=0;g<7;g++)n()}Et(572,497,1,2.03,0,1),ne(545,405,w,!0),ke(566,323,0.58),Je(618,411);for(let a of[340,471])re(541,87,a,6,12,3,w,_,"",1),S(544,90,a,4,6,4,16773048,"glow");me(608,648,oe,77),tt(607,586,61,83,0,37,h),Re(607,586,39);for(let a of[565,604])Qe(568,a,ee),Qe(646,a,w);Qe(607,631,0),Qe(607,540,oe),A(727,64,528,108,119,w,"kpaper"),A(728,61,342,93,32,w,"tile"),A(728,61,458,15,32,w,"tile"),A(865.8,61,378,172,32,ee,"tile"),k(760,319,835,485,0.76,d,"runner",0.3);for(let a=0;a<5;a++){let g=332+a*29;if(je(742,g,28.9,27,44,w,a==1||a==4?"drawers":"kitchen",0,l),je(737,g,28.9,18,36,w,"cupboard",76,l),a>=3)continue;if(je(852,g,28.9,26,44,ee,a==1?"drawers":"kitchen",0,l),a<3)je(857,g,28.9,17,36,ee,"cupboard",76,l)}je(799,304,84,27,44,0,"sink",0,l,3),A(827,23,319.3,27,40,0,"dishwasher"),je(852,419,31,27,114,ee,"cupboard",0,l),A(836.7,66,419,30,60,ee,"cooker"),je(852,461,49,27,114,ee,"cupboard",0,l);for(let[a,g,M,y]of[[743,379,31,175],[852,360,29,87],[799,304,86,30]])p(a,45,g,M,2,y,16709094,"counter",0.6);A(851,46.7,367,28,26,ee,"hob",d,ee),k(801,484,842,589,0.76,d,"runner",0.3),R(761,38,527,28,2.1,l),R(761,19,527,5,38,l),Y(761,527,44,44),Qe(761,490,oe,0,l),Qe(761,563,0,0,l),p(789,129,385,5,3,75,E,"glow",1);for(let a of[540,756]){for(let g of a===540?[106,148.75,191.5,234.25,277]:[107,152,197,246,276])p(a,73,g,3,83,3,h,"wood");if(a===540)p(a,100,193,3,2,171,h,"wood");else for(let[g,M]of[[151.5,90],[261,30]])p(a,100,g,3,2,M,h,"wood")}for(let a of[537,581.4,625.8,670.2,714.6,759])p(a,74,108,3,84,4,h,"wood");for(let a of[34,99,114])p(648,a,108,221,3,4,h,"wood");for(let a of[572,682])p(a,53,284,4,106,11,h,"wood");p(627,105,283,111,5,10,h,"wood"),p(654,52,285,53,102,2,13755627,"glass"),p(628,52,285,3,102,5,h,"wood"),re(669,18,112,30,33,6,0,h,"",1,"brass"),R(632,18,176,2.3,36,h),p(632,37,176,71,1.5,51,12038030,"glass",0.65),p(632,39,176,72,1.5,52,o,"glass",0.65),Re(632,176,40),Y(632,176,74,68),ct(557,134,0,38),ct(734,133,0,27),tt(556,221,25,48,0,21),p(916,10,1060,30,17,21,d,"cushion",3),p(916,19,1060,32,6,22,d,"tweed",2.97),Y(916,1060,30,21,0,22);function ue(a,g,M=11052706,y="chrome",b=!1){let H=a.map((L)=>new se(...L));if(b)x(new pn(new qt(H),26,g,9),0,0,0,M,y);else for(let L=1;L<H.length;L++){let O=H[L-1],W=H[L],V=O.clone().lerp(W,0.5),K=W.clone().sub(O),D=new At(g,g,K.length(),8);D.applyQuaternion(new Gn().setFromUnitVectors(new se(0,1,0),K.normalize())),x(D,V.x,V.y,V.z,M,y)}}function be(a,g,M,y,b,H="ceramic",L=1,O=0){let W=new Mn(y.map(([V,K])=>new Pe(V*L,K*L)),32);x(W,a,g,M,b,H,0,O)}function Ke(a,g,M,y,b,H,L,O,W,V){let K=new dn(y,b,H,24,16,16),D=K.attributes.position,P=Math.min(O,y*0.47,b*0.47,H*0.47);for(let X=0;X<D.count;X++){let U=new se().fromBufferAttribute(D,X),q=U.clone();for(let z=0;z<3;z++){let C=[y,b,H][z]*0.5-P;q.setComponent(z,Math.min(C,Math.max(-C,U.getComponent(z))))}let F=U.clone().sub(q).normalize(),J=U.x/y,Q=U.y/b,Z=U.z/H,ce=Math.pow(1-Math.abs(J)*2,2),_e=Math.sin(58*J+Math.cos(Q*9+Z*5)*2),B=0.17*Math.sin(74*J+Q*7)*Math.pow(Math.abs(Q*2),3)+0.095*_e-0.055*Math.cos(44*Q+Z*14),I=0.42*Math.exp(-Math.pow(9*(Q-0.08*Math.cos(6*J)),2))*(ce+0.3);q.addScaledVector(F,P+B-I+0.55*ce),D.setXYZ(X,q.x,q.y,q.z)}K.computeVertexNormals(),x(K,a,g,M,d,L,W,V)}function at(a,g,M,y,b,H,L){re(a,g,M,y,b,1.3,H,5387553,"darkwood");let[O,W]=G(a,M,H,0.76);re(O,g,W,y-1.6,b-1.6,0.26,H,E),[O,W]=G(a,M,H,0.96),A(O,g,W,y*0.74,b*0.67,H,L)}function et(a,g,M,y=14476779,b=1){be(a,g,M,[[0,0],[1.6,0],[2,1.4],[2.25,4.2],[1.97,4.2],[1.72,0.4],[0,0.4]],y,"ceramic",b),ue([[a+2*b,g+3.4*b,M],[a+3.7*b,g+3*b,M],[a+3.4*b,g+1.9*b,M],[a+1.8*b,g+1.2*b,M]],0.25*b,y,"ceramic",!0)}function st(a,g,M,y=1,b=0){be(a,g,M,[[0,0],[3.6,0],[6.3,1],[6.4,1.3],[6,1.4],[4.4,0.62],[3.5,0.4],[0,0.4]],16776177,"ceramic",y,b),x(new kt(6.26*y,0.065*y,5,36),a,g+1.32*y*Math.cos(b),M+1.32*y*Math.sin(b),_,"gold",0,b+w)}function ie(){for(let[a,g,M,y,b,H]of[[757.25,332,w,29,42,23],[838.25,332,ee,29,42,23],[747.4,332,w,29,34,95],[847.25,332,ee,29,34,95],[836.8,461,ee,47,105,57],[799,318.8,0,27,42,23]]){let L=g===461?1:M===0?3:a>800?3:5;for(let O=0;O<L;O++){let[W,V]=G(a,g,M,0,M===0?(O-1)*28:(M===w?-1:1)*O*29);if(M===0&&O===2)continue;if(H===23&&M!==0&&(O===1||O===4)){for(let P=0;P<4;P++){let X=7.6+10.2*P;re(W,X,V,y-2,9.3,0.85,M,d,"honey",0.4);let[U,q]=G(W,V,M,1.35);S(U,X,q,0.84,0.84,0.84,9917481)}continue}if(g===461)continue;pt(W,H,V,y,b,M);let[K,D]=G(W,V,M,1.27,(O%2?-1:1)*(y*0.5-2.7));S(K,H+(H>75?-1:1)*(b/2-3),D,1.08,1.08,1.08,9982499)}}}ie();for(let a of[739,855])p(a,114,389,23,3,146,d,"honey",0.6);A(832.1,72,417,13,24,ee,"tea",d,0,0.7),A(832.05,39.5,423,15,25,ee,"linen",15254949,0,0.86),p(801,46.24,304,52,0.67,22,13290440,"steel",0.3),p(791,46.64,304,24,0.4,18,6317157,"steel",0.2),ue([[790,46.4,295],[790,58,295],[790,64,299],[790,63,304],[790,59,305]],0.76,d,"chrome",!0);for(let a of[786,794])ue([[790,49,295],[a,51,295],[a,52,295]],0.56),ue([[a-1.4,52,295],[a+1.4,52,295]],0.32);for(let a of[297,311])ue([[804,47,a],[804,51,a],[826,51,a],[826,47,a]],0.27);for(let a=0;a<7;a++){let g=805+a*2.85;ue([[g,47,297],[g,49,297],[g,49,311],[g,47,311]],0.21);let M=new At(6,5.75,0.42,32);x(M,g,52,305,E,"ceramic",0,0,1.31)}for(let a of[782,809,817])if(be(a,54,292,[[0,0],[2.4,0],[3,4.9],[0,4.9]],a===782?13358774:E),a===809)Re(a,292,58.8);else ct(a,292,58.8,11);for(let a=0;a<5;a++){let g=324+a*6;ue([[860,74,g],[860,63,g]],0.27),S(860,61,g,1.3,2,1.7,11845055,"chrome")}for(let a of[844,858])for(let g of[361,373])R(a,47.5,g,4,1,c),p(a,48,g,11,0.6,0.7,c),p(a,48,g,0.7,0.6,11,c);x(new At(5.8,5.8,1.1,56),800,125,291,c,"",0,w),x(new Di(5.52,56),800,125,291.8,d,"dial"),p(744,47,404,17,1,22,d,"honey",0.45),et(746,48,403,E),et(744,48,410,8494244);for(let a=0;a<5;a++)st(744,46.4+a*0.52,352,0.9);p(735,51,322,7,10,9,d,"walnut",1);for(let a=0;a<5;a++)p(734,58,319+a*1.6,1.1,8,0.95,c,"",0.36,0,0,-0.18);let N=new St(1,1,112,26),Ee=N.attributes.position;for(let a=0;a<Ee.count;a++){let g=N.attributes.uv.getX(a),M=N.attributes.uv.getY(a),y=2*Math.PI*g,b=Math.min(1,M*1.38)*28.3,H=Math.max(0,M-0.72)*3.57;b+=H*(0.9+0.9*Math.cos(y*17)+0.54*Math.sin(y*32)),Ee.setXYZ(a,Math.sin(y)*b,39.46-H*(7.5+1.35*Math.sin(y*4)),Math.cos(y)*b),N.attributes.uv.setXY(a,Math.sin(y)*M*2.3,Math.cos(y)*M*2.3)}N.computeVertexNormals();for(let a=0;a<Ee.count;a++)N.attributes.normal.setY(a,Math.abs(N.attributes.normal.getY(a)));x(N,761,0,527,d,"gingham",0,0,0,"cloth");for(let[a,g]of[[762,510],[762,544],[744,527]]){let M=a==762?0:w;A(a,39.7,g,16.3,15.4,M,"mat",d,ee),st(a,39.8,g);let[y,b]=G(a,g,M,0,7.6);re(y,40.2,b,0.7,0.52,9,M,13155486,"chrome",0.19)}for(let a of[752])be(a,39.6,519,[[0,0],[2.2,0],[2.5,6],[2.3,6],[2,1],[0,1]],14148589,"vessel");for(let[a,g]of[[756,530],[766,526],[757,521]]){be(a,39.6,g,[[0,0],[3,0.3],[5,4],[4.7,4],[0,1]],a===766?3692150:E);for(let M=0;M<18;M++)S(a+n()*5-2.5,42.4+n(),g+n()*5-2.5,0.92,0.72,1.1,a===766?7617567:13530148)}p(709,51,546,20,99,94,15054231,"darkwood"),Y(709,546,20,94);for(let a=0;a<3;a++){let g=515+a*31;re(697,23,g,30,42,5,ee,14856089,"darkwood",0.8),re(694,24,g,24,35,1,ee,15516323,"darkwood",0.48),S(693,37,g,1,1,1,_,"gold");for(let M=0;M<3;M++){let y=45+18*M;for(let b=0;b<4;b++){let H=g-10+b*6;if((M+b+a)%3===0)et(694,y,H,E,0.82);else be(694,y,H,[[0,0],[2,0],[0.5,0.7],[0.32,3.8],[1.9,5.3],[2.1,8.5],[1.7,8.5],[0.6,5]],a%2?10844727:E,a%2?"gold":"vessel")}}if(a!==1)p(689,63,g,0.45,35,29,d,"cabglass")}for(let a of[44,62,80,100])p(699,a,546,24,1.2,95,14791313,"darkwood");for(let a of[499,531,562,593])p(697,71,a,16,56,1.9,14791313,"darkwood");p(693,78.8,546,1.3,0.9,26,16764808,"glow");for(let a=0;a<7;a++)at(694,87+a%3*1.5,506+a*13,10,12+a%3*2,ee,a%2?"snow":"print");for(let a of[326,360])at(720,78,a,31,24,ee,a==326?"snow":"print2");for(let a=0;a<4;a++)at(632-a%2*20,94-Math.floor(a/2)*19,650,16,13,oe,a%2?"print":"snow");for(let a of[41,63,85]){p(560,a,640,43,1,12,E);for(let g=0;g<4;g++)et(544+g*10,a+1,641,g%2?u:10447174)}for(let a=0;a<4;a++)st(567,72,644-a*0.7,1.2,-w);p(872,72,720,32,46,33,o,"",0.8);for(let a of[24,71])x(new At(10,10,1.4,36),854.5,a,720,3425108,"screen",0,0,w),A(854.35,a+17,720,28,5,ee,"control");be(705,0,298,[[0,0],[7,0],[7,1],[5,1.8],[1,2],[0.6,2.4],[0.6,87],[2.5,89],[0,89]],d,"gold"),be(705,88,298,[[0,0],[1.8,0],[6,2],[10,5.5],[10.4,6],[9.9,6.3],[5,3],[0,2]],E,"glow"),ue([[705,62,298],[701,68,298],[694,70,301],[691,66,304]],0.54,13351822,"gold",!0),S(691,65,304,2.3,3,2.3,E,"glow"),k(720,657,798,1011,0.74,d,"landing",0.55),k(770,822,894,874,0.78,d,"landing",0.5),me(771,598,0,47);for(let a of[744,943]){be(760,132,a,[[0,0],[1,0],[2.1,1.2],[4.21,1.72],[4.47,3],[0,3]],_,"gold");for(let g=0;g<7;g++)x(new kt(0.91,0.182,6,14).scale(1,1.46,1),760,131.63-g*1.78,a,_,"gold",g%2*w);for(let g of[104,118])be(760,g,a,[[0,0],[1,0],[2,0.63],[7.13,1.2],[7.33,1.82],[6.88,2.09],[0,2.09]],12098653,"gold");for(let g=0;g<8;g++){let M=g*Math.PI*0.25,y=760+Math.sin(M)*6.6,b=a+Math.cos(M)*6.6;ue([[y,105,b],[y,119,b]],0.23,12227935,"gold"),S(y,105.16,b,0.39,0.51,0.39,_)}x(new At(6.37,6.37,12.2,8,3),760,112,a,E,"vessel"),be(760,105.8,a,[[0,0],[1.65,0.52],[2.2,3.97],[1.96,7.9],[0.83,9],[0,10]],u,"glow"),S(760,103.51,a,1,1.46,1,_,"gold")}for(let[a,g,M]of[[733,998,w],[719,760,w],[800,890,ee],[712,649,w],[730,910,w]]){re(a,60,g,5,7,1,M,E,"",0.4);let[y,b]=G(a,g,M,0.8);re(y,60,b,1.6,2.7,0.45,M,o)}function Te(a,g,M,y,b){let H=["quilt","silk","duvet"][b],L=["","bedvalance","linen"][b];if(p(a,y+13,g,M,22,98,b===0?8267831:E,"",3),b===0)A(a,y+13,g+49.3,M,21,0,"linen",9713752,0,1.3),A(a+M/2+0.8,y+13,g,96,23,w,"linen",10171222,0,1.5),A(a,y+30,g+53.25,M+1,13,0,"bedvalance",9450832,0,0.85);if(p(a,y+31,g-49,M+2,59,5,b==1?h:u,"",2),!b)S(a,y+53,g-49,M*0.37,14,2,u);p(a,y+24,g,M+1,13,99,E,"",5),p(a,y+29,g+7,M+4,10,90,d,H,5);let O=new St(M+5,91,52,48),W=O.attributes.position;for(let V=0;V<W.count;V++){let K=W.getX(V),D=W.getY(V),P=Math.max(0,Math.abs(K)-M*0.45),X=(Math.sin(K*0.67+D*0.28)+Math.cos(D*0.52+K*0.36))*0.34;W.setZ(V,(b==0&&D<-16?-4:1)+X+Math.sin(K*0.24)*0.42+Math.sin(D*0.33)*0.3-P*P*0.14)}if(O.computeVertexNormals(),x(O,a,y+36,g+7,d,H,0,ee,0,"cloth"),b)for(let[V,K,D,P]of[[a,g+49.4,0,M],[a-M/2-0.6,g,ee,96],[a+M/2+0.6,g,w,96]])A(V,y+11,K,P,19,D,L,d,0,0.85);if(b===0)p(a,y+30,g+35,M+7,16,36,7415365,"",4),p(a,y+36,g+34,M+5,7,30,14729658,"",3),A(a,y+39.7,g+33,M,25,0,"throw",d,ee),p(a,y+41,g-26,32,14,12,8792146,"",5);for(let V of[-1,1]){let K=a+V*M*0.24;if(p(K,y+40,g-37,M*0.48,22,11,o,"",4,0,-0.41),!b)A(K,y+42,g-30,M*0.44,17,0,V===1?"pillow":"pillow2",d,-0.41,1)}Y(a,g,M,98,y)}Te(608,915,72,0,0);for(let a of[553,665])je(a,877,28,26,33,0,"drawer",0,u),R(a,46,874,0.55,26,_),R(a,58,874,3.2,6,o);ct(669,877,34,19),Re(551,878,34),A(633,69,857.1,189,124,0,"",14081220),A(537.1,68,965,211,124,w,"",15263182);for(let a of[940,1028])je(708,a,58,32,111,ee,"wardrobe",0,u,2);je(708,984,29,32,48,ee,"drawer",0,u),je(708,984,29,32,27,ee,"wardrobe",84,u,1),re(708,62,984,26,19,3,ee,c,"steel",0.54,"screen"),p(708,112,984,34,3,151,u,"",0.6),p(708,49,984,32,2,28,u,"",0.33),p(713,67,984,8,33,30,u),je(551,998,71,26,38,w,"drawer",0,u,2),re(542,72,996,49,57,3,w,u,"",1,"bathroom"),ct(553,979,39,14),Qe(566,944,ee),A(537.48,85,949,25,33,w,"vase"),p(608,118,980,42,3,11,E,"",1);for(let a of[592,608,624])S(a,116,981,5,2.3,4,16772548,"glow");tt(594,683,88,35),Qe(609,717,0,0,c),re(607,51,678,36,22,2,0,c,"",0.7,"screen"),p(607,39,690,30,1,9,c),R(563,56,677,0.75,36,c),p(570,74,677,16,2,2,c),S(578,73,677,6,3,4,c),je(575,832,70,30,96,oe,"pine",0,l,2),je(551,755,44,23,53,w,"dresser",0,h),A(539,75,688,36,85,w,"lace");for(let a of[670,707])A(541,74,a,12,90,w,"curtain",d,0,1.3);me(541,690,w,36);for(let a of[664,850])A(625,103,a,164,9,a==664?0:oe,"band");je(855,678,65,28,44,0,"panel",0,o,2),re(872,24,720,31,48,33,ee,o,"",1);for(let[a,g,M]of[[11,c,855],[9,8619909,854.5],[7,3291193,854]])x(new At(a,a,0.6,36),M,22,720,g,"",0,0,w);p(853,45,679,27,1,19,12697015),Te(809,718,56,141,1),Et(665,718,2,w,141,2),je(664,823,47,70,88,0,"panel",141,u,2),me(751,672,0,73,141);for(let a of[706,808])A(a,215,670,10,74,0,"drape",d,0,0.65);Qe(766,686,oe,141,l),je(713,684,25,21,34,0,"drawer",141,u),ct(714,683,175,15),Te(674,933,48,141,2),je(869,930,90,36,85,ee,"wardrobe",141,u,3),me(766,1042,oe,59,141);for(let a of[724,813])A(a,214,1041,13,68,oe,"drape",d,0,1.4);je(855,990,66,21,36,oe,"drawer",141,u,2);for(let a of[661,823])p(a,240,718,66,4,105,E,"",0,0,0,a<700?0.59:-0.59);for(let a of[659,871])p(a,241,939,63,4,126,E,"",0,0,0,a<700?0.55:-0.55);for(let[a,g]of[[746,729],[755,930],[610,771],[899,982],[626,488]]){let M=a==746||a==755?252:135;R(a,M-9,g,0.47,18,_),S(a,M-19,g,8,4,8,16773843,"glow"),R(a,M-15,g,4,5,u,8)}tt(328,784,40,85),je(506,857,118,27,88,ee,"panel",0,c,3);{let L=function(U,q,F,J,Q,Z,ce,_e=0.23){p((U+F)*0.5,(q+J)*0.5,Q,Math.hypot(F-U,J-q),Z,ce,16776436,"stairPaint",_e,0,0,Math.atan2(J-q,F-U))},W=function(U,q,F,J){H(U,(F+J-2)*0.5,q,4.92,J-F-2,4.92,0.48),H(U,J-2.47,q,5.08,4.94,5.08,1.77)},a=8.294117647058824,g=16776436,M=16116446,y=(U)=>(U-770)*8*8.294117647058824/78,b=(U)=>8.294117647058824*(13+4*(848-U)/78),H=(U,q,F,J,Q,Z,ce=0.12)=>p(U,q,F,J,Q,Z,16776436,"stairPaint",ce),O=(U,q,F,J=16776436)=>x(new Sn(U,{depth:F,bevelEnabled:!1,curveSegments:32}),0,0,q,J);p(891,173.2,821,2.65,150,95,16116446),p(890.51,80.6,798,2.5,45,48,16116446),p(867,79,775.65,46,48,1.9,16116446),p(871,101.76,845.9,46,9.6,51.2,16776436),p(872,48.8,821,44,96,3.7,16776436),Y(871,821,46,3.7,0,94),Y(891,821,2.6,95,97,152),p(830,138,774.84,123.7,6.34,3.58,16116446),p(842.4,144,774.56,94.8,215.4,4.36,16116446),p(797.6,69,772,5.2,137,6.4,16116446);for(let U=0;U<8;U++){let q=770+U*9.75,F=8.294117647058824*(U+1);p(q+4.875,F*0.5,796.8,9.76,F,43.7,d,"landing"),p(q,F-0.8,796.8,1.6,1.59,43.8,d,"landing",0.72)}let V=(U)=>{let q=U*Math.PI/10,F=Math.sin(q),J=Math.cos(q),Q=Math.min(42/F,44.5/J);return[848+F*Q,821-J*Q]};for(let U=0;U<5;U++){let q=(9+U)*8.294117647058824,F=V(U),J=V(U+1),Q=new en;if(Q.moveTo(848,821),Q.lineTo(...F),F[0]<890&&J[1]>776.5)Q.lineTo(890,776.5);Q.lineTo(...J),Q.closePath(),x(new Sn(Q,{depth:q-0.36,bevelEnabled:!1}),0,q,0,d,"landing",0,w),ue([[848,q-0.69,821],[F[0],q-0.69,F[1]]],0.68,d,"landing")}k(848,821,890,868,107.82352941176471,d,"landing",3);for(let U=0;U<4;U++){let q=848-U*19.5,F=(U+14)*8.294117647058824;p(q-9.75,F-1.11,845.4,19.5,2.22,44.8,d,"landing"),p(q+0.02,F-4.147058823529412,845.4,0.41,7.384117647058824,44.8,d,"landing"),p(q,F-0.78,845.4,1.65,1.56,44.8,d,"landing",0.7)}let K=(U)=>{let q=(U-770)/78;return 135-38*q*q*(3-2*q)},D=new en;D.moveTo(770,135),D.bezierCurveTo(796,135,822,97,848,97),D.lineTo(848,107.81);for(let U=0;U<4;U++){let q=848-19.5*U,F=8.294117647058824*(14+U);D.lineTo(q,F-0.12),D.lineTo(q-19.5,F-0.12)}D.closePath(),O(D,819.5,52);let P=new St(1,1,50,9),X=P.attributes.position;for(let U=0;U<X.count;U++){let q=770+78*P.attributes.uv.getX(U);X.setXYZ(U,q,K(q)-0.16,819.4+52.1*P.attributes.uv.getY(U))}P.computeVertexNormals(),x(P,0,0,0,16776436);for(let U of[774.6,820.6])L(769,6,848,y(848)+7,U,8.1,3.42),L(769,10.2,848,y(848)+11.2,U,1.33,3.7);for(let U=0;U<19;U++){let q=771.94+4.09*U,F=y(q)+5.9;p(q,F/2,821.92,4.085,F,2.32,16776436,"",0.17)}for(let U=0;U<10;U++)p(850.55+U*3.91,48.7,823.16,3.91,95.9,0.71,16776436,"",0.12);p(850.6,47,823.63,2.3,5.4,0.43,c,"steel",0.2),S(850.6,48,824.49,1.01,1.01,1.01,5719851,"gold");for(let U of[14,79])R(887.9,U,823.6,0.39,4,c);Y(809,821,78,3,0,250),Y(809,774,82,3,0,118);for(let U of[774.5,820.6]){W(771.25,U,0.57,63);let q=U<800?795:833,F=(J)=>y(J)+52;for(let J=777;J<q;J+=5.27){let Q=y(J)+8,Z=F(J)-1;H(J,(Q+Z)/2,U,1.52,Z-Q,1.55)}L(771,F(771),q,F(q),U,3.33,3.97,0.91),L(771,F(771)-2,q,F(q)-2,U,1,3.3)}Y(770,796,4,51,141,51),W(770,776,140,193),W(770,821,135,193),H(770,145,798.5,3.76,7.8,43.8),H(770,186,798.5,4.03,3.9,44.9,1.04);for(let U=1;U<9;U++)H(770,166,776+U*5,1.57,38.7,1.58);W(848,821,68,160),L(833,y(833)+52,848,y(848)+52,818.8,3.33,3.97,0.91),L(833,y(833)+50,848,y(848)+50,818.8,1,3.3),H(838,93.4,818.8,1.54,52,1.56),H(843,96,818.8,1.54,54,1.56);for(let U=1;U<=14;U++){let q=770+U*5.21,F=b(q);H(q,F+25,821,1.58,38.6,1.58)}L(770,b(770)+45,848,b(848)+45,821,3.9,4.02,0.98);for(let U of[821,867])L(770,b(770)+5,848,b(848)+5,U,8.5,3.48);for(let[U,q,F]of[[886.5,732,800],[772,719,795]]){let J=new en,Q=0.5*(q+F);J.moveTo(q,93),J.quadraticCurveTo(q,120,Q,120),J.quadraticCurveTo(F,120,F,93),J.lineTo(F,135),J.lineTo(q,135),J.closePath(),O(J,U-1.69,3.38,16116446)}}{let M=function(D,P,X,U=1,q=0){let F=new Hs(X.map((J)=>new Pe(...J)));x(new Mn(F.getPoints(X.length*4),52).scale(1,1,U),D,0,P,16776180,"ceramic",q)},y=function(D,P,X,U,q){be(D,P,X,[[0,0],[1.34,0.05],[1.3,0.43],[0.86,0.65],[0.67,2],[0.88,2.46],[0.84,3.4],[0.45,3.64],[0.45,4.5],[0,4.55]],14079697,"chrome"),ue([[D,P+2.84,X],[D+U*1.83,P+3.02,X+q*1.83],[D+U*3.32,P+2.8,X+q*3.32],[D+U*3.56,P+1.73,X+q*3.56]],0.51,14079697,"chrome",!0);for(let[F,J]of[[1,0],[0,1]]){ue([[D-F*1.68,P+4.5,X-J*1.68],[D+F*1.68,P+4.5,X+J*1.68]],0.248);for(let Q of[-1,1])S(D+Q*F*1.68,P+4.5,X+Q*J*1.68,0.39,0.39,0.39,14079697,"chrome")}R(D,P+4.63,X,0.68,0.61,c),R(D,P+4.98,X,0.54,0.16,o)},b=function(D,P){M(D,P,[[0,0.51],[5,0.51],[5.62,1.2],[5.7,2],[4.45,9],[3.22,21],[3.36,30],[5.04,35],[4.22,36],[0,36]],0.95),M(D,P,[[0,32],[5,32.81],[8.73,35.1],[11.06,39.4],[11.32,41.2],[11.12,41.9],[9.23,42],[8.44,41.3],[7.72,38],[5.51,36.4],[1,35.75],[0,35.72]],1.31),p(D-8.35,40,P,6.69,4,21,16776180,"ceramic",1.3);for(let X of[-5.51,5.51])y(D-8,42,P+X,1,0);R(D,35.91,P,0.98,0.18,c),S(D-5.11,39.94,P,0.17,0.54,0.66,4735289),Y(D-1,P,20,26,0,43)},H=function(D,P,X){let U=(C,T=0)=>G(D,P,X,C,T),[q,F]=U(-12.28);re(q,29,F,20.9,18.2,8.68,X,16776180,"ceramic",1.96),re(q,38.64,F,21.55,1.96,9.08,X,16776180,"ceramic",0.85);let[J,Q]=U(-6.2);ue([[q,25,F],[q,13,F],[J,13,Q]],2.32,16776180,"ceramic"),M(D,P,[[0,0.51],[6.3,0.51],[6.9,1.26],[5.37,6.4],[5.3,9],[8.71,13],[9.23,17.51],[9.06,18.6],[7.98,18.95],[0,18.8]],1.29,X),M(D,P,[[0,19.4],[8.7,19.44],[9.28,19.9],[9.16,20.68],[0,20.74]],1.31,X),M(D,P,[[0,20.94],[9.03,20.94],[9.67,21.42],[9.38,22.3],[5.1,22.8],[0,22.95]],1.29,X);let[Z,ce]=U(-9.08,9.5),[_e,B]=U(-6.24,12.97);S(Z,32.7,ce,0.98,0.98,0.98,14079697,"chrome"),ue([[Z,32.7,ce],[_e,33.72,B]],0.4);let[I,z]=U(-2);Y(I,z,X==oe?18:28,X==oe?28:18,0,37)},L=function(D,P,X,U,q=6.4,F=118){A(D,(F+q)/2,P,X,F-q,U,"porcelainTile",15525082)},a=16776180,g=14079697;L(652.63,703.6,84.3,w,6,106),L(684.5,745.18,64.5,oe,6,106),L(684.5,662.11,64.5,0,6,106),L(715.41,730.8,29.4,ee,6,106),H(686,729,oe),b(664.06,689),p(652.8,81,689,0.33,32.7,24.6,14079697,"chrome",0.16),p(660,79,737.5,13.8,23.8,14,l,"walnut",0.5),re(663.5,79,734,18.22,23,1.88,Math.PI*0.75,l,"walnut",0.72),re(664.23,79,733.27,14.54,18.8,1,Math.PI*0.75,9938076,"bathroom",0.48),S(659.6,78,728.2,0.71,0.71,0.71,_,"gold");for(let D=0;D<7;D++){let P=[];for(let X=0;X<12;X++){let U=666+Math.sin(D*0.95)*1.4+X*0.39,q=94-X*(1.26+D*0.23),F=736+3*Math.sin(D*1.6)+Math.cos(X);P.push([U,q,F]),S(U,q,F,0.66,0.57,1.09,X%3?5339470:8559460)}ue(P,0.09,m,"",!0)}ue([[653,34,713],[657,34,713],[657,34,706]],0.28,_,"gold");for(let D of[680,699])S(653.3,52,D,0.98,1,1,_,"gold"),ue([[653.4,52,D],[658,52,D]],0.33,_,"gold");ue([[652.9,52,675],[658.3,52,675],[658.3,52,704],[652.9,52,704]],0.14,14079697),p(655.6,52,689.5,5.53,0.28,29,14148828,"glass");for(let D of[684,694])R(657,108,D,1.57,6,_),S(657,104.22,D,1.52,2.02,1.52,E,"glow");ue([[653.1,121,705],[653.1,60,705]],0.081,u,""),S(653.1,60,705,0.41,0.74,0.41,o),L(897.71,742.7,161,w),L(991.72,706.5,88.4,ee),L(991.72,831.6,79.8,ee),L(991.72,771,42.2,ee,6.4,80.9),L(991.72,771,42.2,ee,116.1,127),L(944.7,662.2,94.7,0),L(944.7,870.55,94.7,oe),b(909.45,764),p(897.93,80,764,0.35,39.6,31.5,14079697,"chrome",0.14),H(975,763,ee),p(973.27,3.15,684.3,37.76,5.8,41.5,o,"ceramic",0.95),p(973,55,705.9,38,110,3.4,E),p(973,55,738.85,38,110,3.4,E),p(973,122,722.36,38,26,36,E),p(973,57,724,30,112,28,4471346);for(let D=0;D<2;D++){let P=30+D*56.3;p(954.5,P,722.4,2.51,55.96,29.82,16776180,"",0.36);for(let X=-10;X<=10;X++)p(952.97,P+2.31*X,722.4,1.46,1.9,24.5,16447214,"",0.18,0,0,0.38);S(952,P,734,0.89,0.89,0.89,_,"gold")}for(let D=0;D<2;D++){let P=674+D*20.34;p(956+D,54,P,0.34,95.3,20.51,14082012,"glass");for(let X of[-1,1])p(956+D,54,P+X*10,1.2,97,1.04,14079697,"chrome",0.18)}for(let D of[6.78,102.23])p(956.5,D,684,2.44,2.34,41.46,14079697,"chrome",0.26);ue([[956,43,694],[953,43,694],[953,57,694],[956,57,694]],0.48),ue([[991,52,683],[988,52,683],[988,94,683],[978,94,683]],0.63),R(978,93,683,4.54,1.38,c),Y(974,701,37,79,0,125);let O=[[17.96,42.1,27.5],[17.89,42,28.93],[17.45,41.72,29.14],[15.94,37,29.03],[15.26,36.2,28.4],[14.61,35.71,24.6],[12.61,33,9.27],[11.86,32.7,8.16],[10.33,30.45,7.62],[0.1,0.1,7.5]],W=new St(1,1,104,O.length-1),V=W.attributes.position,K=(D)=>Math.sign(D)*Math.pow(Math.abs(D),0.34);for(let D=0;D<V.count;D++){let P=Math.floor(D/105),X=D%105*Math.PI*2/104,[U,q,F]=O[P];V.setXYZ(D,U*K(Math.cos(X)),F,q*K(Math.sin(X))+Math.min(1,P*0.42))}W.computeVertexNormals(),x(W,973,0,827.5,16776180,"ceramic"),p(955.56,14.22,827.5,1.17,28.23,83.9,16776180,"ceramic",0.35);for(let D of[786,869])p(973,14.22,D,35.29,28.1,1.21,16776180,"ceramic",0.25);for(let D of[5.2,21.6])p(954.96,D,827.5,0.18,0.23,83.2,13089966);for(let D of[966.3,979.7])y(D,29.04,788.06,0,1);R(973,7.97,800.28,1.23,0.26,c);for(let D of[956.61,989.31])ue([[D,28,814],[D,30,817],[D,30,832],[D,28,835]],0.48,c,"chrome",!0);Y(973,827.5,36.7,84.6,0,28),ue([[991.9,45,804],[988.6,45,804],[988.6,50.4,815],[991.9,50.4,815]],0.62);for(let[D,P]of[[45,804],[50.4,815]])S(991.5,D,P,0.68,1.45,1.45,14079697,"chrome");for(let D of[744.65,797.66])A(986.65,96,D,12.5,56,ee,"rose",d,0,1.39);ue([[988,124,736],[988,124,806]],0.42,14079697);for(let D of[733,741,749])S(991,86,D,0.8,1.05,1.05,14079697,"chrome"),ue([[991,86,D],[989,86,D],[988.5,87,D]],0.35);p(934,83,870.2,32.65,42.65,0.44,14079697,"chrome",0.22),me(934,866.7,oe,26);for(let D of[917.7,950.3])ue([[D,1,862.7],[D,43,862.7],[D,43,870]],0.66);for(let D of[4.6,42])ue([[917.7,D,862.7],[950.3,D,862.7]],0.66);Y(934,866,33,7,0,42)}k(212,341,439,466,-91,d,"path"),Ve([[212,-91,466],[212,0,705],[439,0,705],[439,-91,466]],d,"drive"),Ve([[439,-91,341],[439,-91,466],[439,0,705]],d,"stonewall"),Y(439,527,3,349,-92,90);let De=10987938;for(let a of[278,430]){let g=a==278?-1:1;p(a,-40,324,1,102,246,d,"oldglass"),p(a,-77,324,3,28,246,14934487),Y(a,324,3,246,-91,120),s.push([a,201,a,447,0]);for(let M of[-64,-27,11])p(a,M,324,1.4,1.4,246,De,"steel");p(354+g*38,31,324,86,1,247,d,"oldglass",0,0,0,-g*0.485);for(let M=201;M<448;M+=30.75)if(p(a,-40,M,1.14,104,1.16,De,"steel"),p(354+g*38,31,M,87,1.46,1.31,De,"steel",0,0,0,-g*0.485),(M-201)%61.5===0)p(354,10,M,151,1.9,1.9,De,"steel")}p(354,51,324,3,3,248,De,"steel");for(let a of[201,447]){for(let g of[278,314,334,376,398,430])p(g,-40,a,2,102,2,De,"steel");Ve([[278,11,a],[354,51,a],[430,11,a]],d,"oldglass"),p(354,31,a,1.8,40,1.8,De,"steel")}for(let a of[306,403])p(a,-40,201,54,102,1,d,"oldglass"),Y(a,201,54,4,-91,106);p(354,-41,447,152,102,2,14013383,"render"),Y(354,447,152,3,-91,120),s.push([278,447,430,447,0],[278,201,334,201,0],[376,201,430,201,0]);for(let a of[334,376])p(a,-41,201,3,102,4,6833706,"boards");p(355,9,201,46,5,4,h,"wood"),p(333,-63,181,4,55,40,8866850,"boards"),p(333,-14,181,1,42,38,d,"oldglass");for(let a of[162,200])p(333,-41,a,3,99,3,9526325,"boards");for(let a of[-38,7])p(333,a,181,4,3,40,8805174,"boards");ue([[335,-42,166],[338,-42,166],[338,-42,172]],0.65);function Ie(a,g,M,y,b,H){let L=(D,P,X)=>{let[U,q]=G(a,M,y,X,D);return[U,P+g,q]};for(let D of[-1,1])if(ue([L(11*D,0.6,10),L(9*D,20,7),L(8*D,20.8,-7),L(11*D,0.6,-11)],H?0.68:1.04,H?De:b,H?"steel":"ceramic",!0),!H)ue([L(10*D,15,8),L(11*D,29,8),L(11*D,30,-3),L(10*D,29,-10)],1.2,b,"ceramic",!0);let W=new qt([[11,19],[10,21],[8,21.5],[1,20.8],[-6,20],[-8,21],[-9,24],[-10,31],[-12,41],[-12.6,42]].map(([D,P])=>new se(D,P,0))),V=new St(1,1,44,74),K=V.attributes.position;for(let D=0;D<K.count;D++){let P=V.attributes.uv.getX(D)*2-1,X=V.attributes.uv.getY(D),{x:U,y:q}=W.getPointAt(X);K.setXYZ(D,...L(P*(10.3-0.85*X-0.8*Math.pow(Math.abs(X*2-1),12)),q+(1-X)*P*P*1.35-2.6*X**10*P**6,U+X*1.45*P*P))}if(H){let D=[],P=V.index.array;for(let X=0;X<P.length;X+=3){let U=22*(V.attributes.uv.getX(P[X])-0.5),q=46*V.attributes.uv.getY(P[X]);if(q>27&&q<44&&Math.abs(U)<8&&Math.hypot(U-Math.round(U/5)*5,q-Math.round(q/5)*5)<1.17)continue;D.push(P[X],P[X+1],P[X+2])}V.setIndex(D)}if(V.computeVertexNormals(),x(V,0,0,0,b,"ceramic"),!H)for(let D=-6;D<=6;D++)ue([L(D,25,-8.6+0.014*D*D),L(D,39,-11.2+0.013*D*D)],0.43,12749659,"cane")}for(let a=0;a<4;a++)Ie(355+0.3*a,-91+a*3.35,391-a*1.1,3.04,15656914,!0),Ie(402-a,-91+a*3.25,243-a*1.28,ee+0.22,E,!1);function ut(a,g,M,y){let b=new Rn(n()*3,n()*3,n()*3),H=new Rr(1,0).applyMatrix4(new wt().makeRotationFromEuler(b)),L=[],O=[],W=[];for(let K=0;K<60;K++){let D=new se().fromBufferAttribute(H.attributes.position,K),P=L.findIndex((X)=>X.distanceTo(D)<0.001);if(P<0)P=L.length,L.push(D),O.push(new Set);W.push(P)}function V(K,D,P){let X=[],U=[];function q(J,Q){return X.push(...J.clone().normalize().multiplyScalar(Q).toArray()),X.length/3-1}q(K,5.75);for(let J=0;J<D.length;J++){let Q=D[J],Z=D[(J+1)%D.length];for(let ce=0;ce<4;ce++){let _e=Q.clone().lerp(Z,ce*0.25).lerp(K,0.021);q(_e.clone().lerp(K,0.46),5.72),q(_e.clone().lerp(K,0.075),5.68),q(_e,5.54);let B=X.length/3-3,I=(J*4+ce+1)%(4*D.length)*3+1;U.push(0,B,I,B,B+1,I+1,I+1,I,B,B+1,B+2,I+2,I+2,I+1,B+1)}}let F=new Pt;F.setAttribute("position",new dt(X,3)),F.setAttribute("uv",new dt(Array(X.length/3*2).fill(0),2)),F.setIndex(U),F.computeVertexNormals(),x(F,a,g,M,P,"plain")}for(let K=0;K<60;K+=3){let[D,P,X]=W.slice(K,K+3),U=[D,P,X,D],q=[];for(let F=0;F<3;F++){let J=U[F],Q=U[F+1];O[J].add(Q),O[Q].add(J);for(let Z of[0.3333333333333333,0.6666666666666666])q.push(L[J].clone().lerp(L[Q],Z))}V(L[D].clone().add(L[P]).add(L[X]).normalize(),q,15525847)}L.forEach((K,D)=>{let P=K.clone().cross(new se(0,1,0)).normalize(),X=K.clone().cross(P),U=(q)=>Math.atan2(q.dot(X),q.dot(P));V(K,[...O[D]].map((q)=>K.clone().lerp(L[q],0.3333333333333333)).sort((q,F)=>U(q)-U(F)),y)}),S(a,g,M,5.54,5.54,5.54,10128251)}for(let[a,g,M]of[[319,291,13932833],[325,302,12420658],[316,311,13212209],[320,323,12477487],[337,332,13671217]])ut(a,-85.29,g,M);for(let a of[239,318,379])ue([[306,11,a],[306,4,a],[309,4,a],[309,6,a]],0.42,c,"steel",!0);p(354,-90.5,381,42,1,52,4210488);function Xe(a,g,M,y,b){be(a,g,M,[[0,0],[3,0],[3.22,0.3],[4.3,6.45],[4.78,6.51],[4.79,7.87],[4.7,8],[4.14,8],[4.07,6],[2.76,0.7],[0,0.7]],b,"clay",y)}function $e(a,g,M,y,b,H,L){p(a,g,M,y,0.54,b,L);for(let O of[-1,1]){p(a+O*(y/2-0.23),g+H/2,M,0.49,H,b,L),p(a,g+H/2,M+O*(b/2-0.3),y,H,0.64,L),p(a,g+H,M+O*b/2,y+0.32,0.78,1.05,L);for(let W=-2;W<=2;W++)p(a+y*0.19*W,g+H*0.5,M+O*b*0.5,1.06,H,0.76,L)}}for(let a of[296,411]){let g=a===296?1:-1,M=a===296?318:343;p(a,-52,M,32,1.56,133,d,a===296?"rust":"darkwood",0.38);for(let y of[-63,0,63])for(let b of[-14,14])ue([[a+b,-90.8,M+y],[a+b,-52,M+y]],0.83,4471858,"steel"),ue([[a+b,-84,M+y],[a-b,-84,M+y]],0.72,4341298,"steel");for(let y of[-10,10])p(a+y,-85,M,1.24,2,129,c);for(let y=0;y<7;y++){let H=M+n()*83-7,L=a+n()*18-9,O=0.56+0.57*n();for(let W=0;W<(y%3===0?4:1);W++)Xe(L,-51.15+W*1.83,H,O,y%2?10898991:5722954)}Y(a,M,33,133,-91,70)}for(let a=0;a<3;a++)$e(297,-50.7+6.6*a,273,19,17,6.5,[5268062,13145713,11360586][a]);$e(298,-50.8,302,22,17,6,4342327);for(let a=0;a<10;a++)ue([[291+n()*11,-49,297+n()*8],[291+n()*11,-41+n()*7,297+n()*10]],0.47,a%2?8803889:1455415,"boards");for(let a=0;a<4;a++)ct(290+15*(a%2),326+a*13,-51,12+a*2);be(297,-51,259,[[0,0],[5,0],[5,6],[3,7],[1.8,9],[0,9]],2590567),ue([[298,-47,258],[299,-43,253],[300,-41,246]],1.2,3312767,"ceramic"),ue([[294,-48,258],[288,-43,258],[294,-39,258],[301,-40,258]],0.55,2590582,"ceramic",!0);for(let a of[-69,-44,-19,6])p(355,a,430,142,1.4,28,14343897,"tin");for(let a of[285,319,354,389,424]){if(ue([[a,-91,417],[a,7,417]],0.94,De,"steel"),a===424)break;if($e(a+17,-68,428,29,21,13,a%2?4274994:6644564),a===285||a===354)$e(a+17,-43,428,28,22,13,2504761);for(let g=0;g<7;g++){let M=a+7+n()*19,y=422+n()*14;if(a===285||a===354)Xe(M,-18,y,0.56+n()*0.45,8471863);else Xe(M,-43,y,0.77+n()*0.59,6706251);ue([[M,-17,y],[M+8*n()-4,-8+n()*9,y+6*n()-3]],0.71,g%2?6243622:c,"steel")}}for(let a=0;a<4;a++)for(let g=0;g<3;g++)p(346+a*6,10+g*4,432,5.91,3.86,9,d,"darkwood"),S(346+a*6,10+g*4,427,0.44,0.49,0.58,_);Y(355,430,142,28,-91,100);for(let a of[315,334])ue([[a,-90,380],[a,16,410]],1.13,De,"steel"),ue([[a,-90,413],[a,-11,402]],0.87,De,"steel");for(let a=0;a<9;a++)p(324.5,-81+a*11,382.6+a*3.1,20,1.15,3,De,"steel",0.29);for(let a of[285,423]){ue([[a,7,211],[a,7,435]],1.05,De,"steel"),ue([[a,1,289],[a,1,386]],1.31,E,"ceramic"),ue([[a,-1,292],[a,-1,383]],0.86,14935772,"ceramic");for(let g of[293,381])ue([[a,6,g],[a,1,g]],0.54);ue([[a,6,244],[a,1,282],[a,5,320],[a,-1,374],[a,4,419],[354,9,419]],0.34,c,"steel",!0)}for(let a of[262.5,324,385.5]){for(let g of[-1,1])ue([[354,11,a],[354+58*g,19,a]],0.93,De,"steel");ue([[354,11,a],[354,50,a]],0.37,c,"steel")}for(let a=0;a<9;a++)ue([[280+a*3,8,303],[280+a*3,8,412]],0.27,c,"steel");for(let a=303;a<414;a+=5)ue([[280,8,a],[304,8,a]],0.27,c,"steel");for(let a=0;a<4;a++)x(new kt(8,1.01,8,40),294,10+a*2,338,5270604,"",0,w);for(let a of[301,375])$e(409,-82,a,28,36,14,4276281);for(let a=0;a<8;a++){let g=402+n()*16,M=353+n()*33;ue([[g,-48,M],[g+n()*8,-31+n()*7,M-5]],0.9,a%2?7558193:4208179,"boards")}$e(407,-51,368,21,39,9,5456684),p(296,-26,395,31,76,15,14868435,"tin");for(let a=0;a<6;a++){let g=-54+a*11;p(296,g,383,31,1,15,14998986);for(let M=0;M<5;M++)p(296,g+0.85+M*0.77,383,21,0.7,14,[8210746,15195347,6453644,9338993,8939589][(M+a)%5],"",0,0.12*n())}for(let a of[281,311])p(a,-26,383,1,76,15,14078659);ue([[423,2,211],[397,4,228],[357,2,241],[331,4,278],[348,23,324],[353,50,341]],0.41,c,"steel",!0);for(let a=0;a<19;a++)lt(425,-35+n()*41,221+n()*164,14,23,22,6060073,29,14);for(let a=0;a<184;a++){let g=314+n()*81,M=222+n()*190;if(g>334&&g<373&&M>345)continue;let y=new Ht(1,6,4).scale(0.19+n()*0.65,0.05+n()*0.18,0.32+n()*1.44);x(y,g,-90.78,M,[7955256,6444097,5789224,8739127,5456686][a%5],"",n()*6.28,n()*0.15)}for(let a of[307,321,353]){let g=410,M=-51;be(g,M,a,[[0,0],[2.5,0.5],[3.6,7],[3.6,9],[3.2,9],[2.2,1],[0,1]],13221030,"tin");for(let y=0;y<6;y++){let b=y*1.32;ue([[g,M+2,a],[g+Math.cos(b)*5,M+11+n()*6,a+Math.sin(b)*5]],0.58,[6113587,5851958,6706250][y%3],"boards")}}for(let a=0;a<5;a++){let g=285+a*11;ue([[407,-49,g],[408,-45,g+3],[415,-43,g+5]],0.81,13673584,"boards",!0)}for(let a=0;a<3;a++){let g=347+a*7.9,M=432;for(let y=0;y<3;y++)Xe(g,21+y*1.42,M,0.68,11952444)}function gt(a,g,M){be(a,g,M,[[0,0],[1.84,0.05],[1.91,0.24],[0.49,0.47],[0.23,0.8],[0.18,3.8],[0.34,4],[1.5,4.55],[2.28,5.63],[2.5,6.83],[2.01,9],[1.9,9],[2.32,6.88],[2.13,5.78],[1.38,4.79],[0,4.35]],16776954,"vessel"),x(new kt(1.967,0.049,5,32),a,g+9,M,14143945,"chrome",0,w)}function Ue(a,g,M,y){be(a,g,M,[[0,0],[2.3,0.12],[2.5,0.4],[2.3,1],[3.6,2.4],[4.2,4.3],[3.8,5.1],[2,6.2],[1.54,8.3],[2.45,8.7],[2.4,9],[2,9],[1.2,8.3],[0,7]],y),ue([[a+2,g+7.8,M],[a+5,g+7.3,M],[a+5.23,g+5.7,M],[a+3.45,g+3.6,M]],0.34,y,"ceramic",!0);for(let[b,H]of[[2.34,0.5],[3.57,2.4],[3.8,5.1],[2.25,8.7]])x(new kt(b,0.12,6,40),a,g+H,M,_,"gold",0,w)}function rt(a,g,M){let y=(b,H,L)=>{let[O,W]=G(a,g,M,L,b);return[O,H,W]};for(let b of[-1,1])ue([y(10*b,0,9),y(9*b,17,8),y(10*b,24,7),y(10*b,35,10.6),y(9*b,44,12)],0.89,15516312,"honey",!0),ue([y(10*b,0,-10),y(9*b,14,-9),y(9*b,22,-9)],1.02,13801060,"honey",!0),ue([y(9*b,10,8),y(9*b,10,-9)],0.65,d,"walnut");for(let b of[26,35,43])ue([y(-9,b,7+(b-26)*0.28),y(0,b+1,10+(b-26)*0.25),y(9,b,7+(b-26)*0.28)],1.02,d,"walnut",!0);for(let b=-10;b<=10;b++){let H=b*0.858;ue([y(H,25,9.7-H*H*0.03),y(H,36,12.6-H*H*0.03),y(H,44,14.4-H*H*0.03)],0.27,14068861,"cane",!0)}for(let b=0;b<10;b++){let H=26+b*1.76,L=7+(H-26)*0.28;ue([y(-9,H,L),y(0,H+0.66,L+2.7),y(9,H,L)],0.245,11766362,"cane",!0)}re(a,21,g,22,2,21,M,d,"honey",0.88),re(a,23,g,21,3.6,22,M,12627330,"tweed",1.72)}for(let a of[144,208])for(let g of[614,651])rt(g,a,(a==208?0:oe)+(g==614?0.12:-0.134));for(let a of[158,194])for(let g of[614,650]){let M=a===158?1:-1;st(g,40,a,0.82),et(g-2,40.5,a,15066843,0.86),R(g-2,43.72,a,1.39,0.14,5515803)}for(let a of[588,626])for(let g of[566,605]){let M=a===588?1:-1;A(a,38.12,g,19,17,w,"mat",E,ee),st(a,38.26,g,1.09),st(a,38.81,g,0.79),gt(a+M*10,38.13,g-8),p(a,38.44,g+8.28,10,0.34,0.65,11513771,"chrome",0.15),p(a,38.44,g-8.28,10,0.34,0.7,15721398,"ceramic",0.15)}for(let a=0;a<4;a++){let g=559+a*17;for(let M of[-1,1])ue([[607+M*5,38.28,g-8],[607+M*5,38.28,g+8]],0.16,13745043,"linen")}A(607,38.16,586,10.22,82,0,"lacework",d,ee),be(606,38.25,610,[[0,0],[2.43,0.2],[2.47,11],[2,11.9],[1,12.9],[0.83,16.9],[0.97,17.1],[0.96,17.74],[0,17.8]],1911838,"ceramic"),R(606,44,610,2.5,6.35,E),R(606,54,610,0.98,3.94,_);for(let a of[498,513,525,552,563,576,586])at(701,105+n()*1.8,a,10.4,9.5+n()*2.2,ee,a%2?"vase":"print");Ue(560,86,636,15130050),Ue(573,42,638,8493730);for(let[a,g,M]of[[545,405,1],[985,966,-1]]){for(let y of[-1,1]){let b=g+y*25;if(y===-1&&M===1)continue;be(a,60,b,[[0,0],[2.8,0],[3,0.44],[1,1.06],[0.55,3.6],[1.44,4.8],[0.88,5.16],[0.58,7],[2.41,8],[1.98,8.5],[1.1,8.65]],_,"gold"),R(a,71,b,1.03,5.3,15325368),ue([[a,73.6,b],[a+0.1,74.18,b]],0.082,c,"steel")}at(a+M*2,64.7,g+13,8,9.4,M*w+0.06,"snow"),at(M===1?537.82:991.66,88,g,35.6,24.6,M*w,M===1?"print2":"snow")}for(let a of[391,395])be(545,60,a,[[0,0],[1.6,0.1],[1.9,1],[1.8,3],[0.85,4],[1,5],[0,5]],a===391?14271128:6059882);for(let[a,g,M]of[[612,428,0.176],[611,427,0.075]]){let y=g===428?23.03:23.53;re(a,y,g,10.9,0.45,14,M,g===428?11116677:3232586,"",0.12),A(a,y+0.24,g,10,13,M,"snow",d,ee)}for(let a of[338,471]){let g=new At(3.92,5.2,9,64,5,!0),M=g.attributes.position;for(let y=0;y<M.count;y++){let b=y%65%2===0?0.97:1.04;M.setX(y,M.getX(y)*b),M.setZ(y,M.getZ(y)*b)}g.computeVertexNormals(),x(g,546,91,a,15393752,"shadecloth")}for(let a of[308,315,323])ue([[735,76,a],[735,59,a]],0.32,d,"chrome"),S(735,56,a,1.4,2.3,1.2,13813681,"chrome");Ue(747,46.15,375,6521464),Re(766,301,46.3);for(let a of[297,306,315])be(860.8,46.12,a,[[0,0],[3.3,0],[3.68,1],[3.68,7],[3.37,7.36],[0,7.4]],a===306?6649431:16048838),R(860.8,54.1,a,3.77,1.1,h),S(860.8,54.9,a,0.8,0.69,0.8,_);p(827,39.6,319.99,26,6.3,1.14,c,"steel",0.51),p(827,39.6,320.8,10,2.3,0.54,2368805,"",0.21);for(let a of[833,835,837])S(a,39.6,320.7,0.48,0.48,0.43,a===835?12600615:14273469);ue([[768,41,320],[768,41,322],[785,41,322],[785,41,320]],0.6),A(777,30,322.6,11.8,23,0,"tea",13744032,0,0.7);for(let a of[389,450])p(724,61,a,8,29,1.66,E,"",0.16);for(let a of[46.9,75.16])p(724,a,419.5,8.35,1.7,62.7,E,"",0.18);for(let[a,g,M,y,b]of[[720.24,61,5,35,E],[719.46,61,4.36,34.5,o],[719.16,61,0.76,35,16776692]]){let H=M<1?34.1:32.17;for(let L of[-1,1])p(a,g,419.5+L*H,1.05,y,M,b,"",0.19),p(a,g+L*(M<1?17.45:15.47),419.5,1.06,M,H*2-M+0.3,b,"",0.19)}p(743.64,45.4,378.5,31.9,2.28,176.8,d,"counter",0.79),p(758.8,44.32,379,1.41,1.12,174,E,"counter",0.47);for(let a of[313,343,374,452])p(744,75.2,a,2.3,0.77,15,16773338,"shadecloth",0.27);for(let[a,g]of[[343,728.23],[373,728.23],[358,865.1],[317,865.1]])A(g,62,a,7.3,4.85,g<800?w:ee,"ukplug");for(let[a,g,M]of[[728.4,360,w],[728.4,324,w],[865,338,ee],[865,391,ee]])A(a,66,g,8.85,10.5,M,"sprig");for(let[a,g]of[[751,43],[847,36]])A(a,81,290.25,g,101,0,"tile"),A(a,75,290.42,9,11.4,0,"sprig");function yt(a,g,M,y,b,H,L){let O=new St(1,1,62,54),W=O.attributes.position;for(let D=0;D<W.count;D++){let P=O.attributes.uv.getX(D)-0.5,X=O.attributes.uv.getY(D),U=Math.exp(-Math.pow((X-0.305)*5,2));W.setXYZ(D,M*(P*(1-U*0.64)+L*(0.245*U+0.19*(1-X))),y*(X-0.5)+Math.sin(P*19)*0.36,(Math.sin(P*29+X*0.85)+0.32*Math.sin(P*61-X*0.34))*(1-U*0.58)*1.46)}O.computeVertexNormals(),x(O,a,85,g,H,"red",b);let[V,K]=G(a,g,b,0,L*M*0.38);x(new kt(2.46,0.44,6,36).scale(1.33,1,1),V,85-0.193*y,K,16244410,"ceramic",b,w)}for(let a of[773,828])yt(a,294,15,65,0,d,a===773?-1:1);for(let a of[518,549])yt(861,a,10.8,66,ee,d,a<530?-1:1);p(799,119,293,76,1.96,2.5,15327434,"",0.51),p(801,52,295,75,2,12,E,"counter",0.58);function pt(a,g,M,y,b,H){let L=y/2-2.8,O=b/2-2.8,W=new en;W.moveTo(-L,-O+2.35),W.quadraticCurveTo(-L+2.3,-O+2.35,-L+2.8,-O),W.lineTo(L-2.8,-O),W.quadraticCurveTo(L-2.3,-O+2.35,L,-O+2.35),W.lineTo(L,O-2.96),W.quadraticCurveTo(L-2.4,O-2.96,L-2.7,O-1.42),W.bezierCurveTo(L*0.42,O+0.68,-L*0.42,O+0.68,-L+2.7,O-1.42),W.quadraticCurveTo(-L+2.4,O-2.96,-L,O-2.96),W.closePath();for(let V=0;V<2;V++){let K=new Sn(W,{depth:0.23,curveSegments:7,bevelSegments:3,bevelSize:0.47,bevelThickness:0.44});if(V)K.scale((L-1.26)/L,(O-1.33)/O,1);let[D,P]=G(a,M,H,V?0.91:0.21);x(K,D,g,P,V?d:13736559,"honey",H)}}for(let[a,g]of[[54,30],[54,85]])re(836.8,g,461,47,a,0.9,ee,d,"honey",0.36),pt(836.42,g,461,47,a,ee),S(835,g+(g>60?-1:1)*24,440,1.14,1.14,1.14,10115115);for(let[a,g,M]of[[30,24,16],[30,22,103]])pt(836.41,M,419,a,g,ee);re(835.84,93,419,29.3,7,0.98,ee,2433830,"steel",0.3);for(let a of[407,412,417,422,427,432])x(new At(1.4,1.4,2.08,32),834.7,93,a,2038552,"steel",0,0,w),p(833.53,93.71,a,0.28,0.84,0.21,E);for(let a of[52,84])p(835.93,a,419,0.94,1.04,30,592909,"steel",0.34),ue([[835,a,405],[832.7,a,406],[832.7,a,432],[835,a,433]],0.57,10986138,"chrome",!0);for(let a of[743,853])p(a,3.8,391,23,7,150,d,"honey");p(799,3.8,308,90,7,13,d,"honey"),p(851,83,368,24,2.06,29,d,"honey",0.32),p(856,81.56,368,19,1.2,24,3685437,"steel",0.37);for(let a of[-1,1])p(854,75,367+a*10,12,1,1,c);A(750,65,472.15,47,122,0,"kpaper"),A(865.8,65,572,40,120,ee,"kpaper"),A(865.7,23,536,95,42,ee,"tile"),A(766,118,588.85,77,22,oe,"kpaper"),A(766,28,588.86,77,44,oe,"kpaper"),A(735,77,588.86,16,65,oe,"kpaper"),A(859,77,587.95,12,110,oe,"kpaper"),p(858.45,45.25,535,20.44,2.41,103.1,d,"counter",0.84),p(844.6,45.25,493,9.2,2.41,18.55,d,"counter",0.77),p(855,23,495,23,43,17,d,"honey",0.5),p(842.4,23.5,493,1.3,39,14,d,"honey",0.37),S(841.3,39,495,0.96,0.96,0.96,_),A(864.9,12,562,9.7,5.6,ee,"ukplug"),Y(860,536,21,101,0,47);for(let[a,g]of[[493,1],[564,-1]]){let M=g===1?486:586,y=(b)=>{let H=new en;H.moveTo(0,0),H.lineTo(23.4,0),H.lineTo(23.4,18),H.quadraticCurveTo(23.4,24,12,24),H.lineTo(0,24),H.closePath();let L=new Sn(H,{depth:1,bevelEnabled:!1});L.rotateX(w),L.scale(g===1?-1:-0.82,1,g),x(L,866,b,M,d,"honey")};for(let b of[74,95,114])y(b);p(866,94,M+12*g,1,40,24,d,"honey"),p(g===1?855:857,94,M,g===1?23:19,40,1.4,d,"honey")}for(let a=0;a<7;a++){let g=568+a*2.35;re(858,81+Math.sin(a),g,2.18,13+2*Math.sin(a),10,ee,[15524293,6907220,10719340,8862000,5272164,14601391,14800828][a],"",0.17);for(let M of[77,85])p(852.82,M,g,0.42,0.29,2.2,_)}be(855,95,576,[[0,0],[3,0],[1,0.54],[1,1.5],[3.6,4],[4.62,13],[4.57,14],[4.22,14],[3.23,4],[0,2]],E,"vessel"),ue([[854,98,579],[854,100,583],[854,106,583],[854,107,580]],0.49,14538961,"vessel",!0),re(739,54.44,451,25.8,15.55,19.96,w,15197916,"",0.77),re(749.19,54.54,453,19.38,13.42,0.78,w,3487289,"steel",0.41),re(749.67,54.61,453.3,16.3,10.43,0.34,w,1514269,"screen",0.14),re(749.23,59.42,440.95,4.2,2.31,0.42,w,1515806,"screen");for(let a of[51.23,55.45])x(new At(1.43,1.43,1.26,24),749.83,a,440.95,12762549,"chrome",0,0,w);ue([[749.4,49.12,444.95],[750.81,49.42,444.95],[750.81,59.65,444.95],[749.4,59.89,444.95]],0.43,E,"ceramic",!0);for(let a of[456,458,460,462])p(736,62.263,a,9,0.09,0.43,6974304);Ue(854,74.62,499,14409931);for(let a of[490,495,500])st(856,96+(a-490)*0.17,499,0.92);ue([[777,135,531],[777,114,531]],0.36,14000722,"gold");for(let a=0;a<3;a++){let g=777+6*Math.cos(a*2.095),M=531+6*Math.sin(a*2.095);ue([[777,115,531],[g,117,M],[g,115,M]],0.47,_,"gold",!0),be(g,108,M,[[2.6,0],[3.4,1],[3.7,4],[2.5,6],[1.5,7],[0,7]],u,"shadecloth")}for(let a=0;a<15;a++){let g=730+n()*12,M=475+n()*11,y=7+n()*16,b=[];for(let H=0;H<y;H++){let L=g+Math.sin(H*0.77+a)*2.1,O=M+2*Math.cos(H*0.8),W=121-H*2.1;b.push([L,W,O]),x(new Ht(1,7,4).scale(1.64,0.18,2.31),L+Math.sin(H*2.4),W,O+Math.cos(H*2.4),H%3?4218405:9543762,"",H*2.39,0.7)}ue(b,0.152,4477988,"boards",!0)}for(let a of[741,794])Qe(a,527,a===741?ee:w,0,l);for(let{x:a,width:g,back:M,top:y,bottom:b,drop:H,count:L}of sa){let O=a+g,W=(y-b)/L,V=H/(L+1),K=3290421;k(a,y,O,M,-2.4,d,"path",H+4),p(a+g/2,-1.34,(y+M)/2,g+1,2.58,M-y,13287850,"path",0.33);let D=(P,X,U=1.04)=>ue([P,X],U,3290421,"steel");for(let P=0;P<L;P++){let X=-V*(P+1),U=y-(P+0.5)*W;k(a,U-W/2,O,U+W/2,X-1.86,d,"stonewall",H+6+X),p(a+g/2,X-1.08,U-0.34,g+0.6,2.14,W+0.79,12892839,"path",0.28)}for(let P=y;P<M;P+=12)D([O-0.91,0,P],[O-0.91,46,P],0.71);for(let P=a+8;P<=O-4;P+=10)D([P,0,M-1],[P,46,M-1],0.71);D([a+4,46,M-1],[O-0.91,46,M-1],1.28),D([O-0.91,46,M-1],[O-0.91,46,y],1.28),D([O-0.91,0,M-1],[O-0.91,46,M-1],1.14);for(let P of[O-0.91,a+11]){D([P,46,y],[P,46-H,b],1.24);for(let X=0;X<=L;X++){let U=y-X*W,q=-H*X/L;D([P,q-3,U],[P,q+46,U],X&&X<L?0.77:1.04)}Y(P,(y+b)/2,1.55,y-b,-H-5,H+53)}Y(O-1,(y+M)/2,1.77,M-y,-H-5,H+54),Y(a+g/2,M-1,g,1.98,-H-5,H+54)}A(848,65,662.6,85,116,0,"tile"),A(886,65,739,58,118,ee,"tile"),re(832,96,673,58,31,16,0,E,"panel");for(let a of[818,846])re(a,96,682,27.4,30,1.5,0,d,"panel",0.66),S(a+(a<830?10:-10),84,683.6,1,1,1,_);p(854,46,681,36,2,20,12369084,"steel",0.84),p(854,47.2,681,31,1,17,6053982,"steel",0.37),ue([[854,47,673],[854,57,673],[854,60,677],[854,56,681]],0.65,d,"chrome",!0),A(841,0.95,740,89,59,0,"tile",d,ee),p(841,127,714,3,3,55,o,"glow");for(let a of[24,71]){for(let g of[10.2,8.9])x(new kt(g,0.77,7,48),853.22,a,720,13684164,"chrome",w);x(new At(1.88,1.88,1.68,32),853,a+16,728,E,"chrome",0,0,w)}for(let a of[867,879])be(a,96,716,[[0,0],[3.8,0],[3.7,10],[1.85,11.6],[2,13],[0,13]],a===867?5606819:u);p(615,16,680,33,32,21,d,"honey",0.43);for(let a=0;a<3;a++)re(615,6+a*10,691,31,9.4,1.1,0,d,"honey",0.24),S(615,6+a*10,692,1.12,1.03,1,_);p(570,42,680,21,8,15,2567211,"",1),p(611,38.4,696,26,0.6,6.7,3355701,"",0.21);for(let a=0;a<13;a++)for(let g=0;g<4;g++)p(600+a*1.75,38.93,693.8+g*1.41,1.52,0.41,1.04,4868425);for(let a=0;a<7;a++)p(584+a*2.2,44.66,675,2,13+Math.cos(a),8,[7554107,5993044,u][a%3]);p(652,36,838,62,2.5,22,d,"darkwood",0.65),Y(652,838,57,21,0,39);for(let a of[630,674]){for(let g of[-1,1])ue([[a,1,838+9*g],[a,18,838+3*g],[a,35,838+8*g]],1.05,c,"steel",!0);x(new kt(7,0.83,8,40),a,23,838,c,"steel",w);for(let g=0;g<8;g++)ue([[a,23,838],[a,23+7*Math.cos(g*0.785),838+7*Math.sin(g*0.785)]],0.35,c,"steel")}p(652,7,838,30,1,14,c,"steel",0.43,0,-0.21),p(652,39,837,28,2.7,14,d,"walnut",0.62),p(652,45,837,26,13,13,d,"walnut",3.25),ue([[648,51,837],[648,53,837],[656,53,837],[656,51,837]],0.46,_,"gold",!0);for(let a of[734,758])for(let g of[545,554])be(g,0,a,[[0,0],[1.1,0.25],[0.89,4],[1.1,6],[1.56,10],[1.1,18],[0,18]],d,"darkwood");A(540,74,814,55,80,w,"panel");for(let a=0;a<3;a++)p(689,57+a*3.4,984,4,2.7,22,[2303529,5330264,1579288][a],"steel",0.44);p(707,45,982,31,2,32,u);for(let a of[736,835,942])for(let g of[733,792])re(g,73,a,4.6,7.1,0.9,g===733?w:ee,E);{let a=t,y=(b,H,L,O,W,V,K="ceramic")=>x(new kt(O,W,7,32),b,H,L,V,K,0,w);p(853.98,45,303.49,23.96,1.99,26.05,16709094,"counter",0.27),p(853.98,22,303.5,23.96,44,26.05,d,"honey"),p(844.3,45,317.75,4.58,1.95,2.5,16709094,"counter");{let U=function(j,le,fe,pe,ge,he,Be=16316922,Ce="polishedSteel",Le=0.04,Ae=0){x(new Pn(pe,ge,he,1,Le),...D(j,le,fe),Be,Ce,0,Ae)},q=function(j,le="polishedSteel",fe=!1,pe=16316922){let ge=new St(1,1,j[0].length-1,j.length-1),he=0;for(let Be of j)for(let Ce of Be)ge.attributes.position.setXYZ(he++,...Ce);if(fe)ge.index.array.reverse();ge.computeVertexNormals(),x(ge,858.37,46,332.45,pe,le)},C=function(j,le,fe,pe,ge){x(new At(le,le,pe,36),...D(fe,j,z),ge,"ceramic",0,0,w)},te=function(j,le){let fe=new en;if(j(fe),le){let pe=new Ts;le(pe),fe.holes.push(pe)}T.push(fe)},b=858.37,H=46,L=332.45,O="polishedSteel",W="brushedSteel",V=1645086,K=16316922,D=(j,le,fe)=>[858.37+j,46+le,332.45+fe],P=(j,le,fe=16316922,pe="polishedSteel",ge=!1)=>ue(j.map((he)=>D(...he)),le,fe,pe,ge),X=(j,le,fe,pe,ge,he,Be=16316922,Ce="polishedSteel")=>S(...D(j,le,fe),pe,ge,he,Be,Ce),F=(j)=>11.05-0.019*j*j-0.00053*j**4,J=[[0,0.56],[4.85,0.56],[5.02,0.62],[5.14,0.77],[5.16,0.95],[5.16,3.15],[5.16,6.25],[5.15,7.79],[5.12,8.34],[5.05,8.9],[4.94,9.38],[4.78,9.82],[4.56,10.17],[4.3,10.44],[4,F(4)]],Q=(j)=>j.slice().reverse().map(([le,fe])=>[-le,fe]),Z=[...Q(J),...J.slice(1)],ce=[...J,...Array.from({length:15},(j,le)=>[3.5-le*0.5,F(3.5-le*0.5)]),...Q(J)],_e=-6.8,B=4.6;q([_e,B].map((j)=>Z.map(([le,fe])=>[le,fe,j])),"polishedSteel",!0);for(let j of[-1,1]){let le=j<0?_e:B,fe=(ge,he)=>ce.map(([Be,Ce])=>[Be*(1-he/5.16),Ce-he*(Ce-0.65)/10.4,j*ge]);q([[Math.abs(le),0.018],[7.89,0.018],[8.16,0.064],[8.39,0.16],[8.58,0.36],[8.7,0.59],[8.75,0.85]].map((ge)=>fe(...ge)),"brushedSteel",j>0),q([[-0.16,0.02],[-0.14,-0.058],[-0.095,-0.105],[0.1,-0.105],[0.16,-0.055],[0.16,0.022]].map(([ge,he])=>fe(Math.abs(le)+ge,he)),"polishedSteel",j>0);let pe=new en(fe(8.75,0.85).slice(0,-1).map(([ge,he])=>new Pe(ge,he)));x(new fi(pe),...D(0,0,8.75*j),16316922,"brushedSteel",j>0?0:oe),X(0,11.132,le,0.185,0.1,0.185);for(let ge of[-1,1])x(new At(0.48,0.43,0.58,16),...D(ge*4.12,0.29,j*7.67),1645086),X(ge*4.12,0.03,j*7.67,0.55,0.025,0.5,3551276,"");for(let ge=-3;ge<=3;ge++){let he=ge*0.985,Be=(Le,Ae)=>[he,0.65+(F(he/(1-Ae/5.16))-0.65)*(1-Ae/10.4),j*Le],Ce=[[he,4.04,j*8.755],Be(8.755,0.85),Be(8.704,0.59),Be(8.584,0.36),Be(8.394,0.16)];P(Ce,0.085,1118483,""),X(he,4.04,j*8.755,0.085,0.085,0.04,1645086,"");for(let Le of[-1,1])P(Ce.map(([Ae,Se,ze])=>[Ae+Le*0.101,Se,ze]),0.023)}}for(let j=0;j<4;j++){let fe=function(pe,ge,he,Be){let Ce=[],Le=(Ae,Se)=>Ce.push([Ae,F(Ae)-Be,le+Se]);for(let Ae=0;Ae<4;Ae++){let Se=Ae==0||Ae==3?1:-1,ze=Ae<2?1:-1;for(let Ge=0;Ge<=4;Ge++){let Ye=(Ae+Ge/4)*w;Le((pe-he)*Se+Math.cos(Ye)*he,(ge-he)*ze+Math.sin(Ye)*he)}if(Ae%2===0)for(let Ge=1;Ge<16;Ge++)Le((pe-he)*Se*(1-Ge/8),ge*ze)}return[...Ce,Ce[0]]},le=_e+(B-_e)*(j+0.5)/4;q([fe(4,1.425,0.0001,0),fe(3.83,1.11,0.26,0),fe(3.73,0.99,0.23,0.022),fe(3.64,0.895,0.18,0.093),fe(3.6,0.846,0.16,0.19),fe(3.6,0.845,0.16,0.36)]),q([fe(3.6,0.845,0.16,0.35),fe(3.6,0.845,0.16,5.6)],"",!1,1578519),p(...D(0,5.52,le),7.26,0.17,1.74,1644312);for(let pe of[-1,1]){P([[-3.51,10.01,le+pe*0.56],[3.51,10.01,le+pe*0.56]],0.036,10656655,"chrome");for(let ge=-3;ge<=3;ge++){let he=ge*0.969;P([[he,10.29,le+pe*0.835],[he,10.04,le+pe*0.57],[he,6.02,le+pe*0.58]],0.025,9471868,"chrome")}}}let I=(_e+B)*0.5;U(-5.17,3.5,I,0.055,0.44,11.02,1381399,""),U(-5.19,3.23,I,0.115,0.094,11.03),U(-5.19,3.78,I,0.115,0.094,11.03),U(-5.17,2.18,I,0.06,1.69,0.16,1645086,""),P([[-5.15,2.87,I],[-5.83,2.87,I],[-7.04,2.87,I+0.035]],0.106),X(-7.16,2.88,I+0.035,0.664,0.66,0.66,1645086,"ceramic");for(let j of[-1,1]){U(-5.11,0.52,I+3.52*j,0.96,0.25,0.68,1645086,"",0.12);for(let le of[1.8,4.61]){let fe=I+5.21*j;X(-5.21,le,fe,0.095,0.18,0.18),p(...D(-5.301,le,fe),0.02,0.03,0.23,3683122),p(...D(-5.301,le,fe),0.02,0.23,0.03,3683122)}}let z=6.33;U(-5.255,6.3,z,0.24,0.86,1.77,1645086,"",0.099),U(-5.389,6.3,z,0.21,0.56,1.35,11870236,"ceramic",0.084,0.047),U(-5.496,6.46,z-0.09,0.034,0.073,0.97,14637890,"ceramic"),C(4.79,0.146,-5.19,0.13,1645086),C(3.21,1.256,-5.27,0.39,1645086),C(3.21,1.14,-5.48,0.047,3355187);for(let j=-12;j<=12;j++){let le=j*0.222;p(...D(-5.509,3.21+Math.cos(le),z+Math.sin(le)),0.028,j%4?0.103:0.24,0.061,E,"",0,0,le)}C(3.21,0.8,-5.535,0.13,1645086),U(-5.872,3.21,z,0.98,1.59,0.55,2302500,"ceramic",0.22,-0.21),U(-6.36,3.764,z-0.122,0.025,0.24,0.08,E,"",0.008,-0.21),P([[-5.178,4.5,2.48],[-5.178,4.5,3.53],[-5.178,5.43,3],[-5.178,4.5,2.48]],0.023);for(let j of[2.86,3,3.14])P([[-5.18,4.68,j],[-5.18,4.81,j+0.042],[-5.18,4.97,j]],0.015);let T=[];te((j)=>j.moveTo(0,0).lineTo(0,2).lineTo(0.54,2).bezierCurveTo(1.73,2,1.73,0,0.54,0).closePath(),(j)=>j.moveTo(0.39,0.43).lineTo(0.54,0.43).bezierCurveTo(1.18,0.43,1.18,1.57,0.54,1.57).lineTo(0.39,1.57).closePath()),te((j)=>j.moveTo(1.55,1.4).lineTo(1.55,0.58).bezierCurveTo(1.55,-0.23,2.83,-0.23,2.83,0.58).lineTo(2.83,1.4).lineTo(2.43,1.4).lineTo(2.43,0.59).bezierCurveTo(2.43,0.28,1.95,0.28,1.95,0.59).lineTo(1.95,1.4).closePath()),te((j)=>j.moveTo(3.12,1.29).bezierCurveTo(3.72,1.58,4.23,1.35,4.23,0.9).lineTo(4.23,0.11).bezierCurveTo(3.73,-0.11,3,0.01,3,0.47).bezierCurveTo(3,0.87,3.44,0.99,3.83,0.88).quadraticCurveTo(3.75,1.21,3.14,0.98).closePath(),(j)=>j.moveTo(3.41,0.46).bezierCurveTo(3.41,0.65,3.86,0.65,3.86,0.46).bezierCurveTo(3.86,0.27,3.41,0.27,3.41,0.46).closePath());for(let j of[4.43,5.02])te((le)=>le.moveTo(j,0).lineTo(j+0.385,0).lineTo(j+0.385,j>5?1.4:2).lineTo(j,j>5?1.4:2).closePath());te((j)=>j.moveTo(5,1.8).bezierCurveTo(5,1.56,5.42,1.56,5.42,1.8).bezierCurveTo(5.42,2.04,5,2.04,5,1.8).closePath()),te((j)=>j.moveTo(5.55,1.04).lineTo(5.55,1.26).lineTo(6.13,1.91).lineTo(6.13,1.4).lineTo(6.53,1.4).lineTo(6.53,1.04).lineTo(6.13,1.04).lineTo(6.13,0.61).quadraticCurveTo(6.13,0.35,6.53,0.38).lineTo(6.53,0).quadraticCurveTo(5.72,-0.05,5.72,0.54).lineTo(5.72,1.04).closePath());let ae=new Sn(T,{depth:0.053,bevelThickness:0.028,bevelSize:0.02,bevelSegments:1,curveSegments:6}).translate(-3.265,0,0);for(let j of[-1,1])x(ae.clone(),...D(0,1.38,j*8.75),d,"polishedSteel",j<0?oe:0);x(ae.scale(0.335,0.335,0.53),...D(-5.16,4.37,-4.42),d,"brushedSteel",ee),ue([[863.4,47.2,331],[864.46,46.39,327],[864.58,46.38,319],[864.43,47.3,317],[863.9,57,317],[863.9,62,317]],0.145,2236962,"",!0),p(864,62,317,2.11,3.1,2.9,E,"",0.41)}{be(837,46.03,308.5,[[0,0],[4,0],[4.16,0.16],[4.02,0.61],[2,0.93],[0.46,1],[0.37,19],[0,19]],14605523,"chrome"),S(837,65.38,308.5,0.8,0.81,0.8,5715754,"walnut");for(let L=0;L<6;L++){let O=L*2.0944+(L>2?1.14:0.18),W=L>2?57.97:50.74,V=(X,U)=>[837+X*Math.sin(O),U,308.5+X*Math.cos(O)];ue([V(0.1,W+2),V(2.48,W+2.76),V(2.64,W+3.28)],0.178,d,"chrome");let K=[16446433,13752525,15984072,15328733,15786970,15265502][L],D=(X,U)=>V(4.4+X*Math.cos(0.48)+U*Math.sin(0.48),W+U*Math.cos(0.48)-X*Math.sin(0.48));x(new Mn([[0,-2.3],[1.57,-2.3],[1.81,-2.08],[2.1,2.08],[2.06,2.23],[1.87,2.23],[1.63,-1.94],[0,-1.94]].map(([X,U])=>new Pe(X,U)),32),...V(4.4,W),K,"ceramic",O,0.48);for(let X of[1,1.41])x(new kt(2.05,0.063,6,32),...D(0,X),[7640987,11499890,7638135][L%3],"ceramic",O,w+0.48);ue([D(-1.78,-1.23),D(-3.39,-0.63),D(-3.63,1.41),D(-2.76,2.11),D(-1.9,1.53)],0.26,K,"ceramic",!0)}}p(857,77,291.72,5.6,16.7,2.56,15523786,"",0.38);for(let[b,H]of[[82,10038817],[78.6,2644298],[75,12010787]])p(857,b,293.03,4.88,3.06,0.18,H);for(let b of[81.4,82.3,78.4,74.9])p(857,b,293.14,3.38,0.26,0.08,E);for(let b of[855.7,858.3])p(b,68.55,292.4,0.7,3.1,0.27,2236962);{let L=new St(1,1,64,7),O=L.attributes.position,W=[[0.05,0.05,38.28],[3.08,5.29,38.28],[3.56,5.74,38.62],[4.25,6.34,43.82],[4.12,6.19,44.03],[3.89,5.94,43.85],[3.19,5.4,38.81],[0.05,0.05,38.81]];for(let V=0;V<O.count;V++){let[K,D,P]=W[Math.floor(V/65)],X=V%65*2*Math.PI/64,U=(q)=>Math.sign(q)*Math.pow(Math.abs(q),0.48);O.setXYZ(V,U(Math.cos(X))*K,P,U(Math.sin(X))*D)}L.computeVertexNormals(),x(L,832.68,0,336.2,10929899,"ceramic");for(let V of[-1,1])ue([[836.41,42.2,336.2+3.72*V],[837,43.65,336.2+3.72*V],[838.86,43.65,336.2+3.72*V],[839.16,42.47,336.2+3.72*V]],0.27,13294062,"ceramic");Y(832.68,336.2,8.4,12.7,38,6)}me(862.9,519,ee,26);{let L=new Pn(17.74,28.9,19.22,3,1.12),O=L.attributes.position;for(let K=0;K<O.count;K++){let D=0.948+0.00345*O.getY(K);O.setX(K,O.getX(K)*D),O.setZ(K,O.getZ(K)*D)}L.computeVertexNormals(),x(L,854.4,14.68,546,11639418),p(854.4,29.6,546,18.43,1.23,19.86,9470836,"",0.44),p(845.63,25.06,546,0.22,1.14,4.77,14735045,"",0.092);let W=new en;W.moveTo(-9.16,0),W.lineTo(-9.16,1.66),W.lineTo(-3.75,7.89),W.quadraticCurveTo(-2.48,9,0,9),W.quadraticCurveTo(2.48,9,3.75,7.89),W.lineTo(9.16,1.66),W.lineTo(9.16,0),W.closePath();for(let K of[-1,1])x(new Sn(W,{depth:0.84,bevelThickness:0.21,bevelSize:0.26,bevelSegments:2}),854.4,30.18,546+K*9-0.42,13815491),p(854.4+K*8.51,30.9,546,1.57,1.64,18.82,12697268,"",0.29),p(854.4+K*5.16,34.65,546,9.36,0.66,16.37,13807993,"",0.27,0,0,-K*0.794);p(854.4,38.03,546,4.71,1.19,16.46,13940344,"",0.58),Y(854.4,546,18.74,20.26,0,39.46);let V=46.49;be(855,V,541,[[0,0],[6.7,0],[7.81,0.91],[7.92,2.04],[7.56,2.18],[7.36,0.66],[0,0.49]],d,"honey");for(let[K,D,P,X,U]of[[-4.16,2.89,2.51,13646362,2.08],[-4.07,-1.65,2.62,15367453,2.21],[0.46,-4.09,2.72,12269857,2.13],[0.39,0.29,2.66,15307552,2.16],[0.14,4.66,2.63,10168352,2.26],[4.36,2.53,2.52,14125074,2.21],[4.27,-2.13,2.54,11779398,2.04],[2.51,-0.24,6.11,16038425,2.18],[-1.92,-1.68,6.04,16503627,2.06]])if(S(855+K,V+P,541+D,U,U*0.96,U,X,"ceramic"),X===10168352||X===13646362||X===11779398)ue([[855+K,V+P+U*0.83,541+D],[855+K+0.3,V+P+U+0.42,541+D]],0.1,7360564,"boards");for(let[K,D,P,X]of[[853,555,1.04,4861471],[853,563,0.91,5777954],[859.9,559,1.16,7295786]])be(K,V,D,[[0,0],[3,0],[3.34,0.33],[3.34,7.61],[2.94,8.15],[2.94,9],[2.68,9],[2.66,8.12],[3.11,7.42],[3.11,0.3],[0,0.3]],16579321,"vessel",P),be(K,V+0.3,D,[[0,0],[3,0],[3.03,5.96],[0,6.12]],X,"ceramic",P),y(K,V+8.19*P,D,2.97*P,0.13,14605523,"chrome"),p(K-3*P,V+7.46*P,D,0.33,2.14,1.3,14605523,"chrome",0.14),R(K,V+9.06*P,D,3.21*P,0.63,8465950);for(let K=0;K<4;K++){let D=572+K*3.47,P=[13,16,14,16.5][K];re(859.8,V+P/2,D,3.08,P,10,ee,[15063481,5269105,14786119,7543842][K],"",0.15),p(854.7,V+P-2.6,D,0.18,1.27,2.31,E),p(854.7,V+1.51,D,0.18,0.25,2.54,_)}for(let K=0;K<6;K++)p(851.67,V+0.53+K*1.04,578,5.8,1.04,9.38,K%2?3224376:4995378,"",0.12),p(848.74,V+0.53+K*1.04,578,0.13,0.51,7.12,K%3?14273962:15309149);Ue(854.67,V,528.36,11951164);for(let K=0;K<7;K++){let D=K*2.4,[P,X,U]=[855+Math.sin(D)*4.13,V+14+n()*5.2,528+Math.cos(D)*4.13];ue([[854.67,V+7.88,528.36],[P,X,U]],0.091,4414499);for(let q=0;q<5;q++)S(P+0.74*Math.cos(q*1.26),X,U+0.74*Math.sin(q*1.26),0.63,0.72,0.63,K%2?13060921:16771794)}be(854.2,V,512.5,[[0,0],[3,0],[4.29,5.7],[4.68,6],[4.63,6.91],[4.04,6.91],[3.68,5.63],[0,5.63]],10375209);for(let K=0;K<8;K++){let D=[];for(let P=0;P<11+K*2;P++){let X=P/10,U=854.2-9.97*Math.min(X,1)+Math.sin(P*0.62+K)*1.38,q=V+6.12+Math.sin(Math.PI*Math.min(X,1))*4.2-21*Math.max(X-1,0),F=512+Math.cos(K*2.4)*3.41+Math.sin(P*0.45+K)*2.38;D.push([U,q,F]),x(new Ht(1,8,5).scale(1.14,0.16,1.62),U+Math.sin(P)*0.78,q,F+Math.cos(P)*0.94,[5665589,9147966,3755816][(P+K)%3],"",K*1.5+P*2.4,0.22+n()*0.62)}ue(D,0.09,4150825,"boards",!0)}}t=a}{let g=function(B,I,z,C,T,te,ae,j){p(B,I+te/2,z,C-0.27,te-0.12,T-0.27,15260346,"",0.045,ae);for(let pe of[I+0.045,I+te-0.045])p(B,pe,z,C,0.09,T,j,"",0.04,ae);let[le,fe]=G(B,z,ae,T/2-0.12);p(le,I+te/2,fe,C,te,0.28,j,"",0.13,ae)},P=function(B,I,z,C,T){let te=1.93-Math.tan(V)*I;W(B,te,I,z+0.14,0.099,C+0.14,9473929,0.046,V),W(B,te+0.105,I,z,0.232,C,T,0.11,V)},a=15917523;for(let B of[541.25,559.75])for(let I of[447.6,464.4])be(B,0,I,[[0,0],[0.68,0],[0.8,0.32],[0.8,0.72],[0.6,1.02],[0.53,6.4],[0.82,6.9],[0.82,9.2],[0.53,9.8],[0.49,22],[0.82,23.1],[0.82,26.8],[0,26.8]],15917523,"darkwood"),R(B,8.94,I,0.85,0.27,_);p(550.5,7.83,456,21.2,1.05,18.9,15917523,"darkwood",0.23),p(550.5,26.57,456,22.1,0.94,20.4,14468789,"darkwood",0.28),p(550.5,27.45,456,23,1.1,21.3,15917523,"darkwood",0.37),Y(550.5,456,23,21.3,0,34),g(550,8.36,455,11,14.5,1.35,0.5*oe,8207925),g(550,9.71,455.6,10.7,13,1.18,1.46,4347223);for(let B=0;B<3;B++){let I=new St(9.7,13.1,10,16),z=I.attributes.position;for(let C=0;C<z.count;C++){let T=z.getX(C),te=z.getY(C);z.setZ(C,0.055*Math.cos(T*1.5)+0.29*Math.pow(Math.max(0,(T-te)/11),5))}I.computeVertexNormals(),x(I,553,11.05+B*0.18,456,16117991,"",1.28+B*0.11,ee)}g(543.7,28,460,8,8.2,1.16,1.61,10517077),p(544,30.03,461,6.57,1.74,3.62,8301270,"",0.18,0.13),p(544,30.91,461,4.73,0.05,1.72,12706283,"",0.02,0.13),p(544,30.95,461,3.36,0.05,0.54,4477025,"",0.02,0.13);let M=new St(3.15,1.31,16,5),y=M.attributes.position;for(let B=0;B<y.count;B++){let I=y.getX(B),z=M.attributes.uv.getY(B);y.setZ(B,(0.12+0.24*z)*Math.sin(6*I)+0.43*z*z),y.setY(B,z*(0.9+0.26*Math.cos(4*I)+0.31*I))}M.computeVertexNormals(),x(M,544,30.94,461,E,"",0.13);let b=1.31,H=16775921,L=13421251,O=(B,I,z)=>{let[C,T]=G(554.45,454.9,b,z,B);return[C,28+I,T]},W=(B,I,z,C,T,te,ae,j,le=0)=>p(...O(B,I,z),C,T,te,ae,"ceramic",j,b,le);W(0,0.31,0,10.45,0.62,9.71,L,0.29);let V=0.132,K=new Pn(10.63,1.45,9.91,2,0.43),D=K.attributes.position;for(let B=0;B<D.count;B++){let I=D.getZ(B),z=D.getY(B)/1.45+0.5;D.setY(B,0.47+z*(1.45-Math.tan(V)*I))}K.computeVertexNormals(),x(K,...O(0,0,0),H,"ceramic",b);for(let B=0;B<4;B++)for(let I=0;I<3;I++){let z=0.04+B*1.08,C=(I-1)*1.43;P(C,z,1.18,0.86,15789542);let T=["bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg","cefg","abcdef","bcefg"];for(let te of T[B*3+I]){let[ae,j,le]={a:[0,-0.2],b:[0.11,-0.1,1],c:[0.11,0.1,1],d:[0,0.2],e:[-0.11,0.1,1],f:[-0.11,-0.1,1],g:[0,0]}[te];p(...O(C+ae,2.157-Math.tan(V)*(z+j),z+j),le?0.049:0.24,0.017,le?0.2:0.047,5789522,"",0,b,V)}}for(let B=0;B<3;B++)P(-3.52,0.44+1.34*B,1.44,0.78,[8562324,12039085,10444376][B]);for(let B=0;B<6;B++)W(3.55,1.88-B*0.051,0.36+B*0.38,1.65,0.062,0.096,7960944,0.027,V);P(3.52,3.48,1.43,0.7,L);for(let B of[-1,1])W(B*4.37,2.44,-2.71,2.2,1.28,3.29,15789541,0.56);let X=[[0,4.99,0.72,1.03],[1.6,4.91,0.72,1.06],[2.38,4.77,0.83,1.18],[2.94,4.49,1.05,1.41],[3.5,4.22,1.16,1.58],[4.4,4.13,1.11,1.66],[5.15,4.08,1.02,1.54],[5.57,4.06,0.85,1.23],[5.81,4.04,0.55,0.81],[5.94,4.04,0.03,0.04]],U=X.slice(1).reverse().map(([B,...I])=>[-B,...I]).concat(X),q=new St(1,1,U.length-1,24),F=q.attributes.position,J=(B)=>Math.sign(B)*Math.pow(Math.abs(B),0.69);for(let B=0;B<F.count;B++){let[I,z,C,T]=U[B%U.length],te=2*Math.PI*q.attributes.uv.getY(B);F.setXYZ(B,...O(I,z+C*J(Math.cos(te)),-2.73-T*J(Math.sin(te))))}q.computeVertexNormals(),x(q,0,0,0,H,"ceramic");let Q=14868435,Z=new qt([[562.48,27.7,461.3],[562.49,19.7,461.55],[562.52,16.9,459.64],[562.47,19.8,457.48],[562.52,27.72,457.76]].map((B)=>new se(...B))),ce=38,_e=[];for(let B=0;B<=ce*10;B++){let I=B/(ce*10),z=Z.getPointAt(I),C=Z.getTangentAt(I),T=I*ce*2*Math.PI,te=0.235*Math.sin(T);_e.push(z.add(new se(0.235*Math.cos(T),C.z*te,-C.y*te)))}x(new pn(new qt(_e),ce*10,0.076,5),0,0,0,Q,"ceramic"),ue([O(-5.79,4.03,-2.73),[551.23,30,461.16],[557.62,28.12,462.42],[561.82,28.2,461.36],_e[0].toArray()],0.11,Q,"ceramic",!0),ue([_e.at(-1).toArray(),[561.81,28.32,457.71],O(-1.76,0.66,4.87)],0.11,Q,"ceramic",!0)}{let b=function(Z,ce,_e,B,I,z,C=d,T="darkwood",te=0.08,ae=0){x(new Pn(B,I,z,1,te),Z,ce,_e,C,T,0,0,ae)},H=function(Z,ce,_e,B,I,z,C=18){x(new Mn(B.map((T)=>new Pe(...T)),C),Z,ce,_e,I,z)},L=function(Z,ce,_e,B){H(Z,ce,_e,[[0,0],[2.08,0],[2.22,0.1],[2.27,0.23],[2.27,2.32],[2.21,2.48],[2.04,2.53],[0.93,2.57],[0.81,2.7],[0.81,3.1],[0.7,3.1],[0.7,2.49],[2.12,2.35],[2.12,0.33],[0,0.33]],d,"vessel",24),H(Z,ce,_e,[[0,0.36],[2.09,0.36],[2.09,1.36],[1.98,1.29],[0,1.29]],16768941,"vessel",24),H(Z,ce,_e,[[0.72,2.63],[0.94,2.65],[0.94,2.78],[0.88,2.8],[0.88,3.2],[0.95,3.23],[0.95,3.35],[0.53,3.35],[0.53,2.75]],B,"gold");for(let[I,z,C]of[[-0.41,4.3,10.4],[0.57,2.2,9.6],[-1.5,0.82,10.8],[-0.4,-1.1,9.2],[1.43,-2.54,10.2],[-1.09,-3.4,9.9]]){let T=Z+I*0.075,te=_e+z*0.075;ue([[T-I*0.39,ce+0.4,te-z*0.39],[T+I,ce+C,te+z]],0.101,2169880,"")}},O=function(Z,ce,_e,B){let I=_e*0.5,z=new en;z.moveTo(-I,15.2),z.lineTo(-I,9.5),z.bezierCurveTo(-I+4,12.7,-I+4,13.7,-3.4,12.5),z.bezierCurveTo(-1.9,12.3,-1.5,11.45,0,11.45),z.bezierCurveTo(1.5,11.45,1.9,12.3,3.4,12.5),z.bezierCurveTo(I-4,13.7,I-4,12.7,I,9.5),z.lineTo(I,15.2),z.closePath(),x(new Sn(z,{depth:1.15,curveSegments:5,bevelSegments:2,bevelSize:0.15,bevelThickness:0.15}),Z,0,ce,d,"darkwood",B)},V=function(Z,ce,_e,B,I,z){x(new At(1,1,0.12,16).scale(I,1,B),Z,ce,_e,z,"gold",0,0,w)},K=function(Z,ce,_e){V(Z,ce,_e,0.49,0.66,9658413),V(Z-0.06,ce+0.12,_e,0.42,0.45,14001752),V(Z-0.13,ce+0.14,_e,0.14,0.14,2627856),p(Z-0.14,ce-0.12,_e,0.09,0.4,0.16,2627856)},P=function(Z,ce,_e,B,I,z,C,T="darkwood"){b(774.59+(Z-ce)*Math.SQRT1_2,43.59+(Z+ce)*Math.SQRT1_2,_e,B,I,z,C,T,0.084,D)},a=754.4,g=14001752,M=9658413,y=11769730;for(let Z of[-1,1])for(let ce of[-1,1]){let _e=779.3+Z*8.68,B=754.4+ce*12,I=[[0,0.74,0.44],[0.81,0.74,0.44],[0.96,0.87,0.44],[0.96,1.12,0.44],[1.22,1.27,0.41],[1.33,1.7,0.39],[1.18,2.32,0.31],[0.85,2.72,0.12],[0.71,3.02,0.05],[0.78,3.27,0],[0.7,3.47,-0.04],[0.56,4.2,-0.19],[0.6,5.7,-0.32],[0.78,7.1,-0.31],[1.02,8.45,-0.05],[1.43,9.84,0.28],[1.83,11.3,0.49],[1.94,12.45,0.39],[1.8,13.66,0.18],[1.46,15.38,0]],z=new Mn(I.map(([T,te])=>new Pe(T,te)),14),C=z.attributes.position;for(let T=0;T<C.count;T++){let te=I[T%I.length][2];C.setX(T,C.getX(T)+Z*te),C.setZ(T,C.getZ(T)+ce*te)}z.computeVertexNormals(),x(z,_e,0,B,d,"darkwood");for(let T of[-1,0,1])ue([[0.48,2.8,0.29],[1.04,2.24,0.48],[1.23,1.74,0.49],[1.08,1.31,0.4]].map(([ae,j,le])=>[_e+Z*ae+T*le,j,B+ce*(ae-T*le*Z)]),0.126,15125433,"darkwood")}O(770.4,754.4,23,ee);for(let Z of[-1,1])O(779.3,754.4+Z*12,16.5,Z>0?0:oe);let W=new en([[769,14.7],[790.3,14.7],[790.3,49.18],[780.18,49.18],[769,38]].map(([Z,ce])=>new Pe(Z,ce)));x(new Sn(W,{depth:28,bevelSize:0.18,bevelThickness:0.16,bevelSegments:2}),0,0,740.4,d,"darkwood");for(let[Z,ce,_e,B,I]of[[14.6,22,0.75,28.8,11769730],[15.08,22.76,0.48,29.5,d],[30.95,22.45,0.5,29,11769730],[31.46,23.03,0.61,29.76,d],[31.97,22.35,0.44,28.9,15324874]])b(790.6-ce*0.5,Z,754.4,ce,_e,B,I,"darkwood",0.18);b(784.78,49.64,754.4,11.74,0.72,29.08,d,"darkwood",0.21);for(let[Z,ce]of[[19.24,7.56],[26.98,7.16],[35.08,5.45]]){b(768.48,Z,754.4,1.14,ce,26.35,11769730,"darkwood",0.12),b(767.96,Z,754.4,0.62,ce-0.42,25.92,d,"darkwood",0.19),b(767.64,Z,754.4,0.13,ce-1.1,25.1,15587265),K(767.51,Z+0.64,754.4);for(let _e of[-1,1]){let B=754.4+_e*6.85;V(767.49,Z+0.45,B,1.68,0.58,9658413),V(767.42,Z+0.45,B,0.75,0.88,14001752);for(let I of[-1,1])V(767.39,Z+0.48,B+I*1.38,0.49,0.63,14001752),S(767.17,Z+0.48,B+I*1.38,0.34,0.25,0.25,9658413,"gold");ue([[767.1,Z+0.49,B-1.38],[766.73,Z+0.49,B-1.62],[766.69,Z-0.14,B-1.7],[766.62,Z-0.72,B-0.73],[766.57,Z-0.79,B],[766.62,Z-0.72,B+0.73],[766.69,Z-0.14,B+1.7],[766.73,Z+0.49,B+1.62],[767.1,Z+0.49,B+1.38]],0.115,14001752,"gold",!0)}}let D=oe/4;P(0,0.28,754.4,15.78,0.62,27.77,11769730),P(0,0.57,754.4,15.47,0.33,27.48,d);for(let Z of[-1,1])P(Z*6.73,0.744,754.4,0.083,0.036,25.44,13145943,"gold"),P(0,0.744,754.4+Z*12.68,13.53,0.036,0.083,13145943,"gold"),P(-7.53,0.779,754.4+Z*9.8,0.57,0.12,1.79,14001752,"gold");P(5.78,0.78,754.4,1.28,0.11,1.01,14001752,"gold"),P(5.78,0.84,754.4,0.61,0.06,0.21,2562069,""),Y(778.6,754.4,24.4,29.76,0.74,49.26),L(785.5,50,747.7,14001752);let X=16381677,U=15328471,q=1043;b(740.95,23.3,q,10.35,42.4,47.1,U,"",0.14),b(740.42,1.25,q,9.3,2.5,46,U,"",0.09),b(741.13,44.49,q,11.68,0.93,48.07,U,"",0.17),b(741.23,45.33,q,13.28,0.89,49.1,X,"",0.17);for(let Z of[-1,1]){let ce=q+Z*11.72;b(746.6,23.25,ce,1,41.5,23.15,X,"",0.12),b(747.1,23.25,ce,0.25,36.82,18.84,U,""),b(747.22,23.25,ce,0.3,36.2,18.22,X,"");let _e=q+Z*2.63;ue([[747,38,_e],[747.88,38,_e]],0.29,9658413,"gold"),S(747.93,38,_e,0.49,0.7,0.7,14001752,"gold")}Y(741.95,q,13.1,49.1,0,45.79);let F=45.78;H(741.52,F,1058.4,[[0,0.15],[1.85,0.15],[1.92,0],[2.12,0],[2.14,0.13],[2,0.33],[1.74,0.96],[1.56,2.15],[1.48,2.49],[1.35,2.67],[0.91,2.88],[0.52,2.92],[0.53,3.22],[0,3.22]],14001752,"gold",24);for(let[Z,ce]of[[0.39,1.985],[0.54,1.915],[2.38,1.53],[2.48,1.49],[3.2,0.54]])x(new kt(ce,0.034,5,24),741.52,F+Z,1058.4,9658413,"gold",0,w);H(741.52,F,1058.4,[[0,3.2],[0.45,3.2],[0.57,3.34],[0.57,3.48],[0.49,3.55],[0.49,3.94],[0.58,4.56],[0.69,5.49],[0.72,6.36],[0.61,6.84],[0.4,7.1],[0,7.21]],d,"darkwood"),L(741.9,F,1043.58,11313819);let J=742.2,Q=1028.5;b(J,F+1.39,Q,6.9,2.76,10.2,d,"darkwood",0.25),b(J,F+2.96,Q,7.04,0.56,10.35,11769730,"darkwood",0.21),b(J,F+3.22,Q,6.71,0.26,10.02,d,"darkwood",0.13);for(let Z of[0.29,2.57,2.81])p(J,F+Z,Q,6.99,0.082,10.26,11971742,"chrome");for(let Z of[-1,1]){for(let ce of[-2.9,2.9])p(J+ce,F+3.35,Q,0.13,0.053,9.13,13023653,"chrome"),S(J+ce,F+3.37,Q+Z*4.49,0.23,0.075,0.23,13747639,"chrome");p(J,F+3.35,Q+4.5*Z,5.8,0.053,0.13,13023653,"chrome")}for(let Z=0;Z<8;Z++){let ce=Z*oe/4;x(new kt(0.85,0.093,4,14).scale(0.42,1,1),J+Math.sin(ce)*1.23,F+3.38,Q+Math.cos(ce)*1.23,14802387,"chrome",ce,w)}S(J,F+3.41,Q,0.42,0.11,0.42,14001752,"gold"),b(J+3.53,F+2.16,Q,0.22,1.77,1.19,d,"chrome"),S(J+3.7,F+1.81,Q,0.19,0.23,0.21,9658413,"gold")}{let a=(y,b,H,L,O,W,V=0,K=0.045)=>{let D=new St(L,O,4,6),P=D.attributes.position;for(let X=0;X<P.count;X++){let U=0.5-P.getY(X)/O;P.setZ(X,K*U**3*(1+0.46*Math.sin(P.getX(X)*0.61)))}D.computeVertexNormals(),x(D,y,b,H,d,W,oe,0,V)},g=800.85,M=89.3;p(800.85,89.3,585.86,11.76,16.6,0.23,11811633);for(let y=0;y<3;y++)p(800.85-0.035*y,88.53+0.079*y,585.67-0.08*y,10.65,13.67,0.076,y===0?12232594:16379356);p(800.7900000000001,88.69,585.39,10.56,13.54,0.09,E),x(new kt(0.45,0.084,6,18),800.85,97.28,585.04,13153682,"gold"),ue([[800.85,98.1,587],[800.85,98.1,585],[800.85,97.6,584.98]],0.095,11574141,"steel"),S(800.85,97.86,584.88,0.21,0.21,0.17,c),p(803.25,73,589,4.34,4.34,1.1,15788507,"",0.21),p(803.25,73,588.32,1.39,1.91,0.4,E,"",0.12,0,0.18);for(let y of[-1,1])S(803.25+1.59*y,73,588.38,0.12,0.12,0.1,c);p(798.43,71,585.94,4.99,3.51,0.12,E);for(let y of[69.52,72.43])p(798.43,y,585.83,4.89,0.36,0.13,13592893);p(798.37,67.79,585.89,2.7,1.72,0.26,10851954,"steel",0.11),p(784.84,73.6,590,23.32,1.31,1.57,E,"",0.1),p(784.84,73.02,589.13,23.14,0.3,0.53,9931124);for(let[y,b,H,L,O]of[[793.87,4.91,9.21,"paperOchre",-0.012],[788.37,5.37,10.24,"paperNote",-0.017],[782.55,5.52,7.27,"paperGreen",0.02],[776.85,5.17,7.23,"paperOchre",-0.013]]){let W=72.93-H/2;p(y,W,590.1,b,H,0.18,14997439,"",0,0,0,-O),a(y,W,589.94,b,H,L,O,0.12),p(y,72.87,589.72,1.25,0.56,0.27,12233890,"steel")}a(792.7,57.34,590.87,6.38,4.62,"paperSlip",0.084),a(787.12,57.1,590.67,7.52,4.94,"paperNote",-0.038),a(792.06,61.41,589.66,8.08,4.43,"paperFlower",0.037),a(776.26,58.88,590.75,4.18,6.01,"paperSlip",-0.146),a(763.72,62.62,590.9,6.34,8.2,"paperGreen",0.056)}{let P=function(C,T,te,ae,j){let le=j?12329253:2434087,fe=(pe,ge,he,Be,Ce="steel",Le=he)=>L(C,63+ae*(pe+ge)*0.5,T,te*he,ae*(ge-pe),Be,Ce,24,te*Le);fe(0,0.052,0.91,2434087),fe(0.052,0.106,0.997,j?le:12698822),fe(0.106,0.153,1,2434087),fe(0.153,0.246,0.994,j?3815222:12698822),fe(0.246,0.327,0.86,2434087,"steel",1),fe(0.327,0.79,0.78,14541797,"glass"),fe(0.33,0.782,0.35,12566973,"chrome"),fe(0.39,0.733,0.208,15590855,"ceramic");for(let pe=0;pe<4;pe++){let ge=pe*w+0.52;L(C+te*0.764*Math.sin(ge),63+0.558*ae,T+te*0.764*Math.cos(ge),0.051,0.483*ae,12698822,"steel",7)}if(fe(0.78,0.832,0.974,2434087),fe(0.832,0.893,0.951,le,j?"ceramic":"steel"),fe(0.893,0.925,0.98,2434087),fe(0.925,0.97,0.76,j?le:12698822,"steel",0.97),fe(0.97,1,j?0.23:0.76,2434087),!j){let pe=63+0.866*ae;for(let ge of[-1,1])O(C+ge*te*0.98,pe,T,0.25,12698822,"steel");V([[C-te,pe,T],[C-te,74.6,T],[C-te*0.77,76.08,T],[C,76.18,T],[C+te*0.77,76.08,T],[C+te,74.6,T],[C+te,pe,T]],0.063,12698822,"steel",22),ue([[C-te*0.79,76.18,T],[C+te*0.79,76.18,T]],0.18,2434087,"steel")}},J=function(C,T,te,ae,j,le,fe,pe=!1){let ge=new St(1,1,32,pe?48:18),he=ge.attributes.position,Be=ge.attributes.uv;for(let Ce=0;Ce<he.count;Ce++){let Le=Be.getY(Ce),Ae=Be.getX(Ce)*Math.PI*2,Se=Ae*8+2*Le,ze=j*(0.83+0.17*Math.cos(Se)+0.048*Math.cos(3*Se))*Math.min(1,0.35+2.4*Le)*(1-0.24*Math.exp(-(((Le-0.67)*16)**2)));he.setXYZ(Ce,Math.sin(Ae)*ze+fe*Le,ae*Le+0.69*Math.sin(Se)*Le**6,Math.cos(Ae)*ze)}if(ge.computeVertexNormals(),x(ge,C,te,T,le,"linen"),pe){let Ce=ge.attributes.color;for(let Le=0;Le<he.count;Le++){let Ae=Le%33%8,Se=Math.floor(Le/33)%12;if(Ae===1||Se===4)Ce.setXYZ(Le,0.18,0.24,0.22);if(Ae===2||Se===5)Ce.setXYZ(Le,0.07,0.16,0.12);if(Ae===4||Se===8)Ce.setXYZ(Le,0.025,0.055,0.086)}}return L(C+0.67*fe,te+ae*0.67,T,j*0.81,1.45,pe?2179903:2434087,""),L(C+fe,te+ae+0.85,T,j*0.42,2.8,2434087,"steel"),[C+fe,te+ae+2.25,T]},z=function(C,T,te,ae,j,le,fe=!1){let{sin:pe,cos:ge,PI:he}=Math,Le=(ze,Ge,Ye,ft,nt="linen")=>{let Ct=new St(1,1,ze,Ge),{position:_t,uv:zt}=Ct.attributes;for(let Zt=0;Zt<_t.count;Zt++)_t.setXYZ(Zt,...Ye(2*he*zt.getX(Zt),zt.getY(Zt)));Ct.computeVertexNormals(),x(Ct,0,0,0,ft,nt)};function Ae(ze,Ge){let Ye=1-Ge,ft=ze+le+0.44*Ye+0.095*pe(9*Ye+C),nt=ft*7+Ye*1.64+0.29*ge(11*Ge+C),_t=(0.951+0.11*Ye-0.21*Math.exp(-3*Ye))*(1-0.65*Math.exp(-15*Ye))*(1+0.139*pe(nt)+0.062*ge(4*ft-2*Ye)+0.059*pe(13*ft+Ge)+0.035*pe(28*Ge+ze*3));return[C+Ye*j+5.28*pe(ze)*_t,93.43-T*Ye+Ye**4*(0.74*ge(3*ze)+0.51*pe(ze*7))-0.21*ge(ft*4)*Ge,644.16+4.13*ge(ze)*_t+0.34*pe(7*Ye+le)]}Le(44,25,Ae,te);let Se=(ze,Ge=0)=>{let Ye=Ae(he+le*0.28+0.33*pe(ze*3+C)+Ge,ze);return Ye[2]-=0.055,Ye};V(Array.from({length:24},(ze,Ge)=>Se(Ge/25)),0.112,ae,"linen",32);for(let ze=0;ze<5;ze++){let[Ge,Ye,ft]=Se(0.23+0.132*ze);x(new At(0.44,0.44,0.21,12),Ge,Ye,ft-0.1,ae,"",0,w);for(let nt of[-0.105,0.105])O(Ge+nt,Ye,ft-0.216,0.055,12363927,"linen")}V(Array.from({length:38},(ze,Ge)=>Ae(he*2*Ge/37,0.026)),0.106,ae,"linen",47);for(let ze of[-1,1]){let Ge=function(ft,nt){let Ct=1-nt,_t=pe(Ct*he),zt=1+0.085*ge(5*ft+Ct)+0.056*pe(32*nt+2*ft)-0.16*Math.exp(-((nt-0.072)**2)*480),Zt=(1.65+1.23*nt)*zt*(1-0.91*Math.exp(-16*Ct));return[C+ze*(3.35+1.44*_t+0.64*Ct)+j*Ct+Zt*pe(ft),91.32000000000001-(31+2*ze*j)*Ct-0.57*pe(ft+Ct),641.5+0.3*ze-0.78*Ct+0.78*nt+ge(ft)*Zt+0.58*pe(8*nt+C)]};Le(18,23,Ge,te),V(Array.from({length:20},(ft,nt)=>Ge(he*2*nt/19,0.055)),0.139,ae,"linen",24);let Ye=[];for(let ft=0;ft<=10;ft++){let nt=ft/10,[Ct,_t,zt]=Ae(he+ze*(1-nt)**2*1.94,1-nt*0.246);Ye.push([Ct,_t,zt-0.32])}V(Ye,0.63,ae,"linen",16)}if(fe)S(C,96.2,644.87,4.89,3.84,4.16,2434086,"linen"),x(new Ht(1,19,8).scale(4.76,0.49,3.62),C+0.23,94.47,641.77,2368550,"linen",-0.15,-0.085,0.06),O(C,100,644.85,0.34,2763050,"linen")},a=16775663,g=15656663,M=13213793,y=12698822,b=2434087,H=(C,T,te,ae,j,le,fe=16775663,pe="",ge=0,he=0)=>x(new dn(ae,j,le),C,T,te,fe,pe,ge,0,he),L=(C,T,te,ae,j,le,fe="",pe=14,ge=ae)=>x(new At(ae,ge,j,pe),C,T,te,le,fe),O=(C,T,te,ae,j,le)=>x(new Ht(ae,8,6),C,T,te,j,le),W=(C,T,te,ae,j,le,fe=0)=>x(new kt(ae,j,5,16),C,T,te,le,"steel",fe),V=(C,T,te=12698822,ae="steel",j=12)=>{let le=new qt(C.map((fe)=>new se(...fe)));x(new pn(le,j,T,6),0,0,0,te,ae)},K=63;H(907,80.1,651.86,22.5,35.9,0.51,15656663);for(let C of[62.49,97.61])p(907,C,648.3,22.7,1.02,7.65,16775663,"",0.1);H(907,61.41,645,22.39,1.37,0.78,16775663);for(let C of[-1,1]){let T=907+C*10.88;H(T,80,648.31,0.8,34.18,7.58,16775663),H(907+C*1.14,96.85,645.68,1.45,0.59,1.34,6578003,"steel"),H(907+C*1.14,96.57,645.63,0.86,0.24,0.68,12698822,"steel");let te=C*0.671,ae=C*Math.cos(te),j=-C*Math.sin(te),le=T+5.46*ae,fe=644.51+5.46*j;p(le,80,fe,10.97,35.24,0.66,16775663,"",0.135,te);for(let pe of[66.41,93.92]){L(T,pe,644.35,0.196,2.16,13213793,"gold"),H(T+ae*0.59,pe,644.5+j*0.59,1.18,1.7,0.16,12698822,"steel",te);for(let ge of[pe-0.5,pe+0.5])O(T,ge,644.12,0.096,2434087,"steel")}O(T+ae*9.95+0.6*C,79.2,644.51+j*9.95,0.44,13213793,"gold");for(let pe=0;pe<3;pe++)Y(T+ae*(1.8+pe*3.59),644.51+j*(1.8+pe*3.59),2.13,3.7,62,36)}Y(907,648.4,22.75,7.65,61,38);let D=[12698822,10457208,13942667,13213793,12894126,14867658];for(let C=0;C<3;C++){let T=92.89-C*5.13;H(907,T,651.21,20.98,1.28,0.69,15919839);for(let te=0;te<6;te++){let ae=915.52-te*3.405,j=C*6+te;V([[ae,T,650.99],[ae,T-0.16,650.31],[ae,T-0.1,649.79],[ae,T+0.43,649.69]],0.069,8750982,"steel",8);let le=0.52+0.09*Math.cos(j*5),fe=T-le-0.24;W(ae,fe,650.08,le,0.056,12698822,0.35*Math.sin(j));let pe=[4,4,3,5,2,2,5,3,2,3,2,4,3,3,5,1,3,3][j];for(let ge=0;ge<pe;ge++){let he=ge-(pe-1)/2,Be=he*0.172+0.09*Math.sin(j*3+ge),Ce=1.17+0.82*(0.5+0.5*Math.sin(j*3.29+ge*2.74)),Le=ae+he*0.19,Ae=fe-le-0.17+0.072*Math.abs(he),Se=650.27-ge*0.141,ze=D[(ge+3*j)%6],Ge=ge%2?"steel":"gold",Ye=(ft,nt,Ct,_t)=>H(Le+ft*Math.cos(Be)+nt*Math.sin(Be),Ae+ft*Math.sin(Be)-nt*Math.cos(Be),Se,Ct,_t,0.103,ze,Ge,0.24*Math.cos(j+ge),Be);W(Le,Ae,Se,0.258,0.104,ze,0.37*Math.cos(ge*2.4)),Ye(0,0.28,0.47,0.215),Ye(0,0.34+0.5*Ce,0.18,Ce),Ye(0.093,Ce+0.21,0.24,0.22),Ye(0.11,Ce-0.084,0.21,0.147)}if([1,2,4,5,10,13,16,17].includes(j)){let ge=0.22*Math.cos(j);W(ae-0.29,fe-0.67,649.48,0.31,0.067,12698822,w),p(ae-0.3,fe-1.97,649.04,1.07,2.56,0.5,2434087,"",0.22,0.14,0,ge),H(ae-0.28,fe-2.22,648.77,0.76,0.72,0.07,j===2?4610440:5591114,"",0.14,ge);for(let Be of[-0.15,0.14])H(ae-0.28,fe-2.22+Be,648.722,0.43,0.069,0.02,12237484,"",0.14,ge)}if([0,1,5,8,9,15].includes(j)){let ge=j===9?2250647:j===15?14987063:15393484,he=j===1?0.56:-0.146;if(W(ae+0.29,fe-0.61,649.55,0.23,0.05,13213793,w),H(ae+0.25+0.74*Math.sin(he),fe-1.48,648.85,1.07,1.55,0.107,ge,"",0,he),j===5){for(let Be of[-1,1])H(ae+0.14+Be*0.42,fe-1.48-Be*0.061,648.78,0.23,1.55,0.05,13250092,"",0,he);H(ae+0.14,fe-1.49,648.76,0.33,0.36,0.05,13250092,"",0,0.65)}else for(let Be=0;Be<4;Be++)H(ae+0.22+0.76*Math.sin(he),fe-1.77+Be*0.155,648.78,0.72-Be*0.074,0.055,0.02,j===9?E:7565158,"",0,he)}}}be(909.92,84.39,649.04,[[0,0],[0.51,0],[0.52,0.1],[0.39,0.22],[0.27,0.62],[0,0.77]],13213793,"gold"),V([[909.92,85.03,649.04],[909.9,85.48,649.25],[909.1,86.97,650]],0.052,13213793);for(let C=0;C<19;C++)O(915.51+0.21*Math.sin(C*0.26),81.96-C*0.229,649.49,0.148,14060931,"ceramic");for(let C of[-1,1])W(905.25+C*0.3,80.03,648.77,0.27,0.091,15908127),H(905.25-C*0.12,81.02,648.78,0.121,1.68,0.09,12698822,"steel",0,-0.39*C);P(910.46,647.68,2.22,10.52,!1),P(905.39,647.03,1.78,7.39,!0),be(914.97,63,646.24,[[0,0],[0.76,0],[0.76,0.64],[0.4,1.87],[0.4,5.49],[0,5.49]],16039458),L(914.97,68.72,646.24,0.42,0.65,2434087,"steel"),L(914.97,63.22,646.24,0.79,0.41,2434087,"steel");for(let C of[913.62,914.51,915.4])x(new At(0.4,0.4,2.55,14),C,63.49,649.36,14584883,"steel",0,w),x(new At(0.19,0.19,0.16,12),C,63.49,648.04,12698822,"steel",0,w);be(900.48,63,647.7,[[0,0],[2.07,0],[2.42,1.47],[2.61,1.81],[2.61,2.23],[2.23,2.21],[1.81,0.42],[0,0.42]],11174500);for(let C=0;C<9;C++)O(900.45+Math.sin(C*2.2)*1.45,65.06+0.37*Math.sin(C),647.72+1.2*Math.cos(C*2.18),0.68,[2434087,10367011,15062958][C%3],"ceramic");for(let[C,T,te,ae,j,le,fe]of[[899,73.7,650.6,2.28,11.95,0.186,2043987],[900.65,71.12,649.59,3.12,7.95,0.228,2565161],[906.5,70.66,650.58,5.66,5.68,-0.75,2634314]]){H(C,T,te,ae,j,0.81,fe,"",0,le);for(let pe=-3;pe<=3;pe++)H(C-pe*0.45*Math.sin(le),T+0.45*pe*Math.cos(le),te-0.437,ae*0.72,0.138,0.08,pe%2?15058540:10191937,"",0,le)}let U=Object.fromEntries(Object.entries(i).map(([C,T])=>[C,T.length])),q=r.length,F=13014897;for(let C of[897.36,916.64])for(let T of[638.18,649.38])p(C,15.37,T,1.11,30.58,1.11,F,"darkwood",0.16),L(C,30.78,T,0.57,0.33,7227440,"darkwood"),O(C,31.22,T,0.54,6373411,"darkwood"),p(C,1.08,T,1.27,1.49,1.27,4336930,"",0.21);for(let C of[3.6,29.17]){for(let T of[638.21,649.35])p(907,C,T,18.34,1.97,0.93,F,"darkwood",0.14);for(let T of[897.36,916.64])p(T,C,643.79,0.91,1.95,10.26,F,"darkwood",0.14)}p(907,3.35,643.8,18.28,0.58,10.18,F,"darkwood",0.15),H(907,3.68,643.81,17.6,0.26,9.83,3419691,"steel"),p(907,29.08,643.79,0.67,1.46,10.46,F,"darkwood",0.14);for(let C of[897.34,905.72,916.67])ue([[C,29.33,638.39],[C,29.33,637.1]],0.13,13213793,"gold"),O(C,29.33,637.04,0.28,13213793,"gold");Y(907,643.55,20.8,13.42,0,54.6);for(let[C,T,te,ae,j]of[[910.62,646.6,2.41,43.4,12292459],[898.96,646.45,0.84,42.1,9721132],[909.6,641.46,0.23,39.76,6766891]]){let le=C+te;if(ue([[C,4.24,T],[le,ae,T]],0.54,j,""),L(C,4.68,T,0.69,1.74,2434087,"steel"),L(le,ae-0.39,T,0.62,0.37,13213793,"gold"),C>910)V([[le-2.72,ae-0.59,T],[le-0.8,ae+0.41,T],[le,ae+0.63,T],[le+2.27,ae+0.62,T],[le+4.12,ae+0.3,T],[le+4.59,ae-0.21,T]],0.72,6640971,"darkwood"),O(le+4.59,ae-0.21,T,0.69,7164993,"darkwood");else V([[le,ae-0.29,T],[le,ae+1.84,T],[le+1.61,ae+2.73,T],[le+3.02,ae+1.66,T],[le+2.95,ae-0.24,T]],0.62,j,"darkwood"),O(le+2.95,ae-0.23,T,0.63,j,"darkwood")}for(let[C,T,te,ae,j]of[[904.21,647.36,36.2,5654334,-1.07],[913.8,641.23,32.2,1519189,1],[901.48,641.9,34,1979715,-0.6]]){let[le,fe,pe]=J(C,T,4,te,2.35,ae,j);V([[le,fe-0.23,pe],[le,fe+3,pe],[le+1.64,fe+4.12,pe],[le+3.26,fe+3,pe],[le+3.17,fe+1.59,pe]],0.57,2434087,"steel")}for(let[C,T,te,ae]of[[900.1,-0.71,2773833,897.34],[905.68,0.54,13609370,905.72],[913.02,0.78,2372178,916.67]]){let[j,le,fe]=J(C,635.86,4.74,17.18,1.75,te,T,C===900.1);V([[j,le,fe],[ae-0.51,27.84,636.49],[ae,29.47,637.17],[ae+0.61,28.1,636.65],[j+0.38,le,fe]],0.083,3878957,""),Y(C,635.86,3.6,3.6,3.2,24)}let Q=new St(1,1,22,15),Z=Q.attributes.position;for(let C=0;C<Z.count;C++){let T=Q.attributes.uv.getX(C)-0.5,te=Q.attributes.uv.getY(C),ae=(te-0.5)*2.65;Z.setXYZ(C,905.5+11.8*T,43.95+Math.cos(ae)*4.19-1.7*T+0.38*Math.sin(18*T+te),643.6+Math.sin(ae)*4.55+0.29*Math.sin(26*T))}Q.computeVertexNormals(),x(Q,0,0,0,16776952,"linen");let ce=Q.attributes.color;for(let C=0;C<Z.count;C++)if(Q.attributes.uv.getY(C)<0.17-0.082*Math.sin(7*Q.attributes.uv.getX(C)))ce.setXYZ(C,0.025,0.33,0.88);let _e=(C)=>652+(C-652)*0.842;for(let[C,T]of Object.entries(i))for(let te of T.slice(U[C]??0))te.translate(0,0,-652).scale(1,1,0.842).translate(0,0,652);for(let C of r.slice(q))C[1]=_e(C[1]),C[3]=_e(C[3]);let B=[801.4,813.1,824.8,836.5,848.2,859.9],I=91;p(830.65,I,651.34,65.6,5.2,1.86,14003065,"darkwood",0.33);for(let C of B){p(C,I,650.25,1.45,3.27,0.45,13213793,"gold",0.18);for(let T of[-1.12,1.12])O(C,I+T,649.98,0.16,7493175,"gold");V([[C,91,650.1],[C,91,648.9],[C,92.2,647],[C,94.5,645.35],[C,95.1,644.45]],0.31,13213793,"gold"),V([[C,91,648.94],[C,89.1,648.26],[C,88.44,646.5],[C,89.31,645.37]],0.28,13213793,"gold"),O(C,95.1,644.45,0.61,13213793,"gold"),O(C,89.31,645.37,0.47,13213793,"gold")}z(B[1],48.8,2110277,1321273,-1.81,0.91),z(B[2],65.8,4665403,3351345,-0.49,-0.58),z(B[3],43.8,2379853,2178370,1,0.17,!0),z(B[4],46.1,9667984,7496816,1.94,0.71),Y(830.65,644.35,52.4,12.4,26,74),Y(830.65,650.5,66,3.4,88,8)}{let V=function(P,X){let U=P.attributes.position,q=new xt(X),F=[];for(let J=0;J<U.count;J++){let Q=U.getX(J),Z=U.getY(J),ce=U.getZ(J),_e=12*Q+3.4*ce+Math.sin(0.67*Z+Q)+0.23*Math.sin(2*Z),B=0.93+0.095*Math.sin(_e)+0.049*Math.sin(2.5*_e)-0.11*Math.cos(_e*0.29);F.push(B*q.r,B*q.g,B*q.b)}x(P,994.42,71.4,1025.04,X,"carvedOwl",y),P.setAttribute("color",new dt(F,3))},K=function(P,X,U=!1){let q=new qt(P.map((Z)=>b(...Z))),F=new St(1,1,64,U?15:38),J=F.attributes.position,Q=F.attributes.uv;for(let Z=0;Z<J.count;Z++){let ce=Q.getX(Z)*2*Math.PI,{x:_e,y:B,z:I}=q.getPointAt(Q.getY(Z)),C=1+(Math.sin(16*ce+0.28*B)+0.5*Math.sin(23*ce+0.65*B)+0.35*Math.cos(9*ce-0.17*B))*(U?0.024:0.007),T=_e*Math.sin(ce)*C,te=I*Math.cos(ce)*C,ae=-T*Math.sin(y)+te*Math.cos(y)+1025.04-1025,j=15.6-Math.sqrt(243.35999999999999-ae**2);J.setXYZ(Z,T,U?Math.max(j-0.018,B):B,te)}F.computeVertexNormals(),V(F,X)},D=function(P,X,U){let q=new qt(P.map((ce)=>b(...ce))),F=18,J=8,Q=new pn(q,18,1,8),Z=Q.attributes.position;for(let ce=0;ce<=18;ce++){let _e=ce/18,B=_e*(X.length-1),I=Math.min(X.length-2,Math.floor(B)),z=Sl.lerp(X[I],X[I+1],B-I),C=q.getPointAt(_e);for(let T=ce*9;T<(ce+1)*9;T++){let te=b().fromBufferAttribute(Z,T).sub(C).multiplyScalar(z).add(C);Z.setXYZ(T,te.x,te.y,te.z)}}Q.computeVertexNormals(),V(Q,U)},a=994.42,g=71.4,M=1025.04,y=ee-0.21,b=(...P)=>new se(...P),H=8935483,L=5322026,O=9922889,W=4401436;K([[2.35,-0.12,1.94],[2.43,0.36,1.92],[2.31,1.1,1.86],[2.24,2.68,1.76],[2.17,4.1,1.73],[2.04,4.45,1.59],[1.58,4.58,1.43],[0.01,4.59,0.01]],5322026,!0),K([[0.01,4.18,0.01],[1.2,4.33,0.95],[2.1,4.98,1.65],[2.76,6.1,2.05],[3,7.45,2.22],[2.9,8.81,2.13],[2.46,10.41,1.92],[2.09,11.31,1.58],[1.95,12.56,1.45],[1.55,13.26,1.08],[0.95,13.57,0.74],[0.01,13.66,0.01]],8935483);for(let P of[-1,1]){let X=new St(1,1,24,24),U=X.attributes.position,q=X.attributes.uv;for(let J=0;J<U.count;J++){let Q=q.getX(J)*Math.PI*2,Z=q.getY(J),ce=Math.sin(Math.PI*Z)**0.68,_e=2.85-0.94*Z+0.77*ce+0.45*ce*Math.sin(Q),B=-1.37+1.6*Z+1.67*ce*Math.cos(Q),I=4.43+6.44*Z+1.48*ce*Math.cos(Q);U.setXYZ(J,_e*P,I,B)}if(P===-1)X.setIndex(Array.from(X.index.array).reverse());X.computeVertexNormals(),V(X,7358260),D([[P*2.32,2.54,-0.83],[P*2.52,2.93,-0.74],[P*2.6,5.46,-0.9],[P*2.27,6.2,-0.96]],[0.045,0.49,0.56,0.01],6043946);let F=(J,Q)=>V(J.rotateY(0.45*P).translate(0.946*P,12.02,1.29),Q);F(new Ht(1,28,18).scale(1.015,0.98,0.35),4401436),F(new Ht(1,28,18).scale(0.88,0.83,0.26).translate(0,0,0.147),9922889);for(let[J,Q,Z,ce]of[[0.936,0.12,0.16,5714982],[0.808,0.055,0.305,11567194]])F(new kt(J,Q,8,32).scale(1,0.94,1).translate(0,0,Z),ce);F(new Ht(0.183,15,11).scale(1,1,0.56).translate(0,0.006,0.405),2628374),D([[0,12.16,1.82],[P*0.54,12.78,1.8],[P*1.19,12.99,1.46],[P*1.82,13.14,0.99],[P*2.08,13.6,0.65]],[0.065,0.194,0.22,0.168,0.01],9922889)}D([[0,12.49,1.69],[0,12.04,1.81],[0,11.54,1.96],[0,11.06,1.91]],[0.055,0.235,0.179,0.01],6832171)}{for(let y of[-1,1])for(let b of[-1,1]){let H=new At(1.31,0.79,21.6,12).rotateZ(b*0.054);x(H,688+b*9.72,11.15,418.5+y*9.08,d,"walnut")}p(688,20.96,418.5,21,3.47,20.2,d,"walnut",0.44),p(688,23.58,418.5,24.6,5.53,24.13,E,"linen",2.24),p(698.28,33.08,418.5,5.16,23.48,23.65,E,"linen",2.36,0,0,-0.092);let M=[];for(let y=0;y<80;y++){let b=y*Math.PI/40,H=Math.cos(b),L=Math.sin(b);M.push(new se(698.28+0.9297*H,33.08+10.5*Math.sign(H)*Math.abs(H)**0.25,418.5+10.85*Math.sign(L)*Math.abs(L)**0.25))}x(new pn(new qt(M,!0),90,0.14,6,!0),-2.63,0,0,14205348,"linen"),Y(688,418.5,24.8,24.8,0,45)}{let b=(L,O,W,V,K,D,P,X="ceramic")=>S(758.5+L,O,473.56+W,V,K,D,P,X),H=(L,O,W,V,K,D=0)=>x(new kt(V,K,7,21),758.5+L,O,473.56+W,_,"gold",D);b(0,98.8,-1,0.34,0.34,0.52,10582597,"gold"),H(0,98.14,-0.8,0.67,0.098);for(let L of[-1,1])b(1.56*L,97.27,0,1.12,1.07,0.51,2366231),b(1.4*L,97.16,0.37,0.73,0.68,0.24,3746336);b(0,95.86,0.12,1.84,1.79,1.02,2366231);for(let L of[-1,1])b(0.56*L,96.04,0.84,0.69,1.05,0.54,16767148),b(0.37*L,96.05,1.38,0.11,0.34,0.1,2366231),b(L*0.89,95.13,0.98,0.64,0.52,0.42,16767148),ue([[758.5+L*0.79,93.94,473.67],[758.5+L*1.75,93.35,473.57],[758.5+L*1.62,92.57,473.9]],0.29,2366231,"ceramic",!0),b(L*1.67,92.56,0.57,0.56,0.56,0.49,E);b(0,95.16,1.24,0.93,0.56,0.55,16767148),b(0,95.45,1.8,0.42,0.26,0.29,2366231),b(0,94.32,0,0.71,1.08,0.51,2366231),p(758.5,93.42,474.12,2.44,2.09,1.28,16776691,"ceramic",0.4);for(let L of[-1,1])b(L*0.42,94.23,1.26,0.5,0.27,0.19,9973793),b(L*0.46,93.38,1.26,0.16,0.16,0.15,_,"gold"),b(L*0.73,92.12,0.46,0.83,0.38,0.57,11961143);for(let L=0;L<3;L++){let O=758.5+Math.sin(L*3.39)*0.62,W=87.9-L*4.46;H(O-758.5,W+3.7,0.08,0.53,0.1),H(O-758.5,W+3.13,0.08,0.5,0.091,w),be(O,W,473.56,[[1.7,0],[1.89,0.15],[1.83,0.4],[1.46,0.65],[1.11,1.1],[0.98,2.2],[0.6,2.63],[0.38,2.95],[0,2.95]],12682051,"gold");for(let[V,K]of[[0.35,1.8],[1.2,1.09],[2.38,0.86]])x(new kt(K,0.097,5,24),O,W+V,473.56,9065262,"gold",0,w);b(O-758.5,W-0.19,0,0.38,0.47,0.37,8146475,"gold")}}{for(let M of[-1,1]){let y=767+M*24.55;p(y,53,1081.5,4.86,106,2.9,1456177,"",0.32),p(y+M*3.12,53,1082,1.45,106,3.2,1650984,"",0.23),p(y+M*7,56.4,1082,5.77,112,3,15985112,"",0.3);let b=y+M*9.6;ue([[b,33,1085],[b,33,1090],[b,42,1091],[b,56,1091],[b,65,1090],[b,65,1085]],0.94,2443320,"steel",!0);for(let O of[33,65])x(new At(1.69,1.69,0.59,20),b,O,1085.5,2244148,"steel",0,w);let H=767+M*132;p(H,6,1110.16,128,11.1,1.61,13814203,"clay"),p(H,5.9,1111.1,11.6,5.94,1.13,11427126,"clay",0.24);for(let O=-4;O<=4;O++)for(let W=-1;W<=1;W++)p(H+O*1.11,5.9+W*1.42,1111.73,0.67,0.94,0.34,5318934,"clay",0.09);let L=767+66*M;p(L,3.55,1136,54,8.28,16.75,12694940,"stonewall",0.9),p(L,8.4,1136,56.4,2.97,18.4,14207669,"stonewall",0.43),p(L,9.88,1136,52.5,0.53,14.4,4731682,"soil",0.21);for(let O=-3;O<=3;O++){let W=L+O*7.42,V=1136+O%2*1.25;for(let D=0;D<9;D++){let P=D*2.4;x(new Ht(1,8,6).scale(0.74,0.26,2.69),W+Math.sin(P)*1.4,11+Math.cos(P*2)*0.66,V+Math.cos(P)*1.4,D%2?7898920:4479771,"",P,-0.79)}let K=14.3+1.4*Math.cos(O*8+M);ue([[W,10,V],[W+0.35,K,V]],0.12,4483115,"");for(let D=0;D<5;D++){let P=D*1.257;x(new Ht(1,7,5).scale(0.48,1.14,0.31),W+0.5*Math.sin(P),K,V+0.5*Math.cos(P),O%3?15433895:E,"",P,0.51)}}Y(L,1136,56,18,-6,19)}p(767,107.72,1082,57,5.26,3.44,1456177,"",0.25),p(767,111.7,1082.2,66,3.5,3.82,16774367,"",0.18),p(767,0.02,1088,56,0.71,17,11166288,"clay"),p(767,-0.15,1101,68,1.48,12.9,13483425,"clay",0.23),p(767,0.65,1063,41,0.64,19,6705213,"matting",0.31),p(767,1.01,1063,37,0.29,15,9990996,"matting",0.11)}{let y=(O,W,V,K,D,P,X=16053485)=>p(O,W,V,K,D,P,X),b=(O,W,V)=>ue([O,W],V,16053485,""),H=(O,W,V,K,D,P,X=[])=>{let U=new St(K,P-D,Math.ceil(K/(X.length?1.7:10)),Math.ceil((P-D)/6));x(U,O,(D+P)*0.5,W,16774896,"render",V);let q=U.attributes.position,F=U.attributes.color;for(let J=0;J<q.count;J++){let Q=V===oe?q.getX(J):q.getZ(J),Z=q.getY(J),ce=1-0.17*Math.exp(-(Z-D)/8);for(let[_e,B,I,z]of X){let C=B-Z;if(C<0)continue;let T=(Q-_e+Math.sin(Z*0.22+_e)*0.49)/I;ce-=z*Math.exp(-T*T-C/75)*(0.54+0.27*Math.sin(2.87*Q+0.09*Z)+0.19*Math.cos(Q*0.63))}F.setXYZ(J,F.getX(J)*ce,F.getY(J)*ce,F.getZ(J)*ce)}};H(648,95.15,oe,242.8,-91,32,[[738,10,6,0.59],[706,-22,6,0.62],[642,-19,4,0.48],[597,-17,8,0.52],[559,12,4,0.57],[688,-32,2.55,0.48],[614,-44,2.4,0.41]]),H(769.4,147.5,w,105,-91,32,[[143,-20,6,0.41]]),H(526.6,191,ee,192,0,32);for(let O of[537,759])y(O,74,94.55,3.91,83,1);for(let O=1;O<5;O++){let W=537+44.4*O;y(W,74.8,97.79,3,80.4,1.6),y(W-0.8,74.8,96.88,0.45,80.4,0.36)}for(let O of[35.5,100,114.5])y(648,O,97.8,223,2.79,1.83);y(648,117.7,95,240,5.8,2),y(648,119.2,99.1,242,6.8,3.6);for(let O of[-1,1]){let W=O>0?764:532,V=O>0?90:171,K=O>0?107:106,D=O>0?2:4;for(let P=0;P<=D;P++){let X=P===0||P===D,U=K+P*V/D;if(y(W+O*(X?6.5:3),74.5,U,X?1.1:1.46,82,X?3.84:3.14),!X)y(W+O*3.86,74.5,U-0.8,0.31,80,0.47)}for(let P of[35.5,100,114.5])y(W+O*3.1,P,K+V/2,1.64,2.92,V);y(W+O*5.82,117.6,192,0.94,6,184),p(W+O*4.44,126,192,4.15,8.61,191,16053485,"",0,0,-0.08),p(W+O*0.51,128,192,6,2.5,191,16053485,"",0,0,-0.08),y(W+O*3,75.5,100.35,5.47,87,9.22),y(W+O*6.19,73.3,103,1,84,8.33)}y(700,141,274.17,368,10.5,2.15),y(882.91,141,465.4,2.42,10.5,382.7),y(884.05,146.6,465.4,1.03,1.04,382.9,11975609),y(915.3,138.2,583,68,9.41,4),y(948.95,138.2,620,3.92,9.41,74),H(876.68,436,w,300,-53,44.6),H(819.06,279.18,oe,102,-91,50,[[844,-9,4,0.37]]);for(let[O,W,V,K,D]of[[800.5,285,55,51,116],[923,588,22,65,112]]){y(O,D+1,W-6.19,V+6,3.89,1);for(let P of[-1,1])y(O+P*V/2,(D+K)/2,W-6.19,3.66,D-K,1.1);y(O,K+1,W-7.9,V+5,2.04,2)}for(let[O,W]of[[764,246],[944,642]]){let V=O===764;for(let F of[W,V?201:599])y(O+6.46,53,F,1.26,106,4.02);y(O+6.46,106.9,W-22,1.24,4.27,48);let K=O+26,D=W+2,P=V?40:38,X=V?9:55,U=V?99:92,q=V?4:12.8;for(let F of[-1,1])y(K+F*(P-q)/2,53,D,q,104,2.24);y(K,(X+1)/2,D,P-2*q,X-1,2.24),y(K,(U+105)/2,D,P-2*q,105-U,2.24),p(K,(X+U)/2,D,P-2*q,U-X,1,14542568,V?"glass":"frost");for(let F of[-1,1]){let J=K+P/2-2.5;y(J,51,D+F*1.28,1.63,7,0.51,_),ue([[J,52,D+F*1.5],[J,52,D+F*3.33],[J-5.21,52,D+F*3.33]],0.48,13805394,"gold")}for(let F of[13,52,93])R(O+5.89,F,D-1.2,0.64,5,3817539);Y(K,D,P,2.24,0,105)}b([527,120,91.98],[770,120,91.98],2.38);for(let O of[529,573,621,667,714,757])y(O,120,93,1.18,5.2,6.2,11975609);for(let O of[115,70,23,6.7])R(750,O,91.2,2.32,1.44,16053485),y(750,O,94.3,1.24,1.14,2.54,11975609);b([750,121,91.2],[750,6,91.2],1.84),b([750,6,91.2],[739,-3.2,91.2],1.84),b([739,-3.2,91.2],[739,-6,96],1.84);for(let[O,W]of[[750,6],[739,-3.2]])S(O,W,91.2,2.16,2.2,2.19,16053485);b([882,139,578],[882,-23,578],1.57),b([882,-23,578],[876,-29,578],1.57);for(let O of[137,76,12,-21])R(882,O,578,1.93,1.61,16053485),y(879,O,578,5.4,1.07,1.12,11975609);for(let[O,W,V]of[[559,94.89,oe],[607,94.89,oe],[655,94.89,oe],[703,94.89,oe],[769.59,145,w],[876.9,350,w]]){re(O,-14,W,11.65,7.93,0.69,V,11890000,"clay",0.3);for(let D=-1;D<=1;D++)for(let P=-2;P<=2;P++){let[X,U]=G(O,W,V,0.41,P*2.01);re(X,-14+D*1.92,U,1.61,0.84,0.16,V,6764840,"clay")}}for(let O of[560,717])y(O,9,94.39,10,8,1.69,3817539),p(O,9,90.74,10.4,5.64,7.32,3817539,"",0.51,0,-0.23),p(O,7.36,87.17,8.92,3.81,0.66,11780029,"ceramic",0.22,0,-0.23),y(O,11.86,89,11.2,1.1,7.43,3487287);p(877.5,113,383,4.56,5.8,6.2,3817539,"",0.55),p(879.62,111.9,383,1.2,3.3,4.88,12895160,"ceramic",0.21,0,0,-0.55);let L=8812106;x(new At(2.73,2.73,1.2,20),841,-13,278.82,L,"gold",0,w),ue([[841,-13,279],[841,-13,273.8],[841,-15,272.2],[841,-17,272.2]],0.92,L,"gold"),R(841,-11.4,274.26,0.59,3.4,L),p(841,-9.71,274.26,4.92,0.71,0.81,L,"gold",0.33),R(841,-17.42,272.2,1.24,1.52,4681317),R(841,-18.8,272.2,0.84,1.34,3297095)}let ot=(a,g,M)=>Math.max(g,Math.min(a,M)),mt=(a)=>ot((a-705)*0.25,-91,0);k(-2000,-2000,3000,3000,-93,d,"grass"),k(220,-380,1230,343,-92,d,"grass"),k(260,50,536,343,-91.3,d,"path"),k(536,-42,988,102,-91.3,d,"path");for(let[a,g]of[[439,532],[944,1230],[764,944]])Ve([[a,-91,341],[a,0,705],[g,0,705],[g,-91,341]],d,"path");function lt(a,g,M,y,b,H,L,O,W,V="leaves",K=!1){let D=[],P=[],X=[],U=[],q=[],F=new xt(L);for(let Q=0;Q<O;Q++){let Z=n()*6.283,ce=n()*2-1,_e=Math.sqrt(1-ce*ce),B=Math.cos(Z)*_e,I=Math.sin(Z)*_e,z=(K?0.89+0.14*n():Math.pow(n(),0.35))*(1+0.07*Math.sin(Z*7+3*ce)),C=new se(a+B*y*z,g+ce*b*z,M+I*H*z),T=new se(n()-0.5,0.2+n(),n()-0.5).normalize(),te=new se(Math.cos(Q*2.39),n()-0.5,Math.sin(Q*2.39)).normalize(),ae=W*(0.64+0.65*n()),j=new se(B+0.27*(n()-0.5),ce+0.33,I+0.27*(n()-0.5)).normalize(),le=F.clone().multiplyScalar((0.54+0.78*n())*(0.78+0.22*ce)*z);for(let[pe,ge]of[[0,0],[1,0],[1,1],[0,1]]){let he=C.clone().addScaledVector(te,(pe-0.5)*ae).addScaledVector(T,(ge-0.5)*ae);D.push(he.x,he.y,he.z),P.push(j.x,j.y,j.z),X.push(le.r,le.g,le.b),U.push(pe,ge)}let fe=Q*4;q.push(fe,fe+1,fe+2,fe,fe+2,fe+3)}let J=new Pt;for(let[Q,Z,ce]of[["position",D,3],["normal",P,3],["color",X,3],["uv",U,2]])J.setAttribute(Q,new dt(Z,ce));J.setIndex(q),(i[V]??=[]).push(J)}function bt(a,g,M,y=0,b=M,H="hedge"){let L=H=="leaf"?5793335:H=="yew"?9211961:7504695,O=new Ht(1,21,14).scale(M*0.91,b*0.88,M*0.91),W=O.attributes.position;for(let K=0;K<W.count;K++){let D=W.getX(K),P=W.getY(K),X=W.getZ(K),U=1+0.035*Math.sin(D*0.34+P*0.38-X*0.09);W.setXYZ(K,D*U,P*U,X*U)}x(O,a,y+b*0.68,g,9016697,H);let V=g>1120||g<0;lt(a,y+0.68*b,g,M,b,M,L,V?Math.min(540,Math.floor(M*b*0.46)):170,V?11:25,"leaves",!0)}function de(a,g,M,y=0){ue([[a,y,g],[a+2,y+M*0.47,g],[a-3,y+M*0.94,g]],4,6440500,"boards");for(let b=0;b<52;b++){let H=b*2.4,L=M*(0.245-b*0.0044)*(0.64+n()*0.45),O=y+M*(0.21+b*0.0145),W=a+Math.sin(H)*L,V=g+Math.cos(H)*L;ue([[a,O,g],[W,O+7,V]],1.15,5257250,"boards");for(let K=0;K<3;K++){let D=0.42+K*0.24;lt(a+(W-a)*D,O+5+n()*5,g+(V-g)*D,14+L*0.12,11,14+L*0.12,K%2?5465642:6977846,20,20,"needles")}}}function Oe(a,g,M,y,b,H,L=!1){let O=[[a,g,M],[a+y*0.02,g+y*0.24,M],[a-y*0.032,g+y*0.5,M]];ue(O,y*0.023,5981494,"boards");for(let W=0;W<(L?10:21);W++){let V=W*2.4,K=0.22+n()*0.74,D=a+Math.sin(V)*b*K,P=M+Math.cos(V)*b*K,X=g+y*(0.8+n()*0.21-K*0.32),U=0.13+n()*0.83,q=O[1].map((Q,Z)=>Q*(1-U)+O[2][Z]*U),F=[a+b*(0.13*Math.sin(V)+0.21*Math.sin(W)),q[1]+y*0.084,M+b*0.15*Math.cos(V+0.47)],J=[(F[0]+D)*0.5,g+y*(0.44+n()*0.18),(F[2]+P)*0.5];ue([q,F,J,[D,X,P]],y*(L?0.009:0.006),6969675,"boards");for(let Q=0;Q<3;Q++){let Z=D+(n()-0.5)*b*0.58,ce=P+(n()-0.5)*b*0.67,_e=X+n()*0.12*y;if(!L)ue([J,[Z,_e,ce]],0.38,5586996,"boards");lt(Z,_e,ce,b*0.34,y*0.124,b*0.34,H,L?13:43,L?b*0.57:b*0.215)}}}Oe(657,-23,1371,86,60,11878219);for(let a=0;a<9;a++){let g=a*2.39,M=557+Math.sin(g)*16,y=1306+Math.cos(g)*15;ue([[555,-6,1306],[M,29+a*3,y]],0.95,6969675,"boards"),lt(M,34+a*3,y,21,24,22,7615303,194,12)}Oe(1021,-40,1432,151,54,7640634),de(1034,1202,275,-5);for(let a of[-100,230,560,876,1230,1640])Oe(a,-92,2260,221+n()*135,155,a==560?6848575:5399343,!0);for(let a of[115,453,594,1186,1390,1680])Oe(a,-92,-456,275+n()*116,142,5860405,!0);Oe(287,-92,-128,154,53,6521913,!0);for(let a=0;a<24;a++)lt(535+a*21,-35,1484,12,10,9,5665324,36,9);for(let a of[214,1230]){p(a,-7,569,16,203,1850,d,"brick");for(let g=-330;g<1135;g+=87){let M=a===1230&&g>155&&g<493;bt(a,g,M?30:54,M?-53:mt(g),48+n()*19,n()>0.5?"leaf":"yew")}}for(let a=222;a<1220;a+=73)bt(a>=875&&a<1060?a+190:a,-333,33+n()*16,-91,25+n()*48,n()>0.5?"leaf":"yew");p(708,-36,-335,1000,117,6,d,"brick"),k(208,705,1260,1140,-0.8,d,"drive"),k(511,1137,1056,1338,-6,d,"grass",104);for(let[a,g,M]of[[1338,1411,-23],[1411,1510,-45]])k(511,a,1056,g,M,d,"soil",68);for(let[a,g]of[[1338,-5],[1411,-21],[1510,-41]])p(783,g-15,a,552,32,7,d,"stonewall"),p(783,g+2,a,555,2.8,10,10853253,"stonewall");for(let a of[510,1056])for(let[g,M,y]of[[1140,1338,-4],[1338,1411,-21],[1411,1510,-41]])p(a,y-36,(g+M)/2,7,72,M-g,d,"stonewall"),p(a,y+1,(g+M)/2,9,2.5,M-g,d,"stonewall"),Y(a,(g+M)/2,7,M-g,-85,91);for(let[a,g]of[[208,511],[1056,1260]])Ve([[a,-0.4,1140],[a,-70,1510],[g,-70,1510],[g,-0.4,1140]],d,"drive");for(let a of[286,1184]){p(a,-43,1325,6,40,376,d,"stonewall","",0,0.185);for(let g=0;g<7;g++)bt(a+(a<600?-24:24),1170+g*48,27,-4-g*9,25+n()*17,"leaf")}k(-980,1510,2800,1600,-70,d,"drive"),k(-980,1600,2800,1930,-74,7828338,"asphalt"),k(-980,1930,2800,2090,-70,d,"drive"),p(537,-48,1521,22,44,12,5594450,"",0.8),p(537,-26,1521,23,2,13,4343869),A(766,118,1092,14,9,0,"number");for(let[a,g,M,y,b]of[[561,1451,38,30,"yew"],[625,1463,26,21,"hedge"],[753,1460,24,25,"hedge"],[854,1465,34,21,"leaf"],[947,1462,28,23,"yew"],[1013,1451,25,25,"hedge"],[822,1366,38,19,"yew"],[936,1361,42,44,"leaf"],[996,1191,38,53,"leaf"],[562,1195,28,44,"leaf"]]){let H=g>1411?-45:g>1338?-23:-6;bt(a,g,M,H,y,b)}for(let a=0;a<62;a++){let g=530+n()*490,M=1477+n()*24,y=8+n()*14;ue([[g,-45,M],[g,-45+y,M+1]],0.21,4739363,"leaf");for(let b=0;b<4;b++)S(g+n()*3,-45+y+n()*3,M+n()*3,1.2,1.6,1.3,[15848824,14051912,11770585,9782374][a%4])}for(let a of[1175,322])de(a,-217,255,-92),bt(a,-245,60,-91,77,"leaf");bt(307,-58,51,-91,130,"yew"),p(-110,51,759,400,335,1400,12546891,"masonry"),p(-110,218,759,420,9,1420,11643295);for(let a=128;a<1457;a+=87)for(let g of[41,146])p(92,g,a,6,68,42,7492164),p(96,g,a,4,62,38,o),p(99,g,a,2,57,33,5398890),p(100,g+15,a,2,1.8,33,o),p(100,g-32,a,9,3,45,u);for(let a of[105,240,406,610,870,1168])bt(1253,a,60,mt(a),94,"leaf");for(let a of[210,775,1156])Oe(1410,-74,a,316,148,6321206,!0);for(let a of[120,1370])R(a,102,1558,2,345,6908259,3),p(a,275,1565,7,4,23,4736834);for(let a of[-1,1]){let g=a===1?1013:516;ue([[g,140,1092],[g,140,1087],[g-a*7,138,1084],[g-a*7,121,1084],[g-a*11,113,1084],[g-a*11,4,1084]],1.54,13092286,"tin"),ue([[g,144,1092],[a===1?899:634,267,1005]],2.6,9864314,"tin")}p(766,118,1088,13,16,6,u);for(let a of[632,897])for(let g=0;g<27;g++)p(a-50+g*3.94,81,1091,2.85,71,0.22,16116697,"",0,1.46);for(let a of[1338,1411,1510])for(let g=0;g<16;g++){let M=a===1338?-5:a===1411?-21:-41;p(524+g*34.7,M+3,a,34.4,2.4,10.5,11049348,"tin",0.25)}k(842,155,1228,285,-52.9,d,"path",45),k(871,285,1228,493,-52.9,d,"path",45);for(let a=0;a<5;a++){let g=-53-7.6*a;p(1022,(g-93)/2,148.4-13.2*a,80,g+93,13.2,11774362,"stonewall")}for(let[a,g]of[[842,982],[1062,1228]])p((a+g)/2,-73,155,g-a,43,6,d,"stonewall"),p((a+g)/2,-51,155,g-a,3,8,11838348,"path");p(842,-73,218,7,43,126,d,"stonewall");for(let a of[225,314,406])for(let g of[1116,1151]){$e(g,-52.65,a,32,54,14,9007196),Y(g,a,32,54,-53,14),p(g,-42,a,30,6,51,d,"soil");for(let M=0;M<4;M++)lt(g-10+n()*19,-39,a-17+n()*33,7,6,8,7370296,19,6)}R(943,-34,350,2.8,38,c),x(new At(33,32,2,46),943,-15,350,d,"darkwood");for(let a of[0,w,oe,ee]){let[g,M]=G(943,350,a,41);Ie(g,-52.8,M,a+oe,E,!1),Y(g,M,22,22,-53,43)}Y(943,350,61,61,-53,51),de(1089,-222,246,-92);for(let[a,g,M,y]of[[1126,-218,48,43],[776,-292,39,32],[575,-263,35,34],[442,-246,56,32],[301,-177,38,65],[1104,-60,38,33]])bt(a,g,M,-92,y,"leaf");for(let a=0;a<54;a++){let g=a*2.39,M=64+n()*24,y=643+M*Math.sin(g),b=-211+0.72*M*Math.cos(g);S(y,-89+n()*4,b,7+n()*12,6+n()*7,8+n()*8,11512995,"stonewall")}S(643,-91,-211,62,4.1,43,6314055,"soil");for(let a=0;a<9;a++)ct(599+n()*78,-223+n()*33,-94,16+n()*20);Oe(604,-91,-222,163,63,10529107,!0);{k(895,-118,1020,-43,-91,d,"path",3);for(let L of[421,969]){if(L===421)k(L-7,-85,L+7,-71,-91,d,"path",3);Y(L,-78,2.5,2.5,-91,107),ue([[L,-91,-78],[L,16,-78]],1.17,3429193,"steel"),ue([[L,16,-104],[L,16,-52]],0.94,3429193,"steel");for(let O of[-1,1])ue([[L,6,-78],[L,16,-78+O*11]],0.55,3429193,"steel");for(let O of[-89.6,5,14.6])R(L,O,-78,1.47,1.8,c)}for(let L=-1;L<=1;L++){let O=-78+24*L;for(let W of[421,969])x(new kt(1.08,0.26,6,16),W,16,O,c,"steel");ue([[421,16,O],[695,11.5-L*0.55,O],[969,16,O]],0.14,5993054,"steel",!0)}}{let P=function(F,J,Q,Z){R(F,g+Q*0.45,J,Z*0.09,Q*0.9,6635819);for(let ce=0;ce<8;ce++){let _e=Z*(1-0.106*ce);x(new Ht(1,12,10).scale(_e*0.89,Q*0.144,_e*0.9),F,g+Q*(0.15+ce*0.106),J,14348694,"yew"),lt(F,g+Q*(0.15+ce*0.106),J,_e,Q*0.14,_e,ce>4?11054137:7570477,94,5,"leaves",!0)}Y(F,J,Z*1.25,Z*1.25,g,Q)},X=function(F,J,Q,Z,ce,_e){let B=[],I=[];for(let C=0;C<_e;C++){let T=2.4*C,te=0.15+0.83*C/_e,ae=Math.sqrt(1-te*te),j=F+Z*ae*Math.sin(T),le=J+Z*te,fe=Q+Z*ae*Math.cos(T),pe=ot(1.85*Z/Math.sqrt(_e),0.57,1.82),ge=B.length/3;B.push(j,le,fe);for(let he=0;he<10;he++){let Be=he*0.6283+T,Ce=(he%2?0.57:1)*pe,Le=Math.cos(Be)*Ce,Ae=Math.sin(Be)*Ce;B.push(j+Math.cos(T)*Le+Math.sin(T)*te*Ae,le+0.24*pe-ae*Ae,fe-Math.sin(T)*Le+Math.cos(T)*te*Ae),I.push(ge,ge+1+(he+1)%10,ge+1+he)}}let z=new Pt;z.setAttribute("position",new dt(B,3)),z.setAttribute("uv",new dt(new Float32Array(B.length/3*2),2)),z.setIndex(I),z.computeVertexNormals(),x(z,0,0,0,ce)},a=t;t=28117;let g=-91.3,M=952,y=-249,b=Math.atan2(499-M,-150-y),H=Math.cos(b),L=Math.sin(b),O=(F,J,Q)=>[M+F*H+(Q+39)*L,g+J,y-F*L+(Q+39)*H],W=(F,J,Q,Z,ce,_e,B=14585221,I="boards",z=0)=>p(...O(F,J,Q),Z,ce,_e,B,I,z,b),V=(F,J,Q,Z=c,ce="steel")=>ue([O(...F),O(...J)],Q,Z,ce),K=[15634312,14845050,15043206,14322052,15239547],D=13795696;W(0,1.4,-39,130,4,81,d,"stonewall"),W(0,3.7,-39,128,2,78,9785923);for(let F=0;F<13;F++){let J=8+F*7,Q=K[F%5];for(let Z of[-1,1])W(Z*63,J,-39,2,6.84,78,Q);W(0,J,-78,126,6.84,2,Q);for(let[Z,ce]of[[-64,-45],[-9,9],[55,64]])W((Z+ce)/2,J,0,ce-Z,6.8,2,Q);if(F<6||F>=11)W(32,J,0,46,6.8,2,Q);if(F===12)W(-27,J,0,36,6.8,2,Q)}for(let F of[-1,1])for(let J of[0,-78])W(F*63,50,J,3.3,92,3.7,D);for(let F of[0,-78]){Ve([O(-64,95,F),O(64,95,F),O(-13,120,F)],D,"boards");for(let J=0;J<4;J++){let Q=97.8+J*6,Z=-64+(Q-95)*51/25,ce=64-(Q-95)*77/25;W((Z+ce)/2,Q,F,Math.max(1,ce-Z),5.82,1.46,K[(J+3)%5])}}for(let[F,J]of[[-69,93],[69,93.5]]){let Q=Math.atan((120-J)/(-13-F)),Z=Math.hypot(13+F,J-120);p(...O((F-13)/2,(J+120)/2,-37),Z+1,2.4,98,4412745,"clay",0.4,b,0,Q),p(...O((F-13)/2,(J+120)/2-2.6,11.7),Z+0.6,5.6,2.8,D,"boards",0.36,b,0,Q)}W(-13,120,12,3.3,12,3,D,"boards",0.48),V([-13,121,-86],[-13,121,12],1.2,4215112);for(let F=0;F<5;F++)W(-41.3+F*7.16,13,1,7.05,17,2,K[F]);for(let[F,J,Q,Z,ce,_e]of[[-27,54,34,65,2,3],[32,64,46,35,3,2]]){W(F,J,1,Q,Z,0.5,d,"oldglass");for(let B=0;B<=ce;B++)W(F-Q/2+Q*B/ce,J,2.2,B===0||B===ce?3.5:1.42,Z+4,2.8,D);for(let B=0;B<=_e;B++)W(F,J-Z/2+Z*B/_e,2.2,Q,B===0||B===_e?3.8:1.46,2.8,D);for(let B of[-1,1])W(F+B*(Q/2+3),J,1.8,2,Z+8,2.1,15634553);W(F,J+Z/2+3,2.2,Q+9,2.3,4.8,D)}for(let F=0;F<3;F++)W(-45,15+F*31,3.2,7,1,0.8,4537908,"steel");V([-10,43,3],[-10,43,6],0.6,De),V([-10,43,6],[-10,54,6],0.77,De),V([-10,54,6],[-10,54,3],0.6,De),W(-7,58,4,9,2,0.7,c,"steel"),W(-5,55.8,5,2.6,3,1.5,11575428,"steel",0.3);for(let F of[41,62,82])W(33,F,-14,56,1,15,12237498);for(let F=0;F<10;F++){let[J,Q,Z]=O(10+F*5,42,-12);R(J,Q+6,Z,2.2,12,[3686973,2119250,11833440][F%3])}for(let F of[-29,-22,-16])V([F,5,-19],[F-11,80,-15],1,12496262,"boards");for(let F=-60;F<=60;F+=8)for(let J=-74;J<1;J+=8){let[Q,Z,ce]=O(F,0,J);Y(Q,ce,9,9,g,96)}for(let F=0;F<2;F++)for(let J=0;J<6;J++)W(-55+22*J,-1,13+F*24,21.86,2.4,23.84,15261641,"path");for(let F of[9,23,38,54]){let[J,Q,Z]=O(F,0.16,11),ce=14+n()*10;be(J,Q,Z,[[0,0],[4.6,0],[6.4,9],[7.1,9.15],[7.1,10.35],[6.1,10.35],[6,9.9],[0,9.9]],10571315,"clay"),R(J,Q+10,Z,6,0.3,3941657),R(J,Q+16,Z,0.51,12,5914156),lt(J,Q+ce*0.55+10,Z,6.4,ce*0.59,6.4,5401383,163,4.25),Y(J,Z,12,12,g,ce+10)}let U=802,q=-237;R(U,-34,q,1.12,116,c),Y(U,q,8,8,g,114);for(let F=0;F<4;F++){let J=F*w,Q=(Z,ce)=>[U+Math.cos(J)*Z,g+ce,q+Math.sin(J)*Z];ue([[0,85],[6,96],[15,94],[21,81],[20,71],[24,69],[26,72],[24,74]].map((Z)=>Q(...Z)),0.44,3420977,"steel",!0),ue([[0,83],[6,88],[11,85],[10,80],[7,80],[7,82]].map((Z)=>Q(...Z)),0.38);for(let Z=0;Z<3;Z++){let[ce,_e,B]=Q(18+Z*2,100-Z*7);lt(ce,_e,B,6.4,7,6.4,7504960,34,4),X(ce,_e,B,4.3,Z%2?16242118:16774369,17)}}be(U,1,q,[[0,0],[7,1],[14,8],[17,14],[0,14]],5391160,"clay"),lt(U,12,q,24,12,23,8360522,360,6.5);for(let F=0;F<17;F++)X(U+Math.cos(F*2.4)*F*1.24,20-F*0.38,q+Math.sin(F*2.4)*F*1.2,4.5,F%4?16775910:15244727,18);P(712,-233,128,18),P(748,-184,52,9),P(1073,-50,136,20);for(let[F,J,Q,Z,ce]of[[753,-229,45,37,63],[801,-236,34,35,58],[824,-270,18,31,39],[671,-174,38,24,23],[718,-179,33,24,22],[810,-200,27,30,32],[889,-52,19,8,17],[641,-133,23,15,19]]){S(F,g-0.42,J,Q+6,2,Z+5,d,"soil"),lt(F,g+0.44*ce,J,Q,ce*0.55,Z,4743721,Math.round(8*Q),6.15);for(let _e=0;_e<24;_e++){let B=_e*2.4,I=0.9*Math.sqrt((_e+1)/25),z=F+Q*I*Math.sin(B),C=g+ce*(0.95-I*0.27),T=J+Z*I*Math.cos(B),te=F===810?7635682:F===671?15016535:F===801?16335441:F===718?16332864:F===889?15826351:9860792;if(_e%4===0)te=F===810?11968231:F===718?16015663:16759255;if(F!==753||_e%3===0)X(z,C,T,F===810?4.28:3.25,te,F===810?29:15)}}{let ce=function(){return Array.from({length:96},(I,z)=>{let{x:C,z:T}=Q(z/96);return new Pe(C,-T)})},_e=function(I,z,C,T,te,ae,j,le){let fe=new At(1,1,1,7,1),pe=fe.attributes.position;for(let ge=0;ge<pe.count;ge++){let he=pe.getX(ge),Be=pe.getZ(ge),Ce=pe.getY(ge),Le=1+0.098*Math.sin(6*he+7*Be+I)+0.035*Math.cos(19*Be+C);pe.setXYZ(ge,T*Le*he,Ce*te+0.23*Math.sin(7*he+Be+C),ae*Le*Be)}fe.computeVertexNormals(),x(fe,I,z,C,le,"clay",j)},F=12102286,J=new qt([[456,-166],[467,-178],[478,-180],[484,-173],[488,-164],[500,-162],[516,-167],[530,-161],[536,-151],[534,-137],[525,-127],[505,-121],[486,-125],[478,-139],[468,-146],[457,-151]].map(([I,z])=>new se(I,0,z)),!0),Q=(I)=>J.getPointAt((1+I)%1),Z=new en(ce());x(new fi(Z),0,g+1.03,0,1315336,"screen",0,-w),e=new fi(Z).translate(-499,-150,0);for(let I=0;I<33;I++){let z=I/33,{x:C,z:T}=Q(z),te=J.getTangentAt(z),ae=Math.atan2(-te.z,te.x),j=3+n()*2.7;if(_e(C,g+1.7,T,5.45,j,3.1+n()*1.54,ae,I%3===1?11707013:12628624),I%3===1)_e(C-0.5,g+1.8+j*0.5,T,3.53,0.46,1.82,ae,6709804);Y(C,T,6,6,g,7)}Y(472,-163,26,24,g,7),Y(505,-143,49,31,g,7);for(let I=0;I<3;I++){let z=[500,515,474][I],C=[-148,-141,-158][I],T=[0.58,1.94,2.4][I],te=I===1?11556390:9851951;x(new Ht(1,11,6).scale(0.95,0.044,3.45),z,g+1.13,C,te,"",T);let ae=(j,le)=>[z+Math.sin(T)*j+Math.cos(T)*le,g+1.14,C+Math.cos(T)*j-Math.sin(T)*le];Ve([ae(-2.7,0),ae(-5.1,1.22),ae(-4.5,0),ae(-5.1,-1.2)],te,"")}for(let I=0;I<23;I++){let z=0.381+I*0.0176,{x:C,z:T}=Q(z),te=J.getTangentAt(z),ae=C+te.z*5.1,j=T-te.x*5.1,le=g+7.1+n()*2;S(ae,le-3.2,j,9,6.1,8.6,9081673,"leaf"),lt(ae,le,j,9.25,6.4,8.6,I%2?5530936:6910787,132,3.65,"leaves",!0),Y(ae,j,12,11,g,15)}for(let[I,z,C,T,te]of[[464,-100,18,14,-0.2],[488,-99,17,13,0.72],[513,-99,16,13,0.4],[536,-108,16,14,0.64],[548,-125,15,13,0.97],[553,-143,14,12,0.54],[552,-161,11,14,-0.15],[549,-181,11,11,0.32],[538,-195,13,9,0.56]]){_e(I,g-0.38,z,C,2.38,T,te,n()<0.35?9602408:11838601);for(let ae=0;ae<4;ae++)_e(I+C*(n()-0.5),g+0.91,z+T*(n()-0.5),1.9+n()*3,0.42,2,0.38,6713395)}{_e(534,g+1.2,-181,10.6,7.2,9.4,0.43,8552020),_e(534,g+4.87,-181,8.2,1,7,0.2,8094004),be(534,g+5,-181,[[0,0],[4,0],[4,0.9],[3,1.4],[3,2],[0,2]],11119006,"clay");for(let te=0;te<3;te++){let ae=te===1?-1:1,j=g+7+te*8.7,le=(pe,ge,he)=>[534+pe*ae,j+ge,-181+he],fe=(pe,ge,he,Be,Ce,Le,Ae=13026746)=>S(...le(pe,ge,he),Be,Ce,Le,Ae,"clay");fe(0.15,3.45,0,2.53,3.6,2.1),fe(-1.17,7.53,0.4,2.12,2.23,2.1),fe(-1.17,7.4,2.41,0.33,0.4,0.4);for(let pe=0;pe<8;pe++)fe(-1.17+1.73*Math.sin(0.79*pe),8.6+0.37*Math.cos(pe),0.32+1.61*Math.cos(0.79*pe),0.74,0.83,0.7,11119006);for(let pe of[-1,1])fe(pe*1.7,1.13,1.46,1.3,1.24,1.37),ue([le(pe*1.48,5.6,0.3),le(pe*3.2,4.3,1),le(pe*2.47,2.35,2)],0.72,13026746,"clay",!0),fe(pe*2.47,2.35,2,0.8,0.8,0.84),x(new Ht(1,9,6).scale(1.23,2.84,0.8),...le(pe*2.63,5.27,-1.34),11119006,"clay",0,0.1,-pe*ae*0.44)}Y(534,-181,14,12,g,34)}let B=7295543;for(let[I,z,C,T]of[[482,-199,68,46],[413,-105,64,46]]){ue([[I,g,z],[I+1,g+19,z],[I-3,g+C*0.63,z-2],[I,g+C*0.89,z+4]],2.8,B,"boards",!0);for(let te=0;te<31;te++){let ae=te*2.4,j=T*(0.37+n()*0.63),le=Math.sin(ae),fe=Math.cos(ae),pe=(Be,Ce)=>[I+le*Be*j,g+C*Ce,z+fe*Be*j],ge=pe(0.7,0.84-j*0.001),he=pe(1,0.79-j*0.0034);ue([pe(0,0.44+n()*0.24),pe(0.34,0.78-j*0.002),ge,he],0.45,B,"boards",!0);for(let Be=0;Be<5;Be++){let Ce=[he[0]+n()*15-7.5,he[1]-n()*19,he[2]+n()*14-7];if(ue([ge,he,Ce],0.18,Be%2?9007935:10193496,"clay"),Be%2===0)lt(Ce[0],Ce[1],Ce[2],7.6,9,9,11840606,34,5.3)}}Y(I,z,6,6,g,C)}for(let I=0;I<8;I++){let z=I*2.4,C=535+Math.sin(z)*20,T=-218+Math.cos(z)*13,te=102+n()*55;ue([[535,g,-218],[C*0.4+321,g+25,T],[C,g+te*0.58,T],[C+6,g+te,T-3]],I%3?1.48:2.97,B,"boards");for(let ae=0;ae<6;ae++){let j=g+te*(0.48+ae*0.055),le=C+n()*60-30,fe=T+n()*39-19;ue([[C,j,T],[le,j+13,fe],[le+5,j+39,fe+4]],0.86,9729881,"boards"),ue([[le,j+13,fe],[le-8,j+20,fe-4],[le-12,j+30,fe-7]],0.39,10979424,"clay")}}Y(535,-218,10,10,g,99);for(let[I,z,C,T,te]of[[419,-193,23,86,7833388],[399,-246,33,125,3229988],[576,-207,26,54,4744750],[575,-174,23,38,5271338],[420,-149,22,31,5006646]])S(I,g+T*0.5,z,C*0.93,T*0.58,C,8296526,"leaf"),lt(I,g+T*0.52,z,C+1.5,T*0.62,C+1.5,te,365,7.4,"leaves",!0),Y(I,z,C*1.37,C*1.37,g,T);ue([[432,g+0.1,-227],[449,g+1,-203],[469,g+1.1,-200],[483,g+5,-198],[495,g+0.2,-202],[527,g+0.2,-236]],0.61,4416908,"clay",!0);for(let I=0;I<27;I++){let z=446+n()*72,C=-230+n()*34,T=4+n()*13;S(z,g+0.26,C,13,1.5,11,d,"soil"),lt(z,g+T*0.35,C,13,T*0.68,14,I%2?5338422:4543531,106,5.2,"leaves",!0)}}{p(992,-16,-813,680,162,196,13024944,"clay"),Ve([[646,65,-709],[1338,65,-709],[1338,130,-809],[646,130,-809]],5724004,"clay"),p(992,62,-708,219,43,8,14999509),Ve([[882.5,83.5,-704],[1101.5,83.5,-704],[992,148,-704]],14999509,"");for(let ce of[-1,1]){ue([[992+ce*114,82,-703],[992,150,-703]],2.14,5263707,"clay"),Ve([[992+ce*114,82,-703],[992+ce*63,120,-810],[992,150,-810],[992,150,-703]],5461343,"clay");for(let _e=0;_e<3;_e++)p(992+ce*(130+69*_e),43,-714,32,39,2,3754072)}p(992,97,-702,92,33,3,5711204,"clay");let Q={p:["1110","1001","1110","1000","1000"],r:["101","110","100","100","100"],e:["010","101","111","100","011"],m:["11110","10101","10101","10101","10101"],i:["1","0","1","1","1"],t:["010","111","010","010","011"],a:["010","001","111","101","111"],v:["101","101","101","101","010"],l:["1","1","1","1","1"],n:["110","101","101","101","101"]," ":["00","00","00","00","00"]};for(let[ce,_e]of[["premier",107],["travel inn",95]]){let B=951;for(let I of ce){let z=Q[I];for(let C=0;C<5;C++)for(let T of z[C].matchAll(/1+/g)){let te=T[0].length;p(B+(T.index+te*0.5)*1.8,_e-1.91*C,-700.16,te*1.8,1.95,0.77,o)}B+=(z[0].length+1)*1.8}}let Z=new en;Z.absarc(0,0,9,2.47,6.95),Z.absarc(-3.85,1.5,7.6,0.62,-2.33,!0),Z.closePath(),x(new fi(Z,18),1023,97,-700,o),S(1017,100,-700,1.78,1.9,0.74,16767366)}for(let F=238;F<1223;F+=31)p(F,23,-335,30.84,2.5,8.4,14800570,"stonewall",0.27);t=a}{let H=function(F){if(F.x>340&&F.x<375&&F.z>86&&F.z<201&&F.y<-9)F.y=-9+(F.y+9)*0.09;let J=52.1-0.526*Math.abs(F.x-354);if(F.z>199.25&&F.x>=277&&F.x<=431&&F.y<J+0.35)if(F.y<J-10)F.z=199.25;else F.y=J+0.35;return F},L=function(F,J,Q,Z,ce,_e){let B=new qt(F),I=new pn(B,Z,1,ce),z=I.attributes.position,C=n()*5;for(let T=0;T<=Z;T++){let te=T/Z,ae=B.getPointAt(te);for(let j=0;j<=ce;j++){let le=j*Math.PI*2/ce,fe=T*(ce+1)+j,pe=(J+(Q-J)*te)*(0.98+0.079*Math.sin(5*le+C+te*4)+0.035*Math.sin(11*le-te*8)),ge=new se().fromBufferAttribute(z,fe).sub(ae).multiplyScalar(pe).add(ae);z.setXYZ(fe,ge.x,ge.y,ge.z)}}return I.computeVertexNormals(),x(I,0,0,0,_e,"peachBark",0,0,0,"uv"),B},P=function(F,J,Q,Z,ce,_e=!1){let B=Q*(0.108+0.063*n()),I=(n()-0.5)*2,z=new xt().setHSL(0.226+n()*0.064,0.42+n()*0.32,0.126+n()*0.133+(_e?0.049:0)),C=W.length/3,T=7,te=V.length,ae=!1;for(let j=0;j<=7;j++){let le=j/7,fe=Math.sin(le*Math.PI),pe=F.clone().add(b(J,Q*le*(1-0.163*le),Q*(fe*0.23-le*Z)));pe.add(b(J+1.571,I*fe,0));let ge=ce*(0.38+le);for(let he=-1;he<=1;he++){let Be=B*he*(0.01+Math.pow(fe,0.85)*(1.15-0.53*le)),Ce=pe.clone().add(b(J+1.571,Be*Math.cos(ge),Be*Math.sin(ge)+Math.abs(Be)*0.25));H(Ce);let Le=Ce.x-y.x,Ae=Ce.y-y.y,Se=Ce.z-y.z;if(Math.abs(Ae)<6.6&&Math.max(Math.abs(Le),Math.abs(Se))<5.2+0.12*Ae)ae=!0;W.push(Ce.x,Ce.y,Ce.z),K.push((1+he)*0.5,le);let ze=0.7+0.37*le+0.07*he;D.push(z.r*ze,z.g*ze,z.b*ze);let Ge=C+j*3+he+1;if(j<7&&he!==1)V.push(Ge,Ge+1,Ge+3,Ge+1,Ge+4,Ge+3)}}if(ae)W.length=D.length=C*3,K.length=C*2,V.length=te},X=function(F,J){let Q=1.54+n()*0.42,Z=F.clone().add(b(J,0.36,-Q-1.16)),ce=new Ht(1,32,20),_e=ce.attributes.position;for(let B=0;B<_e.count;B++){let I=_e.getX(B),z=_e.getY(B),C=_e.getZ(B),T=Math.exp(-66*(I+0.043*Math.sin(4*z))**2)*Math.max(0,C),te=Q*(1-0.125*T+0.018*Math.sin(6*I+z*3));_e.setXYZ(B,te*I*1.022,te*(z-0.2*Math.pow(Math.max(0,z),12)+0.055*Math.pow(Math.max(0,-z),16)),te*C)}ce.computeVertexNormals(),x(ce,Z.x,Z.y,Z.z,d,"peachSkin",J,0.17),L([F,Z.clone().add(new se(0,Q*0.74,0))],0.14,0.079,2,6,6637871)},a=t;t=4105;let g=(F,J,Q)=>new se(F,J-91.27,Q),M=g(304,0,156),y=new se(368,7,173),b=(F,J,Q)=>new se(J*Math.cos(F),Q,J*Math.sin(F)),O=new At(1,1.06,1.49,42).scale(23,1,19);x(O,304,-91.16,156,d,"soil"),Y(304,156,15,15,-92,99),Y(333,181,4,40,-91,100);for(let F=0;F<8;F++){let J=F*2.4;L([M.clone().add(b(J,1.8,9)),M.clone().add(b(J+0.13,4,2.71)),M.clone().add(b(J-0.12,10,1)),M.clone().add(b(J,15+n()*5,0.18))],1.63,0.25,8,7,6640192)}L([[304,0,156],[304.6,8,155.4],[304.4,28,155],[301,48,157],[305,66,158],[307,78,162],[305,97,170],[312,114,184],[317,134,196],[326,152,202],[337,157,204]].map((F)=>g(...F)),4.09,0.72,51,18,7757906);let W=[],V=[],K=[],D=[],U=[[[301,48,157],[294,70,154],[275,84,145],[260,97,140],[263,119,125]],[[305,66,158],[319,76,150],[336,89,144],[357,104,143],[378,105,149]],[[319,76,150],[331,86,162],[349,109,170],[365,109,178],[389,115,179]],[[336,89,144],[347,101,137],[364,126,144],[380,135,150]],[[307,78,162],[307,97,149],[312,112,125],[308,129,105],[319,141,92]],[[307,78,162],[285,97,169],[271,107,181],[252,137,175]],[[285,97,169],[279,119,175],[287,129,196],[288,134,219]],[[305,97,170],[320,113,165],[336,120,161],[354,126,172],[371,149,185]],[[312,114,184],[315,136,166],[307,153,157],[311,171,141]],[[317,134,196],[319,145,209],[308,147,224],[301,147,245]],[[326,152,202],[344,156,216],[358,154,224],[373,148,227]],[[312,114,184],[311,141,189],[314,163,185],[332,178,182]],[[307,97,149],[290,110,142],[283,125,123],[272,141,120]],[[319,76,150],[322,85,124],[337,94,106],[348,115,96]]];for(let F=0;F<U.length;F++){let J=L(U[F].map((Q)=>g(...Q)),F<7?2.12:1.38,0.29,18,9,7361603);for(let Q=0;Q<20;Q++){let Z=0.16+0.83*Q/19,ce=2.4*Q+F,_e=10+n()*14,B=J.getPointAt(Z),I=n()*27-7,z=L([B,H(B.clone().add(b(ce+0.16,_e*0.54,I*0.65+2.7))),H(B.clone().add(b(ce,_e,I)))],0.46,0.087,6,5,7955262);for(let C=0;C<11;C++){let T=0.18+C*0.081,te=z.getPointAt(T);if(P(te,ce+2.4*C+n()*0.6,6.3+n()*4.4,0.17+n()*0.88,n()*1.9-0.95,T>0.88),C===4&&F<10&&n()<0.106&&te.z<193&&te.y>6)X(te,ce)}}}for(let[F,J,Q]of[[357,104,143],[349,109,170],[365,109,178],[336,89,144],[294,70,154]])for(let Z=0;Z<5;Z++){let ce=Z*2.4,_e=J-7-n()*9,B=g(F,J,Q),I=g(F,_e,Q).add(b(ce,13,0)),z=L([B,g(F,J+1,Q).add(b(ce,7,0)),I],0.31,0.11,7,5,5524519);for(let C=0;C<13;C++)P(z.getPointAt(0.18+C*0.068),ce+2.4*C,6+n()*4,0.48+n()*0.72,n()*1.8-0.9)}{let{x:F,y:J,z:Q}=y,B=(C,T,te,ae=0.13)=>{let[j,le]=G(F,Q,ae,te,C);return[j,J+T,le]},I=L([[365,109,178],[369,111,173],[376,113,173],[389,115,179]].map((C)=>g(...C)),1.34,0.75,12,10,5982525);for(let[C,T]of[[0.37,-0.19],[0.54,0.68],[0.81,-0.67]]){let te=I.getPointAt(C),ae=te.clone().add(b(T,1.3,-2.7));L([te,ae],0.27,0.12,4,7,6903086),X(ae,T),P(te,T+0.35,9.1,0.34,0.43),P(ae,T+0.44,7.6,0.58,-0.7)}ue([[368,13,173],[368,16.1,173],[368.3,19.8,172],[369,21.4,173],[370,21.3,174.4],[373,21.6,174],[376.5,23.2,172.8],[382,23,175]],0.16,2304044,"",!0),p(F,J+5.78,Q,10.63,0.93,10.63,2304044,"steel",0.18,0.13),p(F,J+6.22,Q,9.95,0.23,9.95,3554113,"steel",0.09,0.13),R(F,J+6.54,Q,0.41,0.61,2304044,0.78),p(F,J-5.47,Q,7.7,1.08,7.7,2304044,"steel",0.17,0.13),p(F,J-6.01,Q,7.21,0.2,7.21,3554113,"steel",0.09,0.13);for(let C=0;C<4;C++){let T=0.13+C*w;ue([B(3.58,-5.29,3.58,T),B(4.91,5.52,4.91,T)],0.48,2304044,"steel");for(let[te,ae]of[[-5.46,3.86],[5.75,5.33]])S(...B(0,te,ae,T),0.21,0.21,0.21,6513765,"steel"),p(...B(0,te,ae+0.19,T),0.29,0.051,0.04,921619,"",0,T);R(...B(2.52,-6.13,2.52,T),0.33,0.053,1052170),Ve([B(-3.61,-5.11,3.61,T),B(3.61,-5.11,3.61,T),B(4.93,5.39,4.93,T),B(-4.93,5.39,4.93,T)],d,"crystal")}for(let C of[2,3]){let T=new St(1,1,13,13),te=T.attributes.position,ae=T.attributes.uv,j=[];for(let le=0;le<te.count;le++){let fe=ae.getX(le)*2-1,pe=ae.getY(le),ge=3.53+1.29*pe;te.setXYZ(le,...B(fe*ge,-5.26+pe*10.75,ge,0.13+C*w));let he=0.7-0.61*pe+0.23*Math.sin(fe*5+pe*3)-0.35*fe**8,Be=new xt(5706257).lerp(new xt(16733710),Math.max(0.015,he));j.push(Be.r,Be.g,Be.b)}T.computeVertexNormals(),x(T,0,0,0,d,"lanternEnamel"),T.setAttribute("color",new dt(j,3))}be(F,J,Q,[[0.04,3.67],[1.22,3.67],[1.25,4.33],[1.49,4.44],[1.63,5.43]],2304044,"steel");let z=[[0.01,-2.47],[0.91,-2.32],[1.93,-1.73],[2.48,-0.98],[2.7,0.07],[2.65,1.12],[2.17,2.01],[1.52,2.65],[1.04,3.35],[1.04,3.84]];be(F,J,Q,z,9901840,"lanternEnamel"),be(F,J,Q,z,d,"crystal",1.04),be(F,J,Q,[[0.01,-12.3],[0.23,-12.22],[0.32,-11.99],[0.48,-8.14],[0.67,-8.05],[0.71,-6.35],[1.07,-6.31],[1.08,-5.91]],2304044,"steel")}let q=new Pt;for(let[F,J,Q]of[["position",W,3],["uv",K,2],["color",D,3]])q.setAttribute(F,new dt(J,Q));q.setIndex(V),q.computeVertexNormals(),(i.peachLeaf??=[]).push(q),t=a}{let a=t;t=240318;for(let K of[-1,1]){let D=K===1?1930:1600;for(let P=-950;P<2800;P+=46){let X=163+Math.floor(n()*26);p(P,-72.34,D+K*3.55,45.72,5.25,8.6,X*65793,"asphalt")}for(let P of K===1?[329,1460]:[496,1001]){let X=D-K*12;p(P,-73.9,X,27,0.44,20,3092527,"asphalt"),p(P,-73.56,X,24,0.31,17.5,1908253);for(let U of[-1,1])p(P,-73.33,X+8.4*U,24,0.64,1.56,5853257,"steel"),p(P+11.5*U,-73.33,X,1.36,0.64,16,5853257,"steel");for(let U=-4;U<=4;U++)p(P+2.4*U,-73.35,X,1.19,0.52,16,5722698,"steel");p(P,-73.34,X,22,0.53,1.36,5460041,"steel")}}for(let K=-919;K<2770;K+=69){let D=25+n()*1.6,P=2.62+n()*0.53;Ve([[K,-73.81,1817],[K,-73.81,1817+P],[K+D,-73.81,1817+P-0.17],[K+D+0.11,-73.81,1816.92]],n()<0.28?13618621:15328727,"asphalt")}let g=10067873;for(let[K,D]of[[-867,310],[250,300],[1576,307]]){x(new At(1.94,4.11,D+70,12,12),K,(D-70)/2,1957,g,"steel"),x(new At(4.62,5.65,8,12),K,-66,1957,6909550,"steel"),p(K,-33,1953.1,4.61,26,0.51,7831423,"steel",0.25);for(let X of[-44,-22])p(K,X,1952.77,0.9,0.9,0.36,5264474,"steel");ue([[K,D-5,1957],[K,D,1957],[K,D+2,1946],[K,D+2,1935]],1.59,g,"steel"),p(K,D+2,1924,10,3.05,25,5857639,"steel",1.37),p(K,D+0.44,1921,8.56,0.67,16,14804962,"ceramic",0.3),p(K,D+3.6,1921,7.62,1.26,15,7371138,"steel",0.6)}{ue([[568,-70,1951],[568,83,1951]],1.65,g,"steel");for(let X of[37,53,68,78])p(568,X,1949.2,10,1.1,1.36,9673371,"steel"),x(new At(1.98,1.98,1.2,12),568,X,1951,7634560,"steel");let P=(X,U,q,F,J)=>{let Q=X/2,Z=X*0.866,ce=X*0.068,_e=new en;_e.moveTo(-Q+ce,0),_e.lineTo(Q-ce,0),_e.quadraticCurveTo(Q,0,Q-ce*0.5,ce*0.866),_e.lineTo(0.5*ce,Z-0.866*ce),_e.quadraticCurveTo(0,Z,-0.5*ce,Z-0.866*ce),_e.lineTo(-Q+0.5*ce,ce*0.866),_e.quadraticCurveTo(-Q,0,-Q+ce,0);let B=J?new Sn(_e,{depth:J,bevelEnabled:!1,curveSegments:5}):new fi(_e,5);x(B,568,U,1951-q,F,"",oe)};P(53.8,60.6,2.37,13882574,0.58),P(52.9,60.9,3.03,12521759,0),P(39.2,64.84,3.14,16777215,0),A(568,74.3,1947.75,17,17,oe,"elderlySign"),p(568,44.2,1948.18,40.95,28.5,0.86,7698803,"steel",0.37),A(568,44.2,1947.65,40.6,28,oe,"elderlyPlate")}k(-984,2007,2800,2350,-69.77,d,"grass",26);let M=-952,y=14,b=268,H=(K)=>143+10*Math.sin(0.011*K)+6*Math.sin(0.043*K)+5*Math.sin(0.083*K),L=(K)=>2054+4.5*Math.sin(0.017*K)+2.9*Math.sin(0.052*K),O=[[0,4],[0.19,-1],[0.51,-5],[0.81,0],[0.94,10],[1,27],[0.99,56],[0.84,76],[0.38,83],[0,80]],W=new St(1,1,b,O.length-1),V=W.attributes.position;for(let K=0;K<=b;K++)for(let D=0;D<O.length;D++){let P=M+y*K,[X,U]=O[D],q=H(P);V.setXYZ(K+D*(b+1),P+6*(n()-0.5),-72+q*X+n()*5-3,L(P)+U+n()*8-4)}W.computeVertexNormals(),x(W,0,0,0,12772289,"leaf");for(let K=M;K<M+y*b;K+=31){let D=K>0&&K<1570,P=H(K),X=L(K),U=[4479793,3560752,5007156,3559996][Math.floor(n()*4)];if(lt(K,P*0.46-70,X-2,28,P*0.56,11,U,D?76:17,D?25:36),lt(K,P-78,X+19,26,17,21,n()>0.6?6651961:4876856,D?31:10,25),D)lt(K,-65,X-12,25,7,8,8161857,11,10)}for(let[K,D,P,X,U]of[[-685,2250,392,213,4679476],[-291,2219,343,172,6913858],[12,2194,470,219,4679473],[348,2270,333,179,7899454],[546,2223,396,206,5140787],[829,2158,477,198,5470768],[1130,2233,365,186,7111735],[1341,2185,429,210,4351283],[1638,2291,369,210,7373110],[2010,2244,420,213,5337141],[2390,2190,347,220,6058294]])if(Oe(K,-70,D,P,X,U,!0),K>=0&&K<=1400)for(let q=0;q<5;q++){let F=q*2.4;lt(K+Math.sin(F)*X*0.62,P*(0.7+0.12*n())-70,D+Math.cos(F)*X*0.65,X*0.48,P*0.194,X*0.55,U,53,58)}t=a}{let y=function(b,H,L,O,W,V){let K=V===1,D=V===2,X=(he,Be,Ce)=>he+(Be-he)*Ce,U=(he,Be)=>Array.from({length:he+1},(Ce,Le)=>Be(Le/he)),q=([he,Be,Ce])=>[b+he*H,-74+Be*L,1874+Ce*O],F=(he,Be,Ce,Le,Ae,Se,ze,Ge="ceramic",Ye=0)=>{let ft=Ye>0.55?new Pn(Le,Ae,Se,1,Ye):new dn(Le,Ae,Se);x(ft.scale(H,L,O),...q([he,Be,Ce]),ze,Ge)};function J(he,Be,Ce,Le="ceramic"){let Ae=new qt(he.map((Se)=>new se(...q(Se))));x(new pn(Ae,Math.max(4,he.length*2),Be,5),0,0,0,Ce,Le)}function Q(he,Be,Ce,Le="ceramic"){let Ae=he[0].length,Se=new St(1,1,Ae-1,he.length-1),ze=Se.attributes.position;he.flat().forEach((ft,nt)=>ze.setXYZ(nt,...q(ft))),Se.computeVertexNormals();let Ge=Se.attributes.normal,Ye=0;for(let ft=0;ft<Ge.count;ft++)Ye+=Ce[0]*Ge.getX(ft)+Ce[1]*Ge.getY(ft)+Ce[2]*Ge.getZ(ft);if(Ye<0){let ft=Se.index.array;for(let nt=0;nt<ft.length;nt+=3){let Ct=ft[nt+1];ft[nt+1]=ft[nt+2],ft[nt+2]=Ct}Se.computeVertexNormals()}x(Se,0,0,0,Be,Le)}let Z=(he)=>44.4+0.035*he-5.3*Math.pow(Math.max(0,(-he-70)/36),2),ce=(he)=>42.6-1.1*(he/105)**2-11*Math.pow(Math.max(0,(Math.abs(he)-87)/19),2.6),_e=[-65,66],B=15.3*H/L,I=B+2.4,z=[[-106,10],[-104,9],[-100,8],[-95,8],[-89,8]];for(let he of _e)if(z.push([he-18.1,7.5],...U(16,(Be)=>[he-17.6*Math.cos(Be*oe),B+I*Math.sin(Be*oe)]),[he+18.1,7.5]),he<0)for(let Be=-42;Be<=42;Be+=7)z.push([Be,7.5]);z.push([89,8],[95,8],[100,8],[104,9],[106,11]);let C=(he,Be,Ce)=>[he,Be,Ce*(ce(he)+0.64*Math.sin((Be-11)*0.12)-1.45*Math.max(0,1-(Be-7)/6))];for(let he of[-1,1]){Q(z.map(([Be,Ce])=>[0,0.15,0.42,0.7,0.88,1].map((Le)=>C(Be,X(Ce,Z(Be),Le),he))),W,[0,0,he]);for(let Be of _e){let Ce=U(18,(Se)=>C(Be-17.6*Math.cos(Se*oe),B+I*Math.sin(Se*oe),he));Q(Ce.map(([Se,ze,Ge])=>[[Se,ze,Ge],[Se,ze,Ge-he*11]]),2368553,[0,-1,0],""),J([[Be-18,8,he*41],...Ce,[Be+18,8,he*41]],K?1.17:0.62,K?2368553:W);let Le=(Se,ze,Ge="")=>{let Ye=new Mn(Se.map(([ft,nt])=>new Pe(ft,nt)),28);Ye.rotateX(he*w),Ye.scale(H,H,O),x(Ye,...q([Be,B,he*36.5]),ze,Ge)};Le([[9.3,4.5],[10.2,5.1],[13.4,4.9],[14.9,4.3],[15.3,3.4],[15.3,-3.6],[14,-4.5],[9.3,-4.5],[9.3,4.5]].reverse(),2368553),Le([[0,3.5],[9.55,3.5],[9.55,4.8],[10,5.1],[10.4,4.55],[10.4,2.7]].reverse(),4539976,"steel"),Le([[9.13,4.2],[9.23,5.04],[9.97,5.14],[10.1,4.48]].reverse(),d,"chrome"),Le([[0,5.35],[2.43,5.31],[2.94,4.1]].reverse(),13816012,"ceramic");let Ae=K?5:D?6:8;for(let Se=0;Se<Ae;Se++){let ze=Se*2*oe/Ae,Ge=(Ye,ft,nt)=>[Be+Ye*Math.sin(ze+ft),B+H/L*Ye*Math.cos(ze+ft),he*(36.5+nt)];Q([[Ge(2.13,-0.29,5.1),Ge(2.13,0.29,5.1)],[Ge(6.3,-0.18,4.73),Ge(6.3,0.094,4.73)],[Ge(9.55,-0.18,4.93),Ge(9.55,0.065,4.93)]],14408149,[0,0,he])}}F(0,8.4,41.19*he,94,2.74,2,K?2368553:W,"ceramic",0.82);for(let[Be,Ce]of[[-46,-44],[10,9],[68,44]]){let Le=U(7,(Ae)=>{let[Se,ze,Ge]=C(X(Ce,Be,Ae),X(10,Z(Be),Ae),he);return[Se,ze,Ge+he*0.26]});J(Le,0.185,3947580)}for(let Be of[0,56]){let Ce=Z(Be)-4.45;F(Be,Ce,he*42.43,7.1,1.89,1.66,4605515,"",0.86),F(Be,Ce+0.4,he*43.23,7.54,1.23,1.56,W,"ceramic",0.58)}}for(let he of[-1,1]){let Be=he*106;Q(U(12,(Ce)=>[[Be,10,X(-ce(Be),ce(Be),Ce)],ge(Be,2*Ce-1,Z(Be),C(Be,Z(Be),1)[2])]),W,[he,0,0]),F(he*105,12,0,3.7,7,58,2040873,"",1.45),F(he*106.46,21,0,1.06,6.02,26.5,2040873,"",0.4),F(he*107,21,0,0.66,4.96,24.3,he===1?14001216:14803934,"",0.25);for(let Ce of[-1,1]){let Le=U(8,(Ae)=>{let Se=he*(106-18*Ae),ze=Ce*(ce(Se)-7*Math.pow(1-Ae,3)+0.57),Ge=Z(Se)-(he===1?5.7:4);return[[Se,Ge-3.6*(1-0.65*Ae),ze],[Se,Ge+1.6*(1-Ae),ze]]});Q(Le,he===1?12196125:12570841,[he*0.51,0,Ce]),J(Le.map(([Ae,Se])=>[Ae[0]+he*0.19,X(Ae[1],Se[1],0.64),Ae[2]+Ce*0.18]),0.53,he===1?15956305:15726059)}}F(-106.13,29,0,1.24,8.5,42,2040873,"",0.53);for(let he=0;he<3;he++)F(-106.9,26.6+2.42*he,0,0.49,0.48,39,12040892,"steel");let T=-54,te=94,ae=K?-22:-15,j=K?74:D?77:67,le=K?69:68,fe=(he)=>le-2.3*Math.pow((he-24)/52,2),pe=(he,Be,Ce,Le=0)=>{let Ae=X(X(T,ae,Be),X(te,j,Be),he);return[Ae,X(Z(Ae),fe(Ae),Be),Ce*(X(ce(Ae)+0.64*Math.sin((Z(Ae)-11)*0.12),32.2,Be)+1.14*Math.sin(oe*Be)+Le)]};for(let he of[-1,1]){Q(U(6,(Be)=>U(14,(Ce)=>pe(Ce,Be,he))),W,[0,0,he]);for(let[Be,Ce]of[[0.036,0.448],[0.476,0.845],[0.862,0.964]]){let Le=U(5,(Ae)=>U(6,(Se)=>pe(X(Be,Ce,Se),0.072+0.818*Ae,he,0.38)));Q(Le,3162961,[0,0,he]),Q(Le.map((Ae)=>Ae.map(([Se,ze,Ge])=>[Se,ze,Ge+he*0.18])),d,[0,0,he],"glass");for(let Ae of[Le[0],Le[5],Le.map((Se)=>Se[0]),Le.map((Se)=>Se[6])])J(Ae,0.52,2040873)}if(J(U(14,(Be)=>pe(Be,0.043,he,0.55)),0.37,d,"chrome"),J([[-39,46,40*he],[-41,47,46*he],[-40,49,48*he]],0.9,2040873),F(-40,50,48*he,5.7,4.45,8.36,W,"ceramic",2.12),F(-37.3,50,48*he,0.45,3.25,6.3,9872561,"chrome",0.21),K)J([[-18,66,28*he],[0,70,28*he],[56,69.4,28*he],[71,66,28*he]],0.85,2040873)}function ge(he,Be,Ce,Le){return[he,Ce+3.3*(1-Be*Be),Le*Be]}for(let he of[-1,1]){let Be=he===-1?T:te;Q(U(12,(Le)=>U(12,(Ae)=>{let Se=X(he*106,Be,Le);return ge(Se,2*Ae-1,Z(Se),C(Se,Z(Se),1)[2])})),W,[0,1,0]);let Ce=(Le,Ae,Se)=>{let[ze,Ge,Ye]=pe(he<0?0:1,Ae,1);return ge(ze+he*Se,Le,Ge+Se,Ye)};Q(U(6,(Le)=>U(12,(Ae)=>Ce(2*Ae-1,Le,0))),W,[he,1,0]),Q(U(6,(Le)=>U(12,(Ae)=>Ce((2*Ae-1)*0.953,0.046+0.91*Le,0.43))),4215648,[he,1,0]),Q(U(6,(Le)=>U(12,(Ae)=>Ce((2*Ae-1)*0.953,0.046+0.91*Le,0.6))),d,[he,1,0],"glass"),J(U(12,(Le)=>Ce((2*Le-1)*0.957,0.046,0.59)),0.52,2040873)}Q(U(12,(he)=>U(12,(Be)=>{let Ce=X(ae,j,he);return ge(Ce,2*Be-1,fe(Ce),32.2)})),W,[0,1,0]),F(j+2,fe(j)+1.4,0,8,2.71,61,W,"ceramic",1.3),F(j+6,fe(j)+1.4,0,0.5,1.05,21,11608606),F(0,8,0,191,3,61,2368553),Y(b,1874,211*H,85*O,-74,72*L)},a=2368553,g=2040873,M=3162961;y(861,1,1,1,12699338,0),y(1134,1.04,1.12,1.045,6906462,1),y(1435,0.918,0.985,0.963,15855336,2)}let Fe=[];for(let[a,g]of Object.entries(i)){let M={},y=["plain","render","foliage","glass","roof","carpet"].includes(a)?185:360;for(let b of g){b.computeBoundingBox();let H=b.boundingBox.getCenter(new se),L=[Math.floor((H.x-532)/y),Math.floor((H.y+4)/141),Math.floor((H.z-285)/y)].join(".");(M[L]??=[]).push(b)}for(let b of Object.values(M))Fe.push([a,Nr(b)])}return{batches:Fe,walls:s,blocks:r,pondSurface:e}}var dc=321,Rt=()=>(dc=Math.imul(dc,1664525)+1013904223>>>0)/4294967296;function Z0(e){let t=new Ns(e);return t.colorSpace=Sr,t.wrapS=t.wrapT=$i,t.anisotropy=4,t}var ra={};function pc(){let t=new Uint8Array(4194304),n=new Float32Array(1048576);for(let r=0;r<n.length;r++)n[r]=Rt();function i(r,o,l){let h=r|0,c=o|0,u=r-h,f=o-c;u=u*u*(3-2*u),f=f*f*(3-2*f);let m=h%l,d=(h+1)%l,_=c%l*1024,E=(c+1)%l*1024;return((1-u)*n[_+m]+u*n[_+d])*(1-f)+((1-u)*n[E+m]+u*n[E+d])*f}for(let r=0;r<1024;r++)for(let o=0;o<1024;o++){let l=(r*1024+o)*4,h=o/1024,c=r/1024,u=0,f=1;for(let _=4;_<=1024;_*=2)u+=i(h*_,c*_,_)*f,f*=0.66;t[l]=u*87,t[l+1]=Rt()*255;let m=0.009*Math.sin(c*6.283)+0.011*u+0.004*Math.sin(12.566*c+h*6.283),d=i((h+m+1)*170,c*6,170)*0.37+i((h+1+m*0.4)*490,c*15,490)*0.25+0.23*i((h+1+m)*19,c*2,19)+0.15*Rt();t[l+2]=d*255,t[l+3]=255}let s=new rs(t,1024,1024);return s.wrapS=s.wrapT=$i,s.generateMipmaps=!0,s.minFilter=Bl,s.magFilter=ui,s.needsUpdate=!0,s}function mc(e){if(ra[e])return ra[e];let t=document.createElement("canvas"),n=t.getContext("2d"),i=e.startsWith("paper")?384:e.startsWith("elderly")?512:768;t.width=t.height=i,n.scale(i/1024,i/1024);function s(c,u,f,m,d){n.fillStyle=d,n.fillRect(c,u,f,m)}function r(c,u,f,m,d,_=0){n.fillStyle=d,n.beginPath(),n.ellipse(c,u,f,m,_,0,Math.PI*2),n.fill()}function o(c,u,f,m,d,_=2){n.strokeStyle=d,n.lineWidth=_,n.beginPath(),n.moveTo(c,u),n.lineTo(f,m),n.stroke()}function l(c,u,f){for(let m=0;m<7;m++){let d=m*2.39;r(c+Math.cos(d)*f*1.24,u+Math.sin(d)*f*1.21,f*0.81,f*0.24,"#667859af",d+0.31)}for(let m=0;m<36;m++){let d=m*2.4,_=f*(1-m/36);r(c+Math.cos(d)*_,u+Math.sin(d)*_,f*0.48,f*0.22,["#973952","#ac4364","#e88b94","#ffc5b0"][m%4],d+1.29)}}if(["print","print2","snow","vase","sketch","art","books"].includes(e))if(s(0,0,1024,1024,"#ece8d8"),e=="books")for(let c=0;c<14;c++){let u=73*c;s(0,u,1024,69,["#415866","#b58549","#6c4026","#252831"][c%4]),s(100,u,5,70,"#e7c576"),s(926,u,5,70,"#e7c576")}else if(e=="vase"){for(let c=0;c<120;c++){let u=Rt()*700+150,f=Rt()*360+160;o(520,790,u,f,"#577042",3),l(u,f,18+Rt()*40)}r(506,788,166,208,"#91a6a4")}else{let c=e=="snow"?["#c4d2dd","#758293","#67788a","#a4a8b7","#ddd3c1"]:["#9cbecd","#6c8890","#42605d","#819268","#c7b987"];s(85,94,854,836,c[0]),n.save(),n.beginPath(),n.rect(85,94,854,836),n.clip();for(let u=0;u<4;u++)for(let f=70;f<945;f++){let m=420+u*116-105*Math.sin(f*0.006+u*0.57)-38*Math.cos(f*0.023+u)-Rt()*27;s(f,m,2,900,c[u+1])}for(let u=0;u<6000;u++)s(60+Rt()*880,590+Rt()*345,3+Rt()*54,1+Rt()*4,c[u%5]+"66");for(let u=0;u<65;u++){let f=Rt()*290+60,m=580+50*Rt(),d=80+Rt()*300;for(let _=0;_<55;_++)s(f-Rt()*_,m-d+d*_/54,Rt()*_*1.9,8,"#243b3388")}n.restore()}else if(e=="dial"||e=="clock"){s(0,0,1024,1024,"#26211a"),r(512,512,468,468,"#fbf2df"),n.font="78px Georgia",n.textAlign="center";for(let c=0;c<60;c++){let u=c*Math.PI/30,f=Math.sin(u),m=-Math.cos(u);if(o(512+f*418,512+m*418,512+f*450,512+m*450,"#443a2b",c%5?4:11),!(c%5))n.fillStyle="#372f28",n.fillText(c/5||12,512+f*355,535+m*355)}o(512,512,812,413,"#141515",23),o(512,512,401,308,"#141515",28)}else if(["paperMonth","paperGreen","paperOchre"].includes(e)){let c=e==="paperMonth",u=c?"#b0342d":e==="paperGreen"?"#447363":"#b16e25";s(0,0,1024,1024,e==="paperOchre"?"#edc37c":"#fff9e9"),s(0,0,1024,132,u),n.textAlign="center",n.fillStyle="#fffaf1",n.font="bold 80px Georgia, serif",n.fillText("January",512,94),n.font="bold 39px Arial, sans-serif";for(let f=0;f<7;f++)n.fillStyle=u,n.fillText(["MON","TUE","WED","THU","FRI","SAT","SUN"][f],98+f*138,191),o(30+f*138,213,30+f*138,977,"#49453890",3);o(996,213,996,977,"#49453890",3);for(let f=0;f<=5;f++)o(30,213+f*153,996,213+f*153,"#49453890",3);n.font="bold 55px Arial, sans-serif";for(let f=0;f<31;f++){let m=f+3,d=30+m%7*138,_=213+Math.floor(m/7)*153;if(c&&(f===0||f===25||f===27))s(d+3,_+3,132,147,"#44443b");if(n.fillStyle=c&&(f===0||f===25||f===27)?"#f5efe3":m%7===6?u:"#363934",n.fillText(f+1,d+69,_+79),f%4===1)o(d+24,_+114,d+96,_+114,u,5)}}else if(e==="paperNote"||e==="paperSlip"){let c=e==="paperNote";if(s(0,0,1024,1024,c?"#fffdf6":"#f7f2de"),!c)s(0,0,1024,196,"#659199"),s(46,53,616,31,"#e3eee6");for(let u=0;u<13;u++){let f=95+u*72;if(!c&&u<2)continue;if(o(33,f,980,f,"#bac7cc",3),u===5||u===11)continue;for(let m=0;m<1+u*17%4;m++){let d=61+m*218;n.beginPath(),n.moveTo(d,f-13);for(let _=0;_<14;_++){let E=_*2.1+m+u*3;n.quadraticCurveTo(d+10+_*14,f-33-18*Math.sin(E),d+14+_*14,f-14+7*Math.cos(E))}n.lineWidth=4.2,n.strokeStyle=u%4?"#444977a6":"#4f4f55b0",n.stroke()}}}else if(e==="paperFlower"){s(0,0,1024,1024,"#292323");for(let c=50;c>=0;c--){let u=c*2.4,f=58*Math.sqrt(c);r(512+Math.cos(u)*f,512+Math.sin(u)*f,105,51,c%2?"#d7a482":"#edcfb4",u+0.59)}r(512,512,79,87,"#8c5627")}else if(e==="elderlySign"){s(0,0,1024,1024,"#fff");let c="#111316";n.strokeStyle=n.fillStyle=c,n.lineCap="round",n.lineJoin="round";let u=(f,m)=>{n.lineWidth=m,n.stroke(new Path2D(f))};r(230,201,94,94,c),r(640,140,89,89,c),u("M351 535 L267 717 L217 926 M382 524 L420 719 L394 925",95),u("M361 285 Q456 369 435 545 L332 539 Q370 418 320 335",91),u("M352 325 L240 490 L135 520",68),u("M68 954 L90 560 Q94 493 149 525",30),u("M663 630 L624 775 L577 926 M792 645 L824 756 L813 924",86),n.fillStyle=c,n.fill(new Path2D("M623 278 Q697 204 768 275 Q844 366 845 498 L948 675 L580 675 L658 483 L634 423 L708 355 Z")),u("M675 305 L574 455 L449 424",67),u("M748 311 L813 443 L774 531",62)}else if(e==="elderlyPlate")s(0,0,1024,1024,"#fff"),n.scale(1,1.45),n.lineWidth=31,n.strokeStyle="#18191c",n.stroke(new Path2D("M69 33 H955 Q991 33 991 69 V637 Q991 673 955 673 H69 Q33 673 33 637 V69 Q33 33 69 33 Z")),n.font="bold 230px Arial, sans-serif",n.textAlign="center",n.fillStyle="#111214",n.fillText("Elderly",512,291,837),n.fillText("people",512,555,837);else if(e=="number")s(0,0,1024,1024,"#ece0c8"),n.font="bold 510px Georgia",n.fillStyle="#221907",n.fillText("101",90,679);else if(["mat","pillow","pillow2","quilt","rose","curtain","throw"].includes(e))if(s(0,0,1024,1024,e=="curtain"?"#646253":e=="throw"?"#c7939e":"#f1e8da"),e=="mat")for(let[c,u]of[[121,145],[812,846],[899,716],[811,148]])l(c,u,71);else for(let c=0;c<14;c++)l(120+Rt()*770,110+Rt()*790,e=="curtain"?22:25+Rt()*52);else if(e=="landing"||e=="rug"){s(0,0,1024,1024,e=="rug"?"#52716e":"#85857a");for(let c=0;c<4;c++)for(let u=0;u<4;u++){n.save(),n.translate(128+c*256,128+u*256),n.rotate(c%2?-1:1);for(let f=0;f<4;f++)n.rotate(Math.PI*0.5),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(15,35,67,48,67,18),n.bezierCurveTo(67,-2,32,14,54,23),n.strokeStyle=(c+u)%2?"#ccab7d":"#d5c6b8",n.lineWidth=5,n.stroke(),r(25,2,15,7,"#ad8b70"),r(0,0,7,7,"#d7c6a9");n.restore()}}else if(["flock","feather","ceiling"].includes(e)){s(0,0,1024,1024,"#efe7dc");for(let c=-1;c<5;c++)for(let u=-1;u<5;u++){n.save(),n.translate(c*256+u%2*128,u*256),n.rotate(c%2?0.28:-0.24);for(let f=0;f<36;f++)for(let m of[-1,1]){let d=f/36;n.beginPath(),n.moveTo(0,150-270*d),n.quadraticCurveTo(m*112*Math.sin(Math.PI*d),50-220*d,m*137*Math.sin(Math.PI*d),-10-157*d),n.strokeStyle=f%2?"#bdb19e88":"#fffefce1",n.lineWidth=2.7,n.stroke()}n.restore()}}else if(e=="kpaper"){s(0,0,1024,1024,"#efdcca");for(let c=0;c<22;c++)for(let u=0;u<22;u++){let f=u*46.54,m=c*46.54;if(Rt()<0.48)s(f,m,44,44,"#e4d4c3"),s(f+1,m+1,41,42,"#f2e3d2");if(Rt()<0.083)s(f+6,m+6,30,30,"#b19b7c"),s(f+9,m+8,26,25,"#d6bda8")}}else if(e=="gingham"||e=="tea"){s(0,0,1024,1024,"#fff9ef");for(let c=0;c<8;c++){let u=e=="tea"?"#2a735988":"#ab8b743e";if(e==="gingham"){let f=c*128,m=c%2?"#d3d87d82":"#97b18c7c";s(f,0,55,1024,m),s(0,f,1024,55,m);for(let d of[-9,1,53,64])s(f+d,0,2.7,1024,"#708150bd"),s(0,f+d,1024,2.7,"#708150bd")}else s(c*128,0,64,1024,u),s(0,c*128,1024,64,u)}}else if(e=="runner"){s(0,0,1024,1024,"#b69484");for(let c of[25,411,516,960]){s(c,0,36,1024,"#836454");for(let u=0;u<32;u++)s(c+4,u*32+4,27,24,"#cbab9a"),s(c+10,u*32+8,15,16,"#93705d")}s(483,0,24,1024,"#f0d496")}else if(e==="sprig"){s(0,0,1024,1024,"#e5d6bb");for(let c=0;c<20;c++){let u=Rt()*620+195,f=145+Rt()*516;o(520,741,u,f,"#635334",11),l(u,f,40+Rt()*48)}r(511,764,139,145,"#b3895c"),r(511,656,138,33,"#7f563b")}else if(e==="ukplug"){s(0,0,1024,1024,"#faf4eb");for(let c of[261,762]){s(c-21,285,42,164,"#383432");for(let u of[-1,1])s(c+u*109-39,596,78,94,"#383432")}s(445,121,126,356,"#c7c1b6"),s(461,144,99,285,"#fafafa")}else if(e==="lacework"){s(0,0,1024,1024,"#ddcfa9");for(let c=0;c<8;c++)l(510,60+127*c,48)}else if(e=="football"){s(0,0,1024,1024,"#fffbee");for(let c=0;c<5;c++)for(let u=0;u<7;u++)r(80+u*155,90+c*215,54,66,"#bb851a")}else if(e=="control"||e=="socket"||e=="hob"){s(0,0,1024,1024,e=="hob"?"#353635":"#ede7dd");for(let c of[245,779])for(let u of[240,784])r(c,u,171,171,"#646362"),r(c,u,146,146,"#252426")}else if(e=="leaves"||e=="needles"){let u=function(f,m,d,_,E){let v=f+Math.sin(d)*_,x=m-Math.cos(d)*_;o(f,m,v,x,"#999186",E*5);for(let p=1;p<=6;p++){let S=p/6,R=f+(v-f)*S,Y=m+(x-m)*S,k=p%2?-1:1,w=d+k*(0.54+Rt()*0.68);if(E>1&&p%2)u(R,Y,w,_*0.62,E-1);else for(let ee=0;ee<(c?9:3);ee++){let oe=w+(Rt()-0.5)*1.5,A=c?45+Rt()*40:36+Rt()*39,G=100+Math.floor(153*Rt()),re=R+Math.sin(oe)*A,me=Y-Math.cos(oe)*A;r(re,me,A,c?8:A*0.45,"rgb("+G+","+G+","+G+")",oe-1.57),o(R,Y,re,me,"#dfdfdf94",3)}}},c=e==="needles";for(let f=-1;f<=1;f++)u(512,884,f*0.64,498,3)}else return null;return ra[e]=Z0(t)}class ks extends Ot{constructor(e,t={}){super(e);this.isReflector=!0,this.type="Reflector",this.camera=new jt;let n=this,i=t.color!==void 0?new xt(t.color):new xt(8355711),s=t.textureWidth||512,r=t.textureHeight||512,o=t.clipBias||0,l=t.shader||ks.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new yn,u=new se,f=new se,m=new se,d=new wt,_=new se(0,0,-1),E=new Nt,v=new se,x=new se,p=new Nt,S=new wt,R=this.camera,Y=new fn(s,r,{samples:h,type:On}),k=new Qt({name:l.name!==void 0?l.name:"unspecified",uniforms:ko.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});k.uniforms.tDiffuse.value=Y.texture,k.uniforms.color.value=i,k.uniforms.textureMatrix.value=S,this.material=k,this.onBeforeRender=function(w,ee,oe){if(f.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(oe.matrixWorld),d.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(d),v.subVectors(f,m),v.dot(u)>0)return;v.reflect(u).negate(),v.add(f),d.extractRotation(oe.matrixWorld),_.set(0,0,-1),_.applyMatrix4(d),_.add(m),x.subVectors(f,_),x.reflect(u).negate(),x.add(f),R.position.copy(v),R.up.set(0,1,0),R.up.applyMatrix4(d),R.up.reflect(u),R.lookAt(x),R.far=oe.far,R.updateMatrixWorld(),R.projectionMatrix.copy(oe.projectionMatrix),S.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),S.multiply(R.projectionMatrix),S.multiply(R.matrixWorldInverse),S.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,f),c.applyMatrix4(R.matrixWorldInverse),E.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let A=R.projectionMatrix;p.x=(Math.sign(E.x)+A.elements[8])/A.elements[0],p.y=(Math.sign(E.y)+A.elements[9])/A.elements[5],p.z=-1,p.w=(1+A.elements[10])/A.elements[14],E.multiplyScalar(2/E.dot(p)),A.elements[2]=E.x,A.elements[6]=E.y,A.elements[10]=E.z+1-o,A.elements[14]=E.w,n.visible=!1;let G=w.getRenderTarget(),re=w.xr.enabled,me=w.shadowMap.autoUpdate;if(w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(Y),w.state.buffers.depth.setMask(!0),w.autoClear===!1)w.clear();w.render(ee,R),w.xr.enabled=re,w.shadowMap.autoUpdate=me,w.setRenderTarget(G);let Me=oe.viewport;if(Me!==void 0)w.state.viewport(Me);n.visible=!0},this.getRenderTarget=function(){return Y},this.dispose=function(){Y.dispose(),n.material.dispose()}}}ks.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Hr={},j0=async(e,t)=>{let n=new Image;n.src=t,await n.decode();let i=new Yt(n);i.wrapS=i.wrapT=$i,i.anisotropy=4,i.needsUpdate=!0,Hr[e.replace("oak_veneer_03","oak")]=i},Cc={brown_brick_02:"/assets/101-mainstreet/brown_brick_02.jpg?v=d769443de69c",brown_brick_02_nor_gl:"/assets/101-mainstreet/brown_brick_02_nor_gl.jpg?v=c4ca57e17a7e",brown_brick_02_rough:"/assets/101-mainstreet/brown_brick_02_rough.jpg?v=4f76762b9ae5",dirty_carpet:"/assets/101-mainstreet/dirty_carpet.jpg?v=b0ef2b248cb7",dirty_carpet_nor_gl:"/assets/101-mainstreet/dirty_carpet_nor_gl.jpg?v=ba96f6f098ac",dirty_carpet_rough:"/assets/101-mainstreet/dirty_carpet_rough.jpg?v=a2e13692bd7e",leafy_grass:"/assets/101-mainstreet/leafy_grass.jpg?v=cfa40bc9d941",leafy_grass_nor_gl:"/assets/101-mainstreet/leafy_grass_nor_gl.jpg?v=832328216adc",leafy_grass_rough:"/assets/101-mainstreet/leafy_grass_rough.jpg?v=0c2a1d91aacb",leather_white:"/assets/101-mainstreet/leather_white.jpg?v=4d916dfe89c9",leather_white_nor_gl:"/assets/101-mainstreet/leather_white_nor_gl.jpg?v=51bdac4b76da",leather_white_rough:"/assets/101-mainstreet/leather_white_rough.jpg?v=dbae1aeb5f9a",oak:"/assets/101-mainstreet/oak.jpg?v=5107c0400b3c",oak_veneer_03_nor_gl:"/assets/101-mainstreet/oak_veneer_03_nor_gl.jpg?v=f933166a6a3d",oak_veneer_03_rough:"/assets/101-mainstreet/oak_veneer_03_rough.jpg?v=a681ab188a90",red_slate_roof_tiles_01:"/assets/101-mainstreet/red_slate_roof_tiles_01.jpg?v=7e30309de4be",red_slate_roof_tiles_01_nor_gl:"/assets/101-mainstreet/red_slate_roof_tiles_01_nor_gl.jpg?v=c7aa2b9e6310",red_slate_roof_tiles_01_rough:"/assets/101-mainstreet/red_slate_roof_tiles_01_rough.jpg?v=3ef40fe12da1",rough_linen:"/assets/101-mainstreet/rough_linen.jpg?v=04897d7611d7",rough_linen_nor_gl:"/assets/101-mainstreet/rough_linen_nor_gl.jpg?v=e2402166d1a4",rough_linen_rough:"/assets/101-mainstreet/rough_linen_rough.jpg?v=734ad6718841",rough_plaster_03:"/assets/101-mainstreet/rough_plaster_03.jpg?v=0d4eb2248bbe",rough_plaster_03_nor_gl:"/assets/101-mainstreet/rough_plaster_03_nor_gl.jpg?v=cac1933d0f98",rough_plaster_03_rough:"/assets/101-mainstreet/rough_plaster_03_rough.jpg?v=91eab98aa1dd",rusty_metal_06:"/assets/101-mainstreet/rusty_metal_06.jpg?v=18488916c6d5",rusty_metal_06_nor_gl:"/assets/101-mainstreet/rusty_metal_06_nor_gl.jpg?v=9e9b9e6a521d",rusty_metal_06_rough:"/assets/101-mainstreet/rusty_metal_06_rough.jpg?v=b0d69fa1be39",square_concrete_pavers:"/assets/101-mainstreet/square_concrete_pavers.jpg?v=3b28251fd35e",square_concrete_pavers_nor_gl:"/assets/101-mainstreet/square_concrete_pavers_nor_gl.jpg?v=b1dc1be9f2b1",square_concrete_pavers_rough:"/assets/101-mainstreet/square_concrete_pavers_rough.jpg?v=a993c1db60d4",white_marble:"/assets/101-mainstreet/white_marble.jpg?v=8698a796992c",white_marble_rough:"/assets/101-mainstreet/white_marble_rough.jpg?v=407124c5104e",white_plaster_02:"/assets/101-mainstreet/white_plaster_02.jpg?v=a1ebbe091bd1",white_plaster_02_nor_gl:"/assets/101-mainstreet/white_plaster_02_nor_gl.jpg?v=eb572ca3630d",white_plaster_02_rough:"/assets/101-mainstreet/white_plaster_02_rough.jpg?v=4ff1fe957cd1",wood_table_001:"/assets/101-mainstreet/wood_table_001.jpg?v=460dd08d240f",wood_table_001_nor_gl:"/assets/101-mainstreet/wood_table_001_nor_gl.jpg?v=9bf7ddf5721e",wood_table_001_rough:"/assets/101-mainstreet/wood_table_001_rough.jpg?v=a2ca9ae89dfe",wool_boucle:"/assets/101-mainstreet/wool_boucle.jpg?v=fee39653b3c7",wool_boucle_nor_gl:"/assets/101-mainstreet/wool_boucle_nor_gl.jpg?v=2cc13a2be4d0",wool_boucle_rough:"/assets/101-mainstreet/wool_boucle_rough.jpg?v=f09f24bd2637"},Ur=document.getElementById("loadProgress"),$0=document.getElementById("loadStage");Ur.max=Object.keys(Cc).length+2;function Tc(){if(Ur.value++,Ur.value===Ur.max)$0.textContent="Preparing the rooms…"}async function gc(e){let t=await fetch(e);if(!t.ok)throw Error("Could not load "+e);let n=await t.arrayBuffer();return Tc(),n}var[e1,t1]=await Promise.all([gc("/assets/101-mainstreet/sky.bin?v=18155b1114a5"),gc("/assets/101-mainstreet/lighting.bin?v=be5a67c394b6"),...Object.entries(Cc).map(([e,t])=>j0(e,t).then(Tc))]),oa=new ia().parse(e1),ds=new rs(oa.data,oa.width,oa.height,yl,On);ds.flipY=!0;ds.wrapS=$i;ds.magFilter=ui;ds.minFilter=ui;ds.needsUpdate=!0;var n1={oak:[72,0.886,0.797,0.705,0.016,"honey kitchen cupboard drawers drawer sink panel dishwasher wardrobe pine walnut dresser"],wood_table_001:[99,0.242,0.099,0.041,0.013,"darkwood boards wood"],leather_white:[28,0.587,0.575,0.501,0.021,"hide"],wool_boucle:[25,0.462,0.427,0.378,0.022,"wool"],rough_linen:[32,0.57,0.67,0.805,0.013,"tweed linen cushion fabric seat backrest silk duvet quilt red mat cane tea gingham drape"],dirty_carpet:[49,0.207,0.184,0.144,0.012,"rug runner carpet sage landing taupe study"],white_plaster_02:[91,0.556,0.531,0.48,0.006,"plain feather flock ceiling kpaper"],white_marble:[103,0.834,0.805,0.786,0,"marble stonefire counter tile"],rough_plaster_03:[78,0.568,0.502,0.439,0.09,"render stonewall brick soil clay tin"],red_slate_roof_tiles_01:[74,0.586,0.552,0.397,0.38,"roof"],rusty_metal_06:[96,0.691,0.532,0.369,0.052,"rust"],square_concrete_pavers:[119,0.488,0.403,0.32,0.13,"path drive"],brown_brick_02:[72,0.716,0.569,0.412,0.225,"masonry"],leafy_grass:[102,0.592,0.515,0.35,0.11,"grass hedge yew leaf"]};function i1(e){for(let[t,[n,i,s,r,o,l]]of Object.entries(n1))if(l.split(" ").includes(e))return{normalTex:{value:Hr[t+"_nor_gl"]||null},roughTex:{value:Hr[t+"_rough"]},scan:{value:Hr[t]},scanScale:{value:t==="oak"?-n:n},meanRGB:{value:new se(i,s,r)},relief:{value:o}};return{normalTex:{value:null},roughTex:{value:null},scan:{value:null},scanScale:{value:0},meanRGB:{value:new se(1,1,1)},relief:{value:0}}}var Ne=(e)=>document.getElementById(e),Bn=new Ir,Ft=new jt(70,1,0.6,6000),Lt=new Vo({canvas:Ne("view"),antialias:!0,powerPreference:"high-performance"}),nn=(e,t,n)=>Math.max(t,Math.min(e,n)),s1=(e)=>nn((e-705)*0.25,-91,0),xc=new Uint8Array(t1),{batches:r1,walls:o1,blocks:a1,pondSurface:l1}=fc(),Gi={value:0},wc=new se(-0.135,0.338,-0.923).normalize(),Ic={value:pc()},Dc={value:null},Fc={value:new wt},zr={envMap:{value:ds},evening:Gi,noiseMap:Ic,sun:{value:wc},shade:Dc,shadowMatrix:Fc},Rc=["glass","oldglass","crystal","cabglass","vessel"],Gc=`
uniform sampler2D noiseMap;
uniform vec3 sun;
uniform float evening; uniform sampler2D envMap;
vec3 atmosphere(vec3 d){
 vec2 envUV=vec2((atan(d.z,d.x)-atan(sun.z,sun.x))*.159155+.6001,asin(clamp(d.y,-1.,1.))*.31831+.5);
 vec3 light=texture2D(envMap,envUV).rgb;
 float spot=pow(max(0.,dot(d,sun)),80.);
 vec3 sky=min(light*4.85,vec3(13.))*vec3(1.09,1.,.844)+vec3(1.3,1.,.6)*spot;
 vec3 night=mix(vec3(.11,.055,.047),vec3(.014,.02,.067),smoothstep(.0,.32,d.y))*(.2+.65*clamp(light.g*3.,.0,1.));
 return mix(sky,night,evening);
}
vec3 film(vec3 rgb){return clamp(rgb,vec3(0.),vec3(16.));}
`,fa=`
 varying vec3 pos;varying vec3 N;varying vec2 st;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}
`,Lc=(e=!1,t=1,n=!1)=>new Qt({uniforms:{...zr,opacity:{value:t}},depthWrite:!1,side:e?vl:n?$n:_l,transparent:!e,vertexShader:fa,fragmentShader:Gc+`
 varying vec3 pos; varying vec3 N;uniform float opacity;
 void main(){
 vec3 d=normalize(pos-cameraPosition);
 ${e?"gl_FragColor=vec4(film(atmosphere(d)),1.);":`
 vec3 n=normalize(N);
 float f=.04+.96*pow(1.-abs(dot(n,d)),5.);
 float ext=float((pos.z>1040.&&n.z>.8)||(pos.z<300.&&n.z<-.8)||(pos.x>865.&&n.x>.9)||(pos.x<535.&&n.x<-.8));
 vec3 refl=atmosphere(reflect(d,n));
 vec2 qq=abs(n.x)>.8?pos.zy:abs(n.y)>.2?pos.xz:pos.xy;
 float smear=texture2D(noiseMap,qq*.014).r;
 ${n?`
 float stain=texture2D(noiseMap,qq*vec2(.17,.032)).r;
 float rain=smoothstep(.57,.76,.32*stain+.68*smear);
 float fleck=smoothstep(.68,.81,texture2D(noiseMap,qq*.09).r);
 float dust=rain*.43+fleck*.13;
 ext=.05+dust;
 refl=mix(refl,vec3(.33,.31,.25)*(1.-evening*.86),dust+.23);
 `:""}
 vec3 tint=mix(refl,vec3(.61,.71,.67)*(.95-.60*evening),.17);
 gl_FragColor=vec4(film(tint*(.98-.6*ext)),clamp((f+.035+.4*ext+.034*smear)*opacity,0.,.86));
 `}
 #include <colorspace_fragment>
 }`}),c1={render:11834234,carpet:14273211,sage:11975598,study:10268329,taupe:12758949,wood:14004618,walnut:11827518,honey:13735505,boards:10051895,tile:16116703,band:13680296,roof:8742237,grass:8558660,soil:5521456,hedge:6714929,leaf:4545321,yew:7701555,spruce:3754789,brick:12164214,path:11773590,drive:12035730,stonewall:9469030,cushion:13678999,tweed:13153431,hide:2705982,fabric:7435906,backrest:13482391,seat:13679265,linen:16117473,bedvalance:15851460,silk:13942956,duvet:16051940,plum:6370626,drape:10256754,red:9516595,lace:15591391,flame:1579289,stonefire:14734531,marble:16181984,screen:1382169,cane:12751971,drawer:14533796,wardrobe:14929072,darkwood:7618598,panel:15984600,dresser:6897961,pine:11962194,sink:13405514,cooker:2237222,cupboard:13339977,drawers:12419137,dishwasher:11958329,kitchen:13604173,frost:16775915,bathroom:6779253,garageDoor:16119021,chrome:14211022,tin:12105906,counter:16315885},h1=["walnut honey darkwood panel drawer wardrobe dresser boards pine sink cupboard drawers dishwasher kitchen","grass soil hedge leaf yew spruce foliage","render asphalt stonewall tin","tweed cushion pillow pillow2 seat backrest rug landing sage carpet study taupe cane linen duvet silk quilt curtain rose red plum drape throw gingham tea fabric matting","roof brick drive tile path wood stonefire","hide","chrome gold steel","cooker screen bathroom","flock feather ceiling","ceramic counter marble","glow","garageDoor"],_c=`
 attribute vec3 color;attribute vec3 irradiance;
 varying vec3 pos,N,vColor,L;varying vec2 st;
 void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
 vColor=color;L=irradiance;st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,vc=Gc+`
 varying vec3 pos,N,vColor,L;varying vec2 st;
 uniform float kind;uniform sampler2D shade,art;
 uniform sampler2D scan,normalTex,roughTex;uniform float scanScale,relief;uniform vec3 meanRGB;uniform bool printed;uniform vec3 pigment;uniform vec2 courses;
 uniform mat4 shadowMatrix;
 float visibility(vec3 n){
  vec3 s=(shadowMatrix*vec4(pos+n*.42+sun*.34,1.)).xyz*.5+.5;
  if(s.x<.001||s.x>.999||s.y<.001||s.y>.999)return .7;
  float v=0.;
  for(int j=0;j<9;j++){
   float t=float(j)*2.39996;vec2 p=s.xy+vec2(cos(t),sin(t))*sqrt(float(j))*.000206;
   v+=step(s.z-.000107,texture2D(shade,p).x);
  }
  return v*.11111;
 }
 float hash(vec2 p){return fract(sin(dot(mod(p,512.),vec2(19.77,42.71)))*4129.555);}
 vec3 bumped(vec3 normal,float height){
  vec3 x=dFdx(pos),y=dFdy(pos),a=cross(y,normal),b=cross(normal,x);
  float det=dot(x,a);
  vec3 grad=sign(det)*(dFdx(height)*a+dFdy(height)*b);
  return normalize(normal*max(abs(det),.0000001)-grad);
 }
 void main(){
  vec3 base=normalize(N);vec3 eye=normalize(cameraPosition-pos);
  if(dot(base,eye)<0.)base=-base;
  vec2 units=abs(base.y)>.68?pos.xz:abs(base.x)>.68?pos.zy:pos.xy;
  vec3 n1=texture2D(noiseMap,units*.036).rgb;
  vec3 n2=texture2D(noiseMap,units*.092).rgb;
  float broad=n1.r-.5,fine=n2.g-.5;
  vec3 alb=pigment*vColor;
  vec4 texel=printed?texture2D(art,st):vec4(1.);
  if(kind==13.&&texel.a<.42)discard;
  vec3 tint=texel.rgb;
  alb*=tint;
  float bump=fine*.009,rough=.76,metal=0.,shine=.037;
  if(kind==1.){
    float fibre=n1.b-.5;
    float rings=sin((units.x+.52*n2.r+.4*broad)*9.4);
    alb*=.98+fibre*.9+broad*.48+rings*.047+fine*.12;
    bump=fibre*.032+fine*.009;rough=.34;shine=.052;
  }else if(kind==2.){
    alb*=.89+1.25*broad+fine*.63+(.65*texture2D(noiseMap,units*.006).r-.32);
    bump=n1.r*.26+fine*.10;rough=.92;
  }else if(kind==3.){
    float stone=texture2D(noiseMap,units*.008).g-.5;
    alb*=1.+broad*.6+stone*.51+fine*.27;bump=stone*.13+fine*.055;
  }else if(kind==4.){
    float nap=texture2D(noiseMap,units*.017).g-.5;
    alb*=1.+broad*.37+fine*.41+nap*.34;
    bump=nap*.05+fine*.037;rough=.8;
  }else if(kind==5.){
    vec2 grid=st*courses;
    if(courses.y!=4.)grid.x+=mod(floor(grid.y),2.)*.5;
    vec2 edge=abs(fract(grid)-.5);
    float seam=smoothstep(.458,.499,max(edge.x,edge.y));
    alb*=1.+.21*(hash(floor(grid))-.5)+.46*broad+.23*fine-.39*seam;
    bump=.052*broad+.015*fine-.11*seam;rough=courses.y==4.?.36:.75;
  }else if(kind==6.){
    float wrinkles=texture2D(noiseMap,units*vec2(.055,.014)).r-.5;
    alb*=1.+wrinkles*.5+fine*.25;
    bump=.21*wrinkles+.021*fine;rough=.39;shine=.058;
  }else if(kind==7.){
    rough=.17;metal=.9;bump=fine*.004;shine=.34;
  }else if(kind==8.){
    rough=.2;shine=.087;
  }else if(kind==9.){
    bump=tint.r*.18+fine*.01;rough=.52;shine=.064;
  }else if(kind==10.){
    rough=.22;shine=.062;alb*=1.+broad*.12+fine*.085;
  }else if(kind==12.){
    float line=smoothstep(.42,.5,abs(fract(st.y*22.)-.5));alb*=1.-line*.26;bump=-.11*line;
  }
  if(kind==22.){
    vec2 tile=fract(units*vec2(.102,.102));
    vec2 edge=min(tile,1.-tile);
    float joint=1.-smoothstep(.002,.018,min(edge.x,edge.y));
    alb*=1.+broad*.115+fine*.032;
    alb=mix(alb,vec3(.76,.72,.64),joint*.82);
    float band=abs(pos.y-73.5);
    if(band<2.12){
      float diamond=abs(tile.x-.5)+band*.221;
      float trim=max(1.-smoothstep(.022,.063,abs(diamond-.36)),smoothstep(1.71,1.84,band));
      alb=mix(alb,vec3(.45,.38,.3),trim*.63);
      if(diamond<.16)alb*=vec3(.73,.74,.69);
    }
    rough=.2+joint*.4;shine=.105;bump=-.043*joint+fine*.002;
  }
  if(kind==17.){
   float u=abs(st.x-.5);
   float vein=1.-smoothstep(.004,.028,u);
   float ribs=1.-smoothstep(.015,.18,abs(fract(st.y*12.-u*1.84)-.5));
   alb*=.95+fine*.26+.16*ribs+.38*vein+.16*st.y;
   alb+=vec3(.032,.039,.006)*vein;
   rough=.37;shine=.068;bump=.015*vein+.003*ribs;
  }else if(kind==18.){
   float blush=smoothstep(-.18,.51,sin(st.x*6.283)*.55+.25*st.y+broad*.75);
   alb=mix(vec3(.26,.39,.066),vec3(.52,.59,.175),blush)*(1.+fine*.31);
   rough=.82;shine=.024;bump=.008*fine;
  }else if(kind==19.){
   float cut=texture2D(noiseMap,st*vec2(.58,.144)).g-.5;
   float furrow=texture2D(noiseMap,st*vec2(.095,.56)).r-.5;
   alb*=.91+cut*1.2+fine*.57+furrow*.51;bump=cut*.085+fine*.021;rough=.82;
  }
  vec3 microNormal=vec3(0.,0.,1.);float response=.5;
  if(scanScale!=0.){
   vec2 coord=scanScale<0.?units.yx:units;
   vec2 surfaceUV=coord/abs(scanScale);
   vec3 read=texture2D(scan,surfaceUV).rgb;
   response=texture2D(roughTex,surfaceUV).r;
   microNormal=relief==0.?vec3(0.,0.,1.):texture2D(normalTex,surfaceUV).rgb*2.-1.;
   vec3 rel=clamp((read+.04)/(meanRGB+.04),.12,2.4);
   float lum=dot(rel,vec3(.27,.58,.15));
   float grit=lum-1.;
   if(kind==5.&&courses.y==17.){alb=pigment*vColor;bump=0.;}
   if(kind==5.&&courses.y==14.)bump*=.38;
   float amp=kind==1.?1.32:kind==3.?.51:1.;
   vec3 variation=mix(vec3(lum),rel,.52)*max(.23,1.+grit*amp);
   if(scanScale==49.)variation=vec3(1.+clamp(grit,-.7,.92)*.55);
   if(scanScale==91.)variation=mix(vec3(1.),variation,.36);
   if(relief==0.)variation=mix(vec3(1.),variation,.51);
   alb*=variation;
   bump+=grit*relief;
   if(kind==1.)rough=clamp(.288+.13*grit,.16,.49);
   if(kind==14.){alb=pow(read,vec3(1.97));rough=.54;shine=.086;}
   if(kind==15.)alb=pow(read,vec3(1.92));
  }
  vec3 n=bumped(base,bump);
  if(scanScale!=0.){
    vec3 T=abs(base.x)>.68&&abs(base.y)<=.68?vec3(0.,0.,1.):vec3(1.,0.,0.);
    vec3 B=abs(base.y)>.68?vec3(0.,0.,1.):vec3(0.,1.,0.);
    vec2 delta=scanScale<0.?microNormal.yx:microNormal.xy;
    float amount=kind==1.?.565:kind==6.?1.18:kind==5.?.68:kind==0.?.24:kind==9.?.4:.84;
    vec3 perturb=T*delta.x+B*delta.y;
    n=normalize(n+(perturb-base*dot(perturb,base))*amount);
    rough=clamp(rough*(.68+.56*response),.13,.97);
  }
  if(kind==5.&&courses.y==17.)base.y=abs(base.y);
  if(kind==13.){rough=.78;shine=.02;n=base;}
  float outdoors=float(pos.z>1109.||pos.x<526.||pos.x>1001.||pos.z<95.||pos.y>259.);
  float ao=pow(clamp(L.z,.045,1.),1.1);
  float ndl=max(0.,dot(n,sun));
  float direct=ndl>.0&&evening<.99?visibility(base):0.;
  vec3 solar=vec3(4.92,3.22,1.69)*(1.-evening)*direct;
  float sky=pow(L.x,1.35)*(.43+outdoors*1.24)*(1.-evening*.974);
  float lamp=L.y*(.051+evening*.84);
  vec3 indirect=vec3(.86,.935,1.056)*sky+vec3(1.,.671,.404)*lamp;
  indirect+=vec3(.113,.087,.07)*evening*(1.-outdoors);
  vec3 bounce=vec3(.091,.074,.059)*(1.-outdoors)*(1.-evening*.8);
  if(pos.z>285.&&pos.z<592.&&pos.x>724.&&pos.x<871.)bounce+=vec3(.14,.10,.06)*(1.-evening);
  if(pos.z>603.&&pos.z<1075.&&pos.y>0.&&pos.x>=532.&&pos.x<=997.)bounce+=vec3(.117,.112,.096)*(1.-evening);
  // Light from the etched front pane, kitchen transom and two brass pendants.
  if(pos.z>592.&&pos.z<1078.&&pos.y>0.&&pos.y<136.&&pos.x>715.&&pos.x<801.){
    vec3 d=vec3(767.,73.,1074.)-pos;
    vec3 k=vec3(771.,74.,592.)-pos;
    vec3 b=vec3(760.,109.,pos.z<850.?748.:948.)-pos;
    float spill=(.45+.55*max(0.,dot(normalize(d),n)))/(1.+dot(d,d)*.00034)
               +(.37+.46*max(0.,dot(normalize(k),n)))/(1.+dot(k,k)*.00027);
    bounce+=vec3(.63,.66,.68)*spill*(1.-evening);
    bounce+=vec3(.42,.31,.18)*(.17+.83*max(0.,dot(normalize(b),n)))/(1.+dot(b,b)*.00032);
  }
  indirect+=bounce;
  vec3 radiance=(indirect*ao+solar*ndl*sqrt(ao))*alb;
  // Bounce from the pale walls in the narrow well between the flights.
  if(pos.y<129.&&((pos.x>897.&&pos.x<993.&&pos.z>662.&&pos.z<871.)||(pos.x>652.&&pos.x<716.&&pos.z>660.&&pos.z<746.))){
   vec3 db=pos.x>800.?vec3(989.,95.,771.)-pos:vec3(680.,104.,694.)-pos;
   float scatter=(.37+.63*max(0.,dot(base,normalize(db))))/(1.+dot(db,db)*.00012);
   radiance+=alb*(.09+scatter*.67)*mix(vec3(1.,.98,.94),vec3(.5,.33,.16),evening)*(.4+.6*ao);
  }
  if(kind==20.){
   float fill=.21+.112*max(0.,base.y)+.062*max(0.,-base.x);
   radiance=alb*(mix(vec3(fill,fill*.94,fill*.82),vec3(.154,.094,.051),evening)+.55*indirect*max(ao,.45)+solar*ndl*ao);
  }
  if(pos.x>770.&&pos.x<891.&&pos.z>774.&&pos.z<869.&&pos.y>1.&&pos.y<154.&&kind==4.)
    radiance+=alb*(.19-.11*evening);
  if(kind==5.&&courses.y==17.)radiance=alb*(.54+1.93*direct)*mix(1.,.12,evening);
  if(pos.x>682.&&pos.x<719.&&pos.z>499.&&pos.z<594.&&pos.y>41.&&pos.y<100.){
    vec3 b=pos-vec3(691.,77.,546.);
    radiance+=alb*vec3(2.4,1.28,.49)*exp(-dot(b,b)/363.)*(.46+evening);
  }
  vec3 src=pos.z>870.?vec3(896.,80.,1104.):pos.x<723.?vec3(620.,85.,285.):vec3(800.,84.,288.);
  if(pos.z>870.&&pos.x<730.)src.x=630.;
  vec3 bulb=pos.x>725.?vec3(795.,126.,406.):vec3(619.,111.,466.);
  if(pos.z>870.)bulb=vec3(pos.x>760.?900.:615.,114.,977.);
  vec3 v=reflect(-eye,n);
  float rim=pow(1.-clamp(dot(n,eye),0.,1.),5.);
  float sh=shine+(.36-shine)*rim;
  float NV=clamp(dot(n,eye),.01,1.);
  float NH=max(0.,dot(n,normalize(sun+eye)));
  float a2=pow(rough,4.);
  float d=NH*NH*(a2-1.)+1.;
  float distribution=a2/max(.00001,3.14159265*d*d);
  float k=pow(rough+1.,2.)*.125;
  float specular=distribution*ndl*.25/max(.01,(NV*(1.-k)+k)*(ndl*(1.-k)+k));
  float aperture=pow(max(0.,dot(v,normalize(src-pos))),1.8/rough);
  float lights=pow(max(0.,dot(v,normalize(bulb-pos))),3.4/rough);
  radiance+=sh*(solar*min(8.,specular)
      +vec3(1.35,1.43,1.5)*aperture*sky+vec3(1.8,1.22,.7)*lamp*lights)*ao;
  if(metal>.0){
    vec3 env=mix(vec3(.14,.099,.063),vec3(.5,.53,.58),smoothstep(-.14,.47,v.y));
    env*=.35+sky;env*=.45+.56*smoothstep(-.4,.15,sin(11.*v.x+2.7*v.z));
    radiance=mix(radiance,radiance*.58+env*alb*ao,metal);
  }
  if(kind==17.){
   float transmit=pow(max(.0,dot(eye,-sun)),2.)*max(.0,dot(-n,sun));
   radiance+=alb*vec3(1.26,1.19,.71)*(.26+transmit*1.86)*(.2+.8*ao)*(1.-.962*evening);
  }
  if(kind==13.)radiance=alb*(vec3(.69,.76,.82)+vec3(1.34,1.17,.77)*max(.0,dot(n,sun)))*mix(1.,.092,evening);
  if(kind==10.&&pos.y<27.&&pos.x>954.&&pos.z>785.&&pos.z<865.)radiance+=alb*vec3(.39,.414,.48)*(1.-evening*.7);
  if(kind==6.||kind==7.||kind==10.||kind==1.){
   vec3 delta=src-pos;
   float windowRefl=pow(max(.0,dot(v,normalize(delta))),2.1/(rough*rough));
   radiance+=vec3(.94,1.,1.1)*windowRefl*ao*(1.-evening)*sh*(kind==6.?2.2:1.55);
  }
  if(kind==9.){
    float glaze=smoothstep(.56,.93,tint.r);
    radiance*=.87+glaze*.12;
    radiance+=vec3(.143,.121,.092)*glaze*sky*aperture;
  }
  if(pos.x>278.&&pos.x<430.&&pos.z>201.&&pos.z<447.&&pos.y<25.){
    if(abs(pos.y+91.)<.85){
      float moss=smoothstep(.38,.62,texture2D(noiseMap,units*.0068).r+.49*broad);
      radiance*=mix(vec3(.81,.784,.754),vec3(.245,.275,.14),moss);
    }
    radiance+=alb*vec3(.77,.57,.38)*evening*ao;
  }
  if(kind==16.)radiance=vec3(.51,.55,.54)*(1.-.62*evening);
  if(pos.x>796.&&pos.x<938.&&pos.z>630.&&pos.z<654.&&pos.y<107.)
   radiance+=alb*(.14+.33*max(0.,-base.z))*(1.-.55*evening);
  if(kind==21.)radiance+=alb*(1.38+2.47*evening);
  if(kind==11.)radiance=vec3(2.56,1.74,.90)*mix(1.,1.4,evening);
  if(pos.z>1105.&&pos.y<-.01&&kind==5.&&courses.y==14.){
    float lichen=texture2D(noiseMap,units*.018).r;
    radiance*=1.08-.68*smoothstep(.55,.65,lichen+.23*fine);
  }
  float distanceFog=smoothstep(830.,2950.,length(pos-cameraPosition));
  radiance=mix(radiance,atmosphere(-eye),distanceFog*.73);
  gl_FragColor=vec4(film(radiance),1.);
  #include <colorspace_fragment>
 }`,pi,Mc="",aa=[];function u1(){if(!aa.some((n)=>n.visible)||Ft.position.distanceToSquared(pi.position)>93025)return;let e=String(Gi.value>=0.5)+":"+String(di>=0.5);if(e===Mc||Gi.value!==Ri||di!==cs)return;let t=ti.map((n)=>n.visible);for(let n of ti)n.visible=!aa.includes(n)&&n.geometry.boundingBox.distanceToPoint(pi.position)<318;pi.update(Lt,Bn),ti.forEach((n,i)=>n.visible=t[i]),Mc=e}function la(e){if(e==="brushedSteel"||e==="polishedSteel"){if(!pi){let r=new Tr(128,{type:da,generateMipmaps:!0,minFilter:Ml});pi=new Cr(9.8,4000,r),pi.position.set(855.3,52.9,332.45)}return new Qt({side:$n,vertexShader:_c,uniforms:{...zr,room:{value:pi.renderTarget.texture},brushed:{value:e==="brushedSteel"}},fragmentShader:`
    varying vec3 pos,N,vColor,L;
    uniform samplerCube room;uniform sampler2D noiseMap;uniform bool brushed;uniform float evening;
    void main(){
     vec3 v=normalize(cameraPosition-pos),n=normalize(N);
     float strand=texture2D(noiseMap,pos.xy*vec2(.74,.011)).g-.5;
     vec3 dir=reflect(-v,normalize(n+vec3(strand*(brushed?.063:.009),0.,0.)));
     float facing=abs(dot(n,v));
     float blur=brushed?2.25:1.13;
     vec3 c=textureLod(room,dir,blur).rgb;
     c=mix(c,textureLod(room,dir,blur+1.73).rgb,brushed?.44:.18);
     float ao=clamp(L.z,.27,1.);
     vec3 sky=vec3(.56,.62,.7)*(.29+.71*smoothstep(-.45,.6,dir.y));
     vec3 sheen=sky*(.68-.43*evening)+vec3(.14,.09,.04)*evening;
     c=mix(c,sheen,brushed?.37:.24);
     c*=1.+(brushed?.28:.06)*strand;
     c+=vec3(.99,.89,.78)*pow(1.-facing,4.)*.31;
     gl_FragColor=vec4(c*vColor*(.55+.59*ao),1.);
     #include <colorspace_fragment>
    }`})}if(e==="frost")return E1();if(Rc.includes(e))return Lc(!1,e==="vessel"?2.25:e==="oldglass"?0.64:0.52,e==="oldglass");let t=h1.findIndex((r)=>r.split(" ").includes(e))+1,n={tile:[4,4],drive:[3,3],wood:[3,11],brick:[7,15],roof:[9,17],stonefire:[7,11]}[e]||[3,3],i=mc(e);if(e==="leaves"||e==="needles")t=13;if(e==="masonry"||e==="stonewall")t=5,n=e==="masonry"?[6,14]:[4,14];if(e==="shadecloth")t=11;if(e==="bathbase")t=16;if(e==="stairPaint")t=20;if(e==="lanternEnamel")t=21;if(e==="porcelainTile")t=22;if(e==="peachLeaf")t=17;if(e==="peachSkin")t=18;if(e==="peachBark")t=19;if(e==="rust")t=14;if(e==="wool")t=15;return new Qt({vertexShader:_c,fragmentShader:t===13?vc:vc.replace("if(kind==13.&&texel.a<.42)discard;",""),side:$n,uniforms:{...zr,...i1(e),kind:{value:t},pigment:{value:new xt(c1[e]??16777215)},courses:{value:new Pe(...n)},art:{value:i||Ic.value},printed:{value:!!i}}})}function f1(){let e=new fn(3072,3072);e.depthTexture=new is(3072,3072,Go);let t=new Ls(-975,975,975,-975,1,3300),n=new se(693,58,715);t.position.copy(n).addScaledVector(wc,1575),t.lookAt(n),t.updateMatrixWorld(),Fc.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let i=new Ps({side:$n}),s=[];for(let r of ti){let o=r.material;s.push(o),r.visible=!o.transparent,r.material=o.uniforms.kind?.value===13?new Ps({side:$n,map:o.uniforms.art.value,alphaTest:0.47}):i}mn.visible=Nn.visible=!1,Lt.setRenderTarget(e),Lt.render(Bn,t),Lt.setRenderTarget(null),mn.visible=Nn.visible=!0;for(let[r,o]of ti.entries())o.material=s[r],o.visible=!0;Dc.value=e.depthTexture}var Pc=[];function tn(e,t,n,i,s,r,o,l,h=0,c=null){let u=new ks(c||new St(i,s),{textureWidth:448,textureHeight:320,clipBias:0.001,multisample:0});if(u.position.set(e,t,n),u.rotation.set(h,r,0,"YXZ"),u.material.fragmentShader=`
 uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
  vec3 c=texture2DProj(tDiffuse,vUv).rgb;
  gl_FragColor=vec4(c,${o.toFixed(3)});
  #include <colorspace_fragment>
 }`,c)u.material.fragmentShader=u.material.fragmentShader.replace("vec3 c=texture2DProj(tDiffuse,vUv).rgb;",`
   vec2 p=vUv.xy/vUv.w;
   vec2 wave=sin(p.xy*vec2(137.,233.)+sin(p.yx*71.))*0.0013;
   vec3 c=texture2D(tDiffuse,p+wave).rgb;
   c*=vec3(.39,.44,.415);
  `);u.material.transparent=!0,u.material.depthWrite=!1,u.renderOrder=5,u.layers.set(1);let f=u.onBeforeRender;u.onBeforeRender=(m,d,_)=>{let E=[];for(let v of ti){let x=v.geometry.boundingBox;if(!v.visible&&x.distanceToPoint(u.position)<(l>600?1030:300))v.visible=!0,E.push(v)}f(m,d,_);for(let v of E)v.visible=!1},Bn.add(u),Pc.push({m:u,reach:l})}function d1(){let e=0,t={};for(let[r,o]of r1){let l=o.attributes.color,h=new Float32Array(l.array.length);if(r!=="frost"&&!Rc.includes(r)&&!["glow","foliage","needles","leaves"].includes(r))for(let u=0;u<h.length;u++)h[u]=(xc[e++]/176)**2;else for(let u=0;u<l.count;u++)h[u*3]=0.67,h[u*3+1]=0.09,h[u*3+2]=0.87;o.setAttribute("irradiance",new $t(h,3)),o.computeBoundingSphere(),o.computeBoundingBox();let c=new Ot(o,t[r]??=la(r));if(r==="frost")c.layers.set(2);if(c.material.uniforms.kind?.value===13)c.renderOrder=2;if(Bn.add(c),ti.push(c),r==="polishedSteel"||r==="brushedSteel")aa.push(c)}if(e!==xc.length)throw Error("Lighting mismatch");f1();let n=new Ot(new Ht(2900,48,32).translate(720,100,620),Lc(!0));n.renderOrder=10,Bn.add(n);function i(r,o,l,h,c,u,f,m=0){let d=new St(c,u);d.setAttribute("color",new dt(Array(12).fill(0.92),3)),d.setAttribute("irradiance",new dt(Array(4).fill([0.56,0.36,0.91]).flat(),3));let _=new Ot(d,la(f));_.position.set(o,l,h),_.rotation.y=m,r.add(_)}i(Nn,0,-52.5,2.4,176,104,"garageDoor");let s=Math.PI;Ft.layers.enable(1),tn(499,-90.06,-150,0,0,0,0.37,279,-s/2,l1),tn(899,79,1105.8,107,71,0,0.33,715),tn(634,79,1105.8,107,71,0,0.33,715),tn(354,23,200.3,61,23,Math.PI,0.29,206),tn(749.91,54.61,453.3,16,10,Math.PI/2,0.27,112),tn(836.38,65,419,29,53,-s/2,0.27,166),tn(687.9,62,546,91,36,-s/2,0.18,155),tn(934,83,869.91,32,42,s,0.92,188),tn(653.04,81,689,24,32,s/2,0.9,81),tn(898.15,80,764,31,39,s/2,0.85,126),tn(543.94,72,996,48,55,s/2,0.88,167),tn(632,40,176,71,51,0,0.26,115,-s/2),tn(800,84,286,53,60,0,0.19,164),tn(632,74,1103,110,69,s,0.13,192),tn(899,74,1103,110,69,s,0.13,192),tn(654,52,286.25,52,102,0,0.19,174);for(let[r,o,l]of[[967,1035,-2.09],[566,323,0.58]])tn(r+Math.sin(l)*1.95,45,o+Math.cos(l)*1.95,45,25,l,0.13,191);Lt.setOpaqueSort((r,o)=>r.renderOrder-o.renderOrder||r.z-o.z||r.id-o.id)}var ti=[],Js=new Gs,p1=new wt;function Nc(){if(!gn&&Math.abs(mn.rotation.y-yc)<0.001&&Math.abs(Nn.scale.y-Ac)<0.001&&Ft.position.equals(Bc)&&Ft.quaternion.equals(Ec))return;Bc.copy(Ft.position),Ec.copy(Ft.quaternion),yc=mn.rotation.y,Ac=Nn.scale.y,gn=!1,Ft.updateMatrixWorld(),Js.setFromProjectionMatrix(p1.multiplyMatrices(Ft.projectionMatrix,Ft.matrixWorldInverse));for(let e of ti){let t=e.geometry.boundingBox;if(e.visible=Js.intersectsBox(t),!e.visible)continue;if(Tt>540&&Tt<987&&vt>670&&vt<1070&&un<2&&t.min.y>=140&&!(t.min.z<=900&&t.max.z>=746&&t.min.x<=925&&t.max.x>=740))e.visible=!1;if(un>0&&t.max.y<-6&&t.min.z>=101&&t.max.z<=635&&t.min.x>=532&&t.max.x<=764)e.visible=!1}for(let{m:e,reach:t}of Pc)e.visible=e.position.distanceTo(Ft.position)<t&&Js.intersectsObject(e)&&Ft.position.clone().sub(e.position).dot(new se(0,0,1).applyQuaternion(e.quaternion))>0;u1(),M1()}var Bc=new se,Ec=new Gn,yc,Ac,gn=!0,Hc=Lt.extensions.has("EXT_color_buffer_float"),da=Hc?On:El,fs=new fn(1,1,{type:da,samples:Hc?2:0});fs.depthTexture=new is(1,1,Go);var Ks=new fn(1,1,{type:da,depthBuffer:!1}),ls=Ks.clone(),Or=ls.clone(),m1=new St(2,2),pa=new Ls(-1,1,1,-1,0,2),zn={...zr,colour:{value:fs.texture},dist:{value:fs.depthTexture},glare:{value:Or.texture},scattering:{value:Ks.texture},inv:{value:new wt},origin:{value:new se},texel:{value:new Pe},ev:{value:0},atmo:{value:1},indoor:{value:1}};function Ys(e){let t=new Qt({depthWrite:!1,depthTest:!1,uniforms:zn,vertexShader:"varying vec2 v;void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D colour,dist,glare,scattering,shade,noiseMap;
 uniform vec2 texel;uniform float ev,atmo,indoor,evening;
 uniform vec3 origin,sun;uniform mat4 inv,shadowMatrix;
 varying vec2 v;
 float grain(vec2 a){return fract(52.982*.01*fract(dot(a,vec2(.06711056,.00583715)))*100.);}
 vec3 ray(vec2 q){
  vec4 p=inv*vec4(q*2.-1.,texture2D(dist,q).r*2.-1.,1.);
  return p.xyz/p.w-origin;
 }
 `+e}),n=new Ot(m1,t);return n.frustumCulled=!1,n}var g1=Ys(`
 void main(){
  vec3 d=ray(v);
  float limit=min(length(d),520.);
  vec3 view=normalize(d);
  vec3 a=(shadowMatrix*vec4(origin,1.)).xyz*.5+.5;
  vec3 b=(shadowMatrix*vec4(view*limit,0.)).xyz*.5;
  float noise=grain(gl_FragCoord.xy),light=0.;
  for(int j=0;j<42;j++){
   float t=(float(j)+noise)/42.;
   vec3 q=a+b*t;
   if(q.x>.0&&q.x<1.&&q.y>.0&&q.y<1.)light+=step(q.z,texture2D(shade,q.xy).x);
  }
  float f=max(0.,dot(view,sun));
  float g=.017+pow(f,8.)*.22+pow(f,50.)*.46;
  vec3 scatter=light*(limit/7000.)*g*vec3(1.,.724,.4)*mix(.15,1.18,indoor)*(1.-evening);
  gl_FragColor=vec4(scatter,1.);
 }`),Uc=(e)=>Ys(`
 void main(){
  vec3 sum=vec3(0.);float w=0.;
  for(int i=-7;i<=7;i++){
   vec2 p=v+texel*${e?"vec2(4.,0.)":"vec2(0.,4.)"}*float(i);
   vec3 c=texture2D(${e?"colour":"glare"},p).rgb;
   ${e?"c=max(vec3(0.),min(c,vec3(7.))-vec3(.86));":""}
   float a=exp(-float(i*i)*.059);sum+=a*c;w+=a;
  }
  gl_FragColor=vec4(sum/w,1.);
 }`),x1=Uc(!0),_1=Uc(!1),v1=Ys(`
 vec3 curve(vec3 x){
   vec3 c=max(x,vec3(0.));
   vec3 y=(c*(2.18*c+.154))/(c*(2.13*c+1.39)+.263);
   float lum=dot(y,vec3(.2126,.7152,.0722));
   y=mix(vec3(lum),y,.89);
   return y+vec3(.003,.004,.007)*exp(-9.*lum);
 }
 void main(){
  vec2 q=v-.5;
  float r=dot(q,q);
  vec2 p=.5+q*(.983+.036*r);
  vec3 c=texture2D(colour,p).rgb;
  vec3 b=texture2D(glare,p).rgb;
  float l=dot(c,vec3(.2126,.7152,.0722));
  float gain=exp2(ev)*mix(.83,1.39,indoor);
  vec3 s=vec3(0.);
  for(int i=0;i<8;i++){
   float a=2.4*float(i);
   s+=texture2D(scattering,p+texel*vec2(cos(a),sin(a))*2.4).rgb;
  }
  c+=s*atmo*.125;
  c+=b*(.073+.064*indoor);
  c*=mix(1.,.52,smoothstep(.046,.45,r));
  vec3 developed=curve(c*gain);
  gl_FragColor=vec4(developed,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=.021*(grain(gl_FragCoord.xy)-.5);
 }`);function M1(){let e=Lt.domElement.width,t=Lt.domElement.height;fs.setSize(e,t),Ks.setSize(Math.ceil(e/2),Math.ceil(t/2)),ls.setSize(Math.ceil(e/4),Math.ceil(t/4)),Or.setSize(ls.width,ls.height),zn.texel.value.set(1/e,1/t),zn.origin.value.copy(Ft.position),zn.inv.value.multiplyMatrices(Ft.matrixWorld,Ft.projectionMatrixInverse);let n=Math.min(Tt-507,1016-Tt,1120-vt,vt-65);zn.indoor.value=nn(n/54,0,1),Lt.setRenderTarget(fs),Lt.render(Bn,Ft),y1(e,t);function i(s,r){Lt.setRenderTarget(r),Lt.render(s,pa)}i(g1,Ks),i(x1,ls),zn.glare.value=ls.texture,i(_1,Or),zn.glare.value=Or.texture,i(v1,null)}var ca=Ks.clone(),B1=Ys(`
 void main(){
  vec3 c=vec3(0.);
  for(int j=0;j<21;j++){
   float t=float(j)*2.399963;
   vec2 offset=vec2(cos(t),sin(t))*sqrt(float(j))*.012;
   offset.x*=texel.x/texel.y;
   c+=texture2D(colour,v+offset).rgb;
  }
  gl_FragColor=vec4(c/21.,1.);
 }`);function E1(){return new Qt({uniforms:{...zn,transmitted:{value:ca.texture}},side:$n,vertexShader:fa,fragmentShader:`
   varying vec3 pos;varying vec3 N;
   uniform sampler2D transmitted;uniform vec2 texel;uniform float evening;
   void main(){
    vec2 uv=gl_FragCoord.xy*texel;
    vec3 through=vec3(0.);
    for(int j=0;j<19;j++){
     float theta=float(j)*2.39996;
     vec2 offset=vec2(cos(theta),sin(theta))*sqrt(float(j))*.0087;
     offset.x*=texel.x/texel.y;
     through+=texture2D(transmitted,uv+offset).rgb;
    }
    through=through/19.;
    vec3 n=normalize(N),e=normalize(cameraPosition-pos);
    float edge=pow(1.-abs(dot(n,e)),3.);
    vec3 haze=mix(vec3(.31,.303,.265),vec3(.217,.134,.063),evening);
    float lift=.08+.21*edge+.065*smoothstep(12.,102.,pos.y);
    vec3 colour=.54*through+.51*haze+vec3(lift);
    gl_FragColor=vec4(colour,1.);
   }`})}function y1(e,t){if(!Js.intersectsSphere(new ts(new se(765,72,1076),60))&&!ti.some((i)=>i.visible&&i.layers.mask===4)&&!Js.containsPoint(on.position.clone().add(new se(-18,50,0))))return;ca.setSize(Math.ceil(e/10),Math.ceil(t/10)),Lt.setRenderTarget(ca),Lt.render(B1,pa),Lt.setRenderTarget(fs);let n=Ft.layers.mask;Ft.layers.set(2),Lt.autoClear=!1,Lt.render(Bn,Ft),Lt.autoClear=!0,Ft.layers.mask=n}var mn=new An,Nn=new An;Bn.add(mn,Nn);mn.position.set(745.85,0,1075);Nn.position.set(403,105,1074);function ha(){let e=Math.hypot(Tt-766,vt-1075);return-1.54*nn((vt<1075?59-e:116-e)/(vt<1075?36:54),0,1)}function A1(e){let i=(s,r,o,l,h,c,u=16776693,f="plain",m=0.12)=>e(mn,s,r,o,0,0,0,f,u,0.63,new Pn(l,h,c,2,m));for(let s of[2.2,42.1])i(s,52.35,0,4.4,104.7,2.82);i(22.15,22.2,0,35.52,44.4,2.78),i(22.15,102,0,35.52,5.4,2.78),e(mn,22.15,71.85,0,35.6,54.95,0.76,"frost");for(let s of[-1,1]){for(let o of[13.5,30.8])i(o,20,s*1.41,15.64,33.37,0.6,15065815),i(o,20,s*1.77,14.63,32.29,0.42,16776693),i(o,20,s*2,12.68,30.57,0.25,16119021);for(let o of[4.65,39.65])i(o,71.85,s*0.95,1.1,55.86,1.13);for(let o of[44.9,98.8])i(22.15,o,s*0.95,35.8,1.15,1.13);i(22.15,41,s*1.56,15.8,3.78,0.67,4601383,"steel"),i(22.15,41,s*2.04,14.8,2.95,0.37,13412968,"gold"),i(42,44,s*1.51,2.15,9,0.46,13412968,"gold"),i(42,45.43,s*2.83,1.14,1.2,2.51,13412968,"gold"),i(38.76,45.43,s*3.96,7.44,1.08,1.17,13412968,"gold",0.5),i(42,41.59,s*1.84,0.43,1.47,0.26,4666912);let r=(o,l=0.093,h=7630434)=>{let c=new qt(o.map(([u,f])=>new se(u,f,0)));e(mn,22.15,71.85,s*0.53,0,0,0,"steel",h,0.67,new pn(c,o.length===2?1:22,l,7))};for(let o of[-1,1]){r([[14.14*o,-27],[14.14*o,27]]),r([[-17.22,22.82*o],[17.22,22.82*o]]),r([[0,26.8*o],[0,19.52*o]]),r([[17.32*o,0],[7.66*o,0]]);for(let l of[-1,1]){let h=(c)=>c.map(([u,f])=>[u*o,f*l]);r(h([[0,19.67],[2.05,17],[4.97,10.32],[4.78,7.3],[2.37,2.42],[0,0]])),r(h([[0,13.35],[2.27,9.12],[1.84,6.12],[0,3.63]])),r(h([[0,3.63],[2.31,5.97],[4.37,4.15],[5.79,1.47],[7.71,0]])),r(h([[0,16.12],[1.8,17.2]])),r(h([[0,3.58],[2.46,1.12],[3.94,0]])),r(h([[0,13.34],[2.18,9.2],[1.8,6.1],[0,3.58]]),0.052,15922939)}}}for(let s of[9,52,97])e(mn,0,s,-1.35,0,0,0,"steel",11180417,0.7,new At(0.45,0.45,4.2,16));for(let s=0;s<21;s++)e(Nn,0,-2.5-s*5,0,177,4.87,4,"garageDoor",s%2?16447725:16053226,0.89)}var di=0,cs=0,Jr=!1,Kr=[new An,new An],on=new An;function S1(){let e=new Map,t=new Map;function n(i,s,r,o,l,h,c,u,f=16777215,m=0.83,d){let _=d||new dn(l,h,c),E=_.attributes.position.count,v=new xt(f),x=new Float32Array(E*3),p=new Float32Array(E*3);for(let S=0;S<E;S++)x.set([v.r,v.g,v.b],S*3),p.set([m,0.74,0.85],S*3);if(_.setAttribute("irradiance",new $t(p,3)),_.setAttribute("color",new $t(x,3)),u==="honey"){let S=_.attributes.uv,R=_.attributes.position;for(let Y=0;Y<E;Y++)S.setXY(Y,o+R.getZ(Y),r+R.getY(Y))}if(!_.index)_.setIndex(Array.from({length:E},(S,R)=>R));if(!t.has(i))t.set(i,{});(t.get(i)[u]??=[]).push(_.translate(s,r,o))}for(let[i,s]of Kr.entries()){let r=i?-1:1;Bn.add(s),s.position.set(720.45,61,419.5-r*29.36),n(s,0.91,0,r*14.69,0,0,0,"honey",16774111,0.63,new Pn(1.64,25.88,29.12,2,0.18));for(let o of[-1,1]){let l=r*27.32;for(let[h,c,u]of[[0.85,1.03,0.27],[1.22,0.51,0.66]])n(s,0.91+h*o,0,l,0,0,0,"walnut",14861479,0.6,new At(c,c,u,24).rotateZ(Math.PI/2));n(s,0.91+2.15*o,0,l,0,0,0,"walnut",16178620,0.61,new Ht(1.22,28,16).scale(0.82,1,1));for(let h of[-9.52,9.52])n(s,-0.16,h+o*0.86,0.08*r,0,0,0,"gold",11831112,0.56,new At(0.23,0.23,1.64,16))}}A1(n),Bn.add(on),on.position.set(845,0,591.75),on.scale.x=0.84;for(let i of[-40.7,-2.62])n(on,i,52,0,4.7,104,1.82,"plain",16775665);for(let i of[5.4,101.9])n(on,-21.5,i,0,42,i<7?10.5:5.2,1.83,"plain");n(on,-21.5,55,0,34,90,0.93,"frost");for(let i of[-1.52,1.52])n(on,-40.2,49,i,2.44,6,0.47,"gold",10979661),n(on,-40,49,i*2,1,1,2.86,"gold",12231020),n(on,-38,49,i*2.7,5.64,1,1,"gold",13741672);for(let[i,s]of t)for(let[r,o]of Object.entries(s)){if(!e.has(r)){let h=la(r);if(r==="honey")h.fragmentShader=h.fragmentShader.replace("vec3 n1=","units=st; vec3 n1=");e.set(r,h)}let l=new Ot(Nr(o),e.get(r));if(r==="frost")l.layers.set(2);i.add(l)}on.rotation.y=0}function Vr(){cs=cs>0.5?0:1,gn=!0,Ne("hatch").textContent=cs?"Close hatch · E":"Open hatch · E"}Ne("hatch").onclick=Vr;function Oc(){if(Math.abs(un)>4||Tt<724||vt>659)return 0;return-1.43*nn((67-Math.abs(Tt-827))/39,0,1)*nn(Math.min((vt-496)/45,(659-vt)/39),0,1)}function b1(e){Jr=un===0&&Math.hypot(Tt-724,vt-420)<151&&vt<520,Ne("hatch").hidden=!Jr||Math.abs(Math.atan2(Math.sin(Cn-Math.atan2(Tt-724,vt-420)),Math.cos(Cn-Math.atan2(Tt-724,vt-420))))>1.16;let t=Oc();if(Math.abs(on.rotation.y-t)>0.001){if(on.rotation.y+=(t-on.rotation.y)*Math.min(1,e*15),vt>546&&vt<613&&Tt>809&&Tt<844&&Math.abs(un)<3)on.rotation.y=t;gn=!0}if(cs!==di)di+=nn(cs-di,-e*1.63,e*1.63),gn=!0;let n=di*di*(3-2*di);Kr[0].rotation.y=-1.5*n,Kr[1].rotation.y=1.5*n}function C1(e){if(!Jr||Ne("hatch").hidden)return;let t=new Pr;if(t.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},Ft),t.intersectObjects(Kr,!0).length)return Vr();let n=t.ray.intersectPlane(new yn(new se(1,0,0),-724),new se);if(n&&Math.abs(n.y-61)<15&&Math.abs(n.z-419.5)<31)Vr()}function T1(){let e=document.createElement("canvas");e.width=1024,e.height=1408;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,1000,1370);n.addColorStop(0,"#fffdf6"),n.addColorStop(0.4,"#fcfaf4"),n.addColorStop(0.8,"#fffefa"),n.addColorStop(1,"#f8f5ed"),t.fillStyle=n,t.fillRect(0,0,e.width,e.height),t.fillStyle="#1b2c72",t.fill(new Path2D("M452 114 V53 C452 26 492 23 503 40 C514 23 554 26 554 53 V114 H521 V67 C537 71 539 47 523 47 Q512 47 512 59 V114 H494 V59 Q494 47 483 47 C467 47 469 71 485 67 V114 Z"));let i="#222022";function s(d,_,E,v,x=0){t.save(),t.fillStyle=i,t.font="bold "+v+"px Arial, Helvetica, sans-serif";let p=[...d].map((S)=>t.measureText(S).width+x);t.translate(508-E/2,_),t.scale(E/(p.reduce((S,R)=>S+R,0)-x),1);for(let S=0;S<d.length;S++)t.fillText(d[S],0,0),t.translate(p[S],0);t.restore()}s("HOTEL METROPOLE",179,286,23,2.7),s("CH-3800 INTERLAKEN",218,321,23,1.2),s("Tel. 036 / 21 21 51     Telex 92 31 91",258,414,23),s("Telefax 036 / 22 84 87",297,251,22),t.fillStyle=i,t.fillRect(0,1099,1024,2.1),t.save(),t.translate(459,1125),t.beginPath();for(let d=0;d<8;d++){let _=(d+0.5)*Math.PI/4;t.lineTo(47+51*Math.sin(_),47+51*Math.cos(_))}t.closePath(),t.clip(),t.strokeStyle=i,t.lineWidth=9.5;for(let d=0;d<3;d++){let _=29+d*14;t.beginPath(),t.moveTo(-22,_+47),t.lineTo(47,_+47),t.lineTo(_+47,47),t.lineTo(47,47-_),t.lineTo(47-_,47),t.lineTo(47,_+47),t.stroke()}t.fill(new Path2D("M30 12 L36 19 Q41 15 46 24 L56 30 Q61 31 61 39 Q74 50 65 67 L62 78 H50 L49 74 L55 70 L49 60 L37 69 L27 66 L26 60 L34 60 L37 54 L30 52 L25 40 L30 33 L33 40 L40 43 L42 37 L37 32 L29 32 L27 27 L32 22 Z")),t.restore();let r="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",o="4EsEyHFKCWDWDiCDWCeKImBOQBWEIBIJKBUQcGSDQNcQwBMaDaHSAGHCFUQcIkBEaJKAcKaDiBXEOIMQRsBHCYKGIHIN0BJMQSKSBaFcIaHqBfEMKKYOKDMPIVFVLNTJRCHEfsBPMZIFDAhBHJPOFaJGRCJFBVJLnBUTEJFTVJDDGBUZINJZbHCBKEUXUZEJBFJGVBLLHJEDKDgBLGRCAXBVPRJFhBIFDAhDHFLKDsBC2BDMBgBFGZGbCBLELCVJJRMDaHKTPDJHJPWPMFFCfLJNiBHGDVQ5BCfLTJBLSB2BHsBDMLGBDEJBLLRXVLDHHCrBILFfHFII-DDKAaGGWAEFDTNNGqWxDHEDMQQGHBLJ3MmEBMAKEEkBAILBVJHRGJqQFFGBMWUIEIRBJJLHD0C_XuGDCBMQGGKI0CGUGESEQDSNMfKSAWGMKCGHAJKAEIQKSAQLIAcKkBCiBN4BUSBGHHfhBvBJHDKUeMeBETFRBJLHDHMZOBBAJELBJDDVgBJCLLGVALDJFBHCJLJBRGPQHQDeFHJnBA1BFJP6BLGNeJMFEHAFLHnCALIFuBBIDGJHHJDrBGRDHGiBpDaHGLUFMBKIEYfQJSBKIMUEcHOHEJHLPJDHKBKEUOOaBeOSBGHHDJANLMhBBTNbNPTHPCG3BgCDICKGEIFBJlD0R5CHGK2BCgCKGIHGdiBFKCCECKBKZBJEBGAKOQSBIDkBAaNSOSGaDSLKOICIHaDaXEGCWGGIAGJARaJQJcQeAYEiBFQNcEaAQHIHIXAJLTHFZAJEPOPcXUZEJFAVLNHAPSEMBMPJNTHFJGFURGHBTbJAFgBHMHIPEJLRhBLBDECMGKBKPQZGHFFHGVDJJBPMFUZMBADhBFJLLjBCPEL5BK5IgCHGLWDMCMKCSDIJAbDJHkT9CFOIKKCIBAPJHIkF-BPUCMIEaDGFGVFDdlhB-FBIKUEyBHGVVHDLIViBBKIKSAOPTHEJGDIBWaEQBUGKIEGFGLCpBAxBDTHTFFuC-BiCRaDgBIUSM8BDUO-BBCSDsBCKKIIBEJBdGdSAaFKNIVAdIHIBcAMUEKBORGHBHLAJEJGBPDFGDMCUOSKGSDQHKJELJdNRRNZCXQDQAeHRNNRHRBPdFFJBDMY6BAWFERCDBCfVbLHFKAQHQNOZCHHGFIAEHDTNXTHlDkNxBHGBMGKI-BGUHMCKMKEUGEKFETaLIASKSDaLIAaGSFIEKKIDYdUSSGiBEIFSAQNiBPSGIAYXUQICaCUOaBQJIASGaBQPKMIEKJYhBHVNFZENSDWDGHATBLfFFJBPEfgBHEbJRRJCPUHCFLNHJWLEPVNFhBGPIFKCKQUHGZLLRJFPMHMTVHAFKBKFIJCLbRLRApBQjBNRAHNAJHTALIvN-BHYEUEBAJGJGVDDE0CmBFSIBGLHmCNBGCUEGMHCLDJG0ILFIIYOFILJJIgCNZUAMCEaFIHEFBLH0FFBGMMKCIFHJLHGiKTDIEGIBEFDFH3XmDBEEEKIEDAJHFgHrQwCFIEIWSFKXUJOEKCEoBfIAKeAUFgBImBQSKEQBUOcIQDYNUSIDQPKOSKaDkBKYHKGkBOSAiBLSKaEQBGDAJHDZBHFDDIJAR8BBKCIIKUMGgBPIHICKMQPEKGIYZUeSGQFQPSESKIAYVaBsBGUiBSKSAYNaEiBJaMiBAKIICqBHQHKIICSDQJSIQASDIJIEKOIBOZKHcgBIBIJSMIHRfLJHDPIRNJCFOJEbdDGBYHEZCJDHXPUHCJBJPHAPMHBFDCJHJHFHAfiBZCDBBJNPPIHMHEbRbZHBZEPMFY7BDbTRDhBGHUPCRFTTHEPSRNRBRLHMbFHFDNCNiBFYJaDIHAJJDzCUDDCLJFHIAMFIhBEDMGGaDMEMoBBG7BBzBGrBARFrBDZChBDHCJDDVEJgCNGFCJLFpBO5BIJAJJJDPKFIQSDIZAbJZGFBDJCTeGGJTHJJJRBJPHAJWVMBCJHJJAFMPIHIdXIkqBxEDMGIKGQEEJNPHDGzoBuJCWKGEHDTDDHgERHIAKUMEDBTFFF1DeKKMLFHHEGkBAXiBMMiBFGLFRFgBIASMEKPNHN6mB5DFQIGKCG2BEGKBGPBpBQDGJFJJBI3mBiEDIBKKIICSDCJNNHiBABMGUKAIBEVHFHSEFCGCUUMPFJRBK0kBvDPMFaCKGIKIIAEHDJCfIjjBoDPOBMEIIEeHBTFFkB4e9CFQEWEKQqCIOQJsBGQHQPaCQDQNSMGDCJBLLTNPFGCWJOREHDCLFLFDPSBUNOHADLXbHARER5BGzU8BIKKAIBGJXBJiFPTQCKECiBBCDFJBJFDF7GoBDIGEIBEDI6FBAOKMICSFMLFJHDFiBKAEKEIHJDG-BIFCYGIACHDBHaDCKOOUBOLFFRDQ9gB0DDMQoDQQIDSXNDFDBTHRANIFIECFHRFHE2hB3DCMOBHFFoIVHABKMMIBHymBDHGIIQGEBALLF3BxuC0EPIRSDKCUKcYUSKiBDcMQDORCTEBKWUMSBQFSOaGSAGJUUIDEFNjCALHDJSCKGKBGHBFIBKHGPBVJDJAJDFJBHKBKLGLDFRVRHAHIRJHCRBZnBFDLVOPSGaSYKGaECJFJAJTtBDDvBgiC5DLUCgBDIPGHIFIBWHEpBAFNCVFFJAJSNGRbHFHAFICedqBJWCKEGoB9BIFGoBMEGNATSHSUQEaBQHiBGQJaMIA0BLCDDFpBCPDH_CDF7C6SKZqBPQHJRhBHCHKJCPVHAJIIKFWRdHHRAPGPSBKEUBIZDHHLPAVFFJGDKAKHKTKHFFNLLHDPKJAhBVPBHSJBfIJGNSAWIMSKICiBHQJMPCJBJEHMICKDKCKGEMNMXICOWMISAYRaWIAiBFSEQAaLQNILCMGIKAQXOcMIQBIHKAQKaEIEQHONITBJrBdKRQJWBKEGIEKAQGIHIRPL1C1nCuChCaLOOGoBPKACEBKIoBBGXQXGJDLRBTHHHCFYHFLRRLXMPUAOMQUIQBGELoBCUOUSKICIDKXBRXvBELIDUUSGQBoBXKQSMKBWRKBIKSISAQLiBSqBBaFGFHFHBhBEhBFLLBTFJJBHOCUFIRBNLF7BNPJADII8BBKPQJDHdAnBHROF4DDINJJlDElBunBvCLQGqBIIQFEDAJLFDDCPIDSEEEAWGGIACOPsBRJXGLOBKGKqBHkBQYDOPFHhBEDFUpCETDVDFJBPGZDG_2BwEGUQMKNAJPNHiuC3DHMIOKHQBAPHDNx3BkCFOCUBME8BGeKEIDCLJxBDxBELDH0BsHNDQAiBXINWEeBGJBRLAJIJBJHNJFPEHIBKEUPGJHPjBLFJIEKLgBDgBEEIFOdKYCOKMIDGZIDQDsBWSCQBQFYXcaaKQBEFnBTRVDFF7BDLJLHBwDgKPJMEqBGWBGXKZEDHBTFHHFHALQCUDIJFDVHJPPRDXCJDBQOoCCqBIeIMIDEJVjEIFQCKIMYJIJLHADaGISEyBLIESAwBRGGG-BKKMLBdDJIJyBCIQEyBKMIDEHDnCEDIMKEIDYAaLaOYJQTKQIGKJAJTzBGJiBDIBEFBJLFZCXOFMGgBHWLKREFDAdNPHCLOAMGKHINCCTDTLNhBAHDCLFJHHHBFKGqCBQTjBZXNFFJBTFJIwcVTMDMIMaCaNAJJNHjHUDOEESAIDALHDI13BwDPIDIGKIEQFELFLHwVRHQKQQBIFCLLPGqLTFQIKSEEDFJI6BPCUIBSKIBEPFNPAG1jB4DDaSWGDDRHTmBzOgCBOKIBOZJFIEKEESAIDORIBSEMIDeXiB5BGXIFGCKGGSByBF2BaQCIBAHhBNVRQNQZCTEJBHDJTNRBZLHmRFLQCKOSKEIBHfe7LiBDGGiCUiBSGyBBSSKCYFICKIGRaMaIGBHNvBVBbHLHBHIXCPKJDHLRHZFRGJvBDDkCyGFBEEKQqDQMOJKCIIaEoBRSEQBSLEVICESIKIDIRGBcYSGwBHekCMOKEEJAHRbTvBIdDJbRHAhBILQCUBGbTXBZHHCDKAIBKHEPCFDBRDFHAJIDWJIVElBdIFaBINLHHCNQRADFBRGTRbHHaiVLpBKHBPKfKFKIQIBIJYDGGAKMcMyBOOEFBJFRFnBLnBsBNIGIBENDDJDoB4EDXKZCHGBKQeKmBXOhBCDBCJHLZLZAPSDKEUEGSGQFIKQLSEQAgBLIFIAGMOKIEIBEDNLJRVjCIHiBHMFCLHFI5gBiDHMKOKEgBJCBFJPHXqTzBFIEUBKHEHQW6BImBQWIDAJBJFxBIFKAGDMTETLTJDXCDDHJIrRwBVOAKKKQBKLAHDJJuLTFOEIGGIAYHCJDJZBiBkVrBHGAKCWfGRRZLHCPOJWCKMOIEQCgBR6BLaGYAYNqBCaDIDEJDJTRHFRBPEdmBZEJDDTFJHDM_MkBVSDIAIKUOOSBYLINAJJRLNEgMTBMKAAJHkDFPGFGGIIAaHADIxTiBBEGSGEKBELAJHFI0CHDKMSAKECIFCPNREjEWAKKBBLHyHHNMCKGCQBIJFLF3EQDEEMEBAJGuJZBIEKSCKDTTOjpB0EJOIqCKSGaGIIAGHFRCRHlBBjBFRFFGk5BlDDOMKIJDJDDUn3BsDDGGIOkBGuBIcMGUQYDeRKPDHJLzBNHAHMDHJlBAHRbgCkJaHE_BONKIIICCGI4BcgBICCHRbFtBHRQDKCW0CQUICQAQDIFKIaIoBJSOaIQBYJCDDLXKHARBPLMRAJJJPBPKDECUBEPGXHKlBARLRTNPAJQCSUuBBEPCHEJHDHJ3BHRKLyBJGJHHkEwyBhCPINQASEKOKAKJEPCPBFLLPpBJHAPURNHBJOJeJEZADBFfHBHCPOHLRJhBFJUHeJODDAJNPhBNJAHCFMCSFKLGXCLFMJEJBJDFZALIJcHEPCHBRXJBHELiBHKDAFTFHXTLbNNFGEmBBIPGNQGwBOOIAoBXYCUPKTKBKMESEGIAGFCPIDYDIBaKgBDSKwBDYJQVISKKQBIEaAIBYXIAQGYDOLKfICEUGGIBOhBIBIEWGOYQKaBgBNQNECO6BCcMUGEIBELHTDlBR5BIJAbPPPBKASXGBEDKIOQAGDAJMTBB7BzqBwCHGHSMiCfeIGIAYUU-BIGICGHXxCCJEBgBFIGOgBIAEFCNYDiBIiBAGDUSIDUZIRQaMKaIOBAJXHJHPbLLJETiBHDJPRDJCCUdCUVBHNLHBXMNaPAbbHAFUhBEInBLtBHnSiBPGAOGIQGgBRDJGgITDGSkBICCdFJvB0UlBHCBICeIkBAUHGfGZJDHAJKLIDIGEIGGIFAJDHPPHCXQJcCKGKQKaE6BHOZIAIGaEIGQAIBiBXAJDDfQPEPHRBPJJAFEFDHlBJqT7BJOBKEISOKBQVJLRJM1vB8CJMBSEKOKQCqBLKNCJJNpBHPCEypB7BAMOJFFHqCABCIUKISHBLPHHxsByCBOEESCGHJLHBEgBFFKIIGHGovBvCHOJGKEQFGHJxNMJQIIAUEEIBSLBTJPEgBCDEGOEFElc2BFGGCIDpBzPkDHKNKDKEIEEIBMLLHEHIEIBIFIASIGKCSBSbcxBBDOEIOMIEIAYLIBSOSIYCIDFJZHVPWlBCHARHRNNRHPA-BoHCPGLODmBG-BhBcAKIEIBOHQRiBOQBiBIYAWNGRIIASGIIGIFKjBKFKECSIOQBWZGeQSQEKFVPCJFRHRJHHCTcLRRNPENSbdHIESLSJEXBHJOjBFPJDXIJODKGcHCRJMtBD_BFTWFYCKKOApBkBobbPMHSEKIGIHFHELIDYCKGKOAKLkBHMZAHDPAfILQOQSGoBFYLIASOQGYDKHBDZBfTWtBBbNPZNjD2HBFIHQIkBISCKDEfGFHCTPVRFXAPGPSFSGSMKKCeLSIQEiBBGHKKGcOUIBEJJjBCJQGYBYLEGK2BIMIAGLBxBYGgBHYLSKIBOJiBAQDgBNQGoBAKFKRAJNTRLXALGDUNUfKHCFBIJEJBRFFXEVgBESLABHETDjBLPHBPKFSCSOcAKTKJAKTDRZTHBfERVJIK2BBKPIDHBRFHPNPDTjBGkGGDOAKIOIEATDryBkCCKKJGqJTPOEUIAGJETEiiB5BFGGSEJH0KLLcGGgBAIFHTJJFhDKPODIGIQRJ_LQHUGIECQBKJHRDFJCFqBCDKGOGFAHI0FXFaIKIEQFGJAJHJ1BheyBRQDOHOGQQQYDgBTGJKKIBMhBEEEIASGKQMQBQJKLGTMJIBgBBSMEIBKHCHFZFFCCKgBOQEIDKHCJDRNPZHXAXGTiBJINGHJHdNPHCFQHARNZBF4ZhBFEASQCCVLxayBNOFOBKKIKAMJQTCRDBHBGwmBjBDGEGIEKJJHFlYqBDGOGqBHRHG3GyBFGGIIDGFFFGlcsDCKKGEFAHHF4DEaDQGqBKiBKGIDDbMH8BDMIDSJORBRRFICKaUYGaAMNEHBHEFsBSIGEEFKEIKGORgBAaMaIYCYGYBIFIAKGYGYCIHYGYJORGCAKPSGEIAOPYIgBFWLIJHDPIXEPAHDZpBDrBNNJGLSCIKSAIPDPCHCJMFSCQGIAEpBLFFAZHLZDdKHELOEIDEHANBLHMJAHBJHFXDLMFSRCRLHNAHLLJMDKHCHHZFDEESLKHEDDIJERAHFLRLHAhBAnBGLlBW-0CnBHIEIMGyCmCSYGSBQDSPaXiBtB0BAIGGIBkBlBmBzBYrBAhBRhBVX1C_BF_sC6DCEIAGDHDIsGEHEHKEUQEQBKLBPIjFEDCCKIIUCIDCPFHH2kC1BFEBKSKIBEJNNHt8B6CDGAIQOGDELNLG2yBtBFGCIGEUDNLxC1YmCPOLSEQGSEiBCaFiBCIEEMDGRCtBIAIIOCkBeICQHICQMIAQBKNGHAZEFKGEQMOQHYBQHgBGQBIDIBQeWoCIGGBGFDXHZd5BCZFJHDPKDGCIGIJEXABBCHAJJHNIJKCIHGPCNFTZNGHBJFHBNGPMLYAW7BnBRDFHoBjBIRBHbVHBnBghBbHENWASEIMKQCQHQRIAEcMIIBMNMTGFEIWUgBEOJIPMJEHHDXWNENDjBbNOPYFPbdFGCQRUHCLDAHBZIjhBiBPKHMBIIiBGAkBjBCH3DmTrBLMAKDiBEkBvBCBbHJfFHEPOHSAQDKXMXBLHAJIXObKJIBBMCCIEIFHRPDHCZeNkBCYKOSIIAQDeRIKICYDYVIEQAmBJaSQBWPQAYNQGgBDWdGGASMGGFGZKFKECSOMYAOJICKSESUeIAGFOZDDPMHNTrBGPAZNPXENKNMBQPJHAPMHCFRJFFIBIJabKHDDFMZBHHDfkBHEHRDXHHCJKHJDLOCYMsBBILKPELLMRCJDFNUDDHpBCRIH3D3iC8CHCDIEqBHGHBNKfeASEIWMQBGFYJqBYyBGQBUPSIYCIDKNBPCDSIIUMGQXUFEEEaUMIAQHYKgBFONcYOFQEIDWTIEIAGLYGIQMMIAIAeTGLHDVQPAJTRHXDLhBKHTPHADIKiBCYVWJDGPHJHDXBPEPYLIHCPAHJEHHLPAFGBIGIJEJDFXVLHATQRLXBTgBBAXHGRJPJJPHRBFCVUHSBICKIIJATHJHGHAJFFBICIDEDDFPIJJPDzBY4qBhCPIRUTkBHaCqBKSWSyCYKFAHDBvCZRRFRAXOjBWdIFICIJCHDDHBK6fNPIHKIOQEEJAHIHCJFDMzhCgDDGBaEIIIIBCFDJAHIHAHLHkCgWN9CSPKFMIMQNWDGECyBOqBKQOMOBKTCVICGMAaIKGDGHAPoBHOLQGYDW2BESGGOBGFDHLPNxBMRAPFLHANMHUNEHAFDNVHANOCIKIRGXAVbDDHAJWAQFSBEFDHPJZDpBCHFHEJwBFIDEHFHJmffNKDKCQKOUFEJHHBXFuKLBICEIACDIlYgBPSAMCSSIKJAHDZIjzBgCTOJOCKECQCWLBbMmDALWAQKKQAIDCHJPCHIBEHLDT2RTJKAiBK0BGqCOKKJDRFpCEDgBKQBGFAJPfLLhBLBHHFHGoBKWgBICFJRLJPBewDAdOHOMgBKIICQHYAWHaQgBAQOSGEBFHRPKRARDHLLPDXEHGDOHIXIHBARHPLHG7MWFEAIYGIDBLGwLCHEAOKKEBCHDOTFKIEKuCRJMEIIGIBKECBEHAHJJiB3cuEJOCaJAHIDiBEIFIEIEEGDKZBPCDIAKMMYSKEBCHVhBBHALICWLCDAHNFFCNQFJEHBHJHvBmFFDIMQG4BQOQBcRICaOIAaQIBOLMbYAYIGIJKXCHGiBIOFQTBHTLXHfBHCFGLeHARNPBJHJrBNPHADIMqBFKLIJEJDAPLhBHPFFK_CqBLKGaWWIEQAMLARHPTRJNSDCAIEIMKQBAHJBLNHq_BpCHEDQGIIEMNBHF50BoDHUMMSVFHgB6iBvBdSZeBIMwDGYDYGIIAKPAXDPELmBVHJHAVOHADBDvBHhBQRWPYFEGLQKGINOFGLBHFDIqWZBEAIKIYDCFRJHBK7kBqDBCEIIIODICIBEFbNHAmCiVRHIIoBCoBDKPGHBDTHHFDXBLIFYJKVCLBORAHNRHANIJMDSPBHFPXJFLGAIFSDgBMOGFBXIPKOAYKGIFGRWBgBOgBASVAPCDGCBKEOSQQJOBYPQEGJAToBYYEOBgBPSTDDtBWZCNLfNHAFDFpBFJ1CyTXPILMAIIQRMvBACHJHINIDIUICGFAHDHRLHCPMJQAIHITCJHNVHBJIIICIFMtBBEPFHPEDGDQVEHDHXHATaZUHJFfHPLHFICIIICgBKYVoBBQEYUWQEYLEPBPR3BCHeZIAQOIAQBQHeIoBDQHWGYJgBKWAgBJQJeGwBDODQNAH1BKnBDKZJN-CjtCmENKRYEgBIQKMQCWNUVQBGOAYIEIBCDCPWDkBWYImBFOLeBmBJEMIIICMVGFIDUeIBERQBSWYEYZO5BBXBDHECILqBFQLWHCRTHDPANIRPHANIFKZLdMXCADEHAPHFHAVEPIFMIYDENALBVPWXCHHJPDVODSHGPDbjBHBHCDEEIKINITaVCHJDPETOLSICJJPFBhE4UfDIKgBIgCOwBHgBMMIAEFEXBfFdEFIKaOmBJGLQMIAeNYIoBCQIQBOFWPgBMQASOOAYJURYHGHYIgBAIBOLKOGAOXIJScYIWFSQSgBKJAPHVEZHFCHDHDFHBXEVKJMGIBIZdHCNOHEZdDMEIDSHCfALJGPLHHIDWHIHBLRFXJXJFHCLMAICIUYDEPCNGNOFSPHJNLxBHPLDFEBICYjBaJcnBAHDDDGZFHHCNYBIJKJBJVFFHCFECQHMHBCJHPNLXFPIFIDBDXAZPLXqVJHUAQEIEPKLGBQEMIEIDSHIHLLMCQEEICIDabGPJPLLXHD3JYDCGKGoTVHEDIEEKDCHEiCDDAEGIFFjzBoCFCGEIDABEkzBjCFEGEEDFhxBmCNKCIIKObJyPNNKCUOHQGICIDDPNJKyGJNQBMEGYCKJRFEFQDJLE4KLDEEIIJJ6YZJUFYCIGISKIDCXLhBJhhBqBPMCMKGWDIHCHDLHBK-LGEIHYpByBAIIGsBvBOXBPJHMzc0BFCDIIIBGNMLQAIIGefGPBH9C-kBUBEQOEIGwBGODITKdCHHEPDPRLHAVKTUFYEIKKYAWHYGOAmBTQGQDONIAQMIAWNYIOBeJMNCLIEAQKMIAEFCVmBLwBS0BHIFUHFFFA1BKfFBBMXLJVMJQbKNAJHBHNHLIKYRSVGPALFDVHDLMCQDGHEHBDXDHJFHQCQVMNxBFPYNOBIGICGJBHDFHAXAVKXFwD73ByDdkBAYIYOMYOYByBTIAKKIAMTOBKCSWQIQAWFYGgBCODgBIQBOHUVkBNOEDKPCBGAIWK2BDmBIQBOFmBtBFDFCbcNKXADfJLFEGQBMHCDFBHKHBHFBHEHQEOVEHBGPBHFHZFrBWRUPEPBFHGPBPDDPEFGFaFEHCVDKPAHHJHDHAHEHMEQFEVCLDPZHBfGCPFXNVFFHADGIgCDIRKzBIPDLJDXGVOLIDOAaICDDHRLXBzDiWFXYRoBEYIQMKQIgBBOFYGkBR2BBICKMICQNDFHABBAHKHAHBBHCFFBPEJOFMWGuBGGICGHAPGBSSQKeHuCBWBWRWAWTIKIAGDDPNVCPDDHFBCDICgBBIJKHCHDR1BLLHBJIGQEWfaFICQXBFFIHAPFFPBNGLMCQBGPEPVZHFXVbVQdCJGAIEEQBCEDQEQFEdCFDCPHLfFNGNQDGHatBCJJJVEXIPOROHMICQEGIBEDPbPHlB0YfVgBDRDDHCDKDoBEEIBEMOMILDXEPIPMIImBIGIBEDEXUNQEQOESMKYCGFVJFTTTPFPAHCNMHBPRfnHKLMCQMWDIXGFBAJLRHBNCPMJQEQMKIAOFmBBWJgBKeBQDiBTFFNCPIdGXFQfDHXRIqMHPMHQCKQCOLCZDDH1MaDECGMSKRAHFFH3CoBJKAIECOJGJHDIhOmBNSCQMBMHAPEHJBFgHCFIIEIFCFHiCDJQEEQCMFANHJ4DtiBoFNGRWEmBCIIKYEIBCCAIPKHOAGKYiBcGAKPHtBHNCFcRKGCIGGIAGBURKOSKQCODOHMPKiBMEIFCVGLKIGSEEIAadGQGGIGYEKJCXEBIAGCEeMIIHCXGHIEMaIEIDEHCPMDIACEIWKQQEEFNPANFNVLHCTOHBRPHCLORNPBHEAQJMHAZXNENOZVHALQTXFCFMTUXCHDFPOHEHBHJJPHNEbQHKJWPAHGFBDHINIEKHLNEHJPPLPDKFQPSCgBICOACDFNAHUPPJgBwWJJMJcRcJALVNJFBTYJH1BJNGVUFQCIEIOKQCaXOXICGWEEIBMZOLOaMKQCYdKVKfE1VgBDGGCGBEmCDKMEDHJGbILSAKICOLDTKmOQPQBIIKOBKJANEHDFFAFlR2BLOSaCDBPLqXlBFGCIIIPYFOEKahBINFPFFkBgCgBNIJKFQEeIWGsBHuBOWIGICEJNbCPGHCNEFeFKFJDfAHFDXHPDjBOJQDIEGQBGEIKKKJNdPPHDevY6BRUJYEeBOGeCmBEIAWGEIAILDzBkBTIGILDJPAbOFKBDFlBBlBEFGJIBIAQKIHRNGgZlBDKGEICMFFJJzR4BHIFYCGMIEPKHGNLJ6BkSbDGIOEeAmBIOEEKDKPBHGNIHOOCIDMPLHIGeGEOFQGeFEfGHKICIAOIIGBGR2BEyBNQNBDHDrBSVCIfLDVGFICOHEFBNVNLNMDYLaPBIXDNhBZJEJWDFDjBJPvC3PyBVSBIUGDeTSdAFHBNDBFADCDICIFKFGHALHANPJHKGQFIXCPHJHKNAHDDHBHGLSNCHAZXPFFGIQFALQFOEQGEGFETGLQIEQAOKMKLAVeDSMWImBLQIGAOFIHGBQGeBcTIKQE0BFSJMPDB5BSVBNnBIJkBNCHLDHAVKSmHINIAIEOfKDICGMCWHoBWSDLHPDHJDFKPCHNLN0GLDIIICeIIOIIBBHJHBFDVFPFDE0GABKECCJetiB-FFEJMIqCXkBHCBIECcPIEIBWpBIBOOBWEIOKYCSHFHPCRFBVDNLJfJGVCdLLHAFEQHMBOIGEVkC2DsBPSDQCcQQWCOHOTDFGPIeGIGBSbIDEYEGMGOAWDQGQBiBPgBQeBECCWIeIGSHAHJFFjBDHCVBVFJHCJKEWJKVALHDHENHHNIFUNINCHFKHMVBFJDHIFAPMJYVEDDAPPPHBTQHLXJRLMLQFEFOCQEOOCGDAFFHKNAHJLEwEUCGGDBHG0FEJKOOICGFALzDwRY_BWdUCGaADOCIGGIWAOJIREDDEHJJtBJDYPENADJGHAFVRHAbKHKDOEQbAHFLPBFEFDjBJNLFFCJMGkBMUTQPEBDANXRdBNEHDLKAIHCFXHNFHHCDICGIOKcQoCBGCIKIKJPzCOP4BGBGHEVFDECIMKmBGOAcPGHSUWEeAcFIFGBIGeCIDQKWEkBJUNIEOJeKqBFEHDDrBCHDFFAFEHBHFBLKAKHACHJdDFJFAHwCdMJFDHBjC2GBDGMOEWIgCGGIEGJIBIIOIuBEcDWAOHQCWAkBJGaQqBMEGFCFDNHxBEfeAQICIPMHCPHBCBIOMICcJMNANBHbPrBDHKFEJNVAXUCcBCPBDFEFAHRRVAVEFGFMEUEINCEPVZlBLVMP3BLL2BhcoCHKBIAOEULSLGXEPBBFBdHDHCPHNCNIHSCOUUWBIBIAIIWAWFULMNaUIAWAMJIAQOeGgBNLDhBARNDNEHEbDHJHHALIFKIyBXEHDPNBLEPDVFDF0KFAQMQCHFNHuJXFKEGMGGFAPHD9BngB8BTGHGTEHGRgBBQIGc1BGBWAeHECHYNAXJDKeUQGkBDGDCNHNCJIGQCGcMEILDFADICKMIAKVODQEDICIOMQMEDHNFVTRPCTIFGXLPAHFVCHCHQIGCIREBDEFCdLHEkNTBQGMCLWsUZNGDGCGBIEOOOOKWBWHcNOLEHFDFCxBcVBHDJNMHAHFFG7asBFQQOIBIFBVJsgBvBJQEEIBSKWABNJHVFIwFHJIEMIEMJAFEHDBI5VoBHIBIGIICCDBNCFImSdBKEKIGQDHDHHEHG_PqBBCEKICMFJFG0XFNGHKYIGDEFct1B-FPSAGUsCDYFGCGIUIGIFEHBNMVgBVKNDDHAFGbOHLDVPhBIHWJkBCIBPJrBCF2BUFGAKUFHLSqBeHIIOGUTGFGPoBIGYlBKIGcEGIEIDCHH1BFVHNiCiQFZgBCqBGMQMYEiBFYEOBWPIbQGEUGEGBGLOBUNGQMKKJCPSIAGOKWBWROTGVFJRgBbYHDHPPBNJHEFKPNNDFEEODINBPRHFNEFKPAHJVCXYDIEODGHCdFLNAXKZIDGMSGIHBFXRxCpNmBNEdAJOCGFIAOEOGEOGOBURCHDFHCAGLINBFFSHGHIAGJOAICCOTeKEIBGEhBcIUeQOBMPGbDTKHQGWBGBONICEOGGGBEDIRKCWQOCOBOHORDJhBUFAfTNCNIfPHABCGOFKVBDFGHENLFNEJKAICGDIJILHMNANDFTPD1BaDAEIMyQTROCIEIOFKKMHCFBDHCFDBNHvOkCZUAMKGKAKNCN",l=0,h=0,c=0;function u(){let d=0,_=0,E;do E=r.indexOf(o[l++]),d|=(E&31)<<_,_+=5;while(E&32);return d}function f(){let d=u();return d>>>1^-(d&1)}t.beginPath();while(l<o.length){let d=u();for(let _=0;_<d;_++)if(h+=f(),c+=f(),_===0)t.moveTo(h/2,c/2);else t.lineTo(h/2,c/2);t.closePath()}let m=t.createLinearGradient(0,60,700,1120);return m.addColorStop(0,"#292442"),m.addColorStop(0.29,"#252242"),m.addColorStop(0.51,"#323059"),m.addColorStop(0.74,"#282751"),m.addColorStop(1,"#202146"),t.fillStyle=m,t.fill("evenodd"),t.strokeStyle="rgba(41,37,81,.36)",t.lineWidth=0.59,t.lineJoin="round",t.stroke(),e}function w1(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.fillStyle="#fffdf8",t.fillRect(0,0,e.width,e.height);let n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function i(s,r){let o=0,l=0,h=0;function c(){let f=0,m,d=0;do m=n.indexOf(r[o++]),f|=(m&31)<<d,d+=5;while(m&32);return f}function u(){let f=c();return f>>>1^-(f&1)}t.beginPath();while(o<r.length){let f=c(),m=[];for(let _=0;_<f;_++)l+=u(),h+=u(),m.push([l/2,h/2]);let d=m[f-1];t.moveTo((d[0]+m[0][0])/2,(d[1]+m[0][1])/2);for(let _=0;_<f;_++){let[E,v]=m[_],[x,p]=m[(_+1)%f];t.quadraticCurveTo(E,v,(E+x)/2,(v+p)/2)}t.closePath()}t.fillStyle=s,t.fill("evenodd")}return i("rgba(51,95,77,.37)","SosB8NXUCkBWcmB2CmBmCQSWOcCOFQVEdFVdhClBjCVdnBZNFWxJmFbYDWKScYGMKkBUgBUmCoBkB-BWiBEoBRSZK1BNvBRjBrBX7BDVlBnBpBnBNsBykBoDzB8Bd8BdmFAkBMYSScEMDURIdGHOBcQOAUHiBfOIMgBWaOKaIiBH8C_CMdDRLHZBNEhBYTADLI_BBpBHdNRNHTBNChBYTDjB7BLLVJYhtBiBNAZSJMFeIScSewBsBqDIKoBWwBCsBDsBXSXM1BDtBJRjBhBhBPhBBhBKbD1B5BhDqZGPIHMVqBFqBK4CFaPHd7BJzBGLBRJXLLNFTCTQTqBAwBI6BeuCBMEGbKTQFCVDpB3DPRPJNAZQHMCqBDMlBUpBcTYTwBDeEcIYSekBWuBBwBVwB1BODwBEiBFUNQXKjCiBQcCsCPuBYwBDUFefIRKFwBgBcCaDiBXqB1BiBNUXAbHPL_CHNTJhBSf0CViBNGHLCPc_CDRRHTETOXgBTwBRmCDGlCBJJHRJrCCjBHXDLJFQyduERSFMN6CBiCMqBUOcGWHKLERF1BInCA1BLZZHfhhCcbKHIFeMSWSUeOMuB0CWYqBcUAoBMcBaJOJOREREtCLvBTjBXTTFTAJCrBiBNEXNPVNJ1BZG8V8FNgBIIMBMRARZjKmBhBUZkBNqBA8BaiCiBoBqBiBiBEoBTgBVWXCRHRTLVCnBUTHNPThBF7BMbmBfERVPkCwfyCXMJkB3CiB7D2CTaJgBAYSgBMGiBDiBPIGDqBLwBCqBUWiBIKKHMFoCQemBkBGMAeLeGcmBa0DE2BKqBUwBuBMGcBQNGRHrBXlBtBvBPjBfdIdiBnCC3CDdJVhBTNATKba1BF3CEJDCvBOhBUJ2BG4BL2BjBQVKbCRFdRpBXhBhBbbJbDKFiDFCdqBCMUEqBDKLBRHRNLoBgpByD1BuBTqBX6CPK3BFLHxCVlDhBxCPNEjBeHSBYKSkBO2BQIBuEoBsCOaASSEYf6CDYGSQQMEcAODaPgBpBMjBBHGnBe7BYlCQrDBhCNTkBjzCoD1BatEiBpBUZWPcAeQWOICGDMbYPYDeOcwBYUSqBI4CD2BHOJSlBJdLRWjBEjBDRPdKPkBPQNKRGXARRXVJMipBmEjCONKBeESOMSGqBLeRMXAdPFsBloBMNSDYKeakBQQ2BgBOMWIIBCGpBqBduBBeGeQYcaoBSUAwBA-BPULUVELCtCHbXXhBRpBNZDGJ2BfKLGRFpBFLXLbA1BWvBEZNbfNJNDa6_BcvBKtBavB0BbyBFYH-CCYIYgBkBmBY4BMwBCcF4ClBiBH2CrCSXIbLjBddNXbfjBb7BlBvBJQbqDLGhBWZiBJwBBiBMSaQaCqBH2BRqBnBKbJdbZ3BbVjpC2D1BeTYTqBHiCE8BMYQQWQcGiBCqCDyCfsBhBKLERB1BjB7BrBjBrBT1BRnBknBkCbKXOdcbsBHYAeKeOKKScYWMoBKuHI6CDUTIXARVhBORGXBXXd9BRjCBjBOlBkBNaNOnBGvBBNBDREPUXkBZERDRPN4BrUChBQ1B2BxBqCfkB9B6BHYDwBFMCkBISSSYOwBCcJUAXgCB2BGSiBkBoBSwBDMHWFwBdqBpBMXCRBnBHjBZrBTRhBRbFbGLJBdLTHhBGX2BrCWNiBAOOEYBqBGKUMUCSHShBDpBT7BfjBhBPjCFMpVgBNOHSFeEMSKcEgBBkBNCPZdlBXZhEwGTGhBkBHqBGkBWgBwBiBwBYIQUQMEcDgDNaHYXEVLdPNTDxCA5CXRREpBBXPN1ByiCOpBWzBsBZiCJMTIbCfULWBYGSyCoBUAcGuBFeVCpBLLFbKjBMRULiBDUEkCcyBgBOKiC0CMeEeBYFMrBSLSDMKSwBYaBcLwBjBMPMXEpBFXfnCrBlCZdrBpBNFtBjBpCVNFxCJHvtB8CpBeHMIMmCTCJPdd2S0DTIPeESUeISJkBASEMKIUCiBROAmBUKOUCaJKRAXFLRRDLGdSdJXHHTBvBOvBVWxMYdqBNkBPKTcrCahBSTgBOUOIaEwBBiBF2BViBdYZELGBSlCHRdjBNDmB4CQXSDMDwBESNYBSIkBYQMAWFiBnBOCCEVyCTwBXkBFYhBiBTOLSASKSsBIaFYNgBjBoB_BcpCU9CAvBHZnBVFJVHXjBPLTDiBnf0BRMPiBNMjCWNBbvBTCRoBSqCwBSyCPoBAWwBKMKGaEWPGpBBhBIFmDRkCF2BCcKUBcNalBfrBhBLxCAlGYNBZTXu6BcnBgBHSAeYe-BuBSYeiCCkBHqBGSKMOEaAcHQTMpBF7BP9BH9BtBvB9BtBnBL4ErGiGTI3BiBPeHeHMNQjCsBNMJQFSAYUkBQUOoBNCNDZX9BlB1BAbKZcLaJI9CeZQnBkB_BQnBiBbL9BALKbgBpCINGRSPkBAiCBGLILHALNXXzCXRhBDPHJLVnCdnBXF3BAZGTKNATPNpBTZxCLbUBYIaacW4CSyDIYUeBMMQWU0BQqCHiBLiBXOFOCOMGeKYgB0BoBqBeUYEqBDaXIRMNOHOGwBsBOCiBDiBlBGRGvDBzCCpBIAyBqBmB0BwC-DyBgDsBkBeGcBYbDvBVvBLLLjBUVwBjBWpBCRDjBRpBDdVdPnBEPcB2BoBUS2BcqBO2BBUJYXIbEpBSjBAXFXLXRRILeGGGiBKwBD2BEOFcbYpBEbFdZjBDLPLDLlC1BnBRJcuEJIIGCSUUYCALJVNLNzoBmKFCbiBJYFwBCeGMeIMFWZORCRFpBI0WpBC2BWiCMSSEQPAXb7B"),i("rgba(23,66,53,.89)","RusBiORODYISakBgBoCkBgCQQaMcHITBjBhBlCZtBpB3BNFLLZxJgFVOHMBQKScSKMMwBQeIeSkBmBe2BSUEODgBRKLIpBJvBTpBtBXpBEND1BtCZPyBykBqD3B2BNYTyBHcNwDAkBISWWUBIHO7BQ7DCHOFGOAwDCSaQOBUNgBvBQBEgBSwBUUaKUBmBbMRqBpBQdDLHFTBNGvBkBNBLTMxCDpBJXLLTBvBiBTAPNTvBPRJJY3tBcbSDeGMaSWe8BiEiBW-BAiBDoBbQxBBtBLdVXZNbDNBnBQNATPTbbXbJrB0aWPGPSNqBC8BEoBIYFkBRATJhBxBRhEPNRCNMRqBEsCQ2BQqBiBkBUMOEwBDUFWPiBcaGqBHMHWZIvBDRLRNDZCHILEHAFJHLHXJvDPjBe6GKbad2BPsCEqBgB2BmBMiBBOH0BjCeFOHKJERPnBHnCDNNHNENSLqBtB4CPQNHFNBtBKjBSjBCRFRGrd6DNUGMIEEJARP-zBALMNkBJyDGkBGSSKUCUJITJhCIpBC7BHXNHenhCUbMDGBSGSiBYMSQOkBgCKYcecSiBAiBMaBcRMPInCVtCLRNLTFTBZOjBcLAZPNXPLtBXfsXGPSCkBDSjCkBVSNST8BEoBSqBmBaUB-BVajBcZUAiBGqBHUTMdCRDRRNLAhBeVFLPNdRhCLXXPM3B4ETUJSDeEKKMOBOJObGdBRRFZlKyCpBoBNgBD2BEeiB8BiBkBeWaEuBXqBfAXNLNDNEhBWLAXJhBhCHvBIdkBjBALBFJBwC8fuCPOASLWvBK1BYhBaZOrBkBXiBHYCSKSIIWCODiBdGBKIAwBDkBLeAkBMQOEOAaJKCBiBXiCASekBmBeAqBRkBOYcO6DEoBIuBUeiBaUcBOVJpBrB5BXRbvBdRCFFFmBhCOnBGtCBdHRRPLFbKTcNC3CFpBChBMFLG9BOpBOJUB2BEaDqBPcTUVKdHvBjB9BhBZZJVDNZmCHOFYXeGMMG2BCUFULETJThBbNDkB8pBwEhBSbsBLMZgDPSZETD1HvCvBJTGbWFOBYUSeIwBGsDiBoEWUIMKEqBfoCHkBISKKgBCeNUXQbIdCvBoBnCc7DInCFdlB9yC4C9BiBvBG7BSdEjBSXSTcCeGOUESSFMnBcNUBeQYiBSeYgBGgEPOFMNEXFXXLDLmBdEpBZzBQLwBXQRIXARJPVJN8oByD9BOZQFMEqBWWiBIiBHaNaZEpBFVXDU3nBgBPGHSAMMegBqBkCoBWG2BJwBPaTGRFjBPRRDNC1BWvBCjBPfnBcm_Bc3BUtBiBnB2BTwBG6BHSCqBamB2BiBiBG2BC2BR-BbiBHMHajBsBhBMNGPLpBhBdZlBfbjBVHHvBVTDQhB0CTIxBwBXsCASKYQQcMqCJkCXcXOnBAXFLbf3BdUx8B8BTGhBQXWTcHMDeESKSciBwBU2BAqCVWTIdBhCFPjBdZLhBHTzNsC1BWbgBPaJwBEoCIYYcsBQ4BAuBDqCbyBpBIXDvBVpBxBtBbN9BTIkMOVGDMGGUCSHEFAHnBmHyBNCdWtBwBhCgD3BgCJYIYJSPMFeESgBeaKcB2BduBrBMXEdBRTjBCXGRIDkB1BediBHcIOaD0BKSOGOAUPGTDpBT7BPRnBXqBsQHbOvBuBTiBHcCSOeoBqB2BUiBE4CA2EIoBBcNIRAXHJfRBFALUHSPCXLTvBT1BDpBGTKbcZqBNGnBE3BDTJDNEXgBdaRIRDLNNTBNzoBWNMNeAkBIOwBKiBDoBNIRNZVRnBXTBYzDgHVSReHeGkBqBsBqCoBOWUK8DNQHYRGJFZNPNH3CBnBFhCZLLBLIpBBRNJ5B-iCWXMvBqBRYTwBNSZKTFNEZSHIDYGSSMmCUiBCaFIEaPCJBXLLDLAPQvBiBdOBcAoBK2BWkCuBqCgDKwBBqBNSFBHKLERSEMUMOCiBDUJUbSHSXGdBXlB5CVfXZPdvBpB1BhB3BPnBRWvtBgBVGTMAYYeAMzCUNQRoBAwBEScgBiBSoBBiBNwBbqBnBKTAzBNvBJTfhBauPuERGJYOeUYBYLeESEGUEiBTOBOCwBeGCUNGNZpBDXCLUdHXXHTOZGpBZG_TOHMQGQFELFDU4GWLMVwBpBwBRIjCQTMPSBMEKUMUEiBBsCRqBXiBpBOjBEdFXbbgBgDCVUAuCNkBEeMIUCOJWdSLUGISrB2DnBuCfiBTOHKCaaKaAWJqBpB2B_CapDEdApBDLhBXnBRHdTVNDpBnfwBNGHIFYNS1BaTETBNLFVNNHCNYAMUiCWMUCsCPoBBKICMUkBOMQEOFGJClCMLyCPsDJoBCcKcBQHUjBfjBlBNjCCrGaNFNPUw6BkBPIFYPYAMmBkBwBiBqB6CHoCCMKMiBGUJONMjBL5CTtCNbxCjChBJ5CxGiG3BgBPeDSPYnCwBTQDSPMAe6BmDCMFINCNDjCxBZJNPNFZCrBUPSPcNItBOhBWpBSZchBCVIbOLMFSIY-B2ByCiEUYe8BmB8BgBWaIUFOLCjBFXd1BLpBGNiBReZUdEXX5CbpBBRLPALIRKHcBUUsC2B8BcoBCcFcXKhBCjBSvBDRNZZXFbDFCJqBG0BWkBIwBTiBMcPMZIFIXDhBjB1BhDtCZDVGQOyCJSGMekBBGSOUmBGBIIGAUJKTALThBVRjBNpC1tBuFVSAYOYKGOSiB4FIYQeYSFMCSGGqBQ2BAkCRgBVQTODUeGeWwBiBuB2BsBgCHKFWjBAFUNUGoBqBOIcBOFOPILIdI9CFvBClDPRRJvBETMNeHGZDTGVDLCNKXsBBSGkBDSJYNBNJTdXlDJL1BJPHVlCjB1BND3BEnBUhBBPdRvBFFbLN2EgFNCPKdwBJ6CESMIiBCaJevBCRHvBPpBM4WHJIAYcsDWeOCSBQNEPLpBd1BlBrB"),i("rgba(6,36,24,.59)","SusBuONOAM6BiCO2BSeEQcgBcAKZFVRjBZpBhBjBAPFBHXbVJxJkFNSAMIMUMiBCINBXZRcUkCEKHSEYSeCSMYckBOKWCUFiBAAGOGMHKVCdPvBPNTPTHHEFBFINATNJRLHMlKkCRSAMKScIcDGKEHKBEDDTvBflB8sBUHOSeGeIsCFYGGAGSGaVOhBONIBDDKFYcCOIAEfKDOdLRBXHEFLHYFFHSTBTIFSJDDRPFLvBJRJDhB9SaNOFkBEmCMkBCkBWYWBGKaELKJCCGMGQAMLRFaNUDIFGRBRLPLBJGXmBNCBJLLT7BAbNnCCLEwQFFMAIMNY7VEHaLMDYGoBEUIAKuBQSUkBMMyBIWFKHALDLTJpBDLJT1BNxCJFHXGLF0LANGHeOBEDiBndNTMNCTJFGNDTUHSCMkBmCQYOIICOLGCKdLRAnBqBhBKEGMDWEYJkBWYcLMXBzBRXHABRPFAHpBJFoHKHEAEMAAFLweKNmBDuBJYEkBKSGCKHGXI1BArCNpKAJMAMFMAQDGDSCMOMCSULLFGxCJoEWJeEMMKWDIFCLDJHJHjCOBYLGWIOTARNEPgROhBWNUfSDMGGBGKGFGICGTIE6BzBKXBFR8DBHEDQLMJqEOWMEOBIXBRPXFXERIFIXEXHZInhCCVGDSGM2BcULARbXvB0XCTMBeEYFSJHNAPIJSAGGCOAUJaUESReNoBfgBNEFKHCDGMKOCMHOCQLCFQLOXcXaHUMiBAiBROZFdNBTQNSTMNCNPP7BHFJrBJbG0SHNUNBAOICWTnB1lBOVQTeNETHTAFEBGEGHSEeGGIcWUUMOAMDINKFHRDdIAIFGCGKB2BGKSOUDSTEnCPfNDbGCLUPIBBLTPR2OsCNKFOJqBDGCWFGCGIEOHDXERIFALWREXFDR5JoFNOCuCGMIGESIGOBChBHFJXHjBNFBFGHQDBJ7BmiBeLKCGsBgBgBiBAqBRQZIpBEZAlBJDRWdKXDJTB9BWhBiBNATKhBebiBHSCSGOWEULiBjBOBIIIYBqBGSDSJKNaDSESOKOAOHQTItCW9BOLqBDiBG8BLgBRGLOJGRDLGFFXJLBXHLZfO9f6CZcNEFGLADQEGMEMNWBqBVELBLRFe6mC6EBGVSFSNGN2BEMHShBcI2BAUCKKGASjBYZqBBSEKUOeLYZKnBHLApBedQXKXchEDZNLpB5xCsBNGpBiB1BExCUhCsBFQIYYKSDBGIMAMJO1BkBHQCSGIGEqBAIkBgBOyCHkBFGFMXNRdRBLMXiBHKPCdbjBCVcVmBHcdCXDFNLc8iCMPSFSEMSIcIiBFoBGcSwBIaMwBAWLHBhBZhBHHGFCFLNANFNEFFNENFTVpBTTBjC_XIHETiBOqBB6BBSPYjCmB9BDTPJRDdEdKLUNoDZHXhBLhBBbGhBMFINYDuBPqBAYUgBwBOOOASJYCGQMHKHNJQJGDSKIWImDCuBI4BWkBoBKMOEOHCHHlBvB3BnBXVhBNJnBJDLELOHiBnBUjBEREnBHDBHWvBBRDJNJSpqB-DNMAWcoB2BoBqBMuBAaFoBXDjBFJVDtBOpBEvBDNLPjBJH2B--BsBbMBGLGPSDQHDHMDQNGFSJIBMEKJOKkBIBCJSXCjBSXOFIFELkBXiBHoBGiBMKOYEKICMUeGYFeAiBJOMFIKCF6BhBKRFdvBjBNdjBfLDVTpBLFFHEFDFGVFYv7ByENERUdQVeBkBKUWSWKEIcKoBAiBLOLiBJOZCLRdCLTXNJFLbLhBDMI2BbOPMBGMYuBCIGGAiBZARNJZJWtNU1BYXeTqBAeIYDYQqBSUUKoBA2CNYJILcRgBdCLHhCHLTLbd7BXLgqCKNMHDZIPKAGSAMJUFOEELH_HEDCASEEMAEDBLOpkCQLEVWNeJqBQSeM2BI2BLOHMRBLZpBtBfyBwmBFbQTcfeHiBCaMMMcOUUEOIqBGkCC-CI-BBOEuBJGJCRFLjBR3BVKDCNEBiBCiBFIFELHRXP1BCrBOAGDCHDHIASLMNEDOVQtDEhBLHNCpBUVsBZKLFTMmeANKZEHDHQIBiBIuBLJFMBEJDD1BtzBIhBWbc9B0Cf0BHCXiBDSCMGEcCSLICODEIXSzB2BFYGMKGcAiBRoBlBKPM1BNRVLGFCROPGP2BpCiBbGNIDaECGAFOBECHGKKOEIHBLNKDDIFAFPTbJFEhBHIyDsCLeHkBIQMGOFIPFjBDmVCAGSBgB1yB8DNYESHYASQqBwBgBOKqBGiBc0BFQLDPEHGBOEOSMCONALFJbLnBGHJFB_CP7BjBCPSdAXNJNBsB0jC4BJKAMEEiBDGGID4CciBUGKqBSMacOOkBgBkBQ0DOFWZMNALPbCRFRNVPBEFBXPFZTNjBLFHIZFEPKFCFJCTZVL7BTTCHFtBMbBFnkCAHICUIBCXfyYBXOASWYKGISbYjBBFIIWMOkBKAMHMVSlBMDGBMISIIiBFkCf2B7BAjBJVRXBRJFDRVXNFJtD2DHGFMIaITGBOECHARTunBBTOHYGMKGaKcAODAFGBiBCKLPRHKNAPJDLJFXHerUmBNCLWMYeSCGFYRkBGQMCOFqBhBGAGKWOUGCHPjBHFMdMLBFEFDHNBhBWTALFPdNJMhIiBNCNKAwBGSF2BIEGAQPWjBDhCFLUvEQLMXsBDMMMnBY9CIbWASOIUEaB4BPoBPcRSZUvBHRNLAFmBpbYRGR2BhCiBhBAFEPQISOAWF-CJWUMgBOKOBGJBzBQZcC8BLyCFcFiBDoBSUAOHOXAFbXTFTKhBP5DIbENIjCGLHHNGrGqBHICGGEGDCFS8mBDFESYAGLIBKZkBVmCf4BJcxBwBGKaEcJYb0BzCapDFhCdmbQFIESKIGACKjBCBIQKUWGAIWBSQSMEGPIAAIAHMFLLAXNbNHBPJFALLFHNS1H0FVGIMIEOCaYcSeGgBwBGEOCAdHDFNLLRLLXjCfJyJCDGbGJMLqBIUUCcPIdpBvN0BpBObSGuBEIMBAGVGLeOeaeKGASaMCdILHFARLFARNFDJHBARDFERQPoBTUMIIUEcSOEEPDbbRBFZHTIBFLHzDhqBgFNKBWWYYMEwBKQGwBIYCkBWwBUGODS7CWRGRONOHUAOKOeKkBEqBDeZ8BIFCMMEUHOJcnBMdDLGAMMIkBOSAMOYEcKe8BiCOIaGiBLCHIFTLERLFEFOFUEWDGGcCWQYiBIAOIGFUFHpBCPIHGUKfDFEFFJQJGTAXJXBdEXLnBbAFFFENDHCHIHkBJOhBRTahBFLIJeGSBMP6BNKHBhBXVdLvBAdJjBdJhBMPBPnCDFALZjBLJbB_CqBLJTdFXRvBnBRtBkgBMLCNIboBREFGCGZGaGHGIGBGLGEMFKYuB4BqCM4BOCURGVAFRXARJRCFNLCFTRBFPFRXBPJFAFGDOAGGGDIJGBuBnBGLALFFSyBQVIGSqBmBwBcWQMIcFGGYNDLZfNAzBTBHLDAFjBVxB5K0DpBOJQASmBiBUKEHGABMIGgBiCMMCMUYESiBiBKcUgBiBeUEUMGJBdJDXfEHHBHECPGKIAAFNLNdlBbAFKFALVdXRANfPOFXLFTTFBPHLCRK3TyFTMNFTEFECMKAUHiBDCL"),e}function I1(){let e=document.createElement("canvas");e.width=1024,e.height=1408;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,900,1408);n.addColorStop(0,"#fffdf9"),n.addColorStop(0.55,"#fffefb"),n.addColorStop(1,"#faf7ef"),t.fillStyle=n,t.fillRect(0,0,1024,1408);function i(u,f,m,d,_,E,v){t.save(),t.fillStyle=v,t.font=(E?"bold ":"")+_+"px Arial, Helvetica, sans-serif",t.translate(f,m),t.scale(d/t.measureText(u).width,1),t.fillText(u,0,0),t.restore()}let s=t.createLinearGradient(40,0,246,0);s.addColorStop(0,"#d9ddbd"),s.addColorStop(0.54,"#ebecda"),s.addColorStop(1,"rgba(248,248,243,0)");let r=["Wed","Thur","Fri","Sat","Sun","Mon","Tue"],o=[106,109,83,101,108,108,99];for(let u=0;u<20;u++){let f=u%7,m=f===3||f===4,d=16+u*64;if(m)t.fillStyle=s,t.fillRect(40,d,206,64);t.fillStyle="#686755",t.fillRect(40,d,944,1.7),i(u+12+" "+r[f],u===7?49:44,d+47,o[f],m?37:38,m,m?"#505522":"#262521")}i("Battle of the Boyne (NI)",714,71,267,23,!1,"#373630"),i("Islamic New Year (Muharram) begins at sunset",613,456,369,23,!1,"#373630");let l=t.createLinearGradient(0,1296,1000,1408);l.addColorStop(0,"#5a5f2c"),l.addColorStop(0.4,"#616635"),l.addColorStop(1,"#595d2c"),t.fillStyle=l,t.fillRect(0,1296,1024,112),i("July",389,1372,112,61,!0,"#fffffb"),i("2023",516,1372,124,60,!1,"#eeeedf");let h="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function c(u,f){let m=0,d=0,_=0;function E(){let x=0,p=0,S;do S=h.indexOf(u[m++]),x|=(S&31)<<p,p+=5;while(S>=32);return x}function v(){let x=E();return x>>>1^-(x&1)}t.beginPath();while(m<u.length){let x=E();for(let p=0;p<x;p++)if(d+=v(),_+=v(),p===0)t.moveTo(d*0.5,_*0.5);else t.lineTo(d*0.5,_*0.5);t.closePath()}t.fillStyle=f,t.fill("evenodd")}return c("rC-WqGAOGYIIKESBQFKCOMICWJuBIIASHgBGaFOGWHOKaCOGMBCDBHRHHhBDDHFNCHGAIEEGMRMPTAHJDGHDFNBDIEEBENGECEKXEFDALJHRICONAHJfMDFCHHDEDADDDLANEDECEJGAGEDGGNQDFXFFHFHCPuBwLJDAGeMUMGaCSHWBGEASGMEIGCIBEDAJDPCHIASFOGMFSISFGGIAIBCDFTLHVADDjCBQJdAJCJKAMLINAHFBFDHRCHFDLgBsLJBACaGaKIIBCDANEJEGGAGGDMCWGMKKEAEBEHFVGHGAMNCDDLJHNBVEHIDBFLBPHhJgBDMKGMBCDFHJFViMAHCDEAECEOIOGeAUKMAKFKPBFHDHAFGAEFCbHdBFHH3HKHGEGOCMFADFDHgFDFEIIEBGIAJEHI7MiBDGKWKGEBCJDPJHI6RCFEBEGIOAIHADFDHPUJKBOMIKDENDNjDyMgCDCJMAGKICSDIFEJCPJHADGPEFEAGDAlBNNLGDAFJBFEAMOWAKXEHAJHHADEAORGDBBNDDJAFGCSBEDCJBHHFVLNLBRIBIJMDMEaIIMEIBQLADBFJGNABHAjBKDGAGEAIIOCOUIuBFMHEHSCgBLIAECEeKIGHAREHOBSEKAIFEFIDWPIAOIKASDSNEDFDdMJDHLCHBHUNJnHmBHGEGICOBOFGDDDLAFyDWDCBIGCGFEtBAEGIBDDkBsSMBGISDMKOBEGWIOKGEAEBLRFVBDCFMBYQKMFEJCDCEGQEKDEJDLJJbHBDWNNAPGNJAHDHJFI8LAFGAIKMKCCFBHFHiB9UOGyBGMIKGAMBUKIBEFcAIJOIOFOIIDCDDLVJFCBITFNCEEBEFDDHTDPEFOFEJHJnBBNHBYuPCBGaKEEAIEWBGNCXLDCAECIcKOBOGEACFFRARNLGHWFBDJFvBoPF3BQNIDIIOGSAIDKDFNBdAQAIFECGJBDLHLGHIDICEDCDKJGCEuBAOFIFUMIBUEMCaHEDBDHFZERRDDJCFLBNEFeFaHCDADIp0BoBDECEMIIACDFLJBQiKFDEAEUwBQEIJEBcKMBBDdPRCJBHJAVHF4B2DDJIBIQ-BFGNEQEEEESAKIOIGGDCFHdJLKFJHADKDYCNGFEAEwBAQECFXADBDRCBSEEHJLDACNUNADLBZMCIOOREFKTGDBHLANENDBJEJJOAEBCFHFgB4YRHMDQEWEIOQaKCICSDGSIQJFDJRCHDDGFAHGCAFJFALHFFBDIBIHOPHDHBRGbDD9Bx-B4BHEBEDeEGDEMECCDGGYKEOFSMgBIWHKAWGcAEIOISAGDBFdLBRGNBFILVHEFFBAFHHNGFGCKOEHEGCGMFIHAFKFEHCHHRAHFEJFAJADONEnBLGDDDBDKFJDElBHF_BoZRFGAIIeIKFEBEKIDCHCLBCFIDDA_BDNGHHJADCDGGGBCRBPEMIDGRBNFJGRDDCDGTAFECGKC2BFSEYJkBBSDOAOBAFPDCDIBEAIKQEcCOEEBEDBJONHAJELFCJFLBbDDnB6eXFGOOBMJCHACFGDDNDBHIBMCGBECEKKIESDGGKcBEHDBDHBAKCEDGgBEQFHDJZOPJFAEDAJDHVFDDNJ9IMBICIWMIAIDADRFNNbl1BuBNIDGNCXMPEKETUFIHUAKCEGAIFIVYhBKDSAGEDICEOLKFFHQRBDHDQwULtBOHGBECEHGAESGIFDJIFKDOBeJGFNBX2CATOEKFIjBCDEEEgBBWGAENEGGGBEHEBgBHADNALDKDEJCHJJI2BEISBMKIICIBJhBHFlB4JFDGEIDSFEJADDCHHFFCFEEIDENEFBBJFDJADEEKBEFAHBdTNADGSIFOOISBSCoBH8BAEDBDLZCJGqNNDCBIMGCBBJzB6XVCGOMHGVBDKDCLFLJNBDABEQGCCAGJCXRJAHITHHSMIGI8BAKIDEEEBKEMWCCBDHNNALKAEDKGIAODEFEBIAEFPRADIDSBEDFFJDbBO38B2BnBINKTAQAECCIICOBGBQNOBKFBDK8XTLGBGCEECSLOICDADHHElOSAKOJDBS4NGREBEeOBEIEASEKIEEBEBAJHRKDNFGLFHNDLpWWDENCMEBEEGODCFKBmBDcDFoCBBAAEOEBDEyxBpBBCECEBEntBkBHGICKBoBrYSJMAGGELAHDJCHBDDPUNABRTCHKGKOEEEYAIGGBKNEAcIIGIAUBUHBHjBCBDCJDDJGBFEBICGBAFDBEDf2JHHGGOOOAEFGGEOEKHEAYGIBGFCFDRBDFCDDHABCGOACFCDFNCBACMNAHPBRHFY6tBhBBCIGaAUEUQBEMOESFoBHURQAGECKASNMXEjBJhBGDNHNRPHVDFuOHDGGEKDDHTh5BwBFGBUJCDFDCEGBIOGCSMUECKAGDEHJFNXAHIdUqCHBCBMHKNAFILEJBDCAIIGOBcPOMICKDEBLJFJALHoINDCCGICEAGHFDP7HMBMAKMESAQPDHHBBCEEHELEFBDFEDF9KKHMMCKLHAF6HHBICCaDLHGkYADAIGEAEFDBP4CAFGJcBYIkBGOGGKCCDADP1BKdANEFDD7DqDCFCBIEGOIQeBOBGJALHJBDDMZAFFDDATsBLMRKAESCMFGJEBWKoBEADHJBFGDAHCIKECKIIICOFYCIBEAKIGDBJCDUFYMKBIFSCODOGIFAPYOmBGKKCYEGGEEAEDJjBJNIJBJBDJHTCDGGEHKHEJFFFFTJFDABGIODKNFDADMHEHDBNJDHYDEJDBDDXHJIFBDPFDGCOIaBETENHFJJAGYBGJCJDDLFDJCBCAKFAFNEJBJLFFCAEDEJTPRHmDC1BIFEKIUBaFKFZtzBmCvBQzC2BGGIAsBbMBFODcEYFITELIDECCICUFSBMFAhBEtBBJKJsBTCDJuEEHGAGCKGIMIOBAJPZGi0BnBAEKEGAEDFDdlvB-BJCFIIKFIBUIwBPSRMLEAEUCIBBJOHICKGDEEGEEEDHJONJFANIVGLCNFb3CqDRJEDIISHOAeCOKaMIUBSEYHICOBUJSAKPEBIGEKIEIAODKGICODOHOEKHOKOAMFIHdBNRHDBDCTFbDFDAFGBOGwBFKLKPABDEZHFJIASDMJFHNTFLGBGFBDHHAFECGBILKJCFFGNAFDDDALKAURGDFMXFHNIBUFEHEDAFDDhBBfDJGXWkpBTDGIUDKGkCGUGGGAGFJNBxBCJEDgBBGFLFXCLDDDEFBJBDHpGGBCCGGEIAIDHHuB1SiBFEBGEqBDCTVJBLEfSBEHUEOBEIGKDCdKJSLKCEEBEFKNGAEgBKKAKHGBAFQNKEEYKEuBNUPADFBbMDBBHHFNCTFNADBDhBjC9feJEHKHUIIBGMGIDGHKDECAIOEYPAOEEEBQNECAGIGKCcHOCYBIFGJDJKBKCIKAINQCCOBMJEJANDHNFVDNIDUJEHCBJETHDJEDGBODKJEJAFDADLJNBRJDCHGBOJCHFENHLHDVqMHJGBKTUCEQBCIAELGJDJEGEMEKCcJIFHNJJDJMNFDmBw2BlBHaEGICEFALCFKKEEFKHEBIUIEGCOJCNHJABCCGUIEGFCZLAGIKKGKAIFSEDTGFDNJTCJDPNLHCdjZWHGGIIAGCEEDGDCJLFCHKREHFCDDDXFFGBECUCEKEqBHSFGAIEKAKJDNLNWyCFPSAKCKMMOAIGDKGUFKOIKAQHVJATFJMXAFFHBJHHJBgBmSH1BQJGCEOKAaBOFFFMLAHJFDFEAKSMKCQJAJEDUOOASFEFFDVEHDDDJhBCFoBJMFDHb7bUFGDUQaOCOHSEUBIBGFLTNNBEIUAGNAHFGNNFFGCODGDEHAFDCdDDK8IBDGBOIGEABFMJCDDHJAE1tBkBHGCGEBViwBpBDIMIDKHGJAFDMJCFDDLBHGBKCQKIKAODKFIJFNFHyBWDDQIOKMKCIAKFSEIBGJSMmBDKECGIYBKEGMESFFANNJhBPNAJFJHFFBNCFMEGIFKAGIJIXFNJDABEBONHFLFDBCEODINEJFDJCNHDL0HDDCKKDOAGSUKEEBEHFNZdjB2MJHGDKEUGaBIHCCEMGEECQDEAGKUGEGDBPEDLZEREBOCQOGAAFJTbCHFBHHHDNCFKCEFFJSiHFHUGuBKQKEKBMHCFDFDAHIDAHFFPBhBIFADFFS4DBPIRATIMGGIIeOQGCKBRZDNAJOHSBEFFJFBmB4BAAQMiBCSDIFFHCNFFJCNHJFDDEFSDCDGAOEGKGODcEEBEFQGEBGNecOEODADFFVFXbNFTlBMAAFFDVnFQDGBKQkBeQOBEDALDAHEJBHFHLFBBJDFCBKCEDDJHDGnvBsBLQCCOAEDADG0nBfDEASIIIRHJDjmBcFGGAeyaVBGMICGDEDEDDHPDEBICKIIUKEGDGPEIGEYEGKCIHEJBJEJJJCJFDATDJLJcmMCDGDAEUGIOIKBEFIAIFQMIFALEAUIOBIFFDRBVNDCDKNJFADENHDEJFN_-BkCFGEKSYSIKAGDCHFjBDBHEBSFIFqYpBBC0CBHBDCEqXSDCIECDezEwBNEFIAKKYGEAhBKDQIIQCKFQJKHALNDECQAeEKIEGDFPCJOFOJIPCNDPLPPLqBnnBYPQBGAERKFKBKCGGBQRITGDIEHcNQAEKKCUDGJEDDCFLBLEFEAGCEBEGGKCYBKEAGCAAFKrBFPAJMTENFXHD1B0THLGAOIKUKCoBGaIGIBGFEBiBMYAYKOBIFGBKMEAGBERYSKCODKIEBEJDJJJFBHCBKDCHBLNHDFEDMDDJRFBDCDOFKHEJDFDBJBPbrBfXXLRBdjfeHGBKIEAGDETKFGEGUFIEDKIoBIMKCIFADHNFjBLHSNcJIHFFrBQFDEDCJDFI8eRFIBECCeGUDFFTHH-CBAGGEICGBCDHHjB9dUFIBUIiBEGGcEEKDCDBFCDSFKEKQICKFCBBDFDFJFFJDNEDBBBQTADDDDAFCLWAEFAH5BDFqCgOMDQCsBKaKGKAYRYIYDSGUFOIcGODUJIBKHGBSMKCYHEFBFBAXEJBJJRALhBLFJGMOGeVQLABFFdDDFADANODGAKFKNJDdEDOFGDBFHBbGHIDECGKEAOFINCLDFJIdHDJCJMAGEKBOLMHCDBFnBAjBJBJ2ZNBCAGEEIEIDADDFJBNrNSDIGoBECKAICUKKCKBCJAPRdPHUgWDDCAOG0BEEGGGBCDAREBQEJKGGOAIPBFHFfHDDDZjBvqBWJKAOEkBJKTILCWGUHGCBOEKFKGECQIGIFAPCDHJCNDJGDEAKKEAEHHRDDNEJFGJBXGPDDkB2cJBGKKDKCENGEKBIXKFBDJJFHGBKHAHFFLJBDECMOOOEOBgBAKBOJKBEDDTEJDLYBGBCFLFNCPpwBcFGBOKUKAUTYGEBCDBFZNJGFKHPDBX6HBLGJUAGEEBEAGOKSAUJSKSAQFGFCNAFPLTAXSNNNABDEFIoLKDEGKAGGAGPADJDKxLMJGCGKIGAUHADFCHDFFK0BAJGBEKKGCOFCFBDCFDDciwBRDEAQBEPGNABGCCKEKAOHEAYGGBGJgBEGDADDDRATNFCCSJCDDBDALJHUrlBcNAHEAKFKIMKEKBSNKDOGOFQCOBKHFDpBFNHXIFDE-IFFIGEIDXkULHICKGIKEOBGHEAUIMNeIOBADFFhBHHEDITLFADKNGDBFLF3iBYDGIAKFFBI0uBEAGGIEAGBBFDFFBIzHkEDECGIEGCCFBFHDJ3tBcLEBGCGQGKCMDAFLDkB8YVBSEaKuBIMGAEDENaMIBKFUIOAOLOBKNIWICEDCTNRJEDKNLFBhBGHIAKHKPDNJPCDBBFJzBHNgBojBLDCEQBGTFFGIIaGGGEQCsBIMGEEAMNKDcSOAKEGLAJFFRjBRRXHBFIFFDRAHMLNHLPpzBUFEAKEQIEOHSAQDMJDDDAhBEJEDBBJfkEDHGCQHQGKAUCMDOIIKCcFQHGFBFFFNBHPELBDDDFEBKBELDBDGLQBSNDDRAJJHqnBRFICEGIABOFFJN7-BaHIBKGQICYLGECDBFFAJJHAFH3BuaDDCGkBCwBEGGAOJiBQKCKBSLQMOCcJKLQMKASDKHCFBATGNDLTDDNODvBDDJDJEIQEkBBQFGHAJFALMJCDFFPIHKFADHJDRGFEAIJCNFNBBBENFfDPgCuTHDGMaDMMKCEPSDBFDIPCFBBFALIDUFCTRDAJSFFJPDDFCDKRIHDCLFFDATBNCHICEBEFCTXJCBGYceQKBOJYASFMMKCEJBDGDaQOBUCSHEFEBWKIBOJADTCNFRdHZJFKhnBUBGCGKMKAKHBFHBFJHBnB6sBFFEKWBQPGLUBQCKIEKCIDKJUIOJYAEDEHKIGCEBCHDJPLDBFEAKFIJBBFCJHJFAFKGKDQHADDH5BFLuBiHEIOFQEQAETIFAFFADCLBDJFHGAQDGHBLHFBDEDBLHLYJDJNFBDIQWGEKAGDCJQKIJQGUAOGUBOHIPDfSHEBAFFDNENBO2KDAIGcAUEKEBEHOBaOGCEDATJTLJgBpJIFIEQKOMEMHEHWMOFCLUIKCOFMLBDHDLKJCPPFEBMDCJIHHFPDBDAHSHIDAHFFPGhZMLGCGKBIDBDI0DGHIEIEEGBIJAFDBF7RSBAGEEDDDG2EELEEKOCKFDFJkXNHGBGBKCGECOFEHBLnC8ULBMKGEGCQEEGACJEDKCIFEAWGSsBKKCJDZELAJGHMIGMGEEDQGILQKiBEODEJEBSQGNcUSFSLAFFDVOFAZRFCDGDDRVDGCQRIFBLPNCJBHQDApBXNEDGBQDAALCPDHFBJUFALRDEDMHEJBRPRvpCwEtCoBZQNOIEEBSLyBbgBPEARWBGCCGBIFYlBBDRlC4BJIDUAgBImBDCFAXFDCFGIIuBGIDCDHPDvBEpBToIDBCHWIUAsBKUIGKCGBEFRPHZCPGLaJJBTADFDRwBkSBAIIGAQMqBGmBGIEBIPIDIEMMOEQJYBUNGEAKEEGBKREAUYGAGBAFZdFBJIDBJPDBJQFBDHFDJAHGFKCWDCNBJJNHPEDBVvCFF8D7NOJCJIJMDKAWCKIKBMVQGCWHEAOQOGGKAKJQIGEMECIDMPHJBLDDELONGCGIIEUDULGCOMEAUFGAOKUDUAICAGGGQCUJYHQIEBKNGBOGIDEDBFHDJLFAJSDEHFBJFADQPGHFCLDJHFZKNSFCFBBFBJDDFADEBGAKDEFBFHBPDJEJDFDBFAHICQEKBKHGDAJHDFArBHFFCFKDQGKAKDINKJAJFDLFDDCVeDFDZDFHGDMJBCNQRGZALDNDFIyBBHGGIKEKFAFDBJFgBydCJGAKDEBICKGOcYGKAMDGJGJBFJKPCHFBJEFKBQIQQGWFKJAVRfAFGDKRFPFHJDJngBSJIBEBQGcGBEHMrBDDmBqVBHGBGEWBEGQDEJDDCFCDIAQEKKGKBGDEJEDGCOUKEUDQLOEEFAJHJCLHHhBMJOFADBNjBGFBFAJDHJgKFNGKcKGIBCJBFCPFFc-CKLMAGICOHMGCELQAGKGCGAEDQHERDBGQMKCEAEJMNBFCFBJFPGFAJLNF1cKHIIGIFAD3BjTONKCKEAKFGAISHKDEDAHVFADSCKEGOIGAQHEAGEIAcLEIECQPGAEGKCYFUCaFIFHDhBCATDDDCFEFOFGHAJLDBNOHEJLDAPUFCJBDAHVCJFJHHN8HBLSEKOMWFEFBDFDLGFBDFKJAFQgoBCJEDIIGFKCGDGEKKEUBQHMJCFAFPRPFGnUQBCAKMEEBDJH6THPYIGECOHMLBFF1QIJMIGEAAFK0DLDCDESQKEUDSJDDdETLG2IBFGGGGBCDBF5BoFAJGFKAMCKGIEAIBCFJJAFEFIMAKOMKCODGFELEAQOGBCDCHEAMMECIFGJQOOCKFKJMXDHDBFGHSHIFEVLFEHINLPKNPFADKJGHKFCFBBFIPBJJAPHGhQGLQGGGBEJAFF5PIDGEEKJDDGBUJEHIMCOBAFtCyB0EDGAMGMB8BDeCEEEGBCLIFyBMKAMLBJDCJKDBBFEFMFEEMCEKWCAWGGICQPUMGDEPEDIEEKEAEDCXIDUDEBCFFDTEJJFBDEBCEQLGDGBMHCFAHNEVHHFCHIFFDAJOFCNRLBTKJIDIPENDLHBJGRAJHVBZDDakZkBHgBLgBDCFBPLNELFDAFENDBEGSICIDMGEDEHGAQQMEEDOTKVCbBHItNQDIA0BGKGCEFB5BDFNkBGJGCMAcIQIGKAKDMLEFBRJPLJFlNABEEIEBAFIyRBBOCWIMGCEHFLDVYrKBDIGGCEHCFFFEFMAMIKGEUFWMKCGAIFGFBDRCVHDFCLFVDDJ-EEFGEcEGGAIFCLDPHHP0GEFaI0BDGOGKFHFALCDOJOBDFBXBJJHLtEGhBIHEAGIEGAIFaBQHADFFJ0DKFGAGCMGEGACDBFELJ_QEDCAGEMECGBDFELFDF6DGDEGGCAAFH50B8CFGBGGIEBEFAJcwTmBduBAoBGeEAGHB9BIPMNECMoBGEGDIVEDGEGcCiBGKGDAnBDVFPJHJBLQRfFBdoHUzBa1BUFGBGCEGAaNGAGKAiBCKCGGCcDMHCFDDDCPGLABDBXDVGF8BbGFADFB0B_cGHIAYBKGUECCMDIRQDDDTErBLBHFLGBGCMBQAoBEKEEGAiBJYbQFSTIDIESDORGRADDATYJEFBDJBLFDHmBTQLJHVBFCFGCGSEHDRDDBFBDGvBoBFIEQAQIZBJRqaWJELIHSGQGCWFECEKEQLQAMGCQNCDBdJfGbDDIEKOJBHFBI-DKDGCMGEEAEJBFFFL3IiEFKAGEYEoCGIEHELBjBF1BDFEgaCAIGBADM5bAFIAGGYBSGeCYGEEJCdJhCDHjC2ZGHIFSBMESFMDAFDFCLODaEUGEIFDjBIHGBEUWSQBKJGAKMKEWHQKQBKEQHGAGOEBInBAjBCRDJZCPIIGSBGIDqBHQTGDDBRJLJFFAFGLYDEJBFHCLGLAFBDFADELaPKJDFNATK1BDHe5VBPWFMAGCCGDMRCILeBMEEKHGGAKHUFCJDHGAGCGGCQDKHGFCNAXLLGXCRHHgBqBCJEFIAMEGAIGTGDgBBGIAYCYBMJSLEDDBFCXKjBBFFEHOHeCeEKMEQHMRGXAvBFRFDHnE2BFIAGEEKDEFFJF8ZkBBGCGGCCHtC5a2MRMNgBEODsBGWECEJBZAtBBLcVEECGBMFOPSAGAEMCSmBMBCSGKGEKCMBEHEXGDGKCOGGQBMHGCEGMAEKEgBBMEUGGGDCHFZFlCFBFQDCFFDVFEFULGFDHVhBDDCEGAOGGDGDCFADFDJELGFDBLGFGHRRZQfCRDNLmG4BFEBIEOASEiBESGBCJFlBAhBI0FLBEBGEEGEEAANDFHqEKFEBGGMGEKHDBRsCQDGBGMOAOGMGgBGESAQFGFGPFRDDRCPORvBlB1IGvBiBFMDADFAZFDHYDEFCFADHBLDFFGAMKSKEMHIGGOBGDGKaGEGJCLFfOPGEEOGCEDDTEFQLCHTuhCqBEOBOYwBEEMBGEcAIDCNHPdPRFDSFHAHHNANFFHh8BZAIIMIECJFPFB7CikCwBhBCTIrBGBSGUDILEPDFHFBDFJHFANKBEICEFGCGKBGLEFFFABICIIEKCWLiBGKJYMGAEFENSOGAQFYGKBKLOSKHKCQHWAIGEwBIIGHDhBFdHLHMFAJFJLFBHIAOJANJJBPQJCHHKTFFFBJGFECSDELBTVFBCUDIDCFBHHANEHGBEAGEKJQFuCFIJVDEmLKFCCGECWvzC5BLYDDBNDDDGBSEOECGBGLGBKOMFKEMFEJDHJILDJAFLrButCuBBAAGIIBGLIDGCGKHGCIIDGAIGIGBEFDNGDqBMKDcCMDSIKDcGOHAHVARJJGRJJIRBCNJHFCHWJCPXDMDEXLDNb7nCpBVGhBgBFBJVDYCUJOBUESIKGAGHGNDnBEJKHAJGCGOKIQHEFAFEFETAFHuBGNIBMEGQJGHDJHnCMJKAGCEGCKFBNK06BuBDICOGEKBMCGDEFHHJFL7HBPKJUIoBIKWFMJGNBTHTNHmByECLEVADECOBEHCFUDELAFDHPFFDAFMJGBEAMEOGGGAMFKJWAIHCLEDOWGAEFBFJNBNEDcDGBCBBHF6OQDIGEMJDFKrUDJMAYGOEEGAWXLHALDHHz1BLAWAGEEEDATBHH-2BwBDGAGGGEAGDAHmBpNKBOC8BBOIcIGGFIhBGAYiBGGGCGDKBMCQFKHBNCFMKEDCFDHTJLEPBLGFOHKfnBFCBGDUAIDADTBjCDHNl0BZLK1BeLKRCHGCIEGUPQDwBZUPAJSwTQRIPEJIEIQCGEAaGUCIGCEJAFJvBEHKBGHDHIkDBDECIIKECGFBFHLSoQWPMVCBGSGGBEEAOGgBGcIIGHNpCGJQBGHFFJEHzFDBIIMGDCNBDFB0DwhBgBDGEIFOEiBFQFDVKVELBFDDJALQVGDIUGAEHFLRDTQHMCWKOSGiBDQHKLEAGDEHYEMKMBMMMEKDMJEBMCKHOSENGCGKMICEKAECCUGICIBELCXJBFCBMDDFCHBBPGJKCGMSSIWEMFCHATLVCNGDcGuBBKBGHHHJERCfAJHALFJPQLFJPHDLEAGCEMACEAGMOFILFFJFALPFBJKDIFCJHFPVCPIDInBHFBFJBNDFKLDHJxpCxBlCiBJGBGEEGAmCfKJBHI4sCiCBIGMEFMMEDBHPPmC7_BlBFMAMGcBaCGEEGBCPGDQEEIFKFCDBFEDGIEcDSGKDMHMGQEMHGNGBMEQBIFBFDBXCDHBRELGFKAQHGFDFVGFIFCJJFCFMhBKDGCGGAQBMHGACEBoBNGLDJPLUDXFALSJNLHJDFCFDBHDpBFzQFDECEGAAFVwlBeFCHKBiBHGBGCQGCCDATEBcAQMGAGHFHJBFDQXAJDDdqTKJKAGGBCCBCFBFMFBFLFBDEMeGAQDYIWAcFGFBHJAFEVEbDDDAFINBFDFHmHGDGAGMUGGEFALVsBPHYFERVFCAIOWGCKFGCiBISDIHCHFBPIPADFCNDFJFdrkBRHUIcKGKDMJMKKAMPGAKMGAMBIHCFDDLEFAPJFAPODFDZDFDGHcJIHDBZVoIBFCHMAOIIQIMDKHEJAFDDDAFKFELCDFAHEJGEEFDBXkLKFEFBDEDIAMCIMUMGWHGJFDFGJELHJTELGCGIEEIHHLFDa0BEJGAOFOCGKKGCWDQCSFEJGBMMGDADFLJBNJBCBQLGLAJHENFPFDI9OAPEJKKIKCGBINBHJ0ROFCAGGCGSGCGFCHPNJ_3BnBFKAGIgBAaGIEHCZFrBQyGBDGGoBFGFBdKDEBGMEWHGDSAEDAFHnBBFHwQIDEBUEUEGIFCLIEdDQMOGWGCEJBNPb1B-RIFGEcKoBBINMAGLOBOEMMGcHGHCjBHTCFKJQGSFGEKCYJQNIKDGIKGCEFSDAFDHCLBHHFhBEFKPMLGFBBFETHFDGDUHGFAJFLGFIFAFbATDFIkVSNKEOGEMDBNEFDDGmPMDMGIKDELDDRz1BfJUAGIMSGGBSNELDLLBEGBOTGDHKFALJFG-aUBGCOGEEJDNE2deACGAAHWnqCnBHIHMBUEGKGECOHQGKBORKOIDCFBHVPDEBMHKPBBfFFUwDENOFONPFBDEBGUYKEYJQCMBOHAJdIFBAJEHBFDDH4hBcBCAICCGACBAHU3sBbXMDICMEKEIMGSJILENBJFEHUFGFCFDDFAHaPDHGqtBkBDMDCEEGACDG_mBpBFGHKEMIDETE0DADCCIIFI4dqCJIHUGKQBIFAVFJsCmM2RHKBOGsBDSFATYJGBIEEGCEFSTGNGAAkBIEILCNGBMUGGMEqBCGAMLGKGCEDCJGASOSEYBMFEDBHDAJELCRAFDDDIDIJBHFFFBLELMLALDHQNKFDDFBNHFHEAQHEJFFNJJFCDOHNBVEVJNAHGHGQCVBFFDuC1KFPKFOAeIuCEIGBCDBVCHIFGCEGGUEGMGWFMEGASHMGMCSHGEGKGCGDGAGEMNMGMCGCIFDFVFNJFVANFVFHHGGQDKFDDHBHFDDGEODOEOBIHKRCHFANDFFADEBSLGFDFTFBDIBOFELAFFJhBMNKVCNANBHNJLDODMLENKAICIEqBCGGCONOTGVAHFJFDgB3VWHICGMDGCCEAiCFKFELEFABDDVIdGFGCGJJNFGPeDOAcEIMKMAMDMLEFA5BBVBHHF7B6LiBLODICIIOFELCLOLADHIFAHDBjBMRARFFAFIDOAIKKMCMBMFGAMKMASJSOEHFFANOLGIGHEMDIFDFADCAIEGGCMJMOGCMBMCEBGJDBFBLILFDFFdBNCNHNI2NSFGAUCOGGGBCJBVIpOXDIIOIICACHAFFHM3YbDMGkBFKFAAESGOoBGCEJT5BDjB5B-OQFIGsBBIFELJBBEPAFHFFCFKAGICAGNOGKMHMEMBMCSTQSeGSJSKMAWJGFDHLDDEBIRCFBJLFCHKDABDENBFFDLeFBJLFVNLFABEAICCGAGGBGDKFB8BrM1BFIFBBKMmBBIFIRIFDGVDFFAHGAGLKLECIECeIMBSNGBMKMBWEUFMHKMGEMHGBSIMAKDONCFXKFAdHFGFARRLORIDBCVHHJGBQHIHJBRLRDNGFKSGDAHDHFDpB7NAFKEOFOGQAyBCMGBEJBvCCBIKCOEIKFBPGDGAYwCEGGFAHCHGIMIEOGGEFCFDjBDLRALSPzBLdHADOCIFGPVJHKoJGDGBGEsBGWIGEFAFHjBDbU9EBfOLEJKCEGAMDMCGkBCGGEEBCHFrBCFEDSACBAHFFFiYiBAKKEGFJHHgCSDGEGGCSFEHJDFwBCPKEIMFEHHqEKDCBIGGMDKHDFQ_fHBEBOJIRCDECIICSFQGCBBFMVBHFFFAFxDMDMCEIDBHO2hCsDxCeRIPEDGAIKGGBGHMByCbUJCJFF1B8JkBBKOsCHYOcIAEJgBSSAgBGGDEPOMGCSDmBSGCGDCDBDZNHHEJBHJHLIAIDKFBNRFDFEFQJMJDBRJJFADEDGCIFIDALHNPHBBJEfDREBCFBPPPFCSBEEOGCCFQlMTFGAOKQKqBBGNBHMEGGAMDMKGDCFP7BLhBexNLBKIiBSqBBIFEdBJLDLFDBICYJOHFAHCxBDhBFNFCE2BBiBEYKMGAEBOXYKeBIFBPH4CzCDEAIGIGOENBH-BVBFCDICQMiBEQBKBCRBHFDLBTFJFAFELQDYISKIMCMLSEGDGAMIMEYJgBOSCIJGPGHOHKKCIDILDDEKMGEGBGFEPDPNLLDLGLYJKLAZJLVJCAIEIDKBALDHFDhBPhBCHLvfrBZGDKEOMRSCGEMMGDBHHLH6VYJKEIMDMBSJFDO1BKHQAKEICIA6BKOGAEDFJDPBhCEHDHsB6Z6BHKCSDEFARJLCTNLCJQFATXTBJKBIFIDKCISSOCKHMPSCEDGRIGOWEDGPUSGCSBSIGAMDIFAHHBFGFALFDHKPJNsB5wB9BFOHyBEoBKYGGMAOPMKMCGBKLGPEDGCGUECGBOXCHNOLNRHFGCQFIPIFFBLC3BFRBPFHHIIQBIAqCHOFCFFHTBXI3BAHG0eyBHQISIAGhBHFIwNSPYBIIKGCGAKJFVS1UbBCIiBFKFEJFDJAPDDHMAIISMMMBGDMVAHFNIodYLOLIEMGCGBGJGPexlBzBBGIQOSBIDCNDLCFBFCLQFAARFJFCFWFEHLDVFBHGCiBGEeCMEeRsBAELXhBDJLvqBxBZOZWLMDICEGAUTMBoBjBFDTinB6BNIBIJQAgBIOGEMHAFFCHDBRCXCFMHGAGECFDH0BhWZBMEQBQHQBSFCLLEPOHDLFAFGFOAQBIEKMIGAGDIJMKGAMJMEMHSKSFaCMFGJEHDDROLBFTDHFAHKEQDGLBLTNSJPFEBQFGFFFpBCXDDqBwamBNKBIEGYRKGBIHWLBLJDGAIEESIMFSAMFYGIGEaUkBGIGACJXxBBRCPDDFFLQFBDFCHDFFBFGFOFEFHARFNFBR1qBtBLSBYNqBDBDHBfHDFECgBOgBGCIHMfEXOnBBFEuFKAIGBAFrCrDCHMBIGwBJYLQAICEGBUbMEODCECIMMGBMLIBQOMBULGAGCGAONKQGFIJEIEQIKMCGDEHDBFEFDDFBHAXBFFANOFAJPFCHQFEFPFDDSJKLELDDDAHKHEFFTFGRkBLKFAFLCfBFFAFGAQDGFEFDBNCxBDLXuZkBFMCIWcMKMCEDAJIDGEGKIACHDHRNFADECIDGFCFBLNLZWsEMFEDeBGNAPTTABEIKGASSGCMBOJeISDMHLFdAFBDJARI5jBhBDSCgBCIGEEDCHFtBVyNYZiBFRFFFAFGHOSQGCSFYEOFKNDHFCFILCDFKPBHBBtBgGyEHUCiBBGFCNFVhBFADEBIMIISIIMGUHGGIOAKDGLETKJKFICIGMSEGAOLMDINDvBTpBAREFGFEGCGGCFABICIIHFPHPFBnB9TAtCwBLDJEBIECOBGHGGMDGACIBIAYCCGFGCMUCIDITGNKDGCIIAULSDGFCHDVVrBBPGFULMFOBELDFFAlDwYyBdQNEFADCBKGEGBGAGGGSAIHELGLBLJLGLDFDNIJQBICQIKMCMDIFGXIBEUGIGHEREBGASFUOMHMGMCOQKGMBSJDLFDBIDCNAHDFHEPGCGKSEGJMCGKFQDAEIGEMAgBLeCMDEJBDFBTGDTNFFGLCFGFBLJLFTGLHFAFATQFHDPDBCHDHFEBEGICKHQFCHLBpBGFSHKHBFFBWjMFTITQLDDJDGAYGSGwBIQGBCDL5BCXCFIFEEaJMCGFBHBDSb4BDEOKKOAKFEJPFBDEAIOUMEIFCHBNLTFBDJFsQgBAIGCCDBHJvJBXSGGGAMAGDGHCHFFIwBGFCHQGOIBKJARDFF6GMHOICCBAHoBvbjBTMJKDIAIESEGMIOFOPQMGCUPMMGAOHSMqBIMBOFQLBFFAlBKFFKPAHHHREPWLBFFLEFALLFBLSHCNlBFFKNMNMDICOGGGBIFIRKHJF","#2b2527"),c("QuVmHDENANGDAFGBIOOSGIIOIEBGJHhBDLDBMoBiHRETMDGIQYOEEGABJGHGZDJJvBmHlBWBGCEUKQDGLERBFJDqHTOHMCOGKKAKJKhBFJKKsHJMJCHIEOOKKBIHCjBDBMI2IFIBQDCJDHGGOKEQFIfAFDDc1B2HDEAGEKAuCEcEKGEgBLkBCKDGAEMKEEFFPDrBDNHIAiBBGDEdDjBIDDDxCFbDDiB8MCJGBMWkDEGCCGBMbKLMyBKSMBKJQEOFMNGPAXFJJDPCLIHQAiBDEFADDLvBHPFBHELYFJNvCazFEFMMyBDcJWHIDHEbBHFCFGDMAWCMCEIEMDUhBKSKAKLLDDLFxBHhBDHRkC0BNMJQBYCQGIEAQNIQMEKHAFJBDDDPBnBBFxBgMOJKJiBFGTKDBFJCVBDDALSNOFBBDBbFBDEJUBVDBHIDMBQEQEEGAKPEAKMMCOLGCEKQEKDQLEBEMQSMEODIFCFXBLHFLARMbDHRhSGHIAMEWGMKCQRMaMCEBEFLJNnBDBPaFADbFsFFDGFQEGILI0GFFGDWCMGEMJEPDN","#262550"),c("sB4hB8jCFGBGCkCFSCGASEEGDGXGGCSIIECQFMGKAKFSbGBAgBEGEAGLBXDRHDHELYNOJBAFIRBHDDFGNeDCDBJdFDDEDFAjCO9BBFCNSFYDGAEGDELORKHKEGBCFFJJiFoBBCBSAYCCINCRALBDFgDAFEKWIHBHIpJAHKEGIEODCFJBDHWkHYNGDMGAIGDOGOEEMAWPENDDNQHEFBBBBTKFMEEBCFPLewBEFCDMN6CBGDGnFBMGUBMCQBqDAMGEAMHgEEAD_DAFDAHIzBECGKKASNERBRLRJALGRpKDBMASKYKIQEMDQLILBFLOPEJAJHHFBFDbQqMIFGEGWAGGLYJADGGAIDMAKNELBFLNVBKjCIJOAMEGEBMGEBCNBLDFIkBQDEBKMOIBDAAFBRElN0CAE8CAFD","#68615c"),e}function D1(){let e=document.createElement("canvas");e.width=2304,e.height=1024;let t=e.getContext("2d");t.fillStyle="#fffdf8",t.fillRect(0,0,e.width,e.height);let n=17,i=()=>(n=1664525*n+1013904223>>>0)/4294967296,s="#2f448c",r="#146251",o="#702738";function l(d,_,E,v=8){let x=new Path2D(d);t.lineCap="round",t.lineJoin="round";for(let p=0;p<v;p++)t.save(),t.translate((i()-0.5)*_*0.52,(i()-0.5)*_*0.54),t.strokeStyle=E,t.globalAlpha=0.16+i()*0.16,t.lineWidth=_*(0.42+i()*0.68),t.stroke(x),t.restore()}function h(d,_,E,v,x,p,S,R){let Y=new Path2D(d);t.save(),t.clip(Y),t.fillStyle=E,t.globalAlpha=0.18,t.fill(Y),t.globalAlpha=1;for(let k=0;k<155;k++){let w=v+i()*p,ee=x+i()*S,oe=w+R*(i()-0.35)*p*0.44,A=ee+i()*S*0.4;l("M"+w+" "+ee+" Q"+(w+oe)*0.5+" "+((ee+A)*0.5-6*i())+" "+oe+" "+A,3+i()*12,i()<0.27?_:E,2)}t.restore(),l(d,7,_,5)}t.save(),t.translate(559,0),t.scale(1.06,1),h("M-75 618 L-5 493 L69 477 L110 555 L121 629 Z",o,s,-83,458,217,179,1),h("M-128 618 Q-91 553 -5 454 Q56 510 110 557 L118 628 L-38 617 Z",s,"#343687",-132,430,264,201,-1),l("M-44 504 Q-62 450 -50 384 L-27 395 L-11 471 M-118 614 Q-158 777 -141 971 M113 618 L104 702 L94 888 L100 1008",12,s),l("M-142 809 L-141 865 M107 677 L105 761 M-119 613 L112 628 M102 846 L100 980",6,o),l("M-49 371 C-73 342 -58 320 -40 337 C-83 325 -41 283 -19 310 C-43 282 -21 253 6 263 C7 312 46 272 13 256 C47 211 96 172 135 203 C174 105 302 59 390 146 Q415 156 433 184",10,s);for(let d of["M-91 697 L-89 740 L-23 751 L-20 710 L-76 696","M28 752 L31 717 L73 720 L70 760 L40 749","M-62 879 L-58 828 L-9 833 L0 882 L-64 871","M-54 1007 L-58 944 L-17 937 L20 945 L18 1011"])l(d,10,s),l(d,4,o,3);l("M-3 963 l-16 12 l-4 -12 l11 2",16,r),l("M-32 982 l3 0",12,s),t.restore(),t.save(),t.translate(1728,0);let c="M-345 452 L-279 432 L-228 453 L-93 438 L-82 378 L53 385 L137 400 L197 362 L325 349 L318 422 L207 444 L93 467 L-77 482 L-99 464 L-310 490 Z",u="M-332 670 L-85 731 L69 745 L252 719 L289 697 L277 775 L157 824 L6 851 L-154 835 L-302 817 Z";l("M-332 450 L-317 685 L-296 808 L-282 827 M303 411 L292 500 L267 699 M-262 835 L12 857 L199 831 L266 793",13,s),h(c,s,r,-365,342,729,148,-1.1),h(u,r,"#13564e",-348,665,654,191,2),l("M-312 446 L-282 692 L-267 806 M287 665 L265 745 L243 477 M-288 717 L21 778 L274 734 L-217 771 L11 820 L190 785",11,r),l("M-125 982 L-131 902 Q-53 922 -77 947 L-111 942 L-61 989 M-35 916 Q-8 975 -24 938 L-35 921 M21 981 L13 928 Q37 892 50 929 M86 922 Q65 955 95 984 L140 912",10,r),t.restore();let f=t.getImageData(0,0,e.width,e.height),m=f.data;for(let d=0;d<m.length;d+=4)if(m[d]<234){let _=i()**9*0.28;for(let E=0;E<3;E++)m[d+E]+=(248-m[d+E])*_}return t.putImageData(f,0,0),e}function Wr(e){let t=new Ns(e);return t.colorSpace=Sr,t.anisotropy=4,t}function F1(){let e=new An,t=Wr(D1()),n=Wr(w1());function i(f,m){return new Qt({uniforms:{design:{value:f},room:{value:pi.renderTarget.texture},evening:Gi,part:{value:m},held:ma},side:$n,vertexShader:fa,fragmentShader:`
    varying vec3 N,pos;varying vec2 st;
    uniform float evening,part,held; uniform sampler2D design;uniform samplerCube room;
    void main(){
     vec3 eye=normalize(cameraPosition-pos),n=normalize(N);
     vec3 pigment=part<1.5?texture2D(design,st).rgb:vec3(1.,.983,.942);
     if(part==3.&&st.x<.41&&sin(92.*st.x+18.*st.y)+sin(27.*st.x+11.*st.y)+3.*st.x>1.)
      pigment=mix(pigment,vec3(.012,.157,.092),.69+.28*sin(79.*st.y+138.*st.x));
     vec3 dir=reflect(-eye,n);
     vec3 probe=textureLod(room,dir,1.55).rgb;
     vec3 key=normalize(vec3(-.61,.83,.33));
     float lit=max(0.,dot(n,key));
     float fill=max(0.,dot(n,normalize(vec3(1.,.45,.51))));
     vec3 tone=vec3(.56,.51,.49)+lit*vec3(.62,.6,.58)+fill*vec3(.22,.24,.32);
     if(part==4.)tone*=.34+.61*smoothstep(.1,.95,st.y);
     if(part==1.)tone*=1.-.23*smoothstep(.34,.5,length(st-.5));
     tone*=mix(vec3(1.),vec3(.84,.59,.37),evening*.88);
     float fres=.043+.34*pow(1.-abs(dot(eye,n)),4.);
     float highlight=pow(max(0.,dot(dir,normalize(vec3(-.8,.33,.47)))),68.);
     vec3 light=pigment*tone+probe*fres+.28*highlight+vec3(.11,.11,.12)*pow(1.-abs(dot(eye,n)),6.);
     gl_FragColor=vec4(mix(light*.67,light,held),1.);
     #include <colorspace_fragment>
    }`})}let s=(f,m)=>e.add(new Ot(f,m)),r=i(null,2);function o(f,m,d=!1){let _=new Mn(f.map((v)=>new Pe(...v)),112,-Math.PI/2),E=_.attributes.position;if(d)for(let v=0;v<E.count;v++)_.attributes.uv.setY(v,(E.getY(v)+2.7)/5.4);s(_,m)}o([[1.49,-2.62],[1.566,-2.59],[1.595,-2.53],[1.63,-1.65],[1.733,0.83],[1.77,2.16],[1.795,2.42],[1.86,2.57],[1.864,2.62],[1.839,2.67],[1.797,2.682],[1.759,2.658]],i(t,0),!0),o([[1.759,2.658],[1.746,2.62],[1.67,2.35],[1.591,0.55],[1.48,-2.16],[1.44,-2.26],[1.39,-2.33],[1.26,-2.37],[0.02,-2.38],[0,-2.38]].reverse(),i(null,4)),o([[1.241,-2.55],[1.282,-2.574],[1.3,-2.677],[1.34,-2.7],[1.418,-2.7],[1.46,-2.675],[1.49,-2.62]],r);let l=new Di(1.273,112).rotateX(Math.PI*0.5).translate(0,-2.561,0);l.rotateY(-Math.PI*0.5),s(l,i(n,1));let h=new qt([[1.66,1.08,0],[1.87,1.32,0],[2.38,1.57,0],[2.92,1.51,0],[3.31,1.18,0],[3.4,0.64,0],[3.21,0.13,0],[2.66,-0.34,0],[1.97,-0.74,0],[1.69,-1.05,0],[1.57,-1.22,0]].map((f)=>new se(...f))),c=new pn(h,90,0.137,24),u=c.attributes.position;for(let f=0;f<u.count;f++){let m=c.attributes.uv.getX(f),d=h.getPointAt(m),_=new se().fromBufferAttribute(u,f).sub(d);_.multiplyScalar(1+0.8*Math.exp(-Math.min(m,1-m)*27)),_.y*=0.93,_.z*=1.25,u.setXYZ(f,..._.add(d).toArray())}c.computeVertexNormals(),s(c,i(null,3));for(let[f,m]of[[1.715,1.11],[1.62,-1.17]])s(new Ht(0.2,32,16).scale(0.85,1.72,1.06).translate(f,m,0),r);return e}var ma={value:0},_i=[],kc=new Ir,zs=new jt(33,1,0.04,100),vi,Xr,mi,Jn=0,ei=0,Hn=0,Tn=0,Vs=!1,zc,R1=Ys(`
 void main(){
   vec3 c=vec3(0.);
   for(int j=0;j<32;j++){
    float theta=float(j)*2.4;
    vec2 offset=vec2(cos(theta),sin(theta))*sqrt(float(j))*.008;
    offset.x*=texel.x/texel.y;
    c+=texture2D(colour,v+offset).rgb;
   }
   c*=.31/32.;
   gl_FragColor=vec4(c/(vec3(1.)+c)+.015,1.);
   #include <colorspace_fragment>
 }`);function G1(){let e=F1();e.position.set(778.4,42.205,517.45),e.rotation.y=1.89,Bn.add(e),Xr=e.clone(),kc.add(Xr);function t(l,h,c,u,f,m,d,_){let E=new St(h,c,22,28),v=E.attributes.position;for(let p=0;p<v.count;p++){let S=v.getX(p)/h,R=v.getY(p)/c;v.setZ(p,0.61*S*S+0.041*Math.cos(8*R+2*S)+0.32*(S+0.5)**6*(R+0.5)**4)}E.computeVertexNormals();let x=new Ot(E,new ns({map:Wr(l),side:$n,color:13616825}));return x.rotation.set(_,d,0,"YXZ"),x.position.set(u,f,m),Bn.add(x),x}let n=T1(),i=I1(),s=t(n,8.25,11.34,779.3,39.554,527.14,1.46,-Math.PI/2),r=t(i,10.61,14.48,800.81,89.05,585.19,Math.PI,0);function o(l,h,c,u,f,m){let d=document.createElement("canvas");d.width=d.height=128;let _=d.getContext("2d");if(_.filter="blur(7px)",_.fillStyle=f?"#180b00b8":"#230e008c",f)_.beginPath(),_.arc(64,64,34,0,2*Math.PI),_.fill();else _.fillRect(9,9,110,110);let E=new Ot(new St(c,u),new ns({map:Wr(d),transparent:!0,depthWrite:!1}));E.position.set(l,39.482,h),E.rotation.set(-Math.PI/2,m,0,"YXZ"),Bn.add(E)}o(778.17,517.4,6.92,6.4,!0,0),o(779.24,527.13,9.87,13.58,!1,1.46),_i.push({mesh:e,b:Ne("pickUp")},{mesh:s,b:Ne("listButton"),page:n},{mesh:r,b:Ne("monthButton"),page:i}),_i.forEach((l)=>l.b.onclick=()=>ga(l))}function L1(){let e=un===0&&Tt>725&&Tt<869&&vt>449&&vt<589,t=_i.map(({mesh:i},s)=>{if(!e||Ft.position.distanceTo(i.position)>90)return!1;let r=i.position.clone().project(Ft);return r.z<1&&r.z>0&&Math.abs(r.x)<1.04&&Math.abs(r.y)<1.04}),n=t[0]||t[1];_i.forEach(({b:i},s)=>i.hidden=s===2?!t[2]:!n),Ne("holds").hidden=!(n||t[2])||!Vn.hidden||!Ne("cameraPanel").hidden}function P1(){if(Ne("holds").hidden)return!1;let e=_i.find((t)=>!t.b.hidden);if(e)ga(e);return!!e}function N1(e){if(Ne("holds").hidden)return!1;let t=new Pr;t.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},Ft);for(let n of _i)if(!n.b.hidden&&t.intersectObject(n.mesh,!0).length)return ga(n),!0;return!1}function ga(e){zc=e.b,vi=e,Qs={},xi=[0,0],hn=mi=null,Ne("reading").replaceChildren();let t=!!e.page;if(document.body.classList.add("inspecting"),Ne("inspect").hidden=!1,Ne("flip").hidden=Ne("spin").hidden=t,Ne("enlarge").hidden=!t,Ne("inspect").setAttribute("aria-label",t?e===_i[1]?"Shopping list":"July 2023":"Painted mug"),Ne("return").textContent=t?"Close":"Put back",Ne("inspectTip").textContent=t?"":"Drag to turn",Ne("reading").hidden=!t,Ne("enlarge").textContent="Zoom in",Ne("reading").classList.remove("closer"),t)Ne("reading").append(e.page),e.page.setAttribute("aria-label",e===_i[1]?"Handwritten shopping list on Hotel Metropole paper":"Handwritten calendar for July 2023");else ma.value=1,Jn=Hn=0.11,ei=Tn=0.27;Ne("return").focus({preventScroll:!0}),Vs=!0}function Jc(){vi=null,ma.value=0,mi=null,Ne("inspect").hidden=!0,document.body.classList.remove("inspecting"),Ne("reading").replaceChildren(),zc?.focus({preventScroll:!0}),gn=!0}Ne("enlarge").onclick=()=>{let e=Ne("reading").classList.toggle("closer");Ne("enlarge").textContent=e?"Fit page":"Zoom in",Ne("reading").scrollTo((Ne("reading").scrollWidth-Ne("reading").clientWidth)/2,0)};Ne("return").onclick=Jc;Ne("spin").onclick=()=>{Tn=0.23,Hn=Math.round(Hn/Math.PI)*Math.PI+Math.PI};Ne("flip").onclick=()=>{Tn=Tn<-0.8?0.27:-Math.PI/2,Hn=Math.round(Hn/(2*Math.PI))*2*Math.PI};Ne("inspect").onpointerdown=(e)=>{if(vi?.page||e.target.closest("button"))return;mi=[e.pointerId,e.clientX,e.clientY],Tn=ei,Hn=Jn,Ne("inspect").setPointerCapture(e.pointerId)};Ne("inspect").onpointermove=(e)=>{if(mi?.[0]!==e.pointerId)return;Jn=Hn=Jn+(e.clientX-mi[1])*0.011,ei=Tn=nn(ei+(e.clientY-mi[2])*0.011,-1.72,1.66),mi=[e.pointerId,e.clientX,e.clientY],Vs=!0};Ne("inspect").onpointerup=Ne("inspect").onpointercancel=()=>mi=null;window.addEventListener("resize",()=>Vs=!0);function H1(e){if(e.code==="Escape"||e.code==="KeyE"&&!e.repeat)Jc();else if(vi.page){if(e.code==="KeyZ")Ne("enlarge").click();else if(e.key==="ArrowDown"||e.key==="ArrowUp")Ne("reading").scrollBy(0,e.key==="ArrowDown"?75:-75)}else{if(e.code==="KeyT")Ne("flip").click();if(e.code==="KeyR")Ne("spin").click();if(e.key==="ArrowLeft")Hn-=0.29;if(e.key==="ArrowRight")Hn+=0.29;if(e.key==="ArrowUp")Tn=Math.max(-1.65,Tn-0.24);if(e.key==="ArrowDown")Tn=Math.min(1.65,Tn+0.24)}}function U1(e){let t=(n,i)=>Math.abs(i-n)<0.001||matchMedia("(prefers-reduced-motion: reduce)").matches?i:n+(i-n)*(1-Math.exp(-e*10));if(!Vs&&Jn===Hn&&ei===Tn)return;if(Vs=!1,Jn=t(Jn,Hn),ei=t(ei,Tn),Lt.setRenderTarget(null),Lt.render(R1,pa),vi.page)return;Xr.rotation.set(ei,Jn,0,"XYZ"),Xr.position.set(-0.65*Math.cos(Jn),0.21-0.51*Math.sin(Jn)*Math.sin(ei),0),zs.aspect=innerWidth/innerHeight,zs.position.z=Math.max(13.2,11.9/zs.aspect,10.7/(1-90/Math.max(innerHeight,240))),zs.updateProjectionMatrix(),Lt.autoClear=!1,Lt.clearDepth(),Lt.render(kc,zs),Lt.autoClear=!0}var ps=[null,[701,1756,-74,754,1070,0.076,44,103],[973,226,-53,977,-132,-0.114,67],[822,914,0,965,1028,-0.086,70,62],[898,1082,0,975,919,-0.066,68,64],[955,957,0,837,1043,-0.078,73,61],[666,544,0,594,323,-0.023,69,55],[680,636,0,606,489,-0.047,78,56],[677,511,0,580,630,-0.085,70,56],[734,260,0,598,147,-0.008,72,58],[557,120,0,684,242,-0.084,70,58],[770,435,0,847,360,-0.093,72,63],[789,481,0,805,285,-0.067,67,63],[822,578,0,755,391,-0.066,76,63],[827,466,0,775,580,-0.081,72,62],[809,735,0,860,676,-0.074,85,59],[743,636,0,865,602,-0.08,69,62],[765,666,0,750,947,-0.06,73,60],[689,879,0,603,1010,-0.087,72,61],[577,1049,0,631,900,-0.079,68,61],[581,1057,0,698,945,-0.068,77,64],[912,838,0,984,736,-0.075,77,56],[940,735,0,953,866,-0.12,82,55],[678,790,0,556,703,-0.075,79,59],[561,789,0,636,697,-0.054,79,59],[585,715,0,634,839,-0.046,79,62],[713,687,0,661,712,-0.152,87,57],[754,860,0,830,769,-0.061,82,61],[739,841,141,839,808,0.074,71,55],[772,758,141,693,704,-0.025,76,57],[702,751,141,794,711,-0.075,75,58],[762,741,141,684,693,-0.055,75,55],[751,905,141,774,1040,-0.095,73,56],[745,912,141,652,953,-0.097,75,59],[884,466,-53,1087,254,-0.136,73,61],[789,-66,-91,685,-209,-0.176,62,62],[899,445,-53,996,166,-0.119,70,58],[1047,-45,-91,799,266,0.033,79,68],[431,1538,-70,766,1146,0.115,69],[426,1120,0,820,1300,-0.122,69,79],[765,1643,-74,762,1081,-0.185,60,202],[739,1647,-74,762,1081,0.094,50,99]];function O1(e){let[t,n,i,s,r,o,l,h]=ps[e];Tt=t,vt=n,un=i,Cn=Math.atan2(t-s,n-r),hs=o,us=l/(innerWidth<innerHeight?70:62),Fi=(h||72)-72,on.rotation.y=Oc(),mn.rotation.y=ha(),Nn.scale.y=nn((Math.hypot(Tt-403,vt-1074)-120)/95,0.018,1),qr(),Vn.hidden=!0,gn=!0}var Ws=[["Front garden",0,669,1754,-0.135,220,1107,1230,1770],["Vestibule",0,767,1041,0,732,1012,800,1076],["Hall",0,757,956,-0.13,719,590,800,1012],["Sitting room",0,856,918,3.78,800,874,997,1106],["Bedroom 1",0,668,1032,0.47,532,854,732,1106],["Study",0,623,791,0.6,532,657,719,854],["WC",0,705,693,2,649,657,719,749],["Bathroom",0,917,843,-0.34,894,657,997,874],["Utility",0,822,739,-0.48,795,657,894,770],["Kitchen",0,794,482,-0.021,724,285,871,590],["Lounge",0,656,520,0.22,532,285,724,657],["Conservatory",0,611,258,-0.25,532,101,764,285],["Garage",0,406,1014,0,292,717,525,1075],["Rear garden",0,849,-134,2.77,220,-380,1230,100],["Bedroom 2",1,748,753,0.42,636,662,848,774],["Landing",1,742,843,-1.32,636,774,894,870],["Bedroom 3",1,754,913,2.1,636,870,897,1051],["Rear cellar",2,580,239,-0.75,532,101,764,284],["Main cellar",2,592,347,3.5,532,284,724,635],["Greenhouse",0,359,237,3.14,277,201,430,449],["Dining area",0,634,458,3.37,532,529,711,657]],Tt,vt,un,Cn,hs,Kn=0,gi=0,Qs={},xi=[0,0],hn,Xs;function Qr(e){Fi=0,us=1,qr(),Ne("locationTag").textContent="",Ne("locations").value="0",Ne("cameraPanel").hidden=!0,[Kn,Tt,vt,Cn]=Ws[e].slice(1,5),hs=e===9?-0.122:e===19?-0.225:e===0?0.155:e===15?-0.79:e===7?-0.3:e===4?-0.2:-0.102,un=Kn==1?141:Kn==2?-91:Kc(Tt,vt,0),Ne("panel").hidden=!0}function Kc(e,t,n){if(e>=842&&e<=1228&&t>=155&&t<=493&&!(e<871&&t>=285))return-53;if(e>=982&&e<=1062&&t>89&&t<155)return-91+(t-89)*38/66;if(t>=1510)return t<1600?-70:-74;if(t>1140){if(e<511||e>1056)return-(t-1140)*70/370;return t<1338?-6:t<1411?-23:-45}if(e>=770&&e<=894&&t>=770&&t<=871){if(n<10&&t>822)return 0;let i=8.294117647058824;if(t<821){if(e<=848)return(e-770)*8*i/78;return i*(8+10/Math.PI*Math.atan2(e-848,821-t))}return i*(13+4*nn((848-e)/78,0,1))}if(n>80)return 141;for(let i of sa)if(e>=i.x&&e<=i.x+i.width&&t>=i.bottom&&t<=i.back)return-i.drop*nn((i.top-t)/(i.top-i.bottom),0,1);if(e<439&&t<705)return nn((t-705)*0.38,-91,0);if(e<532||e>997||e>944&&t<657||e>871&&t<588||e>764&&t<285||t<101)return s1(t);if((e<724||t<285)&&t<635&&n<-50)return-91;return 0}function k1(e,t,n){if(e<242||e>1204||t<-289||t>1760)return;let i=Kc(e,t,n);if(Math.abs(i-n)>6)return;if(i>130&&(e<637||t<663||t>1051||e>897))return;for(let[s,r,o,l,h,c]of a1){if(i>=c-1||i+80<=h)continue;if((e-nn(e,s,o))**2+(t-nn(t,r,l))**2<49)return}return i}function Sc(e,t){let n=k1(e,t,un);if(n!==void 0)Tt=e,vt=t,un=n}function qr(){gn=!0;let e=innerWidth,t=innerHeight;Lt.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(2350000/(e*t)))),Lt.setSize(e,t,!1),Ft.aspect=e/t,Ft.fov=(e<t?82:62)*us,Ft.updateProjectionMatrix()}var us=1,Fi=0;Ne("view").onwheel=(e)=>{us=nn(us+e.deltaY*0.001,0.64,1.22),Ft.fov=(innerWidth<innerHeight?82:62)*us,Ft.updateProjectionMatrix(),gn=!0};qr();window.onresize=qr;var Vn=Ne("panel"),kr=Ne("map"),It=kr.getContext("2d");function Vc(e){Ne("cameraPanel").hidden=!0,gi=e,Vn.hidden=!1,[...Ne("tabs").children].forEach((t,n)=>t.classList.toggle("active",n==e))}for(let[e,t]of["Ground","First","Cellars"].entries()){let n=document.createElement("button");n.textContent=t,n.onclick=()=>Vc(e),Ne("tabs").appendChild(n)}Ne("toggle").onclick=()=>Vn.hidden?Vc(Kn):Vn.hidden=!0;Ne("reset").onclick=()=>Qr(0);Ne("enter").onclick=()=>Qr(2);function Wc(){return[[0.72,-123,33],[2.08,-1230,-1330],[1.35,-525,-53]][gi]}function z1(){let[e,t,n]=Wc();if(It.setTransform(1,0,0,1,0,0),It.clearRect(0,0,700,880),!gi)e=0.72,t=-123,n=33;It.setTransform(e,0,0,e,t,n);for(let[i,s,,,r,o,l,h,c]of Ws)if(s==gi){if(i=="Lounge")c=528;if(i=="Front garden")l=1116,c=1160,o=292,h=997;if(i=="Rear garden")l=-20,c=76,o=292,h=997;It.fillStyle="#e4e9dc",It.fillRect(o+2,l+2,h-o-4,c-l-4),It.fillStyle="#243c32",It.font="500 "+Math.min(23/e,(h-o)*1.65/i.length)+"px system-ui",It.textAlign="center",It.fillText(i,(o+h)/2,(l+c)/2+7)}It.strokeStyle="#405548",It.lineWidth=4/e;for(let[i,s,r,o,l]of o1)if(l==[0,141,-91][gi])It.beginPath(),It.moveTo(i,s),It.lineTo(r,o),It.stroke();if(Kn==gi){if(Kn===0&&vt>1110)It.translate(0,1145-vt);if(Kn===0&&vt<0)It.translate(0,30-vt);It.translate(Tt,vt),It.rotate(-Cn),It.scale(1/e,1/e),It.fillStyle="#bb582b",It.beginPath(),It.moveTo(0,-20),It.lineTo(13,13),It.lineTo(0,8),It.lineTo(-13,13),It.closePath(),It.fill(),It.strokeStyle="white",It.lineWidth=3,It.stroke()}}kr.onclick=(e)=>{let[t,n,i]=gi?Wc():[0.72,-123,33],s=(e.offsetX*700/kr.clientWidth-n)/t,r=(e.offsetY*880/kr.clientHeight-i)/t,o=Ws.findLastIndex(([l,h,,,,c,u,f,m])=>h==gi&&s>c&&s<f&&r>u&&r<m);if(o>=0)Qr(o)};function Yr(e){if(Ne("cameraPanel").hidden=!0,document.body.classList.toggle("quiet",!e),!e)Vn.hidden=!0}Ne("hide").onclick=()=>Yr(!1);window.onkeydown=(e)=>{if(vi){H1(e);return}if(e.target.tagName==="SELECT"||e.target.tagName==="INPUT"&&e.key.startsWith("Arrow"))return;if(e.code==="BracketLeft")Ne("prevView").click();if(e.code==="BracketRight")Ne("nextView").click();if(e.code==="KeyE"&&!e.repeat){if(!P1()&&Jr&&!Ne("hatch").hidden)Vr();if(vi)return}if(e.code=="KeyL"&&!e.repeat)Ne("lighting").click();if(e.code=="KeyH"&&!e.repeat)Yr(document.body.classList.contains("quiet"));if(e.code=="Escape")Yr(!0);if(e.code=="KeyF"&&!e.repeat)if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();if(Qs[e.code]=1,e.key=="Escape")Vn.hidden=!0;if(e.code=="KeyM"&&!e.repeat)Ne("toggle").click()};window.onkeyup=(e)=>Qs[e.code]=0;window.onblur=()=>{Qs={},xi=[0,0],hn=null};Ne("view").onpointerdown=(e)=>{Vn.hidden=!0,Ne("cameraPanel").hidden=!0,hn=[e.pointerId,e.clientX,e.clientY,0],e.target.setPointerCapture(e.pointerId)};Ne("view").onpointermove=(e)=>{if(hn?.[0]==e.pointerId)Cn-=(e.clientX-hn[1])*0.004,hs-=(e.clientY-hn[2])*0.004,hn=[e.pointerId,e.clientX,e.clientY,hn[3]+Math.abs(e.clientX-hn[1])+Math.abs(e.clientY-hn[2])]};function Xc(e){let t=Ne("pad").getBoundingClientRect(),n=e.clientX-t.left-61,i=e.clientY-t.top-61,s=Math.max(38,Math.hypot(n,i));xi=[n/s,-i/s],Ne("stick").style.transform="translate("+38*xi[0]+"px,"+-38*xi[1]+"px)"}Ne("pad").onpointerdown=(e)=>{Xs=e.pointerId,Ne("pad").setPointerCapture(Xs),Xc(e)};Ne("pad").onpointermove=(e)=>{if(e.pointerId===Xs)Xc(e)};window.onpointerup=window.onpointercancel=(e)=>{if(e.pointerId==Xs)Xs=null,xi=[0,0],Ne("stick").style.transform="";if(e.pointerId==hn?.[0]){if(hn[3]<4&&!N1(e))C1(e);if(hn[3]<4&&document.body.classList.contains("quiet"))Yr(!0);hn=null}};var bc=0,Ri=0;Ne("lighting").onclick=()=>{Ri=1-Ri,Ne("lighting").textContent=Ri?"☾  Lamplight":"☀  Daylight",Ne("lighting").setAttribute("aria-pressed",String(!!Ri))};function ua(e){let t=Math.min(0.06,(e-bc)/1000);if(bc=e,vi){U1(t),requestAnimationFrame(ua);return}if(Gi.value!==Ri)Gi.value+=nn(Ri-Gi.value,-t*2,t*2),gn=!0;let n=(c)=>Qs[c]||0;Cn+=t*1.8*(n("ArrowLeft")-n("ArrowRight")),hs=nn(hs,-1.44,1.44);let i=n("KeyW")+n("ArrowUp")-n("KeyS")-n("ArrowDown")+xi[1],s=n("KeyD")-n("KeyA")+xi[0],r=t*(n("ShiftLeft")?145:83)/Math.max(1,Math.hypot(i,s)),o=Math.ceil(r);if((i||s||hn||n("ArrowLeft")||n("ArrowRight"))&&Ne("locationTag").textContent)Ne("locationTag").textContent="";if(i||s)for(let c=0;c<o;c++)Sc(Tt+(s*Math.cos(Cn)-i*Math.sin(Cn))*r/o,vt),Sc(Tt,vt-(i*Math.cos(Cn)+s*Math.sin(Cn))*r/o);Kn=un>108?1:un<-60&&Tt>532&&vt>101&&(vt<285&&Tt<764||vt<636&&Tt<724)?2:0;let l=(Tt===634&&vt===458?Ws[20]:null)??Ws.slice().reverse().find(([c,u,,,,f,m,d,_])=>u==Kn&&Tt>=f&&Tt<=d&&vt>=m&&vt<=_),h=un>3&&un<140?"Staircase":l?.[0]||(Tt>=720&&Tt<=944&&vt>=590&&vt<657?"Back hall":vt<657?"Rear garden":"Side path");if(Ne("place").textContent!==h)Ne("place").textContent=h;if((i||s)&&Fi){if(Fi*=0.85,Math.abs(Fi)<0.03)Fi=0}if(Ft.position.set(Tt,un+Fi+(Kn==2?68:72),vt),Ft.rotation.set(hs,Cn,0,"YXZ"),!Vn.hidden)z1();if(Math.abs(ha()-mn.rotation.y)>0.0005)mn.rotation.y+=(ha()-mn.rotation.y)*Math.min(1,t*12),gn=!0;Nn.scale.y+=(nn((Math.hypot(Tt-403,vt-1074)-120)/95,0.018,1)-Nn.scale.y)*Math.min(1,t*10),b1(t),Nc(),L1(),requestAnimationFrame(ua)}var xa=["Front elevation","From the patio","Sitting room fireplace","Sitting room alcove","Sitting room bay","Lounge to conservatory","Lounge from hall","Dining table","Conservatory terrace","Conservatory doors","Oven and hob","From the breakfast room","Kitchen and table","Frosted glass","Utility","Back hall","Hall through arch","Bedroom 1 bay","Bedroom 1 bed","Bedroom 1 wardrobes","Bath and shower","Bathroom mirror","Study desk","Study cupboard","Sewing table","WC","Staircase","Landing","Bedroom 2 settee","Bedroom 2 bed","Bedroom 2 window","Bedroom 3 dormer","Bedroom 3 bed","Patio paving","Rock garden","Garden table","Rear elevation","Driveway","Front lawn","From the flower beds","House and garage"],ni=Ne("locations");for(let[e,t]of[["Serving hatch",[816,421,0,724,420,-0.13,62]],["Hatch from lounge",[590,392,0,724,396,-0.085,55,60]],["Greenhouse",[359,237,-91,354,390,-0.21,66]],["Conservatory steps",[794,235,0,794,69,-0.63,68]],["Back steps",[974,634,0,974,508,-0.76,70]],["Round window",[919,999,0,997,1025,0.155,57]],["Clothesline and steps",[925,-169,-91,810,132,0.06,75]],["Kitchen from the table",[787,573,0,792,300,-0.032,50,64]],["Toaster and mug tree",[800,383,0,840,325,-0.238,55,65]],["Calendar and side counter",[799,470,0,811,580,-0.087,72,62]],["Telephone table",[593,434,0,551,456,-0.57,50,62]],["Garden shed",[734,-104,-91,917,-236,-0.057,40,72]],["The pond",[526,-51,-91,484,-156,-0.39,58,68]],["Across Main Street",[741,1566,-70,762,1990,0.01,63,77]],["From the front window",[892,1078,0,831,1956,-0.06,62,77]],["Hall bureau",[732,713,0,779,754,-0.36,61,56]],["Front door",[771,998,0,765,1075,-0.051,76,53]],["The wall hanging",[794,518,0,759,472,0.2,40,76]],["The vestibule",[778,1019,0,742,1045,-0.29,59,58]],["The front step",[767,1302,-6,767,1074,-0.043,52,64]],["Across the lounge",[656,552,0,625,285,-0.024,59,60]],["Back terrace",[1078,-27,-91,836,316,0.056,64,73]],["Leaving the greenhouse",[357,276,-91,349,135,0.065,62,69]],["Peach tree",[446,62,-91,327,164,0.114,68,72]],["Dualit toaster",[824,352,0,858.37,332.45,-0.32,36,64]],["Turn in the stairs",[821,795,43.39,877,836,-0.45,74,69]],["Beneath the stairs",[747,865,0,850,832,0.2,73,62]],["The old lantern",[356,211,-91,368,173,0.644,40,69]],["Breakfast table",[808,514,0,777,523,-0.663,43,65]],["July 2023",[803,559,0,801,585,0.12,44,85]],["Umbrellas and walking sticks",[898,601,0,907,644,-0.57,72,45]],["The key cupboard",[907,618,0,907,649,0,69,80]],["Window owl",[942,1033,0,994,1025,0.11,38,78]],["Coat hooks",[829,552,0,826,647,-0.02,62,64]]])ps.push(t),xa.push(e);for(let e=1;e<ps.length;e++)ni.add(new Option((e<42?String(e).padStart(2,"0")+" · ":"")+xa[e-1],e));function Zr(e){if(e>0&&ps[e])O1(e),ni.value=String(e),Ne("locationTag").textContent=e<=41?"Listing view "+e:xa[e-1]}ni.onchange=()=>{Zr(+ni.value),ni.blur()};Ne("prevView").onclick=()=>Zr(+ni.value<=1?ps.length-1:+ni.value-1);Ne("nextView").onclick=()=>Zr(+ni.value>=ps.length-1?1:+ni.value+1);Ne("camera").onclick=()=>{Ne("cameraPanel").hidden=!Ne("cameraPanel").hidden,Vn.hidden=!0};Ne("done").onclick=()=>Ne("cameraPanel").hidden=!0;Ne("exposure").oninput=(e)=>{let t=Number(e.target.value);Ne("evText").textContent=(t>0?"+":"")+t.toFixed(1)+" EV",zn.ev.value=t,gn=!0};Ne("shafts").onchange=(e)=>{zn.atmo.value=Number(e.target.checked),gn=!0};Ne("still").onclick=()=>{gn=!0,Nc();let e=document.createElement("a");e.href=Lt.domElement.toDataURL("image/jpeg",0.96),e.download="101 Main Street - "+Ne("place").textContent+".jpg",e.click()};function J1(){G1();let e=Number(new URLSearchParams(location.search).get("view"));if(Qr(9),e)Zr(e)}d1();S1();J1();ua(performance.now());Ne("loading").remove();
