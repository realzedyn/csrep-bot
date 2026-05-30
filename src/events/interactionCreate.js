const { Events } = require("discord.js");

module.exports = {
  name: Events.InteractionCreate,
  once: false,
  disabled: false,
  execute: async (client, interaction) => {
    if (interaction.isButton()) {
      if (interaction.customId.startsWith("unlink:")) {
        const executorId = interaction.customId.split(":")[1];

        if (executorId != interaction.user.id) {
          return interaction.reply({
            content: `Bu eşleştirmeyi sadece sahibi (<@${executorId}>) kaldırabilir!`,
            flags: "Ephemeral",
          });
        }

        await client.database.del(interaction.user.id);

        interaction.update({
          content: "Eşleştirme başarıyla kaldırıldı!",
          components: [],
        });
      }
    }
  },
};
