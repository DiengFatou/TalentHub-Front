import { Notification } from './models/notification.model';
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
import { HeaderComponent } from './header/header';
import { FooterComponent } from './footer/footer';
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
import { ConnexionRequiredModalComponent } from './components/connexion-required-modal/connexion-required-modal';
import { Dashboard } from './components/dashboard/dashboard';
import { CandidatDashboardComponent } from './dashboard/candidat/candidat-dashboard/candidat-dashboard';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { CandidatLayoutComponent } from './layouts/candidat-layout/candidat-layout';
import { RecruteurLayout } from './layouts/recruteur-layout/recruteur-layout';
import { FreelanceLayoutComponent } from './layouts/freelance-layout/freelance-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
// import { CandidatCandidaturesComponent } from './dashboard/candidat-candidatures/candidat-candidatures';
import { MesCandidaturesComponent } from './dashboard/candidat/mes-candidatures/mes-candidatures';
import { EntretiensCandidatComponent } from './dashboard/candidat/entretiens/entretiens';
import { MessagesComponent } from './dashboard/candidat/messages/messages';
import { NotificationsComponent } from './dashboard/candidat/notifications/notifications';
import { ParametresComponent } from './dashboard/candidat/parametres/parametres';
import { FreelanceDashboardComponent } from './dashboard/freelance/freelance-dashboard/freelance-dashboard';
import { Services } from './dashboard/freelance/services/services';
import { MissionsComponent } from './dashboard/freelance/missions/missions';
import { Candidatures } from './dashboard/freelance/candidatures/candidatures';
// import { FMessagesComponent } from './dashboard/freelance/messages/messages';
import { Revenus } from './dashboard/freelance/revenus/revenus';
import { Notifications } from './dashboard/freelance/notifications/notifications';
import { FreelanceParametresComponent } from './dashboard/freelance/parametres/parametres';
import { FreelanceProfilComponent } from './dashboard/freelance/profil/profil';
import { MissionDetailComponent } from './dashboard/freelance/mission-detail/mission-detail';
import { AdminDashboard } from './dashboard/admin/admin-dashboard/admin-dashboard';
import { AdminUtilisateurs } from './dashboard/admin/admin-utilisateurs/admin-utilisateurs';
import { AdminEntreprises } from './dashboard/admin/admin-entreprises/admin-entreprises';
import { AdminOffres } from './dashboard/admin/admin-offres/admin-offres';
import { AdminCandidatures } from './dashboard/admin/admin-candidatures/admin-candidatures';
import { AdminMissions } from './dashboard/admin/admin-missions/admin-missions';
import { AdminStatistiques } from './dashboard/admin/admin-statistiques/admin-statistiques';
import { AdminParametres } from './dashboard/admin/admin-parametres/admin-parametres';
import { DashboardRecruteur } from './dashboard/recruteur/dashboard/dashboard';
import { OffresRecruteur } from './dashboard/recruteur/offres/offres';
import { CandidaturesRecruteur } from './dashboard/recruteur/candidatures-recruteur/candidatures-recruteur';
import { EntretiensRecruteur } from './dashboard/recruteur/entretiens-recruteur/entretiens-recruteur';
import { MessagesRecruteur } from './dashboard/recruteur/messages/messages';
import { NotificationRecruteur } from './dashboard/recruteur/notifications/notifications';
import { ParametresRecruteur } from './dashboard/recruteur/parametres/parametres';
import { MissionsRecruteur } from './dashboard/recruteur/missions-recruteur/missions-recruteur';
import { CandidaturesMissions } from './dashboard/recruteur/candidatures-missions/candidatures-missions';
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
    ConnexionRequiredModalComponent,
    Dashboard,
    CandidatDashboardComponent,
    PublicLayout,
    CandidatLayoutComponent,
    RecruteurLayout,
    FreelanceLayoutComponent,
    AdminLayout,
    MesCandidaturesComponent,
    EntretiensCandidatComponent,
    MessagesComponent,
    NotificationsComponent,
    ParametresComponent,
    FreelanceDashboardComponent,
    Services,
    MissionsComponent,
    Candidatures,
    Revenus,
    Notifications,
    FreelanceParametresComponent,
    FreelanceProfilComponent,
    MissionDetailComponent,
    AdminDashboard,
    AdminUtilisateurs,
    AdminEntreprises,
    AdminOffres,
    AdminCandidatures,
    AdminMissions,
    AdminStatistiques,
    AdminParametres,
    DashboardRecruteur,
    OffresRecruteur,
    CandidaturesRecruteur,
    EntretiensRecruteur,
    MessagesRecruteur,
    NotificationRecruteur,
    ParametresRecruteur,
    MissionsRecruteur,
    CandidaturesMissions,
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
