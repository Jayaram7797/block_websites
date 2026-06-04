# Chrome Web Store Listing — Sai Focus - Productivity Blocker

> Last Updated: 2026-06-04

## Store Listing

**Extension Name** [REQUIRED]
Sai Focus - Productivity Blocker

**Short Description** [REQUIRED]
Stay focused on work and learning. Avoid distracting websites and remind yourself of your commitment to Sathya Sai Baba.

**Detailed Description** [REQUIRED]
Stay committed to your work and learning goals by gently steering your mind away from digital distractions. 

Sai Focus intercepts attempts to visit addictive websites (like Netflix, JioCinema, JioHotstar, and custom URLs) and guides you back to a serene, distraction-free focus workspace. 

Instead of showing a standard blocked error page, Sai Focus helps you align with your higher commitments by displaying peaceful wisdom from Bhagavan Sri Sathya Sai Baba.

Key Features:
- Web Navigation Interception: Prevents loading of blocked sites before the browser downloads bytes or wastes your bandwidth.
- Custom Blocklist Manager: Add, remove, or customize domains and sub-paths to tailor your focus needs.
- Inspirational Wisdom: Displays random encouraging quotes from Sathya Sai Baba to center your mind.
- Mindful Breathing Guide: Includes a built-in circular visualizer to guide you through three deep breaths to reset.
- Commitment & Reflection Log: Prompting card to state what you are focusing on right now, logging your commitment history locally.
- Integrated Focus Timer: A Pomodoro-style countdown timer with a synthesized focus chime to structure your work sessions.
- Incognito Protection Helper: Guides you to enable the extension in incognito windows for full coverage.

Privacy first: All your statistics, custom lists, quotes, and commitment logs are stored strictly on your device using local storage. No tracking, no web analytics, and no external servers.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Intercepts navigation to distracting websites and displays a calming, spiritual focus dashboard.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 2 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | |

### Screenshot Notes
- Screenshot 1: The beautiful, full-screen Focus Board (`focus.html`) displaying the serene lotus background, a quote, the breathing circle, and the Pomodoro timer.
- Screenshot 2: The Options page showing the tabs for managing the blocked websites list and quotes library.
- Screenshot 3: The toolbar popup with active blocking status toggle and daily metrics.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `webNavigation` | permissions | Required to detect when a user initiates navigation to a blocked website so the extension can redirect them to the focus board. |
| `storage` | permissions | Required to save the user's custom blocklist, quotes, settings, stats, and commitment history on-device. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [RECOMMENDED]
Not applicable (No user data collected, processed, or transmitted).

## Distribution

**Visibility**: Public
**Regions**: All regions
**Pricing**: Free

## Developer Info

**Publisher Name** [REQUIRED]
Sai Focus Developer

**Contact Email** [REQUIRED]
contact@saifocus.local

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-06-04 | Initial release with blocklist manager, quotes, breathing guide, and timer. | Draft |

## Review Notes

### Known Issues / Limitations
- Incognito mode blocking requires the user to manually enable "Allow in Incognito" in browser settings. The extension provides a notification and direct link helper to set this up.
