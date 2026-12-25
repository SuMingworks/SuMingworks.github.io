import{K as e,Kn as t,Ra as n,W as r,ca as i,co as a,pr as o,sa as s,zr as c}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{a as l,i as u,n as d,r as f,t as p}from"./GUIHelper-BEGkF_Fq.js";import{E as m}from"./dist-DKq6-tu0.js";import{n as h,r as g}from"./VisualizationApp-CO92nW_H.js";var _={自动演绎:-1,摄影镜头:0,放射镜像:1,多重镜像阵列:2,多图拼贴:3,分裂与重组:4,漩涡吸图:5,"RGB 色彩冲击":6,多重曝光:7,两侧图片滚屏:8,中央图片滚屏:9},v=Object.keys(_).slice(1),y=new Set([1,2,3,4,6,7,8,9]),b=new Set([0,1,3,4,5,8,9]),x=100,S=.4,C=class{constructor(){this.reset()}reset(){this.previous=0,this.armed=!0}update(e,t,n){let r=Math.max(0,Number.isFinite(e)?e:0),i=.08/Math.max(.5,n);if(!Number.isFinite(t)||t<.006)return this.previous=r,this.armed=!0,!1;r<=i*.4&&(this.armed=!0);let a=r>=i&&(this.armed||r-this.previous>=i*.5&&r>this.previous*1.35);return this.previous=r,a&&(this.armed=!1),a}},w=1536,T=Array.from({length:7},(e,t)=>`/assets/visualizations/AnimationMedia1/${String(t+1).padStart(3,`0`)}.png`),E=(e,t)=>(e%t+t)%t,D=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),O=()=>Math.min(window.devicePixelRatio||1,1.7),k=e=>e?.isPlaying===!0&&!e.playback?.seeking&&e.analysis?.status===`fresh`,A=`
precision highp float;
varying vec2 v;
uniform sampler2D A;
uniform sampler2D B;
uniform vec2 resolution;
uniform vec2 ratio;
uniform float time;
uniform sampler2D reel;
uniform bool externalBackground;
uniform float beat;
uniform float strength;
uniform float mode;
uniform float flash;
uniform float photoMix;
uniform float ghostDistance;
uniform float ghostOpacity;
uniform float photoBrightness;
uniform float photoSaturation;
uniform float photoContrast;
uniform float photoTemperature;
const float PI=3.14159265359;
vec2 rotate2(vec2 p,float a){
  float c=cos(a),s=sin(a);
  return mat2(c,-s,s,c)*p;
}
vec2 fitUV(vec2 p,float r){
  float screen=resolution.x/resolution.y;
  vec2 size=(r>screen)?vec2(1.,screen/r):vec2(r/screen,1.);
  return p/size+.5;
}
vec4 photo(sampler2D tex,vec2 p,float r){
  vec2 uv=fitUV(p,r);
  float inside=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
  if(externalBackground){
    vec4 fg=texture2D(tex,clamp(uv,0.,1.));
    return vec4(fg.rgb*fg.a,fg.a)*inside;
  }
  vec2 b=clamp(p*vec2(min(1.,resolution.x/resolution.y/r),min(1.,r*resolution.y/resolution.x))+.5,0.,1.);
  vec3 bg=texture2D(tex,b).rgb;
  vec2 px=1./resolution;
  bg=(bg+texture2D(tex,clamp(b+vec2(px.x*7.,0.),0.,1.)).rgb+texture2D(tex,clamp(b-vec2(px.x*7.,0.),0.,1.)).rgb+texture2D(tex,clamp(b+vec2(0.,px.y*7.),0.,1.)).rgb+texture2D(tex,clamp(b-vec2(0.,px.y*7.),0.,1.)).rgb)*.2;
  bg*=.48;
  vec3 fg=texture2D(tex,clamp(uv,0.,1.)).rgb;
  return vec4(mix(bg,fg,inside),1.);
}
vec4 camera(sampler2D tex,vec2 p,float r){
  float z=1.04+.045*sin(time*.55)+beat*.045*strength;
  vec2 q=rotate2(p,.012*sin(time*.32));
  q=q/z+vec2(.018*sin(time*.23),.012*cos(time*.27));
  return photo(tex,q,r);
}
vec4 radialMirror(sampler2D tex,vec2 p,float r){
  float asp=resolution.x/resolution.y;
  vec2 q=p*vec2(asp,1.);
  float ang=atan(q.y,q.x),rad=length(q);
  float sectors=8.;
  float seg=2.*PI/sectors;
  float a=mod(ang+seg*.5,seg);
  a=abs(a-seg*.5);
  vec2 m=vec2(cos(a),sin(a))*rad;
  m.x/=asp;
  return photo(tex,m,r);
}
vec4 mirrorGrid(sampler2D tex,vec2 p,float r){
  vec2 g=(p+.5)*3.;
  vec2 cell=floor(g),q=fract(g)-.5;
  float flipX=mod(cell.x,2.);
  float flipY=mod(cell.y,2.);
  q.x=mix(q.x,-q.x,flipX);
  q.y=mix(q.y,-q.y,flipY);
  q*=.91;
  vec4 c=photo(tex,q,r);
  float edge=min(min(fract(g.x),1.-fract(g.x)),min(fract(g.y),1.-fract(g.y)));
  c*=smoothstep(.008,.025,edge);
  return c;
}
vec4 collage(sampler2D one,sampler2D two,vec2 p,float r1,float r2){
  vec2 g=(p+.5)*2.;
  vec2 cell=floor(g),q=fract(g)-.5;
  q*=.88;
  float choose=mod(cell.x+cell.y,2.);
  vec4 c1=photo(one,q,r1),c2=photo(two,q,r2);
  vec4 c=mix(c1,c2,choose);
  float edge=min(min(fract(g.x),1.-fract(g.x)),min(fract(g.y),1.-fract(g.y)));
  c*=smoothstep(.012,.035,edge);
  return c;
}
vec4 splitScene(sampler2D tex,vec2 p,float r){
  float band=clamp(floor((p.y+.5)*7.),0.,6.);
  float dir=mod(band,2.)*2.-1.;
  float shift=dir*(.025+.055*beat)*strength*(.45+.55*sin(time*1.7+band));
  return photo(tex,p+vec2(shift,0.),r);
}
vec4 vortex(sampler2D tex,vec2 p,float r){
  float asp=resolution.x/resolution.y;
  vec2 q=p*vec2(asp,1.);
  float d=length(q);
  float fall=exp(-d*3.4);
  float twist=(.75+2.3*beat)*strength*fall;
  q=rotate2(q,twist);
  q*=1.+.09*beat*fall;
  q.x/=asp;
  return photo(tex,q,r);
}
vec4 rgbSplit(sampler2D tex,vec2 p,float r){
  vec2 q=p/(1.02+.025*sin(time*.7));
  vec2 d=vec2(.008+.035*beat,0.)*strength;
  vec4 left=photo(tex,q+d,r),center=photo(tex,q,r),right=photo(tex,q-d,r);
  return vec4(left.r,center.g,right.b,max(center.a,max(left.a,right.a)));
}
vec4 exposure(sampler2D tex,vec2 p,float r){
  vec4 a=photo(tex,p,r);
  vec2 bUV=mix(p,rotate2(p*1.035,.025)+vec2(-.035,0.),ghostDistance);
  vec2 cUV=mix(p,rotate2(p*.97,-.03)+vec2(.035,.018),ghostDistance);
  vec4 b=photo(tex,bUV,r);
  vec4 c=photo(tex,cUV,r);
  return mix(a,a*.58+b*.25+c*.17,ghostOpacity);
}
vec4 renderMode(sampler2D tex,sampler2D other,vec2 p,float r,float r2,float m){
  if(m<.5)return camera(tex,p,r);
  if(m<1.5)return radialMirror(tex,p,r);
  if(m<2.5)return mirrorGrid(tex,p,r);
  if(m<3.5)return collage(tex,other,p,r,r2);
  if(m<4.5)return splitScene(tex,p,r);
  if(m<5.5)return vortex(tex,p,r);
  if(m<6.5)return rgbSplit(tex,p,r);
  return exposure(tex,p,r);
}
vec3 adjustPhotoColor(vec3 color){
  float luma=dot(color,vec3(.2126,.7152,.0722));
  color=mix(vec3(luma),color,photoSaturation);
  color=(color-.5)*photoContrast+.5;
  color*=vec3(1.+photoTemperature*.12,1.,1.-photoTemperature*.12);
  return clamp(color*photoBrightness,0.,1.);
}
void main(){
  vec2 p=v-.5;
  float vign=1.-.13*smoothstep(.28,.78,length(p*vec2(resolution.x/resolution.y,1.)));
  if(mode>=8.){
    vec4 layer=texture2D(reel,v);
    if(externalBackground){
      vec3 color=mix(adjustPhotoColor(layer.rgb),vec3(1.),flash);
      gl_FragColor=vec4(color*layer.a,layer.a);
      return;
    }
    vec3 background=camera(A,p,ratio.x).rgb;
    if(photoMix>0.)background=mix(background,camera(B,p,ratio.y).rgb,photoMix);
    background=mix(adjustPhotoColor(background)*vign,vec3(1.),flash);
    gl_FragColor=vec4(mix(background,adjustPhotoColor(layer.rgb),layer.a),1.);
    return;
  }
  vec4 col=renderMode(A,B,p,ratio.x,ratio.y,mode);
  if(photoMix>0.)col=mix(col,renderMode(B,A,p,ratio.y,ratio.x,mode),photoMix);
  float alpha=externalBackground?clamp(col.a,0.,1.):1.;
  vec3 color=adjustPhotoColor(col.rgb/max(alpha,.0001))*vign;
  color=mix(color,vec3(1.),clamp(flash,0.,1.));
  gl_FragColor=vec4(color*alpha,alpha);
}
`;function j(e,t,n,r,i,a,o=1){if(!t||!t.img||i<=0||a<=0)return;let s=t.texture.image;e.save(),e.globalAlpha=o,e.beginPath(),e.rect(n,r,i,a),e.clip();let c=Math.max(i/s.width,a/s.height),l=s.width*c,u=s.height*c;e.save(),e.globalAlpha=o*.72,e.filter=`blur(`+Math.max(10,Math.min(28,Math.min(i,a)*.035))+`px) brightness(.72) saturate(.82)`,e.drawImage(s,n+(i-l)/2,r+(a-u)/2,l,u),e.restore();let d=Math.min(i/s.width,a/s.height),f=s.width*d,p=s.height*d;e.filter=`none`,e.globalAlpha=o,e.drawImage(s,n+(i-f)/2,r+(a-p)/2,f,p),e.restore()}function M(e,t,n,r,i,a,o,s,c,l,u){e.clearRect(0,0,a,o);let d=r===8;if(d)j(e,t[n],a*.31,o*.1,a*.38,o*.8,u?1:.98),e.fillStyle=`rgba(5,7,11,.16)`;else if(!u){let r=t[n].texture.image,i=Math.max(a/r.width,o/r.height);e.save(),e.filter=`blur(18px) brightness(.48)`,e.globalAlpha=.16,e.drawImage(r,(a-r.width*i)/2,(o-r.height*i)/2,r.width*i,r.height*i),e.restore(),e.fillStyle=`rgba(4,6,10,.48)`}u||e.fillRect(0,0,a,o);let f=d?Math.min(a*(.235+s*.025),280):Math.min(a*(.56+s*.035),540),p=Math.min(f*l,a*(d?.27:.92)),m=d?Math.min(o*(.36+c*.035)*l,p*1.42):Math.min(o*(.65+c*.045)*l,p*1.28),h=m+(d?Math.max(14,o*(.022+s*.012)):Math.max(24,o*(.05+s*.018)));for(let n=0;n<(d?2:1);n++){let r=d?n===0?a*.035:a*.965-p:(a-p)/2,s=i*(d&&n===0?1:-1),c=Math.floor(s),l=(s-c)*h,u=d?n===0?-m:o-m:(o-m)/2;for(let i=Math.floor((-u-l-m)/h);;i++){let a=u+i*h+l;if(a>=o)break;if(a+m<=0)continue;let s=E(i-c+n*3,t.length),f=Math.abs(a+m/2-o/2)/(o*(d?.62:.85)),g=d?Math.max(.48,1-f*.34):Math.max(.28,1-f*.7);j(e,t[s],r,a,p,m,g)}}if(d){let t=e.createLinearGradient(a*.28,0,a*.72,0);t.addColorStop(0,`rgba(0,0,0,.18)`),t.addColorStop(.5,`rgba(0,0,0,0)`),t.addColorStop(1,`rgba(0,0,0,.18)`),e.fillStyle=t,e.fillRect(a*.28,0,a*.44,o)}return h}var N=class{static globalBackgroundPolicy=`inherit`;constructor(n){this.canvas=n,this.settings={mode:-1,strength:1,photoBrightness:1,photoSaturation:1,photoContrast:1,photoTemperature:0,flash:!0,demo:!1,ghostDistance:1,ghostOpacity:1,reelSize:1,reelSpeed:1,musicResponse:1,autoCutInterval:0,sensitivity:1.15,audioModulation:!0,auto:!0,transitionDuration:S},this.photos=[],this.generation=0,this.disposed=!1,this.resetState();try{if(this.renderer=new m({canvas:n,antialias:!1,alpha:!0}),this.renderer.setClearColor(527120),this.scene=new s,this.camera=new r,this.reel=document.createElement(`canvas`),this.reelContext=this.reel.getContext(`2d`),!this.reelContext)throw Error(`无法创建图片滚屏的绘图上下文`);this.reelTexture=new e(this.reel),this.reelTexture.generateMipmaps=!1,this.reelTexture.minFilter=t,this.material=new i({vertexShader:`varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:A,uniforms:{A:{value:null},B:{value:null},reel:{value:this.reelTexture},externalBackground:{value:!1},resolution:{value:new a},ratio:{value:new a},time:{value:0},beat:{value:0},strength:{value:1},photoBrightness:{value:1},photoSaturation:{value:1},photoContrast:{value:1},photoTemperature:{value:0},mode:{value:0},flash:{value:0},photoMix:{value:0},ghostDistance:{value:1},ghostOpacity:{value:1}}}),this.mesh=new o(new c(2,2),this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.onWindowResize(),this.setupGUI(),this.initPromise=this.loadPhotos(T)}catch(e){throw this.dispose(),e}}setupGUI(){this.guiContainer=f(`media4-gui-container`),this.scrollbarStyle=p(this.guiContainer.id),document.body.append(this.guiContainer),this.gui=new l({container:this.guiContainer,title:`4.图片特效`});let e=(e,t,n,r,i,a)=>{let o=this.settings[t];e.add(this.settings,t,n,r,i).name(a).onChange(e=>{this.settings[t]=Number.isFinite(e)?Math.min(r,Math.max(n,e)):o})};this.fileInput=document.createElement(`input`),this.fileInput.type=`file`,this.fileInput.accept=`image/*`,this.fileInput.multiple=!0,this.fileInput.hidden=!0,this.fileInput.onchange=()=>{this.loadPhotos(Array.from(this.fileInput.files)),this.fileInput.value=``},this.status=document.createElement(`div`),this.status.setAttribute(`role`,`status`),this.status.style.cssText=`padding:6px;font-size:12px`,this.effectStatus=document.createElement(`div`),this.effectStatus.style.cssText=this.status.style.cssText;let t={choose:()=>this.mediaSelection.choose?.()??this.fileInput.click(),next:()=>this.changePhoto(),examples:()=>this.mediaSelection.examples?.()??this.loadPhotos(T)},n=this.gui.addFolder(`图片选择`);this.mediaSelection={input:this.fileInput,container:n.$children,limit:100,load:async e=>{let t=this.photos;return await this.loadPhotos(e??T),t===this.photos?0:this.photos.length}},n.add(t,`choose`).name(`选择图片（最多 ${x} 张）`),n.add(t,`next`).name(`下一张`),n.add(t,`examples`).name(`恢复示例图片`),n.$children.append(this.fileInput,this.status);let r=this.gui.addFolder(`视觉`),i=r.add(this.settings,`mode`,_).name(`效果模式`);r.$children.append(this.effectStatus),e(r,`strength`,.2,1.8,.05,`特效强度`),e(r,`photoBrightness`,.75,1.35,.01,`图片亮度`),e(r,`photoSaturation`,0,2,.01,`图片饱和度`),e(r,`photoContrast`,.6,1.5,.01,`图片对比度`),e(r,`photoTemperature`,-1,1,.01,`图片色温`);let a=r.addFolder(`多重曝光设置`);e(a,`ghostDistance`,0,3,.05,`重影距离`),e(a,`ghostOpacity`,0,2,.05,`重影透明度`);let o=r.addFolder(`图片滚屏设置`);e(o,`reelSize`,.5,1.6,.05,`滚屏图片大小`),e(o,`reelSpeed`,0,2.5,.05,`滚屏速度`);let s=new Map([[a,!1],[o,!1]]);for(let e of s.keys())e.close().onOpenClose(()=>{this.settings.mode===-1&&s.set(e,!e._closed)});let c=()=>{let e=this.settings.mode,t=e===-1;a.show(t||e===7).open(t?s.get(a):e===7),o.show(t||e>=8).open(t?s.get(o):e>=8)};i.onChange(e=>{(!Number.isInteger(e)||e<-1||e>=v.length)&&(this.settings.mode=-1),this.lastChange=void 0,this.settings.mode>=0&&(this.mode=this.settings.mode),c(),this.syncEffectStatus()});let d=this.gui.addFolder(`转场`);e(d,`transitionDuration`,.18,3,.01,`时长 / 秒`),d.add(this.settings,`flash`).name(`闪光`);let m=this.gui.addFolder(`音频响应`);m.add(this.settings,`auto`).name(`自动切换`),m.add(this.settings,`audioModulation`).name(`音频调制`),m.add(this.settings,`sensitivity`,.5,2,.05).name(`起音灵敏度`).onChange(()=>this.onsetGate.reset()),e(m,`autoCutInterval`,0,10,.01,`最短间隔（秒，0 不限）`),e(m,`musicResponse`,0,2,.05,`音乐响应强度`),m.add(this.settings,`demo`).name(`无音乐演示`).onChange(()=>{this.lastChange=void 0,this.demoBeat=-1,this.pulse=0}),this.gui.hide(),c(),this.syncEffectStatus(),this.settingsButton=u(`media4-settings-button`),this.settingsButton.onclick=()=>this.gui._hidden?this.gui.show():this.gui.hide(),document.body.append(this.settingsButton)}resident=new Set;async loadDetail(e){if(this.detailBusy||!e.source||e.texture.image!==e.img)return;this.detailBusy=!0;let t;try{if(t=await createImageBitmap(e.source,{resizeWidth:e.width,resizeHeight:e.height}),!this.resident.has(e))return;let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height,n.getContext(`2d`).drawImage(t,0,0),e.texture.dispose(),e.texture.image=n,e.texture.needsUpdate=!0}catch{e.source=null}finally{t?.close(),this.detailBusy=!1}}releaseAlbum(){for(let e of this.photos)e.texture.dispose(),e.texture.image!==e.img&&(e.texture.image.width=0),e.img.width=0;this.resident.clear(),this.photos=[],this.material&&(this.material.uniforms.A.value=null,this.material.uniforms.B.value=null)}async loadPhotos(e){if(!e.length||this.disposed||this.initializationCancelled)return;this.cancelPhotoLoad();let r=this.generation,i=[],a=e.slice(0,x);this.status.textContent=`正在读取图片…`;for(let[e,o]of a.entries()){if(r!==this.generation)break;this.status.textContent=`正在读取图片 ${e+1}/${a.length}`;let s=typeof o!=`string`,c=new Image;this.loadingImage=c;let l;try{if(l=s?URL.createObjectURL(o):o,c.src=l,await c.decode(),r!==this.generation)break;let e=Math.max(c.naturalWidth,c.naturalHeight),u=Math.min(1,w/e),d=s&&a.length>8?Math.min(u,384/e):u,f=document.createElement(`canvas`);f.width=Math.max(1,Math.round(c.naturalWidth*d)),f.height=Math.max(1,Math.round(c.naturalHeight*d)),f.getContext(`2d`).drawImage(c,0,0,f.width,f.height);let p=new n(f);p.generateMipmaps=!1,p.minFilter=t,p.needsUpdate=!0,i.push({img:f,texture:p,ratio:c.naturalWidth/c.naturalHeight,source:d<u?o:null,width:Math.max(1,Math.round(c.naturalWidth*u)),height:Math.max(1,Math.round(c.naturalHeight*u))})}catch{}finally{this.loadingImage===c&&(this.loadingImage=null),s&&l&&URL.revokeObjectURL(l)}}if(r!==this.generation||!i.length){for(let e of i)e.texture.dispose(),e.img.width=0;r===this.generation&&(this.status.textContent=`未能读取图片`)}else this.releaseAlbum(),this.photos=i,this.resetState(),this.status.textContent=`已载入 ${i.length} 张图片`+(i.length<a.length?`，${a.length-i.length} 张未能读取`:``)+(e.length>x?`，超出上限的 ${e.length-x} 张已跳过`:``)}cancelPhotoLoad(){this.generation++,this.loadingImage?.removeAttribute(`src`),this.loadingImage=null}cancelInitialization(){this.initializationCancelled=!0,this.cancelPhotoLoad()}onsetGate=new C;resetState(){this.playback=null,this.time=0,this.previousTime=performance.now(),this.lastChange=void 0,this.cutTime=0,this.songTime=void 0,this.playbackId=void 0,this.sessionId=void 0,this.lastSequence=void 0,this.onsetGate.reset(),this.transition=null,this.flashAt=-1/0,this.flashStrength=0,this.mode=Math.max(0,this.settings.mode),this.remainingModes=[],this.syncEffectStatus(),this.current=0,this.next=0,this.reelPhase=0,this.pulse=0,this.eventCursor=void 0,this.demoBeat=-1}syncEffectStatus(){this.effectStatus&&(this.effectStatus.textContent=`当前效果：${v[this.mode]}`)}resetGuiDefaults(){this.mode=Math.max(0,this.settings.mode),this.remainingModes=[],this.syncEffectStatus()}setMusicPlayer(e){this.player!==e&&(this.player=e,this.eventCursor=void 0,this.pulse=0)}updateWithAudioData(e){if(!this.disposed){if(e?.isPlaying&&!e.playback?.seeking){let t=e.playback?.currentTime,n=e.audioEyes?.sessionId,r=t<=.25&&this.playback?.clock>t+.05;!this.playback||this.playback.track!==e.currentTrack||this.playback.session!==n||r?(this.resetState(),this.playback={track:e.currentTrack,session:n}):this.playback.paused&&(this.previousTime=performance.now(),this.playbackId=e.audioEyes?.playbackId,this.lastSequence=void 0),this.playback.clock=t,this.playback.paused=!1}else this.playback&&(this.playback.paused=!0);this.frame=e}}changePhoto(e=!1,t=0,n=0){if(!this.photos.length||!e&&this.photos.length<2)return;if(this.transition){if(e)return;this.current=this.next}this.next=(this.current+1)%this.photos.length;let r=e&&this.settings.audioModulation,i=r?D(n/.6):0,a=Math.max(.18,this.settings.transitionDuration*(r?1-.35*D(t):1)),o=this.settings.strength*(r?.5+.5*i:1);this.transition={start:this.cutTime,duration:a,auto:e,strength:o,manualPreview:!e&&this.playback?.paused},e&&this.mode===9&&(this.reelPhase=this.next);let s=e&&this.lastChange!==void 0&&this.cutTime-this.lastChange<.5;this.flashStrength=e?r?.12+.12*i:.24:.96,this.flashAt=this.settings.flash&&!s?this.time+(e?0:a*.68):-1/0,this.lastChange=this.cutTime}setExternalBackgroundEnabled(e){this.material.uniforms.externalBackground.value=e}onWindowResize(){let{width:e,height:t}=g(this.canvas);this.renderer.setPixelRatio(h(this.canvas,O)),this.renderer.setSize(Math.max(1,e),Math.max(1,t),!1)}render(){if(this.disposed)return;let e=performance.now();if(this.playback?.paused&&!this.settings.demo&&!this.transition?.manualPreview){this.previousTime=e,this.renderer.render(this.scene,this.camera);return}let t=Math.max(0,(e-this.previousTime)/1e3),n=Math.min(.05,t);this.previousTime=e,this.time+=t;let r=k(this.frame),{energy:i,bass:a,mid:o,high:s}=(r?this.frame.audioFeature?.animation:null)??{};i=D(i),a=D(a),o=D(o),s=D(s),!r&&!this.settings.demo&&(this.pulse=0);let c=!1,l=this.frame,u=l?.audioEyes,d=l?.playback?.currentTime,f=!this.settings.demo&&u?.input===`file`&&Number.isFinite(d),p=f?d-(this.songTime??d):t,m=f&&(l.playback.seeking||p<0||p>t*(l.playback.playbackRate||1)+.35||this.sessionId!==void 0&&u.sessionId!==this.sessionId);this.songTime=f?d:void 0,this.sessionId=u?.sessionId,m?(this.transition=null,this.next=this.current):this.transition&&!this.transition.auto?this.cutTime+=t:(!f||l.isPlaying)&&(this.cutTime+=p);let h=l?.audioFeature?.beat?.onset??0,g=u?.live?.sequence;(!r||m||this.playbackId!==u?.playbackId)&&(this.onsetGate.reset(),this.lastSequence=void 0,this.settings.demo||(this.lastChange=void 0)),this.playbackId=u?.playbackId;let _=!1;!r||m||this.settings.demo||g!=null&&g===this.lastSequence||(this.lastSequence=g,_=this.onsetGate.update(h,l.audioFeature?.energy?.rms,this.settings.sensitivity));let x=this.player?.readLiveAudioEvents(this.eventCursor);if(x&&(this.eventCursor=x.cursor??void 0,x.status!==`ok`&&!this.settings.demo&&(this.pulse=0),r&&!this.settings.demo)){let e=this.frame.audioEyes,t=e?.input===`file`,n=t?this.frame.playback.currentTime:e?.timeSec,r=.1*(t?this.frame.playback.playbackRate:1);for(let e of x.events){let t=n-e.timeSec;!Number.isFinite(t)||Math.abs(t)>r||(e.band===`bass`?this.pulse=Math.max(this.pulse,.35,Math.min(1.5,e.strength)):e.band===`mid`&&(this.pulse=Math.max(this.pulse,.35)))}}if(this.settings.demo){let e=this.time*1.8,t=Math.max(0,Math.cos(e*Math.PI*2));i=.22+.5*t**3,a=.9*t**8,o=.25+.25*Math.sin(this.time*2.1),s=.15+.2*Math.max(0,Math.sin(this.time*4.3));let n=Math.floor(e);c=n!==this.demoBeat,this.demoBeat=n,c&&(this.pulse=.85)}if(this.pulse*=Math.exp(-n*3.8),(c||_)&&this.photos.length&&this.settings.auto&&!this.transition&&(this.lastChange===void 0||this.cutTime-this.lastChange+1e-6>=this.settings.autoCutInterval)){if(this.settings.mode===-1){this.remainingModes.length||(this.remainingModes=v.map((e,t)=>t));let e=this.remainingModes.filter(e=>e!==this.mode),t=e.length?e:this.remainingModes,n=i>.55?y:b,r=t.filter(e=>n.has(e)),a=r.length?r:t;this.mode=a[Math.floor(Math.random()*a.length)],this.remainingModes.splice(this.remainingModes.indexOf(this.mode),1),this.syncEffectStatus()}this.changePhoto(!0,i,c?.6:h)}this.mesh.visible=this.photos.length>0,this.mesh.visible&&this.draw(n,i,a,o,s),this.renderer.render(this.scene,this.camera)}draw(e,t,n,r,i){let a=this.transition?D((this.cutTime-this.transition.start)/this.transition.duration):0;a===1&&(this.current=this.next,this.transition=null,a=0);let o=a*a*(3-2*a),s=this.photos[this.current],c=this.photos[this.next],l=this.photos[(this.next+1)%this.photos.length];for(let e of this.resident)e!==s&&e!==c&&e!==l&&(e.texture.dispose(),e.texture.image!==e.img&&(e.texture.image.width=0),e.texture.image=e.img,e.texture.needsUpdate=!0,this.resident.delete(e));for(let e of[s,c,l])this.resident.add(e),!this.detailBusy&&e.source&&e.texture.image===e.img&&this.loadDetail(e);let u=this.material.uniforms;u.A.value=s.texture,u.B.value=c.texture,u.ratio.value.set(s.ratio,c.ratio),this.renderer.getDrawingBufferSize(u.resolution.value),u.time.value=this.time;let d=this.settings.musicResponse;if(u.beat.value=this.pulse*d,u.strength.value=this.transition?.strength??this.settings.strength,u.photoBrightness.value=this.settings.photoBrightness,u.photoSaturation.value=this.settings.photoSaturation,u.photoContrast.value=this.settings.photoContrast,u.photoTemperature.value=this.settings.photoTemperature,u.mode.value=this.mode,u.photoMix.value=o,u.ghostDistance.value=this.settings.ghostDistance,u.ghostOpacity.value=this.settings.ghostOpacity,u.flash.value=this.settings.flash?Math.max(0,1-Math.abs(this.time-this.flashAt)/.105)*this.flashStrength:0,this.mode<8)return;let{x:f,y:p}=u.resolution.value,m=this.renderer.getPixelRatio();(this.reel.width!==f||this.reel.height!==p)&&(this.reelTexture.dispose(),this.reel.width=f,this.reel.height=p),this.reelContext.setTransform(m,0,0,m,0,0);let h=p/m,g=M(this.reelContext,this.photos,this.transition?.auto?this.next:this.current,this.mode,this.reelPhase,f/m,h,D(r*d),D(i*d),this.settings.reelSize,u.externalBackground.value),_=(this.mode===8?.18:.25)*h*(.55+d*(t*.92+n*.18+this.pulse*.2));this.reelPhase=E(this.reelPhase+e*_*this.settings.reelSpeed/g,this.photos.length),this.reelTexture.needsUpdate=!0}dispose(){this.disposed||(this.disposed=!0,this.mediaSelection?.dispose?.(),this.playback=null,this.cancelPhotoLoad(),this.frame=this.player=null,this.eventCursor=void 0,this.releaseAlbum(),this.reelTexture?.dispose(),this.reel&&(this.reel.width=0),this.material?.dispose(),this.mesh?.geometry.dispose(),this.scene?.clear(),this.renderer?.dispose(),d(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove())}};export{N as default};