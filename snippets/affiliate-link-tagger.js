/* affiliate-link-tagger.js
 * Runs on every page. Tags external merchant links with rel="sponsored noopener"
 * and opens them in a new tab. Editorial citations and internal links are untouched.
 * Add any exceptions to EXCLUDE_HOSTS (e.g. privacy policy references).
 * Include once, before </body>: <script src="/snippets/affiliate-link-tagger.js" defer></script>
 */
(function () {
  var SITE = "besttechtoolshub.com";
  var EXCLUDE_HOSTS = []; // e.g. "en.wikipedia.org" for editorial citations
  function tag() {
    document.querySelectorAll('a[href^="http"]').forEach(function (a) {
      var host;
      try { host = new URL(a.href).hostname.replace(/^www\./, ""); } catch (e) { return; }
      if (host === SITE || EXCLUDE_HOSTS.indexOf(host) !== -1) return;
      var rel = (a.rel && a.rel.value ? a.rel.value : a.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      ["sponsored", "noopener"].forEach(function (r) { if (rel.indexOf(r) === -1) rel.push(r); });
      a.setAttribute("rel", rel.join(" "));
      a.setAttribute("target", "_blank");
      a.setAttribute("data-affiliate", host);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tag);
  else tag();
})();
