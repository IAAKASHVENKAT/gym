# My Gym Plan

## 1. Try it on your laptop
Unzip and double-click `index.html`. It works right away, but saves only on that device and needs internet for the photos.

## 2. Set up Firebase (syncs phone and laptop, free plan)
1. Go to https://console.firebase.google.com and **Create a project** (Google Analytics not needed).
2. On the project page add a **Web app** (the `</>` icon). Firebase shows a `firebaseConfig = {...}` block.
3. Open `firebase-config.js` in Notepad and replace `null` with that `{...}` block. Keep the `;` at the end.
4. Console > **Authentication** > Get started > Sign-in method > enable **Google**.
5. Console > **Firestore Database** > Create database > **production mode** > location `asia-south1` (Mumbai).
6. Firestore > **Rules** tab: delete what is there, paste everything from `firestore.rules`, **Publish**.

The config values are not passwords. The rules in step 6 are what protect your data.

## 3. Put it online (needed to open it on your phone)
1. Go to https://app.netlify.com/drop, make a free account, and drag the whole `gym-website` folder in.
2. You get a link such as `https://something.netlify.app`.
3. Firebase Console > Authentication > Settings > **Authorized domains** > Add domain: `something.netlify.app` (without https://).

## 4. Use it
- Open the link on your **laptop** first and press **Sign in**. This uploads your plan.
- Open the same link on your **phone** and sign in with the **same Google account**.
- Android (Chrome): menu > Add to Home screen. iPhone (Safari): Share > Add to Home Screen.
- Open it in Chrome or Safari, not inside WhatsApp or Instagram, or Google sign-in may fail.

After the first sign-in the cloud copy is the real one. Edits made on a phone before signing in there are replaced by it.

## Good to know
- "Animations" are two photos (start and finish) switching. For a true GIF, paste its link into the exercise.
- Offline, the site and any photos you have already seen still open.
- To change the files later, drag the folder into the same Netlify site's **Deploys** page.

Exercise photos and data: free-exercise-db by yuhonas (public domain).
