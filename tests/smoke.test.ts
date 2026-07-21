import { describe, expect, it } from 'bun:test';
import { unocss } from '../src/index';

describe('@manicjs/unocss', () => {
  it('returns plugin descriptor', () => {
    const plugin = unocss();
    expect(plugin.name).toBe('@manicjs/unocss');
  });
});
