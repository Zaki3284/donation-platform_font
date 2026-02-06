import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar-component/navbar-component';
import { SidebarComponent } from '../sidebar-component/sidebar-component';
import { StateManagerService } from '../../services/state-manager-service';

@Component({
  selector: 'app-home-component',
  imports: [RouterOutlet, NavbarComponent, SidebarComponent],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit {
  stateManager = inject(StateManagerService);

  ngOnInit(): void {
    const currentUser = this.stateManager.getUser();
    console.log('Utilisateur courant:', currentUser);
  }
}
