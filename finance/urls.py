from django.urls import path
from .views import DonationCreateView, DonationListView

urlpatterns = [
    path('donate/', DonationCreateView.as_view(), name='make_donation'),
    path('history/', DonationListView.as_view(), name='donation_history'),
]
