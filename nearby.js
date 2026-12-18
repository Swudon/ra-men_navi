(() => {
  const RADIUS_M = 1000;      // 表示する範囲（メートル）
  const WALK_M_PER_MIN = 80;  // 徒歩の目安（80m = 1分）

  // ★ 各店の緯度・経度を入れる（null のままの店は対象外になる）
  const STORES = [
    { id: 1, name: "雷　津田沼駅前店",         lat: 35.6928262540814,  lng: 140.01886022851002 },
    { id: 2, name: "九十九ラーメン津田沼店",   lat: 35.69304086690519, lng: 140.0227199837278 },
    { id: 3, name: "栄昇ラーメン",             lat: 35.68499748877058, lng: 140.0220440272055 },
    { id: 4, name: "武蔵家　本八幡店",         lat: 35.722468286603835, lng: 139.92746682501718 },
    { id: 5, name: "戯拉戯拉 西船橋本店",      lat: 35.710883722973406, lng: 139.95637420668575 },
    { id: 6, name: "らぁめん豚　よしの",       lat: 35.706123183635746, lng: 139.99788491246824 }
  ];

  // 2点間の距離（m）：ハーバーサイン公式
  const distance = (lat1, lng1, lat2, lng2) => {
    const R = 6371000, rad = d => d * Math.PI / 180;
    const dLat = rad(lat2 - lat1), dLng = rad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  };

  const fmtDist = m => m < 1000 ? `${Math.round(m / 10) * 10}m` : `${(m / 1000).toFixed(1)}km`;

  const box = () => document.getElementById("near-result");

  const show = (build) => {
    const b = box();
    if (!b) return;
    b.innerHTML = "";
    build(b);
    b.hidden = false;
    b.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const msg = (text) => show(b => {
    const p = document.createElement("p");
    p.className = "near-msg";
    p.textContent = text;
    b.appendChild(p);
  });

  const renderList = (list, label) => show(b => {
    const h = document.createElement("div");
    h.className = "near-head";
    h.textContent = label;
    b.appendChild(h);

    const ul = document.createElement("ul");
    ul.className = "near-list";
    list.forEach(s => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `store.html?id=${s.id}`;
      a.className = "near-item";

      const name = document.createElement("span");
      name.className = "near-name";
      name.textContent = s.name;

      const meta = document.createElement("span");
      meta.className = "near-meta";
      const walk = Math.max(1, Math.round(s.dist / WALK_M_PER_MIN));
      meta.textContent = `${fmtDist(s.dist)}（徒歩約${walk}分）`;

      a.append(name, meta);
      li.appendChild(a);
      ul.appendChild(li);
    });
    b.appendChild(ul);

    const note = document.createElement("p");
    note.className = "near-note";
    note.textContent = "※ 直線距離です。実際の道のりは少し長くなります。位置情報はこの端末の中だけで使い、送信・保存はしません。";
    b.appendChild(note);
  });

  function search() {
    if (!navigator.geolocation) {
      msg("このブラウザでは現在地を取得できません。");
      return;
    }
    msg("現在地を取得中…（許可を求められたら「許可」を選んでください）");

    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;

      const all = STORES
        .filter(s => typeof s.lat === "number" && typeof s.lng === "number")
        .map(s => ({ ...s, dist: distance(latitude, longitude, s.lat, s.lng) }))
        .sort((a, b) => a.dist - b.dist);

      if (all.length === 0) {
        msg("店の位置データがまだ登録されていません。");
        return;
      }

      const near = all.filter(s => s.dist <= RADIUS_M);
      if (near.length > 0) {
        renderList(near, `現在地から${RADIUS_M / 1000}km以内のお店（${near.length}件）`);
      } else {
        renderList([all[0]], `${RADIUS_M / 1000}km以内にお店はありません。いちばん近いお店はこちら`);
      }
    }, err => {
      const text = {
        1: "位置情報が許可されていません。ブラウザの設定で許可してから、もう一度押してください。",
        2: "現在地を取得できませんでした。電波の良い場所でもう一度お試しください。",
        3: "現在地の取得に時間がかかりすぎました。もう一度お試しください。"
      }[err.code] || "現在地を取得できませんでした。";
      msg(text);
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  }

  // 既存の .anx の処理に先に割り込まれないよう、capture で受ける
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-near]");
    if (!t) return;
    e.preventDefault();
    e.stopPropagation();
    search();
  }, true);
})();
