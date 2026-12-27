'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const {execFileSync} = require('child_process');

/* eslint-disable security/detect-non-literal-fs-filename -- The runner owns this generated private workspace and runtime. */

const IDENTITY = 'Git Demo <git-demo@example.invalid>';

function prepareGitDemo(runtime, environment) {
  const config = path.join(runtime, 'gitconfig');
  const hooks = path.join(runtime, 'empty-hooks');
  fs.mkdirSync(hooks);
  fs.writeFileSync(config, [
    '[user]', 'name = Git Demo', 'email = git-demo@example.invalid',
    '[init]', 'defaultBranch = main',
    '[commit]', 'gpgSign = false',
    '[tag]', 'gpgSign = false',
    '[core]', 'autocrlf = false', `hooksPath = ${JSON.stringify(hooks.replaceAll('\\', '/'))}`,
    '[protocol]', 'allow = never', ''
  ].join('\n'), {flag: 'wx'});
  Object.assign(environment, {
    GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: config, GIT_TERMINAL_PROMPT: '0'
  });
}

function gitDemoEvidence(demo, commit) {
  if (!/^[a-f0-9]{40}$/.test(commit || '')) throw new Error('Git demo requires a verified commit hash.');
  return {
    commit, commitCount: demo.commitCount || 1, file: demo.expectedFile || 'README.md',
    contentSha256: crypto.createHash('sha256').update(demo.content).digest('hex'),
    message: demo.commitMessage, author: IDENTITY, committer: IDENTITY, clean: true, remotes: []
  };
}

function verifyGitDemo(workspace, demo, environment, execute = execFileSync) {
  const expectedFile = demo.expectedFile || 'README.md';
  const expectedCommitCount = demo.commitCount || 1;
  const expectedTracked = Array.from(new Set([...(demo.seedFiles || []).map(item => item.file), expectedFile])).sort();
  const names = fs.readdirSync(workspace).sort();
  if (JSON.stringify(names) !== JSON.stringify(['.git', ...expectedTracked].sort()) ||
      !fs.lstatSync(path.join(workspace, '.git')).isDirectory() ||
      expectedTracked.some(file => !fs.lstatSync(path.join(workspace, file)).isFile()) ||
      fs.readFileSync(path.join(workspace, expectedFile), 'utf8') !== demo.content) {
    throw new Error(`Git demo must contain only its local repository and the exact approved ${expectedFile}.`);
  }
  const git = args => execute('git', args, {
    cwd: workspace, env: environment, encoding: 'utf8', windowsHide: true, timeout: 10000, maxBuffer: 1024 * 1024
  });
  const root = git(['rev-parse', '--show-toplevel']).trim();
  const history = git(['log', '-1', '--format=%H%x00%B%x00%an <%ae>%x00%cn <%ce>']).trimEnd().split('\0');
  const allAuthorsClean = expectedCommitCount === 1 || git(['log', '--format=%an <%ae>%x00%cn <%ce>'])
    .trim().split(/\r?\n/).every(line => line === `${IDENTITY}\0${IDENTITY}`);
  if (path.resolve(root) !== path.resolve(workspace) ||
      git(['status', '--porcelain=v1', '--untracked-files=all']) !== '' ||
      git(['remote']) !== '' || git(['rev-list', '--all', '--count']).trim() !== String(expectedCommitCount) ||
      git(['ls-tree', '--name-only', '-rz', 'HEAD']) !== `${expectedTracked.join('\0')}\0` ||
      git(['show', `HEAD:${expectedFile}`]) !== demo.content || history.length !== 4 ||
      history[1].trimEnd() !== demo.commitMessage || history[2] !== IDENTITY || history[3] !== IDENTITY ||
      !allAuthorsClean) {
    throw new Error('Git demo did not produce exactly the approved first local commit, clean worktree, and no remotes.');
  }
  return gitDemoEvidence(demo, history[0]);
}

module.exports = {gitDemoEvidence, prepareGitDemo, verifyGitDemo};
