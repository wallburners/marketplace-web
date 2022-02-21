#!/bin/bash
npx babel --config-file ./babel.config.wbkit.json WBKit.js --out-dir ./public/app/script
mv ./public/app/script/WBKit.js ./public/app/script/wbkit.min.js
