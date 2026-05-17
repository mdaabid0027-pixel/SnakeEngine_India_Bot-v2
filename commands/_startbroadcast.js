/*CMD
  command: /startbroadcast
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
command: /startbroadcast
need_reply: false
*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  return Bot.sendMessage("Only admin allowed.");
}

let msgId = Bot.getProperty("broadcast_msg_id");
let chatId = Bot.getProperty("broadcast_chat_id");

if (!msgId || !chatId) {
  return Bot.sendMessage("Pehle /setbroadcast karo!");
}

// load all user list chunks
let allUsers = [];

for (let i = 1; i <= 100; i++) {
  let key = (i === 1) ? "user_list" : "user_list_" + i;
  let list = Bot.getProperty(key);

  if (Array.isArray(list) && list.length > 0) {
    allUsers = allUsers.concat(list.map(String));
  }
}

// remove duplicates
allUsers = [...new Set(allUsers)];

if (allUsers.length === 0) {
  return Bot.sendMessage("❌ No users found.");
}

// save broadcast data
Bot.setProperty("broadcast_users", allUsers, "json");
Bot.setProperty("broadcast_index", 0, "integer");

Bot.sendMessage(
  "📤 Broadcast started\n\n" +
  "👥 Total Users: " + allUsers.length
);

Bot.runCommand("/broadcastWorker");
