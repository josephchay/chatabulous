export enum CircleIndicatorStatus {
  INFO,
  EMPHASIS,
  SUCCESS,
  WARNING,
  ALERT,
}

export enum CircleIndicatorType {
  FILLED,
  BORDERED
}

export const getIndicatorColor = (type: CircleIndicatorType, switchedOn: boolean, status: CircleIndicatorStatus) => {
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
    case CircleIndicatorStatus.EMPHASIS:
      return colorType === 'bg' ? 'bg-neutral-800' : 'border-neutral-800';
    case CircleIndicatorStatus.SUCCESS:
      return colorType === 'bg' ? 'bg-green-500' : 'border-green-500';
    case CircleIndicatorStatus.WARNING:
      return colorType === 'bg' ? 'bg-yellow-500' : 'border-yellow-500';
    case CircleIndicatorStatus.ALERT:
      return colorType === 'bg' ? 'bg-red-500' : 'border-red-500';
    case CircleIndicatorStatus.INFO:
    default:
      return colorType === 'bg' ? 'bg-neutral-400/60' : 'border-neutral-400/60';
  }
};
