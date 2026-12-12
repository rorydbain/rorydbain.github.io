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
var Ja=0,$a=1,Oi=2;var zi=1000;var si=1006;var ja=1008,Ka=1009;var po=1014,sr=1015,Dn=1016;var Qa=1023;var el="srgb",tl="srgb-linear";class mi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rr=Math.PI/180,oo=180/Math.PI;function ki(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[n&63|128]+Kt[n>>8&255]+"-"+Kt[n>>16&255]+Kt[n>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Vt(e,t,n){return Math.max(t,Math.min(n,e))}function Rc(e,t){return(e%t+t)%t}function Cr(e,t,n){return(1-n)*e+n*t}function is(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function rn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,n,i,s,r,a,l,h){if(_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,l,h)}set(e,t,n,i,s,r,a,l,h){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],g=n[5],p=n[8],y=i[0],S=i[3],_=i[6],x=i[1],m=i[4],T=i[7],C=i[2],V=i[5],D=i[8];return s[0]=r*y+a*x+l*C,s[3]=r*S+a*m+l*V,s[6]=r*_+a*T+l*D,s[1]=h*y+c*x+u*C,s[4]=h*S+c*m+u*V,s[7]=h*_+c*T+u*D,s[2]=d*y+g*x+p*C,s[5]=d*S+g*m+p*V,s[8]=d*_+g*T+p*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*r*c-t*a*h-n*s*c+n*a*l+i*s*h-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=c*r-a*h,d=a*l-c*s,g=h*s-r*l,p=t*u+n*d+i*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(i*h-c*n)*y,e[2]=(a*n-i*r)*y,e[3]=d*y,e[4]=(c*t-i*l)*y,e[5]=(i*s-a*t)*y,e[6]=g*y,e[7]=(n*l-h*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*a)+r+e,-i*h,i*l,-i*(-h*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pr.makeScale(e,t)),this}rotate(e){return this.premultiply(Pr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pr.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Pr=new _t;function nl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Cc(){let e=nr("canvas");return e.style.display="block",e}var na={};function er(e){if(e in na)return;na[e]=!0,console.warn(e)}function Pc(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Ic(e){let t=e.elements;t[2]=0.5*t[2]+0.5*t[3],t[6]=0.5*t[6]+0.5*t[7],t[10]=0.5*t[10]+0.5*t[11],t[14]=0.5*t[14]+0.5*t[15]}function Lc(e){let t=e.elements;if(t[11]===-1)t[10]=-t[10]-1,t[14]=-t[14];else t[10]=-t[10],t[14]=-t[14]+1}var ia=new _t().set(0.8224621,0.177538,0,0.0331941,0.9668058,0,0.0170827,0.0723974,0.9105199),sa=new _t().set(1.2249401,-0.2249404,0,-0.0420569,1.0420571,0,-0.0196376,-0.0786361,1.0982735),ss={["srgb-linear"]:{transfer:"linear",primaries:"rec709",luminanceCoefficients:[0.2126,0.7152,0.0722],toReference:(e)=>e,fromReference:(e)=>e},["srgb"]:{transfer:"srgb",primaries:"rec709",luminanceCoefficients:[0.2126,0.7152,0.0722],toReference:(e)=>e.convertSRGBToLinear(),fromReference:(e)=>e.convertLinearToSRGB()},["display-p3-linear"]:{transfer:"linear",primaries:"p3",luminanceCoefficients:[0.2289,0.6917,0.0793],toReference:(e)=>e.applyMatrix3(sa),fromReference:(e)=>e.applyMatrix3(ia)},["display-p3"]:{transfer:"srgb",primaries:"p3",luminanceCoefficients:[0.2289,0.6917,0.0793],toReference:(e)=>e.convertSRGBToLinear().applyMatrix3(sa),fromReference:(e)=>e.applyMatrix3(ia).convertLinearToSRGB()}},Dc=new Set(["srgb-linear","display-p3-linear"]),Rt={enabled:!0,_workingColorSpace:"srgb-linear",get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Dc.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=ss[t].toReference,s=ss[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return ss[e].primaries},getTransfer:function(e){if(e==="")return"linear";return ss[e].transfer},getLuminanceCoefficients:function(e,t=this._workingColorSpace){return e.fromArray(ss[t].luminanceCoefficients)}};function Fi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ir(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Mi;class il{static getDataURL(e){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{if(Mi===void 0)Mi=nr("canvas");Mi.width=e.width,Mi.height=e.height;let n=Mi.getContext("2d");if(e instanceof ImageData)n.putImageData(e,0,0);else n.drawImage(e,0,0,e.width,e.height);t=Mi}if(t.width>2048||t.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",0.6);else return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Fi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Fi(t[n]/255)*255);else t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Uc=0;class mo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Lr(i[r].image));else s.push(Lr(i[r]))}else s=Lr(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Lr(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return il.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Nc=0;class qt extends mi{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,l=1009,h=qt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=ki(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=300;qt.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,n=0,i=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],g=l[5],p=l[9],y=l[2],S=l[6],_=l[10];if(Math.abs(c-d)<0.01&&Math.abs(u-y)<0.01&&Math.abs(p-S)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+y)<0.1&&Math.abs(p+S)<0.1&&Math.abs(h+g+_-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(h+1)/2,T=(g+1)/2,C=(_+1)/2,V=(c+d)/4,D=(u+y)/4,E=(p+S)/4;if(m>T&&m>C)if(m<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(m),i=V/n,s=D/n;else if(T>C)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=V/i,s=E/i;else if(C<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(C),n=D/s,i=E/s;return this.set(n,i,s,t),this}let x=Math.sqrt((S-p)*(S-p)+(u-y)*(u-y)+(d-c)*(d-c));if(Math.abs(x)<0.001)x=1;return this.x=(S-p)/x,this.y=(u-y)/x,this.z=(d-c)/x,this.w=Math.acos((h+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sl extends mi{constructor(e=1,t=1,n={}){super();this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);if(this.texture.source=new mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends sl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class go extends qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rl extends qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],g=s[r+1],p=s[r+2],y=s[r+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=g,e[t+2]=p,e[t+3]=y;return}if(u!==y||l!==d||h!==g||c!==p){let S=1-a,_=l*d+h*g+c*p+u*y,x=_>=0?1:-1,m=1-_*_;if(m>Number.EPSILON){let C=Math.sqrt(m),V=Math.atan2(C,_*x);S=Math.sin(S*V)/C,a=Math.sin(a*V)/C}let T=a*x;if(l=l*S+d*T,h=h*S+g*T,c=c*S+p*T,u=u*S+y*T,S===1-a){let C=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=C,h*=C,c*=C,u*=C}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=s[r],d=s[r+1],g=s[r+2],p=s[r+3];return e[t]=a*p+c*u+l*g-h*d,e[t+1]=l*p+c*d+h*u-a*g,e[t+2]=h*p+c*g+a*d-l*u,e[t+3]=c*p-a*u-l*d-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:l}=Math,h=a(n/2),c=a(i/2),u=a(s/2),d=l(n/2),g=l(i/2),p=l(s/2);switch(r){case"XYZ":this._x=d*c*u+h*g*p,this._y=h*g*u-d*c*p,this._z=h*c*p+d*g*u,this._w=h*c*u-d*g*p;break;case"YXZ":this._x=d*c*u+h*g*p,this._y=h*g*u-d*c*p,this._z=h*c*p-d*g*u,this._w=h*c*u+d*g*p;break;case"ZXY":this._x=d*c*u-h*g*p,this._y=h*g*u+d*c*p,this._z=h*c*p+d*g*u,this._w=h*c*u-d*g*p;break;case"ZYX":this._x=d*c*u-h*g*p,this._y=h*g*u+d*c*p,this._z=h*c*p-d*g*u,this._w=h*c*u+d*g*p;break;case"YZX":this._x=d*c*u+h*g*p,this._y=h*g*u+d*c*p,this._z=h*c*p-d*g*u,this._w=h*c*u-d*g*p;break;case"XZY":this._x=d*c*u-h*g*p,this._y=h*g*u-d*c*p,this._z=h*c*p+d*g*u,this._w=h*c*u+d*g*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=n+a+u;if(d>0){let g=0.5/Math.sqrt(d+1);this._w=0.25/g,this._x=(c-l)*g,this._y=(s-h)*g,this._z=(r-i)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(c-l)/g,this._x=0.25*g,this._y=(i+r)/g,this._z=(s+h)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(s-h)/g,this._x=(i+r)/g,this._y=0.25*g,this._z=(l+c)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(r-i)/g,this._x=(s+h)/g,this._y=(l+c)/g,this._z=0.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<Number.EPSILON)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:l,_z:h,_w:c}=t;return this._x=n*c+r*a+i*h-s*l,this._y=i*c+r*l+s*a-n*h,this._z=s*c+r*h+n*l-i*a,this._w=r*c-n*a-i*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-t;return this._w=g*r+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,n=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ra.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ra.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:l}=e,h=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+l*h+r*u-a*c,this.y=n+l*c+a*h-s*u,this.z=i+l*u+s*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:l}=t;return this.x=i*l-s*a,this.y=s*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dr.copy(this).projectOnVector(e),this.sub(Dr)}reflect(e){return this.sub(Dr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Dr=new j,ra=new Rn;class Gi{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,bn);else bn.fromBufferAttribute(s,r);bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ps.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ps.copy(n.boundingBox)}Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Is.subVectors(this.max,rs),bi.subVectors(e.a,rs),Si.subVectors(e.b,rs),wi.subVectors(e.c,rs),jn.subVectors(Si,bi),Kn.subVectors(wi,Si),oi.subVectors(bi,wi);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-oi.z,oi.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,oi.z,0,-oi.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-oi.y,oi.x,0];if(!Ur(t,bi,Si,wi,Is))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Ur(t,bi,Si,wi,Is))return!1;return Ls.crossVectors(jn,Kn),t=[Ls.x,Ls.y,Ls.z],Ur(t,bi,Si,wi,Is)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(bn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}var kn=[new j,new j,new j,new j,new j,new j,new j,new j],bn=new j,Ps=new Gi,bi=new j,Si=new j,wi=new j,jn=new j,Kn=new j,oi=new j,rs=new j,Is=new j,Ls=new j,ai=new j;function Ur(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ai.fromArray(e,r);let l=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),h=t.dot(ai),c=n.dot(ai),u=i.dot(ai);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>l)return!1}return!0}var Fc=new Gi,os=new j,Nr=new j;class Hi{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Fc.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Nr)),this.expandByPoint(os.copy(e.center).sub(Nr));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Gn=new j,Fr=new j,Ds=new j,Qn=new j,Br=new j,Us=new j,Or=new j;class xo{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Fr.copy(e).add(t).multiplyScalar(0.5),Ds.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(Fr);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ds),a=Qn.dot(this.direction),l=-Qn.dot(Ds),h=Qn.lengthSq(),c=Math.abs(1-r*r),u,d,g,p;if(c>0)if(u=r*l-a,d=r*a-l,p=s*c,u>=0)if(d>=-p)if(d<=p){let y=1/c;u*=y,d*=y,g=u*(u+r*d+2*a)+d*(r*u+d+2*l)+h}else d=s,u=Math.max(0,-(r*d+a)),g=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(r*d+a)),g=-u*u+d*(d+2*l)+h;else if(d<=-p)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),g=-u*u+d*(d+2*l)+h;else if(d<=p)u=0,d=Math.min(Math.max(-s,-l),s),g=d*(d+2*l)+h;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),g=-u*u+d*(d+2*l)+h;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),g=-u*u+d*(d+2*l)+h;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Fr).addScaledVector(Ds,d);return g}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,l=n+r;if(l<0)return null;if(a<0)return this.at(l,t);return this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(h>=0)n=(e.min.x-d.x)*h,i=(e.max.x-d.x)*h;else n=(e.max.x-d.x)*h,i=(e.min.x-d.x)*h;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u;else a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u;if(n>l||a>i)return null;if(a>n||n!==n)n=a;if(l<i||i!==i)i=l;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,s){Br.subVectors(t,e),Us.subVectors(n,e),Or.crossVectors(Br,Us);let r=this.direction.dot(Or),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Qn.subVectors(this.origin,e);let l=a*this.direction.dot(Us.crossVectors(Qn,Us));if(l<0)return null;let h=a*this.direction.dot(Br.cross(Qn));if(h<0)return null;if(l+h>r)return null;let c=-a*Qn.dot(Or);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,i,s,r,a,l,h,c,u,d,g,p,y,S){if(At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,l,h,c,u,d,g,p,y,S)}set(e,t,n,i,s,r,a,l,h,c,u,d,g,p,y,S){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=l,_[2]=h,_[6]=c,_[10]=u,_[14]=d,_[3]=g,_[7]=p,_[11]=y,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ti.setFromMatrixColumn(e,0).length(),s=1/Ti.setFromMatrixColumn(e,1).length(),r=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=r*c,g=r*u,p=a*c,y=a*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=g+p*h,t[5]=d-y*h,t[9]=-a*l,t[2]=y-d*h,t[6]=p+g*h,t[10]=r*l}else if(e.order==="YXZ"){let d=l*c,g=l*u,p=h*c,y=h*u;t[0]=d+y*a,t[4]=p*a-g,t[8]=r*h,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=g*a-p,t[6]=y+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*c,g=l*u,p=h*c,y=h*u;t[0]=d-y*a,t[4]=-r*u,t[8]=p+g*a,t[1]=g+p*a,t[5]=r*c,t[9]=y-d*a,t[2]=-r*h,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*c,g=r*u,p=a*c,y=a*u;t[0]=l*c,t[4]=p*h-g,t[8]=d*h+y,t[1]=l*u,t[5]=y*h+d,t[9]=g*h-p,t[2]=-h,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,g=r*h,p=a*l,y=a*h;t[0]=l*c,t[4]=y-d*u,t[8]=p*u+g,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-h*c,t[6]=g*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=r*l,g=r*h,p=a*l,y=a*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+y,t[5]=r*c,t[9]=g*u-p,t[2]=p*u-g,t[6]=a*c,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bc,e,Oc)}lookAt(e,t,n){let i=this.elements;if(hn.subVectors(e,t),hn.lengthSq()===0)hn.z=1;if(hn.normalize(),ei.crossVectors(n,hn),ei.lengthSq()===0){if(Math.abs(n.z)===1)hn.x+=0.0001;else hn.z+=0.0001;hn.normalize(),ei.crossVectors(n,hn)}return ei.normalize(),Ns.crossVectors(hn,ei),i[0]=ei.x,i[4]=Ns.x,i[8]=hn.x,i[1]=ei.y,i[5]=Ns.y,i[9]=hn.y,i[2]=ei.z,i[6]=Ns.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],g=n[13],p=n[2],y=n[6],S=n[10],_=n[14],x=n[3],m=n[7],T=n[11],C=n[15],V=i[0],D=i[4],E=i[8],q=i[12],Q=i[1],M=i[5],R=i[9],K=i[13],oe=i[2],ue=i[6],me=i[10],he=i[14],Ie=i[3],ce=i[7],Oe=i[11],Ve=i[15];return s[0]=r*V+a*Q+l*oe+h*Ie,s[4]=r*D+a*M+l*ue+h*ce,s[8]=r*E+a*R+l*me+h*Oe,s[12]=r*q+a*K+l*he+h*Ve,s[1]=c*V+u*Q+d*oe+g*Ie,s[5]=c*D+u*M+d*ue+g*ce,s[9]=c*E+u*R+d*me+g*Oe,s[13]=c*q+u*K+d*he+g*Ve,s[2]=p*V+y*Q+S*oe+_*Ie,s[6]=p*D+y*M+S*ue+_*ce,s[10]=p*E+y*R+S*me+_*Oe,s[14]=p*q+y*K+S*he+_*Ve,s[3]=x*V+m*Q+T*oe+C*Ie,s[7]=x*D+m*M+T*ue+C*ce,s[11]=x*E+m*R+T*me+C*Oe,s[15]=x*q+m*K+T*he+C*Ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],g=e[14],p=e[3],y=e[7],S=e[11],_=e[15];return p*(+s*l*u-i*h*u-s*a*d+n*h*d+i*a*g-n*l*g)+y*(+t*l*g-t*h*d+s*r*d-i*r*g+i*h*c-s*l*c)+S*(+t*h*u-t*a*g-s*r*u+n*r*g+s*a*c-n*h*c)+_*(-i*a*c-t*l*u+t*a*d+i*r*u-n*r*d+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],g=e[11],p=e[12],y=e[13],S=e[14],_=e[15],x=u*S*h-y*d*h+y*l*g-a*S*g-u*l*_+a*d*_,m=p*d*h-c*S*h-p*l*g+r*S*g+c*l*_-r*d*_,T=c*y*h-p*u*h+p*a*g-r*y*g-c*a*_+r*u*_,C=p*u*l-c*y*l-p*a*d+r*y*d+c*a*S-r*u*S,V=t*x+n*m+i*T+s*C;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/V;return e[0]=x*D,e[1]=(y*d*s-u*S*s-y*i*g+n*S*g+u*i*_-n*d*_)*D,e[2]=(a*S*s-y*l*s+y*i*h-n*S*h-a*i*_+n*l*_)*D,e[3]=(u*l*s-a*d*s-u*i*h+n*d*h+a*i*g-n*l*g)*D,e[4]=m*D,e[5]=(c*S*s-p*d*s+p*i*g-t*S*g-c*i*_+t*d*_)*D,e[6]=(p*l*s-r*S*s-p*i*h+t*S*h+r*i*_-t*l*_)*D,e[7]=(r*d*s-c*l*s+c*i*h-t*d*h-r*i*g+t*l*g)*D,e[8]=T*D,e[9]=(p*u*s-c*y*s-p*n*g+t*y*g+c*n*_-t*u*_)*D,e[10]=(r*y*s-p*a*s+p*n*h-t*y*h-r*n*_+t*a*_)*D,e[11]=(c*a*s-r*u*s-c*n*h+t*u*h+r*n*g-t*a*g)*D,e[12]=C*D,e[13]=(c*y*i-p*u*i+p*n*d-t*y*d-c*n*S+t*u*S)*D,e[14]=(p*a*i-r*y*i-p*n*l+t*y*l+r*n*S-t*a*S)*D,e[15]=(r*u*i-c*a*i+c*n*l-t*u*l-r*n*d+t*a*d)*D,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:l}=e,h=s*r,c=s*a;return this.set(h*r+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*r,0,h*l-i*a,c*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:l}=t,h=s+s,c=r+r,u=a+a,d=s*h,g=s*c,p=s*u,y=r*c,S=r*u,_=a*u,x=l*h,m=l*c,T=l*u,{x:C,y:V,z:D}=n;return i[0]=(1-(y+_))*C,i[1]=(g+T)*C,i[2]=(p-m)*C,i[3]=0,i[4]=(g-T)*V,i[5]=(1-(d+_))*V,i[6]=(S+x)*V,i[7]=0,i[8]=(p+m)*D,i[9]=(S-x)*D,i[10]=(1-(d+y))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ti.set(i[0],i[1],i[2]).length(),r=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let h=1/s,c=1/r,u=1/a;return Sn.elements[0]*=h,Sn.elements[1]*=h,Sn.elements[2]*=h,Sn.elements[4]*=c,Sn.elements[5]*=c,Sn.elements[6]*=c,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000){let l=this.elements,h=2*s/(t-e),c=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),g,p;if(a===2000)g=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000){let l=this.elements,h=1/(t-e),c=1/(n-i),u=1/(r-s),d=(t+e)*h,g=(n+i)*c,p,y;if(a===2000)p=(r+s)*u,y=-2*u;else if(a===2001)p=s*u,y=-1*u;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ti=new j,Sn=new At,Bc=new j(0,0,0),Oc=new j(1,1,1),ei=new j,Ns=new j,hn=new j,oa=new At,aa=new Rn;class En{constructor(e=0,t=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],g=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,g),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,h),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Vt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,g),this._z=Math.atan2(l,h);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,g),this._z=Math.atan2(-r,h);else this._y=0,this._z=Math.atan2(l,s);break;case"ZYX":if(this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,g),this._z=Math.atan2(l,s);else this._x=0,this._z=Math.atan2(-r,h);break;case"YZX":if(this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,g);break;case"XZY":if(this._z=Math.asin(-Vt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,h),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,g),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return oa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return aa.setFromEuler(this),this.setFromQuaternion(aa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class rr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var zc=0,la=new j,Ai=new Rn,Hn=new At,Fs=new j,as=new j,kc=new j,Gc=new Rn,ca=new j(1,0,0),ha=new j(0,1,0),ua=new j(0,0,1),fa={type:"added"},Hc={type:"removed"},Ei={type:"childadded",child:null},zr={type:"childremoved",child:null};class fn extends mi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();let e=new j,t=new En,n=new Rn,i=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new _t}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(ca,e)}rotateY(e){return this.rotateOnAxis(ha,e)}rotateZ(e){return this.rotateOnAxis(ua,e)}translateOnAxis(e,t){return la.copy(e).applyQuaternion(this.quaternion),this.position.add(la.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ca,e)}translateY(e){return this.translateOnAxis(ha,e)}translateZ(e){return this.translateOnAxis(ua,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Fs.copy(e);else Fs.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Hn.lookAt(as,Fs,this.up);else Hn.lookAt(Fs,as,this.up);if(this.quaternion.setFromRotationMatrix(Hn),i)Hn.extractRotation(i.matrixWorld),Ai.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ai.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fa),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hc),zr.child=e,this.dispatchEvent(zr),zr.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fa),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Gc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((a)=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius};if(this.boundingBox!==null)i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}}function s(a,l){if(a[l.uuid]===void 0)a[l.uuid]=l.toJSON(e);return l.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),h=r(e.textures),c=r(e.images),u=r(e.shapes),d=r(e.skeletons),g=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(l.length>0)n.materials=l;if(h.length>0)n.textures=h;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(g.length>0)n.animations=g;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}fn.DEFAULT_UP=new j(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new j,Wn=new j,kr=new j,Vn=new j,Ri=new j,Ci=new j,da=new j,Gr=new j,Hr=new j,Wr=new j,Vr=new Ut,Xr=new Ut,qr=new Ut;class Tn{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){wn.subVectors(i,t),Wn.subVectors(n,t),kr.subVectors(e,t);let r=wn.dot(wn),a=wn.dot(Wn),l=wn.dot(kr),h=Wn.dot(Wn),c=Wn.dot(kr),u=r*h-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,g=(h*l-a*c)*d,p=(r*c-a*l)*d;return s.set(1-g-p,p,g)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Vn)===null)return!1;return Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,i,s,r,a,l){if(this.getBarycoord(e,t,n,i,Vn)===null){if(l.x=0,l.y=0,"z"in l)l.z=0;if("w"in l)l.w=0;return null}return l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(r,Vn.y),l.addScaledVector(a,Vn.z),l}static getInterpolatedAttribute(e,t,n,i,s,r){return Vr.setScalar(0),Xr.setScalar(0),qr.setScalar(0),Vr.fromBufferAttribute(e,t),Xr.fromBufferAttribute(e,n),qr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Vr,s.x),r.addScaledVector(Xr,s.y),r.addScaledVector(qr,s.z),r}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),Wn.subVectors(e,t),wn.cross(Wn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),wn.cross(Wn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ri.subVectors(i,n),Ci.subVectors(s,n),Gr.subVectors(e,n);let l=Ri.dot(Gr),h=Ci.dot(Gr);if(l<=0&&h<=0)return t.copy(n);Hr.subVectors(e,i);let c=Ri.dot(Hr),u=Ci.dot(Hr);if(c>=0&&u<=c)return t.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(n).addScaledVector(Ri,r);Wr.subVectors(e,s);let g=Ri.dot(Wr),p=Ci.dot(Wr);if(p>=0&&g<=p)return t.copy(s);let y=g*h-l*p;if(y<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(n).addScaledVector(Ci,a);let S=c*p-g*u;if(S<=0&&u-c>=0&&g-p>=0)return da.subVectors(s,i),a=(u-c)/(u-c+(g-p)),t.copy(i).addScaledVector(da,a);let _=1/(S+y+d);return r=y*_,a=d*_,t.copy(n).addScaledVector(Ri,r).addScaledVector(Ci,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Yr(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class yt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Rt.workingColorSpace){if(e=Rc(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Yr(r,s,e+0.3333333333333333),this.g=Yr(r,s,e),this.b=Yr(r,s,e-0.3333333333333333)}return Rt.toWorkingColorSpace(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ol[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Rt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Vt(Qt.r*255,0,255))*65536+Math.round(Vt(Qt.g*255,0,255))*256+Math.round(Vt(Qt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(Qt.copy(this),t);let{r:n,g:i,b:s}=Qt,r=Math.max(n,i,s),a=Math.min(n,i,s),l,h,c=(a+r)/2;if(a===r)l=0,h=0;else{let u=r-a;switch(h=c<=0.5?u/(r+a):u/(2-r-a),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e="srgb"){Rt.fromWorkingColorSpace(Qt.copy(this),e);let{r:t,g:n,b:i}=Qt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Bs);let n=Cr(ti.h,Bs.h,t),i=Cr(ti.s,Bs.s,t),s=Cr(ti.l,Bs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Qt=new yt;yt.NAMES=ol;var Wc=0;class gs extends mi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _o extends gs{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var qn=Vc();function Vc(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let c=h-127;if(c<-27)i[h]=0,i[h|256]=32768,s[h]=24,s[h|256]=24;else if(c<-14)i[h]=1024>>-c-14,i[h|256]=1024>>-c-14|32768,s[h]=-c-1,s[h|256]=-c-1;else if(c<=15)i[h]=c+15<<10,i[h|256]=c+15<<10|32768,s[h]=13,s[h|256]=13;else if(c<128)i[h]=31744,i[h|256]=64512,s[h]=24,s[h|256]=24;else i[h]=31744,i[h|256]=64512,s[h]=13,s[h|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let c=h<<13,u=0;while((c&8388608)===0)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[h]=c|u}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)a[h]=h<<23;a[31]=1199570944,a[32]=2147483648;for(let h=33;h<63;++h)a[h]=2147483648+(h-32<<23);a[63]=3347054592;for(let h=1;h<64;++h)if(h!==32)l[h]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Xc(e){if(Math.abs(e)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");e=Vt(e,-65504,65504),qn.floatView[0]=e;let t=qn.uint32View[0],n=t>>23&511;return qn.baseTable[n]+((t&8388607)>>qn.shiftTable[n])}function qc(e){let t=e>>10;return qn.uint32View[0]=qn.mantissaTable[qn.offsetTable[t]+(e&1023)]+qn.exponentTable[t],qn.floatView[0]}var xs={toHalfFloat:Xc,fromHalfFloat:qc},Ot=new j,Os=new Pe;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Os.fromBufferAttribute(this,t),Os.applyMatrix3(e),this.setXY(t,Os.x,Os.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=is(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=rn(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=is(t,this.array);return t}setX(e,t){if(this.normalized)t=rn(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=is(t,this.array);return t}setY(e,t){if(this.normalized)t=rn(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=is(t,this.array);return t}setZ(e,t){if(this.normalized)t=rn(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=is(t,this.array);return t}setW(e,t){if(this.normalized)t=rn(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=rn(t,this.array),n=rn(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=rn(t,this.array),n=rn(n,this.array),i=rn(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=rn(t,this.array),n=rn(n,this.array),i=rn(i,this.array),s=rn(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class vo extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yo extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Yc=0,xn=new At,Zr=new fn,Pi=new j,un=new Gi,ls=new Gi,Wt=new j;class Nt extends mi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((nl(e))?yo:vo)(e,1);else this.index=e;return this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new _t().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Zr.lookAt(e),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ut(t,3)),this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(un.setFromBufferAttribute(s),this.morphTargetsRelative)Wt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Wt);else this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Hi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(ls.setFromBufferAttribute(a),this.morphTargetsRelative)Wt.addVectors(un.min,ls.min),un.expandByPoint(Wt),Wt.addVectors(un.max,ls.max),un.expandByPoint(Wt);else un.expandByPoint(ls.min),un.expandByPoint(ls.max)}un.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Wt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++){if(Wt.fromBufferAttribute(a,h),l)Pi.fromBufferAttribute(e,h),Wt.add(Pi);i=Math.max(i,n.distanceToSquared(Wt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new j,l[E]=new j;let h=new j,c=new j,u=new j,d=new Pe,g=new Pe,p=new Pe,y=new j,S=new j;function _(E,q,Q){h.fromBufferAttribute(n,E),c.fromBufferAttribute(n,q),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,q),p.fromBufferAttribute(s,Q),c.sub(h),u.sub(h),g.sub(d),p.sub(d);let M=1/(g.x*p.y-p.x*g.y);if(!isFinite(M))return;y.copy(c).multiplyScalar(p.y).addScaledVector(u,-g.y).multiplyScalar(M),S.copy(u).multiplyScalar(g.x).addScaledVector(c,-p.x).multiplyScalar(M),a[E].add(y),a[q].add(y),a[Q].add(y),l[E].add(S),l[q].add(S),l[Q].add(S)}let x=this.groups;if(x.length===0)x=[{start:0,count:e.count}];for(let E=0,q=x.length;E<q;++E){let Q=x[E],{start:M,count:R}=Q;for(let K=M,oe=M+R;K<oe;K+=3)_(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let m=new j,T=new j,C=new j,V=new j;function D(E){C.fromBufferAttribute(i,E),V.copy(C);let q=a[E];m.copy(q),m.sub(C.multiplyScalar(C.dot(q))).normalize(),T.crossVectors(V,q);let M=T.dot(l[E])<0?-1:1;r.setXYZW(E,m.x,m.y,m.z,M)}for(let E=0,q=x.length;E<q;++E){let Q=x[E],{start:M,count:R}=Q;for(let K=M,oe=M+R;K<oe;K+=3)D(e.getX(K+0)),D(e.getX(K+1)),D(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let i=new j,s=new j,r=new j,a=new j,l=new j,h=new j,c=new j,u=new j;if(e)for(let d=0,g=e.count;d<g;d+=3){let p=e.getX(d+0),y=e.getX(d+1),S=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),a.add(c),l.add(c),h.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(S,h.x,h.y,h.z)}else for(let d=0,g=t.count;d<g;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let{array:h,itemSize:c,normalized:u}=a,d=new h.constructor(l.length*c),g=0,p=0;for(let y=0,S=l.length;y<S;y++){if(a.isInterleavedBufferAttribute)g=l[y]*a.data.stride+a.offset;else g=l[y]*c;for(let _=0;_<c;_++)d[p++]=h[g++]}return new Zt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Nt,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=e(l,n);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let l=[],h=s[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],g=e(d,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let h=r[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let l=this.parameters;for(let h in l)if(l[h]!==void 0)e[h]=l[h];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let g=h[u];c.push(g.toJSON(e.data))}if(c.length>0)i[l]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere={center:a.center.toArray(),radius:a.radius};return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone(t));let i=e.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(t))}let s=e.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,g=u.length;d<g;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,c=r.length;h<c;h++){let u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let l=e.boundingSphere;if(l!==null)this.boundingSphere=l.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var pa=new At,li=new xo,zs=new Hi,ma=new j,ks=new j,Gs=new j,Hs=new j,Jr=new j,Ws=new j,ga=new j,Vs=new j;class Xt extends fn{constructor(e=new Nt,t=new _o){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ws.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=a[l],u=s[l];if(c===0)continue;if(Jr.fromBufferAttribute(u,e),r)Ws.addScaledVector(Jr,c);else Ws.addScaledVector(Jr.sub(t),c)}t.add(Ws)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(zs.copy(n.boundingSphere),zs.applyMatrix4(s),li.copy(e.ray).recast(e.near),zs.containsPoint(li.origin)===!1){if(li.intersectSphere(zs,ma)===null)return;if(li.origin.distanceToSquared(ma)>(e.far-e.near)**2)return}if(pa.copy(s).invert(),li.copy(e.ray).applyMatrix4(pa),n.boundingBox!==null){if(li.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,li)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:g}=s;if(a!==null)if(Array.isArray(r))for(let p=0,y=d.length;p<y;p++){let S=d[p],_=r[S.materialIndex],x=Math.max(S.start,g.start),m=Math.min(a.count,Math.min(S.start+S.count,g.start+g.count));for(let T=x,C=m;T<C;T+=3){let V=a.getX(T),D=a.getX(T+1),E=a.getX(T+2);if(i=Xs(this,_,e,n,h,c,u,V,D,E),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let p=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let S=p,_=y;S<_;S+=3){let x=a.getX(S),m=a.getX(S+1),T=a.getX(S+2);if(i=Xs(this,r,e,n,h,c,u,x,m,T),i)i.faceIndex=Math.floor(S/3),t.push(i)}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,y=d.length;p<y;p++){let S=d[p],_=r[S.materialIndex],x=Math.max(S.start,g.start),m=Math.min(l.count,Math.min(S.start+S.count,g.start+g.count));for(let T=x,C=m;T<C;T+=3){let V=T,D=T+1,E=T+2;if(i=Xs(this,_,e,n,h,c,u,V,D,E),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=S.materialIndex,t.push(i)}}else{let p=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let S=p,_=y;S<_;S+=3){let x=S,m=S+1,T=S+2;if(i=Xs(this,r,e,n,h,c,u,x,m,T),i)i.faceIndex=Math.floor(S/3),t.push(i)}}}}function Zc(e,t,n,i,s,r,a,l){let h;if(t.side===1)h=i.intersectTriangle(a,r,s,!0,l);else h=i.intersectTriangle(s,r,a,t.side===0,l);if(h===null)return null;Vs.copy(l),Vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Vs);if(c<n.near||c>n.far)return null;return{distance:c,point:Vs.clone(),object:e}}function Xs(e,t,n,i,s,r,a,l,h,c){e.getVertexPosition(l,ks),e.getVertexPosition(h,Gs),e.getVertexPosition(c,Hs);let u=Zc(e,t,n,i,ks,Gs,Hs,ga);if(u){let d=new j;if(Tn.getBarycoord(ga,ks,Gs,Hs,d),s)u.uv=Tn.getInterpolatedAttribute(s,l,h,c,d,new Pe);if(r)u.uv1=Tn.getInterpolatedAttribute(r,l,h,c,d,new Pe);if(a){if(u.normal=Tn.getInterpolatedAttribute(a,l,h,c,d,new j),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let g={a:l,b:h,c,normal:new j,materialIndex:0};Tn.getNormal(ks,Gs,Hs,g.normal),u.face=g,u.barycoord=d}return u}class dn extends Nt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],h=[],c=[],u=[],d=0,g=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2));function p(y,S,_,x,m,T,C,V,D,E,q){let Q=T/D,M=C/E,R=T/2,K=C/2,oe=V/2,ue=D+1,me=E+1,he=0,Ie=0,ce=new j;for(let Oe=0;Oe<me;Oe++){let Ve=Oe*M-K;for(let ze=0;ze<ue;ze++){let at=ze*Q-R;ce[y]=at*x,ce[S]=Ve*m,ce[_]=oe,h.push(ce.x,ce.y,ce.z),ce[y]=0,ce[S]=0,ce[_]=V>0?1:-1,c.push(ce.x,ce.y,ce.z),u.push(ze/D),u.push(1-Oe/E),he+=1}}for(let Oe=0;Oe<E;Oe++)for(let Ve=0;Ve<D;Ve++){let ze=d+Ve+ue*Oe,at=d+Ve+ue*(Oe+1),Me=d+(Ve+1)+ue*(Oe+1),Fe=d+(Ve+1)+ue*Oe;l.push(ze,at,Fe),l.push(at,Me,Fe),Ie+=6}a.addGroup(g,Ie,q),g+=Ie,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function sn(e){let t={};for(let n=0;n<e.length;n++){let i=Bi(e[n]);for(let s in i)t[s]=i[s]}return t}function Jc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function al(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return Rt.workingColorSpace}var Mo={clone:Bi,merge:sn},$c=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends gs{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$c,this.fragmentShader=jc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Jc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class bo extends fn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=2000}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ni=new j,xa=new Pe,_a=new Pe;class en extends bo{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Rr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,xa,_a),t.subVectors(_a,xa)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:l,fullHeight:h}=r;s+=r.offsetX*i/l,t-=r.offsetY*n/h,i*=r.width/l,n*=r.height/h}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Ii=-90,Li=1;class ll extends fn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(Ii,Li,e,t);i.layers=this.layers,this.add(i);let s=new en(Ii,Li,e,t);s.layers=this.layers,this.add(s);let r=new en(Ii,Li,e,t);r.layers=this.layers,this.add(r);let a=new en(Ii,Li,e,t);a.layers=this.layers,this.add(a);let l=new en(Ii,Li,e,t);l.layers=this.layers,this.add(l);let h=new en(Ii,Li,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,l]=t;for(let h of t)this.remove(h);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,d,g),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class So extends qt{constructor(e,t,n,i,s,r,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:301;super(e,t,n,i,s,r,a,l,h,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cl extends on{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new So(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dn(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Xt(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new ll(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var $r=new j,Kc=new j,Qc=new _t;class _n{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$r.subVectors(n,t).cross(Kc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($r),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qc.getNormalMatrix(e),i=this.coplanarPoint($r).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ci=new Hi,qs=new j;class _s{constructor(e=new _n,t=new _n,n=new _n,i=new _n,s=new _n,r=new _n){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000){let n=this.planes,i=e.elements,s=i[0],r=i[1],a=i[2],l=i[3],h=i[4],c=i[5],u=i[6],d=i[7],g=i[8],p=i[9],y=i[10],S=i[11],_=i[12],x=i[13],m=i[14],T=i[15];if(n[0].setComponents(l-s,d-h,S-g,T-_).normalize(),n[1].setComponents(l+s,d+h,S+g,T+_).normalize(),n[2].setComponents(l+r,d+c,S+p,T+x).normalize(),n[3].setComponents(l-r,d-c,S-p,T-x).normalize(),n[4].setComponents(l-a,d-u,S-y,T-m).normalize(),t===2000)n[5].setComponents(l+a,d+u,S+y,T+m).normalize();else if(t===2001)n[5].setComponents(a,u,y,m).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=0.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qs.x=i.normal.x>0?e.max.x:e.min.x,qs.y=i.normal.y>0?e.max.y:e.min.y,qs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hl(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function eh(e){let t=new WeakMap;function n(l,h){let{array:c,usage:u}=l,d=c.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(c instanceof Uint16Array)if(l.isFloat16BufferAttribute)p=e.HALF_FLOAT;else p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,c){let{array:u,updateRanges:d}=h;if(e.bindBuffer(c,l),d.length===0)e.bufferSubData(c,0,u);else{d.sort((p,y)=>p.start-y.start);let g=0;for(let p=1;p<d.length;p++){let y=d[g],S=d[p];if(S.start<=y.start+y.count+1)y.count=Math.max(y.count,S.start+S.count-y.start);else++g,d[g]=S}d.length=g+1;for(let p=0,y=d.length;p<y;p++){let S=d[p];e.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;let h=t.get(l);if(h)e.deleteBuffer(h.buffer),t.delete(l)}function a(l,h){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,n(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:a}}class Bt extends Nt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,u=e/a,d=t/l,g=[],p=[],y=[],S=[];for(let _=0;_<c;_++){let x=_*d-r;for(let m=0;m<h;m++){let T=m*u-s;p.push(T,-x,0),y.push(0,0,1),S.push(m/a),S.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<a;x++){let m=x+h*_,T=x+h*(_+1),C=x+1+h*(_+1),V=x+1+h*_;g.push(m,T,V),g.push(T,C,V)}this.setIndex(g),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.widthSegments,e.heightSegments)}}var th=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nh=`#ifdef USE_ALPHAHASH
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
#endif`,ih=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ah=`#ifdef USE_AOMAP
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
#endif`,lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ch=`#ifdef USE_BATCHING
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
#endif`,hh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ph=`#ifdef USE_IRIDESCENCE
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
#endif`,mh=`#ifdef USE_BUMPMAP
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
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wh=`#define PI 3.141592653589793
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
} // validated`,Th=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ah=`vec3 transformedNormal = objectNormal;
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
#endif`,Eh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ch=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ph=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ih="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lh=`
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
}`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Nh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bh=`#ifdef USE_ENVMAP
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
#endif`,Oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hh=`#ifdef USE_GRADIENTMAP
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
}`,Wh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qh=`uniform bool receiveShadow;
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
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kh=`PhysicalMaterial material;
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
#endif`,Qh=`struct PhysicalMaterial {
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
}`,eu=`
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
#endif`,tu=`#if defined( RE_IndirectDiffuse )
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
#endif`;var nu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,su=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ru=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ou=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );

	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hu=`#if defined( USE_POINTS_UV )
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
#endif`,uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gu=`#ifdef USE_MORPHTARGETS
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
#endif`,xu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_u=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Su=`#ifdef USE_NORMALMAP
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
#endif`,wu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ru=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Du=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zu=`float getShadowMask() {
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
}`,ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gu=`#ifdef USE_SKINNING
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
#endif`,Hu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wu=`#ifdef USE_SKINNING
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
#endif`,Vu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zu=`#ifdef USE_TRANSMISSION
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
#endif`,Ju=`#ifdef USE_TRANSMISSION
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
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tf=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,of=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`#include <common>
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
}`,lf=`#if DEPTH_PACKING == 3200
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
}`,cf=`#define DISTANCE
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
}`,hf=`#define DISTANCE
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`uniform float scale;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 diffuse;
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
}`,xf=`#define LAMBERT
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
}`,_f=`#define LAMBERT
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
}`,vf=`#define MATCAP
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
}`,yf=`#define MATCAP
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
}`,Mf=`#define NORMAL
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
}`,bf=`#define NORMAL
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
}`,Sf=`#define PHONG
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
}`,wf=`#define PHONG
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
}`,Tf=`#define STANDARD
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
}`,Af=`#define STANDARD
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
}`,Ef=`#define TOON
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
}`,Rf=`#define TOON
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
}`,Cf=`uniform float size;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Lf=`uniform vec3 color;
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
}`,Df=`uniform float rotation;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:th,alphahash_pars_fragment:nh,alphamap_fragment:ih,alphamap_pars_fragment:sh,alphatest_fragment:rh,alphatest_pars_fragment:oh,aomap_fragment:ah,aomap_pars_fragment:lh,batching_pars_vertex:ch,batching_vertex:hh,begin_vertex:uh,beginnormal_vertex:fh,bsdfs:dh,iridescence_fragment:ph,bumpmap_pars_fragment:mh,clipping_planes_fragment:gh,clipping_planes_pars_fragment:xh,clipping_planes_pars_vertex:_h,clipping_planes_vertex:vh,color_fragment:yh,color_pars_fragment:Mh,color_pars_vertex:bh,color_vertex:Sh,common:wh,cube_uv_reflection_fragment:Th,defaultnormal_vertex:Ah,displacementmap_pars_vertex:Eh,displacementmap_vertex:Rh,emissivemap_fragment:Ch,emissivemap_pars_fragment:Ph,colorspace_fragment:Ih,colorspace_pars_fragment:Lh,envmap_fragment:Dh,envmap_common_pars_fragment:Uh,envmap_pars_fragment:Nh,envmap_pars_vertex:Fh,envmap_physical_pars_fragment:Yh,envmap_vertex:Bh,fog_vertex:Oh,fog_pars_vertex:zh,fog_fragment:kh,fog_pars_fragment:Gh,gradientmap_pars_fragment:Hh,lightmap_pars_fragment:Wh,lights_lambert_fragment:Vh,lights_lambert_pars_fragment:Xh,lights_pars_begin:qh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Jh,lights_phong_fragment:$h,lights_phong_pars_fragment:jh,lights_physical_fragment:Kh,lights_physical_pars_fragment:Qh,lights_fragment_begin:eu,lights_fragment_maps:tu,lights_fragment_end:nu,logdepthbuf_fragment:iu,logdepthbuf_pars_fragment:su,logdepthbuf_pars_vertex:ru,logdepthbuf_vertex:ou,map_fragment:au,map_pars_fragment:lu,map_particle_fragment:cu,map_particle_pars_fragment:hu,metalnessmap_fragment:uu,metalnessmap_pars_fragment:fu,morphinstance_vertex:du,morphcolor_vertex:pu,morphnormal_vertex:mu,morphtarget_pars_vertex:gu,morphtarget_vertex:xu,normal_fragment_begin:_u,normal_fragment_maps:vu,normal_pars_fragment:yu,normal_pars_vertex:Mu,normal_vertex:bu,normalmap_pars_fragment:Su,clearcoat_normal_fragment_begin:wu,clearcoat_normal_fragment_maps:Tu,clearcoat_pars_fragment:Au,iridescence_pars_fragment:Eu,opaque_fragment:Ru,packing:Cu,premultiplied_alpha_fragment:Pu,project_vertex:Iu,dithering_fragment:Lu,dithering_pars_fragment:Du,roughnessmap_fragment:Uu,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:Fu,shadowmap_pars_vertex:Bu,shadowmap_vertex:Ou,shadowmask_pars_fragment:zu,skinbase_vertex:ku,skinning_pars_vertex:Gu,skinning_vertex:Hu,skinnormal_vertex:Wu,specularmap_fragment:Vu,specularmap_pars_fragment:Xu,tonemapping_fragment:qu,tonemapping_pars_fragment:Yu,transmission_fragment:Zu,transmission_pars_fragment:Ju,uv_pars_fragment:$u,uv_pars_vertex:ju,uv_vertex:Ku,worldpos_vertex:Qu,background_vert:ef,background_frag:tf,backgroundCube_vert:nf,backgroundCube_frag:sf,cube_vert:rf,cube_frag:of,depth_vert:af,depth_frag:lf,distanceRGBA_vert:cf,distanceRGBA_frag:hf,equirect_vert:uf,equirect_frag:ff,linedashed_vert:df,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:xf,meshlambert_frag:_f,meshmatcap_vert:vf,meshmatcap_frag:yf,meshnormal_vert:Mf,meshnormal_frag:bf,meshphong_vert:Sf,meshphong_frag:wf,meshphysical_vert:Tf,meshphysical_frag:Af,meshtoon_vert:Ef,meshtoon_frag:Rf,points_vert:Cf,points_frag:Pf,shadow_vert:If,shadow_frag:Lf,sprite_vert:Df,sprite_frag:Uf},qe={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Pe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ln={basic:{uniforms:sn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:sn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new yt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:sn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:sn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:sn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new yt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:sn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:sn([qe.points,qe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:sn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:sn([qe.common,qe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:sn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:sn([qe.sprite,qe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:sn([qe.common,qe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:sn([qe.lights,qe.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ln.physical={uniforms:sn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Ys={r:0,b:0,g:0},hi=new En,Nf=new At;function Ff(e,t,n,i,s,r,a){let l=new yt(0),h=r===!0?0:1,c,u,d=null,g=0,p=null;function y(m){let T=m.isScene===!0?m.background:null;if(T&&T.isTexture)T=(m.backgroundBlurriness>0?n:t).get(T);return T}function S(m){let T=!1,C=y(m);if(C===null)x(l,h);else if(C&&C.isColor)x(C,1),T=!0;let V=e.xr.getEnvironmentBlendMode();if(V==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(V==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function _(m,T){let C=y(T);if(C&&(C.isCubeTexture||C.mapping===306)){if(u===void 0)u=new Xt(new dn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Bi(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(V,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u);if(hi.copy(T.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1)hi.y*=-1,hi.z*=-1;if(u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Nf.makeRotationFromEuler(hi)),u.material.toneMapped=Rt.getTransfer(C.colorSpace)!=="srgb",d!==C||g!==C.version||p!==e.toneMapping)u.material.needsUpdate=!0,d=C,g=C.version,p=e.toneMapping;u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)}else if(C&&C.isTexture){if(c===void 0)c=new Xt(new Bt(2,2),new tn({name:"BackgroundMaterial",uniforms:Bi(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(C.colorSpace)!=="srgb",C.matrixAutoUpdate===!0)C.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(C.matrix),d!==C||g!==C.version||p!==e.toneMapping)c.material.needsUpdate=!0,d=C,g=C.version,p=e.toneMapping;c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)}}function x(m,T){m.getRGB(Ys,al(e)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,T,a)}return{getClearColor:function(){return l},setClearColor:function(m,T=1){l.set(m),h=T,x(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,x(l,h)},render:S,addToRenderList:_}}function Bf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,a=!1;function l(M,R,K,oe,ue){let me=!1,he=d(oe,K,R);if(r!==he)r=he,c(r.object);if(me=p(M,oe,K,ue),me)y(M,oe,K,ue);if(ue!==null)t.update(ue,e.ELEMENT_ARRAY_BUFFER);if(me||a){if(a=!1,C(M,R,K,oe),ue!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(ue).buffer)}}function h(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function u(M){return e.deleteVertexArray(M)}function d(M,R,K){let oe=K.wireframe===!0,ue=i[M.id];if(ue===void 0)ue={},i[M.id]=ue;let me=ue[R.id];if(me===void 0)me={},ue[R.id]=me;let he=me[oe];if(he===void 0)he=g(h()),me[oe]=he;return he}function g(M){let R=[],K=[],oe=[];for(let ue=0;ue<n;ue++)R[ue]=0,K[ue]=0,oe[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:K,attributeDivisors:oe,object:M,attributes:{},index:null}}function p(M,R,K,oe){let ue=r.attributes,me=R.attributes,he=0,Ie=K.getAttributes();for(let ce in Ie)if(Ie[ce].location>=0){let Ve=ue[ce],ze=me[ce];if(ze===void 0){if(ce==="instanceMatrix"&&M.instanceMatrix)ze=M.instanceMatrix;if(ce==="instanceColor"&&M.instanceColor)ze=M.instanceColor}if(Ve===void 0)return!0;if(Ve.attribute!==ze)return!0;if(ze&&Ve.data!==ze.data)return!0;he++}if(r.attributesNum!==he)return!0;if(r.index!==oe)return!0;return!1}function y(M,R,K,oe){let ue={},me=R.attributes,he=0,Ie=K.getAttributes();for(let ce in Ie)if(Ie[ce].location>=0){let Ve=me[ce];if(Ve===void 0){if(ce==="instanceMatrix"&&M.instanceMatrix)Ve=M.instanceMatrix;if(ce==="instanceColor"&&M.instanceColor)Ve=M.instanceColor}let ze={};if(ze.attribute=Ve,Ve&&Ve.data)ze.data=Ve.data;ue[ce]=ze,he++}r.attributes=ue,r.attributesNum=he,r.index=oe}function S(){let M=r.newAttributes;for(let R=0,K=M.length;R<K;R++)M[R]=0}function _(M){x(M,0)}function x(M,R){let K=r.newAttributes,oe=r.enabledAttributes,ue=r.attributeDivisors;if(K[M]=1,oe[M]===0)e.enableVertexAttribArray(M),oe[M]=1;if(ue[M]!==R)e.vertexAttribDivisor(M,R),ue[M]=R}function m(){let M=r.newAttributes,R=r.enabledAttributes;for(let K=0,oe=R.length;K<oe;K++)if(R[K]!==M[K])e.disableVertexAttribArray(K),R[K]=0}function T(M,R,K,oe,ue,me,he){if(he===!0)e.vertexAttribIPointer(M,R,K,ue,me);else e.vertexAttribPointer(M,R,K,oe,ue,me)}function C(M,R,K,oe){S();let ue=oe.attributes,me=K.getAttributes(),he=R.defaultAttributeValues;for(let Ie in me){let ce=me[Ie];if(ce.location>=0){let Oe=ue[Ie];if(Oe===void 0){if(Ie==="instanceMatrix"&&M.instanceMatrix)Oe=M.instanceMatrix;if(Ie==="instanceColor"&&M.instanceColor)Oe=M.instanceColor}if(Oe!==void 0){let Ve=Oe.normalized,ze=Oe.itemSize,at=t.get(Oe);if(at===void 0)continue;let{buffer:Me,type:Fe,bytesPerElement:Qe}=at,Ke=Fe===e.INT||Fe===e.UNSIGNED_INT||Oe.gpuType===1013;if(Oe.isInterleavedBufferAttribute){let Ge=Oe.data,Ye=Ge.stride,vt=Oe.offset;if(Ge.isInstancedInterleavedBuffer){for(let rt=0;rt<ce.locationSize;rt++)x(ce.location+rt,Ge.meshPerAttribute);if(M.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0)oe._maxInstanceCount=Ge.meshPerAttribute*Ge.count}else for(let rt=0;rt<ce.locationSize;rt++)_(ce.location+rt);e.bindBuffer(e.ARRAY_BUFFER,Me);for(let rt=0;rt<ce.locationSize;rt++)T(ce.location+rt,ze/ce.locationSize,Fe,Ve,Ye*Qe,(vt+ze/ce.locationSize*rt)*Qe,Ke)}else{if(Oe.isInstancedBufferAttribute){for(let Ge=0;Ge<ce.locationSize;Ge++)x(ce.location+Ge,Oe.meshPerAttribute);if(M.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0)oe._maxInstanceCount=Oe.meshPerAttribute*Oe.count}else for(let Ge=0;Ge<ce.locationSize;Ge++)_(ce.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,Me);for(let Ge=0;Ge<ce.locationSize;Ge++)T(ce.location+Ge,ze/ce.locationSize,Fe,Ve,ze*Qe,ze/ce.locationSize*Ge*Qe,Ke)}}else if(he!==void 0){let Ve=he[Ie];if(Ve!==void 0)switch(Ve.length){case 2:e.vertexAttrib2fv(ce.location,Ve);break;case 3:e.vertexAttrib3fv(ce.location,Ve);break;case 4:e.vertexAttrib4fv(ce.location,Ve);break;default:e.vertexAttrib1fv(ce.location,Ve)}}}}m()}function V(){q();for(let M in i){let R=i[M];for(let K in R){let oe=R[K];for(let ue in oe)u(oe[ue].object),delete oe[ue];delete R[K]}delete i[M]}}function D(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let K in R){let oe=R[K];for(let ue in oe)u(oe[ue].object),delete oe[ue];delete R[K]}delete i[M.id]}function E(M){for(let R in i){let K=i[R];if(K[M.id]===void 0)continue;let oe=K[M.id];for(let ue in oe)u(oe[ue].object),delete oe[ue];delete K[M.id]}}function q(){if(Q(),a=!0,r===s)return;r=s,c(r.object)}function Q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:q,resetDefaultState:Q,dispose:V,releaseStatesOfGeometry:D,releaseStatesOfProgram:E,initAttributes:S,enableAttribute:_,disableUnusedAttributes:m}}function Of(e,t,n){let i;function s(c){i=c}function r(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,d){if(d===0)return;e.drawArraysInstanced(i,c,u,d),n.update(u,i,d)}function l(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y];n.update(p,i,1)}function h(c,u,d,g){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<c.length;y++)a(c[y],u[y],g[y]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,g,0,d);let y=0;for(let S=0;S<d;S++)y+=u[S];for(let S=0;S<g.length;S++)n.update(y,i,g[S])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function zf(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){if(E!==1023&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function l(E){let q=E===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(E!==1009&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!q)return!1;return!0}function h(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=h(c);if(u!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.logarithmicDepthBuffer===!0,g=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(g===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),x=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),V=y>0,D=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:g,maxTextures:p,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:m,maxVaryings:T,maxFragmentUniforms:C,vertexTextures:V,maxSamples:D}}function kf(e){let t=this,n=null,i=0,s=!1,r=!1,a=new _n,l=new _t,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let p=d.length!==0||g||i!==0||s;return s=g,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,g){n=u(d,g,0)},this.setState=function(d,g,p){let{clippingPlanes:y,clipIntersection:S,clipShadows:_}=d,x=e.get(d);if(!s||y===null||y.length===0||r&&!_)if(r)u(null);else c();else{let m=r?0:i,T=m*4,C=x.clippingState||null;h.value=C,C=u(y,g,T,p);for(let V=0;V!==T;++V)C[V]=n[V];x.clippingState=C,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){if(h.value!==n)h.value=n,h.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(d,g,p,y){let S=d!==null?d.length:0,_=null;if(S!==0){if(_=h.value,y!==!0||_===null){let x=p+S*4,m=g.matrixWorldInverse;if(l.getNormalMatrix(m),_===null||_.length<x)_=new Float32Array(x);for(let T=0,C=p;T!==S;++T,C+=4)a.copy(d[T]).applyMatrix4(m,l),a.normal.toArray(_,C),_[C+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}function Gf(e){let t=new WeakMap;function n(a,l){if(l===303)a.mapping=301;else if(l===304)a.mapping=302;return a}function i(a){if(a&&a.isTexture){let l=a.mapping;if(l===303||l===304)if(t.has(a)){let h=t.get(a).texture;return n(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new cl(h.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let h=t.get(l);if(h!==void 0)t.delete(l),h.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}class vs extends bo{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var Ui=4,va=[0.125,0.215,0.35,0.446,0.526,0.582],di=20,jr=new vs,ya=new yt,Kr=null,Qr=0,eo=0,to=!1,fi=(1+Math.sqrt(5))/2,Di=1/fi,Ma=[new j(-fi,Di,0),new j(fi,Di,0),new j(-Di,0,fi),new j(Di,0,fi),new j(0,fi,-Di),new j(0,fi,Di),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class ao{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100){Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();if(s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0)this._blur(s,0,0,t);return this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=wa(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Sa(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kr,Qr,eo),this._renderer.xr.enabled=to,e.scissorTest=!1,Zs(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===301||e.mapping===302)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},i=ba(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ba(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hf(s)),this._blurMaterial=Wf(s,e,t)}return i}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,jr)}_sceneToCubeUV(e,t,n,i){let a=new en(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,{autoClear:u,toneMapping:d}=c;c.getClearColor(ya),c.toneMapping=0,c.autoClear=!1;let g=new _o({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new Xt(new dn,g),y=!1,S=e.background;if(S){if(S.isColor)g.color.copy(S),e.background=null,y=!0}else g.color.copy(ya),y=!0;for(let _=0;_<6;_++){let x=_%3;if(x===0)a.up.set(0,l[_],0),a.lookAt(h[_],0,0);else if(x===1)a.up.set(0,0,l[_]),a.lookAt(0,h[_],0);else a.up.set(0,l[_],0),a.lookAt(0,0,h[_]);let m=this._cubeSize;if(Zs(i,x*m,_>2?m:0,m,m),c.setRenderTarget(i),y)c.render(p,a);c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===301||e.mapping===302;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=wa();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Sa();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Zs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,jr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ma[(i-s-1)%Ma.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let l=this._renderer,h=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Xt(this._lodPlanes[i],h),d=h.uniforms,g=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*di-1),y=s/p,S=isFinite(s)?1+Math.floor(c*y):di;if(S>di)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${di}`);let _=[],x=0;for(let D=0;D<di;++D){let E=D/y,q=Math.exp(-E*E/2);if(_.push(q),D===0)x+=q;else if(D<S)x+=2*q}for(let D=0;D<_.length;D++)_[D]=_[D]/x;if(d.envMap.value=e.texture,d.samples.value=S,d.weights.value=_,d.latitudinal.value=r==="latitudinal",a)d.poleAxis.value=a;let{_lodMax:m}=this;d.dTheta.value=p,d.mipInt.value=m-n;let T=this._sizeLods[i],C=3*T*(i>m-Ui?i-m+Ui:0),V=4*(this._cubeSize-T);Zs(t,C,V,3*T,2*T),l.setRenderTarget(t),l.render(u,jr)}}function Hf(e){let t=[],n=[],i=[],s=e,r=e-Ui+1+va.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);n.push(l);let h=1/l;if(a>e-Ui)h=va[a-e+Ui-1];else if(a===0)h=0;i.push(h);let c=1/(l-2),u=-c,d=1+c,g=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,y=6,S=3,_=2,x=1,m=new Float32Array(S*y*p),T=new Float32Array(_*y*p),C=new Float32Array(x*y*p);for(let D=0;D<p;D++){let E=D%3*2/3-1,q=D>2?0:-1,Q=[E,q,0,E+0.6666666666666666,q,0,E+0.6666666666666666,q+1,0,E,q,0,E+0.6666666666666666,q+1,0,E,q+1,0];m.set(Q,S*y*D),T.set(g,_*y*D);let M=[D,D,D,D,D,D];C.set(M,x*y*D)}let V=new Nt;if(V.setAttribute("position",new Zt(m,S)),V.setAttribute("uv",new Zt(T,_)),V.setAttribute("faceIndex",new Zt(C,x)),t.push(V),s>Ui)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function ba(e,t,n){let i=new on(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zs(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Wf(e,t,n){let i=new Float32Array(di),s=new j(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sa(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wa(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wo(){return`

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
	`}function Vf(e){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){let h=l.mapping,c=h===303||h===304,u=h===301||h===302;if(c||u){let d=t.get(l),g=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==g){if(n===null)n=new ao(e);return d=c?n.fromEquirectangular(l,d):n.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),d.texture}else if(d!==void 0)return d.texture;else{let p=l.image;if(c&&p&&p.height>0||u&&p&&s(p)){if(n===null)n=new ao(e);return d=c?n.fromEquirectangular(l):n.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),l.addEventListener("dispose",r),d.texture}else return null}}}return l}function s(l){let h=0,c=6;for(let u=0;u<c;u++)if(l[u]!==void 0)h++;return h===c}function r(l){let h=l.target;h.removeEventListener("dispose",r);let c=t.get(h);if(c!==void 0)t.delete(h),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function Xf(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)er("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function qf(e,t,n,i){let s={},r=new WeakMap;function a(d){let g=d.target;if(g.index!==null)t.remove(g.index);for(let y in g.attributes)t.remove(g.attributes[y]);for(let y in g.morphAttributes){let S=g.morphAttributes[y];for(let _=0,x=S.length;_<x;_++)t.remove(S[_])}g.removeEventListener("dispose",a),delete s[g.id];let p=r.get(g);if(p)t.remove(p),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function l(d,g){if(s[g.id]===!0)return g;return g.addEventListener("dispose",a),s[g.id]=!0,n.memory.geometries++,g}function h(d){let g=d.attributes;for(let y in g)t.update(g[y],e.ARRAY_BUFFER);let p=d.morphAttributes;for(let y in p){let S=p[y];for(let _=0,x=S.length;_<x;_++)t.update(S[_],e.ARRAY_BUFFER)}}function c(d){let g=[],p=d.index,y=d.attributes.position,S=0;if(p!==null){let m=p.array;S=p.version;for(let T=0,C=m.length;T<C;T+=3){let V=m[T+0],D=m[T+1],E=m[T+2];g.push(V,D,D,E,E,V)}}else if(y!==void 0){let m=y.array;S=y.version;for(let T=0,C=m.length/3-1;T<C;T+=3){let V=T+0,D=T+1,E=T+2;g.push(V,D,D,E,E,V)}}else return;let _=new((nl(g))?yo:vo)(g,1);_.version=S;let x=r.get(d);if(x)t.remove(x);r.set(d,_)}function u(d){let g=r.get(d);if(g){let p=d.index;if(p!==null){if(g.version<p.version)c(d)}}else c(d);return r.get(d)}return{get:l,update:h,getWireframeAttribute:u}}function Yf(e,t,n){let i;function s(g){i=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function h(g,p){e.drawElements(i,p,r,g*a),n.update(p,i,1)}function c(g,p,y){if(y===0)return;e.drawElementsInstanced(i,p,r,g*a,y),n.update(p,i,y)}function u(g,p,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,y);let _=0;for(let x=0;x<y;x++)_+=p[x];n.update(_,i,1)}function d(g,p,y,S){if(y===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<g.length;x++)c(g[x]/a,p[x],S[x]);else{_.multiDrawElementsInstancedWEBGL(i,p,0,r,g,0,S,0,y);let x=0;for(let m=0;m<y;m++)x+=p[m];for(let m=0;m<S.length;m++)n.update(x,i,S[m])}}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Zf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=l*(r/3);break;case e.LINES:n.lines+=l*(r/2);break;case e.LINE_STRIP:n.lines+=l*(r-1);break;case e.LINE_LOOP:n.lines+=l*r;break;case e.POINTS:n.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Jf(e,t,n){let i=new WeakMap,s=new Ut;function r(a,l,h){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,g=i.get(l);if(g===void 0||g.count!==d){let Q=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",Q)};if(g!==void 0)g.texture.dispose();let p=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],m=l.morphAttributes.color||[],T=0;if(p===!0)T=1;if(y===!0)T=2;if(S===!0)T=3;let C=l.attributes.position.count*T,V=1;if(C>t.maxTextureSize)V=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize;let D=new Float32Array(C*V*4*d),E=new go(D,C,V,d);E.type=1015,E.needsUpdate=!0;let q=T*4;for(let M=0;M<d;M++){let R=_[M],K=x[M],oe=m[M],ue=C*V*4*M;for(let me=0;me<R.count;me++){let he=me*q;if(p===!0)s.fromBufferAttribute(R,me),D[ue+he+0]=s.x,D[ue+he+1]=s.y,D[ue+he+2]=s.z,D[ue+he+3]=0;if(y===!0)s.fromBufferAttribute(K,me),D[ue+he+4]=s.x,D[ue+he+5]=s.y,D[ue+he+6]=s.z,D[ue+he+7]=0;if(S===!0)s.fromBufferAttribute(oe,me),D[ue+he+8]=s.x,D[ue+he+9]=s.y,D[ue+he+10]=s.z,D[ue+he+11]=oe.itemSize===4?s.w:1}}g={count:d,texture:E,size:new Pe(C,V)},i.set(l,g),l.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let y=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(e,"morphTargetBaseInfluence",y),h.getUniforms().setValue(e,"morphTargetInfluences",c)}h.getUniforms().setValue(e,"morphTargetsTexture",g.texture,n),h.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:r}}function $f(e,t,n,i){let s=new WeakMap;function r(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c)t.update(d),s.set(d,c);if(h.isInstancedMesh){if(h.hasEventListener("dispose",l)===!1)h.addEventListener("dispose",l);if(s.get(h)!==c){if(n.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null)n.update(h.instanceColor,e.ARRAY_BUFFER);s.set(h,c)}}if(h.isSkinnedMesh){let g=h.skeleton;if(s.get(g)!==c)g.update(),s.set(g,c)}return d}function a(){s=new WeakMap}function l(h){let c=h.target;if(c.removeEventListener("dispose",l),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}class Wi extends qt{constructor(e,t,n,i,s,r,a,l,h,c=1026){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(n===void 0&&c===1026)n=1014;if(n===void 0&&c===1027)n=1020;super(null,i,s,r,a,l,c,n,h);this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}var ul=new qt,Ta=new Wi(1,1),fl=new go,dl=new rl,pl=new So,Aa=[],Ea=[],Ra=new Float32Array(16),Ca=new Float32Array(9),Pa=new Float32Array(4);function Vi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Aa[s];if(r===void 0)r=new Float32Array(s),Aa[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=n,e[a].toArray(r,l)}return r}function kt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Gt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function or(e,t){let n=Ea[t];if(n===void 0)n=new Int32Array(t),Ea[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function jf(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Kf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2fv(this.addr,t),Gt(n,t)}}function Qf(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(kt(n,t))return;e.uniform3fv(this.addr,t),Gt(n,t)}}function ed(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4fv(this.addr,t),Gt(n,t)}}function td(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gt(n,t)}else{if(kt(n,i))return;Pa.set(i),e.uniformMatrix2fv(this.addr,!1,Pa),Gt(n,i)}}function nd(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gt(n,t)}else{if(kt(n,i))return;Ca.set(i),e.uniformMatrix3fv(this.addr,!1,Ca),Gt(n,i)}}function id(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(kt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gt(n,t)}else{if(kt(n,i))return;Ra.set(i),e.uniformMatrix4fv(this.addr,!1,Ra),Gt(n,i)}}function sd(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function rd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2iv(this.addr,t),Gt(n,t)}}function od(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(kt(n,t))return;e.uniform3iv(this.addr,t),Gt(n,t)}}function ad(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4iv(this.addr,t),Gt(n,t)}}function ld(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function cd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(kt(n,t))return;e.uniform2uiv(this.addr,t),Gt(n,t)}}function hd(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(kt(n,t))return;e.uniform3uiv(this.addr,t),Gt(n,t)}}function ud(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(kt(n,t))return;e.uniform4uiv(this.addr,t),Gt(n,t)}}function fd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Ta.compareFunction=515,r=Ta;else r=ul;n.setTexture2D(t||r,s)}function dd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||dl,s)}function pd(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||pl,s)}function md(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||fl,s)}function gd(e){switch(e){case 5126:return jf;case 35664:return Kf;case 35665:return Qf;case 35666:return ed;case 35674:return td;case 35675:return nd;case 35676:return id;case 5124:case 35670:return sd;case 35667:case 35671:return rd;case 35668:case 35672:return od;case 35669:case 35673:return ad;case 5125:return ld;case 36294:return cd;case 36295:return hd;case 36296:return ud;case 35678:case 36198:case 36298:case 36306:case 35682:return fd;case 35679:case 36299:case 36307:return dd;case 35680:case 36300:case 36308:case 36293:return pd;case 36289:case 36303:case 36311:case 36292:return md}}function xd(e,t){e.uniform1fv(this.addr,t)}function _d(e,t){let n=Vi(t,this.size,2);e.uniform2fv(this.addr,n)}function vd(e,t){let n=Vi(t,this.size,3);e.uniform3fv(this.addr,n)}function yd(e,t){let n=Vi(t,this.size,4);e.uniform4fv(this.addr,n)}function Md(e,t){let n=Vi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bd(e,t){let n=Vi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sd(e,t){let n=Vi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wd(e,t){e.uniform1iv(this.addr,t)}function Td(e,t){e.uniform2iv(this.addr,t)}function Ad(e,t){e.uniform3iv(this.addr,t)}function Ed(e,t){e.uniform4iv(this.addr,t)}function Rd(e,t){e.uniform1uiv(this.addr,t)}function Cd(e,t){e.uniform2uiv(this.addr,t)}function Pd(e,t){e.uniform3uiv(this.addr,t)}function Id(e,t){e.uniform4uiv(this.addr,t)}function Ld(e,t,n){let i=this.cache,s=t.length,r=or(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),Gt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||ul,r[a])}function Dd(e,t,n){let i=this.cache,s=t.length,r=or(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),Gt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||dl,r[a])}function Ud(e,t,n){let i=this.cache,s=t.length,r=or(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),Gt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||pl,r[a])}function Nd(e,t,n){let i=this.cache,s=t.length,r=or(n,s);if(!kt(i,r))e.uniform1iv(this.addr,r),Gt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||fl,r[a])}function Fd(e){switch(e){case 5126:return xd;case 35664:return _d;case 35665:return vd;case 35666:return yd;case 35674:return Md;case 35675:return bd;case 35676:return Sd;case 5124:case 35670:return wd;case 35667:case 35671:return Td;case 35668:case 35672:return Ad;case 35669:case 35673:return Ed;case 5125:return Rd;case 36294:return Cd;case 36295:return Pd;case 36296:return Id;case 35678:case 36198:case 36298:case 36306:case 35682:return Ld;case 35679:case 36299:case 36307:return Dd;case 35680:case 36300:case 36308:case 36293:return Ud;case 36289:case 36303:case 36311:case 36292:return Nd}}class ml{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gd(t.type)}}class gl{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fd(t.type)}}class xl{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var no=/(\w+)(\])?(\[|\.)?/g;function Ia(e,t){e.seq.push(t),e.map[t.id]=t}function Bd(e,t,n){let i=e.name,s=i.length;no.lastIndex=0;while(!0){let r=no.exec(i),a=no.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h)l=l|0;if(c===void 0||c==="["&&a+2===s){Ia(n,c===void 0?new ml(l,e,t):new gl(l,e,t));break}else{let d=n.map[l];if(d===void 0)d=new xl(l),Ia(n,d);n=d}}}class hs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Bd(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],l=n[a.id];if(l.needsUpdate!==!1)a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function La(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Od=37297,zd=0;function kd(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}function Gd(e){let t=Rt.getPrimaries(Rt.workingColorSpace),n=Rt.getPrimaries(e),i;if(t===n)i="";else if(t==="p3"&&n==="rec709")i="LinearDisplayP3ToLinearSRGB";else if(t==="rec709"&&n==="p3")i="LinearSRGBToLinearDisplayP3";switch(e){case"srgb-linear":case"display-p3-linear":return[i,"LinearTransferOETF"];case"srgb":case"display-p3":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function Da(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+kd(e.getShaderSource(t),a)}else return s}function Hd(e,t){let n=Gd(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Wd(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Js=new j;function Vd(){Rt.getLuminanceCoefficients(Js);let e=Js.x.toFixed(4),t=Js.y.toFixed(4),n=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Xd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function qd(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Yd(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,l=1;if(r.type===e.FLOAT_MAT2)l=2;if(r.type===e.FLOAT_MAT3)l=3;if(r.type===e.FLOAT_MAT4)l=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:l}}return n}function cs(e){return e!==""}function Ua(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Na(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zd=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(e){return e.replace(Zd,$d)}var Jd=new Map;function $d(e,t){let n=xt[t];if(n===void 0){let i=Jd.get(t);if(i!==void 0)n=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return lo(n)}var jd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fa(e){return e.replace(jd,Kd)}function Kd(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ba(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function Qd(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===1)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===2)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===3)t="SHADOWMAP_TYPE_VSM";return t}function ep(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tp(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function np(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function ip(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function sp(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:l}=n,h=Qd(n),c=ep(n),u=tp(n),d=np(n),g=ip(n),p=Xd(n),y=qd(r),S=s.createProgram(),_,x,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(cs).join(`
`),_.length>0)_+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(cs).join(`
`),x.length>0)x+=`
`}else _=[Ba(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),x=[Ba(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?xt.tonemapping_pars_fragment:"",n.toneMapping!==0?Wd("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Hd("linearToOutputTexel",n.outputColorSpace),Vd(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cs).join(`
`);if(a=lo(a),a=Ua(a,n),a=Na(a,n),l=lo(l),l=Ua(l,n),l=Na(l,n),a=Fa(a),l=Fa(l),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let T=m+_+a,C=m+x+l,V=La(s,s.VERTEX_SHADER,T),D=La(s,s.FRAGMENT_SHADER,C);if(s.attachShader(S,V),s.attachShader(S,D),n.index0AttributeName!==void 0)s.bindAttribLocation(S,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(S,0,"position");s.linkProgram(S);function E(R){if(e.debug.checkShaderErrors){let K=s.getProgramInfoLog(S).trim(),oe=s.getShaderInfoLog(V).trim(),ue=s.getShaderInfoLog(D).trim(),me=!0,he=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(me=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,S,V,D);else{let Ie=Da(s,V,"vertex"),ce=Da(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+K+`
`+Ie+`
`+ce)}else if(K!=="")console.warn("THREE.WebGLProgram: Program Info Log:",K);else if(oe===""||ue==="")he=!1;if(he)R.diagnostics={runnable:me,programLog:K,vertexShader:{log:oe,prefix:_},fragmentShader:{log:ue,prefix:x}}}s.deleteShader(V),s.deleteShader(D),q=new hs(s,S),Q=Yd(s,S)}let q;this.getUniforms=function(){if(q===void 0)E(this);return q};let Q;this.getAttributes=function(){if(Q===void 0)E(this);return Q};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(S,Od);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=zd++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=V,this.fragmentShader=D,this}var rp=0;class _l{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new vl(e),t.set(e,n);return n}}class vl{constructor(e){this.id=rp++,this.code=e,this.usedTimes=0}}function op(e,t,n,i,s,r,a){let l=new rr,h=new _l,c=new Set,u=[],{logarithmicDepthBuffer:d,reverseDepthBuffer:g,vertexTextures:p,precision:y}=s,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){if(c.add(M),M===0)return"uv";return`uv${M}`}function x(M,R,K,oe,ue){let me=oe.fog,he=ue.geometry,Ie=M.isMeshStandardMaterial?oe.environment:null,ce=(M.isMeshStandardMaterial?n:t).get(M.envMap||Ie),Oe=!!ce&&ce.mapping===306?ce.image.height:null,Ve=S[M.type];if(M.precision!==null){if(y=s.getMaxPrecision(M.precision),y!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",y,"instead.")}let ze=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,at=ze!==void 0?ze.length:0,Me=0;if(he.morphAttributes.position!==void 0)Me=1;if(he.morphAttributes.normal!==void 0)Me=2;if(he.morphAttributes.color!==void 0)Me=3;let Fe,Qe,Ke,Ge;if(Ve){let F=Ln[Ve];Fe=F.vertexShader,Qe=F.fragmentShader}else Fe=M.vertexShader,Qe=M.fragmentShader,h.update(M),Ke=h.getVertexShaderID(M),Ge=h.getFragmentShaderID(M);let Ye=e.getRenderTarget(),vt=ue.isInstancedMesh===!0,rt=ue.isBatchedMesh===!0,we=!!M.map,X=!!M.matcap,Ne=!!ce,te=!!M.aoMap,_e=!!M.lightMap,Be=!!M.bumpMap,nt=!!M.normalMap,Ze=!!M.displacementMap,et=!!M.emissiveMap,Y=!!M.metalnessMap,P=!!M.roughnessMap,fe=M.anisotropy>0,ye=M.clearcoat>0,Ee=M.dispersion>0,xe=M.iridescence>0,ot=M.sheen>0,We=M.transmission>0,Je=fe&&!!M.anisotropyMap,ct=ye&&!!M.clearcoatMap,De=ye&&!!M.clearcoatNormalMap,$e=ye&&!!M.clearcoatRoughnessMap,St=xe&&!!M.iridescenceMap,ft=xe&&!!M.iridescenceThicknessMap,tt=ot&&!!M.sheenColorMap,dt=ot&&!!M.sheenRoughnessMap,gt=!!M.specularMap,pt=!!M.specularColorMap,ie=!!M.specularIntensityMap,Ue=We&&!!M.transmissionMap,be=We&&!!M.thicknessMap,Te=!!M.gradientMap,o=!!M.alphaMap,f=M.alphaTest>0,v=!!M.alphaHash,w=!!M.extensions,A=0;if(M.toneMapped){if(Ye===null||Ye.isXRRenderTarget===!0)A=e.toneMapping}let L={shaderID:Ve,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:Qe,defines:M.defines,customVertexShaderID:Ke,customFragmentShaderID:Ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:y,batching:rt,batchingColor:rt&&ue._colorsTexture!==null,instancing:vt,instancingColor:vt&&ue.instanceColor!==null,instancingMorph:vt&&ue.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ye===null?e.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:"srgb-linear",alphaToCoverage:!!M.alphaToCoverage,map:we,matcap:X,envMap:Ne,envMapMode:Ne&&ce.mapping,envMapCubeUVHeight:Oe,aoMap:te,lightMap:_e,bumpMap:Be,normalMap:nt,displacementMap:p&&Ze,emissiveMap:et,normalMapObjectSpace:nt&&M.normalMapType===1,normalMapTangentSpace:nt&&M.normalMapType===0,metalnessMap:Y,roughnessMap:P,anisotropy:fe,anisotropyMap:Je,clearcoat:ye,clearcoatMap:ct,clearcoatNormalMap:De,clearcoatRoughnessMap:$e,dispersion:Ee,iridescence:xe,iridescenceMap:St,iridescenceThicknessMap:ft,sheen:ot,sheenColorMap:tt,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:pt,specularIntensityMap:ie,transmission:We,transmissionMap:Ue,thicknessMap:be,gradientMap:Te,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:o,alphaTest:f,alphaHash:v,combine:M.combine,mapUv:we&&_(M.map.channel),aoMapUv:te&&_(M.aoMap.channel),lightMapUv:_e&&_(M.lightMap.channel),bumpMapUv:Be&&_(M.bumpMap.channel),normalMapUv:nt&&_(M.normalMap.channel),displacementMapUv:Ze&&_(M.displacementMap.channel),emissiveMapUv:et&&_(M.emissiveMap.channel),metalnessMapUv:Y&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:Je&&_(M.anisotropyMap.channel),clearcoatMapUv:ct&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:dt&&_(M.sheenRoughnessMap.channel),specularMapUv:gt&&_(M.specularMap.channel),specularColorMapUv:pt&&_(M.specularColorMap.channel),specularIntensityMapUv:ie&&_(M.specularIntensityMap.channel),transmissionMapUv:Ue&&_(M.transmissionMap.channel),thicknessMapUv:be&&_(M.thicknessMap.channel),alphaMapUv:o&&_(M.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(nt||fe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ue.isPoints===!0&&!!he.attributes.uv&&(we||o),fog:!!me,useFog:M.fog===!0,fogExp2:!!me&&me.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:g,skinning:ue.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Me,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&K.length>0,shadowMapType:e.shadowMap.type,toneMapping:A,decodeVideoTexture:we&&M.map.isVideoTexture===!0&&Rt.getTransfer(M.map.colorSpace)==="srgb",premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:w&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w&&M.extensions.multiDraw===!0||rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L}function m(M){let R=[];if(M.shaderID)R.push(M.shaderID);else R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let K in M.defines)R.push(K),R.push(M.defines[K]);if(M.isRawShaderMaterial===!1)T(R,M),C(R,M),R.push(e.outputColorSpace);return R.push(M.customProgramCacheKey),R.join()}function T(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapCubeUVHeight),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.morphAttributeCount),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function C(M,R){if(l.disableAll(),R.supportsVertexTextures)l.enable(0);if(R.instancing)l.enable(1);if(R.instancingColor)l.enable(2);if(R.instancingMorph)l.enable(3);if(R.matcap)l.enable(4);if(R.envMap)l.enable(5);if(R.normalMapObjectSpace)l.enable(6);if(R.normalMapTangentSpace)l.enable(7);if(R.clearcoat)l.enable(8);if(R.iridescence)l.enable(9);if(R.alphaTest)l.enable(10);if(R.vertexColors)l.enable(11);if(R.vertexAlphas)l.enable(12);if(R.vertexUv1s)l.enable(13);if(R.vertexUv2s)l.enable(14);if(R.vertexUv3s)l.enable(15);if(R.vertexTangents)l.enable(16);if(R.anisotropy)l.enable(17);if(R.alphaHash)l.enable(18);if(R.batching)l.enable(19);if(R.dispersion)l.enable(20);if(R.batchingColor)l.enable(21);if(M.push(l.mask),l.disableAll(),R.fog)l.enable(0);if(R.useFog)l.enable(1);if(R.flatShading)l.enable(2);if(R.logarithmicDepthBuffer)l.enable(3);if(R.reverseDepthBuffer)l.enable(4);if(R.skinning)l.enable(5);if(R.morphTargets)l.enable(6);if(R.morphNormals)l.enable(7);if(R.morphColors)l.enable(8);if(R.premultipliedAlpha)l.enable(9);if(R.shadowMapEnabled)l.enable(10);if(R.doubleSided)l.enable(11);if(R.flipSided)l.enable(12);if(R.useDepthPacking)l.enable(13);if(R.dithering)l.enable(14);if(R.transmission)l.enable(15);if(R.sheen)l.enable(16);if(R.opaque)l.enable(17);if(R.pointsUvs)l.enable(18);if(R.decodeVideoTexture)l.enable(19);if(R.alphaToCoverage)l.enable(20);M.push(l.mask)}function V(M){let R=S[M.type],K;if(R){let oe=Ln[R];K=Mo.clone(oe.uniforms)}else K=M.uniforms;return K}function D(M,R){let K;for(let oe=0,ue=u.length;oe<ue;oe++){let me=u[oe];if(me.cacheKey===R){K=me,++K.usedTimes;break}}if(K===void 0)K=new sp(e,R,M,r),u.push(K);return K}function E(M){if(--M.usedTimes===0){let R=u.indexOf(M);u[R]=u[u.length-1],u.pop(),M.destroy()}}function q(M){h.remove(M)}function Q(){h.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:V,acquireProgram:D,releaseProgram:E,releaseShaderCache:q,programs:u,dispose:Q}}function ap(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let l=e.get(a);if(l===void 0)l={},e.set(a,l);return l}function i(a){e.delete(a)}function s(a,l,h){e.get(a)[l]=h}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function lp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Oa(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function za(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d,g,p,y,S,_){let x=e[t];if(x===void 0)x={id:d.id,object:d,geometry:g,material:p,groupOrder:y,renderOrder:d.renderOrder,z:S,group:_},e[t]=x;else x.id=d.id,x.object=d,x.geometry=g,x.material=p,x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=S,x.group=_;return t++,x}function l(d,g,p,y,S,_){let x=a(d,g,p,y,S,_);if(p.transmission>0)i.push(x);else if(p.transparent===!0)s.push(x);else n.push(x)}function h(d,g,p,y,S,_){let x=a(d,g,p,y,S,_);if(p.transmission>0)i.unshift(x);else if(p.transparent===!0)s.unshift(x);else n.unshift(x)}function c(d,g){if(n.length>1)n.sort(d||lp);if(i.length>1)i.sort(g||Oa);if(s.length>1)s.sort(g||Oa)}function u(){for(let d=t,g=e.length;d<g;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function cp(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new za,e.set(i,[a]);else if(s>=r.length)a=new za,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function hp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new j,color:new yt};break;case"SpotLight":n={position:new j,direction:new j,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":n={color:new yt,position:new j,halfWidth:new j,halfHeight:new j};break}return e[t.id]=n,n}}}function up(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var fp=0;function dp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function pp(e){let t=new hp,n=up(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let s=new j,r=new At,a=new At;function l(c){let u=0,d=0,g=0;for(let Q=0;Q<9;Q++)i.probe[Q].set(0,0,0);let p=0,y=0,S=0,_=0,x=0,m=0,T=0,C=0,V=0,D=0,E=0;c.sort(dp);for(let Q=0,M=c.length;Q<M;Q++){let R=c[Q],{color:K,intensity:oe,distance:ue}=R,me=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=K.r*oe,d+=K.g*oe,g+=K.b*oe;else if(R.isLightProbe){for(let he=0;he<9;he++)i.probe[he].addScaledVector(R.sh.coefficients[he],oe);E++}else if(R.isDirectionalLight){let he=t.get(R);if(he.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Ie=R.shadow,ce=n.get(R);ce.shadowIntensity=Ie.intensity,ce.shadowBias=Ie.bias,ce.shadowNormalBias=Ie.normalBias,ce.shadowRadius=Ie.radius,ce.shadowMapSize=Ie.mapSize,i.directionalShadow[p]=ce,i.directionalShadowMap[p]=me,i.directionalShadowMatrix[p]=R.shadow.matrix,m++}i.directional[p]=he,p++}else if(R.isSpotLight){let he=t.get(R);he.position.setFromMatrixPosition(R.matrixWorld),he.color.copy(K).multiplyScalar(oe),he.distance=ue,he.coneCos=Math.cos(R.angle),he.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),he.decay=R.decay,i.spot[S]=he;let Ie=R.shadow;if(R.map){if(i.spotLightMap[V]=R.map,V++,Ie.updateMatrices(R),R.castShadow)D++}if(i.spotLightMatrix[S]=Ie.matrix,R.castShadow){let ce=n.get(R);ce.shadowIntensity=Ie.intensity,ce.shadowBias=Ie.bias,ce.shadowNormalBias=Ie.normalBias,ce.shadowRadius=Ie.radius,ce.shadowMapSize=Ie.mapSize,i.spotShadow[S]=ce,i.spotShadowMap[S]=me,C++}S++}else if(R.isRectAreaLight){let he=t.get(R);he.color.copy(K).multiplyScalar(oe),he.halfWidth.set(R.width*0.5,0,0),he.halfHeight.set(0,R.height*0.5,0),i.rectArea[_]=he,_++}else if(R.isPointLight){let he=t.get(R);if(he.color.copy(R.color).multiplyScalar(R.intensity),he.distance=R.distance,he.decay=R.decay,R.castShadow){let Ie=R.shadow,ce=n.get(R);ce.shadowIntensity=Ie.intensity,ce.shadowBias=Ie.bias,ce.shadowNormalBias=Ie.normalBias,ce.shadowRadius=Ie.radius,ce.shadowMapSize=Ie.mapSize,ce.shadowCameraNear=Ie.camera.near,ce.shadowCameraFar=Ie.camera.far,i.pointShadow[y]=ce,i.pointShadowMap[y]=me,i.pointShadowMatrix[y]=R.shadow.matrix,T++}i.point[y]=he,y++}else if(R.isHemisphereLight){let he=t.get(R);he.skyColor.copy(R.color).multiplyScalar(oe),he.groundColor.copy(R.groundColor).multiplyScalar(oe),i.hemi[x]=he,x++}}if(_>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2;else i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=g;let q=i.hash;if(q.directionalLength!==p||q.pointLength!==y||q.spotLength!==S||q.rectAreaLength!==_||q.hemiLength!==x||q.numDirectionalShadows!==m||q.numPointShadows!==T||q.numSpotShadows!==C||q.numSpotMaps!==V||q.numLightProbes!==E)i.directional.length=p,i.spot.length=S,i.rectArea.length=_,i.point.length=y,i.hemi.length=x,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=C+V-D,i.spotLightMap.length=V,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=E,q.directionalLength=p,q.pointLength=y,q.spotLength=S,q.rectAreaLength=_,q.hemiLength=x,q.numDirectionalShadows=m,q.numPointShadows=T,q.numSpotShadows=C,q.numSpotMaps=V,q.numLightProbes=E,i.version=fp++}function h(c,u){let d=0,g=0,p=0,y=0,S=0,_=u.matrixWorldInverse;for(let x=0,m=c.length;x<m;x++){let T=c[x];if(T.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(T.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),p++}else if(T.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(T.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(T.width*0.5,0,0),C.halfHeight.set(0,T.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let C=i.point[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(_),g++}else if(T.isHemisphereLight){let C=i.hemi[S];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(_),S++}}}return{setup:l,setupView:h,state:i}}function ka(e){let t=new pp(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function l(){t.setup(n)}function h(u){t.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:a}}function mp(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),l;if(a===void 0)l=new ka(e),t.set(s,[l]);else if(r>=a.length)l=new ka(e),a.push(l);else l=a[r];return l}function i(){t=new WeakMap}return{get:n,dispose:i}}class ys extends gs{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yl extends gs{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}var gp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xp=`uniform sampler2D shadow_pass;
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
}`;function _p(e,t,n){let i=new _s,s=new Pe,r=new Pe,a=new Ut,l=new ys({depthPacking:3201}),h=new yl,c={},u=n.maxTextureSize,d={[0]:1,[1]:0,[2]:2},g=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:gp,fragmentShader:xp}),p=g.clone();p.defines.HORIZONTAL_PASS=1;let y=new Nt;y.setAttribute("position",new Zt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new Xt(y,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(D,E,q){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(D.length===0)return;let Q=e.getRenderTarget(),M=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),K=e.state;K.setBlending(0),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let oe=x!==3&&this.type===3,ue=x===3&&this.type!==3;for(let me=0,he=D.length;me<he;me++){let Ie=D[me],ce=Ie.shadow;if(ce===void 0){console.warn("THREE.WebGLShadowMap:",Ie,"has no shadow.");continue}if(ce.autoUpdate===!1&&ce.needsUpdate===!1)continue;s.copy(ce.mapSize);let Oe=ce.getFrameExtents();if(s.multiply(Oe),r.copy(ce.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/Oe.x),s.x=r.x*Oe.x,ce.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/Oe.y),s.y=r.y*Oe.y,ce.mapSize.y=r.y}if(ce.map===null||oe===!0||ue===!0){let ze=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(ce.map!==null)ce.map.dispose();ce.map=new on(s.x,s.y,ze),ce.map.texture.name=Ie.name+".shadowMap",ce.camera.updateProjectionMatrix()}e.setRenderTarget(ce.map),e.clear();let Ve=ce.getViewportCount();for(let ze=0;ze<Ve;ze++){let at=ce.getViewport(ze);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),K.viewport(a),ce.updateMatrices(Ie,ze),i=ce.getFrustum(),C(E,q,ce.camera,Ie,this.type)}if(ce.isPointLightShadow!==!0&&this.type===3)m(ce,q);ce.needsUpdate=!1}x=this.type,_.needsUpdate=!1,e.setRenderTarget(Q,M,R)};function m(D,E){let q=t.update(S);if(g.defines.VSM_SAMPLES!==D.blurSamples)g.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,p.needsUpdate=!0;if(D.mapPass===null)D.mapPass=new on(s.x,s.y);g.uniforms.shadow_pass.value=D.map.texture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,e.setRenderTarget(D.mapPass),e.clear(),e.renderBufferDirect(E,null,q,g,S,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,e.setRenderTarget(D.map),e.clear(),e.renderBufferDirect(E,null,q,p,S,null)}function T(D,E,q,Q){let M=null,R=q.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(R!==void 0)M=R;else if(M=q.isPointLight===!0?h:l,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let K=M.uuid,oe=E.uuid,ue=c[K];if(ue===void 0)ue={},c[K]=ue;let me=ue[oe];if(me===void 0)me=M.clone(),ue[oe]=me,E.addEventListener("dispose",V);M=me}if(M.visible=E.visible,M.wireframe=E.wireframe,Q===3)M.side=E.shadowSide!==null?E.shadowSide:E.side;else M.side=E.shadowSide!==null?E.shadowSide:d[E.side];if(M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,q.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let K=e.properties.get(M);K.light=q}return M}function C(D,E,q,Q,M){if(D.visible===!1)return;if(D.layers.test(E.layers)&&(D.isMesh||D.isLine||D.isPoints)){if((D.castShadow||D.receiveShadow&&M===3)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,D.matrixWorld);let oe=t.update(D),ue=D.material;if(Array.isArray(ue)){let me=oe.groups;for(let he=0,Ie=me.length;he<Ie;he++){let ce=me[he],Oe=ue[ce.materialIndex];if(Oe&&Oe.visible){let Ve=T(D,Oe,Q,M);D.onBeforeShadow(e,D,E,q,oe,Ve,ce),e.renderBufferDirect(q,null,oe,Ve,D,ce),D.onAfterShadow(e,D,E,q,oe,Ve,ce)}}}else if(ue.visible){let me=T(D,ue,Q,M);D.onBeforeShadow(e,D,E,q,oe,me,null),e.renderBufferDirect(q,null,oe,me,D,null),D.onAfterShadow(e,D,E,q,oe,me,null)}}}let K=D.children;for(let oe=0,ue=K.length;oe<ue;oe++)C(K[oe],E,q,Q,M)}function V(D){D.target.removeEventListener("dispose",V);for(let q in c){let Q=c[q],M=D.target.uuid;if(M in Q)Q[M].dispose(),delete Q[M]}}}var vp={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function yp(e){function t(){let ie=!1,Ue=new Ut,be=null,Te=new Ut(0,0,0,0);return{setMask:function(o){if(be!==o&&!ie)e.colorMask(o,o,o,o),be=o},setLocked:function(o){ie=o},setClear:function(o,f,v,w,A){if(A===!0)o*=w,f*=w,v*=w;if(Ue.set(o,f,v,w),Te.equals(Ue)===!1)e.clearColor(o,f,v,w),Te.copy(Ue)},reset:function(){ie=!1,be=null,Te.set(-1,0,0,0)}}}function n(){let ie=!1,Ue=!1,be=null,Te=null,o=null;return{setReversed:function(f){Ue=f},setTest:function(f){if(f)Ke(e.DEPTH_TEST);else Ge(e.DEPTH_TEST)},setMask:function(f){if(be!==f&&!ie)e.depthMask(f),be=f},setFunc:function(f){if(Ue)f=vp[f];if(Te!==f){switch(f){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Te=f}},setLocked:function(f){ie=f},setClear:function(f){if(o!==f)e.clearDepth(f),o=f},reset:function(){ie=!1,be=null,Te=null,o=null}}}function i(){let ie=!1,Ue=null,be=null,Te=null,o=null,f=null,v=null,w=null,A=null;return{setTest:function(L){if(!ie)if(L)Ke(e.STENCIL_TEST);else Ge(e.STENCIL_TEST)},setMask:function(L){if(Ue!==L&&!ie)e.stencilMask(L),Ue=L},setFunc:function(L,F,N){if(be!==L||Te!==F||o!==N)e.stencilFunc(L,F,N),be=L,Te=F,o=N},setOp:function(L,F,N){if(f!==L||v!==F||w!==N)e.stencilOp(L,F,N),f=L,v=F,w=N},setLocked:function(L){ie=L},setClear:function(L){if(A!==L)e.clearStencil(L),A=L},reset:function(){ie=!1,Ue=null,be=null,Te=null,o=null,f=null,v=null,w=null,A=null}}}let s=new t,r=new n,a=new i,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,g=[],p=null,y=!1,S=null,_=null,x=null,m=null,T=null,C=null,V=null,D=new yt(0,0,0),E=0,q=!1,Q=null,M=null,R=null,K=null,oe=null,ue=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),me=!1,he=0,Ie=e.getParameter(e.VERSION);if(Ie.indexOf("WebGL")!==-1)he=parseFloat(/^WebGL (\d)/.exec(Ie)[1]),me=he>=1;else if(Ie.indexOf("OpenGL ES")!==-1)he=parseFloat(/^OpenGL ES (\d)/.exec(Ie)[1]),me=he>=2;let ce=null,Oe={},Ve=e.getParameter(e.SCISSOR_BOX),ze=e.getParameter(e.VIEWPORT),at=new Ut().fromArray(Ve),Me=new Ut().fromArray(ze);function Fe(ie,Ue,be,Te){let o=new Uint8Array(4),f=e.createTexture();e.bindTexture(ie,f),e.texParameteri(ie,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(ie,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let v=0;v<be;v++)if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)e.texImage3D(Ue,0,e.RGBA,1,1,Te,0,e.RGBA,e.UNSIGNED_BYTE,o);else e.texImage2D(Ue+v,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return f}let Qe={};Qe[e.TEXTURE_2D]=Fe(e.TEXTURE_2D,e.TEXTURE_2D,1),Qe[e.TEXTURE_CUBE_MAP]=Fe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[e.TEXTURE_2D_ARRAY]=Fe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Qe[e.TEXTURE_3D]=Fe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ke(e.DEPTH_TEST),r.setFunc(3),_e(!1),Be(1),Ke(e.CULL_FACE),Ne(0);function Ke(ie){if(c[ie]!==!0)e.enable(ie),c[ie]=!0}function Ge(ie){if(c[ie]!==!1)e.disable(ie),c[ie]=!1}function Ye(ie,Ue){if(u[ie]!==Ue){if(e.bindFramebuffer(ie,Ue),u[ie]=Ue,ie===e.DRAW_FRAMEBUFFER)u[e.FRAMEBUFFER]=Ue;if(ie===e.FRAMEBUFFER)u[e.DRAW_FRAMEBUFFER]=Ue;return!0}return!1}function vt(ie,Ue){let be=g,Te=!1;if(ie){if(be=d.get(Ue),be===void 0)be=[],d.set(Ue,be);let o=ie.textures;if(be.length!==o.length||be[0]!==e.COLOR_ATTACHMENT0){for(let f=0,v=o.length;f<v;f++)be[f]=e.COLOR_ATTACHMENT0+f;be.length=o.length,Te=!0}}else if(be[0]!==e.BACK)be[0]=e.BACK,Te=!0;if(Te)e.drawBuffers(be)}function rt(ie){if(p!==ie)return e.useProgram(ie),p=ie,!0;return!1}let we={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};we[103]=e.MIN,we[104]=e.MAX;let X={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function Ne(ie,Ue,be,Te,o,f,v,w,A,L){if(ie===0){if(y===!0)Ge(e.BLEND),y=!1;return}if(y===!1)Ke(e.BLEND),y=!0;if(ie!==5){if(ie!==S||L!==q){if(_!==100||T!==100)e.blendEquation(e.FUNC_ADD),_=100,T=100;if(L)switch(ie){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}else switch(ie){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}x=null,m=null,C=null,V=null,D.set(0,0,0),E=0,S=ie,q=L}return}if(o=o||Ue,f=f||be,v=v||Te,Ue!==_||o!==T)e.blendEquationSeparate(we[Ue],we[o]),_=Ue,T=o;if(be!==x||Te!==m||f!==C||v!==V)e.blendFuncSeparate(X[be],X[Te],X[f],X[v]),x=be,m=Te,C=f,V=v;if(w.equals(D)===!1||A!==E)e.blendColor(w.r,w.g,w.b,A),D.copy(w),E=A;S=ie,q=!1}function te(ie,Ue){ie.side===2?Ge(e.CULL_FACE):Ke(e.CULL_FACE);let be=ie.side===1;if(Ue)be=!be;_e(be),ie.blending===1&&ie.transparent===!1?Ne(0):Ne(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),r.setFunc(ie.depthFunc),r.setTest(ie.depthTest),r.setMask(ie.depthWrite),s.setMask(ie.colorWrite);let Te=ie.stencilWrite;if(a.setTest(Te),Te)a.setMask(ie.stencilWriteMask),a.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),a.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass);Ze(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?Ke(e.SAMPLE_ALPHA_TO_COVERAGE):Ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(ie){if(Q!==ie){if(ie)e.frontFace(e.CW);else e.frontFace(e.CCW);Q=ie}}function Be(ie){if(ie!==0){if(Ke(e.CULL_FACE),ie!==M)if(ie===1)e.cullFace(e.BACK);else if(ie===2)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ge(e.CULL_FACE);M=ie}function nt(ie){if(ie!==R){if(me)e.lineWidth(ie);R=ie}}function Ze(ie,Ue,be){if(ie){if(Ke(e.POLYGON_OFFSET_FILL),K!==Ue||oe!==be)e.polygonOffset(Ue,be),K=Ue,oe=be}else Ge(e.POLYGON_OFFSET_FILL)}function et(ie){if(ie)Ke(e.SCISSOR_TEST);else Ge(e.SCISSOR_TEST)}function Y(ie){if(ie===void 0)ie=e.TEXTURE0+ue-1;if(ce!==ie)e.activeTexture(ie),ce=ie}function P(ie,Ue,be){if(be===void 0)if(ce===null)be=e.TEXTURE0+ue-1;else be=ce;let Te=Oe[be];if(Te===void 0)Te={type:void 0,texture:void 0},Oe[be]=Te;if(Te.type!==ie||Te.texture!==Ue){if(ce!==be)e.activeTexture(be),ce=be;e.bindTexture(ie,Ue||Qe[ie]),Te.type=ie,Te.texture=Ue}}function fe(){let ie=Oe[ce];if(ie!==void 0&&ie.type!==void 0)e.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0}function ye(){try{e.compressedTexImage2D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ee(){try{e.compressedTexImage3D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function xe(){try{e.texSubImage2D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ot(){try{e.texSubImage3D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function We(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Je(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ct(){try{e.texStorage2D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function De(){try{e.texStorage3D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function $e(){try{e.texImage2D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function St(){try{e.texImage3D.apply(e,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ft(ie){if(at.equals(ie)===!1)e.scissor(ie.x,ie.y,ie.z,ie.w),at.copy(ie)}function tt(ie){if(Me.equals(ie)===!1)e.viewport(ie.x,ie.y,ie.z,ie.w),Me.copy(ie)}function dt(ie,Ue){let be=h.get(Ue);if(be===void 0)be=new WeakMap,h.set(Ue,be);let Te=be.get(ie);if(Te===void 0)Te=e.getUniformBlockIndex(Ue,ie.name),be.set(ie,Te)}function gt(ie,Ue){let Te=h.get(Ue).get(ie);if(l.get(Ue)!==Te)e.uniformBlockBinding(Ue,Te,ie.__bindingPointIndex),l.set(Ue,Te)}function pt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},ce=null,Oe={},u={},d=new WeakMap,g=[],p=null,y=!1,S=null,_=null,x=null,m=null,T=null,C=null,V=null,D=new yt(0,0,0),E=0,q=!1,Q=null,M=null,R=null,K=null,oe=null,at.set(0,0,e.canvas.width,e.canvas.height),Me.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Ke,disable:Ge,bindFramebuffer:Ye,drawBuffers:vt,useProgram:rt,setBlending:Ne,setMaterial:te,setFlipSided:_e,setCullFace:Be,setLineWidth:nt,setPolygonOffset:Ze,setScissorTest:et,activeTexture:Y,bindTexture:P,unbindTexture:fe,compressedTexImage2D:ye,compressedTexImage3D:Ee,texImage2D:$e,texImage3D:St,updateUBOMapping:dt,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:De,texSubImage2D:xe,texSubImage3D:ot,compressedTexSubImage2D:We,compressedTexSubImage3D:Je,scissor:ft,viewport:tt,reset:pt}}function Ga(e,t,n,i){let s=Mp(i);switch(n){case 1021:return e*t;case 1024:return e*t;case 1025:return e*t*2;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Mp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}function bp(e,t,n,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,d,g=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Y){}function y(Y,P){return p?new OffscreenCanvas(Y,P):nr("canvas")}function S(Y,P,fe){let ye=1,Ee=et(Y);if(Ee.width>fe||Ee.height>fe)ye=fe/Math.max(Ee.width,Ee.height);if(ye<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let xe=Math.floor(ye*Ee.width),ot=Math.floor(ye*Ee.height);if(d===void 0)d=y(xe,ot);let We=P?y(xe,ot):d;return We.width=xe,We.height=ot,We.getContext("2d").drawImage(Y,0,0,xe,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+xe+"x"+ot+")."),We}else{if("data"in Y)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+").");return Y}return Y}function _(Y){return Y.generateMipmaps&&Y.minFilter!==1003&&Y.minFilter!==1006}function x(Y){e.generateMipmap(Y)}function m(Y,P,fe,ye,Ee=!1){if(Y!==null){if(e[Y]!==void 0)return e[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let xe=P;if(P===e.RED){if(fe===e.FLOAT)xe=e.R32F;if(fe===e.HALF_FLOAT)xe=e.R16F;if(fe===e.UNSIGNED_BYTE)xe=e.R8}if(P===e.RED_INTEGER){if(fe===e.UNSIGNED_BYTE)xe=e.R8UI;if(fe===e.UNSIGNED_SHORT)xe=e.R16UI;if(fe===e.UNSIGNED_INT)xe=e.R32UI;if(fe===e.BYTE)xe=e.R8I;if(fe===e.SHORT)xe=e.R16I;if(fe===e.INT)xe=e.R32I}if(P===e.RG){if(fe===e.FLOAT)xe=e.RG32F;if(fe===e.HALF_FLOAT)xe=e.RG16F;if(fe===e.UNSIGNED_BYTE)xe=e.RG8}if(P===e.RG_INTEGER){if(fe===e.UNSIGNED_BYTE)xe=e.RG8UI;if(fe===e.UNSIGNED_SHORT)xe=e.RG16UI;if(fe===e.UNSIGNED_INT)xe=e.RG32UI;if(fe===e.BYTE)xe=e.RG8I;if(fe===e.SHORT)xe=e.RG16I;if(fe===e.INT)xe=e.RG32I}if(P===e.RGB_INTEGER){if(fe===e.UNSIGNED_BYTE)xe=e.RGB8UI;if(fe===e.UNSIGNED_SHORT)xe=e.RGB16UI;if(fe===e.UNSIGNED_INT)xe=e.RGB32UI;if(fe===e.BYTE)xe=e.RGB8I;if(fe===e.SHORT)xe=e.RGB16I;if(fe===e.INT)xe=e.RGB32I}if(P===e.RGBA_INTEGER){if(fe===e.UNSIGNED_BYTE)xe=e.RGBA8UI;if(fe===e.UNSIGNED_SHORT)xe=e.RGBA16UI;if(fe===e.UNSIGNED_INT)xe=e.RGBA32UI;if(fe===e.BYTE)xe=e.RGBA8I;if(fe===e.SHORT)xe=e.RGBA16I;if(fe===e.INT)xe=e.RGBA32I}if(P===e.RGB){if(fe===e.UNSIGNED_INT_5_9_9_9_REV)xe=e.RGB9_E5}if(P===e.RGBA){let ot=Ee?"linear":Rt.getTransfer(ye);if(fe===e.FLOAT)xe=e.RGBA32F;if(fe===e.HALF_FLOAT)xe=e.RGBA16F;if(fe===e.UNSIGNED_BYTE)xe=ot==="srgb"?e.SRGB8_ALPHA8:e.RGBA8;if(fe===e.UNSIGNED_SHORT_4_4_4_4)xe=e.RGBA4;if(fe===e.UNSIGNED_SHORT_5_5_5_1)xe=e.RGB5_A1}if(xe===e.R16F||xe===e.R32F||xe===e.RG16F||xe===e.RG32F||xe===e.RGBA16F||xe===e.RGBA32F)t.get("EXT_color_buffer_float");return xe}function T(Y,P){let fe;if(Y){if(P===null||P===1014||P===1020)fe=e.DEPTH24_STENCIL8;else if(P===1015)fe=e.DEPTH32F_STENCIL8;else if(P===1012)fe=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(P===null||P===1014||P===1020)fe=e.DEPTH_COMPONENT24;else if(P===1015)fe=e.DEPTH_COMPONENT32F;else if(P===1012)fe=e.DEPTH_COMPONENT16;return fe}function C(Y,P){if(_(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==1003&&Y.minFilter!==1006)return Math.log2(Math.max(P.width,P.height))+1;else if(Y.mipmaps!==void 0&&Y.mipmaps.length>0)return Y.mipmaps.length;else if(Y.isCompressedTexture&&Array.isArray(Y.image))return P.mipmaps.length;else return 1}function V(Y){let P=Y.target;if(P.removeEventListener("dispose",V),E(P),P.isVideoTexture)u.delete(P)}function D(Y){let P=Y.target;P.removeEventListener("dispose",D),Q(P)}function E(Y){let P=i.get(Y);if(P.__webglInit===void 0)return;let fe=Y.source,ye=g.get(fe);if(ye){let Ee=ye[P.__cacheKey];if(Ee.usedTimes--,Ee.usedTimes===0)q(Y);if(Object.keys(ye).length===0)g.delete(fe)}i.remove(Y)}function q(Y){let P=i.get(Y);e.deleteTexture(P.__webglTexture);let fe=Y.source,ye=g.get(fe);delete ye[P.__cacheKey],a.memory.textures--}function Q(Y){let P=i.get(Y);if(Y.depthTexture)Y.depthTexture.dispose();if(Y.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(P.__webglFramebuffer[ye]))for(let Ee=0;Ee<P.__webglFramebuffer[ye].length;Ee++)e.deleteFramebuffer(P.__webglFramebuffer[ye][Ee]);else e.deleteFramebuffer(P.__webglFramebuffer[ye]);if(P.__webglDepthbuffer)e.deleteRenderbuffer(P.__webglDepthbuffer[ye])}else{if(Array.isArray(P.__webglFramebuffer))for(let ye=0;ye<P.__webglFramebuffer.length;ye++)e.deleteFramebuffer(P.__webglFramebuffer[ye]);else e.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer)e.deleteRenderbuffer(P.__webglDepthbuffer);if(P.__webglMultisampledFramebuffer)e.deleteFramebuffer(P.__webglMultisampledFramebuffer);if(P.__webglColorRenderbuffer){for(let ye=0;ye<P.__webglColorRenderbuffer.length;ye++)if(P.__webglColorRenderbuffer[ye])e.deleteRenderbuffer(P.__webglColorRenderbuffer[ye])}if(P.__webglDepthRenderbuffer)e.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let fe=Y.textures;for(let ye=0,Ee=fe.length;ye<Ee;ye++){let xe=i.get(fe[ye]);if(xe.__webglTexture)e.deleteTexture(xe.__webglTexture),a.memory.textures--;i.remove(fe[ye])}i.remove(Y)}let M=0;function R(){M=0}function K(){let Y=M;if(Y>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures);return M+=1,Y}function oe(Y){let P=[];return P.push(Y.wrapS),P.push(Y.wrapT),P.push(Y.wrapR||0),P.push(Y.magFilter),P.push(Y.minFilter),P.push(Y.anisotropy),P.push(Y.internalFormat),P.push(Y.format),P.push(Y.type),P.push(Y.generateMipmaps),P.push(Y.premultiplyAlpha),P.push(Y.flipY),P.push(Y.unpackAlignment),P.push(Y.colorSpace),P.join()}function ue(Y,P){let fe=i.get(Y);if(Y.isVideoTexture)nt(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&fe.__version!==Y.version){let ye=Y.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(fe,Y,P);return}}n.bindTexture(e.TEXTURE_2D,fe.__webglTexture,e.TEXTURE0+P)}function me(Y,P){let fe=i.get(Y);if(Y.version>0&&fe.__version!==Y.version){Me(fe,Y,P);return}n.bindTexture(e.TEXTURE_2D_ARRAY,fe.__webglTexture,e.TEXTURE0+P)}function he(Y,P){let fe=i.get(Y);if(Y.version>0&&fe.__version!==Y.version){Me(fe,Y,P);return}n.bindTexture(e.TEXTURE_3D,fe.__webglTexture,e.TEXTURE0+P)}function Ie(Y,P){let fe=i.get(Y);if(Y.version>0&&fe.__version!==Y.version){Fe(fe,Y,P);return}n.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture,e.TEXTURE0+P)}let ce={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},Oe={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Ve={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function ze(Y,P){if(P.type===1015&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===1006||P.magFilter===1007||P.magFilter===1005||P.magFilter===1008||P.minFilter===1006||P.minFilter===1007||P.minFilter===1005||P.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(Y,e.TEXTURE_WRAP_S,ce[P.wrapS]),e.texParameteri(Y,e.TEXTURE_WRAP_T,ce[P.wrapT]),Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY)e.texParameteri(Y,e.TEXTURE_WRAP_R,ce[P.wrapR]);if(e.texParameteri(Y,e.TEXTURE_MAG_FILTER,Oe[P.magFilter]),e.texParameteri(Y,e.TEXTURE_MIN_FILTER,Oe[P.minFilter]),P.compareFunction)e.texParameteri(Y,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(Y,e.TEXTURE_COMPARE_FUNC,Ve[P.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===1003)return;if(P.minFilter!==1005&&P.minFilter!==1008)return;if(P.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let fe=t.get("EXT_texture_filter_anisotropic");e.texParameterf(Y,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function at(Y,P){let fe=!1;if(Y.__webglInit===void 0)Y.__webglInit=!0,P.addEventListener("dispose",V);let ye=P.source,Ee=g.get(ye);if(Ee===void 0)Ee={},g.set(ye,Ee);let xe=oe(P);if(xe!==Y.__cacheKey){if(Ee[xe]===void 0)Ee[xe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,fe=!0;Ee[xe].usedTimes++;let ot=Ee[Y.__cacheKey];if(ot!==void 0){if(Ee[Y.__cacheKey].usedTimes--,ot.usedTimes===0)q(P)}Y.__cacheKey=xe,Y.__webglTexture=Ee[xe].texture}return fe}function Me(Y,P,fe){let ye=e.TEXTURE_2D;if(P.isDataArrayTexture||P.isCompressedArrayTexture)ye=e.TEXTURE_2D_ARRAY;if(P.isData3DTexture)ye=e.TEXTURE_3D;let Ee=at(Y,P),xe=P.source;n.bindTexture(ye,Y.__webglTexture,e.TEXTURE0+fe);let ot=i.get(xe);if(xe.version!==ot.__version||Ee===!0){n.activeTexture(e.TEXTURE0+fe);let We=Rt.getPrimaries(Rt.workingColorSpace),Je=P.colorSpace===""?null:Rt.getPrimaries(P.colorSpace),ct=P.colorSpace===""||We===Je?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let De=S(P.image,!1,s.maxTextureSize);De=Ze(P,De);let $e=r.convert(P.format,P.colorSpace),St=r.convert(P.type),ft=m(P.internalFormat,$e,St,P.colorSpace,P.isVideoTexture);ze(ye,P);let tt,dt=P.mipmaps,gt=P.isVideoTexture!==!0,pt=ot.__version===void 0||Ee===!0,ie=xe.dataReady,Ue=C(P,De);if(P.isDepthTexture){if(ft=T(P.format===1027,P.type),pt)if(gt)n.texStorage2D(e.TEXTURE_2D,1,ft,De.width,De.height);else n.texImage2D(e.TEXTURE_2D,0,ft,De.width,De.height,0,$e,St,null)}else if(P.isDataTexture)if(dt.length>0){if(gt&&pt)n.texStorage2D(e.TEXTURE_2D,Ue,ft,dt[0].width,dt[0].height);for(let be=0,Te=dt.length;be<Te;be++)if(tt=dt[be],gt){if(ie)n.texSubImage2D(e.TEXTURE_2D,be,0,0,tt.width,tt.height,$e,St,tt.data)}else n.texImage2D(e.TEXTURE_2D,be,ft,tt.width,tt.height,0,$e,St,tt.data);P.generateMipmaps=!1}else if(gt){if(pt)n.texStorage2D(e.TEXTURE_2D,Ue,ft,De.width,De.height);if(ie)n.texSubImage2D(e.TEXTURE_2D,0,0,0,De.width,De.height,$e,St,De.data)}else n.texImage2D(e.TEXTURE_2D,0,ft,De.width,De.height,0,$e,St,De.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){if(gt&&pt)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,ft,dt[0].width,dt[0].height,De.depth);for(let be=0,Te=dt.length;be<Te;be++)if(tt=dt[be],P.format!==1023)if($e!==null)if(gt){if(ie)if(P.layerUpdates.size>0){let o=Ga(tt.width,tt.height,P.format,P.type);for(let f of P.layerUpdates){let v=tt.data.subarray(f*o/tt.data.BYTES_PER_ELEMENT,(f+1)*o/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,f,tt.width,tt.height,1,$e,v,0,0)}P.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,0,tt.width,tt.height,De.depth,$e,tt.data,0,0)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,be,ft,tt.width,tt.height,De.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(gt){if(ie)n.texSubImage3D(e.TEXTURE_2D_ARRAY,be,0,0,0,tt.width,tt.height,De.depth,$e,St,tt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,be,ft,tt.width,tt.height,De.depth,0,$e,St,tt.data)}else{if(gt&&pt)n.texStorage2D(e.TEXTURE_2D,Ue,ft,dt[0].width,dt[0].height);for(let be=0,Te=dt.length;be<Te;be++)if(tt=dt[be],P.format!==1023)if($e!==null)if(gt){if(ie)n.compressedTexSubImage2D(e.TEXTURE_2D,be,0,0,tt.width,tt.height,$e,tt.data)}else n.compressedTexImage2D(e.TEXTURE_2D,be,ft,tt.width,tt.height,0,tt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(gt){if(ie)n.texSubImage2D(e.TEXTURE_2D,be,0,0,tt.width,tt.height,$e,St,tt.data)}else n.texImage2D(e.TEXTURE_2D,be,ft,tt.width,tt.height,0,$e,St,tt.data)}else if(P.isDataArrayTexture)if(gt){if(pt)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ue,ft,De.width,De.height,De.depth);if(ie)if(P.layerUpdates.size>0){let be=Ga(De.width,De.height,P.format,P.type);for(let Te of P.layerUpdates){let o=De.data.subarray(Te*be/De.data.BYTES_PER_ELEMENT,(Te+1)*be/De.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Te,De.width,De.height,1,$e,St,o)}P.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,$e,St,De.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ft,De.width,De.height,De.depth,0,$e,St,De.data);else if(P.isData3DTexture)if(gt){if(pt)n.texStorage3D(e.TEXTURE_3D,Ue,ft,De.width,De.height,De.depth);if(ie)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,$e,St,De.data)}else n.texImage3D(e.TEXTURE_3D,0,ft,De.width,De.height,De.depth,0,$e,St,De.data);else if(P.isFramebufferTexture){if(pt)if(gt)n.texStorage2D(e.TEXTURE_2D,Ue,ft,De.width,De.height);else{let be=De.width,Te=De.height;for(let o=0;o<Ue;o++)n.texImage2D(e.TEXTURE_2D,o,ft,be,Te,0,$e,St,null),be>>=1,Te>>=1}}else if(dt.length>0){if(gt&&pt){let be=et(dt[0]);n.texStorage2D(e.TEXTURE_2D,Ue,ft,be.width,be.height)}for(let be=0,Te=dt.length;be<Te;be++)if(tt=dt[be],gt){if(ie)n.texSubImage2D(e.TEXTURE_2D,be,0,0,$e,St,tt)}else n.texImage2D(e.TEXTURE_2D,be,ft,$e,St,tt);P.generateMipmaps=!1}else if(gt){if(pt){let be=et(De);n.texStorage2D(e.TEXTURE_2D,Ue,ft,be.width,be.height)}if(ie)n.texSubImage2D(e.TEXTURE_2D,0,0,0,$e,St,De)}else n.texImage2D(e.TEXTURE_2D,0,ft,$e,St,De);if(_(P))x(ye);if(ot.__version=xe.version,P.onUpdate)P.onUpdate(P)}Y.__version=P.version}function Fe(Y,P,fe){if(P.image.length!==6)return;let ye=at(Y,P),Ee=P.source;n.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture,e.TEXTURE0+fe);let xe=i.get(Ee);if(Ee.version!==xe.__version||ye===!0){n.activeTexture(e.TEXTURE0+fe);let ot=Rt.getPrimaries(Rt.workingColorSpace),We=P.colorSpace===""?null:Rt.getPrimaries(P.colorSpace),Je=P.colorSpace===""||ot===We?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ct=P.isCompressedTexture||P.image[0].isCompressedTexture,De=P.image[0]&&P.image[0].isDataTexture,$e=[];for(let Te=0;Te<6;Te++){if(!ct&&!De)$e[Te]=S(P.image[Te],!0,s.maxCubemapSize);else $e[Te]=De?P.image[Te].image:P.image[Te];$e[Te]=Ze(P,$e[Te])}let St=$e[0],ft=r.convert(P.format,P.colorSpace),tt=r.convert(P.type),dt=m(P.internalFormat,ft,tt,P.colorSpace),gt=P.isVideoTexture!==!0,pt=xe.__version===void 0||ye===!0,ie=Ee.dataReady,Ue=C(P,St);ze(e.TEXTURE_CUBE_MAP,P);let be;if(ct){if(gt&&pt)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,dt,St.width,St.height);for(let Te=0;Te<6;Te++){be=$e[Te].mipmaps;for(let o=0;o<be.length;o++){let f=be[o];if(P.format!==1023)if(ft!==null)if(gt){if(ie)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o,0,0,f.width,f.height,ft,f.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o,dt,f.width,f.height,0,f.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(gt){if(ie)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o,0,0,f.width,f.height,ft,tt,f.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o,dt,f.width,f.height,0,ft,tt,f.data)}}}else{if(be=P.mipmaps,gt&&pt){if(be.length>0)Ue++;let Te=et($e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ue,dt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(De){if(gt){if(ie)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,$e[Te].width,$e[Te].height,ft,tt,$e[Te].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,dt,$e[Te].width,$e[Te].height,0,ft,tt,$e[Te].data);for(let o=0;o<be.length;o++){let v=be[o].image[Te].image;if(gt){if(ie)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o+1,0,0,v.width,v.height,ft,tt,v.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o+1,dt,v.width,v.height,0,ft,tt,v.data)}}else{if(gt){if(ie)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ft,tt,$e[Te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,dt,ft,tt,$e[Te]);for(let o=0;o<be.length;o++){let f=be[o];if(gt){if(ie)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o+1,0,0,ft,tt,f.image[Te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,o+1,dt,ft,tt,f.image[Te])}}}if(_(P))x(e.TEXTURE_CUBE_MAP);if(xe.__version=Ee.version,P.onUpdate)P.onUpdate(P)}Y.__version=P.version}function Qe(Y,P,fe,ye,Ee,xe){let ot=r.convert(fe.format,fe.colorSpace),We=r.convert(fe.type),Je=m(fe.internalFormat,ot,We,fe.colorSpace);if(!i.get(P).__hasExternalTextures){let De=Math.max(1,P.width>>xe),$e=Math.max(1,P.height>>xe);if(Ee===e.TEXTURE_3D||Ee===e.TEXTURE_2D_ARRAY)n.texImage3D(Ee,xe,Je,De,$e,P.depth,0,ot,We,null);else n.texImage2D(Ee,xe,Je,De,$e,0,ot,We,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,Y),Be(P))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,Ee,i.get(fe).__webglTexture,0,_e(P));else if(Ee===e.TEXTURE_2D||Ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ye,Ee,i.get(fe).__webglTexture,xe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ke(Y,P,fe){if(e.bindRenderbuffer(e.RENDERBUFFER,Y),P.depthBuffer){let ye=P.depthTexture,Ee=ye&&ye.isDepthTexture?ye.type:null,xe=T(P.stencilBuffer,Ee),ot=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,We=_e(P);if(Be(P))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,We,xe,P.width,P.height);else if(fe)e.renderbufferStorageMultisample(e.RENDERBUFFER,We,xe,P.width,P.height);else e.renderbufferStorage(e.RENDERBUFFER,xe,P.width,P.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ot,e.RENDERBUFFER,Y)}else{let ye=P.textures;for(let Ee=0;Ee<ye.length;Ee++){let xe=ye[Ee],ot=r.convert(xe.format,xe.colorSpace),We=r.convert(xe.type),Je=m(xe.internalFormat,ot,We,xe.colorSpace),ct=_e(P);if(fe&&Be(P)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,Je,P.width,P.height);else if(Be(P))l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,Je,P.width,P.height);else e.renderbufferStorage(e.RENDERBUFFER,Je,P.width,P.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ge(Y,P){if(P&&P.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,Y),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");if(!i.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0;ue(P.depthTexture,0);let ye=i.get(P.depthTexture).__webglTexture,Ee=_e(P);if(P.depthTexture.format===1026)if(Be(P))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ye,0,Ee);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ye,0);else if(P.depthTexture.format===1027)if(Be(P))l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ye,0,Ee);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ye,0);else throw Error("Unknown depthTexture format")}function Ye(Y){let P=i.get(Y),fe=Y.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==Y.depthTexture){let ye=Y.depthTexture;if(P.__depthDisposeCallback)P.__depthDisposeCallback();if(ye){let Ee=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ye.removeEventListener("dispose",Ee)};ye.addEventListener("dispose",Ee),P.__depthDisposeCallback=Ee}P.__boundDepthTexture=ye}if(Y.depthTexture&&!P.__autoAllocateDepthBuffer){if(fe)throw Error("target.depthTexture not supported in Cube render targets");Ge(P.__webglFramebuffer,Y)}else if(fe){P.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[ye]),P.__webglDepthbuffer[ye]===void 0)P.__webglDepthbuffer[ye]=e.createRenderbuffer(),Ke(P.__webglDepthbuffer[ye],Y,!1);else{let Ee=Y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer[ye];e.bindRenderbuffer(e.RENDERBUFFER,xe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,xe)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=e.createRenderbuffer(),Ke(P.__webglDepthbuffer,Y,!1);else{let ye=Y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=P.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,Ee)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function vt(Y,P,fe){let ye=i.get(Y);if(P!==void 0)Qe(ye.__webglFramebuffer,Y,Y.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(fe!==void 0)Ye(Y)}function rt(Y){let P=Y.texture,fe=i.get(Y),ye=i.get(P);Y.addEventListener("dispose",D);let Ee=Y.textures,xe=Y.isWebGLCubeRenderTarget===!0,ot=Ee.length>1;if(!ot){if(ye.__webglTexture===void 0)ye.__webglTexture=e.createTexture();ye.__version=P.version,a.memory.textures++}if(xe){fe.__webglFramebuffer=[];for(let We=0;We<6;We++)if(P.mipmaps&&P.mipmaps.length>0){fe.__webglFramebuffer[We]=[];for(let Je=0;Je<P.mipmaps.length;Je++)fe.__webglFramebuffer[We][Je]=e.createFramebuffer()}else fe.__webglFramebuffer[We]=e.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){fe.__webglFramebuffer=[];for(let We=0;We<P.mipmaps.length;We++)fe.__webglFramebuffer[We]=e.createFramebuffer()}else fe.__webglFramebuffer=e.createFramebuffer();if(ot)for(let We=0,Je=Ee.length;We<Je;We++){let ct=i.get(Ee[We]);if(ct.__webglTexture===void 0)ct.__webglTexture=e.createTexture(),a.memory.textures++}if(Y.samples>0&&Be(Y)===!1){fe.__webglMultisampledFramebuffer=e.createFramebuffer(),fe.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let We=0;We<Ee.length;We++){let Je=Ee[We];fe.__webglColorRenderbuffer[We]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,fe.__webglColorRenderbuffer[We]);let ct=r.convert(Je.format,Je.colorSpace),De=r.convert(Je.type),$e=m(Je.internalFormat,ct,De,Je.colorSpace,Y.isXRRenderTarget===!0),St=_e(Y);e.renderbufferStorageMultisample(e.RENDERBUFFER,St,$e,Y.width,Y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,fe.__webglColorRenderbuffer[We])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),Y.depthBuffer)fe.__webglDepthRenderbuffer=e.createRenderbuffer(),Ke(fe.__webglDepthRenderbuffer,Y,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(xe){n.bindTexture(e.TEXTURE_CUBE_MAP,ye.__webglTexture),ze(e.TEXTURE_CUBE_MAP,P);for(let We=0;We<6;We++)if(P.mipmaps&&P.mipmaps.length>0)for(let Je=0;Je<P.mipmaps.length;Je++)Qe(fe.__webglFramebuffer[We][Je],Y,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Je);else Qe(fe.__webglFramebuffer[We],Y,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0);if(_(P))x(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(ot){for(let We=0,Je=Ee.length;We<Je;We++){let ct=Ee[We],De=i.get(ct);if(n.bindTexture(e.TEXTURE_2D,De.__webglTexture),ze(e.TEXTURE_2D,ct),Qe(fe.__webglFramebuffer,Y,ct,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,0),_(ct))x(e.TEXTURE_2D)}n.unbindTexture()}else{let We=e.TEXTURE_2D;if(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)We=Y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(We,ye.__webglTexture),ze(We,P),P.mipmaps&&P.mipmaps.length>0)for(let Je=0;Je<P.mipmaps.length;Je++)Qe(fe.__webglFramebuffer[Je],Y,P,e.COLOR_ATTACHMENT0,We,Je);else Qe(fe.__webglFramebuffer,Y,P,e.COLOR_ATTACHMENT0,We,0);if(_(P))x(We);n.unbindTexture()}if(Y.depthBuffer)Ye(Y)}function we(Y){let P=Y.textures;for(let fe=0,ye=P.length;fe<ye;fe++){let Ee=P[fe];if(_(Ee)){let xe=Y.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,ot=i.get(Ee).__webglTexture;n.bindTexture(xe,ot),x(xe),n.unbindTexture()}}}let X=[],Ne=[];function te(Y){if(Y.samples>0){if(Be(Y)===!1){let{textures:P,width:fe,height:ye}=Y,Ee=e.COLOR_BUFFER_BIT,xe=Y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=i.get(Y),We=P.length>1;if(We)for(let Je=0;Je<P.length;Je++)n.bindFramebuffer(e.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Je,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ot.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Je,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Je=0;Je<P.length;Je++){if(Y.resolveDepthBuffer){if(Y.depthBuffer)Ee|=e.DEPTH_BUFFER_BIT;if(Y.stencilBuffer&&Y.resolveStencilBuffer)Ee|=e.STENCIL_BUFFER_BIT}if(We){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ot.__webglColorRenderbuffer[Je]);let ct=i.get(P[Je]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ct,0)}if(e.blitFramebuffer(0,0,fe,ye,0,0,fe,ye,Ee,e.NEAREST),h===!0){if(X.length=0,Ne.length=0,X.push(e.COLOR_ATTACHMENT0+Je),Y.depthBuffer&&Y.resolveDepthBuffer===!1)X.push(xe),Ne.push(xe),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ne);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,X)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),We)for(let Je=0;Je<P.length;Je++){n.bindFramebuffer(e.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Je,e.RENDERBUFFER,ot.__webglColorRenderbuffer[Je]);let ct=i.get(P[Je]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ot.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Je,e.TEXTURE_2D,ct,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&h){let P=Y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[P])}}}function _e(Y){return Math.min(s.maxSamples,Y.samples)}function Be(Y){let P=i.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function nt(Y){let P=a.render.frame;if(u.get(Y)!==P)u.set(Y,P),Y.update()}function Ze(Y,P){let{colorSpace:fe,format:ye,type:Ee}=Y;if(Y.isCompressedTexture===!0||Y.isVideoTexture===!0)return P;if(fe!=="srgb-linear"&&fe!=="")if(Rt.getTransfer(fe)==="srgb"){if(ye!==1023||Ee!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",fe);return P}function et(Y){if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement)c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height;else if(typeof VideoFrame<"u"&&Y instanceof VideoFrame)c.width=Y.displayWidth,c.height=Y.displayHeight;else c.width=Y.width,c.height=Y.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=R,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=he,this.setTextureCube=Ie,this.rebindTextures=vt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=Be}function Sp(e,t){function n(i,s=""){let r,a=Rt.getTransfer(s);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1024)return e.LUMINANCE;if(i===1025)return e.LUMINANCE_ALPHA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a==="srgb")if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return a==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return a==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===1020)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}class Ml extends en{constructor(e=[]){super();this.isArrayCamera=!0,this.cameras=e}}class An extends fn{constructor(){super();this.isGroup=!0,this.type="Group"}}var wp={type:"move"};class tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let y of e.hand.values()){let S=t.getJointPose(y,n),_=this._getHandJoint(h,y);if(S!==null)_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius;_.visible=S!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),g=0.02,p=0.005;if(h.inputState.pinching&&d>g+p)h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!h.inputState.pinching&&d<=g-p)h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(l!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity)l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity);else l.hasLinearVelocity=!1;if(s.angularVelocity)l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity);else l.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(wp)}}}if(a!==null)a.visible=i!==null;if(l!==null)l.visible=s!==null;if(h!==null)h.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Tp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ap=`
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

}`;class bl{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new qt,s=e.properties.get(i);if(s.__webglTexture=t.texture,t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=i}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:Tp,fragmentShader:Ap,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Bt(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sl extends mi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,g=null,p=null,y=new bl,S=t.getContextAttributes(),_=null,x=null,m=[],T=[],C=new Pe,V=null,D=new en;D.layers.enable(1),D.viewport=new Ut;let E=new en;E.layers.enable(2),E.viewport=new Ut;let q=[D,E],Q=new Ml;Q.layers.enable(1),Q.layers.enable(2);let M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Me){let Fe=m[Me];if(Fe===void 0)Fe=new tr,m[Me]=Fe;return Fe.getTargetRaySpace()},this.getControllerGrip=function(Me){let Fe=m[Me];if(Fe===void 0)Fe=new tr,m[Me]=Fe;return Fe.getGripSpace()},this.getHand=function(Me){let Fe=m[Me];if(Fe===void 0)Fe=new tr,m[Me]=Fe;return Fe.getHandSpace()};function K(Me){let Fe=T.indexOf(Me.inputSource);if(Fe===-1)return;let Qe=m[Fe];if(Qe!==void 0)Qe.update(Me.inputSource,Me.frame,h||r),Qe.dispatchEvent({type:Me.type,data:Me.inputSource})}function oe(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",oe),i.removeEventListener("inputsourceschange",ue);for(let Me=0;Me<m.length;Me++){let Fe=T[Me];if(Fe===null)continue;T[Me]=null,m[Me].disconnect(Fe)}M=null,R=null,y.reset(),e.setRenderTarget(_),g=null,d=null,u=null,i=null,x=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(V),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Me){if(s=Me,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Me){if(a=Me,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Me){h=Me},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Me){if(i=Me,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",oe),i.addEventListener("inputsourceschange",ue),S.xrCompatible!==!0)await t.makeXRCompatible();if(V=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){let Fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,Fe),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new on(g.framebufferWidth,g.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let Fe=null,Qe=null,Ke=null;if(S.depth)Ke=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=S.stencil?1027:1026,Qe=S.stencil?1020:1014;let Ge={colorFormat:t.RGBA8,depthFormat:Ke,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ge),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new on(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Wi(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await i.requestReferenceSpace(a),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ue(Me){for(let Fe=0;Fe<Me.removed.length;Fe++){let Qe=Me.removed[Fe],Ke=T.indexOf(Qe);if(Ke>=0)T[Ke]=null,m[Ke].disconnect(Qe)}for(let Fe=0;Fe<Me.added.length;Fe++){let Qe=Me.added[Fe],Ke=T.indexOf(Qe);if(Ke===-1){for(let Ye=0;Ye<m.length;Ye++)if(Ye>=T.length){T.push(Qe),Ke=Ye;break}else if(T[Ye]===null){T[Ye]=Qe,Ke=Ye;break}if(Ke===-1)break}let Ge=m[Ke];if(Ge)Ge.connect(Qe)}}let me=new j,he=new j;function Ie(Me,Fe,Qe){me.setFromMatrixPosition(Fe.matrixWorld),he.setFromMatrixPosition(Qe.matrixWorld);let Ke=me.distanceTo(he),Ge=Fe.projectionMatrix.elements,Ye=Qe.projectionMatrix.elements,vt=Ge[14]/(Ge[10]-1),rt=Ge[14]/(Ge[10]+1),we=(Ge[9]+1)/Ge[5],X=(Ge[9]-1)/Ge[5],Ne=(Ge[8]-1)/Ge[0],te=(Ye[8]+1)/Ye[0],_e=vt*Ne,Be=vt*te,nt=Ke/(-Ne+te),Ze=nt*-Ne;if(Fe.matrixWorld.decompose(Me.position,Me.quaternion,Me.scale),Me.translateX(Ze),Me.translateZ(nt),Me.matrixWorld.compose(Me.position,Me.quaternion,Me.scale),Me.matrixWorldInverse.copy(Me.matrixWorld).invert(),Ge[10]===-1)Me.projectionMatrix.copy(Fe.projectionMatrix),Me.projectionMatrixInverse.copy(Fe.projectionMatrixInverse);else{let et=vt+nt,Y=rt+nt,P=_e-Ze,fe=Be+(Ke-Ze),ye=we*rt/Y*et,Ee=X*rt/Y*et;Me.projectionMatrix.makePerspective(P,fe,ye,Ee,et,Y),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert()}}function ce(Me,Fe){if(Fe===null)Me.matrixWorld.copy(Me.matrix);else Me.matrixWorld.multiplyMatrices(Fe.matrixWorld,Me.matrix);Me.matrixWorldInverse.copy(Me.matrixWorld).invert()}this.updateCamera=function(Me){if(i===null)return;let{near:Fe,far:Qe}=Me;if(y.texture!==null){if(y.depthNear>0)Fe=y.depthNear;if(y.depthFar>0)Qe=y.depthFar}if(Q.near=E.near=D.near=Fe,Q.far=E.far=D.far=Qe,M!==Q.near||R!==Q.far)i.updateRenderState({depthNear:Q.near,depthFar:Q.far}),M=Q.near,R=Q.far;let Ke=Me.parent,Ge=Q.cameras;ce(Q,Ke);for(let Ye=0;Ye<Ge.length;Ye++)ce(Ge[Ye],Ke);if(Ge.length===2)Ie(Q,D,E);else Q.projectionMatrix.copy(D.projectionMatrix);Oe(Me,Q,Ke)};function Oe(Me,Fe,Qe){if(Qe===null)Me.matrix.copy(Fe.matrixWorld);else Me.matrix.copy(Qe.matrixWorld),Me.matrix.invert(),Me.matrix.multiply(Fe.matrixWorld);if(Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.updateMatrixWorld(!0),Me.projectionMatrix.copy(Fe.projectionMatrix),Me.projectionMatrixInverse.copy(Fe.projectionMatrixInverse),Me.isPerspectiveCamera)Me.fov=oo*2*Math.atan(1/Me.projectionMatrix.elements[5]),Me.zoom=1}this.getCamera=function(){return Q},this.getFoveation=function(){if(d===null&&g===null)return;return l},this.setFoveation=function(Me){if(l=Me,d!==null)d.fixedFoveation=Me;if(g!==null&&g.fixedFoveation!==void 0)g.fixedFoveation=Me},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Q)};let Ve=null;function ze(Me,Fe){if(c=Fe.getViewerPose(h||r),p=Fe,c!==null){let Qe=c.views;if(g!==null)e.setRenderTargetFramebuffer(x,g.framebuffer),e.setRenderTarget(x);let Ke=!1;if(Qe.length!==Q.cameras.length)Q.cameras.length=0,Ke=!0;for(let Ye=0;Ye<Qe.length;Ye++){let vt=Qe[Ye],rt=null;if(g!==null)rt=g.getViewport(vt);else{let X=u.getViewSubImage(d,vt);if(rt=X.viewport,Ye===0)e.setRenderTargetTextures(x,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(x)}let we=q[Ye];if(we===void 0)we=new en,we.layers.enable(Ye),we.viewport=new Ut,q[Ye]=we;if(we.matrix.fromArray(vt.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(vt.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(rt.x,rt.y,rt.width,rt.height),Ye===0)Q.matrix.copy(we.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale);if(Ke===!0)Q.cameras.push(we)}let Ge=i.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){let Ye=u.getDepthInformation(Qe[0]);if(Ye&&Ye.isValid&&Ye.texture)y.init(e,Ye,i.renderState)}}for(let Qe=0;Qe<m.length;Qe++){let Ke=T[Qe],Ge=m[Qe];if(Ke!==null&&Ge!==void 0)Ge.update(Ke,Fe,h||r)}if(Ve)Ve(Me,Fe);if(Fe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Fe});p=null}let at=new hl;at.setAnimationLoop(ze),this.setAnimationLoop=function(Me){Ve=Me},this.dispose=function(){}}}var ui=new En,Ep=new At;function Rp(e,t){function n(_,x){if(_.matrixAutoUpdate===!0)_.updateMatrix();x.value.copy(_.matrix)}function i(_,x){if(x.color.getRGB(_.fogColor.value,al(e)),x.isFog)_.fogNear.value=x.near,_.fogFar.value=x.far;else if(x.isFogExp2)_.fogDensity.value=x.density}function s(_,x,m,T,C){if(x.isMeshBasicMaterial)r(_,x);else if(x.isMeshLambertMaterial)r(_,x);else if(x.isMeshToonMaterial)r(_,x),d(_,x);else if(x.isMeshPhongMaterial)r(_,x),u(_,x);else if(x.isMeshStandardMaterial){if(r(_,x),g(_,x),x.isMeshPhysicalMaterial)p(_,x,C)}else if(x.isMeshMatcapMaterial)r(_,x),y(_,x);else if(x.isMeshDepthMaterial)r(_,x);else if(x.isMeshDistanceMaterial)r(_,x),S(_,x);else if(x.isMeshNormalMaterial)r(_,x);else if(x.isLineBasicMaterial){if(a(_,x),x.isLineDashedMaterial)l(_,x)}else if(x.isPointsMaterial)h(_,x,m,T);else if(x.isSpriteMaterial)c(_,x);else if(x.isShadowMaterial)_.color.value.copy(x.color),_.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function r(_,x){if(_.opacity.value=x.opacity,x.color)_.diffuse.value.copy(x.color);if(x.emissive)_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)_.map.value=x.map,n(x.map,_.mapTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform);if(x.bumpMap){if(_.bumpMap.value=x.bumpMap,n(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===1)_.bumpScale.value*=-1}if(x.normalMap){if(_.normalMap.value=x.normalMap,n(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===1)_.normalScale.value.negate()}if(x.displacementMap)_.displacementMap.value=x.displacementMap,n(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias;if(x.emissiveMap)_.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,_.emissiveMapTransform);if(x.specularMap)_.specularMap.value=x.specularMap,n(x.specularMap,_.specularMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest;let m=t.get(x),{envMap:T,envMapRotation:C}=m;if(T){if(_.envMap.value=T,ui.copy(C),ui.x*=-1,ui.y*=-1,ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1)ui.y*=-1,ui.z*=-1;_.envMapRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(ui)),_.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio}if(x.lightMap)_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,_.lightMapTransform);if(x.aoMap)_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,_.aoMapTransform)}function a(_,x){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map)_.map.value=x.map,n(x.map,_.mapTransform)}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,m,T){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*m,_.scale.value=T*0.5,x.map)_.map.value=x.map,n(x.map,_.uvTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest}function c(_,x){if(_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map)_.map.value=x.map,n(x.map,_.mapTransform);if(x.alphaMap)_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform);if(x.alphaTest>0)_.alphaTest.value=x.alphaTest}function u(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,0.0001)}function d(_,x){if(x.gradientMap)_.gradientMap.value=x.gradientMap}function g(_,x){if(_.metalness.value=x.metalness,x.metalnessMap)_.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=x.roughness,x.roughnessMap)_.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,_.roughnessMapTransform);if(x.envMap)_.envMapIntensity.value=x.envMapIntensity}function p(_,x,m){if(_.ior.value=x.ior,x.sheen>0){if(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)_.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,_.sheenColorMapTransform);if(x.sheenRoughnessMap)_.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)_.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,_.clearcoatMapTransform);if(x.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(_.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)_.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)_.dispersion.value=x.dispersion;if(x.iridescence>0){if(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)_.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,_.iridescenceMapTransform);if(x.iridescenceThicknessMap)_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(x.transmission>0){if(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),x.transmissionMap)_.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=x.thickness,x.thicknessMap)_.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)_.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap)_.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,_.specularColorMapTransform);if(x.specularIntensityMap)_.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,_.specularIntensityMapTransform)}function y(_,x){if(x.matcap)_.matcap.value=x.matcap}function S(_,x){let m=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cp(e,t,n,i){let s={},r={},a=[],l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function h(m,T){let C=T.program;i.uniformBlockBinding(m,C)}function c(m,T){let C=s[m.id];if(C===void 0)y(m),C=u(m),s[m.id]=C,m.addEventListener("dispose",_);let V=T.program;i.updateUBOMapping(m,V);let D=t.render.frame;if(r[m.id]!==D)g(m),r[m.id]=D}function u(m){let T=d();m.__bindingPointIndex=T;let C=e.createBuffer(),{__size:V,usage:D}=m;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,V,D),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,C),C}function d(){for(let m=0;m<l;m++)if(a.indexOf(m)===-1)return a.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(m){let T=s[m.id],{uniforms:C,__cache:V}=m;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let D=0,E=C.length;D<E;D++){let q=Array.isArray(C[D])?C[D]:[C[D]];for(let Q=0,M=q.length;Q<M;Q++){let R=q[Q];if(p(R,D,Q,V)===!0){let K=R.__offset,oe=Array.isArray(R.value)?R.value:[R.value],ue=0;for(let me=0;me<oe.length;me++){let he=oe[me],Ie=S(he);if(typeof he==="number"||typeof he==="boolean")R.__data[0]=he,e.bufferSubData(e.UNIFORM_BUFFER,K+ue,R.__data);else if(he.isMatrix3)R.__data[0]=he.elements[0],R.__data[1]=he.elements[1],R.__data[2]=he.elements[2],R.__data[3]=0,R.__data[4]=he.elements[3],R.__data[5]=he.elements[4],R.__data[6]=he.elements[5],R.__data[7]=0,R.__data[8]=he.elements[6],R.__data[9]=he.elements[7],R.__data[10]=he.elements[8],R.__data[11]=0;else he.toArray(R.__data,ue),ue+=Ie.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,K,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(m,T,C,V){let D=m.value,E=T+"_"+C;if(V[E]===void 0){if(typeof D==="number"||typeof D==="boolean")V[E]=D;else V[E]=D.clone();return!0}else{let q=V[E];if(typeof D==="number"||typeof D==="boolean"){if(q!==D)return V[E]=D,!0}else if(q.equals(D)===!1)return q.copy(D),!0}return!1}function y(m){let T=m.uniforms,C=0,V=16;for(let E=0,q=T.length;E<q;E++){let Q=Array.isArray(T[E])?T[E]:[T[E]];for(let M=0,R=Q.length;M<R;M++){let K=Q[M],oe=Array.isArray(K.value)?K.value:[K.value];for(let ue=0,me=oe.length;ue<me;ue++){let he=oe[ue],Ie=S(he),ce=C%V,Oe=ce%Ie.boundary,Ve=ce+Oe;if(C+=Oe,Ve!==0&&V-Ve<Ie.storage)C+=V-Ve;K.__data=new Float32Array(Ie.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=C,C+=Ie.storage}}}let D=C%V;if(D>0)C+=V-D;return m.__size=C,m.__cache={},this}function S(m){let T={boundary:0,storage:0};if(typeof m==="number"||typeof m==="boolean")T.boundary=4,T.storage=4;else if(m.isVector2)T.boundary=8,T.storage=8;else if(m.isVector3||m.isColor)T.boundary=16,T.storage=12;else if(m.isVector4)T.boundary=16,T.storage=16;else if(m.isMatrix3)T.boundary=48,T.storage=48;else if(m.isMatrix4)T.boundary=64,T.storage=64;else if(m.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m);return T}function _(m){let T=m.target;T.removeEventListener("dispose",_);let C=a.indexOf(T.__bindingPointIndex);a.splice(C,1),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let m in s)e.deleteBuffer(s[m]);a=[],s={},r={}}return{bind:h,update:c,dispose:x}}class To{constructor(e={}){let{canvas:t=Cc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let g=new Uint32Array(4),p=new Int32Array(4),y=null,S=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let m=this,T=!1,C=0,V=0,D=null,E=-1,q=null,Q=new Ut,M=new Ut,R=null,K=new yt(0),oe=0,{width:ue,height:me}=t,he=1,Ie=null,ce=null,Oe=new Ut(0,0,ue,me),Ve=new Ut(0,0,ue,me),ze=!1,at=new _s,Me=!1,Fe=!1,Qe=new At,Ke=new At,Ge=new j,Ye=new Ut,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function we(){return D===null?he:1}let X=n;function Ne(b,I){return t.getContext(b,I)}try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine","three.js r169");if(t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",o,!1),X===null){if(X=Ne("webgl2",b),X===null)if(Ne("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let te,_e,Be,nt,Ze,et,Y,P,fe,ye,Ee,xe,ot,We,Je,ct,De,$e,St,ft,tt,dt,gt,pt;function ie(){if(te=new Xf(X),te.init(),dt=new Sp(X,te),_e=new zf(X,te,e,dt),Be=new yp(X),_e.reverseDepthBuffer)Be.buffers.depth.setReversed(!0);nt=new Zf(X),Ze=new ap,et=new bp(X,te,Be,Ze,_e,dt,nt),Y=new Gf(m),P=new Vf(m),fe=new eh(X),gt=new Bf(X,fe),ye=new qf(X,fe,nt,gt),Ee=new $f(X,ye,fe,nt),St=new Jf(X,_e,et),ct=new kf(Ze),xe=new op(m,Y,P,te,_e,gt,ct),ot=new Rp(m,Ze),We=new cp,Je=new mp(te),$e=new Ff(m,Y,P,Be,Ee,d,l),De=new _p(m,Ee,_e),pt=new Cp(X,nt,_e,Be),ft=new Of(X,te,nt),tt=new Yf(X,te,nt),nt.programs=xe.programs,m.capabilities=_e,m.extensions=te,m.properties=Ze,m.renderLists=We,m.shadowMap=De,m.state=Be,m.info=nt}ie();let Ue=new Sl(m,X);this.xr=Ue,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let b=te.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=te.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(b){if(b===void 0)return;he=b,this.setSize(ue,me,!1)},this.getSize=function(b){return b.set(ue,me)},this.setSize=function(b,I,B=!0){if(Ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ue=b,me=I,t.width=Math.floor(b*he),t.height=Math.floor(I*he),B===!0)t.style.width=b+"px",t.style.height=I+"px";this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(ue*he,me*he).floor()},this.setDrawingBufferSize=function(b,I,B){ue=b,me=I,he=B,t.width=Math.floor(b*B),t.height=Math.floor(I*B),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,I,B,G){if(b.isVector4)Oe.set(b.x,b.y,b.z,b.w);else Oe.set(b,I,B,G);Be.viewport(Q.copy(Oe).multiplyScalar(he).round())},this.getScissor=function(b){return b.copy(Ve)},this.setScissor=function(b,I,B,G){if(b.isVector4)Ve.set(b.x,b.y,b.z,b.w);else Ve.set(b,I,B,G);Be.scissor(M.copy(Ve).multiplyScalar(he).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(b){Be.setScissorTest(ze=b)},this.setOpaqueSort=function(b){Ie=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(b=!0,I=!0,B=!0){let G=0;if(b){let H=!1;if(D!==null){let le=D.texture.format;H=le===1033||le===1031||le===1029}if(H){let le=D.texture.type,ge=le===1009||le===1014||le===1012||le===1020||le===1017||le===1018,Se=$e.getClearColor(),Ae=$e.getClearAlpha(),{r:Ce,g:ke,b:Le}=Se;if(ge)g[0]=Ce,g[1]=ke,g[2]=Le,g[3]=Ae,X.clearBufferuiv(X.COLOR,0,g);else p[0]=Ce,p[1]=ke,p[2]=Le,p[3]=Ae,X.clearBufferiv(X.COLOR,0,p)}else G|=X.COLOR_BUFFER_BIT}if(I)G|=X.DEPTH_BUFFER_BIT,X.clearDepth(this.capabilities.reverseDepthBuffer?0:1);if(B)G|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);X.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",o,!1),We.dispose(),Je.dispose(),Ze.dispose(),Y.dispose(),P.dispose(),Ee.dispose(),gt.dispose(),pt.dispose(),xe.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",N),Ue.removeEventListener("sessionend",J),W.stop()};function be(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=nt.autoReset,I=De.enabled,B=De.autoUpdate,G=De.needsUpdate,H=De.type;ie(),nt.autoReset=b,De.enabled=I,De.autoUpdate=B,De.needsUpdate=G,De.type=H}function o(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function f(b){let I=b.target;I.removeEventListener("dispose",f),v(I)}function v(b){w(b),Ze.remove(b)}function w(b){let I=Ze.get(b).programs;if(I!==void 0){if(I.forEach(function(B){xe.releaseProgram(B)}),b.isShaderMaterial)xe.releaseShaderCache(b)}}this.renderBufferDirect=function(b,I,B,G,H,le){if(I===null)I=vt;let ge=H.isMesh&&H.matrixWorld.determinant()<0,Se=ae(b,I,B,G,H);Be.setMaterial(G,ge);let Ae=B.index,Ce=1;if(G.wireframe===!0){if(Ae=ye.getWireframeAttribute(B),Ae===void 0)return;Ce=2}let ke=B.drawRange,Le=B.attributes.position,it=ke.start*Ce,pe=(ke.start+ke.count)*Ce;if(le!==null)it=Math.max(it,le.start*Ce),pe=Math.min(pe,(le.start+le.count)*Ce);if(Ae!==null)it=Math.max(it,0),pe=Math.min(pe,Ae.count);else if(Le!==void 0&&Le!==null)it=Math.max(it,0),pe=Math.min(pe,Le.count);let Re=pe-it;if(Re<0||Re===1/0)return;gt.setup(H,G,Se,B,Ae);let je,Xe=ft;if(Ae!==null)je=fe.get(Ae),Xe=tt,Xe.setIndex(je);if(H.isMesh)if(G.wireframe===!0)Be.setLineWidth(G.wireframeLinewidth*we()),Xe.setMode(X.LINES);else Xe.setMode(X.TRIANGLES);else if(H.isLine){let ve=G.linewidth;if(ve===void 0)ve=1;if(Be.setLineWidth(ve*we()),H.isLineSegments)Xe.setMode(X.LINES);else if(H.isLineLoop)Xe.setMode(X.LINE_LOOP);else Xe.setMode(X.LINE_STRIP)}else if(H.isPoints)Xe.setMode(X.POINTS);else if(H.isSprite)Xe.setMode(X.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Xe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(!te.get("WEBGL_multi_draw")){let{_multiDrawStarts:ve,_multiDrawCounts:He,_multiDrawCount:st}=H,ht=Ae?fe.get(Ae).bytesPerElement:1,mt=Ze.get(G).currentProgram.getUniforms();for(let Mt=0;Mt<st;Mt++)mt.setValue(X,"_gl_DrawID",Mt),Xe.render(ve[Mt]/ht,He[Mt])}else Xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)Xe.renderInstances(it,Re,H.count);else if(B.isInstancedBufferGeometry){let ve=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,He=Math.min(B.instanceCount,ve);Xe.renderInstances(it,Re,He)}else Xe.render(it,Re)};function A(b,I,B){if(b.transparent===!0&&b.side===2&&b.forceSinglePass===!1)b.side=1,b.needsUpdate=!0,Z(b,I,B),b.side=0,b.needsUpdate=!0,Z(b,I,B),b.side=2;else Z(b,I,B)}this.compile=function(b,I,B=null){if(B===null)B=b;if(S=Je.get(B),S.init(I),x.push(S),B.traverseVisible(function(H){if(H.isLight&&H.layers.test(I.layers)){if(S.pushLight(H),H.castShadow)S.pushShadow(H)}}),b!==B)b.traverseVisible(function(H){if(H.isLight&&H.layers.test(I.layers)){if(S.pushLight(H),H.castShadow)S.pushShadow(H)}});S.setupLights();let G=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let le=H.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let Se=le[ge];A(Se,B,H),G.add(Se)}else A(le,B,H),G.add(le)}),x.pop(),S=null,G},this.compileAsync=function(b,I,B=null){let G=this.compile(b,I,B);return new Promise((H)=>{function le(){if(G.forEach(function(ge){if(Ze.get(ge).currentProgram.isReady())G.delete(ge)}),G.size===0){H(b);return}setTimeout(le,10)}if(te.get("KHR_parallel_shader_compile")!==null)le();else setTimeout(le,10)})};let L=null;function F(b){if(L)L(b)}function N(){W.stop()}function J(){W.start()}let W=new hl;if(W.setAnimationLoop(F),typeof self<"u")W.setContext(self);this.setAnimationLoop=function(b){L=b,Ue.setAnimationLoop(b),b===null?W.stop():W.start()},Ue.addEventListener("sessionstart",N),Ue.addEventListener("sessionend",J),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(Ue.enabled===!0&&Ue.isPresenting===!0){if(Ue.cameraAutoUpdate===!0)Ue.updateCamera(I);I=Ue.getCamera()}if(b.isScene===!0)b.onBeforeRender(m,b,I,D);if(S=Je.get(b,x.length),S.init(I),x.push(S),Ke.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),at.setFromProjectionMatrix(Ke),Fe=this.localClippingEnabled,Me=ct.init(this.clippingPlanes,Fe),y=We.get(b,_.length),y.init(),_.push(y),Ue.enabled===!0&&Ue.isPresenting===!0){let le=m.xr.getDepthSensingMesh();if(le!==null)z(le,I,-1/0,m.sortObjects)}if(z(b,I,0,m.sortObjects),y.finish(),m.sortObjects===!0)y.sort(Ie,ce);if(rt=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,rt)$e.addToRenderList(y,b);if(this.info.render.frame++,Me===!0)ct.beginShadows();let B=S.state.shadowsArray;if(De.render(B,b,I),Me===!0)ct.endShadows();if(this.info.autoReset===!0)this.info.reset();let G=y.opaque,H=y.transmissive;if(S.setupLights(),I.isArrayCamera){let le=I.cameras;if(H.length>0)for(let ge=0,Se=le.length;ge<Se;ge++){let Ae=le[ge];k(G,H,b,Ae)}if(rt)$e.render(b);for(let ge=0,Se=le.length;ge<Se;ge++){let Ae=le[ge];O(y,b,Ae,Ae.viewport)}}else{if(H.length>0)k(G,H,b,I);if(rt)$e.render(b);O(y,b,I)}if(D!==null)et.updateMultisampleRenderTarget(D),et.updateRenderTargetMipmap(D);if(b.isScene===!0)b.onAfterRender(m,b,I);if(gt.resetDefaultState(),E=-1,q=null,x.pop(),x.length>0){if(S=x[x.length-1],Me===!0)ct.setGlobalState(m.clippingPlanes,S.state.camera)}else S=null;if(_.pop(),_.length>0)y=_[_.length-1];else y=null};function z(b,I,B,G){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(I)}else if(b.isLight){if(S.pushLight(b),b.castShadow)S.pushShadow(b)}else if(b.isSprite){if(!b.frustumCulled||at.intersectsSprite(b)){if(G)Ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ke);let ge=Ee.update(b),Se=b.material;if(Se.visible)y.push(b,ge,Se,B,Ye.z,null)}}else if(b.isMesh||b.isLine||b.isPoints){if(!b.frustumCulled||at.intersectsObject(b)){let ge=Ee.update(b),Se=b.material;if(G){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Ye.copy(b.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Ye.copy(ge.boundingSphere.center)}Ye.applyMatrix4(b.matrixWorld).applyMatrix4(Ke)}if(Array.isArray(Se)){let Ae=ge.groups;for(let Ce=0,ke=Ae.length;Ce<ke;Ce++){let Le=Ae[Ce],it=Se[Le.materialIndex];if(it&&it.visible)y.push(b,ge,it,B,Ye.z,Le)}}else if(Se.visible)y.push(b,ge,Se,B,Ye.z,null)}}}let le=b.children;for(let ge=0,Se=le.length;ge<Se;ge++)z(le[ge],I,B,G)}function O(b,I,B,G){let{opaque:H,transmissive:le,transparent:ge}=b;if(S.setupLightsView(B),Me===!0)ct.setGlobalState(m.clippingPlanes,B);if(G)Be.viewport(Q.copy(G));if(H.length>0)ee(H,I,B);if(le.length>0)ee(le,I,B);if(ge.length>0)ee(ge,I,B);Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function k(b,I,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0)S.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace});let le=S.state.transmissionRenderTarget[G.id],ge=G.viewport||Q;le.setSize(ge.z,ge.w);let Se=m.getRenderTarget();if(m.setRenderTarget(le),m.getClearColor(K),oe=m.getClearAlpha(),oe<1)m.setClearColor(16777215,0.5);if(m.clear(),rt)$e.render(B);let Ae=m.toneMapping;m.toneMapping=0;let Ce=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(S.setupLightsView(G),Me===!0)ct.setGlobalState(m.clippingPlanes,G);if(ee(b,B,G),et.updateMultisampleRenderTarget(le),et.updateRenderTargetMipmap(le),te.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Le=0,it=I.length;Le<it;Le++){let pe=I[Le],{object:Re,geometry:je,material:Xe,group:ve}=pe;if(Xe.side===2&&Re.layers.test(G.layers)){let He=Xe.side;Xe.side=1,Xe.needsUpdate=!0,U(Re,B,G,je,Xe,ve),Xe.side=He,Xe.needsUpdate=!0,ke=!0}}if(ke===!0)et.updateMultisampleRenderTarget(le),et.updateRenderTargetMipmap(le)}if(m.setRenderTarget(Se),m.setClearColor(K,oe),Ce!==void 0)G.viewport=Ce;m.toneMapping=Ae}function ee(b,I,B){let G=I.isScene===!0?I.overrideMaterial:null;for(let H=0,le=b.length;H<le;H++){let ge=b[H],{object:Se,geometry:Ae}=ge,Ce=G===null?ge.material:G,ke=ge.group;if(Se.layers.test(B.layers))U(Se,I,B,Ae,Ce,ke)}}function U(b,I,B,G,H,le){if(b.onBeforeRender(m,I,B,G,H,le),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(m,I,B,G,b,le),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1)H.side=1,H.needsUpdate=!0,m.renderBufferDirect(B,I,G,H,b,le),H.side=0,H.needsUpdate=!0,m.renderBufferDirect(B,I,G,H,b,le),H.side=2;else m.renderBufferDirect(B,I,G,H,b,le);b.onAfterRender(m,I,B,G,H,le)}function Z(b,I,B){if(I.isScene!==!0)I=vt;let G=Ze.get(b),H=S.state.lights,le=S.state.shadowsArray,ge=H.state.version,Se=xe.getParameters(b,H.state,le,I,B),Ae=xe.getProgramCacheKey(Se),Ce=G.programs;if(G.environment=b.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(b.isMeshStandardMaterial?P:Y).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Ce===void 0)b.addEventListener("dispose",f),Ce=new Map,G.programs=Ce;let ke=Ce.get(Ae);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===ge)return ne(b,Se),ke}else Se.uniforms=xe.getUniforms(b),b.onBeforeCompile(Se,m),ke=xe.acquireProgram(Se,Ae),Ce.set(Ae,ke),G.uniforms=Se.uniforms;let Le=G.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Le.clippingPlanes=ct.uniform;if(ne(b,Se),G.needsLights=de(b),G.lightsStateVersion=ge,G.needsLights)Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.directionalShadowMap.value=H.state.directionalShadowMap,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotShadowMap.value=H.state.spotShadowMap,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMap.value=H.state.pointShadowMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix;return G.currentProgram=ke,G.uniformsList=null,ke}function se(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=hs.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function ne(b,I){let B=Ze.get(b);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function ae(b,I,B,G,H){if(I.isScene!==!0)I=vt;et.resetTextureUnits();let le=I.fog,ge=G.isMeshStandardMaterial?I.environment:null,Se=D===null?m.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:"srgb-linear",Ae=(G.isMeshStandardMaterial?P:Y).get(G.envMap||ge),Ce=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,ke=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!B.morphAttributes.position,it=!!B.morphAttributes.normal,pe=!!B.morphAttributes.color,Re=0;if(G.toneMapped){if(D===null||D.isXRRenderTarget===!0)Re=m.toneMapping}let je=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Xe=je!==void 0?je.length:0,ve=Ze.get(G),He=S.state.lights;if(Me===!0){if(Fe===!0||b!==q){let Yt=b===q&&G.id===E;ct.setState(G,b,Yt)}}let st=!1;if(G.version===ve.__version){if(ve.needsLights&&ve.lightsStateVersion!==He.state.version)st=!0;else if(ve.outputColorSpace!==Se)st=!0;else if(H.isBatchedMesh&&ve.batching===!1)st=!0;else if(!H.isBatchedMesh&&ve.batching===!0)st=!0;else if(H.isBatchedMesh&&ve.batchingColor===!0&&H.colorTexture===null)st=!0;else if(H.isBatchedMesh&&ve.batchingColor===!1&&H.colorTexture!==null)st=!0;else if(H.isInstancedMesh&&ve.instancing===!1)st=!0;else if(!H.isInstancedMesh&&ve.instancing===!0)st=!0;else if(H.isSkinnedMesh&&ve.skinning===!1)st=!0;else if(!H.isSkinnedMesh&&ve.skinning===!0)st=!0;else if(H.isInstancedMesh&&ve.instancingColor===!0&&H.instanceColor===null)st=!0;else if(H.isInstancedMesh&&ve.instancingColor===!1&&H.instanceColor!==null)st=!0;else if(H.isInstancedMesh&&ve.instancingMorph===!0&&H.morphTexture===null)st=!0;else if(H.isInstancedMesh&&ve.instancingMorph===!1&&H.morphTexture!==null)st=!0;else if(ve.envMap!==Ae)st=!0;else if(G.fog===!0&&ve.fog!==le)st=!0;else if(ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==ct.numPlanes||ve.numIntersection!==ct.numIntersection))st=!0;else if(ve.vertexAlphas!==Ce)st=!0;else if(ve.vertexTangents!==ke)st=!0;else if(ve.morphTargets!==Le)st=!0;else if(ve.morphNormals!==it)st=!0;else if(ve.morphColors!==pe)st=!0;else if(ve.toneMapping!==Re)st=!0;else if(ve.morphTargetsCount!==Xe)st=!0}else st=!0,ve.__version=G.version;let ht=ve.currentProgram;if(st===!0)ht=Z(G,I,H);let mt=!1,Mt=!1,bt=!1,Tt=ht.getUniforms(),jt=ve.uniforms;if(Be.useProgram(ht.program))mt=!0,Mt=!0,bt=!0;if(G.id!==E)E=G.id,Mt=!0;if(mt||q!==b){if(_e.reverseDepthBuffer)Qe.copy(b.projectionMatrix),Ic(Qe),Lc(Qe),Tt.setValue(X,"projectionMatrix",Qe);else Tt.setValue(X,"projectionMatrix",b.projectionMatrix);Tt.setValue(X,"viewMatrix",b.matrixWorldInverse);let Yt=Tt.map.cameraPosition;if(Yt!==void 0)Yt.setValue(X,Ge.setFromMatrixPosition(b.matrixWorld));if(_e.logarithmicDepthBuffer)Tt.setValue(X,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)Tt.setValue(X,"isOrthographic",b.isOrthographicCamera===!0);if(q!==b)q=b,Mt=!0,bt=!0}if(H.isSkinnedMesh){Tt.setOptional(X,H,"bindMatrix"),Tt.setOptional(X,H,"bindMatrixInverse");let Yt=H.skeleton;if(Yt){if(Yt.boneTexture===null)Yt.computeBoneTexture();Tt.setValue(X,"boneTexture",Yt.boneTexture,et)}}if(H.isBatchedMesh){if(Tt.setOptional(X,H,"batchingTexture"),Tt.setValue(X,"batchingTexture",H._matricesTexture,et),Tt.setOptional(X,H,"batchingIdTexture"),Tt.setValue(X,"batchingIdTexture",H._indirectTexture,et),Tt.setOptional(X,H,"batchingColorTexture"),H._colorsTexture!==null)Tt.setValue(X,"batchingColorTexture",H._colorsTexture,et)}let $n=B.morphAttributes;if($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)St.update(H,B,ht);if(Mt||ve.receiveShadow!==H.receiveShadow)ve.receiveShadow=H.receiveShadow,Tt.setValue(X,"receiveShadow",H.receiveShadow);if(G.isMeshGouraudMaterial&&G.envMap!==null)jt.envMap.value=Ae,jt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1;if(G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null)jt.envMapIntensity.value=I.environmentIntensity;if(Mt){if(Tt.setValue(X,"toneMappingExposure",m.toneMappingExposure),ve.needsLights)re(jt,bt);if(le&&G.fog===!0)ot.refreshFogUniforms(jt,le);ot.refreshMaterialUniforms(jt,G,he,me,S.state.transmissionRenderTarget[b.id]),hs.upload(X,se(ve),jt,et)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)hs.upload(X,se(ve),jt,et),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)Tt.setValue(X,"center",H.center);if(Tt.setValue(X,"modelViewMatrix",H.modelViewMatrix),Tt.setValue(X,"normalMatrix",H.normalMatrix),Tt.setValue(X,"modelMatrix",H.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Yt=G.uniformsGroups;for(let vi=0,yi=Yt.length;vi<yi;vi++){let Er=Yt[vi];pt.update(Er,ht),pt.bind(Er,ht)}}return ht}function re(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function de(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}if(this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,I,B){Ze.get(b.texture).__webglTexture=I,Ze.get(b.depthTexture).__webglTexture=B;let G=Ze.get(b);if(G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=B===void 0,!G.__autoAllocateDepthBuffer){if(te.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(b,I){let B=Ze.get(b);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,B=0){D=b,C=I,V=B;let G=!0,H=null,le=!1,ge=!1;if(b){let Ae=Ze.get(b);if(Ae.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(X.FRAMEBUFFER,null),G=!1;else if(Ae.__webglFramebuffer===void 0)et.setupRenderTarget(b);else if(Ae.__hasExternalTextures)et.rebindTextures(b,Ze.get(b.texture).__webglTexture,Ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Le=b.depthTexture;if(Ae.__boundDepthTexture!==Le){if(Le!==null&&Ze.has(Le)&&(b.width!==Le.image.width||b.height!==Le.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(b)}}let Ce=b.texture;if(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)ge=!0;let ke=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(ke[I]))H=ke[I][B];else H=ke[I];le=!0}else if(b.samples>0&&et.useMultisampledRTT(b)===!1)H=Ze.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(ke))H=ke[B];else H=ke;Q.copy(b.viewport),M.copy(b.scissor),R=b.scissorTest}else Q.copy(Oe).multiplyScalar(he).floor(),M.copy(Ve).multiplyScalar(he).floor(),R=ze;if(Be.bindFramebuffer(X.FRAMEBUFFER,H)&&G)Be.drawBuffers(b,H);if(Be.viewport(Q),Be.scissor(M),Be.setScissorTest(R),le){let Ae=Ze.get(b.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,B)}else if(ge){let Ae=Ze.get(b.texture),Ce=I||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ae.__webglTexture,B||0,Ce)}E=-1},this.readRenderTargetPixels=function(b,I,B,G,H,le,ge){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0)Se=Se[ge];if(Se){Be.bindFramebuffer(X.FRAMEBUFFER,Se);try{let Ae=b.texture,{format:Ce,type:ke}=Ae;if(!_e.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=b.width-G&&(B>=0&&B<=b.height-H))X.readPixels(I,B,G,H,dt.convert(Ce),dt.convert(ke),le)}finally{let Ae=D!==null?Ze.get(D).__webglFramebuffer:null;Be.bindFramebuffer(X.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,I,B,G,H,le,ge){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ge!==void 0)Se=Se[ge];if(Se){let Ae=b.texture,{format:Ce,type:ke}=Ae;if(!_e.textureFormatReadable(Ce))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(ke))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-G&&(B>=0&&B<=b.height-H)){Be.bindFramebuffer(X.FRAMEBUFFER,Se);let Le=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Le),X.bufferData(X.PIXEL_PACK_BUFFER,le.byteLength,X.STREAM_READ),X.readPixels(I,B,G,H,dt.convert(Ce),dt.convert(ke),0);let it=D!==null?Ze.get(D).__webglFramebuffer:null;Be.bindFramebuffer(X.FRAMEBUFFER,it);let pe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Pc(X,pe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Le),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,le),X.deleteBuffer(Le),X.deleteSync(pe),le}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,B=0){if(b.isTexture!==!0)er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1];let G=Math.pow(2,-B),H=Math.floor(b.image.width*G),le=Math.floor(b.image.height*G),ge=I!==null?I.x:0,Se=I!==null?I.y:0;et.setTexture2D(b,0),X.copyTexSubImage2D(X.TEXTURE_2D,B,0,0,ge,Se,H,le),Be.unbindTexture()},this.copyTextureToTexture=function(b,I,B=null,G=null,H=0){if(b.isTexture!==!0)er("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],I=arguments[2],H=arguments[3]||0,B=null;let le,ge,Se,Ae,Ce,ke;if(B!==null)le=B.max.x-B.min.x,ge=B.max.y-B.min.y,Se=B.min.x,Ae=B.min.y;else le=b.image.width,ge=b.image.height,Se=0,Ae=0;if(G!==null)Ce=G.x,ke=G.y;else Ce=0,ke=0;let Le=dt.convert(I.format),it=dt.convert(I.type);et.setTexture2D(I,0),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,I.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,I.unpackAlignment);let pe=X.getParameter(X.UNPACK_ROW_LENGTH),Re=X.getParameter(X.UNPACK_IMAGE_HEIGHT),je=X.getParameter(X.UNPACK_SKIP_PIXELS),Xe=X.getParameter(X.UNPACK_SKIP_ROWS),ve=X.getParameter(X.UNPACK_SKIP_IMAGES),He=b.isCompressedTexture?b.mipmaps[H]:b.image;if(X.pixelStorei(X.UNPACK_ROW_LENGTH,He.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,He.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Se),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ae),b.isDataTexture)X.texSubImage2D(X.TEXTURE_2D,H,Ce,ke,le,ge,Le,it,He.data);else if(b.isCompressedTexture)X.compressedTexSubImage2D(X.TEXTURE_2D,H,Ce,ke,He.width,He.height,Le,He.data);else X.texSubImage2D(X.TEXTURE_2D,H,Ce,ke,le,ge,Le,it,He);if(X.pixelStorei(X.UNPACK_ROW_LENGTH,pe),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Re),X.pixelStorei(X.UNPACK_SKIP_PIXELS,je),X.pixelStorei(X.UNPACK_SKIP_ROWS,Xe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ve),H===0&&I.generateMipmaps)X.generateMipmap(X.TEXTURE_2D);Be.unbindTexture()},this.copyTextureToTexture3D=function(b,I,B=null,G=null,H=0){if(b.isTexture!==!0)er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,G=arguments[1]||null,b=arguments[2],I=arguments[3],H=arguments[4]||0;let le,ge,Se,Ae,Ce,ke,Le,it,pe,Re=b.isCompressedTexture?b.mipmaps[H]:b.image;if(B!==null)le=B.max.x-B.min.x,ge=B.max.y-B.min.y,Se=B.max.z-B.min.z,Ae=B.min.x,Ce=B.min.y,ke=B.min.z;else le=Re.width,ge=Re.height,Se=Re.depth,Ae=0,Ce=0,ke=0;if(G!==null)Le=G.x,it=G.y,pe=G.z;else Le=0,it=0,pe=0;let je=dt.convert(I.format),Xe=dt.convert(I.type),ve;if(I.isData3DTexture)et.setTexture3D(I,0),ve=X.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)et.setTexture2DArray(I,0),ve=X.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,I.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,I.unpackAlignment);let He=X.getParameter(X.UNPACK_ROW_LENGTH),st=X.getParameter(X.UNPACK_IMAGE_HEIGHT),ht=X.getParameter(X.UNPACK_SKIP_PIXELS),mt=X.getParameter(X.UNPACK_SKIP_ROWS),Mt=X.getParameter(X.UNPACK_SKIP_IMAGES);if(X.pixelStorei(X.UNPACK_ROW_LENGTH,Re.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Re.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ae),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ce),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ke),b.isDataTexture||b.isData3DTexture)X.texSubImage3D(ve,H,Le,it,pe,le,ge,Se,je,Xe,Re.data);else if(I.isCompressedArrayTexture)X.compressedTexSubImage3D(ve,H,Le,it,pe,le,ge,Se,je,Re.data);else X.texSubImage3D(ve,H,Le,it,pe,le,ge,Se,je,Xe,Re);if(X.pixelStorei(X.UNPACK_ROW_LENGTH,He),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,st),X.pixelStorei(X.UNPACK_SKIP_PIXELS,ht),X.pixelStorei(X.UNPACK_SKIP_ROWS,mt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Mt),H===0&&I.generateMipmaps)X.generateMipmap(ve);Be.unbindTexture()},this.initRenderTarget=function(b){if(Ze.get(b).__webglFramebuffer===void 0)et.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)et.setTextureCube(b,0);else if(b.isData3DTexture)et.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)et.setTexture2DArray(b,0);else et.setTexture2D(b,0);Be.unbindTexture()},this.resetState=function(){C=0,V=0,D=null,Be.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e==="display-p3"?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace==="display-p3-linear"?"display-p3":"srgb"}}class Ao extends fn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xi extends qt{constructor(e=null,t=1,n=1,i,s,r,a,l,h=1003,c=1003,u,d){super(null,r,a,l,h,c,i,s,u,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eo extends qt{constructor(e,t,n,i,s,r,a,l,h){super(e,t,n,i,s,r,a,l,h);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,l=s-1,h;while(a<=l)if(i=Math.floor(a+(l-a)/2),h=n[i]-r,h<0)a=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,g=(r-c)/d;return(i+g)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),l=t||(r.isVector2?new Pe:new j);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new j,i=[],s=[],r=[],a=new j,l=new At;for(let g=0;g<=e;g++){let p=g/e;i[g]=this.getTangentAt(p,new j)}s[0]=new j,r[0]=new j;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=h)h=c,n.set(1,0,0);if(u<=h)h=u,n.set(0,1,0);if(d<=h)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),r[g]=r[g-1].clone(),a.crossVectors(i[g-1],i[g]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Vt(i[g-1].dot(i[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(a,p))}r[g].crossVectors(i[g],s[g])}if(t===!0){let g=Math.acos(Vt(s[0].dot(s[e]),-1,1));if(g/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)g=-g;for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],g*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ar extends Cn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,l=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,g=h-this.aY;l=d*c-g*u+this.aX,h=d*u+g*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wl extends ar{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let e=0,t=0,n=0,i=0;function s(r,a,l,h){e=r,t=l,n=-3*r+3*a-2*l-h,i=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,c){s(a,l,c*(l-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,c,u,d){let g=(a-r)/c-(l-r)/(c+u)+(l-a)/u,p=(l-a)/u-(h-a)/(u+d)+(h-l)/d;g*=u,p*=u,s(a,l,g,p)},calc:function(r){let a=r*r,l=a*r;return e+t*r+n*a+i*l}}}var $s=new j,io=new Ro,so=new Ro,ro=new Ro;class pn extends Cn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new j){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(l===0&&a===s-1)a=s-2,l=1;let h,c;if(this.closed||a>0)h=i[(a-1)%s];else $s.subVectors(i[0],i[1]).add(i[0]),h=$s;let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else $s.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=$s;if(this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?0.5:0.25,p=Math.pow(h.distanceToSquared(u),g),y=Math.pow(u.distanceToSquared(d),g),S=Math.pow(d.distanceToSquared(c),g);if(y<0.0001)y=1;if(p<0.0001)p=y;if(S<0.0001)S=y;io.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,y,S),so.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,y,S),ro.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,y,S)}else if(this.curveType==="catmullrom")io.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),so.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),ro.initCatmullRom(h.z,u.z,d.z,c.z,this.tension);return n.set(io.calc(l),so.calc(l),ro.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new j().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ha(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,l=e*e,h=e*l;return(2*n-2*i+r+a)*h+(-3*n+3*i-2*r-a)*l+r*e+n}function Pp(e,t){let n=1-e;return n*n*t}function Ip(e,t){return 2*(1-e)*e*t}function Lp(e,t){return e*e*t}function us(e,t,n,i){return Pp(e,t)+Ip(e,n)+Lp(e,i)}function Dp(e,t){let n=1-e;return n*n*n*t}function Up(e,t){let n=1-e;return 3*n*n*e*t}function Np(e,t){return 3*(1-e)*e*e*t}function Fp(e,t){return e*e*e*t}function fs(e,t,n,i,s){return Dp(e,t)+Up(e,n)+Np(e,i)+Fp(e,s)}class Co extends Cn{constructor(e=new Pe,t=new Pe,n=new Pe,i=new Pe){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Pe){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(fs(e,i.x,s.x,r.x,a.x),fs(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tl extends Cn{constructor(e=new j,t=new j,n=new j,i=new j){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new j){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(fs(e,i.x,s.x,r.x,a.x),fs(e,i.y,s.y,r.y,a.y),fs(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Po extends Cn{constructor(e=new Pe,t=new Pe){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Al extends Cn{constructor(e=new j,t=new j){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Io extends Cn{constructor(e=new Pe,t=new Pe,n=new Pe){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(us(e,i.x,s.x,r.x),us(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lo extends Cn{constructor(e=new j,t=new j,n=new j){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(us(e,i.x,s.x,r.x),us(e,i.y,s.y,r.y),us(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Do extends Cn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Ha(a,l.x,h.x,c.x,u.x),Ha(a,l.y,h.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Pe().fromArray(i))}return this}}var ir=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:pn,CubicBezierCurve:Co,CubicBezierCurve3:Tl,EllipseCurve:ar,LineCurve:Po,LineCurve3:Al,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Lo,SplineCurve:Do});class El extends Cn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ir[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ir[i.type]().fromJSON(i))}return this}}class co extends El{constructor(e){super();if(this.type="Path",this.currentPoint=new Pe,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Io(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Co(this.currentPoint.clone(),new Pe(e,t),new Pe(n,i),new Pe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Do(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,i,s,r,a,l),this}absellipse(e,t,n,i,s,r,a,l){let h=new ar(e,t,n,i,s,r,a,l);if(this.curves.length>0){let u=h.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pn extends Nt{constructor(e=[new Pe(0,-0.5),new Pe(0.5,0),new Pe(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Vt(i,0,Math.PI*2);let s=[],r=[],a=[],l=[],h=[],c=1/t,u=new j,d=new Pe,g=new j,p=new j,y=new j,S=0,_=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:S=e[x+1].x-e[x].x,_=e[x+1].y-e[x].y,g.x=_*1,g.y=-S,g.z=_*0,y.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:S=e[x+1].x-e[x].x,_=e[x+1].y-e[x].y,g.x=_*1,g.y=-S,g.z=_*0,p.copy(g),g.x+=y.x,g.y+=y.y,g.z+=y.z,g.normalize(),l.push(g.x,g.y,g.z),y.copy(p)}for(let x=0;x<=t;x++){let m=n+x*c*i,T=Math.sin(m),C=Math.cos(m);for(let V=0;V<=e.length-1;V++){u.x=e[V].x*T,u.y=e[V].y,u.z=e[V].x*C,r.push(u.x,u.y,u.z),d.x=x/t,d.y=V/(e.length-1),a.push(d.x,d.y);let D=l[3*V+0]*T,E=l[3*V+1],q=l[3*V+0]*C;h.push(D,E,q)}}for(let x=0;x<t;x++)for(let m=0;m<e.length-1;m++){let T=m+x*e.length,C=T,V=T+e.length,D=T+e.length+1,E=T+1;s.push(C,V,E),s.push(D,E,V)}this.setIndex(s),this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.points,e.segments,e.phiStart,e.phiLength)}}class Ms extends Nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],l=[],h=new j,c=new Pe;r.push(0,0,0),a.push(0,0,1),l.push(0.5,0.5);for(let u=0,d=3;u<=t;u++,d+=3){let g=n+u/t*i;h.x=e*Math.cos(g),h.y=e*Math.sin(g),r.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends Nt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};let h=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],g=[],p=0,y=[],S=n/2,_=0;if(x(),r===!1){if(e>0)m(!0);if(t>0)m(!1)}this.setIndex(c),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(g,2));function x(){let T=new j,C=new j,V=0,D=(t-e)/n;for(let E=0;E<=s;E++){let q=[],Q=E/s,M=Q*(t-e)+e;for(let R=0;R<=i;R++){let K=R/i,oe=K*l+a,ue=Math.sin(oe),me=Math.cos(oe);C.x=M*ue,C.y=-Q*n+S,C.z=M*me,u.push(C.x,C.y,C.z),T.set(ue,D,me).normalize(),d.push(T.x,T.y,T.z),g.push(K,1-Q),q.push(p++)}y.push(q)}for(let E=0;E<i;E++)for(let q=0;q<s;q++){let Q=y[q][E],M=y[q+1][E],R=y[q+1][E+1],K=y[q][E+1];if(e>0)c.push(Q,M,K),V+=3;if(t>0)c.push(M,R,K),V+=3}h.addGroup(_,V,0),_+=V}function m(T){let C=p,V=new Pe,D=new j,E=0,q=T===!0?e:t,Q=T===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,S*Q,0),d.push(0,Q,0),g.push(0.5,0.5),p++;let M=p;for(let R=0;R<=i;R++){let oe=R/i*l+a,ue=Math.cos(oe),me=Math.sin(oe);D.x=q*me,D.y=S*Q,D.z=q*ue,u.push(D.x,D.y,D.z),d.push(0,Q,0),V.x=ue*0.5+0.5,V.y=me*0.5*Q+0.5,g.push(V.x,V.y),p++}for(let R=0;R<i;R++){let K=C+R,oe=M+R;if(T===!0)c.push(oe,oe+1,K);else c.push(oe+1,oe,K);E+=3}h.addGroup(_,E,T===!0?1:2),_+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uo extends Nt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),h(n),c(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(x){let m=new j,T=new j,C=new j;for(let V=0;V<t.length;V+=3)g(t[V+0],m),g(t[V+1],T),g(t[V+2],C),l(m,T,C,x)}function l(x,m,T,C){let V=C+1,D=[];for(let E=0;E<=V;E++){D[E]=[];let q=x.clone().lerp(T,E/V),Q=m.clone().lerp(T,E/V),M=V-E;for(let R=0;R<=M;R++)if(R===0&&E===V)D[E][R]=q;else D[E][R]=q.clone().lerp(Q,R/M)}for(let E=0;E<V;E++)for(let q=0;q<2*(V-E)-1;q++){let Q=Math.floor(q/2);if(q%2===0)d(D[E][Q+1]),d(D[E+1][Q]),d(D[E][Q]);else d(D[E][Q+1]),d(D[E+1][Q+1]),d(D[E+1][Q])}}function h(x){let m=new j;for(let T=0;T<s.length;T+=3)m.x=s[T+0],m.y=s[T+1],m.z=s[T+2],m.normalize().multiplyScalar(x),s[T+0]=m.x,s[T+1]=m.y,s[T+2]=m.z}function c(){let x=new j;for(let m=0;m<s.length;m+=3){x.x=s[m+0],x.y=s[m+1],x.z=s[m+2];let T=S(x)/2/Math.PI+0.5,C=_(x)/Math.PI+0.5;r.push(T,1-C)}p(),u()}function u(){for(let x=0;x<r.length;x+=6){let m=r[x+0],T=r[x+2],C=r[x+4],V=Math.max(m,T,C),D=Math.min(m,T,C);if(V>0.9&&D<0.1){if(m<0.2)r[x+0]+=1;if(T<0.2)r[x+2]+=1;if(C<0.2)r[x+4]+=1}}}function d(x){s.push(x.x,x.y,x.z)}function g(x,m){let T=x*3;m.x=e[T+0],m.y=e[T+1],m.z=e[T+2]}function p(){let x=new j,m=new j,T=new j,C=new j,V=new Pe,D=new Pe,E=new Pe;for(let q=0,Q=0;q<s.length;q+=9,Q+=6){x.set(s[q+0],s[q+1],s[q+2]),m.set(s[q+3],s[q+4],s[q+5]),T.set(s[q+6],s[q+7],s[q+8]),V.set(r[Q+0],r[Q+1]),D.set(r[Q+2],r[Q+3]),E.set(r[Q+4],r[Q+5]),C.copy(x).add(m).add(T).divideScalar(3);let M=S(C);y(V,Q+0,x,M),y(D,Q+2,m,M),y(E,Q+4,T,M)}}function y(x,m,T,C){if(C<0&&x.x===1)r[m]=x.x-1;if(T.x===0&&T.z===0)r[m]=C/2/Math.PI+0.5}function S(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.vertices,e.indices,e.radius,e.details)}}class mn extends co{constructor(e){super(e);this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new co().fromJSON(i))}return this}}var Bp={triangulate:function(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Rl(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let l,h,c,u,d,g,p;if(i)r=Hp(e,t,r,n);if(e.length>80*n){l=c=e[0],h=u=e[1];for(let y=n;y<s;y+=n){if(d=e[y],g=e[y+1],d<l)l=d;if(g<h)h=g;if(d>c)c=d;if(g>u)u=g}p=Math.max(c-l,u-h),p=p!==0?32767/p:0}return ds(r,a,n,l,h,p,0),a}};function Rl(e,t,n,i,s){let r,a;if(s===Qp(e,t,n,i)>0)for(r=t;r<n;r+=i)a=Wa(r,e[r],e[r+1],a);else for(r=n-i;r>=t;r-=i)a=Wa(r,e[r],e[r+1],a);if(a&&lr(a,a.next))ms(a),a=a.next;return a}function pi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(lr(n,n.next)||Ft(n.prev,n,n.next)===0)){if(ms(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ds(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Yp(e,i,s,r);let l=e,h,c;while(e.prev!==e.next){if(h=e.prev,c=e.next,r?zp(e,i,s,r):Op(e)){t.push(h.i/n|0),t.push(e.i/n|0),t.push(c.i/n|0),ms(e),e=c.next,l=c.next;continue}if(e=c,e===l){if(!a)ds(pi(e),t,n,i,s,r,1);else if(a===1)e=kp(pi(e),t,n),ds(e,t,n,i,s,r,2);else if(a===2)Gp(e,t,n,i,s,r);break}}}function Op(e){let t=e.prev,n=e,i=e.next;if(Ft(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,l=t.y,h=n.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,d=l<h?l<c?l:c:h<c?h:c,g=s>r?s>a?s:a:r>a?r:a,p=l>h?l>c?l:c:h>c?h:c,y=i.next;while(y!==t){if(y.x>=u&&y.x<=g&&y.y>=d&&y.y<=p&&Ni(s,l,r,h,a,c,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function zp(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Ft(s,r,a)>=0)return!1;let l=s.x,h=r.x,c=a.x,u=s.y,d=r.y,g=a.y,p=l<h?l<c?l:c:h<c?h:c,y=u<d?u<g?u:g:d<g?d:g,S=l>h?l>c?l:c:h>c?h:c,_=u>d?u>g?u:g:d>g?d:g,x=ho(p,y,t,n,i),m=ho(S,_,t,n,i),{prevZ:T,nextZ:C}=e;while(T&&T.z>=x&&C&&C.z<=m){if(T.x>=p&&T.x<=S&&T.y>=y&&T.y<=_&&T!==s&&T!==a&&Ni(l,u,h,d,c,g,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;if(T=T.prevZ,C.x>=p&&C.x<=S&&C.y>=y&&C.y<=_&&C!==s&&C!==a&&Ni(l,u,h,d,c,g,C.x,C.y)&&Ft(C.prev,C,C.next)>=0)return!1;C=C.nextZ}while(T&&T.z>=x){if(T.x>=p&&T.x<=S&&T.y>=y&&T.y<=_&&T!==s&&T!==a&&Ni(l,u,h,d,c,g,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;T=T.prevZ}while(C&&C.z<=m){if(C.x>=p&&C.x<=S&&C.y>=y&&C.y<=_&&C!==s&&C!==a&&Ni(l,u,h,d,c,g,C.x,C.y)&&Ft(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function kp(e,t,n){let i=e;do{let s=i.prev,r=i.next.next;if(!lr(s,r)&&Cl(s,i,i.next,r)&&ps(s,r)&&ps(r,s))t.push(s.i/n|0),t.push(i.i/n|0),t.push(r.i/n|0),ms(i),ms(i.next),i=e=r;i=i.next}while(i!==e);return pi(i)}function Gp(e,t,n,i,s,r){let a=e;do{let l=a.next.next;while(l!==a.prev){if(a.i!==l.i&&$p(a,l)){let h=Pl(a,l);a=pi(a,a.next),h=pi(h,h.next),ds(a,t,n,i,s,r,0),ds(h,t,n,i,s,r,0);return}l=l.next}a=a.next}while(a!==e)}function Hp(e,t,n,i){let s=[],r,a,l,h,c;for(r=0,a=t.length;r<a;r++){if(l=t[r]*i,h=r<a-1?t[r+1]*i:e.length,c=Rl(e,l,h,i,!1),c===c.next)c.steiner=!0;s.push(Jp(c))}s.sort(Wp);for(r=0;r<s.length;r++)n=Vp(s[r],n);return n}function Wp(e,t){return e.x-t.x}function Vp(e,t){let n=Xp(e,t);if(!n)return t;let i=Pl(n,e);return pi(i,i.next),pi(n,n.next)}function Xp(e,t){let n=t,i=-1/0,s,{x:r,y:a}=e;do{if(a<=n.y&&a>=n.next.y&&n.next.y!==n.y){let g=n.x+(a-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(g<=r&&g>i){if(i=g,s=n.x<n.next.x?n:n.next,g===r)return s}}n=n.next}while(n!==t);if(!s)return null;let l=s,h=s.x,c=s.y,u=1/0,d;n=s;do{if(r>=n.x&&n.x>=h&&r!==n.x&&Ni(a<c?r:i,a,h,c,a<c?i:r,a,n.x,n.y)){if(d=Math.abs(a-n.y)/(r-n.x),ps(n,e)&&(d<u||d===u&&(n.x>s.x||n.x===s.x&&qp(s,n))))s=n,u=d}n=n.next}while(n!==l);return s}function qp(e,t){return Ft(e.prev,e,t.prev)<0&&Ft(t.next,e,e.next)<0}function Yp(e,t,n,i){let s=e;do{if(s.z===0)s.z=ho(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Zp(s)}function Zp(e){let t,n,i,s,r,a,l,h,c=1;do{n=e,e=null,r=null,a=0;while(n){a++,i=n,l=0;for(t=0;t<c;t++)if(l++,i=i.nextZ,!i)break;h=c;while(l>0||h>0&&i){if(l!==0&&(h===0||!i||n.z<=i.z))s=n,n=n.nextZ,l--;else s=i,i=i.nextZ,h--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}n=i}r.nextZ=null,c*=2}while(a>1);return e}function ho(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Jp(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Ni(e,t,n,i,s,r,a,l){return(s-a)*(t-l)>=(e-a)*(r-l)&&(e-a)*(i-l)>=(n-a)*(t-l)&&(n-a)*(r-l)>=(s-a)*(i-l)}function $p(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jp(e,t)&&(ps(e,t)&&ps(t,e)&&Kp(e,t)&&(Ft(e.prev,e,t.prev)||Ft(e,t.prev,t))||lr(e,t)&&Ft(e.prev,e,e.next)>0&&Ft(t.prev,t,t.next)>0)}function Ft(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lr(e,t){return e.x===t.x&&e.y===t.y}function Cl(e,t,n,i){let s=Ks(Ft(e,t,n)),r=Ks(Ft(e,t,i)),a=Ks(Ft(n,i,e)),l=Ks(Ft(n,i,t));if(s!==r&&a!==l)return!0;if(s===0&&js(e,n,t))return!0;if(r===0&&js(e,i,t))return!0;if(a===0&&js(n,e,i))return!0;if(l===0&&js(n,t,i))return!0;return!1}function js(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ks(e){return e>0?1:e<0?-1:0}function jp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ps(e,t){return Ft(e.prev,e,e.next)<0?Ft(e,t,e.next)>=0&&Ft(e,e.prev,t)>=0:Ft(e,t,e.prev)<0||Ft(e,e.next,t)<0}function Kp(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Pl(e,t){let n=new uo(e.i,e.x,e.y),i=new uo(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Wa(e,t,n,i){let s=new uo(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ms(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function uo(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qp(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class ii{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return ii.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Va(e),Xa(n,e);let r=e.length;t.forEach(Va);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Xa(n,t[l]);let a=Bp.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Va(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Xa(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Un extends Nt{constructor(e=new mn([new Pe(0.5,0.5),new Pe(-0.5,0.5),new Pe(-0.5,-0.5),new Pe(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];r(h)}this.setAttribute("position",new ut(i,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function r(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:0.2,p=t.bevelSize!==void 0?t.bevelSize:g-0.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:e0,m,T=!1,C,V,D,E;if(_)m=_.getSpacedPoints(c),T=!0,d=!1,C=_.computeFrenetFrames(c,!1),V=new j,D=new j,E=new j;if(!d)S=0,g=0,p=0,y=0;let q=a.extractPoints(h),{shape:Q,holes:M}=q;if(!ii.isClockWise(Q)){Q=Q.reverse();for(let we=0,X=M.length;we<X;we++){let Ne=M[we];if(ii.isClockWise(Ne))M[we]=Ne.reverse()}}let K=ii.triangulateShape(Q,M),oe=Q;for(let we=0,X=M.length;we<X;we++){let Ne=M[we];Q=Q.concat(Ne)}function ue(we,X,Ne){if(!X)console.error("THREE.ExtrudeGeometry: vec does not exist");return we.clone().addScaledVector(X,Ne)}let me=Q.length,he=K.length;function Ie(we,X,Ne){let te,_e,Be,nt=we.x-X.x,Ze=we.y-X.y,et=Ne.x-we.x,Y=Ne.y-we.y,P=nt*nt+Ze*Ze,fe=nt*Y-Ze*et;if(Math.abs(fe)>Number.EPSILON){let ye=Math.sqrt(P),Ee=Math.sqrt(et*et+Y*Y),xe=X.x-Ze/ye,ot=X.y+nt/ye,We=Ne.x-Y/Ee,Je=Ne.y+et/Ee,ct=((We-xe)*Y-(Je-ot)*et)/(nt*Y-Ze*et);te=xe+nt*ct-we.x,_e=ot+Ze*ct-we.y;let De=te*te+_e*_e;if(De<=2)return new Pe(te,_e);else Be=Math.sqrt(De/2)}else{let ye=!1;if(nt>Number.EPSILON){if(et>Number.EPSILON)ye=!0}else if(nt<-Number.EPSILON){if(et<-Number.EPSILON)ye=!0}else if(Math.sign(Ze)===Math.sign(Y))ye=!0;if(ye)te=-Ze,_e=nt,Be=Math.sqrt(P);else te=nt,_e=Ze,Be=Math.sqrt(P/2)}return new Pe(te/Be,_e/Be)}let ce=[];for(let we=0,X=oe.length,Ne=X-1,te=we+1;we<X;we++,Ne++,te++){if(Ne===X)Ne=0;if(te===X)te=0;ce[we]=Ie(oe[we],oe[Ne],oe[te])}let Oe=[],Ve,ze=ce.concat();for(let we=0,X=M.length;we<X;we++){let Ne=M[we];Ve=[];for(let te=0,_e=Ne.length,Be=_e-1,nt=te+1;te<_e;te++,Be++,nt++){if(Be===_e)Be=0;if(nt===_e)nt=0;Ve[te]=Ie(Ne[te],Ne[Be],Ne[nt])}Oe.push(Ve),ze=ze.concat(Ve)}for(let we=0;we<S;we++){let X=we/S,Ne=g*Math.cos(X*Math.PI/2),te=p*Math.sin(X*Math.PI/2)+y;for(let _e=0,Be=oe.length;_e<Be;_e++){let nt=ue(oe[_e],ce[_e],te);Ke(nt.x,nt.y,-Ne)}for(let _e=0,Be=M.length;_e<Be;_e++){let nt=M[_e];Ve=Oe[_e];for(let Ze=0,et=nt.length;Ze<et;Ze++){let Y=ue(nt[Ze],Ve[Ze],te);Ke(Y.x,Y.y,-Ne)}}}let at=p+y;for(let we=0;we<me;we++){let X=d?ue(Q[we],ze[we],at):Q[we];if(!T)Ke(X.x,X.y,0);else D.copy(C.normals[0]).multiplyScalar(X.x),V.copy(C.binormals[0]).multiplyScalar(X.y),E.copy(m[0]).add(D).add(V),Ke(E.x,E.y,E.z)}for(let we=1;we<=c;we++)for(let X=0;X<me;X++){let Ne=d?ue(Q[X],ze[X],at):Q[X];if(!T)Ke(Ne.x,Ne.y,u/c*we);else D.copy(C.normals[we]).multiplyScalar(Ne.x),V.copy(C.binormals[we]).multiplyScalar(Ne.y),E.copy(m[we]).add(D).add(V),Ke(E.x,E.y,E.z)}for(let we=S-1;we>=0;we--){let X=we/S,Ne=g*Math.cos(X*Math.PI/2),te=p*Math.sin(X*Math.PI/2)+y;for(let _e=0,Be=oe.length;_e<Be;_e++){let nt=ue(oe[_e],ce[_e],te);Ke(nt.x,nt.y,u+Ne)}for(let _e=0,Be=M.length;_e<Be;_e++){let nt=M[_e];Ve=Oe[_e];for(let Ze=0,et=nt.length;Ze<et;Ze++){let Y=ue(nt[Ze],Ve[Ze],te);if(!T)Ke(Y.x,Y.y,u+Ne);else Ke(Y.x,Y.y+m[c-1].y,m[c-1].x+Ne)}}}Me(),Fe();function Me(){let we=i.length/3;if(d){let X=0,Ne=me*X;for(let te=0;te<he;te++){let _e=K[te];Ge(_e[2]+Ne,_e[1]+Ne,_e[0]+Ne)}X=c+S*2,Ne=me*X;for(let te=0;te<he;te++){let _e=K[te];Ge(_e[0]+Ne,_e[1]+Ne,_e[2]+Ne)}}else{for(let X=0;X<he;X++){let Ne=K[X];Ge(Ne[2],Ne[1],Ne[0])}for(let X=0;X<he;X++){let Ne=K[X];Ge(Ne[0]+me*c,Ne[1]+me*c,Ne[2]+me*c)}}n.addGroup(we,i.length/3-we,0)}function Fe(){let we=i.length/3,X=0;Qe(oe,X),X+=oe.length;for(let Ne=0,te=M.length;Ne<te;Ne++){let _e=M[Ne];Qe(_e,X),X+=_e.length}n.addGroup(we,i.length/3-we,1)}function Qe(we,X){let Ne=we.length;while(--Ne>=0){let te=Ne,_e=Ne-1;if(_e<0)_e=we.length-1;for(let Be=0,nt=c+S*2;Be<nt;Be++){let Ze=me*Be,et=me*(Be+1),Y=X+te+Ze,P=X+_e+Ze,fe=X+_e+et,ye=X+te+et;Ye(Y,P,fe,ye)}}}function Ke(we,X,Ne){l.push(we),l.push(X),l.push(Ne)}function Ge(we,X,Ne){vt(we),vt(X),vt(Ne);let te=i.length/3,_e=x.generateTopUV(n,i,te-3,te-2,te-1);rt(_e[0]),rt(_e[1]),rt(_e[2])}function Ye(we,X,Ne,te){vt(we),vt(X),vt(te),vt(X),vt(Ne),vt(te);let _e=i.length/3,Be=x.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);rt(Be[0]),rt(Be[1]),rt(Be[3]),rt(Be[1]),rt(Be[2]),rt(Be[3])}function vt(we){i.push(l[we*3+0]),i.push(l[we*3+1]),i.push(l[we*3+2])}function rt(we){s.push(we.x),s.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return t0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new ir[i.type]().fromJSON(i);return new Un(n,e.options)}}var e0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],l=t[i*3],h=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Pe(r,a),new Pe(l,h),new Pe(c,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],l=t[n*3+1],h=t[n*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],g=t[s*3],p=t[s*3+1],y=t[s*3+2],S=t[r*3],_=t[r*3+1],x=t[r*3+2];if(Math.abs(l-u)<Math.abs(a-c))return[new Pe(a,1-h),new Pe(c,1-d),new Pe(g,1-y),new Pe(S,1-x)];else return[new Pe(l,1-h),new Pe(u,1-d),new Pe(p,1-y),new Pe(_,1-x)]}};function t0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class cr extends Uo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cr(e.radius,e.detail)}}class hr extends Nt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],h=[],c=[],u=e,d=(t-e)/i,g=new j,p=new Pe;for(let y=0;y<=i;y++){for(let S=0;S<=n;S++){let _=s+S/n*r;g.x=u*Math.cos(_),g.y=u*Math.sin(_),l.push(g.x,g.y,g.z),h.push(0,0,1),p.x=(g.x/t+1)/2,p.y=(g.y/t+1)/2,c.push(p.x,p.y)}u+=d}for(let y=0;y<i;y++){let S=y*(n+1);for(let _=0;_<n;_++){let x=_+S,m=x,T=x+n+1,C=x+n+2,V=x+1;a.push(m,T,V),a.push(T,C,V)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gi extends Nt{constructor(e=new mn([new Pe(0,0.5),new Pe(-0.5,-0.5),new Pe(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ut(i,3)),this.setAttribute("normal",new ut(s,3)),this.setAttribute("uv",new ut(r,2));function h(c){let u=i.length/3,d=c.extractPoints(t),{shape:g,holes:p}=d;if(ii.isClockWise(g)===!1)g=g.reverse();for(let S=0,_=p.length;S<_;S++){let x=p[S];if(ii.isClockWise(x)===!0)p[S]=x.reverse()}let y=ii.triangulateShape(g,p);for(let S=0,_=p.length;S<_;S++){let x=p[S];g=g.concat(x)}for(let S=0,_=g.length;S<_;S++){let x=g[S];i.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let S=0,_=y.length;S<_;S++){let x=y[S],m=x[0]+u,T=x[1]+u,C=x[2]+u;n.push(m,T,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return n0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new gi(n,e.curveSegments)}}function n0(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class Jt extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),h=0,c=[],u=new j,d=new j,g=[],p=[],y=[],S=[];for(let _=0;_<=n;_++){let x=[],m=_/n,T=0;if(_===0&&r===0)T=0.5/t;else if(_===n&&l===Math.PI)T=-0.5/t;for(let C=0;C<=t;C++){let V=C/t;u.x=-e*Math.cos(i+V*s)*Math.sin(r+m*a),u.y=e*Math.cos(r+m*a),u.z=e*Math.sin(i+V*s)*Math.sin(r+m*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),S.push(V+T,1-m),x.push(h++)}c.push(x)}for(let _=0;_<n;_++)for(let x=0;x<t;x++){let m=c[_][x+1],T=c[_][x],C=c[_+1][x],V=c[_+1][x+1];if(_!==0||r>0)g.push(m,T,V);if(_!==n-1||l<Math.PI)g.push(T,C,V)}this.setIndex(g),this.setAttribute("position",new ut(p,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ht extends Nt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],l=[],h=[],c=new j,u=new j,d=new j;for(let g=0;g<=n;g++)for(let p=0;p<=i;p++){let y=p/i*s,S=g/n*Math.PI*2;u.x=(e+t*Math.cos(S))*Math.cos(y),u.y=(e+t*Math.cos(S))*Math.sin(y),u.z=t*Math.sin(S),a.push(u.x,u.y,u.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/i),h.push(g/n)}for(let g=1;g<=n;g++)for(let p=1;p<=i;p++){let y=(i+1)*g+p-1,S=(i+1)*(g-1)+p-1,_=(i+1)*(g-1)+p,x=(i+1)*g+p;r.push(y,S,x),r.push(S,_,x)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nn extends Nt{constructor(e=new Lo(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new j,l=new j,h=new Pe,c=new j,u=[],d=[],g=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(g,2));function y(){for(let m=0;m<t;m++)S(m);S(s===!1?t:0),x(),_()}function S(m){c=e.getPointAt(m/t,c);let T=r.normals[m],C=r.binormals[m];for(let V=0;V<=i;V++){let D=V/i*Math.PI*2,E=Math.sin(D),q=-Math.cos(D);l.x=q*T.x+E*C.x,l.y=q*T.y+E*C.y,l.z=q*T.z+E*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let m=1;m<=t;m++)for(let T=1;T<=i;T++){let C=(i+1)*(m-1)+(T-1),V=(i+1)*m+(T-1),D=(i+1)*m+T,E=(i+1)*(m-1)+T;p.push(C,V,E),p.push(V,D,E)}}function x(){for(let m=0;m<=t;m++)for(let T=0;T<=i;T++)h.x=m/t,h.y=T/i,g.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nn(new ir[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Qs(e,t,n){if(!e||!n&&e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function i0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class bs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Il extends bs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,l=2*n-t;break;case 2402:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let h=(n-t)*0.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,p=(n-t)/(i-t),y=p*p,S=y*p,_=-d*S+2*d*y-d*p,x=(1+d)*S+(-1.5-2*d)*y+(-0.5+d)*p+1,m=(-1-g)*S+(1.5+g)*y+0.5*p,T=g*S-g*y;for(let C=0;C!==a;++C)s[C]=_*r[c+C]+x*r[h+C]+m*r[l+C]+T*r[u+C];return s}}class Ll extends bs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(n-t)/(i-t),u=1-c;for(let d=0;d!==a;++d)s[d]=r[h+d]*u+r[l+d]*c;return s}}class Dl extends bs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Fn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l==="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0){if(i0(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(!i){let u=a*n,d=u-n,g=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[g+p]){l=!0;break}}}else l=!0;if(l){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let g=0;g!==n;++g)t[d+g]=t[u+g]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,l=r*n,h=0;h!==n;++h)t[l+h]=t[a+h];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=2301;class qi extends Fn{constructor(e,t,n){super(e,t,n)}}qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=2300;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ul extends Fn{}Ul.prototype.ValueTypeName="color";class Nl extends Fn{}Nl.prototype.ValueTypeName="number";class Fl extends bs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),h=e*a;for(let c=h+a;h!==c;h+=4)Rn.slerpFlat(s,0,r,h-a,r,h,l);return s}}class No extends Fn{InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}}No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;class Yi extends Fn{constructor(e,t,n){super(e,t,n)}}Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=2300;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;class Bl extends Fn{}Bl.prototype.ValueTypeName="vector";var qa={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class Ol{constructor(e,t,n){let i=this,s=!1,r=0,a=0,l=void 0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(l)return l(c);return c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);if(u!==-1)h.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let g=h[u],p=h[u+1];if(g.global)g.lastIndex=0;if(g.test(c))return p}return null}}}var s0=new Ol;class ur{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xn={};class zl extends Error{constructor(e,t){super(e);this.response=t}}class kl extends ur{constructor(e){super(e)}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=qa.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0),s;if(Xn[e]!==void 0){Xn[e].push({onLoad:t,onProgress:n,onError:i});return}Xn[e]=[],Xn[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then((h)=>{if(h.status===200||h.status===0){if(h.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=Xn[e],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),g=d?parseInt(d):0,p=g!==0,y=0,S=new ReadableStream({start(_){x();function x(){u.read().then(({done:m,value:T})=>{if(m)_.close();else{y+=T.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:g});for(let V=0,D=c.length;V<D;V++){let E=c[V];if(E.onProgress)E.onProgress(C)}_.enqueue(T),x()}},(m)=>{_.error(m)})}}});return new Response(S)}else throw new zl(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then((h)=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then((c)=>new DOMParser().parseFromString(c,a));case"json":return h.json();default:if(a===void 0)return h.text();else{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,g=new TextDecoder(d);return h.arrayBuffer().then((p)=>g.decode(p))}}}).then((h)=>{qa.add(e,h);let c=Xn[e];delete Xn[e];for(let u=0,d=c.length;u<d;u++){let g=c[u];if(g.onLoad)g.onLoad(h)}}).catch((h)=>{let c=Xn[e];if(c===void 0)throw this.manager.itemError(e),h;delete Xn[e];for(let u=0,d=c.length;u<d;u++){let g=c[u];if(g.onError)g.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Fo extends ur{constructor(e){super(e)}load(e,t,n,i){let s=this,r=new Xi,a=new kl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let h;try{h=s.parse(l)}catch(c){if(i!==void 0)i(c);else{console.error(c);return}}if(h.image!==void 0)r.image=h.image;else if(h.data!==void 0)r.image.width=h.width,r.image.height=h.height,r.image.data=h.data;if(r.wrapS=h.wrapS!==void 0?h.wrapS:1001,r.wrapT=h.wrapT!==void 0?h.wrapT:1001,r.magFilter=h.magFilter!==void 0?h.magFilter:1006,r.minFilter=h.minFilter!==void 0?h.minFilter:1006,r.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0)r.colorSpace=h.colorSpace;if(h.flipY!==void 0)r.flipY=h.flipY;if(h.format!==void 0)r.format=h.format;if(h.type!==void 0)r.type=h.type;if(h.mipmaps!==void 0)r.mipmaps=h.mipmaps,r.minFilter=1008;if(h.mipmapCount===1)r.minFilter=1006;if(h.generateMipmaps!==void 0)r.generateMipmaps=h.generateMipmaps;if(r.needsUpdate=!0,t)t(r,h)},n,i),r}}var Bo="\\[\\]\\.:\\/",r0=new RegExp("["+Bo+"]","g"),Oo="[^"+Bo+"]",o0="[^"+Bo.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",Oo),l0=/(WCOD+)?/.source.replace("WCOD",o0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),u0=new RegExp("^"+a0+l0+c0+h0+"$"),f0=["material","materials","bones","map"];class Gl{constructor(e,t,n){let i=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class It{constructor(e,t,n){this.path=t,this.parsedPath=n||It.parseTrackName(t),this.node=It.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new It(e,t,n);else return new It.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(f0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=It.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[i];if(r===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.needsUpdate!==void 0)a=this.Versioning.NeedsUpdate;else if(e.matrixWorldNeedsUpdate!==void 0)a=this.Versioning.MatrixWorldNeedsUpdate;let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)l=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))l=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}It.Composite=Gl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z0=new Float32Array(1);var Ya=new At;class zo{constructor(e,t,n=0,i=1/0){this.ray=new xo(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ya.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ya),this}intersectObject(e,t=!0,n=[]){return fo(e,this,n,t),n.sort(Za),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)fo(e[i],this,n,t);return n.sort(Za),n}}function Za(e,t){return e.distance-t.distance}function fo(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,l=r.length;a<l;a++)fo(r[a],t,n,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="169";class Go extends Fo{constructor(e){super(e);this.type=Dn}parse(e){let r=function(E,q){switch(E){case 1:throw Error("THREE.RGBELoader: Read Error: "+(q||""));case 2:throw Error("THREE.RGBELoader: Write Error: "+(q||""));case 3:throw Error("THREE.RGBELoader: Bad File Format: "+(q||""));default:case 4:throw Error("THREE.RGBELoader: Memory Error: "+(q||""))}},u=function(E,q,Q){q=!q?1024:q;let R=E.pos,K=-1,oe=0,ue="",me=String.fromCharCode.apply(null,new Uint16Array(E.subarray(R,R+128)));while(0>(K=me.indexOf(`
`))&&oe<q&&R<E.byteLength)ue+=me,oe+=me.length,R+=128,me+=String.fromCharCode.apply(null,new Uint16Array(E.subarray(R,R+128)));if(-1<K){if(Q!==!1)E.pos+=oe+K+1;return ue+me.slice(0,K)}return!1},d=function(E){let q=/^#\?(\S+)/,Q=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,M=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,K=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,oe={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},ue,me;if(E.pos>=E.byteLength||!(ue=u(E)))r(1,"no header found");if(!(me=ue.match(q)))r(3,"bad initial token");oe.valid|=1,oe.programtype=me[1],oe.string+=ue+`
`;while(!0){if(ue=u(E),ue===!1)break;if(oe.string+=ue+`
`,ue.charAt(0)==="#"){oe.comments+=ue+`
`;continue}if(me=ue.match(Q))oe.gamma=parseFloat(me[1]);if(me=ue.match(M))oe.exposure=parseFloat(me[1]);if(me=ue.match(R))oe.valid|=2,oe.format=me[1];if(me=ue.match(K))oe.valid|=4,oe.height=parseInt(me[1],10),oe.width=parseInt(me[2],10);if(oe.valid&2&&oe.valid&4)break}if(!(oe.valid&2))r(3,"missing format specifier");if(!(oe.valid&4))r(3,"missing image size specifier");return oe},g=function(E,q,Q){let M=q;if(M<8||M>32767||(E[0]!==2||E[1]!==2||E[2]&128))return new Uint8Array(E);if(M!==(E[2]<<8|E[3]))r(3,"wrong scanline width");let R=new Uint8Array(4*q*Q);if(!R.length)r(4,"unable to allocate buffer space");let K=0,oe=0,ue=4*M,me=new Uint8Array(4),he=new Uint8Array(ue),Ie=Q;while(Ie>0&&oe<E.byteLength){if(oe+4>E.byteLength)r(1);if(me[0]=E[oe++],me[1]=E[oe++],me[2]=E[oe++],me[3]=E[oe++],me[0]!=2||me[1]!=2||(me[2]<<8|me[3])!=M)r(3,"bad rgbe scanline format");let ce=0,Oe;while(ce<ue&&oe<E.byteLength){Oe=E[oe++];let ze=Oe>128;if(ze)Oe-=128;if(Oe===0||ce+Oe>ue)r(3,"bad scanline data");if(ze){let at=E[oe++];for(let Me=0;Me<Oe;Me++)he[ce++]=at}else he.set(E.subarray(oe,oe+Oe),ce),ce+=Oe,oe+=Oe}let Ve=M;for(let ze=0;ze<Ve;ze++){let at=0;R[K]=he[ze+at],at+=M,R[K+1]=he[ze+at],at+=M,R[K+2]=he[ze+at],at+=M,R[K+3]=he[ze+at],K+=4}Ie--}return R},p=function(E,q,Q,M){let R=E[q+3],K=Math.pow(2,R-128)/255;Q[M+0]=E[q+0]*K,Q[M+1]=E[q+1]*K,Q[M+2]=E[q+2]*K,Q[M+3]=1},y=function(E,q,Q,M){let R=E[q+3],K=Math.pow(2,R-128)/255;Q[M+0]=xs.toHalfFloat(Math.min(E[q+0]*K,65504)),Q[M+1]=xs.toHalfFloat(Math.min(E[q+1]*K,65504)),Q[M+2]=xs.toHalfFloat(Math.min(E[q+2]*K,65504)),Q[M+3]=xs.toHalfFloat(1)},S=new Uint8Array(e);S.pos=0;let _=d(S),{width:x,height:m}=_,T=g(S.subarray(S.pos),x,m),C,V,D;switch(this.type){case sr:D=T.length/4;let E=new Float32Array(D*4);for(let Q=0;Q<D;Q++)p(T,Q*4,E,Q*4);C=E,V=sr;break;case Dn:D=T.length/4;let q=new Uint16Array(D*4);for(let Q=0;Q<D;Q++)y(T,Q*4,q,Q*4);C=q,V=Dn;break;default:throw Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:m,data:C,header:_.string,gamma:_.gamma,exposure:_.exposure,type:V}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(r,a){switch(r.type){case sr:case Dn:r.colorSpace=tl,r.minFilter=si,r.magFilter=si,r.generateMipmaps=!1,r.flipY=!0;break}if(t)t(r,a)}return super.load(e,s,n,i)}}var Ss=new j;function vn(e,t,n,i,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),h=Math.PI/4;Ss.copy(t),Ss[i]=0,Ss.normalize();let c=0.5*a/(a+l),u=1-Ss.angleTo(e)/h;if(Math.sign(Ss[n])===1)return u*c;else return l/(a+l)+c+c*(1-u)}class Bn extends dn{constructor(e=1,t=1,n=1,i=2,s=0.1){i=i*2+1,s=Math.min(e/2,t/2,n/2,s);super(1,1,1,i,i,i);if(i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new j,l=new j,h=new j(e,t,n).divideScalar(2).subScalar(s),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=c.length/6,p=new j,y=0.5/i;for(let S=0,_=0;S<c.length;S+=3,_+=2)switch(a.fromArray(c,S),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),c[S+0]=h.x*Math.sign(a.x)+l.x*s,c[S+1]=h.y*Math.sign(a.y)+l.y*s,c[S+2]=h.z*Math.sign(a.z)+l.z*s,u[S+0]=l.x,u[S+1]=l.y,u[S+2]=l.z,Math.floor(S/g)){case 0:p.set(1,0,0),d[_+0]=vn(p,l,"z","y",s,n),d[_+1]=1-vn(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),d[_+0]=1-vn(p,l,"z","y",s,n),d[_+1]=1-vn(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),d[_+0]=1-vn(p,l,"x","z",s,e),d[_+1]=vn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),d[_+0]=1-vn(p,l,"x","z",s,e),d[_+1]=1-vn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),d[_+0]=1-vn(p,l,"x","y",s,e),d[_+1]=1-vn(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),d[_+0]=vn(p,l,"x","y",s,e),d[_+1]=1-vn(p,l,"y","x",s,t);break}}}function fr(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},l=e[0].morphTargetsRelative,h=new Nt,c=0;for(let u=0;u<e.length;++u){let d=e[u],g=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;if(r[p]===void 0)r[p]=[];r[p].push(d.attributes[p]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(a[p]===void 0)a[p]=[];a[p].push(d.morphAttributes[p])}if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,p,u),c+=p}}if(n){let u=0,d=[];for(let g=0;g<e.length;++g){let p=e[g].index;for(let y=0;y<p.count;++y)d.push(p.getX(y)+u);u+=e[g].attributes.position.count}h.setIndex(d)}for(let u in r){let d=Hl(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;h.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[u]=[];for(let g=0;g<d;++g){let p=[];for(let S=0;S<a[u].length;++S)p.push(a[u][S][g]);let y=Hl(p);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;h.morphAttributes[u].push(y)}}return h}function Hl(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let u=e[c];if(t===void 0)t=u.array.constructor;if(t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=u.itemSize;if(n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=u.normalized;if(i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=u.gpuType;if(s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*n}let a=new t(r),l=new Zt(a,n,i),h=0;for(let c=0;c<e.length;++c){let u=e[c];if(u.isInterleavedBufferAttribute){let d=h/n;for(let g=0,p=u.count;g<p;g++)for(let y=0;y<n;y++){let S=u.getComponent(g,y);l.setComponent(g+d,y,S)}}else a.set(u.array,h);h+=u.count*n}if(s!==void 0)l.gpuType=s;return l}var Ho=[{x:764,width:62,back:257,top:193,bottom:53,drop:91,count:10},{x:944,width:64,back:653,top:591,bottom:493,drop:53,count:7}],Wl={masonry:59,render:48,carpet:54,sage:53,landing:51,flock:38,feather:38,rug:54,ceiling:48,study:47,taupe:48,wood:98,walnut:39,tile:42,band:27,runner:66,paper:38,kpaper:36,roof:69,grass:128,soil:50,hedge:43,leaf:48,yew:69,spruce:50,brick:86,path:79,drive:85,cushion:26,tweed:22,hide:32,fabric:34,quilt:40,bedvalance:30,silk:72,linen:33,cane:17,darkwood:54,honey:46,stonewall:56,tea:11,gingham:17,china:14,tin:30,marble:51,boards:73,stonefire:55,steel:38,stonepath:64};function Vl(){let e,t=121,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i={},s=[],r=[],a=16775920,l=12091731,h=5322536,c=3685435,u=16772565,d=12819843,g=3692875,p=16777215,y=11569741,S=16775664,_=(o,f=5)=>Math.min(96,Math.ceil(o/f));function x(o,f,v,w,A,L="",F=0,N=0,J=0,W="planar"){if(!o.index)o.setIndex(Array.from({length:o.attributes.position.count},(ae,re)=>re));o.rotateX(N),o.rotateZ(J),o.rotateY(F),o.translate(f,v,w);let z=L||"plain",O=i[z]??=[],k=[],ee=o.attributes.position,U=o.attributes.normal,Z=o.attributes.uv,se=new yt(A),ne=Wl[L];for(let ae=0;ae<ee.count;ae++){let re=1;if(["hedge","leaf","yew","spruce"].includes(L))re=0.44+0.56*(U.getY(ae)+1)*0.5;if(k.push(se.r*re,se.g*re,se.b*re),Z&&["leaf","yew","hedge","spruce"].includes(z))Z.setXY(ae,Z.getX(ae)*(z=="spruce"?3:4),Z.getY(ae)*1.5);else if(Z&&ne&&W=="planar"){let de=ee.getX(ae),b=ee.getZ(ae),I=ee.getY(ae);Z.setXY(ae,(Math.abs(U.getX(ae))>0.7?b:de)/ne,(Math.abs(U.getY(ae))>0.7?b:I)/ne)}}o.setAttribute("color",new ut(k,3)),O.push(o)}function m(o,f,v,w,A,L,F,N="",J=0,W=0,z=0,O=0){if(w<=0||A<=0||L<=0)return;let k=w+L>700?17:f<-4?12:Math.min(w,A,L)<0.8?5:4;if(F===d)F=16774896,N="render";if(F===a&&!N)F=16776439;if(N=="rough")N="";if(N=="wood"&&F==h)N="darkwood",F=p;else if(N=="wood"&&F==l)N="walnut",F=p;if(N=="roof")F=p;if(N=="glass")F=14543088;if(!N&&F===c)N="steel";if(!N&&F===y)N="gold";let ee=J?new Bn(w,A,L,2,J):new dn(w,A,L,_(w,k),_(A,k),_(L,k));x(ee,o,f,v,F,N,W,z,O)}function T(o,f,v,w,A,L,F,N=""){x(new Jt(1,14,10).scale(w,A,L),o,f,v,F,N)}function C(o,f,v,w,A,L,F=w){x(new Ct(w,F,A,18,_(A,7)),o,f,v,L)}function V(o,f,v,w,A=0,L=60){r.push([o-v/2,f-w/2,o+v/2,f+w/2,A,A+L])}function D(o,f,v,w,A,L,F="",N=6){m((o+v)/2,A-N/2,(f+w)/2,v-o,N,w-f,L,F)}let E=Math.PI/2,q=-E,Q=Math.PI;function M(o,f,v,w,A,L,F,N=p,J=0,W=0){let z=new Bt(w,A,W?40:_(w,4),_(A,4));if(W){let O=z.attributes.position;for(let k=0;k<O.count;k++){let ee=z.attributes.uv.getX(k),U=z.attributes.uv.getY(k);O.setZ(k,W*(Math.sin(ee*29+U*0.45)+Math.cos(ee*61-U*0.5)*0.23)),O.setY(k,O.getY(k)+W*0.55*Math.sin(ee*19)*Math.pow(1-U,5))}z.computeVertexNormals()}x(z,o,f,v,N,F,L,J)}function R(o,f,v,w,A=0){return[o+w*Math.sin(v)+A*Math.cos(v),f+w*Math.cos(v)-A*Math.sin(v)]}function K(o,f,v,w,A,L,F,N,J="",W=0,z=""){if(m(o,f,v,w,A,L,N,J,W,F),z){let[O,k]=R(o,v,F,L/2+0.18);M(O,f,k,w-0.4,A-0.4,F,z)}}function oe(o,f,v,w,A=0){K(o,A+21,f,w,27,3,v,16183783,"",1);for(let L=2;L<w-1;L+=2){let[F,N]=R(o,f,v,1.8,L-w/2);K(F,A+21,N,1.4,25,1.2,v,16776436,"",0.5)}for(let L of[-1,1]){let[F,N]=R(o,f,v,0,L*(w/2+1));C(F,A+6,N,0.55,12,a),C(F,A+11,N,1.4,3,c)}}function ue(o,f,v,w,A=0,L=135,F=a,N=[],J=!1){let W=o==v,z=W?f:o,O=W?w:v;function k(U,Z,se,ne,ae,re=J?9:5,de=""){if(Z<=U||ne<=se)return;let b=(U+Z)/2;m(W?o:b,A+(se+ne)/2,W?b:f,W?re:Z-U,ne-se,W?Z-U:re,ae,de)}function ee(U,Z){if(Z<=U)return;if(k(U,Z,0,L,J&&f==101&&A==0?u:F,J?9:5,J?"rough":""),A>=0&&L>=90)k(U,Z,0,7,a,J?11:7),k(U,Z,L-5,L,a,J?11:7);if(J&&A==0&&L==135){if(f==657&&!W)k(U,Z,0,L,16249319,9.4);let se=W?o==532?1:-1:f==285||f==588?1:-1,ne=W&&o==997?14672591:16381163;m(W?o+se*4.55:(U+Z)/2,L/2,W?(U+Z)/2:f+se*4.55,W?0.2:Z-U,L,W?Z-U:0.2,ne)}s.push([W?o:U,W?U:f,W?o:Z,W?Z:f,A]),V(W?o:(U+Z)/2,W?(U+Z)/2:f,W?8:Z-U,W?Z-U:8,A,L)}for(let[U,Z,se=0,ne=106]of N){ee(z,U),k(U,Z,ne,L,F===d?16381161:F),z=Z;let ae=f==101||W&&f==101?8410683:se?a:16775658;for(let re of[U,Z])k(re-1.6,re+1.6,0,ne+2,ae,12);if(k(U,Z,ne,ne+2,ae,12),se){if(k(U,Z,0,se,f==1105?d:16381161),k(U-2,Z+2,se,se+3,a,16),f==592||o==532&&U==671||U==750)k(U,Z,se+3,ne,a,1.4,"frost");else k(U,Z,se+3,ne,12379887,1,"glass");if(!(f===285&&U===773))for(let re=1;re<(f==1105?1:Math.ceil((Z-U)/54));re++){let de=U+re*(Z-U)/(f==1105?1:Math.ceil((Z-U)/54));k(de-1,de+1,se,ne,ae,5)}if(f==1105){for(let re of[U+17,Z-17])k(re-1.6,re+1.6,se,ne,a,6);k(U,U+17,ne-16,ne-14,a,5),k(Z-17,Z,ne-16,ne-14,a,5)}else if(f==592)k((U+Z)*0.5-1.25,(U+Z)*0.5+1.25,se,ne,a,6);else if(Z-U>40&&!(f===285&&U===773))k(U,Z,ne-16,ne-14,ae,5);V(W?o:(U+Z)/2,W?(U+Z)/2:f,W?7:Z-U,W?Z-U:7,A,L)}else if(A==0&&L>110&&Z-U<55)k(U+1,U+3,0,ne-1,u,9)}ee(z,O)}let me=(o,f,v,w=[],A=a,L=0,F=135,N=!1)=>ue(f,o,v,o,L,F,A,w,N),he=(o,f,v,w=[],A=a,L=0,F=135,N=!1)=>ue(o,f,o,v,L,F,A,w,N),Ie=(o,f,v,w=[],A=d,L=0,F=135)=>me(o,f,v,w,A,L,F,!0),ce=(o,f,v,w=[],A=d,L=0,F=135)=>he(o,f,v,w,A,L,F,!0);D(532,285,871,590,0,16773845,"tile"),D(532,588,944,660,0,p,"landing"),D(532,656,997,1075,0,p,"carpet"),D(533,286,724,657,0.3,p,"rug",1),D(533,659,718,854,0.3,p,"study"),D(533,854,732,1075,0.3,p,"sage"),D(895,660,997,874,0.4,11378076,"carpet"),D(649,665,718,749,0.5,l,"wood"),D(532,101,764,285,0,p,"wood"),D(532,285,871,660,141,a,"",6),D(870,587,944,660,141,a,"",6);for(let o of[[532,658,770,1075],[770,870,997,1075],[770,658,997,770],[894,770,997,870]])D(...o,141,a,"",6);Ie(285,532,871,[[569,684],[773,828,51,116]]),ce(532,285,1075,[[671,707,41,113]]),ce(871,285,590,[[495,546,45,115]]),Ie(588,871,944,[[912,934,65,112]]),ce(944,588,657,[[599,642]]),Ie(657,532,997,[[719,795]],a,0,135);let Oe=13751491;ce(997,657,874,[[750,792,81,116]]);function Ve(o,f,v){s.push([997,874,997,1075,0]),V(997,974.5,8,201,0,135);for(let[W,z]of[[3.5,7],[132.5,5]])m(997,W,974.5,11,z,201,a);for(let[W,z,O,k]of[[992.35,q,Oe,""],[1001.5,E,16774896,"render"]]){for(let[Z,se,ne,ae]of[[874,o-19,0,135],[o+19,1075,0,135],[o-19,o+19,0,f-19],[o-19,o+19,f+19,135]])M(W,(ne+ae)/2,(Z+se)/2,se-Z,ae-ne,z,k,O);let ee=new hr(v,19,96,4),U=ee.attributes.position;for(let Z=0;Z<U.count;Z++){let se=U.getX(Z),ne=U.getY(Z),ae=Math.floor(Z/97)/4,re=(1-ae)*v/Math.hypot(se,ne)+ae*19/Math.max(Math.abs(se),Math.abs(ne));U.setXY(Z,se*re,ne*re)}x(ee,W,f,o,O,k,z)}function J(W,z){let O=new Pn(W.map(([k,ee])=>new Pe(k,ee)),96);x(O,997,f,o,z,"",0,0,q)}J([[v,0.8],[v,-4.15],[v+0.09,-4.49],[v+0.26,-4.67],[v+0.4,-4.7]],16776697),J([[v,4.5],[v,2.9],[v,0.72]],16315625),J([[v+0.14,3.58],[v+0.14,0.1],[v-0.2,-0.13],[v-1.12,-0.13],[v-1.35,0.07],[v-1.35,0.71],[v-1.69,0.71],[v-1.92,0.89],[v-1.92,1.56],[v-2.32,1.79],[v-2.32,3.04],[v-1.43,3.58],[v+0.14,3.58]].reverse(),16776438),J([[v-2.28,1.77],[v-2.48,1.96],[v-2.48,2.75],[v-2.28,2.97]].reverse(),6643541),J([[v,4.02],[v+0.73,4.54],[v+0.88,4.76],[v+0.88,4.94],[v+0.65,5.24],[v-0.35,5.24],[v-0.7,5],[v-0.74,3.52]],16118765);for(let W of[q,E])x(new Ms(v-2.36,96),999.36,f,o,p,"glass",W)}Ve(1025,87,15.6),Ie(1075,532,997,[[570,699,0,128],[743,791],[835,964,0,128]]);for(let o of[570,835]){D(o,1075,o+129,1105,0,p,"carpet"),D(o,1075,o+129,1105,140,a,"",5);for(let f of[o,o+129])ce(f,1075,1105,[[1079,1101,42,118]]);Ie(1105,o,o+129,[[o+9,o+120,42,118]]),m(o+64,136,1105,142,8,12,a);for(let f of[-1,1]){if(f==1)M(o+64,21,1100.1,126,40,Q,"",a);let v=o==570?"plum":"curtain",w=o+64+f*59;for(let A of[-1,1])M(w,66,1070+A*2,22,121,A>0?0:Q,v,p,0,1.9)}m(o+64,128,1071,142,8,7,a),m(o+64,125,1088,124,5,35,a),oe(o+64,1096,Q,86)}for(let o of[732,800])he(o,1011,1075);me(1011,732,800,[[743,791]]),m(730,57,1083,7,114,10,u),m(802,57,1083,7,114,10,u),m(766,118,1083,87,9,16,u),m(766,126,1083,94,6,20,h);for(let o of[570,835]){m(o+64,41,1109,139,4,10,u);for(let f of[o+5.8,o+123.2])m(f,80,1110,10.4,80,4,a,"",0.38);m(o+64,122,1109,140,6,9,u)}for(let o of[538,990])m(o,64,1080,3,128,3,15459546),m(o,5,1081,5,10,4,c);for(let o of[729,803])m(o,57,1087,9.4,113,5.48,u);he(724,285,389),he(724,450,592),m(724,23.2,419.5,5,46.4,61,a),m(724,105.15,419.5,5,59.7,61,a),V(724,419.5,5,61,0,135),s.push([724,389,724,450,0]),me(469,724,774),me(592,710,871,[[746,798,51,106],[808,853]]),he(710,592,657,[[599,644]]),he(870,590,657,[[597,641]]),he(719,657,854,[[673,716],[797,841]]),he(649,657,749),me(749,649,719),me(854,532,732),he(732,854,1011,[[860,905]],14409931),he(795,657,770,[[692,737]]),me(770,795,894),he(894,657,874,[[821,866]]),me(874,800,997,[],12962748),he(800,874,1011,[[892,937]]),Ie(101,532,764,[[537,759,32,115]],a,0,120),ce(532,101,285,[[106,277,32,115]],a,0,120),ce(764,101,285,[[107,197,32,115],[201,246]],a,0,120),m(648,127,193,241,2,192,12642036,"glass",0,0,-0.08);for(let o=532;o<=768;o+=46)m(o,126,193,3,5,192,h,"",0,0,-0.08);for(let o of[101,283])m(648,o==101?119:134,o,240,6,4,h);for(let o of[532,764])m(o,124,193,5,9,190,h,"",0,0,-0.08);D(292,717,525,1075,0,10066325),Ie(717,292,525,[[338,398,50,94],[443,488]],d,0,115),Ie(1075,292,525,[[314,492]],d,0,115),ce(292,717,1075,[],d,0,115),ce(525,717,1075,[],d,0,115),D(284,710,532,1083,120,c,"",6);for(let o=975;o<1075;o+=6)m(402,108,o,180,4,5,a);for(let[o,f,v,w,A]of[[101,284,764,161,211],[284,635,724,306,380]]){D(532,o,v,f,-91,10066066,"tile"),ce(532,o,f,[[w,A,0,84]],d,-91,91),ce(v,o,f,[],d,-91,91);for(let L of[o,f])Ie(L,532,v,[],d,-91,91);for(let L=o+30;L<f-20;L+=70)m(v-24,-77,L,35,28,45,12162153),m(v-24,-62,L,36,2,46,l)}ce(532,635,717,[],d,-91,91),ce(871,285,590,[],d,-91,91),Ie(285,724,871,[],d,-91,91),Ie(588,870,944,[],d,-91,91),ce(944,588,658,[],d,-91,91),Ie(657,944,997,[],d,-91,91),ce(997,657,920,[],d,-91,91);for(let[o,f,v,w]of[[636,662,848,774],[636,774,770,870],[636,870,897,1004],[717,1004,820,1051]])D(o,f,v,w,141.4,p,f<870?"sage":"taupe",1);Ie(662,636,848,[[703,806,37,105]],a,141,111),ce(636,662,1004,[],u,141,111),ce(848,662,774,[],u,141,111),me(774,774,894,[],u,141,111),he(894,774,870,[],u,141,111),me(870,636,897,[[720,763]],u,141,111),ce(897,870,1004,[],u,141,111),Ie(1004,636,897,[[717,820,0,111]],u,141,111);for(let o of[717,820])ce(o,1004,1051,[],a,141,111);Ie(1051,717,820,[[727,810,40,103]],a,141,111),D(631,657,902,1009,256,a,"",4),D(709,1000,828,1058,257,c,"",5),D(717,1000,820,1051,252,a,"",3);function ze(o,f,v="roof"){let w=new Nt;w.setAttribute("position",new ut(o.flat(),3)),w.setAttribute("uv",new ut(o.flatMap(()=>[0,0]),2)),w.setIndex(o.length==4?[0,1,2,0,2,3]:[0,1,2]),w.computeVertexNormals(),x(w,0,0,0,v=="roof"?p:f,v)}let at=7753801;for(let[o,f]of[[516,634],[1013,899]])ze([[o,142,639],[o,142,1090],[f,267,1005],[f,269,727]],at),ze([[o,142,1090],[f,267,1005],[f,142,1090]],at);for(let[o,f]of[[634,717],[820,899]])ze([[o,267,1005],[f,267,1005],[f,o==717?191:142,o==717?1048:1090],[o,o==717?191:142,o==717?1048:1090]],at);ze([[717,187,1051],[820,187,1051],[820,142,1090],[717,142,1090]],at),D(634,721,899,1005,267,at,"roof"),D(520,275,883,659,147,c,"roof"),m(766,139,1100,492,9,22,a),m(765,139,1088,503,7,9,a),m(765,145,1092,504,4,5,c),ze([[516,142,639],[634,269,727],[636,245,711],[636,142,639]],at),ze([[848,142,639],[848,269,727],[899,269,727],[1013,142,639]],at),ze([[636,142,639],[636,173,660],[848,173,660],[848,142,639]],at),D(630,653,854,723,259,at,"roof");for(let o of[516,1013])m(o,139,864,9,7,456,a);for(let o=0;o<6;o++)m(776+o*13,5+o*5,796,13,10+o*10,50,p,"landing");for(let o=0;o<2;o++)m(871,35+o*5,783+o*24.5,46,70+10*o,24.5,p,"landing");for(let o=0;o<2;o++)m(871,88+o*9,832+o*25,46,9,25,p,"landing");m(871,42,820,46,84,3,a),m(871,86,845,46,3,48,a,"",0,-0.17),V(871,820,46,3,0,64);for(let o=0;o<5;o++)m(840-o*16,105+o*8,846,16,8,48,p,"landing");for(let o=0;o<13;o++){let f=771+o*6;m(f,23+o*4.6,772,1.6,46,1.6,a),m(f,160,865,2,40,2,a)}m(807,74,772,100,4,4,a,"",0,0,0,0.655),m(770,160,796,4,41,53,a),m(808,180,865,80,4,4,a),V(809,772,85,3,0,118),V(770,795,4,51,141),V(809,821,78,2,0,141);for(let o=0;o<16;o++){let f=8+4.8*o;m(773+4.8*o,f/2,822.2,4.7,f,1.3,a)}m(770,38,822,5,76,5,S,"",0.8),m(812,89,822,100,4,4,S,"",0,0,0,0.68);for(let o of[723,809])for(let f=0;f<5;f++)m(o+(o<765?1:-1)*3,8+f*21,1087,13,12,5.49,15918543);for(let o of[716,820])m(o,217,1051,5,74,6,a);m(768,179,1052,109,4,6,a),m(768,251,1053,114,5,9,a);function Me(o,f,v,w,A,L,F=1){let N=L===1,J=["tweed","hide","fabric"][L],W=32*v,z=16777215,O=N?11909033:15130062,k=(ne,ae,re)=>{let[de,b]=R(o,f,w,re,ne*F);return[de,A+ae,b]},ee=(ne,ae,re,de,b,I)=>{let[B,G,H]=k(ne,ae,re);T(B,G,H,de,de,de,b,I)},U=(ne,ae)=>Math.sign(ne)*Math.pow(Math.abs(ne),ae);function Z(ne,ae,re,de,b,I,B,G,H=J,le=16777215,ge=0){let Se=n()*6.28,Ae=G==="arm",Ce=G==="back",ke=G==="seat",Le=G==="pillow",it=new Bt(1,1,72,48),pe=it.attributes.position;function Re(ve,He){let st=Math.cos(ve),ht=Math.sin(ve),mt=U(Math.sin(He),Le?0.59:0.49),Mt=U(Math.cos(He),Ae?0.64:0.52),bt=U(st,Ae?0.74:0.51)*Mt,Tt=mt,jt=U(ht,Ae?0.72:0.5)*Mt,$n=Math.abs(bt),Yt=Math.max(0,ht),vi=0.016*(Math.sin(ve*29+He*5+Se)+0.61*Math.cos(45*ve-12*He))*Math.pow(Math.abs(mt),3),yi=(Math.sin(bt*31+Tt*4+Se)+0.45*Math.sin(bt*51-Tt*5))*(0.2+0.8*Math.abs(Tt)**5),Er=Math.exp(-Math.pow((1-Math.abs(bt))*11,2));if(Ce){let ta=Math.exp(-Math.pow(10*(mt+0.19+0.048*Math.cos(3.2*bt+Se)),2)),Ac=Math.exp(-Math.pow(8*($n-0.75+mt*0.04),2))*(0.5+0.5*mt),Ec=Math.exp(-Math.pow((mt-0.68)*2.5,2));jt+=Yt*(0.29*Ec-0.37*ta-0.16*Ac-0.09*bt*bt+0.025*yi),bt*=1+0.04*mt-0.075*mt*mt-0.065*ta,Tt-=0.047*$n**3}else if(ke)jt-=0.18*Math.exp(-3.8*(bt*bt+mt*mt))*Yt,jt+=0.042*yi*Yt+0.046*Math.cos(5*bt+Se)*Math.abs(Tt)**2,bt*=1+0.045*mt;else if(Ae)bt*=0.98+0.11*mt-0.05*mt*mt,jt+=0.054*Math.sin(mt*3.1+Se)+0.046*yi,bt+=0.034*Math.cos(mt*12+ve*5);else if(Le)bt*=0.96+0.12*mt*mt,Tt*=0.98+0.105*$n*$n,jt+=Yt*(0.17-0.22*Math.exp(-9*(mt*mt+bt*bt))+0.08*yi);let $o=Math.exp(-Math.pow((ht-0.37)*13,2));jt+=vi-0.023*$o,bt*=1+vi-0.013*$o,Tt+=0.018*Math.cos(bt*5+Se)*mt;let jo=bt*de*0.5,Ko=Tt*b*0.5,Qo=jt*I*0.5,ea=Ko*Math.cos(B)-Qo*Math.sin(B),Tc=Ko*Math.sin(B)+Qo*Math.cos(B);return k(ne+jo*Math.cos(ge)-ea*Math.sin(ge),ae+ea*Math.cos(ge)+jo*Math.sin(ge),re+Tc)}for(let ve=0;ve<pe.count;ve++){let He=-it.attributes.uv.getX(ve)*Math.PI*2,st=(it.attributes.uv.getY(ve)-0.5)*Math.PI;pe.setXYZ(ve,...Re(He,st))}it.computeVertexNormals();for(let ve=0;ve<=48;ve++){let He=it.attributes.normal,st=ve*73,ht=new j().fromBufferAttribute(He,st).add(new j().fromBufferAttribute(He,st+72)).normalize();He.setXYZ(st,ht.x,ht.y,ht.z),He.setXYZ(st+72,ht.x,ht.y,ht.z)}if(x(it,0,0,0,le,H),G==="base")return;let je=[];for(let ve=0;ve<=32;ve++)je.push(new j(...Re(0.43,Math.PI*(ve/32-0.5))));for(let ve=32;ve>=0;ve--)je.push(new j(...Re(Math.PI-0.43,Math.PI*(ve/32-0.5))));let Xe=new pn(je,!0);x(new Nn(Xe,88,Le?0.09:0.135,5,!0),0,0,0,O,H)}for(let ne of[-1,1])for(let ae of[-15,15]){let[re,de,b]=k(ne*(W/2-2),1.76,ae);C(re,de,b,1.95,3.55,h,1.48)}Z(0,10,-1,W+10,16,42,0,"base");for(let ne=0;ne<v;ne++){let ae=(ne-(v-1)*0.5)*32;Z(ae,31,-16,34.3,44,12,-0.12,"base"),Z(ae,37,-9.6,34.8,37+n()*1.25,15.2,-0.214+n()*0.04,"back"),Z(ae,18.3,8.35,33.2,31,12,-1.49,"seat"),Z(ae,10.75,18.4,32.2,16.3,9,0.107,"foot")}for(let ne of[-1,1]){let ae=(W/2+3.1)*ne;if(Z(ae,16,1.4,9.3,30,40,0.028,"base"),Z(ae,29,1,12.4,42,11.3,-1.61,"arm"),Z(ae*0.99,34,-13,10.7,33,17,-0.26,"arm"),L===0){let re=k(ae,29.9,21.7);K(...re,6.3,3.8,5.8,w,p,"walnut",1.84),te([k(ae,30.3,22.7),k(ae,32.6,19.1),k(ae,33.1,14.1)],1.52,p,"walnut",!0)}if(!N&&ne===1||v===3&&ne===-1)Z((W/2-8)*ne,31,4,19,19,9,-0.35,"pillow",N?"wool":"pillow",16777215,-0.34*ne)}let se=Math.abs(Math.sin(w))>0.7;V(o,f,se?43:(W+13)*F,se?(W+13)*F:43,A)}function Fe(o,f){function v(w,A,L,F){let N=new Pn([[0,-0.8],[0.91,-0.8],[0.985,-0.49],[1,0],[0.985,0.54],[0.95,0.8],[0,0.8]].map(([W,z])=>new Pe(W,z)),60),J=N.attributes.position;for(let W=0;W<J.count;W++){let z=J.getX(W),O=J.getZ(W),k=Math.hypot(z,O);if(k>0){let ee=Math.pow((z/k)**12+(O/k)**12,-0.08333333333333333);J.setX(W,z*ee),J.setZ(W,O*ee)}}N.computeVertexNormals(),x(N.scale(A,1,L),o,w,f,F,"darkwood")}v(7,13,28,15654102),v(22,16.3,32,p);for(let w of[-1,1])for(let A of[-1,1])_e(o+10.5*w,0,f+17*A,[[0,0],[1.75,0],[1.9,1.1],[1.3,2],[1,4],[1.8,5],[1.85,7],[1.3,8],[0.93,9],[1.55,14],[1.74,16],[1,17],[1,18],[1.8,19],[2,22],[0,22]],p,"darkwood");for(let w=0;w<3;w++){let A=0.08-w*0.18;m(o,8.45+w*1.35,f+4,18,1.32,25,[4739415,7548709,3426621][w],"",0.2,A),m(o+0.4,8.45+w*1.35,f+4,17.6,0.96,24.7,u,"",0.2,A)}et(o-2,22.95,f+11,0.78),Ze(o-2,23.36,f+11,14664877,0.96),C(o-2,26.8,f+11,1.77,0.12,5518633),m(o+3,23.46,f-9,3.2,1.12,12,2434856,"",0.5,-0.4);for(let w=0;w<7;w++)for(let A=-1;A<2;A++){let[L,F]=R(o+3,f-9,-0.4,w*1.14-3.85,A*0.82);T(L,24.04,F,0.29,0.12,0.32,w===0&&A===-1?10499108:8751241)}V(o,f,31,61)}function Qe(o,f,v,w,A,L,F=h){for(let N of[-1,1])for(let J of[-1,1])m(o+N*(w/2-2),f+A/2,v+J*(L/2-2),2,A,2,F,"",0.4)}function Ke(o,f,v,w,A=0,L=37,F=l){Qe(o,A,f,v,L,w,F),m(o,A+L,f,v,2,w,F,"wood",0.8),V(o,f,v,w,A)}function Ge(o,f,v,w=0,A=S){let L=A===l;Qe(o,w,f,21,22,21,L?l:h),K(o,w+23,f,23,4,22,v,L?8933430:A,"",1.8);let[F,N]=R(o,f,v,11);if(L){K(F,w+44,N,23,5,2,v,l,"wood",1);for(let J=-2;J<=2;J++){let[W,z]=R(F,N,v,0,J*5);K(W,w+33,z,1.8,20,1.7,v,l,"wood",0.5)}}else{let J=(W,z,O)=>{let[k,ee]=R(o,f,v,O,W);return[k,w+z,ee]};for(let W of[-1,1])te([J(W*9,19,8.7),J(W*9.5,43,11),J(W*8.6,49,12)],1.01,p,"darkwood",!0);te([J(-9,47,12),J(0,49,13),J(9,47,12)],1.64,p,"darkwood",!0);for(let W=-2;W<=2;W++)te([J(W*3.09,24,10.5),J(W*3.09,47.5,12.5)],0.56,p,"walnut");K(F,w+38,N,15.46,14.4,3.3,v,A,"linen",1.56)}}function Ye(o,f,v,w,A,L,F,N=0,J=u,W=1){let z=Math.abs(Math.sin(L))>0.9;K(o,N+A/2,f,v,A,w,L,J===l?p:J,J==l?"honey":"");for(let O=0;O<W;O++){let[k,ee]=R(o,f,L,w/2+0.6,(O-(W-1)/2)*v/W);if(K(k,N+A/2+1,ee,v/W-0.3,A-2,1.2,L,J,"",0.3,F),["drawer","wardrobe","dresser","pine","panel","darkwood"].includes(F)){let U=F==="drawer"||F==="dresser"?3:1,Z=v/W-1.1,se=(A-3)/U;for(let ne=0;ne<U;ne++){let ae=N+2+se*(ne+0.5),[re,de]=R(k,ee,L,0.86);if(K(re,ae,de,Z,se-0.6,1.15,L,p,F,0.48),se>36)[re,de]=R(k,ee,L,1.53),K(re,ae,de,Z-5,se-8,0.65,L,13878192,F,0.3),[re,de]=R(k,ee,L,1.94),K(re,ae,de,Z-6.3,se-9.3,0.55,L,16776436,F,0.26);let[b,I]=R(k,ee,L,2.25,U===1?(O%2?-1:1)*(Z/2-2):0),B=U===1?N+A*0.43:ae;if(T(b,B,I,1.08,1.08,1.08,13343321,"gold"),se>36)te([[b,B,I],[b,B+6,I]],0.42,13673815,"gold")}}}V(o,f,z?w:v,z?v:w,N,A)}function vt(o,f,v,w,A=0,L=0){Me(o,f,v,w,A,L)}function rt(o,f,v=0,w=25){C(o,v+w*0.16,f,w*0.2,w*0.32,12680277,w*0.14);for(let A=0;A<20;A++){let L=Math.sin(A*2.4),F=Math.cos(A*2.4);x(new Jt(1,7,5).scale(w*0.05,w*0.34,w*0.09),o+L*w*0.19,v+w*(0.56+0.1*n()),f+F*w*0.19,A%2?4878385:8819544,"",A*2.4,0.84+n()*0.45)}}function we(o,f,v){C(o,v+4,f,2.8,8,8690313,3.4);for(let w=0;w<15;w++){let A=8+n()*7,L=w*2.4,F=n()*0.58;x(new Ct(0.13,0.21,A,6),o+Math.sin(L)*A*F/2,v+5+A/2,f+Math.cos(L)*A*F/2,g,"",L,F);let N=o+Math.sin(L)*A*Math.sin(F),J=f+Math.cos(L)*A*Math.sin(F);for(let W=0;W<5;W++)T(N+Math.sin(W*1.25)*0.9,v+5+A*Math.cos(F),J+Math.cos(W*1.25)*0.9,0.8,1.35,0.8,w%3?16762169:16776691)}}function X(o,f,v,w=!1){let A=Math.sign(v);K(o,2,f,79,3,32,v,u,"",1),K(o,31,f,68,55,14,v,u,"",0,w?"stonefire":"marble"),K(o+A*7.7,23,f,29,38,2,v,y,"",0,"flame");for(let L of[-1,1])K(o+A*9.15,23,f+L*13,1.4,38,1.6,v,y,"gold",0.31),C(o+A*14,10,f+L*11,0.71,13,y),T(o+A*14,17,f+L*11,1.12,1.24,1.12,y,"gold");K(o+A*9.3,40,f,27,3,2,v,y,"gold",0.35),K(o+A*10,37,f,24,2,3,v,c,"steel",0.34);for(let L=0;L<5;L++)K(o+A*14,5+L*1.98,f,22,0.84,1.1,v,L%2?c:y,L%2?"steel":"gold",0.38);for(let L=0;L<26;L++)T(o+A*(11+n()*2),10+n()*4,f+(n()-0.5)*18,1.34,1.4,1.8,L%4?2695454:10306586);for(let L of[-1,1])K(o+A*7.8,30,f+L*28,10,54,1.8,v,w?14734530:u,"",0.6);if(K(o,59,f,75,2,18,v,w?c:u,"",0.65),K(o,66,f,12,12,4,v,y,"",1,"clock"),w)rt(o,f-24,60,10);else we(o+A*13,f+21,4);V(o,f,16,74)}function Ne(o,f,v){K(o,2,f,48,3,22,v,h,"wood"),K(o,25,f,48,2,22,v,h,"wood");for(let L of[-22,-11,11,22]){let[F,N]=R(o,f,v,0,L);K(F,13,N,2,21,21,v,h,"wood")}let[w,A]=R(o,f,v,8);M(w,13,A,18,19,v,"books"),K(o,28,f,23,3,10,v,c,"",1),K(o,44,f,48,30,3,v,1513241,"",1),[w,A]=R(o,f,v,1.7),M(w,45,A,46,26,v,"screen"),V(o,f,22,45)}vt(831,971,2,E),vt(931,910,1,-1.13),vt(866,1043,1,2.32),X(985,966,q),Ne(967,1035,-2.09),rt(983,905,36,17),Ye(980,907,35,22,36,q,"darkwood",0,h);for(let o=0;o<3;o++)Ke(878,897,31-o*6,18-o*2,0,25-o*4,h);oe(874,882,0,46),M(537.1,68,467,357,123,E,"flock");for(let[o,f,v,w]of[[290,389,6.5,129.5],[450,584,6.5,129.5],[389,450,6.5,46],[389,450,76,129.5]])M(721.18,(v+w)*0.5,(o+f)*0.5,f-o,w-v,q,"feather",16775665);M(627,134.76,469,178,357,0,"ceiling",p,E),vt(688,345,2,q,0,1);{let o=t;Me(689,474,1,q,0,1,0.91),t=o;for(let f=0;f<7;f++)n()}vt(572,497,1,2.03,0,1),X(545,405,E,!0),Ne(566,323,0.58),Fe(618,411);for(let o of[340,471])K(541,87,o,6,12,3,E,y,"",1),T(544,90,o,4,6,4,16773048,"glow");oe(608,648,Q,77),Ke(607,586,61,83,0,37,h),we(607,586,39);for(let o of[565,604])Ge(568,o,q),Ge(646,o,E);Ge(607,631,0),Ge(607,540,Q),M(727,64,528,108,119,E,"kpaper"),M(728,61,342,93,32,E,"tile"),M(728,61,458,15,32,E,"tile"),M(865.8,61,378,172,32,q,"tile"),D(760,319,835,485,0.76,p,"runner",0.3);for(let o=0;o<5;o++){let f=332+o*29;if(Ye(742,f,28.9,27,44,E,o==1||o==4?"drawers":"kitchen",0,l),Ye(737,f,28.9,18,36,E,"cupboard",76,l),o>=3)continue;if(Ye(852,f,28.9,26,44,q,o==1?"drawers":"kitchen",0,l),o<3)Ye(857,f,28.9,17,36,q,"cupboard",76,l)}Ye(799,304,84,27,44,0,"sink",0,l,3),M(827,23,319.3,27,40,0,"dishwasher"),Ye(852,419,31,27,114,q,"cupboard",0,l),M(836.7,66,419,30,60,q,"cooker"),Ye(852,461,49,27,114,q,"cupboard",0,l);for(let[o,f,v,w]of[[743,379,31,175],[852,360,29,87],[799,304,86,30]])m(o,45,f,v,2,w,16709094,"counter",0.6);M(851,46.7,367,28,26,q,"hob",p,q),D(801,484,842,589,0.76,p,"runner",0.3),C(761,38,527,28,2.1,l),C(761,19,527,5,38,l),V(761,527,44,44),Ge(761,490,Q,0,l),Ge(761,563,0,0,l),m(789,129,385,5,3,75,S,"glow",1);for(let o of[540,756]){for(let f of o===540?[106,148.75,191.5,234.25,277]:[107,152,197,246,276])m(o,73,f,3,83,3,h,"wood");if(o===540)m(o,100,193,3,2,171,h,"wood");else for(let[f,v]of[[151.5,90],[261,30]])m(o,100,f,3,2,v,h,"wood")}for(let o of[537,581.4,625.8,670.2,714.6,759])m(o,74,108,3,84,4,h,"wood");for(let o of[34,99,114])m(648,o,108,221,3,4,h,"wood");for(let o of[572,682])m(o,53,284,4,106,11,h,"wood");m(627,105,283,111,5,10,h,"wood"),m(654,52,285,53,102,2,13755627,"glass"),m(628,52,285,3,102,5,h,"wood"),K(669,18,112,30,33,6,0,h,"",1,"brass"),C(632,18,176,2.3,36,h),m(632,37,176,71,1.5,51,12038030,"glass",0.65),m(632,39,176,72,1.5,52,a,"glass",0.65),we(632,176,40),V(632,176,74,68),rt(557,134,0,38),rt(734,133,0,27),Ke(556,221,25,48,0,21),m(916,10,1060,30,17,21,p,"cushion",3),m(916,19,1060,32,6,22,p,"tweed",2.97),V(916,1060,30,21,0,22);function te(o,f,v=11052706,w="chrome",A=!1){let L=o.map((F)=>new j(...F));if(A)x(new Nn(new pn(L),26,f,9),0,0,0,v,w);else for(let F=1;F<L.length;F++){let N=L[F-1],J=L[F],W=N.clone().lerp(J,0.5),z=J.clone().sub(N),O=new Ct(f,f,z.length(),8);O.applyQuaternion(new Rn().setFromUnitVectors(new j(0,1,0),z.normalize())),x(O,W.x,W.y,W.z,v,w)}}function _e(o,f,v,w,A,L="ceramic",F=1,N=0){let J=new Pn(w.map(([W,z])=>new Pe(W*F,z*F)),32);x(J,o,f,v,A,L,0,N)}function Be(o,f,v,w,A,L,F,N,J,W){let z=new dn(w,A,L,24,16,16),O=z.attributes.position,k=Math.min(N,w*0.47,A*0.47,L*0.47);for(let ee=0;ee<O.count;ee++){let U=new j().fromBufferAttribute(O,ee),Z=U.clone();for(let G=0;G<3;G++){let H=[w,A,L][G]*0.5-k;Z.setComponent(G,Math.min(H,Math.max(-H,U.getComponent(G))))}let se=U.clone().sub(Z).normalize(),ne=U.x/w,ae=U.y/A,re=U.z/L,de=Math.pow(1-Math.abs(ne)*2,2),b=Math.sin(58*ne+Math.cos(ae*9+re*5)*2),I=0.17*Math.sin(74*ne+ae*7)*Math.pow(Math.abs(ae*2),3)+0.095*b-0.055*Math.cos(44*ae+re*14),B=0.42*Math.exp(-Math.pow(9*(ae-0.08*Math.cos(6*ne)),2))*(de+0.3);Z.addScaledVector(se,k+I-B+0.55*de),O.setXYZ(ee,Z.x,Z.y,Z.z)}z.computeVertexNormals(),x(z,o,f,v,p,F,J,W)}function nt(o,f,v,w,A,L,F){K(o,f,v,w,A,1.3,L,5387553,"darkwood");let[N,J]=R(o,v,L,0.76);K(N,f,J,w-1.6,A-1.6,0.26,L,S),[N,J]=R(o,v,L,0.96),M(N,f,J,w*0.74,A*0.67,L,F)}function Ze(o,f,v,w=14476779,A=1){_e(o,f,v,[[0,0],[1.6,0],[2,1.4],[2.25,4.2],[1.97,4.2],[1.72,0.4],[0,0.4]],w,"ceramic",A),te([[o+2*A,f+3.4*A,v],[o+3.7*A,f+3*A,v],[o+3.4*A,f+1.9*A,v],[o+1.8*A,f+1.2*A,v]],0.25*A,w,"ceramic",!0)}function et(o,f,v,w=1,A=0){_e(o,f,v,[[0,0],[3.6,0],[6.3,1],[6.4,1.3],[6,1.4],[4.4,0.62],[3.5,0.4],[0,0.4]],16776177,"ceramic",w,A),x(new Ht(6.26*w,0.065*w,5,36),o,f+1.32*w*Math.cos(A),v+1.32*w*Math.sin(A),y,"gold",0,A+E)}function Y(){for(let[o,f,v,w,A,L]of[[757.25,332,E,29,42,23],[838.25,332,q,29,42,23],[747.4,332,E,29,34,95],[847.25,332,q,29,34,95],[836.8,461,q,47,105,57],[799,318.8,0,27,42,23]]){let F=f===461?1:v===0?3:o>800?3:5;for(let N=0;N<F;N++){let[J,W]=R(o,f,v,0,v===0?(N-1)*28:(v===E?-1:1)*N*29);if(v===0&&N===2)continue;if(L===23&&v!==0&&(N===1||N===4)){for(let k=0;k<4;k++){let ee=7.6+10.2*k;K(J,ee,W,w-2,9.3,0.85,v,p,"honey",0.4);let[U,Z]=R(J,W,v,1.35);T(U,ee,Z,0.84,0.84,0.84,9917481)}continue}if(f===461)continue;tt(J,L,W,w,A,v);let[z,O]=R(J,W,v,1.27,(N%2?-1:1)*(w*0.5-2.7));T(z,L+(L>75?-1:1)*(A/2-3),O,1.08,1.08,1.08,9982499)}}}Y();for(let o of[739,855])m(o,114,389,23,3,146,p,"honey",0.6);M(832.1,72,417,13,24,q,"tea",p,0,0.7),M(832.05,39.5,423,15,25,q,"linen",15254949,0,0.86),m(801,46.24,304,52,0.67,22,13290440,"steel",0.3),m(791,46.64,304,24,0.4,18,6317157,"steel",0.2),te([[790,46.4,295],[790,58,295],[790,64,299],[790,63,304],[790,59,305]],0.76,p,"chrome",!0);for(let o of[786,794])te([[790,49,295],[o,51,295],[o,52,295]],0.56),te([[o-1.4,52,295],[o+1.4,52,295]],0.32);for(let o of[297,311])te([[804,47,o],[804,51,o],[826,51,o],[826,47,o]],0.27);for(let o=0;o<7;o++){let f=805+o*2.85;te([[f,47,297],[f,49,297],[f,49,311],[f,47,311]],0.21);let v=new Ct(6,5.75,0.42,32);x(v,f,52,305,S,"ceramic",0,0,1.31)}for(let o of[782,809,817])if(_e(o,54,292,[[0,0],[2.4,0],[3,4.9],[0,4.9]],o===782?13358774:S),o===809)we(o,292,58.8);else rt(o,292,58.8,11);for(let o=0;o<5;o++){let f=324+o*6;te([[860,74,f],[860,63,f]],0.27),T(860,61,f,1.3,2,1.7,11845055,"chrome")}for(let o of[844,858])for(let f of[361,373])C(o,47.5,f,4,1,c),m(o,48,f,11,0.6,0.7,c),m(o,48,f,0.7,0.6,11,c);x(new Ct(5.8,5.8,1.1,56),800,125,291,c,"",0,E),x(new Ms(5.52,56),800,125,291.8,p,"dial"),m(744,47,404,17,1,22,p,"honey",0.45),Ze(746,48,403,S),Ze(744,48,410,8494244);for(let o=0;o<5;o++)et(744,46.4+o*0.52,352,0.9);m(735,51,322,7,10,9,p,"walnut",1);for(let o=0;o<5;o++)m(734,58,319+o*1.6,1.1,8,0.95,c,"",0.36,0,0,-0.18);let P=new Bt(1,1,112,26),fe=P.attributes.position;for(let o=0;o<fe.count;o++){let f=P.attributes.uv.getX(o),v=P.attributes.uv.getY(o),w=2*Math.PI*f,A=Math.min(1,v*1.38)*28.3,L=Math.max(0,v-0.72)*3.57;A+=L*(0.9+0.9*Math.cos(w*17)+0.54*Math.sin(w*32)),fe.setXYZ(o,Math.sin(w)*A,39.46-L*(7.5+1.35*Math.sin(w*4)),Math.cos(w)*A),P.attributes.uv.setXY(o,Math.sin(w)*v*2.3,Math.cos(w)*v*2.3)}P.computeVertexNormals();for(let o=0;o<fe.count;o++)P.attributes.normal.setY(o,Math.abs(P.attributes.normal.getY(o)));x(P,761,0,527,p,"gingham",0,0,0,"cloth");for(let[o,f]of[[762,510],[762,544],[779,527],[744,527]]){let v=o==762?0:E;M(o,39.7,f,16.3,15.4,v,"mat",p,q),et(o,39.8,f);let[w,A]=R(o,f,v,0,7.6);K(w,40.2,A,0.7,0.52,9,v,13155486,"chrome",0.19)}for(let o of[752,770])_e(o,39.6,519,[[0,0],[2.2,0],[2.5,6],[2.3,6],[2,1],[0,1]],14148589,"vessel");for(let[o,f]of[[756,530],[766,526],[757,521]]){_e(o,39.6,f,[[0,0],[3,0.3],[5,4],[4.7,4],[0,1]],o===766?3692150:S);for(let v=0;v<18;v++)T(o+n()*5-2.5,42.4+n(),f+n()*5-2.5,0.92,0.72,1.1,o===766?7617567:13530148)}m(709,51,546,20,99,94,15054231,"darkwood"),V(709,546,20,94);for(let o=0;o<3;o++){let f=515+o*31;K(697,23,f,30,42,5,q,14856089,"darkwood",0.8),K(694,24,f,24,35,1,q,15516323,"darkwood",0.48),T(693,37,f,1,1,1,y,"gold");for(let v=0;v<3;v++){let w=45+18*v;for(let A=0;A<4;A++){let L=f-10+A*6;if((v+A+o)%3===0)Ze(694,w,L,S,0.82);else _e(694,w,L,[[0,0],[2,0],[0.5,0.7],[0.32,3.8],[1.9,5.3],[2.1,8.5],[1.7,8.5],[0.6,5]],o%2?10844727:S,o%2?"gold":"vessel")}}if(o!==1)m(689,63,f,0.45,35,29,p,"cabglass")}for(let o of[44,62,80,100])m(699,o,546,24,1.2,95,14791313,"darkwood");for(let o of[499,531,562,593])m(697,71,o,16,56,1.9,14791313,"darkwood");m(693,78.8,546,1.3,0.9,26,16764808,"glow");for(let o=0;o<7;o++)nt(694,87+o%3*1.5,506+o*13,10,12+o%3*2,q,o%2?"snow":"print");for(let o of[326,360])nt(720,78,o,31,24,q,o==326?"snow":"print2");for(let o=0;o<4;o++)nt(632-o%2*20,94-Math.floor(o/2)*19,650,16,13,Q,o%2?"print":"snow");for(let o of[41,63,85]){m(560,o,640,43,1,12,S);for(let f=0;f<4;f++)Ze(544+f*10,o+1,641,f%2?u:10447174)}for(let o=0;o<4;o++)et(567,72,644-o*0.7,1.2,-E);m(872,72,720,32,46,33,a,"",0.8);for(let o of[24,71])x(new Ct(10,10,1.4,36),854.5,o,720,3425108,"screen",0,0,E),M(854.35,o+17,720,28,5,q,"control");_e(705,0,298,[[0,0],[7,0],[7,1],[5,1.8],[1,2],[0.6,2.4],[0.6,87],[2.5,89],[0,89]],p,"gold"),_e(705,88,298,[[0,0],[1.8,0],[6,2],[10,5.5],[10.4,6],[9.9,6.3],[5,3],[0,2]],S,"glow"),te([[705,62,298],[701,68,298],[694,70,301],[691,66,304]],0.54,13351822,"gold",!0),T(691,65,304,2.3,3,2.3,S,"glow"),D(720,657,798,1011,0.74,p,"landing",0.55),D(770,822,894,874,0.78,p,"landing",0.5);for(let o of[821]){m(771,31,o,5.3,62,5.3,a,"",1);for(let f=1;f<12;f++){let v=771+f*6.45;m(v,23+f*5.25,o,1.8,49,1.8,S)}m(809,79,o,104,4,4,a,"",0,0,0,0.687)}m(810,35,821,98,10,5,a,"",0,0,0,0.7),m(807,110,845,89,6,49,a,"",0,0,0,-0.454),oe(771,598,0,47);for(let o of[744,943]){_e(760,132,o,[[0,0],[1,0],[2.1,1.2],[4.21,1.72],[4.47,3],[0,3]],y,"gold");for(let f=0;f<7;f++)x(new Ht(0.91,0.182,6,14).scale(1,1.46,1),760,131.63-f*1.78,o,y,"gold",f%2*E);for(let f of[104,118])_e(760,f,o,[[0,0],[1,0],[2,0.63],[7.13,1.2],[7.33,1.82],[6.88,2.09],[0,2.09]],12098653,"gold");for(let f=0;f<8;f++){let v=f*Math.PI*0.25,w=760+Math.sin(v)*6.6,A=o+Math.cos(v)*6.6;te([[w,105,A],[w,119,A]],0.23,12227935,"gold"),T(w,105.16,A,0.39,0.51,0.39,y)}x(new Ct(6.37,6.37,12.2,8,3),760,112,o,S,"vessel"),_e(760,105.8,o,[[0,0],[1.65,0.52],[2.2,3.97],[1.96,7.9],[0.83,9],[0,10]],u,"glow"),T(760,103.51,o,1,1.46,1,y,"gold")}for(let o of[887,760]){m(762,123,o,66,24,3,16775666);for(let f=0;f<24;f++)for(let v of[-1,1]){let w=(f+1)/25,A=20*(1-Math.sqrt(1-(1-w)**2));m(762+v*(32-f*0.68),111-A/2,o,0.69,A,3,a)}}for(let[o,f,v]of[[733,998,E],[719,760,E],[800,890,q],[712,649,E],[730,910,E]]){K(o,60,f,5,7,1,v,S,"",0.4);let[w,A]=R(o,f,v,0.8);K(w,60,A,1.6,2.7,0.45,v,a)}function ye(o,f,v,w,A){let L=["quilt","silk","duvet"][A],F=["","bedvalance","linen"][A];if(m(o,w+13,f,v,22,98,A===0?8267831:S,"",3),A===0)M(o,w+13,f+49.3,v,21,0,"linen",9713752,0,1.3),M(o+v/2+0.8,w+13,f,96,23,E,"linen",10171222,0,1.5),M(o,w+30,f+53.25,v+1,13,0,"bedvalance",9450832,0,0.85);if(m(o,w+31,f-49,v+2,59,5,A==1?h:u,"",2),!A)T(o,w+53,f-49,v*0.37,14,2,u);m(o,w+24,f,v+1,13,99,S,"",5),m(o,w+29,f+7,v+4,10,90,p,L,5);let N=new Bt(v+5,91,52,48),J=N.attributes.position;for(let W=0;W<J.count;W++){let z=J.getX(W),O=J.getY(W),k=Math.max(0,Math.abs(z)-v*0.45),ee=(Math.sin(z*0.67+O*0.28)+Math.cos(O*0.52+z*0.36))*0.34;J.setZ(W,(A==0&&O<-16?-4:1)+ee+Math.sin(z*0.24)*0.42+Math.sin(O*0.33)*0.3-k*k*0.14)}if(N.computeVertexNormals(),x(N,o,w+36,f+7,p,L,0,q,0,"cloth"),A)for(let[W,z,O,k]of[[o,f+49.4,0,v],[o-v/2-0.6,f,q,96],[o+v/2+0.6,f,E,96]])M(W,w+11,z,k,19,O,F,p,0,0.85);if(A===0)m(o,w+30,f+35,v+7,16,36,7415365,"",4),m(o,w+36,f+34,v+5,7,30,14729658,"",3),M(o,w+39.7,f+33,v,25,0,"throw",p,q),m(o,w+41,f-26,32,14,12,8792146,"",5);for(let W of[-1,1]){let z=o+W*v*0.24;if(m(z,w+40,f-37,v*0.48,22,11,a,"",4,0,-0.41),!A)M(z,w+42,f-30,v*0.44,17,0,W===1?"pillow":"pillow2",p,-0.41,1)}V(o,f,v,98,w)}ye(608,915,72,0,0);for(let o of[553,665])Ye(o,877,28,26,33,0,"drawer",0,u),C(o,46,874,0.55,26,y),C(o,58,874,3.2,6,a);rt(669,877,34,19),we(551,878,34),M(633,69,857.1,189,124,0,"",14081220),M(537.1,68,965,211,124,E,"",15263182);for(let o of[940,1028])Ye(708,o,58,32,111,q,"wardrobe",0,u,2);Ye(708,984,29,32,48,q,"drawer",0,u),Ye(708,984,29,32,27,q,"wardrobe",84,u,1),K(708,62,984,26,19,3,q,c,"steel",0.54,"screen"),m(708,112,984,34,3,151,u,"",0.6),m(708,49,984,32,2,28,u,"",0.33),m(713,67,984,8,33,30,u),Ye(551,998,71,26,38,E,"drawer",0,u,2),K(542,72,996,49,57,3,E,u,"",1,"bathroom"),rt(553,979,39,14),Ge(566,944,q),M(537.48,85,949,25,33,E,"vase"),m(608,118,980,42,3,11,S,"",1);for(let o of[592,608,624])T(o,116,981,5,2.3,4,16772548,"glow");Ke(594,683,88,35),Ge(609,717,0,0,c),K(607,51,678,36,22,2,0,c,"",0.7,"screen"),m(607,39,690,30,1,9,c),C(563,56,677,0.75,36,c),m(570,74,677,16,2,2,c),T(578,73,677,6,3,4,c),Ye(575,832,70,30,96,Q,"pine",0,l,2),Ye(551,755,44,23,53,E,"dresser",0,h),M(539,75,688,36,85,E,"lace");for(let o of[670,707])M(541,74,o,12,90,E,"curtain",p,0,1.3);oe(541,690,E,36);for(let o of[664,850])M(625,103,o,164,9,o==664?0:Q,"band");Ye(855,678,65,28,44,0,"panel",0,a,2),K(872,24,720,31,48,33,q,a,"",1);for(let[o,f,v]of[[11,c,855],[9,8619909,854.5],[7,3291193,854]])x(new Ct(o,o,0.6,36),v,22,720,f,"",0,0,E);m(853,45,679,27,1,19,12697015);function Ee(o,f){m(o,24,f-10,19,39,8,a,"",2),C(o,9,f+2,8,18,a,6),T(o,16,f+3,10,6,13,a),T(o,22,f+3,10,1.8,14,15394527),T(o,23.5,f+3,9.7,1.4,13.8,a),C(o+5,44,f-10,1,0.6,c)}Ee(670,684),Ee(972,751);for(let[o,f,v]of[[702,677,-1],[913,767,-1]]){_e(o,0,f,[[0,0],[6,0.2],[5,2],[3,12],[3.3,30],[5,36],[0,36]],a);let w=new Pn([[0,34],[6,34],[10,37],[11,41],[11,43],[10.6,43.6],[8.4,43.6],[7,40],[5,38],[1,37.4],[0,37.4]].map(([A,L])=>new Pe(A,L)),48);x(w.scale(1,1,1.27),o,0,f,a,"ceramic"),C(o,37.55,f,0.9,0.13,c);for(let A of[-4,4])te([[o-9,43,f+A],[o-9,47,f+A],[o-7.5,48,f+A],[o-5.3,47.6,f+A],[o-5.3,46.6,f+A]],0.65,p,"chrome",!0),te([[o-9,47,f+A],[o-9,49.5,f+A]],0.48),te([[o-9,49.5,f+A-1.25],[o-9,49.5,f+A+1.25]],0.31)}M(896.85,64,741,158,115,E,"tile"),M(991.9,64,814,112,115,q,"tile"),M(991.9,41,732,115,78,q,"tile"),M(944,66,662.1,93,126,0,"tile"),M(945,64,871.1,89,118,Q,"tile"),M(944,77,870.85,89,5,Q,"band"),M(942,81,870.2,40,44,Q,"bathroom"),M(898,79,767,36,43,E,"bathroom");for(let o of[750,795])M(989,96,o,14,53,q,"rose",p,0,1.5);m(973,7,825,38,14,82,a,"",3);for(let o of[956,990])m(o,15,825,5,29,81,a,"",1.8);for(let o of[787,863])m(973,15,o,38,29,6,a,"",1.8);V(973,825,35,80),m(973,14,825,29.8,1,72,a,"ceramic",0.5),m(973,16.3,825,28,2.4,69,a,"bathbase",1.1);for(let o of[967,982])te([[o,29,788],[o,34,788],[o,35,792],[o,34,794]],0.85,p,"chrome",!0),te([[o,32,788],[o,36,788]],0.52),te([[o-1.5,36,788],[o+1.5,36,788]],0.37);C(973,14.7,798,1.15,0.22,c);for(let o of[801,808,813])_e(990,29.6,o,[[0,0],[1.6,0],[1.5,6],[0.6,7],[0.6,8],[0,8]],o===808?6851963:u);m(973,52,686,36,104,38,12641000,"glass");for(let o of[955,990])C(o,51,705,1,102,c);C(988,58,671,1,95,c),T(983,102,672,6,1.5,6,c),ye(809,718,56,141,1),vt(665,718,2,E,141,2),Ye(664,823,47,70,88,0,"panel",141,u,2),oe(751,672,0,73,141);for(let o of[706,808])M(o,215,670,10,74,0,"drape",p,0,0.65);Ge(766,686,Q,141,l),Ye(713,684,25,21,34,0,"drawer",141,u),rt(714,683,175,15),ye(674,933,48,141,2),Ye(869,930,90,36,85,q,"wardrobe",141,u,3),oe(766,1042,Q,59,141);for(let o of[724,813])M(o,214,1041,13,68,Q,"drape",p,0,1.4);Ye(855,990,66,21,36,Q,"drawer",141,u,2);for(let o of[661,823])m(o,240,718,66,4,105,S,"",0,0,0,o<700?0.59:-0.59);for(let o of[659,871])m(o,241,939,63,4,126,S,"",0,0,0,o<700?0.55:-0.55);for(let[o,f]of[[746,729],[755,930],[610,771],[899,982],[626,488]]){let v=o==746||o==755?252:135;C(o,v-9,f,0.47,18,y),T(o,v-19,f,8,4,8,16773843,"glow"),C(o,v-15,f,4,5,u,8)}Ke(328,784,40,85),Ye(506,857,118,27,88,q,"panel",0,c,3),D(212,341,439,466,-91,p,"path"),ze([[212,-91,466],[212,0,705],[439,0,705],[439,-91,466]],p,"drive"),ze([[439,-91,341],[439,-91,466],[439,0,705]],p,"stonewall"),V(439,527,3,349,-92,90);let xe=10987938;for(let o of[278,430]){let f=o==278?-1:1;m(o,-40,324,1,102,246,p,"oldglass"),m(o,-77,324,3,28,246,14934487),V(o,324,3,246,-91,120),s.push([o,201,o,447,0]);for(let v of[-64,-27,11])m(o,v,324,1.4,1.4,246,xe,"steel");m(354+f*38,31,324,86,1,247,p,"oldglass",0,0,0,-f*0.485);for(let v=201;v<448;v+=30.75)if(m(o,-40,v,1.14,104,1.16,xe,"steel"),m(354+f*38,31,v,87,1.46,1.31,xe,"steel",0,0,0,-f*0.485),(v-201)%61.5===0)m(354,10,v,151,1.9,1.9,xe,"steel")}m(354,51,324,3,3,248,xe,"steel");for(let o of[201,447]){for(let f of[278,314,334,376,398,430])m(f,-40,o,2,102,2,xe,"steel");ze([[278,11,o],[354,51,o],[430,11,o]],p,"oldglass"),m(354,31,o,1.8,40,1.8,xe,"steel")}for(let o of[306,403])m(o,-40,201,54,102,1,p,"oldglass"),V(o,201,54,4,-91,106);m(354,-41,447,152,102,2,14013383,"render"),V(354,447,152,3,-91,120),s.push([278,447,430,447,0],[278,201,334,201,0],[376,201,430,201,0]);for(let o of[334,376])m(o,-41,201,3,102,4,6833706,"boards");m(355,9,201,46,5,4,h,"wood"),m(333,-63,181,4,55,40,8866850,"boards"),m(333,-14,181,1,42,38,p,"oldglass");for(let o of[162,200])m(333,-41,o,3,99,3,9526325,"boards");for(let o of[-38,7])m(333,o,181,4,3,40,8805174,"boards");te([[335,-42,166],[338,-42,166],[338,-42,172]],0.65);function ot(o,f,v,w,A,L){let F=(O,k,ee)=>{let[U,Z]=R(o,v,w,ee,O);return[U,k+f,Z]};for(let O of[-1,1])if(te([F(11*O,0.6,10),F(9*O,20,7),F(8*O,20.8,-7),F(11*O,0.6,-11)],L?0.68:1.04,L?xe:A,L?"steel":"ceramic",!0),!L)te([F(10*O,15,8),F(11*O,29,8),F(11*O,30,-3),F(10*O,29,-10)],1.2,A,"ceramic",!0);let J=new pn([[11,19],[10,21],[8,21.5],[1,20.8],[-6,20],[-8,21],[-9,24],[-10,31],[-12,41],[-12.6,42]].map(([O,k])=>new j(O,k,0))),W=new Bt(1,1,44,74),z=W.attributes.position;for(let O=0;O<z.count;O++){let k=W.attributes.uv.getX(O)*2-1,ee=W.attributes.uv.getY(O),{x:U,y:Z}=J.getPointAt(ee);z.setXYZ(O,...F(k*(10.3-0.85*ee-0.8*Math.pow(Math.abs(ee*2-1),12)),Z+(1-ee)*k*k*1.35-2.6*ee**10*k**6,U+ee*1.45*k*k))}if(L){let O=[],k=W.index.array;for(let ee=0;ee<k.length;ee+=3){let U=22*(W.attributes.uv.getX(k[ee])-0.5),Z=46*W.attributes.uv.getY(k[ee]);if(Z>27&&Z<44&&Math.abs(U)<8&&Math.hypot(U-Math.round(U/5)*5,Z-Math.round(Z/5)*5)<1.17)continue;O.push(k[ee],k[ee+1],k[ee+2])}W.setIndex(O)}if(W.computeVertexNormals(),x(W,0,0,0,A,"ceramic"),!L)for(let O=-6;O<=6;O++)te([F(O,25,-8.6+0.014*O*O),F(O,39,-11.2+0.013*O*O)],0.43,12749659,"cane")}for(let o=0;o<4;o++)ot(355+0.3*o,-91+o*3.35,391-o*1.1,3.04,15656914,!0),ot(402-o,-91+o*3.25,243-o*1.28,q+0.22,S,!1);function We(o,f,v,w){let A=new En(n()*3,n()*3,n()*3),L=new cr(1,0).applyMatrix4(new At().makeRotationFromEuler(A)),F=[],N=[],J=[];for(let z=0;z<60;z++){let O=new j().fromBufferAttribute(L.attributes.position,z),k=F.findIndex((ee)=>ee.distanceTo(O)<0.001);if(k<0)k=F.length,F.push(O),N.push(new Set);J.push(k)}function W(z,O,k){let ee=[],U=[];function Z(ne,ae){return ee.push(...ne.clone().normalize().multiplyScalar(ae).toArray()),ee.length/3-1}Z(z,5.75);for(let ne=0;ne<O.length;ne++){let ae=O[ne],re=O[(ne+1)%O.length];for(let de=0;de<4;de++){let b=ae.clone().lerp(re,de*0.25).lerp(z,0.021);Z(b.clone().lerp(z,0.46),5.72),Z(b.clone().lerp(z,0.075),5.68),Z(b,5.54);let I=ee.length/3-3,B=(ne*4+de+1)%(4*O.length)*3+1;U.push(0,I,B,I,I+1,B+1,B+1,B,I,I+1,I+2,B+2,B+2,B+1,I+1)}}let se=new Nt;se.setAttribute("position",new ut(ee,3)),se.setAttribute("uv",new ut(Array(ee.length/3*2).fill(0),2)),se.setIndex(U),se.computeVertexNormals(),x(se,o,f,v,k,"plain")}for(let z=0;z<60;z+=3){let[O,k,ee]=J.slice(z,z+3),U=[O,k,ee,O],Z=[];for(let se=0;se<3;se++){let ne=U[se],ae=U[se+1];N[ne].add(ae),N[ae].add(ne);for(let re of[0.3333333333333333,0.6666666666666666])Z.push(F[ne].clone().lerp(F[ae],re))}W(F[O].clone().add(F[k]).add(F[ee]).normalize(),Z,15525847)}F.forEach((z,O)=>{let k=z.clone().cross(new j(0,1,0)).normalize(),ee=z.clone().cross(k),U=(Z)=>Math.atan2(Z.dot(ee),Z.dot(k));W(z,[...N[O]].map((Z)=>z.clone().lerp(F[Z],0.3333333333333333)).sort((Z,se)=>U(Z)-U(se)),w)}),T(o,f,v,5.54,5.54,5.54,10128251)}for(let[o,f,v]of[[319,291,13932833],[325,302,12420658],[316,311,13212209],[320,323,12477487],[337,332,13671217]])We(o,-85.29,f,v);for(let o of[239,318,379])te([[306,11,o],[306,4,o],[309,4,o],[309,6,o]],0.42,c,"steel",!0);m(354,-90.5,381,42,1,52,4210488);function Je(o,f,v,w,A){_e(o,f,v,[[0,0],[3,0],[3.22,0.3],[4.3,6.45],[4.78,6.51],[4.79,7.87],[4.7,8],[4.14,8],[4.07,6],[2.76,0.7],[0,0.7]],A,"clay",w)}function ct(o,f,v,w,A,L,F){m(o,f,v,w,0.54,A,F);for(let N of[-1,1]){m(o+N*(w/2-0.23),f+L/2,v,0.49,L,A,F),m(o,f+L/2,v+N*(A/2-0.3),w,L,0.64,F),m(o,f+L,v+N*A/2,w+0.32,0.78,1.05,F);for(let J=-2;J<=2;J++)m(o+w*0.19*J,f+L*0.5,v+N*A*0.5,1.06,L,0.76,F)}}for(let o of[296,411]){let f=o===296?1:-1,v=o===296?318:343;m(o,-52,v,32,1.56,133,p,o===296?"rust":"darkwood",0.38);for(let w of[-63,0,63])for(let A of[-14,14])te([[o+A,-90.8,v+w],[o+A,-52,v+w]],0.83,4471858,"steel"),te([[o+A,-84,v+w],[o-A,-84,v+w]],0.72,4341298,"steel");for(let w of[-10,10])m(o+w,-85,v,1.24,2,129,c);for(let w=0;w<7;w++){let L=v+n()*83-7,F=o+n()*18-9,N=0.56+0.57*n();for(let J=0;J<(w%3===0?4:1);J++)Je(F,-51.15+J*1.83,L,N,w%2?10898991:5722954)}V(o,v,33,133,-91,70)}for(let o=0;o<3;o++)ct(297,-50.7+6.6*o,273,19,17,6.5,[5268062,13145713,11360586][o]);ct(298,-50.8,302,22,17,6,4342327);for(let o=0;o<10;o++)te([[291+n()*11,-49,297+n()*8],[291+n()*11,-41+n()*7,297+n()*10]],0.47,o%2?8803889:1455415,"boards");for(let o=0;o<4;o++)rt(290+15*(o%2),326+o*13,-51,12+o*2);_e(297,-51,259,[[0,0],[5,0],[5,6],[3,7],[1.8,9],[0,9]],2590567),te([[298,-47,258],[299,-43,253],[300,-41,246]],1.2,3312767,"ceramic"),te([[294,-48,258],[288,-43,258],[294,-39,258],[301,-40,258]],0.55,2590582,"ceramic",!0);for(let o of[-69,-44,-19,6])m(355,o,430,142,1.4,28,14343897,"tin");for(let o of[285,319,354,389,424]){if(te([[o,-91,417],[o,7,417]],0.94,xe,"steel"),o===424)break;if(ct(o+17,-68,428,29,21,13,o%2?4274994:6644564),o===285||o===354)ct(o+17,-43,428,28,22,13,2504761);for(let f=0;f<7;f++){let v=o+7+n()*19,w=422+n()*14;if(o===285||o===354)Je(v,-18,w,0.56+n()*0.45,8471863);else Je(v,-43,w,0.77+n()*0.59,6706251);te([[v,-17,w],[v+8*n()-4,-8+n()*9,w+6*n()-3]],0.71,f%2?6243622:c,"steel")}}for(let o=0;o<4;o++)for(let f=0;f<3;f++)m(346+o*6,10+f*4,432,5.91,3.86,9,p,"darkwood"),T(346+o*6,10+f*4,427,0.44,0.49,0.58,y);V(355,430,142,28,-91,100);for(let o of[315,334])te([[o,-90,380],[o,16,410]],1.13,xe,"steel"),te([[o,-90,413],[o,-11,402]],0.87,xe,"steel");for(let o=0;o<9;o++)m(324.5,-81+o*11,382.6+o*3.1,20,1.15,3,xe,"steel",0.29);for(let o of[285,423]){te([[o,7,211],[o,7,435]],1.05,xe,"steel"),te([[o,1,289],[o,1,386]],1.31,S,"ceramic"),te([[o,-1,292],[o,-1,383]],0.86,14935772,"ceramic");for(let f of[293,381])te([[o,6,f],[o,1,f]],0.54);te([[o,6,244],[o,1,282],[o,5,320],[o,-1,374],[o,4,419],[354,9,419]],0.34,c,"steel",!0)}for(let o of[262.5,324,385.5]){for(let f of[-1,1])te([[354,11,o],[354+58*f,19,o]],0.93,xe,"steel");te([[354,11,o],[354,50,o]],0.37,c,"steel")}for(let o=0;o<9;o++)te([[280+o*3,8,303],[280+o*3,8,412]],0.27,c,"steel");for(let o=303;o<414;o+=5)te([[280,8,o],[304,8,o]],0.27,c,"steel");for(let o=0;o<4;o++)x(new Ht(8,1.01,8,40),294,10+o*2,338,5270604,"",0,E);for(let o of[301,375])ct(409,-82,o,28,36,14,4276281);for(let o=0;o<8;o++){let f=402+n()*16,v=353+n()*33;te([[f,-48,v],[f+n()*8,-31+n()*7,v-5]],0.9,o%2?7558193:4208179,"boards")}ct(407,-51,368,21,39,9,5456684),m(296,-26,395,31,76,15,14868435,"tin");for(let o=0;o<6;o++){let f=-54+o*11;m(296,f,383,31,1,15,14998986);for(let v=0;v<5;v++)m(296,f+0.85+v*0.77,383,21,0.7,14,[8210746,15195347,6453644,9338993,8939589][(v+o)%5],"",0,0.12*n())}for(let o of[281,311])m(o,-26,383,1,76,15,14078659);te([[423,2,211],[397,4,228],[357,2,241],[331,4,278],[348,23,324],[353,50,341]],0.41,c,"steel",!0);for(let o=0;o<19;o++)pt(425,-35+n()*41,221+n()*164,14,23,22,6060073,29,14);for(let o=0;o<184;o++){let f=314+n()*81,v=222+n()*190;if(f>334&&f<373&&v>345)continue;let w=new Jt(1,6,4).scale(0.19+n()*0.65,0.05+n()*0.18,0.32+n()*1.44);x(w,f,-90.78,v,[7955256,6444097,5789224,8739127,5456686][o%5],"",n()*6.28,n()*0.15)}for(let o of[307,321,353]){let f=410,v=-51;_e(f,v,o,[[0,0],[2.5,0.5],[3.6,7],[3.6,9],[3.2,9],[2.2,1],[0,1]],13221030,"tin");for(let w=0;w<6;w++){let A=w*1.32;te([[f,v+2,o],[f+Math.cos(A)*5,v+11+n()*6,o+Math.sin(A)*5]],0.58,[6113587,5851958,6706250][w%3],"boards")}}for(let o=0;o<5;o++){let f=285+o*11;te([[407,-49,f],[408,-45,f+3],[415,-43,f+5]],0.81,13673584,"boards",!0)}for(let o=0;o<3;o++){let f=347+o*7.9,v=432;for(let w=0;w<3;w++)Je(f,21+w*1.42,v,0.68,11952444)}function De(o,f,v){_e(o,f,v,[[0,0],[1.84,0.05],[1.91,0.24],[0.49,0.47],[0.23,0.8],[0.18,3.8],[0.34,4],[1.5,4.55],[2.28,5.63],[2.5,6.83],[2.01,9],[1.9,9],[2.32,6.88],[2.13,5.78],[1.38,4.79],[0,4.35]],16776954,"vessel"),x(new Ht(1.967,0.049,5,32),o,f+9,v,14143945,"chrome",0,E)}function $e(o,f,v,w){_e(o,f,v,[[0,0],[2.3,0.12],[2.5,0.4],[2.3,1],[3.6,2.4],[4.2,4.3],[3.8,5.1],[2,6.2],[1.54,8.3],[2.45,8.7],[2.4,9],[2,9],[1.2,8.3],[0,7]],w),te([[o+2,f+7.8,v],[o+5,f+7.3,v],[o+5.23,f+5.7,v],[o+3.45,f+3.6,v]],0.34,w,"ceramic",!0);for(let[A,L]of[[2.34,0.5],[3.57,2.4],[3.8,5.1],[2.25,8.7]])x(new Ht(A,0.12,6,40),o,f+L,v,y,"gold",0,E)}function St(o,f,v){let w=(A,L,F)=>{let[N,J]=R(o,f,v,F,A);return[N,L,J]};for(let A of[-1,1])te([w(10*A,0,9),w(9*A,17,8),w(10*A,24,7),w(10*A,35,10.6),w(9*A,44,12)],0.89,15516312,"honey",!0),te([w(10*A,0,-10),w(9*A,14,-9),w(9*A,22,-9)],1.02,13801060,"honey",!0),te([w(9*A,10,8),w(9*A,10,-9)],0.65,p,"walnut");for(let A of[26,35,43])te([w(-9,A,7+(A-26)*0.28),w(0,A+1,10+(A-26)*0.25),w(9,A,7+(A-26)*0.28)],1.02,p,"walnut",!0);for(let A=-10;A<=10;A++){let L=A*0.858;te([w(L,25,9.7-L*L*0.03),w(L,36,12.6-L*L*0.03),w(L,44,14.4-L*L*0.03)],0.27,14068861,"cane",!0)}for(let A=0;A<10;A++){let L=26+A*1.76,F=7+(L-26)*0.28;te([w(-9,L,F),w(0,L+0.66,F+2.7),w(9,L,F)],0.245,11766362,"cane",!0)}K(o,21,f,22,2,21,v,p,"honey",0.88),K(o,23,f,21,3.6,22,v,12627330,"tweed",1.72)}for(let o of[144,208])for(let f of[614,651])St(f,o,(o==208?0:Q)+(f==614?0.12:-0.134));for(let o of[158,194])for(let f of[614,650]){let v=o===158?1:-1;et(f,40,o,0.82),Ze(f-2,40.5,o,15066843,0.86),C(f-2,43.72,o,1.39,0.14,5515803)}for(let o of[588,626])for(let f of[566,605]){let v=o===588?1:-1;M(o,38.12,f,19,17,E,"mat",S,q),et(o,38.26,f,1.09),et(o,38.81,f,0.79),De(o+v*10,38.13,f-8),m(o,38.44,f+8.28,10,0.34,0.65,11513771,"chrome",0.15),m(o,38.44,f-8.28,10,0.34,0.7,15721398,"ceramic",0.15)}for(let o=0;o<4;o++){let f=559+o*17;for(let v of[-1,1])te([[607+v*5,38.28,f-8],[607+v*5,38.28,f+8]],0.16,13745043,"linen")}M(607,38.16,586,10.22,82,0,"lacework",p,q),_e(606,38.25,610,[[0,0],[2.43,0.2],[2.47,11],[2,11.9],[1,12.9],[0.83,16.9],[0.97,17.1],[0.96,17.74],[0,17.8]],1911838,"ceramic"),C(606,44,610,2.5,6.35,S),C(606,54,610,0.98,3.94,y);for(let o of[498,513,525,552,563,576,586])nt(701,105+n()*1.8,o,10.4,9.5+n()*2.2,q,o%2?"vase":"print");$e(560,86,636,15130050),$e(573,42,638,8493730);for(let[o,f,v]of[[545,405,1],[985,966,-1]]){for(let w of[-1,1]){let A=f+w*25;if(w===-1&&v===1)continue;_e(o,60,A,[[0,0],[2.8,0],[3,0.44],[1,1.06],[0.55,3.6],[1.44,4.8],[0.88,5.16],[0.58,7],[2.41,8],[1.98,8.5],[1.1,8.65]],y,"gold"),C(o,71,A,1.03,5.3,15325368),te([[o,73.6,A],[o+0.1,74.18,A]],0.082,c,"steel")}nt(o+v*2,64.7,f+13,8,9.4,v*E+0.06,"snow"),nt(v===1?537.82:991.66,88,f,35.6,24.6,v*E,v===1?"print2":"snow")}for(let o of[391,395])_e(545,60,o,[[0,0],[1.6,0.1],[1.9,1],[1.8,3],[0.85,4],[1,5],[0,5]],o===391?14271128:6059882);for(let[o,f,v]of[[612,428,0.176],[611,427,0.075]]){let w=f===428?23.03:23.53;K(o,w,f,10.9,0.45,14,v,f===428?11116677:3232586,"",0.12),M(o,w+0.24,f,10,13,v,"snow",p,q)}for(let o of[338,471]){let f=new Ct(3.92,5.2,9,64,5,!0),v=f.attributes.position;for(let w=0;w<v.count;w++){let A=w%65%2===0?0.97:1.04;v.setX(w,v.getX(w)*A),v.setZ(w,v.getZ(w)*A)}f.computeVertexNormals(),x(f,546,91,o,15393752,"shadecloth")}for(let o of[308,315,323])te([[735,76,o],[735,59,o]],0.32,p,"chrome"),T(735,56,o,1.4,2.3,1.2,13813681,"chrome");$e(747,46.15,375,6521464),we(766,301,46.3);for(let o of[326,336,346])_e(860.8,46.12,o,[[0,0],[3.3,0],[3.68,1],[3.68,7],[3.37,7.36],[0,7.4]],o===336?6649431:16048838),C(860.8,54.1,o,3.77,1.1,h),T(860.8,54.9,o,0.8,0.69,0.8,y);m(827,39.6,319.99,26,6.3,1.14,c,"steel",0.51),m(827,39.6,320.8,10,2.3,0.54,2368805,"",0.21);for(let o of[833,835,837])T(o,39.6,320.7,0.48,0.48,0.43,o===835?12600615:14273469);te([[768,41,320],[768,41,322],[785,41,322],[785,41,320]],0.6),M(777,30,322.6,11.8,23,0,"tea",13744032,0,0.7);for(let o of[389,450])m(724,61,o,8,29,1.66,S,"",0.16);for(let o of[46.9,75.16])m(724,o,419.5,8.35,1.7,62.7,S,"",0.18);for(let[o,f,v,w,A]of[[720.24,61,5,35,S],[719.46,61,4.36,34.5,a],[719.16,61,0.76,35,16776692]]){let L=v<1?34.1:32.17;for(let F of[-1,1])m(o,f,419.5+F*L,1.05,w,v,A,"",0.19),m(o,f+F*(v<1?17.45:15.47),419.5,1.06,v,L*2-v+0.3,A,"",0.19)}m(743.64,45.4,378.5,31.9,2.28,176.8,p,"counter",0.79),m(758.8,44.32,379,1.41,1.12,174,S,"counter",0.47);for(let o of[313,343,374,452])m(744,75.2,o,2.3,0.77,15,16773338,"shadecloth",0.27);for(let[o,f]of[[343,728.23],[373,728.23],[358,865.1],[317,865.1]])M(f,62,o,7.3,4.85,f<800?E:q,"ukplug");for(let[o,f,v]of[[728.4,360,E],[728.4,324,E],[865,338,q],[865,391,q]])M(o,66,f,8.85,10.5,v,"sprig");for(let[o,f]of[[751,43],[847,36]])M(o,81,290.25,f,101,0,"tile"),M(o,75,290.42,9,11.4,0,"sprig");function ft(o,f,v,w,A,L,F){let N=new Bt(1,1,62,54),J=N.attributes.position;for(let O=0;O<J.count;O++){let k=N.attributes.uv.getX(O)-0.5,ee=N.attributes.uv.getY(O),U=Math.exp(-Math.pow((ee-0.305)*5,2));J.setXYZ(O,v*(k*(1-U*0.64)+F*(0.245*U+0.19*(1-ee))),w*(ee-0.5)+Math.sin(k*19)*0.36,(Math.sin(k*29+ee*0.85)+0.32*Math.sin(k*61-ee*0.34))*(1-U*0.58)*1.46)}N.computeVertexNormals(),x(N,o,85,f,L,"red",A);let[W,z]=R(o,f,A,0,F*v*0.38);x(new Ht(2.46,0.44,6,36).scale(1.33,1,1),W,85-0.193*w,z,16244410,"ceramic",A,E)}for(let o of[773,828])ft(o,294,15,65,0,p,o===773?-1:1);for(let o of[518,549])ft(861,o,10.8,66,q,p,o<530?-1:1);m(799,119,293,76,1.96,2.5,15327434,"",0.51),m(801,52,295,75,2,12,S,"counter",0.58);function tt(o,f,v,w,A,L){let F=w/2-2.8,N=A/2-2.8,J=new mn;J.moveTo(-F,-N+2.35),J.quadraticCurveTo(-F+2.3,-N+2.35,-F+2.8,-N),J.lineTo(F-2.8,-N),J.quadraticCurveTo(F-2.3,-N+2.35,F,-N+2.35),J.lineTo(F,N-2.96),J.quadraticCurveTo(F-2.4,N-2.96,F-2.7,N-1.42),J.bezierCurveTo(F*0.42,N+0.68,-F*0.42,N+0.68,-F+2.7,N-1.42),J.quadraticCurveTo(-F+2.4,N-2.96,-F,N-2.96),J.closePath();for(let W=0;W<2;W++){let z=new Un(J,{depth:0.23,curveSegments:7,bevelSegments:3,bevelSize:0.47,bevelThickness:0.44});if(W)z.scale((F-1.26)/F,(N-1.33)/N,1);let[O,k]=R(o,v,L,W?0.91:0.21);x(z,O,f,k,W?p:13736559,"honey",L)}}for(let[o,f]of[[54,30],[54,85]])K(836.8,f,461,47,o,0.9,q,p,"honey",0.36),tt(836.42,f,461,47,o,q),T(835,f+(f>60?-1:1)*24,440,1.14,1.14,1.14,10115115);for(let[o,f,v]of[[30,24,16],[30,22,103]])tt(836.41,v,419,o,f,q);K(835.84,93,419,29.3,7,0.98,q,2433830,"steel",0.3);for(let o of[407,412,417,422,427,432])x(new Ct(1.4,1.4,2.08,32),834.7,93,o,2038552,"steel",0,0,E),m(833.53,93.71,o,0.28,0.84,0.21,S);for(let o of[52,84])m(835.93,o,419,0.94,1.04,30,592909,"steel",0.34),te([[835,o,405],[832.7,o,406],[832.7,o,432],[835,o,433]],0.57,10986138,"chrome",!0);for(let o of[743,853])m(o,3.8,391,23,7,150,p,"honey");m(799,3.8,308,90,7,13,p,"honey"),m(851,83,368,24,2.06,29,p,"honey",0.32),m(856,81.56,368,19,1.2,24,3685437,"steel",0.37);for(let o of[-1,1])m(854,75,367+o*10,12,1,1,c);M(750,65,472.15,47,122,0,"kpaper"),M(865.8,65,572,40,120,q,"kpaper"),M(865.7,23,536,95,42,q,"tile"),M(766,118,588.85,77,22,Q,"kpaper"),M(766,28,588.86,77,44,Q,"kpaper"),M(735,77,588.86,16,65,Q,"kpaper"),M(859,77,587.95,12,110,Q,"kpaper"),m(858.45,45.25,535,20.44,2.41,103.1,p,"counter",0.84),m(844.6,45.25,493,9.2,2.41,18.55,p,"counter",0.77),m(855,23,495,23,43,17,p,"honey",0.5),m(842.4,23.5,493,1.3,39,14,p,"honey",0.37),T(841.3,39,495,0.96,0.96,0.96,y),M(864.9,12,562,9.7,5.6,q,"ukplug"),V(860,536,21,101,0,47);for(let[o,f]of[[493,1],[564,-1]]){let v=f===1?486:586,w=(A)=>{let L=new mn;L.moveTo(0,0),L.lineTo(23.4,0),L.lineTo(23.4,18),L.quadraticCurveTo(23.4,24,12,24),L.lineTo(0,24),L.closePath();let F=new Un(L,{depth:1,bevelEnabled:!1});F.rotateX(E),F.scale(-1,1,f),x(F,866,A,v,p,"honey")};for(let A of[74,95,114])w(A);m(866,94,v+12*f,1,40,24,p,"honey"),m(855,94,v,23,40,1.4,p,"honey")}for(let o=0;o<7;o++){let f=568+o*2.35;K(858,81+Math.sin(o),f,2.18,13+2*Math.sin(o),10,q,[15524293,6907220,10719340,8862000,5272164,14601391,14800828][o],"",0.17);for(let v of[77,85])m(852.82,v,f,0.42,0.29,2.2,y)}_e(855,95,576,[[0,0],[3,0],[1,0.54],[1,1.5],[3.6,4],[4.62,13],[4.57,14],[4.22,14],[3.23,4],[0,2]],S,"vessel"),te([[854,98,579],[854,100,583],[854,106,583],[854,107,580]],0.49,14538961,"vessel",!0),K(739,54.44,451,25.8,15.55,19.96,E,15197916,"",0.77),K(749.19,54.54,453,19.38,13.42,0.78,E,3487289,"steel",0.41),K(749.67,54.61,453.3,16.3,10.43,0.34,E,1514269,"screen",0.14),K(749.23,59.42,440.95,4.2,2.31,0.42,E,1515806,"screen");for(let o of[51.23,55.45])x(new Ct(1.43,1.43,1.26,24),749.83,o,440.95,12762549,"chrome",0,0,E);te([[749.4,49.12,444.95],[750.81,49.42,444.95],[750.81,59.65,444.95],[749.4,59.89,444.95]],0.43,S,"ceramic",!0);for(let o of[456,458,460,462])m(736,62.263,o,9,0.09,0.43,6974304);$e(854,74.62,499,14409931);for(let o of[490,495,500])et(856,96+(o-490)*0.17,499,0.92);te([[777,135,531],[777,114,531]],0.36,14000722,"gold");for(let o=0;o<3;o++){let f=777+6*Math.cos(o*2.095),v=531+6*Math.sin(o*2.095);te([[777,115,531],[f,117,v],[f,115,v]],0.47,y,"gold",!0),_e(f,108,v,[[2.6,0],[3.4,1],[3.7,4],[2.5,6],[1.5,7],[0,7]],u,"shadecloth")}for(let o=0;o<15;o++){let f=730+n()*12,v=475+n()*11,w=7+n()*16,A=[];for(let L=0;L<w;L++){let F=f+Math.sin(L*0.77+o)*2.1,N=v+2*Math.cos(L*0.8),J=121-L*2.1;A.push([F,J,N]),x(new Jt(1,7,4).scale(1.64,0.18,2.31),F+Math.sin(L*2.4),J,N+Math.cos(L*2.4),L%3?4218405:9543762,"",L*2.39,0.7)}te(A,0.152,4477988,"boards",!0)}for(let o of[741,794])Ge(o,527,o===741?q:E,0,l);for(let{x:o,width:f,back:v,top:w,bottom:A,drop:L,count:F}of Ho){let N=o+f,J=(w-A)/F,W=L/(F+1),z=3290421;D(o,w,N,v,-2.4,p,"path",L+4),m(o+f/2,-1.34,(w+v)/2,f+1,2.58,v-w,13287850,"path",0.33);let O=(k,ee,U=1.04)=>te([k,ee],U,3290421,"steel");for(let k=0;k<F;k++){let ee=-W*(k+1),U=w-(k+0.5)*J;D(o,U-J/2,N,U+J/2,ee-1.86,p,"stonewall",L+6+ee),m(o+f/2,ee-1.08,U-0.34,f+0.6,2.14,J+0.79,12892839,"path",0.28)}for(let k=w;k<v;k+=12)O([N-0.91,0,k],[N-0.91,46,k],0.71);for(let k=o+8;k<=N-4;k+=10)O([k,0,v-1],[k,46,v-1],0.71);O([o+4,46,v-1],[N-0.91,46,v-1],1.28),O([N-0.91,46,v-1],[N-0.91,46,w],1.28),O([N-0.91,0,v-1],[N-0.91,46,v-1],1.14);for(let k of[N-0.91,o+11]){O([k,46,w],[k,46-L,A],1.24);for(let ee=0;ee<=F;ee++){let U=w-ee*J,Z=-L*ee/F;O([k,Z-3,U],[k,Z+46,U],ee&&ee<F?0.77:1.04)}V(k,(w+A)/2,1.55,w-A,-L-5,L+53)}V(N-1,(w+v)/2,1.77,v-w,-L-5,L+54),V(o+f/2,v-1,f,1.98,-L-5,L+54)}M(848,65,662.6,85,116,0,"tile"),M(886,65,739,58,118,q,"tile"),K(832,96,673,58,31,16,0,S,"panel");for(let o of[818,846])K(o,96,682,27.4,30,1.5,0,p,"panel",0.66),T(o+(o<830?10:-10),84,683.6,1,1,1,y);m(854,46,681,36,2,20,12369084,"steel",0.84),m(854,47.2,681,31,1,17,6053982,"steel",0.37),te([[854,47,673],[854,57,673],[854,60,677],[854,56,681]],0.65,p,"chrome",!0),M(841,0.95,740,89,59,0,"tile",p,q),m(841,127,714,3,3,55,a,"glow");for(let o of[24,71]){for(let f of[10.2,8.9])x(new Ht(f,0.77,7,48),853.22,o,720,13684164,"chrome",E);x(new Ct(1.88,1.88,1.68,32),853,o+16,728,S,"chrome",0,0,E)}for(let o of[867,879])_e(o,96,716,[[0,0],[3.8,0],[3.7,10],[1.85,11.6],[2,13],[0,13]],o===867?5606819:u);m(694,78,662,21,25,3,a,"",0.6),M(694,78,663.7,18,22,0,"bathroom"),K(666,75,667,16,22,10,0,p,"honey",0.61,"clock"),M(686,55,661.99,68,100,0,"tile"),m(928,63,692,19,125,54,S);for(let o of[32,94]){K(928,o,719,19,60,1.8,0,p,"panel",0.45);for(let f=-24;f<=24;f+=2.3)m(928,o+f,720.55,15,1.86,1.12,S,"",0.28,0,0.26);T(934,o,722,1,1,1,y)}for(let o of[718,728])te([[991,59,o],[984,59,o],[984,54,o]],0.58);te([[990,52,810],[985,52,810],[985,52,845],[990,52,845]],0.91),oe(928,864,Q,36),m(973,18,825,29,1.7,69,12833747,"bathbase",0.8);for(let[o,f,v]of[[922,862,Q],[909,792,E]])Ze(o,4,f,9345414);for(let o of[14,23,32])m(954,o,810,2,4,15,16776438,"",0.52);for(let o of[37,85])te([[942,o,872],[942,o,867],[965,o,867],[965,o,872]],0.61);M(992,77,820,62,4,q,"band"),M(897,74,803,36,4,E,"band"),m(615,16,680,33,32,21,p,"honey",0.43);for(let o=0;o<3;o++)K(615,6+o*10,691,31,9.4,1.1,0,p,"honey",0.24),T(615,6+o*10,692,1.12,1.03,1,y);m(570,42,680,21,8,15,2567211,"",1),m(611,38.4,696,26,0.6,6.7,3355701,"",0.21);for(let o=0;o<13;o++)for(let f=0;f<4;f++)m(600+o*1.75,38.93,693.8+f*1.41,1.52,0.41,1.04,4868425);for(let o=0;o<7;o++)m(584+o*2.2,44.66,675,2,13+Math.cos(o),8,[7554107,5993044,u][o%3]);m(652,36,838,62,2.5,22,p,"darkwood",0.65),V(652,838,57,21,0,39);for(let o of[630,674]){for(let f of[-1,1])te([[o,1,838+9*f],[o,18,838+3*f],[o,35,838+8*f]],1.05,c,"steel",!0);x(new Ht(7,0.83,8,40),o,23,838,c,"steel",E);for(let f=0;f<8;f++)te([[o,23,838],[o,23+7*Math.cos(f*0.785),838+7*Math.sin(f*0.785)]],0.35,c,"steel")}m(652,7,838,30,1,14,c,"steel",0.43,0,-0.21),m(652,39,837,28,2.7,14,p,"walnut",0.62),m(652,45,837,26,13,13,p,"walnut",3.25),te([[648,51,837],[648,53,837],[656,53,837],[656,51,837]],0.46,y,"gold",!0);for(let o of[734,758])for(let f of[545,554])_e(f,0,o,[[0,0],[1.1,0.25],[0.89,4],[1.1,6],[1.56,10],[1.1,18],[0,18]],p,"darkwood");M(540,74,814,55,80,E,"panel");for(let o=0;o<3;o++)m(689,57+o*3.4,984,4,2.7,22,[2303529,5330264,1579288][o],"steel",0.44);m(707,45,982,31,2,32,u);for(let o of[736,835,942])for(let f of[733,792])K(f,73,o,4.6,7.1,0.9,f===733?E:q,S);{let o=t,w=(L,F,N,J,W,z,O="ceramic")=>x(new Ht(J,W,7,32),L,F,N,z,O,0,E),A=(L,F,N,J,W,z,O="ceramic")=>x(new Ct(J,J,W,36),L,F,N,z,O,0,E);m(853.98,45,303.49,23.96,1.99,26.05,16709094,"counter",0.27),m(853.98,22,303.5,23.96,44,26.05,p,"honey"),m(844.3,45,317.75,4.58,1.95,2.5,16709094,"counter");{for(let W of[-1,1])for(let z of[-1,1])m(847.2+5*W,46.34,333+3.65*z,1.45,0.68,1.31,2236962,"",0.24);m(847.2,46.86,333,13.86,0.68,10.76,2236962,"",0.3);let N=new mn;N.moveTo(-5.23,0),N.lineTo(-5.23,4.27),N.bezierCurveTo(-5.23,7.38,-3.18,9.62,0,9.62),N.bezierCurveTo(3.18,9.62,5.23,7.38,5.23,4.27),N.lineTo(5.23,0),N.closePath();for(let W of[-1,1]){let z=new Un(N,{depth:2.91,bevelSegments:5,bevelThickness:0.22,bevelSize:0.16,curveSegments:14});x(z,847.2+W*3.65,47.31,333,W===-1?15065819:13026495,"chrome",W*E)}m(847.2,51.68,333,7.19,9.29,10.84,14605523,"chrome",0.39),m(847.2,56.83,333,0.66,1.24,10.42,p,"chrome",0.22);for(let W of[-1,1]){let z=847.2+W*1.82;m(z,56.4,333,2.92,0.25,9.82,1447192,"",0.095);for(let O of[-1,1]){m(z+O*1.36,56.94,333,0.34,1.05,10.04,14605523,"chrome",0.12),m(z,56.94,333+4.85*O,2.62,0.99,0.84,14605523,"chrome",0.21);for(let k=-2;k<=2;k++){let ee=333+k*1.73;te([[z+O*0.8,56.51,ee],[z+O*0.91,56.89,ee],[z+O*1.27,57.28,ee]],0.039,14605523,"chrome")}te([[z+O*0.92,56.84,328.5],[z+O*0.92,56.84,337.5]],0.044,14605523,"chrome")}}for(let W of[49,54])for(let z of[-2.84,2.84])T(847.2+z,W,338.47,0.14,0.14,0.082,p,"chrome");m(847.2,47.59,338.45,6.35,0.45,0.53,9144449,"steel",0.19);for(let W=-5;W<6;W++)m(847.2+W*0.49,48.65,338.44,0.17,0.81,0.12,2236962,"",0.058);let J=842.1;for(let[W,z]of[[50.32,1.03],[53.94,0.7]]){A(J,W,338.43,z+0.13,0.23,14605523,"chrome"),A(J,W,338.61,z,0.27,2236962),m(J-0.13,W+0.44*z,338.76,0.12,0.68*z,0.09,S,"",0,0,0,0.24);for(let O=-4;O<=4;O++){let k=O*0.49;T(J+Math.sin(k)*(z+0.41),W+Math.cos(k)*(z+0.4),338.36,0.07,0.07,0.06,2236962)}}T(J+1.21,52.6,338.41,0.2,0.2,0.1,12398618,"ceramic"),m(852.0400000000001,51.44,338.39,0.36,5.52,0.14,2236962,"",0.05),m(852.0400000000001,53.45,338.91,0.27,0.28,1.21,14605523,"chrome"),m(852.0400000000001,53.45,339.46,1.58,0.59,0.86,2236962,"",0.29),T(840.4100000000001,51.88,333,0.14,1.14,2.56,13880769,"chrome"),T(840.33,51.88,333,0.12,0.92,2.29,2237478);for(let W=0;W<6;W++){let z=331.51+W*0.56;te([[840.2,51.52,z],[840.2,52.06+W%3*0.19,z+0.16],[840.2,51.75,z+0.41]],0.063,14605523,"chrome",!0)}te([[853,47.2,331],[857,46.23,318],[860,46.24,313],[863,47,314],[863.9,62,317]],0.145,2236962,"",!0),m(864,62,317,2.11,3.1,2.9,S,"",0.41)}{_e(837,46.03,308.5,[[0,0],[4,0],[4.16,0.16],[4.02,0.61],[2,0.93],[0.46,1],[0.37,19],[0,19]],14605523,"chrome"),T(837,65.38,308.5,0.8,0.81,0.8,5715754,"walnut");for(let N=0;N<6;N++){let J=N*2.0944+(N>2?1.14:0.18),W=N>2?57.97:50.74,z=(U,Z)=>[837+U*Math.sin(J),Z,308.5+U*Math.cos(J)];te([z(0.1,W+2),z(2.48,W+2.76),z(2.64,W+3.28)],0.178,p,"chrome");let O=[16446433,13752525,15984072,15328733,15786970,15265502][N],k=(U,Z)=>z(4.4+U*Math.cos(0.48)+Z*Math.sin(0.48),W+Z*Math.cos(0.48)-U*Math.sin(0.48));x(new Pn([[0,-2.3],[1.57,-2.3],[1.81,-2.08],[2.1,2.08],[2.06,2.23],[1.87,2.23],[1.63,-1.94],[0,-1.94]].map(([U,Z])=>new Pe(U,Z)),32),...z(4.4,W),O,"ceramic",J,0.48);for(let U of[1,1.41])x(new Ht(2.05,0.063,6,32),...k(0,U),[7640987,11499890,7638135][N%3],"ceramic",J,E+0.48);te([k(-1.78,-1.23),k(-3.39,-0.63),k(-3.63,1.41),k(-2.76,2.11),k(-1.9,1.53)],0.26,O,"ceramic",!0)}}m(857,77,291.72,5.6,16.7,2.56,15523786,"",0.38);for(let[L,F]of[[82,10038817],[78.6,2644298],[75,12010787]])m(857,L,293.03,4.88,3.06,0.18,F);for(let L of[81.4,82.3,78.4,74.9])m(857,L,293.14,3.38,0.26,0.08,S);for(let L of[855.7,858.3])m(L,68.55,292.4,0.7,3.1,0.27,2236962);{let N=new Bt(1,1,64,7),J=N.attributes.position,W=[[0.05,0.05,38.28],[3.08,5.29,38.28],[3.56,5.74,38.62],[4.25,6.34,43.82],[4.12,6.19,44.03],[3.89,5.94,43.85],[3.19,5.4,38.81],[0.05,0.05,38.81]];for(let z=0;z<J.count;z++){let[O,k,ee]=W[Math.floor(z/65)],U=z%65*2*Math.PI/64,Z=(se)=>Math.sign(se)*Math.pow(Math.abs(se),0.48);J.setXYZ(z,Z(Math.cos(U))*O,ee,Z(Math.sin(U))*k)}N.computeVertexNormals(),x(N,832.68,0,336.2,10929899,"ceramic");for(let z of[-1,1])te([[836.41,42.2,336.2+3.72*z],[837,43.65,336.2+3.72*z],[838.86,43.65,336.2+3.72*z],[839.16,42.47,336.2+3.72*z]],0.27,13294062,"ceramic");V(832.68,336.2,8.4,12.7,38,6)}oe(862.9,519,q,26);{let N=new Bn(17.74,28.9,19.22,3,1.12),J=N.attributes.position;for(let O=0;O<J.count;O++){let k=0.948+0.00345*J.getY(O);J.setX(O,J.getX(O)*k),J.setZ(O,J.getZ(O)*k)}N.computeVertexNormals(),x(N,854.4,14.68,546,11639418),m(854.4,29.6,546,18.43,1.23,19.86,9470836,"",0.44),m(845.63,25.06,546,0.22,1.14,4.77,14735045,"",0.092);let W=new mn;W.moveTo(-9.16,0),W.lineTo(-9.16,1.66),W.lineTo(-3.75,7.89),W.quadraticCurveTo(-2.48,9,0,9),W.quadraticCurveTo(2.48,9,3.75,7.89),W.lineTo(9.16,1.66),W.lineTo(9.16,0),W.closePath();for(let O of[-1,1])x(new Un(W,{depth:0.84,bevelThickness:0.21,bevelSize:0.26,bevelSegments:2}),854.4,30.18,546+O*9-0.42,13815491),m(854.4+O*8.51,30.9,546,1.57,1.64,18.82,12697268,"",0.29),m(854.4+O*5.16,34.65,546,9.36,0.66,16.37,13807993,"",0.27,0,0,-O*0.794);m(854.4,38.03,546,4.71,1.19,16.46,13940344,"",0.58),V(854.4,546,18.74,20.26,0,39.46);let z=46.49;_e(855,z,541,[[0,0],[6.7,0],[7.81,0.91],[7.92,2.04],[7.56,2.18],[7.36,0.66],[0,0.49]],p,"honey");for(let[O,k,ee,U,Z]of[[-4.16,2.89,2.51,13646362,2.08],[-4.07,-1.65,2.62,15367453,2.21],[0.46,-4.09,2.72,12269857,2.13],[0.39,0.29,2.66,15307552,2.16],[0.14,4.66,2.63,10168352,2.26],[4.36,2.53,2.52,14125074,2.21],[4.27,-2.13,2.54,11779398,2.04],[2.51,-0.24,6.11,16038425,2.18],[-1.92,-1.68,6.04,16503627,2.06]])if(T(855+O,z+ee,541+k,Z,Z*0.96,Z,U,"ceramic"),U===10168352||U===13646362||U===11779398)te([[855+O,z+ee+Z*0.83,541+k],[855+O+0.3,z+ee+Z+0.42,541+k]],0.1,7360564,"boards");for(let[O,k,ee,U]of[[853,555,1.04,4861471],[853,563,0.91,5777954],[859.9,559,1.16,7295786]])_e(O,z,k,[[0,0],[3,0],[3.34,0.33],[3.34,7.61],[2.94,8.15],[2.94,9],[2.68,9],[2.66,8.12],[3.11,7.42],[3.11,0.3],[0,0.3]],16579321,"vessel",ee),_e(O,z+0.3,k,[[0,0],[3,0],[3.03,5.96],[0,6.12]],U,"ceramic",ee),w(O,z+8.19*ee,k,2.97*ee,0.13,14605523,"chrome"),m(O-3*ee,z+7.46*ee,k,0.33,2.14,1.3,14605523,"chrome",0.14),C(O,z+9.06*ee,k,3.21*ee,0.63,8465950);for(let O=0;O<4;O++){let k=572+O*3.47,ee=[13,16,14,16.5][O];K(859.8,z+ee/2,k,3.08,ee,10,q,[15063481,5269105,14786119,7543842][O],"",0.15),m(854.7,z+ee-2.6,k,0.18,1.27,2.31,S),m(854.7,z+1.51,k,0.18,0.25,2.54,y)}for(let O=0;O<6;O++)m(851.67,z+0.53+O*1.04,578,5.8,1.04,9.38,O%2?3224376:4995378,"",0.12),m(848.74,z+0.53+O*1.04,578,0.13,0.51,7.12,O%3?14273962:15309149);$e(854.67,z,528.36,11951164);for(let O=0;O<7;O++){let k=O*2.4,[ee,U,Z]=[855+Math.sin(k)*4.13,z+14+n()*5.2,528+Math.cos(k)*4.13];te([[854.67,z+7.88,528.36],[ee,U,Z]],0.091,4414499);for(let se=0;se<5;se++)T(ee+0.74*Math.cos(se*1.26),U,Z+0.74*Math.sin(se*1.26),0.63,0.72,0.63,O%2?13060921:16771794)}_e(854.2,z,512.5,[[0,0],[3,0],[4.29,5.7],[4.68,6],[4.63,6.91],[4.04,6.91],[3.68,5.63],[0,5.63]],10375209);for(let O=0;O<8;O++){let k=[];for(let ee=0;ee<11+O*2;ee++){let U=ee/10,Z=854.2-9.97*Math.min(U,1)+Math.sin(ee*0.62+O)*1.38,se=z+6.12+Math.sin(Math.PI*Math.min(U,1))*4.2-21*Math.max(U-1,0),ne=512+Math.cos(O*2.4)*3.41+Math.sin(ee*0.45+O)*2.38;k.push([Z,se,ne]),x(new Jt(1,8,5).scale(1.14,0.16,1.62),Z+Math.sin(ee)*0.78,se,ne+Math.cos(ee)*0.94,[5665589,9147966,3755816][(ee+O)%3],"",O*1.5+ee*2.4,0.22+n()*0.62)}te(k,0.09,4150825,"boards",!0)}}t=o}{let f=function(I,B,G,H,le,ge,Se,Ae){m(I,B+ge/2,G,H-0.27,ge-0.12,le-0.27,15260346,"",0.045,Se);for(let Le of[B+0.045,B+ge-0.045])m(I,Le,G,H,0.09,le,Ae,"",0.04,Se);let[Ce,ke]=R(I,G,Se,le/2-0.12);m(Ce,B+ge/2,ke,H,ge,0.28,Ae,"",0.13,Se)},k=function(I,B,G,H,le){let ge=1.93-Math.tan(W)*B;J(I,ge,B,G+0.14,0.099,H+0.14,9473929,0.046,W),J(I,ge+0.105,B,G,0.232,H,le,0.11,W)},o=15917523;for(let I of[541.25,559.75])for(let B of[447.6,464.4])_e(I,0,B,[[0,0],[0.68,0],[0.8,0.32],[0.8,0.72],[0.6,1.02],[0.53,6.4],[0.82,6.9],[0.82,9.2],[0.53,9.8],[0.49,22],[0.82,23.1],[0.82,26.8],[0,26.8]],15917523,"darkwood"),C(I,8.94,B,0.85,0.27,y);m(550.5,7.83,456,21.2,1.05,18.9,15917523,"darkwood",0.23),m(550.5,26.57,456,22.1,0.94,20.4,14468789,"darkwood",0.28),m(550.5,27.45,456,23,1.1,21.3,15917523,"darkwood",0.37),V(550.5,456,23,21.3,0,34),f(550,8.36,455,11,14.5,1.35,0.5*Q,8207925),f(550,9.71,455.6,10.7,13,1.18,1.46,4347223);for(let I=0;I<3;I++){let B=new Bt(9.7,13.1,10,16),G=B.attributes.position;for(let H=0;H<G.count;H++){let le=G.getX(H),ge=G.getY(H);G.setZ(H,0.055*Math.cos(le*1.5)+0.29*Math.pow(Math.max(0,(le-ge)/11),5))}B.computeVertexNormals(),x(B,553,11.05+I*0.18,456,16117991,"",1.28+I*0.11,q)}f(543.7,28,460,8,8.2,1.16,1.61,10517077),m(544,30.03,461,6.57,1.74,3.62,8301270,"",0.18,0.13),m(544,30.91,461,4.73,0.05,1.72,12706283,"",0.02,0.13),m(544,30.95,461,3.36,0.05,0.54,4477025,"",0.02,0.13);let v=new Bt(3.15,1.31,16,5),w=v.attributes.position;for(let I=0;I<w.count;I++){let B=w.getX(I),G=v.attributes.uv.getY(I);w.setZ(I,(0.12+0.24*G)*Math.sin(6*B)+0.43*G*G),w.setY(I,G*(0.9+0.26*Math.cos(4*B)+0.31*B))}v.computeVertexNormals(),x(v,544,30.94,461,S,"",0.13);let A=1.31,L=16775921,F=13421251,N=(I,B,G)=>{let[H,le]=R(554.45,454.9,A,G,I);return[H,28+B,le]},J=(I,B,G,H,le,ge,Se,Ae,Ce=0)=>m(...N(I,B,G),H,le,ge,Se,"ceramic",Ae,A,Ce);J(0,0.31,0,10.45,0.62,9.71,F,0.29);let W=0.132,z=new Bn(10.63,1.45,9.91,2,0.43),O=z.attributes.position;for(let I=0;I<O.count;I++){let B=O.getZ(I),G=O.getY(I)/1.45+0.5;O.setY(I,0.47+G*(1.45-Math.tan(W)*B))}z.computeVertexNormals(),x(z,...N(0,0,0),L,"ceramic",A);for(let I=0;I<4;I++)for(let B=0;B<3;B++){let G=0.04+I*1.08,H=(B-1)*1.43;k(H,G,1.18,0.86,15789542);let le=["bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg","cefg","abcdef","bcefg"];for(let ge of le[I*3+B]){let[Se,Ae,Ce]={a:[0,-0.2],b:[0.11,-0.1,1],c:[0.11,0.1,1],d:[0,0.2],e:[-0.11,0.1,1],f:[-0.11,-0.1,1],g:[0,0]}[ge];m(...N(H+Se,2.157-Math.tan(W)*(G+Ae),G+Ae),Ce?0.049:0.24,0.017,Ce?0.2:0.047,5789522,"",0,A,W)}}for(let I=0;I<3;I++)k(-3.52,0.44+1.34*I,1.44,0.78,[8562324,12039085,10444376][I]);for(let I=0;I<6;I++)J(3.55,1.88-I*0.051,0.36+I*0.38,1.65,0.062,0.096,7960944,0.027,W);k(3.52,3.48,1.43,0.7,F);for(let I of[-1,1])J(I*4.37,2.44,-2.71,2.2,1.28,3.29,15789541,0.56);let ee=[[0,4.99,0.72,1.03],[1.6,4.91,0.72,1.06],[2.38,4.77,0.83,1.18],[2.94,4.49,1.05,1.41],[3.5,4.22,1.16,1.58],[4.4,4.13,1.11,1.66],[5.15,4.08,1.02,1.54],[5.57,4.06,0.85,1.23],[5.81,4.04,0.55,0.81],[5.94,4.04,0.03,0.04]],U=ee.slice(1).reverse().map(([I,...B])=>[-I,...B]).concat(ee),Z=new Bt(1,1,U.length-1,24),se=Z.attributes.position,ne=(I)=>Math.sign(I)*Math.pow(Math.abs(I),0.69);for(let I=0;I<se.count;I++){let[B,G,H,le]=U[I%U.length],ge=2*Math.PI*Z.attributes.uv.getY(I);se.setXYZ(I,...N(B,G+H*ne(Math.cos(ge)),-2.73-le*ne(Math.sin(ge))))}Z.computeVertexNormals(),x(Z,0,0,0,L,"ceramic");let ae=14868435,re=new pn([[562.48,27.7,461.3],[562.49,19.7,461.55],[562.52,16.9,459.64],[562.47,19.8,457.48],[562.52,27.72,457.76]].map((I)=>new j(...I))),de=38,b=[];for(let I=0;I<=de*10;I++){let B=I/(de*10),G=re.getPointAt(B),H=re.getTangentAt(B),le=B*de*2*Math.PI,ge=0.235*Math.sin(le);b.push(G.add(new j(0.235*Math.cos(le),H.z*ge,-H.y*ge)))}x(new Nn(new pn(b),de*10,0.076,5),0,0,0,ae,"ceramic"),te([N(-5.79,4.03,-2.73),[551.23,30,461.16],[557.62,28.12,462.42],[561.82,28.2,461.36],b[0].toArray()],0.11,ae,"ceramic",!0),te([b.at(-1).toArray(),[561.81,28.32,457.71],N(-1.76,0.66,4.87)],0.11,ae,"ceramic",!0)}{let A=function(re,de,b,I,B,G,H=p,le="darkwood",ge=0.08,Se=0){x(new Bn(I,B,G,1,ge),re,de,b,H,le,0,0,Se)},L=function(re,de,b,I,B,G,H=18){x(new Pn(I.map((le)=>new Pe(...le)),H),re,de,b,B,G)},F=function(re,de,b,I){L(re,de,b,[[0,0],[2.08,0],[2.22,0.1],[2.27,0.23],[2.27,2.32],[2.21,2.48],[2.04,2.53],[0.93,2.57],[0.81,2.7],[0.81,3.1],[0.7,3.1],[0.7,2.49],[2.12,2.35],[2.12,0.33],[0,0.33]],p,"vessel",24),L(re,de,b,[[0,0.36],[2.09,0.36],[2.09,1.36],[1.98,1.29],[0,1.29]],16768941,"vessel",24),L(re,de,b,[[0.72,2.63],[0.94,2.65],[0.94,2.78],[0.88,2.8],[0.88,3.2],[0.95,3.23],[0.95,3.35],[0.53,3.35],[0.53,2.75]],I,"gold");for(let[B,G,H]of[[-0.41,4.3,10.4],[0.57,2.2,9.6],[-1.5,0.82,10.8],[-0.4,-1.1,9.2],[1.43,-2.54,10.2],[-1.09,-3.4,9.9]]){let le=re+B*0.075,ge=b+G*0.075;te([[le-B*0.39,de+0.4,ge-G*0.39],[le+B,de+H,ge+G]],0.101,2169880,"")}},N=function(re,de,b,I){let B=b*0.5,G=new mn;G.moveTo(-B,15.2),G.lineTo(-B,9.5),G.bezierCurveTo(-B+4,12.7,-B+4,13.7,-3.4,12.5),G.bezierCurveTo(-1.9,12.3,-1.5,11.45,0,11.45),G.bezierCurveTo(1.5,11.45,1.9,12.3,3.4,12.5),G.bezierCurveTo(B-4,13.7,B-4,12.7,B,9.5),G.lineTo(B,15.2),G.closePath(),x(new Un(G,{depth:1.15,curveSegments:5,bevelSegments:2,bevelSize:0.15,bevelThickness:0.15}),re,0,de,p,"darkwood",I)},W=function(re,de,b,I,B,G){x(new Ct(1,1,0.12,16).scale(B,1,I),re,de,b,G,"gold",0,0,E)},z=function(re,de,b){W(re,de,b,0.49,0.66,9658413),W(re-0.06,de+0.12,b,0.42,0.45,14001752),W(re-0.13,de+0.14,b,0.14,0.14,2627856),m(re-0.14,de-0.12,b,0.09,0.4,0.16,2627856)},k=function(re,de,b,I,B,G,H,le="darkwood"){A(774.59+(re-de)*Math.SQRT1_2,43.59+(re+de)*Math.SQRT1_2,b,I,B,G,H,le,0.084,O)},o=754.4,f=14001752,v=9658413,w=11769730;for(let re of[-1,1])for(let de of[-1,1]){let b=779.3+re*8.68,I=754.4+de*12,B=[[0,0.74,0.44],[0.81,0.74,0.44],[0.96,0.87,0.44],[0.96,1.12,0.44],[1.22,1.27,0.41],[1.33,1.7,0.39],[1.18,2.32,0.31],[0.85,2.72,0.12],[0.71,3.02,0.05],[0.78,3.27,0],[0.7,3.47,-0.04],[0.56,4.2,-0.19],[0.6,5.7,-0.32],[0.78,7.1,-0.31],[1.02,8.45,-0.05],[1.43,9.84,0.28],[1.83,11.3,0.49],[1.94,12.45,0.39],[1.8,13.66,0.18],[1.46,15.38,0]],G=new Pn(B.map(([le,ge])=>new Pe(le,ge)),14),H=G.attributes.position;for(let le=0;le<H.count;le++){let ge=B[le%B.length][2];H.setX(le,H.getX(le)+re*ge),H.setZ(le,H.getZ(le)+de*ge)}G.computeVertexNormals(),x(G,b,0,I,p,"darkwood");for(let le of[-1,0,1])te([[0.48,2.8,0.29],[1.04,2.24,0.48],[1.23,1.74,0.49],[1.08,1.31,0.4]].map(([Se,Ae,Ce])=>[b+re*Se+le*Ce,Ae,I+de*(Se-le*Ce*re)]),0.126,15125433,"darkwood")}N(770.4,754.4,23,q);for(let re of[-1,1])N(779.3,754.4+re*12,16.5,re>0?0:Q);let J=new mn([[769,14.7],[790.3,14.7],[790.3,49.18],[780.18,49.18],[769,38]].map(([re,de])=>new Pe(re,de)));x(new Un(J,{depth:28,bevelSize:0.18,bevelThickness:0.16,bevelSegments:2}),0,0,740.4,p,"darkwood");for(let[re,de,b,I,B]of[[14.6,22,0.75,28.8,11769730],[15.08,22.76,0.48,29.5,p],[30.95,22.45,0.5,29,11769730],[31.46,23.03,0.61,29.76,p],[31.97,22.35,0.44,28.9,15324874]])A(790.6-de*0.5,re,754.4,de,b,I,B,"darkwood",0.18);A(784.78,49.64,754.4,11.74,0.72,29.08,p,"darkwood",0.21);for(let[re,de]of[[19.24,7.56],[26.98,7.16],[35.08,5.45]]){A(768.48,re,754.4,1.14,de,26.35,11769730,"darkwood",0.12),A(767.96,re,754.4,0.62,de-0.42,25.92,p,"darkwood",0.19),A(767.64,re,754.4,0.13,de-1.1,25.1,15587265),z(767.51,re+0.64,754.4);for(let b of[-1,1]){let I=754.4+b*6.85;W(767.49,re+0.45,I,1.68,0.58,9658413),W(767.42,re+0.45,I,0.75,0.88,14001752);for(let B of[-1,1])W(767.39,re+0.48,I+B*1.38,0.49,0.63,14001752),T(767.17,re+0.48,I+B*1.38,0.34,0.25,0.25,9658413,"gold");te([[767.1,re+0.49,I-1.38],[766.73,re+0.49,I-1.62],[766.69,re-0.14,I-1.7],[766.62,re-0.72,I-0.73],[766.57,re-0.79,I],[766.62,re-0.72,I+0.73],[766.69,re-0.14,I+1.7],[766.73,re+0.49,I+1.62],[767.1,re+0.49,I+1.38]],0.115,14001752,"gold",!0)}}let O=Q/4;k(0,0.28,754.4,15.78,0.62,27.77,11769730),k(0,0.57,754.4,15.47,0.33,27.48,p);for(let re of[-1,1])k(re*6.73,0.744,754.4,0.083,0.036,25.44,13145943,"gold"),k(0,0.744,754.4+re*12.68,13.53,0.036,0.083,13145943,"gold"),k(-7.53,0.779,754.4+re*9.8,0.57,0.12,1.79,14001752,"gold");k(5.78,0.78,754.4,1.28,0.11,1.01,14001752,"gold"),k(5.78,0.84,754.4,0.61,0.06,0.21,2562069,""),V(778.6,754.4,24.4,29.76,0.74,49.26),F(785.5,50,747.7,14001752);let ee=16381677,U=15328471,Z=1043;A(740.95,23.3,Z,10.35,42.4,47.1,U,"",0.14),A(740.42,1.25,Z,9.3,2.5,46,U,"",0.09),A(741.13,44.49,Z,11.68,0.93,48.07,U,"",0.17),A(741.23,45.33,Z,13.28,0.89,49.1,ee,"",0.17);for(let re of[-1,1]){let de=Z+re*11.72;A(746.6,23.25,de,1,41.5,23.15,ee,"",0.12),A(747.1,23.25,de,0.25,36.82,18.84,U,""),A(747.22,23.25,de,0.3,36.2,18.22,ee,"");let b=Z+re*2.63;te([[747,38,b],[747.88,38,b]],0.29,9658413,"gold"),T(747.93,38,b,0.49,0.7,0.7,14001752,"gold")}V(741.95,Z,13.1,49.1,0,45.79);let se=45.78;L(741.52,se,1058.4,[[0,0.15],[1.85,0.15],[1.92,0],[2.12,0],[2.14,0.13],[2,0.33],[1.74,0.96],[1.56,2.15],[1.48,2.49],[1.35,2.67],[0.91,2.88],[0.52,2.92],[0.53,3.22],[0,3.22]],14001752,"gold",24);for(let[re,de]of[[0.39,1.985],[0.54,1.915],[2.38,1.53],[2.48,1.49],[3.2,0.54]])x(new Ht(de,0.034,5,24),741.52,se+re,1058.4,9658413,"gold",0,E);L(741.52,se,1058.4,[[0,3.2],[0.45,3.2],[0.57,3.34],[0.57,3.48],[0.49,3.55],[0.49,3.94],[0.58,4.56],[0.69,5.49],[0.72,6.36],[0.61,6.84],[0.4,7.1],[0,7.21]],p,"darkwood"),F(741.9,se,1043.58,11313819);let ne=742.2,ae=1028.5;A(ne,se+1.39,ae,6.9,2.76,10.2,p,"darkwood",0.25),A(ne,se+2.96,ae,7.04,0.56,10.35,11769730,"darkwood",0.21),A(ne,se+3.22,ae,6.71,0.26,10.02,p,"darkwood",0.13);for(let re of[0.29,2.57,2.81])m(ne,se+re,ae,6.99,0.082,10.26,11971742,"chrome");for(let re of[-1,1]){for(let de of[-2.9,2.9])m(ne+de,se+3.35,ae,0.13,0.053,9.13,13023653,"chrome"),T(ne+de,se+3.37,ae+re*4.49,0.23,0.075,0.23,13747639,"chrome");m(ne,se+3.35,ae+4.5*re,5.8,0.053,0.13,13023653,"chrome")}for(let re=0;re<8;re++){let de=re*Q/4;x(new Ht(0.85,0.093,4,14).scale(0.42,1,1),ne+Math.sin(de)*1.23,se+3.38,ae+Math.cos(de)*1.23,14802387,"chrome",de,E)}T(ne,se+3.41,ae,0.42,0.11,0.42,14001752,"gold"),A(ne+3.53,se+2.16,ae,0.22,1.77,1.19,p,"chrome"),T(ne+3.7,se+1.81,ae,0.19,0.23,0.21,9658413,"gold")}{let o=(w,A,L,F,N,J,W=0,z=0.045)=>{let O=new Bt(F,N,4,6),k=O.attributes.position;for(let ee=0;ee<k.count;ee++){let U=0.5-k.getY(ee)/N;k.setZ(ee,z*U**3*(1+0.46*Math.sin(k.getX(ee)*0.61)))}O.computeVertexNormals(),x(O,w,A,L,p,J,Q,0,W)},f=800.85,v=89.3;m(800.85,89.3,585.86,11.76,16.6,0.23,11811633);for(let w=0;w<3;w++)m(800.85-0.035*w,88.53+0.079*w,585.67-0.08*w,10.65,13.67,0.076,w===0?12232594:16379356);o(800.7900000000001,88.69,585.39,10.56,13.54,"paperMonth"),o(801.1800000000001,91.77,585.23,8.17,11.77,"paperNote",-0.021,0.25),x(new Ht(0.45,0.084,6,18),800.85,97.28,585.04,13153682,"gold"),te([[800.85,98.1,587],[800.85,98.1,585],[800.85,97.6,584.98]],0.095,11574141,"steel"),T(800.85,97.86,584.88,0.21,0.21,0.17,c),m(803.25,73,589,4.34,4.34,1.1,15788507,"",0.21),m(803.25,73,588.32,1.39,1.91,0.4,S,"",0.12,0,0.18);for(let w of[-1,1])T(803.25+1.59*w,73,588.38,0.12,0.12,0.1,c);m(798.43,71,585.94,4.99,3.51,0.12,S);for(let w of[69.52,72.43])m(798.43,w,585.83,4.89,0.36,0.13,13592893);m(798.37,67.79,585.89,2.7,1.72,0.26,10851954,"steel",0.11),m(784.84,73.6,590,23.32,1.31,1.57,S,"",0.1),m(784.84,73.02,589.13,23.14,0.3,0.53,9931124);for(let[w,A,L,F,N]of[[793.87,4.91,9.21,"paperOchre",-0.012],[788.37,5.37,10.24,"paperNote",-0.017],[782.55,5.52,7.27,"paperGreen",0.02],[776.85,5.17,7.23,"paperOchre",-0.013]]){let J=72.93-L/2;m(w,J,590.1,A,L,0.18,14997439,"",0,0,0,-N),o(w,J,589.94,A,L,F,N,0.12),m(w,72.87,589.72,1.25,0.56,0.27,12233890,"steel")}o(792.7,57.34,590.87,6.38,4.62,"paperSlip",0.084),o(787.12,57.1,590.67,7.52,4.94,"paperNote",-0.038),o(792.06,61.41,589.66,8.08,4.43,"paperFlower",0.037),o(776.26,58.88,590.75,4.18,6.01,"paperSlip",-0.146),o(763.72,62.62,590.9,6.34,8.2,"paperGreen",0.056)}{for(let w of[-1,1])for(let A of[-1,1]){let L=new Ct(1.31,0.79,21.6,12).rotateZ(A*0.054);x(L,688+A*9.72,11.15,418.5+w*9.08,p,"walnut")}m(688,20.96,418.5,21,3.47,20.2,p,"walnut",0.44),m(688,23.58,418.5,24.6,5.53,24.13,S,"linen",2.24),m(698.28,33.08,418.5,5.16,23.48,23.65,S,"linen",2.36,0,0,-0.092);let v=[];for(let w=0;w<80;w++){let A=w*Math.PI/40,L=Math.cos(A),F=Math.sin(A);v.push(new j(698.28+0.9297*L,33.08+10.5*Math.sign(L)*Math.abs(L)**0.25,418.5+10.85*Math.sign(F)*Math.abs(F)**0.25))}x(new Nn(new pn(v,!0),90,0.14,6,!0),-2.63,0,0,14205348,"linen"),V(688,418.5,24.8,24.8,0,45)}{let A=(F,N,J,W,z,O,k,ee="ceramic")=>T(758.5+F,N,473.56+J,W,z,O,k,ee),L=(F,N,J,W,z,O=0)=>x(new Ht(W,z,7,21),758.5+F,N,473.56+J,y,"gold",O);A(0,98.8,-1,0.34,0.34,0.52,10582597,"gold"),L(0,98.14,-0.8,0.67,0.098);for(let F of[-1,1])A(1.56*F,97.27,0,1.12,1.07,0.51,2366231),A(1.4*F,97.16,0.37,0.73,0.68,0.24,3746336);A(0,95.86,0.12,1.84,1.79,1.02,2366231);for(let F of[-1,1])A(0.56*F,96.04,0.84,0.69,1.05,0.54,16767148),A(0.37*F,96.05,1.38,0.11,0.34,0.1,2366231),A(F*0.89,95.13,0.98,0.64,0.52,0.42,16767148),te([[758.5+F*0.79,93.94,473.67],[758.5+F*1.75,93.35,473.57],[758.5+F*1.62,92.57,473.9]],0.29,2366231,"ceramic",!0),A(F*1.67,92.56,0.57,0.56,0.56,0.49,S);A(0,95.16,1.24,0.93,0.56,0.55,16767148),A(0,95.45,1.8,0.42,0.26,0.29,2366231),A(0,94.32,0,0.71,1.08,0.51,2366231),m(758.5,93.42,474.12,2.44,2.09,1.28,16776691,"ceramic",0.4);for(let F of[-1,1])A(F*0.42,94.23,1.26,0.5,0.27,0.19,9973793),A(F*0.46,93.38,1.26,0.16,0.16,0.15,y,"gold"),A(F*0.73,92.12,0.46,0.83,0.38,0.57,11961143);for(let F=0;F<3;F++){let N=758.5+Math.sin(F*3.39)*0.62,J=87.9-F*4.46;L(N-758.5,J+3.7,0.08,0.53,0.1),L(N-758.5,J+3.13,0.08,0.5,0.091,E),_e(N,J,473.56,[[1.7,0],[1.89,0.15],[1.83,0.4],[1.46,0.65],[1.11,1.1],[0.98,2.2],[0.6,2.63],[0.38,2.95],[0,2.95]],12682051,"gold");for(let[W,z]of[[0.35,1.8],[1.2,1.09],[2.38,0.86]])x(new Ht(z,0.097,5,24),N,J+W,473.56,9065262,"gold",0,E);A(N-758.5,J-0.19,0,0.38,0.47,0.37,8146475,"gold")}}{for(let v of[-1,1]){let w=767+v*24.55;m(w,53,1081.5,4.86,106,2.9,1456177,"",0.32),m(w+v*3.12,53,1082,1.45,106,3.2,1650984,"",0.23),m(w+v*7,56.4,1082,5.77,112,3,15985112,"",0.3);let A=w+v*9.6;te([[A,33,1085],[A,33,1090],[A,42,1091],[A,56,1091],[A,65,1090],[A,65,1085]],0.94,2443320,"steel",!0);for(let N of[33,65])x(new Ct(1.69,1.69,0.59,20),A,N,1085.5,2244148,"steel",0,E);let L=767+v*132;m(L,6,1110.16,128,11.1,1.61,13814203,"clay"),m(L,5.9,1111.1,11.6,5.94,1.13,11427126,"clay",0.24);for(let N=-4;N<=4;N++)for(let J=-1;J<=1;J++)m(L+N*1.11,5.9+J*1.42,1111.73,0.67,0.94,0.34,5318934,"clay",0.09);let F=767+66*v;m(F,3.55,1136,54,8.28,16.75,12694940,"stonewall",0.9),m(F,8.4,1136,56.4,2.97,18.4,14207669,"stonewall",0.43),m(F,9.88,1136,52.5,0.53,14.4,4731682,"soil",0.21);for(let N=-3;N<=3;N++){let J=F+N*7.42,W=1136+N%2*1.25;for(let O=0;O<9;O++){let k=O*2.4;x(new Jt(1,8,6).scale(0.74,0.26,2.69),J+Math.sin(k)*1.4,11+Math.cos(k*2)*0.66,W+Math.cos(k)*1.4,O%2?7898920:4479771,"",k,-0.79)}let z=14.3+1.4*Math.cos(N*8+v);te([[J,10,W],[J+0.35,z,W]],0.12,4483115,"");for(let O=0;O<5;O++){let k=O*1.257;x(new Jt(1,7,5).scale(0.48,1.14,0.31),J+0.5*Math.sin(k),z,W+0.5*Math.cos(k),N%3?15433895:S,"",k,0.51)}}V(F,1136,56,18,-6,19)}m(767,107.72,1082,57,5.26,3.44,1456177,"",0.25),m(767,111.7,1082.2,66,3.5,3.82,16774367,"",0.18),m(767,0.02,1088,56,0.71,17,11166288,"clay"),m(767,-0.15,1101,68,1.48,12.9,13483425,"clay",0.23),m(767,0.65,1063,41,0.64,19,6705213,"matting",0.31),m(767,1.01,1063,37,0.29,15,9990996,"matting",0.11)}{let w=(N,J,W,z,O,k,ee=16053485)=>m(N,J,W,z,O,k,ee),A=(N,J,W)=>te([N,J],W,16053485,""),L=(N,J,W,z,O,k,ee=[])=>{let U=new Bt(z,k-O,Math.ceil(z/(ee.length?1.7:10)),Math.ceil((k-O)/6));x(U,N,(O+k)*0.5,J,16774896,"render",W);let Z=U.attributes.position,se=U.attributes.color;for(let ne=0;ne<Z.count;ne++){let ae=W===Q?Z.getX(ne):Z.getZ(ne),re=Z.getY(ne),de=1-0.17*Math.exp(-(re-O)/8);for(let[b,I,B,G]of ee){let H=I-re;if(H<0)continue;let le=(ae-b+Math.sin(re*0.22+b)*0.49)/B;de-=G*Math.exp(-le*le-H/75)*(0.54+0.27*Math.sin(2.87*ae+0.09*re)+0.19*Math.cos(ae*0.63))}se.setXYZ(ne,se.getX(ne)*de,se.getY(ne)*de,se.getZ(ne)*de)}};L(648,95.15,Q,242.8,-91,32,[[738,10,6,0.59],[706,-22,6,0.62],[642,-19,4,0.48],[597,-17,8,0.52],[559,12,4,0.57],[688,-32,2.55,0.48],[614,-44,2.4,0.41]]),L(769.4,147.5,E,105,-91,32,[[143,-20,6,0.41]]),L(526.6,191,q,192,0,32);for(let N of[537,759])w(N,74,94.55,3.91,83,1);for(let N=1;N<5;N++){let J=537+44.4*N;w(J,74.8,97.79,3,80.4,1.6),w(J-0.8,74.8,96.88,0.45,80.4,0.36)}for(let N of[35.5,100,114.5])w(648,N,97.8,223,2.79,1.83);w(648,117.7,95,240,5.8,2),w(648,119.2,99.1,242,6.8,3.6);for(let N of[-1,1]){let J=N>0?764:532,W=N>0?90:171,z=N>0?107:106,O=N>0?2:4;for(let k=0;k<=O;k++){let ee=k===0||k===O,U=z+k*W/O;if(w(J+N*(ee?6.5:3),74.5,U,ee?1.1:1.46,82,ee?3.84:3.14),!ee)w(J+N*3.86,74.5,U-0.8,0.31,80,0.47)}for(let k of[35.5,100,114.5])w(J+N*3.1,k,z+W/2,1.64,2.92,W);w(J+N*5.82,117.6,192,0.94,6,184),m(J+N*4.44,126,192,4.15,8.61,191,16053485,"",0,0,-0.08),m(J+N*0.51,128,192,6,2.5,191,16053485,"",0,0,-0.08),w(J+N*3,75.5,100.35,5.47,87,9.22),w(J+N*6.19,73.3,103,1,84,8.33)}w(700,141,274.17,368,10.5,2.15),w(882.91,141,465.4,2.42,10.5,382.7),w(884.05,146.6,465.4,1.03,1.04,382.9,11975609),w(915.3,138.2,583,68,9.41,4),w(948.95,138.2,620,3.92,9.41,74),L(876.68,436,E,300,-53,44.6),L(819.06,279.18,Q,102,-91,50,[[844,-9,4,0.37]]);for(let[N,J,W,z,O]of[[800.5,285,55,51,116],[923,588,22,65,112]]){w(N,O+1,J-6.19,W+6,3.89,1);for(let k of[-1,1])w(N+k*W/2,(O+z)/2,J-6.19,3.66,O-z,1.1);w(N,z+1,J-7.9,W+5,2.04,2)}for(let[N,J]of[[764,246],[944,642]]){let W=N===764;for(let se of[J,W?201:599])w(N+6.46,53,se,1.26,106,4.02);w(N+6.46,106.9,J-22,1.24,4.27,48);let z=N+26,O=J+2,k=W?40:38,ee=W?9:55,U=W?99:92,Z=W?4:12.8;for(let se of[-1,1])w(z+se*(k-Z)/2,53,O,Z,104,2.24);w(z,(ee+1)/2,O,k-2*Z,ee-1,2.24),w(z,(U+105)/2,O,k-2*Z,105-U,2.24),m(z,(ee+U)/2,O,k-2*Z,U-ee,1,14542568,W?"glass":"frost");for(let se of[-1,1]){let ne=z+k/2-2.5;w(ne,51,O+se*1.28,1.63,7,0.51,y),te([[ne,52,O+se*1.5],[ne,52,O+se*3.33],[ne-5.21,52,O+se*3.33]],0.48,13805394,"gold")}for(let se of[13,52,93])C(N+5.89,se,O-1.2,0.64,5,3817539);V(z,O,k,2.24,0,105)}A([527,120,91.98],[770,120,91.98],2.38);for(let N of[529,573,621,667,714,757])w(N,120,93,1.18,5.2,6.2,11975609);for(let N of[115,70,23,6.7])C(750,N,91.2,2.32,1.44,16053485),w(750,N,94.3,1.24,1.14,2.54,11975609);A([750,121,91.2],[750,6,91.2],1.84),A([750,6,91.2],[739,-3.2,91.2],1.84),A([739,-3.2,91.2],[739,-6,96],1.84);for(let[N,J]of[[750,6],[739,-3.2]])T(N,J,91.2,2.16,2.2,2.19,16053485);A([882,139,578],[882,-23,578],1.57),A([882,-23,578],[876,-29,578],1.57);for(let N of[137,76,12,-21])C(882,N,578,1.93,1.61,16053485),w(879,N,578,5.4,1.07,1.12,11975609);for(let[N,J,W]of[[559,94.89,Q],[607,94.89,Q],[655,94.89,Q],[703,94.89,Q],[769.59,145,E],[876.9,350,E]]){K(N,-14,J,11.65,7.93,0.69,W,11890000,"clay",0.3);for(let O=-1;O<=1;O++)for(let k=-2;k<=2;k++){let[ee,U]=R(N,J,W,0.41,k*2.01);K(ee,-14+O*1.92,U,1.61,0.84,0.16,W,6764840,"clay")}}for(let N of[560,717])w(N,9,94.39,10,8,1.69,3817539),m(N,9,90.74,10.4,5.64,7.32,3817539,"",0.51,0,-0.23),m(N,7.36,87.17,8.92,3.81,0.66,11780029,"ceramic",0.22,0,-0.23),w(N,11.86,89,11.2,1.1,7.43,3487287);m(877.5,113,383,4.56,5.8,6.2,3817539,"",0.55),m(879.62,111.9,383,1.2,3.3,4.88,12895160,"ceramic",0.21,0,0,-0.55);let F=8812106;x(new Ct(2.73,2.73,1.2,20),841,-13,278.82,F,"gold",0,E),te([[841,-13,279],[841,-13,273.8],[841,-15,272.2],[841,-17,272.2]],0.92,F,"gold"),C(841,-11.4,274.26,0.59,3.4,F),m(841,-9.71,274.26,4.92,0.71,0.81,F,"gold",0.33),C(841,-17.42,272.2,1.24,1.52,4681317),C(841,-18.8,272.2,0.84,1.34,3297095)}let dt=(o,f,v)=>Math.max(f,Math.min(o,v)),gt=(o)=>dt((o-705)*0.25,-91,0);D(-2000,-2000,3000,3000,-93,p,"grass"),D(220,-380,1230,343,-92,p,"grass"),D(260,50,536,343,-91.3,p,"path"),D(536,-42,988,102,-91.3,p,"path");for(let[o,f]of[[439,532],[944,1230],[764,944]])ze([[o,-91,341],[o,0,705],[f,0,705],[f,-91,341]],p,"path");function pt(o,f,v,w,A,L,F,N,J,W="leaves",z=!1){let O=[],k=[],ee=[],U=[],Z=[],se=new yt(F);for(let ae=0;ae<N;ae++){let re=n()*6.283,de=n()*2-1,b=Math.sqrt(1-de*de),I=Math.cos(re)*b,B=Math.sin(re)*b,G=(z?0.89+0.14*n():Math.pow(n(),0.35))*(1+0.07*Math.sin(re*7+3*de)),H=new j(o+I*w*G,f+de*A*G,v+B*L*G),le=new j(n()-0.5,0.2+n(),n()-0.5).normalize(),ge=new j(Math.cos(ae*2.39),n()-0.5,Math.sin(ae*2.39)).normalize(),Se=J*(0.64+0.65*n()),Ae=new j(I+0.27*(n()-0.5),de+0.33,B+0.27*(n()-0.5)).normalize(),Ce=se.clone().multiplyScalar((0.54+0.78*n())*(0.78+0.22*de)*G);for(let[Le,it]of[[0,0],[1,0],[1,1],[0,1]]){let pe=H.clone().addScaledVector(ge,(Le-0.5)*Se).addScaledVector(le,(it-0.5)*Se);O.push(pe.x,pe.y,pe.z),k.push(Ae.x,Ae.y,Ae.z),ee.push(Ce.r,Ce.g,Ce.b),U.push(Le,it)}let ke=ae*4;Z.push(ke,ke+1,ke+2,ke,ke+2,ke+3)}let ne=new Nt;for(let[ae,re,de]of[["position",O,3],["normal",k,3],["color",ee,3],["uv",U,2]])ne.setAttribute(ae,new ut(re,de));ne.setIndex(Z),(i[W]??=[]).push(ne)}function ie(o,f,v,w=0,A=v,L="hedge"){let F=L=="leaf"?5793335:L=="yew"?9211961:7504695,N=new Jt(1,21,14).scale(v*0.91,A*0.88,v*0.91),J=N.attributes.position;for(let z=0;z<J.count;z++){let O=J.getX(z),k=J.getY(z),ee=J.getZ(z),U=1+0.035*Math.sin(O*0.34+k*0.38-ee*0.09);J.setXYZ(z,O*U,k*U,ee*U)}x(N,o,w+A*0.68,f,9016697,L);let W=f>1120||f<0;pt(o,w+0.68*A,f,v,A,v,F,W?Math.min(540,Math.floor(v*A*0.46)):170,W?11:25,"leaves",!0)}function Ue(o,f,v,w=0){te([[o,w,f],[o+2,w+v*0.47,f],[o-3,w+v*0.94,f]],4,6440500,"boards");for(let A=0;A<52;A++){let L=A*2.4,F=v*(0.245-A*0.0044)*(0.64+n()*0.45),N=w+v*(0.21+A*0.0145),J=o+Math.sin(L)*F,W=f+Math.cos(L)*F;te([[o,N,f],[J,N+7,W]],1.15,5257250,"boards");for(let z=0;z<3;z++){let O=0.42+z*0.24;pt(o+(J-o)*O,N+5+n()*5,f+(W-f)*O,14+F*0.12,11,14+F*0.12,z%2?5465642:6977846,20,20,"needles")}}}function be(o,f,v,w,A,L,F=!1){let N=[[o,f,v],[o+w*0.02,f+w*0.24,v],[o-w*0.032,f+w*0.5,v]];te(N,w*0.023,5981494,"boards");for(let J=0;J<(F?10:21);J++){let W=J*2.4,z=0.22+n()*0.74,O=o+Math.sin(W)*A*z,k=v+Math.cos(W)*A*z,ee=f+w*(0.8+n()*0.21-z*0.32),U=0.13+n()*0.83,Z=N[1].map((ae,re)=>ae*(1-U)+N[2][re]*U),se=[o+A*(0.13*Math.sin(W)+0.21*Math.sin(J)),Z[1]+w*0.084,v+A*0.15*Math.cos(W+0.47)],ne=[(se[0]+O)*0.5,f+w*(0.44+n()*0.18),(se[2]+k)*0.5];te([Z,se,ne,[O,ee,k]],w*(F?0.009:0.006),6969675,"boards");for(let ae=0;ae<3;ae++){let re=O+(n()-0.5)*A*0.58,de=k+(n()-0.5)*A*0.67,b=ee+n()*0.12*w;if(!F)te([ne,[re,b,de]],0.38,5586996,"boards");pt(re,b,de,A*0.34,w*0.124,A*0.34,L,F?13:43,F?A*0.57:A*0.215)}}}be(657,-23,1371,86,60,11878219);for(let o=0;o<9;o++){let f=o*2.39,v=557+Math.sin(f)*16,w=1306+Math.cos(f)*15;te([[555,-6,1306],[v,29+o*3,w]],0.95,6969675,"boards"),pt(v,34+o*3,w,21,24,22,7615303,194,12)}be(1021,-40,1432,151,54,7640634),Ue(1034,1202,275,-5);for(let o of[-100,230,560,876,1230,1640])be(o,-92,2260,221+n()*135,155,o==560?6848575:5399343,!0);for(let o of[115,453,594,1186,1390,1680])be(o,-92,-456,275+n()*116,142,5860405,!0);be(287,-92,-128,154,53,6521913,!0);for(let o=0;o<24;o++)pt(535+o*21,-35,1484,12,10,9,5665324,36,9);for(let o of[214,1230]){m(o,-7,569,16,203,1850,p,"brick");for(let f=-330;f<1135;f+=87){let v=o===1230&&f>155&&f<493;ie(o,f,v?30:54,v?-53:gt(f),48+n()*19,n()>0.5?"leaf":"yew")}}for(let o=222;o<1220;o+=73)ie(o>=875&&o<1060?o+190:o,-333,33+n()*16,-91,25+n()*48,n()>0.5?"leaf":"yew");m(708,-36,-335,1000,117,6,p,"brick"),D(208,705,1260,1140,-0.8,p,"drive"),D(511,1137,1056,1338,-6,p,"grass",104);for(let[o,f,v]of[[1338,1411,-23],[1411,1510,-45]])D(511,o,1056,f,v,p,"soil",68);for(let[o,f]of[[1338,-5],[1411,-21],[1510,-41]])m(783,f-15,o,552,32,7,p,"stonewall"),m(783,f+2,o,555,2.8,10,10853253,"stonewall");for(let o of[510,1056])for(let[f,v,w]of[[1140,1338,-4],[1338,1411,-21],[1411,1510,-41]])m(o,w-36,(f+v)/2,7,72,v-f,p,"stonewall"),m(o,w+1,(f+v)/2,9,2.5,v-f,p,"stonewall"),V(o,(f+v)/2,7,v-f,-85,91);for(let[o,f]of[[208,511],[1056,1260]])ze([[o,-0.4,1140],[o,-70,1510],[f,-70,1510],[f,-0.4,1140]],p,"drive");for(let o of[286,1184]){m(o,-43,1325,6,40,376,p,"stonewall","",0,0.185);for(let f=0;f<7;f++)ie(o+(o<600?-24:24),1170+f*48,27,-4-f*9,25+n()*17,"leaf")}D(-980,1510,2800,1600,-70,p,"drive"),D(-980,1600,2800,1930,-74,7828338,"asphalt"),D(-980,1930,2800,2090,-70,p,"drive"),m(537,-48,1521,22,44,12,5594450,"",0.8),m(537,-26,1521,23,2,13,4343869),M(766,118,1092,14,9,0,"number");for(let[o,f,v,w,A]of[[561,1451,38,30,"yew"],[625,1463,26,21,"hedge"],[753,1460,24,25,"hedge"],[854,1465,34,21,"leaf"],[947,1462,28,23,"yew"],[1013,1451,25,25,"hedge"],[822,1366,38,19,"yew"],[936,1361,42,44,"leaf"],[996,1191,38,53,"leaf"],[562,1195,28,44,"leaf"]]){let L=f>1411?-45:f>1338?-23:-6;ie(o,f,v,L,w,A)}for(let o=0;o<62;o++){let f=530+n()*490,v=1477+n()*24,w=8+n()*14;te([[f,-45,v],[f,-45+w,v+1]],0.21,4739363,"leaf");for(let A=0;A<4;A++)T(f+n()*3,-45+w+n()*3,v+n()*3,1.2,1.6,1.3,[15848824,14051912,11770585,9782374][o%4])}for(let o of[1175,322])Ue(o,-217,255,-92),ie(o,-245,60,-91,77,"leaf");ie(307,-58,51,-91,130,"yew"),m(-110,51,759,400,335,1400,12546891,"masonry"),m(-110,218,759,420,9,1420,11643295);for(let o=128;o<1457;o+=87)for(let f of[41,146])m(92,f,o,6,68,42,7492164),m(96,f,o,4,62,38,a),m(99,f,o,2,57,33,5398890),m(100,f+15,o,2,1.8,33,a),m(100,f-32,o,9,3,45,u);for(let o of[105,240,406,610,870,1168])ie(1253,o,60,gt(o),94,"leaf");for(let o of[210,775,1156])be(1410,-74,o,316,148,6321206,!0);for(let o of[120,1370])C(o,102,1558,2,345,6908259,3),m(o,275,1565,7,4,23,4736834);for(let o of[-1,1]){let f=o===1?1013:516;te([[f,140,1092],[f,140,1087],[f-o*7,138,1084],[f-o*7,121,1084],[f-o*11,113,1084],[f-o*11,4,1084]],1.54,13092286,"tin"),te([[f,144,1092],[o===1?899:634,267,1005]],2.6,9864314,"tin")}m(766,118,1088,13,16,6,u);for(let o of[632,897])for(let f=0;f<27;f++)m(o-50+f*3.94,81,1091,2.85,71,0.22,16116697,"",0,1.46);for(let o of[1338,1411,1510])for(let f=0;f<16;f++){let v=o===1338?-5:o===1411?-21:-41;m(524+f*34.7,v+3,o,34.4,2.4,10.5,11049348,"tin",0.25)}D(842,155,1228,285,-52.9,p,"path",45),D(871,285,1228,493,-52.9,p,"path",45);for(let o=0;o<5;o++){let f=-53-7.6*o;m(1022,(f-93)/2,148.4-13.2*o,80,f+93,13.2,11774362,"stonewall")}for(let[o,f]of[[842,982],[1062,1228]])m((o+f)/2,-73,155,f-o,43,6,p,"stonewall"),m((o+f)/2,-51,155,f-o,3,8,11838348,"path");m(842,-73,218,7,43,126,p,"stonewall");for(let o of[225,314,406])for(let f of[1116,1151]){ct(f,-52.65,o,32,54,14,9007196),V(f,o,32,54,-53,14),m(f,-42,o,30,6,51,p,"soil");for(let v=0;v<4;v++)pt(f-10+n()*19,-39,o-17+n()*33,7,6,8,7370296,19,6)}C(943,-34,350,2.8,38,c),x(new Ct(33,32,2,46),943,-15,350,p,"darkwood");for(let o of[0,E,Q,q]){let[f,v]=R(943,350,o,41);ot(f,-52.8,v,o+Q,S,!1),V(f,v,22,22,-53,43)}V(943,350,61,61,-53,51),Ue(1063,-222,246,-92);for(let[o,f,v,w]of[[1126,-218,48,43],[806,-288,39,32],[575,-263,35,34],[442,-246,56,32],[301,-177,38,65],[1104,-60,38,33]])ie(o,f,v,-92,w,"leaf");for(let o=0;o<54;o++){let f=o*2.39,v=64+n()*24,w=643+v*Math.sin(f),A=-211+0.72*v*Math.cos(f);T(w,-89+n()*4,A,7+n()*12,6+n()*7,8+n()*8,11512995,"stonewall")}T(643,-91,-211,62,4.1,43,6314055,"soil");for(let o=0;o<9;o++)rt(599+n()*78,-223+n()*33,-94,16+n()*20);be(604,-91,-222,163,63,10529107,!0);{D(895,-118,1020,-43,-91,p,"path",3);for(let F of[421,969]){if(F===421)D(F-7,-85,F+7,-71,-91,p,"path",3);V(F,-78,2.5,2.5,-91,107),te([[F,-91,-78],[F,16,-78]],1.17,3429193,"steel"),te([[F,16,-104],[F,16,-52]],0.94,3429193,"steel");for(let N of[-1,1])te([[F,6,-78],[F,16,-78+N*11]],0.55,3429193,"steel");for(let N of[-89.6,5,14.6])C(F,N,-78,1.47,1.8,c)}for(let F=-1;F<=1;F++){let N=-78+24*F;for(let J of[421,969])x(new Ht(1.08,0.26,6,16),J,16,N,c,"steel");te([[421,16,N],[695,11.5-F*0.55,N],[969,16,N]],0.14,5993054,"steel",!0)}}{let z=function(U,Z,se,ne){C(U,f+se*0.45,Z,ne*0.09,se*0.9,6635819);for(let ae=0;ae<8;ae++){let re=ne*(1-0.106*ae);x(new Jt(1,12,10).scale(re*0.89,se*0.144,re*0.9),U,f+se*(0.15+ae*0.106),Z,14348694,"yew"),pt(U,f+se*(0.15+ae*0.106),Z,re,se*0.14,re,ae>4?11054137:7570477,94,5,"leaves",!0)}V(U,Z,ne*1.25,ne*1.25,f,se)},O=function(U,Z,se,ne,ae,re){let de=[],b=[];for(let B=0;B<re;B++){let G=2.4*B,H=0.15+0.83*B/re,le=Math.sqrt(1-H*H),ge=U+ne*le*Math.sin(G),Se=Z+ne*H,Ae=se+ne*le*Math.cos(G),Ce=dt(1.85*ne/Math.sqrt(re),0.57,1.82),ke=de.length/3;de.push(ge,Se,Ae);for(let Le=0;Le<10;Le++){let it=Le*0.6283+G,pe=(Le%2?0.57:1)*Ce,Re=Math.cos(it)*pe,je=Math.sin(it)*pe;de.push(ge+Math.cos(G)*Re+Math.sin(G)*H*je,Se+0.24*Ce-le*je,Ae-Math.sin(G)*Re+Math.cos(G)*H*je),b.push(ke,ke+1+(Le+1)%10,ke+1+Le)}}let I=new Nt;I.setAttribute("position",new ut(de,3)),I.setAttribute("uv",new ut(new Float32Array(de.length/3*2),2)),I.setIndex(b),I.computeVertexNormals(),x(I,0,0,0,ae)},o=t;t=28117;let f=-91.3,v=-0.42,w=Math.cos(v),A=Math.sin(v),L=(U,Z,se)=>[925+U*w+se*A,f+Z,-218-U*A+se*w],F=(U,Z,se,ne,ae,re,de=14585221,b="boards",I=0)=>m(...L(U,Z,se),ne,ae,re,de,b,I,v),N=(U,Z,se,ne=c,ae="steel")=>te([L(...U),L(...Z)],se,ne,ae),J=[15634312,14845050,15043206,14322052,15239547],W=13795696;F(0,1.4,-39,130,4,81,p,"stonewall"),F(0,3.7,-39,128,2,78,9785923);for(let U=0;U<13;U++){let Z=8+U*7,se=J[U%5];for(let ne of[-1,1])F(ne*63,Z,-39,2,6.84,78,se);F(0,Z,-78,126,6.84,2,se);for(let[ne,ae]of[[-64,-45],[-9,9],[55,64]])F((ne+ae)/2,Z,0,ae-ne,6.8,2,se);if(U<6||U>=11)F(32,Z,0,46,6.8,2,se);if(U===12)F(-27,Z,0,36,6.8,2,se)}for(let U of[-1,1])for(let Z of[0,-78])F(U*63,50,Z,3.3,92,3.7,W);for(let U of[0,-78]){ze([L(-64,95,U),L(64,95,U),L(-13,120,U)],W,"boards");for(let Z=0;Z<4;Z++){let se=97.8+Z*6,ne=-64+(se-95)*51/25,ae=64-(se-95)*77/25;F((ne+ae)/2,se,U,Math.max(1,ae-ne),5.82,1.46,J[(Z+3)%5])}}for(let[U,Z]of[[-69,93],[69,93.5]]){let se=Math.atan((120-Z)/(-13-U)),ne=Math.hypot(13+U,Z-120);m(...L((U-13)/2,(Z+120)/2,-37),ne+1,2.4,98,4412745,"clay",0.4,v,0,se),m(...L((U-13)/2,(Z+120)/2-2.6,11.7),ne+0.6,5.6,2.8,W,"boards",0.36,v,0,se)}F(-13,120,12,3.3,12,3,W,"boards",0.48),N([-13,121,-86],[-13,121,12],1.2,4215112);for(let U=0;U<5;U++)F(-41.3+U*7.16,13,1,7.05,17,2,J[U]);for(let[U,Z,se,ne,ae,re]of[[-27,54,34,65,2,3],[32,64,46,35,3,2]]){F(U,Z,1,se,ne,0.5,p,"oldglass");for(let de=0;de<=ae;de++)F(U-se/2+se*de/ae,Z,2.2,de===0||de===ae?3.5:1.42,ne+4,2.8,W);for(let de=0;de<=re;de++)F(U,Z-ne/2+ne*de/re,2.2,se,de===0||de===re?3.8:1.46,2.8,W);for(let de of[-1,1])F(U+de*(se/2+3),Z,1.8,2,ne+8,2.1,15634553);F(U,Z+ne/2+3,2.2,se+9,2.3,4.8,W)}for(let U=0;U<3;U++)F(-45,15+U*31,3.2,7,1,0.8,4537908,"steel");N([-10,43,3],[-10,43,6],0.6,xe),N([-10,43,6],[-10,54,6],0.77,xe),N([-10,54,6],[-10,54,3],0.6,xe),F(-7,58,4,9,2,0.7,c,"steel"),F(-5,55.8,5,2.6,3,1.5,11575428,"steel",0.3);for(let U of[41,62,82])F(33,U,-14,56,1,15,12237498);for(let U=0;U<10;U++){let[Z,se,ne]=L(10+U*5,42,-12);C(Z,se+6,ne,2.2,12,[3686973,2119250,11833440][U%3])}for(let U of[-29,-22,-16])N([U,5,-19],[U-11,80,-15],1,12496262,"boards");for(let U=-60;U<=60;U+=8)for(let Z=-74;Z<1;Z+=8){let[se,ne,ae]=L(U,0,Z);V(se,ae,9,9,f,96)}for(let U=0;U<2;U++)for(let Z=0;Z<6;Z++)F(-55+22*Z,-1,13+U*24,21.86,2.4,23.84,15261641,"path");for(let U of[9,23,38,54]){let[Z,se,ne]=L(U,0.16,11),ae=14+n()*10;_e(Z,se,ne,[[0,0],[4.6,0],[6.4,9],[7.1,9.15],[7.1,10.35],[6.1,10.35],[6,9.9],[0,9.9]],10571315,"clay"),C(Z,se+10,ne,6,0.3,3941657),C(Z,se+16,ne,0.51,12,5914156),pt(Z,se+ae*0.55+10,ne,6.4,ae*0.59,6.4,5401383,163,4.25),V(Z,ne,12,12,f,ae+10)}let k=802,ee=-237;C(k,-34,ee,1.12,116,c),V(k,ee,8,8,f,114);for(let U=0;U<4;U++){let Z=U*E,se=(ne,ae)=>[k+Math.cos(Z)*ne,f+ae,ee+Math.sin(Z)*ne];te([[0,85],[6,96],[15,94],[21,81],[20,71],[24,69],[26,72],[24,74]].map((ne)=>se(...ne)),0.44,3420977,"steel",!0),te([[0,83],[6,88],[11,85],[10,80],[7,80],[7,82]].map((ne)=>se(...ne)),0.38);for(let ne=0;ne<3;ne++){let[ae,re,de]=se(18+ne*2,100-ne*7);pt(ae,re,de,6.4,7,6.4,7504960,34,4),O(ae,re,de,4.3,ne%2?16242118:16774369,17)}}_e(k,1,ee,[[0,0],[7,1],[14,8],[17,14],[0,14]],5391160,"clay"),pt(k,12,ee,24,12,23,8360522,360,6.5);for(let U=0;U<17;U++)O(k+Math.cos(U*2.4)*U*1.24,20-U*0.38,ee+Math.sin(U*2.4)*U*1.2,4.5,U%4?16775910:15244727,18);z(712,-233,128,18),z(748,-184,52,9),z(1073,-50,136,20);for(let[U,Z,se,ne,ae]of[[753,-229,45,37,63],[801,-236,34,35,58],[843,-243,21,34,39],[671,-174,38,24,23],[718,-179,33,24,22],[810,-200,32,34,33],[889,-52,19,8,17],[641,-133,23,15,19]]){T(U,f-0.42,Z,se+6,2,ne+5,p,"soil"),pt(U,f+0.44*ae,Z,se,ae*0.55,ne,4743721,Math.round(8*se),6.15);for(let re=0;re<24;re++){let de=re*2.4,b=0.9*Math.sqrt((re+1)/25),I=U+se*b*Math.sin(de),B=f+ae*(0.95-b*0.27),G=Z+ne*b*Math.cos(de),H=U===810?7635682:U===671?15016535:U===801?16335441:U===718?16332864:U===889?15826351:9860792;if(re%4===0)H=U===810?11968231:U===718?16015663:16759255;if(U!==753||re%3===0)O(I,B,G,U===810?4.28:3.25,H,U===810?29:15)}}{let ae=function(){return Array.from({length:96},(b,I)=>{let{x:B,z:G}=se(I/96);return new Pe(B,-G)})},re=function(b,I,B,G,H,le,ge,Se){let Ae=new Ct(1,1,1,7,1),Ce=Ae.attributes.position;for(let ke=0;ke<Ce.count;ke++){let Le=Ce.getX(ke),it=Ce.getZ(ke),pe=Ce.getY(ke),Re=1+0.098*Math.sin(6*Le+7*it+b)+0.035*Math.cos(19*it+B);Ce.setXYZ(ke,G*Re*Le,pe*H+0.23*Math.sin(7*Le+it+B),le*Re*it)}Ae.computeVertexNormals(),x(Ae,b,I,B,Se,"clay",ge)},U=12102286,Z=new pn([[456,-166],[467,-178],[478,-180],[484,-173],[488,-164],[500,-162],[516,-167],[530,-161],[536,-151],[534,-137],[525,-127],[505,-121],[486,-125],[478,-139],[468,-146],[457,-151]].map(([b,I])=>new j(b,0,I)),!0),se=(b)=>Z.getPointAt((1+b)%1),ne=new mn(ae());x(new gi(ne),0,f+1.03,0,1315336,"screen",0,-E),e=new gi(ne).translate(-499,-150,0);for(let b=0;b<33;b++){let I=b/33,{x:B,z:G}=se(I),H=Z.getTangentAt(I),le=Math.atan2(-H.z,H.x),ge=3+n()*2.7;if(re(B,f+1.7,G,5.45,ge,3.1+n()*1.54,le,b%3===1?11707013:12628624),b%3===1)re(B-0.5,f+1.8+ge*0.5,G,3.53,0.46,1.82,le,6709804);V(B,G,6,6,f,7)}V(472,-163,26,24,f,7),V(505,-143,49,31,f,7);for(let b=0;b<3;b++){let I=[500,515,474][b],B=[-148,-141,-158][b],G=[0.58,1.94,2.4][b],H=b===1?11556390:9851951;x(new Jt(1,11,6).scale(0.95,0.044,3.45),I,f+1.13,B,H,"",G);let le=(ge,Se)=>[I+Math.sin(G)*ge+Math.cos(G)*Se,f+1.14,B+Math.cos(G)*ge-Math.sin(G)*Se];ze([le(-2.7,0),le(-5.1,1.22),le(-4.5,0),le(-5.1,-1.2)],H,"")}for(let b=0;b<23;b++){let I=0.381+b*0.0176,{x:B,z:G}=se(I),H=Z.getTangentAt(I),le=B+H.z*5.1,ge=G-H.x*5.1,Se=f+7.1+n()*2;T(le,Se-3.2,ge,9,6.1,8.6,9081673,"leaf"),pt(le,Se,ge,9.25,6.4,8.6,b%2?5530936:6910787,132,3.65,"leaves",!0),V(le,ge,12,11,f,15)}for(let[b,I,B,G,H]of[[464,-100,18,14,-0.2],[488,-99,17,13,0.72],[513,-99,16,13,0.4],[536,-108,16,14,0.64],[548,-125,15,13,0.97],[553,-143,14,12,0.54],[552,-161,11,14,-0.15],[549,-181,11,11,0.32],[538,-195,13,9,0.56]]){re(b,f-0.38,I,B,2.38,G,H,n()<0.35?9602408:11838601);for(let le=0;le<4;le++)re(b+B*(n()-0.5),f+0.91,I+G*(n()-0.5),1.9+n()*3,0.42,2,0.38,6713395)}{re(534,f+1.2,-181,10.6,7.2,9.4,0.43,8552020),re(534,f+4.87,-181,8.2,1,7,0.2,8094004),_e(534,f+5,-181,[[0,0],[4,0],[4,0.9],[3,1.4],[3,2],[0,2]],11119006,"clay");for(let H=0;H<3;H++){let le=H===1?-1:1,ge=f+7+H*8.7,Se=(Ce,ke,Le)=>[534+Ce*le,ge+ke,-181+Le],Ae=(Ce,ke,Le,it,pe,Re,je=13026746)=>T(...Se(Ce,ke,Le),it,pe,Re,je,"clay");Ae(0.15,3.45,0,2.53,3.6,2.1),Ae(-1.17,7.53,0.4,2.12,2.23,2.1),Ae(-1.17,7.4,2.41,0.33,0.4,0.4);for(let Ce=0;Ce<8;Ce++)Ae(-1.17+1.73*Math.sin(0.79*Ce),8.6+0.37*Math.cos(Ce),0.32+1.61*Math.cos(0.79*Ce),0.74,0.83,0.7,11119006);for(let Ce of[-1,1])Ae(Ce*1.7,1.13,1.46,1.3,1.24,1.37),te([Se(Ce*1.48,5.6,0.3),Se(Ce*3.2,4.3,1),Se(Ce*2.47,2.35,2)],0.72,13026746,"clay",!0),Ae(Ce*2.47,2.35,2,0.8,0.8,0.84),x(new Jt(1,9,6).scale(1.23,2.84,0.8),...Se(Ce*2.63,5.27,-1.34),11119006,"clay",0,0.1,-Ce*le*0.44)}V(534,-181,14,12,f,34)}let de=7295543;for(let[b,I,B,G]of[[482,-199,68,46],[413,-105,64,46]]){te([[b,f,I],[b+1,f+19,I],[b-3,f+B*0.63,I-2],[b,f+B*0.89,I+4]],2.8,de,"boards",!0);for(let H=0;H<31;H++){let le=H*2.4,ge=G*(0.37+n()*0.63),Se=Math.sin(le),Ae=Math.cos(le),Ce=(it,pe)=>[b+Se*it*ge,f+B*pe,I+Ae*it*ge],ke=Ce(0.7,0.84-ge*0.001),Le=Ce(1,0.79-ge*0.0034);te([Ce(0,0.44+n()*0.24),Ce(0.34,0.78-ge*0.002),ke,Le],0.45,de,"boards",!0);for(let it=0;it<5;it++){let pe=[Le[0]+n()*15-7.5,Le[1]-n()*19,Le[2]+n()*14-7];if(te([ke,Le,pe],0.18,it%2?9007935:10193496,"clay"),it%2===0)pt(pe[0],pe[1],pe[2],7.6,9,9,11840606,34,5.3)}}V(b,I,6,6,f,B)}for(let b=0;b<8;b++){let I=b*2.4,B=535+Math.sin(I)*20,G=-218+Math.cos(I)*13,H=102+n()*55;te([[535,f,-218],[B*0.4+321,f+25,G],[B,f+H*0.58,G],[B+6,f+H,G-3]],b%3?1.48:2.97,de,"boards");for(let le=0;le<6;le++){let ge=f+H*(0.48+le*0.055),Se=B+n()*60-30,Ae=G+n()*39-19;te([[B,ge,G],[Se,ge+13,Ae],[Se+5,ge+39,Ae+4]],0.86,9729881,"boards"),te([[Se,ge+13,Ae],[Se-8,ge+20,Ae-4],[Se-12,ge+30,Ae-7]],0.39,10979424,"clay")}}V(535,-218,10,10,f,99);for(let[b,I,B,G,H]of[[419,-193,23,86,7833388],[399,-246,33,125,3229988],[576,-207,26,54,4744750],[575,-174,23,38,5271338],[420,-149,22,31,5006646]])T(b,f+G*0.5,I,B*0.93,G*0.58,B,8296526,"leaf"),pt(b,f+G*0.52,I,B+1.5,G*0.62,B+1.5,H,365,7.4,"leaves",!0),V(b,I,B*1.37,B*1.37,f,G);te([[432,f+0.1,-227],[449,f+1,-203],[469,f+1.1,-200],[483,f+5,-198],[495,f+0.2,-202],[527,f+0.2,-236]],0.61,4416908,"clay",!0);for(let b=0;b<27;b++){let I=446+n()*72,B=-230+n()*34,G=4+n()*13;T(I,f+0.26,B,13,1.5,11,p,"soil"),pt(I,f+G*0.35,B,13,G*0.68,14,b%2?5338422:4543531,106,5.2,"leaves",!0)}}{m(992,-16,-813,680,162,196,13024944,"clay"),ze([[646,65,-709],[1338,65,-709],[1338,130,-809],[646,130,-809]],5724004,"clay"),m(992,62,-708,219,43,8,14999509),ze([[882.5,83.5,-704],[1101.5,83.5,-704],[992,148,-704]],14999509,"");for(let ae of[-1,1]){te([[992+ae*114,82,-703],[992,150,-703]],2.14,5263707,"clay"),ze([[992+ae*114,82,-703],[992+ae*63,120,-810],[992,150,-810],[992,150,-703]],5461343,"clay");for(let re=0;re<3;re++)m(992+ae*(130+69*re),43,-714,32,39,2,3754072)}m(992,97,-702,92,33,3,5711204,"clay");let se={p:["1110","1001","1110","1000","1000"],r:["101","110","100","100","100"],e:["010","101","111","100","011"],m:["11110","10101","10101","10101","10101"],i:["1","0","1","1","1"],t:["010","111","010","010","011"],a:["010","001","111","101","111"],v:["101","101","101","101","010"],l:["1","1","1","1","1"],n:["110","101","101","101","101"]," ":["00","00","00","00","00"]};for(let[ae,re]of[["premier",107],["travel inn",95]]){let de=951;for(let b of ae){let I=se[b];for(let B=0;B<5;B++)for(let G of I[B].matchAll(/1+/g)){let H=G[0].length;m(de+(G.index+H*0.5)*1.8,re-1.91*B,-700.16,H*1.8,1.95,0.77,a)}de+=(I[0].length+1)*1.8}}let ne=new mn;ne.absarc(0,0,9,2.47,6.95),ne.absarc(-3.85,1.5,7.6,0.62,-2.33,!0),ne.closePath(),x(new gi(ne,18),1023,97,-700,a),T(1017,100,-700,1.78,1.9,0.74,16767366)}for(let U=238;U<1223;U+=31)m(U,23,-335,30.84,2.5,8.4,14800570,"stonewall",0.27);t=o}{let o=t;t=240318;for(let z of[-1,1]){let O=z===1?1930:1600;for(let k=-950;k<2800;k+=46){let ee=163+Math.floor(n()*26);m(k,-72.34,O+z*3.55,45.72,5.25,8.6,ee*65793,"asphalt")}for(let k of z===1?[329,1460]:[496,1001]){let ee=O-z*12;m(k,-73.9,ee,27,0.44,20,3092527,"asphalt"),m(k,-73.56,ee,24,0.31,17.5,1908253);for(let U of[-1,1])m(k,-73.33,ee+8.4*U,24,0.64,1.56,5853257,"steel"),m(k+11.5*U,-73.33,ee,1.36,0.64,16,5853257,"steel");for(let U=-4;U<=4;U++)m(k+2.4*U,-73.35,ee,1.19,0.52,16,5722698,"steel");m(k,-73.34,ee,22,0.53,1.36,5460041,"steel")}}for(let z=-919;z<2770;z+=69){let O=25+n()*1.6,k=2.62+n()*0.53;ze([[z,-73.81,1817],[z,-73.81,1817+k],[z+O,-73.81,1817+k-0.17],[z+O+0.11,-73.81,1816.92]],n()<0.28?13618621:15328727,"asphalt")}let f=10067873;for(let[z,O]of[[-867,310],[250,300],[1576,307]]){x(new Ct(1.94,4.11,O+70,12,12),z,(O-70)/2,1957,f,"steel"),x(new Ct(4.62,5.65,8,12),z,-66,1957,6909550,"steel"),m(z,-33,1953.1,4.61,26,0.51,7831423,"steel",0.25);for(let ee of[-44,-22])m(z,ee,1952.77,0.9,0.9,0.36,5264474,"steel");te([[z,O-5,1957],[z,O,1957],[z,O+2,1946],[z,O+2,1935]],1.59,f,"steel"),m(z,O+2,1924,10,3.05,25,5857639,"steel",1.37),m(z,O+0.44,1921,8.56,0.67,16,14804962,"ceramic",0.3),m(z,O+3.6,1921,7.62,1.26,15,7371138,"steel",0.6)}{te([[568,-70,1951],[568,83,1951]],1.65,f,"steel");for(let ee of[37,53,68,78])m(568,ee,1949.2,10,1.1,1.36,9673371,"steel"),x(new Ct(1.98,1.98,1.2,12),568,ee,1951,7634560,"steel");let k=(ee,U,Z,se,ne)=>{let ae=ee/2,re=ee*0.866,de=ee*0.068,b=new mn;b.moveTo(-ae+de,0),b.lineTo(ae-de,0),b.quadraticCurveTo(ae,0,ae-de*0.5,de*0.866),b.lineTo(0.5*de,re-0.866*de),b.quadraticCurveTo(0,re,-0.5*de,re-0.866*de),b.lineTo(-ae+0.5*de,de*0.866),b.quadraticCurveTo(-ae,0,-ae+de,0);let I=ne?new Un(b,{depth:ne,bevelEnabled:!1,curveSegments:5}):new gi(b,5);x(I,568,U,1951-Z,se,"",Q)};k(53.8,60.6,2.37,13882574,0.58),k(52.9,60.9,3.03,12521759,0),k(39.2,64.84,3.14,16777215,0),M(568,74.3,1947.75,17,17,Q,"elderlySign"),m(568,44.2,1948.18,40.95,28.5,0.86,7698803,"steel",0.37),M(568,44.2,1947.65,40.6,28,Q,"elderlyPlate")}D(-984,2007,2800,2350,-69.77,p,"grass",26);let v=-952,w=14,A=268,L=(z)=>143+10*Math.sin(0.011*z)+6*Math.sin(0.043*z)+5*Math.sin(0.083*z),F=(z)=>2054+4.5*Math.sin(0.017*z)+2.9*Math.sin(0.052*z),N=[[0,4],[0.19,-1],[0.51,-5],[0.81,0],[0.94,10],[1,27],[0.99,56],[0.84,76],[0.38,83],[0,80]],J=new Bt(1,1,A,N.length-1),W=J.attributes.position;for(let z=0;z<=A;z++)for(let O=0;O<N.length;O++){let k=v+w*z,[ee,U]=N[O],Z=L(k);W.setXYZ(z+O*(A+1),k+6*(n()-0.5),-72+Z*ee+n()*5-3,F(k)+U+n()*8-4)}J.computeVertexNormals(),x(J,0,0,0,12772289,"leaf");for(let z=v;z<v+w*A;z+=31){let O=z>0&&z<1570,k=L(z),ee=F(z),U=[4479793,3560752,5007156,3559996][Math.floor(n()*4)];if(pt(z,k*0.46-70,ee-2,28,k*0.56,11,U,O?76:17,O?25:36),pt(z,k-78,ee+19,26,17,21,n()>0.6?6651961:4876856,O?31:10,25),O)pt(z,-65,ee-12,25,7,8,8161857,11,10)}for(let[z,O,k,ee,U]of[[-685,2250,392,213,4679476],[-291,2219,343,172,6913858],[12,2194,470,219,4679473],[348,2270,333,179,7899454],[546,2223,396,206,5140787],[829,2158,477,198,5470768],[1130,2233,365,186,7111735],[1341,2185,429,210,4351283],[1638,2291,369,210,7373110],[2010,2244,420,213,5337141],[2390,2190,347,220,6058294]])if(be(z,-70,O,k,ee,U,!0),z>=0&&z<=1400)for(let Z=0;Z<5;Z++){let se=Z*2.4;pt(z+Math.sin(se)*ee*0.62,k*(0.7+0.12*n())-70,O+Math.cos(se)*ee*0.65,ee*0.48,k*0.194,ee*0.55,U,53,58)}t=o}{let w=function(A,L,F,N,J,W){let z=W===1,O=W===2,ee=(pe,Re,je)=>pe+(Re-pe)*je,U=(pe,Re)=>Array.from({length:pe+1},(je,Xe)=>Re(Xe/pe)),Z=([pe,Re,je])=>[A+pe*L,-74+Re*F,1874+je*N],se=(pe,Re,je,Xe,ve,He,st,ht="ceramic",mt=0)=>{let Mt=mt>0.55?new Bn(Xe,ve,He,1,mt):new dn(Xe,ve,He);x(Mt.scale(L,F,N),...Z([pe,Re,je]),st,ht)};function ne(pe,Re,je,Xe="ceramic"){let ve=new pn(pe.map((He)=>new j(...Z(He))));x(new Nn(ve,Math.max(4,pe.length*2),Re,5),0,0,0,je,Xe)}function ae(pe,Re,je,Xe="ceramic"){let ve=pe[0].length,He=new Bt(1,1,ve-1,pe.length-1),st=He.attributes.position;pe.flat().forEach((Mt,bt)=>st.setXYZ(bt,...Z(Mt))),He.computeVertexNormals();let ht=He.attributes.normal,mt=0;for(let Mt=0;Mt<ht.count;Mt++)mt+=je[0]*ht.getX(Mt)+je[1]*ht.getY(Mt)+je[2]*ht.getZ(Mt);if(mt<0){let Mt=He.index.array;for(let bt=0;bt<Mt.length;bt+=3){let Tt=Mt[bt+1];Mt[bt+1]=Mt[bt+2],Mt[bt+2]=Tt}He.computeVertexNormals()}x(He,0,0,0,Re,Xe)}let re=(pe)=>44.4+0.035*pe-5.3*Math.pow(Math.max(0,(-pe-70)/36),2),de=(pe)=>42.6-1.1*(pe/105)**2-11*Math.pow(Math.max(0,(Math.abs(pe)-87)/19),2.6),b=[-65,66],I=15.3*L/F,B=I+2.4,G=[[-106,10],[-104,9],[-100,8],[-95,8],[-89,8]];for(let pe of b)if(G.push([pe-18.1,7.5],...U(16,(Re)=>[pe-17.6*Math.cos(Re*Q),I+B*Math.sin(Re*Q)]),[pe+18.1,7.5]),pe<0)for(let Re=-42;Re<=42;Re+=7)G.push([Re,7.5]);G.push([89,8],[95,8],[100,8],[104,9],[106,11]);let H=(pe,Re,je)=>[pe,Re,je*(de(pe)+0.64*Math.sin((Re-11)*0.12)-1.45*Math.max(0,1-(Re-7)/6))];for(let pe of[-1,1]){ae(G.map(([Re,je])=>[0,0.15,0.42,0.7,0.88,1].map((Xe)=>H(Re,ee(je,re(Re),Xe),pe))),J,[0,0,pe]);for(let Re of b){let je=U(18,(He)=>H(Re-17.6*Math.cos(He*Q),I+B*Math.sin(He*Q),pe));ae(je.map(([He,st,ht])=>[[He,st,ht],[He,st,ht-pe*11]]),2368553,[0,-1,0],""),ne([[Re-18,8,pe*41],...je,[Re+18,8,pe*41]],z?1.17:0.62,z?2368553:J);let Xe=(He,st,ht="")=>{let mt=new Pn(He.map(([Mt,bt])=>new Pe(Mt,bt)),28);mt.rotateX(pe*E),mt.scale(L,L,N),x(mt,...Z([Re,I,pe*36.5]),st,ht)};Xe([[9.3,4.5],[10.2,5.1],[13.4,4.9],[14.9,4.3],[15.3,3.4],[15.3,-3.6],[14,-4.5],[9.3,-4.5],[9.3,4.5]].reverse(),2368553),Xe([[0,3.5],[9.55,3.5],[9.55,4.8],[10,5.1],[10.4,4.55],[10.4,2.7]].reverse(),4539976,"steel"),Xe([[9.13,4.2],[9.23,5.04],[9.97,5.14],[10.1,4.48]].reverse(),p,"chrome"),Xe([[0,5.35],[2.43,5.31],[2.94,4.1]].reverse(),13816012,"ceramic");let ve=z?5:O?6:8;for(let He=0;He<ve;He++){let st=He*2*Q/ve,ht=(mt,Mt,bt)=>[Re+mt*Math.sin(st+Mt),I+L/F*mt*Math.cos(st+Mt),pe*(36.5+bt)];ae([[ht(2.13,-0.29,5.1),ht(2.13,0.29,5.1)],[ht(6.3,-0.18,4.73),ht(6.3,0.094,4.73)],[ht(9.55,-0.18,4.93),ht(9.55,0.065,4.93)]],14408149,[0,0,pe])}}se(0,8.4,41.19*pe,94,2.74,2,z?2368553:J,"ceramic",0.82);for(let[Re,je]of[[-46,-44],[10,9],[68,44]]){let Xe=U(7,(ve)=>{let[He,st,ht]=H(ee(je,Re,ve),ee(10,re(Re),ve),pe);return[He,st,ht+pe*0.26]});ne(Xe,0.185,3947580)}for(let Re of[0,56]){let je=re(Re)-4.45;se(Re,je,pe*42.43,7.1,1.89,1.66,4605515,"",0.86),se(Re,je+0.4,pe*43.23,7.54,1.23,1.56,J,"ceramic",0.58)}}for(let pe of[-1,1]){let Re=pe*106;ae(U(12,(je)=>[[Re,10,ee(-de(Re),de(Re),je)],it(Re,2*je-1,re(Re),H(Re,re(Re),1)[2])]),J,[pe,0,0]),se(pe*105,12,0,3.7,7,58,2040873,"",1.45),se(pe*106.46,21,0,1.06,6.02,26.5,2040873,"",0.4),se(pe*107,21,0,0.66,4.96,24.3,pe===1?14001216:14803934,"",0.25);for(let je of[-1,1]){let Xe=U(8,(ve)=>{let He=pe*(106-18*ve),st=je*(de(He)-7*Math.pow(1-ve,3)+0.57),ht=re(He)-(pe===1?5.7:4);return[[He,ht-3.6*(1-0.65*ve),st],[He,ht+1.6*(1-ve),st]]});ae(Xe,pe===1?12196125:12570841,[pe*0.51,0,je]),ne(Xe.map(([ve,He])=>[ve[0]+pe*0.19,ee(ve[1],He[1],0.64),ve[2]+je*0.18]),0.53,pe===1?15956305:15726059)}}se(-106.13,29,0,1.24,8.5,42,2040873,"",0.53);for(let pe=0;pe<3;pe++)se(-106.9,26.6+2.42*pe,0,0.49,0.48,39,12040892,"steel");let le=-54,ge=94,Se=z?-22:-15,Ae=z?74:O?77:67,Ce=z?69:68,ke=(pe)=>Ce-2.3*Math.pow((pe-24)/52,2),Le=(pe,Re,je,Xe=0)=>{let ve=ee(ee(le,Se,Re),ee(ge,Ae,Re),pe);return[ve,ee(re(ve),ke(ve),Re),je*(ee(de(ve)+0.64*Math.sin((re(ve)-11)*0.12),32.2,Re)+1.14*Math.sin(Q*Re)+Xe)]};for(let pe of[-1,1]){ae(U(6,(Re)=>U(14,(je)=>Le(je,Re,pe))),J,[0,0,pe]);for(let[Re,je]of[[0.036,0.448],[0.476,0.845],[0.862,0.964]]){let Xe=U(5,(ve)=>U(6,(He)=>Le(ee(Re,je,He),0.072+0.818*ve,pe,0.38)));ae(Xe,3162961,[0,0,pe]),ae(Xe.map((ve)=>ve.map(([He,st,ht])=>[He,st,ht+pe*0.18])),p,[0,0,pe],"glass");for(let ve of[Xe[0],Xe[5],Xe.map((He)=>He[0]),Xe.map((He)=>He[6])])ne(ve,0.52,2040873)}if(ne(U(14,(Re)=>Le(Re,0.043,pe,0.55)),0.37,p,"chrome"),ne([[-39,46,40*pe],[-41,47,46*pe],[-40,49,48*pe]],0.9,2040873),se(-40,50,48*pe,5.7,4.45,8.36,J,"ceramic",2.12),se(-37.3,50,48*pe,0.45,3.25,6.3,9872561,"chrome",0.21),z)ne([[-18,66,28*pe],[0,70,28*pe],[56,69.4,28*pe],[71,66,28*pe]],0.85,2040873)}function it(pe,Re,je,Xe){return[pe,je+3.3*(1-Re*Re),Xe*Re]}for(let pe of[-1,1]){let Re=pe===-1?le:ge;ae(U(12,(Xe)=>U(12,(ve)=>{let He=ee(pe*106,Re,Xe);return it(He,2*ve-1,re(He),H(He,re(He),1)[2])})),J,[0,1,0]);let je=(Xe,ve,He)=>{let[st,ht,mt]=Le(pe<0?0:1,ve,1);return it(st+pe*He,Xe,ht+He,mt)};ae(U(6,(Xe)=>U(12,(ve)=>je(2*ve-1,Xe,0))),J,[pe,1,0]),ae(U(6,(Xe)=>U(12,(ve)=>je((2*ve-1)*0.953,0.046+0.91*Xe,0.43))),4215648,[pe,1,0]),ae(U(6,(Xe)=>U(12,(ve)=>je((2*ve-1)*0.953,0.046+0.91*Xe,0.6))),p,[pe,1,0],"glass"),ne(U(12,(Xe)=>je((2*Xe-1)*0.957,0.046,0.59)),0.52,2040873)}ae(U(12,(pe)=>U(12,(Re)=>{let je=ee(Se,Ae,pe);return it(je,2*Re-1,ke(je),32.2)})),J,[0,1,0]),se(Ae+2,ke(Ae)+1.4,0,8,2.71,61,J,"ceramic",1.3),se(Ae+6,ke(Ae)+1.4,0,0.5,1.05,21,11608606),se(0,8,0,191,3,61,2368553),V(A,1874,211*L,85*N,-74,72*F)},o=2368553,f=2040873,v=3162961;w(861,1,1,1,12699338,0),w(1134,1.04,1.12,1.045,6906462,1),w(1435,0.918,0.985,0.963,15855336,2)}let Te=[];for(let[o,f]of Object.entries(i)){let v={},w=["plain","render","foliage","glass","roof","carpet"].includes(o)?185:360;for(let A of f){A.computeBoundingBox();let L=A.boundingBox.getCenter(new j),F=[Math.floor((L.x-532)/w),Math.floor((L.y+4)/141),Math.floor((L.z-285)/w)].join(".");(v[F]??=[]).push(A)}for(let A of Object.values(v))Te.push([o,fr(A)])}return{batches:Te,walls:s,blocks:r,pondSurface:e}}var Xl=321,Pt=()=>(Xl=Math.imul(Xl,1664525)+1013904223>>>0)/4294967296;function d0(e){let t=new Eo(e);return t.colorSpace=el,t.wrapS=t.wrapT=zi,t.anisotropy=4,t}var Wo={};function ql(){let t=new Uint8Array(4194304),n=new Float32Array(1048576);for(let r=0;r<n.length;r++)n[r]=Pt();function i(r,a,l){let h=r|0,c=a|0,u=r-h,d=a-c;u=u*u*(3-2*u),d=d*d*(3-2*d);let g=h%l,p=(h+1)%l,y=c%l*1024,S=(c+1)%l*1024;return((1-u)*n[y+g]+u*n[y+p])*(1-d)+((1-u)*n[S+g]+u*n[S+p])*d}for(let r=0;r<1024;r++)for(let a=0;a<1024;a++){let l=(r*1024+a)*4,h=a/1024,c=r/1024,u=0,d=1;for(let y=4;y<=1024;y*=2)u+=i(h*y,c*y,y)*d,d*=0.66;t[l]=u*87,t[l+1]=Pt()*255;let g=0.009*Math.sin(c*6.283)+0.011*u+0.004*Math.sin(12.566*c+h*6.283),p=i((h+g+1)*170,c*6,170)*0.37+i((h+1+g*0.4)*490,c*15,490)*0.25+0.23*i((h+1+g)*19,c*2,19)+0.15*Pt();t[l+2]=p*255,t[l+3]=255}let s=new Xi(t,1024,1024);return s.wrapS=s.wrapT=zi,s.generateMipmaps=!0,s.minFilter=ja,s.magFilter=si,s.needsUpdate=!0,s}function Yl(e){if(Wo[e])return Wo[e];let t=document.createElement("canvas"),n=t.getContext("2d"),i=e.startsWith("paper")?384:e.startsWith("elderly")?512:768;t.width=t.height=i,n.scale(i/1024,i/1024);function s(c,u,d,g,p){n.fillStyle=p,n.fillRect(c,u,d,g)}function r(c,u,d,g,p,y=0){n.fillStyle=p,n.beginPath(),n.ellipse(c,u,d,g,y,0,Math.PI*2),n.fill()}function a(c,u,d,g,p,y=2){n.strokeStyle=p,n.lineWidth=y,n.beginPath(),n.moveTo(c,u),n.lineTo(d,g),n.stroke()}function l(c,u,d){for(let g=0;g<7;g++){let p=g*2.39;r(c+Math.cos(p)*d*1.24,u+Math.sin(p)*d*1.21,d*0.81,d*0.24,"#667859af",p+0.31)}for(let g=0;g<36;g++){let p=g*2.4,y=d*(1-g/36);r(c+Math.cos(p)*y,u+Math.sin(p)*y,d*0.48,d*0.22,["#973952","#ac4364","#e88b94","#ffc5b0"][g%4],p+1.29)}}if(["print","print2","snow","vase","sketch","art","books"].includes(e))if(s(0,0,1024,1024,"#ece8d8"),e=="books")for(let c=0;c<14;c++){let u=73*c;s(0,u,1024,69,["#415866","#b58549","#6c4026","#252831"][c%4]),s(100,u,5,70,"#e7c576"),s(926,u,5,70,"#e7c576")}else if(e=="vase"){for(let c=0;c<120;c++){let u=Pt()*700+150,d=Pt()*360+160;a(520,790,u,d,"#577042",3),l(u,d,18+Pt()*40)}r(506,788,166,208,"#91a6a4")}else{let c=e=="snow"?["#c4d2dd","#758293","#67788a","#a4a8b7","#ddd3c1"]:["#9cbecd","#6c8890","#42605d","#819268","#c7b987"];s(85,94,854,836,c[0]),n.save(),n.beginPath(),n.rect(85,94,854,836),n.clip();for(let u=0;u<4;u++)for(let d=70;d<945;d++){let g=420+u*116-105*Math.sin(d*0.006+u*0.57)-38*Math.cos(d*0.023+u)-Pt()*27;s(d,g,2,900,c[u+1])}for(let u=0;u<6000;u++)s(60+Pt()*880,590+Pt()*345,3+Pt()*54,1+Pt()*4,c[u%5]+"66");for(let u=0;u<65;u++){let d=Pt()*290+60,g=580+50*Pt(),p=80+Pt()*300;for(let y=0;y<55;y++)s(d-Pt()*y,g-p+p*y/54,Pt()*y*1.9,8,"#243b3388")}n.restore()}else if(e=="dial"||e=="clock"){s(0,0,1024,1024,"#26211a"),r(512,512,468,468,"#fbf2df"),n.font="78px Georgia",n.textAlign="center";for(let c=0;c<60;c++){let u=c*Math.PI/30,d=Math.sin(u),g=-Math.cos(u);if(a(512+d*418,512+g*418,512+d*450,512+g*450,"#443a2b",c%5?4:11),!(c%5))n.fillStyle="#372f28",n.fillText(c/5||12,512+d*355,535+g*355)}a(512,512,812,413,"#141515",23),a(512,512,401,308,"#141515",28)}else if(["paperMonth","paperGreen","paperOchre"].includes(e)){let c=e==="paperMonth",u=c?"#b0342d":e==="paperGreen"?"#447363":"#b16e25";s(0,0,1024,1024,e==="paperOchre"?"#edc37c":"#fff9e9"),s(0,0,1024,132,u),n.textAlign="center",n.fillStyle="#fffaf1",n.font="bold 80px Georgia, serif",n.fillText("January",512,94),n.font="bold 39px Arial, sans-serif";for(let d=0;d<7;d++)n.fillStyle=u,n.fillText(["MON","TUE","WED","THU","FRI","SAT","SUN"][d],98+d*138,191),a(30+d*138,213,30+d*138,977,"#49453890",3);a(996,213,996,977,"#49453890",3);for(let d=0;d<=5;d++)a(30,213+d*153,996,213+d*153,"#49453890",3);n.font="bold 55px Arial, sans-serif";for(let d=0;d<31;d++){let g=d+3,p=30+g%7*138,y=213+Math.floor(g/7)*153;if(c&&(d===0||d===25||d===27))s(p+3,y+3,132,147,"#44443b");if(n.fillStyle=c&&(d===0||d===25||d===27)?"#f5efe3":g%7===6?u:"#363934",n.fillText(d+1,p+69,y+79),d%4===1)a(p+24,y+114,p+96,y+114,u,5)}}else if(e==="paperNote"||e==="paperSlip"){let c=e==="paperNote";if(s(0,0,1024,1024,c?"#fffdf6":"#f7f2de"),!c)s(0,0,1024,196,"#659199"),s(46,53,616,31,"#e3eee6");for(let u=0;u<13;u++){let d=95+u*72;if(!c&&u<2)continue;if(a(33,d,980,d,"#bac7cc",3),u===5||u===11)continue;for(let g=0;g<1+u*17%4;g++){let p=61+g*218;n.beginPath(),n.moveTo(p,d-13);for(let y=0;y<14;y++){let S=y*2.1+g+u*3;n.quadraticCurveTo(p+10+y*14,d-33-18*Math.sin(S),p+14+y*14,d-14+7*Math.cos(S))}n.lineWidth=4.2,n.strokeStyle=u%4?"#444977a6":"#4f4f55b0",n.stroke()}}}else if(e==="paperFlower"){s(0,0,1024,1024,"#292323");for(let c=50;c>=0;c--){let u=c*2.4,d=58*Math.sqrt(c);r(512+Math.cos(u)*d,512+Math.sin(u)*d,105,51,c%2?"#d7a482":"#edcfb4",u+0.59)}r(512,512,79,87,"#8c5627")}else if(e==="elderlySign"){s(0,0,1024,1024,"#fff");let c="#111316";n.strokeStyle=n.fillStyle=c,n.lineCap="round",n.lineJoin="round";let u=(d,g)=>{n.lineWidth=g,n.stroke(new Path2D(d))};r(230,201,94,94,c),r(640,140,89,89,c),u("M351 535 L267 717 L217 926 M382 524 L420 719 L394 925",95),u("M361 285 Q456 369 435 545 L332 539 Q370 418 320 335",91),u("M352 325 L240 490 L135 520",68),u("M68 954 L90 560 Q94 493 149 525",30),u("M663 630 L624 775 L577 926 M792 645 L824 756 L813 924",86),n.fillStyle=c,n.fill(new Path2D("M623 278 Q697 204 768 275 Q844 366 845 498 L948 675 L580 675 L658 483 L634 423 L708 355 Z")),u("M675 305 L574 455 L449 424",67),u("M748 311 L813 443 L774 531",62)}else if(e==="elderlyPlate")s(0,0,1024,1024,"#fff"),n.scale(1,1.45),n.lineWidth=31,n.strokeStyle="#18191c",n.stroke(new Path2D("M69 33 H955 Q991 33 991 69 V637 Q991 673 955 673 H69 Q33 673 33 637 V69 Q33 33 69 33 Z")),n.font="bold 230px Arial, sans-serif",n.textAlign="center",n.fillStyle="#111214",n.fillText("Elderly",512,291,837),n.fillText("people",512,555,837);else if(e=="number")s(0,0,1024,1024,"#ece0c8"),n.font="bold 510px Georgia",n.fillStyle="#221907",n.fillText("101",90,679);else if(["mat","pillow","pillow2","quilt","rose","curtain","throw"].includes(e))if(s(0,0,1024,1024,e=="curtain"?"#646253":e=="throw"?"#c7939e":"#f1e8da"),e=="mat")for(let[c,u]of[[121,145],[812,846],[899,716],[811,148]])l(c,u,71);else for(let c=0;c<14;c++)l(120+Pt()*770,110+Pt()*790,e=="curtain"?22:25+Pt()*52);else if(e=="landing"||e=="rug"){s(0,0,1024,1024,e=="rug"?"#52716e":"#85857a");for(let c=0;c<4;c++)for(let u=0;u<4;u++){n.save(),n.translate(128+c*256,128+u*256),n.rotate(c%2?-1:1);for(let d=0;d<4;d++)n.rotate(Math.PI*0.5),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(15,35,67,48,67,18),n.bezierCurveTo(67,-2,32,14,54,23),n.strokeStyle=(c+u)%2?"#ccab7d":"#d5c6b8",n.lineWidth=5,n.stroke(),r(25,2,15,7,"#ad8b70"),r(0,0,7,7,"#d7c6a9");n.restore()}}else if(["flock","feather","ceiling"].includes(e)){s(0,0,1024,1024,"#efe7dc");for(let c=-1;c<5;c++)for(let u=-1;u<5;u++){n.save(),n.translate(c*256+u%2*128,u*256),n.rotate(c%2?0.28:-0.24);for(let d=0;d<36;d++)for(let g of[-1,1]){let p=d/36;n.beginPath(),n.moveTo(0,150-270*p),n.quadraticCurveTo(g*112*Math.sin(Math.PI*p),50-220*p,g*137*Math.sin(Math.PI*p),-10-157*p),n.strokeStyle=d%2?"#bdb19e88":"#fffefce1",n.lineWidth=2.7,n.stroke()}n.restore()}}else if(e=="kpaper"){s(0,0,1024,1024,"#efdcca");for(let c=0;c<22;c++)for(let u=0;u<22;u++){let d=u*46.54,g=c*46.54;if(Pt()<0.48)s(d,g,44,44,"#e4d4c3"),s(d+1,g+1,41,42,"#f2e3d2");if(Pt()<0.083)s(d+6,g+6,30,30,"#b19b7c"),s(d+9,g+8,26,25,"#d6bda8")}}else if(e=="gingham"||e=="tea"){s(0,0,1024,1024,"#fff9ef");for(let c=0;c<8;c++){let u=e=="tea"?"#2a735988":"#ab8b743e";s(c*128,0,64,1024,u),s(0,c*128,1024,64,u)}}else if(e=="runner"){s(0,0,1024,1024,"#b69484");for(let c of[25,411,516,960]){s(c,0,36,1024,"#836454");for(let u=0;u<32;u++)s(c+4,u*32+4,27,24,"#cbab9a"),s(c+10,u*32+8,15,16,"#93705d")}s(483,0,24,1024,"#f0d496")}else if(e==="sprig"){s(0,0,1024,1024,"#e5d6bb");for(let c=0;c<20;c++){let u=Pt()*620+195,d=145+Pt()*516;a(520,741,u,d,"#635334",11),l(u,d,40+Pt()*48)}r(511,764,139,145,"#b3895c"),r(511,656,138,33,"#7f563b")}else if(e==="ukplug"){s(0,0,1024,1024,"#faf4eb");for(let c of[261,762]){s(c-21,285,42,164,"#383432");for(let u of[-1,1])s(c+u*109-39,596,78,94,"#383432")}s(445,121,126,356,"#c7c1b6"),s(461,144,99,285,"#fafafa")}else if(e==="lacework"){s(0,0,1024,1024,"#ddcfa9");for(let c=0;c<8;c++)l(510,60+127*c,48)}else if(e=="football"){s(0,0,1024,1024,"#fffbee");for(let c=0;c<5;c++)for(let u=0;u<7;u++)r(80+u*155,90+c*215,54,66,"#bb851a")}else if(e=="control"||e=="socket"||e=="hob"){s(0,0,1024,1024,e=="hob"?"#353635":"#ede7dd");for(let c of[245,779])for(let u of[240,784])r(c,u,171,171,"#646362"),r(c,u,146,146,"#252426")}else if(e=="leaves"||e=="needles"){let u=function(d,g,p,y,S){let _=d+Math.sin(p)*y,x=g-Math.cos(p)*y;a(d,g,_,x,"#999186",S*5);for(let m=1;m<=6;m++){let T=m/6,C=d+(_-d)*T,V=g+(x-g)*T,D=m%2?-1:1,E=p+D*(0.54+Pt()*0.68);if(S>1&&m%2)u(C,V,E,y*0.62,S-1);else for(let q=0;q<(c?9:3);q++){let Q=E+(Pt()-0.5)*1.5,M=c?45+Pt()*40:36+Pt()*39,R=100+Math.floor(153*Pt()),K=C+Math.sin(Q)*M,oe=V-Math.cos(Q)*M;r(K,oe,M,c?8:M*0.45,"rgb("+R+","+R+","+R+")",Q-1.57),a(C,V,K,oe,"#dfdfdf94",3)}}},c=e==="needles";for(let d=-1;d<=1;d++)u(512,884,d*0.64,498,3)}else return null;return Wo[e]=d0(t)}class ws extends Xt{constructor(e,t={}){super(e);this.isReflector=!0,this.type="Reflector",this.camera=new en;let n=this,i=t.color!==void 0?new yt(t.color):new yt(8355711),s=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,l=t.shader||ws.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new _n,u=new j,d=new j,g=new j,p=new At,y=new j(0,0,-1),S=new Ut,_=new j,x=new j,m=new Ut,T=new At,C=this.camera,V=new on(s,r,{samples:h,type:Dn}),D=new tn({name:l.name!==void 0?l.name:"unspecified",uniforms:Mo.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});D.uniforms.tDiffuse.value=V.texture,D.uniforms.color.value=i,D.uniforms.textureMatrix.value=T,this.material=D,this.onBeforeRender=function(E,q,Q){if(d.setFromMatrixPosition(n.matrixWorld),g.setFromMatrixPosition(Q.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),_.subVectors(d,g),_.dot(u)>0)return;_.reflect(u).negate(),_.add(d),p.extractRotation(Q.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(g),x.subVectors(d,y),x.reflect(u).negate(),x.add(d),C.position.copy(_),C.up.set(0,1,0),C.up.applyMatrix4(p),C.up.reflect(u),C.lookAt(x),C.far=Q.far,C.updateMatrixWorld(),C.projectionMatrix.copy(Q.projectionMatrix),T.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),T.multiply(C.projectionMatrix),T.multiply(C.matrixWorldInverse),T.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,d),c.applyMatrix4(C.matrixWorldInverse),S.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let M=C.projectionMatrix;m.x=(Math.sign(S.x)+M.elements[8])/M.elements[0],m.y=(Math.sign(S.y)+M.elements[9])/M.elements[5],m.z=-1,m.w=(1+M.elements[10])/M.elements[14],S.multiplyScalar(2/S.dot(m)),M.elements[2]=S.x,M.elements[6]=S.y,M.elements[10]=S.z+1-a,M.elements[14]=S.w,n.visible=!1;let R=E.getRenderTarget(),K=E.xr.enabled,oe=E.shadowMap.autoUpdate;if(E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(V),E.state.buffers.depth.setMask(!0),E.autoClear===!1)E.clear();E.render(q,C),E.xr.enabled=K,E.shadowMap.autoUpdate=oe,E.setRenderTarget(R);let ue=Q.viewport;if(ue!==void 0)E.state.viewport(ue);n.visible=!0},this.getRenderTarget=function(){return V},this.dispose=function(){V.dispose(),n.material.dispose()}}}ws.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var dr={},p0=async(e,t)=>{let n=new Image;n.src=t,await n.decode();let i=new qt(n);i.wrapS=i.wrapT=zi,i.anisotropy=4,i.needsUpdate=!0,dr[e.replace("oak_veneer_03","oak")]=i},ic={brown_brick_02:"/assets/101-mainstreet/brown_brick_02.jpg?v=d769443de69c",brown_brick_02_nor_gl:"/assets/101-mainstreet/brown_brick_02_nor_gl.jpg?v=c4ca57e17a7e",brown_brick_02_rough:"/assets/101-mainstreet/brown_brick_02_rough.jpg?v=4f76762b9ae5",dirty_carpet:"/assets/101-mainstreet/dirty_carpet.jpg?v=b0ef2b248cb7",dirty_carpet_nor_gl:"/assets/101-mainstreet/dirty_carpet_nor_gl.jpg?v=ba96f6f098ac",dirty_carpet_rough:"/assets/101-mainstreet/dirty_carpet_rough.jpg?v=a2e13692bd7e",leafy_grass:"/assets/101-mainstreet/leafy_grass.jpg?v=cfa40bc9d941",leafy_grass_nor_gl:"/assets/101-mainstreet/leafy_grass_nor_gl.jpg?v=832328216adc",leafy_grass_rough:"/assets/101-mainstreet/leafy_grass_rough.jpg?v=0c2a1d91aacb",leather_white:"/assets/101-mainstreet/leather_white.jpg?v=4d916dfe89c9",leather_white_nor_gl:"/assets/101-mainstreet/leather_white_nor_gl.jpg?v=51bdac4b76da",leather_white_rough:"/assets/101-mainstreet/leather_white_rough.jpg?v=dbae1aeb5f9a",oak:"/assets/101-mainstreet/oak.jpg?v=5107c0400b3c",oak_veneer_03_nor_gl:"/assets/101-mainstreet/oak_veneer_03_nor_gl.jpg?v=f933166a6a3d",oak_veneer_03_rough:"/assets/101-mainstreet/oak_veneer_03_rough.jpg?v=a681ab188a90",red_slate_roof_tiles_01:"/assets/101-mainstreet/red_slate_roof_tiles_01.jpg?v=7e30309de4be",red_slate_roof_tiles_01_nor_gl:"/assets/101-mainstreet/red_slate_roof_tiles_01_nor_gl.jpg?v=c7aa2b9e6310",red_slate_roof_tiles_01_rough:"/assets/101-mainstreet/red_slate_roof_tiles_01_rough.jpg?v=3ef40fe12da1",rough_linen:"/assets/101-mainstreet/rough_linen.jpg?v=04897d7611d7",rough_linen_nor_gl:"/assets/101-mainstreet/rough_linen_nor_gl.jpg?v=e2402166d1a4",rough_linen_rough:"/assets/101-mainstreet/rough_linen_rough.jpg?v=734ad6718841",rough_plaster_03:"/assets/101-mainstreet/rough_plaster_03.jpg?v=0d4eb2248bbe",rough_plaster_03_nor_gl:"/assets/101-mainstreet/rough_plaster_03_nor_gl.jpg?v=cac1933d0f98",rough_plaster_03_rough:"/assets/101-mainstreet/rough_plaster_03_rough.jpg?v=91eab98aa1dd",rusty_metal_06:"/assets/101-mainstreet/rusty_metal_06.jpg?v=18488916c6d5",rusty_metal_06_nor_gl:"/assets/101-mainstreet/rusty_metal_06_nor_gl.jpg?v=9e9b9e6a521d",rusty_metal_06_rough:"/assets/101-mainstreet/rusty_metal_06_rough.jpg?v=b0d69fa1be39",square_concrete_pavers:"/assets/101-mainstreet/square_concrete_pavers.jpg?v=3b28251fd35e",square_concrete_pavers_nor_gl:"/assets/101-mainstreet/square_concrete_pavers_nor_gl.jpg?v=b1dc1be9f2b1",square_concrete_pavers_rough:"/assets/101-mainstreet/square_concrete_pavers_rough.jpg?v=a993c1db60d4",white_marble:"/assets/101-mainstreet/white_marble.jpg?v=8698a796992c",white_marble_rough:"/assets/101-mainstreet/white_marble_rough.jpg?v=407124c5104e",white_plaster_02:"/assets/101-mainstreet/white_plaster_02.jpg?v=a1ebbe091bd1",white_plaster_02_nor_gl:"/assets/101-mainstreet/white_plaster_02_nor_gl.jpg?v=eb572ca3630d",white_plaster_02_rough:"/assets/101-mainstreet/white_plaster_02_rough.jpg?v=4ff1fe957cd1",wood_table_001:"/assets/101-mainstreet/wood_table_001.jpg?v=460dd08d240f",wood_table_001_nor_gl:"/assets/101-mainstreet/wood_table_001_nor_gl.jpg?v=9bf7ddf5721e",wood_table_001_rough:"/assets/101-mainstreet/wood_table_001_rough.jpg?v=a2ca9ae89dfe",wool_boucle:"/assets/101-mainstreet/wool_boucle.jpg?v=fee39653b3c7",wool_boucle_nor_gl:"/assets/101-mainstreet/wool_boucle_nor_gl.jpg?v=2cc13a2be4d0",wool_boucle_rough:"/assets/101-mainstreet/wool_boucle_rough.jpg?v=f09f24bd2637"},pr=document.getElementById("loadProgress"),m0=document.getElementById("loadStage");pr.max=Object.keys(ic).length+2;function sc(){if(pr.value++,pr.value===pr.max)m0.textContent="Preparing the rooms…"}async function Zl(e){let t=await fetch(e);if(!t.ok)throw Error("Could not load "+e);let n=await t.arrayBuffer();return sc(),n}var[g0,x0]=await Promise.all([Zl("/assets/101-mainstreet/sky.bin?v=18155b1114a5"),Zl("/assets/101-mainstreet/lighting.bin?v=36f5200e098b"),...Object.entries(ic).map(([e,t])=>p0(e,t).then(sc))]),Vo=new Go().parse(g0),ts=new Xi(Vo.data,Vo.width,Vo.height,Qa,Dn);ts.flipY=!0;ts.wrapS=zi;ts.magFilter=si;ts.minFilter=si;ts.needsUpdate=!0;var _0={oak:[72,0.886,0.797,0.705,0.016,"honey kitchen cupboard drawers drawer sink panel dishwasher wardrobe pine walnut dresser"],wood_table_001:[99,0.242,0.099,0.041,0.013,"darkwood boards wood"],leather_white:[28,0.587,0.575,0.501,0.021,"hide"],wool_boucle:[25,0.462,0.427,0.378,0.022,"wool"],rough_linen:[32,0.57,0.67,0.805,0.013,"tweed linen cushion fabric seat backrest silk duvet quilt red mat cane tea gingham drape"],dirty_carpet:[49,0.207,0.184,0.144,0.012,"rug runner carpet sage landing taupe study"],white_plaster_02:[91,0.556,0.531,0.48,0.006,"plain feather flock ceiling kpaper"],white_marble:[103,0.834,0.805,0.786,0,"marble stonefire counter tile"],rough_plaster_03:[78,0.568,0.502,0.439,0.09,"render stonewall brick soil clay tin"],red_slate_roof_tiles_01:[74,0.586,0.552,0.397,0.38,"roof"],rusty_metal_06:[96,0.691,0.532,0.369,0.052,"rust"],square_concrete_pavers:[119,0.488,0.403,0.32,0.13,"path drive"],brown_brick_02:[72,0.716,0.569,0.412,0.225,"masonry"],leafy_grass:[102,0.592,0.515,0.35,0.11,"grass hedge yew leaf"]};function v0(e){for(let[t,[n,i,s,r,a,l]]of Object.entries(_0))if(l.split(" ").includes(e))return{normalTex:{value:dr[t+"_nor_gl"]||null},roughTex:{value:dr[t+"_rough"]},scan:{value:dr[t]},scanScale:{value:t==="oak"?-n:n},meanRGB:{value:new j(i,s,r)},relief:{value:a}};return{normalTex:{value:null},roughTex:{value:null},scan:{value:null},scanScale:{value:0},meanRGB:{value:new j(1,1,1)},relief:{value:0}}}var lt=(e)=>document.getElementById(e),Zn=new Ao,Dt=new en(70,1,0.6,6000),zt=new To({canvas:lt("view"),antialias:!0,powerPreference:"high-performance"}),nn=(e,t,n)=>Math.max(t,Math.min(e,n)),y0=(e)=>nn((e-705)*0.25,-91,0),Jl=new Uint8Array(x0),{batches:M0,walls:b0,blocks:S0,pondSurface:w0}=Vl(),mr={value:0},rc=new j(-0.135,0.338,-0.923).normalize(),oc={value:ql()},ac={value:null},lc={value:new At},Zo={envMap:{value:ts},evening:mr,noiseMap:oc,sun:{value:rc},shade:ac,shadowMatrix:lc},cc=["glass","oldglass","crystal","cabglass","vessel"],hc=`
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
`,uc=`
 varying vec3 pos;varying vec3 N;varying vec2 st;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}
`,fc=(e=!1,t=1,n=!1)=>new tn({uniforms:{...Zo,opacity:{value:t}},depthWrite:!1,side:e?$a:n?Oi:Ja,transparent:!e,vertexShader:uc,fragmentShader:hc+`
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
 }`}),T0={render:11834234,carpet:14273211,sage:11975598,study:10268329,taupe:12758949,wood:14004618,walnut:11827518,honey:13735505,boards:10051895,tile:16116703,band:13680296,roof:8742237,grass:8558660,soil:5521456,hedge:6714929,leaf:4545321,yew:7701555,spruce:3754789,brick:12164214,path:11773590,drive:12035730,stonewall:9469030,cushion:13678999,tweed:13153431,hide:2705982,fabric:7435906,backrest:13482391,seat:13679265,linen:16117473,bedvalance:15851460,silk:13942956,duvet:16051940,plum:6370626,drape:10256754,red:9516595,lace:15591391,flame:1579289,stonefire:14734531,marble:16181984,screen:1382169,cane:12751971,drawer:14533796,wardrobe:14929072,darkwood:7618598,panel:15984600,dresser:6897961,pine:11962194,sink:13405514,cooker:2237222,cupboard:13339977,drawers:12419137,dishwasher:11958329,kitchen:13604173,frost:16775915,bathroom:6779253,garageDoor:16119021,chrome:14211022,tin:12105906,counter:16315885},A0=["walnut honey darkwood panel drawer wardrobe dresser boards pine sink cupboard drawers dishwasher kitchen","grass soil hedge leaf yew spruce foliage","render asphalt stonewall tin","tweed cushion pillow pillow2 seat backrest rug landing sage carpet study taupe cane linen duvet silk quilt curtain rose red plum drape throw gingham tea fabric matting","roof brick drive tile path wood stonefire","hide","chrome gold steel","cooker screen bathroom","flock feather ceiling","ceramic counter marble","glow","garageDoor"],E0=`
 attribute vec3 color;attribute vec3 irradiance;
 varying vec3 pos,N,vColor,L;varying vec2 st;
 void main(){
 pos=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;
 vColor=color;L=irradiance;st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,$l=hc+`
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
 }`;function Xo(e){if(e==="frost")return O0();if(cc.includes(e))return fc(!1,e==="vessel"?2.25:e==="oldglass"?0.64:0.52,e==="oldglass");let t=A0.findIndex((r)=>r.split(" ").includes(e))+1,n={tile:[4,4],drive:[3,3],wood:[3,11],brick:[7,15],roof:[9,17],stonefire:[7,11]}[e]||[3,3],i=Yl(e);if(e==="leaves"||e==="needles")t=13;if(e==="masonry"||e==="stonewall")t=5,n=e==="masonry"?[6,14]:[4,14];if(e==="shadecloth")t=11;if(e==="bathbase")t=16;if(e==="rust")t=14;if(e==="wool")t=15;return new tn({vertexShader:E0,fragmentShader:t===13?$l:$l.replace("if(kind==13.&&texel.a<.42)discard;",""),side:Oi,uniforms:{...Zo,...v0(e),kind:{value:t},pigment:{value:new yt(T0[e]??16777215)},courses:{value:new Pe(...n)},art:{value:i||oc.value},printed:{value:!!i}}})}function R0(){let e=new on(3072,3072);e.depthTexture=new Wi(3072,3072,po);let t=new vs(-975,975,975,-975,1,3300),n=new j(693,58,715);t.position.copy(n).addScaledVector(rc,1575),t.lookAt(n),t.updateMatrixWorld(),lc.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let i=new ys({side:Oi}),s=[];for(let r of Qi){let a=r.material;s.push(a),r.visible=!a.transparent,r.material=a.uniforms.kind?.value===13?new ys({side:Oi,map:a.uniforms.art.value,alphaTest:0.47}):i}cn.visible=In.visible=!1,zt.setRenderTarget(e),zt.render(Zn,t),zt.setRenderTarget(null),cn.visible=In.visible=!0;for(let[r,a]of Qi.entries())a.material=s[r],a.visible=!0;ac.value=e.depthTexture}var dc=[];function $t(e,t,n,i,s,r,a,l,h=0,c=null){let u=new ws(c||new Bt(i,s),{textureWidth:448,textureHeight:320,clipBias:0.001,multisample:0});if(u.position.set(e,t,n),u.rotation.set(h,r,0,"YXZ"),u.material.fragmentShader=`
 uniform sampler2D tDiffuse;
 varying vec4 vUv;
 void main(){
  vec3 c=texture2DProj(tDiffuse,vUv).rgb;
  gl_FragColor=vec4(c,${a.toFixed(3)});
  #include <colorspace_fragment>
 }`,c)u.material.fragmentShader=u.material.fragmentShader.replace("vec3 c=texture2DProj(tDiffuse,vUv).rgb;",`
   vec2 p=vUv.xy/vUv.w;
   vec2 wave=sin(p.xy*vec2(137.,233.)+sin(p.yx*71.))*0.0013;
   vec3 c=texture2D(tDiffuse,p+wave).rgb;
   c*=vec3(.39,.44,.415);
  `);u.material.transparent=!0,u.material.depthWrite=!1,u.renderOrder=5,u.layers.set(1);let d=u.onBeforeRender;u.onBeforeRender=(g,p,y)=>{let S=[];for(let _ of Qi){let x=_.geometry.boundingBox;if(!_.visible&&x.distanceToPoint(u.position)<(l>600?1030:300))_.visible=!0,S.push(_)}d(g,p,y);for(let _ of S)_.visible=!1},Zn.add(u),dc.push({m:u,reach:l})}function C0(){let e=0,t={};for(let[r,a]of M0){let l=a.attributes.color,h=new Float32Array(l.array.length);if(r!=="frost"&&!cc.includes(r)&&!["glow","foliage","needles","leaves"].includes(r))for(let u=0;u<h.length;u++)h[u]=(Jl[e++]/176)**2;else for(let u=0;u<l.count;u++)h[u*3]=0.67,h[u*3+1]=0.09,h[u*3+2]=0.87;a.setAttribute("irradiance",new Zt(h,3)),a.computeBoundingSphere(),a.computeBoundingBox();let c=new Xt(a,t[r]??=Xo(r));if(r==="frost")c.layers.set(2);if(c.material.uniforms.kind?.value===13)c.renderOrder=2;Zn.add(c),Qi.push(c)}if(e!==Jl.length)throw Error("Lighting mismatch");R0();let n=new Xt(new Jt(2900,48,32).translate(720,100,620),fc(!0));n.renderOrder=10,Zn.add(n);function i(r,a,l,h,c,u,d,g=0){let p=new Bt(c,u);p.setAttribute("color",new ut(Array(12).fill(0.92),3)),p.setAttribute("irradiance",new ut(Array(4).fill([0.56,0.36,0.91]).flat(),3));let y=new Xt(p,Xo(d));y.position.set(a,l,h),y.rotation.y=g,r.add(y)}i(In,0,-52.5,2.4,176,104,"garageDoor");let s=Math.PI;Dt.layers.enable(1),$t(499,-90.06,-150,0,0,0,0.37,279,-s/2,w0),$t(899,79,1105.8,107,71,0,0.33,715),$t(634,79,1105.8,107,71,0,0.33,715),$t(354,23,200.3,61,23,Math.PI,0.29,206),$t(749.91,54.61,453.3,16,10,Math.PI/2,0.27,112),$t(836.38,65,419,29,53,-s/2,0.27,166),$t(687.9,62,546,91,36,-s/2,0.18,155),$t(942,81,869.95,39,43,s,0.92,214),$t(694,78,664.3,18,22,0,0.9,97),$t(898.4,79,767,35,42,s/2,0.85,117),$t(543.94,72,996,48,55,s/2,0.88,167),$t(632,40,176,71,51,0,0.26,115,-s/2),$t(800,84,286,53,60,0,0.19,164),$t(632,74,1103,110,69,s,0.13,192),$t(899,74,1103,110,69,s,0.13,192),$t(654,52,286.25,52,102,0,0.19,174);for(let[r,a,l]of[[967,1035,-2.09],[566,323,0.58]])$t(r+Math.sin(l)*1.95,45,a+Math.cos(l)*1.95,45,25,l,0.13,191);zt.setOpaqueSort((r,a)=>r.renderOrder-a.renderOrder||r.z-a.z||r.id-a.id)}var Qi=[],Ts=new _s,P0=new At;function pc(){if(!gn&&Math.abs(cn.rotation.y-Ql)<0.001&&Math.abs(In.scale.y-ec)<0.001&&Dt.position.equals(jl)&&Dt.quaternion.equals(Kl))return;jl.copy(Dt.position),Kl.copy(Dt.quaternion),Ql=cn.rotation.y,ec=In.scale.y,gn=!1,Dt.updateMatrixWorld(),Ts.setFromProjectionMatrix(P0.multiplyMatrices(Dt.projectionMatrix,Dt.matrixWorldInverse));for(let e of Qi){let t=e.geometry.boundingBox;if(e.visible=Ts.intersectsBox(t),!e.visible)continue;if(Lt>540&&Lt<987&&wt>670&&wt<1070&&Mn<2&&t.min.y>=140&&!(t.min.z<=900&&t.max.z>=746&&t.min.x<=925&&t.max.x>=740))e.visible=!1;if(Mn>0&&t.max.y<-6&&t.min.z>=101&&t.max.z<=635&&t.min.x>=532&&t.max.x<=764)e.visible=!1}for(let{m:e,reach:t}of dc)e.visible=e.position.distanceTo(Dt.position)<t&&Ts.intersectsObject(e)&&Dt.position.clone().sub(e.position).dot(new j(0,0,1).applyQuaternion(e.quaternion))>0;F0()}var jl=new j,Kl=new Rn,Ql,ec,gn=!0,mc=zt.extensions.has("EXT_color_buffer_float"),gc=mc?Dn:Ka,es=new on(1,1,{type:gc,samples:mc?2:0});es.depthTexture=new Wi(1,1,po);var Es=new on(1,1,{type:gc,depthBuffer:!1}),Ji=Es.clone(),gr=Ji.clone(),I0=new Bt(2,2),xc=new vs(-1,1,1,-1,0,2),On={...Zo,colour:{value:es.texture},dist:{value:es.depthTexture},glare:{value:gr.texture},scattering:{value:Es.texture},inv:{value:new At},origin:{value:new j},texel:{value:new Pe},ev:{value:0},atmo:{value:1},indoor:{value:1}};function br(e){let t=new tn({depthWrite:!1,depthTest:!1,uniforms:On,vertexShader:"varying vec2 v;void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D colour,dist,glare,scattering,shade,noiseMap;
 uniform vec2 texel;uniform float ev,atmo,indoor,evening;
 uniform vec3 origin,sun;uniform mat4 inv,shadowMatrix;
 varying vec2 v;
 float grain(vec2 a){return fract(52.982*.01*fract(dot(a,vec2(.06711056,.00583715)))*100.);}
 vec3 ray(vec2 q){
  vec4 p=inv*vec4(q*2.-1.,texture2D(dist,q).r*2.-1.,1.);
  return p.xyz/p.w-origin;
 }
 `+e}),n=new Xt(I0,t);return n.frustumCulled=!1,n}var L0=br(`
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
 }`),_c=(e)=>br(`
 void main(){
  vec3 sum=vec3(0.);float w=0.;
  for(int i=-7;i<=7;i++){
   vec2 p=v+texel*${e?"vec2(4.,0.)":"vec2(0.,4.)"}*float(i);
   vec3 c=texture2D(${e?"colour":"glare"},p).rgb;
   ${e?"c=max(vec3(0.),min(c,vec3(7.))-vec3(.86));":""}
   float a=exp(-float(i*i)*.059);sum+=a*c;w+=a;
  }
  gl_FragColor=vec4(sum/w,1.);
 }`),D0=_c(!0),U0=_c(!1),N0=br(`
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
 }`);function F0(){let e=zt.domElement.width,t=zt.domElement.height;es.setSize(e,t),Es.setSize(Math.ceil(e/2),Math.ceil(t/2)),Ji.setSize(Math.ceil(e/4),Math.ceil(t/4)),gr.setSize(Ji.width,Ji.height),On.texel.value.set(1/e,1/t),On.origin.value.copy(Dt.position),On.inv.value.multiplyMatrices(Dt.matrixWorld,Dt.projectionMatrixInverse);let n=Math.min(Lt-507,1016-Lt,1120-wt,wt-65);On.indoor.value=nn(n/54,0,1),zt.setRenderTarget(es),zt.render(Zn,Dt),z0(e,t);function i(s,r){zt.setRenderTarget(r),zt.render(s,xc)}i(L0,Es),i(D0,Ji),On.glare.value=Ji.texture,i(U0,gr),On.glare.value=gr.texture,i(N0,null)}var qo=Es.clone(),B0=br(`
 void main(){
  vec3 c=vec3(0.);
  for(int j=0;j<21;j++){
   float t=float(j)*2.399963;
   vec2 offset=vec2(cos(t),sin(t))*sqrt(float(j))*.012;
   offset.x*=texel.x/texel.y;
   c+=texture2D(colour,v+offset).rgb;
  }
  gl_FragColor=vec4(c/21.,1.);
 }`);function O0(){return new tn({uniforms:{...On,transmitted:{value:qo.texture}},side:Oi,vertexShader:uc,fragmentShader:`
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
   }`})}function z0(e,t){if(!Ts.intersectsSphere(new Hi(new j(765,72,1076),60))&&!Qi.some((i)=>i.visible&&i.layers.mask===4)&&!Ts.containsPoint(an.position.clone().add(new j(-18,50,0))))return;qo.setSize(Math.ceil(e/10),Math.ceil(t/10)),zt.setRenderTarget(qo),zt.render(B0,xc),zt.setRenderTarget(es);let n=Dt.layers.mask;Dt.layers.set(2),zt.autoClear=!1,zt.render(Zn,Dt),zt.autoClear=!0,Dt.layers.mask=n}var cn=new An,In=new An;Zn.add(cn,In);cn.position.set(745.85,0,1075);In.position.set(403,105,1074);function Yo(){let e=Math.hypot(Lt-766,wt-1075);return-1.54*nn((wt<1075?59-e:116-e)/(wt<1075?36:54),0,1)}function k0(e){let i=(s,r,a,l,h,c,u=16776693,d="plain",g=0.12)=>e(cn,s,r,a,0,0,0,d,u,0.63,new Bn(l,h,c,2,g));for(let s of[2.2,42.1])i(s,52.35,0,4.4,104.7,2.82);i(22.15,22.2,0,35.52,44.4,2.78),i(22.15,102,0,35.52,5.4,2.78),e(cn,22.15,71.85,0,35.6,54.95,0.76,"frost");for(let s of[-1,1]){for(let a of[13.5,30.8])i(a,20,s*1.41,15.64,33.37,0.6,15065815),i(a,20,s*1.77,14.63,32.29,0.42,16776693),i(a,20,s*2,12.68,30.57,0.25,16119021);for(let a of[4.65,39.65])i(a,71.85,s*0.95,1.1,55.86,1.13);for(let a of[44.9,98.8])i(22.15,a,s*0.95,35.8,1.15,1.13);i(22.15,41,s*1.56,15.8,3.78,0.67,4601383,"steel"),i(22.15,41,s*2.04,14.8,2.95,0.37,13412968,"gold"),i(42,44,s*1.51,2.15,9,0.46,13412968,"gold"),i(42,45.43,s*2.83,1.14,1.2,2.51,13412968,"gold"),i(38.76,45.43,s*3.96,7.44,1.08,1.17,13412968,"gold",0.5),i(42,41.59,s*1.84,0.43,1.47,0.26,4666912);let r=(a,l=0.093,h=7630434)=>{let c=new pn(a.map(([u,d])=>new j(u,d,0)));e(cn,22.15,71.85,s*0.53,0,0,0,"steel",h,0.67,new Nn(c,a.length===2?1:22,l,7))};for(let a of[-1,1]){r([[14.14*a,-27],[14.14*a,27]]),r([[-17.22,22.82*a],[17.22,22.82*a]]),r([[0,26.8*a],[0,19.52*a]]),r([[17.32*a,0],[7.66*a,0]]);for(let l of[-1,1]){let h=(c)=>c.map(([u,d])=>[u*a,d*l]);r(h([[0,19.67],[2.05,17],[4.97,10.32],[4.78,7.3],[2.37,2.42],[0,0]])),r(h([[0,13.35],[2.27,9.12],[1.84,6.12],[0,3.63]])),r(h([[0,3.63],[2.31,5.97],[4.37,4.15],[5.79,1.47],[7.71,0]])),r(h([[0,16.12],[1.8,17.2]])),r(h([[0,3.58],[2.46,1.12],[3.94,0]])),r(h([[0,13.34],[2.18,9.2],[1.8,6.1],[0,3.58]]),0.052,15922939)}}}for(let s of[9,52,97])e(cn,0,s,-1.35,0,0,0,"steel",11180417,0.7,new Ct(0.45,0.45,4.2,16));for(let s=0;s<21;s++)e(In,0,-2.5-s*5,0,177,4.87,4,"garageDoor",s%2?16447725:16053226,0.89)}var Zi=0,As=0,_r=!1,vr=[new An,new An],an=new An;function G0(){let e=new Map,t=new Map;function n(i,s,r,a,l,h,c,u,d=16777215,g=0.83,p){let y=p||new dn(l,h,c),S=y.attributes.position.count,_=new yt(d),x=new Float32Array(S*3),m=new Float32Array(S*3);for(let T=0;T<S;T++)x.set([_.r,_.g,_.b],T*3),m.set([g,0.74,0.85],T*3);if(y.setAttribute("irradiance",new Zt(m,3)),y.setAttribute("color",new Zt(x,3)),u==="honey"){let T=y.attributes.uv,C=y.attributes.position;for(let V=0;V<S;V++)T.setXY(V,a+C.getZ(V),r+C.getY(V))}if(!y.index)y.setIndex(Array.from({length:S},(T,C)=>C));if(!t.has(i))t.set(i,{});(t.get(i)[u]??=[]).push(y.translate(s,r,a))}for(let[i,s]of vr.entries()){let r=i?-1:1;Zn.add(s),s.position.set(720.45,61,419.5-r*29.36),n(s,0.91,0,r*14.69,0,0,0,"honey",16774111,0.63,new Bn(1.64,25.88,29.12,2,0.18));for(let a of[-1,1]){let l=r*27.32;for(let[h,c,u]of[[0.85,1.03,0.27],[1.22,0.51,0.66]])n(s,0.91+h*a,0,l,0,0,0,"walnut",14861479,0.6,new Ct(c,c,u,24).rotateZ(Math.PI/2));n(s,0.91+2.15*a,0,l,0,0,0,"walnut",16178620,0.61,new Jt(1.22,28,16).scale(0.82,1,1));for(let h of[-9.52,9.52])n(s,-0.16,h+a*0.86,0.08*r,0,0,0,"gold",11831112,0.56,new Ct(0.23,0.23,1.64,16))}}k0(n),Zn.add(an),an.position.set(852.2,0,591.75);for(let i of[-40.7,-2.62])n(an,i,52,0,4.7,104,1.82,"plain",16775665);for(let i of[5.4,101.9])n(an,-21.5,i,0,42,i<7?10.5:5.2,1.83,"plain");n(an,-21.5,55,0,34,90,0.93,"frost");for(let i of[-1.52,1.52])n(an,-40.2,49,i,2.44,6,0.47,"gold",10979661),n(an,-40,49,i*2,1,1,2.86,"gold",12231020),n(an,-38,49,i*2.7,5.64,1,1,"gold",13741672);for(let[i,s]of t)for(let[r,a]of Object.entries(s)){if(!e.has(r)){let h=Xo(r);if(r==="honey")h.fragmentShader=h.fragmentShader.replace("vec3 n1=","units=st; vec3 n1=");e.set(r,h)}let l=new Xt(fr(a),e.get(r));if(r==="frost")l.layers.set(2);i.add(l)}an.rotation.y=0}function yr(){As=As>0.5?0:1,gn=!0,lt("hatch").textContent=As?"Close hatch · E":"Open hatch · E"}lt("hatch").onclick=yr;function vc(){return 1.52*nn((92-Math.hypot(Lt-831,wt-592))/48,0,1)}function H0(e){_r=Mn===0&&Math.hypot(Lt-724,wt-420)<151&&wt<520,lt("hatch").hidden=!_r||Math.abs(Math.atan2(Math.sin(yn-Math.atan2(Lt-724,wt-420)),Math.cos(yn-Math.atan2(Lt-724,wt-420))))>1.16;let t=vc();if(Math.abs(an.rotation.y-t)>0.001)an.rotation.y+=(t-an.rotation.y)*Math.min(1,e*11),gn=!0;if(As!==Zi)Zi+=nn(As-Zi,-e*1.63,e*1.63),gn=!0;let n=Zi*Zi*(3-2*Zi);vr[0].rotation.y=-1.5*n,vr[1].rotation.y=1.5*n}function W0(e){if(!_r||lt("hatch").hidden)return;let t=new zo;if(t.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},Dt),t.intersectObjects(vr,!0).length)return yr();let n=t.ray.intersectPlane(new _n(new j(1,0,0),-724),new j);if(n&&Math.abs(n.y-61)<15&&Math.abs(n.z-419.5)<31)yr()}var ns=[null,[701,1756,-74,754,1070,0.076,44,103],[973,226,-53,977,-132,-0.114,67],[822,914,0,965,1028,-0.086,70,62],[898,1082,0,975,919,-0.066,68,64],[955,957,0,837,1043,-0.078,73,61],[666,544,0,594,323,-0.023,69,55],[680,636,0,606,489,-0.047,78,56],[677,511,0,580,630,-0.085,70,56],[734,260,0,598,147,-0.008,72,58],[557,120,0,684,242,-0.084,70,58],[770,435,0,847,360,-0.093,72,63],[789,481,0,805,285,-0.067,67,63],[822,578,0,755,391,-0.066,76,63],[827,466,0,775,580,-0.081,72,62],[809,735,0,860,676,-0.074,85,59],[743,636,0,865,602,-0.08,69,62],[765,666,0,750,947,-0.06,73,60],[689,879,0,603,1010,-0.087,72,61],[577,1049,0,631,900,-0.079,68,61],[581,1057,0,698,945,-0.068,77,64],[911,845,0,978,714,-0.024,79,63],[949,728,0,944,867,-0.095,78,62],[678,790,0,556,703,-0.075,79,59],[561,789,0,636,697,-0.054,79,59],[585,715,0,634,839,-0.046,79,62],[690,731,0,686,675,-0.102,84,59],[754,860,0,830,769,-0.061,82,61],[739,841,141,839,808,0.074,71,55],[772,758,141,693,704,-0.025,76,57],[702,751,141,794,711,-0.075,75,58],[762,741,141,684,693,-0.055,75,55],[751,905,141,774,1040,-0.095,73,56],[745,912,141,652,953,-0.097,75,59],[884,466,-53,1087,254,-0.136,73,61],[789,-66,-91,685,-209,-0.176,62,62],[899,445,-53,996,166,-0.119,70,58],[1047,-45,-91,799,266,0.033,79,68],[431,1538,-70,766,1146,0.115,69],[426,1120,0,820,1300,-0.122,69,79],[765,1643,-74,762,1081,-0.185,60,202],[739,1647,-74,762,1081,0.094,50,99]];function V0(e){let[t,n,i,s,r,a,l,h]=ns[e];Lt=t,wt=n,Mn=i,yn=Math.atan2(t-s,n-r),ji=a,Ki=l/(innerWidth<innerHeight?70:62),xi=(h||72)-72,an.rotation.y=vc(),cn.rotation.y=Yo(),In.scale.y=nn((Math.hypot(Lt-403,wt-1074)-120)/95,0.018,1),Tr(),Jn.hidden=!0,gn=!0}var Rs=[["Front garden",0,669,1754,-0.135,220,1107,1230,1770],["Vestibule",0,767,1041,0,732,1012,800,1076],["Hall",0,757,956,-0.13,719,590,800,1012],["Sitting room",0,856,918,3.78,800,874,997,1106],["Bedroom 1",0,668,1032,0.47,532,854,732,1106],["Study",0,623,791,0.6,532,657,719,854],["WC",0,695,731,0.25,649,657,719,749],["Bathroom",0,920,836,-0.39,894,657,997,874],["Utility",0,822,739,-0.48,795,657,894,770],["Kitchen",0,794,482,-0.021,724,285,871,590],["Lounge",0,656,520,0.22,532,285,724,657],["Conservatory",0,611,258,-0.25,532,101,764,285],["Garage",0,406,1014,0,292,717,525,1075],["Rear garden",0,849,-134,2.77,220,-380,1230,100],["Bedroom 2",1,748,753,0.42,636,662,848,774],["Landing",1,742,843,-1.32,636,774,894,870],["Bedroom 3",1,754,913,2.1,636,870,897,1051],["Rear cellar",2,580,239,-0.75,532,101,764,284],["Main cellar",2,592,347,3.5,532,284,724,635],["Greenhouse",0,359,237,3.14,277,201,430,449],["Dining area",0,634,458,3.37,532,529,711,657]],Lt,wt,Mn,yn,ji,zn=0,ri=0,Sr={},_i=[0,0],ln,Cs;function wr(e){xi=0,Ki=1,Tr(),lt("locationTag").textContent="",lt("locations").value="0",lt("cameraPanel").hidden=!0,[zn,Lt,wt,yn]=Rs[e].slice(1,5),ji=e===9?-0.122:e===19?-0.225:e===0?0.155:e===15?-0.79:e===7?-0.3:e===4?-0.2:-0.102,Mn=zn==1?141:zn==2?-91:yc(Lt,wt,0),lt("panel").hidden=!0}function yc(e,t,n){if(e>=842&&e<=1228&&t>=155&&t<=493&&!(e<871&&t>=285))return-53;if(e>=982&&e<=1062&&t>89&&t<155)return-91+(t-89)*38/66;if(t>=1510)return t<1600?-70:-74;if(t>1140){if(e<511||e>1056)return-(t-1140)*70/370;return t<1338?-6:t<1411?-23:-45}if(e>=770&&e<=894&&t>=770&&t<=871){if(n<10&&t>822)return 0;if(e>=848)return 65+nn((t-802)/28,0,1)*37;if(t<822)return nn((e-770)*0.83,0,65);if(n>65)return 102+(848-e)*0.5;return 0}if(n>80)return 141;for(let i of Ho)if(e>=i.x&&e<=i.x+i.width&&t>=i.bottom&&t<=i.back)return-i.drop*nn((i.top-t)/(i.top-i.bottom),0,1);if(e<439&&t<705)return nn((t-705)*0.38,-91,0);if(e<532||e>997||e>944&&t<657||e>871&&t<588||e>764&&t<285||t<101)return y0(t);if((e<724||t<285)&&t<635&&n<-50)return-91;return 0}function X0(e,t,n){if(e<242||e>1204||t<-289||t>1760)return;let i=yc(e,t,n);if(Math.abs(i-n)>6)return;if(i>130&&(e<637||t<663||t>1051||e>897))return;for(let[s,r,a,l,h,c]of S0){if(i>=c-1||i+80<=h)continue;if((e-nn(e,s,a))**2+(t-nn(t,r,l))**2<49)return}return i}function tc(e,t){let n=X0(e,t,Mn);if(n!==void 0)Lt=e,wt=t,Mn=n}function Tr(){gn=!0;let e=innerWidth,t=innerHeight;zt.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(2350000/(e*t)))),zt.setSize(e,t,!1),Dt.aspect=e/t,Dt.fov=(e<t?82:62)*Ki,Dt.updateProjectionMatrix()}var Ki=1,xi=0;lt("view").onwheel=(e)=>{Ki=nn(Ki+e.deltaY*0.001,0.64,1.22),Dt.fov=(innerWidth<innerHeight?82:62)*Ki,Dt.updateProjectionMatrix(),gn=!0};Tr();window.onresize=Tr;var Jn=lt("panel"),xr=lt("map"),Et=xr.getContext("2d");function Mc(e){lt("cameraPanel").hidden=!0,ri=e,Jn.hidden=!1,[...lt("tabs").children].forEach((t,n)=>t.classList.toggle("active",n==e))}for(let[e,t]of["Ground","First","Cellars"].entries()){let n=document.createElement("button");n.textContent=t,n.onclick=()=>Mc(e),lt("tabs").appendChild(n)}lt("toggle").onclick=()=>Jn.hidden?Mc(zn):Jn.hidden=!0;lt("reset").onclick=()=>wr(0);lt("enter").onclick=()=>wr(2);function bc(){return[[0.72,-123,33],[2.08,-1230,-1330],[1.35,-525,-53]][ri]}function q0(){let[e,t,n]=bc();if(Et.setTransform(1,0,0,1,0,0),Et.clearRect(0,0,700,880),!ri)e=0.72,t=-123,n=33;Et.setTransform(e,0,0,e,t,n);for(let[i,s,,,r,a,l,h,c]of Rs)if(s==ri){if(i=="Lounge")c=528;if(i=="Front garden")l=1116,c=1160,a=292,h=997;if(i=="Rear garden")l=-20,c=76,a=292,h=997;Et.fillStyle="#e4e9dc",Et.fillRect(a+2,l+2,h-a-4,c-l-4),Et.fillStyle="#243c32",Et.font="500 "+Math.min(23/e,(h-a)*1.65/i.length)+"px system-ui",Et.textAlign="center",Et.fillText(i,(a+h)/2,(l+c)/2+7)}Et.strokeStyle="#405548",Et.lineWidth=4/e;for(let[i,s,r,a,l]of b0)if(l==[0,141,-91][ri])Et.beginPath(),Et.moveTo(i,s),Et.lineTo(r,a),Et.stroke();if(zn==ri){if(zn===0&&wt>1110)Et.translate(0,1145-wt);if(zn===0&&wt<0)Et.translate(0,30-wt);Et.translate(Lt,wt),Et.rotate(-yn),Et.scale(1/e,1/e),Et.fillStyle="#bb582b",Et.beginPath(),Et.moveTo(0,-20),Et.lineTo(13,13),Et.lineTo(0,8),Et.lineTo(-13,13),Et.closePath(),Et.fill(),Et.strokeStyle="white",Et.lineWidth=3,Et.stroke()}}xr.onclick=(e)=>{let[t,n,i]=ri?bc():[0.72,-123,33],s=(e.offsetX*700/xr.clientWidth-n)/t,r=(e.offsetY*880/xr.clientHeight-i)/t,a=Rs.findLastIndex(([l,h,,,,c,u,d,g])=>h==ri&&s>c&&s<d&&r>u&&r<g);if(a>=0)wr(a)};function Mr(e){if(lt("cameraPanel").hidden=!0,document.body.classList.toggle("quiet",!e),!e)Jn.hidden=!0}lt("hide").onclick=()=>Mr(!1);window.onkeydown=(e)=>{if(e.target.tagName==="SELECT"||e.target.tagName==="INPUT"&&e.key.startsWith("Arrow"))return;if(e.code==="BracketLeft")lt("prevView").click();if(e.code==="BracketRight")lt("nextView").click();if(e.code==="KeyE"&&!e.repeat&&_r)yr();if(e.code=="KeyL"&&!e.repeat)lt("lighting").click();if(e.code=="KeyH"&&!e.repeat)Mr(document.body.classList.contains("quiet"));if(e.code=="Escape")Mr(!0);if(e.code=="KeyF"&&!e.repeat)if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.();if(Sr[e.code]=1,e.key=="Escape")Jn.hidden=!0;if(e.code=="KeyM"&&!e.repeat)lt("toggle").click()};window.onkeyup=(e)=>Sr[e.code]=0;window.onblur=()=>{Sr={},_i=[0,0],ln=null};lt("view").onpointerdown=(e)=>{Jn.hidden=!0,lt("cameraPanel").hidden=!0,ln=[e.pointerId,e.clientX,e.clientY,0],e.target.setPointerCapture(e.pointerId)};lt("view").onpointermove=(e)=>{if(ln?.[0]==e.pointerId)yn-=(e.clientX-ln[1])*0.004,ji-=(e.clientY-ln[2])*0.004,ln=[e.pointerId,e.clientX,e.clientY,ln[3]+Math.abs(e.clientX-ln[1])+Math.abs(e.clientY-ln[2])]};function Sc(e){let t=lt("pad").getBoundingClientRect(),n=e.clientX-t.left-61,i=e.clientY-t.top-61,s=Math.max(38,Math.hypot(n,i));_i=[n/s,-i/s],lt("stick").style.transform="translate("+38*_i[0]+"px,"+-38*_i[1]+"px)"}lt("pad").onpointerdown=(e)=>{Cs=e.pointerId,lt("pad").setPointerCapture(Cs),Sc(e)};lt("pad").onpointermove=(e)=>{if(e.pointerId===Cs)Sc(e)};window.onpointerup=window.onpointercancel=(e)=>{if(e.pointerId==Cs)Cs=null,_i=[0,0],lt("stick").style.transform="";if(e.pointerId==ln?.[0]){if(ln[3]<4)W0(e);if(ln[3]<4&&document.body.classList.contains("quiet"))Mr(!0);ln=null}};var nc=0,$i=0;lt("lighting").onclick=()=>{$i=1-$i,lt("lighting").textContent=$i?"☾  Lamplight":"☀  Daylight",lt("lighting").setAttribute("aria-pressed",String(!!$i))};function wc(e){let t=Math.min(0.06,(e-nc)/1000);if(nc=e,mr.value!==$i)mr.value+=nn($i-mr.value,-t*2,t*2),gn=!0;let n=(c)=>Sr[c]||0;yn+=t*1.8*(n("ArrowLeft")-n("ArrowRight")),ji=nn(ji,-1.44,1.44);let i=n("KeyW")+n("ArrowUp")-n("KeyS")-n("ArrowDown")+_i[1],s=n("KeyD")-n("KeyA")+_i[0],r=t*(n("ShiftLeft")?145:83)/Math.max(1,Math.hypot(i,s)),a=Math.ceil(r);if((i||s||ln||n("ArrowLeft")||n("ArrowRight"))&&lt("locationTag").textContent)lt("locationTag").textContent="";if(i||s)for(let c=0;c<a;c++)tc(Lt+(s*Math.cos(yn)-i*Math.sin(yn))*r/a,wt),tc(Lt,wt-(i*Math.cos(yn)+s*Math.sin(yn))*r/a);zn=Mn>108?1:Mn<-60&&Lt>532&&wt>101&&(wt<285&&Lt<764||wt<636&&Lt<724)?2:0;let l=(Lt===634&&wt===458?Rs[20]:null)??Rs.slice().reverse().find(([c,u,,,,d,g,p,y])=>u==zn&&Lt>=d&&Lt<=p&&wt>=g&&wt<=y),h=Mn>3&&Mn<140?"Staircase":l?.[0]||(Lt>=720&&Lt<=944&&wt>=590&&wt<657?"Back hall":wt<657?"Rear garden":"Side path");if(lt("place").textContent!==h)lt("place").textContent=h;if((i||s)&&xi){if(xi*=0.85,Math.abs(xi)<0.03)xi=0}if(Dt.position.set(Lt,Mn+xi+(zn==2?68:72),wt),Dt.rotation.set(ji,yn,0,"YXZ"),!Jn.hidden)q0();if(Math.abs(Yo()-cn.rotation.y)>0.0005)cn.rotation.y+=(Yo()-cn.rotation.y)*Math.min(1,t*12),gn=!0;In.scale.y+=(nn((Math.hypot(Lt-403,wt-1074)-120)/95,0.018,1)-In.scale.y)*Math.min(1,t*10),H0(t),pc(),requestAnimationFrame(wc)}var Jo=["Front elevation","From the patio","Sitting room fireplace","Sitting room alcove","Sitting room bay","Lounge to conservatory","Lounge from hall","Dining table","Conservatory terrace","Conservatory doors","Oven and hob","From the breakfast room","Kitchen and table","Frosted glass","Utility","Back hall","Hall through arch","Bedroom 1 bay","Bedroom 1 bed","Bedroom 1 wardrobes","Bath and shower","Bathroom mirror","Study desk","Study cupboard","Sewing table","WC","Staircase","Landing","Bedroom 2 settee","Bedroom 2 bed","Bedroom 2 window","Bedroom 3 dormer","Bedroom 3 bed","Patio paving","Rock garden","Garden table","Rear elevation","Driveway","Front lawn","From the flower beds","House and garage"],Yn=lt("locations");for(let[e,t]of[["Serving hatch",[816,421,0,724,420,-0.13,62]],["Hatch from lounge",[590,392,0,724,396,-0.085,55,60]],["Greenhouse",[359,237,-91,354,390,-0.21,66]],["Conservatory steps",[794,235,0,794,69,-0.63,68]],["Back steps",[974,634,0,974,508,-0.76,70]],["Round window",[919,999,0,997,1025,0.155,57]],["Clothesline and steps",[925,-169,-91,810,132,0.06,75]],["Kitchen from the table",[787,573,0,792,300,-0.032,50,64]],["Toaster and mug tree",[800,383,0,840,325,-0.238,55,65]],["Calendar and side counter",[799,470,0,811,580,-0.087,72,62]],["Telephone table",[593,434,0,551,456,-0.57,50,62]],["Garden shed",[790,14,-91,843,-242,-0.084,48,72]],["The pond",[526,-51,-91,484,-156,-0.39,58,68]],["Across Main Street",[741,1566,-70,762,1990,0.01,63,77]],["From the front window",[892,1078,0,831,1956,-0.06,62,77]],["Hall bureau",[732,713,0,779,754,-0.36,61,56]],["Front door",[771,998,0,765,1075,-0.051,76,53]],["The wall hanging",[794,518,0,759,472,0.2,40,76]],["The vestibule",[778,1019,0,742,1045,-0.29,59,58]],["The front step",[767,1302,-6,767,1074,-0.043,52,64]],["Across the lounge",[656,552,0,625,285,-0.024,59,60]],["Back terrace",[1078,-27,-91,836,316,0.056,64,73]]])ns.push(t),Jo.push(e);for(let e=1;e<ns.length;e++)Yn.add(new Option((e<42?String(e).padStart(2,"0")+" · ":"")+Jo[e-1],e));function Ar(e){if(e>0&&ns[e])V0(e),Yn.value=String(e),lt("locationTag").textContent=e<=41?"Listing view "+e:Jo[e-1]}Yn.onchange=()=>{Ar(+Yn.value),Yn.blur()};lt("prevView").onclick=()=>Ar(+Yn.value<=1?ns.length-1:+Yn.value-1);lt("nextView").onclick=()=>Ar(+Yn.value>=ns.length-1?1:+Yn.value+1);lt("camera").onclick=()=>{lt("cameraPanel").hidden=!lt("cameraPanel").hidden,Jn.hidden=!0};lt("done").onclick=()=>lt("cameraPanel").hidden=!0;lt("exposure").oninput=(e)=>{let t=Number(e.target.value);lt("evText").textContent=(t>0?"+":"")+t.toFixed(1)+" EV",On.ev.value=t,gn=!0};lt("shafts").onchange=(e)=>{On.atmo.value=Number(e.target.checked),gn=!0};lt("still").onclick=()=>{gn=!0,pc();let e=document.createElement("a");e.href=zt.domElement.toDataURL("image/jpeg",0.96),e.download="101 Main Street - "+lt("place").textContent+".jpg",e.click()};function Y0(){let e=Number(new URLSearchParams(location.search).get("view"));if(wr(9),e)Ar(e)}C0();G0();Y0();wc(performance.now());lt("loading").remove();
