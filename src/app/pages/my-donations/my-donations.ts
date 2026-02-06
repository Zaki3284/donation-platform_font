import { Component, inject, OnInit } from '@angular/core';
import { DonationService } from '../../services/donation-service';

@Component({
  selector: 'app-my-donations',
  imports: [],
  templateUrl: './my-donations.html',
  styleUrl: './my-donations.css',
})
export class MyDonationsPage implements OnInit {
  private donationService = inject(DonationService);
  donations: any[] = [];

  ngOnInit(): void {
    this.donationService.getMyDonations().subscribe({
      next: (data) => this.donations = data,
      error: () => this.donations = []
    });
  }
}
