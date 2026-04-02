import { Injectable } from '@angular/core';
import { Account } from '../models/accountModel';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {

  private baseUrl = 'http://localhost:8080/api/accounts';

  constructor(private http: HttpClient) {}

  // ✅ CREATE ACCOUNT
  createAccount(account: Account): Observable<Account> {
    return this.http.post<Account>(this.baseUrl, account);
  }

  // ✅ DEPOSIT
  deposit(accountId: number, amount: number): Observable<Account> {
    return this.http.post<Account>(
      `${this.baseUrl}/deposit`,
      {
        accountId: accountId,
        amount: amount
      }
    );
  }

  // ✅ WITHDRAW
  withdraw(accountId: number, amount: number): Observable<Account> {
    return this.http.post<Account>(
      `${this.baseUrl}/withdraw`,
      {
        accountId,
        amount
      }
    );
  }

  // ✅ TRANSFER
  transfer(from: number, to: number, amount: number): Observable<void> {
    return this.http.post<void>(
      `${this.baseUrl}/transfer`,
      {
        fromAccount: from,
        toAccount: to,
        amount
      }
    );
  }

  // ✅ GET BALANCE
  getBalance(accountId: number): Observable<number> {
    return this.http.post<number>(
      `${this.baseUrl}/balance`,
      {
        accountId
      }
    );
  }
}
