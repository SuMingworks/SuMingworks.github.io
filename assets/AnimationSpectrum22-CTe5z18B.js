import{a as e,i as t,n,r}from"./GUIHelper-BEGkF_Fq.js";import{n as i,r as a}from"./VisualizationApp-CO92nW_H.js";var o=`#version 300 es
layout(location=0) in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0,1);}`,s={seed:`
void main(){

   float x=uv.x-.5,y=uv.y-.5;

   y-=.11*sin(radius*.74+x*6.);
  x+=.085*sin(radius*.54+y*7.);
  float u=x+.065*sin(12.*y+3.*x);

   float v=y-.42*x-.115*sin(8.*u)-.038*sin(19.*u+7.*y);

   float z=v/(.115+.055*cos(13.*x+2.+radius));

   float wave=sin(12.*z+6.*x+sin(z*7.)),b=sin(37.*z+5.*wave);

   vec3 c=mix(vec3(.01,.38,1.6),vec3(1.65,.014,.26),smoothstep(-.32,.28,x+.13*z));

   c=mix(c,vec3(1.6,.65,.025),smoothstep(.35,.85,z+1.1*x));

   c+=vec3(.01,1.,.72)*smoothstep(.2,.48,-x-.22*z);

   float f=exp(-z*z-22.*pow(abs(x),4.))*(.96+.59*wave+.25*b+2.*pow(.5+.5*b,9.));

   vec2 flow=vec2(90.*sin(13.*y+7.*x),65.*cos(14.*x-4.*y));

   if(k<0.){o=texture(a,uv)+vec4(c*f*(-k),0);
  return;
}o=k>.5?vec4(flow,0,1):vec4(c*f,1);

}`,adv:`void main(){
  vec2 v=sampleB(a,uv).xy;
   o=sampleB(b,clamp(uv-dt*v*px,vec2(.001),vec2(.999)))*k;
}`,splat:`void main(){
  vec2 d=uv-point;
  d.x*=aspect;
  float f=exp(-dot(d,d)/radius);
  if(color.z>0.){float q=length(d);
   f*=.66+1.6*pow(.5+.5*cos(345.*q),4.);
}o=texture(a,uv)+vec4(color*f,0);
}`,curl:`void main(){
  float l=texture(a,uv-vec2(px.x,0)).y,r=texture(a,uv+vec2(px.x,0)).y,t=texture(a,uv+vec2(0,px.y)).x,bm=texture(a,uv-vec2(0,px.y)).x;
  o=vec4(.5*(r-l-t+bm),0,0,1);
}`,vort:`void main(){
  float l=abs(texture(b,uv-vec2(px.x,0)).x),r=abs(texture(b,uv+vec2(px.x,0)).x),t=abs(texture(b,uv+vec2(0,px.y)).x),d=abs(texture(b,uv-vec2(0,px.y)).x);
  vec2 f=vec2(t-d,l-r);
  f/=length(f)+.0001;
  f*=k*texture(b,uv).x;
   o=vec4(clamp(texture(a,uv).xy+f*dt,vec2(-600),vec2(600)),0,1);
}`,div:`void main(){
  vec2 v=texture(a,uv).xy;
  float l=uv.x<px.x?-v.x:texture(a,uv-vec2(px.x,0)).x,r=uv.x>1.-px.x?-v.x:texture(a,uv+vec2(px.x,0)).x,t=uv.y>1.-px.y?-v.y:texture(a,uv+vec2(0,px.y)).y,d=uv.y<px.y?-v.y:texture(a,uv-vec2(0,px.y)).y;
  o=vec4(.5*(r-l+t-d),0,0,1);
}`,pressure:`void main(){
  float l=texture(a,uv-vec2(px.x,0)).x,r=texture(a,uv+vec2(px.x,0)).x,t=texture(a,uv+vec2(0,px.y)).x,d=texture(a,uv-vec2(0,px.y)).x;
  o=vec4((l+r+t+d-texture(b,uv).x)*.25,0,0,1);
}`,grad:`void main(){
  float l=texture(b,uv-vec2(px.x,0)).x,r=texture(b,uv+vec2(px.x,0)).x,t=texture(b,uv+vec2(0,px.y)).x,d=texture(b,uv-vec2(0,px.y)).x;
  o=vec4(texture(a,uv).xy-.5*vec2(r-l,t-d),0,1);
}`,display:`
uniform float hueShift, saturation, exposure, externalBackground;
void main(){
  vec3 v=max(sampleB(a,uv).rgb,0.);
  float l=length(sampleB(a,uv-vec2(px.x*2.,0)).rgb),r=length(sampleB(a,uv+vec2(px.x*2.,0)).rgb),t=length(sampleB(a,uv+vec2(0,px.y*2.)).rgb),d=length(sampleB(a,uv-vec2(0,px.y*2.)).rgb);
  vec3 n=normalize(vec3(l-r,d-t,.23));
  float light=.32+.85*max(dot(n,normalize(vec3(-.4,.6,1.))),0.);
  vec3 bloom=vec3(0);
  for(int i=0;
  i<12;
  i++){float ang=float(i)*2.39996;
  vec2 dir=vec2(cos(ang)/aspect,sin(ang));
  for(int j=1;
  j<=3;
  j++){vec3 s=max(sampleB(a,uv+dir*float(j)*.013).rgb,0.);
  bloom+=max(s-.65,0.)/36.;
}}float m=max(v.r,max(v.g,v.b));

   float ridge=1.-n.z;

   float silk=pow(.5+.5*cos(15.*log(1.+m)),6.)*ridge;

   vec3 hue=pow(v/max(.0001,m),vec3(.91));

   vec3 col=hue*(1.-exp(-1.65*m))*(light+.26*ridge+.27*silk);

   col+=vec3(.54,.66,.83)*(.23*silk+.19*ridge)+.29*k*bloom/(1.+bloom);
   col+=vec3(.008,.009,.028)*(1.-externalBackground);
  // Rotate around the neutral axis and preserve the brightest channel.
  vec3 axis=vec3(.577350269);
  vec3 rotated=col*cos(hueShift)+cross(axis,col)*sin(hueShift)
    +axis*dot(axis,col)*(1.-cos(hueShift));
  vec3 tinted=max(mix(vec3(dot(rotated,vec3(.2126,.7152,.0722))),rotated,saturation),0.);
  float peak=max(col.r,max(col.g,col.b));
  vec3 rgb=tinted*(exposure*peak/max(.00001,max(tinted.r,max(tinted.g,tinted.b))));
  // Keep RGB premultiplied so faint dye and bloom blend over the DOM background.
  float coverage=clamp(max(rgb.r,max(rgb.g,rgb.b)),0.,1.);
  o=vec4(rgb,mix(1.,coverage,externalBackground));
}`},c=[[.03,.7,1.5],[1.5,.08,.4],[1.4,.75,.015]];function l(e,t,n,r){let l=e.getExtension(`OES_texture_float_linear`),d=`#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D a,b;uniform vec2 px,point;uniform float dt,k,aspect,radius;uniform vec3 color;
vec4 sampleB(sampler2D s, vec2 q) {
  ${l?`return texture(s,q);`:`
  vec2 z=vec2(textureSize(s,0));
  vec2 f=q*z-.5, i=floor(f), t=fract(f);
  return mix(mix(texture(s,(i+vec2(.5,.5))/z),texture(s,(i+vec2(1.5,.5))/z),t.x),
             mix(texture(s,(i+vec2(.5,1.5))/z),texture(s,(i+vec2(1.5,1.5))/z),t.x),t.y);`}
}
`;function f(t){function n(t,n){let i=e.createShader(t);if(r.shaders.push(i),e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i));return i}let i=e.createProgram();if(r.programs.push(i),e.attachShader(i,n(e.VERTEX_SHADER,o)),e.attachShader(i,n(e.FRAGMENT_SHADER,d+t)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i));return i}let p=Object.fromEntries(Object.entries(s).map(([e,t])=>[e,f(t)])),m=r.buffer=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let h=r.vao=e.createVertexArray();e.bindVertexArray(h),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);function g(t,n){let i=e.createTexture();r.textures.push(i),e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,l?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,n,0,e.RGBA,e.HALF_FLOAT,null);let a=e.createFramebuffer();if(r.buffers.push(a),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`色墨湍流无法创建浮点缓冲`);return e.viewport(0,0,t,n),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),{t:i,f:a,w:t,h:n}}function _(e,t){return{r:g(e,t),w:g(e,t),swap(){[this.r,this.w]=[this.w,this.r]}}}let v,y,b,x,S,C;function w(n,r,i,a,o={}){e.useProgram(n),e.bindFramebuffer(e.FRAMEBUFFER,r?r.f:null),e.viewport(0,0,r?r.w:t.width,r?r.h:t.height);for(let[t,r]of[i,a].entries())r&&(e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,r.t),e.uniform1i(D(n,t?`b`:`a`),t));for(let[t,r]of Object.entries(o)){let i=D(n,t);Array.isArray(r)?r.length===2?e.uniform2fv(i,r):e.uniform3fv(i,r):e.uniform1f(i,r)}e.drawArrays(e.TRIANGLE_STRIP,0,4)}function T(e,t,n,r,i){w(e,t.w,n,r,i),t.swap()}let E=new Map;function D(t,n){E.has(t)||E.set(t,new Map);let r=E.get(t);return r.has(n)||r.set(n,e.getUniformLocation(t,n)),r.get(n)}let O=0,k=0,A=[];function j(e){let t=O*2.4+.46,n=.5+Math.cos(t)*.43,r=.5+Math.sin(t)*.43;A.push({x:n,y:r,vx:-Math.cos(t)*(.15+e*.12)/Math.max(1,C),vy:-Math.sin(t)*(.15+e*.12),age:0,max:1.32+Math.random()*.45,col:c[[0,1,0,2,1][Math.floor(O*1.1)%5]],phase:Math.random()*6.28}),A.length>6&&A.shift()}function M(){O=k=0,A=[],e.bindVertexArray(h);for(let t of[b.r,b.w])e.bindFramebuffer(e.FRAMEBUFFER,t.f),e.clear(e.COLOR_BUFFER_BIT);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),w(p.seed,y.r,null,null,{k:0,radius:0}),w(p.seed,v.r,null,null,{k:1,radius:0}),e.bindFramebuffer(e.FRAMEBUFFER,null)}function N(){let{width:n,height:o}=a(t),s=i(t,()=>Math.min(window.devicePixelRatio||1,1920/Math.max(n,o))),c=Math.max(1,Math.round(n*s)),l=Math.max(1,Math.round(o*s));if(v&&c===t.width&&l===t.height&&C===c/l)return;t.width=c,t.height=l,C=c/l,u(e,r);let d=Math.min(240,1024/Math.max(C,1/C)),f=Math.max(1,Math.round(d*Math.max(1,C))),p=Math.max(1,Math.round(d*Math.max(1,1/C)));v=_(f,p),b=_(f,p),x=g(f,p),S=g(f,p),y=_(f*3,p*3),M()}function P(e,t,r){O+=e;let i=t?Math.min(1,n.sensitivity*(t.bass*.75+t.energy*.5)):.3+.2*Math.sin(O*.8);k-=e*n.frequency,(k<=0||r>0)&&(j(i),k=t?1.8-i:.78+Math.random()*.36);let a=[1/v.r.w,1/v.r.h];for(let t of A){t.age+=e;let a=n.bend*Math.sin(t.age*4+t.phase),o=t.vx*Math.cos(a)-t.vy*Math.sin(a)/C,s=t.vy*Math.cos(a)+t.vx*Math.sin(a)*C;t.x+=o*e,t.y+=s*e;let c=n.power*(.55+i*1.4),l=Math.sin(Math.PI*Math.min(.99,t.age/t.max))*.8+.2,u=Math.sin(O*12+t.phase)*30;T(p.splat,v,v.r,null,{point:[t.x,t.y],aspect:C,radius:.0011*n.width**2,color:[(o*650*C+u)*c*l*e*60,(s*650-u)*c*l*e*60,0]}),T(p.splat,y,y.r,null,{point:[t.x,t.y],aspect:C,radius:65e-5*n.width**2,color:t.col.map(t=>t*c*l*e*60*(.39+r))})}A=A.filter(e=>e.age<e.max),T(p.seed,y,y.r,null,{k:-e*(.45+i*.58),radius:O}),w(p.curl,x,v.r,null,{px:a}),T(p.vort,v,v.r,x,{px:a,dt:e,k:n.curl}),w(p.div,S,v.r,null,{px:a});for(let e=0;e<18;e++)T(p.pressure,b,b.r,S,{px:a});T(p.grad,v,v.r,b.r,{px:a}),T(p.adv,v,v.r,v.r,{px:a,dt:e,k:.992**(e*60)}),T(p.adv,y,v.r,y.r,{px:a,dt:e,k:n.life**(e*60)})}function F(t,r,i,a=!1){e.bindVertexArray(h),t>0&&P(t,r,i);let o=r?.mid??0,s=r?.high??0,c=r?.bass??0,l=n.hue+n.audioHue*(o*.65+s*.35);w(p.display,null,y.r,null,{px:[1/y.r.w,1/y.r.h],aspect:C,k:n.glow*(1+s*n.trebleGlow),hueShift:l*Math.PI/180,saturation:n.saturation*(1+c*n.bassSaturation),exposure:n.exposure,externalBackground:Number(a)})}return{resize:N,reset:M,draw:F}}function u(e,t){for(let n of t.textures)e.deleteTexture(n);for(let n of t.buffers)e.deleteFramebuffer(n);t.textures.length=t.buffers.length=0}function d(e){return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}var f=class{constructor(n,i={}){let a=this.gl=n.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!a?.getExtension(`EXT_color_buffer_float`))throw Error(`色墨湍流需要 WebGL2 浮点渲染支持`);this.renderer={domElement:n,getContext:()=>a},this.resources={textures:[],buffers:[],shaders:[],programs:[]},this.settings={},this.impact=0;try{this.sim=l(a,n,this.settings,this.resources),this.onWindowResize(),this.guiContainer=r(`AnimationSpectrum22-gui-container`),this.settingsButton=t(`AnimationSpectrum22-settings-button`),this.settingsButton.setAttribute(`aria-label`,`色墨湍流设置`),document.body.append(this.guiContainer,this.settingsButton);let o=this.gui=new e({title:`22.色墨湍流`,container:this.guiContainer}),s=(e,t)=>{for(let[n,r,a,o,s,c]of t)this.settings[n]=Number.isFinite(i[n])?Math.max(o,Math.min(s,i[n])):a,e.add(this.settings,n,o,s,c).name(r)};s(o.addFolder(`音乐响应`),[[`sensitivity`,`能量灵敏度`,1,0,2,.05],[`impactGain`,`低频冲击`,1,0,3,.05],[`trebleGlow`,`高频增光`,0,0,2,.05],[`audioHue`,`音乐变色幅度`,90,0,180,1],[`bassSaturation`,`低频增艳`,.2,0,1,.05]]),s(o.addFolder(`喷流与旋涡`),[[`power`,`喷射强度`,1,.3,2.5,.05],[`frequency`,`自动喷射频率`,1,.3,3,.05],[`width`,`喷流宽度`,1,.3,2.5,.05],[`bend`,`轨迹弯曲`,.88,0,2,.01],[`curl`,`涡旋强度`,23,0,55,1],[`life`,`烟雾留存`,.987,.94,.999,.001]]),s(o.addFolder(`色彩与光影`),[[`hue`,`色相偏移`,0,-180,180,1],[`saturation`,`饱和度`,1,0,2,.05],[`exposure`,`亮度`,1,.3,2,.05],[`glow`,`发光强度`,1.4,0,3,.05]]),o.add(this,`resetState`).name(`重置流场`),o.hide(),this.toggleGUI=()=>o.show(o.domElement.style.display===`none`),this.settingsButton.addEventListener(`click`,this.toggleGUI)}catch(e){throw this.dispose(),e}}setExternalBackgroundEnabled(e){this.externalBackground=!!e}resetState(){this.disposed||this.gl.isContextLost()||(this.impact=0,this.previous=void 0,this.sim.reset())}onWindowResize(){!this.disposed&&!this.gl.isContextLost()&&this.sim.resize()}setMusicPlayer(e){this.player!==e&&(this.player=e,this.eventCursor=void 0,this.impact=0)}updateWithAudioData(e){if(this.disposed)return;let t=e?.isPlaying&&!e.playback?.seeking&&e.analysis?.status===`fresh`?e.audioFeature?.animation:null;this.audio=t?{bass:d(t.bass),energy:d(t.energy),mid:d(t.mid),high:d(t.high)}:null;let n=this.player?.readLiveAudioEvents?.(this.eventCursor);if(this.eventCursor=n?.cursor??void 0,!this.audio||n?.status!==`ok`||!this.settings.impactGain){this.impact=0;return}let r=e.audioEyes?.input===`file`,i=r?e.playback?.currentTime:e.audioEyes?.timeSec,a=.1*(r?e.playback?.playbackRate??1:1);for(let e of n.events){if(e.kind!==`impact`||e.band!==`bass`)continue;let t=i-e.timeSec;!Number.isFinite(t)||Math.abs(t)>a||!Number.isFinite(e.strength)||(this.impact=Math.max(this.impact,Math.min(1,e.strength)*this.settings.impactGain))}}render(){if(this.disposed||this.gl.isContextLost())return;let e=performance.now(),t=Math.min(.025,(e-(this.previous??e-16))/1e3);this.sim.draw(t,this.audio,this.impact,this.externalBackground),t>0&&(this.impact=0),this.previous=e}dispose(){if(this.disposed)return;this.disposed=!0,this.toggleGUI&&this.settingsButton.removeEventListener(`click`,this.toggleGUI),n(this.settingsButton,this.guiContainer,this.gui);let{gl:e,resources:t}=this;e.useProgram(null),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),u(e,t);for(let n of t.programs)e.deleteProgram(n);for(let n of t.shaders)e.deleteShader(n);t.buffer&&e.deleteBuffer(t.buffer),t.vao&&e.deleteVertexArray(t.vao),this.sim=null,this.setMusicPlayer(null),this.audio=null}};export{f as default};