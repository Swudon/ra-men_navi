// ダーク／ライトの切り替え（設定は保存される）
(function () {
  var KEY = "ramen-theme";
  var DEFAULT = "dark";

  // ライトモードのとき、ヘッダーで使うロゴ（白カットインと同じ画像）
  var LOGO_LIGHT = {
    ".brand-title":  "images/intro-title.png",     // タイトル文字
    ".logo-pattern": "images/intro-pattern.png"    // 回る模様
  };

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var theme = (saved === "light" || saved === "dark") ? saved : DEFAULT;

  document.documentElement.setAttribute("data-theme", theme);

  // ロゴの差し替え（元の画像は data-dark-src に控えておく）
  function applyLogos() {
    Object.keys(LOGO_LIGHT).forEach(function (sel) {
      document.querySelectorAll(".site-header " + sel).forEach(function (img) {
        if (!img.dataset.darkSrc) img.dataset.darkSrc = img.getAttribute("src");
        img.src = (theme === "light") ? LOGO_LIGHT[sel] : img.dataset.darkSrc;
      });
    });
  }

  // ジャンルのアイコン（家系・二郎・その他）の差し替え
  // jiro.png → jiro-black.png のように、同じ場所にある「-black」付きの画像を使う
  function applyIcons() {
    document.querySelectorAll(".genre img").forEach(function (img) {
      if (!img.dataset.darkSrc) img.dataset.darkSrc = img.getAttribute("src");
      var dark = img.dataset.darkSrc;

      if (theme === "light") {
        // すでに -black が付いている画像は、そのまま
        var black = /-black\.[a-z]+$/i.test(dark)
          ? dark
          : dark.replace(/\.[a-z]+$/i, "-black.png");
        // 黒い画像が見つからなければ、元の画像に戻す（表示が消えないように）
        img.onerror = function () {
          img.onerror = null;
          img.src = dark;
        };
        img.src = black;
      } else {
        img.onerror = null;
        img.src = dark;
      }
    });
  }

  function applyAll() {
    applyLogos();
    applyIcons();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";

    function label() {
      btn.textContent = theme === "light" ? "🌙 ダークモード" : "☀ ライトモード";
    }
    label();
    applyAll();

    btn.addEventListener("click", function () {
      theme = theme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", theme);
      try { localStorage.setItem(KEY, theme); } catch (e) {}
      label();
      applyAll();
    });

    document.body.appendChild(btn);
  });
})();
