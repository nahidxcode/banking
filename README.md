# FinLink – An Integrated Finance Management Platform

<p align="center">
  <strong>Manage your finances. Connect your accounts. Stay in control.</strong>
</p>

<p align="center">
  A modern finance management platform built with Next.js, TypeScript, Appwrite, Plaid, and Dwolla.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Appwrite-Backend-FD366E?logo=appwrite&logoColor=white" alt="Appwrite" />
</p>

---

## Overview

**FinLink** is a web-based finance management platform designed to bring multiple financial activities together in one place. Users can connect bank accounts, monitor transactions, review account balances, and manage their finances through a centralized dashboard.

The platform integrates **Plaid** for bank account connectivity and account data retrieval, **Dwolla** for payment and transfer functionality, and **Appwrite** for authentication and backend data management.

## Features

| Feature | Description |
|---|---|
| **User Authentication** | Secure account registration and login using Appwrite. |
| **Bank Integration** | Connect supported bank accounts through Plaid Link. |
| **Financial Dashboard** | View account balances and financial activity in one place. |
| **Transaction Management** | Review and organize transaction records. |
| **Fund Transfers** | Backend integration with Dwolla for funding sources and transfer requests. |
| **Financial Analytics** | Visualize financial activity using interactive charts. |
| **Responsive Interface** | Access the platform across desktop, tablet, and mobile devices. |

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) | React framework and application routing |
| [React](https://react.dev/) | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) | Styling and responsive layouts |
| [shadcn/ui](https://ui.shadcn.com/) | Reusable UI components |
| [Appwrite](https://appwrite.io/) | Authentication and backend services |
| [Plaid](https://plaid.com/) | Bank account linking and financial data access |
| [Dwolla](https://www.dwolla.com/) | Funding source and payment transfer integration |
| [Chart.js](https://www.chartjs.org/) | Financial data visualization |

## How It Works

The main bank connection workflow follows these steps:

1. **User authentication:** A user creates an account or signs in through Appwrite.
2. **Bank connection:** Plaid Link allows the user to select and authenticate with a supported financial institution.
3. **Token exchange:** The application exchanges the temporary public token for a Plaid access token.
4. **Account retrieval:** The backend retrieves the connected account information from Plaid.
5. **Funding source setup:** The application uses Dwolla's processor integration to create a funding source.
6. **Data management:** Relevant account and transaction information is stored and managed through Appwrite.

## Getting Started

Follow these steps to run FinLink locally.

### Prerequisites

- Node.js 18 or later
- npm
- Appwrite project and API credentials
- Plaid account and API credentials
- Dwolla account and API credentials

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

Create a `.env.local` file in the root directory and add the required credentials for Appwrite, Plaid, and Dwolla.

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

Use the exact variable names expected by the application's source code and configure any additional variables required by your environment.

**Important:** Never commit `.env.local` or expose secret API credentials in a public repository.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Integration Notes

- **Plaid:** The project includes Plaid Link, link-token creation, public-token exchange, and bank account retrieval. Available institutions and data depend on the configured Plaid environment.
- **Dwolla:** The backend includes customer creation, funding source setup, and transfer request functionality.
- **Appwrite:** Handles user authentication and application data storage.

The presence of integration code does not mean live financial services are automatically enabled. Testing and production use require valid credentials, appropriate account configuration, and any necessary provider approvals. Use sandbox environments for development and testing.

## Project Structure

```text
banking/
├── app/                  # Next.js application routes
├── components/           # Reusable UI components
├── lib/
│   ├── actions/          # Server actions and integrations
│   └── ...               # Application utilities
├── public/               # Static assets
├── types/                # TypeScript definitions
├── .env.local            # Local environment variables
├── next.config.mjs       # Next.js configuration
├── package.json          # Dependencies and scripts
└── README.md
```

## Future Improvements

- Expanded financial institution support
- Improved transaction categorization
- More detailed financial reports and insights
- Enhanced security and multi-factor authentication
- Additional financial service integrations

## Academic Project

**Developed as an undergraduate Computer Science and Engineering project.**

- **Institution:** Northern University Bangladesh
- **Department:** Computer Science and Engineering
- **Project:** FinLink – An Integrated Finance Management Platform
- **Supervisor:** Ms. Nizia Nahyan, Lecturer, Department of CSE

## License

This project was developed for academic and educational purposes.
