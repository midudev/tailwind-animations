import { generatePluginCSS } from './utils.js'
import { beforeAll, describe, it, expect } from 'bun:test'

describe('tailwindcss-animations plugins', () => {
  // Register all candidates before compiling the shared stylesheet, even for -t.
  const candidates = new Set()
  let css
  beforeAll(async () => {
    css = await generatePluginCSS([...candidates])
  })

  function utility (name, classes, check) {
    for (const candidate of classes.split(' ')) candidates.add(candidate)
    it(name, () => check(css))
  }

  utility('use a predefined animation', 'animate-zoom-in', css => {
    expect(css).toContain('.animate-zoom-in{animation:zoom-in 0.6s ease-out both}')
    expect(css).toContain('@keyframes zoom-in{0%{opacity:0;transform:scale(.5)}100%{opacity:1;transform:scale(1)}}')
  })

  utility('use fade in up animation', 'animate-fade-in-up', css => {
    expect(css).toContain('.animate-fade-in-up{animation:fade-in-up 0.6s ease-in-out both}')
    expect(css).toContain('@keyframes fade-in-up{0%{opacity:0;transform:translateY(20px)}100%{opacity:1;transform:translateY(0)}}')
  })

  utility('use a predefined animation delay', 'animate-delay-100', css => {
    expect(css).toMatch(/\.animate-delay-100\{[^}]*animation-delay:100ms/)
  })

  utility('use a custom animation delay', 'animate-delay-[777ms]', css => {
    expect(css).toContain('.animate-delay-\\[777ms\\]{animation-delay:777ms}')
  })

  utility('use a predefined animation duration', 'animate-duration-100', css => {
    expect(css).toMatch(/\.animate-duration-100\{[^}]*animation-duration:100ms/)
  })

  utility('use a predefined named animation duration', 'animate-duration-faster', css => {
    expect(css).toContain('.animate-duration-faster{animation-duration:100ms}')
  })

  utility('use a custom animation duration', 'animate-duration-[777ms]', css => {
    expect(css).toContain('.animate-duration-\\[777ms\\]{animation-duration:777ms}')
  })

  utility('use a timing function animation', 'animate-linear', css => {
    expect(css).toContain('.animate-linear{animation-timing-function:linear}')
  })

  utility('use a bezier curve as a timing function animation', 'animate-bezier-sine-in', css => {
    expect(css).toContain('.animate-bezier-sine-in{animation-timing-function:cubic-bezier(0.12, 0, 0.39, 0)}')
  })

  utility('use a custom bezier curve as a timing function animation', 'animate-bezier-[cubic-bezier(0,0,0,0)]', css => {
    expect(css).toContain(
      '.animate-bezier-\\[cubic-bezier\\(0\\,0\\,0\\,0\\)\\]{animation-timing-function:cubic-bezier(0,0,0,0)}'
    )
  })

  utility('use a custom animation iteration count', 'animate-iteration-count-twice', css => {
    expect(css).toContain('.animate-iteration-count-twice{animation-iteration-count:2}')
  })

  utility('use a custom animation iteration count with an arbitrary value', 'animate-iteration-count-[10]', css => {
    expect(css).toContain('.animate-iteration-count-\\[10\\]{animation-iteration-count:10}')
  })

  utility('use a custom animation direction', 'animate-direction-reverse', css => {
    expect(css).toContain('.animate-direction-reverse{animation-direction:reverse}')
  })

  utility('use a fill mode animation', 'animate-fill-mode-forwards', css => {
    expect(css).toContain('.animate-fill-mode-forwards{animation-fill-mode:forwards}')
  })

  utility('use not custom animation steps', 'animate-steps-retro', css => {
    expect(css).toContain('.animate-steps-retro{animation-timing-function:steps(8)}')
  })
  utility('use a custom animation steps', 'animate-steps-[33]', css => {
    expect(css).toContain('.animate-steps-\\[33\\]{animation-timing-function:steps(33)}')
  })

  utility('use a play state animation play', 'animate-play-paused', css => {
    expect(css).toContain('.animate-play-paused{animation-play-state:paused}')
  })

  utility('use dialog entry and exit effects', 'animate-dialog', css => {
    expect(css).toContain(
      '.animate-dialog{opacity:var(--tw-anim-dialog-start-opacity, 0)'
    )
    expect(css).toContain(
      'translate:var(--tw-anim-dialog-start-translate, 0 1.5rem)'
    )
    expect(css).toContain(
      'overlay var(--tw-anim-dialog-duration, 350ms) ease allow-discrete'
    )
    expect(css).toContain(
      'display var(--tw-anim-dialog-duration, 350ms) ease allow-discrete'
    )
    expect(css).toContain(
      '@starting-style {.animate-dialog[open]{opacity:var(--tw-anim-dialog-start-opacity, 0)'
    )
    expect(css).toContain('.animate-dialog[open]::backdrop{opacity:1}')
    expect(css).toContain(
      '@starting-style {.animate-dialog[open]::backdrop{opacity:0}}'
    )
  })

  utility('use dialog effect modifiers', 'animate-dialog animate-dialog-from-top animate-dialog-zoom animate-dialog-duration-500', css => {
    expect(css).toContain(
      '.animate-dialog-from-top{--tw-anim-dialog-start-translate:0 -1.5rem;}'
    )
    expect(css).toContain(
      '.animate-dialog-zoom{--tw-anim-dialog-start-translate:0 0;--tw-anim-dialog-start-scale:0.92;}'
    )
    expect(css).toContain(
      '.animate-dialog-duration-500{--tw-anim-dialog-duration:calc(500 * 1ms);--tw-anim-dialog-duration:500ms;}'
    )
  })

  utility('use a animation timeline none or auto', 'timeline-none', css => {
    expect(css).toContain('.timeline-none{animation-timeline:none!important}')
  })

  utility('use a animation timeline scroll', 'timeline-scroll', css => {
    expect(css).toContain('.timeline-scroll{animation-timeline:scroll()!important}')
  })

  utility('use a animation timeline scroll-x', 'timeline-scroll-x', css => {
    expect(css).toContain('.timeline-scroll-x{animation-timeline:scroll(x)!important}')
  })

  utility('use a animation timeline scroll-y', 'timeline-scroll-y', css => {
    expect(css).toContain('.timeline-scroll-y{animation-timeline:scroll(y)!important}')
  })

  utility('use a animation timeline scroll-block', 'timeline-scroll-block', css => {
    expect(css).toContain('.timeline-scroll-block{animation-timeline:scroll(block)!important}')
  })

  utility('use a animation timeline scroll-inline', 'timeline-scroll-inline', css => {
    expect(css).toContain('.timeline-scroll-inline{animation-timeline:scroll(inline)!important}')
  })

  utility('use a animation timeline view-x', 'timeline-view-x', css => {
    expect(css).toContain('.timeline-view-x{animation-timeline:view(x)!important}')
  })

  utility('use a animation timeline view-inline', 'timeline-view-inline', css => {
    expect(css).toContain('.timeline-view-inline{animation-timeline:view(inline)!important}')
  })

  utility('use a animation timeline scroll custom', 'timeline-[scroll(20%)]', css => {
    expect(css).toContain('.timeline-\\[scroll\\(20\\%\\)\\]{animation-timeline:scroll(20%)!important}')
  })

  utility('use a animation timeline scroll custom with spaces', 'timeline-[scroll(x_root)]', css => {
    expect(css).toContain('.timeline-\\[scroll\\(x_root\\)\\]{animation-timeline:scroll(x root)!important}')
  })

  utility('use a animation timeline view custom with multiple values', 'timeline-[view(x_200px_auto)]', css => {
    expect(css).toContain('.timeline-\\[view\\(x_200px_auto\\)\\]{animation-timeline:view(x 200px auto)!important}')
  })

  utility('use a animation timeline custom name', 'timeline-[--test]', css => {
    expect(css).toContain('.timeline-\\[--test\\]{animation-timeline:--test!important}')
  })

  utility('use a timeline range', 'animate-range-cover', css => {
    expect(css).toContain('.animate-range-cover{animation-range:cover}')
  })

  utility('use a timeline range porcentual', 'animate-range-moderate', css => {
    expect(css).toContain('.animate-range-moderate{animation-range:20% 80%}')
  })

  utility('use a timeline range custom', 'animate-range-[12%_65%]', css => {
    expect(css).toContain('.animate-range-\\[12\\%_65\\%\\]{animation-range:12% 65%}')
  })

  utility('use a scroll timeline axis', 'scroll-timeline-axis-block', css => {
    expect(css).toContain('.scroll-timeline-axis-block{scroll-timeline-axis:block}')
  })

  utility('use a view timeline axis', 'view-timeline-axis-y', css => {
    expect(css).toContain('.view-timeline-axis-y{view-timeline-axis:y}')
  })

  utility('uses percentage values for animate-slide-distance', 'animate-slide-distance-[50%]', css => {
    expect(css).toContain('.animate-slide-distance-\\[50\\%\\]{--tw-anim-slide-distance:50%;}')
  })

  utility('uses length values for animate-slide-distance', 'animate-slide-distance-[10rem]', css => {
    expect(css).toContain('.animate-slide-distance-\\[10rem\\]{--tw-anim-slide-distance:10rem;}')
  })

  utility('keeps default slide distance when animate-slide-distance is not set', 'animate-slide-in-right', css => {
    expect(css).toContain('.animate-slide-in-right{animation:slide-in-right ')
    expect(css).not.toMatch(/\.animate-slide-in-right\{[^}]*--tw-anim-slide-distance:/)
    expect(css).toContain(
      '@keyframes slide-in-right{0%{transform:translateX(var(--tw-anim-slide-distance, 20px))}'
    )
  })

  utility('applies signed direction for top/left slides with animate-slide-distance', 'animate-slide-in-top animate-slide-distance-[100%]', css => {
    expect(css).toContain('.animate-slide-distance-\\[100\\%\\]{--tw-anim-slide-distance:100%')
    expect(css).toContain('.animate-slide-in-top{animation:slide-in-top ')
    expect(css).toContain(
      '@keyframes slide-in-top{0%{transform:translateY(calc(var(--tw-anim-slide-distance, 20px) * -1))}'
    )
  })

  utility('includes scroll-mask base styles and keyframes', 'scroll-mask-y overflow-y-auto', css => {
    expect(css).toContain('@property --tw-scroll-mask-t-from')
    expect(css).toContain('@keyframes scroll-mask-y-scroll')
    expect(css).toContain('@keyframes scroll-mask-x-scroll')
    expect(css).toContain('animation-timeline:scroll(self block), scroll(self inline)')
    expect(css).toContain('mask-composite:intersect')
    expect(css).toContain('mask-size:100% 100%')
    expect(css).toContain('.scroll-mask-y{')
    expect(css).toContain('--tw-scroll-mask-fade-from-t:80%')
    expect(css).toContain('--tw-scroll-mask-fade-from-b:80%')
  })

  utility('use scroll-mask axis and edge utilities', 'scroll-mask scroll-mask-x scroll-mask-t scroll-mask-b scroll-mask-l scroll-mask-r', css => {
    expect(css).toContain(
      '.scroll-mask{--tw-scroll-mask-fade-from-t:80%;--tw-scroll-mask-fade-from-b:80%;--tw-scroll-mask-fade-from-l:80%;--tw-scroll-mask-fade-from-r:80%;}'
    )
    expect(css).toContain(
      '.scroll-mask-x{--tw-scroll-mask-fade-from-l:80%;--tw-scroll-mask-fade-from-r:80%;}'
    )
    expect(css).toContain('.scroll-mask-t{--tw-scroll-mask-fade-from-t:80%;}')
    expect(css).toContain('.scroll-mask-b{--tw-scroll-mask-fade-from-b:80%;}')
    expect(css).toContain('.scroll-mask-l{--tw-scroll-mask-fade-from-l:80%;}')
    expect(css).toContain('.scroll-mask-r{--tw-scroll-mask-fade-from-r:80%;}')
  })

  utility('use scroll-mask from percentage and length stops', 'scroll-mask-y-from-90% scroll-mask-t-from-95% scroll-mask-b-from-80% scroll-mask-x-from-90% scroll-mask-r-from-[calc(100%-2rem)] scroll-mask-from-85%', css => {
    expect(css).toContain(
      '.scroll-mask-y-from-90\\%{--tw-scroll-mask-fade-from-t:90%;--tw-scroll-mask-fade-from-b:90%;}'
    )
    expect(css).toContain(
      '.scroll-mask-t-from-95\\%{--tw-scroll-mask-fade-from-t:95%;}'
    )
    expect(css).toContain(
      '.scroll-mask-b-from-80\\%{--tw-scroll-mask-fade-from-b:80%;}'
    )
    expect(css).toContain(
      '.scroll-mask-x-from-90\\%{--tw-scroll-mask-fade-from-l:90%;--tw-scroll-mask-fade-from-r:90%;}'
    )
    expect(css).toContain('--tw-scroll-mask-fade-from-r:calc(100% - 2rem)')
    expect(css).toContain(
      '.scroll-mask-from-85\\%{--tw-scroll-mask-fade-from-t:85%;--tw-scroll-mask-fade-from-b:85%;--tw-scroll-mask-fade-from-l:85%;--tw-scroll-mask-fade-from-r:85%;}'
    )
  })

  utility('use scroll-mask from spacing scale values', 'scroll-mask-b-from-16', css => {
    expect(css).toContain(
      '.scroll-mask-b-from-16{--tw-scroll-mask-fade-from-b:calc(var(--spacing) * 16);}'
    )
  })
})
