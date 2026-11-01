from django.db import models


class VisionImage(models.Model):
    image = models.ImageField(upload_to='vision_images/')
    predicted_class = models.CharField(max_length=255, blank=True, null=True)
    confidence = models.FloatField(blank=True, null=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Vision Image {self.id}"