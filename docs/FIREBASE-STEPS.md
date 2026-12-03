# Firebase setup

## 1. Create the project
1. Open https://console.firebase.google.com and click **Create a project** (e.g. `battlefit-academy`).
2. Google Analytics is optional.

## 2. Register the web app
1. In **Project settings > General > Your apps**, click the web icon `</>`.
2. Give it a nickname and register.
3. Copy the `firebaseConfig` values into `assets/js/firebase-config.js`.

## 3. Turn on login
1. Open **Authentication > Get started > Sign-in method**.
2. Enable **Email/Password** and save.
3. Open **Users > Add user**, enter the admin email and a strong password.
4. Copy that user's **User UID**.

## 4. Create the database
1. Open **Firestore Database > Create database**.
2. Choose location `asia-south1 (Mumbai)`. It cannot be changed later.
3. Start in **production mode**.

## 5. Make that user an admin
1. In Firestore, click **Start collection**, ID `admins`.
2. Document ID: paste the **User UID** from step 3.
3. Add one field, e.g. `role` (string) = `admin`, and save.

The `bookings` collection is created by the first booking.

## 6. Publish the security rules
1. Open **Firestore Database > Rules**.
2. Replace everything with the contents of `firebase/firestore.rules` and click **Publish**.

## 7. Upload the updated site
Replace your site folder's contents with this folder. `index.html` is already wired to Firebase and the old emails continue.
FormSubmit may send an activation email to cvsalvi95@gmail.com on first use from a new domain; click its link.

## 8. Deploy and allow the domain
1. Deploy to Vercel as usual.
2. In **Authentication > Settings > Authorized domains**, add your Vercel domain and any custom domain.

## 9. Test
1. Submit the booking form on the live site.
2. Open `/login.html`, sign in, and check the booking appears.
3. Change its status, then export the CSV.
4. Check cvsalvi95@gmail.com and teambattlefit@gmail.com, including spam folders.

To test locally, run `python -m http.server` in the site folder. Opening files by double-click will not work.

## Optional
Enable **App Check** (reCAPTCHA) to reduce spam. It needs a few extra lines in `assets/js/booking.js`.
