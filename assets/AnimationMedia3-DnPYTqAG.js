import{Kn as e,Lr as t,aa as n,ca as r,co as i,po as a,pr as o,sa as s,uo as c,zr as l}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as u,r as d}from"./VisualizationApp-CO92nW_H.js";import{a as ee,i as te,n as ne,r as re,t as ie}from"./GUIHelper-BEGkF_Fq.js";import{E as ae}from"./dist-DKq6-tu0.js";var f=class{static globalBackgroundPolicy=`independent`;constructor(f,oe={}){let p=f;this.canvas=f,this.globalBackgroundPolicy=`independent`;let m=this.guiContainer=re(`AnimationMedia3-gui-container`),se=this.scrollbarStyle=ie(m.id);se.textContent+=`#${m.id} #AnimationMedia3-thumbs { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; max-height:145px; overflow:auto; } #${m.id} .thumb { height:44px; padding:0; border:2px solid transparent; opacity:.65; cursor:pointer; } #${m.id} .thumb.selected { border-color:#d5b7fa; opacity:1; } #${m.id} .thumb img { width:100%; height:100%; object-fit:cover; } #${m.id} [role=status] { font-size:11px; padding:6px; }`,document.body.append(m);let h=e=>m.querySelector(`#AnimationMedia3-${e}`),g=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ce={x:.5,y:.5},le=[],_=[[`fadeCurve`,`淡化曲线`,1,.3,3,.05,[`fade`]],[`slideSoftness`,`滑动接缝柔度`,.005,.001,.08,.001,[`slide`]],[`focusBlur`,`焦点模糊半径 / px`,10,0,50,1,[`focus`]],[`flowAmplitude`,`流动幅度`,.009,0,.05,.001,[`flow`]],[`flowFrequency`,`流动纹理频率`,18,4,40,1,[`flow`]],[`radialSoftness`,`径向柔边宽度`,.06,.005,.2,.005,[`radial`]],[`depthBlur`,`景深模糊半径 / px`,8,0,40,1,[`depth`]],[`depthZoom`,`景深穿越幅度`,.13,0,.3,.005,[`depth`]],[`glowBrightness`,`柔光亮度`,.15,0,.5,.01,[`light`]],[`glowSpread`,`柔光集中程度`,3.8,1,10,.1,[`light`]],[`dragBlur`,`拖影半径 / px`,22,0,80,1,[`blur`]],[`dragOffset`,`拖影偏移`,.012,0,.06,.001,[`blur`]],[`layerCount`,`错位层数`,5,2,10,1,[`layers`]],[`layerDelay`,`层间延迟比例`,.055,0,.09,.005,[`layers`]],[`layerOffset`,`层偏移幅度`,.014,0,.08,.001,[`layers`]],[`contourSoftness`,`轮廓融合柔度`,.06,.005,.25,.005,[`contour`]],[`rippleAmplitude`,`涟漪位移幅度`,.008,0,.05,.001,[`ripple`]],[`rippleWidth`,`涟漪波环宽度`,.065,.01,.2,.005,[`ripple`]],[`rotateAngle`,`旋转角度 / 度`,1.49,0,12,.1,[`rotate`]],[`rotateZoom`,`旋转附加缩放`,.035,0,.2,.005,[`rotate`]],[`foldWidth`,`折页宽度`,.085,.01,.25,.005,[`fold`]],[`foldBend`,`折页弯曲幅度`,.035,0,.12,.005,[`fold`]],[`foldShadow`,`折页阴影强度`,.18,0,.6,.01,[`fold`]],[`grainSize`,`颗粒大小 / px`,2,1,16,1,[`grain`]],[`grainContrast`,`颗粒亮度差`,.035,0,.2,.005,[`grain`]],[`inkScale`,`渗透纹理密度`,4,1,12,.1,[`ink`]],[`inkSoftness`,`渗透融合柔度`,.14,.01,.3,.005,[`ink`]],[`colorSoftness`,`相似色融合柔度`,.07,.005,.25,.005,[`colorMatch`]],[`compositionZoom`,`主体对齐附加缩放`,.04,0,.2,.005,[`composition`]],[`beamWidth`,`光带宽度`,.045,.005,.2,.005,[`beam`]],[`beamBrightness`,`光带亮度`,.2,0,.7,.01,[`beam`]],[`beamSlope`,`光带倾斜比例`,.25,0,.8,.01,[`beam`]],[`protectSoftness`,`主体保护边界柔度`,.07,.005,.25,.005,[`protect`]],[`bloomScale`,`墨迹纹理密度`,8,2,24,.5,[`inkBloom`]],[`bloomRoughness`,`墨迹边缘起伏`,.055,0,.12,.005,[`inkBloom`]],[`bloomSoftness`,`墨迹边缘柔度`,.085,.005,.25,.005,[`inkBloom`]],[`shakeDistance`,`下震幅度 / 画高 %`,5.5,0,20,.5,[`shakeDown`]],[`shakeCut`,`切换时刻 / 时长 %`,27,10,75,1,[`shakeDown`]],[`shakeRebound`,`回弹幅度 / 下震 %`,16,0,80,1,[`shakeDown`]]],ue=[[`videoBrightness`,`视频亮度`,1,.75,1.35,.01],[`saturation`,`视频饱和度`,1,0,2,.01],[`contrast`,`视频对比度`,1,.6,1.5,.01],[`temperature`,`视频色温`,0,-1,1,.01],[`exposure`,`场景曝光`,1,.7,1.4,.01]],de=Object.freeze({...Object.fromEntries(ue.map(([e,,t])=>[e,t])),...Object.fromEntries(_.map(([e,,t])=>[e,t])),mode:`push`,fit:`cover`,sensitivity:1.15,transition:.4,transitionStrength:.5,audioModulation:!0,transitionDirection:`auto`,feather:.08,pushAmount:.06,motion:.45,animationEnabled:!0,animation:`breath`,radialX:.5,radialY:.5,shuffle:!1,videoSound:!1}),v=this.settings={...de,...oe};function fe(e){if(e!==`shakeCut`)return v[e];if(v.shakeCut===de.shakeCut)return .18;let t=v.shakeCut/100;return t*t*(3-2*t)}this.defaultSettings=de,v.mode===`auto`&&(v.mode=`push`);let y,b,x,S,C,w,T,E={zoom:0,velocity:0,lightStart:-100,lightStrength:0},D=[],O=[],k=0,A=0,j=null,M=null,N=0,P=0,F=0,pe=performance.now(),I=0,L=new Set,R=!1,z=null,B=null,V=null,H=0,U=Promise.resolve(),W=null,G=!1,K=!1,q={energy:0,onset:!1,onsetStrength:0},J=0,me=0,he=0;class ge{constructor(){this.reset()}reset(){this.previous=0,this.armed=!0}update(e,t,n){let r=Math.max(0,Number.isFinite(e)?e:0),i=.08/Math.max(.5,n);if(!Number.isFinite(t)||t<.006)return this.previous=r,this.armed=!0,!1;r<=i*.4&&(this.armed=!0);let a=r>=i&&(this.armed||r-this.previous>=i*.5&&r>this.previous*1.35);return this.previous=r,a&&(this.armed=!1),a}}let Y=new ge;function X(e){h(`status`).textContent=e}function _e(){y=new ae({antialias:!0,canvas:f,alpha:!1,powerPreference:`high-performance`}),y.setPixelRatio(u(y.domElement,()=>Math.min(devicePixelRatio,1.5))),y.outputColorSpace=n,y.toneMapping=1,y.toneMappingExposure=v.exposure,y.setClearColor(592656),this.renderer=y,b=new s,x=new t(40,1,.1,100),x.position.z=5,S=new r({depthTest:!1,depthWrite:!1,uniforms:{videoBrightness:{value:v.videoBrightness},videoSaturation:{value:v.saturation},videoContrast:{value:v.contrast},videoTemperature:{value:v.temperature},...Object.fromEntries(_.map(([e])=>[e,{value:fe(e)}])),texA:{value:null},texB:{value:null},aspectA:{value:1},aspectB:{value:1},screenAspect:{value:1},progress:{value:0},mode:{value:0},contain:{value:0},zoomA:{value:1},zoomB:{value:1},panA:{value:new i},panB:{value:new i},direction:{value:1},feather:{value:.08},pushAmount:{value:.06},effectStrength:{value:0},focalPoint:{value:new i(.5,.5)},subjectA:{value:new i(.5,.5)},subjectB:{value:new i(.5,.5)},pixelStep:{value:new i(1/d(p).width,1/d(p).height)},animMode:{value:0},animStrength:{value:0},animTime:{value:0},animEnergy:{value:0},lightAge:{value:100},lightStrength:{value:0},clipID_A:{value:0},clipID_B:{value:0},ripples:{value:[new c(0,0,-100,0),new c(0,0,-100,0),new c(0,0,-100,0),new c(0,0,-100,0)]},rippleClip:{value:[-1,-1,-1,-1]}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform float ${_.map(([e])=>e).join(`,`)};
 uniform float videoBrightness,videoSaturation,videoContrast,videoTemperature;
 uniform sampler2D texA,texB; uniform float aspectA,aspectB,screenAspect,progress,mode,contain,zoomA,zoomB,direction,feather,pushAmount,effectStrength; uniform vec2 panA,panB,pixelStep,focalPoint,subjectA,subjectB;
 uniform float animMode,animStrength,animTime,animEnergy,lightAge,lightStrength,clipID_A,clipID_B;
 uniform vec4 ripples[4];uniform float rippleClip[4];varying vec2 vUv;
 vec4 sampleFrame(sampler2D tex,float aspect,vec2 uv,float zoom,vec2 pan){
 vec2 q=uv-.5;
 if(contain>.5){if(aspect>screenAspect)q.y*=aspect/screenAspect;else q.x*=screenAspect/aspect;}
 else {if(aspect>screenAspect)q.x*=screenAspect/aspect;else q.y*=aspect/screenAspect;}
 q=q/zoom+pan; vec2 p=q+.5; float inside=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);
 vec4 c=texture2D(tex,clamp(p,0.,1.));
 // VideoTexture 上传使用线性存储；显式解码以保持图片版的线性色彩运算。
 c=sRGBTransferEOTF(c);
 // Linear-light video adjustments: saturation, contrast and temperature.
 float luma=dot(c.rgb,vec3(.2126,.7152,.0722));
 c.rgb=mix(vec3(luma),c.rgb,videoSaturation);
 c.rgb=(c.rgb-.5)*videoContrast+.5;
 c.rgb*=vec3(1.+videoTemperature*.12,1.,1.-videoTemperature*.12);
 c.rgb=max(c.rgb,vec3(0.))*videoBrightness;
 return mix(vec4(.003,.004,.007,1.),c,inside);
 }
 // Nine taps, normalized weights. Clamp screen UV to avoid dark edge sampling.
 vec4 focused(sampler2D tex,float aspect,vec2 uv,float zoom,vec2 pan,float radius){
 vec2 d=pixelStep*radius;
 vec4 c=sampleFrame(tex,aspect,uv,zoom,pan)*.25;
 c+=sampleFrame(tex,aspect,clamp(uv+vec2(d.x,0.),0.,1.),zoom,pan)*.125;
 c+=sampleFrame(tex,aspect,clamp(uv-vec2(d.x,0.),0.,1.),zoom,pan)*.125;
 c+=sampleFrame(tex,aspect,clamp(uv+vec2(0.,d.y),0.,1.),zoom,pan)*.125;
 c+=sampleFrame(tex,aspect,clamp(uv-vec2(0.,d.y),0.,1.),zoom,pan)*.125;
 c+=sampleFrame(tex,aspect,clamp(uv+d*.7071,0.,1.),zoom,pan)*.0625;
 c+=sampleFrame(tex,aspect,clamp(uv-d*.7071,0.,1.),zoom,pan)*.0625;
 c+=sampleFrame(tex,aspect,clamp(uv+vec2(d.x,-d.y)*.7071,0.,1.),zoom,pan)*.0625;
 c+=sampleFrame(tex,aspect,clamp(uv+vec2(-d.x,d.y)*.7071,0.,1.),zoom,pan)*.0625;
 return c;
 }
 vec4 directionalBlur(sampler2D tex,float aspect,vec2 uv,float zoom,vec2 pan,vec2 axis,float radius){
 vec2 d=pixelStep*axis*(radius/3.);
 vec4 c=sampleFrame(tex,aspect,clamp(uv,0.,1.),zoom,pan)*.28;
 c+=sampleFrame(tex,aspect,clamp(uv+d,0.,1.),zoom,pan)*.20;
 c+=sampleFrame(tex,aspect,clamp(uv-d,0.,1.),zoom,pan)*.20;
 c+=sampleFrame(tex,aspect,clamp(uv+d*2.,0.,1.),zoom,pan)*.11;
 c+=sampleFrame(tex,aspect,clamp(uv-d*2.,0.,1.),zoom,pan)*.11;
 c+=sampleFrame(tex,aspect,clamp(uv+d*3.,0.,1.),zoom,pan)*.05;
 c+=sampleFrame(tex,aspect,clamp(uv-d*3.,0.,1.),zoom,pan)*.05;
 return c;
 }
 float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float smoothNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+vec2(1.,1.)),f.x),f.y);
 }
 vec2 rotatedUV(vec2 uv,float angle){
 vec2 q=(uv-.5)*vec2(screenAspect,1.);float c=cos(angle),s=sin(angle);
 return .5+mat2(c,-s,s,c)*q/vec2(screenAspect,1.);
 }
 float rotationCover(float angle){return max(1.,cos(angle)+abs(sin(angle))*max(screenAspect,1./screenAspect));}
 float alignmentScale(vec2 focus,vec2 anchor){
 vec2 lo=anchor/max(focus,vec2(.01)),hi=(1.-anchor)/max(1.-focus,vec2(.01));
 return max(1.,max(max(lo.x,lo.y),max(hi.x,hi.y)));
 }
 vec2 animatedUV(vec2 uv,float slot){
 vec2 subject=slot<.5?subjectA:subjectB;
 vec2 metric=vec2(screenAspect,1.);
 float border=smoothstep(0.,.12,uv.x)*smoothstep(0.,.12,1.-uv.x)*smoothstep(0.,.12,uv.y)*smoothstep(0.,.12,1.-uv.y);
 if(animMode>2.5){
 float id=slot<.5?clipID_A:clipID_B;
 for(int i=0;i<4;i++){
 float age=animTime-ripples[i].z;
 if(age>=0.&&age<2.8&&abs(id-rippleClip[i])<.5){
 vec2 q=(uv-ripples[i].xy)*metric;float d=length(q),radius=age*.38;
 float ring=exp(-pow((d-radius)/.055,2.))*sin((d-radius)*65.);
 uv+=q/max(d,.001)/metric*ring*.012*ripples[i].w*animStrength*exp(-age*1.1)*border;
 }
 }
 }
 else if(animMode>1.5){
 float d=length((uv-subject)*metric);
 float outside=smoothstep(.18,.52,d);
 vec2 flow=vec2(sin(uv.y*12.+animTime*.65),cos(uv.x*10.-animTime*.52));
 uv+=flow*.010*animStrength*animEnergy*outside*border;
 }
 return clamp(uv,0.,1.);
 }
 void main(){float p=progress; vec2 a=animatedUV(vUv,0.),b=animatedUV(vUv,1.);float za=zoomA,zb=zoomB;
 // Every mode returns the unmodified outgoing/incoming frame at its endpoints.
 if(p<=0.)gl_FragColor=sampleFrame(texA,aspectA,a,za,panA);
 else if(p>=1.)gl_FragColor=sampleFrame(texB,aspectB,b,zb,panB);
 else if(mode>21.5){
 float hit=shakeCut;
 float phase=p<hit ? p*(.18/hit) : .18+(p-hit)*(.82/(1.-hit));
 float drop=smoothstep(0.,.18,phase)-smoothstep(.18,.62,phase);
 float rebound=smoothstep(.46,.68,phase)-smoothstep(.68,1.,phase);
 float offset=(drop-(shakeRebound/100.)*rebound)*(.055+.025*effectStrength)*(shakeDistance/5.5);
 vec2 uv=p<hit?a:b;
 uv.y+=offset;
 if(contain<.5)uv.y=1.-abs(1.-abs(uv.y));
 gl_FragColor=p<hit?sampleFrame(texA,aspectA,uv,za,panA):sampleFrame(texB,aspectB,uv,zb,panB);
 }
 else if(mode>20.5){
 vec2 metric=vec2(screenAspect,1.);
 float margin=bloomSoftness+bloomRoughness*.5;
 float radius=mix(-margin,length(vec2(screenAspect,1.))/.65+margin,p);
 float field=10.;
 for(int i=0;i<5;i++){
 float f=float(i);
 vec2 center=vec2(.16+.68*hash21(vec2(f,17.)),.16+.68*hash21(vec2(f,53.)));
 float d=length((vUv-center)*metric)/(.65+.55*hash21(vec2(f,91.)));
 float rough=(smoothNoise(vUv*vec2(screenAspect,1.)*bloomScale+f*3.)-.5)*bloomRoughness;
 field=min(field,d+rough);
 }
 // Scale growth to viewport aspect so seeds also reach wide-screen corners.

 float reveal=1.-smoothstep(radius-bloomSoftness,radius+bloomSoftness,field);
 gl_FragColor=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>19.5){
 vec2 metric=vec2(screenAspect,1.);
 float d=length((vUv-subjectA)*metric);
 float extent=length(max(subjectA,1.-subjectA)*metric);
 float radius=mix(extent+protectSoftness,-protectSoftness,p);
 float reveal=smoothstep(radius-protectSoftness,radius+protectSoftness,d);
 gl_FragColor=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>18.5){
 float x=(direction>0.?vUv.x:1.-vUv.x)*(1.-beamSlope)+vUv.y*beamSlope;
 float edge=mix(-.09,1.09,p);
 float reveal=1.-smoothstep(edge-.06,edge+.06,x);
 vec4 c=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 float beam=exp(-pow((x-edge)/beamWidth,2.))*sin(3.14159265*p);
 c.rgb+=vec3(.9,.94,1.)*(1.-c.rgb)*beam*beamBrightness;
 gl_FragColor=c;
 }
 else if(mode>17.5){
 vec2 anchor=mix(subjectA,subjectB,p);
 float envelope=sin(3.14159265*p);
 float scaleA=alignmentScale(subjectA,anchor)+compositionZoom*envelope;
 float scaleB=alignmentScale(subjectB,anchor)+compositionZoom*envelope;
 vec2 alignedA=subjectA+(vUv-anchor)/scaleA,alignedB=subjectB+(vUv-anchor)/scaleB;
 gl_FragColor=mix(sampleFrame(texA,aspectA,alignedA,za,panA),sampleFrame(texB,aspectB,alignedB,zb,panB),p);
 }
 else if(mode>16.5){
 vec4 oldClip=sampleFrame(texA,aspectA,a,za,panA),newClip=sampleFrame(texB,aspectB,b,zb,panB);
 float similarity=1.-clamp(length(oldClip.rgb-newClip.rgb)/1.7320508,0.,1.);
 float threshold=mix(1.+colorSoftness,-colorSoftness,p);
 float reveal=smoothstep(threshold-colorSoftness,threshold+colorSoftness,similarity);
 gl_FragColor=mix(oldClip,newClip,reveal);
 }
 else if(mode>15.5){
 // Smooth, fixed organic field; no animated noise or flicker.
 vec2 field=vUv*vec2(screenAspect,1.)*inkScale;
 field+=vec2(smoothNoise(field*.7),smoothNoise(field*.7+19.))*1.6;
 float organic=.65*smoothNoise(field)+.25*smoothNoise(field*2.+8.)+.10*smoothNoise(field*4.+31.);
 vec4 oldClip=sampleFrame(texA,aspectA,a,za,panA),newClip=sampleFrame(texB,aspectB,b,zb,panB);
 float chroma=max(newClip.r,max(newClip.g,newClip.b))-min(newClip.r,min(newClip.g,newClip.b));
 float threshold=clamp(organic*.86+(1.-chroma)*.14,0.,1.);
 float reveal=smoothstep(threshold-inkSoftness,threshold+inkSoftness,mix(-inkSoftness,1.+inkSoftness,p));
 gl_FragColor=mix(oldClip,newClip,reveal);
 }
 else if(mode>14.5){
 float grain=hash21(floor(vUv/(pixelStep*grainSize)));
 float reveal=smoothstep(grain-.09,grain+.09,mix(-.09,1.09,p));
 vec4 c=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 c.rgb+=(grain-.5)*grainContrast*sin(3.14159265*p);
 gl_FragColor=vec4(clamp(c.rgb,0.,1.),1.);
 }
 else if(mode>13.5){
 float envelope=sin(3.14159265*p);
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(1.12,-.12,p)+foldBend*sin(vUv.y*3.14159265)*envelope;
 float width=foldWidth*envelope;
 float band=exp(-pow((x-edge)/max(width,.003),2.));
 float warped=x-foldBend*envelope*band;
 vec2 uv=vec2(direction>0.?warped:1.-warped,vUv.y);
 vec4 front=sampleFrame(texA,aspectA,clamp(uv,0.,1.),za,panA);
 front.rgb*=1.-.15*band*envelope;
 vec4 back=sampleFrame(texB,aspectB,b,zb,panB);
 float shadow=exp(-pow((x-edge-width*.6)/max(width,.008),2.))*foldShadow*envelope;
 back.rgb*=1.-shadow;
 float keep=1.-smoothstep(edge-.003,edge+.003,x);
 vec4 c=mix(back,front,keep);
 if(x>edge&&x<edge+width){
 float t=(x-edge)/max(width,.003);
 vec2 reverseUV=vec2(direction>0.?edge-(x-edge)*1.3:1.-edge+(x-edge)*1.3,vUv.y);
 vec4 paper=sampleFrame(texA,aspectA,clamp(reverseUV,0.,1.),za,panA);
 paper.rgb=mix(paper.rgb,vec3(.93,.91,.87),.78)*(1.-.16*sin(t*3.14159265));
 c=mix(c,paper,1.-smoothstep(.82,1.,t));
 }
 gl_FragColor=c;
 }
 else if(mode>12.5){
 float oldAngle=direction*radians(rotateAngle)*p,newAngle=-direction*radians(rotateAngle)*(1.-p);
 gl_FragColor=mix(sampleFrame(texA,aspectA,rotatedUV(a,oldAngle),za*rotationCover(oldAngle)*(1.+rotateZoom*p),panA),sampleFrame(texB,aspectB,rotatedUV(b,newAngle),zb*rotationCover(newAngle)*(1.+rotateZoom*(1.-p)),panB),p);
 }
 else if(mode>11.5){
 vec2 metric=vec2(screenAspect,1.);
 vec2 q=(vUv-focalPoint)*metric;
 float distanceToFocus=length(q);
 float extent=length(max(focalPoint,1.-focalPoint)*metric);
 float radius=mix(-.12,extent+.12,p);
 float ring=exp(-pow((distanceToFocus-radius)/rippleWidth,2.))*sin(3.14159265*p);
 float border=smoothstep(0.,.10,vUv.x)*smoothstep(0.,.10,1.-vUv.x)*smoothstep(0.,.10,vUv.y)*smoothstep(0.,.10,1.-vUv.y);
 vec2 displacement=(q/max(distanceToFocus,.001))/metric*ring*border*(rippleAmplitude*(1.+1.25*effectStrength));
 float reveal=1.-smoothstep(radius-.055,radius+.055,distanceToFocus);
 gl_FragColor=mix(sampleFrame(texA,aspectA,a+displacement,za,panA),sampleFrame(texB,aspectB,b-displacement,zb,panB),reveal);
 }
 else if(mode>10.5){
 vec4 oldClip=sampleFrame(texA,aspectA,a,za,panA);
 vec4 newClip=sampleFrame(texB,aspectB,b,zb,panB);
 // Incoming frame luminance determines the order: highlights appear first.
 float luminance=dot(newClip.rgb,vec3(.2126,.7152,.0722));
 float softness=contourSoftness;
 float threshold=mix(1.+softness,-softness,p);
 float reveal=smoothstep(threshold-softness,threshold+softness,luminance);
 gl_FragColor=mix(oldClip,newClip,reveal);
 }
 else if(mode>9.5){
 float layer=min(layerCount-1.,floor(vUv.y*layerCount));
 // Alternate even/odd rows without duplicate delays for even layer counts.
 float order=mod(layer,2.)<.5?layer*.5:ceil(layerCount*.5)+floor(layer*.5);
 float t=clamp((p-order*layerDelay)/(1.-(layerCount-1.)*layerDelay),0.,1.);
 t=t*t*(3.-2.*t);
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(-.05,1.05,t);
 float reveal=1.-smoothstep(edge-.05,edge+.05,x);
 float envelope=4.*t*(1.-t);
 vec2 offset=vec2(direction*layerOffset*envelope,0.);
 gl_FragColor=mix(sampleFrame(texA,aspectA,clamp(a+offset,0.,1.),za,panA),sampleFrame(texB,aspectB,clamp(b-offset,0.,1.),zb,panB),reveal);
 }
 else if(mode>8.5){
 float envelope=sin(3.14159265*p);
 float radius=(dragBlur*(1.+.8181818*effectStrength))*envelope;
 vec2 axis=normalize(vec2(direction,.12));
 vec2 offset=axis*dragOffset*envelope;
 gl_FragColor=mix(directionalBlur(texA,aspectA,a+offset,za,panA,axis,radius),directionalBlur(texB,aspectB,b-offset,zb,panB,axis,radius),p);
 }
 else if(mode>7.5){
 vec2 q=(vUv-vec2(.5,.5))*vec2(screenAspect,1.);
 float light=exp(-dot(q,q)*glowSpread);
 float envelope=4.*p*(1.-p);
 float reveal=clamp(p+.13*light*envelope,0.,1.);
 vec4 c=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 c.rgb+=vec3(1.,.88,.74)*(1.-c.rgb)*light*envelope*(glowBrightness*(1.+.5333333*effectStrength));
 gl_FragColor=c;
 }
 else if(mode>6.5){
 float radius=depthBlur*(1.+.5*effectStrength);
 gl_FragColor=mix(focused(texA,aspectA,a,za*(1.+depthZoom*.5384615*p),panA,radius*p),focused(texB,aspectB,b,zb*(1.+depthZoom*(1.-p)),panB,radius*(1.-p)),p);
 }
 else if(mode>5.5){
 vec2 metric=vec2(screenAspect,1.);
 float d=length((vUv-focalPoint)*metric);
 vec2 reach=max(focalPoint,1.-focalPoint)*metric;
 float maxRadius=length(reach);
 float soft=radialSoftness;
 float radius=mix(-soft,maxRadius+soft,p);
 float reveal=1.-smoothstep(radius-soft,radius+soft,d);
 gl_FragColor=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>4.5){
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(-feather,1.+feather,p);
 float local=exp(-pow((x-edge)/.22,2.))*sin(3.14159265*p);
 float border=smoothstep(0.,.12,vUv.x)*smoothstep(0.,.12,1.-vUv.x)*smoothstep(0.,.12,vUv.y)*smoothstep(0.,.12,1.-vUv.y);
 vec2 flow=vec2(sin(vUv.y*flowFrequency+p*5.),cos(vUv.x*flowFrequency*.7222222-p*4.))*(flowAmplitude*(1.+1.1111111*effectStrength))*local*border;
 float reveal=1.-smoothstep(edge-feather,edge+feather,x+flow.x*direction);
 gl_FragColor=mix(sampleFrame(texA,aspectA,a+flow,za,panA),sampleFrame(texB,aspectB,b-flow,zb,panB),reveal);
 }
 else if(mode>3.5){
 float radius=focusBlur*(1.+.6*effectStrength);
 gl_FragColor=mix(focused(texA,aspectA,a,za,panA,radius*sin(1.57079633*p)),focused(texB,aspectB,b,zb,panB,radius*sin(1.57079633*(1.-p))),p);
 }
 else if(mode>2.5){
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(-feather,1.+feather,p);
 float reveal=1.-smoothstep(edge-feather,edge+feather,x);
 gl_FragColor=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>1.5){float seam=max(.000001,slideSoftness*sin(3.14159265*p));a.x+=p*direction;b.x-=(1.-p)*direction;float useB=direction>0.?smoothstep(1.-p-seam,1.-p+seam,vUv.x):1.-smoothstep(p-seam,p+seam,vUv.x);gl_FragColor=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),useB);}
 // 推近由旧镜头向外退出承担，新镜头保持原比例淡入，避免缩回及欠扫描黑边。
 else {if(mode>.5){za*=1.+pushAmount*p;}gl_FragColor=mix(sampleFrame(texA,aspectA,a,za,panA),sampleFrame(texB,aspectB,b,zb,panB),mode<.5?pow(p,fadeCurve):p);}
 if(animMode>.5&&animMode<1.5&&lightAge>=0.&&lightAge<3.5){
 float x=mix(-.4,1.4,lightAge/3.5);
 float sweep=exp(-pow((vUv.x+vUv.y*.15-x)/.22,2.));
 float envelope=sin(3.14159265*lightAge/3.5);
 gl_FragColor.rgb+=vec3(1.,.90,.77)*(1.-gl_FragColor.rgb)*sweep*envelope*.22*lightStrength*animStrength;
 }
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),C=new o(new l(1,1),S),b.add(C),this.scene=b,this.camera=x,ve()}function ve(){if(!y)return;let e=Math.max(1,d(p).width),t=Math.max(1,d(p).height);y.setSize(e,t),x.aspect=e/t,x.updateProjectionMatrix();let n=10*Math.tan(40*Math.PI/360);C.scale.set(n*e/t,n,1),S.uniforms.screenAspect.value=e/t,S.uniforms.pixelStep.value.set(1/e,1/t)}function ye(t,r){let i=new a(t);return i.colorSpace=n,i.generateMipmaps=!1,i.minFilter=e,{texture:i,aspect:t.videoWidth/t.videoHeight,name:r,thumb:be(t),focus:{x:.5,y:.5}}}function be(e){let t=document.createElement(`canvas`);return t.width=96,t.height=64,t.getContext(`2d`).drawImage(e,0,0,96,64),t.toDataURL(`image/jpeg`,.7)}function Z(e){e.video?.pause(),e.video?.removeAttribute(`src`),e.video?.load(),e.video?.remove(),e.url&&URL.revokeObjectURL(e.url),e.texture?.dispose(),e.video=null,e.texture=null,e.url=null,e.playPending=!1,e.blocked=!1,e.playbackError=null}async function xe(e){let t=document.createElement(`video`),n=URL.createObjectURL(e);t.muted=t.defaultMuted=!v.videoSound,t.style.cssText=`position:fixed;width:1px;height:1px;opacity:0;pointer-events:none`,t.setAttribute(`aria-hidden`,`true`),document.body.append(t),t.loop=!0,t.playsInline=!0,t.preload=`auto`;try{await new Promise((e,r)=>{let i,a=!1,o=n=>{a||(a=!0,clearTimeout(i),t.removeEventListener(`loadeddata`,s),t.removeEventListener(`error`,c),L.delete(l),n?r(n):e())},s=()=>o(),c=()=>o(Error(`视频无法解码`)),l=()=>o(Error(`视频读取已取消`));L.add(l),t.addEventListener(`loadeddata`,s),t.addEventListener(`error`,c),i=setTimeout(()=>o(Error(`视频读取超时`)),2e4),t.src=n,t.load()});let r=ye(t,e.name);return r.texture.needsUpdate=!0,Object.assign(r,{video:t,url:n,blocked:!1,playPending:!1})}catch(e){throw t.pause(),t.removeAttribute(`src`),t.load(),t.remove(),URL.revokeObjectURL(n),e}}function Se(e=!1){for(let t=0;t<O.length;t++){let n=O[t],r=n.video;r&&(r.muted=!v.videoSound,t!==k&&(!j||t!==A)||document.hidden||W&&!W.isPlaying?r.pause():r.paused&&!n.playPending&&(!n.blocked||e)&&(n.blocked=!1,n.playPending=!0,r.play().then(()=>{!K&&O.includes(n)&&n.video===r&&n.playbackError&&(n.playbackError=null,X(`正在播放：${n.name} · ${O.length} 段视频`))}).catch(e=>{!K&&O.includes(n)&&n.video===r&&e.name!==`AbortError`&&(n.blocked=!0,n.playbackError=e.name,e.name===`NotAllowedError`?X(`浏览器限制了视频播放，请点击「重试视频播放」；开启原声时可先关闭视频原声。`):e.name===`NotSupportedError`?X(`无法播放「${n.name}」：编码不受支持，请换用浏览器支持的 MP4 / WebM。`):X(`视频播放失败：${e.message||e.name}，可点击「重试视频播放」。`))}).finally(()=>{n.video===r&&(n.playPending=!1),(n.video!==r||K||!O.includes(n)||document.hidden||W&&!W.isPlaying||O[k]!==n&&(!j||O[A]!==n))&&r.pause()})))}}let Ce=()=>{K||Se()};document.addEventListener(`visibilitychange`,Ce);function we(){for(let e=0;e<O.length;e++)e!==k&&Z(O[e]);z=null}function Te(e){if(K||R||j||!O[e]||e===k)return Promise.resolve(!1);if(z===e&&O[e].texture)return Promise.resolve(!0);if(B===e)return U;let t=++H,n=I,r=U;for(let e of[...L])e();B=e,V=e,we();let i=O[e];return U=(async()=>{if(await r,K||t!==H||n!==I)return!1;X(`正在准备：${i.name}，当前视频继续播放。`);try{let r=await xe(i.file);if(K||t!==H||n!==I||!O.includes(i))return Z(r),!1;if(Object.assign(i,{video:r.video,texture:r.texture,url:r.url,blocked:!1,playPending:!1,playbackError:null}),z=e,X(`已就绪：${i.name} · ${O.length} 段视频`),M===e){let t=N;M=null,N=0,$(e,!0,t)}return!0}catch(e){return!K&&t===H&&n===I&&(i.failed=!0,M=null,N=0,V=null,X(`无法准备「${i.name}」：${e.message}，继续播放当前视频。`)),!1}finally{t===H&&(B=null)}})(),U}function Ee(){if(!K&&!R&&!j&&O.length>1){let e=Q();e!==k&&Te(e)}}function De(e){if(!e.length)return;let t=O;O=e,j=null,M=null,N=0,k=A=0,E.zoom=E.velocity=0,E.lightStart=-100,S.uniforms.zoomA.value=S.uniforms.zoomB.value=1,S.uniforms.panA.value.set(0,0),S.uniforms.panB.value.set(0,0),Ae(),t.forEach(e=>{Z(e)}),D=[]}function Oe(){let e=O[k];if(!e?.texture)return;ce.x=e.focus.x,ce.y=e.focus.y,le.forEach(e=>e.updateDisplay());let t=S.uniforms;t.texA.value=t.texB.value=e.texture,t.aspectA.value=t.aspectB.value=e.aspect,t.progress.value=0,t.clipID_A.value=t.clipID_B.value=k,t.subjectA.value.copy(Ie(e,e.focus,t.zoomA.value,t.panA.value)),t.subjectB.value.copy(t.subjectA.value),h(`count`).textContent=`${k+1} / ${O.length}`,m.querySelectorAll(`.thumb`).forEach((e,t)=>{e.classList.toggle(`selected`,t===k),e.setAttribute(`aria-pressed`,t===k?`true`:`false`)})}function ke(e,t){let n=document.createElement(`button`);n.className=`thumb`,n.title=e.name,n.setAttribute(`aria-label`,`显示 ${e.name}`),n.classList.toggle(`selected`,t===k),n.setAttribute(`aria-pressed`,t===k?`true`:`false`);let r=document.createElement(`img`);r.src=e.thumb,r.alt=``,n.append(r),n.onclick=()=>$(t,!0),h(`thumbs`).append(n)}function Ae(){h(`thumbs`).replaceChildren(),O.forEach(ke),Oe()}function Q(e=1){if(!O.length)return 0;if(e===1&&!j&&M===null&&V!==null&&!O[V]?.failed)return V;let t=M??(j?A:k),n=O.map((e,t)=>t).filter(e=>e!==t&&!O[e].failed);if(v.shuffle&&O.length>2)return n.length?n[Math.floor(Math.random()*n.length)]:t;for(let n=1;n<O.length;n++){let r=(t+e*n+O.length)%O.length;if(!O[r].failed)return r}return t}function $(e,t=!1,n=0){if(O.length<2||!Number.isInteger(e)||!O[e])return;if(j){t&&(M=e===A?null:e,N=M===null?0:n);return}if(e===k)return t&&(M=null,N=0),!1;if(R||!O[e].texture||z!==e)return t&&(M=e,N=n,O[e].failed=!1),R||Te(e),!1;A=e;let r=v.audioModulation&&!t,i=r?g(q.onsetStrength/.6):0,a=g(v.transitionStrength+i*.5),o=v.mode===`auto`?`push`:v.mode;j={time:0,duration:Math.max(.18,v.transition*(r?1-.35*q.energy:1)),mode:{fade:0,push:1,slide:2,wipe:3,focus:4,flow:5,radial:6,depth:7,light:8,blur:9,layers:10,contour:11,ripple:12,rotate:13,fold:14,grain:15,ink:16,colorMatch:17,composition:18,beam:19,protect:20,inkBloom:21,shakeDown:22}[o],effectStrength:a,clipFocusA:{...O[k].focus},clipFocusB:{...O[A].focus},feather:Math.max(.005,v.feather*(1-.65*i)),pushAmount:v.pushAmount*(1+.6*i),direction:v.transitionDirection===`auto`?n||(A>=k?1:-1):Number(v.transitionDirection)};let s=S.uniforms;for(let[e]of _)s[e].value=fe(e);return s.texB.value=O[e].texture,s.aspectB.value=O[e].aspect,s.mode.value=j.mode,s.direction.value=j.direction,s.feather.value=j.feather,s.pushAmount.value=j.pushAmount,s.effectStrength.value=j.effectStrength,s.focalPoint.value.set(v.radialX,1-v.radialY),!0}async function je(e){if(K)return!1;let t=Array.from(e).filter(e=>e.type.startsWith(`video/`)||/\.(mp4|webm|mov|m4v|ogv)$/i.test(e.name)).slice(0,100);if(!t.length)return X(`请选择 MP4、WebM 等浏览器支持的视频。`),!1;let n=++I;R=!0,H++,B=z=V=null;for(let e of[...L])e();if(await U,K||n!==I)return!1;j&&(k=A,j=null,Oe()),we();let r=[],i=0;T.disable();try{for(let e=0;e<t.length;e++){if(K||n!==I)return!1;X(`正在读取视频缩略图 ${e+1} / ${t.length}`);try{let i=await xe(t[e]);if(K||n!==I)return Z(i),!1;let a={file:t[e],name:i.name,aspect:i.aspect,thumb:i.thumb,focus:{x:.5,y:.5},failed:!1};r.push(a),r.length===1?(Object.assign(a,{video:i.video,texture:i.texture,url:i.url,blocked:!1,playPending:!1}),De([a])):(Z(i),O.push(a),ke(a,O.length-1),h(`count`).textContent=`${k+1} / ${O.length}`)}catch{i++}}return K||n!==I?!1:(X(r.length?`已载入 ${r.length} 段视频${i?`，${i} 段无法读取`:``}。使用系统播放器播放音乐。`:`这些视频无法解码，请尝试 MP4 / WebM。`),r.length>0)}finally{!K&&n===I&&(R=!1,T.enable(),r.length?await Te(M??Q()):Ee())}}function Me(){if(!K){I++,H++,R=!1,z=B=V=null;for(let e of[...L])e();O.forEach(Z),O=[],k=A=0,j=M=null,N=0,S.uniforms.texA.value=S.uniforms.texB.value=null,h(`thumbs`).replaceChildren(),h(`count`).textContent=`0 / 0`,Ne(),y.clear(),T.enable(),X(`请选择本地视频，使用系统播放器播放音乐。`)}}function Ne(){W=null,G=!1,Y.reset(),q={energy:0,onset:!1,onsetStrength:0},J=me=he=0,D=[],E.zoom=E.velocity=E.lightStrength=0,E.lightStart=-100}function Pe(e){q.onset=!1;let t=G?W:null;G=!1;let n=t?.audioFeature;!n||!t.isPlaying?(q.energy*=Math.exp(-e*5),q.onsetStrength=0,Y.reset()):(q.energy=g(n.animation.energy),q.onsetStrength=Math.max(0,n.beat.onset||0),q.onset=Y.update(q.onsetStrength,n.energy.rms,v.sensitivity),q.onset&&me++)}function Fe(){R||j||O.length<2||!q.onset||$(Q(),!1,1)&&he++}function Ie(e,t,n,r){let a=S.uniforms.screenAspect.value,o=1,s=1;return v.fit===`cover`?e.aspect>a?o=a/e.aspect:s=e.aspect/a:e.aspect>a?s=e.aspect/a:o=a/e.aspect,new i(g(.5+(t.x-.5-r.x)*n/o,.15,.85),g(.5+(1-t.y-.5-r.y)*n/s,.15,.85))}function Le(e){let t=g((e-pe)/1e3,0,.05);if(pe=e,P+=t,Pe(t),Fe(),J+=(q.energy-J)*(1-Math.exp(-t*7)),h(`meterFill`).style.width=`${J*100}%`,h(`energy`).textContent=`${Math.round(J*100)}%`,h(`signal`).textContent=q.onset?`新起音`:j?`视频交接中`:`等待新起音`,h(`onsetValue`).textContent=q.onsetStrength.toFixed(3),h(`eventCount`).textContent=`${me} / ${he}`,!S||!O.length)return;Se(),Re();let n=S.uniforms;n.contain.value=+(v.fit===`contain`);let r=j?A:k,a=j?.mode===22,o=v.animationEnabled&&v.motion>0&&!a,s=o&&(v.animation===`breath`||v.animation===`focus`);q.onset&&o&&(s&&(E.velocity+=(.055+.06*q.onsetStrength)*v.motion),v.animation===`light`?(E.lightStart=P,E.lightStrength=g(.4+q.onsetStrength)):v.animation===`ripple`&&(D.unshift({center:Ie(O[k],O[k].focus,n.zoomA.value,n.panA.value),time:P,strength:g(.4+q.onsetStrength),clip:k}),D=D.slice(0,4)));let c=s?v.motion*J*(v.animation===`focus`?.16:.09):0;if(!a){F+=t;let e=(c-E.zoom)*8-E.velocity*5;E.velocity+=e*t,E.zoom=Math.max(0,E.zoom+E.velocity*t)}let l=1+E.zoom;function u(e,t){let n=new i;return v.animation===`focus`?n.set((e.focus.x-.5)*(1-1/l),(1-e.focus.y-.5)*(1-1/l)):v.animation===`breath`&&n.set(Math.sin(F*.16+t)*E.zoom*.06,Math.cos(F*.12+t)*E.zoom*.06),n}n.zoomA.value=n.zoomB.value=l,n.panA.value.copy(u(O[k],k)),n.panB.value.copy(u(O[r],r)),n.animMode.value=o?{light:1,edge:2,ripple:3}[v.animation]??0:0,n.animStrength.value=v.motion,n.animTime.value=P,n.animEnergy.value=J,n.lightAge.value=P-E.lightStart,n.lightStrength.value=E.lightStrength,n.clipID_A.value=k,n.clipID_B.value=r;for(let e=0;e<4;e++){let t=D[e];n.ripples.value[e].set(t?.center.x??.5,t?.center.y??.5,t?.time??-100,t?.strength??0),n.rippleClip.value[e]=t?.clip??-1}if(n.subjectA.value.copy(Ie(O[k],j?j.clipFocusA:O[k].focus,n.zoomA.value,n.panA.value)),n.subjectB.value.copy(Ie(O[r],j?j.clipFocusB:O[r].focus,n.zoomB.value,n.panB.value)),j){j.time+=t;let e=g(j.time/j.duration);if(n.progress.value=e*e*(3-2*e),e>=1){if(k=A,j=null,z=B=V=null,we(),n.zoomA.value=n.zoomB.value,n.panA.value.copy(n.panB.value),Oe(),M!==null){let e=M,t=N;M=null,N=0,$(e,!0,t)}else Ee()}}y.render(b,x)}function Re(){if(!S||!y)return;let e=S.uniforms;e.videoBrightness.value=v.videoBrightness,e.videoSaturation.value=v.saturation,e.videoContrast.value=v.contrast,e.videoTemperature.value=v.temperature,y.toneMappingExposure=v.exposure}function ze(){w=new ee({container:m,title:`3.视频转场`});let e={chooseClips:()=>this.mediaSelection.choose?.()??h(`videos`).click(),previous:()=>$(Q(-1),!0,-1),next:()=>$(Q(),!0,1),retry:()=>Se(!0),clear:()=>this.mediaSelection.examples?.()??Me()},t=w.addFolder(`视频与预览`);T=t.add(e,`chooseClips`).name(`选择视频（最多100段）`),t.add(e,`previous`).name(`上一段`),t.add(e,`next`).name(`下一段`),t.add(e,`retry`).name(`重试视频播放`),t.add(e,`clear`).name(`清除视频`),t.add(v,`videoSound`).name(`视频原声`).onChange(()=>Se(!0));let n=document.createElement(`div`);n.innerHTML=`<span id="AnimationMedia3-count"></span><div id="AnimationMedia3-thumbs"></div><input id="AnimationMedia3-videos" type="file" accept="video/*" multiple hidden><div id="AnimationMedia3-status" role="status"></div>`,t.domElement.querySelector(`.children, .lil-children`).append(n),this.mediaSelection={input:h(`videos`),container:t.$children,limit:100,load:async e=>e?await je(e)?O.length:0:(Me(),1)};let r=w.addFolder(`视觉`);for(let[e,t,,n,i,a]of ue)r.add(v,e,n,i,a).name(t).onChange(Re);let i=w.addFolder(`转场`);i.add(v,`mode`,{淡化:`fade`,推近:`push`,滑动:`slide`,擦除:`wipe`,焦点模糊:`focus`,流动:`flow`,径向:`radial`,景深:`depth`,柔光:`light`,拖影:`blur`,分层:`layers`,轮廓:`contour`,涟漪:`ripple`,旋转:`rotate`,折页:`fold`,颗粒:`grain`,渗透:`ink`,相似色:`colorMatch`,构图:`composition`,光带:`beam`,主体保护:`protect`,墨迹:`inkBloom`,向下震动:`shakeDown`}).name(`转场效果`).onChange(e=>{e===`auto`&&(v.mode=`push`),c()}),i.add(v,`fit`,{填满:`cover`,完整:`contain`}).name(`视频比例`),i.add(v,`transition`,.2,2,.05).name(`时长 / 秒`),i.add(v,`transitionStrength`,0,1,.01).name(`附加强度`),i.add(v,`transitionDirection`,{自动:`auto`,正向:`1`,反向:`-1`}).name(`方向`),i.add(v,`feather`,.005,.2,.005).name(`擦除柔边`),i.add(v,`pushAmount`,0,.2,.005).name(`推近幅度`),i.add(v,`audioModulation`).name(`音频调制`),i.add(v,`sensitivity`,.5,2,.05).name(`起音灵敏度`).onChange(()=>Y.reset()),i.add(v,`shuffle`).name(`随机选片`).onChange(()=>{V=null,Ee()}),i.add(v,`radialX`,.15,.85,.01).name(`转场焦点 X`),i.add(v,`radialY`,.15,.85,.01).name(`转场焦点 Y`);let a=i.addFolder(`转场专属参数`),o=_.map(([e,t,,n,r,i,o])=>({controller:a.add(v,e,n,r,i).name(t),modes:o})),s={transitionStrength:[`focus`,`flow`,`depth`,`light`,`blur`,`ripple`,`shakeDown`],transitionDirection:[`slide`,`wipe`,`flow`,`blur`,`layers`,`rotate`,`fold`,`beam`],feather:[`wipe`,`flow`],pushAmount:[`push`],radialX:[`radial`,`ripple`],radialY:[`radial`,`ripple`]};function c(){let e=!1;for(let{controller:t,modes:n}of o){let r=n.includes(v.mode);r?t.show():t.hide(),e||=r}e?a.show():a.hide();for(let e of i.controllers){let t=s[e.property];t&&(t.includes(v.mode)?e.show():e.hide())}}c(),a.open();let l=w.addFolder(`停留动画`);l.add(v,`animationEnabled`).name(`启用`),l.add(v,`animation`,{镜头呼吸:`breath`,焦点运镜:`focus`,柔光:`light`,边缘流动:`edge`,涟漪:`ripple`}).name(`动画效果`),l.add(v,`motion`,0,1,.05).name(`强度`);let u=document.createElement(`div`);u.textContent=`当前视频主体焦点`;for(let e of[`x`,`y`]){let t=document.createElement(`input`);t.type=`range`,t.min=`.2`,t.max=`.8`,t.step=`.01`,t.value=`.5`,t.setAttribute(`aria-label`,`当前视频主体 ${e.toUpperCase()}`),t.oninput=()=>{O[k]&&(O[k].focus[e]=Number(t.value))},le.push({updateDisplay:()=>{t.value=String(ce[e])}}),u.append(t)}l.domElement.querySelector(`.children, .lil-children`).append(u);let d=document.createElement(`div`);d.innerHTML=`<span id="AnimationMedia3-signal"></span> <span id="AnimationMedia3-energy"></span><div id="AnimationMedia3-meterFill"></div><span id="AnimationMedia3-onsetValue"></span> · <span id="AnimationMedia3-eventCount"></span>`,w.domElement.querySelector(`.children, .lil-children`).append(d),w.hide()}this.dispose=()=>{if(!K){K=!0,this.mediaSelection?.dispose?.(),I++,H++,document.removeEventListener(`visibilitychange`,Ce);for(let e of[...L])e();for(let e of O)Z(e);O=[],C?.geometry.dispose(),S?.dispose(),b?.clear(),y?.dispose(),ne(this.settingsButton,m,w),se.remove(),W=null}},this.loadVideos=je,this.loadVideo=e=>je([e]),this.clearVideo=Me,this.updateWithAudioData=e=>{K||(W=e,G=!0)},this.render=()=>{K||Le(performance.now())},this.onWindowResize=ve,this.resetState=()=>{Ne(),j=M=null,N=0,A=k,V=z??B,R||Ee(),P=0,F=0,pe=performance.now(),S.uniforms.zoomA.value=S.uniforms.zoomB.value=1,S.uniforms.panA.value.set(0,0),S.uniforms.panB.value.set(0,0),Oe(),Re()};try{_e.call(this),ze.call(this),this.gui=w,h(`videos`).onchange=e=>{je(e.target.files),e.target.value=``},this.settingsButton=te(`AnimationMedia3-settings-button`),this.settingsButton.onclick=()=>w._hidden?w.show():w.hide(),document.body.append(this.settingsButton),this.initPromise=Promise.resolve(),X(`请选择本地视频，使用系统播放器播放音乐。`)}catch(e){throw this.dispose(),e}}};export{f as default};