# Inkwell — Professional Blog Platform

A premium, modern full-stack blogging platform, course enrollment portal, and content-writing services hub featuring a gorgeous glassmorphism UI/UX design, interactive elements, database fallback resilience, and an AI-driven support assistant.

## Overview

Inkwell is a state-of-the-art blogging application designed for writers and readers. Built as a single-page application (SPA) front-end connected to an Express and MongoDB Atlas backend, it delivers zero-latency view transitions, a colorful theme-toggleable dark navy and pink layout, and full-featured engagement systems (likes, comments, bookmarks, and course enrollments).

To ensure high availability, the backend is engineered with an **automatic in-memory fallback**. If the MongoDB Atlas database is unreachable or offline, the server instantly boots into a fallback mode, allowing readers to interact with default blogs, write comments, register accounts, and send feedback seamlessly.

---

## Features

### Home Page
- **Hero Image Slider**: Features 8–10 inspirational Indian leaders and entrepreneurs with automated/manual slide transitions, high-quality images, and contextual read-more prompts.
- **Featured & Latest Posts**: Showcases top-voted and recently published articles in layout cards.
- **Micro-Animations**: Smooth fade-in, fade-out, card-hover lift effects, and glowing ambient gradients.

### Blogs
- Full-text reading with responsive typography.
- **Interaction Panel**: Real-time liking, commenting, and bookmarking linked directly to user accounts.
- Dynamic read-time calculation.

### Categories
- Colorful, interactive pills to filter publications instantly by subjects (Artificial Intelligence, Startup Success Stories, Cyber Security, etc.).

### Authors
- Detailed profiles detailing bios, dates joined, role categories, and lists of articles authored by that contributor.

### About Us
- Vision and mission statements outlining the goals of the Inkwell writing network.

### Contact Us
- Contact form allowing readers to submit inquiries, connected to backend storage and real-time validation alerts.

### Feedback System
- Dedicated rating and suggestion portal with a modal popup acknowledging responses.

### Responsive Design
- Built from the ground up using mobile-first CSS grids, flexbox, and clamp font metrics. Tested to work on mobile, tablet, and ultra-wide desktop viewports.

---

## Tech Stack

- **Frontend**: Vanilla HTML5 (Semantic Structure), CSS3 (Custom Variables, Backdrop-filter Glassmorphism, CSS Animations), Vanilla JavaScript (Router, Client State Controller).
- **Backend**: Node.js, Express.js (REST API Endpoints, Static File Serving).
- **Database**: MongoDB Atlas (Cloud Database), Mongoose (Schemas & Queries).
- **Icons**: Tabler Webfont.
- **Fonts**: Plus Jakarta Sans, Playfair Display (Google Fonts).

---

## Installation Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (Optional; will fallback to in-memory database if absent)

### Step-by-Step Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Puja-davghat/Blog-Platform-with-Comments.git
   cd Blog-Platform-with-Comments
   ```

2. **Install Server Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and replace the credentials:
   ```env
   MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/dbname
   PORT=3000
   ```

4. **Launch the Server**:
   ```bash
   npm start
   ```
   The application will output:
   `Inkwell backend server is running on http://localhost:3000`

---

## Project Structure

```text
project/
│
├── assets/             # Project static assets (.gitkeep placeholder)
├── components/         # Reusable HTML layout chunks (.gitkeep placeholder)
├── css/
│   └── style.css       # Core design system stylesheet (Dark Navy & Pink theme)
├── images/             # Media and graphic assets (.gitkeep placeholder)
├── js/
│   └── app.js          # Core frontend application state, router, and UI scripts
├── models/
│   ├── Contact.js      # Mongoose Contact inquiries schema
│   ├── Enrollment.js   # Mongoose Course enrollment schema
│   ├── Feedback.js     # Mongoose User feedback schema
│   ├── Post.js         # Mongoose Blog publications schema
│   └── User.js         # Mongoose Registered user profile schema
├── pages/              # Custom modular page files (.gitkeep placeholder)
├── .env.example        # Environment variables template
├── .gitignore          # Excluded directories template
├── CHANGELOG.md        # Feature additions & historical updates
├── CONTRIBUTING.md     # Code contribution standards
├── index.html          # Shell layout structure
├── LICENSE             # MIT License terms
├── package.json        # Node script commands and package list
├── seedData.js         # Initial mock database seed data (users & posts)
└── server.js           # Express server entry point & REST controller
```

---

## Screenshots Section

> [!NOTE]
> Screenshots demonstrating the premium Glassmorphism theme, dynamic Hero slider, filter categories, and dashboard layout can be added below:

*Home Page Layout*
*(Screenshot Placeholder)*

*Dynamic Dark Pink Glassmorphism Post Reading View*
*(Screenshot Placeholder)*

---

## Future Enhancements

- **Rich Text Editor**: Integrate Markdown or Quill.js editor for author dashboard creation.
- **Image Upload Integration**: Store user avatars and blog cover images in Cloudinary or AWS S3.
- **JWT Token Authentication**: Secure REST API endpoints with cookie-based JWT sessions.
- **Analytics Dashboard**: Provide authors with visual chart statistics regarding article views, likes, and comment rates.

---

## Author Information

- **Author**: Puja Davghat
- **Project**: Professional Blog Platform Website
- **GitHub Profile**: [Puja Davghat](https://github.com/Puja-davghat)

---

## License

This project is licensed under the MIT License - see the [LICENSE](file:///c:/Users/admin/Desktop/blog%20application/LICENSE) file for details.
