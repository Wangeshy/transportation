# Transportation Dashboard

A standalone web application that displays different pages with their associated transportation mode icons.

## Project Structure

```
transportation-dashboard/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── data.js         # Page data and transport names
│   ├── icons.js        # SVG icons for each transport type
│   └── app.js          # Main application logic
└── README.md           # This file
```

## Quick Start

1. Open `index.html` in any web browser
2. That's it! No server required.

## Features

- **8 Transportation Types**: Bicycle, Car, Train, Walk, Airplane, Bus, Boat, Motorcycle
- **Filtering**: Click filter buttons to show specific transportation types
- **Detail Modal**: Click "View Details" on any card to see more information
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Animated Cards**: Smooth fade-in animations when loading

## Customization

### Adding New Pages

Edit `js/data.js` and add a new object to the `pages` array:

```javascript
{
    id: 11,  // Unique ID
    name: 'Your Page Name',
    description: 'Description of the page',
    transportationType: 'bicycle',  // See options below
    url: 'https://example.com/your-page'
}
```

### Transportation Type Options

- `bicycle`
- `car`
- `train`
- `walk`
- `airplane`
- `bus`
- `boat`
- `motorcycle`

### Changing Colors

Edit the CSS variables in `css/styles.css`:

```css
:root {
    --bicycle-color: #10b981;
    --car-color: #3b82f6;
    --train-color: #8b5cf6;
    /* ... etc */
}
```

### Adding New Transportation Types

1. **Add to data.js** - Add the display name:
   ```javascript
   const transportNames = {
       // ... existing types
       scooter: 'Scooter'
   };
   ```

2. **Add to icons.js** - Add the SVG icon:
   ```javascript
   const transportIcons = {
       // ... existing icons
       scooter: `<svg>...</svg>`
   };
   ```

3. **Add to styles.css** - Add color variables and styles:
   ```css
   :root {
       --scooter-color: #your-color;
   }
   
   .page-card[data-transport="scooter"] .card-icon { 
       background: linear-gradient(...); 
   }
   .page-card[data-transport="scooter"] .card-icon svg { 
       stroke: var(--scooter-color); 
   }
   
   .transport-badge.scooter { 
       background: #light-color; 
       color: #dark-color; 
   }
   ```

4. **Add filter button to index.html**:
   ```html
   <button class="filter-btn" data-filter="scooter">🛴 Scooter</button>
   ```

## JavaScript API

You can manage pages programmatically via the browser console:

```javascript
// Add a new page
addPage('New Location', 'Description', 'car', 'https://example.com');

// Remove a page
removePage(5);

// Update a page
updatePage(3, { name: 'Updated Name', description: 'New description' });

// Get all pages
getAllPages();

// Get specific page
getPageById(2);
```

## Browser Support

Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

MIT License - Feel free to use and modify as needed.
