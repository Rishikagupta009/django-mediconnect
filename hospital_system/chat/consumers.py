"""
WebSocket consumer for real-time patient ↔ doctor chat.

Features:
- Joins a room group keyed by room_id
- Persists every message to the ChatMessage model
- Broadcasts messages with sender email and timestamp
- Rejects messages from unauthenticated connections
"""
import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.utils import timezone
from .models import ChatRoom, ChatMessage


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_id = self.scope['url_route']['kwargs']['room_id']
        self.room_group_name = f'chat_{self.room_id}'

        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

        # Send recent message history on connect
        history = await self.get_recent_messages(self.room_id, limit=50)
        await self.send(text_data=json.dumps({
            'type': 'history',
            'messages': history
        }))

    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        """Handle incoming messages from the WebSocket client."""
        text_data_json = json.loads(text_data)
        message = text_data_json.get('message', '').strip()
        user = self.scope['user']

        if not user.is_authenticated:
            await self.send(text_data=json.dumps({
                'type': 'error',
                'message': 'Authentication required'
            }))
            return

        if not message:
            return

        # Save message to database
        timestamp = await self.save_message(user, self.room_id, message)

        # Broadcast to room group
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'sender': user.email,
                'timestamp': timestamp,
            }
        )

    async def chat_message(self, event):
        """Relay a chat_message event to the WebSocket client."""
        await self.send(text_data=json.dumps({
            'type': 'message',
            'message': event['message'],
            'sender': event['sender'],
            'timestamp': event['timestamp'],
        }))

    # ── Database helpers ─────────────────────────────────────────────

    @database_sync_to_async
    def save_message(self, user, room_id, message):
        room = ChatRoom.objects.get(id=room_id)
        msg = ChatMessage.objects.create(room=room, sender=user, content=message)
        return msg.timestamp.isoformat()

    @database_sync_to_async
    def get_recent_messages(self, room_id, limit=50):
        try:
            room = ChatRoom.objects.get(id=room_id)
        except ChatRoom.DoesNotExist:
            return []

        messages = room.messages.order_by('-timestamp')[:limit]
        return [
            {
                'message': m.content,
                'sender': m.sender.email,
                'timestamp': m.timestamp.isoformat(),
            }
            for m in reversed(messages)
        ]
