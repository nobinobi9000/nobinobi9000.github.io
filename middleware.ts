import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // ログイン画面は認証不要（対象に含めると自分自身へのリダイレクトが続く）
  if (request.nextUrl.pathname === '/admin/login') {
    return NextResponse.next()
  }

  const token = request.cookies.get('admin-token')?.value
  const expected = process.env.ADMIN_SECRET

  if (!token || token !== expected) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
}
