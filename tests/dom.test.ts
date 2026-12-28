import { describe, it, expect } from 'vite-plus/test';
import baseHtml from '../base.html?raw';

describe('DOM check', () => {
  const parser = new DOMParser();
  const dom = parser.parseFromString(baseHtml, 'text/html');

  it('element with id "nameInput" should exist', () => {
    expect(dom.getElementById('nameInput')).toBeTruthy();
  });
});
