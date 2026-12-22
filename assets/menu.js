/* Great Labor 咖啡：菜單本
   品項資料與 data/咖啡店菜單.csv 一致（類別、編號、品項、價格、說明）；修改 CSV 時請同步更新這裡。
   本機直接開啟 HTML 時瀏覽器無法讀取 CSV，所以把資料寫在這裡。 */
{
  const CSV = `類別,編號,品項,價格(NT$),說明
咖啡,C01,美式咖啡,90,義式濃縮加熱水，可選冰／熱
咖啡,C02,拿鐵,120,濃縮咖啡加蒸奶，可選冰／熱
咖啡,C03,卡布奇諾,120,濃縮咖啡加綿密奶泡
咖啡,C04,焦糖瑪奇朵,140,香草糖漿、鮮奶、濃縮咖啡與焦糖醬
咖啡,C05,摩卡,140,濃縮咖啡、巧克力醬與鮮奶
咖啡,C06,澳洲小白咖啡（Flat White）,130,雙份濃縮加薄層奶泡，咖啡味較濃
咖啡,C07,手沖單品（衣索比亞耶加雪菲）,180,花香與柑橘調，淺焙
咖啡,C08,冷萃咖啡,130,低溫浸泡12小時，口感順口低酸
咖啡,C09,燕麥奶拿鐵,140,以燕麥奶取代鮮奶，適合乳糖不耐
咖啡,C10,海鹽焦糖拿鐵,150,拿鐵加焦糖醬與海鹽奶蓋
甜品,D01,經典提拉米蘇,160,馬斯卡彭起司與咖啡酒浸手指餅乾
甜品,D02,紐約重乳酪蛋糕,150,濃郁起司，底層為消化餅乾
甜品,D03,法式檸檬塔,140,酸甜檸檬凝乳與酥脆塔皮
甜品,D04,巴斯克焦香乳酪蛋糕,150,表面焦香、內部濕潤
甜品,D05,伯爵茶戚風蛋糕,130,伯爵茶香，口感輕盈
甜品,D06,法式可麗露,80,外脆內軟，蘭姆酒與香草香氣
甜品,D07,72%黑巧克力布朗尼,120,溫熱供應，可加購香草冰淇淋
甜品,D08,季節水果千層蛋糕,170,依季節更換水果
午餐輕食,L01,煙燻鮭魚貝果,220,奶油乳酪、煙燻鮭魚、酸豆與洋蔥
午餐輕食,L02,凱薩雞肉沙拉,200,舒肥雞胸、蘿蔓、帕馬森起司與麵包丁
午餐輕食,L03,火腿起司帕尼尼,190,熱壓吐司夾火腿與切達起司，附生菜
午餐輕食,L04,青醬雞肉義大利麵,240,羅勒青醬、雞腿肉與松子
午餐輕食,L05,酪梨嫩蛋可頌,210,酪梨泥、炒嫩蛋與芝麻葉
午餐輕食,L06,南瓜濃湯套餐,180,南瓜濃湯附烤法國麵包與小沙拉`;

  /* 替代文字；照片 ID 為 Pexels 來源，對應 data/images.json 的 dish-* 項目 */
  const PHOTO = {
    C01: [22608957, "木桌上的一杯黑咖啡與咖啡豆"], C02: [459489, "藍色杯子裡拉了愛心的拿鐵"], C03: [4913342, "大理石桌上有拉花的卡布奇諾"],
    C04: [14119654, "塑膠杯裝的冰焦糖瑪奇朵"], C05: [20066366, "玻璃杯裡分層的摩卡咖啡"], C06: [34452164, "白色馬克杯中拉花細緻的小白咖啡"],
    C07: [2616164, "以濾杯手沖咖啡"], C08: [16284351, "將冷萃咖啡倒入玻璃杯"], C09: [9928234, "卡布奇諾旁放著燕麥奶紙盒"],
    C10: [20485617, "冰焦糖拿鐵與海鹽焦糖糖漿"], D01: [26838690, "大理石盤上的一塊提拉米蘇"], D02: [19534470, "一片重乳酪蛋糕，後方是整顆蛋糕"],
    D03: [10733514, "檸檬塔與新鮮檸檬"], D04: [6168373, "陶盤上的一片巴斯克乳酪蛋糕"], D05: [1359318, "白盤上的一片戚風蛋糕"],
    D06: [35985224, "玻璃托盤上排列的可麗露"], D07: [7491900, "巧克力布朗尼搭配香草冰淇淋"], D08: [37325358, "鋪滿莓果與鮮奶油的千層蛋糕"],
    L01: [35926363, "煙燻鮭魚貝果配奶油乳酪與小黃瓜"], L02: [19938473, "撒上帕馬森起司的凱薩雞肉沙拉"], L03: [5555754, "木盤上兩份熱壓帕尼尼"],
    L04: [4730661, "青醬雞肉義大利麵特寫"], L05: [29625872, "夾蛋的可頌三明治與酪梨"], L06: [29172203, "南瓜濃湯配烤麵包"]
  };
  const NOTES = { "咖啡": "自家烘焙・可選冰／熱者請於點餐時告知", "甜品": "每日現烤，售完為止", "午餐輕食": "供應時間 11:00–14:30" };
  const img = (code) => `public/images/dish-${code.toLowerCase()}.webp`; /* 300×300 WebP，由 data/images.json 產生 */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const rows = CSV.trim().split("\n").slice(1).map((l) => { const [cat, code, name, price, desc] = l.split(","); return { cat, code, name, price: Number(price), desc }; });
  const cats = [...new Set(rows.map((r) => r.cat))];

  const tabs = document.getElementById("menu-tabs"), page = document.getElementById("menu-page");
  let cur = 0;

  tabs.innerHTML = cats.map((c, i) => `<button role="tab" id="tab-${i}" aria-controls="menu-page" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c)}</button>`).join("");

  const render = (i, dir) => {
    cur = i;
    const c = cats[i], items = rows.filter((r) => r.cat === c);
    page.setAttribute("aria-labelledby", `tab-${i}`);
    page.innerHTML = `
      <div class="page__head"><h2>${esc(c)}</h2><p>${esc(NOTES[c] || "")}</p></div>
      <ul class="dishes">${items.map((r) => { const [, alt] = PHOTO[r.code]; return `
        <li class="dish">
          <img src="${img(r.code)}" alt="${esc(alt)}" width="132" height="132" loading="lazy">
          <div>
            <div class="dish__line"><h3>${esc(r.name)}</h3><span class="dish__price">${r.price}</span></div>
            <p class="dish__code">${esc(r.code)}</p>
            <p>${esc(r.desc)}</p>
          </div>
        </li>`; }).join("")}</ul>
      <div class="page__foot">
        <span>第 ${i + 1} 頁，共 ${cats.length} 頁・價格單位 NT$</span>
        <div class="page-turn">
          <button type="button" data-turn="-1" aria-label="上一頁" ${i === 0 ? "disabled" : ""}><svg viewBox="0 0 18 18"><path d="M11 3 L5 9 L11 15"/></svg></button>
          <button type="button" data-turn="1" aria-label="下一頁" ${i === cats.length - 1 ? "disabled" : ""}><svg viewBox="0 0 18 18"><path d="M7 3 L13 9 L7 15"/></svg></button>
        </div>
      </div>`;
    [...tabs.children].forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    if (dir) { page.classList.remove("is-turning-next", "is-turning-prev"); void page.offsetWidth; page.classList.add(dir > 0 ? "is-turning-next" : "is-turning-prev"); }
    history.replaceState(null, "", "#" + encodeURIComponent(c));
  };

  const go = (i) => { if (i < 0 || i >= cats.length || i === cur) return; const d = i > cur ? 1 : -1; render(i, d); };

  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go([...tabs.children].indexOf(b)); });
  tabs.addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const n = (cur + k + cats.length) % cats.length; go(n); tabs.children[n].focus();
  });
  page.addEventListener("click", (e) => {
    const b = e.target.closest("[data-turn]"); if (!b) return;
    go(cur + Number(b.dataset.turn));
    page.scrollIntoView({ block: "start" });
  });
  page.addEventListener("animationend", () => page.classList.remove("is-turning-next", "is-turning-prev"));

  window.addEventListener("hashchange", () => { const i = cats.indexOf(decodeURIComponent(location.hash.slice(1))); if (i >= 0) go(i); });
  const start = cats.indexOf(decodeURIComponent(location.hash.slice(1)));
  render(start > 0 ? start : 0);
}
