import { Image } from "expo-image";
import { twMerge } from "tailwind-merge";

export function Icon({
  source,
  className,
}: {
  source: string;
  className?: string;
}) {
  return (
    <Image
      source={source}
      className={twMerge("size-5 color-neutral-700", className)}
      contentFit="contain"
    />
  );
}
