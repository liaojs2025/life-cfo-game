import test from 'node:test';
import assert from 'node:assert/strict';
import { adjustAllocation } from '../dist/atlas-allocation.js';
import { validateAllocation, ASSET_KEYS } from '../dist/atlas-engine.js';

const initial = Object.freeze({cash:15,broad:35,bond:20,gold:10,tech:10,consumer:5,health:5});

test('dragging or entering a holding trades only with cash, bounded by the available balance', () => {
  for (const key of ASSET_KEYS.slice(1)) {
    for (const request of [-4,0,1.5,8,19,32,75,100,200]) {
      const next = adjustAllocation(initial,key,request);
      const actual = Math.min(initial[key]+initial.cash, Math.max(0,Math.round(request)));
      assert.deepEqual(next, {...initial,[key]:actual,cash:initial.cash+initial[key]-actual});
      assert.deepEqual(validateAllocation(next),next);
    }
  }
  const spent = adjustAllocation(initial,'gold',90);
  assert.deepEqual(adjustAllocation(spent,'tech',70),spent);
  const reduced = adjustAllocation(spent,'gold',20);
  assert.deepEqual(adjustAllocation(reduced,'health',10), {...spent,gold:20,health:10});
  assert.deepEqual(adjustAllocation(initial,'bond',NaN),initial);
});

test('explicit cash edits distribute integer remainders deterministically, including all-cash portfolios', () => {
  const all = adjustAllocation(initial,'cash',100);
  assert.deepEqual(adjustAllocation(all,'cash',0),{cash:0,broad:17,bond:17,gold:17,tech:17,consumer:16,health:16});
  const one = adjustAllocation(all,'tech',100);
  assert.deepEqual(adjustAllocation(one,'cash',35),{...one,cash:35,tech:65});
  for (let cash=0;cash<=100;cash++) {
    const result = adjustAllocation(initial,'cash',cash);
    assert.deepEqual(validateAllocation(result),result);
    for (const key of ASSET_KEYS.slice(1)) assert.ok(Math.abs(result[key]-(100-cash)*initial[key]/85)<1);
  }
});
