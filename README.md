# Dynamic Dashboard Widget Application

A dynamic dashboard application built with Next.js, TypeScript, and Tailwind CSS that allows users to add, remove, and search widgets across different categories.

## Features

✅ **Dynamic Widget Management**

- Add widgets dynamically to different categories
- Remove widgets with cross icon
- Search functionality across all widgets

✅ **Category-based Organization**

- CSPM Executive Dashboard
- CWPP Dashboard
- Registry Scan

✅ **Interactive Charts & Visualizations**

- Donut charts for Cloud Accounts and Risk Assessment
- Progress bars for Image vulnerabilities
- Custom SVG-based charts

✅ **Right-side Modal Interface**

- Full-screen height modal
- Tabbed interface (CSPM, CWPP, Image, Ticket)
- Checkbox selection for widgets

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Clone or Download the project**

   ```bash
   cd test-task
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Start Development Server**

   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm start`     | Run production server    |
| `npm run lint`  | Run ESLint               |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── Dashboard.tsx       # Main dashboard component
│   ├── Widget.tsx          # Individual widget with charts
│   ├── AddWidgetModal.tsx  # Right-side modal
│   └── SearchBar.tsx       # Search functionality
├── hooks/
│   └── useDashboard.ts     # Dashboard state management
├── types/
│   └── dashboard.ts        # TypeScript interfaces
└── data/
    └── dashboardData.ts    # Initial dashboard data
```

## Key Features Implementation

### 1. JSON-based Dynamic Configuration

```typescript
// Dashboard data structure
interface DashboardData {
  categories: Category[];
}

interface Category {
  id: string;
  name: string;
  widgets: Widget[];
}
```

### 2. Widget Management

- **Add Widgets**: Click "Add Widget" → Select from tabbed modal → Confirm
- **Remove Widgets**: Click X icon on any widget
- **Search Widgets**: Use search bar to filter across all categories

### 3. State Management

- Local state management using React hooks
- Real-time updates without page refresh
- Persistent widget configuration during session

### 4. UI Components

- **Charts**: Custom SVG donut charts and progress bars
- **Modal**: Right-side slide-out with tabs
- **Responsive**: Works on desktop and mobile
- **Accessible**: ARIA labels and keyboard navigation

## Technology Stack

- **Framework**: Next.js 15.5.2
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useCallback)
- **Charts**: Custom SVG implementations
- **Icons**: Heroicons (SVG)

## Usage Guide

1. **View Dashboard**: See widgets organized by categories
2. **Add Widget**:
   - Click "Add Widget" button in any category
   - Select tab (CSPM, CWPP, Image, Ticket)
   - Check desired widgets
   - Click "Confirm"
3. **Remove Widget**: Click X icon on widget
4. **Search**: Type in search bar to filter widgets
5. **Categories**: Widgets are organized in collapsible sections

## Customization

### Adding New Widget Types

1. Update `dashboardData.ts` with new widget definitions
2. Add chart rendering logic in `Widget.tsx`
3. Update modal options in `AddWidgetModal.tsx`

### Styling Changes

- Modify Tailwind classes in components
- Update `globals.css` for global styles
- Customize colors in `tailwind.config.ts`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- Lightweight SVG charts
- Efficient React re-renders
- Optimized bundle size
- Fast development server

---

**Live Demo**: Start the development server and visit http://localhost:3000
