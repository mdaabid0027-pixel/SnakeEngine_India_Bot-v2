/*CMD
  command: /adminPanel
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
  command: /adminPanel
  folder: Admin Panel
CMD*/

let admin = Bot.getProperty("admin");   // logged-in admin
let userId = user.telegramid;
let adminID = 5006281199;               // real admin ID
let botLink = "@" + bot.name;

if (userId == admin) {

  let adminName = user.first_name;

  let text =
    "👋 <b>Hello " + adminName + "</b>\n\n" +
    "Welcome to the <b>Admin Panel</b> of " + botLink + ".\n\n" +
    "Use the options below to manage the bot:";

  let buttons = [

    // STOCK MANAGEMENT
    [
      { text: "📦 Upload Stock", callback_data: "/uploadStock" },
      { text: "📊 View Stock", callback_data: "/viewStock" }
    ],

    // PRICE MANAGEMENT
    [
      { text: "💲 User Prices", callback_data: "/managePrices" },
      { text: "💼 View Reseller", callback_data: "/viewReseller" }
    ],

    // BALANCE MANAGEMENT
    [
      { text: "➕ Add Balance", callback_data: "/addbalance" },
      { text: "➖ Remove Balance", callback_data: "/removebalance" }
    ],

    // USER MANAGEMENT
    [
      { text: "🔐 Set Reseller", callback_data: "/addreseller" },
      { text: "🚫 Remove Reseller", callback_data: "/removereseller" }
    ],
    [
      { text: "📄 Change QR", callback_data: "/changeQR" }
    ]
  ];

  Api.sendMessage({
    text: text,
    reply_markup: { inline_keyboard: buttons },
    parse_mode: "HTML"
  });

} else {

  // 🔔 Notify admin about unauthorized access
  let username = user.username ? "@" + user.username : "No username";

  Api.sendMessage({
    chat_id: adminID,
    text:
      "🚨 <b>Unauthorized Admin Panel Access Attempt</b>\n\n" +
      "👤 <b>Username:</b> " + username + "\n" +
      "🆔 <b>User ID:</b> <code>" + userId + "</code>",
    parse_mode: "HTML"
  });

  // Message to user
  Api.sendMessage({
    text: "⚠️ <i>You are not authorized to access the admin panel.</i>",
    parse_mode: "HTML"
  });
}

