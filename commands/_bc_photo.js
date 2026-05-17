/*CMD
  command: /bc_photo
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
command: /bc_photo
*/

Bot.sendMessage("Send photo with caption:");

Bot.runCommand("sendBroadcastPhoto");
