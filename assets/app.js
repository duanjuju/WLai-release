(function () {
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // 粒子网络背景
  var cv = document.getElementById('net');
  if (cv && !reduce) {
    var cx = cv.getContext('2d'), W, H, pts = [], mouse = { x: -1e4, y: -1e4 };
    var fit = function () {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      pts = Array.from({ length: Math.min(90, Math.floor(W * H / 16000)) }, function () {
        return { x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 };
      });
    };
    fit(); addEventListener('resize', fit);
    addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    (function tick() {
      cx.clearRect(0, 0, W, H);
      pts.forEach(function (p, i) {
        p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
        cx.fillStyle = 'rgba(34,211,238,.7)'; cx.fillRect(p.x, p.y, 2, 2);
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) { cx.strokeStyle = 'rgba(124,92,255,' + (.28 * (1 - d / 130)) + ')'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
        }
        var m = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (m < 160) { cx.strokeStyle = 'rgba(34,211,238,' + (.5 * (1 - m / 160)) + ')'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
      });
      requestAnimationFrame(tick);
    })();
  }

  // 打字机
  var tw = document.getElementById('type');
  if (tw) {
    var text = tw.dataset.text, n = 0;
    if (reduce) tw.textContent = text;
    else (function t() { tw.textContent = text.slice(0, ++n); if (n < text.length) setTimeout(t, 55); })();
  }

  // 流程节点：自动轮播，点击后停止轮播并显示该步说明
  var steps = document.querySelectorAll('.flow span'), desc = document.getElementById('flowdesc');
  var show = function (i) {
    steps.forEach(function (s, j) { s.classList.toggle('on', j === i); });
    if (desc) desc.textContent = steps[i].dataset.d;
  };
  if (steps.length) {
    var k = 0, timer = null;
    steps.forEach(function (s, i) {
      s.style.cursor = 'pointer';
      s.addEventListener('click', function () { clearInterval(timer); show(i); });
    });
    if (!reduce) timer = setInterval(function () { show(k); k = (k + 1) % steps.length; }, 2200);
  }

  // 终端示意：进入视口后逐行输出（纯演示文案，非真实运行记录）
  var tb = document.getElementById('termbody');
  if (tb && 'IntersectionObserver' in window) {
    var lines = [
      '<span class="u">&gt; 帮我做一个 30 秒的雨夜追逐短片</span>',
      '<span class="d">[mcp] 创建项目 …</span> <span class="ok">ok</span>',
      '<span class="d">[skill] 拆分镜头 …</span> <span class="ok">ok</span>',
      '<span class="d">[anchors] 固定人物 / 场景 / 风格 …</span> <span class="ok">ok</span>',
      '<span class="d">[canvas] 连接参考并排布镜头 …</span> <span class="ok">ok</span>',
      '<span class="ok">✔ 已生成可编辑初稿，等待你在 WLai 中确认</span>'
    ];
    var played = false;
    new IntersectionObserver(function (es, ob) {
      if (!es[0].isIntersecting || played) return;
      played = true; ob.disconnect();
      var n = 0;
      (function next() {
        tb.innerHTML = lines.slice(0, ++n).join('\n');
        if (n < lines.length) setTimeout(next, reduce ? 0 : 650);
      })();
    }, { threshold: .4 }).observe(document.getElementById('term'));
  }

  var shareCopy = document.getElementById('share-copy');
  var shareNative = document.getElementById('share-native');
  var shareUrl = document.getElementById('share-url');
  var shareStatus = document.getElementById('share-status');
  if (shareUrl && shareStatus && shareCopy) {
    shareCopy.hidden = false;
    shareCopy.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(shareUrl.value);
        shareStatus.textContent = '官网地址已复制。';
      } catch (error) {
        shareUrl.focus();
        shareUrl.select();
        shareStatus.textContent = '已选中官网地址，请手动复制。';
      }
    });
  }
  if (shareUrl && shareStatus && shareNative && navigator.share) {
    shareNative.hidden = false;
    shareNative.addEventListener('click', function () {
      shareStatus.textContent = '';
      navigator.share({ title: document.title, url: shareUrl.value })
        .catch(function (error) {
          if (error.name !== 'AbortError') shareStatus.textContent = '系统分享不可用，请复制官网地址或下载二维码卡片。';
        });
    });
  }

  // 滚动出现
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
    document.documentElement.classList.add('reveal');
  }

  // 卡片跟随光效
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });

  // 推荐安装包:按浏览器信息推测,识别不了就不标
  var ua = navigator.userAgent || '', pf = navigator.platform || '', os = null;
  if (/win/i.test(pf + ua)) os = 'win';
  else if (/mac/i.test(pf + ua)) {
    try {
      var g = document.createElement('canvas').getContext('webgl'), x = g && g.getExtension('WEBGL_debug_renderer_info');
      if (x && /apple m/i.test(g.getParameter(x.UNMASKED_RENDERER_WEBGL))) os = 'mac-arm';
    } catch (e) {}
  }
  var rec = os && document.querySelector('[data-os="' + os + '"]');
  if (rec) rec.classList.add('rec');
})();
