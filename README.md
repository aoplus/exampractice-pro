# ExamPractice Pro

An AI-powered exam practice platform that helps students master their exams through intelligent question generation, beautiful LaTeX formula rendering, and comprehensive progress tracking.

![ExamPractice Pro](https://your-screenshot-url.com)

## Features

### Core Features
- **AI Question Generation** - Upload past exam papers and generate unlimited practice questions
- **LaTeX Support** - Perfect rendering of math formulas, chemical equations, and scientific notation
- **Google Drive Integration** - Import exam papers directly from your Drive
- **Online Practice** - Solve questions with instant answer validation
- **Offline Practice** - Download papers as PDFs for printing
- **Progress Tracking** - Detailed analytics on your performance

### Technical Highlights
- **Dark Mode UI** - Easy on the eyes for long study sessions
- **Mobile Responsive** - Practice on any device
- **Print-Friendly** - Optimized layouts for paper-based practice
- **Accessibility** - Keyboard navigation and screen reader support

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: GSAP + CSS Animations
- **LaTeX Rendering**: KaTeX + react-katex
- **PDF Generation**: html2canvas + jsPDF
- **Build Tool**: Vite
- **Deployment**: Cloudflare Pages

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/exampractice-pro.git
cd exampractice-pro
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deployment Guide

### Deploy to Cloudflare Pages

#### Option 1: Direct Upload (Quick)

1. Build your project:
```bash
npm run build
```

2. Go to [Cloudflare Pages Dashboard](https://dash.cloudflare.com/pages)

3. Click "Create a project" → "Upload assets"

4. Drag and drop the `dist/` folder

5. Your site will be live in seconds!

#### Option 2: GitHub Integration (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/exampractice-pro.git
git push -u origin main
```

2. **Connect to Cloudflare Pages:**
   - Go to [Cloudflare Pages Dashboard](https://dash.cloudflare.com/pages)
   - Click "Create a project" → "Connect to Git"
   - Select your GitHub repository
   - Configure build settings:
     - **Build command:** `npm run build`
     - **Build output directory:** `dist`
   - Click "Save and Deploy"

3. **Automatic Deployments:**
   - Every push to `main` branch will trigger a new deployment
   - Preview deployments for pull requests

### Environment Variables

Create a `.env` file for local development:

```env
# Google OAuth (for Drive integration)
VITE_GOOGLE_CLIENT_ID=your_google_client_id

# AI API Keys (for question generation)
VITE_GEMINI_API_KEY=your_gemini_api_key
# OR
VITE_OPENAI_API_KEY=your_openai_api_key
```

**Note:** For Cloudflare Pages, add these in your project settings under "Environment variables".

## Project Structure

```
exampractice-pro/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   └── ui/            # shadcn/ui components
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript type definitions
│   ├── App.tsx            # Main application component
│   ├── App.css            # App-specific styles
│   ├── index.css          # Global styles
│   └── main.tsx           # Entry point
├── dist/                  # Build output
├── index.html             # HTML template
├── tailwind.config.js     # Tailwind configuration
├── vite.config.ts         # Vite configuration
└── package.json           # Dependencies
```

## Key Components

### PracticeInterface
The main practice component that:
- Displays questions with LaTeX rendering
- Handles answer input and validation
- Provides PDF download functionality
- Tracks progress

### GeneratePaperDialog
AI-powered paper generation:
- Subject selection
- Topic specification
- Difficulty levels
- Question count configuration

### DriveConnectDialog
Google Drive integration:
- OAuth authentication
- File browsing
- Auto-sync capabilities

## LaTeX Examples

The platform supports all standard LaTeX math notation:

```latex
% Calculus
\int_0^1 x^2 dx = \frac{1}{3}

% Algebra
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}

% Chemistry
C_6H_{12}O_6 + 6O_2 \rightarrow 6CO_2 + 6H_2O

% Matrices
\begin{pmatrix} a & b \\ c & d \end{pmatrix}
```

## Customization

### Adding New Subjects

Edit the subject list in `GeneratePaperDialog`:

```tsx
const subjects = [
  { value: 'mathematics', label: 'Mathematics', icon: Calculator },
  { value: 'physics', label: 'Physics', icon: Atom },
  { value: 'chemistry', label: 'Chemistry', icon: FlaskConical },
  // Add your subject here
];
```

### Theming

Colors are defined in `tailwind.config.js`:

```js
colors: {
  purple: {
    DEFAULT: '#6941C6',
    // ... shades
  },
  teal: {
    DEFAULT: '#14B8A6',
    // ... shades
  },
}
```

### Animation Timing

Adjust animation speeds in `src/index.css`:

```css
:root {
  --animation-fast: 0.2s;
  --animation-normal: 0.3s;
  --animation-slow: 0.5s;
}
```

## API Integration

### Google Drive API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google Drive API
4. Create OAuth 2.0 credentials
5. Add `http://localhost:5173` to authorized origins
6. Copy Client ID to your `.env` file

### AI Question Generation

The app supports multiple AI providers:

**Google Gemini:**
```typescript
const generateWithGemini = async (prompt: string) => {
  const response = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_GEMINI_API_KEY}`
      },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    }
  );
  return response.json();
};
```

**OpenAI GPT:**
```typescript
const generateWithGPT = async (prompt: string) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  return response.json();
};
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Tips

1. **Lazy Loading**: Use dynamic imports for heavy components
2. **Image Optimization**: Compress images before adding to `public/`
3. **Code Splitting**: Vite handles this automatically
4. **Caching**: Cloudflare Pages provides automatic caching

## Troubleshooting

### Common Issues

**Build fails with TypeScript errors:**
```bash
# Check for type errors
npx tsc --noEmit

# Fix linting issues
npm run lint
```

**LaTeX not rendering:**
- Ensure KaTeX CSS is imported: `import 'katex/dist/katex.min.css'`
- Check for syntax errors in LaTeX strings

**PDF download not working:**
- Make sure `html2canvas` and `jspdf` are installed
- Check browser console for CORS errors

**Google Drive connection fails:**
- Verify OAuth credentials are correct
- Check authorized redirect URIs
- Ensure Drive API is enabled

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

MIT License - feel free to use for personal or commercial projects.

## Support

For questions or issues:
- Open a GitHub issue
- Email: support@exampractice.pro
- Discord: [Join our community](https://discord.gg/exampractice)

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Collaborative study rooms
- [ ] AI tutor chatbot
- [ ] Video explanations
- [ ] Flashcard mode
- [ ] Spaced repetition

---

Built with ❤️ for students worldwide.
