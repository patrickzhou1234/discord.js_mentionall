# Discord Mention All (JS Edition)

A discord.js recode of the project [discordmentionall](https://github.com/Jire/discordmentionall).

**I did this because I don't like Kotlin.**

## Usage

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Configure your token in `index.js`:
    ```javascript
    const Settings = {
        TOKEN: "YOUR_TOKEN_HERE",
        // ...
    };
    ```
3.  Run the bot:
    ```bash
    node index.js
    ```
4.  In any Discord channel where you have access, send the character `]` to mention everyone.

## Features

*   Mentions all users in the server by iterating through the member list.
*   Deletes the mention messages immediately (ghost ping).
*   Configurable whitelist/blacklist for roles.
*   Configurable minimum online status.

## Disclaimer

This is a selfbot. Using selfbots is against Discord's Terms of Service and can result in your account being banned. Use at your own risk.
