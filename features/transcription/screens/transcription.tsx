import { Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { RecordControls } from "../components/controls";
import { TranscriptionStatus } from "../components/transcription-status";
import { useTranscription } from "../hooks/use-transcription";

export default function Transcription() {
  const {
    status,
    durationMs,
    error,
    startRecording,
    stopRecording,
    transcription,
  } = useTranscription();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="pt-4 flex-1">
        {transcription !== null ? (
          <Animated.ScrollView
            entering={FadeIn}
            className="flex-1"
            contentContainerClassName="px-4 pb-8"
          >
            <Text className="text-lg">{transcription}</Text>
          </Animated.ScrollView>
        ) : (
          <TranscriptionStatus status={status} error={error}>
            <TranscriptionStatus.Message />
          </TranscriptionStatus>
        )}

        <View className="items-center py-2">
          <RecordControls>
            <RecordControls.ActionButton
              disabled={status === "processing"}
              isRecording={status === "recording"}
              onPress={status === "recording" ? stopRecording : startRecording}
            />
            <RecordControls.Duration durationMs={durationMs} />
          </RecordControls>
        </View>
      </View>
    </SafeAreaView>
  );
}
