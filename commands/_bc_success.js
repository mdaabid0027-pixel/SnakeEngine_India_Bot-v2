/*CMD
  command: /bc_success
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
command: /bc_success
*/

let s = Bot.getProperty("bc_sent") || 0;
Bot.setProperty("bc_sent", s + 1);
