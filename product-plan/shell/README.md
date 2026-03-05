# Application Shell

## Overview

Minimal header shell for Simple Picker. The app uses Dashboard as home with cards that link to Order List and Order Import. Picking View is accessed by selecting an order from the Order List. The user menu (top right) provides Language selection, Password change, and Logout — no separate Preferences section.

## Navigation Structure

- Dashboard (Home) → Default view with cards
- Order List → Browse and manage orders
- Order Import → Load orders from JSON
- Picking View → Accessed via Order List (select order)

## User Menu

Location: Top right of the header.

Contents:
- User avatar and name
- Language (submenu: English, Spanish, Portuguese)
- Password change
- Logout

## Components Provided

- `AppShell` — Main layout wrapper
- `MainNav` — App title/logo linking to Dashboard
- `UserMenu` — User avatar and dropdown (Language, Password change, Logout)
