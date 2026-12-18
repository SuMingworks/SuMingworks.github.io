import{B as e,Fr as t,Kt as n,Ur as r,aa as i,ca as a,co as o,lr as s,or as c,pr as l,sa as u,uo as d}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as f,n as p,r as m}from"./VisualizationApp-DTJNNXFw.js";import{E as h}from"./dist-DKq6-tu0.js";import{t as g}from"./AnimationCameraControls-DRTTfE91.js";import{a as _,i as v,n as y,r as b,t as x}from"./GUIHelper-Cf4k5fLs.js";import{a as S,i as C}from"./PerceptualColor-Btq19WJm.js";var w=`#6571ff`,T=class{static get audioProfile(){return{smoothing:.7,bands:Array.from({length:64},(e,t)=>({name:String(t),startBin:Math.max(1,Math.floor(35*(16e3/35)**(t/64)*2048/44100)),endBin:Math.max(1,Math.floor(35*(16e3/35)**((t+1)/64)*2048/44100))}))}}constructor(e,t={}){this.canvas=e,this.resources=new Set,this.events=new AbortController,this.globalBackgroundPolicy=`inherit`;try{this.init(t)}catch(e){throw this.dispose(),e}}init(y={}){let T=this.canvas;if(this.scene||this.disposed)return;let E=e=>(this.resources.add(e),e);function ee(e=w){let t=C(e),n={hue:t,phase:0,chroma:.16,lightness:.64,separation:.055};return{state:n,reset:()=>Object.assign(n,{hue:t,phase:0,chroma:.16,lightness:.64,separation:.055}),update(e,r,i,a){let o=r?e:null,c=e=>Math.min(1,Math.max(0,Number.isFinite(o?.[e])?o[e]:0)),l=c(`mid`),u=c(`high`),d=c(`bass`),f=Math.max(0,Math.min(i||0,.1)),p=Math.sqrt(Math.max(c(`energy`),d,l,u));r&&a>0&&p>.01?n.phase=(n.phase+f*p*a*(.1+l*.3+u*.25+c(`variation`)*.12))%1:n.phase=0;let m=t+n.phase+(l*.16+u*.24+c(`brightness`)*.2)*a,h=1-Math.exp(-f/(r?.16:.18)),g=s.euclideanModulo(m-n.hue+.5,1)-.5;return n.hue=t+s.euclideanModulo(n.hue-t+g*h,1),n.chroma+=(.16+d*.075-n.chroma)*h,n.lightness+=(.64+c(`energy`)*.065+u*.025-n.lightness)*h,n.separation+=(.055+u*.065-n.separation)*h,n}}}let D=new Map;function te(e){return D.has(e)||D.set(e,S(e)),D.get(e)}let O=ee(),k=O.state.hue,A=this.renderer=new h({canvas:this.canvas,antialias:!0,alpha:!0});A.setPixelRatio(p(A.domElement,()=>Math.min(devicePixelRatio,2))),A.setClearColor(0,0),A.outputColorSpace=i,A.toneMapping=0;let j=this.scene=new u,M=this.camera=new t(-500,500,500,-500,.1,3e3);M.position.z=1e3;let N=this.controls=new g(M,A.domElement);N.mouseButtons.LEFT=c.ROTATE,N.mouseButtons.RIGHT=c.PAN,N.mouseButtons.MIDDLE=c.DOLLY,N.enableDamping=!0,N.dampingFactor=.08,N.screenSpacePanning=!0,N.rotateSpeed=.65,N.panSpeed=.8,N.zoomSpeed=.9,N.minZoom=.35,N.maxZoom=4,N.minPolarAngle=.02,N.maxPolarAngle=Math.PI-.02,N.saveState();let P={sceneScale:1,animationSpeed:1,layerSpeed:1,particleSpeed:1,lineWidth:1,needleWidth:1,needleLength:1,glowOpacity:1,particleSize:1,particleOpacity:1,bassResponse:1,midResponse:1,highResponse:1,beatResponse:1,baseColor:w,colorReactivity:1,colorSpeed:1,saturationBoost:1,layerSeparation:1,needleColorSpan:.65,brightness:1};this.defaultSettings=Object.freeze(P);let F=this.settings={...P};for(let e of Object.keys(P))Number.isFinite(y[e])&&(F[e]=y[e]);let ne=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e)?e:w;F.baseColor=ne(y.baseColor);let I=this.uniforms={uTime:{value:0},uSeed:{value:0},uPointScale:{value:1},uBass:{value:0},uMid:{value:0},uHigh:{value:0},uEnergy:{value:0},uFlow:{value:0},uColor:{value:new d(0,1,0,0)},uBaseHueOffset:{value:C(F.baseColor)-k},uPaletteHue:{value:C(`#f10aff`)},uActivity:{value:0},uMotion:{value:0},uHihat:{value:0},uKick:{value:0},uPercussive:{value:0},uExpansion:{value:0},uSnareAge:{value:10},uSnarePower:{value:0},uSnareOrigin:{value:0},uOrbit:{value:new o},uHighlight:{value:0},uParticleFlow:{value:0},uPulseAge:{value:new d(10,10,10,10)},uPulsePower:{value:new d},uSpectrum:{value:new Float32Array(64)},uWave:{value:new Float32Array(128)},uLineWidth:{value:1},uNeedleWidth:{value:1},uNeedleLength:{value:1},uGlowOpacity:{value:1},uParticleSize:{value:1},uParticleOpacity:{value:1},uHueSeparation:{value:1},uBrightness:{value:1},uNeedleColorSpan:{value:.65},uHueResponse:{value:1},uBeatStrength:{value:1}},re,L,R=0,z=performance.now(),B=0,V=null,ie=1,H={kick:{previous:0,cooldown:0},snare:{previous:0,cooldown:0}},ae=0,U=Math.PI*2;function W(e=0,t=1){return e+(t-e)*re()}function G(e){return e[Math.floor(W(0,e.length))]}function oe(){return Math.sqrt(-2*Math.log(Math.max(W(),1e-7)))*Math.cos(U*W())}function se(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}let ce=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+uSeed)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`,le=`
vec2 tilt(vec2 p){
  p*=vec2(1.15,.72);
  float a=.86+sin(uTime*.09)*.025;
  return mat2(cos(a),sin(a),-sin(a),cos(a))*p;
}
`,ue=`

vec3 perceptualLinear(vec3 lch) {
    float angle = lch.z * 6.28318530718;
    vec2 ab = vec2(cos(angle), sin(angle)) * lch.y;
    vec3 lms = vec3(lch.x + .3963377774*ab.x + .2158037573*ab.y,
                    lch.x - .1055613458*ab.x - .0638541728*ab.y,
                    lch.x - .0894841775*ab.x - 1.291485548*ab.y);
    lms = lms*lms*lms;
    return vec3(dot(vec3(4.0767416621,-3.3077115913,.2309699292),lms),
                dot(vec3(-1.2684380046,2.6097574011,-.3413193965),lms),
                dot(vec3(-.0041960863,-.7034186147,1.707614701),lms));
}
bool perceptualInGamut(vec3 rgb) {
    return min(min(rgb.r,rgb.g),rgb.b)>=0. && max(max(rgb.r,rgb.g),rgb.b)<=.95;
}
vec3 perceptualColor(float lightness,float chroma,float hue) {
    vec3 lch=vec3(clamp(lightness,.08,.9),max(0.,chroma),hue);
    vec3 rgb=perceptualLinear(lch);
    if(perceptualInGamut(rgb))return rgb;
    float lo=0.,hi=lch.y;
    vec3 best=perceptualLinear(vec3(lch.x,0.,hue));
    for(int i=0;i<7;i++){
        float c=(lo+hi)*.5;
        vec3 candidate=perceptualLinear(vec3(lch.x,c,hue));
        if(perceptualInGamut(candidate)){lo=c;best=candidate;}else{hi=c;}
    }
    return best;
}

uniform vec4 uColor;
uniform float uPaletteHue,uBaseHueOffset,uActivity,uHigh,uMid,uBass,uHueSeparation,uBrightness,uHueResponse,uNeedleColorSpan;
vec3 audioColor(vec3 lab,float spatial,float role,float highlight,float hueOffset){
  float sourceChroma=length(lab.yz);
  float sourceHue=atan(lab.z,lab.y)/6.28318530718;
  float sourceOffset=fract(sourceHue-uPaletteHue+.5)-.5;
  float outerOffset=.06*uMid-.025*uBass;
  float innerOffset=.24+.10*uMid-.05*uHigh;
  float needleOffset=-.14-.10*uHigh+.035*uBass;
  float layerOffset=role<1.5?mix(outerOffset,innerOffset,clamp(role,0.,1.)):needleOffset;
  float targetHue=uPaletteHue+sourceOffset*.16+layerOffset*uHueSeparation;
  float difference=fract(targetHue-sourceHue+.5)-.5;
  float hue=sourceHue+(difference*uActivity+spatial*uColor.w)*uHueResponse+uColor.x+hueOffset+uBaseHueOffset;
  float chroma=mix(sourceChroma,max(sourceChroma,.14),uActivity)*uColor.y;
  if(role>1.5)chroma=max(chroma,.15*min(1.,uNeedleColorSpan*4.));
  float light=mix(lab.x,min(lab.x,.77),uActivity)+uColor.z*.35+highlight*.065;
  return perceptualColor(min(.86,light*uBrightness),chroma,hue);
}
`,de=`
uniform vec4 uPulseAge,uPulsePower;
uniform float uBeatStrength,uPercussive;
float layerPulse(float lane){
  float pulse=0.;
  for(int i=0;i<4;i++){
    float age=uPulseAge[i]-(lane+1.)*.045;
    float t=max(0.,age);
    pulse+=step(0.,age)*(1.-exp(-t*mix(40.,90.,uPercussive)))*exp(-t*mix(6.,11.,uPercussive))*uPulsePower[i];
  }
  return min(pulse,1.)*uBeatStrength;
}
`,fe=E(new a({uniforms:I,transparent:!0,blending:2,depthTest:!1,depthWrite:!1,side:2,vertexShader:`
  uniform float uTime,uSeed,uBass,uMid,uEnergy,uMotion,uActivity,uHighlight,uKick,uExpansion;
  uniform float uSnareAge,uSnarePower,uSnareOrigin;
  uniform float uSpectrum[64],uWave[128];
  uniform float uLineWidth,uNeedleWidth,uNeedleLength,uGlowOpacity;
  uniform vec2 uOrbit;
  attribute vec4 aArc,aMotion,aLayer;
  attribute vec3 aColor;
  attribute float aAlpha;
  varying vec2 vUv;varying vec3 vColor;varying float vAlpha,vKind,vHighlight,vRole,vNeedleHue;
  ${ce}
  ${le}
  ${de}
  void main(){
    vUv=uv;vColor=aColor;vAlpha=aAlpha;vKind=aMotion.w;
    float phase=aMotion.z,kind=aMotion.w;
    float lane=aLayer.x,group=aLayer.y;
    vRole=kind>2.5?2.:(group>=0.?(group>1.5?1.:0.):clamp((318.-aArc.x-position.y*aArc.w)/73.,0.,1.));
    float pulse=layerPulse(lane);
    float start=aArc.y,sweep=aArc.z;
    float radius=aArc.x*(1.+uBass*.045+uKick*uBeatStrength*.012);
    float width=aArc.w*(1.+uMid*.16)*(kind>2.5?uNeedleWidth:(kind>1.5?uLineWidth:1.));
    if(kind>.5&&kind<1.5)vAlpha*=uGlowOpacity;
    if(group>=0.&&kind<2.5){
      float orbit=group>1.5?uOrbit.x:uOrbit.y;
      start+=orbit;
      radius+=(aArc.x-aLayer.z)*(uBass*.8+uEnergy*.3+uExpansion*.45);
      radius+=pulse*(5.+(lane+1.)*4.);
      sweep*=1.+(uMid*.12+uExpansion*.035)*sin(orbit*.7+group*1.8);
      start+=(aArc.z-sweep)*.5;
    }
    float angle=start+(kind>2.5?0.:uv.x*sweep);
    vNeedleHue=kind>2.5?.5*sin(angle-.6):0.;
    vHighlight=0.;
    if(kind<2.5){
      float d=atan(sin(angle-uHighlight),cos(angle-uHighlight));
      float sweepAngle=uSnareOrigin+uSnareAge*(2.3+uMotion*1.5);
      float sd=atan(sin(angle-sweepAngle),cos(angle-sweepAngle));
      float snare=exp(-sd*sd*12.)*exp(-uSnareAge*3.6)*uSnarePower*uBeatStrength;
      vHighlight=min(1.25,exp(-d*d*5.)*uActivity*(.25+uMotion*.55)+snare*.85);
    }
    vAlpha*=.84+uEnergy*.24+pulse*.12;
    if(kind<1.5){radius+=sin(phase*.7+uTime*.4)*2.;}
    else if(kind<2.5){angle+=sin(uTime*.18)*.04;}
    vec2 direction=vec2(cos(angle),sin(angle));
    vec2 p;
    if(kind>2.5){
      float bin=abs(fract(angle/6.2831853)*2.-1.)*63.;int index=int(bin);
      float spectrum=mix(uSpectrum[index],uSpectrum[min(index+1,63)],fract(bin));
      float wave=uWave[int(mod(phase*2.,128.))];
      float lengthFactor=.10+pow(spectrum,.82)*(.43+uExpansion*.06);
      p=direction*(radius+uv.x*(aArc.z+radius*lengthFactor)*uNeedleLength+wave*3.)
        +vec2(-direction.y,direction.x)*position.y*width;
      vAlpha*=.62+spectrum*.65;
    }else{
      float wobble=(noise(vec2(angle*2.+phase*.02,uTime*.18))-.5);
      radius+=wobble*(kind<1.5?1.2:.4);
      p=direction*(radius+position.y*width);
    }
    p+=aMotion.xy;p=tilt(p);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);
  }`,fragmentShader:`
  ${ue}
  varying vec2 vUv;varying vec3 vColor;varying float vAlpha,vKind,vHighlight,vRole,vNeedleHue;
  void main(){
    float y=abs(vUv.y*2.-1.);
    float profile=vKind>.5&&vKind<1.5?exp(-y*y*5.5)*(1.-smoothstep(.75,1.,y)):1.-smoothstep(.55,1.,y);
    float ends=smoothstep(0.,.003,vUv.x)*(1.-smoothstep(.997,1.,vUv.x));
    float role=vRole;
    float highlight=vHighlight+(vKind>2.5?vUv.x*uActivity*.18:0.);
    float needleHue=vNeedleHue*uNeedleColorSpan*(1.+uHigh*uActivity*uHueResponse*.2);
    vec3 color=audioColor(vColor,vUv.y-.5,role,highlight,needleHue);
    gl_FragColor=vec4(color,vAlpha*profile*ends*(1.+vHighlight*.2));
    #include <colorspace_fragment>
  }`})),pe=E(new a({uniforms:I,transparent:!0,blending:2,depthTest:!1,depthWrite:!1,vertexShader:`
  uniform float uTime,uSeed,uPointScale,uBass,uHigh,uFlow,uParticleFlow,uHihat;
  uniform float uParticleSize,uParticleOpacity;
  attribute vec3 aColor;attribute float aAlpha,aSize,aPhase;
  varying vec3 vColor;varying float vAlpha,vSpark,vRole;
  ${ce}
  ${le}
  ${de}
  void main(){
    vRole=clamp((328.-length(position.xy))/100.,.12,.9);
    vColor=aColor;float n=noise(vec2(aPhase*5.,sin(uTime*.75)*5.));
    vSpark=smoothstep(.8,.95,n);
    vAlpha=aAlpha*(.7+.3*n)*(.65+uHigh*.35+uHihat*vSpark*.25)*uParticleOpacity;
    vec3 p=position;
    float lane=fract(aPhase*.618)*2.-1.;
    float pulse=layerPulse(lane);
    float orbit=uParticleFlow*(.65+fract(aPhase*.3819)*.35);
    p.xy=mat2(cos(orbit),sin(orbit),-sin(orbit),cos(orbit))*p.xy;
    float drift=fract(aPhase*.618+uFlow);
    float burst=sin(drift*3.14159)*12.+pulse*14.;
    vec2 tangent=normalize(vec2(-p.y,p.x));
    p.xy*=1.+uBass*.045+burst/max(length(p.xy),1.);
    p.xy+=tangent*pulse*(10.+fract(aPhase*.713)*16.);
    p.xy+=vec2(sin(uTime*.22+aPhase),cos(uTime*.18+aPhase))*3.;p.xy=tilt(p.xy);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=aSize*uPointScale*(1.+uHihat*vSpark*.22)*uParticleSize;
  }`,fragmentShader:`
  ${ue}
  varying vec3 vColor;varying float vAlpha,vSpark,vRole;
  void main(){vec2 q=gl_PointCoord*2.-1.;
    q=mat2(.652,-.758,.758,.652)*q;
    float r=length(q*vec2(1.,1.45));
    float disc=1.-smoothstep(.72,1.,r);
    float diamond=1.-smoothstep(.35,.62,abs(q.x)+abs(q.y));
    gl_FragColor=vec4(audioColor(vColor,0.,vRole,vSpark*.12,0.),vAlpha*(disc+diamond*vSpark*.15));
    #include <colorspace_fragment>
  }`}));function me(t){let r={position:[],uv:[],aArc:[],aMotion:[],aLayer:[],aColor:[],aAlpha:[]},i=[];for(let e of t){let t=e.kind>2.5?1:96,n=r.position.length/3,a=te(e.color);for(let n=0;n<=t;n++)for(let i=0;i<2;i++)r.position.push(0,i-.5,0),r.uv.push(n/t,i),r.aArc.push(e.radius,e.start,e.sweep,e.width),r.aMotion.push(e.x,e.y,e.phase,e.kind),r.aLayer.push(e.lane??0,e.group??-1,e.center??e.radius,0),r.aColor.push(...a),r.aAlpha.push(e.alpha);for(let e=0;e<t;e++){let t=n+e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}}let a=E(new e);for(let[e,t]of Object.entries(r))a.setAttribute(e,new n(t,{position:3,uv:2,aArc:4,aMotion:4,aLayer:4,aColor:3,aAlpha:1}[e]));return a.setIndex(i),a}function he(){L=crypto.getRandomValues(new Uint32Array(1))[0],re=se(L),I.uSeed.value=L%1e4;let t=[`#5100ff`,`#6100ff`,`#8600ff`,`#b500ff`],i=[`#d600ff`,`#f10aff`,`#ff20ee`,`#ab06ff`],a=[`#fff270`,`#e6d446`,`#fff8b8`,`#fffde8`,`#c3abff`,`#a69eff`,`#ffe829`,`#7457ff`,`#44d9e9`],o=W(-.035,.035),s=[],c=[],u=[],d=[],f=[],p=[];function m(e,t,n={}){s.push({kind:e,phase:t,radius:285,start:o,sweep:U-.2,width:2,x:0,y:0,color:G(i),alpha:.5,...n})}for(let e=0;e<16;e++)m(1,e,{radius:281+W(-9,9),width:W(85,145),start:o+.05,sweep:5.95,color:G(t),alpha:.045}),m(1,e+20,{radius:290+W(-15,15),width:W(130,190),start:3.25+o,sweep:2.7,color:`#2800ff`,alpha:.026});let h=[{r:318,start:.24,length:2.45},{r:318,start:2.91,length:2.63},{r:245,start:.05,length:4.78}],g=40;for(let[e,t]of h.entries())for(let n=0;n<16;n++){let r=t.r+(n-7.5)*1.65+W(-.5,.5),a=G(i),s={lane:n/15*2-1,group:e,center:t.r,radius:r,start:t.start+o+W(-.008,.008),sweep:t.length,width:W(1.1,2.8),color:a,alpha:W(.48,.85)};m(1,g++,{...s,width:15,alpha:.038}),m(2,g++,s)}for(let e=0;e<180;e++){let t=e/180*U;if(t>.28&&t<.57||t>2.2&&t<2.55)continue;let n=Math.sin(t)<-.1;m(3,e,{radius:n?W(235,275):W(209,234),start:t,sweep:n?W(25,62):W(4,13),width:W(.7,1.65),color:W()<.2?`#fff8dc`:`#ead53b`,alpha:W(.32,.75)})}for(let e=0;e<440;e++){let t=W()<.8?W(Math.PI*.95,U*1.02):W(0,U),n=298+oe()*48;c.push(Math.cos(t)*n,Math.sin(t)*n,0),u.push(...te(G(a))),d.push(W(.28,.95)),f.push(W(3,13)*(W()<.08?1.55:1)),p.push(e)}let _=new l(me(s),fe);_.frustumCulled=!1,j.add(_);let v=E(new e);for(let[e,t,r]of[[`position`,c,3],[`aColor`,u,3],[`aAlpha`,d,1],[`aSize`,f,1],[`aPhase`,p,1]])v.setAttribute(e,new n(t,r));let y=new r(v,pe);y.frustumCulled=!1,j.add(y)}function ge(){O.reset(),I.uColor.value.set(0,1,0,0),V=null,R=0,I.uTime.value=0;for(let e of[`uBass`,`uMid`,`uHigh`,`uEnergy`,`uActivity`,`uMotion`,`uHihat`,`uKick`,`uPercussive`,`uExpansion`,`uSnarePower`,`uSnareOrigin`,`uHighlight`,`uParticleFlow`,`uFlow`])I[e].value=0;I.uSnareAge.value=10,ae=0;for(let e of Object.values(H))e.previous=0,e.cooldown=0;I.uOrbit.value.set(0,0),I.uPulseAge.value.set(10,10,10,10),I.uPulsePower.value.set(0,0,0,0),B=0,I.uSpectrum.value.fill(0),I.uWave.value.fill(0)}function _e(){A.setSize(m(T).width,m(T).height),ie=A.getPixelRatio()*Math.min(m(T).width,m(T).height)/1020;let e=m(T).width/m(T).height;M.left=-510*Math.max(1,e),M.right=-M.left,M.top=510*Math.max(1,1/e),M.bottom=-M.top,M.updateProjectionMatrix()}j.position.y=65;function ve(e,t,n,r){let i=H[e];i.cooldown=Math.max(0,i.cooldown-n);let a=t-i.previous,o=!r&&i.cooldown===0&&t>.1&&a>Math.max(.035,i.previous*.1);return i.previous=t,o&&(i.cooldown=e===`kick`?.16:.13),o?1-Math.exp(-t):0}function ye(e,t){let n=Number.isFinite(t)?t:performance.now(),r=V===null?1/60:Math.max(0,(n-V)/1e3);(V===null||n>V)&&(V=n);let i=Math.min(r,.05),a=!!e?.isPlaying,o=a?e.audioFeature?.animation:null,c=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),l=o?{...o,bass:c((o.bass??0)*F.bassResponse),mid:c((o.mid??0)*F.midResponse),high:c((o.high??0)*F.highResponse)}:null,u=c(l?.percussive);for(let[e,t]of[[`uBass`,`bass`],[`uMid`,`mid`],[`uHigh`,`high`],[`uEnergy`,`energy`],[`uMotion`,`motion`]])I[e].value=c(l?.[t]);let d=e=>Number.isFinite(e)?Math.max(0,e):0,f=a?d(l?.kick):0,p=a?d(l?.snare):0;I.uKick.value=1-Math.exp(-f),I.uHihat.value=a?1-Math.exp(-d(l?.hihat)*F.beatResponse):0,I.uPercussive.value=u;let m=Number.isFinite(l?.energyTrend)?Math.min(1,Math.max(-1,l.energyTrend)):0,h=a?c(c(l?.energy)*.55+m*.2+c(l?.variation)*.2):0;I.uExpansion.value=h;let g=a?c(Math.max(l?.energy??0,l?.mid??0,l?.high??0)*5):0;I.uActivity.value=g;let _=Math.min(r,.5)*(a?F.colorSpeed:1),v=Math.max(1,Math.ceil(_/.1)),y=O.state;for(let e=0;e<v;e++)y=O.update(l,a,_/v,F.colorReactivity);I.uColor.value.set(y.hue-k,1+(y.chroma/.16-1)*F.saturationBoost,y.lightness-.64,y.separation-.055);let b=I.uMotion.value,x=I.uActivity.value;I.uOrbit.value.x-=i*x*(.055+b*.12)*F.layerSpeed,I.uOrbit.value.y+=i*x*(.04+b*.09)*F.layerSpeed,I.uHighlight.value+=i*x*(.5+b*1.5),I.uParticleFlow.value+=i*x*(.018+b*.1)*F.particleSpeed,I.uFlow.value+=i*(.008+I.uHigh.value*.012)*F.particleSpeed;for(let e=0;e<4;e++)I.uPulseAge.value.setComponent(e,Math.min(10,I.uPulseAge.value.getComponent(e)+r));I.uSnareAge.value=Math.min(10,I.uSnareAge.value+r);let S=ve(`kick`,f,r,r>.5),C=ve(`snare`,p,r,r>.5);S&&(I.uPulseAge.value.setComponent(B,0),I.uPulsePower.value.setComponent(B,S),B=(B+1)%4),C&&(I.uSnareAge.value=0,I.uSnarePower.value=C,I.uSnareOrigin.value=(I.uHighlight.value+ae++*2.399963)%U);let w=a?e?.audioFeature?.customBands:null;for(let e=0;e<64;e++)I.uSpectrum.value[e]=c(w?.[String(e)]);let T=a?e?.waveformData:null;for(let e=0;e<128;e++){let t=e/127,n=T?.[Math.floor(t*(T.length-1))];I.uWave.value[e]=Number.isFinite(n)?s.clamp((n-128)/128,-1,1)*Math.sin(Math.PI*t):0}}let be=()=>{I.uTime.value=R,N.update(),I.uPointScale.value=ie*M.zoom*j.scale.x,A.render(j,M)};this.guiContainer=b(`Animation84-gui-container`),this.scrollbarStyle=x(`Animation84-gui-container`),document.body.appendChild(this.guiContainer);let K=this.gui=new _({title:`9.幻彩环流`,container:this.guiContainer}),xe=new Map;function q(e,t,n,r,i,a){return xe.set(t,[n,r]),e.add(F,t,n,r,i).name(a)}let J=K.addFolder(`画面参数`);q(J,`sceneScale`,.5,1.5,.01,`整体大小`),q(J,`lineWidth`,.4,2.5,.05,`弧线粗细`),q(J,`needleWidth`,.2,4,.05,`针线粗细`),q(J,`needleLength`,0,2,.05,`针线长度`),q(J,`glowOpacity`,0,1.6,.05,`底光强度`),q(J,`particleSize`,.3,2.5,.05,`粒子大小`),q(J,`particleOpacity`,0,1.5,.05,`粒子亮度`);let Y=K.addFolder(`动画与音频`);q(Y,`animationSpeed`,0,2.5,.05,`基础动画速度`),q(Y,`layerSpeed`,0,3,.05,`弧线错位速度`),q(Y,`particleSpeed`,0,3,.05,`粒子流动速度`),q(Y,`bassResponse`,0,2,.05,`低频响应`),q(Y,`midResponse`,0,2,.05,`中频响应`),q(Y,`highResponse`,0,2,.05,`高频响应`),q(Y,`beatResponse`,0,2,.05,`鼓点响应`);let X=K.addFolder(`音频配色`);X.addColor(F,`baseColor`).name(`基础色`),q(X,`colorReactivity`,0,1.5,.05,`音频色相幅度`),q(X,`colorSpeed`,.25,3,.05,`变色响应速度`),q(X,`saturationBoost`,0,2,.05,`低频饱和增强`),q(X,`layerSeparation`,0,1.8,.05,`内外圈色差`),q(X,`needleColorSpan`,0,1,.01,`针线色彩跨度`),q(X,`brightness`,.6,1.2,.01,`颜色明度`),K.open();for(let e of[J,Y,X])e.open();let Se={lineWidth:`uLineWidth`,needleWidth:`uNeedleWidth`,needleLength:`uNeedleLength`,glowOpacity:`uGlowOpacity`,particleSize:`uParticleSize`,particleOpacity:`uParticleOpacity`,beatResponse:`uBeatStrength`,colorReactivity:`uHueResponse`,layerSeparation:`uHueSeparation`,needleColorSpan:`uNeedleColorSpan`,brightness:`uBrightness`},Z=()=>{F.baseColor=ne(F.baseColor),I.uBaseHueOffset.value=C(F.baseColor)-k;for(let e of K.controllersRecursive()){let t=e.property,n=xe.get(t);if(!n)continue;let r=Number.isFinite(F[t])?F[t]:P[t];F[t]=s.clamp(r,...n),e.updateDisplay()}j.scale.setScalar(F.sceneScale);for(let[e,t]of Object.entries(Se))I[t].value=F[e]};K.onChange(Z),this.endGuiPreferencesLoad=(e=!0)=>{e&&Z()},this.resetGuiCamera=()=>{let e=N.enableDamping;N.enableDamping=!1,N.update(),N.reset(),N.enableDamping=e,M.updateProjectionMatrix()},this.settingsButton=v(`Animation84-settings-button`),document.body.appendChild(this.settingsButton),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?K.show():K.hide()},{signal:this.events.signal}),K.hide();let Q=null,$=-1/0;this.updateWithAudioData=e=>{Q=e,$=performance.now()+250},this.updateAudioAnalysis=ye,this.resetGuiDefaults=()=>{Q=null,$=-1/0,z=performance.now(),ge(),Z()},this.resetState=()=>{this.resetGuiDefaults(),this.resetGuiCamera()},this.onWindowResize=()=>{A.setPixelRatio(p(A.domElement,()=>Math.min(devicePixelRatio,2))),_e()},f(this.canvas)||window.addEventListener(`resize`,this.onWindowResize,{signal:this.events.signal}),this.render=()=>{if(this.disposed||this.contextLost||document.hidden)return;let e=performance.now(),t=Math.max(0,(e-z)/1e3);z=e,R+=Math.min(t,.05)*F.animationSpeed,ye(e<=$?Q:null,e),be()},this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.contextLost=!0,this.resetState()},{signal:this.events.signal}),this.canvas.addEventListener(`webglcontextrestored`,()=>{this.contextLost=!1,this.onWindowResize(),this.resetState()},{signal:this.events.signal}),document.addEventListener(`visibilitychange`,()=>{Q=null,$=-1/0,z=performance.now(),V=null;for(let e of Object.values(H))e.previous=0,e.cooldown=0},{signal:this.events.signal}),Z(),ge(),_e(),he()}dispose(){if(!this.disposed){this.disposed=!0,this.events.abort(),y(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove(),this.controls?.dispose();for(let e of this.resources)e.dispose();this.resources.clear(),this.scene?.clear(),this.renderer?.dispose();for(let e of[`render`,`updateWithAudioData`,`updateAudioAnalysis`,`resetState`,`resetGuiCamera`,`resetGuiDefaults`,`onWindowResize`,`endGuiPreferencesLoad`])this[e]=()=>{};for(let e of[`renderer`,`scene`,`camera`,`controls`,`uniforms`,`gui`,`guiContainer`,`settingsButton`,`scrollbarStyle`])this[e]=null}}};export{T as default};