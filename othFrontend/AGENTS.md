## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context layout (GLOSSARY.md). See `docs/agents/domain.md`.

## Frontend conventions

### Colors

Use the CSS custom properties in `src/index.css` as the single source of truth for UI colors. Reuse an existing property with `var(--...)`. If none fits, get human approval before adding a named color property there, then reference it with `var(--...)`. Keep color values out of component styles and inline styles.
## Naming conventions

- Use `kebab-case` or BEM for CSS class names.
  - Example: `className="card__header--active"`
- Use `camelCase` for functions, methods, variables, and parameters.
- Use `UPPER_SNAKE_CASE` for true constants with module or application-wide scope.
- Use `PascalCase` for classes, React components, interfaces, types, and enums.
