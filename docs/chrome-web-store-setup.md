# Chrome Web Store one-click publishing setup

The repository workflow can build the universal ZIP and optionally upload it to an existing Chrome Web Store item. It cannot create the first Store item through the API.

## 1. Create the first Store item manually

1. Open the Chrome Web Store Developer Dashboard.
2. Create a new item and upload the first universal ZIP.
3. Complete the Store listing, privacy, distribution, and any required test instructions.
4. Save the item. Copy its 32-character extension ID from the item's Package tab.
5. In Publisher settings, copy the publisher ID.
6. Enable 2-step verification on the Google account that owns the Store item.

Google's API cannot create a new item; the initial upload and listing setup must be done in the Dashboard.

## 2. Configure Google API credentials

1. In Google Cloud Console, create or select a project and enable the Chrome Web Store API.
2. Configure an OAuth consent screen.
3. Create an OAuth Client ID of type Web application.
4. Add https://developers.google.com/oauthplayground as an authorized redirect URI.
5. Keep the OAuth client ID and client secret private.
6. Open OAuth 2.0 Playground, enable "Use your own OAuth credentials", and enter the client ID and secret.
7. Add the scope https://www.googleapis.com/auth/chromewebstore, authorize with the Google account that owns the Store item, and exchange the authorization code for a refresh token.

## 3. Add GitHub Actions secrets

In the GitHub repository, open Settings -> Secrets and variables -> Actions -> New repository secret. Add:

- CWS_CLIENT_ID
- CWS_CLIENT_SECRET
- CWS_REFRESH_TOKEN
- CWS_PUBLISHER_ID
- CWS_EXTENSION_ID

Do not paste these credentials into source files or commit them to Git.

## 4. Publish a later version

After the first item exists and the secrets are configured:

- Run Actions -> Build and publish the universal extension.
- Set "Upload and submit to the Chrome Web Store" to true.
- The workflow reuses the exact ZIP validated by the build job, uploads it, polls upload status, submits it for review, and reads the review status.

To publish automatically whenever a version tag is pushed, add the repository variable CWS_AUTO_PUBLISH with value true.

A successful API submission is not the same as approval or public availability. Check the Developer Dashboard for the final review status.
