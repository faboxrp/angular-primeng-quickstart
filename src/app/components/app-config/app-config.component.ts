import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, input, PLATFORM_ID, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { $t, updatePreset, updateSurfacePalette } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import { PrimeNG } from 'primeng/config';
import { SelectButtonModule } from 'primeng/selectbutton';
import { Router } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { LayoutService } from '../../service/layout.service';

const presets = {
  Aura,
  Lara,
} as const;

type KeyOfType<T> = keyof T extends infer U ? U : never;

interface SurfacePalette {
  name?: string;
  palette?: Record<string, string>;
}

interface PresetExtension {
  semantic: {
    primary?: Record<string, string>;
    colorScheme?: {
      light?: Record<string, Record<string, string>>;
      dark?: Record<string, Record<string, string>>;
    };
  };
}

@Component({
  selector: 'app-config',
  imports: [
    CommonModule,
    FormsModule,
    SelectButtonModule,
    DrawerModule,
    ToggleSwitchModule,
    RadioButtonModule,
    RippleModule,
    ButtonModule,
  ],
  template: `
    <div class="config-section">
      <div>
        <span class="config-label">Primary</span>
        <div class="config-colors">
          @for (pc of primaryColors(); track pc.name) {
            <button
              type="button"
              [title]="pc.name"
              class="color-button"
              [class.selected]="selectedPrimaryColor() === pc.name"
              [style.backgroundColor]="pc?.palette?.['500']"
              (click)="updateColors($event, 'primary', pc)"
            ></button>
          }
        </div>
      </div>
      <div>
        <span class="config-label">Surface</span>
        <div class="config-colors">
          @for (s of surfaces; track s.name) {
            <button
              type="button"
              [title]="s.name"
              class="color-button"
              [class.selected]="
                selectedSurface()
                  ? selectedSurface() === s.name
                  : isDarkMode()
                  ? s.name === 'zinc'
                  : s.name === 'slate'
              "
              [style.backgroundColor]="s?.palette?.['500']"
              (click)="updateColors($event, 'surface', s)"
            ></button>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'config-panel',
  },
  styles: [`
    .config-section {
      padding: 1rem;
    }
    
    .config-section > div {
      margin-bottom: 1.5rem;
    }
    
    .config-label {
      display: block;
      margin-bottom: 0.75rem;
      font-weight: 600;
      color: var(--p-text-color);
      font-size: 0.875rem;
    }
    
    .config-colors {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    
    .color-button {
      width: 2rem;
      height: 2rem;
      border: 2px solid transparent;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
    }
    
    .color-button:hover {
      transform: scale(1.1);
      border-color: var(--p-surface-400);
    }
    
    .color-button.selected {
      border-color: var(--p-primary-color);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
    }
    
    .color-button.selected::after {
      content: '✓';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-size: 0.75rem;
      font-weight: bold;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }
  `]
})
export class AppConfigComponent implements OnInit {
  simple = input(false);

  private readonly router = inject(Router);
  private readonly config: PrimeNG = inject(PrimeNG);
  private readonly layoutService: LayoutService = inject(LayoutService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly primeng = inject(PrimeNG);

  readonly presets = Object.keys(presets);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.onPresetChange(this.layoutService.appState().preset);
    }
  }

  readonly surfaces: SurfacePalette[] = [
    {
      name: 'slate',
      palette: {
        0: '#ffffff',
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
    },
    {
      name: 'gray',
      palette: {
        0: '#ffffff',
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
        950: '#030712',
      },
    },
    {
      name: 'zinc',
      palette: {
        0: '#ffffff',
        50: '#fafafa',
        100: '#f4f4f5',
        200: '#e4e4e7',
        300: '#d4d4d8',
        400: '#a1a1aa',
        500: '#71717a',
        600: '#52525b',
        700: '#3f3f46',
        800: '#27272a',
        900: '#18181b',
        950: '#09090b',
      },
    },
    {
      name: 'neutral',
      palette: {
        0: '#ffffff',
        50: '#fafafa',
        100: '#f5f5f5',
        200: '#e5e5e5',
        300: '#d4d4d4',
        400: '#a3a3a3',
        500: '#737373',
        600: '#525252',
        700: '#404040',
        800: '#262626',
        900: '#171717',
        950: '#0a0a0a',
      },
    },
    {
      name: 'stone',
      palette: {
        0: '#ffffff',
        50: '#fafaf9',
        100: '#f5f5f4',
        200: '#e7e5e4',
        300: '#d6d3d1',
        400: '#a8a29e',
        500: '#78716c',
        600: '#57534e',
        700: '#44403c',
        800: '#292524',
        900: '#1c1917',
        950: '#0c0a09',
      },
    },
    {
      name: 'soho',
      palette: {
        0: '#ffffff',
        50: '#ececec',
        100: '#dedfdf',
        200: '#c4c4c6',
        300: '#adaeb0',
        400: '#97979b',
        500: '#7f8084',
        600: '#6a6b70',
        700: '#55565b',
        800: '#3f4046',
        900: '#2c2c34',
        950: '#16161d',
      },
    },
    {
      name: 'viva',
      palette: {
        0: '#ffffff',
        50: '#f3f3f3',
        100: '#e7e7e8',
        200: '#cfd0d0',
        300: '#b7b8b9',
        400: '#9fa1a1',
        500: '#87898a',
        600: '#6e7173',
        700: '#565a5b',
        800: '#3e4244',
        900: '#262b2c',
        950: '#0e1315',
      },
    },
    {
      name: 'ocean',
      palette: {
        0: '#ffffff',
        50: '#fbfcfc',
        100: '#F7F9F8',
        200: '#EFF3F2',
        300: '#DADEDD',
        400: '#B1B7B6',
        500: '#828787',
        600: '#5F7274',
        700: '#415B61',
        800: '#29444E',
        900: '#183240',
        950: '#0c1920',
      },
    },
  ];

  selectedPrimaryColor = computed(() => {
    return this.layoutService.appState().primary;
  });

  selectedPreset = computed(() => this.layoutService.appState().preset);

  isDarkMode = computed(() => this.layoutService.appState().darkMode);

  selectedSurface = computed(() => this.layoutService.appState().surface);

  primaryColors = computed<SurfacePalette[]>(() => {
    const presetPalette =
      presets[this.layoutService.appState().preset as KeyOfType<typeof presets>]
        .primitive;
    const colors = [
      'emerald',
      'green',
      'lime',
      'orange',
      'amber',
      'yellow',
      'teal',
      'cyan',
      'sky',
      'blue',
      'indigo',
      'violet',
      'purple',
      'fuchsia',
      'pink',
      'rose',
    ];
    const palettes: SurfacePalette[] = [];

    colors.forEach((color) => {
      palettes.push({
        name: color,
        palette: presetPalette?.[
          color as KeyOfType<typeof presetPalette>
        ] as SurfacePalette['palette'],
      });
    });

    return palettes;
  });

  getPresetExt(): PresetExtension {
    const color: SurfacePalette =
      this.primaryColors().find(
        (c) => c.name === this.selectedPrimaryColor()
      ) || {};

    if (color.name === 'noir') {
      return {
        semantic: {
          primary: {
            50: '{surface.50}',
            100: '{surface.100}',
            200: '{surface.200}',
            300: '{surface.300}',
            400: '{surface.400}',
            500: '{surface.500}',
            600: '{surface.600}',
            700: '{surface.700}',
            800: '{surface.800}',
            900: '{surface.900}',
            950: '{surface.950}',
          },
          colorScheme: {
            light: {
              primary: {
                color: '{primary.950}',
                contrastColor: '#ffffff',
                hoverColor: '{primary.800}',
                activeColor: '{primary.700}',
              },
              highlight: {
                background: '{primary.950}',
                focusBackground: '{primary.700}',
                color: '#ffffff',
                focusColor: '#ffffff',
              },
            },
            dark: {
              primary: {
                color: '{primary.50}',
                contrastColor: '{primary.950}',
                hoverColor: '{primary.200}',
                activeColor: '{primary.300}',
              },
              highlight: {
                background: '{primary.50}',
                focusBackground: '{primary.300}',
                color: '{primary.950}',
                focusColor: '{primary.950}',
              },
            },
          },
        },
      };
    } else {
      return {
        semantic: {
          primary: color.palette,
          colorScheme: {
            light: {
              primary: {
                color: '{primary.500}',
                contrastColor: '#ffffff',
                hoverColor: '{primary.600}',
                activeColor: '{primary.700}',
              },
              highlight: {
                background: '{primary.50}',
                focusBackground: '{primary.100}',
                color: '{primary.700}',
                focusColor: '{primary.800}',
              },
            },
            dark: {
              primary: {
                color: '{primary.400}',
                contrastColor: '{surface.900}',
                hoverColor: '{primary.300}',
                activeColor: '{primary.200}',
              },
              highlight: {
                background:
                  'color-mix(in srgb, {primary.400}, transparent 84%)',
                focusBackground:
                  'color-mix(in srgb, {primary.400}, transparent 76%)',
                color: 'rgba(255,255,255,.87)',
                focusColor: 'rgba(255,255,255,.87)',
              },
            },
          },
        },
      };
    }
  }

  updateColors(event: Event, type: string, color: SurfacePalette): void {
    if (type === 'primary') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.layoutService.appState.update((state: any) => ({
        ...state,
        primary: color.name || 'emerald',
      }));
    } else if (type === 'surface') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.layoutService.appState.update((state: any) => ({
        ...state,
        surface: color.name,
      }));
    }
    this.applyTheme(type, color);

    event.stopPropagation();
  }

  applyTheme(type: string, color: SurfacePalette): void {
    if (type === 'primary') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      updatePreset(this.getPresetExt() as any);
    } else if (type === 'surface') {
      updateSurfacePalette(color.palette);
    }
  }

  onPresetChange(event: string): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.layoutService.appState.update((state: any) => ({
      ...state,
      preset: event,
    }));
    const preset = presets[event as KeyOfType<typeof presets>];
    const surfacePalette = this.surfaces.find(
      (s) => s.name === this.selectedSurface()
    )?.palette;
    $t()
      .preset(preset)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .preset(this.getPresetExt() as any)
      .surfacePalette(surfacePalette)
      .use({ useDefaultOptions: true });
  }

  toggleDarkMode(): void {
    this.executeDarkModeToggle();
  }

  executeDarkModeToggle(): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.layoutService.appState.update((state: any) => ({
      ...state,
      darkMode: !state.darkMode,
    }));
  }
}