import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  error: unknown;
}

type ErrorBoundaryProps = React.PropsWithChildren<Record<string, never>>;

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(_error: Error, _errorInfo: React.ErrorInfo) {
    // Report errors through the application's configured telemetry layer when one exists.
  }

  render() {
    if (this.state.hasError) {
      const message =
        this.state.error instanceof Error
          ? this.state.error.message
          : String(this.state.error ?? "Unknown error");

      return (
        <div style={{ padding: 32, color: "red", fontWeight: "bold" }}>
          <h1>Something went wrong.</h1>
          <pre>{message}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
