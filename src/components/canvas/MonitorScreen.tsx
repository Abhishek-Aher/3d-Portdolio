import React from "react";
import { useLoader } from "@react-three/fiber";
import { Texture, TextureLoader } from "three";
import { Html } from "@react-three/drei";

interface ProjectData {
  name: string;
  imageUrl: string;
  projectUrl: string;
  isLocal: boolean;
}

interface MonitorScreenProps {
  projects: ProjectData[];
  currentProject: number;
  onOpenProject: (url: string) => void;
}

const MonitorScreen: React.FC<MonitorScreenProps> = ({
  projects,
  currentProject,
  onOpenProject,
}) => {
  const idx = currentProject % projects.length;
  const project = projects[idx];

  const texture = useLoader(TextureLoader, project.imageUrl) as Texture;

  return (
    <group position={[0, 0.5, 0.15]} rotation={[0, 0, 0]}>
      <mesh>
        <planeGeometry args={[2.4, 1.6]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      <Html
        position={[0, -1, 0.1]}
        center
        style={{ cursor: "pointer", userSelect: "none" }}
        onClick={() => onOpenProject(project.projectUrl)}
      >
        <div
          style={{
            background: "rgba(233, 69, 96, 0.9)",
            color: "white",
            padding: "8px 20px",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          OPEN PROJECT
        </div>
      </Html>
    </group>
  );
};

export default MonitorScreen;
export type { ProjectData };