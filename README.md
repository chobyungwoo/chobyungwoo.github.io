# Beautiful Universe

https://chobyungwoo.github.io 의 소스입니다. `develop` 브랜치에 올리면 GitHub Pages가 자동으로 반영합니다.

## 새 글 쓰기

`_posts/diary/` 안에 `2027-01-05-my-title.md` 형식(날짜-영문제목)으로 파일을 만듭니다. 폴더가 메뉴가 됩니다: `diary` 일기, `computer` 컴퓨터, `guitar` 기타, `family` 가족.

```
---
title: "글 제목"
photo: "/assets/photos/my-photo.jpg"
photo_alt: "사진 설명"
---

본문. 사진은 ![사진 설명](/assets/photos/my-photo.jpg)
```

- `photo`는 없어도 됩니다. 넣으면 목록에 크게 보이고, 가장 최근의 사진 있는 일기가 첫 화면 대표 사진이 됩니다.
- `photo_focus: "82% 0"`는 사진이 잘릴 때 남길 위치(가로 세로)입니다. 첫 화면 제목이 사진 위쪽에 놓이므로 위가 밝고 빈 사진이 좋습니다.
- `wide: "/assets/photos/pano.jpg"`와 `wide_alt`를 넣으면 첫 화면에서 스크롤에 따라 움직이는 파노라마가 됩니다.
- `project: true`와 `summary: "한 줄 설명"`을 `photo`와 함께 넣으면 첫 화면의 "만든 것"에 나옵니다.
- 사진은 가로 2000px 정도로 줄여서 `assets/photos/`에 넣습니다.

## 효과

- 방문자의 시각이 저녁 7시부터 새벽 6시 사이면 별이 뜬 밤 화면으로 열립니다. 메뉴의 해/달 버튼으로 바꿀 수 있습니다.
- 움직임은 모두 `assets/site.js`에 있고, 기기에서 "동작 줄이기"를 켠 사람에게는 나오지 않습니다.
