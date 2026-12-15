// トップのヒーロー画像を一定時間ごとに切り替える
(function () {
  // ★ここに画像を並べる（1枚目が最初に表示される）
  var IMAGES = [
    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg",
    "images/hero4.jpg"
  ];
  var INTERVAL = 4000; // 切り替え間隔（ミリ秒）。4000 = 4秒

  document.addEventListener("DOMContentLoaded", function () {
    var bg = document.querySelector(".hero-bg");
    if (!bg || IMAGES.length === 0) return;

    var box = document.createElement("div");
    box.className = "hero-slides";

    var slides = IMAGES.map(function (src, i) {
      var s = document.createElement("div");
      s.className = "hero-slide" + (i === 0 ? " on" : "");
      s.style.backgroundImage = 'url("' + src + '")';
      box.appendChild(s);
      return s;
    });

    // 暗い膜(.hero-bg)の「下」に写真の層を入れる
    bg.parentNode.insertBefore(box, bg);

    // 1枚だけ、または「動きを減らす」設定の人は切り替えない
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var cur = 0;
    setInterval(function () {
      slides[cur].classList.remove("on");
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add("on");
    }, INTERVAL);
  });
})();
