import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'تسجيل الدخول | نبض للتمريض المنزلي',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
