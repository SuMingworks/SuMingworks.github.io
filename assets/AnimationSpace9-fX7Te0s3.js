import{B as e,Gi as t,It as n,J as r,K as i,Ka as a,Kt as o,Lr as s,Q as c,Qr as l,Sr as u,aa as d,an as f,ca as p,co as m,jt as h,lo as g,lr as _,mn as ee,nn as v,pn as y,pr as b,sa as x,xa as S,xr as te}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as C}from"./dist-DKq6-tu0.js";import{t as ne}from"./GPUComputationRenderer-CF6dX8v5.js";import{a as re,i as ie,n as ae,r as oe,t as se}from"./GUIHelper-BEGkF_Fq.js";import{t as ce}from"./AnimationCameraControls-DVq7QHF1.js";import{t as w}from"./AnimationInputListeners-De6hKk6V.js";import{n as le,r as ue,s as de}from"./VisualizationApp-CO92nW_H.js";var T=class{constructor(T){let fe=_.radToDeg,pe=_.degToRad,me=(e,t,n)=>`#`+new c().setRGB(e,t,n).getHexString(),E=new g(0,.89,0),he={...((e,t,n)=>({distance:Math.hypot(e,t-E.y,n),elevation:fe(Math.atan2(t-E.y,Math.hypot(e,n))),azimuth:fe(Math.atan2(e,n))}))(2.2,4.8,4.2),shiftX:0,shiftY:0},D={hue:0,saturation:0,lightness:0,size:1,exposure:1.05,...he,offset:.009,thickness:.1,mosaic:.64,particleRGB:[.45,.025,.035],gain:1,mixBase:0,mixSpread:0,ambient:.48,key:1.05,rim:.38,highlightRGB:[.035,.018,.015],translucency:.18};function ge(){return{...D,particleRGB:[...D.particleRGB],highlightRGB:[...D.highlightRGB],particleColor:me(...D.particleRGB),highlightColor:me(...D.highlightRGB)}}let O=ge(),k={gravity:1.65,flow:.55,vortex:.85,hoverRadius:.32,kick:1.55,dissolveTime:4.5,growTime:3.4,holdTime:7,burstTime:3.6},A=this.renderer=new C({canvas:T,alpha:!0,antialias:!0});A.toneMapping=4,A.toneMappingExposure=O.exposure;let j=this.scene=new x,_e=document.createElement(`canvas`);_e.width=_e.height=256;let ve=_e.getContext(`2d`),ye=null;if(ve){ve.scale(133.12,148.48);let e=.42/.58,t=ve.createRadialGradient(1,e,0,1,e,Math.SQRT2);t.addColorStop(0,`#2a1421`),t.addColorStop(.54,`#100d16`),t.addColorStop(.88,`#07070c`),ve.fillStyle=t,ve.fillRect(0,0,1/.52,1/.58),ye=new i(_e),ye.colorSpace=d,j.background=ye}let M=this.camera=new s(37,1,.1,50);M.position.set(2.2,4.8,4.2);let N=this.controls=new ce(M,A.domElement);N.target.copy(E),N.enableDamping=!0,N.enablePan=!0,N.minDistance=4.4,N.maxDistance=12,N.update(),j.add(new f(16774377,3748653,1.15));function be(e,t,n,r,i){let a=new h(e,t);a.position.set(n,r,i),j.add(a)}be(16774376,2.5,3,5,3),be(16772836,1.4,-3,2,-4),be(15331327,.55,-4,0,3);let xe=new g(0,.8,0),Se=[],Ce=[],P=Math.PI*2,we=7353;function F(){return we=Math.imul(we,1664525)+1013904223>>>0,we/4294967296}function Te(t,n,r,i,a=new e){let s=[],c=[],l=[];for(let e=0;e<=n;e++)for(let a=0;a<=t;a++){let o=2*a/t-1,u=e/n;if(s.push(...r(o,u)),i){let e=i(o,u);c.push(e.r,e.g,e.b)}if(a<t&&e<n){let n=e*(t+1)+a,r=n+t+1;l.push(n,r,n+1,n+1,r,r+1)}}return a.setAttribute(`position`,new o(s,3)),i&&a.setAttribute(`color`,new o(c,3)),a.setIndex(l),a.computeVertexNormals(),a}let Ee=[[7,1.48,.91,.37],[7,1.24,.78,.65],[6,.97,.65,.88],[5,.72,.49,1.02],[4,.48,.34,1.11],[3,.28,.24,1.15]],I={value:0},De={value:0},Oe={value:0},ke={value:0},Ae={value:0},je={value:0},Me={value:new m(1,0)},Ne=`
      uniform float breath, breathPhase, bloomOpening;
      vec3 posePetal(vec3 p, float ring) {
        float radius = length(p.xz);
        // Ring 0 is outermost. Give the inner petals a head start.
        float start = 0.58 * (1.0 - ring);
        float unfolding = smoothstep(start, start + 0.42, bloomOpening);
        float fold = 1.0 - unfolding;
        float upperPetal = smoothstep(0.08, 0.9, radius);
        p.xz *= 1.0 - fold * mix(0.72, 0.43, ring) * upperPetal;
        p.y += fold * upperPetal * mix(0.34, 0.14, ring);
        float tip = smoothstep(0.12, 1.55, radius);
        float ripple = 0.7 + 0.3 * sin(breathPhase - radius * 2.6);
        float opening = breath * tip * ripple;
        p.xz *= 1.0 + 0.14 * opening;
        p.y -= 0.095 * opening;
        return p;
      }
    `;function Pe(e,t){let n=new c(e<2?5245719:3737617),r=new c(e<2?11871797:9968427),i=new c(e<2?13847120:12398654);for(let e of[n,r,i]){let n=e.getHSL({},d);e.setHSL(n.h+O.hue/360+(t[0]-.5)*.012,_.clamp(n.s+O.saturation+(t[1]-.5)*.06,0,1),_.clamp(n.l+O.lightness+(t[2]-.5)*.045,0,1),d)}return{base:n,mid:r,edge:i}}function Fe(e,t,n,r,i,a){let o=_.smoothstep(a,0,.65),s=_.smoothstep(a,.65,1)*.75+_.smoothstep(Math.abs(i),.7,1)*a*.25;return e.copy(t).lerp(n,o).lerp(r,s).multiplyScalar(1+.025*Math.sin(i*95+5*a)*a)}let Ie={value:O.translucency},Le=Ee.length-1;for(let[e,[t,n,r,i]]of Ee.entries())for(let a=0;a<t;a++){let o=a*P/t+e*1.31+(F()-.5)*.23,s=F()*P,l=n*(.91+F()*.17),u=.14+F()*.12,d=[F(),F(),F()],{base:f,mid:p,edge:m}=Pe(e,d),h=Te(32,36,(t,n)=>{let a=n**5,c=.035+.94*Math.sin(Math.PI*n*.86)**.88,d=.075+l*n**1.12+.085*t*t*n+a*u*Math.cos(t*1.6),f=t*r*c,p=xe.y+i*Math.sin(n*1.65)+t*t*n*(.22+e*.014)-a*(e<2?.25:.1)*(1-t*t)+a*.043*Math.sin(t*8+s)+.055*t*n*Math.sin(s),m=o+.19*n+t*.12*n;return[Math.cos(m)*d-Math.sin(m)*f,p,Math.sin(m)*d+Math.cos(m)*f]},(e,t)=>Fe(new c,f,p,m,e,t));h.userData.rosePalette={layer:e,r:d};let g=new te({side:2,vertexColors:!0,roughness:.83,sheen:.35,sheenColor:8416101,sheenRoughness:.92,clearcoat:0});g.onBeforeCompile=t=>{t.uniforms.petalTransmission=Ie,t.uniforms.erosion=I,t.uniforms.mosaic=De,t.uniforms.breath=Oe,t.uniforms.breathPhase=ke,t.uniforms.bloomOpening=Ae,t.uniforms.petalRing={value:e/Le},t.vertexShader=Ne+`uniform float petalRing;
varying vec3 rosePoint;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
rosePoint = position;
transformed = posePetal(position, petalRing);`),t.fragmentShader=`varying vec3 rosePoint; uniform float erosion, mosaic, petalTransmission;
`+t.fragmentShader.replace(`#include <alphatest_fragment>`,`#include <alphatest_fragment>
            float grain = fract(sin(dot(floor(rosePoint*115.0),vec3(12.9898,78.233,41.73)))*43758.5453);
            float edgeOrder = clamp(length(rosePoint.xz)*0.44 + grain*0.29,0.0,0.98);
            if (max(erosion,mosaic) > 1.0-edgeOrder) discard;`).replace(`#include <opaque_fragment>`,`
            outgoingLight += diffuseColor.rgb * petalTransmission * pow(1.0-abs(dot(normalize(normal),normalize(vViewPosition))),2.0);
            #include <opaque_fragment>`)};let _=new b(h,g);Se.push(_),j.add(_)}let Re=new v;j.add(Re);function ze(e,t,n){let i=new r(e.map(e=>new g(...e)));Re.add(new b(new a(i,36,t,9),new u({color:n,roughness:.74})))}ze([[.18,-2.44,.04],[.07,-1.54,-.03],[-.18,-.4,.11],[0,.88,0]],.049,3688745);let Be=new u({side:2,vertexColors:!0,roughness:.7});for(let[e,t,n]of[[-.47,.23,1.02],[-.95,2.95,1.19],[-1.41,5.1,.82],[.55,2.1,.48],[.57,4.4,.46],[.58,.1,.45]]){let r=e<0?-.1:0,i=(i,a)=>{let o=i*n*.25*Math.sin(Math.PI*a)**.9*(1+.065*Math.cos(72*a)),s=n*a;return[r+Math.cos(t)*s-Math.sin(t)*o,e+n*(.45*a-.22*a*a)-.14*Math.abs(i)*Math.sin(Math.PI*a),.06+Math.sin(t)*s+Math.cos(t)*o]},a=new b(Te(18,38,i,(e,t)=>new c(2308384).lerp(new c(5858874),.22+.28*t+.22*(1-Math.abs(e)))),Be);Re.add(a);let o=Array.from({length:8},(e,t)=>i(0,t/7));o.forEach(e=>e[1]+=.009),ze(o,.009*n,6581058)}let L=new g,Ve=L.clone(),He=L.clone(),Ue=L.clone(),We=L.clone(),Ge=0;for(let e of Se){let t=e.geometry,n=t.attributes.position,r=t.index.array;for(let e=0;e<r.length;e+=3)L.fromBufferAttribute(n,r[e]),Ve.fromBufferAttribute(n,r[e+1]),He.fromBufferAttribute(n,r[e+2]),Ge+=Ue.subVectors(Ve,L).cross(We.subVectors(He,L)).length()*.5,Ce.push({g:t,k:e,area:Ge})}function Ke(){let e=F()*Ge,t=0,n=Ce.length-1;for(;t<n;){let r=t+n>>1;Ce[r].area<e?t=r+1:n=r}let{g:r,k:i}=Ce[t],a=r.index.array.subarray(i,i+3),o=Math.sqrt(F()),s=F(),c=[1-o,o*(1-s),o*s],l=new g,u=l.clone(),d=l.clone();for(let e=0;e<3;e++)l.addScaledVector(L.fromBufferAttribute(r.attributes.position,a[e]),c[e]),u.addScaledVector(L.fromBufferAttribute(r.attributes.normal,a[e]),c[e]),d.addScaledVector(L.fromBufferAttribute(r.attributes.color,a[e]),c[e]);return u.normalize(),u.y<0&&u.negate(),{p:l,n:u,c:d,g:r,ids:a,weights:c,depthFactor:F()**4}}let qe=`
    uniform sampler2D homeTex, normalTex;
    uniform vec3 pointer, center;
    uniform vec2 beatDirection;
    uniform float beatShedding;
    uniform float dt, time, mode, elapsed, erosion, gravity, flow, vortex, radius, kick;
    ${Ne}
    void onBody(inout vec4 p,inout vec4 v,vec3 home){
      v.xyz=mix(v.xyz,(home-p.xyz)*9.0,1.0-exp(-dt*12.0));
      p.xyz+=v.xyz*dt;
    }
    void shed(inout vec4 p,inout vec4 v,vec3 n,vec3 radial,float seed,float strength){
      p.w=1.0;
      v=vec4(v.xyz*.68+strength*(n*(.24+.47*seed)+radial*(.48+seed)),0.0);
    }
    void dissolve(inout vec4 p,inout vec4 v,vec3 n,float seed){
      p.w=2.0;
      v=vec4(v.xyz*.5+n*(.04+.13*seed),0.0);
    }
    void flying(inout vec4 p,inout vec4 v,float seed){
      vec3 r=p.xyz-center;
      vec3 swirl=vec3(-r.z,0.,r.x)*vortex/(.55+dot(r.xz,r.xz));
      vec3 wave=sin(p.zxy*2.7+vec3(1.,3.,5.)+time*.65+seed)*flow;
      if(p.w==2.0){
        v.xyz=mix(v.xyz,swirl*.82+wave*.64+vec3(0.,.28,0.),1.-exp(-dt*3.2));
      }else{
        v.xyz+=(swirl+wave+vec3(0.,-gravity,0.))*dt;
        v.xyz*=exp(-dt*(.52+seed*.4));
      }
      p.xyz+=v.xyz*dt;
      v.w+=dt;
      if(p.w==1.0 && p.y < -2.52){
        p.y=-2.52;
        v.xyz=vec3(v.x*.68,abs(v.y)*.21,v.z*.68);
      }
    }
    void main(){
      vec2 uv=gl_FragCoord.xy/resolution;
      vec4 p=texture2D(texturePosition,uv);
      vec4 v=texture2D(textureVelocity,uv);
      vec4 h=texture2D(homeTex,uv);
      vec4 anchorSurface=texture2D(normalTex,uv);
      vec3 n=anchorSurface.xyz;
      float order=1.-clamp(length(h.xz)*.44+h.w*.29,0.,.98);
      vec3 radial=normalize(vec3(h.x,.12,h.z));
      if(mode==3. && elapsed>order*.88){
        p.w=0.;
        v.w=0.;
      }
      if(p.w==0.){
        vec3 home=posePetal(h.xyz,anchorSurface.w);
        onBody(p,v,home);
        if(mode==2. && erosion>order){
          dissolve(p,v,n,h.w);
        }else if(mode==1. && erosion>order){
          shed(p,v,n,radial,h.w,kick);
        }else if(mode==0. && distance(pointer,h.xyz)<radius && h.w>.32){
          shed(p,v,n,radial,h.w,.52);
        }else if(mode==0. && beatShedding>0. && length(h.xz)>.78 &&
                 dot(normalize(h.xz),beatDirection)>.88 && h.w>.94-.16*beatShedding){
          shed(p,v,n,radial,h.w,.42+.46*beatShedding);
        }
      }else{
        if(mode==2. && p.w==1. && erosion>order) dissolve(p,v,n,h.w);
        if(mode==0. && v.w>1.55+h.w){
          p.w=0.;v.w=0.;
          onBody(p,v,posePetal(h.xyz,anchorSurface.w));
        }else{
          flying(p,v,h.w);
        }
      }
      #ifdef POSITION_PASS
      gl_FragColor=p;
      #else
      gl_FragColor=v;
      #endif
    }`,R=null,Je=new g(100,100,100);function Ye(e){if(!A.extensions.has(`EXT_color_buffer_float`))throw Error(`浮点计算不可用`);let t=new ne(e,128,A),r=t.createTexture(),i=t.createTexture(),a=t.createTexture(),o=t.createTexture(),s=e*128,c=new Float32Array(s*2),l=new Float32Array(s*3),u=new Float32Array(s*3),d=new Float32Array(s*3),f=new Float32Array(s),m=Array(s),h=new Uint32Array(s*3),_=new Float32Array(s*3);we=5073;for(let t=0;t<s;t++){let{p:n,n:i,c:s,g:p,ids:g,weights:ee,depthFactor:v}=Ke(),y=t*4,b=F();d.set([n.x,n.y,n.z],t*3),f[t]=v,m[t]=p,h.set(g,t*3),_.set(ee,t*3),n.addScaledVector(i,O.offset+v*O.thickness),a.image.data.set([n.x,n.y,n.z,b],y),o.image.data.set([i.x,i.y,i.z,p.userData.rosePalette.layer/Le],y);let x=F()*P,S=.4+F()*2.45;r.image.data.set([Math.cos(x)*S,n.y+(F()-.65)*3.8,Math.sin(x)*S,2],y),c.set([(t%e+.5)/e,(Math.floor(t/e)+.5)/128],t*2),l.set([s.x,s.y,s.z],t*3),u.set([i.x,i.y,i.z],t*3)}let v=t.addVariable(`texturePosition`,`#define POSITION_PASS
`+qe,r),x=t.addVariable(`textureVelocity`,qe,i),S={homeTex:{value:a},normalTex:{value:o},dt:{value:0},time:{value:0},mode:{value:3},elapsed:{value:0},erosion:I,breath:Oe,breathPhase:ke,bloomOpening:Ae,beatShedding:je,beatDirection:Me,center:{value:xe},pointer:{value:Je},gravity:{value:k.gravity},flow:{value:k.flow},vortex:{value:k.vortex},radius:{value:k.hoverRadius},kick:{value:k.kick}};for(let e of[v,x])t.setVariableDependencies(e,[v,x]),Object.assign(e.material.uniforms,S);let te=A.getRenderTarget();try{let e=t.init();if(e)throw Error(e);let n=A.getContext();if(A.setRenderTarget(t.getCurrentRenderTarget(v)),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error(`浮点帧缓冲不可用`)}catch(e){throw t.dispose(),a.dispose(),o.dispose(),e}finally{A.setRenderTarget(te)}let C=Te(4,4,(e,t)=>[e*Math.sin(Math.PI*t)**.75*.52,t-.5,.24*e*e*Math.sin(Math.PI*t)+.23*t*t],null,new ee);C.setAttribute(`lookup`,new y(c,2)),C.setAttribute(`tint`,new y(l,3).setUsage(n)),C.setAttribute(`anchorNormal`,new y(u,3)),C.instanceCount=s;let re=new p({uniforms:{pos:{value:null},vel:{value:null},time:S.time,pieceSize:{value:(e===256?.046:.074)*O.size},particleTint:{value:new g(...O.particleRGB)},tintGain:{value:O.gain},mixBase:{value:O.mixBase},mixSpread:{value:O.mixSpread},ambientLight:{value:O.ambient},keyLight:{value:O.key},rimLight:{value:O.rim},highlightTint:{value:new g(...O.highlightRGB)},translucency:{value:O.translucency}},vertexShader:`
          attribute vec2 lookup; attribute vec3 tint, anchorNormal;
          uniform sampler2D pos,vel; uniform float time,pieceSize;
          uniform vec3 particleTint; uniform float tintGain,mixBase,mixSpread;
          varying vec3 hue, litNormal; varying float life, grain;
          void main(){
            vec4 p=texture2D(pos,lookup);
            float age=texture2D(vel,lookup).w;
            float seed=fract(sin(dot(lookup,vec2(39.3,47.8)))*14543.);
            float loose=step(.5,p.w);
            life=1.-smoothstep(p.w>1.5?2.0:1.3,p.w>1.5?4.6:3.5,age)*loose;
            vec3 n=normalize(anchorNormal+loose*.85*sin(time*(1.5+seed*3.)+seed*35.+vec3(0.,2.,4.)));
            vec3 ref=abs(n.y)>.94?vec3(1.,0.,0.):vec3(0.,1.,0.);
            vec3 x=normalize(cross(ref,n)), y=cross(n,x);
            float spin=seed*6.28+age*(seed-.5)*11.;
            vec3 right=x*cos(spin)+y*sin(spin);
            mat3 frame=mat3(right,cross(n,right),n);
            float size=pieceSize*(.48+seed)*mix(.92,1.42,loose)*sqrt(life);
            hue=mix(tint*tintGain,particleTint,clamp(mixBase+seed*mixSpread,0.,1.));
            grain=seed;
            litNormal=normalize(frame*normal);
            gl_Position=projectionMatrix*modelViewMatrix*vec4(p.xyz+frame*position*size,1.);
          }`,fragmentShader:`
          varying vec3 hue,litNormal; varying float life,grain;
          uniform float ambientLight,keyLight,rimLight,translucency; uniform vec3 highlightTint;
          void main(){
            if(life<.015)discard;
            vec3 n=normalize(litNormal)*(gl_FrontFacing?1.:-1.);
            float key=max(0.,dot(n,normalize(vec3(3.,5.,3.))));
            float rim=max(0.,dot(n,normalize(vec3(-3.,2.,-4.))));
            gl_FragColor=vec4(hue*(ambientLight+keyLight*key+rimLight*rim+translucency*max(0.,dot(-n,normalize(vec3(-3.,2.,-4.)))))+highlightTint*pow(key,8.)*grain,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,side:2}),ie=new b(C,re);return ie.frustumCulled=!1,j.add(ie),{count:s,uniforms:S,material:re,gpu:t,position:v,velocity:x,home:a,geometry:C,basePositions:d,depthFactors:f,normals:u,sampleGeometry:m,sampleIds:h,sampleWeights:_,baseSize:e===256?.046:.074,dispose(){j.remove(ie),C.dispose(),re.dispose(),t.dispose(),a.dispose(),o.dispose()}}}let z=3,B=0,Xe=0,Ze=!1,Qe=!1,V=0,$e=[`盛放`,`脱落爆发`,`柔和溶解`,`重新生长`];function et(){U.status=R?$e[z]+` · `+R.count.toLocaleString(`zh-CN`)+` GPU 粒子`:Qe?`GPU 粒子不可用 · 已保留三维模型`:`仅模型 · `+$e[z]}let H={enabled:!0,threshold:.32,burstThreshold:.55,rest:3,growSeconds:6.5,tempoFollow:!0,pace:1},U={status:``,auto:!0,quality:`high`,burst:()=>q(1),fade:()=>q(2),grow:()=>q(3)},W=null,tt=1,nt=1,G=!1,rt=0,it=null,at=null,ot=null,st=null,K=(e,t,n)=>Math.max(t,Math.min(n,e));function ct(e){return e===1?k.burstTime:e===2?k.dissolveTime:e===3?k.growTime:k.holdTime}function lt(e,t,n){let r=ct(e),i=e===3?H.growSeconds:r*(1.15-.2*n)/H.pace,a=t?.periodMediaSec/(W?.playback?.playbackRate||1);e!==3&&H.tempoFollow&&t?.confidence>=.65&&Number.isFinite(a)&&a>=.25&&a<=1.2&&(i=Math.max(2,Math.round(i/a/2)*2)*a),i=e===3?K(i,5,12):K(i,r*.9,r*1.5),q(e,i)}let ut=-1/0,dt=0;function ft(e,t,n){je.value=0;let r=W?.playback,i=W?.isPlaying===!0,a=H.enabled&&i&&!r?.seeking&&W.analysis?.status===`fresh`&&W.drives,o=e=>a&&Number.isFinite(W.drives[e])?W.drives[e]:0,s=K(o(`energy`),0,1),c=a?W.audioEyes?.live:null,l=a?W.rhythm:null,u=W?.audioEyes?.input===`loopback`?W.audioEyes.timeSec:r?.currentTime,d=W?.audioEyes?.input===`loopback`?W.audioEyes.sessionId:W?.currentTrack,f=n*(r?.playbackRate||1),p=r?.seeking||d!==it||Number.isFinite(u)&&Number.isFinite(at)&&(u<at||u-at>f+.5);p&&(rt=0,ot=null,st=null,ut=-1/0,G&&(I.value=1,q(3,k.growTime))),it=d,at=u;let m=c?.impacts?.bass?.eventTimeSec,h=c?.onsetTimeSec,g=e=>Number.isFinite(e)&&Number.isFinite(u)&&u-e>=-.05&&u-e<=.25,ee=!p&&g(m)&&m!==ot,v=!p&&g(h)&&h!==st;g(m)&&(ot=m),g(h)&&(st=h);let y=o(`bassImpulse`),b=o(`transient`);if(H.enabled&&i&&(z===1||z===2)&&B>=ct(z))lt(3,l,s);else if(H.enabled&&i&&z===0){let e=H.rest*(1.2-.35*s);if(a&&B>=e){let t=(ee||v)&&Math.max(y,b)>=.18&&s>=H.burstThreshold,n=o(`energyTrend`)<-.08&&s>=.18,r=t||n?1:s>=H.threshold?2:0;r===rt&&B>=e+2&&s>=H.threshold&&(r=r===1?2:1),r&&(rt=r,lt(r,l,s))}}let x=1;G&&a&&z===2?x=.75+.6*s:G&&z===3&&H.tempoFollow&&l?.confidence>=.65&&Number.isFinite(l.beatPhase)&&(x=1.05+.3*Math.cos(P*l.beatPhase)),nt=_.lerp(nt,x,1-Math.exp(-e*9));let S=c?.dynamics,te=K(S?.normalizedBands.bass??o(`bass`),0,1),C=K(S?.normalizedRms??s,0,1),ne=z===0&&a?.72*te+.28*C:0;return ke.value=(ke.value+e*(2.1+2.2*te))%P,Oe.value=_.lerp(Oe.value,ne,1-Math.exp(-e*9)),z===0&&R&&ee&&t-ut>=.24&&(ut=t,dt=(dt+2.399963)%P,Me.value.set(Math.cos(dt),Math.sin(dt)),je.value=K(Math.max(y,c.impacts.bass.strength),.2,1)),H.enabled&&i}function q(e,t=null){z=e,B=0,nt=1,G=t!==null,tt=G?ct(e)/t:1,et()}function pt(){let{width:e,height:t}=ue(T);A.setPixelRatio(le(T,mt)),A.setSize(e,t,!1),M.aspect=e/Math.max(1,t),M.fov=M.aspect<.8?52:37,Dt()}let mt=()=>Math.min(window.devicePixelRatio||1,U.quality===`high`?1.55:1);function ht(){if(!Ze){if(R?.dispose(),R=null,Qe=!1,U.quality!==`mesh`)try{R=Ye(U.quality===`high`?256:64)}catch(e){console.warn(e),Qe=!0,U.quality=`mesh`}V=0,I.value=1,q(3),pt()}}let gt=new AbortController,{signal:J}=gt;window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||e.target?.closest?.(`select,input,textarea,button,[contenteditable],.lil-gui`)||(e.key.toLowerCase()===`d`&&q(2),e.key.toLowerCase()===`r`&&q(3))},{signal:J});let _t=new t,vt=new m,Y=null,yt=!1;function bt(){yt=!1,Y=null}let xt=de(e=>{e||bt()});w(T,`pointerdown`,e=>{Y=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null,yt=!1},{signal:J}),w(T,`pointerup`,e=>{e.button===0&&Y?.id===e.pointerId&&Math.hypot(e.clientX-Y.x,e.clientY-Y.y)<6&&q(1),Y=null},{signal:J}),w(T,`pointerleave`,bt,{signal:J}),w(T,`pointercancel`,bt,{signal:J}),w(T,`pointermove`,e=>{Y?.id===e.pointerId&&Math.hypot(e.clientX-Y.x,e.clientY-Y.y)>=6&&(Y=null),yt=!e.buttons&&e.pointerType===`mouse`;let t=T.getBoundingClientRect();vt.set((e.clientX-t.left)/Math.max(1,t.width)*2-1,1-(e.clientY-t.top)/Math.max(1,t.height)*2)},{signal:J}),T.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Ze=!0,U.status=`图形设备暂时中断，正在等待恢复…`},{signal:J}),T.addEventListener(`webglcontextrestored`,()=>{Ze=!1,ht()},{signal:J});function St(){let e=new c;for(let t of Se){let n=t.geometry,r=n.attributes.color,{layer:i,r:a}=n.userData.rosePalette,{base:o,mid:s,edge:c}=Pe(i,a);for(let t=0;t<=36;t++)for(let n=0;n<=32;n++)Fe(e,o,s,c,2*n/32-1,t/36),r.setXYZ(t*33+n,e.r,e.g,e.b);r.needsUpdate=!0}if(!R)return;let{count:t,geometry:n,sampleGeometry:r,sampleIds:i,sampleWeights:a}=R,o=n.attributes.tint;for(let e=0;e<t;e++){let t=r[e].attributes.color,n=e*3,s=0,c=0,l=0;for(let e=0;e<3;e++){let r=i[n+e],o=a[n+e];s+=t.getX(r)*o,c+=t.getY(r)*o,l+=t.getZ(r)*o}o.setXYZ(e,s,c,l)}o.needsUpdate=!0}function Ct(){if(!R)return;let{count:e,home:t,basePositions:n,depthFactors:r,normals:i}=R,a=t.image.data;for(let t=0;t<e;t++){let e=O.offset+O.thickness*r[t],o=t*3;for(let r=0;r<3;r++)a[t*4+r]=n[o+r]+i[o+r]*e}t.needsUpdate=!0}function X(){if(A.toneMappingExposure=O.exposure,Ie.value=O.translucency,!R)return;let e=R.material.uniforms;e.pieceSize.value=R.baseSize*O.size,e.particleTint.value.set(...O.particleRGB),e.highlightTint.value.set(...O.highlightRGB),e.tintGain.value=O.gain,e.mixBase.value=O.mixBase,e.mixSpread.value=O.mixSpread,e.translucency.value=O.translucency,e.ambientLight.value=O.ambient,e.keyLight.value=O.key,e.rimLight.value=O.rim}let wt=!1,Tt=[],Z=null,Q=null,$=null,Et=null;function Dt(){let e=M.aspect;M.setViewOffset(e,1,-O.shiftX*e/100,-O.shiftY/100,e,1)}let Ot=new g,kt=new l;function At(){wt=!0;let e=N.enableDamping;N.enableDamping=!1,N.update();let t=new S(O.distance,pe(90-O.elevation),pe(O.azimuth));N.target.copy(E),Dt(),M.position.setFromSpherical(t).add(N.target),N.update(),N.enableDamping=e,wt=!1}this.resetGuiCamera=()=>{Object.assign(O,he),At(),Tt.forEach(e=>e.updateDisplay())},N.addEventListener(`change`,()=>{if(!wt){if(O.distance=N.getDistance(),O.elevation=90-fe(N.getPolarAngle()),O.azimuth=fe(N.getAzimuthalAngle()),!N.target.equals(E)){Ot.subVectors(N.target,E),M.position.sub(Ot),N.target.copy(E),Ot.applyQuaternion(kt.copy(M.quaternion).invert());let e=2*O.distance*Math.tan(pe(M.fov/2));O.shiftX=_.clamp(O.shiftX-100*Ot.x/(e*M.aspect),-50,50),O.shiftY=_.clamp(O.shiftY+100*Ot.y/e,-50,50),Dt()}Tt.forEach(e=>e.updateDisplay())}});function jt(){H.enabled=!1,U.auto=!1,q(3)}function Mt(){Q=oe(`AnimationSpace9-gui-container`),Et=se(Q.id),$=ie(`AnimationSpace9-settings-button`),$.setAttribute(`aria-label`,`粒子玫瑰设置`),$.setAttribute(`aria-controls`,Q.id),document.body.append(Q,$),Z=new re({title:`9.粒子玫瑰`,container:Q,width:310}),this.gui=Z;let e=e=>{Z.show(e),$.setAttribute(`aria-expanded`,String(e))};$.addEventListener(`click`,()=>e($.getAttribute(`aria-expanded`)!==`true`),{signal:J}),e(!1);let t={保持盛放:jt},n=Z.addFolder(`动画与渲染`),r=n.add(U,`status`).name(`当前状态`).listen().disable();r.save=()=>void 0,r.load=()=>r,n.add(U,`burst`).name(`脱落爆发`),n.add(U,`fade`).name(`溶解 · D`),n.add(U,`grow`).name(`重新生长 · R`),n.add(U,`auto`).name(`自动演绎`).listen().onChange(e=>{e&&z===0&&(B=0)}),n.add(U,`quality`,{标准:`high`,轻量:`low`,仅模型:`mesh`}).name(`渲染质量`).listen().onChange(ht),n.add(Re,`visible`).name(`显示枝叶`),n.add(t,`保持盛放`);let i=Z.addFolder(`音乐自动演绎`);i.add(H,`enabled`).name(`音乐驱动`).listen(),i.add(H,`threshold`,.1,.95,.01).name(`溶解触发能量`),i.add(H,`burstThreshold`,.1,1,.01).name(`爆发触发能量`),i.add(H,`rest`,.5,10,.1).name(`盛放间隔（秒）`),i.add(H,`growSeconds`,5,12,.1).name(`重生时长（秒）`),i.add(H,`tempoFollow`).name(`可靠节拍对齐`),i.add(H,`pace`,.75,1.3,.01).name(`演绎速度`),i.open();let a=Z.addFolder(`01 · 花瓣颜色`);a.add(O,`hue`,-180,180,1).name(`色相偏移 (°)`).onChange(St),a.add(O,`saturation`,-.6,.6,.01).name(`饱和度偏移`).onChange(St),a.add(O,`lightness`,-.4,.4,.01).name(`亮度偏移`).onChange(St);let o=Z.addFolder(`02 · 粒子结构`);o.add(O,`thickness`,0,.35,.005).name(`空间厚度`).onChange(Ct),o.add(O,`offset`,0,.05,.001).name(`表面偏移`).onChange(Ct),o.add(O,`size`,.35,2,.01).name(`粒子大小倍率`).onChange(X),o.add(O,`mosaic`,0,.95,.01).name(`实体镂空阈值`);let s=Z.addFolder(`03 · 粒子颜色`);function l(e,t){let n=new c(t);O[e]=[n.r,n.g,n.b],X()}let u=!1;this.beginGuiPreferencesLoad=()=>{u=!0},this.endGuiPreferencesLoad=()=>{u=!1},s.addColor(O,`particleColor`).name(`粒子混合色`).onChange(e=>{!u&&O.mixBase===0&&O.mixSpread===0&&(O.mixBase=1,d.updateDisplay()),l(`particleRGB`,e)}),s.add(O,`gain`,0,3,.01).name(`花瓣色增益`).onChange(X);let d=s.add(O,`mixBase`,0,1,.01).name(`混色基础比例`).onChange(X);s.add(O,`mixSpread`,0,1,.01).name(`混色随机跨度`).onChange(X);let f=Z.addFolder(`04 · 粒子光照`);f.add(O,`ambient`,0,2,.01).name(`基础亮度`).onChange(X),f.add(O,`key`,0,3,.01).name(`主光权重`).onChange(X),f.add(O,`rim`,0,3,.01).name(`轮廓光权重`).onChange(X),f.addColor(O,`highlightColor`).name(`高光颜色`).onChange(e=>l(`highlightRGB`,e)),f.add(O,`translucency`,0,.6,.01).name(`花瓣柔和透光`).onChange(X),f.add(O,`exposure`,.3,2.5,.01).name(`全局曝光`).onChange(X);let p=Z.addFolder(`05 · 摄像机`);for(let[e,t,n,r,i]of[[`distance`,`观察距离`,4.4,12,.01],[`elevation`,`俯视角度 (°)`,-89.99,89.99,.01],[`azimuth`,`水平角度 (°)`,-180,180,.01],[`shiftX`,`画面水平偏移 (%)`,-50,50,.01],[`shiftY`,`画面垂直偏移 (%)`,-50,50,.01]])Tt.push(p.add(O,e,n,r,i).name(t).onChange(At));for(let e of[n,a,o,s,f,p])e.open();Z.open()}let Nt=!1,Pt=null,Ft=0,It=0;this.onWindowResize=()=>{Nt||pt()},this.updateWithAudioData=e=>{W=e},this.dispose=()=>{if(Nt)return;Nt=!0,gt.abort(),xt(),N.dispose(),ae($,Q,Z),Et?.remove(),R?.dispose(),R=null;let e=new Set,t=new Set;j.traverse(n=>{n.geometry&&e.add(n.geometry);for(let e of[].concat(n.material??[]))t.add(e)});for(let t of e)t.dispose();for(let e of t)e.dispose();ye?.dispose(),j.clear(),A.dispose(),W=null},this.render=()=>{if(Nt)return;let e=performance.now(),t=Pt===null?0:Math.max(0,(e-Pt)/1e3);if(Pt=e,Ze||document.hidden)return;let n=Math.min(t,.033);if(Ft+=n,It+=n,N.update(),(It>.044||!yt)&&(It=0,Je.set(100,100,100),yt&&z===0&&R)){_t.setFromCamera(vt,M);let e=_t.intersectObjects(Se,!1)[0];e&&Je.copy(e.point)}z===3&&B>k.growTime&&q(0);let r=ft(n,Ft,t);!r&&U.auto&&(!H.enabled||!W?.currentTrack)&&z===0&&B>k.holdTime&&q(++Xe%2?1:2),!r&&(U.auto||G)&&(z===1&&B>k.burstTime||z===2&&B>k.dissolveTime)&&q(3);let i=n*tt*nt;B+=i;let a=.34*k.growTime;Ae.value=z===3?K((B-a)/(k.growTime-a),0,1):1;let o=+(z===1||z===2),s=z===1?4.7:z===2?1:z===3?1.05:4;if(I.value=_.lerp(I.value,o,1-Math.exp(-s*i)),z===2&&B>3.8&&(I.value=1),z===3&&B<.58&&(I.value=Math.max(I.value,.79)),R){let{uniforms:e,material:t,gpu:r,position:a,velocity:o}=R;e.dt.value=z===1?i:n,e.time.value=Ft,e.mode.value=z,e.elapsed.value=B,r.compute(),t.uniforms.pos.value=r.getCurrentRenderTarget(a).texture,t.uniforms.vel.value=r.getCurrentRenderTarget(o).texture}De.value=R?O.mosaic:0,A.render(j,M),U.quality===`high`&&Ft>2&&t<.25&&(V=t>.038?V+t:Math.max(0,V-t*.6),V>3&&(U.quality=`low`,ht()))};try{ht(),Mt.call(this)}catch(e){throw this.dispose(),e}}};export{T as default};