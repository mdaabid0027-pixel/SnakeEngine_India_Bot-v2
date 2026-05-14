/*CMD
  command: /bc_text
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
command: /bc_text
*/

Bot.sendMessage("Send text message:");

Bot.runCommand("sendBroadcastText");
