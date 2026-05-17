/*CMD
  command: 💳 Check Balance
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

let uid = user.telegramid.toString();

let key = uid + "_balance";

let balance = Bot.getProperty(key);
if (!balance) balance = 0;


// ================= SAVE USER INFO =================

Bot.setProperty(uid + "_name", user.first_name || "NoName", "string");

Bot.setProperty(
  uid + "_username",
  user.username || "NoUsername",
  "string"
);


// ================= USER LIST CHECK =================

let userList = Bot.getProperty("user_list") || [];
userList = userList.map(String);

if (!userList.includes(uid)) {

  userList.push(uid);

  Bot.setProperty(
    "user_list",
    userList,
    "json"
  );

}


// ================= REFERRAL REWARD CHECK =================

let pendingRef =
Bot.getProperty(uid + "_pending_ref");

let alreadyUsed =
Bot.getProperty(uid + "_used_ref") === true;

pendingRef =
pendingRef
? pendingRef.toString()
: "";

if (
  pendingRef &&
  pendingRef != uid &&
  !alreadyUsed
) {

  // mark referral used

  Bot.setProperty(
    uid + "_used_ref",
    true,
    "boolean"
  );

  // ================= ADD BALANCE TO REFERRER =================

  let refKey =
  pendingRef + "_balance";

  let refBalance =
  Bot.getProperty(refKey);

  if (!refBalance)
  refBalance = 0;

  refBalance += 0.5;

  Bot.setProperty(
    refKey,
    refBalance,
    "float"
  );

  // ================= INCREASE REFERRAL COUNT =================

  let refCount =
  Libs.ResourcesLib.anotherUserRes(
    "ref_count",
    pendingRef
  );

  refCount.add(1);

  // updated values

  let updatedBalance =
  Bot.getProperty(refKey);

  let updatedRefs =
  Libs.ResourcesLib.anotherUserRes(
    "ref_count",
    pendingRef
  ).value();

  // ================= REFERRER SUCCESS NOTIFY =================

  Api.sendMessage({
    chat_id: pendingRef,
    text:
      "🎉 Referral Successful!\n\n" +
      "₹0.5 added to your balance.\n\n" +
      "👥 Total Referrals: " +
      updatedRefs +

      "\n💰 Total Balance: ₹" +
      updatedBalance
  });

  // ================= GLOBAL TOTAL REF COUNTER =================

  let totalRefs =
  Bot.getProperty("total_refs");

  if (!totalRefs)
  totalRefs = 0;

  totalRefs += 1;

  Bot.setProperty(
    "total_refs",
    totalRefs,
    "integer"
  );

  // ================= TOTAL REF AMOUNT =================

  let totalRefAmount =
  Bot.getProperty(
    "total_ref_amount"
  ) || 0;

  totalRefAmount += 0.5;

  Bot.setProperty(
    "total_ref_amount",
    totalRefAmount,
    "float"
  );

  // ================= DAILY REFERRAL STATS =================

  let today =
  new Date().toLocaleDateString(
    "en-CA",
    { timeZone: "Asia/Kolkata" }
  );

  let dailyKey =
  "ref_stats_" + today;

  let dailyStats =
  Bot.getProperty(dailyKey) || {
    count: 0,
    amount: 0,
    referrers: {}
  };

  if (!dailyStats.referrers) {
    dailyStats.referrers = {};
  }

  dailyStats.count += 1;

  dailyStats.amount += 0.5;

  if (
    !dailyStats.referrers[pendingRef]
  ) {

    dailyStats.referrers[
      pendingRef
    ] = 0;

  }

  dailyStats.referrers[
    pendingRef
  ] += 1;

  Bot.setProperty(
    dailyKey,
    dailyStats,
    "json"
  );

  // ================= ADMIN NOTIFY =================

  let adminId =
  Bot.getProperty("admin");

  if (adminId) {

    let inviterId =
    pendingRef.toString();

    let inviterName =
    Bot.getProperty(
      inviterId + "_name"
    ) || "NoName";

    let inviterUsername =
    Bot.getProperty(
      inviterId + "_username"
    ) || "NoUsername";

    let inviterBalance =
    Bot.getProperty(
      inviterId + "_balance"
    ) || 0;

    let inviterPurchasesRaw =
    Bot.getProperty(
      inviterId +
      "_purchase_history"
    ) || [];

    let inviterPurchases =
    Array.isArray(
      inviterPurchasesRaw
    )
    ? inviterPurchasesRaw.length
    : 0;

    let inviterRefs =
    Libs.ResourcesLib.anotherUserRes(
      "ref_count",
      inviterId
    ).value();

    let newUserName =
    Bot.getProperty(
      uid + "_name"
    ) ||
    user.first_name ||
    "NoName";

    let newUserUsername =
    Bot.getProperty(
      uid + "_username"
    ) ||
    (user.username
      ? "@" + user.username
      : "NoUsername");

    let newUserBalance =
    Bot.getProperty(
      uid + "_balance"
    ) || 0;

    let time =
    new Date().toLocaleString();

    Api.sendMessage({
      chat_id: adminId,
      parse_mode: "HTML",
      text:

        "📢 <b>NEW REFERRAL ALERT</b>\n\n" +

        "👤 <b>Inviter Name:</b> " +
        inviterName +

        "\n📛 <b>Inviter Username:</b> @" +
        inviterUsername +

        "\n🆔 <b>Inviter ID:</b> <code>" +
        inviterId +
        "</code>" +

        "\n💰 <b>Inviter Balance:</b> ₹" +
        inviterBalance +

        "\n🛒 <b>Inviter Purchases:</b> " +
        inviterPurchases +

        "\n👥 <b>Inviter Total Referrals:</b> " +
        inviterRefs +

        "\n\n👤 <b>New User Name:</b> " +
        newUserName +

        "\n📛 <b>New User Username:</b> " +
        newUserUsername +

        "\n🆔 <b>New User ID:</b> <code>" +
        uid +
        "</code>" +

        "\n💰 <b>New User Balance:</b> ₹" +
        newUserBalance +

        "\n\n👥 <b>Total System Referrals:</b> " +
        totalRefs +

        "\n🪙 <b>Reward Added:</b> ₹0.5" +

        "\n💳 <b>Referrer New Balance:</b> ₹" +
        updatedBalance +

        "\n🕒 <b>Time:</b> " +
        time
    });

  }

  // ================= LOG CHANNEL NOTIFY =================

  let logChannel =
  Bot.getProperty("log_channel");

  if (logChannel) {

    Api.sendMessage({
      chat_id: logChannel,
      parse_mode: "HTML",
      text:

        "📢 <b>NEW REFERRAL ALERT</b>\n\n" +

        "👤 <b>Inviter Name:</b> " +
        (Bot.getProperty(
          pendingRef + "_name"
        ) || "NoName") +

        "\n📛 <b>Inviter Username:</b> @" +
        (Bot.getProperty(
          pendingRef + "_username"
        ) || "NoUsername") +

        "\n🆔 <b>Inviter ID:</b> <code>" +
        pendingRef +
        "</code>" +

        "\n💰 <b>Inviter Balance:</b> ₹" +
        (Bot.getProperty(
          pendingRef + "_balance"
        ) || 0) +

        "\n🛒 <b>Inviter Purchases:</b> " +
        (
          Array.isArray(
            Bot.getProperty(
              pendingRef +
              "_purchase_history"
            ) || []
          )
          ? (
            Bot.getProperty(
              pendingRef +
              "_purchase_history"
            ) || []
          ).length
          : 0
        ) +

        "\n👥 <b>Inviter Total Referrals:</b> " +
        Libs.ResourcesLib.anotherUserRes(
          "ref_count",
          pendingRef
        ).value() +

        "\n\n👤 <b>New User Name:</b> " +
        (
          Bot.getProperty(
            uid + "_name"
          ) ||
          user.first_name ||
          "NoName"
        ) +

        "\n📛 <b>New User Username:</b> @" +
        (
          Bot.getProperty(
            uid + "_username"
          ) ||
          (user.username ||
          "NoUsername")
        ) +

        "\n🆔 <b>New User ID:</b> <code>" +
        uid +
        "</code>" +

        "\n💰 <b>New User Balance:</b> ₹" +
        (
          Bot.getProperty(
            uid + "_balance"
          ) || 0
        ) +

        "\n\n👥 <b>Total System Referrals:</b> " +
        totalRefs +

        "\n🪙 <b>Reward Added:</b> ₹0.5" +

        "\n💳 <b>Referrer New Balance:</b> ₹" +
        updatedBalance
    });

  }

  // ================= REMOVE PENDING REF =================

  Bot.setProperty(
    uid + "_pending_ref",
    null,
    "string"
  );

}


// ================= REFRESH BALANCE =================

balance =
Bot.getProperty(key);

if (!balance)
balance = 0;


// ================= SHOW USER REF COUNT =================

let refs =
Libs.ResourcesLib.userRes(
  "ref_count"
);


// ================= REFERRAL SHARE LINK =================

let refLink =
"https://t.me/SnakeEngine_India_Bot?start=" +
uid;

let shareLink =
"https://t.me/share/url?url=" +
encodeURIComponent(refLink);


// ================= FINAL MESSAGE =================

let msg =

  "💰 Your balance: ₹" +
  balance +

  "\n\n👥 Total referrals: " +
  refs.value() +

  "\n\n📢 Share with friends & earn ₹0.5 per referral!";


Api.sendMessage({
  text: msg,
  reply_markup: {
    inline_keyboard: [
      [
        {
          text:
          "💰🤑 Share & Earn Money",
          url: shareLink
        }
      ]
    ]
  }
});
