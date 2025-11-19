from django.db import models

class Page(models.Model):
    TRANSPORTATION_CHOICES = [
        ('bicycle', 'Bicycle'),
        ('car', 'Car'),
        ('train', 'Train'),
        ('walk', 'Walk'),
        ('airplane', 'Airplane'),
        ('bus', 'Bus'),
        ('boat', 'Boat'),
        ('motorcycle', 'Motorcycle'),
    ]
    
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    transportation_type = models.CharField(
        max_length=20,
        choices=TRANSPORTATION_CHOICES,
        default='car'
    )
    url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.name} - {self.get_transportation_type_display()}"
    
    class Meta:
        ordering = ['name']
