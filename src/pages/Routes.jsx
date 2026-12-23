import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { contact } from "../../shared/data";
import { routes } from "../routes";
import { Modal, Field, Button } from "../components/UI";
import { today } from "../api";
import "./routes.css";

export function RouteSearch() {
  const navigate=useNavigate();
  const [q, setQ] = useState("");
  return <section className="container route-start">
    <div><p className="eyebrow">EXPLORE BY DESTINATION</p><h2>Where would you like to go?</h2></div>
    <form onSubmit={e=>{e.preventDefault();navigate("/itineraries?q="+encodeURIComponent(q.trim()))}}>
      <Search aria-hidden size={20}/>
      <input type="search" aria-label="Destination or stop" placeholder="Try Kasol, Kerala or Dubai" list="places-to-go" value={q} onChange={e=>setQ(e.target.value)}/>
      <datalist id="places-to-go">{[...new Set(routes.map(r=>r.region))].map(x=><option key={x} value={x}/>)}</datalist>
      <Button>Find itineraries</Button>
    </form>
  </section>
}

function Details({trip, close, choose}) {
  const [city,setCity]=useState(""), [date,setDate]=useState(""), [people,setPeople]=useState(2);
  const [mode,setMode]=useState(trip.style);
  const related=routes.filter(r=>r!==trip && r.scope===trip.scope)
    .sort((a,b)=>score(b)-score(a)).slice(0,2);
  function score(r){return Number(r.region===trip.region)*2+Number(r.style===trip.style)}
  function ask(e){
    e.preventDefault();
    const message="Hi Gumshuda! Can you arrange "+trip.title+" ("+trip.path+") for "+people+" traveller(s) from "+city.trim()+" on "+date+"? Travel style: "+mode+". Please share availability, transfers, stays, meals, activity costs and a quote.";
    window.open("https://wa.me/"+contact.whatsapp+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
  }
  return <Modal title={trip.title} onClose={close} wide>
    <div className="route-detail">
      <p className="eyebrow">{trip.region} · {trip.days.length-1}N / {trip.days.length}D</p>
      <figure className="trip-source">
        <img src={import.meta.env.BASE_URL+trip.photo.file} alt={trip.photo.alt}/>
        <figcaption><a href={trip.photo.source} target="_blank" rel="noreferrer">{trip.photo.name}</a> · {trip.photo.author} · Wikimedia Commons · <a href={trip.photo.license} target="_blank" rel="noreferrer">{trip.photo.license.split("/").slice(-2).join(" ").toUpperCase().replace("BY","CC BY")}</a> · Resized and converted to WebP</figcaption>
      </figure>
      <p>{trip.path}</p><p>Suggested months: {trip.season}</p>
      {trip.days.some(day=>/overnight/i.test(day) && /coach|transfer|drive|journey|travel overnight|delhi overnight/i.test(day)) && <p><strong>Night travel:</strong> The duration includes overnight travel. Ask for the hotel-night breakdown with your quote.</p>}
      <h3>Day by day</h3>
      {trip.days.map((d,i)=><div className="route-day" key={i}><strong>Day {i+1}</strong><p>{d}</p></div>)}
      <details><summary>What will my quote cover?</summary><p>Ask for hotel names, room sharing, transfers, meals and entry tickets in writing. Include your departure city so we can check connections to {trip.path.split(" / ")[0]}. Optional activities and travel to the starting point cost extra unless listed.</p></details>
      <details><summary>Can I change the route?</summary><p>Yes. Share your preferred stops and extra nights in your message. For group travel, ask about dates, captain, marshal rides, photographer, Urbania and travel goodies.</p></details>
      <h3>Check availability</h3><p>Suggested itinerary only. Confirm rates, dates and booking terms with us before making arrangements.</p>
      <form onSubmit={ask}>
        <Field label="Leaving from"><input required pattern={String.raw`.*\S.*`} maxLength={80} value={city} placeholder="Your city" onChange={e=>setCity(e.target.value)}/></Field>
        <Field label="Preferred date"><input required type="date" min={today()} value={date} onChange={e=>setDate(e.target.value)}/></Field>
        <Field label="Travellers"><input required type="number" min="1" value={people} onChange={e=>setPeople(e.target.value)}/></Field>
        <Field label="Travel style"><select value={mode} onChange={e=>setMode(e.target.value)}>{styles.map(x=><option key={x}>{x}</option>)}</select></Field>
        <Button>Prepare WhatsApp enquiry</Button>
      </form>
      <h3>Similar trips</h3>
      {related.map(r=><button className="text-button" key={r.title} onClick={()=>choose(r)}>{r.title} · {r.days.length} days</button>)}
    </div>
  </Modal>
}
const styles=[...new Set(routes.map(r=>r.style))];
export default function RouteGuide(){
  const [params,setParams]=useSearchParams();
  const [selected,choose]=useState(null);
  const q=params.get("q")||"", scope=params.get("scope")||"", style=params.get("style")||"", nights=params.get("nights")||"";
  function update(key,value){
    const next=new URLSearchParams(params);
    if(value)next.set(key,value);else next.delete(key);
    setParams(next,{replace:true});
  }
  const found=routes.filter(r=>(!scope||scope===r.scope)&&(!style||style===r.style)&&(!nights||Number(nights)===r.days.length-1)&&
    q.trim().toLowerCase().split(/\s+/).every(word=>[r.title,r.region,r.path,r.scope,...r.days].join(" ").toLowerCase().includes(word)));
  return <div className="container page route-guide">
    <p className="eyebrow">ITINERARY COLLECTION</p><h1>Find your route</h1>
    <p>Explore sample plans and request a personalised quote. For scheduled departures, <Link to="/packages">browse travel packages</Link>.</p>
    <div className="route-controls">
      <Field label="Destination or stop"><input type="search" value={q} onChange={e=>update("q",e.target.value)} placeholder="Try Manali or Sentosa"/></Field>
      {[["scope","Region",scope,["India","International"]],["style","Trip style",style,styles],["nights","Nights",nights,[...new Set(routes.map(r=>r.days.length-1))].sort((a,b)=>a-b)]].map(([key,label,value,options])=>
        <Field key={key} label={label}><select value={value} onChange={e=>update(key,e.target.value)}><option value="">All</option>{options.map(x=><option key={x}>{x}</option>)}</select></Field>)}
    </div>
    <div className="route-count"><span role="status">{found.length} {found.length===1?"itinerary":"itineraries"}</span><button className="text-button" onClick={()=>setParams({})}>Reset filters</button></div>
    {!found.length&&<p>Try a nearby city or <Link to="/planner">build your own trip</Link>.</p>}
    {["India","International"].map(area=>{
      const list=found.filter(r=>r.scope===area);
      return list.length>0&&<section key={area}><h2>{area==="India"?"Across India":"International ideas"}</h2>
      {area!=="India"&&<p>These are inspiration routes. Ask us about availability before planning flights.</p>}
      <div className="route-grid">{list.map(r=><article key={r.title}>
        <img className="route-cover" src={import.meta.env.BASE_URL+r.photo.file} alt={r.photo.alt} loading="lazy"/>
        <div><MapPin size={16} aria-hidden/>{r.region}<strong>{r.days.length-1}N / {r.days.length}D</strong></div>
        <h3>{r.title}</h3><p>{r.path}</p><small>{r.style} · {r.season}</small>
        <button className="button secondary" onClick={()=>choose(r)}>View itinerary</button>
      </article>)}</div></section>
    })}
    {selected&&<Details key={selected.title} trip={selected} close={()=>choose(null)} choose={choose}/>}
  </div>
}
