#!/bin/bash
set -e

echo "🚀 Setting up Weather Vibe development environment..."

# Install bun if not already installed
if ! command -v bun &> /dev/null; then
    echo "📦 Installing bun..."
    curl -fsSL https://bun.sh/install | bash
    export PATH="$HOME/.bun/bin:$PATH"
    
    # Add bun to bashrc for persistence
    echo 'export PATH="$HOME/.bun/bin:$PATH"' >> ~/.bashrc
    echo 'export PATH="$HOME/.bun/bin:$PATH"' >> ~/.zshrc
else
    echo "✅ bun is already installed"
fi

# Ensure bun is in PATH
export PATH="$HOME/.bun/bin:$PATH"

# Verify bun installation
if ! command -v bun &> /dev/null; then
    echo "❌ Failed to install bun"
    exit 1
fi

echo "✅ bun version: $(bun --version)"

# Install dependencies
echo "📦 Installing project dependencies..."
bun install

echo "✅ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  bun dev"
echo ""
echo "Or use the CodeSandbox dev task."

