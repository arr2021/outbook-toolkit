#!/usr/bin/env node

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installSkill } from '@outbook/skill-installer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sourceRoot = path.resolve(__dirname, '../_skill');
const skillName = 'outbook-translate-component';
const targetRoot = path.join(process.cwd(), '.agents', 'skills', skillName);
const packageName = '@outbook/skill-translate-component';

installSkill({ packageName, skillName, targetRoot, sourceRoot });
