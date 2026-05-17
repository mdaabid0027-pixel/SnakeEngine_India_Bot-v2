/*CMD
  command: sendBroadcastPhoto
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
command: sendBroadcastPhoto
need_reply: true
*/

let users = Bot.getProperty("user_list") || [];

users = [...new Set(users.map(String))];

for(let i = 0; i < users.length; i++){

Api.copyMessage({
chat_id: users[i],
from_chat_id: chat.chatid,
message_id: request.message_id
});

}

Bot.sendMessage(
"✅ Photo Broadcast Sent\n\n👥 Users: " + users.length
);
