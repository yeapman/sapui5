// Angular
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
// import { JwtModule } from '@auth0/angular-jwt';
// Modules
// import { AppRoutingModule } from './app-routing.module';
// import { SharedModule } from './shared/shared.module';
// // Services
// import { CatService } from './services/cat.service';
// import { UserService } from './services/user.service';
// import { AuthService } from './services/auth.service';
// import { AuthGuardLogin } from './services/auth-guard-login.service';
// import { AuthGuardAdmin } from './services/auth-guard-admin.service';
// Components
import { AppComponent } from './app.component';
import {AppRoutingModule} from './app.routes';
import {DashboardComponent} from './dashboard/dashboard.component';
import {RegistrationComponent} from './registration/registration.component';
import {CommonModule, NgClass} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {BrowserModule} from '@angular/platform-browser';
import {UserService} from './services/user.service';
import {
  HttpClient,
  HttpHandler,
  provideHttpClient,
  withInterceptorsFromDi
} from '@angular/common/http';
import {AuthService} from './services/auth.service';
import {LoginComponent} from './login/login.component';
import {JwtModule} from '@auth0/angular-jwt';
import {StrainsComponent} from './strains/strains.component';
import {ProductService} from './services/products.service';
import {RatingFilterPipe} from './pipe/rating-filter.pipe';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {ErrorService} from './services/error.service';
import {ErrorModalComponent} from '../shared/error-modal/error-modal.component';

import {ReviewService} from './services/review.service';
import {ReviewPageComponent} from './strains/rating-stars-component/rating-stars.component';
import {RouterModule} from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    RegistrationComponent,
    LoginComponent,
    StrainsComponent,
    RatingFilterPipe
  ],
  imports: [
    BrowserAnimationsModule,
    CommonModule,
    ErrorModalComponent,
    ReviewPageComponent,
    AppRoutingModule,
    NgClass,
    ReactiveFormsModule,
    BrowserModule,
    RouterModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: (): string | null => localStorage.getItem('token'),
        // allowedDomains: ['localhost:3000', 'localhost:4200']
      }
    })
  ],
  providers: [
    UserService,
    AuthService,
    ProductService,
    ErrorService,
    ReviewService,
    provideHttpClient(withInterceptorsFromDi())
    // AuthService,
    // AuthGuardLogin,
    // AuthGuardAdmin,
    // CatService,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})

export class AppModule { }
