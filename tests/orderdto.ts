import { expect } from "@playwright/test";


export interface LoanResponse {
  riskScore: number;
  riskLevel: string;
  riskPeriods: number[];
  applicationId: string;
  riskDecision: string;
}

export class OrderDTO {
  readonly income: number;
  readonly debt: number;
  readonly age: number;
  readonly employed: boolean;
  readonly loanAmount: number;
  readonly loanPeriod: number;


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


  static createRandomLoan(): OrderDTO {
    const income = Math.floor(Math.random() * 5001) + 1;
    const debt = Math.floor(Math.random() * 5001);
    const age = Math.floor(Math.random() * (100 - 17 + 1)) + 17;
    const employed = Math.random() > 0.5;
    const loanAmount = Math.floor(Math.random() * 10001) + 1;
    const loanPeriod = Math.floor(Math.random() * 120) + 1;

    return new OrderDTO(income, debt, age, employed, loanAmount, loanPeriod);
  }


  static verifyLoanData(data: OrderDTO): void {
    expect.soft(data.income).toBeGreaterThan(0);
    expect.soft(data.debt).toBeGreaterThanOrEqual(0);
    expect.soft(data.age).toBeGreaterThanOrEqual(17);
    expect.soft(typeof data.employed).toBe("boolean");
    expect.soft(data.loanAmount).toBeGreaterThan(0);
    expect.soft(data.loanPeriod).toBeGreaterThan(0);
  }
}
