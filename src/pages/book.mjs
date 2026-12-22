import { esc, each, photo, mail } from '../html.mjs';

export default function book({ content, note }) {
  const { site } = content;
  return {
    title: 'Book us',
    description: 'Hire Stanford Mixed Company for weddings, corporate parties, holiday events, dinners and schools in the Bay Area. Ask for a quote.',
    body: `
<section class="wrap page-head">
  <h1>Book Mixed Company</h1>
  <p class="lead">Live a cappella for your event, on the Stanford campus or anywhere in the Bay Area.</p>
</section>

<section class="wrap split book">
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
    <p class="small">This opens your email app with the details filled in. You can also write to ${mail(site.emails.bookings)} yourself.</p>
    ${note('Opening an email costs nothing and needs no server. If you would rather have a form that sends by itself, that can be added when we set up Cloudflare.')}
  </form>
  <div>
    ${photo('Group performing at a client’s event')}
    <h2>What happens next</h2>
    <ol class="steps">
      <li>You send us the details.</li>
      <li>We check that our singers are free and reply with what we can offer and a price quote.</li>
      <li>We agree on the songs and the schedule, then come and sing.</li>
    </ol>
    ${note('Rachel (business manager) should confirm these steps. Also worth deciding: usual set length, starting price, travel range, what we need on site.')}
  </div>
</section>

<section class="wrap split">
  <div>
    <h2>Where we’ve sung</h2>
    <p>Schools, weddings, retirement homes, dinners, holiday events and corporate parties. We have also opened for Ben Folds at the L.A. Palladium.</p>
  </div>
  <div>
    <h2>What we can sing</h2>
    <p>Everything from Billy Joel and Fleetwood Mac to Lorde and Bruno Mars. <a href="/music/#repertoire">See the current song list</a>.</p>
  </div>
</section>`,
  };
}
