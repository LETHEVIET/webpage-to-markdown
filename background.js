// Function to show toast notification
async function showToast(tabId, message, type = 'info') {
  await chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: (msg, toastType) => {
      // Remove existing toast if any
      const existingToast = document.getElementById('markdown-converter-toast');
      if (existingToast) {
        existingToast.remove();
      }

      // Create toast element
      const toast = document.createElement('div');
      toast.id = 'markdown-converter-toast';
      toast.textContent = msg;
      
      // Define colors based on type
      const colors = {
        info: '#4285f4',
        success: '#34a853',
        error: '#ea4335',
        loading: '#4285f4'
      };
      
      // Style the toast
      Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: colors[toastType] || colors.info,
        color: 'white',
        padding: '16px 24px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '2147483647',
        fontSize: '14px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontWeight: '500',
        maxWidth: '400px',
        wordWrap: 'break-word',
        animation: 'slideIn 0.3s ease-out',
        transition: 'opacity 0.3s ease-out'
      });
      
      // Add animation keyframes
      if (!document.getElementById('toast-animation-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-animation-styles';
        style.textContent = `
          @keyframes slideIn {
            from {
              transform: translateX(400px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `;
        document.head.appendChild(style);
      }
      
      document.body.appendChild(toast);
      
      // Auto remove toast after delay (except for loading)
      if (toastType !== 'loading') {
        setTimeout(() => {
          toast.style.opacity = '0';
          setTimeout(() => toast.remove(), 300);
        }, 3000);
      }
    },
    args: [message, type]
  });
}

// Function to copy text to clipboard using content script
async function copyToClipboard(tabId, text) {
  await chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: async (textToCopy) => {
      try {
        // Try modern Clipboard API first
        await navigator.clipboard.writeText(textToCopy);
      } catch (err) {
        // Fallback to execCommand method
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.style.position = 'fixed';
        textarea.style.left = '-999999px';
        textarea.style.top = '-999999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        try {
          document.execCommand('copy');
        } finally {
          document.body.removeChild(textarea);
        }
      }
    },
    args: [text]
  });
}

// Listen for clicks on the extension icon
chrome.action.onClicked.addListener(async (tab) => {
  try {
    // Show loading toast and badge
    await showToast(tab.id, '🔄 Converting to markdown...', 'loading');
    chrome.action.setBadgeText({ text: "..." });
    chrome.action.setBadgeBackgroundColor({ color: "#4285f4" });
    
    // Get the current tab's URL
    const currentUrl = tab.url;
    
    // Create the into.md URL
    const markdownUrl = `https://into.md/${currentUrl}`;
    
    // Fetch the markdown content
    const response = await fetch(markdownUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const markdownContent = await response.text();
    
    // Copy to clipboard using content script
    await copyToClipboard(tab.id, markdownContent);
    
    // Show success toast and badge
    await showToast(tab.id, '✅ Markdown copied to clipboard!', 'success');
    chrome.action.setBadgeText({ text: "✓" });
    chrome.action.setBadgeBackgroundColor({ color: "#34a853" });
    
    // Clear badge after 2 seconds
    setTimeout(() => {
      chrome.action.setBadgeText({ text: "" });
    }, 2000);
    
  } catch (error) {
    console.error("Error fetching markdown:", error);
    
    // Show error toast and badge
    await showToast(tab.id, `❌ Error: ${error.message}`, 'error');
    chrome.action.setBadgeText({ text: "✗" });
    chrome.action.setBadgeBackgroundColor({ color: "#ea4335" });
    
    // Clear badge after 3 seconds
    setTimeout(() => {
      chrome.action.setBadgeText({ text: "" });
    }, 3000);
  }
});