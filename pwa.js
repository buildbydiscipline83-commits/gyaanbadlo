(function () {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
  var deferred = null;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "langbtn";
  btn.textContent = "Install app";
  btn.hidden = !/iphone|ipad|ipod/i.test(navigator.userAgent);
  var bar = document.querySelector("nav") || document.querySelector("header");
  if (bar) bar.insertBefore(btn, bar.lastElementChild);
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; btn.hidden = false; });
  window.addEventListener("appinstalled", function () { btn.hidden = true; });
  btn.addEventListener("click", async function () {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; btn.hidden = true; }
    else alert("On iPhone: tap the Share icon, then Add to Home Screen.");
  });
})();
