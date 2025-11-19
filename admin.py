from django.contrib import admin
from .models import Page

@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    list_display = ['name', 'transportation_type', 'url', 'created_at']
    list_filter = ['transportation_type', 'created_at']
    search_fields = ['name', 'description']
    ordering = ['name']
