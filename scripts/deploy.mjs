#!/usr/bin/env node
/**
 * Push current branch to origin (GitHub Pages serves from main).
 * Run after `npm run build`. Agents: always build + deploy after site changes.
 */
import { execSync } from 'node:child_process';

const branch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8' }).trim();
execSync(`git push -u origin ${branch}`, { stdio: 'inherit' });
console.log(`deploy: pushed ${branch} → origin`);