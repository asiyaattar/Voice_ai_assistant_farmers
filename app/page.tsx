'use client'

import Transcript from '@/components/transcript'
import AudioManager from '@/components/audio-manager'
import { useTranscriber } from '@/hooks/useTranscriber'
import { Progress } from '@/components/ui/progress'

export default function Home() {
  const transcriber = useTranscriber()

  return (
    <section className='py-24'>
      <div className='container max-w-7xl'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex-1'>
            <h1 className='text-4xl font-extrabold tracking-tight text-emerald-700 sm:text-5xl'>
              Voice-to-Text AI Assistant for Farmers
            </h1>

            <p className='mt-2 ml-3 max-w-xl text-base leading-relaxed text-emerald-600'>
              Easily convert your English voice notes into accurate text —
              empowering farmers with hands-free digital record-keeping and
              real-time agricultural support.
            </p>
          </div>
          <div className='flex-1'>
            <div className='flex items-center justify-between text-sm font-medium text-green-700'>
              <span>
                {transcriber.modelLoadingProgress === 0 &&
                  `Loading model to help farmers`}
                {transcriber.isModelLoading &&
                  `Preparing AI assistant for your voice`}
                {transcriber.modelLoadingProgress === 100 &&
                  `AI Assistant is ready`}
              </span>
              <span>{transcriber.modelLoadingProgress.toFixed()}%</span>
            </div>

            <Progress
              className='mt-1 w-full rounded-lg'
              value={transcriber.modelLoadingProgress}
              max={1}
            />
          </div>
        </div>

        <div className='mt-8 flex flex-col gap-6 sm:flex-row'>
          <AudioManager transcriber={transcriber} />
          <Transcript transcriber={transcriber} />
        </div>
      </div>
    </section>
  )
}
