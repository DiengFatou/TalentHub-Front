import {
  Component,
  OnInit
} from '@angular/core';

import {
  CandidatDashboard,
  CandidatDashboardService,
  CandidatureRecente
} from '../../services/candidat-dashboard.service';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-candidat-layout',
  templateUrl: './candidat-layout.html',
  styleUrls: ['./candidat-layout.css'],
  standalone: false
})
export class CandidatLayoutComponent
implements OnInit {

  // dashboard: any;

  // constructor(
  //   private dashboardService:
  //     CandidatDashboardService
  // ) {}

 
   // ==========================================================
   // DONNÉES
   // ==========================================================
 
   dashboard:
     CandidatDashboard | null = null;
 
   candidatures:
     CandidatureRecente[] = [];
 
 
   // ==========================================================
   // ÉTATS
   // ==========================================================
 
   isLoading = true;
 
   errorMessage = '';
 
 
   // ==========================================================
   // CONSTRUCTEUR
   // ==========================================================
 
   constructor(
 
     private dashboardService:
       CandidatDashboardService,
 
     private auth:
       AuthService,
 
     private router:
       Router
 
   ) {}
 
 
   // ==========================================================
   // INITIALISATION
   // ==========================================================
 
   ngOnInit(): void {
 
     this.loadDashboard();
 
   }
 
 
   // ==========================================================
   // CHARGER LE DASHBOARD
   // ==========================================================
 
   loadDashboard(): void {
 
     this.isLoading = true;
 
     this.errorMessage = '';
 
 
     this.dashboardService
       .getDashboard()
       .subscribe({
 
         next: (data) => {
 
           console.log(
             'Dashboard candidat :',
             data
           );
 
 
           this.dashboard = data;
 
           this.candidatures =
             data.candidatures_recentes || [];
 
 
           this.isLoading = false;
 
         },
 
 
         error: (error) => {
 
           console.error(
             'Erreur dashboard candidat :',
             error
           );
 
 
           this.isLoading = false;
 
 
           if (error.status === 401) {
 
             this.auth.logout();
 
             this.router.navigate([
               '/login'
             ]);
 
             return;
 
           }
 
 
           this.errorMessage =
             'Impossible de charger votre tableau de bord.';
 
         }
 
       });
 
   }
 
 
   // ==========================================================
   // STATUT CANDIDATURE
   // ==========================================================
 
   getStatutLabel(
     statut: string
   ): string {
 
     switch (statut) {
 
       case 'En attente':
         return 'En attente';
 
       case 'Présélectionnée':
         return 'Présélectionnée';
 
       case 'Entretien':
         return 'Entretien';
 
       case 'Acceptée':
         return 'Acceptée';
 
       case 'Refusée':
         return 'Refusée';
 
       case 'Retirée':
         return 'Retirée';
 
       default:
         return statut;
 
     }
 
   }
 
 
   // ==========================================================
   // CLASSE STATUT
   // ==========================================================
 
   getStatutClass(
     statut: string
   ): string {
 
     switch (statut) {
 
       case 'En attente':
         return 'pending';
 
       case 'Présélectionnée':
         return 'selected';
 
       case 'Entretien':
         return 'interview';
 
       case 'Acceptée':
         return 'accepted';
 
       case 'Refusée':
         return 'rejected';
 
       case 'Retirée':
         return 'withdrawn';
 
       default:
         return '';
 
     }
 
   }
 
 
   // ==========================================================
   // DÉCONNEXION
   // ==========================================================
 
   logout(): void {
 
     this.auth.logout();
 
     this.router.navigate([
       '/login'
     ]);
 
   }
 
 }