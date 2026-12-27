export type Day = { value: string; label: string };

/** Weekends, the summer break from 24 December to 10 January, Australia Day and Anzac Day. */
function closed(day: Date) {
  const [month, date] = [day.getMonth() + 1, day.getDate()];
  return day.getDay() % 6 === 0 || (month === 12 && date >= 24) || (month === 1 && (date <= 10 || date === 26)) || (month === 4 && date === 25);
}

/** The next ten open days, starting in three days. Only call this in the browser, the built page does not know the date. */
export function nextDays(today = new Date()): Day[] {
  const days: Day[] = [];
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
  while (days.length < 10) {
    if (!closed(day)) {
      const value = `${day.getFullYear()}-${day.getMonth() + 1}-${day.getDate()}`;
      days.push({ value, label: day.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }) });
    }
    day.setDate(day.getDate() + 1);
  }
  return days;
}

export const times = ["8:30 am", "10:00 am", "12:30 pm", "3:00 pm", "5:30 pm"].map((t) => ({ value: t, label: t }));
