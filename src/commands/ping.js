module.exports = {
  usages: ["ping", "p"],
  disabled: false,
  execute: async (client, message, args) => {
    message.reply({
      content: `Pong! ${client.ws.ping}ms`,
    });
  },
};
