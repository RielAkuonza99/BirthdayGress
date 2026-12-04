import { Component } from 'react'

/**
 * Keeps a single broken section from taking down the whole birthday world.
 * The fallback is intentionally small and friendly.
 */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    // Keep the details in the console for debugging without exposing them in UI.
    console.error('A section failed to render:', error, info)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
