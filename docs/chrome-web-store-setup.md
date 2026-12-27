# Chrome Web Store publishing

The official package is ASMR.one Work Filter v2.6.2. The universal ZIP contains Simplified Chinese, Traditional Chinese, English, Japanese, and Korean.

## Upload and submit

1. Open the Chrome Web Store Developer Dashboard.
2. Upload `dist/asmrone-filter-v2.6.2-universal.zip` to the existing extension item.
3. Review the listing, screenshots, privacy declarations, and test instructions.
4. Submit the update for review. Store approval and live availability are separate steps.

The optional GitHub Actions publishing workflow requires the configured Chrome Web Store API secrets and explicit `publish_chrome_store` input. It must only be run when the publisher intends to submit the update.
