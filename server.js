const express = require("express");
const bodyParser = require("body-parser");
const dialogflow = require("dialogflow");

const app = express();
app.use(bodyParser.json());

// Load Dialogflow client with your service account JSON
const sessionClient = new dialogflow.SessionsClient({
  keyFilename: "service-account.json" // keep this file safe!
});

// Endpoint for Flutter to call
app.post("/query", async (req, res) => {
  const sessionPath = sessionClient.sessionPath("swift-implement-428013-p4D", "session-id");

  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: req.body.text,
        languageCode: "en-US"
      }
    }
  };

  try {
    const responses = await sessionClient.detectIntent(request);
    res.json(responses[0].queryResult);
  } catch (error) {
    console.error("Dialogflow error:", error);
    res.status(500).send({ error: "Dialogflow request failed" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
