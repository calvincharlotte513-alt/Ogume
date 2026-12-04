import React from 'react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected archival error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF9F5] text-[#171614] flex items-center justify-center px-6">
          <div className="max-w-xl w-full border border-black/15 bg-[#EFEAE0]/60 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#784822] mb-3">
              Institutional Notice
            </p>
            <h1 className="text-3xl font-serif font-semibold mb-4">
              Archive Session Interrupted
            </h1>
            <p className="text-sm text-[#171614]/80 leading-relaxed mb-6">
              The heritage archive encountered an operational error while loading or updating a
              record. No local data has been altered.
            </p>
            <pre className="text-xs font-mono bg-[#121210] text-[#FBF9F5] p-4 overflow-x-auto mb-6">
              {this.state.errorMessage}
            </pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#121210] text-[#FBF9F5] text-sm font-medium hover:bg-[#153827] transition-colors cursor-pointer"
            >
              Reload Archive
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
