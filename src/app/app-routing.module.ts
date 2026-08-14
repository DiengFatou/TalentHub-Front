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

import { CandidatDashboardComponent } from './dashboard/candidat-dashboard/candidat-dashboard';
import { CandidatLayoutComponent } from './layouts/candidat-layout/candidat-layout';
import { PublicLayout } from './layouts/public-layout/public-layout';

import { MesCandidaturesComponent } from './dashboard/candidat/mes-candidatures/mes-candidatures';
import { EntretiensCandidatComponent } from './dashboard/candidat/entretiens/entretiens';
import { MessagesComponent } from './dashboard/candidat/messages/messages';
import { NotificationsComponent } from './dashboard/candidat/notifications/notifications';
import { ParametresComponent } from './dashboard/candidat/paramettres/paramettres';


const routes: Routes = [

  // =====================================================
  // DASHBOARD GÉNÉRAL
  // =====================================================

  {
    path: 'dashboard',
    component: Dashboard
  },


  // =====================================================
  // CONNEXION REQUISE
  // =====================================================

  {
    path: 'connexion-required',
    component: ConnexionRequiredModalComponent
  },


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

      {
        path: 'offres',
        component: OffresPageComponent
      },

      {
        path: 'offres/:id',
        component: DetailOffreComponent
      },

      {
        path: 'freelances',
        component: FreelancePageComponent
      },

      {
        path: 'entreprises',
        component: EntreprisePageComponent
      },

      {
        path: 'candidats',
        component: CandidatPageComponent
      },

      {
        path: 'a-propos',
        component: AProposPageComponent
      },

      {
        path: 'login',
        component: LoginComponent
      },

      {
        path: 'register',
        component: RegisterComponent
      }

    ]
  },


  // =====================================================
  // ESPACE CANDIDAT
  // =====================================================

  {
    path: 'candidat',

    component: CandidatLayoutComponent,

    children: [

      // /candidat
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },


      // /candidat/dashboard
      {
        path: 'dashboard',
        component: CandidatDashboardComponent
      },


      // /candidat/candidatures
      {
        path: 'candidatures',
        component: MesCandidaturesComponent
      },


      // /candidat/entretiens
      {
        path: 'entretiens',
        component: EntretiensCandidatComponent
      },


      // /candidat/messages
      {
        path: 'messages',
        component: MessagesComponent
      },


      // /candidat/notifications
      {
        path: 'notifications',
        component: NotificationsComponent
      },


      // /candidat/parametres
      {
        path: 'parametres',
        component: ParametresComponent
      }

    ]
  },


  // =====================================================
  // ROUTES DE SECOURS
  // =====================================================

  {
    path: '**',
    redirectTo: ''
  }

];


@NgModule({

  imports: [
    RouterModule.forRoot(routes)
  ],

  exports: [
    RouterModule
  ]

})
export class AppRoutingModule {}