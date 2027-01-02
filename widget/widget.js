const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight, middle = Alignment.CenterVertically;
const K = { ground: ColorProvider("#C0D4FE", "#152448"), ink: ColorProvider("#111E3B", "#ECF2FE"), soft: ColorProvider("#37486C", "#B3BDD1"), accent: ColorProvider("#1B3D9C", "#ADC7FF"), onAccent: ColorProvider("#FFFFFF", "#152448"), track: ColorProvider("#9BAED5", "#495574"), over: ColorProvider("#8C1D18", "#FFB4AB") };
// Put your own spreadsheet ID here: the long part of its address between /d/ and /edit
const SHEET = "PASTE_YOUR_SPREADSHEET_ID";
const URL = "https://docs.google.com/spreadsheets/d/" + SHEET;
// label in the sheet, name, unit, true if the target is a ceiling
const ROWS = [["Protein", "Protein", "g", false], ["Carbs", "Carbs", "g", true], ["Fat", "Fat", "g", true], ["Fiber", "Fiber", "g", false], ["Sugar", "Sugar", "g", true], ["Saturated Fat", "Sat fat", "g", true], ["Sodium", "Sodium", "mg", true]];

const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, fontFeatureSettings: "tnum", ...more });
const num = v => { const t = String(v ?? "").replace(/,/g, "").trim(); return t !== "" && isFinite(+t) ? +t : null; };
const whole = n => Math.round(n).toLocaleString("en-US");
const seen = r => { if (!r.text) return r.data; try { return JSON.parse(r.text); } catch { return r.data; } };
const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack"];
// The sheet can show its date as 2027-01-31 or 1/31/2027
const isoDate = v => { const t = String(v ?? "").trim(), us = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); return /^\d{4}-\d{2}-\d{2}$/.test(t) ? t : us ? us[3] + "-" + us[1].padStart(2, "0") + "-" + us[2].padStart(2, "0") : ""; };
const dayKey = (ms, zone) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));

async function fetchDay(ctx) {
  const d = seen(await connector.call("get_values", { spreadsheetId: SHEET, range: "'Daily Summary'!A1:F17" }));
  const v = d && Array.isArray(d.values) ? d.values : null;
  if (!v) return false;
  const find = name => v.find(r => Array.isArray(r) && String(r[0] ?? "").startsWith(name));
  const pick = name => { const r = find(name); if (!r || num(r[2]) === null) throw new Error("the sheet has another shape"); return { target: num(r[1]), got: num(r[2]) }; };
  const date = find("Date to show");
  ctx.state.day = { date: date ? isoDate(date[1]) : "", kcal: pick("Calories"), rows: ROWS.map(r => pick(r[0])),
    meals: MEALS.map(name => { const r = v.find(x => Array.isArray(x) && x[0] === name); return r ? { name, kcal: num(r[1]) ?? 0, p: num(r[2]) ?? 0, c: num(r[3]) ?? 0, f: num(r[5]) ?? 0 } : null; }).filter(Boolean) };
  return true;
}

widget = {
  initialState: { day: null, byTap: false, armed: null },
  refreshMinutes: 30,
  async load(ctx) {
    if (ctx.state.byTap) return;
    try { if (!(await fetchDay(ctx))) throw new Error("get_values gave another shape"); }
    catch (e) { if (!String(e.message).includes("changes things")) throw e; ctx.state.byTap = true; }
  },
  timeline(ctx) {
    const d = new Date(ctx.now), night = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime() + 1000;
    const a = ctx.state.armed;
    return [a && a.until > ctx.now ? { at: a.until, state: { armed: null } } : null, { at: night, state: {} }].filter(Boolean).sort((x, y) => x.at - y.at);
  },
  actions: {
    async refresh(ctx) {
      try { await fetchDay(ctx); ctx.state.armed = null; }
      catch (e) { if (!e.declined) throw e; ctx.state.armed = e.confirm ? { until: ctx.now + 20000 } : null; }
    },
  },
  lockScreen: {
    circular: ctx => {
      const k = ctx.state.day?.kcal, left = k && k.target !== null ? k.target - k.got : null;
      const value = left === null ? "Open" : String(Math.round(Math.abs(left))), word = left === null ? "food" : left < 0 ? "over" : "left";
      return Box(M.fillMaxSize().padding(4).semantics({ contentDescription: "Today, " + value + " " + word }), { contentAlignment: Alignment.Center },
        CircularProgressIndicator(M.fillMaxSize(), { progress: k && k.target ? Math.min(1, k.got / k.target) : 0, color: Color.White, trackColor: Color(0x40FFFFFF) }),
        Column(M.padding(11), { horizontalAlignment: Alignment.CenterHorizontally }, say(value, 13, Bold, Color.White, M, { autoSize: TextAutoSize.StepBased({ minFontSize: 8, maxFontSize: 13 }) }), say(word, 11, Normal, Color.White)));
    },
    rectangular: ctx => {
      const k = ctx.state.day?.kcal, left = k && k.target !== null ? k.target - k.got : null;
      return Column(M.fillMaxSize().padding({ horizontal: 18, vertical: 8 }), { verticalArrangement: Arrangement.Center },
        say("Today", 12, Normal, Color.White),
        say(left === null ? "Open" : whole(Math.abs(left)) + (left < 0 ? " over" : " left"), ctx.width < 150 ? 15 : 20, Bold, Color.White));
    },
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, small = ctx.size === "small", E = W < 150 || H < 190 ? 16 : 20, s = ctx.state, day = s.day;
    const flat = H < 160, side = ctx.size === "wide" || flat, high = H >= 280 && W < 250;
    const k = day?.kcal, left = k && k.target !== null ? k.target - k.got : null;
    const old = !!day && !!day.date && day.date !== dayKey(ctx.now, ctx.timeZone);
    const oldName = old ? new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric" }).format(new Date(day.date + "T12:00:00Z")) : "";
    const label = !day ? "Macros" : old ? oldName : left !== null && left < 0 ? "kcal over" : "kcal left";
    const armed = !!s.armed && s.armed.until > ctx.now;
    const again = s.byTap
      ? Button(M.height(32), { onClick: action("refresh"), shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }), contentPadding: PaddingValues({ horizontal: 10 }) }, say(armed ? "Again" : "Load", 13, Medium))
      : IconButton(M.size(20).requiredSize(32), { onClick: action("refresh") }, Icon("arrowClockwise", M.size(20), { tint: K.ink, contentDescription: "Refresh" }));
    const value = !day ? (ctx.loadError ? "No data" : "Loading") : left === null ? whole(k.got) : whole(Math.abs(left));
    const big = !day ? 20 : side && W >= 300 && !flat ? 48 : small && H < 190 ? 20 : small || W < 150 || flat ? 28 : 34;
    const head = Column(M.clickable(openUrl(URL)), { verticalArrangement: Arrangement.spacedBy(small ? 0 : 4) },
      Row(M.fillMaxWidth(), { verticalAlignment: middle }, say(label, 15, Normal, K.soft, M.weight(1)), again),
      say(value, big, Bold, left !== null && left < 0 ? K.over : K.ink, M.fillMaxWidth(), { autoSize: TextAutoSize.StepBased({ minFontSize: 14, maxFontSize: big }) }),
      day && (high || (side && H >= 200) || (!side && H >= 280)) ? say(whole(k.got) + " eaten", 15, Normal, K.soft) : null,
      day && k.target !== null && !flat && (high || H >= 280 || (side && H >= 200)) ? say("of " + whole(k.target), 15, Normal, K.soft) : null);
    const inner = side ? (W - 2 * E) * 0.62 - 16 : W - 2 * E;
    const draw = (i, r, size, tight) => {
      const [, name, unit, cap] = ROWS[i], t = r.target, over = cap && t !== null && r.got > t;
      const got = over && Math.round(r.got) === Math.round(t) ? r.got.toFixed(1) : whole(r.got);
      const amount = inner < (side ? 150 : 130) || t === null ? got + " " + unit : got + "/" + whole(t) + " " + unit;
      return Column(M.fillMaxWidth().fillParentMaxHeight(1 / size).padding({ vertical: tight ? 0 : 4 }).clickable(openUrl(listH / size < 33 ? null : URL)).semantics({ contentDescription: name + ", " + whole(r.got) + (t === null ? "" : " of " + whole(t)) + " " + unit + (over ? ", over" : "") }), { verticalArrangement: Arrangement.spacedBy(tight ? 2 : 4, middle) },
        Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(6), verticalAlignment: middle },
          say(name, 13, SemiBold, over ? K.over : K.ink, M.weight(1)), say(amount, 13, Normal, over ? K.over : K.soft)),
        LinearProgressIndicator(M.fillMaxWidth().height(tight ? 4 : 8), { progress: t ? Math.min(1, r.got / t) : 0, color: over ? K.over : K.accent, trackColor: K.track }));
    };
    const extra = day && (high || H >= 280) ? 44 : 0;
    const pad = small && H < 190 ? 12 : 16;
    const listH = side ? H - 2 * (flat ? 12 : E) : small ? H - 2 * pad - 32 - big * 1.2 : H - 16 - E - 8 - 36 - big * 1.2 - extra;
    const size = small ? 3 : Math.max(3, Math.floor(listH / (44 * Math.min(ctx.fontScale, 1.2))));
    const tight = listH / size < 40;
    const cell = M.fillMaxWidth();
    const meal = (m, item) => tight
      ? Row(cell.fillParentMaxHeight(1 / size), { verticalAlignment: middle, horizontalArrangement: Arrangement.spacedBy(6) }, say(item.name, 13, SemiBold, K.ink, M.weight(1)), say(whole(item.kcal), 13, Normal, K.soft))
      : Column(cell.fillParentMaxHeight(1 / size).padding({ vertical: 3 }).clickable(openUrl(URL)), { verticalArrangement: Arrangement.spacedBy(2, middle) },
          Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(6) }, say(item.name, 13, SemiBold, K.ink, M.weight(1)), say(whole(item.kcal), 13, Normal, K.soft)),
          say(inner < 200 ? whole(item.p) + "P " + whole(item.c) + "C " + whole(item.f) + "F" : "Protein " + whole(item.p) + " · Carbs " + whole(item.c) + " · Fat " + whole(item.f), 13, Normal, K.soft));
    const row = (i, x) => draw(i, x, size, tight);
    const body = (m) => day
      ? LazyColumn(m, itemsIndexed(day.rows, { key: i => "r" + i }, row), items(day.meals ?? [], { key: x => x.name }, x => meal(0, x)))
      : Column(m, { verticalArrangement: Arrangement.Center, horizontalAlignment: Alignment.CenterHorizontally }, say(ctx.loadError ? "Try again" : "Food log", 15, Normal, K.soft));
    return Surface({ color: K.ground, contentColor: K.ink }, side
      ? Row(M.fillMaxSize().padding({ horizontal: E, vertical: flat ? 12 : E }), { horizontalArrangement: Arrangement.spacedBy(16) },
          Column(M.width((W - 2 * E) * 0.38), head), body(M.weight(1).fillMaxHeight()))
      : Column(M.fillMaxSize().padding({ horizontal: E, top: small ? pad : 16, bottom: small ? pad : E }), { verticalArrangement: Arrangement.spacedBy(small ? 0 : 8) },
          head, body(M.fillMaxWidth().weight(1))));
  },
};
