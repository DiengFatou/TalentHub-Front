import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

// Material Modules
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Routing
import { AppRoutingModule } from './app-routing.module';

// Composants
import { AppComponent } from './app';
import { HeaderComponent } from './components/header/header';
import { FooterComponent } from './components/footer/footer';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { OffresPageComponent } from './components/offres-page/offres-page';
import { PostulerModalComponent } from './components/postuler-modal/postuler-modal';
import { FreelancePageComponent } from './components/freelance-page/freelance-page';
import { EntreprisePageComponent } from './components/entreprise-page/entreprise-page';
import { CandidatPageComponent } from './components/candidat-page/candidat-page';
import { AProposPageComponent } from './components/a-propos-page/a-propos-page';
import { SuccessModalComponent } from './success-modal/success-modal';
import { DetailOffreComponent } from './components/detail-offre/detail-offre';
import { RegisterComponent } from './components/register/register';
import { SuccessInscriptionModalComponent } from './components/success-inscription-modal/success-inscription-modal';
// Interceptors
import { AuthInterceptor } from './auth/auth-interceptor';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    LoginComponent,
    OffresPageComponent,
    PostulerModalComponent,
    FreelancePageComponent,
    EntreprisePageComponent,
    CandidatPageComponent,
    AProposPageComponent,
    SuccessModalComponent,
    DetailOffreComponent,
    RegisterComponent,
    SuccessInscriptionModalComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,

    // Material Modules
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatIconModule,
    MatSelectModule,
    MatCheckboxModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
  ],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent],
})
export class AppModule {}
