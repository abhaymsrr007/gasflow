Folder Structure of the web setup :- 


 web/                              - - - - - - - - - - >  # Next.js web application
  │
  ├── .next/                        - - - - - - - - - - >  # Auto-generated Next.js files
  │   └── dev/                      - - - - - - - - - - >  # Development server files
  │       ├── cache/                - - - - - - - - - - >  # Temporary cached data
  │       ├── logs/                 - - - - - - - - - - >  # Development logs
  │       ├── server/               - - - - - - - - - - >  # Generated server files
  │       ├── static/               - - - - - - - - - - >  # Generated static assets
  │       │   └── chunks/           - - - - - - - - - - >  # Split JavaScript bundles
  │       ├── development/          - - - - - - - - - - >  # Development build information
  │       ├── types/                - - - - - - - - - - >  # Generated TypeScript definitions
  │       │   ├── cache-life.d.ts   - - - - - - - - - - >  # Cache-related types
  │       │   ├── root-params.d.ts  - - - - - - - - - - >  # Root route parameter types
  │       │   ├── routes.d.ts       - - - - - - - - - - >  # Route type definitions
  │       │   └── validator.ts      - - - - - - - - - - >  # Route validation
  │       ├── build-manifest.json   - - - - - - - - - - >  # Build asset information
  │       ├── fallback-build-manifest.json - - - - - - - - - - >  # Fallback build details
  │       ├── package.json          - - - - - - - - - - >  # Generated package metadata
  │       ├── prerender-manifest.json - - - - - - - - - - >  # Pre-rendered page details
  │       ├── routes-manifest.json  - - - - - - - - - - >  # Route configuration details
  │       └── trace                - - - - - - - - - - >  # Runtime/build tracing data
  │
  ├── app/                          - - - - - - - - - - >  # Pages and application routing
  │   ├── globals.css               - - - - - - - - - - >  # Global styles and design
  │   ├── layout.tsx                - - - - - - - - - - >  # Common HTML and page layout
  │   └── page.tsx                  - - - - - - - - - - >  # Homepage (/)
  │
  ├── node_modules/                 - - - - - - - - - - >  # Installed dependencies
  ├── next.config.ts                - - - - - - - - - - >  # Next.js configuration
  ├── package.json                  - - - - - - - - - - >  # Dependencies and commands
  ├── readme.md                     - - - - - - - - - - >  # Web app documentation
  └── tsconfig.json                 - - - - - - - - - - >  # TypeScript configuration