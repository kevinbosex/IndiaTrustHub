import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'trusthub_backend.settings')
django.setup()

from charity.models import Trust
from users.models import User

admin_user, _ = User.objects.get_or_create(username='admin', email='admin@joincarechain.org', role='Admin')
admin_user.set_password('admin')
admin_user.save()

Trust.objects.get_or_create(
    owner=admin_user,
    name='Community Hunger Crisis Drive',
    description='Providing immediate food and water supplies to displaced communities facing extreme scarcity.',
    location='India',
    category='Orphanage',
    verified_status='Verified',
    total_received=750000,
    total_used=0
)
Trust.objects.get_or_create(
    owner=admin_user,
    name='Flood Victim Rehabilitation',
    description='Re-building homes and providing fundamental medical aid for victims of the southern district floods.',
    location='India',
    category='Medical',
    verified_status='Verified',
    total_received=120000,
    total_used=0
)
Trust.objects.get_or_create(
    owner=admin_user,
    name='Civilian Evacuation Fund',
    description='Aiding the rapid transport, medical care, and settlement of civilians escaping conflict zones.',
    location='India',
    category='Other',
    verified_status='Verified',
    total_received=4500000,
    total_used=0
)

print("Database seeded with Verified Campaigns!")
