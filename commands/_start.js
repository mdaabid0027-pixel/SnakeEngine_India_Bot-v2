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
CMD*/

// ✅ Save user automatically
let list = Bot.getProperty("user_list");
if (!list) list = [];

if (!list.includes(user.telegramid)) {
  list.push(user.telegramid);
  Bot.setProperty("user_list", list, "json");
}

// ✅ Save username
Bot.setProperty(
  user.telegramid + "_username",
  user.username || "NoUsername",
  "string"
);

// ✅ Save FULL NAME (first + last name)
Bot.setProperty(
  user.telegramid + "_name",
  user.first_name + (user.last_name ? " " + user.last_name : ""),
  "string"
);

// 👑 Check reseller
let uid = user.telegramid.toString();
let teamList = Bot.getProperty("team_list") || [];
let isReseller = teamList.map(String).includes(uid);

let msg = "";

// 👑 Reseller message
if (isReseller) {
  msg =
    "👋 Welcome to the Seller Dashboard Bot!\n\n" +
    "State has been reset. Use the menu below to purchase keys, add funds, or check your balance.\n\n" +
    "Choose Your Language:";
} else {
  msg = "Choose Your Language:";
}

// 👇 Language buttons
Api.sendMessage({
  text: msg,
  reply_markup: {
    keyboard: [
      [{ text: "English" }],
      [{ text: "Hindi" }]
    ],
    resize_keyboard: true
  }
});
