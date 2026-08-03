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
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'candidats', component: CandidatPageComponent },
  { path: 'freelances', component: FreelancePageComponent },
  { path: 'entreprises', component: EntreprisePageComponent },
  { path: 'offres', component: OffresPageComponent },
  { path: 'a-propos', component: AProposPageComponent },
  { path: 'offres/:id', component: DetailOffreComponent },
  { path: 'login', component: LoginComponent },
  {path: 'register', component:RegisterComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
