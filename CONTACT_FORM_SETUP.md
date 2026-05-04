# Contact form — setup guide

The `/contact` page has a working form and a working API route at `/api/contact`.
Everything in code is done. What's left are five steps that have to happen
*outside* the codebase, in services I (Claude) cannot access for you. They
take about 20 minutes total.

**Until you finish step 3, the form returns a 503 to visitors with copy
that points them to the direct-email options on the same page. Nothing is
silently lost.**

---

## Step 1 — Sign up for Resend

1. Go to **[resend.com](https://resend.com)**.
2. Create an account using whatever email address the team uses for
   service signups (likely `antheramusichq@gmail.com`).
3. Verify your email when Resend sends the confirmation.

Free tier: 3,000 emails/month, 100/day. A contact form on an artist site
won't come close to that.

## Step 2 — Create an API key

1. In the Resend dashboard sidebar, click **API Keys**.
2. Click **Create API Key**.
3. Name: `merchant-website-prod` (or whatever convention you prefer).
4. Permission: **Sending access** — *not* full access. Sending-only
   minimizes blast radius if the key ever leaks.
5. Click create. **Copy the key immediately.** It starts with `re_...`
   and Resend will only show it once. If you lose it, you have to
   create a new one.

## Step 3 — Add the key to Vercel

1. Open your Vercel dashboard → the Merchant project → **Settings** →
   **Environment Variables**.
2. Click **Add new**.
3. Fill in:
   - **Key**: `RESEND_API_KEY`
   - **Value**: paste the `re_...` key from step 2
   - **Environments**: check Production, Preview, and Development
4. Click **Save**.
5. Trigger a redeploy. Either push any commit, or in the Deployments tab
   click the **⋯** menu on the latest deployment and choose **Redeploy**.

After redeploy, visit **`https://musicalymerchant.com/api/contact`** in a
browser. You should see JSON like this:

```json
{
  "status": "ready",
  "checks": { "api_key_set": true, ... },
  "note": "Form is functional but sends from onboarding@resend.dev. ..."
}
```

If `status` is `"ready"`, the form will deliver inquiries. If you instead
see `"not_configured"`, the env var didn't take effect — check the
Vercel settings tab again, then redeploy.

**At this point, the form works.** The remaining two steps are quality
improvements, not blockers.

## Step 4 — (Recommended) Verify your domain

Without this step, emails send from `onboarding@resend.dev`. They'll
deliver, but they may land in spam folders, and the visible "from"
address won't look like it comes from Merchant. For an industry-facing
site that needs to receive booking and sync inquiries, you want
emails coming from `@musicalymerchant.com`.

1. In the Resend dashboard, go to **Domains** → **Add Domain**.
2. Enter `musicalymerchant.com`. Click Add.
3. Resend gives you four DNS records to add to your DNS host. They look
   like this:

   | Type  | Name              | Value                          |
   |-------|-------------------|--------------------------------|
   | TXT   | resend._domainkey | `p=MIIBI...` (long DKIM string)|
   | TXT   | send              | `v=spf1 include:...`           |
   | MX    | send              | `feedback-smtp.us-east-1...`   |
   | TXT   | _dmarc            | `v=DMARC1; p=none;`            |

4. Add those records at your DNS provider. If you set up Vercel custom
   domains earlier, your DNS is at the same place — likely your domain
   registrar (Namecheap, GoDaddy, Cloudflare, etc.).
5. Back in Resend, click **Verify Records**. Can take 5–60 minutes
   for DNS to propagate.
6. Once verified, add a second Vercel environment variable:
   - **Key**: `RESEND_FROM_ADDRESS`
   - **Value**: `Merchant Site <noreply@musicalymerchant.com>`
   - (or any `@musicalymerchant.com` address — `noreply` is conventional
     because replies actually go via the `Reply-To` header to the
     submitter, not to this address)
7. Redeploy.

Visit `/api/contact` again — `from_address_using_default` should now be
`false`.

## Step 5 — Send a real test

1. Go to **`https://musicalymerchant.com/contact`**.
2. Fill out the form using your own email as the submitter.
3. Choose **Booking** as the intent.
4. Submit a real-looking message ("Test from new contact form, please ignore.").
5. Within seconds, the message should arrive at
   **`antheramusichq@gmail.com`**.
6. Open the message. Hit reply in Gmail. The reply field should
   auto-populate with the email address you submitted — that's the
   `Reply-To` header working.
7. Now do the same with intent set to **Fan Mail**. That message should
   arrive at **`merchantking2000@gmail.com`** instead.

If both routings work, the form is fully live.

---

## Routing reference

| Intent              | Recipient                        |
|---------------------|----------------------------------|
| Booking             | antheramusichq@gmail.com         |
| Press & Editorial   | antheramusichq@gmail.com         |
| Sync Licensing      | antheramusichq@gmail.com         |
| Label / A&R         | antheramusichq@gmail.com         |
| Management          | antheramusichq@gmail.com         |
| Fan Mail            | merchantking2000@gmail.com       |

The submitter's email is set as `Reply-To`, so a reply in Gmail goes
straight back to them — no copy-paste needed.

---

## Troubleshooting

**Form returns 503 even after I added the key:**
The env var didn't reach the running deployment. Confirm in Vercel
settings that the variable is set for the *Production* environment
specifically, then trigger a redeploy. Visiting `/api/contact` is the
fastest way to confirm.

**Submissions arrive but go to spam:**
Step 4 wasn't completed. Domain verification (SPF + DKIM + DMARC) is
what tells Gmail and other receivers that emails from
`@musicalymerchant.com` are legitimate.

**Form returns 502:**
Resend's API rejected the request. Check Vercel's **Function Logs** for
the project — the route logs the exact Resend error. Most common causes:
- Step 4 incomplete and you tried to set `RESEND_FROM_ADDRESS` to an
  address on a domain that isn't verified yet
- The API key was revoked or rotated

**Submissions never reach the inbox at all:**
Check the Gmail spam folder for both addresses. If found, see "go to
spam" above. If not, check Vercel function logs to see whether the
request was received.

**Bot floods the form:**
The honeypot catches naive bots and the rate limiter caps 3
submissions/minute per IP. For sustained abuse, add Vercel firewall
rules (Settings → Firewall) to block the offending IP ranges.

---

## What I (Claude) cannot do for you

For the record, here's why the five steps above need a human:

1. **Resend signup** — requires acceptance of their Terms of Service and
   creates an account tied to your email. I cannot legally accept ToS on
   your behalf, and you wouldn't want the account tied to my identity
   anyway.
2. **API key generation** — happens in your Resend dashboard. I have no
   access to your dashboard.
3. **Vercel env var** — happens in your Vercel project. I have no access
   to your Vercel project, and even if I had MCP integration to it, you
   wouldn't want me storing API keys.
4. **DNS records** — your domain registrar account is a different login
   I have no access to.
5. **Test submission** — you should test with your own email so the
   replies land somewhere you can verify.

Steps 4 and 5 are the only ones that involve any technical judgment. The
rest are mechanical.
