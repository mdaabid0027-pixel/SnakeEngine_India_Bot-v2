/*CMD
  command: /totalrefs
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
command: /totalrefs
CMD*/

let admin = Bot.getProperty("admin");

if(user.telegramid != admin){
Bot.sendMessage("❌ Admin only command");
return;
}

let total =
Bot.getProperty("total_refs");

if(!total) total = 0;

Bot.sendMessage(
"📊 Total Referrals in Bot: " + total
);
