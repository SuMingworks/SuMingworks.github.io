import{K as e,Kn as t,Lr as n,aa as r,ca as i,co as a,pr as o,sa as s,uo as c,zr as l}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as u,r as d}from"./VisualizationApp-CO92nW_H.js";import{a as ee,i as f,n as te,r as ne,t as re}from"./GUIHelper-BEGkF_Fq.js";import{E as ie}from"./dist-DKq6-tu0.js";var p=class{static globalBackgroundPolicy=`inherit`;constructor(p,ae={}){let m=p;this.canvas=p,this.globalBackgroundPolicy=`inherit`;let h=this.guiContainer=ne(`Animation62-gui-container`),oe=this.scrollbarStyle=re(h.id);oe.textContent+=`#${h.id} [role=status] { font-size:12px; padding:6px; }`,document.body.append(h);let g=e=>h.querySelector(`#Animation62-${e}`),_=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),v={x:.5,y:.5},se=[],y=[[`fadeCurve`,`淡化曲线`,1,.3,3,.05,[`fade`]],[`slideSoftness`,`滑动接缝柔度`,.005,.001,.08,.001,[`slide`]],[`focusBlur`,`焦点模糊半径 / px`,10,0,50,1,[`focus`]],[`flowAmplitude`,`流动幅度`,.009,0,.05,.001,[`flow`]],[`flowFrequency`,`流动纹理频率`,18,4,40,1,[`flow`]],[`radialSoftness`,`径向柔边宽度`,.06,.005,.2,.005,[`radial`]],[`depthBlur`,`景深模糊半径 / px`,8,0,40,1,[`depth`]],[`depthZoom`,`景深穿越幅度`,.13,0,.3,.005,[`depth`]],[`glowBrightness`,`柔光亮度`,.15,0,.5,.01,[`light`]],[`glowSpread`,`柔光集中程度`,3.8,1,10,.1,[`light`]],[`dragBlur`,`拖影半径 / px`,22,0,80,1,[`blur`]],[`dragOffset`,`拖影偏移`,.012,0,.06,.001,[`blur`]],[`layerCount`,`错位层数`,5,2,10,1,[`layers`]],[`layerDelay`,`层间延迟比例`,.055,0,.09,.005,[`layers`]],[`layerOffset`,`层偏移幅度`,.014,0,.08,.001,[`layers`]],[`contourSoftness`,`轮廓融合柔度`,.06,.005,.25,.005,[`contour`]],[`rippleAmplitude`,`涟漪位移幅度`,.008,0,.05,.001,[`ripple`]],[`rippleWidth`,`涟漪波环宽度`,.065,.01,.2,.005,[`ripple`]],[`rotateAngle`,`旋转角度 / 度`,1.49,0,12,.1,[`rotate`]],[`rotateZoom`,`旋转附加缩放`,.035,0,.2,.005,[`rotate`]],[`foldWidth`,`折页宽度`,.085,.01,.25,.005,[`fold`]],[`foldBend`,`折页弯曲幅度`,.035,0,.12,.005,[`fold`]],[`foldShadow`,`折页阴影强度`,.18,0,.6,.01,[`fold`]],[`grainSize`,`颗粒大小 / px`,2,1,16,1,[`grain`]],[`grainContrast`,`颗粒亮度差`,.035,0,.2,.005,[`grain`]],[`inkScale`,`渗透纹理密度`,4,1,12,.1,[`ink`]],[`inkSoftness`,`渗透融合柔度`,.14,.01,.3,.005,[`ink`]],[`colorSoftness`,`相似色融合柔度`,.07,.005,.25,.005,[`colorMatch`]],[`compositionZoom`,`主体对齐附加缩放`,.04,0,.2,.005,[`composition`]],[`beamWidth`,`光带宽度`,.045,.005,.2,.005,[`beam`]],[`beamBrightness`,`光带亮度`,.2,0,.7,.01,[`beam`]],[`beamSlope`,`光带倾斜比例`,.25,0,.8,.01,[`beam`]],[`protectSoftness`,`主体保护边界柔度`,.07,.005,.25,.005,[`protect`]],[`bloomScale`,`墨迹纹理密度`,8,2,24,.5,[`inkBloom`]],[`bloomRoughness`,`墨迹边缘起伏`,.055,0,.12,.005,[`inkBloom`]],[`bloomSoftness`,`墨迹边缘柔度`,.085,.005,.25,.005,[`inkBloom`]]],ce=[[`photoBrightness`,`图片亮度`,1,.75,1.35,.01],[`saturation`,`图片饱和度`,1,0,2,.01],[`contrast`,`图片对比度`,1,.6,1.5,.01],[`temperature`,`图片色温`,0,-1,1,.01],[`exposure`,`场景曝光`,1,.7,1.4,.01]],le=Object.freeze({...Object.fromEntries(ce.map(([e,,t])=>[e,t])),...Object.fromEntries(y.map(([e,,t])=>[e,t])),mode:`push`,fit:`cover`,sensitivity:1.15,transition:.4,transitionStrength:.5,audioModulation:!0,transitionDirection:`auto`,feather:.08,pushAmount:.06,motion:.45,animationEnabled:!0,animation:`breath`,radialX:.5,radialY:.5,shuffle:!1}),b=this.settings={...le,...ae};this.defaultSettings=le,b.mode===`auto`&&(b.mode=`push`);let x,S,C,w,T,E,D,O,k={zoom:0,velocity:0,lightStart:-100,lightStrength:0},A=[],j=[],M=0,N=0,P=null,F=null,I=0,L=performance.now(),R=0,z=null,B=!1,V=!1,H={energy:0,onset:!1,onsetStrength:0},U=0,W=0,G=0;class ue{constructor(){this.reset()}reset(){this.previous=0,this.armed=!0}update(e,t,n){let r=Math.max(0,Number.isFinite(e)?e:0),i=.08/Math.max(.5,n);if(!Number.isFinite(t)||t<.006)return this.previous=r,this.armed=!0,!1;r<=i*.4&&(this.armed=!0);let a=r>=i&&(this.armed||r-this.previous>=i*.5&&r>this.previous*1.35);return this.previous=r,a&&(this.armed=!1),a}}let K=new ue;function q(e){g(`status`).textContent=e}function de(){x=new ie({antialias:!0,canvas:p,alpha:!0,powerPreference:`high-performance`}),x.setPixelRatio(u(x.domElement,()=>Math.min(devicePixelRatio,1.5))),x.outputColorSpace=r,x.toneMapping=1,x.toneMappingExposure=b.exposure,x.setClearColor(592656),this.renderer=x,S=new s,C=new n(40,1,.1,100),C.position.z=5,w=new i({depthTest:!1,depthWrite:!1,uniforms:{photoBrightness:{value:b.photoBrightness},photoSaturation:{value:b.saturation},photoContrast:{value:b.contrast},photoTemperature:{value:b.temperature},...Object.fromEntries(y.map(([e])=>[e,{value:b[e]}])),texA:{value:null},texB:{value:null},aspectA:{value:1},aspectB:{value:1},screenAspect:{value:1},progress:{value:0},mode:{value:0},contain:{value:0},externalBackground:{value:!1},zoomA:{value:1},zoomB:{value:1},panA:{value:new a},panB:{value:new a},direction:{value:1},feather:{value:.08},pushAmount:{value:.06},effectStrength:{value:0},focalPoint:{value:new a(.5,.5)},subjectA:{value:new a(.5,.5)},subjectB:{value:new a(.5,.5)},pixelStep:{value:new a(1/d(m).width,1/d(m).height)},depthA:{value:null},depthB:{value:null},hasDepthA:{value:0},hasDepthB:{value:0},animMode:{value:0},animStrength:{value:0},animTime:{value:0},animEnergy:{value:0},lightAge:{value:100},lightStrength:{value:0},photoID_A:{value:0},photoID_B:{value:0},ripples:{value:[new c(0,0,-100,0),new c(0,0,-100,0),new c(0,0,-100,0),new c(0,0,-100,0)]},ripplePhoto:{value:[-1,-1,-1,-1]}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform float ${y.map(([e])=>e).join(`,`)};
 uniform float photoBrightness,photoSaturation,photoContrast,photoTemperature;
 uniform sampler2D texA,texB; uniform float aspectA,aspectB,screenAspect,progress,mode,contain,zoomA,zoomB,direction,feather,pushAmount,effectStrength; uniform vec2 panA,panB,pixelStep,focalPoint,subjectA,subjectB;
 uniform sampler2D depthA,depthB;
 uniform float hasDepthA,hasDepthB,animMode,animStrength,animTime,animEnergy,lightAge,lightStrength,photoID_A,photoID_B;
 uniform vec4 ripples[4];uniform float ripplePhoto[4];varying vec2 vUv;
 uniform bool externalBackground;
 vec4 photo(sampler2D tex,float aspect,vec2 uv,float zoom,vec2 pan){
 vec2 q=uv-.5;
 if(contain>.5){if(aspect>screenAspect)q.y*=aspect/screenAspect;else q.x*=screenAspect/aspect;}
 else {if(aspect>screenAspect)q.x*=screenAspect/aspect;else q.y*=aspect/screenAspect;}
 q=q/zoom+pan; vec2 p=q+.5; float inside=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);
 vec4 c=texture2D(tex,clamp(p,0.,1.));
 // Linear-light photo adjustments: saturation, contrast and temperature.
 float luma=dot(c.rgb,vec3(.2126,.7152,.0722));
 c.rgb=mix(vec3(luma),c.rgb,photoSaturation);
 c.rgb=(c.rgb-.5)*photoContrast+.5;
 c.rgb*=vec3(1.+photoTemperature*.12,1.,1.-photoTemperature*.12);
 c.rgb=max(c.rgb,vec3(0.))*photoBrightness;
 if(externalBackground) return vec4(c.rgb*c.a,c.a)*inside;
 return mix(vec4(.003,.004,.007,1.),vec4(c.rgb,1.),inside);
 }
 // Nine taps, normalized weights. Clamp screen UV to avoid dark edge sampling.
 vec4 focused(sampler2D tex,float aspect,vec2 uv,float zoom,vec2 pan,float radius){
 vec2 d=pixelStep*radius;
 vec4 c=photo(tex,aspect,uv,zoom,pan)*.25;
 c+=photo(tex,aspect,clamp(uv+vec2(d.x,0.),0.,1.),zoom,pan)*.125;
 c+=photo(tex,aspect,clamp(uv-vec2(d.x,0.),0.,1.),zoom,pan)*.125;
 c+=photo(tex,aspect,clamp(uv+vec2(0.,d.y),0.,1.),zoom,pan)*.125;
 c+=photo(tex,aspect,clamp(uv-vec2(0.,d.y),0.,1.),zoom,pan)*.125;
 c+=photo(tex,aspect,clamp(uv+d*.7071,0.,1.),zoom,pan)*.0625;
 c+=photo(tex,aspect,clamp(uv-d*.7071,0.,1.),zoom,pan)*.0625;
 c+=photo(tex,aspect,clamp(uv+vec2(d.x,-d.y)*.7071,0.,1.),zoom,pan)*.0625;
 c+=photo(tex,aspect,clamp(uv+vec2(-d.x,d.y)*.7071,0.,1.),zoom,pan)*.0625;
 return c;
 }
 vec4 directionalBlur(sampler2D tex,float aspect,vec2 uv,float zoom,vec2 pan,vec2 axis,float radius){
 vec2 d=pixelStep*axis*(radius/3.);
 vec4 c=photo(tex,aspect,clamp(uv,0.,1.),zoom,pan)*.28;
 c+=photo(tex,aspect,clamp(uv+d,0.,1.),zoom,pan)*.20;
 c+=photo(tex,aspect,clamp(uv-d,0.,1.),zoom,pan)*.20;
 c+=photo(tex,aspect,clamp(uv+d*2.,0.,1.),zoom,pan)*.11;
 c+=photo(tex,aspect,clamp(uv-d*2.,0.,1.),zoom,pan)*.11;
 c+=photo(tex,aspect,clamp(uv+d*3.,0.,1.),zoom,pan)*.05;
 c+=photo(tex,aspect,clamp(uv-d*3.,0.,1.),zoom,pan)*.05;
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
 vec2 animatedUV(vec2 uv,float slot,float zoom,vec2 pan,float aspect){
 vec2 subject=slot<.5?subjectA:subjectB;
 vec2 metric=vec2(screenAspect,1.);
 float border=smoothstep(0.,.12,uv.x)*smoothstep(0.,.12,1.-uv.x)*smoothstep(0.,.12,uv.y)*smoothstep(0.,.12,1.-uv.y);
 if(animMode>3.5){
 float enabled=slot<.5?hasDepthA:hasDepthB;
 vec2 q=uv-.5;
 if(contain>.5){if(aspect>screenAspect)q.y*=aspect/screenAspect;else q.x*=screenAspect/aspect;}
 else{if(aspect>screenAspect)q.x*=screenAspect/aspect;else q.y*=aspect/screenAspect;}
 vec2 nativeUV=clamp(q/zoom+pan+.5,0.,1.);
 float depth=slot<.5?texture2D(depthA,nativeUV).r:texture2D(depthB,nativeUV).r;
 vec2 orbit=vec2(sin(animTime*.32),cos(animTime*.26));
 uv+=orbit*(depth-.5)*.026*animStrength*animEnergy*enabled*border;
 }
 else if(animMode>2.5){
 float id=slot<.5?photoID_A:photoID_B;
 for(int i=0;i<4;i++){
 float age=animTime-ripples[i].z;
 if(age>=0.&&age<2.8&&abs(id-ripplePhoto[i])<.5){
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
 void main(){float p=progress; vec2 a=animatedUV(vUv,0.,zoomA,panA,aspectA),b=animatedUV(vUv,1.,zoomB,panB,aspectB);float za=zoomA,zb=zoomB;
 // Every mode returns the unmodified outgoing/incoming photo at its endpoints.
 if(p<=0.)gl_FragColor=photo(texA,aspectA,a,za,panA);
 else if(p>=1.)gl_FragColor=photo(texB,aspectB,b,zb,panB);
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
 gl_FragColor=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>19.5){
 vec2 metric=vec2(screenAspect,1.);
 float d=length((vUv-subjectA)*metric);
 float extent=length(max(subjectA,1.-subjectA)*metric);
 float radius=mix(extent+protectSoftness,-protectSoftness,p);
 float reveal=smoothstep(radius-protectSoftness,radius+protectSoftness,d);
 gl_FragColor=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>18.5){
 float x=(direction>0.?vUv.x:1.-vUv.x)*(1.-beamSlope)+vUv.y*beamSlope;
 float edge=mix(-.09,1.09,p);
 float reveal=1.-smoothstep(edge-.06,edge+.06,x);
 vec4 c=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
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
 gl_FragColor=mix(photo(texA,aspectA,alignedA,za,panA),photo(texB,aspectB,alignedB,zb,panB),p);
 }
 else if(mode>16.5){
 vec4 oldPhoto=photo(texA,aspectA,a,za,panA),newPhoto=photo(texB,aspectB,b,zb,panB);
 float similarity=1.-clamp(length(oldPhoto.rgb-newPhoto.rgb)/1.7320508,0.,1.);
 float threshold=mix(1.+colorSoftness,-colorSoftness,p);
 float reveal=smoothstep(threshold-colorSoftness,threshold+colorSoftness,similarity);
 gl_FragColor=mix(oldPhoto,newPhoto,reveal);
 }
 else if(mode>15.5){
 // Smooth, fixed organic field; no animated noise or flicker.
 vec2 field=vUv*vec2(screenAspect,1.)*inkScale;
 field+=vec2(smoothNoise(field*.7),smoothNoise(field*.7+19.))*1.6;
 float organic=.65*smoothNoise(field)+.25*smoothNoise(field*2.+8.)+.10*smoothNoise(field*4.+31.);
 vec4 oldPhoto=photo(texA,aspectA,a,za,panA),newPhoto=photo(texB,aspectB,b,zb,panB);
 float chroma=max(newPhoto.r,max(newPhoto.g,newPhoto.b))-min(newPhoto.r,min(newPhoto.g,newPhoto.b));
 float threshold=clamp(organic*.86+(1.-chroma)*.14,0.,1.);
 float reveal=smoothstep(threshold-inkSoftness,threshold+inkSoftness,mix(-inkSoftness,1.+inkSoftness,p));
 gl_FragColor=mix(oldPhoto,newPhoto,reveal);
 }
 else if(mode>14.5){
 float grain=hash21(floor(vUv/(pixelStep*grainSize)));
 float reveal=smoothstep(grain-.09,grain+.09,mix(-.09,1.09,p));
 vec4 c=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
 c.rgb+=(grain-.5)*grainContrast*sin(3.14159265*p);
 gl_FragColor=vec4(clamp(c.rgb,0.,1.),c.a);
 }
 else if(mode>13.5){
 float envelope=sin(3.14159265*p);
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(1.12,-.12,p)+foldBend*sin(vUv.y*3.14159265)*envelope;
 float width=foldWidth*envelope;
 float band=exp(-pow((x-edge)/max(width,.003),2.));
 float warped=x-foldBend*envelope*band;
 vec2 uv=vec2(direction>0.?warped:1.-warped,vUv.y);
 vec4 front=photo(texA,aspectA,clamp(uv,0.,1.),za,panA);
 front.rgb*=1.-.15*band*envelope;
 vec4 back=photo(texB,aspectB,b,zb,panB);
 float shadow=exp(-pow((x-edge-width*.6)/max(width,.008),2.))*foldShadow*envelope;
 back.rgb*=1.-shadow;
 float keep=1.-smoothstep(edge-.003,edge+.003,x);
 vec4 c=mix(back,front,keep);
 if(x>edge&&x<edge+width){
 float t=(x-edge)/max(width,.003);
 vec2 reverseUV=vec2(direction>0.?edge-(x-edge)*1.3:1.-edge+(x-edge)*1.3,vUv.y);
 vec4 paper=photo(texA,aspectA,clamp(reverseUV,0.,1.),za,panA);
 paper.rgb=mix(paper.rgb,vec3(.93,.91,.87),.78)*(1.-.16*sin(t*3.14159265));
 c=mix(c,paper,1.-smoothstep(.82,1.,t));
 }
 gl_FragColor=c;
 }
 else if(mode>12.5){
 float oldAngle=direction*radians(rotateAngle)*p,newAngle=-direction*radians(rotateAngle)*(1.-p);
 gl_FragColor=mix(photo(texA,aspectA,rotatedUV(a,oldAngle),za*rotationCover(oldAngle)*(1.+rotateZoom*p),panA),photo(texB,aspectB,rotatedUV(b,newAngle),zb*rotationCover(newAngle)*(1.+rotateZoom*(1.-p)),panB),p);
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
 gl_FragColor=mix(photo(texA,aspectA,a+displacement,za,panA),photo(texB,aspectB,b-displacement,zb,panB),reveal);
 }
 else if(mode>10.5){
 vec4 oldPhoto=photo(texA,aspectA,a,za,panA);
 vec4 newPhoto=photo(texB,aspectB,b,zb,panB);
 // Incoming image luminance determines the order: highlights appear first.
 float luminance=dot(newPhoto.rgb,vec3(.2126,.7152,.0722));
 float softness=contourSoftness;
 float threshold=mix(1.+softness,-softness,p);
 float reveal=smoothstep(threshold-softness,threshold+softness,luminance);
 gl_FragColor=mix(oldPhoto,newPhoto,reveal);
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
 gl_FragColor=mix(photo(texA,aspectA,clamp(a+offset,0.,1.),za,panA),photo(texB,aspectB,clamp(b-offset,0.,1.),zb,panB),reveal);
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
 vec4 c=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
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
 gl_FragColor=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>4.5){
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(-feather,1.+feather,p);
 float local=exp(-pow((x-edge)/.22,2.))*sin(3.14159265*p);
 float border=smoothstep(0.,.12,vUv.x)*smoothstep(0.,.12,1.-vUv.x)*smoothstep(0.,.12,vUv.y)*smoothstep(0.,.12,1.-vUv.y);
 vec2 flow=vec2(sin(vUv.y*flowFrequency+p*5.),cos(vUv.x*flowFrequency*.7222222-p*4.))*(flowAmplitude*(1.+1.1111111*effectStrength))*local*border;
 float reveal=1.-smoothstep(edge-feather,edge+feather,x+flow.x*direction);
 gl_FragColor=mix(photo(texA,aspectA,a+flow,za,panA),photo(texB,aspectB,b-flow,zb,panB),reveal);
 }
 else if(mode>3.5){
 float radius=focusBlur*(1.+.6*effectStrength);
 gl_FragColor=mix(focused(texA,aspectA,a,za,panA,radius*sin(1.57079633*p)),focused(texB,aspectB,b,zb,panB,radius*sin(1.57079633*(1.-p))),p);
 }
 else if(mode>2.5){
 float x=direction>0.?vUv.x:1.-vUv.x;
 float edge=mix(-feather,1.+feather,p);
 float reveal=1.-smoothstep(edge-feather,edge+feather,x);
 gl_FragColor=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),reveal);
 }
 else if(mode>1.5){float seam=max(.000001,slideSoftness*sin(3.14159265*p));a.x+=p*direction;b.x-=(1.-p)*direction;float useB=direction>0.?smoothstep(1.-p-seam,1.-p+seam,vUv.x):1.-smoothstep(p-seam,p+seam,vUv.x);gl_FragColor=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),useB);}
 // 推近由旧镜头向外退出承担，新镜头保持原比例淡入，避免缩回及欠扫描黑边。
 else {if(mode>.5){za*=1.+pushAmount*p;}gl_FragColor=mix(photo(texA,aspectA,a,za,panA),photo(texB,aspectB,b,zb,panB),mode<.5?pow(p,fadeCurve):p);}
 if(animMode>.5&&animMode<1.5&&lightAge>=0.&&lightAge<3.5){
 float x=mix(-.4,1.4,lightAge/3.5);
 float sweep=exp(-pow((vUv.x+vUv.y*.15-x)/.22,2.));
 float envelope=sin(3.14159265*lightAge/3.5);
 gl_FragColor.rgb+=vec3(1.,.90,.77)*(1.-gl_FragColor.rgb)*sweep*envelope*.22*lightStrength*animStrength;
 }
 // Filter in premultiplied linear light, then encode straight color.
 if(externalBackground) gl_FragColor.rgb/=max(gl_FragColor.a,.0001);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 if(externalBackground) gl_FragColor.rgb*=gl_FragColor.a;
 }`}),T=new o(new l(1,1),w),S.add(T);let t=document.createElement(`canvas`);t.width=t.height=2;let ee=t.getContext(`2d`);ee.fillStyle=`#808080`,ee.fillRect(0,0,2,2),O=new e(t),w.uniforms.depthA.value=w.uniforms.depthB.value=O,this.scene=S,this.camera=C,fe()}function fe(){if(!x)return;let e=Math.max(1,d(m).width),t=Math.max(1,d(m).height);x.setSize(e,t),C.aspect=e/t,C.updateProjectionMatrix();let n=10*Math.tan(40*Math.PI/360);T.scale.set(n*e/t,n,1),w.uniforms.screenAspect.value=e/t,w.uniforms.pixelStep.value.set(1/e,1/t)}let J=new Set,Y=new Set,pe=!1;async function me(e){Y.add(e);try{await e.decode()}finally{Y.delete(e)}}function he(){J.clear();for(let e of j)e.texture.dispose(),e.depth?.dispose(),e.texture.image.width=0,e.preview.width=0;j=[]}async function ge(e){pe=!0;let t;try{if(t=await createImageBitmap(e.source,{resizeWidth:e.width,resizeHeight:e.height}),!J.has(e))return;let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height,n.getContext(`2d`).drawImage(t,0,0),e.texture.dispose(),e.texture.image=n,e.texture.needsUpdate=!0}catch{e.source=null}finally{t?.close(),pe=!1}}function _e(e,t){let n=j[(t+1)%j.length];for(let r of J)r!==j[e]&&r!==j[t]&&r!==n&&(J.delete(r),r.texture.dispose(),r.texture.image!==r.preview&&(r.texture.image.width=0,r.texture.image=r.preview),r.texture.needsUpdate=!0,r.depth?.dispose(),r.depth&&(r.depth.needsUpdate=!0));if(J.add(j[e]),J.add(j[t]),J.add(n),!pe){for(let e of J)if(e.source&&e.texture.image===e.preview){ge(e);break}}}function ve(n,i){let a=new e(n);return a.colorSpace=r,a.generateMipmaps=!1,a.minFilter=t,{texture:a,preview:n,name:i,focus:{x:.5,y:.5},depth:null,depthGeneration:0}}function ye(e,t,n=null){let r=Math.min(1,Math.min(2048,x.capabilities.maxTextureSize)/Math.max(e.naturalWidth,e.naturalHeight)),i=document.createElement(`canvas`),a=n?Math.min(r,384/Math.max(e.naturalWidth,e.naturalHeight)):r;i.width=Math.max(1,Math.round(e.naturalWidth*a)),i.height=Math.max(1,Math.round(e.naturalHeight*a)),i.getContext(`2d`).drawImage(e,0,0,i.width,i.height);let o=ve(i,t);return o.aspect=e.naturalWidth/e.naturalHeight,a<r&&(o.source=n,o.width=Math.max(1,Math.round(e.naturalWidth*r)),o.height=Math.max(1,Math.round(e.naturalHeight*r))),o}async function be(){let e=++R;for(let e of Y)e.removeAttribute(`src`);let t=[],n=0;D.disable();try{for(let r=1;r<=7&&!(V||e!==R);r++){let i=`${String(r).padStart(3,`0`)}.png`;q(`正在读取示例图片 ${r} / 7`);try{let n=new Image;if(n.src=`/assets/visualizations/AnimationMedia1/${i}`,await me(n),V||e!==R)break;xe(t,ye(n,i))}catch{n++}}if(V||e!==R)return;q(t.length?`已载入 ${t.length} 张图片${n?`，${n} 张未能读取`:``}`:`示例图片未能读取，请选择本地图片。`)}finally{!V&&e===R&&D.enable()}}let X;function xe(e,t){e.push(t),e.length===1?(Se([t]),X?.(),X=null):j.push(t)}function Se(e){e.length&&(he(),j=e,P=null,F=null,M=N=0,k.zoom=k.velocity=0,k.lightStart=-100,w.uniforms.zoomA.value=w.uniforms.zoomB.value=1,w.uniforms.panA.value.set(0,0),w.uniforms.panB.value.set(0,0),Z(),A=[])}function Z(){let e=j[M];if(!e)return;g(`depthStatus`)&&(g(`depthStatus`).textContent=e.depth?`当前图片：已关联深度图`:`当前图片：未关联深度图`),v.x=e.focus.x,v.y=e.focus.y,se.forEach(e=>e.updateDisplay());let t=w.uniforms;t.texA.value=t.texB.value=e.texture,t.aspectA.value=t.aspectB.value=e.aspect,t.progress.value=0,t.depthA.value=t.depthB.value=e.depth??O,t.hasDepthA.value=t.hasDepthB.value=+!!e.depth,t.photoID_A.value=t.photoID_B.value=M,t.subjectA.value.copy($(e,e.focus,t.zoomA.value,t.panA.value)),t.subjectB.value.copy(t.subjectA.value),g(`status`).title=e.name}function Ce(){if(!j.length)return 0;let e=F??(P?N:M);if(b.shuffle&&j.length>2){let t;do t=Math.floor(Math.random()*j.length);while(t===e);return t}return(e+1)%j.length}function we(e,t=!1){if(j.length<2||!Number.isInteger(e)||!j[e])return;if(P){t&&(F=e);return}if(e===M)return;N=e;let n=b.audioModulation&&!t,r=n?_(H.onsetStrength/.6):0,i=_(b.transitionStrength+r*.5),a=b.mode===`auto`?`push`:b.mode;P={manualPreview:t&&Q?.paused,time:0,duration:Math.max(.18,b.transition*(n?1-.35*H.energy:1)),mode:{fade:0,push:1,slide:2,wipe:3,focus:4,flow:5,radial:6,depth:7,light:8,blur:9,layers:10,contour:11,ripple:12,rotate:13,fold:14,grain:15,ink:16,colorMatch:17,composition:18,beam:19,protect:20,inkBloom:21}[a],effectStrength:i,photoFocusA:{...j[M].focus},photoFocusB:{...j[N].focus},feather:Math.max(.005,b.feather*(1-.65*r)),pushAmount:b.pushAmount*(1+.6*r),direction:b.transitionDirection===`auto`?1:Number(b.transitionDirection)};let o=w.uniforms;for(let[e]of y)o[e].value=b[e];o.texB.value=j[e].texture,o.aspectB.value=j[e].aspect,o.mode.value=P.mode,o.direction.value=P.direction,o.feather.value=P.feather,o.pushAmount.value=P.pushAmount,o.effectStrength.value=P.effectStrength,o.focalPoint.value.set(b.radialX,1-b.radialY)}async function Te(e){let t=Array.from(e).filter(e=>e.type.startsWith(`image/`)||/\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(e.name)).slice(0,100);if(!t.length){q(`请选择 JPG、PNG、WebP 等浏览器支持的图片。`);return}let n=++R;for(let e of Y)e.removeAttribute(`src`);let r=[],i=0;D.disable();try{for(let e=0;e<t.length&&!(V||n!==R);e++){q(`正在读取图片 ${e+1} / ${t.length}`);let a=URL.createObjectURL(t[e]);try{let i=new Image;if(i.src=a,await me(i),V||n!==R)break;xe(r,ye(i,t[e].name,t.length>8?t[e]:null))}catch{i++}finally{URL.revokeObjectURL(a)}}if(V||n!==R)return;q(r.length?`已载入 ${r.length} 张图片${i?`，${i} 张格式无法读取`:``}`:`这些图片无法解码，请使用 JPG / PNG。`)}finally{!V&&n===R&&D.enable()}}function Ee(){z=null,B=!1,K.reset(),H={energy:0,onset:!1,onsetStrength:0},U=W=G=0,A=[],k.zoom=k.velocity=k.lightStrength=0,k.lightStart=-100}let Q=null;function De(e){H.onset=!1;let t=B?z:null;if(B=!1,Q?.paused)return;let n=t?.audioFeature;!n||!t.isPlaying?(H.energy*=Math.exp(-e*5),H.onsetStrength=0,K.reset()):(H.energy=_(n.animation.energy),H.onsetStrength=Math.max(0,n.beat.onset||0),H.onset=K.update(H.onsetStrength,n.energy.rms,b.sensitivity),H.onset&&W++)}function Oe(){P||j.length<2||!H.onset||(we(Ce()),G++)}function $(e,t,n,r){let i=w.uniforms.screenAspect.value,o=1,s=1;return b.fit===`cover`?e.aspect>i?o=i/e.aspect:s=e.aspect/i:e.aspect>i?s=e.aspect/i:o=i/e.aspect,new a(_(.5+(t.x-.5-r.x)*n/o,.15,.85),_(.5+(1-t.y-.5-r.y)*n/s,.15,.85))}function ke(e){let t=Q?.paused&&!P?.manualPreview?0:_((e-L)/1e3,0,.05);if(L=e,I+=t,De(t),Oe(),U+=(H.energy-U)*(1-Math.exp(-t*7)),g(`meterFill`).style.width=`${U*100}%`,g(`energy`).textContent=`${Math.round(U*100)}%`,g(`signal`).textContent=H.onset?`新起音`:P?`图片交接中`:`等待新起音`,g(`onsetValue`).textContent=H.onsetStrength.toFixed(3),g(`eventCount`).textContent=`${W} / ${G}`,!w||!j.length)return;Ae();let n=w.uniforms;n.contain.value=+(b.fit===`contain`);let r=P?N:M;_e(M,r);let i=b.animationEnabled&&b.motion>0,a=i&&(b.animation===`breath`||b.animation===`focus`);H.onset&&i&&(a&&(k.velocity+=(.055+.06*H.onsetStrength)*b.motion),b.animation===`light`?(k.lightStart=I,k.lightStrength=_(.4+H.onsetStrength)):b.animation===`ripple`&&(A.unshift({center:$(j[M],j[M].focus,n.zoomA.value,n.panA.value),time:I,strength:_(.4+H.onsetStrength),photo:M}),A=A.slice(0,4)));let o=((a?b.motion*U*(b.animation===`focus`?.16:.09):0)-k.zoom)*8-k.velocity*5;k.velocity+=o*t,k.zoom=Math.max(0,k.zoom+k.velocity*t);let s=1+k.zoom;function c(e,t,n){n.set(0,0),b.animation===`focus`?n.set((e.focus.x-.5)*(1-1/s),(1-e.focus.y-.5)*(1-1/s)):b.animation===`breath`&&n.set(Math.sin(I*.16+t)*k.zoom*.06,Math.cos(I*.12+t)*k.zoom*.06)}n.zoomA.value=n.zoomB.value=s,c(j[M],M,n.panA.value),c(j[r],r,n.panB.value),n.animMode.value=i?{light:1,edge:2,ripple:3,parallax:4}[b.animation]??0:0,n.animStrength.value=b.motion,n.animTime.value=I,n.animEnergy.value=U,n.lightAge.value=I-k.lightStart,n.lightStrength.value=k.lightStrength,n.depthA.value=j[M].depth??O,n.depthB.value=j[r].depth??O,n.hasDepthA.value=+!!j[M].depth,n.hasDepthB.value=+!!j[r].depth,n.photoID_A.value=M,n.photoID_B.value=r;for(let e=0;e<4;e++){let t=A[e];n.ripples.value[e].set(t?.center.x??.5,t?.center.y??.5,t?.time??-100,t?.strength??0),n.ripplePhoto.value[e]=t?.photo??-1}if(n.subjectA.value.copy($(j[M],P?P.photoFocusA:j[M].focus,n.zoomA.value,n.panA.value)),n.subjectB.value.copy($(j[r],P?P.photoFocusB:j[r].focus,n.zoomB.value,n.panB.value)),P){P.time+=t;let e=_(P.time/P.duration);if(n.progress.value=e*e*(3-2*e),e>=1&&(M=N,P=null,n.zoomA.value=n.zoomB.value,n.panA.value.copy(n.panB.value),Z(),F!==null)){let e=F;F=null,we(e,!0)}}x.render(S,C)}function Ae(){if(!w||!x)return;let e=w.uniforms;e.photoBrightness.value=b.photoBrightness,e.photoSaturation.value=b.saturation,e.photoContrast.value=b.contrast,e.photoTemperature.value=b.temperature,x.toneMappingExposure=b.exposure}function je(){E=new ee({container:h,title:`1.图片转场`});let e={choosePhotos:()=>this.mediaSelection.choose?.()??g(`images`).click(),next:()=>we(Ce(),!0),examples:()=>this.mediaSelection.examples?.()??be(),chooseDepth:()=>g(`depthFile`).click(),clearDepth:()=>{let e=j[M];e&&(e.depthGeneration++,e.depth?.dispose(),e.depth=null,Z())}},t=E.addFolder(`图片选择`);D=t.add(e,`choosePhotos`).name(`选择图片（最多 100 张）`),t.add(e,`next`).name(`下一张`),t.add(e,`examples`).name(`恢复示例图片`);let n=document.createElement(`div`);n.innerHTML=`<input id="Animation62-images" type="file" accept="image/*" multiple hidden><input id="Animation62-depthFile" type="file" accept="image/*" hidden><div id="Animation62-status" role="status"></div>`,t.domElement.querySelector(`.children, .lil-children`).append(n),this.mediaSelection={input:g(`images`),container:t.$children,limit:100,load:async e=>{let t=j;return e?await Te(e):await be(),t===j?0:j.length}};let r=E.addFolder(`视觉`);for(let[e,t,,n,i,a]of ce)r.add(b,e,n,i,a).name(t).onChange(Ae);let i=E.addFolder(`转场`);i.add(b,`mode`,{淡化:`fade`,推近:`push`,滑动:`slide`,擦除:`wipe`,焦点模糊:`focus`,流动:`flow`,径向:`radial`,景深:`depth`,柔光:`light`,拖影:`blur`,分层:`layers`,轮廓:`contour`,涟漪:`ripple`,旋转:`rotate`,折页:`fold`,颗粒:`grain`,渗透:`ink`,相似色:`colorMatch`,构图:`composition`,光带:`beam`,主体保护:`protect`,墨迹:`inkBloom`}).name(`转场效果`).onChange(e=>{e===`auto`&&(b.mode=`push`),c()}),i.add(b,`fit`,{填满:`cover`,完整:`contain`}).name(`图片比例`),i.add(b,`transition`,.2,2,.05).name(`时长 / 秒`),i.add(b,`transitionStrength`,0,1,.01).name(`附加强度`),i.add(b,`transitionDirection`,{自动:`auto`,正向:`1`,反向:`-1`}).name(`方向`),i.add(b,`feather`,.005,.2,.005).name(`擦除柔边`),i.add(b,`pushAmount`,0,.2,.005).name(`推近幅度`),i.add(b,`shuffle`).name(`随机选图`),i.add(b,`radialX`,.15,.85,.01).name(`转场焦点 X`),i.add(b,`radialY`,.15,.85,.01).name(`转场焦点 Y`);let a=i.addFolder(`转场专属参数`),o=y.map(([e,t,,n,r,i,o])=>({controller:a.add(b,e,n,r,i).name(t),modes:o})),s={transitionStrength:[`focus`,`flow`,`depth`,`light`,`blur`,`ripple`],transitionDirection:[`slide`,`wipe`,`flow`,`blur`,`layers`,`rotate`,`fold`,`beam`],feather:[`wipe`,`flow`],pushAmount:[`push`],radialX:[`radial`,`ripple`],radialY:[`radial`,`ripple`]};function c(){let e=!1;for(let{controller:t,modes:n}of o){let r=n.includes(b.mode);r?t.show():t.hide(),e||=r}e?a.show():a.hide();for(let e of i.controllers){let t=s[e.property];t&&(t.includes(b.mode)?e.show():e.hide())}}c(),a.open();let l=E.addFolder(`音频响应`);l.add(b,`audioModulation`).name(`音频调制`),l.add(b,`sensitivity`,.5,2,.05).name(`起音灵敏度`).onChange(()=>K.reset());let u=E.addFolder(`停留动画`);u.add(b,`animationEnabled`).name(`启用`),u.add(b,`animation`,{镜头呼吸:`breath`,焦点运镜:`focus`,柔光:`light`,边缘流动:`edge`,涟漪:`ripple`,深度视差:`parallax`}).name(`动画效果`),u.add(b,`motion`,0,1,.05).name(`强度`),u.add(e,`chooseDepth`).name(`上传当前图片深度图`),u.add(e,`clearDepth`).name(`清除当前深度图`);let d=document.createElement(`div`);d.id=`Animation62-depthStatus`,u.$children.append(d);let f=document.createElement(`div`);f.textContent=`当前图片主体焦点（白近黑远深度图需同比例）`;for(let e of[`x`,`y`]){let t=document.createElement(`input`);t.type=`range`,t.min=`.2`,t.max=`.8`,t.step=`.01`,t.value=`.5`,t.setAttribute(`aria-label`,`当前图片主体 ${e.toUpperCase()}`),t.oninput=()=>{j[M]&&(j[M].focus[e]=Number(t.value))},se.push({updateDisplay:()=>{t.value=String(v[e])}}),f.append(t)}u.domElement.querySelector(`.children, .lil-children`).append(f);let te=document.createElement(`div`);te.innerHTML=`<span id="Animation62-signal"></span> <span id="Animation62-energy"></span><div id="Animation62-meterFill"></div><span id="Animation62-onsetValue"></span> · <span id="Animation62-eventCount"></span>`,E.domElement.querySelector(`.children, .lil-children`).append(te),E.hide()}async function Me(n){let r=j[M];if(!n||!r)return;let i=++r.depthGeneration,a=URL.createObjectURL(n);try{let n=new Image;n.src=a,await me(n);let o=n.naturalWidth/n.naturalHeight;if(Math.abs(o/r.aspect-1)>.03)throw Error(`深度图宽高比必须与当前图片一致。`);if(V||!j.includes(r)||i!==r.depthGeneration)return;let s=document.createElement(`canvas`),c=Math.min(1,1024/Math.max(n.naturalWidth,n.naturalHeight));s.width=Math.max(1,Math.round(n.naturalWidth*c)),s.height=Math.max(1,Math.round(n.naturalHeight*c)),s.getContext(`2d`).drawImage(n,0,0,s.width,s.height),r.depth?.dispose(),r.depth=new e(s),r.depth.generateMipmaps=!1,r.depth.minFilter=t,j[M]===r&&(g(`depthStatus`).textContent=`当前图片：已关联深度图`),q(`深度图已关联：白色近、黑色远，仅在本地读取。`)}catch(e){j.includes(r)&&i===r.depthGeneration&&q(e.message)}finally{URL.revokeObjectURL(a)}}this.cancelInitialization=()=>{this.initializationCancelled=!0,R++;for(let e of Y)e.removeAttribute(`src`);X?.(),X=null},this.dispose=()=>{if(!V){if(V=!0,this.mediaSelection?.dispose?.(),this.cancelInitialization(),he(),w)for(let e of[`texA`,`texB`,`depthA`,`depthB`])w.uniforms[e].value=null;O?.dispose(),T?.geometry.dispose(),w?.dispose(),S?.clear(),x?.dispose(),te(this.settingsButton,h,E),oe.remove(),z=null,Q=null}},this.setExternalBackgroundEnabled=e=>{w.uniforms.externalBackground.value=e},this.updateWithAudioData=e=>{if(!V){if(e?.isPlaying&&!e.playback?.seeking){let t=e.playback?.currentTime,n=e.audioEyes?.sessionId,r=t<=.25&&Q?.clock>t+.05;!Q||Q.track!==e.currentTrack||Q.session!==n||r?(M=0,this.resetState(),Q={track:e.currentTrack,session:n}):Q.paused&&(L=performance.now()),Q.clock=t,Q.paused=!1}else Q&&(Q.paused=!0);z=e,B=!0}},this.render=()=>{V||ke(performance.now())},this.onWindowResize=fe,this.resetState=()=>{Q=null,Ee(),P=F=null,N=M,I=0,L=performance.now(),w.uniforms.zoomA.value=w.uniforms.zoomB.value=1,w.uniforms.panA.value.set(0,0),w.uniforms.panB.value.set(0,0),Z(),Ae()};try{de.call(this),je.call(this),this.gui=E,g(`images`).onchange=e=>{Te(e.target.files),e.target.value=``},g(`depthFile`).onchange=e=>{Me(e.target.files[0]),e.target.value=``},this.settingsButton=f(`Animation62-settings-button`),this.settingsButton.onclick=()=>E._hidden?E.show():E.hide(),document.body.append(this.settingsButton);let e;this.initPromise=new Promise(t=>{e=t}),X=e,this.examplesPromise=be().finally(e)}catch(e){throw this.dispose(),e}}};export{p as default};