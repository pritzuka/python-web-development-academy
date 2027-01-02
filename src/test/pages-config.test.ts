import { describe, expect, it } from 'vitest';
import { pagesBasePath } from '../../scripts/pages-config';

describe('GitHub Pages asset paths', () => {
  it('uses root paths for learnz.tekzbyte.com, even with a stale repository path', () => {
    expect(pagesBasePath('/python-web-development-academy/', 'https://learnz.tekzbyte.com')).toBe('/');
  });
  it('never creates protocol-relative asset paths from root input', () => {
    for (const input of [undefined, '', '/', '//']) expect(pagesBasePath(input, undefined)).toBe('/');
  });
  it('keeps repository-subfolder deployments working', () => {
    expect(pagesBasePath('/', 'https://pritzuka.github.io/python-web-development-academy/')).toBe('/python-web-development-academy/');
    expect(pagesBasePath('//python-web-development-academy//', undefined)).toBe('/python-web-development-academy/');
  });
});