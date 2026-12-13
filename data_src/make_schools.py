#!/usr/bin/env python3
# 都道府県別の学校名リストを生成: src/data_school.js
#  chu: 2025県中学駅伝（男子）の実際の出場校名（ほぼニート練習のリザルト、クラブ・合同チームは除く）＋その県の市町村名の中学
#  cities: その県の市町村名（高校名・中学名の生成に使う）
import re, json
from pathlib import Path
ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "src" / "data_school.js"
PREF = ["北海道","青森","岩手","宮城","秋田","山形","福島","茨城","栃木","群馬","埼玉","千葉","東京","神奈川","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","愛知","三重","滋賀","京都","大阪","兵庫","奈良","和歌山","鳥取","島根","岡山","広島","山口","徳島","香川","愛媛","高知","福岡","佐賀","長崎","熊本","大分","宮崎","鹿児島","沖縄"]
SLUG = dict(zip(PREF, "hokkaido aomori iwate miyagi akita yamagata fukushima ibaraki tochigi gunma saitama chiba tokyo kanagawa niigata toyama ishikawa fukui yamanashi nagano gifu shizuoka aichi mie shiga kyoto osaka hyogo nara wakayama tottori shimane okayama hiroshima yamaguchi tokushima kagawa ehime kochi fukuoka saga nagasaki kumamoto oita miyazaki kagoshima okinawa".split()))
CITIES = {
"北海道":"札幌 旭川 函館 釧路 帯広 北見 小樽 苫小牧 室蘭 千歳 江別 岩見沢 網走 滝川 名寄 根室",
"青森":"青森 八戸 弘前 十和田 むつ 五所川原 黒石 三沢 つがる 平川 七戸 野辺地",
"岩手":"盛岡 花巻 北上 一関 奥州 釜石 宮古 大船渡 久慈 二戸 遠野 滝沢",
"宮城":"仙台 石巻 塩釜 古川 白石 名取 多賀城 気仙沼 登米 大崎 角田 岩沼",
"秋田":"秋田 横手 大館 能代 湯沢 由利本荘 大仙 鹿角 男鹿 潟上 北秋田 仙北",
"山形":"山形 鶴岡 酒田 米沢 新庄 天童 寒河江 上山 村山 長井 東根 南陽",
"福島":"福島 郡山 いわき 会津若松 白河 須賀川 喜多方 相馬 二本松 田村 南相馬 伊達",
"茨城":"水戸 土浦 つくば 日立 古河 取手 鹿嶋 石岡 笠間 龍ケ崎 牛久 ひたちなか",
"栃木":"宇都宮 小山 足利 栃木 佐野 那須 鹿沼 日光 大田原 真岡 矢板 さくら",
"群馬":"前橋 高崎 太田 桐生 伊勢崎 館林 渋川 藤岡 富岡 安中 沼田 みどり",
"埼玉":"さいたま 川越 熊谷 所沢 越谷 春日部 草加 川口 狭山 深谷 上尾 久喜",
"千葉":"千葉 船橋 柏 市川 松戸 市原 成田 木更津 習志野 佐倉 八千代 館山",
"東京":"八王子 町田 立川 府中 調布 三鷹 練馬 足立 江戸川 世田谷 板橋 葛飾",
"神奈川":"横浜 川崎 相模原 藤沢 茅ヶ崎 平塚 小田原 厚木 鎌倉 横須賀 大和 秦野",
"新潟":"新潟 長岡 上越 三条 柏崎 新発田 燕 村上 十日町 佐渡 魚沼 糸魚川",
"富山":"富山 高岡 射水 魚津 氷見 砺波 黒部 滑川 小矢部 南砺 立山 入善",
"石川":"金沢 小松 七尾 加賀 白山 野々市 能美 輪島 珠洲 羽咋 かほく 内灘",
"福井":"福井 敦賀 越前 鯖江 坂井 大野 小浜 あわら 勝山 美浜 若狭 永平寺",
"山梨":"甲府 甲斐 笛吹 富士吉田 南アルプス 都留 山梨 韮崎 北杜 大月 上野原 中央",
"長野":"長野 松本 上田 飯田 佐久 伊那 諏訪 塩尻 須坂 中野 小諸 安曇野",
"岐阜":"岐阜 大垣 多治見 高山 各務原 関 美濃 中津川 土岐 可児 恵那 瑞穂",
"静岡":"静岡 浜松 沼津 富士 磐田 掛川 藤枝 焼津 三島 島田 御殿場 袋井",
"愛知":"名古屋 豊橋 岡崎 一宮 豊田 春日井 安城 刈谷 津島 半田 瀬戸 小牧",
"三重":"津 四日市 伊勢 松阪 鈴鹿 桑名 名張 亀山 伊賀 志摩 鳥羽 熊野",
"滋賀":"大津 草津 彦根 長浜 近江八幡 守山 栗東 甲賀 野洲 湖南 東近江 高島",
"京都":"京都 宇治 亀岡 舞鶴 福知山 綾部 長岡京 城陽 向日 京田辺 木津川 宮津",
"大阪":"大阪 堺 東大阪 豊中 吹田 枚方 高槻 茨木 八尾 寝屋川 岸和田 和泉",
"兵庫":"神戸 姫路 西宮 尼崎 明石 加古川 宝塚 伊丹 川西 三田 豊岡 小野",
"奈良":"奈良 橿原 生駒 大和郡山 天理 桜井 香芝 五條 葛城 御所 宇陀 高取",
"和歌山":"和歌山 田辺 橋本 御坊 海南 新宮 有田 紀の川 岩出 かつらぎ 白浜 串本",
"鳥取":"鳥取 米子 倉吉 境港 岩美 八頭 湯梨浜 琴浦 北栄 大山 智頭 日南",
"島根":"松江 出雲 浜田 益田 大田 安来 江津 雲南 隠岐 奥出雲 邑南 飯南",
"岡山":"岡山 倉敷 津山 玉野 笠岡 総社 井原 高梁 新見 備前 瀬戸内 真庭",
"広島":"広島 福山 呉 東広島 尾道 三原 廿日市 三次 府中 庄原 竹原 安芸",
"山口":"山口 下関 宇部 周南 防府 岩国 萩 下松 光 長門 柳井 美祢",
"徳島":"徳島 鳴門 阿南 吉野川 小松島 美馬 三好 阿波 板野 石井 藍住 北島",
"香川":"高松 丸亀 坂出 善通寺 観音寺 さぬき 東かがわ 三豊 綾川 多度津 琴平 宇多津",
"愛媛":"松山 今治 新居浜 西条 宇和島 八幡浜 大洲 伊予 四国中央 東温 西予 松前",
"高知":"高知 南国 土佐 香美 四万十 須崎 安芸 宿毛 香南 室戸 いの 佐川",
"福岡":"福岡 北九州 久留米 飯塚 大牟田 筑紫野 春日 太宰府 宗像 行橋 直方 柳川",
"佐賀":"佐賀 唐津 鳥栖 伊万里 武雄 鹿島 小城 嬉野 神埼 多久 有田 基山",
"長崎":"長崎 佐世保 諫早 大村 島原 平戸 雲仙 五島 壱岐 対馬 西海 松浦",
"熊本":"熊本 八代 玉名 天草 荒尾 山鹿 菊池 宇城 合志 人吉 阿蘇 水俣",
"大分":"大分 別府 中津 日田 佐伯 臼杵 津久見 竹田 豊後高田 杵築 宇佐 由布",
"宮崎":"宮崎 都城 延岡 日南 小林 日向 串間 西都 えびの 高鍋 国富 綾",
"鹿児島":"鹿児島 鹿屋 薩摩川内 霧島 出水 姶良 指宿 日置 志布志 奄美 曽於 阿久根",
"沖縄":"那覇 沖縄 浦添 名護 宜野湾 糸満 石垣 宮古島 豊見城 うるま 南城 北谷",
}
def decode(p):
    raw = Path(p).read_bytes()
    for enc in ("utf-8", "cp932"):
        try: return raw.decode(enc)
        except Exception: pass
    return raw.decode("utf-8", "replace")
def team_names(slug):
    names = []
    for d in ("chu_eki_2025", "chu_eki"):
        fp = ROOT / d / (slug + ".html")
        if not fp.exists() or fp.stat().st_size < 1000: continue
        t = decode(fp)
        t = re.sub(r"<script[\s\S]*?</script>", " ", t, flags=re.I)
        t = re.sub(r"<style[\s\S]*?</style>", " ", t, flags=re.I)
        t = re.sub(r"<[^>]+>", "\n", t)
        lines = [re.sub(r"\s+", " ", x).strip() for x in t.splitlines()]
        lines = [x for x in lines if x]
        # 男子 チーム結果 の直後の "H:MM:SS 校名" 行を、1区の表が始まるまで読む
        start = None
        for i, ln in enumerate(lines):
            if "男子" in ln and "チーム" in ln and "結果" in ln:
                start = i; break
        if start is None: continue
        got = []
        for ln in lines[start:]:
            if re.search(r"1区[（(]", ln) and got: break
            if ln.startswith("女子") and got: break
            m = re.match(r"^(?:0:)?\d+:\d{2}:\d{2}\s+(.+)$", ln)
            if not m: continue
            n = m.group(1).strip().replace("･", "")
            if re.search(r"[A-Za-zＡ-Ｚａ-ｚ\[\]・\.\(\)ｱ-ﾝ]|クラブ|ｸﾗﾌﾞ|走友会|合同|連合|選抜|拠点|OP", n): continue
            if not re.fullmatch(r"[\u3040-\u30ff\u4e00-\u9fffー々ヶ０-９0-9]+", n): continue
            if len(n) < 2 or len(n) > 9: continue
            got.append(n)
        names = got
        if len(names) >= 8: break
    out = []
    for n in names:
        if re.search(r"(中|中等|学園|学院|付属|附属|学校)$", n): s = n
        else: s = n + "中"
        if s not in out: out.append(s)
    return out[:40]
data = {}
for p in PREF:
    cs = CITIES[p].split()
    assert len(cs) >= 12, p
    data[p] = {"cities": cs[:12], "chu": team_names(SLUG[p])}
lines = ["// 自動生成: data_src/make_schools.py （出典は README.md 参照）",
 "// 都道府県別の学校名の素材。cities: 県内の市町村名（高校名・中学名の生成用）、chu: 2025県中学駅伝（男子）の実在の出場校名（クラブ・合同チームを除く）",
 "var SCHOOLDATA = [null,"]
for i, p in enumerate(PREF):
    lines.append(json.dumps({"n": p, **data[p]}, ensure_ascii=False) + ("," if i < 46 else ""))
lines.append("];")
OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
for p in PREF: print(p, len(data[p]["chu"]), data[p]["chu"][:4])
