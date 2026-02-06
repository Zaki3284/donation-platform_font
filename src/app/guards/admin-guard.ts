import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StateManagerService } from '../services/state-manager-service';

export const adminGuard: CanActivateFn = () => {
  const state = inject(StateManagerService);
  const router = inject(Router);

  const user = state.getUser();
  if (user && user.role === 'ADMIN') {
    return true;
  }

  router.navigate(['/home/dashboard']);
  return false;
};
