/* Day / night: night after sunset in Berlin, day after sunrise.
   A visitor's own choice (sun/moon switch) is remembered on their device.
   Loaded in <head> so the page never flashes the wrong colours. */
(function () {
  "use strict";
  function sun(ms) {
    var d = new Date(ms), rad = Math.PI / 180, lat = 52.52, lng = 13.405;
    var y = d.getUTCFullYear(), m = d.getUTCMonth(), day = d.getUTCDate();
    var n = Math.floor((Date.UTC(y, m, day) - Date.UTC(y, 0, 0)) / 864e5);
    var g = 2 * Math.PI / 365 * (n - 1);
    var eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    var ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl)) / rad;
    var base = Date.UTC(y, m, day);
    return { rise: base + (720 - 4 * (lng + ha) - eqt) * 60000, set: base + (720 - 4 * (lng - ha) - eqt) * 60000 };
  }
  function autoTheme(ms) { var s = sun(ms); return (ms < s.rise || ms > s.set) ? "night" : "day"; }
  function saved() { try { return localStorage.getItem("ss-theme"); } catch (e) { return null; } }
  function apply() {
    var t = saved() || autoTheme(Date.now());
    document.documentElement.setAttribute("data-theme", t);
    return t;
  }
  window.SS_THEME = {
    sun: sun, auto: autoTheme, apply: apply,
    isManual: function () { return !!saved(); },
    set: function (t) { try { if (t) localStorage.setItem("ss-theme", t); else localStorage.removeItem("ss-theme"); } catch (e) {} return apply(); }
  };
  apply();
})();
