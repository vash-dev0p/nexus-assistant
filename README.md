# Nexus Assistant

### Personal Memory Platform & AI Assistant for Telegram

Nexus Assistant is an evolving personal memory platform built around a simple idea:

**Every memory matters. Every story deserves to be remembered.**

The project focuses on helping people capture, organize, explore, and rediscover their personal memories through an accessible Telegram interface.

Nexus Assistant is developed incrementally as both a practical software engineering project and a long-term product vision.

---

## 🚀 Release Status

### Latest Product Release: v0.8.0 — Memory Security Hardening

The latest product release focuses on memory privacy,
automated security testing, and dependency security.

The production implementation is maintained in a private repository.

### v0.8.0 Highlights

- User-level access controls for personal memories
- Safer memory editing, deletion, and navigation
- Automated security regression tests
- GitHub Actions CI verification
- Dependency security improvements
- PostgreSQL-backed production storage

These improvements are available in the private production version.
The public repository remains a portfolio snapshot of v0.7.0.

### Public Portfolio Version: v0.7.0 — Memory Search & Timeline Experience

**Release Status:** Released

This version introduces significant improvements to memory exploration, navigation, and editing.

### Highlights

- 🔍 Memory Search by title, keyword, or memory number
- 📚 Full Search Results with pagination
- 📜 Interactive Memory Timeline
- 🧭 Journey Mode: explore memories from oldest to newest
- ⚡ Recent Mode: explore memories from newest to oldest
- 📖 Memory Reader with contextual navigation
- ✏️ Improved Memory Editing experience
- ❌ Cancel Editing functionality
- 🔄 View Updated Memory after editing

---

## 🌐 Deployment Status

- ✅ Deployed on Northflank
- ✅ GitHub-based automatic deployment
- ✅ Persistent database storage
- ✅ Telegram Bot available online

The project is actively developed and tested in a cloud environment.

---

## 🛠 Technology Stack

| Technology       | Purpose                     |
| ---------------- | --------------------------- |
| Node.js          | Application runtime         |
| JavaScript       | Application logic           |
| grammY           | Telegram Bot framework      |
| SQLite           | Local database support      |
| PostgreSQL       | Database integration        |
| GitHub           | Source control and releases |
| Northflank       | Cloud hosting               |
| Telegram Bot API | Telegram integration        |

---

## 🧠 Memory System

The Memory System is the central component of Nexus Assistant.

It provides a foundation for recording, organizing, and exploring personal experiences and ideas.

### Memory Management

- Create Memory
- View Memory
- Edit Memory
- Delete Memory
- Memory Library
- Memory Reader

### Memory Search

Users can search saved memories by:

- Memory number
- Title
- Keyword
- Related idea

Search results provide direct access to individual memories.

Full Search Results support paginated navigation.

### Memory Timeline

The Memory Timeline provides two exploration modes.

**🧭 Journey Mode**

Explore memories chronologically, beginning with the earliest recorded memories.

**⚡ Recent Mode**

Explore memories in reverse chronological order, starting with the most recent memories.

Both modes provide:

- Paginated memory lists
- Direct memory selection
- Memory Reader integration
- Interactive navigation

### Memory Reader

The Memory Reader provides:

- Memory title and content
- Creation date
- Memory context
- Memory position
- Previous and Next navigation
- Back navigation
- Edit and Delete actions

### Memory Editing

The Telegram editing experience includes:

- Clear editing instructions
- Full memory content replacement
- Cancel Editing
- View Updated Memory
- Navigation state preservation

Advanced editing capabilities are planned for the future Nexus Mini App.

---

## 📸 Screenshots

### Memory Search - Full Results

![Full Search Results](assets/screenshots/v0.7.0/nexus-v0.7.0-full-search-results.png)

### Memory Timeline - Journey Mode

![Memory Timeline Journey Mode](assets/screenshots/v0.7.0/nexus-v0.7.0-timeline-journey.png)

### Memory Timeline - Recent Mode

![Memory Timeline Recent Mode](assets/screenshots/v0.7.0/nexus-v0.7.0-timeline-recent.png)

### Memory Reader

![Memory Reader](assets/screenshots/v0.7.0/nexus-v0.7.0-memory-reader.png)

### Memory Editing

![Memory Editing](assets/screenshots/v0.7.0/nexus-v0.7.0-memory-editing.png)

---

## 🧩 Platform Modules

### Implemented

- Telegram Bot Core
- User Registration
- User Profiles
- Language Settings
- Memory Management
- Memory Search
- Memory Timeline
- Memory Reader
- Memory Editing
- SQLite Database Integration
- Cloud Deployment

### Planned

- Advanced Memory Experience
- Nexus Mini App
- AI-assisted Memory Exploration
- Multimedia Memories
- Accessibility Enhancements
- Additional Platform Integrations

---

## 🌍 Supported Languages

The platform includes language settings for:

- 🇬🇧 English
- 🇪🇸 Spanish
- 🇷🇺 Russian
- 🇬🇪 Georgian

Localization continues to evolve as the project develops.

---

## 🗺 Roadmap

| Version | Focus                               | Status             |
| ------- | ----------------------------------- | ------------------ |
| v0.5.0  | Notes & Database                    | Completed          |
| v0.6.0  | Cloud Deployment                    | Completed          |
| v0.6.1  | UX Polish                           | Completed          |
| v0.7.0  | Memory Search & Timeline Experience | Public Portfolio   |
| v0.8.0  | Memory Security Hardening           | Released (Private) |
| v0.9.0  | Reliability & Monitoring            | Planned            |
| v1.0.0  | Memory Experience Enhancements      | Planned            |
| v1.1.0  | Telegram Mini App                   | Planned            |
| v1.2.0  | AI Memory Assistant                 | Planned            |
| v1.3.0  | Memory Automations                  | Planned            |

For the detailed development roadmap, see [Project Roadmap](docs/roadmap.md).

---

## 📚 Documentation

- [Architecture](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [Version History](docs/versions.md)
- [Memory Unit Specification](docs/memory-unit-specification.md)
- [Nexus Memory Vision](docs/nexus-memory-vision.md)
- [Mini App Architecture](docs/mini-app-architecture.md)
- [Deployment](docs/deployment.md)
- [Changelog](CHANGELOG.md)

---

## 🔭 Development Journey

Nexus Assistant is being developed through small, testable improvements.

The project demonstrates practical experience with:

- Backend development using Node.js
- Telegram Bot development
- Database integration
- Interactive user interface design
- State management
- Search and pagination
- Cloud deployment
- Git version control
- Technical documentation
- Iterative product development

Each release builds on the previous version, gradually transforming a Telegram bot into a more capable personal memory platform.

---

## 👨‍💻 Author

Created and maintained by **vash-dev0p**.

Nexus Assistant is an independent software development and product design project.

---

## 📄 License

See [LICENSE](LICENSE).
