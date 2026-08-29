import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  OffreService
} from '../../services/offre';

import {
  Offre
} from '../../models/offre.model';

@Component({
  selector: 'app-offres',
  standalone: false,
  templateUrl: './offres-page.html',
  styleUrls: ['./offres-page.css']
})
export class OffresPageComponent implements OnInit {

  offres: Offre[] = [];

  filteredOffres: Offre[] = [];

  isLoading = false;

  errorMessage = '';

  searchTerm = '';

  selectedType = 'Tous les contrats';

  selectedVille = 'Toutes les villes';

  currentPage = 1;

  pageSize = 6;

  totalPages = 1;

  constructor(
    private offreService: OffreService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.chargerOffres();
  }

  chargerOffres(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.offreService
      .getOffres()
      .subscribe({

        next: (data: Offre[]) => {

          console.log('Offres reçues :', data);

          this.offres = data;

          this.filteredOffres = [...data];

          this.currentPage = 1;

          this.calculerPagination();

          this.isLoading = false;

          // Force Angular à mettre à jour l'affichage
          this.cdr.detectChanges();
        },

        error: (err) => {

          console.error(
            'Erreur lors du chargement des offres :',
            err
          );

          this.errorMessage =
            'Impossible de charger les offres.';

          this.isLoading = false;

          // Force également la mise à jour en cas d'erreur
          this.cdr.detectChanges();
        }

      });
  }

  onSearch(event: Event): void {

    const target =
      event.target as HTMLInputElement;

    this.searchTerm =
      target.value;

    this.appliquerFiltres();
  }

  onFilterChange(): void {

    this.appliquerFiltres();
  }

  appliquerFiltres(): void {

    const search =
      this.searchTerm
        .trim()
        .toLowerCase();

    this.filteredOffres =
      this.offres.filter((offre: Offre) => {

        const titre =
          offre.titre?.toLowerCase() || '';

        const description =
          offre.description?.toLowerCase() || '';

        const matchSearch =
          !search ||
          titre.includes(search) ||
          description.includes(search);

        const matchType =
          this.selectedType ===
            'Tous les contrats' ||
          offre.typeOffre ===
            this.selectedType;

        const matchVille =
          this.selectedVille ===
            'Toutes les villes' ||
          offre.localisation ===
            this.selectedVille;

        return (
          matchSearch &&
          matchType &&
          matchVille
        );
      });

    this.currentPage = 1;

    this.calculerPagination();

    this.cdr.detectChanges();
  }

  calculerPagination(): void {

    this.totalPages =
      Math.ceil(
        this.filteredOffres.length /
        this.pageSize
      ) || 1;
  }

  changePage(page: number): void {

    if (
      page < 1 ||
      page > this.totalPages
    ) {
      return;
    }

    this.currentPage = page;

    this.cdr.detectChanges();
  }

  get offresPage(): Offre[] {

    const start =
      (this.currentPage - 1) *
      this.pageSize;

    const end =
      start + this.pageSize;

    return this.filteredOffres.slice(
      start,
      end
    );
  }

  trackByOffre(
    index: number,
    offre: Offre
  ): number {

    return offre.id;
  }
}