// Opens the chosen language, and on the first visit of the start page the language of the browser.
(function () {
  var select = document.getElementById("language");
  function remember(code) { try { localStorage.setItem("language", code); } catch (e) {} }
  function remembered() { try { return localStorage.getItem("language"); } catch (e) { return "en"; } }
  select.addEventListener("change", function () {
    var option = select.selectedOptions[0];
    remember(option.dataset.code);
    location.href = option.value;
  });
  // Only the English start page is redirected: a link to the policy always opens the page it names.
  var isStart = document.documentElement.lang === "en" && !/(privacy|support)\.html$/.test(location.pathname);
  if (!isStart || remembered()) return;
  var codes = Array.from(select.options).map(function (o) { return o.dataset.code; });
  (navigator.languages || [navigator.language]).some(function (wish) {
    var match = codes.find(function (c) { return c.toLowerCase() === wish.toLowerCase(); });
    if (!match && /^zh/i.test(wish)) match = /hant|tw|hk|mo/i.test(wish) ? "zh-Hant" : "zh-Hans";
    if (!match) match = codes.find(function (c) { return c === wish.split("-")[0].toLowerCase(); });
    if (!match) return false;
    remember(match);
    if (match !== "en") location.replace(match + "/");
    return true;
  });
})();
