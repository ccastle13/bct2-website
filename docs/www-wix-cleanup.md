# Retiring the old Wix URLs

Keep the `www` → apex redirect and keep returning `404` for retired pages with
no replacement. No site, Cloudflare, DNS, or Search Console changes are part of
this PR.

## Search Console and live HTTP evidence

The 2026-11-30 weekly SEO audit recorded the following **page impressions** for
`sc-domain:borchardtct.com` from November 1–28, 2026, inclusive. These are the
legacy rows recorded in that audit, not a verified exhaustive export. This run
could not get a fresh authenticated page export or verify the submitted sitemap
list. An unlisted URL does not mean zero impressions.

Public `GET` checks on 2026-11-30 followed each HTTPS `www` URL to its final
response. The first hop was `301` to `https://borchardtct.com` with the same path,
consistent with the checked-in [`bct-site-proxy` behavior][worker]. The public
headers do not identify the deployed Worker version.

| HTTPS `www.borchardtct.com` path | Impressions | First hop | Final apex status |
| --- | ---: | ---: | ---: |
| `/blank-2` | 12 | 301 | 404 |
| `/` | 8 | 301 | 200 |
| `/blank-3` | 4 | 301 | 404 |
| `/contact-8` | 1 | 301 | 404 |
| `/copy-of-3d-model-request` | 1 | 301 | 404 |

The HTTP `/blank-2` sample first upgraded to HTTPS on `www`, then followed the
same `301` → apex `404` path. To reproduce the HTTPS chain with a read-only GET:

```sh
curl -sSL -D - -o /dev/null https://www.borchardtct.com/blank-2
```

To finish checking coverage, export **Performance
→ Search results → Web → Pages** for the dates above, with no query filter.
Review all page rows with impressions for `www` and old Wix paths on either
host. If using the API, query the `page` dimension alone and paginate the
rows Google returns. Check the live response of any additional legacy URL
before proposing a removal or redirect.

## Search Console Removals: paste-ready prefixes

Prefer natural recrawling of the `404`s. If a retired result is still showing
and needs to be hidden quickly, Chris can submit the corresponding entry below
in `sc-domain:borchardtct.com`: **Removals → Temporary Removals → New Request →
Temporarily remove URL → Remove all URLs with this prefix**. Submit one entry
per request and confirm it matches only retired paths on both hosts.

```text
https://www.borchardtct.com/blank-2
https://www.borchardtct.com/blank-3
https://www.borchardtct.com/contact-8
https://www.borchardtct.com/copy-of-3d-model-request
```

**Never submit the `www` root or a sitewide prefix.** Google matches both
`www` and non-`www` and both HTTP and HTTPS, so a root request could hide the
live apex site. Keep the prefixes path-specific; don't broaden them to `/blank-`.
Skip any path with an intended live replacement or a prefix that matches a
valid page. [Temporary removals][removals] last about six months and don't stop
crawling. The `404` is what lets Google retire a URL on recrawl.

## Proposed redirect map

No redirects are added now. Keep the existing `404`s unless a legacy URL serves
a known user need or has useful inbound links. The two form-like slugs are
candidates for a separately reviewed code-only change, not confirmed mappings.

| Legacy path | Disposition |
| --- | --- |
| `/blank-2` | Keep `404`: no verified equivalent. |
| `/blank-3` | Keep `404`: no verified equivalent. |
| `/contact-8` | If confirmed as a still-used contact URL, redirect to `https://borchardtct.com/#start-a-project`. |
| `/copy-of-3d-model-request` | If confirmed as a still-used quote request URL, redirect to `https://borchardtct.com/#start-a-project`. Otherwise keep `404`. |

The destination homepage returned `200` and its HTML contains the
`start-a-project` anchor. Any future redirect should match the exact legacy path,
use a permanent status, preserve the `www` → apex behavior, and be tested from
both hosts before deployment. Don't redirect unrelated old pages to the homepage.

## 2022 Wix sitemap

**Remove the obsolete `www` submission if it is still listed**, after confirming
the exact entry and that the apex sitemap is submitted successfully. Check the
domain property and, if present, the old `www` URL-prefix property. If there is
no Wix submission, do nothing. Keep `https://borchardtct.com/sitemap.xml`.

On 2026-11-30, `https://www.borchardtct.com/sitemap.xml` returned `301` to the
apex sitemap, which returned `200` XML containing only the apex homepage. The
live `robots.txt` points directly to the apex sitemap. This verifies the public
URLs, not the exact sitemap submission, date, or status in Search Console.
Removing a [sitemap report entry][sitemaps] does not deindex its URLs.

[worker]: ../cloudflare/bct-site-proxy/worker.js
[removals]: https://support.google.com/webmasters/answer/9689846
[sitemaps]: https://support.google.com/webmasters/answer/7451001
