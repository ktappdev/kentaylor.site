# Site Plan: kentaylor.dev

**Goal:** one site that is both your portfolio and your app launcher.

- Nothing is sold here for now. Lyricut is bought on lyricut.com; this site only links to it and promotes it.
- Apps with their own sites get a link out.
- No new subdomains unless it's a web app.

## 1. Site map (planned)

```
kentaylor.dev
 |-- /                    home
 |-- /products            things people can use or buy (links out)
 |-- /projects            work you've done  (new, 404 today)
 |-- /about
 |-- /blog
 `-- /cv                  footer link only

 Nav:    Products . Projects . Blog . About
 Footer: the same, plus CV
```

**Rule:** each thing is listed in exactly one of `/products` or `/projects`.

## 2. Homepage, new order

```
 [ Hero: one line + Products button    ]
 [ Lyricut feature + 2-3 product cards ]
 [ Short about                         ]
 [ 3 latest posts                      ]
 [ Contact                             ]
```

- Reuse `src/components/Promo/LyricutPromo.astro` for the feature.
- The big ProjectGrid leaves the home page and moves to `/projects`.

## 3. Everything has a place

### Pages and home sections

| Item | Verdict | Why |
|---|---|---|
| `/` | Keep, rearrange | New order above |
| `/products` | Add | What people can use or buy |
| `/projects` | Add | 404 today; `src/pages/projects/` is empty |
| `/about` | Keep | |
| `/blog`, posts, tag pages | Keep | No URL changes |
| `/blog/search` | Keep | Nothing links to it; link it from the blog index |
| `/cv` | Keep, move link to footer | Not a product visitor's need |
| 404, RSS, OG images, sitemap | Keep | |
| `/landing/sshthing` | Keep | noindex and out of the sitemap until you say it's ready |
| `/landing/sshthing/privacy` | Keep | Store listings may use it |
| Home: hero | Keep, change | One line + Products button |
| Home: about card | Merge | Shorten; full story stays on `/about` |
| Home: Lyricut promo | Move up | The featured product |
| Home: project grid | Move | To `/projects` |
| Home: latest posts, contact, footer | Keep | |

### Projects (placement is a suggestion)

| Item | Goes to | Note |
|---|---|---|
| Lyricut | `/products`, featured | Links out |
| ReviewIt.gy | `/products` | Links out |
| Scan.gy | `/products` | Links out |
| SecretNotez | `/products` | Links out |
| Domain Echo | `/products` | Links out |
| SSH Thing | `/products`, only if you finish it | Links out |
| Lugetech | `/projects` | Your company |
| Maad Radio | `/projects` | Client work |
| Hitman | `/projects` | Open source |
| termigram, contexting, gitcomm | `/projects` | Hardcoded in `ProjectGrid.tsx` |

### Blog, store, files

| Item | Verdict | Why |
|---|---|---|
| Two Lyricut posts | Keep both | `lyricut-release` is main; the older one already links to it |
| Existing URLs | Keep | Never change one without a redirect |
| `store.kentaylor.dev` | Keep | Do NOT redirect or repoint until nothing uses it (Lyricut checkout, emails, posts) |
| `public/og-image.svg` | Remove | Unused; the site uses the `.jpg` |
| `artifacts/` | Remove | Tracked screenshots |
| `.pi`, `.pi-subagents`, `.picode`, `.thread` | Untrack | Agent folders, noisy in git |
| `.ctx`, `.zcode`, `.contexting_synonyms_cache.json` | Untrack | Tool caches and plans |
| `context.json`, `context.toml` | Untrack | Agent tool output (check you don't use them) |
| `package-lock.json` + `pnpm-lock.yaml` | Keep one | Two lockfiles drift apart |

`/products` should be the list Google reads. The Gumroad store home serves almost
no text to crawlers.

**CV notes:** project lists are hardcoded in `src/pages/cv/index.astro`. It lists
lugescan.com, which is live but not in your projects. The web page now shows city
only, but the downloadable `public/cv/ken-taylor-cv.pdf` still has your street
address and phone number.

## 4. Fix now

| Done | Bug | Where |
|---|---|---|
| [x] | SSH Thing buttons link to the literal text `TBD` | `src/pages/landing/sshthing/index.astro` |
| [x] | Support email link shows literal `{...}` braces | same file |
| [x] | 404 page says `index,follow`, canonical to `/404/` | `src/pages/404.astro` |
| [x] | Home schema prices all 9 projects at "0", paid Lyricut too | `src/lib/structured-data.ts` |
| [x] | Tag pages point `isPartOf` at an `@id` that doesn't exist | `src/lib/structured-data.ts` |
| [x] | "Try it Free" on every card with a link, company and radio too | `src/components/Projects/ProjectCard.tsx` |
| [x] | "FREE to try" banner is not true | `src/components/Projects/ProjectGrid.tsx` |
| [x] | CV web page publishes your street address | `src/pages/cv/index.astro` |
| [ ] | CV PDF still publishes your street address | `public/cv/ken-taylor-cv.pdf` |
| [ ] | `www` redirect is temporary (307) | Vercel settings (yours to change): make it permanent |

Fixed in the working tree, live only after the next deploy.

## 5. SEO and speed

**Before or with `/products`**

- [x] One data source for product name and links
- [x] `CollectionPage` + `ItemList` on `/products`
- [x] No Product/Offer schema for Lyricut here; the offer lives where it is sold
- [x] `/products` and `/projects` linked from nav and listed in the sitemap
- [ ] One identity: "Founder" (`Footer.tsx:30`) vs "Co-founder" (`site.ts:6`).
      The CV job title differs from the site's too
- [ ] Contact email: hello@kentaylor.dev (check it is set up; the CV PDF already uses it)

**Then**

- [ ] Add `seoTitle`: `3d-portfolio`, `local-llms-intel-arc`, `from-internet-cafes-to-vps`
- [ ] Descriptions to 155 characters or less: home (193), CV (178), posts
      `vibe-coding-slur`, `multi-agent-coding-setup`, `lyricut` (180-186),
      plus `from-internet-cafes-to-vps` (161) and `innovation-challenge-2026` (156)
- [ ] Tag titles say "Ai"; make it "AI"
- [ ] The two Lyricut posts say $250,000 and G$250,000. Pick the right currency

**Speed**

- [x] 3D hero is about 240 KB compressed and loads right away: lazy load, pause offscreen
- [x] Hero text is hidden by animation (starts up to 1.2s in, done about 2s): shorten
- [ ] Self-host the font
- [ ] Post cover images are lazy-loaded though they're at the top: load them eagerly
- [x] Move hotlinked project images into the repo

**Nice to have:** `llms.txt`, consistent trailing slashes.

## 6. Later, if we sell here

Not current work. A product sold on this site would get `/products/<name>` with a
Buy button. Payment provider, terms, refunds and support get decided then.

## 7. Phases

### Phase 0: fix bugs
- [x] Code fixes in section 4
- [ ] CV PDF address
- [ ] `www` redirect (Vercel)

**Done when:** no `TBD` or braces live, 404 is noindex, schema and labels are true.

### Phase 1: foundation
- [x] Product data fields
- [x] `/products` and `/projects`
- [x] New nav and footer (today "Projects" points to `/#projects`)
- [x] Rearrange home
- [x] `/products` schema

**Done when:** every item is in exactly one list, and both pages are in the sitemap.

### Phase 2: SEO and speed
- [ ] Rest of section 5

**Done when:** section 5 is ticked and you've checked the pages in a browser.

### Phase 3: cleanup
- [ ] Repo junk and the extra lockfile
- [ ] Store redirect, only if nothing depends on the old address

**Done when:** `git status` stays clean during agent work, and no old link breaks.

## 8. Not checked yet

- The hero size was measured from an earlier build.
- No browser or visual review.
- No Lighthouse or Search Console data.
- How Lyricut billing connects to `store.kentaylor.dev` was not traced.

## 9. Decisions

**Settled**

- The list page is `/products`.
- Nothing is sold here for now. Lyricut is bought on lyricut.com.
- The CV page shows city only.

**Still open**

| # | Question | My suggestion |
|---|---|---|
| a | Is SSH Thing ready to show? | Until you say so, its landing page stays noindex |
| b | Happy with the `/products` vs `/projects` split? | Yes, as in section 3 |
| c | Replace the CV PDF with one without the street address? | Yes |

**Next step:** say **"start phase 1"**.
