/*CMD
  command: sendBroadcastText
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
command: sendBroadcastText
need_reply: true
*/

let users = Bot.getProperty("user_list") || [];

// remove duplicates
users = [...new Set(users.map(String))];

for(let i = 0; i < users.length; i++){

Api.sendMessage({
chat_id: users[i],
text: message
});

}

Bot.sendMessage(
"✅ Text Broadcast Sent\n\n👥 Users: " + users.length
);
