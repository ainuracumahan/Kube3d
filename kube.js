const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 2.5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xf5f5f5);
document.body.appendChild(renderer.domElement);

// Жарықтар
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

// Бет жасау функциясы
function createFace(color, text, textColor) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = textColor;
    ctx.font = "bold 120px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 128);

    return new THREE.CanvasTexture(canvas);
}

// 6 бетке 6 материал
const materials = [
    new THREE.MeshStandardMaterial({
        map: createFace("#83c5eb", "5", "#000"),
        metalness: 0.3,
        roughness: 0.4
    }),
    new THREE.MeshStandardMaterial({
        map: createFace("#24ebd1", "2", "#000"),
        metalness: 0.3,
        roughness: 0.4
    }),
    new THREE.MeshStandardMaterial({
        map: createFace("#9999ff", "3", "#fff"),
        metalness: 0.4,
        roughness: 0.3
    }),
    new THREE.MeshStandardMaterial({
        map: createFace("#9999ff", "4", "#000"),
        metalness: 0.2,
        roughness: 0.5
    }),
    new THREE.MeshStandardMaterial({
        map: createFace("#ffcc99", "1", "#000"),
        metalness: 0.3,
        roughness: 0.4
    }),
    new THREE.MeshStandardMaterial({
        map: createFace("#a90ada", "6", "#fff"),
        metalness: 0.4,
        roughness: 0.3
    })
];


// Куб
const geometry = new THREE.BoxGeometry();
const cube = new THREE.Mesh(geometry, materials);
scene.add(cube);

// Мышкамен басқару
const controls = new THREE.OrbitControls(camera, renderer.domElement);

// Анимация
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();
