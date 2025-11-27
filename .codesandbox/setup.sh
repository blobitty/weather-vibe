#!/bin/bash
set -e

# Install bun if not already installed
if [ ! -f "$HOME/.bun/bin/bun" ]; then
    echo "Installing bun..."
    curl -fsSL https://bun.sh/install | bash
fi

# Add bun to PATH for current session
export PATH="$HOME/.bun/bin:$PATH"

# Add to shell config files for persistence
if ! grep -q ".bun/bin" ~/.bashrc 2>/dev/null; then
    echo 'export PATH="$HOME/.bun/bin:$PATH"' >> ~/.bashrc
fi

if ! grep -q ".bun/bin" ~/.zshrc 2>/dev/null; then
    echo 'export PATH="$HOME/.bun/bin:$PATH"' >> ~/.zshrc
fi

# Verify installation
if [ ! -f "$HOME/.bun/bin/bun" ]; then
    echo "Error: bun installation failed"
    exit 1
fi

echo "Bun installed successfully: $($HOME/.bun/bin/bun --version)"

