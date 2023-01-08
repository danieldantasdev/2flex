import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent implements OnInit {
  @Input() name: boolean = false;
  // mostrarMenuEmitter = new EventEmitter<boolean>(false);

  constructor() {}
  ngOnInit(): void {}
}
