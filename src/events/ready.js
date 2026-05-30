const { Events } = require("discord.js");

module.exports = {
  name: Events.ClientReady,
  once: true,
  disabled: false,
  execute: async (client) => {
    console.clear();
    client.log(`Logged in as ${client.user.tag}`);
  },
};
