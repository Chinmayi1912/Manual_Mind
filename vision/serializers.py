from rest_framework import serializers
from .models import VisionImage


class VisionImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = VisionImage
        fields = [
            'id',
            'image',
            'predicted_class',
            'confidence',
            'uploaded_at'
        ]
        read_only_fields = [
            'id',
            'predicted_class',
            'confidence',
            'uploaded_at'
        ]