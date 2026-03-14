/*CMD
  command: /teambroadcastphoto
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
  command: /teambroadcastphoto
  need_reply: true
  folder: Admin Panel
CMD*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  return Bot.sendMessage("⚠️ Only admin can use this.");
}

let teamList = Bot.getProperty("team_list");

if (!teamList || teamList.length === 0) {
  return Bot.sendMessage("❌ No team members found.");
}

// If no message content
if (!request.message_id) {
  return Bot.sendMessage("❗ Please send photo or any message.");
}

let sent = 0;

for (let i = 0; i < teamList.length; i++) {

  Api.copyMessage({
    chat_id: teamList[i],
    from_chat_id: user.telegramid,
    message_id: request.message_id
  });

  sent++;
}

Bot.sendMessage(`✅ Broadcast sent to ${sent} team members.`);
