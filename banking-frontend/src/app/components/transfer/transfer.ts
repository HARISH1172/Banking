import { Component } from '@angular/core';
import { AccountService } from '../../services/accountService';
import { FormsModule } from '@angular/forms';
import { Backtohome } from '../backtohome/backtohome';

@Component({
  selector: 'app-transfer',
  imports: [FormsModule, Backtohome],
  templateUrl: './transfer.html',
  styleUrl: './transfer.css',
})
export class Transfer {

  from!: number;
  to!: number;
  amount!: number;

  constructor(private service: AccountService) {}

  transfer() {
    this.service.transfer(this.from, this.to, this.amount).subscribe({
      next: () => {
        alert('Transfer successful');
      },
      error: err => {
        alert(err.error?.message || 'Transfer failed');
      }
    });
  }

}
