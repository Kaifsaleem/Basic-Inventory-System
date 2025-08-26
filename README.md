<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## S-Traders Backend API

A NestJS-based backend application for managing product inventory, sales, purchases, customers, and manufacturers.

## Project Overview

This project provides a comprehensive API for managing:
- Products and Stock Management
- Sales and Purchase Tracking
- Customer Management
- Manufacturer Management
- Stock Reports and Analytics

## Project Setup and Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- npm or yarn package manager

### Environment Variables
Create a `.env` file in the root directory with the following variables:
```env
PORT=3000
DATABASE_URI=mongodb://localhost:27017/s-traders
MASTER_DB_NAME=s-traders
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
```

## API Documentation

### 1. Product Management
#### Create Product
- **POST** `/product`
- Request Body:
```json
{
  "name": "string",
  "tankSize": "string",
  "motorType": "string",
  "color": "string",
  "code": "string"
}
```

#### Get All Products
- **GET** `/product`
- Response: Array of products

#### Get Product by ID
- **GET** `/product/:id`
- Response: Single product object

#### Update Product
- **PATCH** `/product/:id`
- Request Body: Partial product object

### 2. Stock Management
#### Create Stock
- **POST** `/stock`
- Request Body:
```json
{
  "productId": "string",
  "quantity": "number",
  "totalPrice": "number"
}
```

#### Get Stock Reports
- **GET** `/reports/stock-summary` - Get overall stock summary
- **GET** `/reports/low-stock?threshold=20` - Get low stock items
- **GET** `/reports/dead-stock?days=90` - Get dead stock items

### 3. Sales Management
#### Create Sale
- **POST** `/sale`
- Request Body:
```json
{
  "productId": "string",
  "customerId": "string",
  "quantity": "number",
  "unitPrice": "number"
}
```

#### Get Sales
- **GET** `/sale`
- Query Parameters:
  - page: number
  - limit: number
  - sort: string
  - order: asc|desc
  - productId: string
  - customerId: string

### 4. Purchase Management
#### Create Purchase
- **POST** `/purchase`
- Request Body:
```json
{
  "productId": "string",
  "manufacturerId": "string",
  "quantity": "number",
  "unitPrice": "number"
}
```

#### Get Purchases
- **GET** `/purchase`
- Query Parameters:
  - page: number
  - limit: number
  - sort: string
  - order: asc|desc
  - productId: string
  - manufacturerId: string

### 5. Customer Management
#### Create Customer
- **POST** `/customer`
- Request Body:
```json
{
  "name": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "gstId": "string",
  "adhaarId": "string"
}
```

#### Get All Customers
- **GET** `/customer`

### 6. Manufacturer Management
#### Create Manufacturer
- **POST** `/manufacturer`
- Request Body:
```json
{
  "name": "string",
  "phone": "string",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "gstId": "string"
}
```

#### Get All Manufacturers
- **GET** `/manufacturer`

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
