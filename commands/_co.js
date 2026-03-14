/*CMD
  command: /co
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
  command: /co
*/

let admin = Bot.getProperty("admin");
let logAdmin = Bot.getProperty("log_admin");
let uid = user.telegramid;

// 🔢 Quantity
let qty = parseInt(params);
if (isNaN(qty) || qty <= 0) {
  qty = Bot.getProperty(uid + "_bulk_qty") || 1;
}

// 🎮 Load selection
let game = Bot.getProperty(uid + "_selected_game");
let duration = Bot.getProperty(uid + "_selected_duration");

if (!game || !duration) {
  Api.sendMessage({
    chat_id: uid,
    text: "⚠️ Please start purchase again.",
    parse_mode: "HTML"
  });
  Bot.runCommand("/startt");
  return;
}

let gameKey = game.toLowerCase().trim();
let durationStr = String(duration).trim();

// 💰 Get price
let grid = Bot.getProperty(uid + "_grid");
let priceKey = gameKey + "_" + durationStr;
let singlePrice;

if (grid && grid[priceKey]) {
  singlePrice = Number(grid[priceKey]);
} else {
  singlePrice = Number(
    Bot.getProperty(gameKey + "_" + durationStr + "day_price")
  ) || 0;
}

if (singlePrice <= 0) {
  Api.sendMessage({
    chat_id: uid,
    text: "❌ Price not configured.",
    parse_mode: "HTML"
  });
  Bot.runCommand("/startt");
  return;
}

let totalPrice = singlePrice * qty;

// 💳 Balance check
let balKey = uid + "_balance";
let balance = Number(Bot.getProperty(balKey)) || 0;

if (balance < totalPrice) {
  Api.sendMessage({
    chat_id: uid,
    text:
      "❌ <b>Insufficient Balance</b>\n\n" +
      "💰 Your Balance: ₹" + balance.toFixed(2) + "\n" +
      "📌 Required: ₹" + totalPrice.toFixed(2),
    parse_mode: "HTML"
  });
  Bot.runCommand("/startt");
  return;
}

// 📦 STOCK CHECK
let stockKey = gameKey + "_" + durationStr + "day_stock";
let stock = Bot.getProperty(stockKey);

if (!Array.isArray(stock) || stock.length < qty) {

  Api.sendMessage({
    chat_id: uid,
    text:
      "❌ <b>Out of Stock!</b>\n\n" +
      "🎮 <b>Game:</b> " + game + "\n" +
      "⏳ <b>Duration:</b> " + durationStr + " Days\n\n" +
      "💰 You have sufficient balance, but the key is currently unavailable.\n" +
      "📢 Admin has been notified.",
    parse_mode: "HTML"
  });

  if (admin) {
    Api.sendMessage({
      chat_id: admin,
      text:
        "🚨 <b>| OUT OF STOCK REQUEST |</b>\n\n" +
        "👤 <b>User:</b> " + user.first_name + " " + (user.last_name || "") +
        "\n📛 Username: @" + (user.username || "NoUsername") +
        "\n🆔 ID: <code>" + uid + "</code>\n" +
        "🎮 Game: " + game + "\n" +
        "⏳ Duration: " + durationStr + " Days\n" +
        "🔢 Requested Qty: " + qty + "\n" +
        "💰 User Balance: ₹" + balance.toFixed(2),
      parse_mode: "HTML"
    });
  }

  Bot.runCommand("/startt");
  return;
}

// 💸 Deduct balance
let newBalance = balance - totalPrice;
Bot.setProperty(balKey, newBalance, "float");

// 🔑 Deliver keys
let deliveredKeys = [];
for (let i = 0; i < qty; i++) {
  deliveredKeys.push(stock.shift());
}

Bot.setProperty(stockKey, stock, "json");

// 📡 LOG TO CHANNEL
let logChannel = Bot.getProperty("log_channel")

if (logChannel) {

let fullName = user.first_name + (user.last_name ? " " + user.last_name : "")

Api.sendMessage({
  chat_id: logChannel,
  parse_mode: "HTML",
  text:
  "🔑 <b>KEY SOLD</b>\n\n" +
  "👤 Name: " + fullName +
  "\n📛 Username: @" + (user.username || "NoUsername") +
  "\n🆔 ID: <code>" + uid + "</code>" +
  "\n🎮 Game: " + game +
  "\n⏳ Duration: " + durationStr + " Days" +
  "\n🔢 Qty: " + qty +
  "\n💰 Price: ₹" + totalPrice.toFixed(2) +
  "\n💳 Remaining Balance: ₹" + newBalance.toFixed(2) +
  "\n\n🔑 Keys:\n<code>" + deliveredKeys.join("\n") + "</code>"
});
}

// 🧾 User invoice
Api.sendMessage({
  chat_id: uid,
  text:
    "<b>Purchase Successful!</b>\n\n" +
    "<b>Game:</b> " + game + "\n" +
    "<b>Duration:</b> " + durationStr + " Days\n" +
    "<b>Quantity:</b> " + qty + "\n\n" +
    "<b>Your Keys:</b>\n<code>" +
    deliveredKeys.join("\n") +
    "</code>\n\n" +
    "<b>Total Paid:</b> ₹" + totalPrice.toFixed(2) + "\n" +
    "<b>Remaining Balance:</b> ₹" + newBalance.toFixed(2),
  parse_mode: "HTML"
});

// 🔔 MAIN ADMIN (NO PAID AMOUNT BUT SHOW KEY)
if (admin) {
  Api.sendMessage({
    chat_id: admin,
    text:
      "<b>🔔 | Key Sold |</b>\n\n" +
      "👤 Name: " + user.first_name + " " + (user.last_name || "") +
      "\n📛 Username: @" + (user.username || "NoUsername") +
      "\n🆔 ID: <code>" + uid + "</code>\n" +
      "🎮 Game: " + game +
      "\n⏳ Duration: " + durationStr + " Days" +
      "\n🔢 Qty: " + qty +
      "\n\n🔑 Keys:\n<code>" + deliveredKeys.join("\n") + "</code>" +
      "\n\n💳 Remaining Balance: ₹" + newBalance.toFixed(2),
    parse_mode: "HTML"
  });
}

// 🔥 SECOND ADMIN (FULL DETAILS)
if (logAdmin) {
  Api.sendMessage({
    chat_id: logAdmin,
    text:
      "<b>📊 | FULL SALE REPORT |</b>\n\n" +
      "👤 Name: " + user.first_name + " " + (user.last_name || "") +
      "\n📛 Username: @" + (user.username || "NoUsername") +
      "\n🆔 ID: <code>" + uid + "</code>\n" +
      "🎮 Game: " + game +
      "\n⏳ Duration: " + durationStr + " Days" +
      "\n🔢 Qty: " + qty +
      "\n\n💰 Total Paid: ₹" + totalPrice.toFixed(2) +
      "\n💳 Remaining Balance: ₹" + newBalance.toFixed(2) +
      "\n\n🔑 Delivered Keys:\n<code>" +
      deliveredKeys.join("\n") +
      "</code>",
    parse_mode: "HTML"
  });
}

// 🔥 Reset bulk qty
Bot.setProperty(uid + "_bulk_qty", null, "integer");

// 🔄 Back to menu
Bot.runCommand("/startt");
