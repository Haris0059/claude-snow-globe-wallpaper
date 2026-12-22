# Claude Snow Globe: animated live wallpaper

A pixel-art snow globe live wallpaper with falling snow and a tiny Claude in a Santa hat. For Linux, Windows and macOS.

![Animated snow globe wallpaper with falling snow and a pixel-art Claude in a Santa hat](media/preview.gif)

Claude rings a bell, falls asleep, gets buried in snow and shakes it off while the globe slowly turns. It runs for 11.5 minutes in 1080p and loops without a visible jump. No sound.

If it makes your desktop cozier, a star helps other people find it.

## Let Claude Code set it up

Open Claude Code, or another coding assistant, and paste the prompt for your system.

**Linux**

```text
Clone https://github.com/Haris0059/claude-snow-globe-wallpaper into a permanent folder and read SETUP.md. Check my desktop environment and whether I'm on X11 or Wayland, then set up the snow globe as my live wallpaper on all monitors, starting at login. Read any script before you run it, and ask me before installing packages. Then add a keyboard shortcut that turns it on and off, and tell me how to remove it.
```

**Windows**

```text
Clone https://github.com/Haris0059/claude-snow-globe-wallpaper into a permanent folder and read SETUP.md. Set up media/SnowGlobe.mp4 as my live wallpaper using Lively Wallpaper. Ask me before installing it if I don't have it. Walk me through anything I need to click, then tell me how to turn it off and remove it.
```

**macOS**

```text
Clone https://github.com/Haris0059/claude-snow-globe-wallpaper into a permanent folder and read SETUP.md. Check my macOS version, suggest a video wallpaper app that supports it, and ask me before installing it. Then help me set media/SnowGlobe.mp4 as my live wallpaper, and tell me how to turn it off and remove it.
```

## Install it yourself

On GNOME with X11:

```sh
git clone --depth 1 https://github.com/Haris0059/claude-snow-globe-wallpaper
cd claude-snow-globe-wallpaper
./install.sh
```

For everything else, see [SETUP.md](SETUP.md), or download [SnowGlobe.mp4](media/SnowGlobe.mp4) and open it in the wallpaper app you already use.

| System | How | Tested by me |
|---|---|---|
| Linux, GNOME on X11 | `./install.sh` | Yes, GNOME 46 with two monitors |
| Linux, GNOME on Wayland | Hanabi extension | Not yet |
| Linux, Hyprland or Sway | mpvpaper | Not yet |
| Windows | Lively Wallpaper | Not yet |
| macOS | LiveWallpaper or Phosphene | Not yet |

Got it working on one of the untested ones? Open an issue and tell me, and I'll update the table.

## Turn it off or remove it

With `install.sh`, `~/.local/bin/snow-globe-toggle` turns it on and off, and `./uninstall.sh` removes it. On other systems, use the wallpaper app.

## Credits

This is an unofficial fan project. It is not made, sponsored or endorsed by Anthropic.

The scene and character come from the animation on Anthropic's [Claude FM](https://www.youtube.com/watch?v=tRsQsTMvPNg) stream. The frames here were redrawn from that stream to remove compression noise and the song title. Claude and the artwork belong to Anthropic. If you are a rights holder and want something changed or removed, please open an issue.

The [MIT license](LICENSE) covers the code only, not the files in `media/`.
