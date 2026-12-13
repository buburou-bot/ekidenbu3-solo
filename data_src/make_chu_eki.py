#!/usr/bin/env python3
# 2025 県中学駅伝（男子）の総合・1区を 3km×6=18km 換算し、src/data_chu_eki.js を生成する。
# 取得ページ: data_src/chu_eki_2025/{slug}.html（ほぼニート練習）。距離の公式上書きあり。
import json, re, math
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC_OUT = ROOT.parent / "src" / "data_chu_eki.js"
HTML_DIR = ROOT / "chu_eki_2025"
PREF_JS = ROOT.parent / "src" / "data_pref.js"

PREF = [None,"北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知","三重","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]
SLUG = {
    "北海道":"hokkaido","青森":"aomori","岩手":"iwate","宮城":"miyagi","秋田":"akita","山形":"yamagata",
    "福島":"fukushima","茨城":"ibaraki","栃木":"tochigi","群馬":"gunma","埼玉":"saitama","千葉":"chiba",
    "東京":"tokyo","神奈川":"kanagawa","新潟":"niigata","富山":"toyama","石川":"ishikawa","福井":"fukui",
    "山梨":"yamanashi","長野":"nagano","岐阜":"gifu","静岡":"shizuoka","愛知":"aichi","三重":"mie",
    "滋賀":"shiga","京都":"kyoto","大阪":"osaka","兵庫":"hyogo","奈良":"nara","和歌山":"wakayama",
    "鳥取":"tottori","島根":"shimane","岡山":"okayama","広島":"hiroshima","山口":"yamaguchi",
    "徳島":"tokushima","香川":"kagawa","愛媛":"ehime","高知":"kochi","福岡":"fukuoka","佐賀":"saga",
    "長崎":"nagasaki","熊本":"kumamoto","大分":"oita","宮崎":"miyazaki","鹿児島":"kagoshima","沖縄":"okinawa",
}
# 公式などで確認した距離（ブログが 3km と丸めている場合の上書き）
# 東京: 東京都中体連 公式PDF https://www.tokyoctr.com/kekka/25/top.pdf （1区3.216 / 2〜6区2.992）
DIST_OVERRIDE = {
    "tokyo": [3.216, 2.992, 2.992, 2.992, 2.992, 2.992],
}
DIST_SRC = {
    "tokyo": "公式PDF（東京中体連 tokyoctr.com/kekka/25/top.pdf）1区3.216km・2〜6区2.992km",
}

# 全中2025 公式（滋賀・希望が丘 3.0km×6） https://jaaf-shiga.com/results/athle32/20251214zekiden/rel001.html
ZEN = {
    "tot": [57*60+1, 57*60+58, 58*60+54, 59*60+29],  # 1/5/10/16位
    "ace": [9*60+13, 9*60+20, 9*60+25, 9*60+30],
    "src": "第33回全国中学校駅伝2025（2025-12-14、滋賀・希望が丘、公式3.0km×6）。総合成績 rel001.html。1区区間賞9:13（坂井俊太）、5/10/16位は全チーム1区の順位付け。優勝木瀬（群馬）57:01（実戦の1区は9:28でエース区間ではなかったが、ゲームでは1区にエースを置く）。大会記録56:33（2018 桂・京都）。",
}

CLUB_RE = re.compile(
    r"\[OP\]|【OP】|\(OP\)|ｵｰﾌﾟﾝ|オープン|クラブ|ｸﾗﾌﾞ|Club|CLUB|走友会|Athlete|AC\b|Team\s|TEAM\s|陸上クラブ|陸上ｸﾗﾌﾞ",
    re.I,
)
TEAM_RE = re.compile(r"^((?:0:)?\d+:\d{2}:\d{2})\s+(.+)$")


def parse_clock(s):
    s = s.strip()
    m = re.match(r"^(?:(\d+):)?(\d+):(\d+)$", s)
    if not m:
        return None
    h = int(m.group(1) or 0)
    return h * 3600 + int(m.group(2)) * 60 + int(m.group(3))


def fmt(sec):
    if sec is None:
        return "-"
    sec = int(round(sec))
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    if h:
        return f"{h}:{m:02d}:{s:02d}"
    return f"{m}:{s:02d}"


def decode(path):
    raw = Path(path).read_bytes()
    for enc in ("utf-8", "cp932"):
        try:
            t = raw.decode(enc)
            if "駅伝" in t or "区" in t:
                return t
        except Exception:
            pass
    return raw.decode("utf-8", "replace")


def textify(t):
    t = re.sub(r"<script[\s\S]*?</script>", " ", t, flags=re.I)
    t = re.sub(r"<style[\s\S]*?</style>", " ", t, flags=re.I)
    t = re.sub(r"<[^>]+>", "\n", t)
    t = re.sub(r"&nbsp;", " ", t)
    t = re.sub(r"&#8211;", "-", t)
    t = re.sub(r"&amp;", "&", t)
    lines = [re.sub(r"\s+", " ", ln).strip() for ln in t.splitlines()]
    return [ln for ln in lines if ln]


def is_club(name):
    return bool(CLUB_RE.search(name or ""))


def parse_page(path, slug):
    t = decode(path)
    lines = textify(t)
    dists = {}
    in_toc = False
    for ln in lines:
        if "目次" in ln or re.search(r"男子.*(チーム結果|1区)", ln):
            in_toc = True
        if in_toc:
            m = re.match(r"([1-6])区[（(]([0-9.]+)\s*km[)）]", ln)
            if m and int(m.group(1)) not in dists:
                dists[int(m.group(1))] = float(m.group(2))
            if "女子" in ln and dists:
                break
        if len(dists) == 6:
            break
    if len(dists) < 6:
        for ln in lines:
            m = re.match(r"([1-6])区[（(]([0-9.]+)\s*km[)）]", ln)
            if m and int(m.group(1)) not in dists:
                dists[int(m.group(1))] = float(m.group(2))
            if len(dists) == 6:
                break
    kms = [dists.get(i, 3.0) for i in range(1, 7)]
    if slug in DIST_OVERRIDE:
        kms = DIST_OVERRIDE[slug][:]

    winner = None
    wm = re.search(r"が((?:0:)?\d+:\d{2}:\d{2})で(制し|優勝)", t)
    if wm:
        winner = parse_clock(wm.group(1))

    idx_men = None
    for i, ln in enumerate(lines):
        if ("男子" in ln and "チーム" in ln) or ln.endswith("男子 チーム結果"):
            idx_men = i
            break
    if idx_men is None:
        for i, ln in enumerate(lines):
            if ln == "チーム結果":
                idx_men = i
                break
    teams = []
    if idx_men is not None:
        for ln in lines[idx_men:]:
            if re.search(r"男子\s*1区|1区[（(]", ln) and teams:
                break
            if ln.startswith("女子") and teams:
                break
            m = TEAM_RE.match(ln)
            if m:
                tm = parse_clock(m.group(1))
                name = m.group(2).strip()
                if tm and 40 * 60 <= tm <= 100 * 60 and not is_club(name):
                    teams.append((tm, name))

    # 発表の優勝タイムを1位に（オープン混在で順不同のとき）
    teams.sort(key=lambda x: x[0])
    if winner:
        official = [x for x in teams if x[0] >= winner - 1]
        if official:
            teams = official

    idx1 = None
    for i, ln in enumerate(lines):
        if re.search(r"男子.*1区[（(]|1区[（(][0-9.]+km[)）]結果", ln) and "女子" not in ln:
            idx1 = i
            break
    if idx1 is None:
        for i, ln in enumerate(lines):
            if re.search(r"1区[（(].*結果", ln):
                idx1 = i
                break
    sec1 = []
    if idx1 is not None:
        i = idx1
        while i < len(lines) - 1:
            if lines[i] == "1":
                t0 = parse_clock(lines[i + 1])
                if t0 and 6 * 60 <= t0 <= 25 * 60:
                    break
            i += 1
        while i < len(lines) - 1:
            if re.fullmatch(r"\d+", lines[i]):
                tm = parse_clock(lines[i + 1]) if i + 1 < len(lines) else None
                if tm and 6 * 60 <= tm <= 25 * 60:
                    team = lines[i + 3] if i + 3 < len(lines) else ""
                    # 行構造: rank, time, name, team, cum, cumrank
                    if not is_club(team):
                        sec1.append(tm)
                    i += 6
                    continue
            if re.search(r"2区[（(]|男子 2区|女子", lines[i]) and sec1:
                break
            i += 1
            if len(sec1) >= 120:
                break

    return {
        "kms": kms,
        "n_teams": len(teams),
        "n_sec1": len(sec1),
        "winner": winner,
        "teams": teams[:20],
        "teams_all": teams,
        "tot_raw": [teams[k][0] if k < len(teams) else None for k in (0, 4, 9, 15)],
        "ace_raw": [sec1[k] if k < len(sec1) else None for k in (0, 4, 9, 15)],
        "sec1_n": len(sec1),
    }


def norm_total(t, kms):
    return t * 18.0 / sum(kms) if t and sum(kms) else None


def norm_leg(t, km):
    return t * 3.0 / km if t and km else None


def at(arr, k):
    """1-based rank k from 0-based array, last if short."""
    if not arr:
        return None
    i = min(max(0, k - 1), len(arr) - 1)
    return arr[i]


def load_prefdata():
    t = PREF_JS.read_text(encoding="utf-8")
    objs = re.findall(r'\{"n": "[^"]+".*?"idxH": [^\n]+\}', t)
    by = {}
    for o in objs:
        d = json.loads(o)
        by[d["n"]] = d
    return by


# チーム数が16に満たない県は、実測の最下位から線形外挿せず、実測県の典型的な広がりで埋める
DEFAULT_SP = {5: 1.033, 10: 1.060, 16: 1.082}

def pick4(vals, sp=None):
    """from a list of times, return [1,5,10,16]. Short fields use typical spreads."""
    sp = sp or DEFAULT_SP
    out = []
    for r in (1, 5, 10, 16):
        if not vals:
            out.append(None)
            continue
        if r <= len(vals):
            out.append(vals[r - 1])
        else:
            out.append(vals[0] * sp[r])
    return out


# ---- Round 15: 県中学駅伝の出場校全体（実測の総合タイム・校名）。相手＝上位10校＋その下より毎年5校抽選 ----
NAME_BAD = re.compile(r"[A-Za-zＡ-Ｚａ-ｚ\[\]・\.\(\)ｱ-ﾝ]|クラブ|ｸﾗﾌﾞ|走友会|合同|連合|選抜|拠点|OP")
def clean_name(n):
    """data_school.js の chu と同じ規則で校名を整える。使えない名前は ''（ゲーム側でその県の学校名を割り当てる）"""
    n = (n or "").strip().replace("･", "")
    if NAME_BAD.search(n) or not re.fullmatch(r"[\u3040-\u30ff\u4e00-\u9fffー々ヶ０-９0-9]+", n) or len(n) < 2 or len(n) > 9:
        return ""
    return n if re.search(r"(中|中等|学園|学院|付属|附属|学校)$", n) else n + "中"

FIELD_MIN = 20   # 出場校がこれより少ない県は、実測の分布の形で 20 校まで補う（上位10＋下位から5校を引くため）


def main():
    prefs = load_prefdata()
    parsed = {}
    for i, name in enumerate(PREF):
        if not name:
            continue
        slug = SLUG[name]
        fp = HTML_DIR / f"{slug}.html"
        if fp.exists() and fp.stat().st_size > 1000:
            try:
                parsed[name] = parse_page(fp, slug)
                parsed[name]["slug"] = slug
            except Exception as e:
                parsed[name] = {"error": str(e), "slug": slug}
        else:
            parsed[name] = {"missing": True, "slug": slug}

    # 実測の 3km 換算を集め、導出用の比率を決める
    ratios = []  # tot0_eq / ekiC
    acefracs = []
    spreads = {5: [], 10: [], 16: []}
    rows = [None]
    notes = []

    for i, name in enumerate(PREF):
        if not name:
            continue
        p = parsed[name]
        pd = prefs[name]
        t3 = pd["chu"]["3000"]
        ekiC = pd["ekiC"]
        rec = {"n": name, "src": "", "kms": [3, 3, 3, 3, 3, 3], "method": "derived"}

        tot_eq = ace_eq = None
        if not p.get("missing") and not p.get("error") and p.get("n_teams", 0) >= 5:
            kms = p["kms"]
            raw_tots = []
            # use official filtered team list
            # re-read from parse: only 1,5,10,16 stored; need full list
            # parse_page only kept tot_raw 4 values and first 20 teams
            teams_times = [x[0] for x in p.get("teams", [])]
            # we only stored 20; enough for 16
            tot_raw4 = pick4(teams_times)
            tot_eq = [norm_total(x, kms) if x else None for x in tot_raw4]
            ace_raw4 = p["ace_raw"][:]
            # if short ace list, pick4
            if p["n_sec1"] >= 5:
                # ace_raw is already 1,5,10,16 (with Nones)
                # rebuild from... we didn't keep full sec1. Use ace_raw and fill.
                ace_eq = [norm_leg(x, kms[0]) if x else None for x in ace_raw4]
                # fill missing ace from neighbors later
            rec["kms"] = kms
            rec["raw_tot"] = tot_raw4
            rec["raw_ace"] = ace_raw4
            rec["n_teams"] = p["n_teams"]
            rec["n_sec1"] = p["n_sec1"]
            if tot_eq and tot_eq[0] and ekiC:
                ratios.append(tot_eq[0] / ekiC)
            if tot_eq and tot_eq[0] and ace_eq and ace_eq[0]:
                acefracs.append(ace_eq[0] / (tot_eq[0] / 6.0))
            if tot_eq and tot_eq[0]:
                for j, r in enumerate((5, 10, 16)):
                    if tot_eq[j + 1]:
                        spreads[r].append(tot_eq[j + 1] / tot_eq[0])
            rec["method"] = "2025"
            src_d = DIST_SRC.get(p.get("slug", ""), "")
            km_s = "+".join(f"{k:g}" for k in kms)
            rec["src"] = (
                f"2025県中学駅伝男子（ほぼニート練習のリザルト、{p['n_teams']}チーム）。"
                f"コース{km_s}km、総合・1区を3.0km×6=18kmに比例換算。"
                + ((" 距離: " + src_d) if src_d else " 距離は同ページの区間表記（東京のみ公式PDFで上書き）。")
            )
        rec["_tot_eq"] = tot_eq
        rec["_ace_eq"] = ace_eq
        rec["_t3"] = t3
        rec["_ekiC"] = ekiC
        rows.append(rec)

    def med(a):
        a = sorted(x for x in a if x and x > 0)
        return a[len(a) // 2] if a else None

    r_ken = med(ratios) or 0.985
    a_frac = med(acefracs) or 0.96
    # clamp ace frac to a sensible range
    if not (0.93 <= a_frac <= 0.99):
        a_frac = 0.96
    sp = {r: (med(spreads[r]) or {5: 1.035, 10: 1.06, 16: 1.09}[r]) for r in (5, 10, 16)}
    notes.append(
        f"実測県の 3km換算1位総合 / 全中代表ekiC の中央値 = {r_ken:.4f}。"
        f"1区/（総合÷6）の中央値 = {a_frac:.4f}。"
        f"総合の広がり（5/10/16位÷1位）中央値 = {sp[5]:.4f}/{sp[10]:.4f}/{sp[16]:.4f}。"
    )

    ROAD = 15  # 3000mトラック → 3kmロードの目安（秒）

    def derive(pd_row, tot_seed=None, ace_seed=None):
        t3 = pd_row["_t3"]
        ekiC = pd_row["_ekiC"]
        tot0 = (tot_seed[0] if tot_seed and tot_seed[0] else None) or (ekiC * r_ken)
        tot = [
            tot0,
            tot0 * sp[5],
            tot0 * sp[10],
            tot0 * sp[16],
        ]
        # 3000m の厚みで広がりを補正（上位と16位の比）
        if len(t3) >= 16 and t3[0] > 0:
            r16 = t3[15] / t3[0]
            # 駅伝チームの広がりは個人3000mより狭い。寄せる。
            r16 = 1 + (r16 - 1) * 0.6
            r16 = max(1.04, min(1.16, r16))
            # 5,10 は対数的
            tot[3] = tot0 * r16
            tot[1] = tot0 * (1 + (r16 - 1) * 0.4)
            tot[2] = tot0 * (1 + (r16 - 1) * 0.7)
        ace = [tot[k] / 6.0 * a_frac for k in range(4)]
        # 1位エースは 3000m1位+ROAD も参照（極端に速く／遅くしない）
        track_ace = t3[0] + ROAD if t3 else None
        if track_ace:
            # トラックより15秒以上速くはしない。遅すぎる（+40秒超）場合は寄せる。
            lo = t3[0] - 10
            hi = t3[0] + 40
            ace[0] = min(max(ace[0], lo), hi)
            # シードがあるなら実測優先で後から上書き
        if tot_seed:
            for k in range(4):
                if tot_seed[k]:
                    tot[k] = tot_seed[k]
        if ace_seed:
            for k in range(4):
                if ace_seed[k]:
                    ace[k] = ace_seed[k]
        # 欠けたエースを総合から補う
        for k in range(4):
            if ace[k] is None or ace[k] <= 0:
                ace[k] = tot[k] / 6.0 * a_frac
            # 1区が平均より遅い（換算前の長い1区や非エース）ならエース相当に直す
            avg = tot[k] / 6.0
            if ace[k] > avg * 0.995:
                ace[k] = avg * a_frac
            # 総合に対して1区が極端に速い（オープン混入や誤パース）ときはチーム平均比に戻す
            if ace[k] < avg * 0.90:
                ace[k] = avg * a_frac
            ace[k] = max(ace[k], tot[k] * 0.145)
            ace[k] = min(ace[k], tot[k] / 6.0 * 0.99)
        # トラック1位より15秒以上速い1区は持ち上げる（計測・下りコースの疑い）
        if t3:
            if ace[0] < t3[0] - 15:
                ace[0] = t3[0] - 10
                if ace[0] >= tot[0] / 6.0 * 0.99:
                    ace[0] = tot[0] / 6.0 * a_frac
        # 単調増加と、薄いフィールドの暴騰を抑える
        cap = [None, tot[0] * 1.10, tot[0] * 1.14, tot[0] * 1.20]
        ace_cap = [None, ace[0] * 1.10, ace[0] * 1.14, ace[0] * 1.20]
        for k in range(1, 4):
            tot[k] = min(tot[k], cap[k])
            ace[k] = min(ace[k], ace_cap[k])
            tot[k] = max(tot[k], tot[k - 1] + 8)
            ace[k] = max(ace[k], ace[k - 1] + 2)
        return [int(round(x)) for x in tot], [int(round(x)) for x in ace]

    # 実測の広がり: 16位に対する r 位の比（出場校30以上の県の中央値）
    ext = {}
    for r in range(17, 41):
        vals = []
        for i, name in enumerate(PREF):
            if not name: continue
            p = parsed[name]
            if p.get('missing') or p.get('error'): continue
            ta = [x[0] for x in p.get('teams_all', [])]
            if len(ta) >= 40 and ta[15] > 0: vals.append(ta[r - 1] / ta[15])
        ext[r] = med(vals) or (1 + 0.004 * (r - 16))
    # 単調に
    for r in range(17, 41):
        if ext[r] < (ext.get(r - 1, 1.0)): ext[r] = ext[r - 1] + 0.001

    out = [None]
    for i, name in enumerate(PREF):
        if not name:
            continue
        rec = rows[i]
        tot_seed = rec.get("_tot_eq")
        ace_seed = rec.get("_ace_eq")
        if tot_seed and all(v is None for v in tot_seed):
            tot_seed = None
        if ace_seed and all(v is None for v in ace_seed):
            ace_seed = None
        if rec["method"] == "2025" and tot_seed and tot_seed[0]:
            tot, ace = derive(rec, tot_seed, ace_seed)
            method = "2025"
        else:
            tot, ace = derive(rec, None, None)
            method = "derived"
            rec["src"] = (
                "2025県中学駅伝のリザルトが取れなかったため、data_pref.js の当該県3000m（全中通信ランキング等）と"
                f"全国中学駅伝2025の県代表タイム ekiC={fmt(rec['_ekiC'])} から導出。"
                f"3kmロード ≒ 3000mトラック+{ROAD}秒、総合1位 ≒ ekiC×{r_ken:.3f}（実測県の3km換算/全中の中央値）、"
                f"1区=総合÷6×{a_frac:.3f}（エース区間）。"
            )
        rec["tot"] = tot
        rec["ace"] = ace
        rec["method"] = method
        out.append(
            {
                "n": name,
                "tot": tot,
                "ace": ace,
                "kms": [round(x, 3) for x in rec["kms"]],
                "method": method,
                "src": rec["src"],
                "n_teams": rec.get("n_teams"),
                "raw_tot": rec.get("raw_tot"),
                "raw_ace": rec.get("raw_ace"),
            }
        )


    # ---- 出場校全体（18km換算の総合タイム・校名）----
    field = [None]
    for i, name in enumerate(PREF):
        if not name: continue
        p = parsed[name]; rec = out[i]
        kms = p.get("kms") if not (p.get("missing") or p.get("error")) else None
        real = []
        if kms and p.get("n_teams", 0) >= 5:
            for tm, nm in p["teams_all"]:
                real.append((int(round(norm_total(tm, kms))), clean_name(nm)))
        # 実測が無い・少ない県: 1/5/10/16位の目標タイム(rec['tot'])から線形補間し、16位より下は実測の広がりの比で伸ばす
        tot4 = rec["tot"]
        def synth(r):
            if r <= 1: return tot4[0]
            if r <= 5: return tot4[0] + (tot4[1] - tot4[0]) * (r - 1) / 4
            if r <= 10: return tot4[1] + (tot4[2] - tot4[1]) * (r - 5) / 5
            if r <= 16: return tot4[2] + (tot4[3] - tot4[2]) * (r - 10) / 6
            return tot4[3] * ext[min(r, 40)] if r <= 40 else tot4[3] * ext[40] * (1 + 0.004 * (r - 40))
        if len(real) < FIELD_MIN:
            n0 = len(real); last = real[-1][0] if real else 0
            for r in range(n0 + 1, FIELD_MIN + 1):
                if n0 >= 16:   # 実測の最後の校から、実測の広がりの比で伸ばす
                    t = last * ext[min(r, 40)] / ext[min(n0, 40)] if n0 > 16 else last * ext[min(r, 40)]
                elif n0 >= 1:
                    t = max(synth(r), last + 8 * (r - n0))
                else:
                    t = synth(r)
                real.append((int(round(t)), ""))
        # 昇順（同じタイムは上位10校のうちの順序を保つ）。実測校名は順位とセットで保持
        real.sort(key=lambda x: x[0])
        field.append({"t": [x[0] for x in real], "n": [x[1] for x in real], "real": min(len(real), p.get("n_teams", 0) if not (p.get("missing") or p.get("error")) else 0)})

    # JS
    lines = []
    lines.append("// 自動生成: data_src/make_chu_eki.py （出典・仮定は README.md と各県の src を参照）")
    lines.append("// 県中学駅伝・全中駅伝の相手チーム目標タイム（3.0km×6=18km 換算、秒）。tot/ace はフィールド1/5/10/16位。")
    lines.append("// ゲームでは1区をエース区間とし、各チームの1区が最速になるよう割振る。")
    lines.append("var CHU_ZEN_EKI = " + json.dumps({"tot": ZEN["tot"], "ace": ZEN["ace"], "src": ZEN["src"]}, ensure_ascii=False) + ";")
    lines.append("var CHU_KEN_EKI = [null,")
    for i, rec in enumerate(out[1:], 1):
        slim = {"n": rec["n"], "tot": rec["tot"], "ace": rec["ace"], "method": rec["method"], "src": rec["src"]}
        comma = "," if i < 47 else ""
        lines.append(json.dumps(slim, ensure_ascii=False) + comma)
    lines.append("];")
    lines.append("// 県中学駅伝の出場校全体（2025実測。18km換算の総合タイム昇順 t・校名 n。n が空の校は名前を使えなかった／実測がなく補った校）。")
    lines.append("// 相手は 上位10校＋それより下から毎年5校を抽選（real=実測の出場校数。それより後ろは実測の広がりの比で補った）")
    lines.append("var CHU_KEN_FIELD = [null,")
    for i in range(1, 48):
        f = field[i]
        comma = "," if i < 47 else ""
        lines.append(json.dumps({"t": f["t"], "n": f["n"], "real": f["real"]}, ensure_ascii=False, separators=(",", ":")) + comma)
    lines.append("];")
    SRC_OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")

    compact = {
        "zen": ZEN,
        "stats": {"ratio_ken": r_ken, "ace_frac": a_frac, "spread": sp, "notes": notes},
        "prefs": out[1:],
    }
    (ROOT / "chu_eki_targets.json").write_text(json.dumps(compact, ensure_ascii=False, indent=2), encoding="utf-8")

    print("ratio_ken", round(r_ken, 4), "ace_frac", round(a_frac, 4), "spreads", {k: round(v, 4) for k, v in sp.items()})
    print(f"{'県':4} {'方式':8} {'総合 1/5/10/16':36} {'1区 1/5/10/16':32} ekiC  3000#1")
    for rec, row in zip(out[1:], rows[1:]):
        tots = "/".join(fmt(x) for x in rec["tot"])
        aces = "/".join(fmt(x) for x in rec["ace"])
        print(f"{rec['n']:4} {rec['method']:8} {tots:36} {aces:32} {fmt(row['_ekiC'])} {fmt(row['_t3'][0])}")
    print("wrote", SRC_OUT, "and chu_eki_targets.json")


if __name__ == "__main__":
    main()
