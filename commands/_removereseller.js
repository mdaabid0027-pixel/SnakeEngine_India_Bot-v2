/*CMD
  command: /removereseller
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
  command: /removereseller
  folder: Admin Panel
CMD*/

let admin = Bot.getProperty("admin");

if (user.telegramid != admin) {
  return Bot.sendMessage("⚠️ Only admin can remove reseller.");
}

let parts = message.trim().split(/\s+/);

if (parts.length < 2) {
  return Bot.sendMessage(
    "Format:\n/removereseller USERID USERID USERID"
  );
}

let teamList = Bot.getProperty("team_list");
if (!teamList) teamList = [];

let removed = 0;

for (let i = 1; i < parts.length; i++) {

  let targetId = parts[i].trim();
  if (!targetId) continue;

  // ❌ Remove reseller flag
  Bot.setProperty(`${targetId}_isReseller`, false, "boolean");

  // ❌ Remove custom grid
  Bot.setProperty(`${targetId}_grid`, null, "json");

  // ❌ Remove from team list
  teamList = teamList.filter(id => id != targetId);

  removed++;
}

Bot.setProperty("team_list", teamList, "json");

Bot.sendMessage(`✅ ${removed} reseller(s) removed & removed from team.`);
