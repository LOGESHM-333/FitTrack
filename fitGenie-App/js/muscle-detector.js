document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const exerciseNameEl = document.getElementById('exercise-name');
    const confidenceEl = document.getElementById('exercise-confidence');
    const musclesListEl = document.getElementById('target-muscles-list');

    // API State
    let exercisesMap = {}; // name -> { id, muscles }
    let sessionActive = false;
    let sessionId = null;
    let lastDetected = null;
    let lastEventTime = 0;

    // Initialize 3D Viewer
    const threeViewer = new ThreeViewer('three-canvas-container');

    // Fetch master data
    fetch('http://localhost:8080/api/workouts/exercises')
        .then(res => res.json())
        .then(data => {
            data.forEach(ex => {
                exercisesMap[ex.name] = {
                    id: ex.id,
                    muscles: ex.targetMuscles.map(m => m.name)
                };
            });
            console.log("Loaded exercises", exercisesMap);
        })
        .catch(err => console.error("Could not fetch exercises. Is backend running?", err));

    const onExerciseDetected = (name, confidence) => {
        if (confidence < 0.6) return; // threshold

        // Update UI
        exerciseNameEl.innerText = name;
        confidenceEl.innerText = (confidence * 100).toFixed(0) + '%';

        // Check if map has this exercise
        const exData = exercisesMap[name];
        if (exData) {
            musclesListEl.innerText = exData.muscles.join(', ');
            threeViewer.highlightMuscles(exData.muscles);

            // Throttle backend calls
            const now = Date.now();
            if (sessionActive && (now - lastEventTime > 2000) && lastDetected !== name) {
                lastEventTime = now;
                lastDetected = name;

                fetch('http://localhost:8080/api/workouts/detection', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sessionId: sessionId,
                        exerciseName: name,
                        confidence: confidence
                    })
                }).catch(e => console.error("Error logging detection", e));
            }
        } else {
            musclesListEl.innerText = 'Unknown';
            threeViewer.highlightMuscles([]);
            lastDetected = null;
        }
    };

    // Initialize Pose Detector
    const video = document.getElementById('webcam-video');
    const canvas = document.getElementById('output_canvas');
    canvas.width = 640;
    canvas.height = 480;

    let detector;
    try {
        detector = new PoseDetector(video, canvas, onExerciseDetected);
    } catch (e) {
        console.error("Failed to initialize MediaPipe", e);
    }

    startBtn.addEventListener('click', () => {
        if (startBtn.innerText === "Start Detection") {
            startBtn.innerText = "Starting...";

            // Start session in backend
            fetch('http://localhost:8080/api/workouts/session', {
                method: 'POST'
            })
                .then(res => res.json())
                .then(data => {
                    sessionId = data.sessionId;
                    sessionActive = true;
                    detector.start();
                    startBtn.innerText = "Running";
                    startBtn.classList.add('bg-success');
                })
                .catch(err => {
                    console.error("Backend not reachable. Running locally without saves.", err);
                    sessionActive = false;
                    detector.start();
                    startBtn.innerText = "Running (Local)";
                });
        }
    });
});
