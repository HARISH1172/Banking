import { RouterModule, Routes } from '@angular/router';
import { Balance } from './components/balance/balance';
import { Transfer } from './components/transfer/transfer';
import { Withdraw } from './components/withdraw/withdraw';
import { Deposit } from './components/deposit/deposit';
import { CreateAccount } from './components/create-account/create-account';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'create-account', component: CreateAccount },
  { path: 'deposit', component: Deposit },
  { path: 'withdraw', component: Withdraw },
  { path: 'transfer', component: Transfer },
  { path: 'balance', component: Balance },
  { path: '', redirectTo: 'create-account', pathMatch: 'full' }
];

