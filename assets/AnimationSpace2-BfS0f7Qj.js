import{B as e,Kt as t,Lr as n,Q as r,Ur as i,aa as a,ba as o,ca as s,co as c,lo as l,lr as u,nn as d,or as f,pr as p,sa as m,uo as h}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as g,r as _}from"./VisualizationApp-CO92nW_H.js";import{E as v,_ as y,g as b,v as x}from"./dist-DKq6-tu0.js";import{t as S}from"./AnimationCameraControls-DVq7QHF1.js";import{a as C,i as w,n as T,r as E,t as D}from"./GUIHelper-BEGkF_Fq.js";import{a as O,c as ee,l as k,m as te,n as ne,u as re}from"./PerceptualColor-Ddu7JU1C.js";var A=()=>({blending:5,blendEquation:100,blendSrc:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});function j(e){return typeof structuredClone==`function`?structuredClone(e):JSON.parse(JSON.stringify(e))}function M(e,t={}){let n=j(e);for(let[e,r]of Object.entries(t||{}))r&&typeof r==`object`&&!Array.isArray(r)&&n[e]&&typeof n[e]==`object`?Object.assign(n[e],r):n[e]=r;return n}var ie={camera:{distance:32,fov:42,autoOrbit:.028},sphere:{radius:10,shellOpacity:.86,rimStrength:1.42,rimPower:4.65,edgeVariation:.68,atmosphere:.105},far:{count:9200,size:1.78,brightness:1.045,shellBias:.4},mid:{count:3600,size:2.73,brightness:.98,shellBias:.48},near:{count:1020,size:4.7,brightness:1.82,cameraBias:.667},hero:{probability:.0215,size:15.2,brightness:3.46},naturalField:{strength:.289,scale:.341,depthVariation:.18,offsetX:.12,offsetY:-.08,offsetZ:.16},composition:{riverRatio:.315,satelliteRatio:.078,riverWidth:1.48,riverFlatten:.46,riverTurbulence:.39,quietStrength:.58,islandStretch:1.58,balanceStrength:.24,brightBalance:.82},dust:{count:1240,size:2.92,opacity:.205,drift:.323},motion:{rotationY:.066,rotationX:.028,twinkle:.54,starDrift:.245},livingFlow:{speed:.0175,curlStrength:.44,confinement:.64,stability:.94,influence:.94,pulseWidth:.09,pulseStrength:.92,vfxStrength:.72,trailStrength:.46,releaseStrength:.39,vortexEvent:.46},audioReactive:{enabled:!0,strength:1,motion:.58,bassElasticity:1,melodyTwist:1,brightness:.52,pulse:.88,tempoSync:.72,ambient:1.05,dust:1.35,color:1.15},colorDirector:{enabled:!0,intensity:1.32,coverage:1.08,transitionSpeed:1.18,eventIntensity:1.28,peakAccent:1.12},colorSection:{sensitivity:1,calmThreshold:.22,peakThreshold:.66,trendThreshold:.08,relativeThreshold:.57,variationThreshold:.18,minHold:2.5,transitionDuration:3.2},shellColor:{response:1,coverage:1,sectionInfluence:1,downbeatInfluence:1,basePreservation:.04},riverColor:{response:1,coverage:1,highInfluence:.72,kickAccent:1,impactAccent:.95},ambientStarColor:{response:1,coverage:.88,complementary:.82,depthSeparation:.35,snareSpread:.95,variationInfluence:.72},dustColor:{response:1,coverage:.94,highInfluence:1,variationInfluence:.78,hihatAccent:1},heroColor:{response:1,kickAccent:.62,impactAccent:1,downbeatAccent:1,warmPeak:.92,colorCoverage:1},environmentColor:{atmosphereResponse:.9},colorEnvelope:{kickRelease:.25,snareRelease:.36,hihatRelease:.1,impactRelease:.3,downbeatRelease:.55},colors:{blue:`#4969f2`,cyan:`#64d8ff`,violet:`#8b5cf0`,white:`#f4f7ff`,warm:`#f3c9a7`,rim:`#5364cf`},performance:{dpr:1.2}},N=class{constructor(e,t={}){this.canvas=e,this._guiPreferencesLoading=!1,this._pendingInteriorRebuild=!1,this.settings=M(ie,t),this.params=this.settings,this.initialCameraDistance=this.params.camera.distance,this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.renderPass=null,this.outputPass=null,this.universe=null,this.atmosphereGroup=null,this.starsGroup=null,this.dustGroup=null,this.shellGroup=null,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.hasAudioData=!1,this.audioFrame=null,this.currentTrack=null,this.elapsed=0,this.lastTime=performance.now()*.001,this._core=null,this._disposed=!1,this.init(),this._onClockVisibilityChange=()=>{this.lastTime=void 0},typeof document<`u`&&document.addEventListener(`visibilitychange`,this._onClockVisibilityChange)}init(){return this._disposed?!1:this.scene?!0:(this.setupThreeJS(),this._disposed||(this.createVisualCore(),this._disposed)||(this.setupPostProcessing(),this._disposed)?!1:(this.setupGUI(),this.setupSettingsButton(),!0))}setupThreeJS(){let e=this.canvas,t=this.params;this.scene=new m,this.camera=new n(t.camera.fov,Math.max(1,_(e).width)/Math.max(1,_(e).height),.1,120),this.camera.position.set(0,0,t.camera.distance),this.updateCameraProjection(this.camera.aspect),this.renderer=new v({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(g(this.renderer.domElement,()=>Math.min(window.devicePixelRatio||1,t.performance.dpr))),this.renderer.setSize(Math.max(1,_(e).width),Math.max(1,_(e).height),!1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=a,this.renderer.toneMapping=0,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new S(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!0,this.controls.mouseButtons={LEFT:f.ROTATE,MIDDLE:f.DOLLY,RIGHT:f.PAN},this.controls.minDistance=15,this.controls.maxDistance=46,this.controls.autoRotate=t.camera.autoOrbit>0,this.controls.autoRotateSpeed=t.camera.autoOrbit,this.controls.target.set(0,0,0),this.controls.saveState(),this.universe=new d,this.atmosphereGroup=new d,this.starsGroup=new d,this.dustGroup=new d,this.shellGroup=new d,this.universe.add(this.atmosphereGroup,this.starsGroup,this.dustGroup,this.shellGroup),this.scene.add(this.universe)}createVisualCore(){let n=this,a=this.params,d=this.renderer,f=this.camera,m=this.controls,g=new l;function _(e){g.subVectors(f.position,m.target).setLength(e),f.position.copy(m.target).add(g)}let v=this.universe,y=this.atmosphereGroup,b=this.starsGroup,x=this.dustGroup,S=this.shellGroup;function C(e){let t=new r(e);return new l(t.r,t.g,t.b)}function w(e){return function(){let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}let T=w(26288166);function E(){T=w(26288166)}function D(){let e=T()*2-1,t=T()*Math.PI*2,n=Math.sqrt(Math.max(0,1-e*e));return new l(n*Math.cos(t),n*Math.sin(t),e)}function j(e,t){return D().multiplyScalar(T()**+t*e)}let M=[new l(-7.35,-2.75,-2.55),new l(-5.65,-1.55,1.55),new l(-3.2,.4,3.05),new l(-.95,1.2,1.1),new l(1.05,-.45,-2.65),new l(3.35,.5,-3.05),new l(5.25,2.15,-.65),new l(7.05,3.25,2.1)];function ie(e,t,n,r,i,a=new l){let o=i*i,s=o*i;return a.set(0,0,0).addScaledVector(t,2).addScaledVector(e,-i+2*o-s).addScaledVector(t,-5*o+3*s).addScaledVector(n,i+4*o-3*s).addScaledVector(r,-o+s).multiplyScalar(.5)}function N(e){let t=u.clamp(e,0,.999999)*7,n=Math.floor(t),r=t-n,i=n,a=Math.min(n+1,7),o=Math.max(i-1,0),s=Math.min(a+1,7);return ie(M[o],M[i],M[a],M[s],r)}function ae(e){let t=.0025,n=N(Math.max(0,e-t));return N(Math.min(.99999,e+t)).sub(n).normalize()}function oe(e){let t=ae(e),n=Math.abs(t.y)<.88?new l(0,1,0):new l(1,0,0),r=new l().crossVectors(t,n).normalize(),i=new l().crossVectors(t,r).normalize(),a=Math.sin(e*Math.PI*2.15-.55)*.48+Math.sin(e*Math.PI*4.1+.8)*.11,o=Math.cos(a),s=Math.sin(a);return{tangent:t,normal:r.clone().multiplyScalar(o).addScaledVector(i,s),binormal:i.clone().multiplyScalar(o).addScaledVector(r,-s)}}function P(e){let t=.34+.66*Math.sin(Math.PI*u.clamp(e,0,1))**.46,n=.72*Math.exp(-(((e-.27)/.13)**2)),r=.46*Math.exp(-(((e-.52)/.085)**2)),i=.88*Math.exp(-(((e-.76)/.14)**2)),o=(.68+n-r+i)*t;return a.composition.riverWidth*Math.max(.3,o)}function se(e){let t=.52*Math.exp(-(((e-.18)/.12)**2)),n=1.02*Math.exp(-(((e-.36)/.105)**2)),r=.42*Math.exp(-(((e-.53)/.075)**2)),i=1.16*Math.exp(-(((e-.7)/.11)**2)),a=.68*Math.exp(-(((e-.86)/.095)**2)),o=Math.sin(Math.PI*u.clamp(e,0,1))**.34;return Math.max(.1,(.25+t+n-r+i+a)*o)}function ce(){for(let e=0;e<18;e++){let e=T();if(T()<Math.min(1,se(e)/1.48))return e}return .18+T()*.7}function le(e){let t=1e9,n=0;for(let r=0;r<=46;r++){let i=r/46,a=N(i),o=e.distanceToSquared(a);o<t&&(t=o,n=i)}let r=Math.max(.34,P(n)),i=Math.sqrt(t),a=Math.exp(-(i*i)/(2*r*r));return{t:n,d:i,width:r,affinity:a}}function ue(e,t){let n=ce(),r=N(n),{normal:i,binormal:o}=oe(n),s=P(n),c=e===`far`?1.28:e===`mid`?1:.72,l=Math.exp(-(((n-.53)/.115)**2)),d=s*c*.1*l,f=s*c,p=u.lerp(d,f,T()**.58),m=T()*Math.PI*2,h=a.composition.riverFlatten,g=.88+.12*Math.sin(n*17+m*2.4),_=Math.cos(m)*p*g,v=Math.sin(m)*p*h*(.72+.26*Math.sin(n*8.5+1.1)),y=r.clone().addScaledVector(i,_).addScaledVector(o,v),b=a.composition.riverTurbulence;return y.addScaledVector(i,Math.sin(n*27+m*1.7)*b*.12*s),y.addScaledVector(o,Math.cos(n*19-m*1.2)*b*.08*s),y.length()>t&&y.setLength(t*(.9+T()*.05)),{p:y,t:n,lane:p/Math.max(s,.001),width:s}}let F=[{t:.22,n:2.55,b:-1.3,sx:2.9,sy:.62,phase:.2},{t:.61,n:-2.35,b:1.55,sx:2.6,sy:.58,phase:2.5},{t:.82,n:1.75,b:1.2,sx:3.2,sy:.68,phase:4.4}];function de(e,t){let n=F[Math.min(F.length-1,Math.floor(T()*F.length))],r=u.clamp(n.t+(T()-.5)*.105,0,1),i=N(r),{tangent:o,normal:s,binormal:c}=oe(r),l=e===`far`?1.16:e===`mid`?1:.76,d=T()+T()+T()+T()-2,f=T()+T()+T()+T()-2,p=d*n.sx*a.composition.islandStretch*l,m=f*n.sy*l,h=.34*Math.tanh(Math.abs(p)*.55),g=i.clone().addScaledVector(s,n.n*(1-h*.18)).addScaledVector(c,n.b).addScaledVector(o,p).addScaledVector(s,m).addScaledVector(c,m*.42*Math.sin(n.phase+r*9)).addScaledVector(s,-Math.sign(n.n||1)*Math.abs(p)*h*.16);return g.length()>t&&g.setLength(t*(.84+T()*.085)),{p:g,t:r,lane:1.18+Math.abs(m)/(n.sy+.001)}}function fe(e){let t=[[new l(-4.75,4.05,1.65),2.85],[new l(4.7,-3.85,-1.75),2.95],[new l(-.35,-5.05,1.35),2.4],[new l(1.2,4.85,-2.25),2.15]],n=0;for(let[r,i]of t){let t=e.distanceTo(r);n=Math.max(n,Math.exp(-(t*t)/(2*i*i)))}return n}function pe(e,t=0){let n=a.naturalField.scale,r=Math.cos(t),i=Math.sin(t),o=e.x*r-e.z*i,s=e.x*i+e.z*r,c=o+a.naturalField.offsetX,l=e.y+a.naturalField.offsetY,d=s+a.naturalField.offsetZ,f=Math.sin(c*n*.78+l*n*.41-d*n*.32+.7*t),p=Math.sin(-c*n*.27+l*n*.87+d*n*.51+1.35-.3*t),m=Math.sin(c*n*.45-l*n*.24+d*n*.69-.55+.6*t),h=Math.sin(d*n*.43+c*n*.15-l*n*.08)*a.naturalField.depthVariation,g=f*.3+p*.24+m*.18+h,_=fe(e)*a.composition.quietStrength,v=le(e).affinity*.18;return u.clamp(1+g*a.naturalField.strength-_-v,.5,1.26)}function me(){return{total:0,xp:0,xn:0,yp:0,yn:0,zp:0,zn:0,wxp:0,wxn:0,wyp:0,wyn:0}}function he(e,t){if(!t||t.total<24)return 1;let n=t.total*.5,r=e.x>=0?`xp`:`xn`,i=e.y>=0?`yp`:`yn`,o=e.z>=0?`zp`:`zn`,s=(t[r]-n)/Math.max(n,1)+(t[i]-n)/Math.max(n,1)*.52+(t[o]-n)/Math.max(n,1)*.25;return u.clamp(1-s*a.composition.balanceStrength,.7,1.3)}function ge(e,t,n,r){let i=u.clamp(t*n*he(e,r),.12,.96);return T()>i?!1:(r.total++,r[e.x>=0?`xp`:`xn`]++,r[e.y>=0?`yp`:`yn`]++,r[e.z>=0?`zp`:`zn`]++,!0)}function I(e,t,n){if(!t||t.total<30||n<1.15)return 1;let r=e.x>=0?t.wxp:t.wxn,i=e.x>=0?t.wxn:t.wxp,o=e.y>=0?t.wyp:t.wyn,s=e.y>=0?t.wyn:t.wyp,c=(r-i)/Math.max(6,r+i)+.52*(o-s)/Math.max(6,o+s);return u.clamp(1-c*a.composition.brightBalance,.42,1.18)}function _e(e,t,n){t&&(e.x>=0?t.wxp+=n:t.wxn+=n,e.y>=0?t.wyp+=n:t.wyn+=n)}function ve(e,t,n){if(e===`river`){let e=Math.exp(-(((t-.36)/.11)**2)),r=Math.exp(-(((t-.7)/.12)**2)),i=Math.exp(-(((t-.88)/.12)**2)),a=.16+.34*t+.42*Math.max(e,r)-.28*i;return a=u.clamp(a+(n-.5)*.075,0,1),ye(a)}return ye(e===`satellite`?u.clamp(.22+n*.58,0,1):n)}function ye(e){let t=new r(a.colors.blue),n=new r(a.colors.cyan),i=new r(a.colors.violet),o=new r(a.colors.white),s=new r(a.colors.warm);return e<.46?t.clone().lerp(n,e/.46):e<.86?n.clone().lerp(i,(e-.46)/.4):e<.965?i.clone().lerp(o,(e-.86)/.105):o.clone().lerp(s,(e-.965)/.035)}function be(n,r,i,a,o,s,c,l=[],u=[],d=[],f=[]){let p=new e;p.setAttribute(`position`,new t(n,3)),p.setAttribute(`color`,new t(r,3)),p.setAttribute(`aSize`,new t(i,1)),p.setAttribute(`aAlpha`,new t(a,1)),p.setAttribute(`aPhase`,new t(o,1)),p.setAttribute(`aDepth`,new t(s,1)),p.setAttribute(`aLuminosity`,new t(c,1));let m=n.length/3,h=(e,t)=>e.length===m?e:Array(m).fill(t);return p.setAttribute(`aFlowAffinity`,new t(h(l,0),1)),p.setAttribute(`aFlowPhase`,new t(h(u,0),1)),p.setAttribute(`aFlowLane`,new t(h(d,0),1)),p.setAttribute(`aFlowSpeed`,new t(h(f,0),1)),p}function xe(e){let t=Math.max(T(),1e-6),n=1;if(n=e===`far`?.78+t**7.5*.72:e===`mid`?.88+t**6*1.55:.96+t**4.2*2.55,T()<a.hero.probability){let e=T()**.42;n*=u.lerp(1.65,a.hero.brightness,e)}return n}function Se(e,t,n){let r=Math.max(t-1,0),i=1+r**.58*.22;n===`near`&&(i*=1+r**.72*.1);let o=u.clamp((t-1.45)/3.2,0,1),s=u.clamp(.55+a.hero.size*.0475,.7,1.5);return i*=u.lerp(1,s,o),e*i}function L(e){let t=Math.round(e*a.composition.riverRatio),n=Math.round(e*a.composition.satelliteRatio);return{ambient:Math.max(0,e-t-n),river:t,satellite:n}}function Ce(e,t,n,r,i=0,o=0,s=null){let c=a.sphere.radius*(n===`far`?.94:n===`mid`?.92:.9),l=xe(n);if(r===`river`){let e=Math.exp(-(((i-.36)/.105)**2)),t=Math.exp(-(((i-.7)/.115)**2)),n=Math.exp(-(((i-.53)/.08)**2));l*=u.clamp(.91+e*.15+t*.23-n*.1,.78,1.26)}r===`satellite`&&(l*=.94+T()*.12);let d=I(t,s,Math.max(l,1)**1.4);l>1.55&&T()>d&&(l=1.05+(l-1.05)*.46);let f=Se((n===`far`?a.far.size:n===`mid`?a.mid.size:a.near.size)*(n===`far`?.5+T()*.72:n===`mid`?.58+T()*.88:.66+T()*.98),l,n);if(r===`river`){let e=Math.max(Math.exp(-(((i-.36)/.115)**2)),Math.exp(-(((i-.7)/.125)**2))),t=Math.exp(-(((i-.53)/.085)**2));f*=1+e*.1+Math.exp(-o*o*1.6)*.035-t*.055}let p=n===`far`?.17+T()*.42:n===`mid`?.28+T()*.54:.42+T()*.5,m=r===`ambient`?.88:r===`river`?1:.96;r===`river`&&(m*=u.clamp(.84+se(i)*.2,.82,1.12));let h=u.clamp(p*m,.1,1),g=ve(r,i,T());if(e.P.push(t.x,t.y,t.z),e.C.push(g.r,g.g,g.b),e.S.push(f),e.A.push(h),e.H.push(T()*Math.PI*2),e.D.push(t.length()/c),e.L.push(l),r===`river`)e.FA.push(u.clamp(1-o*.34,.34,1)),e.FP.push(i),e.FL.push(o),e.FS.push((n===`far`?.78:n===`mid`?.96:1.1)*(.82+T()*.42));else{let i=le(t);e.FA.push(r===`satellite`?u.clamp(Math.max(i.affinity*.52,.2),.2,.58):i.affinity*.28),e.FP.push(i.t),e.FL.push(i.d/Math.max(i.width,.001)),e.FS.push((n===`far`?.58:n===`mid`?.7:.82)*(.8+T()*.35))}_e(t,s,f*h*Math.max(l,.8)**1.15*.1)}function we(){return{P:[],C:[],S:[],A:[],H:[],D:[],L:[],FA:[],FP:[],FL:[],FS:[]}}function Te(e){return be(e.P,e.C,e.S,e.A,e.H,e.D,e.L,e.FA,e.FP,e.FL,e.FS)}function Ee(n,r,i,a,o){let s=new e;return s.setAttribute(`position`,new t(n,3)),s.setAttribute(`color`,new t(r,3)),s.setAttribute(`aSize`,new t(i,1)),s.setAttribute(`aAlpha`,new t(a,1)),s.setAttribute(`aPhase`,new t(o,1)),s}function De(e,t,n,r,i,o){let s=we(),c=L(t),l=me(),d=0,f=0;for(;d<c.ambient&&f<Math.max(5e3,c.ambient*35);){f++;let t=j(n,r);e===`near`&&(t.z=u.lerp(t.z,Math.abs(t.z),a.near.cameraBias*.52),t.z+=.28+T()*.58,t.length()>n&&t.setLength(n*(.76+T()*.14))),ge(t,i,pe(t,o),l)&&(Ce(s,t,e,`ambient`,0,0,l),d++)}for(let t=0;t<c.river;t++){let t=ue(e,n);Ce(s,t.p,e,`river`,t.t,t.lane,l)}for(let t=0;t<c.satellite;t++){let t=de(e,n);Ce(s,t.p,e,`satellite`,t.t,t.lane,l)}return Te(s)}function Oe(){return De(`far`,a.far.count,a.sphere.radius*.94,a.far.shellBias,0,0)}function ke(){return De(`mid`,a.mid.count,a.sphere.radius*.92,a.mid.shellBias,.67,.72)}function Ae(){return De(`near`,a.near.count,a.sphere.radius*.9,.62,.5,-.48)}function je(){let e=[],t=[],n=[],r=[],i=[],o=a.sphere.radius*.91,s=Math.round(a.dust.count*.16),c=Math.max(0,a.dust.count-s),l=0,d=0;for(;l<c&&d<Math.max(4e3,c*30);){d++;let s=j(o,.52);if(T()>u.clamp(.56*pe(s,.25),.18,.82))continue;let c=ye(.16+T()*.56);e.push(s.x,s.y,s.z),t.push(c.r,c.g,c.b),n.push(a.dust.size*(.54+T()*1.04)),r.push(a.dust.opacity*(.24+T()*.62)),i.push(T()*Math.PI*2),l++}for(let c=0;c<s;c++){let s=ue(`far`,o),c=ve(`river`,s.t,T());e.push(s.p.x,s.p.y,s.p.z),t.push(c.r,c.g,c.b),n.push(a.dust.size*(.62+T()*1.18)),r.push(a.dust.opacity*(.3+T()*.66)),i.push(T()*Math.PI*2)}return Ee(e,t,n,r,i)}let Me={value:0},Ne={value:Array.from({length:4},()=>new c)},Pe={value:0},Fe={value:0},R={value:new h};function Ie(e,t){return new s({uniforms:{uTime:Me,uKickWaves:Ne,uKickWaveGain:Pe,uRiverExpansion:Fe,uRiverShape:R,uDrift:{value:a.motion.starDrift},uPixelRatio:{value:d.getPixelRatio()},uTwinkle:{value:a.motion.twinkle},uBrightness:{value:e},uGlow:{value:t},uAudioMid:{value:0},uAudioHigh:{value:0},uRiverLowColor:{value:C(a.colors.violet)},uRiverFlowColor:{value:C(a.colors.cyan)},uRiverHitColor:{value:C(a.colors.rim)},uAmbientLowColor:{value:C(a.colors.blue)},uAmbientHighColor:{value:C(a.colors.cyan)},uHeroColor:{value:C(a.colors.rim)},uFlowSpeed:{value:a.livingFlow.speed},uCurlStrength:{value:a.livingFlow.curlStrength},uConfinement:{value:a.livingFlow.confinement},uFlowStability:{value:a.livingFlow.stability},uFlowInfluence:{value:a.livingFlow.influence},uPulseSpeed:{value:a.livingFlow.speed*3.9},uPulseWidth:{value:a.livingFlow.pulseWidth},uPulseStrength:{value:a.livingFlow.pulseStrength},uVFXStrength:{value:a.livingFlow.vfxStrength},uTrailStrength:{value:a.livingFlow.trailStrength},uReleaseStrength:{value:a.livingFlow.releaseStrength},uVortexEvent:{value:a.livingFlow.vortexEvent},uPulsePhase:{value:0},uBeatImpulse:{value:0},uDownbeatImpulse:{value:0},uAudioSync:{value:0},uAmbientMotion:{value:0},uAmbientBeat:{value:0},uRiverPoints:{value:M}},vertexShader:`
    attribute float aSize;
    attribute float aAlpha;
    attribute float aPhase;
    attribute float aDepth;
    attribute float aLuminosity;
    attribute float aFlowAffinity;
    attribute float aFlowPhase;
    attribute float aFlowLane;
    attribute float aFlowSpeed;

    varying vec3 vColor;
    varying float vAlpha;
    varying float vPhase;
    varying float vDepth;
    varying float vLuminosity;
    varying float vFlowEdge;
    varying float vFlowPulse;
    varying float vTrail;
    varying float vRelease;
    varying float vRiverMask;
    varying vec2 vTrailDir;

    uniform float uTime;
    uniform float uDrift;
    uniform float uPixelRatio;
    uniform float uFlowSpeed;
    uniform float uCurlStrength;
    uniform float uConfinement;
    uniform float uFlowStability;
    uniform float uFlowInfluence;
    uniform float uPulseSpeed;
    uniform float uPulseWidth;
    uniform float uPulseStrength;
    uniform float uVFXStrength;
    uniform float uTrailStrength;
    uniform float uReleaseStrength;
    uniform float uVortexEvent;
    uniform float uPulsePhase;
    uniform float uBeatImpulse;
    uniform vec2 uKickWaves[4];
    uniform float uKickWaveGain;
    uniform float uRiverExpansion;
    uniform vec4 uRiverShape;
    uniform float uDownbeatImpulse;
    uniform float uAudioSync;
    uniform float uAmbientMotion;
    uniform float uAmbientBeat;
    uniform vec3 uRiverPoints[8];

    vec3 catmull(vec3 p0,vec3 p1,vec3 p2,vec3 p3,float t){
      float t2=t*t;
      float t3=t2*t;
      return .5*((2.0*p1)+(-p0+p2)*t+(2.0*p0-5.0*p1+4.0*p2-p3)*t2+(-p0+3.0*p1-3.0*p2+p3)*t3);
    }

    vec3 curvePoint(float t){
      float u=clamp(t,0.0,.999999)*7.0;
      int seg=int(floor(u));
      float f=fract(u);
      int i1=seg;
      int i2=min(seg+1,7);
      int i0=max(i1-1,0);
      int i3=min(i2+1,7);
      return catmull(uRiverPoints[i0],uRiverPoints[i1],uRiverPoints[i2],uRiverPoints[i3],f);
    }

    void curveFrame(float t,out vec3 tangent,out vec3 normal,out vec3 binormal){
      float e=.0025;
      vec3 a=curvePoint(max(0.0,t-e));
      vec3 b=curvePoint(min(.99999,t+e));
      tangent=normalize(b-a);
      vec3 ref=abs(tangent.y)<.88?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0);
      normal=normalize(cross(tangent,ref));
      binormal=normalize(cross(tangent,normal));
      float roll=sin(t*6.2831853*2.15-.55)*.48+sin(t*6.2831853*4.1+.8)*.11;
      float cr=cos(roll),sr=sin(roll);
      vec3 n=normal*cr+binormal*sr;
      vec3 bn=binormal*cr-normal*sr;
      normal=n;
      binormal=bn;
    }

    void main(){
      vColor=color;
      vAlpha=aAlpha;
      vPhase=aPhase;
      vDepth=aDepth;
      vLuminosity=aLuminosity;
      vFlowEdge=1.0;
      vFlowPulse=0.0;
      vTrail=0.0;
      vRelease=0.0;
      vRiverMask=0.0;
      vTrailDir=vec2(1.0,0.0);

      vec3 p=position;
      float riverMask=smoothstep(.60,.84,aFlowAffinity)*uFlowInfluence;
      float satelliteMask=smoothstep(.18,.30,aFlowAffinity)*(1.0-smoothstep(.56,.62,aFlowAffinity));
      float flowMask=riverMask;
      vRiverMask=flowMask;

      if(flowMask>.001){
        // Base transport still follows each particle's baked phase/speed, but a coherent
        // packet now travels through the river and gives the eye one readable direction.
        float travel=uTime*uFlowSpeed*aFlowSpeed;
        float baseT=fract(aFlowPhase+travel);
        float autonomousPulse=mod(uTime*uPulseSpeed,1.24);
        float syncedPulse=mod(uPulsePhase,1.24);
        float pulseCycle=mix(autonomousPulse,syncedPulse,uAudioSync);
        float pulseHead=pulseCycle-.12;
        // Art-direction pass: the packet crosses an open river, then rests briefly before the next phrase.
        // Particle transport may recycle, but the visible energy phrase does not wrap from exit to entrance.
        float signedPulse=baseT-pulseHead;
        float pulseDelta=abs(signedPulse);
        float pulseSigma=max(.025,uPulseWidth);
        float pulse=exp(-(pulseDelta*pulseDelta)/(2.0*pulseSigma*pulseSigma));
        float eventGain=1.0+uBeatImpulse*.62+uDownbeatImpulse*.86;
        float packet=pulse*uPulseStrength*flowMask*eventGain;

        // The packet advances particles locally rather than just making them brighter.
        // This creates a moving compression/release wave while keeping the spline stable.
        float kickWave=0.0;
        if(uKickWaveGain>0.0){
          for(int i=0;i<4;i++){
            float distanceToWave=abs(baseT-uKickWaves[i].x);
            float band=1.0-smoothstep(.018,.092,distanceToWave);
            kickWave=max(kickWave,band*uKickWaves[i].y);
          }
          kickWave=clamp(kickWave*uKickWaveGain,0.0,1.5)*flowMask;
        }
        float movingT=fract(baseT+packet*(.010+.014*aFlowSpeed));
        vFlowPulse=packet+kickWave*.85;

        vec3 oldTangent,oldNormal,oldBinormal;
        vec3 newTangent,newNormal,newBinormal;
        curveFrame(aFlowPhase,oldTangent,oldNormal,oldBinormal);
        curveFrame(movingT,newTangent,newNormal,newBinormal);

        vec3 oldCenter=curvePoint(aFlowPhase);
        vec3 newCenter=curvePoint(movingT);
        vec3 local=p-oldCenter;
        float n0=dot(local,oldNormal);
        float b0=dot(local,oldBinormal);
        float along0=dot(local,oldTangent);

        // Curl is intentionally localized into two river bends instead of running
        // everywhere. Forward advection remains the dominant visual grammar.
        float vortexA=exp(-pow((movingT-.36)/.105,2.0));
        float vortexB=exp(-pow((movingT-.69)/.125,2.0));
        float eventA=.35+.65*(.5+.5*sin(uTime*.47+1.1));
        float eventB=.30+.70*(.5+.5*sin(uTime*.39+3.0));
        float phraseGate=smoothstep(.08,.34,packet);
        float vortexMask=clamp(vortexA*.78*eventA+vortexB*.58*eventB,0.0,1.0)
          *mix(.30,1.0,uVortexEvent)*phraseGate*(1.0+uDownbeatImpulse*.38);
        float curlPhase=uTime*uCurlStrength*(.20+.30*aFlowSpeed)*(1.0+.16*aFlowLane)*vortexMask+aPhase*.12*vortexMask;
        float cc=cos(curlPhase),ss=sin(curlPhase);
        float n1=n0*cc-b0*ss;
        float b1=n0*ss+b0*cc;

        // Coherent packet briefly tightens lanes, then lets them open again behind it.
        float breathe=.5+.5*sin(uTime*(.20+.08*aFlowSpeed)+aPhase*1.25);
        float baseReturn=uConfinement*(.045+.055*breathe)*smoothstep(.15,1.35,aFlowLane);
        float packetReturn=packet*(.10+.08*smoothstep(.25,1.25,aFlowLane));
        float radialScale=(1.0-clamp(baseReturn+packetReturn,0.0,.34))
          *(1.0+uRiverExpansion+kickWave*.46)
          *clamp(1.0-uRiverShape.x+uRiverShape.w,.35,2.0);
        n1*=radialScale;
        b1*=radialScale;

        // High inertia means only broad, slow irregularities survive.
        float micro=(1.0-uFlowStability)*(.055+.060*aFlowLane);
        n1+=sin(uTime*.45+aPhase*1.8+movingT*12.0)*micro*(1.0-.55*packet);
        b1+=cos(uTime*.39-aPhase*1.3+movingT*10.0)*micro*.70*(1.0-.55*packet);

        // A small tangent compression around the pulse helps nearby particles read as a
        // short-lived moving queue instead of unrelated individual movers.
        float signedCompression=clamp(signedPulse/pulseSigma,-2.0,2.0);
        float tangentCompression=signedCompression*packet*.032;

        // V2.1: art-directed compression -> release rhythm around two river nodes.
        float compressionNode=exp(-pow((movingT-.46)/.080,2.0));
        float releaseNodeA=exp(-pow((movingT-.64)/.066,2.0));
        float releaseNodeB=exp(-pow((movingT-.80)/.054,2.0));
        float releaseWindow=max(releaseNodeA,releaseNodeB)*packet*uReleaseStrength*uVFXStrength
          *(1.0+uDownbeatImpulse*.58);
        float compress=1.0-compressionNode*packet*.18*uVFXStrength;
        float expand=1.0+releaseWindow*.18;
        n1*=compress*expand;
        b1*=compress*expand;

        // Sparse lateral release: deterministic per-particle phase, then soft return as packet leaves.
        float releaseSelect=smoothstep(.70,.95,.5+.5*sin(aPhase*7.13+aFlowSpeed*5.7));
        float releaseLife=releaseWindow*releaseSelect;
        float releaseAngle=aPhase*1.73+movingT*9.0;
        vec3 releaseDir=newNormal*cos(releaseAngle)+newBinormal*sin(releaseAngle);
        vec3 releaseOffset=releaseDir*releaseLife*(.12+.26*smoothstep(.2,1.25,aFlowLane));
        vRelease=releaseLife;

        // Stable strand membership prevents particles hopping between the two arms.
        float strand=sin(aPhase*7.31)>=0.0?1.0:-1.0;
        float strandTaper=sin(clamp(movingT,0.0,1.0)*3.14159265);
        float twistAngle=movingT*9.42477796+uRiverShape.z;
        float splitRadius=uRiverShape.y*strandTaper;
        vec3 strandOffset=(newNormal*cos(twistAngle)+newBinormal*sin(twistAngle))
          *strand*splitRadius;
        // Narrow each arm as the centerline splits so both strands remain readable.
        float strandWidth=1.0/(1.0+uRiverShape.y*.55);
        n1*=strandWidth;
        b1*=strandWidth;
        vec3 kickOffset=normalize(newNormal*n1+newBinormal*b1+newNormal*.001)*kickWave*.32;
        vec3 flowed=newCenter+newNormal*n1+newBinormal*b1
          +newTangent*(along0*.24-tangentCompression)+releaseOffset+kickOffset+strandOffset;
        p=mix(p,flowed,flowMask);

        // Trail eligibility is intentionally sparse and biased to Mid/Near-like bright particles.
        float trailSelect=smoothstep(.82,.975,.5+.5*sin(aPhase*11.7+aFlowSpeed*8.1));
        float brightSelect=smoothstep(1.15,2.55,aLuminosity);
        vTrail=packet*trailSelect*brightSelect*uTrailStrength*uVFXStrength;
        vec3 viewTan=normalize((modelViewMatrix*vec4(newTangent,0.0)).xyz);
        vTrailDir=normalize(viewTan.xy+vec2(1e-4));

        // Hide recycling at tapered ends; pulse also fades there so no bright jump appears.
        float edgeFade=smoothstep(.018,.085,movingT)*(1.0-smoothstep(.915,.982,movingT));
        vFlowEdge=mix(1.0,edgeFade,flowMask);
        vFlowPulse*=edgeFade;
      }

      // Satellite fields answer the passing packet, but remain subordinate to the river.
      if(satelliteMask>.001){
        float autonomousPulseSat=mod(uTime*uPulseSpeed,1.24);
        float syncedPulseSat=mod(uPulsePhase,1.24);
        float pulseCycleSat=mix(autonomousPulseSat,syncedPulseSat,uAudioSync);
        float pulseHeadSat=pulseCycleSat-.12;
        float sd=abs(aFlowPhase-pulseHeadSat);
        float sp=exp(-(sd*sd)/(2.0*max(.035,uPulseWidth*1.35)*max(.035,uPulseWidth*1.35)));
        vec3 st,sn,sb; curveFrame(aFlowPhase,st,sn,sb);
        float tug=sp*satelliteMask*uVFXStrength*.055;
        p+=st*tug+sn*sin(aPhase*2.1+uTime*.3)*tug*.45;
        vFlowPulse=max(vFlowPulse,sp*satelliteMask*.22*uVFXStrength);
      }

      // Ambient stars have their own broad orbit/breathing response; they are not river leftovers.
      float ambientMask=1.0-max(flowMask,satelliteMask*.25);
      float nearFactor=1.0-aDepth;
      float driftT=uTime*uDrift;
      p.x+=sin(aPhase+driftT*.18+aDepth*3.0)*.018*nearFactor*ambientMask;
      p.y+=cos(aPhase*1.21-driftT*.14+aDepth*4.1)*.014*nearFactor*ambientMask;
      p.z+=sin(aPhase*.70+driftT*.10)*.010*nearFactor*ambientMask;

      // Non-river stars breathe as a restrained field instead of remaining inert.
      float ambientAudioPhase=aPhase*1.37+uTime*(.34+uAmbientMotion*.48);
      float ambientAudioAmount=uAmbientMotion*(.18+.22*nearFactor)*ambientMask;
      p+=vec3(
        sin(ambientAudioPhase),
        cos(ambientAudioPhase*1.17),
        sin(ambientAudioPhase*.73+1.4)
      )*ambientAudioAmount;
      float ambientBeatSelect=.35+.65*(.5+.5*sin(aPhase*5.31));
      p+=normalize(p+vec3(1e-4))*uAmbientBeat*.42*ambientBeatSelect*ambientMask;

      vec4 mv=modelViewMatrix*vec4(p,1.0);
      gl_Position=projectionMatrix*mv;
      float perspective=300.0/max(-mv.z,.70);
      float lumSize=1.0+pow(max(aLuminosity-1.0,0.0),.52)*.10;
      float ambientAudioSize=1.0+(uAmbientMotion*.18+uAmbientBeat*.58)*ambientMask;
      gl_PointSize=max(1.0,aSize*lumSize*(1.0+vFlowPulse*.22+vTrail*.58+vRelease*.12)*ambientAudioSize*uPixelRatio*perspective*.095);
    }
    `,fragmentShader:`
    precision highp float;

    varying vec3 vColor;
    varying float vAlpha;
    varying float vPhase;
    varying float vDepth;
    varying float vLuminosity;
    varying float vFlowEdge;
    varying float vFlowPulse;
    varying float vTrail;
    varying float vRelease;
    varying float vRiverMask;
    varying vec2 vTrailDir;

    uniform float uTime;
    uniform float uTwinkle;
    uniform float uBrightness;
    uniform float uGlow;
    uniform float uAudioMid;
    uniform float uAudioHigh;
    uniform vec3 uRiverLowColor;
    uniform vec3 uRiverFlowColor;
    uniform vec3 uRiverHitColor;
    uniform vec3 uAmbientLowColor;
    uniform vec3 uAmbientHighColor;
    uniform vec3 uHeroColor;

    void main(){
      vec2 q =
        gl_PointCoord-.5;

      float r=length(q);

      if(r>.5){
        discard;
      }

      vec2 td=normalize(vTrailDir+vec2(1e-4));
      vec2 tp=vec2(dot(q,td),dot(q,vec2(-td.y,td.x)));
      float tail=exp(-pow(max(tp.x,0.0)*5.2,2.0)-pow(tp.y*18.0,2.0))*vTrail;
      tail*=smoothstep(.48,.04,r);

      float lum =
        max(vLuminosity,0.6);

      float core =
        exp(-r*r*82.0);

      float halo =
        exp(-r*r*12.0)*
        uGlow*
        mix(
          .72,
          1.55,
          clamp((lum-1.0)/3.0,0.0,1.0)
        );

      float cross =
        (
          exp(-abs(q.x)*25.0)*
          exp(-abs(q.y)*4.0)
          +
          exp(-abs(q.y)*25.0)*
          exp(-abs(q.x)*4.0)
        )
        *.035*
        (1.0-vDepth)*
        clamp((lum-.9)*.7,0.0,1.0);

      float tw =
        1.0+
        sin(
          uTime*
          (.44+.22*(1.0-vDepth))
          +vPhase
        )*
        uTwinkle*
        mix(
          .08,
          .16,
          clamp((lum-1.0)/2.5,0.0,1.0)
        );

      float pulseAlpha=1.0+vFlowPulse*.42+vRelease*.16;

      float alpha =
        (core+halo+cross+tail*.42)*
        vAlpha*
        tw*
        vFlowEdge*
        pulseAlpha;

      float midBand=.5+.5*sin(vPhase*2.7+uTime*(.32+uAudioMid*1.25));
      float highBand=pow(.5+.5*sin(vPhase*7.3-uTime*(.75+uAudioHigh*2.1)),5.0);
      float ambientMask=1.0-smoothstep(.08,.72,vRiverMask);
      float heroMask=smoothstep(2.05,3.35,vLuminosity)*ambientMask;
      vec3 ambientColor=mix(uAmbientLowColor,uAmbientHighColor,highBand);
      vec3 audioColor=mix(vColor,ambientColor,ambientMask*.86);
      float riverColorMask=smoothstep(.08,.72,vRiverMask);
      vec3 riverColor=mix(uRiverLowColor,uRiverFlowColor,midBand);
      riverColor=mix(riverColor,uRiverHitColor,highBand*.78);
      audioColor=mix(audioColor,riverColor,riverColorMask);
      audioColor=mix(audioColor,uHeroColor,heroMask*(.58+.42*highBand));
      vec3 pulseTint=mix(vec3(1.0),vec3(.82,1.08,1.18),clamp(vFlowPulse,0.0,1.0));
      vec3 color =
        audioColor*
        pulseTint*
        (core*1.34+halo+cross+tail*.72)*
        uBrightness*
        lum*
        tw*
        (1.0+vFlowPulse*.52+vRelease*.14);
      // Limit additive/HDR energy at the final output, while preserving hue ratios.
      float peak=max(max(color.r,color.g),color.b);
      color*=peak>1.35?(1.35+.34*(1.0-exp(-(peak-1.35)*.72)))/peak:1.0;

      gl_FragColor=
        vec4(
          color,
          alpha
        );
    }
    `,transparent:!0,depthTest:!0,depthWrite:!1,...A(),vertexColors:!0,toneMapped:!1})}let Le=Ie(a.far.brightness,.36),Re=Ie(a.mid.brightness,.52),ze=Ie(a.near.brightness,.68),z=new s({uniforms:{uTime:Me,uPixelRatio:{value:d.getPixelRatio()},uDrift:{value:a.dust.drift},uAudioEnergy:{value:0},uAudioMotion:{value:0},uAudioHigh:{value:0},uAudioBeat:{value:0},uDustBaseColor:{value:C(a.colors.blue)},uDustSparkColor:{value:C(a.colors.cyan)},uDustHitColor:{value:C(a.colors.rim)}},vertexShader:`
    attribute float aSize;
    attribute float aAlpha;
    attribute float aPhase;

    varying vec3 vColor;
    varying float vAlpha;

    uniform float uTime;
    uniform float uPixelRatio;
    uniform float uDrift;
    uniform float uAudioEnergy;
    uniform float uAudioMotion;
    uniform float uAudioHigh;
    uniform float uAudioBeat;
    uniform vec3 uDustBaseColor;
    uniform vec3 uDustSparkColor;
    uniform vec3 uDustHitColor;

    void main(){
      float shimmer=.5+.5*sin(aPhase*2.41+uTime*(1.2+uAudioHigh*2.8));
      float sparkSelect=smoothstep(.79,.97,.5+.5*sin(aPhase*9.73));
      float eventLift=uAudioBeat*sparkSelect;
      vec3 dustColor=mix(color,uDustBaseColor,.78);
      float dustHighBand=pow(shimmer,4.0);
      dustColor=mix(dustColor,uDustSparkColor,.18+dustHighBand*.68);
      dustColor=mix(dustColor,uDustHitColor,clamp(eventLift*(.30+dustHighBand*.55),0.0,1.0));
      vColor=dustColor*(1.0+uAudioEnergy*.72+uAudioHigh*shimmer*.48+eventLift*.78);
      vAlpha=aAlpha*(1.0+uAudioEnergy*1.10+uAudioHigh*shimmer*.72+eventLift*2.1);

      vec3 p=position;
      float t=uTime*uDrift;

      p.x+=sin(aPhase+t*.14)*.026;
      p.y+=cos(aPhase*1.17-t*.11)*.020;
      p.z+=sin(aPhase*.71+t*.08)*.015;

      float audioPhase=aPhase*1.63+uTime*(.55+uAudioMotion*1.35);
      float audioDrift=uAudioMotion*(.07+.08*shimmer);
      p+=vec3(
        sin(audioPhase),
        cos(audioPhase*1.11),
        sin(audioPhase*.79+2.0)
      )*audioDrift;
      vec3 radial=normalize(p+vec3(1e-4));
      vec3 tangent=normalize(cross(radial,normalize(vec3(.17,1.0,.11)))+vec3(1e-4));
      float swirlWave=.35+.65*(.5+.5*sin(aPhase*1.91+uTime*(.42+uAudioMotion*.74)));
      p+=tangent*uAudioMotion*(.12+.18*shimmer)*swirlWave;
      p+=radial*eventLift*.28;

      vec4 mv=
        modelViewMatrix*
        vec4(p,1.0);

      gl_Position=
        projectionMatrix*
        mv;

      gl_PointSize=
        max(
          1.0,
          aSize*
          uPixelRatio*
          280.0/
          max(-mv.z,.70)*
          .080*
          (1.0+uAudioEnergy*.72+uAudioHigh*shimmer*.48+eventLift*1.8)
        );
    }
    `,fragmentShader:`
    precision highp float;

    varying vec3 vColor;
    varying float vAlpha;

    void main(){
      vec2 q=gl_PointCoord-.5;
      float r=length(q);

      if(r>.5){
        discard;
      }

      float alpha=
        exp(-r*r*10.0)*
        vAlpha;

      gl_FragColor=
        vec4(
          vColor*alpha*.40/(1.0+max(max(vColor.r,vColor.g),vColor.b)*alpha*.12),
          alpha
        );
    }
    `,transparent:!0,depthTest:!0,depthWrite:!1,...A(),vertexColors:!0,toneMapped:!1});function Be(e){for(let t of[...e.children])t.geometry&&t.geometry.dispose(),e.remove(t)}function Ve(){Be(b),Be(x),E();let e=new i(Oe(),Le),t=new i(ke(),Re),n=new i(Ae(),ze),r=new i(je(),z);for(let i of[e,t,n,r])i.frustumCulled=!1;e.name=`Far Directed Field`,t.name=`Mid Directed Field`,n.name=`Near Directed Field`,r.name=`3D Dust`,b.add(e,t,n),x.add(r)}let He=new o(a.sphere.radius*.945,64,48),B={uTime:Me,uStrength:{value:a.sphere.atmosphere},uBlue:{value:C(a.colors.blue)},uViolet:{value:C(a.colors.violet)},uAudioSection:{value:0},uAudioTrend:{value:0}},Ue=new s({uniforms:B,vertexShader:`
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    void main(){
      vec4 world=
        modelMatrix*
        vec4(position,1.0);

      vWorldPos=
        world.xyz;

      vWorldNormal=
        normalize(
          mat3(modelMatrix)*
          normal
        );

      gl_Position=
        projectionMatrix*
        viewMatrix*
        world;
    }
    `,fragmentShader:`
    precision highp float;

    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    uniform float uTime;
    uniform float uStrength;
    uniform vec3 uBlue;
    uniform vec3 uViolet;
    uniform float uAudioSection;
    uniform float uAudioTrend;

    void main(){
      vec3 V=
        normalize(
          cameraPosition-
          vWorldPos
        );

      float rim=
        pow(
          1.0-
          abs(
            dot(
              V,
              normalize(vWorldNormal)
            )
          ),
          2.55
        );

      float broad=
        .5+
        .5*sin(
          vWorldPos.x*.14-
          vWorldPos.z*.12+
          vWorldPos.y*.09+
          uTime*(.028+uAudioSection*.11)+uAudioTrend*1.7
        );

      float alpha=
        (
          .022+
          (.064+uAudioSection*.052)*broad
        )*
        uStrength*
        (
          .14+
          .86*rim
        );

      vec3 color=
        mix(
          uBlue,
          uViolet,
          .24+.28*broad+uAudioSection*.18
        );

      gl_FragColor=
        vec4(
          color*alpha,
          alpha
        );
    }
    `,transparent:!0,side:1,depthWrite:!1,...A(),toneMapped:!1});y.add(new p(He,Ue));let We=new o(a.sphere.radius,128,96),V={uTime:Me,uOpacity:{value:a.sphere.shellOpacity},uRimStrength:{value:a.sphere.rimStrength},uRimPower:{value:a.sphere.rimPower},uVariation:{value:a.sphere.edgeVariation},uRim:{value:C(a.colors.rim)},uCyan:{value:C(a.colors.cyan)},uViolet:{value:C(a.colors.violet)},uAudioMid:{value:0},uAudioHigh:{value:0},uAudioDownbeat:{value:0},uAudioColorAmount:{value:0}},Ge=new s({uniforms:V,vertexShader:`
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    void main(){
      vec4 world=
        modelMatrix*
        vec4(position,1.0);

      vWorldPos=
        world.xyz;

      vWorldNormal=
        normalize(
          mat3(modelMatrix)*
          normal
        );

      gl_Position=
        projectionMatrix*
        viewMatrix*
        world;
    }
    `,fragmentShader:`
    precision highp float;

    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;

    uniform float uTime;
    uniform float uOpacity;
    uniform float uRimStrength;
    uniform float uRimPower;
    uniform float uVariation;

    uniform vec3 uRim;
    uniform vec3 uCyan;
    uniform vec3 uViolet;
    uniform float uAudioMid;
    uniform float uAudioHigh;
    uniform float uAudioDownbeat;
    uniform float uAudioColorAmount;

    void main(){
      vec3 V=
        normalize(
          cameraPosition-
          vWorldPos
        );

      float rim=
        pow(
          clamp(
            1.0-
            abs(
              dot(
                V,
                normalize(vWorldNormal)
              )
            ),
            0.0,
            1.0
          ),
          uRimPower
        );

      float a=
        atan(
          vWorldPos.y,
          vWorldPos.x
        );

      float b=
        atan(
          vWorldPos.z,
          length(vWorldPos.xy)
        );

      float broad=
        .68+
        .16*sin(
          a*2.0+
          b*1.15+
          uTime*.026
        )+
        .10*sin(
          b*3.7-
          a*.70-
          uTime*.020
        );

      broad=
        mix(
          1.0,
          broad,
          uVariation
        );

      float broken=
        .58+
        .42*
        smoothstep(
          -.80,
          .68,
          sin(
            a*1.08-
            b*.64+
            .76
          )
        );

      float accent=
        pow(
          .5+
          .5*sin(
            a*4.9+
            b*3.2+
            sin(a*1.6)*1.0
          ),
          14.0
        );

      vec3 color=
        mix(
          uRim,
          uCyan,
          .13+
          .09*sin(a*1.5)
        );

      color=
        mix(
          color,
          uViolet,
          accent*.12
        );

      // The palette uniforms already contain the audio response. This value only
      // crossfades the original shell into that palette, avoiding a second audio gate.
      float audioAmount=clamp(uAudioColorAmount,0.0,1.0);
      float slowBand=.5+.5*sin(
        a*(2.0+uAudioMid*1.6)+b*1.4-uTime*(.10+uAudioMid*.48)
      );
      float counterBand=.5+.5*sin(
        a*(-3.1-uAudioHigh*.8)+b*4.3+uTime*(.08+uAudioHigh*.52)+1.7
      );
      vec3 flowingPalette=mix(uViolet,uCyan,slowBand);
      flowingPalette=mix(flowingPalette,uRim,counterBand*.30);

      float highGlint=pow(counterBand,5.0)*uAudioHigh;
      float beatWave=pow(.5+.5*sin(a*3.2-b*2.4-uTime*2.1),8.0)*uAudioDownbeat;
      flowingPalette=mix(flowingPalette,uRim,clamp(highGlint*.16+beatWave*.24,0.0,.26));
      color=mix(color,flowingPalette,clamp(audioAmount*1.18,0.0,.96));

      float alpha=
        rim*
        uRimStrength*
        broad*
        broken*
        uOpacity;

      alpha+=
        accent*
        rim*
        .035*
        uOpacity;

      alpha*=1.0+clamp(audioAmount*.10+highGlint*.06+beatWave*.12,0.0,.18);

      gl_FragColor=
        vec4(
          color*alpha,
          alpha
        );
    }
    `,transparent:!0,depthWrite:!1,...A(),toneMapped:!1});S.add(new p(We,Ge)),Ve();let H={bass:0,mid:0,high:0,motion:0,brightness:0,texture:0,variation:0,relativeEnergy:.5,sectionEnergy:0,energyTrend:0,bpm:0},U={kick:0,snare:0,hihat:0,impact:0,downbeat:0},W={kick:0,snare:0,hihat:0,impact:0,downbeat:0},Ke=0,G=0,qe=0,Je=0;function Ye(e,t=1){return 1-Math.exp(-Math.max(0,Number(e)||0)*t)}let K={phase:0,mix:0};function q(e,t,n,r=10,i=3.5){let a=t>e?r:i;return e+(t-e)*(1-Math.exp(-a*n))}let J={scale:1,dustScale:1,atmosphereScale:1,starTilt:0,baseCameraDistance:a.camera.distance,cameraDistance:a.camera.distance},Y=null,X={state:`CALM`,previous:`CALM`,candidate:`CALM`,candidateTime:0,stateTime:0,transition:1},Z={hue:.64,colorPhase:0,chroma:.13,lightness:.6};function Xe(e,t){if(!t)return`CALM`;let n=a.colorSection,r=n.sensitivity,i=e.sectionEnergy*r,o=.5+(e.relativeEnergy-.5)*r,s=e.energyTrend*r;return i>=n.peakThreshold&&o>=n.relativeThreshold?`PEAK`:s>=n.trendThreshold&&(e.variation>=n.variationThreshold||o>.56)?`BUILD`:s<=-n.trendThreshold&&i>n.calmThreshold*.8?`RELEASE`:i<=n.calmThreshold?`CALM`:`FLOW`}function Ze(e,t,n){let r=X,i=Xe(t,n);r.stateTime+=e,i===r.candidate?r.candidateTime+=e:(r.candidate=i,r.candidateTime=0);let o=a.colorSection.minHold;i!==r.state&&r.candidateTime>=o&&r.stateTime>=o*.45&&(r.previous=r.state,r.state=i,r.stateTime=0,r.transition=0);let s=Math.max(.15,a.colorSection.transitionDuration/a.colorDirector.transitionSpeed);r.transition=Math.min(1,r.transition+e/s)}function Qe(){Y={blue:O(a.colors.blue),cyan:O(a.colors.cyan),violet:O(a.colors.violet),rim:O(a.colors.rim),indigo:O(`#4930ff`)}}function Q(e,t){let n=ee(t,{maxValue:1.45}),r=ne(n,{threshold:1,headroom:.28,softness:.58});e.value.set(r[0],r[1],r[2])}let $=e=>(e%1+1)%1;function $e(e,t){let n=Z,r={CALM:.42,FLOW:.92,BUILD:1.34,PEAK:1.72,RELEASE:.68},i=X.transition*X.transition*(3-2*X.transition),o=u.lerp(r[X.previous],r[X.state],i),s=G*(t.mid*.72+t.high*1.08)*o*a.colorDirector.transitionSpeed;n.colorPhase=(n.colorPhase+e*s)%(Math.PI*2e3),n.hue=$(.64+t.mid*.18+t.high*.34+Math.sin(n.colorPhase)*.08*G);let c=+(X.previous===`PEAK`),l=+(X.state===`PEAK`),d=.065*u.lerp(c,l,i)*a.colorDirector.peakAccent;n.chroma=.135+t.bass*.13+t.texture*.035+d,n.lightness=.52+t.bass*.035+t.high*.1+t.energy*.05}function et(e,t,n){let r=a.colorDirector,i=u.clamp(e*r.intensity,0,1.5),o=u.clamp(r.coverage,0,1.5),s=u.clamp(i*o,0,1),c=u.clamp(t.bass,0,1)**.72,l=u.clamp(t.mid,0,1)**.72,d=u.clamp(t.high,0,1)**.68,f=u.clamp(t.sectionEnergy,0,1)**.58,p=1.12,m=Z.hue,h=Z.colorPhase,g=Z.chroma,_=Z.lightness,v=(e,t,n)=>te([u.clamp(e,.02,.94),u.clamp(t,.01,.3),$(n)]),y=$(m+Math.sin(h*.43)*.035*G),b=$(m+Math.sin(h*.79+1.4)*.06*G+t.mid*.12),x=$(m+Math.sin(h*1.37+3.1)*.09*G+t.high*.24),S=v(_-.23,g*.62,y-.035*p),C=v(_,g,y),w=v(_+.055,g*1.02,b),T=v(_+.1,g*1.16,x),E=v(_+.22,g*.46,$(b-.18*p)),D=v(_-.17,g*.58,$(y+.11*p)),O=v(_-.11,g*.66,$(b+.18*p)),ee=r.eventIntensity*r.peakAccent,ne=re([S,C,w],[.18+c,.18+l,.12+d],{preserveChroma:.78,maxChromaScale:2.2}),A=a.riverColor,j=Math.min(1,(i*o*A.response*A.coverage)**.55),M=k(Y.indigo,k(S,C,c),j),ie=k(Y.cyan,k(ne,w,l),j),N=Math.min(1,ee*(n.kick*A.kickAccent+n.impact*A.impactAccent)),ae=k(T,E,Math.min(1,d*A.highInfluence*.42+N)),oe=k(Y.rim,ae,j),P=a.ambientStarColor,se=Math.min(1,(i*o*P.response*P.coverage)**.55),ce=k(Y.blue,k(S,w,f),se),le=k(w,T,Math.min(1,P.complementary*(d+n.snare*P.snareSpread+t.variation*P.variationInfluence))),ue=k(Y.cyan,le,se),F=a.heroColor,de=Math.min(1,F.response*ee*(n.kick*F.kickAccent+n.impact*F.impactAccent+n.downbeat*F.downbeatAccent)),fe=X.transition*X.transition*(3-2*X.transition),pe=u.lerp(+(X.previous===`PEAK`),+(X.state===`PEAK`),fe),me=k(E,T,pe*F.warmPeak*.55),he=k(me,v(_+.25,g*.36,x),de*F.colorCoverage),ge=k(Y.rim,he,s),I=a.dustColor,_e=Math.min(1,(i*o*I.response*I.coverage)**.55),ve=k(Y.blue,k(S,ne,t.texture),_e),ye=k(w,T,Math.min(1,d*I.highInfluence+t.variation*I.variationInfluence)),be=k(Y.cyan,ye,_e),xe=k(T,E,Math.min(1,ee*n.hihat*I.hihatAccent)),Se=k(Y.rim,xe,_e),L=a.shellColor,Ce=Math.min(1,(i*o*L.response*L.coverage)**.5*(1-L.basePreservation)),we=k(Y.rim,C,Ce*L.sectionInfluence),Te=k(we,T,Math.min(1,ee*n.downbeat*L.downbeatInfluence)),Ee=k(Y.cyan,w,Ce),De=k(Y.violet,T,Ce),Oe=a.environmentColor,ke=k(Y.blue,D,Math.min(1,i*Oe.atmosphereResponse)),Ae=k(Y.violet,O,Math.min(1,i*Oe.atmosphereResponse));for(let[e,t]of[Le,Re,ze].entries()){Q(t.uniforms.uRiverLowColor,M),Q(t.uniforms.uRiverFlowColor,ie),Q(t.uniforms.uRiverHitColor,oe);let n=u.clamp(.56+(e-1)*a.ambientStarColor.depthSeparation*.34,0,1);Q(t.uniforms.uAmbientLowColor,k(ce,ue,n*.24)),Q(t.uniforms.uAmbientHighColor,k(ce,ue,n)),Q(t.uniforms.uHeroColor,ge)}Q(z.uniforms.uDustBaseColor,ve),Q(z.uniforms.uDustSparkColor,be),Q(z.uniforms.uDustHitColor,Se),Q(V.uRim,Te),Q(V.uCyan,Ee),Q(V.uViolet,De),Q(B.uBlue,ke),Q(B.uViolet,Ae)}Qe();function tt(e){if(!e)return null;let t=Number(e.energy)||0,n=Number(e.bass)||0,r=Number(e.mid)||0,i=Number(e.high)||0;return{...e,bass:n,mid:r,high:i,energy:t,motion:Number(e.motion)||0,brightness:Number(e.brightness)||t,texture:Number(e.texture??e.percussive)||0,variation:Number(e.variation)||0,relativeEnergy:Number.isFinite(Number(e.relativeEnergy))?Number(e.relativeEnergy):.5,sectionEnergy:Number(e.sectionEnergy??t)||0,energyTrend:Number(e.energyTrend)||0,bpm:Number(e.bpm)||0,kick:Number(e.kick)||0,snare:Number(e.snare)||0,hihat:Number(e.hihat)||0,impact:Number(e.impact)||Math.max(Number(e.kick)||0,Number(e.snare)||0)*.7,downbeat:Number(e.downbeat)||+!!e.isDownbeat,isDownbeat:!!e.isDownbeat}}function nt(e){let t=a.audioReactive.enabled&&n.hasAudioData?tt(n.audioFrame):null,r=!!t,i=U.kick;if(r)U.kick=Ye(t.kick,.62),U.snare=Ye(t.snare,.82),U.hihat=Ye(t.hihat,1.65),U.impact=Ye(t.impact,1.05),U.downbeat=Ye(t.downbeat,.9),(t.isDownbeat||t.downbeat>.5)&&(K.phase=0);else for(let e of Object.keys(U))U[e]=0;Je=Math.max(0,Je-e);for(let t of Ne.value)t.y!==0&&(t.x+=e*1.65,t.x>1.092&&(t.y=0));let o=U.kick;Je===0&&o>.025&&o-i>.018&&(Ne.value[qe].set(-.04,Math.min(1,Math.sqrt(o)*1.45)),qe=(qe+1)%Ne.value.length,Je=.16);let s=a.colorEnvelope,c={kick:4.6/s.kickRelease,snare:4.6/s.snareRelease,hihat:4.6/s.hihatRelease,impact:4.6/s.impactRelease,downbeat:4.6/s.downbeatRelease};for(let t of Object.keys(W))W[t]=Math.max(U[t],W[t]*Math.exp(-c[t]*e));let l=t?Number(t.bpm)||0:H.bpm;r&&l>35&&(K.phase=(K.phase+e*1.24*l/60)%1.24),K.mix=q(K.mix,r&&l>35?1:0,e,3.5,2.2);for(let n of Object.keys(H)){let r=t?Number(t[n])||0:n===`relativeEnergy`?.5:0,i=n===`sectionEnergy`?2.2:8,a=n===`sectionEnergy`?.9:3;H[n]=q(H[n],r,e,i,a)}return Ke=q(Ke,+!!r,e,5,2.2),G=t?u.smoothstep(Math.max(t.energy,t.bass,t.mid,t.high),0,.12):0,Ze(e,H,G>0),$e(e,t??H),t??H}function rt(e,t){let r=a.audioReactive,i=H,o=W,s=(r.enabled?r.strength:0)*Ke,c=s*r.motion,l=s*r.brightness,p=s*r.pulse,h=s*r.ambient,g=s*r.dust,b=u.clamp(i.sectionEnergy,0,1)**.58;Pe.value=r.enabled?r.strength*r.pulse:0;let S=u.clamp(i.mid,0,1),C=r.enabled&&n.hasAudioData?r.strength:0,w=u.clamp(t.bass,0,1),T=u.clamp(t.mid,0,1),E=0;for(let e of Ne.value){let t=(e.x+.04)/1.65,n=Math.sin(Math.min(1,t/.55)*Math.PI)*Math.exp(-t*2.2);E=Math.max(E,e.y*n)}R.value.x=Math.min(.6,w*C*r.bassElasticity*.58),R.value.y=Math.min(2.5,T*C*r.melodyTwist*2.8),R.value.z=(R.value.z+e*T*C*r.melodyTwist*2.4)%(Math.PI*2),R.value.w=Math.min(1.1,E*Pe.value*r.bassElasticity*1.4),Fe.value=Math.min(.85,c*b*(.4+S*.8));let D=u.clamp(i.energyTrend,-1,1),O=i.bpm>35?1.24*i.bpm/60:a.livingFlow.speed*3.9,ee=Math.min(1,r.tempoSync*s),k=u.lerp(a.livingFlow.speed*3.9,O,ee),te=K.mix*r.tempoSync*+(s>0),ne=a.colorDirector.enabled?r.strength/1.5*(r.color/1.5)*G:0;et(ne,t,o);for(let[e,t,n]of[[Le,a.far.brightness,.36],[Re,a.mid.brightness,.52],[ze,a.near.brightness,.68]])e.uniforms.uFlowSpeed.value=a.livingFlow.speed*(1+c*(i.motion*.92+i.bass*.38)),e.uniforms.uCurlStrength.value=a.livingFlow.curlStrength*(1+c*i.motion*1.15),e.uniforms.uConfinement.value=a.livingFlow.confinement*(1+c*i.bass*.32),e.uniforms.uFlowStability.value=u.clamp(a.livingFlow.stability-c*i.motion*.12,0,1),e.uniforms.uFlowInfluence.value=a.livingFlow.influence,e.uniforms.uPulseSpeed.value=k,e.uniforms.uPulseWidth.value=a.livingFlow.pulseWidth*(1+c*i.bass*.24),e.uniforms.uPulseStrength.value=a.livingFlow.pulseStrength*(1+p*o.kick*.92),e.uniforms.uVFXStrength.value=a.livingFlow.vfxStrength*(1+c*i.motion*.72),e.uniforms.uTrailStrength.value=a.livingFlow.trailStrength*(1+c*i.motion*.36),e.uniforms.uReleaseStrength.value=a.livingFlow.releaseStrength*(1+p*o.kick*.38),e.uniforms.uVortexEvent.value=a.livingFlow.vortexEvent*(1+p*o.kick*.82),e.uniforms.uPulsePhase.value=K.phase,e.uniforms.uBeatImpulse.value=o.kick*p*.72,e.uniforms.uDownbeatImpulse.value=o.downbeat*p,e.uniforms.uAudioSync.value=u.clamp(te,0,1),e.uniforms.uAmbientMotion.value=h*i.motion,e.uniforms.uAmbientBeat.value=h*o.snare*.72,e.uniforms.uBrightness.value=t*(1+l*i.brightness*.72),e.uniforms.uGlow.value=n*(1+l*i.brightness*.48),e.uniforms.uTwinkle.value=u.clamp(a.motion.twinkle+l*i.brightness*.34,0,1.5),e.uniforms.uAudioMid.value=s*i.mid,e.uniforms.uAudioHigh.value=s*i.high;B.uStrength.value=a.sphere.atmosphere*(1+s*(b*1.18+i.brightness*.34)),B.uAudioSection.value=s*b,B.uAudioTrend.value=D,V.uOpacity.value=a.sphere.shellOpacity*(1+s*(b*.34+o.downbeat*.1)),V.uRimStrength.value=a.sphere.rimStrength*(1+s*(b*.48+i.brightness*.2+o.downbeat*.24));let re=ne*a.colorDirector.intensity*a.shellColor.response*a.shellColor.coverage;V.uAudioMid.value=u.clamp(i.sectionEnergy,0,1)**.58,V.uAudioHigh.value=u.clamp(i.brightness,0,1)**.68,V.uAudioDownbeat.value=o.downbeat,V.uAudioColorAmount.value=re,z.uniforms.uAudioEnergy.value=u.clamp(g*i.high,0,1.35),z.uniforms.uAudioMotion.value=u.clamp(g*i.texture,0,1.5),z.uniforms.uAudioHigh.value=u.clamp(g*i.high**.72,0,1.4),z.uniforms.uAudioBeat.value=u.clamp(g*r.pulse*o.hihat*1.65,0,1.5);let A=1+s*(b*.052+Math.max(0,D)*.018);J.scale=q(J.scale,A,e,2.4,.8),v.scale.setScalar(J.scale);let j=1+s*(i.high**.72*.06+o.hihat*.055);J.dustScale=q(J.dustScale,j,e,8,3.5),x.scale.setScalar(J.dustScale);let M=1+s*(b*.026+Math.max(0,D)*.018);J.atmosphereScale=q(J.atmosphereScale,M,e,1.8,.65),y.scale.setScalar(J.atmosphereScale);let ie=f.position.distanceTo(m.target),N=ie-J.cameraDistance;J.baseCameraDistance=u.clamp(J.baseCameraDistance+N,m.minDistance,m.maxDistance);let ae=Math.max(m.minDistance,J.baseCameraDistance*(1-s*b*.046-s*o.downbeat*.012));J.cameraDistance=q(ie,ae,e,2.1,.8),_(J.cameraDistance),d.setClearColor(0,0),m.autoRotate=a.camera.autoOrbit>0||Ke>.02,m.autoRotateSpeed=a.camera.autoOrbit+s*(b*.055+Math.max(0,D)*.025)}function it(){for(let e of Object.keys(H))H[e]=0;H.relativeEnergy=.5;for(let e of Object.keys(U))U[e]=0;for(let e of Object.keys(W))W[e]=0;Ke=0,G=0,qe=0,Je=0,R.value.set(0,0,0,0);for(let e of Ne.value)e.set(0,0);K.phase=0,K.mix=0,X.state=`CALM`,X.previous=`CALM`,X.candidate=`CALM`,X.candidateTime=0,X.stateTime=0,X.transition=1,Object.assign(Z,{hue:.64,colorPhase:0,chroma:.13,lightness:.6}),J.scale=1,J.dustScale=1,J.atmosphereScale=1,J.starTilt=0,b.rotation.z=0,J.cameraDistance=u.clamp(J.baseCameraDistance+f.position.distanceTo(m.target)-J.cameraDistance,m.minDistance,m.maxDistance),J.baseCameraDistance=J.cameraDistance,_(J.cameraDistance),rt(0,H)}it(),this._core={commonTime:Me,farMaterial:Le,midMaterial:Re,nearMaterial:ze,dustMaterial:z,atmosphereGeometry:He,atmosphereMaterial:Ue,atmosphereUniforms:B,shellGeometry:We,shellMaterial:Ge,shellUniforms:V,buildInterior:Ve,disposeChildren:Be,updateAudioFeatures:nt,applyAudioResponse:rt,resetAudioReaction:it,setCameraDistance:_,visualRuntime:J,audioDrive:H,visualEvents:W,audioEvents:U,audioSync:K,colorSectionRuntime:X,musicColorRuntime:Z,approach:q,getAudioActive:()=>Ke}}resetGuiCamera(){if(!this.camera||!this.controls)return;let e=this.initialCameraDistance;this.camera.position.set(0,0,e),this.controls.target.set(0,0,0),this.controls.update(),this._core&&(this._core.visualRuntime.baseCameraDistance=e,this._core.visualRuntime.cameraDistance=this.camera.position.distanceTo(this.controls.target))}requestInteriorRebuild(){this._guiPreferencesLoading?this._pendingInteriorRebuild=!0:this._core?.buildInterior()}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingInteriorRebuild=!1}endGuiPreferencesLoad(){let e=this._pendingInteriorRebuild;this._guiPreferencesLoading=!1,this._pendingInteriorRebuild=!1,e&&this._core?.buildInterior()}setupPostProcessing(){this.renderPass=new y(this.scene,this.camera),this.composer=new x(this.renderer),this.composer.addPass(this.renderPass),this.outputPass=new b,this.composer.addPass(this.outputPass)}createGUIContainer(){this.guiContainer=E(`AnimationSpace2-gui-container`),D(`AnimationSpace2-gui-container`),document.body.appendChild(this.guiContainer)}setupGUI(){this.createGUIContainer();let e=this.params,t=this._core;this.gui=new C({title:`2.星潮幻域`,container:this.guiContainer});let n=this.gui.addFolder(`镜头与构图`);n.add(e.camera,`distance`,15,46,.01).name(`镜头距离`).onChange(e=>{t.visualRuntime.baseCameraDistance=e,t.visualRuntime.cameraDistance=e,t.setCameraDistance(e)}),n.add(e.sphere,`shellOpacity`,0,1.2,.001).name(`球壳透明度`).onChange(e=>t.shellUniforms.uOpacity.value=e),n.add(e.far,`count`,3e3,13e3,100).name(`星海密度`).onFinishChange(()=>this.requestInteriorRebuild()),n.add(e.composition,`riverWidth`,.7,3.2,.01).name(`河流宽度`).onFinishChange(()=>this.requestInteriorRebuild());let r=this.gui.addFolder(`基础外观`);r.add(e.sphere,`rimStrength`,0,2,.001).name(`球壳边缘`).onChange(e=>t.shellUniforms.uRimStrength.value=e),r.add(e.sphere,`atmosphere`,0,.5,.001).name(`内部大气`).onChange(e=>t.atmosphereUniforms.uStrength.value=e),r.add(e.dust,`opacity`,0,.35,.001).name(`星尘强度`).onFinishChange(()=>this.requestInteriorRebuild()),r.add(e.motion,`twinkle`,0,1,.001).name(`星光闪烁`).onChange(e=>{for(let n of[t.farMaterial,t.midMaterial,t.nearMaterial])n.uniforms.uTwinkle.value=e});let i=this.gui.addFolder(`音乐互动`);i.add(e.audioReactive,`enabled`).name(`启用音乐互动`),i.add(e.audioReactive,`strength`,0,1.5,.01).name(`整体响应`),i.add(e.audioReactive,`motion`,0,1.5,.01).name(`运动响应`),i.add(e.audioReactive,`color`,0,1.5,.01).name(`颜色响应`),i.add(e.audioReactive,`pulse`,0,1.5,.01).name(`节拍响应`),i.add(e.audioReactive,`bassElasticity`,0,2,.01).name(`低频弹性`),i.add(e.audioReactive,`melodyTwist`,0,2,.01).name(`旋律扭转`);let a=this.gui.addFolder(`颜色表现`);a.add(e.colorDirector,`transitionSpeed`,.35,2.5,.01).name(`变化速度`),a.add(e.colorDirector,`peakAccent`,0,1.5,.01).name(`高潮强调`);let o=this.gui.addFolder(`高级美术`);o.add(e.livingFlow,`trailStrength`,0,1.2,.01).name(`河流亮迹`),o.add(e.livingFlow,`curlStrength`,0,1.6,.01).name(`河流卷流`),o.add(e.hero,`probability`,.002,.04,1e-4).name(`Hero 星数量`).onFinishChange(()=>this.requestInteriorRebuild()),o.add(e.near,`size`,1,8,.01).name(`主体粒子尺寸`).onFinishChange(()=>this.requestInteriorRebuild()),o.open(),this.gui.close(),this.gui.hide()}setupSettingsButton(){this.settingsButton=w(`AnimationSpace2-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.gui&&(this.guiVisible?(this.gui.open(),this.gui.show()):this.gui.hide())}),document.body.appendChild(this.settingsButton)}updateWithAudioData(e){if(this._disposed)return;e?.currentTrack!==void 0&&e.currentTrack!==this.currentTrack&&(this.currentTrack=e.currentTrack,this._core?.resetAudioReaction());let t=e?.audioFeature?.animation;t?(this.audioFrame=t,this.hasAudioData=e?.isPlaying===void 0||e.isPlaying===!0):(this.audioFrame=null,this.hasAudioData=!1)}updateAudioAnalysis(e){if(!this._core)return;let t=this._core.updateAudioFeatures(e);this._core.applyAudioResponse(e,t)}render(){if(this._disposed||!this._core||!this.composer||typeof document<`u`&&document.hidden)return;let e=performance.now()*.001,t=e-this.lastTime,n=t>0&&t<.25?Math.min(t,.1):0;this.lastTime=e,this.elapsed+=n;let r=this._core;r.commonTime.value=this.elapsed,this.updateAudioAnalysis(n);let i=r.getAudioActive(),a=(this.params.audioReactive.enabled?this.params.audioReactive.strength:0)*i,o=u.clamp(r.audioDrive.sectionEnergy,0,1)**.58;this.starsGroup.rotation.y+=(this.params.motion.rotationY*.132+a*o*.012)*n,this.starsGroup.rotation.x+=this.params.motion.rotationX*.084*n,r.visualRuntime.starTilt=r.approach(r.visualRuntime.starTilt,a*u.clamp(r.audioDrive.energyTrend,-1,1)*.045,n,1.4,.7),this.starsGroup.rotation.z=r.visualRuntime.starTilt,this.dustGroup.rotation.y-=(this.params.motion.rotationY*.06+a*(r.audioDrive.texture*.085+r.audioDrive.high*.038))*n,this.dustGroup.rotation.x+=a*(r.audioDrive.high*.052+r.visualEvents.hihat*.045)*n,this.atmosphereGroup.rotation.y-=(this.params.motion.rotationY*.027+a*o*.022)*n,this.shellGroup.rotation.y+=a*(o*.01+Math.max(0,r.audioDrive.energyTrend)*.006)*n,this.controls.update(),this.composer.render()}updateCameraProjection(e){this.camera.aspect=e,this.camera.zoom=Math.min(1,e)**1.4,this.camera.updateProjectionMatrix()}onWindowResize(){let e=this.canvas;if(!this.camera||!this.renderer)return;let t=Math.max(1,_(e).width),n=Math.max(1,_(e).height);this.updateCameraProjection(t/n),this.renderer.setSize(t,n,!1),this.composer?.setSize(t,n);for(let e of[this._core?.farMaterial,this._core?.midMaterial,this._core?.nearMaterial,this._core?.dustMaterial])e?.uniforms.uPixelRatio&&(e.uniforms.uPixelRatio.value=this.renderer.getPixelRatio())}dispose(){typeof document<`u`&&this._onClockVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onClockVisibilityChange),this._disposed||(this._disposed=!0,T(this.settingsButton,this.guiContainer,this.gui),this.settingsButton=null,this.guiContainer=null,this.gui=null,this.controls?.dispose(),this._core&&(this._core.disposeChildren(this.starsGroup),this._core.disposeChildren(this.dustGroup),this._core.farMaterial.dispose(),this._core.midMaterial.dispose(),this._core.nearMaterial.dispose(),this._core.dustMaterial.dispose(),this._core.atmosphereGeometry.dispose(),this._core.atmosphereMaterial.dispose(),this._core.shellGeometry.dispose(),this._core.shellMaterial.dispose()),this.outputPass?.dispose(),this.composer?.dispose(),this.outputPass=null,this.renderPass=null,this.audioFrame=null,this.currentTrack=null,this.hasAudioData=!1,this.renderer?.dispose(),this.scene&&this.universe&&this.scene.remove(this.universe),this._core=null,this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null)}};export{N as default};