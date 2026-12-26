type P = React.SVGProps<SVGSVGElement> & {size?: number};
const icon = (d: string) => ({size = 24, ...props}: P) =>
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}><path d={d}/></svg>;
export const Music2 = icon("M12 18V3l7 4M12 18a4 4 0 1 1-8 0 4 4 0 0 1 8 0z");
export const VolumeX = icon("M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6");
export const CalendarDays = icon("M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18M8 2v4M16 2v4M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01");
export const ChevronLeft = icon("m15 18-6-6 6-6");
export const ChevronRight = icon("m9 18 6-6-6-6");
export const ChevronDown = icon("m6 9 6 6 6-6");
export const Heart = icon("M12 21S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.500C21 15 12 21 12 21z");
export const X = icon("M18 6 6 18M6 6l12 12");
export const Minus = icon("M5 12h14");
export const Plus = icon("M5 12h14M12 5v14");
export const MapPin = icon("M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z");
