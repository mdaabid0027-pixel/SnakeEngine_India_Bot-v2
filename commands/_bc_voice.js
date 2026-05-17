/*CMD
  command: /bc_voice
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
command: /bc_voice
*/

Bot.sendMessage("Send voice:");

Bot.runCommand("sendBroadcastVoice");
