# 第三方许可 / Third-Party Notices

AudioEyes 发布的网站包含下列第三方组件。各项许可只适用于对应组件，不表示 AudioEyes 原创代码、图片、音频或视频采用相同许可。

| 组件 | 版本 / 版权与许可 | 许可文本 |
| --- | --- | --- |
| SpessaSynth Lib / Core | SpessaSynth 项目，Apache-2.0 | [许可证](audio/generaluser/SpessaSynth-LICENSE.txt)、[项目](https://github.com/spessasus/spessasynth_lib) |
| GeneralUser GS 2.0.3 | S. Christian Collins，GeneralUser GS License 2.0 | [许可证及采样来源说明](audio/generaluser/LICENSE.txt)、[项目](https://github.com/mrbumpy409/GeneralUser-GS) |
| CMU Graphics Lab Motion Capture，143_35 Macarena Dance；Bruce Hahne 2010 BVH 转换 | 用于璃音连续舞蹈预览；原始数据与转换版使用说明见原文，保留来源。The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. | 原始使用说明 `cmu-mocap-READMEFIRST.txt`（本目录未附）、[BVH 来源](https://github.com/una-dinosauria/cmu-mocap/blob/master/data/143/143_35.bvh) |
| React Bits Gradient ASCII、Flux Lines、Pattern Waves、Aero Shards（程序化背景，提取绘制模块） | Copyright (c) 2026 David Haz；MIT + Commons Clause License Condition v1.0；作为 AudioEyes 应用的一部分使用。 | [LICENSE](third-party-licenses/react-bits-LICENSE.md)、[Gradient ASCII](https://www.reactbits.dev/backgrounds/gradient-ascii)、[Flux Lines](https://www.reactbits.dev/backgrounds/flux-lines) |
| 思源黑体 Source Han Sans（标题字体） | Adobe；SIL OFL 1.1。由简体中文 Bold 字重生成“音频之眼”四字 WOFF2 子集，修改版字体名称为 AudioEyes Title。版权信息见许可原文。 | [LICENSE](third-party-licenses/source-han-sans-LICENSE.txt)、[项目](https://github.com/adobe-fonts/source-han-sans) |
| 思源黑体 Source Han Sans（歌词字体） | Adobe；SIL OFL 1.1。简体中文 CN 可变字体按 Unicode 分包，保留源字体字符覆盖和 250–900 字重，修改版名称为 AudioEyes Lyrics Sans。字体按 Unicode 区段分包并按需加载。 | [LICENSE](third-party-licenses/source-han-sans-LICENSE.txt)、[项目](https://github.com/adobe-fonts/source-han-sans) |
| 思源宋体 Source Han Serif（歌词字体） | Adobe；SIL OFL 1.1。简体中文 CN 可变字体按 Unicode 分包，保留源字体字符覆盖和 250–900 字重，修改版名称为 AudioEyes Lyrics Serif。字体按 Unicode 区段分包并按需加载。 | [LICENSE](third-party-licenses/source-han-serif-LICENSE.txt)、[项目](https://github.com/adobe-fonts/source-han-serif) |
| 志莽行书 Zhi Mang Xing（歌词与镂空文字） | Copyright 2018 The Zhi Mang Xing Project Authors；SIL OFL 1.1；使用原始 TTF。 | [LICENSE](fonts/zhi-mang-xing/OFL.txt)、[项目](https://github.com/googlefonts/zhimangxing) |
| MediaPipe Tasks Vision、WASM 与 Hand Landmarker 模型 | tasks-vision 0.10.32；模型 float16/1；Google LLC；Apache-2.0。WASM 包装增加 ModuleFactory 全局导出以支持模块 Worker。 | [LICENSE](third-party-licenses/mediapipe-LICENSE)、[项目](https://github.com/google-ai-edge/mediapipe)、[模型说明](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) |
| MediaPipe Selfie Segmenter | Google，float16/1，供卡点影集本地人像分割使用。 | [模型说明](https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter) · [模型来源](https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite) |
| three-mouse-flow（基于 [artcodev/three-fluid-fx](https://github.com/artcodev/three-fluid-fx) 修改） | Copyright (c) 2026 Artem Korenevych；MIT | [LICENSE](third-party-licenses/three-mouse-flow-LICENSE)、[上游第三方声明](third-party-licenses/three-mouse-flow-THIRD_PARTY_NOTICES.md)（含 Pavel Dobryakov 的 MIT 声明） |
| Three.js | 0.185.1；Copyright © 2010-2026 three.js authors；MIT | [LICENSE](third-party-licenses/three-LICENSE) |
| lil-gui | 0.21.0；Copyright (c) 2019 George Michael Brower；MIT | [LICENSE](third-party-licenses/lil-gui-LICENSE.md) |
| music-metadata | 12.2.3；Borewit；MIT；用于播放列表内嵌封面解析 | [LICENSE](third-party-licenses/music-metadata-LICENSE.txt)、[依赖许可](third-party-licenses/music-metadata-dependencies.txt) |
| opentype.js | 1.3.4；Copyright (c) 2020 Frederik De Bleser；MIT | [LICENSE](third-party-licenses/opentype.js-LICENSE) |
| string.prototype.codepointat（opentype.js 依赖） | 0.2.1；MIT | [LICENSE](third-party-licenses/string.prototype.codepointat-LICENSE-MIT.txt) |
| tiny-inflate（opentype.js 依赖） | 1.0.3；MIT | [LICENSE](third-party-licenses/tiny-inflate-LICENSE) |
| Font Awesome Free | 7.1.0；Copyright (c) 2025 Fonticons, Inc.；字体为 SIL OFL 1.1，CSS 等非字体、非图标代码为 MIT | [完整许可文件](third-party-licenses/fontawesome-LICENSE.txt) |
| GSAP | 3.14.2；Copyright (c) 2008-2025 GreenSock；Standard “No Charge” License | [官方许可条款](https://gsap.com/community/standard-license/) |

GSAP 的许可与上述 MIT 项目不同；其包内版权标记及官方条款应一并保留和查阅。

本清单针对当前网站构建中的第三方代码和字体；访客自行加载的本地素材不属于网站发布文件。

vgpu 0.3.1：Copyright (c) 2025 Vercel, Inc.；MIT；[许可原文](third-party-licenses/vgpu-LICENSE.txt)，用于 Aero Shards WebGPU 绘制。
