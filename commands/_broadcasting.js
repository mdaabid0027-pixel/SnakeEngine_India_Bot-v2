/*CMD
  command: /broadcasting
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
command: /broadcast
*/

let admin = Bot.getProperty("admin");

if(user.telegramid != admin){
Bot.sendMessage("❌ Admin only");
return;
}

Api.sendMessage({
text: "📢 Select Broadcast Type:",
reply_markup:{
inline_keyboard:[

[
{ text:"📝 Text", callback_data:"/bc_text" },
{ text:"🖼 Photo", callback_data:"/bc_photo" }
],

[
{ text:"🎥 Video", callback_data:"/bc_video" },
{ text:"🎵 Voice", callback_data:"/bc_voice" }
],

[
{ text:"📂 File", callback_data:"/bc_file" }
]

]
}
});
