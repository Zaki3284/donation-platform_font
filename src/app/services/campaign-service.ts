import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CampaignService {
  private http = inject(HttpClient);

  getAll(): Observable<any[]> {
    return this.http.get<any[]>('/campaigns');
  }

  getActive(): Observable<any[]> {
    return this.http.get<any[]>('/campaigns/active');
  }

  create(payload: any): Observable<any> {
    return this.http.post<any>('/campaigns', payload);
  }

  delete(id: string): Observable<any> {
    return this.http.delete<any>(`/campaigns/${id}`);
  }
}
