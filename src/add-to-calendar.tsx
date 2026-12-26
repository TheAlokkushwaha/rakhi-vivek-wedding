"use client";
import { useRef, useState } from "react";
import { CalendarDays, X } from "./icons";
import { googleCalendarUrl, venue, address } from "./wedding";

export function AddToCalendar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [appleHelp, setAppleHelp] = useState(false);
  function open() {
    setAppleHelp(false);
    dialog.current?.showModal();
  }
  return <>
    <button className="primary" type="button" aria-haspopup="dialog" onClick={open}>
      <CalendarDays size={19} aria-hidden /> Add to Calendar
    </button>
    <dialog className="calendar-dialog" ref={dialog} aria-label="Add to Calendar"
      onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }}>
      <div className="calendar-card">
        <button className="round close" aria-label="Close calendar options" onClick={() => dialog.current?.close()}>
          <X size={19} aria-hidden />
        </button>
        <div className="floral" aria-hidden />
        <h2>Rakhi &amp; Vivek</h2>
        <p>Sunday, 31 January 2027 · 7:00 PM IST</p>
        <p>{venue}, {address}</p>
        <div className="calendar-links">
          <a className="primary" href={googleCalendarUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => setAppleHelp(false)}>Google Calendar</a>
          <a className="light-button" href="Rakhi-and-Vivek.ics" target="_blank" rel="noopener noreferrer"
            onClick={() => setAppleHelp(true)}>Apple Calendar</a>
        </div>
        <p className="calendar-note" aria-live="polite">
          {appleHelp ? "Open the .ics file and tap Add. If it only downloads on iPhone, open the file as an attachment in Apple Mail." :
            "Choose your calendar, then confirm with Save or Add."}
        </p>
      </div>
    </dialog>
  </>;
}
