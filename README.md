# csrep-bot

CS2 oyuncularının istatistiklerini Discord üzerinden hızlıca görüntüleyebilmesi için geliştirilmiş basit bir Discord botu.

Arkadaşlarla CS2 oynadığımız dönemlerde sık sık cs2rep.gg üzerinden istatistiklerimize bakıyorduk. Ancak her seferinde siteye girip oyuncu profili aramak gereksiz zaman kaybına dönüşmeye başlamıştı. Bu süreci biraz daha pratik hale getirmek için bu projeyi geliştirdim.

Botun amacı oldukça basit: Tarayıcı açıp siteye gitmek yerine, Discord üzerinden `!stats <steamId>` komutunu kullanarak oyuncu istatistiklerini görüntülemek. Kullanımı daha da kolaylaştırmak için bir hesap eşleştirme sistemi (`!link`) de ekledim.

## Nasıl Çalışıyor?

Bot, ilgili oyuncunun profil URL'ini açar, sayfanın tamamen yüklenmesini bekler ve ardından ekran görüntüsü alarak sonucu Discord kanalına gönderir.

Normal şartlarda site bir API sunsaydı çok daha gelişmiş ve verimli bir sistem geliştirilebilirdi. Ancak proje geliştirildiği dönemde API desteği bulunmadığından, ihtiyacımızı en hızlı ve pratik şekilde çözen yöntem bu oldu.

> Not: Site artık resmi API desteği sunuyor.
> https://csrep.gg/docs

## Kurulum

Projeyi çalıştıracağınız makinede (yerel bilgisayar veya VDS) Chrome tabanlı bir tarayıcının kurulu olması gerekir. Tarayıcı yolunu (`chrome.exe`) yapılandırma dosyasında belirtmeniz gerekmektedir.

Örnek:

```json
{
  "chromePath": "C:\\Users\\x\\AppData\\Local\\imput\\Helium\\Application\\chrome.exe"
}
```

Yapılandırmayı tamamladıktan sonra botu çalıştırın ve Discord sunucunuzda `!stats` komutunu kullanın.

İlk kullanımda bot, barındırdığınız makinede bir tarayıcı penceresi açacaktır. Açılan pencereden Cloudflare doğrulamasını manuel olarak tamamlamanız gerekir. Bu işlem genellikle yalnızca bir kez yapılır; doğrulama sonrasında bot normal şekilde çalışmaya devam eder.

## Performans Notu

Bu proje geliştirilirken oldukça düşük özelliklere sahip bir VDS kullanıldığı için bekleme süreleri (`setTimeout`) normalden uzun tutulmuştur.

Daha güçlü bir sunucu veya bilgisayarda çalıştırıyorsanız, `commands/mystats.js` dosyasındaki bekleme sürelerini azaltabilirsiniz.

* Süre çok uzun olursa bot gereğinden yavaş çalışır.
* Süre çok kısa olursa sayfa tam yüklenmeden ekran görüntüsü alınabilir.
* Bu durumda istatistikler yerine yükleme ekranı (loader) görüntülenir.

Bu nedenle kullandığınız sunucunun performansına göre uygun süreleri belirlemeniz önerilir.
