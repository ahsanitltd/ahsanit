(() => {
    let deferredPrompt = null;

    const idx = location.pathname.indexOf('/ahsanit_net/');
    const base = idx !== -1
        ? location.pathname.slice(0, idx + '/ahsanit_net/'.length)
        : '/';

    const rel = location.pathname.slice(base.length).replace(/^\/+|\/+$/g, '');
    const parts = rel ? rel.split('/') : [];
    const depth = parts.length > 1 ? parts.length - 1 : 0;
    const prefix = depth > 0 ? '../'.repeat(depth) : './';

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register(`${prefix}sw.js`).catch(() => { });
        });
    }

    function showBanner() {
        if (document.getElementById('pwaInstallBanner')) return;
        if (window.matchMedia('(display-mode: standalone)').matches) return;

        const el = document.createElement('div');
        el.id = 'pwaInstallBanner';
        el.style.cssText =
            'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;display:flex;gap:10px;align-items:center;justify-content:space-between;background:#1b4332;color:#fff;padding:12px 16px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.22);font-family:system-ui,sans-serif;';

        el.innerHTML = `
      <span style="font-size:14px;font-weight:600;">Install Ahsan IT App</span>
      <div style="display:flex;gap:8px;">
        <button id="pwaInstallNow" type="button" style="background:#fff;color:#1b4332;border:0;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;">Install</button>
        <button id="pwaInstallClose" type="button" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.4);padding:8px 10px;border-radius:8px;cursor:pointer;">Close</button>
      </div>
    `;

        document.body.appendChild(el);

        document.getElementById('pwaInstallNow')?.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            deferredPrompt = null;
            if (outcome === 'accepted') el.remove();
        });

        document.getElementById('pwaInstallClose')?.addEventListener('click', () => el.remove());
    }

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (document.readyState === 'complete') showBanner();
        else window.addEventListener('load', showBanner, { once: true });
    });

    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        document.getElementById('pwaInstallBanner')?.remove();
    });
})();