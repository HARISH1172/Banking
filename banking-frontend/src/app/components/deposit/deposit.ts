import { Component } from '@angular/core';
import { AccountService } from '../../services/accountService';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Backtohome } from '../backtohome/backtohome';

@Component({
  selector: 'app-deposit',
  imports: [FormsModule, Backtohome],
  templateUrl: './deposit.html',
  styleUrl: './deposit.css',
})
export class Deposit {

  accNo!: number;
  amount!: number;

  constructor(private service: AccountService) {}

  deposit() {
    this.service.deposit(this.accNo, this.amount).subscribe({
      next: acc => alert('New Balance: ' + acc.balance)
    });
  }


}
