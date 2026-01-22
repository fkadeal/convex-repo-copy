# Open.et - Operations Platform for Growing Businesses

Connect your social platforms, manage content in one place, and publish everywhere. Open.et is the operations platform built for teams that value control and consistency.

## 🚀 Features

- **Multi-Platform Publishing**: Connect and publish to Twitter and Reddit from a single interface
- **Secure Authentication**: Powered by Clerk for robust user management
- **Encrypted Credential Storage**: User-provided social media app credentials are securely encrypted
- **Post Management**: Create, schedule, and track posts across all connected platforms
- **Real-time Status Updates**: Monitor the status of your published content
- **Modern Tech Stack**: Built with React, TypeScript, Vite, and Convex

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Convex (serverless functions & database)
- **Authentication**: Clerk
- **State Management**: TanStack Query
- **Forms**: React Hook Form with Zod validation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher recommended)
- npm or bun package manager
- Git

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_REPOSITORY_URL>
   cd open-connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

## ⚙️ Environment Configuration

Create a `.env.local` file in the root directory with the following variables:

```env
# Clerk Configuration
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
CLERK_ISSUER_URL=https://your-domain.clerk.accounts.dev/

# Convex Configuration
VITE_CONVEX_URL=https://your-convex-deployment-url.convex.cloud

# Social Media Redirect URIs (adjust port as needed)
VITE_REDDIT_REDIRECT_URI=http://localhost:8080/reddit-callback
VITE_TWITTER_REDIRECT_URI=http://localhost:8080/twitter-callback

# Encryption Key (for storing tokens securely)
ENCRYPTION_KEY=your_32_character_encryption_key_here
```

### Obtaining Credentials

#### Clerk Setup
1. Visit [Clerk](https://clerk.com) and create an account
2. Create a new application in your Clerk dashboard
3. Find your "Publishable Key" in the API Keys section
4. Create a JWT Template named "convex" and copy the "Issuer" URL

#### Convex Setup
1. Visit [Convex](https://convex.dev) and create an account
2. Create a new project
3. Copy the deployment URL provided

#### Social Media App Setup
- **Reddit**: Go to [Reddit Apps](https://www.reddit.com/prefs/apps), create a "web app", and note your `client_id` and `client_secret`
- **Twitter**: Apply for a [Twitter Developer Account](https://developer.twitter.com), create an app, and note your `client_id` and `client_secret`

#### Encryption Key
Generate a 32-character encryption key:
```bash
# Using OpenSSL
openssl rand -hex 32
```

## 🏃‍♂️ Running the Application

The application requires both the frontend and Convex backend to be running.

1. **Start the Convex development server** (in a new terminal):
   ```bash
   npx convex dev --typecheck=disable
   ```
   Note: Keep this terminal running. The `--typecheck=disable` flag helps avoid TypeScript errors during development.

2. **Start the frontend development server** (in another terminal):
   ```bash
   npm run dev
   # or
   bun run dev
   ```

3. **Access the application**: Open your browser and navigate to `http://localhost:8080` (or the port shown in your terminal)

## 🔧 Development Scripts

- `npm run dev` - Start the development server with hot reloading
- `npm run build` - Create a production build
- `npm run build:dev` - Create a development build
- `npm run lint` - Run ESLint for code quality checking
- `npm run preview` - Preview the production build locally
- `npm run test` - Run unit tests once
- `npm run test:watch` - Run unit tests in watch mode

## 🐛 Troubleshooting

### Common Issues

1. **Nothing renders in the browser**
   - Check browser console for JavaScript errors
   - Verify all environment variables are correctly set
   - Ensure the Convex development server is running
   - Confirm the VITE_CONVEX_URL matches your Convex deployment

2. **Clerk authentication errors**
   - Verify your Clerk publishable key is correct
   - Check that your Clerk domain matches the CLERK_ISSUER_URL
   - Ensure your domain is whitelisted in your Clerk dashboard

3. **Convex connection errors**
   - Confirm the VITE_CONVEX_URL is correct
   - Check that the Convex development server is running
   - Verify your schema and functions are properly deployed

4. **Social media integration issues**
   - Ensure your redirect URIs match exactly what you registered with the social platforms
   - Check that your social media app credentials are correctly entered in the UI
   - Verify your encryption key is properly set

### Development Tips

- When running `npx convex dev`, pay attention to the URL it provides - this is what you should use for local development
- If you're developing locally, you might need to temporarily change VITE_CONVEX_URL to match your local Convex server
- Always restart both servers after changing environment variables
- Check the Convex dashboard for any function deployment errors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions, please file an issue in the repository or contact the maintainers.