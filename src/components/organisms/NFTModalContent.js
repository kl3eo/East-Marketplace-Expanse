import { Grid, Paper } from '@mui/material'
import { makeStyles } from '@mui/styles'
import Image from 'next/image'
import NavDesc from '../atoms/NavDesc'
import { isMobile, isAndroid } from 'react-device-detect'
import { useEffect } from 'react'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    margin: '15px 25px',
    [theme.breakpoints.up('sm')]: {
      justifyContent: 'center',
      width: '50%'
    }
  },
  mainContainer: {
    borderRadius: '3px',
    height: '90vh',
    overflowY: 'scroll',
    flexDirection: 'row-reverse',
    [theme.breakpoints.up('sm')]: {
      flexDirection: 'row',
      flexWrap: 'nowrap',
      overflowY: 'hidden'
    }
  },
  imageContainer: {
    height: 'inherit',
    [theme.breakpoints.down('sm')]: {
      height: 'auto'
    }
  }
}))

let count = 0

export default function NFTModalContent ({ nft, onClick, lang }) {
  const classes = useStyles()
  const langue = lang === 'RU' ? 'russian' : 'english'
  const ifrSrc = 'https://room-house.com/cgi/ru/tclub.new?mode=forum&lang=' + langue + '&anchor=' + nft.tokenId
  const opener = () => { document.getElementById('forumContainer').style.display = 'table'; if (!isMobile) document.getElementById('opener').style.display = 'none' }
  const closer = () => { document.getElementById('forumContainer').style.display = 'none'; if (isMobile) document.getElementById('imageContainer').click(); if (!isMobile) document.getElementById('opener').style.display = 'block' }
  const forumContainer = <div id={'forumContainer'} style={{ position: 'fixed', left: '0', zIndex: '1112', textAlign: 'center', width: isMobile ? '100%' : '50%', minWidth: '390px', height: '100vh', display: 'none', background: 'transparent' }} onClick={closer}><div id={'forumBox'} style={{ position: 'absolute', verticalAlign: 'middle', display: 'table-cell', width: isMobile ? '98%' : '60%', height: '96vh', margin: '0 auto', minHeight: '480px', borderRadius: '2vw', border: '3px solid #369', background: '#fed', color: '#369', padding: '5%', textAlign: 'center' }} onClick={ (e) => { e.stopPropagation() } }><div style={{ zIndex: '1113', fontSize: isMobile ? '60px' : '45px', background: '#9cf', position: 'absolute', top: '0', right: isMobile ? '40px' : '20px', cursor: 'pointer' }} onClick={closer}>X</div><iframe id={'ifrContainer'} src={ifrSrc} allow={'clipboard-write'} style={{ transform: isMobile ? 'scale(0.8, 0.99)' : 'none', position: 'absolute', left: '0', width: '100%', height: isMobile ? '98vh' : '88vh', paddingBottom: '5vh' }}></iframe></div></div>
  const sp = 'https://room-house.com'
  // to see new comments from yourselves count
  const fu = (event) => { if (event.origin !== sp) return; if (event.origin === sp) { const obj = JSON.parse(event.data); const anc = parseInt(obj.anchor); if (obj.action === 'Bound' && anc === parseInt(nft.tokenId) && !count) { count++; nft.numComments++ } } }
  useEffect(() => {
    if (count) window.removeEventListener('message', fu); count = 0
    window.addEventListener('message', fu)
    if (!isMobile) opener()
    // if (!isMobile) setTimeout(() => { opener() }, 1000) // give time to load iframe content
  }, [nft])
  return (
    <Paper className={classes.root}>
      <Grid container className={classes.mainContainer}>
        <Grid item className={classes.imageContainer}>
          <Image id="imageContainer" src={nft.image} alt={nft.title} layout='fill' objectFit='contain' loading='lazy' placeholder='blur' blurDataURL='data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAALABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAgDBgf/xAAkEAACAgEEAQQDAAAAAAAAAAABAgMEEQAFBiESEyIxgUFRcf/EABUBAQEAAAAAAAAAAAAAAAAAAAAC/8QAGBEAAwEBAAAAAAAAAAAAAAAAAAERIRL/2gAMAwEAAhEDEQA/ALTsfEeQJx/d1v2Tbvt0iSTl4vId+39A9d/0aLfA91rbY8MFiKSWzIIfOLziaMM2fLOSeuvjWyU0Qw5KLkk561I0SMQCoxj41SzA43YKbY4jzOxIX2lblisC0fqNY7LoxRvrKn60aaFaVapmOrAkEZJcrGPEZJyTgfknRpC+2f/Z' onClick={onClick} style={{ borderWidth: '0px', outline: 'none' }}/><div id='opener' style={{ background: '#fed', fontSize: '30px', padding: '10px', position: 'absolute', bottom: '20px', right: isMobile ? isAndroid ? '2vw' : lang === 'RU' ? '5vw' : '7vw' : '5vw', cursor: 'pointer', borderRadius: '10px', display: isMobile ? 'block' : 'block' }} onClick={opener}>{ lang === 'RU' ? nft.numComments > 0 ? 'Открыть Комментарии' : 'Добавить Комментарий' : 'Open/Add a Comment' }</div><div style={{ zIndex: '1113', background: '#9cf', fontSize: '24px', padding: '10px', position: 'absolute', bottom: '20px', left: isMobile ? isAndroid ? '2vw' : '5vw' : '5vw', borderRadius: '10px', display: isMobile ? 'none' : 'block' }}><span>{nft.name}</span><br/><NavDesc title={nft.description} href={'/?' + nft.description}/></div>
        </Grid>
      </Grid>{forumContainer}
    </Paper>
  )
}
