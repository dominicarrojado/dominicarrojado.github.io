import { MAIN_URL } from './constants';

export function checkIsLocalhost() {
  return window.location.hostname === 'localhost';
}

export function getSearchParams(name: string) {
  const { searchParams } = new URL(window.location.href);

  return searchParams.get(name);
}

export function checkIsExternalUrl(url: string) {
  const { hostname: mainHostname } = new URL(MAIN_URL);
  // relative URLs resolve to the main site
  const { hostname } = new URL(url, MAIN_URL);

  return hostname !== mainHostname && !hostname.endsWith(`.${mainHostname}`);
}
