const {
  AttachmentBuilder,
  ContainerBuilder,
  SeparatorSpacingSize,
  ButtonStyle,
} = require("discord.js");

const StealthPlugin = require("puppeteer-extra-plugin-stealth");
const puppeteer = require("puppeteer-extra");

const path = require("path");
const fs = require("fs");

puppeteer.use(StealthPlugin());

module.exports = {
  usages: ["mystats", "stats", "rep"],
  disabled: false,
  execute: async (client, message, args) => {
    let steamId = args[0];

    if (steamId?.includes("steamcommunity.com/profiles/")) {
      steamId = steamId.split("profiles/")[1].split("/")[0];
    } else if (steamId?.includes("steamcommunity.com/id/")) {
      steamId = steamId.split("id/")[1].split("/")[0];
    }

    if (!steamId) {
      steamId = await client.database.get(message.author.id);
    }

    if (!steamId) {
      return message.reply(
        `Lütfen bir steam ID girin veya hesabınızı \`${client.config.prefix}link <steam id>\` ile eşleştirin!`,
      );
    }

    if (client.isBusy) {
      return message.reply(
        `❌ Şuanda **<@${client.isBusy}>** adlı kullanıcı işlem yapıyor! Lütfen sıranızı bekleyin.`,
      );
    }

    client.isBusy = message.author.id;

    const msg = await message.reply(
      `🚀 **İşlem başlatıldı:** \`${steamId}\` için görünür tarayıcı hazırlanıyor...`,
    );

    let browser;
    const screenshotPath = path.join(
      __dirname,
      `../../stats_${Date.now()}.png`,
    );
    const userDataDir = path.join(__dirname, "../../puppeteer_data");

    try {
      await msg.edit(
        "🖥️ **Görünür Mod:** Tarayıcı penceresi açılıyor. Cloudflare ekranı çıkarsa lütfen bekleyin veya gerekirse manuel onay verin...",
      );

      browser = await puppeteer.launch({
        headless: false,
        executablePath: client.config.chromePath,
        userDataDir: userDataDir,
        ignoreDefaultArgs: ["--enable-automation"],
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--window-size=1920,1080",
          "--disable-blink-features=AutomationControlled",
          "--start-maximized",
          "--lang=tr-TR,tr",
        ],
      });

      const [page] = await browser.pages();

      await page.evaluateOnNewDocument(() => {
        Object.defineProperty(navigator, "webdriver", { get: () => false });
      });

      await page.setViewport({ width: 1920, height: 1080 });

      await page.setUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
      );

      await msg.edit(`🔗 **CSRep.gg** sitesine bağlanılıyor...`);
      const url = `https://csrep.gg/player/${steamId}`;

      await page.goto(url, {
        waitUntil: "domcontentloaded",
        timeout: 90000,
      });

      await msg.edit(
        "🕵️‍♂️ **Doğrulama Bekleniyor:** Eğer ekranda 'I am human' kutucuğu varsa lütfen tıklayın...",
      );

      let attempts = 0;
      while (attempts < 5) {
        const title = await page.title();
        if (
          title.includes("Just a moment...") ||
          title.includes("Cloudflare")
        ) {
          await new Promise((r) => setTimeout(r, 5000));
          attempts++;
        } else {
          break;
        }
      }

      if ((await page.title()).includes("Just a moment...")) {
        await msg.edit(
          "⚠️ **Otomatik geçiş başarısız:** Lütfen açılan pencerede doğrulamayı manuel tamamla (15 saniyen var)...",
        );
        await new Promise((r) => setTimeout(r, 15000));
      }

      await msg.edit("📸 **Giriş Başarılı!** Sayfa içeriği hazırlanıyor...");
      await new Promise((r) => setTimeout(r, 5000));

      await page.screenshot({
        path: screenshotPath,
        clip: {
          x: 300,
          y: 90,
          width: 1620,
          height: 800,
        },
      });
      await msg.edit("⬆️ Ekran görüntüsü Discord'a gönderiliyor...");

      const attachment = new AttachmentBuilder(screenshotPath, {
        name: "csrep_stats.png",
      });

      const container = new ContainerBuilder()
        .addSectionComponents((section) =>
          section
            .addTextDisplayComponents((text) =>
              text.setContent(
                `**[\`${steamId}\`](https://steamcommunity.com/profiles/${steamId})** ID'li steam hesabının istatistikleri`,
              ),
            )
            .setButtonAccessory((button) =>
              button
                .setStyle(ButtonStyle.Link)
                .setLabel("CSRep.gg üzerinde görüntüle")
                .setURL(`https://csrep.gg/player/${steamId}`),
            ),
        )
        .addSeparatorComponents((seperator) =>
          seperator.setDivider(true).setSpacing(SeparatorSpacingSize.Large),
        )
        .addMediaGalleryComponents((gallery) =>
          gallery.addItems((item) =>
            item
              .setURL("attachment://csrep_stats.png")
              .setDescription("CSRep.gg Oyuncu İstatistikleri"),
          ),
        );

      await msg.edit({
        content: null,
        components: [container],
        files: [attachment],
        flags: "IsComponentsV2",
      });

      await browser.close();
      if (fs.existsSync(screenshotPath)) fs.unlinkSync(screenshotPath);

      client.isBusy = null;
    } catch (error) {
      client.log(error);
      if (browser) await browser.close();
      if (fs.existsSync(screenshotPath)) fs.unlinkSync(screenshotPath);
      await msg.edit(
        "❌ **Hata:** Tarayıcıda bir sorun oluştu veya süre doldu.",
      );
      client.isBusy = null;
    }
  },
};
