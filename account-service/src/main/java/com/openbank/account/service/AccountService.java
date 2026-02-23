package com.openbank.account.service;

import com.openbank.account.entity.Account;
import com.openbank.account.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class AccountService {

    @Autowired
    private AccountRepository accountRepository;

    public Account createAccount(Long userId) {
        Account account = Account.builder()
                .userId(userId)
                .accountNumber(UUID.randomUUID().toString()) // Simple generation
                .balance(BigDecimal.ZERO)
                .currency("USD")
                .build();
        return accountRepository.save(account);
    }

    public List<Account> getUserAccounts(Long userId) {
        return accountRepository.findByUserId(userId);
    }
}
