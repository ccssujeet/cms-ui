import dynamic from 'next/dynamic'

// Common editors usually work on client-side, so we use Next.js's dynamic import with mode ssr=false to load them on client-side
export const RepublicEditor = dynamic(() => import('src/components/common/ckEditor'), { ssr: false })
