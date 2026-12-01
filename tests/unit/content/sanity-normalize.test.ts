import {describe, expect, it} from 'vitest';
import {normalize} from '@/lib/sanity/client';

describe('normalize (Sanity results → mock-data shape)', () => {
  it('drops nulls so optional fields come back undefined', () => {
    expect(normalize({_id: 'a', cohort: null, name: {en: 'Jiwon', ko: null}})).toEqual({_id: 'a', name: {en: 'Jiwon'}});
  });

  it('fills a blank English value from Korean', () => {
    expect(normalize({name: {en: null, ko: '김지원'}})).toEqual({name: {en: '김지원', ko: '김지원'}});
    expect(normalize({expertise: {en: [], ko: ['회계']}})).toEqual({expertise: {en: ['회계'], ko: ['회계']}});
  });

  it('removes localized fields with no value in either language', () => {
    expect(normalize({_id: 'a', jobTitle: {en: null, ko: null}, bio: {en: '  ', ko: ''}})).toEqual({_id: 'a'});
  });

  it('removes objects whose fields are all missing', () => {
    expect(normalize({_id: 'r', file: {url: null, sizeBytes: null}})).toEqual({_id: 'r'});
  });

  it('normalizes every document in a list', () => {
    expect(normalize([{_id: 'a', company: {}}, null])).toEqual([{_id: 'a'}]);
  });
});
