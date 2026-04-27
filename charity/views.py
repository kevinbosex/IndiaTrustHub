from rest_framework import generics, permissions
from .models import Trust
from .serializers import TrustSerializer

class TrustListView(generics.ListAPIView):
    # Publicly accessible, lists only verified trusts
    queryset = Trust.objects.filter(verified_status='Verified')
    serializer_class = TrustSerializer
    permission_classes = [permissions.AllowAny]

class TrustCreateView(generics.CreateAPIView):
    # Only authenticated users (TrustOwners) can create
    serializer_class = TrustSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
