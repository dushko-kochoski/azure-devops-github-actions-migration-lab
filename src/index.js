'use strict';

function createMigrationSummary() {
  return {
    project: 'Azure DevOps to GitHub Actions Migration Lab',
    pipelineSteps: ['install dependencies', 'lint', 'test', 'build'],
    azurePipelineFile: 'azure-pipelines.yml',
    githubActionsFile: '.github/workflows/ci.yml'
  };
}

function formatSummary(summary = createMigrationSummary()) {
  return [
    summary.project,
    `Pipeline steps: ${summary.pipelineSteps.join(' -> ')}`,
    `Azure DevOps example: ${summary.azurePipelineFile}`,
    `GitHub Actions workflow: ${summary.githubActionsFile}`
  ].join('\n');
}

if (require.main === module) {
  console.log(formatSummary());
}

module.exports = {
  createMigrationSummary,
  formatSummary
};
