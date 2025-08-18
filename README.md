# Tesla Rebrand — Next.js + Tailwind + Firebase

A modern, AI-inspired concept rebrand for Tesla. Uses **Next.js (App Router)**, **Tailwind CSS**, and **Firebase** (Firestore) for data.

## Quick Start

```bash
# 1) Install deps
npm install

# 2) Copy env
cp .env.local.example .env.local
# Edit .env.local with your Firebase project config (from Firebase Console)

# 3) Dev server
npm run dev
# open http://localhost:3000
```

The site works immediately with **fallback demo data** even if Firebase isn't configured yet. When you add Firebase credentials and seed a `products` collection, it will pull real data.

## Firebase Setup (Firestore)

1. Create a Firebase project at https://console.firebase.google.com
2. Add a Web App to get your Firebase config. Paste into `.env.local`.
3. Enable **Firestore Database** in *Build → Firestore*.
4. Create a collection: `products` with a few docs like:
   - **Document ID**: `model-3`
     ```json
     {
       "name": "Model 3",
       "tagline": "Everyday electric, elevated",
       "image": "https://images.unsplash.com/photo-1517503737277-c6c2f90f2a48?q=80&w=1600&auto=format&fit=crop",
       "description": "Model 3 is a practical, efficient EV designed for daily life with cutting-edge tech."
     }
     ```
   - Add `model-s`, `cybertruck` similarly.

5. (Optional) Create a `messages` collection for contact form submissions. Rules example (very open; tighten for production):
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```

## Project Structure

```
app/                # Next.js App Router pages
components/         # Navbar, Footer
lib/                # Firebase init + data helpers
public/             # Logo
tailwind.config.js  # Tailwind setup
```

## Branding

- Color palette chosen to feel electric and approachable (electric blue + graphite)
- Rounded corners, soft shadows, and minimal typography

---
![WhatsApp Image 2025-08-14 at 7 44 19 PM](https://github.com/user-attachments/assets/c876a5bf-4c57-4b76-8ccc-e044f676857b)
![WhatsApp Image 2025-08-14 at 7 41 41 PM](https://github.com/user-attachments/assets/4d4c0487-e0e1-48ab-b93b-b64c17bf571a)
![WhatsApp Image 2025-08-14 at 7 40 29 PM](https://github.com/user-attachments/assets/0005c551-03c5-44d6-ba92-c67bb1d30e77)
![WhatsApp Image 2025-08-14 at 7 40 04 PM](https://github.com/user-attachments/assets/57514d06-21f4-4901-94e7-2bbe49648015)

