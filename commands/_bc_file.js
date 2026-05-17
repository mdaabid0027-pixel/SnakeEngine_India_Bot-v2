/*CMD
  command: /bc_file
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
command: /bc_file
*/

Bot.sendMessage("Send file/document:");

Bot.runCommand("sendBroadcastFile");
