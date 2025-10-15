import { cn } from "@/utils/cn";
import { PressableProps } from "react-native";
import { tv } from "tailwind-variants";
import { PressableScale } from "./pressable-scale";

const buttonVariants = tv({
  base: "flex-row items-center justify-center gap-2 bg-sky-400",
  variants: {
    size: {
      circle: "size-14 rounded-full",
      normal: "h-10 px-4",
    },
  },
});

export interface ButtonProps extends PressableProps {
  size?: "circle" | "normal";
  children: React.ReactNode;
}

export function Button({
  size = "normal",
  className,
  children,
  ...pressableProps
}: ButtonProps) {
  return (
    <PressableScale
      className={cn(buttonVariants({ size }), className)}
      hitSlop={10}
      {...pressableProps}
    >
      {children}
    </PressableScale>
  );
}
