// Remove the Apigee evaluation / "trial expires on this date" banner from the
// Google Cloud console.
//
// The console is an Angular single-page app: it renders content dynamically and
// re-injects the banner on navigation, so a one-time query isn't enough. The CSS
// in hide-banner.css hides the banner instantly to prevent any flash; this script
// then removes the element from the DOM and keeps watching for it to reappear.

'use strict';

// Injection indicator. console.log can be easy to miss/filter, so we ALSO stamp
// the <html> element. To check whether this script ran on a page, open DevTools
// and run:   document.documentElement.dataset.apigeeBannerRemover
// "active" => the content script injected here. undefined => it did NOT.
console.log('[remove-apigee-eval-banner] content script running on', location.href);
if (document.documentElement) {
  document.documentElement.dataset.apigeeBannerRemover = 'active';
}

// The banner's root custom element. This is the most stable selector — it's the
// component tag itself, independent of CSS classes that change between releases.
const BANNER_SELECTOR = 'trial-expiry-banner';

function removeBanners() {
  const found = document.querySelectorAll(BANNER_SELECTOR);
  if (found.length) {
    console.log('[remove-apigee-eval-banner] removing', found.length, 'banner(s)');
  }
  found.forEach((el) => el.remove());
}

// Remove any banner already present.
removeBanners();

// Watch for banners added later (SPA navigation, lazy rendering, etc.).
const observer = new MutationObserver(removeBanners);

function startObserving() {
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  // Catch the initial render once the body exists.
  removeBanners();
}

if (document.documentElement) {
  startObserving();
} else {
  document.addEventListener('DOMContentLoaded', startObserving, { once: true });
}
