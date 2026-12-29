// shared/salary-tax.js 소득세가 국세청 근로소득 간이세액표(소득세법 시행령 별표 2)와 같은지 확인. 실행: node scripts/check-salary-tax.js
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const code = fs.readFileSync(path.join(__dirname, '../shared/salary-tax.js'), 'utf8');
const { computeWithholdingTax, computeSalaryDetails } = new Function(`${code}; return { computeWithholdingTax, computeSalaryDetails };`)();

// [월급여, 1인, 2인, 3인, 4인, 11인] — 별표 2에서 산식 구간·한도 경계가 걸리는 행
const rows = [
  [1055000, 0, 0, 0, 0, 0],
  [1060000, 1040, 0, 0, 0, 0],
  [1540000, 9740, 5240, 0, 0, 0],
  [2600000, 39690, 32020, 18650, 15270, 0],
  [3000000, 74350, 56850, 31940, 26690, 0],
  [3500000, 127220, 102220, 62460, 49340, 10640],
  [5000000, 335470, 306710, 237850, 219100, 87850],
  [5840000, 470380, 441000, 372100, 353350, 222100],
  [8000000, 959500, 909890, 768550, 738550, 528550],
  [9980000, 1503990, 1428170, 1198650, 1168650, 958650],
  [10000000, 1507400, 1431570, 1200840, 1170840, 960840]
];
for (const [pay, ...taxes] of rows) {
  [1, 2, 3, 4, 11].forEach((family, i) => {
    assert.strictEqual(computeWithholdingTax(pay, family, 0), taxes[i], `${pay}원 ${family}인`);
  });
}
// 1,000만 원 초과 가산식의 누적액
for (const [pay, extra] of [[14000000, 1397000], [28000000, 6610600], [30000000, 7394600], [45000000, 13394600], [87000000, 31034600]]) {
  assert.strictEqual(computeWithholdingTax(pay, 1, 0) - 1507400, extra, `${pay}원 가산`);
}
// 자녀 공제: 350만 원·4인·자녀 2명 = 49,340 - 45,830
assert.strictEqual(computeWithholdingTax(3500000, 4, 2), 3510);
assert.strictEqual(computeWithholdingTax(2000000, 4, 2), 0);
assert.strictEqual(computeSalaryDetails(0, 200000, 1, 0).monthlyIncomeTax, 0);
// 10원 미만 절사 부동소수점 오차: 300만 원 × 1.0% = 30,000원
assert.strictEqual(computeSalaryDetails(36000000, 0, 1, 0).employmentInsurance, 30000);
console.log('check-salary-tax: OK');
