import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StateManagerService {
  private currentUserKey = 'currentUser';
  private userSubject = new BehaviorSubject<any>(this.getUser());

  setUser(user: any): void {
    sessionStorage.setItem(this.currentUserKey, JSON.stringify(user));
    this.userSubject.next(user);
  }

  getUser(): any {
    const data = sessionStorage.getItem(this.currentUserKey);
    return data ? JSON.parse(data) : null;
  }

  getUserObservable() {
    return this.userSubject.asObservable();
  }

  clearUser(): void {
    sessionStorage.removeItem(this.currentUserKey);
    this.userSubject.next(null);
  }
}
