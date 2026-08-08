import Modal from '../shared/Modal.jsx'
import ThemeWarmthControls from './ThemeWarmthControls.jsx'
import BrightnessSlider from './BrightnessSlider.jsx'

export default function DisplaySettings({ onClose }) {
  return (
    <Modal title="Universal Settings" onClose={onClose} backdrop={false}>
      <ThemeWarmthControls />
      <BrightnessSlider />
    </Modal>
  )
}
