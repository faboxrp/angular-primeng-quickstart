import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';

interface StatItem {
  title: string;
  icon: string;
  value: string;
  subtitle: string;
}

@Component({
  selector: 'app-stats-widget',
  imports: [CommonModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (stat of stats; track stat.title) {
      <div class="layout-card">
        <div class="stats-header">
          <span class="stats-title">
            {{ stat.title }}
          </span>
          <span class="stats-icon-box">
            <i class="pi" [class]="stat.icon"></i>
          </span>
        </div>
        <div class="stats-content">
          <div class="stats-value">
            {{ stat.value }}
          </div>
          <div class="stats-subtitle">
            {{ stat.subtitle }}
          </div>
        </div>
      </div>
    }
  `,
  host: {
    class: 'stats',
  },
})
export class StatsWidgetComponent {
  readonly stats: StatItem[] = [
    {
      title: 'Total Orders',
      icon: 'pi-shopping-cart',
      value: '1,234',
      subtitle: 'Last 7 days',
    },
    {
      title: 'Active Users',
      icon: 'pi-users',
      value: '2,573',
      subtitle: 'Last 7 days',
    },
    {
      title: 'Revenue',
      icon: 'pi-dollar',
      value: '$45,200',
      subtitle: 'Last 7 days',
    },
    {
      title: 'Success Rate',
      icon: 'pi-chart-line',
      value: '95%',
      subtitle: 'Last 7 days',
    },
  ];
}
