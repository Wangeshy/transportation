from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from .models import Page

def dashboard(request):
    """Main dashboard view showing all pages with their transportation icons"""
    pages = Page.objects.all()
    
    # Transportation icon mapping (SVG paths for each type)
    transport_icons = {
        'bicycle': 'bicycle',
        'car': 'car',
        'train': 'train',
        'walk': 'walk',
        'airplane': 'airplane',
        'bus': 'bus',
        'boat': 'boat',
        'motorcycle': 'motorcycle',
    }
    
    context = {
        'pages': pages,
        'transport_icons': transport_icons,
    }
    return render(request, 'transportation_app/dashboard.html', context)

def page_detail(request, pk):
    """Detail view for a specific page"""
    page = get_object_or_404(Page, pk=pk)
    context = {
        'page': page,
    }
    return render(request, 'transportation_app/page_detail.html', context)

def api_pages(request):
    """API endpoint to get all pages as JSON"""
    pages = Page.objects.all()
    data = [
        {
            'id': page.id,
            'name': page.name,
            'description': page.description,
            'transportation_type': page.transportation_type,
            'transportation_display': page.get_transportation_type_display(),
            'url': page.url,
        }
        for page in pages
    ]
    return JsonResponse({'pages': data})
