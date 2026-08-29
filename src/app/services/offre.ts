import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  Offre
} from '../models/offre.model';

import {
  environment
} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OffreService {

  private apiUrl =
    `${environment.apiUrl}offres/offres/`;

  constructor(
    private http: HttpClient
  ) {}

  getOffres(): Observable<Offre[]> {
    return this.http.get<Offre[]>(
      this.apiUrl
    );
  }

  getOffreById(
    id: number
  ): Observable<Offre> {

    return this.http.get<Offre>(
      `${this.apiUrl}${id}/`
    );
  }
}