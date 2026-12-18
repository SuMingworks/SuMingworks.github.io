import{B as e,It as t,Lr as n,Q as r,Ur as i,Yt as a,aa as o,ca as s,co as c,lo as l,lr as u,pr as d,sa as f,z as p,zr as m}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as ee,r as h}from"./VisualizationApp-DTJNNXFw.js";import{E as g,_,g as v,v as y}from"./dist-DKq6-tu0.js";import{t as te}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as b,i as x,n as S,r as C,t as w}from"./GUIHelper-Cf4k5fLs.js";var ne=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:e?200:201,blendDstAlpha:e?201:205,premultipliedAlpha:e}),T=e=>{e?.blendMaterial&&Object.assign(e.blendMaterial,ne(!0))},re=Object.freeze({转场强度:[0,2],传播强度:[0,1.6],镜头动势:[0,2],粒子数量:[8e3,5e4],星点尺寸:[.8,3.2],星点亮度:[.6,2.2],Hero强度:[0,2.6],近景层强度:[0,2.2],漂移速度:[0,.65],星河流动:[0,1.4],空间氛围:[0,.8],Flyby强度:[0,1.3],微星强度:[0,1.6],星尘强度:[0,1.2],星云强度:[0,1.5],星云色彩响应:[0,2.5],星云细丝强度:[.4,2.5],恒星强度:[0,1.8],拖尾强度:[0,.8],拖尾长度:[.3,1.4],拖尾宽度:[.4,1.4],丝带色彩响应:[0,3],丝带饱和增强:[0,3],丝带变色速度:[.03,.8],Bloom强度:[0,1],Bloom半径:[0,.6],Bloom阈值:[.05,1],音乐响应强度:[0,1.5],转场灵敏度:[0,1],运动响应:[0,1.5],光色响应:[0,1.5],镜头响应:[0,1.2]});function ie(e={}){let t={};if(!e||typeof e!=`object`)return t;for(let[n,r]of Object.entries(e)){if(n===`音频驱动`){typeof r==`boolean`&&(t[n]=r);continue}if(!Object.hasOwn(re,n)||!Number.isFinite(r))continue;let e=re[n],i=u.clamp(r,e[0],e[1]);t[n]=n===`粒子数量`?Math.round(i):i}return t}function ae(b){let x=Math.PI*2,S=5e4,C=17e3,w=6200,re=[`Into the Void · 进入深空`,`Galactic Passage · 穿越银河`,`Stellar Cathedral · 星海圣殿`,`Edge of the Galaxy · 银河边缘`],ie=[`Void Arrival · 深空抵达`,`Galactic Sweep · 银河横越`,`Cathedral Surge · 星海涌升`,`Edge Rebirth · 边缘重生`],ae=[{fov:68,lookX:16,lookY:3,depth:-138},{fov:60.5,lookX:-2,lookY:-2,depth:-146},{fov:57.5,lookX:0,lookY:6,depth:-158},{fov:69,lookX:-18,lookY:5,depth:-152}],oe=[{stars:.78,near:.52,micro:.48,dust:.64,nebula:.52,hero:.68,trail:.36,bloom:.82,cool:1.18,warm:.62,rose:.58},{stars:1.04,near:1.18,micro:1.28,dust:1.34,nebula:.42,hero:1,trail:1.34,bloom:1.06,cool:1.02,warm:.86,rose:1},{stars:.72,near:.46,micro:.52,dust:.94,nebula:.64,hero:1.42,trail:.2,bloom:1.18,cool:.72,warm:1.28,rose:1.34},{stars:.54,near:.3,micro:.34,dust:.44,nebula:.28,hero:.46,trail:.3,bloom:.58,cool:1.28,warm:.38,rose:.4}],se=[[[.18,.095,.18],[.43,.125,.72],[.7,.08,.95],[.87,.105,.36]],[[.12,.09,.14],[.34,.105,.4],[.53,.135,.72],[.72,.075,.96],[.89,.095,.22]],[[.16,.1,.18],[.36,.075,.95],[.57,.125,.72],[.76,.08,.94],[.91,.095,.24]],[[.15,.09,.16],[.39,.105,.38],[.62,.115,.72],[.84,.07,.94]]],ce=[.34,.42,.38,.3],E=b.settings,le=new c,D={value:1},O=16/9,ue=()=>Math.min(window.devicePixelRatio||1,1.8),k,A,j,M,N,P,de,F,fe,pe,me,he,ge,_e,ve,I,ye,be,L,xe,R,Se,z=0,B=1,Ce=0,V=!1,we=0,Te=0,H=0,Ee=0,De=0,Oe=0,ke=null,Ae=0;function je(){ke=null,Ae=0,Ve()}let Me=null,Ne=null,Pe=!1,Fe=0,Ie=0,Le=!1,U={macro:0,dynamicLift:0,impact:0,transient:0,downbeatPulse:0,brightness:0,percussive:0,variation:0,flow:0,atmosphere:0,camera:0,climax:0,trail:0,bass:0,mid:0,high:0},W={macro:0,dynamicLift:0,impact:0,climax:0},G={duration:3.2,intensity:1,propagation:1,trail:1,energy:1,hero:1,bloom:1,camera:1,flyby:1},Re=0;function ze(e,t,n,r,i){let a=t>e?r:i,o=1-Math.exp(-n/Math.max(.001,a));return e+(t-e)*o}function Be(){return!!(b.hasAudioData&&b.audioAnimation&&E.音频驱动&&E.音乐响应强度>0)}function Ve(){Ne=null,Pe=!1,Fe=0,Ie=0}function He(){if(document.hidden||!Be()){Ve();return}let e=b.audioAnimation,t=Ge(e),n=Number.isFinite(e.bar);t>0&&(n?e.bar!==Ne:!Pe)&&(Fe=Math.max(Fe,t),n&&(Ne=e.bar)),Pe=t>0}function Ue(){Me=null,Le=!1;for(let e in U)U[e]=0;W.macro=0,W.dynamicLift=0,W.impact=0,W.climax=0}function We(e){let t=b.audioAnimation;if(!Be()||!(t.energy||t.bass||t.mid||t.high||t.kick||t.snare||t.hihat||Ie)){Ue();return}Me=t;let n=E.音乐响应强度,r=Q(t.energy||0),i=Q(Math.max(0,t.energyTrend||0)),a=Q(t.kick||0),o=Q(t.snare||0),s=Q(t.hihat||0),c=Ie,l=Number.isFinite(t.motion)?t.motion:((t.bass||0)+(t.mid||0))*.5,u=Number.isFinite(t.smoothness)?t.smoothness:.5,d=Number.isFinite(t.brightness)?t.brightness:t.high||0,f=Q(t.variation||0),p=i*(.72+.28*r),m=Math.max(a,c*.82),ee=Number.isFinite(t.percussive)?t.percussive:m,h=Math.max(a*.55,o,s*.5),g=Q(p*.68+f*r*.32);W.macro=ze(W.macro,r,e,.36,2),W.dynamicLift=ze(W.dynamicLift,p,e,.18,1),W.impact=ze(W.impact,m,e,.025,.36),W.climax=ze(W.climax,g,e,.16,1.08);let _=Q(r*n),v=Q(p*n),y=Q(m*n),te=Q((l*.38+(t.mid||0)*.34+(t.energy||0)*.18+v*.1)*n),x=b.audioEnvelope?.sustain||0,S=Q((r*.58+x*.27+u*.15)*n),C=Q(g*n),w=Q(Math.max(a*.78,c)*n),ne=Q((a*.18+c*.52)*n+C*.18);U.macro=ze(U.macro,_,e,.42,2.4),U.dynamicLift=ze(U.dynamicLift,v,e,.2,1.15),U.impact=y,U.transient=h*n,U.downbeatPulse=c*n,U.brightness=d*n,U.percussive=ee*n,U.variation=f*n,U.flow=te,U.atmosphere=ze(U.atmosphere,S,e,1.15,4.2),U.camera=ze(U.camera,ne,e,.035,.42),U.climax=ze(U.climax,C,e,.18,1.25),U.trail=w,U.bass=(t.bass||0)*n,U.mid=(t.mid||0)*n,U.high=(t.high||0)*n}function Ge(e){return e.isDownbeat&&e.bpmConfidence>=.5?Q(e.downbeat||0):0}function Ke(){if(!Be()||V)return!1;let e=Me;if(!e)return!1;let t=Q(E.转场灵敏度),n=u.lerp(.38,.12,t),r=u.lerp(.42,.18,t),i=u.lerp(.66,.28,t),a=u.lerp(.72,.34,t),o=Ie>0,s=(e.kick||0)>a,c=s&&!Le;Le=s;let l=W.dynamicLift>n||W.climax>r||U.variation>i&&W.dynamicLift>n*.5,d=o&&l,f=c&&(W.dynamicLift>n||W.climax>r&&U.variation>i),p=u.lerp(10,6,t),m=(e.energy||0)>.035;return d||f||m&&Te>=p&&(o||c||Te>=p+4)}let K=[],q=new Float32Array(S*4),qe=new Float32Array(S),Je=new Float32Array(S),Ye=new Float32Array(S),Xe=new Float32Array(S),Ze=new Float32Array(S),Qe=Array.from({length:4},()=>new Float32Array(S)),$e=Array.from({length:4},()=>new Float32Array(S)),et=Array.from({length:4},()=>new Float32Array(S)),tt=new Float32Array(S),nt=new Float32Array(S),rt=new Float32Array(S),it=new Float32Array(S),at=new Float32Array(S),ot=new Float32Array(S),st=new Float32Array(S*3),J=new Float32Array(S*3),ct=new Float32Array(S*3),lt=new Float32Array(C*3),ut=new Float32Array(C*3),dt=new Float32Array(C*2),ft=new Float32Array(C),pt=new Float32Array(C),mt=new Float32Array(w*3),ht=new Float32Array(w*3),gt=new Float32Array(w*2),_t=new Float32Array(w),vt=new Float32Array(w),yt=Array.from({length:4},()=>new Float32Array(C*3)),bt=Array.from({length:4},()=>new Float32Array(C)),xt=Array.from({length:4},()=>new Float32Array(w*3)),St=Array.from({length:4},()=>new Float32Array(w)),Ct=Array.from({length:4},()=>new Float32Array(54)),wt=Array.from({length:4},()=>new Float32Array(18)),Tt=new Float32Array(54),Et=new Float32Array(54),Dt=new Float32Array(36),Ot=new Float32Array(18),kt=new Float32Array(18),At=new Float32Array(18),jt=new Uint32Array(360),Mt=new Float32Array(1080),Nt=new Float32Array(4320),Pt=new Float32Array(1440),Ft=new Float32Array(1440),It=new Float32Array(1440),Lt=new Float32Array(1440),Rt=new Uint32Array(2160);function zt(e){return function(){let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}let Y=zt(12605985),X=(e=0,t=1)=>e+(t-e)*Y();function Z(){let e=Math.max(1e-6,Y()),t=Math.max(1e-6,Y());return Math.sqrt(-2*Math.log(e))*Math.cos(x*t)}function Bt(e,t,n,r,i){let a=t*3;e[a]=n,e[a+1]=r,e[a+2]=i}function Q(e){return Math.max(0,Math.min(1,e))}function Vt(e,t=0){return Number.isFinite(e)?e:t}function Ht(e){return e=Q(e),e*e*(3-2*e)}function Ut(){for(let e=0;e<S;e++){let t=e*3;st[t]=at[e],st[t+1]=ot[e]}}function Wt(e,t,n,r,i){return Ht((e-t)/Math.max(1e-4,n-t))*(1-Ht((e-r)/Math.max(1e-4,i-r)))}function Gt(e,t=0){let n=oe[z][e],r=oe[V?B:z][e];return u.lerp(n,r,V?Ht(t):0)}function Kt(e){return Math.abs(Math.sin(e*12.9898+78.233)*43758.5453)%1}function qt(e,t){let n=t*4;if(q[n+3]>=ce[e])return null;let r=se[e],i=Kt(t+e*100003),a=Kt(t*1.731+e*9137),o=Kt(t*2.417+e*3571),s=q[n+2],c=.08+.36*(.5+.5*Math.sin(s*x*2.3+e*.9));if(i<.46){let e=r[Math.min(r.length-1,Math.floor(a*r.length))],t=o*2-1;s=Q(e[0]+Math.sign(t)*Math.abs(t)**1.72*e[1]),c=e[2]}let l,u,d,f,p,m,ee;if(e===0)l=-178+s*305,u=-52+s*112+Math.sin(s*x*1.18+.35)*19,d=-112-s*176,f=305,p=112+Math.cos(s*x*1.18+.35)*19*x*1.18;else if(e===1)l=-190+s*380,u=-24+s*45+Math.sin(s*x*1.55-.7)*16,d=-96-s*205,f=380,p=45+Math.cos(s*x*1.55-.7)*16*x*1.55;else if(e===2){let e=a<.5?-1:1;l=e*(38+17*(1-s)+Math.sin(s*x*1.35+e)*8),u=-132+s*264,d=-92-s*235,f=e*(-17+Math.cos(s*x*1.35+e)*8*x*1.35),p=264}else{let e=.06+s*1.48,t=245+Math.sin(s*x*1.1)*12;l=-180+Math.cos(e)*t*1.1,u=-145+Math.sin(e)*t*.82,d=-126-s*245,f=-Math.sin(e)*t*1.1,p=Math.cos(e)*t*.82}let h=1/Math.max(.001,Math.hypot(f,p));m=-p*h,ee=f*h;let g=a<.5?-1:1,_=Math.abs(a*2-1)**1.75,v=0;for(let e of r){let t=(s-e[0])/Math.max(.001,e[1]);v=Math.max(v,Math.exp(-t*t*2.2))}let y=3.2+1.8*Math.sin(s*x*2+1.1),te=(e===2?21:e===1?17:14)*(1+v*.42),b=g*(y+_*te);return{x:l+m*b+Math.sin(o*x)*1.8,y:u+ee*b+Math.cos(o*x)*1.4,z:d+(o-.5)*(18+te*.55),vis:Q(.66+v*.34-_*.1),role:c,t:s}}function Jt(){for(let e=0;e<4;e++)K[e]=new Float32Array(S*3);for(let e=0;e<S;e++){let t=Y(),n=t<.61?0:t<.94?1:2;Xe[e]=n;let r=e*4;q[r]=Y(),q[r+1]=Y(),q[r+2]=Y(),q[r+3]=Y(),qe[e]=Y()**2.25*.82+.15,Je[e]=Y()**3.25*2.55+.4,Ye[e]=Y()>.9972?.76+Y()*.24:0,Ze[e]=Y();{let t=Y(),i,a,o,s;if(t<.68){let e=X(-1.38,1.34),t=e*154-18,c=31+e*45+Math.sin(e*1.72+.42)*20+Math.sin(e*3.15-1.2)*5.5,l=45+34.4*Math.cos(e*1.72+.42)+17.3*Math.cos(e*3.15-1.2),u=1/Math.max(1e-4,Math.hypot(154,l)),d=-l*u,f=154*u,p=Y()<.57?-1:1,m=6+7.5*(.5+.5*Math.sin(e*2.35+1.1)),ee=(n===0?13.5:n===1?10:6.5)*(.62+.55*Y()),h=p*(m+Math.abs(Z())*ee);i=t+d*h+Z()*2,a=c+f*h+Z()*1.6,o=-(n===0?X(205,310):n===1?X(120,205):X(62,118)),o+=Math.sin(e*2.1)*14;let g=.7+.18*Math.sin(e*2.27+q[r]*4)+.12*Math.sin(e*5.1+q[r+1]*2.4);s=Q((n===0?.83:n===1?.98:.7)*g)}else if(t<.83){let e=X(-1.45,1.25);i=e*172-30+Z()*22,a=27+e*48+Math.sin(e*1.55)*18+Z()*17,o=-X(275,430),s=(n===0?.34:.18)*(.55+.45*Y())}else if(t<.94)i=(Y()<.62?-1:1)*X(42,125)+Z()*9,a=X(-76,72)+Z()*5,o=-X(30,88),s=(n===2?.64:.18)*(.55+.45*Y());else{let e=X(0,x),t=Y()**1.8*18;i=-112+Math.cos(e)*t*1.8,a=54+Math.sin(e)*t*.72,o=-X(250,390),s=.24*(.55+.45*Y())}let c=Math.exp(-((i-48)*(i-48)*55e-5+(a+4)*(a+4)*.0017));s*=1-.72*c;let l=qt(0,e);l&&(i=l.x,a=l.y,o=l.z,s=Math.max(s,l.vis));let u=Math.exp(-((i+105)*(i+105)*.0015+(a-48)*(a-48)*.004)),d=(.5+.5*Math.sin(i*.115+a*.173))*(.72+.28*(.5+.5*Math.sin(i*.041-a*.087+1.7))),f=.5+.5*Math.sin(i*.028+a*.046+Math.sin(a*.018)*1.4);$e[0][e]=l?l.role:u>.38?.66+.13*u:d>.925?.9+.08*q[r+1]:.035+.42*f,et[0][e]=l?l.t:q[r+2],Qe[0][e]=Q(s),Bt(K[0],e,i,a,o)}{let t=Y(),i,a,o,s;if(t<.72){let e=X(-1.34,1.34),t=e*164,c=-9+e*22+Math.sin(e*1.46+.55)*15+Math.sin(e*3.1-.8)*4.5,l=22+21.9*Math.cos(e*1.46+.55)+13.95*Math.cos(e*3.1-.8),u=1/Math.max(1e-4,Math.hypot(164,l)),d=-l*u,f=164*u,p=Y(),m;m=p<.46?-(10+Math.abs(Z())*(n===2?10:17)):p<.88?7+Math.abs(Z())*(n===2?8:14):Z()*4.2;let ee=1+.3*Math.sin(e*2.2+1)+.16*Math.sin(e*5.35+q[r]*3);m*=ee,i=t+d*m+Z()*2.5,a=c+f*m+Z()*2,o=-(n===0?X(190,315):n===1?X(95,195):X(42,108)),o+=Math.sin(e*2)*18;let h=Math.exp(-((m/5.6)**2));s=Q((n===0?.75:n===1?1:.82)*(.73+.27*Y())*(1-.58*h))}else if(t<.88){let e=X(-1.4,1.4);i=e*176+Z()*18,a=-7+e*23+Math.sin(e*1.4+.5)*16+Z()*26,o=-X(210,390),s=.24*(.55+.45*Y())}else t<.96?(i=X(-118,118),a=X(-68,68),o=-X(28,78),s=(n===2?.58:.14)*(.55+.45*Y())):(i=X(-185,185),a=X(-92,92),o=-X(320,500),s=.16*Y());let c=qt(1,e);c&&(i=c.x,a=c.y,o=c.z,s=Math.max(s,c.vis));let l=Math.exp(-(i*i*52e-5+(a+4)*(a+4)*.0038)),u=(.5+.5*Math.sin(i*.145-a*.213))*(.68+.32*(.5+.5*Math.sin(i*.052+a*.076-1.2))),d=.5+.5*Math.sin(i*.032-a*.064+Math.sin(i*.014)*1.6);$e[1][e]=c?c.role:l>.52?.64+.16*l:u>.91?.9+.09*q[r]:.025+.44*d,et[1][e]=c?c.t:q[r+2],Qe[1][e]=Q(s),Bt(K[1],e,i,a,o)}{let t=Y(),i,a,o,s;if(t<.7){let e=Y()<.52?-1:1,t=X(-1.25,1.28),c=X(0,1),l=t*116,u=e*(30+26*(1-c)+8*Math.sin(t*1.45+e*.8))+e*(10*Math.sin(t*2.05+e*.9)+4*Math.sin(t*4.8)),d=(n===0?24:n===1?17:10)*(.58+.62*Y());i=u+e*Math.abs(Z())*d+Z()*3,a=l+Z()*(n===0?8.5:6),o=-(90+c*230+(n===0?70:n===1?20:-24)),o+=Math.sin(t*1.7+e)*18;let f=.58+.26*Math.sin(t*2.35+q[r]*5.2)+.16*Math.sin(t*6.1+e);s=Q((n===0?.72:n===1?1:.76)*f)}else if(t<.84){let e=X(0,x),t=Y()**2.2*28;i=-4+Math.cos(e)*t*1.15,a=7+Math.sin(e)*t*.62,o=-X(330,455),s=.34*(.62+.38*Y())}else t<.94?(i=(Y()<.5?-1:1)*X(45,120)+Z()*9,a=(Y()<.5?-1:1)*X(48,112)+Z()*8,o=-X(150,300),s=.3*(.55+.45*Y())):(i=(Y()<.5?-1:1)*X(66,130),a=X(-82,82),o=-X(30,80),s=(n===2?.5:.1)*Y());let c=Math.exp(-(i*i*.0015))*Math.exp(-(a*a*22e-5));o>-300&&(s*=1-.72*c);let l=qt(2,e);l&&(i=l.x,a=l.y,o=l.z,s=Math.max(s,l.vis));let u=(.5+.5*Math.sin(a*.155+Math.abs(i)*.092))*(.7+.3*(.5+.5*Math.sin(a*.052-i*.081+.6))),d=Math.exp(-(i*i*.0015+(a-7)*(a-7)*.0032))*Ht((-o-260)/150),f=.5+.5*Math.sin(a*.036+Math.abs(i)*.051+Math.sin(a*.015)*1.2);$e[2][e]=l?l.role:d>.38?.65+.16*d:u>.9?.88+.11*q[r]:.045+.43*f,et[2][e]=l?l.t:q[r+2],Qe[2][e]=Q(s),Bt(K[2],e,i,a,o)}{let t=Y(),i,a,o,s;if(t<.69){let e=X(.1,1.48),t=235+34*Math.sin(e*1.8+.4),c=-178+Math.cos(e)*t*1.1,l=-144+Math.sin(e)*t*.82,u=Math.cos(e),d=Math.sin(e),f=Y()<.58?1:-1,p=6+4*Math.sin(e*3.1),m=(n===0?18:n===1?13:8)*(.55+.65*Y()),ee=f*(p+Math.abs(Z())*m);i=c+u*ee+Z()*2,a=l+d*ee+Z()*1.8,o=-(n===0?X(210,330):n===1?X(110,210):X(52,118)),o+=22*Math.sin(e*2.4);let h=.62+.23*Math.sin(e*4+q[r]*3.7)+.15*Math.sin(e*8.2+1);s=Q((n===0?.76:n===1?1:.72)*h)}else if(t<.81){let e=X(.02,1.56),t=270+X(-18,28);i=-178+Math.cos(e)*t*1.1+Z()*14,a=-144+Math.sin(e)*t*.82+Z()*11,o=-X(250,420),s=.22*(.5+.5*Y())}else if(t<.91){let e=X(0,x),t=Y()**1.9*16;i=94+Math.cos(e)*t*1.5,a=32+Math.sin(e)*t*.8,o=-X(300,445),s=.26*(.55+.45*Y())}else t<.97?(i=X(-150,150),a=X(-86,86),o=-X(360,540),s=.1*Y()):(i=X(-126,126),a=X(-75,75),o=-X(28,82),s=(n===2?.42:.08)*Y());let c=Math.exp(-((i-52)*(i-52)*45e-5+(a-5)*(a-5)*.001));s*=1-.38*c;let l=qt(3,e);l&&(i=l.x,a=l.y,o=l.z,s=Math.max(s,l.vis));let u=Ht((-o-185)/210)*(.45+.55*Ht((i+80)/180)),d=(.5+.5*Math.sin(i*.092+a*.137))*(.74+.26*(.5+.5*Math.sin(i*.037-a*.064+2.1))),f=.5+.5*Math.sin(i*.025+a*.052+Math.sin(i*.013)*1.4);$e[3][e]=l?l.role:d>.95?.91+.07*q[r]:u>.58?.62+.16*u:.02+.38*f,et[3][e]=l?l.t:q[r+2],Qe[3][e]=Q(s),Bt(K[3],e,i,a,o)}}for(let e=0;e<S;e++)Ye[e]>0&&(Qe[0][e]*=.58,Qe[1][e]*=.92,Qe[2][e]*=.78,Qe[3][e]*=.52);let e=0,t=0;for(;e<360&&t<50400;){let n=Math.floor(Y()*S);t++,Xe[n]===0&&Ye[n]===0&&Y()<.95||Xe[n]===2&&Ye[n]===0&&Y()<.72||(jt[e++]=n)}for(let e=0;e<360;e++){let t=e*4,n=e*6;Pt[t]=-1,Pt[t+1]=1,Pt[t+2]=-1,Pt[t+3]=1,Ft[t]=1,Ft[t+1]=1,Ft[t+2]=0,Ft[t+3]=0;let r=Kt(e*2.417+19.31);Lt[t]=r,Lt[t+1]=r,Lt[t+2]=r,Lt[t+3]=r,Rt[n]=t,Rt[n+1]=t+2,Rt[n+2]=t+1,Rt[n+3]=t+1,Rt[n+4]=t+2,Rt[n+5]=t+3}}function Yt(){k=new g({canvas:b.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`}),k.setPixelRatio(ee(k.domElement,ue)),k.setSize(h(b.canvas).width,h(b.canvas).height,!1),k.setClearColor(0,0),k.outputColorSpace=o,k.toneMapping=4,k.toneMappingExposure=1.06,b.canvas&&(b.canvas.style.backgroundColor=`transparent`,b.canvas.style.zIndex=`1`),A=new f,A.fog=new a(131850,.00165),j=new n(ae[z].fov,h(b.canvas).width/h(b.canvas).height,.1,760),Jt(),J.set(K[0]),ct.set(K[1]),tt.set(Qe[0]),nt.set(Qe[1]),rt.set($e[0]),it.set($e[1]),at.set(et[0]),ot.set(et[1]),Ut(),Xt(),an(),on(),sn(),cn();let{width:e,height:t}=h(b.canvas);On(e,t,k.getPixelRatio()),Tn(0),gn()}function Xt(){let t=new e;t.setAttribute(`position`,new p(st,3)),t.setAttribute(`aFrom`,new p(J,3)),t.setAttribute(`aTo`,new p(ct,3)),t.setAttribute(`aSeed`,new p(q,4)),t.setAttribute(`aBright`,new p(qe,1)),t.setAttribute(`aSize`,new p(Je,1)),t.setAttribute(`aHero`,new p(Ye,1)),t.setAttribute(`aLayer`,new p(Xe,1)),t.setAttribute(`aBias`,new p(Ze,1)),t.setAttribute(`aFromVis`,new p(tt,1)),t.setAttribute(`aToVis`,new p(nt,1)),t.setAttribute(`aFromColorRole`,new p(rt,1)),t.setAttribute(`aToColorRole`,new p(it,1)),t.setDrawRange(0,E.粒子数量),R=new s({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,uniforms:{uProgress:{value:0},uTransitionActive:{value:0},uTime:{value:0},uType:{value:0},uStrength:{value:1},uWave:{value:1},uEnergy:{value:0},uPointScale:{value:1.72},uPointPixelScale:D,uBrightness:{value:1.1},uSceneDensity:{value:1},uHeroStrength:{value:1},uNearStrength:{value:1},uDriftPhase:{value:0},uFlowPhase:{value:0},uPacketPhase:{value:0},uScene:{value:0},uColorCoolShift:{value:0},uColorWarmShift:{value:0},uColorRoseShift:{value:0},uHueShift:{value:0},uColorSpread:{value:.03},uAudioMotion:{value:0},uAudioImpact:{value:0},uAudioBass:{value:0},uAudioBrightness:{value:0},uAudioPercussive:{value:0},uAudioVariation:{value:0},uAudioDownbeat:{value:0},uFlyby:{value:.58},uColorA:{value:new r(`#78a7ff`)},uColorB:{value:new r(`#edf5ff`)},uColorC:{value:new r(`#d3a6ff`)},uColorD:{value:new r(`#ffd29a`)}},vertexShader:`
        precision highp float;
        attribute vec3 aFrom;attribute vec3 aTo;attribute vec4 aSeed;attribute float aBright;attribute float aSize;attribute float aHero;attribute float aLayer;attribute float aBias;attribute float aFromVis;attribute float aToVis;attribute float aFromColorRole;attribute float aToColorRole;
        uniform float uProgress;uniform float uTransitionActive;uniform float uTime;uniform float uType;uniform float uStrength;uniform float uWave;uniform float uEnergy;uniform float uPointScale;uniform float uPointPixelScale;uniform float uDriftPhase;uniform float uHeroStrength;uniform float uNearStrength;uniform float uFlowPhase;uniform float uPacketPhase;uniform float uScene;uniform float uAudioMotion;uniform float uAudioImpact;uniform float uAudioBass;uniform float uFlyby;
        varying float vAlpha;varying float vBright;varying float vSeed;varying float vDensitySeed;varying float vPathPhase;varying float vHero;varying float vEnergy;varying float vLayer;varying float vVisibility;varying float vColorRole;varying float vSmallStar;varying float vFlare;
        vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c)*p;}
        float ease(float x){return x*x*(3.0-2.0*x);}
        void main(){
          float spatial=0.0;
          if(uType<.5)spatial=.45+aFrom.x*.0030+aFrom.y*.0014;
          else if(uType<1.5)spatial=.47+aFrom.x*.0046-aFrom.y*.0010;
          else if(uType<2.5)spatial=.44+(-aFrom.z-30.0)*.00135+length(aFrom.xy)*.0018;
          else spatial=.50+length(aFrom.xy)*.0048;
          spatial+=(aBias-.5)*.20*uWave;
          float window=mix(.64,.33,clamp(uWave,0.0,1.4));
          float lp=clamp((uProgress-spatial+window)/max(.08,window),0.0,1.0);
          float transitionP=ease(lp)*uTransitionActive;
          float p=transitionP,env=sin(3.14159265*p);
          vec3 pos=mix(aFrom,aTo,p);
          float visibility=mix(aFromVis,aToVis,p);
          vColorRole=mix(aFromColorRole,aToColorRole,p);
          float phaseDelta=fract(position.y-position.x+.5)-.5;
          vPathPhase=fract(position.x+phaseDelta*p);
          float layerK=aLayer<.5?.45:(aLayer<1.5?1.0:1.52*uNearStrength);
          float drift=uDriftPhase;
          pos.x+=sin(drift*.52+aSeed.x*17.0+pos.z*.014)*(.14+(.14+3.2*uAudioMotion)*layerK);
          pos.y+=cos(drift*.40+aSeed.y*19.0+pos.x*.018)*(.09+(.10+2.2*uAudioMotion)*layerK);
          pos.xy*=1.0+uAudioBass*(.012+.016*layerK);
          if(abs(uScene-1.0)<0.62){
            float flow=(0.28+0.72*aSeed.w)*uFlowPhase;
            float packet=.5+.5*sin(uPacketPhase-pos.z*.035+aSeed.x*6.283);
            float audioK=uAudioMotion*(.22+.78*packet);
            pos.x+=sin(flow*.72+aSeed.z*11.0)*(.28+.34*layerK+audioK*.42);
            pos.y+=cos(flow*.54+aSeed.x*13.0)*(.18+.22*layerK+audioK*.28);
            pos.z+=audioK*(.45+2.1*aSeed.w);
          }
          float bloomScene=1.0-smoothstep(.38,.82,abs(uScene-2.0));
          if(bloomScene>0.0){float pulseA=uAudioBass*bloomScene*(.018+.035*aSeed.w);pos.xy*=1.0+pulseA;pos.xy=rot(pos.xy,uAudioMotion*bloomScene*(aSeed.y-.5)*.035);}
          pos.z+=uAudioImpact*(aLayer>1.5?4.2:(aLayer>.5?1.15:.28))*(.35+.65*aSeed.w);
          float S=uStrength*layerK;
          if(uType<.5){
            float ang=env*S*(.36+aSeed.x*1.28)*(1.0+.0018*abs(pos.z));pos.xy=rot(pos.xy,ang);
            pos.xy*=1.0+env*S*(.08+aSeed.z*.18);pos.z+=env*S*(8.0+aSeed.w*18.0);
          }else if(uType<1.5){
            float dir=sign(aSeed.x-.5);pos.y+=dir*env*S*(4.5+30.0*pow(aSeed.y,2.0));
            pos.x+=sin(aSeed.z*28.0+p*7.0)*env*S*3.1;pos.z+=cos(aSeed.w*16.0+p*4.0)*env*S*6.0;
          }else if(uType<2.5){
            float fly=0.55+clamp(uFlyby,0.0,1.3)*.78;
            float k=1.0+env*S*(.34+aSeed.x*.82)*fly;pos.xy*=k;pos.z+=env*S*(18.0+62.0*aSeed.y)*fly;
            vec2 d=normalize(pos.xy+vec2(.001));pos.xy+=d*env*S*(1.5+6.5*aSeed.z)*fly;
          }else{
            float pinch=1.0-env*S*(.38+.26*aSeed.x);pos.xy*=max(.12,pinch);pos.xy=rot(pos.xy,env*S*(aSeed.y-.5)*1.65);pos.z+=env*S*(9.0+25.0*aSeed.z);
          }
          vec4 mv=modelViewMatrix*vec4(pos,1.0);gl_Position=projectionMatrix*mv;
          float perspective=clamp(130.0/max(16.0,-mv.z),.28,4.2);
          float layerSize=aLayer<.5?.72:(aLayer<1.5?1.0:1.34*uNearStrength);
          float heroBoost=1.0+aHero*uHeroStrength*(.36+.42*uEnergy);
          float energyBoost=1.0+uEnergy*(.18+.42*aSeed.w)*(aLayer>.5?1.0:.35);
          float flareClass=smoothstep(.84,.98,aBright)*smoothstep(.86,.985,aSeed.w);
          float flarePulse=flareClass*(1.0+uEnergy*.72+uAudioImpact*.46);
          gl_PointSize=clamp(aSize*uPointScale*perspective*layerSize*heroBoost*energyBoost*mix(.72,1.0,visibility)*(1.0+flarePulse*1.35),1.05,24.0)*uPointPixelScale;
          vAlpha=clamp(.16+aBright*.84+aHero*.46+(aLayer>1.5?.07:0.0),0.0,1.0);
          vSmallStar=1.0-smoothstep(.82,1.72,aSize);
          vFlare=flareClass*(.72+uEnergy*.62+uAudioImpact*.44);
          vBright=aBright;vSeed=aSeed.z;vDensitySeed=fract(sin(dot(aSeed.xy,vec2(127.1,311.7)))*43758.5453);vHero=aHero*uHeroStrength;vEnergy=uEnergy;vLayer=aLayer;vVisibility=visibility;
        }`,fragmentShader:`
        precision highp float;
        uniform float uTime;uniform float uBrightness;uniform float uSceneDensity;uniform float uColorCoolShift;uniform float uColorWarmShift;uniform float uColorRoseShift;uniform float uHueShift;uniform float uColorSpread;uniform float uAudioBrightness;uniform float uAudioPercussive;uniform float uAudioVariation;uniform float uAudioDownbeat;
        uniform vec3 uColorA;uniform vec3 uColorB;uniform vec3 uColorC;uniform vec3 uColorD;
        varying float vAlpha;varying float vBright;varying float vSeed;varying float vDensitySeed;varying float vPathPhase;varying float vHero;varying float vEnergy;varying float vLayer;varying float vVisibility;varying float vColorRole;varying float vSmallStar;varying float vFlare;
        vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y),e=1.e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
        vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(0.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
        void main(){
          vec2 q=gl_PointCoord-.5;
          float r=length(q);

          // Bloom-safe circular sprite. Never allow the square point quad to contribute.
          if(r>=.5)discard;
          float edgeMask=1.0-smoothstep(.42,.5,r);

          float core=1.0-smoothstep(0.0,.155,r);
          float haloStrength=.30+.20*clamp(vBright,0.0,1.0);
          float halo=(1.0-smoothstep(.055,.49,r))*haloStrength;
          float spikeX=exp(-abs(q.y)*62.0)*(1.0-smoothstep(.06,.48,abs(q.x)));
          float spikeY=exp(-abs(q.x)*62.0)*(1.0-smoothstep(.06,.48,abs(q.y)));
          float cross=(spikeX+spikeY)*vFlare*.72;
          float densityKeep=smoothstep(1.0-clamp(uSceneDensity,0.0,1.0)-.10,1.0-clamp(uSceneDensity,0.0,1.0)+.10,vDensitySeed);
          float alpha=(core+halo+cross)*vAlpha*vVisibility*edgeMask*densityKeep;
          if(alpha<.012)discard;
          // Population colour is spatially authored per galaxy. Seed only adds
          // small temperature variation inside a population, never a random hue.
          float youngW=1.0-smoothstep(.28,.52,vColorRole);
          float oldW=smoothstep(.52,.73,vColorRole)*(1.0-smoothstep(.80,.91,vColorRole));
          float hiiW=smoothstep(.80,.94,vColorRole);
          vec3 young=mix(uColorA,uColorB,clamp(.08+vBright*.30+vSeed*.10+vColorRole*.92,0.0,1.0));
          vec3 c=young;
          c=mix(c,uColorD,oldW);
          c=mix(c,uColorC,hiiW);
          c=mix(c,uColorB,clamp(1.0-youngW-oldW-hiiW,0.0,1.0)*.42);
          float colorPacket=.5+.5*sin(vPathPhase*18.0-uTime*(.42+uAudioVariation*1.8));
          float streamPhase=abs(fract(vPathPhase-uTime*.22+.5)-.5)*2.0;
          float downbeatWave=exp(-streamPhase*streamPhase*28.0)*uAudioDownbeat;
          c=mix(c,vec3(.08,.88,1.08),uAudioBrightness*youngW*colorPacket*.42);
          c=mix(c,vec3(1.12,.34,.055),uAudioPercussive*oldW*(.20+.34*colorPacket));
          c=mix(c,vec3(1.08,.045,.62),uAudioVariation*hiiW*colorPacket*.48);
          // Small stars carry a restrained stellar-temperature mixture. The
          // broad population remains blue-white, with pale gold and a very
          // small orange tail; HII knots keep their authored red identity.
          float spectral=fract(vSeed*2.173+vColorRole*.731);
          vec3 smallSpectral=mix(uColorA,uColorB,smoothstep(.08,.57,spectral));
          smallSpectral=mix(smallSpectral,mix(uColorB,uColorD,.54),smoothstep(.66,.86,spectral));
          smallSpectral=mix(smallSpectral,uColorD,smoothstep(.92,.985,spectral)*.68);
          // Preserve the galaxy-authored population map. Spectral variation is
          // texture inside a region, not a replacement for that region.
          float smallPopulation=vSmallStar*(1.0-hiiW)*(.15+.10*youngW);
          c=mix(c,smallSpectral,smallPopulation);
          // Musical Color Director: palette weights, not direct FFT->RGB.
          c=mix(c,c*vec3(.68,.92,1.30),clamp(uColorCoolShift,0.0,1.0)*(.08+.34*youngW));
          c=mix(c,c*vec3(1.28,.94,.62),clamp(uColorWarmShift,0.0,1.0)*(.035+.365*oldW));
          c=mix(c,c*vec3(1.18,.72,.98),clamp(uColorRoseShift,0.0,1.0)*(.045+.255*hiiW));
          vec3 hsv=rgb2hsv(max(c,vec3(0.)));
          hsv.x=fract(hsv.x+uHueShift+(vSeed-.5)*uColorSpread*.16);
          hsv.y=clamp(hsv.y*(1.+uColorSpread*.55),.08,1.);
          c=hsv2rgb(hsv);
          // Distributed stellar emission:
          // dim stars stay crisp, medium stars gain a compact glow,
          // bright stars cross decisively into HDR, Hero remains the strongest class.
          float b=clamp(vBright,0.0,1.0);
          float stellarEmission=.72 + b*1.18;
          float mediumHDR=smoothstep(.32,.78,b)*.92;
          float brightHDR=pow(b,3.05)*1.82;

          // Emissive envelope increases the *area* entering bloom,
          // without increasing the physical point size.
          float emissiveEnvelope=(1.0-smoothstep(.06,.46,r))*smoothstep(.28,.92,b)*.58;
          float coreHDR=core*(.24+.68*b);

          float populationChroma=max(oldW,hiiW);
          float chromaProtectedEmission=mix(1.0,.68,populationChroma);
          c*=uBrightness*(stellarEmission+mediumHDR+brightHDR+coreHDR+emissiveEnvelope+vHero*.06+cross*.72)*(1.0+downbeatWave*.46)*chromaProtectedEmission;
          c*=edgeMask;
          gl_FragColor=vec4(c,alpha);
        }`}),F=new i(t,R),F.frustumCulled=!1,A.add(F)}function Zt(){for(let e=0;e<C;e++)dt[e*2]=e*.61803398875%1,dt[e*2+1]=(e*.41421356237+.17)%1;for(let e=0;e<w;e++)gt[e*2]=e*.754877666%1,gt[e*2+1]=(e*.569840291+.31)%1;for(let e=0;e<18;e++)Dt[e*2]=(e*.38196601125+.13)%1,Dt[e*2+1]=(e*.70710678118+.41)%1,At[e]=.86+e%5*.12+(e%7==0?.34:0);for(let e=0;e<4;e++)for(let t=0;t<C;t++){let n=t*3,r=dt[t*2],i=dt[t*2+1],a=0,o=0,s=0,c=1;if(e===0){if(r<.54){let e=(i*2-1)*1.42;a=-78+e*82+Z()*20,o=18+e*31+Math.sin(e*2.2)*18+Z()*13,s=-X(260,520),c=.3+.5*r}else{a=X(-175,175),o=X(-100,100),s=-X(350,650);let e=Math.exp(-((a-45)*(a-45)*55e-5+(o+5)*(o+5)*.0015));c=(.12+.22*i)*(1-.7*e)}}else if(e===1){let e=(r*2-1)*1.55,t=-7+e*18+Math.sin(e*1.55+.4)*11;a=e*170+Z()*18,o=t+Z()*(12+26*i),s=-X(190,500);let n=Math.exp(-(((o-t)/7.2)**2));c=(.46+.48*i)*(1-.58*n)}else if(e===2){let e=r<.5?-1:1,n=(i*2-1)*1.35;a=e*(46+34*(1-Math.abs(n))+Math.abs(Z())*24),o=n*120+Z()*8,s=-X(170,520),t%5==0?(a=X(-160,160),o=X(-100,100),s=-X(360,680),c=.16+.2*r):c=.34+.48*r}else if(r<.64){let e=.08+i*1.46,t=250+Z()*24;a=-182+Math.cos(e)*t*1.1+Z()*8,o=-145+Math.sin(e)*t*.82+Z()*7,s=-X(220,520),c=.34+.48*r}else a=X(-180,180),o=X(-105,105),s=-X(390,720),c=.1+.18*i;yt[e][n]=a,yt[e][n+1]=o,yt[e][n+2]=s,bt[e][t]=Q(c)}for(let e=0;e<4;e++)for(let t=0;t<w;t++){let n=t*3,r=gt[t*2],i=gt[t*2+1],a=0,o=0,s=0,c=1;if(e===0){let e=(r*2-1)*1.25;a=-92+e*92+Z()*25,o=10+e*28+Math.sin(e*2)*20+Z()*21,s=-X(150,370),c=.34+.45*i}else if(e===1){let e=(r*2-1)*1.45;a=e*168+Z()*24,o=-6+e*17+Math.sin(e*1.4)*12+Z()*(20+26*i),s=-X(105,330),c=.48+.42*i}else if(e===2)a=(r<.5?-1:1)*(52+Math.abs(Z())*(18+20*i)),o=(i*2-1)*116+Z()*12,s=-X(95,300),c=.42+.45*i;else{let e=.05+i*1.48,t=250+Z()*33;a=-182+Math.cos(e)*t*1.1+Z()*10,o=-145+Math.sin(e)*t*.82+Z()*9,s=-X(120,360),c=.32+.4*r}xt[e][n]=a,xt[e][n+1]=o,xt[e][n+2]=s,St[e][t]=Q(c)}let e=[[[-82,37,-115],[68,28,-150],[-22,-25,-92],[118,-18,-210],[-128,-46,-165],[22,61,-245],[93,67,-320],[-45,74,-285],[142,15,-360],[-104,8,-265],[35,-57,-205],[-8,18,-330],[78,-72,-290],[-148,63,-390],[126,78,-430],[-64,-72,-350],[12,-83,-430],[154,-54,-470]],[[-105,25,-120],[-68,-18,-105],[-20,16,-150],[32,-10,-118],[73,31,-155],[112,-27,-190],[145,14,-255],[-136,-45,-235],[-92,55,-280],[-44,-58,-210],[4,44,-240],[52,-48,-230],[96,62,-320],[132,-66,-360],[-8,-72,-290],[28,76,-350],[-158,35,-420],[158,49,-460]],[[-73,52,-110],[72,46,-118],[-61,-25,-95],[66,-18,-104],[-88,-62,-160],[91,-58,-175],[-49,79,-205],[54,83,-220],[-118,10,-250],[121,4,-270],[-34,18,-340],[29,7,-380],[-136,68,-390],[139,72,-420],[-102,-82,-340],[106,-84,-360],[-15,-74,-440],[18,68,-470]],[[-112,-18,-135],[-72,42,-165],[-28,67,-210],[18,76,-245],[61,69,-280],[102,48,-320],[132,16,-350],[145,-34,-390],[92,-66,-285],[42,-78,-230],[-8,-72,-200],[-53,-55,-185],[78,8,-460],[120,72,-510],[-132,58,-480],[28,27,-390],[-86,4,-340],[152,58,-570]]];for(let t=0;t<4;t++)for(let n=0;n<18;n++){let r=n*3,i=e[t][n];Ct[t][r]=i[0],Ct[t][r+1]=i[1],Ct[t][r+2]=i[2],wt[t][n]=n<8?.88:n<13?.58:.34}}function Qt(e,t){lt.set(yt[e]),ut.set(yt[t]),ft.set(bt[e]),pt.set(bt[t]),mt.set(xt[e]),ht.set(xt[t]),_t.set(St[e]),vt.set(St[t]),Tt.set(Ct[e]),Et.set(Ct[t]),Ot.set(wt[e]),kt.set(wt[t]),me&&(me.geometry.getAttribute(`aFrom`).needsUpdate=!0,me.geometry.getAttribute(`aTo`).needsUpdate=!0,me.geometry.getAttribute(`aFromVis`).needsUpdate=!0,me.geometry.getAttribute(`aToVis`).needsUpdate=!0),he&&(he.geometry.getAttribute(`aFrom`).needsUpdate=!0,he.geometry.getAttribute(`aTo`).needsUpdate=!0,he.geometry.getAttribute(`aFromVis`).needsUpdate=!0,he.geometry.getAttribute(`aToVis`).needsUpdate=!0),ge&&(ge.geometry.getAttribute(`aFrom`).needsUpdate=!0,ge.geometry.getAttribute(`aTo`).needsUpdate=!0,ge.geometry.getAttribute(`aFromVis`).needsUpdate=!0,ge.geometry.getAttribute(`aToVis`).needsUpdate=!0)}function $t(){let t=new e;t.setAttribute(`position`,new p(new Float32Array(C*3),3)),t.setAttribute(`aFrom`,new p(lt,3)),t.setAttribute(`aTo`,new p(ut,3)),t.setAttribute(`aSeed`,new p(dt,2)),t.setAttribute(`aFromVis`,new p(ft,1)),t.setAttribute(`aToVis`,new p(pt,1)),I=new s({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,uniforms:{uProgress:{value:0},uTime:{value:0},uStrength:{value:.92},uPointPixelScale:D,uTwinklePhase:{value:0},uHigh:{value:0},uCoolShift:{value:0},uWarmPresence:{value:.55},uAccentPresence:{value:.12},uColorA:{value:new r(`#8aa9ff`)},uColorB:{value:new r(`#f4f8ff`)},uColorWarm:{value:new r(`#f2bf72`)},uColorAccent:{value:new r(`#d85b68`)}},vertexShader:`
        precision highp float;
        attribute vec3 aFrom;attribute vec3 aTo;attribute vec2 aSeed;attribute float aFromVis;attribute float aToVis;
        uniform float uProgress;uniform float uTime;uniform float uHigh;uniform float uTwinklePhase;uniform float uPointPixelScale;
        varying float vVis;varying float vSeed;varying float vTwinkle;varying float vRegion;
        float ease(float x){return x*x*(3.0-2.0*x);}
        void main(){
          float p=ease(clamp(uProgress,0.0,1.0));vec3 pos=mix(aFrom,aTo,p);
          pos.x+=sin(uTime*.035+aSeed.x*18.0)*.16;pos.y+=cos(uTime*.029+aSeed.y*17.0)*.11;
          vec4 mv=modelViewMatrix*vec4(pos,1.0);gl_Position=projectionMatrix*mv;
          float persp=clamp(150.0/max(34.0,-mv.z),.24,2.0);
          float tw=.76+.24*sin(uTwinklePhase+aSeed.x*31.0+aSeed.y*19.0);
          gl_PointSize=clamp((.62+1.02*aSeed.x)*persp*(1.0+uHigh*.15*aSeed.y),.9,2.1)*uPointPixelScale;
          // Low-frequency waves create coherent temperature neighbourhoods;
          // the seed only varies stars inside each neighbourhood.
          // Use projected composition axes only. Random depth previously broke
          // one visible colour neighbourhood into unrelated screen-space dots.
          float regionA=.5+.5*sin(pos.x*.043+pos.y*.071);
          float regionB=.5+.5*sin(pos.x*.019-pos.y*.037+1.8);
          vRegion=regionA*(.72+.28*regionB);
          vVis=mix(aFromVis,aToVis,p);vSeed=aSeed.x;vTwinkle=tw;
        }`,fragmentShader:`
        precision highp float;uniform float uStrength;uniform float uCoolShift;uniform float uWarmPresence;uniform float uAccentPresence;uniform vec3 uColorA;uniform vec3 uColorB;uniform vec3 uColorWarm;uniform vec3 uColorAccent;
        varying float vVis;varying float vSeed;varying float vTwinkle;varying float vRegion;
        void main(){
          vec2 q=gl_PointCoord-.5;
          float r=length(q);
          if(r>=.5)discard;
          float edgeMask=1.0-smoothstep(.40,.5,r);
          float shape=(1.0-smoothstep(.04,.48,r))*edgeMask;
          float a=shape*vVis*uStrength*vTwinkle;
          if(a<.012)discard;

          vec3 c=mix(uColorA,uColorB,.18+.76*vSeed);
          float warmW=smoothstep(.60,.80,vRegion)*(1.0-smoothstep(.925,.98,vRegion))*uWarmPresence;
          float accentW=smoothstep(.965,.997,vRegion)*(.12+.14*vSeed)*uAccentPresence;
          c=mix(c,mix(uColorB,uColorWarm,.84),warmW*.82);
          c=mix(c,uColorAccent,accentW);
          c=mix(c,c*vec3(.70,.94,1.30),clamp(uCoolShift,0.0,1.0)*.28*(1.0-warmW*.72-accentW));

          // Bloom energy distribution:
          // most micro-stars stay sub-HDR; only the brightest tail gets a tiny emissive lift.
          float brightTail=pow(clamp(vSeed,0.0,1.0),7.0);
          float microEmission=.62 + brightTail*1.42;
          float coreLift=1.0 + brightTail*shape*.55;

          c*=microEmission*coreLift*edgeMask;
          gl_FragColor=vec4(c,a*(.68+.16*brightTail));
        }`}),me=new i(t,I),me.frustumCulled=!1,me.renderOrder=-2,A.add(me)}function en(){let t=new e;t.setAttribute(`position`,new p(new Float32Array(w*3),3)),t.setAttribute(`aFrom`,new p(mt,3)),t.setAttribute(`aTo`,new p(ht,3)),t.setAttribute(`aSeed`,new p(gt,2)),t.setAttribute(`aFromVis`,new p(_t,1)),t.setAttribute(`aToVis`,new p(vt,1)),ye=new s({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,uniforms:{uProgress:{value:0},uFlowPhase:{value:0},uStrength:{value:.52},uPointPixelScale:D,uMid:{value:0},uBass:{value:0},uColorA:{value:new r(`#536fbd`)},uColorB:{value:new r(`#9c6cb8`)}},vertexShader:`
        precision highp float;
        attribute vec3 aFrom,aTo;attribute vec2 aSeed;attribute float aFromVis,aToVis;
        uniform float uProgress,uFlowPhase,uMid,uBass,uPointPixelScale;varying float vVis;varying float vSeed;
        float ease(float x){return x*x*(3.0-2.0*x);}
        void main(){
          float p=ease(clamp(uProgress,0.,1.));vec3 pos=mix(aFrom,aTo,p);
          pos.x+=sin(uFlowPhase*.13+aSeed.x*17.+pos.z*.005)*(.45+1.05*aSeed.y+2.4*uMid);
          pos.y+=cos(uFlowPhase*.11+aSeed.y*13.+pos.x*.004)*(.32+.72*aSeed.x+1.8*uMid);
          pos.xy*=1.0+uBass*.016;
          vec4 mv=modelViewMatrix*vec4(pos,1.);gl_Position=projectionMatrix*mv;
          float persp=clamp(145.0/max(28.0,-mv.z),.22,2.4);
          gl_PointSize=clamp((.52+1.25*aSeed.x)*persp,.38,2.15)*uPointPixelScale;
          vVis=mix(aFromVis,aToVis,p);vSeed=aSeed.y;
        }`,fragmentShader:`
        precision highp float;uniform float uStrength;uniform vec3 uColorA,uColorB;varying float vVis,vSeed;
        void main(){
          vec2 q=gl_PointCoord-.5;
          float r=length(q);
          if(r>=.5)discard;
          float edgeMask=1.0-smoothstep(.39,.5,r);
          float a=(1.0-smoothstep(.10,.47,r))*edgeMask*vVis*uStrength*(.11+.15*vSeed);
          if(a<.006)discard;
          vec3 c=mix(uColorA,uColorB,vSeed)*(.27+.24*vSeed);
          // Dust is structural material, not a luminous emitter.
          c*=edgeMask;
          gl_FragColor=vec4(c,a*.88);
        }`}),he=new i(t,ye),he.frustumCulled=!1,he.renderOrder=-1,A.add(he)}function tn(){let t=new e;t.setAttribute(`position`,new p(new Float32Array(54),3)),t.setAttribute(`aFrom`,new p(Tt,3)),t.setAttribute(`aTo`,new p(Et,3)),t.setAttribute(`aSeed`,new p(Dt,2)),t.setAttribute(`aSize`,new p(At,1)),t.setAttribute(`aFromVis`,new p(Ot,1)),t.setAttribute(`aToVis`,new p(kt,1)),be=new s({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,uniforms:{uProgress:{value:0},uStrength:{value:1.08},uPointPixelScale:D,uImpact:{value:0},uClimax:{value:0},uHeroWarmShift:{value:0},uHeroRoseShift:{value:0},uColorCool:{value:new r(`#d9e9ff`)},uColorWarm:{value:new r(`#ffd49a`)}},vertexShader:`
        precision highp float;
        attribute vec3 aFrom,aTo;attribute vec2 aSeed;attribute float aSize,aFromVis,aToVis;
        uniform float uProgress,uImpact,uClimax,uPointPixelScale;
        varying float vVis,vSeed,vBurst,vSize;
        float ease(float x){return x*x*(3.0-2.0*x);}
        void main(){
          float p=ease(clamp(uProgress,0.,1.));vec3 pos=mix(aFrom,aTo,p);
          vec4 mv=modelViewMatrix*vec4(pos,1.);gl_Position=projectionMatrix*mv;
          float persp=clamp(205.0/max(20.0,-mv.z),.32,5.4);
          float event=uImpact*(.55+.75*aSeed.x)+uClimax*(.18+.36*aSeed.y);
          gl_PointSize=clamp((8.0+aSize*6.5)*persp*(1.+event*.16),6.0,42.0)*uPointPixelScale;
          vVis=mix(aFromVis,aToVis,p);vSeed=aSeed.x;vBurst=event;vSize=aSize;
        }`,fragmentShader:`
        precision highp float;
        uniform float uStrength;uniform float uHeroWarmShift,uHeroRoseShift;uniform vec3 uColorCool,uColorWarm;
        varying float vVis,vSeed,vBurst,vSize;
        void main(){
          vec2 q=gl_PointCoord-.5;
          float r=length(q);
          if(r>=.5)discard;

          // Softer internal edge + absolute outer clip prevents square HDR halos.
          float edgeMask=1.0-smoothstep(.43,.5,r);
          float core=exp(-r*r*220.0);
          float photosphere=exp(-r*r*62.0);
          float corona=(exp(-r*r*15.0)*.36+exp(-r*r*5.0)*.075)*edgeMask;
          float rare=step(.78,vSeed);
          float sx=exp(-abs(q.x)*78.0)*(1.0-smoothstep(.02,.48,abs(q.y)));
          float sy=exp(-abs(q.y)*78.0)*(1.0-smoothstep(.02,.48,abs(q.x)));
          float flare=(sx+sy)*rare*(.10+.11*vBurst)*edgeMask;
          float a=(core*1.55+photosphere*.84+corona+flare)*vVis*uStrength*edgeMask;
          if(a<.007)discard;
          vec3 chroma=mix(uColorCool,uColorWarm,smoothstep(.67,.98,vSeed));
          chroma=mix(chroma,chroma*vec3(1.30,.94,.60),clamp(uHeroWarmShift,0.0,1.0)*.48);
          chroma=mix(chroma,chroma*vec3(1.20,.58,.96),clamp(uHeroRoseShift,0.0,1.0)*.38);
          // Keep chroma in the photosphere; only the tiny core approaches white.
          vec3 c=mix(chroma,vec3(1.0),clamp(core*.88+photosphere*.20,0.,.86));
          // Real HDR hierarchy: only the stellar core/photosphere reaches high luminance.
          float hdrCore=1.10 + core*6.0 + photosphere*2.05 + vBurst*1.28;
          float coronaEnergy=1.02 + corona*1.42 + vBurst*.10;
          float envelopeMix=clamp(core*1.28+photosphere*.76+corona*.46,0.,1.0);
          c*=mix(coronaEnergy,hdrCore,envelopeMix);
          c*=(.92+.12*vSize)*edgeMask;
          gl_FragColor=vec4(c,a);
        }`}),ge=new i(t,be),ge.frustumCulled=!1,ge.renderOrder=25,A.add(ge)}function nn(){let e=new m(2,2);L=new s({transparent:!0,depthWrite:!1,depthTest:!1,...ne(!0),uniforms:{uTime:{value:0},uScene:{value:0},uStrength:{value:1},uBass:{value:0},uMacro:{value:0},uBeat:{value:0},uVariation:{value:0},uFilamentStrength:{value:1},uPaletteBlue:{value:0},uPaletteRose:{value:0},uPaletteCyan:{value:0},uPaletteGold:{value:0},uHueShift:{value:0},uColorSpread:{value:.03},uResolution:{value:le}},vertexShader:`void main(){gl_Position=vec4(position,1.0);}`,fragmentShader:`
        precision highp float;
        uniform float uTime,uScene,uStrength,uBass,uMacro,uBeat,uVariation,uFilamentStrength;
        uniform float uPaletteBlue,uPaletteRose,uPaletteCyan,uPaletteGold,uHueShift,uColorSpread;
        uniform vec2 uResolution;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
        float fbm(vec2 p){float v=0.,a=.52;for(int i=0;i<6;i++){v+=a*noise(p);p=p*2.01+vec2(1.73,-1.19);a*=.48;}return v;}
        float ridge(float x){return 1.-abs(2.*x-1.);}
        float sw(float x,float c){return 1.-smoothstep(.58,1.08,abs(x-c));}
        float ell(vec2 p,vec2 c,vec2 s,float k){vec2 d=(p-c)/s;return exp(-dot(d,d)*k);}
        vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y),e=1.e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
        vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(0.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
        void main(){
          vec2 q=gl_FragCoord.xy/max(uResolution,vec2(1.));
          q=(q-.5)*vec2(uResolution.x/max(uResolution.y,1.),1.);
          float t=uTime*.0035;
          float w0=sw(uScene,0.),w1=sw(uScene,1.),w2=sw(uScene,2.),w3=sw(uScene,3.);
          float weightSum=max(.0001,w0+w1+w2+w3);w0/=weightSum;w1/=weightSum;w2/=weightSum;w3/=weightSum;
          vec2 warp=vec2(fbm(q*1.02+vec2(t,1.7)),fbm(q*1.08+vec2(-2.6,-t)))-.5;
          vec2 p=q+warp*(.24+.075*uBass);
          float nL=fbm(p*1.58+vec2(t*.45,-t*.22));
          float nM=fbm(p*3.65-vec2(t*.15,t*.09));
          float nH=fbm(p*8.1+vec2(-t*.08,t*.13));
          float fil=pow(clamp(ridge(fbm(p*4.15+vec2(2.3,-1.4))),0.,1.),3.0);

          float river0=p.y-(.34*p.x+.08+.085*sin(p.x*2.25+.4));
          float s0=exp(-river0*river0*4.4)*(1.05-.28*smoothstep(-.55,1.15,p.x));
          float band=p.y-(.095*p.x-.03+.055*sin(p.x*1.85));
          float s1=exp(-band*band*2.55)*(.78+.28*ell(p,vec2(.16,.02),vec2(1.35,.52),.8));
          float left=ell(p,vec2(-.77,.02),vec2(.48,1.22),.92);
          float right=ell(p,vec2(.78,.04),vec2(.48,1.24),.92);
          float centralCut=1.-.86*ell(p,vec2(0.,.0),vec2(.34,1.02),1.25);
          float s2=(left+right)*centralCut;
          vec2 ec=p-vec2(-1.13,-.84);float er=length(ec*vec2(.86,1.10));
          float s3=exp(-pow(er-1.10,2.0)*5.8)+.25*ell(p,vec2(.86,.32),vec2(.48,.34),1.5);

          float shape=w0*s0+w1*s1+w2*s2+w3*s3;
          float body=shape*smoothstep(.23,.70,nL+.20*nM);
          float filament=shape*fil*(.42+.58*nM)*uFilamentStrength;
          float emission=shape*pow(max(0.,nM-.57),2.2)*2.8*(.45+.55*nH);
          float density=(body*.42+filament*.72+emission*.48)*uStrength*(.82+.28*uMacro+.18*uBass);

          // Real-galaxy colour roles: blue scattered light / young stars,
          // brown-orange obscuring dust, pink-red ionised hydrogen and a warm
          // old stellar glow. Their spatial masks differ by chapter.
          vec3 youngBlue=vec3(.018,.075,.28);
          vec3 coldCyan=vec3(.018,.20,.29);
          vec3 dustBrown=vec3(.22,.075,.018);
          vec3 oldGold=vec3(.34,.19,.045);
          vec3 hiiRed=vec3(.48,.025,.075);
          float dustMask=shape*smoothstep(.38,.72,nL)*(1.-smoothstep(.58,.84,nH));
          float hiiKnots=shape*pow(smoothstep(.54,.84,nH),2.2)*(.38+.62*fil);
          float oldGlow=shape*smoothstep(.42,.72,nL)*(1.-smoothstep(.48,.78,nM));
          vec3 c=mix(youngBlue,coldCyan,nM*.54);
          // Scene 0 carries a warm dust bank; scene 1 is a balanced spiral
          // passage; scene 2 is a red-orange starburst; scene 3 is a cold rim.
          c=mix(c,dustBrown,dustMask*(.46*w0+.30*w1+.68*w2+.12*w3));
          c=mix(c,oldGold,oldGlow*(.38*w0+.46*w1+.32*w2+.12*w3));
          c=mix(c,hiiRed,hiiKnots*(.30*w0+.58*w1+.94*w2+.18*w3));

          // Musical palette weights: keep the nebula coherent, but let its dominant
          // temperature evolve with the music.
          float blueZone=clamp((.30+.70*nM)*uPaletteBlue,0.0,1.0);
          float roseZone=clamp((.22+.78*fil)*uPaletteRose+uVariation*fil*.38,0.0,1.0);
          float cyanZone=clamp((.28+.72*nH)*uPaletteCyan,0.0,1.0);
          float goldZone=clamp((.24+.76*nL)*uPaletteGold+uBeat*oldGlow*.46,0.0,1.0);
          c=mix(c,c*vec3(.48,.88,1.62),blueZone*.62);
          c=mix(c,vec3(.62,.018,.34),roseZone*.68);
          c=mix(c,vec3(.012,.48,.60),cyanZone*.58);
          c=mix(c,vec3(.72,.30,.025),goldZone*.55);
          vec3 gasHSV=rgb2hsv(max(c,vec3(0.)));
          float spatialHue=(nL-.5)*uColorSpread*.16+(nM-.5)*uColorSpread*.09;
          gasHSV.x=fract(gasHSV.x+uHueShift+spatialHue);
          gasHSV.y=clamp(gasHSV.y*(1.+uColorSpread*.45),.10,1.);
          c=hsv2rgb(gasHSV);

          // Gas body stays sub-HDR; only compact emission ridges bloom.
          // Keep the broad body below bloom, but make coloured filaments
          // readable against black instead of disappearing behind star points.
          vec3 gasColor=c*density*(1.05+filament*.28);
          float emissionMask=clamp(emission*.60*uStrength,0.0,1.0);
          vec3 emissionColor=youngBlue*2.2;
          emissionColor=mix(emissionColor,vec3(1.10,.055,.12),clamp(hiiKnots*(.35*w0+.62*w1+1.0*w2+.18*w3),0.,1.));
          emissionColor=mix(emissionColor,vec3(1.06,.48,.08),clamp(oldGlow*(.45*w0+.55*w1+.36*w2+.12*w3),0.,1.));
          emissionColor=mix(emissionColor,vec3(.08,.78,1.08),clamp(uPaletteCyan,0.0,1.0)*.34);
          emissionColor=mix(emissionColor,vec3(1.08,.52,.12),clamp(uPaletteGold,0.0,1.0)*.34);
          emissionColor=mix(emissionColor,vec3(1.00,.12,.68),clamp(uPaletteRose,0.0,1.0)*.32);
          float musicalEmission=1.0+uBeat*.72+uVariation*.38+uBass*.24;
          vec3 hdrEmission=emissionColor*emissionMask*(1.08+2.45*emissionMask)*(0.72+0.28*uMacro)*musicalEmission;

          float alpha=clamp(density*.38,0.,.20);
          if(alpha<.003 && emissionMask<.012)discard;
          gl_FragColor=vec4(gasColor+hdrEmission, max(alpha,emissionMask*.16));
        }`}),_e=new d(e,L),_e.frustumCulled=!1,_e.renderOrder=-6,A.add(_e)}function rn(){let e=new m(2,2);xe=new s({transparent:!0,depthWrite:!1,depthTest:!1,blending:1,uniforms:{uTime:{value:0},uScene:{value:0},uStrength:{value:.46},uMid:{value:0},uResolution:{value:le}},vertexShader:`void main(){gl_Position=vec4(position,1.0);}`,fragmentShader:`
        precision highp float;
        uniform float uTime,uScene,uStrength,uMid;uniform vec2 uResolution;
        float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
        float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.04+vec2(1.3,-1.7);a*=.46;}return v;}
        float sw(float x,float c){return 1.-smoothstep(.58,1.08,abs(x-c));}
        void main(){
          vec2 q=gl_FragCoord.xy/max(uResolution,vec2(1.));q=(q-.5)*vec2(uResolution.x/max(uResolution.y,1.),1.);
          float w0=sw(uScene,0.),w1=sw(uScene,1.),w2=sw(uScene,2.),w3=sw(uScene,3.);
          float weightSum=max(.0001,w0+w1+w2+w3);w0/=weightSum;w1/=weightSum;w2/=weightSum;w3/=weightSum;
          float n=fbm(q*3.0+vec2(uTime*.0025*uMid,-uTime*.0018));
          float n2=fbm(q*6.4-vec2(uTime*.0012,0.0));
          float line0=q.y-(.23*q.x+.12+.05*sin(q.x*2.3));
          float lane0=exp(-line0*line0*14.0)*smoothstep(.30,.76,n);
          float line1=q.y-(.10*q.x-.03+.04*sin(q.x*2.0));
          float lane1=exp(-line1*line1*18.0)*(.48+.52*smoothstep(.28,.70,n));
          float lane2=exp(-q.x*q.x*9.0)*(1.-smoothstep(.18,.94,abs(q.y)))*smoothstep(.24,.68,n+.15*n2);
          vec2 c=q-vec2(-1.13,-.84);float rr=length(c*vec2(.86,1.10));
          float lane3=exp(-pow(rr-1.10,2.0)*26.0)*smoothstep(.30,.72,n);
          float lane=w0*lane0+w1*lane1+w2*lane2+w3*lane3;
          float a=lane*uStrength*(.48+.52*n2);
          if(a<.008)discard;
          gl_FragColor=vec4(vec3(.0015,.002,.006),clamp(a,0.,.58));
        }`}),ve=new d(e,xe),ve.frustumCulled=!1,ve.renderOrder=-5,A.add(ve)}function an(){Zt(),Qt(z,B),nn(),$t(),en(),rn(),tn(),F&&(F.renderOrder=4)}function on(){let n=new e,i=new p(Nt,3);i.setUsage(t),n.setAttribute(`position`,i);let a=new p(It,1);a.setUsage(t),n.setAttribute(`aEnergy`,a);let o=new p(Lt,1);o.setUsage(t),n.setAttribute(`aSide`,new p(Pt,1)),n.setAttribute(`aFade`,new p(Ft,1)),n.setAttribute(`aPhase`,o),n.setIndex(new p(Rt,1)),Se=new s({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,side:2,uniforms:{uOpacity:{value:0},uTime:{value:0},uHueShift:{value:0},uColorIntensity:{value:1},uBrightnessAudio:{value:0},uPercussive:{value:0},uVariation:{value:0},uDownbeat:{value:0},uColorA:{value:new r(`#86b8ff`)},uColorB:{value:new r(`#ffafd1`)}},vertexShader:`precision highp float;attribute float aSide;attribute float aFade;attribute float aEnergy;attribute float aPhase;varying float vSide;varying float vFade;varying float vEnergy;varying float vPhase;void main(){vSide=aSide;vFade=aFade;vEnergy=aEnergy;vPhase=aPhase;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`
        precision highp float;
        uniform float uOpacity,uTime,uHueShift,uColorIntensity,uBrightnessAudio,uPercussive,uVariation,uDownbeat;
        uniform vec3 uColorA,uColorB;
        varying float vSide,vFade,vEnergy,vPhase;
        vec3 rgb2hsl(vec3 c){float mx=max(max(c.r,c.g),c.b),mn=min(min(c.r,c.g),c.b),d=mx-mn;float h=0.0,l=(mx+mn)*.5,s=d/(1.0-abs(2.0*l-1.0)+1e-5);if(d>1e-5){if(mx==c.r)h=mod((c.g-c.b)/d,6.0);else if(mx==c.g)h=(c.b-c.r)/d+2.0;else h=(c.r-c.g)/d+4.0;h=fract(h/6.0);}return vec3(h,s,l);}
        float hue2rgb(float p,float q,float t){t=fract(t);if(t<1.0/6.0)return p+(q-p)*6.0*t;if(t<.5)return q;if(t<2.0/3.0)return p+(q-p)*(2.0/3.0-t)*6.0;return p;}
        vec3 hsl2rgb(vec3 hsl){float q=hsl.z<.5?hsl.z*(1.0+hsl.y):hsl.z+hsl.y-hsl.z*hsl.y,p=2.0*hsl.z-q;return hsl.y<1e-5?vec3(hsl.z):vec3(hue2rgb(p,q,hsl.x+1.0/3.0),hue2rgb(p,q,hsl.x),hue2rgb(p,q,hsl.x-1.0/3.0));}
        void main(){
          float longitudinal=pow(clamp(vFade,0.0,1.0),1.12);
          float edge=.38+.62*pow(clamp(1.0-abs(vSide),0.0,1.0),.48);
          float core=pow(clamp(1.0-abs(vSide)*1.35,0.0,1.0),2.0);
          float e=clamp(vEnergy,0.0,1.0);
          float a=uOpacity*longitudinal*(edge*.76+core*.24)*e*(.44+.56*e);if(a<.009)discard;
          float movingPhase=fract(vPhase+vFade*.22-uTime*(.10+uVariation*.28));
          float packet=.5+.5*cos((movingPhase-.5)*6.2831853);
          float beatPacket=pow(packet,7.0);
          vec3 c=mix(uColorA,uColorB,smoothstep(.24,.90,e));
          vec3 hsl=rgb2hsl(max(c,vec3(0.0)));
          hsl.x=fract(hsl.x+uHueShift+(packet-.5)*uVariation*.22+(vPhase-.5)*.035);
          hsl.y=clamp(hsl.y*uColorIntensity+uBrightnessAudio*.12,0.0,1.0);
          hsl.z=mix(hsl.z,min(hsl.z*(1.18+uBrightnessAudio*.24),.78),clamp(uColorIntensity-1.0,0.0,1.0));
          c=hsl2rgb(hsl);
          c=mix(c,vec3(.05,.92,1.0),uBrightnessAudio*packet*.40);
          c=mix(c,vec3(1.0,.24,.035),uPercussive*beatPacket*.58);
          c=mix(c,vec3(1.0,.035,.68),uVariation*packet*.52);
          c=mix(c,vec3(1.0,.62,.10),uDownbeat*beatPacket*(.46+.32*vFade));
          c*=(.60+1.10*e+core*.30)*(1.0+uDownbeat*beatPacket*.34);
          gl_FragColor=vec4(c,a);
        }`}),fe=new d(n,Se),fe.frustumCulled=!1,A.add(fe)}function sn(){let e=new m(2,2),t=new s({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{uTime:{value:0},uStrength:{value:.34},uScene:{value:0},uTransition:{value:0},uResolution:{value:le}},vertexShader:`void main(){gl_Position=vec4(position,1.0);}`,fragmentShader:`
        precision highp float;
        uniform float uTime;uniform float uStrength;uniform float uScene;uniform float uTransition;uniform vec2 uResolution;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
        float sw(float x,float c){return 1.0-smoothstep(.62,1.18,abs(x-c));}
        void main(){
          vec2 q=gl_FragCoord.xy/max(uResolution,vec2(1.0));
          q=(q-.5)*vec2(uResolution.x/max(uResolution.y,1.0),1.0);
          float n=.58*noise(q*1.7+vec2(uTime*.005,-uTime*.003))+.42*noise(q*3.5-uTime*.002);

          float w0=sw(uScene,0.0),w1=sw(uScene,1.0),w2=sw(uScene,2.0),w3=sw(uScene,3.0);
          float weightSum=max(.0001,w0+w1+w2+w3);w0/=weightSum;w1/=weightSum;w2/=weightSum;w3/=weightSum;

          // Scene 0: diagonal wall entering from upper-left; preserve right-hand void.
          float riftLine=q.y-(.24*q.x+.15+.055*sin(q.x*2.4+uTime*.008));
          float voidWall=exp(-riftLine*riftLine*5.4);

          // Scene 1: a very broad galactic passage, not a narrow ribbon.
          float passageLine=q.y-(.11*q.x-.05+.07*sin(q.x*1.8+uTime*.010));
          float passage=exp(-passageLine*passageLine*3.0);

          // Scene 2: two gigantic side walls; central nave stays dark.
          float walls=exp(-pow(abs(q.x)-.56,2.0)*8.0)*(0.62+.38*exp(-q.y*q.y*.8));

          // Scene 3: only the edge of a huge off-screen galaxy.
          vec2 c=q-vec2(-1.10,-.80);
          float rr=length(c*vec2(.88,1.08));
          float rim=exp(-pow(rr-1.12,2.0)*18.0);

          float shape=.30*w0*voidWall+.34*w1*passage+.27*w2*walls+.27*w3*rim;
          float vign=1.0-smoothstep(.38,1.25,length(q));
          float veil=(.045+.105*n)*(.55+.45*vign)+shape;
          vec3 cold=vec3(.018,.045,.115);
          vec3 violet=vec3(.075,.025,.125);
          vec3 col=mix(cold,violet,.30+.45*n+w2*.10)*veil*uStrength;
          col*=.76+.24*uTransition;
          gl_FragColor=vec4(col,clamp(veil*uStrength*.40,0.0,.19));
        }`});pe=new d(e,t),pe.frustumCulled=!1,pe.renderOrder=-10,A.add(pe)}function cn(){M=new y(k),M.addPass(new _(A,j)),N=new te(new c(h(b.canvas).width,h(b.canvas).height),E.Bloom强度*.72,Math.max(.03,E.Bloom半径*.55),E.Bloom阈值),P=new te(new c(h(b.canvas).width,h(b.canvas).height),E.Bloom强度*.38,Math.min(.82,E.Bloom半径*.95+.22),Math.max(.03,E.Bloom阈值-.14)),T(N),T(P),M.addPass(N),M.addPass(P),de=new v,M.addPass(de)}function ln(){let e=Me||{},t=Q(W.macro),n=Q(W.dynamicLift),r=Q(Math.max(W.impact,e.kick||0)),i=Q(W.climax),a=Ie,o=e.bpmConfidence>=.5&&Number.isFinite(e.bpm)?e.bpm:0,s=o>0?Q((o-68)/112):.32,c=Q(t*.21+n*.2+r*.19+i*.18+U.variation*.12+a*.06+s*.04);G.duration=u.lerp(4.5,1.8,Ht(c));let l=Q(t*.16+n*.17+r*.28+i*.2+U.variation*.1+U.percussive*.06+a*.03);G.intensity=u.lerp(.78,1.38,Ht(l)),G.propagation=u.lerp(.9,1.18,Q(n*.4+i*.34+U.variation*.26)),G.trail=u.lerp(.82,1.48,Q(r*.46+i*.38+n*.16)),G.energy=u.lerp(.86,1.42,Q(r*.34+i*.46+t*.2)),G.hero=u.lerp(.9,1.28,Q(i*.58+r*.42)),G.bloom=u.lerp(.88,1.32,Q(i*.6+r*.4)),G.camera=u.lerp(.84,1.3,Q(r*.48+a*.3+i*.22)),G.flyby=u.lerp(.88,1.34,Q((e.kick||0)*.48+r*.34+i*.18))}function un(){V||(B=(z+1)%K.length,Ce=z%4,ln(),J.set(K[z]),ct.set(K[B]),tt.set(Qe[z]),nt.set(Qe[B]),rt.set($e[z]),it.set($e[B]),at.set(et[z]),ot.set(et[B]),Ut(),Qt(z,B),F.geometry.getAttribute(`aFrom`).needsUpdate=!0,F.geometry.getAttribute(`aTo`).needsUpdate=!0,F.geometry.getAttribute(`aFromVis`).needsUpdate=!0,F.geometry.getAttribute(`aToVis`).needsUpdate=!0,F.geometry.getAttribute(`aFromColorRole`).needsUpdate=!0,F.geometry.getAttribute(`aToColorRole`).needsUpdate=!0,F.geometry.getAttribute(`position`).needsUpdate=!0,we=H,Te=0,gn(),V=!0,b.modeLabel=ie[Ce])}function dn(){z=B,J.set(K[z]),ct.set(K[(z+1)%K.length]),tt.set(Qe[z]),nt.set(Qe[(z+1)%K.length]),rt.set($e[z]),it.set($e[(z+1)%K.length]),at.set(et[z]),ot.set(et[(z+1)%K.length]),Ut(),Qt(z,(z+1)%K.length),F.geometry.getAttribute(`aFrom`).needsUpdate=!0,F.geometry.getAttribute(`aTo`).needsUpdate=!0,F.geometry.getAttribute(`aFromVis`).needsUpdate=!0,F.geometry.getAttribute(`aToVis`).needsUpdate=!0,F.geometry.getAttribute(`aFromColorRole`).needsUpdate=!0,F.geometry.getAttribute(`aToColorRole`).needsUpdate=!0,F.geometry.getAttribute(`position`).needsUpdate=!0,R.uniforms.uProgress.value=0,R.uniforms.uTransitionActive.value=0,V=!1,b.sceneLabel=re[z],b.modeLabel=`静止星场`,Se.uniforms.uOpacity.value=0}function fn(e,t){let n=Q(e),r=Ht((n-.035)/.865),i=Wt(n,.03,.18,.68,.94),a=Wt(n,0,.16,.72,.98),o=Wt(n,.02,.2,.76,.96),s=Ht((n-.22)/.62),c=Wt(n,0,.18,.74,.96),l=Wt(n,0,.12,.64,.92);return t===2&&(r=Ht((n-.12)/.72),i=Wt(n,.08,.2,.58,.88),a=Wt(n,.16,.32,.67,.93),o=Wt(n,.43,.58,.8,.97),l=Wt(n,.04,.18,.52,.86)),t===3&&(r=Ht((n-.16)/.72),i=Wt(n,.24,.4,.65,.88),a=Wt(n,.3,.48,.72,.94),o=Wt(n,.6,.7,.86,.98),l=Wt(n,.1,.28,.62,.9)),V&&(i*=G.trail,a*=G.energy,o*=G.hero,c*=G.bloom,l*=G.camera),{morph:r,trail:i,energy:a,heroPulse:o,color:s,bloom:c,cameraPulse:l}}function pn(e,t,n,r){let i=e*3,a=e*4,o=q[a],s=q[a+1],c=q[a+2],l=q[a+3],d=R.uniforms,f=d.uWave.value,p=0;p=n===0?.45+J[i]*.003+J[i+1]*.0014:n===1?.47+J[i]*.0046-J[i+1]*.001:n===2?.44+(-J[i+2]-30)*.00135+Math.hypot(J[i],J[i+1])*.0018:.5+Math.hypot(J[i],J[i+1])*.0048,p+=(Ze[e]-.5)*.2*f;let m=u.lerp(.64,.33,u.clamp(f,0,1.4)),ee=Q((t-p+m)/Math.max(.08,m)),h=V?Ht(ee):0,g=Math.sin(Math.PI*h),_=J[i]+(ct[i]-J[i])*h,v=J[i+1]+(ct[i+1]-J[i+1])*h,y=J[i+2]+(ct[i+2]-J[i+2])*h,te=Xe[e],b=te<.5?.45:te<1.5?1:1.52*d.uNearStrength.value,S=d.uDriftPhase.value,C=d.uAudioMotion.value;_+=Math.sin(S*.52+o*17+y*.014)*(.14+(.14+3.2*C)*b),v+=Math.cos(S*.4+s*19+_*.018)*(.09+(.1+2.2*C)*b);let w=1+d.uAudioBass.value*(.012+.016*b);if(_*=w,v*=w,Math.abs(d.uScene.value-1)<.62){let e=(.28+.72*l)*d.uFlowPhase.value,t=.5+.5*Math.sin(d.uPacketPhase.value-y*.035+o*x),n=d.uAudioMotion.value*(.22+.78*t);_+=Math.sin(e*.72+c*11)*(.28+.34*b+n*.42),v+=Math.cos(e*.54+o*13)*(.18+.22*b+n*.28),y+=n*(.45+2.1*l)}let ne=1-Ht((Math.abs(d.uScene.value-2)-.38)/.44);if(ne>0){let e=d.uAudioBass.value*ne*(.018+.035*l),t=d.uAudioMotion.value*ne*(s-.5)*.035,n=Math.cos(t),r=Math.sin(t),i=_;_=(i*n+v*r)*(1+e),v=(-i*r+v*n)*(1+e)}y+=d.uAudioImpact.value*(te>1.5?4.2:te>.5?1.15:.28)*(.35+.65*l);let T=d.uStrength.value*b;if(n===0){let e=g*T*(.36+o*1.28)*(1+.0018*Math.abs(y)),t=Math.cos(e),n=Math.sin(e),r=_;_=r*t+v*n,v=-r*n+v*t;let i=1+g*T*(.08+c*.18);_*=i,v*=i,y+=g*T*(8+l*18)}else if(n===1){let e=Math.sign(o-.5);v+=e*g*T*(4.5+30*s*s),_+=Math.sin(c*28+h*7)*g*T*3.1,y+=Math.cos(l*16+h*4)*g*T*6}else if(n===2){let e=.55+u.clamp(d.uFlyby.value,0,1.3)*.78,t=1+g*T*(.34+o*.82)*e;_*=t,v*=t,y+=g*T*(18+62*s)*e;let n=_+.001,r=v+.001,i=Math.hypot(n,r)||1;_+=n/i*g*T*(1.5+6.5*c)*e,v+=r/i*g*T*(1.5+6.5*c)*e}else{let e=Math.max(.12,1-g*T*(.38+.26*o));_*=e,v*=e;let t=g*T*(s-.5)*1.65,n=Math.cos(t),r=Math.sin(t),i=_;_=i*n+v*r,v=-i*r+v*n,y+=g*T*(9+25*c)}r[0]=_,r[1]=v,r[2]=y}let $=[0,0,0],mn=new l,hn=new Uint8Array(360);function gn(){for(let e=0;e<360;e++){pn(jt[e],0,Ce,$);let t=e*3;Mt[t]=$[0],Mt[t+1]=$[1],Mt[t+2]=$[2]}hn.fill(1)}function _n(e,t){let n=Be()?U.trail*E.运动响应:0,r=Gt(`trail`,t.color??e),i=Q(U.transient*(.55+U.percussive*.35)),a=Q(Math.max(U.downbeatPulse,U.impact*.82)),o=Q(Math.max(U.variation*.72,U.climax*.8,t.trail||0)),s=u.clamp((.07+i*.16+a*.25+o*.31)*(.72+r*.28),.06,.8),c=Math.round(360*s);fe.geometry.setDrawRange(0,c*6);let l=Q(Math.max(t.trail,n)*E.拖尾强度*1.6*r);if(Se.uniforms.uOpacity.value=l,l<.004){hn.fill(0);return}let d=j.getWorldDirection(mn);for(let n=0;n<360;n++){let r=jt[n],s=n*4;if(r>=E.粒子数量){hn[n]=0,It[s]=It[s+1]=It[s+2]=It[s+3]=0;continue}let c=at[r],l=((c+(((ot[r]-c+.5)%1+1)%1-.5)*Q(e))%1+1)%1;Lt[s]=l,Lt[s+1]=l,Lt[s+2]=l,Lt[s+3]=l,pn(r,e,Ce,$);let f=n*3,p=hn[n]?Mt[f]:$[0],m=hn[n]?Mt[f+1]:$[1],ee=hn[n]?Mt[f+2]:$[2];hn[n]=1;let h=$[0]-p,g=$[1]-m,_=$[2]-ee,v=Math.max(.001,Math.hypot($[0],$[1])),y=V?0:Q(i*.52+a*.86+o*.38),te=.055+i*.08+a*.18+o*.13,b=u.lerp(h,$[0]/v*te,y),x=u.lerp(g,$[1]/v*te,y),S=u.lerp(_,te*.22,y),C=Math.hypot(b,x,S)+1e-5,w=1+Ye[r]*E.Hero强度*1.55,ne=Xe[r]>1.5?1.2:1,T=(Ye[r]>0?1.3:Xe[r]>1.5?.72:.48)*(.42+Math.max(t.energy,U.impact*.72+U.climax*.38)*.92),re=(4.2+Math.min(16,C*24))*.48*E.拖尾长度*T*w*ne,ie=$[0]-b*re,ae=$[1]-x*re,oe=$[2]-S*re,se=$[0]-ie,ce=$[1]-ae,le=$[2]-oe,D=ce*d.z-le*d.y,O=le*d.x-se*d.z,ue=se*d.y-ce*d.x,k=Math.hypot(D,O,ue)||1;D/=k,O/=k,ue/=k;let A=Math.hypot($[0]-j.position.x,$[1]-j.position.y,$[2]-j.position.z),M=u.clamp(A/120,.9,1.45),N=(.055+.088*Math.min(1,C*8))*1.45*M*E.拖尾宽度*w*(Xe[r]>1.5?1.12:1),P=n*12;Nt[P]=$[0]-D*N,Nt[P+1]=$[1]-O*N,Nt[P+2]=$[2]-ue*N,Nt[P+3]=$[0]+D*N,Nt[P+4]=$[1]+O*N,Nt[P+5]=$[2]+ue*N,Nt[P+6]=ie-D*N*.18,Nt[P+7]=ae-O*N*.18,Nt[P+8]=oe-ue*N*.18,Nt[P+9]=ie+D*N*.18,Nt[P+10]=ae+O*N*.18,Nt[P+11]=oe+ue*N*.18;let de=u.lerp(tt[r],nt[r],Q(e)),F=Q((.18+C*5.5+Ye[r]*.58)*de);It[s]=F,It[s+1]=F,It[s+2]=F*.4,It[s+3]=F*.4;let fe=.12;Mt[f]=u.lerp(p,$[0],fe),Mt[f+1]=u.lerp(m,$[1],fe),Mt[f+2]=u.lerp(ee,$[2],fe)}fe.geometry.getAttribute(`position`).needsUpdate=!0,fe.geometry.getAttribute(`aEnergy`).needsUpdate=!0,fe.geometry.getAttribute(`aPhase`).needsUpdate=!0}let vn=[[`#2457d6`,`#d6ebff`,`#df5b55`,`#efb75d`],[`#296ee8`,`#bceeff`,`#dc6674`,`#ffd078`],[`#426be0`,`#e5f3ff`,`#ef6049`,`#ffc06a`],[`#204fbd`,`#a9dcff`,`#c65b65`,`#d5a45f`]].map(e=>e.map(e=>new r(e))),yn=Array.from({length:4},()=>new r),bn={cyan:new r(`#19d5e8`),lavender:new r(`#c6b7ff`),ice:new r(`#dcffff`),pink:new r(`#ff2ca8`),orange:new r(`#ff7a32`),amber:new r(`#ff8a18`),dustBlue:new r(`#536fbd`),dustViolet:new r(`#8a659e`)},xn={hue:0,intensity:1};function Sn(e,t){let n=vn[z],r=vn[B],i=yn;for(let e=0;e<4;e++)i[e].copy(n[e]);if(V){let t=Ht(e);for(let e=0;e<4;e++)i[e].lerp(r[e],t)}Se.uniforms.uColorA.value.copy(i[0]),Se.uniforms.uColorB.value.copy(i[2]).lerp(i[3],.22);let a=Me!==null,o=a?E.光色响应:0,s=Q((U.brightness*.58+U.high*.24)*o),c=Q((U.percussive*.44+U.transient*.28)*o),l=Q((U.variation*.62+U.mid*.18+U.climax*.2)*o),d=Q((U.downbeatPulse*.68+U.bass*.18)*o);i[0].lerp(bn.cyan,s*.72),i[1].lerp(bn.lavender,l*.42).lerp(bn.ice,s*.34),i[2].lerp(bn.pink,l*.68).lerp(bn.orange,c*.38),i[3].lerp(bn.amber,Math.max(c*.38,d*.78)),R.uniforms.uColorA.value.copy(i[0]),R.uniforms.uColorB.value.copy(i[1]),R.uniforms.uColorC.value.copy(i[2]),R.uniforms.uColorD.value.copy(i[3]);let f=a?E.光色响应*E.丝带色彩响应:0,p=Math.min(1.5,U.mid+U.high),m=Math.sin(H*.5)*.18*p,ee=a?(m+p*.55)*f:0,h=a?1+U.bass*E.丝带饱和增强*f:1,g=1-Math.exp(-t/Math.max(.03,E.丝带变色速度));xn.hue=a?u.lerp(xn.hue,ee,g):0,xn.intensity=a?u.lerp(xn.intensity,h,g):1;let _=Se.uniforms;_.uTime.value=H,_.uHueShift.value=xn.hue,_.uColorIntensity.value=xn.intensity,_.uBrightnessAudio.value=a?Q((U.brightness*.68+U.high*.32)*f):0,_.uPercussive.value=a?Q((U.percussive*.68+U.transient*.32)*f):0,_.uVariation.value=a?Q((U.variation*.72+U.mid*.18+U.climax*.1)*f):0,_.uDownbeat.value=a?Q((U.downbeatPulse*.78+U.impact*.22)*f):0}function Cn(e){let t=e*.001,n=ke;if(ke=document.hidden?null:t,document.hidden)je();else{if(n!=null&&(t<n||t-n>=.25)&&Ve(),n==null||t<=n||t-n>=.25)Ae=0;else{Ae+=Math.min(.1,t-n);let e=1/60,r=0;for(;Ae+1e-10>=e&&r<6;)wn(e),Ae=Math.max(0,Ae-e),r++}M.render()}}function wn(e){H+=e,Ie=Fe,Fe=0,We(e);let t=Be();t||(Te=0);let n=0,r={morph:0,trail:0,energy:0,heroPulse:0,color:0,bloom:0,cameraPulse:0},i=null;V?(n=(H-we)/Math.max(.1,G.duration),n>=1?(dn(),n=0):(r=fn(n,Ce),R.uniforms.uTransitionActive.value=1,R.uniforms.uProgress.value=r.morph,R.uniforms.uType.value=Ce,i=r)):(R.uniforms.uTransitionActive.value=0,R.uniforms.uProgress.value=0,Be()&&U.trail>.035?i={morph:0,trail:U.trail,energy:Math.max(U.impact,U.climax*.65)}:Se.uniforms.uOpacity.value=0,t&&(Me?.energy||0)>.035&&(Te+=e)),Tn(e,n,r),i?_n(i.morph,i):hn.fill(0),!V&&t&&Ke()&&un()}function Tn(e,t=0,n={morph:0,trail:0,energy:0,heroPulse:0,color:0,bloom:0,cameraPulse:0}){let r=Me!==null,i=r?E.运动响应:0,a=r?Q(U.transient*(.72+U.percussive*.38)):0,o=r?Q(U.downbeatPulse*(.82+U.percussive*.3)):0,s=r?Q(U.variation*.62+U.dynamicLift*.38):0,c=r?Q(U.macro*.42+U.impact*.38+a*.58+o*.38+U.climax*.38):0,l=V?n.color:0,d=e=>Gt(e,l);R.uniforms.uTime.value=H,R.uniforms.uStrength.value=E.转场强度*(V?G.intensity:1),R.uniforms.uWave.value=E.传播强度*(V?G.propagation:1),R.uniforms.uSceneDensity.value=Q(d(`stars`)),R.uniforms.uPointScale.value=E.星点尺寸*(.85+.15*d(`stars`))*(1+(U.bass*.16+a*.23)*i);let f=r?1+U.macro*.07*E.光色响应+U.impact*.045*E.光色响应+a*.13*E.光色响应+o*.08*E.光色响应:1;R.uniforms.uBrightness.value=E.星点亮度*Vt(f,1),R.uniforms.uHeroStrength.value=E.Hero强度*(.3+n.heroPulse*.1+U.climax*.08+U.impact*.05+a*.06+o*.22),R.uniforms.uNearStrength.value=E.近景层强度*d(`near`)*(1+U.macro*.24*i+U.impact*.12*i);let p=r?Q((Me.energy||0)*E.音乐响应强度):0,m=Q((U.flow*.8+U.bass*.48+p*.36)*i);Ee+=e*E.漂移速度*(1+m*2.4),De+=e*E.星河流动*(.72+U.flow*1.36*i+U.dynamicLift*.26*i+s*.34*i),Oe+=e*(.62+m*1.9),R.uniforms.uDriftPhase.value=Ee,R.uniforms.uFlowPhase.value=De,R.uniforms.uPacketPhase.value=Oe,R.uniforms.uScene.value=V?u.lerp(z,B,n.color):z,R.uniforms.uEnergy.value=Q(Math.max(n.energy,c)),R.uniforms.uAudioMotion.value=m,R.uniforms.uAudioImpact.value=2.4*Q(U.impact*i),R.uniforms.uAudioBass.value=Q(U.bass*i),R.uniforms.uAudioBrightness.value=r?Q(U.brightness*.72+U.high*.28)*E.光色响应:0,R.uniforms.uAudioPercussive.value=r?Q(U.percussive*.68+a*.32)*E.光色响应:0,R.uniforms.uAudioVariation.value=r?Q(U.variation*.72+s*.28)*E.光色响应:0,R.uniforms.uAudioDownbeat.value=r?o*E.光色响应:0,R.uniforms.uFlyby.value=E.Flyby强度*(V?G.flyby:1);let ee=r?(U.climax*.38+U.impact*.18+a*.28+o*.58)*E.光色响应:0,h=r?1+U.macro*.09*E.光色响应+U.climax*.045*E.光色响应:1,g=u.clamp(E.Bloom强度*d(`bloom`)*Vt(h,1)*(1+n.bloom*.08+ee*.1),0,1);N.strength=u.clamp(g*.92,0,1),N.radius=u.clamp(.025+E.Bloom半径*.52+.025*n.bloom,.02,.48),N.threshold=u.clamp(E.Bloom阈值-.035*n.bloom-.018*U.climax*E.光色响应,.03,1),P.strength=u.clamp(g*.58,0,.72),P.radius=u.clamp(.22+E.Bloom半径*.82+.04*n.bloom+.018*U.climax*E.光色响应,.18,.88),P.threshold=u.clamp(E.Bloom阈值-.16-.045*n.bloom-.025*U.climax*E.光色响应,.02,.88);let _=r?E.光色响应:0,v=Q((.06+U.brightness*.52+U.high*.22+U.atmosphere*.1-U.climax*.06)*_*d(`cool`)),y=Q((U.bass*.1+o*.58+U.climax*.22)*_*d(`warm`)),te=Q((U.mid*.22+U.variation*.42+s*.18+U.climax*.14)*_*d(`rose`)),b=r?u.clamp((U.high*.085-U.mid*.065+U.variation*.025)*_,-.12,.12):0,S=r?Q(.05+U.variation*.28+U.percussive*.1+U.brightness*.06)*Math.min(1,_):.035;R.uniforms.uColorCoolShift.value=v,R.uniforms.uColorWarmShift.value=y,R.uniforms.uColorRoseShift.value=te,R.uniforms.uHueShift.value=b,R.uniforms.uColorSpread.value=S,Sn(n.color,e);let C=V?n.morph:0,w=V?u.lerp(z,B,n.color):z,ne=z,T=V?B:z,re=l,ie=e=>u.lerp(e[ne],e[T],re),oe=ie([.55,1,.68,.74]),se=ie([.38,1,.66,.46]),ce=ie([.82,.68,.9,.52]),le=ie([.56,.74,1.12,.58]);if(I){I.uniforms.uProgress.value=C,I.uniforms.uTime.value=H;let t=r?.9+U.macro*.025*E.光色响应+U.brightness*.1+a*.16:1;I.uniforms.uStrength.value=E.微星强度*d(`micro`)*oe*Vt(t,1),I.uniforms.uHigh.value=r?Q(U.high*.55+U.brightness*.25+a*.45)*E.运动响应:0,I.uniforms.uTwinklePhase.value+=e*(1.4+I.uniforms.uHigh.value*3.8),I.uniforms.uCoolShift.value=Q((U.brightness*.52+U.high*.18+U.atmosphere*.06)*_),I.uniforms.uWarmPresence.value=Q(ie([.58,.76,1,.28])*(.88+o*.1+U.mid*.08)),I.uniforms.uAccentPresence.value=Q(ie([.1,.17,.34,.05])*(.82+s*.18+U.variation*.12)),I.uniforms.uColorA.value.copy(R.uniforms.uColorA.value).multiplyScalar(.86),I.uniforms.uColorB.value.copy(R.uniforms.uColorB.value),I.uniforms.uColorWarm.value.copy(R.uniforms.uColorD.value),I.uniforms.uColorAccent.value.copy(R.uniforms.uColorC.value).lerp(R.uniforms.uColorD.value,.18)}if(ye&&(ye.uniforms.uProgress.value=C,ye.uniforms.uStrength.value=E.星尘强度*d(`dust`)*se*(r?.76+U.macro*.13+U.mid*.18+s*.2:1),ye.uniforms.uMid.value=r?U.mid*E.运动响应:0,ye.uniforms.uBass.value=r?U.bass*E.运动响应:0,ye.uniforms.uFlowPhase.value+=e*(.14+ye.uniforms.uMid.value*.68),ye.uniforms.uColorA.value.copy(R.uniforms.uColorA.value).lerp(bn.dustBlue,.62),ye.uniforms.uColorB.value.copy(R.uniforms.uColorC.value).lerp(bn.dustViolet,.55)),be){be.uniforms.uProgress.value=C;let e=r?.92+U.macro*.055*E.光色响应+U.climax*.075*E.光色响应+U.impact*.055*E.光色响应:1;be.uniforms.uStrength.value=E.恒星强度*E.Hero强度*d(`hero`)*le*Vt(e,1),be.uniforms.uImpact.value=Q(Math.max(U.impact*.72,a*.48,o,n.heroPulse*.72)),be.uniforms.uClimax.value=Q(U.climax),be.uniforms.uHeroWarmShift.value=Q((o*.72+U.bass*.12+U.climax*.26)*_),be.uniforms.uHeroRoseShift.value=Q((U.mid*.18+U.variation*.38+s*.18+U.climax*.16)*_),be.uniforms.uColorCool.value.copy(R.uniforms.uColorB.value),be.uniforms.uColorWarm.value.copy(R.uniforms.uColorD.value)}if(L){L.uniforms.uTime.value=H,L.uniforms.uScene.value=w;let e=r?.76+U.atmosphere*.14+U.bass*.055*E.光色响应+U.macro*.055*E.光色响应+U.climax*.025*E.光色响应:1;L.uniforms.uStrength.value=E.星云强度*.85*d(`nebula`)*ce*Vt(e,1),L.uniforms.uBass.value=r?U.bass:0,L.uniforms.uMacro.value=r?U.macro:0;let t=r?E.光色响应*E.星云色彩响应:0;L.uniforms.uBeat.value=r?Q(U.percussive*.62+U.downbeatPulse*.82+U.transient*.28):0,L.uniforms.uVariation.value=r?Q(U.variation*.78+s*.42+U.climax*.22):0,L.uniforms.uFilamentStrength.value=E.星云细丝强度*(1+(r?U.variation*.34+U.brightness*.12:0)),L.uniforms.uPaletteBlue.value=Q((.16+U.brightness*.76+U.high*.34+U.atmosphere*.18)*t),L.uniforms.uPaletteRose.value=Q((U.mid*.4+U.variation*.86+s*.3+U.climax*.26)*t),L.uniforms.uPaletteCyan.value=Q((U.brightness*.56+U.high*.46+U.flow*.22)*t),L.uniforms.uPaletteGold.value=Q((U.downbeatPulse*.94+U.bass*.36+U.climax*.32)*t),L.uniforms.uHueShift.value=b*(1.1+.34*E.星云色彩响应),L.uniforms.uColorSpread.value=S*(1.55+.28*E.星云色彩响应)}xe&&(xe.uniforms.uTime.value=H,xe.uniforms.uScene.value=w,xe.uniforms.uStrength.value=.42+.18*E.星尘强度,xe.uniforms.uMid.value=r?U.mid:0);let D=E.镜头动势,O=n.cameraPulse,ue=ae[z],k=ae[V?B:z],A=V?Ht(n.color):0,M=u.lerp(ue.fov,k.fov,A),de=0,F=0,fe=u.lerp(ue.lookX,k.lookX,A),me=u.lerp(ue.lookY,k.lookY,A),he=u.lerp(ue.depth,k.depth,A);V&&(Ce===0&&(M-=O*2.8*D,de=1.9*O*D,F=.014*O*D),Ce===1&&(M+=O*3.4*D,de=1.6*O*D,F=-.026*O*D),Ce===2&&(M+=O*8.2*D,de=5.2*O*E.转场强度*G.intensity*D*(.45+.8*E.Flyby强度*G.flyby),F=Math.sin(t*x)*.03*O*D),Ce===3&&(M-=O*4.6*D,de=2.3*O*D,F=.02*O*D));let ge=r?U.camera*E.镜头响应:0;M+=(r?U.macro*1.5*E.镜头响应:0)+ge*1.8,de+=ge*1.2,F+=ge*.004*Math.sin(H*2.7),j.fov=u.lerp(j.fov,M,Math.min(1,e*2.6)),j.updateProjectionMatrix();let _e=u.lerp(z,V?B:z,A),ve=Math.sin(H*.031+_e*.9)*.85,Se=Math.cos(H*.026+_e*.7)*.42;if(j.position.x=ve+O*Math.sin(t*x)*.72*D+ge*.12*Math.sin(H*1.7),j.position.y=Se+O*Math.cos(t*Math.PI)*.3*D+ge*.07*Math.cos(H*2),j.position.z=12-de,fe+=Math.sin(H*.018+_e)*1.25,me+=Math.cos(H*.015+_e*.8)*.55,j.lookAt(fe,me,he),Re=u.lerp(Re,F,Math.min(1,e*3.6)),j.rotation.z=Re,pe){let e=pe.material.uniforms;e.uTime.value=H;let t=r?.52+U.atmosphere*.88+U.climax*.18:1;e.uStrength.value=E.空间氛围*t,e.uScene.value=V?u.lerp(z,B,n.color):z,e.uTransition.value=Q(Math.max(n.energy,U.macro*.42+U.climax*.45))}}function En(){if(je(),Ue(),B=(z+1)%K.length,Ce=z%4,V=!1,we=H,Te=0,Re=0,F){J.set(K[z]),ct.set(K[B]),tt.set(Qe[z]),nt.set(Qe[B]),rt.set($e[z]),it.set($e[B]),at.set(et[z]),ot.set(et[B]),Ut();let e=F.geometry;e.getAttribute(`aFrom`).needsUpdate=!0,e.getAttribute(`aTo`).needsUpdate=!0,e.getAttribute(`aFromVis`).needsUpdate=!0,e.getAttribute(`aToVis`).needsUpdate=!0,e.getAttribute(`aFromColorRole`).needsUpdate=!0,e.getAttribute(`aToColorRole`).needsUpdate=!0,e.getAttribute(`position`).needsUpdate=!0,R.uniforms.uProgress.value=0,R.uniforms.uTransitionActive.value=0}Qt(z,B),Se&&(Se.uniforms.uOpacity.value=0),j&&(j.fov=ae[z].fov,Tn(0)),gn(),b.sceneLabel=re[z],b.modeLabel=`静止星场`}function Dn(){document.removeEventListener(`visibilitychange`,je),je(),A&&(A.traverse(e=>{if(e.geometry&&typeof e.geometry.dispose==`function`&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e){for(let t of Object.keys(e)){let n=e[t];n&&n.isTexture&&typeof n.dispose==`function`&&n.dispose()}typeof e.dispose==`function`&&e.dispose()}}}),A.clear()),N?.dispose&&N.dispose(),P?.dispose&&P.dispose(),de?.dispose(),M?.dispose&&M.dispose(),k?.dispose&&k.dispose(),k=A=j=M=N=P=de=null,F=fe=pe=null,me=he=ge=_e=ve=null,I=ye=be=L=xe=null,R=Se=null}function On(e,t,n){j.aspect=e/t,j.zoom=Math.min(1,j.aspect/O)**.65,j.updateProjectionMatrix();let r=Math.min(e,t*O)/1920;D.value=u.clamp(r,.35,1.5)*n,k.getDrawingBufferSize(le)}function kn(e,t){if(!j||!k)return;let n=h(b.canvas);e??=n.width,t??=n.height;let r=ee(k.domElement,ue);k.getPixelRatio()!==r&&(k.setPixelRatio(r),M.setPixelRatio(r)),k.setSize(e,t,!1),M.setSize(e,t),On(e,t,r)}try{Yt()}catch(e){throw Dn(),e}return document.addEventListener(`visibilitychange`,je),b.sceneLabel=re[z],b.modeLabel=`静止星场`,{renderFrame:Cn,onResize:kn,resetRuntimeState:En,captureDownbeat:He,disposeRuntime:Dn,get renderer(){return k},get scene(){return A},get camera(){return j},get composer(){return M},get tightBloomPass(){return N},get wideBloomPass(){return P},get starPoints(){return F}}}var oe=class{constructor(e,t={}){this.canvas=e;let n={转场强度:1.5,传播强度:1.2,镜头动势:1.5,粒子数量:36e3,星点尺寸:2.7,星点亮度:1.85,Hero强度:1.8,近景层强度:1.6,漂移速度:.65,星河流动:.78,空间氛围:.24,Flyby强度:.58,微星强度:1.1,星尘强度:.84,星云强度:.3,星云色彩响应:1.65,星云细丝强度:1.35,恒星强度:.78,拖尾强度:.64,拖尾长度:.4,拖尾宽度:1.15,丝带色彩响应:2.2,丝带饱和增强:2.6,丝带变色速度:.71,Bloom强度:.14,Bloom半径:.12,Bloom阈值:.72,音频驱动:!0,音乐响应强度:1,转场灵敏度:.9,运动响应:1.35,光色响应:1.2,镜头响应:1};this.defaultSettings=Object.freeze({...n}),this.settings={...n,...ie(t)},this.runtime=null,this.scene=null,this.camera=null,this.renderer=null,this.composer=null,this.tightBloomPass=null,this.wideBloomPass=null,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.hasAudioData=!1,this.audioAnimation=null,this.audioEnvelope=null,this.sceneLabel=``,this.modeLabel=``,this.init()}init(){try{return this.setupThreeJS(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),console.log(`✅ AnimationSpace3 初始化成功`),!0}catch(e){throw console.error(`❌ AnimationSpace3 初始化失败:`,e),this.dispose(),e}}setupThreeJS(){this.runtime||(this.runtime=ae(this),this.scene=this.runtime.scene,this.camera=this.runtime.camera,this.renderer=this.runtime.renderer,this.composer=this.runtime.composer,this.tightBloomPass=this.runtime.tightBloomPass,this.wideBloomPass=this.runtime.wideBloomPass)}setupPostProcessing(){if(!this.composer)throw Error(`AnimationSpace3 composer 初始化失败`)}setupGUI(){this.createGUIContainer(),this.gui=new b({title:`3.宇宙星场`,container:this.guiContainer});let e=this.gui.addFolder(`运动导演`);e.add(this.settings,`转场强度`,...re.转场强度,.05),e.add(this.settings,`传播强度`,...re.传播强度,.05),e.add(this.settings,`镜头动势`,...re.镜头动势,.05);let t=this.gui.addFolder(`空间层级`);t.add(this.settings,`粒子数量`,8e3,5e4,1e3).onChange(e=>{let t=this.runtime?.starPoints;t&&t.geometry.setDrawRange(0,Math.round(e))}),t.add(this.settings,`星点尺寸`,.8,3.2,.05),t.add(this.settings,`星点亮度`,.6,2.2,.05),t.add(this.settings,`Hero强度`,0,2.6,.05),t.add(this.settings,`近景层强度`,0,2.2,.05),t.add(this.settings,`漂移速度`,0,.65,.01);let n=this.gui.addFolder(`空间生命感`);n.add(this.settings,`星河流动`,0,1.4,.02),n.add(this.settings,`空间氛围`,0,.8,.02),n.add(this.settings,`Flyby强度`,0,1.3,.02);let r=this.gui.addFolder(`天体层级`);r.add(this.settings,`微星强度`,0,1.6,.02),r.add(this.settings,`星尘强度`,0,1.2,.02),r.add(this.settings,`星云强度`,0,1.5,.02),r.add(this.settings,`星云色彩响应`,0,2.5,.05),r.add(this.settings,`星云细丝强度`,.4,2.5,.05),r.add(this.settings,`恒星强度`,0,1.8,.02);let i=this.gui.addFolder(`丝带拖尾`);i.add(this.settings,`拖尾强度`,0,.8,.02),i.add(this.settings,`拖尾长度`,.3,1.4,.05),i.add(this.settings,`拖尾宽度`,.4,1.4,.05),i.add(this.settings,`丝带色彩响应`,0,3,.05),i.add(this.settings,`丝带饱和增强`,0,3,.05),i.add(this.settings,`丝带变色速度`,.03,.8,.01);let a=this.gui.addFolder(`泛光效果`);a.add(this.settings,`Bloom强度`,0,1,.01).name(`泛光强度`),a.add(this.settings,`Bloom半径`,0,.6,.01).name(`泛光范围`),a.add(this.settings,`Bloom阈值`,.05,1,.01).name(`泛光阈值`);let o=this.gui.addFolder(`音频导演`);o.add(this.settings,`音频驱动`),o.add(this.settings,`音乐响应强度`,0,1.5,.05),o.add(this.settings,`转场灵敏度`,0,1,.05),o.add(this.settings,`运动响应`,0,1.5,.05),o.add(this.settings,`光色响应`,0,1.5,.05),o.add(this.settings,`镜头响应`,0,1.2,.05),e.open(),t.open(),this.gui.hide()}createGUIContainer(){this.guiContainer=C(`AnimationSpace3-gui-container`),w(`AnimationSpace3-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=x(`AnimationSpace3-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui?.show():this.gui?.hide()}),document.body.appendChild(this.settingsButton)}updateGUIControllers(){if(!this.gui)return;let e=t=>{t.controllers?.forEach(e=>e.updateDisplay()),t.folders&&Object.values(t.folders).forEach(e)};e(this.gui)}updateWithAudioData(e,t){let n=e?.audioFeature?.animation;n&&e.isPlaying===!0&&!e.playback?.seeking?(this.audioAnimation=n,this.audioEnvelope=e.audioFeature?.envelope||e.envelope||null,this.hasAudioData=!0,this.runtime?.captureDownbeat()):(this.audioAnimation=null,this.audioEnvelope=null,this.hasAudioData=!1,this.runtime?.captureDownbeat())}render(){if(this.runtime&&this.renderer&&this.scene&&this.camera)try{this.runtime.renderFrame(performance.now())}catch(e){console.error(`AnimationSpace3 渲染错误:`,e)}}onWindowResize(){this.runtime?.onResize()}resetState(){this.hasAudioData=!1,this.audioAnimation=null,this.audioEnvelope=null,this.runtime?.resetRuntimeState()}updateSettings(e){if(!e)return;let t=ie(e);if(Object.assign(this.settings,t),t.粒子数量!==void 0){let e=this.runtime?.starPoints;e&&e.geometry.setDrawRange(0,t.粒子数量)}this.updateGUIControllers()}getAudioDataForUI(){let e=this.audioAnimation||{};return{bass:e.bass||0,mid:e.mid||0,high:e.high||0}}dispose(){S(this.settingsButton,this.guiContainer,this.gui),this.gui=null,this.guiContainer=null,this.settingsButton=null,this.runtime&&=(this.runtime.disposeRuntime(),null),this.scene=null,this.camera=null,this.renderer=null,this.composer=null,this.tightBloomPass=null,this.wideBloomPass=null,this.audioAnimation=null,this.audioEnvelope=null,console.log(`✅ AnimationSpace3 资源已清理`)}};export{oe as default};