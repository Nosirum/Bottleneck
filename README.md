# Bottleneck

A two-player board game for phones: https://nosirum.github.io/Bottleneck/

Move your four discs into the far row before your opponent fills yours. Discs move one step along a line. There is no jumping or capturing, and everyone has to pass through the single hole in the middle.

Play a friend on two phones, share one phone, or play the computer. It can be added to the home screen, and the last two work offline.

Plain HTML with no build step; GitHub Pages serves the files as they are. After changing any file other than `index.html`, raise the version number in `sw.js` so that phones fetch the new copy.

Includes [PeerJS](https://peerjs.com) 1.5.4 (MIT), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (MIT) and the [Rubik](https://github.com/googlefonts/rubik) typeface (SIL Open Font Licence).
