import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('[SentinelCore] Render error:', error, info.componentStack); }
  handleReset = () => this.setState({ error: null });
  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback) return this.props.fallback;
    return (
      <div role="alert" className="flex flex-col items-center justify-center min-h-[320px] p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4"><AlertTriangle size={22} className="text-red-400" /></div>
        <h2 className="text-base font-semibold text-white mb-1">This view failed to load</h2>
        <p className="text-sm text-dark-400 max-w-md mb-5">An unexpected error occurred while rendering this module.</p>
        <pre className="text-xs text-dark-500 bg-dark-900 border border-dark-700 rounded-lg px-3 py-2 mb-5 max-w-lg overflow-x-auto text-left">{this.state.error.message}</pre>
        <button onClick={this.handleReset} className="btn btn-secondary text-sm"><RotateCcw size={14} />Retry</button>
      </div>
    );
  }
}
