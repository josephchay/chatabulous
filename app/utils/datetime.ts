export const getFormatted12HourTime = () => {
  const date = new Date();
  let hours = date.getHours();
  let minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours %= 12;
  hours = hours || 12; // Handle midnight

  const formattedMinutes: string = minutes < 10 ? '0' + minutes : minutes.toString();

  return hours + ':' + formattedMinutes + ' ' + ampm;
}

export const getFormatted24HourTime = () => {
  const date = new Date();
  let hours = date.getHours();
  let minutes = date.getMinutes();

  const formattedHours: string = hours < 10 ? '0' + hours : hours.toString();
  const formattedMinutes: string = minutes < 10 ? '0' + minutes : minutes.toString();

  return formattedHours + ':' + formattedMinutes;
}

/**
 * Returns the current date in the format "MM-DD-YYYY"
 */
export const getDate = () => {
  const tzoffset = (new Date()).getTimezoneOffset() * 60000; // offset in milliseconds
  const localISOTime = (new Date(Date.now() - tzoffset)).toISOString().slice(0, -1);

  let [year, month, day] = localISOTime.split('T')[0].split('-');

  return `${month}-${day}-${year}`;
}

export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const getMonthName = (date: Date) => {
  return months[date.getMonth()];
}

export const getDayOfWeek = (date: Date) => {
  return daysOfWeek[date.getDay()];
}

export const getDaySuffix = (day: number) => {
  if (day === 1 || day === 21 || day === 31) {
    return 'st';
  } else if (day === 2 || day === 22) {
    return 'nd';
  } else if (day === 3 || day === 23) {
    return 'rd';
  } else {
    return 'th';
  }
}

export const getYesterday = (date: Date) => {
  const yesterday = new Date(date);
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday;
}

export const getDifferenceInDays = (date1: Date, date2: Date) => {
  const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
  return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}

export const toFormattedDate = (date: string, withYear: boolean = true) => {
  const [month, day, year] = date.split('-').map(Number);
  const newDate = new Date(year, month - 1, day);
  const monthName = getMonthName(newDate);
  const dayOfWeek = getDayOfWeek(newDate);
  const daySuffix = getDaySuffix(day);

  const formattedDate = `${dayOfWeek}, ${day}${daySuffix} ${monthName}`;
  return withYear ? `${formattedDate}, ${year}` : formattedDate;
}

/**
 * Returns a dynamic formatted date based on the given date.
 *
 * @param date - The date to format in the format "MM-DD-YYYY"
 */
export const toDynamicFormattedDate = (date: string) => {
  const [month, day, year] = date.split('-').map(Number);
  const newDate = new Date(year, month - 1, day);
  const today = new Date();

  // Check if the date is today
  if (
    newDate.getDate() === today.getDate() &&
    newDate.getMonth() === today.getMonth() &&
    newDate.getFullYear() === today.getFullYear()
  ) {
    return 'Today';
  }

  // Check if the date is yesterday
  const yesterday = getYesterday(today);
  if (newDate.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  // Check if the date is in the current year
  if (year === today.getFullYear()) {
    // Check if the date belongs to the current week
    const diffDays = getDifferenceInDays(today, newDate);
    const dayOfWeek = getDayOfWeek(newDate)

    if (diffDays <= today.getDay()) {
      // Display only the day of the week
      return `${dayOfWeek}`;
    }

    return toFormattedDate(date, false);
  }

  // Display the full formatted date
  return toFormattedDate(date);
}
