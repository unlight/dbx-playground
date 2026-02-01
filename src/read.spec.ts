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

it('smoke', async () => {
  expect(client).toBeTruthy();
  expect(await client.isConnected()).toBeTruthy();
});

it('List aggregates, optionally restricting to a specific aggregate type', async () => {
  const list = await client.list();
  console.log('list items', list.items);
});

it('user 1 Fetch a single aggregate snapshot', async () => {
  const snapshot = await client.get('user', '1');
  console.log('snapshot', snapshot);
});

it('user 1 List events for an aggregate', async () => {
  const events = await client.events('user', '1', {
    take: 2,
  });
  console.log('events', events);
  console.log('events items', events.items);
  console.log('events items last', events.items?.at(-1));
});

it.fails('List snapshots with optional aggregate filters', async () => {
  // node sdk does not expose it (see chatgpt answer)
  const sn = await client.snapshots();
  console.log('sn', sn);
});
