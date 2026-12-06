import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { colors, spacing, radius, shadow } from '../design-tokens.ts';
import { cn, truncate, formatDate } from '../utils.ts';
import { siteConfig } from '../config.ts';

describe('DocConnect Pro - Design Tokens', () => {
  it('defines the correct brand primary color (#0066FF)', () => {
    assert.equal(colors.primary, '#0066FF');
  });

  it('defines the healthcare surface colors', () => {
    assert.equal(colors.background, '#F5F8FC');
    assert.equal(colors.card, '#FFFFFF');
    assert.equal(colors.border, '#E4EAF2');
  });

  it('defines standard text contrast colors', () => {
    assert.equal(colors.textPrimary, '#101828');
    assert.equal(colors.textSecondary, '#667085');
  });

  it('defines radius and shadow design tokens', () => {
    assert.equal(radius.md, '10px');
    assert.equal(spacing.md, '16px');
    assert.ok(shadow.sm);
    assert.ok(shadow.lg);
  });
});

describe('DocConnect Pro - Utility Functions', () => {
  it('combines classes properly using cn', () => {
    const className = cn('btn-primary', 'px-4', { active: true, disabled: false });
    assert.ok(className.includes('btn-primary'));
    assert.ok(className.includes('px-4'));
    assert.ok(className.includes('active'));
    assert.ok(!className.includes('disabled'));
  });

  it('truncates long strings with ellipsis', () => {
    const text = 'Comprehensive Healthcare Professional Network';
    assert.equal(truncate(text, 13), 'Comprehensive…');
    assert.equal(truncate(text, 100), text);
  });

  it('formats dates consistently', () => {
    const formatted = formatDate('2026-05-15T12:00:00Z');
    assert.ok(formatted.includes('2026'));
    assert.ok(formatted.includes('May'));
  });
});

describe('DocConnect Pro - Site Configuration', () => {
  it('contains valid branding and navigation routes', () => {
    assert.equal(siteConfig.name, 'DocConnect Pro');
    assert.ok(siteConfig.nav.length >= 7);
    assert.ok(siteConfig.nav.some((n) => n.href === '/'));
    assert.ok(siteConfig.nav.some((n) => n.href === '/for-doctors'));
    assert.ok(siteConfig.nav.some((n) => n.href === '/for-hospitals'));
    assert.ok(siteConfig.nav.some((n) => n.href === '/jobs'));
    assert.ok(siteConfig.nav.some((n) => n.href === '/features'));
    assert.ok(siteConfig.nav.some((n) => n.href === '/about'));
    assert.ok(siteConfig.nav.some((n) => n.href === '/contact'));
  });

  it('has valid footer links mapping', () => {
    assert.ok(siteConfig.footerLinks.platform.length > 0);
    assert.ok(siteConfig.footerLinks.company.length > 0);
  });
});
