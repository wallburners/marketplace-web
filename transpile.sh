#!/bin/bash
npx babel --config-file ./babel.config.wbkit.json WBMenu.js --out-dir ./public/app/script
mv ./public/app/script/WBMenu.js ./public/app/script/wbmenu.min.js
