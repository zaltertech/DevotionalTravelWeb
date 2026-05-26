import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-saffron-50 px-6 text-center text-temple-ink">
          <div className="max-w-md rounded-2xl border border-saffron-200 bg-white p-8 shadow-gold">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-saffron-700">Devotional Travel</p>
            <h1 className="mt-3 font-display text-3xl">Something needs attention</h1>
            <p className="mt-3 text-temple-ink/70">
              The page could not load correctly. Please refresh, or contact support if the issue continues.
            </p>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
