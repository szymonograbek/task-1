import { useRecordAudio } from "@/hooks/use-record-audio";
import { File } from "expo-file-system";
import { useState } from "react";
import { fetchTranscription } from "../api/transcription";

export type TranscriptionState =
  | "idle"
  | "recording"
  | "processing"
  | "ready"
  | "error";

export function useTranscription() {
  const [transcription, setTranscription] = useState<string | null>(null);
  const [transcriptionError, setTranscriptionError] = useState<string | null>(
    null
  );
  const [isFetchingTranscription, setFetchingTranscription] = useState(false);
  const [isRecordingInitiatied, setRecordingInitiated] = useState(false);

  const {
    isRecording,
    durationMs,
    error: recordingError,
    startRecording,
    stopRecording,
    url,
  } = useRecordAudio();

  const error = transcriptionError ?? recordingError;

  const getStatus = (): TranscriptionState => {
    if (error) return "error";
    if (isFetchingTranscription) return "processing";
    if (isRecording || isRecordingInitiatied) return "recording";
    if (transcription !== null) return "ready";

    return "idle";
  };

  const status = getStatus();

  const getTranscriptionFromFile = async (fileUrl: string) => {
    setFetchingTranscription(true);

    try {
      const file = new File(fileUrl);
      const fileBlob = await file.arrayBuffer();

      const response = await fetchTranscription(fileBlob);

      setTranscription(response.result.text);
    } catch (e) {
      __DEV__ && console.error(e);

      setTranscriptionError(
        "Failed to get transcription from your recording, please try again."
      );
    } finally {
      setFetchingTranscription(false);
    }
  };

  const onRecordingStart = async () => {
    setRecordingInitiated(true);

    await startRecording();

    setTranscriptionError(null);
    setTranscription(null);
  };

  const onRecordingStop = async () => {
    setRecordingInitiated(false);

    await stopRecording();

    if (!url) return;

    getTranscriptionFromFile(url);
  };

  return {
    status,
    transcription,
    error,
    startRecording: onRecordingStart,
    stopRecording: onRecordingStop,
    durationMs,
  };
}
