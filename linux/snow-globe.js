#!/usr/bin/gjs
// Animated wallpaper for GNOME on X11: loops a video behind the desktop icons on every monitor.
imports.gi.versions.Gtk = '3.0';
imports.gi.versions.GdkX11 = '3.0';
const { Gtk, Gdk, GdkX11, Gio, GLib } = imports.gi;
const Cairo = imports.cairo;

const VIDEO = ARGV[0] || `${GLib.path_get_dirname(imports.system.programInvocationName)}/SnowGlobe.mp4`;

Gdk.set_allowed_backends('x11');
Gtk.init(null);

let screens = [];
let pending = 0;

function build() {
    for (const { win, mpv } of screens) {
        mpv.force_exit();
        win.destroy();
    }
    const display = Gdk.Display.get_default();
    screens = [];
    for (let i = 0; i < display.get_n_monitors(); i++) {
        const g = display.get_monitor(i).get_geometry();
        const win = new Gtk.Window({ title: 'snow-globe-wallpaper', decorated: false, accept_focus: false });
        win.set_type_hint(Gdk.WindowTypeHint.DESKTOP);
        win.set_default_size(g.width, g.height);
        win.move(g.x, g.y);
        win.show_all();
        const gdkWin = win.get_window();
        gdkWin.input_shape_combine_region(new Cairo.Region(), 0, 0); // clicks reach the desktop icons
        gdkWin.lower();
        const mpv = Gio.Subprocess.new([
            'mpv', '--no-config', `--wid=${gdkWin.get_xid()}`, '--loop-file=inf', '--no-audio',
            '--hwdec=no', '--panscan=1', '--no-osc', '--no-input-default-bindings',
            '--input-vo-keyboard=no', '--input-cursor=no', '--stop-screensaver=no',
            '--load-scripts=no', '--msg-level=all=error', VIDEO,
        ], Gio.SubprocessFlags.NONE);
        screens.push({ win, mpv });
    }
}

// Plugging a monitor in fires several signals; rebuild once they settle.
function rebuildSoon() {
    if (pending)
        GLib.source_remove(pending);
    pending = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 1000, () => {
        pending = 0;
        build();
        return GLib.SOURCE_REMOVE;
    });
}

const screen = Gdk.Screen.get_default();
screen.connect('monitors-changed', rebuildSoon);
screen.connect('size-changed', rebuildSoon);
build();
Gtk.main();
