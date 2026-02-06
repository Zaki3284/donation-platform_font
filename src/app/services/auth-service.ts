import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError, of } from 'rxjs';
import { StateManagerService } from './state-manager-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private stateManager = inject(StateManagerService);

  private tokenKey = 'auth_token';
  private errorSubject = new BehaviorSubject<string | null>(null);

  error$ = this.errorSubject.asObservable();

  login(user: { email: string; password: string }): Observable<any> {
    this.clearError();

    return this.http.post<any>('/auth/login', user).pipe(
      tap(response => {
        if (response.token) {
          sessionStorage.setItem(this.tokenKey, response.token);
        }
        this.stateManager.setUser(response.user || response);
      }),
      catchError(error => {
        const message = error.error?.message || "Echec de connexion. Veuillez reessayer.";
        this.errorSubject.next(message);
        return throwError(() => error);
      })
    );
  }

  register(user: { name: string; email: string; password: string }): Observable<any> {
    this.clearError();

    return this.http.post<any>('/auth/register', user).pipe(
      tap(response => {
        if (response.token) {
          sessionStorage.setItem(this.tokenKey, response.token);
        }
        this.stateManager.setUser(response.user || response);
      }),
      catchError(error => {
        const message = error.error?.message || "Echec d'inscription. Veuillez reessayer.";
        this.errorSubject.next(message);
        return throwError(() => error);
      })
    );
  }

  logout(): Observable<any> {
    this.clearLocalSession();
    return of(true);
  }

  private clearLocalSession(): void {
    sessionStorage.removeItem(this.tokenKey);
    this.stateManager.clearUser();
    this.clearError();
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  clearError(): void {
    this.errorSubject.next(null);
  }
}
