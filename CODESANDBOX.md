# CodeSandbox Setup Guide

This guide will help you set up the Weather Vibe project in CodeSandbox.

## Prerequisites

Before importing to CodeSandbox, ensure you have:
- A CodeSandbox account
- Environment variables ready (see Environment Variables section below)

## Quick Start

1. **Import to CodeSandbox**
   - Go to [CodeSandbox](https://codesandbox.io)
   - Click "Import from GitHub" or "Create Sandbox"
   - Select "Import from GitHub" and enter your repository URL
   - CodeSandbox will automatically detect the `.devcontainer` configuration

2. **Wait for Setup**
   - CodeSandbox will automatically run the setup tasks:
     - Install Bun runtime
     - Install all project dependencies
   - This may take a few minutes on first load

3. **Configure Environment Variables**
   - Go to the "Secrets" section in CodeSandbox settings
   - Add the following environment variables:
     - `DATABASE_URL` - Your PostgreSQL database connection string
     - `NEXT_PUBLIC_VISUAL_CROSSING_KEY` - Your Visual Crossing API key
     - `NEXT_PUBLIC_PRIVY_APP_ID` - Your Privy App ID
     - `NODE_ENV` - Set to `development`

4. **Start Development Server**
   - The dev server should start automatically via the "dev" task
   - If not, manually run: `bun dev` in the terminal
   - The app will be available at `http://localhost:3000`

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/weather_vibe
NEXT_PUBLIC_VISUAL_CROSSING_KEY=your_api_key_here
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id_here
```

**Note:** In CodeSandbox, you should add these as "Secrets" in the project settings rather than using a `.env.local` file.

## Troubleshooting

### Bun Command Not Found

If you see `command not found: bun`:
1. The setup script should have installed bun automatically
2. Try running: `curl -fsSL https://bun.sh/install | bash`
3. Then: `export PATH="$HOME/.bun/bin:$PATH"`
4. Restart the terminal or run: `source ~/.bashrc`

### Port Already in Use

If port 3000 is already in use:
1. CodeSandbox should handle port forwarding automatically
2. Check the "Ports" tab in CodeSandbox to see the forwarded port
3. The app URL will be shown in the Ports section

### Dependencies Not Installing

If dependencies fail to install:
1. Make sure bun is installed and in PATH
2. Try running `bun install` manually
3. Check the terminal output for specific error messages

### 502 Bad Gateway Error

If you see a 502 error:
1. Check if the dev server is running: Look for "Ready" message in terminal
2. Verify the port is correctly forwarded (check Ports tab)
3. Try restarting the dev server: Stop and run `bun dev` again
4. Check that all environment variables are set correctly

## Project Structure

This is a monorepo using Bun workspaces:
- `apps/web` - Next.js web application
- `packages/core/db` - Database schema and migrations
- `packages/trpc` - tRPC routers and client setup
- `packages/util` - Shared utilities

## Available Scripts

- `bun dev` - Start development server
- `bun build` - Build for production
- `bun start` - Start production server
- `bun lint` - Run ESLint

## Additional Resources

- [Bun Documentation](https://bun.sh/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [CodeSandbox Documentation](https://codesandbox.io/docs)

