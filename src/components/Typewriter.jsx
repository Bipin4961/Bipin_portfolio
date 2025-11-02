import React, { useEffect, useState } from 'react'

export default function Typewriter({ words = [], loop = true, speed = 120 }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [blink, setBlink] = useState(true)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (index === words.length) {
      if (loop) setIndex(0)
      else return
    }

    if (subIndex === words[index].length + 1 && !reverse) {
      const timer = setTimeout(() => setReverse(true), 800)
      return () => clearTimeout(timer)
    }

    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex(prev => (prev + 1) % words.length)
    }

    const timeout = setTimeout(() => {
      setSubIndex(prev => prev + (reverse ? -1 : 1))
    }, speed)

    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, words, loop, speed])

  useEffect(() => {
    const blinker = setInterval(() => setBlink(v => !v), 500)
    return () => clearInterval(blinker)
  }, [])

  return (
    <div className="text-xl md:text-2xl font-medium inline-flex items-center">
      <span>{`${words[index].substring(0, subIndex)}`}</span>
      <span
        className="ml-1 inline-block"
        style={{ width: '0.6rem', height: '1.2em', backgroundColor: blink ? 'currentColor' : 'transparent' }}
        aria-hidden="true"
      />
    </div>
  )
}
