# How to Add Client Photos

## Setup Instructions

### 1. Create the clients folder
Create a folder named `clients` inside the `public` folder:
```
social-rescue-portfolio/
└── public/
    └── clients/
        ├── client1.jpg
        ├── client2.jpg
        ├── client3.jpg
        └── ... (up to client12.jpg)
```

### 2. Add Your Client Photos

Add 12 client photos to the `public/clients/` folder. Name them:
- `client1.jpg`
- `client2.jpg`
- `client3.jpg`
- ... up to `client12.jpg`

**Recommended photo specifications:**
- Format: JPG, PNG, or WebP
- Size: 200x200 to 400x400 pixels (square or portrait)
- File size: Under 200KB each for fast loading
- Quality: High resolution, professional photos

### 3. Placeholder Images

If you don't have client photos yet, the component will automatically show placeholder avatars with colored backgrounds. You can add real photos later.

### 4. Customizing the Component

To change the number of photos or layout, edit:
`src/components/ClientShowcase.tsx`

**Change photos array:**
```typescript
const clientPhotos = [
  { src: '/clients/client1.jpg', alt: 'Client Name 1' },
  { src: '/clients/client2.jpg', alt: 'Client Name 2' },
  // Add more photos or change paths here
];
```

### 5. Privacy & Consent

**Important:** Before adding client photos:
- ✅ Get written permission from clients
- ✅ Use photos that don't reveal sensitive information
- ✅ Consider using profile pictures they've made public
- ✅ You can blur faces or use avatar representations if needed

### 6. Alternative: Use Client Testimonial Photos

You can also link photos from your testimonials by matching them with client names who gave reviews.

## Quick Start

1. Create the folder: `public/clients/`
2. Add 12 photos named `client1.jpg` through `client12.jpg`
3. The component will automatically display them!

## Testing

The component is now live at: http://localhost:8080/
Scroll to the "Trusted by leaders" section to see it.
