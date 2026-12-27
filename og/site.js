// 학습 사이트별 공유 카드의 문구. site.html?<저장소 이름>이 읽는다.
// fit은 shots/<저장소 이름>.png를 카드에 놓는 방법이다: [확대 배율, 가로 위치 %, 세로 위치 %].
const SITES = {
    navigation_basic: {title: "Navigation", sub: "Global and local path planning for a single robot, implemented in C++ and Python.", chips: ["A*", "RRT*", "DWA", "MPC"], fit: [1.2, 50, 50]},
    modern_robotics: {title: "Modern Robotics", sub: "Kinematics, dynamics, planning and control, with an interactive simulation for each concept.", chips: ["Screw theory", "Dynamics", "Control"], fit: [1.25, 50, 60]},
    mrmp_introduction: {title: "Multi-Robot<br>Motion Planning", sub: "Search-based, sampling-based and decentralized planners in C++ and Python.", chips: ["CBS", "PIBT", "dRRT*", "RHCR"], fit: [1, 50, 50]},
    slam_basic: {title: "SLAM", sub: "State estimation, scan registration and mapping for a single robot, in C++ and Python.", chips: ["Particle filter", "ICP", "GraphSLAM"], fit: [1, 25, 50]},
    reinforce_learning_basic: {title: "Reinforcement<br>Learning", sub: "Algorithms written from scratch in Python and TypeScript, trained live in the browser.", chips: ["Q-learning", "PPO", "SAC", "GRPO"], fit: [1, 46, 50]},
    ai_basic: {title: "Neural Networks", sub: "Convolutional networks, transformers and vision-language-action models, with every layer in 3D.", chips: ["CNN", "Transformer", "LLM", "VLA"], fit: [1, 45, 50]},
    control_and_optimizatin_basic: {title: "Control &amp;<br>Optimization", sub: "Convex optimization, stability analysis and optimization-based control, with solvers in the browser.", chips: ["LQR", "MPC", "CBF", "iLQR"], fit: [1.2, 50, 50]},
    linear_algebra_to_kalman: {title: "Linear Algebra<br>to Kalman Filter", sub: "Mathematics for robotics: linear algebra, least squares, probability and the Kalman filter.", chips: ["SVD", "Least squares", "BLUE", "Kalman"], fit: [1.1, 50, 50]},
}
const name = location.search.slice(1)
const {title, sub, chips, fit: [scale, x, y]} = SITES[name]
document.querySelector("h1").innerHTML = title
document.querySelector(".sub").textContent = sub
document.querySelector(".chips").innerHTML = chips.map((c) => `<span>${c}</span>`).join("")
const shot = document.querySelector(".shot img")
shot.src = `shots/${name}.png`
shot.style.cssText = `object-position:${x}% ${y}%;transform:scale(${scale})`
