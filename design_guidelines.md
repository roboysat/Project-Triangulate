# Design Guidelines for NCB Intelligence Dashboard

## Design Approach
**System-Based Approach**: Using a specialized government/enterprise design system inspired by law enforcement and intelligence interfaces. This is a utility-focused application prioritizing functionality, data clarity, and professional authority.

## Core Design Principles
- **Authority & Trust**: Professional government interface conveying security and reliability
- **Data-First**: Information hierarchy optimized for intelligence analysis
- **Dark Operations**: Dark theme reflecting serious, professional law enforcement context
- **Minimal Distraction**: Clean, focused interface supporting critical decision-making

## Color Palette

### Dark Mode (Primary)
- **Background**: 220 13% 9% (deep navy-black)
- **Surface**: 220 13% 12% (elevated dark surfaces)
- **Primary**: 220 91% 65% (professional blue for NCB branding)
- **Critical Alert**: 0 84% 60% (red for NIDAAN matches and urgent alerts)
- **Success/Safe**: 142 71% 45% (green for verified/safe indicators)
- **Warning**: 38 92% 50% (amber for caution states)
- **Text Primary**: 220 13% 95% (high contrast white)
- **Text Secondary**: 220 9% 70% (muted text)
- **Border**: 220 13% 20% (subtle borders and dividers)

## Typography
- **Primary Font**: Inter (Google Fonts) - clean, professional, excellent readability
- **Headings**: Inter 600 (Semi-bold) for dashboard titles and section headers
- **Body**: Inter 400 (Regular) for content and data
- **Monospace**: Inter 500 (Medium) for technical data, IDs, and timestamps
- **Font Scale**: text-sm to text-2xl range, emphasizing hierarchy

## Layout System
**Tailwind Spacing**: Consistent use of 2, 4, 6, 8, 12, 16 units
- **Micro spacing**: p-2, m-2 for tight elements
- **Standard spacing**: p-4, gap-4, m-6 for normal content
- **Section spacing**: p-8, my-12 for major layout divisions
- **Container margins**: p-16 for page-level spacing

## Component Library

### Navigation & Header
- Dark header with NCB logo and national emblem
- Breadcrumb navigation for context
- User profile and security indicators

### Data Displays
- **Cards**: Dark background with subtle borders, rounded-lg
- **Tables**: Striped rows, sortable headers, hover states
- **Metrics**: Large numbers with contextual indicators
- **Alerts**: Color-coded priority system with icons

### Interactive Elements
- **Buttons**: Primary (blue), Critical (red), Secondary (gray outlines)
- **Forms**: Dark inputs with blue focus rings
- **Modals**: Full-screen overlays for network visualization
- **Progress**: Linear progress bars for loading states

### Network Visualization
- **Nodes**: Color-coded by threat level and entity type
- **Connections**: Weighted lines indicating relationship strength
- **Interactive**: Zoom, pan, and click-to-focus capabilities

## Animations
**Minimal & Purposeful**:
- Smooth page transitions (300ms ease-in-out)
- Loading states with progress indication
- Subtle hover effects on interactive elements
- Modal fade-in/out transitions
- **NO** distracting animations that could interfere with critical analysis

## Images
**Professional Government Iconography**:
- NCB official logo in header
- Indian national emblem for authority
- Security/shield icons for verification states
- Network diagram placeholder for visualization demo
- **No Hero Image**: This is a functional dashboard, not a marketing interface

## Special Considerations
- **Security Indicators**: Visual cues for classification levels and access permissions
- **Real-time Updates**: Subtle indicators for live data feeds
- **Print Compatibility**: Ensure reports can be generated and printed effectively
- **High Contrast**: Accessibility-compliant contrast ratios for extended use

This design creates a professional, authoritative intelligence platform that balances sophisticated functionality with government-appropriate visual treatment.