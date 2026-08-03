import { Component } from '@angular/core';
import { OffreService } from '../../services/offre';
import { Offre } from '../../models/offre.model';
@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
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
          this.filteredOffres = data; // Par défaut, on affiche tout
          console.log('Offres reçues :', data);
        },
        error: (err) => {
          console.error('Erreur API :', err);
        }
      });
    }
  
    // Appelée quand on tape dans la recherche
    onSearch(event: any): void {
      this.searchTerm = event.target.value.toLowerCase();
      this.applyFilters();
    }
  
    // Appelée quand on change un filtre
    onFilterChange(): void {
      this.applyFilters();
    }
  
    // Logique de filtrage combinée
    private applyFilters(): void {
      this.filteredOffres = this.offres.filter(offre => {
        const matchSearch = this.searchTerm === '' ||
                            offre.titre.toLowerCase().includes(this.searchTerm) ||
                            (offre.entreprise?.nom || '').toLowerCase().includes(this.searchTerm);
  
        const matchType = this.selectedType === 'Tous les contrats' ||
                          offre.typeOffre === this.selectedType;
  
        const matchVille = this.selectedVille === 'Toutes les villes' ||
                          (offre.entreprise?.adresse || '').toLowerCase() === this.selectedVille.toLowerCase();
  
        return matchSearch && matchType && matchVille;
      });
    }
  }
