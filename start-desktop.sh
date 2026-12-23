#!/bin/bash

cd /workspaces/clouddesk-tv

if ! pgrep -x Xvfb >/dev/null; then
  nohup Xvfb :1 -screen 0 1280x720x24 >/tmp/xvfb.log 2>&1 </dev/null &
  sleep 3
fi

if ! pgrep -f xfce4-session >/dev/null; then
  nohup env DISPLAY=:1 startxfce4 >/tmp/xfce.log 2>&1 </dev/null &
  sleep 5
fi

if ! pgrep -f 'x11vnc.*-rfbport 5900' >/dev/null; then
  nohup x11vnc -display :1 -forever -shared -rfbport 5900 -localhost -nopw >/tmp/x11vnc.log 2>&1 </dev/null &
fi

if ! pgrep -f 'websockify.*6080' >/dev/null; then
  nohup websockify --web=/usr/share/novnc/ 6080 localhost:5900 >/tmp/novnc.log 2>&1 </dev/null &
fi

sudo service nginx start

if ! pgrep -x firefox >/dev/null; then
  nohup env DISPLAY=:1 /opt/firefox/firefox --no-remote >/tmp/firefox.log 2>&1 </dev/null &
fi
