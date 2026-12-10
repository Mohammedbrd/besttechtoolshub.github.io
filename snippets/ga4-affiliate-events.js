/* ga4-affiliate-events.js
 * Sends events to the existing GA4 property (G-DV9SVPC1WR) through gtag.
 * Include after the gtag.js snippet, before </body>:
 *   <script src="/snippets/ga4-affiliate-events.js" defer></script>
 * Then in GA4 Admin > Events, mark: affiliate_click, outbound_click, newsletter_signup.
 */
(function () {
  function send(name, params) {
    if (typeof gtag === "function") { gtag("event", name, Object.assign({ page_path: location.pathname }, params)); }
    else { console.debug("GA event queued (gtag not ready yet):", name, params); }
  }
  function hostOf(href) { try { return new URL(href).hostname; } catch (e) { return ""; } }

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var host = hostOf(a.href);
    if (!host || host.indexOf("besttechtoolshub.com") !== -1) return;
    send("affiliate_click", {
      program: host,
      link_text: (a.textContent || "").trim().slice(0, 80),
      outbound_url: a.href
    });
  });

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form.querySelector('input[type="email"]')) return;
    send("newsletter_signup", {
      form_location: form.closest("section,footer,header") ? (form.closest("section,footer,header").id || "inline") : "inline"
    });
  }, true);
})();
