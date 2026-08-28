# oss-finder

Wanted to contribute to open source but never knew where to start. This finds projects that match your skills.

## What it does

- Finds repos with "good first issue" labels
- Filters by language and topic
- Shows activity level (recent commits, response time)
- Estimates difficulty

## Usage

```bash
# Find beginner TypeScript projects
oss-find --lang typescript --level beginner

# Find React projects with recent activity
oss-find --topic react --active

# Find projects needing help
oss-find --help-wanted
```

## Why

- GitHub's UI is overwhelming
- Hard to find projects that actually respond
- Wanted to give back but didn't know how
- Good first issues are usually well-scoped

## TODOs

- [ ] Skill matching algorithm
- [ ] Track your contributions
- [ ] Discord integration
- [ ] Difficulty estimation
