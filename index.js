const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once("ready", () => {
  console.log(`${client.user.tag} aktif!`);
});

client.on("guildMemberAdd", async (member) => {
  try {
    await member.setNickname("?");
    console.log(`${member.user.tag} nicki değiştirildi.`);
  } catch (err) {
    console.log("Hata:", err.message);
  }
});

client.login(process.env.TOKEN);