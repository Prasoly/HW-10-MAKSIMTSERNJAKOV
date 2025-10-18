import { test, expect } from "@playwright/test";
import { StatusCodes } from "http-status-codes";
import { OrderDTO } from './orderdto';
import Ajv from "ajv";
import { schema } from './schema';
import { LoanResponse } from './orderdto'; // Убедись, что интерфейс так и называется

const BASE_URL = "https://backend.tallinn-learning.ee/api/loan-calc/decision";

const ajv = new Ajv();
const validate = ajv.compile(schema);


test("Create a loan with a LOW risk", async ({ request }) => {
  const headers = { "Content-Type": "application/json" };

  const requestBody = OrderDTO.createRandomLoan();
  requestBody.income = 12999;
  requestBody.debt = 0;
  requestBody.employed = true;
  requestBody.loanAmount = 450;
  requestBody.loanPeriod = 12;

  OrderDTO.verifyLoanData(requestBody);

  const response = await request.post(BASE_URL, { data: requestBody, headers });
  expect(response.status()).toBe(StatusCodes.OK);

  const responseData = await response.json();
  const isValid = validate(responseData);
  expect(isValid).toBeTruthy();

  const data = responseData as LoanResponse;
  expect(data.riskLevel).toBe("Low Risk");
  expect(data.riskDecision).toBe("positive");
});


test("Create a loan with a MEDIUM risk", async ({ request }) => {
  const headers = { "Content-Type": "application/json" };

  const requestBody = OrderDTO.createRandomLoan();
  requestBody.income = 7000;
  requestBody.debt = 2000;
  requestBody.employed = true;
  requestBody.loanAmount = 1000;
  requestBody.loanPeriod = 6;

  OrderDTO.verifyLoanData(requestBody);

  const response = await request.post(BASE_URL, { data: requestBody, headers });
  expect(response.status()).toBe(StatusCodes.OK);

  const responseData = await response.json();
  const isValid = validate(responseData);
  expect(isValid).toBeTruthy();

  const data = responseData as LoanResponse;
  expect(data.riskLevel).toBe("Medium Risk");
  expect(data.riskDecision).toBe("positive");
});


test("Create a loan with a HIGH risk", async ({ request }) => {
  const headers = { "Content-Type": "application/json" };

  const requestBody = OrderDTO.createRandomLoan();
  requestBody.income = 500;
  requestBody.debt = 0;
  requestBody.employed = true;
  requestBody.loanAmount = 3000;
  requestBody.loanPeriod = 6;

  OrderDTO.verifyLoanData(requestBody);

  const response = await request.post(BASE_URL, { data: requestBody, headers });
  expect(response.status()).toBe(StatusCodes.OK);

  const responseData = await response.json();
  const isValid = validate(responseData);
  expect(isValid).toBeTruthy();

  const data = responseData as LoanResponse;
  expect(data.riskLevel).toBe("High Risk");
  expect(data.riskDecision).toBe("positive");
});


test("Create a loan with a VERY HIGH risk", async ({ request }) => {
  const headers = { "Content-Type": "application/json" };

  const requestBody = OrderDTO.createRandomLoan();
  requestBody.income = 500;
  requestBody.debt = 2000;
  requestBody.employed = true;
  requestBody.loanAmount = 3000;
  requestBody.loanPeriod = 12;

  OrderDTO.verifyLoanData(requestBody);

  const response = await request.post(BASE_URL, { data: requestBody, headers });
  expect(response.status()).toBe(StatusCodes.OK);

  const responseData = await response.json();
  const isValid = validate(responseData);
  expect(isValid).toBeTruthy();

  const data = responseData as LoanResponse;
  expect(data.riskLevel).toBe("Very High Risk");
  expect(data.riskDecision).toBe("negative");
});


test("Create a loan with an income of zero", async ({ request }) => {
  const headers = { "Content-Type": "application/json" };

  const requestBody = OrderDTO.createRandomLoan();
  requestBody.income = 0;

  const response = await request.post(BASE_URL, { data: requestBody, headers });
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST);
});

// 🔽 INVALID: DEBT < 0
test("Create a loan with a negative debt", async ({ request }) => {
  const headers = { "Content-Type": "application/json" };

  const requestBody = OrderDTO.createRandomLoan();
  requestBody.debt = -1;

  const response = await request.post(BASE_URL, { data: requestBody, headers });
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST);
});
