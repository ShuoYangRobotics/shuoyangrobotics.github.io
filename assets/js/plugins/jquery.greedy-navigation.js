(function () {
  "use strict";

  var nav = document.getElementById("site-nav");
  if (!nav) return;

  var button = nav.querySelector("button");
  var visible = nav.querySelector(".visible-links");
  var overflow = nav.querySelector(".hidden-links");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    button.classList.toggle("close", open);
    overflow.classList.toggle("hidden", !open);
  }

  function fitLinks() {
    var focused = document.activeElement;
    var hadFocus = nav.contains(focused);
    while (overflow.firstElementChild) visible.appendChild(overflow.firstElementChild);
    button.classList.add("hidden");

    if (visible.offsetWidth > nav.clientWidth) {
      button.classList.remove("hidden");
      var available = nav.clientWidth - button.offsetWidth - 8;
      while (visible.childElementCount > 1 && visible.offsetWidth > available) {
        overflow.insertBefore(visible.lastElementChild, overflow.firstElementChild);
      }
    }

    var count = overflow.childElementCount;
    button.classList.toggle("hidden", count === 0);
    button.setAttribute("count", String(count));
    setOpen(count > 0 && button.getAttribute("aria-expanded") === "true");
    if (hadFocus && focused !== document.activeElement) {
      if (focused === button && count === 0) visible.querySelector("a").focus();
      else if (overflow.contains(focused) && overflow.classList.contains("hidden")) button.focus();
      else focused.focus();
    }
  }

  nav.classList.add("is-enhanced");
  fitLinks();
  if (window.ResizeObserver) {
    new ResizeObserver(fitLinks).observe(nav);
  } else {
    window.addEventListener("resize", fitLinks);
  }
  if (document.fonts) document.fonts.ready.then(fitLinks);

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) setOpen(false);
  });
})();
