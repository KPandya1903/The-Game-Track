import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { useControls } from 'leva'

export default function Effects() {
  const { bloomIntensity, bloomThreshold, vignetteOffset, vignetteDarkness } = useControls('Effects', {
    bloomIntensity: { value: 2.0, min: 0, max: 5, step: 0.1 },
    bloomThreshold: { value: 0.85, min: 0, max: 2, step: 0.05 },
    vignetteOffset: { value: 0.25, min: 0, max: 1, step: 0.05 },
    vignetteDarkness: { value: 0.8, min: 0, max: 1.5, step: 0.05 },
  })

  return (
    <EffectComposer>
      <Bloom
        mipmapBlur
        luminanceThreshold={bloomThreshold}
        luminanceSmoothing={0.4}
        intensity={bloomIntensity}
        levels={6}
      />
      <Vignette offset={vignetteOffset} darkness={vignetteDarkness} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}
