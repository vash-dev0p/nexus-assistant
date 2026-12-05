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
