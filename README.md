# My App - Production Ready React Setup

A modern, production-ready React application built with **Vite**, **Tailwind CSS**, and **shadcn/ui**.

## 🚀 Tech Stack

- **React 19** - UI library
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Lucide Icons** - Beautiful icon library

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   └── ui/          # shadcn/ui components
├── pages/           # Page components
├── services/        # API and external services
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
├── constants/       # App constants and config
├── context/         # React context
├── types/           # TypeScript types
├── App.jsx          # Root component
└── index.css        # Global styles
```

## 🛠️ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file based on `.env.example`:
```bash
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=My App
VITE_APP_ENV=development
```

### 3. Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Add shadcn Components
```bash
npx shadcn@latest add [component-name]
```

Available components: `button`, `card`, `input`, `dialog`, `dropdown-menu`, etc.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Check TypeScript types

## 🎨 Customization

### Tailwind Configuration
Edit `tailwind.config.js` to customize colors, fonts, and spacing.

### Component Styling
Components use CSS variables defined in `src/index.css`. Modify the color scheme there.

### API Configuration
Update API endpoints in `src/constants/config.js` and `src/services/api.js`.

## 🚀 Production Build

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
Connect your GitHub repo to Netlify for automatic deployments.

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## 📝 License

MIT License - feel free to use this project as a starter template.

---

Happy coding! 🎉
