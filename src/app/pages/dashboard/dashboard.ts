import { Component, inject, OnInit } from '@angular/core';
import { CampaignService } from '../../services/campaign-service';
import { StatisticsService } from '../../services/statistics-service';
import { StateManagerService } from '../../services/state-manager-service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardPage implements OnInit {
  private campaignService = inject(CampaignService);
  private statsService = inject(StatisticsService);
  private state = inject(StateManagerService);

  user = this.state.getUser();
  isAdmin = this.user?.role === 'ADMIN';

  activeCampaignsCount = 0;
  stats: any = null;

  ngOnInit(): void {
    this.campaignService.getActive().subscribe({
      next: (data) => this.activeCampaignsCount = data.length,
      error: () => this.activeCampaignsCount = 0
    });

    if (this.isAdmin) {
      this.statsService.getStats().subscribe({
        next: (data) => this.stats = data,
        error: () => this.stats = null
      });
    }
  }
}
