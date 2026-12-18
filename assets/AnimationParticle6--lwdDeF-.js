import{B as e,Fr as t,Gn as n,Lr as r,Q as i,Qn as a,Tr as o,Ui as s,Ur as c,_o as l,ca as u,co as ee,en as te,pr as d,qt as f,sa as p,si as ne,xt as re,z as ie,zr as ae}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as oe}from"./dist-DKq6-tu0.js";import{a as m,i as h,n as g,r as _}from"./GUIHelper-Cf4k5fLs.js";import{m as se,r as ce,s as le}from"./PerceptualColor-Btq19WJm.js";import{n as ue,r as de}from"./VisualizationApp-DTJNNXFw.js";var v=25e4,fe=2,y={count:16e4,flow:1.5,merge:1,speed:2,glow:1,silk:1,orange:`#ffad73`,pink:`#e9a6c6`,blue:`#70b9f0`,audioEnabled:!0},b=class{constructor(e,t={}){this.canvas=e,this.settings={...y,...t},this.resources=[];try{this.initialize(),this.setupGUI(),this.onWindowResize()}catch(e){throw this.dispose(),e}}initialize(){let{canvas:m,settings:h}=this,g=e=>(this.resources.push(e),e),_=m.getContext(`webgl2`,{antialias:!1,alpha:!0,powerPreference:`high-performance`});if(!_?.getExtension(`EXT_color_buffer_float`))throw Error(`色彩归来需要支持浮点渲染的 WebGL2 环境。`);let y=g(new oe({canvas:m,context:_,antialias:!1}));y.setClearColor(0,1),y.outputColorSpace=a;let b={energy:0,bass:0,mid:0,high:0,motion:0,kick:0},x=0,S=0,pe=null,C=0;function me(){S=0;for(let e of Object.keys(b))b[e]=0}let w=new p,T=new r(38,1,.1,100);T.position.z=10;let E=Math.ceil(Math.sqrt(v)),he=E*E,D=new Float32Array(he*4),ge=new Float32Array(he*3),O=42;function k(){return O=Math.imul(O,1664525)+1013904223>>>0,O/4294967296}for(let e=0;e<he;e++)D.set([k(),k(),k(),k()],e*4),ge.set([(e%E+.5)/E,(Math.floor(e/E)+.5)/E,0],e*3);let _e=g(new re(D,E,E,ne,f));_e.needsUpdate=!0;function ve(){return g(new l(E,E,{count:2,type:f,minFilter:o,magFilter:o,depthBuffer:!1,stencilBuffer:!1}))}let A=ve(),ye=ve(),be=!1,xe=-1,j=`
const float TAU=6.2831853;
float group(vec4 s){return floor(s.x*6.);}
float radial(vec4 s){return pow(fract(s.x*6.),1.12);}
float offsetAt(float g){return g<.5?.08:g<1.5?.91:g<2.5?.65:g<3.5?.28:g<4.5?.43:.78;}
float ageAt(float t,vec4 s){return fract(t/18.+offsetAt(group(s))+s.w*.022);}
float lifeAt(float age){return smoothstep(.015,.17,age)*(1.-smoothstep(.66,.99,age));}
float connection(float pair,float t,float m){
 float phase=t/18.;float peak=pair<.5?.43:.78;
 float pulse=pow(max(0.,cos((phase-peak)*TAU)),2.);
 return pulse*m;
}
vec3 anchorAt(float g,float t){
 vec3 c=g<.5?vec3(-1.23,.48,.1):g<1.5?vec3(1.25,.72,-.15):g<2.5?vec3(.25,-1.12,.2):g<3.5?vec3(-2.55,-.85,-.4):g<4.5?vec3(2.48,-.65,-.2):vec3(-.3,1.67,-.55);
 c.xy+=vec2(sin(t*.10+g*1.7)*.30,cos(t*.13+g*.9)*.21);
 return c;
}
vec3 centerAt(float g,float t,float m){
 float partner=g<.5?1.:g<1.5?0.:g<2.5?4.:g<4.5&&g>3.5?2.:g;
 float pair=(g<1.5)?0.:1.;float amount=connection(pair,t,m);
 return mix(anchorAt(g,t),anchorAt(partner,t),amount*.34);
}
float angleAt(float g,float t){return g*1.58+sin(t*.09+g)*.48;}
float scaleAt(float g){return g<.5?1.48:g<1.5?1.07:g<2.5?1.12:.65;}
vec3 rootAt(float g,float t,float m){float a=angleAt(g,t);return centerAt(g,t,m)+vec3(-sin(a)*.40,-cos(a)*.40,0.)*scaleAt(g);}
// 多尺度无散度流场。
vec3 curlWind(vec3 p,float t){
 vec3 k1=vec3(1.31,.71,-.92),k2=vec3(-.83,1.73,.61),k3=vec3(.57,-1.12,1.91),k4=vec3(2.17,1.61,-.79);
 return cross(k1,vec3(.32,.71,-.41))*cos(dot(k1,p)+t*.31)
 +cross(k2,vec3(-.61,.21,.53))*cos(dot(k2,p)-t*.22+1.7)*.56
 +cross(k3,vec3(.51,-.32,.17))*cos(dot(k3,p)+t*.19+4.1)*.37
 +cross(k4,vec3(-.17,.42,.38))*cos(dot(k4,p)-t*.27+2.3)*.18;
}
vec3 pairFlow(vec3 p,float t,float m){
 vec3 flow=vec3(0.);
 for(int j=0;j<2;j++){float a=j==0?0.:2.,b=j==0?1.:4.;
 vec3 mid=(rootAt(a,t,m)+rootAt(b,t,m))*.5;
 vec3 d=p-mid;float influence=exp(-dot(d,d)*.48)*connection(float(j),t,m);
 flow+=vec3(-d.y,d.x,sin(t*.23+d.x)*.2)*influence*.66;
 }return flow;
}
vec3 shapeAt(vec4 s,float t,float m){
 float g=group(s),r=radial(s),age=ageAt(t,s);
 float spread=smoothstep(.34,.87,age),grow=smoothstep(0.,.20,age);
 // 共享角度形成羽肋。
 float lane=floor(s.y*58.);float angle=(lane+.5)*TAU/58.;
 float a=mix(angle,s.y*TAU,smoothstep(.42,.9,s.w));
 float fan=a+r*2.8+sin(g+t*.13)*.46;
 float thick=mix(.17,.62,smoothstep(.4,.96,s.w));
 vec3 p=vec3(cos(fan)*r*(.76+spread*.58),r*r*2.04-.40,sin(fan)*r*thick);
 p.x+=sin(r*5.2+g+t*.14)*r*.43;
 p.y+=sin(a*2.+r*3.4)*r*.18;
 float rib=sin(r*11.-t*.44+lane*.37)*.035*r;
 p.x+=rib;p.z+=rib*.7;
 float jitter=mix(.012,.11,smoothstep(.44,.96,s.w));
 p+=vec3(sin(s.z*41.+s.w*7.),cos(s.z*31.),sin(s.y*29.))*jitter*(.35+r);
 float q=sqrt(-2.*log(max(.001,s.z))),coreWidth=.15*(1.-r);
 p+=vec3(cos(s.w*TAU)*q,sin(s.w*TAU)*q,sin(s.y*31.)*1.4)*coreWidth;
 p*=mix(.24,1.,grow)*(1.+spread*.42);
 float a0=angleAt(g,t);p.xy=mat2(cos(a0),-sin(a0),sin(a0),cos(a0))*p.xy;
 return p*scaleAt(g)+centerAt(g,t,m);
}
`,M={posTex:{value:A.textures[0]},velTex:{value:A.textures[1]},seedTex:{value:_e},t:{value:0},dt:{value:0},flow:{value:h.flow},merge:{value:h.merge},resetState:{value:1},count:{value:h.count}},Se=g(new s({glslVersion:te,uniforms:M,vertexShader:`precision highp float;in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`precision highp float;precision highp sampler2D;
uniform sampler2D posTex,velTex,seedTex;uniform float t,dt,flow,merge,count;uniform int resetState;
layout(location=0) out vec4 nextPos;layout(location=1) out vec4 nextVel;
`+j+`
void main(){ivec2 texel=ivec2(gl_FragCoord.xy);vec4 s=texelFetch(seedTex,texel,0);vec4 old=texelFetch(posTex,texel,0),oldV=texelFetch(velTex,texel,0);
 float id=float(texel.x+texel.y*textureSize(seedTex,0).x);if(id>=count){nextPos=vec4(0.,0.,0.,-2.);nextVel=vec4(0.);return;}
 float age=ageAt(t,s);vec3 target=shapeAt(s,t,merge);
 if(resetState==1||age+.5<old.w||old.w<0.){nextPos=vec4(target,age);nextVel=vec4(0.);return;}
 float r=radial(s),spread=smoothstep(.36,.84,age);
 vec3 wind=curlWind(old.xyz*1.12,t+group(s)*1.9);
 vec3 pull=(target-old.xyz)*(2.5-spread*1.15);
 vec3 velocity=(oldV.xyz+(pull+wind*flow*(.26+r*.58))*dt)*exp(-dt*1.65);
 velocity+=(curlWind(old.xyz*.58,t*.7)*merge*.12+pairFlow(old.xyz,t,merge))*dt;
 vec3 p=old.xyz+velocity*dt;
 float contact=0.;float ownGroup=group(s);
 for(int j=0;j<6;j++){float g=float(j);if(abs(g-ownGroup)>.5){vec3 offset=p-centerAt(g,t,merge);contact=max(contact,exp(-dot(offset,offset)*.7));}}
 float pigment=mix(oldV.w,contact,1.-exp(-dt*.7));
 nextPos=vec4(p,age);nextVel=vec4(velocity,pigment);
}`})),Ce=new p,we=new t(-1,1,1,-1,0,1);Ce.add(new d(g(new ae(2,2)),Se));function Te(e){M.posTex.value=A.textures[0],M.velTex.value=A.textures[1],M.t.value=x,M.dt.value=e,M.flow.value=h.flow+b.motion*1.2,M.merge.value=h.merge,M.count.value=h.count,M.resetState.value=+(!be||xe!==C),y.setRenderTarget(ye),y.render(Ce,we),[A,ye]=[ye,A],be=!0,xe=C}let N=g(new e);N.setAttribute(`position`,new ie(ge,3)),N.setDrawRange(0,h.count);let P={positions:{value:A.textures[0]},velocities:{value:A.textures[1]},seeds:{value:_e},t:{value:0},merge:{value:h.merge},px:{value:1},density:{value:1},kick:{value:0},ca:{value:new i},cb:{value:new i},cc:{value:new i}},Ee=g(new u({uniforms:P,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:j+`
uniform sampler2D positions,velocities,seeds;uniform float t,merge,px,density,kick;uniform vec3 ca,cb,cc;varying vec3 col;varying float alpha,soft;
vec3 palette(float g){return mod(g,3.)<.5?ca:(mod(g,3.)<1.5?cb:cc);}
void main(){vec2 uv=position.xy;vec4 state=texture2D(positions,uv),s=texture2D(seeds,uv),vel=texture2D(velocities,uv);float g=group(s),r=radial(s),age=state.w;
 vec3 p=state.xyz-vel.xyz*s.z*.9*smoothstep(.48,.8,s.w);float envelope=lifeAt(age);
 vec3 root=palette(g);vec3 rim=mix(cc,cb,.35+.25*sin(g));col=mix(root,rim,smoothstep(.20,.98,r)*.87);
 vec3 exchanged=vec3(0.);float weights=0.;for(int j=0;j<6;j++){float n=float(j);vec3 offset=p-centerAt(n,t,merge);float w=exp(-dot(offset,offset));exchanged+=palette(n)*w;weights+=w;}
 col=mix(col,exchanged/max(weights,.0001),vel.w*merge*.52);col=mix(col,vec3(.93,.85,.81),pow(1.-r,5.)*.08);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 soft=step(.72,s.w);float size=mix(1.15,7.,soft);size=mix(size,14.,step(.94,s.w));
 gl_PointSize=clamp(size*px*10./(-mv.z),.65,12.);
 alpha=envelope*(.25+.30*(1.-r))*mix(1.,.10,soft)*density;
 alpha*=mix(1.,.34,step(.94,s.w));alpha*=1.+kick*.65*pow(1.-r,3.);
}`,fragmentShader:`varying vec3 col;varying float alpha,soft;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=exp(-r*r*mix(3.,4.5,soft))*(1.-smoothstep(.6,1.,r))*alpha;gl_FragColor=vec4(col,a);}`})),De=new c(N,Ee);De.frustumCulled=!1,w.add(De);let F=Array.from({length:4},()=>g(new l(E,E,{type:f,minFilter:o,magFilter:o,depthBuffer:!1}))),I=g(new u({uniforms:{src:{value:null}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D src;varying vec2 v;void main(){gl_FragColor=texture2D(src,v);}`})),L=new p;L.add(new d(g(new ae(2,2)),I));let R=-100,z=-1;function Oe(){let e=z!==C;if(!(!e&&x-R<.46)){if(e)for(let e of F)I.uniforms.src.value=A.textures[0],y.setRenderTarget(e),y.render(L,we);else{let e=F.pop();F.unshift(e),I.uniforms.src.value=A.textures[0],y.setRenderTarget(e),y.render(L,we)}z=C,R=x}}let B=Math.floor(2600*fe*(v/85e3)**.35),V=new Float32Array(B*12*2*3);for(let e=0;e<B;e++){let t=(Math.imul(e,15427)>>>0)%2e4;for(let n=0;n<24;n++){let r=(e*12*2+n)*3;V[r]=(t%E+.5)/E,V[r+1]=(Math.floor(t/E)+.5)/E,V[r+2]=(Math.floor(n/2)+n%2)/12}}let H=g(new e);H.setAttribute(`position`,new ie(V,3));let U={positions:P.positions,seeds:P.seeds,ca:P.ca,cb:P.cb,cc:P.cc,h0:{value:F[0].texture},h1:{value:F[1].texture},h2:{value:F[2].texture},h3:{value:F[3].texture},historyBlend:{value:0},silk:{value:h.silk}},ke=g(new u({uniforms:U,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:j+`
 uniform sampler2D positions,seeds,h0,h1,h2,h3;uniform float historyBlend,silk;uniform vec3 ca,cb,cc;varying vec3 color;varying float opacity;
 vec4 fetchPath(float i,vec2 uv){if(i<.5)return texture2D(positions,uv);if(i<1.5)return texture2D(h0,uv);if(i<2.5)return texture2D(h1,uv);if(i<3.5)return texture2D(h2,uv);return texture2D(h3,uv);}
 vec3 cm(vec3 a,vec3 b,vec3 c,vec3 d,float f){return .5*((2.*b)+(-a+c)*f+(2.*a-5.*b+4.*c-d)*f*f+(-a+3.*b-3.*c+d)*f*f*f);}
 void main(){vec2 uv=position.xy;float along=position.z;
 vec4 s=texture2D(seeds,uv),head=texture2D(positions,uv);
 // 历史帧之间连续插值。
 float x=along*3.;float index=0.,f=0.;if(x<=historyBlend){f=x/max(.0001,historyBlend);}else{float q=x-historyBlend;index=1.+floor(q);f=fract(q);index=min(index,3.);if(q>=3.)f=1.;}
 vec4 b=fetchPath(index,uv),c=fetchPath(index+1.,uv);
 vec3 a=fetchPath(max(0.,index-1.),uv).xyz,d=fetchPath(index+2.,uv).xyz;
 vec3 p=cm(a,b.xyz,c.xyz,d,f);
 float valid=step(b.w,head.w+.03)*step(c.w,head.w+.03)*step(0.,b.w)*step(0.,c.w);
 float g=group(s),r=radial(s);vec3 base=mod(g,3.)<.5?ca:mod(g,3.)<1.5?cb:cc;
 color=mix(base,mix(cc,cb,.5),smoothstep(.14,.94,r)*.72);
 opacity=lifeAt(head.w)*valid*(1.-along)*(.022+.045*r)*silk;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`varying vec3 color;varying float opacity;void main(){gl_FragColor=vec4(color,opacity);}`})),W=new n(H,ke);W.frustumCulled=!1,w.add(W);let Ae=14e3,G=new Float32Array(Ae*3);for(let e=0;e<G.length;e++)G[e]=k();let K=g(new e);K.setAttribute(`position`,new ie(G,3));let je=[];for(let e=0;e<6;e++){let t=[];for(let n=0;n<2e4;n++){let r=D[n*4]*6;Math.floor(r)===e&&t.push({i:n,score:r%1+.04*(1-D[n*4+2])})}t.sort((e,t)=>e.score-t.score);for(let{i:e}of t.slice(0,4))je.push(new ee((e%E+.5)/E,(Math.floor(e/E)+.5)/E))}let Me=g(new u({uniforms:{...P,rootUV:{value:je}},transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:j+`
 uniform float t,merge,px,density;uniform vec3 ca,cb,cc;uniform sampler2D positions;uniform vec2 rootUV[24];varying vec3 color;varying float opacity;
 vec3 liveRoot(float g){int i=int(g)*4;return (texture2D(positions,rootUV[i]).xyz+texture2D(positions,rootUV[i+1]).xyz+texture2D(positions,rootUV[i+2]).xyz+texture2D(positions,rootUV[i+3]).xyz)*.25;}
 void main(){vec3 s=position;float pair=step(.5,s.z),a=pair<.5?0.:2.,b=pair<.5?1.:4.;float u=s.x;
 vec3 A=liveRoot(a),B=liveRoot(b);float amount=connection(pair,t,merge);
 float alive=lifeAt(fract(t/18.+offsetAt(a)))*lifeAt(fract(t/18.+offsetAt(b)));
 float reach=1.-smoothstep(2.0,3.35,length(B-A));
 vec3 mid=(A+B)*.5;vec3 turn=curlWind(mid*.7,t*.9+pair*3.)*.34;
 vec3 control1=mix(A,B,.32)+turn,control2=mix(A,B,.70)-turn*.45;
 float v=1.-u;vec3 p=v*v*v*A+3.*v*v*u*control1+3.*v*u*u*control2+u*u*u*B;
 float lane=floor(s.y*30.);float angle=(lane+.5)*TAU/30.+u*4.0+t*.13;
 float tube=(.020+.18*amount)*sin(u*3.141593)*sqrt(fract(s.y*30.));
 p+=vec3(cos(angle),sin(angle),sin(angle+u*3.))*tube;
 p.xy+=vec2(sin(u*TAU*1.2+lane*.15+t*.18),cos(u*TAU+lane*.2-t*.12))*.045*sin(u*3.141593);
 p+=vec3(sin(s.y*871.),cos(s.z*717.),sin(s.z*319.))*.018*sin(u*3.141593);
 float middle=pow(sin(u*3.141593),2.);
 // 分离时从中部断开。
 float tear=1.-middle*(1.-smoothstep(.10,.60,amount));
 opacity=amount*reach*alive*tear*(.045+.055*(1.-middle))*density*mix(1.,.32,step(.78,s.y));
 vec3 colA=pair<.5?ca:cc,colB=cb;
 color=mix(colA,colB,smoothstep(.08,.92,u));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(mix(1.2,7.,step(.78,s.y))*px,.8,8.);
 }`,fragmentShader:`varying vec3 color;varying float opacity;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(color,opacity*exp(-r*r*3.5)*(1.-smoothstep(.55,1.,r)));}`})),q=new c(K,Me);q.frustumCulled=!1,w.add(q);function Ne(){let e=Math.min(B,Math.floor(2600*h.silk*(h.count/85e3)**.35));if(W.visible=e>0,W.visible){Oe();for(let e=0;e<4;e++)U[`h`+e].value=F[e].texture;U.historyBlend.value=Math.min(1,Math.max(0,(x-R)/.46)),U.silk.value=h.silk,H.setDrawRange(0,e*12*2)}else z=-1;q.visible=h.merge>0,q.visible&&K.setDrawRange(0,Math.min(Ae,Math.floor(1e4*Math.sqrt(h.count/85e3))))}let J=g(new l(1,1,{depthBuffer:!1})),Y=g(new l(1,1,{depthBuffer:!1})),Pe=g(Y.clone()),X=new p,Fe=new t(-1,1,1,-1,0,1),Ie=`varying vec2 uvv;void main(){uvv=uv;gl_Position=vec4(position.xy,0.,1.);}`,Z=g(new u({uniforms:{src:{value:null},dir:{value:new ee}},vertexShader:Ie,fragmentShader:`uniform sampler2D src;uniform vec2 dir;varying vec2 uvv;void main(){vec4 c=texture2D(src,uvv)*.227027;c+=(texture2D(src,uvv+dir*1.384615)+texture2D(src,uvv-dir*1.384615))*.316216;c+=(texture2D(src,uvv+dir*3.230769)+texture2D(src,uvv-dir*3.230769))*.070270;gl_FragColor=c;}`})),Le=g(new u({uniforms:{src:{value:J.texture},bloom:{value:Pe.texture},strength:{value:h.glow},externalBackground:{value:!1}},vertexShader:Ie,fragmentShader:`
uniform sampler2D src,bloom;
uniform float strength;
uniform bool externalBackground;
varying vec2 uvv;
void main(){
  vec3 c=texture2D(src,uvv).rgb;
  if(strength>0.)c+=texture2D(bloom,uvv).rgb*strength*.9;
  float peak=max(c.r,max(c.g,c.b));
  if(peak>1.)c*=(1.+(1.-exp(-(peak-1.)/.62))*.35)/peak;
  peak=max(c.r,max(c.g,c.b));
  c*=(1.-exp(-peak*1.45))/max(peak,.00001);
  vec3 rgb=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c));
  // Preserve the emitted light over black with premultiplied alpha.
  float alpha=externalBackground?max(rgb.r,max(rgb.g,rgb.b)):1.;
  gl_FragColor=vec4(rgb,alpha);
}`})),Re=new d(g(new ae(2,2)),Z);X.add(Re);let Q=new ee;function ze(){let{width:e,height:t}=de(m);y.setPixelRatio(ue(m,()=>Math.min(window.devicePixelRatio||1,1.5))),y.setSize(e,t,!1),T.aspect=e/t,T.position.z=e<t?12.2/T.aspect:10.8,T.updateProjectionMatrix(),y.getDrawingBufferSize(Q),J.setSize(Q.x,Q.y),Y.setSize(Math.max(1,Q.x>>2),Math.max(1,Q.y>>2)),Pe.setSize(Y.width,Y.height),P.px.value=y.getPixelRatio()}let Be=``,Ve;function He(){let e=[h.orange,h.pink,h.blue],t=e.join();t!==Be&&(Ve=ce({a:e[0],b:e[1],c:e[2]}),Be=t),[`a`,`b`,`c`].forEach((e,t)=>{let n=Ve[e],r=[1,.78,1.18][t],i=(Math.sin(S*Math.PI*2+t*.8)*.16*Math.min(1,b.mid+b.high)+b.mid*.18+b.high*.3)*r,o=se(n[1],n[2],i),s=1+b.bass*.5,c=[Math.min(.92,n[0]+b.energy*.045),o[0]*s,o[1]*s],l=le(c);P[[`ca`,`cb`,`cc`][t]].value.setRGB(...l,a)})}let $=performance.now(),Ue=e=>{let t=Math.max(0,(e-$)/1e3),n=Math.min(t,.033);if($=e,document.hidden)return;let r=this.audioFrame,i=r?.analysis?.epoch,a=r?.playback?.seeking===!0,o=i!=null&&i!==pe;i!=null&&(pe=i),(a||o)&&me();let s=h.audioEnabled&&r?.isPlaying&&!a&&(!r.analysis||r.analysis.status===`fresh`)?r.audioFeature?.animation:null,c=o?0:Math.min(t,.1);for(let e of Object.keys(b)){let t=s?.[e];b[e]=s?Number.isFinite(t)?Math.max(0,t):0:b[e]*Math.exp(-c/.18),b[e]<1e-5&&(b[e]=0)}s&&b.mid+b.high>1e-4&&(S=(S+c*(b.mid*.13+b.high*.24))%1),!s&&b.mid===0&&b.high===0&&(S=0),N.setDrawRange(0,h.count),x+=n*h.speed,P.t.value=x,P.merge.value=h.merge,He(),P.kick.value=b.kick,Te(n*h.speed),P.positions.value=A.textures[0],P.velocities.value=A.textures[1],P.density.value=(85e3/h.count)**.55,Ne(),y.setRenderTarget(J),y.render(w,T),h.glow>0&&(Re.material=Z,Z.uniforms.src.value=J.texture,Z.uniforms.dir.value.set(1/Y.width,0),y.setRenderTarget(Y),y.render(X,Fe),Z.uniforms.src.value=Y.texture,Z.uniforms.dir.value.set(0,1/Y.height),y.setRenderTarget(Pe),y.render(X,Fe)),Re.material=Le,Le.uniforms.strength.value=h.glow,y.setRenderTarget(null),y.render(X,Fe)};this.renderer=y,this.setExternalBackgroundEnabled=e=>{Le.uniforms.externalBackground.value=e},this.camera=T,this.resizePasses=ze,this.drawFrame=()=>{_.isContextLost()||Ue(performance.now())},this.resetSimulation=()=>{x=0,C++,me()},this.restoreContext=()=>{C++,$=performance.now()},m.addEventListener(`webglcontextrestored`,this.restoreContext)}setupGUI(){let e=this.settings;this.guiContainer=_(`AnimationParticle6-gui-container`),this.settingsButton=h(`AnimationParticle6-settings-button`),this.settingsButton.setAttribute(`aria-label`,`色彩归来设置`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new m({title:`6.色彩归来`,container:this.guiContainer}),this.gui.add(e,`count`,2e4,v,5e3).name(`粒子数量`),this.gui.add(e,`flow`,0,3,.01).name(`流动强度`),this.gui.add(e,`merge`,0,2,.01).name(`融合程度`),this.gui.add(e,`speed`,.1,4,.01).name(`时间速度`),this.gui.add(e,`glow`,0,2,.01).name(`柔和辉光`),this.gui.add(e,`silk`,0,fe,.01).name(`细丝密度`),this.gui.addColor(e,`orange`).name(`橙色`),this.gui.addColor(e,`pink`).name(`粉色`),this.gui.addColor(e,`blue`).name(`蓝色`),this.gui.add(e,`audioEnabled`).name(`音频互动`),this.gui.hide();let t=!1;this.toggleGUI=()=>{t=!t,this.gui.show(t)},this.settingsButton.addEventListener(`click`,this.toggleGUI)}updateWithAudioData(e){this.disposed||(this.audioFrame=e)}render(){this.disposed||this.drawFrame()}onWindowResize(){this.disposed||this.resizePasses()}resetGuiDefaults(){this.resetSimulation()}dispose(){if(!this.disposed){for(this.disposed=!0,this.audioFrame=null,this.restoreContext&&this.canvas.removeEventListener(`webglcontextrestored`,this.restoreContext),this.toggleGUI&&this.settingsButton.removeEventListener(`click`,this.toggleGUI),g(this.settingsButton,this.guiContainer,this.gui);this.resources.length;)this.resources.pop().dispose();this.drawFrame=null,this.resizePasses=null,this.resetSimulation=null,this.setExternalBackgroundEnabled=null}}};export{b as default};