# 🔎 兼容性记录 / Compatibility

最后核对：**2026-12-19**。本次 GitHub 版本：**1.2.11**；npm / 中国大陆镜像的已验证版本仍为 **1.2.7**，发布状态见 [README](../README.md)。

## 官方 Harness 更新了吗？

截至 2026-12-19，官方发布 [Harness 0.3.0-rc.4](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.4)，本机官方 macOS 包为同一版本。

## 2026-12-19 官方 0.3.0-rc.4 回归

- 在官方 macOS 包内的隔离 Web 配置中验证 1.2.9 和 1.2.10 的命令行安装、图形化添加并启用、海洋渲染、卸载与重启。Web 界面启用后可直接加载。
- 1.2.10 另外验证节能模式切换、20 FPS 与像素比上限，以及浏览器扩展设置保存及重置。
- 1.2.11 在同一隔离环境中验证中英文插件卡片、详情页动图播放、深浅色对照图和窄窗口布局。
- 官方 Windows 原生窗口、Linux 双 V100 和本地模型并行的性能仍需要设备实测。节能模式限制渲染工作量，实际 GPU 占用取决于设备和工作负载。

## 2026-11-21 官方 0.2.2-rc.5 回归

- 校验并使用 GitHub Release 的原始 1.2.9 压缩包。在官方 macOS 包内的隔离 Web 配置中验证命令行安装、海洋渲染、40% 玻璃、版本面板、本地包更新指引、卸载和重启。
- 通过 Web 插件页安装并启用同一压缩包。插件已写入配置，刷新页面后仍未加载。重启 `dsh web`、打开新启动地址后，海洋正常显示。
- npm 官方源和中国大陆镜像当前仍提供 1.2.7。需要 1.2.9 时使用[本地包安装](install.zh.md#下载本地包备用)。
- 本次实测范围为官方 macOS 包内运行时和真实 Web 界面。Windows 原生标题栏、本机原生桌面窗口及 M3 功耗仍待各自验证。

## 2026-11-13 更新面板验证（1.2.9）

- **真实宿主与确切安装包：** 使用官方 0.2.2-rc.1 macOS 包内 CLI/Host，在全新 `DSH_HOME` 安装候选 `open-sea-skin-1.2.9.tgz`，真实 Web 客户端加载海洋成功；皮肤面板显示 1.2.9，调用真实插件管理接口，将本地包正确识别为手动更新并给出指南。卸载重启、图形化重新安装并启用也通过，无页面异常。
- **面板状态：** 最新版、发现新版、检查失败、安装源版本较旧、没有兼容新版、本地安装，以及新包已安装但当前页尚未刷新，均覆盖。中英文切换、更新提示点、打开宿主详情和外部安装指南、卸载时取消请求、迟到响应、键盘循环焦点通过。
- **小窗口：** 390×480 和 320×360 模拟窗口中面板不越界，可滚动到更新按钮。
- **检查器：** 20 项确定性测试覆盖版本比较、6 小时缓存与手动刷新、失效缓存、10 秒期限、取消、宿主服务缺失和元数据异常；完整单元测试共 48 项通过。
- **原有功能：** 扩展/静态安装回归、官网交互与加载回归、社区桌面 24 组和官方桌面 12 组布局组合通过。真实宿主另外完成 12 组主题/玻璃/平台属性检查。

**边界：真实 npm 新版本的安装确认由 Harness 插件详情页负责；本轮没有在用户日常配置中自动升级。原生 Windows 完整安装仍未实测。** UI 的“最新版”按当前安装源与兼容性判断；镜像尚未同步时，手动检查或切换官方源。旧版 Open Sea 需先升级一次，才有新面板。

## 2026-11-08 核查与修复

| 范围 | 方法与结论 |
| --- | --- |
| 现有 npm 版 1.2.7 | 下载官方 macOS arm64 0.2.2-rc.1 桌面包并核对 SHA-512；使用其中的 CLI/Host 和真实前端，在全新 `DSH_HOME` 的 `web` profile 中完成安装、WebGPU 加载、浅深色及 40%/90% 调节、卸载重启，以及图形化「添加插件 → 立即启用」。未操作日常配置。 |
| 新版官方更新入口 | 全新隔离环境先从 registry 安装 1.2.6；在真实插件详情页点击「更新到 1.2.7 → 更新」，收到「新版本已经开始运行」。核对 profile 与实际安装包均为 1.2.7，海洋重新加载成功。 |
| 最终 1.2.8 修复包 | 同一官方 rc.1 运行时另建全新 profile，使用待发布的确切 `.tgz` 重跑 CLI 安装、真实 Web 前端、12 组主题/平台属性/玻璃检查、卸载重启和图形安装启用，全部通过，无页面异常。 |
| 1.2.8 输入区修复 | 官方 fixture 加入真实 `[data-composer-seat]` sticky gradient，验证启用后只移除重复渐变，保留卡片圆角和其他插件背景；停用后恢复原渐变。macOS/Windows 结构 × 浅深色 × 40%/72%/90%，共 12 组通过。 |
| 社区桌面结构 | 原有 24 组布局/材质/明暗/玻璃组合通过。 |
| 渲染调度 | 用真实帧调度代码配合确定性时钟，验证低帧率模式降分辨率后可恢复、长时间隐藏不会污染恢复后的 FPS 采样、WebGL2 保留减少动态效果的 20 FPS/0.9 像素比预算。未把这些测试当作 Mac GPU/电池基准。 |

**边界：官方 macOS 包内 Host + 真实 Web 客户端的隔离测试，不等于本次重新完成原生 macOS Electron 窗口测试。Windows 平台属性和 DOM 布局模拟，也不等于原生 Windows 安装或标题栏验证。** 1.2.7 能安装并显示海洋，不表示新反馈的每处视觉问题都已解决。

### 本周 GitHub 反馈如何处理？

- **[#25 旧对话输入区黑边](https://github.com/d-dev0101/open-sea-skin/issues/25)：** 已复现并修复外层渐变重复叠色，纳入 1.2.8。
- **[#26 浅色面板白底白字](https://github.com/d-dev0101/open-sea-skin/issues/26)：** 报告使用 1.2.6；1.2.7 已排除皮肤面板被宿主 dialog 样式覆盖。建议先更新至已发布的 1.2.7，保留问题等待反馈。默认不透明度建议已记录，不自动改写用户已保存的值。
- **[#27 Windows 标题栏色块](https://github.com/d-dev0101/open-sea-skin/issues/27)：** 其输入区叠色与 #25 一起处理；原生窗口按钮底色仍待 Windows 实机验证。没有采用固定海洋 RGB 猜测或广泛覆盖所有子元素的方案。
- **[#28 Mac GPU 占用 / 节能模式](https://github.com/d-dev0101/open-sea-skin/issues/28)：** 已修复调度和预算中的可确定问题，但用户报告的 GPU 数值并非维护者复测结果。本版尚未新增节能档，不声称已解决发热或固定降低多少功耗。
- **[#29 天文 / 星空模块建议](https://github.com/d-dev0101/open-sea-skin/issues/29)：** 提议者已将实验版本作为独立插件发布并关闭该 Issue。Open Sea 仍以兼容性和能耗为优先。

下一轮优先考虑可独立选择的节能档及不同硬件实测；再精简新版插件详情页中的安装后帮助（当前会展开整篇 README）。保持动态海洋和现有视觉风格，避免把性能调节与波浪速度、系统减少动态效果混在一起。

## 2026-11-01 历史验证（1.2.7 / Harness 0.2.1-rc.5）

| 范围 | 方法与结论 |
| --- | --- |
| 官方 macOS 包内运行时 | 下载官方 rc.5 桌面包并核对 SHA-512；使用其中的 CLI、pnpm 与真实前端资源，在全新 `DSH_HOME` 安装插件、启动 Host、加载页面、卸载后重启。没有改动日常配置或会话。 |
| 官方桌面安装链路 | 另外创建全新 `desktop` profile，使用 rc.5 内置 pnpm **11.28.5** 安装本地 `.tgz`；真实 Desktop Host 启动后海洋资源 HTTP 200、WebGPU 就绪，卸载成功。未启动原生 Electron 窗口。 |
| 真实 Harness 页面 | Chromium 中运行 rc.5 的真实客户端，海洋 WebGPU 就绪；检查浅深色、40%/90% 玻璃、皮肤控制面板与聊天输入卡片。不是仅靠自制页面判断兼容。 |
| 官方桌面布局回归 | macOS / Windows DOM 结构 × 浅深色 × 40%/90%，共 8 组；覆盖侧栏内部填色、`main.conversation`、底部、主设置及独立弹窗。 |
| 社区桌面布局回归 | 保留 DSH Desktop Beta `2.0.5-beta.1` 的 24 组布局/材质/明暗/玻璃组合。 |
| 浏览器扩展与静态安装 | 验证识别 Harness、控制与保存、停用/卸载，以及普通 localhost 页面和已有新标签页不受影响。 |
| 海洋计算 | 800 个时空/浪高样本对比原公式；WebGPU 与 WebGL2 固定场景截图最大通道差 1/255，无 Shader 错误。未做 FPS 提速百分比承诺。 |

**边界：这次没有完成原生 Windows 桌面端安装，也没有把 Chromium 中的平台属性模拟称作原生 Mac/Windows 窗口测试。** 历史上已完成官方 macOS Desktop `0.2.0-rc.2` 的隔离安装与目视验证。原生源码集成的旧基线仍为 `0.1.2-alpha.3` / `dd6322d60`，与推荐的 npm 插件路径不同。

## 安装源核验（1.2.7，2026-11-01）

**1.2.7 已发布至 npm，中国大陆镜像也已同步。** 2026-11-01 发布后重新核验：

| 安装源 | 安装目标 | 核验结果 |
| --- | --- | --- |
| npm 官方源 `https://registry.npmjs.org/` | `open-sea-skin@1.2.7` | 元数据与下载 HTTP 200；全新目录、独立缓存安装成功 |
| 中国大陆镜像 `https://registry.npmmirror.com/` | `open-sea-skin@1.2.7` | 元数据与下载 HTTP 200；全新目录、独立缓存安装成功 |

两处 `latest` 均为 **1.2.7**，压缩包均为 **400,829 字节**，SHA-512 integrity 校验通过，并与 GitHub Release 的原始压缩包逐字节一致。SHA-256：`2da120caef2bd120a1ccee8d40929515339a8f0aada1124ea85084b6370ba586`。安装测试使用 `--ignore-scripts`，未修改日常 Harness 配置。

此前同日、发布前的记录是两处 `latest` 为 1.2.6、1.2.7 返回 404；该状态已由本次发布后核验更新。

真实 rc.5 Web 插件页还通过了「添加插件 → 本地 `.tgz` 完整路径 → 安装 → 立即启用 → 海洋加载」流程。自定义源是用户填写的 npm registry，不是第三个固定镜像；可用性取决于该源是否提供本包及其认证要求。[三个选项的填写方式](install.zh.md#三种安装源如何填写)

## 前次修复与其他跟进项

- ✅ **#16：** 修复浅色皮肤面板白底白字、Windows 内层侧栏叠色；适配 rc.5 聊天输入卡片、气泡、代码卡片的专属颜色变量。保留圆角、代码高亮与宿主弹窗的可读底色。
- ✅ **#20 / #21 部分建议：** 复用波浪法线/浪峰与视线计算。原 PR 已由作者关闭；只吸收经视觉回归的部分，未宣称整包合并。
- 🔎 **[#19 远景闪烁](https://github.com/d-dev0101/open-sea-skin/issues/19)：** 高频法线与窄高光存在混叠风险，仍需动态 A/B 与不同分辨率实测，本版未解决。
- 💡 **[#22 波浪速度](https://github.com/d-dev0101/open-sea-skin/issues/22)：** 已记录，后续需要连续相位计时与各安装路径设置同步，本版未新增。

界面适配继续优先使用语义 `data-*` 边界及官方颜色变量。旧版 hash 选择器只作为兼容回退，并不保证未来每次 Harness 改版自动兼容。

## 复跑验证

```sh
npm ci
npm run build
npm run check
OSS_HEADLESS=1 npm run test:updates
OSS_HEADLESS=1 npm run test:browser
OSS_HEADLESS=1 npm run test:desktop
OSS_HEADLESS=1 npm run test:website
```

真实运行时的隔离测试使用 [`scripts/harness-compatibility.mjs`](../scripts/harness-compatibility.mjs)，具体输入见文件开头。需要自行提供已核验的官方运行时和待测包。此检查不自动下载或启动用户的日常桌面应用。

📋 更新后遇到问题，请使用[中文问题模板](https://github.com/d-dev0101/open-sea-skin/issues/new?template=bug.yml)，附系统、Harness/Open Sea 版本、安装路径与脱敏截图。先停用皮肤比较现象，不要删除整个配置、会话或锁文件。

## English scope

Harness **0.2.2-rc.5** was checked on November 21 with the exact GitHub 1.2.9 archive in the official macOS Web runtime. GUI installation persisted the enabled plugin, which started rendering after a Web host restart. The November 8 checks used **0.2.2-rc.1**. The official packaged macOS runtime was exercised in an isolated `web` profile with npm 1.2.7, including CLI and graphical install/enable, actual Web client rendering, controls, uninstall and restart. The 1.2.8 fixes add sticky-composer gradient regressions and deterministic scheduling tests. **Native Windows Desktop E2E, native caption color correctness and a new complete native macOS GUI run are not claimed.** Registry-installed plugins can now update in the official manager; local archives still require manual replacement. Windows caption blocks, Mac GPU usage, distant highlight aliasing and independent wave speed remain tracked separately.
