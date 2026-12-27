// 첫 화면의 대화: 질문을 누르면 미리 받아 둔 답을 보여 준다. 자바스크립트가 없으면 첫 대화만 보인다.
const tabs = [...document.querySelectorAll('[data-talk]')], logs = [...document.querySelectorAll('.talk-log')]
const box = document.getElementById('talk'), say = document.getElementById('say'), wait = document.getElementById('typing')
const still = matchMedia('(prefers-reduced-motion: reduce)')
const tell = (log) => {
  const sec = Number(log.dataset.sec)
  say.textContent = `실제로는 ${sec < 1 ? `1초 안에 (${sec.toFixed(1)}초)` : `${sec.toFixed(1)}초 만에`} 받은 답입니다.`
}
let timer = 0

const show = (index, focusTab = false) => {
  clearTimeout(timer)
  tabs.forEach((tab, i) => {
    const active = i === index
    tab.setAttribute('aria-selected', String(active))
    tab.tabIndex = active ? 0 : -1
  })
  if (focusTab) tabs[index].focus()
  logs.forEach((log, i) => { log.hidden = i !== index })
  const log = logs[index], bot = log.querySelector('.bot')
  box.setAttribute('aria-labelledby', tabs[index].id)
  const done = () => { wait.hidden = true; bot.hidden = false; tell(log) }
  box.scrollTop = 0
  if (still.matches) return done()
  bot.hidden = true; wait.hidden = false; say.textContent = '학교 자료를 찾고 있습니다.'
  timer = setTimeout(done, 700)
}

tabs.forEach((tab, i) => {
  tab.disabled = false
  tab.addEventListener('click', () => show(i))
  tab.addEventListener('keydown', (event) => {
    let next = -1
    if (event.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    if (next < 0) return
    event.preventDefault()
    show(next, true)
  })
})
tell(logs[0])
