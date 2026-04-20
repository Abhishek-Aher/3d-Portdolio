import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface DesktopFoldersProps {
  projectNames: string[];
  currentProject: number;
  onSelectProject: (index: number) => void;
}

const DesktopFolders: React.FC<DesktopFoldersProps> = ({
  projectNames,
  currentProject,
  onSelectProject,
}) => {
  const folderRefs = useRef<(THREE.Mesh | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  const folderPositions = [
    [-1.5, -5, 0],
    [0, -5, 0],
    [1.5, -5, 0],
  ];

  useFrame(() => {
    folderRefs.current.forEach((ref, i) => {
      if (ref) {
        const targetScale = hovered === i ? 1.15 : currentProject === i ? 1.1 : 1;
        const targetY = hovered === i ? 0.1 : 0;
        
        ref.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        ref.position.y = THREE.MathUtils.lerp(ref.position.y, folderPositions[i][1] + targetY, 0.1);
      }
    });
  });

  const handleClick = (index: number) => {
    onSelectProject(index);
  };

  return (
    <group>
      {projectNames.map((name, index) => (
        <group key={index} position={folderPositions[index] as [number, number, number]}>
          <mesh
            ref={(el) => (folderRefs.current[index] = el)}
            onClick={() => handleClick(index)}
            onPointerEnter={() => setHovered(index)}
            onPointerLeave={() => setHovered(null)}
          >
            <boxGeometry args={[0.4, 0.3, 0.08]} />
            <meshStandardMaterial
              color={
                currentProject === index
                  ? "#e94560"
                  : hovered === index
                  ? "#ff8fa5"
                  : "#ffb703"
              }
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>

          <mesh position={[0, 0.35, 0]}>
            <boxGeometry args={[0.8, 0.08, 0.15]} />
            <meshStandardMaterial color="#fb8500" metalness={0.3} roughness={0.4} />
          </mesh>

          <Text
            position={[0, -0.3, 0.06]}
            fontSize={0.1}
            color="white"
            anchorX="center"
            anchorY="middle"
            maxWidth={0.5}
          >
            {name}
          </Text>

          {currentProject === index && (
            <pointLight
              position={[0, 0, 0.5]}
              intensity={1}
              distance={2}
              color="#e94560"
            />
          )}
        </group>
      ))}
    </group>
  );
};

export default DesktopFolders;