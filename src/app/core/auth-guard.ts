// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';


import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Auth} from './services/auth';


@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  // constructor(private router: Router) {}

  // canActivate(): boolean {
  //   const isLoggedIn = !!localStorage.getItem('token');

  //   if (!isLoggedIn) {
  //     this.router.navigate(['/auth/login']);
  //     return false;
  //   }

  //   return true;
  // }


  constructor(private auth: Auth, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    const allowedRoles = route.data['roles'];
    const userRole = this.auth.getUserRole();

    if (allowedRoles && !allowedRoles.includes(userRole)) {
      this.router.navigate(['/dashboard']);
      return false;
    }

    return true;
  }


}
