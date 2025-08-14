# PrimeNG Dashboard - Angular 20 Showcase

A modern, responsive dashboard application built with **Angular 20** and **PrimeNG**, showcasing best practices and cutting-edge Angular features. This project demonstrates a complete business dashboard with interactive widgets, theme customization, and modern Angular patterns.

![Angular](https://img.shields.io/badge/Angular-20-red?style=flat&logo=angular)
![PrimeNG](https://img.shields.io/badge/PrimeNG-20.0.0--rc.2-blue?style=flat&logo=primeng)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue?style=flat&logo=typescript)
![Signals](https://img.shields.io/badge/Signals-✅-green)
![Standalone](https://img.shields.io/badge/Standalone%20Components-✅-green)

## 🚀 Features

### 📊 Dashboard Widgets
- **Stats Overview**: Real-time metrics cards (Orders, Users, Revenue, Success Rate)
- **Sales Trend Chart**: Interactive bar chart with Chart.js integration
- **Recent Activity**: Timeline of system activities with status indicators
- **Product Overview**: Sortable, filterable data table with search functionality

### 🎨 Theme System
- **Dark/Light Mode**: Seamless theme switching with CSS transitions
- **Color Customization**: Dynamic primary and surface color themes
- **PrimeNG Themes**: Aura and Lara preset support
- **Responsive Design**: Mobile-first approach with flexible grid layouts

### ⚡ Modern Angular Features
- **Standalone Components**: No NgModules, pure standalone architecture
- **Signals**: Reactive state management with Angular Signals
- **Modern Control Flow**: `@for`, `@if`, `@switch` syntax
- **OnPush Strategy**: Optimized change detection throughout
- **input()/output()**: Modern component communication patterns

## 🏗️ Architecture

### Component Structure
```
src/app/components/
├── app-topbar/           # Navigation bar with theme controls
├── app-footer/           # Application footer
├── app-config/           # Theme customization panel
└── dashboard/
    ├── stats-widget/         # Metrics overview cards
    ├── sales-trend-widget/   # Interactive charts
    ├── recent-activity-widget/ # Activity timeline
    └── product-overview-widget/ # Data table with filtering
```

### Services
- **LayoutService**: Centralized theme and layout state management using Signals

### Best Practices Implemented
- ✅ **Standalone Components** (Angular 20 default)
- ✅ **Signal-based State Management**
- ✅ **Modern Control Flow** (`@for`, `@if`)
- ✅ **OnPush Change Detection Strategy**
- ✅ **Dependency Injection** with `inject()` function
- ✅ **Host Bindings** in component decorators
- ✅ **Class/Style Bindings** (no `ngClass`/`ngStyle`)
- ✅ **TypeScript Strict Mode**
- ✅ **ESLint + Prettier** code quality

## 🛠️ Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 20.x | Core framework |
| PrimeNG | 20.0.0-rc.2 | UI component library |
| PrimeIcons | 7.0.0 | Icon library |
| Chart.js | 4.4.8 | Data visualization |
| RxJS | 7.8.0 | Reactive programming |
| TypeScript | 5.8.3 | Type safety |
| SCSS | Latest | Styling |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Angular CLI 20+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd primeng-quickstart
   ```

2. **Install dependencies**
   
   Using npm:
   ```bash
   npm install
   ```
   
   Using yarn:
   ```bash
   yarn install
   ```

3. **Start development server**
   
   Using npm:
   ```bash
   npm start
   ```
   
   Using yarn:
   ```bash
   yarn start
   ```

4. **Open your browser**
   ```
   http://localhost:4200
   ```

## 📱 Development

### Available Scripts

| npm Command | yarn Command | Description |
|-------------|--------------|-------------|
| `npm start` | `yarn start` | Start development server |
| `npm run build` | `yarn build` | Build for production |
| `npm run test` | `yarn test` | Run unit tests |
| `npm run lint` | `yarn lint` | Run ESLint |
| `npm run lint:fix` | `yarn lint:fix` | Fix ESLint issues |
| `npm run format` | `yarn format` | Format code with Prettier |
| `npm run type-check` | `yarn type-check` | TypeScript type checking |

### Development Workflow

1. **Code Quality**: The project enforces strict linting and formatting
2. **Type Safety**: Full TypeScript strict mode enabled
3. **Testing**: Unit tests with Jasmine/Karma
4. **Hot Reload**: Instant refresh during development

## 🎯 Key Implementations

### Signal-Based State Management
```typescript
// Modern reactive state with signals
searchQuery = signal('');
loading = signal(false);
filteredProducts = signal<Product[]>([]);

// Computed derived state
isDarkMode = computed(() => this.layoutService.appState().darkMode);
```

### Modern Control Flow
```html
<!-- New @for syntax -->
@for (stat of stats; track stat.title) {
  <div class="layout-card">{{ stat.value }}</div>
}

<!-- Modern conditional rendering -->
@if (isDarkMode()) {
  <i class="pi pi-moon"></i>
} @else {
  <i class="pi pi-sun"></i>
}
```

### Component Communication
```typescript
// Modern input/output functions
simple = input(false);
themeChanged = output<string>();
```

## 🎨 Styling & Theming

The application uses PrimeNG's flexible theming system:

- **CSS Custom Properties**: Dynamic theme switching
- **Color Palettes**: 16 primary colors + 8 surface themes
- **Dark Mode**: System-wide dark theme support
- **Responsive**: Mobile-first responsive design
- **Animations**: Smooth transitions and micro-interactions

## 📦 Building for Production

Using npm:
```bash
npm run build
```

Using yarn:
```bash
yarn build
```

The build artifacts will be stored in the `dist/` directory, optimized for production with:
- Tree shaking
- Minification
- Bundle optimization
- Source maps (configurable)

## 🧪 Testing

Using npm:
```bash
npm run test
```

Using yarn:
```bash
yarn test
```

The project includes:
- Unit tests for all components
- Service testing with Angular Testing Utilities
- Type checking validation

## 📋 Project Status

This project represents a **complete, production-ready** Angular 20 application following all current best practices. It serves as both a functional dashboard and a reference implementation for modern Angular development patterns.

### Recent Updates
- ✅ Migrated to Angular 20 standalone components
- ✅ Implemented Signals throughout the application
- ✅ Updated to modern control flow syntax
- ✅ Optimized with OnPush change detection
- ✅ Reorganized to component-per-folder structure
- ✅ Full ESLint/Prettier compliance

## 📚 Learning Resources

This project demonstrates concepts from:
- [Angular Style Guide](https://angular.dev/style-guide)
- [Angular Signals Documentation](https://angular.dev/guide/signals)
- [PrimeNG Documentation](https://primeng.org/)
- [Modern Angular Best Practices](https://angular.dev/best-practices)

## 🤝 Contributing

This project follows Angular and PrimeNG best practices. When contributing:

1. Follow the established component structure
2. Use Signals for state management
3. Implement OnPush change detection
4. Write tests for new features
5. Ensure ESLint/Prettier compliance

## 📄 License

This project is open source and available under the [MIT License](LICENSE).