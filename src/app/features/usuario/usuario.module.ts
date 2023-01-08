import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialAngularModule } from 'src/app/shared/material-angular/material-angular.module';
import { CpfPipe } from 'src/app/shared/pipes/cpf.pipe';
import { PrimeNgModule } from 'src/app/shared/prime-ng/prime-ng.module';

import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { UsuarioRoutingModule } from './usuario-routing.module';
import { UsuarioComponent } from './usuario.component';

@NgModule({
  declarations: [RegisterComponent, UsuarioComponent, LoginComponent, CpfPipe],
  exports: [RegisterComponent, UsuarioComponent, LoginComponent, CpfPipe],
  imports: [
    CommonModule,
    UsuarioRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialAngularModule,
    PrimeNgModule,
  ],
})
export class UsuarioModule {}
