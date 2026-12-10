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

We saw that and wondered how we could use the same idea for VS Code. VS Code
gets close to a hundred new issues a day and has around 19,000 open at any
time. We are still a small team, and keeping up with all of them is hard. Many
of the open issues are already resolved: duplicates, bugs that were fixed under
another report, requests for a feature that has shipped. Finding them is
time-consuming work, and ClawSweeper looked like a promising way to automate
it.

We also had a concern. If a bot closes a report that somebody wrote with care,
and the bot is wrong, that person does not write to correct us. They stop
filing issues.

We have [used AI for
triage](https://code.visualstudio.com/blogs/2026/03/13/how-VS-Code-Builds-with-AI)
for a long time, but only for new issues. For the old ones there is only the
yearly [issue grooming](https://github.com/microsoft/vscode/wiki/Issue-Grooming).
A language model can do more. It can read a five-year-old bug report, check in the code whether
the problem is still there, search for the issue that replaced it, and draft
the comment an engineer would write.

### Propose first

The VS Code Sweeper is inspired by ClawSweeper. One thing we did differently from
the start: ClawSweeper closes the issues it reviews. That was the right choice
for the OpenClaw team and their repositories. For VS Code we decided that the
sweeper proposes and team members decide. Closing automatically stayed the goal, for the day we could
show it was safe.

That took four months, from the end of June to late October 2026. Here is where we
are today. The sweeper has reviewed more than 25,000 issues and
proposed to close about 3,300 of them. Three out of four of those are closed.
Engineers closed most of them, and a bot closed about 670. Six closes were
wrong, as far as we know, and one of those was the bot's.

It went in three steps:

- **End of June:** the sweeper reviews issues and only proposes.
- **August:** a second review by a different model checks the close proposals.
- **Since late October:** a bot closes the proposals that passed the second
  review. Today a team member reads every reply to a close.

## A sweeper that only proposes

The sweeper itself does not comment on an issue, add a label or close it. For
every issue it writes a verdict: keep open, move to a different
area, ask the reporter for more information, or propose a close. "Keep open"
is the default. A close proposal must name its evidence, such as the duplicate
issue or the commit with the fix, and it comes with a comment written the way
an engineer would write it.

Here is an example, for a report from October 2018,
[Sort lines sorts quoted values inconsistently](https://github.com/microsoft/vscode/issues/60978).
The confidence score and the second review in it are explained further down.

| Field | This issue |
| --- | --- |
| Decision | Propose close: duplicate of [#48123](https://github.com/microsoft/vscode/issues/48123), an older issue about punctuation ordering in Sort Lines |
| Confidence | 0.94 |
| Proposed comment | "Thanks for the report. This is covered by #48123, which discusses punctuation ordering in Sort Lines Ascending and includes the same quoted-prefix behavior. This report adds a useful double-quoted JSON example: "abc-def" sorts before "abc", although the unquoted values sort in the opposite order." |
| Second review | Confirmed: "Both come from Sort Lines using localeCompare, which orders punctuation by Unicode collation rather than by ASCII. … ASCII symbol ordering fixes both." |
| Outcome | Closed as a duplicate on 2026-11-06, without a person, by the automatic close described later in this post; no reply since |

Engineers see the verdicts on a page in vscode-tools, the internal website of
the VS Code team. One click on **Apply & close** posts the comment and closes
the issue under the engineer's own GitHub account. The comment gets a 🤖
prefix, so readers of the issue can see that AI helped.

![The Issue Sweeper page in vscode-tools for all assignees: tabs for Propose close, Needs info, Agent-ready, Keep open and History with their counts, a filter box, and for each close proposal its reason with the canonical issue it duplicates, the second review's badge, the confidence, the issue's age, a link to the record with a feedback flag, and Apply & close and Remove buttons](sweeper-ui.png)

_The sweeper page in vscode-tools, Propose close tab: each row carries the
reason, the 2nd review's verdict, and the one-click actions._

## What a review does

For each open issue the sweeper collects the issue with its comments, a few
possible duplicates and a fresh checkout of the source code. The Copilot CLI
runs the review: a model reads all of it, can explore the code on its own, and
writes the verdict.

The sweep runs every night on 150 to 250 new or changed issues and costs less
than $100. A second nightly step, without a model, records what happened on
each issue since: was it closed and how, and did anybody reply or reopen it.

## Can we trust a verdict?

With each verdict the model gives a confidence score between 0 and 1. When we
showed the first results to the team, the first question was about that score.
Many close proposals had a confidence of 0.9 or higher. Why not close all of
those automatically?

We did not know whether the score meant anything, so we tested it. We took
about ninety of the most confident close proposals and gave them to a
different model with one instruction:
find a reason why this close is wrong. Then one of us checked every objection
it raised by hand.

At least one in five of those proposals was wrong. The score did not help
either. Proposals at 0.95 were wrong as often as proposals at 0.9. The typical
mistake was a proposal that said "this is already fixed" and pointed to a real
commit that fixed only part of what the reporter asked for.

One pass by one model is not good enough to close an issue, however confident
it sounds.

### A second review

We added a second review for the two kinds of close that make a claim somebody
can check. A duplicate names another issue. An "implemented on main" close
says the fix is already in the code and names a commit. The other close
reasons, such as "as designed" or "out of scope", are matters of opinion. We
tried a second review for them and stopped. A second model only adds a second
opinion, so those proposals stay with the engineer.

The second review is done by a different model from a different vendor. The
reviews run on GPT-6.1 Sol and the second review on Claude Opus 5.5. It does
not see what the first model wrote. For a duplicate it gets only the two
issues, and for a fix the issue and the commit. Its result is confirmed or
disputed. In a few cases it cannot tell, and says so.

![Diagram of the review pipeline: a GitHub issue is fetched read-only into the review input of the issue conversation, current labels, possible duplicates and a code checkout; the Copilot CLI, driven by the review prompt, produces a verdict that becomes the record; a proposed close for a duplicate or an implemented-on-main claim goes to a second review, whose result, confirmed, disputed or cannot tell, is written back onto the record; a disputed proposal returns to the review input for one more look; a dashed arrow from the GitHub issue to the record, labelled every night, carries what happened on the issue since the review](review-pipeline.png)

_The pipeline with the second review, the one more look for a disputed
proposal and, dashed, the nightly comparison with the live issue._

We tested it on proposals that an engineer had already closed. When it
confirmed a close, the issue stayed closed every time in that test. When it
disputed one, it was often too strict: it disputed more than a third of the
closes that an engineer had made and nobody reopened. So we treat a confirmed
proposal as safe to act on, and a disputed one as something to look at
yourself first.

### When the two reviews disagree

A disputed proposal leaves the work with the engineer. Two reviewers disagree,
and the engineer has to find out which one is right. So the sweeper sends the
issue back to the first reviewer one more time. We tell it only that its earlier proposal did not pass
a second review. We do not tell it why, because then it would simply agree
with the objection. It has to find better evidence or drop the close. It drops
the close in more than half of the cases.

![The close funnel for VS Code as a flow diagram: 3,902 close proposals split into 1,542 confirmed by the second review, 1,134 disputed and 1,226 with no second review; of the disputed, 607 closes were dropped after a second look and 418 were proposed again; of those, 94 were then confirmed and 301 are still disputed](close-funnel-simple.png)

_What happens to a close proposal after it is written (VS Code, 2026-12-07).
The figure counts every close ever proposed, including the 607 that were
dropped later. Without those, about 3,300 remain._

When the sweeper proposes the close again, the second review confirms some of
them, and the rest stay disputed for an engineer to look at. The gray group at
the bottom got no second review, in most cases because its close reason is a
matter of opinion.

## The review prompt, and how we change it

The review prompt holds the
team's triage rules, written so that a model can follow them.

These rules are not simple. Here is one example. An issue was closed as fixed
by a pull request and later reopened because the fix was incomplete. The fix
commit exists, so the sweeper proposed to close the issue as already fixed.
That is wrong. If an issue was reopened after a fix, the fix did not do the
job.

The prompt started with
about 200 lines and now has more than 1,000. Almost every added rule comes
from a verdict that an engineer disagreed with. Every row on the sweeper page
has a flag for feedback, and a proposal also has a Remove button. The sweeper
remembers a removal. It will not show the proposal again, and the bot will
never close that issue.

### Testing a prompt change

One added sentence can change verdicts on thousands of issues, and nobody
would notice in a code review. So before a change goes live we try it on
issues that already have a verdict. We pick issues the change should fix and
issues it should leave alone. And we run the same issues once more with the
old prompt.

That last run turned out to be the important one. We had written a stricter
rule for duplicates, and it looked like a clear win. Twelve wrong duplicate
proposals went away. Then we looked at the run with the old prompt. Eight of
the twelve went away there too, without the new rule. The model simply gives a
different answer on some issues when you ask it a second time.

The new rule had fixed four proposals, not twelve. It had also broken two
that were correct. We did not ship it.

This is one reason why we mostly built checks in code and second looks.
Adding more rules to the prompt helps less than it seems.

Duplicate loops are one such check. The model reviews one issue at a time, so
it can propose to close issue A as a duplicate of B and, in another review, B
as a duplicate of A. We found such pairs. No rule in the prompt can prevent
them, because neither review sees the other. A few lines of code that follow
the duplicate links across all verdicts find the loops and keep one side open:
the issue the team is already tracking, or else the older one.

## What happened to the proposals

For most issues the sweeper says keep open. For about one in eight it proposes
a close, and most of those are duplicates or issues that were already fixed.

Most of the close proposals are closed today.

![Two tiles from the adoption page: Close proposals, 3,295, 12% of reviewed, 786 still open; and Closed, 2,509, 76% of proposals, as a bar in three parts — 965 by a person with the sweeper's comment, 670 by the sweeper-close bot, 874 by a person without the comment](close-outcomes.png)

_Who closed the proposals (VS Code, 2026-12-07): a person using
the sweeper's comment, the bot, or a person without the comment._

Some were closed by a bot, which the next section describes. Most were closed
by engineers, and in more than half of those cases the engineer used the
comment the sweeper had written. When we looked at how each issue was closed,
the engineer had closed it the way the sweeper proposed in almost nine out of
ten cases.

That tells us that engineers who acted mostly agreed with the proposal. It
tells us nothing about the proposals nobody has acted on yet.

### What the sweeper misses

The sweeper also misses closes. To find them, we looked at issues it had kept
open and that an engineer later closed as a duplicate. Usually the review had
never seen the other issue. Its search for similar issues found the right one
only about a quarter of the time. We added a second search, a plain keyword
search over the issue titles (BM25), and now it finds the right one about
half of the time.

We can only do this for duplicates. An engineer who closes a duplicate labels
it as one, so we can find it. A close for an issue that was already fixed has
no such label.

## From proposing to closing

For the first months the sweeper only proposed. The team closed the issues
manually and gave feedback on the proposals, which is how the review prompt
got better.
Engineers closed well over a thousand of its proposals, and only a handful
were reopened. With that record we let a bot close issues: duplicates first,
in late October, and issues already implemented on main in early November. We
learned later that reopens were the wrong thing to count.

### Auto closing

A proposal is closed only if three things are true. The second review
confirmed it. No engineer has removed it from their list on the sweeper page.
And nobody has touched the issue since the review. Any comment, edit or label
change since then stops the bot.

For issues already implemented on main there are two more conditions. We had
seen closes where the commit was real and addressed the problem, but the fix
did not work. A reviewer that reads the code change cannot see that, and
neither can the second review. So the fix must have been in users' hands for
two stable releases, and the reporter must not have commented since.

The sweeper itself does not close anything. It produces a list of candidates,
and a scheduled GitHub Action checks each one again on GitHub and then closes
it. This split also limits what a malicious issue can do. Anyone can write an
issue, and both reviews read it. Such an issue could
push a verdict in a wrong direction, but the review cannot write anything, and
a check in code confirms that the verdict names a real open issue or a commit
that has shipped.

The bot's comment on the issue says that the issue was closed automatically
and why, and that a second review confirmed it. It also says how to object:
reply on the issue.

### What comes back

When a bot closes an issue, no team member has looked at it first. So we decided
that a team member looks at it afterwards whenever somebody objects.

Here we made a mistake at the start. We watched for issues that were reopened,
and when almost none were, we took that as a good sign. Then we noticed that a
reporter cannot reopen an issue that somebody else closed. A reporter can only
write a comment. The people most likely to disagree with a close had no way
to show up in what we were watching.

Now we watch replies too. We read every reply from outside the team,
and when the close was wrong, we reopen the issue.

So far the bot has closed about 670 issues. Thirteen
of them came back. Twelve closes were right and one was wrong. In that one,
the second review had confirmed the proposal. The reporter replied the next
day that the problem was still there, and the issue was reopened.

We read the replies to closes that engineers made in the same way. Five of
those closes were judged wrong. With the bot's one, that makes the six wrong closes
we know of.

That is what we know about. It is not the error rate. A reporter who gave up
or never saw the close does not come back, and we cannot count those.

## Where this leaves us

We started with a promising idea and a concern. The idea held up: a model can
read a backlog of this size and find what is already resolved. So did the
concern: the model's most confident proposals were wrong at least one time in
five, and each of those would have closed a report that somebody wrote with
care.
What got us to automatic closes was checking, not a better prompt.

The same sweeper now runs on eight smaller repositories around VS Code, each
with its own review prompt. In most of them it proposes a close for roughly
one issue in eight, as it does in VS Code.

Most of the backlog is still there. For three issues in four the verdict is
"keep open", and for those the sweeper has changed nothing yet. But it has
read every one of them, and that is the next opportunity. We have started
with old bugs that have little evidence behind them: the sweeper could not
confirm the problem in the code, nobody else has reported it, and nobody has
touched the issue for a long time. For those we are building an easy way to
ask the reporter whether the problem still exists.

If the bot closed one of your issues and you think it was wrong, reply on the
issue. A team member reads every reply.

Happy coding! 💙
