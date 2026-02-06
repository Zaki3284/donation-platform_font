import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UsersPage implements OnInit {
  private userService = inject(UserService);
  users: any[] = [];

  ngOnInit(): void {
    this.userService.getDonors().subscribe({
      next: (data) => this.users = data,
      error: () => this.users = []
    });
  }
}
