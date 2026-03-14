/*CMD
  command: /startt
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
  command: /startt
  help: 
  need_reply: 
  auto_retry_time: 
  folder: 
  aliases: ❌ nahi
  group: 
CMD*/

// Admin ID
let admin = Bot.getProperty("admin");

// User details
let userId = user.telegramid;
let name = user.first_name || "No Name";
let username = user.username ? "@" + user.username : "No Username";

// 🔔 Notify admin
if (admin) {
  Api.sendMessage({
    chat_id: admin,
    text:
      "🚀 <b>start Pressed</b>\n\n" +
      "👤 Name: " + name + "\n" +
      "🆔 User ID: <code>" + userId + "</code>\n" +
      "🔗 Username: " + username,
    parse_mode: "HTML"
  });
}

// 🔥 Load Global Offer (Safe – agar offer nahi hoga to blank rahega)
let offer = Bot.getProperty("global_offer");
let offerText = "";

if (offer) {
  offerText =
    "📢 <b>SPECIAL OFFER</b>\n\n" +
    offer +
    "\n\n━━━━━━━━━━━━━━━━━━\n\n";
}

// Welcome message
let msg = "👋 <b>Welcome!</b>\n\nPlease choose an option below:";

// Keyboard (unchanged)
let keyboard = {
  keyboard: [
    [
      { text: "Purchase 3-Day key" },
      { text: "Purchase 10-Day key" }
    ],
    [
      { text: "Purchase 30-Day key" },
      { text: "Purchase 90-Day key" }
    ],
    [
      { text: "Check Balance" },
      { text: "Add Balance" },
      { text: "Check Stock" }
    ]
  ],
  resize_keyboard: true
};

// Final message
Api.sendMessage({
  text: offerText + msg,
  parse_mode: "HTML",
  reply_markup: keyboard
});
