/*CMD
  command: /prices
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
  command: /prices
*/

let uid = user.telegramid.toString();

// check reseller
let teamList = Bot.getProperty("team_list") || [];
let isReseller = teamList.map(String).includes(uid);

// reseller grid
let grid = Bot.getProperty(uid + "_grid") || {};

function price(game, days){
  
  let key = game + "_" + days;

  if (isReseller && grid[key]) {
    return grid[key];
  }

  return Bot.getProperty(game + "_" + days + "day_price") || "0";
}

let text = "💵 Current Prices:\n\n";

text += "🎮 8BP:\n";
text += "  - 3-day: ₹" + price("8bp","3") + "\n";
text += "  - 10-day: ₹" + price("8bp","10") + "\n";
text += "  - 30-day: ₹" + price("8bp","30") + "\n";
text += "  - 90-day: ₹" + price("8bp","90") + "\n\n";

text += "🎮 Carrom:\n";
text += "  - 3-day: ₹" + price("carom","3") + "\n";
text += "  - 10-day: ₹" + price("carom","10") + "\n";
text += "  - 30-day: ₹" + price("carom","30") + "\n";
text += "  - 90-day: ₹" + price("carom","90") + "\n\n";

text += "🎮 Soccer:\n";
text += "  - 3-day: ₹" + price("soccer","3") + "\n";
text += "  - 10-day: ₹" + price("soccer","10") + "\n";
text += "  - 30-day: ₹" + price("soccer","30");

Api.sendMessage({
  text: text
});
