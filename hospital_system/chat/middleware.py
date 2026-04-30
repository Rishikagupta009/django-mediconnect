"""
JWT/Token authentication middleware for Django Channels WebSocket connections.

Extracts the token from the WebSocket query string (?token=<key>)
and authenticates the user before the consumer receives the connection.
"""
from channels.db import database_sync_to_async
from channels.middleware import BaseMiddleware
from django.contrib.auth.models import AnonymousUser
from rest_framework.authtoken.models import Token


@database_sync_to_async
def get_user_from_token(token_key):
    """Look up the user associated with a DRF Token."""
    try:
        token = Token.objects.select_related("user").get(key=token_key)
        return token.user
    except Token.DoesNotExist:
        return AnonymousUser()


class TokenAuthMiddleware(BaseMiddleware):
    """
    Channels middleware that authenticates WebSocket connections
    via a token passed in the query string: ws://host/ws/chat/1/?token=abc123
    """

    async def __call__(self, scope, receive, send):
        # Parse the query string for a token parameter
        query_string = scope.get("query_string", b"").decode("utf-8")
        query_params = dict(
            param.split("=", 1)
            for param in query_string.split("&")
            if "=" in param
        )

        token_key = query_params.get("token")
        if token_key:
            scope["user"] = await get_user_from_token(token_key)
        else:
            scope["user"] = AnonymousUser()

        return await super().__call__(scope, receive, send)
