# Dashboard

## Overview

The Dashboard is the home view for Simple Picker. It displays navigation cards (Order List, Order Import) at the top, and below them a compact stats card showing warehouse progress in a 2×2 matrix: orders pending, orders completed today, orders cancelled today, and orders received today. Stats are informational only (no click-through).

## User Flows

- View navigation cards for Order List and Order Import
- Tap a card to navigate to the corresponding section
- View warehouse stats (orders pending, completed today, cancelled today, received today)
- Stats are display-only; no interaction

## Design Decisions

- Navigation cards use amber accent for icons
- Stats card: 2×2 grid; completed today uses teal for emphasis
- Stone palette for borders and backgrounds

## Data Shapes

**Entities:** DashboardStats, NavCard

**From global entities:** DashboardStats, NavCard

## Components Provided

- `Dashboard` — Main container with navigation cards and stats card

## Callback Props

| Callback     | Triggered When              |
|-------------|-----------------------------|
| `onNavigate`| User taps a navigation card |
