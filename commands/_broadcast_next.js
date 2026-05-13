/*CMD
  command: /broadcast_next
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
command: /broadcast_next
*/

let users = Bot.getProperty("bc_users") || [];

let index = Bot.getProperty("bc_index") || 0;

let text = Bot.getProperty("bc_text") || "";

let sent = Bot.getProperty("bc_sent") || 0;


// batch size

let limit = 20;

let end = index + limit;

if(end > users.length){
end = users.length;
}


// send messages

for(let i = index; i < end; i++){

Api.sendMessage({
chat_id: users[i],
text: text
});

sent++;

}


// save progress

Bot.setProperty("bc_sent", sent);

Bot.setProperty("bc_index", end);


// next batch

if(end < users.length){

Bot.run({
command: "/broadcast_next",
run_after: 1
});

}else{

Bot.sendMessage(
"✅ Broadcast Completed\n\n" +
"📤 Sent: " + sent +
"\n👥 Total Users: " + users.length
);

}
