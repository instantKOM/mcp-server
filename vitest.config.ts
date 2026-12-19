import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Resolve the workspace dependency from its TypeScript source instead of the
// package entry (dist/index.js). dist/ only exists after an explicit api-client
// build, so without this alias the pre-commit hook (40-mcp-coverage) fails in
// fresh worktrees. Only the bare specifier is aliased; subpaths such as
// '@instantkom/api-client/idempotency.cjs' are committed files and resolve as-is.
const apiClientSource = fileURLToPath(
  new URL('../../packages/api-client/src/index.ts', import.meta.url),
);

const mysqlIntegrationProjects =
  process.env.AGENT_PROTOCOL_MYSQL_E2E === '1'
    ? [
        {
          extends: true,
          test: {
            name: 'mysql-integration',
            include: [
              'src/tests/integration/agent-protocol-oauth-mysql.test.ts',
            ],
            environment: 'node',
            testTimeout: 30000,
          },
        },
      ]
    : [];

export default defineConfig({
  resolve: {
    alias: [{ find: /^@instantkom\/api-client$/, replacement: apiClientSource }],
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/tests/unit/**/*.test.ts'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'contract',
          include: ['src/tests/contract/**/*.test.ts'],
          environment: 'node',
          testTimeout: 10000,
        },
      },
      {
        extends: true,
        test: {
          name: 'integration',
          include: ['src/tests/integration/mcp-protocol.test.ts'],
          environment: 'node',
          testTimeout: 30000,
        },
      },
      ...mysqlIntegrationProjects,
    ],
  },
});
