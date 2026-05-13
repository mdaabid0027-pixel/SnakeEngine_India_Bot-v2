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


// send message

Api.sendMessage({
text:
"📢 Share your referral link with friends and earn ₹0.5 per referral!",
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
