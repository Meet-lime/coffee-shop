# Coffee Shop

Coffee Shop learning project with a TypeScript menu exercise and a Hono API.

## Run the menu exercise

From the repository root:

```sh
npm install
npm run typecheck
npm start
```

## Run the Hono API

```sh
cd server
npm install
npm run dev
```

The API listens on port `8081` by default. Set `PORT` to use another port.
The REST Client requests are in [docs/coffees.http](docs/coffees.http).

## Typecheck and test the API

From the `server/` directory:

```sh
npm run typecheck
npm test
```
