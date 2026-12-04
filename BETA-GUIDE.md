# Beta guide for the founder

From registration to TestFlight invitation, in four parts.

---

## 1. One-time setup (5 minutes)

1. Go to **app.netlify.com**, open your uFlow site, then **Site configuration → Environment variables**.
2. Click **Add a variable**:
   - Key: `ADMIN_PASSWORD`
   - Value: a long random password, at least 12 characters. Let your password manager generate it.
3. Push the website code, or click **Deploys → Trigger deploy**.

The form is live once the deploy finishes. No other accounts, keys or paid plans are needed.

---

## 2. Viewing applicants

Open **`https://YOUR-SITE/admin`** and sign in with that password.

| What you see | What it means |
|---|---|
| Tabs at the top | Filter by status, with a count for each |
| Search | Searches name, email and notes |
| Platform menu | Show only iPhone, Android or Other |
| Status menu on each row | Registered → Invited → Testing → Feedback received |
| **Export CSV** | Everything, for your own records or a spreadsheet |
| **TestFlight CSV** | The rows currently shown, in Apple's import format |
| **Copy emails** | The emails currently shown, comma-separated |
| 🗑 | Permanently deletes one applicant (deletion requests, test records) |

The login lasts until you close the tab. **Sign out** (the arrow icon, top right) clears it straight away.

The raw data is also visible in Netlify under **Blobs → beta-applicants**.

---

## 3. Inviting testers through TestFlight

**Choose who to invite**
1. In `/admin`, pick the tab **Registered** and the platform **iPhone**.
2. Optional: search, or read the notes, to pick the people who fit best.
3. Click **TestFlight CSV**. That downloads a file with first name, last name and email.

**Invite them in App Store Connect**
1. Go to **appstoreconnect.apple.com → Apps → uFlow → TestFlight**.
2. The first time only:
   - Make sure you have an **internal** group. Apple requires one before external testing.
   - Click **+** next to **External Testing** and create a group, for example "Founding testers".
   - Add your build to the group. The first external build goes through Apple's **Beta App Review**, which usually takes a day or two.
   - Fill in **Test Information** (feedback email, what to test).
3. Open the group and click **Invite Testers** (or **+** next to Testers).
4. Choose **Import from CSV** and pick the file from step 3, or add people one by one.
5. Apple emails each person their invitation.

**Back in `/admin`**
- Set the people you just invited to **Invited**.
- When they've installed the app, set them to **Testing**. App Store Connect shows install dates under TestFlight → Testers.
- When they've sent feedback, set them to **Feedback received**.

**Android applicants:** don't invite them. They registered interest for a possible future Android version, and the form told them access isn't promised.

---

## 4. Requests from applicants

| Request | What to do |
|---|---|
| "Delete my data" | Search their email in `/admin` → 🗑 → Delete. Also remove them from TestFlight if they were invited. Reply to confirm. |
| "What do you have about me?" | Search their email and send them what's in their row, or the row from **Export CSV**. |
| "Stop emailing me" | Delete them, or note it and stop. Don't email them again. |

Respond within 30 days. That's what the privacy policy promises.

---

## Testing the form after a change

1. Open `/beta`, register with first name `TEST` and an address like `you+test@gmail.com`.
2. Check that it appears in `/admin`.
3. Submit the same email again. You should see "You're already on the list."
4. Delete the test row.
