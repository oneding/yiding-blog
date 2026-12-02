/* 分享到微信：自注入浮动按钮 + 二维码弹层（本地生成二维码，无外部服务） */
(function () {
  if (window.__wxShareInit) return;
  window.__wxShareInit = true;
  var css = document.createElement('style');
  css.textContent = [
    '.wxshare-btn{position:fixed;right:22px;bottom:22px;z-index:9999;width:46px;height:46px;border-radius:50%;',
    'background:#8c2b26;color:#fff;border:none;cursor:pointer;font-size:12px;letter-spacing:1px;',
    'box-shadow:0 2px 10px rgba(0,0,0,.18);font-family:inherit;}',
    '.wxshare-btn:hover{background:#a03a32}',
    '.wxshare-mask{position:fixed;inset:0;z-index:10000;background:rgba(20,16,12,.45);display:none;',
    'align-items:center;justify-content:center;}',
    '.wxshare-mask.open{display:flex}',
    '.wxshare-card{background:#fbf9f3;border:1px solid #e4dcc8;border-radius:6px;padding:26px 30px 22px;',
    'max-width:300px;text-align:center;font-family:"Noto Serif SC","Songti SC","SimSun",serif;}',
    '.wxshare-card h3{margin:0 0 4px;font-size:17px;letter-spacing:.15em;color:#26221d;}',
    '.wxshare-card .tip{font-size:12.5px;color:#8a8071;line-height:1.8;margin:10px 0 14px;}',
    '.wxshare-qr{background:#fff;padding:10px;border:1px solid #e4dcc8;display:inline-block;}',
    '.wxshare-qr svg,.wxshare-qr img{display:block;width:200px;height:200px;}',
    '.wxshare-card .row{margin-top:16px;}',
    '.wxshare-card button{font-family:inherit;font-size:13px;padding:7px 16px;margin:0 5px;cursor:pointer;',
    'border:1px solid #8c2b26;background:#8c2b26;color:#fff;border-radius:3px;letter-spacing:.1em;}',
    '.wxshare-card button.ghost{background:transparent;color:#8c2b26;}',
    '.wxshare-card button:hover{opacity:.88}',
    '.wxshare-toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:10001;',
    'background:#26221d;color:#fff;font-size:13px;padding:8px 18px;border-radius:4px;display:none;font-family:inherit;}',
    '.wxshare-toast.show{display:block}',
    '@media print{.wxshare-btn,.wxshare-mask,.wxshare-toast{display:none!important}}'
  ].join('');
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.className = 'wxshare-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', '分享到微信');
  btn.textContent = '分享';
  document.body.appendChild(btn);

  var mask = document.createElement('div');
  mask.className = 'wxshare-mask';
  mask.innerHTML =
    '<div class="wxshare-card">' +
    '<h3>分享到微信</h3>' +
    '<div class="wxshare-qr" id="wxshare-qr"></div>' +
    '<p class="tip">打开微信「扫一扫」扫描二维码，<br>即可在手机上阅读并转发这篇文章。</p>' +
    '<div class="row"><button type="button" id="wxshare-copy">复制链接</button>' +
    '<button type="button" class="ghost" id="wxshare-close">关 闭</button></div>' +
    '</div>';
  document.body.appendChild(mask);

  var toast = document.createElement('div');
  toast.className = 'wxshare-toast';
  document.body.appendChild(toast);

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__wxshareTt);
    window.__wxshareTt = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  function renderQR() {
    var box = document.getElementById('wxshare-qr');
    box.innerHTML = '';
    try {
      var qr = qrcode(0, 'M');
      qr.addData(location.href);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0 });
    } catch (e) {
      box.textContent = '二维码生成失败（URL 过长）';
    }
  }

  btn.addEventListener('click', function () {
    renderQR();
    mask.classList.add('open');
  });
  mask.addEventListener('click', function (e) {
    if (e.target === mask) mask.classList.remove('open');
  });
  document.getElementById('wxshare-close').addEventListener('click', function () {
    mask.classList.remove('open');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') mask.classList.remove('open');
  });
  document.getElementById('wxshare-copy').addEventListener('click', function () {
    var url = location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { showToast('链接已复制'); },
        function () { showToast('复制失败，请手动复制地址栏链接'); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = url; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast('链接已复制'); }
      catch (e) { showToast('复制失败，请手动复制地址栏链接'); }
      document.body.removeChild(ta);
    }
  });
})();
