# Simple Picker - A small project for experimenting with SDD methodology

**Simple Picker** is a small experimental project built to explore **Spec Driven Development (SDD)** and AI-assisted software engineering workflows.  

This repository should be understood as a **sandbox for learning and experimentation**, not as a production-ready system. Its main goal is to demonstrate how a complete application can be designed, specified, and implemented using an SDD methodology supported by AI agents.  

The project was developed while experimenting with tools such as **Design OS** and **Agent OS**, using AI coding assistants to generate and evolve the application from structured specifications.  

https://github.com/buildermethods/design-os  
https://github.com/buildermethods/agent-os  

A detailed narrative of the experiment can be found in the **article** included in this repository:  

**`From zero to hero - With SDD superpowers.md`**  

It explains:  

- The motivation behind the project
- How SDD was applied
- How AI agents interacted with the specifications
- Lessons learned during development

---

# Project Goals

This repository serves as a **practical exploration of Spec Driven Development (SDD)**.  

The goals of the project are:  

- Experiment with **SDD workflows in a real application**
- Explore how **AI agents can implement software from structured specifications**
- Understand how **procedures and context management influence AI-generated code**
- Evaluate how product-level specifications translate into a working system

---

# What is Simple Picker?

**Simple Picker** is a lightweight warehouse order-picking application.  

It guides operators through the process of fulfilling orders by navigating warehouse locations and validating products through barcode scanning.  

The system includes:  

- Order lifecycle management
- Concurrent guided picking workflows, for multiple operators simultaneouslly
- Dashboard monitoring
- Order import via JSON
- Basic user authentication
- Localization support

The application was intentionally designed to include **frontend, backend, and persistence layers**, making it a realistic but manageable test case.  

---

# Simple Picker Functionalities

### Order Management
- View orders by lifecycle status:
  - Pending
  - In progress
  - Cancelled
  - Served
- Take ownership of orders
- Resume unfinished orders
- Cancel orders with confirmation

### Picking Workflow
- Guided picking line by line
- Location-based navigation
- Barcode validation
- Quantity tracking per line
- Completion or pause of orders

### Dashboard
- Real-time overview of warehouse activity
- Orders pending
- Orders completed today
- Orders cancelled today
- Orders received today

### Order Import
- Load orders using JSON files
- Import order metadata and order lines
- Support different picking strategies

### User Features
- Basic authentication
- User management
- Localization support

---

# Architecture Overview

The application follows a **client–server architecture** based on the **PERN stack**:  

- **PostgreSQL** – persistence layer  
- **Express** – backend API  
- **React** – frontend application  
- **Node.js** – runtime environment  

Additional characteristics:  

- REST-style API communication
- JSON-based data exchange
- Responsive UI designed for handheld devices (PDAs / smartphones)
- Modular frontend components

**The architecture intentionally remains simple**, as the main purpose of the project is to explore the **SDD workflow**, not to showcase complex infrastructure.  

---

# Repository Structure

The repository contains two main elements:  

1. The **application code**
2. The **SDD specifications and documentation**

Below is an overview of the most important directories. This overview emphasizes specification and AI-driven collaboration artifacts rather than application code.  

### Specification and planning

| Directory | Purpose |
|-----------|---------|
| **`agent-os/`** | Core spec system (Agent OS). Holds product definition, feature specs, and indexed standards. |
| **`agent-os/product/`** | Product layer: mission, roadmap, tech stack. |
| **`agent-os/specs/`** | Feature specs in timestamped folders (`2026-03-03-phase-3-authentication/`, etc.). Each spec includes `plan.md`, `shape.md`, `standards.md`, `references.md`. |
| **`agent-os/standards/`** | Shared standards (api, global, javascript, testing), indexed in `index.yml`. |
| **`section-implementation-plans/`** | Section-level plans for UI sections (shell, order list, picking view, dashboard, order import) and phases (data persistence, auth). |

### AI-driven logs and commands

| Directory | Purpose |
|-----------|---------|
| **`conversation-logs/`** | Exported Cursor AI sessions: standards discovery, section implementation, phase specs, and bug-fix flows. |
| **`.claude/commands/agent-os/`** | Reusable commands for Agent OS (discover-standards, shape-spec, plan-product, inject-standards, index-standards). |

### Application code

- **`client/`** — React frontend (sections, services, components, locales).
- **`server/`** — Express backend, routes, DB migrations.
- Root sample data: `example-orders-data-for-import.json`, usable for importing orders in the solution.

---

# Detailed Installation and Setup

For a complete installation guide, environment setup, and configuration details, please refer to:  

**`docs/installation.md`**  

This document contains:  

- Required tools
- Environment configuration
- Database setup
- Docker usage (if applicable)

---

# Disclaimer

This project is **not intended for production use**. It is a **learning sandbox** created to explore:  

- Spec Driven Development
- AI-assisted software engineering
- Structured specification workflows

Expect rough edges, experimental patterns, and evolving documentation.  

---

# License

MIT License, included in the file:  

**`LICENSE.md`**  

---

### Created by Ricardo Samaniego
