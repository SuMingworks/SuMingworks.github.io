import{B as e,Gi as t,Kt as n,Lr as r,ca as i,co as a,lo as o,lr as s,or as c,pr as l,sa as u,uo as d}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as f,n as p,r as m}from"./VisualizationApp-CO92nW_H.js";import{t as h}from"./AnimationInputListeners-De6hKk6V.js";import{E as g,_,g as v,v as y}from"./dist-DKq6-tu0.js";import{t as b}from"./AnimationCameraControls-DVq7QHF1.js";import{t as ee}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as te,i as ne,n as re,r as ie,t as ae}from"./GUIHelper-BEGkF_Fq.js";import{c as oe,h as se,r as ce}from"./PerceptualColor-Ddu7JU1C.js";var x=()=>{},le=class{static globalBackgroundPolicy=`inherit`;constructor(e,t={}){this.canvas=e,this.globalBackgroundPolicy=`inherit`,this.events=new AbortController;try{this.init(t)}catch(e){throw this.dispose(),e}}init(re={}){let x=this.canvas;if(this.disposed||this.renderer)return;let le=this.events,S=(e,t,n)=>h(e,t,n,{signal:le.signal}),C=!1,w=null,T=-1/0,ue={density:96,spread:1,flow:.3,wave:.8,propagation:1.65,glow:.6,bloomRadius:.65,bloomThreshold:.62,audioResponse:1,audioUndulation:.65,colorReactivity:1,saturationBoost:.5,colorSpeed:5},E=this.settings={...ue,...re},de={density:[48,160],spread:[.65,1.4],flow:[0,1.2],wave:[0,1.6],propagation:[.5,4],glow:[0,3],bloomRadius:[0,1],bloomThreshold:[0,1],audioResponse:[0,2],audioUndulation:[0,2],colorReactivity:[0,3],saturationBoost:[0,2],colorSpeed:[1,12]},D=()=>{for(let[e,[t,n]]of Object.entries(de))E[e]=s.clamp(Number.isFinite(E[e])?E[e]:ue[e],t,n);E.density=Math.round(E.density)};D();let O=this.renderer=new g({canvas:this.canvas,antialias:!1,alpha:!0,powerPreference:`high-performance`});O.setClearColor(0,1);let fe=()=>Math.min(window.devicePixelRatio||1,1.35);O.setPixelRatio(p(x,fe));let k=m(x);O.setSize(Math.max(1,k.width),Math.max(1,k.height),!1),O.toneMapping=4,O.toneMappingExposure=1.2;let pe=this.scene=new u,A=this.camera=new r(37,1,.1,100),j=this.controls=new b(A,O.domElement);j.enableDamping=!0,j.dampingFactor=.055,j.enablePan=!0,j.enableRotate=!0,j.enableZoom=!0,j.mouseButtons={LEFT:c.ROTATE,MIDDLE:c.DOLLY,RIGHT:c.PAN},j.minDistance=7,j.maxDistance=35;let M=this.composer=new y(O);M.addPass(new _(pe,A));class me extends ee{setSize(e,t){super.setSize(Math.max(1,Math.round(e*.65)),Math.max(1,Math.round(t*.65)))}}let N=this.bloom=new me(new a(k.width,k.height),E.glow,E.bloomRadius,E.bloomThreshold);M.addPass(N),M.addPass(new v);let P=0,F=0,I=null,L=1.8,R=0,z,B=Array.from({length:8},()=>new d(0,0,0,-100)),V=new Float32Array(8),H=Array.from({length:8},()=>new d),he=new Float32Array(8),ge=new a;O.getDrawingBufferSize(ge);let U=this.uniforms={uBlue:{value:new o},uViolet:{value:new o},uPink:{value:new o},uHighlight:{value:new o},uGold:{value:new o},uAudioLight:{value:1},uColorFlow:{value:0},uPhase:{value:0},uSpread:{value:1},uWave:{value:E.wave},uAudioWave:{value:0},uAudioPhase:{value:0},uBands:{value:new a},uAccent:{value:0},uResolution:{value:ge},uPixelRatio:{value:O.getPixelRatio()},uPulse:{value:H},uPower:{value:he},uCount:{value:0}},_e=this.material=new i({uniforms:U,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,vertexShader:`
uniform float uPhase,uSpread,uWave,uAudioWave,uAudioPhase;
uniform vec2 uBands;uniform float uAccent;
uniform vec4 uPulse[8];uniform float uPower[8];uniform int uCount;
vec2 waveAt(vec3 p){
 float displacement=0.0,light=0.0;
 for(int i=0;i<8;i++){
  if(i>=uCount)break;
  float front=length(p-uPulse[i].xyz)-uPulse[i].w;
  if(abs(front)>1.8)continue;
  float envelope=exp(-front*front*2.4);
  displacement+=sin(front*5.8)*envelope*uPower[i];
  light+=envelope*uPower[i];
 }
 return vec2(displacement,light);
}

attribute vec2 aParam;
attribute vec3 aDu,aDv;
attribute vec2 aDirection;
attribute float aSide,aFamily,aLevel;
uniform vec2 uResolution;uniform float uPixelRatio;
varying float vSide,vAlpha,vLight;
varying vec2 vParam; varying float vGold;
void main(){
 vec2 q=aParam; vParam=q;
 // Base shape and derivatives are uploaded once, not reconstructed per frame.
 vec3 p=position;
 float rimDistance=(q.y-2.65)/.84;
 float rim=exp(-rimDistance*rimDistance);
 p.y+=.055*sin(q.y*2.2-uPhase*.65+q.x)*rim;
 // Sustained music drives a broad, smooth deformation independently of impulses.
 float audioWave=.7*sin(q.x*2.0+q.y*1.8-uAudioPhase)
                +.3*sin(q.x*3.0-q.y*.9+uAudioPhase*.6);
 p.y+=audioWave*uAudioWave*(.35+.65*rim);
 // Separate frequency roles make musical changes visible without waiting for a traveling wave.
 p.y+=sin(q.x*3.0-q.y*2.4+uAudioPhase)*uBands.x*.22*(.3+.7*rim);
 p.y+=sin(q.x*12.0+q.y*9.0-uAudioPhase*2.0)*uBands.y*.055;
 p.y+=rim*uAccent*.24;
 vec2 w=vec2(0.0);
 if(uWave>0.001 && uCount>0)w=waveAt(p);
 p.y+=w.x*uWave*.65;
 p.xz+=normalize(p.xz+vec2(.0001))*w.x*uWave*.08;
 p*=uSpread;
 vec3 normal=normalize(cross(aDv,aDu));
 vec3 wp=(modelMatrix*vec4(p,1.0)).xyz;
 vec3 wn=normalize(mat3(modelMatrix)*normal);
 vec3 eye=normalize(cameraPosition-wp);
 float facing=abs(dot(wn,eye));
 float diffuse=abs(dot(wn,normalize(vec3(-.4,.9,.55))));
 float ridgeDistance=(q.y-2.65)/.47;
 float ridge=exp(-ridgeDistance*ridgeDistance);
 float outer=1.0-smoothstep(3.8,4.8,q.y);
 float inner=smoothstep(.72,1.65,q.y);
 float depth=clamp((viewMatrix*vec4(wp,1.0)).z/-19.0,.20,1.0);
 float spatial=.54+.46*sin(q.x+.6);
 // Spatial palette is evaluated per fragment; CPU updates only five shared anchors.
 // Reuse the same local wave for lighting and deformation.
 float fine=mod(aLevel,12.0)<.5?1.25:.72;
 float illumination=(.20+.52*diffuse+.26*(1.0-facing)*(1.0-facing))*(.48+ridge*.75)*fine;
 float flowing=.5+.5*sin(q.x*2.0-q.y*.8-uPhase*.7);
 illumination*=.82+.18*flowing;
 float gold=step(.96,fract(aLevel*.381966))*pow(max(0.0,cos(q.x-1.0)),32.0)*ridge;

 float sparkle=pow(.5+.5*sin(q.x*15.0+q.y*11.0-uAudioPhase*2.0),8.0);
 vGold=gold; vLight=illumination*(1.0+min(w.y,1.6)*uWave*.48+uAccent*.32+sparkle*uBands.y*.65)*2.1;
 vAlpha=inner*outer*(.58+.42*spatial)*(aFamily>.5?.17:.86)*clamp(1.30-depth*.45,.6,1.0);
 // Camera-facing strips give continuous, antialiased subpixel-width filaments.
 vec3 tangent=(aDirection.x*aDu+aDirection.y*aDv)*uSpread;
 vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.0);
 vec4 ahead=projectionMatrix*modelViewMatrix*vec4(p+tangent,1.0);
 vec2 screenDirection=(ahead.xy/ahead.w-clip.xy/clip.w)*uResolution;
 vec2 across=normalize(vec2(-screenDirection.y,screenDirection.x)+vec2(.000001));
 float width=(aFamily>.5?1.0:1.65)*uPixelRatio;
 clip.xy+=across*aSide*width/uResolution*clip.w;
 gl_Position=clip;vSide=aSide;
}`,fragmentShader:`
varying float vSide,vAlpha,vLight;
varying vec2 vParam; varying float vGold;
uniform vec3 uBlue,uViolet,uPink,uHighlight,uGold;
uniform float uAudioLight,uColorFlow;
void main(){
 vec3 color=mix(uBlue,uViolet,smoothstep(-.8,.5,sin(vParam.x+.3+uColorFlow)));
 color=mix(color,uPink,smoothstep(-.15,.85,cos(vParam.x-.8+uColorFlow*.73)));
 float ridgeDistance=(vParam.y-2.65)/.47;
 float ridge=exp(-ridgeDistance*ridgeDistance);
 color=mix(color,uHighlight,ridge*.23);
 color=mix(color,uGold,vGold*.88);
 vec3 radiance=color*vLight*uAudioLight;
 // Scale channels together to preserve hue in bright overlapping filaments.
 float peak=max(radiance.r,max(radiance.g,radiance.b));
 radiance*=1.0/(1.0+max(0.0,peak-1.0)*.4);
 float aa=max(fwidth(vSide),.08);
 float coverage=1.0-smoothstep(max(0.0,1.0-aa),1.0,abs(vSide));
 gl_FragColor=vec4(radiance,coverage*vAlpha);
}`}),ve=null,ye=()=>{D();let t=[],r=[],i=[],a=[],o=[],s=[],c=[],u=[],d=[],f=0;function p(e,n,l,p,m){let h=f;for(let g=0;g<=e;g++){let _=n(g/e),v=be(_[0],_[1]),y=be(_[0]+.003,_[1]),b=be(_[0],_[1]+.003);for(let e of[-1,1])c.push(v.x,v.y,v.z),u.push(y.x-v.x,y.y-v.y,y.z-v.z),d.push(b.x-v.x,b.y-v.y,b.z-v.z),t.push(_[0],_[1]),r.push(...l),i.push(e),a.push(p),o.push(m),f++;if(g<e){let e=h+g*2;s.push(e,e+1,e+2,e+1,e+3,e+2)}}}let m=E.density;for(let e=0;e<m;e++){let t=.72+e/(m-1)*4.08;p(224,e=>[e*Math.PI*2,t],[1,0],0,e)}for(let e=0;e<24;e++){let t=e/24*Math.PI*2;p(80,e=>[t,.74+e*4.04],[0,1],1,e)}let h=new e;if(h.setAttribute(`position`,new n(c,3)),h.setAttribute(`aDu`,new n(u,3)),h.setAttribute(`aDv`,new n(d,3)),h.setAttribute(`aParam`,new n(t,2)),h.setAttribute(`aDirection`,new n(r,2)),h.setAttribute(`aSide`,new n(i,1)),h.setAttribute(`aFamily`,new n(a,1)),h.setAttribute(`aLevel`,new n(o,1)),h.setIndex(s),z){let e=z.geometry;z.geometry=h,e.dispose()}else z=this.field=new l(h,_e),z.rotation.set(.07,.32,-.1),z.frustumCulled=!1,pe.add(z);ve=E.density};function be(e,t){let n=xe(e,t);return n.y-=.055*Math.sin(t*2.2-F*.65+e)*Math.exp(-(((t-2.65)/.84)**2)),n}function xe(e,t){let n=Math.exp(-(((t-2.65)/.84)**2)),r=Math.exp(-(((t-1.3)/.7)**2)),i=(e,t,n)=>{let r=s.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)},a=Math.sin(e*2+.55)+.36*Math.sin(e*3-1.1),c=1.3*n-.65*r-.2*t+a*(.22+.48*i(1.4,4.8,t))+.27*Math.sin(e+1.1)*n+.055*Math.sin(t*2.2-F*.65+e)*n,l=t*(1+.065*Math.cos(e*3+.4))+.13*Math.sin(e*2)*n,u=e+.11*Math.sin(t*.9+e);return new o(l*Math.cos(u)*1.12,c,l*Math.sin(u)*.95)}function W(e,t=1){if(C)return;let n=e?.isVector3?e:new o(...Array.isArray(e)?e:[2.5,0,0]);[n.x,n.y,n.z,t].every(Number.isFinite)&&(B[R].set(n.x,n.y,n.z,P),V[R]=s.clamp(t,0,2),R=(R+1)%8)}let Se=15.5,Ce=1;function we(e,t){A.aspect=e/t;let n=s.degToRad(A.fov*.5);A.zoom=Math.min(1,Se*Math.tan(n)*A.aspect/6),A.updateProjectionMatrix(),Ce=.9+.1*s.smoothstep(Math.min(e,t),420,760)}function Te(){A.position.copy(new o(7.2,8.4,11.5).normalize().multiplyScalar(Se)),j.target.set(0,-.25,0),j.update()}this.guiContainer=ie(`Animation82-gui-container`),this.scrollbarStyle=ae(`Animation82-gui-container`),document.body.appendChild(this.guiContainer);let G=this.gui=new te({title:`10.弦波共振`,container:this.guiContainer,width:285}),Ee=G.addFolder(`场域形态`);Ee.add(E,`density`,48,160,1).name(`曲线密度`).onFinishChange(()=>{!this.loadingPreferences&&E.density!==ve&&ye()}),Ee.add(E,`spread`,.65,1.4,.01).name(`舒展程度`);let K=G.addFolder(`流动与波动`);K.add(E,`flow`,0,1.2,.01).name(`流动速度`),K.add(E,`wave`,0,1.6,.01).name(`波动强度`),K.add(E,`propagation`,.5,4,.05).name(`传播速度`);let q=G.addFolder(`泛光效果`);q.add(E,`glow`,0,3,.01).name(`泛光强度`),q.add(E,`bloomRadius`,0,1,.01).name(`泛光半径`),q.add(E,`bloomThreshold`,0,1,.01).name(`泛光阈值`);let J=G.addFolder(`音频响应`);J.add(E,`audioResponse`,0,2,.05).name(`形变响应强度`),J.add(E,`audioUndulation`,0,2,.05).name(`持续起伏强度`),J.add(E,`colorReactivity`,0,3,.05).name(`旋律色彩流动`),J.add(E,`saturationBoost`,0,2,.05).name(`低频饱和增强`),J.add(E,`colorSpeed`,1,12,.1).name(`变色响应速度`),G.hide(),[Ee,K,q,J].forEach(e=>e.open()),ye(),Te();for(let e of G.controllersRecursive())e.onChange(()=>{D(),Ie()});this.settingsButton=ne(`Animation82-settings-button`),S(this.settingsButton,`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?G.show():G.hide()}),document.body.appendChild(this.settingsButton);let Y=new Map,X=!1,Z=()=>{Y.clear(),X=!1};S(window,`blur`,Z),S(O.domElement,`pointerdown`,e=>{Y.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:!1,button:e.button}),Y.size>1&&(X=!0)}),S(O.domElement,`pointermove`,e=>{let t=Y.get(e.pointerId);t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>=6&&(t.moved=!0)}),S(O.domElement,`pointercancel`,Z),S(O.domElement,`pointerup`,e=>{let n=Y.get(e.pointerId);Y.delete(e.pointerId);let r=e.button===0&&n&&n.button===0&&!n.moved&&!X&&Math.hypot(e.clientX-n.x,e.clientY-n.y)<6;if(Y.size===0&&(X=!1),!r)return;let i=O.domElement.getBoundingClientRect(),o=new t;o.setFromCamera(new a((e.clientX-i.left)/i.width*2-1,1-(e.clientY-i.top)/i.height*2),A);let s=null,c=1/0;z.updateMatrixWorld();for(let e=0;e<120;e++)for(let t=0;t<36;t++){let n=e/120*Math.PI*2,r=.8+t/35*3.85,i=xe(n,r),a=Math.exp(-(((r-2.65)/.84)**2)),l=.7*Math.sin(n*2+r*1.8-Q.wavePhase)+.3*Math.sin(n*3-r*.9+Q.wavePhase*.6);i.y+=l*U.uAudioWave.value*(.35+.65*a),i.y+=Math.sin(n*3-r*2.4+Q.wavePhase)*U.uBands.value.x*.22*(.3+.7*a)+Math.sin(n*12+r*9-Q.wavePhase*2)*U.uBands.value.y*.055+a*U.uAccent.value*.24;let u=i.clone(),d=U.uWave.value;if(d>.001&&U.uCount.value>0){let e=0;for(let t=0;t<U.uCount.value;t++){let n=H[t],r=Math.hypot(i.x-n.x,i.y-n.y,i.z-n.z)-n.w;Math.abs(r)>1.8||(e+=Math.sin(r*5.8)*Math.exp(-r*r*2.4)*he[t])}i.y+=e*d*.65;let t=e*d*.08/Math.hypot(i.x+1e-4,i.z+1e-4);i.x+=(i.x+1e-4)*t,i.z+=(i.z+1e-4)*t}let f=i.multiplyScalar(U.uSpread.value).applyMatrix4(z.matrixWorld),p=o.ray.distanceSqToPoint(f);p<c&&(c=p,s=u)}s&&c<1.3&&W(s,1.35)});let De=ce({Blue:`#193cba`,Violet:`#8132cb`,Pink:`#ef568f`,Highlight:`#f8a4c4`,Gold:`#ffb359`}),Oe=Object.freeze({bass:0,mid:0,high:0,motion:0,energy:0,hue:0,saturation:1,light:1,colorPhase:0,wavePhase:0,colorFlow:0,accent:0}),Q={...Oe},$=!1,ke=0,Ae=0,je=-1/0;function Me(){for(let[e,t]of Object.entries(De)){let[n,r]=se(t[1],t[2],Q.hue+Q.accent*E.colorReactivity*(e===`Highlight`||e===`Gold`?.065:.012)),i=oe([t[0],n*Q.saturation,r*Q.saturation]);U[`u`+e].value.set(...i)}U.uAudioLight.value=Q.light*(1+Q.accent*.18),U.uColorFlow.value=Q.colorFlow}function Ne(){Object.assign(Q,Oe),$=!1,ke=Ae=0,je=-1/0,V.fill(0),R=0,B.forEach(e=>e.w=-100),U.uCount.value=0,L=P+1.8,Me(),Ie()}function Pe(e,t,n){if(C)return;n=s.clamp(Number.isFinite(n)?n:1/60,0,.1),t=Number.isFinite(t)?t:performance.now();let r=e?.isPlaying?e.audioFeature?.animation:null;$=!!r&&(e.audioFeature.energy?.rms??1)>=.008&&(r.energy>.001||r.bass>.001||r.mid>.001||r.high>.001);let i=(e,t=1)=>$&&Number.isFinite(r[e])?s.clamp(r[e],0,t):0,a=i(`bass`),o=i(`mid`),c=i(`high`),l=o*.62+c*.3+i(`variation`)*.25;$&&(Q.colorPhase=(Q.colorPhase+n*l*1.35)%(Math.PI*200)),$&&(Q.wavePhase=(Q.wavePhase+n*(.9+i(`motion`)*1.1))%(Math.PI*10));let u=Q.colorPhase,d=E.colorReactivity,f={bass:a,mid:o,high:c,motion:i(`motion`),energy:i(`energy`),hue:$?(Math.sin(u)*.3+Math.sin(u*.43)*.12+(c-o)*.1)*d:0,colorFlow:$?(Math.sin(u*.67)*1.25+Math.sin(u*.29)*.45)*d:0,saturation:1+a*E.saturationBoost,light:1+i(`energy`)*.22+c*.18};for(let e of Object.keys(f)){if([`bass`,`mid`,`high`,`energy`,`motion`,`light`].includes(e)){Q[e]=f[e];continue}let t=$?E.colorSpeed:1/.18;Q[e]+=(f[e]-Q[e])*(1-Math.exp(-t*n))}let p=i(`kick`,2),m=i(`snare`,1.5);Q.accent=Math.max(p,m*.7);let h=p>.12&&(ke<=.12||p-ke>.08),g=m>.1&&(Ae<=.1||m-Ae>.07);(h||g)&&t-je>110&&(W(xe(F+(g?2.4:.7),h?2.45:3.3),(.25+(h?p:m*.75)*.85)*E.audioResponse),je=t),ke=p,Ae=m,Me()}function Fe(){let e=0;for(let t=0;t<8;t++){let n=P-B[t].w;n<0||n>12||V[t]<=0||(H[e].copy(B[t]),H[e].w=n*E.propagation,he[e]=V[t]*Math.exp(-n*.34),e++)}U.uCount.value=e}function Ie(){U.uPhase.value=F,U.uAudioPhase.value=Q.wavePhase,U.uBands.value.set(Q.mid,Q.high).multiplyScalar(E.audioResponse*E.audioUndulation),U.uAccent.value=Q.accent*E.audioResponse,U.uAudioWave.value=E.audioUndulation*E.audioResponse*(Q.bass*.6+Q.energy*.4)*.55,U.uSpread.value=E.spread*(1+(Q.bass*.075+Q.accent*.045)*E.audioResponse),U.uWave.value=E.wave*(1+Q.energy*E.audioResponse*.45),N.strength=E.glow*(1+Q.accent*E.audioResponse*.12),N.radius=E.bloomRadius,N.threshold=E.bloomThreshold,N.enabled=E.glow>.001}this.updateAudioAnalysis=Pe,this.emitImpulse=W,this.beginGuiPreferencesLoad=()=>{this.loadingPreferences=!0},this.endGuiPreferencesLoad=(e=!0)=>{this.loadingPreferences=!1,!C&&e&&(D(),E.density!==ve&&ye(),Ie())},this.resetGuiCamera=()=>{if(C)return;j.enableDamping=!1,j.update(),Te();let{width:e,height:t}=m(x);we(Math.max(1,e),Math.max(1,t)),j.enableDamping=!0},this.resetGuiDefaults=()=>{C||(w=null,T=-1/0,I=null,P=F=0,Z(),Ne())},this.resetState=()=>{C||(this.resetGuiDefaults(),this.resetGuiCamera())},this.onWindowResize=()=>{if(C)return;let e=m(x),t=Math.max(1,e.width),n=Math.max(1,e.height);if(we(t,n),!f(x)){let e=p(x,fe);O.getPixelRatio()!==e&&(O.setPixelRatio(e),M.setPixelRatio(e))}O.setSize(t,n,!1),M.setSize(t,n),O.getDrawingBufferSize(ge),U.uPixelRatio.value=O.getPixelRatio()},this.render=()=>{if(C||this.contextLost||document.hidden)return;let e=performance.now(),t=I===null?1/60:s.clamp((e-I)/1e3,0,.1);I=e,P+=t,Pe(e<=T?w:null,e,t),F=(F+t*(E.flow+Q.motion*E.audioResponse*.65))%(Math.PI*40),$?L=P+6.8:P>L&&(W(xe(.7+P*.27,2.45),.9),L=P+6.8),Ie(),Fe(),j.update();let n=N.strength;N.strength*=Ce;try{M.render()}finally{N.strength=n}},this.updateWithAudioData=e=>{C||(w=e,T=performance.now()+250)},this.releaseRuntime=()=>{C=!0,w=null},f(this.canvas)||S(window,`resize`,()=>this.onWindowResize()),S(document,`visibilitychange`,()=>{I=null,w=null,T=-1/0,Z(),Ne()}),S(this.canvas,`webglcontextlost`,e=>{e.preventDefault(),this.contextLost=!0,this.resetState()}),S(this.canvas,`webglcontextrestored`,()=>{this.contextLost=!1,this.onWindowResize()}),Ne(),this.onWindowResize()}dispose(){if(!this.disposed){this.disposed=!0,this.releaseRuntime?.(),this.events?.abort(),re(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove(),this.controls?.dispose(),this.field?.geometry.dispose(),this.material?.dispose(),this.composer?.passes.forEach(e=>e.dispose?.()),this.composer?.dispose(),this.scene?.clear(),this.renderer?.dispose();for(let e of[`render`,`updateWithAudioData`,`updateAudioAnalysis`,`emitImpulse`,`beginGuiPreferencesLoad`,`endGuiPreferencesLoad`,`resetGuiCamera`,`resetGuiDefaults`,`resetState`,`onWindowResize`,`releaseRuntime`])this[e]=x;for(let e of[`renderer`,`scene`,`camera`,`controls`,`composer`,`bloom`,`field`,`material`,`uniforms`,`gui`,`guiContainer`,`settingsButton`,`scrollbarStyle`,`events`])this[e]=null}}};export{le as default};