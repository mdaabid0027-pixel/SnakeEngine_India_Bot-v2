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

if (user.telegramid != admin) {
  return;
}

let parts = params.split(" ");

let userid = parts[0];
let amount = parseFloat(parts[1]) || 0;

// user details
let name = Bot.getProperty(userid + "_name") || "Unknown";
let username = Bot.getProperty(userid + "_username") || "NoUsername";

// update balance
let balKey = userid + "_balance";

let balance = Bot.getProperty(balKey) || 0;
let newBalance = balance + amount;

Bot.setProperty(balKey, newBalance, "float");

// date
let now = new Date();
let dateStr = now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

// profile link
let userLink = '<a href="tg://user?id=' + userid + '">Open Profile</a>';


// ✅ ADMIN MESSAGE EDIT
Api.editMessageCaption({
  chat_id: chat.chatid,
  message_id: request.message.message_id,
  parse_mode: "HTML",
  caption:
    "✅ <b>Payment Approved</b>\n\n" +
    "👤 Name: " + name +
    "\n📛 Username: @" + username +
    "\n🆔 User ID: <code>" + userid + "</code>" +
    "\n🔗 Profile: " + userLink +
    "\n💰 Amount Added: ₹" + amount +
    "\n📅 Date: " + dateStr
});


// ✅ USER MESSAGE
Api.sendMessage({
  chat_id: userid,
  parse_mode: "HTML",
  text:
    "✅ <b>Payment Approved Successfully</b>\n\n" +
    "💰 Amount Added: ₹" + amount +
    "\n📊 Current Balance: ₹" + newBalance +
    "\n📅 Date: " + dateStr
});


// ✅ CHANNEL UPDATE MESSAGE
let logChannel = Bot.getProperty("log_channel");

if (logChannel) {
Api.sendMessage({
  chat_id: logChannel,
  parse_mode: "HTML",
  text:
    "💰 <b>PAYMENT APPROVED</b>\n\n" +
    "👤 Name: " + name +
    "\n📛 Username: @" + username +
    "\n🆔 User ID: <code>" + userid + "</code>" +
    "\n🔗 Profile: " + userLink +
    "\n💵 Amount Added: ₹" + amount +
    "\n📊 New Balance: ₹" + newBalance +
    "\n📅 Date: " + dateStr
});
}
