
# Node.js development environment.
# Node 24 must match .nvmrc; post-create.sh verifies this when the container starts.
# Image major 5 is the maintained line (major 4 stopped receiving updates).
FROM mcr.microsoft.com/devcontainers/javascript-node:5-24-bookworm

# Install CLI tools under the non-root user
USER node

ENV HOME=/home/node
ENV PATH="/home/node/.local/bin:${PATH}"

SHELL ["/bin/bash", "-o", "pipefail", "-c"]

# Optional AI CLIs. A failed download only warns: if it failed the image build,
# Codespaces would fall back to a recovery container without Node 24.

# Install Claude Code (native installer)
RUN curl -fsSL https://claude.ai/install.sh | bash \
  || echo "WARNING: Claude Code install failed. Retry: curl -fsSL https://claude.ai/install.sh | bash"

# Install OpenAI Codex (native installer)
RUN curl -fsSL https://chatgpt.com/codex/install.sh | CODEX_NON_INTERACTIVE=1 sh \
  || echo "WARNING: Codex install failed. Retry: curl -fsSL https://chatgpt.com/codex/install.sh | sh"

# Report what is installed (informational only)
RUN node --version && (claude --version || true) && (codex --version || true)
