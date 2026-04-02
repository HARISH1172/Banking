package com.example.Banking.service;

import com.example.Banking.model.Account;

import java.util.List;

public interface AccountService {
    Account createAccount(Account account);
    Account deposit(Long accNo, double amount);
    Account withdraw(Long accNo, double amount);
    void transfer(Long from, Long to, double amount);
    double getBalance(Long accNo);
}


