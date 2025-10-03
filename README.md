# Shoplane E-commerce Website

A modern, responsive e-commerce website built with HTML, CSS, and JavaScript, featuring a clean design and essential shopping functionalities.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Product Categories**: Browse products by categories (Clothing, Electronics)
- **Dynamic Product Grid**: Products are dynamically loaded and displayed in a grid layout
- **Shopping Cart**: 
  - Add/remove items
  - Adjust quantities
  - Real-time price calculation
  - Persistent cart data using localStorage
- **Image Carousel**: Featured products showcase in the hero section
- **Modern UI**: Clean and modern interface with smooth animations and transitions

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for better accessibility and SEO
- **CSS3**: Modern CSS with custom properties (variables) for theming
- **JavaScript**: Vanilla JS for dynamic functionality
- **Bootstrap 5.3.0**: For responsive layout and components
- **Font Awesome 6.4.2**: For icons

## 📂 Project Structure

```
Abhinav E commerce/
│
├── index.html            # Main landing page
├── cart.html            # Shopping cart page
│
├── css/
│   └── style.css       # Custom styles
│
├── js/
│   ├── api.js          # Product loading and API integration
│   └── cart.js         # Shopping cart functionality
│
├── img/                # Original carousel images
│   └── ...
│
└── new pics/           # Product images
    ├── laptop-5673901_1280.jpg
    ├── nikon-8388022_640.jpg
    ├── earphones-5598952_640.jpg
    ├── headphone-3722950_1280.jpg
    ├── shirts-428618_640.jpg
    ├── fashion-1979136_640.jpg
    ├── audio-7276511_640.jpg
    └── apple-1867461_1280.jpg
```

## 🚀 Getting Started

1. Clone the repository or download the files
2. Open `index.html` in your web browser
3. No additional setup or build process required!

## 💡 Key Features Explained

### Shopping Cart
- Items persist between sessions using localStorage
- Real-time quantity updates
- Automatic price calculation
- Remove items individually or clear entire cart

### Product Display
- Responsive grid layout
- Product cards with hover effects
- Price and description display
- Quick "Add to Cart" functionality

### Navigation
- Responsive navbar with mobile menu
- Category filtering
- Cart access with item count badge
- Smooth scrolling to sections

## 🎨 Customization

The project uses CSS variables for easy theming. Main colors can be modified in `style.css`:

```css
:root {
  --primary-color: #ffae00;    /* Main theme color */
  --secondary-color: #111;     /* Dark background */
  --text-color: #ddd;         /* Light text */
  --hover-color: #ff8533;     /* Hover state color */
}
```

## 👤 Author

- **Abhinav Raj**

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 🎉 Acknowledgments

- Product images sourced from free stock photo websites
- Bootstrap team for the excellent framework
- Font Awesome for the icon set