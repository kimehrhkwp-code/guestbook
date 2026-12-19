import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled application error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-[#F7F6F2] flex items-center justify-center px-4 py-12">
          <section className="w-full max-w-md bg-white border border-[#E5E3DC] rounded-xl p-8 text-center">
            <AlertCircle className="w-8 h-8 text-[#9B2C2C] mx-auto mb-4" aria-hidden="true" />
            <h1 className="font-serif text-xl font-bold text-[#1F1F1C] mb-2">
              잠시 문제가 생겼습니다
            </h1>
            <p className="text-sm text-[#5E5E57] leading-relaxed mb-6">
              방명록을 표시하는 중 오류가 발생했습니다. 페이지를 새로고침해 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#234236] hover:bg-[#1A332A] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234236]"
            >
              새로고침
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
