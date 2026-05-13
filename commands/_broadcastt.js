/*CMD
  command: /broadcastt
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
command: /broadcast
need_reply: false
*/

let OWNER_ID = Bot.getProperty("admin");

if (user.telegramid != OWNER_ID){
  return Bot.sendMessage("Only admin allowed.");
}

let parts = message.split(" ");
parts.shift();
let text = parts.join(" ").trim();

if (!text){
  return Bot.sendMessage("❌ Usage: /broadcast Hello");
}

let users = Bot.getProperty("user_list") || [];
if (users.length == 0){
  return Bot.sendMessage("❌ No users found.");
}

Bot.setProperty("broadcast_text", text, "string");
Bot.setProperty("broadcast_index", 0, "integer");
Bot.sendMessage("📤 Broadcast started for " + users.length + " users...");
Bot.runCommand("/broadcastSend");
