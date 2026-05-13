/*CMD
  command: /onMessage
  help: 
  need_reply: true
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
command: /onMessage
*/

let admin = Bot.getProperty("admin");

if(user.telegramid != admin){
return;
}

let mode = User.getProperty("broadcast_mode");

if(!mode){
return;
}

// disable mode

User.setProperty("broadcast_mode", false, "boolean");


let users = Bot.getProperty("user_list");

if(!users || users.length == 0){
return Bot.sendMessage("⚠️ No users found");
}


// detect message automatically

let msg_id = request.message_id;
let chat_id = request.chat.id;

let success = 0;

for (var i = 0; i < users.length; i++){

if(users[i] == admin){
continue;
}

Api.copyMessage({
chat_id: users[i],
from_chat_id: chat_id,
message_id: msg_id
});

success++;

}


// admin summary

Bot.sendMessage(
"✅ Broadcast Completed\n\n👥 Sent to: " + success + " users"
);
