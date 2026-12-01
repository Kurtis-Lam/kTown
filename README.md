# kTown

**Your all-in-one IB study platform.**

kTown is a student-focused platform built to bring essential study tools together in one place. Designed around the International Baccalaureate Diploma Programme, kTown combines revision resources, intelligent note-taking and citation generation into a unified workspace.

🌐 **Website:** [ktown-45.web.app](https://ktown-45.web.app)

---

## Applications

### kRevisionTown

Your IB revision hub.

Organize your revision by subject and topic with notes, exam-style questions, quizzes and revision resources designed around the IB curriculum.

- **Topic-based revision notes** — Organized learning materials across IB subjects.
- **Exam-style question bank** — Practice questions organized around topics.
- **Quizzes** — Test your understanding of subject content.
- **Mistakes notebook** — Keep track of mistakes and revisit areas that need improvement.
- **SL & HL content** — Resources designed around Standard Level and Higher Level subjects.
- **Subject-organized learning** — Navigate content by subject and topic.

### kAuraNotes

Your personal notes workspace.

Create, organize and manage your study notes in a dedicated workspace.

- Organize notes by subject or timeline.
- Rich-text editing.
- Tables and formatted content.
- Persistent account-based notes.
- Integrated workspace designed for studying.

### kCiteThisForMe

Your citation assistant.

Generate APA 7th edition citations and bibliographies for academic references.

- Website citations.
- Book citations.
- Journal citations.
- APA 7th edition formatting.
- Bibliography generation.

---

## Features

- **Unified platform** — Access multiple study applications from a single website.
- **Google authentication** — Sign in with Google.
- **Account-based experience** — Access your account and supported study data.
- **Student-focused design** — Built around the needs of IB students.
- **Integrated applications** — Move between revision, notes and citation tools.
- **Continuous development** — New features, improvements and fixes are developed over time.

---

## Getting Started

Visit [ktown-45.web.app](https://ktown-45.web.app) to get started.

1. Create an account or sign in.
2. Launch the application you need from the kTown launchpad.
3. Start revising, organizing notes or generating citations.

---

## Project Structure

| Directory                | Description                        |
| ------------------------ | ---------------------------------- |
| `public/ktown/`          | kTown homepage and launchpad       |
| `public/krevisiontown/`  | kRevisionTown revision application |
| `public/kauranotes/`     | kAuraNotes workspace               |
| `public/kcitethisforme/` | kCiteThisForMe citation generator  |
| `public/credits/`        | Credits page                       |
| `public/background.html` | Shared background                  |
| `api/`                   | Backend API endpoints              |
| `tools/`                 | Development and validation tools   |

---

## Running Locally

Requires Node.js 18 or later.

```bash
npm install
npm start
```

The development server serves the website locally, typically at:

```text
http://localhost:3000
```

Run the project's validation tools:

```bash
npm run check
```

Alternatively, a static file server can be used to serve the frontend.

AI-powered features may require an appropriately configured `OPENROUTER_API_KEY`.

Never commit API keys, credentials or `.env` files.

---

## Contributing

Contributions, suggestions and bug reports are welcome.

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

---

## Disclaimer

kTown is an independent student-developed platform. It is not affiliated with, endorsed by or officially associated with the International Baccalaureate Organization (IB).

---

## Credits

Developed by [Kurtis Lam](https://github.com/Kurtis-Lam).
