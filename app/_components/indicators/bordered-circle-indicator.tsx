import { cn } from "@/lib/utils";
import {
  CircleIndicatorStatus,
  CircleIndicatorType,
  getIndicatorColor
} from "@/app/_components/indicators/enums/circle-indicator-status";

interface BorderedCircleIndicatorProp {
  switchedOn: boolean;
  status?: CircleIndicatorStatus;
  ping?: boolean;
}

export const BorderedCircleIndicator = ({
  switchedOn,
  status = CircleIndicatorStatus.EMPHASIS,
  ping = false
}: BorderedCircleIndicatorProp) => {
  const color = getIndicatorColor(CircleIndicatorType.FILLED, switchedOn, status);

  return (
    <div
      className="relative w-2 h-2"
    >
      <div
        className={cn(
          "rounded-full w-full h-full border-2",
          color,
        )}
      >{ /* Circle Indicator */ }</div>
      {ping && (
        <div
          className={cn(
            "absolute left-0 top-0 w-full h-full rounded-full animate-ping",
            color,
          )}
        >{ /* Ping Effect */ }</div>
      )}
    </div>
  )
}
