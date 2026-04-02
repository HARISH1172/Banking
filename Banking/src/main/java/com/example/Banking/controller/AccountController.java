package com.example.Banking.controller;

import com.example.Banking.model.Account;
import com.example.Banking.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/accounts")
@RestController
public class AccountController {

    private final AccountService service;

    public AccountController(AccountService service) {
        this.service = service;
    }

    // ✅ CREATE ACCOUNT
    @PostMapping
    public ResponseEntity<Account> create(@Valid @RequestBody Account acc) {
        Account saved = service.createAccount(acc);
        return ResponseEntity.status(201).body(saved);
    }

    // ✅ DEPOSIT
    @PostMapping("/deposit")
    public ResponseEntity<Account> deposit(@RequestBody Map<String, Object> body) {
        Long accountId = Long.valueOf(body.get("accountId").toString());
        double amount = Double.parseDouble(body.get("amount").toString());

        return ResponseEntity.ok(service.deposit(accountId, amount));
    }

    // ✅ WITHDRAW
    @PostMapping("/withdraw")
    public ResponseEntity<Account> withdraw(@RequestBody Map<String, Object> body) {
        Long accountId = Long.valueOf(body.get("accountId").toString());
        double amount = Double.parseDouble(body.get("amount").toString());

        return ResponseEntity.ok(service.withdraw(accountId, amount));
    }

    // ✅ TRANSFER
    @PostMapping("/transfer")
    public ResponseEntity<Void> transfer(@RequestBody Map<String, Object> body) {
        Long from = Long.valueOf(body.get("fromAccount").toString());
        Long to = Long.valueOf(body.get("toAccount").toString());
        double amount = Double.parseDouble(body.get("amount").toString());

        service.transfer(from, to, amount);
        return ResponseEntity.ok().build();
    }

    // ✅ GET BALANCE
    @PostMapping("/balance")
    public ResponseEntity<Double> balance(@RequestBody Map<String, Object> body) {
        Long accountId = Long.valueOf(body.get("accountId").toString());
        return ResponseEntity.ok(service.getBalance(accountId));
    }
}
