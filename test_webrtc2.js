const fs = require('fs');
async function test() {
  const tokenResp = await fetch("http://localhost:3000/session");
  const { client_secret } = await tokenResp.json();

  const { RTCPeerConnection } = await import('node-datachannel/polyfill');
  global.RTCPeerConnection = RTCPeerConnection;

  const pc = new RTCPeerConnection();
  pc.addTransceiver('audio', { direction: 'recvonly' });
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);

  const resp = await fetch("https://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview-2024-12-17", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${client_secret}`,
      "Content-Type": "application/sdp",
    },
    body: offer.sdp,
  });
  console.log("Status with /realtime:", resp.status);
  console.log("Body with /realtime:", await resp.text());
}
test().catch(e => console.error(e));
