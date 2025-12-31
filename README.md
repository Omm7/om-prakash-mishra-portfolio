# Portfolio - GitHub Theme

A modern, responsive portfolio website with a GitHub-inspired design theme, built with React.

## Features

- 🎨 **GitHub-Inspired UI** - Dark/light theme toggle with GitHub-like components
- 🌦️ **Live Weather Widget** - Samsung One UI style weather display with geolocation
- 💼 **Project Showcase** - Interactive project cards with flip animations
- 🎓 **Skills Display** - Animated skill icons with floating effects
- 💬 **Testimonials** - Infinite scroll carousel
- 📧 **Contact Form** - Integrated with Formspree
- 🖥️ **Interactive Terminal** - macOS-style terminal in hero section
- 📱 **Fully Responsive** - Mobile-optimized design

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS + Custom CSS
- **Icons**: Font Awesome, Devicons
- **APIs**: OpenWeather API, Nominatim (geolocation)
- **Form Handling**: Formspree

## Project Structure

```
portfolio_github_theme-main/
├── public/
│   ├── assets/              # Images and static files
│   │   ├── atm.jpg
│   │   ├── biswa.jpg
│   │   ├── biswajit.jpg
│   │   ├── dattatraya.jpg
│   │   ├── movie trailer.png
│   │   ├── om mishra.jpg
│   │   ├── omm rout.jpg
│   │   ├── op-logo.jpg
│   │   ├── spotify clone.png
│   │   └── subham1.jpg
│   └── index.html           # HTML entry point
├── src/
│   ├── components/          # React components
│   │   ├── ContactForm.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── TestimonialSection.jsx
│   │   └── WeatherWidget.jsx
│   ├── data/
│   │   └── portfolioData.js # Static data (projects, skills, testimonials)
│   ├── utils/
│   │   └── helpers.js       # Utility functions
│   ├── App.jsx              # Main App component
│   ├── index.js             # React entry point
│   └── styles.css           # Global styles
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

   The app will open at [http://localhost:3000](http://localhost:3000)

3. **Build for production**
   ```bash
   npm run build
   ```

## Configuration

### Weather API

The weather widget uses OpenWeather API. The API key is currently embedded in the code. For production use:

1. Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Create a `.env` file in the root directory:
   ```
   REACT_APP_WEATHER_API_KEY=your_api_key_here
   ```
3. Update `WeatherWidget.jsx` to use the environment variable

### Contact Form

The contact form uses Formspree. To use your own:

1. Sign up at [Formspree](https://formspree.io/)
2. Create a new form
3. Update the form endpoint in `ContactForm.jsx`

### Customization

#### Personal Information

Update the following in `src/App.jsx`:
- Name, title, and description in the hero section
- Social media links
- Contact information

#### Projects

Edit `src/data/portfolioData.js` to add/modify:
- Projects list
- Skills
- Testimonials

#### Styling

- **Theme colors**: Update CSS variables in `src/styles.css`
- **Animations**: Modify keyframes in `src/styles.css`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Omm Prakash Roul**
- Email: roulommprakash5@gmail.com
- GitHub: [@Omm7](https://github.com/Omm7)
- LinkedIn: [omm-prakash-roul-042a33281](https://linkedin.com/in/omm-prakash-roul-042a33281)

---

Built with ❤️ using React and Tailwind CSS
