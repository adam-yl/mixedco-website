import { esc, each, photo, button, mail } from '../html.mjs';

export default function auditionsPage({ content, note }) {
  const { auditions: a, faq, site } = content;
  const open = a.status === 'open';
  const steps = (list) => `<ol class="steps">${each(list, (s) => `<li><strong>${esc(s.title)}</strong><p>${esc(s.text)}</p></li>`)}</ol>`;
  return {
    title: 'Auditions',
    description: 'How to audition for Stanford Mixed Company: when auditions happen, how to prepare and what to expect.',
    body: `
<section class="wrap page-head split">
  <div>
    <h1>Audition for Mixed Company</h1>
    ${open
      ? `<p class="lead">Auditions for ${esc(a.season)} are open.</p>
         <dl class="facts"><dt>When</dt><dd>${esc(a.dates)}</dd><dt>Where</dt><dd>${esc(a.location)}</dd></dl>
         ${button(a.signupUrl, 'Sign up to audition')}`
      : `<p class="lead">We hold auditions once a year, at the start of fall quarter. Sign-ups open here during New Student Orientation.</p>
         <p><a href="${esc(site.social.Instagram)}">Follow us on Instagram</a> to hear when they open.</p>`}
  </div>
  ${photo('New members on the night they joined')}
  ${note('This page stays up all year. During audition week, one setting adds the dates, the sign-up button and a bar across every page.')}
</section>

<section class="wrap split">
  <div><h2>Before your audition</h2>${steps(a.prepare)}</div>
  <div><h2>In the room</h2>${steps(a.audition)}</div>
</section>

<section class="wrap faq" id="faq">
  <h2>Questions people ask</h2>
  ${each(faq.slice(1), (q) => `<details><summary>${esc(q.question)}</summary>${each(q.answer, (p) => `<p>${esc(p)}</p>`)}</details>`)}
  <p>Something else? Write to ${mail(site.emails.general)}.</p>
</section>`,
  };
}
