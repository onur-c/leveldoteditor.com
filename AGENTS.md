# Leveldot Editor website

Leveldot Editor'ün herkese açık statik sitesi (<https://leveldoteditor.com>): tanıtım ana sayfası
(özet, ekran görüntüleri, itch.io / Discord / YouTube bağlantıları) ve kısa dokümantasyon. GitHub Pages'te
`site/` klasöründen yayımlanır.

Bu dosya bu projede çalışan her ajanın (Claude Code, Codex, diğerleri) ortak sözleşmesidir. Proje kuralları
yalnız burada durur; CLAUDE.md yalnız `@AGENTS.md` satırıdır.

## Belgeler (tam liste)

Projede yalnız bu belgeler vardır; yeni bir `.md` önce buraya bir satırla eklenir (kanca, listede olmayan
yeni belgeyi engeller). Geçmiş `git log`'dadır.

| Belge | Ne için |
|---|---|
| `AGENTS.md` | bu sözleşme: komutlar, akış, kurallar, tuzaklar |
| `CLAUDE.md` | yalnız `@AGENTS.md` |
| `README.md` | kullanıcı için: nasıl çalıştırılır, nasıl kullanılır |
| `docs/HANDOFF.md` | şu anki durum, doğrulanmayanlar, bekleyen istekler (değiştirilir, eklenmez) |
| `docs/DECISIONS.md` | kararlar ve nedenleri (ADR) |
| `content/docs/link-godot.md` | site sayfası kaynağı: Link Godot (tuşlar, dosyaların yeri, collision, sorunlar) |
| `content/docs/navigation.md` | site sayfası kaynağı: How to Navigate (ekran, kamera, Outliner / Details, arama, level'lar) |
| `content/docs/basics.md` | site sayfası kaynağı: Basics (seçim, dönüşüm, geri alma) |
| `content/docs/entities.md` | site sayfası kaynağı: Entities (deneysel: yerleştirme, level geçişi, oyun kodu) |
| `content/docs/themes.md` | site sayfası kaynağı: Themes (tema görüntüleri) |
| `content/docs/leveldot-screen.md` | site sayfası kaynağı: Leveldot screen (Godot'taki Levels ve Settings sayfaları) |
| `content/docs/new-entities.md` | site sayfası kaynağı: New entities (deneysel: tip yapma yolları, betik) |
| `content/docs/tools.md` | site sayfası kaynağı: Modeling (`tools.html`: blockout, mesh araçları, prop, kontrol) |
| `content/docs/texturing.md` | site sayfası kaynağı: Texturing and UV (materyal, UV, hotspot, decal, shader) |
| `content/docs/quick-start.md` | site sayfası kaynağı: Quick Start (`site/docs/index.html`, dokümanlarda hep ilk sayfa; indirmeden Godot oyun sahnesine adımlar) |
| `content/docs/changelog.md` | site sayfası kaynağı: Changelog (sürüm notları, en yenisi üstte; dokümanlarda en son sayfa) |
| `content/docs/logic.md` | site sayfası kaynağı: Logic (deneysel grubun son sayfası) |

## Komutlar

| İş | Komut |
|---|---|
| Sayfaları üret | `python scripts/build.py` (editör reposunun `master`'ındaki `docs/SHORTCUTS.md`'yi okur; yol: `--source`, `$env:LEVELDOT_EDITOR_REPO` ya da git-ignored `.source-path` ilk satırı) |
| Yalnız ana sayfayı yaz | `python scripts/build.py --shared-only` |
| Tam kapı (commit öncesi) | `powershell -ExecutionPolicy Bypass -File scripts/ci.ps1` → `CI: ALL GATES PASSED` (editör reposu bulunursa önce `build.py`'yi koşar; duran build kapıyı düşürür) |
| Yayın | `master`'a push → `.github/workflows/pages.yml` denetler ve `site/`'ı yayımlar |

## Çalışma akışı (her ajan)

1. Önce bu dosya, sonra handoff; handoff'taki iddiaları koda ve `git log`'a karşı doğrula.
2. Dosya değiştiren her oturum kendi git worktree'sinde ve branch'inde çalışır; ana kopyadaki
   commit'lenmemiş dosyalar başka bir oturumundur, dokunma.
3. Kod → test → tam kapı yeşil → yalnız açık yollar stage edilir (`git add .` yok) → commit → master'a
   merge → worktree silinir. Sürüm ve ADR numarasını yalnız master'a merge eden verir (yan dal `ADR-TBD`).
4. Belgeler: karar → DECISIONS.md, kural/komut/tuzak → bu dosya, kullanıcıya görünen değişiklik →
   README, iş bitince durum → handoff (değiştirilir, eklenmez). Plan, rapor, not, özet dosyası yok;
   yanlışlaşan metni aynı işte düzelt ya da sil.
5. Metinler UTF-8, Türkçe karakterlerle (ç ğ ı ö ş ü). Sırlar (.env, anahtar, token) asla commit'lenmez.
6. Kullanıcıya soru yalnız felakette (veri kaybı, geri alınamaz adım, kırık master); test listesi yok.

## Kurallar

- **Repo herkese açık.** Yerel yol, kullanıcı adı, e-posta, editörün özel kaynak kodu buraya girmez
  (`check_site.py` sayfalarda yerel yol ve e-posta arar). Editör reposunun yeri yalnız git-ignored `.source-path`'te.
- **Her iddia koddan doğrulanır** (kullanıcı, 2026-12-04: sitede artık olmayan "Create Game Scene…" adımı
  kaldı): düğme adı, menü yolu, adım sırası ve ekran görüntüsü editörün `master`'ındaki kodda
  (`editor-app/`, `godot-addon/`) aranır; var olan sayfa metni ya da kılavuz kanıt sayılmaz. Bir sayfayı
  yeniden yazan ya da kısaltan iş, dokunduğu iddiaları da böyle denetler.
- **Kısa yaz, okuyana güven** (kullanıcı, 2026-12-04: sayfalar şişkindi, "yours / whose" gibi ibareler
  anlamsız): sayfa yalnız ne yapılacağını ve tuşunu söyler. Başlığı tekrar eden giriş cümlesi, okuyanın
  zaten bildiği şey, güvence cümlesi ("hiçbir şeye dokunulmaz", "senin dosyan"), aynı bilgiyi yineleyen
  diyagram, kart ya da not yok; bir bilgi tek sayfada. Yeni sayfa açmadan önce var olana ekle. Birleştirilen
  sayfanın eski adresi `build.py` `REDIRECTS`'e yazılır.
- **Doküman sayfaları** `content/docs/*.md`'den üretilir (`site/docs/*.html` elle düzenlenmez). Yazım:
  İngilizce, sade; her bölüm başlıklı, kısa maddeler / tablolar, üst üste uzun paragraf yok. Anlatılan şey
  editörün kılavuzunda (editör reposu `docs/MANUAL.md`, `LINK-GODOT.md`, `godot-addon/README.md`) olandır; site onu kısaltır,
  yeni iddia eklemez. Kafa karıştıran şey yazılmaz: hata kodları, iç terimler (reaction, export
  schema…), ne anlattığını söylemeyen başlıklar (“Every day”); başlık bölümün işini söyler. Sayfa listesi, sırası ve doküman sekme grupları
  (Getting started, Level editor, Godot, Experimental, Releases): `build.py` `GROUPS`; yeni sayfa mantıkça ait olduğu
  gruba girer. Uygulamadaki **Help → Open Docs** (F1) bu sitenin `/docs/` adresini açar.
- **Tuşlar** `[[Ctrl+S]]` diye yazılır (`/` ile alternatif: `[[F7 / Alt+O]]`); `build.py` onları tuş
  kapakçığına çevirir ve editörün `SHORTCUTS.md`'sinde olmayan bir tuşta durur (fare hareketleri ve araç
  içi tuşlar `EXTRA_KEYS`'te). Shortcuts sayfası tümüyle `SHORTCUTS.md`'den üretilir.
- **Diyagramlar** HTML + CSS'tir, resim değil: `.flow` (kutular ve oklar; telefonda alt alta), `.tree`
  (dosya ağacı), `.annotated` (pencere görüntüsü + numaralı `.pin`'ler, altında `ol.legend`),
  `.ui-strip` (uygulamadan kesilmiş küçük arayüz şeridi), `.keycards`, `.cards`. Tema renklerini
  kullanırlar, ikisinde de okunur. Arayüz görüntüleri `site/img/ui-*.jpg`: editörün güncel smoke render'ı
  `shell-1920.png` ve ondan kesitler (`ui-hotspot-rects.jpg` ve `ui-selection.jpg` kullanıcının kendi ekran görüntüsü); `.pin` konumları görüntüdeki yüzde koordinatlarıdır, görüntü değişince güncellenir.
- **Ortak üst bar ve alt bilgi** `build.py`'deki `header()` / `footer()`'dadır; ana sayfanın
  kaynağında (`content/index.html`) `<!-- header -->` / `<!-- footer -->` işaretlerinin yerine o yazar. Logonun sağ üstündeki **Alpha** hapı
  orada. Bağlantılar (itch.io, Discord, YouTube) yalnız `build.py` `LINKS`'te ve `content/index.html` gövdesinde;
  değişince ikisi birlikte.
- **Öne çıkan: level editörü, 3D modelleme, UV ve texturing; entity ve mantık (logic) arkada** (kullanıcı,
  2026-12-04: deneyseller ve yeterince sınanmadılar). Ana sayfada özellik kartı, ekran görüntüsü ve giriş
  metni onları anlatmaz; yalnız özelliklerin altında tek satırlık `.tag-exp` "Experimental" notu durur.
  Dokümanlarda Entities, New entities, Game code ve Logic doküman sekmelerinin **Experimental** grubundadır
  (Changelog'dan hemen önce; `build.py` `EXPERIMENTAL` o gruptan çıkar), sayfa başlığı etiket taşır (ayrıca
  uzun "gelişiyor" notu yok). Level / Godot sayfaları onlara yalnız kısa, "experimental" işaretli bağlantı verir.
- **Öncelik yukarıda** (kullanıcı, 2026-11-26): her sayfada en çok gereken önce gelir. Ana sayfa:
  tanıtım → Get started → özellikler (önce modelleme, UV, texturing; görüntüler özellik karolarında) → topluluk. Dokümanlarda adımlar diyagram ve
  ayrıntıdan önce; deneysel bölümler en sonda. Kısayol kartları `build.py` `CARD_ORDER`, kart içi
  `FIRST_KEYS` sonra tek tuşlular, sonra kombinasyonlar.
- **Kelimeler editörünkiyle aynı** (kullanıcı, 2026-12-03; editör ADR-381): entity **announces** / **performs**, değerleri **properties**, "ne olunca ne yap" kuralı **reaction**, level çapında olay **level signal**; "setting" yalnız uygulamanın / projenin kendi ayarları. Bağlantı, announcement, command, "does" yazılmaz; `check_site.py` `VOCABULARY` görünen metinde reddeder.
- **Geliştirici ağzı yok** (kullanıcı, 2026-11-27): ne "we / us / our" ne "I / me / my / mine"; ürünün adı
  kullanılır ("Leveldot does…", "on the Leveldot Discord"). `check_site.py` görünen metinde (kod, tuş ve
  dosya ağacı hariç) reddeder.
- **Uzun tire (`\u2014`) yok** (kullanıcı, 2026-12-07): site metinlerinde, HTML'de ve CSS'te uzun tire kullanılmaz; yerine virgül veya `-` yazılır (`check_site.py` reddeder).
- **Changelog** (`changelog.md`, kullanıcı 2026-11-27: adı Changelog, dokümanlarda hep en sonda): itch.io'ya
  çıkan her sürümde en üste bir bölüm (`## 0.220 · Ay Yıl`): en çok üç öne çıkan kart (ilgili doküman bölümüne bağlantı), sonra New / Better /
  Fixed maddeleri. Kaynak editörün `git log`'u ve kılavuzu; yalnız kullanıcının göreceği şey, iç terim yok.
  Changelog yalnız özettir: kullanıcıya yeni bir iş yaptıran her madde (yeni araç, tuş, ayar) aynı işte
  dokümanda ait olduğu bölüme de yazılır; kendiliğinden olan iyileştirme ve düzeltmeler yalnız Changelog'da
  (kullanıcı 2026-11-27: "eklenecekler dokümanın geri kalanında nereye gelmesi gerekiyorsa oraya"). Gereksiz
  bilgi yok (kullanıcı 2026-11-27): kullanıcının işini değiştirmeyen küçük davranışlar (bir kopyanın adı
  gibi) ne Changelog'a ne dokümana yazılır. Ana sayfadaki "Changelog: …" sürümü de değişir. **Örnek entity'ler önerilen bir tasarım değildir** (kullanıcı, 2026-12-03): kullanıcının isterse inceleyip yol bulması içindir; Changelog, devlog ve dokümanlar onları bir işin yolu diye öne çıkarmaz, sıralamaz ("Door / Lift / Spinner'a sürükle" değil, "bir entity'nin altına koyduğun onunla hareket eder"). "Entity'ler oyunda sıradan sahneler" gibi genel ifade yeterli.
- Yayınlanan HTML'de yorum yok (kullanıcı, 2026-11-26): işaret ve notlar `content/`'te kalır, `build.py`
  siler, `check_site.py` reddeder.
- Ana sayfa `content/index.html`'de elle yazılır (`site/index.html` üretilir, elle düzenlenmez), İngilizce; özellik metinleri editörün kılavuzunda olanı
  söyler, olmayan özellik ya da fiyat iddiası yazılmaz.
- Dış kütüphane, web fontu, izleme betiği yok; yalnız `site/` altındaki HTML / CSS / JS.
- **Ana sayfa yerleşimi** (kullanıcı, 2026-12-12, ADR-007): hero tam genişlikte tek bir level görseli
  (`.hero-full`, 3D görünüme kırpılmış; üstündeki yazı her iki temada sabit açık renk). Özellikler
  `.bento` görsel / video karoları, altında `.bento-small` düz karolar; ayrı galeri yok. Karo görselleri
  `a.zoom` içinde; `site/home.js` sayfadaki her `.zoom`'u sayfadan çıkmadan `<dialog id="lightbox">`'ta
  açar (alt yazı görselin `alt`'ı; oklar, Esc, karanlık alana tık). Yeni görüntü bir karoya `a.zoom` ile
  eklenir, düz bağlantı değil. Düğmeler kenarlıksız: dolgu ve tek satır iç parlaklık (kullanıcı,
  2026-12-12: kalın kenarlık istemedi). **Themes** doküman sayfası (ana sayfada tema bölümü yok, ADR-003):
  `site/docs.js`'in yönettiği `.theme-tab` düğmeleri `site/img/theme-*.jpg`
  arasında geçer (aynı sahne, yedi tema; kullanıcının görüntüleri). Görüntüler 1600 px genişliğe
  küçültülüp JPEG 86 kaydedilir. `home.js` de `style.css` gibi `?v=` ile çağrılır.
- Ekran görüntüleri `site/img/shot-*.jpg` (yaklaşık 1600 px geniş, JPEG kalite 90; arches / backrooms /
  hotspot kullanıcının gerçek seviyeleri). Modelleme ve texturing gösteren görüntü seçilir; Logic görünümü
  ana sayfaya konmaz. Yeni görüntü editör reposunun smoke render'larından alınabilir (geçici, detached bir
  worktree'de; Godot koşusu ağır iştir: makinede başka CI / iniş koşmuyorken). Logo ve ikon editörün
  `editor-app/ui/brand/`'ından.
- **Godot ekranı görüntüleri** `site/img/godot-*.jpg`: editör reposunun `leveldot_screen_check`
  render'larından, yalnız Levels / Entities / Autoloads sayfasının kesiti. Yerel yol gösteren görüntü
  (Settings sayfası) alınmaz.
- Arayüz durumları dolgu ile gösterilir, renkli kenarlıkla değil. Telefon genişliği (390 px) yatay
  kaydırmasız çalışır.
- **Alan adı** `leveldoteditor.com` (kullanıcının, Cloudflare Registrar; DNS Cloudflare'de): dört A kaydı
  `185.199.108–111.153` ve `www` CNAME `onur-c.github.io`, hepsi **DNS only** (gri bulut). Cloudflare'in
  "proxy" önerisi uygulanmaz: turuncu bulutta GitHub HTTPS sertifikasını yenileyemez. Özel alan adı
  Pages ayarında (`gh api repos/onur-c/leveldoteditor.com/pages`, `cname`, `https_enforced: true`), repoda
  `CNAME` dosyası yok (Actions ile yayında gerekmez). `github.io` adresi ve `www` alan adına yönlenir.
  Alan adı GitHub hesabına doğrulanmış (TXT `_github-pages-challenge-onur-c`); o kayıt silinmez.

## Tuzaklar

- GitHub Pages tarayıcıya 10 dakika önbellek izni verir: CSS değişip HTML yenilenince eski CSS ile yeni
  sayfa karışır (2026-11-26: işaretler resmin altına "1234567" diye düştü). `style.css` / `docs.js`
  bağlantıları bu yüzden `?v=<içerik özeti>` taşır; `build.py` yazar, `check_site.py` sürümsüz ya da eski
  özeti reddeder. CSS / JS değişince `build.py` koş. `build.py` `site/index.html`'i de yazar: commit'e `site/` bütünüyle girer (2026-11-26: yalnız `site/docs` stage edildi, GitHub denetimi yayını durdurdu).

- Başsız Edge `--window-size=390,…` ile telefonu göstermez (pencere ~500 px'ten daraltılmaz, sayfa kesik
  görünür). Telefon görünümü için sayfayı 390 px genişliğinde bir `<iframe>` içinde render et.
