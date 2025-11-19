# Transportation Dashboard - Django Application

A Django web application that displays different pages with their associated transportation mode icons. Each page shows a visual icon representing how to get there (bicycle, car, train, walk, airplane, bus, boat, or motorcycle).

## Features

- **Dashboard View**: Displays all pages as cards with transportation icons
- **Filtering**: Filter pages by transportation type
- **Detail View**: Click on any page to see more details
- **Responsive Design**: Works on desktop and mobile devices
- **Admin Panel**: Manage pages through Django admin
- **API Endpoint**: Get pages as JSON via `/api/pages/`

## Project Structure

```
transportation_project/
├── manage.py
├── populate_data.py           # Script to add sample data
├── transportation_project/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── transportation_app/
    ├── __init__.py
    ├── admin.py
    ├── apps.py
    ├── models.py
    ├── urls.py
    ├── views.py
    ├── templates/
    │   └── transportation_app/
    │       ├── dashboard.html
    │       └── page_detail.html
    └── static/
        └── transportation_app/
            ├── css/
            │   └── styles.css
            └── js/
                └── dashboard.js
```

## Installation & Setup

1. **Install Django**:
   ```bash
   pip install django
   ```

2. **Navigate to project directory**:
   ```bash
   cd transportation_project
   ```

3. **Run migrations**:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Create a superuser** (for admin access):
   ```bash
   python manage.py createsuperuser
   ```

5. **Load sample data** (optional):
   ```bash
   python populate_data.py
   ```

6. **Run the development server**:
   ```bash
   python manage.py runserver
   ```

7. **Access the application**:
   - Dashboard: http://127.0.0.1:8000/
   - Admin: http://127.0.0.1:8000/admin/

## Transportation Types

The application supports the following transportation types:

| Type | Icon | Color |
|------|------|-------|
| Bicycle | 🚲 | Green |
| Car | 🚗 | Blue |
| Train | 🚂 | Purple |
| Walk | 🚶 | Amber |
| Airplane | ✈️ | Cyan |
| Bus | 🚌 | Red |
| Boat | ⛵ | Sky Blue |
| Motorcycle | 🏍️ | Orange |

## Adding New Pages

### Via Admin Panel:
1. Go to http://127.0.0.1:8000/admin/
2. Click on "Pages"
3. Click "Add Page"
4. Fill in the name, description, transportation type, and URL
5. Save

### Via Code:
```python
from transportation_app.models import Page

page = Page.objects.create(
    name='New Location',
    description='Description of the location',
    transportation_type='bicycle',  # Options: bicycle, car, train, walk, airplane, bus, boat, motorcycle
    url='https://example.com/location'
)
```

## API Usage

Get all pages as JSON:
```bash
curl http://127.0.0.1:8000/api/pages/
```

Response:
```json
{
    "pages": [
        {
            "id": 1,
            "name": "Downtown Office",
            "description": "Main corporate headquarters...",
            "transportation_type": "train",
            "transportation_display": "Train",
            "url": "https://example.com/downtown-office"
        },
        ...
    ]
}
```

## Customization

### Adding New Transportation Types

1. Update `models.py` - Add to `TRANSPORTATION_CHOICES`:
   ```python
   ('scooter', 'Scooter'),
   ```

2. Update `dashboard.html` - Add SVG icon in the template

3. Update `styles.css` - Add color variables and badge styles:
   ```css
   --scooter-color: #your-color;
   .transport-badge.scooter { background: #light-color; color: #dark-color; }
   ```

4. Update `dashboard.js` - Add icon to `getTransportIcon()` function

### Changing Colors

Edit the CSS variables in `styles.css`:
```css
:root {
    --bicycle-color: #10b981;
    --car-color: #3b82f6;
    /* ... etc */
}
```

## Technologies Used

- **Backend**: Django 5.x (Python)
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Database**: SQLite (default, can be changed to PostgreSQL, MySQL, etc.)
- **Icons**: SVG (inline, no external dependencies)

## License

MIT License - Feel free to use and modify as needed.
