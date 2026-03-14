/*CMD
  command: /addreseller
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
  command: /addreseller
  folder: Admin Panel
CMD*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  return Api.sendMessage({
    text: "⚠️ Only admin can add reseller.",
    parse_mode: "HTML"
  });
}

let parts = message.trim().split(/\s+/);

if (parts.length < 2) {
  return Api.sendMessage({
    text: "❗ Format:\n<code>/addreseller USERID USERID USERID</code>",
    parse_mode: "HTML"
  });
}

// Save all IDs
let ids = parts.slice(1);
Bot.setProperty("reseller_add_targets", ids, "json");

// Send COPY friendly grid (OLD STYLE)
Api.sendMessage({
  text:
"📄 <b>Send reseller price grid</b>\n" +
"Format (one per line):\n\n" +
"<code>" +
"8BP-3-380\n" +
"8BP-10-980\n" +
"8BP-30-1970\n" +
"8BP-90-XXXX\n" +
"Carom-3-160\n" +
"Carom-10-375\n" +
"Carom-30-790\n" +
"Carom-90-XXXX\n" +
"Soccer-3-135\n" +
"Soccer-10-325\n" +
"Soccer-30-525\n" +
"Soccer-90-XXXX\n" +
"</code>",
  parse_mode: "HTML"
});

Bot.runCommand("resellerGridInput");
