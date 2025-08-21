# Express.js Boilerplate

A modern Express.js boilerplate with TypeScript, Jest testing, and development tools.

## Features

- **Express.js 5** - Latest version with improved performance
- **TypeScript** - Full type safety and better developer experience
- **Jest** - Comprehensive testing framework with coverage
- **Nodemon** - Automatic server restart during development

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone Project
2. Install dependencies
```
npm i
```
3. Clone `.env.template` and rename it to `.env`
4. Put env variables in `.env`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the project for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:debug` - Run tests in debug mode


## Testing

The project uses Jest for testing. Tests are located in the `src/__tests__/` directory and alongside source files with `.spec.ts` extension.

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

