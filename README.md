# Leveldot Editor website

Leveldot Editor'ün tanıtım ve dokümantasyon sitesi: <https://leveldoteditor.com>
(alan adı Cloudflare'de; DNS kayıtları AGENTS.md'de).

## Kullanım

- **Site:** ana sayfa kısa tanıtım, ekran görüntüleri ve itch.io / Discord / YouTube bağlantıları;
  **Docs** beş başlık altında: başlangıç (Quick Start, Install), level editörü (gezinme, temeller,
  modelleme, texturing ve UV, temalar, kısayollar), Godot, deneysel bölüm (entity'ler, mantık) ve Changelog.
- **Metni değiştirmek:** sayfaların kaynağı `content/docs/*.md`; sonra `python scripts/build.py`.
  Kısayol sayfası editörün kısayol listesinden kendiliğinden üretilir; editörde bir tuş değişince yalnız
  `build.py` çalıştırılır. `master`'a gelen her değişiklik birkaç dakika içinde yayında olur.
- **Yerelde bakmak:** `site/index.html`'i tarayıcıda aç; sunucu gerekmez.

## Sık sorunlar

- `build: the Leveldot editor repository was not found` → editör reposunun yolunu `.source-path`
  dosyasının ilk satırına yaz ya da `--source` ver.
- `build: … names keys the editor does not have` → sayfadaki tuş editörde yok ya da değişmiş; tuşu
  düzelt (fare hareketiyse `build.py` `EXTRA_KEYS`'e ekle).
- `No module named 'markdown'` → `pip install markdown`.
- Site güncellenmedi → GitHub'da repo → **Actions** → **Pages** koşusunun sonucuna bak.
