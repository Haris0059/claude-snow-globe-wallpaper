#!/bin/sh
# Removes everything install.sh added.
set -eu
systemctl --user disable --now snow-globe-wallpaper || true
rm -f "$HOME/.config/systemd/user/snow-globe-wallpaper.service" "$HOME/.local/bin/snow-globe-toggle"
rm -f "$HOME/.local/share/snow-globe-wallpaper/snow-globe.js" "$HOME/.local/share/snow-globe-wallpaper/SnowGlobe.mp4"
rmdir "$HOME/.local/share/snow-globe-wallpaper" 2>/dev/null || true
systemctl --user daemon-reload
echo "Removed."
