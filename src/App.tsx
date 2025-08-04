import { Counter } from './components/Counter';
import { UserCard } from './components/UserCard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FallbackUI } from './components/FallbackUI';

export default function App() {
  return (
    <div style={{ padding: 40, fontFamily: 'Arial, sans-serif' }}>
      <h1>So sánh: Có vs Không dùng Error Boundary</h1>

      {/* ========== 1. Test Counter Component (đồng bộ) ========== */}
      <div style={{ display: 'flex', gap: 40, marginBottom: 40 }}>
        <div style={{ flex: 1 }}>
          <h2>Counter A (Có Error Boundary)</h2>
          <ErrorBoundary fallback={<FallbackUI error={new Error('Counter A lỗi')} />}>
            <Counter label="Counter A" />
          </ErrorBoundary>
        </div>

        <div style={{ flex: 1 }}>
          <h2>Counter B (Không có Error Boundary)</h2>
          <Counter label="Counter B" />
        </div>
      </div>

      {/* ========== 2. Test UserCard (async error) ========== */}
      <div style={{ display: 'flex', gap: 40 }}>
        <div style={{ flex: 1 }}>
          <h2>UserCard A (Có Error Boundary)</h2>
          <ErrorBoundary fallback={<FallbackUI error={new Error('UserCard A lỗi')} />}>
            <UserCard label="UserCard A" />
          </ErrorBoundary>
        </div>

        <div style={{ flex: 1 }}>
          <h2> UserCard B (Không có Error Boundary)</h2>
          {/* <UserCard label="UserCard B" /> */}
        </div>
      </div>

      
    </div>

    
  );
}
