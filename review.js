/* review.js : ガイド完了後の簡易レビュー(ローカル保存のみ) */
(function () {
  'use strict';

  var params   = new URLSearchParams(location.search);
  var STORE_ID = params.get('id') || params.get('store') || 'default';
  var KEY      = 'ramenReview:' + STORE_ID;
  var DISMISS  = 'ramenReviewDismissed:' + STORE_ID;
  var FULL     = 'ramenGuideFull:' + STORE_ID;   /* ★ 一度100%に達した印 */

  var QUEUE   = ['並びなし', '〜10分', '10〜30分', '30分以上'];
  var REGULAR = ['少ない', 'ふつう', '多い'];

  var autoShown = false;

  /* ---------- 保存 ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function save(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }

  /* ★ リセット対応:100%到達の記録 */
  function markFull() {
    try { localStorage.setItem(FULL, '1'); } catch (e) {}
  }
  function wasFull() {
    try { return !!localStorage.getItem(FULL); } catch (e) { return false; }
  }
  /* ★ ガイドがリセットされたら、この店のレビュー関連をすべて消す */
  function resetReview() {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(FULL);
      sessionStorage.removeItem(DISMISS);
    } catch (e) {}
    autoShown = false;
    removeButton();
  }

  /* ---------- ゲージ判定 ---------- */
  function getPercent() {
    var fill = document.querySelector('.guide-bar-fill');
    if (!fill) return 0;
    var w = parseFloat(fill.style.width);
    return isNaN(w) ? 0 : w;
  }

  /* ---------- 「レビューを書く」ボタン ---------- */
  function ensureButton() {
    if (document.getElementById('rv-open')) { updateButtonLabel(); return; }
    var anchor = document.querySelector('.guide-progress');
    if (!anchor) return;
    var btn = document.createElement('button');
    btn.id = 'rv-open';
    btn.type = 'button';
    btn.className = 'rv-open';
    btn.addEventListener('click', openModal);
    anchor.insertAdjacentElement('afterend', btn);
    updateButtonLabel();
  }
  function updateButtonLabel() {
    var btn = document.getElementById('rv-open');
    if (btn) btn.textContent = load() ? '★ レビューを編集する' : '★ この店のレビューを書く';
  }
  function removeButton() {
    var btn = document.getElementById('rv-open');
    if (btn) btn.remove();
  }

  /* ---------- モーダル ---------- */
  function chips(name, list, current) {
    return list.map(function (t) {
      return '<button type="button" class="rv-chip' + (t === current ? ' on' : '') +
             '" data-name="' + name + '" data-val="' + t + '">' + t + '</button>';
    }).join('');
  }

  function openModal() {
    if (document.getElementById('rv-overlay')) return;

    var saved = load() || {};
    var data = { ease: saved.ease || 0, queue: saved.queue || '', regular: saved.regular || '' };

    var ov = document.createElement('div');
    ov.id = 'rv-overlay';
    ov.className = 'rv-overlay';
    ov.innerHTML =
      '<div class="rv-card" role="dialog" aria-modal="true" aria-labelledby="rv-title">' +
        '<button type="button" class="rv-x" data-act="close" aria-label="閉じる">×</button>' +
        '<div id="rv-body">' +
          '<h2 id="rv-title" class="rv-title">ガイド完了!お疲れさまでした</h2>' +
          '<p class="rv-lead">利用客のひとりとして、お店の印象を教えてください。</p>' +

          '<div class="rv-q"><div class="rv-label">入りやすさ</div>' +
            '<div class="rv-stars" id="rv-stars">' +
              [1,2,3,4,5].map(function (n) {
                return '<button type="button" class="rv-star' + (n <= data.ease ? ' on' : '') +
                       '" data-star="' + n + '" aria-label="' + n + '点">★</button>';
              }).join('') +
            '</div></div>' +

          '<div class="rv-q"><div class="rv-label">行列の目安</div>' +
            '<div class="rv-chips">' + chips('queue', QUEUE, data.queue) + '</div></div>' +

          '<div class="rv-q"><div class="rv-label">常連客の多さ</div>' +
            '<div class="rv-chips">' + chips('regular', REGULAR, data.regular) + '</div></div>' +

          '<div class="rv-actions">' +
            '<button type="button" class="rv-later" data-act="close">あとで</button>' +
            '<button type="button" class="rv-submit" id="rv-submit" data-act="submit" disabled>投稿する</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(ov);
    document.body.classList.add('rv-lock');

    var submit = ov.querySelector('#rv-submit');
    function refresh() {
      ov.querySelectorAll('.rv-star').forEach(function (s) {
        s.classList.toggle('on', +s.dataset.star <= data.ease);
      });
      submit.disabled = !(data.ease && data.queue && data.regular);
    }
    refresh();

    ov.addEventListener('click', function (e) {
      if (e.target === ov) return closeModal(true);

      var star = e.target.closest('.rv-star');
      if (star) { data.ease = +star.dataset.star; return refresh(); }

      var chip = e.target.closest('.rv-chip');
      if (chip) {
        data[chip.dataset.name] = chip.dataset.val;
        ov.querySelectorAll('.rv-chip[data-name="' + chip.dataset.name + '"]').forEach(function (c) {
          c.classList.toggle('on', c === chip);
        });
        return refresh();
      }

      var act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'close') closeModal(true);
      if (act.dataset.act === 'submit' && !submit.disabled) {
        data.at = Date.now();
        save(data);
        showThanks(ov);
        updateButtonLabel();
      }
    });

    document.addEventListener('keydown', onKey);
  }

  function showThanks(ov) {
    ov.querySelector('#rv-body').innerHTML =
      '<div class="rv-thanks">' +
        '<div class="rv-thanks-icon">✓</div>' +
        '<h2 class="rv-title">レビューありがとうございました!</h2>' +
        '<p class="rv-lead">あなたの感想は、次に訪れる方の参考になります。</p>' +
        '<div class="rv-actions"><button type="button" class="rv-submit" data-act="close">閉じる</button></div>' +
      '</div>';
  }

  function onKey(e) { if (e.key === 'Escape') closeModal(true); }

  function closeModal(markDismissed) {
    var ov = document.getElementById('rv-overlay');
    if (!ov) return;
    ov.remove();
    document.body.classList.remove('rv-lock');
    document.removeEventListener('keydown', onKey);
    if (markDismissed && !load()) {
      try { sessionStorage.setItem(DISMISS, '1'); } catch (e) {}
    }
  }

  /* ---------- ゲージ監視 ---------- */
  function check() {
    var p = getPercent();
    if (p >= 100) {
      markFull();                                  /* ★ 100%到達を記録 */
      ensureButton();
      var dismissed = false;
      try { dismissed = !!sessionStorage.getItem(DISMISS); } catch (e) {}
      if (!autoShown && !load() && !dismissed) {
        autoShown = true;
        setTimeout(openModal, 600);  /* ゲージが満タンになるアニメ(.35s)を待つ */
      }
    } else {
      autoShown = false;
      removeButton();
      /* ★ 一度100%に達していて、今0%ならリセットされたとみなす */
      if (p <= 0 && document.querySelector('.guide-bar-fill') && wasFull()) {
        resetReview();
      }
    }
  }

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; check(); });
  }

  function init() {
    check();
    new MutationObserver(schedule).observe(document.body, {
      subtree: true, childList: true,
      attributes: true, attributeFilter: ['style']
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
