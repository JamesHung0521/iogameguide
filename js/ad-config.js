// Ad Configuration - Central Switch
// 2026-12-10: Monetag fully disabled.
// Root cause: the MultiTag zone (5gvci.com, z=11429977) carries an Onclick/Popunder
// format. It hijacked the first click-through and redirected visitors to an ad landing
// domain that is unreachable for CN networks (PR_CONNECT_RESET_ERROR). Disabling only
// the vignette tag (n6wxm.com) was not enough. Google AdSense remains disabled.
window.AD_CONFIG = {
    monetag: false,   // Monetag master switch — OFF 2026-12-10, popunder redirect breaks first visit
    vignette: false,  // Vignette banner (n6wxm.com) — OFF 2026-12-10
    adsense: false    // Google AdSense (enable after approval)
};
