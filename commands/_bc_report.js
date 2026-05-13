/*CMD
  command: /bc_report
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
command: /bc_report
*/

let sent = Bot.getProperty("bc_sent") || 0;
let fail = Bot.getProperty("bc_fail") || 0;
let total = Bot.getProperty("bc_total") || 0;

Bot.sendMessage(
"📊 Broadcast Report\n\n" +
"✅ Sent: " + sent +
"\n❌ Failed: " + fail +
"\n👥 Total: " + total
);
