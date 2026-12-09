import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { itemKey, WorkbenchError } from './state.mjs';
import reviewChat from '../../../build/workflow/review-chat.js';

const execute = promisify(execFile);
export async function runGh(args, input) {
  if (input === undefined) {
    const { stdout } = await execute('gh', args, { windowsHide: true, timeout: 60000, maxBuffer: 20 * 1024 * 1024 });
    return JSON.parse(stdout);
  }
  return new Promise((resolve, reject) => {
    const child = execFile('gh', [...args, '--input', '-'], {
      windowsHide: true, timeout: 60000, maxBuffer: 20 * 1024 * 1024
    }, (error, stdout) => {
      if (error) reject(error);
      else {
        try { resolve(JSON.parse(stdout)); } catch (parseError) { reject(parseError); }
      }
    });
    child.stdin.on('error', reject);
    child.stdin.end(JSON.stringify(input));
  });
}

export function sourceIdentity(key) {
  itemKey(key);
  const match = /^([^:]+):(issue|pr):([1-9]\d*)$/.exec(key);
  if (!match) throw new WorkbenchError('This operation requires a GitHub item.');
  return { repo: match[1], kind: match[2], number: Number(match[3]) };
}

export function normalize(item, repo, kind) {
  return {
    key: `${repo}:${kind}:${item.number}`, number: item.number, repo, kind,
    title: item.title, url: item.html_url || item.url, state: item.state.toLowerCase(),
    author: item.author?.login ?? item.user?.login ?? null,
    updatedAt: item.updated_at || item.updatedAt, createdAt: item.created_at || item.createdAt,
    labels: (item.labels?.nodes || item.labels || []).map(label => label.name),
    assignees: (item.assignees?.nodes || item.assignees || []).map(user => user.login),
    draft: item.isDraft ?? item.draft ?? false, reviewDecision: item.reviewDecision || '',
    sourceVersion: item.headRefOid || item.head?.sha || item.updated_at || item.updatedAt
  };
}

export function isDocumentationTpi(item) {
  return !/verification tpi/i.test(item.title);
}

export function createGitHub(run = runGh) {
  const api = (endpoint, method = 'GET', body) => run(['api', '--hostname', 'github.com', endpoint, '--method', method], body);
  async function pages(endpoint) {
    const result = [];
    for (let page = 1; ; page++) {
      const rows = await api(`${endpoint}${endpoint.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
      if (!Array.isArray(rows)) throw new WorkbenchError('GitHub returned an unexpected list response.', 502);
      result.push(...rows);
      if (rows.length < 100) return result;
    }
  }
  async function milestones() {
    return (await pages('repos/microsoft/vscode/milestones?state=open'))
      .filter(item => /^\d+\.\d+\.\d+$/.test(item.title) && item.state === 'open')
      .map(item => ({ title: item.title, number: item.number, state: item.state }));
  }
  async function releaseTpis(milestone) {
    if (!Number.isSafeInteger(milestone) || milestone < 1) throw new WorkbenchError('Choose a release milestone.');
    return (await pages(`repos/microsoft/vscode/issues?milestone=${milestone}&state=all&labels=testplan-item`))
      .filter(item => !item.pull_request && isDocumentationTpi(item))
      .map(item => normalize(item, 'microsoft/vscode', 'issue'));
  }
  async function openPullRequests(repository) {
    if (!reviewChat.prRepositories.includes(repository)) throw new WorkbenchError('Choose a supported documentation repository.');
    return (await pages(`repos/${repository}/pulls?state=open&sort=updated&direction=desc`))
      .map(item => normalize(item, repository, 'pr'));
  }
  async function detail(key) {
    const { repo, kind, number } = sourceIdentity(key);
    const issue = await api(`repos/${repo}/issues/${number}`);
    const pull = kind === 'pr' ? await api(`repos/${repo}/pulls/${number}`) : undefined;
    if ((kind === 'pr') !== !!issue.pull_request) throw new WorkbenchError('GitHub item type does not match the requested action.');
    const [comments, reviews, reviewComments] = await Promise.all([
      pages(`repos/${repo}/issues/${number}/comments`),
      kind === 'pr' ? pages(`repos/${repo}/pulls/${number}/reviews`) : [],
      kind === 'pr' ? pages(`repos/${repo}/pulls/${number}/comments`) : []
    ]);
    return {
      ...normalize({ ...issue, ...(pull || {}) }, repo, kind),
      body: issue.body || '', merged: !!pull?.merged, targetBranch: pull?.base?.ref || '',
      comments: comments.map(comment => ({ id: comment.id, body: comment.body || '', url: comment.html_url, updatedAt: comment.updated_at })),
      reviews: reviews.map(review => ({ id: review.id, body: review.body || '', state: review.state, commit: review.commit_id })),
      reviewComments: reviewComments.map(comment => ({ id: comment.id, body: comment.body || '', path: comment.path, line: comment.line, updatedAt: comment.updated_at }))
    };
  }
  return {
    api, pages, milestones, releaseTpis, openPullRequests, detail,
    account: async () => (await api('user')).login
  };
}

export function contextVersion(item) {
  return createHash('sha256').update(JSON.stringify({
    title: item.title, body: item.body, head: item.kind === 'pr' ? item.sourceVersion : '',
    state: item.state, merged: item.merged, comments: item.comments || [], reviews: item.reviews || [],
    reviewComments: item.reviewComments || [], assignees: item.assignees, labels: item.labels
  })).digest('hex');
}
