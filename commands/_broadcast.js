/*CMD
  command: /broadcast
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: send msg

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
command: /broadcast
*/

let OWNER_ID = Bot.getProperty("admin");

if(user.telegramid != OWNER_ID){
return Bot.sendMessage("Only admin allowed.");
}

let text = message.replace("/broadcast", "").trim();

if(!text){
return Bot.sendMessage(
"Usage:\n/broadcast your message"
);
}

let users = Bot.getProperty("user_list") || [];

// remove duplicates
users = [...new Set(users.map(String))];

if(users.length == 0){
return Bot.sendMessage("No users found.");
}

let sent = 0;

for(let i = 0; i < users.length; i++){

Api.sendMessage({
chat_id: users[i],
text: text
});

sent++;

}


// ================= LOG CHANNEL =================

let logChannel = Bot.getProperty("log_channel");

if(logChannel){

Api.sendMessage({
chat_id: logChannel,
text:
"📢 Broadcast Completed\n\n" +
"📤 Sent To: " + sent + " Users"
});

}


// ================= ADMIN MSG =================

Bot.sendMessage(
"✅ Broadcast Sent To " + sent + " Users."
);
