"use client";
import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX, ChevronDown, MapPin, Heart } from "./icons";
import { ceremonies, mapUrl, address, venue } from "./wedding";
import { DateReveal, Countdown, Gallery } from "./details";
import { Reply, Blessing } from "./reply";

function Intro({phase, open, skip}: {phase: string, open: ()=>void, skip: ()=>void}) {
  return <section className={"intro " + phase} aria-label="Wedding invitation">
    <div className="garden" />
    {phase !== "ready" && <>
      <div className="silk left" /><div className="silk right" />
      <div className="valance" />
      <div className="gate left" /><div className="gate right" />
    </>}
    {phase === "closed" && <button className="seal" onClick={open} aria-label="Tap to open Rakhi and Vivek's wedding invitation">
      <span className="initials">R <i>&</i> V</span>
      <span className="seal-rule"><Heart aria-hidden size={13} fill="currentColor" strokeWidth={1.4}/></span>
      <span className="label">Tap to Open</span>
    </button>}
    <div className="welcome" aria-hidden={phase !== "ready"}>
      <div className="welcome-text">
        <p className="welcome-line">Together with their families</p>
        <h1>Rakhi <span>&amp;</span> Vivek</h1>
        <p className="label">Are getting married</p>
        <p className="hero-date">31 · 01 · 2027</p>
      </div>
    </div>
    {phase === "opening" && <button className="light-button scroll" onClick={skip}>Skip intro</button>}
    {phase === "ready" && <a className="light-button scroll" href="#invitation">Scroll <ChevronDown size={17} strokeWidth={1.6} aria-hidden /></a>}
  </section>;
}

function Family() {
  return <section className="family panel" id="invitation" aria-label="Family invitation">
    <div className="bells" aria-hidden><i/><i/><i/></div>
    <div className="arch family-arch">
      <div className="floral" aria-hidden/>
      <p className="mantra" lang="hi">॥ श्री गणेशाय नमः ॥</p>
      <p className="shloka" lang="hi">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br/>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
      <div className="divider" aria-hidden/>
      <p className="label">The Kushwaha Family</p>
      <h2>Welcomes you</h2>
      <p className="italic">With the blessings of</p>
      <p className="elders">Smt. Jasudhiya Kushwaha<br/> &amp; Shri Sudama Prasad Kushwaha</p>
      <p className="invitation-copy">We request the honour of your presence and blessings at the wedding of our beloved granddaughter</p>
      <div className="divider" aria-hidden/>
      <h3>Rakhi</h3>
      <p>Daughter of Smt. Chandra Kanti<br/> &amp; Shri Shyam Karan Kushwaha</p>
      <span className="amp">&amp;</span>
      <h3>Vivek</h3>
      <p>Son of Smt. Neelam<br/> &amp; Late Shri Anil Kumar Shakya</p>
    </div>
  </section>;
}
function Functions() {
  return <section className="functions panel">
    <p className="label">Join us for</p>
    <h2>The Celebrations</h2>
    <div className="event-list">
      {ceremonies.map(([name,day,date,art],i)=><article className="event arch" key={name}>
        <div className={"ceremony-art " + art} aria-hidden/>
        <h3>{name}</h3>
        <div className="divider" aria-hidden/>
        <p className="label">{day}</p>
        <p className="event-date">{date} January 2027</p>
        {i === 2 && <>
          <p className="event-time">7:00 PM <small>IST</small></p>
          <div className="venue"><h4>{venue}</h4><p>{address}</p></div>
          <a href={mapUrl} className="light-button map" target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden/> View on Map</a>
        </>}
      </article>)}
    </div>
  </section>
}

function Farewell() {
  return <footer className="farewell">
    <div className="floral" aria-hidden />
    <h2>Thank You</h2>
    <p>We look forward to celebrating with you.</p>
    <div className="divider" aria-hidden/>
    <p className="italic">With the blessings of</p>
    <p className="elders">Smt. Chandra Kanti &amp;<br/> Shri Shyam Karan Kushwaha</p>
    <p className="italic love">With love,</p>
    <h3>Ruchi, Alok &amp; Akash</h3>
    <div className="terrace" aria-hidden/>
    <Blessing />
    <div className="divider" aria-hidden/>
    <p>Sunday, 31 January 2027 · 7:00 PM</p>
    <p>{venue}, Kanpur</p>
    <a className="light-button" href="#top">Back to top</a>
  </footer>
}

// Stable values keep the petals in place when the invitation opens or music changes.
const petals = Array.from({length: 28}, (_, i) => ({
  left: ((i * 37 + 8) % 101) + "%",
  width: (9 + (i * 7) % 13) + "px",
  animationDelay: -(i * 3.71 % 16) + "s",
  animationDuration: (12 + (i * 1.37) % 9) + "s",
  "--drift": (i % 2 ? 1 : -1) * (36 + (i * 23) % 94) + "px",
  "--turn": (i % 3 ? 1 : -1) * (180 + i * 17 % 270) + "deg"
}) as React.CSSProperties);

function Petals() {
  return <div className="petals" aria-hidden>{petals.map((style, i) =>
    <i key={i} style={style} />
  )}</div>;
}

export default function Invitation() {
  const [phase, setPhase] = useState("closed");
  const [music, setMusic] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (player.paused) player.play().catch(()=>setMusic(false));
    else player.pause();
  };
  useEffect(()=>{
    if (phase !== "opening") return;
    const timer = window.setTimeout(()=>setPhase("ready"), 4150);
    return ()=>window.clearTimeout(timer);
  }, [phase]);
  useEffect(()=>{
    if (phase !== "ready") return;
    const observer = new IntersectionObserver(entries=>entries.forEach(e=>{
      if (e.isIntersecting) {
        e.target.classList.add("shown");
        observer.unobserve(e.target);
      }
    }), {rootMargin:"0px 0px -4% 0px"});
    document.querySelectorAll(".panel, .event, .farewell").forEach(e=>observer.observe(e));
    return ()=>observer.disconnect();
  },[phase]);
  function open() {
    window.scrollTo({top:0,behavior:'instant'});
    setPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "ready" : "opening");
    toggle();
  }
  return <main id="top" className={phase === "ready" ? "unlocked" : "locked"}>
    <Petals />
    <audio ref={audio} preload="none" src="celebration.mp3" loop onPlay={()=>setMusic(true)} onPause={()=>setMusic(false)} onError={()=>setMusic(false)}/>
    <Intro phase={phase} open={open} skip={()=>setPhase("ready")} />
    {phase === "ready" && <>
      <div className="paper">
        <Family />
        <DateReveal />
        <Functions />
        <Countdown />
        <Gallery />
        <Reply />
        <Farewell />
      </div>
      <button className={"music-button " + (music ? "playing" : "")} onClick={toggle} aria-label={music ? "Pause music" : "Play music"} aria-pressed={music}>
        {music ? <Music2 size={22} aria-hidden/> : <VolumeX size={22} aria-hidden/>}
      </button>
    </>}
  </main>;
}
