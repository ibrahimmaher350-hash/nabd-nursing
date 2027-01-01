'use client'
/**
 * components/ui/AnimatedNumber.tsx — عدّاد أرقام وإحصائيات
 * يعدّ من الصفر للقيمة النهائية عند أول ظهور في الشاشة.
 * - القيمة النهائية تُرسم في SSR (SEO وبدون JS سليم، وبدون قفزة تخطيط).
 * - يحترم prefers-reduced-motion: تظهر القيمة النهائية فورًا.
 * - حركة خفيفة بـ requestAnimationFrame فقط، مرة واحدة.
 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

interface AnimatedNumberProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  delay?: number
  className?: string
}

function format(value: number, decimals: number) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export default function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1200,
  delay = 0,
  className,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  // SSR وأول رسم: القيمة النهائية
  const [display, setDisplay] = useState(value)
  const startedRef = useRef(false)

  useIsomorphicLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    // قبل أول رسم على العميل: نبدأ من الصفر عشان العدّ يبان من أول ظهور
    setDisplay(0)
  }, [])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      return
    }

    let raf = 0
    let timeout: ReturnType<typeof setTimeout> | null = null

    const animate = () => {
      if (startedRef.current) return
      startedRef.current = true
      timeout = setTimeout(() => {
        let startTime: number | null = null
        const step = (timestamp: number) => {
          if (startTime === null) startTime = timestamp
          const progress = Math.min((timestamp - startTime) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
          setDisplay(eased * value)
          if (progress < 1) raf = requestAnimationFrame(step)
          else setDisplay(value)
        }
        raf = requestAnimationFrame(step)
      }, delay)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate()
          observer.disconnect()
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -6% 0px' }
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      if (timeout) clearTimeout(timeout)
    }
  }, [value, duration, delay])

  const finalText = `${prefix}${format(value, decimals)}${suffix}`

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`} aria-label={finalText}>
      <span aria-hidden="true">
        {prefix}
        {format(display, decimals)}
        {suffix}
      </span>
    </span>
  )
}
