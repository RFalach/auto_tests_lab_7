const fs = require('fs');
const data = JSON.parse(fs.readFileSync('results.json', 'utf8'));

let passed = 0, failed = 0, flaky = 0, skipped = 0;

function walk(suites) {
  for (const suite of suites || []) {
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        const results = test.results || [];
        const finalStatus = results[results.length - 1]?.status;
        const hadFailure = results.some(r => r.status === 'failed');

        if (finalStatus === 'passed' && hadFailure) flaky++;
        else if (finalStatus === 'passed') passed++;
        else if (finalStatus === 'failed' || finalStatus === 'timedOut') failed++;
        else skipped++;
      }
    }
    walk(suite.suites);
  }
}

walk(data.suites);

const summary = `Результати тестів

Пройдено ${passed}
Упало ${failed}
Нестабільних ${flaky}
Пропущено  ${skipped}
`;

fs.writeFileSync('summary.md', summary);
console.log(summary);
