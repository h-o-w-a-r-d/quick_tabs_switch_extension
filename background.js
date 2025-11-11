chrome.runtime.onInstalled.addListener(() => {
    // 設置初始值
    chrome.storage.sync.set({
        selectedSound: 'sound_1.wav' // 預設音效
    });
});

chrome.commands.onCommand.addListener((command) => {
    if (command === "switch-tab-left") {
        switchTab(-1);
    } else if (command === "switch-tab-right") {
        switchTab(1);
    }
});

function switchTab(direction) {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
        if (tabs.length <= 1) return; // 如果只有一個分頁，則不執行任何操作
        chrome.tabs.query({ active: true, currentWindow: true }, (activeTabs) => {
            let currentIndex = activeTabs[0].index;
            let newIndex = (currentIndex + direction + tabs.length) % tabs.length;
            chrome.tabs.update(tabs[newIndex].id, { active: true }, () => {
                chrome.tabs.get(tabs[newIndex].id, (tab) => {
                    // 只有當前頁面不是 chrome:// 或 edge:// 頁面時才播放音效
                    if (!tab.url.startsWith('chrome://') && !tab.url.startsWith('edge://')) {
                        playSoundBasedOnSetting(tabs[newIndex].id);
                    }
                });
            });
        });
    });
}

function playSoundBasedOnSetting(tabId) {
    chrome.storage.sync.get({
        selectedSound: 'sound_1.wav' // 預設值
    }, (items) => {
        if (items.selectedSound !== 'mute') {
            playSoundOnTab(tabId, items.selectedSound);
        }
    });
}

// 在指定標籤頁上播放音效
function playSoundOnTab(tabId, soundFile) {
    chrome.scripting.executeScript({
        target: { tabId: tabId },
        func: (fileName) => {
            try {
                const audio = new Audio(chrome.runtime.getURL(fileName));
                audio.play();
            } catch (e) {
                console.error("Error playing sound:", e);
            }
        },
        args: [soundFile]
    });
}