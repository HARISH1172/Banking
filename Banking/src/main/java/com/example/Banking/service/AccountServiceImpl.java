package com.example.Banking.service;

import com.example.Banking.model.Account;
import com.example.Banking.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AccountServiceImpl implements AccountService {

    @Autowired
    private AccountRepository repo;

    public Account createAccount(Account acc) {
        acc.setBalance(0);
        return repo.save(acc);
    }

    public Account deposit(Long accNo, double amt) {
        Account acc = repo.findById(accNo).orElseThrow();
        acc.setBalance(acc.getBalance() + amt);
        return acc;
    }

    public Account withdraw(Long accNo, double amt) {
        Account acc = repo.findById(accNo).orElseThrow();
        if (acc.getBalance() < amt)
            throw new RuntimeException("Insufficient Balance");
        acc.setBalance(acc.getBalance() - amt);
        return acc;
    }

    public void transfer(Long from, Long to, double amt) {
        withdraw(from, amt);
        deposit(to, amt);
    }

    public double getBalance(Long accNo) {
        return repo.findById(accNo).orElseThrow().getBalance();
    }
}


