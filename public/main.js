const $ = (id) => document.getElementById(id);
const log = (m) => {
  const logEl = $("log");
  logEl.textContent += m + "\n";
  logEl.scrollTop = logEl.scrollHeight; // Auto-scroll
};

let pc, micStream, dc; // RTCPeerConnection, MediaStream, DataChannel
$("start").onclick = start;
$("stop").onclick = stop;

// public/main.js - Microphone Access
async function getMic() {
  return navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });
}

// public/main.js - WebRTC Setup
async function start() {
  $("start").disabled = true; 
  $("stop").disabled = false;
  $('mic-pulse').classList.add('active');
  $('status-text').textContent = 'Connecting...';
  log("Fetching token...");

  try {
    // 1) Get ephemeral token from our server
    const tokRes = await fetch("/session");
    if (!tokRes.ok) {
      const errMsg = await tokRes.text();
      throw new Error(`Session error (${tokRes.status}): ${errMsg}`);
    }
    
    const { client_secret } = await tokRes.json();

    // 2) Peer connection
    pc = new RTCPeerConnection();

    // Play incoming model audio in the <audio> element
    pc.ontrack = (e) => { 
      $("remote").srcObject = e.streams[0]; 
      log("Receiving audio stream.");
    };

    // Capture mic and add as outbound audio
    micStream = await getMic();
    micStream.getTracks().forEach(t => pc.addTrack(t, micStream));

    // 3) Data channel to send/receive control events (JSON)
    dc = pc.createDataChannel("oai-events");
    dc.onmessage = (ev) => {
      const msg = String(ev.data);
      log("recv: " + msg.slice(0, 100) + (msg.length > 100 ? "..." : ""));
    };

    // 4) Create local SDP offer
    log("Creating SDP offer...");
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    // 5) Post the offer SDP to the Realtime "calls" endpoint using the ephemeral token
    log("Connecting to OpenAI Realtime...");
    const resp = await fetch("https://api.openai.com/v1/realtime/calls", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${client_secret}`,
        "Content-Type": "application/sdp",
      },
      body: offer.sdp,
    });

    if (!resp.ok) {
      const errMsg = await resp.text();
      throw new Error(`Realtime API connection failed: ${errMsg}`);
    }

    // 6) Apply remote SDP answer
    const answerSDP = await resp.text();
    await pc.setRemoteDescription({ type: "answer", sdp: answerSDP });

    // Wait for the data channel to open before sending events
    dc.onopen = () => {
      log("Data channel open.");
      
      // 7) Configure the session (voice out; your Concierge instructions)
      const sessionUpdate = {
        type: "session.update",
        session: {
          type: "realtime",
          input_audio_format: "pcm16",
          output_audio_format: "pcm16", // Note: HTML Audio element plays pcm16 well via WebRTC
          voice: "verse",
          instructions:
            "You are the support concierge. Triage issues, call tools if needed, " +
            "summarize next steps, and confirm actions. Be concise and professional."
        }
      };
      dc.send(JSON.stringify(sessionUpdate));

      // 8) Optionally request an immediate reply (model will speak a greeting)
      dc.send(JSON.stringify({ type: "response.create" }));

      log("Connected. Speak into your mic.");
      $('status-text').textContent = 'Listening (Speak now)';
    };

  } catch (error) {
    log(`Error: ${error.message}`);
    stop();
  }
}

// public/main.js - Connection Cleanup
async function stop() {
  $("start").disabled = false;
  $("stop").disabled = true;
  $('mic-pulse').classList.remove('active');
  $('status-text').textContent = 'Disconnected';
  
  try {
    dc?.close();
  } catch {}
  try {
    pc?.getSenders().forEach((s) => s.track?.stop());
  } catch {}
  try {
    pc?.close();
  } catch {}
  try {
    micStream?.getTracks().forEach((t) => t.stop());
  } catch {}
  
  log("Call ended.");
}
