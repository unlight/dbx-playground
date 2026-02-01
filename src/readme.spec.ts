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

it('create', async () => {
  await client.create('user', '1', 'user_created');
});

it('List aggregates', async () => {
  const list = await client.list();
  console.log('readme.spec.ts:31', 'list', list);
});

it('apply event', async () => {
  const user = await client.get('user', '1');
  const version = (user?.version ?? 0) + 1;

  const applyRes = await client.apply('user', '1', 'user_registered', {
    payload: {
      email: 'jaya@example.com',
      first_name: 'Jaya' + version,
      last_name: 'Singh',
    },
  });
  console.log('readme.spec.ts:41', 'applyRes:', applyRes);
});

it('get', async () => {
  const user = await client.get('user', '1');
  console.log('readme.spec.ts:45', 'user', user);

  const userFields = await client.select('user', '1', ['first_name', 'email']);
  console.log('readme.spec.ts:48', 'userFields', userFields);
});

it('Read aggregates and events', async () => {
  const eventsResult = await client.events('user', '1', {
    sort: 'version-',
    take: 5,
  });

  console.log('readme.spec.ts:57', 'eventsResult', eventsResult.items);
});
