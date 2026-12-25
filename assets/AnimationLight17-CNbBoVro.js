import{B as e,Fr as t,Gi as n,It as r,J as i,Ka as a,Kt as o,Lr as s,Q as c,Qn as l,Tr as u,_o as d,_t as f,an as p,ba as m,br as h,ca as g,co as _,in as ee,jt as te,lo as v,lr as y,mn as ne,nn as re,pn as ie,pr as b,sa as ae,uo as oe,zr as se}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as x}from"./dist-DKq6-tu0.js";import{t as S}from"./PlaybackClock-iynMHsD5.js";import{a as C,i as w,n as ce,r as T,t as E}from"./GUIHelper-BEGkF_Fq.js";import{i as D,n as O,r as k}from"./VisualizationApp-CO92nW_H.js";var A=(...e)=>new v(...e),le=Math.PI,j=2*le,M=Math.random,N=(e,t)=>e+(t-e)*M(),P=e=>Number.isFinite(e)?Math.max(0,Math.min(1,e)):0,F=e=>({value:e}),I={光雨与水花:[[`amount`,`降雨密度`,1,2],[`splash`,`水花高度`,1,1.8],[`splashGlow`,`水花与涟漪光晕`,.85,1.8]],雨滴外观与运动:[[`dropSize`,`雨滴大小`,1,2.2,.25],[`fallSpeed`,`下落速度`,1,2.5,.25],[`trailLength`,`拖尾长度`,1,2.5],[`dropLight`,`雨滴亮度`,1,2],[`dropGlow`,`雨滴光晕`,.85,2]],雨滴颜色:[[`hueRange`,`色相变化范围（°）`,300,360,0,1],[`colorStrength`,`音频颜色响应强度`,1,2.5,0,.05]],红伞与倒影:[[`scale`,`红伞大小`,1,1.25,.75],[`mirror`,`路面倒影`,.8,1.5]],林间光影:[[`shine`,`全景泛光`,.85,1.8],[`fog`,`林间薄雾`,1,1.85],[`rays`,`林间光束`,.9,2],[`wind`,`枝叶风力`,1,1.8]]},L=Object.values(I).flat();function R(v,y){let x=new ae,S=new s(42,1,.04,74),C=new t(-1,1,1,-1,0,2);v.autoClear=!1,S.position.set(0,1.15,5.5);let w=(e,t,n={})=>new d(e,t,n),ce=w(2,2),T,E,D=0,O={refl:F(ce.texture),aspect:F(1),horizon:F(.5),H:F(4),tm:F(0),amount:F(1),waves:F(null),zoom:F(1),externalBackground:F(!1)},k=(e,t)=>new b(new se(2,2),new g({uniforms:t,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:e,depthTest:!1,depthWrite:!1})),I=`
float hash(vec2 a){vec3 p=fract(a.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}`,L,R,z,ue=0,de=[],fe=v.extensions.has(`EXT_color_buffer_float`)||v.extensions.has(`EXT_color_buffer_half_float`);if(fe){let e=()=>w(512,512,{type:ee,depthBuffer:!1,minFilter:u,magFilter:u});L=e(),R=e();for(let e of[L,R])v.setRenderTarget(e),v.clear();v.setRenderTarget(null),z=k(`varying vec2 v;uniform sampler2D field;uniform vec3 hits[16]; uniform int N;
 void main(){vec2 d=vec2(1./512.,0.);vec2 f=texture2D(field,v).rg;
 float lap=texture2D(field,v+d).r+texture2D(field,v-d).r+texture2D(field,v+d.yx).r+texture2D(field,v-d.yx).r-4.*f.x;
 float h=(2.*f.x-f.y+.45*lap)*.975+f.x*.024;
 for(int i=0;i<16;i++){if(i>=N)break;vec2 p=(v-hits[i].xy)*240.;h+=max(0.,1.-dot(p,p))*hits[i].z;}
 gl_FragColor=vec4(h,f.x,0.,1.)*smoothstep(0.,.025,min(min(v.x,v.y),min(1.-v.x,1.-v.y)));}`,{field:F(null),N:F(0),hits:F(Array.from({length:16},()=>A()))}),O.waves.value=L.texture}function pe(e){if(fe)for(ue+=e;ue>=1/48;){ue-=1/48;let e=z.material.uniforms;e.field.value=L.texture,e.N.value=Math.min(16,de.length);for(let t=0;t<e.N.value;t++)e.hits.value[t].copy(de.shift());v.setRenderTarget(R),v.render(z,C),[L,R]=[R,L],O.waves.value=L.texture}}let me=new ae,he=new ae,ge=w(1,1,{samples:4}),_e=w(1,1,{samples:4}),ve=!0,B={tm:O.tm,breeze:F(1),pulses:F(Array.from({length:4},()=>new _(-20,0)))};Object.assign(O,{canopyMap:F(ge.texture),fernMap:F(_e.texture),vapour:F(1),shaft:F(1),blue:F(0),rise:F(0)});let ye=`
varying vec3 W,N;
varying vec2 ST;
varying float hue;
uniform float tm,breeze;
uniform vec2 pulses[4];
float wind(vec3 p){
 float w=.16*sin(p.x*1.2+p.z*.5+1.31*tm)+.11*sin(p.z*2.-tm*2.4);
 for(int i=0;i<4;i++){float a=tm-pulses[i].x;
 float s=(a*7.-p.z-11.-p.x*.65);
 w+=pulses[i].y*exp(-.113*s*s)*sin(.75*s);}
 return w*breeze;
}`,be=new g({uniforms:B,side:2,vertexShader:ye+`void main(){W=position;N=normal;ST=uv;hue=0.;gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,fragmentShader:ye+I+`void main(){
 vec2 co=ST*vec2(51.,4.1);
 co.x+=2.*noise(co*.44)+.8*noise(co*.85);
 float b=noise(co)*.55+.3*noise(co*2.)+.15*noise(co*5.);
 vec3 n=normalize(N+(b-.46)*.87);
 vec3 dir=normalize(vec3(-W.x,2.,-3.1));
 float f=pow(max(0.,dot(dir,n)),1.7);
 float m=pow(1.-min(1.,abs(dot(n,normalize(cameraPosition-W)))),3.);
 float oc=.48+.57*smoothstep(.0,.65,W.y);
 vec3 col=(vec3(.011,.018,.026)+vec3(.122,.189,.244)*(f*.77+m*.56+.103)*(.075+1.95*b*b*b))*oc;
 gl_FragColor=vec4(col,(5.5-W.z)/72.);}`});function xe(e){return new g({side:2,uniforms:B,vertexShader:`
varying vec3 W,N;
varying vec2 ST;
varying float hue;
uniform float tm,breeze;
uniform vec2 pulses[4];
float wind(vec3 p){
 float w=.16*sin(p.x*1.2+p.z*.5+1.31*tm)+.11*sin(p.z*2.-tm*2.4);
 for(int i=0;i<4;i++){float a=tm-pulses[i].x;
 float s=(a*7.-p.z-11.-p.x*.65);
 w+=pulses[i].y*exp(-.113*s*s)*sin(.75*s);}
 return w*breeze;
}
 attribute vec4 root,axis,side;
 void main(){
 W=root.xyz+axis.xyz*uv.y+side.xyz*position.x;
 N=normalize(cross(axis.xyz,side.xyz));ST=uv;hue=root.w;
 ${e?`float w=wind(root.xyz);
 W.x+=w*(axis.w+uv.y*side.w);W.y+=.46*w*axis.w+.32*side.w*uv.y*breeze*sin(4.3*tm+hue*23.);
 W.z+=.16*w*axis.w;`:``}
 gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
 }`,fragmentShader:ye+`
 void main(){
 float back=abs(dot(normalize(vec3(-W.x,3.,-4.)),N));
 float rim=pow(abs(sin(hue*32.+W.y*1.5)),8.);
 float spec=pow(abs(dot(normalize(vec3(-.25*W.x,1.,.2)),N)),14.);
 float oc=clamp(W.y*2.+.18,0.,1.);
 vec3 c=vec3(.005,.015,.023)+vec3(.073,.174,.187)*(.13+back*.83+rim*.31)*(.26+.75*hue)*(.3+.75*ST.y)*oc;
 c+=vec3(.28,.49,.58)*spec*(.08+.40*rim)*ST.y;
 if(W.y<.042&&hue>.48)c=mix(c,vec3(.19,.111,.054),.36+.41*hue);
 gl_FragColor=vec4(c,(5.5-W.z)/72.);}`})}function Se(){let t=170417;function n(e=0,n=1){return t=Math.imul(t,1664525)+1013904223>>>0,e+(n-e)*t/4294967296}let r=[],i=[],a=[],s=[],c=[[[],[],[]],[[],[],[]]];function l(e,r,i,a,o){if(e.y>1.4+(5.5-e.z)*.89||Math.abs(e.x)>(5.5-e.z)*.97+.5||e.z>3.6)return;let s=A(-r.z,n(-.77,.77)*r.length(),r.x).normalize().multiplyScalar(i);a&&(t>>>8)%10>=5&&(a=0);let l=c[a];l[0].push(e.x,e.y,e.z,n()),l[1].push(r.x,r.y,r.z,o),l[2].push(s.x,s.y,s.z,a?r.length()*.35:0)}function u(e,t,o,c=!1){let l=A(0,0,1),u=0,d=n(0,10);for(let n=0;n<e.length;n++){let f=e[n],p=e[Math.min(n+1,e.length-1)].clone().sub(e[Math.max(0,n-1)]).normalize(),m=A().crossVectors(p,l).normalize();l=A().crossVectors(m,p).normalize(),n&&(u+=f.distanceTo(e[n-1]));for(let e=0;e<=o;e++){let p=j*e/o,h=m.clone().multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)),g=t[n]*(1+.085*Math.sin(p*5+d+u*.84)+.042*Math.sin(9*p+u)+(c?.28*Math.max(0,Math.cos(6*p+d))**3*Math.exp(-n*.46):0)),_=r.length/3;if(r.push(f.x+g*h.x,f.y+g*h.y,f.z+g*h.z),i.push(h.x,h.y,h.z),a.push(p*t[0]+d,u),e<o&&n){let e=_-o-1;s.push(e,e+1,_,e+1,_+1,_)}}}}function d(e,t,r){let i=r?48:22;for(let a=0;a<i;a++){let i=n(0,j),a=t*Math.sqrt(n()),o=e.clone().add(A(a*Math.cos(i),n(-.32,.32)*t,a*Math.sin(i))),s=n(.058,.165)*(r?1:1.58);l(o,A(Math.cos(i)*s,n(-1.32,.32)*s,Math.sin(i)*s),s*n(.17,.365),+!!r,r?.06:0)}}function f(e,t,r,i,a,o){let s=[e],c=[i],l=o?6:4,p=t.clone().normalize(),m=e;for(let e=1;e<=l;e++)p.add(A(n(-.31,.31),n(-.16,.26),n(-.31,.31))).normalize(),m=m.clone().addScaledVector(p,r/l),s.push(m),c.push(i*(1-.86*e/l));if(u(s,c,i>.085?8:4),a>0)for(let e=0;e<3;e++){let t=s[e===0?l:Math.floor(n(.38,.89)*l)],c=n(0,j);f(t,p.clone().multiplyScalar(.64).add(A(Math.cos(c),n(-.49,.71),Math.sin(c))),r*n(.39,.71),i*n(.26,.51),a-1,o)}else d(m,o?.34:.47,o&&m.z>-4),o&&d(s[4],.3,!1)}function p(e,t,r,i,a){let o=a===2,s=o?22:13,c=[],l=[],d=n(-.16,.16),p=n(0,6),m=n(0,7);for(let a=0;a<=s;a++){let o=a/s,u=i*o-.095,f=A(e+d*u+r*.51*(Math.sin(p+7*o)-Math.sin(p))+r*n(-.068,.068),u,t+r*.61*Math.sin(m+6*o));c.push(f),l.push(r*(1-.93*o+.68*Math.exp(-u*2.92))*(1+n(-.07,.07)))}if(u(c,l,o?17:8,!0),a>0)for(let e=0;e<8;e++){let e=n(0,j),t=A(Math.cos(e),0,Math.sin(e)),i=c[0].clone(),a=i.clone().addScaledVector(t,r*.91);a.y=r*.79;let o=i.clone().addScaledVector(t,r*n(2.36,4.25));o.y=-.04,u([c[1],a,a.clone().lerp(o,.56).add(A(n(-.07,.07),-.06,n(-.08,.08))),o],[r*.57,r*.47,r*.23,.008],6)}let h=o?n(1.62,2.38):n(1.5,3.05);for(let l=0;l<(o?10:a?7:5);l++){let u=h+l*n(.42,.69);if(u>i*.95||u>1.15+(5.5-t)*.86+1)continue;let d=c[Math.min(s,Math.round(u/i*s))],m=l===0?(e<0?0:le)+n(-.65,.65):p+l*2.4,g=n(1.23,2.67)*(o?1.08:1);Math.cos(m)*e<0&&(g=Math.min(g,Math.abs(e)*(.46+.21*Math.min(1,u/6)))),f(d,A(Math.cos(m),n(.04,.85),Math.sin(m)),g,r*n(.21,.42),a,o)}}for(let e of[-1,1]){for(let t=0;t<13;t++){let r=[4.77,6.85,9.42,12.5,15.8][t]??15+(t-4)*3.6;p(e*(t===0?2.73:n(2.48,3.32)),5.5-r+n(-.44,.54),t===0?.356:n(.17,.39),n(8.8,13.4),t<4?2:+(t<8))}for(let t=0;t<92;t++){let r=n(6.8,47);p(n(3.67,Math.max(4.1,Math.min(20,r*.87)))*e,5.5-r,n(.07,.305),n(6.3,16),+(t<14))}for(let t=0;t<520;t++){let r=n(-16,2.92),i=e*(n(1.89,4.6)+.094*Math.sin(r*2.4)),a=A(i,0,r),o=n(.08,.45)*(Math.abs(i)<2.24?.42:1);for(let e=0;e<13;e++){let e=n(0,j),t=n(.25,1.1)*o;l(a,A(t*Math.sin(e),o*n(.53,1.68),t*Math.cos(e)),o*n(.028,.129),+(r>-4),0)}if(t%3==0)for(let e=0;e<5;e++){let e=n(0,j),t=A(Math.sin(e),0,Math.cos(e)),r=A(t.z,0,-t.x);for(let e=1;e<10;e++){let i=e/10,s=a.clone().addScaledVector(t,i*o*1.85);s.y=o*(2.54*i-1.86*i*i);for(let e of[-1,1])l(s,r.clone().multiplyScalar(e*o*(.47-.38*i)).addScaledVector(t,.22*o).add(A(0,n(-.04,.04),0)),o*.041,0,0)}}}for(let t=0;t<790;t++){let t=n(-10,2.8),r=e*(2.32-1.55*n()**4),i=n(0,j),a=n(.029,.122);l(A(r,.004,t),A(a*Math.cos(i),n(.002,.018),a*Math.sin(i)),a*.24,0,0)}}for(let e of[-1,1])for(let t=0;t<51;t++){let r=n(-14,1),i=n(2.2,4.4)*e,a=n(.22,1.04),o=A(i,.012,r);t%2==0&&(o.y=n(2.17,4.41));let s=o.clone().add(A(n(-.94,.13)*e,a,n(-.35,.35))),c=o.clone().lerp(s,.53).add(A(.06,.11,-.04));u([o,c,s],[.015,.011,.003],4);for(let e=0;e<7;e++){let t=e<4?o.clone().lerp(c,e*.24):c.clone().lerp(s,(e-4)*.33),r=t.clone().add(A(n(-.33,.25),n(.015,.38),n(-.15,.21)));u([t,r],[.006,.001],3);for(let e=0;e<10;e++){let e=n(0,j),i=n(.055,.143);l(t.clone().lerp(r,n(.2,1.04)),A(Math.cos(e)*i,n(-.5,.81)*i,Math.sin(e)*i),i*n(.18,.39),0,0)}}}let m=new e;m.setAttribute(`position`,new o(r,3)),m.setAttribute(`normal`,new o(i,3)),m.setAttribute(`uv`,new o(a,2)),m.setIndex(s),me.add(new b(m,be)),c.forEach(([e,t,n],r)=>{let i=new ne;i.setAttribute(`position`,new o([0,0,0,-1,0,0,-.61,0,0,0,0,0,.55,0,0,1,0,0],3)),i.setAttribute(`uv`,new o([.5,0,0,.33,.2,.68,.5,1,.8,.7,1,.36],2)),i.setIndex([0,1,5,1,2,5,2,4,5,2,3,4]);for(let[r,a]of Object.entries({root:e,axis:t,side:n}))i.setAttribute(r,new ie(new Float32Array(a),4));i.instanceCount=e.length/4;let a=new b(i,xe(r));a.frustumCulled=!1,(r?he:me).add(a)})}function Ce(){B.breeze.value=y.wind,O.vapour.value=y.fog,O.shaft.value=y.rays;let e=v.getClearAlpha();v.setClearAlpha(1);try{ve&&=(v.setRenderTarget(we),v.render(Te,C),v.setRenderTarget(ge),v.clear(),v.render(me,S),!1),v.setRenderTarget(_e),v.clear(),v.render(he,S)}finally{v.setClearAlpha(e)}}let we=w(1,1,{depthBuffer:!1,minFilter:u,magFilter:u});O.rockMap=F(we.texture);let Te=k(`varying vec2 v;uniform float aspect,horizon,H;
${I}
float fbm(vec2 x){
 mat2 r=mat2(1.63,-1.24,1.24,1.63);
 float f=.5*noise(x);x=r*x+8.;f+=.25*noise(x);x=r*x;f+=.125*noise(x);return f+.0625*noise(r*x);
}
float pavement(vec2 pt,out float joint,out float value){
 vec2 warp=pt+.037*(vec2(noise(pt*6.),noise(pt*9.3))-.5)+.008*(noise(pt*119.)-.5);
 float row=floor(warp.y/.167);
 vec2 b=vec2(warp.x*(3.41+hash(vec2(row,13.))*1.34)+hash(vec2(15.,row)),warp.y/.167);
 vec2 id=floor(b),s=fract(b)-.5;
 value=hash(id);
 s=abs(s+vec2(.0,(value-.5)*.091*s.x))*vec2(1.52,1.);
 vec2 m=s-vec2(.627,.371)+.023*(noise(pt*94.)-.5);
 float bd=min(max(m.x,m.y),0.)+length(max(m,0.))-.103;
 joint=1.-smoothstep(-.042,.015,bd);
 return .18*joint+(.09+.49*value)*smoothstep(.0,.093,-bd)+.41*noise(pt*20.)+.13*noise(pt*93.)+.085*noise(pt*191.);
}
void main(){
 vec2 ray=vec2((v.x-.5)*aspect,v.y-horizon)*H/5.5;
 if(ray.y>-.017){gl_FragColor=vec4(0.);return;}
 float d=-1.15/ray.y;vec2 at=vec2(ray.x*d,5.5-d);
  float mortar,rock,t1,t2;
  float ht=pavement(at,mortar,rock);
  vec2 grad=vec2(pavement(at+vec2(.004,0.),t1,t2),pavement(at+vec2(0.,.004),t1,t2))-ht;
  float wet=1.-smoothstep(.31,.65,fbm(at*1.94)+.18*(ht-.82));

 vec2 hi=floor(15.*vec2(wet,rock)+.5);
 vec2 lo=floor(15.*clamp(vec2(mortar,ht/1.5),0.,1.)+.5);
 gl_FragColor=vec4(grad/.44+.5,(hi*16.+lo)/255.);
}`,{aspect:O.aspect,horizon:O.horizon,H:O.H}),Ee=k(`
varying vec2 v;
uniform sampler2D rockMap,canopyMap,fernMap,refl,waves;
uniform float aspect,horizon,H,tm,amount,zoom,vapour,shaft,blue,rise;
uniform bool externalBackground;
${I}
float fbm(vec2 x){
 mat2 r=mat2(1.63,-1.24,1.24,1.63);
 float f=.5*noise(x);x=r*x+8.;f+=.25*noise(x);x=r*x;f+=.125*noise(x);return f+.0625*noise(r*x);
}
vec4 grove(vec2 uv){vec4 a=texture2D(canopyMap,uv),b=texture2D(fernMap,uv);return a.a<b.a?a:b;}
void main(){
 vec2 p=vec2((v.x-.5)*aspect,v.y-horizon);
 vec2 ray=p*H/5.5;
 vec4 tree=grove(v);
 float z=tree.a*72.;
 float d=ray.y<-.0001?-1.15/ray.y:1000.;
 bool road=d<min(z,67.);
 vec2 at=vec2(ray.x*d,5.5-d);
 float depth=road?d:z;
 vec3 hue=mix(vec3(.313,.52,.755),vec3(.32,.595,.70),blue);
 vec2 clouds=ray*vec2(5.2,9.3);
 float n=fbm(clouds+vec2(-tm*.039,0.));
 float haze=fbm(ray*vec2(12.,19.)+vec2(tm*.105+3.,tm*.028)+n*1.62);
 float center=exp(-abs(ray.x+.034)*3.45);
 float rays=ray.x-.65*ray.y;
 float shafts=smoothstep(.2,.78,noise(vec2(rays*20.+n*.3,2.15+tm*.027)))*(.71+.29*noise(vec2(rays*79.,tm*.056)));
 float skylight=.105+.58*exp(-2.25*abs(ray.y-.112))*center+.39*exp(-length((ray-vec2(.107,.236))*vec2(7.,5.)));
 vec3 sky=hue*skylight*(.65+.53*n);
 float tFog=1.-exp(-max(0.,depth-3.65)*(.021+.028*vapour)*(1.+.58*(haze-.45))*(1.-.29*rise));
 vec3 c=mix(tree.rgb,sky,tFog);
 float coverage=1.;
 if(externalBackground){
  float woodlandFade=1.-.55*tFog;
  coverage=(1.-smoothstep(45.,71.9,z))*woodlandFade;
  c=tree.rgb*woodlandFade;
 }
 if(road){
  vec4 texel=texture2D(rockMap,v);
  vec2 grad=(texel.rg-.5)*.44;
  vec2 bits=floor(texel.ba*255.+.5);
  float mortar=mod(bits.x,16.)/15.,wet=floor(bits.x/16.)/15.;
  float ht=mod(bits.y,16.)*.10,rock=floor(bits.y/16.)/15.;
  vec2 coord=clamp((at+vec2(4.,5.))/8.,.0,1.);
  vec2 det=vec2(1./512.,0.);
  vec2 slope=vec2(texture2D(waves,coord+det).r-texture2D(waves,coord-det).r,texture2D(waves,coord+det.yx).r-texture2D(waves,coord-det.yx).r);
  vec2 shift=(.82-.58*wet)*clamp(grad,-.22,.22)+slope*.177;
  vec2 q=vec2(v.x,2.*horizon-v.y)+shift*vec2(.58/aspect,.85);
  vec4 reflected=grove(clamp(q,.0,1.));
  float opening=1.-exp(-max(0.,reflected.a*72.-4.)*.088);
  float vig=exp(-.56*abs(at.x));
  float glint=pow(max(0.,1.-abs(shift.y*6.+.09)-abs(ray.x+1.7*shift.x)*1.33),3.);
  float poolLight=(.09+.70*wet+.28*glint)*vig*(.56+.52*opening);
  float spec=glint*glint*(.17+.62*max(0.,ht-.52))*opening;
  vec3 stone=vec3(.013,.022,.035)+hue*(.032+.082*rock)*(.53+ht)*(.44+.56*vig);
  vec3 roadCol=stone+poolLight*(hue*.29+.23*reflected.rgb*amount)+spec*vec3(.56,.75,.97);
  roadCol*=mix(.13+.85*mortar,.45+.62*mortar,wet)*(.63+.57*noise(at*5.)+.22*noise(at*102.));
  roadCol*=1.-.86*smoothstep(1.61,2.87,abs(at.x));
  vec2 distort=v+(shift*.49+vec2(0.,(ht-.83)*.046))/vec2(aspect,1.);
  vec3 mirror=texture2D(refl,distort).rgb*.34;
  for(int i=1;i<4;i++){vec2 off=vec2(.003/aspect,.010)*float(i);mirror+=.11*(texture2D(refl,distort+off).rgb+texture2D(refl,distort-off).rgb);}
  float shade=exp(-dot(at*vec2(1.13,1.6),at*vec2(1.13,1.6)));
  vec2 contact=(at-vec2(.437,.00)*zoom)*vec2(4.5,9.);
  roadCol*=1.-.46*shade-.49*exp(-dot(contact,contact));
  roadCol+=mirror*(.16+.54*wet+.12*rock)*(.19+.81*mortar)*amount+vec3(.27,.48,.72)*length(slope)*.27;
  c=mix(roadCol,hue*.46,tFog*.85);
  if(externalBackground){
   coverage=.85-.5*tFog;
   c=roadCol*coverage;
  }
 }
 // Integrate ground-hugging mist up to the closest visible surface.
 float mist=0.;float travel=min(depth,21.);
 for(int k=0;k<7;k++){
  float t=(float(k)+.5)*.142857*travel;
  vec3 pt=vec3(ray.x*t,1.15+ray.y*t,5.5-t);
  vec2 suv=vec2(pt.x*.62+pt.z*.15-tm*.20,pt.y*2.3+.25*pt.z+tm*.05);
  float density=noise(suv+n*1.7)+.5*noise(suv*2.7+vec2(0.,tm*.19));
  float dy=pt.y-.56-.17*sin(pt.x*1.4+pt.z*.32+tm*.29);
  mist+=smoothstep(.36,1.19,density)*exp(-dy*dy*2.28)*smoothstep(2.4,8.,t)*.142857;
 }
 float veil=mist*travel*.121;
 float wisps=smoothstep(.19,.79,haze+.11*noise(clouds*3.));
 c+=hue*veil*(.31+.21*wisps)*vapour;
 float beam=smoothstep(3.6,13.,depth)*exp(-abs(rays-.045)*7.7)*(.36+.75*n);
 c+=hue*beam*(.051+shafts*.284)*shaft*(.86+rise*.44)*smoothstep(-.26,.03,ray.y);
 float edge=dot(vec2(v.x-.5,v.y-.48)*vec2(1.41,1.21),vec2(v.x-.5,v.y-.48)*vec2(1.41,1.21));
 c*=1.-.43*smoothstep(.18,.42,abs(ray.x))*exp(-6.*abs(ray.y+.08));
 c*=1.-.64*smoothstep(.04,.86,edge);
 c=max(vec3(0.),c+(hash(gl_FragCoord.xy)-.5)*.012*coverage);
 float alpha=externalBackground?max(coverage,max(c.r,max(c.g,c.b))):1.;
 gl_FragColor=vec4(c,clamp(alpha,0.,1.));
}`,O),V=w(10,10,{samples:v.capabilities.isWebGL2?4:0}),De=w(2,2,{depthBuffer:!1}),Oe=k(`varying vec2 v;uniform sampler2D frame;uniform vec2 pixel;
vec3 hi(vec2 o){vec3 c=texture2D(frame,v+pixel*o).rgb;return c*smoothstep(.48,.92,dot(c,vec3(.25,.6,.15)));}
void main(){gl_FragColor=vec4((hi(vec2(1,1))+hi(vec2(-1,-1))+hi(vec2(1,-1))+hi(vec2(-1,1)))*.25,1.);}`,{frame:F(V.texture),pixel:F(new _)}),ke=k(`varying vec2 v;uniform sampler2D frame,light;uniform vec2 pixel;uniform float gain;
uniform bool externalBackground;
void main(){
 vec2 p=pixel*(.62+.93*pow(abs(v.y-.54)*1.85,5.));
 vec4 original=texture2D(frame,v);
 vec4 s=texture2D(frame,v+p)+texture2D(frame,v-p)+texture2D(frame,v+vec2(p.x,-p.y))+texture2D(frame,v-vec2(p.x,-p.y));
 vec4 filtered=mix(original,s*.25,.24+.51*smoothstep(.28,.55,abs(v.y-.54)));
 vec3 c=filtered.rgb;
 vec3 fog=texture2D(light,v).rgb*.22;
 for(int j=0;j<10;j++){float a=float(j)*2.4;vec2 o=vec2(cos(a),sin(a))*(3.+float(j)*1.05)*pixel;
 fog+=texture2D(light,v+o).rgb*.085;}
 c+=fog*gain*.59;
 c/=max(1.,max(c.r,max(c.g,c.b)));
 c*=vec3(.995,.968,.973);
 // 离屏雨滴仅累积 RGB，最终以场景覆盖率和实际发光亮度恢复预乘 Alpha。
 float alpha=externalBackground?max(filtered.a,max(c.r,max(c.g,c.b))):1.;
 gl_FragColor=vec4(c,clamp(alpha,0.,1.));
}`,{frame:F(V.texture),pixel:Oe.material.uniforms.pixel,light:F(De.texture),gain:F(1),externalBackground:O.externalBackground});function Ae(e,t,n){T=e/t,E=Math.max(3.85,Math.min(8.8,2.98/T));let r=.493;S.aspect=T,S.fov=360/le*Math.atan(E/11),S.updateProjectionMatrix(),S.projectionMatrix.elements[9]=1-2*r,S.projectionMatrixInverse.copy(S.projectionMatrix).invert(),S.updateMatrixWorld(),O.aspect.value=T,O.H.value=E,O.horizon.value=r;let i=Math.max(1,Math.round(e*n)),a=Math.max(1,Math.round(t*n));v.setSize(i,a,!1),V.setSize(i,a),De.setSize(Math.ceil(i/4),Math.ceil(a/4)),Oe.material.uniforms.pixel.value.set(1/i,1/a),we.setSize(V.width,V.height),ge.setSize(V.width,V.height),_e.setSize(V.width,V.height),ve=!0,ce.setSize(Math.ceil(i*.51),Math.ceil(a*.51))}let H=new re,U=new re;x.add(H),H.add(U),U.quaternion.setFromUnitVectors(A(0,1,0),A(-.413,.889,-.158).normalize()),U.position.set(.342,.01,0);function je(e,t=40){return new h({color:e,shininess:t,specular:6841450})}let Me=je(526097),W=je(2235936),Ne=je(7798806,18),Pe=je(13141573),Fe=new te(16773347,2.2);Fe.position.set(3,5,2),x.add(Fe,new p(11849471,3743777,1.12));function G(e,t,n){let r=new b(e,t);return n&&r.position.copy(n),U.add(r),r}function Ie(e,t,n){return G(new a(new i(e),Math.max(10,e.length*2),t,8,!1),n)}function K(e,t,n,r){return G(new f(n,n,t,16),r,A(0,e,0))}K(.84,1.54,.012,Me),K(1.6,.146,.008,Me),K(1.519,.04,.026,W),K(.33,.027,.02,Pe),K(.35,.018,.018,W),K(1.225,.09,.032,W);let Le=[A(0,.326,0),A(0,.14,0),A(0,.1,0)];for(let e=0;e<=22;e++){let t=le*e/22;Le.push(A(.105*(1-Math.cos(t)),.085-.105*Math.sin(t),0))}Le.push(A(.21,.14,0)),Ie(Le,.024,Me),G(new m(.024,16,10),W,Le.at(-1));let Re=j/8,q=.15;function J(e,t){let n=Math.sin((e-q)*4)**2,r=.932*t*(1-.067*n*t*t);return A(Math.cos(e)*r,1.528-.12*t-.333*t*t+.037*n*t**2.2,Math.sin(e)*r)}let ze=new e,Be=[],Ve=[],He=[];for(let e=0;e<=40;e++)for(let t=0;t<=192;t++){let n=q+j*t/192,r=.002+.998*e/40,i=J(n,r);Be.push(...i.toArray()),Ve.push(t/192*8,r);let a=e*193+t;t<192&&e<40&&He.push(a,a+1,a+192+1,a+1,a+192+2,a+192+1)}ze.setAttribute(`position`,new o(Be,3)),ze.setAttribute(`uv`,new o(Ve,2)),ze.setIndex(He),ze.computeVertexNormals();let Ue=Array.from({length:12},()=>new oe(0,0,0,0)),We=0,Ge=G(ze,new g({side:2,uniforms:{flashes:F(Ue)},vertexShader:`
varying vec3 n,w;varying vec2 st;
void main(){st=uv;n=mat3(modelMatrix)*normal;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 n,w;varying vec2 st;uniform vec4 flashes[12];${I}
void main(){
 float seam=min(fract(st.x),1.-fract(st.x))*st.y;
 vec3 N=normalize(n),eye=normalize(cameraPosition-w);
 float grain=hash(floor(st*vec2(510.,950.)));
 float wrinkle=noise(st*vec2(39.,5.2)+.6*sin(st.y*18.))-.5;
 N=normalize(N+vec3(.105*wrinkle,.035*grain,.034*wrinkle));
 vec3 L=normalize(vec3(.53,1.,.34));
 float light=max(0.,dot(N,L));
 float rim=pow(max(0.,1.-abs(dot(eye,N))),3.);
 float sp=pow(max(0.,dot(N,normalize(L+eye))),18.);
 vec3 red=mix(vec3(.43,.008,.048),vec3(.91,.089,.171),pow(light,1.6));
 red+=vec3(.12,.151,.192)*rim+sp*.17+(.016+.04*rim)*wrinkle;
 red*=.933+.067*hash(vec2(floor(st.x),1.));
 if(!gl_FrontFacing)red=vec3(.315,.013,.043)*(.87+.4*st.y+.17*sin(st.x*3.14159))+.04*rim;
 red*=1.-.21*exp(-seam*130.)-.18*smoothstep(.985,.996,st.y);
 red+=(grain-.5)*(gl_FrontFacing?.037:.012);
 vec2 uv=st*vec2(38.,55.);
 vec2 cell=floor(uv);float sz=hash(cell);
 vec2 dv=fract(uv)-.5+.54*(vec2(hash(cell+1.),hash(cell-4.))-.5);
 float bead=1.-smoothstep(.042,.113,length(dv)*.71);
 if(gl_FrontFacing&&sz>.69)red+=bead*(.1+max(0.,-dv.y)*2.)*light;
 for(int i=0;i<12;i++){vec4 f=flashes[i];vec3 b=(w-f.xyz);red+=f.w*vec3(1.,.73,.49)*exp(-dot(b,b)*154.);}
 gl_FragColor=vec4(red,1.);}`}));for(let e=0;e<8;e++){let t=q+Re*e,n=[],r=[];for(let e=0;e<=28;e++){let i=J(t,e/28);i.y-=.003,n.push(i),r.push(J(t+Re*e/28,1))}Ie(n,.004,Ne),Ie(r,.0035,Ne);let i=J(t,1.009);G(new m(.01,10,8),W,i),Ie([A(0,1.228,0),n[12]],.004,Me)}H.updateMatrixWorld(!0);let Ke=new n,qe=A(0,-1,0);function Je(e,t){return Ke.set(A(e,4,t),qe),Ke.intersectObject(Ge,!1)[0]?.point||A(e,0,t)}let Ye=new oe,Xe=F(new c),Ze=F(new c),Qe={h:0,s:0,l:0},Y={h:0,s:0,l:0},$e,et,tt=F(new oe),nt=F(y.splashGlow),rt=F(.65);function it(){$e!==y.baseColor&&(Ze.value.setStyle(y.baseColor,l).getHSL(Qe),$e=y.baseColor),et!==y.accentColor&&(Xe.value.setStyle(y.accentColor,l).getHSL(Y),et=y.accentColor);let{x:e,y:t,z:n,w:r}=Ye,i=Math.min(1,r*10),a=i*y.colorStrength,o=1-(1-(.42*t+.58*n))**(1.5*y.colorStrength),s=y.hueRange*o*i/360,c=Math.tanh(e*a*1.5),u=Qe.s+Math.max(0,.94-Qe.s)*c,d=Y.s+Math.max(0,.94-Y.s)*c;Ze.value.setHSL(Qe.h+s,u,Qe.l),Xe.value.setHSL(Y.h+s,d,Y.l),rt.value=.65+.15*Math.tanh(e*a)-.22*Math.tanh(n*a*1.5);let f=y.dropLight*(1+r*.12);tt.value.set(y.dropSize,y.trailLength*(1+n*i*.22),f,y.dropGlow),nt.value=y.splashGlow}function at(e,t,n,i){let a=new ne;a.index=e.index;for(let t in e.attributes)a.setAttribute(t,e.attributes[t]);let o=new ie(new Float32Array(t*4),4).setUsage(r),s=new ie(new Float32Array(t*4),4).setUsage(r);a.setAttribute(`a`,o),a.setAttribute(`b`,s),a.instanceCount=0;let c=new g({vertexShader:n,fragmentShader:`uniform vec3 accentRain, baseRain;
        uniform float baseRatio;
        vec3 rainColor(float seed) {
          float edge = mix(.06, .94, seed);
          return mix(accentRain, baseRain, smoothstep(edge-.06, edge+.06, baseRatio));
        }
        `+i,uniforms:{glow:nt,accentRain:Xe,baseRain:Ze,baseRatio:rt,dropStyle:tt},side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}),l=new b(a,c);return l.frustumCulled=!1,x.add(l),{obj:l,begin(){a.instanceCount=0},push(e,n,r,i,c,l,u,d){if(a.instanceCount>=t)return;let f=a.instanceCount++;o.setXYZW(f,e,n,r,i),s.setXYZW(f,c,l,u,d)},flush(){o.needsUpdate=s.needsUpdate=!0}}}let ot=at(new se(2,2),4100,`
 attribute vec4 a,b;varying vec2 p;varying vec4 params;
 uniform vec4 dropStyle;
 uniform float glow;
 varying float haloGain;
 void main(){
 vec4 pos=modelViewMatrix*vec4(a.xyz,1.);params=b;
 // 下落雨滴的原始尾长是 4 或 14，飞溅粒子使用 0 或 0.03。
 float falling=step(1.,b.y);
 params.y*=mix(1.,dropStyle.y,falling);
 params.z*=mix(1.,dropStyle.z,falling);
 haloGain=mix(glow,dropStyle.w,falling);
 p=vec2(position.x*6.,position.y*(6.+params.y*.5)+params.y*.5);
 float angle=b.w;vec2 offset=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p*a.w*mix(1.,dropStyle.x,falling);
 pos.xy+=offset*vec2(1.,modelMatrix[1][1]);
 gl_Position=projectionMatrix*pos;}`,`
 varying vec2 p;varying vec4 params;
 varying float haloGain;
 void main(){
 float r=length(p);float small=step(.01,params.y);
 vec2 q=vec2(p.x,p.y/(1.+small*.23));
 float cone=smoothstep(-.27,1.67,q.y);
 float d=length(vec2(q.x*(1.+cone*1.65),q.y*.78-.13))-.93;
 float aa=clamp(fwidth(d),.04,.66);
 float alpha=1.-smoothstep(-aa,aa,d);
 float core=.48+.44*pow(max(0.,1.-abs(d)*2.4),2.)+.56*exp(-dot(q+vec2(.25,.35),q+vec2(.25,.35))*7.);
 float trail=small*smoothstep(.4,1.7,p.y)*exp(-abs(p.x)*7.)*(1.-smoothstep(1.,max(1.1,params.y),p.y))*.33;
 vec3 col=rainColor(params.x);
 vec3 light=mix(col,vec3(1.,.985,.954),.1)*alpha*core;
 light+=col*haloGain*(.30*exp(-r*.86)+.07*exp(-r*.34)+trail)*(1.-smoothstep(4.,6.,abs(p.x)))*(1.-smoothstep(4.,6.,-p.y));
 light*=params.z;
 float peak=max(light.r,max(light.g,light.b));
 light/=1.+max(0.,peak-.78)*.82;
 gl_FragColor=vec4(light,1.);}`),st=at(new se(1,1,80,7),130,`
 attribute vec4 a,b;varying vec4 data;varying float top;
 void main(){
 float u=uv.x*6.2831853;float t=b.x;
 float spike=pow(.5+.5*cos(u*6.+b.y+sin(u*3.+b.y)*.84),2.4);
 float k=.32+spike*(.60+.29*cos(3.*u))+.097*sin(u*4.);
 float h=sin(3.14159*pow(t,.78));
 float rad=(.32+.77*sqrt(t)+pow(uv.y,1.91)*(.49*k+.088)) * a.w;
 vec3 p=vec3(rad*cos(u),a.w*b.w*(.07+1.28*k)*uv.y*h,rad*sin(u));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(a.xyz+p,1.);
 data=vec4(uv.y,b.z,t,u);top=k;
 }`,`
 varying vec4 data;varying float top;uniform float glow;
 void main(){
 vec3 col=rainColor(data.y);
 float y=data.x;
 float rim=smoothstep(.48,1.,y)+.45*exp(-y*11.);
 float f=(.13+.15*top+.054*sin(17.*data.w)+rim*.78)*(1.-smoothstep(.55,1.,data.z));
 gl_FragColor=vec4(col*f*(.54+.27*glow),1.);
 }`),ct=at(new se(2,2),220,`
 attribute vec4 a,b;varying vec2 xy;varying vec4 info;
 void main(){xy=position.xy; info=b;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(a.xyz+vec3(xy.x,0.,xy.y)*a.w,1.);}`,`
 varying vec2 xy;varying vec4 info;uniform float glow;
 void main(){
 float r=length(xy);float d=r-info.x;float w=max(.011,fwidth(r)*.72);
 float line=exp(-abs(d)/w)+.50*exp(-abs(d+.17)/w)+.14*exp(-abs(d+.33)/w);
 float base=exp(-r*6.)*max(0.,1.-info.x*2.);
 vec3 col=rainColor(info.y);
 gl_FragColor=vec4(col*(line*.48+base*.5+glow*.20*exp(-abs(d)*23.))*info.z,1.);
 }`),lt=[ot,st,ct],X=[],Z=[],Q=[],$=[],ut=new Float32Array(8),dt=(e,t,n,r=1,i=0,a=0)=>ot.push(e.x,e.y,e.z,t,n,i,r,a);function ft(e,t,n,r=!1){if(e.y>.001){if(Ue[We++%12].set(e.x,e.y,e.z,.67*t),$.length<830){let r=U.worldToLocal(e.clone()),i=Math.round((Math.atan2(r.z,r.x)-q)/Re+8)%8;$.push({i,t:0,duration:N(.29,.56),p:r,w:n,size:t})}}else fe&&de.length<32&&de.push(A((e.x+4)/8,(e.z+5)/8,.34*t));Q.length<220&&Q.push({p:e,t:0,w:n,size:t,seed:N(0,j),hard:r});let i=Math.min(28,Math.floor((e.y?19:10)*t*(r?1.5:1)*y.splash));for(let r=0;r<i&&Z.length<1900;r++){let r=N(0,j),i=N(.22,.98)*t,a=A(Math.cos(r)*i,N(.28,1.72)*Math.sqrt(t)*y.splash,Math.sin(r)*i);e.y&&(a.x+=(e.x+.38)*.98,a.z+=e.z*.68),Z.push({p:e.clone(),vel:a,t:0,life:N(.22,.69),w:n,r:N(.003,.01)*t})}}let pt=0,mt=-5;function ht(e){D-mt<.73||(mt=D,B.pulses.value[pt++%4].set(D,e))}let gt=1,_t=0;function vt(e=!1){if(X.length>=830)return;let t=N(-3.8,1.19),n=E*T*(5.5-t)/11,r=N(-n,n)*gt;M()<.26&&(t=N(-.87,.63),r=N(-1.17,.77)),Math.abs(r)>1.98&&(M()<.54?(t=N(1.04,1.57),r=Math.sign(r)*N(1.2,Math.min(2.18,E*T*(5.5-t)/11))):r=N(-1.85,1.85));let i=Je(r,t),a=e?i.y+N(.28,.8):1.24+E*.56*(5.5-t)/5.5,o=N(.009,.03)*(t<-1.5?.78:1);X.push({p:i,y:a,r:o,w:M(),v:N(1.94,3.56),size:o/.023})}function yt(e){let t=Ye.z*Math.min(1,Ye.w*10);for(let e of lt)e.begin();for(let t of Ue)t.w*=Math.exp(-e*11);for(let n=X.length-1;n>=0;n--){let r=X[n],i=r.p;r.y-=e*r.v*y.fallSpeed,r.y<=i.y+1e-5?(ft(i,r.size,r.w),X.splice(n,1)):ot.push(i.x,r.y,i.z,r.r,r.w,r.edge?4:14,r.edge?.89:.96*Math.min(1.05,1.1+i.z*.118)*(1+.5*t*(1-P((r.r-.009)/.021))),0)}for(let t=$.length-1;t>=0;t--){let n=$[t];n.t+=e;let r=P(n.t/n.duration),i=Math.atan2(n.p.z,n.p.x),a=q+Re*n.i,o=i+Math.atan2(Math.sin(a-i),Math.cos(a-i))*r,s=Math.min(1,Math.hypot(n.p.x,n.p.z)/.92),c=J(o,s+(1-s)*r*r);c.y+=.006;let l=U.localToWorld(c);dt(l,.009*n.size,n.w,.84),r>=1&&($.splice(t,1),ut[n.i]+=n.size,ut[n.i]>.82&&X.length<830&&(ut[n.i]=0,X.push({p:A(l.x,0,l.z),y:l.y,r:.013,w:n.w,v:1.55,size:.65,edge:!0})))}for(let n=Z.length-1;n>=0;n--){let r=Z[n];r.t+=e,r.vel.y-=e*6.9,r.p.addScaledVector(r.vel,e),r.t>r.life||r.p.y<0?Z.splice(n,1):dt(r.p,r.r,r.w,(1.11+.38*t)*Math.sqrt(1-r.t/r.life),.03,Math.atan2(-r.vel.x,r.vel.y))}for(let t=Q.length-1;t>=0;t--){let n=Q[t],r=n.p,i=n.t+=e,a=n.size;if(i>(r.y?.25:1.34)){Q.splice(t,1);continue}if(i<.2){let e=n.hard?.5*(1-i/.2):0;dt(r,.041*a*(1+e),n.w,(1-i/.2)*(.64+e))}if(r.y)continue;let o=n.hard?.51:.39;i<o&&y.splash>0&&st.push(r.x,.003,r.z,.075*a,i/o,n.seed,n.w,y.splash);let s=i/1.34;ct.push(r.x,.003,r.z,.355*Math.sqrt(a),.135+.826*s**.63,n.w,(1-s)**2.24*a*(n.hard?1.38:.73),0)}for(let e of lt)e.flush()}function bt(){for(let e of B.pulses.value)e.set(-20,0);mt=-5,X.length=Q.length=$.length=Z.length=de.length=0;for(let e of Ue)e.w=0;if(We=pt=0,ut.fill(0),_t=0,ue=0,fe){for(let e of[L,R])v.setRenderTarget(e),v.clear();v.setRenderTarget(null)}}function xt(){H.scale.x!==y.scale&&(H.scale.setScalar(y.scale),H.updateMatrixWorld(!0),bt(),yt(0))}function St(e,t,n){D+=e;let r=P((t?.energy||0)*1.21),i=r*(52+90*r);O.rise.value=r;let a=P(t?.brightness||0);O.blue.value=P(a*1.7)*Math.min(1,r*10),gt=.53+.47*r;let o=P(t?.high||0);if(Ye.set(P(t?.bass||0),P(t?.mid||0),o,r),t)for(let e of n){if(e.kind===`impact`&&e.band===`bass`){let t=Number.isFinite(e.strength)?P(e.strength):.5;ht(.35+t),y.amount>0&&ft(A(N(-1.1,1.1),0,N(.57,1.05)),.75+1.25*t,M(),!0)}if(e.kind===`onset`&&y.amount>0)for(let e=0;e<3;e++)vt(!0)}_t+=e*i*y.amount*Math.max(.72,T*.92);let s=Math.min(Math.floor(_t),830-X.length);_t%=1;for(let e=0;e<s;e++)vt();yt(e),pe(e)}function Ct(){if(it(),O.tm.value=D,O.amount.value=y.mirror,O.zoom.value=y.scale,Ce(),y.mirror>0){v.setRenderTarget(ce),v.clear(),H.scale.y=-y.scale*.458,ot.obj.scale.y=-.458,st.obj.visible=ct.obj.visible=!1;try{v.render(x,S)}finally{H.scale.y=y.scale,H.updateMatrixWorld(!0),ot.obj.scale.y=1,st.obj.visible=ct.obj.visible=!0}}v.setRenderTarget(V),v.clear(),v.render(Ee,C),v.render(x,S),y.shine>0&&(v.setRenderTarget(De),v.render(Oe,C)),ke.material.uniforms.gain.value=y.shine,v.setRenderTarget(null),v.render(ke,C)}Se(),xt();function wt(){let e=new Set;for(let t of[x,me,he,z,Te,Ee,Oe,ke])t?.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material)});for(let t of e)t.dispose();for(let e of[L,R,ce,ge,_e,we,V,De])e?.dispose()}return{syncScale:xt,resize:Ae,render:Ct,advance:St,dispose:wt,setExternalBackgroundEnabled(e){O.externalBackground.value=!!e},reset(){Ye.set(0,0,0,0),O.rise.value=O.blue.value=0,bt(),yt(0)}}}var z=class{static globalBackgroundPolicy=`inherit`;constructor(e,t={}){this.canvas=e,this.settings={baseColor:`#cf924a`,accentColor:`#6290d5`,...Object.fromEntries(L.map(([e,,t])=>[e,t]))},this.updateSettings(t),this.clock=new S,this.pending=[];try{this.renderer=new x({canvas:e,alpha:!0,premultipliedAlpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setClearAlpha(1),this.rain=R(this.renderer,this.settings),this.onWindowResize(),this.resizeHandler=()=>this.onWindowResize(),D(e)||window.addEventListener(`resize`,this.resizeHandler),this.setupGUI()}catch(e){throw this.dispose(),e}}setupGUI(){this.guiContainer=T(`AnimationLight17-gui-container`),this.scrollStyle=E(this.guiContainer.id),this.settingsButton=w(`AnimationLight17-settings-button`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new C({title:`17.林间光雨`,container:this.guiContainer}),this.gui.hide(),this.settingsButton.onclick=()=>this.gui.show(this.gui._hidden),this.controllers={};for(let[e,t]of Object.entries(I)){let n=this.gui.addFolder(e);e===`雨滴颜色`&&(this.controllers.baseColor=n.addColor(this.settings,`baseColor`).name(`基础颜色`),this.controllers.accentColor=n.addColor(this.settings,`accentColor`).name(`辅助颜色`));for(let[e,r,,i,a=0,o=.01]of t){let t=n.add(this.settings,e,a,i,o).name(r);e===`scale`&&t.onChange(this.rain.syncScale),this.controllers[e]=t}}}updateSettings(e){if(!this.disposed){for(let t of[`baseColor`,`accentColor`])typeof e?.[t]==`string`&&/^#[0-9a-f]{6}$/i.test(e[t])&&(this.settings[t]=e[t],this.controllers?.[t]?.updateDisplay());for(let[t,,,n,r=0]of L)Number.isFinite(e?.[t])&&(this.settings[t]=y.clamp(e[t],r,n),this.controllers?.[t]?.updateDisplay());this.rain?.syncScale()}}onWindowResize(){if(this.disposed)return;let{width:e,height:t}=k(this.canvas);e&&t&&this.rain.resize(e,t,O(this.canvas,()=>Math.min(1.6,devicePixelRatio,Math.sqrt(32e5/(e*t)))))}setExternalBackgroundEnabled(e){this.disposed||this.rain.setExternalBackgroundEnabled(e)}setMusicPlayer(e){this.disposed||this.musicPlayer===e||(this.musicPlayer=e,this.cursor=void 0,this.session=this.playbackId=void 0,this.pending.length=0,this.clock.reset(),this.rain.reset())}updateWithAudioData(e,t){if(this.disposed)return;let n=this.clock.update(e??null,(Number.isFinite(t)?t:performance.now())/1e3),r=e?.audioEyes,i=!n.mediaTime&&Number.isFinite(r?.timeSec)?r.timeSec:n.time,a=n.mediaTime&&Number.isFinite(e?.playback?.playbackRate)&&e.playback.playbackRate>0?e.playback.playbackRate:1,o=.15*a,s=n.playing&&e?.isPlaying===!0&&e.analysis?.status===`fresh`;(n.discontinuity&&n.reason!==`state`||this.session!==r?.sessionId||r?.playbackId!=null&&this.playbackId!=null&&this.playbackId!==r.playbackId)&&(this.rain.reset(),this.session=r?.sessionId,this.pending.length=0),r?.playbackId!=null&&(this.playbackId=r.playbackId);let c=this.musicPlayer?.readLiveAudioEvents?.(this.cursor);if(this.cursor=c?.cursor??void 0,(!s||c?.status!==`ok`||c?.missed||n.discontinuity)&&(this.pending.length=0),!n.playing)return;if(s&&c&&!c.missed&&[`ok`,`reset`].includes(c.status))for(let e of c.events)Number.isFinite(e.timeSec)&&e.timeSec>=i-o&&e.timeSec<=i+.5*a&&this.pending.push(e);let l=this.pending.filter(e=>e.timeSec<=i&&e.timeSec>=i-o);this.pending=this.pending.filter(e=>e.timeSec>i),this.rain.advance(n.delta,s?e.audioFeature?.animation:null,l)}render(){this.disposed||this.rain.render()}dispose(){this.disposed||(this.disposed=!0,this.resizeHandler&&window.removeEventListener(`resize`,this.resizeHandler),ce(this.settingsButton,this.guiContainer,this.gui),this.scrollStyle?.remove(),this.musicPlayer=null,this.cursor=void 0,this.pending=[],this.rain?.dispose(),this.renderer?.dispose())}};export{z as default};