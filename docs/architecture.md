# Nexus Assistant Architecture

## Overview

Nexus Assistant is a modular Telegram-based assistant
designed to evolve into Nexus Memory, a personal knowledge
and memory management platform.

The current architecture separates Telegram interaction,
application services, data repositories, and persistent storage.

---

## Production Infrastructure

GitHub Repository

↓

Northflank Cloud Hosting

↓

Nexus Assistant (Node.js + grammY)

↓

SQLite Database

↓

Memory Units & User Data

Telegram users interact with the application through
the Telegram Bot API.

---

## Application Architecture

### Telegram Layer

- Bot Commands
- Reply Keyboards
- Inline Keyboards
- Message Handlers
- Callback Query Handlers
- User Navigation

### Service Layer

- User Service
- Notes Service
- Memory Search Service
- Timeline Rendering
- Memory Reader Integration
- Input Mode Management

### Repository Layer

- User Repository
- Notes Repository
- Memory Data Access

### Database Layer

- SQLite Database
- User Records
- Memory Unit Records
- User Preferences

---

## Current Modules

### User Management

- User Profiles
- User Registration
- User Activity Tracking

### Localization

- Language Settings
- Multi-language Architecture
  - English
  - Spanish
  - Russian
  - Georgian

### Memory System

- Memory Unit Creation
- Memory Unit Storage
- Memory Library
- Memory Search
- Full Search Results
- Memory Timeline 2.0
- Memory Reader
- Memory Editing
- Memory Deletion

---

## Memory Search

Memory Search supports:

- Search by Memory Number
- Search by Title
- Search by Keyword
- Search Results Navigation
- Full Results Pagination
- Memory Reader Integration

Search navigation state is maintained separately from
Timeline navigation state.

---

## Memory Timeline 2.0

Timeline supports two browsing modes.

### Journey Mode

- Oldest memories first
- Chronological memory exploration
- Pagination
- Memory Reader integration

### Recent Mode

- Newest memories first
- Reverse chronological browsing
- Pagination
- Memory Reader integration

### Timeline State

The Timeline state stores:

- Memory list
- Current page
- Active mode

The selected mode and page are preserved when returning
from Memory Reader.

---

## Memory Reader

Memory Reader provides:

- Memory Title
- Memory Content
- Core Thought (when available)
- Input Method
- Creation Date
- Current / Total Position
- Previous Memory
- Next Memory
- Back Navigation
- Edit Memory
- Delete Memory

The Reader is shared across Memory Search and Timeline.

---

## Memory Editing UX

Memory editing currently uses Telegram chat messages.

### Editing Flow

1. Open Memory Reader.
2. Select Edit.
3. Read the editing limitation notice.
4. Send replacement memory content.
5. Save the updated memory.
6. Select View Updated Memory.

### Safety Features

- Clear warning about full content replacement
- Cancel Editing
- Input mode cleanup
- Navigation context preservation
- View Updated Memory

Advanced text editing is planned for the Telegram Mini App.

---

## Navigation & State Management

The application uses dedicated stores for:

- Memory Search Results
- Timeline State
- Reader Navigation Source
- Memory Creation Mode
- Memory Editing Mode
- Memory Deletion Mode

Navigation state is used to restore the correct
interface after returning from Memory Reader.

Input mode cleanup prevents unfinished operations
from interfering with other memory workflows.

---

## Stability & Error Handling

Current safeguards include:

- Invalid Date Handling
- Empty Timeline Handling
- Empty Timeline Keyboard Protection
- Callback Query Acknowledgement
- Input Mode Isolation
- Predictable Memory Sorting

---

## Infrastructure

- Node.js
- grammY
- SQLite
- GitHub
- Northflank
- Automatic Deployment (CI/CD)

---

## Future Modules

- AI Memory Assistant
- Semantic Search
- Memory Automations
- Voice Notes
- Email Integration
- Telegram Mini App
- Payments
- Subscription System

---

## Long-Term Vision

Nexus Assistant evolves into Nexus Memory:

A digital memory platform that helps users capture,
organize, search, explore, and understand their
personal and business knowledge.
