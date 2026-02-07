import { Environment, Lightformer } from '@react-three/drei';

const StudioLights = () => {
  return (
    <group name='lights'>
      <Environment resolution={256}>
        <group>
          <Lightformer
            form='rect'
            intensity={10}
            position={[-10, 5, -5]}
            scale={10}
          />
          <Lightformer
            form='rect'
            intensity={10}
            position={[10, 5, -5]}
            scale={10}
          />
        </group>
      </Environment>
      <spotLight
        position={[-2, 10, 5]}
        angle={0.15}
        intensity={Math.PI * 0.2}
        decay={0}
      />
      <spotLight
        position={[0, -25, 10]}
        angle={0.15}
        intensity={Math.PI * 0.2}
        decay={0}
      />
      <spotLight
        position={[0, 15, 5]}
        angle={0.15}
        intensity={Math.PI * 0.2}
        decay={0}
      />
    </group>
  );
};
export default StudioLights;
