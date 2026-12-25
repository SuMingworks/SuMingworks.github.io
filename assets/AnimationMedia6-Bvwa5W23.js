import{Kn as e,Ra as t,Vi as n,W as r,ca as i,co as a,pr as o,sa as s,uo as c,xt as l,zr as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{a as d,i as f,n as p,r as m,t as h}from"./GUIHelper-BEGkF_Fq.js";import{E as g}from"./dist-DKq6-tu0.js";import{n as _,r as v}from"./VisualizationApp-CO92nW_H.js";var y=100,b=Array.from({length:7},(e,t)=>`/assets/visualizations/AnimationMedia1/${String(t+1).padStart(3,`0`)}.png`),x=1920,S=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),C=()=>Math.min(window.devicePixelRatio||1,1.7),w=e=>e?.isPlaying===!0&&!e.playback?.seeking&&e.analysis?.status===`fresh`,T=class{constructor(){this.reset()}reset(){this.previous=0,this.armed=!0}update(e,t,n){let r=Math.max(0,Number.isFinite(e)?e:0),i=.08/Math.max(.5,n);if(!Number.isFinite(t)||t<.006)return this.previous=r,this.armed=!0,!1;r<=i*.4&&(this.armed=!0);let a=r>=i&&(this.armed||r-this.previous>=i*.5&&r>this.previous*1.35);return this.previous=r,a&&(this.armed=!1),a}},E={顺序轮换:-1,扫描拖影:0,胶片漏光:1,色差故障:2,画框穿梭:3,错拍三联画:4,纵向拉丝:5,冲击回弹:6,甩落相纸:7,胶卷滚动:8,碎片消散:9,对开折页:10,光圈快门:11},D=`
varying vec2 v;
uniform sampler2D A,B;
uniform sampler2D maskA,maskB;
uniform vec4 boundsA,boundsB;
uniform float feather,cleanup,backLight,portraitScale;
uniform bool externalBackground;
uniform vec2 ratio, resolution;
uniform float time,beat,progress,strength,flash,fill;
uniform vec2 framing;
uniform int mode;

float hash(vec2 p) {
  return fract(sin(dot(p,vec2(41.37,71.29)))*43758.5453);
}

// Work in short-edge units so rotations and streak lengths survive orientation changes.
vec2 screen() { return resolution/min(resolution.x,resolution.y); }
float silhouette(sampler2D maskTex,vec2 uv){
  vec2 border=min(uv,1.-uv);
  vec2 masks=texture2D(maskTex,uv).rg;
  float confidence=mix(masks.r,masks.g,cleanup);
  float threshold=.5+.055*cleanup;
  return smoothstep(threshold-feather,threshold+feather,confidence)
       * smoothstep(0.,.06,border.x)*smoothstep(0.,.11,1.-uv.y)*smoothstep(0.,.012,uv.y);
}
// Filter premultiplied layers together so blurred edges stay transparent.
vec4 photo(sampler2D tex,sampler2D maskTex,vec4 box,float aspect,vec2 q) {
  vec2 size=screen();
  if(box.z>0.){
    vec2 image=vec2(aspect,1.);
    vec2 subject=image*box.zw;
    float wide=smoothstep(.85,1.4,size.x/size.y);
    float drift=sin(time*.7);
    float scale=min(size.x*mix(.94,.55,wide)/subject.x,size.y*mix(.72,.96,wide)/subject.y);
    // Tight landscape headshots need extra height in tall viewports.
    float closeup=(1.-wide)*(1.-smoothstep(.30,.54,subject.y*scale/size.y));
    scale*=1.+.22*closeup;
    vec2 center=size*vec2(.19*wide+.009*drift,-.5)+vec2(0.,subject.y*scale*.5*portraitScale);
    vec2 uv=box.xy+(q-center)/(image*scale*portraitScale*(1.+beat*.032));
    vec2 bgCenter=size*vec2(-.20*wide-.024*drift,.24*(1.-wide));
    float zoom=min(size.x*1.38/subject.x,size.y*2.35/subject.y);
    zoom=max(zoom,closeup*.54*size.y/subject.y);
    float headOffset=min(.24,.5-(.5*size.y-bgCenter.y)/(subject.y*zoom)-.08);
    vec2 back=box.xy+vec2(0.,box.w*headOffset)+(q-bgCenter)/(image*zoom);
    vec3 base=vec3(.022,.026,.048)+vec3(.063,.054,.084)*exp(-3.*dot(q,q));
    vec4 rear=texture2D(tex,back);
    vec3 tint=rear.rgb*vec3(.82,.86,1.12);
    float fade=smoothstep(-.5,.12,q.y/size.y)*smoothstep(0.,.22,back.y);
    vec4 person=texture2D(tex,uv);
    vec4 bg=mix(externalBackground ? vec4(0.) : vec4(base,1.),vec4(tint,1.),
                backLight*silhouette(maskTex,back)*fade*rear.a);
    return mix(bg,vec4(person.rgb,1.),silhouette(maskTex,uv)*person.a);
  }
  vec2 fit=size/vec2(aspect,1.);
  vec2 cover=vec2(aspect,1.)*max(fit.x,fit.y);
  vec2 frame=mix(vec2(aspect,1.)*min(fit.x,fit.y),cover,fill);
  vec2 drift=vec2(sin(time*.64),cos(time*.51));
  vec2 pos=q/(1.+.035*beat+.04*fill)+drift*frame*.015*fill;
  vec2 uv=pos/frame+.5;
  vec2 edge=(.5-abs(uv-.5))*frame;
  float d=min(edge.x,edge.y);
  vec4 front=texture2D(tex,uv);
  if(d>.002 && front.a>.999) return front;
  float opacity=front.a*smoothstep(-.002,.002,d);
  if(externalBackground) return vec4(front.rgb*opacity,opacity);
  vec2 back=(q/1.28-.06*drift)/cover+.5;
  vec3 blur=vec3(0.);
  for(int i=0;i<9;i++){
    float a=float(i)*2.4;
    blur+=texture2D(tex,back+vec2(cos(a),sin(a))*.019*sqrt(float(i))/cover,4.).rgb;
  }
  vec3 bg=blur/9.*vec3(.39,.42,.51)*(1.-.46*exp(-abs(d)*38.));
  return vec4(mix(bg,front.rgb,opacity),1.);
}

mat2 turn(float angle){
  float c=cos(angle),s=sin(angle);
  return mat2(c,-s,s,c);
}
float extent(vec2 uv){return max(abs(uv.x),abs(uv.y));}

void main(){
  vec2 size=screen(), q=(v-.5)*size;
  float p=progress;
  float k=4.*p*(1.-p);
  float f=k*k*strength;
  float row=hash(vec2(floor(q.y*44.),1.))-.5;
  float blend=step(.5,p);
  vec2 smear=vec2(0.);
  vec3 light=vec3(0.);
  float shade=1.;
  if(mode==8){
    float y=v.y+smoothstep(0.,1.,p);
    blend=step(1.,y);
    q.y=(fract(y)-.5)*size.y;
    // Keep the rails fixed. A whole number of pitches makes the loop seamless.
    float rim=min(v.x,1.-v.x)*size.x;
    float rail=min(.062*size.x,.118);
    if(rim<rail){
      float pitch=size.y/max(1.,floor(size.y/(rail*.82)+.5));
      vec2 hole=vec2(rim-.5*rail,mod(q.y+.5*pitch,pitch)-.5*pitch);
      vec2 d=abs(hole)-vec2(rail*.245,pitch*.21);
      float edge=length(max(d,0.))+min(max(d.x,d.y),0.)-.048*rail;
      float pixel=1./min(resolution.x,resolution.y);
      gl_FragColor=vec4(mix(vec3(.86),vec3(.018),smoothstep(-.6*pixel,.6*pixel,edge)),1.);
      return;
    }
  }else if(p>0. && p<1.){
    if(mode==0){
      float line=v.y+.04*(v.x-.5)+1.12*smoothstep(.06,.53,p)-1.06;
      blend=smoothstep(-.006,.006,line);
      light=vec3(1.,.48,.14)*exp(-abs(line)*220.*size.y);
      light+=flash*vec3(.75,.045,.01)*exp(-90.*(p-.62)*(p-.62));
      q.x+=row*.13*f*blend;
      smear.x=.125*f*blend;
    }else if(mode==1){
      // A curved emulsion burn travels from the lower left corner.
      float x=length(v*vec2(.86,1.))+.035*sin(v.y*19.+p*6.)-.01*row-1.66*p+.16;
      blend=1.-smoothstep(-.045,.045,x);
      shade=1.-.63*exp(-19.*abs(x+.06));
      light=vec3(.88,.22,.04)*exp(-26.*abs(x))
           +flash*vec3(1.,.54,.18)*exp(-7.*abs(x))*k;
    }else if(mode==2){
      float band=hash(vec2(floor(v.y*12.),floor(p*7.)));
      blend=step(.19+.61*band,p);
      q.x+=f*(.032*row+.26*(band-.5)*step(.54,band));
      smear.x=.044*f;
      shade=1.-.26*k*step(.6,fract(q.y*175.));
    }else if(mode==3){
      float gate=pow(p,1.55);
      float r=extent(q/size)*2.;
      if(r<gate){
        q/=max(gate,.001);
        blend=1.;
      }else{
        // Stretch the old frame along four perspective walls.
        float depth=(r-gate)/max(.001,1.-gate);
        float ring=fract(4.*depth-2.*p);
        q*=mix(1.,(.64+.36*ring)/max(r,.001),k);
        shade=1.-k*(.74-.56*depth+.16*step(.96,ring));
        blend=0.;
      }
    }else if(mode==4){
      float panel=floor(v.x*3.)-1.;
      float phase=smoothstep(.08,.68,p-panel*.115);
      float spread=smoothstep(0.,.28,p)*(1.-smoothstep(.72,1.,p));
      q.x-=panel*size.x*.3333*spread;
      q.y+=panel*size.y*.09*spread;
      q/=1.+.22*spread*(1.-abs(panel));
      blend=step(.5,phase);
      shade=1.-spread*.34*abs(panel);
      shade*=1.-.88*spread*step(.495,abs(fract(v.x*3.)-.5));
    }else if(mode==5){
      float strand=hash(vec2(floor(q.x*88.),2.));
      float edge=v.y+.35*strand-1.45*p+.05;
      blend=1.-smoothstep(-.035,.035,edge);
      float pull=exp(-5.*abs(edge))*f;
      smear.y=.32*pull;
      q.y-=pull*(.2+.3*strand)*size.y;
    }else if(mode==6){
      float punch=smoothstep(.03,.31,p);
      float tail=clamp((p-.31)/.69,0.,1.);
      float rebound=cos(9.*tail)*pow(1.-tail,3.);
      blend=step(.31,p);
      q/=1.+strength*mix(.85*punch,.37*rebound,blend);
      smear=q*.25*strength*exp(-85.*(p-.31)*(p-.31))*k;
    }else if(mode==7){
      float drop=smoothstep(.27,1.,p);
      vec2 offset=vec2(.24*size.x*drop,-1.35*length(size)*drop*drop);
      vec2 paper=turn(.18*k+.62*drop)*(q-offset)/(1.-.27*smoothstep(0.,.38,p));
      float d=extent(paper/size)*2.;
      if(d<1.){
        q=paper;
        blend=0.;
        float rim=smoothstep(1.-.035*k,1.-.025*k+.0001,d);
        shade=1.-rim;
        light=vec3(.95,.91,.82)*rim;
      }else{
        blend=1.;
        shade=1.-.6*k*exp(-5.*(d-1.));
        q=turn(-.12*k)*q/(1.+.24*k);
      }
    }else if(mode==9){
      vec2 grid=turn(.43)*q*30.;
      vec2 tile=floor(grid);
      float seed=hash(tile);
      float age=smoothstep(0.,.32,p-.35*v.x-.32*seed);
      float radius=extent(turn(age*seed*4.)*(fract(grid)-.5));
      blend=step(.501*(1.-age),radius);
      q-=vec2(.38,.52*seed)*age*strength*(1.-blend);
      shade=1.-age*(1.-blend);
    }else if(mode==10){
      float open=smoothstep(0.,1.,p);
      float x=2.*abs(v.x-.5);
      if(x>open){
        float fold=(x-open)/(1.-open);
        q.x=sign(q.x)*fold*.5*size.x;
        q.y*=1.+.42*k*(1.-fold);
        shade=1.-k*(.7-.56*fold);
        blend=0.;
      }else{
        blend=1.;
        shade=1.-.6*k*pow(x/max(.001,open),5.);
      }
    }else{
      float angle=atan(q.y,q.x+.00001)+p*1.9;
      float blade=fract(angle*1.27324);
      float aperture=sqrt(abs(2.*p-1.));
      float radius=length(q)*2./length(size)*cos((blade-.5)*.7854);
      if(radius>aperture){
        shade=0.;
        light=vec3(.19,.21,.26)*(.2+.8*blade)*(1.-.55*radius)
             +vec3(.45,.35,.23)*exp(-90.*abs(radius-aperture))*k;
      }
      light+=vec3(1.,.94,.88)*flash*exp(-145.*(p-.5)*(p-.5));
    }
  }
  vec4 col=vec4(0.);
  int count=length(smear)>.001 ? (mode==2 ? 3 : 9) : 1;
  for(int i=0;i<count;i++){
    vec2 at=q+smear*(float(i)-float(count-1)*.5)*2./float(count);
    vec4 sampleColor=vec4(0.);
    if(blend<1.) sampleColor=photo(A,maskA,boundsA,ratio.x,at/framing.x);
    if(blend>0.) sampleColor=mix(sampleColor,photo(B,maskB,boundsB,ratio.y,at/framing.y),blend);
    if(count==3){
      col[i]=sampleColor[i];
      col.a=max(col.a,sampleColor.a);
    }
    else col+=sampleColor/float(count);
  }
  gl_FragColor=vec4(min(col.rgb*shade+light*col.a,vec3(col.a)),col.a);
}
`,O=class{static globalBackgroundPolicy=`inherit`;constructor(e){this.canvas=e,this.settings={mode:-1,strength:1,flash:!0,fill:!1,portrait:!0,feather:.28,cleanup:.85,backLight:.55,portraitScale:1,auto:!0,interval:0,duration:.4,sensitivity:1.15,audioModulation:!0,musicResponse:1},this.photos=[],this.generation=0,this.disposed=!1,this.resetState();try{this.renderer=new g({canvas:e,antialias:!1,alpha:!0}),this.renderer.setClearColor(527120),this.scene=new s,this.camera=new r,this.material=new i({vertexShader:`varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:D,uniforms:{externalBackground:{value:!1},A:{value:null},B:{value:null},maskA:{value:null},maskB:{value:null},boundsA:{value:new c},boundsB:{value:new c},feather:{value:.28},cleanup:{value:.85},backLight:{value:.55},portraitScale:{value:1},resolution:{value:new a},ratio:{value:new a},time:{value:0},beat:{value:0},strength:{value:1},mode:{value:0},flash:{value:1},fill:{value:0},progress:{value:0},framing:{value:new a(1,1)}}}),this.mesh=new o(new u(2,2),this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.onWindowResize(),this.setupGUI(),this.initPromise=this.loadPhotos(b)}catch(e){throw this.dispose(),e}}setupGUI(){this.guiContainer=m(`media6-gui-container`),this.scrollbarStyle=h(this.guiContainer.id),document.body.append(this.guiContainer),this.gui=new d({container:this.guiContainer,title:`6.卡点影集`});let e=(e,t,n,r,i,a)=>{let o=this.settings[t];e.add(this.settings,t,n,r,i).name(a).onChange(e=>{this.settings[t]=Number.isFinite(e)?Math.min(r,Math.max(n,e)):o})};this.fileInput=document.createElement(`input`),this.fileInput.type=`file`,this.fileInput.accept=`image/*`,this.fileInput.multiple=!0,this.fileInput.hidden=!0,this.fileInput.onchange=()=>{this.loadPhotos(Array.from(this.fileInput.files)),this.fileInput.value=``},this.status=document.createElement(`div`),this.status.setAttribute(`role`,`status`),this.status.style.cssText=`padding:6px;font-size:12px`;let t={choose:()=>this.mediaSelection.choose?.()??this.fileInput.click(),next:()=>this.changePhoto(),examples:()=>this.mediaSelection.examples?.()??this.loadPhotos(b)},n=this.gui.addFolder(`图片选择`);this.mediaSelection={input:this.fileInput,container:n.$children,limit:100,load:async e=>{let t=this.photos;return await this.loadPhotos(e??b),t===this.photos?0:this.photos.length}},n.add(t,`choose`).name(`选择图片（最多 ${y} 张）`),n.add(t,`next`).name(`下一张`),n.add(t,`examples`).name(`恢复示例图片`),n.$children.append(this.fileInput,this.status);let r=this.gui.addFolder(`视觉`);r.add(this.settings,`fill`).name(`普通图片铺满裁切`);let i=r.addFolder(`AI 分层写真`);i.add(this.settings,`portrait`).name(`自动抠图`).onChange(e=>{e?this.preparePortraits():this.stopPortraits()}),e(i,`cleanup`,0,1,.01,`背景残留清理`),e(i,`feather`,.05,.49,.01,`边缘柔化`),e(i,`backLight`,0,1,.01,`背景人像亮度`),e(i,`portraitScale`,.7,1.35,.01,`人物大小`),this.aiStatus=document.createElement(`div`),this.aiStatus.style.cssText=this.status.style.cssText,i.$children.append(this.aiStatus);let a=this.gui.addFolder(`转场`);a.add(this.settings,`mode`,E).name(`转场效果`),e(a,`duration`,.18,1.5,.01,`时长 / 秒`),e(a,`strength`,.3,1.5,.05,`形变强度`),a.add(this.settings,`flash`).name(`闪光`);let o=this.gui.addFolder(`音频响应`);o.add(this.settings,`auto`).name(`自动切换`),o.add(this.settings,`audioModulation`).name(`音频调制`),o.add(this.settings,`sensitivity`,.5,2,.05).name(`起音灵敏度`).onChange(()=>this.onsetGate.reset()),e(o,`interval`,0,10,.01,`最短间隔（秒，0 不限）`),e(o,`musicResponse`,0,2,.05,`低频推镜`),this.gui.hide(),this.settingsButton=f(`media6-settings-button`),this.settingsButton.onclick=()=>this.gui._hidden?this.gui.show():this.gui.hide(),document.body.append(this.settingsButton)}resident=new Set;releaseAlbum(){for(let e of this.photos)e.texture.dispose(),e.texture.image!==e.img&&(e.texture.image.width=0),e.img.width=0,e.mask?.dispose();this.resident.clear(),this.photos=[];for(let e of[`A`,`B`,`maskA`,`maskB`])this.material&&(this.material.uniforms[e].value=null)}stopPortraits(){this.worker?.terminate(),this.worker=null,this.cancelMask?.(),this.cancelMask=null,this.aiStatus&&(this.aiStatus.textContent=``)}async preparePortraits(){if(this.disposed||this.loadingImage||!this.photos.length||this.worker)return;let t;try{t=new Worker(new URL(`/assets/portrait.worker-1hR0QJ2K.js`,``+import.meta.url),{type:`module`}),this.worker=t;let r=new URL(`/`,document.baseURI).href;for(let[i,a]of this.photos.entries()){if(a.processed)continue;this.aiStatus.textContent=`正在抠图 ${i+1}/${this.photos.length}`;let o=this.photos.length>8?512:768,s=Math.min(1,o/Math.max(a.img.width,a.img.height)),c=await createImageBitmap(a.img,{resizeWidth:Math.max(1,Math.round(a.img.width*s)),resizeHeight:Math.max(1,Math.round(a.img.height*s))});if(t!==this.worker){c.close();return}let u,d=await new Promise((e,n)=>{u=setTimeout(()=>n(Error(`人像分割超时`)),2e4),this.cancelMask=()=>e(null),t.onmessage=({data:t})=>t?.error?n(Error(t.error)):e(t),t.onerror=n,t.postMessage({base:r,bitmap:c},[c])}).finally(()=>clearTimeout(u));if(t!==this.worker)return;if(a.processed=!0,!d)continue;let{bytes:f,width:p,height:m,bounds:h}=d,g=new l(f,p,m,n);g.flipY=!0,g.minFilter=g.magFilter=e,g.needsUpdate=!0,a.mask=g,a.bounds=h}this.aiStatus.textContent=`已分层 ${this.photos.filter(e=>e.mask).length}/${this.photos.length} 张，其余使用原图`}catch(e){t&&t!==this.worker||(console.warn(`人像分割不可用`,e),this.aiStatus.textContent=`分割不可用，保留原图`)}finally{t?.terminate(),t===this.worker&&(this.worker=null,this.cancelMask=null,this.previousTime=performance.now())}}async loadDetail(e){if(this.detailBusy||!e.source||e.texture.image!==e.img)return;this.detailBusy=!0;let t;try{if(t=await createImageBitmap(e.source,{resizeWidth:e.width,resizeHeight:e.height}),!this.resident.has(e))return;let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height,n.getContext(`2d`).drawImage(t,0,0),e.texture.dispose(),e.texture.image=n,e.texture.needsUpdate=!0}catch{e.source=null}finally{t?.close(),this.detailBusy=!1}}async loadPhotos(n){if(!n.length||this.disposed||this.initializationCancelled)return;this.cancelPhotoLoad();let r=this.generation,i=[],a=n.slice(0,y);this.status.textContent=`正在读取图片…`;for(let[n,o]of a.entries()){if(r!==this.generation)break;this.status.textContent=`正在读取图片 ${n+1}/${a.length}`;let s=typeof o!=`string`,c=new Image;this.loadingImage=c;let l;try{if(l=s?URL.createObjectURL(o):o,c.src=l,await c.decode(),r!==this.generation)break;let n=Math.min(window.screen.width,window.screen.height)<600?1280:x,u=Math.max(c.naturalWidth,c.naturalHeight),d=Math.min(1,n/u),f=s&&a.length>8?Math.min(d,512/u):d,p=document.createElement(`canvas`);p.width=Math.max(1,Math.round(c.naturalWidth*f)),p.height=Math.max(1,Math.round(c.naturalHeight*f)),p.getContext(`2d`).drawImage(c,0,0,p.width,p.height);let m=new t(p);m.generateMipmaps=!1,m.minFilter=e,m.needsUpdate=!0,i.push({img:p,texture:m,ratio:c.naturalWidth/c.naturalHeight,source:f<d?o:null,width:Math.max(1,Math.round(c.naturalWidth*d)),height:Math.max(1,Math.round(c.naturalHeight*d))})}catch{}finally{this.loadingImage===c&&(this.loadingImage=null),s&&l&&URL.revokeObjectURL(l)}}if(r!==this.generation||!i.length){for(let e of i)e.texture.dispose(),e.img.width=0;r===this.generation&&(this.status.textContent=`未能读取图片`,this.settings.portrait&&this.photos.some(e=>!e.processed)&&this.preparePortraits())}else this.stopPortraits(),this.releaseAlbum(),this.photos=i,this.resetState(),this.status.textContent=`已载入 ${i.length} 张图片`+(i.length===1?`，单张远近景循环`:``)+(i.length<a.length?`，${a.length-i.length} 张未能读取`:``)+(n.length>y?`，超出上限的 ${n.length-y} 张已跳过`:``),this.settings.portrait&&await this.preparePortraits()}cancelPhotoLoad(){this.stopPortraits(),this.generation++,this.loadingImage?.removeAttribute(`src`),this.loadingImage=null}cancelInitialization(){this.initializationCancelled=!0,this.cancelPhotoLoad()}onsetGate=new T;resetState(){this.playback=null,this.previousTime=performance.now(),this.time=this.current=this.cycle=0,this.lastCutSec=void 0,this.closeShot=!1,this.songTime=void 0,this.sessionId=void 0,this.transition=null,this.onsetGate.reset(),this.lastSequence=void 0,this.frame=null}changePhoto(e=!0,t=0,n=0){if(!this.photos.length||this.transition)return;let{duration:r,mode:i,strength:a,audioModulation:o}=this.settings,s=o&&!e,c=s?S(t/.6):0;this.transition={start:this.time,manualPreview:e&&this.playback?.paused,manual:e,duration:Math.max(.18,r*(s?1-.35*S(n):1)),strength:s?S(.5+c*.5)*a:a,fast:!e&&this.lastCutSec!==void 0&&this.time-this.lastCutSec<.5,mode:i<0?this.cycle++%(Object.keys(E).length-1):i}}updateWithAudioData(e){if(!this.disposed){if(e?.isPlaying&&!e.playback?.seeking){let t=e.playback?.currentTime,n=e.audioEyes?.sessionId,r=t<=.25&&this.playback?.clock>t+.05;!this.playback||this.playback.track!==e.currentTrack||this.playback.session!==n||r?(this.resetState(),this.playback={track:e.currentTrack,session:n}):this.playback.paused&&(this.previousTime=performance.now(),this.playbackId=e.audioEyes?.playbackId,this.lastSequence=void 0),this.playback.clock=t,this.playback.paused=!1}else this.playback&&(this.playback.paused=!0);this.frame=e}}setExternalBackgroundEnabled(e){this.material.uniforms.externalBackground.value=e}onWindowResize(){let{width:e,height:t}=v(this.canvas);this.renderer.setPixelRatio(_(this.canvas,C)),this.renderer.setSize(Math.max(1,e),Math.max(1,t),!1)}render(){if(this.disposed||!this.photos.length)return;let e=performance.now();if(this.playback?.paused&&!this.transition?.manualPreview){this.previousTime=e,this.renderer.render(this.scene,this.camera);return}let t=Math.max(0,e-this.previousTime)/1e3;this.previousTime=e;let n=this.frame,r=w(n),i=n?.audioEyes?.input===`file`,a=i?n.playback?.currentTime:n?.audioEyes?.timeSec,o=i&&Number.isFinite(a)&&(n.playback.duration>0||n.isPlaying||this.songTime!==void 0),s=o?a-(this.songTime??a):t,c=n?.audioEyes?.sessionId,l=o&&(n.playback.seeking||s<0||s>t*(n.playback.playbackRate||1)+.35||this.sessionId!==void 0&&c!==this.sessionId),u=this.sessionId!==c;this.sessionId=c,this.songTime=o?a:void 0;let d=o&&!n.isPlaying;l?this.transition=null:(!d||this.transition?.manual)&&(this.time+=d?t:s);let f=this.settings,p=n?.audioEyes?.playbackId;(l||u||!r||this.playbackId!==p)&&(this.onsetGate.reset(),this.lastSequence=void 0,this.lastCutSec=void 0),this.playbackId=p;let m=n?.audioEyes?.live?.sequence,h=n?.audioFeature;if(r&&!l&&h&&(m==null||m!==this.lastSequence)){this.lastSequence=m;let e=h.beat?.onset??0;this.onsetGate.update(e,h.energy?.rms,f.sensitivity)&&f.auto&&!this.transition&&(this.lastCutSec===void 0||this.time-this.lastCutSec+1e-6>=f.interval)&&(this.changePhoto(!1,e,h.animation?.energy),this.lastCutSec=this.time)}this.transition&&this.time-this.transition.start+1e-6>=this.transition.duration&&(this.photos.length===1&&(this.closeShot=!this.closeShot),this.current=(this.current+1)%this.photos.length,this.transition=null);let g=this.transition,_=g?S((this.time-g.start)/g.duration):0,v=(this.current+1)%this.photos.length,y=this.photos[this.current],b=this.photos[v],x=this.material.uniforms;if(y===b){let e=1.22+.04*Math.sin(this.time*1.3);x.framing.value.set(this.closeShot?e:1,this.closeShot?1:e)}else x.framing.value.set(1,1);let C=(this.current+this.photos.length-1)%this.photos.length;for(let e of this.resident)e!==y&&e!==b&&e!==this.photos[C]&&(e.texture.dispose(),e.texture.image!==e.img&&(e.texture.image.width=0),e.texture.image=e.img,e.texture.needsUpdate=!0,e.mask?.dispose(),e.mask&&(e.mask.needsUpdate=!0),this.resident.delete(e));for(let[e,t]of[[y,`A`],[b,`B`]]){this.resident.add(e),!this.detailBusy&&e.source&&e.texture.image===e.img&&this.loadDetail(e);let n=f.portrait&&e.mask;x[`mask`+t].value=n?e.mask:null;let r=x[`bounds`+t].value;n?r.fromArray(e.bounds):r.set(0,0,0,0)}x.cleanup.value=f.cleanup,x.feather.value=f.feather,x.backLight.value=f.backLight,x.portraitScale.value=f.portraitScale,x.A.value=y.texture,x.B.value=b.texture,x.ratio.value.set(y.ratio,b.ratio),this.renderer.getDrawingBufferSize(x.resolution.value),x.time.value=this.time,x.beat.value=r?S(n.audioFeature?.animation?.bass)*f.musicResponse:0,x.mode.value=g?.mode??f.mode,x.progress.value=_*_*(3-2*_),x.flash.value=Number(f.flash&&!g?.fast),x.fill.value=Number(f.fill),x.strength.value=g?.strength??f.strength,this.renderer.render(this.scene,this.camera)}dispose(){this.disposed||(this.disposed=!0,this.mediaSelection?.dispose?.(),this.playback=null,this.cancelPhotoLoad(),this.frame=null,this.releaseAlbum(),this.material?.dispose(),this.mesh?.geometry.dispose(),this.scene?.clear(),this.renderer?.dispose(),p(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove())}};export{O as default};