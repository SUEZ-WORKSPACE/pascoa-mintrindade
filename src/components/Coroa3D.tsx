"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { nivelAudio } from "@/lib/audio";

// Gerador pseudo-aleatório determinístico: a coroa é sempre a mesma.
function semente(s: number) {
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function texturaHalo() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(255,214,150,0.55)");
  grad.addColorStop(0.35, "rgba(214,150,70,0.18)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Casca dos ramos: fibras longitudinais, como capim seco entrançado.
function texturaCasca() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#6b4a2c";
  g.fillRect(0, 0, 512, 64);
  const r = semente(7);
  for (let i = 0; i < 520; i++) {
    const y = r() * 64;
    const claro = r() > 0.5;
    g.strokeStyle = claro
      ? `rgba(196,150,96,${0.08 + r() * 0.22})`
      : `rgba(30,18,10,${0.1 + r() * 0.3})`;
    g.lineWidth = 0.6 + r() * 1.6;
    g.beginPath();
    const x = r() * 512;
    g.moveTo(x, y);
    g.lineTo(x + 30 + r() * 120, y + (r() - 0.5) * 3);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(18, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function construirCoroa() {
  const grupo = new THREE.Group();
  const r = semente(2027);
  const R = 1.55;
  const casca = texturaCasca();

  const materialRamo = new THREE.MeshStandardMaterial({
    map: casca,
    bumpMap: casca,
    bumpScale: 0.6,
    roughness: 0.82,
    metalness: 0.02,
    color: 0xffffff,
  });

  const curvas: THREE.CatmullRomCurve3[] = [];
  const fios = 9;

  for (let f = 0; f < fios; f++) {
    const voltas = 3 + Math.floor(r() * 4); // quantas vezes o ramo se enrola à volta do anel
    const fase = r() * Math.PI * 2;
    const amp = 0.1 + r() * 0.12;
    const ampY = 0.08 + r() * 0.1;
    const pontos: THREE.Vector3[] = [];
    const n = 160;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const torcao = voltas * t + fase;
      const ruido = Math.sin(t * 11 + f) * 0.025 + Math.sin(t * 23 + f * 3) * 0.012;
      const raio = R + Math.cos(torcao) * amp + ruido;
      const y = Math.sin(torcao) * ampY + Math.sin(t * 2 + f) * 0.04;
      pontos.push(new THREE.Vector3(Math.cos(t) * raio, y, Math.sin(t) * raio));
    }
    const curva = new THREE.CatmullRomCurve3(pontos, true, "catmullrom", 0.5);
    curvas.push(curva);
    const espessura = 0.022 + r() * 0.026;
    const geo = new THREE.TubeGeometry(curva, 520, espessura, 7, true);
    const tom = 0.72 + r() * 0.4;
    const mat = materialRamo.clone();
    mat.color = new THREE.Color(tom, tom * 0.92, tom * 0.82);
    grupo.add(new THREE.Mesh(geo, mat));
  }

  // Espinhos: cones finos, a apontar para fora com variação.
  const espinhoGeo = new THREE.ConeGeometry(0.016, 0.24, 6, 1);
  espinhoGeo.translate(0, 0.12, 0);
  const cores = new Float32Array(espinhoGeo.attributes.position.count * 3);
  const pos = espinhoGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const k = THREE.MathUtils.clamp(pos.getY(i) / 0.24, 0, 1);
    // da base castanha à ponta clara, seca
    cores[i * 3] = 0.42 + k * 0.45;
    cores[i * 3 + 1] = 0.28 + k * 0.38;
    cores[i * 3 + 2] = 0.17 + k * 0.28;
  }
  espinhoGeo.setAttribute("color", new THREE.BufferAttribute(cores, 3));
  const espinhoMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.6,
    metalness: 0.05,
  });

  const porFio = 34;
  const total = curvas.length * porFio;
  const espinhos = new THREE.InstancedMesh(espinhoGeo, espinhoMat, total);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const cima = new THREE.Vector3(0, 1, 0);
  let idx = 0;
  for (const curva of curvas) {
    for (let i = 0; i < porFio; i++) {
      const u = (i + r() * 0.8) / porFio;
      const p = curva.getPointAt(u);
      const tangente = curva.getTangentAt(u);
      const fora = new THREE.Vector3(p.x, 0, p.z).normalize();
      const dir = new THREE.Vector3()
        .addScaledVector(fora, 0.6 + r() * 0.6)
        .add(new THREE.Vector3((r() - 0.5) * 1.6, (r() - 0.35) * 1.8, (r() - 0.5) * 1.6));
      // os espinhos crescem perpendiculares ao ramo
      dir.addScaledVector(tangente, -dir.dot(tangente)).normalize();
      q.setFromUnitVectors(cima, dir);
      const escala = 0.55 + r() * 0.75;
      m.compose(p, q, new THREE.Vector3(escala, escala, escala));
      espinhos.setMatrixAt(idx++, m);
    }
  }
  grupo.add(espinhos);
  return grupo;
}

// Poeira de luz e bokeh, nas cores do livreto (azul, verde, ouro).
function construirParticulas() {
  const n = 520;
  const r = semente(33);
  const posicoes = new Float32Array(n * 3);
  const tamanhos = new Float32Array(n);
  const cores = new Float32Array(n * 3);
  const paleta = [
    new THREE.Color("#f2c97a"),
    new THREE.Color("#f2c97a"),
    new THREE.Color("#f2c97a"),
    new THREE.Color("#5b74ff"),
    new THREE.Color("#7fc25a"),
  ];
  for (let i = 0; i < n; i++) {
    posicoes[i * 3] = (r() - 0.5) * 14;
    posicoes[i * 3 + 1] = (r() - 0.5) * 9;
    posicoes[i * 3 + 2] = (r() - 0.5) * 8 - 1.5;
    const bokeh = r() < 0.06;
    tamanhos[i] = bokeh ? 60 + r() * 120 : 3 + r() * 9;
    const c = bokeh ? paleta[Math.floor(r() * paleta.length)] : paleta[0];
    cores[i * 3] = c.r;
    cores[i * 3 + 1] = c.g;
    cores[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(posicoes, 3));
  geo.setAttribute("tamanho", new THREE.BufferAttribute(tamanhos, 1));
  geo.setAttribute("cor", new THREE.BufferAttribute(cores, 3));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTempo: { value: 0 }, uPixel: { value: 1 }, uLuz: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float tamanho;
      attribute vec3 cor;
      uniform float uTempo;
      uniform float uPixel;
      varying vec3 vCor;
      varying float vGrande;
      void main() {
        vec3 p = position;
        p.y += mod(uTempo * 0.06 + position.x * 0.37, 9.0) - 4.5 - position.y * 0.0;
        p.x += sin(uTempo * 0.2 + position.y) * 0.15;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = tamanho * uPixel / -mv.z;
        vCor = cor;
        vGrande = step(40.0, tamanho);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLuz;
      varying vec3 vCor;
      varying float vGrande;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float pequeno = smoothstep(0.5, 0.0, d);
        float disco = smoothstep(0.5, 0.42, d) * 0.55 + smoothstep(0.5, 0.47, d) * 0.25;
        float a = mix(pequeno * 0.9, disco * 0.16, vGrande);
        if (a < 0.003) discard;
        gl_FragColor = vec4(vCor * uLuz, a);
      }
    `,
  });
  return new THREE.Points(geo, mat);
}

export default function Coroa3D({ className, ativo = true }: { className?: string; ativo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const ativoRef = useRef(ativo);
  useEffect(() => {
    ativoRef.current = ativo;
  }, [ativo]);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      host.dataset.semWebgl = "1";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    const cena = new THREE.Scene();
    const camara = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camara.position.set(0, 2.1, 7.2);
    camara.lookAt(0, 0, 0);

    // Luz: madrugada. Frio por cima, ouro quente a nascer por trás.
    cena.add(new THREE.HemisphereLight(0x2a3a8a, 0x120806, 0.9));
    const chave = new THREE.DirectionalLight(0xffd59a, 2.4);
    chave.position.set(3, 4, 3);
    cena.add(chave);
    const contraluz = new THREE.DirectionalLight(0xff8a3a, 3.2);
    contraluz.position.set(-2, -1, -4);
    cena.add(contraluz);
    const centro = new THREE.PointLight(0xffc56e, 6, 6, 1.6);
    centro.position.set(0, 0.3, 0);
    cena.add(centro);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: texturaHalo(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    halo.scale.set(7.5, 7.5, 1);
    halo.position.set(0, 0.2, -1.2);
    cena.add(halo);

    const coroa = construirCoroa();
    coroa.rotation.x = 0.12;
    cena.add(coroa);

    const particulas = construirParticulas();
    cena.add(particulas);
    const matP = particulas.material as THREE.ShaderMaterial;

    const alvo = { x: 0, y: 0 };
    const atual = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      alvo.x = (e.clientX / window.innerWidth - 0.5) * 2;
      alvo.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const ajustar = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      camara.aspect = w / h;
      // em ecrãs estreitos, afastar a câmara para a coroa caber
      camara.position.z = w / h < 0.8 ? 13.5 : 8;
      camara.updateProjectionMatrix();
      matP.uniforms.uPixel.value = (h * renderer.getPixelRatio()) / 150;
    };
    const ro = new ResizeObserver(ajustar);
    ro.observe(host);
    ajustar();

    let visivel = true;
    const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting));
    io.observe(host);

    let anterior = performance.now();
    let t = 0;
    let frame = 0;
    let som = 0;
    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!visivel || !ativoRef.current) {
        anterior = performance.now();
        return;
      }
      const agora = performance.now();
      const dt = Math.min((agora - anterior) / 1000, 0.05);
      anterior = agora;
      t += dt;

      const scroll = Math.min(window.scrollY / window.innerHeight, 1) * 0.6;
      atual.x += (alvo.x - atual.x) * 0.04;
      atual.y += (alvo.y - atual.y) * 0.04;
      som += (nivelAudio.valor - som) * 0.2;

      if (!reduzir) coroa.rotation.y += dt * 0.12 + som * dt * 0.6;
      coroa.rotation.x = 0.12 + atual.y * 0.18 + scroll * 0.5;
      coroa.rotation.z = atual.x * -0.12;
      coroa.position.y = scroll * 0.9;

      centro.intensity = 6 + som * 14 + Math.sin(t * 0.8) * 0.6;
      halo.material.opacity = 0.85 + som * 0.5 - scroll * 0.4;
      const s = 7.5 + som * 1.4;
      halo.scale.set(s, s, 1);
      matP.uniforms.uTempo.value = reduzir ? 0 : t;
      matP.uniforms.uLuz.value = 1 + som * 1.2;

      camara.position.x = atual.x * 0.35;
      camara.lookAt(0, 0.1, 0);
      renderer.render(cena, camara);
    };
    loop();
    host.dataset.pronto = "1";

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      ro.disconnect();
      io.disconnect();
      cena.traverse((o) => {
        const malha = o as THREE.Mesh;
        malha.geometry?.dispose();
        const mat = malha.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
