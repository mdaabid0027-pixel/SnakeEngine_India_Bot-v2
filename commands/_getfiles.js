/*CMD
  command: /getfiles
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
command: /getfiles
*/

let snakeFile = Bot.getProperty("snake_file_id");

if(!snakeFile){

Bot.sendMessage("❌ File not available right now.");
return;

}

// custom title message

Api.sendMessage({
text:
"📥 <b>Snake Engine Latest APK</b>\n\n" +
"Click below file to download and install.",
parse_mode:"HTML"
});

// send APK directly

Api.sendDocument({
document: snakeFile,
caption: "🐍 Snake Engine APK"
});
