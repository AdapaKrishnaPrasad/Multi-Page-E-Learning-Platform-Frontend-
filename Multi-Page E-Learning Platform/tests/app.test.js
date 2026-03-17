const { calculateGrade, calculatePercentage, passFail } = require('../js/app'); 

test('Grade calculation logic', () => {
    expect(calculateGrade(95)).toBe('A');
    expect(calculateGrade(80)).toBe('B');
    expect(calculateGrade(55)).toBe('C');
    expect(calculateGrade(40)).toBe('F');
});

test('Score percentage calculation', () => {
    const score = 3, total = 5;
    const percentage = calculatePercentage(score,total);
    expect(percentage).toBe(60);
});

test('Pass/Fail determination', () => {
    expect(passFail(60)).toBe(true);
    expect(passFail(30)).toBe(false);
});