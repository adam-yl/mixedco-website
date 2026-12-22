import { esc, each, mail } from '../html.mjs';

export default function contact({ content, note }) {
  const { site } = content;
  return {
    title: 'Contact',
    description: 'Email addresses for Stanford Mixed Company’s officers, and our mailing address.',
    body: `
<section class="wrap page-head">
  <h1>Contact</h1>
  <p class="lead">For events, <a href="/book/">use the booking page</a>. For anything else, write to ${mail(site.emails.general)}.</p>
</section>
<section class="wrap split">
  <div>
    <h2>Officers</h2>
    <dl class="officers">${each(site.officers, (o) => `<div><dt>${esc(o.role)}</dt><dd>${esc(o.name)}${o.email ? `<br>${mail(o.email)}` : ''}</dd></div>`)}</dl>
    ${note('Officers for 2026–27, from Adam. The coordinators and social chair have no email address listed.')}
  </div>
  <div>
    <h2>Mail</h2>
    <address>${site.mail.map(esc).join('<br>')}</address>
  </div>
</section>`,
  };
}
