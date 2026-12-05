import { Suspense, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Await, useLoaderData } from 'react-router'

import { Background } from '@/widgets/background'
import { Benefits, benefitsEnter, benefitsLeave } from '@/widgets/benefits'
import { Footer } from '@/widgets/footer'
import { Header } from '@/widgets/header'
import { Hero } from '@/widgets/hero'
import { Multiply, multiplyEnter, multiplyLeave } from '@/widgets/multiply'
import { Preloader } from '@/widgets/preloader'
import { ContactModal } from '@/features/contact-form'
import type { SnapScrollHandle } from '@/features/snap-scroll'
import { SnapScroll } from '@/features/snap-scroll'
import { SocialLinks } from '@/shared/ui/social-links'

import type { loader } from './model/loader'
import { useIsPending } from './model/useIsPending'

import styles from './Landing.module.scss'

const LandingPage = () => {
  const [activeSection, setActiveSection] = useState(0)
  const { t } = useTranslation()
  const { data, lang } = useLoaderData<typeof loader>()
  const isLoading = useIsPending(data)
  const [isPreloaderDone, setIsPreloaderDone] = useState(false)
  const snapRef = useRef<SnapScrollHandle>(null)

  return (
    <Background>
      <Preloader isLoading={isLoading} onFinish={() => setIsPreloaderDone(true)} />

      {isPreloaderDone && (
        <Suspense fallback={null}>
          <Await resolve={data} errorElement={<p>Failed to load data</p>}>
            {([, benefits, multiply]) => (
              <>
                <div className={styles.header} data-active={activeSection === 0 ? 'true' : 'false'}>
                  <Header menuBackground={<Background variant="menu" />} />
                </div>
                <SnapScroll
                  ref={snapRef}
                  onActiveChange={setActiveSection}
                  sections={[
                    {
                      id: 'hero',
                      content: (
                        <Hero
                          action={<ContactModal label={t('cta.getInTouch')} />}
                          socials={<SocialLinks variant="icons" />}
                        />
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
                          footer={
                            <>
                              <ContactModal label={t('cta.getInTouch')} />
                              <Footer onScrollTop={() => snapRef.current?.goTo(0)} />
                            </>
                          }
                        />
                      ),
                    },
                  ]}
                />
              </>
            )}
          </Await>
        </Suspense>
      )}
    </Background>
  )
}

export default LandingPage
