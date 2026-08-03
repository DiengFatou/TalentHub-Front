import { Component, OnInit } from '@angular/core';
import { OffreService } from '../../services/offre';
import { Offre } from '../../models/offre.model';

@Component({
  selector: 'app-offres-page',
  templateUrl: './offres-page.html',
  styleUrls: ['./offres-page.css'],
  standalone: false
})
export class OffresPageComponent implements OnInit {
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 0;
  
  offres: Offre[] = [];
  filteredOffres: Offre[] = [];

  searchTerm: string = '';
  selectedType: string = 'Tous les contrats';
  selectedVille: string = 'Toutes les villes';

  constructor(private offreService: OffreService) {}

  ngOnInit(): void {
    this.offreService.getOffres().subscribe({
      next: (data) => {
        this.offres = data;
        this.applyFilters(); // Lance le filtrage et la pagination
      },
      error: (err) => console.error('Erreur API :', err)
    });
  }

  onSearch(event: any): void {
    this.searchTerm = event.target.value.toLowerCase();
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    const filtered = this.offres.filter(offre => {
      const matchSearch = this.searchTerm === '' ||
                          offre.titre.toLowerCase().includes(this.searchTerm) ||
                          (offre.entreprise?.nom || '').toLowerCase().includes(this.searchTerm);

      const matchType = this.selectedType === 'Tous les contrats' ||
                        offre.typeOffre === this.selectedType;

      const matchVille = this.selectedVille === 'Toutes les villes' ||
                        (offre.entreprise?.adresse || '').toLowerCase() === this.selectedVille.toLowerCase();

      return matchSearch && matchType && matchVille;
    });

    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage);
    this.currentPage = 1;
    this.paginate(filtered);
  }

  paginate(filteredList: Offre[]): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.filteredOffres = filteredList.slice(start, end);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.applyFilters();
    }
  }
}