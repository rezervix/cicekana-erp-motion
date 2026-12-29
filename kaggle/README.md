# Sunum ERP cloud rendering (Kaggle)

This directory is the cloud render worker. It runs on Kaggle infrastructure; it does not use the owner's desktop.

## One-time setup

Add one repository Actions secret (never commit the value):
- `KAGGLE_API_TOKEN`: the token value generated in Kaggle account settings → API → Generate New Token.

The workflow pushes this private Kaggle kernel, starts it, and checks it asynchronously. A separate scheduled collector downloads the finished MP4 and publishes the `SunumERPGenel-Full-YouTube` GitHub Actions artifact. Google Drive delivery is optional and only runs when the existing Drive secrets are configured.

## Start / operate

GitHub Actions → **Sunum ERP Kaggle Cloud Render** → Run workflow.

The worker renders all 50,979 frames at 1920×1080, 30 FPS, H.264 CRF 18; verifies the final frame count; then removes intermediate chunks. The Kaggle kernel is private.

## Limits

Kaggle free compute is subject to its current account quotas, availability, and session limits. This setup does not purchase compute or bypass those limits. If the free session cannot finish, the Kaggle run reports an error and the collector will not publish an incomplete MP4.
