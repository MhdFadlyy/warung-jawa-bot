require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMembers,
  ],
});

const VOICE_CHANNEL_PREFIX = "Warung Jawa";

const joinMessages = (member) => [
  `👋 ${member} baru aja masuk ke **Warung Jawa**! Hadir dong~`,
  `🎉 Eh, ${member} udah ada di **Warung Jawa**! Gaskeun!`,
  `☕ ${member} join **Warung Jawa**! Siap warung-an nih!`,
  `🔔 ${member} masuk **Warung Jawa**! Langsung gas yuk!`,
  `👀 Ada ${member} di **Warung Jawa**! Jangan malu-malu, join dong!`,
];

const leaveMessages = (member) => [
  `👋 **${member.displayName}** cabut dari **Warung Jawa**. Sampai jumpa!`,
  `🚪 **${member.displayName}** udah keluar dari **Warung Jawa**. See you!`,
  `😢 **${member.displayName}** ninggalin **Warung Jawa**. Bye bye~`,
  `💨 **${member.displayName}** pergi dari **Warung Jawa**. Jangan lupa balik ya!`,
  `🌙 **${member.displayName}** left **Warung Jawa**. Hati-hati di jalan!`,
];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function isWarungJawaChannel(channelName) {
  return channelName?.toUpperCase().startsWith(VOICE_CHANNEL_PREFIX.toUpperCase());
}

client.once("ready", () => {
  console.log(`✅ Bot online as ${client.user.tag}`);
  console.log(`👂 Watching voice channels starting with: "${VOICE_CHANNEL_PREFIX}"`);
});

client.on("voiceStateUpdate", async (oldState, newState) => {
  const member = newState.member || oldState.member;
  if (!member || member.user.bot) return;

  const oldChannel = oldState.channel;
  const newChannel = newState.channel;

  // Joined a Warung Jawa voice channel
  if (newChannel && isWarungJawaChannel(newChannel.name)) {
    if (oldChannel && isWarungJawaChannel(oldChannel.name)) return;

    const msg = getRandom(joinMessages(member));
    await newChannel.send(msg).catch(console.error);
    console.log(`📥 ${member.displayName} joined ${newChannel.name}`);
  }

  // Left a Warung Jawa voice channel
  else if (oldChannel && isWarungJawaChannel(oldChannel.name)) {
    if (newChannel && isWarungJawaChannel(newChannel.name)) return;

    const msg = getRandom(leaveMessages(member));
    await oldChannel.send(msg).catch(console.error);
    console.log(`📤 ${member.displayName} left ${oldChannel.name}`);
  }
});

client.login(process.env.DISCORD_TOKEN);