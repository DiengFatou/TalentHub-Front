import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { CandidatPageComponent } from './components/candidat-page/candidat-page';
import { FreelancePageComponent } from './components/freelance-page/freelance-page';
import { EntreprisePageComponent } from './components/entreprise-page/entreprise-page';
import { OffresPageComponent } from './components/offres-page/offres-page';
import { AProposPageComponent } from './components/a-propos-page/a-propos-page';
import { DetailOffreComponent } from './components/detail-offre/detail-offre';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { Dashboard } from './components/dashboard/dashboard';
import { ConnexionRequiredModalComponent } from './components/connexion-required-modal/connexion-required-modal';
  import { CandidatDashboardComponent } from './dashboard/candidat/candidat-dashboard/candidat-dashboard';
import { CandidatLayoutComponent } from './layouts/candidat-layout/candidat-layout';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { MesCandidaturesComponent } from './dashboard/candidat/mes-candidatures/mes-candidatures';
import { EntretiensCandidatComponent } from './dashboard/candidat/entretiens/entretiens';
import { MessagesComponent } from './dashboard/candidat/messages/messages';
import { NotificationsComponent } from './dashboard/candidat/notifications/notifications';
import { ParametresComponent } from './dashboard/candidat/parametres/parametres';
import { FreelanceDashboardComponent } from './dashboard/freelance/freelance-dashboard/freelance-dashboard';
import { FreelanceLayoutComponent } from './layouts/freelance-layout/freelance-layout';
import { RecruteurLayout } from './layouts/recruteur-layout/recruteur-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { PostulerModalComponent } from './components/postuler-modal/postuler-modal';
import { FreelanceProfilComponent } from './dashboard/freelance/profil/profil';
import { MissionsComponent } from './dashboard/freelance/missions/missions';
import { MissionDetailComponent } from './dashboard/freelance/mission-detail/mission-detail';
import { FreelanceParametresComponent } from './dashboard/freelance/parametres/parametres';
import { DashboardRecruteur } from './dashboard/recruteur/dashboard/dashboard';
import { OffresRecruteur } from './dashboard/recruteur/offres/offres';
import { CandidaturesRecruteur } from './dashboard/recruteur/candidatures-recruteur/candidatures-recruteur';
import { EntretiensRecruteur } from './dashboard/recruteur/entretiens-recruteur/entretiens-recruteur';
import { MessagesRecruteur } from './dashboard/recruteur/messages/messages';
import { NotificationRecruteur } from './dashboard/recruteur/notifications/notifications';
import {ParametresRecruteur} from './dashboard/recruteur/parametres/parametres'
import { MissionsRecruteur } from './dashboard/recruteur/missions-recruteur/missions-recruteur';
import { CandidaturesMissions } from './dashboard/recruteur/candidatures-missions/candidatures-missions';

const routes: Routes = [
  
  {path: 'dashboard', component: Dashboard},
  { path: 'candidat-dashboard', component: CandidatDashboardComponent },

  // =====================================================
  // SITE PUBLIC
  // =====================================================

  {
    path: '',
    component: PublicLayout,

    children: [

      {
        path: '',
        component: HomeComponent
      },

       { path: 'offres', component: OffresPageComponent },


       { path: 'offres/:id', component: DetailOffreComponent },


      {
        path: 'freelances',
        component: FreelancePageComponent
      },

        { path: 'entreprises', component: EntreprisePageComponent },


       { path: 'candidats', component: CandidatPageComponent },
       {path: 'postuler', component: PostulerModalComponent},
  { path: 'connexion-required', component: ConnexionRequiredModalComponent },
       { path: '', component: HomeComponent },
       { path: 'freelances', component: FreelancePageComponent },
       { path: 'a-propos', component: AProposPageComponent },
       { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },

    ]

  },

  // =====================================================
  // CANDIDAT_DASHBOARD
  // =====================================================

{
  path: 'candidat',
  component: CandidatLayoutComponent,

  children: [

    {
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full'
    },

    {
      path: 'dashboard',
      component: CandidatDashboardComponent
    },

    {
      path: 'candidatures',
      component: MesCandidaturesComponent
    },

    {
      path: 'entretiens',
      component: EntretiensCandidatComponent
    },

  //   {
  //     path: 'profil',
  //     component: ProfilComponent
  //   },

    {
      path: 'messages',
      component: MessagesComponent
    },

    {
      path: 'notifications',
      component: NotificationsComponent
    },

    {
      path: 'parametres',
      component: ParametresComponent
    }
  ]
},

  // =====================================================
  // FREELANCE_DASHBOARD
  // =====================================================

{
  path: 'freelance',

  component: FreelanceLayoutComponent,

  children: [

    {
      path: 'dashboard',
      component: FreelanceDashboardComponent
    },

    {
      path: 'profil',
      component: FreelanceProfilComponent
    },

    // {
    //   path: 'services',
    //   component: ServicesFreelanceComponent
    // },

    {
      path: 'missions',
      component: MissionsComponent
    },
    {
      path: 'missions/:id',
      component: MissionDetailComponent
    },
    {
      path: 'candidatures',
      component: MesCandidaturesComponent
    },

    // {
    //   path: 'messages',
    //   component: MessagesFreelanceComponent
    // },

    // {
    //   path: 'revenus',
    //   component: RevenusFreelanceComponent
    // },

    // {
    //   path: 'notifications',
    //   component: NotificationsFreelanceComponent
    // },

    {
      path: 'parametres',
      component: FreelanceParametresComponent
    },

    {
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full'
    }

  ]
},

  // =====================================================
  // RECRUTEURE_DASHBOARD
  // =====================================================

{
  path: 'recruteur',

  component: RecruteurLayout,

  children: [

    {
      path: 'dashboard',
      component: DashboardRecruteur
    },

    {
      path: 'candidaturesmissions',
      component: CandidaturesMissions
    },

    {
      path: 'missions',
      component: MissionsRecruteur
    },

    {
      path: 'offres',
      component: OffresRecruteur
    },
    {
      path: 'offre/:id',
      component: DetailOffreComponent
    },
    {
      path: 'candidatures',
      component: CandidaturesRecruteur
    },

    {
      path: 'messages',
      component: MessagesRecruteur
    },

    {
      path: 'entretiens',
      component: EntretiensRecruteur
    },

    {
      path: 'notifications',
      component: NotificationRecruteur
    },

   {
      path: 'parametres',
      component: ParametresRecruteur
    },

    {
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full'
    }

  ]
},

  // =====================================================
  // LOGIN
  // =====================================================

  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },


 
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
