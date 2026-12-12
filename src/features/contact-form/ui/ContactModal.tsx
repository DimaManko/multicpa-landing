import { useId } from 'react'
import { useTranslation } from 'react-i18next'

import { Modal } from '@/shared/ui/modal'

import ContactForm from './ContactForm'

import styles from './ContactModal.module.scss'

type Props = {
  isOpen: boolean
  onClose: () => void
}

const ContactModal = ({ isOpen, onClose }: Props) => {
  const titleId = useId()
  const { t } = useTranslation()

  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy={titleId} closeLabel={t('modal.close')}>
      <h2 id={titleId} className={styles.title}>
        {t('form.title')}
      </h2>
      <ContactForm onClose={onClose} />
    </Modal>
  )
}

export default ContactModal
