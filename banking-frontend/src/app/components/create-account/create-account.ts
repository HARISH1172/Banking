import { Component } from '@angular/core';
import { Account } from '../../models/accountModel';
import { AccountService } from '../../services/accountService';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Backtohome } from '../backtohome/backtohome';

@Component({
  selector: 'app-create-account',
  imports: [FormsModule, CommonModule, Backtohome],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css',
})
export class CreateAccount {

  account: Account = {
    name: '',
    age:0 ,
    mobile: ''
  };

  createdAccount?: Account;

  constructor(private service: AccountService) {}

  submit() {
  this.service.createAccount(this.account).subscribe({
    next: res => {
      this.createdAccount = res;
      alert('Account created successfully');
    },
    error: err => {
      console.error(err);
      alert('Validation failed: please check inputs');
    }
  });
}

}
