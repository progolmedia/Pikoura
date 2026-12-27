/**
 * Articles taken offline (set to draft in the admin), mapped to the closest page that's
 * still live. Visitors and Google following an old link land there instead of a 404.
 * Only used while the article is unpublished: publish it again and its own page shows.
 */
export const RETIRED: Record<string, string> = {
  // direct-response product reviews, offline while AdSense reviews the site
  "/home-kitchen/heatvero-review": "/home-kitchen",
  "/home-kitchen/ultra-air-heater-review": "/home-kitchen",
  "/home-kitchen/velto-vs-cozy-hex-vs-heatvero": "/home-kitchen",
  "/gadgets/stopwatt-review": "/gadgets",
  "/gadgets/swift-power-hub-wifi-repeater-review": "/gadgets/wifi-extender-vs-mesh-system",
  "/beauty/myoglow-review": "/beauty/crepey-arm-skin-after-40",
  "/beauty/red-light-therapy-for-crepey-arms": "/beauty/crepey-arm-skin-after-40",
  "/health/ketroskin-review": "/health",
  // prescription and sexual-health pages, and duplicates of pages that stay
  "/health/mens-sexual-health": "/health",
  "/health/vaylen-weight-loss-review": "/health/glp-1-weight-loss-programs",
  "/health/vaylen-semaglutide-pay-after-approval": "/health/glp-1-weight-loss-programs",
  "/health/lttl-glp-1-weight-loss": "/health/glp-1-weight-loss-programs",
  "/health/best-online-weight-loss-programs": "/health/glp-1-weight-loss-programs",
  "/health/best-online-hair-loss-treatments": "/health/hair-loss-treatments",
  "/health/best-hair-growth-treatments-online-2027": "/health/hair-loss-treatments",
  "/supplement/bubs-naturals": "/supplement/bubs-naturals-collagen-review",
  // online testosterone (TRT) clinics, sent to the informational hormone guide
  "/health/gala-trt-review": "/health/mens-hormone-care",
  "/health/maximus-testosterone-review": "/health/mens-hormone-care",
};
