from django.db import models
from django.conf import settings
from charity.models import Trust

class Donation(models.Model):
    STATUS_CHOICES = (
        ('Pending', 'Pending'),
        ('Completed', 'Completed'),
        ('Failed', 'Failed'),
    )
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='donations')
    trust = models.ForeignKey(Trust, on_delete=models.CASCADE, related_name='donations')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Donation {self.id} - {self.amount} to {self.trust.name}"

class Transaction(models.Model):
    donation = models.OneToOneField(Donation, on_delete=models.CASCADE, related_name='transaction_details')
    payment_method = models.CharField(max_length=50, default='UPI') # e.g. UPI, Gateway, Cards
    gateway_response = models.JSONField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Txn for Donation {self.donation.id}"
