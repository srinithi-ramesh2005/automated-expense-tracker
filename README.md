# Automated Expense Tracker

An offline-first expense tracking application built with Expo, React Native, and Firebase. The mobile app stores transactions locally and can synchronize data with Firebase. It also includes bank-message parsing, budgets, spending analytics, and expense splitting.

## Features

- Record and review expenses, with local SQLite storage for offline access.
- Parse supported bank messages into transactions and review suggested results.
- Configure bank parsing patterns through Firebase Remote Config.
- Track budgets and explore spending by category and over time.
- Create and manage shared expense splits.
- Sign in and synchronize data using Firebase services.
- View the companion Next.js web dashboard.

Some features require a configured Firebase project, platform permissions, or a development/production build. See [docs/LAUNCH.md](docs/LAUNCH.md) for deployment notes.

## Project layout

| Path | Description |
| --- | --- |
| `apps/mobile` | Expo / React Native application for Android and iOS |
| `apps/web` | Next.js web dashboard |
| `apps/functions` | Firebase Cloud Functions |
| `packages/shared` | Shared types, validation schemas, and constants |
| `docs` | Setup and deployment documentation |

## Requirements

- Node.js 18 or newer and npm.
- For mobile development: Expo-compatible Android or iOS device/emulator. Native integrations may require an Expo development build.
- A Firebase project for authentication, Firestore, and Remote Config features.

## Getting started

1. Clone the repository and install the root workspaces:

   ```bash
   git clone https://github.com/srinithi-ramesh2005/automated-expense-tracker.git
   cd automated-expense-tracker
   npm install
   ```

2. Configure the mobile Firebase app. Create `apps/mobile/.env` and add the values for your Firebase web app:

   ```dotenv
   EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

   Google sign-in also supports the platform client ID variables documented in [docs/API_KEYS_SETUP.md](docs/API_KEYS_SETUP.md). Do not commit credentials, service-account files, or local `.env` files.

3. Start the mobile app:

   ```bash
   npm run mobile -- start
   ```

   For Android or iOS, use the Expo CLI prompts or run `npm run mobile -- android` / `npm run mobile -- ios`. Native-only integrations may need a development build; see the Expo documentation.

4. To run the web dashboard in a separate terminal:

   ```bash
   npm run web -- dev
   ```

   Configure Firebase Admin credentials for server-side dashboard functionality. See [docs/API_KEYS_SETUP.md](docs/API_KEYS_SETUP.md); keep any service-account key outside version control.

## Firebase and Cloud Functions

Create a Firebase project, enable the services the app uses, and review/deploy the Firestore rules and indexes in the repository. Remote Config can be used to supply bank parsing patterns. Set up Functions dependencies and deploy from the functions directory:

```bash
cd apps/functions
npm install
npm run build
npm run deploy
```

The Firebase CLI must be installed and authenticated, and the project must be selected/configured before deployment. For the full deployment checklist, see [docs/LAUNCH.md](docs/LAUNCH.md).

## Useful commands

Run these from the repository root:

```bash
npm run typecheck
npm test
npm run lint
```

Individual workspace commands are available through `npm run mobile -- <command>` and `npm run web -- <command>`. The web workspace currently provides `dev`, `build`, `start`, and `lint`; the mobile workspace provides Expo start/platform commands, type-checking, linting, tests, and EAS build commands.

At the time of this update, `npm run typecheck` reports TypeScript errors in the shared and mobile workspaces, and `npm test` fails because Jest does not transform the test's TypeScript/ES module syntax. These checks are useful for diagnosing the current state but are not passing yet.

## Configuration and security

- Mobile Firebase public configuration is supplied through `EXPO_PUBLIC_FIREBASE_*` variables.
- Never commit private keys, Firebase service-account JSON, signing credentials, or populated environment files.
- Firebase security rules and authentication settings must be configured for your own project before using real financial data.
- Review [docs/API_KEYS_SETUP.md](docs/API_KEYS_SETUP.md) and [docs/LAUNCH.md](docs/LAUNCH.md) before configuring integrations or deployments.

## License

See [LICENSE](LICENSE) for license details.
