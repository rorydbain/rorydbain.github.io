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
var zo=0,ko=1,Pi=2;var Ii=1000;var $n=1006;var Go=1008,Ho=1009;var la=1014,ir=1015,Cn=1016;var Wo=1023;var Vo="srgb",Xo="srgb-linear";class oi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wr=Math.PI/180,na=180/Math.PI;function Li(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[e&255]+qt[e>>8&255]+qt[e>>16&255]+qt[e>>24&255]+"-"+qt[t&255]+qt[t>>8&255]+"-"+qt[t>>16&15|64]+qt[t>>24&255]+"-"+qt[n&63|128]+qt[n>>8&255]+"-"+qt[n>>16&255]+qt[n>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function kt(e,t,n){return Math.max(t,Math.min(n,e))}function Mc(e,t){return(e%t+t)%t}function Tr(e,t,n){return(1-n)*e+n*t}function $i(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function tn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(e,t,n,i,s,r,o,l,c){if(ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,l,c)}set(e,t,n,i,s,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],u=n[5],_=n[8],v=i[0],S=i[3],g=i[6],f=i[1],M=i[4],w=i[7],P=i[2],F=i[5],R=i[8];return s[0]=r*v+o*f+l*P,s[3]=r*S+o*M+l*F,s[6]=r*g+o*w+l*R,s[1]=c*v+h*f+d*P,s[4]=c*S+h*M+d*F,s[7]=c*g+h*w+d*R,s[2]=m*v+u*f+_*P,s[5]=m*S+u*M+_*F,s[8]=m*g+u*w+_*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,m=o*l-h*s,u=c*s-r*l,_=t*d+n*m+i*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*r)*v,e[3]=m*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Er.makeScale(e,t)),this}rotate(e){return this.premultiply(Er.makeRotation(-e)),this}translate(e,t){return this.premultiply(Er.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Er=new ht;function qo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sc(){let e=tr("canvas");return e.style.display="block",e}var Ya={};function Qs(e){if(e in Ya)return;Ya[e]=!0,console.warn(e)}function bc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function wc(e){let t=e.elements;t[2]=0.5*t[2]+0.5*t[3],t[6]=0.5*t[6]+0.5*t[7],t[10]=0.5*t[10]+0.5*t[11],t[14]=0.5*t[14]+0.5*t[15]}function Tc(e){let t=e.elements;if(t[11]===-1)t[10]=-t[10]-1,t[14]=-t[14];else t[10]=-t[10],t[14]=-t[14]+1}var Za=new ht().set(0.8224621,0.177538,0,0.0331941,0.9668058,0,0.0170827,0.0723974,0.9105199),Ja=new ht().set(1.2249401,-0.2249404,0,-0.0420569,1.0420571,0,-0.0196376,-0.0786361,1.0982735),Ki={["srgb-linear"]:{transfer:"linear",primaries:"rec709",luminanceCoefficients:[0.2126,0.7152,0.0722],toReference:(e)=>e,fromReference:(e)=>e},["srgb"]:{transfer:"srgb",primaries:"rec709",luminanceCoefficients:[0.2126,0.7152,0.0722],toReference:(e)=>e.convertSRGBToLinear(),fromReference:(e)=>e.convertLinearToSRGB()},["display-p3-linear"]:{transfer:"linear",primaries:"p3",luminanceCoefficients:[0.2289,0.6917,0.0793],toReference:(e)=>e.applyMatrix3(Ja),fromReference:(e)=>e.applyMatrix3(Za)},["display-p3"]:{transfer:"srgb",primaries:"p3",luminanceCoefficients:[0.2289,0.6917,0.0793],toReference:(e)=>e.convertSRGBToLinear().applyMatrix3(Ja),fromReference:(e)=>e.applyMatrix3(Za).convertLinearToSRGB()}},Ec=new Set(["srgb-linear","display-p3-linear"]),xt={enabled:!0,_workingColorSpace:"srgb-linear",get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Ec.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=Ki[t].toReference,s=Ki[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Ki[e].primaries},getTransfer:function(e){if(e==="")return"linear";return Ki[e].transfer},getLuminanceCoefficients:function(e,t=this._workingColorSpace){return e.fromArray(Ki[t].luminanceCoefficients)}};function Ri(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ar(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var di;class Yo{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{if(di===void 0)di=tr("canvas");di.width=e.width,di.height=e.height;let n=di.getContext("2d");if(e instanceof ImageData)n.putImageData(e,0,0);else n.drawImage(e,0,0,e.width,e.height);t=di}if(t.width>2048||t.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6);else return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ri(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ri(t[n]/255)*255);else t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Ac=0;class ca{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ac++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Rr(i[r].image));else s.push(Rr(i[r]))}else s=Rr(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Rr(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Yo.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Rc=0;class Gt extends oi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,l=1009,c=Gt.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=Li(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=300;Gt.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,t=0,n=0,i=1){Pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],u=l[5],_=l[9],v=l[2],S=l[6],g=l[10];if(Math.abs(h-m)<0.01&&Math.abs(d-v)<0.01&&Math.abs(_-S)<0.01){if(Math.abs(h+m)<0.1&&Math.abs(d+v)<0.1&&Math.abs(_+S)<0.1&&Math.abs(c+u+g-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,w=(u+1)/2,P=(g+1)/2,F=(h+m)/4,R=(d+v)/4,E=(_+S)/4;if(M>w&&M>P)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=F/n,s=R/n;else if(w>P)if(w<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(w),n=F/i,s=E/i;else if(P<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(P),n=R/s,i=E/s;return this.set(n,i,s,t),this}let f=Math.sqrt((S-_)*(S-_)+(d-v)*(d-v)+(m-h)*(m-h));if(Math.abs(f)<0.001)f=1;return this.x=(S-_)/f,this.y=(d-v)/f,this.z=(m-h)/f,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zo extends oi{constructor(e=1,t=1,n={}){super();this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);if(this.texture.source=new ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends Zo{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ha extends Gt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jo extends Gt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],m=s[r+0],u=s[r+1],_=s[r+2],v=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=m,e[t+1]=u,e[t+2]=_,e[t+3]=v;return}if(d!==v||l!==m||c!==u||h!==_){let S=1-o,g=l*m+c*u+h*_+d*v,f=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let P=Math.sqrt(M),F=Math.atan2(P,g*f);S=Math.sin(S*F)/P,o=Math.sin(o*F)/P}let w=o*f;if(l=l*S+m*w,c=c*S+u*w,h=h*S+_*w,d=d*S+v*w,S===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r],m=s[r+1],u=s[r+2],_=s[r+3];return e[t]=o*_+h*d+l*u-c*m,e[t+1]=l*_+h*m+c*d-o*u,e[t+2]=c*_+h*u+o*m-l*d,e[t+3]=h*_-o*d-l*m-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:l}=Math,c=o(n/2),h=o(i/2),d=o(s/2),m=l(n/2),u=l(i/2),_=l(s/2);switch(r){case"XYZ":this._x=m*h*d+c*u*_,this._y=c*u*d-m*h*_,this._z=c*h*_+m*u*d,this._w=c*h*d-m*u*_;break;case"YXZ":this._x=m*h*d+c*u*_,this._y=c*u*d-m*h*_,this._z=c*h*_-m*u*d,this._w=c*h*d+m*u*_;break;case"ZXY":this._x=m*h*d-c*u*_,this._y=c*u*d+m*h*_,this._z=c*h*_+m*u*d,this._w=c*h*d-m*u*_;break;case"ZYX":this._x=m*h*d-c*u*_,this._y=c*u*d+m*h*_,this._z=c*h*_-m*u*d,this._w=c*h*d+m*u*_;break;case"YZX":this._x=m*h*d+c*u*_,this._y=c*u*d+m*h*_,this._z=c*h*_-m*u*d,this._w=c*h*d-m*u*_;break;case"XZY":this._x=m*h*d-c*u*_,this._y=c*u*d-m*h*_,this._z=c*h*_+m*u*d,this._w=c*h*d+m*u*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],m=n+o+d;if(m>0){let u=0.5/Math.sqrt(m+1);this._w=0.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<Number.EPSILON)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:l,_z:c,_w:h}=t;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o;else this.copy(e);if(o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,m=Math.sin(t*h)/c;return this._w=r*d+this._w*m,this._x=n*d+this._x*m,this._y=i*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($a.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($a.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:l}=e,c=2*(r*i-o*n),h=2*(o*t-s*i),d=2*(s*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:l}=t;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cr.copy(this).projectOnVector(e),this.sub(Cr)}reflect(e){return this.sub(Cr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Cr=new O,$a=new bn;class Di{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,_n);else _n.fromBufferAttribute(s,r);_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Cs.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Cs.copy(n.boundingBox)}Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),Ps.subVectors(this.max,ji),pi.subVectors(e.a,ji),mi.subVectors(e.b,ji),gi.subVectors(e.c,ji),Vn.subVectors(mi,pi),Xn.subVectors(gi,mi),jn.subVectors(pi,gi);let t=[0,-Vn.z,Vn.y,0,-Xn.z,Xn.y,0,-jn.z,jn.y,Vn.z,0,-Vn.x,Xn.z,0,-Xn.x,jn.z,0,-jn.x,-Vn.y,Vn.x,0,-Xn.y,Xn.x,0,-jn.y,jn.x,0];if(!Pr(t,pi,mi,gi,Ps))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Pr(t,pi,mi,gi,Ps))return!1;return Is.crossVectors(Vn,Xn),t=[Is.x,Is.y,Is.z],Pr(t,pi,mi,gi,Ps)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(_n).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var Un=[new O,new O,new O,new O,new O,new O,new O,new O],_n=new O,Cs=new Di,pi=new O,mi=new O,gi=new O,Vn=new O,Xn=new O,jn=new O,ji=new O,Ps=new O,Is=new O,Qn=new O;function Pr(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Qn.fromArray(e,r);let l=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),c=t.dot(Qn),h=n.dot(Qn),d=i.dot(Qn);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var Cc=new Di,Qi=new O,Ir=new O;class sr{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Cc.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);let t=Qi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(Ir)),this.expandByPoint(Qi.copy(e.center).sub(Ir));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Nn=new O,Lr=new O,Ls=new O,qn=new O,Dr=new O,Ds=new O,Ur=new O;class $o{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Lr.copy(e).add(t).multiplyScalar(0.5),Ls.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Lr);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ls),o=qn.dot(this.direction),l=-qn.dot(Ls),c=qn.lengthSq(),h=Math.abs(1-r*r),d,m,u,_;if(h>0)if(d=r*l-o,m=r*o-l,_=s*h,d>=0)if(m>=-_)if(m<=_){let v=1/h;d*=v,m*=v,u=d*(d+r*m+2*o)+m*(r*d+m+2*l)+c}else m=s,d=Math.max(0,-(r*m+o)),u=-d*d+m*(m+2*l)+c;else m=-s,d=Math.max(0,-(r*m+o)),u=-d*d+m*(m+2*l)+c;else if(m<=-_)d=Math.max(0,-(-r*s+o)),m=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c;else if(m<=_)d=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c;else d=Math.max(0,-(r*s+o)),m=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c;else m=r>0?-s:s,d=Math.max(0,-(r*m+o)),u=-d*d+m*(m+2*l)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Lr).addScaledVector(Ls,m);return u}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;if(l<0)return null;if(o<0)return this.at(l,t);return this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;if(c>=0)n=(e.min.x-m.x)*c,i=(e.max.x-m.x)*c;else n=(e.max.x-m.x)*c,i=(e.min.x-m.x)*c;if(h>=0)s=(e.min.y-m.y)*h,r=(e.max.y-m.y)*h;else s=(e.max.y-m.y)*h,r=(e.min.y-m.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)o=(e.min.z-m.z)*d,l=(e.max.z-m.z)*d;else o=(e.max.z-m.z)*d,l=(e.min.z-m.z)*d;if(n>l||o>i)return null;if(o>n||n!==n)n=o;if(l<i||i!==i)i=l;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,i,s){Dr.subVectors(t,e),Ds.subVectors(n,e),Ur.crossVectors(Dr,Ds);let r=this.direction.dot(Ur),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;qn.subVectors(this.origin,e);let l=o*this.direction.dot(Ds.crossVectors(qn,Ds));if(l<0)return null;let c=o*this.direction.dot(Dr.cross(qn));if(c<0)return null;if(l+c>r)return null;let h=-o*qn.dot(Ur);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,n,i,s,r,o,l,c,h,d,m,u,_,v,S){if(vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,l,c,h,d,m,u,_,v,S)}set(e,t,n,i,s,r,o,l,c,h,d,m,u,_,v,S){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=m,g[3]=u,g[7]=_,g[11]=v,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_i.setFromMatrixColumn(e,0).length(),s=1/_i.setFromMatrixColumn(e,1).length(),r=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=r*h,u=r*d,_=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+_*c,t[5]=m-v*c,t[9]=-o*l,t[2]=v-m*c,t[6]=_+u*c,t[10]=r*l}else if(e.order==="YXZ"){let m=l*h,u=l*d,_=c*h,v=c*d;t[0]=m+v*o,t[4]=_*o-u,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=u*o-_,t[6]=v+m*o,t[10]=r*l}else if(e.order==="ZXY"){let m=l*h,u=l*d,_=c*h,v=c*d;t[0]=m-v*o,t[4]=-r*d,t[8]=_+u*o,t[1]=u+_*o,t[5]=r*h,t[9]=v-m*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let m=r*h,u=r*d,_=o*h,v=o*d;t[0]=l*h,t[4]=_*c-u,t[8]=m*c+v,t[1]=l*d,t[5]=v*c+m,t[9]=u*c-_,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let m=r*l,u=r*c,_=o*l,v=o*c;t[0]=l*h,t[4]=v-m*d,t[8]=_*d+u,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+_,t[10]=m-v*d}else if(e.order==="XZY"){let m=r*l,u=r*c,_=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=m*d+v,t[5]=r*h,t[9]=u*d-_,t[2]=_*d-u,t[6]=o*h,t[10]=v*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pc,e,Ic)}lookAt(e,t,n){let i=this.elements;if(on.subVectors(e,t),on.lengthSq()===0)on.z=1;if(on.normalize(),Yn.crossVectors(n,on),Yn.lengthSq()===0){if(Math.abs(n.z)===1)on.x+=0.0001;else on.z+=0.0001;on.normalize(),Yn.crossVectors(n,on)}return Yn.normalize(),Us.crossVectors(on,Yn),i[0]=Yn.x,i[4]=Us.x,i[8]=on.x,i[1]=Yn.y,i[5]=Us.y,i[9]=on.y,i[2]=Yn.z,i[6]=Us.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],u=n[13],_=n[2],v=n[6],S=n[10],g=n[14],f=n[3],M=n[7],w=n[11],P=n[15],F=i[0],R=i[4],E=i[8],z=i[12],N=i[1],y=i[5],b=i[9],H=i[13],X=i[2],q=i[6],te=i[10],Z=i[14],me=i[3],Q=i[7],Re=i[11],Me=i[15];return s[0]=r*F+o*N+l*X+c*me,s[4]=r*R+o*y+l*q+c*Q,s[8]=r*E+o*b+l*te+c*Re,s[12]=r*z+o*H+l*Z+c*Me,s[1]=h*F+d*N+m*X+u*me,s[5]=h*R+d*y+m*q+u*Q,s[9]=h*E+d*b+m*te+u*Re,s[13]=h*z+d*H+m*Z+u*Me,s[2]=_*F+v*N+S*X+g*me,s[6]=_*R+v*y+S*q+g*Q,s[10]=_*E+v*b+S*te+g*Re,s[14]=_*z+v*H+S*Z+g*Me,s[3]=f*F+M*N+w*X+P*me,s[7]=f*R+M*y+w*q+P*Q,s[11]=f*E+M*b+w*te+P*Re,s[15]=f*z+M*H+w*Z+P*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],m=e[10],u=e[14],_=e[3],v=e[7],S=e[11],g=e[15];return _*(+s*l*d-i*c*d-s*o*m+n*c*m+i*o*u-n*l*u)+v*(+t*l*u-t*c*m+s*r*m-i*r*u+i*c*h-s*l*h)+S*(+t*c*d-t*o*u-s*r*d+n*r*u+s*o*h-n*c*h)+g*(-i*o*h-t*l*d+t*o*m+i*r*d-n*r*m+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],m=e[10],u=e[11],_=e[12],v=e[13],S=e[14],g=e[15],f=d*S*c-v*m*c+v*l*u-o*S*u-d*l*g+o*m*g,M=_*m*c-h*S*c-_*l*u+r*S*u+h*l*g-r*m*g,w=h*v*c-_*d*c+_*o*u-r*v*u-h*o*g+r*d*g,P=_*d*l-h*v*l-_*o*m+r*v*m+h*o*S-r*d*S,F=t*f+n*M+i*w+s*P;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/F;return e[0]=f*R,e[1]=(v*m*s-d*S*s-v*i*u+n*S*u+d*i*g-n*m*g)*R,e[2]=(o*S*s-v*l*s+v*i*c-n*S*c-o*i*g+n*l*g)*R,e[3]=(d*l*s-o*m*s-d*i*c+n*m*c+o*i*u-n*l*u)*R,e[4]=M*R,e[5]=(h*S*s-_*m*s+_*i*u-t*S*u-h*i*g+t*m*g)*R,e[6]=(_*l*s-r*S*s-_*i*c+t*S*c+r*i*g-t*l*g)*R,e[7]=(r*m*s-h*l*s+h*i*c-t*m*c-r*i*u+t*l*u)*R,e[8]=w*R,e[9]=(_*d*s-h*v*s-_*n*u+t*v*u+h*n*g-t*d*g)*R,e[10]=(r*v*s-_*o*s+_*n*c-t*v*c-r*n*g+t*o*g)*R,e[11]=(h*o*s-r*d*s-h*n*c+t*d*c+r*n*u-t*o*u)*R,e[12]=P*R,e[13]=(h*v*i-_*d*i+_*n*m-t*v*m-h*n*S+t*d*S)*R,e[14]=(_*o*i-r*v*i-_*n*l+t*v*l+r*n*S-t*o*S)*R,e[15]=(r*d*i-h*o*i+h*n*l-t*d*l-r*n*m+t*o*m)*R,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:l}=e,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:l}=t,c=s+s,h=r+r,d=o+o,m=s*c,u=s*h,_=s*d,v=r*h,S=r*d,g=o*d,f=l*c,M=l*h,w=l*d,{x:P,y:F,z:R}=n;return i[0]=(1-(v+g))*P,i[1]=(u+w)*P,i[2]=(_-M)*P,i[3]=0,i[4]=(u-w)*F,i[5]=(1-(m+g))*F,i[6]=(S+f)*F,i[7]=0,i[8]=(_+M)*R,i[9]=(S-f)*R,i[10]=(1-(m+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=_i.set(i[0],i[1],i[2]).length(),r=_i.set(i[4],i[5],i[6]).length(),o=_i.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],xn.copy(this);let c=1/s,h=1/r,d=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=2000){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),u,_;if(o===2000)u=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===2001)u=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(r-s),m=(t+e)*c,u=(n+i)*h,_,v;if(o===2000)_=(r+s)*d,v=-2*d;else if(o===2001)_=s*d,v=-1*d;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var _i=new O,xn=new vt,Pc=new O(0,0,0),Ic=new O(1,1,1),Yn=new O,Us=new O,on=new O,Ka=new vt,ja=new bn;class Sn{constructor(e=0,t=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],m=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(m,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(l,c);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(kt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(l,s);break;case"ZYX":if(this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(m,u),this._z=Math.atan2(l,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-kt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(m,c),this._y=Math.atan2(o,s);else this._x=Math.atan2(-h,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Ka.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ka,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ja.setFromEuler(this),this.setFromQuaternion(ja,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class ua{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Lc=0,Qa=new O,xi=new bn,Fn=new vt,Ns=new O,es=new O,Dc=new O,Uc=new bn,eo=new O(1,0,0),to=new O(0,1,0),no=new O(0,0,1),io={type:"added"},Nc={type:"removed"},vi={type:"childadded",child:null},Nr={type:"childremoved",child:null};class cn extends oi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();let e=new O,t=new Sn,n=new bn,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vt},normalMatrix:{value:new ht}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(eo,e)}rotateY(e){return this.rotateOnAxis(to,e)}rotateZ(e){return this.rotateOnAxis(no,e)}translateOnAxis(e,t){return Qa.copy(e).applyQuaternion(this.quaternion),this.position.add(Qa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eo,e)}translateY(e){return this.translateOnAxis(to,e)}translateZ(e){return this.translateOnAxis(no,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ns.copy(e);else Ns.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Fn.lookAt(es,Ns,this.up);else Fn.lookAt(Ns,es,this.up);if(this.quaternion.setFromRotationMatrix(Fn),i)Fn.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(Fn),this.quaternion.premultiply(xi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(io),vi.child=e,this.dispatchEvent(vi),vi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nc),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(io),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,Dc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Uc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o)=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius};if(this.boundingBox!==null)i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}}function s(o,l){if(o[l.uuid]===void 0)o[l.uuid]=l.toJSON(e);return l.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),m=r(e.skeletons),u=r(e.animations),_=r(e.nodes);if(o.length>0)n.geometries=o;if(l.length>0)n.materials=l;if(c.length>0)n.textures=c;if(h.length>0)n.images=h;if(d.length>0)n.shapes=d;if(m.length>0)n.skeletons=m;if(u.length>0)n.animations=u;if(_.length>0)n.nodes=_}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}cn.DEFAULT_UP=new O(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new O,Bn=new O,Fr=new O,On=new O,yi=new O,Mi=new O,so=new O,Br=new O,Or=new O,zr=new O,kr=new Pt,Gr=new Pt,Hr=new Pt;class yn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){vn.subVectors(i,t),Bn.subVectors(n,t),Fr.subVectors(e,t);let r=vn.dot(vn),o=vn.dot(Bn),l=vn.dot(Fr),c=Bn.dot(Bn),h=Bn.dot(Fr),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,u=(c*l-o*h)*m,_=(r*h-o*l)*m;return s.set(1-u-_,_,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,On)===null)return!1;return On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,i,s,r,o,l){if(this.getBarycoord(e,t,n,i,On)===null){if(l.x=0,l.y=0,"z"in l)l.z=0;if("w"in l)l.w=0;return null}return l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(r,On.y),l.addScaledVector(o,On.z),l}static getInterpolatedAttribute(e,t,n,i,s,r){return kr.setScalar(0),Gr.setScalar(0),Hr.setScalar(0),kr.fromBufferAttribute(e,t),Gr.fromBufferAttribute(e,n),Hr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(kr,s.x),r.addScaledVector(Gr,s.y),r.addScaledVector(Hr,s.z),r}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),Bn.subVectors(e,t),vn.cross(Bn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),vn.cross(Bn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;yi.subVectors(i,n),Mi.subVectors(s,n),Br.subVectors(e,n);let l=yi.dot(Br),c=Mi.dot(Br);if(l<=0&&c<=0)return t.copy(n);Or.subVectors(e,i);let h=yi.dot(Or),d=Mi.dot(Or);if(h>=0&&d<=h)return t.copy(i);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(yi,r);zr.subVectors(e,s);let u=yi.dot(zr),_=Mi.dot(zr);if(_>=0&&u<=_)return t.copy(s);let v=u*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Mi,o);let S=h*_-u*d;if(S<=0&&d-h>=0&&u-_>=0)return so.subVectors(s,i),o=(d-h)/(d-h+(u-_)),t.copy(i).addScaledVector(so,o);let g=1/(S+v+m);return r=v*g,o=m*g,t.copy(n).addScaledVector(yi,r).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Ko={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Wr(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Mc(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Wr(r,s,e+0.3333333333333333),this.g=Wr(r,s,e),this.b=Wr(r,s,e-0.3333333333333333)}return xt.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ko[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return xt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(kt(Yt.r*255,0,255))*65536+Math.round(kt(Yt.g*255,0,255))*256+Math.round(kt(Yt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(Yt.copy(this),t);let{r:n,g:i,b:s}=Yt,r=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=0.5?d/(r+o):d/(2-r-o),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e="srgb"){xt.fromWorkingColorSpace(Yt.copy(this),e);let{r:t,g:n,b:i}=Yt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Fs);let n=Tr(Zn.h,Fs.h,t),i=Tr(Zn.s,Fs.s,t),s=Tr(Zn.l,Fs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Yt=new ut;ut.NAMES=Ko;var Fc=0;class hs extends oi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class us extends hs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var kn=Bc();function Bc(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;if(h<-27)i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24;else if(h<-14)i[c]=1024>>-h-14,i[c|256]=1024>>-h-14|32768,s[c]=-h-1,s[c|256]=-h-1;else if(h<=15)i[c]=h+15<<10,i[c|256]=h+15<<10|32768,s[c]=13,s[c|256]=13;else if(h<128)i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24;else i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,d=0;while((h&8388608)===0)h<<=1,d-=8388608;h&=-8388609,d+=947912704,r[c]=h|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)if(c!==32)l[c]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function Oc(e){if(Math.abs(e)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");e=kt(e,-65504,65504),kn.floatView[0]=e;let t=kn.uint32View[0],n=t>>23&511;return kn.baseTable[n]+((t&8388607)>>kn.shiftTable[n])}function zc(e){let t=e>>10;return kn.uint32View[0]=kn.mantissaTable[kn.offsetTable[t]+(e&1023)]+kn.exponentTable[t],kn.floatView[0]}var fs={toHalfFloat:Oc,fromHalfFloat:zc},Ut=new O,Bs=new Te;class Wt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bs.fromBufferAttribute(this,t),Bs.applyMatrix3(e),this.setXY(t,Bs.x,Bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=$i(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=tn(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=$i(t,this.array);return t}setX(e,t){if(this.normalized)t=tn(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=$i(t,this.array);return t}setY(e,t){if(this.normalized)t=tn(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=$i(t,this.array);return t}setZ(e,t){if(this.normalized)t=tn(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=$i(t,this.array);return t}setW(e,t){if(this.normalized)t=tn(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=tn(t,this.array),n=tn(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),s=tn(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class fa extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class da extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var kc=0,un=new vt,Vr=new cn,Si=new O,ln=new Di,ts=new Di,zt=new O;class Dt extends oi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((qo(e))?da:fa)(e,1);else this.index=e;return this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Vr.lookAt(e),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new rt(t,3)),this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Di;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(ln.setFromBufferAttribute(s),this.morphTargetsRelative)zt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(zt);else this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new sr;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(ts.setFromBufferAttribute(o),this.morphTargetsRelative)zt.addVectors(ln.min,ts.min),ln.expandByPoint(zt),zt.addVectors(ln.max,ts.max),ln.expandByPoint(zt);else ln.expandByPoint(ts.min),ln.expandByPoint(ts.max)}ln.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)zt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++){if(zt.fromBufferAttribute(o,c),l)Si.fromBufferAttribute(e,c),zt.add(Si);i=Math.max(i,n.distanceToSquared(zt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new O,l[E]=new O;let c=new O,h=new O,d=new O,m=new Te,u=new Te,_=new Te,v=new O,S=new O;function g(E,z,N){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,N),m.fromBufferAttribute(s,E),u.fromBufferAttribute(s,z),_.fromBufferAttribute(s,N),h.sub(c),d.sub(c),u.sub(m),_.sub(m);let y=1/(u.x*_.y-_.x*u.y);if(!isFinite(y))return;v.copy(h).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(y),S.copy(d).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(y),o[E].add(v),o[z].add(v),o[N].add(v),l[E].add(S),l[z].add(S),l[N].add(S)}let f=this.groups;if(f.length===0)f=[{start:0,count:e.count}];for(let E=0,z=f.length;E<z;++E){let N=f[E],{start:y,count:b}=N;for(let H=y,X=y+b;H<X;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new O,w=new O,P=new O,F=new O;function R(E){P.fromBufferAttribute(i,E),F.copy(P);let z=o[E];M.copy(z),M.sub(P.multiplyScalar(P.dot(z))).normalize(),w.crossVectors(F,z);let y=w.dot(l[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,y)}for(let E=0,z=f.length;E<z;++E){let N=f[E],{start:y,count:b}=N;for(let H=y,X=y+b;H<X;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let i=new O,s=new O,r=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let m=0,u=e.count;m<u;m+=3){let _=e.getX(m+0),v=e.getX(m+1),S=e.getX(m+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,S),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let m=0,u=t.count;m<u;m+=3)i.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),r.fromBufferAttribute(t,m+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let{array:c,itemSize:h,normalized:d}=o,m=new c.constructor(l.length*h),u=0,_=0;for(let v=0,S=l.length;v<S;v++){if(o.isInterleavedBufferAttribute)u=l[v]*o.data.stride+o.offset;else u=l[v]*h;for(let g=0;g<h;g++)m[_++]=c[u++]}return new Wt(m,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Dt,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let m=c[h],u=e(m,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let l=this.parameters;for(let c in l)if(l[c]!==void 0)e[c]=l[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let u=c[d];h.push(u.toJSON(e.data))}if(h.length>0)i[l]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere={center:o.center.toArray(),radius:o.radius};return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let m=0,u=d.length;m<u;m++)h.push(d[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let l=e.boundingSphere;if(l!==null)this.boundingSphere=l.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ro=new vt,ei=new $o,Os=new sr,ao=new O,zs=new O,ks=new O,Gs=new O,Xr=new O,Hs=new O,oo=new O,Ws=new O;class Ft extends cn{constructor(e=new Dt,t=new us){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Hs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];if(h===0)continue;if(Xr.fromBufferAttribute(d,e),r)Hs.addScaledVector(Xr,h);else Hs.addScaledVector(Xr.sub(t),h)}t.add(Hs)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Os.copy(n.boundingSphere),Os.applyMatrix4(s),ei.copy(e.ray).recast(e.near),Os.containsPoint(ei.origin)===!1){if(ei.intersectSphere(Os,ao)===null)return;if(ei.origin.distanceToSquared(ao)>(e.far-e.near)**2)return}if(ro.copy(s).invert(),ei.copy(e.ray).applyMatrix4(ro),n.boundingBox!==null){if(ei.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ei)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,{groups:m,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let _=0,v=m.length;_<v;_++){let S=m[_],g=r[S.materialIndex],f=Math.max(S.start,u.start),M=Math.min(o.count,Math.min(S.start+S.count,u.start+u.count));for(let w=f,P=M;w<P;w+=3){let F=o.getX(w),R=o.getX(w+1),E=o.getX(w+2);if(i=Vs(this,g,e,n,c,h,d,F,R,E),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let S=_,g=v;S<g;S+=3){let f=o.getX(S),M=o.getX(S+1),w=o.getX(S+2);if(i=Vs(this,r,e,n,c,h,d,f,M,w),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=m.length;_<v;_++){let S=m[_],g=r[S.materialIndex],f=Math.max(S.start,u.start),M=Math.min(l.count,Math.min(S.start+S.count,u.start+u.count));for(let w=f,P=M;w<P;w+=3){let F=w,R=w+1,E=w+2;if(i=Vs(this,g,e,n,c,h,d,F,R,E),i)i.faceIndex=Math.floor(w/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let S=_,g=v;S<g;S+=3){let f=S,M=S+1,w=S+2;if(i=Vs(this,r,e,n,c,h,d,f,M,w),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function Gc(e,t,n,i,s,r,o,l){let c;if(t.side===1)c=i.intersectTriangle(o,r,s,!0,l);else c=i.intersectTriangle(s,r,o,t.side===0,l);if(c===null)return null;Ws.copy(l),Ws.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(Ws);if(h<n.near||h>n.far)return null;return{distance:h,point:Ws.clone(),object:e}}function Vs(e,t,n,i,s,r,o,l,c,h){e.getVertexPosition(l,zs),e.getVertexPosition(c,ks),e.getVertexPosition(h,Gs);let d=Gc(e,t,n,i,zs,ks,Gs,oo);if(d){let m=new O;if(yn.getBarycoord(oo,zs,ks,Gs,m),s)d.uv=yn.getInterpolatedAttribute(s,l,c,h,m,new Te);if(r)d.uv1=yn.getInterpolatedAttribute(r,l,c,h,m,new Te);if(o){if(d.normal=yn.getInterpolatedAttribute(o,l,c,h,m,new O),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a:l,b:c,c:h,normal:new O,materialIndex:0};yn.getNormal(zs,ks,Gs,u.normal),d.face=u,d.barycoord=m}return d}class hn extends Dt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],c=[],h=[],d=[],m=0,u=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function _(v,S,g,f,M,w,P,F,R,E,z){let N=w/R,y=P/E,b=w/2,H=P/2,X=F/2,q=R+1,te=E+1,Z=0,me=0,Q=new O;for(let Re=0;Re<te;Re++){let Me=Re*y-H;for(let Ne=0;Ne<q;Ne++){let tt=Ne*N-b;Q[v]=tt*f,Q[S]=Me*M,Q[g]=X,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[S]=0,Q[g]=F>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Ne/R),d.push(1-Re/E),Z+=1}}for(let Re=0;Re<E;Re++)for(let Me=0;Me<R;Me++){let Ne=m+Me+q*Re,tt=m+Me+q*(Re+1),oe=m+(Me+1)+q*(Re+1),Ee=m+(Me+1)+q*Re;l.push(Ne,tt,Ee),l.push(tt,oe,Ee),me+=6}o.addGroup(u,me,z),u+=me,m+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ci(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Kt(e){let t={};for(let n=0;n<e.length;n++){let i=Ci(e[n]);for(let s in i)t[s]=i[s]}return t}function Hc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function jo(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return xt.workingColorSpace}var pa={clone:Ci,merge:Kt},Wc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jt extends hs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wc,this.fragmentShader=Vc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=Hc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class ma extends cn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Jn=new O,lo=new Te,co=new Te;class Zt extends ma{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(wr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,lo,co),t.subVectors(co,lo)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:l,fullHeight:c}=r;s+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var bi=-90,wi=1;class Qo extends cn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(bi,wi,e,t);i.layers=this.layers,this.add(i);let s=new Zt(bi,wi,e,t);s.layers=this.layers,this.add(s);let r=new Zt(bi,wi,e,t);r.layers=this.layers,this.add(r);let o=new Zt(bi,wi,e,t);o.layers=this.layers,this.add(o);let l=new Zt(bi,wi,e,t);l.layers=this.layers,this.add(l);let c=new Zt(bi,wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,l]=t;for(let c of t)this.remove(c);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,l,c,h]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,m,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ga extends Gt{constructor(e,t,n,i,s,r,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:301;super(e,t,n,i,s,r,o,l,c,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class el extends nn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ga(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hn(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Ft(i,s),o=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Qo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var qr=new O,Xc=new O,qc=new ht;class An{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=qr.subVectors(n,t).cross(Xc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qr),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qc.getNormalMatrix(e),i=this.coplanarPoint(qr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ti=new sr,Xs=new O;class ds{constructor(e=new An,t=new An,n=new An,i=new An,s=new An,r=new An){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000){let n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],m=i[7],u=i[8],_=i[9],v=i[10],S=i[11],g=i[12],f=i[13],M=i[14],w=i[15];if(n[0].setComponents(l-s,m-c,S-u,w-g).normalize(),n[1].setComponents(l+s,m+c,S+u,w+g).normalize(),n[2].setComponents(l+r,m+h,S+_,w+f).normalize(),n[3].setComponents(l-r,m-h,S-_,w-f).normalize(),n[4].setComponents(l-o,m-d,S-v,w-M).normalize(),t===2000)n[5].setComponents(l+o,m+d,S+v,w+M).normalize();else if(t===2001)n[5].setComponents(o,d,v,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=0.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xs.x=i.normal.x>0?e.max.x:e.min.x,Xs.y=i.normal.y>0?e.max.y:e.min.y,Xs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tl(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Yc(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,m=h.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)_=e.HALF_FLOAT;else _=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,h){let{array:d,updateRanges:m}=c;if(e.bindBuffer(h,l),m.length===0)e.bufferSubData(h,0,d);else{m.sort((_,v)=>_.start-v.start);let u=0;for(let _=1;_<m.length;_++){let v=m[u],S=m[_];if(S.start<=v.start+v.count+1)v.count=Math.max(v.count,S.start+S.count-v.start);else++u,m[u]=S}m.length=u+1;for(let _=0,v=m.length;_<v;_++){let S=m[_];e.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:o}}class jt extends Dt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,m=t/l,u=[],_=[],v=[],S=[];for(let g=0;g<h;g++){let f=g*m-r;for(let M=0;M<c;M++){let w=M*d-s;_.push(w,-f,0),v.push(0,0,1),S.push(M/o),S.push(1-g/l)}}for(let g=0;g<l;g++)for(let f=0;f<o;f++){let M=f+c*g,w=f+c*(g+1),P=f+1+c*(g+1),F=f+1+c*g;u.push(M,w,F),u.push(w,P,F)}this.setIndex(u),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jc=`#ifdef USE_ALPHAHASH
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
#endif`,$c=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eh=`#ifdef USE_AOMAP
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
#endif`,th=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nh=`#ifdef USE_BATCHING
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
#endif`,ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ah=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oh=`#ifdef USE_IRIDESCENCE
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
#endif`,lh=`#ifdef USE_BUMPMAP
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
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_h=`#define PI 3.141592653589793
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
} // validated`,xh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vh=`vec3 transformedNormal = objectNormal;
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
#endif`,yh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Th=`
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
}`,Eh=`#ifdef USE_ENVMAP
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
#endif`,Ah=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Rh=`#ifdef USE_ENVMAP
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
#endif`,Ch=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Ih=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nh=`#ifdef USE_GRADIENTMAP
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
}`,Fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zh=`uniform bool receiveShadow;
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
#endif`,kh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xh=`PhysicalMaterial material;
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
#endif`,qh=`struct PhysicalMaterial {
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
}`,Yh=`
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
#endif`,Zh=`#if defined( RE_IndirectDiffuse )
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
#endif`;var Jh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$h=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );

	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iu=`#if defined( USE_POINTS_UV )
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
#endif`,su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,au=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cu=`#ifdef USE_MORPHTARGETS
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
#endif`,hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gu=`#ifdef USE_NORMALMAP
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
#endif`,_u=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Su=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Au=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ru=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lu=`float getShadowMask() {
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
}`,Du=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uu=`#ifdef USE_SKINNING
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
#endif`,Nu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fu=`#ifdef USE_SKINNING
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
#endif`,Bu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ou=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ku=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gu=`#ifdef USE_TRANSMISSION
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
#endif`,Hu=`#ifdef USE_TRANSMISSION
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
#endif`,Wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zu=`uniform sampler2D t2D;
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
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$u=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ju=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`#include <common>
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
}`,ef=`#if DEPTH_PACKING == 3200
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
}`,tf=`#define DISTANCE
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
}`,nf=`#define DISTANCE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,of=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define LAMBERT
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
}`,ff=`#define MATCAP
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
}`,df=`#define MATCAP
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
}`,pf=`#define NORMAL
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
}`,mf=`#define NORMAL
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
}`,gf=`#define PHONG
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
}`,_f=`#define PHONG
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
}`,xf=`#define STANDARD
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
}`,vf=`#define STANDARD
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
}`,yf=`#define TOON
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
}`,Mf=`#define TOON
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
}`,Sf=`uniform float size;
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
}`,bf=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Ef=`uniform float rotation;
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
}`,Af=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Zc,alphahash_pars_fragment:Jc,alphamap_fragment:$c,alphamap_pars_fragment:Kc,alphatest_fragment:jc,alphatest_pars_fragment:Qc,aomap_fragment:eh,aomap_pars_fragment:th,batching_pars_vertex:nh,batching_vertex:ih,begin_vertex:sh,beginnormal_vertex:rh,bsdfs:ah,iridescence_fragment:oh,bumpmap_pars_fragment:lh,clipping_planes_fragment:ch,clipping_planes_pars_fragment:hh,clipping_planes_pars_vertex:uh,clipping_planes_vertex:fh,color_fragment:dh,color_pars_fragment:ph,color_pars_vertex:mh,color_vertex:gh,common:_h,cube_uv_reflection_fragment:xh,defaultnormal_vertex:vh,displacementmap_pars_vertex:yh,displacementmap_vertex:Mh,emissivemap_fragment:Sh,emissivemap_pars_fragment:bh,colorspace_fragment:wh,colorspace_pars_fragment:Th,envmap_fragment:Eh,envmap_common_pars_fragment:Ah,envmap_pars_fragment:Rh,envmap_pars_vertex:Ch,envmap_physical_pars_fragment:kh,envmap_vertex:Ph,fog_vertex:Ih,fog_pars_vertex:Lh,fog_fragment:Dh,fog_pars_fragment:Uh,gradientmap_pars_fragment:Nh,lightmap_pars_fragment:Fh,lights_lambert_fragment:Bh,lights_lambert_pars_fragment:Oh,lights_pars_begin:zh,lights_toon_fragment:Gh,lights_toon_pars_fragment:Hh,lights_phong_fragment:Wh,lights_phong_pars_fragment:Vh,lights_physical_fragment:Xh,lights_physical_pars_fragment:qh,lights_fragment_begin:Yh,lights_fragment_maps:Zh,lights_fragment_end:Jh,logdepthbuf_fragment:$h,logdepthbuf_pars_fragment:Kh,logdepthbuf_pars_vertex:jh,logdepthbuf_vertex:Qh,map_fragment:eu,map_pars_fragment:tu,map_particle_fragment:nu,map_particle_pars_fragment:iu,metalnessmap_fragment:su,metalnessmap_pars_fragment:ru,morphinstance_vertex:au,morphcolor_vertex:ou,morphnormal_vertex:lu,morphtarget_pars_vertex:cu,morphtarget_vertex:hu,normal_fragment_begin:uu,normal_fragment_maps:fu,normal_pars_fragment:du,normal_pars_vertex:pu,normal_vertex:mu,normalmap_pars_fragment:gu,clearcoat_normal_fragment_begin:_u,clearcoat_normal_fragment_maps:xu,clearcoat_pars_fragment:vu,iridescence_pars_fragment:yu,opaque_fragment:Mu,packing:Su,premultiplied_alpha_fragment:bu,project_vertex:wu,dithering_fragment:Tu,dithering_pars_fragment:Eu,roughnessmap_fragment:Au,roughnessmap_pars_fragment:Ru,shadowmap_pars_fragment:Cu,shadowmap_pars_vertex:Pu,shadowmap_vertex:Iu,shadowmask_pars_fragment:Lu,skinbase_vertex:Du,skinning_pars_vertex:Uu,skinning_vertex:Nu,skinnormal_vertex:Fu,specularmap_fragment:Bu,specularmap_pars_fragment:Ou,tonemapping_fragment:zu,tonemapping_pars_fragment:ku,transmission_fragment:Gu,transmission_pars_fragment:Hu,uv_pars_fragment:Wu,uv_pars_vertex:Vu,uv_vertex:Xu,worldpos_vertex:qu,background_vert:Yu,background_frag:Zu,backgroundCube_vert:Ju,backgroundCube_frag:$u,cube_vert:Ku,cube_frag:ju,depth_vert:Qu,depth_frag:ef,distanceRGBA_vert:tf,distanceRGBA_frag:nf,equirect_vert:sf,equirect_frag:rf,linedashed_vert:af,linedashed_frag:of,meshbasic_vert:lf,meshbasic_frag:cf,meshlambert_vert:hf,meshlambert_frag:uf,meshmatcap_vert:ff,meshmatcap_frag:df,meshnormal_vert:pf,meshnormal_frag:mf,meshphong_vert:gf,meshphong_frag:_f,meshphysical_vert:xf,meshphysical_frag:vf,meshtoon_vert:yf,meshtoon_frag:Mf,points_vert:Sf,points_frag:bf,shadow_vert:wf,shadow_frag:Tf,sprite_vert:Ef,sprite_frag:Af},Le={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Te(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Rn={basic:{uniforms:Kt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Kt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ut(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Kt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Kt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Kt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ut(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Kt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Kt([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Kt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Kt([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Kt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Kt([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Kt([Le.common,Le.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Kt([Le.lights,Le.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Rn.physical={uniforms:Kt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var qs={r:0,b:0,g:0},ni=new Sn,Rf=new vt;function Cf(e,t,n,i,s,r,o){let l=new ut(0),c=r===!0?0:1,h,d,m=null,u=0,_=null;function v(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture)w=(M.backgroundBlurriness>0?n:t).get(w);return w}function S(M){let w=!1,P=v(M);if(P===null)f(l,c);else if(P&&P.isColor)f(P,1),w=!0;let F=e.xr.getEnvironmentBlendMode();if(F==="additive")i.buffers.color.setClear(0,0,0,1,o);else if(F==="alpha-blend")i.buffers.color.setClear(0,0,0,0,o);if(e.autoClear||w)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function g(M,w){let P=v(w);if(P&&(P.isCubeTexture||P.mapping===306)){if(d===void 0)d=new Ft(new hn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Ci(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d);if(ni.copy(w.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)ni.y*=-1,ni.z*=-1;if(d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Rf.makeRotationFromEuler(ni)),d.material.toneMapped=xt.getTransfer(P.colorSpace)!=="srgb",m!==P||u!==P.version||_!==e.toneMapping)d.material.needsUpdate=!0,m=P,u=P.version,_=e.toneMapping;d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)}else if(P&&P.isTexture){if(h===void 0)h=new Ft(new jt(2,2),new Jt({name:"BackgroundMaterial",uniforms:Ci(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=xt.getTransfer(P.colorSpace)!=="srgb",P.matrixAutoUpdate===!0)P.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(P.matrix),m!==P||u!==P.version||_!==e.toneMapping)h.material.needsUpdate=!0,m=P,u=P.version,_=e.toneMapping;h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)}}function f(M,w){M.getRGB(qs,jo(e)),i.buffers.color.setClear(qs.r,qs.g,qs.b,w,o)}return{getClearColor:function(){return l},setClearColor:function(M,w=1){l.set(M),c=w,f(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(l,c)},render:S,addToRenderList:g}}function Pf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function l(y,b,H,X,q){let te=!1,Z=m(X,H,b);if(r!==Z)r=Z,h(r.object);if(te=_(y,X,H,q),te)v(y,X,H,q);if(q!==null)t.update(q,e.ELEMENT_ARRAY_BUFFER);if(te||o){if(o=!1,P(y,b,H,X),q!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer)}}function c(){return e.createVertexArray()}function h(y){return e.bindVertexArray(y)}function d(y){return e.deleteVertexArray(y)}function m(y,b,H){let X=H.wireframe===!0,q=i[y.id];if(q===void 0)q={},i[y.id]=q;let te=q[b.id];if(te===void 0)te={},q[b.id]=te;let Z=te[X];if(Z===void 0)Z=u(c()),te[X]=Z;return Z}function u(y){let b=[],H=[],X=[];for(let q=0;q<n;q++)b[q]=0,H[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:H,attributeDivisors:X,object:y,attributes:{},index:null}}function _(y,b,H,X){let q=r.attributes,te=b.attributes,Z=0,me=H.getAttributes();for(let Q in me)if(me[Q].location>=0){let Me=q[Q],Ne=te[Q];if(Ne===void 0){if(Q==="instanceMatrix"&&y.instanceMatrix)Ne=y.instanceMatrix;if(Q==="instanceColor"&&y.instanceColor)Ne=y.instanceColor}if(Me===void 0)return!0;if(Me.attribute!==Ne)return!0;if(Ne&&Me.data!==Ne.data)return!0;Z++}if(r.attributesNum!==Z)return!0;if(r.index!==X)return!0;return!1}function v(y,b,H,X){let q={},te=b.attributes,Z=0,me=H.getAttributes();for(let Q in me)if(me[Q].location>=0){let Me=te[Q];if(Me===void 0){if(Q==="instanceMatrix"&&y.instanceMatrix)Me=y.instanceMatrix;if(Q==="instanceColor"&&y.instanceColor)Me=y.instanceColor}let Ne={};if(Ne.attribute=Me,Me&&Me.data)Ne.data=Me.data;q[Q]=Ne,Z++}r.attributes=q,r.attributesNum=Z,r.index=X}function S(){let y=r.newAttributes;for(let b=0,H=y.length;b<H;b++)y[b]=0}function g(y){f(y,0)}function f(y,b){let H=r.newAttributes,X=r.enabledAttributes,q=r.attributeDivisors;if(H[y]=1,X[y]===0)e.enableVertexAttribArray(y),X[y]=1;if(q[y]!==b)e.vertexAttribDivisor(y,b),q[y]=b}function M(){let y=r.newAttributes,b=r.enabledAttributes;for(let H=0,X=b.length;H<X;H++)if(b[H]!==y[H])e.disableVertexAttribArray(H),b[H]=0}function w(y,b,H,X,q,te,Z){if(Z===!0)e.vertexAttribIPointer(y,b,H,q,te);else e.vertexAttribPointer(y,b,H,X,q,te)}function P(y,b,H,X){S();let q=X.attributes,te=H.getAttributes(),Z=b.defaultAttributeValues;for(let me in te){let Q=te[me];if(Q.location>=0){let Re=q[me];if(Re===void 0){if(me==="instanceMatrix"&&y.instanceMatrix)Re=y.instanceMatrix;if(me==="instanceColor"&&y.instanceColor)Re=y.instanceColor}if(Re!==void 0){let Me=Re.normalized,Ne=Re.itemSize,tt=t.get(Re);if(tt===void 0)continue;let{buffer:oe,type:Ee,bytesPerElement:Be}=tt,Ue=Ee===e.INT||Ee===e.UNSIGNED_INT||Re.gpuType===1013;if(Re.isInterleavedBufferAttribute){let ye=Re.data,qe=ye.stride,at=Re.offset;if(ye.isInstancedInterleavedBuffer){for(let Ke=0;Ke<Q.locationSize;Ke++)f(Q.location+Ke,ye.meshPerAttribute);if(y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=ye.meshPerAttribute*ye.count}else for(let Ke=0;Ke<Q.locationSize;Ke++)g(Q.location+Ke);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let Ke=0;Ke<Q.locationSize;Ke++)w(Q.location+Ke,Ne/Q.locationSize,Ee,Me,qe*Be,(at+Ne/Q.locationSize*Ke)*Be,Ue)}else{if(Re.isInstancedBufferAttribute){for(let ye=0;ye<Q.locationSize;ye++)f(Q.location+ye,Re.meshPerAttribute);if(y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=Re.meshPerAttribute*Re.count}else for(let ye=0;ye<Q.locationSize;ye++)g(Q.location+ye);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let ye=0;ye<Q.locationSize;ye++)w(Q.location+ye,Ne/Q.locationSize,Ee,Me,Ne*Be,Ne/Q.locationSize*ye*Be,Ue)}}else if(Z!==void 0){let Me=Z[me];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(Q.location,Me);break;case 3:e.vertexAttrib3fv(Q.location,Me);break;case 4:e.vertexAttrib4fv(Q.location,Me);break;default:e.vertexAttrib1fv(Q.location,Me)}}}}M()}function F(){z();for(let y in i){let b=i[y];for(let H in b){let X=b[H];for(let q in X)d(X[q].object),delete X[q];delete b[H]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let b=i[y.id];for(let H in b){let X=b[H];for(let q in X)d(X[q].object),delete X[q];delete b[H]}delete i[y.id]}function E(y){for(let b in i){let H=i[b];if(H[y.id]===void 0)continue;let X=H[y.id];for(let q in X)d(X[q].object),delete X[q];delete H[y.id]}}function z(){if(N(),o=!0,r===s)return;r=s,h(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:z,resetDefaultState:N,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function If(e,t,n){let i;function s(h){i=h}function r(h,d){e.drawArrays(i,h,d),n.update(d,i,1)}function o(h,d,m){if(m===0)return;e.drawArraysInstanced(i,h,d,m),n.update(d,i,m)}function l(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,d,0,m);let _=0;for(let v=0;v<m;v++)_+=d[v];n.update(_,i,1)}function c(h,d,m,u){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<h.length;v++)o(h[v],d[v],u[v]);else{_.multiDrawArraysInstancedWEBGL(i,h,0,d,0,u,0,m);let v=0;for(let S=0;S<m;S++)v+=d[S];for(let S=0;S<u.length;S++)n.update(v,i,u[S])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Lf(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){if(E!==1023&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function l(E){let z=E===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(E!==1009&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!z)return!1;return!0}function c(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",d=c(h);if(d!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d;let m=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),P=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=v>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:m,reverseDepthBuffer:u,maxTextures:_,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:P,vertexTextures:F,maxSamples:R}}function Df(e){let t=this,n=null,i=0,s=!1,r=!1,o=new An,l=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let _=m.length!==0||u||i!==0||s;return s=u,i=m.length,_},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){n=d(m,u,0)},this.setState=function(m,u,_){let{clippingPlanes:v,clipIntersection:S,clipShadows:g}=m,f=e.get(m);if(!s||v===null||v.length===0||r&&!g)if(r)d(null);else h();else{let M=r?0:i,w=M*4,P=f.clippingState||null;c.value=P,P=d(v,u,w,_);for(let F=0;F!==w;++F)P[F]=n[F];f.clippingState=P,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(m,u,_,v){let S=m!==null?m.length:0,g=null;if(S!==0){if(g=c.value,v!==!0||g===null){let f=_+S*4,M=u.matrixWorldInverse;if(l.getNormalMatrix(M),g===null||g.length<f)g=new Float32Array(f);for(let w=0,P=_;w!==S;++w,P+=4)o.copy(m[w]).applyMatrix4(M,l),o.normal.toArray(g,P),g[P+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function Uf(e){let t=new WeakMap;function n(o,l){if(l===303)o.mapping=301;else if(l===304)o.mapping=302;return o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===303||l===304)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new el(c.height);return h.fromEquirectangularTexture(e,o),t.set(o,h),o.addEventListener("dispose",s),n(h.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}class ps extends ma{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var Ei=4,ho=[0.125,0.215,0.35,0.446,0.526,0.582],ri=20,Yr=new ps,uo=new ut,Zr=null,Jr=0,$r=0,Kr=!1,si=(1+Math.sqrt(5))/2,Ti=1/si,fo=[new O(-si,Ti,0),new O(si,Ti,0),new O(-Ti,0,si),new O(Ti,0,si),new O(0,si,-Ti),new O(0,si,Ti),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class ia{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100){Zr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();if(s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0)this._blur(s,0,0,t);return this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=go(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mo(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zr,Jr,$r),this._renderer.xr.enabled=Kr,e.scissorTest=!1,Ys(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===301||e.mapping===302)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Zr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),$r=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=po(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=po(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nf(s)),this._blurMaterial=Ff(s,e,t)}return i}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Yr)}_sceneToCubeUV(e,t,n,i){let o=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,{autoClear:d,toneMapping:m}=h;h.getClearColor(uo),h.toneMapping=0,h.autoClear=!1;let u=new us({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new Ft(new hn,u),v=!1,S=e.background;if(S){if(S.isColor)u.color.copy(S),e.background=null,v=!0}else u.color.copy(uo),v=!0;for(let g=0;g<6;g++){let f=g%3;if(f===0)o.up.set(0,l[g],0),o.lookAt(c[g],0,0);else if(f===1)o.up.set(0,0,l[g]),o.lookAt(0,c[g],0);else o.up.set(0,l[g],0),o.lookAt(0,0,c[g]);let M=this._cubeSize;if(Ys(i,f*M,g>2?M:0,M,M),h.setRenderTarget(i),v)h.render(_,o);h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=go();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=mo();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ys(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Yr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fo[(i-s-1)%fo.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){let l=this._renderer,c=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ft(this._lodPlanes[i],c),m=c.uniforms,u=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*ri-1),v=s/_,S=isFinite(s)?1+Math.floor(h*v):ri;if(S>ri)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${ri}`);let g=[],f=0;for(let R=0;R<ri;++R){let E=R/v,z=Math.exp(-E*E/2);if(g.push(z),R===0)f+=z;else if(R<S)f+=2*z}for(let R=0;R<g.length;R++)g[R]=g[R]/f;if(m.envMap.value=e.texture,m.samples.value=S,m.weights.value=g,m.latitudinal.value=r==="latitudinal",o)m.poleAxis.value=o;let{_lodMax:M}=this;m.dTheta.value=_,m.mipInt.value=M-n;let w=this._sizeLods[i],P=3*w*(i>M-Ei?i-M+Ei:0),F=4*(this._cubeSize-w);Ys(t,P,F,3*w,2*w),l.setRenderTarget(t),l.render(d,Yr)}}function Nf(e){let t=[],n=[],i=[],s=e,r=e-Ei+1+ho.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);n.push(l);let c=1/l;if(o>e-Ei)c=ho[o-e+Ei-1];else if(o===0)c=0;i.push(c);let h=1/(l-2),d=-h,m=1+h,u=[d,d,m,d,m,m,d,d,m,m,d,m],_=6,v=6,S=3,g=2,f=1,M=new Float32Array(S*v*_),w=new Float32Array(g*v*_),P=new Float32Array(f*v*_);for(let R=0;R<_;R++){let E=R%3*2/3-1,z=R>2?0:-1,N=[E,z,0,E+0.6666666666666666,z,0,E+0.6666666666666666,z+1,0,E,z,0,E+0.6666666666666666,z+1,0,E,z+1,0];M.set(N,S*v*R),w.set(u,g*v*R);let y=[R,R,R,R,R,R];P.set(y,f*v*R)}let F=new Dt;if(F.setAttribute("position",new Wt(M,S)),F.setAttribute("uv",new Wt(w,g)),F.setAttribute("faceIndex",new Wt(P,f)),t.push(F),s>Ei)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function po(e,t,n){let i=new nn(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Ff(e,t,n){let i=new Float32Array(ri),s=new O(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mo(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function go(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _a(){return`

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
	`}function Bf(e){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){let c=l.mapping,h=c===303||c===304,d=c===301||c===302;if(h||d){let m=t.get(l),u=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==u){if(n===null)n=new ia(e);return m=h?n.fromEquirectangular(l,m):n.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),m.texture}else if(m!==void 0)return m.texture;else{let _=l.image;if(h&&_&&_.height>0||d&&_&&s(_)){if(n===null)n=new ia(e);return m=h?n.fromEquirectangular(l):n.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),l.addEventListener("dispose",r),m.texture}else return null}}}return l}function s(l){let c=0,h=6;for(let d=0;d<h;d++)if(l[d]!==void 0)c++;return c===h}function r(l){let c=l.target;c.removeEventListener("dispose",r);let h=t.get(c);if(h!==void 0)t.delete(c),h.dispose()}function o(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:o}}function Of(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Qs("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function zf(e,t,n,i){let s={},r=new WeakMap;function o(m){let u=m.target;if(u.index!==null)t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);for(let v in u.morphAttributes){let S=u.morphAttributes[v];for(let g=0,f=S.length;g<f;g++)t.remove(S[g])}u.removeEventListener("dispose",o),delete s[u.id];let _=r.get(u);if(_)t.remove(_),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function l(m,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++,u}function c(m){let u=m.attributes;for(let v in u)t.update(u[v],e.ARRAY_BUFFER);let _=m.morphAttributes;for(let v in _){let S=_[v];for(let g=0,f=S.length;g<f;g++)t.update(S[g],e.ARRAY_BUFFER)}}function h(m){let u=[],_=m.index,v=m.attributes.position,S=0;if(_!==null){let M=_.array;S=_.version;for(let w=0,P=M.length;w<P;w+=3){let F=M[w+0],R=M[w+1],E=M[w+2];u.push(F,R,R,E,E,F)}}else if(v!==void 0){let M=v.array;S=v.version;for(let w=0,P=M.length/3-1;w<P;w+=3){let F=w+0,R=w+1,E=w+2;u.push(F,R,R,E,E,F)}}else return;let g=new((qo(u))?da:fa)(u,1);g.version=S;let f=r.get(m);if(f)t.remove(f);r.set(m,g)}function d(m){let u=r.get(m);if(u){let _=m.index;if(_!==null){if(u.version<_.version)h(m)}}else h(m);return r.get(m)}return{get:l,update:c,getWireframeAttribute:d}}function kf(e,t,n){let i;function s(u){i=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function c(u,_){e.drawElements(i,_,r,u*o),n.update(_,i,1)}function h(u,_,v){if(v===0)return;e.drawElementsInstanced(i,_,r,u*o,v),n.update(_,i,v)}function d(u,_,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,u,0,v);let g=0;for(let f=0;f<v;f++)g+=_[f];n.update(g,i,1)}function m(u,_,v,S){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)h(u[f]/o,_[f],S[f]);else{g.multiDrawElementsInstancedWEBGL(i,_,0,r,u,0,S,0,v);let f=0;for(let M=0;M<v;M++)f+=_[M];for(let M=0;M<S.length;M++)n.update(f,i,S[M])}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function Gf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=l*(r/3);break;case e.LINES:n.lines+=l*(r/2);break;case e.LINE_STRIP:n.lines+=l*(r-1);break;case e.LINE_LOOP:n.lines+=l*r;break;case e.POINTS:n.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Hf(e,t,n){let i=new WeakMap,s=new Pt;function r(o,l,c){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=d!==void 0?d.length:0,u=i.get(l);if(u===void 0||u.count!==m){let N=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",N)};if(u!==void 0)u.texture.dispose();let _=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],w=0;if(_===!0)w=1;if(v===!0)w=2;if(S===!0)w=3;let P=l.attributes.position.count*w,F=1;if(P>t.maxTextureSize)F=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize;let R=new Float32Array(P*F*4*m),E=new ha(R,P,F,m);E.type=1015,E.needsUpdate=!0;let z=w*4;for(let y=0;y<m;y++){let b=g[y],H=f[y],X=M[y],q=P*F*4*y;for(let te=0;te<b.count;te++){let Z=te*z;if(_===!0)s.fromBufferAttribute(b,te),R[q+Z+0]=s.x,R[q+Z+1]=s.y,R[q+Z+2]=s.z,R[q+Z+3]=0;if(v===!0)s.fromBufferAttribute(H,te),R[q+Z+4]=s.x,R[q+Z+5]=s.y,R[q+Z+6]=s.z,R[q+Z+7]=0;if(S===!0)s.fromBufferAttribute(X,te),R[q+Z+8]=s.x,R[q+Z+9]=s.y,R[q+Z+10]=s.z,R[q+Z+11]=X.itemSize===4?s.w:1}}u={count:m,texture:E,size:new Te(P,F)},i.set(l,u),l.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let _=0;for(let S=0;S<h.length;S++)_+=h[S];let v=l.morphTargetsRelative?1:1-_;c.getUniforms().setValue(e,"morphTargetBaseInfluence",v),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Wf(e,t,n,i){let s=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,m=t.get(c,d);if(s.get(m)!==h)t.update(m),s.set(m,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(s.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);s.set(c,h)}}if(c.isSkinnedMesh){let u=c.skeleton;if(s.get(u)!==h)u.update(),s.set(u,h)}return m}function o(){s=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}class Ui extends Gt{constructor(e,t,n,i,s,r,o,l,c,h=1026){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(n===void 0&&h===1026)n=1014;if(n===void 0&&h===1027)n=1020;super(null,i,s,r,o,l,h,n,c);this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}var nl=new Gt,_o=new Ui(1,1),il=new ha,sl=new Jo,rl=new ga,xo=[],vo=[],yo=new Float32Array(16),Mo=new Float32Array(9),So=new Float32Array(4);function Ni(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=xo[s];if(r===void 0)r=new Float32Array(s),xo[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=n,e[o].toArray(r,l)}return r}function Bt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ot(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function rr(e,t){let n=vo[t];if(n===void 0)n=new Int32Array(t),vo[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Vf(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Xf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Bt(n,t))return;e.uniform2fv(this.addr,t),Ot(n,t)}}function qf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Bt(n,t))return;e.uniform3fv(this.addr,t),Ot(n,t)}}function Yf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Bt(n,t))return;e.uniform4fv(this.addr,t),Ot(n,t)}}function Zf(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Bt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(n,t)}else{if(Bt(n,i))return;So.set(i),e.uniformMatrix2fv(this.addr,!1,So),Ot(n,i)}}function Jf(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Bt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(n,t)}else{if(Bt(n,i))return;Mo.set(i),e.uniformMatrix3fv(this.addr,!1,Mo),Ot(n,i)}}function $f(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Bt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(n,t)}else{if(Bt(n,i))return;yo.set(i),e.uniformMatrix4fv(this.addr,!1,yo),Ot(n,i)}}function Kf(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function jf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Bt(n,t))return;e.uniform2iv(this.addr,t),Ot(n,t)}}function Qf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Bt(n,t))return;e.uniform3iv(this.addr,t),Ot(n,t)}}function ed(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Bt(n,t))return;e.uniform4iv(this.addr,t),Ot(n,t)}}function td(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function nd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Bt(n,t))return;e.uniform2uiv(this.addr,t),Ot(n,t)}}function id(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Bt(n,t))return;e.uniform3uiv(this.addr,t),Ot(n,t)}}function sd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Bt(n,t))return;e.uniform4uiv(this.addr,t),Ot(n,t)}}function rd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)_o.compareFunction=515,r=_o;else r=nl;n.setTexture2D(t||r,s)}function ad(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||sl,s)}function od(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||rl,s)}function ld(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||il,s)}function cd(e){switch(e){case 5126:return Vf;case 35664:return Xf;case 35665:return qf;case 35666:return Yf;case 35674:return Zf;case 35675:return Jf;case 35676:return $f;case 5124:case 35670:return Kf;case 35667:case 35671:return jf;case 35668:case 35672:return Qf;case 35669:case 35673:return ed;case 5125:return td;case 36294:return nd;case 36295:return id;case 36296:return sd;case 35678:case 36198:case 36298:case 36306:case 35682:return rd;case 35679:case 36299:case 36307:return ad;case 35680:case 36300:case 36308:case 36293:return od;case 36289:case 36303:case 36311:case 36292:return ld}}function hd(e,t){e.uniform1fv(this.addr,t)}function ud(e,t){let n=Ni(t,this.size,2);e.uniform2fv(this.addr,n)}function fd(e,t){let n=Ni(t,this.size,3);e.uniform3fv(this.addr,n)}function dd(e,t){let n=Ni(t,this.size,4);e.uniform4fv(this.addr,n)}function pd(e,t){let n=Ni(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function md(e,t){let n=Ni(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gd(e,t){let n=Ni(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _d(e,t){e.uniform1iv(this.addr,t)}function xd(e,t){e.uniform2iv(this.addr,t)}function vd(e,t){e.uniform3iv(this.addr,t)}function yd(e,t){e.uniform4iv(this.addr,t)}function Md(e,t){e.uniform1uiv(this.addr,t)}function Sd(e,t){e.uniform2uiv(this.addr,t)}function bd(e,t){e.uniform3uiv(this.addr,t)}function wd(e,t){e.uniform4uiv(this.addr,t)}function Td(e,t,n){let i=this.cache,s=t.length,r=rr(n,s);if(!Bt(i,r))e.uniform1iv(this.addr,r),Ot(i,r);for(let o=0;o!==s;++o)n.setTexture2D(t[o]||nl,r[o])}function Ed(e,t,n){let i=this.cache,s=t.length,r=rr(n,s);if(!Bt(i,r))e.uniform1iv(this.addr,r),Ot(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||sl,r[o])}function Ad(e,t,n){let i=this.cache,s=t.length,r=rr(n,s);if(!Bt(i,r))e.uniform1iv(this.addr,r),Ot(i,r);for(let o=0;o!==s;++o)n.setTextureCube(t[o]||rl,r[o])}function Rd(e,t,n){let i=this.cache,s=t.length,r=rr(n,s);if(!Bt(i,r))e.uniform1iv(this.addr,r),Ot(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||il,r[o])}function Cd(e){switch(e){case 5126:return hd;case 35664:return ud;case 35665:return fd;case 35666:return dd;case 35674:return pd;case 35675:return md;case 35676:return gd;case 5124:case 35670:return _d;case 35667:case 35671:return xd;case 35668:case 35672:return vd;case 35669:case 35673:return yd;case 5125:return Md;case 36294:return Sd;case 36295:return bd;case 36296:return wd;case 35678:case 36198:case 36298:case 36306:case 35682:return Td;case 35679:case 36299:case 36307:return Ed;case 35680:case 36300:case 36308:case 36293:return Ad;case 36289:case 36303:case 36311:case 36292:return Rd}}class al{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cd(t.type)}}class ol{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cd(t.type)}}class ll{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var jr=/(\w+)(\])?(\[|\.)?/g;function bo(e,t){e.seq.push(t),e.map[t.id]=t}function Pd(e,t,n){let i=e.name,s=i.length;jr.lastIndex=0;while(!0){let r=jr.exec(i),o=jr.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c)l=l|0;if(h===void 0||h==="["&&o+2===s){bo(n,h===void 0?new al(l,e,t):new ol(l,e,t));break}else{let m=n.map[l];if(m===void 0)m=new ll(l),bo(n,m);n=m}}}class is{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Pd(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=n[o.id];if(l.needsUpdate!==!1)o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function wo(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Id=37297,Ld=0;function Dd(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}function Ud(e){let t=xt.getPrimaries(xt.workingColorSpace),n=xt.getPrimaries(e),i;if(t===n)i="";else if(t==="p3"&&n==="rec709")i="LinearDisplayP3ToLinearSRGB";else if(t==="rec709"&&n==="p3")i="LinearSRGBToLinearDisplayP3";switch(e){case"srgb-linear":case"display-p3-linear":return[i,"LinearTransferOETF"];case"srgb":case"display-p3":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function To(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Dd(e.getShaderSource(t),o)}else return s}function Nd(e,t){let n=Ud(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Fd(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Zs=new O;function Bd(){xt.getLuminanceCoefficients(Zs);let e=Zs.x.toFixed(4),t=Zs.y.toFixed(4),n=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Od(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function zd(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function kd(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,l=1;if(r.type===e.FLOAT_MAT2)l=2;if(r.type===e.FLOAT_MAT3)l=3;if(r.type===e.FLOAT_MAT4)l=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:l}}return n}function ns(e){return e!==""}function Eo(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ao(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gd=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(e){return e.replace(Gd,Wd)}var Hd=new Map;function Wd(e,t){let n=ct[t];if(n===void 0){let i=Hd.get(t);if(i!==void 0)n=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return sa(n)}var Vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ro(e){return e.replace(Vd,Xd)}function Xd(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Co(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function qd(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===1)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===2)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===3)t="SHADOWMAP_TYPE_VSM";return t}function Yd(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zd(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Jd(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function $d(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Kd(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:l}=n,c=qd(n),h=Yd(n),d=Zd(n),m=Jd(n),u=$d(n),_=Od(n),v=zd(r),S=s.createProgram(),g,f,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ns).join(`
`),g.length>0)g+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ns).join(`
`),f.length>0)f+=`
`}else g=[Co(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),f=[Co(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?ct.tonemapping_pars_fragment:"",n.toneMapping!==0?Fd("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Nd("linearToOutputTexel",n.outputColorSpace),Bd(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ns).join(`
`);if(o=sa(o),o=Eo(o,n),o=Ao(o,n),l=sa(l),l=Eo(l,n),l=Ao(l,n),o=Ro(o),l=Ro(l),n.isRawShaderMaterial!==!0)M=`#version 300 es
`,g=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let w=M+g+o,P=M+f+l,F=wo(s,s.VERTEX_SHADER,w),R=wo(s,s.FRAGMENT_SHADER,P);if(s.attachShader(S,F),s.attachShader(S,R),n.index0AttributeName!==void 0)s.bindAttribLocation(S,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(S,0,"position");s.linkProgram(S);function E(b){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(S).trim(),X=s.getShaderInfoLog(F).trim(),q=s.getShaderInfoLog(R).trim(),te=!0,Z=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(te=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,S,F,R);else{let me=To(s,F,"vertex"),Q=To(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+H+`
`+me+`
`+Q)}else if(H!=="")console.warn("THREE.WebGLProgram: Program Info Log:",H);else if(X===""||q==="")Z=!1;if(Z)b.diagnostics={runnable:te,programLog:H,vertexShader:{log:X,prefix:g},fragmentShader:{log:q,prefix:f}}}s.deleteShader(F),s.deleteShader(R),z=new is(s,S),N=kd(s,S)}let z;this.getUniforms=function(){if(z===void 0)E(this);return z};let N;this.getAttributes=function(){if(N===void 0)E(this);return N};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(y===!1)y=s.getProgramParameter(S,Id);return y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ld++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=F,this.fragmentShader=R,this}var jd=0;class cl{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new hl(e),t.set(e,n);return n}}class hl{constructor(e){this.id=jd++,this.code=e,this.usedTimes=0}}function Qd(e,t,n,i,s,r,o){let l=new ua,c=new cl,h=new Set,d=[],{logarithmicDepthBuffer:m,reverseDepthBuffer:u,vertexTextures:_,precision:v}=s,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){if(h.add(y),y===0)return"uv";return`uv${y}`}function f(y,b,H,X,q){let te=X.fog,Z=q.geometry,me=y.isMeshStandardMaterial?X.environment:null,Q=(y.isMeshStandardMaterial?n:t).get(y.envMap||me),Re=!!Q&&Q.mapping===306?Q.image.height:null,Me=S[y.type];if(y.precision!==null){if(v=s.getMaxPrecision(y.precision),v!==y.precision)console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",v,"instead.")}let Ne=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,tt=Ne!==void 0?Ne.length:0,oe=0;if(Z.morphAttributes.position!==void 0)oe=1;if(Z.morphAttributes.normal!==void 0)oe=2;if(Z.morphAttributes.color!==void 0)oe=3;let Ee,Be,Ue,ye;if(Me){let V=Rn[Me];Ee=V.vertexShader,Be=V.fragmentShader}else Ee=y.vertexShader,Be=y.fragmentShader,c.update(y),Ue=c.getVertexShaderID(y),ye=c.getFragmentShaderID(y);let qe=e.getRenderTarget(),at=q.isInstancedMesh===!0,Ke=q.isBatchedMesh===!0,de=!!y.map,L=!!y.matcap,Y=!!Q,ge=!!y.aoMap,be=!!y.lightMap,Se=!!y.bumpMap,He=!!y.normalMap,Ie=!!y.displacementMap,Xe=!!y.emissiveMap,D=!!y.metalnessMap,A=!!y.roughnessMap,K=y.anisotropy>0,ae=y.clearcoat>0,ce=y.dispersion>0,le=y.iridescence>0,$e=y.sheen>0,Ce=y.transmission>0,De=K&&!!y.anisotropyMap,st=ae&&!!y.clearcoatMap,xe=ae&&!!y.clearcoatNormalMap,Oe=ae&&!!y.clearcoatRoughnessMap,ft=le&&!!y.iridescenceMap,et=le&&!!y.iridescenceThicknessMap,ke=$e&&!!y.sheenColorMap,nt=$e&&!!y.sheenRoughnessMap,it=!!y.specularMap,gt=!!y.specularColorMap,G=!!y.specularIntensityMap,ve=Ce&&!!y.transmissionMap,ue=Ce&&!!y.thicknessMap,a=!!y.gradientMap,p=!!y.alphaMap,x=y.alphaTest>0,T=!!y.alphaHash,I=!!y.extensions,U=0;if(y.toneMapped){if(qe===null||qe.isXRRenderTarget===!0)U=e.toneMapping}let B={shaderID:Me,shaderType:y.type,shaderName:y.name,vertexShader:Ee,fragmentShader:Be,defines:y.defines,customVertexShaderID:Ue,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:v,batching:Ke,batchingColor:Ke&&q._colorsTexture!==null,instancing:at,instancingColor:at&&q.instanceColor!==null,instancingMorph:at&&q.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:qe===null?e.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:"srgb-linear",alphaToCoverage:!!y.alphaToCoverage,map:de,matcap:L,envMap:Y,envMapMode:Y&&Q.mapping,envMapCubeUVHeight:Re,aoMap:ge,lightMap:be,bumpMap:Se,normalMap:He,displacementMap:_&&Ie,emissiveMap:Xe,normalMapObjectSpace:He&&y.normalMapType===1,normalMapTangentSpace:He&&y.normalMapType===0,metalnessMap:D,roughnessMap:A,anisotropy:K,anisotropyMap:De,clearcoat:ae,clearcoatMap:st,clearcoatNormalMap:xe,clearcoatRoughnessMap:Oe,dispersion:ce,iridescence:le,iridescenceMap:ft,iridescenceThicknessMap:et,sheen:$e,sheenColorMap:ke,sheenRoughnessMap:nt,specularMap:it,specularColorMap:gt,specularIntensityMap:G,transmission:Ce,transmissionMap:ve,thicknessMap:ue,gradientMap:a,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:p,alphaTest:x,alphaHash:T,combine:y.combine,mapUv:de&&g(y.map.channel),aoMapUv:ge&&g(y.aoMap.channel),lightMapUv:be&&g(y.lightMap.channel),bumpMapUv:Se&&g(y.bumpMap.channel),normalMapUv:He&&g(y.normalMap.channel),displacementMapUv:Ie&&g(y.displacementMap.channel),emissiveMapUv:Xe&&g(y.emissiveMap.channel),metalnessMapUv:D&&g(y.metalnessMap.channel),roughnessMapUv:A&&g(y.roughnessMap.channel),anisotropyMapUv:De&&g(y.anisotropyMap.channel),clearcoatMapUv:st&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:nt&&g(y.sheenRoughnessMap.channel),specularMapUv:it&&g(y.specularMap.channel),specularColorMapUv:gt&&g(y.specularColorMap.channel),specularIntensityMapUv:G&&g(y.specularIntensityMap.channel),transmissionMapUv:ve&&g(y.transmissionMap.channel),thicknessMapUv:ue&&g(y.thicknessMap.channel),alphaMapUv:p&&g(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(He||K),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Z.attributes.uv&&(de||p),fog:!!te,useFog:y.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:u,skinning:q.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&H.length>0,shadowMapType:e.shadowMap.type,toneMapping:U,decodeVideoTexture:de&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)==="srgb",premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:I&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(I&&y.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return B.vertexUv1s=h.has(1),B.vertexUv2s=h.has(2),B.vertexUv3s=h.has(3),h.clear(),B}function M(y){let b=[];if(y.shaderID)b.push(y.shaderID);else b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let H in y.defines)b.push(H),b.push(y.defines[H]);if(y.isRawShaderMaterial===!1)w(b,y),P(b,y),b.push(e.outputColorSpace);return b.push(y.customProgramCacheKey),b.join()}function w(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function P(y,b){if(l.disableAll(),b.supportsVertexTextures)l.enable(0);if(b.instancing)l.enable(1);if(b.instancingColor)l.enable(2);if(b.instancingMorph)l.enable(3);if(b.matcap)l.enable(4);if(b.envMap)l.enable(5);if(b.normalMapObjectSpace)l.enable(6);if(b.normalMapTangentSpace)l.enable(7);if(b.clearcoat)l.enable(8);if(b.iridescence)l.enable(9);if(b.alphaTest)l.enable(10);if(b.vertexColors)l.enable(11);if(b.vertexAlphas)l.enable(12);if(b.vertexUv1s)l.enable(13);if(b.vertexUv2s)l.enable(14);if(b.vertexUv3s)l.enable(15);if(b.vertexTangents)l.enable(16);if(b.anisotropy)l.enable(17);if(b.alphaHash)l.enable(18);if(b.batching)l.enable(19);if(b.dispersion)l.enable(20);if(b.batchingColor)l.enable(21);if(y.push(l.mask),l.disableAll(),b.fog)l.enable(0);if(b.useFog)l.enable(1);if(b.flatShading)l.enable(2);if(b.logarithmicDepthBuffer)l.enable(3);if(b.reverseDepthBuffer)l.enable(4);if(b.skinning)l.enable(5);if(b.morphTargets)l.enable(6);if(b.morphNormals)l.enable(7);if(b.morphColors)l.enable(8);if(b.premultipliedAlpha)l.enable(9);if(b.shadowMapEnabled)l.enable(10);if(b.doubleSided)l.enable(11);if(b.flipSided)l.enable(12);if(b.useDepthPacking)l.enable(13);if(b.dithering)l.enable(14);if(b.transmission)l.enable(15);if(b.sheen)l.enable(16);if(b.opaque)l.enable(17);if(b.pointsUvs)l.enable(18);if(b.decodeVideoTexture)l.enable(19);if(b.alphaToCoverage)l.enable(20);y.push(l.mask)}function F(y){let b=S[y.type],H;if(b){let X=Rn[b];H=pa.clone(X.uniforms)}else H=y.uniforms;return H}function R(y,b){let H;for(let X=0,q=d.length;X<q;X++){let te=d[X];if(te.cacheKey===b){H=te,++H.usedTimes;break}}if(H===void 0)H=new Kd(e,b,y,r),d.push(H);return H}function E(y){if(--y.usedTimes===0){let b=d.indexOf(y);d[b]=d[d.length-1],d.pop(),y.destroy()}}function z(y){c.remove(y)}function N(){c.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:F,acquireProgram:R,releaseProgram:E,releaseShaderCache:z,programs:d,dispose:N}}function ep(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let l=e.get(o);if(l===void 0)l={},e.set(o,l);return l}function i(o){e.delete(o)}function s(o,l,c){e.get(o)[l]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function tp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Po(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Io(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(m,u,_,v,S,g){let f=e[t];if(f===void 0)f={id:m.id,object:m,geometry:u,material:_,groupOrder:v,renderOrder:m.renderOrder,z:S,group:g},e[t]=f;else f.id=m.id,f.object=m,f.geometry=u,f.material=_,f.groupOrder=v,f.renderOrder=m.renderOrder,f.z=S,f.group=g;return t++,f}function l(m,u,_,v,S,g){let f=o(m,u,_,v,S,g);if(_.transmission>0)i.push(f);else if(_.transparent===!0)s.push(f);else n.push(f)}function c(m,u,_,v,S,g){let f=o(m,u,_,v,S,g);if(_.transmission>0)i.unshift(f);else if(_.transparent===!0)s.unshift(f);else n.unshift(f)}function h(m,u){if(n.length>1)n.sort(m||tp);if(i.length>1)i.sort(u||Po);if(s.length>1)s.sort(u||Po)}function d(){for(let m=t,u=e.length;m<u;m++){let _=e[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function np(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Io,e.set(i,[o]);else if(s>=r.length)o=new Io,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ip(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new ut};break;case"SpotLight":n={position:new O,direction:new O,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new ut,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":n={color:new ut,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function sp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var rp=0;function ap(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function op(e){let t=new ip,n=sp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new O);let s=new O,r=new vt,o=new vt;function l(h){let d=0,m=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let _=0,v=0,S=0,g=0,f=0,M=0,w=0,P=0,F=0,R=0,E=0;h.sort(ap);for(let N=0,y=h.length;N<y;N++){let b=h[N],{color:H,intensity:X,distance:q}=b,te=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=H.r*X,m+=H.g*X,u+=H.b*X;else if(b.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(b.sh.coefficients[Z],X);E++}else if(b.isDirectionalLight){let Z=t.get(b);if(Z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let me=b.shadow,Q=n.get(b);Q.shadowIntensity=me.intensity,Q.shadowBias=me.bias,Q.shadowNormalBias=me.normalBias,Q.shadowRadius=me.radius,Q.shadowMapSize=me.mapSize,i.directionalShadow[_]=Q,i.directionalShadowMap[_]=te,i.directionalShadowMatrix[_]=b.shadow.matrix,M++}i.directional[_]=Z,_++}else if(b.isSpotLight){let Z=t.get(b);Z.position.setFromMatrixPosition(b.matrixWorld),Z.color.copy(H).multiplyScalar(X),Z.distance=q,Z.coneCos=Math.cos(b.angle),Z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Z.decay=b.decay,i.spot[S]=Z;let me=b.shadow;if(b.map){if(i.spotLightMap[F]=b.map,F++,me.updateMatrices(b),b.castShadow)R++}if(i.spotLightMatrix[S]=me.matrix,b.castShadow){let Q=n.get(b);Q.shadowIntensity=me.intensity,Q.shadowBias=me.bias,Q.shadowNormalBias=me.normalBias,Q.shadowRadius=me.radius,Q.shadowMapSize=me.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=te,P++}S++}else if(b.isRectAreaLight){let Z=t.get(b);Z.color.copy(H).multiplyScalar(X),Z.halfWidth.set(b.width*0.5,0,0),Z.halfHeight.set(0,b.height*0.5,0),i.rectArea[g]=Z,g++}else if(b.isPointLight){let Z=t.get(b);if(Z.color.copy(b.color).multiplyScalar(b.intensity),Z.distance=b.distance,Z.decay=b.decay,b.castShadow){let me=b.shadow,Q=n.get(b);Q.shadowIntensity=me.intensity,Q.shadowBias=me.bias,Q.shadowNormalBias=me.normalBias,Q.shadowRadius=me.radius,Q.shadowMapSize=me.mapSize,Q.shadowCameraNear=me.camera.near,Q.shadowCameraFar=me.camera.far,i.pointShadow[v]=Q,i.pointShadowMap[v]=te,i.pointShadowMatrix[v]=b.shadow.matrix,w++}i.point[v]=Z,v++}else if(b.isHemisphereLight){let Z=t.get(b);Z.skyColor.copy(b.color).multiplyScalar(X),Z.groundColor.copy(b.groundColor).multiplyScalar(X),i.hemi[f]=Z,f++}}if(g>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2;else i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=u;let z=i.hash;if(z.directionalLength!==_||z.pointLength!==v||z.spotLength!==S||z.rectAreaLength!==g||z.hemiLength!==f||z.numDirectionalShadows!==M||z.numPointShadows!==w||z.numSpotShadows!==P||z.numSpotMaps!==F||z.numLightProbes!==E)i.directional.length=_,i.spot.length=S,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=P,i.spotShadowMap.length=P,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=P+F-R,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,z.directionalLength=_,z.pointLength=v,z.spotLength=S,z.rectAreaLength=g,z.hemiLength=f,z.numDirectionalShadows=M,z.numPointShadows=w,z.numSpotShadows=P,z.numSpotMaps=F,z.numLightProbes=E,i.version=rp++}function c(h,d){let m=0,u=0,_=0,v=0,S=0,g=d.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){let w=h[f];if(w.isDirectionalLight){let P=i.directional[m];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),m++}else if(w.isSpotLight){let P=i.spot[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let P=i.rectArea[v];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),P.halfWidth.set(w.width*0.5,0,0),P.halfHeight.set(0,w.height*0.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let P=i.point[u];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){let P=i.hemi[S];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),S++}}}return{setup:l,setupView:c,state:i}}function Lo(e){let t=new op(e),n=[],i=[];function s(d){h.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function o(d){i.push(d)}function l(){t.setup(n)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function lp(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),l;if(o===void 0)l=new Lo(e),t.set(s,[l]);else if(r>=o.length)l=new Lo(e),o.push(l);else l=o[r];return l}function i(){t=new WeakMap}return{get:n,dispose:i}}class ms extends hs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ul extends hs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}var cp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hp=`uniform sampler2D shadow_pass;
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
}`;function up(e,t,n){let i=new ds,s=new Te,r=new Te,o=new Pt,l=new ms({depthPacking:3201}),c=new ul,h={},d=n.maxTextureSize,m={[0]:1,[1]:0,[2]:2},u=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:cp,fragmentShader:hp}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let v=new Dt;v.setAttribute("position",new Wt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Ft(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let f=this.type;this.render=function(R,E,z){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(R.length===0)return;let N=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),H=e.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let X=f!==3&&this.type===3,q=f===3&&this.type!==3;for(let te=0,Z=R.length;te<Z;te++){let me=R[te],Q=me.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Re=Q.getFrameExtents();if(s.multiply(Re),r.copy(Q.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/Re.x),s.x=r.x*Re.x,Q.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/Re.y),s.y=r.y*Re.y,Q.mapSize.y=r.y}if(Q.map===null||X===!0||q===!0){let Ne=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(Q.map!==null)Q.map.dispose();Q.map=new nn(s.x,s.y,Ne),Q.map.texture.name=me.name+".shadowMap",Q.camera.updateProjectionMatrix()}e.setRenderTarget(Q.map),e.clear();let Me=Q.getViewportCount();for(let Ne=0;Ne<Me;Ne++){let tt=Q.getViewport(Ne);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),H.viewport(o),Q.updateMatrices(me,Ne),i=Q.getFrustum(),P(E,z,Q.camera,me,this.type)}if(Q.isPointLightShadow!==!0&&this.type===3)M(Q,z);Q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(N,y,b)};function M(R,E){let z=t.update(S);if(u.defines.VSM_SAMPLES!==R.blurSamples)u.defines.VSM_SAMPLES=R.blurSamples,_.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new nn(s.x,s.y);u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(E,null,z,u,S,null),_.uniforms.shadow_pass.value=R.mapPass.texture,_.uniforms.resolution.value=R.mapSize,_.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(E,null,z,_,S,null)}function w(R,E,z,N){let y=null,b=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)y=b;else if(y=z.isPointLight===!0?c:l,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let H=y.uuid,X=E.uuid,q=h[H];if(q===void 0)q={},h[H]=q;let te=q[X];if(te===void 0)te=y.clone(),q[X]=te,E.addEventListener("dispose",F);y=te}if(y.visible=E.visible,y.wireframe=E.wireframe,N===3)y.side=E.shadowSide!==null?E.shadowSide:E.side;else y.side=E.shadowSide!==null?E.shadowSide:m[E.side];if(y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,z.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=e.properties.get(y);H.light=z}return y}function P(R,E,z,N,y){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&y===3)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let X=t.update(R),q=R.material;if(Array.isArray(q)){let te=X.groups;for(let Z=0,me=te.length;Z<me;Z++){let Q=te[Z],Re=q[Q.materialIndex];if(Re&&Re.visible){let Me=w(R,Re,N,y);R.onBeforeShadow(e,R,E,z,X,Me,Q),e.renderBufferDirect(z,null,X,Me,R,Q),R.onAfterShadow(e,R,E,z,X,Me,Q)}}}else if(q.visible){let te=w(R,q,N,y);R.onBeforeShadow(e,R,E,z,X,te,null),e.renderBufferDirect(z,null,X,te,R,null),R.onAfterShadow(e,R,E,z,X,te,null)}}}let H=R.children;for(let X=0,q=H.length;X<q;X++)P(H[X],E,z,N,y)}function F(R){R.target.removeEventListener("dispose",F);for(let z in h){let N=h[z],y=R.target.uuid;if(y in N)N[y].dispose(),delete N[y]}}}var fp={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function dp(e){function t(){let G=!1,ve=new Pt,ue=null,a=new Pt(0,0,0,0);return{setMask:function(p){if(ue!==p&&!G)e.colorMask(p,p,p,p),ue=p},setLocked:function(p){G=p},setClear:function(p,x,T,I,U){if(U===!0)p*=I,x*=I,T*=I;if(ve.set(p,x,T,I),a.equals(ve)===!1)e.clearColor(p,x,T,I),a.copy(ve)},reset:function(){G=!1,ue=null,a.set(-1,0,0,0)}}}function n(){let G=!1,ve=!1,ue=null,a=null,p=null;return{setReversed:function(x){ve=x},setTest:function(x){if(x)Ue(e.DEPTH_TEST);else ye(e.DEPTH_TEST)},setMask:function(x){if(ue!==x&&!G)e.depthMask(x),ue=x},setFunc:function(x){if(ve)x=fp[x];if(a!==x){switch(x){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=x}},setLocked:function(x){G=x},setClear:function(x){if(p!==x)e.clearDepth(x),p=x},reset:function(){G=!1,ue=null,a=null,p=null}}}function i(){let G=!1,ve=null,ue=null,a=null,p=null,x=null,T=null,I=null,U=null;return{setTest:function(B){if(!G)if(B)Ue(e.STENCIL_TEST);else ye(e.STENCIL_TEST)},setMask:function(B){if(ve!==B&&!G)e.stencilMask(B),ve=B},setFunc:function(B,V,ee){if(ue!==B||a!==V||p!==ee)e.stencilFunc(B,V,ee),ue=B,a=V,p=ee},setOp:function(B,V,ee){if(x!==B||T!==V||I!==ee)e.stencilOp(B,V,ee),x=B,T=V,I=ee},setLocked:function(B){G=B},setClear:function(B){if(U!==B)e.clearStencil(B),U=B},reset:function(){G=!1,ve=null,ue=null,a=null,p=null,x=null,T=null,I=null,U=null}}}let s=new t,r=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},m=new WeakMap,u=[],_=null,v=!1,S=null,g=null,f=null,M=null,w=null,P=null,F=null,R=new ut(0,0,0),E=0,z=!1,N=null,y=null,b=null,H=null,X=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,Z=0,me=e.getParameter(e.VERSION);if(me.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(me)[1]),te=Z>=1;else if(me.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(me)[1]),te=Z>=2;let Q=null,Re={},Me=e.getParameter(e.SCISSOR_BOX),Ne=e.getParameter(e.VIEWPORT),tt=new Pt().fromArray(Me),oe=new Pt().fromArray(Ne);function Ee(G,ve,ue,a){let p=new Uint8Array(4),x=e.createTexture();e.bindTexture(G,x),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let T=0;T<ue;T++)if(G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY)e.texImage3D(ve,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,p);else e.texImage2D(ve+T,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,p);return x}let Be={};Be[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Be[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Be[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ue(e.DEPTH_TEST),r.setFunc(3),be(!1),Se(1),Ue(e.CULL_FACE),Y(0);function Ue(G){if(h[G]!==!0)e.enable(G),h[G]=!0}function ye(G){if(h[G]!==!1)e.disable(G),h[G]=!1}function qe(G,ve){if(d[G]!==ve){if(e.bindFramebuffer(G,ve),d[G]=ve,G===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=ve;if(G===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=ve;return!0}return!1}function at(G,ve){let ue=u,a=!1;if(G){if(ue=m.get(ve),ue===void 0)ue=[],m.set(ve,ue);let p=G.textures;if(ue.length!==p.length||ue[0]!==e.COLOR_ATTACHMENT0){for(let x=0,T=p.length;x<T;x++)ue[x]=e.COLOR_ATTACHMENT0+x;ue.length=p.length,a=!0}}else if(ue[0]!==e.BACK)ue[0]=e.BACK,a=!0;if(a)e.drawBuffers(ue)}function Ke(G){if(_!==G)return e.useProgram(G),_=G,!0;return!1}let de={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let L={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function Y(G,ve,ue,a,p,x,T,I,U,B){if(G===0){if(v===!0)ye(e.BLEND),v=!1;return}if(v===!1)Ue(e.BLEND),v=!0;if(G!==5){if(G!==S||B!==z){if(g!==100||w!==100)e.blendEquation(e.FUNC_ADD),g=100,w=100;if(B)switch(G){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}f=null,M=null,P=null,F=null,R.set(0,0,0),E=0,S=G,z=B}return}if(p=p||ve,x=x||ue,T=T||a,ve!==g||p!==w)e.blendEquationSeparate(de[ve],de[p]),g=ve,w=p;if(ue!==f||a!==M||x!==P||T!==F)e.blendFuncSeparate(L[ue],L[a],L[x],L[T]),f=ue,M=a,P=x,F=T;if(I.equals(R)===!1||U!==E)e.blendColor(I.r,I.g,I.b,U),R.copy(I),E=U;S=G,z=!1}function ge(G,ve){G.side===2?ye(e.CULL_FACE):Ue(e.CULL_FACE);let ue=G.side===1;if(ve)ue=!ue;be(ue),G.blending===1&&G.transparent===!1?Y(0):Y(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);let a=G.stencilWrite;if(o.setTest(a),a)o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass);Ie(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ue(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(G){if(N!==G){if(G)e.frontFace(e.CW);else e.frontFace(e.CCW);N=G}}function Se(G){if(G!==0){if(Ue(e.CULL_FACE),G!==y)if(G===1)e.cullFace(e.BACK);else if(G===2)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ye(e.CULL_FACE);y=G}function He(G){if(G!==b){if(te)e.lineWidth(G);b=G}}function Ie(G,ve,ue){if(G){if(Ue(e.POLYGON_OFFSET_FILL),H!==ve||X!==ue)e.polygonOffset(ve,ue),H=ve,X=ue}else ye(e.POLYGON_OFFSET_FILL)}function Xe(G){if(G)Ue(e.SCISSOR_TEST);else ye(e.SCISSOR_TEST)}function D(G){if(G===void 0)G=e.TEXTURE0+q-1;if(Q!==G)e.activeTexture(G),Q=G}function A(G,ve,ue){if(ue===void 0)if(Q===null)ue=e.TEXTURE0+q-1;else ue=Q;let a=Re[ue];if(a===void 0)a={type:void 0,texture:void 0},Re[ue]=a;if(a.type!==G||a.texture!==ve){if(Q!==ue)e.activeTexture(ue),Q=ue;e.bindTexture(G,ve||Be[G]),a.type=G,a.texture=ve}}function K(){let G=Re[Q];if(G!==void 0&&G.type!==void 0)e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0}function ae(){try{e.compressedTexImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{e.compressedTexImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{e.texSubImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(){try{e.texSubImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{e.texStorage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{e.texStorage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{e.texImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{e.texImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(G){if(tt.equals(G)===!1)e.scissor(G.x,G.y,G.z,G.w),tt.copy(G)}function ke(G){if(oe.equals(G)===!1)e.viewport(G.x,G.y,G.z,G.w),oe.copy(G)}function nt(G,ve){let ue=c.get(ve);if(ue===void 0)ue=new WeakMap,c.set(ve,ue);let a=ue.get(G);if(a===void 0)a=e.getUniformBlockIndex(ve,G.name),ue.set(G,a)}function it(G,ve){let a=c.get(ve).get(G);if(l.get(ve)!==a)e.uniformBlockBinding(ve,a,G.__bindingPointIndex),l.set(ve,a)}function gt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Q=null,Re={},d={},m=new WeakMap,u=[],_=null,v=!1,S=null,g=null,f=null,M=null,w=null,P=null,F=null,R=new ut(0,0,0),E=0,z=!1,N=null,y=null,b=null,H=null,X=null,tt.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ue,disable:ye,bindFramebuffer:qe,drawBuffers:at,useProgram:Ke,setBlending:Y,setMaterial:ge,setFlipSided:be,setCullFace:Se,setLineWidth:He,setPolygonOffset:Ie,setScissorTest:Xe,activeTexture:D,bindTexture:A,unbindTexture:K,compressedTexImage2D:ae,compressedTexImage3D:ce,texImage2D:Oe,texImage3D:ft,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:st,texStorage3D:xe,texSubImage2D:le,texSubImage3D:$e,compressedTexSubImage2D:Ce,compressedTexSubImage3D:De,scissor:et,viewport:ke,reset:gt}}function Do(e,t,n,i){let s=pp(i);switch(n){case 1021:return e*t;case 1024:return e*t;case 1025:return e*t*2;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}function mp(e,t,n,i,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Te,d=new WeakMap,m,u=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(D){}function v(D,A){return _?new OffscreenCanvas(D,A):tr("canvas")}function S(D,A,K){let ae=1,ce=Xe(D);if(ce.width>K||ce.height>K)ae=K/Math.max(ce.width,ce.height);if(ae<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let le=Math.floor(ae*ce.width),$e=Math.floor(ae*ce.height);if(m===void 0)m=v(le,$e);let Ce=A?v(le,$e):m;return Ce.width=le,Ce.height=$e,Ce.getContext("2d").drawImage(D,0,0,le,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+le+"x"+$e+")."),Ce}else{if("data"in D)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+").");return D}return D}function g(D){return D.generateMipmaps&&D.minFilter!==1003&&D.minFilter!==1006}function f(D){e.generateMipmap(D)}function M(D,A,K,ae,ce=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let le=A;if(A===e.RED){if(K===e.FLOAT)le=e.R32F;if(K===e.HALF_FLOAT)le=e.R16F;if(K===e.UNSIGNED_BYTE)le=e.R8}if(A===e.RED_INTEGER){if(K===e.UNSIGNED_BYTE)le=e.R8UI;if(K===e.UNSIGNED_SHORT)le=e.R16UI;if(K===e.UNSIGNED_INT)le=e.R32UI;if(K===e.BYTE)le=e.R8I;if(K===e.SHORT)le=e.R16I;if(K===e.INT)le=e.R32I}if(A===e.RG){if(K===e.FLOAT)le=e.RG32F;if(K===e.HALF_FLOAT)le=e.RG16F;if(K===e.UNSIGNED_BYTE)le=e.RG8}if(A===e.RG_INTEGER){if(K===e.UNSIGNED_BYTE)le=e.RG8UI;if(K===e.UNSIGNED_SHORT)le=e.RG16UI;if(K===e.UNSIGNED_INT)le=e.RG32UI;if(K===e.BYTE)le=e.RG8I;if(K===e.SHORT)le=e.RG16I;if(K===e.INT)le=e.RG32I}if(A===e.RGB_INTEGER){if(K===e.UNSIGNED_BYTE)le=e.RGB8UI;if(K===e.UNSIGNED_SHORT)le=e.RGB16UI;if(K===e.UNSIGNED_INT)le=e.RGB32UI;if(K===e.BYTE)le=e.RGB8I;if(K===e.SHORT)le=e.RGB16I;if(K===e.INT)le=e.RGB32I}if(A===e.RGBA_INTEGER){if(K===e.UNSIGNED_BYTE)le=e.RGBA8UI;if(K===e.UNSIGNED_SHORT)le=e.RGBA16UI;if(K===e.UNSIGNED_INT)le=e.RGBA32UI;if(K===e.BYTE)le=e.RGBA8I;if(K===e.SHORT)le=e.RGBA16I;if(K===e.INT)le=e.RGBA32I}if(A===e.RGB){if(K===e.UNSIGNED_INT_5_9_9_9_REV)le=e.RGB9_E5}if(A===e.RGBA){let $e=ce?"linear":xt.getTransfer(ae);if(K===e.FLOAT)le=e.RGBA32F;if(K===e.HALF_FLOAT)le=e.RGBA16F;if(K===e.UNSIGNED_BYTE)le=$e==="srgb"?e.SRGB8_ALPHA8:e.RGBA8;if(K===e.UNSIGNED_SHORT_4_4_4_4)le=e.RGBA4;if(K===e.UNSIGNED_SHORT_5_5_5_1)le=e.RGB5_A1}if(le===e.R16F||le===e.R32F||le===e.RG16F||le===e.RG32F||le===e.RGBA16F||le===e.RGBA32F)t.get("EXT_color_buffer_float");return le}function w(D,A){let K;if(D){if(A===null||A===1014||A===1020)K=e.DEPTH24_STENCIL8;else if(A===1015)K=e.DEPTH32F_STENCIL8;else if(A===1012)K=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(A===null||A===1014||A===1020)K=e.DEPTH_COMPONENT24;else if(A===1015)K=e.DEPTH_COMPONENT32F;else if(A===1012)K=e.DEPTH_COMPONENT16;return K}function P(D,A){if(g(D)===!0||D.isFramebufferTexture&&D.minFilter!==1003&&D.minFilter!==1006)return Math.log2(Math.max(A.width,A.height))+1;else if(D.mipmaps!==void 0&&D.mipmaps.length>0)return D.mipmaps.length;else if(D.isCompressedTexture&&Array.isArray(D.image))return A.mipmaps.length;else return 1}function F(D){let A=D.target;if(A.removeEventListener("dispose",F),E(A),A.isVideoTexture)d.delete(A)}function R(D){let A=D.target;A.removeEventListener("dispose",R),N(A)}function E(D){let A=i.get(D);if(A.__webglInit===void 0)return;let K=D.source,ae=u.get(K);if(ae){let ce=ae[A.__cacheKey];if(ce.usedTimes--,ce.usedTimes===0)z(D);if(Object.keys(ae).length===0)u.delete(K)}i.remove(D)}function z(D){let A=i.get(D);e.deleteTexture(A.__webglTexture);let K=D.source,ae=u.get(K);delete ae[A.__cacheKey],o.memory.textures--}function N(D){let A=i.get(D);if(D.depthTexture)D.depthTexture.dispose();if(D.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let ce=0;ce<A.__webglFramebuffer[ae].length;ce++)e.deleteFramebuffer(A.__webglFramebuffer[ae][ce]);else e.deleteFramebuffer(A.__webglFramebuffer[ae]);if(A.__webglDepthbuffer)e.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)e.deleteFramebuffer(A.__webglFramebuffer[ae]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer)e.deleteRenderbuffer(A.__webglDepthbuffer);if(A.__webglMultisampledFramebuffer)e.deleteFramebuffer(A.__webglMultisampledFramebuffer);if(A.__webglColorRenderbuffer){for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)if(A.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(A.__webglColorRenderbuffer[ae])}if(A.__webglDepthRenderbuffer)e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let K=D.textures;for(let ae=0,ce=K.length;ae<ce;ae++){let le=i.get(K[ae]);if(le.__webglTexture)e.deleteTexture(le.__webglTexture),o.memory.textures--;i.remove(K[ae])}i.remove(D)}let y=0;function b(){y=0}function H(){let D=y;if(D>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures);return y+=1,D}function X(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function q(D,A){let K=i.get(D);if(D.isVideoTexture)He(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){let ae=D.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(K,D,A);return}}n.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+A)}function te(D,A){let K=i.get(D);if(D.version>0&&K.__version!==D.version){oe(K,D,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+A)}function Z(D,A){let K=i.get(D);if(D.version>0&&K.__version!==D.version){oe(K,D,A);return}n.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+A)}function me(D,A){let K=i.get(D);if(D.version>0&&K.__version!==D.version){Ee(K,D,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+A)}let Q={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},Re={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Me={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function Ne(D,A){if(A.type===1015&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===1006||A.magFilter===1007||A.magFilter===1005||A.magFilter===1008||A.minFilter===1006||A.minFilter===1007||A.minFilter===1005||A.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(D,e.TEXTURE_WRAP_S,Q[A.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,Q[A.wrapT]),D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texParameteri(D,e.TEXTURE_WRAP_R,Q[A.wrapR]);if(e.texParameteri(D,e.TEXTURE_MAG_FILTER,Re[A.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,Re[A.minFilter]),A.compareFunction)e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,Me[A.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===1003)return;if(A.minFilter!==1005&&A.minFilter!==1008)return;if(A.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function tt(D,A){let K=!1;if(D.__webglInit===void 0)D.__webglInit=!0,A.addEventListener("dispose",F);let ae=A.source,ce=u.get(ae);if(ce===void 0)ce={},u.set(ae,ce);let le=X(A);if(le!==D.__cacheKey){if(ce[le]===void 0)ce[le]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,K=!0;ce[le].usedTimes++;let $e=ce[D.__cacheKey];if($e!==void 0){if(ce[D.__cacheKey].usedTimes--,$e.usedTimes===0)z(A)}D.__cacheKey=le,D.__webglTexture=ce[le].texture}return K}function oe(D,A,K){let ae=e.TEXTURE_2D;if(A.isDataArrayTexture||A.isCompressedArrayTexture)ae=e.TEXTURE_2D_ARRAY;if(A.isData3DTexture)ae=e.TEXTURE_3D;let ce=tt(D,A),le=A.source;n.bindTexture(ae,D.__webglTexture,e.TEXTURE0+K);let $e=i.get(le);if(le.version!==$e.__version||ce===!0){n.activeTexture(e.TEXTURE0+K);let Ce=xt.getPrimaries(xt.workingColorSpace),De=A.colorSpace===""?null:xt.getPrimaries(A.colorSpace),st=A.colorSpace===""||Ce===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let xe=S(A.image,!1,s.maxTextureSize);xe=Ie(A,xe);let Oe=r.convert(A.format,A.colorSpace),ft=r.convert(A.type),et=M(A.internalFormat,Oe,ft,A.colorSpace,A.isVideoTexture);Ne(ae,A);let ke,nt=A.mipmaps,it=A.isVideoTexture!==!0,gt=$e.__version===void 0||ce===!0,G=le.dataReady,ve=P(A,xe);if(A.isDepthTexture){if(et=w(A.format===1027,A.type),gt)if(it)n.texStorage2D(e.TEXTURE_2D,1,et,xe.width,xe.height);else n.texImage2D(e.TEXTURE_2D,0,et,xe.width,xe.height,0,Oe,ft,null)}else if(A.isDataTexture)if(nt.length>0){if(it&&gt)n.texStorage2D(e.TEXTURE_2D,ve,et,nt[0].width,nt[0].height);for(let ue=0,a=nt.length;ue<a;ue++)if(ke=nt[ue],it){if(G)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,ke.width,ke.height,Oe,ft,ke.data)}else n.texImage2D(e.TEXTURE_2D,ue,et,ke.width,ke.height,0,Oe,ft,ke.data);A.generateMipmaps=!1}else if(it){if(gt)n.texStorage2D(e.TEXTURE_2D,ve,et,xe.width,xe.height);if(G)n.texSubImage2D(e.TEXTURE_2D,0,0,0,xe.width,xe.height,Oe,ft,xe.data)}else n.texImage2D(e.TEXTURE_2D,0,et,xe.width,xe.height,0,Oe,ft,xe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){if(it&&gt)n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,et,nt[0].width,nt[0].height,xe.depth);for(let ue=0,a=nt.length;ue<a;ue++)if(ke=nt[ue],A.format!==1023)if(Oe!==null)if(it){if(G)if(A.layerUpdates.size>0){let p=Do(ke.width,ke.height,A.format,A.type);for(let x of A.layerUpdates){let T=ke.data.subarray(x*p/ke.data.BYTES_PER_ELEMENT,(x+1)*p/ke.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,x,ke.width,ke.height,1,Oe,T,0,0)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,ke.width,ke.height,xe.depth,Oe,ke.data,0,0)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ue,et,ke.width,ke.height,xe.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(it){if(G)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,ke.width,ke.height,xe.depth,Oe,ft,ke.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ue,et,ke.width,ke.height,xe.depth,0,Oe,ft,ke.data)}else{if(it&&gt)n.texStorage2D(e.TEXTURE_2D,ve,et,nt[0].width,nt[0].height);for(let ue=0,a=nt.length;ue<a;ue++)if(ke=nt[ue],A.format!==1023)if(Oe!==null)if(it){if(G)n.compressedTexSubImage2D(e.TEXTURE_2D,ue,0,0,ke.width,ke.height,Oe,ke.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ue,et,ke.width,ke.height,0,ke.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(it){if(G)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,ke.width,ke.height,Oe,ft,ke.data)}else n.texImage2D(e.TEXTURE_2D,ue,et,ke.width,ke.height,0,Oe,ft,ke.data)}else if(A.isDataArrayTexture)if(it){if(gt)n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,et,xe.width,xe.height,xe.depth);if(G)if(A.layerUpdates.size>0){let ue=Do(xe.width,xe.height,A.format,A.type);for(let a of A.layerUpdates){let p=xe.data.subarray(a*ue/xe.data.BYTES_PER_ELEMENT,(a+1)*ue/xe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,xe.width,xe.height,1,Oe,ft,p)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Oe,ft,xe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,et,xe.width,xe.height,xe.depth,0,Oe,ft,xe.data);else if(A.isData3DTexture)if(it){if(gt)n.texStorage3D(e.TEXTURE_3D,ve,et,xe.width,xe.height,xe.depth);if(G)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Oe,ft,xe.data)}else n.texImage3D(e.TEXTURE_3D,0,et,xe.width,xe.height,xe.depth,0,Oe,ft,xe.data);else if(A.isFramebufferTexture){if(gt)if(it)n.texStorage2D(e.TEXTURE_2D,ve,et,xe.width,xe.height);else{let ue=xe.width,a=xe.height;for(let p=0;p<ve;p++)n.texImage2D(e.TEXTURE_2D,p,et,ue,a,0,Oe,ft,null),ue>>=1,a>>=1}}else if(nt.length>0){if(it&&gt){let ue=Xe(nt[0]);n.texStorage2D(e.TEXTURE_2D,ve,et,ue.width,ue.height)}for(let ue=0,a=nt.length;ue<a;ue++)if(ke=nt[ue],it){if(G)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,Oe,ft,ke)}else n.texImage2D(e.TEXTURE_2D,ue,et,Oe,ft,ke);A.generateMipmaps=!1}else if(it){if(gt){let ue=Xe(xe);n.texStorage2D(e.TEXTURE_2D,ve,et,ue.width,ue.height)}if(G)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Oe,ft,xe)}else n.texImage2D(e.TEXTURE_2D,0,et,Oe,ft,xe);if(g(A))f(ae);if($e.__version=le.version,A.onUpdate)A.onUpdate(A)}D.__version=A.version}function Ee(D,A,K){if(A.image.length!==6)return;let ae=tt(D,A),ce=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+K);let le=i.get(ce);if(ce.version!==le.__version||ae===!0){n.activeTexture(e.TEXTURE0+K);let $e=xt.getPrimaries(xt.workingColorSpace),Ce=A.colorSpace===""?null:xt.getPrimaries(A.colorSpace),De=A.colorSpace===""||$e===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,xe=A.image[0]&&A.image[0].isDataTexture,Oe=[];for(let a=0;a<6;a++){if(!st&&!xe)Oe[a]=S(A.image[a],!0,s.maxCubemapSize);else Oe[a]=xe?A.image[a].image:A.image[a];Oe[a]=Ie(A,Oe[a])}let ft=Oe[0],et=r.convert(A.format,A.colorSpace),ke=r.convert(A.type),nt=M(A.internalFormat,et,ke,A.colorSpace),it=A.isVideoTexture!==!0,gt=le.__version===void 0||ae===!0,G=ce.dataReady,ve=P(A,ft);Ne(e.TEXTURE_CUBE_MAP,A);let ue;if(st){if(it&&gt)n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,nt,ft.width,ft.height);for(let a=0;a<6;a++){ue=Oe[a].mipmaps;for(let p=0;p<ue.length;p++){let x=ue[p];if(A.format!==1023)if(et!==null)if(it){if(G)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p,0,0,x.width,x.height,et,x.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p,nt,x.width,x.height,0,x.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(it){if(G)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p,0,0,x.width,x.height,et,ke,x.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p,nt,x.width,x.height,0,et,ke,x.data)}}}else{if(ue=A.mipmaps,it&&gt){if(ue.length>0)ve++;let a=Xe(Oe[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,nt,a.width,a.height)}for(let a=0;a<6;a++)if(xe){if(it){if(G)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,Oe[a].width,Oe[a].height,et,ke,Oe[a].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,nt,Oe[a].width,Oe[a].height,0,et,ke,Oe[a].data);for(let p=0;p<ue.length;p++){let T=ue[p].image[a].image;if(it){if(G)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p+1,0,0,T.width,T.height,et,ke,T.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p+1,nt,T.width,T.height,0,et,ke,T.data)}}else{if(it){if(G)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,et,ke,Oe[a])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,nt,et,ke,Oe[a]);for(let p=0;p<ue.length;p++){let x=ue[p];if(it){if(G)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p+1,0,0,et,ke,x.image[a])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,p+1,nt,et,ke,x.image[a])}}}if(g(A))f(e.TEXTURE_CUBE_MAP);if(le.__version=ce.version,A.onUpdate)A.onUpdate(A)}D.__version=A.version}function Be(D,A,K,ae,ce,le){let $e=r.convert(K.format,K.colorSpace),Ce=r.convert(K.type),De=M(K.internalFormat,$e,Ce,K.colorSpace);if(!i.get(A).__hasExternalTextures){let xe=Math.max(1,A.width>>le),Oe=Math.max(1,A.height>>le);if(ce===e.TEXTURE_3D||ce===e.TEXTURE_2D_ARRAY)n.texImage3D(ce,le,De,xe,Oe,A.depth,0,$e,Ce,null);else n.texImage2D(ce,le,De,xe,Oe,0,$e,Ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,D),Se(A))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,ce,i.get(K).__webglTexture,0,be(A));else if(ce===e.TEXTURE_2D||ce>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ae,ce,i.get(K).__webglTexture,le);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(D,A,K){if(e.bindRenderbuffer(e.RENDERBUFFER,D),A.depthBuffer){let ae=A.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,le=w(A.stencilBuffer,ce),$e=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=be(A);if(Se(A))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce,le,A.width,A.height);else if(K)e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,le,A.width,A.height);else e.renderbufferStorage(e.RENDERBUFFER,le,A.width,A.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,$e,e.RENDERBUFFER,D)}else{let ae=A.textures;for(let ce=0;ce<ae.length;ce++){let le=ae[ce],$e=r.convert(le.format,le.colorSpace),Ce=r.convert(le.type),De=M(le.internalFormat,$e,Ce,le.colorSpace),st=be(A);if(K&&Se(A)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,st,De,A.width,A.height);else if(Se(A))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st,De,A.width,A.height);else e.renderbufferStorage(e.RENDERBUFFER,De,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(D,A){if(A&&A.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");if(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0;q(A.depthTexture,0);let ae=i.get(A.depthTexture).__webglTexture,ce=be(A);if(A.depthTexture.format===1026)if(Se(A))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ae,0,ce);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ae,0);else if(A.depthTexture.format===1027)if(Se(A))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ae,0,ce);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ae,0);else throw Error("Unknown depthTexture format")}function qe(D){let A=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ae=D.depthTexture;if(A.__depthDisposeCallback)A.__depthDisposeCallback();if(ae){let ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=ae}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw Error("target.depthTexture not supported in Cube render targets");ye(A.__webglFramebuffer,D)}else if(K){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=e.createRenderbuffer(),Ue(A.__webglDepthbuffer[ae],D,!1);else{let ce=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,le)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Ue(A.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,ce)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function at(D,A,K){let ae=i.get(D);if(A!==void 0)Be(ae.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(K!==void 0)qe(D)}function Ke(D){let A=D.texture,K=i.get(D),ae=i.get(A);D.addEventListener("dispose",R);let ce=D.textures,le=D.isWebGLCubeRenderTarget===!0,$e=ce.length>1;if(!$e){if(ae.__webglTexture===void 0)ae.__webglTexture=e.createTexture();ae.__version=A.version,o.memory.textures++}if(le){K.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[Ce]=[];for(let De=0;De<A.mipmaps.length;De++)K.__webglFramebuffer[Ce][De]=e.createFramebuffer()}else K.__webglFramebuffer[Ce]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)K.__webglFramebuffer[Ce]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if($e)for(let Ce=0,De=ce.length;Ce<De;Ce++){let st=i.get(ce[Ce]);if(st.__webglTexture===void 0)st.__webglTexture=e.createTexture(),o.memory.textures++}if(D.samples>0&&Se(D)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ce.length;Ce++){let De=ce[Ce];K.__webglColorRenderbuffer[Ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[Ce]);let st=r.convert(De.format,De.colorSpace),xe=r.convert(De.type),Oe=M(De.internalFormat,st,xe,De.colorSpace,D.isXRRenderTarget===!0),ft=be(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,ft,Oe,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,K.__webglColorRenderbuffer[Ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer)K.__webglDepthRenderbuffer=e.createRenderbuffer(),Ue(K.__webglDepthRenderbuffer,D,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){n.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),Ne(e.TEXTURE_CUBE_MAP,A);for(let Ce=0;Ce<6;Ce++)if(A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)Be(K.__webglFramebuffer[Ce][De],D,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,De);else Be(K.__webglFramebuffer[Ce],D,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);if(g(A))f(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if($e){for(let Ce=0,De=ce.length;Ce<De;Ce++){let st=ce[Ce],xe=i.get(st);if(n.bindTexture(e.TEXTURE_2D,xe.__webglTexture),Ne(e.TEXTURE_2D,st),Be(K.__webglFramebuffer,D,st,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,0),g(st))f(e.TEXTURE_2D)}n.unbindTexture()}else{let Ce=e.TEXTURE_2D;if(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)Ce=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Ce,ae.__webglTexture),Ne(Ce,A),A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)Be(K.__webglFramebuffer[De],D,A,e.COLOR_ATTACHMENT0,Ce,De);else Be(K.__webglFramebuffer,D,A,e.COLOR_ATTACHMENT0,Ce,0);if(g(A))f(Ce);n.unbindTexture()}if(D.depthBuffer)qe(D)}function de(D){let A=D.textures;for(let K=0,ae=A.length;K<ae;K++){let ce=A[K];if(g(ce)){let le=D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,$e=i.get(ce).__webglTexture;n.bindTexture(le,$e),f(le),n.unbindTexture()}}}let L=[],Y=[];function ge(D){if(D.samples>0){if(Se(D)===!1){let{textures:A,width:K,height:ae}=D,ce=e.COLOR_BUFFER_BIT,le=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$e=i.get(D),Ce=A.length>1;if(Ce)for(let De=0;De<A.length;De++)n.bindFramebuffer(e.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,$e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let De=0;De<A.length;De++){if(D.resolveDepthBuffer){if(D.depthBuffer)ce|=e.DEPTH_BUFFER_BIT;if(D.stencilBuffer&&D.resolveStencilBuffer)ce|=e.STENCIL_BUFFER_BIT}if(Ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,$e.__webglColorRenderbuffer[De]);let st=i.get(A[De]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,st,0)}if(e.blitFramebuffer(0,0,K,ae,0,0,K,ae,ce,e.NEAREST),c===!0){if(L.length=0,Y.length=0,L.push(e.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.resolveDepthBuffer===!1)L.push(le),Y.push(le),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Y);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ce)for(let De=0;De<A.length;De++){n.bindFramebuffer(e.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.RENDERBUFFER,$e.__webglColorRenderbuffer[De]);let st=i.get(A[De]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,$e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+De,e.TEXTURE_2D,st,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function be(D){return Math.min(s.maxSamples,D.samples)}function Se(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(D){let A=o.render.frame;if(d.get(D)!==A)d.set(D,A),D.update()}function Ie(D,A){let{colorSpace:K,format:ae,type:ce}=D;if(D.isCompressedTexture===!0||D.isVideoTexture===!0)return A;if(K!=="srgb-linear"&&K!=="")if(xt.getTransfer(K)==="srgb"){if(ae!==1023||ce!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",K);return A}function Xe(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement)h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height;else if(typeof VideoFrame<"u"&&D instanceof VideoFrame)h.width=D.displayWidth,h.height=D.displayHeight;else h.width=D.width,h.height=D.height;return h}this.allocateTextureUnit=H,this.resetTextureUnits=b,this.setTexture2D=q,this.setTexture2DArray=te,this.setTexture3D=Z,this.setTextureCube=me,this.rebindTextures=at,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Se}function gp(e,t){function n(i,s=""){let r,o=xt.getTransfer(s);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1024)return e.LUMINANCE;if(i===1025)return e.LUMINANCE_ALPHA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o==="srgb")if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return o==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return o==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===1020)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}class fl extends Zt{constructor(e=[]){super();this.isArrayCamera=!0,this.cameras=e}}class Mn extends cn{constructor(){super();this.isGroup=!0,this.type="Group"}}var _p={type:"move"};class er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let S=t.getJointPose(v,n),g=this._getHandJoint(c,v);if(S!==null)g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius;g.visible=S!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=h.position.distanceTo(d.position),u=0.02,_=0.005;if(c.inputState.pinching&&m>u+_)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&m<=u-_)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(l!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity)l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity);else l.hasLinearVelocity=!1;if(s.angularVelocity)l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity);else l.hasAngularVelocity=!1}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(_p)}}}if(o!==null)o.visible=i!==null;if(l!==null)l.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var xp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vp=`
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

}`;class dl{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Gt,s=e.properties.get(i);if(s.__webglTexture=t.texture,t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=i}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:xp,fragmentShader:vp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new jt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pl extends oi{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,m=null,u=null,_=null,v=new dl,S=t.getContextAttributes(),g=null,f=null,M=[],w=[],P=new Te,F=null,R=new Zt;R.layers.enable(1),R.viewport=new Pt;let E=new Zt;E.layers.enable(2),E.viewport=new Pt;let z=[R,E],N=new fl;N.layers.enable(1),N.layers.enable(2);let y=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ee=M[oe];if(Ee===void 0)Ee=new er,M[oe]=Ee;return Ee.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ee=M[oe];if(Ee===void 0)Ee=new er,M[oe]=Ee;return Ee.getGripSpace()},this.getHand=function(oe){let Ee=M[oe];if(Ee===void 0)Ee=new er,M[oe]=Ee;return Ee.getHandSpace()};function H(oe){let Ee=w.indexOf(oe.inputSource);if(Ee===-1)return;let Be=M[Ee];if(Be!==void 0)Be.update(oe.inputSource,oe.frame,c||r),Be.dispatchEvent({type:oe.type,data:oe.inputSource})}function X(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",q);for(let oe=0;oe<M.length;oe++){let Ee=w[oe];if(Ee===null)continue;w[oe]=null,M[oe].disconnect(Ee)}y=null,b=null,v.reset(),e.setRenderTarget(g),u=null,m=null,d=null,i=null,f=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){if(s=oe,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){if(o=oe,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",X),i.addEventListener("inputsourceschange",q),S.xrCompatible!==!0)await t.makeXRCompatible();if(F=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let Ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),f=new nn(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let Ee=null,Be=null,Ue=null;if(S.depth)Ue=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=S.stencil?1027:1026,Be=S.stencil?1020:1014;let ye={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};d=new XRWebGLBinding(i,t),m=d.createProjectionLayer(ye),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),f=new nn(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Ui(m.textureWidth,m.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(oe){for(let Ee=0;Ee<oe.removed.length;Ee++){let Be=oe.removed[Ee],Ue=w.indexOf(Be);if(Ue>=0)w[Ue]=null,M[Ue].disconnect(Be)}for(let Ee=0;Ee<oe.added.length;Ee++){let Be=oe.added[Ee],Ue=w.indexOf(Be);if(Ue===-1){for(let qe=0;qe<M.length;qe++)if(qe>=w.length){w.push(Be),Ue=qe;break}else if(w[qe]===null){w[qe]=Be,Ue=qe;break}if(Ue===-1)break}let ye=M[Ue];if(ye)ye.connect(Be)}}let te=new O,Z=new O;function me(oe,Ee,Be){te.setFromMatrixPosition(Ee.matrixWorld),Z.setFromMatrixPosition(Be.matrixWorld);let Ue=te.distanceTo(Z),ye=Ee.projectionMatrix.elements,qe=Be.projectionMatrix.elements,at=ye[14]/(ye[10]-1),Ke=ye[14]/(ye[10]+1),de=(ye[9]+1)/ye[5],L=(ye[9]-1)/ye[5],Y=(ye[8]-1)/ye[0],ge=(qe[8]+1)/qe[0],be=at*Y,Se=at*ge,He=Ue/(-Y+ge),Ie=He*-Y;if(Ee.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Ie),oe.translateZ(He),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),ye[10]===-1)oe.projectionMatrix.copy(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{let Xe=at+He,D=Ke+He,A=be-Ie,K=Se+(Ue-Ie),ae=de*Ke/D*Xe,ce=L*Ke/D*Xe;oe.projectionMatrix.makePerspective(A,K,ae,ce,Xe,D),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function Q(oe,Ee){if(Ee===null)oe.matrixWorld.copy(oe.matrix);else oe.matrixWorld.multiplyMatrices(Ee.matrixWorld,oe.matrix);oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let{near:Ee,far:Be}=oe;if(v.texture!==null){if(v.depthNear>0)Ee=v.depthNear;if(v.depthFar>0)Be=v.depthFar}if(N.near=E.near=R.near=Ee,N.far=E.far=R.far=Be,y!==N.near||b!==N.far)i.updateRenderState({depthNear:N.near,depthFar:N.far}),y=N.near,b=N.far;let Ue=oe.parent,ye=N.cameras;Q(N,Ue);for(let qe=0;qe<ye.length;qe++)Q(ye[qe],Ue);if(ye.length===2)me(N,R,E);else N.projectionMatrix.copy(R.projectionMatrix);Re(oe,N,Ue)};function Re(oe,Ee,Be){if(Be===null)oe.matrix.copy(Ee.matrixWorld);else oe.matrix.copy(Be.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ee.matrixWorld);if(oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),oe.isPerspectiveCamera)oe.fov=na*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1}this.getCamera=function(){return N},this.getFoveation=function(){if(m===null&&u===null)return;return l},this.setFoveation=function(oe){if(l=oe,m!==null)m.fixedFoveation=oe;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=oe},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)};let Me=null;function Ne(oe,Ee){if(h=Ee.getViewerPose(c||r),_=Ee,h!==null){let Be=h.views;if(u!==null)e.setRenderTargetFramebuffer(f,u.framebuffer),e.setRenderTarget(f);let Ue=!1;if(Be.length!==N.cameras.length)N.cameras.length=0,Ue=!0;for(let qe=0;qe<Be.length;qe++){let at=Be[qe],Ke=null;if(u!==null)Ke=u.getViewport(at);else{let L=d.getViewSubImage(m,at);if(Ke=L.viewport,qe===0)e.setRenderTargetTextures(f,L.colorTexture,m.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(f)}let de=z[qe];if(de===void 0)de=new Zt,de.layers.enable(qe),de.viewport=new Pt,z[qe]=de;if(de.matrix.fromArray(at.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(at.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),qe===0)N.matrix.copy(de.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale);if(Ue===!0)N.cameras.push(de)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let qe=d.getDepthInformation(Be[0]);if(qe&&qe.isValid&&qe.texture)v.init(e,qe,i.renderState)}}for(let Be=0;Be<M.length;Be++){let Ue=w[Be],ye=M[Be];if(Ue!==null&&ye!==void 0)ye.update(Ue,Ee,c||r)}if(Me)Me(oe,Ee);if(Ee.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Ee});_=null}let tt=new tl;tt.setAnimationLoop(Ne),this.setAnimationLoop=function(oe){Me=oe},this.dispose=function(){}}}var ii=new Sn,yp=new vt;function Mp(e,t){function n(g,f){if(g.matrixAutoUpdate===!0)g.updateMatrix();f.value.copy(g.matrix)}function i(g,f){if(f.color.getRGB(g.fogColor.value,jo(e)),f.isFog)g.fogNear.value=f.near,g.fogFar.value=f.far;else if(f.isFogExp2)g.fogDensity.value=f.density}function s(g,f,M,w,P){if(f.isMeshBasicMaterial)r(g,f);else if(f.isMeshLambertMaterial)r(g,f);else if(f.isMeshToonMaterial)r(g,f),m(g,f);else if(f.isMeshPhongMaterial)r(g,f),d(g,f);else if(f.isMeshStandardMaterial){if(r(g,f),u(g,f),f.isMeshPhysicalMaterial)_(g,f,P)}else if(f.isMeshMatcapMaterial)r(g,f),v(g,f);else if(f.isMeshDepthMaterial)r(g,f);else if(f.isMeshDistanceMaterial)r(g,f),S(g,f);else if(f.isMeshNormalMaterial)r(g,f);else if(f.isLineBasicMaterial){if(o(g,f),f.isLineDashedMaterial)l(g,f)}else if(f.isPointsMaterial)c(g,f,M,w);else if(f.isSpriteMaterial)h(g,f);else if(f.isShadowMaterial)g.color.value.copy(f.color),g.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(g,f){if(g.opacity.value=f.opacity,f.color)g.diffuse.value.copy(f.color);if(f.emissive)g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.bumpMap){if(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===1)g.bumpScale.value*=-1}if(f.normalMap){if(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===1)g.normalScale.value.negate()}if(f.displacementMap)g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias;if(f.emissiveMap)g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform);if(f.specularMap)g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest;let M=t.get(f),{envMap:w,envMapRotation:P}=M;if(w){if(g.envMap.value=w,ii.copy(P),ii.x*=-1,ii.y*=-1,ii.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)ii.y*=-1,ii.z*=-1;g.envMapRotation.value.setFromMatrix4(yp.makeRotationFromEuler(ii)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio}if(f.lightMap)g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform);if(f.aoMap)g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform)}function o(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map)g.map.value=f.map,n(f.map,g.mapTransform)}function l(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,w){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=w*0.5,f.map)g.map.value=f.map,n(f.map,g.uvTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function h(g,f){if(g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map)g.map.value=f.map,n(f.map,g.mapTransform);if(f.alphaMap)g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform);if(f.alphaTest>0)g.alphaTest.value=f.alphaTest}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,0.0001)}function m(g,f){if(f.gradientMap)g.gradientMap.value=f.gradientMap}function u(g,f){if(g.metalness.value=f.metalness,f.metalnessMap)g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=f.roughness,f.roughnessMap)g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform);if(f.envMap)g.envMapIntensity.value=f.envMapIntensity}function _(g,f,M){if(g.ior.value=f.ior,f.sheen>0){if(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform);if(f.sheenRoughnessMap)g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform);if(f.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===1)g.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)g.dispersion.value=f.dispersion;if(f.iridescence>0){if(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap)g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform);if(f.iridescenceThicknessMap)g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(f.transmission>0){if(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap)g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=f.thickness,f.thicknessMap)g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap)g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform);if(f.specularIntensityMap)g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform)}function v(g,f){if(f.matcap)g.matcap.value=f.matcap}function S(g,f){let M=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sp(e,t,n,i){let s={},r={},o=[],l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let P=w.program;i.uniformBlockBinding(M,P)}function h(M,w){let P=s[M.id];if(P===void 0)v(M),P=d(M),s[M.id]=P,M.addEventListener("dispose",g);let F=w.program;i.updateUBOMapping(M,F);let R=t.render.frame;if(r[M.id]!==R)u(M),r[M.id]=R}function d(M){let w=m();M.__bindingPointIndex=w;let P=e.createBuffer(),{__size:F,usage:R}=M;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,F,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,P),P}function m(){for(let M=0;M<l;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let w=s[M.id],{uniforms:P,__cache:F}=M;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let R=0,E=P.length;R<E;R++){let z=Array.isArray(P[R])?P[R]:[P[R]];for(let N=0,y=z.length;N<y;N++){let b=z[N];if(_(b,R,N,F)===!0){let H=b.__offset,X=Array.isArray(b.value)?b.value:[b.value],q=0;for(let te=0;te<X.length;te++){let Z=X[te],me=S(Z);if(typeof Z==="number"||typeof Z==="boolean")b.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,H+q,b.__data);else if(Z.isMatrix3)b.__data[0]=Z.elements[0],b.__data[1]=Z.elements[1],b.__data[2]=Z.elements[2],b.__data[3]=0,b.__data[4]=Z.elements[3],b.__data[5]=Z.elements[4],b.__data[6]=Z.elements[5],b.__data[7]=0,b.__data[8]=Z.elements[6],b.__data[9]=Z.elements[7],b.__data[10]=Z.elements[8],b.__data[11]=0;else Z.toArray(b.__data,q),q+=me.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,H,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(M,w,P,F){let R=M.value,E=w+"_"+P;if(F[E]===void 0){if(typeof R==="number"||typeof R==="boolean")F[E]=R;else F[E]=R.clone();return!0}else{let z=F[E];if(typeof R==="number"||typeof R==="boolean"){if(z!==R)return F[E]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function v(M){let w=M.uniforms,P=0,F=16;for(let E=0,z=w.length;E<z;E++){let N=Array.isArray(w[E])?w[E]:[w[E]];for(let y=0,b=N.length;y<b;y++){let H=N[y],X=Array.isArray(H.value)?H.value:[H.value];for(let q=0,te=X.length;q<te;q++){let Z=X[q],me=S(Z),Q=P%F,Re=Q%me.boundary,Me=Q+Re;if(P+=Re,Me!==0&&F-Me<me.storage)P+=F-Me;H.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=P,P+=me.storage}}}let R=P%F;if(R>0)P+=F-R;return M.__size=P,M.__cache={},this}function S(M){let w={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")w.boundary=4,w.storage=4;else if(M.isVector2)w.boundary=8,w.storage=8;else if(M.isVector3||M.isColor)w.boundary=16,w.storage=12;else if(M.isVector4)w.boundary=16,w.storage=16;else if(M.isMatrix3)w.boundary=48,w.storage=48;else if(M.isMatrix4)w.boundary=64,w.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return w}function g(M){let w=M.target;w.removeEventListener("dispose",g);let P=o.indexOf(w.__bindingPointIndex);o.splice(P,1),e.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let M in s)e.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:f}}class xa{constructor(e={}){let{canvas:t=Sc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let u=new Uint32Array(4),_=new Int32Array(4),v=null,S=null,g=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let M=this,w=!1,P=0,F=0,R=null,E=-1,z=null,N=new Pt,y=new Pt,b=null,H=new ut(0),X=0,{width:q,height:te}=t,Z=1,me=null,Q=null,Re=new Pt(0,0,q,te),Me=new Pt(0,0,q,te),Ne=!1,tt=new ds,oe=!1,Ee=!1,Be=new vt,Ue=new vt,ye=new O,qe=new Pt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function de(){return R===null?Z:1}let L=n;function Y(C,k){return t.getContext(C,k)}try{let C={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine","three.js r169");if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",a,!1),t.addEventListener("webglcontextcreationerror",p,!1),L===null){if(L=Y("webgl2",C),L===null)if(Y("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ge,be,Se,He,Ie,Xe,D,A,K,ae,ce,le,$e,Ce,De,st,xe,Oe,ft,et,ke,nt,it,gt;function G(){if(ge=new Of(L),ge.init(),nt=new gp(L,ge),be=new Lf(L,ge,e,nt),Se=new dp(L),be.reverseDepthBuffer)Se.buffers.depth.setReversed(!0);He=new Gf(L),Ie=new ep,Xe=new mp(L,ge,Se,Ie,be,nt,He),D=new Uf(M),A=new Bf(M),K=new Yc(L),it=new Pf(L,K),ae=new zf(L,K,He,it),ce=new Wf(L,ae,K,He),ft=new Hf(L,be,Xe),st=new Df(Ie),le=new Qd(M,D,A,ge,be,it,st),$e=new Mp(M,Ie),Ce=new np,De=new lp(ge),Oe=new Cf(M,D,A,Se,ce,m,l),xe=new up(M,ce,be),gt=new Sp(L,He,be,Se),et=new If(L,ge,He),ke=new kf(L,ge,He),He.programs=le.programs,M.capabilities=be,M.extensions=ge,M.properties=Ie,M.renderLists=Ce,M.shadowMap=xe,M.state=Se,M.info=He}G();let ve=new pl(M,L);this.xr=ve,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ge.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=ge.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){if(C===void 0)return;Z=C,this.setSize(q,te,!1)},this.getSize=function(C){return C.set(q,te)},this.setSize=function(C,k,J=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(q=C,te=k,t.width=Math.floor(C*Z),t.height=Math.floor(k*Z),J===!0)t.style.width=C+"px",t.style.height=k+"px";this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(q*Z,te*Z).floor()},this.setDrawingBufferSize=function(C,k,J){q=C,te=k,Z=J,t.width=Math.floor(C*J),t.height=Math.floor(k*J),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,k,J,j){if(C.isVector4)Re.set(C.x,C.y,C.z,C.w);else Re.set(C,k,J,j);Se.viewport(N.copy(Re).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,k,J,j){if(C.isVector4)Me.set(C.x,C.y,C.z,C.w);else Me.set(C,k,J,j);Se.scissor(y.copy(Me).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(C){Se.setScissorTest(Ne=C)},this.setOpaqueSort=function(C){me=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(C=!0,k=!0,J=!0){let j=0;if(C){let W=!1;if(R!==null){let _e=R.texture.format;W=_e===1033||_e===1031||_e===1029}if(W){let _e=R.texture.type,Pe=_e===1009||_e===1014||_e===1012||_e===1020||_e===1017||_e===1018,ze=Oe.getClearColor(),Ge=Oe.getClearAlpha(),{r:Ze,g:Je,b:Ve}=ze;if(Pe)u[0]=Ze,u[1]=Je,u[2]=Ve,u[3]=Ge,L.clearBufferuiv(L.COLOR,0,u);else _[0]=Ze,_[1]=Je,_[2]=Ve,_[3]=Ge,L.clearBufferiv(L.COLOR,0,_)}else j|=L.COLOR_BUFFER_BIT}if(k)j|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1);if(J)j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",a,!1),t.removeEventListener("webglcontextcreationerror",p,!1),Ce.dispose(),De.dispose(),Ie.dispose(),D.dispose(),A.dispose(),ce.dispose(),it.dispose(),gt.dispose(),le.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ee),ve.removeEventListener("sessionend",ne),he.stop()};function ue(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function a(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=He.autoReset,k=xe.enabled,J=xe.autoUpdate,j=xe.needsUpdate,W=xe.type;G(),He.autoReset=C,xe.enabled=k,xe.autoUpdate=J,xe.needsUpdate=j,xe.type=W}function p(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function x(C){let k=C.target;k.removeEventListener("dispose",x),T(k)}function T(C){I(C),Ie.remove(C)}function I(C){let k=Ie.get(C).programs;if(k!==void 0){if(k.forEach(function(J){le.releaseProgram(J)}),C.isShaderMaterial)le.releaseShaderCache(C)}}this.renderBufferDirect=function(C,k,J,j,W,_e){if(k===null)k=at;let Pe=W.isMesh&&W.matrixWorld.determinant()<0,ze=Ye(C,k,J,j,W);Se.setMaterial(j,Pe);let Ge=J.index,Ze=1;if(j.wireframe===!0){if(Ge=ae.getWireframeAttribute(J),Ge===void 0)return;Ze=2}let Je=J.drawRange,Ve=J.attributes.position,dt=Je.start*Ze,Mt=(Je.start+Je.count)*Ze;if(_e!==null)dt=Math.max(dt,_e.start*Ze),Mt=Math.min(Mt,(_e.start+_e.count)*Ze);if(Ge!==null)dt=Math.max(dt,0),Mt=Math.min(Mt,Ge.count);else if(Ve!==void 0&&Ve!==null)dt=Math.max(dt,0),Mt=Math.min(Mt,Ve.count);let Ct=Mt-dt;if(Ct<0||Ct===1/0)return;it.setup(W,j,ze,J,Ge);let pt,lt=et;if(Ge!==null)pt=K.get(Ge),lt=ke,lt.setIndex(pt);if(W.isMesh)if(j.wireframe===!0)Se.setLineWidth(j.wireframeLinewidth*de()),lt.setMode(L.LINES);else lt.setMode(L.TRIANGLES);else if(W.isLine){let We=j.linewidth;if(We===void 0)We=1;if(Se.setLineWidth(We*de()),W.isLineSegments)lt.setMode(L.LINES);else if(W.isLineLoop)lt.setMode(L.LINE_LOOP);else lt.setMode(L.LINE_STRIP)}else if(W.isPoints)lt.setMode(L.POINTS);else if(W.isSprite)lt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(!ge.get("WEBGL_multi_draw")){let{_multiDrawStarts:We,_multiDrawCounts:bt,_multiDrawCount:Qe}=W,en=Ge?K.get(Ge).bytesPerElement:1,At=Ie.get(j).currentProgram.getUniforms();for(let Lt=0;Lt<Qe;Lt++)At.setValue(L,"_gl_DrawID",Lt),lt.render(We[Lt]/en,bt[Lt])}else lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)lt.renderInstances(dt,Ct,W.count);else if(J.isInstancedBufferGeometry){let We=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,bt=Math.min(J.instanceCount,We);lt.renderInstances(dt,Ct,bt)}else lt.render(dt,Ct)};function U(C,k,J){if(C.transparent===!0&&C.side===2&&C.forceSinglePass===!1)C.side=1,C.needsUpdate=!0,Ae(C,k,J),C.side=0,C.needsUpdate=!0,Ae(C,k,J),C.side=2;else Ae(C,k,J)}this.compile=function(C,k,J=null){if(J===null)J=C;if(S=De.get(J),S.init(k),f.push(S),J.traverseVisible(function(W){if(W.isLight&&W.layers.test(k.layers)){if(S.pushLight(W),W.castShadow)S.pushShadow(W)}}),C!==J)C.traverseVisible(function(W){if(W.isLight&&W.layers.test(k.layers)){if(S.pushLight(W),W.castShadow)S.pushShadow(W)}});S.setupLights();let j=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let ze=_e[Pe];U(ze,J,W),j.add(ze)}else U(_e,J,W),j.add(_e)}),f.pop(),S=null,j},this.compileAsync=function(C,k,J=null){let j=this.compile(C,k,J);return new Promise((W)=>{function _e(){if(j.forEach(function(Pe){if(Ie.get(Pe).currentProgram.isReady())j.delete(Pe)}),j.size===0){W(C);return}setTimeout(_e,10)}if(ge.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let B=null;function V(C){if(B)B(C)}function ee(){he.stop()}function ne(){he.start()}let he=new tl;if(he.setAnimationLoop(V),typeof self<"u")he.setContext(self);this.setAnimationLoop=function(C){B=C,ve.setAnimationLoop(C),C===null?he.stop():he.start()},ve.addEventListener("sessionstart",ee),ve.addEventListener("sessionend",ne),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(ve.enabled===!0&&ve.isPresenting===!0){if(ve.cameraAutoUpdate===!0)ve.updateCamera(k);k=ve.getCamera()}if(C.isScene===!0)C.onBeforeRender(M,C,k,R);if(S=De.get(C,f.length),S.init(k),f.push(S),Ue.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),tt.setFromProjectionMatrix(Ue),Ee=this.localClippingEnabled,oe=st.init(this.clippingPlanes,Ee),v=Ce.get(C,g.length),v.init(),g.push(v),ve.enabled===!0&&ve.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();if(_e!==null)re(_e,k,-1/0,M.sortObjects)}if(re(C,k,0,M.sortObjects),v.finish(),M.sortObjects===!0)v.sort(me,Q);if(Ke=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Ke)Oe.addToRenderList(v,C);if(this.info.render.frame++,oe===!0)st.beginShadows();let J=S.state.shadowsArray;if(xe.render(J,C,k),oe===!0)st.endShadows();if(this.info.autoReset===!0)this.info.reset();let j=v.opaque,W=v.transmissive;if(S.setupLights(),k.isArrayCamera){let _e=k.cameras;if(W.length>0)for(let Pe=0,ze=_e.length;Pe<ze;Pe++){let Ge=_e[Pe];pe(j,W,C,Ge)}if(Ke)Oe.render(C);for(let Pe=0,ze=_e.length;Pe<ze;Pe++){let Ge=_e[Pe];ie(v,C,Ge,Ge.viewport)}}else{if(W.length>0)pe(j,W,C,k);if(Ke)Oe.render(C);ie(v,C,k)}if(R!==null)Xe.updateMultisampleRenderTarget(R),Xe.updateRenderTargetMipmap(R);if(C.isScene===!0)C.onAfterRender(M,C,k);if(it.resetDefaultState(),E=-1,z=null,f.pop(),f.length>0){if(S=f[f.length-1],oe===!0)st.setGlobalState(M.clippingPlanes,S.state.camera)}else S=null;if(g.pop(),g.length>0)v=g[g.length-1];else v=null};function re(C,k,J,j){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(k)}else if(C.isLight){if(S.pushLight(C),C.castShadow)S.pushShadow(C)}else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){if(j)qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ue);let Pe=ce.update(C),ze=C.material;if(ze.visible)v.push(C,Pe,ze,J,qe.z,null)}}else if(C.isMesh||C.isLine||C.isPoints){if(!C.frustumCulled||tt.intersectsObject(C)){let Pe=ce.update(C),ze=C.material;if(j){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();qe.copy(C.boundingSphere.center)}else{if(Pe.boundingSphere===null)Pe.computeBoundingSphere();qe.copy(Pe.boundingSphere.center)}qe.applyMatrix4(C.matrixWorld).applyMatrix4(Ue)}if(Array.isArray(ze)){let Ge=Pe.groups;for(let Ze=0,Je=Ge.length;Ze<Je;Ze++){let Ve=Ge[Ze],dt=ze[Ve.materialIndex];if(dt&&dt.visible)v.push(C,Pe,dt,J,qe.z,Ve)}}else if(ze.visible)v.push(C,Pe,ze,J,qe.z,null)}}}let _e=C.children;for(let Pe=0,ze=_e.length;Pe<ze;Pe++)re(_e[Pe],k,J,j)}function ie(C,k,J,j){let{opaque:W,transmissive:_e,transparent:Pe}=C;if(S.setupLightsView(J),oe===!0)st.setGlobalState(M.clippingPlanes,J);if(j)Se.viewport(N.copy(j));if(W.length>0)se(W,k,J);if(_e.length>0)se(_e,k,J);if(Pe.length>0)se(Pe,k,J);Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function pe(C,k,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0)S.state.transmissionRenderTarget[j.id]=new nn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace});let _e=S.state.transmissionRenderTarget[j.id],Pe=j.viewport||N;_e.setSize(Pe.z,Pe.w);let ze=M.getRenderTarget();if(M.setRenderTarget(_e),M.getClearColor(H),X=M.getClearAlpha(),X<1)M.setClearColor(16777215,0.5);if(M.clear(),Ke)Oe.render(J);let Ge=M.toneMapping;M.toneMapping=0;let Ze=j.viewport;if(j.viewport!==void 0)j.viewport=void 0;if(S.setupLightsView(j),oe===!0)st.setGlobalState(M.clippingPlanes,j);if(se(C,J,j),Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ve=0,dt=k.length;Ve<dt;Ve++){let Mt=k[Ve],{object:Ct,geometry:pt,material:lt,group:We}=Mt;if(lt.side===2&&Ct.layers.test(j.layers)){let bt=lt.side;lt.side=1,lt.needsUpdate=!0,fe(Ct,J,j,pt,lt,We),lt.side=bt,lt.needsUpdate=!0,Je=!0}}if(Je===!0)Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e)}if(M.setRenderTarget(ze),M.setClearColor(H,X),Ze!==void 0)j.viewport=Ze;M.toneMapping=Ge}function se(C,k,J){let j=k.isScene===!0?k.overrideMaterial:null;for(let W=0,_e=C.length;W<_e;W++){let Pe=C[W],{object:ze,geometry:Ge}=Pe,Ze=j===null?Pe.material:j,Je=Pe.group;if(ze.layers.test(J.layers))fe(ze,k,J,Ge,Ze,Je)}}function fe(C,k,J,j,W,_e){if(C.onBeforeRender(M,k,J,j,W,_e),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(M,k,J,j,C,_e),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1)W.side=1,W.needsUpdate=!0,M.renderBufferDirect(J,k,j,W,C,_e),W.side=0,W.needsUpdate=!0,M.renderBufferDirect(J,k,j,W,C,_e),W.side=2;else M.renderBufferDirect(J,k,j,W,C,_e);C.onAfterRender(M,k,J,j,W,_e)}function Ae(C,k,J){if(k.isScene!==!0)k=at;let j=Ie.get(C),W=S.state.lights,_e=S.state.shadowsArray,Pe=W.state.version,ze=le.getParameters(C,W.state,_e,k,J),Ge=le.getProgramCacheKey(ze),Ze=j.programs;if(j.environment=C.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(C.isMeshStandardMaterial?A:D).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ze===void 0)C.addEventListener("dispose",x),Ze=new Map,j.programs=Ze;let Je=Ze.get(Ge);if(Je!==void 0){if(j.currentProgram===Je&&j.lightsStateVersion===Pe)return Fe(C,ze),Je}else ze.uniforms=le.getUniforms(C),C.onBeforeCompile(ze,M),Je=le.acquireProgram(ze,Ge),Ze.set(Ge,Je),j.uniforms=ze.uniforms;let Ve=j.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)Ve.clippingPlanes=st.uniform;if(Fe(C,ze),j.needsLights=Et(C),j.lightsStateVersion=Pe,j.needsLights)Ve.ambientLightColor.value=W.state.ambient,Ve.lightProbe.value=W.state.probe,Ve.directionalLights.value=W.state.directional,Ve.directionalLightShadows.value=W.state.directionalShadow,Ve.spotLights.value=W.state.spot,Ve.spotLightShadows.value=W.state.spotShadow,Ve.rectAreaLights.value=W.state.rectArea,Ve.ltc_1.value=W.state.rectAreaLTC1,Ve.ltc_2.value=W.state.rectAreaLTC2,Ve.pointLights.value=W.state.point,Ve.pointLightShadows.value=W.state.pointShadow,Ve.hemisphereLights.value=W.state.hemi,Ve.directionalShadowMap.value=W.state.directionalShadowMap,Ve.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ve.spotShadowMap.value=W.state.spotShadowMap,Ve.spotLightMatrix.value=W.state.spotLightMatrix,Ve.spotLightMap.value=W.state.spotLightMap,Ve.pointShadowMap.value=W.state.pointShadowMap,Ve.pointShadowMatrix.value=W.state.pointShadowMatrix;return j.currentProgram=Je,j.uniformsList=null,Je}function we(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=is.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Fe(C,k){let J=Ie.get(C);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Ye(C,k,J,j,W){if(k.isScene!==!0)k=at;Xe.resetTextureUnits();let _e=k.fog,Pe=j.isMeshStandardMaterial?k.environment:null,ze=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:"srgb-linear",Ge=(j.isMeshStandardMaterial?A:D).get(j.envMap||Pe),Ze=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Je=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!J.morphAttributes.position,dt=!!J.morphAttributes.normal,Mt=!!J.morphAttributes.color,Ct=0;if(j.toneMapped){if(R===null||R.isXRRenderTarget===!0)Ct=M.toneMapping}let pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,lt=pt!==void 0?pt.length:0,We=Ie.get(j),bt=S.state.lights;if(oe===!0){if(Ee===!0||C!==z){let Ht=C===z&&j.id===E;st.setState(j,C,Ht)}}let Qe=!1;if(j.version===We.__version){if(We.needsLights&&We.lightsStateVersion!==bt.state.version)Qe=!0;else if(We.outputColorSpace!==ze)Qe=!0;else if(W.isBatchedMesh&&We.batching===!1)Qe=!0;else if(!W.isBatchedMesh&&We.batching===!0)Qe=!0;else if(W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null)Qe=!0;else if(W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null)Qe=!0;else if(W.isInstancedMesh&&We.instancing===!1)Qe=!0;else if(!W.isInstancedMesh&&We.instancing===!0)Qe=!0;else if(W.isSkinnedMesh&&We.skinning===!1)Qe=!0;else if(!W.isSkinnedMesh&&We.skinning===!0)Qe=!0;else if(W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null)Qe=!0;else if(W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null)Qe=!0;else if(W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null)Qe=!0;else if(W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null)Qe=!0;else if(We.envMap!==Ge)Qe=!0;else if(j.fog===!0&&We.fog!==_e)Qe=!0;else if(We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==st.numPlanes||We.numIntersection!==st.numIntersection))Qe=!0;else if(We.vertexAlphas!==Ze)Qe=!0;else if(We.vertexTangents!==Je)Qe=!0;else if(We.morphTargets!==Ve)Qe=!0;else if(We.morphNormals!==dt)Qe=!0;else if(We.morphColors!==Mt)Qe=!0;else if(We.toneMapping!==Ct)Qe=!0;else if(We.morphTargetsCount!==lt)Qe=!0}else Qe=!0,We.__version=j.version;let en=We.currentProgram;if(Qe===!0)en=Ae(j,k,W);let At=!1,Lt=!1,gn=!1,Rt=en.getUniforms(),an=We.uniforms;if(Se.useProgram(en.program))At=!0,Lt=!0,gn=!0;if(j.id!==E)E=j.id,Lt=!0;if(At||z!==C){if(be.reverseDepthBuffer)Be.copy(C.projectionMatrix),wc(Be),Tc(Be),Rt.setValue(L,"projectionMatrix",Be);else Rt.setValue(L,"projectionMatrix",C.projectionMatrix);Rt.setValue(L,"viewMatrix",C.matrixWorldInverse);let Ht=Rt.map.cameraPosition;if(Ht!==void 0)Ht.setValue(L,ye.setFromMatrixPosition(C.matrixWorld));if(be.logarithmicDepthBuffer)Rt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)Rt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0);if(z!==C)z=C,Lt=!0,gn=!0}if(W.isSkinnedMesh){Rt.setOptional(L,W,"bindMatrix"),Rt.setOptional(L,W,"bindMatrixInverse");let Ht=W.skeleton;if(Ht){if(Ht.boneTexture===null)Ht.computeBoneTexture();Rt.setValue(L,"boneTexture",Ht.boneTexture,Xe)}}if(W.isBatchedMesh){if(Rt.setOptional(L,W,"batchingTexture"),Rt.setValue(L,"batchingTexture",W._matricesTexture,Xe),Rt.setOptional(L,W,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",W._indirectTexture,Xe),Rt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null)Rt.setValue(L,"batchingColorTexture",W._colorsTexture,Xe)}let fi=J.morphAttributes;if(fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)ft.update(W,J,en);if(Lt||We.receiveShadow!==W.receiveShadow)We.receiveShadow=W.receiveShadow,Rt.setValue(L,"receiveShadow",W.receiveShadow);if(j.isMeshGouraudMaterial&&j.envMap!==null)an.envMap.value=Ge,an.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1;if(j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null)an.envMapIntensity.value=k.environmentIntensity;if(Lt){if(Rt.setValue(L,"toneMappingExposure",M.toneMappingExposure),We.needsLights)ot(an,gn);if(_e&&j.fog===!0)$e.refreshFogUniforms(an,_e);$e.refreshMaterialUniforms(an,j,Z,te,S.state.transmissionRenderTarget[C.id]),is.upload(L,we(We),an,Xe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0)is.upload(L,we(We),an,Xe),j.uniformsNeedUpdate=!1;if(j.isSpriteMaterial)Rt.setValue(L,"center",W.center);if(Rt.setValue(L,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(L,"normalMatrix",W.normalMatrix),Rt.setValue(L,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ht=j.uniformsGroups;for(let As=0,Rs=Ht.length;As<Rs;As++){let Ji=Ht[As];gt.update(Ji,en),gt.bind(Ji,en)}}return en}function ot(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Et(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}if(this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,k,J){Ie.get(C.texture).__webglTexture=k,Ie.get(C.depthTexture).__webglTexture=J;let j=Ie.get(C);if(j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,!j.__autoAllocateDepthBuffer){if(ge.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(C,k){let J=Ie.get(C);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,J=0){R=C,P=k,F=J;let j=!0,W=null,_e=!1,Pe=!1;if(C){let Ge=Ie.get(C);if(Ge.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Ge.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(Ge.__hasExternalTextures)Xe.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ve=C.depthTexture;if(Ge.__boundDepthTexture!==Ve){if(Ve!==null&&Ie.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}let Ze=C.texture;if(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)Pe=!0;let Je=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(Je[k]))W=Je[k][J];else W=Je[k];_e=!0}else if(C.samples>0&&Xe.useMultisampledRTT(C)===!1)W=Ie.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(Je))W=Je[J];else W=Je;N.copy(C.viewport),y.copy(C.scissor),b=C.scissorTest}else N.copy(Re).multiplyScalar(Z).floor(),y.copy(Me).multiplyScalar(Z).floor(),b=Ne;if(Se.bindFramebuffer(L.FRAMEBUFFER,W)&&j)Se.drawBuffers(C,W);if(Se.viewport(N),Se.scissor(y),Se.setScissorTest(b),_e){let Ge=Ie.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ge.__webglTexture,J)}else if(Pe){let Ge=Ie.get(C.texture),Ze=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,J||0,Ze)}E=-1},this.readRenderTargetPixels=function(C,k,J,j,W,_e,Pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0)ze=ze[Pe];if(ze){Se.bindFramebuffer(L.FRAMEBUFFER,ze);try{let Ge=C.texture,{format:Ze,type:Je}=Ge;if(!be.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=C.width-j&&(J>=0&&J<=C.height-W))L.readPixels(k,J,j,W,nt.convert(Ze),nt.convert(Je),_e)}finally{let Ge=R!==null?Ie.get(R).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,k,J,j,W,_e,Pe){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pe!==void 0)ze=ze[Pe];if(ze){let Ge=C.texture,{format:Ze,type:Je}=Ge;if(!be.textureFormatReadable(Ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Je))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-j&&(J>=0&&J<=C.height-W)){Se.bindFramebuffer(L.FRAMEBUFFER,ze);let Ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),L.readPixels(k,J,j,W,nt.convert(Ze),nt.convert(Je),0);let dt=R!==null?Ie.get(R).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,dt);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await bc(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.deleteBuffer(Ve),L.deleteSync(Mt),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,J=0){if(C.isTexture!==!0)Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1];let j=Math.pow(2,-J),W=Math.floor(C.image.width*j),_e=Math.floor(C.image.height*j),Pe=k!==null?k.x:0,ze=k!==null?k.y:0;Xe.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Pe,ze,W,_e),Se.unbindTexture()},this.copyTextureToTexture=function(C,k,J=null,j=null,W=0){if(C.isTexture!==!0)Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],k=arguments[2],W=arguments[3]||0,J=null;let _e,Pe,ze,Ge,Ze,Je;if(J!==null)_e=J.max.x-J.min.x,Pe=J.max.y-J.min.y,ze=J.min.x,Ge=J.min.y;else _e=C.image.width,Pe=C.image.height,ze=0,Ge=0;if(j!==null)Ze=j.x,Je=j.y;else Ze=0,Je=0;let Ve=nt.convert(k.format),dt=nt.convert(k.type);Xe.setTexture2D(k,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Mt=L.getParameter(L.UNPACK_ROW_LENGTH),Ct=L.getParameter(L.UNPACK_IMAGE_HEIGHT),pt=L.getParameter(L.UNPACK_SKIP_PIXELS),lt=L.getParameter(L.UNPACK_SKIP_ROWS),We=L.getParameter(L.UNPACK_SKIP_IMAGES),bt=C.isCompressedTexture?C.mipmaps[W]:C.image;if(L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),C.isDataTexture)L.texSubImage2D(L.TEXTURE_2D,W,Ze,Je,_e,Pe,Ve,dt,bt.data);else if(C.isCompressedTexture)L.compressedTexSubImage2D(L.TEXTURE_2D,W,Ze,Je,bt.width,bt.height,Ve,bt.data);else L.texSubImage2D(L.TEXTURE_2D,W,Ze,Je,_e,Pe,Ve,dt,bt);if(L.pixelStorei(L.UNPACK_ROW_LENGTH,Mt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,lt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We),W===0&&k.generateMipmaps)L.generateMipmap(L.TEXTURE_2D);Se.unbindTexture()},this.copyTextureToTexture3D=function(C,k,J=null,j=null,W=0){if(C.isTexture!==!0)Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,C=arguments[2],k=arguments[3],W=arguments[4]||0;let _e,Pe,ze,Ge,Ze,Je,Ve,dt,Mt,Ct=C.isCompressedTexture?C.mipmaps[W]:C.image;if(J!==null)_e=J.max.x-J.min.x,Pe=J.max.y-J.min.y,ze=J.max.z-J.min.z,Ge=J.min.x,Ze=J.min.y,Je=J.min.z;else _e=Ct.width,Pe=Ct.height,ze=Ct.depth,Ge=0,Ze=0,Je=0;if(j!==null)Ve=j.x,dt=j.y,Mt=j.z;else Ve=0,dt=0,Mt=0;let pt=nt.convert(k.format),lt=nt.convert(k.type),We;if(k.isData3DTexture)Xe.setTexture3D(k,0),We=L.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)Xe.setTexture2DArray(k,0),We=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let bt=L.getParameter(L.UNPACK_ROW_LENGTH),Qe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),en=L.getParameter(L.UNPACK_SKIP_PIXELS),At=L.getParameter(L.UNPACK_SKIP_ROWS),Lt=L.getParameter(L.UNPACK_SKIP_IMAGES);if(L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ge),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Je),C.isDataTexture||C.isData3DTexture)L.texSubImage3D(We,W,Ve,dt,Mt,_e,Pe,ze,pt,lt,Ct.data);else if(k.isCompressedArrayTexture)L.compressedTexSubImage3D(We,W,Ve,dt,Mt,_e,Pe,ze,pt,Ct.data);else L.texSubImage3D(We,W,Ve,dt,Mt,_e,Pe,ze,pt,lt,Ct);if(L.pixelStorei(L.UNPACK_ROW_LENGTH,bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,en),L.pixelStorei(L.UNPACK_SKIP_ROWS,At),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lt),W===0&&k.generateMipmaps)L.generateMipmap(We);Se.unbindTexture()},this.initRenderTarget=function(C){if(Ie.get(C).__webglFramebuffer===void 0)Xe.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)Xe.setTextureCube(C,0);else if(C.isData3DTexture)Xe.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)Xe.setTexture2DArray(C,0);else Xe.setTexture2D(C,0);Se.unbindTexture()},this.resetState=function(){P=0,F=0,R=null,Se.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e==="display-p3"?"display-p3":"srgb",t.unpackColorSpace=xt.workingColorSpace==="display-p3-linear"?"display-p3":"srgb"}}class va extends cn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fi extends Gt{constructor(e=null,t=1,n=1,i,s,r,o,l,c=1003,h=1003,d,m){super(null,r,o,l,c,h,i,s,d,m);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya extends Gt{constructor(e,t,n,i,s,r,o,l,c){super(e,t,n,i,s,r,o,l,c);this.isCanvasTexture=!0,this.needsUpdate=!0}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,l=s-1,c;while(o<=l)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let h=n[i],m=n[i+1]-h,u=(r-h)/m;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),l=t||(r.isVector2?new Te:new O);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,i=[],s=[],r=[],o=new O,l=new vt;for(let u=0;u<=e;u++){let _=u/e;i[u]=this.getTangentAt(_,new O)}s[0]=new O,r[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);if(h<=c)c=h,n.set(1,0,0);if(d<=c)c=d,n.set(0,1,0);if(m<=c)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(kt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,_))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(kt(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(i[_],u*_)),r[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ar extends wn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,l=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*d+this.aX,c=m*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ml extends ar{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Ma(){let e=0,t=0,n=0,i=0;function s(r,o,l,c){e=r,t=l,n=-3*r+3*o-2*l-c,i=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,h){s(o,l,h*(l-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,h,d,m){let u=(o-r)/h-(l-r)/(h+d)+(l-o)/d,_=(l-o)/d-(c-o)/(d+m)+(c-l)/m;u*=d,_*=d,s(o,l,u,_)},calc:function(r){let o=r*r,l=o*r;return e+t*r+n*o+i*l}}}var Js=new O,Qr=new Ma,ea=new Ma,ta=new Ma;class Bi extends wn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(l===0&&o===s-1)o=s-2,l=1;let c,h;if(this.closed||o>0)c=i[(o-1)%s];else Js.subVectors(i[0],i[1]).add(i[0]),c=Js;let d=i[o%s],m=i[(o+1)%s];if(this.closed||o+2<s)h=i[(o+2)%s];else Js.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Js;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,_=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(m),u),S=Math.pow(m.distanceToSquared(h),u);if(v<0.0001)v=1;if(_<0.0001)_=v;if(S<0.0001)S=v;Qr.initNonuniformCatmullRom(c.x,d.x,m.x,h.x,_,v,S),ea.initNonuniformCatmullRom(c.y,d.y,m.y,h.y,_,v,S),ta.initNonuniformCatmullRom(c.z,d.z,m.z,h.z,_,v,S)}else if(this.curveType==="catmullrom")Qr.initCatmullRom(c.x,d.x,m.x,h.x,this.tension),ea.initCatmullRom(c.y,d.y,m.y,h.y,this.tension),ta.initCatmullRom(c.z,d.z,m.z,h.z,this.tension);return n.set(Qr.calc(l),ea.calc(l),ta.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uo(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,l=e*e,c=e*l;return(2*n-2*i+r+o)*c+(-3*n+3*i-2*r-o)*l+r*e+n}function bp(e,t){let n=1-e;return n*n*t}function wp(e,t){return 2*(1-e)*e*t}function Tp(e,t){return e*e*t}function ss(e,t,n,i){return bp(e,t)+wp(e,n)+Tp(e,i)}function Ep(e,t){let n=1-e;return n*n*n*t}function Ap(e,t){let n=1-e;return 3*n*n*e*t}function Rp(e,t){return 3*(1-e)*e*e*t}function Cp(e,t){return e*e*e*t}function rs(e,t,n,i,s){return Ep(e,t)+Ap(e,n)+Rp(e,i)+Cp(e,s)}class Sa extends wn{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(rs(e,i.x,s.x,r.x,o.x),rs(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gl extends wn{constructor(e=new O,t=new O,n=new O,i=new O){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(rs(e,i.x,s.x,r.x,o.x),rs(e,i.y,s.y,r.y,o.y),rs(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ba extends wn{constructor(e=new Te,t=new Te){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _l extends wn{constructor(e=new O,t=new O){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wa extends wn{constructor(e=new Te,t=new Te,n=new Te){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ss(e,i.x,s.x,r.x),ss(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ta extends wn{constructor(e=new O,t=new O,n=new O){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ss(e,i.x,s.x,r.x),ss(e,i.y,s.y,r.y),ss(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ea extends wn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Uo(o,l.x,c.x,h.x,d.x),Uo(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Te().fromArray(i))}return this}}var nr=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:Bi,CubicBezierCurve:Sa,CubicBezierCurve3:gl,EllipseCurve:ar,LineCurve:ba,LineCurve3:_l,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Ta,SplineCurve:Ea});class xl extends wn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];if(n&&n.equals(h))continue;t.push(h),n=h}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new nr[i.type]().fromJSON(i))}return this}}class ra extends xl{constructor(e){super();if(this.type="Path",this.currentPoint=new Te,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new wa(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new Sa(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,r,o,l),this}absellipse(e,t,n,i,s,r,o,l){let c=new ar(e,t,n,i,s,r,o,l);if(this.curves.length>0){let d=c.getPoint(0);if(!d.equals(this.currentPoint))this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class li extends Dt{constructor(e=[new Te(0,-0.5),new Te(0.5,0),new Te(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=kt(i,0,Math.PI*2);let s=[],r=[],o=[],l=[],c=[],h=1/t,d=new O,m=new Te,u=new O,_=new O,v=new O,S=0,g=0;for(let f=0;f<=e.length-1;f++)switch(f){case 0:S=e[f+1].x-e[f].x,g=e[f+1].y-e[f].y,u.x=g*1,u.y=-S,u.z=g*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:S=e[f+1].x-e[f].x,g=e[f+1].y-e[f].y,u.x=g*1,u.y=-S,u.z=g*0,_.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(_)}for(let f=0;f<=t;f++){let M=n+f*h*i,w=Math.sin(M),P=Math.cos(M);for(let F=0;F<=e.length-1;F++){d.x=e[F].x*w,d.y=e[F].y,d.z=e[F].x*P,r.push(d.x,d.y,d.z),m.x=f/t,m.y=F/(e.length-1),o.push(m.x,m.y);let R=l[3*F+0]*w,E=l[3*F+1],z=l[3*F+0]*P;c.push(R,E,z)}}for(let f=0;f<t;f++)for(let M=0;M<e.length-1;M++){let w=M+f*e.length,P=w,F=w+e.length,R=w+e.length+1,E=w+1;s.push(P,F,E),s.push(R,E,F)}this.setIndex(s),this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.points,e.segments,e.phiStart,e.phiLength)}}class gs extends Dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],o=[],l=[],c=new O,h=new Te;r.push(0,0,0),o.push(0,0,1),l.push(0.5,0.5);for(let d=0,m=3;d<=t;d++,m+=3){let u=n+d/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[m]/e+1)/2,h.y=(r[m+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qt extends Dt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],m=[],u=[],_=0,v=[],S=n/2,g=0;if(f(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(m,3)),this.setAttribute("uv",new rt(u,2));function f(){let w=new O,P=new O,F=0,R=(t-e)/n;for(let E=0;E<=s;E++){let z=[],N=E/s,y=N*(t-e)+e;for(let b=0;b<=i;b++){let H=b/i,X=H*l+o,q=Math.sin(X),te=Math.cos(X);P.x=y*q,P.y=-N*n+S,P.z=y*te,d.push(P.x,P.y,P.z),w.set(q,R,te).normalize(),m.push(w.x,w.y,w.z),u.push(H,1-N),z.push(_++)}v.push(z)}for(let E=0;E<i;E++)for(let z=0;z<s;z++){let N=v[z][E],y=v[z+1][E],b=v[z+1][E+1],H=v[z][E+1];if(e>0)h.push(N,y,H),F+=3;if(t>0)h.push(y,b,H),F+=3}c.addGroup(g,F,0),g+=F}function M(w){let P=_,F=new Te,R=new O,E=0,z=w===!0?e:t,N=w===!0?1:-1;for(let b=1;b<=i;b++)d.push(0,S*N,0),m.push(0,N,0),u.push(0.5,0.5),_++;let y=_;for(let b=0;b<=i;b++){let X=b/i*l+o,q=Math.cos(X),te=Math.sin(X);R.x=z*te,R.y=S*N,R.z=z*q,d.push(R.x,R.y,R.z),m.push(0,N,0),F.x=q*0.5+0.5,F.y=te*0.5*N+0.5,u.push(F.x,F.y),_++}for(let b=0;b<i;b++){let H=P+b,X=y+b;if(w===!0)h.push(X,X+1,H);else h.push(X+1,X,H);E+=3}c.addGroup(g,E,w===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Aa extends Dt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),c(n),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(f){let M=new O,w=new O,P=new O;for(let F=0;F<t.length;F+=3)u(t[F+0],M),u(t[F+1],w),u(t[F+2],P),l(M,w,P,f)}function l(f,M,w,P){let F=P+1,R=[];for(let E=0;E<=F;E++){R[E]=[];let z=f.clone().lerp(w,E/F),N=M.clone().lerp(w,E/F),y=F-E;for(let b=0;b<=y;b++)if(b===0&&E===F)R[E][b]=z;else R[E][b]=z.clone().lerp(N,b/y)}for(let E=0;E<F;E++)for(let z=0;z<2*(F-E)-1;z++){let N=Math.floor(z/2);if(z%2===0)m(R[E][N+1]),m(R[E+1][N]),m(R[E][N]);else m(R[E][N+1]),m(R[E+1][N+1]),m(R[E+1][N])}}function c(f){let M=new O;for(let w=0;w<s.length;w+=3)M.x=s[w+0],M.y=s[w+1],M.z=s[w+2],M.normalize().multiplyScalar(f),s[w+0]=M.x,s[w+1]=M.y,s[w+2]=M.z}function h(){let f=new O;for(let M=0;M<s.length;M+=3){f.x=s[M+0],f.y=s[M+1],f.z=s[M+2];let w=S(f)/2/Math.PI+0.5,P=g(f)/Math.PI+0.5;r.push(w,1-P)}_(),d()}function d(){for(let f=0;f<r.length;f+=6){let M=r[f+0],w=r[f+2],P=r[f+4],F=Math.max(M,w,P),R=Math.min(M,w,P);if(F>0.9&&R<0.1){if(M<0.2)r[f+0]+=1;if(w<0.2)r[f+2]+=1;if(P<0.2)r[f+4]+=1}}}function m(f){s.push(f.x,f.y,f.z)}function u(f,M){let w=f*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function _(){let f=new O,M=new O,w=new O,P=new O,F=new Te,R=new Te,E=new Te;for(let z=0,N=0;z<s.length;z+=9,N+=6){f.set(s[z+0],s[z+1],s[z+2]),M.set(s[z+3],s[z+4],s[z+5]),w.set(s[z+6],s[z+7],s[z+8]),F.set(r[N+0],r[N+1]),R.set(r[N+2],r[N+3]),E.set(r[N+4],r[N+5]),P.copy(f).add(M).add(w).divideScalar(3);let y=S(P);v(F,N+0,f,y),v(R,N+2,M,y),v(E,N+4,w,y)}}function v(f,M,w,P){if(P<0&&f.x===1)r[M]=f.x-1;if(w.x===0&&w.z===0)r[M]=P/2/Math.PI+0.5}function S(f){return Math.atan2(f.z,-f.x)}function g(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.vertices,e.indices,e.radius,e.details)}}class _s extends ra{constructor(e){super(e);this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ra().fromJSON(i))}return this}}var Pp={triangulate:function(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=vl(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let l,c,h,d,m,u,_;if(i)r=Np(e,t,r,n);if(e.length>80*n){l=h=e[0],c=d=e[1];for(let v=n;v<s;v+=n){if(m=e[v],u=e[v+1],m<l)l=m;if(u<c)c=u;if(m>h)h=m;if(u>d)d=u}_=Math.max(h-l,d-c),_=_!==0?32767/_:0}return os(r,o,n,l,c,_,0),o}};function vl(e,t,n,i,s){let r,o;if(s===qp(e,t,n,i)>0)for(r=t;r<n;r+=i)o=No(r,e[r],e[r+1],o);else for(r=n-i;r>=t;r-=i)o=No(r,e[r],e[r+1],o);if(o&&or(o,o.next))cs(o),o=o.next;return o}function ai(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(or(n,n.next)||It(n.prev,n,n.next)===0)){if(cs(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function os(e,t,n,i,s,r,o){if(!e)return;if(!o&&r)kp(e,i,s,r);let l=e,c,h;while(e.prev!==e.next){if(c=e.prev,h=e.next,r?Lp(e,i,s,r):Ip(e)){t.push(c.i/n|0),t.push(e.i/n|0),t.push(h.i/n|0),cs(e),e=h.next,l=h.next;continue}if(e=h,e===l){if(!o)os(ai(e),t,n,i,s,r,1);else if(o===1)e=Dp(ai(e),t,n),os(e,t,n,i,s,r,2);else if(o===2)Up(e,t,n,i,s,r);break}}}function Ip(e){let t=e.prev,n=e,i=e.next;if(It(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,l=t.y,c=n.y,h=i.y,d=s<r?s<o?s:o:r<o?r:o,m=l<c?l<h?l:h:c<h?c:h,u=s>r?s>o?s:o:r>o?r:o,_=l>c?l>h?l:h:c>h?c:h,v=i.next;while(v!==t){if(v.x>=d&&v.x<=u&&v.y>=m&&v.y<=_&&Ai(s,l,r,c,o,h,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Lp(e,t,n,i){let s=e.prev,r=e,o=e.next;if(It(s,r,o)>=0)return!1;let l=s.x,c=r.x,h=o.x,d=s.y,m=r.y,u=o.y,_=l<c?l<h?l:h:c<h?c:h,v=d<m?d<u?d:u:m<u?m:u,S=l>c?l>h?l:h:c>h?c:h,g=d>m?d>u?d:u:m>u?m:u,f=aa(_,v,t,n,i),M=aa(S,g,t,n,i),{prevZ:w,nextZ:P}=e;while(w&&w.z>=f&&P&&P.z<=M){if(w.x>=_&&w.x<=S&&w.y>=v&&w.y<=g&&w!==s&&w!==o&&Ai(l,d,c,m,h,u,w.x,w.y)&&It(w.prev,w,w.next)>=0)return!1;if(w=w.prevZ,P.x>=_&&P.x<=S&&P.y>=v&&P.y<=g&&P!==s&&P!==o&&Ai(l,d,c,m,h,u,P.x,P.y)&&It(P.prev,P,P.next)>=0)return!1;P=P.nextZ}while(w&&w.z>=f){if(w.x>=_&&w.x<=S&&w.y>=v&&w.y<=g&&w!==s&&w!==o&&Ai(l,d,c,m,h,u,w.x,w.y)&&It(w.prev,w,w.next)>=0)return!1;w=w.prevZ}while(P&&P.z<=M){if(P.x>=_&&P.x<=S&&P.y>=v&&P.y<=g&&P!==s&&P!==o&&Ai(l,d,c,m,h,u,P.x,P.y)&&It(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function Dp(e,t,n){let i=e;do{let s=i.prev,r=i.next.next;if(!or(s,r)&&yl(s,i,i.next,r)&&ls(s,r)&&ls(r,s))t.push(s.i/n|0),t.push(i.i/n|0),t.push(r.i/n|0),cs(i),cs(i.next),i=e=r;i=i.next}while(i!==e);return ai(i)}function Up(e,t,n,i,s,r){let o=e;do{let l=o.next.next;while(l!==o.prev){if(o.i!==l.i&&Wp(o,l)){let c=Ml(o,l);o=ai(o,o.next),c=ai(c,c.next),os(o,t,n,i,s,r,0),os(c,t,n,i,s,r,0);return}l=l.next}o=o.next}while(o!==e)}function Np(e,t,n,i){let s=[],r,o,l,c,h;for(r=0,o=t.length;r<o;r++){if(l=t[r]*i,c=r<o-1?t[r+1]*i:e.length,h=vl(e,l,c,i,!1),h===h.next)h.steiner=!0;s.push(Hp(h))}s.sort(Fp);for(r=0;r<s.length;r++)n=Bp(s[r],n);return n}function Fp(e,t){return e.x-t.x}function Bp(e,t){let n=Op(e,t);if(!n)return t;let i=Ml(n,e);return ai(i,i.next),ai(n,n.next)}function Op(e,t){let n=t,i=-1/0,s,{x:r,y:o}=e;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let u=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=r&&u>i){if(i=u,s=n.x<n.next.x?n:n.next,u===r)return s}}n=n.next}while(n!==t);if(!s)return null;let l=s,c=s.x,h=s.y,d=1/0,m;n=s;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ai(o<h?r:i,o,c,h,o<h?i:r,o,n.x,n.y)){if(m=Math.abs(o-n.y)/(r-n.x),ls(n,e)&&(m<d||m===d&&(n.x>s.x||n.x===s.x&&zp(s,n))))s=n,d=m}n=n.next}while(n!==l);return s}function zp(e,t){return It(e.prev,e,t.prev)<0&&It(t.next,e,e.next)<0}function kp(e,t,n,i){let s=e;do{if(s.z===0)s.z=aa(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(e){let t,n,i,s,r,o,l,c,h=1;do{n=e,e=null,r=null,o=0;while(n){o++,i=n,l=0;for(t=0;t<h;t++)if(l++,i=i.nextZ,!i)break;c=h;while(l>0||c>0&&i){if(l!==0&&(c===0||!i||n.z<=i.z))s=n,n=n.nextZ,l--;else s=i,i=i.nextZ,c--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}n=i}r.nextZ=null,h*=2}while(o>1);return e}function aa(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Hp(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Ai(e,t,n,i,s,r,o,l){return(s-o)*(t-l)>=(e-o)*(r-l)&&(e-o)*(i-l)>=(n-o)*(t-l)&&(n-o)*(r-l)>=(s-o)*(i-l)}function Wp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Vp(e,t)&&(ls(e,t)&&ls(t,e)&&Xp(e,t)&&(It(e.prev,e,t.prev)||It(e,t.prev,t))||or(e,t)&&It(e.prev,e,e.next)>0&&It(t.prev,t,t.next)>0)}function It(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function or(e,t){return e.x===t.x&&e.y===t.y}function yl(e,t,n,i){let s=Ks(It(e,t,n)),r=Ks(It(e,t,i)),o=Ks(It(n,i,e)),l=Ks(It(n,i,t));if(s!==r&&o!==l)return!0;if(s===0&&$s(e,n,t))return!0;if(r===0&&$s(e,i,t))return!0;if(o===0&&$s(n,e,i))return!0;if(l===0&&$s(n,t,i))return!0;return!1}function $s(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ks(e){return e>0?1:e<0?-1:0}function Vp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ls(e,t){return It(e.prev,e,e.next)<0?It(e,t,e.next)>=0&&It(e,e.prev,t)>=0:It(e,t,e.prev)<0||It(e,e.next,t)<0}function Xp(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Ml(e,t){let n=new oa(e.i,e.x,e.y),i=new oa(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function No(e,t,n,i){let s=new oa(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function cs(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function oa(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qp(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}class as{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return as.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Fo(e),Bo(n,e);let r=e.length;t.forEach(Fo);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Bo(n,t[l]);let o=Pp.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Fo(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Bo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class xs extends Dt{constructor(e=new _s([new Te(0.5,0.5),new Te(-0.5,0.5),new Te(-0.5,-0.5),new Te(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new rt(i,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,_=t.bevelSize!==void 0?t.bevelSize:u-0.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,f=t.UVGenerator!==void 0?t.UVGenerator:Yp,M,w=!1,P,F,R,E;if(g)M=g.getSpacedPoints(h),w=!0,m=!1,P=g.computeFrenetFrames(h,!1),F=new O,R=new O,E=new O;if(!m)S=0,u=0,_=0,v=0;let z=o.extractPoints(c),{shape:N,holes:y}=z;if(!as.isClockWise(N)){N=N.reverse();for(let de=0,L=y.length;de<L;de++){let Y=y[de];if(as.isClockWise(Y))y[de]=Y.reverse()}}let H=as.triangulateShape(N,y),X=N;for(let de=0,L=y.length;de<L;de++){let Y=y[de];N=N.concat(Y)}function q(de,L,Y){if(!L)console.error("THREE.ExtrudeGeometry: vec does not exist");return de.clone().addScaledVector(L,Y)}let te=N.length,Z=H.length;function me(de,L,Y){let ge,be,Se,He=de.x-L.x,Ie=de.y-L.y,Xe=Y.x-de.x,D=Y.y-de.y,A=He*He+Ie*Ie,K=He*D-Ie*Xe;if(Math.abs(K)>Number.EPSILON){let ae=Math.sqrt(A),ce=Math.sqrt(Xe*Xe+D*D),le=L.x-Ie/ae,$e=L.y+He/ae,Ce=Y.x-D/ce,De=Y.y+Xe/ce,st=((Ce-le)*D-(De-$e)*Xe)/(He*D-Ie*Xe);ge=le+He*st-de.x,be=$e+Ie*st-de.y;let xe=ge*ge+be*be;if(xe<=2)return new Te(ge,be);else Se=Math.sqrt(xe/2)}else{let ae=!1;if(He>Number.EPSILON){if(Xe>Number.EPSILON)ae=!0}else if(He<-Number.EPSILON){if(Xe<-Number.EPSILON)ae=!0}else if(Math.sign(Ie)===Math.sign(D))ae=!0;if(ae)ge=-Ie,be=He,Se=Math.sqrt(A);else ge=He,be=Ie,Se=Math.sqrt(A/2)}return new Te(ge/Se,be/Se)}let Q=[];for(let de=0,L=X.length,Y=L-1,ge=de+1;de<L;de++,Y++,ge++){if(Y===L)Y=0;if(ge===L)ge=0;Q[de]=me(X[de],X[Y],X[ge])}let Re=[],Me,Ne=Q.concat();for(let de=0,L=y.length;de<L;de++){let Y=y[de];Me=[];for(let ge=0,be=Y.length,Se=be-1,He=ge+1;ge<be;ge++,Se++,He++){if(Se===be)Se=0;if(He===be)He=0;Me[ge]=me(Y[ge],Y[Se],Y[He])}Re.push(Me),Ne=Ne.concat(Me)}for(let de=0;de<S;de++){let L=de/S,Y=u*Math.cos(L*Math.PI/2),ge=_*Math.sin(L*Math.PI/2)+v;for(let be=0,Se=X.length;be<Se;be++){let He=q(X[be],Q[be],ge);Ue(He.x,He.y,-Y)}for(let be=0,Se=y.length;be<Se;be++){let He=y[be];Me=Re[be];for(let Ie=0,Xe=He.length;Ie<Xe;Ie++){let D=q(He[Ie],Me[Ie],ge);Ue(D.x,D.y,-Y)}}}let tt=_+v;for(let de=0;de<te;de++){let L=m?q(N[de],Ne[de],tt):N[de];if(!w)Ue(L.x,L.y,0);else R.copy(P.normals[0]).multiplyScalar(L.x),F.copy(P.binormals[0]).multiplyScalar(L.y),E.copy(M[0]).add(R).add(F),Ue(E.x,E.y,E.z)}for(let de=1;de<=h;de++)for(let L=0;L<te;L++){let Y=m?q(N[L],Ne[L],tt):N[L];if(!w)Ue(Y.x,Y.y,d/h*de);else R.copy(P.normals[de]).multiplyScalar(Y.x),F.copy(P.binormals[de]).multiplyScalar(Y.y),E.copy(M[de]).add(R).add(F),Ue(E.x,E.y,E.z)}for(let de=S-1;de>=0;de--){let L=de/S,Y=u*Math.cos(L*Math.PI/2),ge=_*Math.sin(L*Math.PI/2)+v;for(let be=0,Se=X.length;be<Se;be++){let He=q(X[be],Q[be],ge);Ue(He.x,He.y,d+Y)}for(let be=0,Se=y.length;be<Se;be++){let He=y[be];Me=Re[be];for(let Ie=0,Xe=He.length;Ie<Xe;Ie++){let D=q(He[Ie],Me[Ie],ge);if(!w)Ue(D.x,D.y,d+Y);else Ue(D.x,D.y+M[h-1].y,M[h-1].x+Y)}}}oe(),Ee();function oe(){let de=i.length/3;if(m){let L=0,Y=te*L;for(let ge=0;ge<Z;ge++){let be=H[ge];ye(be[2]+Y,be[1]+Y,be[0]+Y)}L=h+S*2,Y=te*L;for(let ge=0;ge<Z;ge++){let be=H[ge];ye(be[0]+Y,be[1]+Y,be[2]+Y)}}else{for(let L=0;L<Z;L++){let Y=H[L];ye(Y[2],Y[1],Y[0])}for(let L=0;L<Z;L++){let Y=H[L];ye(Y[0]+te*h,Y[1]+te*h,Y[2]+te*h)}}n.addGroup(de,i.length/3-de,0)}function Ee(){let de=i.length/3,L=0;Be(X,L),L+=X.length;for(let Y=0,ge=y.length;Y<ge;Y++){let be=y[Y];Be(be,L),L+=be.length}n.addGroup(de,i.length/3-de,1)}function Be(de,L){let Y=de.length;while(--Y>=0){let ge=Y,be=Y-1;if(be<0)be=de.length-1;for(let Se=0,He=h+S*2;Se<He;Se++){let Ie=te*Se,Xe=te*(Se+1),D=L+ge+Ie,A=L+be+Ie,K=L+be+Xe,ae=L+ge+Xe;qe(D,A,K,ae)}}}function Ue(de,L,Y){l.push(de),l.push(L),l.push(Y)}function ye(de,L,Y){at(de),at(L),at(Y);let ge=i.length/3,be=f.generateTopUV(n,i,ge-3,ge-2,ge-1);Ke(be[0]),Ke(be[1]),Ke(be[2])}function qe(de,L,Y,ge){at(de),at(L),at(ge),at(L),at(Y),at(ge);let be=i.length/3,Se=f.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);Ke(Se[0]),Ke(Se[1]),Ke(Se[3]),Ke(Se[1]),Ke(Se[2]),Ke(Se[3])}function at(de){i.push(l[de*3+0]),i.push(l[de*3+1]),i.push(l[de*3+2])}function Ke(de){s.push(de.x),s.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new nr[i.type]().fromJSON(i);return new xs(n,e.options)}}var Yp={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],l=t[i*3],c=t[i*3+1],h=t[s*3],d=t[s*3+1];return[new Te(r,o),new Te(l,c),new Te(h,d)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],l=t[n*3+1],c=t[n*3+2],h=t[i*3],d=t[i*3+1],m=t[i*3+2],u=t[s*3],_=t[s*3+1],v=t[s*3+2],S=t[r*3],g=t[r*3+1],f=t[r*3+2];if(Math.abs(l-d)<Math.abs(o-h))return[new Te(o,1-c),new Te(h,1-m),new Te(u,1-v),new Te(S,1-f)];else return[new Te(l,1-c),new Te(d,1-m),new Te(_,1-v),new Te(g,1-f)]}};function Zp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class lr extends Aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lr(e.radius,e.detail)}}class cr extends Dt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,m=(t-e)/i,u=new O,_=new Te;for(let v=0;v<=i;v++){for(let S=0;S<=n;S++){let g=s+S/n*r;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),_.x=(u.x/t+1)/2,_.y=(u.y/t+1)/2,h.push(_.x,_.y)}d+=m}for(let v=0;v<i;v++){let S=v*(n+1);for(let g=0;g<n;g++){let f=g+S,M=f,w=f+n+1,P=f+n+2,F=f+1;o.push(M,w,F),o.push(w,P,F)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pn extends Dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new O,m=new O,u=[],_=[],v=[],S=[];for(let g=0;g<=n;g++){let f=[],M=g/n,w=0;if(g===0&&r===0)w=0.5/t;else if(g===n&&l===Math.PI)w=-0.5/t;for(let P=0;P<=t;P++){let F=P/t;d.x=-e*Math.cos(i+F*s)*Math.sin(r+M*o),d.y=e*Math.cos(r+M*o),d.z=e*Math.sin(i+F*s)*Math.sin(r+M*o),_.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),S.push(F+w,1-M),f.push(c++)}h.push(f)}for(let g=0;g<n;g++)for(let f=0;f<t;f++){let M=h[g][f+1],w=h[g][f],P=h[g+1][f],F=h[g+1][f+1];if(g!==0||r>0)u.push(M,w,F);if(g!==n-1||l<Math.PI)u.push(w,P,F)}this.setIndex(u),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tn extends Dt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],l=[],c=[],h=new O,d=new O,m=new O;for(let u=0;u<=n;u++)for(let _=0;_<=i;_++){let v=_/i*s,S=u/n*Math.PI*2;d.x=(e+t*Math.cos(S))*Math.cos(v),d.y=(e+t*Math.cos(S))*Math.sin(v),d.z=t*Math.sin(S),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(d,h).normalize(),l.push(m.x,m.y,m.z),c.push(_/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let _=1;_<=i;_++){let v=(i+1)*u+_-1,S=(i+1)*(u-1)+_-1,g=(i+1)*(u-1)+_,f=(i+1)*u+_;r.push(v,S,f),r.push(S,g,f)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vs extends Dt{constructor(e=new Ta(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new O,l=new O,c=new Te,h=new O,d=[],m=[],u=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(m,3)),this.setAttribute("uv",new rt(u,2));function v(){for(let M=0;M<t;M++)S(M);S(s===!1?t:0),f(),g()}function S(M){h=e.getPointAt(M/t,h);let w=r.normals[M],P=r.binormals[M];for(let F=0;F<=i;F++){let R=F/i*Math.PI*2,E=Math.sin(R),z=-Math.cos(R);l.x=z*w.x+E*P.x,l.y=z*w.y+E*P.y,l.z=z*w.z+E*P.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let w=1;w<=i;w++){let P=(i+1)*(M-1)+(w-1),F=(i+1)*M+(w-1),R=(i+1)*M+w,E=(i+1)*(M-1)+w;_.push(P,F,E),_.push(F,R,E)}}function f(){for(let M=0;M<=t;M++)for(let w=0;w<=i;w++)c.x=M/t,c.y=w/i,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vs(new nr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function js(e,t,n){if(!e||!n&&e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Jp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class ys{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Sl extends ys{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,l=2*n-t;break;case 2402:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let c=(n-t)*0.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,u=this._weightNext,_=(n-t)/(i-t),v=_*_,S=v*_,g=-m*S+2*m*v-m*_,f=(1+m)*S+(-1.5-2*m)*v+(-0.5+m)*_+1,M=(-1-u)*S+(1.5+u)*v+0.5*_,w=u*S-u*v;for(let P=0;P!==o;++P)s[P]=g*r[h+P]+f*r[c+P]+M*r[l+P]+w*r[d+P];return s}}class bl extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let m=0;m!==o;++m)s[m]=r[c+m]*d+r[l+m]*h;return s}}class wl extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class In{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l==="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0){if(Jp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(!i){let d=o*n,m=d-n,u=d+n;for(let _=0;_!==n;++_){let v=t[d+_];if(v!==t[m+_]||v!==t[u+_]){l=!0;break}}}else l=!0;if(l){if(o!==r){e[r]=e[o];let d=o*n,m=r*n;for(let u=0;u!==n;++u)t[m+u]=t[d+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=2301;class Oi extends In{constructor(e,t,n){super(e,t,n)}}Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=2300;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class Tl extends In{}Tl.prototype.ValueTypeName="color";class El extends In{}El.prototype.ValueTypeName="number";class Al extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(s,0,r,c-o,r,c,l);return s}}class Ra extends In{InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}}Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;class zi extends In{constructor(e,t,n){super(e,t,n)}}zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=2300;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;class Rl extends In{}Rl.prototype.ValueTypeName="vector";var Oo={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Cl{constructor(e,t,n){let i=this,s=!1,r=0,o=0,l=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,o)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(l)return l(h);return h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);if(d!==-1)c.splice(d,2);return this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let u=c[d],_=c[d+1];if(u.global)u.lastIndex=0;if(u.test(h))return _}return null}}}var $p=new Cl;class hr{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn={};class Pl extends Error{constructor(e,t){super(e);this.response=t}}class Il extends hr{constructor(e){super(e)}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=Oo.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0),s;if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:n,onError:i});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then((c)=>{if(c.status===200||c.status===0){if(c.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=zn[e],d=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=m?parseInt(m):0,_=u!==0,v=0,S=new ReadableStream({start(g){f();function f(){d.read().then(({done:M,value:w})=>{if(M)g.close();else{v+=w.byteLength;let P=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:u});for(let F=0,R=h.length;F<R;F++){let E=h[F];if(E.onProgress)E.onProgress(P)}g.enqueue(w),f()}},(M)=>{g.error(M)})}}});return new Response(S)}else throw new Pl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then((c)=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h)=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();else{let d=/charset="?([^;"\s]*)"?/i.exec(o),m=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(m);return c.arrayBuffer().then((_)=>u.decode(_))}}}).then((c)=>{Oo.add(e,c);let h=zn[e];delete zn[e];for(let d=0,m=h.length;d<m;d++){let u=h[d];if(u.onLoad)u.onLoad(c)}}).catch((c)=>{let h=zn[e];if(h===void 0)throw this.manager.itemError(e),c;delete zn[e];for(let d=0,m=h.length;d<m;d++){let u=h[d];if(u.onError)u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ca extends hr{constructor(e){super(e)}load(e,t,n,i){let s=this,r=new Fi,o=new Il(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}if(c.image!==void 0)r.image=c.image;else if(c.data!==void 0)r.image.width=c.width,r.image.height=c.height,r.image.data=c.data;if(r.wrapS=c.wrapS!==void 0?c.wrapS:1001,r.wrapT=c.wrapT!==void 0?c.wrapT:1001,r.magFilter=c.magFilter!==void 0?c.magFilter:1006,r.minFilter=c.minFilter!==void 0?c.minFilter:1006,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0)r.colorSpace=c.colorSpace;if(c.flipY!==void 0)r.flipY=c.flipY;if(c.format!==void 0)r.format=c.format;if(c.type!==void 0)r.type=c.type;if(c.mipmaps!==void 0)r.mipmaps=c.mipmaps,r.minFilter=1008;if(c.mipmapCount===1)r.minFilter=1006;if(c.generateMipmaps!==void 0)r.generateMipmaps=c.generateMipmaps;if(r.needsUpdate=!0,t)t(r,c)},n,i),r}}var Pa="\\[\\]\\.:\\/",Kp=new RegExp("["+Pa+"]","g"),Ia="[^"+Pa+"]",jp="[^"+Pa.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",Ia),em=/(WCOD+)?/.source.replace("WCOD",jp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ia),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ia),im=new RegExp("^"+Qp+em+tm+nm+"$"),sm=["material","materials","bones","map"];class Ll{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class wt{constructor(e,t,n){this.path=t,this.parsedPath=n||wt.parseTrackName(t),this.node=wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new wt(e,t,n);else return new wt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=im.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(sm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=wt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.needsUpdate!==void 0)o=this.Versioning.NeedsUpdate;else if(e.matrixWorldNeedsUpdate!==void 0)o=this.Versioning.MatrixWorldNeedsUpdate;let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)l=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))l=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=Ll;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zm=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="169";class Da extends Ca{constructor(e){super(e);this.type=Cn}parse(e){let r=function(E,z){switch(E){case 1:throw Error("THREE.RGBELoader: Read Error: "+(z||""));case 2:throw Error("THREE.RGBELoader: Write Error: "+(z||""));case 3:throw Error("THREE.RGBELoader: Bad File Format: "+(z||""));default:case 4:throw Error("THREE.RGBELoader: Memory Error: "+(z||""))}},d=function(E,z,N){z=!z?1024:z;let b=E.pos,H=-1,X=0,q="",te=String.fromCharCode.apply(null,new Uint16Array(E.subarray(b,b+128)));while(0>(H=te.indexOf(`
`))&&X<z&&b<E.byteLength)q+=te,X+=te.length,b+=128,te+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(b,b+128)));if(-1<H){if(N!==!1)E.pos+=X+H+1;return q+te.slice(0,H)}return!1},m=function(E){let z=/^#\?(\S+)/,N=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,y=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,b=/^\s*FORMAT=(\S+)\s*$/,H=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,X={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},q,te;if(E.pos>=E.byteLength||!(q=d(E)))r(1,"no header found");if(!(te=q.match(z)))r(3,"bad initial token");X.valid|=1,X.programtype=te[1],X.string+=q+`
`;while(!0){if(q=d(E),q===!1)break;if(X.string+=q+`
`,q.charAt(0)==="#"){X.comments+=q+`
`;continue}if(te=q.match(N))X.gamma=parseFloat(te[1]);if(te=q.match(y))X.exposure=parseFloat(te[1]);if(te=q.match(b))X.valid|=2,X.format=te[1];if(te=q.match(H))X.valid|=4,X.height=parseInt(te[1],10),X.width=parseInt(te[2],10);if(X.valid&2&&X.valid&4)break}if(!(X.valid&2))r(3,"missing format specifier");if(!(X.valid&4))r(3,"missing image size specifier");return X},u=function(E,z,N){let y=z;if(y<8||y>32767||(E[0]!==2||E[1]!==2||E[2]&128))return new Uint8Array(E);if(y!==(E[2]<<8|E[3]))r(3,"wrong scanline width");let b=new Uint8Array(4*z*N);if(!b.length)r(4,"unable to allocate buffer space");let H=0,X=0,q=4*y,te=new Uint8Array(4),Z=new Uint8Array(q),me=N;while(me>0&&X<E.byteLength){if(X+4>E.byteLength)r(1);if(te[0]=E[X++],te[1]=E[X++],te[2]=E[X++],te[3]=E[X++],te[0]!=2||te[1]!=2||(te[2]<<8|te[3])!=y)r(3,"bad rgbe scanline format");let Q=0,Re;while(Q<q&&X<E.byteLength){Re=E[X++];let Ne=Re>128;if(Ne)Re-=128;if(Re===0||Q+Re>q)r(3,"bad scanline data");if(Ne){let tt=E[X++];for(let oe=0;oe<Re;oe++)Z[Q++]=tt}else Z.set(E.subarray(X,X+Re),Q),Q+=Re,X+=Re}let Me=y;for(let Ne=0;Ne<Me;Ne++){let tt=0;b[H]=Z[Ne+tt],tt+=y,b[H+1]=Z[Ne+tt],tt+=y,b[H+2]=Z[Ne+tt],tt+=y,b[H+3]=Z[Ne+tt],H+=4}me--}return b},_=function(E,z,N,y){let b=E[z+3],H=Math.pow(2,b-128)/255;N[y+0]=E[z+0]*H,N[y+1]=E[z+1]*H,N[y+2]=E[z+2]*H,N[y+3]=1},v=function(E,z,N,y){let b=E[z+3],H=Math.pow(2,b-128)/255;N[y+0]=fs.toHalfFloat(Math.min(E[z+0]*H,65504)),N[y+1]=fs.toHalfFloat(Math.min(E[z+1]*H,65504)),N[y+2]=fs.toHalfFloat(Math.min(E[z+2]*H,65504)),N[y+3]=fs.toHalfFloat(1)},S=new Uint8Array(e);S.pos=0;let g=m(S),{width:f,height:M}=g,w=u(S.subarray(S.pos),f,M),P,F,R;switch(this.type){case ir:R=w.length/4;let E=new Float32Array(R*4);for(let N=0;N<R;N++)_(w,N*4,E,N*4);P=E,F=ir;break;case Cn:R=w.length/4;let z=new Uint16Array(R*4);for(let N=0;N<R;N++)v(w,N*4,z,N*4);P=z,F=Cn;break;default:throw Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:f,height:M,data:P,header:g.string,gamma:g.gamma,exposure:g.exposure,type:F}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(r,o){switch(r.type){case ir:case Cn:r.colorSpace=Xo,r.minFilter=$n,r.magFilter=$n,r.generateMipmaps=!1,r.flipY=!0;break}if(t)t(r,o)}return super.load(e,s,n,i)}}var Ms=new O;function fn(e,t,n,i,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Ms.copy(t),Ms[i]=0,Ms.normalize();let h=0.5*o/(o+l),d=1-Ms.angleTo(e)/c;if(Math.sign(Ms[n])===1)return d*h;else return l/(o+l)+h+h*(1-d)}class Ua extends hn{constructor(e=1,t=1,n=1,i=2,s=0.1){i=i*2+1,s=Math.min(e/2,t/2,n/2,s);super(1,1,1,i,i,i);if(i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new O,l=new O,c=new O(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,u=h.length/6,_=new O,v=0.5/i;for(let S=0,g=0;S<h.length;S+=3,g+=2)switch(o.fromArray(h,S),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[S+0]=c.x*Math.sign(o.x)+l.x*s,h[S+1]=c.y*Math.sign(o.y)+l.y*s,h[S+2]=c.z*Math.sign(o.z)+l.z*s,d[S+0]=l.x,d[S+1]=l.y,d[S+2]=l.z,Math.floor(S/u)){case 0:_.set(1,0,0),m[g+0]=fn(_,l,"z","y",s,n),m[g+1]=1-fn(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),m[g+0]=1-fn(_,l,"z","y",s,n),m[g+1]=1-fn(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),m[g+0]=1-fn(_,l,"x","z",s,e),m[g+1]=fn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),m[g+0]=1-fn(_,l,"x","z",s,e),m[g+1]=1-fn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),m[g+0]=1-fn(_,l,"x","y",s,e),m[g+1]=1-fn(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),m[g+0]=fn(_,l,"x","y",s,e),m[g+1]=1-fn(_,l,"y","x",s,t);break}}}function Ul(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},o={},l=e[0].morphTargetsRelative,c=new Dt,h=0;for(let d=0;d<e.length;++d){let m=e[d],u=0;if(n!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in m.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;if(r[_]===void 0)r[_]=[];r[_].push(m.attributes[_]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in m.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(o[_]===void 0)o[_]=[];o[_].push(m.morphAttributes[_])}if(t){let _;if(n)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,_,d),h+=_}}if(n){let d=0,m=[];for(let u=0;u<e.length;++u){let _=e[u].index;for(let v=0;v<_.count;++v)m.push(_.getX(v)+d);d+=e[u].attributes.position.count}c.setIndex(m)}for(let d in r){let m=Dl(r[d]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,m)}for(let d in o){let m=o[d][0].length;if(m===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<m;++u){let _=[];for(let S=0;S<o[d].length;++S)_.push(o[d][S][u]);let v=Dl(_);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(v)}}return c}function Dl(e){let t,n,i,s=-1,r=0;for(let h=0;h<e.length;++h){let d=e[h];if(t===void 0)t=d.array.constructor;if(t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=d.itemSize;if(n!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=d.normalized;if(i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=d.gpuType;if(s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*n}let o=new t(r),l=new Wt(o,n,i),c=0;for(let h=0;h<e.length;++h){let d=e[h];if(d.isInterleavedBufferAttribute){let m=c/n;for(let u=0,_=d.count;u<_;u++)for(let v=0;v<n;v++){let S=d.getComponent(u,v);l.setComponent(u+m,v,S)}}else o.set(d.array,c);c+=d.count*n}if(s!==void 0)l.gpuType=s;return l}var Na=[{x:764,width:62,back:257,top:193,bottom:53,drop:91,count:10},{x:944,width:64,back:653,top:591,bottom:493,drop:53,count:7}],Nl={masonry:59,render:48,carpet:54,sage:53,landing:51,flock:38,feather:38,rug:54,ceiling:48,study:47,taupe:48,wood:98,walnut:39,tile:42,band:27,runner:66,paper:38,kpaper:36,roof:69,grass:128,soil:50,hedge:43,leaf:48,yew:69,spruce:50,brick:86,path:79,drive:85,cushion:26,tweed:22,hide:32,fabric:34,quilt:40,bedvalance:30,silk:72,linen:33,cane:17,darkwood:54,honey:46,stonewall:56,tea:11,gingham:17,china:14,tin:30,marble:51,boards:73,stonefire:55,steel:38,stonepath:64};function Fl(){let e=121,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n={},i=[],s=[],r=16775920,o=12091731,l=5322536,c=3685435,h=16772565,d=12819843,m=3692875,u=16777215,_=11569741,v=16775664,S=(a,p=5)=>Math.min(96,Math.ceil(a/p));function g(a,p,x,T,I,U="",B=0,V=0,ee=0,ne="planar"){if(!a.index)a.setIndex(Array.from({length:a.attributes.position.count},(Fe,Ye)=>Ye));a.rotateX(V),a.rotateZ(ee),a.rotateY(B),a.translate(p,x,T);let he=U||"plain",re=n[he]??=[],ie=[],pe=a.attributes.position,se=a.attributes.normal,fe=a.attributes.uv,Ae=new ut(I),we=Nl[U];for(let Fe=0;Fe<pe.count;Fe++){let Ye=1;if(["hedge","leaf","yew","spruce"].includes(U))Ye=0.44+0.56*(se.getY(Fe)+1)*0.5;if(ie.push(Ae.r*Ye,Ae.g*Ye,Ae.b*Ye),fe&&["leaf","yew","hedge","spruce"].includes(he))fe.setXY(Fe,fe.getX(Fe)*(he=="spruce"?3:4),fe.getY(Fe)*1.5);else if(fe&&we&&ne=="planar"){let ot=pe.getX(Fe),Et=pe.getZ(Fe),C=pe.getY(Fe);fe.setXY(Fe,(Math.abs(se.getX(Fe))>0.7?Et:ot)/we,(Math.abs(se.getY(Fe))>0.7?Et:C)/we)}}a.setAttribute("color",new rt(ie,3)),re.push(a)}function f(a,p,x,T,I,U,B,V="",ee=0,ne=0,he=0,re=0){if(T<=0||I<=0||U<=0)return;let ie=T+U>700?17:p<-4?12:Math.min(T,I,U)<0.8?5:4;if(B===d)B=16774896,V="render";if(B===r&&!V)B=16776439;if(V=="rough")V="";if(V=="wood"&&B==l)V="darkwood",B=u;else if(V=="wood"&&B==o)V="walnut",B=u;if(V=="roof")B=u;if(V=="glass")B=14543088;if(!V&&B===c)V="steel";if(!V&&B===_)V="gold";let pe=ee?new Ua(T,I,U,2,ee):new hn(T,I,U,S(T,ie),S(I,ie),S(U,ie));g(pe,a,p,x,B,V,ne,he,re)}function M(a,p,x,T,I,U,B,V=""){g(new Pn(1,14,10).scale(T,I,U),a,p,x,B,V)}function w(a,p,x,T,I,U,B=T){g(new Qt(T,B,I,18,S(I,7)),a,p,x,U)}function P(a,p,x,T,I=0,U=60){s.push([a-x/2,p-T/2,a+x/2,p+T/2,I,I+U])}function F(a,p,x,T,I,U,B="",V=6){f((a+x)/2,I-V/2,(p+T)/2,x-a,V,T-p,U,B)}let R=Math.PI/2,E=-R,z=Math.PI;function N(a,p,x,T,I,U,B,V=u,ee=0,ne=0){let he=new jt(T,I,ne?40:S(T,4),S(I,4));if(ne){let re=he.attributes.position;for(let ie=0;ie<re.count;ie++){let pe=he.attributes.uv.getX(ie),se=he.attributes.uv.getY(ie);re.setZ(ie,ne*(Math.sin(pe*29+se*0.45)+Math.cos(pe*61-se*0.5)*0.23)),re.setY(ie,re.getY(ie)+ne*0.55*Math.sin(pe*19)*Math.pow(1-se,5))}he.computeVertexNormals()}g(he,a,p,x,V,B,U,ee)}function y(a,p,x,T,I=0){return[a+T*Math.sin(x)+I*Math.cos(x),p+T*Math.cos(x)-I*Math.sin(x)]}function b(a,p,x,T,I,U,B,V,ee="",ne=0,he=""){if(f(a,p,x,T,I,U,V,ee,ne,B),he){let[re,ie]=y(a,x,B,U/2+0.18);N(re,p,ie,T-0.4,I-0.4,B,he)}}function H(a,p,x,T,I=0){b(a,I+21,p,T,27,3,x,16183783,"",1);for(let U=2;U<T-1;U+=2){let[B,V]=y(a,p,x,1.8,U-T/2);b(B,I+21,V,1.4,25,1.2,x,16776436,"",0.5)}for(let U of[-1,1]){let[B,V]=y(a,p,x,0,U*(T/2+1));w(B,I+6,V,0.55,12,r),w(B,I+11,V,1.4,3,c)}}function X(a,p,x,T,I=0,U=135,B=r,V=[],ee=!1){let ne=a==x,he=ne?p:a,re=ne?T:x;function ie(se,fe,Ae,we,Fe,Ye=ee?9:5,ot=""){if(fe<=se||we<=Ae)return;let Et=(se+fe)/2;f(ne?a:Et,I+(Ae+we)/2,ne?Et:p,ne?Ye:fe-se,we-Ae,ne?fe-se:Ye,Fe,ot)}function pe(se,fe){if(fe<=se)return;if(ie(se,fe,0,U,ee&&p==101&&I==0?h:B,ee?9:5,ee?"rough":""),I>=0&&U>=90)ie(se,fe,0,7,r,ee?11:7),ie(se,fe,U-5,U,r,ee?11:7);if(ee&&I==0&&U==135){if(p==657&&!ne)ie(se,fe,0,U,16249319,9.4);let Ae=ne?a==532?1:-1:p==285||p==588?1:-1,we=ne&&a==997?14672591:16381163;f(ne?a+Ae*4.55:(se+fe)/2,U/2,ne?(se+fe)/2:p+Ae*4.55,ne?0.2:fe-se,U,ne?fe-se:0.2,we)}i.push([ne?a:se,ne?se:p,ne?a:fe,ne?fe:p,I]),P(ne?a:(se+fe)/2,ne?(se+fe)/2:p,ne?8:fe-se,ne?fe-se:8,I,U)}for(let[se,fe,Ae=0,we=106]of V){pe(he,se),ie(se,fe,we,U,B===d?16381161:B),he=fe;let Fe=p==101||ne&&p==101?8410683:Ae?r:16775658;for(let Ye of[se,fe])ie(Ye-1.6,Ye+1.6,0,we+2,Fe,12);if(ie(se,fe,we,we+2,Fe,12),Ae){if(ie(se,fe,0,Ae,p==1105?d:16381161),ie(se-2,fe+2,Ae,Ae+3,r,16),p==592||a==532&&se==671||se==750)ie(se,fe,Ae+3,we,r,1.4,"frost");else ie(se,fe,Ae+3,we,12379887,1,"glass");if(!(p===285&&se===773))for(let Ye=1;Ye<(p==1105?1:Math.ceil((fe-se)/54));Ye++){let ot=se+Ye*(fe-se)/(p==1105?1:Math.ceil((fe-se)/54));ie(ot-1,ot+1,Ae,we,Fe,5)}if(p==1105){for(let Ye of[se+17,fe-17])ie(Ye-1.6,Ye+1.6,Ae,we,r,6);ie(se,se+17,we-16,we-14,r,5),ie(fe-17,fe,we-16,we-14,r,5)}else if(p==592)ie((se+fe)*0.5-1.25,(se+fe)*0.5+1.25,Ae,we,r,6);else if(fe-se>40&&!(p===285&&se===773))ie(se,fe,we-16,we-14,Fe,5);P(ne?a:(se+fe)/2,ne?(se+fe)/2:p,ne?7:fe-se,ne?fe-se:7,I,U)}else if(I==0&&U>110&&fe-se<55)ie(se+1,se+3,0,we-1,h,9)}pe(he,re)}let q=(a,p,x,T=[],I=r,U=0,B=135,V=!1)=>X(p,a,x,a,U,B,I,T,V),te=(a,p,x,T=[],I=r,U=0,B=135,V=!1)=>X(a,p,a,x,U,B,I,T,V),Z=(a,p,x,T=[],I=d,U=0,B=135)=>q(a,p,x,T,I,U,B,!0),me=(a,p,x,T=[],I=d,U=0,B=135)=>te(a,p,x,T,I,U,B,!0);F(532,285,871,590,0,16773845,"tile"),F(532,588,944,660,0,u,"landing"),F(532,656,997,1075,0,u,"carpet"),F(533,286,724,657,0.3,u,"rug",1),F(533,659,718,854,0.3,u,"study"),F(533,854,732,1075,0.3,u,"sage"),F(895,660,997,874,0.4,11378076,"carpet"),F(649,665,718,749,0.5,o,"wood"),F(532,101,764,285,0,u,"wood"),F(532,285,871,660,141,r,"",6),F(870,587,944,660,141,r,"",6);for(let a of[[532,658,770,1075],[770,870,997,1075],[770,658,997,770],[894,770,997,870]])F(...a,141,r,"",6);Z(285,532,871,[[569,684],[773,828,51,116]]),me(532,285,1075,[[671,707,41,113]]),me(871,285,590,[[495,546,45,115]]),Z(588,871,944,[[912,934,65,112]]),me(944,588,657,[[599,642]]),Z(657,532,997,[[719,795]],r,0,135);let Q=13751491;me(997,657,874,[[750,792,81,116]]);function Re(a,p,x){i.push([997,874,997,1075,0]),P(997,974.5,8,201,0,135);for(let[ne,he]of[[3.5,7],[132.5,5]])f(997,ne,974.5,11,he,201,r);for(let[ne,he,re,ie]of[[992.35,E,Q,""],[1001.5,R,16774896,"render"]]){for(let[fe,Ae,we,Fe]of[[874,a-19,0,135],[a+19,1075,0,135],[a-19,a+19,0,p-19],[a-19,a+19,p+19,135]])N(ne,(we+Fe)/2,(fe+Ae)/2,Ae-fe,Fe-we,he,ie,re);let pe=new cr(x,19,96,4),se=pe.attributes.position;for(let fe=0;fe<se.count;fe++){let Ae=se.getX(fe),we=se.getY(fe),Fe=Math.floor(fe/97)/4,Ye=(1-Fe)*x/Math.hypot(Ae,we)+Fe*19/Math.max(Math.abs(Ae),Math.abs(we));se.setXY(fe,Ae*Ye,we*Ye)}g(pe,ne,p,a,re,ie,he)}function ee(ne,he){let re=new li(ne.map(([ie,pe])=>new Te(ie,pe)),96);g(re,997,p,a,he,"",0,0,E)}ee([[x,0.8],[x,-4.15],[x+0.09,-4.49],[x+0.26,-4.67],[x+0.4,-4.7]],16776697),ee([[x,4.5],[x,2.9],[x,0.72]],16315625),ee([[x+0.14,3.58],[x+0.14,0.1],[x-0.2,-0.13],[x-1.12,-0.13],[x-1.35,0.07],[x-1.35,0.71],[x-1.69,0.71],[x-1.92,0.89],[x-1.92,1.56],[x-2.32,1.79],[x-2.32,3.04],[x-1.43,3.58],[x+0.14,3.58]].reverse(),16776438),ee([[x-2.28,1.77],[x-2.48,1.96],[x-2.48,2.75],[x-2.28,2.97]].reverse(),6643541),ee([[x,4.02],[x+0.73,4.54],[x+0.88,4.76],[x+0.88,4.94],[x+0.65,5.24],[x-0.35,5.24],[x-0.7,5],[x-0.74,3.52]],16118765);for(let ne of[E,R])g(new gs(x-2.36,96),999.36,p,a,u,"glass",ne)}Re(1025,87,15.6),Z(1075,532,997,[[570,699,0,128],[743,791],[835,964,0,128]]);for(let a of[570,835]){F(a,1075,a+129,1105,0,u,"carpet"),F(a,1075,a+129,1105,140,r,"",5);for(let p of[a,a+129])me(p,1075,1105,[[1079,1101,42,118]]);Z(1105,a,a+129,[[a+9,a+120,42,118]]),f(a+64,136,1105,142,8,12,r);for(let p of[-1,1]){if(p==1)N(a+64,21,1100.1,126,40,z,"",r);let x=a==570?"plum":"curtain",T=a+64+p*59;for(let I of[-1,1])N(T,66,1070+I*2,22,121,I>0?0:z,x,u,0,1.9)}f(a+64,128,1071,142,8,7,r),f(a+64,125,1088,124,5,35,r),H(a+64,1096,z,86)}for(let a of[732,800])te(a,1011,1075);q(1011,732,800,[[743,791]]),f(730,57,1083,7,114,10,h),f(802,57,1083,7,114,10,h),f(766,118,1083,87,9,16,h),f(766,126,1083,94,6,20,l);for(let a of[570,835]){f(a+64,41,1109,139,4,10,h);for(let p of[a+6,a+123])for(let x=0;x<6;x++)f(p,47+13*x,1110,11,12,4,h);f(a+64,122,1109,140,6,9,h)}for(let a of[538,990])f(a,64,1080,3,128,3,15459546),f(a,5,1081,5,10,4,c);for(let a of[715,818])f(a,51,1081,4,102,5,h);te(724,285,389),te(724,450,592),f(724,23.2,419.5,5,46.4,61,r),f(724,105.15,419.5,5,59.7,61,r),P(724,419.5,5,61,0,135),i.push([724,389,724,450,0]),q(469,724,774),q(592,710,871,[[746,798,51,106],[808,853]]),te(710,592,657,[[599,644]]),te(870,590,657,[[597,641]]),te(719,657,854,[[673,716],[797,841]]),te(649,657,749),q(749,649,719),q(854,532,732),te(732,854,1011,[[860,905]],14409931),te(795,657,770,[[692,737]]),q(770,795,894),te(894,657,874,[[821,866]]),q(874,800,997,[],12962748),te(800,874,1011,[[892,937]]),Z(101,532,764,[[537,759,32,115]],r,0,120),me(532,101,285,[[106,277,32,115]],r,0,120),me(764,101,285,[[107,197,32,115],[201,246]],r,0,120),f(648,127,193,241,2,192,12642036,"glass",0,0,-0.08);for(let a=532;a<=768;a+=46)f(a,126,193,3,5,192,l,"",0,0,-0.08);for(let a of[101,283])f(648,a==101?119:134,a,240,6,4,l);for(let a of[532,764])f(a,124,193,5,9,190,l,"",0,0,-0.08);F(292,717,525,1075,0,10066325),Z(717,292,525,[[338,398,50,94],[443,488]],d,0,115),Z(1075,292,525,[[314,492]],d,0,115),me(292,717,1075,[],d,0,115),me(525,717,1075,[],d,0,115),F(284,710,532,1083,120,c,"",6);for(let a=975;a<1075;a+=6)f(402,108,a,180,4,5,r);for(let[a,p,x,T,I]of[[101,284,764,161,211],[284,635,724,306,380]]){F(532,a,x,p,-91,10066066,"tile"),me(532,a,p,[[T,I,0,84]],d,-91,91),me(x,a,p,[],d,-91,91);for(let U of[a,p])Z(U,532,x,[],d,-91,91);for(let U=a+30;U<p-20;U+=70)f(x-24,-77,U,35,28,45,12162153),f(x-24,-62,U,36,2,46,o)}me(532,635,717,[],d,-91,91),me(871,285,590,[],d,-91,91),Z(285,724,871,[],d,-91,91),Z(588,870,944,[],d,-91,91),me(944,588,658,[],d,-91,91),Z(657,944,997,[],d,-91,91),me(997,657,920,[],d,-91,91);for(let[a,p,x,T]of[[636,662,848,774],[636,774,770,870],[636,870,897,1004],[717,1004,820,1051]])F(a,p,x,T,141.4,u,p<870?"sage":"taupe",1);Z(662,636,848,[[703,806,37,105]],r,141,111),me(636,662,1004,[],h,141,111),me(848,662,774,[],h,141,111),q(774,774,894,[],h,141,111),te(894,774,870,[],h,141,111),q(870,636,897,[[720,763]],h,141,111),me(897,870,1004,[],h,141,111),Z(1004,636,897,[[717,820,0,111]],h,141,111);for(let a of[717,820])me(a,1004,1051,[],r,141,111);Z(1051,717,820,[[727,810,40,103]],r,141,111),F(631,657,902,1009,256,r,"",4),F(709,1000,828,1058,257,c,"",5),F(717,1000,820,1051,252,r,"",3);function Me(a,p,x="roof"){let T=new Dt;T.setAttribute("position",new rt(a.flat(),3)),T.setAttribute("uv",new rt(a.flatMap(()=>[0,0]),2)),T.setIndex(a.length==4?[0,1,2,0,2,3]:[0,1,2]),T.computeVertexNormals(),g(T,0,0,0,x=="roof"?u:p,x)}let Ne=7753801;for(let[a,p]of[[516,634],[1013,899]])Me([[a,142,639],[a,142,1090],[p,267,1005],[p,269,727]],Ne),Me([[a,142,1090],[p,267,1005],[p,142,1090]],Ne);for(let[a,p]of[[634,717],[820,899]])Me([[a,267,1005],[p,267,1005],[p,a==717?191:142,a==717?1048:1090],[a,a==717?191:142,a==717?1048:1090]],Ne);Me([[717,187,1051],[820,187,1051],[820,142,1090],[717,142,1090]],Ne),F(634,721,899,1005,267,Ne,"roof"),F(520,275,883,659,147,c,"roof"),f(766,139,1100,492,9,22,r),f(765,139,1088,503,7,9,r),f(765,145,1092,504,4,5,c),Me([[516,142,639],[634,269,727],[636,245,711],[636,142,639]],Ne),Me([[848,142,639],[848,269,727],[899,269,727],[1013,142,639]],Ne),Me([[636,142,639],[636,173,660],[848,173,660],[848,142,639]],Ne),F(630,653,854,723,259,Ne,"roof");for(let a of[516,1013])f(a,139,864,9,7,456,r);for(let a=0;a<6;a++)f(776+a*13,5+a*5,796,13,10+a*10,50,u,"landing");for(let a=0;a<2;a++)f(871,35+a*5,783+a*24.5,46,70+10*a,24.5,u,"landing");for(let a=0;a<2;a++)f(871,88+a*9,832+a*25,46,9,25,u,"landing");f(871,42,820,46,84,3,r),f(871,86,845,46,3,48,r,"",0,-0.17),P(871,820,46,3,0,64);for(let a=0;a<5;a++)f(840-a*16,105+a*8,846,16,8,48,u,"landing");for(let a=0;a<13;a++){let p=771+a*6;f(p,23+a*4.6,772,1.6,46,1.6,r),f(p,160,865,2,40,2,r)}f(807,74,772,100,4,4,r,"",0,0,0,0.655),f(770,160,796,4,41,53,r),f(808,180,865,80,4,4,r),P(809,772,85,3,0,118),P(770,795,4,51,141),P(809,821,78,2,0,141);for(let a=0;a<16;a++){let p=8+4.8*a;f(773+4.8*a,p/2,822.2,4.7,p,1.3,r)}f(770,38,822,5,76,5,v,"",0.8),f(812,89,822,100,4,4,v,"",0,0,0,0.68);for(let a of[723,809])for(let p=0;p<5;p++)f(a+(a<765?1:-1)*3,8+p*21,1086,13,12,7,15918543);for(let a of[639,896])f(a,21,1109,133,2,3,d);for(let a of[716,820])f(a,217,1051,5,74,6,r);f(768,179,1052,109,4,6,r),f(768,251,1053,114,5,9,r);function tt(a,p,x,T,I,U){let B=U===1,V=["tweed","hide","fabric"][U],ee=32*x,ne=16777215,he=B?11909033:15130062,re=(Ae,we,Fe)=>{let[Ye,ot]=y(a,p,T,Fe,Ae);return[Ye,I+we,ot]},ie=(Ae,we,Fe,Ye,ot,Et)=>{let[C,k,J]=re(Ae,we,Fe);M(C,k,J,Ye,Ye,Ye,ot,Et)},pe=(Ae,we)=>Math.sign(Ae)*Math.pow(Math.abs(Ae),we);function se(Ae,we,Fe,Ye,ot,Et,C,k,J=V,j=16777215,W=0){let _e=t()*6.28,Pe=k==="arm",ze=k==="back",Ge=k==="seat",Ze=k==="pillow",Je=new jt(1,1,72,48),Ve=Je.attributes.position;function dt(pt,lt){let We=Math.cos(pt),bt=Math.sin(pt),Qe=pe(Math.sin(lt),Ze?0.59:0.49),en=pe(Math.cos(lt),Pe?0.64:0.52),At=pe(We,Pe?0.74:0.51)*en,Lt=Qe,gn=pe(bt,Pe?0.72:0.5)*en,Rt=Math.abs(At),an=Math.max(0,bt),fi=0.016*(Math.sin(pt*29+lt*5+_e)+0.61*Math.cos(45*pt-12*lt))*Math.pow(Math.abs(Qe),3),Ht=(Math.sin(At*31+Lt*4+_e)+0.45*Math.sin(At*51-Lt*5))*(0.2+0.8*Math.abs(Lt)**5),As=Math.exp(-Math.pow((1-Math.abs(At))*11,2));if(ze){let qa=Math.exp(-Math.pow(10*(Qe+0.19+0.048*Math.cos(3.2*At+_e)),2)),vc=Math.exp(-Math.pow(8*(Rt-0.75+Qe*0.04),2))*(0.5+0.5*Qe),yc=Math.exp(-Math.pow((Qe-0.68)*2.5,2));gn+=an*(0.29*yc-0.37*qa-0.16*vc-0.09*At*At+0.025*Ht),At*=1+0.04*Qe-0.075*Qe*Qe-0.065*qa,Lt-=0.047*Rt**3}else if(Ge)gn-=0.18*Math.exp(-3.8*(At*At+Qe*Qe))*an,gn+=0.042*Ht*an+0.046*Math.cos(5*At+_e)*Math.abs(Lt)**2,At*=1+0.045*Qe;else if(Pe)At*=0.98+0.11*Qe-0.05*Qe*Qe,gn+=0.054*Math.sin(Qe*3.1+_e)+0.046*Ht,At+=0.034*Math.cos(Qe*12+pt*5);else if(Ze)At*=0.96+0.12*Qe*Qe,Lt*=0.98+0.105*Rt*Rt,gn+=an*(0.17-0.22*Math.exp(-9*(Qe*Qe+At*At))+0.08*Ht);let Rs=Math.exp(-Math.pow((bt-0.37)*13,2));gn+=fi-0.023*Rs,At*=1+fi-0.013*Rs,Lt+=0.018*Math.cos(At*5+_e)*Qe;let Ji=At*Ye*0.5,Wa=Lt*ot*0.5,Va=gn*Et*0.5,Xa=Wa*Math.cos(C)-Va*Math.sin(C),xc=Wa*Math.sin(C)+Va*Math.cos(C);return re(Ae+Ji*Math.cos(W)-Xa*Math.sin(W),we+Xa*Math.cos(W)+Ji*Math.sin(W),Fe+xc)}for(let pt=0;pt<Ve.count;pt++){let lt=-Je.attributes.uv.getX(pt)*Math.PI*2,We=(Je.attributes.uv.getY(pt)-0.5)*Math.PI;Ve.setXYZ(pt,...dt(lt,We))}Je.computeVertexNormals();for(let pt=0;pt<=48;pt++){let lt=Je.attributes.normal,We=pt*73,bt=new O().fromBufferAttribute(lt,We).add(new O().fromBufferAttribute(lt,We+72)).normalize();lt.setXYZ(We,bt.x,bt.y,bt.z),lt.setXYZ(We+72,bt.x,bt.y,bt.z)}if(g(Je,0,0,0,j,J),k==="base")return;let Mt=[];for(let pt=0;pt<=32;pt++)Mt.push(new O(...dt(0.43,Math.PI*(pt/32-0.5))));for(let pt=32;pt>=0;pt--)Mt.push(new O(...dt(Math.PI-0.43,Math.PI*(pt/32-0.5))));let Ct=new Bi(Mt,!0);g(new vs(Ct,88,Ze?0.09:0.135,5,!0),0,0,0,he,J)}for(let Ae of[-1,1])for(let we of[-15,15]){let[Fe,Ye,ot]=re(Ae*(ee/2-2),1.76,we);w(Fe,Ye,ot,1.95,3.55,l,1.48)}se(0,10,-1,ee+10,16,42,0,"base");for(let Ae=0;Ae<x;Ae++){let we=(Ae-(x-1)*0.5)*32;se(we,31,-16,34.3,44,12,-0.12,"base"),se(we,37,-9.6,34.8,37+t()*1.25,15.2,-0.214+t()*0.04,"back"),se(we,18.3,8.35,33.2,31,12,-1.49,"seat"),se(we,10.75,18.4,32.2,16.3,9,0.107,"foot")}for(let Ae of[-1,1]){let we=(ee/2+3.1)*Ae;if(se(we,16,1.4,9.3,30,40,0.028,"base"),se(we,29,1,12.4,42,11.3,-1.61,"arm"),se(we*0.99,34,-13,10.7,33,17,-0.26,"arm"),U===0){let Fe=re(we,29.9,21.7);b(...Fe,6.3,3.8,5.8,T,u,"walnut",1.84),Y([re(we,30.3,22.7),re(we,32.6,19.1),re(we,33.1,14.1)],1.52,u,"walnut",!0)}if(!B&&Ae===1||x===3&&Ae===-1)se((ee/2-8)*Ae,31,4,19,19,9,-0.35,"pillow",B?"wool":"pillow",16777215,-0.34*Ae)}let fe=Math.abs(Math.sin(T))>0.7;P(a,p,fe?43:ee+13,fe?ee+13:43,I)}function oe(a,p){function x(T,I,U,B){let V=new li([[0,-0.8],[0.91,-0.8],[0.985,-0.49],[1,0],[0.985,0.54],[0.95,0.8],[0,0.8]].map(([ne,he])=>new Te(ne,he)),60),ee=V.attributes.position;for(let ne=0;ne<ee.count;ne++){let he=ee.getX(ne),re=ee.getZ(ne),ie=Math.hypot(he,re);if(ie>0){let pe=Math.pow((he/ie)**12+(re/ie)**12,-0.08333333333333333);ee.setX(ne,he*pe),ee.setZ(ne,re*pe)}}V.computeVertexNormals(),g(V.scale(I,1,U),a,T,p,B,"darkwood")}x(7,13,28,15654102),x(22,16.3,32,u);for(let T of[-1,1])for(let I of[-1,1])ge(a+10.5*T,0,p+17*I,[[0,0],[1.75,0],[1.9,1.1],[1.3,2],[1,4],[1.8,5],[1.85,7],[1.3,8],[0.93,9],[1.55,14],[1.74,16],[1,17],[1,18],[1.8,19],[2,22],[0,22]],u,"darkwood");for(let T=0;T<3;T++){let I=0.08-T*0.18;f(a,8.45+T*1.35,p+4,18,1.32,25,[4739415,7548709,3426621][T],"",0.2,I),f(a+0.4,8.45+T*1.35,p+4,17.6,0.96,24.7,h,"",0.2,I)}Ie(a-2,22.95,p+11,0.78),He(a-2,23.36,p+11,14664877,0.96),w(a-2,26.8,p+11,1.77,0.12,5518633),f(a+3,23.46,p-9,3.2,1.12,12,2434856,"",0.5,-0.4);for(let T=0;T<7;T++)for(let I=-1;I<2;I++){let[U,B]=y(a+3,p-9,-0.4,T*1.14-3.85,I*0.82);M(U,24.04,B,0.29,0.12,0.32,T===0&&I===-1?10499108:8751241)}P(a,p,31,61)}function Ee(a,p,x,T,I,U,B=l){for(let V of[-1,1])for(let ee of[-1,1])f(a+V*(T/2-2),p+I/2,x+ee*(U/2-2),2,I,2,B,"",0.4)}function Be(a,p,x,T,I=0,U=37,B=o){Ee(a,I,p,x,U,T,B),f(a,I+U,p,x,2,T,B,"wood",0.8),P(a,p,x,T,I)}function Ue(a,p,x,T=0,I=v){let U=I===o;Ee(a,T,p,21,22,21,U?o:l),b(a,T+23,p,23,4,22,x,U?8933430:I,"",1.8);let[B,V]=y(a,p,x,11);if(U){b(B,T+44,V,23,5,2,x,o,"wood",1);for(let ee=-2;ee<=2;ee++){let[ne,he]=y(B,V,x,0,ee*5);b(ne,T+33,he,1.8,20,1.7,x,o,"wood",0.5)}}else{let ee=(ne,he,re)=>{let[ie,pe]=y(a,p,x,re,ne);return[ie,T+he,pe]};for(let ne of[-1,1])Y([ee(ne*9,19,8.7),ee(ne*9.5,43,11),ee(ne*8.6,49,12)],1.01,u,"darkwood",!0);Y([ee(-9,47,12),ee(0,49,13),ee(9,47,12)],1.64,u,"darkwood",!0);for(let ne=-2;ne<=2;ne++)Y([ee(ne*3.09,24,10.5),ee(ne*3.09,47.5,12.5)],0.56,u,"walnut");b(B,T+38,V,15.46,14.4,3.3,x,I,"linen",1.56)}}function ye(a,p,x,T,I,U,B,V=0,ee=h,ne=1){let he=Math.abs(Math.sin(U))>0.9;b(a,V+I/2,p,x,I,T,U,ee===o?u:ee,ee==o?"honey":"");for(let re=0;re<ne;re++){let[ie,pe]=y(a,p,U,T/2+0.6,(re-(ne-1)/2)*x/ne);if(b(ie,V+I/2+1,pe,x/ne-0.3,I-2,1.2,U,ee,"",0.3,B),["drawer","wardrobe","dresser","pine","panel","darkwood"].includes(B)){let se=B==="drawer"||B==="dresser"?3:1,fe=x/ne-1.1,Ae=(I-3)/se;for(let we=0;we<se;we++){let Fe=V+2+Ae*(we+0.5),[Ye,ot]=y(ie,pe,U,0.86);if(b(Ye,Fe,ot,fe,Ae-0.6,1.15,U,u,B,0.48),Ae>36)[Ye,ot]=y(ie,pe,U,1.53),b(Ye,Fe,ot,fe-5,Ae-8,0.65,U,13878192,B,0.3),[Ye,ot]=y(ie,pe,U,1.94),b(Ye,Fe,ot,fe-6.3,Ae-9.3,0.55,U,16776436,B,0.26);let[Et,C]=y(ie,pe,U,2.25,se===1?(re%2?-1:1)*(fe/2-2):0),k=se===1?V+I*0.43:Fe;if(M(Et,k,C,1.08,1.08,1.08,13343321,"gold"),Ae>36)Y([[Et,k,C],[Et,k+6,C]],0.42,13673815,"gold")}}}P(a,p,he?T:x,he?x:T,V,I)}function qe(a,p,x,T,I=0,U=0){tt(a,p,x,T,I,U)}function at(a,p,x=0,T=25){w(a,x+T*0.16,p,T*0.2,T*0.32,12680277,T*0.14);for(let I=0;I<20;I++){let U=Math.sin(I*2.4),B=Math.cos(I*2.4);g(new Pn(1,7,5).scale(T*0.05,T*0.34,T*0.09),a+U*T*0.19,x+T*(0.56+0.1*t()),p+B*T*0.19,I%2?4878385:8819544,"",I*2.4,0.84+t()*0.45)}}function Ke(a,p,x){w(a,x+4,p,2.8,8,8690313,3.4);for(let T=0;T<15;T++){let I=8+t()*7,U=T*2.4,B=t()*0.58;g(new Qt(0.13,0.21,I,6),a+Math.sin(U)*I*B/2,x+5+I/2,p+Math.cos(U)*I*B/2,m,"",U,B);let V=a+Math.sin(U)*I*Math.sin(B),ee=p+Math.cos(U)*I*Math.sin(B);for(let ne=0;ne<5;ne++)M(V+Math.sin(ne*1.25)*0.9,x+5+I*Math.cos(B),ee+Math.cos(ne*1.25)*0.9,0.8,1.35,0.8,T%3?16762169:16776691)}}function de(a,p,x,T=!1){let I=Math.sign(x);b(a,2,p,79,3,32,x,h,"",1),b(a,31,p,68,55,14,x,h,"",0,T?"stonefire":"marble"),b(a+I*7.7,23,p,29,38,2,x,_,"",0,"flame");for(let U of[-1,1])b(a+I*9.15,23,p+U*13,1.4,38,1.6,x,_,"gold",0.31),w(a+I*14,10,p+U*11,0.71,13,_),M(a+I*14,17,p+U*11,1.12,1.24,1.12,_,"gold");b(a+I*9.3,40,p,27,3,2,x,_,"gold",0.35),b(a+I*10,37,p,24,2,3,x,c,"steel",0.34);for(let U=0;U<5;U++)b(a+I*14,5+U*1.98,p,22,0.84,1.1,x,U%2?c:_,U%2?"steel":"gold",0.38);for(let U=0;U<26;U++)M(a+I*(11+t()*2),10+t()*4,p+(t()-0.5)*18,1.34,1.4,1.8,U%4?2695454:10306586);for(let U of[-1,1])b(a+I*7.8,30,p+U*28,10,54,1.8,x,T?14734530:h,"",0.6);if(b(a,59,p,75,2,18,x,T?c:h,"",0.65),b(a,66,p,12,12,4,x,_,"",1,"clock"),T)at(a,p-24,60,10);else Ke(a+I*13,p+21,4);P(a,p,16,74)}function L(a,p,x){b(a,2,p,48,3,22,x,l,"wood"),b(a,25,p,48,2,22,x,l,"wood");for(let U of[-22,-11,11,22]){let[B,V]=y(a,p,x,0,U);b(B,13,V,2,21,21,x,l,"wood")}let[T,I]=y(a,p,x,8);N(T,13,I,18,19,x,"books"),b(a,28,p,23,3,10,x,c,"",1),b(a,44,p,48,30,3,x,1513241,"",1),[T,I]=y(a,p,x,1.7),N(T,45,I,46,26,x,"screen"),P(a,p,22,45)}qe(831,971,2,R),qe(931,910,1,-1.13),qe(866,1043,1,2.32),de(985,966,E),L(967,1035,-2.09),at(983,905,36,17),ye(980,907,35,22,36,E,"darkwood",0,l);for(let a=0;a<3;a++)Be(878,897,31-a*6,18-a*2,0,25-a*4,l);H(874,882,0,46),N(537.1,68,467,357,123,R,"flock");for(let[a,p,x,T]of[[290,389,6.5,129.5],[450,584,6.5,129.5],[389,450,6.5,46],[389,450,76,129.5]])N(721.18,(x+T)*0.5,(a+p)*0.5,p-a,T-x,E,"feather",16775665);N(627,134.76,469,178,357,0,"ceiling",u,R),qe(681,428,3,E,0,1),qe(572,497,1,2.03,0,1),de(545,405,R,!0),L(566,323,0.58),oe(618,411);for(let a of[340,471])b(541,87,a,6,12,3,R,_,"",1),M(544,90,a,4,6,4,16773048,"glow");H(608,648,z,77),Be(607,586,61,83,0,37,l),Ke(607,586,39);for(let a of[565,604])Ue(568,a,E),Ue(646,a,R);Ue(607,631,0),Ue(607,540,z),N(727,64,528,108,119,R,"kpaper"),N(728,61,342,93,32,R,"tile"),N(728,61,458,15,32,R,"tile"),N(865.8,61,378,172,32,E,"tile"),F(760,319,835,485,0.76,u,"runner",0.3);for(let a=0;a<5;a++){let p=332+a*29;if(ye(742,p,28.9,27,44,R,a==1||a==4?"drawers":"kitchen",0,o),ye(737,p,28.9,18,36,R,"cupboard",76,o),a>=3)continue;if(ye(852,p,28.9,26,44,E,a==1?"drawers":"kitchen",0,o),a<3)ye(857,p,28.9,17,36,E,"cupboard",76,o)}ye(799,304,84,27,44,0,"sink",0,o,3),N(827,23,319.3,27,40,0,"dishwasher"),ye(852,419,31,27,114,E,"cupboard",0,o),N(836.7,66,419,30,60,E,"cooker"),ye(852,461,49,27,114,E,"cupboard",0,o);for(let[a,p,x,T]of[[743,379,31,175],[852,360,29,87],[799,304,86,30]])f(a,45,p,x,2,T,16709094,"counter",0.6);N(851,46.7,367,28,26,E,"hob",u,E),F(801,484,842,589,0.76,u,"runner",0.3),w(761,38,527,28,2.1,o),w(761,19,527,5,38,o),P(761,527,44,44),Ue(761,490,z,0,o),Ue(761,563,0,0,o),f(789,129,385,5,3,75,v,"glow",1);for(let a of[540,756]){for(let p of[112,164,218,276])if(a===540||p!==218)f(a,73,p,3,83,3,l,"wood");f(a,100,193,3,2,171,l,"wood")}for(let a of[541,596,649,704,756])f(a,74,108,3,84,4,l,"wood");for(let a of[34,99,114])f(648,a,108,221,3,4,l,"wood");for(let a of[572,682])f(a,53,284,4,106,11,l,"wood");f(627,105,283,111,5,10,l,"wood"),f(654,52,285,53,102,2,13755627,"glass"),f(628,52,285,3,102,5,l,"wood"),b(669,18,112,30,33,6,0,l,"",1,"brass"),w(632,18,176,2.3,36,l),f(632,37,176,71,1.5,51,12038030,"glass",0.65),f(632,39,176,72,1.5,52,r,"glass",0.65),Ke(632,176,40),P(632,176,74,68),at(557,134,0,38),at(734,133,0,27),Be(556,221,25,48,0,21),f(916,10,1060,30,17,21,u,"cushion",3),f(916,19,1060,32,6,22,u,"tweed",2.97),P(916,1060,30,21,0,22);function Y(a,p,x=11052706,T="chrome",I=!1){let U=a.map((B)=>new O(...B));if(I)g(new vs(new Bi(U),26,p,9),0,0,0,x,T);else for(let B=1;B<U.length;B++){let V=U[B-1],ee=U[B],ne=V.clone().lerp(ee,0.5),he=ee.clone().sub(V),re=new Qt(p,p,he.length(),8);re.applyQuaternion(new bn().setFromUnitVectors(new O(0,1,0),he.normalize())),g(re,ne.x,ne.y,ne.z,x,T)}}function ge(a,p,x,T,I,U="ceramic",B=1,V=0){let ee=new li(T.map(([ne,he])=>new Te(ne*B,he*B)),32);g(ee,a,p,x,I,U,0,V)}function be(a,p,x,T,I,U,B,V,ee,ne){let he=new hn(T,I,U,24,16,16),re=he.attributes.position,ie=Math.min(V,T*0.47,I*0.47,U*0.47);for(let pe=0;pe<re.count;pe++){let se=new O().fromBufferAttribute(re,pe),fe=se.clone();for(let J=0;J<3;J++){let j=[T,I,U][J]*0.5-ie;fe.setComponent(J,Math.min(j,Math.max(-j,se.getComponent(J))))}let Ae=se.clone().sub(fe).normalize(),we=se.x/T,Fe=se.y/I,Ye=se.z/U,ot=Math.pow(1-Math.abs(we)*2,2),Et=Math.sin(58*we+Math.cos(Fe*9+Ye*5)*2),C=0.17*Math.sin(74*we+Fe*7)*Math.pow(Math.abs(Fe*2),3)+0.095*Et-0.055*Math.cos(44*Fe+Ye*14),k=0.42*Math.exp(-Math.pow(9*(Fe-0.08*Math.cos(6*we)),2))*(ot+0.3);fe.addScaledVector(Ae,ie+C-k+0.55*ot),re.setXYZ(pe,fe.x,fe.y,fe.z)}he.computeVertexNormals(),g(he,a,p,x,u,B,ee,ne)}function Se(a,p,x,T,I,U,B){b(a,p,x,T,I,1.3,U,5387553,"darkwood");let[V,ee]=y(a,x,U,0.76);b(V,p,ee,T-1.6,I-1.6,0.26,U,v),[V,ee]=y(a,x,U,0.96),N(V,p,ee,T*0.74,I*0.67,U,B)}function He(a,p,x,T=14476779,I=1){ge(a,p,x,[[0,0],[1.6,0],[2,1.4],[2.25,4.2],[1.97,4.2],[1.72,0.4],[0,0.4]],T,"ceramic",I),Y([[a+2*I,p+3.4*I,x],[a+3.7*I,p+3*I,x],[a+3.4*I,p+1.9*I,x],[a+1.8*I,p+1.2*I,x]],0.25*I,T,"ceramic",!0)}function Ie(a,p,x,T=1,I=0){ge(a,p,x,[[0,0],[3.6,0],[6.3,1],[6.4,1.3],[6,1.4],[4.4,0.62],[3.5,0.4],[0,0.4]],16776177,"ceramic",T,I),g(new Tn(6.26*T,0.065*T,5,36),a,p+1.32*T*Math.cos(I),x+1.32*T*Math.sin(I),_,"gold",0,I+R)}function Xe(){for(let[a,p,x,T,I,U]of[[757.25,332,R,29,42,23],[838.25,332,E,29,42,23],[747.4,332,R,29,34,95],[847.25,332,E,29,34,95],[836.8,461,E,47,105,57],[799,318.8,0,27,42,23]]){let B=p===461?1:x===0?3:a>800?3:5;for(let V=0;V<B;V++){let[ee,ne]=y(a,p,x,0,x===0?(V-1)*28:(x===R?-1:1)*V*29);if(x===0&&V===2)continue;if(U===23&&x!==0&&(V===1||V===4)){for(let ie=0;ie<4;ie++){let pe=7.6+10.2*ie;b(ee,pe,ne,T-2,9.3,0.85,x,u,"honey",0.4);let[se,fe]=y(ee,ne,x,1.35);M(se,pe,fe,0.84,0.84,0.84,9917481)}continue}if(p===461)continue;et(ee,U,ne,T,I,x);let[he,re]=y(ee,ne,x,1.27,(V%2?-1:1)*(T*0.5-2.7));M(he,U+(U>75?-1:1)*(I/2-3),re,1.08,1.08,1.08,9982499)}}}Xe();for(let a of[739,855])f(a,114,389,23,3,146,u,"honey",0.6);N(832.1,72,417,13,24,E,"tea",u,0,0.7),N(832.05,39.5,423,15,25,E,"linen",15254949,0,0.86),f(801,46.24,304,52,0.67,22,13290440,"steel",0.3),f(791,46.64,304,24,0.4,18,6317157,"steel",0.2),Y([[790,46.4,295],[790,58,295],[790,64,299],[790,63,304],[790,59,305]],0.76,u,"chrome",!0);for(let a of[786,794])Y([[790,49,295],[a,51,295],[a,52,295]],0.56),Y([[a-1.4,52,295],[a+1.4,52,295]],0.32);for(let a of[297,311])Y([[804,47,a],[804,51,a],[826,51,a],[826,47,a]],0.27);for(let a=0;a<7;a++){let p=805+a*2.85;Y([[p,47,297],[p,49,297],[p,49,311],[p,47,311]],0.21);let x=new Qt(6,5.75,0.42,32);g(x,p,52,305,v,"ceramic",0,0,1.31)}for(let a of[782,809,817])if(ge(a,54,292,[[0,0],[2.4,0],[3,4.9],[0,4.9]],a===782?13358774:v),a===809)Ke(a,292,58.8);else at(a,292,58.8,11);for(let a=0;a<5;a++){let p=324+a*6;Y([[860,74,p],[860,63,p]],0.27),M(860,61,p,1.3,2,1.7,11845055,"chrome")}for(let a of[844,858])for(let p of[361,373])w(a,47.5,p,4,1,c),f(a,48,p,11,0.6,0.7,c),f(a,48,p,0.7,0.6,11,c);g(new Qt(5.8,5.8,1.1,56),800,125,291,c,"",0,R),g(new gs(5.52,56),800,125,291.8,u,"dial"),f(744,47,404,17,1,22,u,"honey",0.45),He(746,48,403,v),He(744,48,410,8494244);for(let a=0;a<5;a++)Ie(744,46.4+a*0.52,352,0.9);f(735,51,322,7,10,9,u,"walnut",1);for(let a=0;a<5;a++)f(734,58,319+a*1.6,1.1,8,0.95,c,"",0.36,0,0,-0.18);let D=new jt(1,1,112,26),A=D.attributes.position;for(let a=0;a<A.count;a++){let p=D.attributes.uv.getX(a),x=D.attributes.uv.getY(a),T=2*Math.PI*p,I=Math.min(1,x*1.38)*28.3,U=Math.max(0,x-0.72)*3.57;I+=U*(0.9+0.9*Math.cos(T*17)+0.54*Math.sin(T*32)),A.setXYZ(a,Math.sin(T)*I,39.46-U*(7.5+1.35*Math.sin(T*4)),Math.cos(T)*I),D.attributes.uv.setXY(a,Math.sin(T)*x*2.3,Math.cos(T)*x*2.3)}D.computeVertexNormals();for(let a=0;a<A.count;a++)D.attributes.normal.setY(a,Math.abs(D.attributes.normal.getY(a)));g(D,761,0,527,u,"gingham",0,0,0,"cloth");for(let[a,p]of[[762,510],[762,544],[779,527],[744,527]]){let x=a==762?0:R;N(a,39.7,p,16.3,15.4,x,"mat",u,E),Ie(a,39.8,p);let[T,I]=y(a,p,x,0,7.6);b(T,40.2,I,0.7,0.52,9,x,13155486,"chrome",0.19)}for(let a of[752,770])ge(a,39.6,519,[[0,0],[2.2,0],[2.5,6],[2.3,6],[2,1],[0,1]],14148589,"vessel");for(let[a,p]of[[756,530],[766,526],[757,521]]){ge(a,39.6,p,[[0,0],[3,0.3],[5,4],[4.7,4],[0,1]],a===766?3692150:v);for(let x=0;x<18;x++)M(a+t()*5-2.5,42.4+t(),p+t()*5-2.5,0.92,0.72,1.1,a===766?7617567:13530148)}f(709,51,546,20,99,94,15054231,"darkwood"),P(709,546,20,94);for(let a=0;a<3;a++){let p=515+a*31;b(697,23,p,30,42,5,E,14856089,"darkwood",0.8),b(694,24,p,24,35,1,E,15516323,"darkwood",0.48),M(693,37,p,1,1,1,_,"gold");for(let x=0;x<3;x++){let T=45+18*x;for(let I=0;I<4;I++){let U=p-10+I*6;if((x+I+a)%3===0)He(694,T,U,v,0.82);else ge(694,T,U,[[0,0],[2,0],[0.5,0.7],[0.32,3.8],[1.9,5.3],[2.1,8.5],[1.7,8.5],[0.6,5]],a%2?10844727:v,a%2?"gold":"vessel")}}if(a!==1)f(689,63,p,0.45,35,29,u,"cabglass")}for(let a of[44,62,80,100])f(699,a,546,24,1.2,95,14791313,"darkwood");for(let a of[499,531,562,593])f(697,71,a,16,56,1.9,14791313,"darkwood");f(693,78.8,546,1.3,0.9,26,16764808,"glow");for(let a=0;a<7;a++)Se(694,87+a%3*1.5,506+a*13,10,12+a%3*2,E,a%2?"snow":"print");for(let a of[371,472])Se(720,83,a,31,23,E,a==430?"snow":"print2");for(let a=0;a<4;a++)Se(632-a%2*20,94-Math.floor(a/2)*19,650,16,13,z,a%2?"print":"snow");for(let a of[41,63,85]){f(560,a,640,43,1,12,v);for(let p=0;p<4;p++)He(544+p*10,a+1,641,p%2?h:10447174)}for(let a=0;a<4;a++)Ie(567,72,644-a*0.7,1.2,-R);f(872,72,720,32,46,33,r,"",0.8);for(let a of[24,71])g(new Qt(10,10,1.4,36),854.5,a,720,3425108,"screen",0,0,R),N(854.35,a+17,720,28,5,E,"control");ge(696,0,332,[[0,0],[7,0],[7,1],[5,1.8],[1,2],[0.6,2.4],[0.6,87],[2.5,89],[0,89]],u,"gold"),ge(696,88,332,[[0,0],[1.8,0],[6,2],[10,5.5],[10.4,6],[9.9,6.3],[5,3],[0,2]],v,"glow"),Y([[696,62,332],[695,68,332],[687,70,335],[684,66,338]],0.54,13351822,"gold",!0),M(684,65,338,2.3,3,2.3,v,"glow"),F(720,657,798,1011,0.74,u,"landing",0.55),F(770,822,894,874,0.78,u,"landing",0.5);for(let a of[821]){f(771,31,a,5.3,62,5.3,r,"",1);for(let p=1;p<12;p++){let x=771+p*6.45;f(x,23+p*5.25,a,1.8,49,1.8,v)}f(809,79,a,104,4,4,r,"",0,0,0,0.687)}f(810,35,821,98,10,5,r,"",0,0,0,0.7),f(807,110,845,89,6,49,r,"",0,0,0,-0.454),H(771,598,0,47);for(let a of[748,948]){w(760,124,a,0.56,22,_),w(760,109,a,5,8,_);for(let p of[-1,1])f(760+p*6,110,a,7,1,1,_),M(760+p*9,111,a,3.8,6,4,16776413,"glow")}ye(735,743,38,21,48,R,"dresser",0,l),f(735,57,743,16,19,37,l,"wood",1,0,0,0.24);for(let a of[887,760]){f(762,123,a,66,24,3,16775666);for(let p=0;p<24;p++)for(let x of[-1,1]){let T=(p+1)/25,I=20*(1-Math.sqrt(1-(1-T)**2));f(762+x*(32-p*0.68),111-I/2,a,0.69,I,3,r)}}for(let[a,p,x]of[[733,998,R],[719,760,R],[800,890,E],[712,649,R],[730,910,R]]){b(a,60,p,5,7,1,x,v,"",0.4);let[T,I]=y(a,p,x,0.8);b(T,60,I,1.6,2.7,0.45,x,r)}function K(a,p,x,T,I){let U=["quilt","silk","duvet"][I],B=["","bedvalance","linen"][I];if(f(a,T+13,p,x,22,98,I===0?8267831:v,"",3),I===0)N(a,T+13,p+49.3,x,21,0,"linen",9713752,0,1.3),N(a+x/2+0.8,T+13,p,96,23,R,"linen",10171222,0,1.5),N(a,T+30,p+53.25,x+1,13,0,"bedvalance",9450832,0,0.85);if(f(a,T+31,p-49,x+2,59,5,I==1?l:h,"",2),!I)M(a,T+53,p-49,x*0.37,14,2,h);f(a,T+24,p,x+1,13,99,v,"",5),f(a,T+29,p+7,x+4,10,90,u,U,5);let V=new jt(x+5,91,52,48),ee=V.attributes.position;for(let ne=0;ne<ee.count;ne++){let he=ee.getX(ne),re=ee.getY(ne),ie=Math.max(0,Math.abs(he)-x*0.45),pe=(Math.sin(he*0.67+re*0.28)+Math.cos(re*0.52+he*0.36))*0.34;ee.setZ(ne,(I==0&&re<-16?-4:1)+pe+Math.sin(he*0.24)*0.42+Math.sin(re*0.33)*0.3-ie*ie*0.14)}if(V.computeVertexNormals(),g(V,a,T+36,p+7,u,U,0,E,0,"cloth"),I)for(let[ne,he,re,ie]of[[a,p+49.4,0,x],[a-x/2-0.6,p,E,96],[a+x/2+0.6,p,R,96]])N(ne,T+11,he,ie,19,re,B,u,0,0.85);if(I===0)f(a,T+30,p+35,x+7,16,36,7415365,"",4),f(a,T+36,p+34,x+5,7,30,14729658,"",3),N(a,T+39.7,p+33,x,25,0,"throw",u,E),f(a,T+41,p-26,32,14,12,8792146,"",5);for(let ne of[-1,1]){let he=a+ne*x*0.24;if(f(he,T+40,p-37,x*0.48,22,11,r,"",4,0,-0.41),!I)N(he,T+42,p-30,x*0.44,17,0,ne===1?"pillow":"pillow2",u,-0.41,1)}P(a,p,x,98,T)}K(608,915,72,0,0);for(let a of[553,665])ye(a,877,28,26,33,0,"drawer",0,h),w(a,46,874,0.55,26,_),w(a,58,874,3.2,6,r);at(669,877,34,19),Ke(551,878,34),N(633,69,857.1,189,124,0,"",14081220),N(537.1,68,965,211,124,R,"",15263182);for(let a of[940,1028])ye(708,a,58,32,111,E,"wardrobe",0,h,2);ye(708,984,29,32,48,E,"drawer",0,h),ye(708,984,29,32,27,E,"wardrobe",84,h,1),b(708,62,984,26,19,3,E,c,"steel",0.54,"screen"),f(708,112,984,34,3,151,h,"",0.6),f(708,49,984,32,2,28,h,"",0.33),f(713,67,984,8,33,30,h),ye(551,998,71,26,38,R,"drawer",0,h,2),b(542,72,996,49,57,3,R,h,"",1,"bathroom"),at(553,979,39,14),Ue(566,944,E),N(537.48,85,949,25,33,R,"vase"),f(608,118,980,42,3,11,v,"",1);for(let a of[592,608,624])M(a,116,981,5,2.3,4,16772548,"glow");Be(594,683,88,35),Ue(609,717,0,0,c),b(607,51,678,36,22,2,0,c,"",0.7,"screen"),f(607,39,690,30,1,9,c),w(563,56,677,0.75,36,c),f(570,74,677,16,2,2,c),M(578,73,677,6,3,4,c),ye(575,832,70,30,96,z,"pine",0,o,2),ye(551,755,44,23,53,R,"dresser",0,l),N(539,75,688,36,85,R,"lace");for(let a of[670,707])N(541,74,a,12,90,R,"curtain",u,0,1.3);H(541,690,R,36);for(let a of[664,850])N(625,103,a,164,9,a==664?0:z,"band");ye(855,678,65,28,44,0,"panel",0,r,2),b(872,24,720,31,48,33,E,r,"",1);for(let[a,p,x]of[[11,c,855],[9,8619909,854.5],[7,3291193,854]])g(new Qt(a,a,0.6,36),x,22,720,p,"",0,0,R);f(853,45,679,27,1,19,12697015);function ae(a,p){f(a,24,p-10,19,39,8,r,"",2),w(a,9,p+2,8,18,r,6),M(a,16,p+3,10,6,13,r),M(a,22,p+3,10,1.8,14,15394527),M(a,23.5,p+3,9.7,1.4,13.8,r),w(a+5,44,p-10,1,0.6,c)}ae(670,684),ae(972,751);for(let[a,p,x]of[[702,677,-1],[913,767,-1]]){ge(a,0,p,[[0,0],[6,0.2],[5,2],[3,12],[3.3,30],[5,36],[0,36]],r);let T=new li([[0,34],[6,34],[10,37],[11,41],[11,43],[10.6,43.6],[8.4,43.6],[7,40],[5,38],[1,37.4],[0,37.4]].map(([I,U])=>new Te(I,U)),48);g(T.scale(1,1,1.27),a,0,p,r,"ceramic"),w(a,37.55,p,0.9,0.13,c);for(let I of[-4,4])Y([[a-9,43,p+I],[a-9,47,p+I],[a-7.5,48,p+I],[a-5.3,47.6,p+I],[a-5.3,46.6,p+I]],0.65,u,"chrome",!0),Y([[a-9,47,p+I],[a-9,49.5,p+I]],0.48),Y([[a-9,49.5,p+I-1.25],[a-9,49.5,p+I+1.25]],0.31)}N(896.85,64,741,158,115,R,"tile"),N(991.9,64,814,112,115,E,"tile"),N(991.9,41,732,115,78,E,"tile"),N(944,66,662.1,93,126,0,"tile"),N(945,64,871.1,89,118,z,"tile"),N(944,77,870.85,89,5,z,"band"),N(942,81,870.2,40,44,z,"bathroom"),N(898,79,767,36,43,R,"bathroom");for(let a of[750,795])N(989,96,a,14,53,E,"rose",u,0,1.5);f(973,7,825,38,14,82,r,"",3);for(let a of[956,990])f(a,15,825,5,29,81,r,"",1.8);for(let a of[787,863])f(973,15,a,38,29,6,r,"",1.8);P(973,825,35,80),f(973,14,825,29.8,1,72,r,"ceramic",0.5),f(973,16.3,825,28,2.4,69,r,"bathbase",1.1);for(let a of[967,982])Y([[a,29,788],[a,34,788],[a,35,792],[a,34,794]],0.85,u,"chrome",!0),Y([[a,32,788],[a,36,788]],0.52),Y([[a-1.5,36,788],[a+1.5,36,788]],0.37);w(973,14.7,798,1.15,0.22,c);for(let a of[801,808,813])ge(990,29.6,a,[[0,0],[1.6,0],[1.5,6],[0.6,7],[0.6,8],[0,8]],a===808?6851963:h);f(973,52,686,36,104,38,12641000,"glass");for(let a of[955,990])w(a,51,705,1,102,c);w(988,58,671,1,95,c),M(983,102,672,6,1.5,6,c),K(809,718,56,141,1),qe(665,718,2,R,141,2),ye(664,823,47,70,88,0,"panel",141,h,2),H(751,672,0,73,141);for(let a of[706,808])N(a,215,670,10,74,0,"drape",u,0,0.65);Ue(766,686,z,141,o),ye(713,684,25,21,34,0,"drawer",141,h),at(714,683,175,15),K(674,933,48,141,2),ye(869,930,90,36,85,E,"wardrobe",141,h,3),H(766,1042,z,59,141);for(let a of[724,813])N(a,214,1041,13,68,z,"drape",u,0,1.4);ye(855,990,66,21,36,z,"drawer",141,h,2);for(let a of[661,823])f(a,240,718,66,4,105,v,"",0,0,0,a<700?0.59:-0.59);for(let a of[659,871])f(a,241,939,63,4,126,v,"",0,0,0,a<700?0.55:-0.55);for(let[a,p]of[[746,729],[755,930],[610,771],[899,982],[626,488]]){let x=a==746||a==755?252:135;w(a,x-9,p,0.47,18,_),M(a,x-19,p,8,4,8,16773843,"glow"),w(a,x-15,p,4,5,h,8)}Be(328,784,40,85),ye(506,857,118,27,88,E,"panel",0,c,3),F(212,341,439,466,-91,u,"path"),Me([[212,-91,466],[212,0,705],[439,0,705],[439,-91,466]],u,"drive"),Me([[439,-91,341],[439,-91,466],[439,0,705]],u,"stonewall"),P(439,527,3,349,-92,90);let ce=10987938;for(let a of[278,430]){let p=a==278?-1:1;f(a,-40,324,1,102,246,u,"oldglass"),f(a,-77,324,3,28,246,14934487),P(a,324,3,246,-91,120),i.push([a,201,a,447,0]);for(let x of[-64,-27,11])f(a,x,324,1.4,1.4,246,ce,"steel");f(354+p*38,31,324,86,1,247,u,"oldglass",0,0,0,-p*0.485);for(let x=201;x<448;x+=30.75)if(f(a,-40,x,1.14,104,1.16,ce,"steel"),f(354+p*38,31,x,87,1.46,1.31,ce,"steel",0,0,0,-p*0.485),(x-201)%61.5===0)f(354,10,x,151,1.9,1.9,ce,"steel")}f(354,51,324,3,3,248,ce,"steel");for(let a of[201,447]){for(let p of[278,314,334,376,398,430])f(p,-40,a,2,102,2,ce,"steel");Me([[278,11,a],[354,51,a],[430,11,a]],u,"oldglass"),f(354,31,a,1.8,40,1.8,ce,"steel")}for(let a of[306,403])f(a,-40,201,54,102,1,u,"oldglass"),P(a,201,54,4,-91,106);f(354,-41,447,152,102,2,14013383,"render"),P(354,447,152,3,-91,120),i.push([278,447,430,447,0],[278,201,334,201,0],[376,201,430,201,0]);for(let a of[334,376])f(a,-41,201,3,102,4,6833706,"boards");f(355,9,201,46,5,4,l,"wood"),f(333,-63,181,4,55,40,8866850,"boards"),f(333,-14,181,1,42,38,u,"oldglass");for(let a of[162,200])f(333,-41,a,3,99,3,9526325,"boards");for(let a of[-38,7])f(333,a,181,4,3,40,8805174,"boards");Y([[335,-42,166],[338,-42,166],[338,-42,172]],0.65);function le(a,p,x,T,I,U){let B=(re,ie,pe)=>{let[se,fe]=y(a,x,T,pe,re);return[se,ie+p,fe]};for(let re of[-1,1])if(Y([B(11*re,0.6,10),B(9*re,20,7),B(8*re,20.8,-7),B(11*re,0.6,-11)],U?0.68:1.04,U?ce:I,U?"steel":"ceramic",!0),!U)Y([B(10*re,15,8),B(11*re,29,8),B(11*re,30,-3),B(10*re,29,-10)],1.2,I,"ceramic",!0);let ee=new Bi([[11,19],[10,21],[8,21.5],[1,20.8],[-6,20],[-8,21],[-9,24],[-10,31],[-12,41],[-12.6,42]].map(([re,ie])=>new O(re,ie,0))),ne=new jt(1,1,44,74),he=ne.attributes.position;for(let re=0;re<he.count;re++){let ie=ne.attributes.uv.getX(re)*2-1,pe=ne.attributes.uv.getY(re),{x:se,y:fe}=ee.getPointAt(pe);he.setXYZ(re,...B(ie*(10.3-0.85*pe-0.8*Math.pow(Math.abs(pe*2-1),12)),fe+(1-pe)*ie*ie*1.35-2.6*pe**10*ie**6,se+pe*1.45*ie*ie))}if(U){let re=[],ie=ne.index.array;for(let pe=0;pe<ie.length;pe+=3){let se=22*(ne.attributes.uv.getX(ie[pe])-0.5),fe=46*ne.attributes.uv.getY(ie[pe]);if(fe>27&&fe<44&&Math.abs(se)<8&&Math.hypot(se-Math.round(se/5)*5,fe-Math.round(fe/5)*5)<1.17)continue;re.push(ie[pe],ie[pe+1],ie[pe+2])}ne.setIndex(re)}if(ne.computeVertexNormals(),g(ne,0,0,0,I,"ceramic"),!U)for(let re=-6;re<=6;re++)Y([B(re,25,-8.6+0.014*re*re),B(re,39,-11.2+0.013*re*re)],0.43,12749659,"cane")}for(let a=0;a<4;a++)le(355+0.3*a,-91+a*3.35,391-a*1.1,3.04,15656914,!0),le(402-a,-91+a*3.25,243-a*1.28,E+0.22,v,!1);function $e(a,p,x,T){let I=new Sn(t()*3,t()*3,t()*3),U=new lr(1,0).applyMatrix4(new vt().makeRotationFromEuler(I)),B=[],V=[],ee=[];for(let he=0;he<60;he++){let re=new O().fromBufferAttribute(U.attributes.position,he),ie=B.findIndex((pe)=>pe.distanceTo(re)<0.001);if(ie<0)ie=B.length,B.push(re),V.push(new Set);ee.push(ie)}function ne(he,re,ie){let pe=[],se=[];function fe(we,Fe){return pe.push(...we.clone().normalize().multiplyScalar(Fe).toArray()),pe.length/3-1}fe(he,5.75);for(let we=0;we<re.length;we++){let Fe=re[we],Ye=re[(we+1)%re.length];for(let ot=0;ot<4;ot++){let Et=Fe.clone().lerp(Ye,ot*0.25).lerp(he,0.021);fe(Et.clone().lerp(he,0.46),5.72),fe(Et.clone().lerp(he,0.075),5.68),fe(Et,5.54);let C=pe.length/3-3,k=(we*4+ot+1)%(4*re.length)*3+1;se.push(0,C,k,C,C+1,k+1,k+1,k,C,C+1,C+2,k+2,k+2,k+1,C+1)}}let Ae=new Dt;Ae.setAttribute("position",new rt(pe,3)),Ae.setAttribute("uv",new rt(Array(pe.length/3*2).fill(0),2)),Ae.setIndex(se),Ae.computeVertexNormals(),g(Ae,a,p,x,ie,"plain")}for(let he=0;he<60;he+=3){let[re,ie,pe]=ee.slice(he,he+3),se=[re,ie,pe,re],fe=[];for(let Ae=0;Ae<3;Ae++){let we=se[Ae],Fe=se[Ae+1];V[we].add(Fe),V[Fe].add(we);for(let Ye of[0.3333333333333333,0.6666666666666666])fe.push(B[we].clone().lerp(B[Fe],Ye))}ne(B[re].clone().add(B[ie]).add(B[pe]).normalize(),fe,15525847)}B.forEach((he,re)=>{let ie=he.clone().cross(new O(0,1,0)).normalize(),pe=he.clone().cross(ie),se=(fe)=>Math.atan2(fe.dot(pe),fe.dot(ie));ne(he,[...V[re]].map((fe)=>he.clone().lerp(B[fe],0.3333333333333333)).sort((fe,Ae)=>se(fe)-se(Ae)),T)}),M(a,p,x,5.54,5.54,5.54,10128251)}for(let[a,p,x]of[[319,291,13932833],[325,302,12420658],[316,311,13212209],[320,323,12477487],[337,332,13671217]])$e(a,-85.29,p,x);for(let a of[239,318,379])Y([[306,11,a],[306,4,a],[309,4,a],[309,6,a]],0.42,c,"steel",!0);f(354,-90.5,381,42,1,52,4210488);function Ce(a,p,x,T,I){ge(a,p,x,[[0,0],[3,0],[3.22,0.3],[4.3,6.45],[4.78,6.51],[4.79,7.87],[4.7,8],[4.14,8],[4.07,6],[2.76,0.7],[0,0.7]],I,"clay",T)}function De(a,p,x,T,I,U,B){f(a,p,x,T,0.54,I,B);for(let V of[-1,1]){f(a+V*(T/2-0.23),p+U/2,x,0.49,U,I,B),f(a,p+U/2,x+V*(I/2-0.3),T,U,0.64,B),f(a,p+U,x+V*I/2,T+0.32,0.78,1.05,B);for(let ee=-2;ee<=2;ee++)f(a+T*0.19*ee,p+U*0.5,x+V*I*0.5,1.06,U,0.76,B)}}for(let a of[296,411]){let p=a===296?1:-1,x=a===296?318:343;f(a,-52,x,32,1.56,133,u,a===296?"rust":"darkwood",0.38);for(let T of[-63,0,63])for(let I of[-14,14])Y([[a+I,-90.8,x+T],[a+I,-52,x+T]],0.83,4471858,"steel"),Y([[a+I,-84,x+T],[a-I,-84,x+T]],0.72,4341298,"steel");for(let T of[-10,10])f(a+T,-85,x,1.24,2,129,c);for(let T=0;T<7;T++){let U=x+t()*83-7,B=a+t()*18-9,V=0.56+0.57*t();for(let ee=0;ee<(T%3===0?4:1);ee++)Ce(B,-51.15+ee*1.83,U,V,T%2?10898991:5722954)}P(a,x,33,133,-91,70)}for(let a=0;a<3;a++)De(297,-50.7+6.6*a,273,19,17,6.5,[5268062,13145713,11360586][a]);De(298,-50.8,302,22,17,6,4342327);for(let a=0;a<10;a++)Y([[291+t()*11,-49,297+t()*8],[291+t()*11,-41+t()*7,297+t()*10]],0.47,a%2?8803889:1455415,"boards");for(let a=0;a<4;a++)at(290+15*(a%2),326+a*13,-51,12+a*2);ge(297,-51,259,[[0,0],[5,0],[5,6],[3,7],[1.8,9],[0,9]],2590567),Y([[298,-47,258],[299,-43,253],[300,-41,246]],1.2,3312767,"ceramic"),Y([[294,-48,258],[288,-43,258],[294,-39,258],[301,-40,258]],0.55,2590582,"ceramic",!0);for(let a of[-69,-44,-19,6])f(355,a,430,142,1.4,28,14343897,"tin");for(let a of[285,319,354,389,424]){if(Y([[a,-91,417],[a,7,417]],0.94,ce,"steel"),a===424)break;if(De(a+17,-68,428,29,21,13,a%2?4274994:6644564),a===285||a===354)De(a+17,-43,428,28,22,13,2504761);for(let p=0;p<7;p++){let x=a+7+t()*19,T=422+t()*14;if(a===285||a===354)Ce(x,-18,T,0.56+t()*0.45,8471863);else Ce(x,-43,T,0.77+t()*0.59,6706251);Y([[x,-17,T],[x+8*t()-4,-8+t()*9,T+6*t()-3]],0.71,p%2?6243622:c,"steel")}}for(let a=0;a<4;a++)for(let p=0;p<3;p++)f(346+a*6,10+p*4,432,5.91,3.86,9,u,"darkwood"),M(346+a*6,10+p*4,427,0.44,0.49,0.58,_);P(355,430,142,28,-91,100);for(let a of[315,334])Y([[a,-90,380],[a,16,410]],1.13,ce,"steel"),Y([[a,-90,413],[a,-11,402]],0.87,ce,"steel");for(let a=0;a<9;a++)f(324.5,-81+a*11,382.6+a*3.1,20,1.15,3,ce,"steel",0.29);for(let a of[285,423]){Y([[a,7,211],[a,7,435]],1.05,ce,"steel"),Y([[a,1,289],[a,1,386]],1.31,v,"ceramic"),Y([[a,-1,292],[a,-1,383]],0.86,14935772,"ceramic");for(let p of[293,381])Y([[a,6,p],[a,1,p]],0.54);Y([[a,6,244],[a,1,282],[a,5,320],[a,-1,374],[a,4,419],[354,9,419]],0.34,c,"steel",!0)}for(let a of[262.5,324,385.5]){for(let p of[-1,1])Y([[354,11,a],[354+58*p,19,a]],0.93,ce,"steel");Y([[354,11,a],[354,50,a]],0.37,c,"steel")}for(let a=0;a<9;a++)Y([[280+a*3,8,303],[280+a*3,8,412]],0.27,c,"steel");for(let a=303;a<414;a+=5)Y([[280,8,a],[304,8,a]],0.27,c,"steel");for(let a=0;a<4;a++)g(new Tn(8,1.01,8,40),294,10+a*2,338,5270604,"",0,R);for(let a of[301,375])De(409,-82,a,28,36,14,4276281);for(let a=0;a<8;a++){let p=402+t()*16,x=353+t()*33;Y([[p,-48,x],[p+t()*8,-31+t()*7,x-5]],0.9,a%2?7558193:4208179,"boards")}De(407,-51,368,21,39,9,5456684),f(296,-26,395,31,76,15,14868435,"tin");for(let a=0;a<6;a++){let p=-54+a*11;f(296,p,383,31,1,15,14998986);for(let x=0;x<5;x++)f(296,p+0.85+x*0.77,383,21,0.7,14,[8210746,15195347,6453644,9338993,8939589][(x+a)%5],"",0,0.12*t())}for(let a of[281,311])f(a,-26,383,1,76,15,14078659);Y([[423,2,211],[397,4,228],[357,2,241],[331,4,278],[348,23,324],[353,50,341]],0.41,c,"steel",!0);for(let a=0;a<19;a++)it(425,-35+t()*41,221+t()*164,14,23,22,6060073,29,14);for(let a=0;a<184;a++){let p=314+t()*81,x=222+t()*190;if(p>334&&p<373&&x>345)continue;let T=new Pn(1,6,4).scale(0.19+t()*0.65,0.05+t()*0.18,0.32+t()*1.44);g(T,p,-90.78,x,[7955256,6444097,5789224,8739127,5456686][a%5],"",t()*6.28,t()*0.15)}for(let a of[307,321,353]){let p=410,x=-51;ge(p,x,a,[[0,0],[2.5,0.5],[3.6,7],[3.6,9],[3.2,9],[2.2,1],[0,1]],13221030,"tin");for(let T=0;T<6;T++){let I=T*1.32;Y([[p,x+2,a],[p+Math.cos(I)*5,x+11+t()*6,a+Math.sin(I)*5]],0.58,[6113587,5851958,6706250][T%3],"boards")}}for(let a=0;a<5;a++){let p=285+a*11;Y([[407,-49,p],[408,-45,p+3],[415,-43,p+5]],0.81,13673584,"boards",!0)}for(let a=0;a<3;a++){let p=347+a*7.9,x=432;for(let T=0;T<3;T++)Ce(p,21+T*1.42,x,0.68,11952444)}function st(a,p,x){ge(a,p,x,[[0,0],[1.84,0.05],[1.91,0.24],[0.49,0.47],[0.23,0.8],[0.18,3.8],[0.34,4],[1.5,4.55],[2.28,5.63],[2.5,6.83],[2.01,9],[1.9,9],[2.32,6.88],[2.13,5.78],[1.38,4.79],[0,4.35]],16776954,"vessel"),g(new Tn(1.967,0.049,5,32),a,p+9,x,14143945,"chrome",0,R)}function xe(a,p,x,T){ge(a,p,x,[[0,0],[2.3,0.12],[2.5,0.4],[2.3,1],[3.6,2.4],[4.2,4.3],[3.8,5.1],[2,6.2],[1.54,8.3],[2.45,8.7],[2.4,9],[2,9],[1.2,8.3],[0,7]],T),Y([[a+2,p+7.8,x],[a+5,p+7.3,x],[a+5.23,p+5.7,x],[a+3.45,p+3.6,x]],0.34,T,"ceramic",!0);for(let[I,U]of[[2.34,0.5],[3.57,2.4],[3.8,5.1],[2.25,8.7]])g(new Tn(I,0.12,6,40),a,p+U,x,_,"gold",0,R)}function Oe(a,p,x){let T=(I,U,B)=>{let[V,ee]=y(a,p,x,B,I);return[V,U,ee]};for(let I of[-1,1])Y([T(10*I,0,9),T(9*I,17,8),T(10*I,24,7),T(10*I,35,10.6),T(9*I,44,12)],0.89,15516312,"honey",!0),Y([T(10*I,0,-10),T(9*I,14,-9),T(9*I,22,-9)],1.02,13801060,"honey",!0),Y([T(9*I,10,8),T(9*I,10,-9)],0.65,u,"walnut");for(let I of[26,35,43])Y([T(-9,I,7+(I-26)*0.28),T(0,I+1,10+(I-26)*0.25),T(9,I,7+(I-26)*0.28)],1.02,u,"walnut",!0);for(let I=-10;I<=10;I++){let U=I*0.858;Y([T(U,25,9.7-U*U*0.03),T(U,36,12.6-U*U*0.03),T(U,44,14.4-U*U*0.03)],0.27,14068861,"cane",!0)}for(let I=0;I<10;I++){let U=26+I*1.76,B=7+(U-26)*0.28;Y([T(-9,U,B),T(0,U+0.66,B+2.7),T(9,U,B)],0.245,11766362,"cane",!0)}b(a,21,p,22,2,21,x,u,"honey",0.88),b(a,23,p,21,3.6,22,x,12627330,"tweed",1.72)}for(let a of[144,208])for(let p of[614,651])Oe(p,a,(a==208?0:z)+(p==614?0.12:-0.134));for(let a of[158,194])for(let p of[614,650]){let x=a===158?1:-1;Ie(p,40,a,0.82),He(p-2,40.5,a,15066843,0.86),w(p-2,43.72,a,1.39,0.14,5515803)}for(let a of[588,626])for(let p of[566,605]){let x=a===588?1:-1;N(a,38.12,p,19,17,R,"mat",v,E),Ie(a,38.26,p,1.09),Ie(a,38.81,p,0.79),st(a+x*10,38.13,p-8),f(a,38.44,p+8.28,10,0.34,0.65,11513771,"chrome",0.15),f(a,38.44,p-8.28,10,0.34,0.7,15721398,"ceramic",0.15)}for(let a=0;a<4;a++){let p=559+a*17;for(let x of[-1,1])Y([[607+x*5,38.28,p-8],[607+x*5,38.28,p+8]],0.16,13745043,"linen")}N(607,38.16,586,10.22,82,0,"lacework",u,E),ge(606,38.25,610,[[0,0],[2.43,0.2],[2.47,11],[2,11.9],[1,12.9],[0.83,16.9],[0.97,17.1],[0.96,17.74],[0,17.8]],1911838,"ceramic"),w(606,44,610,2.5,6.35,v),w(606,54,610,0.98,3.94,_);for(let a of[498,513,525,552,563,576,586])Se(701,105+t()*1.8,a,10.4,9.5+t()*2.2,E,a%2?"vase":"print");xe(560,86,636,15130050),xe(573,42,638,8493730);for(let[a,p,x]of[[545,405,1],[985,966,-1]]){for(let T of[-1,1]){let I=p+T*25;if(T===-1&&x===1)continue;ge(a,60,I,[[0,0],[2.8,0],[3,0.44],[1,1.06],[0.55,3.6],[1.44,4.8],[0.88,5.16],[0.58,7],[2.41,8],[1.98,8.5],[1.1,8.65]],_,"gold"),w(a,71,I,1.03,5.3,15325368),Y([[a,73.6,I],[a+0.1,74.18,I]],0.082,c,"steel")}Se(a+x*2,64.7,p+13,8,9.4,x*R+0.06,"snow"),Se(x===1?537.82:991.66,88,p,35.6,24.6,x*R,x===1?"print2":"snow")}for(let a of[391,395])ge(545,60,a,[[0,0],[1.6,0.1],[1.9,1],[1.8,3],[0.85,4],[1,5],[0,5]],a===391?14271128:6059882);for(let[a,p,x]of[[612,428,0.176],[611,427,0.075]]){let T=p===428?23.03:23.53;b(a,T,p,10.9,0.45,14,x,p===428?11116677:3232586,"",0.12),N(a,T+0.24,p,10,13,x,"snow",u,E)}for(let a of[338,471]){let p=new Qt(3.92,5.2,9,64,5,!0),x=p.attributes.position;for(let T=0;T<x.count;T++){let I=T%65%2===0?0.97:1.04;x.setX(T,x.getX(T)*I),x.setZ(T,x.getZ(T)*I)}p.computeVertexNormals(),g(p,546,91,a,15393752,"shadecloth")}for(let a of[308,315,323])Y([[735,76,a],[735,59,a]],0.32,u,"chrome"),M(735,56,a,1.4,2.3,1.2,13813681,"chrome");xe(747,46.15,375,6521464),Ke(766,301,46.3);for(let a of[321,331,341])ge(849,46.12,a,[[0,0],[3.3,0],[3.68,1],[3.68,7],[3.37,7.36],[0,7.4]],a===331?6649431:16048838),w(849,54.1,a,3.77,1.1,l),M(849,54.9,a,0.8,0.69,0.8,_);f(827,39.6,319.99,26,6.3,1.14,c,"steel",0.51),f(827,39.6,320.8,10,2.3,0.54,2368805,"",0.21);for(let a of[833,835,837])M(a,39.6,320.7,0.48,0.48,0.43,a===835?12600615:14273469);Y([[768,41,320],[768,41,322],[785,41,322],[785,41,320]],0.6),N(777,30,322.6,11.8,23,0,"tea",13744032,0,0.7);for(let a of[389,450])f(724,61,a,8,31,1.56,16772826,"counter",0.19),f(720.5,61,a,1.4,32,2.1,u,"honey",0.13);for(let a of[46.9,75]){f(724,a,419.5,9,1.7,62.7,16708062,"counter",0.21);for(let p of[723,725])f(p,a+(a===75?-0.88:0.88),419.5,1.42,0.24,60,9663831,"steel")}f(716,46.6,419.5,12,2.24,64,u,"honey",0.52),f(721,76.4,419.5,2.2,2.6,64,u,"honey",0.32),f(743.64,45.4,378.5,31.9,2.28,176.8,u,"counter",0.79),f(758.8,44.32,379,1.41,1.12,174,v,"counter",0.47);for(let a of[313,343,374,452])f(744,75.2,a,2.3,0.77,15,16773338,"shadecloth",0.27);for(let[a,p]of[[343,728.23],[373,728.23],[358,865.1],[317,865.1]])N(p,62,a,7.3,4.85,p<800?R:E,"ukplug");for(let[a,p,x]of[[728.4,360,R],[728.4,324,R],[865,338,E],[865,391,E]])N(a,66,p,8.85,10.5,x,"sprig");for(let[a,p]of[[751,43],[847,36]])N(a,81,290.25,p,101,0,"tile"),N(a,75,290.42,9,11.4,0,"sprig");function ft(a,p,x,T,I,U,B){let V=new jt(1,1,62,54),ee=V.attributes.position;for(let re=0;re<ee.count;re++){let ie=V.attributes.uv.getX(re)-0.5,pe=V.attributes.uv.getY(re),se=Math.exp(-Math.pow((pe-0.305)*5,2));ee.setXYZ(re,x*(ie*(1-se*0.64)+B*(0.245*se+0.19*(1-pe))),T*(pe-0.5)+Math.sin(ie*19)*0.36,(Math.sin(ie*29+pe*0.85)+0.32*Math.sin(ie*61-pe*0.34))*(1-se*0.58)*1.46)}V.computeVertexNormals(),g(V,a,85,p,U,"red",I);let[ne,he]=y(a,p,I,0,B*x*0.38);g(new Tn(2.46,0.44,6,36).scale(1.33,1,1),ne,85-0.193*T,he,16244410,"ceramic",I,R)}for(let a of[773,828])ft(a,294,15,65,0,u,a===773?-1:1);for(let a of[518,549])ft(861,a,10.8,66,E,u,a<530?-1:1);f(799,119,293,76,1.96,2.5,15327434,"",0.51),f(801,52,295,75,2,12,v,"counter",0.58);function et(a,p,x,T,I,U){let B=T/2-2.8,V=I/2-2.8,ee=new _s;ee.moveTo(-B,-V+2.35),ee.quadraticCurveTo(-B+2.3,-V+2.35,-B+2.8,-V),ee.lineTo(B-2.8,-V),ee.quadraticCurveTo(B-2.3,-V+2.35,B,-V+2.35),ee.lineTo(B,V-2.96),ee.quadraticCurveTo(B-2.4,V-2.96,B-2.7,V-1.42),ee.bezierCurveTo(B*0.42,V+0.68,-B*0.42,V+0.68,-B+2.7,V-1.42),ee.quadraticCurveTo(-B+2.4,V-2.96,-B,V-2.96),ee.closePath();for(let ne=0;ne<2;ne++){let he=new xs(ee,{depth:0.23,curveSegments:7,bevelSegments:3,bevelSize:0.47,bevelThickness:0.44});if(ne)he.scale((B-1.26)/B,(V-1.33)/V,1);let[re,ie]=y(a,x,U,ne?0.91:0.21);g(he,re,p,ie,ne?u:13736559,"honey",U)}}for(let[a,p]of[[54,30],[54,85]])b(836.8,p,461,47,a,0.9,E,u,"honey",0.36),et(836.42,p,461,47,a,E),M(835,p+(p>60?-1:1)*24,440,1.14,1.14,1.14,10115115);for(let[a,p,x]of[[30,24,16],[30,22,103]])et(836.41,x,419,a,p,E);b(835.84,93,419,29.3,7,0.98,E,2433830,"steel",0.3);for(let a of[407,412,417,422,427,432])g(new Qt(1.4,1.4,2.08,32),834.7,93,a,2038552,"steel",0,0,R),f(833.53,93.71,a,0.28,0.84,0.21,v);for(let a of[52,84])f(835.93,a,419,0.94,1.04,30,592909,"steel",0.34),Y([[835,a,405],[832.7,a,406],[832.7,a,432],[835,a,433]],0.57,10986138,"chrome",!0);for(let a of[743,853])f(a,3.8,391,23,7,150,u,"honey");f(799,3.8,308,90,7,13,u,"honey"),f(851,83,368,24,2.06,29,u,"honey",0.32),f(856,81.56,368,19,1.2,24,3685437,"steel",0.37);for(let a of[-1,1])f(854,75,367+a*10,12,1,1,c);N(750,65,472.15,47,122,0,"kpaper"),N(865.8,65,572,40,120,E,"kpaper"),N(865.7,23,536,95,42,E,"tile"),N(766,118,588.85,77,22,z,"kpaper"),N(766,28,588.86,77,44,z,"kpaper"),N(735,77,588.86,16,65,z,"kpaper"),N(859,77,587.95,12,110,z,"kpaper"),f(858.45,45.25,535,20.44,2.41,103.1,u,"counter",0.84),f(844.6,45.25,493,9.2,2.41,18.55,u,"counter",0.77),f(855,23,495,23,43,17,u,"honey",0.5),f(842.4,23.5,493,1.3,39,14,u,"honey",0.37),M(841.3,39,495,0.96,0.96,0.96,_),N(864.9,12,562,9.7,5.6,E,"ukplug"),P(860,536,21,101,0,47);for(let[a,p]of[[493,1],[564,-1]]){let x=p===1?486:586,T=(I)=>{let U=new _s;U.moveTo(0,0),U.lineTo(23.4,0),U.lineTo(23.4,18),U.quadraticCurveTo(23.4,24,12,24),U.lineTo(0,24),U.closePath();let B=new xs(U,{depth:1,bevelEnabled:!1});B.rotateX(R),B.scale(-1,1,p),g(B,866,I,x,u,"honey")};for(let I of[74,95,114])T(I);f(866,94,x+12*p,1,40,24,u,"honey"),f(855,94,x,23,40,1.4,u,"honey")}for(let a=0;a<7;a++){let p=568+a*2.35;b(858,81+Math.sin(a),p,2.18,13+2*Math.sin(a),10,E,[15524293,6907220,10719340,8862000,5272164,14601391,14800828][a],"",0.17);for(let x of[77,85])f(852.82,x,p,0.42,0.29,2.2,_)}ge(855,95,576,[[0,0],[3,0],[1,0.54],[1,1.5],[3.6,4],[4.62,13],[4.57,14],[4.22,14],[3.23,4],[0,2]],v,"vessel"),Y([[854,98,579],[854,100,583],[854,106,583],[854,107,580]],0.49,14538961,"vessel",!0),b(739,54.44,451,25.8,15.55,19.96,R,15197916,"",0.77),b(749.19,54.54,453,19.38,13.42,0.78,R,3487289,"steel",0.41),b(749.67,54.61,453.3,16.3,10.43,0.34,R,1514269,"screen",0.14),b(749.23,59.42,440.95,4.2,2.31,0.42,R,1515806,"screen");for(let a of[51.23,55.45])g(new Qt(1.43,1.43,1.26,24),749.83,a,440.95,12762549,"chrome",0,0,R);Y([[749.4,49.12,444.95],[750.81,49.42,444.95],[750.81,59.65,444.95],[749.4,59.89,444.95]],0.43,v,"ceramic",!0);for(let a of[456,458,460,462])f(736,62.263,a,9,0.09,0.43,6974304);xe(854,74.62,499,14409931);for(let a of[490,495,500])Ie(856,96+(a-490)*0.17,499,0.92);Y([[777,135,531],[777,114,531]],0.36,14000722,"gold");for(let a=0;a<3;a++){let p=777+6*Math.cos(a*2.095),x=531+6*Math.sin(a*2.095);Y([[777,115,531],[p,117,x],[p,115,x]],0.47,_,"gold",!0),ge(p,108,x,[[2.6,0],[3.4,1],[3.7,4],[2.5,6],[1.5,7],[0,7]],h,"shadecloth")}for(let a=0;a<15;a++){let p=730+t()*12,x=475+t()*11,T=7+t()*16,I=[];for(let U=0;U<T;U++){let B=p+Math.sin(U*0.77+a)*2.1,V=x+2*Math.cos(U*0.8),ee=121-U*2.1;I.push([B,ee,V]),g(new Pn(1,7,4).scale(1.64,0.18,2.31),B+Math.sin(U*2.4),ee,V+Math.cos(U*2.4),U%3?4218405:9543762,"",U*2.39,0.7)}Y(I,0.152,4477988,"boards",!0)}for(let a of[741,794])Ue(a,527,a===741?E:R,0,o);for(let{x:a,width:p,back:x,top:T,bottom:I,drop:U,count:B}of Na){let V=a+p,ee=(T-I)/B,ne=U/(B+1),he=3290421;F(a,T,V,x,-2.4,u,"path",U+4),f(a+p/2,-1.34,(T+x)/2,p+1,2.58,x-T,13287850,"path",0.33);let re=(ie,pe,se=1.04)=>Y([ie,pe],se,3290421,"steel");for(let ie=0;ie<B;ie++){let pe=-ne*(ie+1),se=T-(ie+0.5)*ee;F(a,se-ee/2,V,se+ee/2,pe-1.86,u,"stonewall",U+6+pe),f(a+p/2,pe-1.08,se-0.34,p+0.6,2.14,ee+0.79,12892839,"path",0.28)}for(let ie=T;ie<x;ie+=12)re([V-0.91,0,ie],[V-0.91,46,ie],0.71);for(let ie=a+8;ie<=V-4;ie+=10)re([ie,0,x-1],[ie,46,x-1],0.71);re([a+4,46,x-1],[V-0.91,46,x-1],1.28),re([V-0.91,46,x-1],[V-0.91,46,T],1.28),re([V-0.91,0,x-1],[V-0.91,46,x-1],1.14);for(let ie of[V-0.91,a+11]){re([ie,46,T],[ie,46-U,I],1.24);for(let pe=0;pe<=B;pe++){let se=T-pe*ee,fe=-U*pe/B;re([ie,fe-3,se],[ie,fe+46,se],pe&&pe<B?0.77:1.04)}P(ie,(T+I)/2,1.55,T-I,-U-5,U+53)}P(V-1,(T+x)/2,1.77,x-T,-U-5,U+54),P(a+p/2,x-1,p,1.98,-U-5,U+54)}N(848,65,662.6,85,116,0,"tile"),N(886,65,739,58,118,E,"tile"),b(832,96,673,58,31,16,0,v,"panel");for(let a of[818,846])b(a,96,682,27.4,30,1.5,0,u,"panel",0.66),M(a+(a<830?10:-10),84,683.6,1,1,1,_);f(854,46,681,36,2,20,12369084,"steel",0.84),f(854,47.2,681,31,1,17,6053982,"steel",0.37),Y([[854,47,673],[854,57,673],[854,60,677],[854,56,681]],0.65,u,"chrome",!0),N(841,0.95,740,89,59,0,"tile",u,E),f(841,127,714,3,3,55,r,"glow");for(let a of[24,71]){for(let p of[10.2,8.9])g(new Tn(p,0.77,7,48),853.22,a,720,13684164,"chrome",R);g(new Qt(1.88,1.88,1.68,32),853,a+16,728,v,"chrome",0,0,R)}for(let a of[867,879])ge(a,96,716,[[0,0],[3.8,0],[3.7,10],[1.85,11.6],[2,13],[0,13]],a===867?5606819:h);f(694,78,662,21,25,3,r,"",0.6),N(694,78,663.7,18,22,0,"bathroom"),b(666,75,667,16,22,10,0,u,"honey",0.61,"clock"),N(686,55,661.99,68,100,0,"tile"),f(928,63,692,19,125,54,v);for(let a of[32,94]){b(928,a,719,19,60,1.8,0,u,"panel",0.45);for(let p=-24;p<=24;p+=2.3)f(928,a+p,720.55,15,1.86,1.12,v,"",0.28,0,0.26);M(934,a,722,1,1,1,_)}for(let a of[718,728])Y([[991,59,a],[984,59,a],[984,54,a]],0.58);Y([[990,52,810],[985,52,810],[985,52,845],[990,52,845]],0.91),H(928,864,z,36),f(973,18,825,29,1.7,69,12833747,"bathbase",0.8);for(let[a,p,x]of[[922,862,z],[909,792,R]])He(a,4,p,9345414);for(let a of[14,23,32])f(954,a,810,2,4,15,16776438,"",0.52);for(let a of[37,85])Y([[942,a,872],[942,a,867],[965,a,867],[965,a,872]],0.61);N(992,77,820,62,4,E,"band"),N(897,74,803,36,4,R,"band"),f(615,16,680,33,32,21,u,"honey",0.43);for(let a=0;a<3;a++)b(615,6+a*10,691,31,9.4,1.1,0,u,"honey",0.24),M(615,6+a*10,692,1.12,1.03,1,_);f(570,42,680,21,8,15,2567211,"",1),f(611,38.4,696,26,0.6,6.7,3355701,"",0.21);for(let a=0;a<13;a++)for(let p=0;p<4;p++)f(600+a*1.75,38.93,693.8+p*1.41,1.52,0.41,1.04,4868425);for(let a=0;a<7;a++)f(584+a*2.2,44.66,675,2,13+Math.cos(a),8,[7554107,5993044,h][a%3]);f(652,36,838,62,2.5,22,u,"darkwood",0.65),P(652,838,57,21,0,39);for(let a of[630,674]){for(let p of[-1,1])Y([[a,1,838+9*p],[a,18,838+3*p],[a,35,838+8*p]],1.05,c,"steel",!0);g(new Tn(7,0.83,8,40),a,23,838,c,"steel",R);for(let p=0;p<8;p++)Y([[a,23,838],[a,23+7*Math.cos(p*0.785),838+7*Math.sin(p*0.785)]],0.35,c,"steel")}f(652,7,838,30,1,14,c,"steel",0.43,0,-0.21),f(652,39,837,28,2.7,14,u,"walnut",0.62),f(652,45,837,26,13,13,u,"walnut",3.25),Y([[648,51,837],[648,53,837],[656,53,837],[656,51,837]],0.46,_,"gold",!0);for(let a of[734,758])for(let p of[545,554])ge(p,0,a,[[0,0],[1.1,0.25],[0.89,4],[1.1,6],[1.56,10],[1.1,18],[0,18]],u,"darkwood");N(540,74,814,55,80,R,"panel");for(let a=0;a<3;a++)f(689,57+a*3.4,984,4,2.7,22,[2303529,5330264,1579288][a],"steel",0.44);f(707,45,982,31,2,32,h);for(let a of[736,835,942])for(let p of[733,792])b(p,73,a,4.6,7.1,0.9,p===733?R:E,v);let ke=(a,p,x)=>Math.max(p,Math.min(a,x)),nt=(a)=>ke((a-705)*0.25,-91,0);F(-2000,-2000,3000,3000,-93,u,"grass"),F(220,-380,1230,343,-92,u,"grass"),F(260,50,536,343,-91.3,u,"path"),F(536,-42,988,102,-91.3,u,"path");for(let[a,p]of[[439,532],[944,1230],[764,944]])Me([[a,-91,341],[a,0,705],[p,0,705],[p,-91,341]],u,"path");function it(a,p,x,T,I,U,B,V,ee,ne="leaves",he=!1){let re=[],ie=[],pe=[],se=[],fe=[],Ae=new ut(B);for(let Fe=0;Fe<V;Fe++){let Ye=t()*6.283,ot=t()*2-1,Et=Math.sqrt(1-ot*ot),C=Math.cos(Ye)*Et,k=Math.sin(Ye)*Et,J=(he?0.89+0.14*t():Math.pow(t(),0.35))*(1+0.07*Math.sin(Ye*7+3*ot)),j=new O(a+C*T*J,p+ot*I*J,x+k*U*J),W=new O(t()-0.5,0.2+t(),t()-0.5).normalize(),_e=new O(Math.cos(Fe*2.39),t()-0.5,Math.sin(Fe*2.39)).normalize(),Pe=ee*(0.64+0.65*t()),ze=new O(C+0.27*(t()-0.5),ot+0.33,k+0.27*(t()-0.5)).normalize(),Ge=Ae.clone().multiplyScalar((0.54+0.78*t())*(0.78+0.22*ot)*J);for(let[Je,Ve]of[[0,0],[1,0],[1,1],[0,1]]){let dt=j.clone().addScaledVector(_e,(Je-0.5)*Pe).addScaledVector(W,(Ve-0.5)*Pe);re.push(dt.x,dt.y,dt.z),ie.push(ze.x,ze.y,ze.z),pe.push(Ge.r,Ge.g,Ge.b),se.push(Je,Ve)}let Ze=Fe*4;fe.push(Ze,Ze+1,Ze+2,Ze,Ze+2,Ze+3)}let we=new Dt;for(let[Fe,Ye,ot]of[["position",re,3],["normal",ie,3],["color",pe,3],["uv",se,2]])we.setAttribute(Fe,new rt(Ye,ot));we.setIndex(fe),(n[ne]??=[]).push(we)}function gt(a,p,x,T=0,I=x,U="hedge"){let B=U=="leaf"?5793335:U=="yew"?9211961:7504695,V=new Pn(1,21,14).scale(x*0.91,I*0.88,x*0.91),ee=V.attributes.position;for(let he=0;he<ee.count;he++){let re=ee.getX(he),ie=ee.getY(he),pe=ee.getZ(he),se=1+0.035*Math.sin(re*0.34+ie*0.38-pe*0.09);ee.setXYZ(he,re*se,ie*se,pe*se)}g(V,a,T+I*0.68,p,9016697,U);let ne=p>1120||p<0;it(a,T+0.68*I,p,x,I,x,B,ne?Math.min(540,Math.floor(x*I*0.46)):170,ne?11:25,"leaves",!0)}function G(a,p,x,T=0){Y([[a,T,p],[a+2,T+x*0.47,p],[a-3,T+x*0.94,p]],4,6440500,"boards");for(let I=0;I<52;I++){let U=I*2.4,B=x*(0.245-I*0.0044)*(0.64+t()*0.45),V=T+x*(0.21+I*0.0145),ee=a+Math.sin(U)*B,ne=p+Math.cos(U)*B;Y([[a,V,p],[ee,V+7,ne]],1.15,5257250,"boards");for(let he=0;he<3;he++){let re=0.42+he*0.24;it(a+(ee-a)*re,V+5+t()*5,p+(ne-p)*re,14+B*0.12,11,14+B*0.12,he%2?5465642:6977846,20,20,"needles")}}}function ve(a,p,x,T,I,U,B=!1){let V=[[a,p,x],[a+T*0.02,p+T*0.24,x],[a-T*0.032,p+T*0.5,x]];Y(V,T*0.023,5981494,"boards");for(let ee=0;ee<(B?10:21);ee++){let ne=ee*2.4,he=0.22+t()*0.74,re=a+Math.sin(ne)*I*he,ie=x+Math.cos(ne)*I*he,pe=p+T*(0.8+t()*0.21-he*0.32),se=0.13+t()*0.83,fe=V[1].map((Fe,Ye)=>Fe*(1-se)+V[2][Ye]*se),Ae=[a+I*(0.13*Math.sin(ne)+0.21*Math.sin(ee)),fe[1]+T*0.084,x+I*0.15*Math.cos(ne+0.47)],we=[(Ae[0]+re)*0.5,p+T*(0.44+t()*0.18),(Ae[2]+ie)*0.5];Y([fe,Ae,we,[re,pe,ie]],T*(B?0.009:0.006),6969675,"boards");for(let Fe=0;Fe<3;Fe++){let Ye=re+(t()-0.5)*I*0.58,ot=ie+(t()-0.5)*I*0.67,Et=pe+t()*0.12*T;if(!B)Y([we,[Ye,Et,ot]],0.38,5586996,"boards");it(Ye,Et,ot,I*0.34,T*0.124,I*0.34,U,B?13:43,B?I*0.57:I*0.215)}}}ve(657,-23,1371,86,60,11878219);for(let a=0;a<9;a++){let p=a*2.39,x=557+Math.sin(p)*16,T=1306+Math.cos(p)*15;Y([[555,-6,1306],[x,29+a*3,T]],0.95,6969675,"boards"),it(x,34+a*3,T,21,24,22,7615303,194,12)}ve(1021,-40,1432,151,54,7640634),G(1034,1202,275,-5);for(let a of[-100,230,560,876,1230,1640])ve(a,-92,2074,221+t()*135,155,a==560?6848575:5399343,!0);for(let a of[115,453,648,960,1310,1680])ve(a,-92,-456,275+t()*116,142,5860405,!0);ve(287,-92,-128,154,53,6521913,!0);for(let a=0;a<24;a++)it(535+a*21,-35,1484,12,10,9,5665324,36,9);for(let a of[214,1230]){f(a,-7,569,16,203,1850,u,"brick");for(let p=-330;p<1135;p+=87){let x=a===1230&&p>155&&p<493;gt(a,p,x?30:54,x?-53:nt(p),48+t()*19,t()>0.5?"leaf":"yew")}}for(let a=222;a<1220;a+=73)gt(a,-333,33+t()*16,-91,25+t()*48,t()>0.5?"leaf":"yew");f(708,-36,-335,1000,117,6,u,"brick"),F(208,705,1260,1140,-0.8,u,"drive"),F(511,1137,1056,1338,-6,u,"grass",104);for(let[a,p,x]of[[1338,1411,-23],[1411,1510,-45]])F(511,a,1056,p,x,u,"soil",68);for(let[a,p]of[[1338,-5],[1411,-21],[1510,-41]])f(783,p-15,a,552,32,7,u,"stonewall"),f(783,p+2,a,555,2.8,10,10853253,"stonewall");for(let a of[510,1056])for(let[p,x,T]of[[1140,1338,-4],[1338,1411,-21],[1411,1510,-41]])f(a,T-36,(p+x)/2,7,72,x-p,u,"stonewall"),f(a,T+1,(p+x)/2,9,2.5,x-p,u,"stonewall"),P(a,(p+x)/2,7,x-p,-85,91);for(let[a,p]of[[208,511],[1056,1260]])Me([[a,-0.4,1140],[a,-70,1510],[p,-70,1510],[p,-0.4,1140]],u,"drive");for(let a of[286,1184]){f(a,-43,1325,6,40,376,u,"stonewall","",0,0.185);for(let p=0;p<7;p++)gt(a+(a<600?-24:24),1170+p*48,27,-4-p*9,25+t()*17,"leaf")}F(-980,1510,2800,1600,-70,u,"drive"),F(-980,1600,2800,1930,-74,7828338,"asphalt"),F(-980,1930,2800,2090,-70,u,"drive");for(let a=-600;a<2100;a+=146)f(a,-73.8,1764,77,0.2,6,r);f(537,-48,1521,22,44,12,5594450,"",0.8),f(537,-26,1521,23,2,13,4343869),N(766,118,1092,14,9,0,"number");for(let[a,p,x,T,I]of[[561,1451,38,30,"yew"],[625,1463,26,21,"hedge"],[753,1460,24,25,"hedge"],[854,1465,34,21,"leaf"],[947,1462,28,23,"yew"],[1013,1451,25,25,"hedge"],[822,1366,38,19,"yew"],[936,1361,42,44,"leaf"],[996,1191,38,53,"leaf"],[562,1195,28,44,"leaf"]]){let U=p>1411?-45:p>1338?-23:-6;gt(a,p,x,U,T,I)}for(let a=0;a<62;a++){let p=530+t()*490,x=1477+t()*24,T=8+t()*14;Y([[p,-45,x],[p,-45+T,x+1]],0.21,4739363,"leaf");for(let I=0;I<4;I++)M(p+t()*3,-45+T+t()*3,x+t()*3,1.2,1.6,1.3,[15848824,14051912,11770585,9782374][a%4])}for(let a of[1175,322])G(a,-217,255,-92),gt(a,-245,60,-91,77,"leaf");gt(307,-58,51,-91,130,"yew");for(let a=0;a<6;a++){let p=-520+a*464;f(p,22,2410,341,201,300,14136208,"render");for(let x of[-1,1])Me([[p-184,122,2410+162*x],[p+184,122,2410+162*x],[p+104,193,2410],[p-104,193,2410]],u,"roof"),Me([[p+184*x,122,2248],[p+184*x,122,2572],[p+104*x,193,2410]],u,"roof");f(p-129,168,2400,23,85,32,12814691,"masonry");for(let x of[-1,1])for(let T of[-20,69])f(p+x*80,T,2255,62,54,10,r),f(p+x*80,T,2249,56,48,3,5268084)}f(-110,51,759,400,335,1400,12546891,"masonry"),f(-110,218,759,420,9,1420,11643295);for(let a=128;a<1457;a+=87)for(let p of[41,146])f(92,p,a,6,68,42,7492164),f(96,p,a,4,62,38,r),f(99,p,a,2,57,33,5398890),f(100,p+15,a,2,1.8,33,r),f(100,p-32,a,9,3,45,h);for(let a of[105,240,406,610,870,1168])gt(1253,a,60,nt(a),94,"leaf");for(let a of[210,775,1156])ve(1410,-74,a,316,148,6321206,!0);for(let a of[120,1370])w(a,102,1558,2,345,6908259,3),f(a,275,1565,7,4,23,4736834);for(let a of[-1,1]){let p=a===1?1013:516;Y([[p,140,1092],[p,140,1087],[p-a*7,138,1084],[p-a*7,121,1084],[p-a*11,113,1084],[p-a*11,4,1084]],1.54,13092286,"tin"),Y([[p,144,1092],[a===1?899:634,267,1005]],2.6,9864314,"tin")}f(766,118,1088,13,16,6,h);for(let a of[632,897])for(let p=0;p<27;p++)f(a-50+p*3.94,81,1091,2.85,71,0.22,16116697,"",0,1.46);for(let a of[1338,1411,1510])for(let p=0;p<16;p++){let x=a===1338?-5:a===1411?-21:-41;f(524+p*34.7,x+3,a,34.4,2.4,10.5,11049348,"tin",0.25)}F(842,155,1228,285,-52.9,u,"path",45),F(871,285,1228,493,-52.9,u,"path",45);for(let a=0;a<5;a++){let p=-53-7.6*a;f(1022,(p-93)/2,148.4-13.2*a,80,p+93,13.2,11774362,"stonewall")}for(let[a,p]of[[842,982],[1062,1228]])f((a+p)/2,-73,155,p-a,43,6,u,"stonewall"),f((a+p)/2,-51,155,p-a,3,8,11838348,"path");f(842,-73,218,7,43,126,u,"stonewall");for(let a of[225,314,406])for(let p of[1116,1151]){De(p,-52.65,a,32,54,14,9007196),P(p,a,32,54,-53,14),f(p,-42,a,30,6,51,u,"soil");for(let x=0;x<4;x++)it(p-10+t()*19,-39,a-17+t()*33,7,6,8,7370296,19,6)}w(943,-34,350,2.8,38,c),g(new Qt(33,32,2,46),943,-15,350,u,"darkwood");for(let a of[0,R,z,E]){let[p,x]=y(943,350,a,41);le(p,-52.8,x,a+z,v,!1),P(p,x,22,22,-53,43)}P(943,350,61,61,-53,51),G(1017,-209,246,-92);for(let[a,p,x,T]of[[1102,-218,48,43],[842,-273,44,32],[575,-263,35,34],[442,-246,56,32],[301,-177,38,65],[1104,-60,38,33]])gt(a,p,x,-92,T,"leaf");for(let a=0;a<54;a++){let p=a*2.39,x=64+t()*24,T=711+x*Math.sin(p),I=-211+0.72*x*Math.cos(p);M(T,-89+t()*4,I,7+t()*12,6+t()*7,8+t()*8,11512995,"stonewall")}M(711,-91,-211,62,4.1,43,6314055,"soil");for(let a=0;a<9;a++)at(667+t()*78,-223+t()*33,-88,16+t()*20);ve(694,-91,-209,138,52,10529107,!0);{F(895,-118,1020,-43,-91,u,"path",3);for(let B of[421,969]){if(B===421)F(B-7,-85,B+7,-71,-91,u,"path",3);P(B,-78,2.5,2.5,-91,107),Y([[B,-91,-78],[B,16,-78]],1.17,3429193,"steel"),Y([[B,16,-104],[B,16,-52]],0.94,3429193,"steel");for(let V of[-1,1])Y([[B,6,-78],[B,16,-78+V*11]],0.55,3429193,"steel");for(let V of[-89.6,5,14.6])w(B,V,-78,1.47,1.8,c)}for(let B=-1;B<=1;B++){let V=-78+24*B;for(let ee of[421,969])g(new Tn(1.08,0.26,6,16),ee,16,V,c,"steel");Y([[421,16,V],[695,11.5-B*0.55,V],[969,16,V]],0.14,5993054,"steel",!0)}}let ue=[];for(let[a,p]of Object.entries(n)){let x={},T=["plain","render","foliage","glass","roof","carpet"].includes(a)?185:360;for(let I of p){I.computeBoundingBox();let U=I.boundingBox.getCenter(new O),B=[Math.floor((U.x-532)/T),Math.floor((U.y+4)/141),Math.floor((U.z-285)/T)].join(".");(x[B]??=[]).push(I)}for(let I of Object.values(x))ue.push([a,Ul(I)])}return{batches:ue,walls:i,blocks:s}}var Bl=321,St=()=>(Bl=Math.imul(Bl,1664525)+1013904223>>>0)/4294967296;function rm(e){let t=new ya(e);return t.colorSpace=Vo,t.wrapS=t.wrapT=Ii,t.anisotropy=4,t}var Fa={};function Ol(){let t=new Uint8Array(4194304),n=new Float32Array(1048576);for(let r=0;r<n.length;r++)n[r]=St();function i(r,o,l){let c=r|0,h=o|0,d=r-c,m=o-h;d=d*d*(3-2*d),m=m*m*(3-2*m);let u=c%l,_=(c+1)%l,v=h%l*1024,S=(h+1)%l*1024;return((1-d)*n[v+u]+d*n[v+_])*(1-m)+((1-d)*n[S+u]+d*n[S+_])*m}for(let r=0;r<1024;r++)for(let o=0;o<1024;o++){let l=(r*1024+o)*4,c=o/1024,h=r/1024,d=0,m=1;for(let v=4;v<=1024;v*=2)d+=i(c*v,h*v,v)*m,m*=0.66;t[l]=d*87,t[l+1]=St()*255;let u=0.009*Math.sin(h*6.283)+0.011*d+0.004*Math.sin(12.566*h+c*6.283),_=i((c+u+1)*170,h*6,170)*0.37+i((c+1+u*0.4)*490,h*15,490)*0.25+0.23*i((c+1+u)*19,h*2,19)+0.15*St();t[l+2]=_*255,t[l+3]=255}let s=new Fi(t,1024,1024);return s.wrapS=s.wrapT=Ii,s.generateMipmaps=!0,s.minFilter=Go,s.magFilter=$n,s.needsUpdate=!0,s}function zl(e){if(Fa[e])return Fa[e];let t=document.createElement("canvas"),n=t.getContext("2d");t.width=t.height=768,n.scale(0.75,0.75);function i(c,h,d,m,u){n.fillStyle=u,n.fillRect(c,h,d,m)}function s(c,h,d,m,u,_=0){n.fillStyle=u,n.beginPath(),n.ellipse(c,h,d,m,_,0,Math.PI*2),n.fill()}function r(c,h,d,m,u,_=2){n.strokeStyle=u,n.lineWidth=_,n.beginPath(),n.moveTo(c,h),n.lineTo(d,m),n.stroke()}function o(c,h,d){for(let m=0;m<7;m++){let u=m*2.39;s(c+Math.cos(u)*d*1.24,h+Math.sin(u)*d*1.21,d*0.81,d*0.24,"#667859af",u+0.31)}for(let m=0;m<36;m++){let u=m*2.4,_=d*(1-m/36);s(c+Math.cos(u)*_,h+Math.sin(u)*_,d*0.48,d*0.22,["#973952","#ac4364","#e88b94","#ffc5b0"][m%4],u+1.29)}}if(["print","print2","snow","vase","sketch","art","books"].includes(e))if(i(0,0,1024,1024,"#ece8d8"),e=="books")for(let c=0;c<14;c++){let h=73*c;i(0,h,1024,69,["#415866","#b58549","#6c4026","#252831"][c%4]),i(100,h,5,70,"#e7c576"),i(926,h,5,70,"#e7c576")}else if(e=="vase"){for(let c=0;c<120;c++){let h=St()*700+150,d=St()*360+160;r(520,790,h,d,"#577042",3),o(h,d,18+St()*40)}s(506,788,166,208,"#91a6a4")}else{let c=e=="snow"?["#c4d2dd","#758293","#67788a","#a4a8b7","#ddd3c1"]:["#9cbecd","#6c8890","#42605d","#819268","#c7b987"];i(85,94,854,836,c[0]),n.save(),n.beginPath(),n.rect(85,94,854,836),n.clip();for(let h=0;h<4;h++)for(let d=70;d<945;d++){let m=420+h*116-105*Math.sin(d*0.006+h*0.57)-38*Math.cos(d*0.023+h)-St()*27;i(d,m,2,900,c[h+1])}for(let h=0;h<6000;h++)i(60+St()*880,590+St()*345,3+St()*54,1+St()*4,c[h%5]+"66");for(let h=0;h<65;h++){let d=St()*290+60,m=580+50*St(),u=80+St()*300;for(let _=0;_<55;_++)i(d-St()*_,m-u+u*_/54,St()*_*1.9,8,"#243b3388")}n.restore()}else if(e=="dial"||e=="clock"){i(0,0,1024,1024,"#26211a"),s(512,512,468,468,"#fbf2df"),n.font="78px Georgia",n.textAlign="center";for(let c=0;c<60;c++){let h=c*Math.PI/30,d=Math.sin(h),m=-Math.cos(h);if(r(512+d*418,512+m*418,512+d*450,512+m*450,"#443a2b",c%5?4:11),!(c%5))n.fillStyle="#372f28",n.fillText(c/5||12,512+d*355,535+m*355)}r(512,512,812,413,"#141515",23),r(512,512,401,308,"#141515",28)}else if(e=="number")i(0,0,1024,1024,"#ece0c8"),n.font="bold 510px Georgia",n.fillStyle="#221907",n.fillText("101",90,679);else if(["mat","pillow","pillow2","quilt","rose","curtain","throw"].includes(e))if(i(0,0,1024,1024,e=="curtain"?"#646253":e=="throw"?"#c7939e":"#f1e8da"),e=="mat")for(let[c,h]of[[121,145],[812,846],[899,716],[811,148]])o(c,h,71);else for(let c=0;c<14;c++)o(120+St()*770,110+St()*790,e=="curtain"?22:25+St()*52);else if(e=="landing"||e=="rug"){i(0,0,1024,1024,e=="rug"?"#52716e":"#85857a");for(let c=0;c<4;c++)for(let h=0;h<4;h++){n.save(),n.translate(128+c*256,128+h*256),n.rotate(c%2?-1:1);for(let d=0;d<4;d++)n.rotate(Math.PI*0.5),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(15,35,67,48,67,18),n.bezierCurveTo(67,-2,32,14,54,23),n.strokeStyle=(c+h)%2?"#ccab7d":"#d5c6b8",n.lineWidth=5,n.stroke(),s(25,2,15,7,"#ad8b70"),s(0,0,7,7,"#d7c6a9");n.restore()}}else if(["flock","feather","ceiling"].includes(e)){i(0,0,1024,1024,"#efe7dc");for(let c=-1;c<5;c++)for(let h=-1;h<5;h++){n.save(),n.translate(c*256+h%2*128,h*256),n.rotate(c%2?0.28:-0.24);for(let d=0;d<36;d++)for(let m of[-1,1]){let u=d/36;n.beginPath(),n.moveTo(0,150-270*u),n.quadraticCurveTo(m*112*Math.sin(Math.PI*u),50-220*u,m*137*Math.sin(Math.PI*u),-10-157*u),n.strokeStyle=d%2?"#bdb19e88":"#fffefce1",n.lineWidth=2.7,n.stroke()}n.restore()}}else if(e=="kpaper"){i(0,0,1024,1024,"#efdcca");for(let c=0;c<22;c++)for(let h=0;h<22;h++){let d=h*46.54,m=c*46.54;if(St()<0.48)i(d,m,44,44,"#e4d4c3"),i(d+1,m+1,41,42,"#f2e3d2");if(St()<0.083)i(d+6,m+6,30,30,"#b19b7c"),i(d+9,m+8,26,25,"#d6bda8")}}else if(e=="gingham"||e=="tea"){i(0,0,1024,1024,"#fff9ef");for(let c=0;c<8;c++){let h=e=="tea"?"#2a735988":"#ab8b743e";i(c*128,0,64,1024,h),i(0,c*128,1024,64,h)}}else if(e=="runner"){i(0,0,1024,1024,"#b69484");for(let c of[25,411,516,960]){i(c,0,36,1024,"#836454");for(let h=0;h<32;h++)i(c+4,h*32+4,27,24,"#cbab9a"),i(c+10,h*32+8,15,16,"#93705d")}i(483,0,24,1024,"#f0d496")}else if(e==="sprig"){i(0,0,1024,1024,"#e5d6bb");for(let c=0;c<20;c++){let h=St()*620+195,d=145+St()*516;r(520,741,h,d,"#635334",11),o(h,d,40+St()*48)}s(511,764,139,145,"#b3895c"),s(511,656,138,33,"#7f563b")}else if(e==="ukplug"){i(0,0,1024,1024,"#faf4eb");for(let c of[261,762]){i(c-21,285,42,164,"#383432");for(let h of[-1,1])i(c+h*109-39,596,78,94,"#383432")}i(445,121,126,356,"#c7c1b6"),i(461,144,99,285,"#fafafa")}else if(e==="lacework"){i(0,0,1024,1024,"#ddcfa9");for(let c=0;c<8;c++)o(510,60+127*c,48)}else if(e=="football"){i(0,0,1024,1024,"#fffbee");for(let c=0;c<5;c++)for(let h=0;h<7;h++)s(80+h*155,90+c*215,54,66,"#bb851a")}else if(e=="control"||e=="socket"||e=="hob"){i(0,0,1024,1024,e=="hob"?"#353635":"#ede7dd");for(let c of[245,779])for(let h of[240,784])s(c,h,171,171,"#646362"),s(c,h,146,146,"#252426")}else if(e=="doorGlass"){i(0,0,1024,1024,"#594e3c");for(let c=0;c<12;c++)n.save(),n.translate(512,512),n.rotate(c*Math.PI/6),s(0,159,68,181,c%2?"#9a8050":"#bfa977"),s(0,159,55,167,c%2?"#5c7764":"#95723e"),n.restore()}else if(e=="leaves"||e=="needles"){let h=function(d,m,u,_,v){let S=d+Math.sin(u)*_,g=m-Math.cos(u)*_;r(d,m,S,g,"#999186",v*5);for(let f=1;f<=6;f++){let M=f/6,w=d+(S-d)*M,P=m+(g-m)*M,F=f%2?-1:1,R=u+F*(0.54+St()*0.68);if(v>1&&f%2)h(w,P,R,_*0.62,v-1);else for(let E=0;E<(c?9:3);E++){let z=R+(St()-0.5)*1.5,N=c?45+St()*40:36+St()*39,y=100+Math.floor(153*St()),b=w+Math.sin(z)*N,H=P-Math.cos(z)*N;s(b,H,N,c?8:N*0.45,"rgb("+y+","+y+","+y+")",z-1.57),r(w,P,b,H,"#dfdfdf94",3)}}},c=e==="needles";for(let d=-1;d<=1;d++)h(512,884,d*0.64,498,3)}else return null;return Fa[e]=rm(t)}class Ss extends Ft{constructor(e,t={}){super(e);this.isReflector=!0,this.type="Reflector",this.camera=new Zt;let n=this,i=t.color!==void 0?new ut(t.color):new ut(8355711),s=t.textureWidth||512,r=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Ss.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new An,d=new O,m=new O,u=new O,_=new vt,v=new O(0,0,-1),S=new Pt,g=new O,f=new O,M=new Pt,w=new vt,P=this.camera,F=new nn(s,r,{samples:c,type:Cn}),R=new Jt({name:l.name!==void 0?l.name:"unspecified",uniforms:pa.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=F.texture,R.uniforms.color.value=i,R.uniforms.textureMatrix.value=w,this.material=R,this.onBeforeRender=function(E,z,N){if(m.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(N.matrixWorld),_.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(_),g.subVectors(m,u),g.dot(d)>0)return;g.reflect(d).negate(),g.add(m),_.extractRotation(N.matrixWorld),v.set(0,0,-1),v.applyMatrix4(_),v.add(u),f.subVectors(m,v),f.reflect(d).negate(),f.add(m),P.position.copy(g),P.up.set(0,1,0),P.up.applyMatrix4(_),P.up.reflect(d),P.lookAt(f),P.far=N.far,P.updateMatrixWorld(),P.projectionMatrix.copy(N.projectionMatrix),w.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),w.multiply(P.projectionMatrix),w.multiply(P.matrixWorldInverse),w.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,m),h.applyMatrix4(P.matrixWorldInverse),S.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let y=P.projectionMatrix;M.x=(Math.sign(S.x)+y.elements[8])/y.elements[0],M.y=(Math.sign(S.y)+y.elements[9])/y.elements[5],M.z=-1,M.w=(1+y.elements[10])/y.elements[14],S.multiplyScalar(2/S.dot(M)),y.elements[2]=S.x,y.elements[6]=S.y,y.elements[10]=S.z+1-o,y.elements[14]=S.w,n.visible=!1;let b=E.getRenderTarget(),H=E.xr.enabled,X=E.shadowMap.autoUpdate;if(E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(F),E.state.buffers.depth.setMask(!0),E.autoClear===!1)E.clear();E.render(z,P),E.xr.enabled=H,E.shadowMap.autoUpdate=X,E.setRenderTarget(b);let q=N.viewport;if(q!==void 0)E.state.viewport(q);n.visible=!0},this.getRenderTarget=function(){return F},this.dispose=function(){F.dispose(),n.material.dispose()}}}Ss.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ur={},am=async(e,t)=>{let n=new Image;n.src=t,await n.decode();let i=new Gt(n);i.wrapS=i.wrapT=Ii,i.anisotropy=4,i.needsUpdate=!0,ur[e.replace("oak_veneer_03","oak")]=i},Jl={brown_brick_02:"/assets/101-mainstreet/brown_brick_02.jpg?v=d769443de69c",brown_brick_02_nor_gl:"/assets/101-mainstreet/brown_brick_02_nor_gl.jpg?v=c4ca57e17a7e",brown_brick_02_rough:"/assets/101-mainstreet/brown_brick_02_rough.jpg?v=4f76762b9ae5",dirty_carpet:"/assets/101-mainstreet/dirty_carpet.jpg?v=b0ef2b248cb7",dirty_carpet_nor_gl:"/assets/101-mainstreet/dirty_carpet_nor_gl.jpg?v=ba96f6f098ac",dirty_carpet_rough:"/assets/101-mainstreet/dirty_carpet_rough.jpg?v=a2e13692bd7e",leafy_grass:"/assets/101-mainstreet/leafy_grass.jpg?v=cfa40bc9d941",leafy_grass_nor_gl:"/assets/101-mainstreet/leafy_grass_nor_gl.jpg?v=832328216adc",leafy_grass_rough:"/assets/101-mainstreet/leafy_grass_rough.jpg?v=0c2a1d91aacb",leather_white:"/assets/101-mainstreet/leather_white.jpg?v=4d916dfe89c9",leather_white_nor_gl:"/assets/101-mainstreet/leather_white_nor_gl.jpg?v=51bdac4b76da",leather_white_rough:"/assets/101-mainstreet/leather_white_rough.jpg?v=dbae1aeb5f9a",oak:"/assets/101-mainstreet/oak.jpg?v=5107c0400b3c",oak_veneer_03_nor_gl:"/assets/101-mainstreet/oak_veneer_03_nor_gl.jpg?v=f933166a6a3d",oak_veneer_03_rough:"/assets/101-mainstreet/oak_veneer_03_rough.jpg?v=a681ab188a90",red_slate_roof_tiles_01:"/assets/101-mainstreet/red_slate_roof_tiles_01.jpg?v=7e30309de4be",red_slate_roof_tiles_01_nor_gl:"/assets/101-mainstreet/red_slate_roof_tiles_01_nor_gl.jpg?v=c7aa2b9e6310",red_slate_roof_tiles_01_rough:"/assets/101-mainstreet/red_slate_roof_tiles_01_rough.jpg?v=3ef40fe12da1",rough_linen:"/assets/101-mainstreet/rough_linen.jpg?v=04897d7611d7",rough_linen_nor_gl:"/assets/101-mainstreet/rough_linen_nor_gl.jpg?v=e2402166d1a4",rough_linen_rough:"/assets/101-mainstreet/rough_linen_rough.jpg?v=734ad6718841",rough_plaster_03:"/assets/101-mainstreet/rough_plaster_03.jpg?v=0d4eb2248bbe",rough_plaster_03_nor_gl:"/assets/101-mainstreet/rough_plaster_03_nor_gl.jpg?v=cac1933d0f98",rough_plaster_03_rough:"/assets/101-mainstreet/rough_plaster_03_rough.jpg?v=91eab98aa1dd",rusty_metal_06:"/assets/101-mainstreet/rusty_metal_06.jpg?v=18488916c6d5",rusty_metal_06_nor_gl:"/assets/101-mainstreet/rusty_metal_06_nor_gl.jpg?v=9e9b9e6a521d",rusty_metal_06_rough:"/assets/101-mainstreet/rusty_metal_06_rough.jpg?v=b0d69fa1be39",square_concrete_pavers:"/assets/101-mainstreet/square_concrete_pavers.jpg?v=3b28251fd35e",square_concrete_pavers_nor_gl:"/assets/101-mainstreet/square_concrete_pavers_nor_gl.jpg?v=b1dc1be9f2b1",square_concrete_pavers_rough:"/assets/101-mainstreet/square_concrete_pavers_rough.jpg?v=a993c1db60d4",white_marble:"/assets/101-mainstreet/white_marble.jpg?v=8698a796992c",white_marble_rough:"/assets/101-mainstreet/white_marble_rough.jpg?v=407124c5104e",white_plaster_02:"/assets/101-mainstreet/white_plaster_02.jpg?v=a1ebbe091bd1",white_plaster_02_nor_gl:"/assets/101-mainstreet/white_plaster_02_nor_gl.jpg?v=eb572ca3630d",white_plaster_02_rough:"/assets/101-mainstreet/white_plaster_02_rough.jpg?v=4ff1fe957cd1",wood_table_001:"/assets/101-mainstreet/wood_table_001.jpg?v=460dd08d240f",wood_table_001_nor_gl:"/assets/101-mainstreet/wood_table_001_nor_gl.jpg?v=9bf7ddf5721e",wood_table_001_rough:"/assets/101-mainstreet/wood_table_001_rough.jpg?v=a2ca9ae89dfe",wool_boucle:"/assets/101-mainstreet/wool_boucle.jpg?v=fee39653b3c7",wool_boucle_nor_gl:"/assets/101-mainstreet/wool_boucle_nor_gl.jpg?v=2cc13a2be4d0",wool_boucle_rough:"/assets/101-mainstreet/wool_boucle_rough.jpg?v=f09f24bd2637"},fr=document.getElementById("loadProgress"),om=document.getElementById("loadStage");fr.max=Object.keys(Jl).length+2;function $l(){if(fr.value++,fr.value===fr.max)om.textContent="Preparing the rooms…"}async function kl(e){let t=await fetch(e);if(!t.ok)throw Error("Could not load "+e);let n=await t.arrayBuffer();return $l(),n}var[lm,cm]=await Promise.all([kl("/assets/101-mainstreet/sky.bin?v=18155b1114a5"),kl("/assets/101-mainstreet/lighting.bin?v=cd8391c3337e"),...Object.entries(Jl).map(([e,t])=>am(e,t).then($l))]),Ba=new Da().parse(lm),Yi=new Fi(Ba.data,Ba.width,Ba.height,Wo,Cn);Yi.flipY=!0;Yi.wrapS=Ii;Yi.magFilter=$n;Yi.minFilter=$n;Yi.needsUpdate=!0;var hm={oak:[72,0.886,0.797,0.705,0.016,"honey kitchen cupboard drawers drawer sink panel dishwasher wardrobe pine walnut dresser"],wood_table_001:[99,0.242,0.099,0.041,0.013,"darkwood boards wood"],leather_white:[28,0.587,0.575,0.501,0.021,"hide"],wool_boucle:[25,0.462,0.427,0.378,0.022,"wool"],rough_linen:[32,0.57,0.67,0.805,0.013,"tweed linen cushion fabric seat backrest silk duvet quilt red mat cane tea gingham drape"],dirty_carpet:[49,0.207,0.184,0.144,0.012,"rug runner carpet sage landing taupe study"],white_plaster_02:[91,0.556,0.531,0.48,0.006,"plain feather flock ceiling kpaper"],white_marble:[103,0.834,0.805,0.786,0,"marble stonefire counter tile"],rough_plaster_03:[78,0.568,0.502,0.439,0.09,"render stonewall brick soil clay tin"],red_slate_roof_tiles_01:[74,0.586,0.552,0.397,0.38,"roof"],rusty_metal_06:[96,0.691,0.532,0.369,0.052,"rust"],square_concrete_pavers:[119,0.488,0.403,0.32,0.13,"path drive"],brown_brick_02:[72,0.716,0.569,0.412,0.225,"masonry"],leafy_grass:[102,0.592,0.515,0.35,0.11,"grass hedge yew leaf"]};function um(e){for(let[t,[n,i,s,r,o,l]]of Object.entries(hm))if(l.split(" ").includes(e))return{normalTex:{value:ur[t+"_nor_gl"]||null},roughTex:{value:ur[t+"_rough"]},scan:{value:ur[t]},scanScale:{value:t==="oak"?-n:n},meanRGB:{value:new O(i,s,r)},relief:{value:o}};return{normalTex:{value:null},roughTex:{value:null},scan:{value:null},scanScale:{value:0},meanRGB:{value:new O(1,1,1)},relief:{value:0}}}var je=(e)=>document.getElementById(e),Hn=new va,yt=new Zt(70,1,0.6,6000),Nt=new xa({canvas:je("view"),antialias:!0,powerPreference:"high-performance"}),Vt=(e,t,n)=>Math.max(t,Math.min(e,n)),fm=(e)=>Vt((e-705)*0.25,-91,0),Gl=new Uint8Array(cm),{batches:dm,walls:pm,blocks:mm}=Fl(),dr={value:0},Kl=new O(-0.135,0.338,-0.923).normalize(),jl={value:Ol()},Ql={value:null},ec={value:new vt},ka={envMap:{value:Yi},evening:dr,noiseMap:jl,sun:{value:Kl},shade:Ql,shadowMatrix:ec},tc=["glass","oldglass","crystal","cabglass","vessel"],nc=`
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
`,ic=`
 varying vec3 pos;varying vec3 N;varying vec2 st;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}
`,sc=(e=!1,t=1,n=!1)=>new Jt({uniforms:{...ka,opacity:{value:t}},depthWrite:!1,side:e?ko:n?Pi:zo,transparent:!e,vertexShader:ic,fragmentShader:nc+`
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
 }`}),gm={render:11834234,carpet:14273211,sage:11975598,study:10268329,taupe:12758949,wood:14004618,walnut:11827518,honey:13735505,boards:10051895,tile:16116703,band:13680296,roof:8742237,grass:8558660,soil:5521456,hedge:6714929,leaf:4545321,yew:7701555,spruce:3754789,brick:12164214,path:11773590,drive:12035730,stonewall:9469030,cushion:13678999,tweed:13153431,hide:2705982,fabric:7435906,backrest:13482391,seat:13679265,linen:16117473,bedvalance:15851460,silk:13942956,duvet:16051940,plum:6370626,drape:10256754,red:9516595,lace:15591391,flame:1579289,stonefire:14734531,marble:16181984,screen:1382169,cane:12751971,drawer:14533796,wardrobe:14929072,darkwood:7618598,panel:15984600,dresser:6897961,pine:11962194,sink:13405514,cooker:2237222,cupboard:13339977,drawers:12419137,dishwasher:11958329,kitchen:13604173,frost:16775915,bathroom:6779253,garageDoor:16119021,chrome:14211022,tin:12105906,counter:16315885},_m=["walnut honey darkwood panel drawer wardrobe dresser boards pine sink cupboard drawers dishwasher kitchen","grass soil hedge leaf yew spruce foliage","render asphalt stonewall tin","tweed cushion pillow pillow2 seat backrest rug landing sage carpet study taupe cane linen duvet silk quilt curtain rose red plum drape throw gingham tea fabric matting","roof brick drive tile path wood stonefire","hide","chrome gold steel","cooker screen bathroom","flock feather ceiling","ceramic counter marble","glow","garageDoor"],xm=`
 attribute vec3 color;attribute vec3 irradiance;
 varying vec3 pos,N,vColor,L;varying vec2 st;
 void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
 vColor=color;L=irradiance;st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,Hl=nc+`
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
  indirect+=bounce;
  vec3 radiance=(indirect*ao+solar*ndl*sqrt(ao))*alb;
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
  if(kind==11.)radiance=vec3(2.56,1.74,.90)*mix(1.,1.4,evening);
  if(pos.z>1105.&&pos.y<-.01&&kind==5.&&courses.y==14.){
    float lichen=texture2D(noiseMap,units*.018).r;
    radiance*=1.08-.68*smoothstep(.55,.65,lichen+.23*fine);
  }
  float distanceFog=smoothstep(830.,2950.,length(pos-cameraPosition));
  radiance=mix(radiance,atmosphere(-eye),distanceFog*.73);
  gl_FragColor=vec4(film(radiance),1.);
  #include <colorspace_fragment>
 }`;function Oa(e){if(e==="frost")return Cm();if(tc.includes(e))return sc(!1,e==="vessel"?2.25:e==="oldglass"?0.64:0.52,e==="oldglass");let t=_m.findIndex((r)=>r.split(" ").includes(e))+1,n={tile:[4,4],drive:[3,3],wood:[3,11],brick:[7,15],roof:[9,17],stonefire:[7,11]}[e]||[3,3],i=zl(e);if(e==="leaves"||e==="needles")t=13;if(e==="masonry"||e==="stonewall")t=5,n=e==="masonry"?[6,14]:[4,14];if(e==="shadecloth")t=11;if(e==="bathbase")t=16;if(e==="rust")t=14;if(e==="wool")t=15;return new Jt({vertexShader:xm,fragmentShader:t===13?Hl:Hl.replace("if(kind==13.&&texel.a<.42)discard;",""),side:Pi,uniforms:{...ka,...um(e),kind:{value:t},pigment:{value:new ut(gm[e]??16777215)},courses:{value:new Te(...n)},art:{value:i||jl.value},printed:{value:!!i}}})}function vm(){let e=new nn(3072,3072);e.depthTexture=new Ui(3072,3072,la);let t=new ps(-975,975,975,-975,1,3300),n=new O(693,58,715);t.position.copy(n).addScaledVector(Kl,1575),t.lookAt(n),t.updateMatrixWorld(),ec.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let i=new ms({side:Pi}),s=[];for(let r of Xi){let o=r.material;s.push(o),r.visible=!o.transparent,r.material=o.uniforms.kind?.value===13?new ms({side:Pi,map:o.uniforms.art.value,alphaTest:0.47}):i}Xt.visible=En.visible=!1,Nt.setRenderTarget(e),Nt.render(Hn,t),Nt.setRenderTarget(null),Xt.visible=En.visible=!0;for(let[r,o]of Xi.entries())o.material=s[r],o.visible=!0;Ql.value=e.depthTexture}var rc=[];function $t(e,t,n,i,s,r,o,l,c=0){let h=new Ss(new jt(i,s),{textureWidth:448,textureHeight:320,clipBias:0.001,multisample:0});h.position.set(e,t,n),h.rotation.set(c,r,0,"YXZ"),h.material.fragmentShader=`
 uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
  vec3 c=texture2DProj(tDiffuse,vUv).rgb;
  gl_FragColor=vec4(c,${o.toFixed(3)});
  #include <colorspace_fragment>
 }`,h.material.transparent=!0,h.material.depthWrite=!1,h.renderOrder=5,h.layers.set(1);let d=h.onBeforeRender;h.onBeforeRender=(m,u,_)=>{let v=[];for(let S of Xi){let g=S.geometry.boundingBox;if(!S.visible&&g.distanceToPoint(h.position)<(l>600?1030:300))S.visible=!0,v.push(S)}d(m,u,_);for(let S of v)S.visible=!1},Hn.add(h),rc.push({m:h,reach:l})}function ym(){let e=0,t={};for(let[r,o]of dm){let l=o.attributes.color,c=new Float32Array(l.array.length);if(r!=="frost"&&!tc.includes(r)&&!["glow","foliage","needles","leaves"].includes(r))for(let d=0;d<c.length;d++)c[d]=(Gl[e++]/176)**2;else for(let d=0;d<l.count;d++)c[d*3]=0.67,c[d*3+1]=0.09,c[d*3+2]=0.87;o.setAttribute("irradiance",new Wt(c,3)),o.computeBoundingSphere(),o.computeBoundingBox();let h=new Ft(o,t[r]??=Oa(r));if(r==="frost")h.layers.set(2);if(h.material.uniforms.kind?.value===13)h.renderOrder=2;Hn.add(h),Xi.push(h)}if(e!==Gl.length)throw Error("Lighting mismatch");vm();let n=new Ft(new Pn(2900,48,32).translate(720,100,620),sc(!0));n.renderOrder=10,Hn.add(n);function i(r,o,l,c,h,d,m,u=0){let _=new jt(h,d);_.setAttribute("color",new rt(Array(12).fill(0.92),3)),_.setAttribute("irradiance",new rt(Array(4).fill([0.56,0.36,0.91]).flat(),3));let v=new Ft(_,Oa(m));v.position.set(o,l,c),v.rotation.y=u,r.add(v)}i(Xt,22.7,62,3.55,32,71,"doorGlass"),i(Xt,22.7,62,-2,32,71,"doorGlass",Math.PI),i(En,0,-52.5,2.4,176,104,"garageDoor");let s=Math.PI;yt.layers.enable(1),$t(899,79,1105.8,107,71,0,0.33,715),$t(634,79,1105.8,107,71,0,0.33,715),$t(354,23,200.3,61,23,Math.PI,0.29,206),$t(749.91,54.61,453.3,16,10,Math.PI/2,0.27,112),$t(836.38,65,419,29,53,-s/2,0.27,166),$t(687.9,62,546,91,36,-s/2,0.18,155),$t(942,81,869.95,39,43,s,0.92,214),$t(694,78,664.3,18,22,0,0.9,97),$t(898.4,79,767,35,42,s/2,0.85,117),$t(543.94,72,996,48,55,s/2,0.88,167),$t(632,40,176,71,51,0,0.26,115,-s/2),$t(800,84,286,53,60,0,0.19,164),$t(632,74,1103,110,69,s,0.13,192),$t(899,74,1103,110,69,s,0.13,192),$t(654,52,286.25,52,102,0,0.19,174);for(let[r,o,l]of[[967,1035,-2.09],[566,323,0.58]])$t(r+Math.sin(l)*1.95,45,o+Math.cos(l)*1.95,45,25,l,0.13,191);Nt.setOpaqueSort((r,o)=>r.renderOrder-o.renderOrder||r.z-o.z||r.id-o.id)}var Xi=[],pr=new ds,Mm=new vt;function ac(){if(!mn&&Math.abs(Xt.rotation.y-Xl)<0.001&&Math.abs(En.scale.y-ql)<0.001&&yt.position.equals(Wl)&&yt.quaternion.equals(Vl))return;Wl.copy(yt.position),Vl.copy(yt.quaternion),Xl=Xt.rotation.y,ql=En.scale.y,mn=!1,yt.updateMatrixWorld(),pr.setFromProjectionMatrix(Mm.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse));for(let e of Xi){let t=e.geometry.boundingBox;if(e.visible=pr.intersectsBox(t),!e.visible)continue;if(Tt>540&&Tt<987&&mt>670&&mt<1070&&pn<2&&t.min.y>=140&&!(t.min.z<=900&&t.max.z>=746&&t.min.x<=925&&t.max.x>=740))e.visible=!1;if(pn>0&&t.max.y<-6&&t.min.z>=101&&t.max.z<=635&&t.min.x>=532&&t.max.x<=764)e.visible=!1}for(let{m:e,reach:t}of rc)e.visible=e.position.distanceTo(yt.position)<t&&pr.intersectsObject(e)&&yt.position.clone().sub(e.position).dot(new O(0,0,1).applyQuaternion(e.quaternion))>0;Am()}var Wl=new O,Vl=new bn,Xl,ql,mn=!0,oc=Nt.extensions.has("EXT_color_buffer_float"),lc=oc?Cn:Ho,qi=new nn(1,1,{type:lc,samples:oc?2:0});qi.depthTexture=new Ui(1,1,la);var ws=new nn(1,1,{type:lc,depthBuffer:!1}),Gi=ws.clone(),mr=Gi.clone(),Sm=new jt(2,2),cc=new ps(-1,1,1,-1,0,2),Ln={...ka,colour:{value:qi.texture},dist:{value:qi.depthTexture},glare:{value:mr.texture},scattering:{value:ws.texture},inv:{value:new vt},origin:{value:new O},texel:{value:new Te},ev:{value:0},atmo:{value:1},indoor:{value:1}};function vr(e){let t=new Jt({depthWrite:!1,depthTest:!1,uniforms:Ln,vertexShader:"varying vec2 v;void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D colour,dist,glare,scattering,shade,noiseMap;
 uniform vec2 texel;uniform float ev,atmo,indoor,evening;
 uniform vec3 origin,sun;uniform mat4 inv,shadowMatrix;
 varying vec2 v;
 float grain(vec2 a){return fract(52.982*.01*fract(dot(a,vec2(.06711056,.00583715)))*100.);}
 vec3 ray(vec2 q){
  vec4 p=inv*vec4(q*2.-1.,texture2D(dist,q).r*2.-1.,1.);
  return p.xyz/p.w-origin;
 }
 `+e}),n=new Ft(Sm,t);return n.frustumCulled=!1,n}var bm=vr(`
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
 }`),hc=(e)=>vr(`
 void main(){
  vec3 sum=vec3(0.);float w=0.;
  for(int i=-7;i<=7;i++){
   vec2 p=v+texel*${e?"vec2(4.,0.)":"vec2(0.,4.)"}*float(i);
   vec3 c=texture2D(${e?"colour":"glare"},p).rgb;
   ${e?"c=max(vec3(0.),min(c,vec3(7.))-vec3(.86));":""}
   float a=exp(-float(i*i)*.059);sum+=a*c;w+=a;
  }
  gl_FragColor=vec4(sum/w,1.);
 }`),wm=hc(!0),Tm=hc(!1),Em=vr(`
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
 }`);function Am(){let e=Nt.domElement.width,t=Nt.domElement.height;qi.setSize(e,t),ws.setSize(Math.ceil(e/2),Math.ceil(t/2)),Gi.setSize(Math.ceil(e/4),Math.ceil(t/4)),mr.setSize(Gi.width,Gi.height),Ln.texel.value.set(1/e,1/t),Ln.origin.value.copy(yt.position),Ln.inv.value.multiplyMatrices(yt.matrixWorld,yt.projectionMatrixInverse);let n=Math.min(Tt-507,1016-Tt,1120-mt,mt-65);Ln.indoor.value=Vt(n/54,0,1),Nt.setRenderTarget(qi),Nt.render(Hn,yt),Pm(e,t);function i(s,r){Nt.setRenderTarget(r),Nt.render(s,cc)}i(bm,ws),i(wm,Gi),Ln.glare.value=Gi.texture,i(Tm,mr),Ln.glare.value=mr.texture,i(Em,null)}var za=ws.clone(),Rm=vr(`
 void main(){
  vec3 c=vec3(0.);
  for(int j=0;j<21;j++){
   float t=float(j)*2.399963;
   vec2 offset=vec2(cos(t),sin(t))*sqrt(float(j))*.012;
   offset.x*=texel.x/texel.y;
   c+=texture2D(colour,v+offset).rgb;
  }
  gl_FragColor=vec4(c/21.,1.);
 }`);function Cm(){return new Jt({uniforms:{...Ln,transmitted:{value:za.texture}},side:Pi,vertexShader:ic,fragmentShader:`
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
   }`})}function Pm(e,t){if(!Xi.some((i)=>i.visible&&i.layers.mask===4)&&!pr.containsPoint(sn.position.clone().add(new O(-18,50,0))))return;za.setSize(Math.ceil(e/10),Math.ceil(t/10)),Nt.setRenderTarget(za),Nt.render(Rm,cc),Nt.setRenderTarget(qi);let n=yt.layers.mask;yt.layers.set(2),Nt.autoClear=!1,Nt.render(Hn,yt),Nt.autoClear=!0,yt.layers.mask=n}var Xt=new Mn,En=new Mn;Hn.add(Xt,En);Xt.position.set(744,0,1074);En.position.set(403,105,1074);function hi(e,t,n,i,s,r,o,l){let c=new Ft(new hn(s,r,o),new us({color:l}));c.position.set(t,n,i),e.add(c)}hi(Xt,22.7,51,0,45,102,3,6647413);for(let e of[12,33])hi(Xt,e,25,1.8,16,36,1,8752275),hi(Xt,e,76,1.8,16,38,1,9870756),hi(Xt,e,76,2.4,13,35,1,10333098);hi(Xt,23,45,4,16,3,2,14661231);hi(Xt,40,47,3,3,7,3,15514736);for(let e=0;e<21;e++)hi(En,0,-2.5-e*5,0,177,4.87,4,e%2?16447725:16053226);var ki=0,bs=0,_r=!1,uc=new Mn,Im=new Mn,sn=new Mn;function Lm(){function e(t,n,i,s,r,o,l,c,h=16777215,d=0.83,m){let u=m||new hn(r,o,l),_=u.attributes.position.count,v=new ut(h),S=new Float32Array(_*3),g=new Float32Array(_*3);for(let M=0;M<_;M++)S.set([v.r,v.g,v.b],M*3),g.set([d,0.74,0.85],M*3);u.setAttribute("irradiance",new Wt(g,3)),u.setAttribute("color",new Wt(S,3));let f=new Ft(u,Oa(c));if(c==="frost")f.layers.set(2);f.position.set(n,i,s),t.add(f)}for(let[t,n]of[Im,uc].entries()){Hn.add(n),n.position.set(t?725:723,61,t?404.8:433.9),e(n,0,0,0,1.34,26.24,30.1,"honey");for(let i of[-1,1])if(e(n,0,0,i*14.64,1.66,26.24,0.74,"walnut"),e(n,0,i*12.67,0,1.66,0.84,30.2,"walnut"),t){e(n,i*0.7,0,-12.1,0.08,6.37,1.14,"steel",6309681);for(let s of[-0.64,0.64])e(n,i*0.81,0,-12.1+s,0.14,6.58,0.18,"gold",12683853)}}Hn.add(sn),sn.position.set(852.2,0,591.75);for(let t of[-40.7,-2.62])e(sn,t,52,0,4.7,104,1.82,"plain",16775665);for(let t of[5.4,101.9])e(sn,-21.5,t,0,42,t<7?10.5:5.2,1.83,"plain");e(sn,-21.5,55,0,34,90,0.93,"frost");for(let t of[-1.52,1.52])e(sn,-40.2,49,t,2.44,6,0.47,"gold",10979661),e(sn,-40,49,t*2,1,1,2.86,"gold",12231020),e(sn,-38,49,t*2.7,5.64,1,1,"gold",13741672);sn.rotation.y=0}function Ga(){bs=bs>0.5?0:1,mn=!0,je("hatch").textContent=bs?"Close hatch · E":"Open hatch · E"}je("hatch").onclick=Ga;function fc(){return 1.52*Vt((92-Math.hypot(Tt-831,mt-592))/48,0,1)}function Dm(e){_r=pn===0&&Math.hypot(Tt-724,mt-420)<151&&mt<520,je("hatch").hidden=!_r||Math.abs(Math.atan2(Math.sin(dn-Math.atan2(Tt-724,mt-420)),Math.cos(dn-Math.atan2(Tt-724,mt-420))))>1.16;let t=fc();if(Math.abs(sn.rotation.y-t)>0.001)sn.rotation.y+=(t-sn.rotation.y)*Math.min(1,e*11),mn=!0;if(bs!==ki)ki+=Vt(bs-ki,-e*1.63,e*1.63),mn=!0;uc.position.z=404.8+29.1*ki*ki*(3-2*ki)}function Um(e){if(!_r)return;let t=new O(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight,0.5).unproject(yt).sub(yt.position).normalize(),n=(724-yt.position.x)/t.x;if(n>0&&Math.abs(yt.position.y+n*t.y-61)<16&&Math.abs(yt.position.z+n*t.z-420)<32)Ga()}var Zi=[null,[701,1756,-74,754,1070,0.076,44,103],[973,226,-53,977,-132,-0.114,67],[822,914,0,965,1028,-0.086,70,62],[898,1082,0,975,919,-0.066,68,64],[955,957,0,837,1043,-0.078,73,61],[666,544,0,594,323,-0.023,69,55],[680,636,0,606,489,-0.047,78,56],[677,511,0,580,630,-0.085,70,56],[734,260,0,598,147,-0.008,72,58],[557,120,0,684,242,-0.084,70,58],[770,435,0,847,360,-0.093,72,63],[789,481,0,805,285,-0.067,67,63],[822,578,0,755,391,-0.066,76,63],[827,466,0,775,580,-0.081,72,62],[809,735,0,860,676,-0.074,85,59],[743,636,0,865,602,-0.08,69,62],[765,666,0,750,947,-0.06,73,60],[689,879,0,603,1010,-0.087,72,61],[577,1049,0,631,900,-0.079,68,61],[581,1057,0,698,945,-0.068,77,64],[911,845,0,978,714,-0.024,79,63],[949,728,0,944,867,-0.095,78,62],[678,790,0,556,703,-0.075,79,59],[561,789,0,636,697,-0.054,79,59],[585,715,0,634,839,-0.046,79,62],[690,731,0,686,675,-0.102,84,59],[754,860,0,830,769,-0.061,82,61],[739,841,141,839,808,0.074,71,55],[772,758,141,693,704,-0.025,76,57],[702,751,141,794,711,-0.075,75,58],[762,741,141,684,693,-0.055,75,55],[751,905,141,774,1040,-0.095,73,56],[745,912,141,652,953,-0.097,75,59],[884,466,-53,1087,254,-0.136,73,61],[789,-66,-91,685,-209,-0.176,62,62],[899,445,-53,996,166,-0.119,70,58],[1047,-45,-91,799,266,0.033,79,68],[431,1538,-70,766,1146,0.115,69],[426,1120,0,820,1300,-0.122,69,79],[765,1643,-74,762,1081,-0.185,60,202],[739,1647,-74,762,1081,0.094,50,99]];function Nm(e){let[t,n,i,s,r,o,l,c]=Zi[e];Tt=t,mt=n,pn=i,dn=Math.atan2(t-s,n-r),Wi=o,Vi=l/(innerWidth<innerHeight?70:62),ci=(c||72)-72,sn.rotation.y=fc(),Xt.rotation.y=Vt((121-Math.hypot(Tt-766,mt-1074))/61,0,1)*1.61,En.scale.y=Vt((Math.hypot(Tt-403,mt-1074)-120)/95,0.018,1),Sr(),Wn.hidden=!0,mn=!0}var Ts=[["Front garden",0,669,1754,-0.135,220,1107,1230,1770],["Vestibule",0,767,1041,0,732,1012,800,1076],["Hall",0,757,956,-0.13,719,590,800,1012],["Sitting room",0,856,918,3.78,800,874,997,1106],["Bedroom 1",0,668,1032,0.47,532,854,732,1106],["Study",0,623,791,0.6,532,657,719,854],["WC",0,695,731,0.25,649,657,719,749],["Bathroom",0,920,836,-0.39,894,657,997,874],["Utility",0,822,739,-0.48,795,657,894,770],["Kitchen",0,794,482,-0.021,724,285,871,590],["Lounge",0,656,520,0.22,532,285,724,657],["Conservatory",0,611,258,-0.25,532,101,764,285],["Garage",0,406,1014,0,292,717,525,1075],["Rear garden",0,849,-134,2.77,220,-380,1230,100],["Bedroom 2",1,748,753,0.42,636,662,848,774],["Landing",1,742,843,-1.32,636,774,894,870],["Bedroom 3",1,754,913,2.1,636,870,897,1051],["Rear cellar",2,580,239,-0.75,532,101,764,284],["Main cellar",2,592,347,3.5,532,284,724,635],["Greenhouse",0,359,237,3.14,277,201,430,449],["Dining area",0,634,458,3.37,532,529,711,657]],Tt,mt,pn,dn,Wi,Dn=0,Kn=0,yr={},ui=[0,0],rn,Es;function Mr(e){ci=0,Vi=1,Sr(),je("locationTag").textContent="",je("locations").value="0",je("cameraPanel").hidden=!0,[Dn,Tt,mt,dn]=Ts[e].slice(1,5),Wi=e===9?-0.122:e===19?-0.225:e===0?0.155:e===15?-0.79:e===7?-0.3:e===4?-0.2:-0.102,pn=Dn==1?141:Dn==2?-91:dc(Tt,mt,0),je("panel").hidden=!0}function dc(e,t,n){if(e>=842&&e<=1228&&t>=155&&t<=493&&!(e<871&&t>=285))return-53;if(e>=982&&e<=1062&&t>89&&t<155)return-91+(t-89)*38/66;if(t>=1510)return t<1600?-70:-74;if(t>1140){if(e<511||e>1056)return-(t-1140)*70/370;return t<1338?-6:t<1411?-23:-45}if(e>=770&&e<=894&&t>=770&&t<=871){if(n<10&&t>822)return 0;if(e>=848)return 65+Vt((t-802)/28,0,1)*37;if(t<822)return Vt((e-770)*0.83,0,65);if(n>65)return 102+(848-e)*0.5;return 0}if(n>80)return 141;for(let i of Na)if(e>=i.x&&e<=i.x+i.width&&t>=i.bottom&&t<=i.back)return-i.drop*Vt((i.top-t)/(i.top-i.bottom),0,1);if(e<439&&t<705)return Vt((t-705)*0.38,-91,0);if(e<532||e>997||e>944&&t<657||e>871&&t<588||e>764&&t<285||t<101)return fm(t);if((e<724||t<285)&&t<635&&n<-50)return-91;return 0}function Fm(e,t,n){if(e<242||e>1204||t<-289||t>1760)return;let i=dc(e,t,n);if(Math.abs(i-n)>6)return;if(i>130&&(e<637||t<663||t>1051||e>897))return;for(let[s,r,o,l,c,h]of mm){if(i>=h-1||i+80<=c)continue;if((e-Vt(e,s,o))**2+(t-Vt(t,r,l))**2<49)return}return i}function Yl(e,t){let n=Fm(e,t,pn);if(n!==void 0)Tt=e,mt=t,pn=n}function Sr(){mn=!0;let e=innerWidth,t=innerHeight;Nt.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(2350000/(e*t)))),Nt.setSize(e,t,!1),yt.aspect=e/t,yt.fov=(e<t?82:62)*Vi,yt.updateProjectionMatrix()}var Vi=1,ci=0;je("view").onwheel=(e)=>{Vi=Vt(Vi+e.deltaY*0.001,0.64,1.22),yt.fov=(innerWidth<innerHeight?82:62)*Vi,yt.updateProjectionMatrix(),mn=!0};Sr();window.onresize=Sr;var Wn=je("panel"),gr=je("map"),_t=gr.getContext("2d");function pc(e){je("cameraPanel").hidden=!0,Kn=e,Wn.hidden=!1,[...je("tabs").children].forEach((t,n)=>t.classList.toggle("active",n==e))}for(let[e,t]of["Ground","First","Cellars"].entries()){let n=document.createElement("button");n.textContent=t,n.onclick=()=>pc(e),je("tabs").appendChild(n)}je("toggle").onclick=()=>Wn.hidden?pc(Dn):Wn.hidden=!0;je("reset").onclick=()=>Mr(0);je("enter").onclick=()=>Mr(2);function mc(){return[[0.72,-123,33],[2.08,-1230,-1330],[1.35,-525,-53]][Kn]}function Bm(){let[e,t,n]=mc();if(_t.setTransform(1,0,0,1,0,0),_t.clearRect(0,0,700,880),!Kn)e=0.72,t=-123,n=33;_t.setTransform(e,0,0,e,t,n);for(let[i,s,,,r,o,l,c,h]of Ts)if(s==Kn){if(i=="Lounge")h=528;if(i=="Front garden")l=1116,h=1160,o=292,c=997;if(i=="Rear garden")l=-20,h=76,o=292,c=997;_t.fillStyle="#e4e9dc",_t.fillRect(o+2,l+2,c-o-4,h-l-4),_t.fillStyle="#243c32",_t.font="500 "+Math.min(23/e,(c-o)*1.65/i.length)+"px system-ui",_t.textAlign="center",_t.fillText(i,(o+c)/2,(l+h)/2+7)}_t.strokeStyle="#405548",_t.lineWidth=4/e;for(let[i,s,r,o,l]of pm)if(l==[0,141,-91][Kn])_t.beginPath(),_t.moveTo(i,s),_t.lineTo(r,o),_t.stroke();if(Dn==Kn){if(Dn===0&&mt>1110)_t.translate(0,1145-mt);if(Dn===0&&mt<0)_t.translate(0,30-mt);_t.translate(Tt,mt),_t.rotate(-dn),_t.scale(1/e,1/e),_t.fillStyle="#bb582b",_t.beginPath(),_t.moveTo(0,-20),_t.lineTo(13,13),_t.lineTo(0,8),_t.lineTo(-13,13),_t.closePath(),_t.fill(),_t.strokeStyle="white",_t.lineWidth=3,_t.stroke()}}gr.onclick=(e)=>{let[t,n,i]=Kn?mc():[0.72,-123,33],s=(e.offsetX*700/gr.clientWidth-n)/t,r=(e.offsetY*880/gr.clientHeight-i)/t,o=Ts.findLastIndex(([l,c,,,,h,d,m,u])=>c==Kn&&s>h&&s<m&&r>d&&r<u);if(o>=0)Mr(o)};function xr(e){if(je("cameraPanel").hidden=!0,document.body.classList.toggle("quiet",!e),!e)Wn.hidden=!0}je("hide").onclick=()=>xr(!1);window.onkeydown=(e)=>{if(e.target.tagName==="SELECT"||e.target.tagName==="INPUT"&&e.key.startsWith("Arrow"))return;if(e.code==="BracketLeft")je("prevView").click();if(e.code==="BracketRight")je("nextView").click();if(e.code==="KeyE"&&!e.repeat&&_r)Ga();if(e.code=="KeyL"&&!e.repeat)je("lighting").click();if(e.code=="KeyH"&&!e.repeat)xr(document.body.classList.contains("quiet"));if(e.code=="Escape")xr(!0);if(e.code=="KeyF"&&!e.repeat)if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();if(yr[e.code]=1,e.key=="Escape")Wn.hidden=!0;if(e.code=="KeyM"&&!e.repeat)je("toggle").click()};window.onkeyup=(e)=>yr[e.code]=0;window.onblur=()=>{yr={},ui=[0,0],rn=null};je("view").onpointerdown=(e)=>{Wn.hidden=!0,je("cameraPanel").hidden=!0,rn=[e.pointerId,e.clientX,e.clientY,0],e.target.setPointerCapture(e.pointerId)};je("view").onpointermove=(e)=>{if(rn?.[0]==e.pointerId)dn-=(e.clientX-rn[1])*0.004,Wi-=(e.clientY-rn[2])*0.004,rn=[e.pointerId,e.clientX,e.clientY,rn[3]+Math.abs(e.clientX-rn[1])+Math.abs(e.clientY-rn[2])]};function gc(e){let t=je("pad").getBoundingClientRect(),n=e.clientX-t.left-61,i=e.clientY-t.top-61,s=Math.max(38,Math.hypot(n,i));ui=[n/s,-i/s],je("stick").style.transform="translate("+38*ui[0]+"px,"+-38*ui[1]+"px)"}je("pad").onpointerdown=(e)=>{Es=e.pointerId,je("pad").setPointerCapture(Es),gc(e)};je("pad").onpointermove=(e)=>{if(e.pointerId===Es)gc(e)};window.onpointerup=window.onpointercancel=(e)=>{if(e.pointerId==Es)Es=null,ui=[0,0],je("stick").style.transform="";if(e.pointerId==rn?.[0]){if(rn[3]<4)Um(e);if(rn[3]<4&&document.body.classList.contains("quiet"))xr(!0);rn=null}};var Zl=0,Hi=0;je("lighting").onclick=()=>{Hi=1-Hi,je("lighting").textContent=Hi?"☾  Lamplight":"☀  Daylight",je("lighting").setAttribute("aria-pressed",String(!!Hi))};function _c(e){let t=Math.min(0.06,(e-Zl)/1000);if(Zl=e,dr.value!==Hi)dr.value+=Vt(Hi-dr.value,-t*2,t*2),mn=!0;let n=(h)=>yr[h]||0;dn+=t*1.8*(n("ArrowLeft")-n("ArrowRight")),Wi=Vt(Wi,-1.44,1.44);let i=n("KeyW")+n("ArrowUp")-n("KeyS")-n("ArrowDown")+ui[1],s=n("KeyD")-n("KeyA")+ui[0],r=t*(n("ShiftLeft")?145:83)/Math.max(1,Math.hypot(i,s)),o=Math.ceil(r);if((i||s||rn||n("ArrowLeft")||n("ArrowRight"))&&je("locationTag").textContent)je("locationTag").textContent="";if(i||s)for(let h=0;h<o;h++)Yl(Tt+(s*Math.cos(dn)-i*Math.sin(dn))*r/o,mt),Yl(Tt,mt-(i*Math.cos(dn)+s*Math.sin(dn))*r/o);Dn=pn>108?1:pn<-60&&Tt>532&&mt>101&&(mt<285&&Tt<764||mt<636&&Tt<724)?2:0;let l=(Tt===634&&mt===458?Ts[20]:null)??Ts.slice().reverse().find(([h,d,,,,m,u,_,v])=>d==Dn&&Tt>=m&&Tt<=_&&mt>=u&&mt<=v),c=pn>3&&pn<140?"Staircase":l?.[0]||(Tt>=720&&Tt<=944&&mt>=590&&mt<657?"Back hall":mt<657?"Rear garden":"Side path");if(je("place").textContent!==c)je("place").textContent=c;if((i||s)&&ci){if(ci*=0.85,Math.abs(ci)<0.03)ci=0}if(yt.position.set(Tt,pn+ci+(Dn==2?68:72),mt),yt.rotation.set(Wi,dn,0,"YXZ"),!Wn.hidden)Bm();Xt.rotation.y+=(Vt((121-Math.hypot(Tt-766,mt-1074))/61,0,1)*1.61-Xt.rotation.y)*Math.min(1,t*10),En.scale.y+=(Vt((Math.hypot(Tt-403,mt-1074)-120)/95,0.018,1)-En.scale.y)*Math.min(1,t*10),Dm(t),ac(),requestAnimationFrame(_c)}var Ha=["Front elevation","From the patio","Sitting room fireplace","Sitting room alcove","Sitting room bay","Lounge to conservatory","Lounge from hall","Dining table","Conservatory terrace","Conservatory doors","Oven and hob","From the breakfast room","Kitchen and table","Frosted glass","Utility","Back hall","Hall through arch","Bedroom 1 bay","Bedroom 1 bed","Bedroom 1 wardrobes","Bath and shower","Bathroom mirror","Study desk","Study cupboard","Sewing table","WC","Staircase","Landing","Bedroom 2 settee","Bedroom 2 bed","Bedroom 2 window","Bedroom 3 dormer","Bedroom 3 bed","Patio paving","Rock garden","Garden table","Rear elevation","Driveway","Front lawn","From the flower beds","House and garage"],Gn=je("locations");for(let[e,t]of[["Serving hatch",[816,421,0,724,420,-0.13,62]],["Hatch from lounge",[624,470,0,724,420,-0.07,64]],["Greenhouse",[359,237,-91,354,390,-0.21,66]],["Conservatory steps",[794,235,0,794,69,-0.63,68]],["Back steps",[974,634,0,974,508,-0.76,70]],["Round window",[919,999,0,997,1025,0.155,57]],["Clothesline and steps",[925,-169,-91,810,132,0.06,75]]])Zi.push(t),Ha.push(e);for(let e=1;e<Zi.length;e++)Gn.add(new Option((e<42?String(e).padStart(2,"0")+" · ":"")+Ha[e-1],e));function br(e){if(e>0&&Zi[e])Nm(e),Gn.value=String(e),je("locationTag").textContent=e<=41?"Listing view "+e:Ha[e-1]}Gn.onchange=()=>{br(+Gn.value),Gn.blur()};je("prevView").onclick=()=>br(+Gn.value<=1?Zi.length-1:+Gn.value-1);je("nextView").onclick=()=>br(+Gn.value>=Zi.length-1?1:+Gn.value+1);je("camera").onclick=()=>{je("cameraPanel").hidden=!je("cameraPanel").hidden,Wn.hidden=!0};je("done").onclick=()=>je("cameraPanel").hidden=!0;je("exposure").oninput=(e)=>{let t=Number(e.target.value);je("evText").textContent=(t>0?"+":"")+t.toFixed(1)+" EV",Ln.ev.value=t,mn=!0};je("shafts").onchange=(e)=>{Ln.atmo.value=Number(e.target.checked),mn=!0};je("still").onclick=()=>{mn=!0,ac();let e=document.createElement("a");e.href=Nt.domElement.toDataURL("image/jpeg",0.96),e.download="101 Main Street - "+je("place").textContent+".jpg",e.click()};function Om(){let e=Number(new URLSearchParams(location.search).get("view"));if(Mr(9),e)br(e)}ym();Lm();Om();_c(performance.now());je("loading").remove();
