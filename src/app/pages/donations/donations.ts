import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CampaignService } from '../../services/campaign-service';
import { DonationService } from '../../services/donation-service';
import { SuccessMessage } from '../../components/success-message/success-message';
import { DangerMessage } from '../../components/danger-message/danger-message';

@Component({
  selector: 'app-donations',
  imports: [ReactiveFormsModule, SuccessMessage, DangerMessage],
  templateUrl: './donations.html',
  styleUrl: './donations.css',
})
export class DonationsPage implements OnInit {
  private fb = inject(FormBuilder);
  private campaignService = inject(CampaignService);
  private donationService = inject(DonationService);

  campaigns: any[] = [];
  successMsg = '';
  errorMsg = '';

  form = this.fb.group({
    campaignId: ['', [Validators.required]],
    amount: [null, [Validators.required, Validators.min(1)]]
  });

  ngOnInit(): void {
    this.campaignService.getAll().subscribe({
      next: (data) => this.campaigns = data,
      error: () => this.campaigns = []
    });
  }

  submit(): void {
    this.successMsg = '';
    this.errorMsg = '';

    if (this.form.valid) {
      this.donationService.create(this.form.value).subscribe({
        next: () => {
          this.successMsg = 'Don enregistré avec succès.';
          this.form.reset();
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Échec lors du don.';
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}
