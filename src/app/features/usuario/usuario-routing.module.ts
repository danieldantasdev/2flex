import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RegisterComponent } from './components/register/register.component';
import { UsuarioComponent } from './usuario.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'usuario/login' },
  { path: 'usuario/login', component: UsuarioComponent },
  { path: 'usuario/register', component: RegisterComponent },
  { path: '**', pathMatch: 'full', redirectTo: 'usuario/login' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsuarioRoutingModule {}
