import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly router = inject(Router);

  /* -------------------------------------------------------
     PLATFORM STATS (signals, cache-ready)
  ------------------------------------------------------- */
  readonly visits = signal<number>(128_450);
  readonly jobs = signal<number>(1_284);
  readonly investors = signal<number>(312);
  readonly apps = signal<number>(487);

  /* -------------------------------------------------------
     NAVIGATION (lazy routes assumed)
  ------------------------------------------------------- */
  goToJobs(): void {
    this.router.navigateByUrl('/jobs');
  }

  goToInvestors(): void {
    this.router.navigateByUrl('/investors');
  }

  goToStartups(): void {
    this.router.navigateByUrl('/startups');
  }

  goToCommunity(): void {
    this.router.navigateByUrl('/community');
  }
}
