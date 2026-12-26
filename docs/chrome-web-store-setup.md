# Chrome Web Store publishing

The repository's official package is **ASMR.one Work Filter v2.5.3**. The universal ZIP contains Traditional Chinese, Simplified Chinese, English, Japanese, and Korean.

## First store submission

1. Open the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/).
2. Create the extension item and upload the v2.5.3 universal ZIP.
3. Complete the store listing, screenshots, privacy declarations, distribution settings, and any required test instructions.
4. Save the item and copy its extension ID from the Package tab.
5. Copy the publisher ID from Publisher settings.
6. Enable 2-step verification on the Google account that owns the store item.

The API cannot create the first store item or complete the first listing. These steps must be done in the Developer Dashboard.

## Configure publishing credentials

Create or select a Google Cloud project, enable the Chrome Web Store API, and create an OAuth client. Use OAuth 2.0 Playground with the scope `https://www.googleapis.com/auth/chromewebstore` to create a refresh token.

Add these repository secrets under **Settings → Secrets and variables → Actions**:

- `CWS_CLIENT_ID`
- `CWS_CLIENT_SECRET`
- `CWS_REFRESH_TOKEN`
- `CWS_PUBLISHER_ID`
- `CWS_EXTENSION_ID`

Keep these credentials private. Never commit them to the repository.

## Submit the official package

Run **Actions → Build and publish the universal extension** and enable the Chrome Web Store submission input. The workflow reuses the exact ZIP validated by the build job, uploads it, waits for the upload to succeed, submits it for review, and reads the review status.

Submission is not the same as approval or public availability. Check the Developer Dashboard for the final review status.
