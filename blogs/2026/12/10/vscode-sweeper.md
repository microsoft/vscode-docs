---
Tags: [AI, Engineering]
Order: 145
TOCTitle: VS Code Sweeper
PageTitle: "VS Code Sweeper: reviewing 25,000 issues, and when we let a bot close one"
MetaDescription: "How the VS Code team used AI to review 25,000 open issues, why it only proposed closes for months, and what it took before a bot could close one."
MetaSocialImage: vscode-sweeper-social-image.png
Date: 2026-12-10
Author: Erich Gamma
Keywords: [issue triage, github issues, duplicate issues, language models, ai review, automation]
---

# VS Code Sweeper: reviewing 25,000 issues, and when we let a bot close one

December 10, 2026 by [Erich Gamma](https://github.com/egamma)

## Why a sweeper

In April, Peter Steinberger, the creator of
[OpenClaw](https://github.com/openclaw/openclaw), tweeted that
[ClawSweeper](https://github.com/openclaw/clawsweeper), his issue-triage tool
for the OpenClaw repositories, had ["closed around 4000 issues
today"](https://x.com/steipete/status/2047982647264059734).

We wondered how we could use the same idea for VS Code. VS Code
gets close to a hundred new issues a day and has around 19,000 open at any
time. We're still a small team, and keeping up with all of them is hard. Many
of the open issues are already resolved: duplicates, bugs that were fixed under
another report, requests for a feature that has shipped in the meantime. Finding them is
time-consuming work, and ClawSweeper looked like a promising way to automate
it.

We also had a concern. If a bot incorrectly closes an issue report that somebody wrote with care,
that person doesn't write to correct us. They stop filing issues altogether.

We've [used AI for
triage](https://code.visualstudio.com/blogs/2026/03/13/how-VS-Code-Builds-with-AI)
for a long time, but only for new issues. For the historic backlog, there's only the
yearly [issue grooming exercise](https://github.com/microsoft/vscode/wiki/Issue-Grooming).
Today's models can go much further. They can read a five-year-old bug report, verify in the code whether
the problem is still there, search for the issue that replaced it, and draft
the comment an engineer would write.

So we built the VS Code Sweeper, an AI-powered review tool inspired by
ClawSweeper that works through our open backlog.

### Propose first

ClawSweeper closes the issues it reviews, which was the right choice for the
OpenClaw team and their repositories. From the start, we took a different
approach for VS Code: the sweeper proposes, and team members decide. Our goal
was still to close issues automatically once we could show it was safe.

That took four months, from the end of June to late October 2026. Here's where we
are today. The sweeper has reviewed more than 25,000 issues and
proposed closing about 3,300 of them. Three out of four of those are closed.
Engineers closed most of them, and a bot closed about 670. Six closes were
wrong, as far as we know, and one of those was the bot's.

We rolled this out in three steps:

* **End of June:** the sweeper reviews issues and only proposes.
* **August:** a second review by a different model checks the close proposals.
* **Since late October:** a bot closes issues whose proposals passed the second
  review. Today, a team member reads every reply to a close.

## A sweeper that only proposes

The sweeper itself doesn't comment on an issue, add a label, or close it. For
every issue, it writes a verdict: keep open, move to a different
area, ask the reporter for more information, or propose a close. "Keep open"
is the default. A close proposal must name its evidence, such as the duplicate
issue or the commit with the fix, and it comes with a comment written the way
an engineer would write it.

Here's an example from an October 2018 issue report,
[Sort lines sorts quoted values inconsistently](https://github.com/microsoft/vscode/issues/60978).
The confidence score and second review shown here are explained later in this post.

| Field | This issue |
| --- | --- |
| Decision | Propose close: duplicate of [#48123](https://github.com/microsoft/vscode/issues/48123), an older issue about punctuation ordering in Sort Lines |
| Confidence | 0.94 |
| Proposed comment | "Thanks for the report. This is covered by #48123, which discusses punctuation ordering in Sort Lines Ascending and includes the same quoted-prefix behavior. This report adds a useful double-quoted JSON example: `"abc-def"` sorts before `"abc"`, although the unquoted values sort in the opposite order." |
| Second review | Confirmed: "Both come from Sort Lines using localeCompare, which orders punctuation by Unicode collation rather than by ASCII. … ASCII symbol ordering fixes both." |
| Outcome | Closed as a duplicate on November 6, 2026, without a person, by the automatic close described later in this post. No reply since. |

Engineers see the verdicts on a page in vscode-tools, the VS Code team's internal
website. Selecting **Apply & close** posts the comment and closes
the issue under the engineer's own GitHub account. The comment gets a 🤖
prefix, so readers of the issue can see that AI helped.

![Screenshot showing the Issue Sweeper page in vscode-tools for all assignees. It displays tabs for Propose close, Needs info, Agent-ready, Keep open, and History with their counts, plus a filter box. Each close proposal row shows its reason with the canonical duplicate issue, the second review's badge, the confidence score, the issue's age, a link to the record with a feedback flag, and Apply & close and Remove buttons.](sweeper-ui.png)

_The sweeper page in vscode-tools, **Propose close** tab: each row carries the
reason, the second review's verdict, and the one-click actions._

## What a review does

For each open issue, the sweeper collects the issue with its comments, a few
possible duplicates, and a fresh checkout of the source code. The Copilot CLI
runs the review: a model reads all of it, can explore the code on its own, and
writes the verdict.

The sweep runs every night on 150 to 250 new or changed issues and costs less
than $100 for a run. A second nightly step runs without a model and records what
has happened to each issue since: whether and how it was closed, and whether
anyone replied to it or reopened it.

## Can we trust a verdict?

With each verdict, the model gives a confidence score between 0 and 1. When we
showed the first results to the team, the first question was about that score.
Many close proposals had a confidence of 0.9 or higher. Why not close all of
those automatically?

We didn't know whether the score meant anything, so we tested it. We took
about 90 of the most confident close proposals and gave them to a
different model with one instruction:
find a reason why this close is wrong. Then one of us manually checked every
objection it raised.

At least one in five of those proposals was wrong. The score didn't help
either. Proposals at 0.95 were wrong as often as proposals at 0.9. The typical
mistake was a proposal that said "this is already fixed" and pointed to a real
commit that fixed only part of what the reporter asked for.

One pass by one model isn't good enough to close an issue, however confident
it sounds.

### A second review

We added a second review for the two kinds of close that make a claim somebody
can check. A duplicate names another issue. An "implemented on main" close
says the fix is already in the code and names a commit. The other close
reasons, such as "as designed" or "out of scope", are matters of opinion. We
tried a second review for them and stopped. A second model only adds a second
opinion, so those proposals stay with the engineer.

The second review is done by a different model from a different vendor. The
reviews run on GPT-6.1 Sol and the second review on Claude Opus 5.5. It doesn't
see what the first model wrote. For a duplicate, it sees only the two
issues. For a fix, it sees the issue and the commit. Its result is confirmed or
disputed. In a few cases, it can't tell and says so.

![Diagram of the review pipeline. A GitHub issue is fetched read-only into the review input, which includes the issue conversation, current labels, possible duplicates, and a code checkout. The Copilot CLI, driven by the review prompt, produces a verdict that becomes the record. A proposed close for a duplicate or an implemented-on-main claim goes to a second review, whose result (confirmed, disputed, or cannot tell) is written back onto the record. A disputed proposal returns to the review input for one more look. A dashed arrow from the GitHub issue to the record, labeled every night, carries what happened on the issue since the review.](review-pipeline.png)

_The review pipeline, including the second review, the second look for disputed
proposals, and (dashed) the nightly check against the live issue._

We tested it on issues that an engineer had already closed. When it
confirmed a close, the issue stayed closed every time in that test. When it
disputed one, it was often too strict: it disputed more than a third of the
closes that an engineer had made and nobody reopened. So we treat a confirmed
proposal as safe to act on, and a disputed one as something to look at
yourself first.

### When the two reviews disagree

A disputed proposal leaves the work with the engineer. Two reviewers disagree,
and the engineer has to find out which one is right. So the sweeper sends the
issue back to the first reviewer one more time. We tell it only that its earlier proposal didn't pass
a second review. We don't tell it why, because otherwise it tends to agree
with the objection. It has to find better evidence or drop the close. It drops
the close in more than half of the cases.

![Diagram showing the close funnel for VS Code. It tracks 3,902 close proposals split into 1,542 confirmed by the second review, 1,134 disputed, and 1,226 with no second review. Of the disputed proposals, 607 closes were dropped after a second look and 418 were proposed again. Of those, 94 were then confirmed and 301 are still disputed.](close-funnel-simple.png)

_What happens to a close proposal after it's written (VS Code, December 7, 2026).
The figure counts every close ever proposed, including the 607 that were
dropped later. Without those, about 3,300 remain._

When the sweeper proposes the close again, the second review confirms some of
them, and the rest stay disputed for an engineer to look at. The 1,226 proposals
in the gray group at the bottom didn't get a second review, in most cases
because their close reason is a matter of opinion.

## The review prompt, and how we change it

The review prompt holds the
team's triage rules, written so that a model can follow them.

These rules aren't simple. Here's one example. An issue was closed as fixed
by a pull request and later reopened because the fix was incomplete. The fix
commit exists, so the sweeper proposed closing the issue as already fixed.
That is wrong. If an issue was reopened after a fix, the fix didn't do the
job.

The prompt started at
about 200 lines and now has more than 1,000. Almost every added rule comes
from a verdict that an engineer disagreed with. Every row on the sweeper page
has a flag for feedback, and a proposal also has a **Remove** button. The sweeper
remembers a removal. It won't show the proposal again, and the bot will
never close that issue.

### Testing a prompt change

One added sentence can change verdicts on thousands of issues, and nobody
would notice in a code review. So before a change goes live, we try it on
issues that already have a verdict. We pick issues the change should fix and
issues it should leave alone. And we run the same issues once more with the
old prompt.

That last run turned out to be the important one. We had written a stricter
rule for duplicates, and it looked like a clear win. Twelve wrong duplicate
proposals went away. Then we looked at the run with the old prompt. Eight of
the 12 went away there too, without the new rule. The model gives a
different answer on some issues when you ask it a second time.

The new rule had fixed four proposals, not 12. It had also broken two
that were correct. We did not ship it.

This is one reason why we mostly built checks in code and second looks.
Adding more rules to the prompt helps less than it seems.

Duplicate loops are one such check. The model reviews one issue at a time, so
it can propose closing issue A as a duplicate of B and, in another review, B
as a duplicate of A. We found such pairs. No rule in the prompt can prevent
them, because neither review sees the other. A few lines of code that follow
the duplicate links across all verdicts find the loops and keep one side open:
the issue the team is already tracking, or else the older one.

## What happened to the proposals

For the majority of issues, the sweeper proposes keeping them open. For about one in eight, it proposes
a close, usually for duplicates or issues that were already fixed. Most of the issues with a close proposal are closed today.

![Screenshot showing two tiles from the adoption page. The Close proposals tile shows 3,295 proposals (12% of reviewed), with 786 still open. The Closed tile shows 2,509 closed issues (76% of proposals) as a bar in three parts: 965 by a person with the sweeper's comment, 670 by the sweeper-close bot, and 874 by a person without the comment.](close-outcomes.png)

_Who closed the proposed issues (VS Code, December 7, 2026): a person using
the sweeper's comment, the bot, or a person without the comment._

Some were closed by a bot, which the next section describes. Most were closed
by engineers, and in more than half of those cases the engineer used the
comment the sweeper had written. When we looked at how each issue was closed,
the engineer had closed it the way the sweeper proposed in almost nine out of
ten cases.

That tells us engineers who acted on a proposal usually agreed with it. It
tells us nothing about the proposals nobody has acted on yet.

### What the sweeper misses

The sweeper also misses closes. To find them, we looked at issues it had kept
open and that an engineer later closed as a duplicate. Usually the review had
never seen the other issue. Its search for similar issues found the right one
only about a quarter of the time. We added a second search, a plain keyword
search over the issue titles (BM25), and now it finds the right one about
half of the time.

We can only do this for duplicates. An engineer who closes a duplicate labels
it as one, so we can find it. Issues closed as already fixed have
no such label.

## From proposing to closing

For the first few months, the sweeper only made proposals. The team closed the issues
manually and gave feedback on the proposals, which is how the review prompt
got better.
Engineers closed well over a thousand of its proposals, and only a handful
were reopened. With that track record, we let a bot close issues: duplicates first,
in late October, and issues already implemented on main in early November. We
learned later that reopens were the wrong thing to count.

### Auto-closing

The bot closes an issue only if three things are true. First, the second review
confirmed the proposal. Second, no engineer has removed it from their list on the sweeper page.
And third, nobody has touched the issue since the review. Any comment, edit, or label
change since then stops the bot.

For issues already implemented on main, there are two more conditions. We had
seen closes where the commit was real and addressed the problem, but the fix
didn't work. A reviewer that reads the code change can't see that, and
neither can the second review. So the fix must have been in users' hands for
two stable releases, and the reporter must not have commented since.

The sweeper itself doesn't close anything. It produces a list of candidates,
and a scheduled GitHub Action checks each one again on GitHub and then closes
it. This split also limits what a malicious issue can do. Anyone can write an
issue, and both reviews read it. Such an issue could
push a verdict in a wrong direction, but the review can't write anything, and
a check in code confirms that the verdict names a real open issue or a commit
that has shipped.

The bot's comment explains that the issue was closed automatically,
why, and that a second review confirmed it. It also says how to object:
reply on the issue.

### What comes back

When a bot closes an issue, no team member has looked at it first. So we decided
that a team member looks at it afterward whenever somebody objects.

Here, we made a mistake at the start. We watched for issues that were reopened,
and when almost none were, we took that as a good sign. Then we noticed that a
reporter can't reopen an issue that somebody else closed. A reporter can only
write a comment. The people most likely to disagree with a close had no way
to show up in what we were watching.

Now we watch replies too. We read every reply from outside the team,
and when the close was wrong, we reopen the issue.

So far, the bot has closed about 670 issues. Thirteen
of them got replies. Twelve of those closes were right and one was wrong. In that one,
the second review had confirmed the proposal. The reporter replied the next
day that the problem was still there, and the issue was reopened.

We read the replies to closes that engineers made in the same way. We judged
five of those closes wrong. With the bot's one, that makes the six wrong closes
we know of.

That's what we know about. It's not the error rate. A reporter who gave up
or never saw the close doesn't come back, and we can't count those.

## Where this leaves us

We started with a promising idea and a concern. The idea held up: a model can
read a backlog of this size and find what's already resolved. So did the
concern: the model's most confident proposals were wrong at least one time in
five, and each of those would have closed a report that somebody wrote with
care.
What got us to automatic closes was checking, not a better prompt.

The same sweeper now runs on eight smaller repositories around VS Code, each
with its own review prompt. In most of them, it proposes a close for roughly
one issue in eight, as it does in VS Code.

Most of the backlog is still there. For three out of four issues, the verdict is
"keep open", and the sweeper hasn't changed anything for them yet. But it has
read every one of them, and that's the next opportunity. We've started
with old bugs that have little evidence behind them: the sweeper couldn't
confirm the problem in the code, nobody else has reported it, and nobody has
touched the issue for a long time. For those, we're building a lightweight way to
ask the reporter whether the problem still exists.

If the bot closed one of your issues and you think it was wrong, reply on the
issue. A team member reads every reply.

Happy coding! 💙
