// --- 快捷鍵設定部分 ---
document.getElementById('changeShortcuts').addEventListener('click', () => {
    // 引導用戶前往擴充功能快捷鍵設定頁面
    alert("To change the keyboard shortcut, please set it in the Chrome's extensions setting page.\n" +
          "1. Open chrome://extensions/ \n" +
          "2. Click the `Keyboard Shortcuts` setting. \n" +
          "3. Locate `Tab Switcher` and then set the shortcut key you need.");

    // 嘗試打開 chrome://extensions/ 界面
    chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
});

// 恢復顯示當前設定的快捷鍵
function restoreShortcuts() {
    // 快捷鍵是透過 commands API 讀取，這裡僅為顯示目的
    // 為了簡單起見，我們繼續顯示預設值
    // 實際快捷鍵由 manifest.json 和使用者在 chrome://extensions/shortcuts 的設定決定
    document.getElementById('leftShortcutDisplay').innerText = 'Default: Ctrl+Left';
    document.getElementById('rightShortcutDisplay').innerText = 'Default: Ctrl+Right';
}

// --- 音效設定部分 ---

// 儲存音效選項
function saveSoundOption() {
    const sound = document.getElementById('soundSelect').value;
    chrome.storage.sync.set({
        selectedSound: sound
    }, () => {
        // 顯示儲存成功訊息
        const status = document.getElementById('status');
        status.textContent = 'Settings saved！';
        setTimeout(() => {
            status.textContent = '';
        }, 1500);
    });
}

// 恢復音效選項
function restoreSoundOption() {
    chrome.storage.sync.get({
        selectedSound: 'sound_1.wav' // 預設值
    }, (items) => {
        document.getElementById('soundSelect').value = items.selectedSound;
    });
}

// 頁面載入時，恢復所有設定
document.addEventListener('DOMContentLoaded', () => {
    restoreShortcuts();
    restoreSoundOption();
});

// 監聽儲存按鈕點擊事件
document.getElementById('saveSound').addEventListener('click', saveSoundOption);