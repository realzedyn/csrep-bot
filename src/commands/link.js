const { ButtonBuilder, ButtonStyle, ActionRowBuilder } = require("discord.js");

module.exports = {
  usages: ["link", "eşle"],
  disabled: false,
  execute: async (client, message, args) => {
    const found = await client.database.get(message.author.id);

    if (found) {
      return message.reply({
        content: `:x: Zaten bir steam hesabın eşleşmiş! - **[\`${found}\`](<https://steamcommunity.com/profiles/${found}>)**`,
        components: [
          new ActionRowBuilder().addComponents(
            new ButtonBuilder()
              .setCustomId(`unlink:${message.author.id}`)
              .setLabel("Eşleşmeyi Kaldır")
              .setStyle(ButtonStyle.Danger),
          ),
        ],
      });
    }

    if (!args[0]) {
      return message.reply("Lütfen bir steam ID girin!");
    }

    await client.database.put(message.author.id, args[0]);

    message.reply(
      `**[\`${args[0]}\`](<https://steamcommunity.com/profiles/${args[0]}>)** ID'li steam hesabın başarıyla eşlendi!`,
    );
  },
};
