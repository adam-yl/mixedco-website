# Moving mixedco.com

Account details and domain notes are kept privately by the group's officers, not in this public repo.

**Take care with email:** the `@mixedco.com` addresses work through the domain's MX records. Moving DNS without copying them stops the group's email.

## Order of work

1. Confirm the domain is renewed, with auto-renew on, in an account tied to a group email address.
2. Export the original photos from Weebly and compare the text with `content/`.
3. Create the Cloudflare account with a group email address. Connect the GitHub repo and check the site on its temporary address.
4. List every existing DNS record. Add the domain to Cloudflare and confirm that all records came across, the MX records above all.
5. Change the name servers. Test the site, then send and receive a message at `bookings@mixedco.com`.
6. Cancel Weebly only after the new site and email have worked for a couple of weeks.
7. Optional: transfer the registration to Cloudflare, which sells renewals at cost.
