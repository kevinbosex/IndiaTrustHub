from rest_framework import generics, permissions
from .models import Donation
from .serializers import DonationSerializer
from decimal import Decimal

class DonationCreateView(generics.CreateAPIView):
    serializer_class = DonationSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        donation = serializer.save(status='Completed')
        trust = donation.trust
        trust.total_received = trust.total_received + Decimal(donation.amount)
        trust.save()

class DonationListView(generics.ListAPIView):
    serializer_class = DonationSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Donation.objects.all()
