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

It presents his work and services, lets visitors get in touch, and offers interactive tools: an AI assistant and a greeting-card and video maker.

## ✨ Features

### 🤖 AI assistant
- Answers general questions and questions about the Tech Hub
- Saves conversations, which users can reopen or delete
- Accepts voice messages, pictures, PDFs and text files
- Creates downloadable documents and graphics
- Reads answers aloud on request

### 🎉 Wishes studio
- Greeting cards and 30-second animated videos with music
- Add your own photo or short video
- Share by link to WhatsApp, Gmail, Facebook or Telegram
- A banner that counts down to the next occasion

### 👤 Accounts and administration
- Sign-up, sign-in, password reset and profile photos
- Protected admin desk to publish projects, services and design work without editing code

### 🎨 Experience
- Mobile-first, responsive layout
- Night and Day themes
- Animated 3D cube introduction
- Tappable email addresses, phone numbers and page names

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
├── index.html       # The whole website: pages, styles and scripts
├── api/
│   ├── chat.js      # AI assistant (keeps the API key on the server)
│   └── wish.js      # Link previews for shared wishes
├── og-cover.jpg     # Social sharing image
├── robots.txt
└── sitemap.xml
```

## 🚀 Deployment

1. **Fork or clone** the repository.
2. **Create a Supabase project** and run the database setup scripts in its SQL Editor.
3. **Replace** the Supabase URL and publishable key in `index.html`, `api/chat.js` and `api/wish.js` with your own.
4. **Set your own Web3Forms access key** and contact details in `index.html`.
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
