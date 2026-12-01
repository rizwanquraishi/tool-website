# All Tools - Multi-Tools Website

A responsive Multi-Tools Website developed using core HTML, JavaScript, and Bootstrap. The website contains 100+ tools organized into categories such as image tools, SEO tools, text utilities, calculators, and more.

## Features

- **Home Page**: Grid-based layout showcasing all tools with search functionality and category filtering
- **Multiple Tool Categories**: Image tools, SEO tools, text tools, developer tools, calculators, unit converters, and more
- **Individual Tool Pages**: Each tool in its own file with clean, focused functionality
- **Responsive Design**: Mobile-first design that works across desktop, tablet, and mobile devices
- **No External Dependencies**: Built using vanilla JavaScript without external libraries (except Bootstrap for UI)
- **Ad-Ready**: Strategic placement of advertising sections

## Project Structure

```
├── index.html          # Main home page
├── header.html         # Common header component
├── footer.html         # Common footer component
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   ├── common.js       # Common JavaScript functions
│   ├── main.js         # Home page JavaScript
│   ├── tool-page.js    # Common tool page JavaScript
│   └── tools-data.js   # Data for all tools
└── tools/              # Individual tool pages
    ├── image/          # Image manipulation tools
    ├── seo/            # SEO tools
    ├── text/           # Text processing tools
    ├── developer/      # Developer tools
    ├── calculator/     # Calculator tools
    ├── converter/      # Unit converters
    └── miscellaneous/  # Miscellaneous tools
```

## Current Tool List

This website features 100+ tools including:

### Image Tools
- Image to PNG Converter
- Image to JPG Converter
- Image Resizer
- Image Compressor
- Image Cropper
- GIF Maker
- QR Code Generator
- Image to PDF Converter

### SEO Tools
- Meta Tag Generator
- Keyword Density Checker
- Sitemap Generator
- Robots.txt Generator

### Text Tools
- Word Counter
- Character Counter
- Case Converter

### Developer Tools
- JSON Formatter
- HTML to Markdown Converter
- CSS Minifier

### Calculators
- BMI Calculator
- Percentage Calculator
- Age Calculator

### Unit Converters
- Length Converter
- Weight Converter 
- Temperature Converter

## Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. Browse and use the available tools

## Development

To add new tools:

1. Create a new HTML file in the appropriate category folder under `/tools`
2. Use the template structure from existing tools
3. Add the tool data to `js/tools-data.js`
4. Implement the tool-specific JavaScript functionality

## SEO Optimization

All pages have been optimized with:
- Semantic HTML structure
- Proper meta tags
- Descriptive titles and descriptions
- Mobile responsiveness (Google ranking factor)

## Monetization

Ad spaces have been included in:
- Home page sidebar
- Tool page sidebar
- Footer section

These spaces are ready for Google AdSense or other advertising network code.

## License

This project is available for personal and commercial use.

## Author

Created by [Your Name] 