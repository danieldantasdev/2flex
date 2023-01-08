import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cpf',
})
export class CpfPipe implements PipeTransform {
  transform(cpf: any, ...args: unknown[]): any {
    let cpfNoBackSpace: string | null = cpf.toString().replace(/\D/g, '');
    let cpfFormatado: string = '';

    // if (cpf === null) {
    if (cpfNoBackSpace!.length > 11) {
      cpfFormatado = cpfNoBackSpace!.replace(
        /^(\d{2})?(\d{3})?(\d{3})?(\d{4})?(\d{0,2})/,
        '$1.$2.$3/$4-$5'
      );
    } else if (cpfNoBackSpace!.length > 9) {
      cpfFormatado = cpfNoBackSpace!.replace(
        /^(\d{3})?(\d{3})?(\d{3})?(\d{0,2})/,
        '$1.$2.$3-$4'
      );
    } else if (cpfNoBackSpace!.length > 6) {
      cpfFormatado = cpfNoBackSpace!.replace(
        /^(\d{3})?(\d{3})?(\d{0,3})/,
        '$1.$2.$3'
      );
    } else if (cpfNoBackSpace!.length > 3) {
      cpfFormatado = cpfNoBackSpace!.replace(/^(\d{3})?(\d{0,3})/, '$1.$2');
    } else if (cpfNoBackSpace!.length > 1) {
      cpfFormatado = cpfNoBackSpace!.replace(/^(\d*)/, '$1');
    }
    // }
    return cpfFormatado;
  }
}
