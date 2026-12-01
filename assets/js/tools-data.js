/**
 * Data for all tools
 */

const toolsData = [
    // Image Tools
    {
        id: "image-to-png",
        name: "Image to PNG Converter",
        description: "Convert your images to PNG format with this easy-to-use tool.",
        url: "tools/image-tools/image-to-png.html",
        category: "image-tools",
        icon: "fas fa-image",
        tags: ["image", "conversion", "png", "format"]
    },
    {
        id: "image-to-jpg",
        name: "Image to JPG Converter",
        description: "Convert images to JPG format online. Upload any image and convert it to JPG instantly.",
        url: "tools/image-tools/image-to-jpg.html",
        category: "image-tools",
        icon: "fas fa-file-image",
        keywords: ["image", "convert", "jpg", "jpeg", "format", "converter"]
    },
    {
        id: "image-resizer",
        name: "Image Resizer",
        description: "Resize multiple images by specifying exact dimensions or percentage scaling.",
        url: "/tools/image-tools/image-resizer.html",
        category: "image-tools",
        icon: "fas fa-expand-arrows-alt",
        keywords: ["image", "resize", "resizer", "scale", "dimension", "batch"]
    },
    {
        id: "image-optimizer",
        name: "Image Optimizer",
        description: "Optimize images for faster loading and improved web performance.",
        url: "tools/image-tools/image-optimizer.html",
        category: "image-tools",
        icon: "fas fa-compress",
        keywords: ["image", "optimize", "performance", "loading", "speed"]
    },
    {
        id: "image-compressor",
        name: "Image Compressor",
        description: "Compress and reduce image file sizes while maintaining acceptable quality.",
        url: "tools/image-tools/image-compressor.html",
        category: "image-tools",
        icon: "fas fa-compress-arrows-alt",
        keywords: ["image", "compress", "compression", "optimize", "reduce", "size"]
    },
    {
        id: "image-cropper",
        name: "Image Cropper",
        description: "Crop images online with precision. Select area, adjust dimensions, and save the cropped image.",
        url: "tools/image-tools/image-cropper.html",
        category: "image-tools",
        icon: "fas fa-crop-alt",
        keywords: ["image", "crop", "cropper", "trim", "adjust", "edit", "resize"]
    },
    {
        id: "image-to-base64",
        name: "Image to Base64 Converter",
        description: "Convert images to Base64 encoded strings for use in CSS, HTML or directly in your code.",
        url: "tools/image-tools/image-to-base64.html",
        category: "image-tools",
        icon: "fas fa-code",
        keywords: ["image", "base64", "encoding", "string", "data url", "inline", "css"]
    },
    {
        id: "webp-to-png",
        name: "WebP to PNG Converter",
        description: "Convert WebP images to PNG format online. Preserve image quality and transparency when converting from WebP to PNG.",
        url: "tools/image-tools/webp-to-png.html",
        category: "image-tools",
        icon: "fas fa-exchange-alt",
        keywords: ["webp", "png", "converter", "image", "conversion", "format", "transparency"]
    },
    {
        id: "gif-maker",
        name: "GIF Maker",
        description: "Create animated GIFs from multiple images. Adjust speed, quality, and size to make perfect animations for your website or social media.",
        url: "tools/image-tools/gif-maker.html",
        category: "image-tools",
        icon: "fas fa-film",
        keywords: ["gif", "animation", "create", "images", "animated", "maker", "sequence"]
    },
    {
        id: "qr-code-generator",
        name: "QR Code Generator",
        description: "Generate QR codes for URLs, text, contact info, and more.",
        url: "tools/image-tools/qr-code-generator.html",
        category: "image-tools",
        icon: "fas fa-qrcode",
        tags: ["qr code", "generate", "url", "scanner"]
    },
    {
        id: "screenshot-to-pdf",
        name: "Screenshot to PDF Converter",
        description: "Convert screenshots or images to PDF documents.",
        url: "tools/image-tools/screenshot-to-pdf.html",
        category: "image-tools",
        icon: "fas fa-file-pdf",
        tags: ["screenshot", "pdf", "conversion", "document"]
    },

    // SEO Tools
    {
        id: "meta-tag-generator",
        name: "Meta Tag Generator",
        description: "Generate optimized meta tags for your website.",
        url: "tools/seo-tools/meta-tag-generator.html",
        category: "seo-tools",
        icon: "fas fa-tags",
        tags: ["meta tags", "seo", "website", "html"]
    },
    {
        id: "keyword-density-checker",
        name: "Keyword Density Checker",
        description: "Check the density of keywords in your content.",
        url: "tools/seo-tools/keyword-density-checker.html",
        category: "seo-tools",
        icon: "fas fa-percentage",
        tags: ["keyword", "density", "seo", "content"]
    },
    {
        id: "sitemap-generator",
        name: "Sitemap Generator",
        description: "Generate XML sitemaps for your website to help search engines discover and index your pages more efficiently.",
        url: "tools/seo-tools/sitemap-generator.html",
        category: "seo-tools",
        icon: "fas fa-sitemap",
        tags: ["sitemap", "xml", "seo", "website", "crawler", "search engine"]
    },
    {
        id: "image-to-pdf",
        name: "Image to PDF Converter",
        description: "Convert images to PDF documents. Combine multiple images into a single PDF file.",
        url: "tools/pdf-tools/image-to-pdf.html",
        category: "pdf-tools",
        icon: "fas fa-file-pdf",
        tags: ["image", "pdf", "conversion", "document"]
    },
    {
        id: "google-index-checker",
        name: "Google Index Checker",
        description: "Check if your URLs are indexed by Google. Quickly verify if Google has discovered and included your web pages in their search results.",
        url: "tools/seo-tools/google-index-checker.html",
        category: "seo-tools",
        icon: "fab fa-google",
        tags: ["google", "index", "seo", "search", "indexing", "crawler"]
    },
    {
        id: "pdf-to-image",
        name: "PDF to Image Converter",
        description: "Convert PDF pages to JPG or PNG images.",
        url: "tools/pdf-tools/pdf-to-image.html",
        category: "pdf-tools",
        icon: "fas fa-file-image",
        tags: ["pdf", "image", "conversion", "jpg", "png"]
    },
    {
        id: "excel-to-pdf",
        name: "Excel to PDF Converter",
        description: "Convert Excel spreadsheets to PDF documents.",
        url: "tools/pdf-tools/excel-to-pdf.html",
        category: "pdf-tools",
        icon: "fas fa-file-excel",
        tags: ["excel", "pdf", "conversion", "spreadsheet"]
    },
    {
        id: "pdf-to-excel",
        name: "PDF to Excel Converter",
        description: "Convert PDF tables to Excel spreadsheets.",
        url: "tools/pdf-tools/pdf-to-excel.html",
        category: "pdf-tools",
        icon: "fas fa-table",
        tags: ["pdf", "excel", "conversion", "table"]
    },
    {
        id: "powerpoint-to-pdf",
        name: "PowerPoint to PDF Converter",
        description: "Convert PowerPoint presentations to PDF documents.",
        url: "tools/pdf-tools/powerpoint-to-pdf.html",
        category: "pdf-tools",
        icon: "fas fa-file-powerpoint",
        tags: ["powerpoint", "pdf", "conversion", "presentation"]
    },
    {
        id: "pdf-to-powerpoint",
        name: "PDF to PowerPoint Converter",
        description: "Convert PDF documents to PowerPoint presentations.",
        url: "tools/pdf-tools/pdf-to-powerpoint.html",
        category: "pdf-tools",
        icon: "fas fa-file-powerpoint",
        tags: ["pdf", "powerpoint", "conversion", "presentation"]
    },

    // Text Tools
    {
        id: "word-counter",
        name: "Word Counter",
        description: "Count words, characters, and paragraphs in your text.",
        url: "tools/text-tools/word-counter.html",
        category: "text-tools",
        icon: "fas fa-calculator",
        tags: ["text", "word count", "character count", "writing"]
    },
    {
        id: "character-counter",
        name: "Character Counter",
        description: "Count characters, words, sentences, and paragraphs in your text. Get detailed text statistics including character count with and without spaces, reading time, and more.",
        url: "tools/text-tools/character-counter.html",
        category: "text-tools",
        icon: "fas fa-text-height",
        tags: ["text", "character count", "word count", "statistics", "reading time"]
    },
    {
        id: "case-converter",
        name: "Case Converter",
        description: "Convert text between different cases (uppercase, lowercase, title case, etc.).",
        url: "tools/text-tools/case-converter.html",
        category: "text-tools",
        icon: "fas fa-font",
        tags: ["text", "case", "uppercase", "lowercase", "title case"]
    },
    {
        id: "text-translator",
        name: "Text Translator",
        description: "Translate text between multiple languages with this free online translation tool. Support for over 40 languages with automatic language detection.",
        url: "tools/text-tools/text-translator.html",
        category: "text-tools",
        icon: "fas fa-language",
        tags: ["translation", "translator", "language", "multilingual", "text"]
    },
    {
        id: "grammar-checker",
        name: "Grammar Checker",
        description: "Check grammar, spelling, punctuation, and style errors in your text. This free online grammar checker helps you improve your writing by identifying and correcting common writing mistakes.",
        url: "tools/text-tools/grammar-checker.html",
        category: "text-tools",
        icon: "fas fa-spell-check",
        tags: ["grammar", "spelling", "punctuation", "writing", "proofread", "text"]
    },
    {
        id: "text-to-speech",
        name: "Text to Speech Converter",
        description: "Convert text to natural-sounding speech.",
        url: "tools/text-tools/text-to-speech.html",
        category: "text-tools",
        icon: "fas fa-volume-up",
        tags: ["text", "speech", "audio", "voice"]
    },
    {
        id: "speech-to-text",
        name: "Speech to Text Converter",
        description: "Convert spoken words to written text.",
        url: "tools/text-tools/speech-to-text.html",
        category: "text-tools",
        icon: "fas fa-microphone",
        tags: ["speech", "text", "voice", "dictation"]
    },
    {
        id: "pdf-to-text",
        name: "PDF to Text Converter",
        description: "Extract text content from PDF documents and convert to plain text format easily.",
        url: "tools/pdf-tools/pdf-to-text.html",
        category: "pdf-tools",
        icon: "fas fa-file-alt",
        tags: ["pdf", "text", "extraction", "converter", "document"]
    },
    {
        id: "text-to-pdf",
        name: "Text to PDF Converter",
        description: "Convert plain text to PDF documents.",
        url: "tools/pdf-tools/text-to-pdf.html",
        category: "pdf-tools",
        icon: "fas fa-file-pdf",
        tags: ["text", "pdf", "convert", "document"]
    },
    {
        id: "text-generator",
        name: "Text Generator",
        description: "Generate placeholder text for design mockups.",
        url: "tools/text-tools/text-generator.html",
        category: "text-tools",
        icon: "fas fa-paragraph",
        tags: ["lorem ipsum", "placeholder", "text", "generate"]
    },

    // More Text Tools (PDF/HTML)
    {
        id: "pdf-to-html",
        name: "PDF to HTML Converter",
        description: "Convert PDF documents to HTML format.",
        url: "tools/pdf-tools/pdf-to-html.html",
        category: "pdf-tools",
        icon: "fab fa-html5",
        tags: ["pdf", "html", "conversion", "document"]
    },
    {
        id: "html-to-pdf",
        name: "HTML to PDF Converter",
        description: "Convert HTML webpages to PDF documents.",
        url: "tools/pdf-tools/html-to-pdf.html",
        category: "pdf-tools",
        icon: "fas fa-file-pdf",
        tags: ["html", "pdf", "conversion", "webpage"]
    },
    {
        id: "epub-to-pdf",
        name: "EPUB to PDF Converter",
        description: "Convert EPUB e-books to PDF documents.",
        url: "tools/pdf-tools/epub-to-pdf.html",
        category: "pdf-tools",
        icon: "fas fa-book",
        tags: ["epub", "pdf", "ebook", "conversion"]
    },
    {
        id: "pdf-to-epub",
        name: "PDF to EPUB Converter",
        description: "Convert PDF documents to EPUB e-book format.",
        url: "tools/pdf-tools/pdf-to-epub.html",
        category: "pdf-tools",
        icon: "fas fa-book-reader",
        tags: ["pdf", "epub", "ebook", "conversion"]
    },
    {
        id: "json-formatter",
        name: "JSON Formatter",
        description: "Format and validate JSON data.",
        url: "tools/text-tools/json-formatter.html",
        category: "text-tools",
        icon: "fas fa-code",
        tags: ["json", "format", "validate", "code"]
    },
    {
        id: "html-to-markdown",
        name: "HTML to Markdown Converter",
        description: "Convert HTML code to Markdown format.",
        url: "tools/text-tools/html-to-markdown.html",
        category: "text-tools",
        icon: "fab fa-markdown",
        tags: ["html", "markdown", "conversion", "text"]
    },
    {
        id: "css-minifier",
        name: "CSS Minifier",
        description: "Minify CSS code to reduce file size.",
        url: "tools/text-tools/css-minifier.html",
        category: "text-tools",
        icon: "fab fa-css3",
        tags: ["css", "minify", "optimize", "code"]
    },
    {
        id: "js-minifier",
        name: "JavaScript Minifier",
        description: "Minify JavaScript code to reduce file size.",
        url: "tools/text-tools/js-minifier.html",
        category: "text-tools",
        icon: "fab fa-js",
        tags: ["javascript", "minify", "optimize", "code"]
    },
    {
        id: "sql-formatter",
        name: "SQL Formatter",
        description: "Format SQL queries for better readability.",
        url: "tools/text-tools/sql-formatter.html",
        category: "text-tools",
        icon: "fas fa-database",
        tags: ["sql", "format", "query", "database"]
    },
    {
        id: "htaccess-generator",
        name: "HTACCESS Redirect Generator",
        description: "Generate HTACCESS redirect rules for your website.",
        url: "tools/text-tools/htaccess-generator.html",
        category: "text-tools",
        icon: "fas fa-recycle",
        tags: ["htaccess", "redirect", "apache", "url"]
    },
    
    // Calculators
    {
        id: "percentage-calculator",
        name: "Percentage Calculator",
        description: "Calculate percentages, increases, decreases, and more.",
        url: "tools/calculators/percentage-calculator.html",
        category: "calculators",
        icon: "fas fa-percent",
        tags: ["percentage", "calculate", "math", "increase"]
    },
    {
        id: "age-calculator",
        name: "Age Calculator",
        description: "Calculate age based on birth date or between two dates.",
        url: "tools/calculators/age-calculator.html",
        category: "calculators",
        icon: "fas fa-birthday-cake",
        tags: ["age", "birth date", "years", "calculator"]
    },
    {
        id: "bmi-calculator",
        name: "BMI Calculator",
        description: "Calculate your Body Mass Index and weight category.",
        url: "tools/calculators/bmi-calculator.html",
        category: "calculators",
        icon: "fas fa-weight",
        tags: ["bmi", "health", "weight", "height"]
    },
    {
        id: "loan-calculator",
        name: "Loan EMI Calculator",
        description: "Calculate loan EMI, interest, and total payment amount.",
        url: "tools/calculators/loan-calculator.html",
        category: "calculators",
        icon: "fas fa-money-bill-wave",
        tags: ["loan", "emi", "interest", "finance"]
    },
    {
        id: "scientific-calculator",
        name: "Scientific Calculator",
        description: "Perform advanced mathematical calculations.",
        url: "tools/calculators/scientific-calculator.html",
        category: "calculators",
        icon: "fas fa-calculator",
        tags: ["scientific", "math", "trigonometry", "logarithm"]
    },
    {
        id: "discount-calculator",
        name: "Discount Calculator",
        description: "Calculate discounted prices and savings amount.",
        url: "tools/calculators/discount-calculator.html",
        category: "calculators",
        icon: "fas fa-tags",
        tags: ["discount", "sale", "price", "savings"]
    },
    {
        id: "currency-converter",
        name: "Currency Converter",
        description: "Convert between different currencies with live rates.",
        url: "tools/calculators/currency-converter.html",
        category: "calculators",
        icon: "fas fa-exchange-alt",
        tags: ["currency", "exchange", "money", "conversion"]
    },
    {
        id: "time-zone-converter",
        name: "Time Zone Converter",
        description: "Convert time between different time zones.",
        url: "tools/calculators/time-zone-converter.html",
        category: "calculators",
        icon: "fas fa-clock",
        tags: ["time", "zone", "conversion", "world"]
    },
    {
        id: "binary-converter",
        name: "Binary to Decimal Converter",
        description: "Convert between binary, decimal, hexadecimal, and octal.",
        url: "tools/calculators/binary-converter.html",
        category: "calculators",
        icon: "fas fa-digital-tachograph",
        tags: ["binary", "decimal", "hex", "conversion"]
    },
    {
        id: "tip-calculator",
        name: "Tip Calculator",
        description: "Calculate tip amount and split bill among people.",
        url: "tools/calculators/tip-calculator.html",
        category: "calculators",
        icon: "fas fa-utensils",
        tags: ["tip", "bill", "restaurant", "service"]
    },
    {
        id: "volume-converter",
        name: "Volume Converter",
        description: "Convert between different volume units including liters, milliliters, cubic meters, gallons, quarts, pints, fluid ounces, and more.",
        url: "tools/calculators/volume-converter.html",
        category: "calculators",
        icon: "fas fa-flask",
        tags: ["volume", "converter", "calculator", "liters", "gallons", "measurement", "unit conversion", "cubic", "fluid"]
    },

    // Unit Converters
    {
        id: "length-converter",
        name: "Length Converter",
        description: "Convert between different units of length (meters, feet, inches, etc.).",
        url: "tools/unit-converters/length-converter.html",
        category: "unit-converters",
        icon: "fas fa-ruler",
        tags: ["length", "distance", "meter", "feet", "inches"]
    },
    {
        id: "weight-converter",
        name: "Weight Converter",
        description: "Convert between different units of weight (kg, lb, oz, etc.).",
        url: "tools/unit-converters/weight-converter.html",
        category: "unit-converters",
        icon: "fas fa-weight-hanging",
        tags: ["weight", "mass", "kg", "pound", "ounce"]
    },
    {
        id: "speed-converter",
        name: "Speed Converter",
        description: "Convert between different units of speed (mph, km/h, m/s, etc.).",
        url: "tools/unit-converters/speed-converter.html",
        category: "unit-converters",
        icon: "fas fa-tachometer-alt",
        tags: ["speed", "velocity", "mph", "kmh"]
    },
    {
        id: "temperature-converter",
        name: "Temperature Converter",
        description: "Convert between Celsius, Fahrenheit, and Kelvin.",
        url: "tools/unit-converters/temperature-converter.html",
        category: "unit-converters",
        icon: "fas fa-thermometer-half",
        tags: ["temperature", "celsius", "fahrenheit", "kelvin"]
    },
    {
        id: "volume-converter",
        name: "Volume Converter",
        description: "Convert between different units of volume (liters, gallons, etc.).",
        url: "tools/unit-converters/volume-converter.html",
        category: "unit-converters",
        icon: "fas fa-flask",
        tags: ["volume", "liter", "gallon", "fluid"]
    },
    {
        id: "data-storage-converter",
        name: "Data Storage Converter",
        description: "Convert between different units of digital storage with our free online converter. Easily switch between bytes, kilobytes, megabytes, gigabytes, terabytes, and more.",
        url: "tools/converters/data-storage-converter.html",
        category: "converters",
        icon: "fas fa-database",
        keywords: ["data", "storage", "byte", "kilobyte", "megabyte", "gigabyte", "terabyte", "bit", "binary", "decimal"]
    },
    {
        id: "energy-converter",
        name: "Energy Converter",
        description: "Convert between different units of energy (joules, calories, etc.).",
        url: "tools/unit-converters/energy-converter.html",
        category: "unit-converters",
        icon: "fas fa-bolt",
        tags: ["energy", "joule", "calorie", "power"]
    },
    {
        id: "pressure-converter",
        name: "Pressure Converter",
        description: "Convert between different units of pressure (Pa, bar, PSI, etc.).",
        url: "tools/unit-converters/pressure-converter.html",
        category: "unit-converters",
        icon: "fas fa-compress-arrows-alt",
        tags: ["pressure", "pascal", "psi", "bar"]
    },
    {
        id: "fuel-converter",
        name: "Fuel Efficiency Converter",
        description: "Convert between different units of fuel efficiency (mpg, km/l, etc.).",
        url: "tools/unit-converters/fuel-converter.html",
        category: "unit-converters",
        icon: "fas fa-gas-pump",
        tags: ["fuel", "efficiency", "mpg", "consumption"]
    },
    {
        id: "angle-converter",
        name: "Angle Converter",
        description: "Convert between degrees, radians, and gradians.",
        url: "tools/unit-converters/angle-converter.html",
        category: "unit-converters",
        icon: "fas fa-circle-notch",
        tags: ["angle", "degree", "radian", "gradian"]
    },

    // Security Tools
    {
        id: "md5-generator",
        name: "MD5 Hash Generator",
        description: "Generate MD5 hashes for text or files.",
        url: "tools/security-tools/md5-generator.html",
        category: "security-tools",
        icon: "fas fa-key",
        tags: ["md5", "hash", "encryption", "security"]
    },
    {
        id: "sha256-generator",
        name: "SHA256 Hash Generator",
        description: "Generate SHA256 hashes for text or files.",
        url: "tools/security-tools/sha256-generator.html",
        category: "security-tools",
        icon: "fas fa-shield-alt",
        tags: ["sha256", "hash", "encryption", "security"]
    },
    {
        id: "password-generator",
        name: "Password Generator",
        description: "Generate strong, secure passwords.",
        url: "tools/security-tools/password-generator.html",
        category: "security-tools",
        icon: "fas fa-lock",
        tags: ["password", "security", "random", "strong"]
    },
    {
        id: "string-generator",
        name: "Random String Generator",
        description: "Generate random strings with custom specifications.",
        url: "tools/security-tools/string-generator.html",
        category: "security-tools",
        icon: "fas fa-random",
        tags: ["random", "string", "generator", "characters"]
    },
    {
        id: "url-shortener",
        name: "URL Shortener",
        description: "Shorten long URLs for easier sharing.",
        url: "tools/security-tools/url-shortener.html",
        category: "security-tools",
        icon: "fas fa-link",
        tags: ["url", "short", "link", "shorten"]
    },
    {
        id: "ip-geolocation",
        name: "IP Geolocation Finder",
        description: "Find geographical location from an IP address.",
        url: "tools/security-tools/ip-geolocation.html",
        category: "security-tools",
        icon: "fas fa-globe",
        tags: ["ip", "geolocation", "location", "address"]
    },
    {
        id: "ssl-checker",
        name: "SSL Certificate Checker",
        description: "Check SSL certificate validity and details.",
        url: "tools/security-tools/ssl-checker.html",
        category: "security-tools",
        icon: "fas fa-certificate",
        tags: ["ssl", "certificate", "https", "security"]
    },
    {
        id: "whois-lookup",
        name: "Whois Lookup",
        description: "Look up domain registration details.",
        url: "tools/security-tools/whois-lookup.html",
        category: "security-tools",
        icon: "fas fa-search",
        tags: ["whois", "domain", "registration", "dns"]
    },
    {
        id: "http-headers",
        name: "HTTP Headers Checker",
        description: "Check HTTP headers for a given URL.",
        url: "tools/security-tools/http-headers.html",
        category: "security-tools",
        icon: "fas fa-code",
        tags: ["http", "headers", "security", "website"]
    },
    {
        id: "privacy-policy",
        name: "Privacy Policy Generator",
        description: "Generate a privacy policy for your website or app.",
        url: "tools/security-tools/privacy-policy.html",
        category: "security-tools",
        icon: "fas fa-file-contract",
        tags: ["privacy", "policy", "gdpr", "legal"]
    },

    // Social Media Tools
    {
        id: "youtube-thumbnail",
        name: "YouTube Thumbnail Downloader",
        description: "Download YouTube video thumbnails in high resolution.",
        url: "tools/social-media-tools/youtube-thumbnail.html",
        category: "social-media-tools",
        icon: "fab fa-youtube",
        tags: ["youtube", "thumbnail", "download", "video"]
    },
    {
        id: "instagram-downloader",
        name: "Instagram Photo Downloader",
        description: "Download photos from Instagram posts.",
        url: "tools/social-media-tools/instagram-downloader.html",
        category: "social-media-tools",
        icon: "fab fa-instagram",
        tags: ["instagram", "photo", "download", "image"]
    },
    {
        id: "twitter-downloader",
        name: "Twitter Video Downloader",
        description: "Download videos from Twitter tweets.",
        url: "tools/social-media-tools/twitter-downloader.html",
        category: "social-media-tools",
        icon: "fab fa-twitter",
        tags: ["twitter", "video", "download", "tweet"]
    },
    {
        id: "facebook-downloader",
        name: "Facebook Video Downloader",
        description: "Download videos from Facebook posts.",
        url: "tools/social-media-tools/facebook-downloader.html",
        category: "social-media-tools",
        icon: "fab fa-facebook",
        tags: ["facebook", "video", "download", "post"]
    },
    {
        id: "tiktok-downloader",
        name: "TikTok Video Downloader",
        description: "Download videos from TikTok without watermark.",
        url: "tools/social-media-tools/tiktok-downloader.html",
        category: "social-media-tools",
        icon: "fab fa-tiktok",
        tags: ["tiktok", "video", "download", "watermark"]
    },
    {
        id: "youtube-tags",
        name: "YouTube Tags Extractor",
        description: "Extract tags from YouTube videos for SEO.",
        url: "tools/social-media-tools/youtube-tags.html",
        category: "social-media-tools",
        icon: "fas fa-tags",
        tags: ["youtube", "tags", "extract", "seo"]
    },
    {
        id: "hashtag-generator",
        name: "Hashtag Generator",
        description: "Generate relevant hashtags for social media posts.",
        url: "tools/social-media-tools/hashtag-generator.html",
        category: "social-media-tools",
        icon: "fas fa-hashtag",
        tags: ["hashtag", "social media", "instagram", "twitter"]
    },
    {
        id: "social-post",
        name: "Social Media Post Generator",
        description: "Generate optimized posts for different social platforms.",
        url: "tools/social-media-tools/social-post.html",
        category: "social-media-tools",
        icon: "fas fa-comment-alt",
        tags: ["social media", "post", "content", "generator"]
    },
    {
        id: "emoji-keyboard",
        name: "Emoji Keyboard",
        description: "Browse and copy emojis for social media posts.",
        url: "tools/social-media-tools/emoji-keyboard.html",
        category: "social-media-tools",
        icon: "far fa-smile",
        tags: ["emoji", "keyboard", "social media", "symbols"]
    },
    {
        id: "twitter-counter",
        name: "Twitter Character Counter",
        description: "Count characters for Twitter with character limits indicator.",
        url: "tools/social-media-tools/twitter-counter.html",
        category: "social-media-tools",
        icon: "fas fa-text-width",
        tags: ["twitter", "character", "counter", "limit"]
    },

    // Miscellaneous Tools
    {
        id: "barcode-generator",
        name: "Barcode Generator",
        description: "Generate different types of barcodes.",
        url: "tools/misc-tools/barcode-generator.html",
        category: "misc-tools",
        icon: "fas fa-barcode",
        tags: ["barcode", "generator", "upc", "ean"]
    },
    {
        id: "meme-generator",
        name: "Meme Generator",
        description: "Create memes with custom text and images.",
        url: "tools/misc-tools/meme-generator.html",
        category: "misc-tools",
        icon: "far fa-laugh-squint",
        tags: ["meme", "generator", "funny", "image"]
    },
    {
        id: "resume-builder",
        name: "Resume Builder",
        description: "Build a professional resume/CV online.",
        url: "tools/misc-tools/resume-builder.html",
        category: "misc-tools",
        icon: "fas fa-file-alt",
        tags: ["resume", "cv", "job", "career"]
    },
    {
        id: "invoice-generator",
        name: "Invoice Generator",
        description: "Generate professional invoices for clients.",
        url: "tools/misc-tools/invoice-generator.html",
        category: "misc-tools",
        icon: "fas fa-file-invoice-dollar",
        tags: ["invoice", "bill", "payment", "business"]
    },
    {
        id: "business-name",
        name: "Business Name Generator",
        description: "Generate creative business name ideas.",
        url: "tools/misc-tools/business-name.html",
        category: "misc-tools",
        icon: "fas fa-building",
        tags: ["business", "name", "brand", "startup"]
    },
    {
        id: "lottery-number",
        name: "Lottery Number Generator",
        description: "Generate random lottery numbers for different games.",
        url: "tools/misc-tools/lottery-number.html",
        category: "misc-tools",
        icon: "fas fa-ticket-alt",
        tags: ["lottery", "random", "numbers", "lucky"]
    },
    {
        id: "coin-flip",
        name: "Flip a Coin Simulator",
        description: "Simulate coin flips for decisions.",
        url: "tools/misc-tools/coin-flip.html",
        category: "misc-tools",
        icon: "fas fa-coins",
        tags: ["coin", "flip", "heads", "tails", "random"]
    },
    {
        id: "random-number",
        name: "Random Number Generator",
        description: "Generate random numbers with custom ranges.",
        url: "tools/misc-tools/random-number.html",
        category: "misc-tools",
        icon: "fas fa-dice",
        tags: ["random", "number", "generator", "range"]
    },
    {
        id: "dice-roller",
        name: "Dice Roller Simulator",
        description: "Roll different types of dice for games.",
        url: "tools/misc-tools/dice-roller.html",
        category: "misc-tools",
        icon: "fas fa-dice-d20",
        tags: ["dice", "roll", "game", "d20"]
    },
    {
        id: "speed-test",
        name: "Internet Speed Test",
        description: "Test your internet download and upload speeds.",
        url: "tools/misc-tools/speed-test.html",
        category: "misc-tools",
        icon: "fas fa-tachometer-alt",
        tags: ["speed", "internet", "test", "bandwidth"]
    },
    {
        id: "daily-planner",
        name: "Daily Planner Creator",
        description: "Create a daily schedule and task list.",
        url: "tools/misc-tools/daily-planner.html",
        category: "misc-tools",
        icon: "fas fa-calendar-day",
        tags: ["planner", "schedule", "tasks", "daily"]
    },
    {
        id: "wedding-invitation",
        name: "Wedding Invitation Generator",
        description: "Create beautiful digital wedding invitations.",
        url: "tools/misc-tools/wedding-invitation.html",
        category: "misc-tools",
        icon: "fas fa-heart",
        tags: ["wedding", "invitation", "card", "event"]
    },
    {
        id: "story-generator",
        name: "Story Plot Generator",
        description: "Generate random story plots and ideas.",
        url: "tools/misc-tools/story-generator.html",
        category: "misc-tools",
        icon: "fas fa-book",
        tags: ["story", "plot", "writing", "creative"]
    },
    {
        id: "ebook-creator",
        name: "E-book Creator",
        description: "Create simple e-books in PDF or EPUB format.",
        url: "tools/misc-tools/ebook-creator.html",
        category: "misc-tools",
        icon: "fas fa-book-open",
        tags: ["ebook", "pdf", "epub", "book"]
    },
    {
        id: "ai-chatbot",
        name: "AI Chatbot Demo",
        description: "Talk with a simple AI chatbot.",
        url: "tools/misc-tools/ai-chatbot.html",
        category: "misc-tools",
        icon: "fas fa-robot",
        tags: ["ai", "chatbot", "conversation", "bot"]
    },
    {
        id: "ip-tracker",
        name: "IP Address Tracker",
        description: "Track your current IP address and connection info.",
        url: "tools/misc-tools/ip-tracker.html",
        category: "misc-tools",
        icon: "fas fa-map-marker-alt",
        tags: ["ip", "address", "tracker", "connection"]
    },
    {
        id: "fake-address",
        name: "Fake Address Generator",
        description: "Generate random fake addresses for testing.",
        url: "tools/misc-tools/fake-address.html",
        category: "misc-tools",
        icon: "fas fa-home",
        tags: ["address", "fake", "random", "testing"]
    },
    {
        id: "electric-bill",
        name: "Electric Bill Calculator",
        description: "Calculate electricity costs based on appliance usage.",
        url: "tools/misc-tools/electric-bill.html",
        category: "misc-tools",
        icon: "fas fa-bolt",
        tags: ["electric", "bill", "calculator", "cost"]
    },
    {
        id: "leap-year",
        name: "Leap Year Checker",
        description: "Check if a year is a leap year.",
        url: "tools/misc-tools/leap-year.html",
        category: "misc-tools",
        icon: "fas fa-calendar-alt",
        tags: ["leap", "year", "calendar", "date"]
    },
    {
        id: "numerology",
        name: "Name to Numerology Calculator",
        description: "Calculate numerology numbers from names.",
        url: "tools/misc-tools/numerology.html",
        category: "misc-tools",
        icon: "fas fa-sort-numeric-up",
        tags: ["numerology", "name", "number", "fortune"]
    }
]; 