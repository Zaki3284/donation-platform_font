import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DonationService {
  private http = inject(HttpClient);

  create(payload: any): Observable<any> {
    return this.http.post<any>('/donations', payload);
  }

  getMyDonations(): Observable<any[]> {
    return this.http.get<any[]>('/donations/my');
  }
}
