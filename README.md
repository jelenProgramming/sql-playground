# SQL Playground

**Live:** https://sql-playground-weld.vercel.app

An SQL sandbox that runs entirely in the browser. SQLite is compiled to WebAssembly (sql.js),
so every query runs locally: no server, no accounts, nothing is sent anywhere.

It comes with a small European webshop database (customers, products, orders, order items)
and 12 exercises, from a first SELECT to window functions. An answer is checked by comparing
its result set with the result of a reference solution, so any correct query passes, not just
the one I wrote.

## Features

- Query editor with Ctrl+Enter to run, SQL errors and execution time
- Schema sidebar read from SQLite itself (tables, columns, PK/FK, row counts)
- Playground: run anything, including INSERT/UPDATE/DDL, then reset the database
- Exercises: 12 tasks with hints, solutions and result checking
- Query history and exercise progress saved in localStorage
- English and German UI
- Animations respect `prefers-reduced-motion`

## What I wanted to practise

- TypeScript in strict mode across the whole codebase
- Unit tests with Vitest + Testing Library, including a test that runs every exercise's
  reference solution against the seeded database
- SQL beyond basic CRUD: joins, aggregates, HAVING, subqueries, window functions
- Using WebAssembly from a React app and reading the schema with SQLite pragmas

## Stack

React 18, TypeScript, Vite, sql.js (SQLite 3 as WASM), Vitest, Testing Library.

## Run it locally

```bash
npm ci
npm run dev     # dev server on http://localhost:5173
npm test        # unit tests
npm run build   # type-check + production build
```

## Author

David Jelen | [GitHub](https://github.com/jelenProgramming) |
[Portfolio](https://portfolio-green-zeta-25.vercel.app)
