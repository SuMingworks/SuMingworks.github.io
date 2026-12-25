import{B as e,Fr as t,K as n,Kn as r,Kt as i,Lr as a,Sn as o,Ur as s,_o as c,ca as l,co as u,lo as d,lr as f,pr as p,qi as m,sa as h,xn as g,xt as _,zr as v}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as y}from"./dist-DKq6-tu0.js";import{t as b}from"./PlaybackClock-iynMHsD5.js";import{a as x,i as S,n as C,r as w,t as T}from"./GUIHelper-BEGkF_Fq.js";import{i as E,n as D,r as O}from"./VisualizationApp-CO92nW_H.js";function k(e,t,n){e.width=t,e.height=n;let r=e.getContext(`2d`),i=[],a=[],o=e.ownerDocument?e.ownerDocument.createElement(`canvas`):new OffscreenCanvas(t,n);o.width=t,o.height=n;let s=o.getContext(`2d`,{willReadFrequently:!0});s.lineCap=`round`;function c(e,t){r.lineWidth=s.lineWidth=t,r.stroke(e),s.stroke(e)}let l=7081;function u(){return(l=l*16807%2147483647)/2147483647}let d=[`#abbfff`,`#e8bcff`,`#ffc790`,`#856aff`,`#fffbff`,`#72dfff`,`#ff91ad`],f=()=>u()+u()+u()-1.5;function p(e,t,n,i,a){let o=r.createRadialGradient(e,t,0,e,t,n);o.addColorStop(0,i),o.addColorStop(.32,i+`72`),o.addColorStop(1,i+`00`),r.fillStyle=o,r.globalAlpha=Math.min(1,a),r.fillRect(e-n,t-n,n*2,n*2)}let m=Float32Array.from({length:65536},u);function h(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i*=i*(3-2*i),a*=a*(3-2*a);let o=n+r*257&65535;return(m[o]*(1-i)+m[o+1&65535]*i)*(1-a)+(m[o+257&65535]*(1-i)+m[o+258&65535]*i)*a}function g(e,t){let n=0;for(let r=.51;r>.004;r*=.55)n+=h(e,t)*r,e=e*2.06+20,t=t*2.09+31;return n}let _=r.createImageData(t,n),v=_.data,y=t/n;for(let e=0,r=0;e<n;e++)for(let i=0;i<t;i++,r+=4){if(e>n*.69){v[r]=2,v[r+1]=3,v[r+2]=13,v[r+3]=255;continue}let a=i/t,o=e/n,s=a*y*7,c=o*7,l=g(s,c),u=g(s*2+36,c*2+23),d=g(s*5,c*5),f=(a-.16-.69*o)*Math.min(1.32,y)+.12*(l-.54),p=Math.exp(-f*f*43),m=Math.exp(-f*f*280),_=Math.exp(-((o-.59)**2)*52)*(1-.55*Math.abs(a-.54)),b=Math.max(0,l+.51*u+.25*d-.52)**2*p,x=b*(.53+2.6*Math.abs(u-.54))*(1-.93*m*h(s*9,c*9)),S=Math.max(0,g(s*1.8+5*l,c*1.8+4*u)-.41),C=p*S*S*2.8,w=Math.max(0,g(s*.88+3*u,c+90)-.41)*Math.exp(-((a-.54+o*.38)**2)*14),T=Math.min(1,Math.max(0,(.71-o)*13)),E=Math.exp(-((a-.58)**2)*8-(o-.32)**2*15);v[r]=4+T*(5*l+184*x+_*(28+56*l)+E*3+C*150+10*w),v[r+1]=3+T*(5*l+127*x+_*(31+48*l)+E*6+C*77+18*w),v[r+2]=15+T*(18*l+147*x+b*83+_*(43+57*l)+E*36+C*41+86*w),v[r+3]=255}r.putImageData(_,0,0),r.globalCompositeOperation=`lighter`;function b(e,t,n,i,a){r.fillStyle=i,r.globalAlpha=Math.min(1,a),r.fillRect(e,t,n,n)}function x(e,r,a,o){i.push(e/t,r/n,a,u(),o,u())}for(let e=0;e<21e3*Math.max(.65,y);e++){let r=u()*.67,i=e%2?u():.16+.69*r+f()*.16/y,a=u()**9,o=e%6;b(i*t,r*n,.65+1.6*a,d[o],.12+u()*.57),a>.91&&(p(i*t,r*n,8*a,d[o],.23),x(i*t,r*n,u()*1.3,o))}function S(e,i,o,l,m){let h=(.5-e/t)*.27*i+f()*.024*i,g=(.007+u()*.007)*i;r.globalCompositeOperation=`source-over`,r.globalAlpha=1,r.fillStyle=r.strokeStyle=[`#36314c`,`#100e24`,`#03030b`,`#010108`][l],s.globalAlpha=[.38,.64,.89,1][l];let _=new Path2D;_.moveTo(e-g,o),_.lineTo(e+h,o-i),_.lineTo(e+g,o),r.fill(_),s.fill(_);let v=[],y=l<2?56:136;r.lineCap=`round`;for(let t=0;t<y;t++){let n=.01+u()**1.25*(l===3?.88:m?.82:.67),r=t%2?1:-1,a=e+h*(1-n),s=o-i+i*n,d=i*(.009+.195*n**.59)*(.37+u()*.72)*(.86+.14*Math.sin(n*72)),p=.43*n-.23+f()*.45,g=u()*.46+.17,y=a,b=s;for(let e=1;e<=9;e++){let t=e/9,n=a+r*t*d,i=s+d*(p*t+g*t*(1-t)+f()*.023);if(_=new Path2D,_.moveTo(y,b),_.lineTo(n,i),c(_,Math.max(.45,d*(1.05-t)*.042)),y=n,b=i,!(u()<.19)){_=new Path2D;for(let e=0;e<(l<2?4:12);e++){let e=d*(.033+u()*.247)*(1.3-.82*t),a=(u()-.48)*3.3+.23,o=n+r*e*Math.cos(a),s=i+e*Math.sin(a);if(_.moveTo(n,i),_.lineTo(o,s),l>=2)for(let t=0;t<6;t++){let t=u(),r=n+t*(o-n),a=i+t*(s-i);_.moveTo(r,a),_.lineTo(r+f()*e*.69,a+f()*e*.82)}m&&u()<.15&&v.push([o,s,e])}c(_,Math.max(.6,d*.016))}}}if(!m)return;let x=u(),S=u();function C(e,r,s,c,l){a.push(e/t,r/n,s,c,u(),S,Math.max(0,(o-r)/i),l)}for(let t=0;t<640;t++){let n=u()*.95,r=u()**7;C(e+h*n+(1-n)*(g*(t%2?1:-1)*(.98+.22*f())+f()*i*.005),o-i*n,.24+1.28*r,x+.15*f(),0)}r.globalCompositeOperation=`lighter`;for(let t=0;t<158&&v.length;t++){let[n,r,a]=v[Math.floor(u()*v.length)],s=i*(.009+u()*.052)+a*.85,c=Math.floor(u()*7),l=.26+.74*Math.min(1,Math.max(0,(r-o+i)/i*5.6));p(n,r,s*1.75,d[c],u()*.157*l);for(let a=0;a<148;a++){let p=f(),m=f()*.43,g=n+p*s,_=r+(m+.15*Math.sin(3*p+t))*s,v=u()**10;b(g,_,.64+v*1.28,d[a%4?c:a%7],(.03+u()*.25)*l),v>.892&&C(g,_,(.38+1.22*u()**3)*l,c/7+.09*f(),Math.abs(g-e-h*(o-_)/i)/i)}}for(let[e,t]of v)u()<.47&&(C(e,t,u()*1.15,x+u()*.21,.08),b(e,t,1.12,`#bdbdff`,.46));for(let t=0;t<6;t++){let t=e+f()*g*1.6;for(let e=0;e<240;e++){let n=u()*.73,r=t+h*n+f()*g*.22,a=o-i*n;b(r,a,1,d[e%6],u()*.48),e%12==0&&C(r,a,u(),x,0)}}}for(let e=0;e<95;e++)S(u()*t,n*(.06+u()*.15),n*.68,0,!1);for(let e=0;e<46;e++)S(u()*t,n*(.09+u()*.18),n*.69,1,!1);r.globalCompositeOperation=`lighter`,p(t*.56,n*.602,n*.16,`#ff9e89`,.55);for(let e=0;e<40;e++)p(t*u(),n*(.53+.11*u()),n*(.046+.126*u()),e%3?`#9081f5`:`#ffbf92`,.065);for(let[e,r,i]of y>1?[[.465,.302,1],[.679,.29,0],[.594,.465,0],[.38,.396,1],[.885,.437,1],[.243,.635,1],[.016,.91,0],[1.04,.58,0]]:[[.45,.251,1],[.648,.29,0],[.557,.461,0],[.34,.39,1],[.85,.422,1],[.246,.621,1],[-.052,.96,0],[1.19,.63,0]])S(t*e,n*r,n*.68,e<.08||e>.97?3:2,i);y>1&&(S(.096*t,n*.47,n*.67,2,!1),S(.764*t,n*.547,n*.68,2,!0),S(.143*t,n*.74,n*.68,3,!1),S(.952*t,n*.81,n*.68,3,!1)),r.globalCompositeOperation=`source-over`,r.globalAlpha=1;let C=r.createLinearGradient(0,n*.627,0,n*.694);C.addColorStop(0,`#04031800`),C.addColorStop(1,`#030218`),r.fillStyle=C,r.fillRect(0,n*.627,t,n*.38),r.globalCompositeOperation=`lighter`;for(let e=0;e<10500;e++){let r=u()*t,i=n*(.64+u()*.36);b(r,i,u()*1.5,d[e%6],u()*.32),e%18==0&&x(r,i,u(),e%6)}for(let e=0;e<105;e++)x(u()*t,u()*n*.67,1.1+u()*1.62,e%7);let w=s.getImageData(0,0,t,n).data,T=new Uint8Array(t*n);for(let e=0;e<T.length;e++)T[e]=w[4*e+3];return{stars:new Float32Array(i),arbor:new Float32Array(a),mask:T}}var A={光河运动:{channels:`光流摆幅`,wave:`波浪高度`,speed:`光河流速`},星空与森林:{skyLight:`星点亮度`,crown:`枝梢流光`,environmentSpeed:`环境动画速度`,reflection:`水面倒影`},光影与景深:{light:`光纤亮度`,bloom:`柔光强度`,blur:`近景散焦`,focus:`焦点距离`},色彩设置:{colorReactivity:`音频变色强度`,saturationBoost:`低频饱和增强`},音频响应:{gain:`音乐响应`,beatWave:`重拍波浪强度`,highFlash:`高频闪光强度`}},j={skyLight:4,saturationBoost:3,colorReactivity:3,beatWave:3,highFlash:3},M={channels:1.37,wave:.7,speed:1.09,skyLight:2.41,crown:.8,environmentSpeed:1.06,reflection:1,light:1.3,bloom:1.32,blur:1,focus:.68,colorReactivity:1,saturationBoost:1,gain:1,beatWave:1,highFlash:1},N=Object.keys(M),P=e=>Number.isFinite(e)?Math.max(0,Math.min(1,e)):0;function F(f){let y=new h,b=new a(61,1,.1,130),x,S,C,w,T,E,D=!1,O,A,j=new Promise((e,t)=>{O=e,A=t}),M=document.createElement(`canvas`);function N(){return(w=w*16807%2147483647)/2147483647}let P=()=>N()+N()+N()-1.5;function F({stars:t,arbor:n,bitmap:r,mask:i}){if(r){M.width=r.width,M.height=r.height;try{M.getContext(`2d`).drawImage(r,0,0)}finally{r.close()}}let a=new e,s=new g(n,8);for(let[e,t,n]of[[`position`,3,0],[`grain`,3,3],[`branch`,2,6]])a.setAttribute(e,new o(s,t,n));H.geometry.dispose(),H.geometry=a,L.dispose(),L.needsUpdate=!0,R.dispose(),R.image={data:i,width:M.width,height:M.height},R.needsUpdate=!0;let c=new e,l=new g(t,6);c.setAttribute(`position`,new o(l,3,0)),c.setAttribute(`props`,new o(l,3,3)),V.geometry.dispose(),V.geometry=c,D=!0,O()}let I={},L=new n(M),R=new _(null,1,1,m);R.flipY=!0,R.minFilter=R.magFilter=r,I.externalBackground={value:!1},L.generateMipmaps=!1,L.minFilter=r;for(let e of`time riverTime beatWave highFlash flow bass high energy px wave light blur aspect bloom skyLight swell spark focus crown channels reflection screenHeight mid uHueShift uColorIntensity`.split(` `))I[e]={value:0};I.beats={value:Array.from({length:8},()=>new d(-100,0,0))};function z(e,t,n,r){let i=new l({uniforms:I,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,defines:{MODE:r},vertexShader:t,fragmentShader:n});r===0&&(i.side=2,i.forceSinglePass=!0);let a=r===0?new p(e,i):new s(e,i);return a.frustumCulled=!1,y.add(a),a}let B=`
uniform float high,highFlash,uHueShift,uColorIntensity;
vec3 audioHSL(vec3 hsl,float weight) {
 // Preserve amber highlights and dark silhouettes while the luminous strands change hue.
 float warmth=1.-smoothstep(.06,.20,abs(fract(hsl.x+.44)-.5));
 float response=weight*mix(1.,.18,warmth);
 float tone=fract(hsl.x+uHueShift*response);
 float bass=(uColorIntensity-1.)*weight;
 // Leave room for additive highlights. Lifting lightness too far washes out the bass tint.
 // Compress only the top end so bright strands still respond to stronger bass.
 float remaining=1.-hsl.y;
 float increase=.55*hsl.y*bass;
 float knee=.72*remaining;
 float room=max(remaining-knee,.00001);
 float excess=max(0.,increase-knee);
 float sat=min(1.,hsl.y+min(increase,knee)+room*excess/(room+excess));
 float L=mix(hsl.z,min(hsl.z*1.25,.82),clamp(.09*bass,0.,1.));
 vec3 rgb=clamp(abs(fract(tone+vec3(0.,.666667,.333333))*6.-3.)-1.,0.,1.);
 return L+sat*(rgb-.5)*(1.-abs(2.*L-1.));
}
// Textured sky and stars start in RGB. Preserve their original values at rest.
vec3 audioRGB(vec3 c,float weight) {
 if(uHueShift==0. && uColorIntensity==1.) return c;
 float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),span=hi-lo;
 if(span<.00001) return c;
 float hue=hi==c.r?(c.g-c.b)/span:hi==c.g?2.+(c.b-c.r)/span:4.+(c.r-c.g)/span;
 float L=(hi+lo)*.5;
 return audioHSL(vec3(hue/6.,span/max(.00001,1.-abs(2.*L-1.)),L),weight);
}
vec3 palette(float key,float heat,float weight) {
 float tone=.648+.103*sin(key)+.077*cos(2.1*key);
 if (heat>.67) tone=.067+.047*sin(key);
 return audioHSL(vec3(tone,.77,.619),weight);
}`,V=z(new e,B+`
attribute vec3 props;
uniform float time,px,energy,skyLight,spark;
varying vec3 colorV;
void main(){
float r=position.z;
float phase=time*(1.3+props.z*3.)+props.x*125.;
float blink=pow(.5+.5*sin(phase),7.);
float region=.5+.5*sin(11.*position.x+4.*position.y+time*1.57);
vec3 color=.64+.34*cos(props.y*2.+vec3(0.,2.,4.)); color=mix(color,vec3(.48,.69,1.),.32);
float corona=pow(max(0.,cos(position.y*9.+position.x*7.+time*2.)),4.);
float flash=spark*(.22+1.55*corona);
colorV=audioRGB(color,.68)*(.095+blink*(.78+high*highFlash*1.42)+region*high*highFlash*.33+flash)*skyLight*(.79+.43*energy);
gl_Position=vec4(position.xy*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
gl_PointSize=max(2.,px*(1.8+2.8*r*r)*(1.+blink*.42));
}`,`
varying vec3 colorV;
void main(){
vec2 p=abs(gl_PointCoord-.5);float r=length(p);
float k=exp(-r*r*575.)*1.8+.24*exp(-r*9.)+.62*exp(-min(p.x,p.y)*95.-r*6.);
gl_FragColor=vec4(colorV*k,1.);
}`,3),H=z(new e,B+`
attribute vec3 grain;
attribute vec2 branch;
uniform float px,crown,time,energy,spark;
uniform vec3 beats[8];
varying vec3 shine;
void main(){
 float rim=0.;
 for(int i=0;i<8;i++){
   vec3 b=beats[i];
   float front=(29.-b.x)*.066-branch.x-.62*branch.y;
   float w=max(0.,1.-abs(front)*4.6);
   float side=.5+.5*cos(position.x*12.+b.z);
   rim+=w*w*b.y*side;
 }
 rim=min(rim,1.32);
 float s=grain.y;
 float flick=pow(.5+.5*sin(s*418.+time*(1.3+fract(s*41.)*3.)),5.);
 float drift=sin(31.*position.y+time*1.4+grain.z*25.);
 vec2 p=position.xy+branch.y*vec2(.008*drift,.004*sin(time+grain.z*19.));
 float k=grain.x*10.+grain.z;
 vec3 hue=palette(k,fract(grain.x),1.05);
 float tipFlash=spark*smoothstep(.48,.95,branch.x)*(.24+.76*grain.y);
 shine=mix(hue,vec3(1.,.85,.62),rim*.32)*crown*(.13+.105*drift+.89*flick+.58*rim+.56*tipFlash)*(.86+.12*energy);
 gl_Position=vec4(p*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
 gl_PointSize=clamp(px*(2.1+position.z*position.z*4.2)*(1.+.51*flick+.56*rim),1.6,60.);
}`,`
varying vec3 shine;
void main(){
 vec2 p=abs(gl_PointCoord-.5);float r=length(p);
 float core=exp(-r*r*155.)+.29*exp(-r*r*19.)+.36*exp(-min(p.x,p.y)*64.-r*8.);
 gl_FragColor=vec4(shine*core,1.);
}`,5);w=779;let U=[];for(let e=0;e<15;e++){let t=(e-7)*.151+P()*.028,n=N(),r=.045+N()*.068;for(let e=0;e<16;e++)U.push([t,n,(e/15-.5)*r+P()*.0025,N()])}function W(t){let n=new e,r=[],a=[],o=[];for(let[e,n,i,s]of U){let c=t===0?153:t===1?175:11;function l(t,o,c){r.push(e,t,o),a.push(n,i,s,c)}if(t===0)for(let e=0;e<=c;e++){let t=r.length/3;l(e/c,-1,s),l(e/c,1,s),e<c&&o.push(t,t+1,t+2,t+1,t+3,t+2)}else for(let e=0;e<c;e++)l((e+N())/c,0,N())}n.setAttribute(`position`,new i(r,3)),n.setAttribute(`key`,new i(a,4)),o.length&&n.setIndex(o),z(n,B+`
attribute vec4 key;
uniform float riverTime,beatWave,flow,energy,px,wave,light,blur,aspect,focus,swell,spark,channels,screenHeight;
uniform vec3 beats[8];
varying vec3 tint;varying float defocus,edge;
void main(){
 float a=position.x,ph=key.x*6.283,id=key.z,s=key.w,t=riverTime;
 float z=position.y;
 #if MODE != 0
 z=fract(z-flow*(.099+.014*sin(ph)+.007*id));
 #endif
 float d=2.28+39.*z*z;
 float loc=.5+.5*sin(d*.29+ph+t*.84);
 float open=(.73+.7*loc+.18*swell);
 float u=a+key.y*open+.026*(id-.5)*sin(ph+d*.49+t*.68);
 
 float arch=sin(d*.38+ph+t*.89+key.y*5.);
 float twist=sin(.186*d+t*.64+ph+.53*sin(t*.51+a*3.));
 float turn=channels*(.05+.067*swell)*twist;
 float q=3.73+.327*d;
 float x=(q*(u+turn)+.61*sin(.214*d+.34*t+u*3.)+.32*cos(d*.14-.25*t+u*2.8))*aspect;
 float theta=.34*d+t*1.17+u*4.;
 float shape=.48*sin(theta+sin(5.*u+.42*t))+.22*cos(10.*u-.185*d+.79*t)+.13*sin(17.*u+.58*d-.86*t)+.08*sin(25.*u+d*.78+.67*t);
 float hit=0.,crest=0.;
 for(int i=0;i<8;i++){
   vec3 b=beats[i];
   float delta=(d-b.x-1.52*sin(4.*u+b.z))/(.73+.051*d);
   float p=max(0.,1.-delta*delta*.28);
   float local=b.y*beatWave*(.52+.48*cos(6.5*u+b.z));
   hit+=p*p*local;crest+=max(0.,1.-abs(delta)*1.74)*local;
 }
 hit=min(1.32,hit);crest=min(1.3,crest);
 float y=-1.41-.126*d+wave*((shape+.24*arch*channels+key.y*4.4*twist)*(.4+.018*d)*(.49+swell*.88)+hit*(.31+.018*d))*smoothstep(2.82,6.3,d);
 x+=aspect*hit*(.15+.02*d)*cos(ph)*smoothstep(2.8,6.,d);
 float f=1.-smoothstep(2.55,4.6+3.3*focus,d);
 defocus=clamp(blur*f*(.87+.19*sin(u*8.+t*.51)),0.,1.);
 vec3 col=palette(3.*a+ph+.12*d+key.y*17.,fract(key.x+id*.22),.76);
 col=mix(col,vec3(1.,.825,.59),min(.82,hit*.7));
 float fade=(1.-smoothstep(29.,41.,d))*smoothstep(2.29,3.43,d)*light;
 float shine=clamp(aspect*.68,.39,1.)*(.76+energy*.28+hit*.34+crest*1.07)*fade*(.47+.53*id);
 shine*=.76+.24*sin(.9*d+ph+id+t*1.87);
 vec4 clip=projectionMatrix*vec4(x,y,-d,1.);
 edge=position.z;
 #if MODE == 0
 // Expand in screen space, integrate the lens footprint into each strand.
 float radius=1.16+px*(.38+defocus*10.);
 vec2 normal=normalize(vec2(-y,x*.84));
 clip.xy+=normal*vec2(1./aspect,1.)*edge*radius*2.*clip.w/screenHeight;
 tint=col*(.245+.29*id)*shine*mix(.97,.052,defocus)*min(1.,10./d);
 #else
 float tw=.5+.5*sin(s*684.+t*3.7);
 float radius=(2.6+pow(s,5.)*9.7)*8./d;
 float power=.44+.64*tw+high*highFlash*.51+spark*(.32+.58*tw);
 #if MODE == 2
 col=mix(col,palette(s*25.,s,1.12),.85);
 radius=(7.+s*13.)*8./d;
 power*=1.39;
 #endif
 gl_PointSize=clamp(px*(radius*(1.+.66*defocus)+8.*defocus),1.45,100.);
 col=mix(col,palette(38.*s,s,1.12),.63*defocus);
 tint=col*shine*power*mix(1.,.6,defocus);
 #endif
 gl_Position=clip;
}`,`
varying vec3 tint;varying float defocus,edge;
void main(){
#if MODE == 0
 float k=exp(-edge*edge*mix(7.,3.8,defocus));
 gl_FragColor=vec4(tint*k,1.);
#else
 vec2 p=abs(gl_PointCoord-.5);float r=length(p);
 float core=exp(-r*r*62.)+.26*exp(-r*r*15.);
 float disc=(1.-smoothstep(.26,.5,r))*(.072+.034*smoothstep(.09,.36,r));
 #if MODE == 2
 core+=.51*exp(-min(p.x,p.y)*57.-r*6.);
 disc*=1.52;
 #endif
 gl_FragColor=vec4(tint*mix(core,disc,defocus),1.);
#endif
}`,t)}W(0),W(1),W(2),w=7219;{let t=new e,n=[];for(let e=0;e<4300;e++)n.push(N()*2-1,N(),N());t.setAttribute(`position`,new i(n,3)),z(t,B+`
 uniform vec3 beats[8];
 uniform float px,riverTime,beatWave,flow,energy,wave,light,aspect,blur,focus;
 varying vec3 tint;varying float fog;
 void main(){
   float u=position.x,s=position.z;
   float z=fract(position.y-flow*(.039+.018*s));
   float d=2.55+z*z*23.;
   float x=(u*(3.52+.3*d)+.13*sin(d+riverTime*.46+s*5.))*aspect;
   float lift=0.;
   for(int i=0;i<8;i++){
     vec3 b=beats[i];
     float life=clamp((d-b.x-1.52*sin(4.*u+b.z))*.129+.13,0.,1.);
     lift+=life*(1.-life)*4.*b.y*beatWave*(.52+.48*cos(6.5*u+b.z));
   }
   float tip=pow(s,2.);
   float y=-1.48-.127*d+wave*(.15*sin(u*17.+d*.51+riverTime*1.05)+min(lift,1.4)*(.12+.061*d)*tip)*smoothstep(2.9,5.,d);
   float tw=pow(.5+.5*cos(45.*u+riverTime*(1.9+s*1.9)+s*276.),4.);
   float fade=smoothstep(2.6,3.7,d)*(1.-smoothstep(16.,25.,d));
   fog=clamp(blur*(1.-smoothstep(2.66,4.2+focus*3.5,d)),0.,1.);
   tint=palette(s*64.,fract(157.*s),1.12)*fade*light*(.081+.79*tw+.64*lift*tip)*(.93+.32*energy);
   gl_Position=projectionMatrix*vec4(x,y,-d,1.);
   gl_PointSize=clamp(px*(3.4+27.*pow(s,5.))*(1.+fog*.43)*7./d,1.5,102.);
 }`,`
 varying vec3 tint;varying float fog;
 void main(){
   vec2 p=abs(gl_PointCoord-.5);float r=length(p);
   float k=exp(-r*r*174.)+.24*exp(-r*r*21.)+.51*exp(-min(p.x,p.y)*72.-r*7.);
   gl_FragColor=vec4(tint*mix(k,.27*(1.-smoothstep(.26,.48,r)),fog),1.);
 }`,6)}let G=()=>new c(1,1,{depthBuffer:!1}),K=G(),q=G(),J=G(),Y=new t(-1,1,1,-1,0,2);function X(e,t){let n=new l({depthTest:!1,depthWrite:!1,uniforms:{...I,...t},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D src;uniform vec2 stepUV;`+e});return new p(new v(2,2),n)}let Z=X(`void main(){
vec3 sum=vec3(0.);
for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
vec2 a=vec2(float(i),float(j));sum+=texture2D(src,v+a*stepUV).rgb*exp(-.37*dot(a,a));}
gl_FragColor=vec4(sum*.125,1.);
}`,{src:{value:null},stepUV:{value:new u}}),Q=X(B+`uniform sampler2D sky,smallBlur,bigBlur,treeMask;
uniform bool externalBackground;
uniform float bloom,energy,reflection,time,aspect;
void main(){
float coverage=1.;
vec3 base;
if(externalBackground){
 float water=1.-smoothstep(.29,.38,v.y);
 float trees=texture2D(treeMask,v).r*smoothstep(.31,.37,v.y);
 coverage=mix(.38*water,1.,trees);
 base=mix(vec3(.014,.023,.068)*water,vec3(.009,.009,.032),trees);
}else{
 base=audioRGB(texture2D(sky,v).rgb,.12);
}
if(v.y<.36){
 float d=.36-v.y;
 float w=v.x*aspect;
 float a=sin(v.y*552.+sin(w*29.+time*.85)*2.2+time*1.8)+.5*sin(v.y*328.+w*12.-time*2.);
 vec2 uv=vec2(v.x+.012*a*(.18+d*2.)/aspect,.676-v.y*1.02+.012*a);
 vec3 mirror=texture2D(src,uv).rgb*.72;
 if(externalBackground){
   float shadow=texture2D(treeMask,uv).r*smoothstep(.0,.06,d)*reflection*.32;
   coverage+=shadow*(1.-coverage);
 }else{
   mirror+=audioRGB(texture2D(sky,uv).rgb,.12);
 }
 base+=mirror*vec3(.62,.61,.84)*(.42+.102*a)*smoothstep(.0,.06,d)*reflection;
}
base*=vec3(.84,.90,1.07)*(1.+.08*energy);

vec3 c=texture2D(src,v).rgb;
vec3 radiance=c;
if(bloom>0.){
 vec3 l=texture2D(smallBlur,v).rgb;
 vec3 g=texture2D(bigBlur,v).rgb;
 radiance+=bloom*(l*.58+g*.47)*vec3(1.,.95,1.11);
}
// Compress bright blooms with a shared peak to retain channel ratios.
float peak=max(radiance.r,max(radiance.g,radiance.b));
vec3 glow=1.-exp(-radiance*1.24);
vec3 protectedGlow=radiance*((1.-exp(-peak*1.24))/max(peak,.00001));
glow=mix(glow,protectedGlow,smoothstep(.8,1.8,peak)*energy);
vec3 outColor=base+(1.-base)*glow;
outColor*=1.-.22*smoothstep(.32,.89,length((v-.5)*vec2(1.24,.95)));
// The DOM background shows through clear pixels, not the additive buffer's alpha.
float alpha=max(coverage,max(outColor.r,max(outColor.g,outColor.b)));
gl_FragColor=vec4(outColor,alpha);
}`,{src:{value:K.texture},sky:{value:L},treeMask:{value:R},smallBlur:{value:q.texture},bigBlur:{value:J.texture}}),ee=[[K,q,1.06],[q,J,1.62]];function te(){if(D){if(f.setRenderTarget(K),f.render(y,b),I.bloom.value>0)for(let[e,t,n]of ee)Z.material.uniforms.src.value=e.texture,Z.material.uniforms.stepUV.value.set(n/e.width,n/e.height),f.setRenderTarget(t),f.render(Z,Y);f.setRenderTarget(null),f.render(Q,Y)}}function $(){clearTimeout(T),E?.terminate(),E=null}function ne(){$();let e=Math.max(1,Math.round(Math.min(1600,Math.max(1050,S*C),3e3*S/x))),t=Math.max(1,Math.round(e*x/S));if(D&&t>e==M.width>M.height&&Math.abs(t/M.width-1)<.05&&Math.abs(e/M.height-1)<.05)return;function n(){let n=()=>{$();try{F(k(M,t,e))}catch(e){D?console.warn(`星河之森背景重绘失败`,e):A(e)}};if(typeof OffscreenCanvas>`u`||typeof Worker>`u`)return n();try{let r=new Worker(new URL(`/assets/forestSky.worker-DSJi-jT_.js`,``+import.meta.url),{type:`module`});E=r,r.onmessage=({data:e})=>{if(r!==E)e.bitmap.close();else{$();try{F(e)}catch{n()}}},r.onerror=r.onmessageerror=()=>{r===E&&n()},r.postMessage({w:t,h:e})}catch{n()}}D?T=setTimeout(n,180):n()}function re(e,t,n){if(e===x&&t===S&&n===C)return;x=e,S=t,C=n,b.aspect=I.aspect.value=x/S,b.updateProjectionMatrix(),f.setPixelRatio(C),f.setSize(x,S,!1),I.screenHeight.value=S*C,I.px.value=C*S/930;let r=Math.max(1,Math.floor(x*C)),i=Math.max(1,Math.floor(S*C));K.setSize(r,i),q.setSize(Math.ceil(r/3),Math.ceil(i/3)),J.setSize(Math.ceil(r/9),Math.ceil(i/9)),ne()}function ie(){for(let e of[...y.children,Z,Q])e.geometry.dispose(),e.material.dispose();for(let e of[K,q,J,L,R])e.dispose();$(),O(),M.width=0}return{U:I,draw:te,resize:re,dispose:ie,ready:j}}var I=class{static globalBackgroundPolicy=`inherit`;constructor(e,t={}){this.canvas=e,this.settings={...M},this.updateSettings(t);try{this.renderer=new y({canvas:e,alpha:!0,premultipliedAlpha:!0,powerPreference:`high-performance`}),this.renderer.setClearAlpha(1),this.forest=F(this.renderer),this.initPromise=this.forest.ready.catch(e=>{throw this.dispose(),e}),this.u=this.forest.U,this.resetState(),this.setupGUI(),this.onWindowResize(),this.resizeHandler=()=>this.onWindowResize(),E(e)||window.addEventListener(`resize`,this.resizeHandler)}catch(e){throw this.dispose(),e}}setExternalBackgroundEnabled(e){this.u.externalBackground.value=!!e}cancelInitialization(){this.initializationCancelled=!0,this.dispose()}setupGUI(){this.guiContainer=w(`AnimationLight16-gui-container`),this.scrollStyle=T(this.guiContainer.id),this.settingsButton=S(`AnimationLight16-settings-button`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new x({title:`16.星河之森`,container:this.guiContainer}),this.gui.hide(),this.settingsButton.onclick=()=>this.gui.show(this.gui._hidden);let e=this.settings;this.controllers={};for(let[t,n]of Object.entries(A)){let r=this.gui.addFolder(t);for(let[t,i]of Object.entries(n)){let n=t===`colorReactivity`||t===`saturationBoost`?.05:.01;this.controllers[t]=r.add(e,t,0,j[t]??2,n).name(i).onChange(()=>this.syncUniforms())}}this.syncUniforms()}updateSettings(e){for(let[t,n]of Object.entries(e??{}))Object.hasOwn(this.settings,t)&&Number.isFinite(n)&&(this.settings[t]=f.clamp(n,0,j[t]??2),this.controllers?.[t]?.updateDisplay());this.u&&this.syncUniforms()}onWindowResize(){let{width:e,height:t}=O(this.canvas);if(!e||!t)return;let n=D(this.canvas,()=>Math.min(Math.min(devicePixelRatio,2)*1.35,Math.sqrt(31e5/(e*t))));this.forest.resize(e,t,n)}setMusicPlayer(e){this.musicPlayer!==e&&(this.musicPlayer=e,this.eventCursor=void 0,this.resetState())}resetState(){this.clock=new b,this.skipPastEvents(),this.segment=null,this.pending=[],this.lastPosition=void 0,this.u.time.value=this.u.riverTime.value=this.u.flow.value=0,this.clearWaves()}clearWaves(){this.clearEvents();let e=this.u;e.uHueShift.value=0,e.uColorIntensity.value=1,this.beatAccent=0,e.energy.value=e.swell.value=e.bass.value=e.high.value=e.mid.value=0}skipPastEvents(){this.eventCursor=this.musicPlayer?.readLiveAudioEvents?.(this.eventCursor)?.cursor??void 0}clearEvents(){this.pending.length=0,this.lastOnset=-1/0,this.u.spark.value=0,this.clearFronts()}clearFronts(){this.ptr=0,this.lastImpact=-1/0,this.waveImpulse=0;for(let e of this.u.beats.value)e.set(-100,0,0)}queueEvents(e,t){let n=this.musicPlayer?.readLiveAudioEvents?.(this.eventCursor);if(this.eventCursor=n?.cursor??void 0,!(n&&(n.status!==`ok`||n.missed)&&(this.clearEvents(),n.status!==`reset`||n.missed))&&n)for(let r of n.events)!Number.isFinite(r.timeSec)||r.timeSec<e||(r.kind===`onset`||t&&r.kind===`impact`&&r.band===`bass`)&&this.pending.push(r)}updateEvents(e,t,n){if(!Number.isFinite(e))return;this.queueEvents(n,this.settings.beatWave>0);let r=this.u,i=0;for(let n of this.pending){let a=e-n.timeSec;if(a<0){this.pending[i++]=n;continue}if(a>.28)continue;let o=Math.exp(-a*9);if(n.kind===`onset`){if(n.timeSec-this.lastOnset<.12)continue;this.lastOnset=n.timeSec,r.spark.value=Math.max(r.spark.value,(.55*r.energy.value+.45*r.high.value)*o)}else{if(n.timeSec<=this.lastImpact)continue;this.lastImpact=n.timeSec;let e=(.59+.64*P(n.strength))*this.settings.gain;r.beats.value[this.ptr%r.beats.value.length].set(29-a*t,Math.min(1.52,e),++this.ptr*2.399),this.waveImpulse=Math.max(this.waveImpulse,e*Math.exp(-a*4.8)),r.spark.value=Math.max(r.spark.value,e*o)}}this.pending.length=i}updateWithAudioData(e,t){let n=this.clock.update(e??null,(Number.isFinite(t)?t:performance.now())/1e3),r=e?.audioEyes,i=e?.analysis,a=n.playing&&e?.isPlaying===!0&&i?.status===`fresh`?e.audioFeature?.animation:null,o=r?.input===`loopback`,s=o?r.timeSec:e?.playback?.currentTime??r?.timeSec??n.time,c=this.segment,l=n.discontinuity||!c||c.active!==!!a||c.session!==r?.sessionId||c.playback!==r?.playbackId||c.epoch!==i?.epoch||c.settings!==i?.settingsRevision||c.profile!==i?.profileRevision;l&&(this.clearWaves(),this.segment={active:!!a,session:r?.sessionId,playback:r?.playbackId,epoch:i?.epoch,settings:i?.settingsRevision,profile:i?.profileRevision});let u=s-this.lastPosition;if(this.lastPosition=s,!n.playing)return;let d=l?0:o?n.delta:Number.isFinite(u)?Math.max(0,u):0,{gain:f,speed:p}=this.settings,m=this.u,h=16.4;if(f&&a){this.waveImpulse*=Math.exp(-d*4.8),m.spark.value*=Math.exp(-d*9);for(let e of m.beats.value)e.y&&(e.x-=d*h,e.x<-7&&e.set(-100,0,0));let e=P(a.energy);m.bass.value=P(a.bass*f),m.mid.value=P(a.mid*f),m.high.value=P(a.high*f),m.energy.value=P(e*f),this.beatAccent=P(a.beat*f);let t=c&&c.playback===r?.playbackId&&c.session===r?.sessionId&&(n.discontinuity||c.settings!==i.settingsRevision||c.profile!==i.profileRevision);this.updateEvents(s,h,t?s:s-.28);let o=P((e+.28*P(a.energyTrend))*f);m.swell.value+=(o-m.swell.value)*(1-Math.exp(-d*3.4))}let g=P(a?.motion*f);m.time.value+=d*this.settings.environmentSpeed*(.09+m.energy.value+.56*m.high.value),m.riverTime.value+=d*p*(.85*m.energy.value+.64*m.mid.value+.35*g),m.flow.value+=d*p*(g*.5+m.bass.value*1.02+m.energy.value*.65+this.waveImpulse*this.settings.beatWave*.58),this.updateColor()}syncUniforms(){for(let e of N)this.u[e]&&(this.u[e].value=this.settings[e]);if(this.controllers){let{light:e,blur:t,gain:n,skyLight:r,crown:i,reflection:a}=this.settings,o=this.controllers;for(let t of[`channels`,`wave`,`speed`,`blur`])o[t].disable(!e);o.focus.disable(!e||!t),o.environmentSpeed.disable(!r&&!i&&!a),o.beatWave.disable(!n||!e),o.highFlash.disable(!n||!e&&!r),o.colorReactivity.disable(!n),o.saturationBoost.disable(!n)}let e=!this.settings.gain;e!==this.muted&&(e?this.clearWaves():this.muted&&this.skipPastEvents(),this.muted=e);let t=!this.settings.beatWave;t&&!this.wavesOff?(this.clearFronts(),this.pending=this.pending.filter(e=>e.kind!==`impact`)):!t&&this.wavesOff&&!e&&Number.isFinite(this.lastPosition)&&this.queueEvents(this.lastPosition-.28,!1),this.wavesOff=t,this.updateColor()}updateColor(){let e=this.u,t=e.mid.value+e.high.value,n=Math.tanh(4*(e.high.value-e.mid.value)),r=Math.min(1,t)*this.beatAccent,i=.035*t+.14*n+.16*r,a=this.settings.colorReactivity,o=.22*Math.tanh(i*Math.min(1,a)/.22);e.uHueShift.value=a<=1?o:f.lerp(o,.22*Math.tanh(i*j.colorReactivity/.22),(a-1)/(j.colorReactivity-1)),e.uColorIntensity.value=1+e.bass.value*this.settings.saturationBoost}render(){this.disposed||this.forest.draw()}dispose(){this.disposed||(this.disposed=!0,this.resizeHandler&&window.removeEventListener(`resize`,this.resizeHandler),C(this.settingsButton,this.guiContainer,this.gui),this.scrollStyle?.remove(),this.musicPlayer=null,this.eventCursor=void 0,this.pending=[],this.forest?.dispose(),this.renderer?.dispose())}};export{I as default};