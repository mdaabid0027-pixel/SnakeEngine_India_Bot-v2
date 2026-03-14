/*CMD
  command: /bulkConfirm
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
  command: /bulkConfirm
*/

let uid = user.telegramid;

let qty = Bot.getProperty(uid + "_bulk_qty");
let game = Bot.getProperty(uid + "_selected_game");
let duration = Bot.getProperty(uid + "_selected_duration");

if (!qty || !game || !duration) {
  return Bot.runCommand("/startt");
}

qty = parseInt(qty);
if (isNaN(qty) || qty <= 0) qty = 1;

let gameKey = game.toLowerCase();
let grid = Bot.getProperty(uid + "_grid");

let priceKey = gameKey + "_" + duration;
let normalPriceKey = gameKey + "_" + duration + "day_price";

let unitPrice;

if (grid && grid[priceKey]) {
  unitPrice = Number(grid[priceKey]);
} else {
  unitPrice = Number(Bot.getProperty(normalPriceKey)) || 0;
}

let total = unitPrice * qty;

let msg =
"🛒 <b>Confirm Order</b>\n\n" +
"🎮 Game: " + game + "\n" +
"⏳ Duration: " + duration + "-day\n" +
"🔢 Quantity: " + qty + "\n" +
"💵 Unit Price: ₹" + unitPrice.toFixed(2) + "\n" +
"━━━━━━━━━━━━━━━\n" +
"💰 <b>TOTAL: ₹" + total.toFixed(2) + "</b>\n\n" +
"Confirm purchase?";

Api.sendMessage({
  text: msg,
  parse_mode: "HTML",
  reply_markup: {
    keyboard: [
      [{ text: "✅ Confirm Order" }],
      [{ text: "❌ Cancel" }]
    ],
    resize_keyboard: true
  }
});
