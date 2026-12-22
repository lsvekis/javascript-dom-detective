type('#note','hello');
check('Five code units leave fifteen', text('#remaining') === '15 characters left');
type('#note','1234567890123456789012345');
check('Over-budget display stops at zero', text('#remaining') === '0 characters left');
type('#note','');
check('Empty text restores the full allowance', text('#remaining') === '20 characters left');
