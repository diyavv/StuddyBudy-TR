# backend/apps/rooms/views.py

from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Room, RoomParticipant
from .serializers import RoomSerializer, RoomParticipantSerializer


class RoomViewSet(viewsets.ModelViewSet):
    queryset = Room.objects.filter(is_active=True)
    serializer_class = RoomSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context
    
    @action(detail=True, methods=['post'])
    def join(self, request, pk=None):
        room = self.get_object()
        user = request.user
        
        if room.participants.filter(user=user, is_active=True).exists():
            return Response(
                {'error': 'Zaten bu odadasın'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if room.current_participants >= room.max_users:
            return Response(
                {'error': 'Oda dolu'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        participant = room.participants.filter(user=user).first()
        if participant:
            participant.is_active = True
            participant.save()
        else:
            participant = RoomParticipant.objects.create(room=room, user=user)
        
        return Response({
            'message': 'Odaya katıldın', 
            'participant_id': participant.id
        })
    
    @action(detail=True, methods=['post'])
    def leave(self, request, pk=None):
        room = self.get_object()
        user = request.user
        
        participant = room.participants.filter(user=user, is_active=True).first()
        if not participant:
            return Response(
                {'error': 'Bu odada değilsin'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        participant.is_active = False
        participant.save()
        return Response({'message': 'Odadan ayrıldın'})
    
    @action(detail=False, methods=['get'])
    def my_rooms(self, request):
        user = request.user
        participants = RoomParticipant.objects.filter(
            user=user, 
            is_active=True
        ).select_related('room')
        
        rooms = [p.room for p in participants]
        serializer = self.get_serializer(rooms, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def by_category(self, request):
        category = request.query_params.get('category', None)
        if category:
            rooms = self.queryset.filter(category=category)
        else:
            rooms = self.queryset
        serializer = self.get_serializer(rooms, many=True)
        return Response(serializer.data)


class RoomParticipantViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = RoomParticipantSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = RoomParticipant.objects.all()  # ⭐ BURASI DEĞİŞTİ
    
    def get_queryset(self):
        return RoomParticipant.objects.filter(
            user=self.request.user,
            is_active=True
        )