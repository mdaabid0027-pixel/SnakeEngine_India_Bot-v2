/*CMD
  command: /broadcastSend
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
command: /broadcastSend
*/

let users = Bot.getProperty("user_list") || [];
let index = Bot.getProperty("broadcast_index") || 0;
let text = Bot.getProperty("broadcast_text") || "";
let batch = 20; // ek baar mein 20 users

for (var i = index; i < Math.min(index + batch, users.length); i++){
  Api.sendMessage({
    chat_id: users[i],
    text: text
  });
}

let next = index + batch;
Bot.setProperty("broadcast_index", next, "integer");

if (next < users.length){
  Bot.runCommand("/broadcastSend"); // agli batch
} else {
  Bot.sendMessage("✅ Broadcast Complete! Sent to " + users.length + " users.");
}
