import test from 'node:test';
import assert from 'node:assert/strict';
import { amountToInput } from '../lib/ops/money';

test('amountToInput accepts numeric and text amounts', () => {
  assert.equal(amountToInput('1234.56'), '1234,56');
  assert.equal(amountToInput(50000), '50000');
  assert.equal(amountToInput(1213.5), '1213,5');
  assert.equal(amountToInput(null), '');
  assert.equal(amountToInput(undefined), '');
  assert.equal(amountToInput(''), '');
});
