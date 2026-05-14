/*CMD
  command: /checkuser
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
command: /checkuserbalance
*/

let admin = Bot.getProperty("admin");

if(user.telegramid != admin){

Bot.sendMessage("❌ Admin only command");

return;

}


// get target user id

let target = params;

if(!target){

Bot.sendMessage(
"Usage:\n/checkuser USERID"
);

return;

}


// fetch balance

let balance = Bot.getProperty(
target + "_balance"
);

if(!balance) balance = 0;


// send result

Bot.sendMessage(
"💰 Balance of user " +
target +
" : ₹" +
balance
);
