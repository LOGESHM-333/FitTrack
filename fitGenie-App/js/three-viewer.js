class ThreeViewer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x222222);

        this.camera = new THREE.PerspectiveCamera(45, this.container.clientWidth / this.container.clientHeight, 0.1, 100);
        this.camera.position.set(0, 1.5, 4);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.container.appendChild(this.renderer.domElement);

        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.target.set(0, 1, 0);
        this.controls.enableDamping = true;
        this.controls.update();

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
        directionalLight.position.set(2, 2, 2);
        this.scene.add(directionalLight);

        this.muscles = {};
        this.createRobotModel();

        window.addEventListener('resize', this.onWindowResize.bind(this));
        this.animate();
    }

    createRobotModel() {
        // Create basic shape
        const material = new THREE.MeshStandardMaterial({ color: 0x888888 });

        const addPart = (name, geo, pos) => {
            const mesh = new THREE.Mesh(geo, material.clone());
            mesh.position.set(pos[0], pos[1], pos[2]);
            this.scene.add(mesh);
            this.muscles[name.toLowerCase()] = mesh;
        };

        // Torso / Chest / Lats
        addPart('chest', new THREE.BoxGeometry(0.8, 0.6, 0.4), [0, 1.5, 0]);
        // Glutes
        addPart('glutes', new THREE.BoxGeometry(0.8, 0.4, 0.4), [0, 1.0, 0]);
        // Legs (Quads / Hamstrings)
        addPart('quadriceps', new THREE.CylinderGeometry(0.15, 0.15, 0.8), [-0.2, 0.4, 0]);
        addPart('hamstrings', new THREE.CylinderGeometry(0.15, 0.15, 0.8), [0.2, 0.4, 0]);
        // Arms (Biceps / Triceps)
        addPart('biceps', new THREE.CylinderGeometry(0.1, 0.1, 0.6), [-0.5, 1.5, 0]);
        addPart('triceps', new THREE.CylinderGeometry(0.1, 0.1, 0.6), [0.5, 1.5, 0]);
        // Lats can be represented by scaling torso or a separate part
        addPart('lats', new THREE.BoxGeometry(0.9, 0.5, 0.3), [0, 1.4, -0.05]);
    }

    highlightMuscles(muscleNames) {
        // Reset all
        Object.values(this.muscles).forEach(mesh => {
            mesh.material.color.setHex(0x888888);
        });

        // Highlight active
        muscleNames.forEach(name => {
            const part = this.muscles[name.toLowerCase()];
            if (part) {
                part.material.color.setHex(0xff0000); // Red for active
            }
        });
    }

    onWindowResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        if (this.controls) this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}
