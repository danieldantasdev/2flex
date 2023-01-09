import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Login } from '../../interface/Login';
import { SnackbarService } from './../../../../shared/material-angular/snackbar/snackbar.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  formGroup!: FormGroup<Login>;
  isSubmitted: boolean = false;

  constructor(
    private _router: Router,
    private _snackBarService: SnackbarService
  ) {}

  ngOnInit(): void {
    this.setForm();
  }

  setForm = () => {
    this.formGroup = new FormGroup<Login>({
      email: new FormControl(null, [Validators.required, Validators.email]),
      name: new FormControl(null, Validators.required),
      cpf: new FormControl(null, [
        Validators.required,
        Validators.minLength(14),
        Validators.maxLength(14),
      ]),
    });

    // this.formGroup = this._formBuilder.group<Login>({
    //   email: '',
    //   cpf: '',
    //   name: '',
    // });
  };

  onSubmit = () => {
    if (this.formGroup.valid) {
      const CPFVALUE = this.formGroup.value.cpf
        ?.split('.')
        .join('')
        .split('-')
        .join('');

      this.formGroup.value.cpf = CPFVALUE;

      this.isLoading();
    }
  };

  isLoading = () => {
    this.isSubmitted = true;
    let j = 0;
    const i = setInterval((e) => {
      if (j === 400) {
        this.isSubmitted = false;
        if (this.formGroup.value.cpf === '18205700702') {
          this._router.navigate(['/usuario/register']);
        } else {
          this._snackBarService.openSnackBar(
            'Usuário não encontrado',
            'Fechar'
          );
        }
        clearInterval(i);
      } else {
        j++;
      }
    });

    return i;
  };

  get formControls() {
    return this.formGroup.controls;
  }
}
