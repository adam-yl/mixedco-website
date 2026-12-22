import { button } from '../html.mjs';

export default () => ({
  title: 'Page not found',
  description: 'This page does not exist.',
  body: `<section class="wrap page-head"><h1>We can’t find that page</h1><p class="lead">It may have moved when we rebuilt the site.</p>${button('/', 'Go to the home page')}</section>`,
});
