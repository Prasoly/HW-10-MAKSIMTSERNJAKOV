import { expect } from "@playwright/test";

export class RiskLoan {
  income: number;
  debt: number;
  age: number;
  employed: boolean;
  loanAmount: number;
  loanPeriod: number;

  private constructor(
    income: number,
    debt: number,
    age: number,
    employed: boolean,
    loanAmount: number,
    loanPeriod: number,
  ) {
    this.income = income;
    this.debt = debt;
    this.age = age;
    this.employed = employed;
    this.loanAmount = loanAmount;
    this.loanPeriod = loanPeriod;
  }
