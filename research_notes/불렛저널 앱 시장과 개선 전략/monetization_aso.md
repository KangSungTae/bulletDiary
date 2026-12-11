# Monetization, ASO and Positioning for an Offline-First Korean Bullet Journal App (2025-2026)

Research date: 2026-12-11. About 16 search/fetch calls. Most sources are vendor blogs (RevenueCat, AppTweak, Appodeal, Playio) or official docs (Google, Expo). Korean-specific numbers were hard to find and are flagged.

## 1. Revenue benchmarks: AdMob eCPM (Korea vs global) and subscription conversion/pricing

### Takeaway
South Korea is a top-3 eCPM market for **rewarded and interstitial** ads (roughly $10-22 rewarded/interstitial in 2024-2025 game-heavy benchmarks), but **banner eCPMs are usually under about $1 everywhere**. A banner-only diary app with few DAU will earn very little. Subscriptions in Health & Fitness convert about 2.9% of downloads to paid (median) with about 38% trial-to-paid. The Asia-Pacific region, which includes Korea, converts lower: 2.4% download-to-paid and 31.9% trial-to-paid.

### Cited Findings
**AdMob / ad eCPM**
- Rewarded video, South Korea: about $20.94 on iOS (3rd globally) and about $22.01 on Android (2nd globally). These are mobile *game* benchmarks for 2026. — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Interstitial, South Korea: about $17.80 on iOS (3rd). Not in the Android top 3. — [Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026)
- Appodeal Q4 2024 (older data): South Korea interstitial is 3rd on Android at about $11.23 and 3rd on iOS at about $10.04. Banner eCPMs are generally under $1 on both platforms. — [MAF summary of Appodeal](https://maf.ad/en/blog/mobile-ads-ecpm/); [Appodeal report](https://appodeal.com/the-mobile-ecpm-report-updated-q4-2024-view)
- Q1 2024 (older): South Korea rewarded is about $29 on iOS. — [Adnimation](https://www.adnimation.com/?p=14962)
- Banner eCPM is typically about $0.10-$1.50, with low UX burden and low revenue. Meaningful ad revenue needs a large base of steady daily users, which small indie apps often lack. — [anything.com solo builders](https://www.anything.com/blog/app-monetization-models-compared-solo-builders); [Appalize](https://www.appalize.com/blog/monetization/in-app-advertising-vs-subscriptions-which-earns-more)
- Google's own example (illustrative, not real data): rewarded video $12.5 eCPM vs banner $4.29. — [Unity KR eCPM blog](https://unity.com/kr/blog/what-is-ecpm)
- A Korean developer Q&A on Inflearn complains of "good retention but very low eCPM". This is anecdotal. — [Inflearn](https://www.inflearn.com/en/community/questions/1756694/%EB%A6%AC%ED%85%90%EC%85%98%EC%9D%80-%EC%A2%8B%EC%9D%80%EB%8D%B0-%EB%84%88%EB%AC%B4-%EB%82%AE%EC%9D%80-ecpm)
- AdMob's own per-country eCPM is available in the AdMob report under the Country dimension. This is the authoritative source once the app is live. — [AdMob Help](https://support.google.com/admob/answer/6367044)

**Subscriptions (RevenueCat State of Subscription Apps 2026)**
- Download-to-paid (D35) median: Health & Fitness 2.9% (top quartile above 6.2%), Business 2.6%, Gaming 1.0%. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Download-to-trial (D30) median: Business 9.1%, Health & Fitness 6.9%. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Trial-to-paid median: Health & Fitness 37.7% (top quartile above 51.4%). — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- 2025 edition (older): Health & Fitness trial-to-paid median 39.9%, top 10% at 68.3%. Trials of 17-32 days converted at 45.7% vs 26.8% for trials of 4 days or less. — [Athletech News](https://athletechnews.com/?p=124212); [Rocketship summary](https://www.rocketshiphq.com/revenuecat-state-of-subscription-apps-2025-summary/)
- 2026: short trials (4 days or less) rose to 46.5% of all trials, while 17-32-day trials fell to 5.0%, even though longer trials convert better. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Asia-Pacific (JP, KR, AU, NZ; Korea not reported separately): D14 revenue per install $0.28, download-to-trial 5.7%, download-to-paid 2.4%, trial-to-paid 31.9%. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Global median prices: weekly about $5-5.90, monthly about $7-8 (most common price $10), yearly about $31.60-34.80 (most common $30). By region, the monthly median ranges $3.75-$9.99 and the yearly median $18.32-$39.99. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Year-1 retention medians: yearly 28%, monthly 8%, weekly 1.2%. Active renewal rates: yearly 83.4%, monthly 39.2%. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Productivity facts, all from [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/):
  - It has the highest refund rate (4.7%) and the lowest annual first-renewal rate (23%).
  - "Cost-related" churn is 44%, the highest of any category.
  - Internal conflict: one section says 77% of sales are yearly, while the [productivity page](https://www.revenuecat.com/state-of-subscription-apps-2026-productivity) says "monthly outlier at 77%". Verify in the PDF.
- Health & Fitness facts, from [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/):
  - 68% of sales are monthly.
  - Its yearly active renewal rate of 86.4% leads all categories.
- Hard paywall vs freemium Y1 retention is nearly identical: yearly 27% vs 28%, monthly 9% vs 8%. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- Only 17.3% of apps reach $1K/month in revenue within 2 years, and 4.6% reach $10K/month. The median time to $1K is 58 days. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/); see also [TechRepublic](https://www.techrepublic.com/article/news-apps-revenue-developers/)

### Inferences
- Rough math for a banner-only app: 1,000 DAU × about 5 banner impressions/day × about $0.5-1 eCPM comes to about $2.5-5/day, or roughly ₩100-200k/month. The eCPM is an assumption drawn from the ranges above. Rewarded ads in Korea pay 20-40× more per impression than banners but only fire when users opt in.
- At a 2.4% APAC download-to-paid rate, 10,000 downloads gives about 240 payers. That likely beats banner revenue at the same scale, but only if the premium value is compelling.

### Gaps
- No AdMob-official 2025-2026 eCPM figures for **Korea banner/rewarded in non-game utility apps**. All Korea figures come from game-heavy third-party benchmarks.
- No Korea-only subscription conversion data. RevenueCat groups Korea into APAC.
- **Korean pricing norms in ₩ (monthly/annual/lifetime) were not found** in sources. Check competitor listings (하루콩, Daylio KR, 마이 다이어리) manually on the Play Store or App Store.

## 2. User reactions to ads in journaling apps, remove-ads IAP, and hybrid models

### Takeaway
Leading journal and mood apps mostly avoid ads and monetize through premium. Reviewers praise "no annoying ads", and privacy is a key selling point for emotional content. Hybrid models are rare outside gaming: only about 10% of subscription apps run true hybrid models.

### Cited Findings
- Daylio says it doesn't store or collect user data and that entries stay on the phone. A reviewer praised it for having no annoying ads. Premium is sold via IAP, with prices that vary by storefront. — [Daylio App Store NZ](https://apps.apple.com/nz/app/daylio-journal/id1194023242); [Daylio KR](https://apps.apple.com/kr/app/daylio-%EC%9D%BC%EA%B8%B0/id1194023242)
- Day One: the core app is free with unlimited entries, and media and extra features sit behind Premium.
  - Price snapshots: about $34.99/yr or $5.99/mo (2025), then about $49.99/yr or $8.99/mo (2026).
  - Day One moved from paid-upfront to subscription. That is older history; the source dates to 2017.
  - Sources: [Day One App Store](https://apps.apple.com/us/app/day-one-2-journal-notes/id1044867788); [AdColony 2017 (old)](https://www.adcolony.com/blog/2017/06/30/publisher-spotlight-bloom-built/?locale=ko)
- Reflectly is free with IAP, with Premium prices of roughly $10-80 depending on storefront. Some reviewers complained about the cost, and one said they'd prefer ads to paying. — [Reflectly App Store](https://apps.apple.com/app/id1241229134)
- Emo-Log (a Korean mood app) offers ad removal through premium. — [Emo-Log App Store KR](https://apps.apple.com/kr/app/emo-log/id1474591827)
- 하루콩 (a Korean mood diary) is listed as "free with in-app purchases". Its exact price and ad policy weren't visible. — [하루콩 App Store](https://apps.apple.com/KR/app/id1553223828)
- Monetization mix (RevenueCat 2026): 63.5% subscriptions only, 23.2% subscriptions plus lifetime, 10.7% subscriptions plus consumables, 2.5% all three. About 1 in 4 apps offer a lifetime plan. True hybrid (ads plus subscriptions) is about 10%, mostly games. — [RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/)
- RevenueCat (vendor bias) advises optimizing subscriptions first and treating ads as a secondary lever. — [RevenueCat: ad monetization for subscription apps](https://www.revenuecat.com/blog/growth/ad-monetization-subscription-apps); [RevenueCat: monetize without ads](https://www.revenuecat.com/blog/engineering/how-to-monetize-your-app-without-ads)

### Inferences
- For an emotional, private diary, ads inside the writing flow (interstitials, or banners on the entry screen) risk clashing with the "calm paper diary" brand. If ads are used at all, a reasonable compromise is:
  - a small banner only on non-writing screens (stats or habit), or none at all;
  - opt-in **rewarded ads** to unlock a theme or sticker for a day;
  - a "remove ads / Pro" lifetime IAP.
- Ads also undercut the privacy positioning in section 6. AdMob collects device identifiers, which must be declared in the Data safety form and which on iOS trigger ATT.

### Gaps
- No quantitative survey of journal-app users' attitudes toward ads.
- No sourced example of a diary app that publicly removed ads and reported the revenue effect.

## 3. Features typically behind the paywall

### Takeaway
Common premium features in diary and mood apps are unlimited media, themes and customization, extra stats, backup/sync, and ad removal. The core logging loop stays free.

### Cited Findings
- Day One keeps the core free (unlimited entries) and puts unlimited media and other extras behind Premium. — [Day One App Store](https://apps.apple.com/us/app/day-one-2-journal-notes/id1044867788)
- Emo-Log removes ads with premium. — [Emo-Log](https://apps.apple.com/kr/app/emo-log/id1474591827)
- Daylio sells premium tiers via IAP while keeping entries on-device. — [Daylio](https://apps.apple.com/nz/app/daylio-journal/id1194023242)

### Inferences
- Candidate paywall items for this app:
  - paper themes and color palettes;
  - sticker packs;
  - more than N habits;
  - advanced stats (yearly mood heatmap, habit streak analytics);
  - app lock (PIN/biometric);
  - backup encryption or auto-backup;
  - extra photos per day;
  - PDF/print export.
- Keep the bullet log, basic habit tracking and mood tracking free so retention isn't hurt. Productivity's high "cost-related" churn (44%) argues for low prices and a lifetime option.

### Gaps
- No systematic dataset of which features are paywalled across Korean diary apps. This needs a manual competitor audit.

## 4. Technical implementation in Expo (ads, IAP, consent, policies)

### Takeaway
Both AdMob (`react-native-google-mobile-ads`) and IAP (RevenueCat `react-native-purchases` or `expo-iap`) need a **development build**, not Expo Go. Both are configured through config plugins. Serving personalized AdMob ads in the EEA, UK and Switzerland requires a Google-certified TCF CMP; the UMP SDK, exposed as `AdsConsent`, qualifies.

### Cited Findings
- Install with `npx expo install react-native-google-mobile-ads`, then add the plugin to the `plugins` array in `app.json` with `androidAppId` and `iosAppId`. — [rnfb ads docs v16.3.3](https://cdn.jsdelivr.net/npm/react-native-google-mobile-ads@16.3.3/docs/index.mdx)
- Older guides put the config in a top-level block outside `expo`; that format is now outdated. — [Expo forum](https://forums.expo.dev/t/cannot-install-react-native-google-mobile-ads-to-replace-deprecated-expo-ads-admob/63658); [DEV](https://dev.to/josie/adding-google-admob-to-expo-apps-2din)
- A new development build is needed after installing, because the library contains native code. — [Expo forum](https://forums.expo.dev/t/installing-react-native-google-mobile-ads-causes-dev-client-to-crash-immediately/63810)
- Known issue: "does not contain a valid config plugin" / "Unexpected token 'typeof'" with v16 on Expo SDK 54 / RN 0.81.5. Check the status before upgrading. — [GitHub issue #835](https://github.com/invertase/react-native-google-mobile-ads/issues/835)
- **Consent:** Google requires a certified IAB TCF CMP to serve personalized ads in the EEA, UK and Switzerland (Switzerland since 31 Jul 2024). Without one, traffic gets only non-personalized or limited ads. UMP is optional; any certified CMP works. — [AdMob Help 13554116](https://support.google.com/admob/answer/13554116)
- `react-native-google-mobile-ads` exposes `AdsConsent`, which wraps UMP: request consent info, check whether GDPR applies, debug geography, and so on. — [Google: RN privacy/UMP](https://developers.google.com/admob/react-native/privacy); [library docs](https://app.unpkg.com/react-native-google-mobile-ads@16.0.3/files/docs/european-user-consent.mdx)
- **IAP:** Expo's guide points to RevenueCat or `expo-iap` (OpenIAP spec), and both work with development builds. RevenueCat install: `expo-dev-client` plus `npx expo install react-native-purchases react-native-purchases-ui` (paywalls and Customer Center UI). It has a Preview API Mode with mock purchases in Expo Go. The old `expo-in-app-purchases` is deprecated. — [Expo IAP guide](https://docs.expo.dev/guides/in-app-purchases/); [RevenueCat Expo install](https://www.revenuecat.com/docs/getting-started/installation/expo); [Expo blog](https://expo.dev/blog/expo-revenuecat-in-app-purchase-tutorial)
- **Review prompts:** Google Play applies a time-based quota. Calling the API more than once in a short period (for example, less than a month) may show nothing. Don't trigger it from a button; ask after a meaningful moment. — [Android In-App Review](https://developer.android.com/guide/playcore/in-app-review)
- `expo-store-review` wraps the Play ReviewManager and iOS SKStoreReviewController. Use `hasAction()` first, and don't call `requestReview()` from a button. — [Expo StoreReview](https://docs.expo.dev/versions/v59.0.0/sdk/storereview/)

### Inferences
- An offline app with no account and no ads keeps the **Data safety form very simple** ("no data collected or shared"), skips GDPR consent UI, and on iOS needs no ATT prompt. Adding AdMob removes all three advantages.
- RevenueCat does need network access to validate purchases. Entitlements can be cached for offline use, but entitlement checks won't be truly offline. Note this in the privacy copy: purchase data is handled by Google/Apple and RevenueCat.
- Good moments to ask for a review: after a 7-day logging streak, or after completing a monthly retrospective.

### Gaps
- The details of the Play Families policy and the Data safety form weren't fetched. Verify on the Play Console help pages, including that AdMob's SDK must be declared as collecting device identifiers.
- iOS ATT specifics weren't fetched. The iOS launch comes later, so check then.
- `expo-iap` maturity compared with RevenueCat on SDK 54+ wasn't verified.

## 5. ASO for the Korean Google Play / App Store

### Takeaway
On Google Play the **title (30 characters) carries the most keyword weight**. The short description (80 characters) is indexed but mainly drives conversion. There's no hidden keyword field, so keywords must sit naturally in the title, short description and long description (4,000 characters). The first 2-3 screenshots do most of the conversion work.

### Cited Findings
- Google Play title is max 30 characters (down from 50 after the 2021 policy change) and is the strongest ranking factor. Put high-volume keywords right after the brand name. — [AppTweak KR: Play ASO checklist](https://www.apptweak.com/ko/aso-blog/app-store-optimization-aso-checklist-for-google-play); [AppTweak KR: keywords on Play](https://www.apptweak.com/ko/aso-blog/how-to-add-keywords-to-apps-on-google-play)
- Short description (80 characters) is indexed, but its main job is conversion. The long description (4,000 characters) should use keywords naturally at about 3% density for top terms, without stuffing. — [AppTweak KR](https://www.apptweak.com/ko/aso-blog/app-store-optimization-aso-checklist-for-google-play)
- Play has no hidden 100-character keyword field (iOS does). Text inside screenshots isn't indexed, but captions help conversion. — [AppTweak KR](https://www.apptweak.com/ko/aso-blog/app-store-optimization-aso-checklist-for-google-play)
- Only about 9% of users scroll through screenshots, so the first three matter most. Put the single most valuable feature in slot #1, and don't lead with settings or dashboard screens. — [AppTweak screenshots](https://www.apptweak.com/en/aso-blog/how-to-optimize-your-app-screenshots); [AppFollow 2026](https://www.appfollow.io/blog/app-screenshots-guide-for-app-store-optimization/)
- Frame the first three screens as a story: the problem, the emotional benefit, then the key feature. Validate with store listing experiments. — [AppFollow 2026](https://www.appfollow.io/blog/app-screenshots-guide-for-app-store-optimization/); [DEV 2026](https://dev.to/appscreenshotstudio/app-store-screenshots-that-convert-the-2026-design-guide-1d94)
- Competing Korean listings use keyword-stuffed titles. Examples: "마이 다이어리 - 그림일기, 감정일기, 일기어플" and "데일리 저널: 힐링 마음일기". — [App Store KR](https://apps.apple.com/kr/app/%EB%A7%88%EC%9D%B4-%EB%8B%A4%EC%9D%B4%EC%96%B4%EB%A6%AC-%EA%B7%B8%EB%A6%BC%EC%9D%BC%EA%B8%B0-%EA%B0%90%EC%A0%95%EC%9D%BC%EA%B8%B0-%EC%9D%BC%EA%B8%B0%EC%96%B4%ED%94%8C/id6504290696); [데일리 저널](https://apps.apple.com/kr/app/%EB%8D%B0%EC%9D%BC%EB%A6%AC-%EC%A0%80%EB%84%90-%ED%9E%90%EB%A7%81-%EB%A7%88%EC%9D%8C%EC%9D%BC%EA%B8%B0/id1572052087)

### Inferences
- Title pattern (30 characters or fewer), for example: "브랜드 - 불렛저널·일기·습관 트래커". Use the short description for the emotional and privacy hook plus the secondary keywords 감정일기, 플래너 and 다이어리, for example: "계정 없이, 내 폰에만 저장되는 감성 종이 다이어리 · 감정일기 · 습관 체크".
- Note on spelling: the Korean market uses both "불렛저널" and "불릿저널". Include both forms in the description.
- Screenshot order:
  1. the daily bullet log on paper texture;
  2. habit heatmap and mood calendar;
  3. "오프라인·계정 없음·내 폰에만 저장" (offline, no account, stored only on your phone).

### Gaps
- No search-volume or difficulty data for 다이어리 / 일기 / 불렛저널 / 습관 / 감정일기 / 플래너 in Korea. This needs AppTweak, ASOdesk or Google Play Console search term data.
- Korean-language ASO blog posts on velog or tistory weren't found in this session.

## 6. Positioning: "offline, private, no account" as a differentiator

### Takeaway
There's solid evidence that mental-health and mood apps often handle data badly, and established diary apps advertise on-device storage as a feature. This supports a "your diary never leaves your phone" position. Pair it with backup or export (which the app already has) to address fear of losing data.

### Cited Findings
- Mozilla *Privacy Not Included 2023 reviewed 32 mental health apps, many of which offer mood journals. 59% (19 apps) received a privacy warning label, and 40% had gotten worse since 2022. The apps routinely shared data, allowed weak passwords and targeted vulnerable users with personalized ads. — [Mozilla Foundation 2023](https://www.mozillafoundation.org/en/blog/shady-mental-health-apps-inch-toward-privacy-and-security-improvements-but-many-still-siphon-personal-data/)
- Mozilla 2022: top mental health and prayer apps "fail spectacularly" at privacy. — [Mozilla PNI](https://www.mozillafoundation.org/en/privacynotincluded/articles/top-mental-health-and-prayer-apps-fail-spectacularly-at-privacy-security/)
- A JAMA study of 578 mental health apps found that 44% shared collected data with third parties. Cited via the LA Times (2023). — [AJC/LA Times](https://www.ajc.com/pulse/mental-health-apps-may-put-your-privacy-at-risk-heres-what-to-look-for/PBPCUQB6K5EHNJGAZKTHLMKUSM/)
- Daylio, a market leader, markets "we don't store or collect your data; entries stay on your phone". — [Daylio App Store](https://apps.apple.com/nz/app/daylio-journal/id1194023242)

### Inferences
- Positioning: "계정·서버·광고 추적 없는 감성 종이 불렛저널" (an emotional paper bullet journal with no account, no server and no ad tracking). This is credible only if the app has **no ads, or only non-personalized ads**. That pushes the decision toward **freemium plus a lifetime "Pro" IAP**, or a one-time purchase, rather than AdMob.
- The weakness of offline-only is data loss when a phone is lost or replaced. Promote the existing backup and restore feature (including photos) prominently, and consider making auto-backup to a user-chosen Drive or iCloud folder a Pro feature.
- Suggested model to test: free core with no ads, plus Pro at about ₩2,900-3,900/month, ₩19,000-29,000/year, or ₩39,000-49,000 lifetime. **These ₩ figures are unsourced placeholders** derived from the RevenueCat APAC and IN/SEA ranges; validate them against Korean competitors. Optionally add a rewarded ad to unlock one theme for a day, only if ad revenue becomes necessary.

### Gaps
- No sourced data on Apple Journal's adoption or its effect on third-party journal apps.
- No Korean survey data on privacy concerns about diary apps.
- No quantitative evidence that "offline/no account" messaging lifts store conversion; test it with Play store listing experiments.
