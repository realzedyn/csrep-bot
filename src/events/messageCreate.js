const { Events } = require("discord.js");

module.exports = {
  name: Events.MessageCreate,
  once: false,
  disabled: false,
  execute: async (client, message) => {
    if (
      message.guild &&
      !message.author.bot &&
      message.content.startsWith(client.config.prefix)
    ) {
      const args = message.content
        .slice(client.config.prefix.length)
        .trim()
        .split(/ +/);

      const commandName = args.shift().toLowerCase();
      const command = client.commands.find((c) =>
        c.usages.includes(commandName),
      );

      if (command)
        command.execute(client, message, args).catch((err) => {
          client.log(err);

          return message.reply({
            content: "An error occurred while executing the command.",
          });
        });
    }
  },
};
