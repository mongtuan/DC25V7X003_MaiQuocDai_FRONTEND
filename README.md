# Contactbook Frontend

Frontend SPA for the CT449 Contactbook lab, implemented with Vue 3, Vite, Vue Router, Axios, vee-validate and Yup.

## Run locally

```sh
npm install
npm run dev
```

The development server listens on `http://localhost:3001/` and proxies `/api` requests to `http://localhost:3203/`. Start the companion backend and MongoDB before using persistent data.

## Features

- Contact list with search across name, e-mail, phone and address
- Contact detail, create, update, delete and delete-all flows
- Form validation and a 404 route
