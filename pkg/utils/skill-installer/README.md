# @outbook/skill-installer

Shared installer utility for self-contained GitHub Copilot skill packages.

This package exports `installSkill`, which copies a skill package into a target project while skipping common metadata files such as `README.md`, `package.json`, and the package bin directory.

## Usage

```js
import { installSkill } from '@outbook/skill-installer';

installSkill({
  sourceRoot: './',
  targetRoot: '.github/skills/my-skill',
  packageName: '@outbook/skill-my-skill',
  skillName: 'my-skill',
  force: false,
});
```

This is intended to be used by published skill packages that install themselves into a project.
