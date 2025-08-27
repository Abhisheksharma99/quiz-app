# FitPath - Personalized Fitness Quiz 💪

A modern, responsive Next.js application that provides personalized fitness recommendations through an interactive multi-step quiz. Users receive tailored workout plans and tips via automated email delivery.

![FitPath Logo](https://via.placeholder.com/800x200/8b5cf6/ffffff?text=FitPath+-+Your+Personalized+Fitness+Journey)

## 🌟 Features

### Core Functionality
- **Interactive Multi-Step Quiz**: 5 thoughtfully designed questions covering fitness experience, goals, preferences, and personality
- **Smart Recommendations**: Algorithm-driven fitness plan suggestions based on user responses  
- **Automated Email Delivery**: Beautiful, personalized email templates with detailed recommendations sent via ZeptoMail
- **MongoDB Integration**: Secure data persistence with comprehensive quiz results tracking
- **Modern UI/UX**: Beautiful, accessible interface with smooth animations and responsive design

### Enhanced User Experience
- **Progress Visualization**: Dynamic progress indicators with step-by-step guidance
- **Smooth Animations**: Custom CSS animations for seamless user interactions
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Dark Mode Support**: Automatic system preference detection
- **Category Icons**: Visual indicators for different question types (💪 🧠 🎯 ⏰ ❤️)
- **Gradient Styling**: Modern purple-violet color scheme with beautiful gradients

### Technical Excellence
- **TypeScript**: Full type safety and enhanced developer experience
- **Performance Optimized**: Fast loading with smooth transitions and animations
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Security**: Environment-based configuration with proper data validation

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS v4 with custom animations
- **Database**: MongoDB Atlas with optimized indexing
- **Email**: ZeptoMail API for reliable delivery
- **UI Components**: shadcn/ui with custom FitPath styling
- **Icons**: Lucide React with custom emoji indicators
- **Fonts**: Geist Sans & Mono for modern typography

## Prerequisites

Before deploying, ensure you have:

- Node.js 18+ installed
- MongoDB database (MongoDB Atlas recommended)
- ZeptoMail account and API key
- Vercel account (for deployment)

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

\`\`\`env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/quiz-app?retryWrites=true&w=majority

# Application URL (for email links)
NEXT_PUBLIC_BASE_URL=https://your-app-domain.vercel.app

# ZeptoMail Configuration
ZEPTOMAIL_API_KEY=your_zeptomail_api_key
ZEPTOMAIL_FROM_EMAIL=noreply@yourdomain.com
\`\`\`

## Local Development

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd quiz-app
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   - Fill in your MongoDB URI, ZeptoMail credentials, and other required variables

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create a MongoDB Atlas account** at [mongodb.com/atlas](https://mongodb.com/atlas)

2. **Create a new cluster**
   - Choose the free tier for development
   - Select your preferred region

3. **Create a database user**
   - Go to Database Access
   - Add a new database user with read/write permissions

4. **Configure network access**
   - Go to Network Access
   - Add your IP address or allow access from anywhere (0.0.0.0/0) for development

5. **Get your connection string**
   - Go to Clusters → Connect → Connect your application
   - Copy the connection string and replace `<password>` with your database user password

### Local MongoDB (Alternative)

If you prefer running MongoDB locally:

1. **Install MongoDB Community Edition**
2. **Start MongoDB service**
3. **Use connection string**: `mongodb://localhost:27017/quiz-app`

## Email Service Setup (ZeptoMail)

1. **Create a ZeptoMail account** at [zeptomail.zoho.com](https://zeptomail.zoho.com)

2. **Verify your domain**
   - Add your domain and complete DNS verification
   - Or use ZeptoMail's sandbox domain for testing

3. **Generate API key**
   - Go to Settings → API Keys
   - Create a new API key with send permissions

4. **Configure sender email**
   - Use a verified email address from your domain
   - For testing, you can use the sandbox domain

## Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect it's a Next.js project

3. **Configure environment variables**
   - In your Vercel project dashboard, go to Settings → Environment Variables
   - Add all the environment variables from your `.env.local` file
   - Make sure to set `NEXT_PUBLIC_BASE_URL` to your Vercel app URL

4. **Deploy**
   - Vercel will automatically deploy your app
   - Your app will be available at `https://your-app-name.vercel.app`

### Manual Deployment

For other hosting providers:

1. **Build the application**
   \`\`\`bash
   npm run build
   \`\`\`

2. **Start the production server**
   \`\`\`bash
   npm start
   \`\`\`

3. **Configure environment variables** on your hosting platform

## Application Structure

\`\`\`
├── app/
│   ├── api/                    # API routes
│   │   ├── quiz/submit/        # Quiz submission endpoint
│   │   ├── send-email/         # Email sending endpoint
│   │   ├── results/[id]/       # Individual result retrieval
│   │   └── admin/results/      # Admin dashboard data
│   ├── admin/                  # Admin dashboard page
│   ├── results/[id]/           # Individual result viewing
│   └── page.tsx               # Main quiz page
├── components/
│   ├── quiz/                   # Quiz-related components
│   ├── admin/                  # Admin dashboard components
│   ├── results/                # Results viewing components
│   └── ui/                     # Reusable UI components
├── lib/
│   ├── mongodb.ts              # Database connection
│   ├── models/                 # Data models and types
│   └── recommendation-engine.ts # Recommendation logic
└── README.md
\`\`\`

## API Endpoints

- `POST /api/quiz/submit` - Submit quiz answers and get recommendations
- `POST /api/send-email` - Send confirmation email (internal)
- `GET /api/results/[id]` - Get individual quiz result
- `GET /api/admin/results` - Get all results with analytics (admin)

## Usage

### Taking the Quiz

1. Visit the homepage
2. Enter your name and email
3. Answer the 5 fitness-related questions
4. Receive your personalized recommendation
5. Check your email for detailed recommendations

### Admin Dashboard

- Visit `/admin` to view all submissions
- See analytics including total submissions, email success rate, and recent activity
- Search and filter results
- View individual results in detail

### Viewing Results

- Each quiz result has a unique URL: `/results/[result-id]`
- Results include user info, recommendations, and detailed answer breakdown
- Results are permanent and can be shared

## Customization

### Adding Questions

Edit `lib/models/quiz-result.ts` to modify the `quizQuestions` array:

\`\`\`typescript
export const quizQuestions: QuizQuestion[] = [
  {
    id: "q6",
    question: "Your new question here?",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    category: "your-category",
  },
  // ... existing questions
]
\`\`\`

### Modifying Recommendations

Update the recommendation logic in `lib/recommendation-engine.ts`:

\`\`\`typescript
export function generateRecommendation(answers: QuizAnswer[]): QuizResult["recommendation"] {
  // Your custom recommendation logic here
}
\`\`\`

### Styling

The app uses Tailwind CSS with custom design tokens. Modify `app/globals.css` to change colors, fonts, and other design elements.

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Verify your connection string is correct
   - Check if your IP is whitelisted in MongoDB Atlas
   - Ensure database user has proper permissions

2. **Email Not Sending**
   - Verify ZeptoMail API key is correct
   - Check if sender email is verified
   - Review ZeptoMail logs for error details

3. **Build Errors**
   - Ensure all environment variables are set
   - Check for TypeScript errors: `npm run type-check`
   - Verify all dependencies are installed

### Getting Help

- Check the browser console for client-side errors
- Review server logs for API errors
- Ensure all environment variables are properly configured

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For support, please open an issue on GitHub or contact the development team.
