import { Component, inject, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../../../service/layout.service';
import { debounceTime, Subscription } from 'rxjs';

interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

interface ChartDataset {
  type: string;
  label: string;
  backgroundColor: string;
  data: number[];
  barThickness: number;
  borderRadius?: {
    topLeft: number;
    topRight: number;
  };
}

interface ChartOptions {
  maintainAspectRatio: boolean;
  responsive: boolean;
  plugins: {
    legend: {
      position: string;
    };
  };
  scales: {
    x: {
      stacked: boolean;
      grid: {
        color: string;
        borderColor: string;
      };
    };
    y: {
      stacked: boolean;
      grid: {
        color: string;
        borderColor: string;
        drawTicks: boolean;
      };
    };
  };
}

@Component({
  selector: 'app-sales-trend-widget',
  imports: [CommonModule, ChartModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chart-header">
      <span class="chart-title">Sales Trend</span>
    </div>
    <div class="chart-content">
      <p-chart type="bar" height="300px" [data]="chartData" [options]="chartOptions" />
    </div>
  `,
  host: {
    class: 'layout-card col-item-2',
  },
})
export class SalesTrendWidgetComponent implements OnInit, OnDestroy {
  private readonly layoutService = inject(LayoutService);
  private readonly cdr = inject(ChangeDetectorRef);
  private subscription!: Subscription;

  chartData!: ChartData;
  chartOptions!: ChartOptions;

  selectedRevenueMonth = { name: 'January - July 2021', code: '0' };

  revenueMonth = [
    { name: 'January - July 2021', code: '0' },
    { name: 'August - December 2020', code: '1' },
  ];

  ngOnInit(): void {
    this.initChart();
    this.subscription = this.layoutService.appStateUpdate$.pipe(debounceTime(25)).subscribe(() => {
      this.initChart();
      this.cdr.markForCheck();
    });
  }

  private initChart(): void {
    const documentStyle = getComputedStyle(document.documentElement);

    this.chartData = {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: [
        {
          type: 'bar',
          label: 'Subscriptions',
          backgroundColor: documentStyle.getPropertyValue('--p-primary-400'),
          data: [4000, 10000, 15000, 4000],
          barThickness: 32,
        },
        {
          type: 'bar',
          label: 'Advertising',
          backgroundColor: documentStyle.getPropertyValue('--p-primary-300'),
          data: [2100, 8400, 2400, 7500],
          barThickness: 32,
        },
        {
          type: 'bar',
          label: 'Affiliate',
          backgroundColor: documentStyle.getPropertyValue('--p-primary-200'),
          data: [4100, 5200, 3400, 7400],
          borderRadius: {
            topLeft: 8,
            topRight: 8,
          },
          barThickness: 32,
        },
      ],
    };

    this.chartOptions = {
      maintainAspectRatio: false,
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
      },
      scales: {
        x: {
          stacked: true,
          grid: {
            color: 'transparent',
            borderColor: 'transparent',
          },
        },
        y: {
          stacked: true,
          grid: {
            color: 'transparent',
            borderColor: 'transparent',
            drawTicks: false,
          },
        },
      },
    };
  }

  changeRevenueChart(event: { value: { code: string } }): void {
    const dataSet1 = [
      [37, 34, 21, 27, 10, 18, 15],
      [31, 27, 30, 37, 23, 29, 20],
      [21, 7, 13, 3, 19, 11, 6],
      [47, 31, 35, 20, 46, 39, 25],
    ];
    const dataSet2 = [
      [31, 27, 30, 37, 23, 29, 20],
      [47, 31, 35, 20, 46, 39, 25],
      [37, 34, 21, 27, 10, 18, 15],
      [21, 7, 13, 3, 19, 11, 6],
    ];

    if (event.value.code === '1') {
      this.chartData.datasets[0].data = dataSet2[parseInt('0')];
      this.chartData.datasets[1].data = dataSet2[parseInt('1')];
      this.chartData.datasets[2].data = dataSet2[parseInt('2')];
      this.chartData.datasets[3].data = dataSet2[parseInt('3')];
    } else {
      this.chartData.datasets[0].data = dataSet1[parseInt('0')];
      this.chartData.datasets[1].data = dataSet1[parseInt('1')];
      this.chartData.datasets[2].data = dataSet1[parseInt('2')];
      this.chartData.datasets[3].data = dataSet1[parseInt('3')];
    }
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
