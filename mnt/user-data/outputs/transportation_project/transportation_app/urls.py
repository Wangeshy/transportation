from django.urls import path
from . import views

app_name = 'transportation_app'

urlpatterns = [
    path('', views.dashboard, name='dashboard'),
    path('page/<int:pk>/', views.page_detail, name='page_detail'),
    path('api/pages/', views.api_pages, name='api_pages'),
]
