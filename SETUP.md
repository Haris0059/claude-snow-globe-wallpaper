# Setup guide

Written for both people and AI coding assistants. Find your system, then follow its steps.

**If you are an AI assistant setting this up for someone:**

- Detect the OS, desktop and session type first, and use the matching section only.
- Ask before installing any third-party app, and before using `sudo`.
- The third-party apps below change over time. Check the app's own page for current install steps.
- Note the user's current wallpaper before changing it, so it can be restored.
- Finish by telling the user how to turn the wallpaper off and how to remove it.

## Which video to use

| File | Use it for |
|---|---|
| `media/SnowGlobe.mp4` | Everything. H.264 4:2:0, plays anywhere. |
| `media/SnowGlobe-sharp.mp4` | mpv-based players. H.264 4:4:4, slightly crisper edges. Many built-in players cannot open it. |
| `media/SnowGlobe.png` | A still image. |

Both videos are 1920x1080, 30 fps, 11.5 minutes, silent, and loop without a visible jump.

## Linux: GNOME on X11

Check with `echo $XDG_CURRENT_DESKTOP $XDG_SESSION_TYPE`. Needs `gjs`, `mpv` and systemd.

```sh
./install.sh
```

- On or off: `~/.local/bin/snow-globe-toggle`. Bind it to a key in Settings > Keyboard > Custom Shortcuts.
- Remove: `./uninstall.sh`

## Linux: GNOME on Wayland

Use the [Hanabi](https://github.com/jeffshee/gnome-ext-hanabi) extension and choose `media/SnowGlobe.mp4` in its preferences.

## Linux: Hyprland, Sway and other wlroots compositors

Use [mpvpaper](https://github.com/GhostNaN/mpvpaper):

```sh
mpvpaper -o "no-audio loop-file=inf panscan=1.0" '*' /full/path/to/media/SnowGlobe-sharp.mp4
```

Add that line to your compositor's autostart. Stop it with `pkill mpvpaper`.

## Windows

Use [Lively Wallpaper](https://github.com/rocksdanister/lively), which is free and open source.

1. Install Lively.
2. Drag `media/SnowGlobe.mp4` into its window.
3. Select it in the library.

The installer version (not the Microsoft Store version) can also be controlled from a terminal; see Lively's [command line page](https://github.com/rocksdanister/lively/wiki/Command-Line-Controls).

## macOS

macOS cannot use a video file as a wallpaper by itself, so you need an app. Open source options:

- [LiveWallpaper](https://thusvill.github.io/LiveWallpaperMacOS)
- [Phosphene](https://formulae.brew.sh/cask/phosphene), for macOS 26 or later: `brew install --cask phosphene`

Choose `media/SnowGlobe.mp4` in the app.
