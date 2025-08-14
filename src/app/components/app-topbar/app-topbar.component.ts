import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from '../../service/layout.service';
import { CommonModule } from '@angular/common';
import { AppConfigComponent } from '../app-config/app-config.component';

@Component({
  selector: 'app-topbar',
  imports: [CommonModule, ButtonModule, StyleClassModule, AppConfigComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-topbar.component.html',
  host: {
    class: 'topbar',
  },
})
export class AppTopbarComponent {
  private readonly layoutService = inject(LayoutService);

  isDarkMode = computed(() => this.layoutService.appState().darkMode);

  toggleDarkMode(): void {
    this.layoutService.appState.update(state => ({
      ...state,
      darkMode: !state.darkMode,
    }));
  }
}
