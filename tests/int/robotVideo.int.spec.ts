import { cleanup, fireEvent, render } from '@testing-library/react'
import { createElement } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { RobotVideo } from '@/components/RobotVideo'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('RobotVideo', () => {
  it('com "reduzir movimento" fica parado e o botão acompanha o vídeo', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {} }))
    const { container } = render(createElement(RobotVideo, { name: 'carga', label: 'teste' }))
    const video = container.querySelector('video')!
    const button = container.querySelector('button')!
    expect(button.textContent).toBe('Tocar')
    fireEvent.play(video)
    expect(button.textContent).toBe('Pausar')
    fireEvent.ended(video)
    expect(button.textContent).toBe('Ver de novo')
  })
})
