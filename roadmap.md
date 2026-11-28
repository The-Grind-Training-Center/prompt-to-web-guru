# Landing page upgrade
## Team-name collection
- [x] Add shared required/optional Team name field and validate with isolated tests and read-only browser checks, without submissions
- [ ] Backstop team-name persistence is blocked: its separate lead table has no details column, and database changes are prohibited
## Lead alert backup
- [x] Enable scheduler extensions and mark existing leads already alerted
- [x] Release failed direct alerts and add a conditional-claim backup with dry mode
- [x] Schedule ten-minute shadow checks and verify with mocks plus one dry call only
## Page information, callback and first visit
- [x] Add route metadata, sitemap, location data and homepage accessibility text
- [x] Apply requested wording corrections and add homepage callback form
- [x] Add immutable first-touch capture and nullable lead field, preserving notification and tracking
- [x] Verify metadata, layout and isolated tracking tests without submissions or publishing
## Lead arrival attribution
- [x] Capture persistent campaign details and session entry safely, and share them across both lead handlers
- [x] Add nullable referrer and landing page fields without data changes
- [x] Keep Telegram compact with source fallback and no plan answer; verify using isolated tests and navigation only
## Google Ads tracking
- [x] Add no-banner regional blocking, async tag and 90-day click ID storage without contact sharing
- [x] Add nullable click ID columns and wire successful lead conversion calls without changing Meta or notification logic
- [x] Update privacy disclosure and verify through code and isolated tests only, no submissions or publishing
## Gallery photos and lightbox
- [x] Add the five supplied turf field and cage photos to gallery, facilities and homepage strip
- [x] Make gallery photos open a full screen lightbox with next, previous and close
- [x] Add seven supplied pitching tunnel photos to the Pitching Tunnel dropdown
- [x] Add three supplied Rapsodo photos to the Rapsodo dropdown
- [x] Add ten supplied batting cage photos to the Batting Cages dropdown
- [x] Add a Schedule Online button to every gallery facility card linking to the booking tool
- [x] Lower the brightness of the three brightened batting cage photos after owner feedback
- [x] Tighten the gallery card dropdown into a one-row scrollable photo strip with arrows and a swipe hint
- [x] Enlarge the drawer photos into a full row width band and drop two duplicate turf base photos from the Indoor Turf Field dropdown
- [x] Remove the girls-standing-on-field photo from the Indoor Turf Field dropdown and add seven supplied field photos

## Field and cage pricing update
- [x] Remove field and cage old-price wording across source, preserving High Access and unrelated offers
- [x] Rebuild Rentals around field credits and set days, with unchanged lead handling
- [x] Keep banner field credits independent of membership expiry
- [x] Test numeric prices and expiry; capture changed pages and check Rentals at 375x667 and 390x844 without submissions, writes or publishing

## Main-site fall deals
- [x] Add fixed deals banner with Chicago-date countdown and responsive navigation spacing
- [x] Update membership promotion and facility rental card only
- [x] Verify mobile/desktop layout, expiry boundaries and booking links without submissions or database writes

- [x] Shared offer bar and optional form fine print
- [x] Birthday party rebuild with supplied photos and mobile CTA
- [x] Backstop visual and copy updates, preserving lead logic
- [x] Halloween camp page and route with Chicago expiry
- [x] Read-only desktop/mobile checks, no submissions or deployment

## Backstop ad-page family rebuild
- [x] Shared birthday styles and review cards, supplied Backstop photos
- [x] Backstop card stack and CTA with unchanged lead logic
- [x] Read-only 390×844 and desktop layout checks

## Chris paid-ads page
- [x] Standalone page and route with supplied Team USA photo and existing ad-family styling
- [x] Shared booking form, coach and camp cards, and camp expiry
- [x] Mobile and desktop CTA checks and future-date check without submissions, writes or deployment

## Halloween and Chris dated offers
- [x] Rebuild Halloween with supplied photo and Chris ad-family template
- [x] Add Chicago-date Halloween discount and Chris Rapsodo offers
- [x] Verify layouts, expiry and CTA behavior without submissions, writes or deployment

## Membership paid-ads page
- [x] Add standalone membership page, supplied hero asset and route
- [x] Verify mobile layout, CTA and Chicago offer expiry without submissions, writes or deployment

## Form-first landing pages
- [x] Rebuild rentals, soccer field and cages as short form-first pages with unchanged lead logic
- [x] Center the form card between the headline and the bottom review strip on all three pages
- [x] Verify centering, strip pinning and photo loading at phone and desktop sizes without submissions or publishing

## Camps and calendar updates
- [x] Add Win the First Step clinic to the calendar every Sunday 2:30-4:00 PM from Dec 13 through 2027
- [x] Remove Pro Defense Lab from the calendar
