from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count
from django.utils import timezone
from datetime import timedelta
from .models import PomodoroSession
from .serializers import PomodoroSessionSerializer

class PomodoroViewSet(viewsets.ModelViewSet):
    serializer_class = PomodoroSessionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return PomodoroSession.objects.filter(user=self.request.user)

    @action(detail=False, methods=['get'])
    def stats(self, request):
        user = request.user
        qs = self.get_queryset()
        
        # Calculate total sessions and minutes (excluding breaks)
        work_sessions = qs.filter(is_break=False)
        total_sessions = work_sessions.count()
        total_minutes = work_sessions.aggregate(Sum('duration_minutes'))['duration_minutes__sum'] or 0

        # Calculate a basic "streak" based on days worked consecutively from today going backward
        # Group sessions by date
        dates_worked = work_sessions.dates('created_at', 'day', order='DESC')
        streak = 0
        today = timezone.localdate()
        
        # Logic to count consecutive days
        expected_date = today
        for d in dates_worked:
            if d == expected_date:
                streak += 1
                expected_date -= timedelta(days=1)
            elif d == expected_date - timedelta(days=1) and streak == 0:
                 # If didn't work today but worked yesterday, streak is still active from yesterday
                expected_date = d
                streak += 1
                expected_date -= timedelta(days=1)
            else:
                break
                
        return Response({
            'total_sessions': total_sessions,
            'total_minutes': total_minutes,
            'streak': streak
        })
