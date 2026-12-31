import { render, screen } from '@testing-library/react';
import PrivacyPolicySection from '../privacyPolicySection';

describe('<PrivacyPolicySection />', () => {
  beforeEach(() => {
    render(<PrivacyPolicySection />);
  });

  it('should have expected anchors', () => {
    const privacyEmail = 'privacy@dominicarrojado.com';
    const homeAnchorEl = screen.queryByText('dominicarrojado.com');
    const projectsAnchorEls = screen.queryAllByText('Projects');
    const privacyEmailAnchorEl = screen.queryByText(privacyEmail);
    const unsubscribeAnchorEl = screen.queryByText('unsubscribe page');
    const internalLinkEls = [
      homeAnchorEl,
      ...projectsAnchorEls,
      privacyEmailAnchorEl,
      unsubscribeAnchorEl,
    ];

    const githubPagesAnchorEl = screen.queryAllByText('GitHub Pages')[1];
    const githubAnchorEl = screen.queryByText('GitHub');
    const githubPagesPolicyAnchorEl = screen.queryAllByText('here')[0];
    const meteorAnchorEl = screen.queryByText('Meteor');
    const meteorCloudAnchorEl = screen.queryAllByText('Galaxy Cloud')[0];
    const meteorCloudPolicyAnchorEl = screen.queryAllByText('here')[1];
    const cloudflarePagesAnchorEl =
      screen.queryAllByText('Cloudflare Pages')[1];
    const cloudflareAnchorEl = screen.queryByText('Cloudflare');
    const cloudflarePolicyAnchorEl = screen.queryAllByText('here')[2];
    const vercelAnchorEl = screen.queryAllByText('Vercel')[1];
    const vercelPolicyAnchorEl = screen.queryAllByText('here')[3];
    const googleAnchorEls = screen.queryAllByText('Google');
    const googleAnalyticsAnchorEl =
      screen.queryAllByText('Google Analytics')[1];
    const googleAnalyticsPolicyAnchorEl = screen.queryAllByText('here')[4];
    const googleAdsenseAnchorEl = screen.queryByText('Google AdSense Program');
    const googleAdsensePolicyAnchorEl = screen.queryAllByText('here')[5];
    const googleTagManagerAnchorEl =
      screen.queryAllByText('Google Tag Manager')[1];
    const googleTagManagerPolicyAnchorEl = screen.queryAllByText('here')[6];
    const microsoftClarityAnchorEl = screen.queryByText('Clarity');
    const microsoftAnchorEl = screen.queryByText('Microsoft');
    const microsoftClarityPolicyAnchorEl = screen.queryAllByText('here')[7];
    const cookiesAnchorEl = screen.queryAllByText('here')[8];
    const googleAdsenseCookieHowAnchorEl = screen.queryAllByText('here')[9];
    const externalLinkEls = [
      githubPagesAnchorEl,
      githubAnchorEl,
      githubPagesPolicyAnchorEl,
      meteorAnchorEl,
      meteorCloudAnchorEl,
      meteorCloudPolicyAnchorEl,
      cloudflarePagesAnchorEl,
      cloudflareAnchorEl,
      cloudflarePolicyAnchorEl,
      vercelAnchorEl,
      vercelPolicyAnchorEl,
      ...googleAnchorEls,
      googleAnalyticsAnchorEl,
      googleAnalyticsPolicyAnchorEl,
      googleAdsenseAnchorEl,
      googleAdsensePolicyAnchorEl,
      googleTagManagerAnchorEl,
      googleTagManagerPolicyAnchorEl,
      cookiesAnchorEl,
      googleAdsenseCookieHowAnchorEl,
    ];

    internalLinkEls.forEach((internalLinkEl) => {
      expect(internalLinkEl?.tagName).toBe('A');
      expect(internalLinkEl).not.toHaveAttribute('target');
      expect(internalLinkEl).not.toHaveAttribute('rel');
    });

    expect(homeAnchorEl).toHaveAttribute('href', '/');

    expect(projectsAnchorEls.length).toBe(2);
    projectsAnchorEls.forEach((projectsAnchorEl) => {
      expect(projectsAnchorEl).toHaveAttribute('href', '/projects');
    });

    expect(privacyEmailAnchorEl).toHaveAttribute(
      'href',
      `mailto:${privacyEmail}`
    );

    externalLinkEls.forEach((externalLinkEl) => {
      expect(externalLinkEl?.tagName).toBe('A');
      expect(externalLinkEl).toHaveAttribute('target', '_blank');
      expect(externalLinkEl).toHaveAttribute(
        'rel',
        'noopener noreferrer nofollow'
      );
    });

    expect(githubPagesAnchorEl).toHaveAttribute(
      'href',
      'https://pages.github.com/'
    );

    expect(githubAnchorEl).toHaveAttribute('href', 'https://github.com/');

    expect(githubPagesPolicyAnchorEl).toHaveAttribute(
      'href',
      'https://docs.github.com/en/github/site-policy/github-privacy-statement#github-pages'
    );

    expect(meteorAnchorEl).toHaveAttribute('href', 'https://www.meteor.com/');

    expect(meteorCloudAnchorEl).toHaveAttribute(
      'href',
      'https://galaxycloud.app'
    );

    expect(meteorCloudPolicyAnchorEl).toHaveAttribute(
      'href',
      'https://galaxycloud.app/legal/privacy-policy'
    );

    expect(cloudflarePagesAnchorEl).toHaveAttribute(
      'href',
      'https://pages.cloudflare.com/'
    );

    expect(cloudflareAnchorEl).toHaveAttribute(
      'href',
      'https://www.cloudflare.com/'
    );

    expect(cloudflarePolicyAnchorEl).toHaveAttribute(
      'href',
      'https://www.cloudflare.com/privacypolicy/'
    );

    expect(vercelAnchorEl).toHaveAttribute('href', 'https://vercel.com/');

    expect(vercelPolicyAnchorEl).toHaveAttribute(
      'href',
      'https://vercel.com/legal/privacy-notice'
    );

    expect(googleAnchorEls.length).toBe(3);
    googleAnchorEls.forEach((googleAnchorEl) => {
      expect(googleAnchorEl).toHaveAttribute('href', 'https://www.google.com/');
    });

    expect(googleAnalyticsAnchorEl).toHaveAttribute(
      'href',
      'https://analytics.google.com/'
    );

    expect(googleAnalyticsPolicyAnchorEl).toHaveAttribute(
      'href',
      'https://support.google.com/analytics/answer/6004245'
    );

    expect(googleAdsenseAnchorEl).toHaveAttribute(
      'href',
      'https://www.google.com/adsense/start/'
    );

    expect(googleAdsensePolicyAnchorEl).toHaveAttribute(
      'href',
      'https://support.google.com/adsense/answer/48182'
    );

    expect(googleTagManagerAnchorEl).toHaveAttribute(
      'href',
      'https://tagmanager.google.com/'
    );

    expect(googleTagManagerPolicyAnchorEl).toHaveAttribute(
      'href',
      'https://support.google.com/tagmanager/answer/9323295'
    );

    expect(microsoftClarityAnchorEl).toHaveAttribute(
      'href',
      'https://clarity.microsoft.com/'
    );

    expect(microsoftAnchorEl).toHaveAttribute(
      'href',
      'https://www.microsoft.com/'
    );

    expect(microsoftClarityPolicyAnchorEl).toHaveAttribute(
      'href',
      'https://docs.microsoft.com/en-us/clarity/faq#privacy'
    );

    expect(unsubscribeAnchorEl).toHaveAttribute('href', '/unsubscribe');

    expect(cookiesAnchorEl).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/HTTP_cookie'
    );

    expect(googleAdsenseCookieHowAnchorEl).toHaveAttribute(
      'href',
      'https://support.google.com/adsense/answer/7549925'
    );
  });

  it('should cover projects that we host ourselves', () => {
    expect(
      screen.queryByText(/This Policy also applies to projects that we host/)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/We do not control those websites/)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Projects that are not hosted in this Website/)
    ).not.toBeInTheDocument();
  });

  it('should have expected updated date', () => {
    const dateEl = screen.queryByText(
      'This document was last updated on 31 December 2026'
    );

    expect(dateEl).toBeInTheDocument();
  });
});
