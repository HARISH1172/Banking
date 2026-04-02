import { Component } from '@angular/core';
import { AccountService } from '../../services/accountService';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Backtohome } from '../backtohome/backtohome';


@Component({
  selector: 'app-balance',
  imports: [FormsModule, CommonModule, Backtohome],
  templateUrl: './balance.html',
  styleUrl: './balance.css',
})
export class Balance {

  accNo!: number;
  balance?: number;

  constructor(private service: AccountService, private router: Router) {}

  checkBalance() {
    this.service.getBalance(this.accNo).subscribe({
      next: bal => this.balance = bal,
      error: () => alert('Account not found')
    });
  }

  loading = false;

 goHome(): void {
  if (!this.loading) {
    this.router.navigate(['/']);
  }
}

}
