# Yashita Shreya - Portfolio Website

A modern, responsive portfolio website built with vanilla HTML, CSS, and JavaScript. This portfolio showcases a professional design with smooth animations, interactive elements, and a mobile-friendly layout.

## Features

✨ **Modern Design**
- Clean and professional UI with a contemporary color palette
- Smooth animations and transitions
- Responsive grid layouts for all screen sizes
- Beautiful gradient backgrounds and shadows

⚡ **Performance**
- Lightweight vanilla JavaScript (no frameworks)
- Optimized CSS with modern features
- Fast load times suitable for production
- Mobile-first responsive design

🎯 **Interactive Elements**
- Smooth scroll navigation
- Hover effects on cards and buttons
- Form validation and submission
- Floating animations in hero section
- Progress bars for skills

📱 **Responsive**
- Desktop, tablet, and mobile optimized
- Touch-friendly interface
- Flexible grid system
- Adaptive typography

## Project Structure

```
website/
├── index.html          # Main HTML file with all sections
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

## Sections Included

1. **Navbar** - Fixed navigation with smooth scroll links
2. **Hero Section** - Introductory section with CTA buttons and floating cards
3. **About Me** - Personal introduction with education details
4. **Skills Grid** - Display of technical skills with progress indicators
5. **Contact Section** - Contact cards and contact form with validation
6. **Footer** - Quick links and social media connections

## Color Palette

- **Primary Color**: #6366f1 (Modern Indigo)
- **Secondary Color**: #0f172a (Deep Navy)
- **Accent Color**: #14b8a6 (Teal)
- **Light Background**: #f8fafc (Light Gray)
- **Card Background**: #ffffff (White)

## Browser Support

- Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment to Vercel

### Step 1: Setup GitHub Repository

```bash
# Initialize git repo
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial portfolio commit"

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/yashitashreya/portfolio.git

# Push to GitHub
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Select your portfolio repository
5. Click "Import" (default settings are fine)
6. Vercel will automatically deploy your site

Your portfolio will be live at: `https://your-project-name.vercel.app`

## Local Development

Simply open `index.html` in your web browser, or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server package)
npx http-server

# Then navigate to http://localhost:8000
```

## Customization

### Change Personal Information
Edit the text content in `index.html`:
- Update hero section title and subtitle
- Modify about section content
- Update contact information

### Modify Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #0f172a;
    --accent-color: #14b8a6;
    /* ... other colors */
}
```

### Add/Remove Skills
Add or remove skill cards in the skills grid section of `index.html`:
```html
<div class="skill-card">
    <!-- Your skill card -->
</div>
```

## Features Explained

### Smooth Scroll Navigation
All links automatically use smooth scroll behavior when navigating to sections.

### Form Validation
The contact form validates:
- All fields are required
- Email format is correct
- Shows success/error notifications

### Responsive Design
The website uses CSS Grid and Flexbox for flexible layouts that adapt to any screen size:
- Desktop: Full multi-column layouts
- Tablet: 2-column or optimized layouts
- Mobile: Single-column stacked layouts

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Proper color contrast ratios
- ARIA-friendly interactive elements

## Performance Tips

- **Images**: Images are kept minimal for fast load times
- **CSS**: Single stylesheet for faster loading
- **JavaScript**: Minimal vanilla JS without dependencies
- **Optimization**: Uses CSS transforms for smooth animations

## Future Enhancements

- Add dark mode toggle
- Implement dynamic project section
- Add blog functionality
- Add image gallery
- Implement animations on scroll
- Add service worker for offline support
- Integrate with backend API

## Credits

Built with:
- HTML5
- CSS3 (with modern features like Grid, Flexbox, Gradients)
- Vanilla JavaScript (ES6+)

## License

This portfolio is open source and free to use for personal and educational purposes.

## Contact

- **Email**: yashitashreya@gmail.com
- **GitHub**: [github.com/yashitashreya](https://github.com/yashitashreya)
- **Location**: Patna, India

---

**Last Updated**: February 2026

Feel free to customize and make this portfolio your own! 🚀
