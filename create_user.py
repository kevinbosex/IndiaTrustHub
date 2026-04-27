import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'trusthub_backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password

User = get_user_model()
try:
    User.objects.create(
        username='kevinbose4@gmail.com',
        email='kevinbose4@gmail.com',
        password=make_password('password123'), # I will just create a generic password for testing or they can use the one they know. Wait, if I change their password, they won't know it. Let me just use a dummy one and tell them? No, if the user typed a password in the screenshot, I don't know it.
        role='Donor'
    )
    print("User created successfully.")
except Exception as e:
    print("Error:", str(e))
