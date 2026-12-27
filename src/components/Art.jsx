import {useState} from 'react'
export default function Art({src, alt, className=''}) {
  const [bad, setBad] = useState(false)
  if (src && !bad) return <img src={src} alt={alt} loading="lazy" onError={()=>setBad(true)} className={`object-cover w-full ${className}`}/>
  return <div role="img" aria-label={`${alt} (photo coming soon)`} className={`bg-blush flex flex-col items-center justify-center w-full ${className}`}>
    <i className="w-1.5 h-6 bg-berry rounded"/><i className="w-2/5 h-[18%] bg-cream rounded-t-2xl border-b-8 border-berry"/><i className="w-3/5 h-[22%] bg-cocoa rounded-t-2xl"/><i className="w-3/4 h-2 bg-white rounded"/></div>
}
