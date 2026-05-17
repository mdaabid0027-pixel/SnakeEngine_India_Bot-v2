/*CMD
  command: /broadcastWorker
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
command: /broadcastWorker
need_reply: false
*/

let users = Bot.getProperty("broadcast_users") || [];
let index = Bot.getProperty("broadcast_index") || 0;

let msgId = Bot.getProperty("broadcast_msg_id");
let chatId = Bot.getProperty("broadcast_chat_id");

if (!Array.isArray(users) || users.length === 0 || !msgId || !chatId) {
  return Bot.sendMessage("❌ Broadcast data missing.");
}

let batch = 10;
let end = Math.min(index + batch, users.length);

for (let i = index; i < end; i++) {
  try {
    Api.forwardMessage({
      chat_id: users[i],
      from_chat_id: chatId,
      message_id: msgId
    });
  } catch (e) {
    // skip blocked / deleted / invalid users
  }
}

index = end;

Bot.setProperty("broadcast_index", index, "integer");

if (index < users.length) {
  Bot.run({
    command: "/broadcastWorker",
    run_after: 2
  });
} else {
  Bot.sendMessage(
    "✅ Broadcast Complete!\n\n" +
    "📤 Sent to: " + users.length + " users."
  );

  Bot.setProperty("broadcast_users", [], "json");
  Bot.setProperty("broadcast_index", 0, "integer");
  Bot.setProperty("broadcast_msg_id", null, "integer");
  Bot.setProperty("broadcast_chat_id", null, "integer");
}
