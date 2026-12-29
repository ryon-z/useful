// 2027 연봉·월급 실수령액 계산 공통 로직 (salary/, salary-timer/ 공용)
// 근거: 국민연금(보건복지부 고시 제2026-31호), 건강·장기요양 2027 요율, 소득세법 시행령 별표 2 근로소득 간이세액표
// 반환값 단위: 월(원). 비과세액은 월 기준.
// 10원 미만 절사. 1e-6은 3,000,000 × 0.009 = 26999.999… 같은 부동소수점 오차 보정
function floorTo10(amount) {
  return Math.floor(amount / 10 + 1e-6) * 10;
}

function computeSalaryDetails(annualGross, nonTaxMonthly, familyCount, childCount) {
  const monthlyGross = Math.floor(annualGross / 12);
  const taxableMonthly = Math.max(0, monthlyGross - nonTaxMonthly);

  // 1. 국민연금 (2027 근로자 5%, 기준소득월액 상한 6,590,000원·하한 410,000원: 2026.7~2027.6 고시)
  const pensionBase = Math.min(6590000, Math.max(410000, taxableMonthly));
  const nationalPension = floorTo10(pensionBase * 0.05);

  // 2. 건강보험 (2027 근로자 3.595%, 총 7.19% 동결)
  const healthInsurance = floorTo10(taxableMonthly * 0.03595);

  // 3. 장기요양 (2027 소득 대비 0.9994% = 건보료의 약 13.90%)
  const longTermCare = floorTo10(healthInsurance * 0.139);

  // 4. 고용보험 (0.9%, 1.0% 인상안은 2026-12-29 기준 미공포)
  const employmentInsurance = floorTo10(taxableMonthly * 0.009);

  // 5. 근로소득세 (국세청 근로소득 간이세액표)
  const monthlyIncomeTax = computeWithholdingTax(taxableMonthly, familyCount, childCount);
  const localIncomeTax = floorTo10(monthlyIncomeTax * 0.1);

  const totalDeductions = nationalPension + healthInsurance + longTermCare + employmentInsurance + monthlyIncomeTax + localIncomeTax;
  const netMonthly = Math.max(0, monthlyGross - totalDeductions);

  return {
    monthlyGross,
    netMonthly,
    totalDeductions,
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    monthlyIncomeTax,
    localIncomeTax
  };
}

// 구간별 누진 합계. brackets: [구간 상한, 율]
function sumBrackets(amount, brackets) {
  let total = 0;
  let from = 0;
  for (const [to, rate] of brackets) {
    if (amount > from) total += (Math.min(amount, to) - from) * rate;
    from = to;
  }
  return total;
}

// 근로소득 간이세액표 (소득세법 시행령 별표 2). 월급여(비과세 제외)·공제대상가족(본인 포함)·8~20세 자녀 수 → 월 소득세
// 표는 급여 구간의 중간값으로 계산돼 있고 국민연금 4.5%·상한 449만, 근로소득세액공제 한도 66/63/50만이 고정값이다.
// 현행 보험료율이나 소득세법 제59조 한도로 바꾸면 표와 어긋난다. 검증: scripts/check-salary-tax.js
function computeWithholdingTax(monthly, familyCount, childCount) {
  const TOP = 10000000;
  let pay = Math.min(monthly, TOP);
  if (pay < TOP) {
    const step = pay < 1500000 ? 5000 : pay < 3000000 ? 10000 : 20000;
    pay = Math.floor(pay / step) * step + step / 2;
  }
  const annual = pay * 12;

  const earnedDeduction = sumBrackets(annual, [[5000000, 0.7], [15000000, 0.4], [45000000, 0.15], [100000000, 0.05], [Infinity, 0.02]]);
  const pension = Math.floor(Math.min(4490000, Math.floor(pay / 1000) * 1000) * 0.045 / 10) * 10 * 12;
  const [base, r1, r2, r3] = familyCount === 1 ? [3100000, 0.04, 0.015, 0.005]
    : familyCount === 2 ? [3600000, 0.04, 0.02, 0.01]
    : [5000000, 0.07, 0.05, 0.03];
  let special = base;
  if (annual <= 45000000) special += annual * r1 - Math.max(0, annual - 30000000) * 0.05;
  else special += annual * (annual <= 70000000 ? r2 : r3);
  if (familyCount >= 3) special += Math.max(0, annual - 40000000) * 0.04;

  const taxBase = Math.max(0, annual - earnedDeduction - familyCount * 1500000 - pension - special);
  const tax = sumBrackets(taxBase, [[14000000, 0.06], [50000000, 0.15], [88000000, 0.24], [Infinity, 0.35]]);
  const creditLimit = annual <= 55000000 ? 660000
    : annual <= 70000000 ? Math.max(630000, 660000 - (annual - 55000000) * 0.5)
    : Math.max(500000, 630000 - (annual - 70000000) * 0.5);
  const credit = Math.min(creditLimit, sumBrackets(tax, [[500000, 0.55], [Infinity, 0.3]]));
  let result = Math.floor((tax - credit) / 12 / 10) * 10;

  // 월 1,000만 원 초과분 (별표 2 가산식: 1,400만·2,800만·3,000만·4,500만·8,700만 원 구간)
  if (monthly > TOP) {
    result += 25000 + sumBrackets(monthly - TOP, [[4000000, 0.98 * 0.35], [18000000, 0.98 * 0.38], [20000000, 0.98 * 0.4], [35000000, 0.4], [77000000, 0.42], [Infinity, 0.45]]);
  }

  // 8~20세 자녀 공제 (2026.2.27 개정): 1명 20,830 / 2명 45,830 / 초과 1명당 33,330
  if (childCount === 1) result -= 20830;
  else if (childCount >= 2) result -= 45830 + (childCount - 2) * 33330;

  result = Math.floor(result / 10) * 10;
  return result < 1000 ? 0 : result; // 소액부징수
}
