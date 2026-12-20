import { describe, it, expect } from 'vitest';

import carnivalInfo from './cgss_carnival_info.json';

describe('cgss_carnival_info.json', () => {
  it('应至少包含一个预设', () => {
    expect(carnivalInfo.length).toBeGreaterThan(0);
  });

  it('每个预设应包含非空的 nameFilter 和 information', () => {
    for (const preset of carnivalInfo) {
      expect(typeof preset.nameFilter).toBe('string');
      expect(preset.nameFilter.trim().length).toBeGreaterThan(0);
      expect(typeof preset.information).toBe('string');
      expect(preset.information.trim().length).toBeGreaterThan(0);
    }
  });

  it('每个 nameFilter 应至少包含一个名字字符', () => {
    for (const preset of carnivalInfo) {
      expect(preset.nameFilter).toMatch(/[^ ,、\n\r]/);
    }
  });

  it('information 应唯一', () => {
    const infos = carnivalInfo.map((preset) => preset.information);

    expect(new Set(infos).size).toBe(infos.length);
  });
});
