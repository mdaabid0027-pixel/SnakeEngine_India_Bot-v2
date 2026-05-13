/*CMD
  command: /leaderboard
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
command: /leaderboard
CMD*/

let list = Bot.getProperty("user_list");

if(!list || list.length === 0){
  Bot.sendMessage("No leaderboard data yet.");
  return;
}

// last 50 users only (safe limit)
let recent = list.slice(-50);

let data = [];

for(let i=0;i<recent.length;i++){

  let id = recent[i];

  let name =
  Bot.getProperty(id + "_name") || "User";

  let bal =
  Bot.getProperty(id + "_balance") || 0;

  data.push({
    name:name,
    balance:bal
  });
}

// sort
data.sort((a,b)=>b.balance-a.balance);

let msg="🏆 TOP USERS\n\n";

for(let i=0;i<data.length && i<10;i++){

  msg +=
  (i+1)+". "+data[i].name+"\n";

}

Bot.sendMessage(msg);
