from rest_framework import serializers
from .models import PomodoroSession

class PomodoroSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PomodoroSession
        fields = ['id', 'user', 'duration_minutes', 'is_break', 'created_at']
        read_only_fields = ['id', 'user', 'created_at']

    def create(self, validated_data):
        # Automatically assign the logged-in user to the session
        user = self.context['request'].user
        validated_data['user'] = user
        return super().create(validated_data)
