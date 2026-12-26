---
title: "blog theme applied"
permalink: /30diary/230411.html
---

**오늘**
블로그 테마 작업을 완료했다.

지킬 로컬서버 기동 을 위해 라즈비안 재설치부터 
공식홈페이지에서 Ruby install 설치
```sh
wget -O ruby-install-0.9.0.tar.gz https://github.com/postmodern/ruby-install/archive/v0.9.0.tar.gz
tar -xzvf ruby-install-0.9.0.tar.gz
cd ruby-install-0.9.0/
sudo make install
```
최신의 stable 루비 설치
`$ ruby-install ruby`

Jekyll, bundler 설치, 젬 업데이트 등..
```sh
sudo gem install jekyll bundler
gem update
gem install bundler
```
지킬서버 가동 까지
`jekyll serve`

온갖 시행착오를 겪고 git 설정을 통해
드디어 jekyll theme이 적용된 페이지를 얻었다.
앞으로  잘 꾸며보자.
