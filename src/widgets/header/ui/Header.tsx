import type { ReactNode } from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { LocaleSwitch } from '@/features/locale-switch'
import { getHomePath } from '@/shared/config/home-path'
import { Logo } from '@/shared/ui/logo'
import { SocialLinks } from '@/shared/ui/social-links'

import styles from './Header.module.scss'

type HeaderProps = {
  menuBackground?: ReactNode
  onHomeClick?: () => void
}

export function Header({ menuBackground, onHomeClick }: HeaderProps) {
  const { t } = useTranslation()
  const menuId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const links = [
    { label: t('header.team'), href: '#tasks' },
    { label: t('header.benefits'), href: '#benefits' },
    { label: t('header.joinUs'), href: '#multiply' },
  ]

  const openMenu = () => {
    dialogRef.current?.showModal()
    setIsMenuOpen(true)
  }

  const closeMenu = () => {
    dialogRef.current?.close()
  }

  const handleHomeClick = () => {
    closeMenu()
    onHomeClick?.()
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMenuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 769px)')

    const handleResize = () => {
      if (desktop.matches) {
        dialogRef.current?.close()
      }
    }

    desktop.addEventListener('change', handleResize)

    return () => desktop.removeEventListener('change', handleResize)
  }, [])

  return (
    <header className={styles.header}>
      <Link
        to={`${getHomePath()}#hero`}
        className={styles.brand}
        aria-label={t('header.home')}
        onClick={handleHomeClick}
      >
        <Logo />
      </Link>

      <div className={styles.actions}>
        <nav className={styles.nav} aria-label={t('header.navigation')}>
          {links.map(({ label, href }) => (
            <a key={href} className={styles.link} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <LocaleSwitch />
      </div>

      <button
        type="button"
        className={styles.menuButton}
        aria-controls={menuId}
        aria-expanded={isMenuOpen}
        onClick={openMenu}
      >
        {t('header.menu')}
      </button>

      <dialog
        ref={dialogRef}
        id={menuId}
        className={styles.mobileMenu}
        aria-label={t('header.navigation')}
        onClose={() => setIsMenuOpen(false)}
      >
        {menuBackground}
        <div className={styles.menuHeader}>
          <Link
            to={`${getHomePath()}#hero`}
            className={styles.brand}
            aria-label={t('header.home')}
            onClick={handleHomeClick}
          >
            <Logo />
          </Link>

          <button
            type="button"
            className={styles.closeButton}
            aria-label={t('header.closeMenu')}
            onClick={closeMenu}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className={styles.menuContent}>
          <nav
            className={styles.mobileNav}
            aria-label={t('header.navigation')}
            onClickCapture={closeMenu}
          >
            <a className={styles.link} href="#hero">
              {t('header.main')}
            </a>

            {links.map(({ label, href }) => (
              <a key={href} className={styles.link} href={href}>
                {label}
              </a>
            ))}
          </nav>

          <SocialLinks variant="icons" />

          <div className={styles.menuLanguage} onClickCapture={closeMenu}>
            <LocaleSwitch />
          </div>
        </div>
      </dialog>
    </header>
  )
}
