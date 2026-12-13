import { parseISO, format } from "date-fns";

export function formatBlogPostDate(date: string) {
  const dateString = parseISO(date); // , "YYYY/MM/Do");
  const formattedDateString = format(dateString, "MMMM do, yyyy");
  return `${formattedDateString}`;
}

export const displayDate = (dtDeb: string, dtEnd: string | undefined) => {
  const formater = new Intl.DateTimeFormat("fr", {
    month: "long",
    year: "numeric",
  });
  const start = formater.format(parseISO(dtDeb));
  if (!dtEnd) return `Depuis ${start}`;
  const end = formater.format(parseISO(dtEnd));
  return start === end ? start : `${start} – ${end}`;
};
