import {
  getFakeDomainWord,
  getFakeWord,
  setReadOnlyProperty,
} from '../test-helpers';
import {
  checkIsExternalUrl,
  checkIsLocalhost,
  getSearchParams,
} from '../location';

describe('location utilities', () => {
  const locationOrig = window.location;

  beforeEach(() => {
    // delete window.location in order to override it
    delete (window as any).location;
  });

  afterEach(() => {
    setReadOnlyProperty(window, 'location', locationOrig);
  });

  describe('checkIsLocalhost()', () => {
    it('should return true if localhost', () => {
      setReadOnlyProperty(window, 'location', {
        hostname: 'localhost',
      });

      expect(checkIsLocalhost()).toBe(true);
    });

    it('should return false if NOT localhost', () => {
      setReadOnlyProperty(window, 'location', {
        hostname: getFakeDomainWord(),
      });

      expect(checkIsLocalhost()).toBe(false);
    });
  });

  describe('getSearchParams()', () => {
    it('should return expected value', () => {
      const key = getFakeWord();
      const value = getFakeWord();

      setReadOnlyProperty(window, 'location', {
        href: `${locationOrig.href}?${key}=${value}`,
      });

      const res = getSearchParams(key);

      expect(res).toBe(value);
    });
  });

  describe('checkIsExternalUrl()', () => {
    it.each([
      '/sg-alerts/',
      'https://dominicarrojado.com/',
      'https://razer-id.dominicarrojado.com/',
    ])('should return false for %s', (url) => {
      expect(checkIsExternalUrl(url)).toBe(false);
    });

    it.each([
      'https://www.razer.com/',
      'https://evil-dominicarrojado.com/',
      'https://dominicarrojado.com.evil.com/',
    ])('should return true for %s', (url) => {
      expect(checkIsExternalUrl(url)).toBe(true);
    });
  });
});
