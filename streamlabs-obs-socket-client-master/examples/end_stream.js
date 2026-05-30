const StreamlabsOBSClient = require("../index.js")

const client = new StreamlabsOBSClient({
  token: "ab724aa04420286874ae3bdf265176bca39531",
  port: 59650,
  uri: "localhost",
});

client.connect().then(() => {
  try {
    console.log("game over...");
    client.send({
      id: 1,
      jsonrpc: '2.0',
      method: 'endStreaming',
      params: { resource: 'StreamingService' }
    });
    console.log("streaming ended");
  } catch (err) {
    console.error("end streaming failed:", err);
  }
})