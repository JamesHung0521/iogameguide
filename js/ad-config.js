// Ad Configuration - Central Switch
// 2026-12-10: Vignette disabled globally — n6wxm.com redirect domain was unreachable
// for CN visitors, causing PR_CONNECT_RESET_ERROR on first page load.
// Push + In-Page Push remain active.
window.AD_CONFIG = {
    monetag: true,    // Monetag master switch (Push + In-Page Push)
    vignette: false,  // Vignette banner (n6wxm.com) — disabled 2026-12-10, redirect errors
    adsense: false    // Google AdSense (enable after approval)
};
