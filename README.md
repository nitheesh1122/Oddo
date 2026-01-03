# GlobeTrotter 🌍✈️

GlobeTrotter is a premium AI-powered travel planning application designed to help users create, organize, and share their travel experiences. With a stunning glassmorphism UI and robust features, it transforms travel planning into a seamless journey.

## 🚀 Key Features

### 🌟 Public Experience
- **Immersive Landing Page**: A visually captivating entry point with parallax effects and smooth animations.
- **Static Pages**: Dedicated About Us, Contact, and Privacy Policy pages.
- **Responsive Design**: Optimized for all devices with a mobile-friendly layout.

### 🔐 Authentication & Security
- **Secure Login/Signup**: Powered by NextAuth.js with email/password credentials.
- **Role-Based Access Control (RBAC)**: Strict separation between User and Admin environments.
- **Protected Routes**: Middleware ensures secure access to private pages.

### 👤 User Dashboard
- **Personalized Hub**: View upcoming trips, recent activity, and travel stats.
- **Trip Management**: Create, edit, and manage detailed travel itineraries.
- **Interactive Maps**: Visualize trip stops and routes using Leaflet maps.
- **Weather Integration**: Real-time weather updates for trip destinations.
- **Smart Packing List**: Interactive checklists to ensure you never forget essentials.

### 🛡️ Admin Panel
- **Exclusive Access**: Restricted to users with the `ADMIN` role.
- **Streamlined Dashboard**: A focused "Stats Only" view for monitoring platform health (Total Users, Active Trips, Revenue).
- **Secure Environment**: Automatic redirection for unauthorized access attempts.

### 🌍 Extensive Database
- **Global Coverage**: Pre-seeded with over **750 cities** across **50 countries**.
- **Rich Data**: Detailed city descriptions, cost indices, and popularity metrics.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Ant Design](https://ant.design/), [Tailwind CSS](https://tailwindcss.com/), Custom CSS (Glassmorphism)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: [MySQL](https://www.mysql.com/) (via [Prisma ORM](https://www.prisma.io/))
- **Auth**: [NextAuth.js](https://next-auth.js.org/)
- **Maps**: [React Leaflet](https://react-leaflet.js.org/)

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL Database

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/globetrotter.git
    cd globetrotter
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    DATABASE_URL="mysql://user:password@localhost:3306/globetrotter_db"
    NEXTAUTH_SECRET="your-super-secret-key"
    NEXTAUTH_URL="http://localhost:3000"
    ```

4.  **Database Setup**
    ```bash
    npx prisma db push
    npx prisma db seed
    ```

5.  **Run the Development Server**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🔑 Default Credentials

### Admin Account
- **Email**: `admin@globetrotter.com`
- **Password**: `password123`
- **Access**: Full Admin Panel (Stats Only)

### Demo User
- **Email**: `demo@example.com`
- **Password**: `password123`
- **Access**: User Dashboard, Trip Planning

## 📂 Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── (admin)/         # Admin routes (protected)
│   ├── (auth)/          # Auth routes (login/signup)
│   ├── api/             # API endpoints
│   ├── dashboard/       # User dashboard
│   ├── trips/           # Trip management
│   └── ...              # Public pages
├── components/          # Reusable UI components
├── lib/                 # Utilities (Prisma, Auth, etc.)
└── theme/               # Ant Design theme config
```

---

Built with ❤️ by the GlobeTrotter Team.
