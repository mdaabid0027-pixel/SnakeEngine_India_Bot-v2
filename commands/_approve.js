/*CMD
  command: /approve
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
command: /approve
*/

let admin = Bot.getProperty("admin");
if (user.telegramid != admin) return;

let userid = params;

// duplicate protection
let key = "approved_" + request.message.message_id;
if (Bot.getProperty(key)) {
  return Bot.sendMessage("⚠️ Payment already approved.");
}
Bot.setProperty(key, true, "boolean");

// --- extract name & username from caption ---
let cap = request.message.caption || "";

let nameMatch = cap.match(/Name:\s*(.*)/i);
let usernameMatch = cap.match(/Username:\s*@([^\n]+)/i);

let name = nameMatch ? nameMatch[1].trim() : "Unknown";
let username = usernameMatch ? usernameMatch[1].trim() : "NoUsername";

// edit message (remove buttons)
Api.editMessageCaption({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  parse_mode: "HTML",
  caption:
    "✅ <b>Payment Approved</b>\n\n" +
    "👤 Name: " + name +
    "\n📛 Username: @" + username +
    "\n🆔 User ID: <code>" + userid + "</code>\n\n" +
    "Use shortcut to add balance:\n" +
    "<code>/addbalance " + userid + " 0</code>",
  reply_markup: { inline_keyboard: [] }
});
