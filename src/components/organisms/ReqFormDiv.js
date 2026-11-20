import { isMobile, isAndroid } from 'react-device-detect'
import { useContext, useEffect, useState } from 'react'
import { NFTModalContext } from '../providers/NFTModalProvider'
import ReqCardCreation from '../molecules/ReqCardCreation'
import ReqTextCreation from '../molecules/ReqTextCreation'

export default function ReqFormDiv () {
  const { isReqFormOpen, setIsReqFormOpen, currLang } = useContext(NFTModalContext)
  const currentDomain = 'room-house.com'
  const [textOnly, setTextOnly] = useState(false)
  useEffect(() => {
    document.getElementById('alerter').addEventListener('click', showBanner2)
  }, [])

  async function showBanner2 () {
    document.getElementById('alerter').removeEventListener('click', showBanner2)
    document.getElementById('reqformdiv4').style.display = 'block'
    await navigator.clipboard.writeText(document.getElementById('reqformdiv4').innerText)
    setTimeout(() => {
      alert('Hash copied to clipboard! - Хэш копирован в буфер обмена!')
    }, 1000)
  }

  function copyContent () {
    if (document.getElementById('reqformdiv4').style.display === 'block') return
    try {
      // console.log('1: currLang', currLang)
      document.getElementById('alerter').innerHTML = currLang === 'EN' ? 'You understand what PRIVATE KEY is and how to use it? <span style="text-decoration: underline; color: #009; cursor: pointer;">YES</span>' : 'Вы понимаете, для чего нужен PRIVATE KEY? <span style="text-decoration: underline; color: #009; cursor: pointer;">ДА</span>'
      document.getElementById('alerter').style.display = 'block'
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }
  const updateParentState = (newValue) => {
    setTextOnly(newValue)
  }
  const isMifi = typeof window !== 'undefined' && window.location.hostname.match(/addgal/ig)
  const stringaEn = 'Create and Own a'
  const stringbEn = 'Fine Arts'
  const stringcEn = 'Poetry'
  const stringdEn = 'Absolutely FREE - Room-House gives the gift!'
  const stringaRu = 'Создать свой'
  const stringbRu = isMifi ? 'Фотография' : 'Живопись'
  const stringcRu = 'Поэзия'
  const stringdRu = 'Бесплатно - от Румхауса в подарок!'
  const stringeEn = '..from Louvre? No.'
  const stringfEn = '..from Prado? No.'
  const stringgEn = '..from Met? Yes.'
  const stringhEn = '..Alte Pinakothek?'
  const stringeRu = '..из Лувра? Нет.'
  const stringfRu = '..из Прадо? Нет.'
  const stringgRu = '..из Met? Да.'
  const stringhRu = '..Alte Pinakothek?'
  const stringiEn = 'CLICK TO RETURN'
  const stringiRu = 'Кликните чтобы вернуться'
  const stringjEn = 'Select a photo and type the title and a short description:'
  const stringjRu = 'Выберите фото и введите его название и краткое описание:'
  return (
        <div style={{ position: 'fixed', top: '0px', paddingTop: '0px', textAlign: 'center', width: '100%', height: '100%', display: isReqFormOpen ? 'block' : 'none', background: '#001122', zIndex: '100001' }} >
          {!isMifi && !isMobile && <div style={{ position: 'relative', height: '15%', width: '100vw', backgroundColor: '#99ccff', fontSize: isMobile ? '16px' : '36px', lineHeight: '42px', paddingTop: isMobile ? '2px' : '16px' }}>{currLang === 'EN' ? stringaEn : stringaRu} <span onClick={ (e) => { e.stopPropagation(); setTextOnly(!textOnly) } } style={{ cursor: textOnly ? 'pointer' : 'default', color: textOnly ? '#009' : '#000', textDecoration: !textOnly ? 'none' : 'underline' }}>{currLang === 'EN' ? stringbEn : stringbRu}</span>/<span onClick={ (e) => { e.stopPropagation(); setTextOnly(!textOnly) } } style={{ cursor: !textOnly ? 'pointer' : 'default', color: textOnly ? '#000' : '#009', textDecoration: textOnly ? 'none' : 'underline' }}>{currLang === 'EN' ? stringcEn : stringcRu}</span> NFT!<br/>{currLang === 'EN' ? stringdEn : stringdRu}</div>}
          {isMifi && !isMobile && <div style={{ position: 'relative', height: '15%', width: '100vw', backgroundColor: '#99ccff', fontSize: isMobile ? '16px' : '36px', lineHeight: '42px', paddingTop: isMobile ? '2px' : '16px' }}>{currLang === 'EN' ? stringjEn : stringjRu}</div>}
          <div style={{ display: 'flex', position: 'relative', height: '70%', minHeight: '520px', width: '100vw', background: isMifi ? '#001122 url(/mifi1_cropped.jpg) bottom center no-repeat' : '#ccff99', backgroundSize: 'cover' }}>
            <div style={{ position: 'relative', height: '100%', width: '19vw', background: isMifi ? 'transparent' : '#990066 url(/giok_c.jpg) top left no-repeat', float: 'left', padding: '3px' }}><div style={{ position: 'absolute', bottom: '3px', right: '3px', fontSize: '36px', color: '#001122', textAlign: 'left', background: '#ffeedd', display: isMobile || isMifi ? 'none' : 'inline' }}>{currLang === 'EN' ? stringeEn : stringeRu} &#x274C;</div></div>
            <div style={{ position: 'relative', height: '100%', width: '19vw', background: isMifi ? 'transparent' : '#006699 url(/bosch_c.jpg) top left no-repeat', float: 'left' }}><div style={{ position: 'absolute', bottom: '3px', right: '3px', fontSize: '36px', color: '#001122', textAlign: 'left', background: '#ffeedd', display: isMobile || isMifi ? 'none' : 'inline' }}>{currLang === 'EN' ? stringfEn : stringfRu} &#x274C;</div></div>
            <div style={{ position: 'relative', height: '100%', width: '21vw', minWidth: '384px', minHeight: '640px', background: isMifi ? 'transparent' : '#990066', float: 'left' }}>
              <div id='reqformdiv2' onClick={ (e) => { e.stopPropagation() } } style={{ position: 'relative', top: '1vh', left: isMifi && isMobile && !isAndroid ? '6.4vw' : isMifi && !isMobile ? '3vw' : '-0.36vw', margin: '0 auto', width: '360px', maxHeight: '600px', height: '96%', zIndex: '10002' }} >
                {!textOnly && <ReqCardCreation updateParent={updateParentState}/>}
                {textOnly && <ReqTextCreation updateParent={updateParentState}/>}
              </div>
              <div id='alerter' style={{ display: 'none', margin: '10px auto', position: 'relative', left: '-10vw', width: '100%', minWidth: '880px', textAlign: 'left', color: '#012', fontSize: isMobile ? '12px' : '36px', padding: '5px', background: '#ffeedd', zIndex: '10003' }}></div>
              <div id='reqformdiv4' onClick={ (e) => { e.stopPropagation(); copyContent() } } style={{ display: 'none', margin: '10px auto', position: 'relative', left: '-10vw', width: '100%', minWidth: '880px', textAlign: 'left', color: '#012', fontSize: isMobile ? '12px' : '24px', padding: '5px', background: '#ffeedd', zIndex: '10003' }}></div>
              {<div id='reqformdiv5' onClick={ (e) => { e.stopPropagation(); const yon = window.confirm('Saved key, really?'); if (yon) { if (typeof window !== 'undefined' && (window.location.hostname === 'happyminter.' + currentDomain || isMifi)) { location.reload() } else { setIsReqFormOpen(false); if (document.getElementById('getRoom')) document.getElementById('getRoom').style.display = 'block'; document.getElementById('reqformdiv2').style.display = 'block'; document.getElementById('reqformdiv4').style.display = 'none'; document.getElementById('reqformdiv5').style.display = 'none' } } } } style={{ display: 'none', margin: '10px auto', position: 'relative', width: isMobile ? '360px' : '20vw', minWidth: '360px', color: '#fff', fontSize: isMobile ? '12px' : '16px', padding: '2px', backgroundColor: '#334455', cursor: 'pointer' }}>{currLang === 'EN' ? stringiEn : stringiRu}</div>}
            </div>
            <div style={{ position: 'relative', height: '100%', width: '19vw', background: isMifi ? 'transparent' : '#006699 url(/tiz_b.jpg) top left no-repeat', float: 'left' }}><div style={{ position: 'absolute', bottom: '3px', right: '3px', fontSize: '36px', color: '#001122', textAlign: 'left', background: '#ffeedd', display: isMobile || isMifi ? 'none' : 'inline' }}>{currLang === 'EN' ? stringgEn : stringgRu} &#x2705;</div></div>
            <div style={{ position: 'relative', height: '100%', width: '24vw', background: isMifi ? 'transparent' : '#990066 url(/leo_b.jpg) top left no-repeat', float: 'left' }}><div style={{ position: 'absolute', bottom: '3px', right: '3px', fontSize: '36px', color: '#001122', textAlign: 'left', background: '#ffeedd', display: isMobile || isMifi ? 'none' : 'inline' }}>{currLang === 'EN' ? stringhEn : stringhRu} &#x2705;</div></div>
          </div>
          {!isMifi && currLang === 'EN' && !isMobile && <div style={{ position: 'relative', height: '15%', width: '100vw', backgroundColor: '#ff99cc', fontSize: '36px', lineHeight: '42px', paddingTop: '2.5vh' }}>Please use images w/o copyright restrictions<br/>and check <a href='https://iberia.room-house.com/cgi/get_all.pl' target='new'>this list</a> before you mint!</div>}
          {!isMifi && currLang === 'RU' && !isMobile && <div style={{ position: 'relative', height: '15%', width: '100vw', backgroundColor: '#ff99cc', fontSize: '36px', lineHeight: '42px', paddingTop: '2.5vh' }}>Используйте изображения только из Public Domain<br/>и проверьте <a href='https://iberia.room-house.com/cgi/get_all.pl' target='new'>этот список</a> перед печатью!</div>}
          {isMifi && currLang === 'EN' && !isMobile && <div style={{ position: 'relative', height: '15%', width: '100vw', backgroundColor: '#ff99cc', fontSize: '36px', lineHeight: '42px', paddingTop: '2.5vh' }}>Please use images w/o copyright restrictions.</div>}
          {isMifi && currLang === 'RU' && !isMobile && <div style={{ position: 'relative', height: '15%', width: '100vw', backgroundColor: '#ff99cc', fontSize: '36px', lineHeight: '42px', paddingTop: '2.5vh' }}>Используйте пожалуйста только изображения из Public Domain.</div>}
        </div>
  )
}
