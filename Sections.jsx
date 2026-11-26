import React from 'react'

export function CafeStory() {
  return (
    <section className="story editorial reveal" aria-labelledby="story-heading">
      <div className="story-mark" aria-hidden="true">
        <div className="stitch" />
        <img src="/assets/dhaaga-logo.jpg" alt="" />
      </div>
      <div>
        <p className="eyebrow"><i /> THE NAME</p>
        <h2 id="story-heading">A thread called <em>Dhaaga.</em></h2>
        <p className="body-copy">In Hindi, <span lang="hi-Latn">dhaaga</span> means thread. Look closely at the café’s logo and you’ll see one stretched between two hands.</p>
        <p className="body-copy">Here in Vidya Nagar, the connections happen over a buttered bun passed across the table, a second cup of chai, or a story told into a microphone.</p>
      </div>
    </section>
  )
}

const events = [
  {date:'2026-11-01', day:'01', month:'Nov 2026', title:'Make Your Sunday a Fun-Day', host:'Soch Factory', detail:'Stand-up, poetry, games and open jamming.', url:'https://stayhappening.com/e/make-your-sunday-a-fun-day-E10IFA744HH'},
  {date:'2026-07-19', day:'19', month:'Jul 2026', title:'Open Mic July Edition', host:'Postcard Project', detail:'An afternoon of poetry, music and storytelling.', url:'https://postcardproject.in/events'}
]

export function Noticeboard({instagram}) {
  return (
    <section className="notice editorial" aria-labelledby="notice-heading">
      <div className="reveal">
        <p className="eyebrow"><i /> COMMUNITY NOTICEBOARD</p>
        <h2 id="notice-heading">At the <em>mic.</em></h2>
        <p className="body-copy">A look back at two Sundays when local performers took the floor at Dhaaga.</p>
        <a className="textlink" href={instagram}>Follow Dhaaga for updates</a>
      </div>
      <ul className="event-list">{events.map(event => (
        <li key={event.date}>
          <time dateTime={event.date}><strong>{event.day}</strong>{event.month}</time>
          <div>
            <p className="event-host">{event.host}</p>
            <h3><a href={event.url}>{event.title}</a></h3>
            <p>{event.detail}</p>
          </div>
        </li>
      ))}</ul>
    </section>
  )
}

export function VisitorGuide({instagram}) {
  return (
    <section className="guide editorial" aria-labelledby="guide-heading">
      <div className="reveal">
        <p className="eyebrow"><i /> FIRST TIME HERE?</p>
        <h2 id="guide-heading">Before you <em>drop by.</em></h2>
      </div>
      <div className="questions">
        <details open><summary>Can we sit indoors or on the rooftop?</summary><p>There’s indoor seating as well as an open-air rooftop. Take a look at the <a href="https://www.zomato.com/bhopal/dhaaga-cafe-hoshangabad-road/photos">café photo gallery</a> before you choose your spot.</p></details>
        <details><summary>Who can I ask about a group visit?</summary><p>Call Dhaaga on <a href="tel:+918839172225">+91 88391 72225</a> with your group size and preferred time to check availability.</p></details>
        <details><summary>Where can I ask about the next open mic?</summary><p>Message <a href={instagram}>@dhaaga_cafe on Instagram</a> to ask about upcoming dates and who to contact for a performance slot.</p></details>
      </div>
    </section>
  )
}
