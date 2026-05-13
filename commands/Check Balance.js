/*CMD
  command: Check Balance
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
command: Check Balance
CMD*/

// ================= USER BALANCE =================

let key = user.telegramid + "_balance";

let balance = Bot.getProperty(key);
if (!balance) balance = 0;


// ================= REFERRAL REWARD CHECK =================

let pendingRef =
Bot.getProperty(user.telegramid + "_pending_ref");

let alreadyUsed =
Bot.getProperty(user.telegramid + "_used_ref");


if(pendingRef && !alreadyUsed){

  // mark referral used
  Bot.setProperty(
    user.telegramid + "_used_ref",
    true,
    "boolean"
  );


  // ================= ADD BALANCE TO REFERRER =================

  let refKey =
  pendingRef + "_balance";

  let refBalance =
  Bot.getProperty(refKey);

  if(!refBalance) refBalance = 0;

  refBalance += 0.5;

  Bot.setProperty(
    refKey,
    refBalance,
    "float"
  );


  // ================= INCREASE REFERRAL COUNT =================

  var refCount =
  Libs.ResourcesLib.anotherUserRes(
    "ref_count",
    pendingRef
  );

  refCount.add(1);


  // updated values for notify

  let updatedBalance =
  Bot.getProperty(refKey);

  let updatedRefs =
  Libs.ResourcesLib.anotherUserRes(
    "ref_count",
    pendingRef
  ).value();


  // ================= REFERRER SUCCESS NOTIFY =================

  Bot.sendMessageToChatWithId(
    pendingRef,
    "🎉 Referral Successful!\n\n" +
    "₹0.5 added to your balance.\n\n" +
    "👥 Total Referrals: " + updatedRefs +
    "\n💰 Total Balance: ₹" + updatedBalance
  );


  // ================= GLOBAL TOTAL REF COUNTER =================

  let totalRefs =
  Bot.getProperty("total_refs");

  if(!totalRefs) totalRefs = 0;

  totalRefs += 1;

  Bot.setProperty(
    "total_refs",
    totalRefs,
    "integer"
  );


  // ================= ADMIN NOTIFY =================

  var adminId =
  Bot.getProperty("admin");

  if(adminId){

    var time =
    new Date().toLocaleString();

    Bot.sendMessageToChatWithId(
      adminId,
      "📢 NEW REFERRAL ALERT\n\n" +
      "👤 Referrer ID: " + pendingRef +
      "\n👥 New User ID: " + user.telegramid +
      "\n📊 Total Referrals: " + updatedRefs +
      "\n💰 Referrer Balance: ₹" + updatedBalance +
      "\n🪙 Reward Added: ₹0.5" +
      "\n🕒 Time: " + time
    );

  }


  // ================= REMOVE PENDING REF =================

  Bot.setProperty(
    user.telegramid + "_pending_ref",
    null,
    "string"
  );

}


// ================= REFRESH BALANCE =================

balance = Bot.getProperty(key);
if (!balance) balance = 0;


// ================= SHOW USER REF COUNT =================

let refs =
Libs.ResourcesLib.userRes("ref_count");


// ================= REFERRAL SHARE LINK =================

let refLink =
"https://t.me/SnakeEngine_India_Bot?start=" +
user.telegramid;

let shareLink =
"https://t.me/share/url?url=" +
encodeURIComponent(refLink);


// ================= FINAL MESSAGE =================

let msg =
"💰 Your balance: ₹" + balance +
"\n\n👥 Total referrals: " + refs.value() +
"\n\n📢 Share with friends & earn ₹0.5 per referral!";


Api.sendMessage({
  text: msg,
  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "💰🤑 Share & Earn Money",
          url: shareLink
        }
      ]
    ]
  }
});
