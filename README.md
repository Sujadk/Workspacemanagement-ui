# Workspace Management UI

A modern, responsive web application for managing research studies, folders, and user workspaces. Built with React, TypeScript, and Tailwind CSS.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-3178c6.svg)
![Vite](https://img.shields.io/badge/Vite-5.2.0-646cff.svg)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Key Features](#key-features)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **📊 Dashboard**: Comprehensive overview of workspace activity and metrics
- **📁 Folder Management**: Organize studies into folders with custom colors
- **📝 Study Management**: Create, manage, and monitor research studies
- **👥 User Management**: Manage team members and permissions
- **💳 Credit Usage**: Track and monitor credit consumption
- **📈 Analytics**: View study responses and detailed analysis
- **🎨 Modern UI**: Clean, responsive design with Tailwind CSS
- **🔍 Search & Filter**: Easily find studies, folders, and responses
- **📱 Responsive**: Fully responsive design for all devices

## 🛠 Tech Stack

- **Frontend Framework**: [React](https://react.dev/) 18.3.1
- **Language**: [TypeScript](https://www.typescriptlang.org/) 5.5.4
- **Build Tool**: [Vite](https://vitejs.dev/) 5.2.0
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) 3.4.17
- **Routing**: [React Router](https://reactrouter.com/) 6.26.2
- **Icons**: [Lucide React](https://lucide.dev/) 0.522.0
- **Linting**: ESLint with TypeScript support

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher) or **yarn**

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/workspace-management-ui.git
cd workspace-management-ui
```

2. Install dependencies:

```bash
npm install
```

or with yarn:

```bash
yarn install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
workspace-management-ui/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx       # Main navigation header
│   │   ├── Layout.tsx       # Page layout wrapper
│   │   └── Sidebar.tsx      # Navigation sidebar
│   ├── pages/               # Page components
│   │   ├── Dashboard.tsx    # Main dashboard view
│   │   ├── Folders.tsx      # Folder management
│   │   ├── FolderDetail.tsx # Individual folder view
│   │   ├── Studies.tsx      # Study list view
│   │   ├── StudyDetail.tsx  # Individual study view
│   │   ├── UserManagement.tsx  # User management
│   │   └── CreditUsage.tsx  # Credit tracking
│   ├── App.tsx              # Main app component with routing
│   ├── index.tsx            # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## 📜 Available Scripts

### Development

```bash
npm run dev
```

Starts the development server with hot module replacement at `http://localhost:5173`

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` directory

### Preview

```bash
npm run preview
```

Previews the production build locally

### Lint

```bash
npm run lint
```

Runs ESLint to check for code quality issues

## 🎯 Key Features

### Dashboard

- Real-time activity feed
- Quick stats cards (studies, folders, credits)
- Recent activity timeline
- Quick access to key actions

### Study Management

- Create and configure research studies
- Track participant progress
- Monitor credit usage per study
- View and analyze responses
- Export study data
- Study status management (Draft, Active, Paused, Completed)

### Folder Organization

- Create custom folders with color coding
- Organize studies by project or theme
- Folder-level statistics and insights
- Drag-and-drop organization (coming soon)

### User Management

- Invite team members
- Manage user roles and permissions
- Track user activity
- User profile management

### Credit Tracking

- Monitor credit usage across all studies
- Set usage alerts and limits
- View detailed usage history
- Credit allocation by folder or study

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow the existing code style
- Use TypeScript for all new components
- Write meaningful commit messages
- Add comments for complex logic
- Ensure all linting checks pass



## 🙏 Acknowledgments

- [React](https://react.dev/) - The web framework used
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide](https://lucide.dev/) - Beautiful & consistent icon pack

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---


