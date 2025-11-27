#!/bin/bash
set -e

echo "Setting up Weather Vibe project..."

# Install bun if not already installed
if ! command -v bun &> /dev/null; then
    echo "Installing bun..."
    curl -fsSL https://bun.sh/install | bash
    export PATH="$HOME/.bun/bin:$PATH"
fi

# Add bun to PATH for current session
export PATH="$HOME/.bun/bin:$PATH"

# Install dependencies
echo "Installing dependencies..."
bun install

echo "Setup complete! You can now run 'bun dev' to start the development server."

