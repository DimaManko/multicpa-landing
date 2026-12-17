import { Suspense, useRef, useState } from 'react'
import { Await, useLoaderData } from 'react-router'

import { Background } from '@/widgets/background'
import { Benefits, benefitsEnter, benefitsLeave } from '@/widgets/benefits'
import { Footer } from '@/widgets/footer'
import { Multiply, multiplyEnter, multiplyLeave } from '@/widgets/multiply'
import { Preloader } from '@/widgets/preloader'
import { Tasks, tasksEnter } from '@/widgets/tasks'
import type { SnapScrollHandle } from '@/features/snap-scroll'
import { SnapScroll } from '@/features/snap-scroll'

import type { loader } from './model/loader'
import { useIsPending } from './model/useIsPending'

const LandingPage = () => {
  const { data, lang } = useLoaderData<typeof loader>()
  const isLoading = useIsPending(data)
  const [isPreloaderDone, setIsPreloaderDone] = useState(false)
  const snapRef = useRef<SnapScrollHandle>(null)
  const [activeSection, setActiveSection] = useState(0)

  const isTasksActive = isPreloaderDone && activeSection === 0

  return (
    <Background isDimmed={isTasksActive} isPlain={isTasksActive}>
      <Preloader isLoading={isLoading} onFinish={() => setIsPreloaderDone(true)} />

      {isPreloaderDone && (
        <Suspense fallback={null}>
          <Await resolve={data} errorElement={<p>Failed to load data</p>}>
            {([tasks, benefits, multiply]) => {
              return (
                <SnapScroll
                  ref={snapRef}
                  onActiveChange={setActiveSection}
                  sections={[
                    {
                      id: 'tasks',
                      enter: tasksEnter,
                      content: (
                        <Tasks locale={lang} description={tasks.description} tiles={tasks.tiles} />
                      ),
                    },
                    {
                      id: 'benefits',
                      enter: benefitsEnter,
                      leave: benefitsLeave,
                      content: (
                        <Benefits
                          locale={lang}
                          title={benefits.title}
                          description={benefits.description}
                          benefits={benefits.benefits}
                        />
                      ),
                    },
                    {
                      id: 'multiply',
                      enter: multiplyEnter,
                      leave: multiplyLeave,
                      content: (
                        <Multiply
                          items={multiply}
                          footer={<Footer onScrollTop={() => snapRef.current?.goTo(0)} />}
                        />
                      ),
                    },
                  ]}
                />
              )
            }}
          </Await>
        </Suspense>
      )}
    </Background>
  )
}

export default LandingPage
