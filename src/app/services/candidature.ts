import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.prod';

export interface Candidature {
  id?: number;
  dateSoumission?: string;
  statut?: string;
  offre: number;
}

@Injectable({
  providedIn: 'root'
})
export class CandidatureService {
  private apiUrl = environment.apiUrl + 'candidatures/candidatures/';

  constructor(private http: HttpClient) { }

  // Le paramètre est de type FormData pour gérer l'upload de fichier
  envoyerCandidature(data: FormData): Observable<Candidature> {
    return this.http.post<Candidature>(this.apiUrl, data);
  }
}