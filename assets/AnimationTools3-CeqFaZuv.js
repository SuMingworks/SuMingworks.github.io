import{a as e,i as t,n,r,t as i}from"./GUIHelper-BEGkF_Fq.js";import{d as a,l as o,r as s}from"./PerceptualColor-Ddu7JU1C.js";var c=(e,t=3)=>Number.isFinite(e)?e.toFixed(t):`—`,l=e=>Number.isFinite(e)?c(e*100,1)+`%`:`—`,u=e=>e?.map(([e,t])=>`${c(e,2)}–${c(t,2)} s`).join(`、`)||`—`,d=[[`rms`,`RMS`,1],[`peak`,`峰值`,1],[`bass`,`低频占比`,1],[`mid`,`中频占比`,1],[`high`,`高频占比`,1],[`centroid`,`质心`,24e3],[`spread`,`扩展度`,24e3],[`rolloff`,`滚降`,24e3],[`flatness`,`平坦度`,1],[`flux`,`通量`,1],[`fast`,`快包络`,1],[`slow`,`慢包络`,1]],f=[[`energy`,`ENERGY`,[`rms`,`peak`,`crest`,`volume`]],[`bands`,`FREQUENCY BANDS`,[`sub`,`bass`,`lowMid`,`mid`,`upperMid`,`presence`,`brilliance`]],[`spectral`,`SPECTRAL SHAPE`,[`centroid`,`spread`,`rolloff`,`flatness`,`entropy`,`flux`]],[`beat`,`RHYTHM EVENTS`,[`kick`,`snare`,`hihat`,`onset`,`pulse`,`bpm`,`quarter`,`bar`,`downbeat`,`isDownbeat`]],[`motion`,`MOTION`,[`motion`,`density`,`texture`,`percussive`]],[`artistic`,`ARTISTIC DRIVES`,[`roughness`,`intensity`,`calmness`]],[`trend`,`TREND`,[`energy`,`centroid`,`flux`]],[`envelope`,`ENVELOPE`,[`value`,`attack`,`sustain`,`release`]],[`semantic`,`SEMANTIC`,[`brightness`,`energy`,`motion`,`density`,`texture`,`punch`,`smoothness`,`energyTrend`,`complexity`]],[`animation`,`ANIMATION DRIVES`,[`kick`,`snare`,`hihat`,`beat`,`downbeat`,`energy`,`bass`,`mid`,`high`,`motion`,`brightness`,`percussive`,`texture`,`smoothness`,`variation`,`energyTrend`,`bpm`,`bar`,`quarter`,`isDownbeat`]],[`style`,`SOUND PROFILE`,[`danceRhythm`,`gentle`,`spatialSweep`]]],p={danceRhythm:`RHYTHM`,gentle:`SOFTNESS`,spatialSweep:`L/R SWEEP`},m=new Set([`beat.kick`,`beat.snare`,`beat.hihat`,`beat.onset`,`beat.pulse`,`beat.isDownbeat`,`animation.kick`,`animation.snare`,`animation.hihat`,`animation.beat`,`animation.downbeat`,`animation.isDownbeat`]),h=new Set([`beat.bpm`,`beat.quarter`,`beat.bar`,`beat.downbeat`,`beat.isDownbeat`,`animation.bpm`,`animation.bar`,`animation.quarter`,`animation.isDownbeat`]),g={bassLow:`#121c2a`,bassMid:`#5d84df`,bassHigh:`#72d0e3`,midLow:`#171b2d`,midMid:`#7083e6`,midHigh:`#a982e3`,highLow:`#241a29`,highMid:`#c77eae`,highHigh:`#e7ecf3`,energyLow:`#5b52b8`,energyMid:`#a34f62`,energyHigh:`#de786b`,textureLow:`#6f7485`,textureMid:`#80537f`,textureHigh:`#b14f60`,eventLow:`#161924`,eventMid:`#dfa968`,eventHigh:`#f2dfc6`,trendNeg:`#73d7e8`,trendZero:`#6d7586`,trendPos:`#e0ae6b`,smoothLow:`#7f5480`,smoothHigh:`#dfe7ef`,waveLow:`#73d7e8`,waveMid:`#7287f5`,waveHigh:`#a485e8`,wavePeak:`#e7ecf3`,saturation:1.5,brightness:1.35,colorRange:1.6,glow:2,waveResponse:1,waveSmooth:.028,adaptiveWave:!0,colorAttack:.08,colorRelease:.035,colorDeadband:.025},_={...g},v=Object.keys(g).filter(e=>typeof g[e]==`string`),y=null;function b(){let e={};v.forEach(t=>{e[t]=_[t]}),y=s(e)}b();function x(e,t=0,n=1){return Math.max(t,Math.min(n,Number(e)||0))}function S(e,t){return typeof t==`boolean`?+!!t:e.endsWith(`.volume`)?x(t/100):e.endsWith(`.bpm`)?x(t/220):e.endsWith(`.bar`)?x(t%16/15):e.endsWith(`.quarter`)||e.endsWith(`.downbeat`)&&!e.startsWith(`animation.`)?x(t/3):e.endsWith(`.crest`)||e.endsWith(`.punch`)?x(t/5):e.startsWith(`trend.`)||e.endsWith(`.energyTrend`)?x((t+1)/2):x(t)}function C(e,t){if(typeof t==`boolean`)return t?`YES`:`NO`;let n=Number(t)||0;return e.startsWith(`style.`)?`${Math.round(x(n)*100)}%`:e.endsWith(`.volume`)?`${Math.round(n)}%`:e.endsWith(`.bpm`)||e.endsWith(`.bar`)||e.endsWith(`.quarter`)||e.endsWith(`.downbeat`)?String(Math.round(n)):Math.abs(n)>=10?n.toFixed(1):n.toFixed(3)}function w(e){let t=_.saturation,n=_.brightness;return[Math.min(1,Math.max(0,e[0]*Math.sqrt(n))),e[1]*t,e[2]*t]}function T(e){let t=.5+(e-.5)*_.colorRange;return Math.max(0,Math.min(1,t))}function E(e){return a(e)}function D(e,t,n=!1){let r=T(n?t:S(e,t)),i;if(e.endsWith(`.sub`)||e.endsWith(`.bass`)||e.endsWith(`.low`))i=o(y.bassLow,y.bassHigh,.18+r*.48);else if(e.endsWith(`.lowMid`)||e.endsWith(`.mid`)||e.endsWith(`.upperMid`))i=o(y.midLow,y.midHigh,.18+r*.48);else if(e.endsWith(`.presence`)||e.endsWith(`.brilliance`)||e.endsWith(`.high`))i=o(y.highLow,y.highHigh,.18+r*.48);else if(e.endsWith(`.kick`)||e.endsWith(`.snare`)||e.endsWith(`.hihat`)||e.endsWith(`.onset`)||e.endsWith(`.pulse`)||e.endsWith(`.beat`)||e.endsWith(`.downbeat`)||e.endsWith(`.isDownbeat`))i=o(y.eventMid,y.eventHigh,.08+r*.16);else if(e.startsWith(`trend.`)||e.endsWith(`.energyTrend`)){let e=n?Math.max(-1,Math.min(1,(Number(t)||0)*2-1)):Math.max(-1,Math.min(1,Number(t)||0));i=e<0?o(y.trendNeg,y.trendZero,e+1):o(y.trendZero,y.trendPos,e)}else i=e.endsWith(`.brightness`)||e.endsWith(`.centroid`)||e.endsWith(`.rolloff`)?o(y.highMid,y.highHigh,.1+r*.22):e.endsWith(`.smoothness`)||e.endsWith(`.calmness`)?o(y.smoothLow,y.smoothHigh,.2+r*.42):e.endsWith(`.texture`)||e.endsWith(`.complexity`)||e.endsWith(`.entropy`)?o(y.textureLow,y.textureHigh,.18+r*.42):e.endsWith(`.intensity`)||e.endsWith(`.punch`)||e.endsWith(`.crest`)||e.endsWith(`.percussive`)||e.endsWith(`.energy`)||e.endsWith(`.rms`)||e.endsWith(`.peak`)||e.endsWith(`.volume`)?o(y.energyLow,y.energyHigh,.18+r*.42):e.endsWith(`.motion`)||e.endsWith(`.flux`)||e.endsWith(`.attack`)||e.endsWith(`.sustain`)||e.endsWith(`.release`)?o(y.midLow,y.midHigh,.18+r*.42):e.endsWith(`.emotion`)||e.endsWith(`.roughness`)?o(y.textureLow,y.textureHigh,.18+r*.42):e.endsWith(`.density`)||e.endsWith(`.spread`)||e.endsWith(`.flatness`)?o(y.midLow,y.textureMid,.18+r*.42):e.endsWith(`.bpm`)||e.endsWith(`.bar`)||e.endsWith(`.quarter`)?o(y.midMid,y.smoothHigh,.12+r*.24):o(y.midMid,y.highHigh,.16+r*.34);return w(i)}function O(){return{energy:{rms:0,peak:0,crest:0,volume:0},bands:{sub:0,bass:0,lowMid:0,mid:0,upperMid:0,presence:0,brilliance:0},spectral:{centroid:0,spread:0,rolloff:0,flatness:0,entropy:0,flux:0},beat:{kick:0,snare:0,hihat:0,onset:0,pulse:0,bpm:0,quarter:0,bar:0,downbeat:0,isDownbeat:!1},artistic:{roughness:0,intensity:0,calmness:0},motion:{motion:0,density:0,texture:0,percussive:0},trend:{energy:0,centroid:0,flux:0},envelope:{value:0,attack:0,sustain:0,release:0},mood:{emotion:0,roughness:0,calmness:0,intensity:0},semantic:{brightness:0,energy:0,motion:0,density:0,texture:0,punch:0,smoothness:0,energyTrend:0,complexity:0},animation:{kick:0,snare:0,hihat:0,beat:0,downbeat:0,energy:0,bass:0,mid:0,high:0,motion:0,brightness:0,percussive:0,texture:0,smoothness:0,variation:0,energyTrend:0,bpm:0,bar:0,quarter:0,isDownbeat:!1}}}var k=class{constructor(e,t={}){this.canvas=e,Object.assign(_,g),Object.assign(_,t),this.settings=_,b(),this.root=null,this.visual=null,this.heroEnergy=null,this.refs=new Map,this.audioFeature=null,this.styleSnapshot=null,this.styleSection=null,this.hasAudioData=!1,this.lastTime=performance.now(),this._onClockVisibilityChange=()=>{this.lastTime=void 0},typeof document<`u`&&document.addEventListener(`visibilitychange`,this._onClockVisibilityChange),this.centroidSmooth=0,this.centroidMin=1,this.centroidMax=0,this.waveAmplitude=0,this.idleTime=0,this._isReady=!1,this.gui=null,this.guiContainer=null,this.settingsButton=null,this.guiVisible=!1,this.init()}init(){this._isReady||this.root||(this.ensureStyles(),this.setupDOM(),this.buildTiles(),this.setupGUI(),this.setupSettingsButton(),this.setupAnalysisPanels(),this.resetAnalysisPanels(),this.observeShellBounds(),this.redrawAnalysisPanels(),this._isReady=!0,console.log(`✅ Animation64 初始化成功`))}ensureStyles(){if(document.getElementById(`Animation64-style`))return;let e=document.createElement(`style`);e.id=`Animation64-style`,e.textContent=`
            #Animation64-root {
                position: absolute;
                inset: 0;
                z-index: 1;
                pointer-events: none;
                background: #030407;
                color: #edf4ff;
                font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
                display: grid;
                grid-template-rows: 92px minmax(0, 1fr);
                background:
                    radial-gradient(circle at 18% -8%, var(--ambient-1, rgba(41, 110, 255, .28)), transparent 32%),
                    radial-gradient(circle at 82% 8%, var(--ambient-2, rgba(156, 96, 255, .26)), transparent 30%),
                    radial-gradient(circle at 50% 118%, var(--ambient-3, rgba(60, 205, 255, .18)), transparent 28%),
                    #030407;
                transition: background 500ms linear;
            }
            #Animation64-root * { box-sizing: border-box; }
            #Animation64-root .hero {
                height: 92px;
                position: relative;
                overflow: hidden;
                border-bottom: 1px solid rgba(150, 180, 220, 0.10);
                background: linear-gradient(180deg, rgba(16, 23, 34, 0.35), rgba(3, 4, 7, 0.04));
            }
            #Animation64-root #wave { width: 100%; height: 100%; display: block; }
            #Animation64-root .heroText {
                position: absolute;
                left: 14px;
                bottom: 10px;
                pointer-events: none;
            }
            #Animation64-root .heroText .big {
                font-size: 30px;
                font-weight: 650;
                letter-spacing: -.04em;
                line-height: .9;
                opacity: .93;
            }
            #Animation64-root .heroText .small {
                margin-top: 4px;
                font-size: 7px;
                color: #6d7f97;
                letter-spacing: .13em;
            }
            #Animation64-root #visual {
                min-height: 0;
                height: 100%;
                padding: 7px;
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                grid-template-rows: repeat(3, minmax(0, 1fr));
                gap: 6px;
                overflow: hidden;
                background:
                    linear-gradient(rgba(255,255,255,.012) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,.012) 1px, transparent 1px);
                background-size: 28px 28px;
            }
            #Animation64-root .section {
                min-width: 0;
                min-height: 0;
                margin: 0;
                padding: 5px;
                border: 1px solid rgba(145,175,220,.075);
                border-radius: 8px;
                background: rgba(7,10,15,.56);
                display: grid;
                grid-template-rows: 18px minmax(0, 1fr);
                overflow: hidden;
                box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c, #7aa7ff) 2%, transparent);
            }
            #Animation64-root .sectionTitle {
                padding: 0 2px 4px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                color: #7d8ea5;
                font-size: 7px;
                letter-spacing: .12em;
                text-transform: uppercase;
            }
            #Animation64-root .sectionTitle span:last-child {
                opacity: .55;
                font-size: 6px;
            }
            #Animation64-root .grid {
                min-height: 0;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
                grid-auto-rows: minmax(0, 1fr);
                gap: 4px;
            }
            #Animation64-root .tile {
                --v: 0;
                --c: #76a7ff;
                min-width: 0;
                min-height: 0;
                position: relative;
                overflow: hidden;
                border: 1px solid rgba(160,190,235,.08);
                background: #070a0f;
                border-radius: 6px;
                transform: translateZ(0);
                transition: transform 55ms linear, border-color 90ms linear, background 130ms linear;
                background: linear-gradient(to top, rgba(255,255,255,.018), transparent 38%), #070a0f;
                border-color: color-mix(in srgb, var(--c) 14%, rgba(160,190,235,.08));
            }
            #Animation64-root .tile.large,
            #Animation64-root .tile.event { height: auto; }
            #Animation64-root .tile::before {
                content: "";
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: calc(var(--v) * 100%);
                background: linear-gradient(
                    to top,
                    color-mix(in srgb, var(--tile-color) 42%, #ffffff 58%) 0%,
                    color-mix(in srgb, var(--tile-color) 98%, #05070b 2%) 42%,
                    color-mix(in srgb, var(--tile-color) 58%, #ffffff 42%) 100%
                );
                opacity: .86;
                transition: height 50ms linear, background 120ms linear;
            }
            #Animation64-root .tile::after {
                content: "";
                position: absolute;
                left: 0;
                right: 0;
                bottom: calc(var(--v) * 100%);
                height: 1px;
                background: var(--tile-color);
                opacity: calc(.12 + var(--v) * .52);
                box-shadow: 0 0 calc(10px * var(--v) * var(--glow-scale, 1)) var(--tile-color);
                transition: bottom 50ms linear, background 120ms linear;
            }
            #Animation64-root .tile.pulse.active {
                transform: scale(1.035);
                border-color: color-mix(in srgb, var(--c) 54%, white 7%);
            }
            #Animation64-root .tile.pulse.active::before { filter: brightness(1.34); }
            #Animation64-root .label {
                position: absolute;
                z-index: 3;
                left: 6px;
                top: 5px;
                max-width: 70%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 6.5px;
                letter-spacing: .06em;
                text-transform: uppercase;
                color: #b9c8da;
            }
            #Animation64-root .value {
                position: absolute;
                z-index: 3;
                right: 5px;
                top: 4px;
                font-size: 9px;
                font-variant-numeric: tabular-nums;
                font-weight: 600;
            }
            #Animation64-root .sub {
                position: absolute;
                z-index: 3;
                left: 6px;
                bottom: 4px;
                font-size: 5.5px;
                color: rgba(215,230,250,.40);
                letter-spacing: .04em;
            }
            #Animation64-root .section:nth-child(2){grid-column:span 1}
            #Animation64-root .section:nth-child(3){grid-column:span 1}
            #Animation64-root .section:nth-child(4){grid-column:span 1}
            #Animation64-root .section:nth-child(9){grid-column:span 1}
            #Animation64-root .section:nth-child(10){grid-column:span 2}
            #Animation64-root .section:nth-child(10) .grid{grid-template-columns:repeat(5,minmax(58px,1fr))}
            #Animation64-root .section:nth-child(11) .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
            #Animation64-root .section:nth-child(4) .grid{grid-template-columns:repeat(5,minmax(52px,1fr))}
            #Animation64-root .section:nth-child(9) .grid{grid-template-columns:repeat(3,minmax(62px,1fr))}
            #Animation64-root .tile.signed::before {
                top: 50%;
                bottom: auto;
                height: calc(var(--a) * 50%);
                transform-origin: top;
            }
            #Animation64-root .tile.signed.neg::before {
                top: auto;
                bottom: 50%;
            }
            #Animation64-root .tile.signed::after {
                top: 50%;
                bottom: auto;
                opacity: .25;
                box-shadow: none;
            }
            #Animation64-root .zero { display: none; }
            #Animation64-root .tile.signed .zero {
                display: block;
                position: absolute;
                left: 0; right: 0; top: 50%;
                height: 1px;
                background: rgba(255,255,255,.07);
            }
            #Animation64-root .tile.tempo::before,
            #Animation64-root .tile.metadata::before { height:0; opacity:0; }
            #Animation64-root .tile.tempo::after,
            #Animation64-root .tile.metadata::after { opacity:0; box-shadow:none; }
            #Animation64-root .tile.metadata { background:rgba(16,22,32,.72); }
            #Animation64-root .beatDots {
                position:absolute;
                z-index:3;
                left:5px;right:5px;bottom:6px;
                display:grid;
                grid-template-columns:repeat(4,1fr);
                gap:3px;
            }
            #Animation64-root .beatDots i {
                height:4px;
                border-radius:2px;
                background: rgba(255,255,255,.07);
            }
            #Animation64-root .beatDots i.on {
                background: var(--c);
                box-shadow: 0 0 8px var(--c);
            }
            #Animation64-root .energy, #Animation64-root .bands, #Animation64-root .spectral, #Animation64-root .beat, #Animation64-root .motion, #Animation64-root .trend, #Animation64-root .envelope, #Animation64-root .mood, #Animation64-root .semantic, #Animation64-root .animation {
                --c: var(--tile-color, #4a79ff);
            }
            @media(min-width:1600px){
              #Animation64-root { grid-template-rows:104px minmax(0,1fr); }
              #Animation64-root .hero{ height:104px; }
              #Animation64-root #visual { gap:7px; padding:8px; }
              #Animation64-root .tile .label{ font-size:7px; }
              #Animation64-root .tile .value{ font-size:10px; }
            }
            @media(max-width:1450px){
              #Animation64-root #visual{ grid-template-columns:repeat(4,minmax(0,1fr)); gap:5px; padding:5px; }
              #Animation64-root .section{ padding:4px; }
              #Animation64-root .grid{ gap:3px; grid-template-columns:repeat(auto-fit,minmax(62px,1fr)); }
              #Animation64-root .section:nth-child(10) .grid{ grid-template-columns:repeat(5,minmax(48px,1fr)); }
              #Animation64-root .label{ font-size:5.8px; }
              #Animation64-root .value{ font-size:8px; }
              #Animation64-root .sub{ font-size:5px; }
            }
            @media(max-width:900px){
              #Animation64-root{ overflow:auto; height:auto; }
              #Animation64-root .hero{ height:120px; }
              #Animation64-root #visual{
                height:auto;
                display:grid;
                grid-template-columns:repeat(2,minmax(0,1fr));
                grid-auto-rows:260px;
                overflow:visible;
              }
              #Animation64-root .section:nth-child(10){ grid-column:span 2; }
              #Animation64-root .section:nth-child(11){ grid-column:span 2; }
            }

            #Animation64-root { display:block; overflow:auto; pointer-events:auto;
              padding:calc(var(--shell-top, 48px) + 8px) 12px calc(var(--shell-bottom, 72px) + 12px); }
            #Animation64-root .hero { height:auto; display:grid; grid-template-columns:minmax(0,1fr) 86px; gap:8px; padding:8px; }
            #Animation64-root #pcmWaveform { display:block; width:100%; height:116px; min-width:0; }
            #Animation64-root .heroText { position:static; align-self:center; }
            #Animation64-root .waveform-info { grid-column:1/-1; }
            #Animation64-root #visual { width:100%; max-width:none; margin:0; height:auto; grid-template-rows:none; grid-auto-rows:minmax(240px,auto); overflow:visible; }
            #Animation64-root :is(.analysis-history,.analysis-offline) { margin:12px 0; padding:16px;
              border:1px solid #263548; border-radius:10px; background:rgba(7,10,15,.85); min-width:0; }
            #Animation64-root :is(h2,h3) { margin:0 0 8px; font-size:15px; font-weight:600; }
            #Animation64-root h3 { margin-top:16px; }
            #Animation64-root .analysis-history p { margin:0 0 8px; color:#b7c9de; font-size:12px; line-height:1.6; }
            #Animation64-root .analysis-chart-header { display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; }
            #Animation64-root .analysis-controls { display:flex; flex-wrap:wrap; gap:12px; font-size:12px; }
            #Animation64-root select { background:#101c2d; color:#edf4ff; border:1px solid #40516c; border-radius:5px; padding:5px; }
            #Animation64-root .matrix-history { display:grid; grid-template-columns:minmax(0,1fr); gap:12px; }
            #Animation64-root .matrix-history section { min-width:0; }
            #Animation64-root :is(.analysis-history,.analysis-offline) canvas { display:block; width:100%; background:#08111c; }
            #Animation64-root #historyPlot { height:106px; }
            #Animation64-root #trendPlot { height:90px; }
            #Animation64-root #heatPlot { height:396px; }
            #Animation64-root #eventPlot { height:112px; }
            #Animation64-root #offlinePlot { height:132px; }
            #Animation64-root :is(.waveform-info,.history-readout,#eventState,#offlineState) {
              display:block; color:#b7c9de; font-size:12px; line-height:1.6; overflow-wrap:anywhere; margin:6px 0; }
            @media(max-width:650px) {
              #Animation64-root { padding-left:6px; padding-right:6px; }
              #Animation64-root #visual { grid-template-columns:minmax(0,1fr); grid-auto-rows:minmax(220px,auto); }
              #Animation64-root #visual .section { grid-column:auto; }
              #Animation64-root :is(.analysis-history,.analysis-offline) { padding:10px; }
            }
        `,document.head.appendChild(e)}setupDOM(){this.root=document.createElement(`div`),this.root.id=`Animation64-root`,this.root.innerHTML=`
            <section class="hero">
              <canvas id="pcmWaveform" aria-label="PCM 各声道波形"></canvas>
              <div class="heroText">
                <div id="heroEnergy" class="big">0.00</div>
                <div class="small">全局能量</div>
              </div>
              <output id="waveformInfo" class="waveform-info">PCM · 等待有效波形</output>
            </section>
            <main id="visual"></main>
            <section class="analysis-history" aria-label="近期实时特征"></section>
            <section class="analysis-offline" aria-labelledby="offlineHeading">
              <h2 id="offlineHeading">整曲拍轨、起音与结构</h2>
              <output id="offlineState"></output><canvas id="offlinePlot" aria-label="整曲拍轨与当前播放位置"></canvas>
            </section>
        `,(this.canvas?.parentElement||document.getElementById(`container`)||document.body).appendChild(this.root),this.heroEnergy=this.root.querySelector(`#heroEnergy`),this.visual=this.root.querySelector(`#visual`)}tile(e,t){let n=`${e}.${t}`,r=document.createElement(`div`);r.className=`tile ${e===`trend`||t===`energyTrend`?`signed `:``}${m.has(n)?`pulse event `:``}${h.has(n)?`metadata `:``}${[`bpm`,`quarter`,`bar`,`downbeat`].includes(t)?`tempo `:``}${e}`,r.innerHTML=`
            <span class="zero"></span>
            <div class="label">${e===`style`?p[t]:t}</div>
            <div class="value">0.000</div>
            <div class="sub">${e}</div>
            ${t===`quarter`?`<div class="beatDots"><i></i><i></i><i></i><i></i></div>`:``}
        `;let i={el:r,val:r.querySelector(`.value`),dots:[...r.querySelectorAll(`.beatDots i`)],lastText:``,lastCss:``,lastNorm:NaN,lastDisplayValue:NaN,lastSigned:void 0,lastPulse:void 0,lastBeatIndex:NaN,colorValue:NaN,rangeMin:NaN,rangeMax:NaN,displayValue:0,pulseValue:0};return this.refs.set(n,i),r}buildTiles(){f.forEach(([e,t,n])=>{let r=document.createElement(`section`);r.className=`section`,r.innerHTML=`<div class="sectionTitle"><span>${t}</span><span>${n.length} FEATURES</span></div><div class="grid"></div>`;let i=r.querySelector(`.grid`);n.forEach(t=>i.appendChild(this.tile(e,t))),this.visual.appendChild(r),e===`style`&&(this.styleSection=r)})}ensureFeatureColor(e,t,n=1/60){let r=this.refs.get(e);if(!r)return;let i=T(S(e,t)),a=m.has(e);Number.isFinite(r.colorValue)||(r.colorValue=i);let o=i-r.colorValue,s=_.colorDeadband;if(Math.abs(o)>=s){let e=Math.abs(o)>0?o>0?_.colorAttack:_.colorRelease:0;r.colorValue+=o*(1-Math.exp(-Math.max(.001,e)*n*60))}let c=E(D(e,a?.55:r.colorValue,!0)),l=`color-mix(in srgb, ${c} ${14+Math.round(10*_.glow)}%, transparent)`;r.lastCss!==c&&(r.el.style.setProperty(`--tile-color`,c),r.el.style.borderColor=l,r.lastCss=c),r.el.style.setProperty(`--glow-scale`,_.glow),r.el.style.borderColor=l}updateFeature(e,t,n=1/60){let r=this.refs.get(e);if(!r)return;let i=C(e,t);if(r.lastText!==i&&(r.val.textContent=i,r.lastText=i),this.ensureFeatureColor(e,t,n),e.startsWith(`trend.`)||e.endsWith(`.energyTrend`)){let e=x(t,-1,1),n=Math.abs(e),i={a:n,v:n,neg:e<0};(r.lastSigned!==i.neg||r.lastNorm!==n)&&(r.el.style.setProperty(`--a`,n),r.el.style.setProperty(`--v`,n),r.el.classList.toggle(`neg`,i.neg),r.lastSigned=i.neg,r.lastNorm=n)}else if(h.has(e))r.el.style.setProperty(`--v`,0);else{let i=S(e,t);Number.isFinite(r.rangeMin)||(r.rangeMin=Math.max(0,i-.08),r.rangeMax=Math.min(1,i+.08));let a=Math.min(1,n*.65);i<r.rangeMin?r.rangeMin+=(i-r.rangeMin)*a:r.rangeMin+=(i-r.rangeMin)*n*.035,i>r.rangeMax?r.rangeMax+=(i-r.rangeMax)*a:r.rangeMax+=(i-r.rangeMax)*n*.035;let o=Math.max(.12,r.rangeMax-r.rangeMin),s=.08+x((i-r.rangeMin)/o)**.82*.78,c=s>r.displayValue?.22:.1;r.displayValue+=(s-r.displayValue)*(1-Math.exp(-c*n*60)),(r.lastNorm!==i||r.lastDisplayValue!==r.displayValue)&&(r.el.style.setProperty(`--v`,r.displayValue),r.lastNorm=i,r.lastDisplayValue=r.displayValue)}if(m.has(e)&&!h.has(e)){let i=S(e,t),a=i>r.pulseValue?.32:.075;r.pulseValue+=(i-r.pulseValue)*(1-Math.exp(-a*n*60)),r.el.style.setProperty(`--v`,x(r.pulseValue));let o=r.pulseValue>.1;r.lastPulse!==o&&(r.el.classList.toggle(`active`,o),r.lastPulse=o)}if(e.endsWith(`.quarter`)&&r.dots.length){let e=Math.round(Number(t)||0);r.lastBeatIndex!==e&&(r.dots.forEach((t,n)=>t.classList.toggle(`on`,n===e)),r.lastBeatIndex=e)}}groupUpdate(e,t,n){t&&Object.entries(t).forEach(([t,r])=>this.updateFeature(`${e}.${t}`,r,n))}idleFeatureValue(e){if(h.has(e)||m.has(e))return 0;let t=0;for(let n=0;n<e.length;n+=1)t=(t*31+e.charCodeAt(n))%997;let n=t*.037,r=.42+t%7*.045,i=.18+t%5*.035,a=Math.sin(this.idleTime*r+n)*.075+Math.sin(this.idleTime*r*.43+n*1.7)*.035;return e.startsWith(`trend.`)||e.endsWith(`.energyTrend`)?a*2:x(i+a)}updateWithAudioData(e){this._isReady&&(this.updateAnalysisPanels(e,performance.now()),e&&e.audioFeature&&e.audioFeature.animation?(this.audioFeature=e.audioFeature,this.styleSnapshot=e.style||null,this.hasAudioData=e.isPlaying===!0):(this.audioFeature=O(),this.styleSnapshot=null,this.hasAudioData=!1))}requiresOfflineAudio(){return!!(this._isReady&&this.root)}render(){if(!this._isReady||!this.root||typeof document<`u`&&document.hidden)return;let e=performance.now(),t=(e-this.lastTime)/1e3,n=t>0&&t<.25?Math.min(t,.1):0;this.lastTime=e;let r=this.audioFeature&&this.audioFeature.animation?this.audioFeature:O();this.idleTime+=n,this.hasAudioData?f.forEach(([e])=>{e!==`style`&&this.groupUpdate(e,r[e]||null,n)}):this.refs.forEach((e,t)=>{t.startsWith(`style.`)||this.updateFeature(t,this.idleFeatureValue(t),n)});let i=this.hasAudioData&&this.styleSnapshot?.confidence>=.2,a=this.styleSection?.querySelector(`.sectionTitle span:last-child`),o=this.hasAudioData?i?`实时分析`:`分析中`:`等待音频`;a&&a.textContent!==o&&(a.textContent=o);for(let e of f[f.length-1][2]){let t=`style.${e}`;if(i)this.updateFeature(t,this.styleSnapshot[e],n);else{let e=this.refs.get(t);e&&(e.val.textContent=`—`,e.lastText=``,e.el.style.setProperty(`--v`,0),e.lastNorm=NaN,e.displayValue=0)}}this.heroEnergy.textContent=(r.animation?.energy||0).toFixed(2)}setMusicPlayer(e){this.musicPlayer=e}setupAnalysisPanels(){this.root.querySelector(`.analysis-history`).innerHTML=`<div class="analysis-chart-header">
        <h2>实时特征流</h2>
        <div class="analysis-controls"><label>尺度 <select id="historyScale"><option value="auto">自动</option><option value="fixed">固定 · RMS 0–1 / 趋势 ±1</option></select></label><label>历史范围 <select id="historyRange"><option value="5">5 秒</option><option value="10" selected>10 秒</option><option value="30">30 秒</option></select></label></div>
      </div>
      <output id="historyReadout" class="history-readout">移动指针查看同一时刻的特征与事件。</output><div class="matrix-history">
        <section><h3>动态包络 · RMS</h3><p>青色 快包络 · 紫色 慢包络 · 灰色 长期参考</p>
          <canvas id="historyPlot" aria-label="快慢包络与长期参考"></canvas>
          <h3>能量趋势 · RMS/s</h3><canvas id="trendPlot" aria-label="能量趋势"></canvas>
        </section>
        <section><h3>滚动热力图</h3><p>各行独立映射 · 暗→亮表示低→高 · 频率/通量为对数色阶，不能跨行比较亮度</p>
          <canvas id="heatPlot" aria-label="多特征滚动热力图"></canvas>
        </section>
      </div>
      <h3>瞬态事件流</h3><canvas id="eventPlot" aria-label="起音和频段冲击"></canvas>`,this.history=[],this.get(`historyRange`).onchange=()=>this.drawHistory(),this.get(`historyScale`).onchange=()=>this.drawHistory();for(let e of[`historyPlot`,`trendPlot`,`heatPlot`,`eventPlot`]){let t=this.get(e);t.onpointermove=e=>{let n=t.getBoundingClientRect();this.historyPointer=x((e.clientX-n.left-94)/Math.max(1,n.width-106)),this.drawHistory()},t.onpointerleave=()=>{this.historyPointer=null,this.drawHistory()}}this.get(`eventPlot`).insertAdjacentHTML(`afterend`,`<output id="eventState"></output>`)}resetAnalysisPanels(){this.history=[],this.eventHistory=[],this.historySegment=null,this.historyPointer=null,this.eventCursor=void 0,this.signalKey=null,this.signalWaveform=null,this.offlineLayer=null,this.nextAnalysisMs=0,this.lastAnalysisFrame=null,this.analysisTrack=void 0,this.analysisSession=void 0}updateAnalysisPanels(e,t){let n=e?.audioEyes;(e?.currentTrack!==this.analysisTrack||n?.sessionId!==this.analysisSession)&&(this.resetAnalysisPanels(),this.analysisTrack=e?.currentTrack,this.analysisSession=n?.sessionId),this.lastAnalysisFrame=e;let r=this.get(`pcmWaveform`),i=[n?.sessionId,n?.playbackId,n?.live?.sequence,!!e?.isPlaying,r.clientWidth,r.clientHeight,window.devicePixelRatio].join(`/`);if(i!==this.signalKey&&(this.signalKey=i,this.signalWaveform=e?.isPlaying&&n?.live?this.musicPlayer?.readLiveAudioWaveform()??null:null,this.frequencyMaxHz=this.signalWaveform?.sampleRate/2||this.frequencyMaxHz||24e3,this.drawWaveform(this.signalWaveform)),t<this.nextAnalysisMs)return;this.nextAnalysisMs=t+125;let a=this.musicPlayer?.readLiveAudioEvents(this.eventCursor);a?(a.cursor&&(this.eventCursor=a.cursor),a.status===`reset`&&(this.eventHistory=[]),a.cursor&&this.eventHistory.push(...a.events.map(e=>({...e,playbackId:a.cursor.playbackId}))),this.eventHistory=this.eventHistory.slice(-2048),this.write(`eventState`,`事件读取 ${a.status} · 本次缺失 ${a.missed??0}`)):this.write(`eventState`,`等待有效事件。`),this.updateHistory(n,e?.playback?.seeking),this.drawOfflineTimeline(n,e?.playback?.duration)}redrawAnalysisPanels(){this.root&&(this.drawWaveform(this.signalWaveform),this.drawHistory(),this.drawOfflineTimeline(this.lastAnalysisFrame?.audioEyes,this.lastAnalysisFrame?.playback?.duration))}observeShellBounds(){let e=[document.getElementById(`info`),document.getElementById(`visualizationSelector`),this.settingsButton].filter(Boolean),t=document.querySelector(`.dock-bar`);this.updateShellBounds=()=>{let n=this.root.parentElement?.getBoundingClientRect();if(!n)return;let r=Math.max(n.top,...e.filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect().bottom)),i=t?.getClientRects().length?t.getBoundingClientRect().top:n.bottom;this.root.style.setProperty(`--shell-top`,Math.max(0,r-n.top)+`px`),this.root.style.setProperty(`--shell-bottom`,Math.max(0,n.bottom-i)+`px`),this.redrawAnalysisPanels()},this.shellObserver=new ResizeObserver(this.updateShellBounds);for(let n of[...e,t,this.root.parentElement])n&&this.shellObserver.observe(n);window.addEventListener(`resize`,this.updateShellBounds),this.updateShellBounds()}updateHistory(e,t){let n=e?.playbackId;n!=null&&n!==this.historySegment&&(this.history=[],this.historySegment=n);let r=e?.live,i=this.history.at(-1);if((!e||t)&&(this.history=[],this.historySegment=null),!t&&r&&r.timeSec!==i?.time)for(this.history.push({...r.values,...r.dynamics.envelope,time:r.timeSec});this.history.length>512||r.timeSec-this.history[0].time>30;)this.history.shift();this.drawHistory()}chart(e,t){let n=this.get(e),r=n.clientWidth;if(r<120)return null;let i=Math.min(window.devicePixelRatio||1,2),a=Math.round(r*i),o=Math.round(t*i);n.width!==a&&(n.width=a),n.height!==o&&(n.height=o);let s=n.getContext(`2d`);if(!s)return null;s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,r,t);let c=getComputedStyle(this.root);return s.font=Math.round(parseFloat(c.fontSize)*.875)+`px `+c.fontFamily,s.fillStyle=`#b7c9de`,s.strokeStyle=`#34465d`,{ctx:s,width:r,height:t}}drawHistory(){let e=Number(this.get(`historyRange`).value),t=this.history.at(-1)?.time??0,n=t-e,r=this.history.filter(e=>e.time>=n),i=(t,r,i)=>{r=this.get(t).clientHeight||r;let a=this.chart(t,r);if(!a)return;let{ctx:o,width:s}=a,c=s-12,l=r-22;if(i(o,t=>94+(t-n)/e*(c-94),94,c,l),this.historyPointer!=null){let e=94+this.historyPointer*(c-94);o.strokeStyle=`#edf4ff`,o.beginPath(),o.moveTo(e,4),o.lineTo(e,l),o.stroke()}o.fillStyle=`#b7c9de`,o.fillText(`−`+e+` s`,94,r-4),o.fillText(`现在`,c-24,r-4)},a=(e,t,n)=>(i,a,o,s,l)=>{let u=e=>l-x((e-t)/(n-t))*(l-12);for(let e of new Set([t,0,n]))i.strokeStyle=`#34465d`,i.beginPath(),i.moveTo(o,u(e)),i.lineTo(s,u(e)),i.stroke(),i.fillText(c(e,2),4,u(e)+4);for(let[t,n]of e){i.strokeStyle=n,i.beginPath();let e=-1/0;for(let n of r)n.time-e>.35?i.moveTo(a(n.time),u(n[t])):i.lineTo(a(n.time),u(n[t])),e=n.time;i.stroke()}},o=this.get(`historyScale`).value===`fixed`,s=o?1:Math.max(.01,...r.map(e=>Math.max(e.fast,e.slow,e.baseline))),u=o?1:Math.max(.01,...r.map(e=>Math.abs(e.trend))),f=this.historyPointer==null?null:n+e*this.historyPointer,p=f==null?null:r.reduce((e,t)=>!e||Math.abs(t.time-f)<Math.abs(e.time-f)?t:e,null),m=p?this.eventHistory.filter(e=>e.playbackId===this.historySegment&&Math.abs(e.timeSec-p.time)<=.125):[];this.write(`historyReadout`,p?`${c(p.time,2)} s · RMS ${c(p.rms)} · 快/慢 ${c(p.fast)} / ${c(p.slow)} · 趋势 ${c(p.trend)} RMS/s · 低/中/高 ${l(p.bass)} / ${l(p.mid)} / ${l(p.high)} · 附近事件 ${m.length}`:`移动指针查看同一时刻的特征与事件。`),i(`historyPlot`,106,a([[`fast`,`#77e6ef`],[`slow`,`#bda2ff`],[`baseline`,`#8192a8`]],0,s)),i(`trendPlot`,90,a([[`trend`,`#ffc181`]],-u,u)),i(`heatPlot`,260,(e,n,i,a,o)=>{let s=(o-4)/d.length,l={bass:193,mid:266,high:326};d.forEach(([i,o,u],d)=>{let f=4+d*s,p=i===`flux`?Math.max(1,...r.map(e=>e.flux)):u>1&&this.frequencyMaxHz||u;e.fillStyle=`#b7c9de`,e.fillText(o,2,f+12),e.fillText(i===`flux`?`≤`+c(p,1):p>1?`≤`+c(p/1e3,1)+`k Hz`:`0–1`,2,f+25),r.forEach((o,c)=>{let m=o[i];if(!Number.isFinite(m))return;let h=x(u>1||i===`flux`?Math.log1p(m)/Math.log1p(p):m/p),g=r[c+1]?.time??t,_=n(o.time),v=Math.min(a,n(Math.min(g,o.time+.14)));e.fillStyle=`hsl(`+(l[i]??195+d*11)+` 72% `+(11+h*62)+`%)`,e.fillRect(_,f,Math.max(1,v-_),s-1)})})}),i(`eventPlot`,112,(e,r,i,a,o)=>{let s=[[`onset`,`起音`,`#ffc181`],[`bass`,`低频冲击`,`#72d0e3`],[`mid`,`中频冲击`,`#a982e3`],[`high`,`高频冲击`,`#e9a6ca`]];s.forEach(([c,l,u],d)=>{let f=(d+.5)*o/s.length;e.fillStyle=u,e.fillText(l,2,f+4),e.fillRect(i,f,a-i,1);for(let i of this.eventHistory){if(i.playbackId!==this.historySegment||i.timeSec<n||i.timeSec>t||(i.kind===`onset`?`onset`:i.band)!==c)continue;let a=i.kind===`onset`?4:2+4*x(i.strength);e.beginPath(),e.arc(r(i.timeSec),f,a,0,Math.PI*2),e.fill()}})})}drawOfflineTimeline(e,t){let n=e?.offline;this.write(`offlineState`,e?.input===`file`?n?`分析状态 ${n.status} · 拍轨 ${n.rhythm?.status??`等待`} · 结构 ${n.structure?.status??`等待`} · 覆盖 ${u(n.analyzedRanges)}`:`等待整曲分析。`:`本地文件模式提供整曲分析。`);let r=this.chart(`offlinePlot`,132);if(!r)return;let{ctx:i,width:a,height:o}=r;if(e?.input!==`file`||!n||!Number.isFinite(t)||t<=0){i.fillText(`播放本地音频文件后可查看整曲时间轴。`,8,22);return}let{offline:s,timeSec:l}=e,d=a-12,f=e=>66+x(e/t)*(d-66),p=[e.sessionId,s.revision,t,a,o,this.get(`offlinePlot`).width,this.get(`offlinePlot`).height].join(`/`);if(this.offlineLayer?.key!==p){let e=document.createElement(`canvas`);e.width=this.get(`offlinePlot`).width,e.height=this.get(`offlinePlot`).height;let t=e.getContext(`2d`);if(!t)return;let n=e.width/a;t.setTransform(n,0,0,n,0,0),t.font=i.font;let r=[[`跟踪拍`,s.rhythm?.beats,`#72d0e3`],[`推断拍`,s.rhythm?.inferredBeats,`#a982e3`],[`起音`,s.onsets,`#ffc181`],[`结构边界`,s.structure?.boundaries,`#e9a6ca`]];t.fillStyle=`#254055`;for(let[e,n]of s.rhythm?.analyzedRanges??s.analyzedRanges)t.fillRect(f(e),4,f(n)-f(e),4);r.forEach(([e,n,r],i)=>{let a=23+i*24;t.fillStyle=`#27384b`,t.fillRect(66,a,d-66,1),t.fillStyle=r,t.fillText(e,4,a+4);for(let e of n??[])t.fillRect(f(e.timeSec),a-6,1,13)}),this.offlineLayer={key:p,canvas:e}}i.drawImage(this.offlineLayer.canvas,0,0,a,o),Number.isFinite(l)&&(i.fillStyle=`#edf4ff`,i.fillRect(f(l),4,2,101)),i.fillStyle=`#b7c9de`,i.fillText(`0 s`,66,o-5);let m=c(t,1)+` s`;i.fillText(m,d-i.measureText(m).width,o-5)}drawWaveform(e){let t=this.chart(`pcmWaveform`,this.get(`pcmWaveform`).clientHeight);if(!t)return;let{ctx:n,width:r,height:i}=t;this.write(`waveformInfo`,e?`PCM · ${e.channels.length} 声道叠加 · ±1 振幅 · 窗口 ${c(Math.max(0,(e.channels[0]?.length??0)-1)*e.sampleStepSec*1e3,1)} ms · ${e.channels.map((e,t)=>`CH`+(t+1)).join(` / `)}`:`PCM · 等待有效波形`);let a=i-14;for(let e of[-1,0,1]){let t=14+(1-e)*(a-14)/2;n.fillStyle=`#34465d`,n.fillRect(30,t,r-30,1),n.fillStyle=`#b7c9de`,n.fillText(e>0?`+1`:String(e),2,t+4)}e?.channels.forEach((e,t)=>{n.strokeStyle=`hsl(`+(185+t*71)%360+` 84% 70%)`,n.fillStyle=n.strokeStyle,n.fillText(`CH`+(t+1),38+t*50,12),n.beginPath(),e.forEach((t,i)=>{let o=30+i*(r-30)/Math.max(1,e.length-1),s=14+(1-t)*(a-14)/2;i?n.lineTo(o,s):n.moveTo(o,s)}),n.stroke()})}write(e,t){let n=this.get(e);n.textContent!==t&&(n.textContent=t)}get(e){return this.root.querySelector(`#`+e)}setupGUI(){this.guiContainer=r(`Animation64-gui-container`),i(`Animation64-gui-container`),this.guiContainer.id=`Animation64-gui-container`,document.body.appendChild(this.guiContainer),this.gui=new e({title:`3.音频特征`,container:this.guiContainer}),this.gui.hide();let t=(e,t,n)=>e.addColor(this.settings,t).name(n).onChange(b),n=this.gui.addFolder(`低频`);t(n,`bassLow`,`低`),t(n,`bassMid`,`中`),t(n,`bassHigh`,`高`);let a=this.gui.addFolder(`中频 / 运动`);t(a,`midLow`,`低`),t(a,`midMid`,`中`),t(a,`midHigh`,`高`);let o=this.gui.addFolder(`高频 / 亮度`);t(o,`highLow`,`低`),t(o,`highMid`,`中`),t(o,`highHigh`,`高`);let s=this.gui.addFolder(`能量`);t(s,`energyLow`,`低`),t(s,`energyMid`,`中`),t(s,`energyHigh`,`高`);let c=this.gui.addFolder(`纹理 / 复杂度`);t(c,`textureLow`,`低`),t(c,`textureMid`,`中`),t(c,`textureHigh`,`高`);let l=this.gui.addFolder(`节拍 / 事件`);t(l,`eventLow`,`空闲`),t(l,`eventMid`,`命中`),t(l,`eventHigh`,`峰值`);let u=this.gui.addFolder(`趋势`);t(u,`trendNeg`,`负`),t(u,`trendZero`,`零`),t(u,`trendPos`,`正`);let d=this.gui.addFolder(`波形`);t(d,`waveLow`,`低质心`),t(d,`waveMid`,`中质心`),t(d,`waveHigh`,`高质心`),t(d,`wavePeak`,`峰值质心`),d.add(this.settings,`waveResponse`,.5,1.8,.01).name(`颜色响应`),d.add(this.settings,`waveSmooth`,.005,.12,.001).name(`颜色平滑`),d.add(this.settings,`adaptiveWave`).name(`自适应范围`);let f=this.gui.addFolder(`全局`);f.add(this.settings,`saturation`,.45,2.2,.01).name(`饱和度`),f.add(this.settings,`brightness`,.65,1.8,.01).name(`亮度`),f.add(this.settings,`colorRange`,.45,2.4,.01).name(`色彩范围`),f.add(this.settings,`glow`,0,3,.01).name(`发光`),f.add(this.settings,`colorAttack`,.02,.2,.005).name(`颜色变亮速度`),f.add(this.settings,`colorRelease`,.01,.12,.005).name(`颜色变暗速度`),f.add(this.settings,`colorDeadband`,0,.12,.005).name(`颜色死区`),d.open(),f.open(),this.gui.hide()}setupSettingsButton(){this.settingsButton=t(`Animation64-settings-button`),this.settingsButton.title=`打开控制面板`,this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.gui&&(this.guiVisible?this.gui.show():this.gui.hide())}),document.body.appendChild(this.settingsButton)}onWindowResize(){this.redrawAnalysisPanels()}resetState(){this.resetAnalysisPanels(),this.redrawAnalysisPanels(),this.audioFeature=O(),this.styleSnapshot=null,this.hasAudioData=!1,this.centroidSmooth=0,this.centroidMin=1,this.centroidMax=0,this.waveAmplitude=0,this.idleTime=0,this.refs.forEach(e=>{e.rangeMin=NaN,e.rangeMax=NaN,e.displayValue=0,e.pulseValue=0,e.colorValue=NaN,e.lastNorm=NaN,e.lastDisplayValue=NaN})}dispose(){this.shellObserver?.disconnect(),this.updateShellBounds&&window.removeEventListener(`resize`,this.updateShellBounds),this.musicPlayer=null,this.resetAnalysisPanels(),typeof document<`u`&&this._onClockVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onClockVisibilityChange),this.root&&this.root.parentNode&&this.root.parentNode.removeChild(this.root),this.guiContainer&&this.guiContainer.parentNode&&this.guiContainer.parentNode.removeChild(this.guiContainer),this.settingsButton&&this.settingsButton.parentNode&&this.settingsButton.parentNode.removeChild(this.settingsButton),n(this.settingsButton,this.guiContainer,this.gui),this._isReady=!1}};export{k as default};