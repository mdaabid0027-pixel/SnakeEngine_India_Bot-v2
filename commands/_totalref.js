/*CMD
  command: /totalref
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
command: /totalref
folder: Admin Panel
*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  Bot.sendMessage("❌ Only admin allowed.");
  return;
}

let totalRefs = Bot.getProperty("total_refs") || 0;
let totalAmount = Bot.getProperty("total_ref_amount") || 0;

Bot.sendMessage(
  "📊 <b>Total Referral Stats</b>\n\n" +
  "👥 Total Referrals: " + totalRefs +
  "\n💰 Total Reward Paid: ₹" + totalAmount.toFixed(2),
  { parse_mode: "HTML" }
);
