/*CMD
  command: /download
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
command: /download
*/

let msg =
"🐍 <b>SNAKE ENGINE DOWNLOAD</b>\n\n" +
"━━━━━━━━━━━━━━━━━━\n\n" +

"👇 <b>हिन्दी (Hindi)</b> 👇\n\n" +
"Snake Engine ऐप डाउनलोड करने के लिए,\n" +
"कृपया नीचे दिए गए लिंक को खोलें और टेलीग्राम चैनल से जुड़ें।\n\n" +

"━━━━━━━━━━━━━━━━━━\n\n" +

"👇 <b>English</b> 👇\n\n" +
"To Download The Snake Engine App,\n" +
"Please Open The Link Below And Join The Telegram Channel.\n\n" +

"━━━━━━━━━━━━━━━━━━\n\n" +

"📥 <b>Download Link 👇</b>\n" +
"https://www.mediafire.com/file/puug7b8k7f49pl5/SE_2.0.13.apk/file";

Api.sendMessage({
  text: msg,
  parse_mode: "HTML",
  disable_web_page_preview: true
});
