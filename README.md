# TypeScript Next.js example

This is a really simple project that shows the usage of Next.js with TypeScript.


## Settings

`/settings` holds the name of the user and the rows per page.

- "Save settings" stores both values. After a save, the page shows "Settings saved."
- A name can be one word or more.
- The rows per page can be any whole number from 1 to 100.
- "Use the default rows" sets the rows per page to 10.
- "Show a tip" shows one tip about the users page.
- When a person clears the name and saves, the page keeps the old name and shows “A name is needed” (see [the settings route](docs/api.md)) above the form.

## Users

`/users` lists the sample users, each with a link to a page of its own, and it says above the list how many users it shows, so that a person who filters the list by name sees at once that the filter works, and the CSV that the page offers on demand holds one line for each shown user with the ID, the name and the email address of that user, in that order, with one header line on top.

When the filter matches nobody, the page shows “Nobody here” (see [the users route](docs/api.md)) and a button that clears the filter.

## About

`/about` shows the time at the office as “It is 14:05 at the office” (see [the office route](docs/api.md)) and no other clock.

The page also says what the app stores, where the symbols come from and that the prices are examples. "Show details" shows one line about the app.

## Deploy your own

Deploy the example using [Vercel](https://vercel.com?utm_source=github&utm_medium=readme&utm_campaign=next-example) or preview live with [StackBlitz](https://stackblitz.com/github/vercel/next.js/tree/canary/examples/with-typescript)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https://github.com/vercel/next.js/tree/canary/examples/with-typescript&project-name=with-typescript&repository-name=with-typescript)

## How to use it?

Execute [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) with [npm](https://docs.npmjs.com/cli/init) or [Yarn](https://yarnpkg.com/lang/en/docs/cli/create/) to bootstrap the example:

```bash
npx create-next-app --example with-typescript with-typescript-app
# or
yarn create next-app --example with-typescript with-typescript-app
# or
pnpm create next-app -- --example with-typescript with-typescript-app
```

Deploy it to the cloud with [Vercel](https://vercel.com/new?utm_source=github&utm_medium=readme&utm_campaign=next-example) ([Documentation](https://nextjs.org/docs/deployment)).

## Notes

This example shows how to integrate the TypeScript type system into Next.js. Since TypeScript is supported out of the box with Next.js, all we have to do is to install TypeScript.

```
npm install --save-dev typescript
```

To enable TypeScript's features, we install the type declarations for React and Node.

```
npm install --save-dev @types/react @types/react-dom @types/node
```

When we run `next dev` the next time, Next.js will start looking for any `.ts` or `.tsx` files in our project and builds it. It even automatically creates a `tsconfig.json` file for our project with the recommended settings.

Next.js has built-in TypeScript declarations, so we'll get autocompletion for Next.js' modules straight away.

A `type-check` script is also added to `package.json`, which runs TypeScript's `tsc` CLI in `noEmit` mode to run type-checking separately. You can then include this, for example, in your `test` scripts.
