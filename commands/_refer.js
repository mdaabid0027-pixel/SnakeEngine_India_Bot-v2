/*CMD
  command: /refer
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

// Command: /refer

var refLink =
"https://t.me/SnakeEngine_India_Bot?start=" +
user.telegramid;


// share message text

var shareText =
"🚀 Join Snake Engine India Bot\n\n" +
"Earn ₹0.5 per referral instantly 💰\n\n" +
"Click here to join:\n" +
refLink;


// telegram share url

var shareLink =
"https://t.me/share/url?url=" +
encodeURIComponent(refLink) +
"&text=" +
encodeURIComponent(shareText);


// user balance

let balance =
Bot.getProperty(user.telegramid + "_balance") || 0;


// send message

Api.sendMessage({
text:
"📢 Share your referral link with friends and earn ₹0.5 per referral!\n\n" +
"💳 Your Balance: ₹" + balance,
reply_markup: {
inline_keyboard: [
[
{
text: "📤 Share & Earn Money",
url: shareLink
}
]
]
}
});


// admin notify

let admin = Bot.getProperty("admin");

if(admin){

Api.sendMessage({
chat_id: admin,
parse_mode: "HTML",
text:
"📢 <b>Referral Link Opened</b>\n\n" +

"👤 Name: " + user.first_name +

"\n📛 Username: @" +
(user.username || "NoUsername") +

"\n🆔 ID: <code>" +
user.telegramid +
"</code>" +

"\n💳 Balance: ₹" +
balance
});

}
