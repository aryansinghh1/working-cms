const cron = require("node-cron");
const OTP = require("../models/otp.model");

// Runs every hour
cron.schedule("1 * * * *", async () => {
  
  //           | | | | |
  //           | | | |  - day of week(0-7)
  //           | | | - - month
  //           | | - - - day of month
  //           | - - - - Hours (0-23)
  //           - - - - - minutes (0-59)
  //
  console.log("Running OTP cleanup job...");

  const now = new Date();

  await OTP.deleteMany({ expiresAt: { $lt: now } });

  console.log("Expired OTPs removed");
});


// cron job schedules tasks