// --- 快捷鍵設定部分 ---
document.getElementById('changeShortcuts').addEventListener('click', () => {
    // 引導用戶前往擴充功能快捷鍵設定頁面
    alert("要更改快捷鍵，請在 Chrome 擴充功能管理頁面中設置。\n" +
          "1. 打開 chrome://extensions/ \n" +
          "2. 點擊左上角的“選單”圖示，然後選擇“鍵盤快捷鍵” \n" +
          "3. 尋找“Tab Switcher”，然後設置您所需的快捷鍵。");

    // 嘗試打開 chrome://extensions/ 界面
    chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
});

// 恢復顯示當前設定的快捷鍵
function restoreShortcuts() {
    // 快捷鍵是透過 commands API 讀取，這裡僅為顯示目的
    // 為了簡單起見，我們繼續顯示預設值
    // 實際快捷鍵由 manifest.json 和使用者在 chrome://extensions/shortcuts 的設定決定
    document.getElementById('leftShortcutDisplay').innerText = '預設: Ctrl+Left';
    document.getElementById('rightShortcutDisplay').innerText = '預設: Ctrl+Right';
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
        status.textContent = '設定已儲存！';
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