
const { Client } = require('discord.js-selfbot-v13');


const Settings = {
    TOKEN: "your discord token lol",
    SIGNAL_MESSAGE: ']',
    INCLUDE_OFFLINE: true,
    MINIMUM_ONLINE_STATUS: 'idle',
    ROLE_WHITELIST: '',
    ROLE_BLACKLIST: ''
};


const OnlineStatus = {
    ONLINE: 3,
    IDLE: 2,
    DND: 1,
    OFFLINE: 0,

    isAtLeast(currentStatus, minimumStatus) {
        const current = this[currentStatus?.toUpperCase()] ?? 0;
        const minimum = this[minimumStatus?.toUpperCase()] ?? 0;
        return current >= minimum;
    }
};


function meetsRequirements(member) {
    const status = member.presence?.status || 'offline';
    

    const meetsStatusRequirement = Settings.INCLUDE_OFFLINE || 
        OnlineStatus.isAtLeast(status, Settings.MINIMUM_ONLINE_STATUS);

    const roleWhitelist = Settings.ROLE_WHITELIST
        .split(',')
        .map(r => r.trim())
        .filter(r => r.length > 0);
    
    const roleBlacklist = Settings.ROLE_BLACKLIST
        .split(',')
        .map(r => r.trim())
        .filter(r => r.length > 0);

    const meetsWhitelistRequirement = 
        roleWhitelist.length === 0 || 
        hasRoles(member, roleWhitelist);

    const meetsBlacklistRequirement = 
        roleBlacklist.length === 0 || 
        !hasRoles(member, roleBlacklist);

    return meetsStatusRequirement && 
           meetsWhitelistRequirement && 
           meetsBlacklistRequirement;
}

function hasRoles(member, roleNames) {
    return member.roles.cache.some(role => 
        roleNames.includes(role.name)
    );
}

async function sendMessageAndDelete(channel, message) {
    try {
        const sentMessage = await channel.send(message);
        await sentMessage.delete();
    } catch (error) {
        console.error('Error sending/deleting message:', error);
    }
}


const client = new Client({
    checkUpdate: false
});


client.on('messageCreate', async (message) => {

    if (message.author.id !== client.user.id) {
        return;
    }


    if (message.content !== Settings.SIGNAL_MESSAGE) {
        return;
    }


    if (!message.guild) {
        return;
    }

    try {

        await message.delete();


        const guildMembers = await message.guild.members.fetch();


        const membersToMention = [];
        for (const [, member] of guildMembers) {
            if (member.user.id !== client.user.id && meetsRequirements(member)) {
                membersToMention.push(member);
            }
        }


        let textToSend = '';
        for (const member of membersToMention) {
            textToSend += `<@${member.user.id}>`;
            
            if (textToSend.length > 1900) {
                await sendMessageAndDelete(message.channel, textToSend);
                textToSend = '';
            }
        }

        if (textToSend.length > 0) {
            await sendMessageAndDelete(message.channel, textToSend);
        }
    } catch (error) {
        console.error('Error processing mention all:', error);
    }
});


client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});


client.login(Settings.TOKEN);