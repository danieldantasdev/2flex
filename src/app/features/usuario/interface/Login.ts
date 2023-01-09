import { FormControl } from '@angular/forms';

export interface Login {
  // name: string;
  // cpf: string;
  // email: string;
  name: FormControl<string | null>;
  cpf: FormControl<string | null>;
  email: FormControl<string | null>;
}
