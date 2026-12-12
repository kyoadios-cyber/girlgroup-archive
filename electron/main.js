"use strict";
const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("node:path");

const INDEX = path.join(__dirname, "..", "src", "index.html");

// 같은 앱을 두 번 실행하지 않음
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

function isSafeExternal(url) {
  try {
    return ["https:", "http:"].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 480,
    minHeight: 600,
    title: "K-POP 걸그룹 아카이브",
    backgroundColor: "#ecebe7",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  // 바깥 링크(나무위키·유튜브 등)는 앱 안이 아니라 기본 브라우저로 연다
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternal(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  // 앱 창이 다른 주소로 이동하지 못하게 막는다 (해시 이동은 같은 파일이라 허용)
  win.webContents.on("will-navigate", (e, url) => {
    const target = new URL(url);
    if (target.protocol !== "file:") {
      e.preventDefault();
      if (isSafeExternal(url)) shell.openExternal(url);
    }
  });

  win.loadFile(INDEX);
  return win;
}

app.on("second-instance", () => {
  const [win] = BrowserWindow.getAllWindows();
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
