const axios = require("axios");

exports.sendArtifactWebhook = async (artifact) => {
  try {
    await axios.post(
      "https://webhook.site/589160db-7f73-4701-98ea-ca90b65c8c33",
      {
        id: artifact._id,
        title: artifact.title,
        createdAt: artifact.createdAt,
      },
    );

    console.log("✅ Webhook sent successfully");
  } catch (err) {
    console.log("❌ Webhook failed:", err.message);
  }
};
