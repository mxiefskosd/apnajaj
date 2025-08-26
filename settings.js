//base by DGXeon (Xeon Bot Inc.)
//re-upload? recode? copy code? give credit ya :)
//YouTube: @DGXeon
//Instagram: unicorn_xeon13
//Telegram: @DGXeon
//GitHub: @DGXeon
//WhatsApp: +916909137213
//want more free bot scripts? subscribe to my youtube channel: https://youtube.com/@DGXeon
//telegram channel: https://t.me/+WEsVdEN2B9w4ZjA9

const fs = require("fs");
const chalk = require("chalk")

global.BOT_TOKEN = "7783772319:AAFgI6eomEpawCfJPhCuKAt8edtj8dug-60" // create bot here https://t.me/Botfather and get bot token
global.BOT_NAME = "Xeon Tele Bot V6" //your bot name
global.OWNER_NAME = "@DGXeon13" //your name with sign @
global.OWNER = ["https://t.me/+QTDvwwdYTpNhNjc1", "https://youtube.com/@dgxeon?si=Ogk_T5DMcDjTQjNF"] // Make sure the username is correct so that the special owner features can be used.
global.DEVELOPER = ["6510549604"] //developer telegram id to operate addprem delprem and listprem
global.pp = 'https://i.ibb.co/ydRKHnw/thumb.jpg' //your bot pp


//approval
global.GROUP_ID = -1002597966668; // Replace with your group ID
global.CHANNEL_ID = -1002658745048; // Replace with your channel ID
global.GROUP_LINK = "https://t.me/+QTDvwwdYTpNhNjc1"; // Replace with your group link
global.CHANNEL_INVITE_LINK = "https://t.me/+WpfGVW_uSDBlYjk1"; // Replace with your private channel invite link
global.WHATSAPP_LINK = "https://whatsapp.com/channel/0029VaG9VfPKWEKk1rxTQD20"; // Replace with your group link
global.YOUTUBE_LINK = "https://youtube.com/@dgxeon"; // Replace with your youtube link
global.INSTAGRAM_LINK = "https://www.instagram.com/unicorn_xeon13"; // Replace with your ig link

global.owner = global.owner = ['916909137213'] //owner whatsapp

const {
   english
} = require("./lib");
global.language = english
global.lang = language

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})