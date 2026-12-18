// store.html 用の追加機能
// ① 右下に「ガイドへ」の丸ボタン（スクロールしても付いてくる）
// ② ガイドを全部✓して評価を送信したら、ホームに戻る
(function () {
  var HOME = "index.html";   // 戻り先
  var WAIT = 3000;           // 「ありがとう」を見せる時間（ミリ秒）

  /* ---------- ① ガイドへ行く丸ボタン ---------- */
  function findGuideTab() {
    var tabs = document.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      if (/ガイド/.test(tabs[i].textContent)) return tabs[i];
    }
    return null;
  }

  function setupFab() {
    var guideTab = findGuideTab();
    if (!guideTab) return;

    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "guide-fab";
    fab.setAttribute("aria-label", "入店〜退店ガイドへ");
    fab.innerHTML = '<span class="guide-fab-icon">📖</span><span>ガイドへ</span>';
    document.body.appendChild(fab);

    // ガイドを開いている間は隠す
    function update() {
      fab.hidden = guideTab.classList.contains("active");
    }
    update();
    new MutationObserver(update).observe(guideTab, {
      attributes: true,
      attributeFilter: ["class"]
    });

    fab.addEventListener("click", function () {
      guideTab.click();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- ② 評価を送ったらホームへ ---------- */
  var redirecting = false;

  function allChecked() {
    var boxes = document.querySelectorAll(".guide-step input[type=checkbox]");
    if (!boxes.length) return false;
    for (var i = 0; i < boxes.length; i++) {
      if (!boxes[i].checked) return false;
    }
    return true;
  }

  function checkThanks() {
    if (redirecting) return;
    var thanks = document.querySelector(".rv-thanks");
    if (!thanks || !allChecked()) return;

    redirecting = true;

    var note = document.createElement("p");
    note.className = "rv-redirect";
    note.innerHTML =
      "まもなくホームに戻ります… " +
      '<a href="' + HOME + '">今すぐ戻る</a>';
    thanks.appendChild(note);

    setTimeout(function () {
      location.href = HOME;
    }, WAIT);
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupFab();
    new MutationObserver(checkThanks).observe(document.body, {
      childList: true,
      subtree: true
    });
  });
})();
