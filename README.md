# Warung Jawa Bot 🎙️

Discord bot that greets members joining/leaving **WARUNG JAWA DAY** voice channels.

## How it works

- Watches any voice channel whose name starts with `WARUNG JAWA DAY` (case-insensitive)
- Sends a greeting to the voice channel chat when someone joins or leaves
- Ignores bots
- Channel name is matched dynamically

## Required Bot Permissions

In Discord Developer Portal → Bot → Privileged Gateway Intents, enable:
- ✅ **Server Members Intent**
- ✅ **Guild Voice States** (in OAuth2 scopes)

Bot invite scopes needed:
- `bot`
- Permissions: `View Channels`, `Send Messages`, `Read Message History`
