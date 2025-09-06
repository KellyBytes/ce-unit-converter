chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'unitConverter',
    title: 'Unit Converter',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === 'unitConverter' && info.selectionText) {
    // chrome.storage.local.set({ selectedValue: info.selectionText });
    chrome.storage.local.set({ selectedValue: info.selectionText }, () => {
      chrome.action.openPopup();
    });
  }
});
