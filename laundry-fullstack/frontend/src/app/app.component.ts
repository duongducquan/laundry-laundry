import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PublicNavComponent } from './components/public-nav/public-nav.component';
import { PublicFooterComponent } from './components/public-footer/public-footer.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, PublicNavComponent, PublicFooterComponent],
  template: `
    <ng-container *ngIf="!isAdmin">
      <app-public-nav></app-public-nav>
      <main class="pub-main">
        <router-outlet></router-outlet>
      </main>
      <app-public-footer></app-public-footer>
    </ng-container>
    <ng-container *ngIf="isAdmin">
      <router-outlet></router-outlet>
    </ng-container>
  `
})
export class AppComponent {
  isAdmin = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => {
      this.isAdmin = e.urlAfterRedirects.startsWith('/admin');
    });
  }
}
