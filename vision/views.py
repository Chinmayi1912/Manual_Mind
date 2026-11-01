from rest_framework import generics
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAuthenticated

from .models import VisionImage
from .serializers import VisionImageSerializer
from .classifier import classify_image


class VisionImageUploadView(generics.CreateAPIView):
    queryset = VisionImage.objects.all()
    serializer_class = VisionImageSerializer
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        vision_image = serializer.save()

        # Run image preprocessing
        processed_image = classify_image(
            vision_image.image.path
        )

        print("Image preprocessing completed:", processed_image.shape)