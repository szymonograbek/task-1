export interface TranscriptionResponse {
  result: {
    text: string;
    word_count?: number;
    words?: Array<{
      word: string;
      start: number;
      end: number;
    }>;
    vtt?: string;
  };
}

export async function fetchTranscription(
  audioBlob: ArrayBuffer
): Promise<TranscriptionResponse> {
  const audioArray = [...new Uint8Array(audioBlob)];

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${process.env.EXPO_PUBLIC_ACC_ID}/ai/run/@cf/openai/whisper`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        audio: audioArray,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Transcription failed: ${response.statusText}`);
  }

  const result = await response.json();
  return result;
}
