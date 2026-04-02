import { Component } from '@angular/core';
import { AccountService } from '../../services/accountService';
import { FormsModule } from '@angular/forms';
import { Backtohome } from '../backtohome/backtohome';

@Component({
  selector: 'app-withdraw',
  imports: [FormsModule, Backtohome],
  templateUrl: './withdraw.html',
  styleUrl: './withdraw.css',
})
export class Withdraw {

  accNo!: number;
  amount!: number;

  constructor(private service: AccountService) {}

  withdraw() {
    this.service.withdraw(this.accNo, this.amount).subscribe({
      next: acc => {
        alert('Withdrawal successful. New Balance: ' + acc.balance);
      },
      error: err => {
        alert(err.error?.message || 'Insufficient balance');
      }
    });
  }

}
