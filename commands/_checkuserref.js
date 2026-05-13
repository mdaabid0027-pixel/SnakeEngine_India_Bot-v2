/*CMD
  command: /checkuserref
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
command: /checkuserref
CMD*/

// admin check
let admin = Bot.getProperty("admin");

if(user.telegramid != admin){
  Bot.sendMessage("❌ Admin only command");
  return;
}

// get user id from command
let args = message.split(" ");

if(args.length < 2){
  Bot.sendMessage("Usage:\n/checkuserref USER_ID");
  return;
}

let target = args[1];

// get referral count
let refs =
Libs.ResourcesLib.anotherUserRes(
  "ref_count",
  target
);

// show result
Bot.sendMessage(
  "👥 Total referrals of user " +
  target +
  " : " +
  refs.value()
);
