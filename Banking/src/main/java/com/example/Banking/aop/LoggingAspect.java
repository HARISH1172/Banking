package com.example.Banking.aop;


import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    @Before("execution(* com.example.Banking.service.*.*(..))")
    public void logBefore() {
        System.out.println("Method Execution Started");
    }

    @After("execution(* com.example.Banking.service.*.*(..))")
    public void logAfter() {
        System.out.println("Method Execution Completed");
    }
}
