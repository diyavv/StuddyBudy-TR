from rest_framework import serializers
from .models import Room, RoomParticipant


class RoomSerializer(serializers.ModelSerializer):
    active_users_count = serializers.ReadOnlyField()
    
    class Meta:
        model = Room
        fields = ['id', 'name', 'category', 'description', 'max_users', 
                  'is_active', 'active_users_count', 'created_at']


class RoomParticipantSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')
    
    class Meta:
        model = RoomParticipant
        fields = ['id', 'room', 'user', 'user_email', 'joined_at', 'is_active']