import{a as e,i as t,n,r}from"./GUIHelper-BEGkF_Fq.js";import{n as i,r as a}from"./VisualizationApp-CO92nW_H.js";var o=`#version 300 es
precision highp float;
layout(location=0) in vec3 initial;
layout(location=3) in vec4 finalGlyph;
layout(location=1) in vec4 seed;
layout(location=2) in vec4 prev;
out vec4 nextState;
out vec3 tint;
out vec2 axis;
out float stretch,blur;
uniform float continuous,yearMode,time,phase,energy,aspect,scale,dt,hit,air,mid,reset;
float S(float a,float b,float x){return smoothstep(a,b,x);}
vec2 curl(vec2 p,float t){
 vec2 a=vec2(2.3,1.7),b=vec2(-1.4,3.1);
 vec2 grad=a*cos(dot(p,a)-t)+b*cos(dot(p,b)+t*.76);
 return vec2(grad.y,-grad.x)*.25;
}
uniform float mode, particleSize, yearLift, accentStrength, spread;
uniform vec3 accentColor, baseColor, secondaryColor;
uniform int paletteMode;
uniform float rainbowBlend;
uniform vec2 glyphGain;

vec3 applyBaseColor(vec3 color) {
 if(seed.w>1.5) return color;
 float column=clamp(.5+initial.x/2.78,0.,1.);
 vec3 pigment=baseColor;
 if(paletteMode==1) pigment=mix(baseColor,secondaryColor,column);
 float rainbowAmount=paletteMode==1 ? rainbowBlend : 0.;
 if(rainbowAmount>0.) {
  float hue=column*.85+initial.y*.12+time*.055;
  vec3 spectrum=clamp(abs(fract(hue+vec3(0.,2./3.,1./3.))*6.-3.)-1.,0.,1.);
  pigment=mix(pigment,mix(vec3(.24),spectrum,.85),rainbowAmount);
 }
 // Preserve the gold animation's facets, with white reflections only at the peaks.
 float light=dot(color,vec3(.25,.65,.10));
 float reflection=.32*S(.78,.99,light);
 vec3 metal=mix(pigment,vec3(1.),reflection)*(.12+1.22*light);
 if(paletteMode==1) return metal;
 // Ease back to the original gold when the single-color picker approaches its default.
 float custom=S(0.,.12,distance(baseColor,vec3(255.,182.,77.)/255.));
 return mix(color,metal,custom);
}

vec3 applyTransitionAccent(vec3 color, float shift, float wake, float landing, float moving, float age, float speed) {
 float forming=S(2.7,3.7,phase)*(1.-S(4.7,5.7,phase))*S(.1,1.8,speed)*.55;
 float crossing=moving*S(0.,.35,age)*(1.-S(1.45,2.1,age));
 float handoff=S(7.8,8.2,phase)*(1.-S(11.6,12.3,phase));
 float motion=max(forming,handoff*max(crossing,max(shift,max(.65*wake,landing))));
 float amount=accentStrength*motion*(.45+.55*seed.y)*(1.-step(1.5,seed.w));
 vec3 highlight=accentColor*mix(.6,1.3,max(color.r,max(color.g,color.b)));
 return mix(color,highlight,clamp(amount,0.,1.));
}
void laboratory(){
 float moving=step(.5,finalGlyph.w);
 float order=max(0.,finalGlyph.w-1.);
 float age=phase-8.12-1.62*order-.095*seed.y;
 float h=clamp(age/1.94,0.,1.);
 float lift=S(0.,.34,age);
 float settle=S(1.59,2.04,age);
 float shift=0.;
 vec3 target=mix(initial,finalGlyph.xyz,settle);
 float t=time,x=target.x,y=target.y,z=seed.z,l=2.*seed.x-1.,b=seed.y;
 float fit=min(1.,aspect/1.82);
 float spark=.5+.5*cos(t*(3.+9.*b)+z*297.);
 float u=x+.24*sin(6.*y+2.*x)+.21*b;
 float f=S(3.45,5.28,phase-u*1.16+.22*mid);
 float q=S(17.,19.24,phase-u*1.08);
 float stay=f*(1.-q);
 float loose=step(1.5,seed.w);
 float lock=stay*(1.-loose);
 float drift=step(.91,b)*pow(.5+.5*sin(2.45*t+5.*x+4.*y+3.*l),4.);
 lock*=1.-.035*drift;
 float guide=S(1.4,4.1,phase)*(1.-S(18.4,21.7,phase))*(1.-loose);
 float X=mix((fract(z*173.)-.5)*5.8+.45*sin(t*.98+l),1.22*x+.16*l+.08*cos(b*7.+t),guide);
 float a=2.1*X-1.29*t+.8*sin(1.55*X+.66*t);
 float k=a+l*(1.23+.38*mid)+.54*sin(3.6*l+.87*t);
 float strand=sin(l*93.+1.4*sin(4.*l+t));
 float Y=.28*sin(a+.57*cos(t*.72+X))+.13*sin(k*1.84+.51*t)+l*(.27*cos(1.48*X+t*.85)+.16);
 Y+=.065*sin(5.*l+k)+.004*strand+(.005+.21*pow(b,7.))*sin(z*325.);
 X+=.37*cos(k)+.074*sin(2.9*k);
 vec2 wave=vec2(X,Y*(1.+energy*.48));
 wave+=.085*curl(wave*1.7,t)*(.6+mid);
 vec2 center=vec2(.94*sin(t*.65),.22*cos(t*.85));
 vec2 delta=wave-center;
 float spin=(1.65+.73*sin(t*1.7)+mid)*exp(-dot(delta,delta)*3.4);
 wave=center+mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*delta;
 wave.y-=loose*stay*(.53+.12*sin(t+X*2.));
 float pulse=0.;
 float front=exp(-abs(length(wave)-mod(t*1.5,3.)) * 6.);
 wave+=normalize(wave+.0001)*(.22*pulse+hit*.22*front);
 float depth=mix(.36*cos(k)+.15*l+.1*sin(t),.015*l,lock);
 vec2 tangent=vec2(cos(target.z),sin(target.z));
 vec2 dest=target.xy*(.94+.024*energy+.018*sin(t*.85)+.025*pulse);
 float edge=1.-step(.5,seed.w);
 dest+=tangent*(.003+.013*(1.-edge))*sin(t*2.4+x*9.+y*5.+l*2.);
 // Match the arrival and release of every glyph to the selected gesture.
 float stage=S(0.,1.65,phase)*(1.-S(20.35,22.,phase));
 float tail=S(13.,15.,phase);
 float dir=1.-2.*tail;
 float lane=floor(31.*l)/31.;
 float s=fract(z*173.)*2.-1.;
 float amp=1.+.23*energy+.13*hit;
 float delay=u*1.09;
 float dz=0.;
 vec2 shape=wave;
 if(mode<.5){
   float r=2.13*s+.25*sin(t+lane);
   float v=lane*(.35+.21*sin(2.8*r-t))+.27*sin(2.3*r+1.4*lane-t*1.58);
   shape=vec2(r,v+.017*b+.047*sin(lane*13.+t)+.11*r);
   dz=.32*cos(r*3.+lane+t);
   delay=.88*x+.53*lane;
 }else if(mode<1.5){
   float r=2.56*s;
   float w=2.22*r-1.86*t+1.5*l;
   shape=vec2(r+.54*sin(w),.45*cos(w)+.32*l+.075*sin(w*3.+l)+.048*b);
   dz=.33*sin(w);delay=x*1.25+.23*l;
 }else if(mode<2.5){
   float r=.09+1.81*b*b;
   float a1=r*3.7+t*1.42+floor(z*3.)*2.094+.46*l;
   shape=vec2(r*cos(a1),.61*r*sin(a1)+.08*l)+vec2(.27*sin(t),.11*cos(t));
   dz=.55*sin(a1)*r;
   delay=dir*(1.53*length(target.xy)-1.)+.31*l;
 }else if(mode<3.5){
   float r=2.05*s;
   float roll=r*2.63+t*1.94;
   shape=vec2(r+.34*l*sin(roll),.52*l*cos(roll)+.31*sin(r*2.-t)+.032*b);
   dz=.66*l*sin(roll);delay=.89*x+.47*y;
 }else if(mode<4.5){
   float r=2.49*s;
   float band=floor(l*10.)*.069;
   shape=vec2(r+.44*sin(t+band*6.),band+.086*sin(3.*r-2.8*t+band*7.)+.011*b+.14*r+.085*pow(b,5.)*sin(z*427.));
   delay=x*1.09+.39*b+.13*sin(y*18.);
 }else if(mode<5.5){
   float theta=6.283185*b;
   float radius=.34+.79*z+.14*sin(5.*theta+t);
   shape=vec2(1.49*cos(theta),sin(theta))*radius;
   dz=1.62*sin(l*3.14-t*1.25);
   delay=1.12*l+.32*y;
 }else if(mode<6.5){
   float id=floor((x+1.4)/.70);
   float angle=(1.-lock)*(1.82+.56*sin(t+id))*(mod(id,2.)*2.-1.);
   vec2 pivot=vec2(-1.05+.70*id,0.);
   vec2 piece=target.xy-pivot;
   shape=pivot+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*piece*1.32+vec2(.18*sin(id+t),.42*cos(id*2.+t)+.19*sign(y));
   delay=.73*x+.49*sign(y);
 }else{
   float theta=6.283185*b;
   float ring=floor(z*6.)/6.;
   float rad=.19+ring*1.16+.074*sin(6.*theta+9.*ring-t*3.)+.024*l+.13*sin(t*3.-ring*5.);
   shape=vec2(cos(theta)*1.55,sin(theta))*rad;
   dz=.37*cos(theta*3.+t);
   delay=1.98*length(target.xy)-1.32+.18*l;
 }
 lock=S(3.22,5.34,phase-delay)*(1.-S(16.65,19.13,phase-delay))*(1.-loose);
 if(continuous>.5) lock=mix(lock,1.-loose,S(4.,5.5,phase));
 lock*=1.-.035*drift;
 shape.y*=amp;
 wave=mix(wave,shape,stage);
 depth=mix(depth,mix(dz,.015*l,lock),stage);
 float wake=0.,landing=0.;
 vec2 A=initial.xy*.94,B=finalGlyph.xy*.94;
 float P=clamp((phase-8.)/4.,0.,1.);
 float env=sin(3.14159265*P);
 float strength=1.+.28*energy+.21*hit;
 float p=P;
 if((moving>.5 || yearMode>.5) && P>0. && P<1. && seed.w<1.5){
  if(mode<.5){
   // Tension along distinct, anchored filaments
   p=S(.11*order,.79+.19*order,P);
   float pull=sin(3.14159*p);
   float thread=floor(32.*l)/32.;
   vec2 bend=vec2(.88*sin(5.3*thread+4.1*p),.53*cos(3.7*thread+3.*p));
   float anchor=yearMode>.5 ? .88 : .68*mix(A.x,B.x,p);
   vec2 spine=vec2(anchor-.73*sin(p*3.14)+.77*thread,.32+.21*sin(thread*4.+4.*p));
   if(yearMode<.5){
     float lane=floor(18.*thread)/18.;
     spine=vec2(anchor+.32*sin(3.*lane+5.*p),.45*lane+.24*sin(4.*anchor+5.*p+lane));
     bend*=.52;
   }
   vec2 fibre=mix(mix(A,B,p),spine+.41*bend,pull);
   fibre.y+=pull*(.245*sin(5.*thread+4.*p)+.018*b);
   fibre+=spread*pull*vec2(.42*thread,.31*sin(6.*thread+5.*p)+.13*thread);
   wake=pull*exp(-6.*abs(x-.65))*strength;
   dest=mix(dest,fibre,moving);
   dest.x+=wake*.074*(1.-moving);
   shift=moving*pull;
  }else if(mode<1.5){
   // A breaking travelling front rolls each vertical section into the crest
   float lead=mix(-2.55,2.55,P);
   float d=lead-A.x-.16*sin(4.*A.y+P*5.)-.11*l;
   p=S(-.86,.86,d);
   float liftWave=sin(p*3.14159);
   float roll=5.3*p+.52*A.y+.31*l;
   vec2 crest=vec2(lead+.46*cos(roll)+.21*A.y,.16+.51*sin(roll)+.32*A.y+.05*l);
   if(yearMode<.5) crest+=vec2(.08*l,-.09+.09*cos(3.*lead+2.*l));
   crest+=spread*vec2(.24*cos(roll),.13*sin(roll)+.09*l-.065);
   dest=mix(mix(A,B,p),crest,liftWave);
   depth-=.47*liftWave;
   wake=liftWave;shift=wake;
  }else if(mode<2.5){
   // A moving gravitational well, preserving angular momentum
   p=S(.09*b,.89+.1*b,P);
   float well=sin(p*3.14159);
   vec2 hub=vec2(.49+.41*cos(p*6.28),.27*sin(6.28*p));
   if(yearMode<.5) hub=vec2(.32*cos(p*6.28),.18*sin(6.28*p));
   vec2 d=mix(A,B,p)-hub;
   float theta=6.283185*p+well*(.13*l+2.7*length(d));
   float orbit=spread*well*(.15+.48*z*z);
   dest=hub+mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*d*(1.-(yearMode>.5 ? .96 : .78-.15*b)*well+orbit);
   dest+=.046*well*vec2(sin(l*9.),cos(l*9.));
   depth+=.32*well;shift=well;wake=well*.32;
  }else if(mode<3.5){
   // Two folds travel through a turning sheet
   p=S(0.,1.,P);
   vec2 sheet=mix(A,B,p);
   float fold=6.28*p+env*(1.88*sheet.x+.62*sin(4.*sheet.x+5.*p));
   float radius=sheet.y+.022*l;
   if(yearMode<.5) fold+=.65*env*sheet.y;
   radius+=spread*env*.24*sin(3.*sheet.x+6.*p);
   dest=vec2(sheet.x+.22*env*sin(3.*sheet.x+4.*sheet.y+p*6.),radius*cos(fold)+.31*env*sin(3.4*sheet.x-5.*p));
   depth+=radius*sin(fold)+.48*env*cos(sheet.x*2.+6.*p);
   wake=env*pow(abs(sin(fold)),5.);shift=.52*env;
  }else if(mode<4.5){
   // Wind sorting and a trailing turbulent wake
   float delay=.52*(A.x+1.43)/2.86+.09*b+.038*sin(A.y*12.+A.x);
   p=S(delay+.04,delay+.353,P);
   float gust=sin(3.14159*p);
   vec2 w=mix(A,B,p);
   w.x+=gust*(.38+.89*z)*strength*(yearMode>.5 ? 1. : .52-.18*A.x);
   w.y+=gust*(.22*sin(9.*A.y+3.*w.x+4.*P)+.069*l+.08*b);
   w+=spread*gust*vec2(.46*z,.4*sin(6.*A.y+4.*w.x+3.*P)+.16*l);
   dest=w;shift=gust;wake=.37*gust;
   depth-=.54*gust*z;
  }else if(mode<5.5){
   // Particles approach the camera in depth and recede into the next year
   p=S(.12*b,.88+.12*b,P);
   float zoom=sin(3.14159*p);
   dest=mix(A,B,p);
   dest.x+=zoom*(.24*cos(P*6.28)+.11*l);
   dest.y+=zoom*(.19*sin(5.*A.x+P*5.)+.095*(z-.5));
   depth=-zoom*(yearMode>.5 ? 1.28+.79*z : .36+.83*z);
   depth+=spread*zoom*mix(.62-1.05*z,.28*(1.-z),yearMode);
   shift=zoom;wake=zoom*.34;
  }else if(mode<6.5){
   // Unroll the counter of 6 into a stroke, then pin the bar and stem
   float top=step(yearMode>.5 ? .285 : 0.,B.y);
   p=S(.03+.23*(1.-top)+.045*b,.68+.25*(1.-top),P);
   float bend=sin(3.14159*p);
   vec2 hinge=yearMode>.5 ? vec2(1.016,.29) : vec2(.38*(floor(mix(A.x,B.x,p)/.38)+.5),.0);
   vec2 d=mix(A,B,p)-hinge;
   float turn=bend*mix(-1.13,.58,top);
   if(yearMode<.5) turn+=bend*.66*sin(hinge.x*8.);
   vec2 stroke=hinge+mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*d;
   stroke+=bend*vec2(.19*(1.-top),.19*top);
   stroke+=spread*bend*vec2(.26*sin(6.*hinge.x+3.*top),(.29+.14*cos(8.*hinge.x))*(2.*top-1.));
   dest=mix(dest,stroke,moving);
   shift=moving*bend;
   wake=shift*.67;
  }else{
   // Beat-driven radial compression and rebound
   vec2 origin=yearMode>.5 ? vec2(.98,.06) : vec2(0.);
   float dist=length(A-origin);
   float delay=.47*dist/(yearMode>.5 ? 2.63 : 1.52);
   p=S(delay,delay+.48,P);
   float shock=sin(3.14159*p);
   float ring=sin(6.283185*p)*shock;
   vec2 n=normalize(A-origin+.0001);
   dest=mix(A,B,p)+n*(.26*ring+.044*l*shock)*strength;
   dest+=spread*shock*(.45+.16*l)*vec2(.72,1.28)*n;
   depth-=shock*(.42+.18*z+.18*hit);
   wake=shock*shock;shift=shock;
  }
  landing=shift*S(.6,.94,p);
  vec2 base=target.xy*(.94+.024*energy+.018*sin(t*.85));
  dest=mix(base,dest,S(0.,.056,P)*(1.-S(.946,1.,P)));
 }
 if(mode<.5||(mode>5.5&&mode<6.5)){
  float travel=S(7.35,11.93,phase);
  float around=exp(-4.*abs(x+1.75-3.54*travel));
  float touch=around*sin(3.14159*travel)*(1.-moving);
  dest+=touch*vec2(.055*sin(y*9.),.091*cos(x*4.))+touch*.13*edge*pow(b,5.)*tangent;
  wake+=touch*.63;
 }
 vec2 goal=mix(wave,dest,lock);
 vec2 pos=prev.xy,vel=prev.zw;
 float hz=mix(10.,23.,lock);
 vec2 off=pos-goal;
 vec2 j=vel+hz*off;
 float decay=exp(-hz*dt);
 pos=goal+(off+j*dt)*decay;
 vel=(vel-hz*j*dt)*decay;
 if(reset>.5){pos=goal;vel=vec2(0.);}
 nextState=vec4(pos,vel);
 float speed=length(vel);
 axis=normalize(vec2(vel.x,-vel.y)+.00001);
 stretch=1.+min(5.,speed*1.56)*max(1.-lock,shift);
 float caustic=pow(.5+.5*cos(45.*l+sin(t+3.*l)),8.);
 float sheen=pow(.5+.5*cos(k+2.*l+.75*t),3.);
 float shine=clamp(.67*wake+.71*landing+.13*min(2.,speed),0.,1.);
 float facet=.5+.5*sin(x*5.+y*9.+.83*sin(t)+.55*sin(x*17.));
 float rim=pow(.5+.5*cos(target.z*2.+t*1.5+x*3.),3.);
 float gold=mix(.16+.54*sheen+.29*caustic,.18+.42*facet+.26*edge+.44*shine,lock);
 vec3 col=mix(vec3(.79,.26,.032),vec3(1.,.85,.49),clamp(gold+.26*energy,0.,1.));
 col=mix(col,vec3(1.,.967,.82),clamp(shine*lock*.76+hit*.32+air*.3+pulse*.36,0.,1.));
 col=mix(col,vec3(1.,.65+.28*b,.24+.4*b),shift);
 float gain=mix((.27+.95*caustic+.54*sheen)*(1.-S(2.,2.8,abs(wave.x))),.14+.43*facet+edge*(.31+.65*rim)+.48*shine+.44*pulse,lock);
 float flow=shift;
 gain=mix(gain,.33+.62*caustic+.115*min(3.,speed),flow);
 if(mode>1.5&&mode<2.5) gain*=1.-(.91-.38*spread)*shift*shift;
 col=mix(col,vec3(1.,.47+.42*caustic,.09+.57*caustic),flow);
 gain+=.4*wake*edge+.45*landing;
 gain*=mix(.78,1.,1.-lock);
 float sz=flow*.37+1.31+2.22*pow(z,7.)+.45*edge;
 if(z>.994){sz*=2.55;gain*=spark*spark*(.46+air);}
 blur=0.;
 if(seed.w>2.5){
  pos=target.xy+vec2(.13*sin(t*.23+l*4.),.11*cos(t*.32+z*6.));
  depth=target.z;stretch=1.;blur=step(3.5,seed.w);
  gain=mix(.16,.026,blur);sz=mix(1.+z*2.5,7.+z*25.,blur);
 }
 float lens=1./(1.+depth*.44);
 gl_Position=vec4(pos*fit*lens/vec2(aspect,1.),0.,1.);
 gl_PointSize=clamp(sz*scale*min(2.3,lens)*stretch,1.,64.);
 col=applyTransitionAccent(applyBaseColor(col),shift,wake,landing,moving,age,speed);
 tint=col*gain*(.56+.68*spark)/sqrt(stretch);
}
vec2 track(float h,float lane,float beat){
 float a=.38+5.36*h;
 float fold=sin(3.*a-2.1*beat+lane*2.);
 float r=.095*lane+.065*fold+.05*sin(5.*lane+2.*a+beat);
 return vec2(-.14+(1.32+r)*cos(a)+.09*sin(3.*a+beat),-(.57+r)*sin(a)+.118*sin(3.*a+.8*beat)+.06*lane*cos(4.*a));
}
void unison(){
 float moving=step(.5,finalGlyph.w);
 float order=max(0.,finalGlyph.w-1.);
 float age=phase-8.12-1.62*order-.095*seed.y;
 float h=clamp(age/1.94,0.,1.);
 float lift=S(0.,.34,age);
 float settle=S(1.59,2.04,age);
 float shift=lift*(1.-settle)*moving;
 vec3 target=mix(initial,finalGlyph.xyz,settle);
 float t=time,x=target.x,y=target.y,z=seed.z,l=2.*seed.x-1.,b=seed.y;
 float fit=min(1.,aspect/1.82);
 float spark=.5+.5*cos(t*(3.+9.*b)+z*297.);
 float u=x+.24*sin(6.*y+2.*x)+.21*b;
 float f=S(3.45,5.28,phase-u*1.16+.22*mid);
 float q=S(17.,19.24,phase-u*1.08);
 float stay=f*(1.-q);
 float loose=step(1.5,seed.w);
 float lock=stay*(1.-loose);
 float drift=step(.91,b)*pow(.5+.5*sin(2.45*t+5.*x+4.*y+3.*l),4.);
 if(continuous>.5) lock=mix(lock,1.-loose,S(4.,5.5,phase));
 lock*=1.-.035*drift;
 float guide=S(1.4,4.1,phase)*(1.-S(18.4,21.7,phase))*(1.-loose);
 float X=mix((fract(z*173.)-.5)*5.8+.45*sin(t*.98+l),1.22*x+.16*l+.08*cos(b*7.+t),guide);
 float a=2.1*X-1.29*t+.8*sin(1.55*X+.66*t);
 float k=a+l*(1.23+.38*mid)+.54*sin(3.6*l+.87*t);
 float strand=sin(l*93.+1.4*sin(4.*l+t));
 float Y=.28*sin(a+.57*cos(t*.72+X))+.13*sin(k*1.84+.51*t)+l*(.27*cos(1.48*X+t*.85)+.16);
 Y+=.065*sin(5.*l+k)+.004*strand+(.005+.21*pow(b,7.))*sin(z*325.);
 X+=.37*cos(k)+.074*sin(2.9*k);
 vec2 wave=vec2(X,Y*(1.+energy*.48));
 wave+=.085*curl(wave*1.7,t)*(.6+mid);
 vec2 center=vec2(.94*sin(t*.65),.22*cos(t*.85));
 vec2 delta=wave-center;
 float spin=(1.65+.73*sin(t*1.7)+mid)*exp(-dot(delta,delta)*3.4);
 wave=center+mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*delta;
 wave.y-=loose*stay*(.53+.12*sin(t+X*2.));
 float pulse=0.;
 float front=exp(-abs(length(wave)-mod(t*1.5,3.)) * 6.);
 wave+=normalize(wave+.0001)*(.22*pulse+hit*.22*front);
 float depth=mix(.36*cos(k)+.15*l+.1*sin(t),.015*l,lock);
 vec2 tangent=vec2(cos(target.z),sin(target.z));
 vec2 dest=target.xy*(.94+.024*energy+.018*sin(t*.85)+.025*pulse);
 float edge=1.-step(.5,seed.w);
 dest+=tangent*(.003+.013*(1.-edge))*sin(t*2.4+x*9.+y*5.+l*2.);
 float wake=0.;
 vec2 drag=vec2(0.);
 if(yearMode>.5 && moving<.5 && phase>8.12 && phase<11.93 && seed.w<1.5){
  float best=2.;
  for(int i=0;i<10;i++){
   float sampleAge=phase-8.18-1.62*float(i)/9.;
   if(sampleAge<0.||sampleAge>1.94)continue;
   vec2 d=track(sampleAge/1.94,0.,phase)-dest;
   if(dot(d,d)<best){best=dot(d,d);drag=d;}
  }
  wake=exp(-best*14.)*(1.-S(11.54,11.93,phase));
  dest+=wake*(.13+.36*edge+.45*pow(b,7.))*drag;
 }
 vec2 flowPos=track(h,l,phase);
 if(yearMode<.5){
   float path=sin(3.14159*h);
   flowPos=mix(mix(initial.xy,finalGlyph.xy,h)*.94,flowPos,path);
 }
 flowPos+=.12*pow(b,6.)*vec2(sin(z*333.),cos(z*333.))*(1.+energy);
 flowPos+=spread*sin(3.14159*h)*vec2(.24*cos(6.28*h+2.*l),.36*sin(6.28*h+1.6*l));
 depth+=shift*.44*sin(6.28*h+l*.46);
 float landing=moving*S(1.72,2.05,age)*(1.-S(2.05,2.58,age));
 vec2 outDir=normalize(finalGlyph.xy-vec2(.99,.12)+vec2(.14*l,.1*b));
 dest+=landing*outDir*(.016+.32*pow(z,18.))*(.72+energy);
 dest=mix(dest,flowPos,shift);
 vec2 goal=mix(wave,dest,lock);
 vec2 pos=prev.xy,vel=prev.zw;
 float hz=mix(10.,23.,lock);
 vec2 off=pos-goal;
 vec2 j=vel+hz*off;
 float decay=exp(-hz*dt);
 pos=goal+(off+j*dt)*decay;
 vel=(vel-hz*j*dt)*decay;
 if(reset>.5){pos=goal;vel=vec2(0.);}
 nextState=vec4(pos,vel);
 float speed=length(vel);
 axis=normalize(vec2(vel.x,-vel.y)+.00001);
 stretch=1.+min(5.,speed*1.56)*max(1.-lock,shift);
 float caustic=pow(.5+.5*cos(45.*l+sin(t+3.*l)),8.);
 float sheen=pow(.5+.5*cos(k+2.*l+.75*t),3.);
 float shine=clamp(.67*wake+.71*landing+.13*min(2.,speed),0.,1.);
 float facet=.5+.5*sin(x*5.+y*9.+.83*sin(t)+.55*sin(x*17.));
 float rim=pow(.5+.5*cos(target.z*2.+t*1.5+x*3.),3.);
 float gold=mix(.16+.54*sheen+.29*caustic,.18+.42*facet+.26*edge+.44*shine,lock);
 vec3 col=mix(vec3(.79,.26,.032),vec3(1.,.85,.49),clamp(gold+.26*energy,0.,1.));
 col=mix(col,vec3(1.,.967,.82),clamp(shine*lock*.76+hit*.32+air*.3+pulse*.36,0.,1.));
 col=mix(col,vec3(1.,.65+.28*b,.24+.4*b),shift);
 float gain=mix((.27+.95*caustic+.54*sheen)*(1.-S(2.,2.8,abs(wave.x))),.14+.43*facet+edge*(.31+.65*rim)+.48*shine+.44*pulse,lock);
 float flow=shift;
 gain=mix(gain,.48+.82*caustic+.16*min(3.,speed),flow);
 col=mix(col,vec3(1.,.47+.42*caustic,.09+.57*caustic),flow);
 gain+=.4*wake*edge+.45*landing;
 gain*=mix(.78,1.,1.-lock);
 float sz=flow*.37+1.31+2.22*pow(z,7.)+.45*edge;
 if(z>.994){sz*=2.55;gain*=spark*spark*(.46+air);}
 blur=0.;
 if(seed.w>2.5){
  pos=target.xy+vec2(.13*sin(t*.23+l*4.),.11*cos(t*.32+z*6.));
  depth=target.z;stretch=1.;blur=step(3.5,seed.w);
  gain=mix(.16,.026,blur);sz=mix(1.+z*2.5,7.+z*25.,blur);
 }
 float lens=1./(1.+depth*.44);
 gl_Position=vec4(pos*fit*lens/vec2(aspect,1.),0.,1.);
 gl_PointSize=clamp(sz*scale*lens*stretch,1.,64.);
 col=applyTransitionAccent(applyBaseColor(col),shift,wake,landing,moving,age,speed);
 tint=col*gain*(.56+.68*spark)/sqrt(stretch);
}
void main() {
 if(mode>7.5) unison(); else laboratory();
 gl_PointSize = clamp(gl_PointSize * particleSize, 1., 64.);
 if(seed.w<1.5) {
  tint *= mix(glyphGain.x,glyphGain.y,S(8.12,11.93,phase));
  gl_Position.y += yearLift;
 }
}
`,s=`#version 300 es
precision mediump float;
in vec3 tint;
in vec2 axis;
in float stretch,blur;
out vec4 frag;
void main(){
 vec2 q=gl_PointCoord*2.-1.;
 float r=dot(q,q)+pow(abs(dot(q,vec2(-axis.y,axis.x))),2.)*(stretch*stretch-1.);
 if(r>1.)discard;
 frag=vec4(tint*mix(exp(-8.*r)+.22*exp(-3.*r),(1.-r)*(1.-r),blur),1.);
}`,c=`2026`,l=`2027`,u=`2026，辞旧迎新，2027，好运拉满，暴富开局`;function d(e,t){let n=e.split(/[,，]/).map(e=>e.trim()).filter(Boolean);return n.length?n.length===1||!t&&n.length===2?[[n[0],n[1]??``]]:n.map((e,t)=>[e,n[(t+1)%n.length]]):d(u,t)}function f(e,t){return e===`continuous`||e===`short`&&t.length>1}var p=`#ffb64d`,m={朱砂鎏金:[`#d5090d`,`#ffed42`],桃花雪:[`#fff8ed`,`#ff4296`],黑糖拿铁:[`#693217`,`#ffd49b`],落日果汁:[`#ffa600`,`#ed075d`]},h={液态拉丝:0,巨浪翻卷:1,引力坍缩:2,金属薄纱:3,逆风侵蚀:4,空间穿越:5,笔画解构:6,能量冲击波:7,流金交接:8},g=`#version 300 es
out vec2 uv;
void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,_=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D particles;

uniform float glowStrength;
uniform bool externalBackground;
out vec4 frag;
void main() {
  vec3 core = textureLod(particles, uv, 0.).rgb;
  vec3 glow = vec3(0.);
  if (glowStrength > 0.) {
    vec3 nearGlow = textureLod(particles, uv, 3.).rgb;
    vec3 haze = textureLod(particles, uv, 5.).rgb;
    glow = clamp(glowStrength * (.65 * nearGlow + .22 * haze), 0., 1.);
  }
  vec3 color = 1. - (1. - core) * (1. - glow);
  // Premultiplied particle colors blend over the DOM background.
  float alpha = externalBackground ? max(color.r, max(color.g, color.b)) : 1.;
  frag = vec4(color, alpha);
}`;function v(e){let t=document.createElement(`canvas`);t.width=1200,t.height=400;let n=t.getContext(`2d`,{willReadFrequently:!0}),{width:r,height:i}=n.canvas;n.clearRect(0,0,r,i),n.font=`bold 300px Georgia, serif`,n.font=`bold ${Math.min(300,1100/n.measureText(e).width*300)}px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`white`,n.fillText(e,r/2,i/2);let{data:a}=n.getImageData(0,0,r,i),o=[],s=[],c=r,l=0,u=i,d=0;for(let e=2;e<i-2;e+=2)for(let t=2;t<r-2;t+=2){let n=e*r+t;a[n*4+3]<=150||(o.push(n),[-2,2,-2*r,2*r].some(e=>!a[(n+e)*4+3])&&s.push(n),c=Math.min(c,t),l=Math.max(l,t),u=Math.min(u,e),d=Math.max(d,e))}if(!o.length)throw Error(`流金交接无法生成数字轮廓。`);let f=new Float32Array(r*i);for(let e=0;e<f.length;e++)f[e]=a[4*e+3]>128?5e3:-5e3;for(let e=r+1;e<f.length-r-1;e++){let t=Math.sign(f[e]);[e-1,e+1,e-r,e+r].some(e=>Math.sign(f[e])!==t)&&(f[e]=t*.5)}for(let e of[1,-1])for(let t=r+1;t<f.length-r-1;t++){let n=e>0?t:f.length-1-t;f[n]=Math.sign(f[n])*Math.min(Math.abs(f[n]),1+Math.abs(f[n-e]),1+Math.abs(f[n-e*r]),1.414+Math.abs(f[n-e*(r-1)]),1.414+Math.abs(f[n-e*(r+1)]))}let p=Math.min(2.78/(l-c+2),.94/(d-u+2)),m=new Float32Array(r*i);for(let e of o)m[e]=Math.atan2(f[e+2]-f[e-2],f[e+2*r]-f[e-2*r]);return{points:o,edges:s,angles:m,width:r,left:c,right:l,top:u,bottom:d,ratio:p,area:o.length*4*p**2}}function y(e,t){let{points:n,edges:r,angles:i,width:a,left:o,right:s,top:c,bottom:l,ratio:u}=e,d=new Float32Array(t*3),f=r.length?Math.ceil(t*.094):0;for(let e=0;e<t;e++){let p=e<f,m=p?r:n,h=p?e:e-f,g=p?f:t-f,_=m[Math.floor((h+Math.random())*m.length/g)],v=_%a-(s+o)/2,y=(c+l)/2-Math.floor(_/a);d[e*3]=(v+Math.random()*2-1)*u,d[e*3+1]=(y+Math.random()*2-1)*u,d[e*3+2]=i[_]}return d}function b(e,t,n){if(e.has(t)){let n=e.get(t);return e.delete(t),e.set(t,n),n}let r=v(t),i={points:y(r,n),gain:Math.min(1.4,Math.max(.35,r.area/.75))};return e.size>=8&&e.delete(e.keys().next().value),e.set(t,i),i}function x(e,t,n){let{limit:r,glyphs:i,positions:a,finalGlyph:o,glyphGain:s}=e,c=b(i,t,r),l=n?b(i,n,r):c;a.set(c.points),s[0]=c.gain,s[1]=l.gain;for(let e=0;e<r;e++){let t=e*3,n=e*4;o[n]=l.points[t],o[n+1]=l.points[t+1],o[n+2]=l.points[t+2],o[n+3]=c===l?0:1+(a[t]+1.4)/2.8}}function S(e){let t=e+2300+28,n=new Float32Array(t*3),r=new Float32Array(t*4),i=new Float32Array(t*4);for(let a=0;a<t;a++){let o=a>=t-28,s=a<e?Number(a>=e*.094):o?4:3;r.set([Math.random(),Math.random(),Math.random(),s],a*4),a<e||(n.set([(Math.random()-.5)*5,(Math.random()-.5)*3,o?-Math.random():(Math.random()-.5)*1.8],a*3),i.set(n.subarray(a*3,a*3+3),a*4))}return{count:t,limit:e,positions:n,seeds:r,finalGlyph:i}}function C(e,t,n){let r={...S(e),glyphs:new Map,glyphGain:[1,1],yearMode:!1};return x(r,t,n),r}function w(e,t,n,r=new Map){let i=new Map;for(let e of new Set([t,n]))e&&i.set(e,r.get(e)??v(e));let a=t===c&&n===l,o=i.get(t),s=i.get(n),u=Math.max(o.area,s?.area??0),d=a?1:Math.min(1,Math.max(.2,u/.75)),f=Math.round(e*d),p=e=>a?1:Math.min(1.4,Math.max(.35,e.area/(.75*d))),m=[p(o),p(s??o)],h=y(o,f),g=s&&s!==o?y(s,f):null,{count:_,positions:b,seeds:x,finalGlyph:C}=S(f),w=[[],[]],T=[[],[]];b.set(h);for(let e=0;e<f;e++){let t=e*3,n=e*4,r=x[n+3];a&&(h[t]>.695&&w[r].push(e),g[t]>.695&&T[r].push(e)),g&&!a?(C.set(g.subarray(t,t+3),n),C[n+3]=1+(h[t]+1.4)/2.8):C.set(b.subarray(t,t+3),n)}let E=e=>h[3*e+1]+.09*Math.sin(9*h[3*e])+.052*x[4*e+1],D=e=>g[3*e+1]>.273?g[3*e]-.68:.993-g[3*e+1];return w.forEach((e,t)=>{let n=T[t];n.length&&(e.sort((e,t)=>E(e)-E(t)),n.sort((e,t)=>D(e)-D(t)),e.forEach((t,r)=>{let i=(r+.5)/e.length,a=n[Math.floor(i*n.length)]*3;C.set(g.subarray(a,a+3),t*4),C[t*4+3]=1+i}))}),{count:_,limit:e,glyphs:i,glyphGain:m,positions:b,seeds:x,finalGlyph:C,yearMode:a}}var T=class{constructor(e,t={}){this.canvas=e;let{startText:n=c,endText:r=l,...i}=t;if(this.settings={mode:8,order:`seq`,scope:`continuous`,speed:1,power:1,textSequence:t.startText===void 0&&t.endText===void 0?u:[n,r].filter(Boolean).join(`，`),particleSize:1,spread:1,particleCount:a(e).width<650?105e3:202e3,paletteMode:0,gradientPreset:`自定义`,rainbowBlend:0,baseColor:p,secondaryColor:`#53adff`,accentColor:`#ffe0a0`,accentStrength:.65,glow:1,yearHeight:3,...i},this.settings.paletteMode===2&&(this.settings.paletteMode=1,this.settings.rainbowBlend=1),this.sequence=this.settings.textSequence.trim()||u,this.settings.textSequence=this.sequence,this.pairs=d(this.sequence,this.settings.scope===`continuous`),this.pairIndex=0,this.presetColors=new Map(Object.entries(m).map(([e,[t,n]])=>[e,{baseColor:t,secondaryColor:n}])),this.actions={restart:()=>this.restartShow()},this.resources=[],this.externalBackground=!1,this.gl=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),!this.gl)throw Error(`流金交接需要 WebGL2。`);this.renderer={domElement:e,getContext:()=>this.gl};try{this.initializeGraphics(),this.setupGUI(),this.onWindowResize(),this.restart(),this.restoreContext=()=>{this.resources.length=0,this.initializeGraphics(),this.onWindowResize(),this.restart()},e.addEventListener(`webglcontextrestored`,this.restoreContext)}catch(e){throw this.dispose(),e}}allocate(e){let t=this.gl[`create${e}`]();if(!t)throw Error(`流金交接无法分配 WebGL ${e}。`);return this.resources.push(()=>this.gl[`delete${e}`](t)),t}createProgram(e,t,n=!1){let r=this.gl,i=this.allocate(`Program`);for(let[n,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,t]]){let e=r.createShader(n);if(!e)throw Error(`流金交接无法创建着色器。`);try{if(r.shaderSource(e,a),r.compileShader(e),!r.getShaderParameter(e,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(e));r.attachShader(i,e)}finally{r.deleteShader(e)}}if(n&&r.transformFeedbackVaryings(i,[`nextState`],r.INTERLEAVED_ATTRIBS),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(r.getProgramInfoLog(i));return i}initializeGraphics(){let e=this.gl,t=f(this.settings.scope,this.pairs)?C:w;this.particles??=t(this.settings.particleCount,...this.pairs[this.pairIndex]);let{count:n,positions:r,seeds:i,finalGlyph:a}=this.particles;this.particleProgram=this.createProgram(o,s,!0),this.compositeProgram=this.createProgram(g,_),this.uniforms=Object.fromEntries([`mode`,`continuous`,`yearMode`,`time`,`phase`,`energy`,`aspect`,`scale`,`dt`,`reset`,`hit`,`mid`,`air`,`particleSize`,`spread`,`yearLift`,`accentStrength`,`accentColor`,`baseColor`,`secondaryColor`,`paletteMode`,`rainbowBlend`,`glyphGain`].map(t=>[t,e.getUniformLocation(this.particleProgram,t)])),this.glowUniform=e.getUniformLocation(this.compositeProgram,`glowStrength`),this.backgroundUniform=e.getUniformLocation(this.compositeProgram,`externalBackground`);let c=[[0,3,r],[1,4,i],[3,4,a]].map(([t,n,r])=>{let i=this.allocate(`Buffer`);return e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),[t,n,i]});this.particleAttributes=c,this.states=[this.allocate(`Buffer`),this.allocate(`Buffer`)],this.vaos=this.states.map(t=>{let r=this.allocate(`VertexArray`);e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n*16,e.DYNAMIC_COPY);for(let[n,r,i]of[...c,[2,4,t]])e.bindBuffer(e.ARRAY_BUFFER,i),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,r,e.FLOAT,!1,0,0);return r}),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this.stateIndex=0,this.texture=this.allocate(`Texture`),e.bindTexture(e.TEXTURE_2D,this.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,5),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.framebuffer=this.allocate(`Framebuffer`),e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texture,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.blendFunc(e.ONE,e.ONE)}prepareNextGlyph(){if(this.pendingGlyph!=null&&window.cancelIdleCallback(this.pendingGlyph),this.pendingGlyph=null,!f(this.settings.scope,this.pairs)||!window.requestIdleCallback)return;let e=this.pairs[(this.pairIndex+1)%this.pairs.length][1];e&&!this.particles.glyphs.has(e)&&(this.pendingGlyph=window.requestIdleCallback(()=>{this.pendingGlyph=null;try{b(this.particles.glyphs,e,this.particles.limit)}catch{}}))}applyParticleSettings(e=null,t=!1){let n=e!==null,r=n?this.sequence:this.settings.textSequence.trim()||u,i=t||r!==this.sequence,a=i?d(r,this.settings.scope===`continuous`):this.pairs,o=f(this.settings.scope,a),s=e??(i?0:this.pairIndex),c=this.settings.particleCount!==this.particles.limit;if(n||c||i){let e;try{o&&n&&!c?(e=this.particles,x(e,...a[s])):e=o?C(this.settings.particleCount,...a[s]):w(this.settings.particleCount,...a[s],t?void 0:this.particles.glyphs)}catch{if(n){this.pairIndex=s;return}this.settings.particleCount=this.particles.limit,this.countControl.updateDisplay(),this.refreshTextControls();return}this.sequence=r,this.pairs=a,this.pairIndex=s;let i=e===this.particles,l=e.count!==this.particles.count;this.particles=e;let u=this.gl;if(!u.isContextLost()){if(l)for(let t of this.states)u.bindBuffer(u.ARRAY_BUFFER,t),u.bufferData(u.ARRAY_BUFFER,e.count*16,u.DYNAMIC_COPY);let t=[e.positions,e.seeds,e.finalGlyph];this.particleAttributes.forEach(([,,e],n)=>{i&&n===1||(u.bindBuffer(u.ARRAY_BUFFER,e),l?u.bufferData(u.ARRAY_BUFFER,t[n],u.STATIC_DRAW):u.bufferSubData(u.ARRAY_BUFFER,0,t[n]))}),u.bindBuffer(u.ARRAY_BUFFER,null)}if(n){i||(this.needsReset=!0),this.prepareNextGlyph();return}this.restart()}this.refreshTextControls()}refreshTextControls(){this.settings.textSequence=this.sequence,this.textControl.updateDisplay()}setupGUI(){this.guiContainer=r(`AnimationParticle0-gui-container`),this.settingsButton=t(`AnimationParticle0-settings-button`),this.settingsButton.setAttribute(`aria-label`,`流金交接设置`),document.body.append(this.guiContainer,this.settingsButton);let n=this.gui=new e({title:`0.流金交接`,container:this.guiContainer}),i=()=>this.applyParticleSettings();this.textControl=n.add(this.settings,`textSequence`).name(`轮播文字`).onFinishChange(i),this.textControl.domElement.title=`用英文或中文逗号分隔。连续转场会从最后一段接回第一段。`,this.modeControl=n.add(this.settings,`mode`,h).name(`转场`).onChange(()=>{this.loadingPreferences||(this.settings.order=`one`,this.orderControl.updateDisplay(),this.restartShow())}),this.orderControl=n.add(this.settings,`order`,{单独循环:`one`,顺序轮播:`seq`,随机播放:`random`}).name(`循环方式`).onChange(()=>{this.loadingPreferences||this.restartShow()}),this.modeControl.domElement.title=`手动选择后固定使用该转场，从第一段文字开始轮播。`,n.add(this.settings,`scope`,{连续转场:`continuous`,完整动画:`full`,仅看交接:`short`}).name(`播放范围`).onChange(()=>this.applyParticleSettings(null,!0)),n.add(this.settings,`speed`,.5,1.5,.05).name(`播放速度`),n.add(this.settings,`power`,0,2,.05).name(`音频能量`),n.add(this.settings,`spread`,0,1.5,.05).name(`转场扩散`).onChange(()=>{this.needsRedraw=!0}),n.add(this.actions,`restart`).name(`重播`);let a=n.addFolder(`粒子外观`);this.countControl=a.add(this.settings,`particleCount`,1e4,3e5,1e3).name(`文字粒子数`).onFinishChange(()=>this.applyParticleSettings()),a.add(this.settings,`particleSize`,.5,2,.05).name(`粒子大小`);let o=a.add(this.settings,`paletteMode`,{单色:0,双色渐变:1}).name(`粒子配色`),s=a.add(this.settings,`gradientPreset`,[`自定义`,...Object.keys(m)]).name(`渐变预设`),c=a.add(this.settings,`rainbowBlend`,0,1,.05).name(`彩虹流动强度`),l=a.addColor(this.settings,`baseColor`).name(`粒子主色`),u=a.addColor(this.settings,`secondaryColor`).name(`渐变副色`),d=new Map;for(let[e,t]of this.presetColors)d.set(e,[a.addColor(t,`baseColor`).name(`${e}主色`),a.addColor(t,`secondaryColor`).name(`${e}副色`)]);let f=()=>{let e=this.settings.paletteMode===1,t=e&&!this.presetColors.has(this.settings.gradientPreset);s.show(e),c.show(e),l.show(this.settings.paletteMode===0||t),u.show(t);for(let[t,n]of d){let r=e&&this.settings.gradientPreset===t;for(let e of n)e.show(r)}};o.onChange(f),s.onChange(f),f(),a.addColor(this.settings,`accentColor`).name(`转场强调色`),a.add(this.settings,`accentStrength`,0,1,.05).name(`强调强度`),a.add(this.settings,`glow`,0,2,.05).name(`辉光强度`),a.add(this.settings,`yearHeight`,-10,10,.5).name(`文字上移 (%)`),a.onChange(()=>{this.needsRedraw=!0}),n.hide(),this.toggleGUI=()=>n.show(n.domElement.style.display===`none`),this.settingsButton.addEventListener(`click`,this.toggleGUI)}restart(){this.prepareNextGlyph(),this.phase=this.settings.scope===`short`?7.3:0,this.clock=this.phase,this.previous=null,this.needsReset=!0}restartShow(){this.settings.order===`seq`&&(this.settings.mode=h.液态拉丝,this.modeControl.updateDisplay()),this.pairIndex!==0&&this.applyParticleSettings(0),this.restart()}beginGuiPreferencesLoad(){this.loadingPreferences=!0}endGuiPreferencesLoad(e){this.loadingPreferences=!1,e&&this.restartShow()}resetGuiDefaults(){this.restartShow()}onWindowResize(){let{gl:e,canvas:t}=this;if(this.disposed||e.isContextLost())return;let{width:n,height:r}=a(t),o=i(t,Math.min(window.devicePixelRatio||1,1.7));t.width=Math.max(1,Math.round(n*o)),t.height=Math.max(1,Math.round(r*o)),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t.width,t.height,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer);let s=e.checkFramebufferStatus(e.FRAMEBUFFER);if(e.bindFramebuffer(e.FRAMEBUFFER,null),s!==e.FRAMEBUFFER_COMPLETE)throw Error(`流金交接无法创建辉光画布。`);e.viewport(0,0,t.width,t.height),this.needsRedraw=!0}setExternalBackgroundEnabled(e){this.externalBackground=e,this.needsRedraw=!0}updateWithAudioData(e){this.frame=e;let t=e?.audioEyes?.input===`loopback`,n=t?`loopback`:e?.currentTrack??(e?.isPlaying?`file`:null),r=e?.playback?.currentTime??0,i=e?.playback?.duration??0,a=!t&&!e?.isPlaying&&i>0&&r>=i;if((n!==this.audioSource||a)&&(this.audioSource=n,this.audioStarted=!1),e?.isPlaying){let e=!t&&r<.25&&this.lastPlayingTime>r+.25;(!this.audioStarted||e)&&this.restartShow(),this.audioStarted=!0,this.lastPlayingTime=r}this.audioPaused=this.audioStarted&&!e?.isPlaying}render(){let{gl:e,canvas:t}=this;if(this.disposed||e.isContextLost())return;let n=performance.now(),r=this.audioPaused,i=this.previous===null||r?0:Math.min(.06,(n-this.previous)/1e3);if(this.previous=n,r&&!this.needsRedraw&&!this.needsReset)return;let a=this.frame,o=a?.isPlaying&&!a.playback?.seeking&&(!a.analysis||a.analysis.status===`fresh`)?a.audioFeature?.animation:null,s=this.settings.power,c=o?Math.min(1.65,o.bass**2*1.65*s):.18+.13*Math.sin(this.clock*2.3),l=o?Math.min(1.5,o.mid*s):.21,u=o?Math.min(1.8,o.high*1.8*s):.18,d=o?Math.min(1,o.kick*s):0;this.clock+=i*(.79+.53*c+.43*l),this.phase+=i*this.settings.speed*(o?.84+.23*c+.16*l:1);let p=this.settings.scope===`short`,m=this.settings.scope===`continuous`,h=f(this.settings.scope,this.pairs);if(this.phase>=(m?14:p?13.6:22)){this.pairs.length>1&&this.applyParticleSettings((this.pairIndex+(h?1:2))%this.pairs.length);let{order:e,mode:t}=this.settings;if(e!==`one`){let n=e===`random`?1+Math.floor(Math.random()*8):1;this.settings.mode=(t+n)%9,this.modeControl.updateDisplay()}this.phase-=p?6.3:m?7:22,p&&!h&&(this.clock=this.phase,this.needsReset=!0,i=0)}e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.bindTexture(e.TEXTURE_2D,null),this.externalBackground?e.clearColor(0,0,0,0):e.clearColor(.012,.008,.003,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.useProgram(this.particleProgram);let g=Math.max(.52,Math.min(2,Math.min(t.height,t.width/1.6)/650)),_={mode:this.settings.mode,continuous:Number(h),yearMode:Number(this.particles.yearMode),time:this.clock,phase:this.phase,energy:c,mid:l,air:u,hit:d,dt:i,reset:Number(this.needsReset),aspect:t.width/t.height,scale:g,particleSize:this.settings.particleSize,spread:this.settings.spread,yearLift:this.settings.yearHeight/50,accentStrength:this.settings.accentStrength,rainbowBlend:this.settings.rainbowBlend};for(let[t,n]of Object.entries(_))e.uniform1f(this.uniforms[t],n);let{baseColor:v,secondaryColor:y}=(this.settings.paletteMode===1?this.presetColors.get(this.settings.gradientPreset):null)??this.settings;for(let[t,n]of Object.entries({baseColor:v,secondaryColor:y,accentColor:this.settings.accentColor})){let r=Number.parseInt(n.slice(1),16);e.uniform3f(this.uniforms[t],(r>>16)/255,(r>>8&255)/255,(r&255)/255)}e.uniform1i(this.uniforms.paletteMode,this.settings.paletteMode),e.uniform2fv(this.uniforms.glyphGain,this.particles.glyphGain),e.bindVertexArray(this.vaos[this.stateIndex]);let b=1-this.stateIndex;e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,this.states[b]),e.beginTransformFeedback(e.POINTS),e.drawArrays(e.POINTS,0,this.particles.count),e.endTransformFeedback(),e.bindBufferBase(e.TRANSFORM_FEEDBACK_BUFFER,0,null),e.bindVertexArray(null),this.stateIndex=b,this.needsReset=this.needsRedraw=!1,e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.BLEND),e.useProgram(this.compositeProgram),e.bindTexture(e.TEXTURE_2D,this.texture),this.settings.glow>0&&e.generateMipmap(e.TEXTURE_2D),e.uniform1f(this.glowUniform,this.settings.glow),e.uniform1i(this.backgroundUniform,Number(this.externalBackground)),e.drawArrays(e.TRIANGLES,0,3)}dispose(){if(!this.disposed){for(this.disposed=!0,this.pendingGlyph!=null&&window.cancelIdleCallback(this.pendingGlyph),this.restoreContext&&this.canvas.removeEventListener(`webglcontextrestored`,this.restoreContext),this.toggleGUI&&this.settingsButton.removeEventListener(`click`,this.toggleGUI),n(this.settingsButton,this.guiContainer,this.gui);this.resources.length;)this.resources.pop()();this.particles=null,this.frame=null}}};export{T as default};