'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import clsx from 'clsx'
import xMarkIcon from '@iconify/icons-heroicons/x-mark-20-solid'
import { Icon } from '@/components/icon'
import { HlsVideo } from '@/components/hls-video'

export function VideoPopup({
  children,
  src,
  poster,
  title,
  className,
}: {
  children: React.ReactNode
  /** Full address of the HLS master playlist on the CDN */
  src: string
  /** Full address of the poster shown until the video starts */
  poster: string
  /** What the video is, for screen readers and search engines */
  title: string
  className?: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: title,
    contentUrl: src,
    thumbnailUrl: poster,
  }

  return (
    <>
      {/* A plain script, so the data is in the HTML the server sends:
          next/script adds JSON-LD only after JavaScript runs. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
      <button
        type="button"
        aria-label={`Play video: ${title}`}
        onClick={() => setIsOpen(true)}
        className={clsx(className, 'block cursor-pointer')}
      >
        {children}
      </button>
      <Dialog
        transition
        as="div"
        unmount={true}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50 duration-300 ease-in-out transition data-[closed]:opacity-0"
      >
        <DialogPanel className="fixed inset-0 flex items-center justify-center">
          <div
            onClick={() => setIsOpen(false)}
            className="bg-body/50 backdrop-blur-md transition-opacity opacity-100 fixed inset-0 shadow-lg w-full max-w-full z-10 flex items-center justify-center px-4 sm:px-14"
          >
            {/* A click on the player works its controls; only a click
                beside it closes the popup. */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="w-full mx-auto max-w-6xl"
            >
              <HlsVideo
                src={src}
                poster={poster}
                loop={false}
                className="w-full rounded-md"
                aria-label={title}
              />
            </div>
          </div>
          <button
            type="button"
            className="absolute z-20 top-0 right-0 rounded-none text-overlay-text focus:outline-none focus:ring-0 hover:bg-overlay-text/10 p-2"
            onClick={() => setIsOpen(false)}
          >
            <span className="sr-only">Close panel</span>
            <Icon
              icon={xMarkIcon}
              className="h-10 w-10 text-contrast"
            />
          </button>
        </DialogPanel>
      </Dialog>
    </>
  )
}
