/*CMD
  command: /check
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

let order_id = params

if (!order_id) {
  Bot.sendMessage("🚫 Invalid Order ID")
  return
}

HTTP.get({
  url: "https://fampay.anujbots.xyz/verify.php?order_id=" + order_id + "&api_key=FAM_98367c40d5eab77defc5df374b10d8f217b5f125390bd16a", //get api key from @FamPayApiKeyBot
  success: "/oncheck"
})
