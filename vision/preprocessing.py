import cv2


def preprocess_image(image_path):
    image = cv2.imread(image_path)

    if image is None:
        raise ValueError("Unable to read image")

    resized_image = cv2.resize(image, (224, 224))

    return resized_image