import{Lr as e,Ui as t,co as n,dr as r,en as i,fr as a,lo as o,lr as s,or as c,pr as l,sa as u,uo as d,zr as f}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as p,n as m,r as h}from"./VisualizationApp-DTJNNXFw.js";import{E as ee}from"./dist-DKq6-tu0.js";import{t as te}from"./AnimationCameraControls-DRTTfE91.js";import{a as ne,i as re,n as g,r as ie,t as ae}from"./GUIHelper-Cf4k5fLs.js";import{c as oe,m as _,n as v,r as se,s as y}from"./PerceptualColor-Btq19WJm.js";var ce=`
      precision highp float;
      precision highp int;
      out vec4 O;
      uniform float time;
      uniform float uExternalBackground;
      uniform vec3 uRingColors[9];
      uniform vec3 uRingAccentColors[9];
      uniform vec3 uRingThirdColors[9];
      uniform float uColorFlowPhase;
      uniform float uEdge;
      uniform float uFlowPhase;
      uniform float uFlowStrength;
      uniform float uThickness;
      uniform float uBoundsRadius;
      uniform float uBrightness;
      uniform float uIor;
      uniform float uTransmission;
      uniform vec2 resolution;
      uniform vec3 uEye;
      uniform mat3 uCameraBasis;
      uniform mat3 ringRotation[9];
      uniform vec4 ringShape[9];
      uniform vec2 ringRipple[9];
      vec2 field(vec3 p){
       float best=100.;float id=0.;
       for(int i=0;i<9;i++){
        vec3 q=ringRotation[i]*(p-ringShape[i].xyz);
        float angle=atan(q.z,q.x);
        float wave=ringRipple[i].x*sin(angle*6.+ringRipple[i].y);
        float slope=6.*ringRipple[i].x/max(length(q.xz),.1);
        float d=(length(vec2(length(q.xz)-ringShape[i].w,q.y-wave))-uThickness)/(1.+slope);
        if(d<best){best=d;id=float(i);}
       }
       return vec2(best,id);
      }

      vec3 normalAt(vec3 p,int id){
       vec3 q=ringRotation[id]*(p-ringShape[id].xyz);
       float radial=max(length(q.xz),1e-6);
       float angle=atan(q.z,q.x);
       float phase=angle*6.+ringRipple[id].y;
       vec2 v=vec2(radial-ringShape[id].w,q.y-ringRipple[id].x*sin(phase));
       float slope=6.*ringRipple[id].x*cos(phase)/(radial*radial);
       vec3 n=normalize(vec3(q.x*v.x/radial+v.y*slope*q.z,
         v.y,q.z*v.x/radial-v.y*slope*q.x));
       return transpose(ringRotation[id])*n;
      }

      vec2 bounds(vec3 ro,vec3 rd){
       float b=dot(ro,rd),c=dot(ro,ro)-uBoundsRadius*uBoundsRadius;
       float h=b*b-c;
       if(h<0.)return vec2(1.,-1.);
       h=sqrt(h);return vec2(-b-h,-b+h);
      }
      vec3 environment(vec3 d){
       vec3 col=mix(vec3(.008,.018,.035),vec3(.045,.10,.15),.5+.5*d.y);
       float strip=pow(max(0.,1.-abs(d.x*.7+d.y*.45-.25)),18.);
       float rim=pow(max(dot(d,normalize(vec3(-.8,.3,.6))),0.),24.);
       return col+strip*vec3(.5,.85,1.)*1.3+rim*vec3(.32,.22,.65);
      }



      vec4 renderSurface(vec2 pixel){
       vec2 uv=(pixel-.5*resolution)/min(resolution.x,resolution.y);
       vec3 ro=uEye;
       vec3 rd=normalize(uCameraBasis*vec3(uv,-1.65));
       vec3 background=vec3(0.);
       vec3 col=background;
       float coverage=0.;
       vec2 interval=bounds(ro,rd);
       float t=max(interval.x,0.);
       for(int j=0;j<208;j++){
        if(t>interval.y)break;
        vec3 p=ro+rd*t;
        vec3 c=p;
        vec2 sampleValue=field(c);
        if(abs(sampleValue.x)<.00055){
         coverage=1.;
         int id=int(sampleValue.y);
         vec3 n=normalAt(c,id);
         if(dot(n,rd)>0.)n=-n;
         float ndv=clamp(dot(n,-rd),0.,1.);
         float f0=pow((uIor-1.)/(uIor+1.),2.);
         float fres=f0+(1.-f0)*pow(1.-ndv,5.);
         vec3 reflected=reflect(rd,n);
         vec3 q=ringRotation[id]*(c-ringShape[id].xyz);
         float angle=atan(q.z,q.x);
         float position=fract(angle/6.2831853-uColorFlowPhase/6.2831853)*3.;
         float blend=smoothstep(0.,1.,fract(position));
         vec3 a=uRingColors[id],b=uRingAccentColors[id],d=uRingThirdColors[id];
         vec3 tint=position<1.?mix(a,b,blend):position<2.?mix(b,d,blend):mix(d,a,blend);

         vec3 halfA=normalize(normalize(vec3(-.6,1.,-.8))-rd);
         vec3 halfB=normalize(normalize(vec3(.8,.35,.45))-rd);
         float softA=pow(max(dot(n,halfA),0.),18.);
         float softB=pow(max(dot(n,halfB),0.),10.);
         float diffuse=.45+.55*max(dot(n,normalize(vec3(-.4,1.,-.6))),0.);

         float sheen=.5+.5*sin(angle*2.-uFlowPhase*.7+float(id)*.3);
         float glow=.12+min(uFlowStrength,2.)*.10*sheen;
         vec3 transmitted=environment(refract(rd,n,1./uIor))*.32;
         vec3 body=tint*(diffuse*.65+glow)
           +mix(background,transmitted,.45)*uTransmission*.35;
         vec3 reflection=environment(reflected)*(.12+fres*.55*uEdge);
         vec3 highlights=(vec3(.78,.90,1.)*softA*.55
           +mix(tint,vec3(1.),.35)*softB*.18);
         col=uBrightness*(body+reflection+highlights);
         break;
        }
        t+=clamp(abs(sampleValue.x)*.8,.00018,.24);
       }
       float peak=max(max(col.r,col.g),max(col.b,0.));
       col=max(col,vec3(0.))*(peak>1e-6?(1.-exp(-peak*1.18))/peak:1.18);
       col*=1.-.45*smoothstep(.3,1.2,length(uv));
       col*=smoothstep(0.,1.7,time);
       return vec4(col,coverage*smoothstep(0.,1.7,time));
      }
      void main(){


       vec4 surface=(renderSurface(gl_FragCoord.xy+vec2(-.25,-.25))
         +renderSurface(gl_FragCoord.xy+vec2(.25,.25)))*.5;
       float alpha=uExternalBackground>.5?surface.a:1.;
       vec3 col=uExternalBackground>.5?surface.rgb/max(alpha,1e-6):surface.rgb;
       vec3 low=col*12.92;
       vec3 high=1.055*pow(max(col,vec3(0.)),vec3(1./2.4))-.055;
       O=vec4(mix(low,high,step(vec3(.0031308),col)),alpha);
      }
    `,b=()=>{},x=class{constructor(e,t={}){this.canvas=e,this.globalBackgroundPolicy=`inherit`,this.resources=new Set,this.events=new AbortController;try{this.init(t)}catch(e){throw this.dispose(),e}}setExternalBackgroundEnabled(e){if(this.disposed||!this.uniforms)return;let t=+!!e;this.uniforms.uExternalBackground.value!==t&&(this.uniforms.uExternalBackground.value=t,this.render?.())}init(g={}){let b=this.canvas;if(this.renderer||this.disposed)return;let x=e=>(this.resources.add(e),e),S=this.renderer=new ee({canvas:this.canvas,antialias:!1,alpha:!0,premultipliedAlpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});S.setClearColor(0,1),S.toneMapping=0;let C={paused:!1,speed:1,radius:1,spacing:1,thickness:.035,brightness:1,ior:1.32,transmission:.79,audioStrength:1,liftHeight:1.2,breathAmount:.035,delayAmount:1,rippleAmount:.018,swayAmount:.055,trembleAmount:.018,downbeatAmount:.6,baseColor:`#36ceff`,colorReactivity:1,saturationBoost:.65};this.defaultSettings=Object.freeze(C);let w=this.settings={...C},le=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e)?e:C.baseColor;for(let e of Object.keys(C)){let t=g[e];(e===`paused`?typeof t==`boolean`:Number.isFinite(t))&&(w[e]=t)}w.baseColor=le(g.baseColor);let T=this.uniforms={uExternalBackground:{value:0},uRingColors:{value:Array.from({length:9},()=>new o)},uRingAccentColors:{value:Array.from({length:9},()=>new o)},uRingThirdColors:{value:Array.from({length:9},()=>new o)},uColorFlowPhase:{value:0},uEdge:{value:1},uFlowPhase:{value:0},uFlowStrength:{value:.2},uThickness:{value:w.thickness},uBoundsRadius:{value:2.65},uBrightness:{value:w.brightness},uIor:{value:w.ior},uTransmission:{value:w.transmission},time:{value:0},resolution:{value:new n(1,1)},uEye:{value:new o},uCameraBasis:{value:new r},ringRotation:{value:Array.from({length:9},()=>new r)},ringRipple:{value:Array.from({length:9},()=>new n)},ringShape:{value:Array.from({length:9},()=>new d)}},E=e=>{let t=se({base:e,accent:`#a77bff`});return Array.from({length:9},(e,n)=>oe(t.base,t.accent,n/12))},D=w.baseColor,O=E(D),k=this.visual={bass:0,mid:0,high:0,energy:0,motion:0,kick:0,flowPhase:0,colorPhase:0,previousKick:0,lastKick:-1e3,springHeight:0,springVelocity:0,ringExtensions:new Float32Array(9),hihatEnvelope:0,downbeatActive:!1,compressionAge:10,compressionStrength:0,resetState(){this.bass=this.mid=this.high=this.energy=this.motion=this.kick=0,this.flowPhase=0,this.colorPhase=0,this.lastTime=null,this.previousKick=0,this.lastKick=-1e3,this.springHeight=0,this.springVelocity=0,this.ringExtensions.fill(0),this.hihatEnvelope=0,this.downbeatActive=!1,this.compressionAge=10,this.compressionStrength=0,T.uFlowPhase.value=0,T.uFlowStrength.value=.2,this.applyColors(0,0,0,0)},applyColors(e,t,n,r){let i=Math.min(1,Math.max(r,n,e,t)*2),a=(Math.sin(this.colorPhase*Math.PI*2)*.18*i+.12*e+.24*t)*w.colorReactivity;for(let e=0;e<9;e++){let t=O[e],i=_(t[1],t[2],a),o=1+n*w.saturationBoost,s=[Math.min(.88,t[0]+r*.045),i[0]*o,i[1]*o],c=v(y(s,{maxValue:1.35}));T.uRingColors.value[e].set(...c);let l=_(s[1],s[2],.2),u=v(y([s[0],...l],{maxValue:1.35}));T.uRingAccentColors.value[e].set(...u);let d=_(s[1],s[2],-.22);T.uRingThirdColors.value[e].set(...v(y([s[0],...d],{maxValue:1.35})))}T.uColorFlowPhase.value=this.colorPhase*Math.PI*2},updateWithAudioData(e,t){if(!Number.isFinite(t)||this.lastTime!==null&&t<this.lastTime)return;let n=this.lastTime==null?1/60:Math.min(.1,Math.max(0,(t-this.lastTime)/1e3));this.lastTime=t;let r=e?.isPlaying?e.audioFeature?.animation:null,i=(e,t=1)=>Number.isFinite(e)?Math.max(0,Math.min(t,e)):0;if(w.paused||w.speed===0){this.previousKick=i(r?.kick,2),this.downbeatActive=!!r?.isDownbeat||i(r?.downbeat,2)>.06;return}let a=n*w.speed;for(let e of[`bass`,`mid`,`high`,`energy`,`motion`])this[e]=i(r?.[e]);this.kick=i(r?.kick,2);let o=w.audioStrength,s=i(r?.hihat,1.5);this.hihatEnvelope=s;let c=!!r?.isDownbeat||i(r?.downbeat,2)>.06;c&&!this.downbeatActive&&w.downbeatAmount>0&&(this.compressionAge=0,this.compressionStrength=Math.max(.3,i(r?.downbeat,2),this.kick)*o*w.downbeatAmount),this.downbeatActive=c;let l=this.compressionAge;(w.downbeatAmount===0||o===0)&&(this.compressionStrength=0),this.compressionAge+=a;let u=l<.065&&this.compressionAge>=.065;u&&(this.springVelocity=Math.max(0,this.springVelocity)+this.compressionStrength*7);let d=this.kick>.06&&this.kick-this.previousKick>.015;if(r&&d&&t-this.lastKick>140){let e=Math.min(1,this.kick);this.compressionAge>=.065&&!u&&(this.springVelocity=Math.max(0,this.springVelocity)+(5+Math.sqrt(e)*6)*o),this.lastKick=t}let f=this.energy*.08*o,p=Math.max(1,Math.ceil(a/(1/120))),m=a/p;for(let e=0;e<p;e++)if(this.springVelocity+=((f-this.springHeight)*220-this.springVelocity*20)*m,this.springHeight+=this.springVelocity*m,(this.springHeight<0||this.springHeight>1.9)&&(this.springHeight=Math.max(0,Math.min(1.9,this.springHeight)),this.springVelocity=0),this.ringExtensions[8]=this.springHeight,w.delayAmount<=0)this.ringExtensions.fill(this.springHeight);else{let e=1-Math.exp(-m*65/w.delayAmount);for(let t=7;t>=0;t--)this.ringExtensions[t]+=(this.ringExtensions[t+1]-this.ringExtensions[t])*e}this.flowPhase+=a*(.35+o*(this.bass*2.8+this.motion*2)),T.uFlowPhase.value=this.flowPhase,T.uFlowStrength.value=.2+o*(this.energy*.7+this.bass*.3),this.previousKick=this.kick;let h=Math.max(i(r?.energy),i(r?.bass),i(r?.mid),i(r?.high));h>.01&&(this.colorPhase=(this.colorPhase+a*h*(.055+i(r?.mid)*.13+i(r?.high)*.22+i(r?.variation)*.08)*w.colorReactivity)%1),this.applyColors(i(r?.mid),i(r?.high),i(r?.bass),i(r?.energy))}},ue=x(new t({glslVersion:i,uniforms:T,vertexShader:`precision highp float;
in vec3 position;
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:ce,depthTest:!1,depthWrite:!1,toneMapped:!1})),A=this.scene=new u,j=this.camera=new e(34,1,.01,100);j.position.set(0,2.24,-7.04);let M=this.controls=new te(j,this.canvas);M.target.set(0,.6,0),M.enableDamping=!0,M.dampingFactor=.08,M.screenSpacePanning=!0,M.minDistance=3,M.maxDistance=24,M.mouseButtons.LEFT=c.ROTATE,M.mouseButtons.MIDDLE=c.DOLLY,M.mouseButtons.RIGHT=c.PAN,M.update(),M.saveState();let de=x(new f(2,2)),fe=new l(de,ue);fe.frustumCulled=!1,A.add(fe);let N=1;function pe(){return m(S.domElement,Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(16e5/Math.max(1,h(b).width*h(b).height))))}function me(){let e=pe()*N;S.setPixelRatio(m(S.domElement,()=>e)),S.setSize(h(b).width,h(b).height),S.getDrawingBufferSize(T.resolution.value),j.aspect=h(b).width/Math.max(1,h(b).height),j.fov=s.radToDeg(2*Math.atan(h(b).height/Math.max(1,Math.min(h(b).width,h(b).height))/3.3)),j.updateProjectionMatrix()}let P=new a,he=new a;function F(e){let t=w.audioStrength;T.uThickness.value=w.thickness,T.uBrightness.value=w.brightness*(1+k.kick*t*.12),T.uEdge.value=1+k.high*t*.6;let n=0;for(let r=0;r<9;r++){let i=(8-r)/8,a=r===8,o=w.delayAmount>0?k.ringExtensions[r]:k.springHeight,s=k.compressionAge<.065?Math.sin(Math.PI*k.compressionAge/.065)*k.compressionStrength*.16:0,c=Math.sin(e*95+r*.6)*k.hihatEnvelope*w.trembleAmount*i*t,l=Math.max(0,i*(.12+o*2.7-s)*w.liftHeight+c),u=a?0:k.bass*t*w.breathAmount,d=(.36+r*.185*w.spacing)*w.radius*(1+u);T.ringShape.value[r].set(0,l,0,d);let f=a?0:Math.min(.06,(k.mid*.35+k.high*.65)*t*w.rippleAmount);T.ringRipple.value[r].set(f,-k.flowPhase*2+r*.35);let p=T.ringShape.value[r];n=Math.max(n,Math.hypot(p.x,p.y,p.z)+p.w+T.uThickness.value+f);let m=a?0:Math.min(.12,k.mid*t*w.swayAmount)*i;P.makeRotationX(Math.sin(k.flowPhase*.65)*m),P.multiply(he.makeRotationZ(Math.cos(k.flowPhase*.5)*m*.6)),T.ringRotation.value[r].setFromMatrix4(P)}T.uBoundsRadius.value=n+.08}let I=0,L=0,R=null,z=0,B=0,V=0,H=null,U=-1/0,W=()=>{M.update(),j.updateMatrixWorld(),T.uEye.value.copy(j.position),T.uCameraBasis.value.setFromMatrix4(j.matrixWorld)};this.guiContainer=ie(`Animation85-gui-container`),this.scrollbarStyle=ae(`Animation85-gui-container`),document.body.appendChild(this.guiContainer);let G=this.gui=new ne({title:`15.琉璃律环`,container:this.guiContainer}),K=new Map;function q(e,t,n,r,i,a){K.set(t,[n,r]),e.add(w,t,n,r,i).name(a)}let J=G.addFolder(`音频响应`);J.open(),q(J,`audioStrength`,0,2,.05,`频谱与光流强度`),q(J,`liftHeight`,0,4,.05,`弹簧起伏高度`),q(J,`colorReactivity`,0,3,.05,`音频变色强度`),q(J,`saturationBoost`,0,3,.05,`低频彩度增强`);let Y=G.addFolder(`音频运动细节`);q(Y,`delayAmount`,0,2,.05,`层间弹性延迟`),q(Y,`breathAmount`,0,.08,.005,`低频径向呼吸`),q(Y,`rippleAmount`,0,.05,.001,`中高频波纹`),q(Y,`swayAmount`,0,.12,.005,`中频倾摆`),q(Y,`trembleAmount`,0,.04,.001,`镲片细颤`),q(Y,`downbeatAmount`,0,1.5,.05,`强拍压缩释放`),Y.open();let X=G.addFolder(`动画`);X.open(),X.add(w,`paused`).name(`暂停动画`),q(X,`speed`,0,2,.01,`动画速度`);let Z=G.addFolder(`同心频谱环`);Z.open(),q(Z,`radius`,.65,1.35,.01,`整体半径`),q(Z,`spacing`,.7,1.5,.01,`径向间距`),q(Z,`thickness`,.018,.075,.001,`玻璃管粗细`);let Q=G.addFolder(`光影`),ge=Q.addColor(w,`baseColor`).name(`主色`);q(Q,`brightness`,.2,2,.01,`玻璃亮度`),q(Q,`ior`,1.05,1.6,.01,`折射率`),q(Q,`transmission`,.5,.95,.01,`透光程度`),Q.open();let $=()=>{w.baseColor=le(w.baseColor),w.baseColor!==D&&(D=w.baseColor,O=E(D)),ge.updateDisplay();for(let e of G.controllersRecursive()){let t=e.property;if(t===`paused`)typeof w[t]!=`boolean`&&(w[t]=C[t]);else{let e=K.get(t);if(!e)continue;let n=Number.isFinite(w[t])?w[t]:C[t];w[t]=s.clamp(n,...e)}e.updateDisplay()}T.uIor.value=w.ior,T.uTransmission.value=w.transmission,k.applyColors(k.mid,k.high,k.bass,k.energy),F(I)};G.onChange($),this.endGuiPreferencesLoad=(e=!0)=>{e&&!this.disposed&&$()},this.resetGuiCamera=()=>{let e=M.enableDamping;M.enableDamping=!1,M.update(),M.reset(),M.enableDamping=e,j.updateProjectionMatrix(),W()},this.settingsButton=re(`Animation85-settings-button`),document.body.appendChild(this.settingsButton),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?G.show():G.hide()},{signal:this.events.signal}),G.hide(),this.updateWithAudioData=e=>{H=e,U=performance.now()+250},this.updateAudioAnalysis=(e,t=performance.now())=>{k.updateWithAudioData(e,t),F(I)},this.resetGuiDefaults=()=>{H=null,U=-1/0,I=0,R=null,z=0,B=0,V=performance.now()+2500,k.resetState(),$()},this.resetState=()=>{this.resetGuiDefaults(),L=0,T.time.value=0,this.resetGuiCamera()},this.onWindowResize=()=>{this.disposed||(me(),z=0,B=0,V=performance.now()+2500)},p(this.canvas)||window.addEventListener(`resize`,this.onWindowResize,{signal:this.events.signal}),this.render=()=>{if(this.disposed||this.contextLost||document.hidden)return;let e=performance.now(),t=R===null?0:Math.max(0,e-R);if(R=e,k.updateWithAudioData(e<=U?H:null,e),I+=w.paused?0:Math.min(t,100)/1e3*w.speed,L=Math.min(1.7,L+Math.min(t,100)/1e3),T.time.value=L,W(),F(I),S.render(A,j),t>=250&&(z=0,B=0,V=e+2500),e>V&&t>0&&t<250&&(B+=t,z++,B>=1800)){let t=B/z,n=this.targetFrameRate||60,r=t*n/60,i=N;r>23?i=Math.max(.7,N*.85):r<18&&z>n*1.5&&(i=Math.min(1,N+.05)),Math.abs(i-N)>.001&&(N=i,me(),V=e+2500),z=0,B=0}},this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.contextLost=!0,this.resetState()},{signal:this.events.signal}),this.canvas.addEventListener(`webglcontextrestored`,()=>{this.contextLost=!1,this.onWindowResize(),this.resetState()},{signal:this.events.signal}),document.addEventListener(`visibilitychange`,()=>{H=null,U=-1/0,R=null,k.resetState(),z=0,B=0,V=performance.now()+2500,F(I)},{signal:this.events.signal}),this.resetState(),this.onWindowResize()}dispose(){if(!this.disposed){this.disposed=!0,this.events?.abort(),g(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove(),this.controls?.dispose();for(let e of this.resources)e.dispose();this.resources.clear(),this.scene?.clear(),this.renderer?.dispose(),this.visual&&(this.visual.updateWithAudioData=b,this.visual.resetState=b,this.visual.applyColors=b);for(let e of[`render`,`updateWithAudioData`,`updateAudioAnalysis`,`resetState`,`resetGuiCamera`,`resetGuiDefaults`,`onWindowResize`,`endGuiPreferencesLoad`])this[e]=b;for(let e of[`renderer`,`scene`,`camera`,`controls`,`uniforms`,`visual`,`gui`,`guiContainer`,`scrollbarStyle`,`settingsButton`])this[e]=null}}};export{x as default};