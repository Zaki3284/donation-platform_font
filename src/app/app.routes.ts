import { Routes } from '@angular/router';
import { LoginComponent } from './layouts/login-component/login-component';
import { RegisterComponent } from './layouts/register-component/register-component';
import { HomeComponent } from './layouts/home-component/home-component';
import { DashboardPage } from './pages/dashboard/dashboard';
import { CampaignsPage } from './pages/campaigns/campaigns';
import { DonationsPage } from './pages/donations/donations';
import { MyDonationsPage } from './pages/my-donations/my-donations';
import { StatisticsPage } from './pages/statistics/statistics';
import { UsersPage } from './pages/users/users';
import { CreateCampaignPage } from './pages/create-campaign/create-campaign';
import { NotFound404 } from './pages/not-found404/not-found404';
import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardPage },
      { path: 'campaigns', component: CampaignsPage },
      { path: 'donations', component: DonationsPage },
      { path: 'my-donations', component: MyDonationsPage },
      { path: 'statistics', component: StatisticsPage, canActivate: [adminGuard] },
      { path: 'users', component: UsersPage, canActivate: [adminGuard] },
      { path: 'create-campaign', component: CreateCampaignPage, canActivate: [adminGuard] }
    ]
  },
  { path: '404', component: NotFound404 },
  { path: '**', redirectTo: '404' }
];
