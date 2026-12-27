/* عروض رأس السنة — 27 ديسمبر 2026 */
(function () {
  try {
    var NY = [
      ["٤ كشري وسط + ٢ رز بلبن + ١ سلطة + ١ توست", 135, "o1"],
      ["٢ طاجن لحمة + ٢ طاجن فراخ + سلطة وتوست", 185, "o8"],
      ["٤ سوري بطاطس + مخلل + تومية", 100, "s-fries"],
      ["٢ سوري شاورما + ٢ سوري بطاطس + مخلل وتومية", 160, "s-shawerma"],
      ["٢ كريب ميكس + ٢ باكت بطاطس + مخلل وتومية", 200, "mx-chicken"]
    ];
    var host = document.getElementById("offers");
    if (!host || document.getElementById("nygrid")) return;
    host.insertAdjacentHTML("beforebegin", '<h2 id="ny">عروض رأس السنة</h2><div class="grid" id="nygrid"></div>');
    NY.forEach(function (o, i) {
      catalog["ny" + (i + 1)] = { n: "عرض رأس السنة " + (i + 1) + ": " + o[0], p: o[1] };
    });
    function nyRender() {
      var g = document.getElementById("nygrid");
      if (!g) return;
      g.innerHTML = NY.map(function (o, i) {
        var n = i + 1, k = "ny" + n, f = fav.indexOf(k) > -1;
        return '<div class="card"><img class="oi" loading="lazy" decoding="async" width="300" height="150" alt="" src="' + (IMGS[o[2]] || "") + '"><span class="num">عرض ' + ar(n) + '</span><h3>' + o[0] + '</h3>' +
          '<div class="price"><span class="new">' + ar(o[1]) + ' جنيه</span></div>' +
          '<div class="row">' + (ctl(k) || '<button class="add" onclick="chg(\'' + k + '\',1)">أضف للطلب</button>') +
          '<button class="heart ' + (f ? "on" : "") + '" onclick="fv(\'' + k + '\')" aria-label="مفضلة">♥</button></div></div>';
      }).join("");
    }
    var _r = render;
    render = function () { _r(); nyRender(); };
    nyRender();
    if (window.fillImgs) fillImgs();
  } catch (e) {}
})();
