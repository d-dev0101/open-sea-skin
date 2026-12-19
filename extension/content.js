// GENERATED from shared sources. Run npm run build after editing shared sources.
{
const OPEN_SEA_VERSION = "1.2.10";
// Open Sea Skin shared host-page controller.
//
// This file intentionally has no import/export statements: the release build
// concatenates it with either the Chrome storage adapter or the localStorage
// adapter, so both installation paths run the same DOM, glass and a11y code.
(function registerOpenSeaSkinCore(global) {
  'use strict';

  const IDS = Object.freeze({
    frame: '__open-sea-skin__',
    glass: '__open-sea-skin-glass__',
    uiStyle: '__open-sea-skin-glass__-ui',
    button: '__open-sea-skin-btn__',
    panel: '__open-sea-skin-panel__',
  });

  const DEFAULTS = Object.freeze({
    enabled: true,
    sea: 45,
    time: 55,
    glass: 72,
    autoCycle: true,
    eco: false,
  });

  const COPY = Object.freeze({
    zh: {
      button: '海洋皮肤设置',
      close: '关闭',
      sea: '波浪大小',
      time: '日光',
      glass: '玻璃不透明度',
      enable: '启用海洋皮肤',
      autoCycle: '自动昼夜循环',
      eco: '节能模式',
      ecoNote: '减少海洋的 GPU 占用，适合同时运行本地模型。切换时会重载海面。',
      reset: '恢复默认',
      resetNote: '恢复全部默认设置（波浪 45 / 日光 55 / 玻璃 72 / 自动循环开 / 节能关）',
      note: '调节即时生效并自动保存；手动设定「日光」后会停止自动昼夜循环。',
      version: '当前版本', check: '检查更新', checking: '正在检查…',
      updateIdle: '打开面板时检查更新', updateCurrent: '已是当前安装源的最新版',
      updateAvailable: '发现新版本', updateAhead: '当前版本高于安装源版本',
      updateError: '暂时无法检查更新，请重试', updateUnsupported: '此安装方式请查看更新指南', updateUnavailable: '暂无兼容的新版',
      updateRestart: '新版本已安装，刷新页面或重启 Harness 后生效',
      updateAction: '去更新', updateGuide: '更新指南',
      updateManual: '在「插件」中打开 Open Sea 详情，检查可用更新。',
      times: ['黄昏', '金色时刻', '下午', '正午'],
    },
    en: {
      button: 'Open Sea skin settings',
      close: 'Close',
      sea: 'Sea state',
      time: 'Daylight',
      glass: 'Glass opacity',
      enable: 'Enable Open Sea skin',
      autoCycle: 'Automatic day cycle',
      eco: 'Eco mode',
      ecoNote: 'Reduce GPU work while running local models. Switching reloads the ocean.',
      reset: 'Reset to defaults',
      resetNote: 'Restore all defaults (sea 45 / daylight 55 / glass 72 / auto cycle on / Eco off)',
      note: 'Changes apply immediately and save automatically. Setting daylight manually stops the automatic day cycle.',
      version: 'Installed', check: 'Check updates', checking: 'Checking…',
      updateIdle: 'Checks when this panel opens', updateCurrent: 'Up to date for this source',
      updateAvailable: 'Update available', updateAhead: 'Installed version is newer than the source',
      updateError: 'Could not check for updates. Try again.', updateUnsupported: 'See the guide for this installation', updateUnavailable: 'No compatible update available',
      updateRestart: 'New version installed. Reload the page or restart Harness to apply.',
      updateAction: 'Update', updateGuide: 'Update guide',
      updateManual: 'Open Open Sea in Plugins to review available updates.',
      times: ['Dusk', 'Golden hour', 'Afternoon', 'Midday'],
    },
  });

  const WAVE_ICON = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
  <path d="M1.5 8.5c1.2-1.7 2.4-1.7 3.6 0s2.4 1.7 3.6 0 1.9-1.2 3-0.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M1.5 12c1.2-1.4 2.4-1.4 3.6 0s2.4 1.4 3.6 0 1.9-1 3-.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>
</svg>`;

  function clamp(value, min, max, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
  }

  function normalize(raw) {
    return {
      enabled: raw.enabled !== false,
      sea: clamp(raw.sea, 0, 100, DEFAULTS.sea),
      time: clamp(raw.time, 0, 100, DEFAULTS.time),
      glass: clamp(raw.glass, 40, 90, DEFAULTS.glass),
      autoCycle: raw.autoCycle !== false,
      eco: raw.eco === true,
    };
  }

  function selectCopy(locale) {
    const requested = locale || document.documentElement.lang || navigator.language || 'en';
    return requested.toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
  }

  function timeLabel(copy, value) {
    const t = value / 100;
    if (t < 0.12) return copy.times[0];
    if (t < 0.30) return copy.times[1];
    if (t < 0.62) return copy.times[2];
    return copy.times[3];
  }

  function alpha(value) {
    return Number(value.toFixed(2));
  }

  function glassCss(glass) {
    const light = glass / 100;
    const dark = Math.max(0.40, light - 0.12);
    return `
/* Open Sea Skin: one translucent shell; nested fills must not compound. */
body {
  background: transparent !important;
  --dsw-alias-bg-base: rgba(255, 255, 255, ${alpha(light)}) !important;
  --dsw-alias-bg-layer-1: rgba(255, 255, 255, ${alpha(light)}) !important;
  --dsw-alias-bg-layer-2: rgba(255, 255, 255, ${alpha(light)}) !important;
  --dsw-alias-bg-layer-3: rgba(255, 255, 255, ${alpha(light)}) !important;
  --dsw-alias-bg-module-platform: rgba(245, 246, 247, ${alpha(light + 0.02)}) !important;
  --dsw-alias-bg-multi-select: rgba(245, 246, 247, ${alpha(light + 0.02)}) !important;
  --dsw-alias-bg-overlay: rgba(233, 236, 242, .97) !important;
  --dsw-specific-sidebar-fill: rgba(249, 250, 251, ${alpha(Math.max(0.36, light - 0.04))}) !important;
  --dsw-specific-selector: rgba(245, 246, 247, ${alpha(light + 0.02)}) !important;
}
body[data-ds-dark-theme] {
  --dsw-alias-bg-base: rgba(9, 12, 16, ${alpha(dark)}) !important;
  --dsw-alias-bg-layer-1: rgba(12, 16, 22, ${alpha(dark)}) !important;
  --dsw-alias-bg-layer-2: rgba(16, 20, 27, ${alpha(dark)}) !important;
  --dsw-alias-bg-layer-3: rgba(20, 25, 33, ${alpha(dark)}) !important;
  --dsw-alias-bg-module-platform: rgba(13, 17, 23, ${alpha(dark + 0.02)}) !important;
  --dsw-alias-bg-multi-select: rgba(13, 17, 23, ${alpha(dark + 0.02)}) !important;
  --dsw-alias-bg-overlay: rgba(18, 22, 30, .97) !important;
  --dsw-specific-sidebar-fill: rgba(11, 15, 21, ${alpha(Math.max(0.35, dark - 0.05))}) !important;
  --dsw-specific-selector: rgba(13, 17, 23, ${alpha(dark + 0.02)}) !important;
}
/* DSH Desktop owns a different shell: its transparent sidebar and two
   independently painted conversation layers otherwise produce uneven glass.
   Paint the shared frame once. Only shell roots lose their fill; cards,
   composer, menus and the sibling overlay keep their own theme tokens. */
body:is([data-dsh-desktop-mode="advanced"], [data-dsh-desktop-mode="extended"]) .dshDesktopFrame {
  background: var(--dsw-alias-bg-base) !important;
}
body:is([data-dsh-desktop-mode="advanced"], [data-dsh-desktop-mode="extended"]) .dshDesktopSidebarSurface {
  --dsw-specific-sidebar-fill: transparent !important;
}
body:is([data-dsh-desktop-mode="advanced"], [data-dsh-desktop-mode="extended"]) :is(
  .dshDesktopSidebarSurface,
  .dshDesktopConversationSurface,
  .dshDesktopDetailsSurface,
  .dshDesktopMacCaptionRow,
  .dshDesktopWindowsCaptionRow,
  .dshDesktopConversationSurface > *,
  .dshDesktopConversationSurface [data-phase="hero"],
  .dshDesktopConversationSurface [data-phase="active"],
  .dshDesktopConversationSurface [data-phase="settling"],
  .dshDesktopDetailsSurface > *
) {
  background: transparent !important;
}
/* Official Harness Desktop 0.2.x uses a different AppFrame from the
   community desktop wrapper. Its sidebar, center, conversation and docked
   rightbar each paint a surface; translucent paints compound into a much
   darker center. The shell overlay is a stable AppFrame marker, while the
   platform attributes keep this adjustment out of ordinary Harness Web. */
html:is([data-platform="darwin"], [data-windows-titlebar]) body #root div:has(> [data-shell-overlay]) {
  background: var(--dsw-alias-bg-base) !important;
}
/* The sidebar slot contains another SidebarRoot fill on Windows. Clear its
   token at this semantic boundary instead of targeting a CSS-module hash. */
html:is([data-platform="darwin"], [data-windows-titlebar]) body #root div:has(> [data-shell-overlay]) > :first-child [data-slot="sidebar"] {
  --dsw-specific-sidebar-fill: transparent !important;
}
html:is([data-platform="darwin"], [data-windows-titlebar]) body #root div:has(> [data-shell-overlay]) > :is(:first-child, :nth-child(2), [data-rightbar-col], [data-shell-bottom]),
html:is([data-platform="darwin"], [data-windows-titlebar]) body #root div:has(> [data-shell-overlay]) > :nth-child(2) [data-phase],
html:is([data-platform="darwin"], [data-windows-titlebar]) body #root [data-rightbar-col] [data-dockkit-host="dock"] > [data-dockkit-content] {
  background: transparent !important;
}
html[data-windows-titlebar] body #root div:has(> [data-shell-overlay])::before {
  background: transparent !important;
}
/* The active conversation's sticky composer seat adds a bg-base gradient
   behind the input card. The shared desktop frame already paints that glass;
   clear only this semantic seat, keeping the card's own surface and radius. */
html:is([data-platform="darwin"], [data-windows-titlebar]) body #root [data-slot="main.conversation"] [data-composer-seat] {
  background: transparent !important;
}
/* Harness 0.2.1 uses dedicated tokens for composer, message bubbles and tool /
   code cards. Limit these to the conversation slot: settings and other plugin
   interfaces retain their original surfaces, radii and syntax highlighting. */
body [data-slot="main.conversation"] {
  --dsw-specific-input-major: var(--dsw-alias-bg-layer-1) !important;
  --dsw-specific-bubble: var(--dsw-alias-bg-layer-2) !important;
  --dsw-alias-markdown-code-block: var(--dsw-alias-bg-layer-1) !important;
  --dsw-alias-markdown-code-block-banner: var(--dsw-alias-bg-layer-2) !important;
}
/* Modal cards can be independent body portals, including second-level plugin
   configuration. Protect semantic dialog surfaces, not the full-screen mask
   or shell overlay. Open Sea's own dialog already supplies dark glass and light
   text in either theme; the host light fill would make it white on white. */
body :is([data-shortcut-modal="settings"], [role="dialog"], [role="alertdialog"]):not(#${IDS.panel}) {
  background: rgba(250, 251, 253, .97) !important;
}
body[data-ds-dark-theme] :is([data-shortcut-modal="settings"], [role="dialog"], [role="alertdialog"]):not(#${IDS.panel}) {
  background: rgba(24, 28, 35, .97) !important;
}
/* Legacy Harness builds: these CSS-module hashes are best-effort fallbacks. */
.wSkVaW_root,
.pI_x6G_sidebarCol,
.hHd-Xa_root {
  background: transparent !important;
}`;
  }

  function uiCss() {
    return `
#${IDS.button} {
  position: fixed; z-index: 6000; width: 34px; height: 34px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 10px; border: 1px solid rgba(255,255,255,.22);
  background: rgba(12,16,22,.78); backdrop-filter: blur(14px) saturate(130%);
  color: #c5dce3; cursor: pointer; padding: 0;
  transition: color .18s ease, border-color .18s ease, background .18s ease, box-shadow .18s ease, transform .1s ease;
}
#${IDS.button}:hover { color:#8fe9e4; border-color:rgba(143,233,228,.5); background:rgba(16,22,30,.88); }
#${IDS.button}.active { color:#dafdfb; border-color:rgba(143,233,228,.55); background:rgba(16,32,38,.92); box-shadow:0 0 14px rgba(143,233,228,.25); }
#${IDS.button}:active { transform:scale(.94); }
#${IDS.button}:focus-visible, #${IDS.panel} button:focus-visible, #${IDS.panel} input:focus-visible { outline:2px solid rgba(143,233,228,.7); outline-offset:2px; }
#${IDS.panel} {
  position:fixed; z-index:6001; width:284px; padding:16px;
  border-radius:16px; border:1px solid rgba(255,255,255,.14);
  background:rgba(10,14,20,.82); backdrop-filter:blur(22px) saturate(140%);
  box-shadow:0 18px 50px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.1);
  color:#eef4f6; font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;
  display:none; box-sizing:border-box; max-width:calc(100vw - 24px); overflow-y:auto;
}
#${IDS.panel}.open { display:block; }
#${IDS.panel} .oss-title { display:flex; align-items:center; justify-content:space-between; font-size:11px; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.6); margin-bottom:14px; }
#${IDS.panel} .oss-mark, #${IDS.panel} .oss-value { color:#8fe9e4; }
#${IDS.panel} .oss-close { background:none; border:0; color:rgba(255,255,255,.55); font-size:18px; line-height:1; cursor:pointer; padding:3px 6px; border-radius:6px; }
#${IDS.panel} .oss-close:hover { color:#fff; background:rgba(255,255,255,.08); }
#${IDS.panel} .oss-row { margin-top:13px; }
#${IDS.panel} .oss-head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; margin-bottom:9px; font-size:11px; letter-spacing:.1em; color:rgba(255,255,255,.7); }
#${IDS.panel} .oss-value { font-variant-numeric:tabular-nums; }
#${IDS.panel} input[type='range'] { appearance:none; display:block; width:100%; height:14px; margin:0; padding:0; background:transparent; cursor:pointer; }
#${IDS.panel} input[type='range']::-webkit-slider-runnable-track { height:3px; border-radius:2px; background:rgba(255,255,255,.2); }
#${IDS.panel} input[type='range']::-webkit-slider-thumb { appearance:none; width:14px; height:14px; margin-top:-5.5px; border:0; border-radius:50%; background:#8fe9e4; box-shadow:0 0 10px rgba(143,233,228,.75); }
#${IDS.panel} input[type='range']::-moz-range-track { height:3px; border-radius:2px; background:rgba(255,255,255,.2); }
#${IDS.panel} input[type='range']::-moz-range-thumb { width:14px; height:14px; border:0; border-radius:50%; background:#8fe9e4; box-shadow:0 0 10px rgba(143,233,228,.75); }
#${IDS.panel} .oss-note { margin-top:13px; font-size:10px; line-height:1.7; color:rgba(255,255,255,.6); }
#${IDS.panel} .oss-eco-note { margin:0 0 13px; }
#${IDS.panel} .oss-switch { display:flex; align-items:center; justify-content:space-between; gap:12px; }
#${IDS.panel} .oss-switch label { font-size:11px; color:rgba(255,255,255,.7); }
#${IDS.panel} .oss-switch input[type='checkbox'] { width:15px; height:15px; margin:0; accent-color:#8fe9e4; cursor:pointer; }
#${IDS.panel} .oss-reset { width:100%; margin-top:4px; padding:7px 0; border-radius:8px; border:1px solid rgba(255,255,255,.14); background:rgba(255,255,255,.06); color:#eef4f6; font-size:11px; cursor:pointer; transition:background .15s ease, border-color .15s ease; }
#${IDS.panel} .oss-reset:hover { background:rgba(143,233,228,.12); border-color:rgba(143,233,228,.4); }
#${IDS.panel} .oss-updates { border-top:1px solid rgba(255,255,255,.14); margin-top:14px; padding-top:12px; font-size:11px; line-height:1.6; }
#${IDS.panel} .oss-version-row { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; }
#${IDS.panel} .oss-version { color:rgba(255,255,255,.7); font-variant-numeric:tabular-nums; }
#${IDS.panel} .oss-check, #${IDS.panel} .oss-update-action { border:1px solid rgba(143,233,228,.3); border-radius:7px; padding:6px 10px; background:rgba(143,233,228,.08); color:#b6f2ee; cursor:pointer; font:inherit; }
#${IDS.panel} .oss-check:hover, #${IDS.panel} .oss-update-action:hover { background:rgba(143,233,228,.16); }
#${IDS.panel} .oss-check:disabled { cursor:wait; opacity:.7; }
#${IDS.panel} .oss-update-status { margin:8px 0 0; color:rgba(255,255,255,.7); overflow-wrap:anywhere; }
#${IDS.panel} .oss-updates[data-state="available"] .oss-update-status { color:#b6f2ee; }
#${IDS.panel} .oss-update-action { margin-top:8px; }
#${IDS.panel} .oss-update-guide { margin-left:8px; color:#b6f2ee; text-underline-offset:3px; }
#${IDS.panel} [hidden] { display:none !important; }
#${IDS.button}[data-update-available]::after { content:""; position:absolute; right:-3px; top:-3px; width:7px; height:7px; border-radius:50%; border:2px solid #17252a; background:#8fe9e4; }
#${IDS.panel} a:focus-visible { outline:2px solid #8fe9e4; outline-offset:3px; }
@media (prefers-reduced-motion: reduce) {
  #${IDS.button}, #${IDS.panel}, #${IDS.panel} * { transition:none !important; }
}`;
  }

  function createController(options) {
    if (!options || typeof options.assetUrl !== 'function' || !options.storage) {
      throw new TypeError('OpenSeaSkinCore requires assetUrl() and storage adapters.');
    }

    let copy = selectCopy(options.locale);
    let state = { ...DEFAULTS };
    let ownsSurface = false;
    let panelOpen = false;
    let previousFocus = null;
    let placementObserver = null;
    let placementFrame = 0;
    let updateView = () => {};
    let syncSettings = () => {};
    let checkUpdates = () => {};
    let updateAbort = null;
    let updateSequence = 0;
    const surfaceCleanups = [];
    const controllerCleanups = [];

    const on = (target, event, listener, settings) => {
      target.addEventListener(event, listener, settings);
      surfaceCleanups.push(() => target.removeEventListener(event, listener, settings));
    };

    const save = (patch) => {
      state = normalize({ ...state, ...patch });
      return Promise.resolve(options.storage.set(patch)).catch((error) => {
        console.warn('[Open Sea Skin] Failed to save settings.', error);
      });
    };

    const updateGlass = () => {
      const style = document.getElementById(IDS.glass);
      if (style) style.textContent = glassCss(state.glass);
    };

    const postToOcean = () => {
      const frame = document.getElementById(IDS.frame);
      if (!(frame instanceof HTMLIFrameElement) || !frame.contentWindow) return;
      let targetOrigin = '*';
      try { targetOrigin = new URL(frame.src).origin; } catch { /* local test documents may have no absolute base URL */ }
      frame.contentWindow.postMessage({
        type: 'oss-set', sea: state.sea, t: state.time, auto: state.autoCycle,
      }, targetOrigin);
    };

    const placeButton = () => {
      const button = document.getElementById(IDS.button);
      if (!(button instanceof HTMLElement)) return;
      const selectors = [
        '[data-slot="sidebar.settings"] button',
        '[data-testid="settings-trigger"]',
        '.VOzbGW_trigger',
      ];
      const trigger = selectors.map((selector) => document.querySelector(selector))
        .find((candidate) => candidate instanceof HTMLElement && candidate.getBoundingClientRect().width > 0);
      if (trigger instanceof HTMLElement) {
        const rect = trigger.getBoundingClientRect();
        button.style.left = `${Math.round(rect.right + 8)}px`;
        button.style.top = `${Math.round(rect.top + rect.height / 2 - 17)}px`;
        button.style.bottom = 'auto';
      } else {
        button.style.left = '16px';
        button.style.bottom = '16px';
        button.style.top = 'auto';
      }
    };

    const schedulePlace = () => {
      cancelAnimationFrame(placementFrame);
      placementFrame = requestAnimationFrame(placeButton);
    };

    const placePanel = () => {
      const button = document.getElementById(IDS.button);
      const panel = document.getElementById(IDS.panel);
      if (!panelOpen || !button || !panel) return;
      const rect = button.getBoundingClientRect();
      const bottom = Math.min(Math.max(12, window.innerHeight - rect.top + 10), window.innerHeight - 140);
      panel.style.bottom = `${Math.max(12, bottom)}px`;
      panel.style.maxHeight = `${Math.max(120, window.innerHeight - bottom - 12)}px`;
      panel.style.left = `${Math.max(12, Math.min(rect.left - panel.offsetWidth + 34, window.innerWidth - panel.offsetWidth - 12))}px`;
    };

    const setPanelOpen = (open) => {
      const button = document.getElementById(IDS.button);
      const panel = document.getElementById(IDS.panel);
      if (!(button instanceof HTMLButtonElement) || !(panel instanceof HTMLElement)) return;
      panelOpen = open;
      panel.classList.toggle('open', open);
      button.classList.toggle('active', open);
      button.setAttribute('aria-expanded', String(open));
      if (open) {
        previousFocus = document.activeElement;
        placePanel();
        panel.querySelector('input')?.focus();
        void checkUpdates(false);
      } else if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };

    const oceanUrl = () => {
      const query = new URLSearchParams({
        skin: '1',
        sea: String(state.sea),
        t: String(state.time),
        auto: state.autoCycle ? '1' : '0',
        parentOrigin: location.origin,
      });
      if (state.eco) query.set('quality', 'eco');
      return `${options.assetUrl('skin.html')}?${query}`;
    };

    const updateOcean = () => {
      const frame = document.getElementById(IDS.frame);
      if (!ownsSurface || !frame) return;
      if ((new URL(frame.src).searchParams.get('quality') === 'eco') !== state.eco) {
        frame.src = oceanUrl();
      } else {
        postToOcean();
      }
    };

    const mountOcean = () => {
      const root = document.body || document.documentElement;
      if (!root || document.getElementById(IDS.frame)) return false;
      const frame = document.createElement('iframe');
      frame.id = IDS.frame;
      frame.src = oceanUrl();
      frame.setAttribute('aria-hidden', 'true');
      frame.setAttribute('tabindex', '-1');
      frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:0;pointer-events:none;background:transparent;';
      root.insertBefore(frame, root.firstChild);

      const style = document.createElement('style');
      style.id = IDS.glass;
      style.textContent = glassCss(state.glass);
      (document.head || document.documentElement).appendChild(style);
      ownsSurface = true;
      return true;
    };

    const mountUi = () => {
      if (document.getElementById(IDS.button)) return;
      const style = document.createElement('style');
      style.id = IDS.uiStyle;
      style.textContent = uiCss();
      (document.head || document.documentElement).appendChild(style);

      const button = document.createElement('button');
      button.id = IDS.button;
      button.type = 'button';
      button.title = copy.button;
      button.setAttribute('aria-label', copy.button);
      button.setAttribute('aria-controls', IDS.panel);
      button.setAttribute('aria-expanded', 'false');
      button.innerHTML = WAVE_ICON;

      const panel = document.createElement('div');
      panel.id = IDS.panel;
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-modal', 'false');
      panel.setAttribute('aria-label', copy.button);
      panel.innerHTML = `
        <div class="oss-title"><span>OPEN SEA <span class="oss-mark">·</span> SKIN</span><button class="oss-close" type="button" aria-label="${copy.close}">×</button></div>
        <div class="oss-row"><div class="oss-head"><label for="${IDS.panel}-sea-range">${copy.sea}</label><output class="oss-value" id="${IDS.panel}-sea" for="${IDS.panel}-sea-range"></output></div><input type="range" id="${IDS.panel}-sea-range" min="0" max="100" step="1" /></div>
        <div class="oss-row"><div class="oss-head"><label for="${IDS.panel}-time-range">${copy.time}</label><output class="oss-value" id="${IDS.panel}-time" for="${IDS.panel}-time-range"></output></div><input type="range" id="${IDS.panel}-time-range" min="0" max="100" step="1" /></div>
        <div class="oss-row"><div class="oss-head"><label for="${IDS.panel}-glass-range">${copy.glass}</label><output class="oss-value" id="${IDS.panel}-glass" for="${IDS.panel}-glass-range"></output></div><input type="range" id="${IDS.panel}-glass-range" min="40" max="90" step="1" /></div>
        <div class="oss-row oss-switch"><label for="${IDS.panel}-enabled">${copy.enable}</label><input type="checkbox" id="${IDS.panel}-enabled" /></div>
        <div class="oss-row oss-switch"><label for="${IDS.panel}-cycle">${copy.autoCycle}</label><input type="checkbox" id="${IDS.panel}-cycle" /></div>
        <div class="oss-row oss-switch"><label for="${IDS.panel}-eco">${copy.eco}</label><input type="checkbox" id="${IDS.panel}-eco" aria-describedby="${IDS.panel}-eco-note" /></div>
        <p id="${IDS.panel}-eco-note" class="oss-note oss-eco-note">${copy.ecoNote}</p>
        <div class="oss-row"><button type="button" class="oss-reset">${copy.reset}</button></div>
        <p class="oss-note">${copy.resetNote}<br>${copy.note}</p>`;

      const host = document.body || document.documentElement;
      host.append(button, panel);

      const seaRange = panel.querySelector(`#${IDS.panel}-sea-range`);
      const timeRange = panel.querySelector(`#${IDS.panel}-time-range`);
      const glassRange = panel.querySelector(`#${IDS.panel}-glass-range`);
      const seaOut = panel.querySelector(`#${IDS.panel}-sea`);
      const timeOut = panel.querySelector(`#${IDS.panel}-time`);
      const glassOut = panel.querySelector(`#${IDS.panel}-glass`);
      const enabledBox = panel.querySelector(`#${IDS.panel}-enabled`);
      const cycleBox = panel.querySelector(`#${IDS.panel}-cycle`);
      const ecoBox = panel.querySelector(`#${IDS.panel}-eco`);
      const resetBtn = panel.querySelector('.oss-reset');

      syncSettings = () => {
        seaRange.value = String(state.sea);
        timeRange.value = String(state.time);
        glassRange.value = String(state.glass);
        seaOut.textContent = String(state.sea).padStart(2, '0');
        timeOut.textContent = timeLabel(copy, state.time);
        glassOut.textContent = `${state.glass}%`;
        enabledBox.checked = state.enabled;
        cycleBox.checked = state.autoCycle;
        ecoBox.checked = state.eco;
      };
      syncSettings();

      if (options.updates) {
        const updates = options.updates;
        const section = document.createElement('section');
        section.className = 'oss-updates';
        section.innerHTML = `<div class="oss-version-row"><span class="oss-version"></span><button class="oss-check" type="button"></button></div><p class="oss-update-status" role="status" aria-live="polite"></p><button class="oss-update-action" type="button" hidden></button><a class="oss-update-guide" target="_blank" rel="noopener noreferrer" hidden></a>`;
        panel.appendChild(section);
        const version = section.querySelector('.oss-version');
        const check = section.querySelector('.oss-check');
        const message = section.querySelector('.oss-update-status');
        const action = section.querySelector('.oss-update-action');
        const guide = section.querySelector('.oss-update-guide');
        let result = { status: 'idle' };
        let manual = false;
        updateView = () => {
          section.dataset.state = result.status;
          version.textContent = `${copy.version} v${updates.currentVersion}`;
          check.textContent = result.status === 'checking' ? copy.checking : copy.check;
          check.disabled = result.status === 'checking';
          const keys = { idle:'updateIdle', checking:'checking', current:'updateCurrent', available:'updateAvailable', ahead:'updateAhead', error:'updateError', unsupported:'updateUnsupported', unavailable:'updateUnavailable', restart:'updateRestart' };
          message.textContent = manual ? copy.updateManual : copy[keys[result.status] || 'updateError'];
          if (result.latest && ['available', 'ahead', 'restart'].includes(result.status)) message.textContent += ` · v${result.latest}`;
          const external = updates.kind === 'extension' || updates.kind === 'native';
          action.hidden = result.status !== 'available' || external;
          action.textContent = copy.updateAction;
          guide.hidden = !manual && !(external && result.status === 'available') && !['unsupported', 'ahead', 'unavailable'].includes(result.status);
          guide.textContent = copy.updateGuide;
          const language = copy === COPY.zh ? 'zh' : 'en';
          guide.href = external
            ? `https://github.com/d-dev0101/open-sea-skin/blob/main/README.${language}.md#${updates.kind === 'extension' ? 'browser-extension' : 'static-installer'}`
            : `https://github.com/d-dev0101/open-sea-skin/blob/main/docs/${language === 'zh' ? 'install.zh.md#更新停用卸载' : 'dsh-plugin.md#update-or-remove'}`;
          const available = result.status === 'available';
          button.toggleAttribute('data-update-available', available);
          button.title = available ? `${copy.button} · ${copy.updateAvailable} v${result.latest}` : copy.button;
          button.setAttribute('aria-label', button.title);
          placePanel();
        };
        checkUpdates = async (force) => {
          if (result.status === 'checking') return;
          const sequence = ++updateSequence;
          updateAbort?.abort();
          updateAbort = new AbortController();
          result = { status:'checking' };
          manual = false;
          updateView();
          try {
            const next = await updates.check({ force, signal:updateAbort.signal });
            if (sequence !== updateSequence || !section.isConnected) return;
            result = next;
          } catch {
            if (sequence !== updateSequence || !section.isConnected) return;
            result = { status:'error' };
          }
          updateView();
        };
        on(check, 'click', () => { void checkUpdates(true); });
        on(action, 'click', () => {
          try {
            if (updates.open?.() === true) { setPanelOpen(false); return; }
          } catch { /* Older hosts use the explicit guide instead. */ }
          manual = true;
          updateView();
        });
        updateView();
      }

      // Harness may set lang after boot. Update only our own UI, in both
      // directions, without replacing controls or losing focus/listeners.
      const syncLocale = () => {
        copy = selectCopy(options.locale);
        button.title = copy.button;
        button.setAttribute('aria-label', copy.button);
        panel.setAttribute('aria-label', copy.button);
        panel.querySelector('.oss-close').setAttribute('aria-label', copy.close);
        for (const [suffix, key] of [['sea-range', 'sea'], ['time-range', 'time'], ['glass-range', 'glass'], ['enabled', 'enable'], ['cycle', 'autoCycle'], ['eco', 'eco']]) {
          panel.querySelector(`label[for="${IDS.panel}-${suffix}"]`).textContent = copy[key];
        }
        resetBtn.textContent = copy.reset;
        panel.querySelector('.oss-eco-note').textContent = copy.ecoNote;
        panel.querySelector('.oss-note:not(.oss-eco-note)').replaceChildren(copy.resetNote, document.createElement('br'), copy.note);
        timeOut.textContent = timeLabel(copy, state.time);
        updateView();
      };
      syncLocale();
      const localeObserver = new MutationObserver(syncLocale);
      localeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      surfaceCleanups.push(() => localeObserver.disconnect());

      on(seaRange, 'input', () => {
        state.sea = clamp(seaRange.value, 0, 100, DEFAULTS.sea);
        seaOut.textContent = String(state.sea).padStart(2, '0');
        void save({ sea: state.sea });
        postToOcean();
      });
      on(timeRange, 'input', () => {
        state.time = clamp(timeRange.value, 0, 100, DEFAULTS.time);
        state.autoCycle = false;
        timeOut.textContent = timeLabel(copy, state.time);
        cycleBox.checked = false;
        void save({ time: state.time, autoCycle: false });
        postToOcean();
      });
      on(glassRange, 'input', () => {
        state.glass = clamp(glassRange.value, 40, 90, DEFAULTS.glass);
        glassOut.textContent = `${state.glass}%`;
        updateGlass();
        void save({ glass: state.glass });
      });

      on(enabledBox, 'change', () => {
        state.enabled = enabledBox.checked;
        void save({ enabled: state.enabled });
        // Only tear down the ocean surface, never the button/panel: otherwise
        // a disabled skin has no settings entry left to re-enable it.
        applyEnabled();
      });
      on(cycleBox, 'change', () => {
        state.autoCycle = cycleBox.checked;
        void save({ autoCycle: state.autoCycle });
        postToOcean();
      });
      on(ecoBox, 'change', () => {
        void save({ eco: ecoBox.checked });
        updateOcean();
      });
      on(resetBtn, 'click', () => {
        void save({ ...DEFAULTS });
        syncSettings();
        applyEnabled();
        updateGlass();
        updateOcean();
      });

      on(button, 'click', () => setPanelOpen(!panelOpen));
      on(panel.querySelector('.oss-close'), 'click', () => setPanelOpen(false));
      on(document, 'click', (event) => {
        if (panelOpen && !panel.contains(event.target) && !button.contains(event.target)) setPanelOpen(false);
      });
      on(document, 'keydown', (event) => {
        if (!panelOpen) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          setPanelOpen(false);
          return;
        }
        if (event.key !== 'Tab') return;
        const focusable = [...panel.querySelectorAll('button, input, a[href]')].filter((element) => !element.disabled && !element.hidden && element.getClientRects().length > 0);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
      on(window, 'resize', () => { placeButton(); placePanel(); });

      placementObserver = new MutationObserver(schedulePlace);
      placementObserver.observe(host, { childList: true, subtree: true });
      schedulePlace();
    };

    const unmount = () => {
      updateSequence++;
      updateAbort?.abort();
      updateView = () => {};
      checkUpdates = () => {};
      syncSettings = () => {};
      panelOpen = false;
      placementObserver?.disconnect();
      placementObserver = null;
      cancelAnimationFrame(placementFrame);
      while (surfaceCleanups.length > 0) surfaceCleanups.pop()();
      if (ownsSurface) {
        document.getElementById(IDS.frame)?.remove();
        document.getElementById(IDS.glass)?.remove();
      }
      document.getElementById(IDS.button)?.remove();
      document.getElementById(IDS.panel)?.remove();
      document.getElementById(IDS.uiStyle)?.remove();
      ownsSurface = false;
    };

    const applyEnabled = () => {
      // The button/panel are the only way back in: mount the UI entry
      // regardless of enabled state, so a skin that starts disabled (or on a
      // host page that saved disabled) still offers the enable switch
      // (2026-08-23: previously the button was created only on first enable,
      // leaving a disabled-after-reload skin with no entry point at all).
      if (!document.getElementById(IDS.button)) mountUi();
      if (!state.enabled) {
        // Tear down only the ocean surface (frame + glass), keeping the
        // button/panel so the skin can be re-enabled from the same page.
        if (ownsSurface) {
          document.getElementById(IDS.frame)?.remove();
          document.getElementById(IDS.glass)?.remove();
          ownsSurface = false;
        }
        return;
      }
      // The extension and both native paths intentionally share the same ids.
      // Whichever implementation mounted first owns the surface; later ones
      // leave it untouched instead of double-rendering WebGPU.
      if (document.getElementById(IDS.frame)) return;
      if (mountOcean()) mountUi();
    };

    const ready = () => new Promise((resolve) => {
      if (document.body) { resolve(); return; }
      document.addEventListener('DOMContentLoaded', resolve, { once: true });
    });

    const start = async () => {
      await ready();
      try {
        state = normalize(await options.storage.get(DEFAULTS));
      } catch (error) {
        console.warn('[Open Sea Skin] Failed to load settings; using defaults.', error);
      }
      applyEnabled();
      if (typeof options.listen === 'function') {
        const dispose = options.listen((patch) => {
          state = normalize({ ...state, ...patch });
          applyEnabled();
          updateGlass();
          syncSettings();
          updateOcean();
        });
        if (typeof dispose === 'function') controllerCleanups.push(dispose);
      }
    };

    const stop = () => {
      unmount();
      while (controllerCleanups.length > 0) controllerCleanups.pop()();
    };

    return Object.freeze({ start, stop, getState: () => ({ ...state }) });
  }

  global.OpenSeaSkinCore = Object.freeze({ createController, DEFAULTS, IDS });
})(globalThis);

// Optional metadata checks. The ocean renderer and settings never depend on them.
(() => {
  'use strict';

  const PACKAGE = 'open-sea-skin';
  const NPM_LATEST = 'https://registry.npmjs.org/open-sea-skin/latest';
  const GITHUB_LATEST = 'https://api.github.com/repos/d-dev0101/open-sea-skin/releases/latest';
  const CACHE_MS = 6 * 60 * 60 * 1000;

  function parseVersion(value) {
    if (typeof value !== 'string' || value.length > 128) return null;
    const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/.exec(value);
    if (!match) return null;
    const parts = match.slice(1, 4).map(Number);
    const pre = match[4] ? match[4].split('.') : [];
    if (!parts.every(Number.isSafeInteger) || pre.some(part => /^0\d+$/.test(part))) return null;
    return { parts, pre };
  }

  function compareVersion(a, b) {
    const left = parseVersion(a), right = parseVersion(b);
    if (!left || !right) throw new Error('Invalid update version');
    for (let index = 0; index < 3; index++) {
      if (left.parts[index] !== right.parts[index]) return left.parts[index] > right.parts[index] ? 1 : -1;
    }
    if (!left.pre.length || !right.pre.length) return left.pre.length === right.pre.length ? 0 : left.pre.length ? -1 : 1;
    for (let index = 0; index < Math.max(left.pre.length, right.pre.length); index++) {
      const x = left.pre[index], y = right.pre[index];
      if (x === y) continue;
      if (x === undefined || y === undefined) return x === undefined ? -1 : 1;
      const xn = /^\d+$/.test(x), yn = /^\d+$/.test(y);
      if (xn !== yn) return xn ? -1 : 1;
      if (xn && x.length !== y.length) return x.length > y.length ? 1 : -1;
      return x > y ? 1 : -1;
    }
    return 0;
  }

  // ctx.get is Cordis's optional service lookup. Direct ctx.someService access
  // requires inject and would prevent older hosts from loading the skin.
  function service(ctx, name) {
    try { return typeof ctx?.get === 'function' ? ctx.get(name) : undefined; }
    catch { return undefined; }
  }

  function bounded(operation, signal, timeoutMs) {
    return new Promise((resolve, reject) => {
      const controller = new AbortController();
      let timer;
      let settled = false;
      const finish = (callback, value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        signal?.removeEventListener('abort', cancel);
        callback(value);
      };
      const cancel = () => {
        controller.abort();
        const error = new Error('Update check cancelled');
        error.name = 'AbortError';
        finish(reject, error);
      };
      if (signal?.aborted) { cancel(); return; }
      signal?.addEventListener('abort', cancel, { once: true });
      timer = setTimeout(() => {
        controller.abort();
        finish(reject, new Error('Update check timed out'));
      }, timeoutMs);
      Promise.resolve().then(() => {
        if (controller.signal.aborted) throw new Error('Update check cancelled');
        return operation(controller.signal);
      }).then(
        value => finish(resolve, value), error => finish(reject, error),
      );
    });
  }

  function create(options) {
    const currentVersion = options.currentVersion;
    const fetchMetadata = options.fetch || globalThis.fetch?.bind(globalThis);
    const now = options.now || Date.now;
    const timeoutMs = Math.max(1, Math.min(10000, options.timeoutMs || 10000));
    const kind = options.kind || 'plugin';
    let cache;
    let sequence = 0;

    function publishedVersion(latest, source) {
      const parsed = parseVersion(latest);
      if (!parsed) throw new Error('Invalid published update version');
      if (parsed.pre.length) return { status: 'unavailable', source };
      const order = compareVersion(currentVersion, latest);
      return { status: order < 0 ? 'available' : order > 0 ? 'ahead' : 'current', latest, source };
    }

    async function json(url, signal) {
      if (typeof fetchMetadata !== 'function') throw new Error('Update checks are unavailable');
      const response = await fetchMetadata(url, {
        method: 'GET', mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer',
        cache: 'no-store', redirect: 'error', signal,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Update metadata request failed');
      return response.json();
    }

    async function fromHost(manager, signal) {
      const answer = await manager.listVersions(PACKAGE, {}, signal);
      if (answer?.ok !== true) throw new Error('Harness could not check plugin updates');
      const list = answer.value;
      if (list?.status === 'refused') {
        if (list.problem === 'not-updatable') return { status: 'unsupported', source: 'Harness' };
        throw new Error('The installed source could not check plugin updates');
      }
      if (list?.status !== 'listed' || !parseVersion(list.installed) || !Array.isArray(list.versions)) {
        throw new Error('Invalid Harness version response');
      }
      // The manager lists releases newer than the on-disk installation. An
      // empty list does not mean this still-running page has loaded it yet.
      if (compareVersion(list.installed, currentVersion) > 0) {
        return { status: 'restart', latest: list.installed, source: 'Harness' };
      }
      // Ignore malformed metadata rather than allowing it into UI or links.
      // A malformed response is a failure, never evidence of being up to date.
      if (list.versions.some(item => !parseVersion(item?.version)
        || typeof item.bundle !== 'boolean' || typeof item.prerelease !== 'boolean')) {
        throw new Error('Invalid Harness version metadata');
      }
      const newer = list.versions.filter(item => compareVersion(item.version, currentVersion) > 0);
      const candidates = newer.filter(item => item.bundle && item.incompatible === undefined
        && item.deprecated === undefined && !item.prerelease && !parseVersion(item.version).pre.length);
      candidates.sort((a, b) => compareVersion(b.version, a.version));
      if (candidates.length) return { status: 'available', latest: candidates[0].version, source: 'Harness' };
      return { status: newer.length ? 'unavailable' : 'current', source: 'Harness' };
    }

    async function fromNpm(signal) {
      const metadata = await json(NPM_LATEST, signal);
      if (metadata?.name !== PACKAGE) throw new Error('Unexpected package metadata');
      return publishedVersion(metadata.version, 'npm');
    }

    async function fromRelease(signal) {
      const release = await json(GITHUB_LATEST, signal);
      const latest = typeof release?.tag_name === 'string' ? release.tag_name.replace(/^v/, '') : '';
      if (release?.draft !== false || release.prerelease !== false || !parseVersion(latest)
        || !Array.isArray(release.assets)) throw new Error('Invalid release metadata');
      // npm and extension releases can drift. Only offer a release containing
      // the artifact this installation uses, never just the npm dist-tag.
      const assetName = kind === 'extension'
        ? `open-sea-skin-extension-v${latest}.zip` : `open-sea-skin-${latest}.tgz`;
      const artifact = release.assets.some(asset => asset?.name === assetName
        && asset.state === 'uploaded' && Number.isFinite(asset.size) && asset.size > 0);
      if (!artifact) return { status: 'unavailable', source: 'GitHub' };
      return publishedVersion(latest, 'GitHub');
    }

    return Object.freeze({
      currentVersion,
      kind,
      async check({ force = false, signal } = {}) {
        if (signal?.aborted) {
          const error = new Error('Update check cancelled'); error.name = 'AbortError'; throw error;
        }
        if (!parseVersion(currentVersion)) throw new Error('Invalid installed update version');
        const manager = kind === 'plugin' ? service(options.ctx, 'remote.pluginManager') : undefined;
        const hasManager = typeof manager?.listVersions === 'function';
        // Cordis may return a fresh tracing proxy on each ctx.get call, so
        // cache by capability rather than service object identity.
        const driver = hasManager ? 'Harness' : kind === 'plugin' ? 'npm' : 'GitHub';
        if (!force && cache?.driver === driver && now() - cache.at >= 0 && now() - cache.at < CACHE_MS) {
          return { ...cache.result };
        }
        const request = ++sequence;
        cache = undefined;
        const result = await bounded(checkSignal => hasManager ? fromHost(manager, checkSignal)
          : kind === 'plugin' ? fromNpm(checkSignal) : fromRelease(checkSignal), signal, timeoutMs);
        if (request === sequence) cache = { driver, at: now(), result };
        return { ...result };
      },
      open() {
        // The official manager owns confirmation, registry selection and
        // installation. This feature never runs installs or shell commands.
        const navigation = kind === 'plugin' ? service(options.ctx, 'pluginNavigation') : undefined;
        if (typeof navigation?.openBundle !== 'function') return false;
        try { navigation.openBundle(PACKAGE); return true; } catch { return false; }
      },
    });
  }

  globalThis.OpenSeaUpdateChecker = Object.freeze({ create });
})();

// Chrome/Edge MV3 adapter for the shared skin controller.
(() => {
  'use strict';

  const isHarnessPage = () => {
    if (document.title !== 'DeepSeek Harness' || !document.getElementById('root')) return false;
    return [...document.scripts].some((script) =>
      /window\.__DSH_BOOT__\s*=/.test(script.textContent || ''));
  };

  const ready = () => new Promise((resolve) => {
    if (document.readyState !== 'loading') { resolve(); return; }
    document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });

  const start = async () => {
    await ready();
    // Loopback access is intentionally broad enough for custom Harness ports,
    // so verify the server-rendered Harness boot marker before touching the DOM.
    if (!isHarnessPage()) return;

    const controller = globalThis.OpenSeaSkinCore.createController({
      assetUrl: (path) => chrome.runtime.getURL(path),
      updates: globalThis.OpenSeaUpdateChecker.create({ currentVersion: OPEN_SEA_VERSION, kind: 'extension' }),
      storage: {
        get: async (defaults) => {
          const stored = await chrome.storage.sync.get({
            skinEnabled: defaults.enabled,
            skinSea: defaults.sea,
            skinTime: defaults.time,
            skinGlass: defaults.glass,
            skinAutoCycle: defaults.autoCycle,
          });
          const { skinEco } = await chrome.storage.local.get({ skinEco: defaults.eco });
          return {
            enabled: stored.skinEnabled,
            sea: stored.skinSea,
            time: stored.skinTime,
            glass: stored.skinGlass,
            autoCycle: stored.skinAutoCycle,
            eco: skinEco,
          };
        },
        set: (patch) => {
          // Rendering budget is device-specific, so keep it out of sync storage.
          const sync = {};
          if (patch.enabled !== undefined) sync.skinEnabled = patch.enabled;
          if (patch.sea !== undefined) sync.skinSea = patch.sea;
          if (patch.time !== undefined) sync.skinTime = patch.time;
          if (patch.glass !== undefined) sync.skinGlass = patch.glass;
          if (patch.autoCycle !== undefined) sync.skinAutoCycle = patch.autoCycle;
          return Promise.all([
            Object.keys(sync).length ? chrome.storage.sync.set(sync) : null,
            patch.eco === undefined ? null : chrome.storage.local.set({ skinEco: patch.eco }),
          ]);
        },
      },
      listen: (notify) => {
        const listener = (changes, area) => {
          if (area === 'local' && changes.skinEco) notify({ eco: changes.skinEco.newValue });
          if (area !== 'sync') return;
          const patch = {};
          if (changes.skinEnabled) patch.enabled = changes.skinEnabled.newValue;
          if (changes.skinSea) patch.sea = changes.skinSea.newValue;
          if (changes.skinTime) patch.time = changes.skinTime.newValue;
          if (changes.skinGlass) patch.glass = changes.skinGlass.newValue;
          if (changes.skinAutoCycle) patch.autoCycle = changes.skinAutoCycle.newValue;
          if (Object.keys(patch).length > 0) notify(patch);
        };
        chrome.storage.onChanged.addListener(listener);
        return () => chrome.storage.onChanged.removeListener(listener);
      },
    });
    await controller.start();
  };

  void start();
})();

}
