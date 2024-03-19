import { CircleStatus, CircleIndicatorType } from "@/app/_components/indicators/enums/circle-status";

export const getIndicatorColor = (type: CircleIndicatorType, switchedOn: boolean, status: CircleStatus) => {
  let colorType;

  switch (type) {
    case CircleIndicatorType.FILLED:
      colorType = 'bg';
      break;
    case CircleIndicatorType.BORDERED:
      colorType = 'border';
      break;
    default:
      colorType = 'bg';
      break;
  }

  if (!switchedOn) {
    return `${colorType}-neutral-400/60`;
  }

  switch (status) {
    case CircleStatus.EMPHASIS:
      return colorType === 'bg' ? 'bg-neutral-800' : 'border-neutral-800';
    case CircleStatus.SUCCESS:
      return colorType === 'bg' ? 'bg-green-500' : 'border-green-500';
    case CircleStatus.WARNING:
      return colorType === 'bg' ? 'bg-yellow-500' : 'border-yellow-500';
    case CircleStatus.ALERT:
      return colorType === 'bg' ? 'bg-red-500' : 'border-red-500';
    case CircleStatus.INFO:
    default:
      return colorType === 'bg' ? 'bg-neutral-400/60' : 'border-neutral-400/60';
  }
};
