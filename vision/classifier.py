from .preprocessing import preprocess_image


def classify_image(image_path):
    # Step 1: Preprocess image
    processed_image = preprocess_image(image_path)

    # Step 2: Classifier integration pending
    # We will connect the organisers' supplied model here.

    return processed_image
def save_prediction(vision_image, predicted_class, confidence):
    vision_image.predicted_class = predicted_class
    vision_image.confidence = confidence

    vision_image.save()

    return vision_image