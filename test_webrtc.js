const fs = require('fs');
async function test() {
  const tokenResp = await fetch("http://localhost:3000/session");
  const { client_secret } = await tokenResp.json();
  console.log("Token:", client_secret);

  const resp = await fetch("https://api.openai.com/v1/realtime/calls", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${client_secret}`,
      "Content-Type": "application/sdp",
    },
    body: "v=0\r\no=- 4611735967000780289 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n", // minimal invalid sdp
  });
  console.log("Status:", resp.status);
  console.log("Body:", await resp.text());
}
test();
