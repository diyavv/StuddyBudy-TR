from django.db import models
from django.conf import settings

class PomodoroSession(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='pomodoro_sessions')
    duration_minutes = models.IntegerField()
    is_break = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        type_str = "Break" if self.is_break else "Work"
        return f"{self.user.username} - {type_str} ({self.duration_minutes}m)"
