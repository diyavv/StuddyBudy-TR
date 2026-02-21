from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RoomViewSet, RoomParticipantViewSet

router = DefaultRouter()
router.register(r'rooms', RoomViewSet)
router.register(r'participants', RoomParticipantViewSet)

urlpatterns = [
    path('', include(router.urls)),
]