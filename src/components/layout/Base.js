import { isMobile, isAndroid } from 'react-device-detect'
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
import { store } from '../../../store/store'

const currentDomain = 'room-house.com'

export default function BaseLayout ({ children }) {
  const { network, balance, isReady, hasWeb3 } = useContext(Web3Context)
  // const { setIsReqFormOpen } = useContext(NFTModalContext)
  const isLowOnEther = balance < 0
  const [showButton, setShowButton] = useState(false)

  const scrollToNext = () => {
    const state = store.getState()
    const storedFilteredItemsList = state.storedFilteredItemsList
    const addOn = isMobile ? 72 : 72
    const currPageYOffset = window.pageYOffset
    const { currentTops } = storedFilteredItemsList; let nextVal = 0; for (let i = 0, l = currentTops.length; i < l; i++) { if (currentTops[i] > window.pageYOffset + addOn) { nextVal = currentTops[i]; break } }
    // minus height of NavBar
    nextVal = isAndroid ? nextVal - addOn + 1 : nextVal - addOn
    setTimeout(() => { if (window.pageYOffset === currPageYOffset) { console.log('nothing happened! nextval', nextVal, 'offset', window.pageYOffset); setShowButton(false); window.scrollTo({ top: isAndroid ? window.pageYOffset + 530 : window.pageYOffset - 1, behavior: 'smooth' }) } }, 2000)
    // if (window.pageYOffset + window.innerHeight < document.documentElement.scrollHeight) {
    if (parseInt(window.pageYOffset) === parseInt(nextVal)) nextVal += 1
    window.scrollTo({
      top: isMobile ? nextVal > 0 ? nextVal : window.pageYOffset + 530 : nextVal || window.pageYOffset + 540,
      behavior: 'smooth' // for smoothly scrolling
    })
    document.getElementById('toggleLightBgr').style.backgroundColor = '#234' // set default
  }

  useEffect(() => {
    window.addEventListener('scroll', () => {
      const state = store.getState()
      const storedFilteredItemsList = state.storedFilteredItemsList; const { storedFilteredItems, currentTops, fullyLoaded } = storedFilteredItemsList; const maxT = Math.max(...currentTops)
      // NB: near bottom is not good because it happens in either finished items or in process of pulling new ones
      const toBeFinished = !storedFilteredItems.length // grab param is 48
      const nearBottom = window.pageYOffset > maxT - 420 && toBeFinished // ugly but realistic
      // console.log('near bottom', nearBottom, 'to be finished', toBeFinished, 'max top', maxT, 'offset', window.pageYOffset, 'len', storedFilteredItems.length, 'full', fullyLoaded)
      const hideBackButton = (typeof window !== 'undefined' && window.location.hostname === 'shopping' + '.' + currentDomain && isMobile)
      if (window.pageYOffset > 0 && !nearBottom && !hideBackButton && fullyLoaded) {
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
        <button id={'scroller'} onClick={scrollToNext} className={styles.back_to_top} style={{ opacity: showButton ? '1' : '0.5', background: '#090', padding: '10px', fontSize: '72px' }}>
          &#8681;
        </button>
    </>
  )
}
