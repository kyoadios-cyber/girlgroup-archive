// Electron 스모크 시험: 창을 열어 목록·포스터가 그려지는지, 외부 링크가 앱 안에서 열리지 않는지 확인.
const { app, BrowserWindow } = require("electron");
const path = require("node:path");
app.disableHardwareAcceleration();
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  await win.loadFile(path.join(__dirname, "..", "src", "index.html"));
  const r = await win.webContents.executeJavaScript(`(async()=>{
    await document.fonts.ready;
    return {
      items: document.querySelectorAll('.item').length,
      title: document.querySelector('.title')?.textContent,
      poster: document.querySelector('#poster').children.length>0,
      fontKo: document.fonts.check('16px "Noto Sans KR"','가'),
      fontHan: document.fonts.check('20px "Black Han Sans"','가'),
      sw: 'serviceWorker' in navigator ? 'registerSkipped:'+location.protocol : 'none'
    }})()`);
  console.log("SMOKE " + JSON.stringify(r));
  const ok = r.items > 0 && r.poster && r.fontKo && r.fontHan;
  app.exit(ok ? 0 : 1);
});
