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

const joinMessage = (member) =>
  `Welcome to Warung Jawa ${member}, kami akan melayani, meskipun permintaannya aneh aneh!`;

const leaveMessage = (member) =>
  `Terimakasih sudah mampir **${member.displayName}**, ditunggu kedatangannya kembali!`;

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

    await newChannel.send(joinMessage(member)).catch(console.error);
    console.log(`📥 ${member.displayName} joined ${newChannel.name}`);
  }

  // Left a Warung Jawa voice channel
  else if (oldChannel && isWarungJawaChannel(oldChannel.name)) {
    if (newChannel && isWarungJawaChannel(newChannel.name)) return;

    await oldChannel.send(leaveMessage(member)).catch(console.error);
    console.log(`📤 ${member.displayName} left ${oldChannel.name}`);
  }
});

client.login(process.env.DISCORD_TOKEN);