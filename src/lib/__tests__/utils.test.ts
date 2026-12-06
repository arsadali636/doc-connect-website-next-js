import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { cn, truncate, formatDate } from '../utils.ts';

describe('Utility Functions - DocConnect Pro', () => {
  it('combines class names correctly with cn()', () => {
    const result = cn('btn', 'btn-primary', { active: true, disabled: false });
    assert.ok(result.includes('btn'));
    assert.ok(result.includes('btn-primary'));
    assert.ok(result.includes('active'));
    assert.ok(!result.includes('disabled'));
  });

  it('truncates long strings with an ellipsis', () => {
    const longText = 'Cardiology and Advanced Cardiovascular Interventions';
    const truncated = truncate(longText, 15);
    assert.equal(truncated, 'Cardiology and …');
  });

  it('leaves short strings untouched during truncation', () => {
    const shortText = 'Pediatrics';
    assert.equal(truncate(shortText, 20), 'Pediatrics');
  });

  it('formats dates consistently', () => {
    const formatted = formatDate('2026-06-15T12:00:00Z');
    assert.equal(formatted, 'June 15, 2026');
  });
});
