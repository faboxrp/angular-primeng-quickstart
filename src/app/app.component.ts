import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AppTopbarComponent } from './components/app-topbar/app-topbar.component';
import { StatsWidgetComponent } from './components/dashboard/stats-widget/stats-widget.component';
import { SalesTrendWidgetComponent } from './components/dashboard/sales-trend-widget/sales-trend-widget.component';
import { RecentActivityWidgetComponent } from './components/dashboard/recent-activity-widget/recent-activity-widget.component';
import { ProductOverviewWidgetComponent } from './components/dashboard/product-overview-widget/product-overview-widget.component';
import { AppFooterComponent } from './components/app-footer/app-footer.component';

@Component({
  selector: 'app-root',
  imports: [
    AppTopbarComponent,
    StatsWidgetComponent,
    SalesTrendWidgetComponent,
    RecentActivityWidgetComponent,
    ProductOverviewWidgetComponent,
    AppFooterComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
