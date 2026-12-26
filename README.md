<div align="center">

<img src="og-cover.jpg" alt="Alfred Vandi's Tech Hub" width="100%">

# Alfred Vandi's Tech Hub

**Technology that solves real problems.**

Innovate · Create · Solve · Impact

[![Live site](https://img.shields.io/badge/Live_Site-visit-5CF20A?style=for-the-badge&logo=vercel&logoColor=black)](https://alfredvandi-stechhub.vercel.app/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-chat-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/23272453619)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?logo=googlegemini&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## 📖 About

The portfolio and brand platform of **Alfred Vandi**, a software developer, graphic designer, spoken word artist and motivational coach from Sierra Leone, and founder of **Alfred Vandi's Tech Hub**.

It presents his work and services, lets visitors get in touch, and offers free tools for creators, students and job seekers.

## ✨ Features

### 🎬 Animated home portrait
- Moving captions over the photo, spinning Tech Hub badge and glowing frame
- Original afro-style beat generated in the browser with Web Audio (no audio files)

### 🎨 Flyer Maker
- 55 designs for music, football, match days, occasions and business
- Add your own photo and words, then download or share

### 🎓 Student tools
- Exam Practice Centre: timed NPSE, BECE and WASSCE questions with explanations; the owner can add more from the site
- AI Study Tutor: hints first, then a test, in simple English or Krio
- Study Planner with countdown and calendar export
- Limkokwing Sierra Leone individual and group cover pages as PDF
- GPA and CGPA calculator, and CV Builder
- Scholarship and internship board: owner-approved, no fees

### 🤖 AI assistant
- Saved conversations, voice messages, file and picture uploads
- Downloadable documents and graphics, and read-aloud answers

### 🎉 Wishes and community
- Greeting cards and 30-second animated wish videos with share links
- Daily Spark quotes, Spoken Word Stage, Tech Challenge with certificates
- Owner-approved Guest Wall and booking requests

### 👤 Accounts and experience
- Sign-up, password reset, profile photos and a protected admin desk
- Installable on phone home screens
- Mobile-first layout with Night and Day themes

## 🛠️ Services

| Service | |
|---|---|
| 💻 Software Development | 🌐 Website Development |
| 🖌️ Graphic Design | 📱 UI/UX Design |
| 🧭 Technology Consultation | 🔐 Authorised Cybersecurity Services |

> Cybersecurity work is defensive and performed only with written permission.

## 🧱 Tech stack

| Layer | Technology |
|---|---|
| Front end | HTML, CSS, vanilla JavaScript (no framework) |
| Accounts, database, storage | Supabase with Row Level Security |
| Server functions | Vercel (`/api`) |
| AI | Google Gemini API |
| Video | Canvas, Web Audio, WebCodecs, [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) (MIT) |
| Messages | Web3Forms |
| Hosting | Vercel |

## 📂 Project structure

```text
.
├── index.html             # Page content
├── app.css, app.js        # Design and behaviour
├── pdf-fonts.js           # Downloaded only when a PDF tool is opened
├── img-*.webp, font-*.woff2
├── sw.js                  # Offline support and caching
├── manifest.webmanifest, icons
├── api/
│   ├── chat.js            # AI assistant and tutor
│   └── wish.js            # Link previews for shared wishes
├── og-cover.jpg
├── robots.txt
└── sitemap.xml
```

`app.js`, `app.css` and `index.html` must always be uploaded together, in one commit.

## 🚀 Deployment

1. **Fork or clone** the repository.
2. **Create a Supabase project** and run these in its SQL Editor, in order: `setup.sql`, `upgrade.sql`, `features.sql`, `students.sql`, `questions.sql` (the Wishes table script `wishes.sql` also runs after `setup.sql`).
3. **Replace** the Supabase URL and publishable key in `app.js`, `api/chat.js` and `api/wish.js` with your own.
4. **Set your own Web3Forms access key** and contact details in `app.js`.
5. **Import the repository into Vercel** and add the environment variables below.

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Yes | Powers the AI assistant |
| `IMAGE_MODEL` | No | Turns on photo-style image generation (needs Google billing) |

To check the AI setup after deploying, open `/api/chat` on your site.

## 🔒 Security and privacy

- Secret keys stay in Vercel environment variables, never in the code.
- Only Supabase's **publishable** key appears in the browser; database rules control access.
- Anyone with a shared wish link can view that wish.
- AI messages, files and voice recordings are sent to Google for processing.
- Student tool entries and flyer photos stay on the visitor's device.
- Scholarship listings stay hidden until the owner approves them.

## 📬 Contact

| | |
|---|---|
| ✉️ Email | [musksmith065@gmail.com](mailto:musksmith065@gmail.com) |
| 💬 WhatsApp | [+232 72 453619](https://wa.me/23272453619) |
| 📢 Channel | [WhatsApp Channel](https://whatsapp.com/channel/0029Vb793mp5vKA7wHy0We3y) |
| 💼 LinkedIn | [Alfred Vandi's Tech Hub](https://www.linkedin.com/in/alfred-vandi-s-tech-hub-15a64438b/) |
| 📘 Facebook | [Profile](https://www.facebook.com/profile.php?id=100081917827276) |
| 📸 Instagram | [@alfredvanditechhub](https://www.instagram.com/alfredvanditechhub) |
| 🐦 X | [@AlfredVandixcom](https://x.com/AlfredVandixcom) |

---

<div align="center">

© 2026 Alfred Vandi · All rights reserved

*If you like this project, give it a ⭐*

</div>

## Ad Maker (owner only)

Sign in as admin, open the Admin desk and tap **Open the Ad Maker**. Edit the scenes, add your own screenshots, photos or clips, then tap **Make video**.
