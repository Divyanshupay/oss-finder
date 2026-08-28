#!/usr/bin/env node

import { Command } from 'commander';

interface Repo {
  name: string;
  description: string;
  language: string;
  stars: number;
  topics: string[];
  goodFirstIssues: number;
}

// Mock data for demo
const repos: Repo[] = [
  {
    name: 'facebook/react',
    description: 'A declarative, efficient, and flexible JavaScript library for building user interfaces',
    language: 'JavaScript',
    stars: 200000,
    topics: ['react', 'javascript', 'ui'],
    goodFirstIssues: 45,
  },
  {
    name: 'vuejs/vue',
    description: 'Vue.js is a progressive framework for building user interfaces',
    language: 'TypeScript',
    stars: 200000,
    topics: ['vue', 'javascript', 'framework'],
    goodFirstIssues: 23,
  },
  {
    name: 'sveltejs/svelte',
    description: 'Cybernetically enhanced web apps',
    language: 'TypeScript',
    stars: 70000,
    topics: ['svelte', 'compiler', 'framework'],
    goodFirstIssues: 12,
  },
  {
    name: 'tailwindlabs/tailwindcss',
    description: 'A utility-first CSS framework for rapid UI development',
    language: 'TypeScript',
    stars: 75000,
    topics: ['css', 'tailwind', 'framework'],
    goodFirstIssues: 8,
  },
  {
    name: 'vercel/next.js',
    description: 'The React Framework',
    language: 'TypeScript',
    stars: 115000,
    topics: ['nextjs', 'react', 'framework'],
    goodFirstIssues: 156,
  },
];

const program = new Command();

program
  .name('oss-find')
  .description('Find open source projects to contribute to')
  .version('0.1.0');

program
  .command('search')
  .description('Search for projects')
  .option('-l, --lang <language>', 'Filter by language')
  .option('-t, --topic <topic>', 'Filter by topic')
  .option('-s, --stars <min>', 'Minimum stars', '1000')
  .action((options) => {
    let results = [...repos];

    if (options.lang) {
      results = results.filter((r) =>
        r.language.toLowerCase().includes(options.lang.toLowerCase())
      );
    }

    if (options.topic) {
      results = results.filter((r) =>
        r.topics.some((t) => t.toLowerCase().includes(options.topic.toLowerCase()))
      );
    }

    if (options.stars) {
      results = results.filter((r) => r.stars >= parseInt(options.stars));
    }

    if (results.length === 0) {
      console.log('No projects found matching your criteria');
      return;
    }

    console.log(`\nFound ${results.length} projects:\n`);
    for (const repo of results) {
      console.log(`  ${repo.name}`);
      console.log(`    ${repo.description}`);
      console.log(`    Language: ${repo.language} | Stars: ${repo.stars.toLocaleString()}`);
      console.log(`    Good first issues: ${repo.goodFirstIssues}`);
      console.log();
    }
  });

program
  .command('good-first-issues')
  .description('Find beginner-friendly issues')
  .option('-l, --lang <language>', 'Filter by language')
  .action((options) => {
    let results = [...repos].filter((r) => r.goodFirstIssues > 0);

    if (options.lang) {
      results = results.filter((r) =>
        r.language.toLowerCase().includes(options.lang.toLowerCase())
      );
    }

    results.sort((a, b) => b.goodFirstIssues - a.goodFirstIssues);

    console.log(`\nProjects with good first issues:\n`);
    for (const repo of results) {
      console.log(`  ${repo.name}`);
      console.log(`    ${repo.goodFirstIssues} beginner-friendly issues`);
      console.log(`    https://github.com/${repo.name}/labels/good%20first%20issue`);
      console.log();
    }
  });

program.parse();
