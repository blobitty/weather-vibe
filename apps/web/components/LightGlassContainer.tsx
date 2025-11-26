import type { ReactNode } from "react"

interface LightGlassContainerProps {
  children?: ReactNode
  className?: string
  contentClassName?: string
}

export function LightGlassContainer({ children, className = "", contentClassName = "" }: LightGlassContainerProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Floating orbs */}
      <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 opacity-80 blur-md"/>
      <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full bg-gradient-to-br from-blue-300 to-indigo-500 opacity-70 blur-md"/>
      <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-gradient-to-br from-orange-300 to-red-500 opacity-80 blur-md"/>
      <div className="absolute top-1/4 right-1/4 w-6 h-6 rounded-full bg-gradient-to-br from-pink-300 to-red-400 opacity-90 blur-sm"/>

      {/* Glass container */}
      <div
        className="relative w-full h-full backdrop-blur-2xl rounded-lg overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(150,150,255,0.05) 100%)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Subtle inner gradient */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(130,130,255,0.1) 0%, rgba(180,180,255,0.05) 100%)",
          }}
        />

        {/* Content */}
        <div className={`relative z-10 w-full h-full p-8 ${contentClassName}`}>{children}</div>
      </div>
    </div>
  )
}
