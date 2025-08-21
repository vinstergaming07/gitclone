// index.js
import { Client, GatewayIntentBits } from "discord.js";
import fetch from "node-fetch";
import "dotenv/config";

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  // Trigger when user says "!insult me"
  if (message.content.toLowerCase().includes("!insult me")) {
    try {
      const res = await fetch("https://evilinsult.com/generate_insult.php?lang=en&type=json");
      const data = await res.json();

      await message.reply(data.insult || "You're not even worth insulting...");
    } catch (err) {
      console.error("API Error:", err);
      await message.reply("Bruh, even the insult API gave up on you 💀");
    }
  }
});

client.login(process.env.TOKEN);
