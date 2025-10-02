# Markdown Converter Chrome Extension

A simple Chrome extension that converts any webpage to markdown format and copies it to your clipboard using [into.md](https://into.md).

## Features

- One-click conversion to markdown
- Automatically copies content to clipboard
- Toast notifications for visual feedback
- Fast and lightweight
- Clean, modern UI with loading indicators

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked"
5. Select the `markdown-converter` folder

## Usage

1. Navigate to any webpage you want to convert
2. Click the Markdown Converter extension icon in your browser toolbar
3. Wait for the conversion (you'll see a loading toast)
4. The markdown content will be automatically copied to your clipboard
5. Paste it anywhere you need!

## Visual Feedback

- **Loading**: Blue toast with "Converting to markdown..." message
- **Success**: Green toast with "Markdown copied to clipboard!" message
- **Error**: Red toast with error details if something goes wrong

## Permissions

- `activeTab` - To access the current tab's URL
- `scripting` - To inject clipboard functionality
- `host_permissions` - To fetch content from into.md

## How It Works

1. Captures the current tab's URL
2. Sends the URL to `https://into.md/[your-url]`
3. Fetches the markdown content
4. Copies it to your clipboard using the Clipboard API
5. Shows toast notifications for each step

## Files

- `manifest.json` - Extension configuration
- `background.js` - Main extension logic
- `icon-*.png` - Extension icons

## Troubleshooting

**Clipboard not working?**
- Make sure you've granted the necessary permissions
- Reload the extension after making changes

**Toast not appearing?**
- Check if the website allows content injection
- Try on a different webpage

## License

MIT

## Credits

Powered by [into.md](https://into.md) for markdown conversion.
