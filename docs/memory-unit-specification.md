# Memory Unit Specification

## Memory Unit v0.6.1

A Memory Unit is the fundamental element of Nexus Memory.

---

## Fields

### id

Unique identifier.

### title

Human-readable title.

Future versions may allow AI-generated titles.

### coreThought

Primary insight or summary of the memory.

Future versions will generate this automatically using AI.

### content

Full memory content.

### inputMethod

Allowed values:

- manual
- voice

### createdAt

Creation timestamp.

### updatedAt

Last modification timestamp.

---

## Future Fields

### latitude

GPS latitude.

### longitude

GPS longitude.

### locationName

Human-readable location.

Example:

Tbilisi, Georgia

### audioFile

Voice recording attached to memory.

### shareLink

Public or private sharing link.

---

## Memory Unit Operations (v0.7.0)

### Creation

Memory Units are created through a two-step process:

1. Enter Memory Title.
2. Enter Memory Content.

The Memory Unit is saved after both steps are completed.

### Reading

Memory Reader displays:

- Memory Title
- Memory Content
- Core Thought (when available)
- Input Method
- Creation Date
- Current / Total Memory Position

### Editing

Memory editing is currently performed through Telegram chat messages.

The new content replaces the existing Memory Unit content.

The editing interface includes:

- Editing Limitation Notice
- View Updated Memory
- Cancel Editing

Advanced text editing is planned for Nexus Mini App.

### Deletion

Memory Units can be deleted through Memory Reader.

### Navigation

Memory Reader is shared by:

- Memory Search
- Memory Timeline

The navigation system preserves the source context when
returning from Memory Reader.