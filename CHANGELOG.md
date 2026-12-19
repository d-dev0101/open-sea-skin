# Changelog

All notable changes to Open Sea Skin are documented here.

## 1.2.11 — 2026-12-19

- 官方 Harness 插件卡片使用原版海浪图标和中英文简介。详情页展示动态海面、深浅色界面对比和常用设置，预览随包提供，不需要联网加载图片。
- Add localized plugin cards and an offline animated preview to Harness. The skin, settings and browser extension behavior are unchanged.

## 1.2.10 — 2026-12-19

- 新增「节能模式」开关，适合兼跑本地模型或觉得界面卡顿的用户。启用后最高 20 FPS、渲染像素比最高 0.75，降低网格密度并跳过泛光，继续显示动态海浪。扩展将节能偏好保存在当前设备。（#33、#28）
- 核对官方 Harness 0.3.0-rc.4。官方 macOS 包内的隔离 Web 运行环境已验证安装、启用、渲染、节能切换和卸载。[兼容性记录](docs/compatibility.md)
- Add an opt-in Eco mode for the plugin and browser extension. The default sea appearance remains the same.

## 1.2.9 — 2026-11-13

### 新增 / Added

- 皮肤面板新增当前版本、「检查更新」及中英文状态。打开面板时自动检查，发现可用新版后在设置按钮上显示提示点；不会自动下载或安装。
- 官方 Harness 插件优先使用宿主的安装源与兼容性检查；「去更新」打开 Open Sea 详情页，由宿主确认更新。旧宿主、非 npm 安装与扩展/静态安装提供更新指南。
- 区分已是最新版、暂无兼容新版、当前版本领先安装源、离线失败与不支持直接更新；检查失败不会冒充最新版。
- 检查结果缓存 6 小时，手动检查可刷新；面板适配矮窗口滚动，保留原海洋效果、Logo 与设置值。

### Network / 网络说明

- 仅在打开面板或手动检查时查询版本元数据。官方插件沿用 Harness 查询；扩展/静态安装查询 GitHub 发布信息，旧宿主回退查询 npm。独立请求不附带凭据、聊天内容或页面 URL；渲染资源仍随包提供。
- GitHub 提供 1.2.9 安装包；npm 发布状态以 README / 安装指南为准，不能把源码版本当成已上架的 registry 版本。

## 1.2.8 — 2026-11-08

### 修复 / Fixed

- 修复官方桌面端进入已有对话后，输入框外层渐变与工作区玻璃重复叠加造成的深色条/白色块（#25，也覆盖 #27 的同类输入区反馈）。仅清理 `main.conversation` 内的 `data-composer-seat`，保留输入卡片圆角、气泡与代码卡片的可读背景。
- 从后台恢复时重置帧率采样窗口，避免把隐藏时间误判为 GPU 掉帧；首次初始化完成时也重新开始采样。低帧率模式的清晰度恢复阈值不再高于自身帧率上限。
- WebGL2 回退不再把系统“减少动态效果”的 20 FPS / 0.9 像素比预算提高到 30 FPS / 1.0。
- Remove the duplicated sticky-composer fade on official Desktop layouts; preserve card radii and restore the host fade on disposal. Reset timing on resume, make resolution recovery reachable at capped frame rates, and retain reduced-motion budgets on fallback.

### 兼容与说明 / Compatibility and docs

- 核对官方 Harness **0.2.2-rc.1**；使用校验过的官方 macOS 包内运行时，在隔离 profile 完成安装、真实 Web 客户端加载、皮肤调节、卸载及重启。原生 Windows 窗口尚未实测，详见[验证边界](docs/compatibility.md)。
- 补充真实 sticky gradient 回归，覆盖 macOS/Windows 页面结构、浅深色及 40%/72%/90% 玻璃，共 12 组；保留 24 组社区桌面布局回归。
- 中文优先的 README、官网和安装指南跟进官方新增的插件更新入口，区分新版更新与旧版卸载重装流程，继续说明 npm 官方源、大陆镜像及用户自定义源。
- Windows 原生标题栏色块（#27）、Mac GPU 占用与节能档（#28）、远景闪烁（#19）和独立波浪速度（#22）仍在跟进。本版不宣称这些问题全部解决，也不承诺固定耗电下降比例。

## 1.2.7 — 2026-11-01

### 修复 / Fixed

- 皮肤控制面板不再被宿主的浅色 dialog 样式染成白底白字；提高左下角按钮与说明文字对比度。感谢 #16 中的精确复现。
- 清除官方 Windows 侧栏内层重复背景，保留单层工作区玻璃；底部区域不再叠加填色。
- 按 Harness 0.2.1-rc.5 的真实 `main.conversation` 插槽适配输入卡片、消息气泡与代码卡片的专属颜色变量，保留圆角和代码高亮；不对其它插件做全局卡片覆盖。
- Keep Open Sea controls readable in either theme and restore translucent conversation surfaces on current Harness layouts.

### 优化 / Performance

- 合并波浪法线/浪峰计算，缓存重复的余弦与视线计算。部分采纳 @zdjmrq 的 #21 建议；原 PR 已由作者关闭，并未整体合并。
- WebGPU / WebGL2 均无渲染错误，固定场景最大色值差为 1/255；800 个时空/浪高样本与原公式一致。未进行 FPS 基准，不宣称固定提速比例。原海洋效果、Logo 与动态展示图保留。

### 兼容与发布 / Compatibility and delivery

- 核对官方最新发布通道 **0.2.1-rc.5**，新增可复跑的隔离运行时安装/加载/卸载检查；[测试边界与已知问题](docs/compatibility.md)。Windows 原生完整安装仍未实测。
- 新增中文优先的问题模板，更新官网与安装文档；GitHub 包和 npm 包分阶段发布时，明确哪个版本已可安装。
- npm 发布复用 GitHub 的同一份校验包，再比对 registry integrity 和 SHA-256，避免二次打包漂移。
- 远景高光闪烁（#19）与独立波浪速度（#22）仍在跟进，不计入本次已修复项。

## 1.2.6 — 2026-10-20

### 修复 / Fixed

- 将浮层背景与工作区玻璃值分离：插件广场使用的 overlay token 保持 97% 不透明度。
- 语义 dialog / alertdialog 与设置弹窗使用独立可读底色，覆盖 body portal 中的二级插件配置弹窗；不改遮罩、层级和海洋效果。感谢 #16 的复现信息。
- Keep overlay tokens and semantic modal cards legible independently of workspace glass opacity, including sibling-portalled plugin configuration dialogs.

### 验证范围 / Verification scope

- macOS / Windows 页面结构、浅深色、40% / 90% 工作区玻璃组合回归；确认工作区透明度与 shell overlay 不变，停用后样式清除。
- 核对官方 Harness 0.2.1-rc.2 安装文档及 Modal 结构。不是 Windows 原生安装或该新版完整实机兼容认证。
- 中文安装指引明确 npm 插件优先、社区市场可选、浏览器扩展不适用于桌面客户端。Logo 未修改。

## 1.2.5 — 2026-10-10

### Fixed

- Official DeepSeek Harness Desktop `0.2.0-rc.2` now paints one glass layer
  across the sidebar, conversation, and rightbar. The conversation's nested
  background no longer compounds opacity, while the composer remains readable.
- Official Desktop Settings stays opaque enough to read when workspace glass
  is set to its minimum 40%.

### Tested

- Installed the release package into an isolated official macOS Desktop
  `0.2.0-rc.2` profile with its bundled CLI and visually verified the shell.
- Added a 0.2.x shell regression fixture for macOS/Windows structure in light
  and dark modes. Windows is fixture-tested, not native Windows E2E-tested.

### Documentation

- Clarified the Desktop install path and distinguished the GitHub release from
  the older npm package currently available through registries.

## 1.2.4 — 2026-09-09

### Fixed

- Quick controls follow asynchronous Harness document-language changes in both
  Chinese and English, including accessibility labels, without losing focus or
  control state. The observer is removed on disposal. Thanks to @Max-Null for
  reporting the issue in #6; the fix lives in the shared source and all generated
  install targets.

### Documentation

- Recommend the prebuilt npm package to avoid Git transport failures during
  installation; explain why a `git ls-remote` error is not proof of a blocked
  build script (#8).

## 1.2.3 — 2026-09-07

### Fixed

- DSH Desktop advanced and extended layouts now paint a single shared glass
  background. The sidebar, conversation and details panes no longer differ
  in opacity due to transparent sidebar overrides and stacked conversation fills.
- Composer cards and dialogs retain their own backgrounds. Disabling or
  unloading Open Sea restores the desktop's original styles.

### Tested

- Desktop shell regression based on DSH Desktop Beta `2.0.5-beta.1`: 24
  combinations of layout, native material, light/dark mode and glass opacity,
  plus settings, text input, disable/re-enable and disposal in Chromium.
- The old `1.2.2` bundle fails this regression: at 40% glass the sidebar's
  effective opacity is 0%, while nested conversation fills reach 64%.

## 1.2.2 — 2026-09-01

### Added

- Quick-controls panel gains an enable toggle, an automatic day-cycle toggle,
  and a reset-to-defaults button. Disabling the skin now only tears down the
  ocean surface while keeping the button and panel, so the skin can always be
  re-enabled from the same page.
- Public npm publishing metadata and guarded release automation for DSH
  Desktop managed installation.

### Fixed

- Dragging the daylight slider now unchecks the automatic day-cycle toggle to
  match the persisted state.
- Native source integration now supports Harness `0.1.2-alpha.3` and its split
  client store, renderer, and session services.
- Browsers without WebGPU can use a capped low-end WebGL2 fallback instead of
  stopping at an unavailable screen.

## 1.2.1 — 2026-08-18

### Changed

- The Chrome/Edge extension is now Harness-only and no longer replaces the
  browser new-tab page.
- Loopback pages must match the DeepSeek Harness title, root element, and
  server-injected boot marker before the extension changes their DOM.
- Browser acceptance now proves that real Harness pages are skinned while a
  generic localhost app and an existing third-party new-tab homepage remain
  untouched.

## 1.2.0 — 2026-08-17

### Added

- A root `dsh.bundle` package that installs directly into DeepSeek Harness.
- Lower-left quick controls for wave size, daylight, glass opacity, and the
  automatic day/night cycle in the one-line DSH installation.
- A DeepSeek Harness-specific marketplace cover and four 40%-glass gallery
  animations covering dark mode, light mode, waves, and sunset.
- Host-route boundary tests for local renderer assets.

### Fixed

- Kept the native Settings dialog above the conversation composer at wide
  aspect ratios.
- Restored the lower-left Skin settings launcher and persisted every control.

## 1.1.0 — 2026-08-17

- Added the native Harness source integration, static installer, browser
  acceptance coverage, and bilingual 40%-glass gallery.

## 1.0.0 — 2026-08-14

- Initial Open Sea WebGPU showcase and Chrome/Edge extension.
