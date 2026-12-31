(function () {
  const DATA = window.CALENDAR_DATA;
  const YEAR = 2027;
  const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const MONTHS = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
  const DOW = ["日", "一", "二", "三", "四", "五", "六"];

  const statusEl = document.getElementById("status");
  const monthLabel = document.getElementById("month-label");
  const dayNumber = document.getElementById("day-number");
  const weekdayLabel = document.getElementById("weekday-label");
  const fullDate = document.getElementById("full-date");
  const scene = document.getElementById("scene");
  const quoteText = document.getElementById("quote-text");
  const quoteSource = document.getElementById("quote-source");
  const gridTitle = document.getElementById("grid-title");
  const monthGrid = document.getElementById("month-grid");

  let view = null;
  let followToday = true;
  let lastTodayKey = "";
  let midnightTimer = null;
  let honorRequestedDate = true;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function shanghaiNow() {
    if (window.__CALENDAR_NOW) return new Date(window.__CALENDAR_NOW);
    const params = new URLSearchParams(window.location.search);
    const override = params.get("now");
    if (override) {
      const parsed = new Date(override);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return new Date();
  }

  function shanghaiParts(date) {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Shanghai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });
    const bag = {};
    fmt.formatToParts(date).forEach(function (part) {
      bag[part.type] = part.value;
    });
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      year: Number(bag.year),
      month: Number(bag.month),
      day: Number(bag.day),
      weekday: weekdayMap[bag.weekday],
      hour: Number(bag.hour),
      minute: Number(bag.minute),
      second: Number(bag.second)
    };
  }

  function keyOf(parts) {
    return parts.year + "-" + pad(parts.month) + "-" + pad(parts.day);
  }

  function parseKey(key) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key || "");
    if (!m) return null;
    return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
  }

  function daysInMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function weekdayOf(year, month, day) {
    return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  }

  function dayOfYear(year, month, day) {
    const start = Date.UTC(year, 0, 1);
    const now = Date.UTC(year, month - 1, day);
    return Math.round((now - start) / 86400000) + 1;
  }

  function clampToYear(parts) {
    if (parts.year < YEAR) return { year: YEAR, month: 1, day: 1, outside: "before" };
    if (parts.year > YEAR) return { year: YEAR, month: 12, day: 31, outside: "after" };
    return { year: YEAR, month: parts.month, day: parts.day, outside: null };
  }

  function requestedView() {
    const params = new URLSearchParams(window.location.search);
    const raw = parseKey(params.get("date"));
    if (raw && raw.year === YEAR && raw.month >= 1 && raw.month <= 12 && raw.day >= 1 && raw.day <= daysInMonth(YEAR, raw.month)) {
      return raw;
    }
    return null;
  }

  function contentFor(year, month, day) {
    const doy = dayOfYear(year, month, day);
    const quote = DATA.QUOTES[(doy - 1) % DATA.QUOTES.length];
    const picture = DATA.SCENES[(doy - 1) % DATA.SCENES.length];
    return { doy: doy, quote: quote, picture: picture };
  }

  function setStatus(today, shown) {
    if (today.year === YEAR) {
      statusEl.hidden = true;
      statusEl.textContent = "";
      return;
    }
    const nearest = today.year < YEAR
      ? { month: 1, day: 1, label: "2027年1月1日" }
      : { month: 12, day: 31, label: "2027年12月31日" };
    const showingNearest = shown.month === nearest.month && shown.day === nearest.day;
    statusEl.hidden = false;
    statusEl.textContent = showingNearest
      ? ("今天是" + today.year + "年" + today.month + "月" + today.day + "日，不在2027年日历里。下面先显示最近的一天：" + nearest.label + "。进入2027年后，打开页面会自动换成当天。")
      : ("今天是" + today.year + "年" + today.month + "月" + today.day + "日，不在2027年日历里。当前查看的是2027年" + shown.month + "月" + shown.day + "日。进入2027年后，打开页面会自动换成当天。");
  }

  function renderGrid(year, month, selectedDay, today) {
    gridTitle.textContent = year + "年" + MONTHS[month - 1];
    monthGrid.innerHTML = "";
    DOW.forEach(function (label) {
      const cell = document.createElement("div");
      cell.className = "dow";
      cell.textContent = label;
      monthGrid.appendChild(cell);
    });
    const first = weekdayOf(year, month, 1);
    for (let i = 0; i < first; i += 1) {
      const empty = document.createElement("div");
      empty.className = "empty";
      monthGrid.appendChild(empty);
    }
    const total = daysInMonth(year, month);
    for (let day = 1; day <= total; day += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-cell";
      btn.textContent = String(day);
      btn.setAttribute("aria-label", year + "年" + month + "月" + day + "日");
      if (today.year === year && today.month === month && today.day === day) btn.classList.add("is-today");
      if (day === selectedDay) btn.classList.add("is-selected");
      btn.addEventListener("click", function () {
        followToday = false;
        view = { year: year, month: month, day: day };
        render();
      });
      monthGrid.appendChild(btn);
    }
  }

  function render() {
    const today = shanghaiParts(shanghaiNow());
    lastTodayKey = keyOf(today);
    if (!view) {
      const asked = honorRequestedDate ? requestedView() : null;
      honorRequestedDate = false;
      if (asked) {
        view = asked;
        followToday = false;
      } else {
        const nearest = clampToYear(today);
        view = { year: nearest.year, month: nearest.month, day: nearest.day };
        followToday = today.year === YEAR;
      }
    } else if (followToday && today.year === YEAR) {
      view = { year: today.year, month: today.month, day: today.day };
    }

    setStatus(today, view);
    const weekday = weekdayOf(view.year, view.month, view.day);
    const item = contentFor(view.year, view.month, view.day);

    monthLabel.textContent = view.year + "年 " + MONTHS[view.month - 1];
    dayNumber.textContent = String(view.day);
    weekdayLabel.textContent = WEEKDAYS[weekday];
    fullDate.textContent = view.year + "年" + view.month + "月" + view.day + "日 · 第" + item.doy + "天";
    scene.src = "scenes/" + item.picture.id + ".svg";
    scene.alt = item.picture.alt;
    quoteText.textContent = item.quote.text;
    quoteSource.textContent = "毛泽东　" + item.quote.source + "　《毛泽东选集》" + item.quote.volume;
    document.title = view.month + "月" + view.day + "日 · 每日金句";
    renderGrid(view.year, view.month, view.day, today);
  }

  function shiftDay(delta) {
    const utc = Date.UTC(view.year, view.month - 1, view.day + delta);
    const next = new Date(utc);
    const year = next.getUTCFullYear();
    if (year !== YEAR) return;
    followToday = false;
    view = { year: year, month: next.getUTCMonth() + 1, day: next.getUTCDate() };
    render();
  }

  function goToday() {
    const today = shanghaiParts(shanghaiNow());
    const nearest = clampToYear(today);
    followToday = today.year === YEAR;
    view = { year: nearest.year, month: nearest.month, day: nearest.day };
    render();
  }

  function msUntilNextShanghaiMidnight() {
    const now = shanghaiNow();
    const parts = shanghaiParts(now);
    const elapsed = ((parts.hour * 60 + parts.minute) * 60 + parts.second) * 1000 + now.getMilliseconds();
    return Math.max(1000, 86400000 - elapsed + 250);
  }

  function scheduleMidnight() {
    if (midnightTimer) clearTimeout(midnightTimer);
    midnightTimer = setTimeout(function () {
      const today = shanghaiParts(shanghaiNow());
      if (keyOf(today) !== lastTodayKey) {
        followToday = today.year === YEAR;
        view = null;
        render();
      }
      scheduleMidnight();
    }, msUntilNextShanghaiMidnight());
  }

  function watchClock() {
    setInterval(function () {
      const today = shanghaiParts(shanghaiNow());
      const key = keyOf(today);
      if (key !== lastTodayKey) {
        followToday = today.year === YEAR;
        view = null;
        render();
        scheduleMidnight();
      }
    }, 15000);
  }

  document.getElementById("prev-day").addEventListener("click", function () { shiftDay(-1); });
  document.getElementById("next-day").addEventListener("click", function () { shiftDay(1); });
  document.getElementById("today-btn").addEventListener("click", goToday);

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      const today = shanghaiParts(shanghaiNow());
      if (keyOf(today) !== lastTodayKey) {
        view = null;
        render();
        scheduleMidnight();
      }
    }
  });

  render();
  scheduleMidnight();
  watchClock();
})();
