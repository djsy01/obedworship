import { spawnSync } from 'node:child_process';

const npmPath = process.env.npm_execpath;

function npmCheck(label, directory, script) {
  const args = ['--prefix', directory, 'run', script];
  if (npmPath) return [label, process.execPath, [npmPath, ...args]];
  if (process.platform === 'win32') {
    // cmd.exe must launch npm.cmd and the arguments here are fixed check names.
    return [label, `npm.cmd ${args.join(' ')}`, [], { shell: true }];
  }
  return [label, 'npm', args];
}

const checks = [
  npmCheck('Build', 'client', 'build'),
  ['Line count', process.execPath, ['scripts/check-lines.mjs']],
  npmCheck('Vue types', 'client', 'typecheck'),
  npmCheck('Client lint', 'client', 'lint'),
  npmCheck('Server lint', 'server', 'lint'),
];

for (const [label, command, args, options] of checks) {
  console.log(`\n--- ${label} ---`);
  const result = spawnSync(command, args, { ...options, stdio: 'inherit' });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exitCode = 1;
  console.log(`${label}: ${result.status === 0 ? 'PASS' : 'FAIL'}`);
}
