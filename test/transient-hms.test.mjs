import test from 'node:test';
import assert from 'node:assert/strict';
import { normalize } from '../src/normalize.js';

// attr 0x05000500, code 0x00010031 => 0500_0500_0001_0031
test('el HMS "Studio no compatible" (transitorio de cliente) no cuenta como error', () => {
  const s = normalize({ print: { gcode_state: 'IDLE', hms: [{ attr: 0x05000500, code: 0x00010031 }] } });
  assert.equal(s.hms.length, 0);
  assert.equal(s.hasErrors, false);
});

test('otros HMS siguen apareciendo', () => {
  const s = normalize({ print: { gcode_state: 'IDLE', hms: [{ attr: 0x05000500, code: 0x00010029 }] } });
  assert.equal(s.hms.length, 1);
  assert.equal(s.hasErrors, true);
});
