import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getDetailCopy } from '../detail/copy';
import {
  ComponentCode, ComponentDetailLayout, ComponentExamples, ComponentInspector, ComponentPlayground, ComponentVariants,
  InspectorGroup,
} from '../detail';
import { GummyLab } from '../gummy/GummyLab';
import { SelectControl, ToggleControl } from '../inspector';
import { Slider, SLIDER_INTERACTION_DEFAULTS } from '../ui';
import type { SliderVariant } from '../ui';
import { getCopy } from './copy';
import { NumberField, TextField } from './Fields';
import { IconTip } from './IconTip';
import { PRESETS, matchPreset, type LiquidConfig, type PresetId } from './presets';
import { buildJson, buildSnippet, type Interaction, type PlaygroundProps, type SliderValue } from './snippet';
import styles from './SliderDetail.module.css';

const variantDefaults = (demo: Record<SliderVariant, string>): Record<SliderVariant, PlaygroundProps> => ({
  default: { variant: 'default', label: demo.default, unit: '%', min: 0, max: 100, step: 1, value: 55, disabled: false, accent: false, locked: [false, false] },
  range: { variant: 'range', label: demo.range, unit: '€', min: 0, max: 1000, step: 1, value: [250, 750], disabled: false, accent: false, locked: [false, false] },
  bipolar: { variant: 'bipolar', label: demo.bipolar, unit: '%', min: -100, max: 100, step: 1, value: 25, disabled: false, accent: false, locked: [false, false] },
});
const INTERACTION: Interaction = { ...SLIDER_INTERACTION_DEFAULTS };
const UNITS = ['', '%', 'px', '€', '°', 'ms', 's'];
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Copies text and reports success for a moment. */
function useCopied() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    });
  };
  return [copied, copy] as const;
}

const SliderDetail = () => {
  const { language } = useLanguage();
  const t = getCopy(language);

  const [config, setConfig] = useState<LiquidConfig>({ ...PRESETS.magma });
  const VARIANT_DEFAULTS = variantDefaults(t.demo);
  const [props, setProps] = useState<PlaygroundProps>(VARIANT_DEFAULTS.default);
  const [interaction, setInteraction] = useState<Interaction>(INTERACTION);
  const [sliderKey, setSliderKey] = useState(0);
  const [configCopied, copyConfig] = useCopied();

  const velocityEl = useRef<HTMLSpanElement>(null);
  const curvatureEl = useRef<HTMLSpanElement>(null);

  // Real simulation values, written straight to the DOM: no React render per frame.
  const onLiquidUpdate = useCallback(({ velocity, curvature }: { velocity: number; curvature: number }) => {
    if (velocityEl.current) velocityEl.current.textContent = String(Math.round(velocity));
    if (curvatureEl.current) curvatureEl.current.textContent = curvature.toFixed(1);
  }, []);

  const reset = () => {
    setConfig({ ...PRESETS.magma });
    setProps(VARIANT_DEFAULTS.default);
    setInteraction(INTERACTION);
    setSliderKey((k) => k + 1); // a fresh slider: initial value, physics at rest
    onLiquidUpdate({ velocity: 0, curvature: 0 });
  };

  const selectVariant = (variant: SliderVariant) => {
    setProps({ ...VARIANT_DEFAULTS[variant], accent: props.accent, disabled: props.disabled });
  };
  const patch = (next: Partial<PlaygroundProps>) => setProps((p) => ({ ...p, ...next }));
  const setBounds = (key: 'min' | 'max', n: number) => {
    const min = key === 'min' ? n : props.min;
    const max = key === 'max' ? n : props.max;
    if (!(max > min)) return;
    const fit = (v: number) => clamp(v, min, max);
    patch({ [key]: n, value: Array.isArray(props.value) ? [fit(props.value[0]), fit(props.value[1])] : fit(props.value) });
  };
  const setInteractionFlag = (key: keyof Interaction) => (on: boolean) => setInteraction((i) => ({ ...i, [key]: on }));
  const setLiquid = <K extends keyof LiquidConfig>(key: K) => (value: LiquidConfig[K]) => setConfig((c) => ({ ...c, [key]: value }));
  const matched = matchPreset(config);

  const range = props.variant === 'range';
  const rangeValue = Array.isArray(props.value) ? props.value : [props.min, props.max];
  const labelOf = (key: keyof typeof t.interactions) => t.interactions[key];

  const code = buildSnippet(props, interaction, config);

  const playgroundActions = (
    <>
      <IconTip label={configCopied ? t.copied : t.copyConfig} onClick={() => copyConfig(buildJson(props, interaction, config))}>
        {configCopied ? <Check /> : <Copy />}
      </IconTip>
    </>
  );

  return (
    <ComponentDetailLayout
      id="slider"
      description={t.lede}
      seoTitle={t.seoTitle}
      seoDescription={t.seoDesc}
      playground={
        <ComponentPlayground
          label={t.canvas}
          actions={playgroundActions}
          footer={
            <dl className={styles.metrics}>
              <div><dt>{t.velocity}</dt><dd><span ref={velocityEl}>0</span> <small>px/s</small></dd></div>
              <div><dt>{t.curvature}</dt><dd><span ref={curvatureEl}>0.0</span> <small>px</small></dd></div>
            </dl>
          }
          inspector={
            <ComponentInspector title={getDetailCopy(language).inspector} onReset={reset}>
              <InspectorGroup title={t.sections.appearance} defaultOpen>
                <SelectControl
                  label={t.sections.variant}
                  options={(['default', 'range', 'bipolar'] as const).map((v) => ({ value: v, label: t.variantNames[v] }))}
                  value={props.variant}
                  onChange={selectVariant}
                />
                <TextField label={t.fields.label} value={props.label} onChange={(label) => patch({ label })} />
                <SelectControl
                  compact
                  label={t.fields.unit}
                  options={UNITS.map((u) => ({ value: u, label: u || t.fields.noUnit }))}
                  value={props.unit}
                  onChange={(unit) => patch({ unit })}
                />
                <ToggleControl label={t.fields.disabled} checked={props.disabled} onChange={(disabled) => patch({ disabled })} />
                <ToggleControl label={t.interactions.lockable} checked={interaction.lockable} onChange={(on) => { setInteractionFlag('lockable')(on); if (!on) patch({ locked: [false, false] }); }} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.liquid} defaultOpen>
                <ToggleControl label={t.liquidProps.liquid} checked={config.liquid} onChange={setLiquid('liquid')} />
                <SelectControl customLabel={t.custom} label={t.preset} options={(Object.keys(PRESETS) as PresetId[]).map((id) => ({ value: id, label: t.presetNames[id] }))} value={(matched ?? 'none') as PresetId} onChange={(id) => setConfig({ ...PRESETS[id] })} />
              </InspectorGroup>

              <InspectorGroup title={t.sections.advanced}>
                <p className={styles.subhead}>{t.sections.values}</p>
                <NumberField label={t.fields.min} value={props.min} onChange={(n) => setBounds('min', n)} />
                <NumberField label={t.fields.max} value={props.max} onChange={(n) => setBounds('max', n)} />
                <NumberField label={t.fields.step} value={props.step} onChange={(n) => n > 0 && patch({ step: n })} />
                {range ? (
                  <>
                    <NumberField label={t.fields.valueMin} value={rangeValue[0]} onChange={(n) => patch({ value: [clamp(n, props.min, rangeValue[1]), rangeValue[1]] })} />
                    <NumberField label={t.fields.valueMax} value={rangeValue[1]} onChange={(n) => patch({ value: [rangeValue[0], clamp(n, rangeValue[0], props.max)] })} />
                  </>
                ) : (
                  <NumberField label={t.fields.value} value={props.value as number} onChange={(n) => patch({ value: clamp(n, props.min, props.max) })} />
                )}
                <ToggleControl label={t.accent} checked={props.accent} onChange={(accent) => patch({ accent })} />

                <p className={styles.subhead}>{t.sections.physics}</p>
                <Slider label={t.liquidProps.amplitude} unit="px" min={0} max={80} step={1} value={config.amplitude} onValueChange={setLiquid('amplitude')} />
                <Slider label={t.liquidProps.viscosity} min={0} max={1} step={0.01} value={config.viscosity} onValueChange={setLiquid('viscosity')} />
                <Slider label={t.liquidProps.stiffness} min={30} max={500} step={5} value={config.stiffness} onValueChange={setLiquid('stiffness')} />
                <Slider label={t.liquidProps.damping} min={1} max={50} step={1} value={config.damping} onValueChange={setLiquid('damping')} />
                <Slider label={t.liquidProps.mass} min={0.1} max={3} step={0.1} value={config.mass} onValueChange={setLiquid('mass')} />
                <Slider label={t.liquidProps.velocityRef} unit="px/s" min={80} max={1600} step={10} value={config.velocityRef} onValueChange={setLiquid('velocityRef')} />

                <p className={styles.subhead}>{t.sections.interaction}</p>
                {(Object.keys(SLIDER_INTERACTION_DEFAULTS) as (keyof Interaction)[]).filter((k) => k !== 'lockable').map((k) => (
                  <ToggleControl key={k} label={labelOf(k)} checked={interaction[k]} onChange={setInteractionFlag(k)} />
                ))}

              </InspectorGroup>
            </ComponentInspector>
          }
        >
          <div className={styles.sliderBox}>
            <Slider
              key={`${sliderKey}-${props.variant}-${props.min}-${props.max}-${props.step}`}
              {...({ ...interaction, ...config } as object)}
              variant={props.variant as 'default'}
              edgeLabels={t.edges}
              lockLabel={t.interactions.lock}
              unlockLabel={t.interactions.unlock}
              label={props.label}
              unit={props.unit || undefined}
              min={props.min}
              max={props.max}
              step={props.step}
              disabled={props.disabled}
              accent={props.accent}
              {...({
                locked: range ? props.locked : props.locked[0],
                onLockedChange: (v: boolean | [boolean, boolean]) => patch({ locked: Array.isArray(v) ? v : [v, v] }),
              } as object)}
              value={props.value as number}
              onValueChange={(v: SliderValue) => patch({ value: v })}
              onLiquidUpdate={onLiquidUpdate}
            />
          </div>
        </ComponentPlayground>
      }
      code={<ComponentCode code={code} />}
      variants={
        <ComponentVariants
          items={[
            { name: t.variantNames.default, node: <Slider label={t.demo.default} unit="%" defaultValue={55} /> },
            { name: t.variantNames.range, node: <Slider variant="range" edgeLabels={t.edges} label={t.demo.range} unit="€" min={0} max={1000} defaultValue={[250, 750]} /> },
            { name: t.variantNames.bipolar, node: <Slider variant="bipolar" label={t.demo.bipolar} unit="%" min={-100} max={100} defaultValue={25} /> },
          ]}
        />
      }
      examples={<ComponentExamples><GummyLab /></ComponentExamples>}
    />
  );
};

// A fresh playground when the language changes, so labels and defaults follow it.
export const SliderDetailPage = () => <SliderDetail key={useLanguage().language} />;
