/*CMD
  command: sendPhoto
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let admin = Bot.getProperty("admin");

// Only process photo
if (!request.photo) {
  return;
}

let file_id = request.photo[request.photo.length - 1].file_id;

// user name
let name = user.first_name + (user.last_name ? " " + user.last_name : "");

// Buttons
let buttons = [
  [
    { text: "✅ Approve", callback_data: "/approve " + user.telegramid },
    { text: "❌ Reject", callback_data: "/rej " + user.telegramid }
  ]
];

// Send to admin
Api.sendPhoto({
  chat_id: admin,
  photo: file_id,
  caption:
    "📢 <b>New payment request</b>\n\n" +
    "👤 Name: " + name + "\n" +
    "📛 Username: @" + (user.username || "NoUsername") + "\n" +
    "🆔 User ID: <code>" + user.telegramid + "</code>\n\n" +
    "Shortcut:\n" +
    "<code>/addbalance " + user.telegramid + " 0</code>",
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: buttons }
});

// User message
Bot.sendMessage(
  "Thank you! Your payment proof has been received by the administrator. The money will be added to your balance after verification."
);
