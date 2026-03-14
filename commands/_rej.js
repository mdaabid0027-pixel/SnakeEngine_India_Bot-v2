/*CMD
  command: /rej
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
command: /rej
*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  return;
}

let userid = params;

// edit admin message
Api.editMessageCaption({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  parse_mode: "HTML",
  caption:
    "❌ <b>Payment Rejected</b>\n\n" +
    "🆔 User ID: <code>" + userid + "</code>",
    
  reply_markup: { inline_keyboard: [] }
});

// notify user
Api.sendMessage({
  chat_id: userid,
  parse_mode: "HTML",
  text:
    "❌ <b>Your payment was rejected.</b>\n\n" +
    "Please send a correct payment screenshot with visible UTR & amount."
});
