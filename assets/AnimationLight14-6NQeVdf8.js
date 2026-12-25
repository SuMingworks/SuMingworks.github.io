import{Kt as e,Lr as t,Q as n,ca as r,co as i,lo as a,lr as o,mn as s,pn as c,pr as l,sa as u,z as d,zr as f}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as p}from"./dist-DKq6-tu0.js";import{a as m,i as h,n as g,r as _}from"./GUIHelper-BEGkF_Fq.js";import{i as v,n as y,r as b}from"./VisualizationApp-CO92nW_H.js";var x=e=>Number.isFinite(e)?o.clamp(e,0,1):0,S=128,C=24,w=2400,T=`
  vec3 neon(float h) {
    return 0.055 + 0.945 * pow(0.5 + 0.5*cos(6.2831853*(h+vec3(0.,-.333,.333))),vec3(1.25));
  }
`,E=`
  ${T}
  uniform vec2 colorRange;
  vec3 tunnelColor(float h) {
    if (colorRange.x < 0.) return neon(h);
    vec3 ramp = abs(fract(h + vec3(0., 2./3., 1./3.)) * 6. - 3.);
    return colorRange.x + (colorRange.y - colorRange.x) * clamp(ramp - 1., 0., 1.);
  }
`,D=`
  attribute float level;
  uniform float gain, widthPx, pixelWorld;
  varying float side;
  varying float angle;
  void main(){
    angle = uv.x * 6.2831853;
    side = uv.y * 2. - 1.;
    // Keep both strip edges on the same side of the vanishing point.
    float center = max(.001, 1. + gain * level);
    float radius = center + side * min(widthPx * pixelWorld, .98 * center);
    vec2 p = vec2(sin(angle), cos(angle)) * radius;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,0.,1.);
  }
`,O=`
  uniform float hue, intensity, glow, ringLight;
  varying float side;
  varying float angle;
  ${E}
  void main(){
    float d = abs(side);
    float aa = min(.38, fwidth(side));
    float core = 1. - smoothstep(.008,.048 + aa,d);
    float echo = 1.-smoothstep(.01,.045+aa,abs(side-.39));
    float halo = exp(-2.6*d)*(1.-d)*glow;
    vec3 color = tunnelColor(hue + .026*sin(angle)) + .16*core;
    float twin = smoothstep(.68,1.15,intensity);
    float light = core*.83 + halo*.62 + twin*echo*.56;
    gl_FragColor = vec4(color, min(1., ringLight*intensity*light));
  }
`;function k(e,t,n){return new r({uniforms:e,vertexShader:t,fragmentShader:n,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2})}var A=class{constructor(e,r={}){this.canvas=e,this.settings={speed:1,gain:.31,width:1,glow:1,rotation:-.24,bassBoost:1,depth:1,ringCount:12,ringLight:1,colorSpeed:1,hueSpread:1,haloRange:1,starDensity:1,starSpeed:1,sprayRange:1,sprayLength:1,stars:1,flash:1,cycle:!0,color:`#974aff`,whiteLevel:60,attack:.22,release:.78,threshold:.55,cooldown:.6,tunnelPush:.18,propagation:1.3,sparks:1,expansion:.75,beatGain:1,coreSize:1,coreLight:1,trailLength:1,...r},this.scene=new u,this.camera=new t(70,1,.01,200),this.renderer=new p({canvas:e,alpha:!0,antialias:!0}),this.renderer.setClearColor(0,0),this.rotationPhase=this.colorTime=this.starTravel=0,this.lastTime=null,this.musicPlayer=null,this.disposed=!1,this.tint=new n,this.hsl={},this.colorRange=new i(-1,1),this.ringPool=Array.from({length:C},()=>{let e=new f(1,1,S,1),t=new d(new Float32Array(258),1);e.setAttribute(`level`,t);let n=new l(e,k({gain:{value:0},widthPx:{value:0},pixelWorld:{value:0},hue:{value:0},intensity:{value:0},glow:{value:0},ringLight:{value:1},colorRange:{value:this.colorRange}},D,O));return n.frustumCulled=!1,this.scene.add(n),{mesh:n,level:t,age:0,accent:0}}),this.setRingCount(this.settings.ringCount),this.resetAudio(),this.createStars(),this.createSpray(),this.core=new l(new f(2,2),k({hue:{value:0},brightness:{value:1},flare:{value:0},haloRange:{value:1},whiteLevel:{value:this.settings.whiteLevel/100},colorRange:{value:this.colorRange}},`varying vec2 p;
       void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`varying vec2 p;
       uniform float hue, brightness, flare, whiteLevel, haloRange;
       ${E}
       void main(){
         float r=length(p);
         // Keep the vanishing point dark, with light spilling outward from the inner rim.
         float d=r-.106;
         float width=max(.006,fwidth(r)*.8);
         float rim=exp(-d*d/(width*width));
         float spill=exp(-abs(d)*(d<0. ? 47. : 12./haloRange));
         float mist=smoothstep(.055,.18,r)*exp(-5.*r/haloRange)*(1.-smoothstep(.55,1.,r));
         float light=.38*rim+.42*spill+(.23+.34*flare)*mist;
         vec3 color=mix(tunnelColor(hue),vec3(1.),.19*rim);
         if(flare>0.){
           float a=atan(p.y,p.x+1e-6);
           float ray=pow(abs(sin(19.*a+sin(31.*a))),12.);
           float edge=.15+.012*ray+.007*sin(37.*a);
           float hot=exp(-3.2*r*r/(edge*edge));
           float haze=pow(max(0.,1.-r),3./haloRange)*(.34+.12*ray+flare*.14);
           vec3 halo=mix(vec3(.95,.61,1.),tunnelColor(hue+.12*sin(7.*a)),smoothstep(.22,.7,r));
           float blend=smoothstep(0.,.65,flare);
           // Concentrate the white highlight and let the tunnel hue show through its falloff.
           float glint=hot*hot*hot*hot;
           vec3 tint=mix(tunnelColor(hue),vec3(.66,.86,1.),.48);
           vec3 core=mix(tint,vec3(1.),smoothstep(.12,.9,glint));
           color=mix(color,mix(halo,core,hot),blend);
           light=mix(light,whiteLevel*(.58*hot+1.08*glint)+haze*(1.-hot),blend);
         }
         gl_FragColor=vec4(color,min(1.,brightness*light));
       }`)),this.scene.add(this.core),this.onWindowResize(),this.resizeHandler=()=>this.onWindowResize(),v(e)||window.addEventListener(`resize`,this.resizeHandler),this.setupGUI()}createStars(){let t=new s;t.setAttribute(`position`,new e([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]),t.instanceCount=w;let n=Float32Array.from({length:w*2*4},()=>Math.random());t.setAttribute(`seed`,new c(n,4)),this.streaks=new l(t,k({travel:{value:0},burst:{value:0},light:{value:0},pixel:{value:0},debris:{value:0},trailLength:{value:1}},`
      attribute vec4 seed;
      uniform float travel, burst, light, pixel, debris, trailLength;
      varying vec4 tint;
      varying vec2 local;
      ${T}
      void main(){
        float a=seed.x*6.2831853;
        float t=fract(seed.y+travel*(.48+seed.z));
        float z=14.*(1.-t)+.35;
        float r=.54+seed.w*1.7;
        vec2 dir=vec2(cos(a),sin(a)), normal=vec2(-dir.y,dir.x);
        float spark=step(.58,seed.y);
        float len=(.022+.11*seed.w+.22*burst)*(1.-.75*spark)*r;
        vec2 delta=trailLength*(dir*len+normal*(seed.w-.5)*spark*debris*.54);
        float width=pixel*z*(1.3+seed.z*1.8+burst*1.6);
        vec2 p=dir*r+position.y*delta+normal*position.x*width;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,-z,1.);
        vec3 color=neon(fract(31.7*seed.x)) + vec3(.29,.24,.36);
        float fade=smoothstep(0.,.24,t)*smoothstep(.0,.12,1.-t);
        tint=vec4(color,light*(.08+.92*seed.z*seed.z)*fade);
        local=position.xy;
      }`,`
      varying vec4 tint;
      varying vec2 local;
      void main(){
        float d=abs(local.x);
        float shine=exp(-3.8*d)*(1.-d)*smoothstep(0.,.72,local.y) * (1.-smoothstep(.87,1.,local.y));
        gl_FragColor=vec4(tint.rgb,min(1.,tint.a*shine));
      }`)),this.streaks.frustumCulled=!1,this.scene.add(this.streaks)}createSpray(){let e=this.streaks.geometry.clone();this.spray=new l(e,k({phases:{value:new a},strengths:{value:new a},pixel:{value:0},hue:{value:0},light:{value:0},lengthScale:{value:1},rangeScale:{value:1}},`
      attribute vec4 seed;
      uniform vec3 phases, strengths;
      uniform float pixel, hue, light, lengthScale, rangeScale;
      varying vec4 tint;
      varying vec2 local;
      ${T}
      void main(){
        int slot = gl_InstanceID % 3;
        float t = phases[slot];
        float life = clamp((t-.14*seed.y)/(.72+.14*seed.z),0.,1.);
        float fade = smoothstep(.04,.32,life)*(1.-smoothstep(.44,1.,life));
        float shard = step(.62,seed.z);
        float spin = (seed.w-.5)*(.13+.58*shard);
        float a = 6.2831853*seed.x + spin*life;
        vec2 dir=vec2(cos(a),sin(a)), normal=vec2(-dir.y,dir.x);
        // Gather close to the rim, then separate in depth at different speeds.
        float flight = smoothstep(.04,.96,life);
        float z = 9.-flight*(4.8+3.65*seed.w);
        float r = .59+.46*seed.y*(1.-smoothstep(0.,.18,life))
                     +rangeScale*flight*(.58+2.9*seed.z);
        float len = (.035+.35*seed.w)*(.4+flight)*(1.-.78*shard)*lengthScale;
        vec2 tangent = dir+normal*spin*(1.+2.*shard);
        float width = pixel*z*(1.5+2.7*seed.y);
        vec2 p = dir*r + tangent*len*position.y + normal*width*position.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,-z,1.);
        vec3 color = neon(hue+.92*seed.y+.09*life);
        tint=vec4(color+.09,fade*strengths[slot]*light*(.38+.62*seed.w));
        local=position.xy;
      }`,`
      varying vec4 tint;
      varying vec2 local;
      void main(){
        float d=abs(local.x);
        float head=smoothstep(0.,.76,local.y)*(1.-smoothstep(.78,1.,local.y));
        float profile=(.66*exp(-22.*d*d)+.34*exp(-3.*d))*(1.-d);
        gl_FragColor=vec4(tint.rgb,min(.68,tint.a*head*profile));
      }`)),this.spray.frustumCulled=!1,this.scene.add(this.spray)}setupGUI(){this.guiContainer=_(`AnimationLight14-gui-container`),this.settingsButton=h(`AnimationLight14-settings-button`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new m({title:`14.频谱隧道`,container:this.guiContainer}),this.gui.hide(),this.settingsButton.onclick=()=>this.gui.show(this.gui._hidden);let e=this.settings,t=(t,n,r,i,a,o=.01)=>t.add(e,n,i,a,o).name(r),n=this.gui.addFolder(`隧道运动`);t(n,`speed`,`穿越速度`,.1,3),t(n,`rotation`,`旋转速度`,-1,1),t(n,`bassBoost`,`低频加速强度`,0,3),t(n,`depth`,`隧道纵深`,.5,2);let r=this.gui.addFolder(`频谱光环`);t(r,`gain`,`频谱振幅`,0,1),t(r,`width`,`光环线宽`,.4,3),t(r,`glow`,`辉光强度`,0,3),t(r,`ringLight`,`光环亮度`,0,2),t(r,`ringCount`,`光环数量`,4,C,1).onChange(e=>this.setRingCount(e));let i=this.gui.addFolder(`色彩设置`),a=i.add(e,`cycle`).name(`自动变色`),o=t(i,`colorSpeed`,`变色速度`,.05,3),s=i.addColor(e,`color`).name(`固定主色`);t(i,`hueSpread`,`环间色差`,0,2),this.syncColorControls=()=>{o.show(e.cycle),s.show(!e.cycle)},a.onChange(this.syncColorControls),this.syncColorControls();let c=this.gui.addFolder(`中心光核`);t(c,`coreSize`,`光核大小`,.2,2),t(c,`coreLight`,`光核亮度`,0,1.5),t(c,`expansion`,`光核扩张幅度`,0,2),t(c,`whiteLevel`,`中心白光亮度（%）`,0,100,1),t(c,`haloRange`,`光晕范围`,.3,2);let l=this.gui.addFolder(`粒子与星轨`);t(l,`stars`,`星轨亮度`,0,3),t(l,`trailLength`,`星轨长度`,.1,3),t(l,`starDensity`,`星轨密度`,0,2),t(l,`starSpeed`,`星轨速度`,0,3),t(l,`sparks`,`彩色粒子强度`,0,2),t(l,`sprayRange`,`粒子喷射范围`,.1,2),t(l,`sprayLength`,`粒子拖尾长度`,.1,3);let u=this.gui.addFolder(`音频与强拍`),d=u.addFolder(`音频响应`);t(d,`beatGain`,`普通节拍强度`,0,4),t(d,`flash`,`强拍整体强度`,0,2),t(d,`threshold`,`低频触发阈值`,.1,1),t(d,`cooldown`,`最小触发间隔（秒）`,.5,10,.1);let f=u.addFolder(`强拍表现`);t(f,`attack`,`渐强时间（秒）`,.1,1.5),t(f,`release`,`回落时间（秒）`,.2,4),t(f,`propagation`,`冲击波传播时间（秒）`,.5,1.5),t(f,`tunnelPush`,`隧道扩张幅度`,0,.35)}setRingCount(e){let t=o.clamp(Math.round(e),4,C);if(t!==this.rings?.length){this.rings=this.ringPool.slice(0,t).sort((e,t)=>e.age-t.age),this.ringPool.forEach(({mesh:e},n)=>{e.visible=n<t}),this.rings.forEach((e,n)=>{e.age=n/t});for(let e=t;e<C;e++){let t=this.ringPool[e];t.level.array.fill(0),t.level.needsUpdate=!0,t.accent=0}}}onWindowResize(){let{width:e,height:t}=b(this.canvas);this.renderer.setPixelRatio(y(this.canvas,()=>Math.min(devicePixelRatio,2))),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.zoom=Math.min(1,this.camera.aspect),this.camera.updateProjectionMatrix(),this.shortSide=Math.min(e,t)}updateSettings(e){Object.assign(this.settings,e),this.setRingCount(this.settings.ringCount),this.syncColorControls()}setMusicPlayer(e){this.musicPlayer!==e&&(this.musicPlayer=e,this.resetAudio())}resetAudio(){this.mediaTime=null,this.segment=null,this.sequence=null,this.energy=this.bass=this.high=this.beat=0,this.eventCursor=void 0,this.impacts=[],this.clearImpacts();for(let e of this.rings)e.level.array.fill(0),e.level.needsUpdate=!0,e.accent=0}clearImpacts(){this.pendingImpact=null,this.lastBurst=-1/0,this.impacts.length=0,this.nextSlot=0,this.residual=0,this.burstStrength=0}pulseAt(e){if(!Number.isFinite(e))return 0;let t=e-this.lastBurst,{attack:n,release:r}=this.settings;if(!Number.isFinite(t)||t<0||t>=n+r)return 0;let i=o.smoothstep(t,0,n),a=1-o.smoothstep(t,n,n+r);return o.lerp(this.residual,this.burstStrength,i)*a}updateImpacts(e){let t=this.musicPlayer?.readLiveAudioEvents?.(this.eventCursor);if(this.eventCursor=t?.cursor??void 0,t?.status!==`ok`||!Number.isFinite(e)||this.settings.flash===0){this.clearImpacts();return}let n=t=>{let n=e-t.timeSec;return n>=-.1&&n<=.12&&x(t.strength)>=this.settings.threshold&&t.timeSec>=this.lastBurst+this.settings.cooldown};this.pendingImpact&&!n(this.pendingImpact)&&(this.pendingImpact=null);for(let e of t.events)e.kind===`impact`&&e.band===`bass`&&n(e)&&(!this.pendingImpact||e.strength>this.pendingImpact.strength)&&(this.pendingImpact=e);let r=this.pendingImpact;!r||r.timeSec>e||(this.pendingImpact=null,this.residual=this.pulseAt(r.timeSec),this.lastBurst=r.timeSec,this.burstStrength=x(r.strength),this.impacts[this.nextSlot]={time:r.timeSec,strength:this.burstStrength},this.nextSlot=(this.nextSlot+1)%3)}updateWithAudioData(e,t){let n=Number.isFinite(t)?t:this.lastTime,r=this.lastTime===null?0:o.clamp((n-this.lastTime)/1e3,0,.05);this.lastTime=n,this.rotationPhase+=r*this.settings.rotation;let i=e?.analysis,a=e?.isPlaying===!0&&!e.playback?.seeking&&i?.status===`fresh`?e.audioFeature?.animation:null,s=e?.audioEyes;if(a){let t=[s?.sessionId,s?.playbackId,i.epoch,i.settingsRevision,i.profileRevision].join(`/`);this.segment!==t&&(this.resetAudio(),this.segment=t),this.energy=x(a.energy),this.bass=x(a.bass),this.high=x(a.high),this.beat=x(a.beat),this.mediaTime=s?.input===`loopback`?s.timeSec:e.playback?.currentTime??s?.timeSec,this.updateImpacts(this.mediaTime)}else this.segment!==null&&this.resetAudio();let c=r*this.settings.speed*(.24+.17*this.bass*this.settings.bassBoost);this.starTravel+=r*this.settings.starSpeed*(.24+.17*this.bass),this.colorTime+=r*this.settings.colorSpeed;let l=this.rings[0];for(let e of this.rings)e.age+=c,e.age>=1&&(e.age%=1,e.accent=0,e.level.array.fill(0),e.level.needsUpdate=!0),e.age<l.age&&(l=e);if(!a)return;let u=i.sequence??s?.live?.sequence;(u==null||u!==this.sequence)&&(this.sequence=u,l.accent=Math.max(l.accent,this.beat),this.capture(l.level,e.frequencyData))}capture(e,t){let n=t?.length??0;for(let r=0;r<=S;r++){let i=r%S/S,a=Math.abs(i-.48)/(i<.48?.48:.52),o=Math.floor(a**1.65*n*.54)+(i<.48?2:1),s=x(t?.[o]/255),c=x(t?.[o+3]/255),l=s*s*.8+.38*(s-c);e.array[r]=e.array[r+S+1]=l}e.needsUpdate=!0}render(){let e=this.settings,t=(.37+this.colorTime*.158)%1,n=t<.16?t:t<.23?.16+(t-.16)*5:.51+(t-.23)*.49/.77;if(e.cycle)this.colorRange.set(-1,1);else{let t=this.tint.set(e.color).convertLinearToSRGB();this.colorRange.set(Math.min(t.r,t.g,t.b),Math.max(t.r,t.g,t.b)),n=t.getHSL(this.hsl).h}let r=this.spray.material.uniforms,i=r.phases.value,a=r.strengths.value;i.set(1,1,1),a.set(0,0,0);let s=!1;if(Number.isFinite(this.mediaTime))for(let t=0;t<this.impacts.length;t++){let n=this.impacts[t],r=(this.mediaTime-n.time)/e.propagation;r<0||r>=1||(i.setComponent(t,r),a.setComponent(t,n.strength),s=!0)}this.spray.visible=s&&e.sparks*e.flash>0,r.pixel.value=1.4/this.shortSide,r.hue.value=n,r.lengthScale.value=e.sprayLength,r.rangeScale.value=e.sprayRange;let c=e.sparks*e.flash;r.light.value=c<=1?1.2*c:1.2+.6*Math.log(c);let l=this.pulseAt(this.mediaTime),u=l*e.flash,d=u*l*l,f=1+e.tunnelPush*u*.72,p=.65*u,m=this.beat*e.beatGain;for(let{mesh:t,age:r,accent:s}of this.rings){let c=0;for(let e=0;e<this.impacts.length;e++){let t=i.getComponent(e),n=(r-(1.25*t-.12))/.145,s=o.smoothstep(t,0,.18)*(1-o.smoothstep(t,.68,1));c=Math.max(c,a.getComponent(e)*s*Math.exp(-n*n))}c*=e.flash;let l=14*.018**r**e.depth/(f+.56*e.tunnelPush*c);t.position.z=-l,t.rotation.z=this.rotationPhase+e.rotation*r*1.1+3.6;let u=t.material.uniforms;u.pixelWorld.value=1.4*l/this.shortSide,u.widthPx.value=Math.max(8,this.shortSide*(.019+.022*r))*e.width*(1+.52*c);let h=Math.min(1.5,s*e.beatGain);u.gain.value=e.gain*(.74+.4*h+.26*c),u.hue.value=n+e.hueSpread*(r*(p*.28-(n>=.5&&n<.6?.04:.105))+.075*c),u.ringLight.value=e.ringLight,u.glow.value=e.glow*(1+.384*c);let g=Math.min(1,r*8)*(1-.23*d);u.intensity.value=g*(.33+.32*this.energy+.72*h+.06*m+.336*c)}let h=this.streaks.material.uniforms;this.streaks.geometry.instanceCount=Math.round(w*e.starDensity),h.travel.value=this.starTravel*1.45,h.pixel.value=1.4/this.shortSide,h.burst.value=.9*u+.1*m,h.debris.value=p,h.trailLength.value=e.trailLength*(1+.45*u),h.light.value=e.stars*(.38+this.high*1.18+.22*m+2.15*u),this.core.position.z=-4;let g=1.02+.65*this.energy+.16*m;this.core.scale.setScalar(e.coreSize*(g+4.3*e.expansion*d)),this.core.material.uniforms.haloRange.value=e.haloRange,this.core.material.uniforms.flare.value=d,this.core.material.uniforms.whiteLevel.value=e.whiteLevel/100,this.core.material.uniforms.hue.value=n,this.core.material.uniforms.brightness.value=e.coreLight,this.renderer.render(this.scene,this.camera)}dispose(){if(!this.disposed){this.disposed=!0,this.musicPlayer=null,this.pendingImpact=null,this.eventCursor=void 0,window.removeEventListener(`resize`,this.resizeHandler),g(this.settingsButton,this.guiContainer,this.gui);for(let e of this.scene.children)e.geometry.dispose(),e.material.dispose();this.renderer.dispose()}}};export{A as default};