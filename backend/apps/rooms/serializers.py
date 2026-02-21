# backend/apps/rooms/serializers.py

from rest_framework import serializers
from .models import Room, RoomParticipant


class RoomSerializer(serializers.ModelSerializer):
    current_participants = serializers.ReadOnlyField()
    host = serializers.SerializerMethodField()
    
    class Meta:
        model = Room
        fields = ['id', 'name', 'category', 'description', 'max_users', 
                  'is_active', 'current_participants', 'created_at', 'host']
    
    def get_host(self, obj):
        if obj.host:
            return {
                'id': obj.host.id,
                'username': obj.host.username,
                'email': obj.host.email
            }
        return None
    
    def create(self, validated_data):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['host'] = request.user
        return super().create(validated_data)


class RoomParticipantSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')
    room_name = serializers.ReadOnlyField(source='room.name')
    
    class Meta:
        model = RoomParticipant
        fields = ['id', 'room', 'room_name', 'user', 'user_email', 'joined_at', 'is_active']