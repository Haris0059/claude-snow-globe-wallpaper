#!/bin/sh
# Installs the wallpaper for the current user. GNOME on X11 only; no root needed.
set -eu
cd "$(dirname "$0")"

if [ "${XDG_SESSION_TYPE:-}" != x11 ]; then
    echo "This installer needs an X11 session (yours: ${XDG_SESSION_TYPE:-unknown})." >&2
    echo "See SETUP.md for Wayland, Windows and macOS." >&2
    exit 1
fi
case "${XDG_CURRENT_DESKTOP:-}" in
    *GNOME*) ;;
    *) echo "This installer needs GNOME (yours: ${XDG_CURRENT_DESKTOP:-unknown}). See SETUP.md." >&2; exit 1 ;;
esac
for cmd in gjs mpv systemctl; do
    command -v "$cmd" >/dev/null || { echo "Missing: $cmd. Install it with your package manager, then run this again." >&2; exit 1; }
done

dir="$HOME/.local/share/snow-globe-wallpaper"
mkdir -p "$dir" "$HOME/.local/bin" "$HOME/.config/systemd/user"
install -m 755 linux/snow-globe.js "$dir/snow-globe.js"
install -m 644 media/SnowGlobe-sharp.mp4 "$dir/SnowGlobe.mp4"
install -m 755 linux/snow-globe-toggle "$HOME/.local/bin/snow-globe-toggle"
install -m 644 linux/snow-globe-wallpaper.service "$HOME/.config/systemd/user/snow-globe-wallpaper.service"

systemctl --user daemon-reload
systemctl --user enable snow-globe-wallpaper
systemctl --user restart snow-globe-wallpaper
echo "Installed. Show your desktop to see it."
echo "Turn it on or off: ~/.local/bin/snow-globe-toggle"
