import { expect, test } from '@playwright/test';
import { StatusCodes } from 'http-status-codes';


const BASE_URL_GET = 'https://backend.tallinn-learning.ee/test-orders/1';
const BASE_URL_PUT = 'https://backend.tallinn-learning.ee/test-orders/9';
const BASE_URL_DELETE = 'https://backend.tallinn-learning.ee/test-orders/9';

// Токен/ключ
const API_KEY = '1234567890123456';


test('GET order by ID - should return 200', async ({ request }) => {
  const response = await request.get(BASE_URL_GET, {
    headers: {
      'api_key': API_KEY
    }
  });

  console.log('GET status:', response.status());
  console.log('GET body:', await response.text());

  expect(response.status()).toBe(StatusCodes.OK);
});


test('PUT update order status - should return 200', async ({ request }) => {
  const body = {
    status: 'OPEN'
  };

  const response = await request.put(BASE_URL_PUT, {
    data: body,
    headers: {
      'api_key': API_KEY,

    }
  });

  console.log('PUT status:', response.status());
  console.log('PUT body:', await response.text());

  expect(response.status()).toBe(StatusCodes.OK);
});


test('DELETE order by ID - should return 200', async ({ request }) => {
  const response = await request.delete(BASE_URL_DELETE, {
    headers: {
      'api_key': API_KEY
    }
  });

  console.log('DELETE status:', response.status());
  console.log('DELETE body:', await response.text());

  expect(response.status()).toBe(204);
});

