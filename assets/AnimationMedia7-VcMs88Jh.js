import{Fr as e,K as t,Kn as n,Q as r,_o as i,aa as a,ca as o,co as s,lr as c,pr as l,sa as u,zr as d}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as f}from"./dist-DKq6-tu0.js";import{a as p,i as m,n as h,r as g,t as _}from"./GUIHelper-BEGkF_Fq.js";import{n as v,r as y}from"./VisualizationApp-CO92nW_H.js";var b=.6,x=100,S=`选择图片（最多 100 张）`,C=3,w=Array.from({length:7},(e,t)=>`/assets/visualizations/AnimationMedia1/00`+(t+1)+`.png`),T=[[2.55,.5,.5],[3.04,.88,.83],[3.53,.145,.16],[4.02,.865,.18],[4.51,.13,.83],[5,.92,.5],[5.49,.14,.5],[5.98,.52,.92],[6.47,.51,.115],[6.96,.79,.75],[7.45,.24,.76],[7.94,.43,.12],[8.36,.5,.5],[8.8,.5,.5]],E=[`经典冲击`,`多重涟漪`,`棱镜折射`,`星芒扩散`,`水墨晕染`,`玻璃碎裂`,`液态波纹`,`粒子重构`,`燃烧蔓延`,`像素解码`,`六边形扩散`,`时空漩涡`],D=[`黑白还原`,`逐色唤醒`,`光影唤醒`,`负片闪现`,`素描还原`,`油画还原`,`色彩呼吸`],O=[`经典小球`,`彩色透镜`,`能量蓄积`,`分裂合并`],k=`自动切换`,A={蓝紫星云:[`#5935c0`,`#81d0ff`],落日熔金:[`#ed4215`,`#ffe977`],樱花粉:[`#db2674`,`#ffd4e7`],翡翠薄荷:[`#008353`,`#8dffd2`],极地冰蓝:[`#0068cc`,`#c3ffff`],赤焰红:[`#a80019`,`#ff6a49`],霓虹紫:[`#6707cb`,`#ff69fa`],月光银:[`#8193af`,`#ffffff`]},j=Object.keys(A),M=[`经典圆环`,`霓虹光环`,`双层圆环`,`虚线圆环`,`粒子圆环`],N=[`静止`,`旋转`,`呼吸`,`音频脉冲`],P=[`mid`,`bass`,`mid`,`mid`,`high`,`bass`,`high`,`high`],F={ringPalette:{choices:[`彩虹渐变`,`跟随小球`,...j],bands:[`mid`,`bass`,...P]},ringStyle:{choices:M,bands:[`mid`,`bass`,`mid`,`high`,`high`]},ringMotion:{choices:N,bands:[`mid`,`high`,`mid`,`bass`]},beadPreset:{choices:j,bands:P},style:{choices:E,bands:[`bass`,`mid`,`high`,`high`,`mid`,`bass`,`mid`,`high`,`bass`,`high`,`mid`,`bass`]},treatment:{choices:D,bands:[`bass`,`high`,`mid`,`bass`,`mid`,`mid`,`high`]},beadMode:{choices:O,bands:[`mid`,`mid`,`bass`,`high`]}},I={streak:`high`,dye:`mid`,comet:`bass`},L={自动切换:k,常开:!0,关闭:!1},R=[[`photoBrightness`,`图片亮度`,1,.75,1.35],[`saturation`,`图片饱和度`,1,0,2],[`contrast`,`图片对比度`,1,.6,1.5],[`temperature`,`图片色温`,0,-1,1],[`exposure`,`场景曝光`,1,.7,1.4]],z={...Object.fromEntries(R.map(([e,,t])=>[e,t])),beadPreset:k,switchEvery:2,treatment:k,beadMode:k,beadColor:A.蓝紫星云[0],beadLight:A.蓝紫星云[1],streak:k,dye:k,comet:k,life:1.2,style:k,speed:1,size:1,sensitivity:1.15,interval:.32,waveSpeed:1,glow:1,shake:1,outline:!0,showRing:!0,ringPalette:`跟随小球`,ringStyle:k,ringMotion:`旋转`,ringColor:`#ff80ba`,ringSize:1,ringWidth:1,ringGlow:0,ringOpacity:1,ringFade:!1,ringDuration:.42,changePhoto:!0},B=`
uniform sampler2D historyMap;
uniform vec2 fromPoint, toPoint, metric;
uniform float dt, life, widthScale, clockTime;
uniform bool fluid, fresh;
varying vec2 vUv;
void main(){
  vec2 path = (toPoint-fromPoint)*metric;
  vec2 p = (vUv-fromPoint)*metric;
  float t = clamp(dot(p,path)/max(dot(path,path),.000001),0.,1.);
  vec2 offset = p-path*t;
  float radius = widthScale*(fluid?.076:.031);
  float splat = exp(-dot(offset,offset)/(radius*radius));
  vec2 velocity = vec2(0.);
  vec2 back = vUv;
  if(fluid && !fresh){
    velocity=texture2D(historyMap,vUv).gb*2.-1.;
    vec2 pos = vUv*metric*24.;
    vec2 curl = vec2(sin(pos.y+clockTime*2.),cos(pos.x-clockTime*1.4));
    back -= (velocity+.085*curl)*dt/metric;
  }
  vec3 prev = fresh ? vec3(0.,.5,.5) : texture2D(historyMap,back).rgb;
  float dye = max(prev.r*exp(-dt*3./life),splat);
  velocity = (prev.gb*2.-1.)*exp(-dt*3.);
  if(fluid) velocity += splat*(path*4.+vec2(-offset.y,offset.x)*dt*22.);
  gl_FragColor=vec4(dye,.5+.5*clamp(velocity,vec2(-1.),vec2(1.)),1.);
}`,V=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,H=`
uniform int treatment, beadMode;
uniform bool dye, streak, comet;
uniform float energy, charge;
uniform vec3 beadColor, beadLight;
uniform sampler2D trailMap;

float hash(vec2 p){
  vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float noise(vec2 p){
  vec2 i=floor(p), f=smoothstep(0.,1.,fract(p));
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float clouds(vec2 p){
  float n=0.,w=.53;
  for(int i=0;i<5;i++){
    n+=noise(p)*w;
    p=mat2(1.62,1.24,-1.24,1.62)*p+13.;
    w*=.5;
  }
  return n;
}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}

uniform sampler2D photo;
uniform float photoBrightness, photoSaturation, photoContrast, photoTemperature;
uniform bool gradePhoto;

// Match AnimationMedia1 in linear light, before compositing the ball and ring.
vec4 samplePhoto(vec2 uv){
  vec4 c=texture2D(photo,uv);
  if(!gradePhoto) return c;
  c.rgb=mix(vec3(luma(c.rgb)),c.rgb,photoSaturation);
  c.rgb=(c.rgb-.5)*photoContrast+.5;
  c.rgb*=vec3(1.+photoTemperature*.12,1.,1.-photoTemperature*.12);
  c.rgb=max(c.rgb,vec3(0.))*photoBrightness;
  return c;
}
uniform vec2 screenSize, center, ball;
uniform float aspect, age, elapsed;
uniform int style;
uniform float beadSize, waveSpeed, intensity, shake;
uniform bool outline, showRing;
uniform int ringStyle,ringMotion;
uniform bool rainbow,ringFade;
uniform vec3 ringBase,ringLight;
uniform float ringSize,ringWidth,ringGlow,ringOpacity,ringDuration;
varying vec2 vUv;

void main(){
  float ratio = screenSize.x/screenSize.y;
  vec2 scale = vec2(ratio,1.);
  vec2 fit = vec2(ratio/aspect,1.);
  fit /= max(fit.x,1.);
  vec2 uv = (vUv-.5)*fit+.5;
  float unit = min(1.,ratio);
  float px = 1./screenSize.y;
  vec2 delta = (vUv-center)*scale;
  float d = length(delta);
  float radius = max(0.,age)*length(scale)*1.38*waveSpeed;
  float edge = d-radius;
  float theta = atan(delta.y,delta.x+.00001);
  float rays = 0.;
  if(style==3){
    rays = pow(.5+.5*cos(18.*theta+2.*sin(7.*theta)),6.);
    edge -= min(radius,.22*unit)*(.8*rays+.09*cos(9.*theta));
  }

  vec2 p = delta/unit;
  vec2 dir = delta/max(d,.0001);
  float seam=0., ember=0., grains=0.;
  float start = smoothstep(0.,.065,age);
  if((style==4 || style==8) && start>0. && abs(edge)<1.05*unit){
    vec2 f = p*(style==4?5.:13.);
    if(style==8) f.y -= elapsed*2.;
    float n = clouds(f+clouds(f*.73)*2.);
    edge += (n-.5)*unit*start*(style==4?.53:.21);
    if(style==8) ember = smoothstep(.28,.7,n);
  }
  if(style==5 && age>=0.){
    // Vary the sectors from ring to ring, retaining radial fracture lines.
    float sector = (theta/6.2831853+.5)*19.;
    float band = d/unit*6.+hash(vec2(floor(sector),1.))*.75;
    vec2 cell = vec2(sector+.16*sin(band*5.),band);
    vec2 id = floor(cell);
    vec2 crack = abs(fract(cell)-.5);
    seam = smoothstep(.46,.5,max(crack.x,crack.y));
    edge = (id.y+hash(id)*1.55-.6)*unit/6.-radius;
    uv += (vec2(hash(id),hash(id+4.))-.5)*.075*start*(1.-smoothstep(.0,.23,abs(edge)/unit))*fit;
  }
  if(age>=0. && (style==7 || style==9 || style==10)){
    float cells = style==7?96.:style==9?34.:18.;
    vec2 grid = p*cells;
    vec2 local = fract(grid+.5)-.5;
    if(style==10){
      vec2 tile=vec2(1.,1.73205);
      vec2 a=mod(grid,tile)-tile*.5;
      vec2 b=mod(grid+tile*.5,tile)-tile*.5;
      local=dot(a,a)<dot(b,b)?a:b;
      vec2 h=abs(local);
      seam=smoothstep(.445,.5,max(h.x,dot(h,vec2(.5,.866025))));
    }
    vec2 id=grid-local;
    float random=hash(id);
    edge=(length(id)/cells+(random-.5)*(style==7?.24:.1))*unit-radius;
    float band = start*(1.-smoothstep(.02,.21,abs(edge)/unit));
    if(style==7){
      vec2 shard=local+(vec2(random,hash(id+5.))-.5)*.46;
      grains=band*(1.-smoothstep(.15,.38,length(shard)));
      uv+=band*(vec2(random,hash(id+2.))-.5)*fit*.15;
    }else if(style==9) uv-=local/cells*unit*fit/scale*band;
  }
  if(style==6 || style==11){
    float phase=edge/unit;
    float band=start*(1.-smoothstep(.0,.39,abs(phase)));
    if(style==6){
      uv+=dir*fit/scale*unit*.052*sin(phase*53.)*band;
      seam=.6*pow(.5+.5*cos(phase*53.),6.)*band;
    }else{
      float angle=band*1.9;
      vec2 twist=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*delta;
      uv+=(twist-delta)*fit/scale;
      edge+=.06*unit*band*sin(5.*theta+phase*28.);
    }
  }

  if((treatment==1 || treatment==2) && start>0. && abs(edge)<1.05*unit){
    vec3 base=samplePhoto(uv).rgb;
    float hue=fract(atan(1.732*(base.g-base.b),2.*base.r-base.g-base.b+.00001)/6.2831853+.03);
    float rank=treatment==1?floor(hue*6.)/5.:1.-sqrt(luma(base));
    float chroma=max(max(base.r,base.g),base.b)-min(min(base.r,base.g),base.b);
    if(treatment==1) rank=mix(.5,rank,smoothstep(.015,.19,chroma));
    edge+=start*(rank-.5)*unit*.55;
  }
  float hit = shake*(1.-smoothstep(.015,.102,abs(age-.024)));
  float activeWave = smoothstep(0.,.05,age);
  float aa = style==3 || style==4 || style==8 ? max(px,.65*fwidth(edge)) : px;
  if(treatment==1 || treatment==2) aa=max(aa,.024*unit);
  float outside = age < 0. ? 1. : smoothstep(-aa,aa,edge);
  float wave = (edge-.19*unit)/(.085*unit);
  float glow = activeWave*exp(-wave*wave)*intensity;
  float echo = 0.;
  if(style==1){
    // Three trailing crests refract the restored image behind the front.
    float lag = -edge/unit;
    float phase = 62.*lag;
    float envelope = smoothstep(0.,.04,lag)*(1.-smoothstep(.18,.34,lag))*activeWave;
    echo = envelope*pow(.5+.5*cos(phase),5.);
    uv += delta/max(d,.0001)*fit/scale*unit*.022*sin(phase)*envelope;
  }
  vec4 src = samplePhoto(uv);
  vec3 result = src.rgb;
  if(outside>0.){
    vec2 stepUV = fit/scale*unit;
    vec2 warped = uv-dir*stepUV*glow*.055;
    vec2 smear = (vec2(0.,.16)*hit + dir*.032*glow)*stepUV;
    vec3 c = src.rgb;
    if(hit+glow>.001){
      c = vec3(0.);
      for(int i=-6;i<=6;i++) c += samplePhoto(warped+smear*(float(i)/6.)).rgb;
      c /= 13.;
    }
    vec3 mono = vec3(luma(c));

    if(treatment==4){
      vec2 stepUV=fit/scale*px*1.8;
      float gx=luma(samplePhoto(uv+vec2(stepUV.x,0)).rgb)-luma(samplePhoto(uv-vec2(stepUV.x,0)).rgb);
      float gy=luma(samplePhoto(uv+vec2(0,stepUV.y)).rgb)-luma(samplePhoto(uv-vec2(0,stepUV.y)).rgb);
      float paper=.84+.13*hash(gl_FragCoord.xy);
      float hatch=smoothstep(.55,.97,sin((uv.x+uv.y)*780.))*(1.-sqrt(mono.r));
      mono=vec3(paper*(.62+.38*sqrt(mono.r))*(1.-.46*hatch)*exp(-8.*length(vec2(gx,gy))));
    }
    if(treatment==5){
      // Directional brush dabs, quantized pigment and fine canvas grain.
      vec2 brush=mat2(.86,.5,-.5,.86)*vUv*scale*vec2(67.,165.)/unit;
      vec2 id=floor(brush+noise(brush*.14)*1.8);
      vec2 shift=vec2(hash(id),hash(id+1.))-.5;
      vec3 paint=vec3(0.);
      for(int k=-2;k<=2;k++) paint+=samplePhoto(uv+(shift*.018+vec2(.003,-.0017)*float(k))*fit/scale*unit).rgb;
      mono=pow(floor(sqrt(paint*.2)*10.+.5)/10.,vec3(2.))*(.8+.36*noise(brush*vec2(.7,4.)));
    }
    if(treatment==6) mono=mix(mono,c,.15+.85*energy);
    mono *= 1.-.48*hit;
    mono = mix(mono,vec3(1.),.48*glow);
    result = mix(result,mono,outside);
  }
  if(style==1) result = mix(result,vec3(.55,.85,1.),min(1.,echo*.55*intensity));
  if(style==2 && abs(edge)<.12*unit){
    float band = activeWave*(1.-smoothstep(.0,.12,abs(edge)/unit));
    vec2 split = delta/max(d,.0001)*fit/scale*unit*.035*band;
    vec3 prism = vec3(samplePhoto(uv+split).r,src.g,samplePhoto(uv-split).b);
    vec3 spectrum = .5+.5*cos(48.*edge/unit+theta+vec3(0.,2.094,4.189));
    result = mix(result,prism,band)+spectrum*band*.55*intensity;
  }
  if(style==3){
    float spark = rays*(1.-smoothstep(0.,.26,abs(edge)/unit))*activeWave;
    result += vec3(1.,.68,.26)*spark*intensity;
  }

  float front = activeWave*(1.-smoothstep(.0,.19,abs(edge)/unit));
  if(style==5 || style==6 || style==10)
    result += vec3(.57,.86,1.)*seam*front*intensity;
  if(style==7){
    result *= 1.-.85*front;
    result += grains*(src.rgb+vec3(.36,.22,.1))*intensity;
  }
  if(style==8){
    float fire=exp(-abs(edge)/unit*33.)*activeWave*intensity;
    result+=vec3(1.,.13+.49*ember,.015)*fire*2.;
  }
  if(treatment==3) result=mix(result,1.-src.rgb,smoothstep(0.,.025,age)*(1.-smoothstep(.035,.16,age)));
  if(treatment==6) result=mix(vec3(luma(result)),result,.42+energy*.92);
  vec2 toBall=(vUv-ball)*scale/unit;
  if(dye || streak || comet){
    vec3 trail=texture2D(trailMap,vUv).rgb;
    float amount=trail.r;
    if(dye){
      vec2 offset=(trail.gb*2.-1.)*amount*.11*fit/scale;
      vec3 ink=samplePhoto(uv+offset).rgb;
      result=mix(result,ink, smoothstep(.025,.63,amount));
      vec3 pigment=.5+.5*cos(vec3(0.,2.,4.)+amount*6.+trail.g*4.+elapsed);
      result+=amount*(.4*ink+.22*pigment);
    }
    if(streak){
      vec3 rainbow=.55+.45*cos(amount*5.+elapsed*3.+vec3(0.,2.,4.));
      result=mix(result,src.rgb+rainbow*.48,amount);
    }
    if(comet){
      vec2 dust=vUv*scale/unit*124.;
      vec2 id=floor(dust);
      float star=1.-smoothstep(.04,.29,length(fract(dust)-.5));
      float glitter=star*step(.66,hash(id))*(.6+.4*cos(elapsed*12.+hash(id)*27.));
      result+=vec3(.32,.65,1.)*amount*(.48+glitter*3.);
    }
  }
  if(beadMode==1){
    float lens=length(toBall)/(.145*beadSize);
    vec2 focus=uv-toBall*fit/scale*unit*.46*max(0.,1.-lens*lens);
    result=mix(result,samplePhoto(clamp(focus,0.,1.)).rgb,1.-smoothstep(.96,1.,lens));
    result+=mix(beadLight,vec3(1.),.25)*(1.-smoothstep(.0,.036,abs(lens-.98)));
  }
  if(beadMode==2){
    result+=mix(beadColor,beadLight,.6)*charge*exp(-length(toBall)*18.);
  }
  if(beadMode==3 && age>=0. && age<.43){
    float split=sin(age*7.306);
    for(int i=0;i<5;i++){
      float a=float(i)*1.256637+age*4.;
      vec2 point=toBall-vec2(cos(a),sin(a))*.16*split;
      float s=length(point)/(.021*beadSize);
      result=mix(result,mix(beadColor,beadLight,.65)+.48*exp(-s*s*5.),1.-smoothstep(.8,1.,s));
    }
  }
  float line = max(px*.65,.0025*unit);
  float border = (1.-smoothstep(line,line+aa,abs(edge)))*min(1.,px/aa);
  if(outline && style==3) result = mix(result,vec3(1.,.68,.26),border*activeWave);
  else if(outline && style!=8) result = mix(result,vec3(.005),border*activeWave*.94);

  if(showRing && ringOpacity>0.){
    float fade = ringFade ? clamp(age/ringDuration,0.,1.) : 0.;
    float alpha = ringOpacity*smoothstep(.1,.35,elapsed)*(1.-smoothstep(.0,1.,fade));
    float pulse = ringMotion==2 ? .16*sin(elapsed*3.) : ringMotion==3 ? .48*energy : 0.;
    float ringRadius=.052*ringSize*(1.+pulse+1.6*fade);
    float width=max(.0045*ringWidth,px*.55/unit);
    float dist=d/unit-ringRadius;
    if(alpha>0. && abs(dist)<width*9.+.032){
      float angle=theta+(ringMotion==1 ? elapsed*3. : 0.);
      vec3 tint=rainbow ? .62+.38*cos(angle+vec3(0.,2.,4.))
                         : mix(ringBase,ringLight,.5+.5*cos(angle));
      float mask=1.;
      float gap=abs(dist);
      float feather=max(.0015,px*.65/unit);
      if(ringStyle==2){
        gap=abs(gap-min(ringRadius*.32,width*1.6));
        width*=.62;
      }else if(ringStyle==3){
        mask=smoothstep(-.38,-.04,cos(14.*angle));
      }else if(ringStyle==4){
        float cell=angle*24./6.2831853;
        float arc=(fract(cell+.5)-.5)*ringRadius*6.2831853/24.;
        float offset=sin(floor(cell+.5)*2.35619449)*width*.85;
        gap=length(vec2(arc,dist-offset));
        width*=.94+.22*cos(floor(cell+.5)*1.57079633);
      }
      float core=1.-smoothstep(max(0.,width-feather),width+feather,gap);
      float halo=(ringGlow+(ringStyle==1?1.:0.))*exp(-gap/(width*2.2));
      float shine=ringStyle==1 ? .78*exp(-gap*gap/(width*width*.35)) : 0.;
      result+=alpha*mask*tint*halo*.58;
      result=mix(result,mix(tint,vec3(1.),shine),alpha*mask*core);
    }
  }

  vec2 q = toBall/(.031*beadSize*(1.+charge));
  float r = length(q);
  vec3 bead = mix(beadColor,beadLight,smoothstep(-1.,1.,q.x-q.y));
  vec2 highlight = q-vec2(-.32,.38);
  bead += .65*exp(-12.*dot(highlight,highlight))+.25*smoothstep(.65,1.,r);
  result = mix(result,bead,(1.-smoothstep(.88,1.,r))*smoothstep(0.,.18,elapsed));
  gl_FragColor = vec4(result,src.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,U=class{constructor(t){this.canvas=t,this.settings={...z},this.photos=[],this.request=0,this.decoders=new Set,this.resident=new Set,this.resetState(),this.renderer=new f({canvas:t,alpha:!0}),this.renderer.toneMapping=1,this.scene=new u,this.camera=new e(-1,1,1,-1,0,2),this.camera.position.z=1,this.uniforms={photo:{value:null},gradePhoto:{value:!1},photoBrightness:{value:1},photoSaturation:{value:1},photoContrast:{value:1},photoTemperature:{value:0},treatment:{value:0},beadMode:{value:0},beadColor:{value:new r},beadLight:{value:new r},dye:{value:!1},streak:{value:!1},comet:{value:!1},trailMap:{value:null},energy:{value:0},charge:{value:0},screenSize:{value:new s},center:{value:new s},ball:{value:new s},age:{value:0},elapsed:{value:0},aspect:{value:1},style:{value:0},beadSize:{value:1},waveSpeed:{value:1},intensity:{value:1},shake:{value:1},outline:{value:!0},showRing:{value:!0},ringStyle:{value:0},ringMotion:{value:0},rainbow:{value:!0},ringBase:{value:new r},ringLight:{value:new r},ringSize:{value:1},ringWidth:{value:1},ringGlow:{value:0},ringOpacity:{value:1},ringFade:{value:!1},ringDuration:{value:.42}},this.mesh=new l(new d(2,2),new o({uniforms:this.uniforms,fragmentShader:H,vertexShader:V})),this.scene.add(this.mesh);try{this.onWindowResize(),this.setupGUI(),this.initPromise=this.loadPhotos(w,!1)}catch(e){throw this.dispose(),e}}async decodePhoto(e,r,i=!1){let o=typeof e!=`string`,s=new Image;this.decoders.add(s),i&&(this.firstDecoder=s);let c,l;try{if(c=o?URL.createObjectURL(e):e,s.src=c,await s.decode(),this.disposed||!r())return null;let i=Math.min(1600,this.renderer.capabilities.maxTextureSize),u=Math.min(1,i/Math.max(s.naturalWidth,s.naturalHeight)),d=document.createElement(`canvas`);return d.width=Math.max(1,Math.round(s.naturalWidth*u)),d.height=Math.max(1,Math.round(s.naturalHeight*u)),d.getContext(`2d`).drawImage(s,0,0,d.width,d.height),l=new t(d),l.colorSpace=a,l.generateMipmaps=!1,l.minFilter=n,this.renderer.initTexture(l),l}catch(e){return l?.dispose(),!this.disposed&&r()&&console.warn(`色彩唤醒图片加载失败`,e),null}finally{this.decoders.delete(s),this.firstDecoder===s&&(this.firstDecoder=null),o&&c&&URL.revokeObjectURL(c)}}cancelInitialization(){this.initializationCancelled=!0,this.request++;for(let e of this.decoders)e.removeAttribute(`src`)}releasePhoto(e){e.texture.dispose(),e.texture.image.width=0,e.texture=null,this.resident.delete(e)}async loadPhotos(e,t=!0){if(this.disposed||this.initializationCancelled)return;let n=++this.request;this.firstDecoder?.removeAttribute(`src`);let r=e.slice(0,x).map(e=>({source:e,texture:null}));for(;r.length;){let e=await this.decodePhoto(r[0].source,()=>n===this.request,!0);if(n!==this.request){e?.dispose();return}if(e){r[0].texture=e;break}r.shift()}if(!r.length){this.photoStatus.textContent=`读取失败，请重新选择图片`;return}for(let e of this.resident)this.releasePhoto(e);this.photos=r,this.resident.add(r[0]),this.selectedPhoto=0,this.uniforms.photo.value=null,this.photoStatus.textContent=e.length>x?`已选取前 100 张`:``,this.resetState(),this.updateCount();let i=this.prepareWindow(0);t&&await i}prepareWindow(e){let t=this.photos;return this.wanted=e%t.length,this.workerAlbum===t||(this.workerAlbum=t,this.worker=Promise.resolve().then(()=>this.fillWindow(t))),this.worker}async fillWindow(e){for(;!this.initializationCancelled&&e===this.photos;){let t=new Set([e[this.selectedPhoto]]),n;for(let r=0;r<e.length&&t.size<C;r++){let i=e[(this.wanted+r)%e.length];t.add(i),!i.texture&&!n&&(n=i)}for(let e of this.resident)t.has(e)||this.releasePhoto(e);if(!n){this.workerAlbum=null;return}let r=this.wanted,i=await this.decodePhoto(n.source,()=>!this.initializationCancelled&&e===this.photos&&r===this.wanted);if(this.initializationCancelled||e!==this.photos){i?.dispose();return}if(r!==this.wanted)i?.dispose();else if(i)n.texture=i,this.resident.add(n);else{let t=e[this.selectedPhoto];e.splice(e.indexOf(n),1),this.selectedPhoto=e.indexOf(t),this.wanted%=e.length,this.manualIndex!=null&&(this.manualIndex=this.wanted),this.photoStatus.textContent=`已跳过无法读取的图片`,this.updateCount()}}}updateCount(){this.photoCount.textContent=`已载入 `+this.photos.length+` 张图片`}setupGUI(){this.guiContainer=g(`media7-gui-container`),this.scrollbarStyle=_(this.guiContainer.id),document.body.append(this.guiContainer),this.gui=new p({container:this.guiContainer,title:`7.色彩唤醒`}),this.input=document.createElement(`input`),this.input.type=`file`,this.input.accept=`image/*`,this.input.multiple=!0,this.input.onchange=()=>{let e=Array.from(this.input.files);this.input.value=``,e.length&&(this.initPromise=this.loadPhotos(e))};let e={upload:()=>this.mediaSelection.choose?.()??this.input.click(),replay:()=>{this.resetState()}},t=this.gui.addFolder(`图片选择`);this.mediaSelection={input:this.input,container:t.$children,limit:100,load:async e=>{let t=this.photos;return await this.loadPhotos(e??w),t===this.photos?0:this.photos.length}},e.examples=()=>{if(this.mediaSelection.examples)return this.mediaSelection.examples();this.initPromise=this.loadPhotos(w)},t.add(e,`upload`).name(S),e.next=()=>{this.photos.length<2||(this.manualIndex=((this.manualIndex??this.selectedPhoto)+1)%this.photos.length,this.prepareWindow(this.manualIndex))},t.add(e,`next`).name(`下一张`),t.add(e,`examples`).name(`恢复示例图片`);let n=document.createElement(`div`);n.style.cssText=`padding:4px 6px 8px`,this.photoCount=document.createElement(`span`),this.photoStatus=document.createElement(`span`),this.photoStatus.setAttribute(`role`,`status`),this.photoStatus.style.marginLeft=`10px`,n.append(this.photoCount,this.photoStatus),t.$children.append(n);let r=this.settings;this.effectLabel=document.createElement(`div`),this.effectLabel.style.cssText=`padding:6px 8px;line-height:1.5;opacity:.85`,this.gui.$children.append(this.effectLabel);let i=(e,t,n,i)=>{e.add(r,t,i).name(n).onChange(()=>{this.music?.cycles&&delete this.music.cycles[t]})};i(this.gui,`style`,`撞击效果`,[k,...E]),i(this.gui,`treatment`,`图片处理`,[k,...D]),i(this.gui,`beadMode`,`小球效果`,[k,...O]),this.gui.add(r,`switchEvery`,1,16,1).name(`每几次撞击切换`);let a=this.gui.addFolder(`运动轨迹`);i(a,`streak`,`色彩拖尾`,L),i(a,`dye`,`流体染色`,L),i(a,`comet`,`彗星尾迹`,L),a.add(r,`life`,.25,3,.05).name(`消散时间（秒）`),this.gui.add(r,`changePhoto`).name(`撞击换图`),this.gui.add(e,`replay`).name(`重新开始`);let o=this.gui.addFolder(`视觉`);for(let[e,t,,n,i]of R)o.add(r,e,n,i,.01).name(t);let s=this.gui.addFolder(`小球运动`),c=s.add({get beadPreset(){return r.beadPreset===k?k:j.find(e=>{let[t,n]=A[e];return t===r.beadColor.toLowerCase()&&n===r.beadLight.toLowerCase()})??`自定义`},set beadPreset(e){r.beadPreset=e===k?k:`手动`,j.includes(e)&&([r.beadColor,r.beadLight]=A[e])}},`beadPreset`,[k,...j,`自定义`]).name(`小球配色`),l=s.addColor(r,`beadColor`).name(`小球主色`),u=s.addColor(r,`beadLight`).name(`渐变亮色`),d=()=>{this.music?.cycles&&delete this.music.cycles.beadPreset,l.enable(r.beadPreset!==k),u.enable(r.beadPreset!==k),l.updateDisplay(),u.updateDisplay()};c.onChange(d),d(),l.onChange(()=>c.updateDisplay()),u.onChange(()=>c.updateDisplay()),s.add(r,`size`,.4,2,.05).name(`小球大小`),s.add(r,`speed`,.25,2.5,.05).name(`音乐飞行速度`);let f=this.gui.addFolder(`圆环设置`);f.add(r,`showRing`).name(`落点圆环`),i(f,`ringPalette`,`圆环配色`,[k,...F.ringPalette.choices,`自定义`]);let h=f.addColor(r,`ringColor`).name(`自定义颜色`);i(f,`ringStyle`,`圆环样式`,[k,...M]),i(f,`ringMotion`,`动画效果`,[k,...N]),f.add(r,`ringSize`,.5,3,.05).name(`圆环大小`),f.add(r,`ringWidth`,.25,3,.05).name(`圆环粗细`),f.add(r,`ringGlow`,0,3,.05).name(`发光强度`),f.add(r,`ringOpacity`,0,1,.01).name(`透明度`),f.add(r,`ringFade`).name(`撞击后消散`);let v=f.add(r,`ringDuration`,.1,1.5,.01).name(`消散秒数`);this.syncRingOptions=()=>{h.show(r.ringPalette===`自定义`),v.show(r.ringFade)},f.onChange(this.syncRingOptions),this.syncRingOptions();let y=this.gui.addFolder(`色彩扩散`);y.add(r,`waveSpeed`,.5,2.5,.05).name(`扩散速度`),y.add(r,`glow`,0,2,.05).name(`波光强度`),y.add(r,`shake`,0,1.5,.05).name(`撞击震动`),y.add(r,`outline`).name(`边缘描线`);let b=this.gui.addFolder(`音频响应`);b.add(r,`sensitivity`,.5,3,.05).name(`起音灵敏度`),b.add(r,`interval`,.1,1.5,.01).name(`最短间隔（秒）`),this.gui.add({reset:()=>{Object.assign(r,z),this.syncRingOptions(),d(),this.music&&(this.music.cycles={}),this.gui.controllersRecursive().forEach(e=>e.updateDisplay())}},`reset`).name(`恢复默认参数`),this.gui.hide(),this.settingsButton=m(`media7-settings-button`),this.settingsButton.onclick=()=>this.gui._hidden?this.gui.show():this.gui.hide(),document.body.append(this.settingsButton)}resetState(){this.releaseTrail(),this.manualIndex=null,this.photoOffset=0,this.start=performance.now(),this.music=this.music?this.createMotion(this.music.session):null,this.armed=!0,this.previous=0}detectAttack(e){let t=e?.beat?.onset,n=Number.isFinite(t)?Math.max(0,t):0,r=e?.energy?.rms,i=.08/this.settings.sensitivity,a=Number.isFinite(r)&&r>=.006;(!a||n<=i*.4)&&(this.armed=!0);let o=a&&n>=i&&(this.armed||n-this.previous>=i*.5&&n>this.previous*1.35);return this.previous=n,o&&(this.armed=!1),o}createMotion(e){return{session:e,index:-1,elapsed:0,age:0,ball:new s(.5,.5),center:new s(.5,.5),direction:new s(1,1)}}moveBall(e,t,n){let r=t?.energy?.rms;if(!Number.isFinite(r)||r<.006||n<=0)return;let{energy:i,bass:a=0,mid:o=0,high:s=0}=t.animation??{},l=this.uniforms.screenSize.value,u=n*this.settings.speed*(2.2*c.clamp(i??r*3,0,1)+Math.min(r,.25)),d=c.clamp(.72+.55*(s-a)+.14*o,.28,1.29);e.ball.x+=e.direction.x*Math.cos(d)*u,e.ball.y+=e.direction.y*Math.sin(d)*u;for(let t of[`x`,`y`]){let n=.031*this.settings.size*Math.min(l.x,l.y)/l[t],r=1-2*n,i=e.ball[t]-n;if(i<0||i>r){let a=c.euclideanModulo(i,2*r);e.ball[t]=n+r-Math.abs(a-r),a>r&&(e.direction[t]*=-1)}}}currentEffect(e){return this.settings[e]===k?this.music?.cycles?.[e]?.value??F[e]?.choices[0]??!1:this.settings[e]}selectOnImpact(e,t={}){let n=Math.max(1,Math.round(this.settings.switchEvery)),r=e.cycles??={};for(let[e,{choices:i,bands:a}]of Object.entries(F)){if(this.settings[e]!==k)continue;let o=r[e]??={value:i[0],count:0,remaining:i.slice(1)};if(o.count++<n)continue;o.remaining.length||(o.remaining=i.slice());let s=-1/0,c=0;for(let[e,n]of o.remaining.entries()){if(n===o.value)continue;let r=(t[a[i.indexOf(n)]]??0)+Math.random()*.025;r>s&&(s=r,c=e)}o.value=o.remaining.splice(c,1)[0],o.count=1}for(let[e,i]of Object.entries(I)){if(this.settings[e]!==k)continue;let a=r[e]??={count:0,value:!1};if(a.count++%n!==0)continue;let o=t[i];a.value=Number.isFinite(o)?o>=(a.value?.24:.38):!a.value}}updateWithAudioData(e,t=performance.now()){if(this.disposed||!this.photos.length)return;if(!e?.isPlaying||e.playback?.seeking){this.music&&(this.music.lastTime=void 0,e?.playback?.seeking&&(this.music.seekPending=!0));return}let n=e.audioEyes,r=n?.input===`file`&&Number.isFinite(e.playback?.currentTime),i=r?e.playback.currentTime:t/1e3,a=r&&i<=.25&&this.music?.fileTime>i+.05;(!this.music||this.music.session!==n?.sessionId||a)&&(this.resetState(),this.music??=this.createMotion(n?.sessionId),this.music.session=n?.sessionId,this.music.starting=!0,this.photos[0].texture||this.prepareWindow(0));let o=this.music;r&&(o.fileTime=i);let s=!e.analysis?.status||e.analysis.status===`fresh`?e.audioFeature:null;o.energy=c.clamp(s?.animation?.energy??(s?.energy?.rms??0)*3,0,1);let l=i-(o.lastTime??i);o.lastTime=i,o.seekPending||l<0||l>.5||o.playbackId!==n?.playbackId?(o.seekPending=!1,this.armed=!0,this.previous=0,o.sequence=void 0,this.releaseTrail(),o.index>=0&&(o.age=Math.max(o.age,2))):(o.elapsed+=l,o.age+=l,this.moveBall(o,s,l)),o.playbackId=n?.playbackId;let u=n?.live?.sequence;s&&(u==null||u!==o.sequence)&&(o.sequence=u,!this.detectAttack(s)||o.index>=0&&o.age<this.settings.interval||(this.selectOnImpact(o,s.animation),o.center.copy(o.ball),o.index++,o.age=0))}render(){if(this.disposed||!this.photos.length)return;let e=this.music;if(e){let t=this.uniforms;if(t.ball.value.copy(e.ball),t.center.value.copy(e.center),t.elapsed.value=e.elapsed+.35,t.age.value=e.index<0?-1:e.age,e.starting){if(!this.photos[0].texture)return;this.selectedPhoto=0,e.starting=!1}this.drawPhoto(Math.max(0,e.index))}else this.drawAt((performance.now()-this.start)/1e3*b)}drawAt(e){let t=T.at(-1)[0],n=e%t,r=0;for(;n>=T[r+1][0];)r++;let i=n-T[r][0],a=Math.floor(e/t)*(T.length-1)+r;this.drawScene(r,i,i/(T[r+1][0]-T[r][0]),n,a)}drawScene(e,t,n,r,i){let[,a,o]=T[e],[,s,c]=T[e+1],l=this.uniforms;l.elapsed.value=r,l.age.value=t,l.center.value.set(a,o),t<0?l.ball.value.set(a,o*r/T[0][0]):l.ball.value.set(a,o).lerp({x:s,y:c},n),this.drawPhoto(i)}drawPhoto(e){let t=this.uniforms,n=this.settings,r=this.currentEffect(`style`),i=this.currentEffect(`treatment`),a=this.currentEffect(`beadMode`),o=this.currentEffect(`beadPreset`),s=A[o],l=`当前 · `+r+` / `+i+` / `+a+(s?` / `+o:``);this.lastLabel!==l&&(this.lastLabel=l,this.effectLabel.textContent=l),t.treatment.value=D.indexOf(i),t.beadMode.value=O.indexOf(a),t.dye.value=this.currentEffect(`dye`),t.streak.value=this.currentEffect(`streak`),t.comet.value=this.currentEffect(`comet`),t.energy.value=this.music?this.music.energy??0:.5+.45*Math.sin(t.elapsed.value*6),t.charge.value=t.beadMode.value===2?t.energy.value*(t.age.value<0?1:Math.min(1,t.age.value*4)):0,t.style.value=E.indexOf(r),t.beadColor.value.set(s?.[0]??n.beadColor),t.beadLight.value.set(s?.[1]??n.beadLight),t.beadSize.value=n.size,t.waveSpeed.value=n.waveSpeed,t.intensity.value=n.glow,t.shake.value=n.shake,t.outline.value=n.outline,t.gradePhoto.value=n.photoBrightness!==1||n.saturation!==1||n.contrast!==1||n.temperature!==0,t.photoBrightness.value=n.photoBrightness,t.photoSaturation.value=n.saturation,t.photoContrast.value=n.contrast,t.photoTemperature.value=n.temperature,this.renderer.toneMappingExposure=n.exposure,t.showRing.value=n.showRing;let u=this.currentEffect(`ringPalette`);if(t.rainbow.value=u===`彩虹渐变`,u===`跟随小球`)t.ringBase.value.copy(t.beadColor.value),t.ringLight.value.copy(t.beadLight.value);else{let e=A[u];t.ringBase.value.set(e?.[0]??n.ringColor),t.ringLight.value.set(e?.[1]??n.ringColor)}t.ringStyle.value=M.indexOf(this.currentEffect(`ringStyle`)),t.ringMotion.value=N.indexOf(this.currentEffect(`ringMotion`)),t.ringSize.value=n.ringSize,t.ringWidth.value=n.ringWidth,t.ringGlow.value=n.ringGlow,t.ringOpacity.value=n.ringOpacity,t.ringFade.value=n.ringFade,t.ringDuration.value=n.ringDuration;let d=this.manualIndex??(n.changePhoto?(e+this.photoOffset)%this.photos.length:this.selectedPhoto),f=this.selectedPhoto;this.photos[d].texture&&(this.selectedPhoto=d,this.manualIndex!=null&&(this.photoOffset=c.euclideanModulo(d-e,this.photos.length),this.manualIndex=null)),(d!==this.wanted||f!==this.selectedPhoto)&&this.prepareWindow(d);let p=this.photos[this.selectedPhoto].texture;p&&(t.photo.value=p,t.aspect.value=p.image.width/p.image.height,this.updateTrail(),this.renderer.render(this.scene,this.camera))}updateTrail(){let e=this.uniforms,t=this.settings;if(!e.streak.value&&!e.dye.value&&!e.comet.value){this.releaseTrail();return}let n=e.screenSize.value,r=Math.min(1,640/Math.max(n.x,n.y)),a=Math.max(1,Math.round(n.x*r)),c=Math.max(1,Math.round(n.y*r));if(!this.trail){let t=()=>new i(a,c,{depthBuffer:!1,stencilBuffer:!1}),n={historyMap:{value:null},fromPoint:{value:e.ball.value.clone()},toPoint:e.ball,metric:{value:new s},dt:{value:0},life:{value:1},widthScale:e.beadSize,clockTime:e.elapsed,fluid:e.dye,fresh:{value:!0}},r=new o({uniforms:n,vertexShader:V,fragmentShader:B});this.trail={read:t(),write:t(),quad:new l(this.mesh.geometry,r),uniforms:n}}let u=this.trail,d=u.uniforms,f=e.elapsed.value,p=f-u.last;if(p===0&&u.photo===e.photo.value&&d.fromPoint.value.equals(e.ball.value))return;d.fresh.value=!(p>=0&&p<.5)||u.photo!==e.photo.value,d.fresh.value&&d.fromPoint.value.copy(e.ball.value),d.dt.value=d.fresh.value?0:p,d.metric.value.copy(n).divideScalar(Math.min(n.x,n.y)),d.life.value=t.life,d.historyMap.value=u.read.texture;let m=this.renderer.getRenderTarget();try{this.renderer.setRenderTarget(u.write),this.renderer.render(u.quad,this.camera)}finally{this.renderer.setRenderTarget(m)}[u.read,u.write]=[u.write,u.read],u.last=f,u.photo=e.photo.value,d.fromPoint.value.copy(e.ball.value),e.trailMap.value=u.read.texture}releaseTrail(){this.trail&&(this.trail.read.dispose(),this.trail.write.dispose(),this.trail.quad.material.dispose(),this.trail=null,this.uniforms.trailMap.value=null)}onWindowResize(){if(this.disposed)return;let{width:e,height:t}=y(this.canvas),n=this.uniforms.screenSize.value;(n.x!==e||n.y!==t)&&this.releaseTrail(),n.set(e,t);let r=v(this.canvas,()=>Math.min(devicePixelRatio,2));this.renderer.getPixelRatio()!==r&&this.renderer.setPixelRatio(r),this.renderer.setSize(e,t)}dispose(){if(!this.disposed){this.disposed=!0,this.mediaSelection?.dispose?.(),this.cancelInitialization(),this.input&&(this.input.onchange=null),this.settingsButton&&(this.settingsButton.onclick=null),h(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove();for(let e of this.resident)this.releasePhoto(e);this.workerAlbum=null,this.music=null,this.photos=[],this.uniforms.photo.value=null,this.releaseTrail(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.renderer.dispose()}}};export{U as default};