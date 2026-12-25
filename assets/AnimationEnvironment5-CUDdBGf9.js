import{B as e,Bt as t,Ca as n,Fr as r,It as i,K as a,Kt as o,Qr as s,Tr as c,Ur as l,W as u,_o as d,_t as f,aa as p,ca as m,co as h,fr as g,gn as _,io as v,kt as y,lo as b,mr as ee,pn as te,pr as x,sa as ne,uo as S,z as C,zr as re}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as w}from"./dist-DKq6-tu0.js";import{n as T,r as ie}from"./VisualizationApp-CO92nW_H.js";var E=class{constructor(e){this.canvas=e,this.scenes=[],this.targets=[],this.textures=new Set;try{this.renderer=new w({canvas:e,antialias:!1,alpha:!0,powerPreference:`high-performance`}),this.initialize()}catch(e){throw this.dispose(),e}}initialize(){let{canvas:w,renderer:E,textures:ae}=this,oe=()=>{let e=new ne;return this.scenes.push(e),e},se=(e,t,n)=>{let r=new d(e,t,n);return this.targets.push(r),r},D={bass:0,mid:0,high:0},ce=!1,O=0,le=0,ue=0,de=null,fe=null,pe=null,k=!1,A={active:!1,pending:0,readyAt:0},j={active:!1,pending:0,readyAt:0},me={value:new h},he={value:new h},ge={value:0};E.setClearColor(734287,1),E.outputColorSpace=p;let M=oe(),_e=oe(),N=new r,ve=se(1,1,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});ve.depthTexture=new y(1,1,v);let P={value:-.18},ye={value:-.18},F={value:0},be={value:1},xe={value:1},Se={value:new h},Ce=Array.from({length:11},()=>new S),we=Array.from({length:11},()=>new h),Te=Array.from({length:24},()=>new S),Ee=Array.from({length:24},()=>new h),I={value:new b(-3.4,-.6,1)},L=(e,t,n)=>Math.max(t,Math.min(n,e)),R=(e,t,n)=>e+(t-e)*n,z=(e,t,n)=>(n=L((n-e)/(t-e),0,1),n*n*(3-2*n)),De=742582,B=()=>(De=Math.imul(De,1664525)+1013904223>>>0,De/4294967296),V=Math.PI*2,Oe=new b;new b;let ke=new s,Ae=new g,je=new b,Me=new b(0,1,0);new s;let H={x:5.5,z:4,w:30,h:17},U={x:0,z:0,last:-100,dx:0,dz:0};function Ne(e,t){let n=w.getBoundingClientRect();return{x:H.x+((e-n.left)/Math.max(1,n.width)*2-1)*H.w,z:H.z+((t-n.top)/Math.max(1,n.height)*2-1)*H.h}}function Pe(e,t){return[(e-H.x)/(H.w*2)+.5,.5-(t-H.z)/(H.h*2)]}function Fe(){let{width:e,height:t}=ie(w),n=e/t;H.h=n<.8?22.3:18.3,H.w=Math.max(n*H.h,13),n<.8&&(H.h=H.w/n),H.x=n<.8?-5.1:2.7,H.z=n<.8?2.6:2,N.left=-H.w,N.right=H.w,N.top=H.h,N.bottom=-H.h,N.near=.1,N.far=120,N.up.set(0,0,-1),N.position.set(H.x,38,H.z),N.lookAt(H.x,0,H.z),N.updateProjectionMatrix(),N.updateMatrixWorld(),bt();let r=T(w,()=>Math.min(window.devicePixelRatio||1,1.45,Math.sqrt(154e4/(e*t))));E.setPixelRatio(r),E.setSize(e,t,!1),E.getDrawingBufferSize(Se.value),ve.setSize(Se.value.x,Se.value.y)}let Ie={value:null},W=[];function Le(e,t,n=.53,r=.017){let[i,a]=Pe(e,t);i>.014&&i<.986&&a>.014&&a<.986&&W.push(new S(i,a,n,r)),W.length>96&&W.splice(0,W.length-96)}let Re=oe(),ze=new u,Be={state:{value:null},inputList:{value:Array.from({length:10},()=>new S)},invGrid:{value:1/192},metric:{value:1},init:{value:1}},Ve=new m({uniforms:Be,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    float unpackGain(vec2 a){return (dot(floor(a*255.+.5),vec2(256.,1.))-32768.)/32767.;}
    vec2 packGain(float a){float b=floor(clamp(a,-.97,.97)*32767.+32768.5);return vec2(floor(b/256.),mod(b,256.))/255.;}
    
    varying vec2 uv0;
    uniform sampler2D state;uniform vec4 inputList[10];
    uniform float invGrid,metric,init;
    float h(vec2 p){return unpackGain(texture2D(state,p).rg);}
    void main(){
     if(init>.5){vec2 z=packGain(0.);gl_FragColor=vec4(z,z);return;}
     vec4 s=texture2D(state,uv0);float c=unpackGain(s.rg),old=unpackGain(s.ba);
     float lhs=h(uv0-vec2(invGrid,0.))+h(uv0+vec2(invGrid,0.))-2.*c;
     float rhs=h(uv0-vec2(0.,invGrid))+h(uv0+vec2(0.,invGrid))-2.*c;
     float next=c+(c-old)*.965+min(.28,.27/metric)*lhs+min(.28,.27*metric)*rhs;
     for(int i=0;i<10;i++){vec4 a=inputList[i];vec2 p=(uv0-a.xy)*vec2(sqrt(metric),1.);float r=dot(p,p)/(a.w*a.w+1e-7);if(r<6.)next+=a.z*(1.-r)*exp(-r*1.6);}
     vec2 margin=min(uv0,1.-uv0);
     float absorbing=.78+.2198*smoothstep(.004,.064,min(margin.x,margin.y));
     gl_FragColor=vec4(packGain(next*absorbing),packGain(c*absorbing));
    }`}),He=new x(new re(2,2),Ve);He.frustumCulled=!1,Re.add(He);let Ue=()=>se(192,192,{minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1}),We=Ue(),Ge=Ue(),Ke=0;function qe(){Be.init.value=1,Be.state.value=null;for(let e of[We,Ge])E.setRenderTarget(e),E.render(Re,ze);E.setRenderTarget(null),Be.init.value=0,Ie.value=We.texture,Ke=0,W.length=0}function Je(e){for(Ke=Math.min(.051,Ke+e),Be.metric.value=Math.max(.5,Math.min(2.5,H.w/H.h)),W.length;Ke>=1/60;){Ke-=1/60,Be.state.value=We.texture;for(let e=0;e<10;e++)Be.inputList.value[e].copy(W.shift()||Ye);E.setRenderTarget(Ge),E.render(Re,ze),[We,Ge]=[Ge,We]}E.setRenderTarget(null),Ie.value=We.texture}let Ye=new S(-1,-1,0,0),Xe=e=>e-Math.floor(e),Ze=(e,t)=>Xe(Math.sin(e*127.1+t*311.7)*43758.5453);function Qe(e,t){let n=Math.floor(e),r=Math.floor(t),i=z(0,1,Xe(e)),a=z(0,1,Xe(t));return R(R(Ze(n,r),Ze(n+1,r),i),R(Ze(n,r+1),Ze(n+1,r+1),i),a)}let $e=e=>Math.exp(-e*e);function et(e){return-15.7+.024*(e-1)*(e-1)+15.9*$e((e+10.3)/5.1)+13.2*$e((e-15.2)/4.8)+1.05*Math.sin(e*.39)}function tt(e,t){return e-et(t)+.69*Math.sin(t*.93+.34*Math.sin(e*.6))+1.25*(Qe(e*.31,t*.32)-.5)}function nt(e,t){return tt(e,t)-4.4*Math.sin(t*.151+.6)-2.7*Math.sin(e*.184-t*.105)}function rt(e){return 1.1+5.7*Math.cos((e+.3)*.143)+.095*e}function it(e,t){let n=t+.25,r=rt(t),i=Math.abs(n)/10.25,a=(e-r)/(3.46-1.05*z(.24,1,i));return 1-z(.12,1.27,a*a+i**3+.06*(Qe(e*.87,t*.53)-.5))}function at(e,t){let n=tt(e,t),r=nt(e,t),i=(1-z(-15,-5,n))*(1.75+.58*Math.sin(t*.13)+.43*Qe(e*.46,t*.42)),a=1.12*z(-1.3,18,n)+1.14*z(12,31,r),o=8.85*z(17,36,r),s=i+1.77*(1-z(-9.8,-.7,n))-.24-a-o-.36*z(-3.5,6,n)+(.27*Math.sin(e*.25+t*.17)+.3*(Qe(e*.177,t*.16)-.5))*z(0,9,n),c=.094+.1*Math.sin(t*.48)+.07*(Qe(e*.41,t*.48)-.5);return R(s,Math.max(c,s),it(e,t))}function G(e,t){return at(e,t)-P.value}let ot=[[-11.9,6.6,2.55],[-10.1,7.1,1.95],[-8.5,6.2,2.5],[-5.8,6.9,2.32],[-1.6,7.9,2.05],[2.5,7.2,2.13],[6.3,7.4,1.86],[11,7.5,2.57],[13.6,6.7,2.44],[16.3,6.7,2.19],[18.7,8.1,2.12]].map(([e,t,n],r)=>({z:e,x:et(e)-t,r:n,angle:r*1.83,height:2.8+n*.91})),st={value:ot.map(e=>new S(e.x,e.z,e.r,e.angle))};function ct(){let t=[],n=[],r=[],i=[],a=[];for(let e of ot){let o=at(e.x,e.z),s=e.x+.53,c=e.z+.24,l=o+e.height,u=new x(new f(.088,.17,e.height,7),new ee({color:7955272}));u.position.set((e.x+s)/2,o+e.height/2,(e.z+c)/2),u.quaternion.setFromUnitVectors(Me,new b(s-e.x,e.height,c-e.z).normalize()),M.add(u);for(let o=0;o<10;o++){let u=o*2.39996+e.angle,d=e.r*(.73+.22*Math.sin(o*1.55+e.angle)+.14*Math.cos(o*3.1)),f=e.r*(.08+.009*o),p=t.length/3,m=o%3*.16+e.angle*.008;for(let h=0;h<=30;h++){let g=h/30,_=Math.sin(Math.PI*g)*.7-g*g*(.66+.055*o),v=f*Math.sin(g*Math.PI)**.82*(1.29-.51*g);for(let o=0;o<=4;o++){let f=o/2-1,y=Math.sin(g*1.8)*g*.19,b=f*v+y;if(t.push(s+g*d*Math.cos(u)-Math.sin(u)*b,l+_+.11*(1-f*f),c+g*d*Math.sin(u)+Math.cos(u)*b),n.push(g,f),r.push(m),i.push(e.angle,g),h&&o){let e=p+h*5+o;a.push(e,e-5,e-1,e-1,e-5,e-6)}}}}}let s=new e;s.setAttribute(`position`,new o(t,3)),s.setAttribute(`leafUV`,new o(n,2)),s.setAttribute(`tone`,new o(r,1)),s.setAttribute(`wind`,new o(i,2)),s.setIndex(a),M.add(new x(s,new m({side:2,uniforms:{tm:F},vertexShader:`attribute vec2 leafUV,wind;attribute float tone;varying vec2 st;varying float shade;uniform float tm;
     void main(){st=leafUV;shade=tone;vec3 p=position;p.x+=.15*sin(wind.x+tm*1.3-st.x*2.0)*wind.y;
     p.z+=.12*cos(wind.x+tm*1.26-st.x*1.5)*wind.y;p.y+=.12*sin(wind.x+tm*1.48+st.x*2.)*wind.y;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st;varying float shade;void main(){
     float v=abs(st.y),leaf=sin(st.x*115.-v*8.3+shade*6.2)*.5+.5;
     if(v>.11&&leaf<.20+.32*v)discard;
     vec3 c=mix(vec3(.075,.156,.085),vec3(.35,.46,.18),.34+shade*.56+max(0.,-st.y)*.21);
     c*=.80+.20*leaf; c=mix(c,vec3(.43,.45,.21),(1.-smoothstep(.0,.11,v))*.66);
     gl_FragColor=vec4(c,1.);}`})))}let lt=document.createElement(`canvas`);lt.width=lt.height=1024;let K=lt.getContext(`2d`),ut=10.24,dt=(e,t)=>[(e+50)*ut,(t+50)*ut];function ft(e,t,n,r){let[i,a]=dt(e,t);K.strokeStyle=r,K.lineWidth=.9*ut*n*.11;for(let e=0;e<7;e++){let e=n*ut*(.6+B()),t=(B()-.5)*e*.83;K.beginPath(),K.moveTo(i,a),K.quadraticCurveTo(i+t*.17,a-e*.38,i+t,a-e),K.stroke()}}function pt(e,t,n,r){let[i,a]=dt(e,t);K.fillStyle=r,K.beginPath(),K.arc(i,a,n*ut,0,V),K.fill()}for(let e=0;e<83;e++){let t=B()*V,n=Math.sqrt(B())*3.8,r=-11.7+Math.cos(t)*n,i=4.4+Math.sin(t)*n*.65;ft(r,i,.09+B()*.33,e%3?`#34664b91`:`#65814d9c`),e%7==0&&pt(r,i,.12+B()*.14,`#70566776`)}for(let[e,t,n,r]of[[-12,3.7,.29,`star`],[-7.1,8.8,.28,`urchin`],[-11.5,7.3,.16,`shell`],[-9.8,3.3,.19,`shell`],[-8.2,9.7,.21,`star`]]){let[i,a]=dt(e,t),o=r===`star`?10:24,s=n*ut;K.save(),K.translate(i,a),K.rotate(.23),K.fillStyle=r===`star`?`#b55f52d5`:r===`urchin`?`#594764e5`:`#e5cda4e3`,K.beginPath();for(let e=0;e<=o;e++){let t=e/o*V,n=(e%2?.42:1)*s;e?K.lineTo(Math.cos(t)*n,Math.sin(t)*n):K.moveTo(n,0)}K.fill(),K.restore()}let mt=new a(lt);ae.add(mt),mt.flipY=!1,mt.generateMipmaps=!0;let ht=se(768,768,{minFilter:c,magFilter:c,generateMipmaps:!1,depthBuffer:!0});ht.depthTexture=new y(768,768,v),ht.depthTexture.minFilter=ht.depthTexture.magFilter=c;let gt={value:new g},_t={value:ht.depthTexture},vt={value:1},q=new r,yt=oe();function bt(){let e=Math.max(H.w,H.h)*1.12+4.5;q.left=-e,q.right=e,q.bottom=-e,q.top=e,q.near=.1,q.far=95,q.position.set(H.x-17.2,31.3,H.z-12.5),q.lookAt(H.x,-1.3,H.z),q.updateProjectionMatrix(),q.updateMatrixWorld(),gt.value.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse)}function xt(){E.setRenderTarget(ht),E.render(yt,q),E.setRenderTarget(null)}function St(e,t,n,r){let i=new re(e,e,t,t).rotateX(-Math.PI/2),a=new x(i,n);return r.add(a),a}St(160,320,new m({vertexShader:`
    float salt(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise2(vec2 p){vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(salt(a),salt(a+vec2(1,0)),u.x),mix(salt(a+vec2(0,1)),salt(a+1.),u.x),u.y);}
    float exp2c(float x){return exp(-x*x);}
    float coastX(float z){
     return -15.7+.024*(z-1.)*(z-1.)+15.9*exp2c((z+10.3)/5.1)+13.2*exp2c((z-15.2)/4.8)+1.05*sin(z*.39);
    }
    float shore(vec2 p){return p.x-coastX(p.y)+.69*sin(p.y*.93+.34*sin(p.x*.6))+1.25*(noise2(p*vec2(.31,.32))-.5);}
    float bank(vec2 p){return shore(p)-4.4*sin(p.y*.151+.6)-2.7*sin(p.x*.184-p.y*.105);}
    float barX(float z){return 1.1+5.7*cos((z+.3)*.143)+.095*z;}
    float sandBar(vec2 p){
     float end=abs(p.y+.25)/10.25;
     float flank=(p.x-barX(p.y))/(3.46-1.05*smoothstep(.24,1.,end));
     return 1.-smoothstep(.12,1.27,flank*flank+pow(end,3.)+.06*(noise2(p*vec2(.87,.53))-.5));
    }
    float bottom(vec2 p){
     float d=shore(p),b=bank(p);
     float dune=(1.-smoothstep(-15.,-5.,d))*(1.75+.58*sin(p.y*.13)+.43*noise2(p*vec2(.46,.42)));
     float apron=1.12*smoothstep(-1.3,18.,d)+1.14*smoothstep(12.,31.,b);
     float drop=8.85*smoothstep(17.,36.,b);
     float base=dune+1.77*(1.-smoothstep(-9.8,-.7,d))-.24-apron-drop-.36*smoothstep(-3.5,6.,d)
      +(.27*sin(p.x*.25+p.y*.17)+.30*(noise2(p*vec2(.177,.16))-.5))*smoothstep(0.,9.,d);
     float top=.094+.10*sin(p.y*.48)+.07*(noise2(p*vec2(.41,.48))-.5);
     return mix(base,max(top,base),sandBar(p));
    }
    varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;world.y=bottom(world.xz);gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`
    float salt(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise2(vec2 p){vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(salt(a),salt(a+vec2(1,0)),u.x),mix(salt(a+vec2(0,1)),salt(a+1.),u.x),u.y);}
    float exp2c(float x){return exp(-x*x);}
    float coastX(float z){
     return -15.7+.024*(z-1.)*(z-1.)+15.9*exp2c((z+10.3)/5.1)+13.2*exp2c((z-15.2)/4.8)+1.05*sin(z*.39);
    }
    float shore(vec2 p){return p.x-coastX(p.y)+.69*sin(p.y*.93+.34*sin(p.x*.6))+1.25*(noise2(p*vec2(.31,.32))-.5);}
    float bank(vec2 p){return shore(p)-4.4*sin(p.y*.151+.6)-2.7*sin(p.x*.184-p.y*.105);}
    float barX(float z){return 1.1+5.7*cos((z+.3)*.143)+.095*z;}
    float sandBar(vec2 p){
     float end=abs(p.y+.25)/10.25;
     float flank=(p.x-barX(p.y))/(3.46-1.05*smoothstep(.24,1.,end));
     return 1.-smoothstep(.12,1.27,flank*flank+pow(end,3.)+.06*(noise2(p*vec2(.87,.53))-.5));
    }
    float bottom(vec2 p){
     float d=shore(p),b=bank(p);
     float dune=(1.-smoothstep(-15.,-5.,d))*(1.75+.58*sin(p.y*.13)+.43*noise2(p*vec2(.46,.42)));
     float apron=1.12*smoothstep(-1.3,18.,d)+1.14*smoothstep(12.,31.,b);
     float drop=8.85*smoothstep(17.,36.,b);
     float base=dune+1.77*(1.-smoothstep(-9.8,-.7,d))-.24-apron-drop-.36*smoothstep(-3.5,6.,d)
      +(.27*sin(p.x*.25+p.y*.17)+.30*(noise2(p*vec2(.177,.16))-.5))*smoothstep(0.,9.,d);
     float top=.094+.10*sin(p.y*.48)+.07*(noise2(p*vec2(.41,.48))-.5);
     return mix(base,max(top,base),sandBar(p));
    }
    
     uniform sampler2D lightDepth;
     uniform mat4 lightVP;uniform float fishShadowOn;
     float litTap(vec2 xy,float d){
      float h=texture2D(lightDepth,xy).x;
      return smoothstep(.00022,.00068,d-h);
     }
     float fishShade(vec3 pos) {
      vec3 uv=(lightVP*vec4(pos,1.)).xyz*.5+.5;
      if(fishShadowOn<.5||uv.z>.9999||uv.z<.0001)return 0.;
      if(any(lessThan(uv.xy,vec2(.013)))||any(greaterThan(uv.xy,vec2(.987))))return 0.;
      float pixel=.001302083;
      float d=uv.z,first=texture2D(lightDepth,uv.xy).r;
      // Search nearby casters to soften both sides of the projected contour.
      float blocker=min(first,min(min(texture2D(lightDepth,uv.xy+vec2(2.,1.)*pixel).r,
          texture2D(lightDepth,uv.xy-vec2(2.,1.)*pixel).r),
          min(texture2D(lightDepth,uv.xy+vec2(-1.,2.)*pixel).r,texture2D(lightDepth,uv.xy+vec2(1.,-2.)*pixel).r)));
      if(d<blocker+.00022)return 0.;
      float reach=max(0.,d-blocker)*94.9;
      float radius=(.78+clamp(reach*.93,0.,4.3))*pixel;
      float sum=.16*litTap(uv.xy,d);
      sum+=.105*(litTap(uv.xy+vec2(1.,0.)*radius,d)+litTap(uv.xy-vec2(1.,0.)*radius,d)
         +litTap(uv.xy+vec2(0.,1.)*radius,d)+litTap(uv.xy-vec2(0.,1.)*radius,d)
         +litTap(uv.xy+vec2(.71,.71)*radius,d)+litTap(uv.xy-vec2(.71,.71)*radius,d)
         +litTap(uv.xy+vec2(-.71,.71)*radius,d)+litTap(uv.xy+vec2(.71,-.71)*radius,d));
      return sum*mix(.34,.86,exp(-reach*.17));
     }
    
     float directCaustic(vec3 world,float time){
      float dep=max(0.,-world.y);
      vec2 p=world.xz+vec2(.31,.17)*dep;
      float a=sin(p.x*2.65+p.y*2.04+time*.86+1.32*sin(p.y*.88-time*.63));
      float b=sin(p.x*1.97-p.y*2.61-time*.68+1.18*sin(p.x*.85+time*.71));
      float line=exp(-min(abs(a),abs(b))*13.8);
      float peak=exp(-(abs(a)+abs(b))*7.4);
      return (.70*line+.30*peak)*smoothstep(.025,.33,dep)*exp(-dep*.27);
     }
    
    varying vec3 world;uniform float tm,sun,tideLevel,recentWaterline;uniform vec2 rayShadow;uniform sampler2D baked;uniform vec4 palmPlan[11];
    float cells(vec2 p,float t) {
     vec2 g=floor(p),f=fract(p);float a=8.,b=8.;
     for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 c=vec2(float(x),float(y));vec2 r=vec2(salt(g+c),salt(g+c+vec2(17.3,5.)));
     vec2 v=c+.5+.34*sin(t+6.283*r)-f;
     float d=dot(v,v);b=min(b,max(a,d));a=min(a,d);
     }
     return sqrt(b)-sqrt(a);
    }
    void main(){
     vec2 p=world.xz;
     float d=shore(p),height=world.y-tideLevel,depth=max(0.,-height);
     float n=noise2(p*.18),small=noise2(p*.74),grain=noise2(p*11.);
     vec2 reefLocal=(p-vec2(-11.4,4.4))*vec2(.55,.68);
     float patchFalloff=exp(-dot(reefLocal,reefLocal)*1.9);
     float darkPatch=smoothstep(.46,.70,.53*n+.26*small+.21*noise2(p*.046))*patchFalloff;

     // Fine ripples are swept into large curved fans by the bank, not a uniform overlay.
     float ridge=bank(p)*2.09+1.7*sin(p.y*.255+p.x*.09)+2.2*noise2(p*.25);
     float dune=cos(ridge)*.69+.31*cos(ridge*2.02+.66);
     float amp=mix(.019,.071,smoothstep(-1.,12.,d))*(.35+.65*noise2(p*.11));
     float sandBank=.54+.17*sin(p.y*.37+p.x*.17)+.18*n;
     vec3 sand=mix(vec3(.772,.672,.467),vec3(1.,.952,.792),sandBank+.14*small);
     sand=mix(sand,vec3(1.,.928,.718),sandBar(p)*.62);
     sand*=1.+amp*dune+.040*(grain-.5);
     vec3 reef=mix(vec3(.17,.23,.19),vec3(.45,.52,.36),small);
     sand=mix(sand,reef,darkPatch*(.51+.18*small));
     vec3 normal=normalize(mix(cross(dFdx(world),dFdy(world))*inversesqrt(max(1e-10,dot(cross(dFdx(world),dFdy(world)),cross(dFdx(world),dFdy(world))))),vec3(0.,1.,0.),sandBar(p)*.20));
     sand*=.83+.21*max(0.,dot(normal,normalize(vec3(-.55,1.,-.4))));
     float flow=tm*.34;
     vec2 rip=vec2(sin(p.y*1.18+flow*1.8)+.36*cos(p.x*3.03-flow), sin(p.x*1.19-flow)+.39*sin(p.y*2.74+flow));
     float focus=.4+.6*smoothstep(.17,.78,noise2(p*.094+vec2(.13,-.1)*tm));
     vec2 optical=p+depth*vec2(.30,.19)+rip*(.24+.057*depth);
     float scaleCa=mix(.48,.58,1.-smoothstep(.8,6.0,depth));
     float c1=cells(optical*scaleCa,flow);
     float c2=cells(mat2(.8,.6,-.6,.8)*optical*.75+vec2(.45,-.36),flow*-.81);
     float peak=pow(max(0.,1.-c1*10.8),2.25);
     float skirt=pow(max(0.,1.-c1*3.4),2.5);
     float ca=(.40*peak+.16*skirt)*focus*(.40+.60*noise2(p*.42))
              +.103*pow(max(0.,1.-c2*9.5),2.4)*(1.-focus*.48);
     sand+=vec3(1.,.97,.79)*ca*sun*exp(-depth*.19)*smoothstep(.04,.6,depth);

     vec4 art=texture2D(baked,clamp((p+50.)/100.,vec2(.001),vec2(.999)));
     sand=mix(sand,art.rgb,art.a*.78);
     float shade=fishShade(world);
     sand+=vec3(.21,.242,.186)*directCaustic(vec3(world.x,height,world.z),tm)*(.25+.75*focus)*(1.-shade*.97);
     sand=mix(sand,sand*vec3(.36,.45,.53),shade*.91);
     float wet=exp(-abs(height)*3.1)*(.24+.11*noise2(p*.54));
     float land=1.-smoothstep(-.02,.20,-height);
     // The exposed beach stays damp briefly as the water recedes.
     float damp=land*smoothstep(.02,.16,height)
       *smoothstep(-.10,.22,recentWaterline-world.y)
       *(1.-smoothstep(.30,1.75,height));
     sand=mix(sand,sand*vec3(.72,.64,.52),damp*.62);
     // Scrub is a broad land mass with a broken margin, leaving an uninterrupted curved beach.
     float field=noise2(p*.39)*.47+noise2(p*.92)*.28+noise2(p*3.14)*.17+grain*.08;
     float border=7.25+.95*sin(p.y*.54)+2.6*(n-.5);
     float scrub=smoothstep(.25,.72,field+(-d-border)*.112)*land;
     vec3 hedge=mix(vec3(.106,.204,.137),vec3(.336,.456,.243),smoothstep(.23,.75,field));
     hedge*=.90+.14*sin(noise2(p*.38)*3.1+small*1.7);
     sand=mix(sand,hedge,scrub);
     float tree=0.;
     for(int i=0;i<11;i++){
       vec4 seed=palmPlan[i];vec2 s0=seed.xy;
       vec2 dr=vec2(3.24,2.06)*(seed.z*.19+.57);
       vec2 k=p-s0-dr;
       if(dot(k,k)<24.){
        k+=vec2(.13*sin(tm*.81+seed.w),.09*cos(tm*1.1+seed.w));
        float r=length(k),angle=atan(k.y,k.x+.00001);
        float finger=pow(.5+.5*sin(angle*9.+seed.w+r*.72),4.);
        float l=seed.z*(.92+.20*sin(angle*3.+seed.w));
        float shadow=(1.-smoothstep(l*.80,l*1.12,r))*finger*(.56+.44*sin(r*24.+angle*3.));
        vec2 e=p-s0;
        float q=clamp(dot(e,dr)/dot(dr,dr),0.,1.);
        float trunk=(1.-smoothstep(.09,.23,length(e-dr*q)))*smoothstep(.02,.18,q);
        tree=max(tree,max(trunk*.69,shadow));
       }
     }
     sand*=1.-.46*tree*(land*.78+.22*exp(-depth*.78));
     sand*=1.-wet;
     gl_FragColor=vec4(clamp(sand,0.,1.),1.);
    }`,uniforms:{tm:F,sun:xe,tideLevel:P,recentWaterline:ye,lightVP:gt,lightDepth:_t,fishShadowOn:vt,baked:{value:mt},palmPlan:st}}),M);let Ct=new x(new re(2,2),new m({depthTest:!1,depthWrite:!1,uniforms:{image:{value:ve.texture}},vertexShader:`varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D image;varying vec2 uv0;void main(){gl_FragColor=texture2D(image,uv0);}`}));Ct.frustumCulled=!1,Ct.renderOrder=-1,_e.add(Ct);let wt=St(231,1,new m({vertexShader:`varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`
    float salt(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise2(vec2 p){vec2 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(salt(a),salt(a+vec2(1,0)),u.x),mix(salt(a+vec2(0,1)),salt(a+1.),u.x),u.y);}
    float exp2c(float x){return exp(-x*x);}
    float coastX(float z){
     return -15.7+.024*(z-1.)*(z-1.)+15.9*exp2c((z+10.3)/5.1)+13.2*exp2c((z-15.2)/4.8)+1.05*sin(z*.39);
    }
    float shore(vec2 p){return p.x-coastX(p.y)+.69*sin(p.y*.93+.34*sin(p.x*.6))+1.25*(noise2(p*vec2(.31,.32))-.5);}
    float bank(vec2 p){return shore(p)-4.4*sin(p.y*.151+.6)-2.7*sin(p.x*.184-p.y*.105);}
    float barX(float z){return 1.1+5.7*cos((z+.3)*.143)+.095*z;}
    float sandBar(vec2 p){
     float end=abs(p.y+.25)/10.25;
     float flank=(p.x-barX(p.y))/(3.46-1.05*smoothstep(.24,1.,end));
     return 1.-smoothstep(.12,1.27,flank*flank+pow(end,3.)+.06*(noise2(p*vec2(.87,.53))-.5));
    }
    float bottom(vec2 p){
     float d=shore(p),b=bank(p);
     float dune=(1.-smoothstep(-15.,-5.,d))*(1.75+.58*sin(p.y*.13)+.43*noise2(p*vec2(.46,.42)));
     float apron=1.12*smoothstep(-1.3,18.,d)+1.14*smoothstep(12.,31.,b);
     float drop=8.85*smoothstep(17.,36.,b);
     float base=dune+1.77*(1.-smoothstep(-9.8,-.7,d))-.24-apron-drop-.36*smoothstep(-3.5,6.,d)
      +(.27*sin(p.x*.25+p.y*.17)+.30*(noise2(p*vec2(.177,.16))-.5))*smoothstep(0.,9.,d);
     float top=.094+.10*sin(p.y*.48)+.07*(noise2(p*vec2(.41,.48))-.5);
     return mix(base,max(top,base),sandBar(p));
    }
    
    float unpackGain(vec2 a){return (dot(floor(a*255.+.5),vec2(256.,1.))-32768.)/32767.;}
    vec2 packGain(float a){float b=floor(clamp(a,-.97,.97)*32767.+32768.5);return vec2(floor(b/256.),mod(b,256.))/255.;}
    
    varying vec3 world;
    uniform sampler2D sceneColor,sceneDepth;
    uniform float tm,waves;
    uniform vec2 res,foamOffset;
    uniform sampler2D rippleMap; uniform vec3 swirl; uniform float invGrid; uniform vec4 wakes[11];
    uniform vec2 wakeShape[11];
    uniform vec4 oldWake[24];uniform vec2 oldFlow[24];
    vec2 wave(vec2 p){
     vec2 n=vec2(0.);
     n+=vec2(.41,.89)*cos(dot(p,vec2(.42,.91))*1.8+tm*1.22)*.20;
     n+=vec2(.96,-.29)*cos(dot(p,vec2(.96,-.29))*3.32-tm*1.57)*.15;
     n+=vec2(.74,.67)*sin(dot(p,vec2(.74,.67))*5.45+tm*1.71+n.x*2.8)*.072;
     n+=vec2(-.67,.74)*cos(dot(p,vec2(-.67,.74))*10.7-tm*2.1+n.y*4.2)*.052;
     return n;
    }
    void main(){
     vec2 q=gl_FragCoord.xy/res;
     float z=texture2D(sceneDepth,q).r;
     float shoreHeight=bottom(world.xz)-world.y;
     float cycle=tm*1.18+world.z*.136+.40*sin(world.x*.286);
     float phase=sin(cycle)*.5+.5;
     float rush=pow(phase,1.55);
     float bar=sandBar(world.xz);
     float swash=mix(.035+.43*rush,.023+.215*rush,bar);
     float tongue=swash+mix(.10,.035,bar)*sin(world.x*2.21+world.z*1.66+tm*.8)+.024*sin(world.z*5.8-tm*.51);
     float front=shoreHeight-max(.015,tongue);
     // Classify the shoreline by terrain height. Keep the depth test for palms and surface objects.
     if(front>.08)discard;
     if(gl_FragCoord.z>z+.000025&&!(front<.08&&shoreHeight>-.10&&(gl_FragCoord.z-z)<.005))discard;
     vec2 p=world.xz, n=wave(p);
     // A low swell moves in from the basin and bends with the sandbank.
     // Keep its body broad, its crest thin, and its phase coherent with the shore wash.
     float reach=shore(p);
     float swellPhase=cycle+reach*.62+.46*sin(p.x*.146-p.y*.111);
     float face=cos(swellPhase+.8);
     float crestPhase=pow(.5+.5*sin(swellPhase),16.);
     float shelfWet=smoothstep(-.4,1.6,reach)*(1.-smoothstep(21.,41.,reach));
     float train=shelfWet*(.31+.69*smoothstep(.19,.73,noise2(p*.105+vec2(-.044,.07)*tm)));
     n+=vec2(.76,.65)*(.083*face-.093*crestPhase)*train;
     float current=unpackGain(texture2D(rippleMap,q).rg);
     float dx=unpackGain(texture2D(rippleMap,q+vec2(invGrid,0.)).rg)-unpackGain(texture2D(rippleMap,q-vec2(invGrid,0.)).rg);
     float dy=unpackGain(texture2D(rippleMap,q+vec2(0.,invGrid)).rg)-unpackGain(texture2D(rippleMap,q-vec2(0.,invGrid)).rg);
     n+=vec2(-dx,dy)*2.75;
     vec2 vortex=p-swirl.xy;float vr=length(vortex);
     float angle=atan(vortex.y,vortex.x+.000001);
     float coil=sin(vr*2.65-angle*3.+tm*2.4)*exp(-vr*.26)*swirl.z;
     n+=vec2(-vortex.y,vortex.x)/max(.17,vr)*coil*.65;
      n*=waves;
     float trace=0.;
     for(int i=0;i<11;i++){
       vec4 w=wakes[i];vec2 a=p-w.xy;vec2 dir=w.zw;
       float along=-dot(a,dir);float side=dot(a,vec2(-dir.y,dir.x))+.09*sin(along*.8+tm*.44);
       if(along>0. && along<7.0 && abs(side)<3.3){
         float width=wakeShape[i].y;float gap=abs(side)-along*.32;
         float crest=exp(-pow(gap/(.06+along*.06)*max(.65,1.15-width*.30),2.));
         float inside=exp(-abs(side)*5.2/max(.4,width))*.24;
         float bars=.53+.47*sin(side*12.4+along*6.0+tm*3.1);
         float s=wakeShape[i].x*exp(-along/(1.5+width*.9))*smoothstep(.012,.22,along);
         trace+=s*(crest*(.54+.46*bars)+inside*bars);
         n+=vec2(-dir.y,dir.x)*sign(side)*s*sin(gap*16.5)*exp(-abs(gap)*7.)*.21;
       }
     }
     for(int k=0;k<24;k++){
       vec4 trail=oldWake[k];vec2 heading=oldFlow[k];
       if(trail.w<.0001)continue;
       vec2 r=p-trail.xy;float a=trail.z;
       if(dot(r,r)<5.2){
        float back=-dot(r,heading), side=dot(r,vec2(-heading.y,heading.x));
        float center=.12+a*.53+back*.30;
        float w=abs(side)-center;
        float span=exp(-pow((back-a*.66)/(.23+.40*a),2.))*trail.w;
        float fold=exp(-pow(w/(.034+.062*a),2.));
        trace+=span*fold;
        n+=vec2(-heading.y,heading.x)*sign(side)*span*sin(w*18.)*exp(-abs(w)*10.)*.41;
       }
     }
     float depth=max(0.,-shoreHeight);
     vec3 N=normalize(vec3(-n.x*.84,1.,-n.y*.84));
     vec3 eye=normalize(cameraPosition-world);
     float rim=pow(1.-max(0.,dot(eye,N)),3.);
     float thinLight=max(0.,(z-gl_FragCoord.z)*119.9);
     vec2 bend=n*vec2(.0048,.0065)*(1.-exp(-min(depth,thinLight)*.67));
     vec2 sampleAt=clamp(q+bend,vec2(.001),vec2(.999));
     float distortedZ=texture2D(sceneDepth,sampleAt).r;
     float bentPath=max(0.,(distortedZ-gl_FragCoord.z)*119.9);
     // At a silhouette use the nearer optical path for the warp, not the sand depth.
     // This keeps distant caustic displacement from dragging the fish outline with it.
     float separation=abs(thinLight-bentPath);
     if(distortedZ<gl_FragCoord.z-.00011)sampleAt=q;
     else if(separation>.62){
       float damping=.26+.61*min(thinLight,bentPath)/max(.4,max(thinLight,bentPath));
       sampleAt=clamp(q+bend*damping,vec2(.001),vec2(.999));
     }
     vec3 original=texture2D(sceneColor,sampleAt).rgb;
     float refractedZ=texture2D(sceneDepth,sampleAt).r;
     float lengthW=max(0.,min(depth,(refractedZ-gl_FragCoord.z)*119.9));
     // Surface-to-floor attenuation combines a shallow shelf and a darker channel.
     vec3 trans=exp(-lengthW*vec3(.090,.022,.014));
     vec3 rgb=original*trans;
     float basin=smoothstep(1.3,8.35,depth)*smoothstep(11.,30.,bank(p));
     vec3 scatter=mix(vec3(.13,.684,.648),vec3(.010,.132,.332),basin);
     float bankTint=bar*smoothstep(.27,.92,world.y)*(1.-smoothstep(1.0,3.3,depth));
     scatter=mix(scatter,vec3(.25,.74,.62),bankTint*.42);
     float haze=(1.-exp(-lengthW*(.095+.168*basin)))*(.63+.31*basin);
     rgb=mix(rgb,scatter,haze);
     rgb=mix(rgb,vec3(.015,.227,.409),.048*basin*(.36+.64*noise2(p*.087+tm*.042)));
     rgb=mix(rgb,vec3(.17,.48,.66),.22*rim+.012);
     vec3 toward=normalize(vec3(-.58,.92,-.39));
     vec3 halfway=normalize(eye+toward);
     float spec=pow(max(0.,dot(N,halfway)),82.);
     float broad=pow(max(0.,dot(N,halfway)),19.);
     float layer=noise2(p*.4+vec2(.3,-.23)*tm);
     float band=.46+.54*smoothstep(.27,.78,noise2(p*.085+vec2(1.5,-2.3)));
     float flicker=smoothstep(.39,.91,noise2(p*4.55+vec2(.23,.67)*tm));
     rgb+=vec3(.91,.99,.92)*(spec*(.25+.22*flicker)+broad*.04)*band*(.43+.57*layer);
     rgb+=vec3(.06,.18,.19)*current*waves*.36;
     vec2 driftingFoam=p-foamOffset;
     float lace=noise2(driftingFoam*6.2+vec2(-.27,.15)*tm)*.68+noise2(driftingFoam*13.2)*.32;
     float shallows=smoothstep(.06,.36,depth)*(1.-smoothstep(2.6,5.4,depth));
     vec3 lagoon=mix(vec3(.18,.74,.62),vec3(.05,.49,.53),smoothstep(.48,3.1,depth));
     rgb=mix(rgb,lagoon,shallows*.44);
     float crest=exp(-abs(front)*15.)*(.40+.60*smoothstep(.27,.75,lace));
     float thinSwell=crestPhase*train*(.4+.60*smoothstep(.21,.76,noise2(p*.77-vec2(tm*.14,0.))));
     float rollFoam=thinSwell*smoothstep(.20,.77,-shoreHeight)*(1.-smoothstep(.88,1.68,-shoreHeight))*smoothstep(.47,.78,lace);
     rgb+=vec3(.038,.089,.081)*thinSwell;
     rgb=mix(rgb,vec3(.91,.99,.90),rollFoam*.34);
     float wash=smoothstep(-.30,-.042,front)*(1.-smoothstep(-.038,.007,front));
     float fret=smoothstep(.63,.91,lace+.1*sin(p.y*7.1-p.x*3.1));
     float wet=(1.-smoothstep(.02,.47,max(0.,front)))*smoothstep(-.01,.056,shoreHeight);
     rgb=mix(rgb,original*vec3(.81,.83,.76)+vec3(.056,.074,.070),wet*.61);
     rgb=mix(rgb,vec3(.95,1.,.91),crest*.76+wash*fret*.23*(.3+.7*rush));
     rgb+=vec3(.049,.101,.123)*abs(coil)*.18;
     rgb+=vec3(.40,.72,.81)*min(.65,trace)*(.65+.35*waves);
     gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
    }`,uniforms:{sceneColor:{value:ve.texture},sceneDepth:{value:ve.depthTexture},tm:F,waves:be,res:Se,foamOffset:he,rippleMap:Ie,swirl:I,invGrid:{value:1/192},wakes:{value:Ce},wakeShape:{value:we},oldWake:{value:Te},oldFlow:{value:Ee}}}),_e),Tt=[{l:1.02,w:.285,h:.46,power:.78,tail:.34,tailw:.29,fork:.085,pec:.55,fin:.37,rate:8.9},{l:1.08,w:.235,h:.56,power:.71,tail:.42,tailw:.315,fork:.09,pec:.54,fin:.5,rate:7.2},{l:.96,w:.22,h:.59,power:.64,tail:.4,tailw:.28,fork:.045,pec:.5,fin:.57,rate:7.8},{l:1.08,w:.245,h:.49,power:.82,tail:.4,tailw:.325,fork:.215,pec:.48,fin:.44,rate:9.5},{l:1.15,w:.18,h:.205,power:1.19,tail:.39,tailw:.245,fork:.25,pec:.37,fin:.26,rate:12.7}];function Et(t){let n=Tt[t],r=[],i=[],a=[],s=(e,t,n,a,o)=>(r.push(e,t,n),i.push(a,o),r.length/3-1),c=(...e)=>a.push(...e),l=e=>.087+.913*Math.max(0,Math.sin(Math.PI*e))**+n.power*(.78+.32*e);for(let e=0;e<=32;e++){let t=e/32,r=(t*1.65-.81)*n.l,i=l(t)*(t>.96?R(1,.35,(t-.96)/.04):1);for(let a=0;a<=24;a++){let o=V*a/24,l=s(n.w*i*Math.cos(o),n.h*i*Math.sin(o),r,0,t);e&&a&&c(l,l-24-1,l-1,l-1,l-24-1,l-24-2)}}function u(e,t,n){r.length/3;for(let r=0;r<=e;r++)for(let i=0;i<=10;i++){let[a,o,l,u]=n(r/e,i/10),d=s(a,o,l,t,u);i&&r&&c(d,d-1,d-11,d-11,d-1,d-12)}}u(16,1,(e,r)=>{let i=e*2-1,a=Math.abs(i)**.95,o=t===4?.93:.72;return[i*R(.055,n.tailw,r)*Math.cos(o),i*R(.085,n.tailw*1.16,r)*Math.sin(o),n.l*(-.735-r*(n.tail-n.fork*(1-a)))+r*a*.035,e]});for(let e of[-1,1])u(9,2,(t,r)=>{let i=.53+t*.17,a=Math.sin(Math.PI*t)**.48,o=(i*1.65-.81)*n.l;return[e*(n.w*.75+n.pec*r*a*.68),-.055+r*a*.055,o-r*a*(.25+t*.16),t]});for(let e of[-1,1])u(16,3,(r,i)=>{let a=.22+.57*r,o=l(a),s=Math.sin(r*Math.PI)**.58*(t===2?.61+.39*r:1);return[.025*e+i*s*.065,e*(n.h*o*.88+i*s*n.fin*.44),(a*1.65-.81)*n.l-i*.15*s,r]});function d(e,t,n,i,a){r.length/3;for(let r=0;r<=8;r++)for(let o=0;o<=14;o++){let l=r/8*Math.PI,u=o/14*V,d=s(e+i*.66*Math.sin(l)*Math.cos(u),t+i*Math.cos(l),n+i*Math.sin(l)*Math.sin(u),a,0);r&&o&&c(d,d-1,d-15,d-15,d-1,d-16)}}for(let e of[-1,1])d(e*n.w*.64,n.h*.34,.58*n.l,t===4?.082:.096,4),d(e*n.w*.69,n.h*.34+.031,.601*n.l,t===4?.052:.062,5);let f=new e;return f.setAttribute(`position`,new o(r,3)),f.setAttribute(`anatomy`,new o(i,2)),f.setIndex(a),f}function Dt(e){return new m({side:2,uniforms:{tm:F,tideLevel:P,scaleFlash:ge,kind:{value:e},rate:{value:Tt[e].rate}},vertexShader:`
     attribute vec2 anatomy;attribute float cycle;uniform float tm,rate;
     varying vec2 A;varying vec3 localP,worldP;varying float salt;
     void main(){
      vec3 p=position;A=anatomy;localP=p;salt=cycle;
      float q=clamp((.34-p.z)/1.56,0.,1.),phase=tm*rate+p.z*4.9+cycle;
      p.x+=sin(phase)*(.019+.31*q*q);
      p.y+=cos(phase)*.044*q;
      if(anatomy.x==2.)p.y+=.105*sin(tm*rate*.77+cycle+anatomy.y)*smoothstep(.16,.65,abs(p.x));
      vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
      worldP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
     }`,fragmentShader:`
     float directCaustic(vec3 world,float time){
      float dep=max(0.,-world.y);
      vec2 p=world.xz+vec2(.31,.17)*dep;
      float a=sin(p.x*2.65+p.y*2.04+time*.86+1.32*sin(p.y*.88-time*.63));
      float b=sin(p.x*1.97-p.y*2.61-time*.68+1.18*sin(p.x*.85+time*.71));
      float line=exp(-min(abs(a),abs(b))*13.8);
      float peak=exp(-(abs(a)+abs(b))*7.4);
      return (.70*line+.30*peak)*smoothstep(.025,.33,dep)*exp(-dep*.27);
     }
    
     uniform int kind;uniform float tm,tideLevel,scaleFlash;varying vec2 A;varying vec3 localP,worldP;varying float salt;
     float band(float a,float b,float q){return smoothstep(a-.018,a+.018,q)-smoothstep(b-.018,b+.018,q);}
     void main(){
      float u=A.y,k=A.x;
      vec3 c=vec3(.9,.42,.11), edge=vec3(.17,.092,.066);
      float lightSide=clamp(.54+.66*localP.y,0.,1.);
      if(kind==0){
        float p=u+.084*abs(localP.y)-.034*sin(localP.x*11.);
        float thin=band(.233,.331,p)+band(.505,.658,p)+band(.774,.89,p);
        float wide=band(.208,.352,p)+band(.48,.683,p)+band(.749,.914,p);
        c=mix(vec3(.99,.31,.072),vec3(.16,.072,.044),min(1.,wide));
        c=mix(c,vec3(1.,.96,.81),min(1.,thin));c=mix(c,vec3(1.,.50,.13),lightSide*.09);
        if(k>.5)c=mix(vec3(.17,.083,.055),vec3(.97,.34,.071),smoothstep(.015,.16,u)*(1.-smoothstep(.84,.985,u)));
      }else if(kind==1){
        float mark=band(.32,.70,u+.14*abs(localP.y))*smoothstep(.025,.30,abs(localP.y))+.67*band(.20,.49,u)*(1.-smoothstep(.025,.18,abs(localP.y)));
        c=mix(vec3(.10,.28,.94),vec3(.033,.054,.28),min(.93,mark));
        c+=vec3(.16,.34,.50)*exp(-abs(localP.y-.215)*12.)*.36;
        if(k==1.)c=mix(vec3(.71,.44,.048),vec3(1.,.88,.14),sin(u*3.14159));
        if(k==2.||k==3.)c=vec3(.14,.42,.87);
      }else if(kind==2){
        c=mix(vec3(.88,.41,.024),vec3(1.,.87,.13),lightSide);
        c=mix(c,vec3(.92,.69,.06),band(.56,.606,u)*.32);
        if(k>.5)c=mix(vec3(.87,.55,.05),vec3(1.,.92,.27),sin(u*3.14159));
        if(k==0.)c=mix(c,vec3(1.,.97,.66),band(.12,.17,u)*.81);
      }else if(kind==3){
        float p=u+.044*sin(localP.y*12.);
        float bars=band(.17,.234,p)+band(.305,.377,p)+band(.457,.530,p)+band(.619,.696,p)+band(.771,.825,p);
        c=mix(vec3(.77,.85,.76)+vec3(.21,.12,-.24)*lightSide,vec3(.071,.116,.12),min(.9,bars));
        if(k>.5)c=vec3(.43,.52,.43)+.16*sin(u*3.14159);
      }else{
        float line=exp(-abs(localP.y-.025)*44.);
        c=mix(vec3(.39,.69,.74),vec3(.83,.95,.89),lightSide)+vec3(.14,.19,.2)*line;
        c=mix(c,vec3(.19,.40,.47),smoothstep(.07,.19,localP.y)*.64);
        if(k>.5)c=vec3(.38,.55,.57)+sin(u*3.14159)*vec3(.33,.32,.27);
      }
      vec3 n=normalize(cross(dFdx(worldP),dFdy(worldP)));
      if(n.y<0.)n=-n;
      float sun=clamp(dot(n,normalize(vec3(-.52,.91,-.35))),0.,1.);
      float gleam=pow(max(dot(n,normalize(vec3(-.14,1.,-.24))),0.),29.);
      float finVein=k>.5?1.-.10*pow(.5+.5*sin(u*80.),9.):1.;
      c=c*(.61+.39*sun)*finVein+gleam*vec3(.22,.23,.18)*(kind==4?1.:.46);
      // Let the metallic flank catch the light as the fish banks.
      float flank=smoothstep(.22,.72,1.-n.y);
      float angle=pow(max(0.,dot(n,normalize(vec3(-.56,.77,-.29)))),18.);
      float scales=.35+.65*pow(.5+.5*sin(u*106.+localP.y*38.+salt),5.);
      if(k<.5)c+=vec3(.77,.96,1.)*scaleFlash*flank*angle*scales*1.65;
      if(k==4.)c=vec3(.90,.83,.60)*(.7+.3*sun);
      if(k==5.)c=vec3(.035,.055,.066)+gleam*.63;
      float ca=directCaustic(vec3(worldP.x,worldP.y-tideLevel,worldP.z),tm);
      c+=vec3(.20,.245,.219)*ca*(.29+.71*sun);
      gl_FragColor=vec4(c,1.);
     }`})}let Ot=[{kind:5,base:8,extra:8,band:`mid`,areas:[[.32,.49],[.56,.34]]},{kind:6,base:8,extra:10,band:`bass`,areas:[[.42,.6],[.65,.52]]},{kind:7,base:8,extra:10,band:`mid`,areas:[[.45,.41],[.59,.27]]},{kind:8,base:8,extra:10,band:`high`,areas:[[.35,.59],[.56,.6]]},{kind:9,base:14,extra:20,band:`bass`,areas:[[.6,.6],[.47,.41]]}],kt=[2,3,2,3,2,...Ot.map(({base:e,extra:t})=>e+t)],J=[],At=[],jt=[[.24,.13],[.05,-.56],[.58,-.18],[.07,.62]],Mt=[{kind:0,band:`bass`,patrol:[.65,.52]},{kind:1,band:`mid`,patrol:[.47,-.68]},{kind:2,band:`high`,patrol:[.72,.02]}],Nt=0,Pt=Ot.reduce((e,{base:t})=>e+t,0),Ft=Ot.reduce((e,{extra:t})=>e+t,0),It={bass:0,mid:0,high:0},Y={bass:0,mid:0,high:0};function Lt(t){let n=[],r=[],i=[];function a(e,t,i,a,o){return n.push(e,t,i),r.push(a,o),n.length/3-1}for(let e=0;e<2;e++){n.length/3;for(let n=0;n<=36;n++){let r=n/36*2-1,o=Math.abs(r),s,c;if(t===2){let e=Math.sqrt(Math.max(0,1-o*o));s=.13+1.19*e-.15*o,c=.13-1.2*e-.15*o}else t===1?(s=1.04-2.44*o**1.59,c=-1.38+.52*Math.sin(Math.PI*o)-.02*o):(s=1.15-2.65*o**1.88+.29*Math.sin(Math.PI*o),c=-1.63+.69*Math.sin(Math.PI*o)-.03*o);for(let l=0;l<=30;l++){let u=l/30,d=o**8,f=t===2?-.02:t===1?-1.4:-1.52,p=R(R(c,s,u),f,d),m=(.34*Math.exp(-o*o*12)+.087*(1-o))*Math.max(0,Math.sin(u*Math.PI))**.66,h=a(r*(t===2?1.29:t===1?2.1:2.36),(e===0?m:-m*.76)-.09*o*o,p,+(e===0),0);n&&l&&(e===0?i.push(h,h-1,h-30-2,h,h-30-2,h-30-1):i.push(h,h-30-2,h-1,h,h-30-1,h-30-2))}}}n.length/3;let s=[2.18,3.66,2.05][t];for(let e=0;e<=28;e++){let n=e/28,r=R(.073,.013,n),o=-[1.52,1.14,.99][t]-n*s;for(let t=0;t<=7;t++){let s=t/7*V,c=a(Math.cos(s)*r+Math.sin(n*2.6)*n*.28,Math.sin(s)*r-n*.16,o,1,1);e&&t&&i.push(c,c-1,c-9,c,c-9,c-8)}}function c(e,t,r,o,s,c,l){n.length/3;for(let n=0;n<=10;n++){let u=n/10*Math.PI;for(let d=0;d<=14;d++){let f=d/14*V,p=a(e+Math.cos(f)*Math.sin(u)*o,t+Math.cos(u)*s,r+Math.sin(f)*Math.sin(u)*c,1,l);d&&n&&i.push(p,p-1,p-16,p,p-16,p-15)}}}if(t===0)for(let e of[-1,1])c(e*.32,.045,1.11,.139,.11,.414,2),c(e*.365,.151,.84,.066,.063,.072,3);if(t===1&&c(0,.013,.925,.265,.102,.24,2),t===2)for(let e of[-1,1])c(e*.218,.318,.53,.12,.077,.125,2),c(e*.226,.376,.58,.059,.037,.063,3),c(e*.197,.322,.33,.086,.017,.083,3);let l=new e;return l.setAttribute(`position`,new o(n,3)),l.setAttribute(`morphVH`,new o(r,2)),l.setIndex(i),l}function Rt(e,t=F){return new m({side:2,uniforms:{tm:t,kind:{value:e}},vertexShader:`
     attribute vec2 morphVH;attribute float cycle;
     uniform float tm,kind;
     varying vec3 local;varying vec3 world;varying vec2 group;
     void main(){
       vec3 p=position;
       float s=abs(p.x)/mix(2.32,1.33,step(1.5,kind));
       float wave=tm*(1.75+.42*kind)+cycle-p.z*.62;
       if(morphVH.y<.5) {
         float bend=sin(wave-1.09*s);
         p.y+=kind>1.5 ? .22*pow(min(1.,s),2.)*sin(wave+s*7.) :
               (.66*bend-.115)*pow(min(1.,s),1.72);
         if(kind<1.5)p.x*=1.-.059*pow(abs(bend),2.)*s;
       }else if(morphVH.y<1.5){p.x+=sin(wave*1.10+p.z*.9)*pow(max(0.,-p.z-1.)*.36,1.16)*.32;}
       vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
       world=w.xyz;local=position;group=morphVH;
       gl_Position=projectionMatrix*viewMatrix*w;
     }`,fragmentShader:`float hash21(vec2 p){return fract(sin(dot(p,vec2(76.391,182.127)))*41684.15);} 
     uniform float kind;
     varying vec3 local;varying vec3 world;varying vec2 group;
     void main(){
      vec2 p=local.xz;float top=group.x,j=group.y;
      float x=abs(p.x),z=p.y,gloss=0.;
      vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
      if(normal.y<0. && top>.5)normal=-normal;
      float light=.60+.46*max(0.,dot(normal,normalize(vec3(-.52,1.,-.28))));
      vec3 c=vec3(.022,.073,.101);
      if(kind<.5){
        float mark=exp(-pow((x-(.57+.41*(z-.27)))*5.2,2.)-pow((z-.42)*2.31,2.));
        float streak=exp(-pow((x-(.89+.81*(z-.18)))*7.2,2.)-pow((z-.39)*3.3,2.));
        c=mix(c,vec3(.82,.87,.82),smoothstep(.31,.63,max(mark,streak*.85)));
        if(top<.5){c=vec3(.84,.90,.83);vec2 f=fract(p*9.);c*=mix(.19,1.,smoothstep(.11,.17,length(f-.5)));}
        if(j>1.5)c=vec3(.24,.29,.28);
      }else {
        float si=kind<1.5?8.7:5.1;vec2 f=p*si;vec2 g=floor(f);
        vec2 center=.17+.66*vec2(hash21(g),hash21(g+19.1));float dist=length(fract(f)-center);
        float spotR=.09+.13*hash21(g+7.2);
        float spot=1.-smoothstep(spotR,spotR+.055,dist);
        float ring=exp(-pow((dist-spotR)*37.,2.));
        if(kind<1.5){c=vec3(.038,.090,.108);c=mix(c,vec3(.74,.81,.76),max(spot*step(.57,hash21(g+71.)), ring*.90));}
        else{c=mix(vec3(.60,.469,.298),vec3(.033,.65,.91),spot*.99);c*=.95+.070*sin(z*17.+x*13.);}
        if(top<.5)c=vec3(.76,.81,.69);
        if(j>.5&&j<1.5)c=kind>1.5?mix(vec3(.16,.125,.08),vec3(.68,.52,.31),step(.4,fract(z*7.2))):vec3(.18,.27,.27);
      }
      if(j>2.5)c=vec3(.009,.021,.022);
      float rim=pow(1.-abs(normal.y),2.9);
      c=c*light+vec3(.082,.145,.156)*rim*.55;
      gl_FragColor=vec4(c,1.);
     }`})}function zt(){let t=[],n=[];for(let e=0;e<=20;e++){let r=e/20,i=r*Math.PI*.59,a=Math.sin(i)*(1-.06*r**4);for(let o=0;o<=44;o++){let s=o/44*V,c=a*(1+.024*Math.sin(s*16)*r*r),l=t.length/3;t.push(c*Math.cos(s),.61*Math.cos(i),c*Math.sin(s)),e&&o&&n.push(l,l-1,l-44-2,l,l-44-2,l-44-1)}}let r=new e;return r.setAttribute(`position`,new o(t,3)),r.setIndex(n),r}function Bt(e,t=F){return new m({transparent:!0,depthWrite:!1,side:2,uniforms:{tm:t,kind:{value:e}},vertexShader:`
     attribute float cycle;uniform float tm;varying vec3 p;varying vec3 world;
     void main(){p=position;vec3 v=position;float z=fract(tm*.62+cycle*.159);
     float beat=smoothstep(.03,.20,z)*(1.-smoothstep(.20,.96,z));
     v.xz*=1.-.19*beat;v.y*=1.+.32*beat;
     vec4 w=modelMatrix*instanceMatrix*vec4(v,1.);world=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
     `,fragmentShader:`
     uniform float kind;varying vec3 p;varying vec3 world;
     void main(){
     vec3 N=normalize(cross(dFdx(world),dFdy(world)));
     float ri=length(p.xz),arg=atan(p.z,p.x+.00001),edge=pow(1.-abs(dot(normalize(cameraPosition-world),N)),2.1);
     float hem=exp(-abs(.921-ri)*55.);
     float veins=pow(.5+.5*cos(arg*22.+cos(ri*14.)),14.)*smoothstep(.25,.66,ri);
     vec3 rgb=vec3(.60,.91,.99);float alpha=.18+edge*.26+hem*.38+veins*.16;
     if(kind<.5){
       float pattern=0.;
       for(int i=0;i<4;i++){
        float a=float(i)*1.5708+.40;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz-vec2(.31,0.);
        float open=smoothstep(-.11,-.03,q.x);
        pattern=max(pattern,exp(-pow((length(q)-.13)*35.,2.))*open);
       }
       rgb=mix(rgb,vec3(1.,.53,.70),pattern*.74);alpha+=pattern*.36;
     }else {
       float bands=pow(max(0.,cos(arg*18.+ri*1.3)),5.)*smoothstep(.08,.85,ri);
       rgb=mix(vec3(.95,.66,.24),vec3(.43,.135,.053),bands*.82);
       rgb=mix(rgb,vec3(1.,.91,.60),hem*.59+edge*.25);
       alpha=.37+edge*.29+hem*.24+bands*.18;
     }
     gl_FragColor=vec4(rgb,clamp(alpha,0.,.92));
     }`})}let Vt=[Lt(0),Lt(1),Lt(2),zt(),zt(),...Tt.map((e,t)=>Et(t))],Ht=Vt.map((e,t)=>t<3?Rt(t):t<5?Bt(t-3):Dt(t-5)),Ut=Vt.map((e,t)=>{e.setAttribute(`cycle`,new te(new Float32Array(kt[t]),1).setUsage(i));let n=new _(e,Ht[t],kt[t]);return n.count=0,n.frustumCulled=!1,n.instanceMatrix.setUsage(i),M.add(n),n}),Wt=Ut.map((e,t)=>{if(t===3||t===4)return null;let n=e.material.clone();for(let[t,r]of Object.entries(e.material.uniforms))n.uniforms[t]=r;n.fragmentShader=`void main(){gl_FragColor=vec4(0.);}`,n.colorWrite=!1;let r=new _(e.geometry,n,kt[t]);return r.instanceMatrix=e.instanceMatrix,r.count=0,r.frustumCulled=!1,yt.add(r),r}),Gt=Ut.slice(3,5).map((e,t)=>{let n=Bt(t);n.colorWrite=!1,n.depthWrite=!0;let r=new _(e.geometry,n,kt[t+3]);return r.instanceMatrix=e.instanceMatrix,r.count=0,r.renderOrder=3,r.frustumCulled=!1,M.add(r),r}),Kt=new re(2,2).rotateX(-Math.PI*.5),qt=new m({transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;void main(){float r=dot(st-.5,st-.5)*4.;float a=exp(-r*2.7)*(1.-smoothstep(.54,1.,r));gl_FragColor=vec4(.047,.23,.23,.29*a);}`}),Jt=kt[3]+kt[4],Yt=new _(Kt,qt,Jt);Yt.count=0,Yt.frustumCulled=!1,Yt.renderOrder=-4,M.add(Yt);let Xt=Jt*20*13*6,Zt=new Float32Array(Xt*3),Qt=new Float32Array(Xt*4),$t=new e;$t.setAttribute(`position`,new C(Zt,3).setUsage(i)),$t.setAttribute(`tint`,new C(Qt,4).setUsage(i));let en=new x($t,new m({transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 tint;varying vec4 c;void main(){c=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 c;void main(){gl_FragColor=c;}`}));en.frustumCulled=!1,en.renderOrder=1,M.add(en);let tn=0;function nn(e,t){let n=e.kind===4,r=(e.relativeY??e.y)>.04,i=Math.hypot(e.vx,e.vz)||1,a=e.vx/i,o=e.vz/i;for(let i=0;i<16;i++){let s=i/16*V,c=n&&i<4,l=n?c?.34:.76:.86,u=Math.cos(s)*l*e.size,d=Math.sin(s)*l*e.size,f=(n?c?1.73:2.6:.73)*e.size,p,m;for(let l=0;l<=12;l++){let h=l/12,g=(r?.043:1)*h*f,_=e.x+u*(1-h*(c?.56:.13))-a*g+Math.cos(s+.7)*h*h*Math.sin(t*1.7+i*.66+h*7)*(r?.09:.29),v=e.z+d*(1-h*(c?.56:.13))-o*g+Math.sin(s+.7)*h*h*Math.sin(t*1.7+i*.66+h*7)*(r?.09:.29),y=e.y-.08*e.size-h*f*(r?1:.44),b=(c?.145:n?.042:.025)*(1-.88*h)*e.size*(c?.62+.38*Math.sin(h*33+t*2+i):1),ee=[_+o*b,y,v-a*b],te=[_-o*b,y,v+a*b];if(l)for(let e of[p,m,ee,m,te,ee]){if(tn>=Xt)break;Zt.set(e,tn*3),Qt.set(c?[.99,.92,.76,.7*(1-h*.75)]:n?[.98,.72,.45,.55*(1-h*.72)]:[.72,.93,.96,.46*(1-h*.73)],tn*4),tn++}p=ee,m=te}}}let rn=0,an=0,X=0,on=0;function sn(){return z(.12,.9,.5-.5*Math.cos(X*V/35.5))}function cn(e){let t=J.reduce((e,t)=>e+Number(t.kind>=5&&Math.abs(t.x-H.x)<H.w&&Math.abs(t.z-H.z)<H.h),0),n=L((t-Pt)/Ft,0,1),r=R(-.48,-.15,sn()),i=R(r,2.1,z(0,1,n)*sn()),a=P.value;P.value=R(a,i,1-Math.exp(-e*.7)),on=R(on,e>0?(P.value-a)/e:0,Math.min(1,e*2.6)),ye.value=Math.max(P.value,R(ye.value,P.value,1-Math.exp(-e*.14))),wt.position.y=P.value}function Z(e,t){let n=H;return G(e,t)<-.18&&Math.abs(e-n.x)<n.w+1&&Math.abs(t-n.z)<n.h+1}function Q(e,t){let n=H,r=L(e,n.x-n.w*.88,n.x+n.w*.88),i=L(t,n.z-n.h*.86,n.z+n.h*.86);if(Z(r,i))return[r,i];for(let e=.55;e<14.3;e+=.65)for(let t=0;t<16;t++){let n=t*V/16+.22,a=r+e*Math.cos(n),o=i+e*Math.sin(n);if(Z(a,o)&&G(a,o)<-.42)return[a,o]}return[Math.min(n.x+n.w*.88,18),n.z]}function ln(e,t,n,r=`swim`){let i=B()*V,a={kind:e,x:t,z:n,y:e<3?-1.1:-1.5,phase:i,heading:i,vx:0,vz:0,size:e===0?1.12:e===1?.91:e===2?.98:e===3?.95:.84,state:r,born:X,airTime:.72,fromX:t,fromZ:n,fromY:3.1,endX:t,endZ:n,nextJump:X+13+B()*21,jump:-1,rest:X+2+B()*4,restEnd:-1,lastSpot:-20,bank:0};return e>=5&&(a.size=[1.03,1.08,1.03,.9,.64][e-5]*(.9+.2*B()),a.homeX=t,a.homeZ=n,a.cluster=0,a.migration=null,a.scatterAt=-1/0,a.scatterX=a.scatterZ=0,a.skimAt=-1/0,a.skimStrength=0,a.lastWake=X,a.y=-.48-.23*B(),a.bank=.34,a.alarm=0,a.speed=0,a.oldAlarm=0),J.push(a),a}function un(){J.length=0,At.length=0,jt.forEach((e,t)=>dn([0,1,1,2][t],e,!0)),[[3,-3.5,-4.8],[3,10.2,-8.9],[3,9.2,10.8],[4,11.2,1],[4,-2.6,6.1]].forEach(([e,t,n])=>{ln(e,...Q(t,n))});for(let e of Ot)for(let t=0;t<e.base;t++)fn(e,t%e.areas.length,!1)}function dn(e,t,n){let[r,i]=t,[a,o]=Q(H.x+r*H.w,H.z+i*H.h),s=ln(e,n?a:H.x+H.w+3,o);s.resident=n,s.patrol=t,s.speed=0,s.y=-1.2,At.push(s),n||(s.heading=-Math.PI/2,pn(s,a,o,!1))}function fn({kind:e,areas:t},n,r){let[i,a]=t[n],[o,s]=Q(H.x+(i*2-1)*H.w,H.z+(a*2-1)*H.h),c=(B()-.5)*(e===9?4.5:5.7),l=(B()-.5)*(e===9?3.1:4.3),[u,d]=Q(o+c,s+l),f=H.x+H.w+3,p=r?ln(e,f,d):ln(e,u,d);p.resident=!r,p.homeX=o,p.homeZ=s,p.cluster=(e-5)*2+n+1,p.heading=r?-Math.PI/2:-1.9+(p.cluster-1)*.43+(B()-.5)*.82,r&&pn(p,u,d,!1)}function pn(e,t,r,i){let a=new h(e.x,e.z),o=new h(t,r),s=Math.min(Math.max(14,Math.min(e.x,t)+4),Math.max(e.x,t)),c=[[a,o],...[-13,13].map(n=>[a,new h(s,n),new h(Math.min(e.x,t)+1,n),o])],l,u=-1/0;for(let e of c){let t=new n(e),r=Math.min(...t.getPoints(48).map(e=>-G(e.x,e.y)));if(r>u&&(l=t,u=r),r>.65)break}e.migration={path:l,distance:0,length:l.getLength(),leaving:i}}function mn(e){k&&P.value<.15&&!J.some(e=>e.resident===!1)&&(k=!1);for(let t of Object.keys(Y)){let n=k?0:It[t],r=n>Y[t]?1.5:.65;Y[t]=R(Y[t],n,1-Math.exp(-e*r))}for(let e=J.length-1;e>=0;e--){let t=J[e],n=t.migration;!n?.leaving||n.distance<n.length||(t.x>H.x+H.w+2?(t.kind<3&&At.splice(At.indexOf(t),1),J.splice(e,1)):pn(t,H.x+H.w+3,t.z,!0))}if(!(X<ue)){ue=X+.65,hn();for(let e of Ot){let{kind:t,base:n,extra:r,band:i}=e,a=z(.1,.69,Y[i]),o=R(.25,1,sn()),s=n+Math.round(r*a*o),c=J.filter(e=>e.kind===t),l=c.filter(e=>!e.migration?.leaving);if(l.length<s&&c.length<n+r){let t=Math.min(2,s-l.length,n+r-c.length);for(let n=0;n<t;n++)fn(e,(l.length+n)%e.areas.length,!0)}else if(l.length>s){let e=l.filter(e=>!e.resident&&(k||!e.migration)).slice(-Math.min(2,l.length-s));for(let t of e)pn(t,H.x+H.w+3,t.z,!0)}}}}function hn(){for(let{kind:e,band:t,patrol:n}of Mt){let r=At.find(t=>t.kind===e&&!t.resident),i=Y[t]*R(.55,1,sn());r?!r.migration?.leaving&&(k||!r.migration&&i<.37)&&(r.speed=Math.hypot(r.vx,r.vz),pn(r,H.x+H.w+3,r.z,!0)):!k&&i>.59&&X>=Nt&&(dn(e,n,!1),Nt=X+2.4)}}function gn(e,t){let n=e.migration,r=(e.kind<3?3.3:4.2)+.5*Math.sin(e.phase+X*1.5);e.speed=R(e.speed,r,1-Math.exp(-t*2)),n.distance=Math.min(n.length,n.distance+e.speed*t);let i=n.length>0?n.distance/n.length:1,a=n.path.getPointAt(i),o=Math.atan2(a.x-e.x,a.y-e.z);if(a.x!==e.x||a.y!==e.z){let n=Math.atan2(Math.sin(o-e.heading),Math.cos(o-e.heading));e.heading+=n*(1-Math.exp(-t*5))}e.x=a.x,e.z=a.y;let s=e.kind<3?-1.15:-.8,c=Math.max(G(e.x,e.z)+.24,s+.14*Math.sin(X*3+e.phase));e.y=R(e.y,Math.min(-.2,c),1-Math.exp(-t*4)),i>=1&&!n.leaving&&(e.migration=null)}let _n=new Float32Array(2280),vn=new Float32Array(2280),$=[],yn=new e;yn.setAttribute(`position`,new C(_n,3).setUsage(i)),yn.setAttribute(`info`,new C(vn,3).setUsage(i));let bn=new l(yn,new m({transparent:!0,depthWrite:!1,uniforms:{pixel:{value:1}},vertexShader:`attribute vec3 info;uniform float pixel;varying vec3 state;void main(){state=info;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=pixel*info.y;}`,fragmentShader:`varying vec3 state;void main(){float r=length(gl_PointCoord-.5)*2.;float a=state.x*(1.-smoothstep(.18,1.,r));vec3 c=mix(vec3(.77,.94,.96),vec3(.69,.61,.43),state.z*.82);gl_FragColor=vec4(c,a);}`}));bn.frustumCulled=!1,bn.renderOrder=5,M.add(bn);function xn(e,t,n=!1,r=1){n||(Le(e,t,.65*r,.019),Le(e+.24,t+.22,-.14,.012));let i=n?20:29;for(let a=0;a<i;a++){let i=B()*V,a=.36+B()*2.6;$.push({x:e,z:t,y:n?G(e,t)+.35:.045,vx:Math.cos(i)*a*r,vz:Math.sin(i)*a*r,vy:n?.14+B()*.49:.42+B()*3.05,age:0,life:n?1.03+B()*.62:.35+B()*.34,size:n?5+B()*10:2.3+B()*2.8,silt:n})}$.length>760&&$.splice(0,$.length-760)}function Sn(e){let t=0;for(let n=$.length-1;n>=0;n--){let r=$[n];r.age+=e,r.age>=r.life||!r.silt&&r.y<-.04?$.splice(n,1):(r.x+=r.vx*e,r.z+=r.vz*e,r.y+=r.vy*e,r.vy-=e*(r.silt?.38:8),_n.set([r.x,r.y+P.value,r.z],t*3),vn.set([(1-r.age/r.life)*(r.silt?.29:.84),r.size,Number(r.silt)],t*3),t++)}yn.setDrawRange(0,t),yn.attributes.position.needsUpdate=!0,yn.attributes.info.needsUpdate=!0,bn.material.uniforms.pixel.value=E.getPixelRatio()}let Cn=0,wn=Array.from({length:24},()=>({at:-50,x:0,z:0,heading:0,gain:0}));function Tn(e,t,n,r){Object.assign(wn[Cn++%wn.length],{at:X,x:e,z:t,heading:n,gain:r})}function En(e){for(let t=0;t<wn.length;t++){let n=wn[t],r=X-n.at;if(r<0||r>1.16){Te[t].w=0;continue}n.x+=me.value.x*e,n.z+=me.value.y*e;let i=(.3+.7*z(0,.13,r))*(1-z(.17,1.16,r))*n.gain;Te[t].set(n.x,n.z,r,i),Ee[t].set(Math.sin(n.heading),Math.cos(n.heading))}}function Dn(e){e.state=`swim`,e.y=-.055,e.kind>=5&&(e.homeX=e.x,e.homeZ=e.z),e.nextJump=X+11+B()*19,e.born=X,xn(e.x,e.z,!1,e.kind<3?.98:.56)}function On(e,t,n){!e.active&&t>=n?(e.pending=Math.max(e.pending,t),e.active=!0):t<n*.5&&(e.active=!1)}function kn(){let e=A.pending>0&&X>=A.readyAt,t=j.pending>0&&X>=j.readyAt;if(e||t){let n=J.filter(e=>e.kind===9&&!e.migration&&Math.abs(e.x-H.x)<H.w*.88&&Math.abs(e.z-H.z)<H.h*.85);if(e&&n.length){A.cluster=n.find(e=>e.cluster!==A.cluster)?.cluster??n[0].cluster;let e=n.filter(e=>e.cluster===A.cluster),t=e.reduce((e,t)=>e+t.x,0)/e.length,r=e.reduce((e,t)=>e+t.z,0)/e.length;for(let n of e){let e=Math.atan2(n.x-t+.32*Math.sin(n.phase),n.z-r+.32*Math.cos(n.phase));n.scatterX=Math.sin(e)*A.pending,n.scatterZ=Math.cos(e)*A.pending,n.scatterAt=X}A.readyAt=X+1.15}t&&n.length&&(n.slice(0,4).forEach((e,t)=>{e.skimAt=X+t*.095,e.skimStrength=j.pending}),j.readyAt=X+1.55)}A.pending=j.pending=0}function An(e,t){let n=e.kind===9,r=Math.sin(e.heading),i=Math.cos(e.heading),a=0,o=0,s=0,c=0,l=0,u=0,d=0;for(let t of J){if(t===e||t.state!==`swim`)continue;let r=t.x-e.x,i=t.z-e.z,f=r*r+i*i,p=t.kind<3?6.8:n&&t.kind===9?1.6:3.4;if(f<p&&f>.014){let e=(1-f/p)/Math.sqrt(f);a-=r*e*(t.kind<3?1.15:1)}n&&t.kind===9&&t.cluster===e.cluster&&f<80&&(o+=Math.sin(t.heading),s+=Math.cos(t.heading),c+=r,l+=i,u++,d=Math.max(d,t.oldAlarm*(1-z(.9,5.8,Math.sqrt(f)))*.66))}let f=Math.abs(e.x-H.x)<H.w*.89&&Math.abs(e.z-H.z)<H.h*.79;if(!f){let[n,r]=Q(e.x,e.z);e.x=R(e.x,n,t*1.7),e.z=R(e.z,r,t*1.7),[e.homeX,e.homeZ]=Q(e.homeX,e.homeZ)}let p=(n?.14:.58)*Math.sin(e.phase*.7+X*.63)+.21*Math.sin(e.phase+X*1.18),m=Math.hypot(e.x-U.x,e.z-U.z),h=X-U.last<.5?1-z(n?1.25:.6,n?5.65:4.2,m):0,g=Math.max(h,d);e.alarm=R(e.alarm,g,1-Math.exp(-t*(g>e.alarm?h>.2?15:5.9:1.63)));let _=e.alarm,v=Math.sin(e.heading+p)+a*(1.56+_*.68),y=Math.cos(e.heading+p)+0*(1.56+_*.68);if(u){let t=1.55+(e.cluster%2==0?0:Math.PI)+Math.sin(X*.31+e.cluster*.38)*.71,n=1-.85*_,r=n*.82,i=n*.27;v+=o/u*r+c/u*i+Math.sin(t)*.64*n,y+=s/u*r+l/u*i+Math.cos(t)*.64*n}let b=Math.hypot(e.homeX-e.x,e.homeZ-e.z),ee=z(n?5.3:4.3,n?10.2:8.6,b);if(v+=(e.homeX-e.x)/Math.max(.4,b)*ee*(n?2.45:1.95),y+=(e.homeZ-e.z)/Math.max(.4,b)*ee*(n?2.45:1.95),_>.01){let t=_*(h>.025?3.6:1.25)/Math.max(.17,m),n=Math.sin(e.phase*7)*.3*_;v+=(e.x-U.x)*t+i*n,y+=(e.z-U.z)*t-r*n}if(!Z(e.x+r*2.6,e.z+i*2.6)||!f){let[t,n]=Q(e.homeX,e.homeZ+1.7),r=Math.atan2(t-e.x,n-e.z);v+=3.7*Math.sin(r),y+=3.7*Math.cos(r)}{let t=I.value.x-e.x,n=I.value.y-e.z,r=Math.hypot(t,n);if(r>.1&&r<8){let e=.12*(1-r/8);v+=(t-n)*e,y+=(n+t)*e}}if(n){let t=z(.012,.132,on)*z(.06,.57,P.value),n=z(-.66,-.13,G(e.x+r*1.75,e.z+i*1.75));if(v-=t*.74,n>.06){let t=e.x>rt(e.z)?1:-1;v+=t*n*.93,y+=(e.heading>0?.35:-.35)*n}}let te=X-e.scatterAt,x=z(0,.12,te)*(1-z(.2,1.1,te));v+=e.scatterX*x*3.4,y+=e.scatterZ*x*3.4;let ne=Math.atan2(v,y),S=Math.atan2(Math.sin(ne-e.heading),Math.cos(ne-e.heading));e.heading+=L(S,-1.35,1.35)*t*(3+_*3.55+x*2.8);let C=X*[1.46,.96,1.68,1.31,1.64][e.kind-5]+(n?.17*e.phase+.24*e.cluster:e.phase),re=(.5+.5*Math.sin(C*2.5))**2.9,w=X-e.skimAt,T=e.skimStrength*z(0,.21,w)*(1-z(.38,1.02,w)),ie=[1.25,1.98,1.2,1.78,2.76][e.kind-5]*(.73+.57*re+_*(n?1.47:1.14))*(1+.38*D.mid+.55*x+.45*T);e.speed=R(e.speed,ie,1-Math.exp(-t*(ie>e.speed?6:2.7))),r=Math.sin(e.heading),i=Math.cos(e.heading),e.vx=r*e.speed,e.vz=i*e.speed;let E=e.x+(e.vx+me.value.x*.27)*t,ae=e.z+(e.vz+me.value.y*.27)*t;Z(E,ae)&&(e.x=E,e.z=ae);let oe=G(e.x,e.z),se=[.89,.56,1.25,.95,.35][e.kind-5],ce=Math.max(oe+.3,-se+.25*Math.sin(C)+_*(n?.19:-.39)),O=R(Math.min(n?-.19:-.25,ce),-.035,z(0,.7,T));e.y=R(e.y,O,1-Math.exp(-t*4.3)),e.pitch=R(e.pitch||0,L((e.y-ce)*.45,-.22,.22),t*4.2);let le=(n?.29:.33)+.12*Math.sin(C)-S*(n?.42:.32);if(e.bank=R(e.bank,L(le,-.67,.81),t*5.65),e.y>-.47&&(_>.37||n&&re>.83||T>.14)&&X-e.lastWake>(T>.14?.14:.4+e.phase*.105)){let t=e.x-r*.59,n=e.z-i*.59,a=z(1.35,4.9,e.speed);Le(t,n,.013+_*.043+T*.045,.0069),Tn(t,n,e.heading,(.06+.123*a+.31*T)*(1-z(.19,.55,-e.y))),e.lastWake=X}}function jn(e,t,n){let[r,i]=e.patrol,a=H.x+r*H.w,o=H.z+i*H.h;(n||!Z(a,o))&&([a,o]=Q(a,o));let s=Math.hypot(a-e.x,o-e.z),c=n?2.4:.9*z(2.4,6,s),l=Math.sin(t),u=Math.cos(t);l+=(a-e.x)/Math.max(1,s)*c,u+=(o-e.z)/Math.max(1,s)*c;let d=1/0;for(let t of At){if(t===e)continue;let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);d=Math.min(d,i);let a=2.5*(1-z(3,7,i)),o=i>.01?Math.atan2(n,r):e.phase;l+=Math.sin(o)*a,u+=Math.cos(o)*a}let f=Math.atan2(l,u),p=1;if(d<4.2)for(let t of At){if(t===e)continue;let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);n*Math.sin(f)+r*Math.cos(f)>0&&(p=Math.min(p,R(.28,1,z(2.7,4.2,i))))}return e.speedScale=p,f}function Mn(e,t){if(e.migration){gn(e,t);return}if(e.state===`held`){e.kind===4&&X-e.lastSpot>.13&&($.push({x:e.x,z:e.z,y:e.y-.9,vx:.09,vz:.06,vy:-.8,age:0,life:.63,size:2.3,silt:!1}),e.lastSpot=X);return}if(e.state===`air`){let t=L((X-e.born)/e.airTime,0,1);e.x=R(e.fromX,e.endX,t),e.z=R(e.fromZ,e.endZ,t),e.y=(1-t)*e.fromY+Math.sin(t*Math.PI)*e.arc,e.bank=.2*Math.sin(t*Math.PI),t>=1&&(Z(e.x,e.z)||([e.x,e.z]=Q(e.x,e.z)),Dn(e));return}if(!Z(e.x,e.z)){let[n,r]=Q(e.x,e.z),i=n-e.x,a=r-e.z,o=Math.max(.01,Math.hypot(i,a));e.heading=Math.atan2(i,a),e.x+=i/o*Math.min(o,t*3.65),e.z+=a/o*Math.min(o,t*3.65)}if(e.kind>=5){An(e,t);return}let n=Math.sin(e.heading),r=Math.cos(e.heading),i=e.heading+(Math.sin(e.phase+X*.29)*.34+Math.sin(e.phase*.39+X*.61)*.17),a=!Z(e.x+n*2.7,e.z+r*2.7);a&&e.kind>=3&&(i=Math.atan2(H.x+2-e.x,H.z+2-e.z));let o=Math.hypot(e.x-U.x,e.z-U.z),s=X-U.last<1.1?1-z(1,6,o):0;if(s>.015&&e.kind<3){let t=Math.atan2(e.x-U.x+.23*U.dx,e.z-U.z+.23*U.dz),n=Math.atan2(Math.sin(t-i),Math.cos(t-i));i+=n*s*.96,e.kind===2&&e.restEnd>X&&s>.29&&(e.restEnd=-1,e.rest=X+9+B()*4,xn(e.x,e.z,!0))}{let t=I.value.x-e.x,n=I.value.y-e.z,r=Math.hypot(t,n);if(r<16&&r>.1){let a=e.kind<3?.18:r>3?.55:.84,o=Math.atan2(t-n*.7,n+t*.7);i+=Math.atan2(Math.sin(o-i),Math.cos(o-i))*a*(1-r/16)}}e.kind<3&&(i=jn(e,i,a));let c=Math.atan2(Math.sin(i-e.heading),Math.cos(i-e.heading));e.heading+=c*Math.min(.14,t*(e.kind<3?1.9:1.32)),n=Math.sin(e.heading),r=Math.cos(e.heading);let l=1+.24*Math.sin(X*(e.kind<3?2.26:3.8)+e.phase);e.kind===2&&X>e.rest&&e.restEnd<X&&s<.07&&(e.restEnd=X+3.6,e.rest=X+11.6+B()*3);let u=e.kind===2&&e.restEnd>X,d=(e.kind===0?1.67:e.kind===1?1.93:e.kind===2?1.11:.65)*l;d*=(u?.03:1+s*1.46)*(e.speedScale??1),e.vx=n*d,e.vz=r*d;let f=e.x+e.vx*t,p=e.z+e.vz*t;if(Z(f,p))e.x=f,e.z=p;else{let n=Q(e.x,e.z);e.x=R(e.x,n[0],t*1.3),e.z=R(e.z,n[1],t*1.3)}let m=G(e.x,e.z),h=u?m+.2:Math.max(m+.36,-(e.kind<3?.99:1.27)+Math.sin(X*.82+e.phase)*.26),g=h;if(e.kind<2&&X>e.nextJump&&m<-1.6&&Z(e.x+n*3,e.z+r*3)&&(e.nextJump=X+22+B()*31,e.jump=X),e.jump>=0){let t=(X-e.jump)/1.12;t<1?(e.y=R(h,0,.5)+Math.sin(Math.PI*t)*2.17,e.bank=t*V):(e.jump=-1,xn(e.x,e.z,!1,.93))}e.jump<0&&(e.y=R(e.y,g,Math.min(1,t*4.8)),e.bank=R(e.bank,-c*.54,Math.min(1,t*5)))}let Nn=Array(kt.length).fill(0);function Pn(e){Nn.fill(0),tn=0;let n=0,r=0;for(let e of we)e.set(0,0);for(let e of J)e.kind>=5&&(e.oldAlarm=e.alarm);for(let t of J)Mn(t,e);for(let e of J){let i=Nn[e.kind]++,a=Ut[e.kind];Oe.set(e.x,e.y+P.value,e.z),je.setScalar(e.size),e.kind<3?ke.setFromEuler(new t(e.jump>=0?e.bank:0,e.heading,e.jump>=0?0:e.bank,`YXZ`)):ke.setFromEuler(new t(e.kind>=5?e.pitch||0:.16*Math.sin(F.value*.73+e.phase),e.heading,e.bank,`YXZ`)),Ae.compose(Oe,ke,je),a.setMatrixAt(i,Ae),a.geometry.attributes.cycle.setX(i,e.phase);let o=at(e.x,e.z);if(o<.14&&e.kind>=3&&e.kind<=4){let t=e.kind>=5?Math.min(1.1,Math.max(.18,(e.y-o)*.27)):.69;Oe.set(e.x+t,o+.17,e.z+.52*t),je.set(e.size*(e.kind>=5?.52:e.kind<2?2.15:1.25),1,e.size*(e.kind>=5?1.42:e.kind<3?1.18:.9)),ke.setFromAxisAngle(Me,e.heading),Ae.compose(Oe,ke,je),Yt.setMatrixAt(n++,Ae)}if(e.kind>=3&&e.kind<5&&nn({...e,y:e.y+P.value,relativeY:e.y},X),r<Ce.length&&e.kind<3&&e.state===`swim`&&e.y>-1.31&&e.y<.24&&e.jump<0){let t=(1-z(.36,1.31,-e.y))*.3+.025;Ce[r].set(e.x,e.z,Math.sin(e.heading),Math.cos(e.heading)),we[r].set(e.kind>=5?t*.45:t,e.size*(e.kind>=5?.6:1.24)),r++}}for(let e=0;e<Ut.length;e++)Ut[e].count=Nn[e],Wt[e]&&(Wt[e].count=Nn[e]),Ut[e].instanceMatrix.needsUpdate=!0,Ut[e].geometry.attributes.cycle.needsUpdate=!0;Gt[0].count=Nn[3],Gt[1].count=Nn[4],Yt.count=n,Yt.instanceMatrix.needsUpdate=!0,$t.setDrawRange(0,tn),$t.attributes.position.needsUpdate=!0,$t.attributes.tint.needsUpdate=!0}function Fn(e,t=!1){let n=Ne(e.clientX,e.clientY);(t||e.pointerType===`mouse`||e.buttons)&&Z(n.x,n.z)&&((t||e.buttons)&&(I.value.x=n.x,I.value.y=n.z),U.dx=n.x-U.x,U.dz=n.z-U.z,U.x=n.x,U.z=n.z,U.last=X,(t||X>=rn)&&(Le(n.x,n.z,t?.57:.19,t?.016:.011),rn=X+.048))}function In(e,t){X=t,F.value=X,be.value=1+.65*D.bass,xe.value=1+.55*D.high,ge.value=z(.16,.78,D.high);let n=1.65*Y.bass;if(me.value.set(-.48*n,.88*n),he.value.addScaledVector(me.value,e),kn(),O>0){if(X>=le){let[e,t]=Q(H.x+H.w*.16,H.z+H.h*.13);Le(e,t,.2+.48*O,.021),le=X+.14}O=0}if(cn(e),mn(e),I.value.z=R(I.value.z,1,Math.min(1,e*3)),X>=an){for(let e=0;e<3;e++){let t=X*1.77+e*V/3;Le(I.value.x+Math.cos(t)*1.6,I.value.y+Math.sin(t)*1.6,.08,.014)}an=X+.087}Pn(e),Sn(e),Je(e),En(e),xt(),E.setRenderTarget(ve),E.render(M,N),E.setRenderTarget(null),E.render(_e,N)}this.resizeStage=Fe,this.applyAudio=e=>{let t=e?.currentTrack,n=e?.audioEyes?.sessionId,r=e?.audioEyes?.input;(de&&t&&de!==t||fe&&n&&fe!==n||pe&&r&&pe!==r)&&(k||(k=!0,ue=X),Y.bass=Y.mid=Y.high=0,O=A.pending=j.pending=0,ce=A.active=j.active=!1),t&&(de=t),n&&(fe=n),r&&(pe=r);let i=e?.isPlaying===!0&&e?.analysis?.status===`fresh`?e.audioFeature?.animation:null,a=e=>Number.isFinite(e)?L(e,0,1):0;D.bass=a(i?.bass),D.mid=a(i?.mid),D.high=Math.max(a(i?.high),.65*a(i?.hihat));let o=i?e.audioEyes?.live?.dynamics:null,s=i?e.audioFeature?.energy?.rms:0,{fast:c,baseline:l}=o?.envelope??{},u=Number.isFinite(s)?z(.012,.075,s):1,d=Number.isFinite(c)&&Number.isFinite(l)?z(.49,1.04,c/Math.max(.018,l)):1;for(let e of Object.keys(It)){let t=o?.normalizedBands?.[e];It[e]=(Number.isFinite(t)?a(t):D[e])*u*d}let f=a(i?.kick);On(A,a(i?.snare),.31),On(j,i?a(e.audioFeature?.beat?.onset):0,.35),i||(O=A.pending=j.pending=0),!ce&&f>=.32?(O=Math.max(O,f),ce=!0):f<.16&&(ce=!1)};let Ln=null;this.draw=()=>{let e=performance.now(),t=Ln===null?0:(e-Ln)/1e3;if(Ln=e,document.hidden||E.getContext().isContextLost())return;let n=t>=.25?0:L(t,0,.05);In(n,X+n)},ct(),Fe(),un(),qe();let Rn=e=>Fn(e),zn=e=>Fn(e,!0);this.input=new AbortController,w.addEventListener(`pointermove`,Rn,{signal:this.input.signal}),w.addEventListener(`pointerdown`,zn,{signal:this.input.signal})}updateWithAudioData(e){this.applyAudio?.(e)}render(){this.draw?.()}onWindowResize(){this.resizeStage?.()}dispose(){this.input?.abort(),this.draw=this.applyAudio=this.resizeStage=null;let e=new Set,t=new Set;for(let n of this.scenes)n.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)});for(let t of e)t.dispose();for(let e of t)e.dispose();for(let e of this.targets)e.dispose();for(let e of this.textures)e.dispose();this.scenes.length=0,this.targets.length=0,this.textures.clear(),this.renderer?.dispose(),this.renderer=null}};export{E as default};