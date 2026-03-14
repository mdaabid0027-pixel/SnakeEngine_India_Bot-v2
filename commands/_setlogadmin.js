/*CMD
  command: /setlogadmin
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

if (user.telegramid != Bot.getProperty("admin")) return;

Bot.setProperty("log_admin", 8519564658, "integer");
Bot.sendMessage("✅ Log admin set successfully");
