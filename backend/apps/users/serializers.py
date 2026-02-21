from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'full_name', 'study_goal', 'study_field']
        read_only_fields = ['id', 'email'] # Email is used for login, restrict changing it for now or allow if handled properly. Let's make it read-only to avoid complex logic.
