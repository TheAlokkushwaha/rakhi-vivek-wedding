export const weddingTime = Date.parse("2027-01-31T19:00:00+05:30");
export const venue = "MVR Grand Hotel";
export const address = "Near Naubasta Chauraha, Kanpur";
const location = venue + ", " + address + ", Uttar Pradesh, India";
export const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(location);

// The invitation gives only the start time. Use a one-hour calendar slot, not a stated end time.
export const calendarDate = (time: number) =>
  new Date(time).toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
export const weddingEvent = {
  title: "Rakhi & Vivek — Wedding Ceremony",
  start: calendarDate(weddingTime),
  end: calendarDate(weddingTime + 60 * 60 * 1000),
  timeZone: "Asia/Kolkata",
  location,
  description: "Sunday, 31 January 2027 at 7:00 PM IST. The Kushwaha family invites you to celebrate the wedding of Rakhi and Vivek."
};
export const googleCalendarUrl = "https://calendar.google.com/calendar/r/eventedit?" + new URLSearchParams({
  action: "TEMPLATE",
  text: weddingEvent.title,
  dates: weddingEvent.start + "/" + weddingEvent.end,
  stz: weddingEvent.timeZone,
  etz: weddingEvent.timeZone,
  details: weddingEvent.description,
  location: weddingEvent.location
}).toString();

export const ceremonies = [
  ["Shri Ganesh Poojan & Tel", "Friday", "29", "ganesh"],
  ["Haldi & Mehndi", "Saturday", "30", "haldi"],
  ["Wedding Ceremony", "Sunday", "31", "mandap"]
];
