# @loop-kit/dock-react

This package bridges `@loop-kit/dock` and `@loop-kit/interaction-*` into React.

Rules:

- keep it thin
- panel chrome, tabs, headers, modal shells, and styling belong in registry items unless they are truly universal

This package should focus on providers, selectors, target registration, and rendering composition only.
