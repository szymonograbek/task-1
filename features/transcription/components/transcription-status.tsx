import { cn } from "@/utils/cn";
import { createContext, use } from "react";
import { ActivityIndicator, Text, TextProps } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import type { TranscriptionState } from "../hooks/use-transcription";

interface TranscriptionStatusContextValue {
  status: TranscriptionState;
  error: string | null;
}

const TranscriptionStatusContext =
  createContext<TranscriptionStatusContextValue>(
    {} as TranscriptionStatusContextValue
  );

interface TranscriptionStatusProps {
  status: TranscriptionState;
  error: string | null;
  children: React.ReactNode;
}

export function TranscriptionStatus({
  status,
  error,
  children,
}: TranscriptionStatusProps) {
  if (status === "ready") return null;

  return (
    <TranscriptionStatusContext.Provider value={{ status, error }}>
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        className="flex-grow items-center justify-center px-4"
      >
        {children}
      </Animated.View>
    </TranscriptionStatusContext.Provider>
  );
}

function Message() {
  const { status, error } = use(TranscriptionStatusContext);

  switch (status) {
    case "error":
      return <StatusText className="color-red-400">{error}</StatusText>;
    case "recording":
      return (
        <StatusText>
          Recording is on, when you're done press the stop button
        </StatusText>
      );
    case "processing":
      return (
        <StatusText>
          Your transcription should be ready in a moment{"  "}
          <ActivityIndicator className="size-3 ml-2" />
        </StatusText>
      );
    case "idle":
      return <StatusText>Press the button below to start recording</StatusText>;
    default:
      return null;
  }
}

function StatusText({ className, children, ...props }: TextProps) {
  return (
    <Text
      className={cn(
        "text-lg font-semibold color-neutral-600 text-center",
        className
      )}
      {...props}
    >
      {children}
    </Text>
  );
}

TranscriptionStatus.Message = Message;
