export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    
    
<div
  className="min-h-screen bg-no-repeat bg-center bg-contain"
  style={{ backgroundImage: "url('/ironpulse.png')" }}>
      {children}
    </div>
  );
}