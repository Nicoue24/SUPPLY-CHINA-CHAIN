
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

interface Globe3DProps {
  size?: number;
}

interface HubData {
  id: string;
  name: string;
  lat: number;
  lng: number;
  stats: string;
  status: string;
}

const HUBS: HubData[] = [
  { id: 'shenzhen', name: 'Shenzhen Hub', lat: 22.54, lng: 114.05, stats: '800+ Usines Audités', status: 'Opérationnel' },
  { id: 'shanghai', name: 'Shanghai Port', lat: 31.23, lng: 121.47, stats: '1.2M TEU/an', status: 'Flux Intense' },
  { id: 'paris', name: 'Paris Logistics', lat: 48.85, lng: 2.35, stats: 'Distribution Europe', status: 'Réception' },
  { id: 'hongkong', name: 'HK Global Gate', lat: 22.31, lng: 114.16, stats: 'Siège Administratif', status: 'Actif' },
  { id: 'ningbo', name: 'Ningbo-Zhoushan', lat: 29.86, lng: 121.54, stats: 'Leader Fret Maritime', status: 'Optimisé' },
];

const Globe3D: React.FC<Globe3DProps> = ({ size = 400 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const requestRef = useRef<number | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const isVisible = useRef(true);
  const [selectedHub, setSelectedHub] = useState<HubData | null>(null);

  const animationTargetPos = useRef<THREE.Vector3 | null>(null);

  const latLngToVector3 = (lat: number, lng: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  };

  const handleHubClick = (hub: HubData) => {
    setSelectedHub(hub);
    const target = latLngToVector3(hub.lat, hub.lng, 3.5); 
    animationTargetPos.current = target;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const isMobile = window.innerWidth < 768;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 100);
    camera.position.z = 7.5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: !isMobile, 
      alpha: true,
      powerPreference: "high-performance",
    });
    
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 1.5));
    rendererRef.current = renderer;
    containerRef.current.appendChild(renderer.domElement);
    
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; 
    controls.minDistance = 7.5; 
    controls.maxDistance = 7.5; 
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8; 
    controlsRef.current = controls;

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Mutualisation des géométries et matériaux pour les hubs
    const dotGeo = new THREE.SphereGeometry(0.015, isMobile ? 6 : 12, isMobile ? 6 : 12);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xe0f83e });
    const haloGeo = new THREE.RingGeometry(0.02, 0.03, isMobile ? 12 : 24);
    
    const hubPoints = new THREE.Group();
    HUBS.forEach(hub => {
      const pos = latLngToVector3(hub.lat, hub.lng, 1.01);
      
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      hubPoints.add(dot);

      const haloMat = new THREE.MeshBasicMaterial({ 
        color: 0xe0f83e, 
        transparent: true, 
        opacity: 0.5, 
        side: THREE.DoubleSide 
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(pos.clone().multiplyScalar(1.001));
      halo.lookAt(new THREE.Vector3(0,0,0));
      halo.userData = { isHalo: true, scale: 1 };
      hubPoints.add(halo);
    });
    mainGroup.add(hubPoints);

    const textureLoader = new THREE.TextureLoader();
    const landMask = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-topology.png');
    landMask.minFilter = THREE.LinearFilter; // Plus performant que mipmap pour les masques simples

    const globeMat = new THREE.ShaderMaterial({
      uniforms: {
        tMask: { value: landMask },
        uSunPos: { value: new THREE.Vector3(-5, 3, 5).normalize() },
        cOcean: { value: new THREE.Color(0x050a25) },
        cLand: { value: new THREE.Color(0x7c3aed) },
        cAccent: { value: new THREE.Color(0xe0f83e) },
        cAtmo: { value: new THREE.Color(0xc4b5fd) }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewVec;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewVec = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D tMask;
        uniform vec3 uSunPos;
        uniform vec3 cOcean;
        uniform vec3 cLand;
        uniform vec3 cAccent;
        uniform vec3 cAtmo;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewVec;
        void main() {
          float mask = texture2D(tMask, vUv).r;
          float dotSun = max(dot(vNormal, uSunPos), 0.0);
          float fresnel = pow(1.0 - max(dot(vNormal, vViewVec), 0.0), 3.0);
          float landFactor = smoothstep(0.01, 0.03, mask);
          vec3 landColor = mix(cLand, cLand * 1.6, mask);
          vec3 col = mix(cOcean, landColor, landFactor);
          float edge = smoothstep(0.0, 0.02, mask) * (1.0 - smoothstep(0.02, 0.06, mask));
          col += cAccent * edge * 0.9;
          col = col * (dotSun + 0.35); 
          col += cAtmo * fresnel * 0.5;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });

    const segments = isMobile ? 48 : 96;
    const globeGeo = new THREE.SphereGeometry(1, segments, segments);
    const globe = new THREE.Mesh(globeGeo, globeMat);
    mainGroup.add(globe);

    const clock = new THREE.Clock();
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      if (!isVisible.current) return;

      const time = clock.getElapsedTime();
      
      if (animationTargetPos.current) {
        camera.position.lerp(animationTargetPos.current, 0.05);
        if (camera.position.distanceTo(animationTargetPos.current) < 0.01) {
          animationTargetPos.current = null;
        }
      }

      hubPoints.children.forEach(child => {
        if (child.userData.isHalo) {
          const s = 1 + Math.sin(time * 3) * 0.3;
          child.scale.setScalar(s);
          (child.material as THREE.MeshBasicMaterial).opacity = 0.6 - (Math.sin(time * 3) * 0.2);
        }
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseClick = (event: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(hubPoints.children);

      if (intersects.length > 0) {
        const clickedPos = intersects[0].point;
        let closest = HUBS[0];
        let minDist = Infinity;
        HUBS.forEach(h => {
          const v = latLngToVector3(h.lat, h.lng, 1.01);
          const d = v.distanceTo(clickedPos);
          if (d < minDist) {
            minDist = d;
            closest = h;
          }
        });
        handleHubClick(closest);
      }
    };

    containerRef.current.addEventListener('click', onMouseClick);

    return () => {
      observer.disconnect();
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      
      // Nettoyage rigoureux
      containerRef.current?.removeEventListener('click', onMouseClick);
      
      hubPoints.children.forEach(child => {
        if ((child as THREE.Mesh).material) {
          const mat = (child as THREE.Mesh).material;
          if (Array.isArray(mat)) mat.forEach(m => m.dispose());
          else mat.dispose();
        }
      });

      dotGeo.dispose();
      dotMat.dispose();
      haloGeo.dispose();
      globeGeo.dispose();
      globeMat.dispose();
      landMask.dispose();
      
      if (rendererRef.current) {
        rendererRef.current.dispose();
        rendererRef.current.forceContextLoss();
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [size]);

  return (
    <div className="relative group/globe cursor-pointer">
      <div 
        ref={containerRef} 
        className="flex items-center justify-center select-none smooth-gpu" 
        style={{ width: size, height: size }} 
      />
      
      {selectedHub && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex items-center justify-center">
          <div className="bg-black/80 backdrop-blur-xl border border-[#e0f83e]/30 p-4 rounded-2xl pointer-events-auto animate-fadeIn shadow-2xl max-w-[200px]">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-[#e0f83e] font-bold text-xs brand-font uppercase">{selectedHub.name}</h4>
              <button onClick={() => setSelectedHub(null)} className="text-white/40 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <p className="text-white text-[10px] mb-1 font-semibold">{selectedHub.stats}</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#e0f83e] rounded-full animate-pulse"></span>
              <span className="text-white/60 text-[8px] uppercase tracking-wider">{selectedHub.status}</span>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/5 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 opacity-0 group-hover/globe:opacity-100 transition-opacity pointer-events-none">
        <p className="text-[8px] text-white/50 uppercase tracking-[0.2em] font-bold">Cliquez sur un hub • Rotation active</p>
      </div>
    </div>
  );
};

export default Globe3D;
