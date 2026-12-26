"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Heart, X } from "./icons";
import { weddingTime } from "./wedding";
import { AddToCalendar } from "./add-to-calendar";

export function DateReveal() {
  const [show, setShow] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const point = useRef<{x:number,y:number}|null>(null);
  const distance = useRef(0);
  const lastTest = useRef(0);
  useEffect(()=>{
    const ctx = canvas.current?.getContext('2d',{willReadFrequently:true});
    if (!ctx) return;
    const foil = ctx.createLinearGradient(0,10,300,280);
    ["#c2a263","#e6d59e","#cbaa69","#f3dfa3","#c7a055","#e0c084"].forEach((c,i)=>foil.addColorStop(i/5,c));
    ctx.fillStyle = foil;
    ctx.fillRect(0,0,320,300);
    for(let i=0;i<16000;i++) {
      ctx.fillStyle=i%2 ? '#ffffed60':'#815c2345';
      ctx.fillRect(Math.random()*320,Math.random()*300,1,1);
    }
    ctx.fillStyle="#604625";ctx.font="italic 25px Georgia";ctx.textAlign="center";
    ctx.fillText("Scratch here",160,128);
    ctx.fillText("♡",160,165);
    ctx.globalCompositeOperation="destination-out";
    ctx.lineWidth=52;ctx.lineCap="round";ctx.lineJoin="round";
  },[]);
  function scratch(e:PointerEvent<HTMLCanvasElement>) {
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx || show) return;
    const rect=e.currentTarget.getBoundingClientRect();
    const x=(e.clientX-rect.left)*320/rect.width;
    const y=(e.clientY-rect.top)*300/rect.height;
    const prev=point.current || {x:x+.01,y};
    ctx.beginPath();ctx.moveTo(prev.x,prev.y);ctx.lineTo(x,y);ctx.stroke();
    distance.current+=Math.hypot(prev.x-x,prev.y-y);
    point.current={x,y};
    if(distance.current-lastTest.current < 70) return;
    lastTest.current=distance.current;
    const px=ctx.getImageData(0,0,320,300).data;
    let erased=0;
    for(let i=3;i<px.length;i+=64) if(px[i]===0) erased++;
    if(erased>1650) setShow(true);
  }
  return <section className="date panel">
    <p className="label">Save the date</p>
    <h2>{show ? "Our Wedding Day" : "Scratch to Reveal"}</h2>
    <div className="divider" aria-hidden/>
    <div className={"heart " + (show ? 'revealed' : '')}>
      <div className="heart-back"><div className="heart-front">
        <div aria-hidden={!show} className="date-text"><p className="label">January</p><strong>31</strong><p>Sunday · 7:00 PM</p><p>2027</p></div>
        <canvas width={320} height={300} ref={canvas} aria-hidden
          onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);scratch(e)}}
          onPointerMove={e=>{if(point.current && e.currentTarget.hasPointerCapture(e.pointerId)) scratch(e)}}
          onLostPointerCapture={()=>{point.current=null}}
        />
      </div></div>
      {show && <span className="heart-sparkles" aria-hidden>{Array.from({length:14},(_,i)=><Heart key={i} size={12+i%4*3} style={{'--theta': i*360/14+'deg', '--dist': 9+i%4+'rem'} as React.CSSProperties} fill="currentColor"/>)}</span>}
    </div>
    <div aria-live="polite">{show && <span className="sr-only">Sunday, 31 January 2027, 7:00 PM IST</span>}</div>
    {!show ? <button onClick={()=>setShow(true)} className="light-button">Reveal date</button> :
      <AddToCalendar />}
  </section>;
}

export function Countdown(){
  const [left,setLeft]=useState<number|null>(null);
  useEffect(()=>{
    const update=()=>setLeft(Math.max(0,Math.ceil((weddingTime-Date.now())/1000)));
    update();
    const timer=window.setInterval(update,1000);
    return ()=>window.clearInterval(timer);
  },[]);
  const parts=left===null?[]:[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];
  return <section className="countdown panel">
    <p className="label">{left===0 ? "31 January 2027" : "Counting down to"}</p>
    <h2>{left===0 ? "Our Wedding Day" : "Our Forever"}</h2>
    {left!==0 && <div className="clock" role="timer">
      <div className="floral" aria-hidden />
      {["Days","Hours","Minutes","Seconds"].map((unit,i)=><div className="tick" key={unit}>
        <strong>{parts.length?String(parts[i]).padStart(2,'0'):"–"}</strong><span className="counter-label">{unit}</span>
      </div>)}
    </div>}
  </section>;
}

const moments = [
  {src: "photos/rakhi-vivek.webp", title: "Rakhi & Vivek", alt: "Rakhi and Vivek seated together in front of a floral backdrop", width: 2048, height: 1365},
  {src: "photos/hand-in-hand.webp", title: "Hand in hand", alt: "Joined hands with mehndi, bangles and a ring", width: 2048, height: 1365},
  {src: "photos/family.jpeg", title: "With our family", alt: "A collage of family portraits and ceremony moments", width: 1280, height: 426}
];

export function Gallery() {
  const [active, setActive] = useState(0);
  const photo = moments[active];
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<{x: number, y: number} | null>(null);
  const swiped = useRef(false);
  const move = (step: number) => setActive(v => (v + step + moments.length) % moments.length);
  function finishSwipe(e: PointerEvent<HTMLButtonElement>) {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    swiped.current = Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy);
    if (swiped.current) move(dx < 0 ? 1 : -1);
  }
  return <section className="gallery panel" aria-label="Wedding photos">
    <p className="label">A love story in pictures</p>
    <h2>Our Moments</h2>
    <figure>
      <div className="picture-frame">
        <button type="button" className="picture" aria-haspopup="dialog" aria-label={"Enlarge photo: " + photo.title}
          onPointerDown={e => {
            swiped.current = false;
            start.current = {x: e.clientX, y: e.clientY};
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={finishSwipe}
          onPointerCancel={() => { start.current = null; }}
          onClick={e => { if (!swiped.current || e.detail === 0) viewer.current?.showModal(); }}>
          <img key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} draggable={false} />
        </button>
      </div>
      <figcaption aria-live="polite">{photo.title}</figcaption>
    </figure>
    <div className="thumbnails">
      <button className="round" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>
      {moments.map((m, i) => <button className="thumbnail" aria-label={m.title} aria-pressed={active === i}
        key={m.src} onClick={() => setActive(i)}>
        <img src={m.src} alt="" loading="lazy" draggable={false} />
      </button>)}
      <button className="round" aria-label="Next photo" onClick={() => move(1)}><ChevronRight aria-hidden /></button>
    </div>
    <dialog className="photo-viewer" ref={viewer} aria-label={photo.title}
      onClick={e => { if (e.target === viewer.current) viewer.current?.close(); }}>
      <button className="round close" aria-label="Close photo" onClick={() => viewer.current?.close()}><X aria-hidden /></button>
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
    </dialog>
  </section>;
}
