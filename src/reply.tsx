"use client";
import { useRef, useState, type FormEvent } from "react";
import { Minus, Plus, X, Heart } from "./icons";

function ReplyForm({blessing=false}: {blessing?: boolean}) {
  const [yes,setYes]=useState(true);
  const [count,setCount]=useState(1);
  const [status,setStatus]=useState("idle");
  const id=useRef<string|null>(null);
  const pending=status==='sending';
  async function send(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form=new FormData(e.currentTarget);
    const guest=String(form.get('guest')).trim(), message=String(form.get('message')).trim();
    if (!guest || (blessing && !message)) {setStatus('empty');return}
    setStatus('sending');
    try {
      if(!id.current) id.current=crypto.randomUUID();
      const payload={id:id.current, guest, message, type:blessing?"blessing":"rsvp", attendance:yes?"yes":"no",count:yes?count:0};
      const url=(window as {RSVP_URL?: string}).RSVP_URL;
      if(!url) throw Error("RSVP_URL is not set in config.js");
      // text/plain keeps this a simple request, which Apps Script accepts.
      const response=await fetch(url,{method:"POST",headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
      const result = await response.json() as {saved?: boolean};
      if(!response.ok || !result.saved) throw Error("Unable to save");
      setStatus('saved');
    } catch {setStatus('failed')}
  }
  if (status==='saved') return <div className="success" role="status">
    <Heart size={32} fill="currentColor" aria-hidden />
    <h3>Thank You</h3>
    <p>{blessing?'Your blessing has been sent.':yes?'We look forward to celebrating with you!':'Thank you for letting us know. We’ll miss you.'}</p>
  </div>;
  return <form onSubmit={send}>
    <fieldset disabled={pending}>
      <label><span className="field-label">Your name</span>
        <input type="text" name="guest" placeholder="Full name" required maxLength={90} autoComplete="name"/>
      </label>
      {!blessing && <>
        <div className="field-label">Will you be there?</div>
        <div className="choice">
          <button type="button" aria-pressed={yes} onClick={()=>setYes(true)}>Joyfully accept</button>
          <button type="button" aria-pressed={!yes} onClick={()=>setYes(false)}>Regretfully decline</button>
        </div>
        {yes && <div className="count">
          <div className="field-label">Guests, including you</div>
          <div className="count-input">
            <button className="round" type="button" disabled={count<=1} onClick={()=>setCount(count-1)} aria-label="Remove guest"><Minus size={20} aria-hidden /></button>
            <output aria-live="polite">{count}</output>
            <button className="round" type="button" disabled={count>=50} onClick={()=>setCount(count+1)} aria-label="Add guest"><Plus size={20} aria-hidden /></button>
          </div>
        </div>}
      </>}
      <label><span className="field-label">{blessing?"Your blessing":"Message for us (optional)"}</span>
        <textarea name="message" rows={3} placeholder="Your wishes for Rakhi & Vivek" required={blessing} maxLength={800}/>
      </label>
      {status==="failed" && <p role="alert">Your reply couldn’t be confirmed. Please try again.</p>}
      {status==="empty" && <p role="alert">Please enter {blessing?"your name and a blessing":"your name"}.</p>}
      <button className="primary" type="submit">{pending?"Sending…":blessing?"Send blessing":"Send RSVP"}</button>
    </fieldset>
  </form>;
}
export function Reply(){
  return <section className="reply panel">
    <p className="label">RSVP</p>
    <h2>Will You Join Us?</h2>
    <div className="arch reply-arch"><div className="floral" aria-hidden/><ReplyForm /></div>
  </section>;
}
export function Blessing(){
  const dialog=useRef<HTMLDialogElement>(null);
  const [open,setOpen]=useState(false);
  return <>
    <button className="primary" onClick={()=>{setOpen(true);dialog.current?.showModal()}}><Heart size={19} aria-hidden/> Send a blessing</button>
    <dialog ref={dialog} aria-label="Send a blessing" onClose={()=>setOpen(false)} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="blessing">
        <button className="round close" aria-label="Close" onClick={()=>dialog.current?.close()}><X size={20} aria-hidden/></button>
        <div className="floral" aria-hidden/>
        <h2>Your Blessing</h2>
        {open && <ReplyForm blessing/>}
      </div>
    </dialog>
  </>;
}
