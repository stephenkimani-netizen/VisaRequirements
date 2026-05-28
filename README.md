# VisaRadar - Global Visa Requirements Intelligence Portal

A modern, visually appealing, highly interactive platform for retrieving real-time visa requirements across 190+ countries.

## Features

✨ **Modern Design**
- Dark-mode default with slate/indigo aesthetic
- Glassmorphic panels with smooth transitions
- Fully responsive mobile-first design
- Animated backgrounds and UI elements

🌍 **Comprehensive Visa Intelligence**
- 190+ countries tracked
- 8+ visa categories and purposes
- Real-time requirements database
- Dynamic fallback generation for unmapped combinations

🔍 **Advanced Search**
- Country of citizenship selector with search
- Target destination selector with filtering
- Visa purpose/type selection (Tourism, Business, Work, Student, Transit)
- Instant results display

📋 **Detailed Results**
- Visa status badge (color-coded: Green/Amber/Red)
- Maximum stay duration
- Processing time estimates
- Complete documentation checklist
- Direct links to official government portals

⚡ **Performance**
- Next.js 14 with React 18
- Optimized rendering with no hydration mismatches
- TypeScript for type safety
- Tailwind CSS for efficient styling
- Smooth animations and transitions

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/stephenkimani-netizen/VisaRequirements.git
cd VisaRequirements
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main application page
│   ├── globals.css         # Global styles and theme
│   └── favicon.ico
├── components/
│   ├── Header.tsx          # Navigation header with status
│   ├── MetricCards.tsx     # Telemetry cards
│   ├── SearchMatrix.tsx    # Country/destination/type selectors
│   └── ResultsDisplay.tsx  # Visa requirements output
├── lib/
│   └── visaData.ts         # Visa requirements matrix & logic
├── public/
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── postcss.config.js
└── package.json
```

## Visa Data Structure

The application uses a structured data matrix containing:

```typescript
interface VisaRequirement {
  status: string;                    // "Visa Required", "Visa on Arrival", etc.
  maxStay: string;                   // "90 Days", "Duration of studies", etc.
  stayCondition: string;             // Additional conditions
  processingTime: string;            // Estimated processing duration
  requirements: string[];            // Array of required documents
  officialLink: string;              // Direct link to government portal
}
```

### Supported Countries (190+)
Includes all UN member states and most territories, including:
- United States, United Kingdom, Germany, Japan
- India, Kenya, Brazil, Australia
- And 180+ more countries

### Supported Visa Types
- **Tourism** - Leisure and sightseeing
- **Business** - Business meetings and conferences
- **Work** - Employment and professional assignments
- **Student** - Educational pursuits
- **Transit** - Airport transit and connections

## Key Components

### Header Component
Displays app branding, navigation, and system status indicator.

### Metric Cards
Shows real-time telemetry:
- Countries Tracked (190+)
- Visa Categories (8+)
- Last Synchronized (Real-time)

### Search Matrix
Centralized control panel with three selectors:
- Country of Citizenship (searchable dropdown)
- Target Destination (searchable dropdown)
- Visa Purpose/Type (select menu)

### Results Display
Comprehensive output including:
- Color-coded status badge
- Maximum stay duration badge
- Documentation checklist with interactive checkboxes
- Direct government portal link

## Styling & Theme

**Color Palette:**
- Primary: Indigo (600-950)
- Secondary: Slate (50-950)
- Status: Green (Exempt), Amber (VoA/eTA), Red (Required)

**Design System:**
- Glassmorphic effects with backdrop blur
- Smooth transitions (300ms duration)
- Custom scrollbar styling
- Responsive grid layouts

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Mobile

## Performance Optimizations

- ✅ Server-side rendering (SSR) via Next.js
- ✅ No hydration mismatch errors
- ✅ Lazy-loaded components
- ✅ Optimized images and assets
- ✅ Minimal JavaScript bundle

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, feature requests, or questions, please open an GitHub issue.

---

**VisaRadar** - Making global visa requirements intelligent and accessible.
