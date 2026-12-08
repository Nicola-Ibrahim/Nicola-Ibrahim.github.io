'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Adapted from the approved landing concept's single-pass black-hole renderer.
const fragmentShader = `
  precision highp float;

  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uCompact;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float amplitude = 0.52;
    float value = 0.0;
    for (int octave = 0; octave < 5; octave++) {
      value += amplitude * noise(p);
      p = mat2(1.6, -1.2, 1.2, 1.6) * p + vec2(3.1, 7.7);
      amplitude *= 0.5;
    }
    return value;
  }

  float gaussian(float x, float width) {
    return exp(-pow(x / width, 2.0));
  }

  vec3 accretionDisk(vec2 q, float farSide) {
    float radius = length(vec2(q.x, q.y / 0.235));
    float angle = atan(q.y / 0.235, q.x);
    vec2 turbulenceUv = vec2(radius * 9.5, (angle - uTime * 0.13) * 5.0);
    float turbulence = fbm(turbulenceUv + vec2(0.0, radius * 3.0));
    float fineTurbulence = fbm(vec2(radius * 27.0, (angle - uTime * 0.11) * 14.0) + turbulence * 2.7);
    float bands = 0.40 + 0.60 * pow(0.5 + 0.5 * sin(radius * 33.0 + turbulence * 9.0 + angle * 1.6), 2.0);
    float edgeFade = smoothstep(1.05, 1.28, radius) * (1.0 - smoothstep(2.35, 3.8, radius));
    float heat = exp(-(radius - 1.08) * 1.5);
    float doppler = 0.67 + 0.58 * smoothstep(-1.0, 1.0, -q.x);
    float gas = edgeFade * (0.22 + 0.78 * turbulence) * (0.27 + 0.73 * fineTurbulence) * bands;
    vec3 color = mix(vec3(0.16, 0.27, 0.39), vec3(0.98, 0.48, 0.20), clamp(heat * 1.9, 0.0, 1.0));
    color = mix(color, vec3(1.0, 0.88, 0.65), heat * heat * 0.72);
    float innerBand = gaussian(radius - 1.28, 0.13) * (0.4 + 0.6 * turbulence);
    return color * gas * (2.5 + farSide * 0.35) * doppler
      + vec3(1.0, 0.62, 0.31) * innerBand * edgeFade * doppler * 0.55;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float aspect = uResolution.x / uResolution.y;
    vec2 point = (gl_FragCoord.xy - uResolution * 0.5) / uResolution.y;
    vec2 center = vec2(mix(aspect * 0.235, 0.0, uCompact), 0.035);
    float size = 0.158;
    vec2 q = (point - center) / size;
    float rotation = 0.15;
    q = mat2(cos(rotation), -sin(rotation), sin(rotation), cos(rotation)) * q;
    float radius = length(q);

    vec3 color = vec3(0.0235, 0.0392, 0.0706);
    float cloudNoise = fbm(point * 3.7 + vec2(1.2, 8.0));
    float cloud = pow(cloudNoise, 2.0) * exp(-dot(q * vec2(0.24, 0.38), q * vec2(0.24, 0.38)) * 0.65);
    color += cloud * vec3(0.085, 0.102, 0.16);
    color += vec3(0.022, 0.035, 0.060) * gaussian(radius - 2.6, 2.2);

    vec2 starUv = uv * vec2(300.0 * aspect, 300.0);
    vec2 starCell = floor(starUv);
    vec2 starOffset = fract(starUv) - 0.5;
    float starSeed = hash(starCell);
    float star = step(0.992, starSeed) * exp(-dot(starOffset, starOffset) * 45.0)
      * (0.6 + 0.4 * sin(starSeed * 74.0 + uTime * 0.1));
    color += star * vec3(0.34, 0.45, 0.56);

    float ambient = gaussian(radius - 1.3, 0.80);
    color += ambient * vec3(0.084, 0.047, 0.025);
    vec3 disk = accretionDisk(q, 1.0);
    color += disk * (1.0 - smoothstep(-0.05, 0.10, q.y));
    color += disk * smoothstep(-0.03, 0.12, q.y) * 0.65;

    float angle = atan(q.y, q.x);
    float archRadius = 1.065 + 0.065 * sin(angle * 2.0 + 0.3);
    float archMask = smoothstep(-0.12, 0.25, q.y);
    float archTexture = 0.53 + 0.47 * fbm(vec2(angle * 20.0 - uTime * 0.4, radius * 34.0));
    float arch = gaussian(radius - archRadius, 0.040) * archMask * archTexture;
    float halo = gaussian(radius - 1.12, 0.15) * archMask;
    color += vec3(1.0, 0.63, 0.32) * (arch * 1.15 + halo * 0.22);
    color += vec3(1.0, 0.84, 0.61) * gaussian(radius - 1.032, 0.014) * archMask * 0.8;

    // The event horizon masks the far side before near-side gas is layered over it.
    color = mix(vec3(0.002, 0.003, 0.006), color, smoothstep(0.97, 1.006, radius));
    float bend = 0.12 * exp(-q.x * q.x * 1.4);
    vec2 frontPoint = vec2(q.x, q.y + bend - 0.015);
    vec3 foregroundDisk = accretionDisk(frontPoint, 0.0);
    float nearSide = 1.0 - smoothstep(-0.11, 0.055, q.y);
    color += foregroundDisk * nearSide;

    float photonRing = gaussian(radius - 1.009, 0.013) * (0.24 + 0.76 * archMask);
    color += vec3(1.0, 0.76, 0.49) * photonRing * 0.68;
    color += vec3(0.10, 0.055, 0.025) * gaussian(radius - 1.10, 0.19) * (0.35 + 0.65 * archMask);
    float grain = (hash(gl_FragCoord.xy + floor(uTime * 4.0)) - 0.5) * 0.009;
    color += grain;
    color = vec3(1.0) - exp(-color * 1.20);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function BlackholeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.dataset.renderMode = 'loading';

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'low-power',
      });
    } catch {
      container.dataset.renderMode = 'fallback';
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uResolution: { value: new THREE.Vector2(1, 1) },
        uTime: { value: 0 },
        uCompact: { value: 0 },
      },
      vertexShader,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
    });
    const screen = new THREE.Mesh(geometry, material);
    screen.frustumCulled = false;
    scene.add(screen);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.15));
    renderer.setClearColor(0x060a12, 1);
    renderer.setSize(container.clientWidth, container.clientHeight, false);
    container.appendChild(renderer.domElement);
    container.dataset.renderMode = 'webgl';

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    let lastFrame = 0;
    let elapsed = 0;

    const renderFrame = () => renderer.render(scene, camera);
    const updateSize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      material.uniforms.uResolution.value.set(renderer.domElement.width, renderer.domElement.height);
      material.uniforms.uCompact.value = width <= 720 ? 1 : 0;
      renderFrame();
    };

    const stopAnimation = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
    };

    const animate = (timestamp: number) => {
      if (document.hidden || motionQuery.matches) {
        frameId = 0;
        lastFrame = 0;
        return;
      }

      if (lastFrame && timestamp - lastFrame >= 1000 / 30) {
        elapsed += Math.min((timestamp - lastFrame) / 1000, 0.1);
        material.uniforms.uTime.value = elapsed;
        renderFrame();
        lastFrame = timestamp;
      } else if (!lastFrame) {
        lastFrame = timestamp;
      }

      frameId = requestAnimationFrame(animate);
    };

    const updateMotion = () => {
      stopAnimation();
      if (motionQuery.matches) {
        container.dataset.renderMode = 'static';
        renderer.domElement.style.visibility = 'hidden';
      } else {
        container.dataset.renderMode = 'webgl';
        renderer.domElement.style.visibility = '';
        if (!document.hidden) frameId = requestAnimationFrame(animate);
      }
    };

    const updateVisibility = () => {
      if (document.hidden) stopAnimation();
      else if (!motionQuery.matches && !frameId) frameId = requestAnimationFrame(animate);
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      stopAnimation();
      container.dataset.renderMode = 'fallback';
      renderer.domElement.style.visibility = 'hidden';
    };

    const handleContextRestored = () => {
      renderer.domElement.style.visibility = '';
      updateSize();
      updateMotion();
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);
    window.addEventListener('resize', updateSize);
    document.addEventListener('visibilitychange', updateVisibility);
    motionQuery.addEventListener('change', updateMotion);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    updateSize();
    updateMotion();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateSize);
      document.removeEventListener('visibilitychange', updateVisibility);
      motionQuery.removeEventListener('change', updateMotion);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      stopAnimation();
      scene.remove(screen);
      geometry.dispose();
      material.dispose();
      renderer.domElement.remove();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" data-render-mode="loading" className="absolute inset-0 pointer-events-none" />;
}
