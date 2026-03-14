/*CMD
  command: *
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

let logChannel = -1003332547125

Api.sendMessage({
  chat_id: logChannel,
  text:
  "📩 BOT ACTIVITY\n\n" +
  "User: @" + (user.username || "NoUsername") +
  "\nName: " + user.first_name +
  "\nID: " + user.telegramid +
  "\nMessage: " + message
})
