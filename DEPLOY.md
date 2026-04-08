# Adaptive AI Services — Deployment Guide
## Google Cloud Storage + Custom Domain (adaptiveaiservices.com)

---

## STEP 1 — Preview Locally First

Run this in your terminal from the `AdaptiveAIServices` folder:

```bash
# Python (comes pre-installed on Mac/Linux)
cd /path/to/AdaptiveAIServices
python3 -m http.server 8080

# Windows (PowerShell)
cd AdaptiveAIServices
python -m http.server 8080
```

Then open **http://localhost:8080** in your browser. Review all 5 pages, make tweaks, and come back to deploy when you're happy.

---

## STEP 2 — Set Up Google Cloud (one-time)

### 2a. Create a Google Cloud Account + Project
1. Go to https://console.cloud.google.com
2. Sign in with your Google account
3. Click **"New Project"** → name it `adaptive-ai-services`
4. Note your **Project ID** — you'll use it in commands below

### 2b. Install Google Cloud CLI
- Mac: `brew install --cask google-cloud-sdk`
- Windows: Download installer from https://cloud.google.com/sdk/docs/install
- After install: `gcloud auth login` then `gcloud config set project YOUR_PROJECT_ID`

---

## STEP 3 — Create a Cloud Storage Bucket

Your domain is `adaptiveaiservices.com`. Google requires the bucket name to match your domain exactly.

```bash
# Create the bucket (replace with your project ID)
gsutil mb -p YOUR_PROJECT_ID -l us-central1 gs://adaptiveaiservices.com

# Make all files publicly readable
gsutil iam ch allUsers:objectViewer gs://adaptiveaiservices.com

# Set the website configuration (which file is home, which is 404)
gsutil web set -m index.html -e 404.html gs://adaptiveaiservices.com
```

---

## STEP 4 — Upload the Website Files

Run this from the `AdaptiveAIServices` folder:

```bash
# Upload everything with correct cache headers
gsutil -m rsync -r -d . gs://adaptiveaiservices.com

# Set cache control: HTML files — no cache (so updates show instantly)
gsutil -m setmeta -h "Cache-Control:no-cache, no-store, must-revalidate" \
  gs://adaptiveaiservices.com/**.html

# CSS, JS, images — cache for 1 year (they have versioned names)
gsutil -m setmeta -h "Cache-Control:public, max-age=31536000" \
  gs://adaptiveaiservices.com/css/** \
  gs://adaptiveaiservices.com/js/** \
  gs://adaptiveaiservices.com/images/**
```

---

## STEP 5 — Set Up HTTPS with Cloud Load Balancer

> **Why:** Cloud Storage alone only serves over HTTP. For HTTPS (required for your domain), you need a Load Balancer + SSL certificate. Google provides a free managed SSL cert.

### 5a. Reserve a static IP
```bash
gcloud compute addresses create adaptive-ai-ip --global
gcloud compute addresses describe adaptive-ai-ip --global
# Note the IP address printed — you'll add this to your DNS
```

### 5b. Create the Load Balancer
In the Google Cloud Console:
1. Go to **Network Services → Load Balancing → Create Load Balancer**
2. Choose **HTTP(S) Load Balancing → Start configuration**
3. Select **From Internet to my VMs or serverless services → Continue**
4. **Backend:** Choose "Backend bucket" → create one pointing to `adaptiveaiservices.com` bucket
5. **Frontend:**
   - Protocol: HTTPS
   - IP: select `adaptive-ai-ip` (the static IP you created)
   - Certificate: Create a **Google-managed certificate** for `adaptiveaiservices.com` and `www.adaptiveaiservices.com`
6. Also add an HTTP frontend that redirects to HTTPS
7. **Create** the load balancer

---

## STEP 6 — Configure Your Domain DNS

Log in to wherever you registered `adaptiveaiservices.com` (GoDaddy, Namecheap, Google Domains, etc.)

Add these DNS records:

| Type | Name | Value |
|------|------|-------|
| A | @ | YOUR_STATIC_IP (from Step 5a) |
| A | www | YOUR_STATIC_IP (from Step 5a) |

DNS propagation takes 15 minutes to a few hours. Once it propagates, Google will automatically provision your SSL certificate.

---

## STEP 7 — Connect Contact Form (Formspree)

The contact form currently shows a demo success message. To make it actually send emails:

1. Go to https://formspree.io and sign up for a free account
2. Create a new form → copy your **Form ID** (looks like `xpzbqkno`)
3. Open `contact.html` and find this line:
   ```
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
4. Replace `YOUR_FORM_ID` with your real ID:
   ```
   action="https://formspree.io/f/xpzbqkno"
   ```
5. Re-upload `contact.html`:
   ```bash
   gsutil cp contact.html gs://adaptiveaiservices.com/contact.html
   gsutil setmeta -h "Cache-Control:no-cache" gs://adaptiveaiservices.com/contact.html
   ```

Formspree free tier: 50 submissions/month. Paid plan unlocks more.

---

## STEP 8 — Future Updates

Every time you make changes to the site:

```bash
# From the AdaptiveAIServices folder:
gsutil -m rsync -r -d . gs://adaptiveaiservices.com
```

This syncs only changed files. Fast and simple.

---

## Security Headers (Post-Deployment)

The HTML files already include meta security tags. For full HTTP header security (recommended), add these headers in the Load Balancer or via a Cloud CDN policy:

```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

---

## Estimated Monthly Cost

| Service | Cost |
|---------|------|
| Cloud Storage (~100MB site) | ~$0.02/month |
| Load Balancer | ~$18/month |
| SSL Certificate | Free (Google-managed) |
| Bandwidth (first 10GB free) | ~$0 |
| **Total** | **~$18–20/month** |

> **Tip:** For a lower cost alternative, deploy to **Firebase Hosting** (free tier covers most small sites) or **Cloudflare Pages** (completely free). Both support custom domains + HTTPS automatically. Let James know if you want to switch to one of these — the files are the same.

---

## Quick Checklist Before Going Live

- [ ] All 5 pages reviewed and approved locally
- [ ] Contact form Formspree ID updated in `contact.html`
- [ ] LinkedIn URL updated in `site.config.js` (social.linkedin)
- [ ] Phone number added to `site.config.js` (if desired)
- [ ] Google Analytics ID added (optional — add script tag to each HTML `<head>`)
- [ ] Domain DNS pointed to Load Balancer IP
- [ ] SSL certificate provisioned (check Console → Certificate Manager)
- [ ] Test all pages at https://adaptiveaiservices.com
- [ ] Submit sitemap to Google Search Console: https://search.google.com/search-console

---

*Built by Adaptive AI Services — hello@adaptiveaiservices.com*
