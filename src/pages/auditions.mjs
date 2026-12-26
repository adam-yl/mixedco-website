import { esc, each, picture, button, mail, steps, LOOK } from '../html.mjs';

export default function auditionsPage({ content, note }) {
  const { auditions: a, faq, site } = content;
  const open = a.status === 'open';
  const next = open ? button(a.signupUrl, 'Sign up to audition') : button(site.social.Instagram, 'Follow us on Instagram');
  return {
    title: 'Auditions',
    description: 'How to audition for Stanford Mixed Company: when auditions happen, how to prepare and what to expect.',
    pageClass: 'look',
    head: `${LOOK}
<link rel="stylesheet" href="/auditions.css">`,
    body: `
<section class="photo-hero" data-tone="stage">
  ${picture('love-sucks', [1000, 2000], 'The group singing in a line at Love Sucks, arms on each other’s shoulders, under balloons and paper hearts', true)}
  <div class="photo-hero-text">
    <h1>Auditions</h1>
    ${open
      ? `<p>Auditions for ${esc(a.season)} are open.</p>
    <dl class="when-where"><div><dt>When</dt><dd>${esc(a.dates)}</dd></div><div><dt>Where</dt><dd>${esc(a.location)}</dd></div></dl>`
      : '<p>We hold auditions once a year, at the start of fall quarter. Sign-ups open here during New Student Orientation.</p>'}
    <div class="actions">${next}</div>
  </div>
</section>

<section class="cream rises before-rise" data-tone="light">
  ${note('This page stays up all year. During audition week, one setting adds the dates, the sign-up button and a bar across every page.')}
  <h2>Before your audition</h2>
  ${steps(a.prepare)}
  <h2 class="second">In the room</h2>
  ${steps(a.audition)}
</section>

<section class="dark rises" id="faq" data-tone="dark">
  <div class="questions">
    <div class="questions-side">
      <h2>Questions people ask</h2>
      <img class="fade-up" src="/assets/show-spring.webp" alt="The group in pink and white, laughing together on stage with flowers" loading="lazy">
    </div>
    <div>
      ${each(faq.slice(1), (q) => `<details><summary>${esc(q.question)}</summary>${each(q.answer, (p) => `<p>${esc(p)}</p>`)}</details>`)}
    </div>
  </div>
</section>

<section class="ask" data-tone="red">
  <h2>Come sing with us.</h2>
  <div class="actions">${next}</div>
  <p>Questions? Write to ${mail(site.emails.general)}.</p>
</section>`,
  };
}
