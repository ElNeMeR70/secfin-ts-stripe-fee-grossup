import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-stripe-fee-grossup', () => {
  assert.equal(mod.grossUpCents(10000, 0.029, 30), 10330);
});
