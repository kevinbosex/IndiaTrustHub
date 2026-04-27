import os
import django
import json

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'trusthub_backend.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()
users = list(User.objects.values('username', 'email'))
with open('users_data.json', 'w', encoding='utf-8') as f:
    json.dump(users, f, indent=2)
