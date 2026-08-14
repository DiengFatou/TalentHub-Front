import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface DashboardStats {
  offresEnLigne: number;
  dossiersRecus: number;
  entretiensSemaine: number;
  scoreMatching: number;
}

@Injectable({ providedIn: 'root' })
export class RecruiterService {
  private apiUrl = environment.apiUrl + 'recruiter/';

  constructor(private http: HttpClient) {}

  // 1. Récupérer les stats du dashboard
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}dashboard-stats/`);
  }

  // 2. Récupérer la liste des offres du recruteur
  getRecruiterOffers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}offres/`);
  }

  // 3. Récupérer la base de candidats
  getCandidates(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}candidats/`);
  }
}