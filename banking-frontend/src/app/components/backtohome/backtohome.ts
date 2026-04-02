import { Component, HostListener, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-backtohome',
  standalone: true,
  imports: [],
  templateUrl: './backtohome.html',
  styleUrls: ['./backtohome.css'],
})
export class Backtohome {

  @Input() loading = false;

  constructor(private router: Router) {}

  goHome(): void {
    if (!this.loading) {
      this.router.navigate(['/']);
    }
  }

  @HostListener('document:keydown.escape')
  onEscPress() {
    this.goHome();
  }

}
