from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('Donor', 'Donor'),
        ('TrustOwner', 'TrustOwner'),
        ('Admin', 'Admin'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='Donor')

    def __str__(self):
        return f"{self.email or self.username} - {self.role}"
