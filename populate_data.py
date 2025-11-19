#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'transportation_project.settings')
django.setup()

from transportation_app.models import Page

# Sample pages with different transportation types
sample_pages = [
    {
        'name': 'Downtown Office',
        'description': 'Main corporate headquarters located in the city center. Easily accessible by public transit.',
        'transportation_type': 'train',
        'url': 'https://example.com/downtown-office'
    },
    {
        'name': 'Suburban Branch',
        'description': 'Our suburban location with ample parking space for visitors and employees.',
        'transportation_type': 'car',
        'url': 'https://example.com/suburban-branch'
    },
    {
        'name': 'Beach Resort',
        'description': 'Luxury beachfront property accessible by boat from the mainland.',
        'transportation_type': 'boat',
        'url': 'https://example.com/beach-resort'
    },
    {
        'name': 'Mountain Retreat',
        'description': 'Scenic hiking destination with beautiful trails and nature walks.',
        'transportation_type': 'walk',
        'url': 'https://example.com/mountain-retreat'
    },
    {
        'name': 'International Hub',
        'description': 'Global headquarters accessible via major international airports.',
        'transportation_type': 'airplane',
        'url': 'https://example.com/international-hub'
    },
    {
        'name': 'University Campus',
        'description': 'Eco-friendly campus with bike lanes and rental stations throughout.',
        'transportation_type': 'bicycle',
        'url': 'https://example.com/university-campus'
    },
    {
        'name': 'Shopping District',
        'description': 'Major shopping area with regular bus routes and stops.',
        'transportation_type': 'bus',
        'url': 'https://example.com/shopping-district'
    },
    {
        'name': 'Tech Park',
        'description': 'Innovation district popular with motorcycle commuters.',
        'transportation_type': 'motorcycle',
        'url': 'https://example.com/tech-park'
    },
    {
        'name': 'Historic District',
        'description': 'Pedestrian-friendly area with cobblestone streets and walking tours.',
        'transportation_type': 'walk',
        'url': 'https://example.com/historic-district'
    },
    {
        'name': 'Railway Station',
        'description': 'Central transportation hub connecting multiple train lines.',
        'transportation_type': 'train',
        'url': 'https://example.com/railway-station'
    },
]

def populate_database():
    # Clear existing data
    Page.objects.all().delete()
    
    # Create sample pages
    for page_data in sample_pages:
        page = Page.objects.create(**page_data)
        print(f"Created: {page.name} ({page.get_transportation_type_display()})")
    
    print(f"\nSuccessfully created {len(sample_pages)} sample pages!")

if __name__ == '__main__':
    populate_database()
