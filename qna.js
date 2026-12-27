// Q&A 찾기. 자바스크립트가 없어도 질문과 답은 모두 읽을 수 있다.
const items = [...document.querySelectorAll('.qa details')], find = document.getElementById('find'), count = document.getElementById('count'), none = document.getElementById('none')

find.closest('.find').hidden = false
find.addEventListener('input', () => {
  const words = find.value.toLowerCase().split(/\s+/).filter(Boolean)
  let shown = 0
  for (const item of items) {
    item.hidden = !words.every((word) => item.textContent.toLowerCase().includes(word))
    if (!item.hidden) shown++
  }
  for (const group of document.querySelectorAll('.qa > section')) group.hidden = !group.querySelector('details:not([hidden])')
  none.hidden = shown > 0
  count.textContent = !words.length ? '' : `${shown}개 찾음`
})

/** 주소에 질문이 적혀 있으면 그 질문을 펼친다. */
function open() {
  const item = document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (item?.tagName === 'DETAILS') { item.open = true; item.scrollIntoView() }
}
addEventListener('hashchange', open)
open()

