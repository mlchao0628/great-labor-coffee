/* Great Labor 咖啡：共用腳本（訂位對話框、即將舉辦的活動） */
{
  /* 營業時間：0 = 週日 … 6 = 週六，[開門, 打烊]（以分鐘計） */
  const HOURS = { 0: [510, 1080], 1: [480, 1080], 2: [480, 1080], 3: [480, 1080], 4: [480, 1080], 5: [480, 1320], 6: [510, 1080] };
  const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseYmd = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const hm = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const nice = (d) => `${d.getMonth() + 1} 月 ${d.getDate()} 日（週${WEEK[d.getDay()]}）`;

  /* ---------- 即將舉辦的活動 ---------- */
  const nextDays = (weekday, count, startMin) => {
    const out = [], d = today(), now = new Date();
    while (out.length < count) {
      const t = new Date(d); t.setMinutes(startMin);
      if (d.getDay() === weekday && t > now) out.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  };
  document.querySelectorAll("[data-event-dates]").forEach((ul) => {
    const [weekday, start] = ul.dataset.eventDates.split(",").map(Number);
    ul.innerHTML = nextDays(weekday, 3, start).map((d, i) =>
      `<li class="${i === 0 ? "is-next" : ""}"><span>${i === 0 ? "下一場" : "之後"}</span><time datetime="${ymd(d)}T${hm(start)}">${nice(d)} ${hm(start)}</time></li>`).join("");
  });

  /* ---------- 訂位對話框 ---------- */
  const dlg = document.createElement("dialog");
  dlg.className = "reserve";
  dlg.setAttribute("aria-labelledby", "reserve-title");
  dlg.innerHTML = `
    <div class="reserve__head">
      <h2 id="reserve-title">訂位</h2>
      <p>最多可預訂 60 天內的座位。9 位以上請來電 (02) 2291-0000。</p>
      <button class="media-control reserve__close" type="button" aria-label="關閉" data-close><svg viewBox="0 0 14 14"><path d="M3 3 L11 11 M11 3 L3 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    </div>
    <form id="reserve-form" novalidate>
      <div class="field field--full">
        <label for="r-name">姓名</label>
        <input id="r-name" name="name" autocomplete="name" maxlength="20" required>
        <p class="field__error" id="r-name-err"></p>
      </div>
      <div class="field">
        <label for="r-people">用餐人數</label>
        <select id="r-people" name="people" required>${Array.from({ length: 8 }, (_, i) => `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${i + 1} 位</option>`).join("")}</select>
        <p class="field__error"></p>
      </div>
      <div class="field">
        <label for="r-date">日期</label>
        <input id="r-date" name="date" type="date" required>
        <p class="field__error" id="r-date-err"></p>
      </div>
      <div class="field field--full">
        <label for="r-time">時間</label>
        <select id="r-time" name="time" required></select>
        <p class="field__hint" id="r-time-hint"></p>
        <p class="field__error" id="r-time-err"></p>
      </div>
      <div class="reserve__actions">
        <button class="btn btn--primary" type="submit">送出訂位</button>
        <button class="btn btn--secondary" type="button" data-close>取消</button>
      </div>
    </form>
    <div class="reserve__done" hidden>
      <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27"/><path d="M17 29 L25 37 L40 20" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h3>已收到你的訂位</h3>
      <p id="r-summary"></p>
      <button class="btn btn--primary" type="button" data-close>完成</button>
    </div>`;
  document.body.append(dlg);

  const form = dlg.querySelector("form"), done = dlg.querySelector(".reserve__done");
  const fName = form.elements.name, fDate = form.elements.date, fTime = form.elements.time, fPeople = form.elements.people;
  const setErr = (input, msg) => { input.setAttribute("aria-invalid", msg ? "true" : "false"); const e = input.closest(".field").querySelector(".field__error"); e.textContent = msg; if (msg) input.setAttribute("aria-describedby", e.id); };

  const fillTimes = () => {
    const keep = fTime.value;
    fTime.innerHTML = "";
    if (!fDate.value) { fTime.innerHTML = `<option value="">請先選擇日期</option>`; fTime.disabled = true; return; }
    const d = parseYmd(fDate.value), [open, close] = HOURS[d.getDay()];
    const now = new Date(), isToday = ymd(d) === ymd(now), nowMin = now.getHours() * 60 + now.getMinutes();
    const slots = [];
    for (let m = open; m <= close - 60; m += 30) if (!isToday || m > nowMin + 30) slots.push(m);
    fTime.disabled = !slots.length;
    fTime.innerHTML = slots.length ? `<option value="">選擇時間</option>` + slots.map((m) => `<option${hm(m) === keep ? " selected" : ""}>${hm(m)}</option>`).join("") : `<option value="">今天已無可訂時段</option>`;
    document.getElementById("r-time-hint").textContent = `週${WEEK[d.getDay()]}營業 ${hm(open)}–${hm(close)}，最後訂位時間為打烊前 1 小時。` + (d.getDay() === 5 ? "19:30 起為開放麥克風之夜。" : "") + (d.getDay() === 6 ? "10:00–11:30 有咖啡品飲活動。" : "");
  };

  const open = () => {
    form.reset(); form.hidden = false; done.hidden = true;
    [fName, fDate, fTime].forEach((i) => setErr(i, ""));
    const t = today(), max = new Date(t); max.setDate(max.getDate() + 60);
    fDate.min = ymd(t); fDate.max = ymd(max); fDate.value = "";
    fillTimes();
    dlg.showModal();
    fName.focus();
  };

  fDate.addEventListener("change", () => { setErr(fDate, ""); fillTimes(); });
  fName.addEventListener("input", () => setErr(fName, ""));
  fTime.addEventListener("change", () => setErr(fTime, ""));

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let ok = true, first = null;
    const fail = (i, m) => { setErr(i, m); ok = false; first ??= i; };
    if (!fName.value.trim()) fail(fName, "請填寫姓名");
    if (!fDate.value) fail(fDate, "請選擇日期");
    else if (fDate.value < fDate.min || fDate.value > fDate.max) fail(fDate, "請選擇今天起 60 天內的日期");
    if (!fTime.value) fail(fTime, fDate.value ? "請選擇時間" : "選好日期後再選時間");
    if (!ok) { first.focus(); return; }
    const d = parseYmd(fDate.value);
    const entry = { name: fName.value.trim(), people: Number(fPeople.value), date: fDate.value, time: fTime.value, createdAt: new Date().toString() };
    try { const all = JSON.parse(localStorage.getItem("gl-reservations") || "[]"); all.push(entry); localStorage.setItem("gl-reservations", JSON.stringify(all)); } catch (e) { /* 無法儲存時仍顯示確認 */ }
    document.getElementById("r-summary").textContent = `${entry.name}，${nice(d)} ${entry.time}，${entry.people} 位。我們會在當天為你留好座位，期待見到你。`;
    form.hidden = true; done.hidden = false;
    done.querySelector("button").focus();
  });

  dlg.addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target === dlg) dlg.close(); });
  document.querySelectorAll("[data-reserve]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(); }));
  if (location.hash === "#reserve") open();
}
