# CareerAI - AI-Powered Career Guidance Platform

A modern, minimal, and responsive frontend for an AI Career Guidance Platform built with Next.js and Tailwind CSS.

## 🚀 Features

### Core Pages
- **Home Page** - Hero section with tagline and call-to-action
- **Login Page** - Simple email/password authentication form
- **Signup Page** - Registration form with validation
- **Career Assessment** - Multi-step quiz for career evaluation
- **Skill Gap Analysis** - Visual comparison of current vs required skills
- **Learning Roadmap** - Personalized learning path with milestones
- **Trending Careers** - Dashboard with charts showing market trends
- **Profile Dashboard** - User dashboard with recommendations and progress
- **About Page** - Mission, vision, and team information
- **Contact Page** - Contact form with social media links

### Key Features
- ✅ Responsive design that works on all devices
- ✅ Modern UI with Tailwind CSS
- ✅ Interactive charts using Recharts
- ✅ Smooth navigation between pages
- ✅ Form validation and error handling
- ✅ Loading states and animations
- ✅ Clean, minimal design with proper spacing
- ✅ Accessible components with proper ARIA labels

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript
- **Package Manager**: npm

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sensaiii
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Design System

### Colors
- Primary: Blue (#3b82f6)
- Secondary: Green (#10b981)
- Accent: Purple (#8b5cf6)
- Neutral: Gray scale

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold weights (600-700)
- Body: Regular weight (400)

### Components
- Rounded corners (8px-12px)
- Soft shadows
- Consistent spacing (4px, 8px, 16px, 24px, 32px)
- Hover states and transitions

## 📱 Pages Overview

### Home Page (`/`)
- Hero section with compelling tagline
- Problem statement section
- Feature highlights
- Call-to-action sections

### Authentication
- **Login** (`/login`) - Email/password form with validation
- **Signup** (`/signup`) - Registration with name, email, password

### Assessment & Analysis
- **Career Assessment** (`/assessment`) - 6-step quiz covering education, experience, skills, interests, work style, and goals
- **Skill Gap Analysis** (`/skills`) - Visual progress bars showing current vs required skill levels

### Learning & Career Development
- **Learning Roadmap** (`/roadmap`) - Personalized learning path with courses, certifications, and milestones
- **Trending Careers** (`/trending`) - Market insights with interactive charts and job listings

### User Experience
- **Profile Dashboard** (`/profile`) - Personal dashboard with recommendations, progress tracking, and activity feed

### Company Information
- **About** (`/about`) - Mission, vision, team, and company values
- **Contact** (`/contact`) - Contact form with multiple inquiry types and social links

## 🎯 Key Components

### Navigation
- Responsive navigation bar with mobile menu
- User authentication state management
- Smooth transitions and hover effects

### Charts & Visualizations
- Salary comparison bar charts
- Job growth trend lines
- Skills demand horizontal bars
- Job demand distribution pie charts

### Forms
- Multi-step assessment form with progress tracking
- Contact form with inquiry type selection
- Login/signup forms with validation

### Cards & Layouts
- Feature cards with icons and descriptions
- Progress cards with visual indicators
- Recommendation cards with priority levels

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app router pages
│   ├── about/
│   ├── assessment/
│   ├── contact/
│   ├── login/
│   ├── profile/
│   ├── roadmap/
│   ├── signup/
│   ├── skills/
│   ├── trending/
│   ├── globals.css
│   └── layout.tsx
├── components/          # Reusable components
│   ├── Navigation.tsx
│   └── Footer.tsx
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Adding New Pages
1. Create a new folder in `src/app/`
2. Add a `page.tsx` file
3. Update navigation in `src/components/Navigation.tsx`

### Styling
- All styles use Tailwind CSS classes
- Custom colors can be added to `tailwind.config.js`
- Component-specific styles are co-located with components

### Data
- Currently uses dummy data for demonstration
- Easy to replace with real API calls
- Data structures are well-defined with TypeScript interfaces

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Railway**
- **Heroku**

### Build for Production
```bash
npm run build
npm run start
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please contact us through the contact page or open an issue in the repository.

---

Built with ❤️ using Next.js and Tailwind CSS