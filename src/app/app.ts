import { Component, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { Service } from './service/service'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnDestroy { 
  title = 'Cronómetro';
  currentSeconds: number = 0;
  private timerSubscription: Subscription | null = null;
  isRunning: boolean = false;

  constructor(
    private timerService: Service, 
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  // Inicia el cronómetro (si no está ya corriendo)
  startTimer(): void {
    if (!this.isRunning) {
      const timerObservable = this.timerService.getTimerObservable();
      this.timerSubscription = timerObservable.subscribe(seconds => {
        this.ngZone.run(() => {
          this.currentSeconds = seconds;
          this.cdr.detectChanges();
        });
      });
      this.isRunning = true;
    }
  }

  //  Reinicia el cronómetro (detiene y pone a cero)
  resetTimer(): void {
    this.stopTimer(); 
    this.currentSeconds = 0; 
    this.cdr.detectChanges();
  }

  private stopTimer(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
      this.timerSubscription = null;
      this.isRunning = false;
    }
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }
}
