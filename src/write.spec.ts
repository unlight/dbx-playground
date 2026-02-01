import { createClient } from 'eventdbxjs';
import { afterAll, beforeAll, expect, it } from 'vitest';

const client = createClient({
  ip: process.env.EVENTDBX_HOST ?? '127.0.0.1',
  port: Number(process.env.EVENTDBX_PORT) || 6363,
  retry: {
    attempts: 3,
    initialDelayMs: 100,
    maxDelayMs: 1000,
  },
  tenantId: process.env.EVENTDBX_TENANT_ID ?? 'default',
  token: process.env.EVENTDBX_TOKEN,
  verbose: true,
});

beforeAll(async () => {
  await client.connect();
});

afterAll(async () => {
  await client.disconnect();
});

it('smoke', () => {
  expect(client).toBeTruthy();
});

it.skip('create user aggregate Create an aggregate and emit its initial event', async () => {
  const result = await client.create('user', '2', 'user_created', {
    payload: {
      email: '',
      name: 'Tamala Carrales',
    },
  });
  console.log('result', result);
  // aggregateId: '2',
  // aggregateType: 'user',
  // archived: false,
  // merkleRoot: '3ac8ee8fa634269dc73ad56c3ff8b0a9e223463fb8a25949b20d9bd04aa89b21',
  // state: { email: '', name: 'Tamala Carrales' },
  // version: 1
});

it('change email event Append a new event with an arbitrary JSON payload', async () => {
  const result = await client.apply('user', '1', 'user_email_changed', {
    payload: {
      email: 'goatlike@indamine.edu',
    },
  });
  console.log('result', result);
});
