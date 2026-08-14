import {
  Injectable
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  environment
} from '../../environments/environment';


// ============================================================
// UTILISATEUR
// ============================================================

export interface UtilisateurDashboard {

  id: number;

  username: string;

  prenom: string;

  nom: string;

  nom_complet: string;

  email: string;

}


// ============================================================
// PROFIL
// ============================================================

export interface ProfilDashboard {

  id: number | null;

  role: string;

  telephone: string | null;

  specialite: string | null;

  niveauEtude: string | null;

  dernierDiplome: string | null;

  photoProfil: string | null;

  profile_completion: number;

}


// ============================================================
// STATISTIQUES
// ============================================================

export interface StatistiquesCandidat {

  total_candidatures: number;

  candidatures_en_attente: number;

  candidatures_presselectionnees: number;

  candidatures_entretien: number;

  candidatures_acceptees: number;

  candidatures_refusees: number;

}


// ============================================================
// CANDIDATURE
// ============================================================

export interface CandidatureRecente {

  id: number;

  offre_id: number;

  titre_offre: string;

  entreprise: string;

  statut: string;

  date: string;

}


// ============================================================
// ENTRETIEN
// ============================================================

export interface EntretienCandidat {

  id: number;

  titre_offre: string;

  entreprise: string;

  dateHeure: string;

  type: string;

  lieu: string | null;

  lienVisio: string | null;

  statut: string;

  reponseCandidat: string;

}


// ============================================================
// DASHBOARD COMPLET
// ============================================================

export interface CandidatDashboard {

  utilisateur: UtilisateurDashboard;

  profil: ProfilDashboard;

  statistiques: StatistiquesCandidat;

  prochain_entretien:
    EntretienCandidat | null;

  candidatures_recentes:
    CandidatureRecente[];

  entretiens_a_venir:
    EntretienCandidat[];

}


// ============================================================
// SERVICE
// ============================================================

@Injectable({
  providedIn: 'root'
})
export class CandidatDashboardService {


  private apiUrl =
    environment.apiUrl +
    'dashboard/';


  constructor(
    private http: HttpClient
  ) {}


  // ==========================================================
  // DASHBOARD
  // ==========================================================

  getDashboard():
    Observable<CandidatDashboard> {

    return this.http.get<CandidatDashboard>(
      this.apiUrl
    );

  }

}