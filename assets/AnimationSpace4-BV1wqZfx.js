import{B as e,Bn as t,Da as n,Ea as r,Gi as i,It as a,K as o,Kn as s,Lr as c,Q as l,Rn as u,Rr as d,Ur as f,Ut as p,Wr as m,Xn as ee,aa as h,ca as g,co as _,lo as v,lr as y,mr as te,nn as b,pr as x,sa as ne,ua as re,z as S,za as ie,zr as ae}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as oe,r as C}from"./VisualizationApp-CO92nW_H.js";import{n as w,t as se}from"./AnimationInputListeners-De6hKk6V.js";import{E as ce,_ as le,g as ue,v as de}from"./dist-DKq6-tu0.js";import{t as fe}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as pe,i as me,n as T,r as he,t as ge}from"./GUIHelper-BEGkF_Fq.js";import{a as _e,p as ve}from"./PerceptualColor-Ddu7JU1C.js";var ye=`/assets/visualizations/AnimationSpace4/dream-crescent-portrait.png`,E=class{constructor(e){this.canvas=e,this.gui=null,this.guiContainer=null,this.settingsButton=null,this.guiVisible=!1,this._disposed=!1,this._listeners=[],this.init()}init(){let w=this.canvas,T=(e,t,n)=>{se(e,t,n),this._listeners.push([e,t,n])},E=new ne,D=new c(48,C(w).width/C(w).height,.1,100);D.position.set(0,.12,10.2),D.lookAt(-.08,.08,0);function be(){let e=C(w).width/C(w).height;D.aspect=e,D.fov=y.radToDeg(2*Math.atan(Math.tan(y.degToRad(48)/2)*Math.max(1,.78/e))),D.updateProjectionMatrix()}be();let O=new ce({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`});O.setSize(C(w).width,C(w).height),O.setPixelRatio(oe(O.domElement,()=>Math.min(devicePixelRatio,2))),O.outputColorSpace=h,O.toneMapping=4,O.toneMappingExposure=1,O.setClearColor(0,0),this.canvas.style.backgroundColor=`transparent`;let k=new de(O);k.addPass(new le(E,D));let xe=new fe(new _(C(w).width,C(w).height),.82,.48,.68);k.addPass(xe),k.addPass(new ue);let A=(e,t)=>e+Math.random()*(t-e),j=e=>e<0?0:e>1?1:e,M=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),Se=(e,t,n)=>j((e-t)/Math.max(1e-6,n-t)),Ce=(e,t,n)=>{let r=t-e,i=j((n-e)/(Math.abs(r)<1e-6?1e-6:r));return i*i*(3-2*i)},we=e=>{let t=Se(e,.2,.82);return t*t*(3-2*t)},Te=new g({depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0},uResolution:{value:new _(C(w).width,C(w).height)},uAmbience:{value:0}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`
 precision highp float; varying vec2 vUv; uniform float uTime; uniform vec2 uResolution;
 uniform float uAmbience;
 float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
 void main(){
   vec2 p=vUv*2.-1.; p.x*=uResolution.x/uResolution.y;
   float r=length(p);
   vec3 c=vec3(.00025,.0004,.0010);
   // 段落气氛：uAmbience=0 时与 V1.6.4 完全一致，只在段落强弱上做整体加深
   float ambNeb=1.0+uAmbience*.95;
   float ambCore=1.0+uAmbience*.55;
   float center=exp(-r*r*2.35);
   c+=vec3(.004,.010,.030)*center*.42*ambCore;
   float n=fbm(p*1.65+vec2(uTime*.003,-uTime*.002));
   c+=vec3(.018,.006,.038)*smoothstep(.64,.88,n)*.09*ambNeb;
   float n2=fbm(p*2.8+vec2(-uTime*.002,uTime*.003));
   c+=vec3(.002,.022,.040)*smoothstep(.68,.91,n2)*.05*ambNeb;
    float vig=1.0-smoothstep(.30,1.42,r);
   c*=.28+vig*.76;
   gl_FragColor=vec4(c,1.);
 }`}),Ee=new x(new ae(2,2),Te);Ee.frustumCulled=!1,Ee.renderOrder=-100,E.add(Ee);function De(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,.6)`),n.addColorStop(.2,`rgba(255,255,255,.13)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),t.save(),t.translate(64,64),t.beginPath();for(let e=0;e<8;e++){let n=-Math.PI/2+e*Math.PI/4,r=e%2?5:42,i=Math.cos(n)*r,a=Math.sin(n)*r;e?t.lineTo(i,a):t.moveTo(i,a)}t.closePath(),t.fillStyle=`rgba(255,255,255,.95)`,t.fill(),t.restore();let r=new o(e);return r.colorSpace=h,r}let Oe=De();function ke(){let e=new re,t=2.12,n=1.7,r=-.14,i=.59,a=y.degToRad(60),o=y.degToRad(300),s=y.degToRad(292),c=y.degToRad(68),l=new _(r+Math.cos(a)*t,Math.sin(a)*t),u=new _(r+Math.cos(o)*t,Math.sin(o)*t),d=new _(i+Math.cos(s)*n,Math.sin(s)*n);return e.moveTo(l.x,l.y),e.absarc(r,0,t,a,o,!1),e.quadraticCurveTo(u.x+.1,u.y+.015,d.x,d.y),e.absarc(i,0,n,s,c,!0),e.quadraticCurveTo(l.x+.1,l.y-.015,l.x,l.y),e.closePath(),e}let N=new p(ke(),{depth:.16,bevelEnabled:!0,bevelSegments:8,bevelSize:.045,bevelThickness:.038,curveSegments:128,steps:1});N.computeBoundingBox();let Ae=N.boundingBox.getCenter(new v);N.translate(-Ae.x,-Ae.y,-Ae.z);let P=new b;P.position.set(-.18,.02,.05),P.rotation.y=-.035;let F=new b;F.name=`MoonCharacterRig`,P.add(F);let je=new ie,I=je.load(ye);I.colorSpace=h,I.minFilter=ee,I.magFilter=s,I.generateMipmaps=!0;let Me=new te({map:I,transparent:!0,alphaTest:.018,depthWrite:!1,depthTest:!0,toneMapped:!1,side:2}),Ne=new ae(1.42,2.15);Ne.translate(.08,.73,0);let Pe=new x(Ne,Me);Pe.renderOrder=8,F.add(Pe);let Fe=new te({map:I,color:16768432,transparent:!0,opacity:.025,alphaTest:.01,depthWrite:!1,depthTest:!0,toneMapped:!1,blending:2,side:2}),Ie=Ne.clone(),Le=new x(Ie,Fe);Le.position.z=-.018,Le.scale.setScalar(1.018),Le.renderOrder=7,F.add(Le);let L=document.createElement(`input`);L.type=`file`,L.accept=`image/png,image/webp,image/jpeg`,L.style.display=`none`,document.body.appendChild(L);let R=null,z=null,Re=0;function ze(){let e=Math.max(.2,Math.min(5,Y.characterAspect));Pe.scale.x=e,Pe.scale.y=1,Le.scale.set(1.018*e,1.018,1.018)}function Be(e){let t=e?.image;if(!t?.width||!t?.height)return;let n=t.width/t.height;Y.characterAspect=n/.6604651162790698,ze(),Vn?.updateDisplay()}function Ve(e,t=!1){e.colorSpace=h,e.minFilter=ee,e.magFilter=s,e.generateMipmaps=!0,Me.map=e,Me.needsUpdate=!0,Fe.map=e,Fe.needsUpdate=!0,t&&Y.characterAspectAuto&&Be(e)}T(L,`change`,()=>{let e=L.files?.[0];if(!e)return;let t=++Re;R&&URL.revokeObjectURL(R),R=URL.createObjectURL(e),je.load(R,n=>{t===Re?(z&&z!==n&&z.dispose(),z=n,Ve(n,!0),console.info(`[Portrait] loaded:`,e.name,n.image?.width+`×`+n.image?.height)):n.dispose()},void 0,t=>console.error(`[Portrait] failed:`,e.name,t))});function B(){F.visible=Y.characterVisible,F.position.set(Y.characterX,Y.characterY,Y.characterZ),F.rotation.set(0,.018,Y.characterRotation),F.scale.setScalar(Y.characterScale)}E.add(P);let V=new g({uniforms:{uTime:{value:0},uGeometryCenter:{value:Ae.clone()},uPearl:{value:1},uBodyHDR:{value:1},uInnerGlow:{value:1},uOuterGlow:{value:1},uBass:{value:0},uImpact:{value:0},uMoonTint:{value:new l(1,1,1)}},vertexShader:`
 varying vec3 vPos;
 varying vec3 vN;
 void main(){
   vPos=position;
   vN=normalize(normalMatrix*normal);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 precision highp float;
 varying vec3 vPos;
 varying vec3 vN;
 uniform float uTime;
 uniform float uBodyHDR;
 uniform float uInnerGlow;
 uniform float uOuterGlow;
 uniform float uBass;
 uniform float uImpact;
  uniform vec3 uMoonTint;
  uniform vec3 uGeometryCenter;
  uniform float uPearl;

 float hash(vec2 p){
   p=fract(p*vec2(123.34,345.45));
   p+=dot(p,p+34.345);
   return fract(p.x*p.y);
 }
 float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);
   f=f*f*(3.0-2.0*f);
   return mix(
     mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),
     mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),
     f.y
   );
 }

 void main(){
    vec2 p=vPos.xy+uGeometryCenter.xy;

   const vec2 OUTER_CENTER=vec2(-0.14,0.0);
   const float OUTER_RADIUS=2.12;
   const vec2 INNER_CENTER=vec2(0.59,0.0);
   const float INNER_RADIUS=1.70;

   float dOuter=abs(length(p-OUTER_CENTER)-OUTER_RADIUS);
   float dInner=abs(length(p-INNER_CENTER)-INNER_RADIUS);

   float frontFace=smoothstep(0.68,0.96,abs(normalize(vN).z));

   // Wide transition fields, not graphic outline bands.
   float innerHot =(1.0-smoothstep(0.008,0.16,dInner))*frontFace;
   float outerHot =(1.0-smoothstep(0.006,0.11,dOuter))*frontFace;

   // Extremely restrained living variation. The crescent remains an energy object,
   // not a textured rock.
   float breathe=.985+sin(uTime*.42)*.012;

   // Refined Moon Depth:
   // Cross-section shading: both real boundaries stay pale while the body center
   // is only 10–15% deeper. No brown groove and no graphic inner outline.
    vec3 champagneShade = vec3(.82,.59,.37);
    vec3 champagneBody  = vec3(1.04,.84,.62);
    vec3 champagneEdge  = vec3(1.30,1.10,.85);

   // Approximate position through the crescent section from the two true arcs.
   float sectionSum=max(dInner+dOuter,0.0001);
   float sectionPos=dOuter/sectionSum;                 // 0 outer -> 1 inner
   float sectionCenter=1.0-abs(sectionPos*2.0-1.0);   // 0 edges -> 1 middle
   sectionCenter=smoothstep(0.10,0.92,sectionCenter);

   float nearestEdge=min(dInner,dOuter);
   float softEdge=1.0-smoothstep(0.020,0.34,nearestEdge);
   float fineEdge=1.0-smoothstep(0.005,0.080,nearestEdge);

   // uInnerGlow is now true arc/body depth control. Bass deepens the section
   // slightly, which reads as weight rather than as a brightness change.
   float depthAmount=.105*uInnerGlow*(1.0+uBass*.30);
   vec3 color=mix(champagneBody,champagneShade,sectionCenter*depthAmount);

   // uOuterGlow is now a restrained pale-edge control.
   float edgeAmount=(softEdge*.20+fineEdge*.11)*uOuterGlow;
   color=mix(color,champagneEdge,clamp(edgeAmount,0.0,.42));

   // Break mathematical uniformity with only a very broad, low-amplitude bias.
   float broadBias=smoothstep(-1.75,.60,p.x);
   color*=.988+broadBias*.012;

   // V3.1 sculpted pearl body: broad cloud structure + fine pearlescent grain.
   // Keep variation inside the material rather than turning the whole moon into white bloom.
   float cloud1=noise(p*2.15+vec2(uTime*.0012,-uTime*.0008));
   float cloud2=noise(p*5.8+vec2(-uTime*.0017,uTime*.0011));
   float grain=noise(p*18.0);
    float pearl=((cloud1-.5)*.17+(cloud2-.5)*.085+(grain-.5)*.035)*uPearl;
   float warmCloud=smoothstep(.42,.72,cloud1)*(.45+.55*sectionCenter);
   vec3 pearlWarm=vec3(1.00,.91,.77);
   vec3 pearlCool=vec3(.88,.93,1.00);
   color=mix(color,pearlWarm,warmCloud*.055);
   color=mix(color,pearlCool,smoothstep(.66,.90,cloud2)*.025);
   float bodyGain=.91+uBass*.050+uImpact*.075;
   color*=uBodyHDR*(.965+pearl)*breathe*bodyGain;
   // Embedded micro-sparkles: sparse and local, visible even before external pearl dust.
   float sparkle=step(.985,noise(p*34.0+floor(p*8.0)))*(1.0-sectionCenter*.28);
    color+=sparkle*vec3(1.0,.83,.58)*.38*uPearl*frontFace;

   // No separate inner/outer light bands. Only tiny energy lifts at the real edges.
   // The beat only lifts these true edges, so impact keeps highlight layering.
    float edgeLift=.8*uOuterGlow+uImpact*.18;
    float edgeLift2=1.0*uOuterGlow+uImpact*.20;
   color+=innerHot*vec3(.035,.028,.018)*edgeLift;
   color+=outerHot*vec3(.045,.035,.021)*edgeLift2;

   // Tips remain naturally a little brighter.
   float tipConvergence=innerHot*outerHot;
   color+=tipConvergence*vec3(.085,.067,.041)*(.040+uImpact*.105);

   // 颜色导演：色相漂移转成暖金 ↔ 冷银的小幅偏色。
   // uMoonTint 在无音乐时严格等于 (1,1,1)，不改变基础材质颜色。
   color*=uMoonTint;

   gl_FragColor=vec4(color,1.0);
 }`}),He=new x(N,V);P.add(He);let Ue=new te({color:16769717,transparent:!0,opacity:.055,depthWrite:!1,blending:2,side:2}),We=new x(N,Ue);We.scale.set(1.035,1.035,1.05),We.position.z=-.055,P.add(We);let Ge=new e,Ke=new Float32Array(1560),qe=new Float32Array(1560),H=new l;for(let e=0;e<520;e++){let t=Math.random()*Math.PI*2,n=2.7+Math.random()**.72*3,r=.72+.2*Math.random();Ke[e*3]=Math.cos(t)*n+(Math.random()-.5)*.28,Ke[e*3+1]=Math.sin(t)*n*r+(Math.random()-.5)*.22,Ke[e*3+2]=-1.2-Math.random()*3;let i=Math.random();i<.62?H.setRGB(.42,.62,1):i<.82?H.setRGB(.28,.9,1):i<.94?H.setRGB(.7,.48,1):H.setRGB(1,.52,.76);let a=.22+Math.random()*.32;qe[e*3]=H.r*a,qe[e*3+1]=H.g*a,qe[e*3+2]=H.b*a}Ge.setAttribute(`position`,new S(Ke,3)),Ge.setAttribute(`color`,new S(qe,3));let Je=new m({size:.018,vertexColors:!0,transparent:!0,opacity:.44,depthWrite:!1,blending:2,sizeAttenuation:!0}),Ye=new f(Ge,Je);E.add(Ye);let Xe=[`#9db5d8`,`#7f99cc`,`#a494db`,`#70c8d9`,`#d098ba`,`#dbe7f8`],Ze=`
 precision highp float;
 uniform sampler2D uTex;
 uniform float uHueShift;
 uniform float uChromaGain;
 uniform float uLightGain;
 uniform float uAccent;
 uniform vec3 uAccentColor;

 varying vec3 vOklch;
 varying float vAlpha;

 vec3 oklchToLinearRgb(float L,float C,float hue){
   float angle=hue*6.28318530718;
   float a=cos(angle)*C;
   float b=sin(angle)*C;
   float l_=L+0.3963377774*a+0.2158037573*b;
   float m_=L-0.1055613458*a-0.0638541728*b;
   float s_=L-0.0894841775*a-1.2914855480*b;
   float l=l_*l_*l_;
   float m=m_*m_*m_;
   float s=s_*s_*s_;
   return vec3(
      4.0767416621*l-3.3077115913*m+0.2309699292*s,
     -1.2684380046*l+2.6097574011*m-0.3413193965*s,
     -0.0041960863*l-0.7034186147*m+1.7076147010*s
   );
 }

 void main(){
   float mask=texture2D(uTex,gl_PointCoord).a;
   if(mask<0.002) discard;

   // 固定颜色角色 + 统一色相旋转：多色星空不会收敛成单一色相
   float L=clamp(vOklch.x*uLightGain,0.0,1.0);
   float C=max(0.0,vOklch.y*uChromaGain);
   float hue=fract(vOklch.z+uHueShift);
   vec3 rgb=oklchToLinearRgb(L,C,hue);

   // 色域保护：整体缩放而不是逐通道裁剪，避免色相被裁偏
   float peak=max(max(rgb.r,rgb.g),rgb.b);
   if(peak>1.0) rgb/=peak;
   rgb=max(rgb,vec3(0.0));

   // 给星色短促的暖光，保留粒子之间的色差和高光余量。
   rgb=mix(rgb,uAccentColor,uAccent*0.28);

   gl_FragColor=vec4(rgb,vAlpha*mask);
 }`;class Qe{constructor(t){Object.assign(this,t);let n=t.count,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n),o=new Float32Array(n),s=new Float32Array(n),c=new Float32Array(n),u=new Float32Array(n),d=new Float32Array(n);for(let e=0;e<n;e++){let n,l,f=0;do n=A(-t.xr,t.xr),l=A(-t.yr,t.yr),f++;while(Math.hypot(n+.18,l-.02)<1.65&&f<8);r[e*3]=n,r[e*3+1]=l,r[e*3+2]=A(t.z0,t.z1);let p=ve(_e(Xe[Math.random()*Xe.length|0]));i[e*3]=p[0],i[e*3+1]=p[1],i[e*3+2]=p[2],a[e]=A(t.s0,t.s1),o[e]=Math.random()*1e3,s[e]=t.tw*A(.7,1.5),c[e]=t.drift*A(.75,1.3),u[e]=A(t.o0,t.o1),d[e]=A(.05,.15)}this.geo=new e,this.geo.setAttribute(`position`,new S(r,3)),this.geo.setAttribute(`aOklch`,new S(i,3)),this.geo.setAttribute(`aSize`,new S(a,1)),this.geo.setAttribute(`aSeed`,new S(o,1)),this.geo.setAttribute(`aTw`,new S(s,1)),this.geo.setAttribute(`aSpeed`,new S(c,1)),this.geo.setAttribute(`aOpacity`,new S(u,1)),this.geo.setAttribute(`aSway`,new S(d,1)),this.mat=new g({uniforms:{uTime:{value:0},uTex:{value:Oe},uSizeScale:{value:1e3},uWrap:{value:t.yr+.7},uHueShift:{value:0},uChromaGain:{value:1},uLightGain:{value:1},uAccent:{value:0},uAccentColor:{value:new l(1,.88,.66)},uTwinkle:{value:0},uSizeBoost:{value:0},uGlowGain:{value:1},uStarGain:{value:1},uSpatialTension:{value:0},uSpatialWeight:{value:1},uDepthWeight:{value:1}},vertexShader:`
 precision highp float;
 attribute vec3 aOklch;
 attribute float aSize;
 attribute float aSeed;
 attribute float aTw;
 attribute float aSpeed;
 attribute float aOpacity;
 attribute float aSway;

 uniform float uTime;
 uniform float uSizeScale;
 uniform float uWrap;
 uniform float uSizeBoost;
 uniform float uTwinkle;
 uniform float uGlowGain;
 uniform float uStarGain;
 uniform float uSpatialTension;
 uniform float uSpatialWeight;
 uniform float uDepthWeight;

 varying vec3 vOklch;
 varying float vAlpha;

 void main(){
   vec3 p=position;

   float st=uSpatialTension*uSpatialWeight;
   float edge=smoothstep(0.8,7.5,abs(p.x+0.18));
   float side=sign(p.x+0.18);
   p.x+=(p.x+0.18)*(st*(0.055+edge*0.075));
   p.x+=side*st*(0.05+0.10*fract(aSeed*.173));
   p.y+=sin(aSeed*1.731)*st*(0.035+edge*.045);
   p.y*=1.0-st*0.018;
   p.z-=st*uDepthWeight*(0.35+0.65*fract(aSeed*.317));

   // 星场只做缓慢漂移 + 有界摆动。坠落交给独立的"坠星"系统，
   // 整片星空一起下落会让画面变脏，也会盖掉坠星这个节奏落点。
   p.x+=sin(uTime*0.17+aSeed*0.31)*aSway;
   float y=p.y+aSpeed*uTime;
   p.y=mod(y+uWrap,2.0*uWrap)-uWrap;

   vec4 mv=modelViewMatrix*vec4(p,1.0);
   gl_Position=projectionMatrix*mv;

   float q=0.5+0.5*sin(uTime*aTw*(1.0+uTwinkle*0.65)+aSeed);

   vOklch=aOklch;
   vAlpha=clamp(aOpacity*(0.72+q*0.30)*uStarGain*uGlowGain,0.0,1.0);

   float sz=aSize*(0.97+q*0.12+uSizeBoost*0.45);
   gl_PointSize=clamp(sz*uSizeScale/max(0.001,-mv.z),1.0,128.0);
 }`,fragmentShader:Ze,transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),this.points=new f(this.geo,this.mat),this.points.frustumCulled=!1,E.add(this.points)}}let $e=new Qe({count:540,z0:-8,z1:-4,xr:9,yr:5.5,s0:.018,s1:.055,o0:.055,o1:.24,drift:.03,tw:.48,brightnessWeight:.65}),et=new Qe({count:225,z0:-3.8,z1:-.6,xr:7.8,yr:4.8,s0:.045,s1:.125,o0:.18,o1:.55,drift:.05,tw:.78,brightnessWeight:.9}),tt=new Qe({count:38,z0:.2,z1:3.2,xr:6.6,yr:4.1,s0:.09,s1:.22,o0:.34,o1:.76,drift:.07,tw:1,brightnessWeight:1.1}),nt=[[$e,.45,-.055,.46,.85],[et,.75,0,.72,.62],[tt,1,.055,1,.38]],rt=[];function it(e,t,i,a,o,s){let c=new n({map:Oe,color:o,transparent:!0,opacity:.58,depthWrite:!1,blending:2}),l=new r(c);l.position.set(e,t,i),l.scale.setScalar(a),E.add(l),rt.push({s:l,mat:c,x:e,y:t,size:a,phase:s})}it(-4.15,1.45,1.8,.36,15965141,.2),it(3.65,1.72,2.3,.3,7986687,2),it(2.85,-1.85,2,.32,10523903,4.1),it(-3.2,-2.15,1.4,.23,15267071,5.2),it(1.35,2.62,1.1,.21,16756956,3.3);let at=[10335704,8362444,10786011,7391449,13670586,14411768],ot=new b;E.add(ot);let st=[];for(let i=0;i<22;i++){let a=new b,o=new r(new n({map:Oe,color:at[i%at.length],transparent:!0,opacity:0,depthWrite:!1,blending:2})),s=new t({color:at[(i+2)%at.length],transparent:!0,opacity:0,depthWrite:!1,blending:2}),c=s.clone(),l=new e().setFromPoints([new v(-.09,0,0),new v(.09,0,0)]),d=new e().setFromPoints([new v(0,-.09,0),new v(0,.09,0)]),f=new u(l,s),p=new u(d,c);a.add(o,f,p);let m=Math.random()*Math.PI*2,ee=2.7+Math.random()*4;a.position.set(P.position.x+Math.cos(m)*ee,P.position.y+Math.sin(m)*ee,.1+Math.random()*1.8),a.scale.setScalar(.28+Math.random()*.32),ot.add(a),st.push({g:a,core:o,hl:f,vl:p,env:0,hold:0,phase:Math.random()*6.283})}function ct(e,t){let n=e===`snare`?2:1;for(let r=0;r<n;r++){let n=st[Math.random()*st.length|0];n.env=Math.max(n.env,Math.min(1,t*(e===`snare`?.82:.58))),n.hold=e===`snare`?.04:.018}}function lt(e,t){for(let n of st){n.hold>0?n.hold-=e:n.env*=Math.exp(-10.5*e);let r=n.env;n.g.visible=r>.002,n.core.material.opacity=r*.72,n.hl.material.opacity=r*.32,n.vl.material.opacity=r*.32,n.g.scale.setScalar((.72+r*.48)*Y.particleSize),n.g.rotation.z=Math.sin(t*.22+n.phase)*.05}}let ut=1450,dt=new Float32Array(ut*3);for(let e=0;e<ut;e++){let t,n,r=0;do t=A(-10,10),n=A(-6,6),r++;while(Math.hypot(t+.18,n-.02)<1.5&&r<6);dt[e*3]=t,dt[e*3+1]=n,dt[e*3+2]=A(-10,-5)}let ft=new e;ft.setAttribute(`position`,new S(dt,3));let pt=new m({color:7901623,size:.012,transparent:!0,opacity:.15,depthWrite:!1,blending:2}),mt=new f(ft,pt);E.add(mt);let ht=new Float32Array(54),gt=new Float32Array(54),_t=new Float32Array(18),vt=new Float32Array(18);for(let e=0;e<18;e++)ht[e*3+1]=999;let yt=new e,bt=new S(ht,3).setUsage(a),xt=new S(_t,1).setUsage(a),St=new S(vt,1).setUsage(a);yt.setAttribute(`position`,bt),yt.setAttribute(`aOklch`,new S(gt,3)),yt.setAttribute(`aSize`,xt),yt.setAttribute(`aAlpha`,St);let Ct=yt.attributes.aOklch,wt=new g({uniforms:{uTex:{value:Oe},uSizeScale:{value:1e3},uHueShift:{value:0},uChromaGain:{value:1},uLightGain:{value:1},uAccent:{value:0},uAccentColor:{value:new l(1,.88,.66)}},vertexShader:`
 precision highp float;
 attribute vec3 aOklch;
 attribute float aSize;
 attribute float aAlpha;
 uniform float uSizeScale;
 varying vec3 vOklch;
 varying float vAlpha;
 void main(){
   vec4 mv=modelViewMatrix*vec4(position,1.0);
   gl_Position=projectionMatrix*mv;
   vOklch=aOklch;
   vAlpha=aAlpha;
   gl_PointSize=clamp(aSize*uSizeScale/max(0.001,-mv.z),1.0,220.0);
 }`,fragmentShader:Ze,transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),Tt=new f(yt,wt);Tt.frustumCulled=!1,E.add(Tt);let Et=new Float32Array(324),Dt=new Float32Array(216),Ot=new Float32Array(108),kt=[[0,-1],[0,1],[1,-1],[1,-1],[0,1],[1,1]];for(let e=0;e<18;e++)for(let t=0;t<6;t++)Dt[(e*6+t)*2]=kt[t][0],Dt[(e*6+t)*2+1]=(kt[t][1]+1)*.5;let At=new e;At.setAttribute(`position`,new S(Et,3).setUsage(a)),At.setAttribute(`uv`,new S(Dt,2)),At.setAttribute(`aAlpha`,new S(Ot,1).setUsage(a));let jt=new g({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:2,vertexShader:`attribute float aAlpha;varying vec2 vUv;varying float vAlpha;
 void main(){vUv=uv;vAlpha=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;varying float vAlpha;
 void main(){
 vec2 trailUv=clamp(vUv,0.,1.);
 float crossTrail=max(0.,1.-abs(trailUv.y*2.-1.));
 float a=pow(crossTrail,1.6)*pow(max(0.,1.-trailUv.x),1.7)*clamp(vAlpha,0.,1.);
 if(!(a>=.001))discard;
 vec3 color=mix(vec3(2.5,1.65,.94),vec3(.44,.50,.95),smoothstep(.05,.8,trailUv.x));
 gl_FragColor=vec4(color,a);}`}),Mt=new x(At,jt);Mt.frustumCulled=!1,E.add(Mt);function Nt(){let e=!1;for(let t=0;t<18;t++){let n=Pt[t],r=Math.hypot(n.vx,n.vy),i=n.active&&r>1e-6?Math.min(1,n.life/.18)*(1-Ce(-.5,-3.6,n.y))*n.bright:0;e||=i>.001;let a=r>0?-n.vy/r:0,o=r>0?n.vx/r:0;for(let e=0;e<6;e++){let[r,s]=kt[e],c=t*6+e,l=n.head*.2*Y.particleSize*(1-r)+5e-4;Et[c*3]=n.x-n.vx*n.trailTime*r+a*s*l,Et[c*3+1]=n.y-n.vy*n.trailTime*r+o*s*l,Et[c*3+2]=n.z,Ot[c]=i}}Mt.visible=e,At.attributes.position.needsUpdate=!0,At.attributes.aAlpha.needsUpdate=!0}let Pt=[];for(let e=0;e<18;e++)Pt.push({active:!1,slot:e,x:0,y:0,z:0,vx:0,vy:0,life:0,maxLife:1,head:.1,trailTime:.1,bright:.7});function Ft(e){let t=-1;for(let e=0;e<18;e++)if(!Pt[e].active){t=e;break}if(t<0)return!1;e=j(e);let n=Pt[t];n.active=!0,n.x=A(-8,8),n.y=A(6,7.6),n.z=A(-2,1.5),n.vy=-(4+e*4)*Y.fallSpeed,n.vx=-Math.abs(n.vy)*A(.85,1.3),n.life=0,n.maxLife=6.5,n.head=A(.055,.1)+e*.065,n.trailTime=(.16+e*.14)*Y.fallTrail,n.bright=.55+e*.45;let r=ve(_e(Xe[Math.random()*Xe.length|0]));return gt.set(r,n.slot*3),Ct.needsUpdate=!0,!0}let It=0,U=0,Lt=0,Rt=0,zt=0;function Bt(e){U=Math.max(0,U-e);let t=!1;Y.fallRate>0&&$.active&&U<=0&&($.kick>.35&&$.kick>Lt+.05?t=Ft($.kick):$.downbeat>.4&&$.downbeat>Rt+.06&&(t=Ft($.downbeat)),!t&&$.hihat>.4&&$.hihat>zt+.06&&(t=Ft($.hihat*.45)),t&&(U=.4)),Lt=$.kick,Rt=$.downbeat,zt=$.hihat;let n=$.active?(.12+$.section*.65+$.motionResp*.5)*Y.fallRate:.07*Y.fallRate;It+=n*e,It>=1&&(It=0,U<=0&&Ft(.2+$.section*.32)&&(U=.4));for(let t=0;t<18;t++){let n=Pt[t];if(!n.active){vt[t]=0;continue}if(n.life+=e,n.x+=n.vx*e,n.y+=n.vy*e,n.life>=n.maxLife||n.y<-4.2){n.active=!1,vt[t]=0,ht[t*3+1]=999;continue}let r=Math.min(1,n.life/.18)*(1-Ce(-.5,-3.6,n.y));ht[t*3]=n.x,ht[t*3+1]=n.y,ht[t*3+2]=n.z,_t[t]=n.head,vt[t]=Math.min(1,r*n.bright)}bt.needsUpdate=!0,xt.needsUpdate=!0,St.needsUpdate=!0,Nt(),wt.uniforms.uSizeScale.value=ir,wt.uniforms.uHueShift.value=Jn,wt.uniforms.uChromaGain.value=1+$.bassResp*1.3*Y.saturationBoost,wt.uniforms.uLightGain.value=1+$.lightOffset,wt.uniforms.uAccent.value=j($.accent)}let W=[new l(16767406),new l(12179711),new l(11050239),new l(16757967),new l(15988735)];function Vt(){let e=0,t=0;for(;e===0;)e=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(Math.PI*2*t)}let Ht=[{base:-3.1,slope:.015,curve:.026,wave:.24,freq:.48,phase:.7,width:.48,left:-14,right:14,weight:1},{base:2.15,slope:-.45,curve:-.028,wave:.32,freq:.64,phase:1.2,width:.43,left:-14,right:-1.2,weight:.83},{base:-.3,slope:.34,curve:-.041,wave:.28,freq:.57,phase:-.8,width:.36,left:2.8,right:14,weight:.72}],Ut=(e,t)=>e.base+e.slope*t+e.curve*t*t+e.wave*Math.sin(t*e.freq+e.phase),Wt=(e,t)=>Ce(e.left,e.left+1.8,t)*(1-Ce(e.right-1.8,e.right,t)),G=e=>Number.isInteger(e)?e.toFixed(1):String(e),Gt=Ht.map((e,t)=>`
 float galaxyCenter${t}(float x){return ${G(e.base)}+${G(e.slope)}*x+${G(e.curve)}*x*x+${G(e.wave)}*sin(x*${G(e.freq)}+${G(e.phase)});}
 float galaxyBand${t}(vec2 p,float w){float d=(p.y-galaxyCenter${t}(p.x))/(${G(e.width)}*w);
 return exp(-.5*d*d)*smoothstep(${G(e.left)},${G(e.left+1.8)},p.x)*(1.-smoothstep(${G(e.right-1.8)},${G(e.right)},p.x))*${G(e.weight)};}
`).join(`
`),Kt=Gt+`
 vec2 galaxyLimits(float arm){
 ${Ht.map((e,t)=>`if(arm<${G(t+.5)})return vec2(${G(e.left)},${G(e.right)});`).join(`
`)}
 return vec2(-14.,14.);
 }
 float flowingCenter(float arm,float x){
 if(arm<.5)return galaxyCenter0(x);
 if(arm<1.5)return galaxyCenter1(x);
 return galaxyCenter2(x);
 }
 vec3 galaxyAdvect(vec3 p,float center,float arm,float width,float phase){
 vec2 limits=galaxyLimits(arm);
 float x=limits.x+mod(p.x-limits.x+phase,limits.y-limits.x);
 return vec3(x,flowingCenter(arm,x)+(p.y-center)*width,p.z);
 }
 float galaxyVisibility(vec3 p,float arm){
 vec2 limits=galaxyLimits(arm);
 float ends=smoothstep(limits.x,limits.x+1.8,p.x)*(1.-smoothstep(limits.y-1.8,limits.y,p.x));
 float stage=length(vec2((p.x+.02)/2.6,(p.y-.02)/2.25));
 return ends*(.04+.96*smoothstep(.82,1.3,stage));
 }
`;function qt(e){let t=j($.impact*Y.beatResponse),n=.85*$.midResp+.25*$.section+2*t,r=.035+Y.galaxyAudioFlow*n;cn+=e*Y.galaxyFlow*r}function Jt(e=0){let t=Math.random(),n=t<.57?0:t<.83?1:2,r=Ht[n],i=A(r.left,r.right),a=Ut(r,i),o=r.width*(e===2?1.9:e===0?1.1:.66),s=a+Vt()*o,c=.64+.22*Math.sin(i*1.17+r.phase)+.14*Math.sin(i*2.9),l=Math.exp(-.25*((s-a)/o)**2)*c;return{x:i,y:s,z:-5.25+A(-.48,.48),armIndex:n,centerY:a,density:Math.max(0,l)}}let Yt=new b;E.add(Yt);let Xt=Array.from({length:11},()=>new _(0,0)),Zt=0,Qt={value:Xt},$t=`
 uniform vec2 uGalaxyWaves[11];
 float galaxyWave(float x){
  float glow=0.;
  for(int i=0;i<11;i++){
   vec2 wave=uGalaxyWaves[i];
   if(wave.y>0.){
    float d=(x-wave.x)/.85;
    if(abs(d)<3.){
     float endFade=1.-smoothstep(8.,${G(10)},wave.x);
     glow=max(glow,wave.y*endFade*exp(-d*d));
    }
   }
  }
  return glow;
 }
`;function en(e){let t=j(e*Y.beatResponse);t!==0&&(Xt[Zt].set(-6,t),Zt=(Zt+1)%Xt.length)}function tn(e){for(let t of Xt)t.y<=0||(t.x+=13*e,t.y=t.x>=10?0:t.y*Math.exp(-.75*e))}function nn(){let e=1-Ce(9/16,1,D.aspect);Yt.rotation.z=y.degToRad(-52)*e}nn();let rn=new ae(28,18,1,1),K=new g({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,uniforms:{uTime:{value:0},uWidth:{value:1},uBrightness:{value:.72},uAudio:{value:0},uMid:{value:0},uHigh:{value:0},uGalaxyWaves:Qt},vertexShader:`varying vec2 vUv;
 void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;
 varying vec2 vUv;
 uniform float uTime,uWidth,uBrightness,uAudio,uMid,uHigh;
 ${$t}
 ${Gt}

 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
              mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
 }
 float fbm(vec2 p){
   float v=0.,a=.5;
   mat2 m=mat2(.80,.60,-.60,.80);
   for(int i=0;i<4;i++){v+=a*noise(p);p=m*p*2.03+vec2(17.1,9.2);a*=.50;}
   return v;
 }
 void main(){
   vec2 p=(vUv-.5)*vec2(28.0,18.0);
       float band=galaxyBand0(p,uWidth)+galaxyBand1(p,uWidth)+galaxyBand2(p,uWidth);
    if(band<.002) discard;


// Domain-warped fBM gives internal gas, holes and wispy ridges.
   vec2 q=p*.34-vec2(uTime*.34,uTime*.018);
   vec2 warp=vec2(fbm(q+vec2(2.7,8.1)),fbm(q+vec2(9.2,1.4)))-.5;
   float n=fbm(q+warp*1.85);
   float n2=fbm(q*2.25-warp*.85);
   float ridge=1.-abs(n2*2.-1.);
   float matter=smoothstep(.31,.78,n*.72+ridge*.28);

       vec2 stageP=vec2((p.x+.02)/2.6,(p.y-.02)/2.25);
    float stageKeep=.04+.96*smoothstep(.82,1.3,length(stageP));
    float dustLane=smoothstep(.40,.63,n2);
    float dens=band*matter*(.22+.78*dustLane)*stageKeep;
    float outer=band*fbm(q*.72+3.7)*.09*stageKeep;
    dens+=outer;
    dens*=1.-smoothstep(12.0,14.0,abs(p.x));


// Matter-dependent palette, not random RGB.
   vec3 violet=vec3(.20,.18,.48);
   vec3 blue=vec3(.20,.38,.72);
   vec3 pearl=vec3(.92,.72,.49);
   vec3 rose=vec3(.55,.23,.43);
   float warmMask=smoothstep(.57,.82,fbm(q*1.55+12.));
   float roseMask=smoothstep(.70,.90,fbm(q*1.90-7.));
   vec3 col=mix(violet,blue,smoothstep(.30,.75,n));
   col=mix(col,pearl,warmMask*.34);
   col=mix(col,rose,roseMask*.18);

   float audioGain=1.+uAudio*.12+uMid*.08;
   float wave=galaxyWave(p.x);
   float alpha=dens*uBrightness*(audioGain+wave*(.3+.9*ridge));
   if(alpha<.006)discard;
   gl_FragColor=vec4(col*(.72+dens*.85+uHigh*.035),alpha*.48);
 }`}),an=new x(rn,K);an.position.z=-5.25,an.renderOrder=-5,Yt.add(an);function on(t,n,r,i){let a=new e,o=new Float32Array(t*3),s=new Float32Array(t*3),c=new Float32Array(t),l=new Float32Array(t),u=new Float32Array(t),d=new Float32Array(t);for(let e=0;e<t;e++){let t=Jt(n);u[e]=t.centerY,d[e]=t.armIndex,o[e*3]=t.x,o[e*3+1]=t.y,o[e*3+2]=t.z;let i,a=Math.random();i=n===2?a<.72?W[2]:a<.9?W[1]:W[3]:n===1?a<.38?W[0]:a<.7?W[4]:a<.88?W[1]:W[3]:a<.55?W[4]:a<.78?W[1]:a<.92?W[0]:W[2];let f=(.18+.82*Math.random()**(n===1?1.35:2.25))*t.density;s[e*3]=i.r*f,s[e*3+1]=i.g*f,s[e*3+2]=i.b*f,c[e]=(.52+Math.random()**(n===1?3:4.2)*(n===1?4.8:2.8))*r,l[e]=Math.random()*100}a.setAttribute(`position`,new S(o,3)),a.setAttribute(`color`,new S(s,3)),a.setAttribute(`aSize`,new S(c,1)),a.setAttribute(`aSeed`,new S(l,1)),a.setAttribute(`aCenter`,new S(u,1)),a.setAttribute(`aArm`,new S(d,1));let p=new g({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexColors:!0,uniforms:{uTime:{value:0},uBrightness:{value:1},uWidth:{value:1},uFlowTime:{value:0},uPixelScale:{value:1},uAudio:{value:0},uHigh:{value:0},uDiversion:{value:0},uOpacity:{value:i}},vertexShader:`attribute float aSize,aSeed,aCenter,aArm;varying vec3 vColor;varying float vA;
  uniform float uTime,uWidth,uFlowTime,uPixelScale,uAudio,uHigh,uDiversion;
  ${Kt}
  void main(){
   vec3 p=galaxyAdvect(position,aCenter,aArm,uWidth,uFlowTime);
   // Keep each grain's selection stable as it moves through the fork and rejoins.
   if(uDiversion>0.&&aArm<.5&&p.x>1.4&&p.x<7.5){
    float selection=smoothstep(0.,.06,uDiversion-fract(aSeed));
    float route=smoothstep(1.4,3.6,p.x)*(1.-smoothstep(4.5,7.5,p.x));
    p.y+=(galaxyCenter2(p.x)-galaxyCenter0(p.x))*route*selection;
   }
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=max(1.0,(1.0+aSize*(1.0+uHigh*.28))*min(2.8,12.0/-mv.z)*uPixelScale);
   vColor=color;vA=(.72+.28*sin(uTime*(.24+fract(aSeed)*.72)+aSeed))*(1.+uAudio*.06)*galaxyVisibility(p,aArm);
  }`,fragmentShader:`varying vec3 vColor;varying float vA;uniform float uBrightness,uOpacity;
  void main(){vec2 q=gl_PointCoord-.5;float r=length(q);
   float core=1.0-smoothstep(.035,.38,r);float halo=exp(-r*r*14.);
   float a=(core*.74+halo*.25)*vA*uBrightness*uOpacity;if(a<.005)discard;
   gl_FragColor=vec4(vColor*(1.0+halo*.54),a);}`}),m=new f(a,p);return m.renderOrder=-2,m.frustumCulled=!1,Yt.add(m),{pts:m,mat:p,count:t,gain:n===1?1.06:n===0?.76:.34}}let sn=[on(19e3,0,.56,.34),on(7200,1,1.12,.76),on(13500,2,.32,.09)],cn=0;function ln(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,241,220,.20)`),n.addColorStop(.22,`rgba(154,181,255,.13)`),n.addColorStop(.52,`rgba(118,92,210,.065)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new o(e);return r.colorSpace=h,r}let un=ln(),dn=new b;dn.renderOrder=-3,Yt.add(dn);for(let e=0;e<18;e++){let t=Jt(2),i=0;for(;t.density<.24&&i++<40;)t=Jt(2);let a=[9406207,7445759,16757895,14847415],o=new n({map:un,color:a[e%a.length],transparent:!0,opacity:(.018+Math.random()*.032)*Math.min(1,t.density*1.6),depthWrite:!1,blending:2}),s=new r(o);s.position.set(t.x,t.y,t.z-.2);let c=1.5+Math.random()*2.4;s.scale.set(c*(1.2+Math.random()),c*(.48+Math.random()*.42),1),s.material.rotation=-.18+Math.sin(t.x*.43)*.12+Vt()*.18,s.userData.baseOpacity=o.opacity,s.userData.centerY=t.centerY,s.userData.baseY=t.y,s.userData.baseX=t.x,s.userData.armIndex=t.armIndex,dn.add(s)}let q=new b;q.renderOrder=-1,Yt.add(q);let fn=[16766890,13229311,10397183,16033734,16777215];for(let t=0;t<16;t++){let t=Jt(1),n=0;for(;t.density<.34&&n++<24;)t=Jt(1);let r=110+(Math.random()*170|0),i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r),s=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r),d=.18+Math.random()*.34,p=.1+Math.random()*.25;for(let e=0;e<r;e++){i[e*3]=t.x+Vt()*d,i[e*3+1]=t.y+Vt()*p,i[e*3+2]=t.z+(Math.random()-.5)*.7,c[e]=Ut(Ht[t.armIndex],i[e*3]),u[e]=t.armIndex;let n=new l(fn[Math.random()*fn.length|0]),r=.5+.5*Math.random()**1.7;a[e*3]=n.r*r,a[e*3+1]=n.g*r,a[e*3+2]=n.b*r,o[e]=.9+Math.random()**3.1*4.6,s[e]=Math.random()*100}let m=new e;m.setAttribute(`position`,new S(i,3)),m.setAttribute(`color`,new S(a,3)),m.setAttribute(`aSize`,new S(o,1)),m.setAttribute(`aSeed`,new S(s,1)),m.setAttribute(`aCenter`,new S(c,1)),m.setAttribute(`aArm`,new S(u,1));let ee=new g({transparent:!0,depthWrite:!1,blending:2,vertexColors:!0,uniforms:{uTime:{value:0},uAudio:{value:0},uFlowTime:{value:0},uWidth:{value:1},uBrightness:{value:1},uPixelScale:{value:1},uGalaxyWaves:Qt},vertexShader:`attribute float aSize,aSeed,aCenter,aArm;varying vec3 vColor;varying float vA;uniform float uTime,uAudio,uFlowTime,uWidth,uPixelScale;
  ${Kt}
  ${$t}
  void main(){vec3 p=galaxyAdvect(position,aCenter,aArm,uWidth,uFlowTime);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=max(1.,(1.+aSize*(1.+uAudio*.16))*min(2.8,10.0/-mv.z)*uPixelScale);
   vColor=color;vA=(.72+.28*sin(uTime*(.28+fract(aSeed)) + aSeed))*galaxyVisibility(p,aArm)*(1.+galaxyWave(p.x)*1.5);}`,fragmentShader:`varying vec3 vColor;varying float vA;uniform float uBrightness;
  void main(){vec2 q=gl_PointCoord-.5;float r=length(q);float a=(1.-smoothstep(.03,.42,r))*vA;
   if(a<.01)discard;gl_FragColor=vec4(vColor*(1.1+exp(-r*r*18.)*.7),a*.82*uBrightness);}`}),h=new f(m,ee);h.frustumCulled=!1,q.add(h)}{let t=[...q.children],n=t.reduce((e,t)=>e+t.geometry.attributes.position.count,0),r=new e,i=[],a=Math.max(...t.map(e=>e.geometry.attributes.position.count));for(let e=0;e<a;e++)for(let n of t)e<n.geometry.attributes.position.count&&i.push([n,e]);for(let e of[`position`,`color`,`aSize`,`aSeed`,`aCenter`,`aArm`]){let a=t[0].geometry.attributes[e].itemSize,o=new Float32Array(n*a);for(let t=0;t<i.length;t++){let[n,r]=i[t],s=n.geometry.attributes[e].array;for(let e=0;e<a;e++)o[t*a+e]=s[r*a+e]}r.setAttribute(e,new S(o,a))}let o=t[0].material;for(let e of t)e.geometry.dispose(),e.material!==o&&e.material.dispose(),q.remove(e);let s=new f(r,o);s.frustumCulled=!1,q.add(s)}let pn=1800,mn=new e,hn=new Float32Array(pn*3),gn=N.attributes.normal,J=N.attributes.position,_n=[],vn=0;for(let e=0;e<J.count;e+=3){if(gn.getZ(e)<.999||gn.getZ(e+1)<.999||gn.getZ(e+2)<.999)continue;let t=J.getX(e),n=J.getY(e),r=J.getX(e+1),i=J.getY(e+1),a=J.getX(e+2),o=J.getY(e+2),s=Math.abs((r-t)*(o-n)-(i-n)*(a-t))*.5;s<1e-10||(vn+=s,_n.push({i:e,end:vn}))}for(let e=0;e<pn;e++){let t=Math.random()*vn,n=0,r=_n.length-1;for(;n<r;){let e=n+r>>1;_n[e].end<t?n=e+1:r=e}let i=_n[n].i,a=Math.sqrt(Math.random()),o=Math.random(),s=[1-a,a*(1-o),a*o];for(let t=0;t<3;t++)hn[e*3]+=J.getX(i+t)*s[t],hn[e*3+1]+=J.getY(i+t)*s[t],hn[e*3+2]+=J.getZ(i+t)*s[t];hn[e*3+2]+=.007}mn.setAttribute(`position`,new S(hn,3));let yn=new m({map:Oe,color:16768941,size:.013,transparent:!0,opacity:.3,depthWrite:!1,blending:2,sizeAttenuation:!0}),bn=new f(mn,yn);P.add(bn);let xn={x:0,y:0};T(O.domElement,`pointerleave`,()=>{xn.x=0,xn.y=0}),T(O.domElement,`pointermove`,e=>{let t=O.domElement.getBoundingClientRect();xn.x=(e.clientX-t.left)/t.width*2-1,xn.y=-((e.clientY-t.top)/t.height*2-1)});let Y={exposure:.9,coreBrightness:1,innerGlow:1,outerGlow:1,bloomStrength:.16,bloomRadius:.28,bloomThreshold:.82,aura:.012,starBrightness:1.8,particleSize:1,dustBrightness:1.8,galaxyBrightness:1.28,galaxyDensity:1.45,galaxyWidth:1.12,galaxyFlow:1,galaxyAudioFlow:1,pearlTexture:1.25,nebulaBrightness:.82,fallRate:1.15,fallSpeed:1,fallTrail:1.18,audioDrive:1,bassResponse:1,beatResponse:1,colorReactivity:1,saturationBoost:1,colorLerpSpeed:1,spatialResponse:1,characterVisible:!0,characterX:.305529,characterY:-2.0867,characterZ:.765,characterScale:1.35,characterRotation:.04,characterDrag:!1,characterAspect:1,characterAspectAuto:!0};function X(){O.toneMappingExposure=Y.exposure,xe.radius=Y.bloomRadius,xe.threshold=Y.bloomThreshold,V.uniforms.uBodyHDR.value=Y.coreBrightness,V.uniforms.uInnerGlow.value=Y.innerGlow,V.uniforms.uOuterGlow.value=Y.outerGlow}function Sn(){for(let[e]of nt)e.mat.uniforms.uStarGain.value=Math.max(.12,1+(Y.starBrightness-1)*e.brightnessWeight)}this.guiContainer=he(`Animation69-gui-container`),ge(`Animation69-gui-container`),document.body.appendChild(this.guiContainer);let Z=new pe({title:`4.梦幻月牙`,container:this.guiContainer});this.gui=Z,Z.add(Y,`exposure`,.6,1.4,.01).name(`整体曝光`).onChange(X),Z.add(Y,`coreBrightness`,.55,1.5,.01).name(`暖月核心亮度`).onChange(X),Z.add(Y,`innerGlow`,0,1.8,.01).name(`弧面深度`).onChange(X),Z.add(Y,`outerGlow`,0,1.6,.01).name(`边缘柔光`).onChange(X);let Cn=Z.addFolder(`泛光效果`);Cn.add(Y,`bloomStrength`,0,1.8,.01).name(`泛光强度`),Cn.add(Y,`bloomRadius`,0,1,.01).name(`泛光范围`).onChange(X),Cn.add(Y,`bloomThreshold`,0,1.4,.01).name(`泛光阈值`).onChange(X),Z.add(Y,`aura`,0,.03,.001).name(`月牙光晕`),Z.add(Y,`starBrightness`,.2,3,.01).name(`星星亮度`).onChange(Sn),Z.add(Y,`particleSize`,.4,2.5,.01).name(`粒子大小`).onChange(ar),Z.add(Y,`dustBrightness`,0,3,.01).name(`星尘亮度`);let wn=Z.addFolder(`银河构图`);wn.add(Y,`galaxyBrightness`,0,2.5,.01).name(`银河亮度`),wn.add(Y,`galaxyDensity`,0,2,.01).name(`银河星点密度`),wn.add(Y,`galaxyWidth`,.4,1.8,.01).name(`银河宽度`),wn.add(Y,`galaxyFlow`,0,2,.01).name(`银河流动速度`),wn.add(Y,`galaxyAudioFlow`,0,2,.01).name(`音乐推动流动`),wn.add(Y,`pearlTexture`,0,2,.01).name(`月牙珍珠质感`),wn.add(Y,`nebulaBrightness`,0,2,.01).name(`星云柔光`);let Tn=Z.addFolder(`坠星`);Tn.add(Y,`fallRate`,0,3,.01).name(`坠星频率`),Tn.add(Y,`fallSpeed`,0,2,.01).name(`坠星速度`),Tn.add(Y,`fallTrail`,0,2,.01).name(`拖尾长度`);let En=new i,Dn=new _,On=new d,kn=new v,An=new v,jn=new v,Mn=null;function Nn(e){let t=O.domElement.getBoundingClientRect();Dn.x=(e.clientX-t.left)/t.width*2-1,Dn.y=-((e.clientY-t.top)/t.height)*2+1,En.setFromCamera(Dn,D)}function Pn(){In.updateDisplay(),Ln.updateDisplay(),Rn.updateDisplay(),zn.updateDisplay(),Bn.updateDisplay()}T(O.domElement,`pointerdown`,e=>{if(Mn!==null||!Y.characterDrag||!Y.characterVisible||(Nn(e),!En.intersectObject(Pe,!1)[0]))return;Mn=e.pointerId,O.domElement.setPointerCapture?.(e.pointerId),F.getWorldPosition(jn);let t=new v;D.getWorldDirection(t),On.setFromNormalAndCoplanarPoint(t,jn),En.ray.intersectPlane(On,kn)&&An.copy(jn).sub(kn),e.preventDefault()}),T(O.domElement,`pointermove`,e=>{if(e.pointerId!==Mn)return;if(!Y.characterDrag||!Y.characterVisible){Fn(e);return}if(Nn(e),!En.ray.intersectPlane(On,kn))return;kn.add(An);let t=P.worldToLocal(kn.clone());Y.characterX=y.clamp(t.x,-2.5,2.5),Y.characterY=y.clamp(t.y,-2.5,2),B(),Pn(),e.preventDefault()});function Fn(e){e.pointerId===Mn&&(Mn=null,O.domElement.hasPointerCapture?.(e.pointerId)&&O.domElement.releasePointerCapture(e.pointerId))}T(O.domElement,`pointerup`,Fn),T(O.domElement,`pointercancel`,Fn),T(O.domElement,`lostpointercapture`,Fn);let Q=Z.addFolder(`人物`);Q.add(Y,`characterVisible`).name(`显示人物`).onChange(B);let In=Q.add(Y,`characterX`,-2.5,2.5,.01).name(`人物 X`).onChange(B),Ln=Q.add(Y,`characterY`,-2.5,2,.01).name(`人物 Y`).onChange(B),Rn=Q.add(Y,`characterZ`,.05,.8,.005).name(`人物 Z / 前后`).onChange(B),zn=Q.add(Y,`characterScale`,.35,2,.01).name(`人物缩放`).onChange(B),Bn=Q.add(Y,`characterRotation`,-.6,.6,.005).name(`人物旋转`).onChange(B);Q.add(Y,`characterDrag`).name(`鼠标拖动人物`),Y.上传人物图片=()=>L.click(),Q.add(Y,`上传人物图片`),Q.add(Y,`characterAspectAuto`).name(`上传后自动宽高比`).onChange(e=>{e&&Be(z||I)});let Vn=Q.add(Y,`characterAspect`,.2,3,.01).name(`人物宽高比`).onChange(ze);Y.恢复默认人物=()=>{++Re,L.value=``,R&&=(URL.revokeObjectURL(R),null),z&&=(z.dispose(),null),Y.characterAspect=1,Y.characterAspectAuto=!0,Ve(I,!1),ze(),Z.controllersRecursive().forEach(e=>e.updateDisplay())},Q.add(Y,`恢复默认人物`),Q.open();let Hn=Z.addFolder(`音频驱动`);Hn.add(Y,`audioDrive`,0,2,.01).name(`音频驱动强度`),Hn.add(Y,`bassResponse`,0,2,.01).name(`月牙低频呼吸`),Hn.add(Y,`beatResponse`,0,2,.01).name(`节拍冲击`),Hn.add(Y,`colorReactivity`,0,3,.05).name(`音频变色强度`),Hn.add(Y,`saturationBoost`,0,3,.05).name(`低频饱和增强`),Hn.add(Y,`colorLerpSpeed`,.01,3,.05).name(`变色响应速度`),Hn.add(Y,`spatialResponse`,0,2,.05).name(`星场空间张力`),Z.close(),Z.hide(),this.settingsButton=me(`Animation69-settings-button`),T(this.settingsButton,`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?(Z.open(),Z.show()):Z.hide()}),document.body.appendChild(this.settingsButton),X(),Sn(),B(),ze();let Un=null,$={active:!1,motion:0,bassResp:0,midResp:0,highResp:0,lightOffset:0,motionResp:0,rms:0,section:0,kick:0,snare:0,hihat:0,downbeat:0,impact:0,accent:0,snarePulse:0,hihatPulse:0},Wn=0,Gn=0;function Kn(){$.active=!1;for(let e of Object.keys($))e!==`active`&&($[e]=0);qn=0,Jn=0,Wn=0,Gn=0,Yn=Xn=Zn=Qn=0,$n=er=tr=0,Lt=Rt=zt=0,U=It=0,Zt=0;for(let e of Xt)e.set(0,0);for(let e of st)e.env=0,e.hold=0,e.g.visible=!1;for(let e of Pt)e.active=!1}let qn=0,Jn=0,Yn=0,Xn=0,Zn=0,Qn=0,$n=0,er=0,tr=0;function nr(e){let t=!!Un?.isPlaying;$.active=t;let n=Un?.audioFeature,r=t?n?.animation:null,i=e=>r?j((r[e]??0)*Y.audioDrive):0;$.bassResp=we(i(`bass`)),$.midResp=we(i(`mid`)),$.highResp=we(i(`high`));let a=Math.max($.bassResp,$.midResp,$.highResp);$.lightOffset=(we(i(`brightness`))-.5)*.3*a,$.motion=M($.motion,i(`motion`),4,e),$.motionResp=we($.motion);let o=t?j((n?.energy?.rms??0)*3*Y.audioDrive):0;$.rms=M($.rms,o,6,e),Wn=M(Wn,$.rms,.45,e);let s=j(($.rms-Wn*.92)/Math.max(.06,Wn*.55));$.section=M($.section,j(Wn*.45+s*.55),1.6,e);let c=t?j(($.section*.88+$.motionResp*.12)*Y.spatialResponse):0;Gn=M(Gn,c,c>Gn?.34:.2,e),r?($.kick=i(`kick`),$.snare=i(`snare`),$.hihat=i(`hihat`),$.downbeat=i(`downbeat`)):$.kick=$.snare=$.hihat=$.downbeat=0,$.snarePulse=Math.max($.snarePulse,$.snare*Y.beatResponse),$.hihatPulse=Math.max($.hihatPulse,$.hihat*Y.beatResponse),$.accent=Math.max($.accent,$.kick*.85,$.snare*.65,$.hihat*.45),$.snarePulse*=Math.exp(-7*e),$.hihatPulse*=Math.exp(-10*e),$.accent*=Math.exp(-6*e),t&&(qn+=e*(.3+$.midResp*2.4)*Y.colorLerpSpeed);let l=Math.sin(qn)*$.midResp,u=t?(l*.1+$.midResp*.3+$.highResp*.12)*Y.colorReactivity:0;Jn=M(Jn,u,t?3:5.5,e)}function rr(e){if($n=Math.max(0,$n-e),er=Math.max(0,er-e),tr=Math.max(0,tr-e),!$.active){Yn=Xn=Zn=Qn=0,$.impact*=Math.exp(-7*e);return}let t=$.kick,n=$.snare,r=$.hihat,i=$.downbeat;if($n<=0&&t>.15&&t>Yn+.03){let e=Math.min(1,t*.92+i*.35);$.impact=Math.max($.impact,e),en(e),$n=.12}else if($n<=0&&i>.18&&i>Qn+.04){let e=Math.min(1,i*1.1);$.impact=Math.max($.impact,e),en(e),$n=.16}er<=0&&n>.14&&n>Xn+.03&&(ct(`snare`,n),er=.09),tr<=0&&r>.12&&r>Zn+.025&&(ct(`hihat`,r),tr=.06),$.impact*=Math.exp(-7*e),Yn=t,Xn=n,Zn=r,Qn=i}let ir=1e3;function ar(){let e=O.getSize(new _).y;ir=e*O.getPixelRatio()*Y.particleSize/Math.max(.05,2*Math.tan(y.degToRad(D.fov)/2));for(let[e]of nt)e.mat.uniforms.uSizeScale.value=ir;let t=e*O.getPixelRatio()*Y.particleSize/900;for(let e of sn)e.mat.uniforms.uPixelScale.value=t;for(let e of q.children)e.material.uniforms.uPixelScale.value=t}ar();function or(e){let t=$.highResp*.6+$.hihatPulse*.45,n=$.highResp;for(let[r,i,a,o,s]of nt){let c=r.mat.uniforms;c.uTime.value=e,c.uHueShift.value=Jn+a,c.uChromaGain.value=1+$.bassResp*1.3*Y.saturationBoost*i,c.uLightGain.value=1+$.lightOffset*i,c.uAccent.value=j($.accent*i),c.uTwinkle.value=t*i,c.uSizeBoost.value=n*i,c.uGlowGain.value=1+$.section*.26*i,c.uSpatialTension&&(c.uSpatialTension.value=Gn),c.uSpatialWeight&&(c.uSpatialWeight.value=o),c.uDepthWeight&&(c.uDepthWeight.value=s)}}function sr(){let e=j($.bassResp*Y.bassResponse),t=j($.impact*Y.beatResponse);V.uniforms.uBass.value=e,V.uniforms.uImpact.value=t;let n=y.clamp(Jn/.5,-1,1),r=Math.abs(n);return V.uniforms.uMoonTint.value.setRGB(1+r*(n>=0?.055:-.045),1+r*(n>=0?0:-.005),1+r*(n>=0?-.07:.075)),{mr:e,mi:t}}B();let cr=0,lr=performance.now();function ur(){let e=performance.now(),t=Math.min(Math.max((e-lr)/1e3,0),.1);lr=e,cr+=t;let n=cr;nr(t),tn(t),rr(t),Te.uniforms.uTime.value=n,Te.uniforms.uAmbience.value=$.section,V.uniforms.uTime.value=n;let{mr:r,mi:i}=sr();or(n),lt(t,n),Bt(t);for(let e of rt){let t=.5+.5*Math.sin(n*1.05+e.phase);e.s.scale.setScalar(e.size*Y.particleSize*(.97+t*.17+$.snarePulse*.22+$.hihatPulse*.1));let r=y.clamp(.8+Y.starBrightness/3*.55,.8,1.35);e.mat.opacity=Math.min(.94,(.34+t*.36+$.snarePulse*.2+$.hihatPulse*.14)*r),e.s.position.x=e.x+Math.sin(n*.13+e.phase)*.065,e.s.position.y=e.y+Math.cos(n*.1+e.phase)*.045}let a=.5+.5*Math.sin(n*.5);P.scale.setScalar(1.16*(.998+a*.004+r*.005+i*.006)),P.rotation.z=Math.sin(n*.11)*.004;let o=.5+.5*Math.sin(n*.42+.4);Ue.opacity=Y.aura*(.76+o*.44+r*.55+i*2.6);let s=1.018+o*.008+r*.006+i*.02;We.scale.set(s,s,1.05);let c=.65+Y.dustBrightness*.35;Ye.rotation.z+=t*(.006+$.motionResp*.006),Je.opacity=Math.min(.68,(.3+o*.075+$.highResp*.34)*c),Je.size=(.018+$.highResp*.006)*Y.particleSize,pt.opacity=Math.min(.42,.15*(.55+Y.dustBrightness*.45)*(1+$.section*.25)),pt.size=.012*Y.particleSize,mt.rotation.z+=t*(.0045+$.motionResp*.006),mt.position.y=Math.sin(n*.06)*.025;let l=$.section*.62+$.motionResp*.38,u=.28*j($.midResp*Y.galaxyAudioFlow);qt(t);for(let e of sn)e.mat.uniforms.uTime.value=n,e.mat.uniforms.uFlowTime.value=cn,e.mat.uniforms.uBrightness.value=Y.galaxyBrightness*e.gain,e.mat.uniforms.uWidth.value=Y.galaxyWidth,e.mat.uniforms.uAudio.value=l,e.mat.uniforms.uHigh.value=$.highResp,e.mat.uniforms.uDiversion.value=u,e.pts.geometry.setDrawRange(0,Math.floor(e.count*Y.galaxyDensity/2));K.uniforms.uTime.value=cn,K.uniforms.uWidth.value=Y.galaxyWidth,K.uniforms.uBrightness.value=Y.galaxyBrightness*Y.nebulaBrightness*.72,K.uniforms.uAudio.value=l,K.uniforms.uMid.value=$.midResp,K.uniforms.uHigh.value=$.highResp;for(let e of dn.children){let t=e.userData,n=Ht[t.armIndex];e.position.x=n.left+y.euclideanModulo(t.baseX-n.left+cn,n.right-n.left),e.position.y=Ut(n,e.position.x)+(t.baseY-t.centerY)*Y.galaxyWidth;let r=Math.hypot((e.position.x+.02)/2.6,(e.position.y-.02)/2.25),i=Wt(n,e.position.x)*(.04+.96*Ce(.82,1.3,r));e.material.opacity=e.userData.baseOpacity*Y.galaxyBrightness*Y.nebulaBrightness*(.82+l*.22)*i}for(let e of q.children)e.material.uniforms.uTime.value=n,e.material.uniforms.uFlowTime.value=cn,e.material.uniforms.uAudio.value=$.highResp*.55+$.impact*.3,e.material.uniforms.uBrightness.value=Y.galaxyBrightness,e.material.uniforms.uWidth.value=Y.galaxyWidth,e.geometry.setDrawRange(0,Math.floor(e.geometry.attributes.position.count*Y.galaxyDensity/2));V.uniforms.uPearl.value=Y.pearlTexture,yn.opacity=Math.min(.52,Y.pearlTexture*(.23+.06*$.highResp)),yn.size=(.01+.005*Y.pearlTexture+.003*$.highResp)*Y.particleSize,xe.strength=Math.min(1.6,Y.bloomStrength*(1+$.section*.22)+i*.055);let d=xn.x*.075,f=.12+xn.y*.055;D.position.x=M(D.position.x,d,1.09,t),D.position.y=M(D.position.y,f,1.09,t),D.lookAt(-.08,.07,0),k.render()}this.scene=E,this.renderer=O,this.composer=k,this.externalBackgroundEnabled=!1,this.setExternalBackgroundEnabled=e=>{this.externalBackgroundEnabled=e,Ee.visible=!e},this._frame=ur,this._setAudioData=e=>{Un=e},this._normalizePortrait=()=>{Y.characterAspectAuto&&(z?Be(z):(Y.characterAspect=1,ze(),Vn.updateDisplay()))},this._clearAudio=()=>{Un=null,Kn()},this._resize=()=>{be(),nn(),O.setPixelRatio(oe(O.domElement,()=>Math.min(devicePixelRatio,2))),O.setSize(C(w).width,C(w).height),k.setPixelRatio(oe(k.renderer.domElement,O.getPixelRatio())),k.setSize(C(w).width,C(w).height),Te.uniforms.uResolution.value.set(C(w).width,C(w).height),ar()},this._disposeScene=()=>{Mn!==null&&Fn({pointerId:Mn}),++Re,R&&URL.revokeObjectURL(R),L.remove();let e=new Set,t=new Set,n=new Set([Oe,I,z]);E.traverse(n=>{if(n.geometry&&e.add(n.geometry),n.material)for(let e of Array.isArray(n.material)?n.material:[n.material])t.add(e)});for(let t of e)t.dispose();for(let e of t)e.map&&n.add(e.map),e.dispose();for(let e of n)e?.dispose();for(let e of k.passes)e.dispose();k.dispose(),O.dispose()}}updateWithAudioData(e){this._setAudioData?.(e)}render(){this._disposed||this._frame?.()}onWindowResize(){this._resize?.()}resetState(){this._clearAudio?.()}endGuiPreferencesLoad(e=!0){e&&this._normalizePortrait?.()}dispose(){if(!this._disposed){this._disposed=!0;for(let[e,t,n]of this._listeners)w(e,t,n);this._listeners=[],T(this.settingsButton,this.guiContainer,this.gui),this._disposeScene?.()}}};export{E as default};