const StreamlabsOBSClient = require("../index.js")

const client = new StreamlabsOBSClient({
  token: "ab724aa04420286874ae3bdf265176bca39531",
  port: 59650,
  uri: "localhost",
});

client.connect().then(() => {
  try {
    console.log("connected successful...");
    client.send({
      id: 1,
      jsonrpc: '2.0',
      method: 'startStreaming',
      params: { resource: 'StreamingService' }
    });
    console.log("let's streaming");
  } catch (err) {
    console.error("streaming failed:", err);
  }
})