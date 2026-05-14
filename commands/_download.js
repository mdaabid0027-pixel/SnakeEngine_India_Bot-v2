/*CMD
  command: /download
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
command: /download
*/

let snakeLink = Bot.getProperty("snake_download_link");

if(!snakeLink){
snakeLink = "https://t.me/your_channel_or_link";
}

Api.sendMessage({
  text:
  "📥 <b>Download Section</b>\n\n" +
  "Click the button below to download Snake Engine:",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "🐍 Snake Engine Download",
          url: snakeLink
        }
      ]
    ]
  }
});
