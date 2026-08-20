import { useMemo, useState } from 'react'
import {
  Activity,
  ChevronDown,
  Flame,
  Hourglass,
  Timer,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { TestConfig } from '../api/types'
import { MAX_NUMBER_INPUT_LENGTH } from '../constants'
import { locale, t, type TranslationKey } from '../i18n'
import { cn } from '../lib/utils'
import { Badge } from './ui/badge'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible'
import { FormMessage } from './ui/form-message'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Slider } from './ui/slider'

export const VUS_MIN = 1
export const VUS_MAX = 10_000

type PresetId = 'ramp' | 'stress' | 'spike' | 'soak'

interface LoadPreset {
  id: PresetId
  icon: LucideIcon
  labelKey: TranslationKey
  descriptionKey: TranslationKey
  vus: number
  /** Seconds of ramp; the remaining `duration - rampUp` is held at `vus`. */
  rampUp: number
  duration: number
}

/**
 * The four canonical shapes, told apart by the VU ceiling and by how the ramp
 * divides the run: a long ramp into a short hold (ramp), a long ramp into a
 * heavy hold (stress), effectively no ramp at all (spike), and a modest load
 * held for an hour (soak).
 */
export const LOAD_PRESETS: LoadPreset[] = [
  {
    id: 'ramp',
    icon: TrendingUp,
    labelKey: 'setup.preset.ramp',
    descriptionKey: 'setup.preset.ramp.description',
    vus: 200,
    rampUp: 120,
    duration: 300,
  },
  {
    id: 'stress',
    icon: Flame,
    labelKey: 'setup.preset.stress',
    descriptionKey: 'setup.preset.stress.description',
    vus: 2_000,
    rampUp: 180,
    duration: 600,
  },
  {
    id: 'spike',
    icon: Zap,
    labelKey: 'setup.preset.spike',
    descriptionKey: 'setup.preset.spike.description',
    vus: 5_000,
    rampUp: 5,
    duration: 180,
  },
  {
    id: 'soak',
    icon: Hourglass,
    labelKey: 'setup.preset.soak',
    descriptionKey: 'setup.preset.soak.description',
    vus: 300,
    rampUp: 300,
    duration: 3_600,
  },
]

/** `90` becomes `1 min 30 s`, `3600` becomes `1 h`. Seconds are the only unit the API speaks. */
export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return t('setup.unit.seconds', { value: 0 })
  const total = Math.round(seconds)
  if (total < 60) return t('setup.unit.seconds', { value: total })
  if (total < 3_600) {
    const minutes = Math.floor(total / 60)
    const rest = total % 60
    const head = t('setup.unit.minutes', { value: minutes })
    return rest > 0 ? head + ' ' + t('setup.unit.seconds', { value: rest }) : head
  }
  const hours = Math.floor(total / 3_600)
  const minutes = Math.round((total % 3_600) / 60)
  const head = t('setup.unit.hours', { value: hours })
  return minutes > 0 ? head + ' ' + t('setup.unit.minutes', { value: minutes }) : head
}

/**
 * The browser ignores `maxLength` on `type="number"`, so the digit ceiling is
 * applied here instead. The DOM value is corrected in place as well: when the
 * surplus characters do not change the parsed number, React re-renders nothing
 * and the input would otherwise keep showing what was typed.
 *
 * An emptied field reads as `NaN`, kept distinct from 0 so validation can tell
 * "blank" from "zero".
 */
function readCapped(el: HTMLInputElement): number {
  const capped = el.value.slice(0, MAX_NUMBER_INPUT_LENGTH)
  if (capped !== el.value) el.value = capped
  return capped === '' ? Number.NaN : Number(capped)
}

function numberValue(value: number): number | string {
  return Number.isFinite(value) ? value : ''
}

type LoadField = 'vus' | 'rampUp' | 'duration'

interface LoadProfilePanelProps {
  vus: number
  rampUp: number
  duration: number
  onChange: (patch: Partial<TestConfig>) => void
  /** Only the errors that are already visible (field touched, or submit attempted). */
  errors: Partial<Record<LoadField, string>>
  onBlur: (field: LoadField) => void
}

export function LoadProfilePanel({
  vus,
  rampUp,
  duration,
  onChange,
  errors,
  onBlur,
}: LoadProfilePanelProps) {
  const activePreset = useMemo(
    () =>
      LOAD_PRESETS.find((p) => p.vus === vus && p.rampUp === rampUp && p.duration === duration) ??
      null,
    [vus, rampUp, duration],
  )
  const [presetsOpen, setPresetsOpen] = useState(true)

  // The slider has no empty state, so it falls back to the floor while the
  // number input beside it is mid-edit.
  const sliderValue = Math.min(Math.max(Number.isFinite(vus) ? vus : VUS_MIN, VUS_MIN), VUS_MAX)

  return (
    /*
     * `min-h-full` plus a chain of `grow` down to the chart: the column always
     * fills the panel, and any height the form does not need is handed to the
     * load-shape chart instead of being left as dead space at the bottom of the
     * card. It still grows past the panel (and scrolls) when the presets are
     * open on a short viewport.
     *
     * `grow` rather than `flex-1` on purpose — `flex-1` sets `flex-basis: 0%`,
     * which in a column whose height is only a minimum resolves against an
     * indefinite height and falls back to the item's intrinsic size. For the
     * chart that intrinsic size is width ÷ its 100:40 viewBox ratio, i.e. a
     * 400px-tall SVG. `grow` keeps `flex-basis: auto`, so each item starts at
     * its natural height and only spare space is shared out.
     */
    <div className="flex min-h-full flex-col gap-4">
      <Card className="shrink-0">
        <Collapsible open={presetsOpen} onOpenChange={setPresetsOpen}>
          {/* The whole header is the toggle, so `CardHeader` renders as the
              trigger button rather than wrapping one. */}
          <CollapsibleTrigger asChild>
            <CardHeader asChild>
              <button type="button" className="w-full cursor-pointer text-left">
                <CardTitle>
                  <Activity size={14} className="text-hidra-green" />
                  {t('setup.presets.title')}
                </CardTitle>
                <CardDescription>{t('setup.presets.description')}</CardDescription>
                <CardAction className="flex items-center gap-2">
                  {/* Names the current profile even when the section is shut.
                      Hand-tuned numbers match no preset, and there is nothing
                      useful to call that — so the badge simply drops out. */}
                  {activePreset && <Badge variant="accent">{t(activePreset.labelKey)}</Badge>}
                  <ChevronDown
                    size={16}
                    className={cn(
                      'shrink-0 text-hidra-text-dim transition-transform',
                      presetsOpen && 'rotate-180',
                    )}
                  />
                </CardAction>
              </button>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-3">
              <RadioGroup
                value={activePreset?.id ?? ''}
                onValueChange={(id) => {
                  const preset = LOAD_PRESETS.find((p) => p.id === id)
                  if (!preset) return
                  onChange({ vus: preset.vus, rampUp: preset.rampUp, duration: preset.duration })
                }}
                className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
              >
                {LOAD_PRESETS.map((preset) => {
                  const checked = activePreset?.id === preset.id
                  const Icon = preset.icon
                  return (
                    /* Tone is a branch, never two colour classes layered on top of one
                     * another: `cn` is plain clsx and would leave both in the DOM, with
                     * the winner decided by stylesheet order (see ui/navigation-menu). */
                    <Label
                      key={preset.id}
                      htmlFor={'preset-' + preset.id}
                      className={cn(
                        'flex cursor-pointer flex-col gap-1.5 rounded-md border p-2.5 transition-colors',
                        checked
                          ? 'border-hidra-green-dim bg-hidra-green-bg'
                          : 'border-hidra-border bg-hidra-panel-alt hover:border-hidra-text-muted hover:bg-hidra-panel-raised',
                      )}
                    >
                      <span className="flex items-start gap-2">
                        <Icon
                          size={15}
                          className={cn(
                            'mt-0.5 shrink-0',
                            checked ? 'text-hidra-green' : 'text-hidra-text-dim',
                          )}
                        />
                        <span
                          className={cn(
                            'text-sm font-semibold',
                            checked ? 'text-hidra-green' : 'text-hidra-text',
                          )}
                        >
                          {t(preset.labelKey)}
                        </span>
                        <RadioGroupItem
                          id={'preset-' + preset.id}
                          value={preset.id}
                          className="ml-auto mt-0.5"
                        />
                      </span>

                      <span className="text-xs leading-relaxed text-hidra-text-dim">
                        {t(preset.descriptionKey)}
                      </span>

                      <span className="mt-auto flex flex-wrap gap-1">
                        <Badge variant={checked ? 'accent' : 'outline'} className="font-mono">
                          <Users size={11} />
                          {preset.vus.toLocaleString(locale)}
                        </Badge>
                        <Badge variant="outline" className="font-mono">
                          <TrendingUp size={11} />
                          {formatDuration(preset.rampUp)}
                        </Badge>
                        <Badge variant="outline" className="font-mono">
                          <Timer size={11} />
                          {formatDuration(preset.duration)}
                        </Badge>
                      </span>
                    </Label>
                  )
                })}
              </RadioGroup>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      <Card className="shrink-0">
        <CardHeader>
          <CardTitle>
            <Users size={14} className="text-hidra-green" />
            {t('setup.vus')}
          </CardTitle>
          <CardDescription>{t('setup.vus.description')}</CardDescription>
          <CardAction>
            <Badge variant="accent" className="font-mono font-bold">
              {sliderValue.toLocaleString(locale)}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <Slider
                thumbLabel={t('setup.vusSlider')}
                min={VUS_MIN}
                max={VUS_MAX}
                step={1}
                value={[sliderValue]}
                onValueChange={([next]) => onChange({ vus: next })}
              />
              <div className="flex items-center justify-between font-mono text-[0.65rem] text-hidra-text-muted">
                <span>{VUS_MIN}</span>
                <span>{VUS_MAX.toLocaleString(locale)}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-32">
                <Input
                  id="vus"
                  type="number"
                  inputMode="numeric"
                  min={VUS_MIN}
                  max={VUS_MAX}
                  className="font-mono"
                  aria-invalid={Boolean(errors.vus)}
                  value={numberValue(vus)}
                  onChange={(e) => onChange({ vus: readCapped(e.target) })}
                  onBlur={() => onBlur('vus')}
                />
              </div>
              <span className="text-xs text-hidra-text-muted">{t('setup.vusUnit')}</span>
            </div>
          </div>
          <FormMessage>{errors.vus}</FormMessage>
        </CardContent>
      </Card>

      {/* Takes every pixel the two cards above left over; the chart inside
          stretches to match. */}
      <Card className="grow">
        <CardHeader>
          <CardTitle>
            <Timer size={14} className="text-hidra-green" />
            {t('setup.timing.title')}
          </CardTitle>
          <CardDescription>{t('setup.timing.description')}</CardDescription>
        </CardHeader>
        <CardContent className="flex grow flex-col gap-3 lg:flex-row lg:gap-6">
          {/* The chart stretches to the card's full height, so the two fields
              sit centred against it instead of leaving a hole below them. */}
          <div className="grid gap-4 sm:max-w-md sm:grid-cols-2 lg:w-96 lg:shrink-0 lg:self-center">
            <div className="space-y-1.5">
              <Label htmlFor="rampUp">{t('setup.rampUp')}</Label>
              <Input
                id="rampUp"
                type="number"
                inputMode="numeric"
                min={0}
                className="font-mono"
                aria-invalid={Boolean(errors.rampUp)}
                value={numberValue(rampUp)}
                onChange={(e) => onChange({ rampUp: readCapped(e.target) })}
                onBlur={() => onBlur('rampUp')}
              />
              <p className="font-mono text-[0.65rem] text-hidra-text-muted">
                {formatDuration(rampUp)}
              </p>
              <FormMessage>{errors.rampUp}</FormMessage>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="duration">{t('setup.duration')}</Label>
              <Input
                id="duration"
                type="number"
                inputMode="numeric"
                min={1}
                className="font-mono"
                aria-invalid={Boolean(errors.duration)}
                value={numberValue(duration)}
                onChange={(e) => onChange({ duration: readCapped(e.target) })}
                onBlur={() => onBlur('duration')}
              />
              <p className="font-mono text-[0.65rem] text-hidra-text-muted">
                {formatDuration(duration)}
              </p>
              <FormMessage>{errors.duration}</FormMessage>
            </div>
          </div>

          <LoadShape vus={sliderValue} rampUp={rampUp} duration={duration} className="lg:min-w-0" />
        </CardContent>
      </Card>
    </div>
  )
}

/**
 * Lives inside the timing card rather than in a card of its own: as a separate
 * full-width row it pushed the panel past the viewport, which put a scrollbar
 * back on screen even with the presets collapsed.
 */
function LoadShape({
  vus,
  rampUp,
  duration,
  className,
}: {
  vus: number
  rampUp: number
  duration: number
  className?: string
}) {
  const total = Number.isFinite(duration) && duration > 0 ? duration : 0
  const ramp = Number.isFinite(rampUp) && rampUp > 0 ? Math.min(rampUp, total) : 0
  const hold = Math.max(0, total - ramp)
  const rampPct = total > 0 ? (ramp / total) * 100 : 0

  const summary = t('setup.shape.summary', {
    vus: vus.toLocaleString(locale),
    ramp: formatDuration(ramp),
    hold: formatDuration(hold),
  })

  return (
    <div className={cn('flex grow flex-col gap-1.5', className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs font-medium text-hidra-text-dim">
          <Activity size={12} className="text-hidra-green" />
          {t('setup.shape.title')}
        </span>
        <Badge variant="accent" className="font-mono">
          <Users size={11} />
          {vus.toLocaleString(locale)}
        </Badge>
      </div>

      {/* Illustrative only: VUs over the run, ramp then plateau. The viewBox is
          stretched to the card width, so strokes opt out of that scaling. The
          summary sentence is the accessible stand-in for the drawing. */}
      <svg
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        role="img"
        aria-label={summary}
        className="h-16 w-full grow"
      >
        <defs>
          <linearGradient id="hidra-load-shape" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-hidra-green)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--color-hidra-green)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={'0,40 ' + rampPct + ',6 100,6 100,40'} fill="url(#hidra-load-shape)" />
        {rampPct > 0 && rampPct < 100 && (
          <line
            x1={rampPct}
            y1="6"
            x2={rampPct}
            y2="40"
            stroke="var(--color-hidra-border)"
            strokeWidth="1"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        )}
        <polyline
          points={'0,40 ' + rampPct + ',6 100,6'}
          fill="none"
          stroke="var(--color-hidra-green)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-mono">
          <TrendingUp size={11} />
          {t('setup.shape.ramp')} · {formatDuration(ramp)}
        </Badge>
        <Badge variant="outline" className="font-mono">
          <Timer size={11} />
          {t('setup.shape.hold')} · {formatDuration(hold)}
        </Badge>
      </div>
    </div>
  )
}
