(function () {
  var INSTA = "https://www.instagram.com/ur.anuj16/";
  var css = document.createElement("style");
  css.textContent =
    ".sf{background:#14132B;color:#D9D6EE;margin:40px 0 0;padding:48px 24px 120px;font:400 16px/1.6 'Hind',system-ui,sans-serif;border:0;display:block}" +
    ".sf-in{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:1.3fr 1fr 1fr 1.2fr .9fr;gap:30px}" +
    ".sf h4{font:700 16px 'Baloo 2','Hind',sans-serif;text-transform:uppercase;letter-spacing:.05em;color:#fff;margin:0 0 12px}" +
    ".sf ul{list-style:none;padding:0;margin:0}.sf li{margin:6px 0}.sf p{margin:6px 0}" +
    ".sf a{color:#D9D6EE;text-underline-offset:3px}.sf a:hover{color:#F5B82E}" +
    ".sf a:focus-visible{outline:3px solid #F5B82E;outline-offset:2px}" +
    ".sf-small{font-size:14px;color:#A9A5C8}" +
    "#sfqr{background:#fff;padding:8px;border-radius:12px;display:inline-block;min-width:140px;min-height:140px;margin-bottom:6px}" +
    "#sfqr img,#sfqr canvas{display:block}" +
    ".sf-copy{max-width:1040px;margin:32px auto 0;border-top:1px solid #34325A;padding-top:18px;text-align:center;font-size:14px;color:#A9A5C8}" +
    "@media (max-width:900px){.sf-in{grid-template-columns:repeat(2,1fr)}}" +
    "@media (max-width:520px){.sf-in{grid-template-columns:1fr}}";
  document.head.appendChild(css);

  var f = document.createElement("footer");
  f.className = "sf";
  f.innerHTML =
    '<div class="sf-in">' +
    '<div><h4>GyaanBadlo</h4><p>India’s free skill-swap community. Teach one skill, learn another.</p>' +
    '<p class="sf-small">Made in India, for everyone who wants to learn.</p></div>' +
    '<div><h4>What you get</h4><ul><li>Free skill swaps</li><li>Hindi and English</li><li>Free video sessions on Jitsi</li><li>Ratings and reviews</li></ul></div>' +
    '<div><h4>Legal &amp; policies</h4><ul><li><a href="legal.html#privacy">Privacy Policy</a></li><li><a href="legal.html#terms">Terms &amp; Conditions</a></li><li><a href="legal.html#safety">Safety tips</a></li></ul></div>' +
    '<div><h4>Support &amp; contact</h4><p>India</p><p><a href="mailto:buildbydiscipline83@gmail.com">buildbydiscipline83@gmail.com</a></p>' +
    '<p class="sf-small">Response time: within 48 hours</p></div>' +
    '<div><h4>Connect on Instagram</h4><div id="sfqr" role="img" aria-label="QR code for our Instagram page"></div>' +
    '<p><a href="' + INSTA + '" target="_blank" rel="noopener">@ur.anuj16</a></p></div>' +
    '</div><p class="sf-copy" id="sfcopy"></p>';
  document.body.appendChild(f);
  document.getElementById("sfcopy").textContent =
    "© " + new Date().getFullYear() + " GyaanBadlo. Built in India. Your details are processed to run this service. See Privacy Policy.";

  var s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
  s.onload = function () {
    try {
      new QRCode(document.getElementById("sfqr"), { text: INSTA, width: 140, height: 140, colorDark: "#000000", colorLight: "#FFFFFF", correctLevel: QRCode.CorrectLevel.M });
    } catch (e) { document.getElementById("sfqr").hidden = true; }
  };
  s.onerror = function () { document.getElementById("sfqr").hidden = true; };
  document.body.appendChild(s);
})();
