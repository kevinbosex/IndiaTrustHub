from django.db import models
from django.conf import settings

class Trust(models.Model):
    VERIFICATION_STATUS = (
        ('Pending', 'Pending'),
        ('Verified', 'Verified'),
        ('Rejected', 'Rejected'),
    )
    
    CATEGORY_CHOICES = (
        ('Education', 'Education'),
        ('Farming', 'Farming'),
        ('Medical', 'Medical'),
        ('Orphanage', 'Orphanage'),
        ('Other', 'Other')
    )
    
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='trusts')
    name = models.CharField(max_length=255)
    description = models.TextField()
    location = models.CharField(max_length=255)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Other')
    verified_status = models.CharField(max_length=20, choices=VERIFICATION_STATUS, default='Pending')
    total_received = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    total_used = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.verified_status})"


class Document(models.Model):
    trust = models.OneToOneField(Trust, on_delete=models.CASCADE, related_name='documents')
    pan_number = models.CharField(max_length=20, blank=True, null=True)
    cert_12a_url = models.URLField(blank=True, null=True)
    cert_80g_url = models.URLField(blank=True, null=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Documents for {self.trust.name}"
