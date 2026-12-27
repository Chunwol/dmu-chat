// 첫 화면의 대화: 질문을 누르면 미리 받아 둔 답을 보여 준다. 자바스크립트가 없으면 첫 대화만 보인다.
const chips = [...document.querySelectorAll('[data-talk]')], logs = [...document.querySelectorAll('.talk-log')]
const box = document.getElementById('talk'), say = document.getElementById('say'), wait = document.getElementById('typing')
const still = matchMedia('(prefers-reduced-motion: reduce)')
const tell = (log) => {
  const sec = Number(log.dataset.sec)
  say.textContent = `실제로는 ${sec < 1 ? '1초 안에' : `${Math.round(sec)}초 만에`} 받은 답입니다.`
}
let timer = 0

const show = (index) => {
  clearTimeout(timer)
  chips.forEach((chip, i) => chip.setAttribute('aria-pressed', String(i === index)))
  logs.forEach((log, i) => { log.hidden = i !== index })
  const log = logs[index], bot = log.querySelector('.bot')
  const done = () => { wait.hidden = true; bot.hidden = false; tell(log) }
  box.scrollTop = 0
  if (still.matches) return done()
  bot.hidden = true; wait.hidden = false; say.textContent = '학교 자료를 찾고 있습니다.'
  timer = setTimeout(done, 900)
}
chips.forEach((chip, i) => { chip.disabled = false; chip.addEventListener('click', () => show(i)) })
tell(logs[0])
