/*CMD
  command: /myrefs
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
command: /myrefs
CMD*/

// get referral count
let refs = Libs.ResourcesLib.userRes("ref_count");

// show number
Bot.sendMessage(
  "👥 Total Referrals: " + refs.value()
);
