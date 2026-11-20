import { isMobile } from 'react-device-detect'
import { useContext, useState, useEffect } from 'react'
import LowOnBalanceTip from '../molecules/LowOnBalanceTip'
import NavBar from '../molecules/NavBar'
import NFTModal from '../organisms/NFTModal'
import ReqFormDiv from '../organisms/ReqFormDiv'
import ReqFormDoc from '../organisms/ReqFormDoc'
import ReqFormEasy from '../organisms/ReqFormEasy'
import ReqFormMoti from '../organisms/ReqFormMoti'
// import NFTModalProvider, { NFTModalContext } from '../providers/NFTModalProvider'
import NFTModalProvider from '../providers/NFTModalProvider'
import { Web3Context } from '../providers/Web3Provider'
import styles from './Button.module.css'

const currentDomain = 'room-house.com'

export default function BaseLayout ({ children }) {
  const { network, balance, isReady, hasWeb3 } = useContext(Web3Context)
  // const { setIsReqFormOpen } = useContext(NFTModalContext)
  const isLowOnEther = balance < 0
  const [showButton, setShowButton] = useState(false)
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // for smoothly scrolling
    })
    // setTimeout(() => { window.scrollTo({ top: 2, behavior: 'smooth' }) }, 1000)
    document.getElementById('toggleLightBgr').style.backgroundColor = '#234' // set default
  }
  const hideBackButton = typeof window !== 'undefined' && window.location.hostname === 'shopping' + '.' + currentDomain && isMobile
  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300 && !hideBackButton) {
        setShowButton(true)
        if (document.getElementById('office_bar')) document.getElementById('office_bar').style.display = 'none'
      } else {
        setShowButton(false)
      }
    })
  }, [])

  return (
    <>
      <NFTModalProvider>
        {typeof window !== 'undefined' && window.location.hostname !== 'happyminter' + '.' + currentDomain && window.location.hostname !== 'happydox' + '.' + currentDomain && !window.location.hostname.match(/tokenizer/ig) && !window.location.hostname.match(/addgal/ig) && <NavBar/>}
        {hasWeb3 && isReady && network && isLowOnEther && <LowOnBalanceTip/>}
        {children}
        <NFTModal/>
        {typeof window !== 'undefined' && (window.location.hostname === 'happyminter' + '.' + currentDomain || window.location.hostname === 'addgal' + '.' + currentDomain) && <ReqFormDiv/>}
        {typeof window !== 'undefined' && window.location.hostname === 'happydox' + '.' + currentDomain && <ReqFormDoc/>}
        {typeof window !== 'undefined' && window.location.hostname.match(/tokenizer/ig) && <ReqFormEasy/>}
        {typeof window !== 'undefined' && (window.location.hostname.match(/motivation/ig) || window.location.hostname === 'nft' + '.' + currentDomain) && <ReqFormMoti/>}
      </NFTModalProvider>
      {showButton && (
        <button onClick={scrollToTop} className={styles.back_to_top}>
          &#8679;
        </button>
      )}
    </>
  )
}
