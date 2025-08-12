# Calhf Project

A TypeScript project with Prettier and ESLint configured for auto-formatting and code quality.

## Features

- **Auto-save**: Files automatically save when you switch focus
- **Auto-format**: Code automatically formats on save using Prettier
- **Auto-lint**: ESLint automatically checks and fixes code on save
- **TypeScript support**: Full TypeScript configuration with strict mode

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install VS Code extensions (recommended):
   - Prettier - Code formatter
   - ESLint
   - TypeScript and JavaScript Language Features

## Available Scripts

- `npm run lint` - Check code for linting issues
- `npm run lint:fix` - Automatically fix linting issues
- `npm run format` - Format all files with Prettier
- `npm run format:check` - Check if files are properly formatted

## Auto-Formatting Setup

The project is configured to automatically format and lint your code:

- **Format on Save**: Enabled - your code will be automatically formatted when you save
- **Auto-save**: Enabled on focus change
- **ESLint Auto-fix**: Automatically fixes fixable issues on save

## VS Code Settings

The `.vscode/settings.json` file contains workspace-specific settings:

- `editor.formatOnSave: true` - Format on save
- `editor.codeActionsOnSave.source.fixAll.eslint: "explicit"` - Auto-fix ESLint issues
- `files.autoSave: "onFocusChange"` - Auto-save when switching focus
- `editor.defaultFormatter: "esbenp.prettier-vscode"` - Use Prettier as default formatter

## Code Style

- **Indentation**: 2 spaces
- **Quotes**: Single quotes
- **Semicolons**: Required
- **Trailing commas**: ES5 compatible
- **Line length**: 80 characters

## Project Structure

```
calhf/
├── src/
│   └── index.ts          # Main TypeScript source
├── .vscode/              # VS Code workspace settings
├── .eslintrc.js          # ESLint configuration
├── .prettierrc           # Prettier configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## Getting Started

1. Open the project in VS Code
2. The recommended extensions will be suggested
3. Start coding in the `src/` directory
4. Your code will be automatically formatted and linted on save

## Troubleshooting

If you encounter issues:

1. Make sure all dependencies are installed: `npm install`
2. Check that VS Code extensions are installed
3. Verify the workspace settings are applied
4. Run `npm run lint` to check for any configuration issues
