import {describe,expect,it} from 'vitest';
import {canOpenSource,counts,statisticValue,publicCitationUrl} from '@/lib/tracker';

describe('Evidence-aware statistics',()=>{
  it('keeps unknown national figures unknown, rather than zero',()=>{
    expect(statisticValue(null,false)).toBe('Unknown');
    expect(statisticValue(undefined,true)).toBe('अज्ञात');
    expect(statisticValue(0,false)).toBe('0');
  });
  it('excludes unchecked records from both verdict outcome counts',()=>{
    expect(counts([{status:'verdict',verification:'verified'},{status:'trial',verification:'verified'},{status:'no_update',verification:'verified'},{status:'verdict',verification:'unverified'}])).toEqual({final:1,withoutVerdict:2,unverified:1,total:4});
  });
});
describe('Case citation safeguards',()=>{
  it('only opens verified http sources',()=>{
    expect(canOpenSource('https://example.org/report','verified')).toBe(true);
    expect(canOpenSource('javascript:alert(1)','verified')).toBe(false);
    expect(canOpenSource('','verified')).toBe(false);
  });
  it.each(['unverified','unavailable','privacy_withheld'])('does not open %s links',(state)=>{
    expect(canOpenSource('https://example.org/report',state)).toBe(false);
    expect(publicCitationUrl('https://example.org/identifying-report',state)).toBe('');
  });
  it('keeps a checked public citation available',()=>{
    expect(publicCitationUrl('https://example.org/report','verified')).toBe('https://example.org/report');
  });
});