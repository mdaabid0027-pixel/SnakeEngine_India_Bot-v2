/*CMD
  command: /fixusers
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
command: /fixusers
*/

let list = Bot.getProperty("user_list") || [];

let clean = [...new Set(list.map(String))];

Bot.setProperty("user_list", clean, "json");

Bot.sendMessage(
"✅ Duplicate users removed\n\n👥 Users: " + clean.length
);
