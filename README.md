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
- `project: true`와 `summary: "한 줄 설명"`을 `photo`와 함께 넣으면 첫 화면의 "만든 것"에 나옵니다.
- 사진은 가로 2000px 정도로 줄여서 `assets/photos/`에 넣습니다.
