import{B as e,Fr as t,It as n,Kt as r,Ur as i,_o as a,ca as o,co as s,lr as c,mn as l,pn as u,pr as d,sa as f,zr as p}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as m}from"./dist-DKq6-tu0.js";import{a as h,i as g,n as _,r as v,t as y}from"./GUIHelper-BEGkF_Fq.js";import{t as b}from"./PlaybackClock-iynMHsD5.js";import{i as x,n as S,r as C}from"./VisualizationApp-CO92nW_H.js";import{n as w,t as T}from"./AnimationInputListeners-De6hKk6V.js";var E={星空与星云:[[`starDensity`,`背景星点密度`,1,0,2,.01],[`starLight`,`背景星光亮度`,1,0,2,.01],[`nebulaLight`,`星云亮度`,1,0,2,.01]],星雨与运动:[[`angle`,`倾角（°）`,36,5,78,1],[`density`,`星雨密度`,1,.1,2,.01],[`speed`,`飞行速度`,1,.25,1.8,.01],[`trail`,`尾迹长度`,1,.35,1.65,.01],[`rainSize`,`星雨粗细`,1,.35,2.4,.01],[`rainLight`,`星雨亮度`,1,0,2,.01]],流星与星爆:[[`cometFrequency`,`常规流星发射频率`,1,0,2.5,.01],[`cometSize`,`流星粗细`,1,.35,2,.01],[`cometLight`,`流星亮度`,1,0,2,.01],[`sparkLight`,`星屑亮度`,1,0,2,.01],[`burstStrength`,`星爆强度`,1,0,2,.01],[`glow`,`柔光强度`,1,0,2,.01]],音频响应与色彩:[[`response`,`音乐响应`,1,0,1.5,.01],[`hueRange`,`色相变化范围（°）`,260,0,360,1],[`colorReactivity`,`音频变色强度`,1,0,3,.05],[`saturationBoost`,`低频饱和增强`,.53,0,2,.01],[`audioBrightness`,`音频亮度增强`,.22,0,1,.01]]},D=Object.values(E).flat(),O=e=>Number.isFinite(e)?c.clamp(e,0,1):0,ee=35e3,te=3580;function k(c,m,h){let g=new f,_=new t(-1,1,1,-1,.1,200);_.position.z=100;let v=1e3,y,b,x=0,S=34333;function C(){return S=Math.imul(S,1664525)+1013904223>>>0,S/4294967296}let w=(e,t)=>e+(t-e)*C(),T=e=>Math.min(1,Math.max(0,e)),E=2*Math.PI,D={uT:{value:0},uPx:{value:1},uWH:{value:new s},uHue:{value:0},uSat:{value:1},uColorLight:{value:1},uStarLight:{value:1},uNebulaLight:{value:1},uGlow:{value:1}},k=`
uniform float uT,uPx,uHue,uSat,uColorLight,uStarLight,uNebulaLight,uGlow;
uniform vec2 uWH;
float bell(float x){return exp(-x*x);}
vec3 hslToRgb(float h,float s,float l){
 vec3 k=clamp(abs(fract(h+vec3(0.,.6666667,.3333333))*6.-3.)-1.,0.,1.);
 return l+(k-.5)*(1.-abs(2.*l-1.))*clamp(s,0.,1.);
}
vec3 tint(vec3 rgb,float weight,float baseSat){
 float hi=max(rgb.r,max(rgb.g,rgb.b)),lo=min(rgb.r,min(rgb.g,rgb.b));
 float d=hi-lo,l=(hi+lo)*.5;
 if(d<.00001)return rgb;
 float h;
 if(hi==rgb.r)h=(rgb.g-rgb.b)/d;
 else if(hi==rgb.g)h=(rgb.b-rgb.r)/d+2.;
 else h=(rgb.r-rgb.g)/d+4.;
 float s=d/max(.00001,1.-abs(2.*l-1.));
 return hslToRgb(h/6.+uHue*weight,s*baseSat*mix(1.,uSat,weight),l);
}
vec3 hue(float h,float s){
 return hslToRgb(h,s*uSat,.5);
}
vec4 emittedLight(vec3 rgb){
 rgb=max(rgb*uColorLight,vec3(0.));
 float peak=max(rgb.r,max(rgb.g,rgb.b));
 // Keep the radiance ratio when a bright core exceeds the display range.
 return vec4(rgb/max(1.,peak),min(1.,peak));
}
float hash(vec2 p){
 vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);
}
float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`;function A(e,t,n=!0){return new o({uniforms:D,vertexShader:k+e,fragmentShader:k+t,transparent:n,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1,blending:n?2:0,side:2,forceSinglePass:!0})}let j=new p(2,2),ne=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,re=A(ne,`
varying vec2 v;
float fb(vec2 p){
 float x=0.,a=.52;
 for(int i=0;i<6;i++){x+=a*noise2(p);p=mat2(1.62,1.31,-1.31,1.62)*p+13.7;a*=.5;} return x;
}
void main(){
 vec2 p=v*vec2(uWH.x/uWH.y,1.);
 float h=fb(4.*p+1.);
 float k=fb(p*9.+3.*h);
 float q=fb(36.*p+2.*k);
 float d=abs(h+.115*k+.045*q-.548);
 float m=pow(smoothstep(.41,.78,fb(5.*p-2.4)),2.);
 float b=(.04*exp(-15.*d)+.36*exp(-128.*d)+1.3*exp(-620.*d))*m*pow(q*1.9,3.);
 vec3 c=mix(vec3(.012,.28,1.),vec3(.65,.014,.94),smoothstep(.25,.69,k));
 gl_FragColor=vec4(vec3(.001,.002,.009)+vec3(.012,.02,.065)*pow(h,3.)+c*b,1.);
}`,!1),M=new f;M.add(new d(j,re));let N=new a(1,1,{depthBuffer:!1}),P=new d(j,new o({uniforms:{...D,tex:{value:N.texture}},vertexShader:ne,fragmentShader:k+`varying vec2 v;uniform sampler2D tex;
void main(){
 vec3 base=texture2D(tex,v).rgb;
 vec3 rgb=tint(base,.5,.76)*uNebulaLight*mix(1.,uColorLight,.45);
 gl_FragColor=vec4(rgb/max(1.,max(rgb.r,max(rgb.g,rgb.b))),1.);
}`,depthWrite:!1,depthTest:!1}));P.frustumCulled=!1,g.add(P);let F=new e,ie=[];for(let e=0;e<ee;e++)ie.push(C(),C(),C());F.setAttribute(`position`,new r(ie,3));let I=new i(F,A(`
varying vec3 c;varying float big;
void main(){
 float z=position.z;big=pow(z,62.);
 gl_Position=vec4(position.xy*2.-1.,.9,1.);
 float a=hash(position.xy*824.);
 gl_PointSize=max(2.,(1.35+z*z*1.6+big*12.)/uPx);
 vec3 base=mix(vec3(.43,.62,1.),vec3(1.,.84,.97),a);
 c=tint(base,.8,.72)*uStarLight*(.11+.48*z*z+big*.8)*(.84+.16*sin(uT*(.4+a*2.)+z*413.));
}`,`
varying vec3 c;varying float big;
void main(){
 vec2 p=gl_PointCoord*2.-1.;float r=length(p);
 float l=bell(r*(3.2+big*4.))+big*(.15*bell(r*2.)+.34*(bell(p.x*22.)+bell(p.y*22.))*bell(r*2.7));
 gl_FragColor=emittedLight(c*l);
}`));I.frustumCulled=!1,I.renderOrder=1,g.add(I);function L(e,t,r){let i=new l;i.setAttribute(`position`,j.attributes.position),i.setIndex(j.index);let a=[`A`,`B`].map(t=>{let r=new u(new Float32Array(e*4),4).setUsage(n);return i.setAttribute(t,r),r}),o=`varying vec2 loc;varying vec4 shape;varying vec3 color;varying vec3 edge;`,s=A(o+`
 attribute vec4 A,B;
 void main(){
  float w=A.z,L=A.w,margin=4.6*w+uPx*1.45;
  vec2 tangent=vec2(sin(B.x),cos(B.x)),normal=vec2(tangent.y,-tangent.x);
  float d=mix(-margin,L+margin,position.x*.5+.5);
  float y=position.y*margin;
  vec2 q=A.xy-tangent*d+normal*y;
  gl_Position=vec4(q/uWH*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  loc=vec2(d,y);shape=vec4(w,L,B.z,B.w);
  float h=B.y+uHue*(.68+.32*min(w*.3,1.));
  color=hue(h,.72);edge=hue(h+(B.y<.65?.086:-.078),.82);
 }`,o+t),c=new d(i,s);c.frustumCulled=!1,c.renderOrder=r,g.add(c);let f=0;return{emit(t,n,r,i,o,s,c,l=0){f>=e||(a[0].setXYZW(f,t,n,r,i),a[1].setXYZW(f++,o,s,c,l))},flush(){i.instanceCount=f;for(let e of a)e.needsUpdate=!0;f=0}}}let R=L(3600,`
void main(){
 float w=shape.x,L=shape.y,x=loc.x,y=loc.y,p=clamp(x/L,0.,1.);
 float aa=uPx*.56, ww=max(aa,w);
 float head=bell(length(vec2(x*.76,y))/ww);
 float stroke=max(aa,w*(.19+.29*exp(-x*x/(w*w*10.)))*(1.-.78*p));
 float tail=bell(y/stroke)*pow(1.-p,1.24)*smoothstep(-ww,0.,x);
 float glow=bell(length(vec2(x*.68,y))/(ww*2.25));
 vec3 c=mix(color,edge,p*.82)*(.89*tail+head+.31*glow*uGlow)+vec3(.85,.93,1.)*(.62*head+.23*tail);
 gl_FragColor=emittedLight(c*shape.z);
}`,2),z=L(64,`
float n1(float x){float i=floor(x),f=fract(x);return mix(hash(vec2(i,3.2)),hash(vec2(i+1.,3.2)),f*f*(3.-2.*f))-.5;}
void main(){
 float w=shape.x,L=shape.y,seed=shape.w;
 float x=loc.x/w,y=loc.y/w,p=clamp(loc.x/L,0.,1.);
 float z=max(x,0.),q=seed+z*1.06-uT*7.;
 float noise=n1(q)*.31+n1(q*2.6)*.13+n1(q*5.4)*.06;
 float m=(.05+.95*smoothstep(0.,7.,z))*(1.-.69*p);
 float center=m*(noise+.21*n1(seed+z*.52-uT*3.));
 float a=abs(y-center),aa=.48*uPx/w;
 float r=length(vec2(x*.81,y));
 float drop=length(vec2(x*(x<0.?.89:.57),y));
 float shell=1.+.06*sin(atan(y,x+.0001)*5.+seed+uT*5.)+.13*n1(q+seed);
 float bulb=1.-smoothstep(.26,1.13,drop/shell);
 float plasma=bell(r*.78)+.32*bell(r*.42);
 float taper=pow(1.-p,1.4)*smoothstep(-.85,.12,x);
 float line=(.31+.25*exp(-z*.4)+.09*n1(q))*(1.-.76*p);
 float body=bell(a/(line+aa))*taper;
 float wake=bell(a/(line*2.25+aa))*taper;
 float core=bell(a/(line*.62+aa))*taper;
 float strands=0.;
 for(int i=0;i<3;i++){
  float j=float(i),k=q*.57+13.4*j;
  float side=i==0?-1.:1.;
  float f=side*(.56+.42*j+.61*n1(k)+.19*n1(k*3.))*(.45+.55*smoothstep(0.,4.,z));
  float split=sin(z*(.48+j*.11)+seed+j*4.-uT*2.)*.36;
  float path=f+split;
  float thin=.065+.095*max(0.,.35+n1(k+11.));
  strands+=bell((y-path)/(thin+aa))*(.56+.86*n1(k+4.))*taper;
 }
 vec3 base=mix(color,edge,smoothstep(.1,.92,p));
 vec3 c=edge*(.46*plasma+.38*wake+.5*strands)*uGlow+base*(1.07*bulb+body+(.35*plasma+.45*wake+strands)*uGlow);
 c+=mix(color,vec3(1.),.72)*(1.27*bell(drop*1.63)+.94*core);
 gl_FragColor=emittedLight(c*shape.z);
}`,3),B=L(2600,`
void main(){
 float w=shape.x,L=shape.y,x=loc.x,y=loc.y;
 float d=length(vec2(x-clamp(x,0.,L),y));
 float f=bell(d/max(w,uPx*.6))*(1.-.72*clamp(x/L,0.,1.));
 gl_FragColor=emittedLight(((color+.39)*f+edge*.32*bell(d/(w*2.4))*uGlow)*shape.z);
}`,4),V=[],H=[],U=[],W=0,G=3.5,K=-2,q=0,ae=0,J=0,Y=0,oe=[.483,.46,.402,.531,.758,.821,.907,.108,.137],X=.516,Z=.866,se=()=>h.angle*Math.PI/180;function Q(e,t,n,r,i,a,o=5,s=0,c=1){H.length>=64&&H.shift(),H.push({x:e,y:t,r:n,hue:r,v:i,length:a,age:o,offset:s,radiance:c,seed:w(0,991)})}function ce(e){let t=se(),n=C()*930+30,r=w(0,y),i=Math.min(r/Math.sin(t),n/Math.cos(t)),a=e?w(11,19):w(3.6,9.5),o=C()<.54?X:Z,s=w(265,412)+a*11,c=r-(i+85)*Math.sin(t),l=n-(i+85)*Math.cos(t);Q(c,l,a,o,s,Math.min(895,a*w(30,50))),e&&C()<.32+.49*q&&Q(c+w(-56,54),l-w(45,136),a*.41,o+.026,s*.98,300)}function $(e,t,n,r=!1){if(n*=h.burstStrength,n<=0)return;U.length>=10&&U.shift();let i=r||C()<.72?X:Z,a={x:e,y:t,h:i,force:n,age:0,bits:[]};for(let e=0;e<72;e++)a.bits.push([C()*E,w(45,148),w(.36,1.56),w(.35,.84),w(6,28),w(-.033,.056)]);U.push(a);let o=w(6.3,11.6)*n,s=Math.min(1,n);if(Q(e,t,o,i,w(350,490),w(275,498)*Math.sqrt(s),0,0,s),n>1.14)for(let n=0;n<3;n++)Q(e,t,o*w(.18,.44),i+w(-.042,.05),w(275,448),w(121,276),0,(n-1.2)*.114)}function le(){V=[];for(let e=0;e<Math.min(te,Math.ceil(2220*y/1e3));e++){let e=C()**3.4;V.push({x:w(-180,y+20),y:w(-75,1100),z:e,r:.18+e*e*w(1.2,3.75),h:oe[Math.floor(C()*oe.length)],v:w(27,93)+e*w(88,229),l:w(6,37)+e*w(31,123),o:w(-.04,.04),ph:C()*E,opacity:w(.3,.78),rank:C()})}}function ue(){S=328173,H=[],U=[],W=0,G=3.5,K=-2,le(),Q(y*.621,570,16,X,470,626),Q(y*.83,245,11.6,Z,425,417),Q(y*.175,802,6.1,.873,365,221),y>950&&(Q(y*.252,310,8.9,.518,383,371),Q(y*.942,891,5.5,.472,350,285)),y>1450&&Q(y*.49,931,4.3,.848,302,231)}function de(e,t,n){let r=y;if(y=v*e/t,c.setDrawingBufferSize(e,t,n),b=v/Math.max(1,m.height),D.uWH.value.set(y,v),D.uPx.value=b,N.setSize(Math.max(1,m.width),Math.max(1,m.height)),c.setRenderTarget(N),c.render(M,_),c.setRenderTarget(null),!r)ue();else if(y!==r){let e=y/r;for(let t of[H,U])for(let n of t)n.x*=e;if(Math.abs(e-1)>=.15)le();else for(let t of V)t.x*=e}}function fe(e,t=!1){x+=e,D.uT.value=x,D.uStarLight.value=h.starLight*(1+.45*Y),D.uNebulaLight.value=h.nebulaLight,D.uGlow.value=h.glow;let n=Math.min(ee/2,Math.round(y*9.5));F.setDrawRange(0,Math.round(n*h.starDensity)),I.visible=h.starLight>0&&h.starDensity>0;let r=se(),i=h.density,a=1+J*.65,o=i*(.35+.43*q)/2,s=h.sparkLight*(1+.35*Y);for(let t of V){let n=r+t.o,i=e*t.v*a;t.x+=i*Math.sin(n),t.y+=i*Math.cos(n),(t.x>y+210||t.y>1210)&&(C()<y/(y+1e3*Math.tan(r))?(t.x=w(0,y),t.y=-22):(t.x=-22,t.y=w(0,1e3)));let s=T((o-t.rank)*30)*(.84+.16*Math.sin(t.ph+x*1.55));if(s>0&&h.rainLight>0){let e=t.r*h.rainSize;R.emit(t.x,t.y,e,t.l*h.trail*(1+.36*J),n,t.h,(t.opacity+.56*t.z)*s*Math.min(1,e/b+.27)*h.rainLight)}}let c=.59+y/1630;W+=e*(.55+q*2.3)*c*h.cometFrequency;let l=Math.min(64,Math.floor(W));W%=1;for(let e=0;e<l;e++)ce(C()<.23+q*.44);e>0&&(t?(G-=e,G<=0&&(G=w(3.5,6.5),$(y*w(.12,.77),v*w(.15,.67),w(.83,1.2)))):G=3.5);for(let t=H.length-1;t>=0;t--){let n=H[t],i=r+n.offset,o=Math.sin(i),c=Math.cos(i),l=e*n.v*a;n.x+=l*o,n.y+=l*c,n.age+=e;let u=Math.min(n.length*h.trail*(1+J*.36),n.age*n.v*1.28+3);if(n.x-u*o>y+115||n.y-u*c>1115||n.age>20){H.splice(t,1);continue}let d=n.r*h.cometSize*(.93+.07*Math.sin(x*11+n.seed))*(1+.24*ae);if(h.cometLight>0&&z.emit(n.x,n.y,d,u,i,n.hue,1.05*h.cometLight*n.radiance,n.seed),!(s<=0))for(let e=0;e<24;e++){let t=(e*.618034+n.seed+x*(.68+e%5*.12))%1,r=t*t*Math.min(u*.84,d*16),a=(e%2?1:-1)*d*(.36+t*(1.04+1.5*Math.sin(e*93+n.seed)));B.emit(n.x-o*r+c*a,n.y-c*r-o*a,d*(.038+e%3*.042),1+d*(.24+e%5*.65/5),i-a*.009,n.hue+.027,(1-t)*.85*s*n.radiance)}}for(let t=U.length-1;t>=0;t--){let n=U[t];n.age+=e;let r=n.age;if(r>.88){U.splice(t,1);continue}let i=Math.min(1,n.force);if(r<.19&&R.emit(n.x,n.y,(8+r*106)*n.force,1,0,n.h,3*(1-r/.19)*i),!(s<=0))for(let[e,t,a,o,c,l]of n.bits){let u=r/o;if(u>=1)continue;let d=t*(1-Math.exp(-3.16*u))*n.force;B.emit(n.x+Math.sin(e)*d,n.y+Math.cos(e)*d+r*r*22,a*(1.74-u)*Math.sqrt(i),c*(1-u)*i+.3,e,n.h+l,1.55*(1-u*u)*s*i)}}R.flush(),z.flush(),B.flush()}function pe(e){let t=O(e?.bass);q=T(O(e?.energy)*h.response),ae=T(t*h.response),J=T(O(e?.motion)*h.response),Y=T(O(e?.high)*h.response);let n=.36*O(e?.mid)+.64*O(e?.high);D.uHue.value=h.hueRange/360*T(n*h.response*h.colorReactivity),D.uSat.value=1+t*h.response*h.saturationBoost,D.uColorLight.value=1+h.audioBrightness*(.75*q+.25*t*h.response)}function me(e,t){let n=O(t);n<=0||h.response<=0||h.burstStrength<=0||e-K<=.28||($(y*w(.09,.83),w(126,712),(.35+1.05*Math.sqrt(n))*h.response),K=e)}return{resize:de,draw:fe,setAudio:pe,impact:me,resetImpact(){K=-2},render(){c.render(g,_)},manualBurst(e,t){$(e*y,t*v,1.2,!0)},setExternalBackgroundEnabled(e){P.visible=!e},reset(){x=0,pe(null),ue(),fe(0)},dispose(){let e=new Set;for(let t of[g,M])t.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material)}),t.clear();for(let t of e)t.dispose();N.dispose()}}}var A=class{static globalBackgroundPolicy=`inherit`;constructor(e,t={}){this.canvas=e,this.settings=Object.fromEntries(D.map(([e,,t])=>[e,t])),this.updateSettings(t),this.clock=new b,this.pending=[],this.playing=!1;try{this.renderer=new m({canvas:e,alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(66056,1),this.field=k(this.renderer,e,this.settings),this.onWindowResize(),this.resizeHandler=()=>this.onWindowResize(),x(e)||window.addEventListener(`resize`,this.resizeHandler),this.contextRestoreHandler=()=>{this.disposed||(this.renderer.setClearColor(66056,+!this.externalBackgroundEnabled),this.onWindowResize())},e.addEventListener(`webglcontextrestored`,this.contextRestoreHandler),this.pointerHandler=t=>{if(this.disposed||t.button!==0)return;let n=e.getBoundingClientRect();n.width&&n.height&&this.field.manualBurst((t.clientX-n.left)/n.width,(t.clientY-n.top)/n.height)},T(e,`pointerdown`,this.pointerHandler),this.setupGUI()}catch(e){throw this.dispose(),e}}setupGUI(){this.guiContainer=v(`AnimationLight18-gui-container`),this.scrollStyle=y(this.guiContainer.id),this.settingsButton=g(`AnimationLight18-settings-button`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new h({title:`18.星坠幻雨`,container:this.guiContainer}),this.gui.hide(),this.settingsButton.onclick=()=>this.gui.show(this.gui._hidden),this.controllers={};for(let[e,t]of Object.entries(E)){let n=this.gui.addFolder(e);for(let[e,r,i,a,o,s]of t)this.controllers[e]=n.add(this.settings,e,a,o,s).name(r).onChange(t=>{this.settings[e]=Number.isFinite(t)?c.clamp(t,a,o):i,this.playing||this.field.draw(0)})}}updateSettings(e){if(!this.disposed){for(let[t,,,n,r]of D)Number.isFinite(e?.[t])&&(this.settings[t]=c.clamp(e[t],n,r),this.controllers?.[t]?.updateDisplay());this.playing||this.field?.draw(0)}}onWindowResize(){if(this.disposed)return;let{width:e,height:t}=C(this.canvas);this.field.resize(e,t,S(this.canvas,()=>Math.min(window.devicePixelRatio||1,2,Math.sqrt(3145728/(e*t))))),this.field.draw(0)}setExternalBackgroundEnabled(e){this.disposed||(this.externalBackgroundEnabled=!!e,this.field.setExternalBackgroundEnabled(this.externalBackgroundEnabled))}setMusicPlayer(e){this.disposed||this.musicPlayer===e||(this.musicPlayer=e,this.resetState())}resetState(){this.disposed||(this.clock.reset(),this.cursor=this.session=this.playbackId=void 0,this.visualTime=void 0,this.seeking=!1,this.pending.length=0,this.playing=!1,this.field.reset())}updateWithAudioData(e,t){if(this.disposed)return;let n=(Number.isFinite(t)?t:performance.now())/1e3,r=n-(this.visualTime??n);this.visualTime=n;let i=r>0&&r<=.5?Math.min(.1,r):0,a=this.clock.update(e??null,n),o=e?.audioEyes,s=!a.mediaTime&&Number.isFinite(o?.timeSec)?o.timeSec:a.time,c=a.mediaTime&&Number.isFinite(e?.playback?.playbackRate)&&e.playback.playbackRate>0?e.playback.playbackRate:1,l=.15*c,u=o?.sessionId!=null&&this.session!==o.sessionId,d=o?.playbackId!=null&&this.playbackId!==o.playbackId,f=e?.playback?.seeking===!0,p=u||a.reason===`initial`||a.reason===`track`||a.reason===`seek`&&!(f&&this.seeking);this.seeking=f;let m=p||d||a.discontinuity;p?this.field.reset():(d||a.reason===`gap`)&&this.field.resetImpact(),o?.sessionId!=null&&(this.session=o.sessionId),o?.playbackId!=null&&(this.playbackId=o.playbackId);let h=e?.audioFeature?.animation;this.playing=a.playing&&e?.isPlaying===!0;let g=this.playing&&e.analysis?.status===`fresh`&&!!h,_=this.musicPlayer?.readLiveAudioEvents?.(this.cursor);this.cursor=_?.cursor??void 0,(!g||m||_?.status!==`ok`||_?.missed)&&(this.pending.length=0),this.field.setAudio(g?h:null);let v=d&&_?.cursor?.playbackId===o?.playbackId,y=!m&&_?.status===`ok`||v&&a.reason!==`gap`&&[`ok`,`reset`].includes(_?.status);if(g&&y&&!_.missed)for(let e of _.events)e.kind===`impact`&&e.band===`bass`&&Number.isFinite(e.strength)&&e.strength>0&&Number.isFinite(e.timeSec)&&e.timeSec>=s-l&&e.timeSec<=s+.5*c&&this.pending.push(e);for(let e of this.pending)e.timeSec<=s&&e.timeSec>=s-l&&this.field.impact(e.timeSec,e.strength);this.pending=this.pending.filter(e=>e.timeSec>s),this.field.draw((p?0:i)*this.settings.speed,e?.isPlaying!==!0)}render(){this.disposed||this.field.render()}dispose(){this.disposed||(this.disposed=!0,this.resizeHandler&&window.removeEventListener(`resize`,this.resizeHandler),this.contextRestoreHandler&&this.canvas.removeEventListener(`webglcontextrestored`,this.contextRestoreHandler),this.pointerHandler&&w(this.canvas,`pointerdown`,this.pointerHandler),_(this.settingsButton,this.guiContainer,this.gui),this.scrollStyle?.remove(),this.pending.length=0,this.musicPlayer=null,this.field?.dispose(),this.renderer?.dispose())}};export{A as default};