import { useState } from "react";
import { today } from "../api";
import { contact } from "../../shared/data";

const weekends = {
  Delhi: [
    ["Jibhi & Tirthan Valley", "Waterfall walks, riverside cafés and a village stay."],
    ["Manali & Kasol", "Old Manali lanes, mountain views and time beside the Parvati."],
  ],
  Bengaluru: [
    ["Coorg", "Coffee estates, winding hill roads and a slow morning in Madikeri."],
    ["Mysuru", "A palace visit, market walks and a weekend of local food."],
  ],
};

function whatsapp(message) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function DiscoverSections({ packages, error, onOpen }) {
  const [city, setCity] = useState("Delhi");
  const upcoming = packages.flatMap(trip =>
    [...new Set(trip.departures || [])].filter(date => date >= today())
      .map(date => ({ trip, date }))
  ).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="container discovery">
      <section id="upcoming">
        <h2>Upcoming trips</h2>
        {upcoming.length ? <ul className="departure-list">{upcoming.map(({ trip, date }) =>
          <li key={trip.id + date}><button onClick={() => onOpen(trip)}>
            <time dateTime={date}>{new Date(date + "T12:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
            <strong>{trip.title}</strong><span>View trip</span>
          </button></li>
        )}</ul> : <p>{error ? "Departure dates are unavailable right now." : "Looking for the next group departure?"}{" "}
          <a className="text-button" href={whatsapp("Hi! What group trips are coming up?")}>Ask about upcoming dates</a></p>}
      </section>
      <section>
        <h2>Weekend getaways</h2>
        <div className="planner-switch">{Object.keys(weekends).map(origin =>
          <button key={origin} aria-pressed={city === origin} onClick={() => setCity(origin)}>From {origin}</button>
        )}</div>
        <div className="weekend-grid">{weekends[city].map(([name, summary]) =>
          <article className="panel" key={name}><h3>{name}</h3><p>{summary}</p>
            <a className="text-button" href={whatsapp(`Hi! Please help me plan a weekend from ${city} to ${name}. What dates and prices are available?`)}>Request this weekend trip</a>
          </article>)}</div>
      </section>
      <section className="reel-feature">
        <div><p className="eyebrow">FROM OUR TRIPS</p><h2>Gumshuda reels</h2><p>Watch the latest moments from our trips on Instagram.</p>
          <a className="button secondary" target="_blank" rel="noreferrer" href={`https://www.instagram.com/${contact.instagram}/reels/`}>Watch our Instagram reels</a>
        </div>
      </section>
      <section><h2>Frequently asked questions</h2>
        {[
          ["Can I join a trip solo?", "Yes. Ask about a stranger-group departure or request a personalised solo trip."],
          ["Can I change the route or dates?", "Use Build your trip to choose dates, add or remove stops, and write your plan for each day. Send it to the team for a quote."],
          ["What does my package include?", "Open the package for its itinerary and starting price. Ask the team to confirm stays, meals, transport and extras for your departure before paying."],
        ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
      <section id="cancellation"><h2>Cancellation policy</h2>
        <p>Before paying, request the cancellation and refund terms for your package and departure date. For an existing booking, include the booking name and travel date in your message.</p>
        <a className="text-button" href={whatsapp("Hi! Please share the cancellation and refund terms for my trip. Package and travel date: ")}>Request my booking terms</a>
      </section>
    </div>
  );
}
