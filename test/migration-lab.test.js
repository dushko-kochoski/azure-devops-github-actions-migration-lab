const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');

test('creates a simple CI migration summary', () => {
  const modulePath = path.join(__dirname, '..', 'src', 'index.js');
  let app;

  try {
    app = require(modulePath);
  } catch (error) {
    assert.fail(`Expected src/index.js to export createMigrationSummary: ${error.message}`);
  }

  assert.equal(typeof app.createMigrationSummary, 'function');

  const summary = app.createMigrationSummary();

  assert.equal(summary.project, 'Azure DevOps to GitHub Actions Migration Lab');
  assert.deepEqual(summary.pipelineSteps, ['install dependencies', 'lint', 'test', 'build']);
  assert.equal(summary.azurePipelineFile, 'azure-pipelines.yml');
  assert.equal(summary.githubActionsFile, '.github/workflows/ci.yml');
});
