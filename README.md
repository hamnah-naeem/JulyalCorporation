# Julyal Corporation

Official website for Julyal Corporation - a modern recruitment and staffing solutions company.

**Live Site:** [julyalcorporation.com](https://julyalcorporation.com)

## Overview

A responsive web application built with React, featuring company information, services, and client testimonials.

## Tech Stack

- **React 19** - UI framework
- **Vite 7** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **React Router** - Client-side routing
- **Framer Motion** - Animations
- **EmailJS** - Contact form submissions

## Getting Started

### Prerequisites

- Node.js ≥ 18.0.0
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/JulyalCorporation.git
cd JulyalCorporation
npm install
```

### Environment Variables

Create a `.env` file in the root directory with your EmailJS credentials:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Get your EmailJS credentials from [emailjs.com](https://www.emailjs.com/).

### Development

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build

```bash
npm run build
```

Outputs to `dist/` directory.

## Project Structure

```
src/
  components/     # Reusable React components
    About/       # About page components
    Clients/     # Clients page components
    Contact/     # Contact page components
    Home/        # Home page components
    Services/    # Services page components
  Pages/         # Page-level components (route handlers)
  assets/        # Images and static files
    clients/     # Client logos
    services/    # Service images
    flags/       # Country flag images

```

## License

All rights reserved.


Made with ❤️ by Hamnah Naeem


