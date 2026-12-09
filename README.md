# FinLink – An Integrated Finance Management Platform

<p align="center">
  <strong>Manage your finances. Connect your accounts. Stay in control.</strong>
</p>

<p align="center">
  A modern finance management platform built with Next.js, TypeScript, Appwrite, Plaid, and Dwolla.
</p>

<p align="center">
  <a href="https://banking-fawn.vercel.app/"><strong>🚀 Live Demo</strong></a>
  &nbsp; | &nbsp;
  <a href="https://github.com/nahidxcode/banking"><strong>📂 GitHub Repository</strong></a>
  &nbsp; | &nbsp;
  <a href="./docs/FinLink-Thesis-Report.pdf"><strong>📘 Thesis Report</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Appwrite-Backend-FD366E?logo=appwrite&logoColor=white" alt="Appwrite" />
</p>

---

## 📌 Overview

**FinLink** is a web-based finance management platform designed to bring multiple financial activities together in one place. It provides users with a centralized dashboard to connect bank accounts, monitor transactions, review account balances, and manage their finances.

The platform integrates **Plaid** for bank account connectivity and financial data retrieval, **Dwolla** for payment and transfer functionality, and **Appwrite** for authentication and backend data management.

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **User Authentication** | User registration and login using Appwrite. |
| 🏦 **Bank Integration** | Connect supported financial institutions through Plaid Link. |
| 📊 **Financial Dashboard** | View connected accounts, balances, and financial activity. |
| 💳 **Transaction Management** | Retrieve and manage transaction records. |
| 💸 **Fund Transfers** | Dwolla integration for customer management, funding sources, and transfer requests. |
| 📈 **Financial Analytics** | Visualize financial information through interactive charts. |
| 📱 **Responsive Design** | Access the application across desktop, tablet, and mobile devices. |

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) | React framework and application routing |
| [React](https://react.dev/) | User interface development |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) | Styling and responsive layouts |
| [shadcn/ui](https://ui.shadcn.com/) | Reusable UI components |
| [Appwrite](https://appwrite.io/) | Authentication and backend services |
| [Plaid](https://plaid.com/) | Bank account linking and financial data access |
| [Dwolla](https://www.dwolla.com/) | Funding source and payment transfer integration |
| [Chart.js](https://www.chartjs.org/) | Financial data visualization |

## 🏗️ How It Works

The bank connection workflow follows these steps:

1. **User Authentication:** Users create an account or sign in through Appwrite.
2. **Bank Connection:** Plaid Link allows users to select and authenticate with a supported financial institution.
3. **Token Exchange:** The application exchanges the temporary Plaid public token for an access token.
4. **Account Retrieval:** The backend retrieves connected bank account information through Plaid.
5. **Funding Source Setup:** The application uses Dwolla's processor integration to create a funding source.
6. **Data Management:** Relevant account information and transaction records are managed through Appwrite.

## 🗄️ Database Architecture

FinLink uses Appwrite Database to organize and manage user profiles, connected bank accounts, financial transactions, budgets, and savings goals.

The database consists of six main collections:

| Collection | Purpose |
|---|---|
| `users` | Stores user profile and Dwolla customer information. |
| `banks` | Stores connected bank account details, balances, and integration references. |
| `transactions` | Stores transaction details, including sender, receiver, and bank information. |
| `budgets` | Stores spending limits for different categories. |
| `goals` | Tracks savings goals, target amounts, and deadlines. |
| `demo_transactions` | Stores sample transactions associated with demo bank accounts. |

### Database Schema

<p align="center">
  <img src="./docs/database-schema.svg" alt="FinLink Database Schema" width="100%" />
</p>

## 🚀 Getting Started

Follow these instructions to run FinLink locally.

### Prerequisites

- Node.js 18 or later
- npm
- An Appwrite project and API credentials
- A Plaid account and API credentials
- A Dwolla account and API credentials

### 1. Clone the Repository

```bash
git clone https://github.com/nahidxcode/banking.git
cd banking
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and configure the required credentials for Appwrite, Plaid, and Dwolla.

```env
# Appwrite
NEXT_PUBLIC_APPWRITE_ENDPOINT=
NEXT_PUBLIC_APPWRITE_PROJECT=
APPWRITE_DATABASE_ID=
APPWRITE_USER_COLLECTION_ID=
APPWRITE_BANK_COLLECTION_ID=
APPWRITE_TRANSACTION_COLLECTION_ID=
APPWRITE_SECRET=

# Plaid
PLAID_CLIENT_ID=
PLAID_SECRET=
PLAID_ENV=

# Dwolla
DWOLLA_KEY=
DWOLLA_SECRET=
DWOLLA_BASE_URL=
```

Make sure to use the exact environment variable names required by the application source code. Additional configuration may be necessary depending on your environment.

**Security Note:** Never commit `.env.local` or expose private API credentials in a public repository.

### 4. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

[http://localhost:3001](http://localhost:3001)

## 🔌 Third-Party Integrations

### Plaid

The application includes Plaid integration for:

- Creating Link tokens.
- Connecting supported financial institutions through Plaid Link.
- Exchanging public tokens for access tokens.
- Retrieving connected bank account information.
- Removing connected Plaid items.

### Dwolla

The backend includes Dwolla integration for:

- Creating customer accounts.
- Setting up bank funding sources.
- Generating processor tokens through Plaid.
- Creating transfer requests.

### Appwrite

Appwrite provides the backend infrastructure for:

- User authentication.
- Database management.
- Storing user and bank account information.
- Managing transaction records.

**Integration Disclaimer:** The project contains integration code for Plaid and Dwolla. Actual functionality depends on valid API credentials, supported financial institutions, provider configuration, and the selected sandbox or production environment. Production financial operations may require additional approvals.

## 📂 Project Structure

```text
banking/
│
├── app/                  # Next.js application routes
├── components/           # Reusable UI components
├── docs/                 # Academic and technical documentation
│   ├── database-schema.svg
│   └── FinLink-Thesis-Report.pdf
│
├── lib/
│   ├── actions/          # Server actions and integrations
│   └── ...               # Application utilities
│
├── public/               # Static assets
├── types/                # TypeScript definitions
│
├── .env.local            # Local environment variables
├── next.config.mjs       # Next.js configuration
├── package.json          # Dependencies and scripts
└── README.md
```

## 🔮 Future Improvements

- Expanded financial institution support.
- Improved transaction categorization.
- More detailed financial reports and insights.
- Enhanced security and multi-factor authentication.
- Additional financial service integrations.
- Improved financial planning and budgeting tools.

## 🎓 Academic Project

FinLink was developed as an undergraduate Computer Science and Engineering project.

| Detail | Information |
|---|---|
| **Project Name** | FinLink – An Integrated Finance Management Platform |
| **Institution** | Northern University Bangladesh |
| **Department** | Computer Science and Engineering |
| **Project Supervisor** | Ms. Nizia Nahyan, Lecturer, Department of CSE |

For more information about the project's objectives, methodology, architecture, and implementation, see the [Thesis Report](./docs/FinLink-Thesis-Report.pdf).

## 📄 License

This project was developed for academic and educational purposes.
