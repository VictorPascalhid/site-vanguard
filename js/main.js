document.getElementById('anoAtual').textContent = new Date().getFullYear();

// Loader
const loader = document.getElementById('loader');
const loaderFill = document.querySelector('.loader-bar-fill');
let loadProgress = 0;
const interval = setInterval(() => {
    loadProgress += Math.random() * 15 + 5;
    if (loadProgress >= 100) {
        loaderFill.style.width = '100%';
        clearInterval(interval);
        setTimeout(() => { loader.classList.add('loaded'); startHeroAnimation(); }, 400);
    } else { loaderFill.style.width = loadProgress + '%'; }
}, 120);

// Three.js Background (Versão Leve e Fluida)
function initThreeJS() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;
    
    // Trava o Pixel Ratio em 1 para zero travamentos
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(1); 

    const particleCount = 500; 
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    const purple = new THREE.Color(0x7c3aed);
    const blue = new THREE.Color(0x3b82f6);
    const cyan = new THREE.Color(0x06b6d4);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 120;
        positions[i3+1] = (Math.random() - 0.5) * 120;
        positions[i3+2] = (Math.random() - 0.5) * 80;
        const r = Math.random();
        let mixColor = new THREE.Color();
        if (r < 0.33) mixColor.copy(purple); else if (r < 0.66) mixColor.copy(blue); else mixColor.copy(cyan);
        colors[i3] = mixColor.r; colors[i3+1] = mixColor.g; colors[i3+2] = mixColor.b;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.7 });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const sphereGeo = new THREE.IcosahedronGeometry(12, 1);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, wireframe: true, transparent: true, opacity: 0.04 });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(25, 0, -20);
    scene.add(sphere);

    let mouseXNorm = 0, mouseYNorm = 0, scrollY = 0;
    document.addEventListener('mousemove', (e) => { mouseXNorm = (e.clientX / window.innerWidth - 0.5) * 2; mouseYNorm = (e.clientY / window.innerHeight - 0.5) * 2; });
    window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

    function animate() {
        requestAnimationFrame(animate);
        const time = Date.now() * 0.0003;
        particles.rotation.y = time * 0.2 + scrollY * 0.00005 + mouseXNorm * 0.01;
        particles.rotation.x = Math.sin(time * 0.5) * 0.05 + mouseYNorm * 0.01;
        sphere.rotation.x = time * 0.3; sphere.rotation.y = time * 0.4; sphere.position.y = Math.sin(time * 1.5) * 2;
        renderer.render(scene, camera);
    }
    animate();
    window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });
}
initThreeJS(); 

// GSAP Animacoes
gsap.registerPlugin(ScrollTrigger);
function startHeroAnimation() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero-tag', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
      .to('.hero-title .word', { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 }, '-=0.4')
      .to('.hero-desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .to('.hero-actions', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .to('.hero-image-container', { opacity: 1, duration: 1.2 }, '-=0.8');
}

// Animação de Entrada dos Elementos
document.querySelectorAll('.anim-element').forEach((el, i) => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }, opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' });
});

// Marquee (Letreiro)
gsap.to('.marquee-track', { scrollTrigger: { trigger: '.marquee-section', start: 'top bottom', end: 'bottom top', scrub: 1 }, x: -100, ease: 'none' });

// Navbar & Menu Mobile
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => { header.classList.toggle('scrolled', window.scrollY > 60); });
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        document.getElementById('mobileMenu').classList.remove('open');
    });
});
document.getElementById('mobileMenuBtn').addEventListener('click', () => document.getElementById('mobileMenu').classList.toggle('open'));

// FAQ
document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('active'); i.querySelector('.faq-a').style.maxHeight = '0'; });
        if (!isActive) { item.classList.add('active'); item.querySelector('.faq-a').style.maxHeight = item.querySelector('.faq-a p').scrollHeight + 40 + 'px'; }
    });
});

// Bento Grid: Pipeline Animation
let currentActiveNode = 0;
setInterval(() => {
    document.querySelectorAll('.p-node').forEach((node, i) => {
        if (i === currentActiveNode) node.classList.add('active');
        else node.classList.remove('active');
    });
    currentActiveNode = (currentActiveNode + 1) % 4;
}, 1200);

// Lightbox da Logo
const logoTrigger = document.getElementById('logoTrigger');
const logoLightbox = document.getElementById('logoLightbox');
if (logoTrigger && logoLightbox) {
    logoTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        logoLightbox.classList.add('active');
    });
    logoLightbox.addEventListener('click', () => {
        logoLightbox.classList.remove('active');
    });
}

// ================= CHATBOT WIDGET & N8N INTEGRATION =================

// Elementos do Chat
const chatInput = document.querySelector('.chat-input-area textarea');
const chatSendBtn = document.querySelector('.chat-send-btn');
const chatBody = document.querySelector('.chat-body');
const chatWindowObj = document.getElementById('chatWindow');
const chatHeaderObj = document.querySelector('.chat-header');

// Faz o textarea crescer automaticamente enquanto o usuário digita
chatInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// Eventos de Envio (Enter envia, Shift+Enter pula linha)
chatSendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); // Impede de pular linha
        sendMessage();
        chatInput.style.height = 'auto'; // Reseta o tamanho após enviar
    }
});

// ====== SISTEMA DE ARRASTAR A JANELA (DRAG & DROP) ======
let isDragging = false;
let currentX, currentY, initialX, initialY;
let xOffset = 0, yOffset = 0;

chatHeaderObj.addEventListener('mousedown', dragStart);
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', dragEnd);

function dragStart(e) {
    if (e.target.id === 'closeChat') return; // Não arrasta se clicar no botão X
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;
    
    if (e.target.closest('.chat-header')) {
        isDragging = true;
        chatWindowObj.classList.add('dragging');
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX;
        yOffset = currentY;
        chatWindowObj.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(1)`;
    }
}

function dragEnd(e) {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
    chatWindowObj.classList.remove('dragging');
}

// Reseta a posição do chat quando ele for fechado e aberto novamente
document.getElementById('chatButton').addEventListener('click', () => {
    chatWindowObj.classList.toggle('open');
    if (!chatWindowObj.classList.contains('open')) {
        setTimeout(() => {
            xOffset = 0; yOffset = 0;
            chatWindowObj.style.transform = ''; // Volta pro lugar original
        }, 350); // Aguarda a animação de fechar
    }
});

// Abrir chat pelo botão do menu superior
const btnTestarIA = document.getElementById('btnTestarIA');
if (btnTestarIA) {
    btnTestarIA.addEventListener('click', (e) => {
        e.preventDefault();
        chatWindowObj.classList.add('open');
    });
}

document.getElementById('closeChat').addEventListener('click', () => {
    chatWindowObj.classList.remove('open');
    setTimeout(() => {
        xOffset = 0; yOffset = 0;
        chatWindowObj.style.transform = '';
    }, 350);
});

// ====== INTEGRAÇÃO COM N8N ======
// 🔴 ATENÇÃO: Confirme se este é o link correto do seu n8n
const webhookUrl = "https://confluxia.app.n8n.cloud/webhook/conflux-chat-webhook";
const sessionID = Math.random().toString(36).substring(2, 15);

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    msgDiv.innerHTML = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight; // Rola para o fim
}

async function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Limpa o input e exibe a mensagem
    chatInput.value = '';
    chatInput.style.height = 'auto'; // Reseta o tamanho da caixa
    addMessage(text, 'user');

    // Exibe o "Digitando..."
    const typingId = 'typing-' + Date.now();
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot');
    typingDiv.id = typingId;
    typingDiv.innerHTML = '<i>Digitando...</i>';
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    // Envia para o n8n
    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sessionId: sessionID,
                chatInput: text
            })
        });

        const data = await response.json();
        document.getElementById(typingId).remove();
        
        if (data && data.output) {
            addMessage(data.output, 'bot');
        } else {
            addMessage("Desculpe, ocorreu um erro ao processar sua resposta.", 'bot');
        }

    } catch (error) {
        console.error("Erro na comunicação com a IA:", error);
        document.getElementById(typingId).remove();
        addMessage("Nossos servidores estão indisponíveis no momento. Por favor, tente novamente.", 'bot');
    }
}