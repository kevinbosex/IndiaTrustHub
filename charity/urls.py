from django.urls import path
from .views import TrustListView, TrustCreateView

urlpatterns = [
    path('', TrustListView.as_view(), name='trust_list'),
    path('setup/', TrustCreateView.as_view(), name='trust_setup'),
]
