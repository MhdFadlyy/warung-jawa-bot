# Warung Jawa Bot 🎙️

Discord bot that greets members joining/leaving **WARUNG JAWA DAY** voice channels.

## How it works

- Watches any voice channel whose name starts with `WARUNG JAWA DAY` (case-insensitive)
- Sends a random greeting to `#teras-warung-jawa` when someone joins or leaves
- Ignores bots
- Channel name is matched dynamically — no code changes needed when the day number changes

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `DISCORD_TOKEN` | ✅ Yes | — | Your bot token from Discord Developer Portal |
| `GREET_CHANNEL_NAME` | ❌ No | `teras-warung-jawa` | Text channel to post greetings in |

## Required Bot Permissions

In Discord Developer Portal → Bot → Privileged Gateway Intents, enable:
- ✅ **Server Members Intent**
- ✅ **Guild Voice States** (in OAuth2 scopes)

Bot invite scopes needed:
- `bot`
- Permissions: `View Channels`, `Send Messages`, `Read Message History`

## Deploy to Railway

1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub repo
3. Select this repo
4. Go to **Variables** tab → Add:
   - `DISCORD_TOKEN` = your bot token
   - `GREET_CHANNEL_NAME` = `teras-warung-jawa` (or leave default)
5. Railway auto-deploys. Done.

## Local Testing

```bash
cp .env.example .env
# Fill in DISCORD_TOKEN in .env
npm install
node index.js
```
