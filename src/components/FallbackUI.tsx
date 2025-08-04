
interface Props {
  error: Error;
  resetErrorBoundary?: () => void;
}

export function FallbackUI({ error, resetErrorBoundary }: Props) {
  return (
    <div style={{ padding: 20, backgroundColor: '#ffe', border: '1px solid red' }}>
      <h2>Đã xảy ra lỗi</h2>
      <p><strong>{error.message}</strong></p>
      {resetErrorBoundary && (
        <button onClick={resetErrorBoundary}>Thử lại</button>
      )}
    </div>
  );
}
