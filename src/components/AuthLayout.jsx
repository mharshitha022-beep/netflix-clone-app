/**
 * Fullscreen auth layout with background image and overlay
 */
export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://assets.nflxext.com/ffe/siteui/vlv3/ab4b0b22-2ddf-4d48-ae88-c201ae0267e9/0efe6360-4f6d-4b10-beb6-81e0762a1390/IN-en-20231030-popsignuptwoweeks-perspective_alpha_website_large.jpg')`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />
      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-6">{children}</div>
    </div>
  );
}
