# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Essential Commands

Development workflow commands that must be run before committing:

**Using npm:**
```bash
npm run lint && npm run type-check    # Always run before commits
npm run lint:fix                      # Auto-fix ESLint issues
npm run format                        # Format code with Prettier
npm start                             # Development server
npm run build                         # Production build
npm test                              # Run unit tests
```

**Using yarn:**
```bash
yarn lint && yarn type-check          # Always run before commits
yarn lint:fix                         # Auto-fix ESLint issues
yarn format                           # Format code with Prettier
yarn start                            # Development server
yarn build                            # Production build
yarn test                             # Run unit tests
```

**Component Generation**: ALWAYS use Angular CLI for creating new components:
```bash
ng generate component components/feature-name    # Creates component with proper structure
ng generate service services/service-name        # Creates service with proper patterns
ng generate pipe pipes/pipe-name                 # Creates pipe following conventions
```

## Architecture Overview

This is an **Angular 20 standalone application** showcasing modern best practices with PrimeNG UI components. The architecture follows a signal-based reactive pattern with strict adherence to Angular Style Guide.

### Core Patterns

**Signal-Based State Management**: All components use Angular Signals for reactive state, not traditional properties:
```typescript
// ✅ Correct pattern
searchQuery = signal('');
loading = signal(false);
isDarkMode = computed(() => this.layoutService.appState().darkMode);

// ❌ Avoid traditional patterns
searchQuery = '';
loading = false;
```

**Modern Component Communication**: Use `input()` and `output()` functions instead of decorators:
```typescript
// ✅ Correct
simple = input(false);
themeChanged = output<string>();

// ❌ Avoid
@Input() simple = false;
@Output() themeChanged = new EventEmitter<string>();
```

**Control Flow**: Always use modern `@for`, `@if`, `@switch` syntax:
```html
<!-- ✅ Correct -->
@for (item of items; track item.id) {
  <div>{{ item.name }}</div>
}

<!-- ❌ Avoid -->
<div *ngFor="let item of items">{{ item.name }}</div>
```

### Component Architecture

**Component-per-Folder Structure**: Each component lives in its own folder under `src/app/components/`:
- `app-topbar/` - Navigation with theme controls
- `app-config/` - Theme customization panel  
- `dashboard/` - Business widgets (stats, charts, tables)

**Mandatory Component Patterns**:
- All components MUST use `ChangeDetectionStrategy.OnPush`
- All components MUST be standalone (default in Angular 20)
- Use `inject()` function instead of constructor injection
- Host bindings go in `host` object of `@Component` decorator

### State Management

**LayoutService**: Central state manager using signals for theme/layout state:
- `appState` signal contains theme preferences (preset, primary color, surface, darkMode)
- Components subscribe to state changes via `computed()` 
- State updates trigger `appStateUpdate$` observable for components needing imperative reactions

**Chart Reactivity**: Charts using Chart.js require `ChangeDetectorRef.markForCheck()` after data updates due to OnPush strategy.

### PrimeNG Integration

**Theme System**: Uses `@primeuix/themes` with dynamic preset switching:
- Aura and Lara presets supported
- 16 primary colors + 8 surface themes available
- Dark mode via `.p-dark` CSS class selector

**Component Imports**: Always import PrimeNG modules directly in component `imports` array, not through SharedModule.

### Code Quality Requirements

**ESLint Compliance**: All code must pass `npm run lint` (or `yarn lint`) without errors. Use eslint-disable comments sparingly and only for legitimate API constraints.

**TypeScript Strict Mode**: Full strict mode enabled. Avoid `any` types except for external API constraints (use eslint-disable when necessary).

**Template Bindings**: 
- Use `[class.condition]` instead of `[ngClass]`
- Use `[style.property]` instead of `[ngStyle]`  
- Signal-based two-way binding: `[value]="signal()" (valueChange)="signal.set($event)"`

**Forms**: Prefer Reactive Forms over Template-driven forms for better type safety and testability.

**Images**: Use `NgOptimizedImage` for all static images (does not work with inline base64 images).

### Testing Considerations

Components are optimized for testing with:
- Signals provide predictable state access
- OnPush strategy requires `ChangeDetectorRef` mocking
- Standalone components can be tested in isolation

## Angular MCP Integration

This project follows Angular best practices. When questions arise that are not covered in this CLAUDE.md file:

1. **Use Angular MCP**: If available, consult the Angular MCP (Model Context Protocol) for official Angular guidance
2. **Search Documentation**: Use `mcp__angular-cli__search_documentation` for specific Angular APIs and patterns
3. **Get Best Practices**: Use `mcp__angular-cli__get_best_practices` for the latest Angular recommendations

## Critical Reminders

- **DO NOT** use `@HostBinding` or `@HostListener` decorators - use `host` object instead
- **DO NOT** set `standalone: true` explicitly - it's the default in Angular 20
- **DO NOT** use `mutate()` on signals - always use `set()` or `update()`
- **AVOID** complex logic in templates - keep them simple and readable
- **ALWAYS** use tracking functions with `@for` loops for performance