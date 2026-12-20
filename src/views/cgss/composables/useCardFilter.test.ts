import { ref } from 'vue';

import { describe, it, expect } from 'vitest';

import carnivalInfo from '../data/cgss_carnival_info.json';
import { useCardFilter } from './useCardFilter';

/**
 * 构造一个确定不出现在原始筛选串中的名字。
 * 用 includes 判断而非分割，避免复刻被测实现的分割逻辑。
 * '·' 不是分隔符，追加后仍是一个整体名字。
 */
const makeAbsentName = (rawNameFilter: string) => {
  let name = '不存在的名字';
  while (rawNameFilter.includes(name)) name += '·';
  return name;
};

// 分割结果中不应残留的分隔符
const SEPARATOR = /[ ,、\n\r]/;

describe('useCardFilter', () => {
  // ==================== splitNameFilter 测试 ====================

  describe('splitNameFilter', () => {
    describe('分隔符处理', () => {
      it('应按空格分割名字', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織 櫻井桃華 関裕美';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華', '関裕美']);
      });

      it('应按半角逗号分割名字', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織,櫻井桃華,関裕美';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華', '関裕美']);
      });

      it('应按全角顿号分割名字', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織、櫻井桃華、関裕美';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華', '関裕美']);
      });

      it('应按换行符分割名字', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織\n櫻井桃華\n関裕美';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華', '関裕美']);
      });

      it('应按 CRLF 换行分割名字', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織\r\n櫻井桃華';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華']);
      });

      it('应处理混合分隔符', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織 櫻井桃華、関裕美,大沼くるみ\n松原早耶';

        expect(splitNameFilter.value).toEqual([
          '奥山沙織',
          '櫻井桃華',
          '関裕美',
          '大沼くるみ',
          '松原早耶',
        ]);
      });

      it('连续分隔符应合并为一个分隔', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '奥山沙織,、  櫻井桃華';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華']);
      });

      it('不应把片假名中点当作分隔符', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = 'メアリー・コクラン イヴ・サンタクロース';

        expect(splitNameFilter.value).toEqual(['メアリー・コクラン', 'イヴ・サンタクロース']);
      });
    });

    describe('空值和边界处理', () => {
      it('空字符串应返回空数组', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '';

        expect(splitNameFilter.value).toEqual([]);
      });

      it('只有分隔符的字符串应返回空数组', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '   \n\n、、、,,,   ';

        expect(splitNameFilter.value).toEqual([]);
      });

      it('应去除名字前后的空白并过滤空字符串', () => {
        const { inputNameFilter, splitNameFilter } = useCardFilter();
        inputNameFilter.value = '  奥山沙織  櫻井桃華  ';

        expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華']);
      });
    });

    describe('默认值', () => {
      it('应使用 JSON 数据的第一个预设作为默认值', () => {
        // 接线规格：默认取第一条预设；用索引引用，追加数据后仍然成立
        const { inputNameFilter } = useCardFilter();

        expect(inputNameFilter.value).toBe(carnivalInfo[0]!.nameFilter);
      });
    });
  });

  // ==================== isNameMatched 测试 ====================

  describe('isNameMatched', () => {
    describe('空值情况', () => {
      it('空名字应返回 true', () => {
        const { isNameMatched } = useCardFilter();
        expect(isNameMatched('')).toBe(true);
      });

      it('undefined 名字应返回 true', () => {
        const { isNameMatched } = useCardFilter();
        expect(isNameMatched(undefined)).toBe(true);
      });
    });

    describe('空过滤列表', () => {
      it('过滤列表为空时应返回 true', () => {
        const { inputNameFilter, splitNameFilter, isNameMatched } = useCardFilter();
        inputNameFilter.value = '';

        expect(splitNameFilter.value).toEqual([]);
        expect(isNameMatched('奥山沙織')).toBe(true);
        expect(isNameMatched('櫻井桃華')).toBe(true);
      });
    });

    describe('精确匹配', () => {
      it('应精确匹配名字（不是包含匹配）', () => {
        const { inputNameFilter, isNameMatched } = useCardFilter();
        inputNameFilter.value = '奥山沙織';

        // 精确匹配应返回 true
        expect(isNameMatched('奥山沙織')).toBe(true);
        // 包含但不精确匹配应返回 false
        expect(isNameMatched('奥山沙織子')).toBe(false);
        expect(isNameMatched('奥山')).toBe(false);
      });

      it('应匹配多个名字中的任意一个', () => {
        const { inputNameFilter, isNameMatched } = useCardFilter();
        inputNameFilter.value = '奥山沙織 櫻井桃華 関裕美';

        expect(isNameMatched('奥山沙織')).toBe(true);
        expect(isNameMatched('櫻井桃華')).toBe(true);
        expect(isNameMatched('関裕美')).toBe(true);
        expect(isNameMatched('大沼くるみ')).toBe(false);
      });

      it('应把含中点的名字作为整体匹配', () => {
        const { inputNameFilter, isNameMatched } = useCardFilter();
        inputNameFilter.value = 'メアリー・コクラン';

        expect(isNameMatched('メアリー・コクラン')).toBe(true);
        expect(isNameMatched('メアリー')).toBe(false);
        expect(isNameMatched('コクラン')).toBe(false);
      });
    });
  });

  // ==================== getNameFilterDataList 测试 ====================

  describe('getNameFilterDataList', () => {
    it('应返回完整的名字筛选数据列表', () => {
      const { getNameFilterDataList } = useCardFilter();

      expect(getNameFilterDataList()).toEqual(carnivalInfo);
    });
  });

  // ==================== 外部 ref 测试 ====================

  describe('外部 ref 双向绑定', () => {
    it('应能使用外部传入的 ref', () => {
      const externalRef = ref('奥山沙織 櫻井桃華');
      const { inputNameFilter, splitNameFilter, isNameMatched } = useCardFilter(externalRef);

      // 初始值应来自外部 ref
      expect(inputNameFilter.value).toBe('奥山沙織 櫻井桃華');
      expect(splitNameFilter.value).toEqual(['奥山沙織', '櫻井桃華']);

      // 修改外部 ref 应影响内部状态
      externalRef.value = '関裕美 大沼くるみ';

      expect(splitNameFilter.value).toEqual(['関裕美', '大沼くるみ']);
      expect(isNameMatched('関裕美')).toBe(true);
      expect(isNameMatched('奥山沙織')).toBe(false);
    });

    it('修改 inputNameFilter 应同步到外部 ref', () => {
      const externalRef = ref('初始值');
      const { inputNameFilter, splitNameFilter } = useCardFilter(externalRef);

      inputNameFilter.value = '松原早耶 桃井あずき';

      // 外部 ref 应同步更新
      expect(externalRef.value).toBe('松原早耶 桃井あずき');
      expect(splitNameFilter.value).toEqual(['松原早耶', '桃井あずき']);
    });
  });

  // ==================== 响应式测试 ====================

  describe('响应式更新', () => {
    it('修改过滤列表后应立即更新匹配结果', () => {
      const { inputNameFilter, isNameMatched } = useCardFilter();

      inputNameFilter.value = '甲 乙';
      expect(isNameMatched('甲')).toBe(true);
      expect(isNameMatched('丙')).toBe(false);

      // 切换到新的过滤列表
      inputNameFilter.value = '丙';

      expect(isNameMatched('丙')).toBe(true);
      // 原过滤列表中的名字不再匹配
      expect(isNameMatched('甲')).toBe(false);
    });

    it('清空过滤列表后应恢复为全部匹配', () => {
      const { inputNameFilter, isNameMatched } = useCardFilter();

      inputNameFilter.value = '甲';
      expect(isNameMatched('乙')).toBe(false);

      inputNameFilter.value = '';
      expect(isNameMatched('乙')).toBe(true);
    });
  });

  // ==================== 与真实数据集成 ====================

  describe('与真实数据集成', () => {
    it('每个预设的分割结果都不应残留分隔符', () => {
      const { inputNameFilter, splitNameFilter } = useCardFilter();

      for (const preset of carnivalInfo) {
        inputNameFilter.value = preset.nameFilter;
        const names = splitNameFilter.value;

        expect(names.length).toBeGreaterThan(0);
        for (const name of names) {
          expect(name).toBe(name.trim());
          expect(name).not.toMatch(SEPARATOR);
          expect(name.length).toBeGreaterThan(0);
        }
      }
    });

    it('每个预设都不应匹配不存在的名字', () => {
      const { inputNameFilter, isNameMatched } = useCardFilter();

      for (const preset of carnivalInfo) {
        inputNameFilter.value = preset.nameFilter;

        expect(isNameMatched(makeAbsentName(preset.nameFilter))).toBe(false);
      }
    });
  });
});
