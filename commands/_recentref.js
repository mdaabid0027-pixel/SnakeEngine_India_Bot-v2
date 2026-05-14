/*CMD
  command: /recentref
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
command: /recentref
folder: Admin Panel
*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  Bot.sendMessage("❌ Only admin allowed.");
  return;
}

let today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
let dailyKey = "ref_stats_" + today;

let dailyStats = Bot.getProperty(dailyKey) || {
  count: 0,
  amount: 0,
  referrers: {}
};

let text =
  "📅 <b>Today's Referral Stats</b>\n" +
  "Date: <code>" + today + "</code>\n\n" +
  "👥 Total Referrals Today: " + dailyStats.count +
  "\n💰 Total Reward Today: ₹" + Number(dailyStats.amount || 0).toFixed(2) +
  "\n\n<b>Referrers Today:</b>\n";

let referrers = dailyStats.referrers || {};
let keys = Object.keys(referrers);

if (keys.length == 0) {
  text += "— No referrals today —";
} else {
  keys.sort((a, b) => referrers[b] - referrers[a]);

  for (let i = 0; i < keys.length; i++) {
    let rid = keys[i];
    let count = referrers[rid];
    let amount = count * 0.5;

    let name = Bot.getProperty(rid + "_name") || "NoName";
    let username = Bot.getProperty(rid + "_username") || "NoUsername";

    text +=
      (i + 1) + ". " +
      name +
      " (@" + username + ")\n" +
      "   ID: <code>" + rid + "</code>\n" +
      "   Referrals: " + count +
      " | Reward: ₹" + amount.toFixed(2) + "\n";
  }
}

Bot.sendMessage(text, { parse_mode: "HTML" });
