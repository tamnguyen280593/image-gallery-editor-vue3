import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import UploadImages from '@/components/UploadImages.vue';

describe('UploadImages', () => {
  let wrapper: any;

  beforeEach(() => {
    wrapper = mount(UploadImages);
  });

  it('renders properly', () => {
    expect(wrapper.text()).toContain('ファイルを選択する');
  });
});
