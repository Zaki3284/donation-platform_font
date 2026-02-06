import { Component, inject, OnInit } from '@angular/core';
import { CampaignService } from '../../services/campaign-service';

@Component({
  selector: 'app-campaigns',
  imports: [],
  templateUrl: './campaigns.html',
  styleUrl: './campaigns.css',
})
export class CampaignsPage implements OnInit {
  private campaignService = inject(CampaignService);
  campaigns: any[] = [];

  ngOnInit(): void {
    this.campaignService.getAll().subscribe({
      next: (data) => this.campaigns = data,
      error: () => this.campaigns = []
    });
  }
}
