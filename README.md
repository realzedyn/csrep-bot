# csrep-bot
[csrep.gg](https://cs2rep.gg) sitesi için basit Discord botu.

Arkadaşlarla CS2 oynadığımız dönemlerde sık sık https://cs2rep.gg sitesinden istatistiklerimize bakıyorduk ve bizim için zaman kaybıydı bu. Bir süre sonra işi biraz basitleştirmek istedim ve bu projeyi geliştirdim.

Botun amacı, bir tarayıcı açıp [siteye](https://cs2rep.gg) girip bakana kadar direkt Discord üzerinden `!stats <steamId>` komutu ile istatistikleri görüntülemek. Tabi işleri daha da kolaylaştırmak için `!link` (eşleştirme) sistemi de ekledim.

Yaptığı iş basit. Belirlenen URL'i açar ve sitenin yüklenmesini bekledikten sonra ekran görüntüsü alıp Discord'a gönderir.

Aslında site API desteği verse ortaya çok daha kullanışlı bir şeyler çıkarabilirdim ama işimizi en kolay ve en hızlı şekilde çözen yöntem bu oldu.

Not: Artık site API desteği veriyor - https://csrep.gg/docs

# Kurulum
Projenin çalışması için hostladığınız makinede (local pc/vds) Chrome tabanlı bir tarayıcı olması gerekiyor ve Path'ini (chrome.exe) config kısmında belirtmeniz gerekiyor.

```Örnek -> "chromePath": "C:\\Users\\x\\AppData\\Local\\imput\\Helium\\Application\\chrome.exe"```

Daha sonra projeyi hostladığınız makinede çalıştırın. Ardından Discord sunucunuzda `!stats` komutunu kullanın. Daha sonra hostladığınız makinede bir tarayıcı açılacak. Açılan tarayıcı penceresinden Cloudflare doğrulamasını manuel olarak yapın. Bir kez yaptıktan sonra bir daha istemeyecektir ve sistem olması gerektiği gibi çalışacaktır.

Bu projeyi çok kötü bir VDS üzerinde kullandığımız için bekleme süreleri (`setTimeout()`) olması gerektiğinden fazla. Eğer hostladığınız makine güçlü ise bu bekleme sürelerini `commands/mystats.js` kısmından bulup düşürebilirsiniz. Eğer çok uzun tutarsanız bu süreyi doğal olarak bot yavaş çalışır, vakit kaybı olur. Eğer çok kısa tutarsanız, site tam açılmadığı için bot SS aldığında Loader kısmını SS alır yani istatistikler tam yüklenmeden SS alır buda işinize yaramaz.
