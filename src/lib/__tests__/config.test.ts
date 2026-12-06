import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config.ts';

describe('Site Configuration - DocConnect Pro', () => {
  it('has valid brand title and tagline', () => {
    assert.equal(siteConfig.name, 'DocConnect Pro');
    assert.ok(siteConfig.tagline.includes('Healthcare Professionals'));
  });

  it('provides all 7 essential navigation links', () => {
    const labels = siteConfig.nav.map((n) => n.label);
    assert.ok(labels.includes('Home'));
    assert.ok(labels.includes('About'));
    assert.ok(labels.includes('Features'));
    assert.ok(labels.includes('For Doctors'));
    assert.ok(labels.includes('For Hospitals'));
    assert.ok(labels.includes('Jobs'));
    assert.ok(labels.includes('Contact'));
  });

  it('includes proper platform and company footer links', () => {
    assert.ok(siteConfig.footerLinks.platform.length >= 4);
    assert.ok(siteConfig.footerLinks.company.length >= 4);
    assert.ok(siteConfig.footerLinks.company.some((c) => c.href === '/privacy-policy'));
    assert.ok(siteConfig.footerLinks.company.some((c) => c.href === '/terms-and-conditions'));
  });

  it('configures contact email and API default endpoint safely', () => {
    assert.ok(siteConfig.contactEmail.includes('@'));
    assert.ok(siteConfig.apiBaseUrl);
  });
});
