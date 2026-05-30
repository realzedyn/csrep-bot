const { Client, GatewayIntentBits, Collection } = require("discord.js");
const { readdirSync } = require("fs");
const { Level } = require("level");
const { join } = require("path");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.config = require("../config.json");

client.database = new Level(join(__dirname, "database"));
client.commands = new Collection();
client.isBusy = null;

client.log = (string) => {
  console.log(`[${new Date().toLocaleString()}] [github.com/realzedyn] - ${string}`);
};

let eventCount = 0;
let commandCount = 0;

// --------------------- Event Loader ---------------------
client.log("Loading events...");
for (const file of readdirSync(join(__dirname, "events"))) {
  const event = require(join(__dirname, "events", file));

  if (event.disabled) continue;

  if (event.once) {
    client.once(event.name, (...args) => event.execute(client, ...args));
  } else {
    client.on(event.name, (...args) => event.execute(client, ...args));
  }

  eventCount++;
}
client.log(`Loaded ${eventCount} events`);

// --------------------- Command Loader ---------------------
client.log("Loading commands...");
for (const file of readdirSync(join(__dirname, "commands"))) {
  const command = require(join(__dirname, "commands", file));

  if (command.disabled) continue;

  client.commands.set(command.usages[0], command);

  commandCount++;
}
client.log(`Loaded ${commandCount} commands`);

// --------------------- Init ---------------------
client.login(client.config.token);
