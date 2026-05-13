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

// ================= USER LIST (SAFE) =================

let list = Bot.getProperty("user_list") || [];

// normalize (important)
list = list.map(String);

let uid = user.telegramid.toString();

if (!list.includes(uid)) {
  list.push(uid);
  Bot.setProperty("user_list", list, "json");
}


// ================= ADMIN NOTIFY (ONLY NEW USER) =================

let admin = Bot.getProperty("admin");

if (admin && list.length > 0 && !list.slice(0, -1).includes(uid)) {

Api.sendMessage({
chat_id: admin,
parse_mode: "HTML",
text:
"🆕 <b>New User Joined Bot</b>\n\n" +
"👤 Name: " + (user.first_name || "NoName") +
"\n🔗 Username: @" + (user.username || "NoUsername") +
"\n🆔 ID: <code>" + uid + "</code>"
});

}


// ================= SAVE USER DATA =================

Bot.setProperty(uid + "_username", user.username || "NoUsername", "string");

Bot.setProperty(
uid + "_name",
user.first_name + (user.last_name ? " " + user.last_name : ""),
"string"
);


// ================= LOAD OFFER =================

let offer = Bot.getProperty("global_offer");

let offerText = "";

if (offer) {
offerText =
"📢 <b>SPECIAL OFFER</b>\n\n" +
offer +
"\n\n━━━━━━━━━━━━━━━━━━\n\n";
}


// ================= MESSAGE =================

let msg = "👋 <b>Welcome!</b>\n\nPlease choose an option below:";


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
{ text: "Check Balance" },
{ text: "Add Balance" },
{ text: "Check Stock" }
],

[
{ text: "🥳 Refer To Earn 🤑" }
]

],
resize_keyboard: true
};


// ================= SEND =================

Api.sendMessage({
text: offerText + msg,
parse_mode: "HTML",
reply_markup: keyboard
});
