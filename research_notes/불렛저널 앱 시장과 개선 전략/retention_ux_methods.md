# Retention & UX Improvement Methods for Journaling / Habit / Mood Tracker Apps (2025-2026)

Context: small offline-first Expo SDK 58 bullet journal app (daily log with bullet cycle, 1 photo/day, habits + streaks, 5-level mood, monthly review, stats, JSON/Drive backup). Missing: reminders, widgets, app lock, onboarding, tests.

## Q1. Retention benchmarks (D1/D7/D30) and tactics that measurably lift them

### Takeaway
Typical D1/D7/D30 for productivity and health & fitness apps is roughly 25-33% / 10-24% / 5-10%. The figures vary a lot by source. Finch, a self-care pet app, is reported far above this at D1/D7 of about 54%/37%. The best evidence for a measured lift is Duolingo's own data: notification optimization, streak mechanics and widgets each produced small but real gains. Most other "push = +190% retention" figures are correlational vendor claims.

### Cited Findings
**Benchmarks (secondary compilations, often citing AppsFlyer 2025; I could not verify the primary report):**
- Productivity median is about D1 30% / D7 15% / D30 8%. Strong performers reach D1 40-50% and D30 12-18%. — [UXCam benchmarks](https://uxcam.com/blog/mobile-app-retention-benchmarks/)
- Productivity is about D1 32.86% / D7 24.23% / D30 9.63% (a different table). — [GetStream 2026 retention guide](https://getstream.io/blog/user-retention/)
- Health & Fitness median is about D1 25% / D7 10% / D30 5%. Strong performers reach D1 35-45%, D7 15-22% and D30 8-12%. Fitness is seasonal, so compare cohorts within the same quarter. — [UXCam](https://uxcam.com/blog/mobile-app-retention-benchmarks/)
- The all-category average is about D1 25% / D7 12% / D30 6%. — [UXCam / AppsFlyer-based summary](https://uxcam.com/blog/mobile-app-retention-benchmarks/); see also [Adjust: what makes a good retention rate](https://www.adjust.com/blog/what-makes-a-good-retention-rate/)
- Conflicting figure: Userpilot lists D30 on iOS as 2.7% for Utilities & Productivity and 3.9% for Health & Fitness. — [Userpilot](https://userpilot.com/blog/mobile-app-retention/)
- Finch's D1/D7 is estimated at 54%/37% from Sensor Tower data, against 51%/35% for Duolingo. The source is about 10M MAU, dated Mar 31 (year likely 2025/2026). — [Deconstructor of Fun](https://www.deconstructoroffun.com/blog/x0hd2ssr80y5n7gv0w967pg7hwd7tl). Monterail separately cites about 60% D1 for Finch, so third-party estimates disagree. — [Monterail](https://www.monterail.com/blog/how-to-make-your-app-attract-users-every-day)

**Tactics with measured lifts (mostly Duolingo, self-reported, relative changes):**
- Reminder notifications: a bandit algorithm that picks which reminder text to send gave +0.5% DAU and +2% new-user retention over a strong baseline. It works by avoiding repeating the same message, which loses effect over time. (2020, older but primary.) — [Yancey & Settles, KDD 2020](https://research.duolingo.com/papers/yancey.kdd20.pdf); [Duolingo blog](https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/)
- Streak extension animation, including milestone-day animations, raised the share of new learners still active at day 7 by +1.7%. Learners who reach a 7-day streak are 3.6x more likely to finish their course. Allowing up to 2 equipped Streak Freezes gave +0.38% daily active learners. (Jan 2022.) — [Duolingo blog: How the streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- Streak Wager: significant gains in D1, D7 and D14 retention, with D7 up 14%. Separating the daily goal from the streak gave +3.3% D14 retention. — [Duolingo Making blog](https://making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals); [Duolingo: improving the streak](https://blog.duolingo.com/improving-the-streak)
- Home-screen widget (iOS, launched July 2022): "half of the learners with the widget installed have a streak of at least 6 months". Widget users had better retention "even after accounting for" self-selection, but no number was given. Learner feedback called it "just as effective as Duo's iconic push notifications". (Aug 29, 2023.) — [Duolingo widget blog](https://blog.duolingo.com/widget-feature)
- The widely repeated "+60% commitment from Duolingo's widget" is cited second-hand (Orizon blog via Smashing). I could not find a primary source, so treat it as unverified. — [Smashing Magazine, Feb 2026](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/)
- A red badge test raised Duolingo DAU by 6% (cited via a First Round Review interview). — [Smashing Magazine](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/); [First Round Review](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker)
- Push opt-in in 2025 is about 61% for Apple users and 67% for Android (Batch data via Mastercard). Pushwoosh reports a 23-92% range. — [Mastercard/Dynamic Yield](https://www.mastercard.com/us/en/business/consumer-acquisition-and-engagement/personalization/dynamic-yield/learning-paths/cro-growth-marketing/push-notifications-strategy.html); [Pushwoosh](https://www.pushwoosh.com/blog/increase-push-notifications-opt-in/)
- Push "+190% 90-day retention" (Airship) and Kahuna's 27.6% vs 10.1% 90-day retention are correlational. Opted-in users self-select, and Kahuna's data is old. — [Airbridge](https://www.airbridge.io/en/blog/push-notification-strategy-for-subscription-apps); [MarTech](https://martech.org/mobile-app-push-notifications-drive-90-day-retention-rates-by-as-much-as-180)
- Finch's widget is credited as a retention driver. It shows a pet that keeps "living", a single daily progress bar, timed "adventure" appointments and morning/evening micro-events. The design is "anti-nag": widgets complement push rather than replace it. — [Deconstructor of Fun](https://www.deconstructoroffun.com/blog/x0hd2ssr80y5n7gv0w967pg7hwd7tl)
- The Fogg model B=MAP (Motivation, Ability, Prompt) is cited as the frame. Fitness apps reportedly see higher engagement with 7-8 AM notifications (CleverTap). — [Smashing Magazine](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/)

### Inferences
- For an offline app with no server, the highest-leverage, lowest-cost lifts are likely these three:
  - a local daily reminder at a user-chosen time, with a few rotating message texts (a cheap version of Duolingo's lesson not to repeat the same text);
  - a home-screen widget showing today's mood, habit check-offs or streak;
  - milestone celebrations at 7, 30 and 100 days.
- Duolingo's percentage lifts come at massive scale. A solo app should expect directional, not identical, effects, and cannot A/B test meaningfully without analytics.
- Without any analytics, the developer cannot measure D1/D7/D30. A privacy-respecting option is local-only counters, for example "days active" shown to the user in stats.

### Gaps
- No primary AppsFlyer/Adjust 2025 category tables were retrieved. The figures above are aggregator compilations that conflict.
- No journaling-specific retention benchmark was found (Day One, Daylio and others don't publish one).
- No measured evidence was found for the effect of onboarding or year-in-review/recap features on journaling app retention. Spotify Wrapped-style evidence was not researched.

## Q2. Streak design pitfalls and humane alternatives (Finch, Duolingo)

### Takeaway
Streaks work through loss aversion, which helps on low-motivation days but can cause anxiety, compulsion and abandonment after a break. Humane designs keep the required action tiny, build in grace (freezes, late windows, decay instead of reset), frame breaks around what was achieved, and let users opt out.

### Cited Findings
- Motivation changes with streak length. Going from day 2 to 3 is +50%, while 200 to 201 is +0.5%, so long streaks run on avoiding loss. Breaking a streak is demotivating, which is why freezes ("slack" in goal pursuit, citing UPenn/UCLA research) help people persist. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- The Weekend Amulet exists because learners who binge were more likely to abandon. — [Duolingo Making blog](https://making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- Pitfalls named by Smashing:
  - streak anxiety and self-worth tied to the metric ("I am nothing without my streak");
  - compulsion replacing the original goal;
  - hard resets erasing months of effort and triggering abandonment;
  - notification fatigue;
  - unfair timezone handling.
  (Feb 2026.) — [Smashing Magazine](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/)
- Humane alternatives from the same source:
  - make the daily action tiny;
  - grace periods (freeze, a 2-3 hour late window, decay instead of reset);
  - flexible completion time;
  - positive messages when a streak breaks;
  - store the local IANA timezone and define the "day" locally;
  - editable reminder settings and opt-out.
  — [Smashing Magazine](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/)
- Finch: "your streak is counted each day you open the Finch app – just checking in is enough". This is a very low bar. — [Finch Help Center](https://help.finchcare.com/hc/en-us/articles/37780736136205-Understanding-Streaks)
- Mobbin's study of 859 streak designs argues that streaks are built on fear of loss and that missing a day barely affects habit formation. Finch replaces the counter with raising a pet. This is an opinion/analysis piece, not peer-reviewed. — [Mobbin](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs)
- Counter-view: gamifying mental health is criticized because stopping logging is not "failing at self-care". An indie developer removed the streak counter from their habit app. Both are anecdotal. — [DEV.to essay](https://dev.to/mishravi2270/why-i-dont-gamify-mental-health-394o); [Indie Hackers](https://www.indiehackers.com/post/im-removing-the-streak-counter-from-my-habit-app-here-s-why-7d2a6179dd)
- HCI: people stop self-tracking because it's "a hassle" (20 of 193), they feel "lazy" (16) or they "lose interest" (6). Many stop after reaching their goal. Half of lapsed Fitbit users felt guilty, while others felt relief. "Self-tracking apps tend to assume everyone will track forever." (2016-2017, older but foundational.) — [Epstein et al., Beyond Abandonment (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074/); [UW News 2016](https://www.washington.edu/news/2016/09/08/life-after-fitbit-appealing-to-those-who-feel-guilty-vs-free/)

### Inferences
- For this app's habit streaks:
  - Add an automatic "rest day" or freeze allowance, for example 1 per week or habits with N-times-per-week targets.
  - Show "best streak" and "total completions this month" alongside the current streak, so a break doesn't erase the visible sense of progress.
  - Use gentle copy in Korean (for example "다시 시작해요" rather than "스트릭이 끊겼습니다").
- For the journal and mood features, avoid a streak altogether. Use "days written this month" or a filled calendar, which fits the paper-diary theme.
- Design for lapsing: a "welcome back" state with no guilt, and a one-tap way to log only today's mood when returning after a gap.

### Gaps
- No published Finch A/B data was found on its non-punitive design.
- No measured evidence was found comparing streak versus no-streak retention in journaling apps specifically.

## Q3. Journaling-specific UX: low friction, quick capture, prompts, Bullet Journal method

### Takeaway
The cost of collecting data is the main reason people abandon self-tracking, so entry must be near zero-friction. The official Bullet Journal method's structures (Index, Future Log, Monthly Log, Migration with deliberate friction) map naturally onto features this app partly has: the `>` bullet exists, but there is no future or monthly log. Prompt packs and templates are standard in leading journaling apps. Their retention effect is unpublished.

### Cited Findings
- Bullet Journal migration (official): about every month, review open tasks. Mark completed ones X, strike irrelevant ones, and mark still-needed ones `>` and move them to the new Monthly Log or a Collection. Scheduled items move from the Future Log into the Monthly Log when their month arrives. Rewriting is intentionally effortful: "If an item isn't worth rewriting, it probably isn't important." — [bulletjournal.com FAQ: Migration](https://bulletjournal.com/blogs/faq/migration); [bulletjournal.com Monthly Log](https://bulletjournal.com/blogs/faq/monthly-log); [Yearly migration](https://bulletjournal.com/blogs/bulletjournalist/yearly-migration)
- The Index is a front map of page titles and collections (titles only). The Future Log holds items beyond the current month, covering 6-12 months. The Monthly Log is a calendar page plus a facing task list. These come from secondary summaries of Carroll's book. — [Wikipedia: Bullet journal](https://www.wikipedia.org/wiki/Ryder_Carroll); [Shortform summary](https://www.shortform.com/blog/the-bullet-journal-method/); [AARP](https://www.aarp.org/home-living/bullet-journal/)
- Tracking cost is the main abandonment driver ("hassle"). — [Epstein et al. (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074/)
- Day One offers themed Prompt Packs (gratitude, reflection, mindfulness and others), a daily prompt that rotates every 24h, and Templates for users who log the same structure each day. These are vendor descriptions with no metrics. — [Day One Prompt Packs](https://dayoneapp.com/features/prompt-packs/); [Day One blog](https://dayoneapp.com/blog/introducing-prompt-packs/)
- Apps such as Glimmer and Clearful market "no blank page" prompted or chat flows. This is marketing only. — [Clearful App Store](https://apps.apple.com/us/app/id1513257639?l=en-us)
- Keep the daily action tiny, so it is doable on bad days. — [Smashing Magazine](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/)

### Inferences
- Feature candidates that fit the method and are solo-feasible:
  1. **Monthly migration review.** At month start, a screen lists last month's open `•` tasks. Each gets a one-tap choice: migrate to this month, schedule for a later month (Future Log), or drop. The deliberate per-item decision is faithful to Carroll.
  2. **Future Log.** Tasks with a target month and no exact date surface automatically in that month.
  3. **Collections and Index.** Custom lists such as books or ideas. The existing search partly covers the Index's role.
  4. **Quick capture.** Open straight to today with the keyboard focused. A widget or notification action could deep-link to "add item".
  5. **Optional daily reflection prompt.** Rotating Korean prompts shown as placeholder text, never mandatory.
- The current `>` migrate-to-tomorrow is a daily rather than monthly migration. Offering both is a differentiator against generic to-do apps.

### Gaps
- No independent study was found quantifying how prompts or templates affect journaling retention.
- No authoritative source was retrieved for the rapid-logging signifier spec (the bulletjournal.com rapid-logging FAQ was not fetched).

## Q4. Widgets and notifications in Expo / React Native (2025-2026 feasibility)

### Takeaway
Both are feasible for a solo developer on Expo SDK 58 with a development build (not Expo Go for widgets). Local reminders via `expo-notifications` need no server. `expo-widgets` (first-party, alpha in SDK 55, stable since SDK 56) supports iOS home and Lock Screen widgets and, in SDK 58, opt-in Android widgets authored in JS with Expo UI. `react-native-android-widget` remains an Android alternative.

### Cited Findings
**Notifications (expo-notifications, SDK 58 docs):**
- Local trigger types:
  - `TIME_INTERVAL`, `DATE`, `DAILY` (hour/minute) and `MONTHLY` work on both platforms;
  - `CALENDAR` is iOS-only;
  - `WEEKLY` and `YEARLY` are documented as Android-only, with iOS using a Calendar trigger instead.
  — [Expo Notifications SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/)
- Android 8+ requires a notification channel. On Android 13+ the permission prompt does not appear until a channel exists, so call `setNotificationChannelAsync` before requesting permission. — [Expo Notifications SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/)
- Exact-time delivery on Android 12+ needs `SCHEDULE_EXACT_ALARM`, which Android 14+ denies by default. Without it, delivery is approximate ("bestEffort"), which is fine for journaling reminders. `RECEIVE_BOOT_COMPLETED` is auto-added so schedules survive a reboot. `USE_EXACT_ALARM` is Play-restricted to alarm and calendar apps. — [Expo Notifications SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/)
- Local notifications still work in Expo Go. Remote push does not on Android since SDK 53. A `setNotificationHandler` is required for foreground display. — [Expo Notifications SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/notifications/)

**Widgets:**
- `expo-widgets` (SDK 58):
  - Platforms: iOS, plus Android when opted in with `enableAndroid` (requires `android.package`).
  - Not available in Expo Go; needs a dev build and an App Group (`groupIdentifier`, defaulting to `group.<bundleId>`).
  - Authoring: components use the `'widget'` directive with `@expo/ui/swift-ui` (iOS) or `@expo/ui/jetpack-compose` (Android), and are created with `createWidget`.
  - Updating from JS: `updateSnapshot` (both platforms), `updateTimeline` (iOS), `reload`.
  - Interactive buttons work on iOS 17+ without the app running.
  — [Expo Widgets SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)
- Lock Screen: iOS `accessoryCircular`, `accessoryRectangular` and `accessoryInline` families are supported via `ios.supportedFamilies`. No Android lock screen equivalent is listed. — [Expo Widgets SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)
- Limitations:
  - Widget code runs in an isolated runtime: no hooks, state, context, async work, imports or outer-scope values.
  - iOS 17+ needs `containerBackground`.
  - Android supports only a subset of Compose and has no timelines.
  - Images must be written to `widgetsDirectory`.
  — [Expo Widgets SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)
- Expo blog (June 18, 2026): expo-widgets was promoted to stable in SDK 56 from the SDK 55 alpha. Continuous Native Generation handles the widget extension target and App Group. Configurable widgets were added. — [Expo blog: Home screen widgets and Live Activities](https://expo.dev/blog/home-screen-widgets-and-live-activities-in-expo) (date from search snippet, not verified on page)
- `react-native-android-widget` renders RN views to an image shown in the Android widget. It ships an Expo config plugin (`widgets`, `fonts` options). — [react-native-android-widget docs](https://docsearch.algolia.com/mcp/docs/repo/saleksovski/react-native-android-widget); [DEV.to: Android widgets in Expo](https://dev.to/tigawanna/building-android-widgets-in-expo-with-custom-native-modules-2mdo)
- Older community option for iOS: `react-native-widget-extension` and EvanBacon's `expo-apple-targets` (which needs SwiftUI). — [react-native-widget-extension](https://github.com/bndkt/react-native-widget-extension); [expo-apple-targets widgets guide](https://www.mintlify.com/EvanBacon/expo-apple-targets/guides/widgets)

### Inferences
- The app currently stores data in AsyncStorage, which a widget extension cannot read directly. On each save, push a small snapshot to the widget (today's mood, habit done/total, streak) via `updateSnapshot`.
- The project builds Android APKs via EAS, so Android widgets (`expo-widgets` with `enableAndroid`, or `react-native-android-widget`) are the most relevant first target.
- MVP reminder spec:
  - one `DAILY` trigger at a user-chosen time (default evening);
  - 5-10 rotating Korean message texts, rescheduled on app open;
  - skip or cancel if today is already logged;
  - an optional second "habit check" reminder;
  - request permission only after the user turns reminders on in settings, which is likely to improve the opt-in rate.
- Per CLAUDE.md, new dependencies (`expo-notifications`, `expo-widgets`) need user confirmation and `npx expo install`.

### Gaps
- No public data quantifies widget adoption rates for small apps.
- The stability status on the SDK 58 widgets page itself wasn't stated. Android widget support maturity in expo-widgets is unclear (it requires opt-in and covers only a subset of Compose).
- The current README and options of `react-native-android-widget` were not verified.

## Q5. Accessibility best practices (font scaling, screen reader, mood colors, colorblind safety)

### Takeaway
The key rules are: never convey mood or habit state by color alone (WCAG 1.4.1), meet 3:1 non-text and 4.5:1 text contrast, and label every icon or sticker for screen readers. The app's warm-beige palette and colored mood stickers need checking, especially secondary text `#7A756D` on `#FAF8F5`, and the sage/terracotta accents.

### Cited Findings
- WCAG 1.4.1 (Use of Color): the screen must still make sense with color removed. Using color to denote the role of items is problematic for users who can't perceive it. — [Deque: Use of Color in Mobile](https://www.deque.com/blog/use-of-color/); [BOIA](https://www.boia.org/blog/accessibility-tips-using-accessible-colors-in-mobile-apps)
- WCAG 1.4.11 (Non-text Contrast): icons, charts and UI component boundaries need 3:1 against adjacent colors. — [Visa mobile accessibility VIS-1](https://design.visa.com/global-accessibility-requirements/mobile/visual/)
- WCAG 1.4.3: text needs 4.5:1, or 3:1 for large text (18pt or 14pt bold). — [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Daylio self-reports support for "Differentiate Without Color Alone", VoiceOver and sufficient contrast. Its year-in-color mood view is a potential color-only risk. These are self-reports with no audit. — [Daylio App Store](https://apps.apple.com/us/app/daylio-journal-mood-tracker/id1194023242)
- Pair mood color with an icon and a text label rather than using color alone (community critique of a color-only mood UI). — [Homey community thread](https://community.homey.app/t/accessibility-and-usability-issues-with-mood-implementation/147502)

### Inferences
- The mood calendar and heatmap should show the character sticker or emoji, or a pattern or number, in addition to color. Each cell needs an `accessibilityLabel` such as "12월 3일, 기분 좋음".
- Habit grid cells need `accessibilityRole="checkbox"` with an `accessibilityState={{ checked }}`.
- Bullet symbols (•, X, >, *, -) need spoken labels ("할 일", "완료", "미룸", "중요", "메모"). A screen reader otherwise reads them as punctuation or skips them.
- Support Dynamic Type and font scale: avoid fixed-height text containers, and cap only where a layout would truly break (`maxFontSizeMultiplier`, unverified here).
- Check the 5 mood colors for distinguishability under deuteranopia and protanopia. The sage green and terracotta pair can collapse for red-green colorblind users, so differentiate them by lightness.

### Gaps
- React Native's official accessibility and font-scaling docs (`allowFontScaling`, `maxFontSizeMultiplier`) were not fetched in this pass.
- No specific colorblind-safe 5-step mood palette research was found.
- Contrast ratios for the app's palette were not computed.

## Q6. Privacy features users expect (app lock, encryption, local-only)

### Takeaway
For a private diary, a biometric or passcode app lock is a standard expectation and easy to add with `expo-local-authentication`. Note that this library only gates the UI, and does not encrypt data. Local-only storage is a selling point if communicated clearly. True at-rest encryption would need additional work.

### Cited Findings
- `expo-local-authentication`:
  - Installed with `npx expo install`; has a config plugin (Face ID usage string `NSFaceIDUsageDescription`); auto-adds Android `USE_BIOMETRIC`/`USE_FINGERPRINT`.
  - API: `hasHardwareAsync()` and `authenticateAsync(options)`; Android-only `biometricsSecurityLevel` ('weak' / 'strong' = Class 3).
  - Face ID cannot be tested in Expo Go and needs a dev build.
  — [Expo LocalAuthentication docs](https://docs.expo.dev/versions/latest/sdk/local-authentication/)
- The library only performs a local check and does not register credentials or authenticate with a server. This is fine for gating UI. — [Clerk guide (third-party)](https://clerk.com/docs/guides/development/local-credentials.md)
- Daylio's App Store positioning emphasizes privacy and on-device data alongside accessibility, which shows these are marketed expectations in the category. — [Daylio App Store](https://apps.apple.com/us/app/daylio-journal-mood-tracker/id1194023242)

### Inferences
- MVP app lock:
  - settings toggle;
  - on cold start and after returning from background (for example, after more than 1 minute away), show a lock screen and call `authenticateAsync` with device-passcode fallback;
  - optionally blur or obscure the app-switcher snapshot.
- AsyncStorage is unencrypted plain text. Options for real encryption are `expo-secure-store` for a key plus encrypting the JSON payload, or encrypting exported backup files with a user password. JSON/Drive backups currently leave the device, so encrypting backups is likely the more meaningful privacy upgrade.
- Interaction to handle: a widget showing mood or tasks on the Lock Screen exposes private data. Offer a "privacy mode" widget that shows only counts.

### Gaps
- No 2025-2026 survey data was found quantifying how many journaling users demand app lock or encryption.
- The `expo-secure-store` and `expo-crypto` encryption approaches were not researched in this pass.
- No source was found on the App Store or Play review stance on local-only health/mood data (for example, the Play Data safety form).
