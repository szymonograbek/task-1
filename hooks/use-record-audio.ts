import {
  getRecordingPermissionsAsync,
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { useState } from "react";

export function useRecordAudio() {
  const [error, setError] = useState<string | null>(null);

  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY, (state) => {
    setError(state.error);
  });

  const { isRecording, durationMillis, url } = useAudioRecorderState(recorder);

  const startRecording = async () => {
    setError(null);

    try {
      const { granted } = await getRecordingPermissionsAsync();

      if (!granted) {
        const { granted: grantedAfterRequest } =
          await requestRecordingPermissionsAsync();

        if (!grantedAfterRequest) {
          setError(
            "Permissions to record were declined. Please enable them in system settings."
          );
        }
      }

      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });

      await recorder.prepareToRecordAsync();

      recorder.record();
    } catch (e) {
      // Errors are handled by the useAudioRecorder
      __DEV__ && console.error(e);
    }
  };

  const stopRecording = async () => {
    try {
      await recorder.stop();
    } catch (e) {
      // Errors are handled by the useAudioRecorder
      __DEV__ && console.error(e);
    }
  };

  return {
    startRecording,
    stopRecording,
    error,
    isRecording,
    durationMs: durationMillis,
    url,
  };
}
