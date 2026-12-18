
/* ---------------------------------------------------------------------------
   点阵加载（v4.12.0）—— 等 search.xml / 匹配期间显示 20×20 的呼吸点阵。
   原先是一个 fa-spinner 转圈，看不出「在翻索引」这件事；点阵两个光核缓慢游走，
   比转圈更安静，也和站上玻璃语言里的小点元素一致。reduced-motion 下只画一帧静态。
   允许同时挂多个（搜索框标题栏 + 首次打开时的「加载数据」占位）共用一个 rAF。
--------------------------------------------------------------------------- */
const rjDotLoader = (() => {
  const N = 12
  const SIZE = 44
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const live = new Map()   // host -> { canvas, ctx }
  let raf = 0
  let start = 0

  const paintOne = (canvas, ctx, now) => {
    const t = (now - start) / 1000
    const dpr = canvas.width / SIZE
    const step = SIZE / N
    const dot = Math.max(1.4, step * 0.52) * dpr
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#ffffff'
    // 两个光核反向绕行，形成一团会呼吸的点云
    const c1x = 0.5 + 0.30 * Math.cos(t * 0.9)
    const c1y = 0.5 + 0.30 * Math.sin(t * 1.15)
    const c2x = 0.5 - 0.30 * Math.cos(t * 0.75 + 1.6)
    const c2y = 0.5 - 0.30 * Math.sin(t * 1.0 + 0.4)
    const sigma2 = 2 * 0.16 * 0.16
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const px = (x + 0.5) / N
        const py = (y + 0.5) / N
        const d1 = (px - c1x) * (px - c1x) + (py - c1y) * (py - c1y)
        const d2 = (px - c2x) * (px - c2x) + (py - c2y) * (py - c2y)
        const g = Math.max(Math.exp(-d1 / sigma2), Math.exp(-d2 / sigma2))
        // 只留高斯的亮核，不加底噪：不然暗点会把整块方格描出一条硬边
        const a = 0.95 * g
        if (a < 0.06) continue
        ctx.globalAlpha = a
        ctx.fillRect((x + 0.5) * step * dpr - dot / 2, (y + 0.5) * step * dpr - dot / 2, dot, dot)
      }
    }
    ctx.globalAlpha = 1
  }

  const tick = (now) => {
    live.forEach(({ canvas, ctx }) => { if (canvas.isConnected) paintOne(canvas, ctx, now) })
    raf = live.size && !reduce && !document.hidden ? requestAnimationFrame(tick) : 0
  }

  return {
    show (host, label) {
      if (!host || live.has(host)) return
      host.dataset.rjDots = '1'
      host.innerHTML = '<canvas class="rj-dots" width="' + SIZE * 2 + '" height="' + SIZE * 2 + '"></canvas>' +
        '<span class="rj-dots-label">' + (label || '翻索引中') + '</span>'
      const canvas = host.querySelector('canvas')
      canvas.style.width = SIZE + 'px'
      canvas.style.height = SIZE + 'px'
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      if (!start) start = performance.now()
      live.set(host, { canvas, ctx })
      paintOne(canvas, ctx, performance.now())
      if (!reduce && !raf) raf = requestAnimationFrame(tick)
    },
    hide (host) {
      live.delete(host)
      if (!live.size && raf) { cancelAnimationFrame(raf); raf = 0 }
    }
  }
})()

const __lsBoot = () => {
  let loadFlag = false
  let dataObj = []
  const $searchMask = document.getElementById('search-mask')

  const openSearch = () => {
    const bodyStyle = document.body.style
    bodyStyle.width = '100%'
    bodyStyle.overflow = 'hidden'
    btf.animateIn($searchMask, 'to_show 0.5s')
    btf.animateIn(document.querySelector('#local-search .search-dialog'), 'titleScale 0.5s')
    setTimeout(() => { document.querySelector('#local-search-input input').focus() }, 100)
    if (!loadFlag) {
      search()
      loadFlag = true
    }
    // shortcut: ESC
    document.addEventListener('keydown', function f (event) {
      if (event.code === 'Escape') {
        closeSearch()
        document.removeEventListener('keydown', f)
      }
    })
  }

  const closeSearch = () => {
    const bodyStyle = document.body.style
    bodyStyle.width = ''
    bodyStyle.overflow = ''
    btf.animateOut(document.querySelector('#local-search .search-dialog'), 'search_close .5s')
    btf.animateOut($searchMask, 'to_hide 0.5s')
  }

  const searchClickFn = () => {
    document.querySelector('#search-button > .search').addEventListener('click', openSearch)
  }

  const searchClickFnOnce = () => {
    document.querySelector('#local-search .search-close-button').addEventListener('click', closeSearch)
    $searchMask.addEventListener('click', closeSearch)
    if (GLOBAL_CONFIG.localSearch.preload) dataObj = fetchData(GLOBAL_CONFIG.localSearch.path)
  }

  // check url is json or not
  const isJson = url => {
    const reg = /\.json$/
    return reg.test(url)
  }

  const fetchData = async (path) => {
    let data = []
    const response = await fetch(path)
    if (isJson(path)) {
      data = await response.json()
    } else {
      const res = await response.text()
      const t = await new window.DOMParser().parseFromString(res, 'text/xml')
      const a = await t
      data = [...a.querySelectorAll('entry')].map(item =>{
        return {
          title: item.querySelector('title').textContent,
          content: item.querySelector('content') && item.querySelector('content').textContent,
          url: item.querySelector('url').textContent
        }
      })
    }
    if (response.ok) {
      const $loadDataItem = document.getElementById('loading-database')
      rjDotLoader.hide($loadDataItem)
      $loadDataItem.nextElementSibling.style.display = 'block'
      $loadDataItem.remove()
    }
    return data
  }

  const search = () => {
    if (!GLOBAL_CONFIG.localSearch.preload) {
      // 首次打开：preload 关着，这里要等整份 search.xml（几百 KB），给点阵反馈
      rjDotLoader.show(document.getElementById('loading-database'), '正在加载索引')
      dataObj = fetchData(GLOBAL_CONFIG.localSearch.path)
    }

    const $input = document.querySelector('#local-search-input input')
    const $resultContent = document.getElementById('local-search-results')
    const $loadingStatus = document.getElementById('loading-status')

    $input.addEventListener('input', function () {
      const keywords = this.value.trim().toLowerCase().split(/[\s]+/)
      if (keywords[0] !== '') {
        // 索引还在下载时，上面已经有「正在加载索引」的点阵，这里不再叠一个
        if (!document.getElementById('loading-database')) rjDotLoader.show($loadingStatus)
      }

      $resultContent.innerHTML = ''
      let str = '<div class="search-result-list">'
      if (keywords.length <= 0) return
      let count = 0
      // perform local searching
      dataObj.then(data => {
        data.forEach(data => {
          let isMatch = true
          let dataTitle = data.title ? data.title.trim().toLowerCase() : ''
          const dataContent = data.content ? data.content.trim().replace(/<[^>]+>/g, '').toLowerCase() : ''
          const dataUrl = data.url.startsWith('/') ? data.url : GLOBAL_CONFIG.root + data.url
          let indexTitle = -1
          let indexContent = -1
          let firstOccur = -1
          // only match articles with not empty titles and contents
          if (dataTitle !== '' || dataContent !== '') {
            keywords.forEach((keyword, i) => {
              indexTitle = dataTitle.indexOf(keyword)
              indexContent = dataContent.indexOf(keyword)
              if (indexTitle < 0 && indexContent < 0) {
                isMatch = false
              } else {
                if (indexContent < 0) {
                  indexContent = 0
                }
                if (i === 0) {
                  firstOccur = indexContent
                }
              }
            })
          } else {
            isMatch = false
          }

          // show search results
          if (isMatch) {
            if (firstOccur >= 0) {
              // cut out 130 characters
              // let start = firstOccur - 30 < 0 ? 0 : firstOccur - 30
              // let end = firstOccur + 50 > dataContent.length ? dataContent.length : firstOccur + 50
              let start = firstOccur - 30
              let end = firstOccur + 100
              let pre = ''
              let post = ''

              if (start < 0) {
                start = 0
              }

              if (start === 0) {
                end = 100
              } else {
                pre = '...'
              }

              if (end > dataContent.length) {
                end = dataContent.length
              } else {
                post = '...'
              }

              let matchContent = dataContent.substring(start, end)
              // 摘要里经常夹着代码块边界（/* ====、*/、##），看着像报错，先清掉连续符号
              // 摘要来自 search.xml 的正文，css/scss 片段经常整段落进来（{--dim2}; .log{color:#86869b} 这种）。
              // 先砍 <style>/<script> 块、花括号块、选择器行与颜色值，再收标点，最后压空白。
              matchContent = matchContent
                .replace(/<style[\s\S]*?<\/style>/gi, ' ')
                .replace(/<script[\s\S]*?<\/script>/gi, ' ')
                .replace(/\{[^{}]{0,400}\}/g, ' ')
                .replace(/--[a-z0-9-]+\s*:\s*[^;{}]{0,40};?/gi, ' ')
                .replace(/[a-z-]+\s*:\s*(#[0-9a-f]{3,8}|rgba?\([^)]*\)|\d+(\.\d+)?(px|rem|em|vh|vw|s|ms|%)?)\s*;?/gi, ' ')
                .replace(/[/*#~=`|]{2,}/g, ' ')
                .replace(/[{}<>;]+/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
              // 有些文章内联样式在 search.xml 里没有花括号包着，摘录会切在 css 中间，
              // 单靠删块删不干净：按词判断，成片的 css 记号（.class / :hover / prop:val / 12px）直接剔掉。
              {
                const words = matchContent.split(/\s+/)
                const isCss = (w) => /^[.:#][a-z][\w-]*$/.test(w) ||
                  /^[a-z-]+:[^/\s]/.test(w) ||
                  /^\d+(\.\d+)?(px|rem|em|vh|vw|s|ms|%)$/.test(w) ||
                  /^(rgba?|hsla?)\(/.test(w)
                if (words.filter(isCss).length >= 3) {
                  matchContent = words.filter(w => !isCss(w) || /[\u4e00-\u9fa5]/.test(w)).join(' ').trim()
                }
              }

              // 清完只剩标点/零星字母时，摘要已经没有信息量：宁可不显示，也不塞一行「......」
              if (matchContent.replace(/[^\w\u4e00-\u9fa5]/g, '').length < 8) {
                matchContent = ''
              }

              // highlight all keywords
              keywords.forEach(keyword => {
                const regS = new RegExp(keyword, 'gi')
                matchContent = matchContent.replace(regS, '<span class="search-keyword">' + keyword + '</span>')
                dataTitle = dataTitle.replace(regS, '<span class="search-keyword">' + keyword + '</span>')
              })

              str += '<div class="local-search__hit-item"><a href="' + dataUrl + '" class="search-result-title">' + dataTitle + '</a>'
              count += 1

              if (dataContent !== '') {
                if (matchContent) str += '<p class="search-result">' + pre + matchContent + post + '</p>'
              }
            }
            str += '</div>'
          }
        })
        if (count === 0) {
          str += '<div id="local-search__hits-empty">' + GLOBAL_CONFIG.localSearch.languages.hits_empty.replace(/\$\{query}/, this.value.trim()) +
            '</div>'
        }
        str += '</div>'
        $resultContent.innerHTML = str
        rjDotLoader.hide()
        if (keywords[0] !== '') $loadingStatus.innerHTML = ''
        window.pjax && window.pjax.refresh($resultContent)
      })
    })
  }

  searchClickFn()
  searchClickFnOnce()

  // Ctrl/⌘ + K 唤起搜索（只绑一次，pjax 切换后不重复）
  if (!window.__rjSearchHotkey) {
    window.__rjSearchHotkey = true
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault()
        var dlg = document.querySelector('#local-search .search-dialog')
        if (dlg && btf.isHidden(dlg)) {
          openSearch()
          var inp = document.querySelector('.local-search-box--input')
          if (inp) setTimeout(function () { inp.focus() }, 120)
        } else closeSearch()
      }
    })
  }

  // pjax
  window.addEventListener('pjax:complete', () => {
    !btf.isHidden($searchMask) && closeSearch()
    searchClickFn()
  })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', __lsBoot, { once: true })
} else {
  __lsBoot()
}
