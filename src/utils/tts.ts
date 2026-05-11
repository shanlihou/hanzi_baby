const TTS_HOST = 'http://127.0.0.1:60015';

export async function playTTS(text: string, speed: number = 1.0): Promise<void> {
  const resp = await fetch(`${TTS_HOST}/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, speed }),
  });
  if (resp.status !== 200) throw new Error(`TTS request failed: ${resp.status}`);
  const data = await resp.json();
  const audio = new Audio(`${TTS_HOST}${data.url}`);
  await audio.play();
}