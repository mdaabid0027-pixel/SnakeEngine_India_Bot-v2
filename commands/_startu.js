/*CMD
  command: /startu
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

/* CMD
command: /start
*/

// ================= GET USER LIST =================

let list = Bot.getProperty("user_list") || [];

// normalize list (IMPORTANT FIX)
list = list.map(String);

let uid = user.telegramid.toString();


// ================= CHECK NEW USER =================

let isNewUser = !list.includes(uid);


// ================= ADMIN NOTIFY (ONLY NEW USER) =================

let admin = Bot.getProperty("admin");

if(isNewUser && admin){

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


// ================= SAVE REFERRAL ID =================

var ref = params;

if(ref && isNewUser){

ref = parseInt(ref);

if(ref && ref != user.telegramid){

Bot.setProperty(
uid + "_pending_ref",
ref,
"integer"
);

}

}


// ================= SAVE USER LIST =================

if (!list.includes(uid)) {

list.push(uid);

Bot.setProperty("user_list", list, "json");

}


// ================= SAVE USERNAME =================

Bot.setProperty(
uid + "_username",
user.username || "NoUsername",
"string"
);


// ================= SAVE FULL NAME =================

Bot.setProperty(
uid + "_name",
user.first_name +
(user.last_name ? " " + user.last_name : ""),
"string"
);


// ================= RESELLER CHECK =================

let teamList = Bot.getProperty("team_list") || [];

let isReseller = teamList.map(String).includes(uid);


// ================= MESSAGE =================

let msg = "";

if (isReseller) {

msg =
"👋 Welcome to the Seller Dashboard Bot!\n\n" +
"State has been reset. Use the menu below to purchase keys, add funds, or check your balance.\n\n" +
"Choose Your Language:";

} else {

msg = "Choose Your Language:";

}


// ================= LANGUAGE BUTTONS =================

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
