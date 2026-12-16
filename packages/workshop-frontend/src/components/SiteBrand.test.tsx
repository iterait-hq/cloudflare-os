// @vitest-environment jsdom
/* eslint-disable react/react-in-jsx-scope */

import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import type { ServerConfig } from '@gadgets/workshop-shared/api'
import { ServerConfigContext } from '../ServerConfigContext'
import SiteBrand from './SiteBrand'

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

describe('SiteBrand', () => {
  let root: Root | undefined
  let container: HTMLDivElement | undefined

  afterEach(() => {
    act(() => root?.unmount())
    container?.remove()
  })

  function render(config: Partial<ServerConfig>) {
    container = document.createElement('div')
    root = createRoot(container)
    act(() => root!.render(
      <ServerConfigContext.Provider value={config as ServerConfig}>
        <SiteBrand size={20} />
      </ServerConfigContext.Provider>,
    ))
    return container
  }

  it('shows the Embed OS wordmark by default, named for screen readers', () => {
    const view = render({ siteName: '' })
    expect(view.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe('Embed OS')
    expect(view.textContent).toBe('')
  })

  it('shows the Embed mark beside a custom site name', () => {
    const view = render({ siteName: 'Acme OS' })
    expect(view.querySelector('[role="img"]')).toBeNull()
    expect(view.querySelector('svg')).not.toBeNull()
    expect(view.textContent).toBe('Acme OS')
  })

  it('shows an uploaded logo in place of the wordmark', () => {
    const view = render({ siteName: '', siteLogo: { url: '/api/site-logo' } } as Partial<ServerConfig>)
    expect(view.querySelector('img')?.getAttribute('src')).toBe('/api/site-logo')
    expect(view.textContent).toBe('Embed OS')
  })
})
