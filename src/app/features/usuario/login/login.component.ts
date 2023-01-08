import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

import { Login, Login2 } from '../interface/login';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  formGroup!: FormGroup<Login>;
  isSubmitted: boolean = false;
  login: Login2 = {
    email: '',
    cpf: '',
    name: '',
  };
  constructor() {}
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
    const CPFVALUE = this.formGroup.value.cpf
      ?.split('.')
      .join('')
      .split('-')
      .join('');

      this.formGroup.value.cpf = CPFVALUE;
      this.isLoading();

    console.log(this.formGroup.value);
  };

  isLoading = () => {
    this.isSubmitted = true;
    let j = 0;
    const i = setInterval((e) => {
      if (j === 400) {
        this.isSubmitted = false;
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
