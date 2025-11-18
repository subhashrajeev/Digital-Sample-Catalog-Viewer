# Digital Sample Catalog Viewer

A modern, full-stack digital catalog viewer for browsing and managing design samples across multiple categories. Built with Next.js, TypeScript, and TailwindCSS.

![Sample Catalog Viewer](https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1200&h=400&fit=crop)

## Features

### 🎨 Catalog Browsing
- **5 Main Categories**: Laminates, Ply, Handles, Hinges, and Finishes
- **Responsive Grid Layout**: Beautiful grid view for desktop, optimized swipe gallery for mobile
- **Category Filtering**: Quick filter by product category with visual pills
- **Advanced Search**: Search across brands, colors, SKUs, and descriptions
- **Price Filtering**: Set minimum and maximum price ranges

### 🔍 Sample Viewer
- **Full-Screen Viewer**: Immersive full-screen experience with zoom capabilities
- **Zoom & Pan**: Powered by react-zoom-pan-pinch for smooth image manipulation
- **Keyboard Navigation**: Arrow keys to navigate, ESC to close
- **Detailed Information**: View brand, SKU, color codes, descriptions, and pricing

### ⚖️ Compare Mode
- **Side-by-Side Comparison**: Compare up to 4 samples simultaneously
- **Visual Grid Layout**: Responsive comparison grid that adapts to screen size
- **Quick Selection**: Toggle compare mode and select samples with visual feedback

### 📥 Export Features
- **PDF Catalog**: Generate detailed PDF catalog with all sample information
- **Printable Sheet**: Create grid-layout PDF sheets for printing
- **JSON Export**: Export sample data from admin panel

### 🔧 Admin Panel
- **Full CRUD Operations**: Create, Read, Update, and Delete samples
- **Visual Table View**: See all samples with thumbnails at a glance
- **Form Validation**: Required field validation for data integrity
- **In-Memory Storage**: Changes stored locally (with export option)

### 📱 Mobile Optimized
- **Touch Gestures**: Swipe to navigate in full-screen viewer
- **Responsive Design**: Optimized layouts for all screen sizes
- **Fast Loading**: Optimized images with Next.js Image component

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Zoom/Pan**: [react-zoom-pan-pinch](https://github.com/prc5/react-zoom-pan-pinch)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **Data Storage**: Static JSON (easily upgradeable to Supabase)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Digital-Sample-Catalog-Viewer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## Project Structure

```
Digital-Sample-Catalog-Viewer/
├── app/                      # Next.js app directory
│   ├── admin/               # Admin panel page
│   │   └── page.tsx
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # React components
│   ├── CatalogGrid.tsx     # Sample grid display
│   ├── CompareMode.tsx     # Comparison view
│   ├── FilterBar.tsx       # Filter controls
│   ├── Header.tsx          # App header
│   └── SampleViewer.tsx    # Full-screen viewer
├── data/                    # Data storage
│   └── samples.json        # Sample catalog data
├── types/                   # TypeScript types
│   └── catalog.ts          # Type definitions
├── utils/                   # Utility functions
│   └── pdfGenerator.ts     # PDF generation
├── public/                  # Static assets
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind config
└── next.config.js          # Next.js config
```

## Data Structure

Each sample in the catalog follows this structure:

```typescript
interface Sample {
  id: string;              // Unique identifier (e.g., "LAM001")
  category: Category;      // "Laminates" | "Ply" | "Handles" | "Hinges" | "Finishes"
  image: string;           // Image URL
  brand: string;           // Brand name
  sku: string;             // Stock keeping unit
  colorCode: string;       // Color name and hex code (e.g., "Walnut Brown #8B4513")
  description: string;     // Detailed description
  cost?: number;           // Optional price
  tags?: string[];         // Optional tags for additional filtering
}
```

## Usage Guide

### Browsing the Catalog

1. **Filter by Category**: Click on category pills to filter samples
2. **Search**: Use the search bar to find specific brands, colors, or SKUs
3. **Filter by Price**: Set minimum and maximum price ranges
4. **View Details**: Click on any sample to open the full-screen viewer

### Using the Sample Viewer

- **Zoom In/Out**: Use the zoom buttons or scroll/pinch gestures
- **Pan**: Click and drag to move around zoomed images
- **Navigate**: Use arrow keys or navigation buttons
- **Close**: Press ESC or click the close button

### Comparing Samples

1. Click "Compare Mode" in the header
2. Select up to 4 samples by clicking on them
3. Selected samples appear with a purple ring
4. View the comparison panel at the bottom
5. Click samples again to deselect
6. Exit compare mode when done

### Downloading Catalogs

1. Click the "Download" button in the header
2. Choose from:
   - **Catalog PDF**: Detailed list with all information
   - **Printable Sheet**: Grid layout for printing

### Admin Panel

Access at `/admin` or click "Admin" in the header.

**Adding a Sample:**
1. Click "Add Sample"
2. Fill in all required fields
3. Click "Add Sample" to save

**Editing a Sample:**
1. Click "Edit" on any row
2. Modify the fields
3. Click "Update Sample"

**Deleting a Sample:**
1. Click "Delete" on any row
2. Confirm the deletion

**Exporting Data:**
1. Click "Export JSON"
2. Save the file
3. Replace `data/samples.json` to persist changes

## Customization

### Adding New Categories

Edit `types/catalog.ts`:
```typescript
export type Category = 'Laminates' | 'Ply' | 'Handles' | 'Hinges' | 'Finishes' | 'YourNewCategory';
```

### Changing Colors

Edit `tailwind.config.ts` to customize the color scheme.

### Modifying Seed Data

Edit `data/samples.json` to add, remove, or modify samples.

## Upgrading to Supabase

To migrate from static JSON to Supabase:

1. **Create a Supabase project** at [supabase.com](https://supabase.com)

2. **Create the samples table:**
   ```sql
   create table samples (
     id text primary key,
     category text not null,
     image text not null,
     brand text not null,
     sku text not null,
     color_code text not null,
     description text not null,
     cost numeric,
     tags text[],
     created_at timestamp with time zone default now()
   );
   ```

3. **Install Supabase client:**
   ```bash
   npm install @supabase/supabase-js
   ```

4. **Create a Supabase client** in `utils/supabase.ts`

5. **Update components** to fetch data from Supabase instead of JSON

## Adding Algolia Search (Optional)

For advanced search capabilities:

1. **Sign up** at [algolia.com](https://www.algolia.com)

2. **Install Algolia:**
   ```bash
   npm install algoliasearch react-instantsearch
   ```

3. **Index your samples** and integrate search components

## Performance Optimization

- Images are automatically optimized by Next.js Image component
- Consider implementing lazy loading for large catalogs
- Use pagination for catalogs with 100+ items
- Optimize images before uploading (recommended size: 800x800px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [Heroicons](https://heroicons.com)
- Built with [Next.js](https://nextjs.org)

---

**Made with ❤️ for designers and material specialists**
