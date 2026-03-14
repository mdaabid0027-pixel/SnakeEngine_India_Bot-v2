/*CMD
  command: resellerGridInput
  help: 
  need_reply: true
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
  command: resellerGridInput
  need_reply: true
  folder: Admin Panel
CMD*/

let admin = Bot.getProperty("admin");
if (user.telegramid != admin) return;

let targets = Bot.getProperty("reseller_add_targets");

if (!targets || targets.length === 0) {
  return Bot.sendMessage("⚠️ No reseller IDs found.");
}

let lines = message.split("\n");
let pricing = {};

for (let line of lines) {
  line = line.trim();
  if (!line) continue;

  let parts = line.split("-");
  if (parts.length !== 3) continue;

  let game = parts[0].trim().toLowerCase();
  let days = parts[1].trim();
  let price = parseFloat(parts[2].trim());

  if (isNaN(price)) continue;

  pricing[`${game}_${days}`] = price;
}

// Get team list
let teamList = Bot.getProperty("team_list");
if (!teamList) teamList = [];

for (let i = 0; i < targets.length; i++) {

  let uid = targets[i];

  // Set reseller
  Bot.setProperty(`${uid}_grid`, pricing, "json");
  Bot.setProperty(`${uid}_isReseller`, true, "boolean");

  // Auto add to team
  if (!teamList.includes(uid)) {
    teamList.push(uid);
  }
}

// Save team list
Bot.setProperty("team_list", teamList, "json");

// Clear temp
Bot.setProperty("reseller_add_targets", null, "json");

Bot.sendMessage(`✅ ${targets.length} reseller(s) added & added to team.`);
