/*CMD
  command: /broadcastx
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: send

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
command: /broadcast
need_reply: true
*/

let admin = Bot.getProperty("admin");
if (user.telegramid != admin){
  return Bot.sendMessage("Only admin allowed.");
}

var fullBotUsers = Bot.getProperty("user_list") || [];

function sendToAllUsers(sendFunc) {
  for (var i in fullBotUsers) {
    var uid = fullBotUsers[i];
    sendFunc(uid);
  }
}

// POLL
if (request.poll) {
  sendToAllUsers(function(uid) {
    Api.forwardMessage({ chat_id: uid, from_chat_id: user.telegramid, message_id: request.message.message_id });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// VOICE
if (request.voice) {
  sendToAllUsers(function(uid) {
    Api.sendVoice({ chat_id: uid, voice: request.voice.file_id, caption: request.caption || undefined, parse_mode: "HTML" });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// VIDEO
if (request.video) {
  sendToAllUsers(function(uid) {
    Api.sendVideo({ chat_id: uid, video: request.video.file_id, caption: request.caption || undefined, parse_mode: "HTML" });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// DOCUMENT
if (request.document) {
  sendToAllUsers(function(uid) {
    Api.sendDocument({ chat_id: uid, document: request.document.file_id, caption: request.caption || undefined, parse_mode: "HTML" });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// AUDIO
if (request.audio) {
  sendToAllUsers(function(uid) {
    Api.sendAudio({ chat_id: uid, audio: request.audio.file_id, caption: request.caption || undefined, parse_mode: "HTML" });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// PHOTO
if (request.photo && request.photo[0]) {
  sendToAllUsers(function(uid) {
    Api.sendPhoto({ chat_id: uid, photo: request.photo[0].file_id, caption: request.caption || undefined, parse_mode: "HTML" });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// STICKER
if (request.sticker) {
  sendToAllUsers(function(uid) {
    Api.sendSticker({ chat_id: uid, sticker: request.sticker.file_id });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// ANIMATION
if (request.animation) {
  sendToAllUsers(function(uid) {
    Api.sendAnimation({ chat_id: uid, animation: request.animation.file_id });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}

// TEXT
if (message && message.length > 10000) {
  return Bot.sendMessage("❌ Message Too Big!");
}

if (message) {
  sendToAllUsers(function(uid) {
    Api.sendMessage({ chat_id: uid, text: message, parse_mode: "HTML" });
  });
  return Bot.sendMessage("📢 Broadcast Sent to " + fullBotUsers.length + " users!");
}
