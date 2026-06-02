# 📝 Site Düzenleme Rehberi — Burak Uzunoğlu

Bu sitedeki tüm yazılar **demo (örnek) içeriktir**. Hepsini kendin değiştirebilirsin.
Dosyaları **TextEdit** (Mac) ya da ücretsiz **VS Code** ile açıp düzenleyebilirsin.

> 💡 **Altın kural:** Sadece `< >` işaretlerinin *arasındaki* yazıları değiştir.
> Etiketlerin (`<h3>`, `<p>` gibi) kendisini silme.

---

## 📂 Dosyalar ne işe yarıyor?

| Dosya | İçerik |
|-------|--------|
| `index.html` | **Ana sayfa** (giriş, hizmetler, işler, blog özeti, iletişim) |
| `gelinler.html` | **Gelinler & Çiftler** sayfası (düğün, dış çekim, hikâye…) |
| `kurumsal.html` | **Kurumsal & Markalar** sayfası (sosyal medya, web…) |
| `blog.html` | Blog liste sayfası |
| `blog/post1.html`, `post2.html`, `post3.html` | Blog yazıları |
| `style.css` | Renkler ve görünüm (ileri seviye) |
| `app.js` | WhatsApp + animasyonlar (ileri seviye) |

---

## ✍️ 1. Yazıları değiştirmek

Dosyayı aç, değiştirmek istediğin cümleyi bul, üzerine yaz. Örnek:

```html
<h3>Düğün Çekimi</h3>
<p>Hazırlıktan gelin almaya kadar günün her anı.</p>
```

➡️ Sadece `Düğün Çekimi` ve alttaki cümleyi değiştir. Kaydet, tarayıcıda yenile.

---

## 📸 2. Fotoğrafları kendi fotoğraflarınla değiştirmek

> ✅ **Site şu an telifsiz (ücretsiz, sorunsuz kullanılabilir) demo fotoğraflarla dolu.**
> Tüm görseller `img/` klasöründe duruyor. İstediğin an kendi fotoğraflarınla değiştir.

**En kolay yol (önerilen):** Kendi fotoğrafını, değiştirmek istediğin dosyayla
**aynı isimde** kaydet ve `img/` klasörüne at (üzerine yaz). Kod değiştirmene gerek kalmaz.

Örnek: Düğün galerisindeki ilk fotoğrafı değiştirmek için kendi fotoğrafını
`g-dugun1.jpg` adıyla kaydedip `img/` klasörüne koy.

**Dosya isimleri ve nerede göründükleri:**

| Dosya | Nerede |
|-------|--------|
| `portre.jpg` | Ana sayfa "Stüdyo" portresi (senin fotoğrafın) |
| `g-dugun1, g-dis1, g-dis2, g-nisan1, g-gelin1, g-film1` | Gelinler sayfası galerisi |
| `k-sosyal1, k-marka1, k-icerik1, k-web1, k-kampanya1, k-video1` | Kurumsal sayfası galerisi |
| `blog1, blog2, blog3` | Blog kapak görselleri |

**Alternatif yol:** HTML'de şu satırı bul ve `src` kısmını değiştir:
```html
<img class="shot" src="img/g-dugun1.jpg" alt="Düğün" loading="lazy" />
```
`img/g-dugun1.jpg` yerine kendi dosya adını yaz.

> 💡 **İpucu:** En iyi görünüm için galeri fotoğraflarını **dikey (portre)**,
> blog kapaklarını **yatay** seç. Boyut farketmez, site otomatik kırpar.

---

## 📞 3. İletişim bilgilerini değiştirmek

Üç sayfanın da **İletişim** bölümünde bunlar var — değiştirmek istersen hepsinde güncelle:

| Bilgi | Şu anki değer | Nerede aranır |
|-------|---------------|----------------|
| WhatsApp | `0541 297 87 07` | `data-wa-direct` yazan satır |
| WhatsApp link | `905412978707` | `wa.me/905412978707` (app.js + butonlar) |
| E-posta | `burakuzunoglu43@gmail.com` | `mailto:` yazan yer |
| Instagram | `@burakuzunoglu0` | `instagram.com/burakuzunoglu0` |

> ⚠️ WhatsApp numarasını değiştirirsen, **`app.js`** dosyasındaki `WA_NUMBER = '905412978707'`
> satırını ve tüm sayfalardaki `wa.me/905412978707` linklerini de güncelle.
> Format: başına ülke kodu **90**, baştaki **0 olmadan** (örn. 0541… → 90541…).

---

## 🎨 4. Renkleri değiştirmek (isteğe bağlı)

`style.css` dosyasının en üstünde:
```css
--gold: #c9a96a;   /* ana vurgu rengi (altın) */
```
Gelinler sayfası gül kurusu, Kurumsal sayfası soğuk gri tonda — onlar da aynı dosyada
`.theme-bridal` ve `.theme-corporate` başlıkları altında.

---

## 📰 5. Blog yazısı eklemek/değiştirmek

- Var olan yazıyı değiştirmek: `blog/post1.html` (vb.) dosyasını aç, başlık ve metni düzenle.
- Listede görünen kısa tanıtımlar: `index.html` ve `blog.html` içindeki `blog-card` bölümleri.

---

## ✅ Değişiklikten sonra

1. Dosyayı **kaydet**.
2. Tarayıcıda sayfayı **yenile** (Cmd+R / Ctrl+R).
3. Beğendiysen siteyi tekrar yayına yükle.

Takıldığın yerde bana yaz, birlikte hallederiz. 🙌
