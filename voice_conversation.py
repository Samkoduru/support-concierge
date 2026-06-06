"""Voice support concierge: transcribe → agent → synthesize."""

import argparse
from pathlib import Path
from dotenv import load_dotenv
from openai import OpenAI

from agents import Runner

from support_concierge import support_concierge

DEFAULT_INPUT_WAV = Path("sample_input.wav")
DEFAULT_OUTPUT_MP3 = Path("reply.mp3")

def main() -> None:
    parser = argparse.ArgumentParser(description="Run the support concierge voice pipeline.")
    parser.add_argument(
        "--input",
        type=Path,
        default=DEFAULT_INPUT_WAV,
        help="Input WAV file.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=DEFAULT_OUTPUT_MP3,
        help="Output MP3 file for the spoken agent response.",
    )
    args = parser.parse_args()

    load_dotenv()
    client = OpenAI()

    # 1) STT: transcribe recorded microphone audio
    print(f"Transcribing {args.input}...")
    with open(args.input, "rb") as f:
        stt = client.audio.transcriptions.create(model="whisper-1", file=f)
    user_text = stt.text
    print(f"User said: {user_text}")

    # 2) Agentic step: reuse your support concierge
    print("Running support concierge...")
    result = Runner.run_sync(support_concierge, user_text)
    reply_text = result.final_output
    print(f"Agent replied: {reply_text}")

    # 3) TTS: synthesize the agent reply to speech
    print(f"Synthesizing reply to {args.output}...")
    speech = client.audio.speech.create(model="tts-1", voice="alloy", input=reply_text)
    with open(args.output, "wb") as f:
        f.write(speech.content)

    print(f"Saved {args.output}")

if __name__ == "__main__":
    main()
