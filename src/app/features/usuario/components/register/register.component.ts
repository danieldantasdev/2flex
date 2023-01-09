import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Login } from '../../interface/Login';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent implements OnInit {
  @Input() name: boolean = false;
  // mostrarMenuEmitter = new EventEmitter<boolean>(false);

  formGroup!: FormGroup<Login>;
  isSubmitted: boolean = false;

  constructor(private _router: Router) {}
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
        this._router.navigate(['/usuario/login']);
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
