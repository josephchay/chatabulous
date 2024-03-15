import {cn} from "@/lib/utils";
import {
  CircleIndicatorStatus,
  CircleIndicatorType,
  getIndicatorColor
} from "@/app/_components/indicators/enums/circle-indicator-status";

interface CircleIndicatorProp {
  switchedOn: boolean;
  status?: CircleIndicatorStatus;
}

export const CircleIndicator = ({
  switchedOn,
  status = CircleIndicatorStatus.EMPHASIS,
}: CircleIndicatorProp) => {
  return (
    <div
      className={cn(
        "rounded-full w-2 h-2",
        getIndicatorColor(CircleIndicatorType.FILLED, switchedOn, status)
      )}
    >{ /* Circle Indicator */ }</div>
  )
}
