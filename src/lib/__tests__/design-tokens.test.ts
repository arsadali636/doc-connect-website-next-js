import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { colors, spacing, radius, shadow } from '../design-tokens.ts';

describe('Design Tokens - DocConnect Pro', () => {
  it('defines the correct brand primary color (#0066FF)', () => {
    assert.equal(colors.primary, '#0066FF');
  });

  it('defines the primary dark variant (#0052CC)', () => {
    assert.equal(colors.primaryDark, '#0052CC');
  });

  it('defines the primary light tint (#E8F0FF)', () => {
    assert.equal(colors.primaryLight, '#E8F0FF');
  });

  it('defines background and card surfaces', () => {
    assert.equal(colors.background, '#F5F8FC');
    assert.equal(colors.card, '#FFFFFF');
    assert.equal(colors.border, '#E4EAF2');
  });

  it('defines text hierarchy colors', () => {
    assert.equal(colors.textPrimary, '#101828');
    assert.equal(colors.textSecondary, '#667085');
    assert.equal(colors.textTertiary, '#98A2B3');
  });

  it('defines system status colors', () => {
    assert.equal(colors.success, '#12B76A');
    assert.equal(colors.warning, '#F59E0B');
    assert.equal(colors.error, '#D92D20');
  });

  it('defines responsive spacing tokens', () => {
    assert.equal(spacing.xs, '4px');
    assert.equal(spacing.sm, '8px');
    assert.equal(spacing.md, '16px');
    assert.equal(spacing.lg, '24px');
    assert.equal(spacing.xl, '32px');
  });

  it('defines border radius tokens', () => {
    assert.equal(radius.sm, '6px');
    assert.equal(radius.md, '10px');
    assert.equal(radius.lg, '14px');
    assert.equal(radius.full, '9999px');
  });

  it('defines layered elevation shadows', () => {
    assert.ok(shadow.sm.includes('rgba(16, 24, 40'));
    assert.ok(shadow.md.includes('rgba(16, 24, 40'));
    assert.ok(shadow.lg.includes('rgba(16, 24, 40'));
  });
});
