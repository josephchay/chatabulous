import { cn } from "@/lib/utils";
import {
  CircleIndicatorStatus,
  CircleIndicatorType,
  getIndicatorColor
} from "@/app/_components/indicators/enums/circle-indicator-status";

interface BorderedCircleIndicatorProp {
  switchedOn: boolean;
  status?: CircleIndicatorStatus;
}

export const BorderedCircleIndicator = ({
  switchedOn,
  status = CircleIndicatorStatus.EMPHASIS,
}: BorderedCircleIndicatorProp) => {
  return (
    <div
      className={cn(
        "rounded-full w-2 h-2 border-2",
        getIndicatorColor(CircleIndicatorType.BORDERED, switchedOn, status)
      )}
    >{ /* Circle Indicator */ }</div>
  )
}
