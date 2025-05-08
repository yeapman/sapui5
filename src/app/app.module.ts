// Angular
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, isDevMode } from '@angular/core';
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
import {provideStore, StoreModule} from '@ngrx/store';
import {EffectsModule, provideEffects} from '@ngrx/effects';
import {provideStoreDevtools, StoreDevtoolsModule} from '@ngrx/store-devtools';
import { strainsFeature} from './strains/+state/strains.reducer';

import { strainsEffects } from './strains/';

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
    }),
    StoreModule.forRoot({}, {}),
    EffectsModule.forRoot([]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() })
  ],
  providers: [
    UserService,
    provideEffects(
      strainsEffects
    ),
    provideStore({
      [strainsFeature.name]: strainsFeature.reducer,
    }),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
      autoPause: true,
      trace: false,
      traceLimit: 75, // maximum stack trace frames to be stored (in case trace option was provided as true)
    }),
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
