import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import PullCord from '../components/ui/pull-cord';

const THEME_CSS = ` .pull-cord{position:relative;width:100%;height:100%;min-width:66px;min-height:78px;overflow:hidden;border:1px solid var(--cord-border,#34465b);border-radius:15px;background:var(--cord-bg,#111a25);color:var(--cord-fg,#eef5ff);touch-action:none;user-select:none;transition:background .3s,border-color .3s,color .3s}.pull-cord.is-light{--cord-border:#d7dce3;--cord-bg:#f6f8fb;--cord-fg:#182330}.pull-cord.is-dark{--cord-border:#34465b;--cord-bg:#111a25;--cord-fg:#eef5ff}.pull-cord-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;touch-action:none}.pull-wire{stroke:#77879a;stroke-width:1.5}.pull-shade{fill:#607186;stroke:#9aabc0;stroke-width:1}.pull-bulb{fill:#77879a;transition:fill .3s,filter .3s}.is-light .pull-bulb{fill:#ffd36a;filter:drop-shadow(0 0 8px #ffc94e)}.pull-glow{transition:opacity .3s}.is-dark .pull-glow{opacity:0}.is-light .pull-glow{opacity:1}.pull-string{stroke:#a9b4c2;stroke-width:2}.pull-handle{fill:#d7e2ed;stroke:#71859a;stroke-width:1}.is-light .pull-handle{fill:#22364b;stroke:#71859a}.pull-focus{fill:none;stroke:#53aaff;stroke-width:2}.pull-bead{cursor:grab}.pull-cord-svg.is-grabbing,.pull-cord-svg.is-grabbing .pull-bead{cursor:grabbing}.pull-caption{position:absolute;left:8px;right:8px;bottom:6px;z-index:1;display:grid;gap:2px;pointer-events:none;text-align:center}.pull-caption b{font-size:9px;line-height:1.2}.pull-caption span{font-size:8px;color:#8194a9;white-space:nowrap}.pull-key-switch{position:absolute;inset:0;width:100%;height:100%;opacity:0;pointer-events:none;cursor:pointer;border:0;background:transparent}.pull-key-switch:focus-visible{opacity:1;outline:3px solid #52a8ff;outline-offset:-4px;border-radius:14px}.pull-cord{isolation:isolate}`;

function AdminThemeControl() {
  const [light, setLight] = useState(() => localStorage.getItem('sa_admin_theme') === 'light');
  useEffect(() => {
    const mode = light ? 'light' : 'dark';
    const app = document.getElementById('app-view');
    if (app) app.dataset.adminTheme = mode;
    document.documentElement.dataset.adminTheme = mode;
    localStorage.setItem('sa_admin_theme', mode);
  }, [light]);
  return <PullCord checked={light} label="Light theme" onCheckedChange={setLight} />;
}

function mountThemeControl() {
  const host = document.getElementById('admin-theme-control');
  if (!host || host.dataset.mounted === 'true') return;
  createRoot(host).render(<><style>{THEME_CSS}</style><AdminThemeControl /></>);
  host.dataset.mounted = 'true';
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountThemeControl, { once: true });
else mountThemeControl();
