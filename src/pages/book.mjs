import { esc, each, mail, steps, LOOK } from '../html.mjs';

export default function book({ content, note }) {
  const { site } = content;
  return {
    title: 'Book us',
    description: 'Hire Stanford Mixed Company for weddings, corporate parties, holiday events, dinners and schools in the Bay Area. Ask for a quote.',
    pageClass: 'look',
    head: `${LOOK}
<link rel="stylesheet" href="/book.css">
<script src="/book.js" defer></script>`,
    body: `
<section class="book-hero before-rise" data-tone="stage">
  <div>
    <h1>Book us</h1>
    <p>We’d love to sing at your event!</p>
    <p class="occasions">${esc(new Intl.ListFormat('en').format([...site.events.map((e, i) => (i ? e.toLowerCase() : e)), 'more']))}.</p>
  </div>
  <div class="diamond-photo">
    <button class="spin" type="button" aria-label="Show another photo" data-photos="${esc(JSON.stringify(site.bookPhotos))}">
      <img src="/assets/${esc(site.bookPhotos[0].photo)}" width="1000" height="1000" alt="${esc(site.bookPhotos[0].alt)}" fetchpriority="high">
    </button>
  </div>
</section>

<section class="cream rises before-rise" data-tone="light">
  <div class="booking">
    <form class="enquiry" data-mailto="${esc(site.emails.bookings)}">
      <h2>Tell us about your event</h2>
      <label>Your name <input name="Name" autocomplete="name" required></label>
      <label>Type of event
        <select name="Event" required><option value="">Choose one</option>${each([...site.events, 'Something else'], (e) => `<option>${esc(e)}</option>`)}</select>
      </label>
      <div class="pair">
        <label>Date <input name="Date" type="date" required></label>
        <label>Start time <input name="Start time" type="time"></label>
      </div>
      <label>Location <input name="Location" placeholder="Venue and city" required></label>
      <label>Anything else we should know? <textarea name="Details" rows="4" placeholder="Number of guests, song requests, budget"></textarea></label>
      <button class="button" type="submit">Write the email</button>
      <p>This opens your email app with the details filled in. You can also write to ${mail(site.emails.bookings)} yourself.</p>
      ${note('Opening an email costs nothing and needs no server. Adam confirmed this approach.')}
    </form>
    <div>
      <h2>What happens next</h2>
      ${steps([
        { text: 'Tell us about your event. We’d love to hear what you’re planning!' },
        { text: 'We’ll check that our singers are free, then write back with what we can do for you and a price quote.' },
        { text: 'We’ll choose the songs and plan the day together. Then we can’t wait to come sing for you!' },
      ])}
      ${note('Rachel (business manager) should confirm these steps. Also worth deciding: usual set length, starting price, travel range, what we need on site.')}
    </div>
  </div>
</section>

<section class="dark rises book-past" data-tone="dark">
  <div>
    <h2>Where we’ve sung</h2>
    <p>Schools, weddings, retirement homes, dinners, holiday events and corporate parties. We have also opened for Ben Folds at the L.A. Palladium.</p>
  </div>
  <div>
    <h2>What we can sing</h2>
    <p>Everything from Billy Joel and Fleetwood Mac to Lorde and Bruno Mars. <a href="/music/#repertoire">See our current repertoire</a>.</p>
  </div>
</section>`,
  };
}
