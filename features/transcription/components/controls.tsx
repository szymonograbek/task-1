import MicrophoneIcon from "@/assets/icons/microphone.svg";
import StopIcon from "@/assets/icons/stop.svg";
import { Button, ButtonProps } from "@/components/button";
import { Icon } from "@/components/icon";
import { cn } from "@/utils/cn";
import { getFormattedDuration } from "@/utils/format-duration";
import { Text, View } from "react-native";

export function RecordControls({ children }: { children: React.ReactNode }) {
  return <View className="flex-row gap-4 items-center">{children}</View>;
}

function ActionButton({
  isRecording,
  ...buttonProps
}: { isRecording: boolean } & Omit<ButtonProps, "children" | "size">) {
  return (
    <Button
      size="circle"
      className={cn("transition-colors", isRecording && "bg-red-500")}
      {...buttonProps}
    >
      <Icon
        source={isRecording ? StopIcon : MicrophoneIcon}
        className={cn("color-white size-6")}
      />
    </Button>
  );
}

function Duration({ durationMs }: { durationMs: number }) {
  return (
    <Text
      className={cn("text-lg", durationMs === 0 && "opacity-60")}
      style={{ fontVariant: ["tabular-nums"] }}
    >
      {getFormattedDuration(durationMs)}
    </Text>
  );
}

RecordControls.ActionButton = ActionButton;
RecordControls.Duration = Duration;
