import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CampaignService } from '../../services/campaign-service';
import { SuccessMessage } from '../../components/success-message/success-message';
import { DangerMessage } from '../../components/danger-message/danger-message';

@Component({
  selector: 'app-create-campaign',
  imports: [ReactiveFormsModule, SuccessMessage, DangerMessage],
  templateUrl: './create-campaign.html',
  styleUrl: './create-campaign.css',
})
export class CreateCampaignPage {
  private fb = inject(FormBuilder);
  private campaignService = inject(CampaignService);

  successMsg = '';
  errorMsg = '';

  form = this.fb.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required]],
    goalAmount: [null, [Validators.required, Validators.min(1)]],
    startDate: ['', [Validators.required]],
    endDate: ['', [Validators.required]],
    status: ['ACTIVE', [Validators.required]]
  });

  submit(): void {
    this.successMsg = '';
    this.errorMsg = '';

    if (this.form.valid) {
      this.campaignService.create(this.form.value).subscribe({
        next: () => {
          this.successMsg = 'Campagne créée avec succès.';
          this.form.reset({ status: 'ACTIVE' });
        },
        error: (err) => {
          this.errorMsg = err.error?.message || 'Échec de création.';
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}
