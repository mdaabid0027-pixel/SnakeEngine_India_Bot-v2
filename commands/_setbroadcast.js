/*CMD
  command: /setbroadcast
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Send Massege Image, Video ,apk and text Massge if you want ..

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
command: /setbroadcast
need_reply: true
*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  return Bot.sendMessage("Only admin allowed.");
}

// save whatever admin sends: image, video, text, file, etc.
let msgId = request.message_id || request.message && request.message.message_id;

if (!msgId) {
  return Bot.sendMessage("❌ No message found.");
}

Bot.setProperty("broadcast_msg_id", msgId, "integer");
Bot.setProperty("broadcast_chat_id", user.telegramid, "integer");

Bot.sendMessage("✅ Broadcast message saved.\n\nAb /startbroadcast karo.");
