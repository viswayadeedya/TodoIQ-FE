# TodoIQ Frontend

A modern, responsive React application with AI-powered task management capabilities. Built with React 19, TypeScript, Vite, and Tailwind CSS, featuring a beautiful blue gradient design with glassmorphism effects and smooth animations.

**TodoIQ** - Smarter to-do app powered by AI.

## ✨ Features

### 🤖 AI-Powered Task Management

- **Smart Task Generation**: Convert natural language descriptions into actionable tasks
- **AI Re-prioritization**: Automatically reorder tasks based on importance and urgency
- **Intelligent Suggestions**: Get contextual task recommendations

### 🎨 Modern UI/UX

- **Glassmorphism Design**: Beautiful translucent cards with backdrop blur effects
- **Blue Gradient Theme**: Professional white-to-blue color scheme (#2f5f8a)
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Responsive Layout**: Mobile-first design that works on all devices

### 📋 Core Functionality

- **Task CRUD Operations**: Create, read, update, and delete tasks
- **Priority Management**: Color-coded priority levels (High, Medium, Low)
- **Completion Tracking**: Mark tasks as complete with visual feedback
- **Real-time Updates**: Instant UI updates with optimistic rendering

### 🔐 Authentication

- **JWT-based Auth**: Secure token-based authentication
- **User Registration**: Sign up with email and password
- **Session Management**: Persistent login with localStorage

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend API running on `http://localhost:8000`

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Auth/            # Authentication components
│   │   └── LoginForm.tsx
│   ├── TaskGenerator.tsx # AI task generation
│   ├── TaskList.tsx     # Task display and management
│   ├── TaskForm.tsx     # Task creation/editing modal
│   ├── ReprioritizeButton.tsx # AI re-prioritization
│   └── TodoApp.tsx      # Main application container
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication state management
├── services/            # API services
│   └── api.ts          # Axios configuration and API calls
├── types/              # TypeScript type definitions
│   └── todo.ts         # Todo and user interfaces
├── App.tsx             # Root component
├── App.css             # Global styles and animations
└── main.tsx            # Application entry point
```

## 🎨 Design System

### Color Palette

- **Primary**: Blue gradient (#2f5f8a to #1e40af)
- **Background**: Deep blue gradient (blue-900 → blue-800 → blue-700)
- **Accents**: Blue-500 to Blue-600 gradients
- **Success**: Green-500 to Emerald-500
- **Warning**: Yellow-500 to Orange-500
- **Danger**: Red-500 to Pink-500

### Typography

- **Headings**: Bold, white text with proper hierarchy
- **Body**: Clean, readable text with appropriate contrast
- **Labels**: Medium weight for form labels

### Components

- **Cards**: Glassmorphism with backdrop blur and subtle borders
- **Buttons**: Gradient backgrounds with hover animations
- **Forms**: Transparent inputs with focus states
- **Modals**: Backdrop blur with smooth transitions

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000
```

### API Integration

The frontend communicates with a FastAPI backend through the following endpoints:

- **Authentication**: `/users/login`, `/users/signup`
- **Tasks**: `/todos/` (GET, POST), `/todos/{id}` (PUT, DELETE)
- **AI Services**: `/ai/suggest-subtasks`, `/ai/re-prioritize-all`

## 🎯 Key Features Explained

### AI Task Generation

Users can input natural language descriptions like "Plan a birthday party" and the AI will break it down into specific, actionable tasks with appropriate priorities.

### Smart Re-prioritization

The AI analyzes all tasks and automatically reorders them based on importance, deadlines, and dependencies to optimize productivity.

### Real-time Updates

All task operations (create, update, delete) are immediately reflected in the UI with optimistic updates and error handling.

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- **TypeScript**: Full type safety throughout the application
- **ESLint**: Configured with React and TypeScript rules
- **Prettier**: Code formatting (if configured)
- **Husky**: Git hooks for pre-commit checks (if configured)

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: Full feature set with sidebar layout
- **Tablet**: Adapted grid layout
- **Mobile**: Stack layout with touch-friendly interactions

## 🎨 Custom Animations

### CSS Animations

- **Fade In**: Smooth entrance animations
- **Float**: Gentle floating motion for background elements
- **Glow**: Pulsing glow effects for interactive elements
- **Hover Lift**: Cards lift on hover for better UX

### React Animations

- **Staggered Loading**: Tasks appear with delays
- **Scale Transforms**: Buttons and cards scale on interaction
- **Smooth Transitions**: All state changes are animated

## 🔒 Security

- **JWT Tokens**: Secure authentication with automatic token refresh
- **Input Validation**: Client-side validation for all forms
- **XSS Protection**: React's built-in XSS protection
- **HTTPS Ready**: Production-ready security headers

## 🚀 Deployment

### Build Process

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Environment Setup

Ensure the backend API is running and accessible at the configured URL.

### Hosting

The built application can be deployed to any static hosting service:

- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Check the documentation
- Review the code comments
- Open an issue on GitHub

---

Built with ❤️ using React, TypeScript, and modern web technologies.
