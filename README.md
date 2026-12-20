# Sales dashboard

An admin dashboard for an online store, built with the MERN stack and filled
with demo data.

![The dashboard with sales figures and charts](./thumbnail.webp)

**Live site:** https://dashboard-smoky-three.vercel.app

## Features

- Sales by day, month and category, with totals and changes over time
- Every chart can be read as a table and downloaded as CSV
- Products with search, a category filter and sorting
- Customers with their orders, and a searchable list of all transactions
- A world map of customers
- Sales made by each affiliate
- Light and dark mode, on desktop and mobile

## Built with

- **Client:** React 18, Redux Toolkit Query, React Router, Material UI with its
  Data Grid, Nivo charts
- **Server:** Node.js, Express, MongoDB with Mongoose

## Run it locally

You need Node.js 26 and a MongoDB database. The server also runs on Node.js 20.19
or newer.

Start the server:

```sh
cd server
npm install
cp .env.example .env   # then set MONGO_URL
npm run seed           # adds the demo data to an empty database
npm run dev
```

Start the client in a second terminal:

```sh
cd client
npm install
cp .env.example .env.local
npm start
```

The client opens at http://localhost:3000. On a Mac, AirPlay may already use
port 5000. In that case set another `PORT` in `server/.env`, and the same port in
`REACT_APP_API_URL` in `client/.env.local`.

## Good to know

There is no login: everyone who can reach the server can read its data. Add one
before using this with real customers.

## Author

[Mukesh Sharma](https://mukesh-sharma.vercel.app/)
