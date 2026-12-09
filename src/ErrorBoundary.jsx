import { Component } from 'react'
export default class ErrorBoundary extends Component {
  state = { err: null }
  static getDerivedStateFromError(err) { return { err } }
  componentDidCatch(err) { console.error(err) }
  render() {
    if (!this.state.err) return this.props.children
    return <div style={{ padding: 32, fontFamily: 'system-ui', color: '#102A43' }}><h1>Something went wrong</h1><pre style={{ whiteSpace: 'pre-wrap' }}>{String(this.state.err?.stack || this.state.err)}</pre></div>
  }
}
