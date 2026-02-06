import { Component, inject, OnInit } from '@angular/core';
import { StatisticsService } from '../../services/statistics-service';

@Component({
  selector: 'app-statistics',
  imports: [],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class StatisticsPage implements OnInit {
  private statsService = inject(StatisticsService);
  stats: any = null;

  ngOnInit(): void {
    this.statsService.getStats().subscribe({
      next: (data) => this.stats = data,
      error: () => this.stats = null
    });
  }
}
