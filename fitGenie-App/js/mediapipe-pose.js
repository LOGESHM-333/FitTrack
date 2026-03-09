class PoseDetector {
    constructor(videoElement, canvasElement, onResultCallback) {
        this.videoElement = videoElement;
        this.canvasElement = canvasElement;
        this.canvasCtx = canvasElement.getContext('2d');
        this.onResultCallback = onResultCallback;

        this.pose = new Pose({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
            }
        });
        this.pose.setOptions({
            modelComplexity: 1,
            smoothLandmarks: true,
            enableSegmentation: false,
            smoothSegmentation: false,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });
        this.pose.onResults(this.onResults.bind(this));

        this.camera = new Camera(this.videoElement, {
            onFrame: async () => {
                await this.pose.send({ image: this.videoElement });
            },
            width: 640,
            height: 480
        });
    }

    start() {
        this.camera.start();
    }

    onResults(results) {
        this.canvasCtx.save();
        this.canvasCtx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);

        if (results.poseLandmarks) {
            drawConnectors(this.canvasCtx, results.poseLandmarks, POSE_CONNECTIONS,
                { color: '#00FF00', lineWidth: 4 });
            drawLandmarks(this.canvasCtx, results.poseLandmarks,
                { color: '#FF0000', lineWidth: 2 });

            this.detectExercise(results.poseLandmarks);
        }
        this.canvasCtx.restore();
    }

    detectExercise(landmarks) {
        // Rudimentary heuristics
        // Hips (23, 24), Knees (25, 26), Ankles (27, 28)
        // Shoulders (11, 12), Wrists (15, 16)
        const leftHip = landmarks[23];
        const leftKnee = landmarks[25];
        const leftShoulder = landmarks[11];
        const leftWrist = landmarks[15];

        let detected = "None";
        let confidence = 0.0;

        if (leftHip.y > leftKnee.y) {
            detected = "Squat";
            confidence = 0.85;
        } else if (leftWrist.y < leftShoulder.y) {
            detected = "Pull-up";
            confidence = 0.8;
        } else if (leftShoulder.y > 0.8) {
            detected = "Push-up";
            confidence = 0.75;
        } else {
            // Simple fallback test
            detected = "Push-up";
            confidence = 0.4;
        }

        if (this.onResultCallback) {
            this.onResultCallback(detected, confidence);
        }
    }
}
