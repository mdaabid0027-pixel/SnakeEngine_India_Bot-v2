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
*/

// save language (optional)
User.setProperty("language", "english", "string");

// 🔥 Load Global Offer
let offer = Bot.getProperty("global_offer");
let offerText = "";

if (offer) {
  offerText =
    "📢 <b>SPECIAL OFFER</b>\n\n" +
    offer +
    "\n\n━━━━━━━━━━━━━━━━━━\n\n";
}

// message
let msg = "👋 <b>Welcome!</b>\n\nPlease choose an option below:";

// keyboard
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
    ],
    [
      { text: "🥳 Refer To Earn 🤑"}
    ]
  ],
  resize_keyboard: true
};

Api.sendMessage({
  text: offerText + msg,
  parse_mode: "HTML",
  reply_markup: keyboard
});
