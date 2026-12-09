# Announcement formats

The three Slack formats are taken from how the owner actually posts (#inventory-squad and stakeholder DMs, late 2026).
The rest are standard. Placeholders in `<…>`.

## 1. Slack: squad release tracker (internal, during the release)

Posted in the squad channel, tagging the tech lead and the release manager. Progress bars are 20 blocks overall,
10 per person (█ done share, ░ rest). Groups per person in pipeline order, only non-empty ones; a status the group
name doesn't show goes in brackets.

```
@<tech lead> @<release manager> <one line ask, e.g. "let's push what's Ready for Deployment today">
<PRODUCT> · <Version name>
Link: <Jira version URL>

Overall   ████████░░░░░░░░░░░░ <released>/<total> released

<Person>   ████████░░ <released>/<total> released

:white_circle: To Do
1. <Story title> • Link: <issue URL>
:large_blue_circle: In Progress
1. <Story title> [Code Review] • Link: <issue URL>
:large_orange_circle: Ready for Deployment
1. <Story title> • Link: <issue URL>
:large_green_circle: Released
1. <Story title> • Link: <issue URL>
:white_check_mark: Done
1. <Story title> [Cancelled] • Link: <issue URL>
```

## 2. Slack: "now live" (internal, when the release ships)

```
:rocket: <Version name> is now live! :rocket:
Squad: <Squad name> [<PRODUCT>]
Release date: <Weekday, Month D, YYYY>

What's new
• <Feature>: <what changed for users, one line>
• <Feature>: <…>
Fixes: <one line, or drop>

Links: <product page> · <demo video> · <Jira version>
Released by: <name>
```

## 3. Slack: stakeholder heads-up (a DM or a partner team's channel)

The owner's pattern for teams affected by a change: greeting, the story and when, what changes, what they need to
do, cost or risk, the link, thanks.

```
Hi <name>, a heads-up from <feature> (<story key>), which reaches <staging / production> <when>.

What changes: <two lines, plain words>.
• <concrete change 1>
• <concrete change 2>

What it means for you: <the action they need to take, or "nothing to do">.
<Cost / risk to know about, if any, with the number and its source.>

Details: <release plan or page link>
Thanks!
```

## 4. User email (business users or customers)

```
Subject: <Benefit in ≤ 50 characters>

Hi <team / first name>,

<One sentence: what you can do now that you couldn't before.>

What's new
• <Feature>: <benefit>. <Where to find it.>
• <Feature>: <benefit>.

<One line: how to try it now (button text or link).>
<Optional: a 30-second video link.>

<Questions? Reply to this email / reach <owner>.>
<Name>, <Product> team
```

## 5. WhatsApp (≤ 400 characters, plain text, *bold* allowed)

```
*New in <Product>* 🚀
<Feature>: <benefit in one line>.
<Feature>: <benefit>.
Try it: <link>
```

## 6. In-app "What's new" (one card per feature)

```
Title (≤ 40):   <Benefit, not feature name>
Body (≤ 140):   <What you can do now and where.>
Button:         <Try it> → <deep link>
```
