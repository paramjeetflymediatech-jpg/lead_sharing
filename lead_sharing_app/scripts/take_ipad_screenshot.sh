#!/bin/bash

# Get the absolute path of the scripts directory
SCRIPTS_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$( dirname "$SCRIPTS_DIR" )"

# Create iPad screenshots directory relative to project root
SCREENSHOTS_DIR="$PROJECT_ROOT/ios_screenshots/ipad"
mkdir -p "$SCREENSHOTS_DIR"

# Generate timestamped filename
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")
FILENAME="ipad_screenshot_${TIMESTAMP}.png"
FILEPATH="$SCREENSHOTS_DIR/$FILENAME"

echo "📸 Taking iPad screenshot..."

# Check if an iOS simulator is booted
BOOTED_CHECK=$(xcrun simctl list devices booted | grep "(Booted)")

if [ -z "$BOOTED_CHECK" ]; then
    echo "❌ Error: No iOS simulator is currently running."
    echo "Please start your iPad simulator first."
    exit 1
fi

# Capture the screenshot from the booted simulator
xcrun simctl io booted screenshot "$FILEPATH"

if [ $? -eq 0 ]; then
    echo "📏 Resizing to App Store iPad dimensions (12.9\" Display)..."
    
    # Get current dimensions
    WIDTH=$(sips -g pixelWidth "$FILEPATH" | awk '/pixelWidth/ {print $2}')
    HEIGHT=$(sips -g pixelHeight "$FILEPATH" | awk '/pixelHeight/ {print $2}')
    
    if [ "$WIDTH" -lt "$HEIGHT" ]; then
        # Portrait: Target 2048 x 2732
        sips -z 2732 2048 "$FILEPATH" > /dev/null
    else
        # Landscape: Target 2732 x 2048
        sips -z 2048 2732 "$FILEPATH" > /dev/null
    fi
    
    echo "✅ Success! Resized screenshot saved to: $FILEPATH"
    # Open the file automatically for preview
    open "$FILEPATH"
else
    echo "❌ Failed to take screenshot."
    exit 1
fi
