# backend/apps/rooms/admin.py

from django.contrib import admin
from .models import Room, RoomParticipant


@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'current_participants', 'max_users', 'is_active', 'created_at']  # ⭐ DÜZELTİLDİ: active_users_count -> current_participants
    list_filter = ['category', 'is_active', 'created_at']
    search_fields = ['name', 'description']
    readonly_fields = ['created_at']


@admin.register(RoomParticipant)
class RoomParticipantAdmin(admin.ModelAdmin):
    list_display = ['room', 'user', 'joined_at', 'is_active']
    list_filter = ['is_active', 'joined_at']
    search_fields = ['room__name', 'user__username']