<div align="center">
  <img src="public/logo.svg" alt="Franco Amoroso Logo" width="200"/>
  
  # Franco Amoroso - Portfolio & Web Development Showcase
  
  [![Next.js](https://img.shields.io/badge/Next.js-16.1.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.13-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Prisma](https://img.shields.io/badge/Prisma-7.0.0-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
  [![Zod](https://img.shields.io/badge/Zod-4.3.4-3E67B1?style=for-the-badge&logo=zod)](https://zod.dev/)
  [![Zustand](https://img.shields.io/badge/Zustand-5.0.9-433E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)
  [![BetterAuth](https://img.shields.io/badge/BetterAuth-1.4.10-000000?style=for-the-badge)](https://www.better-auth.com/)
  [![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-000000?style=for-the-badge)](https://ui.shadcn.com/)
  [![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
  [![Sentry](https://img.shields.io/badge/Sentry-362D59?style=for-the-badge&logo=sentry&logoColor=white)](https://sentry.io/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
  
  **A modern, full-stack portfolio application showcasing web development, industrial design, and UX/UI projects**
  
  [View Live Demo](https://www.franamoroso.com/app/home) • [Request Demo Account](https://www.franamoroso.com/app/contact) • [Report Bug](https://github.com/Frankovg/MyWebPortfolio2.0/issues)
</div>

---

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Setup](#environment-setup)
  - [Database Setup](#database-setup)
  - [Running the Application](#running-the-application)
- [Admin CMS Mode](#-admin-cms-mode)
- [Request Demo Account](#-request-demo-account)
- [Contact](#-contact)
- [Changelog](#-changelog)
- [License](#-license)

---

## 🎯 About The Project

This is a comprehensive portfolio web application built with modern technologies, showcasing my professional journey as a **Full-Stack Developer** with a background in **Industrial Design** and **UX/UI Design**. The platform features a custom-built CMS (Content Management System) that allows dynamic content management without requiring code deployments.

### What Makes This Project Special

- **🎨 Multi-Disciplinary Portfolio**: Showcases projects across Web Development, Industrial Design, and UX/UI Design
- **🔐 Secure Authentication**: Built with NextAuth.js v5 for robust user management
- **📱 Fully Responsive**: Mobile-first design approach ensuring perfect display on all devices
- **⚡ Performance Optimized**: Server-side rendering, image optimization, and efficient data fetching
- **🎭 Admin CMS**: Complete content management system for non-technical content updates
- **♿ Accessible**: WCAG compliant with semantic HTML and ARIA labels
  <!-- - **📊 Analytics Ready**: Built-in tracking and monitoring capabilities -->

---

## ✨ Key Features

### Public Features

- **Dynamic Project Portfolio**: Browse projects filtered by category (Web Development, Industrial Design, UX/UI)
- **Tech Stack Showcase**: Interactive display of technologies and skills
- **About Me Section**: Professional background, experience, and LinkedIn referrals
- **Contact Form**: Integrated email system with nodemailer
- **Downloadable Resources**: CV and portfolio documents in multiple languages
- **SEO Optimized**: Dynamic sitemap, robots.txt, and meta tags

### Admin Features (CMS)

- **Project Management**: Create, edit, delete, and publish/unpublish projects
- **Media Gallery**: Upload and manage project images and documents via Cloudinary integration
- **User Management**: Control user access and permissions
- **Download Management**: Manage downloadable resources (CV, portfolios)
- **Content Customization**: Update all portfolio content without code changes
- **Role-Based Access**: Admin and regular user roles with different permissions
- **Real-time Preview**: See changes before publishing

---

## 🛠 Tech Stack

### Frontend

- **Framework**: [Next.js 16](https://nextjs.org/)
- **UI Library**: [React 19](https://reactjs.org/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **State Management**: [Zustand 5](https://zustand-demo.pmnd.rs/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)

### Backend

- **Runtime**: [Node.js](https://nodejs.org/)
- **Authentication**: [BetterAuth](https://www.better-auth.com/)
- **Database ORM**: [Prisma 7](https://www.prisma.io/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (Production) / [SQLite](https://sqlite.org/) (Development)
- **Email**: [Nodemailer](https://nodemailer.com/)
- **Password Hashing**: [bcrypt](https://www.npmjs.com/package/bcrypt)
- **Media Hosting & CDN**: [Cloudinary](https://cloudinary.com/) — Image and document hosting with CDN delivery
- **Error Tracking**: [Sentry](https://sentry.io/) — Error monitoring and performance tracing

### Development & Testing

- **Testing Framework**: [Jest](https://jestjs.io/)
- **Testing Library**: [@testing-library/react](https://testing-library.com/react)
- **Linting**: [Oxlint](https://oxc.rs/docs/guide/usage/linter) with TypeScript, Next.js and import rules

### Deployment

- **Platform**: [Vercel](https://vercel.com/)
- **Database**: [Neon](https://neon.com/)

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher), **yarn** (v1.22.0 or higher), or **pnpm** (v8.0.0 or higher)
- **Git**
- **PostgreSQL** (for production) or **SQLite** (for development)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/fran-web.git
   cd fran-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Environment Setup

1. **Copy the example environment file**

   ```bash
   cp example.env .env
   ```

2. **Configure your environment variables** in `.env`:

3. **Important Notes**:
   - **BETTER_AUTH_SECRET**: Generate using `openssl rand -base64 32` in your terminal
   - **SMTP Configuration**: For Gmail, you need to create an [App Password](https://support.google.com/accounts/answer/185833)
   - **Database**: The project uses SQLite for development and PostgreSQL for production
   - **Super Admin**: This account is created automatically on first database seed

### Database Setup

1. **Switch to SQLite for development** (if not already set):

   In [`prisma/schema.prisma`](prisma/schema.prisma), uncomment the SQLite datasource and comment out PostgreSQL:

   ```prisma
   // For development, use sqlite
   datasource db {
     provider = "sqlite"
     url      = env("DATABASE_URL")
   }

   // For production, use postgres
   // datasource db {
   //   provider  = "postgresql"
   //   url       = env("POSTGRES_PRISMA_URL")
   //   directUrl = env("POSTGRES_URL_NON_POOLING")
   // }
   ```

2. **Generate Prisma Client**

   ```bash
   npx prisma generate
   ```

3. **Run database migrations**

   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed the database with sample data**

   ```bash
   npx prisma db seed
   ```

   This will create:
   - Super admin user (from your `.env` credentials)
   - Sample projects across all categories
   - Tech stack data
   - Categories and roles
   - Sample downloadable resources

5. **View your database** (optional)
   ```bash
   npx prisma studio
   ```
   This opens a visual database editor at `http://localhost:5555`

### Running the Application

1. **Start the development server**

   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:

   ```
   http://localhost:3000
   ```

3. **Login to Admin Panel**:
   - Navigate to `/admin`
   - Use the credentials from your `SUPERUSER_ACCOUNT_EMAIL` and `SUPERUSER_ACCOUNT_PASSWORD`

### Additional Commands

```bash
# Build for production
npm run build

# Start production server
npm start

# Start development server
npm run dev

# Run linter
npm run lint

# Run tests
npm test
```

---

## 🔐 Admin CMS Mode

The application includes a powerful Content Management System accessible at `/admin` for authenticated admin users.

### Admin Features

#### 📁 Project Management

- **Create Projects**: Add new portfolio projects with rich details
- **Edit Projects**: Update project information, images, and metadata
- **Delete Projects**: Remove projects with confirmation dialogs
- **Publish/Unpublish**: Control project visibility without deletion
- **Gallery Management**: Upload and organize project images
- **Tech Stack Assignment**: Tag projects with relevant technologies
- **Role Definition**: Define your role and contribution percentage

#### 👥 User Management

- **Manage Permissions**: Grant or revoke admin privileges
- **Activate/Deactivate**: Control user access without deletion
- **View User Activity**: Track user creation and update dates

#### 📥 Download Management

- **Upload Resources**: Manage CV and portfolio documents
- **Multi-language Support**: Provide documents in different languages
- **Visibility Control**: Show/hide downloads from public view

#### 🎨 Content Customization

- **Dynamic Content**: Update all text content without code changes
- **Image Management**: Upload and manage all portfolio images
- **SEO Control**: Manage meta descriptions and titles
- **Social Links**: Update social media URLs

### Admin Access Levels

1. **Super Admin** (Created via environment variables)
   - Full access to all features
   - Cannot be deleted or deactivated
   - User management privileges

2. **Sample User** (Demo account for showcasing)
   - View-only access to admin panel
   - Cannot edit or create data
   - Can explore all CMS features without making changes

3. **Guest Users**
   - View-only access to public content
   - No admin panel access

### Security Features

- **Password Hashing**: bcrypt with salt rounds
- **Session Management**: Secure JWT tokens via NextAuth.js
- **CSRF Protection**: Built-in Next.js security
- **Server-Only Actions**: Critical operations restricted to server
- **Role-Based Access Control**: Granular permission system

---

## 🎫 Request Demo Account

Interested in exploring the admin panel and CMS features? I'd be happy to provide you with a demo account!

### How to Request Access

1. **Via Contact Form**: Visit the [Contact page](https://www.franamoroso.com/app/contact) and use this template:

   ```
   Subject: Demo Account Request

   Hello,

   I would like to request access to a demo account to explore
   the platform and its features.

   Thank you,
   Best regards
   ```

2. **Via Email**: Send an email to `contact@franamoroso.com` with the subject "Demo Account Request"

3. **Via LinkedIn**: Connect with me on [LinkedIn](https://www.linkedin.com/in/francoamoroso/) and send a message

### What You'll Get

- **Sample Account**: View-only access to the admin panel
- **Production Data**: Explore the live portfolio content and CMS interface

**Note**: Sample accounts are read-only for evaluation purposes and cannot modify the database.

---

## 📧 Contact

**Franco Amoroso** - Full-Stack Developer

- 🌐 **Portfolio**: [www.franamoroso.com](https://www.franamoroso.com/)
- 💼 **LinkedIn**: [francoamoroso](https://www.linkedin.com/in/francoamoroso/)
- 📧 **Email**: contact@franamoroso.com
- 📍 **Location**: Málaga, Spain

### Professional Background

- **Full-Stack Developer** with expertise in React, Next.js, TypeScript and Ruby on Rails
- **Industrial Designer** with experience in product development and prototyping
- **UX/UI Designer** focused on user-centered design and accessibility
- **10+ years** of professional experience across design and development

---

<details>
<summary><h2>📝 Changelog</h2></summary>

### [1.3.3] - 09-07-2026

**Features**

- Svg icons as sprites (reduced the bundle to 90%).
- Moved icons into the repository.
- Added more techs.

**Fixes**

- General security improvements.
- Some emailing configs.

### [1.3.2] - 19-03-2026

**Features**

- Added a Cloudinary Media Library.
- Added Media Library to the portfolio form.

**Fixes**

- General React fixes and improvements.

### [1.2.27] - 26-02-2026

**Features**

- Added Sentry error monitoring and performance tracing for server actions and client-side exceptions.
- Added Cloudflare Turnstile Captcha.

### [1.2.25] - 5-02-2026

**Features**

- Added a timeline for personal experience in the about me page.
- File names as links in the downloads table.

**Fixes**

- Fixed the overlay size and text.
- Fixed accessibility.
- Fixed tech stack icons hovering.

### [1.2.20] - 30-01-2026

**Migration**

- Images and files were moved to a Cloudinary server.
- Tech Stack component reworked with Shadcn Tabs and Framer Motion.

**Features**

- Added Nextjs cache data for better performance.
- Added show and hide password button in the password inputs.
- Added show and hide button into the password inputs.
- Added a select input.
- Added a language field to the add/edit download form.
- Added skeletons to the download links.
- Added a tech stack skeleton for mobile.
- Added a downloads skeleton in the mobile menu.
- Added an image zoom for mobile.

**Fixes**

- File upload and images validations to accept Cloudinary url's.
- Login state management when managing an error.
- Longer login inputs.
- Now the contact form preserves the input values after an error.
- Fixed the size and order of the download links.
- Fixed the loading skeleton at the about me page.
- Marked option in the admin sidebar when navigating to /add or /edit pages.
- Fixed the way the carousel is loaded for the first time.
- Fixed the size of the image placeholder in the project carousel.

#### New Features

### [1.2.6] - 22-01-2026

#### New Features

**Migration**

- Migrated state management from React Context to Zustand for improved performance and simpler API.
- Migrated NextAuth to BetterAuth since NextAuth is deprecated.

**Features**

- Added images config for Cloudinary.
- Started migration of the images from Google Drive to Cloudinary.
- **Update**

- Prisma updated to version 7.
- Nextjs updated to version 16.

**Fixes**

- Fixed the tech stack input in the project form page where some techs were missed.
- Fixed the optimistic update after editing data from the tables.
- Fixed the activation and deactivation of the accounts at the user-management table.

### [1.1.7] - 04-12-2025

#### New Features

**Features**

- Updated React and Next.js to fix a React vulnerability.
- Unit tests have been added.
- Added a hover to the project card links.
- Categories are sorted by name.

**Fixes**

- Fixed YouTube external links.
- Fixed links: external links as normal anchor tags.
- Fixed the auto scrolling when navigating between pages.

### [1.1.0] - 28-11-2025

#### New Features

**Features**

- The image carousel allows wheel, touch and keyboard scrolling.
- Projects table has a sorting by name.
- Added direct links in the project card when hovering.
- Customized video player.
- Added colors to the toast component.

**Fixes**

- Fixed the vertical shift when opens an accordion item in /about-me.
- Fixed a weird animation in the sidebar when it's open and close.
- Adjusted styles of the mobile menu.
- General issues has been fixed.

### [1.0.1] - 14-01-2025

#### 🎉 Initial Release

**Features**

- Complete portfolio website with multi-category project showcase
- Admin CMS for content management without code deployments
- User authentication and authorization system with NextAuth.js v5
- Project management system with CRUD operations
- Downloadable resources management (CV, portfolios)
- Contact form with email integration via Nodemailer
<!-- - Multi-language support (English/Spanish) -->
- Responsive design for all device sizes
- SEO optimization with dynamic sitemap and meta tags
- LinkedIn referrals section
- Tech stack showcase with interactive cards
- About me section with professional background
- Footer with social links and legal pages
- 404 error page with custom design

**Technical Features**

- Next.js 15.5.4 with App Router
- React 19.1.1 with Server Components
- TypeScript 5.9.2 with strict mode
- Tailwind CSS 4.1.13 for styling
- Prisma 6.16.2 ORM with PostgreSQL/SQLite
- Jest testing framework with 80% coverage requirement
- Oxlint with TypeScript, Next.js rules and import sorting
- Server-only actions for security
- Optimized images with Next.js Image component
- Framer Motion animations
- shadcn/ui component library

**Database**

- User management with roles and permissions
- Project management with categories and tech stack
- Gallery system for project images
- Download management for resources
- Seed data for development and testing

**Security**

- Password hashing with bcrypt
- JWT session management
- CSRF protection
- Server-only critical operations
- Role-based access control
- Environment variable validation

</details>

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

You are free to:

- Use this code for personal or commercial projects
- Modify and adapt the code
- Distribute copies

The only requirement is to include the original copyright notice and license.

---

<div align="center">
  
  **Built with ❤️ by Franco Amoroso**
  
  ⭐ Star this repo if you find it helpful!
  
  [Back to Top](#franco-amoroso---portfolio--web-development-showcase)
  
</div>
