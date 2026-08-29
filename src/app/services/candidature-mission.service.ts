import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';


// ============================================================
// ENTREPRISE
// ============================================================

export interface CandidatureMissionEntreprise {

  id: number;

  nom: string;

  secteur?: string | null;

  logo?: string | null;

}


// ============================================================
// COMPÉTENCE
// ============================================================

export interface CandidatureMissionCompetence {

  id: number;

  nom: string;

  niveauRequis: string;

  estObligatoire: boolean;

}


// ============================================================
// MISSION
// ============================================================

export interface CandidatureMissionDetail {

  id: number;

  titre: string;

  description: string;

  typeMission: string;

  domaine?: string | null;

  localisation?: string | null;

  modeTravail: string;

  budgetMin?: number | null;

  budgetMax?: number | null;

  deviseBudget: string;

  datePublication?: string;

  dateLimite?: string | null;

  dateDebut?: string | null;

  dateFinPrevue?: string | null;

  statut: string;

  entreprise?: CandidatureMissionEntreprise | null;

  recruteur_nom?: string;

  freelance?: number | null;

  nombreCandidats: number;

  competences: CandidatureMissionCompetence[];

  est_active?: boolean;

}


// ============================================================
// FREELANCE
// ============================================================

export interface CandidatureMissionFreelance {

  id: number;

  username?: string;

  first_name?: string;

  last_name?: string;

  email?: string;

  titreProfessionnel?: string;

  biographie?: string;

  anneesExperience?: number;

  tarifHoraire?: number | null;

  deviseTarif?: string;

  disponibilite?: boolean;

  portfolioUrl?: string | null;

  linkedinUrl?: string | null;

  githubUrl?: string | null;

  photoProfil?: string | null;

}


// ============================================================
// CANDIDATURE MISSION
// ============================================================

export interface CandidatureMission {

  id: number;

  mission: CandidatureMissionDetail;

  freelance: number;

  freelance_nom: string;

  proposition?: string | null;

  montantPropose?: number | null;

  devise: string;

  delaiPropose?: number | null;

  statut: string;

  dateCandidature: string;

  updated_at: string;

}


// ============================================================
// DONNÉES DE MODIFICATION DU STATUT
// ============================================================

export interface CandidatureMissionStatutRequest {

  statut: string;

}


// ============================================================
// SERVICE
// ============================================================

@Injectable({
  providedIn: 'root'
})
export class CandidatureMissionService {


  // ==========================================================
  // URL API
  // ==========================================================

  private readonly apiUrl =
    `${environment.apiUrl}candidatures_missions`;


  // ==========================================================
  // CONSTRUCTEUR
  // ==========================================================

  constructor(
    private http: HttpClient
  ) {}


  // ==========================================================
  // RÉCUPÉRER LES CANDIDATURES
  // ==========================================================

  getCandidatures(): Observable<CandidatureMission[]> {

    return this.http.get<CandidatureMission[]>(
      `${this.apiUrl}/`
    );

  }


  // ==========================================================
  // RÉCUPÉRER UNE CANDIDATURE
  // ==========================================================

  getCandidature(
    id: number
  ): Observable<CandidatureMission> {

    return this.http.get<CandidatureMission>(
      `${this.apiUrl}/${id}/`
    );

  }


  // ==========================================================
  // ACCEPTER UNE CANDIDATURE
  // ==========================================================

  accepter(
    id: number
  ): Observable<CandidatureMission> {

    return this.http.patch<CandidatureMission>(
      `${this.apiUrl}/${id}/`,
      {
        statut: 'acceptee'
      }
    );

  }


  // ==========================================================
  // REFUSER UNE CANDIDATURE
  // ==========================================================

  refuser(
    id: number
  ): Observable<CandidatureMission> {

    return this.http.patch<CandidatureMission>(
      `${this.apiUrl}/${id}/`,
      {
        statut: 'refusee'
      }
    );

  }


  // ==========================================================
  // METTRE EN EXAMEN
  // ==========================================================

  mettreEnExamen(
    id: number
  ): Observable<CandidatureMission> {

    return this.http.patch<CandidatureMission>(
      `${this.apiUrl}/${id}/`,
      {
        statut: 'en_examen'
      }
    );

  }


  // ==========================================================
  // MODIFIER LE STATUT
  // ==========================================================

  modifierStatut(
    id: number,
    statut: string
  ): Observable<CandidatureMission> {

    return this.http.patch<CandidatureMission>(
      `${this.apiUrl}/${id}/`,
      {
        statut
      }
    );

  }

}