from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    email = models.EmailField(unique=True, verbose_name='Email')
    full_name = models.CharField(max_length=100, verbose_name='Ad Soyad')
    study_goal = models.TextField(blank=True, verbose_name='Çalışma Hedefi')
    study_field = models.CharField(max_length=50, blank=True, verbose_name='Çalışma Alanı')
    created_at = models.DateTimeField(auto_now_add=True)
    
    # Email ile giriş yapılacak
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'full_name']
    
    class Meta:
        verbose_name = 'Kullanıcı'
        verbose_name_plural = 'Kullanıcılar'
    
    def __str__(self):
        return self.email