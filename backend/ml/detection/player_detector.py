import cv2
from ultralytics import YOLO
from pathlib import Path


class PlayerDetector:

    def __init__(self):

        # Load pretrained YOLO model
        self.model = YOLO("yolo26n.pt")

        self.confidence = 0.25
        self.image_size = 960

    def detect_video(self, video_path, output_path):

        video_path = Path(video_path)
        output_path = Path(output_path)

        # Open video
        cap = cv2.VideoCapture(str(video_path))

        if not cap.isOpened():
            raise ValueError("Could not open video.")

        fps = cap.get(cv2.CAP_PROP_FPS)
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

        # Create output video
        fourcc = cv2.VideoWriter_fourcc(*"mp4v")

        writer = cv2.VideoWriter(
            str(output_path),
            fourcc,
            fps,
            (width, height)
        )

        total_detections = 0

        while True:

            ret, frame = cap.read()

            if not ret:
                break

            # Run YOLO detection
            results = self.model.predict(
                frame,
                conf=self.confidence,
                imgsz=self.image_size,
                classes=[0],
                verbose=False
            )

            result = results[0]

            # Count detected people
            if result.boxes is not None:
                total_detections += len(result.boxes)

            # Draw bounding boxes
            annotated_frame = result.plot()

            writer.write(annotated_frame)

        cap.release()
        writer.release()

        print("Detection completed.")
        print(f"Total detections: {total_detections}")
        print(f"Output saved to: {output_path}")


if __name__ == "__main__":

    detector = PlayerDetector()

    detector.detect_video(
        "backend/storage/input/match.mp4",
        "backend/storage/output/detected_match.mp4"
    )