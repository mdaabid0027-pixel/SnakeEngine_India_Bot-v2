/*CMD
  command: /bc_video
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
command: /bc_video
*/

Bot.sendMessage("Send video:");

Bot.runCommand("sendBroadcastVideo");
