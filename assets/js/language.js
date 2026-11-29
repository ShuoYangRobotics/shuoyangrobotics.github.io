(function () {
  "use strict";

  var english = document.querySelector('.language-switch [hreflang="en"]');
  var chinese = document.querySelector('.language-switch [hreflang="zh-CN"]');
  if (!english || !chinese) return;

  var key = "site-language";
  [english, chinese].forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      try { localStorage.setItem(key, link.hreflang); } catch (error) {}
    });
  });

  // Keep incoming links to the original bilingual essay and its citations working.
  function followLegacyFragment() {
    var fragment = location.hash;
    if (document.getElementById("en") && /^#(zh$|(cite|ref)-zh-\d+$)/.test(fragment)) {
      location.replace(chinese.pathname + location.search + fragment);
    }
  }
  followLegacyFragment();
  window.addEventListener("hashchange", followLegacyFragment);

  // Only the bare home page infers a preference. Shared deep links keep their language.
  if (english.getAttribute("aria-current") && english.pathname === document.documentElement.dataset.home &&
      location.pathname === english.pathname && !location.hash && !location.search) {
    try {
      if (localStorage.getItem(key) === "zh-CN") location.replace(chinese.href);
    } catch (error) {}
  }
})();
