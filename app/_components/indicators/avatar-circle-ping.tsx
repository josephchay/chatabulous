import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";

import {
  CircleStatus,
  CircleIndicatorType,
} from "@/app/_components/indicators/enums/circle-status";
import { getIndicatorColor } from "@/app/_components/indicators/utils/color";

type Prop = {
  img: StaticImageData;
  size: number;
  switchedOn: boolean;
  status?: CircleStatus;
}

export const AvatarCirclePing = ({
  img,
  size,
  switchedOn,
  status = CircleStatus.EMPHASIS,
}: Prop) => {
  const color = getIndicatorColor(CircleIndicatorType.FILLED, switchedOn, status);

  return (
    <div
      style={{
        width: size,
        height: size,
      }}
      className="relative"
    >
      <Image
        className="rounded-full object-cover object-center w-full h-full"
        src={ img }
        width={ 200 }
        height={ 200 }
        alt=""
      />
      <div
        className={cn(
          "absolute left-0 top-0 w-full h-full -z-[1] rounded-full animate-ping",
          color,
        )}
      >{ /* Ping Effect */ }</div>
    </div>
  )
}
