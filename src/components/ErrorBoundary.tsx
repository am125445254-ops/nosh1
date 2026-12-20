import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'خطای غیرمنتظره رخ داد.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('NOOSHINO runtime error:', error, info);
  }

  handleReset = () => {
    try {
      window.localStorage.removeItem('nooshino_cart_v1');
      window.localStorage.removeItem('nooshino_orders_v1');
      window.localStorage.removeItem('nooshino_user_phone_v1');
    } catch {
      // Ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6 font-body"
        >
          <div className="w-full max-w-md bg-warm-white border border-outline-variant rounded-xl p-6 text-center shadow-sm flex flex-col gap-4">
            <h1 className="font-headline text-headline-md text-primary">
              مشکلی در بارگذاری صفحه پیش آمد
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              برای رفع مشکل، می‌توانید داده‌های موقت مرورگر را پاک کرده و صفحه را دوباره باز کنید.
            </p>
            {this.state.errorMessage && (
              <p
                dir="ltr"
                className="font-mono text-mono-sm text-error bg-accent-soft rounded-lg p-3 break-words text-left"
              >
                {this.state.errorMessage}
              </p>
            )}
            <button
              type="button"
              onClick={this.handleReset}
              className="w-full py-3 min-h-[46px] rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors"
            >
              بازنشانی و بارگذاری مجدد
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
