from django.db import models
from django.conf import settings


class Room(models.Model):
    CATEGORY_CHOICES = [
        ('YKS', 'YKS'),
        ('Universite', 'Üniversite'),
        ('Yazilim', 'Yazılım'),
        ('Ingilizce', 'İngilizce'),
        ('ALES', 'ALES'),
        ('KPSS', 'KPSS'),
    ]
    
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    description = models.TextField()
    max_users = models.IntegerField(default=50)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = 'Çalışma Odası'
        verbose_name_plural = 'Çalışma Odaları'
    
    def __str__(self):
        return f"{self.name} ({self.category})"
    
    @property
    def active_users_count(self):
        return self.participants.filter(is_active=True).count()


class RoomParticipant(models.Model):
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name='participants')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    joined_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        verbose_name = 'Oda Katılımcısı'
        verbose_name_plural = 'Oda Katılımcıları'
        unique_together = ['room', 'user']  # Bir kullanıcı bir odaya bir kez katılır
    
    def __str__(self):
        return f"{self.user.email} - {self.room.name}"