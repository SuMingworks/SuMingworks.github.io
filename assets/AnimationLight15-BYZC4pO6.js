import{Lr as e,Pr as t,Q as n,aa as r,ca as i,co as a,lr as o,mn as s,pn as c,pr as l,sa as u,uo as d,zr as f}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as p}from"./dist-DKq6-tu0.js";import{t as m}from"./PlaybackClock-iynMHsD5.js";import{a as h,i as g,n as _,r as v,t as y}from"./GUIHelper-BEGkF_Fq.js";import{i as b,n as x,r as S}from"./VisualizationApp-CO92nW_H.js";var C=e=>Number.isFinite(e)?o.clamp(e,0,1):0,w={color:`#31dace`,rotation:.28,speed:1,petals:5,glow:1,rays:1,shards:1,burst:1,duration:1.75,colorReactivity:1,saturationBoost:1,weave:1,lightning:1,streaks:1},T=[`bass`,`mid`,`high`,`kick`,`snare`,`hihat`,`motion`,`energy`],E=[`time`,`spin`,`travel`,`flow`],D=[`glow`,`petals`,`rays`,`shards`,`weave`,`lightning`,`streaks`],O=`
  varying vec2 uvScreen;
  uniform vec2 extent;
  uniform vec3 tint;
  uniform float time, spin, bass, mid, high, kick, snare, energy, glow, petals, rays;
  uniform float weave, lightning, flow;
  uniform vec4 ages, powers;

  float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float mist(vec2 p) {
    float s = 0., w = .52;
    for(int i=0;i<5;i++){
      s += w*noise(p);
      p = mat2(1.64,1.23,-1.23,1.64)*p + 9.7;
      w *= .5;
    }
    return s;
  }
  vec2 dir(float a){ return vec2(cos(a),sin(a)); }
  float arc(float d, float width){
    float x = abs(d) / width;
    return 1.6/(1.+x*x) + glow*.32/(1.+.021*x*x);
  }
  void main(){
    vec2 p = uvScreen * extent;
    float r = length(p), a = atan(p.y,p.x+.000001);
    // Let the melody open the outer arms while the inner vortex stays anchored.
    float opening = weave * sqrt(mid) * smoothstep(.06,1.2,r);
    float theta = a + 1.62*log(.054+r) - spin - .68*opening;
    vec2 q = dir(theta);
    float dust = mist(q*(1.+r*6.) + time*.065);
    float grain = mist(q*r*32. + dust*3.);
    float arm = .5+.5*cos(5.*theta+4.*dust+grain);
    float nebula = pow(dust*grain*2.,2.)*(.08+arm*arm)*exp(-2.6*r);
    vec3 ice = mix(tint,vec3(1.),.42);
    vec3 col = mix(tint,vec3(.21,.41,.65),.22)*nebula*(1.4+bass+2.*energy);
    float core = r/(.049+.021*bass+.041*kick);
    col += ice*(2.6/(1.+core*core)+.38*exp(-3.8*r)*arm*dust);

    // Warp the entire polar field so the fronts curl back into hooks.
    float curl = a + 2.7*r - spin*2.1 + .34*(dust-.5) - .38*opening;
    vec2 axis = dir(curl);
    float turbulence = mist(axis*4.2 + r*3. + time*.42)-.5;
    float filament = noise(p*55.+turbulence*4.+time)-.5;
    float lobes = sin(petals*curl + turbulence*2.);
    float warped = r*(1.+.135*lobes+.31*turbulence)
                 + (.12+.10*mid)*turbulence + (.014+.019*high)*filament;
    float width = max(.002,.72*fwidth(p.y));
    float plasma = arc(warped-.31-.095*bass,width)*(.13+.44*bass)*grain;
    plasma += arc(warped+.072*lobes-.21,width)*(.09+.35*mid)*dust;
    // Two luminous filaments follow the spiral arms, distinct from radial kick fronts.
    float thread = sin(2.*theta + flow + 1.6*turbulence + .08*filament);
    plasma += arc(thread,.026)*opening*(.35+dust)*exp(-1.7*r);
    for(int i=0;i<4;i++){
      float t = ages[i];
      if(t>=1.) continue;
      float radius = .075+1.87*t*(1.45-.45*t);
      float d = warped-radius+.065*sin(curl*3.+float(i)*2.+time);
      float fade = smoothstep(0.,.06,t)*(1.-smoothstep(.35,1.,t));
      float w = width + .013*pow(.5+.5*lobes,3.);
      float crest = arc(d,w) + .36*arc(d+.105*turbulence,width);
      plasma += crest*fade*powers[i]*smoothstep(.21,.72,dust+.24*grain);
    }
    col += (tint*plasma + ice*.18*plasma*plasma)*smoothstep(.04,.16,r);
    // Snare attacks fork into angular discharges instead of repeating the kick ring.
    float fork = sin(4.*a-flow+.41*sin(5.*r+time)+1.65*turbulence+.12*filament);
    float bolts = arc(fork,.032)+.5*arc(fork+.46*sin(8.*r+flow),.018);
    float reach = 1.-smoothstep(.24+.87*snare,.69+.87*snare,r);
    col += mix(tint,ice,.65)*bolts*lightning*snare*reach*smoothstep(.09,.27,r)*(grain+.55);
    float beam = pow(max(0.,cos(11.*a-spin*3.+.38*sin(5.*r+time)+.5*turbulence)),120.);
    col += ice*beam*rays*(kick+.1*bass)*smoothstep(.045,.28,r)*grain*2.5;
    col *= 1.-smoothstep(1.05,2.25,r);
    vec3 rgb = 1.-exp(-col);
    gl_FragColor = vec4(rgb,clamp(max(rgb.r,max(rgb.g,rgb.b))*3.,0.,1.));
  }
`,k=class{constructor(t,r={}){this.canvas=t,this.settings={...w},this.updateSettings(r),this.hsl={},this.scene=new u,this.camera=new e(70,1,.01,100),this.renderer=new p({canvas:t,alpha:!0}),this.renderer.setClearColor(0,0),this.u={tint:{value:new n},extent:{value:new a},ages:{value:new d(1,1,1,1)},powers:{value:new d(0,0,0,0)}};for(let e of[...T,...E,...D])this.u[e]={value:0};let o=new l(new f(2,2),new i({uniforms:this.u,depthWrite:!1,depthTest:!1,fragmentShader:O,vertexShader:`
        varying vec2 uvScreen;
        void main(){ uvScreen=position.xy; gl_Position=vec4(position.xy,0.,1.); }
      `}));o.frustumCulled=!1,this.scene.add(o),this.createDebris(),this.resetState(),this.onWindowResize(),this.resizeHandler=()=>this.onWindowResize(),b(t)||window.addEventListener(`resize`,this.resizeHandler),this.setupGUI()}createDebris(){let e=2400,n=new s().copy(new t(1));n.instanceCount=e,n.setAttribute(`seed`,new c(Float32Array.from({length:e*4},()=>Math.random()),4));let r=new l(n,new i({uniforms:this.u,transparent:!0,premultipliedAlpha:!0,blending:2,depthWrite:!1,vertexShader:`
        attribute vec4 seed;
        uniform float travel, spin, time, hihat, streaks;
        varying float light;
        mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
        void main(){
          float z = fract(seed.z-travel);
          float depth = 1.+z*24.;
          vec2 xy = rot(6.283*seed.x+spin*.42)*vec2(.6+10.*seed.y,0.);
          vec3 v = position*vec3(.55,1.65,.65);
          mat2 turn = rot(seed.y*31.+time*(.4+seed.w));
          v.yz = turn*v.yz;
          v.xy = rot(seed.x*6.283+spin*.42+1.57+seed.w)*v.xy;
          v *= .014+.092*pow(seed.w,4.);
          float spark = hihat*streaks*smoothstep(.52,.95,seed.w);
          vec2 radial = normalize(xy);
          v.xy += radial * dot(v.xy,radial) * 11. * spark;
          light = (.15+pow(1.-abs((turn*normal.yz).y),3.)*2.6)
                 * smoothstep(0.,.09,z)*(1.-smoothstep(.65,1.,z))*(1.+2.8*spark);
          gl_Position = projectionMatrix*vec4(vec3(xy,-depth)+v,1.);
        }`,fragmentShader:`
        uniform vec3 tint;
        uniform float high, shards;
        varying float light;
        void main(){
          float brightness = light*shards*(.55+high);
          gl_FragColor = vec4(mix(tint,vec3(1.),.48)*brightness,min(brightness,1.));
        }
      `}));r.frustumCulled=!1,this.scene.add(r)}setupGUI(){this.guiContainer=v(`AnimationLight15-gui-container`),this.scrollStyle=y(this.guiContainer.id),this.settingsButton=g(`AnimationLight15-settings-button`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new h({title:`15.星涡风暴`,container:this.guiContainer}),this.gui.hide(),this.settingsButton.onclick=()=>this.gui.show(this.gui._hidden);let e=this.settings,t=this.gui.addFolder(`星系与电弧`);t.add(e,`rotation`,-1,1,.01).name(`星系转速`),t.add(e,`petals`,3,14,1).name(`旋瓣数量`),t.add(e,`glow`,0,3,.01).name(`电弧辉光`);let n=this.gui.addFolder(`色彩设置`);n.addColor(e,`color`).name(`基础颜色`),n.add(e,`colorReactivity`,0,3,.05).name(`音频变色强度`),n.add(e,`saturationBoost`,0,3,.05).name(`低频饱和增强`);let r=this.gui.addFolder(`音频与强拍`);r.add(e,`burst`,0,3,.01).name(`重拍强度`),r.add(e,`duration`,.6,3,.01).name(`扩散时长（秒）`),r.add(e,`weave`,0,2,.01).name(`中频旋臂舒展`),r.add(e,`lightning`,0,2,.01).name(`军鼓闪电`),r.add(e,`streaks`,0,2,.01).name(`踩镲星轨`);let i=this.gui.addFolder(`光束与碎片`);i.add(e,`rays`,0,3,.01).name(`光束亮度`),i.add(e,`shards`,0,3,.01).name(`碎片亮度`),i.add(e,`speed`,0,3,.01).name(`穿梭速度`)}onWindowResize(){let{width:e,height:t}=S(this.canvas);this.renderer.setPixelRatio(x(this.canvas,()=>Math.min(devicePixelRatio,1.5))),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.zoom=Math.min(1,this.camera.aspect),this.camera.updateProjectionMatrix(),this.u.extent.value.set(e,t).divideScalar(Math.min(e,t))}updateSettings(e){for(let[t,n]of Object.entries(e??{}))t===`color`&&typeof n==`string`&&/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(n)?this.settings.color=n:typeof w[t]==`number`&&Number.isFinite(n)&&(t===`petals`?this.settings[t]=o.clamp(Math.round(n),3,14):t===`rotation`?this.settings[t]=o.clamp(n,-1,1):this.settings[t]=o.clamp(n,t===`duration`?.6:0,[`weave`,`lightning`,`streaks`].includes(t)?2:3))}setMusicPlayer(e){this.musicPlayer!==e&&(this.musicPlayer=e,this.resetState())}clearWaves(){this.next=0,this.lastHit=-1/0,this.pendingHit=null,this.hits=[],this.u.ages.value.set(1,1,1,1),this.u.powers.value.set(0,0,0,0)}resetState(){this.clock=new m,this.lastTime=null,this.segment=null,this.eventCursor=void 0,this.clearWaves();for(let e of[...T,...E])this.u[e].value=0;this.u.tint.value.set(this.settings.color)}updateWaves(e){let t=this.musicPlayer?.readLiveAudioEvents?.(this.eventCursor);if(this.eventCursor=t?.status===`inactive`?void 0:t?.cursor??void 0,t?.status!==`ok`||!Number.isFinite(e)||this.settings.burst===0){this.clearWaves();return}let n=this.pendingHit;n&&(e-n.timeSec>.12||n.timeSec-e>.1)&&(n=null);for(let r of t.events){let{timeSec:t,strength:i}=r;r.kind!==`impact`||r.band!==`bass`||!Number.isFinite(t)||C(i)<.45||t<this.lastHit+.22||e-t>.12||t-e>.1||(!n||t<n.timeSec)&&(n={timeSec:t,strength:C(i)})}this.pendingHit=n,n&&n.timeSec<=e&&(this.pendingHit=null,this.hits[this.next]=n,this.next=(this.next+1)%4,this.lastHit=n.timeSec);for(let t=0;t<this.hits.length;t++){let n=this.hits[t];if(!n)continue;let r=(e-n.timeSec)/this.settings.duration;r>=1?(this.hits[t]=null,this.u.ages.value.setComponent(t,1),this.u.powers.value.setComponent(t,0)):(this.u.ages.value.setComponent(t,Math.max(0,r)),this.u.powers.value.setComponent(t,(.85+n.strength)*this.settings.burst))}}updateWithAudioData(e,t){let n=Number.isFinite(t)?t:performance.now(),r=o.clamp((n-(this.lastTime??n))/1e3,0,.1);this.lastTime=n;let i=this.u,a=this.settings,s=this.clock.update(e??null,n/1e3),c=e?.analysis,l=e?.isPlaying===!0&&s.playing&&c?.status===`fresh`?e.audioFeature?.animation:null,u=e?.audioEyes,d=l?[u?.sessionId,u?.playbackId,c.epoch,c.settingsRevision,c.profileRevision].join(`/`):null;(s.discontinuity||d!==this.segment)&&this.clearWaves(),this.segment=d;for(let e of T)i[e].value=C(l?.[e]);if(l){let t=u?.input===`loopback`?u.timeSec:s.mediaTime?s.time:e.playback?.currentTime??u?.timeSec;this.updateWaves(t)}i.time.value+=r,i.flow.value+=r*(.38+3.2*i.motion.value),i.spin.value+=r*a.rotation,i.travel.value+=r*a.speed*(.095+.28*i.bass.value)}updateTint(){let{tint:e,bass:t,mid:n,high:i,time:a}=this.u,o=this.settings,s=e.value.set(o.color);if(!(t.value||n.value||i.value))return;let{h:c,s:l,l:u}=s.getHSL(this.hsl,r),d=Math.log1p(9*n.value)/Math.LN10,f=Math.log1p(14*i.value)/Math.log(15),p=.15*Math.sin(a.value*.5)*(d+f),m=c+(.78*d+1.12*f+p)*o.colorReactivity,h=l+(1-l)*Math.min(1,t.value*o.saturationBoost);s.setHSL(m,h,u+.025*i.value*o.colorReactivity,r)}render(){if(!this.disposed){this.updateTint();for(let e of D)this.u[e].value=this.settings[e];this.renderer.render(this.scene,this.camera)}}dispose(){if(!this.disposed){this.disposed=!0,this.musicPlayer=null,this.eventCursor=void 0,window.removeEventListener(`resize`,this.resizeHandler),_(this.settingsButton,this.guiContainer,this.gui),this.scrollStyle.remove();for(let e of this.scene.children)e.geometry.dispose(),e.material.dispose();this.renderer.dispose()}}};export{k as default};