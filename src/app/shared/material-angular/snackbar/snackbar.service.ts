import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  constructor(private _matSnackBar: MatSnackBar) {}

  openSnackBar(message: string, action: string) {
    this._matSnackBar.open(message, action);
  }
}
