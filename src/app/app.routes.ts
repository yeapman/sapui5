// import { Routes } from '@angular/router';
// import {AppComponent} from './app.component';
// import {DashboardComponent} from './dashboard/dashboard.component';
// import {RegistrationComponent} from './registration/registration.component';
//
// export const routes: Routes = [
//   { path: '', component: AppComponent },
//   { path: 'dashboard', component: DashboardComponent },
//   { path: 'register', component: RegistrationComponent },
// ];
// Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardComponent} from './dashboard/dashboard.component';
import {RegistrationComponent} from './registration/registration.component';
import {LoginComponent} from './login/login.component';
// Services
// import { AuthGuardLogin } from './services/auth-guard-login.service';
// import { AuthGuardAdmin } from './services/auth-guard-admin.service';
// // Components
// import { CatsComponent } from './cats/cats.component';
// import { AboutComponent } from './about/about.component';
// import { RegisterComponent } from './register/register.component';
// import { LoginComponent } from './login/login.component';
// import { LogoutComponent } from './logout/logout.component';
// import { AccountComponent } from './account/account.component';
// import { AdminComponent } from './admin/admin.component';
// import { NotFoundComponent } from './not-found/not-found.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'register', component: RegistrationComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '/notfound' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}
