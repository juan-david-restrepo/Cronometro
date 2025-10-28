import { Observable, interval } from 'rxjs';
import { Injectable } from '@angular/core';
import { takeWhile, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class Service {
private timer$: Observable<number>;

  constructor() {
    // observable frío No hace nada hasta que alguien se suscribe.
    // emite un valor cada 1000 milisegundos osea 1 segundo.
    this.timer$ = interval(1000).pipe(
      // Mapea el valor emitido (0, 1, 2, 3.) al número de segundos.
      map(value => value + 1)
    );
  }

  /**
   * devuelve el observable frío del cronómetro.
   * El takeWhile(val => true) es un truco para que el observable
   * siga corriendo hasta que la suscripción se cancele externamente.
   * @returns Observable<number> que emite el tiempo en segundos.
   */
  public getTimerObservable(): Observable<number> {
    return this.timer$.pipe(
      takeWhile(() => true) // Simplemente para mantener el observable "vivo"
    );
  }
}
