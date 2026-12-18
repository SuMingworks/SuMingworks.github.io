import{K as e,Kn as t,Lr as n,aa as r,ca as i,co as a,pr as o,sa as s,uo as c,zr as l}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as u,r as d}from"./VisualizationApp-DTJNNXFw.js";import{a as f,i as p,n as ee,r as te,t as ne}from"./GUIHelper-Cf4k5fLs.js";import{E as re}from"./dist-DKq6-tu0.js";var m=class{static globalBackgroundPolicy=`inherit`;constructor(m,ie={}){let h=m;this.canvas=m,this.globalBackgroundPolicy=`inherit`;let g=this.guiContainer=te(`Animation62-gui-container`),ae=this.scrollbarStyle=ne(g.id);ae.textContent+=`#${g.id} #Animation62-thumbs { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; max-height:145px; overflow:auto; } #${g.id} .thumb { height:44px; padding:0; border:2px solid transparent; opacity:.65; cursor:pointer; } #${g.id} .thumb.selected { border-color:#d5b7fa; opacity:1; } #${g.id} .thumb img { width:100%; height:100%; object-fit:cover; } #${g.id} [role=status] { font-size:11px; padding:6px; }`,document.body.append(g);let _=e=>g.querySelector(`#Animation62-${e}`),v=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),y={x:.5,y:.5},oe=[],b=[[`fadeCurve`,`淡化曲线`,1,.3,3,.05,[`fade`]],[`slideSoftness`,`滑动接缝柔度`,.005,.001,.08,.001,[`slide`]],[`focusBlur`,`焦点模糊半径 / px`,10,0,50,1,[`focus`]],[`flowAmplitude`,`流动幅度`,.009,0,.05,.001,[`flow`]],[`flowFrequency`,`流动纹理频率`,18,4,40,1,[`flow`]],[`radialSoftness`,`径向柔边宽度`,.06,.005,.2,.005,[`radial`]],[`depthBlur`,`景深模糊半径 / px`,8,0,40,1,[`depth`]],[`depthZoom`,`景深穿越幅度`,.13,0,.3,.005,[`depth`]],[`glowBrightness`,`柔光亮度`,.15,0,.5,.01,[`light`]],[`glowSpread`,`柔光集中程度`,3.8,1,10,.1,[`light`]],[`dragBlur`,`拖影半径 / px`,22,0,80,1,[`blur`]],[`dragOffset`,`拖影偏移`,.012,0,.06,.001,[`blur`]],[`layerCount`,`错位层数`,5,2,10,1,[`layers`]],[`layerDelay`,`层间延迟比例`,.055,0,.09,.005,[`layers`]],[`layerOffset`,`层偏移幅度`,.014,0,.08,.001,[`layers`]],[`contourSoftness`,`轮廓融合柔度`,.06,.005,.25,.005,[`contour`]],[`rippleAmplitude`,`涟漪位移幅度`,.008,0,.05,.001,[`ripple`]],[`rippleWidth`,`涟漪波环宽度`,.065,.01,.2,.005,[`ripple`]],[`rotateAngle`,`旋转角度 / 度`,1.49,0,12,.1,[`rotate`]],[`rotateZoom`,`旋转附加缩放`,.035,0,.2,.005,[`rotate`]],[`foldWidth`,`折页宽度`,.085,.01,.25,.005,[`fold`]],[`foldBend`,`折页弯曲幅度`,.035,0,.12,.005,[`fold`]],[`foldShadow`,`折页阴影强度`,.18,0,.6,.01,[`fold`]],[`grainSize`,`颗粒大小 / px`,2,1,16,1,[`grain`]],[`grainContrast`,`颗粒亮度差`,.035,0,.2,.005,[`grain`]],[`inkScale`,`渗透纹理密度`,4,1,12,.1,[`ink`]],[`inkSoftness`,`渗透融合柔度`,.14,.01,.3,.005,[`ink`]],[`colorSoftness`,`相似色融合柔度`,.07,.005,.25,.005,[`colorMatch`]],[`compositionZoom`,`主体对齐附加缩放`,.04,0,.2,.005,[`composition`]],[`beamWidth`,`光带宽度`,.045,.005,.2,.005,[`beam`]],[`beamBrightness`,`光带亮度`,.2,0,.7,.01,[`beam`]],[`beamSlope`,`光带倾斜比例`,.25,0,.8,.01,[`beam`]],[`protectSoftness`,`主体保护边界柔度`,.07,.005,.25,.005,[`protect`]],[`bloomScale`,`墨迹纹理密度`,8,2,24,.5,[`inkBloom`]],[`bloomRoughness`,`墨迹边缘起伏`,.055,0,.12,.005,[`inkBloom`]],[`bloomSoftness`,`墨迹边缘柔度`,.085,.005,.25,.005,[`inkBloom`]]],se=[[`photoBrightness`,`照片亮度`,1,.75,1.35,.01],[`saturation`,`照片饱和度`,1,0,2,.01],[`contrast`,`照片对比度`,1,.6,1.5,.01],[`temperature`,`照片色温`,0,-1,1,.01],[`exposure`,`场景曝光`,1,.7,1.4,.01]],ce=Object.freeze({...Object.fromEntries(se.map(([e,,t])=>[e,t])),...Object.fromEntries(b.map(([e,,t])=>[e,t])),mode:`push`,fit:`cover`,sensitivity:1.15,transition:.4,transitionStrength:.5,audioModulation:!0,transitionDirection:`auto`,feather:.08,pushAmount:.06,motion:.45,animationEnabled:!0,animation:`breath`,radialX:.5,radialY:.5,shuffle:!1}),x=this.settings={...ce,...ie};this.defaultSettings=ce,x.mode===`auto`&&(x.mode=`push`);let S,C,w,T,E,D,O,k,A={zoom:0,velocity:0,lightStart:-100,lightStrength:0},j=[],M=[],N=0,P=0,F=null,I=null,L=0,R=0,z=performance.now(),B=0,V=null,H=!1,U=!1,W={energy:0,onset:!1,onsetStrength:0},G=0,K=0,q=0;class le{constructor(){this.reset()}reset(){this.previous=0,this.armed=!0}update(e,t,n){let r=Math.max(0,Number.isFinite(e)?e:0),i=.08/Math.max(.5,n);if(!Number.isFinite(t)||t<.006)return this.previous=r,this.armed=!0,!1;r<=i*.4&&(this.armed=!0);let a=r>=i&&(this.armed||r-this.previous>=i*.5&&r>this.previous*1.35);return this.previous=r,a&&(this.armed=!1),a}}let J=new le;function Y(e){_(`status`).textContent=e}function ue(){S=new re({antialias:!0,canvas:m,alpha:!0,powerPreference:`high-performance`}),S.setPixelRatio(u(S.domElement,()=>Math.min(devicePixelRatio,1.5))),S.outputColorSpace=r,S.toneMapping=1,S.toneMappingExposure=x.exposure,S.setClearColor(592656),this.renderer=S,C=new s,w=new n(40,1,.1,100),w.position.z=5,T=new i({depthTest:!1,depthWrite:!1,uniforms:{photoBrightness:{value:x.photoBrightness},photoSaturation:{value:x.saturation},photoContrast:{value:x.contrast},photoTemperature:{value:x.temperature},...Object.fromEntries(b.map(([e])=>[e,{value:x[e]}])),texA:{value:null},texB:{value:null},aspectA:{value:1},aspectB:{value:1},screenAspect:{value:1},progress:{value:0},mode:{value:0},contain:{value:0},externalBackground:{value:!1},zoomA:{value:1},zoomB:{value:1},panA:{value:new a},panB:{value:new a},direction:{value:1},feather:{value:.08},pushAmount:{value:.06},effectStrength:{value:0},focalPoint:{value:new a(.5,.5)},subjectA:{value:new a(.5,.5)},subjectB:{value:new a(.5,.5)},pixelStep:{value:new a(1/d(h).width,1/d(h).height)},depthA:{value:null},depthB:{value:null},hasDepthA:{value:0},hasDepthB:{value:0},animMode:{value:0},animStrength:{value:0},animTime:{value:0},animEnergy:{value:0},lightAge:{value:100},lightStrength:{value:0},photoID_A:{value:0},photoID_B:{value:0},ripples:{value:[new c(0,0,-100,0),new c(0,0,-100,0),new c(0,0,-100,0),new c(0,0,-100,0)]},ripplePhoto:{value:[-1,-1,-1,-1]}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform float ${b.map(([e])=>e).join(`,`)};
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
 }`}),E=new o(new l(1,1),T),C.add(E);let t=document.createElement(`canvas`);t.width=t.height=2;let f=t.getContext(`2d`);f.fillStyle=`#808080`,f.fillRect(0,0,2,2),k=new e(t),T.uniforms.depthA.value=T.uniforms.depthB.value=k,this.scene=C,this.camera=w,de()}function de(){if(!S)return;let e=Math.max(1,d(h).width),t=Math.max(1,d(h).height);S.setSize(e,t),w.aspect=e/t,w.updateProjectionMatrix();let n=10*Math.tan(40*Math.PI/360);E.scale.set(n*e/t,n,1),T.uniforms.screenAspect.value=e/t,T.uniforms.pixelStep.value.set(1/e,1/t)}function fe(n,i){let a=new e(n);return a.colorSpace=r,a.generateMipmaps=!1,a.minFilter=t,{texture:a,aspect:n.width/n.height,name:i,thumb:pe(n),focus:{x:.5,y:.5},depth:null,depthGeneration:0}}function pe(e){let t=document.createElement(`canvas`);return t.width=96,t.height=64,t.getContext(`2d`).drawImage(e,0,0,96,64),t.toDataURL(`image/jpeg`,.7)}function me(e,t){let n=Math.min(1,Math.min(2048,S.capabilities.maxTextureSize)/Math.max(e.naturalWidth,e.naturalHeight)),r=document.createElement(`canvas`);return r.width=Math.max(1,Math.round(e.naturalWidth*n)),r.height=Math.max(1,Math.round(e.naturalHeight*n)),r.getContext(`2d`).drawImage(e,0,0,r.width,r.height),fe(r,t)}async function he(){let e=++B,t=[],n=0;O.disable();try{for(let r=1;r<=7&&!(U||e!==B);r++){let i=`${String(r).padStart(3,`0`)}.png`;Y(`正在读取示例照片 ${r} / 7`);try{let n=new Image;if(n.src=`/assets/visualizations/AnimationMedia1/${i}`,await n.decode(),U||e!==B)break;_e(t,me(n,i))}catch{n++}}if(U||e!==B)return;Y(t.length?`已载入 ${t.length} 张示例照片${n?`，${n} 张未能读取`:``}，使用系统播放器播放音乐。`:`示例图片未能读取，请选择本地照片。`)}finally{!U&&e===B&&O.enable()}}let ge;function _e(e,t){e.push(t),e.length===1?(ve([t]),ge?.(),ge=null):(M.push(t),ye(t,M.length-1),_(`count`).textContent=`${N+1} / ${M.length}`)}function ve(e){if(!e.length)return;let t=M;M=e,F=null,I=null,L=0,N=P=0,A.zoom=A.velocity=0,A.lightStart=-100,T.uniforms.zoomA.value=T.uniforms.zoomB.value=1,T.uniforms.panA.value.set(0,0),T.uniforms.panB.value.set(0,0),be(),t.forEach(e=>{e.texture.dispose(),e.depth?.dispose()}),j=[]}function X(){let e=M[N];if(!e)return;_(`depthStatus`)&&(_(`depthStatus`).textContent=e.depth?`当前照片：已关联深度图`:`当前照片：未关联深度图`),y.x=e.focus.x,y.y=e.focus.y,oe.forEach(e=>e.updateDisplay());let t=T.uniforms;t.texA.value=t.texB.value=e.texture,t.aspectA.value=t.aspectB.value=e.aspect,t.progress.value=0,t.depthA.value=t.depthB.value=e.depth??k,t.hasDepthA.value=t.hasDepthB.value=+!!e.depth,t.photoID_A.value=t.photoID_B.value=N,t.subjectA.value.copy(Q(e,e.focus,t.zoomA.value,t.panA.value)),t.subjectB.value.copy(t.subjectA.value),_(`count`).textContent=`${N+1} / ${M.length}`,g.querySelectorAll(`.thumb`).forEach((e,t)=>{e.classList.toggle(`selected`,t===N),e.setAttribute(`aria-pressed`,t===N?`true`:`false`)})}function ye(e,t){let n=document.createElement(`button`);n.className=`thumb`,n.title=e.name,n.setAttribute(`aria-label`,`显示 ${e.name}`),n.classList.toggle(`selected`,t===N),n.setAttribute(`aria-pressed`,t===N?`true`:`false`);let r=document.createElement(`img`);r.src=e.thumb,r.alt=``,n.append(r),n.onclick=()=>Z(t,!0),_(`thumbs`).append(n)}function be(){_(`thumbs`).replaceChildren(),M.forEach(ye),X()}function xe(e=1){if(!M.length)return 0;let t=I??(F?P:N);if(x.shuffle&&M.length>2){let e;do e=Math.floor(Math.random()*M.length);while(e===t);return e}return(t+e+M.length)%M.length}function Z(e,t=!1,n=0){if(M.length<2||!Number.isInteger(e)||!M[e])return;if(F){t&&(I=e,L=n);return}if(e===N)return;P=e;let r=x.audioModulation&&!t,i=r?v(W.onsetStrength/.6):0,a=v(x.transitionStrength+i*.5),o=x.mode===`auto`?`push`:x.mode;F={time:0,duration:Math.max(.18,x.transition*(r?1-.35*W.energy:1)),mode:{fade:0,push:1,slide:2,wipe:3,focus:4,flow:5,radial:6,depth:7,light:8,blur:9,layers:10,contour:11,ripple:12,rotate:13,fold:14,grain:15,ink:16,colorMatch:17,composition:18,beam:19,protect:20,inkBloom:21}[o],effectStrength:a,photoFocusA:{...M[N].focus},photoFocusB:{...M[P].focus},feather:Math.max(.005,x.feather*(1-.65*i)),pushAmount:x.pushAmount*(1+.6*i),direction:x.transitionDirection===`auto`?n||(P>=N?1:-1):Number(x.transitionDirection)};let s=T.uniforms;for(let[e]of b)s[e].value=x[e];s.texB.value=M[e].texture,s.aspectB.value=M[e].aspect,s.mode.value=F.mode,s.direction.value=F.direction,s.feather.value=F.feather,s.pushAmount.value=F.pushAmount,s.effectStrength.value=F.effectStrength,s.focalPoint.value.set(x.radialX,1-x.radialY)}async function Se(e){let t=Array.from(e).filter(e=>e.type.startsWith(`image/`)||/\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(e.name)).slice(0,100);if(!t.length){Y(`请选择 JPG、PNG、WebP 等浏览器支持的图片。`);return}let n=++B,r=[],i=0;O.disable();try{for(let e=0;e<t.length&&!(U||n!==B);e++){Y(`正在读取照片 ${e+1} / ${t.length}`);let a=URL.createObjectURL(t[e]);try{let i=new Image;if(i.src=a,await i.decode(),U||n!==B)break;_e(r,me(i,t[e].name))}catch{i++}finally{URL.revokeObjectURL(a)}}if(U||n!==B)return;Y(r.length?`已载入 ${r.length} 张照片${i?`，${i} 张格式无法读取`:``}。使用系统播放器播放音乐。`:`这些图片无法解码，请使用 JPG / PNG。`)}finally{n===B&&O.enable()}}function Ce(){V=null,H=!1,J.reset(),W={energy:0,onset:!1,onsetStrength:0},G=K=q=0,j=[],A.zoom=A.velocity=A.lightStrength=0,A.lightStart=-100}function we(e){W.onset=!1;let t=H?V:null;H=!1;let n=t?.audioFeature;!n||!t.isPlaying?(W.energy*=Math.exp(-e*5),W.onsetStrength=0,J.reset()):(W.energy=v(n.animation.energy),W.onsetStrength=Math.max(0,n.beat.onset||0),W.onset=J.update(W.onsetStrength,n.energy.rms,x.sensitivity),W.onset&&K++)}function Te(){F||M.length<2||!W.onset||(Z(xe(),!1,1),q++)}function Q(e,t,n,r){let i=T.uniforms.screenAspect.value,o=1,s=1;return x.fit===`cover`?e.aspect>i?o=i/e.aspect:s=e.aspect/i:e.aspect>i?s=e.aspect/i:o=i/e.aspect,new a(v(.5+(t.x-.5-r.x)*n/o,.15,.85),v(.5+(1-t.y-.5-r.y)*n/s,.15,.85))}function Ee(e){let t=v((e-z)/1e3,0,.05);if(z=e,R+=t,we(t),Te(),G+=(W.energy-G)*(1-Math.exp(-t*7)),_(`meterFill`).style.width=`${G*100}%`,_(`energy`).textContent=`${Math.round(G*100)}%`,_(`signal`).textContent=W.onset?`新起音`:F?`照片交接中`:`等待新起音`,_(`onsetValue`).textContent=W.onsetStrength.toFixed(3),_(`eventCount`).textContent=`${K} / ${q}`,!T||!M.length)return;$();let n=T.uniforms;n.contain.value=+(x.fit===`contain`);let r=F?P:N,i=x.animationEnabled&&x.motion>0,o=i&&(x.animation===`breath`||x.animation===`focus`);W.onset&&i&&(o&&(A.velocity+=(.055+.06*W.onsetStrength)*x.motion),x.animation===`light`?(A.lightStart=R,A.lightStrength=v(.4+W.onsetStrength)):x.animation===`ripple`&&(j.unshift({center:Q(M[N],M[N].focus,n.zoomA.value,n.panA.value),time:R,strength:v(.4+W.onsetStrength),photo:N}),j=j.slice(0,4)));let s=((o?x.motion*G*(x.animation===`focus`?.16:.09):0)-A.zoom)*8-A.velocity*5;A.velocity+=s*t,A.zoom=Math.max(0,A.zoom+A.velocity*t);let c=1+A.zoom;function l(e,t){let n=new a;return x.animation===`focus`?n.set((e.focus.x-.5)*(1-1/c),(1-e.focus.y-.5)*(1-1/c)):x.animation===`breath`&&n.set(Math.sin(R*.16+t)*A.zoom*.06,Math.cos(R*.12+t)*A.zoom*.06),n}n.zoomA.value=n.zoomB.value=c,n.panA.value.copy(l(M[N],N)),n.panB.value.copy(l(M[r],r)),n.animMode.value=i?{light:1,edge:2,ripple:3,parallax:4}[x.animation]??0:0,n.animStrength.value=x.motion,n.animTime.value=R,n.animEnergy.value=G,n.lightAge.value=R-A.lightStart,n.lightStrength.value=A.lightStrength,n.depthA.value=M[N].depth??k,n.depthB.value=M[r].depth??k,n.hasDepthA.value=+!!M[N].depth,n.hasDepthB.value=+!!M[r].depth,n.photoID_A.value=N,n.photoID_B.value=r;for(let e=0;e<4;e++){let t=j[e];n.ripples.value[e].set(t?.center.x??.5,t?.center.y??.5,t?.time??-100,t?.strength??0),n.ripplePhoto.value[e]=t?.photo??-1}if(n.subjectA.value.copy(Q(M[N],F?F.photoFocusA:M[N].focus,n.zoomA.value,n.panA.value)),n.subjectB.value.copy(Q(M[r],F?F.photoFocusB:M[r].focus,n.zoomB.value,n.panB.value)),F){F.time+=t;let e=v(F.time/F.duration);if(n.progress.value=e*e*(3-2*e),e>=1&&(N=P,F=null,n.zoomA.value=n.zoomB.value,n.panA.value.copy(n.panB.value),X(),I!==null)){let e=I,t=L;I=null,L=0,Z(e,!0,t)}}S.render(C,w)}function $(){if(!T||!S)return;let e=T.uniforms;e.photoBrightness.value=x.photoBrightness,e.photoSaturation.value=x.saturation,e.photoContrast.value=x.contrast,e.photoTemperature.value=x.temperature,S.toneMappingExposure=x.exposure}function De(){D=new f({container:g,title:`1.照片转场`});let e={choosePhotos:()=>_(`images`).click(),previous:()=>Z(xe(-1),!0,-1),next:()=>Z(xe(),!0,1),examples:()=>he(),chooseDepth:()=>_(`depthFile`).click(),clearDepth:()=>{let e=M[N];e&&(e.depthGeneration++,e.depth?.dispose(),e.depth=null,X())}},t=D.addFolder(`照片与预览`);O=t.add(e,`choosePhotos`).name(`选择照片（最多 100 张）`),t.add(e,`previous`).name(`上一张`),t.add(e,`next`).name(`下一张`),t.add(e,`examples`).name(`恢复示例照片`);let n=document.createElement(`div`);n.innerHTML=`<span id="Animation62-count"></span><div id="Animation62-thumbs"></div><input id="Animation62-images" type="file" accept="image/*" multiple hidden><input id="Animation62-depthFile" type="file" accept="image/*" hidden><div id="Animation62-depthStatus"></div><div id="Animation62-status" role="status"></div>`,t.domElement.querySelector(`.children, .lil-children`).append(n);let r=D.addFolder(`视觉`);for(let[e,t,,n,i,a]of se)r.add(x,e,n,i,a).name(t).onChange($);let i=D.addFolder(`转场`);i.add(x,`mode`,{淡化:`fade`,推近:`push`,滑动:`slide`,擦除:`wipe`,焦点模糊:`focus`,流动:`flow`,径向:`radial`,景深:`depth`,柔光:`light`,拖影:`blur`,分层:`layers`,轮廓:`contour`,涟漪:`ripple`,旋转:`rotate`,折页:`fold`,颗粒:`grain`,渗透:`ink`,相似色:`colorMatch`,构图:`composition`,光带:`beam`,主体保护:`protect`,墨迹:`inkBloom`}).name(`转场效果`).onChange(e=>{e===`auto`&&(x.mode=`push`),c()}),i.add(x,`fit`,{填满:`cover`,完整:`contain`}).name(`照片比例`),i.add(x,`transition`,.2,2,.05).name(`时长 / 秒`),i.add(x,`transitionStrength`,0,1,.01).name(`附加强度`),i.add(x,`transitionDirection`,{自动:`auto`,正向:`1`,反向:`-1`}).name(`方向`),i.add(x,`feather`,.005,.2,.005).name(`擦除柔边`),i.add(x,`pushAmount`,0,.2,.005).name(`推近幅度`),i.add(x,`shuffle`).name(`随机选图`),i.add(x,`radialX`,.15,.85,.01).name(`转场焦点 X`),i.add(x,`radialY`,.15,.85,.01).name(`转场焦点 Y`);let a=i.addFolder(`转场专属参数`),o=b.map(([e,t,,n,r,i,o])=>({controller:a.add(x,e,n,r,i).name(t),modes:o})),s={transitionStrength:[`focus`,`flow`,`depth`,`light`,`blur`,`ripple`],transitionDirection:[`slide`,`wipe`,`flow`,`blur`,`layers`,`rotate`,`fold`,`beam`],feather:[`wipe`,`flow`],pushAmount:[`push`],radialX:[`radial`,`ripple`],radialY:[`radial`,`ripple`]};function c(){let e=!1;for(let{controller:t,modes:n}of o){let r=n.includes(x.mode);r?t.show():t.hide(),e||=r}e?a.show():a.hide();for(let e of i.controllers){let t=s[e.property];t&&(t.includes(x.mode)?e.show():e.hide())}}c(),a.open();let l=D.addFolder(`音频响应`);l.add(x,`audioModulation`).name(`音频调制`),l.add(x,`sensitivity`,.5,2,.05).name(`起音灵敏度`).onChange(()=>J.reset());let u=D.addFolder(`停留动画`);u.add(x,`animationEnabled`).name(`启用`),u.add(x,`animation`,{镜头呼吸:`breath`,焦点运镜:`focus`,柔光:`light`,边缘流动:`edge`,涟漪:`ripple`,深度视差:`parallax`}).name(`动画效果`),u.add(x,`motion`,0,1,.05).name(`强度`),u.add(e,`chooseDepth`).name(`上传当前照片深度图`),u.add(e,`clearDepth`).name(`清除当前深度图`);let d=document.createElement(`div`);d.textContent=`当前照片主体焦点（白近黑远深度图需同比例）`;for(let e of[`x`,`y`]){let t=document.createElement(`input`);t.type=`range`,t.min=`.2`,t.max=`.8`,t.step=`.01`,t.value=`.5`,t.setAttribute(`aria-label`,`当前照片主体 ${e.toUpperCase()}`),t.oninput=()=>{M[N]&&(M[N].focus[e]=Number(t.value))},oe.push({updateDisplay:()=>{t.value=String(y[e])}}),d.append(t)}u.domElement.querySelector(`.children, .lil-children`).append(d);let p=document.createElement(`div`);p.innerHTML=`<span id="Animation62-signal"></span> <span id="Animation62-energy"></span><div id="Animation62-meterFill"></div><span id="Animation62-onsetValue"></span> · <span id="Animation62-eventCount"></span>`,D.domElement.querySelector(`.children, .lil-children`).append(p),D.hide()}async function Oe(n){let r=M[N];if(!n||!r)return;let i=++r.depthGeneration,a=URL.createObjectURL(n);try{let n=new Image;n.src=a,await n.decode();let o=n.naturalWidth/n.naturalHeight;if(Math.abs(o/r.aspect-1)>.03)throw Error(`深度图宽高比必须与当前照片一致。`);if(U||!M.includes(r)||i!==r.depthGeneration)return;let s=document.createElement(`canvas`),c=Math.min(1,1024/Math.max(n.naturalWidth,n.naturalHeight));s.width=Math.max(1,Math.round(n.naturalWidth*c)),s.height=Math.max(1,Math.round(n.naturalHeight*c)),s.getContext(`2d`).drawImage(n,0,0,s.width,s.height),r.depth?.dispose(),r.depth=new e(s),r.depth.generateMipmaps=!1,r.depth.minFilter=t,M[N]===r&&(_(`depthStatus`).textContent=`当前照片：已关联深度图`),Y(`深度图已关联：白色近、黑色远，仅在本地读取。`)}catch(e){M.includes(r)&&i===r.depthGeneration&&Y(e.message)}finally{URL.revokeObjectURL(a)}}this.dispose=()=>{if(!U){U=!0,B++;for(let e of M)e.texture.dispose(),e.depth?.dispose();M=[],k?.dispose(),E?.geometry.dispose(),T?.dispose(),C?.clear(),S?.dispose(),ee(this.settingsButton,g,D),ae.remove(),V=null}},this.setExternalBackgroundEnabled=e=>{T.uniforms.externalBackground.value=e},this.updateWithAudioData=e=>{U||(V=e,H=!0)},this.render=()=>{U||Ee(performance.now())},this.onWindowResize=de,this.resetState=()=>{Ce(),F=I=null,L=0,P=N,R=0,z=performance.now(),T.uniforms.zoomA.value=T.uniforms.zoomB.value=1,T.uniforms.panA.value.set(0,0),T.uniforms.panB.value.set(0,0),X(),$()};try{ue.call(this),De(),this.gui=D,_(`images`).onchange=e=>{Se(e.target.files),e.target.value=``},_(`depthFile`).onchange=e=>{Oe(e.target.files[0]),e.target.value=``},this.settingsButton=p(`Animation62-settings-button`),this.settingsButton.onclick=()=>D._hidden?D.show():D.hide(),document.body.append(this.settingsButton);let e;this.initPromise=new Promise(t=>{e=t}),ge=e,this.examplesPromise=he().finally(e)}catch(e){throw this.dispose(),e}}};export{m as default};