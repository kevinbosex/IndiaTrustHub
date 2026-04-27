from rest_framework import serializers
from .models import Trust, Document

class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = '__all__'

class TrustSerializer(serializers.ModelSerializer):
    documents = DocumentSerializer(read_only=True)

    class Meta:
        model = Trust
        fields = '__all__'
        read_only_fields = ('owner', 'verified_status', 'total_received', 'total_used')
