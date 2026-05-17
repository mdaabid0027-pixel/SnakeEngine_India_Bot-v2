/*CMD
  command: /start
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
command: /start
*/

let uid = user.telegramid.toString();

// ================= USER DATA =================

let firstName = user.first_name || "NoName";
let lastName = user.last_name ? " " + user.last_name : "";
let fullName = firstName + lastName;
let username = user.username || "NoUsername";

Bot.setProperty(uid + "_username", username, "string");
Bot.setProperty(uid + "_name", fullName, "string");

// ================= BOT ID SYSTEM =================

let botId = Bot.getProperty(uid + "_botid");

if (!botId) {
  let nextBotId = Bot.getProperty("next_botid");
  if (!nextBotId) nextBotId = 200;

  nextBotId = parseInt(nextBotId) + 1;
  botId = nextBotId;

  Bot.setProperty("next_botid", nextBotId, "integer");
  Bot.setProperty(uid + "_botid", botId, "integer");
}

// ================= USER LIST AUTO =================

let userList = Bot.getProperty("user_list");
if (!Array.isArray(userList)) userList = [];
userList = userList.map(String);

let userList2 = Bot.getProperty("user_list_2");
if (!Array.isArray(userList2)) userList2 = [];
userList2 = userList2.map(String);

if (!userList.includes(uid) && !userList2.includes(uid)) {
  if (userList.length < 500) {
    userList.push(uid);
    Bot.setProperty("user_list", userList, "json");
  } else {
    userList2.push(uid);
    Bot.setProperty("user_list_2", userList2, "json");
  }
}

// ================= TUTORIAL VIDEO =================

let videoLink = Bot.getProperty("tutorial_video_link");

if (videoLink) {
  Api.sendMessage({
    text: "🎥 How to use this bot:\n" + videoLink,
    disable_web_page_preview: false
  });
}

// ================= RESELLER =================

let teamList = Bot.getProperty("team_list");
if (!Array.isArray(teamList)) teamList = [];

let isReseller = teamList.map(String).includes(uid);

let role = isReseller ? "Reseller" : "User";

// ================= BALANCE =================

let balance = Bot.getProperty(uid + "_balance");
if (!balance) balance = 0;

// ================= OFFER =================

let offer = Bot.getProperty("global_offer");
let offerText = "";

if (offer) {
  offerText =
    "📢 <b>Special Offer</b>\n\n" +
    offer +
    "\n\n━━━━━━━━━━━━━━━━━━\n\n";
}

// ================= MESSAGE =================

let msg =
  offerText +
  "👋 Welcome!\n\n" +
  "👤 Name: " + fullName +
  "\n🆔 Telegram ID: " + uid +
  "\n🪪 Bot ID: #" + botId +
  "\n👑 Role: " + role +
  "\n💰 Balance: ₹" + balance +
  "\n\nUse the menu below to continue.";

// ================= KEYBOARD =================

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
      { text: "💳 Check Balance" },
      { text: "💰 Add Balance" },
      { text: "📦 Check Stock" }
    ],
    [
      { text: "🥳 Refer To Earn 🤑" }
    ]
  ],
  resize_keyboard: true,
  is_persistent: true
};

Api.sendMessage({
  text: msg,
  parse_mode: "HTML",
  reply_markup: keyboard
});
